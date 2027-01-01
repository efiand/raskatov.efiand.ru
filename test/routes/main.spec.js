import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import '#common/configure-site.js';
import { MANUSCRIPT_PREFIX } from '#common/constants.js';
import { getSiteConfig } from '#core/common/lib/site-config.js';
import { createRouteParams } from '#core/test-helpers/route-params.js';
import { mainRoute } from '#server/routes/main.js';

describe('Маршруты/Главная', () => {
	test('Основное издание включает промо-блок и обычные ссылки содержания', async () => {
		const { page } = await mainRoute.GET(createRouteParams());
		const template = (page?.pageTemplate ?? '').replaceAll('\u00AD', '');

		assert.strictEqual(page?.heading, getSiteConfig().author);
		assert.match(template, /Хочу литературный сайт/);
		assert.match(template, /Невском Альманахе/);
		assert.match(template, /href="\/tales\/nesostoyavshayasya-svadba"/);
		assert.doesNotMatch(template, new RegExp(`href="${MANUSCRIPT_PREFIX}/tales/nesostoyavshayasya-svadba"`));
		assert.ok(page?.articleSeries?.length);
		assert.strictEqual(page?.articleSeries?.[0]?.id, 'tales');
	});

	test('Издание рукописи скрывает промо-блок и добавляет префикс к ссылкам содержания', async () => {
		const { page } = await mainRoute.GET(createRouteParams({ isManuscript: true }));
		const template = (page?.pageTemplate ?? '').replaceAll('\u00AD', '');

		assert.doesNotMatch(template, /Хочу литературный сайт/);
		assert.match(template, new RegExp(`href="${MANUSCRIPT_PREFIX}/tales/nesostoyavshayasya-svadba"`));
		assert.match(template, /id="tales"/);
		assert.match(template, /Невском Альманахе/);
	});
});
