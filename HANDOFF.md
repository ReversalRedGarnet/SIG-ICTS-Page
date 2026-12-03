# Handoff: SIG ICT Services page redesign (mockup)

_Last updated: 3 December 2026_

## The task

David Air (Cybersecurity Technical Adviser, SIG-ICTS) asked the NextGen team to improve the SIG ICT Services page on the government portal and produce a mockup to show the Director.

- Live page: https://solomons.gov.sb/ministry-of-finance-and-treasury/sig-ict-services/
- His brief: explain who SIG ICTS is, what it does, how big and complex it is, and how good it is. Include its history ("where we come from, along with where we are now"). Keep the same layout and styles as the portal. A long page is fine.

## Where everything is

- **GitHub:** https://github.com/ReversalRedGarnet/SIG-ICTS-Page (branch `main`)
- **Local copy:** `C:\Users\Ayga\Documents\GITHUB Projects\Work\SIG-ICTS-Page`
- **Files:**
  - `index.html`: the mockup page (the chosen design, formerly "Option C")
  - `sources.html`: fact-check, listing every fact on the page with its status (Verified / Govt claim / To confirm) and source link
  - `shared.css`: portal chrome (header, navy menu, olive breadcrumb strip, footer) and shared components
  - `AUDIT.md`: light audit of the mockup (facts, tone, design rules, links, accessibility, production clean-up), with a Fix log at the end recording what was changed
  - `editor.js`: drag-and-drop edit mode for feedback sessions, opened by adding `?edit` to the page address. "Download index.html" gives a clean copy of the page and "Download changes" gives `changes.md`, a list of what was edited, moved, added or deleted.
  - `canvas.html`: ideas canvas for free brainstorming. It lays the page's blocks out on a large board that can be rearranged freely, like Canva or draw.io. It is a sketchpad only and does not change `index.html`.
  - `print/SIG-ICTS-page-print.pdf`: the whole page as a 9-page A4 portrait PDF (3 December 2026, new section order, sections run on), printed with headless Chrome (backgrounds off) from the live GitHub Pages site (https://reversalredgarnet.github.io/SIG-ICTS-Page/), so its links carry no local file path. Push first, then reprint from the live site after any change to the page.
- **Printing:** the page also prints directly from Edge or Chrome (Ctrl+P, A4 portrait). It keeps the portal colours, opens every dropdown, replaces the video and map with one line each, and runs the sections on without page breaks, keeping headings with what follows (print entries in the `AUDIT.md` Fix log).
- No build step. Plain HTML, CSS and JavaScript with relative paths. Logos, the intro video and the Roboto font load from the internet; edit mode also loads SortableJS from jsDelivr.

## Status (3 December 2026)

- All "Before Director review" findings in `AUDIT.md` are fixed, along with most accessibility and CSS findings (see the Fix log).
- Visual check done at 1280, 850 and 360px wide, with three tweaks (V1–V3 in the Fix log).
- After peer review, Sections 4 (Strategic Direction) and 5 (Organisation) were removed; the page now has four sections.
- David Air reviewed the draft (3 December 2026): approved to show the Director. The sections were reordered so that Services and Support come first (decision 10).

## Using edit mode in a feedback session

1. Open the page with `?edit` on the end (e.g. `index.html?edit` in Live Preview, or the GitHub Pages address plus `?edit`). Edits autosave in the browser.
   - Click text to edit it.
   - Hover over an item to drag it (↕), duplicate it (+) or delete it (×). Paragraphs work the same way, so + on a paragraph adds a new one below it.
   - On a section, × removes the whole section, with its menu entry. Undo brings it back.
   - To add or change a link, select the text (or click inside an existing link) and click "Link…". Leaving the address empty removes the link.
2. At the end of the session, click "Download index.html" and "Download changes".
3. Replace `index.html` with the downloaded copy, check `git diff`, then update `sources.html` from `changes.md`. Any changed or new fact becomes "To confirm" unless it is already sourced.

The exact-copy download needs the page served over http(s) (Live Preview or GitHub Pages), not opened as a file. `changes.md` also lists changed links.

## Using the ideas canvas (brainstorming)

Edit mode keeps the page's structure. The canvas is for trying layouts freely.

1. Open `canvas.html` (in Live Preview or on GitHub Pages). Every block of the page appears as a card on a large board, with one column per section.
2. Drag cards anywhere, resize them from the bottom-right corner and double-click to edit text. Use "Split" to break a card into its parts, the swatches to change a background, and "+ Text", "+ Heading", "+ Note", "+ Box" and "+ Image" to add new things. Zoom with the −/+ buttons or Ctrl and the mouse wheel.
3. The board autosaves in the browser. "Save board" downloads it as a file that can be sent to someone else and loaded with "Open board". "Print / PDF" prints the board. "Start again" rebuilds it from the current `index.html`.

The canvas never changes `index.html`. Ideas agreed on the board are then made on the real page, by hand or in edit mode.

## Decisions made

1. **Option C chosen.** Options A (refined classic) and B (dashboard) were dropped and are not in the repo.
2. **Same look as the other portal pages.** Navy `#003363` menu, olive `#C0BA23` breadcrumb strip and footer bar, gold `#A3910F` H2s, navy H3s, Roboto, grey footer. The live page's header, menu and footer are kept as they are.
3. **Formal tone (feedback, 29 Nov).**
   - No catchy headline; the title is just "SIG ICT Services" plus one factual line.
   - Section headings are a number and a title, one size, with no "Chapter" label.
   - Third person throughout ("SIG ICT Services…", never "we" or "our").
   - Short, direct sentences, with no friendly or storytelling phrasing.
4. **Section structure** (order since 3 December 2026, decision 10):
   1. Services (`#do`): mandate and purpose, three service levels plus the official long descriptions, Teams (one card per team, in a two-column grid), Essential Services, intro video
   2. Support, Documents and Contacts (`#work`): helpdesk, documents (real PDF links), Express Directory, location
   3. History (`#came-from`), in 4 eras: Establishment 2003–2013, Network Rollout 2013–2018, Strategy and Security 2019–2023, Current Period 2024–2026
   4. Current Operations (`#now`): key figures, SIGConnect growth bars, systems hosted
5. **All usable content from the live page is carried over** (29 Nov): the About text, the official service-level texts, Essential Services, the YouTube intro video (`ceKyByFJA-k`), all 8 documents with their real URLs, the Ministry of Finance link, the Express Directory with full titles, the location text, the Lengakiki Strip address, the contact form link and Facebook. Grammar fixes only.
6. **Design rules (standing preferences):**
   - Never split running text into multiple columns; card grids are fine.
   - No cards or callouts with a thin coloured vertical bar down one side.
   - Deliverables are files that work as-is on GitHub Pages.
7. **Placeholders** are shown as dashed yellow boxes (`<span class="ph">`). The banner at the top of the page explains them. Remove the banner (`.mock-ribbon`) and the `.ph` styling before anything goes live.
8. **Sections 4 and 5 removed after peer review (3 December 2026).** "Strategic Direction 2026–2030" (four pillars, SIGConnect modernisation, core values) and "Organisation" (org chart, Next Gen Junior Professional Program panel) were taken off the page for now and may return later. The old version is in git history (commit `4ee6780` and earlier). Their facts are kept in `sources.html` under "Not on the page".
9. **Seven teams confirmed (3 December 2026).** SIG ICTS staff confirmed seven teams: Onsite Support, Client Services, Desktop Support, Information Systems, Cybersecurity, Infrastructure and Networking. The Service Catalogue in the Services section (then Section 3) was replaced by a "Teams" list with one dropdown per team. The Express Directory is kept as carried over from the live page (five old divisions) and flagged as out of date with a placeholder.
10. **David Air's feedback (3 December 2026).** The draft is approved to show the Director, with one change: the information people need most often comes first. The sections were reordered from History, Current Operations, Services, Support to Services, Support, History, Current Operations. Content and section ids are unchanged; the H2s, side navigation and `sources.html` tables were renumbered. David suggested removing the intro video because it is old; it stays until the Director decides (see "Still to confirm").

## Still to confirm (needs people inside SIG ICTS)

- **Name change:** when "ICT Support Unit (ICTSU)" officially became "SIG ICT Services". 2016 documents already say SIG ICTS, but media and MoFT's 2025–27 Corporate Plan still say ICTSU. It is left off the timeline.
- **Team descriptions:** the one-line description of each of the seven teams was drafted from the team names and the old service list; check each with the team leads, especially which team handles email and user accounts, and which handles the Technical Standard and ICT procurement advice.
- **Express Directory update:** extensions and Deputy Director (or team lead) titles for the seven teams. The directory still lists the five old divisions, including "Network Infrastructure".
- **Message from the Director:** placeholder at the end of Section 3 (History).
- **Intro video:** the Director to decide whether to keep the YouTube intro video in Section 1 (Services). David Air suggested removing it because it is old.
- **Helpdesk figures:** requests resolved per year (placeholder tile).
- **Office details:** the helpdesk ticket process. (Opening days, Monday–Friday, were confirmed on 3 December 2026.)
- **Systems Hosted list:** which systems are still current (check with Information Systems).
- **MEHRD agreement (2026):** SIEMIS hosting moved to SIG ICT Services and four ICT positions added. The only source (MoFT vacancy notice) is offline and no Wayback copy was found on 3 Dec 2026; confirm with Information Systems.
- **Other material:** past Directors and years (Smith Iniakwala was Director around 2019), photos (building, data centre, JPP graduates), and anything from David's NextGen history briefing.

## Known gaps in the mockup

- **Map:** the Google Map is a placeholder ("keep the existing map embed from the current page").
- **Before going live:** see the "Before going live" rows in `AUDIT.md`: P1–P16 (banner, placeholders, crest, Translate box, `href="#"` links, map, video note, fallbacks, page chrome), L1 (Ministry of Finance link, http only), and H11 (820px/900px breakpoint mismatch; marked Optional in the audit). Also:
  - Remove the `<script src="editor.js" defer></script>` line from `index.html` and delete `editor.js` and `canvas.html`.
  - `HANDOFF.md` and `AUDIT.md` are public in the repo; remove them or make the repo private if that matters.
- **Fixes the live page needs anyway:**
  - The menu anchors `#service`, `#directory` and `#location` point to sections that are really named `#services`, `#dir` and `#add`.
  - The opening days are missing.
  - The expired 2019–2023 plan isn't marked as superseded.

## Key verified facts (full list and links in `sources.html`)

- 2011: Cabinet mandate. The unit began as a small unit in the Ministry of Finance, and Australia has supported it since 2003.
- June 2013: SIGConnect launched (85 Honiara offices). Dec 2016: 5,350 users across 110 Honiara agencies and 48 in the provinces. 2019: more than 6,000 users. 2025: 200+ offices and 7,500+ daily active users.
- 2018–20: Security Operations Centre built up with Australia's Cyber Cooperation Program. Nov 2021: eight-project ICT package (about SBD 8.9 million).
- 2024: Junior Professional Program begins (30 graduates over 3 cohorts; figure to confirm with JPP staff, as the first cohort included continuing students). Nov 2025: Noro Data Centre opens (AUD 1.3 million). Sept 2025: Digital Strategy 2026–2030 published. (The 2026 SIEMIS hosting agreement with MEHRD is now "To confirm"; see above.)
- Director: Steve Erehiru (named in the 2025 strategy). No longer on the page since Section 5 was removed; kept in `sources.html`.

## Email reply to David (neatened draft; check whether it was sent)

> Hi David,
>
> Thanks for this. We'll discuss it amongst ourselves and brainstorm some ideas.
>
> To confirm: are a few wireframe mockups what you'd like us to bring back for the Director? And is there any particular direction you'd prefer we take it?
>
> Regards,
> A.D. Orihao

## Dev setup (new PC, done 3 Dec 2026)

- Git for Windows 2.56.1. Name and email are set globally.
- VS Code extensions:
  - Claude Code
  - Live Preview
  - Prettier
  - Code Spell Checker (plus the British English dictionary)
  - GitLens
- Claude Code CLI 2.1.334, installed and working.
- Optional, not yet done: turn on Format On Save with Prettier as the default formatter, and set the spell checker to en-GB.
- Day-to-day work: use a normal (non-admin) PowerShell, then `git pull` before working and `git add -A`, `git commit -m "..."`, `git push` after.

## Prompt to start a new chat

> I'm continuing the SIG ICT Services page mockup. Read HANDOFF.md, AUDIT.md, index.html and sources.html in this repo first. Keep the formal tone, the portal look and the design rules listed in HANDOFF.md. Next I want to: [your next step].

Possible next steps:
- Fill in the confirmed details from SIG ICTS staff.
- Draft the cover email to David or the Director, with the PDF attached.
- Turn the mockup into a WordPress-ready version.
