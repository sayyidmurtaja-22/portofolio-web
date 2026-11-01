# Portfolio redesign: a code walkthrough

The website has one React page with English and Indonesian text. The latest design uses a white background, dark text, a red-orange accent, and grey sections. The reference is Digitize Service Page, adapted to a personal portfolio with real photos and project screenshots.

## 1. Start with the page order

Open `frontend/src/App.jsx`. React displays the components in the order written inside `<main>`:

```jsx
<Hero />
<About />
<Resume />
<Contact />
<Projects />
<Skills />
<AIWorkflow />
<Experience />
```

CV and contact now come directly after About. Contact has its own component instead of sharing the CV layout. Each section has an `id`. A link such as `href="#projects"` moves the browser to that section without a router or extra JavaScript.

## 2. How the two languages work

`frontend/src/LanguageContext.jsx` holds the website language. `LanguageProvider` wraps the app in `main.jsx`, so every section can read the same value.

```jsx
const { t } = useLanguage();
return <a href="#projects">{t('View my projects')}</a>;
```

For English, `t()` returns the original text. For Indonesian, it looks up that text in `frontend/src/data/translations.js`:

```js
"View my projects": "Lihat proyek saya"
```

The header selector calls `setLanguage()`. React then renders the translated text. An effect saves the choice in `localStorage` and changes the document language and title. If browser storage is blocked, the selector still works for the current visit.

When you change an English sentence, update its matching dictionary key too. This small dictionary avoids an extra translation dependency. The two versions share a URL; this change does not create separate `/en` and `/id` pages for search engines.

## 3. How the design is controlled

`frontend/src/index.css` contains the layout and reusable styles. The variables near the top define the main colors:

```css
--bg: #ffffff;
--ink: #18191b;
--surface: #eceeef;
--accent: #b83a24;
```

`.section-shell` limits content width. Grid creates the larger-screen layouts. Media queries change these layouts into a single column on smaller screens. `clamp()` lets headings grow within a minimum and maximum size. Tailwind's matching colors are in `frontend/tailwind.config.js`; update both places when changing the palette.

The old moving technology strip, decorative background grid, and scroll animations are removed. Motion is limited to short hover changes and anchor scrolling. The reduced-motion preference disables smooth scrolling.

## 4. How CV previews work

`Resume.jsx` has two local state values: the CV language and current page. These are separate from the website language. Changing the CV language resets the preview to page one.

```jsx
const [language, setLanguage] = useState('EN');
const [page, setPage] = useState(1);
```

The preview uses four PNG pages in `frontend/public/cv-preview/`, rendered from the two original PDFs. This avoids relying on a browser's embedded PDF viewer, which was blank in the test browser. Previous and Next buttons change the page; the buttons are disabled at the ends. The download and open links still use the original PDF files.

If you replace a PDF, regenerate its preview images too and match the page controls to the PDF page count. The current English and Indonesian CVs each have two pages. The images are previews, not a replacement for the readable PDF. The original CV PDFs were not edited in this redesign.

## 5. How projects and galleries work

`Projects.jsx` keeps the existing 11 project records. The first two have larger image layouts. The remaining projects use rows. `ProjectItem` is reused, so a new record does not require a new component.

Clicking a screenshot button stores the selected project in state. That opens `ProjectGallery.jsx`, which uses the native HTML `<dialog>`. The dialog supports Previous, Next, arrow keys, and Escape. Closing it immediately clears the selected project. This fixes a timing issue where opening another gallery quickly could close the new one.

Keep source-code links and screenshots as evidence. Do not create a demo link when the project has no public demo. The portfolio gallery is labelled as the previous design because those screenshots predate this update.

## 6. What changed in skills and certificates

`Skills.jsx` now explains implementation instead of listing logos. JavaScript examples describe `filter()`, `includes()`, `some()`, and immutable updates with `map()`. The SQL example explains date inputs, aggregation, and conversion of query results. The source links point to the public Marine Tech and Monitoring Website repositories under `sayyidmurtaja-22`, the account confirmed by this repository's Git remote.

Python, Flutter, and WebGIS descriptions use the existing project documentation. They are not presented as newly audited public GitHub repositories.

`frontend/src/data/profile.js` holds the work history and certificate records. Three organization/committee certificates were removed from the website list. Nine training and teaching-assistance certificates remain. The displayed count comes from `CERTIFICATES.length`, so it stays in sync with the records.

## 7. Practices to keep using

`AIWorkflow.jsx` adds a separate section directly after Skills. It explains AI-assisted development through this portfolio's actual requirements, language switch, and PDF preview fix. Every sentence uses the existing `t()` function, with Indonesian text in `frontend/src/data/translations.js`. It reuses the responsive `skill-entry` layout and adds no new state or dependencies.

- Explain a project with its purpose, your contribution, and evidence. Avoid skill percentages and unsupported performance claims.
- Keep repeated content in arrays and render it with `map()`. Use stable IDs as keys.
- Use links for navigation, buttons for actions, visible focus outlines, descriptive labels, and controls at least 44px tall.
- Keep missing data distinct from zero. A missing weather reading is not a zero reading.
- For future database improvements, use parameterized values and allowlisted identifiers. The linked weather export currently builds SQL through `$queryRawUnsafe`; this redesign does not claim that query is a security best practice or change that separate repository.
- Treat browser `localStorage` as local storage, not a shared database or an authentication boundary.

## 8. Verification

The production build runs with `npm run build` inside `frontend`. Browser flows are in `e2e/`: language switching and persistence, CV pages and language selection, navigation, and all seven project galleries. They run through Sokudo's E2E tools.

The final deployment and test results are recorded in `REDESIGN_VERIFICATION.md`. The language feature had a failing test before implementation and a passing test afterwards. Browser screenshots were inspected at the runner's 854px width; this is not a claim of testing every device size.
