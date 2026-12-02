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
  - `print/SIG-ICTS-OptionC-print.pdf`: 13 A4 print sheets (sheets 1 and 13 landscape)
  - `print/sheets/OptionC-sheet-01..13.png`: the same sheets as images
- No build step. Plain HTML and CSS with relative paths. Logos, the intro video and the Roboto font load from the internet.

## Decisions made

1. **Option C chosen.** Options A (refined classic) and B (dashboard) were dropped and are not in the repo.
2. **Same look as the other portal pages.** Navy `#003363` menu, olive `#C0BA23` breadcrumb strip and footer bar, gold `#A3910F` H2s, navy H3s, Roboto, grey footer. The live page's header, menu and footer are kept as they are.
3. **Formal tone (feedback, 29 Nov).**
   - No catchy headline; the title is just "SIG ICT Services" plus one factual line.
   - Section headings are a number and a title, one size, with no "Chapter" label.
   - Third person throughout ("SIG ICT Services…", never "we" or "our").
   - Short, direct sentences, with no friendly or storytelling phrasing.
4. **Section structure:**
   1. History, in 4 eras: Establishment 2003–2013, Network Rollout 2013–2018, Strategy and Security 2019–2023, Current Period 2024–2026
   2. Current Operations: key figures, SIGConnect growth bars, systems hosted
   3. Services: mandate and purpose, three service levels plus the official long descriptions, intro video, service catalogue, Essential Services
   4. Strategic Direction 2026–2030: four pillars, SIGConnect modernisation, core values
   5. Organisation: org chart (Director plus five teams), Next Gen Junior Professional Program
   6. Support, Documents and Contacts: helpdesk, documents (real PDF links), Express Directory, location
5. **All usable content from the live page is carried over** (29 Nov): the About text, the official service-level texts, Essential Services, the YouTube intro video (`ceKyByFJA-k`), all 8 documents with their real URLs, the Ministry of Finance link, the Express Directory with full titles, the location text, the Lengakiki Strip address, the contact form link and Facebook. Grammar fixes only.
6. **Design rules (standing preferences):**
   - Never split running text into multiple columns; card grids are fine.
   - No cards or callouts with a thin coloured vertical bar down one side.
   - Deliverables are files that work as-is on GitHub Pages.
7. **Placeholders** are shown as dashed yellow boxes (`<span class="ph">`). The banner at the top of the page explains them. Remove the banner (`.mock-ribbon`) and the `.ph` styling before anything goes live.

## Still to confirm (needs people inside SIG ICTS)

- **Name change:** when "ICT Support Unit (ICTSU)" officially became "SIG ICT Services". 2016 documents already say SIG ICTS, but media and MoFT's 2025–27 Corporate Plan still say ICTSU. It is left off the timeline.
- **Team name:** "Network Infrastructure" (live page) or "Infrastructure Systems" (a Sept 2026 job form)?
- **Message from the Director:** placeholder at the end of Section 1.
- **Helpdesk figures:** requests resolved per year (placeholder tile).
- **Office details:** opening days (Mon–Fri?) and the helpdesk ticket process.
- **Systems Hosted list:** which systems are still current (check with Information Systems).
- **MEHRD agreement (2026):** SIEMIS hosting moved to SIG ICT Services and four ICT positions added. The only source (MoFT vacancy notice) is offline and no Wayback copy was found on 3 Dec 2026; confirm with Information Systems.
- **Other material:** past Directors and years (Smith Iniakwala was Director around 2019), photos (building, data centre, JPP graduates), and anything from David's NextGen history briefing.

## Known gaps in the mockup

- **Print sheets:** a placeholder crest and a text "SIG ICT Services" badge appear instead of the real logos. Fetching the logos failed, so the sheets need regenerating with Chrome available.
- **Map:** the Google Map is a placeholder ("keep the existing map embed from the current page").
- **Fixes the live page needs anyway:**
  - The menu anchors `#service`, `#directory` and `#location` point to sections that are really named `#services`, `#dir` and `#add`.
  - The opening days are missing.
  - The expired 2019–2023 plan isn't marked as superseded.

## Key verified facts (full list and links in `sources.html`)

- 2011: Cabinet mandate. The unit began as a small unit in the Ministry of Finance, and Australia has supported it since 2003.
- June 2013: SIGConnect launched (85 Honiara offices). Dec 2016: 5,350 users across 110 Honiara agencies and 48 in the provinces. 2019: more than 6,000 users. 2025: 200+ offices and 7,500+ daily active users.
- 2018–20: Security Operations Centre built up with Australia's Cyber Cooperation Program. Nov 2021: eight-project ICT package (about SBD 8.9 million).
- 2024: Junior Professional Program begins (30 graduates over 3 cohorts). Nov 2025: Noro Data Centre opens (AUD 1.3 million). Sept 2025: Digital Strategy 2026–2030 published. 2026: SIEMIS hosting agreement with MEHRD.
- Director: Steve Erehiru (named in the 2025 strategy).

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

> I'm continuing the SIG ICT Services page mockup. Read HANDOFF.md, index.html and sources.html in this repo first. Keep the formal tone, the portal look and the design rules listed in HANDOFF.md. Next I want to: [your next step].

Possible next steps:
- Fill in the confirmed details as the team supplies them.
- Regenerate the print sheets with the real logos.
- Draft the cover email to David or the Director, with the PDF attached.
- Turn the mockup into the final WordPress-ready content.
