# raskatov.efiand.ru — Overview

Литературный MPA «Премиальный сборник Андрея Раскатова» на shared-фреймворке **site-core**. Два издания одного контента: **книга** (канон) и **рукопись** (зеркало). Server-side рендеринг в статику; client — только CSS + site init.

## Source map
- `app/common/` — доменные данные (`constants.js`: `BOOKS`, `WORK_DATA`, `WORK_PAGES`, `MANUSCRIPT_PREFIX`), `configure-site.js` (скаляры сайта), шаблоны (`templates/`), HTML-контент (`data/`).
- `app/server/` — SSR: `lib/app.js` (createApp), `lib/page.js` (renderPage), `lib/work-page.js`, `routes/` (обработчики).
- `src/client/` — CSS (`css/`, BEM в `css/blocks/`), `entries/main.js` (точкаrolldown-бандла).
- `src/types/view.d.ts` — типы представления (`Book`, `LayoutData`, `RouteParams`).
- `public/` — **сгенерированные** артефакты сборки + статика; `test/` — зеркалит `app/`.

## Project-wide invariants
- ESM (`"type":"module"`); Node.js, без своего фреймворка — вся логика через site-core.
- Импорты идут через import-map алиасы (`#common`, `#server`, `#client`, `#core`); они заданы синхронно в **трёх** местах — см. `mem:conventions`.
- site-core запинен по версии; версия должна совпадать в `package.json` и `.github/workflows/ci.yml` — см. `mem:tech_stack`.

## Где копать
- Роутинг и пайплайн рендера (route → LayoutData → HTML) — `mem:routes`.
- Механика двух изданий книга/рукопись (префикс, CSS, sitemap, favicon) — `mem:editions`.
- Модель контента произведений и HTML-данные — `mem:content`.
- Языки, зависимости, пины, тулинг — `mem:tech_stack`.
- Команды dev/build/test + Windows-нюансы — `mem:suggested_commands`.
- Стиль кода, алиасы, BEM, per-file конвенции хоста — `mem:conventions`.
- Что запускать по завершении задачи — `mem:task_completion`.