# Audit: SIG ICT Services page mockup

_3 December 2026_

Checked: index.html, sources.html and shared.css against HANDOFF.md (decisions 2, 3, 5, 6 and 7) and against each other, covering facts, tone, design rules, links, HTML/CSS/accessibility, mobile CSS and production clean-up. Links were tested with simple HTTP requests. Nothing was checked against new sources.

## Summary

1. **F1**: the "1st provincial backup data centre in the Pacific" number tile states a "Govt claim" as plain fact. The timeline attributes the same claim to SIG correctly.
2. **F2**: 2016 is given as "158 sites" in the growth bar but as "110 agencies… and 48" in the timeline. sources.html says the 2016 measure is agencies.
3. **F3–F5**: several claims have no source row: "revenue… policing, health" systems, the "2024–25" period for the 30 graduates, and "full government support" in 2010.
4. **F6**: the only source for the 2026 MEHRD/SIEMIS item returns 404.
5. **T1–T2**: the helpdesk steps use second person ("your name"), and the side-nav label "Strategic Direction" does not match the H2 "4. Strategic Direction 2026–2030".

## 1. Facts vs sources.html

The official texts carried over from the live page have no grammar or spelling errors. The growth bar widths match their figures (85/200 ≈ 42%, 158/200 = 79%). The only "Govt claim" row (sources.html:72) appears in two places: index.html:227 (correctly attributed) and index.html:243 (not attributed, see F1).

| ID | Priority | Location | Finding | Suggested fix |
|---|---|---|---|---|
| F1 | Before Director review | index.html:243 | The tile "1st / provincial backup data centre in the Pacific" states the Govt claim from sources.html:72 as fact. It also says "data centre" where the source says "data facility". | Attribute the claim to SIG in the tile label, as at line 227. |
| F2 | Before Director review | index.html:252 (vs 213) | The bar says "158 sites (110 Honiara, 48 provinces)". The timeline says "110 agencies in Honiara and 48 in the provinces", and sources.html:88 says the 2016 measure is agencies. | Use "agencies" in the bar label. |
| F3 | Before Director review | index.html:239 | "revenue… policing, health" have no row: rows 84–86 cover customs, payroll/HR, finance, justice, fisheries, email and the portal. "all hosted in-country" goes further than row 84. | Add sources for these items, or remove them. |
| F4 | Before Director review | index.html:244 | "30 … graduates, 2024–25": row 87 gives no date for cohort 3. Cohort 2 is dated Mar 2025, and the AHC release backing row 106 is dated May 2026. | Confirm when cohort 3 finished, then state it in row 87 and in the tile. |
| F5 | Before Director review | index.html:204 | "The proposal receives full government support." has no row. Row 58 covers only the proposal. | Add the source to row 58, or remove the sentence. |
| F6 | Before Director review | sources.html:74 | The only source for the MEHRD/SIEMIS item (index.html:228, 294), https://solomons.gov.sb/?p=70428, returns 404 (tested 3 Dec 2026). The vacancy closed 23 Sept 2026. | Replace it with an archived copy or the agreement itself. |
| F7 | Optional | index.html:219 | "The 2019–2023 Plan is launched": row 66 sources the Plan's content but not a launch. | Use "published", or add a launch source to row 66. |
| F8 | Optional | index.html:220 | The page says "first submarine internet cable" and "730 km domestic cable"; row 68 says "first submarine cable" and "730 km domestic network". | Use the same wording as row 68. |
| F9 | Optional | index.html:226 | The page says "completes placement in July"; row 70 says "celebrated July 2024". | Use the same wording as row 70. |
| F10 | Optional | index.html:331, 345 | "a division of the Ministry of Finance and Treasury" and "supported by the Solomon Islands–Australia Partnership" have no explicit row. | Name both in rows 103–106. |
| F11 | Optional | index.html:356–357, 384, 399–402 | The helpdesk email, phone numbers, P.O. Box 26 and 8:00am–4:30pm hours have no explicit row. Row 98 names only the "location text" and the address. | List them in row 98. |
| F12 | Optional | index.html:245 | "15 years (since 2011)" is worked out from the 2011 mandate, but no row records this. | Note it as a derived figure in row 59. |
| F13 | Optional | index.html:261 | The caption reads "Source: SIG and MoFT publications", but rows 85–86 cite media (Scoop, Solomon Times). | Make the caption match the sources. |
| F14 | Optional | sources.html:66, 71, 72 | Some rows hold details that are no longer on the page: "users grew more than ten-fold" (66) and "AUD 1.3m" (72). Rows 71 (Aug 2025) and 72 (Nov 2025) both back the page's "2025" without saying which date it uses. | Mark the unused details as background, and say which date the page relies on. |
| F15 | Optional | index.html:293 (vs 373–375) | The page says "Pre-Qualified Supplier arrangement"; the document titles say "Pre-Qualified Arrangement" and "Approved Pre-Qualified Suppliers List". | Use the document titles' term. |
| F16 | Optional | index.html:201, 210, 217, 224, 402 | Era ranges and opening days are written with a spaced en dash ("2003 – 2013"); elsewhere the page uses an unspaced one ("2019–2023"). | Use one style throughout. |

## 2. Tone

All six H2s follow "N. Title", all use `h2.sec` (one size), and none has a "Chapter" label. "Our Telekom" (index.html:345) is a company name, so it does not break the tone rule.

| ID | Priority | Location | Finding | Suggested fix |
|---|---|---|---|---|
| T1 | Before Director review | index.html:356–358 | The helpdesk steps use second person and imperatives: "with your name, ministry, extension…", "Or call…", "Quote the ticket number…". | Rewrite in the third person, e.g. "Requests include the officer's name, ministry…". |
| T2 | Before Director review | index.html:187 (vs 304) | The side-nav label "Strategic Direction" does not match the H2 "4. Strategic Direction 2026–2030". The other five labels match. | Make the label and the heading identical. |
| T3 | Optional | index.html:227 | This sentence runs to 31 words, and "which SIG describes as…" grammatically attaches to "government systems", not to the data centre. | Split it into two sentences, with the claim attached to the Noro Data Centre. |
| T4 | Optional | index.html:306 | This sentence runs to 36 words, and "transform the Solomon Islands Government into a … government" repeats "government". | Split it and remove the repetition. |
| T5 | Optional | index.html:239 | The second sentence lists eight system areas in one run (26 words). | Split it. |
| T6 | Optional | index.html:11 (CSS comment) | "a long-scroll story, 'where we came from -> where we are now -> where we're going'". | Reword or delete the comment. |
| T7 | Optional | sources.html:99 | "who we serve". | Use "who SIG ICT Services serves". |
| T8 | Inherited (no action) | index.html:449 | "Brought to you by" is the portal's own footer wording. | Keep. |

## 3. Design rules

- **Running text in columns:** no issues found. `.values`, `.pillars`, `.numbers` and the org chart are card grids, and the timeline uses separate boxes.
- **Vertical side bars:** no issues found. `.story::before` (index.html:37, 129) is the timeline axis and `.org .unit::before` (88) is an org-chart connector; neither is attached to a card.

| ID | Priority | Location | Finding | Suggested fix |
|---|---|---|---|---|
| D1 | Optional | index.html:310 | The People pillar dot uses `#c9a300`, which is not a palette colour (neither olive, gold nor logo yellow). The white letter on it is about 2.4:1. | Use a palette variable, e.g. a navy letter on `var(--logo-yellow)` (about 7.5:1). |
| D2 | Optional | index.html:54 | The number band uses hard-coded `#7a730a` (a darkened olive). This looks intentional, since white on the palette olive is only 2.0:1. | Define it as a variable in shared.css. |
| D3 | Optional | index.html:66, 106 | `#2d5f8f` (third service level, growth-bar gradient) is a mid-navy tint used twice and looks intentional. | Define it as a variable. |
| D4 | Optional | index.html:22–24, 50, 85–88, 95–99, 114 | Other hard-coded colours: the greys `#555`, `#888`, `#d8d8d8`, `#c9c9c9`, `#444`; the olive tints `#f5f3e2` (nav hover) and `#f4f6ea` (JPP panel); the video colours `#1d2b3a`/`#cfd9e4`; the map colours `#e9edf1`/`#6a7783`. All look intentional. | No change needed. Optionally move the tints to variables. |
| D5 | Inherited (no action) | shared.css:14, 75 | The green link colour `#23794a` and Roboto Condensed for the header name both come from the live portal. | Keep. |

## 4. Links and anchors

- All six `href="#…"` anchors (index.html:184–189) point to ids that exist. All ids are unique.
- Returned 200: all 8 document PDFs, the contact form, both logo images, the Google Fonts stylesheet and the live SIG ICTS page.
- The mailto addresses are well formed, and no link text is duplicated or mismatched.
- The relative paths (`shared.css`, `sources.html`, `index.html`) match the filenames' case, and there are no absolute local paths.
- For the 26 `href="#"` placeholder links, see P12.

| ID | Priority | Location | Finding | Suggested fix |
|---|---|---|---|---|
| L1 | Before going live | index.html:377 | The Ministry of Finance link uses `http://www.mof.gov.sb/Homepage.aspx`: not https, and it timed out from here (not checked). It was carried over from the live page. | Confirm the current MoFT URL and use https. |
| L2 | Optional | index.html:284, 403 | YouTube embed and Facebook page: not checked (the connection was blocked from this machine). | Open both in a browser. |
| L3 | Optional | sources.html:65, 68, 70–71, 87, 106 | Not checked (blocked or rate-limited): cybilportal.org, dfat.gov.au, ministers.dfat.gov.au, offshore-energy.biz (429), sundayisles.islesmedia.net (4 links), solomonstarnews.com (403), the AHC media release (520). All other source links returned 200 except F6. | Open them in a browser before the review. |

## 5. HTML, CSS and accessibility

- **Markup:** all tags are balanced, there are no duplicate ids, and no invalid nesting was found.
- **Accessible names:** images have sensible alt text, the iframe has a title, and every `<summary>` has text.
- **Contrast that passes:**
  - number band: 4.9:1 (labels 4.6:1)
  - era pills and table header: 12.7:1
  - service levels: 12.7, 9.5 and 6.7:1 (small text 5.4:1)
  - pillar dots: blue 6.5:1, green 5.0:1, navy 12.7:1
  - links: 5.4:1
  - gold years in the timeline: 3.2:1, which passes as large bold text
- **Mobile at about 375px:** nothing should overflow. Tables and chips wrap, the number tiles fit in two columns, and the header name (about 315px) fits.

| ID | Priority | Location | Finding | Suggested fix |
|---|---|---|---|---|
| H1 | Before going live | index.html:94 | The helpdesk step numbers are white on olive, about 2.0:1. | Use navy circles (12.7:1). |
| H2 | Before going live | index.html:28, 119 | At 900px and below, the sticky section bar is about 58px tall but `.chapter` has `scroll-margin-top: 20px`. After a tap, the H2 lands under the bar. | Set `scroll-margin-top` to about 70px inside the 900px rule. |
| H3 | Optional | index.html:203–228 | The timeline uses `h4` directly under the H2 "1. History", skipping h3. | Change these to h3, keeping the same styling. |
| H4 | Optional | index.html:152 | The menu toggle has a name but no `aria-expanded` or `aria-controls`. | Add them and update `aria-expanded` in the same onclick. |
| H5 | Optional | index.html:182 | The side navigation is an `<aside>` with no label, and the active item is not marked with `aria-current`. | Use `<nav aria-label="…">` and set `aria-current` in the script. |
| H6 | Optional | index.html:113 | Core-value titles are gold on white at 15px bold, about 3.2:1. That fails for text of this size. | Use navy, or a size of at least 18.7px bold. |
| H7 | Optional | index.html:23 | The side-nav numbers are `#888` on white, about 3.5:1, at 12px. | Use `var(--muted)` (about 5.2:1). |
| H8 | Optional | shared.css:177–178 | The tags are just under 4.5:1 at 11.5px: "Superseded" is 4.0:1 and "Current" is 4.4:1. | Darken the tag text slightly. |
| H9 | Optional | index.html:15, 17, 29, 46, 47 | Dead CSS: `.opener h1 em`, `.scrollcue`, `.kicker`, `.ev .yr.ph` and `.org .top .ph` match nothing on the page. | Delete these rules. |
| H10 | Optional | shared.css:136, 166–171 | Dead CSS: `.lead`, `.btn`, `.btn.alt` and `.btn.gold` are used by neither page. | Delete these rules. |
| H11 | Optional | shared.css:187 (vs index.html:117) | The two stylesheets switch to their mobile layout at different widths (820px and 900px). Between 821 and 900px, the full desktop menu sits above the one-column layout. | Use the same breakpoint in both, if wanted. |
| H12 | Optional | index.html:135 | At 640px and below, every growth bar is `width:100%`, so 85, 158 and 200+ look the same length. | Keep `--w` on mobile and drop only `min-width`. |
| H13 | Optional | index.html:122–123 | Below 900px, five teams in two columns leave one alone on the last row, and `.stem` still drops from the Director box with nothing to connect to. | Hide `.stem` below 900px, or let the last team span both columns. |
| H14 | Inherited (no action) | shared.css:103–112, 148, 152–156 | Portal colours: breadcrumb and footer bar are white on olive (2.0:1, breadcrumb at weight 300), and footer headings are gold on grey (2.9:1). | Keep (decision 2). |
| H15 | Inherited (no action) | index.html:435 | The third footer column has an empty heading (`&nbsp;`), copied from the portal footer. | Keep. |

## 6. Production-readiness

| ID | Priority | Location | Finding | Suggested fix |
|---|---|---|---|---|
| P1 | Before going live | index.html:140; shared.css:41–50 | The `.mock-ribbon` banner, including a sample `.ph` and a link to the internal sources.html. | Remove it. |
| P2 | Before going live | shared.css:51–57; index.html:46–47, 57 | `.ph` styling. | Remove it once the values are confirmed. |
| P3 | Before going live | index.html:6 | The title reads "SIG ICT Services (mockup)". | Remove "(mockup)". |
| P4 | Before going live | index.html:231 | `.ph`: "Message from the Director (to be provided)". | Waiting for the Director's text. |
| P5 | Before going live | index.html:246 | `.ph`: "#,###" helpdesk requests resolved per year. | Waiting for the ITSM figure from Client Support Services. |
| P6 | Before going live | index.html:261 | `.ph`: "Confirm current list with Information Systems". | Waiting for Information Systems. |
| P7 | Before going live | index.html:339 | `.ph`: "or 'Infrastructure Systems'?" | Waiting for the team name to be confirmed. |
| P8 | Before going live | index.html:358 | `.ph`: "confirm process" (ticket number). | Waiting for Client Support to confirm the helpdesk process. |
| P9 | Before going live | index.html:402 | `.ph`: "Monday – Friday". | Waiting for the opening days. |
| P10 | Before going live | index.html:144; shared.css:69–73 | The coat of arms is a CSS-gradient placeholder. Its `aria-label` sits on a plain `<span>`, so screen readers ignore it. | Use the portal's real crest image with alt text. |
| P11 | Before going live | index.html:452; shared.css:159–163 | The "Translate »" box is fake and fixed bottom-right, where it covers content on mobile. | Remove it; the portal supplies the real widget. |
| P12 | Before going live | index.html:143, 154–161, 167–168, 417–441 | There are 26 `href="#"` links (brand, menu, breadcrumb, footer), and the "▾" sub-menu markers have no sub-menus. | Use the portal's real links and menu. |
| P13 | Before going live | index.html:406; index.html:99 | Map placeholder. | Use the existing map embed from the live page. |
| P14 | Before going live | index.html:283, 97–98 | The video fallback text "(existing video on the current page)" is an internal note that shows if the embed fails. | Remove the `.video-ph` span. |
| P15 | Before going live | index.html:148, 176, 448; shared.css:82–85 | The `onerror` fallbacks exist only for offline viewing. They include an off-palette Brush Script wordmark in `#2aa0b8`. | Remove them. |
| P16 | Before going live | index.html:142–171, 412–452 | The header, menu, breadcrumb, footer and copyright bar are mockup copies of the portal theme. | Carry over only the page content (the opener and `.layout`). |
| P17 | Optional | index.html:455–461 | The inline script that highlights the active section; WordPress may strip `<script>`. The page still works without it. | Check how the CMS handles it. |

## Already known

These items are already in HANDOFF.md, so they are not new findings:

- When "ICT Support Unit (ICTSU)" became "SIG ICT Services" (left off the timeline).
- Team name: "Network Infrastructure" or "Infrastructure Systems" (P7).
- Message from the Director (P4).
- Helpdesk requests per year (P5).
- Opening days and the helpdesk ticket process (P8, P9).
- Whether the Systems Hosted list is current (P6).
- Past Directors, photos and the content of David's history briefing.
- The print sheets use a placeholder crest and a text badge instead of the real logos; they need regenerating.
- The Google Map placeholder (P13).
- Fixes the live page needs anyway: menu anchors `#service`, `#directory` and `#location`, missing opening days, and the 2019–2023 plan not marked as superseded.
- The banner and `.ph` styling are to be removed before going live (decision 7; P1, P2).

## Fix log

_3 December 2026. Only index.html, sources.html and AUDIT.md were edited. All 7 `.ph` placeholders are kept._

- **F1:** Number tile label changed to "provincial backup data facility in the Pacific, as described by SIG (Noro, 2025)". "1st" is kept as the figure.
- **F2:** 2016 growth bar changed to "158 agencies (110 Honiara, 48 provinces)". sources.html row 88 changed from "158 sites" to "158 agencies" to match.
- **F4:** Graduates tile changed to "Junior Professional Program graduates from the first three cohorts"; the dates are removed.
- **F7:** "The 2019–2023 Plan is launched" changed to "is published".
- **F8:** The page now uses the row 68 wording: "first submarine cable" and "730 km domestic network". The row itself is unchanged.
- **F9:** 2024 entry changed to "The first cohort of 10 SINU graduates is celebrated in July", matching row 70.
- **F10:** New sources.html row: "a division of the Ministry of Finance and Treasury", Verified, source the current SIG ICTS page. New row: "supported by the Solomon Islands–Australia Partnership", To confirm, because the existing JPP sources say only "Australian-supported".
- **F11:** sources.html row 98 now lists P.O. Box 26, the phone numbers, helpdesk@sig.gov.sb and the 8:00am–4:30pm hours as carried over from the current page.
- **F12:** sources.html 2011 row now notes that "15 years" is derived (2026 minus the 2011 mandate).
- **F13:** Systems Hosted caption changed to "Sources: Digital Strategy 2026–2030 and media reports (see fact-check)." The placeholder is kept after it.
- **F14:** sources.html rows 66 and 72 mark "users grew more than ten-fold" and "AUD 1.3m" as background, not on the page. Row 72 states that the page's "2025" for Noro relies on the Nov 2025 handover; row 71 points to it.
- **F15:** "Pre-Qualified Supplier arrangement" changed to "Pre-Qualified Arrangement".
- **F16:** Era pills changed to "2003–2013", "2013–2018", "2019–2023" and "2024–2026"; opening days to "Monday–Friday" (inside its placeholder) and hours to "8:00am–4:30pm".
- **T1:** The three helpdesk steps are rewritten in the third person, with the mailto link and the "confirm process" placeholder kept.
- **T2:** Side-nav label changed to "Strategic Direction 2026–2030".
- **T3:** The 2025 Noro sentence is split into two; the second reads "SIG describes it as the first provincial backup data facility in the Pacific."
- **T4:** The Strategy sentence is split into "…Strategy 2026–2030 was published in September 2025. It aims to transform the Solomon Islands Government so that it is digitally driven, efficient and transparent."
- **T5:** The systems sentence is split after "fisheries"; the second sentence reads "These systems are all hosted in-country in the government private cloud." No system areas were added or removed.
- **T7:** sources.html "who we serve" changed to "who SIG ICT Services serves".

### Second pass (3 December 2026): index.html, shared.css

- **H1:** Helpdesk step number circles changed to navy with white text (12.7:1).
- **H2:** In the 900px media query, `.chapter { scroll-margin-top: 70px; }`. The sticky section bar measures 59px (8+8px padding, 7+7px link padding, 28px circle, 1px border).
- **H3:** The 14 timeline titles changed from `h4` to `h3`, and `.ev h4` became `.ev h3` with the same declarations.
- **H5:** `<aside class="chapters">` changed to `<nav class="chapters" aria-label="Page sections">`. The script now sets `aria-current="true"` on the active link and removes it from the others. All styling uses the `.chapters` class, so it still applies.
- **H6:** Core-value titles changed from gold to navy (12.7:1).
- **H7:** Side-nav number circles now use `var(--muted)` for the number (5.3:1); the border is kept.
- **H8:** "Superseded" tag text changed to `var(--muted)` (4.7:1). "Current" tag text uses the new `--logo-green-dark: #3a7529` (4.9:1).
- **H9:** Deleted `.opener h1 em`, `.scrollcue`, `.kicker`, `.ev .yr.ph` and `.org .top .ph`.
- **H10:** Deleted `.lead`, `.btn`, `.btn.alt` and `.btn.gold` from shared.css, after grep confirmed neither page uses them.
- **H12:** At 640px and below, the growth bars keep their `--w` width with only `min-width` dropped. Labels wrap inside the bar (`overflow-wrap: anywhere`). At 360px the narrowest bar (85, 42%) is about 107px wide, and its longest word, "(Honiara)", fits.
- **H13:** Below 900px, `.org .stem` is hidden and the fifth team spans both columns.
- **D1:** People pillar dot changed to `var(--logo-yellow)` with a navy letter (7.6:1).
- **D2:** New `--olive-dark: #7a730a` in shared.css, used by the number band.
- **D3:** New `--navy-3: #2d5f8f`, used by the third service level and the growth-bar gradient.
- **T6:** The style-block comment now reads "Page layout: long single page with section navigation".

### Third pass (3 December 2026): sources checked, index.html, sources.html, HANDOFF.md

- **F3:** Section 2 now reads "…systems for customs, payroll and HR, justice, health and fisheries. Key systems are hosted in-country in the government private cloud." "Revenue" and "policing" are removed because their only source is a 2013 vehicle licensing system. Row 84 adds health (CT scanning machine, Digital Strategy p. 8) and "key systems" on the in-country cloud (p. 8). Row 85 adds a background note that the 2013 Drivers and Vehicle Licensing system was used by IRD and the Police.
- **F5:** Supported. Row 58 adds that the proposal received "full and unreserved Government support" (Scoop, June 2013). Page unchanged.
- **F6:** No Wayback copy of solomons.gov.sb/?p=70428 was found (the wider archive search was offline). Row 74 is now "To confirm" with that note. The page text is kept, and the item is added to "Still to confirm" in HANDOFF.md.
- **F10a:** The live page uses no term for the relationship; it sits under MoFT in its breadcrumb and web address. The page and the row now say "part of the Ministry of Finance and Treasury" (Verified: live page placement and the MoFT-published Digital Strategy).
- **F10b:** The Partnership row is now Verified. Telebere, Mar 2025 says "with support from the Solomon Islands-Australia Partnership, launched the JPP". Page unchanged.

### Visual check (3 December 2026)

- **V1:** Noro number tile label changed to "provincial backup data facility in the Pacific, according to SIG". "1st" is kept; the timeline and sources.html are unchanged.
- **V2:** The bracketed detail in each SIGConnect growth bar is wrapped in `<span class="bar-detail">`. At 640px and below `.bar-detail` is hidden, so each label ("85 offices", "158 agencies", "200+ offices") fits on one line; desktop is unchanged.
- **V3:** The mockup "Translate »" box is hidden at 640px and below (new media query at the end of shared.css); wider screens are unchanged.

### Peer review (3 December 2026): Sections 4 and 5 removed; index.html, sources.html, HANDOFF.md

- **Removed from index.html:** Section 4 "Strategic Direction 2026–2030" (`#going`: strategy summary, four pillars, SIGConnect Modernisation, Core Values) and Section 5 "Organisation" (`#who`: org chart, Next Gen Junior Professional Program panel), with their side-nav links and the two extra dividers. "Support, Documents and Contacts" is now Section 4 (id `work` kept); the side nav and H2s run 1–4. They may return later; the old version is in git history.
- **CSS deleted (index.html style block):** `.pillars`, `.pillar` (and `.pillar .dot`, `b`, `p`), all `.org` rules, `.values` and `.jpp`, plus their rules in the 900px media query. grep confirmed nothing else on the page used them. The "growth bars, chips" comment was updated to match.
- **sources.html:** the third table is now "3–4. Services, Support and Contacts". Five rows whose claims are no longer on the page (strategy vision/focus areas/core values, SIGConnect modernisation, Director's name, JPP description and graduates' employers, JPP Partnership support) moved, unchanged, to a new table "Not on the page (Sections 4 and 5 removed, 3 December 2026)".
- **P7 no longer exists on the page:** the "or 'Infrastructure Systems'?" placeholder went with the org chart, leaving 6 `.ph` placeholders. The team-name question stays open in HANDOFF.md. Findings that referred to the removed sections (for example H6, H13, D1) no longer apply to the page.

### Seven teams (3 December 2026): index.html, sources.html, HANDOFF.md

- **Section 3:** "Service Catalogue" renamed "Teams", with the intro "SIG ICT Services delivers its services through seven teams." The seven catalogue dropdowns were replaced by one per confirmed team (Onsite Support, Client Services, Desktop Support, Information Systems, Cybersecurity, Infrastructure, Networking), same markup, first one open. Every fact from the old catalogue appears in a team text; only the word "collaboration" and the general "connectivity support" were not carried over. The three service levels and their official texts are unchanged.
- **Section 4:** the Express Directory table is unchanged; its intro line gains the placeholder "To be updated to the seven current teams and their extensions" (7 `.ph` placeholders on the page again).
- **sources.html:** the "Service list" row is replaced by "Seven teams" (Verified, staff confirmation) and "Team descriptions" (To confirm). The "Team names and extensions" row now covers the Express Directory only, marked out of date, and the "Network Infrastructure vs Infrastructure Systems" row is reworded for the new Infrastructure and Networking teams.

### Print support (3 December 2026): shared.css, index.html

- **Problem:** printed from Edge/Chrome, the page lost its background colours (white text on navy/olive printed as pale grey on white), closed dropdowns printed closed and the video printed as an empty box.
- **shared.css:** new `@media print` block at the end: colours forced to print (`print-color-adjust: exact`), `@page` A4 with 12mm margins, Translate box hidden, menu shown as one wrapped row with the "☰ Menu" button hidden, Solomon Is. wordmark and three footer columns restored (A4 is narrower than the 820px breakpoint). Header, breadcrumb, footer, footer bar and mockup banner are kept.
- **index.html:** new `@media print` block: side navigation and dividers hidden, single column, each section after the first on a new page, no page breaks inside timeline boxes, the number band, service levels, dropdowns, table rows or helpdesk steps, headings and era pills kept with what follows, "+"/"–" markers hidden. The video box is replaced in print by one line, "Video: Introduction to SIG ICT Services – https://www.youtube.com/watch?v=ceKyByFJA-k" (a `hidden` paragraph inside `.video`, so the screen and canvas.html are unaffected). A small script opens every closed dropdown on `beforeprint` and closes the same ones on `afterprint`.
- **Checked:** headless Chrome PDF (A4 portrait, backgrounds off by default): 12 pages, colours print, all seven team texts and the three service-level texts present, no timeline box or number tile split. Screenshots at 1280px and 390px are byte-identical before and after. Page text and screen layout unchanged; the `print/` sheets were not regenerated.

### History timeline redesign and print fixes (3 December 2026): index.html, shared.css

- **Problem (reviewer feedback):** the alternating left/right timeline left half of every row empty (Section 1 was 3,286px tall at 1280px). Each dot was 22px wide, not 16px, because `box-sizing: border-box` does not reach `::after`, so it sat 3px off the line (measured on all 14 events, also on phones). The pale `--gold-soft` line did not match the olive rings, and years alternated sides, so they could not be scanned.
- **New layout (above 640px), CSS only:** single-sided. Years sit right-aligned in an 84px gutter, level with each event title. A solid 2px `--olive` line runs at 100px. Dots are 18px, `box-sizing: border-box`, filled olive with a 4px page-colour ring, centred on the line. All boxes are on the right, one per row, up to 640px wide, with the same white box style. Era pills are left-aligned with the boxes. `.ev.l` / `.ev.r` stay in the HTML for editor.js and are styled the same.
- **Phones (640px and below):** same layout as before (line at the left, year inside the box, era pills centred). The line and dot now use the new style, and the dot is centred on the line.
- **Measured:** dot centre minus line centre is 0.0px for every event at 1280, 1000, 760 and 390px (was ±3.0px). There is no overlap between years, dots, boxes and era pills, and the widest year ("2013–15", 81.5px) fits the 84px gutter. Section 1 height before → after: 3,286 → 2,312px (1280); 3,473 → 2,335px (1000); 3,395 → 2,329px (760); 3,443 → 3,443px (390). No timeline text, dates or era names changed.
- **Number band:** the "#,###" placeholder tile gets 8px below its dashed outline, so it no longer touches its label (screen and print).
- **Print:** page background is white (`html`, `body` and the main `body > .wrap`) instead of the light grey panel. The breadcrumb and footer `.wrap` keep their colours. The PDF is now 10 A4 pages (was 12), and no timeline box is split. Page 1 now ends after the 2003 box, with some space left. Section 2 now starts on page 4, so the nearly blank page is gone. The footer still has page 10 to itself.
- **Print footer:** the three footer link columns (`.site-footer`) are hidden in print; the olive footer bar (logo and copyright) is kept, with `break-inside: avoid` so it is not split. Still 10 pages: the bar does not fit under the map placeholder on page 9, so it prints alone at the top of page 10. Screen unchanged.
- **Print map:** the grey `.map-ph` box is hidden in print and replaced by one line, "Map: the existing Google Map from the current page will be shown here." (a `hidden` paragraph inside `.map-ph`, like the video line, so the screen and canvas.html are unaffected). The PDF is now 9 pages and the footer bar ends page 9.
- **Print sheets replaced:** `print/sheets/` (13 PNGs) and `print/SIG-ICTS-OptionC-print.pdf` (out of date: placeholder logos, removed Sections 4 and 5) are deleted. They are replaced by `print/SIG-ICTS-page-print.pdf`, 9 A4 portrait pages printed from `index.html` with headless Chrome (backgrounds off). Its sources link points to the GitHub Pages address, not a local file path. README.md and HANDOFF.md updated; this resolves the print-sheet item under "Already known" above.

### Sections reordered after David Air's review (3 December 2026): index.html, sources.html, HANDOFF.md

- **Change:** the draft is approved to show the Director, with the most-used information first. New order: 1. Services (`#do`), 2. Support, Documents and Contacts (`#work`), 3. History (`#came-from`), 4. Current Operations (`#now`). Section content and ids are unchanged (checked: the page's lines are identical apart from order and the `<!-- N -->` comments). H2s and side navigation are renumbered to match, with one divider between sections and none after the last.
- **Order dependencies checked:** no page text says "above", "below" or "Section N". The print rule `.chapter ~ .chapter` (new page for each section after the first) and the active-section script work by element and id, so they need no change. editor.js renumbers sections by position, and canvas.html builds its columns in page order, so neither was changed.
- **sources.html:** tables reordered to 1–2 Services, Support and Contacts; 3 History; 4 Current Operations. Rows are unchanged, except that the 2011 row's cross-reference now reads `"15 years" (Section 4)` (was Section 2). The "Not on the page" heading now says "former Sections 4 and 5", so it is not read as the new Section 4.
- **Checked at 1280 and 390px:** every section has the same height and width as before; all four nav links resolve, and their labels match the H2s; no in-page anchor is broken. The intro video stays for now (the Director to decide). The print PDF was not regenerated and still shows the old order.
- **Print PDF reprinted (3 December 2026):** `print/SIG-ICTS-page-print.pdf` was printed with headless Chrome (A4 portrait, backgrounds off) from the live GitHub Pages site after the reorder was pushed (`bb2599b`). It has 10 pages in the new order, with no `file://` link and no local path. Links: 12 https, 3 mailto, and 1 http (Ministry of Finance, which serves http only; finding L1). No box is split across pages. Page 4 holds only "Essential Services" (3 lines), and pages 6 and 9 end their sections with about a third and half of the page empty, because each section starts on a new page.
- **Print: sections run on (3 December 2026), index.html print block only:** the rule that started each section after the first on a new page (`.chapter ~ .chapter { break-before: page }`) is replaced by 18px of space above each later H2. A new rule, `h3.sub + p:not(:last-child) { break-after: avoid }`, keeps an intro line with the block below it, so "Teams", its intro and the first dropdown stay together; H2s and H3s already avoid a break after them. Test print of the local file (not saved to the repo): 9 pages, no box split, no page ending with a heading or intro line. Only the last page (page 9, about a third full) is less than half full. Screen unchanged (identical screenshots at 1280, 1000 and 760px; identical section sizes at 1280 and 390px). The repo PDF still has the old page breaks until it is reprinted from the live site after pushing.
- **Print: growth bars kept with their caption (3 December 2026), index.html print block only:** `.growth { break-inside: avoid; break-after: avoid }` keeps the three SIGConnect growth bars whole and with the users caption below them; the "SIGConnect Growth" heading already stays with the bars. Test print of the local file: still 9 pages. The heading, bars and caption are now together at the top of page 9, and page 8 ends with the number band. Page 9 (last) is about half full. Screen unchanged (identical screenshots at 1280, 1000 and 760px; identical section sizes at 1280 and 390px).
- **Print PDF reprinted again (3 December 2026):** after the print changes above were pushed (`6819b10`), `print/SIG-ICTS-page-print.pdf` was reprinted from the live GitHub Pages site (A4 portrait, backgrounds off). It has 9 pages, with the same page breaks as the local test print: no box is split, and no page ends with a heading or intro line. Links: 12 https, 3 mailto, and 1 http (Ministry of Finance, L1), with no `file://` link and no local path.

### Review visual fixes (3 December 2026): index.html, editor.js, HANDOFF.md

- **Teams (Section 1):** the seven team dropdowns are replaced by a grid of small white cards (`.teams` / `.team`), two columns, one column at 640px and below. Each card shows the team name (`h4`, navy, bold, 15px, the same as the dropdown titles) and its description, always visible. The card style matches the timeline boxes (white, 1px `--line` border, `--radius`). The "Teams" heading, intro line and all team text are unchanged.
- **editor.js:** two selectors added so edit mode still covers the teams: `.team > h4` (team names; descriptions were already editable as `main p`) and a `teams` list (`.teams` / `.team`), so cards can be dragged, duplicated and deleted. Checked in `?edit`: 14 editable texts and 7 movable cards in the grid. canvas.html is unchanged: the grid becomes one card on the board, but "Split" does not break it up, because `.teams` is not in canvas.html's list of splittable groups.
- **Video:** the intro video block moved, unchanged, from between Service Levels and Teams to the end of Section 1, after Essential Services. The Director still decides whether to keep it.
- **Timeline:** the 640px `max-width` on `.ev .box` is removed, so the event boxes end on the same right edge as the tables, dropdowns, number band and map. Measured right edges at 1280, 1000, 760 and 390px: every block ends at 1156, 976, 736 and 366px respectively (the boxes ended at 1146 at 1280px). Dots still centred on the line (0.00px), and no overlaps between years, dots, boxes and era pills.
- **Map placeholder:** `text-align: center` and 20px padding, so its text is centred when it wraps onto two lines on phones (390px), as it already was on one line on desktop. The print rule resets the padding.
- **Checked at 1280, 1000, 760 and 390px:** no horizontal overflow (page scroll width equals the window width), no element past the main column's right edge, no overlapping team cards and no team text overflowing its card.
- **Print:** `.team` added to the `break-inside: avoid` list. Test print of the local file (not saved to the repo): still 9 pages; the teams print as a two-column grid on page 3, with no card split. The `beforeprint` script still opens the three Service Levels dropdowns (the teams no longer need it). No page ends with a heading or intro line. `print/SIG-ICTS-page-print.pdf` is now out of date until it is reprinted from the live site.
- **canvas.html, Split for the teams grid (3 December 2026):** `.teams` added to the groups "Split" can break up, so the grid splits into seven team cards, two per row as on the page (each piece shows its card full width). Split now also moves the cards below the group in the same column down when the pieces need more height than the group had, so they no longer cover the next heading (this applies to every group; before, the last split piece could sit on top of the card below). Checked on a scratch copy of the board: 7 pieces, no overlapping cards after splitting the teams and then a timeline, and Undo restores the grid and the cards' positions.
- **Opener centred over the content column (3 December 2026), index.html:** above 900px the logo badge, H1 and subtitle were centred on the whole page, about 129px left of the content column below them. The opener now has a left padding equal to the side-nav column plus the gap, from two new variables (`--nav-w: 210px`, `--nav-gap: 48px`) that `.layout` also uses, so they stay in step. The subtitle may reach up to half the gap past the column on each side, still centred, so it stays on one line at 1000px. At 900px and below the opener is unchanged. Measured: H1 centre equals the first service-level box centre at 1920 (1089px), 1280 (769px) and 1000px (629px); everything outside the opener has the same position and size as before at 1920, 1280, 1000 and 390px; print unchanged (same 9-page text layout). Only between 901 and about 960px does the subtitle now wrap onto two lines, which moves the page below it down 26px.
- **Print PDF reprinted (3 December 2026):** after the team cards, video move and opener fix were pushed (`ae193bc`, `ad63a7c`), `print/SIG-ICTS-page-print.pdf` was reprinted from the live GitHub Pages site (A4 portrait, backgrounds off). It has 9 pages, with the same text layout as the local test prints: the teams as a two-column card grid on page 3, no box or card split across pages, and no page ending with a heading or intro line. Links: 12 https, 3 mailto, and 1 http (Ministry of Finance, L1), with no `file://` link and no local path.

### JPP wording and new systems (3 December 2026): index.html, sources.html, HANDOFF.md

- **2024 History entry:** "The program begins. The first cohort of 10 SINU graduates is celebrated in July." is replaced by "The program begins with a mix of tertiary students from several universities, including USP and SINU, made up of both graduates and continuing students. The first cohort is celebrated in July." (supersedes F9 above). The sources.html row is updated to match and marked To confirm, to check with JPP staff; the July 2024 news reports are kept as links but noted as not supporting the new wording (they describe 10 SINU graduates).
- **Graduates tile:** "30 … graduates from the first three cohorts" is unchanged but now shown as a placeholder (`<b class="ph">30</b>`), and its sources.html row (10 + 9 + 11) is marked To confirm, because the first cohort included continuing students as well as graduates. HANDOFF.md's key-facts line notes that the figure needs confirming. The page now has 8 `.ph` placeholders (was 7).
- **Systems Hosted:** "Health (mSupply)" and "ICT Inventory (SIG-AMIS)" added as two more chips, with the same markup. A new sources.html row lists both as To confirm (no source yet; confirm with Information Systems). No count of systems appears on the page.
- **Print PDF:** `print/SIG-ICTS-page-print.pdf` still has the old wording until it is reprinted from the live site after pushing.
- **Opening days confirmed (3 December 2026), index.html, sources.html, HANDOFF.md:** "Monday–Friday" in the Location table is no longer a placeholder (resolves P9); the days and the 8:00am–4:30pm hours are unchanged. In sources.html the combined "Opening days; helpdesk ticket process" row is split: opening days Verified ("Confirmed, 3 December 2026"), helpdesk ticket process still To confirm. HANDOFF.md's "Office details" item now lists only the ticket process. The page now has 7 `.ph` elements: 6 placeholders plus the sample in the mockup banner (the earlier counts of 7 and 8 also included the banner sample).
- **Print PDF reprinted (3 December 2026):** after `8aed9be` was pushed, `print/SIG-ICTS-page-print.pdf` was reprinted from the live GitHub Pages site. It has 9 pages, with the same page breaks as before. It shows the new 2024 entry (page 7), "Health (mSupply)" and "ICT Inventory (SIG-AMIS)" (page 9), and the "30" tile in the dashed placeholder style (page 8). No box is split, and no page ends with a heading. Links: 12 https, 3 mailto, 1 http (L1); no `file://` link.
