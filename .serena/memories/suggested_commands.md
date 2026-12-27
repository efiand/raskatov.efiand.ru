# Suggested commands

Все команды — через npm-скрипты (`package.json`). Обёртки `site-core-*` реализованы в зависимости site-core.

- `npm run dev` — локальный сервер с SSE-reload (порт `DEV_PORT`).
- `npm run preview` — dev-сервер в preview-режиме (порт `PORT`).
- `npm run build` — `site-core-build`: сборка client-бандлов + генерация статики в `public/`.
- `npm test` — сначала `npm run build`, затем прогон `test/**/*.spec.js` через `node --test` (изоляция процессами, `--import site-core/tools/register-vendors.js`). Без build тесты SSR-контента могут работать на устаревших артефактах.
- `npm run lint` — Biome check (site-core-lint). `npm run lint:fix` — то же с `--write` + типографическая проверка текстов `app/`.
- `npm run type-check` — проверка типов через site-core.
- `npm run upgrade` — `site-core-upgrade` (обновление пина core).

## Windows (Git Bash)

- Скрипты кроссплатформенные; глобальных unix-утилит в них не используется (path-операции — на Node `node:path`/`node:url`).
- Пути в конфигах — через `path.join`/`import.meta.url`, обратные слеши в исходниках не хардкодить.

## Не запускать без явного запроса

- `npm run generate` — по рабочему правилу пользователя не вызывать.
- Линтеры/тесты/type-check по дефолту не запускать; только по явной просьбе.
