# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal portfolio site (Rajotiana Rakotondrazafy) built with Vue 3 + TypeScript + Vite, styled with Tailwind CSS v4. UI text is in French.

## Commands

Package manager is **Yarn** (Berry, `nodeLinker: node-modules`). Node `^20.19.0 || >=22.12.0`.

- `yarn` — install
- `yarn dev` — Vite dev server with HMR (includes `vite-plugin-vue-devtools`)
- `yarn build` — runs `vue-tsc --build` type-check and `vite build` in parallel (`run-p`)
- `yarn type-check` — type-check only
- `yarn lint` — ESLint with `--fix` (flat config in `eslint.config.ts`: `vue/flat/essential` + `@vue/eslint-config-typescript` recommended, Prettier rules disabled)
- `yarn format` — Prettier on `src/` (no semicolons, single quotes, printWidth 100)

There is no test framework configured.

## Architecture

- Single-page site. `src/router/index.ts` has one real route (`/` → `src/pages/HomePage.vue`); old paths (`/about`, `/projects`, `/contact`) redirect to `/#profil`, `/#projets`, `/#contact`, and anything else to `/`. Navigation in `src/components/HeaderComponent.vue` uses plain `#anchor` links.
- `HomePage.vue` only stacks the sections in `src/components/sections/` (Hero, Profile, Projects, Skills, Contact). Every section except the hero wraps `SectionLayout.vue` (title column on the left, sticky on `lg`, content on the right; the `id` prop is the anchor).
- All profile content (identity, contact, projects, skills, education) lives in `src/data/profile.ts`, sourced from the CV `src/assets/Rajotiana_CV_2027.pdf`. Edit content there, not in the components. `socialLinks` entries with an empty `url` are not rendered.
- Project screenshots: image files in `src/assets/projects/<project slug>/`, declared per project in `profile.ts` (`screenshots: [{ file, alt }]`). `src/data/screenshots.ts` resolves them with `import.meta.glob` (missing files are skipped with a dev warning); `src/components/ProjectGallery.vue` renders them with a native `<dialog>` viewer.
- `src/components/MigrationDiff.vue` is the hero's one orchestrated animation (PHP 5.6 lines marked removed, Symfony lines unfolding). It jumps to the final state under `prefers-reduced-motion`.
- Theming: color tokens are CSS variables in `src/assets/main.css` (light on `:root`, dark under `prefers-color-scheme` and `[data-theme='dark']`), exposed to Tailwind v4 through `@theme inline` as `paper`, `surface`, `ink`, `muted`, `line`, `indigo`, `ochre` (+ `-soft` variants). Use these utilities (`bg-paper`, `text-muted`…) rather than raw Tailwind colors or `dark:` variants. `src/composables/useTheme.ts` toggles `data-theme` and persists it to localStorage; an inline script in `index.html` applies it before first paint.
- Fonts: Schibsted Grotesk (text) and JetBrains Mono (code only), loaded from Google Fonts in `index.html`. Icons: `lucide-vue-next` only.
- The downloadable CV is `public/cv/Rajotiana_CV_2027.pdf` (`person.cvUrl`); replace both copies of the PDF when the CV changes.
- Contact form (`src/components/ContactForm.vue`) is a plain multipart HTML POST to FormSubmit (`https://formsubmit.co/<contactForm.formSubmitId>`, config in `src/data/profile.ts`). Each attachment is its own `<input type="file">` (FormSubmit limit: 10 MB total, checked client-side). FormSubmit redirects back via `_next` to `/?envoye=1#contact`, which shows the success message. No AJAX: FormSubmit only documents file uploads for normal form posts.
- `@` alias resolves to `src/`.

## Design
- Style sobre et distinctif, pas de look générique
- Mode sombre supporté
- Responsive mobile-first
- Accessibilité : contrastes, focus visibles, alt sur les images, HTML sémantique

## Règles design
- Pour tout travail d'interface (pages, sections, composants Vue),
  utilise le skill frontend-design avant d'écrire le code.
