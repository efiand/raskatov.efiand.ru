# Tech stack

- **Runtime:** Node.js, чистый ESM (`"type":"module"`). TypeScript только для типов (`src/types/*.d.ts`, JSDoc-аннотации в `.js`), транспиляции нет.
- **Framework:** нет своего — всё над shared-зависимостью `site-core`.
- **Dependency pin:** `"site-core": "github:efiand/site-core#<ver>"` в `package.json` (при локальной разработке core — `file:../site-core`).
  - INVARIANT: версия пина в `package.json` и рефы reusable-workflow в `.github/workflows/ci.yml` (`@<ver>`) должны совпадать. При апдейте — менять оба. Актуальная версия — читать из `package.json`.
- **Bundler (client):** rolldown — `rolldown.config.js`, вход `src/client/entries/main.js` → `public/bundles/main.js` (ESM, minify). Алиасы `#common`/`#core` заданы отдельно и здесь.
- **CSS build:** PostCSS — `postcss.config.js`; исходники `src/client/css/{main,manuscript}.css` → `public/bundles/*.css`.
- **Lint/format:** Biome — `biome.json` наследует `site-core/config/biome.core.json` (в хосте настроек стиля почти нет).
- **Tests:** встроенный `node --test` (изоляция на уровне процессов), запуск через обёртку site-core.
- **CI/Deploy:** GitHub Actions, push в `main`; сборка и деплой delegated to site-core reusable workflows.
- **Прод (nginx):** `tools/prod/main.conf` — свой файл хоста (site-core его не генерирует), пути ведут в `.../current/`; деплой nginx НЕ перезапускает — после правки вручную `nginx -t && nginx -s reload`.
  - `location ^~ /__` с `internal` и `root` на `…/current/app` (служебные `/__/404`, `/__/update`); единственный `add_header` внутри location отменяет наследование заголовков безопасности уровня `server`, поэтому CSP/`X-Content-Type-Options`/`Referrer-Policy`/`X-Frame-Options`/`Permissions-Policy` повторены в нём явно.
  - `/sw.js` — отдельный `location = /sw.js` с `expires -1` (иначе `max-age` из общего regex-location на `*.js` задерживает обновление service worker'а). Кеш-политику в location задавать через `expires`, не через `add_header`.
