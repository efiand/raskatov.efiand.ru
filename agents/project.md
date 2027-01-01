# raskatov.efiand.ru

Премиальный сборник Андрея Раскатова. Shared-код — [`site-core`](../node_modules/site-core) (`#core/*`). Shared-конвенции — junction [`agents/site-core/`](site-core/) (`code-style.md`, `workflow.md`, `communication.md`, …); **не дублируй** их в хосте. Ниже — конвенция на уровне хоста.

## Структура

- `app/common/` — `BOOKS`, `WORK_DATA`, `WORK_PAGES`, `MANUSCRIPT_PREFIX`; шаблоны; HTML-контент (`data/tales/`, `data/poem/`, `privacy.html`)
- `app/server/` — роуты (`tales/:slug`, `poem/:slug`, …), `app.js`, `page.js` (hyphenate, зеркало рукописи); article OG/JSON-LD — core (`articleWork` / `articleSeries` в `LayoutData`); `publishedTime` и sitemap `lastmod` — хост (`resolveSourcePublishedTime` для HTML в `app/common/data/`)
- `src/client/` — CSS (`main.css`, `manuscript.css`), BEM в `css/blocks/`, `entries/main.js`
- `src/types/view.d.ts` — `Book`, `LayoutData.isManuscript`, `RouteParams.isManuscript`

## configure-site

[`../app/common/configure-site.js`](../app/common/configure-site.js) — скаляры (`author`, `pubDate`, `version`, `yandexMetrikaId`, …). [`../app/server/lib/app.js`](../app/server/lib/app.js) — `setSiteConfig({ routes, publicPages })` (книга + рукопись). Client — `../src/client/entries/main.js`.

## Издания (книга / рукопись)

- Path-зеркало: `MANUSCRIPT_PREFIX` (`/manuscript`); sitemap — только книга ([`../app/server/routes/sitemap-xml.js`](../app/server/routes/sitemap-xml.js) фильтрует manuscript из `publicPages`)
- Dispatch: `createStandardRouteDispatcher({ resolveRequest: resolveManuscriptRequest })` — `resolvePathnamePrefix` (`#core/server/lib/route-dispatcher.js`) + `context: { isManuscript }`
- `renderPage` ([`../app/server/lib/page.js`](../app/server/lib/page.js)): entry `manuscript` / `main`, `faviconPrefix`, `MANUSCRIPT_IMAGE_PRELOAD_TEMPLATE`, `hyphenateRu`, `webAppTitle` «Рукопись»
- Шаблоны: [`../app/common/templates/layout.js`](../app/common/templates/layout.js), [`../app/common/templates/nav-ring.js`](../app/common/templates/nav-ring.js), [`../app/common/templates/toc.js`](../app/common/templates/toc.js) — переключение изданий и префиксы ссылок

## Стили и ассеты: легализованные исключения

- `src/client/css/common/reboot.css` — слой хоста между `common/global.core.css` и `common/global.css`: заголовки (`font-weight`, `text-align`) и `transition` ссылок. В перечне слоёв конвенции файла нет, это хостовое дополнение; `global.core.css` под него не правится
- Шрифты: `createRenderPage({ fonts: [] })` — ядровый preload-список отключён, ссылки `rel="preload"` собирают `BOOK_FONT_PRELOAD_TEMPLATE` и `MANUSCRIPT_FONT_PRELOAD_TEMPLATE` в [`../app/server/lib/page.js`](../app/server/lib/page.js). У изданий разные гарнитуры, а `renderFontPreloads` отдаёт один массив на оба бандла
- `public/favicon.ico` — вне набора конвенции (`favicon.svg`, `favicon-96x96.png`, `apple-touch-icon.png`, `site.webmanifest`); нужен старым браузерам и прямому запросу `/favicon.ico`, в `renderFaviconLinks` не участвует

## site-core

- Зависимость: `"site-core": "github:efiand/site-core#<tag>"` (локально — `file:../site-core` при разработке core)
- Импорты shared: `#core/common/*`, `#core/server/*`, `#core/client/*`, `#core/test-helpers/*` (гейты конвенции приезжают фабриками спеков; `#core/tools/*` нужен только тому, кто пишет проверку поверх своего дерева, — модули ядра разрешаются изнутри ядра)
- Алиасы `#common/*`, `#server/*`, `#client/*`, `#core/*` объявлены в ТРЁХ местах — при новом префиксе править все три: `package.json` → `imports`, `tsconfig.json` → `compilerOptions.paths`, `rolldown.config.js` → `resolve.alias` (client-бандлу хватает `#common`/`#core`). Внутри хоста — только алиасы, относительные `../../` в `app/` и `src/` не используются
- `postinstall`: `site-core-postinstall` — junction `agents/site-core`, `.editorconfig`, `.vscode/*`, шрифты, pre-commit
- Prod assets: `buildAssetQuery(getSiteConfig().version.CSS|JS)` → `?v=N&core=X.Y.Z`
- Ядро даёт типографские ярусы `._small` (кегль и межстрочный хоста — через `--small-font-size`/`--small-line-height`) и `._acute`, ширину самой длинной строки и центровку стиха — `.content--poem`; своих блоков под эти механизмы в хосте нет
- `articleWork` — `bookSlug` (слаг страницы сборника, он же фрагмент `@id` серии), `bookTitle`, `createdTime`; `createdPrecision` ставят только данные с неточной датой, год копирайта ядро выводит из `createdTime`
- CLI: `site-core-dev`, `site-core-lint`, `site-core-run`, `site-core-build-static-pages`

## Dev

`npm run dev` / `npm run preview` — `site-core-dev`. `createApp` из `../app/server/lib/app.js`. Порт: `DEV_PORT` (dev), `PORT` (preview/prod).

## Тесты

`npm test` — см. [`agents/site-core/testing.md`](site-core/testing.md) (§ Хосты). Project-specific — [`testing.md`](testing.md): manuscript, книги, hyphenate, privacy/mailto.

Гейты конвенции в самом тестовом прогоне (CI линтер не запускает):

- [`../test/tools/naming.spec.js`](../test/tools/naming.spec.js) — фабрика `registerNamingTests` (`#core/test-helpers/naming-tests.js`) с suite-именем хоста: именование функций, суффикс `_REGEXP` (1.17.0) и суффикс `Template` (спеки сняты значением по умолчанию)
- [`../test/tools/css-structure.spec.js`](../test/tools/css-structure.spec.js) — фабрика `registerCssStructureTests` (`#core/test-helpers/css-structure-tests.js`) списком правил хоста: `media-plain`, `media-unique`, `own-element` поверх ядровых `media-last` и `own-block` (новое ядровое правило не должно молча раздвигать строгость чужого дерева)
- [`../test/tools/asset-version.spec.js`](../test/tools/asset-version.spec.js) — фабрика `registerAssetVersionTests` (`#core/test-helpers/asset-version-tests.js`): `version.CSS`/`version.JS` в `app/common/configure-site.js` судятся по правке рабочего дерева против HEAD

## Деплой

Reusable workflows site-core — pin в [`../.github/workflows/ci.yml`](../.github/workflows/ci.yml). Opt-out deploy: **`[no-deploy]`**, **`[WIP]`**; skip CI: **`[skip`**. Подробнее — [`agents/site-core/workflow.md`](site-core/workflow.md).

## Прод (nginx)

`tools/prod/main.conf` — в git **хоста**; эталон — `config/nginx.host.example.conf` в site-core. Ключевое: `location = /sw.js` с `expires -1` (иначе `max-age` из общего JS-location задерживает новый service worker) и явный повтор заголовков безопасности внутри `location ^~ /__` (один `add_header` в location отменяет наследование уровня `server`). Деплой nginx **не** перезапускает — после правки вручную `nginx -t && nginx -s reload`.
