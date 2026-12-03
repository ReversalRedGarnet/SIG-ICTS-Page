/* =========================================================
   SIG ICT Services page: edit mode for live feedback sessions.

   Off by default. Active only when the page URL contains ?edit
   (e.g. index.html?edit); without it this script does nothing.

   - Click text to edit it; drag the ↕ handle to reorder items.
   - Hover an item for + (duplicate / add another) and × (delete);
     paragraphs count as items. Sections can be removed with ×.
   - Select words and press "Link…" to add, change or remove a link.
   - Download index.html: a clean copy of the page. When the page is
     served over http(s) the copy is built from the original file, so
     everything outside the edited content stays byte-for-byte the same.
   - Download changes: changes.md, listing text changes, moves,
     additions and deletions (for updating sources.html).

   Plain JavaScript, no build step. SortableJS is loaded from jsDelivr
   (pinned version, with an integrity hash) for drag and drop.
   ========================================================= */
(function () {
  'use strict';

  var params;
  try { params = new URLSearchParams(location.search); } catch (e) { return; }
  if (!params.has('edit')) return;

  var SORTABLE_SRC = 'https://cdn.jsdelivr.net/npm/sortablejs@1.15.6/Sortable.min.js';
  var SORTABLE_SRI = 'sha384-HZZ/fukV+9G8gwTNjN7zQDG0Sp7MsZy5DDN6VfY3Be7V9dvQpEpR2jF2HlyFUUjU';
  var STORE_KEY = 'sig-icts-editor:' + location.pathname;

  /* Text that can be edited (the outermost match wins). */
  var LEAF_SELECTOR = [
    '.opener h1', '.opener > p',
    'main h2.sec', 'main h3', 'main p',
    '.era b', '.ev .yr',
    '.numbers > div > b', '.numbers > div > span',
    '.growth .lbl', '.growth .bar',
    '.chips > span',
    'details.acc > summary', 'details.acc > .body',
    '.team > h4',
    '.lvl b', '.lvl small',
    '.pillar b', '.pillar p',
    '.values > span',
    '.org .top b', '.org .top small', '.org .unit b', '.org .unit small',
    'main table.dir td', 'main table.dir th',
    '.steps li > div'
  ].join(',');

  /* Lists whose items can be dragged, duplicated and deleted. */
  var LISTS = [
    { name: 'timeline', container: '.story', item: '.ev' },
    { name: 'numbers', container: '.numbers', item: 'div' },
    { name: 'growth', container: '.growth', item: '.row' },
    { name: 'chips', container: '.chips', item: 'span' },
    { name: 'pillars', container: '.pillars', item: '.pillar' },
    { name: 'values', container: '.values', item: 'span' },
    { name: 'org', container: '.org .row', item: '.unit' },
    { name: 'teams', container: '.teams', item: '.team' },
    { name: 'steps', container: 'ol.steps', item: 'li' },
    { name: 'table', container: 'main table.dir > tbody', item: 'tr' }
  ];

  var VOID = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/;
  var BOOL = /^(allowfullscreen|async|autofocus|autoplay|checked|controls|default|defer|disabled|formnovalidate|hidden|inert|ismap|itemscope|loop|multiple|muted|nomodule|novalidate|open|playsinline|readonly|required|reversed|selected)$/;

  var wrap = null;              // live element holding the editable content
  var sourceText = null;        // original index.html, when it could be fetched
  var regionStart = -1, regionEnd = -1;
  var fixedHTML = [];           // original markup for parts the page rewrites at runtime
  var orig = { leaf: {}, item: {}, lists: {}, titles: {} };
  var initialHTML = '', base = '';
  var history = [], pos = 0, counter = 0;
  var sortables = [], dragPattern = null, sortableReady = false;
  var textOn = true, inputTimer = null, navObserver = null;
  var ui = {};
  var readyResolve;
  var ready = new Promise(function (r) { readyResolve = r; });

  /* ---------- small helpers ---------- */
  function all(root, sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }
  function norm(s) { return (s || '').replace(/[\s ]+/g, ' ').trim(); }
  function stripNum(s) { return s.replace(/^\s*\d+\.\s*/, ''); }
  function isWs(n) { return n && n.nodeType === 3 && !/\S/.test(n.data); }
  function newlines(s) { return (s.match(/\n/g) || []).length; }
  function txt(s) { return document.createTextNode(s); }
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return String(h >>> 0); }
  function idOf(el) { return el.getAttribute('data-editor-item'); }

  /* Exact text (for comparing); with spaced=true, parts are separated (for labels). */
  function textOf(el, spaced) {
    var out = '';
    (function walk(n) {
      for (var c = n.firstChild; c; c = c.nextSibling) {
        if (c.nodeType === 3) out += c.data;
        else if (c.nodeType === 1 && !c.hasAttribute('data-editor-ui')) {
          if (spaced || /^(BR|DIV|P)$/.test(c.tagName)) out += ' ';
          walk(c);
          if (spaced) out += ' ';
        }
      }
    })(el);
    out = norm(out);
    return spaced ? out.replace(/\s+([,.;:)])/g, '$1').replace(/\(\s+/g, '(') : out;
  }
  function short(s) { return s.length > 80 ? s.slice(0, 77) + '…' : s; }
  function labelOf(el) {
    if (el.matches('section.chapter')) return orig.titles[el.id] || stripNum(textOf(el.querySelector('h2.sec') || el));
    return short(textOf(el, true));
  }
  function sectionOf(el) {
    var s = el.closest('section.chapter');
    if (s) {
      if (orig.titles[s.id]) return orig.titles[s.id];
      var h = s.querySelector('h2.sec');
      return h ? stripNum(textOf(h)) : 'Section';
    }
    if (el.closest('.chapters')) return 'Side navigation';
    if (el.closest('.opener')) return 'Opener';
    return 'Page';
  }

  /* ---------- serializer (keeps the source file's own formatting) ---------- */
  function escText(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/ /g, '&nbsp;'); }
  function escAttr(s) { return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/ /g, '&nbsp;'); }

  function trailingInLeaf(node, leaf) {
    for (var n = node; n && n !== leaf; n = n.parentNode) {
      for (var s = n.nextSibling; s; s = s.nextSibling) {
        if (s.nodeType === 8) continue;
        if (s.nodeType === 1 && s.hasAttribute('data-editor-ui')) continue;
        if (s.nodeType === 3 && !/\S/.test(s.data.replace(/ /g, ' '))) continue;
        return false;
      }
    }
    return true;
  }

  function serAttrs(el, mode) {
    var out = '', isDetails = el.tagName === 'DETAILS', origOpen = el.getAttribute('data-editor-open'), wroteOpen = false;
    for (var i = 0; i < el.attributes.length; i++) {
      var a = el.attributes[i], n = a.name, v = a.value;
      if (n === 'contenteditable' || n === 'draggable') continue;
      if (mode === 'clean') {
        if (n.indexOf('data-editor-') === 0) continue;
        if (n === 'aria-current' && el.closest('.chapters')) continue;
        if (n === 'style') { v = el.getAttribute('data-editor-style'); if (v === null) continue; }
        if (n === 'open' && isDetails && origOpen !== null) { if (origOpen !== '1') continue; wroteOpen = true; }
      }
      if (n === 'class') {
        var isNavLink = mode === 'clean' && el.matches('.chapters a');
        var cls = v.split(/\s+/).filter(function (c) {
          if (!c || c === 'ed-changed' || c.indexOf('sortable-') === 0) return false;
          if (mode === 'clean' && (c.indexOf('ed-') === 0 || (isNavLink && c === 'active'))) return false;
          return true;
        });
        if (!cls.length) continue;
        v = cls.join(' ');
      }
      out += (BOOL.test(n) && v === '') ? ' ' + n : ' ' + n + '="' + escAttr(v) + '"';
    }
    if (mode === 'clean' && isDetails && origOpen === '1' && !wroteOpen) out += ' open';
    return out;
  }

  function serChildren(el, mode, leaf) {
    var out = '';
    for (var c = el.firstChild; c; c = c.nextSibling) out += serNode(c, mode, leaf);
    return out;
  }

  function serNode(node, mode, leaf) {
    if (node.nodeType === 3) {
      var p = node.parentNode;
      if (p && /^(SCRIPT|STYLE)$/.test(p.tagName)) return node.data;
      var d = node.data;
      if (mode === 'clean' && leaf) d = d.replace(/ /g, ' ');
      return escText(d);
    }
    if (node.nodeType === 8) return '<!--' + node.data + '-->';
    if (node.nodeType !== 1) return '';
    var el = node;
    if (el.hasAttribute('data-editor-ui')) return '';
    var tag = el.tagName.toLowerCase();

    if (mode === 'clean' && leaf) {
      /* tidy up what in-place editing leaves behind */
      if (tag === 'br') {
        if (!leaf.matches('details.acc > .body')) return ' ';
        return trailingInLeaf(el, leaf) ? '' : '<br>';
      }
      if (tag === 'div' || tag === 'p' || tag === 'font' || (tag === 'span' && !el.hasAttribute('class'))) {
        return (el.previousSibling && (tag === 'div' || tag === 'p') ? ' ' : '') + serChildren(el, mode, leaf);
      }
    }

    var out = '<' + tag + serAttrs(el, mode) + '>';
    if (VOID.test(tag)) return out;
    var inner;
    if (mode === 'clean' && el.hasAttribute('data-editor-fixed') && fixedHTML[+el.getAttribute('data-editor-fixed')] !== undefined) {
      inner = fixedHTML[+el.getAttribute('data-editor-fixed')];
    } else {
      var nextLeaf = leaf || (mode === 'clean' && el.hasAttribute('data-editor-leaf') ? el : null);
      inner = serChildren(el, mode, nextLeaf);
    }
    return out + inner + '</' + tag + '>';
  }

  /* ---------- identify editable text and list items ---------- */
  function assignIds(root) {
    var cands = all(root, LEAF_SELECTOR);
    var leaves = cands.filter(function (el) {
      for (var p = el.parentElement; p && p !== root; p = p.parentElement) if (cands.indexOf(p) !== -1) return false;
      return true;
    });
    leaves.forEach(function (el, i) { el.setAttribute('data-editor-leaf', 'L' + i); });

    var n = 0;
    function mark(el, key) { el.setAttribute('data-editor-item', 'I' + (n++)); el.setAttribute('data-editor-in', key); }
    all(root, 'main > section.chapter').forEach(function (el) { mark(el, 'sections'); });
    all(root, '.chapters ol > li').forEach(function (el) { mark(el, 'nav'); });
    LISTS.forEach(function (def) {
      all(root, def.container).forEach(function (c, j) {
        Array.prototype.forEach.call(c.children, function (ch) { if (ch.matches(def.item)) mark(ch, def.name + '-' + j); });
      });
    });
    var g = -1;
    all(root, 'details.acc').forEach(function (d) {
      var prev = d.previousElementSibling;
      if (!(prev && prev.matches('details.acc'))) g++;
      mark(d, 'acc-' + g);
    });
    /* Free-standing paragraphs (not inside another item): a run of sibling <p>s is one list. */
    var pg = -1, lastP = null;
    all(root, 'main p').forEach(function (p) {
      for (var a = p.parentElement; a && a !== root; a = a.parentElement) {
        if (a.hasAttribute('data-editor-item') && a.getAttribute('data-editor-in') !== 'sections') return;
      }
      var prev = p.previousElementSibling;
      if (!(prev && prev === lastP)) pg++;
      mark(p, 'para-' + pg);
      lastP = p;
    });
  }

  function linksOf(el) {
    return all(el, 'a[href]').filter(function (a) { return !a.closest('[data-editor-ui]'); })
      .map(function (a) { return a.getAttribute('href'); });
  }

  function readOriginals(root) {
    all(root, 'main > section.chapter').forEach(function (s) {
      var h = s.querySelector('h2.sec');
      orig.titles[s.id] = h ? stripNum(textOf(h)) : s.id;
    });
    all(root, '[data-editor-leaf]').forEach(function (el) {
      orig.leaf[el.getAttribute('data-editor-leaf')] = { text: textOf(el), section: sectionOf(el), h2: el.matches('h2.sec'), links: linksOf(el) };
    });
    all(root, '[data-editor-item]').forEach(function (el) {
      var key = el.getAttribute('data-editor-in');
      (orig.lists[key] = orig.lists[key] || []).push(idOf(el));
      orig.item[idOf(el)] = { text: labelOf(el), key: key, section: key === 'sections' ? 'Sections' : sectionOf(el) };
    });
  }

  /* Parts the page rewrites itself (an <img onerror> fallback): keep the original markup. */
  function markFixed(pristineWrap) {
    var pAll = all(pristineWrap, '*'), lAll = all(wrap, '*');
    all(pristineWrap, '[onerror]').forEach(function (el, k) {
      var parent = el.parentElement, i = pAll.indexOf(parent);
      fixedHTML[k] = serChildren(parent, 'clean', null);
      if (pAll.length === lAll.length && lAll[i] && lAll[i].tagName === parent.tagName) lAll[i].setAttribute('data-editor-fixed', String(k));
    });
  }

  function recordOriginalState(pristineWrap) {
    all(wrap, '[style]').forEach(function (el) { el.setAttribute('data-editor-style', el.getAttribute('style')); });
    var pd = all(pristineWrap, 'details'), ld = all(wrap, 'details');
    ld.forEach(function (d, i) {
      var open = pd.length === ld.length ? pd[i].hasAttribute('open') : d.hasAttribute('open');
      d.setAttribute('data-editor-open', open ? '1' : '0');
    });
  }

  /* ---------- whitespace and structure after moves ---------- */
  function wsPattern(c) {
    var nodes = c.childNodes, lead = null, sep = null, end = '';
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.nodeType !== 1 && n.nodeType !== 8) continue;
      var prev = nodes[i - 1], ws = isWs(prev) ? prev.data : '';
      if (lead === null) lead = ws; else if (sep === null) sep = ws;
    }
    if (isWs(c.lastChild)) end = c.lastChild.data;
    return { lead: lead || '', sep: sep === null ? (lead || '') : sep, end: end };
  }

  function fixWhitespace(c, pat) {
    var n = c.firstChild;
    while (n) {
      var next = n.nextSibling;
      if (isWs(n) && isWs(next)) {
        if (newlines(next.data) > newlines(n.data)) n.data = next.data;
        c.removeChild(next);
        continue;
      }
      n = next;
    }
    if (!pat || !pat.sep) return;
    Array.prototype.slice.call(c.childNodes).forEach(function (k) {
      if (k.nodeType !== 1 && k.nodeType !== 8) return;
      if (k.nodeType === 1 && k.hasAttribute('data-editor-ui')) return;
      var prev = k.previousSibling;
      if (isWs(prev)) return;
      if (!prev && !pat.lead) return;
      c.insertBefore(txt(prev ? pat.sep : pat.lead), k);
    });
    if (pat.end && !isWs(c.lastChild)) c.appendChild(txt(pat.end));
  }

  function rewhite(c, pat) {
    Array.prototype.slice.call(c.childNodes).forEach(function (k) { if (isWs(k)) c.removeChild(k); });
    var kids = Array.prototype.slice.call(c.childNodes);
    kids.forEach(function (k, i) { var ws = i === 0 ? pat.lead : pat.sep; if (ws) c.insertBefore(txt(ws), k); });
    if (pat.end) c.appendChild(txt(pat.end));
  }

  /* Sections keep their divider and numbered comment: rebuild main's separators. */
  function normalizeMain() {
    var main = wrap.querySelector('main');
    if (!main) return;
    var secs = Array.prototype.filter.call(main.children, function (el) { return el.matches('section.chapter'); });
    Array.prototype.slice.call(main.childNodes).forEach(function (n) { if (secs.indexOf(n) === -1) main.removeChild(n); });
    secs.forEach(function (s, i) {
      if (i > 0) {
        main.insertBefore(txt('\n\n      '), s);
        var hr = document.createElement('hr');
        hr.className = 'divider';
        main.insertBefore(hr, s);
        main.insertBefore(txt('\n\n      '), s);
      } else {
        main.insertBefore(txt('\n      '), s);
      }
      main.insertBefore(document.createComment(' ' + (i + 1) + ' '), s);
      main.insertBefore(txt('\n      '), s);
    });
    main.appendChild(txt('\n    '));
  }

  /* Number sections 1..n in their H2s and make the side navigation follow. */
  function renumber() {
    var secs = all(wrap, 'main > section.chapter');
    var ol = wrap.querySelector('.chapters ol');
    var pat = ol ? wsPattern(ol) : null;
    secs.forEach(function (s, i) {
      var h = s.querySelector('h2.sec');
      if (h) {
        for (var t = h.firstChild; t; t = t.nextSibling) {
          if (t.nodeType === 3 && /\S/.test(t.data)) { t.data = t.data.replace(/^(\s*)\d+\./, '$1' + (i + 1) + '.'); break; }
        }
      }
      if (ol) {
        var a = ol.querySelector('a[href="#' + s.id + '"]');
        if (a) {
          ol.appendChild(a.parentElement);
          var sp = a.querySelector('span');
          if (sp && sp.textContent !== String(i + 1)) sp.textContent = String(i + 1);
          if (h) syncNavLabel(h);
        }
      }
    });
    if (ol && pat) rewhite(ol, pat);
  }

  function syncNavLabel(h) {
    var s = h.closest('section.chapter');
    if (!s) return;
    var a = wrap.querySelector('.chapters a[href="#' + s.id + '"]');
    if (!a) return;
    var label = stripNum(textOf(h)), t = a.lastChild;
    if (t && t.nodeType === 3 && t.data !== label) t.data = label;
  }

  function orderSectionsLikeNav() {
    var main = wrap.querySelector('main');
    all(wrap, '.chapters ol > li > a').forEach(function (a) {
      var s = main.querySelector(':scope > section.chapter[id="' + a.getAttribute('href').slice(1) + '"]');
      if (s) main.appendChild(s);
    });
  }

  /* Timeline entries alternate left / right down the whole page. */
  function realternate() {
    all(wrap, '.story > .ev').forEach(function (ev, i) {
      var side = i % 2 ? 'r' : 'l', other = side === 'l' ? 'r' : 'l';
      if (ev.classList.contains(other) || !ev.classList.contains(side)) { ev.classList.remove(other); ev.classList.add(side); }
    });
  }

  /* ---------- operations ---------- */
  function afterMove(item, container) {
    var key = item.getAttribute('data-editor-in') || '';
    if (key === 'sections') { normalizeMain(); renumber(); }
    else if (key === 'nav') { orderSectionsLikeNav(); normalizeMain(); renumber(); }
    else { fixWhitespace(container, dragPattern); if (key.indexOf('timeline') === 0) realternate(); }
    dragPattern = null;
    commit();
  }

  function moveItem(item, beforeEl) {
    var c = item.parentNode;
    dragPattern = wsPattern(c);
    c.insertBefore(item, beforeEl || null);
    afterMove(item, c);
  }

  function duplicate(item) {
    var c = item.parentNode, pat = wsPattern(c), key = item.getAttribute('data-editor-in') || '';
    if (key === 'sections' || key === 'nav') return;
    var clone = item.cloneNode(true);
    all(clone, '[data-editor-ui]').forEach(function (n) { n.remove(); });
    [clone].concat(all(clone, '[data-editor-item],[data-editor-leaf]')).forEach(function (el) {
      if (el.hasAttribute('data-editor-item')) el.setAttribute('data-editor-item', 'N' + (++counter));
      if (el.hasAttribute('data-editor-leaf')) el.setAttribute('data-editor-leaf', 'N' + (++counter));
      el.classList.remove('ed-changed');
    });
    clone.setAttribute('data-editor-copyof', idOf(item));
    c.insertBefore(clone, item.nextSibling);
    fixWhitespace(c, pat);
    if (key.indexOf('timeline') === 0) realternate();
    commit();
  }

  function removeItem(item) {
    var c = item.parentNode, pat = wsPattern(c), key = item.getAttribute('data-editor-in') || '';
    if (key === 'sections' || key === 'nav') return;
    c.removeChild(item);
    fixWhitespace(c, pat);
    if (key.indexOf('timeline') === 0) realternate();
    commit();
  }

  /* Remove a whole section, its side-nav link and divider; the rest are renumbered. */
  function removeSection(section) {
    var title = labelOf(section);
    if (!window.confirm('Remove the section “' + title + '”? Undo brings it back.')) return;
    var a = wrap.querySelector('.chapters a[href="#' + section.id + '"]');
    var ol = a && a.closest('ol');
    if (a) {
      var pat = wsPattern(ol);
      ol.removeChild(a.parentElement);
      rewhite(ol, pat);
    }
    section.parentNode.removeChild(section);
    normalizeMain();
    renumber();
    commit();
  }

  /* Add, change or remove a link on the selected text (toolbar "Link…" button). */
  function editLink() {
    var sel = window.getSelection();
    var node = sel && sel.rangeCount ? sel.getRangeAt(0).commonAncestorContainer : null;
    var leaf = closestLeaf(node);
    if (!leaf) { status('Select some text in the page first'); return; }
    var el = node.nodeType === 1 ? node : node.parentElement;
    var a = el.closest('a');
    if (a && leaf.contains(a)) {
      var href = window.prompt('Link address (leave empty to remove the link):', a.getAttribute('href') || '');
      if (href === null) return;
      href = href.trim();
      if (href) a.setAttribute('href', href);
      else { while (a.firstChild) a.parentNode.insertBefore(a.firstChild, a); a.parentNode.removeChild(a); }
    } else {
      if (sel.isCollapsed) { status('Select the words to turn into a link'); return; }
      var url = window.prompt('Link address for the selected text:', 'https://');
      if (!url || !url.trim() || url.trim() === 'https://') return;
      document.execCommand('createLink', false, url.trim());
    }
    commit();
  }

  /* ---------- change tracking ---------- */
  function lis(a) {
    var len = [], prev = [], best = -1;
    for (var i = 0; i < a.length; i++) {
      len[i] = 1; prev[i] = -1;
      for (var j = 0; j < i; j++) if (a[j] < a[i] && len[j] + 1 > len[i]) { len[i] = len[j] + 1; prev[i] = j; }
      if (best < 0 || len[i] > len[best]) best = i;
    }
    var keep = a.map(function () { return false; });
    for (var k = best; k >= 0; k = prev[k]) keep[k] = true;
    return keep;
  }

  function computeChanges() {
    var res = { text: [], links: [], moved: [], added: [], deleted: [], marks: [] };
    all(wrap, '[data-editor-leaf]').forEach(function (el) {
      var o = orig.leaf[el.getAttribute('data-editor-leaf')];
      if (!o) return;
      var cur = textOf(el);
      var before = o.h2 ? stripNum(o.text) : o.text, after = o.h2 ? stripNum(cur) : cur;   // section numbers are tracked as moves
      var changed = false;
      if (before !== after) { res.text.push({ section: sectionOf(el), before: before, after: after }); changed = true; }
      var curLinks = linksOf(el);
      if ((o.links || []).join('\n') !== curLinks.join('\n')) {
        res.links.push({ section: sectionOf(el), label: short(cur), before: o.links || [], after: curLinks });
        changed = true;
      }
      if (changed) res.marks.push(el);
    });
    Object.keys(orig.lists).forEach(function (key) {
      if (key === 'nav') return;
      var origIds = orig.lists[key];
      var curEls = all(wrap, '[data-editor-in="' + key + '"]');
      var curIds = curEls.map(idOf);
      curEls.forEach(function (el) {
        if (orig.item[idOf(el)]) return;
        var src = orig.item[el.getAttribute('data-editor-copyof')];
        res.added.push({ section: sectionOf(el), label: labelOf(el), copyOf: src ? src.text : null });
        res.marks.push(el);
      });
      origIds.forEach(function (id) {
        if (curIds.indexOf(id) === -1) res.deleted.push({ section: orig.item[id].section, label: orig.item[id].text });
      });
      var present = curEls.filter(function (el) { return !!orig.item[idOf(el)]; });
      var seq = present.map(function (el) { return origIds.indexOf(idOf(el)); });
      var keep = lis(seq);
      present.forEach(function (el, i) {
        if (keep[i]) return;
        res.moved.push({
          section: key === 'sections' ? 'Sections' : sectionOf(el), label: labelOf(el),
          from: seq[i] + 1, to: curIds.indexOf(idOf(el)) + 1
        });
        res.marks.push(key === 'sections' ? (el.querySelector('h2.sec') || el) : el);
      });
    });
    return res;
  }

  function refreshMarks() {
    all(wrap, '.ed-changed').forEach(function (el) { el.classList.remove('ed-changed'); });
    var res = computeChanges();
    res.marks.forEach(function (el) { el.classList.add('ed-changed'); });
    var n = res.text.length + res.links.length + res.moved.length + res.added.length + res.deleted.length;
    if (ui.count) ui.count.textContent = n ? n + (n === 1 ? ' change' : ' changes') : 'No changes';
    return res;
  }

  function changesMarkdown() {
    flush();
    var r = computeChanges();
    var q = function (s) { return '“' + s + '”'; };
    var lines = ['# Edit-mode changes: SIG ICT Services page', '',
      'Generated ' + new Date().toLocaleString('en-GB') + ' from ' + location.href.split('?')[0] + '.', ''];
    if (!r.text.length && !r.links.length && !r.moved.length && !r.added.length && !r.deleted.length) {
      lines.push('No changes.');
      return lines.join('\n') + '\n';
    }
    if (r.text.length) {
      lines.push('## Text changed', '');
      r.text.forEach(function (c) { lines.push('- ' + c.section + ' – ' + q(c.before) + ' → ' + q(c.after)); });
      lines.push('');
    }
    if (r.links.length) {
      lines.push('## Links changed', '');
      r.links.forEach(function (c) {
        lines.push('- ' + c.section + ' – in ' + q(c.label) + ': ' + (c.before.join(', ') || 'no link') + ' → ' + (c.after.join(', ') || 'no link'));
      });
      lines.push('');
    }
    if (r.moved.length) {
      lines.push('## Moved', '');
      r.moved.forEach(function (c) { lines.push('- ' + c.section + ' – ' + q(c.label) + ' moved from position ' + c.from + ' to ' + c.to); });
      lines.push('');
    }
    if (r.added.length) {
      lines.push('## Added', '');
      r.added.forEach(function (c) { lines.push('- ' + c.section + ' – added ' + q(c.label) + (c.copyOf ? ' (copy of ' + q(c.copyOf) + ')' : '')); });
      lines.push('');
    }
    if (r.deleted.length) {
      lines.push('## Deleted', '');
      r.deleted.forEach(function (c) { lines.push('- ' + c.section + ' – deleted ' + q(c.label)); });
      lines.push('');
    }
    return lines.join('\n');
  }

  /* ---------- clean output ---------- */
  function cleanHTML() {
    flush();
    if (sourceText !== null) {
      return sourceText.slice(0, regionStart) + serChildren(wrap, 'clean', null) + sourceText.slice(regionEnd);
    }
    /* Fallback when the original file can't be fetched (e.g. opened as file://). */
    var dt = document.doctype ? '<!DOCTYPE ' + document.doctype.name + '>\n' : '<!DOCTYPE html>\n';
    var html = document.documentElement;
    return dt + '<html' + serAttrs(html, 'clean') + '>' + serChildren(html, 'clean', null) + '</html>\n';
  }

  /* ---------- history and autosave ---------- */
  function snapshotHTML() { return serChildren(wrap, 'snap', null); }

  function pushHistory() {
    var html = snapshotHTML();
    if (html === history[pos]) return false;
    history = history.slice(0, pos + 1);
    history.push(html);
    if (history.length > 100) history.shift();
    pos = history.length - 1;
    save();
    updateButtons();
    return true;
  }

  function commit() {
    ensureUI();
    setEditable(textOn);
    refreshMarks();
    pushHistory();
  }

  function flush() {
    if (inputTimer) { clearTimeout(inputTimer); inputTimer = null; refreshMarks(); pushHistory(); }
  }

  function restore(html) {
    destroySortables();
    wrap.innerHTML = html;
    reinit();
  }

  function undo() { flush(); if (pos > 0) { pos--; restore(history[pos]); save(); } }
  function redo() { flush(); if (pos < history.length - 1) { pos++; restore(history[pos]); save(); } }

  function save() {
    try {
      var html = history[pos];
      if (html === initialHTML) localStorage.removeItem(STORE_KEY);
      else localStorage.setItem(STORE_KEY, JSON.stringify({ v: 1, base: base, html: html, counter: counter, savedAt: Date.now() }));
      status('Saved in this browser');
    } catch (e) {
      status('Autosave unavailable');
    }
  }

  function offerRestore() {
    var raw = null, data = null;
    try { raw = localStorage.getItem(STORE_KEY); } catch (e) { return; }
    if (!raw) return;
    try { data = JSON.parse(raw); } catch (e) { data = null; }
    if (!data || typeof data.html !== 'string' || data.html === initialHTML) return;
    var when = data.savedAt ? new Date(data.savedAt).toLocaleString('en-GB') : 'an earlier session';
    var msg = 'Restore unsaved edits from ' + when + '?';
    if (data.base !== base) msg += '\n\nNote: index.html has changed since then, so some edits may not line up.';
    if (window.confirm(msg)) {
      counter = data.counter || 0;
      history.push(data.html);
      pos = history.length - 1;
      restore(data.html);
      save();
    } else {
      try { localStorage.removeItem(STORE_KEY); } catch (e) { /* ignore */ }
    }
  }

  function reset() {
    if (!window.confirm('Discard all edits and go back to the original page?')) return;
    if (inputTimer) { clearTimeout(inputTimer); inputTimer = null; }
    history = [initialHTML];
    pos = 0;
    counter = 0;
    restore(initialHTML);
    try { localStorage.removeItem(STORE_KEY); } catch (e) { /* ignore */ }
    status('Edits discarded');
    updateButtons();
  }

  /* ---------- edit-mode UI ---------- */
  function makeButton(cls, label, title) {
    var b = document.createElement(cls === 'ed-handle' ? 'span' : 'button');
    if (b.tagName === 'BUTTON') b.type = 'button';
    b.className = cls;
    b.textContent = label;
    b.title = title;
    b.setAttribute('aria-label', title);
    return b;
  }

  function ensureUI() {
    all(wrap, '[data-editor-item]').forEach(function (item) {
      item.classList.add('ed-item');
      var host = item.tagName === 'TR' ? item.cells[0] : item;
      if (!host) return;
      if (host !== item) host.classList.add('ed-cell');
      for (var c = host.firstElementChild; c; c = c.nextElementSibling) if (c.classList.contains('ed-bar')) return;
      var key = item.getAttribute('data-editor-in');
      var bar = document.createElement('span');
      bar.className = 'ed-bar' + (key === 'sections' ? ' ed-sec' : '');
      bar.setAttribute('data-editor-ui', '');
      bar.setAttribute('contenteditable', 'false');
      bar.appendChild(makeButton('ed-handle', '↕', key === 'sections' ? 'Drag to move this section' : 'Drag to move'));
      if (key === 'sections') {
        bar.appendChild(makeButton('ed-del', '×', 'Remove this section'));
      } else if (key !== 'nav') {
        bar.appendChild(makeButton('ed-dup', '+', 'Duplicate (add another)'));
        bar.appendChild(makeButton('ed-del', '×', 'Delete'));
      }
      host.insertBefore(bar, host.firstChild);
    });
  }

  function setEditable(on) {
    textOn = on;
    document.body.classList.toggle('ed-text', on);
    all(wrap, '[data-editor-leaf]').forEach(function (el) {
      if (on) el.setAttribute('contenteditable', 'true'); else el.removeAttribute('contenteditable');
    });
    if (ui.text) { ui.text.setAttribute('aria-pressed', on ? 'true' : 'false'); ui.text.textContent = 'Edit text: ' + (on ? 'on' : 'off'); }
  }

  function watchNav() {
    if (!('IntersectionObserver' in window)) return;
    if (navObserver) navObserver.disconnect();
    var links = all(wrap, '.chapters a');
    navObserver = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.getAttribute('href') === '#' + e.target.id;
          a.classList.toggle('active', on);
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    all(wrap, '.chapter').forEach(function (s) { navObserver.observe(s); });
  }

  function destroySortables() {
    sortables.forEach(function (s) { try { s.destroy(); } catch (e) { /* ignore */ } });
    sortables = [];
  }

  function makeSortables() {
    destroySortables();
    if (!window.Sortable) return;
    var containers = [];
    all(wrap, '[data-editor-item]').forEach(function (el) { if (containers.indexOf(el.parentNode) === -1) containers.push(el.parentNode); });
    containers.forEach(function (c) {
      sortables.push(window.Sortable.create(c, {
        draggable: '[data-editor-item]',
        handle: '.ed-handle',
        forceFallback: true,
        fallbackOnBody: true,
        animation: 150,
        onStart: function (evt) { dragPattern = wsPattern(evt.from); },
        onMove: function (evt) {
          return !!evt.related && evt.related.getAttribute('data-editor-in') === evt.dragged.getAttribute('data-editor-in');
        },
        onEnd: function (evt) { afterMove(evt.item, evt.from); }
      }));
    });
  }

  function reinit() {
    destroySortables();
    all(wrap, '[data-editor-ui]').forEach(function (n) { n.remove(); });
    all(wrap, 'details').forEach(function (d) { d.open = true; });
    ensureUI();
    setEditable(textOn);
    watchNav();
    makeSortables();
    refreshMarks();
    updateButtons();
  }

  function status(msg) { if (ui.status) ui.status.textContent = msg; }

  function updateButtons() {
    if (!ui.undo) return;
    ui.undo.disabled = pos <= 0;
    ui.redo.disabled = pos >= history.length - 1;
  }

  function download(name, text, type) {
    var blob = new Blob([text], { type: type + ';charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.setAttribute('data-editor-ui', '');
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }

  function buildToolbar() {
    var bar = document.createElement('div');
    bar.className = 'ed-toolbar';
    bar.setAttribute('data-editor-ui', '');
    bar.setAttribute('role', 'toolbar');
    bar.setAttribute('aria-label', 'Edit mode');
    var title = document.createElement('b');
    title.textContent = 'Edit mode';
    bar.appendChild(title);
    function add(key, label, fn, title2) {
      var b = makeButton('ed-tb', label, title2 || label);
      b.addEventListener('click', fn);
      bar.appendChild(b);
      ui[key] = b;
      return b;
    }
    add('text', 'Edit text: on', function () { setEditable(!textOn); }, 'Turn text editing on or off');
    add('undo', 'Undo', undo, 'Undo (Ctrl+Z)');
    add('redo', 'Redo', redo, 'Redo (Ctrl+Y)');
    add('link', 'Link…', editLink, 'Add, change or remove a link on the selected text');
    add('dlHtml', 'Download index.html', function () {
      download('index.html', cleanHTML(), 'text/html');
      status(sourceText !== null ? 'index.html downloaded' : 'Downloaded (built from the live page; serve over http for an exact copy)');
    });
    add('dlChanges', 'Download changes', function () { download('changes.md', changesMarkdown(), 'text/markdown'); status('changes.md downloaded'); });
    add('reset', 'Reset', reset, 'Discard all edits');
    ui.count = document.createElement('span');
    ui.count.className = 'ed-count';
    bar.appendChild(ui.count);
    ui.status = document.createElement('span');
    ui.status.className = 'ed-status';
    ui.status.setAttribute('aria-live', 'polite');
    bar.appendChild(ui.status);
    ui.text.setAttribute('aria-pressed', 'true');
    /* keep the text selection when a toolbar button is pressed (needed for "Link…") */
    bar.addEventListener('mousedown', function (e) { if (e.target.closest('button')) e.preventDefault(); });
    document.body.appendChild(bar);
    document.body.classList.add('ed-mode');
  }

  function injectStyles() {
    var css = [
      '.ed-toolbar{position:fixed;top:8px;right:8px;z-index:10000;display:flex;flex-wrap:wrap;align-items:center;gap:4px;max-width:calc(100vw - 16px);',
      'padding:6px 8px;background:var(--navy,#003363);color:#fff;border-radius:8px;box-shadow:0 2px 10px rgba(0,0,0,.25);font:500 12.5px/1.2 Roboto,Arial,sans-serif}',
      '.ed-toolbar b{margin-right:4px}',
      '.ed-toolbar button{font:inherit;color:#fff;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.28);border-radius:5px;padding:5px 8px;cursor:pointer}',
      '.ed-toolbar button:hover{background:rgba(255,255,255,.24)}',
      '.ed-toolbar button[aria-pressed="true"]{background:#fff;color:var(--navy,#003363)}',
      '.ed-toolbar button:disabled{opacity:.45;cursor:default}',
      '.ed-toolbar .ed-count,.ed-toolbar .ed-status{padding:0 4px;opacity:.85;font-weight:400}',
      '.ed-mode .ed-item,.ed-mode .ed-cell{position:relative}',
      '.ed-text [data-editor-leaf]:hover{outline:1px dashed #5b7a99;outline-offset:2px}',
      '.ed-mode .ed-item:hover{outline:1px dashed rgba(0,51,99,.35);outline-offset:3px}',
      '.ed-mode [data-editor-in="sections"]:hover{outline:none}',
      '.ed-text [data-editor-leaf]:focus{outline:2px solid #1d5fa8;outline-offset:2px}',
      '.ed-mode .ed-changed{box-shadow:0 0 0 2px rgba(242,194,0,.75);background-color:rgba(242,194,0,.14)}',
      '.ed-mode summary{cursor:text}',
      '.ed-bar{position:absolute;top:-11px;right:-6px;z-index:40;display:none;gap:1px;padding:1px;background:#fff;border:1px solid #c5ced8;',
      'border-radius:6px;box-shadow:0 1px 4px rgba(0,0,0,.18);font:13px/1 Arial,sans-serif;user-select:none;-webkit-user-select:none;text-align:left}',
      '.ed-item:hover>.ed-bar,tr.ed-item:hover>td>.ed-bar{display:flex}',
      '.ed-bar .ed-handle,.ed-bar button{width:22px;height:20px;display:grid;place-items:center;padding:0;border:0;background:none;color:#003363;font:inherit;cursor:pointer}',
      '.ed-bar .ed-handle{cursor:grab}',
      '.ed-bar button:hover,.ed-bar .ed-handle:hover{background:#eef2f7}',
      '.ed-bar .ed-del:hover{color:#a1271b}',
      '.ed-bar.ed-sec{top:2px;left:-30px;right:auto}',
      '.ed-cell>.ed-bar{top:-10px;left:-8px;right:auto}',
      '[data-editor-in="nav"]>.ed-bar{top:50%;right:2px;transform:translateY(-50%)}',
      '.sortable-ghost{opacity:.35}',
      '.sortable-fallback{opacity:.9!important;box-shadow:0 6px 18px rgba(0,0,0,.25)}'
    ].join('\n');
    var st = document.createElement('style');
    st.setAttribute('data-editor-ui', '');
    st.textContent = css;
    document.head.appendChild(st);
  }

  function loadSortable() {
    if (window.Sortable) { sortableReady = true; makeSortables(); return Promise.resolve(true); }
    return new Promise(function (resolve) {
      var s = document.createElement('script');
      s.src = SORTABLE_SRC;
      s.integrity = SORTABLE_SRI;
      s.crossOrigin = 'anonymous';
      s.setAttribute('data-editor-ui', '');
      s.onload = function () { sortableReady = !!window.Sortable; makeSortables(); resolve(sortableReady); };
      s.onerror = function () { status('Drag and drop unavailable (SortableJS did not load)'); resolve(false); };
      document.head.appendChild(s);
    });
  }

  function fetchSource() {
    if (location.protocol === 'file:' || !window.fetch) return Promise.resolve(null);
    var url = location.href.split('#')[0].split('?')[0];
    return fetch(url, { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.text() : null; })
      .catch(function () { return null; });
  }

  /* ---------- events ---------- */
  function closestLeaf(t) {
    if (!textOn || !t) return null;
    var el = t.nodeType === 1 ? t : t.parentElement;
    var leaf = el && el.closest('[data-editor-leaf]');
    return leaf && wrap.contains(leaf) ? leaf : null;
  }

  function bindEvents() {
    wrap.addEventListener('input', function (e) {
      var leaf = closestLeaf(e.target);
      if (!leaf) return;
      if (leaf.matches('h2.sec')) syncNavLabel(leaf);
      clearTimeout(inputTimer);
      inputTimer = setTimeout(function () { inputTimer = null; refreshMarks(); pushHistory(); }, 500);
    });

    wrap.addEventListener('paste', function (e) {
      if (!closestLeaf(e.target)) return;
      e.preventDefault();
      var cd = e.clipboardData || window.clipboardData;
      var text = cd ? cd.getData('text/plain') || cd.getData('Text') || '' : '';
      document.execCommand('insertText', false, text.replace(/\s*[\r\n]+\s*/g, ' '));
    });

    wrap.addEventListener('drop', function (e) { if (closestLeaf(e.target)) e.preventDefault(); }, true);

    wrap.addEventListener('click', function (e) {
      var t = e.target;
      var b = t.closest && t.closest('.ed-bar button');
      if (b) {
        e.preventDefault();
        e.stopPropagation();
        var item = b.closest('[data-editor-item]');
        if (!item) return;
        if (b.classList.contains('ed-dup')) duplicate(item);
        else if (b.classList.contains('ed-del')) {
          if (item.getAttribute('data-editor-in') === 'sections') removeSection(item); else removeItem(item);
        }
        return;
      }
      if (t.closest && t.closest('.ed-bar')) { e.preventDefault(); return; }
      if (t.closest && t.closest('summary')) e.preventDefault();           // keep accordions open while editing
      if (textOn && t.closest && t.closest('[data-editor-leaf] a')) e.preventDefault();
    }, true);

    document.addEventListener('keydown', function (e) {
      var mod = e.ctrlKey || e.metaKey;
      if (mod && !e.altKey && (e.key === 'z' || e.key === 'Z')) { e.preventDefault(); if (e.shiftKey) redo(); else undo(); return; }
      if (mod && !e.altKey && (e.key === 'y' || e.key === 'Y')) { e.preventDefault(); redo(); return; }
      var leaf = closestLeaf(e.target);
      if (!leaf) return;
      if (e.key === 'Enter') {
        e.preventDefault();                                                  // no new blocks
        if (e.shiftKey && leaf.matches('details.acc > .body')) document.execCommand('insertLineBreak');
        return;
      }
      if (e.key === ' ' && leaf.matches('summary')) { e.preventDefault(); document.execCommand('insertText', false, ' '); }
    }, true);
  }

  /* ---------- start ---------- */
  function start() {
    var opener = document.querySelector('.opener');
    wrap = opener && opener.parentElement;
    if (!wrap) return;
    injectStyles();
    fetchSource().then(function (text) {
      var pdoc = null;
      if (text) {
        var openerIdx = text.indexOf('<section class="opener"');
        var footerIdx = text.indexOf('<footer');
        var startTag = '<div class="wrap">';
        var s = openerIdx < 0 ? -1 : text.lastIndexOf(startTag, openerIdx);
        var e = footerIdx < 0 ? -1 : text.lastIndexOf('</div>', footerIdx);
        if (s >= 0 && e > s) {
          sourceText = text;
          regionStart = s + startTag.length;
          regionEnd = e;
          pdoc = new DOMParser().parseFromString(text, 'text/html');
        }
      }
      if (!pdoc) pdoc = new DOMParser().parseFromString('<!DOCTYPE html>' + document.documentElement.outerHTML, 'text/html');
      var pOpener = pdoc.querySelector('.opener');
      var pristineWrap = pOpener ? pOpener.parentElement : wrap.cloneNode(true);

      markFixed(pristineWrap);
      recordOriginalState(pristineWrap);
      assignIds(pristineWrap);
      assignIds(wrap);
      readOriginals(pristineWrap);

      initialHTML = snapshotHTML();
      history = [initialHTML];
      pos = 0;
      base = hash(sourceText !== null ? sourceText : initialHTML);

      buildToolbar();
      bindEvents();
      reinit();
      offerRestore();
      return loadSortable();
    }).then(function () {
      readyResolve(true);
    }).catch(function (err) {
      status('Edit mode failed to start');
      if (window.console) console.error('editor.js:', err);
      readyResolve(false);
    });
  }

  /* Small API, handy from the browser console. */
  window.SIGEditor = {
    ready: ready,
    cleanHTML: function () { return cleanHTML(); },
    changesMarkdown: function () { return changesMarkdown(); },
    undo: function () { undo(); },
    redo: function () { redo(); },
    duplicate: function (el) { duplicate(el); },
    remove: function (el) { removeItem(el); },
    move: function (el, beforeEl) { moveItem(el, beforeEl); },
    commit: function () { commit(); },
    get dragAvailable() { return sortableReady; },
    get exactCopy() { return sourceText !== null; }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
