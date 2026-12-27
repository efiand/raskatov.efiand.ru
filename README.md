# raskatov.efiand.ru

Литературный MPA (книга + рукопись) на [site-core](https://github.com/efiand/site-core). Подключение, CLI, импорты, postinstall — [README site-core](https://github.com/efiand/site-core#readme).

## Для разработчика

- `npm run dev` — локальный сервер с SSE reload.
- `npm test` — build + тесты.

## CI и deploy

Push в `main`: **lint + test всегда**; **deploy по умолчанию** после зелёного CI.

| Маркер в commit message | CI  | Deploy |
| ----------------------- | --- | ------ |
| _(нет)_                 | ✅  | ✅     |
| `[no-deploy]`           | ✅  | ❌     |
| `[WIP]`                 | ✅  | ❌     |
| `[skip` (`[skip ci]` …) | ❌  | ❌     |

Подробнее — [`agents/site-core/workflow.md`](agents/site-core/workflow.md).
