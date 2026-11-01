# Portfolio redesign verification

Recorded 15 October 2026, Asia/Jakarta.

## Deployment

- Production: `https://murtaja-portofolio.vercel.app`
- Vercel project: `murtaja-portofolio`, existing TeknoSea project.
- Deployment: `dpl_9HcCb3nxgv6Nikxvgy9GrMxabXSA`, status READY.
- Production HTML returned HTTP 200 and references the same JS/CSS filenames as the local build: `index-DYFBny5M.js` and `index-DsOWQntE.css`.
- No Git commit or push was made.

## Checks actually performed

| Check | Result | Evidence |
| --- | --- | --- |
| Production build | PASS | Local and Vercel Vite builds completed, 44 modules |
| Source diagnostics | PASS where returned | No errors reported in changed JSX, CSS, HTML and translation files; the final Tailwind config and profile data responses timed out |
| Whitespace errors | PASS | `git diff --check` |
| Referenced local assets | PASS | All 33 project, certificate and PDF paths checked exist |
| Website language | PASS | EN/ID switching, document language and saved choice after navigation/reload |
| CV | PASS | Three preview pages, end boundary, language change resets to page one, selected download target |
| Page content | PASS | About, CV and Contact are adjacent in that order; nine certificates; organization entries absent |
| Navigation | PASS | Menu open, Escape, menu close after navigation, project/CV/contact destinations |
| Project galleries | PASS | Seven galleries, all screenshot captions, close buttons and Escape |

Production E2E run: `6ceaed65-e5e1-4441-8930-add8200a6335`. All four flows passed, 177 steps: gallery 81, language 24, navigation 25, content/CV 47. Machine results and screenshots are under `.sokudo/e2e/6ceaed65-e5e1-4441-8930-add8200a6335/`.

The language test first failed because the selector did not exist, then passed after implementation. During gallery testing, quick close/reopen actions exposed a native close-event timing issue. The close button now clears React state immediately; Escape uses `onCancel`. The gallery regression flow then passed locally and in production.

## Design checks

- PASS, visual direction: white `#ffffff`, neutral grey `#eceeef`, near-black text and red-orange `#b83a24`, following the user's latest Digitize reference. Energy 2, rhythm 2, motion 1. Italic accent text marks heading emphasis; black rounded buttons identify primary actions. The original graduation photo supplies personal identity.
- PASS, purposeful layout: introductory portrait, two-column About/CV, contact rows, two featured projects followed by project rows, detailed skill explanations and certificate lists. The old grid texture, moving logo strip, floating decorations and scroll animations are removed.
- PASS, content evidence: 11 existing projects retained; nine certificate links; no invented testimonials or skill percentages. Source links were read for Marine Tech and Monitoring Website. Other project details retain their existing documentation basis.
- PASS, tested interaction: production flows cover the language selector, CV controls, menu and galleries. Focus outlines and native buttons/selects/dialog are present. The PDF files remain downloadable. Photo/project images have descriptive alternative text.
- PASS, measured color pairs: accent on white 5.72:1; accent on grey 4.92:1; caption text on grey 5.21:1. The control border color on grey is 3.68:1, used for component boundaries, not body text.

## Limits and maintenance notes

- Screenshots were inspected at the runner's 854px width. Phone, large desktop, 200% zoom and every external destination were not fully exercised. CSS has explicit phone/tablet/desktop states, but source inspection is not a device test.
- The current English and Indonesian CV PDFs each have two pages; the English file matches the CV attached for the November 2026 content update. Organization certificates were removed from the website certificate list, not rewritten inside the PDFs.
- CV images are generated from the PDFs. Regenerate the four images in `frontend/public/cv-preview/` when a CV changes.
- English is the default. The header language choice is saved locally. This is one URL with two language views, not separate localized routes.
- Vercel's install reported 12 existing dependency vulnerabilities (5 moderate, 7 high). Dependency upgrades were outside this visual/content change and were not applied.
- Claude-mem tools were unavailable. Durable preferences were saved in Sokudo workspace memory; code changes, checks and limitations are documented here and in `CODE_WALKTHROUGH.md`.

## AI workflow section update, 15 October 2026

- Added `AIWorkflow.jsx` directly after Skills, with English and Indonesian copy grounded in this portfolio's design brief, language implementation, and PDF preview fix. Reused the existing responsive rows with one section border rule.
- Updated `App.jsx`, `index.css`, `data/translations.js`, `CODE_WALKTHROUGH.md`, and the existing language E2E flow. No dependencies added.
- PASS: local production build and LSP diagnostics for all four changed source files.
- PASS: language flow, 35 steps locally (`ac939967-3460-45c1-b200-6d08a25d1220`) and in production (`bba4f323-e21d-4286-a060-06c2f31e656d`). Covers section placement after Skills, English/Indonesian headings, language switching and persistence. Inspected the Indonesian section screenshot at 854px; no additional phone-width run was performed.
- Deployed to the existing Vercel project: `dpl_3z1BZeDEND32T8BeA9V1agbPKpGb`, aliased to `https://murtaja-portofolio.vercel.app`.
- Claude-mem remains unavailable; the layout note was saved through Sokudo workspace memory. This update's changes and verification are recorded here.

## Original redesign source scope

The frontend components, profile data, styles, entry point and build configuration were read, along with the backend contact modules and project notes. The packaged WebGIS deployment assets are a separate copied project and were not fully audited or changed. No claim is made that every binary, PDF, generated file, or copied deployment source was read line by line.

## White design redeployment, 16 October 2026

- User confirmed the previous white design and authorized production deployment. The working frontend already contained that design, so no source restoration or new visual changes were needed. The dark-green Git HEAD was not restored.
- Production deployment `dpl_8tn8wwGw1gXEoyReHRDyLsNiGSin` is READY and aliased to `https://murtaja-portofolio.vercel.app`.
- Local and Vercel builds passed. Production returned HTTP 200 with the same built assets as local: `index-D8pGXsDx.js` and `index-C3RfausV.css`.
- All four existing E2E flows passed locally (`25bb9f8c-b406-49b2-9e5d-bad8972bb5af`) and in production (`4e2962ac-f758-4cba-907b-1e94dbeeb5d3`): 188 steps per run covering EN/ID, language persistence, CV controls, navigation, content, and seven galleries.
- Inspected local home/CV screenshots and the production home screenshot at the runner's 854px width. Full phone and wide desktop viewport testing remains outside this check.
- All 39 referenced local assets, including six generated CV previews, exist. Git whitespace check passed. LSP reported no errors in App, main, LanguageContext, Navbar, ProjectGallery, Resume, and index.css.
- No fatal functional regression was observed in the checked flows. This is not an exhaustive security audit. npm audit still reports 12 dependency findings (7 high, 5 moderate, 0 critical); major dependency upgrades were not applied during the design restoration. Vercel also warns that the existing `name` configuration property is deprecated.
- No commit or push was made. Claude-mem was unavailable; this file records the verification and Sokudo memory records the chosen design.


## CV content update — 1 November 2026

- Source: attached English CV, SHA-256 `07c482d408eaea4b7f2be39501e4bbd13744883f27dcefd44622790f5ee2c1f8`. The public English PDF was already byte-identical; both public PDFs have two pages and were preserved.
- Updated profile dates, career summary, Kesatria and QA evidence, education achievements, language proficiency, RAG description, and their Indonesian translations. Added two skill rows using the existing layout. Organization/committee certificates remain excluded.
- Re-rendered `en-1.png`, `en-2.png`, `id-1.png`, and `id-2.png` from the current PDFs at 150 DPI. All four passed a pixel-for-pixel comparison. Visually inspected the English first page and Indonesian experience screenshot.
- PASS: `npm --prefix frontend run build`; `node --check` for profile data and translations; new literal translation coverage; `git diff --check`.
- PASS: Sokudo `profile-content`, 58 steps, run `a5148189-c8ad-44b5-a22f-b868d6c273b8` (the companion language job in that run failed). CV pagination, page limits, reset on language change, download targets, updated experience and education, and certificate exclusions passed.
- PASS: Sokudo `portfolio-language`, 44 steps, run `6d6ed550-14c7-4fce-8d18-89f9803028cd`. Its earlier added Kesatria assertion failed; the final flow revisits the experience anchor and escapes literal parentheses before asserting the full translated sentence. EN/ID switching and language persistence passed.
- LSP: edited JSX components reported no errors. Translation diagnostics initially reported no errors; later translation and profile-data requests timed out. Syntax checks and production build passed, but those timeouts are not LSP passes.
- Limits: no deployment performed; gallery/responsive flows were not rerun for this content-only update. The browser console reported an unidentified 404; the tested flows passed, but this does not prove every asset or external link loads.

## Deployment attempt — 1 November 2026

- User authorized deployment of the current portfolio, including CV updates and removal of GPA/IPK from page text. Original CV PDFs and their previews remain unchanged.
- PASS: local production build (45 modules); assets `index-BUplqfrO.js` and `index-C3RfausV.css`. `git diff --check` passed with line-ending warnings.
- BLOCKED: `vercel deploy --prod --yes` from `frontend` returned `deploy_failed: Not authorized`. No successful deployment or production alias update was reported.
- `vercel whoami` confirmed `sayyidmurtaja-22`; project inspection succeeded for the existing TeknoSea `murtaja-portofolio` project. The precise cause of deployment authorization failure is unresolved.
- Production E2E was not run because the new version was not deployed. Deployment access must be restored, then deployment and production verification retried.
- No application source was changed in this attempt. Claude-mem tools were unavailable; persistence through that service was not performed. This file records the outcome.
