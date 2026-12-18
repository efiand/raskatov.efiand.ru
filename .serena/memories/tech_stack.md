# Tech stack

- **Runtime:** Node.js, чистый ESM (`"type":"module"`). TypeScript только для типов (`src/types/*.d.ts`, JSDoc-аннотации в `.js`), транспиляции нет.
- **Framework:** нет своего — всё над shared-зависимостью `site-core`.
- **Dependency pin:** `"site-core": "github:efiand/site-core#<ver>"` в `package.json` (при локальной разработке core — `file:../site-core`).
  - INVARIANT: версия пина в `package.json` и рефы reusable-workflow в `.github/workflows/ci.yml` (`@<ver>`) должны совпадать. При апдейте — менять оба. Актуальная версия — читать из `package.json`, не из `.cursor/rules/project.mdc` (там бывает устаревший пример).
- **Bundler (client):** rolldown — `rolldown.config.js`, вход `src/client/entries/main.js` → `public/bundles/main.js` (ESM, minify). Алиасы `#common`/`#core` заданы отдельно и здесь.
- **CSS build:** PostCSS — `postcss.config.js`; исходники `src/client/css/{main,manuscript}.css` → `public/bundles/*.css`.
- **Lint/format:** Biome — `biome.json` наследует `site-core/config/biome.core.json` (в хосте настроек стиля почти нет).
- **Tests:** встроенный `node --test` (изоляция на уровне процессов), запуск через обёртку site-core.
- **CI/Deploy:** GitHub Actions, push в `main`; сборка и деплой delegated to site-core reusable workflows.