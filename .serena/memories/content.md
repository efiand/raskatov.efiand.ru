# Content data model

Произведения заданы данными, не инлайном в коде.

## Реестр (`app/common/constants.js`)
- `BOOKS` — `Record<Book,string>`: `dabt` («Сказки о деде Андрее и бабке Тане»), `poem` («Стихотворения»). Тип `Book` — в `src/types/view.d.ts`.
- `WORK_DATA` — по книге массив `{ date, title }`, порядок = нумерация страниц (1-based `id`).
- `WORK_PAGES` — производные пути `/${book}/${index+1}`; отсюда же `publicPages` (см. `mem:editions`).
- `MANUSCRIPT_PREFIX` = `/manuscript`.

## HTML-контент
Тело каждого произведения — файл `app/common/data/<book>/<id>.html` (dabt: 3, poem: 14). Читается `getWorkPage` через `readFile` с модульным кэшем по ключу `book/id`. Текст политики — `app/common/data/privacy.html`.
- Содержимое `.html` вставляется в `content content--poem`/`content--prose` и пропускается через `hyphenateRu` на рендере.
- `publishedTime`/`lastmod` выводятся из mtime файла-источника (`resolveSourcePublishedTime`), поэтому правка данных должна идти вместе с обновлением файла, иначе метаданные разъедутся.

## Статика в public/
`public/**/*.html` (в т.ч. `public/manuscript/**`) — **генерированные** артефакты (`npm run build`); не редактировать руками — источник живёт в `app/` + данных. Тип-ошибки/404 страницы — `app/__/`.

## Валидация
`test/integration/validate.spec.js` сверяет контент произведений; при добавлении книги/произведения обновлять `BOOKS`/`WORK_DATA`, файл данных и ожидаемо тесты.