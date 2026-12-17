# Independent Engineer — Software, Systems & Applied Research

An English-first portfolio with an Italian translation, written in HTML, CSS and JavaScript. No build step, framework or backend is required. The pages request Space Grotesk, Inter and IBM Plex Mono from Google Fonts and include local font fallbacks.

## Local preview

From the repository root, run `python3 -m http.server 5173` (or `py -m http.server 5173` on Windows).

- [English home](http://localhost:5173/index.html?lang=en)
- [Italian research section](http://localhost:5173/index.html?lang=it#research)
- [Infocert](http://localhost:5173/project.html?lang=it#identity)
- [Teaching](http://localhost:5173/index.html?lang=it#teaching)
- [MYCA](http://localhost:5173/project.html#myca)
- [FPGA experiment](http://localhost:5173/project.html?lang=it#fpga)
- [Embedded control demo](http://localhost:5173/project.html?lang=it#energy/project-demo)

The language switch remembers the choice in local storage when available. Project links use dedicated `case-<id>.html` pages with crawlable English fallback content and social title/description. Legacy `project.html#id` and `project.html?id=id` links still work. Run `node scripts/generate-cases.mjs` after editing `portfolio.js` or `project.html`.

## Content and layout

- `i18n.js` contains UI translations; `portfolio.js` contains 18 bilingual project records, professional history, disciplines and search topics. Edit the English and Italian text together. The HTML includes English fallback copy. Use a short `brief` with contributions for concise assignments and a full `detail` narrative for longer studies.
- `index.html` and `project.html` share navigation, profile settings and styles. Keep the menu destinations in sync. The default profile is intentionally anonymous. Leave the optional fields in `profile.js` empty to keep the contact section hidden. The publication link is public.
- `app.js` renders the three featured professional cases, two applied research studies, searchable archive and dedicated case pages. The dedicated `archive.html` shows all 18 projects and supports search and filters. The homepage retains an archive entry link. `geometry-lab.html` hosts all five mathematical models; the home hero uses only the harmonic model.
- Teaching is a single timeline entry linked from the hero. The optional `stores` field on a project lists verified iOS and/or Android links for the mobile discipline, featured cards and case pages. Omit an unavailable platform. Use a bilingual `storeNote` when the current product differs from the period described.
- `styles.css` and `studio.css` define the responsive layout. Technology hints live in `tech.js`. They support hover, touch and keyboard navigation with arrow keys and Escape.
- `geometry.js` powers Living Geometry. `studies.js` supplies original conceptual diagrams. `demos.js` uses sample data for the energy, industrial layout, server dependencies, retail, identity and FPGA models. Keep client material private.

The [FPGA study in Energies](https://doi.org/10.3390/en11040739) compares hardware with software for video filtering and separately evaluates partial reconfiguration against static hardware. Keep the baselines and experimental conditions with each result.

## Public profile

The default `profile.js` remains anonymous. Only populate the optional `name`, `email`, `linkedin` and `cv` fields when ready to publish. Empty contact fields hide contact links.

## Checks

Run all seven dependency-free checks with Node.js from the repository root.

```sh
for test in tests/*.mjs; do node "$test" || exit 1; done
```

The tests cover translations, navigation, case rendering, search and filters, illustrated plates, geometry, interactions and technology hints. They use model tests and a lightweight simulated DOM. For visual QA, check both languages at phone, tablet and desktop widths, including the expanded menu, keyboard focus, reduced motion and demo links.
