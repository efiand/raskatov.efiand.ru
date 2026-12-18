# SSR routing & render pipeline

Серверная часть (MPA, отдаёт/генерит HTML). Точка входа — `app/server/lib/app.js:createApp()`.

## Поток запроса
`createHttpServer` → `createStandardRouteDispatcher` (site-core) → резолвит маршрут из `routes` по pathname → метод `GET` роута возвращает `{ page: LayoutData }` → `renderPage(LayoutData)` → HTML.
- `resolveRequest: resolveManuscriptRequest` срезает `MANUSCRIPT_PREFIX` и кладёт `context.isManuscript` в параметры (см. `mem:editions`).

## Реестр маршрутов
`app/server/routes/index.js` — карта pathname→route: `/` (main), `/dabt/:id`, `/poem/:id`, `/privacy`, `/sitemap.xml`, `/__/404`, `/__/update`. Каждый роут — объект `{ async GET(params){ return { page } } }`, params типизирован `RouteParams` (содержит `id`, `isManuscript`).

## Рендер
`app/server/lib/page.js` оборачивает core `createRenderPage`:
- до template-рендеринга к `pageTemplate` применяется `hyphenateRu` (переносы); контент произведений проходит через него.
- собирает `LayoutData` (meta/OG/JSON-LD/ассеты) и вызывает `renderLayout` (`app/common/templates/layout.js`).
- article OG/JSON-LD формируются в core из полей `articleWork`/`articleSeries` в `LayoutData` (хост их только заполняет).

## Данные страницы произведения
`app/server/lib/work-page.js:getWorkPage({book,id,description,isManuscript})` — читает HTML-контент (см. `mem:content`), кэширует в модуле (`cache`), собирает `LayoutData` (заголовок, время, copyright, блок «Оставить отзыв»). `publishedTime`/sitemap `lastmod` — через `resolveSourcePublishedTime` по файлу источника (хост-логика, не core).

## Конфиг сайта
`setSiteConfig` вызывается дважды: `app/common/configure-site.js` (скаляры: author, pubDate, version, yandexMetrikaId, privacyRevisionDate, cookieConsent) + `app/server/lib/app.js` (`routes`, `publicPages`). Client-инициализация — `initSiteClient()` там же.