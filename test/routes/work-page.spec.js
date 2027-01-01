import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import '#common/configure-site.js';
import { BOOKS, WORK_DATA } from '#common/constants.js';
import { getSiteConfig } from '#core/common/lib/site-config.js';
import { createRouteParams } from '#core/test-helpers/route-params.js';
import { getWorkPage } from '#server/lib/work-page.js';
import { poemRoute } from '#server/routes/poem.js';
import { talesRoute } from '#server/routes/tales.js';

describe('Маршруты/Страница произведения', () => {
	test('Страница сказки включает прозаическую вёрстку', async () => {
		const { page } = await talesRoute.GET({ ...createRouteParams(), slug: 'nesostoyavshayasya-svadba' });

		assert.match(page?.pageTemplate ?? '', /content--prose/);
		assert.match(page?.description ?? '', /Современная бытовая сказка/);
	});

	test('GetWorkPage кэширует html-содержимое между вызовами', async () => {
		const first = await getWorkPage({
			book: 'poem',
			description: 'Стихотворение',
			slug: 'svetloe-hristovo-voskresenie',
		});
		const second = await getWorkPage({
			book: 'poem',
			description: 'Стихотворение',
			slug: 'svetloe-hristovo-voskresenie',
		});

		assert.strictEqual(first.pageTemplate, second.pageTemplate);
		assert.match(first.pageTemplate ?? '', /Светлое Христово Воскресение/);
	});

	test('GetWorkPage передаёт createdTime и publishedTime', async () => {
		const page = await getWorkPage({ book: 'poem', description: 'Стихотворение', slug: 'prekrasnaya-pora' });

		assert.strictEqual(page.articleWork?.bookSlug, 'poem');
		assert.strictEqual(page.articleWork?.createdTime, WORK_DATA.poem[0].date);
		// Даты данных полные, поэтому точность в машинный слой не уходит: ядро по умолчанию
		// считает её днём.
		assert.strictEqual(page.articleWork?.createdPrecision, undefined);
		assert.match(page.publishedTime ?? '', /^\d{4}-\d{2}-\d{2}T/);
		assert.notEqual(page.publishedTime, WORK_DATA.poem[0].date);
	});

	test('Страница стихотворения включает стихотворную вёрстку и ссылку на отзыв', async () => {
		const { email } = getSiteConfig();
		const { page } = await poemRoute.GET({ ...createRouteParams(), slug: 'prekrasnaya-pora' });

		assert.strictEqual(page?.title, WORK_DATA.poem[0].title);
		assert.strictEqual(page?.heading, WORK_DATA.poem[0].title);
		assert.strictEqual(page?.documentTitle, 'Прекрасная пора | Стихотворения | Премиальный сборник Андрея Раскатова');
		assert.strictEqual(page?.seriesLabel, BOOKS.poem);
		assert.match(page?.pageTemplate ?? '', /content--poem/);
		// Ширину самой длинной строки и центровку даёт ядровый `.content--poem`.
		assert.doesNotMatch(page?.pageTemplate ?? '', /layout__verse/);
		assert.match(page?.pageTemplate ?? '', /Оставить отзыв/);
		assert.match(page?.pageTemplate ?? '', new RegExp(`mailto:${email}\\?subject=`));
		assert.match(page?.pageTemplate ?? '', /Политикой обработки персональных данных/);
		assert.match(page?.pageTemplate ?? '', /class="_small"/);
		assert.match(page?.pageTemplate ?? '', /class="text-link" href="\/privacy"/);
	});
});
