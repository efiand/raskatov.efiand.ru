# Conventions (host-level)

Стиль/формат наследуются из site-core (`biome.core.json`); в хосте не дублировать правила core (junction `.cursor/rules/site-core/`). Ниже — специфика хоста.

## Import-map алиасы
Алиасы `#common/*`→`app/common`, `#server/*`→`app/server`, `#client/*`→`src/client`, `#core/*`→site-core. Объявлены синхронно в ТРЁХ местах — при добавлении нового префикса править все три:
1. `package.json` → `imports`
2. `tsconfig.json` → `compilerOptions.paths`
3. `rolldown.config.js` → `resolve.alias` (только для client-бандла; там хватает `#common`/`#core`)
Внутри хоста импорты — только через алиасы, относительные `../../` в app/src не использовать.

## Код
- `.js`, ESM, именованные экспорты блоком в конце файла: `export { a, b };`.
- Типизация через JSDoc (`/** @type {RouteMethod} */`, `@type {LayoutData}` и т.п.), не TS-файлы. Доменные типы — `src/types/view.d.ts`.
- HTML-шаблоны — template literals с комментарием `/* html */` перед строкой.
- Роуты-обработчики — объекты `{ GET(params) { return { page: LayoutData } } }`; бизнес-логика сборки страницы вынесена в `lib/` (`getWorkPage`), роут тонкий. См. `mem:routes`.
- prettier-конфиг: табы, двойные кавычки (см. `.editorconfig`/biome core).

## Тесты
`test/` зеркалит `app/`: `routes/`, `templates/`, `server/`, `integration/`. Project-specific сценарии (manuscript, книги, hyphenate, privacy/mailto) — покрывать в соответствующих `*.spec.js`; общие хелперы — из `#core/test-helpers/*`.