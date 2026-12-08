# Personal engineering portfolio

Starter v1 — English, responsive, dependency-free HTML/CSS/JavaScript. Based on the supplied five-page CV. No framework, tracking, cookies, external fonts or external JS needed. The illustrations are original conceptual SVG diagrams, not client screenshots. Nothing is deployed.

## Run locally

1. Extract the ZIP and open the `portfolio-starter` folder in Cursor.
2. Open `index.html` in a browser, or use Cursor's terminal:

   ```sh
   python3 -m http.server 5173
   ```

   On Windows, use `py -m http.server 5173` if `python3` is unavailable. Open http://localhost:5173.
3. Edit `profile.js` with your actual public name, email, LinkedIn, GitHub and CV path. Missing contact values are intentionally hidden. Do not invent URLs.
4. Review the case studies and experience timeline in `app.js`; copy, hero and other sections are in `index.html`; theme and layout are in `styles.css`.

## Before publishing

- Replace YOUR NAME. Confirm that freelance work remains ongoing and update the latest role after June 2026, if applicable. Remove the internal confirmation note from `app.js` after checking.
- Confirm authorization to use company/project names, project descriptions and any actual screenshots. Never upload internal screenshots, client data, access tokens or source code. The latest company is intentionally generic because its name was not provided.
- Add a sanitized CV PDF if desired (remove non-public information such as certification ID), and update `profile.js`.
- Check the AUTOCaT and MastroGPT links, confirm English claims, verify current certification status and add only verified metrics/results. Project links come from the supplied CV and were not checked online.
- Test navigation, filters, keyboard focus, mobile layouts and contact links. Set canonical URL, social preview and metadata after deciding the final domain.
- Publish the static files to a static hosting provider (e.g. GitHub Pages, Netlify, Cloudflare Pages or Vercel); no backend is needed. A custom domain and analytics are optional.

## AI workflow

`AGENTS.md` is the project brief; `AI-PROMPTS.md` contains copy/paste prompts for Cursor, Claude and ChatGPT. Use Git and make small commits. Review each diff before accepting it. No framework migration unless you decide it is worthwhile.

## Portfolio V2 — editorial engineering notebook

The V2 homepage separates five selected studies from a searchable index of all 18 cases. The new parametric instrument exposes harmonic order, amplitude, phase and contour twist. Three independent interactive studies model load shedding, industrial component/node mapping and service dependencies. All diagrams and example values are conceptual reconstructions, not client screenshots or production data.

Run locally with `python3 -m http.server 8000` and open `http://localhost:8000/`. No build step or external runtime dependencies.

Checks: `node tests/i18n.mjs`, `node tests/case.mjs`, `node tests/hero.mjs`, `node tests/geometry.mjs`, `node tests/studio.mjs`, `node tests/interactions.mjs`.

### Living models and illustrated case studies
The original pointer-reactive geometry engine is restored, with model-specific explanations in English and Italian. Each of the 18 cases includes context, an engineering walkthrough, an engineering perspective and scope notes. Original SVG domain illustrations and glyphs replace generic visual studies on the case pages; all figures are conceptual, never client screenshots.

The DVCI study also supports drag-and-drop addition/reordering, with click and arrow-button alternatives. Device and service illustrations are used in the interactive models as well as the project plates.
