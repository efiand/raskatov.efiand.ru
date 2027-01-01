# SSR routing & render pipeline

Серверная часть (MPA, отдаёт/генерит HTML). Точка входа — `app/server/lib/app.js:createApp()`.

## Поток запроса

`createHttpServer` → `createStandardRouteDispatcher` (site-core) → резолвит маршрут из `routes` по pathname → метод `GET` роута возвращает `{ page: LayoutData }` → `renderPage(LayoutData)` → HTML.

- `resolveRequest: resolveManuscriptRequest` срезает `MANUSCRIPT_PREFIX` и кладёт `context.isManuscript` в параметры (см. `mem:editions`).

## Реестр маршрутов

`app/server/routes/index.js` — карта pathname→route: `/` (main), `/tales/:slug`, `/poem/:slug`, `/privacy`, `/sitemap.xml`, `/__/404`, `/__/update`. Каждый роут — объект `{ async GET(params){ return { page } } }`, params типизирован `RouteParams` (содержит `slug`, `isManuscript`).

## Рендер

`app/server/lib/page.js` оборачивает core `createRenderPage`:

- до template-рендеринга к `pageTemplate` применяется `hyphenateRu` (переносы); контент произведений проходит через него, а служебные регионы — `CHROME_REGION_REGEXPS` в `app/server/lib/page.js` (строка копирайта, `content--centered`, `h2`) — вычищаются тем же вызовом через `skipRegions`: `hyphens: none` разрыва по U+00AD не отменяет, поэтому снятие делает рендер, а не CSS. По собранному изданию: 5 839 переносов было на 37 страницах, стало 4 966 (снято 470 в копирайте, 327 в центрированных строках и 76 в заголовках). Страж — `test/server/page.spec.js`.
- собирает `LayoutData` (meta/OG/JSON-LD/ассеты) и вызывает `renderLayout` (`app/common/templates/layout.js`).
- article OG/JSON-LD формируются в core из полей `articleWork`/`articleSeries` в `LayoutData` (хост их только заполняет).

## Данные страницы произведения

`app/server/lib/work-page.js:getWorkPage({ book, slug, description, isManuscript })` — читает HTML-контент (см. `mem:content`), кэширует в модуле (`cache`), собирает `LayoutData` (заголовок, время, copyright, блок «Оставить отзыв»). `publishedTime`/sitemap `lastmod` — через `resolveSourcePublishedTime` по файлу источника (хост-логика, не core).

## Конфиг сайта

`setSiteConfig` вызывается дважды: `app/common/configure-site.js` (скаляры: author, pubDate, version, yandexMetrikaId, privacyRevisionDate, cookieConsent) + `app/server/lib/app.js` (`routes`, `publicPages`). Client-инициализация — `initSiteClient()` там же.
