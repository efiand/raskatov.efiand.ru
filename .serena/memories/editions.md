# Editions: книга / рукопись

Ключевая domain-механика хоста: один контент рендерится в двух изданиях. **Книга** — канон (`/`, `/dabt/:id`, `/poem/:id`). **Рукопись** — зеркало под префиксом `MANUSCRIPT_PREFIX` (`/manuscript`, `/manuscript/dabt/:id`, …).

## Резолв издания
`resolveManuscriptRequest` (app.js) режет префикс и ставит `context.isManuscript`. Дальше `isManuscript` сквозاً в LayoutData/RouteParams (тип — `src/types/view.d.ts`).

## Что отличается в рукописи
- **CSS-entry:** `manuscript` вместо `main` (`getPageAssetsOptions` в page.js; исходник `src/client/css/manuscript.css`).
- **faviconPrefix** = `MANUSCRIPT_PREFIX`; доп. `<link rel=preload>` на `/images/back.webp` (`MANUSCRIPT_IMAGE_PRELOAD_TEMPLATE`).
- **webAppTitle** = «Рукопись»; `og:url` указывает на manuscript-URL.
- **Cookie consent:** рукопись исключена (`excludePathnamePrefixes: ['/manuscript']` в configure-site.js).
- **Review block** («Оставить отзыв») в рукописи не рендерится (work-page.js).
- **Sitemap:** `/sitemap.xml` содержит ТОЛЬКО книгу — `sitemap-xml.js` фильтрует manuscript-пути из `publicPages`.

## publicPages
`app.js` строит `publicPages` = книги + все manuscript-зеркала (`WORK_PAGES` и их копий с префиксом); используется и для генерации статики, и для sitemap (который затем режет manuscript).

## Шаблоны
Переключение издания + префиксы ссылок живут в `templates/layout.js` (кнопка «Рукопись/Книга», logo href), `nav-ring.js`, `toc.js`, `copyright.js` — все принимают `isManuscript`/`manuscriptPrefix`. При правке навигации проверять оба издания. Тесты механики — `mem:conventions` § Тесты (page.spec, sitemap-xml.spec).