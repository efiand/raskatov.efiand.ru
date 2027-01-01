# Conventions (host-level)

Конвенции проекта живут в каталоге конвенций, а не в памяти Serena: shared-правила — junction [`agents/site-core/`](../../agents/site-core/), хостовые дополнения — [`agents/project.md`](../../agents/project.md) (структура, алиасы импортов, легализованные исключения стилей и ассетов), тесты — [`agents/testing.md`](../../agents/testing.md), политика — [`agents/privacy.md`](../../agents/privacy.md).

Форматирование — Biome по `site-core/config/biome.core.json` (`npm run lint:fix`); prettier в проекте не используется и не настроен.
