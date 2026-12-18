# Task completion

Проверки запускать **только по явной просьбе пользователя** (рабочее правило; по дефолту — не гонять). Типовой контур «готов» для хоста:

1. `npm run lint` — Biome (format+check) по изменённому.
2. `npm run type-check` — если правили типы/JSDoc или сигнатуры.
3. `npm test` — полный прогон (включает `npm run build`); особенно при правках SSR-ренDERа, контента или изданий.

Порядок: lint → type-check → test. Команды — `mem:suggested_commands`.

Не запускать `npm run generate`. Git-операции (add/commit/push) выполняет пользователь вручную.