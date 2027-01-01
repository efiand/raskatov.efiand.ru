import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import '#common/configure-site.js';
import { MANUSCRIPT_PREFIX } from '#common/constants.js';
import { getSiteConfig } from '#core/common/lib/site-config.js';
import { createRouteParams } from '#core/test-helpers/route-params.js';
import { renderPage } from '#server/lib/page.js';
import { getWorkPage } from '#server/lib/work-page.js';
import { mainRoute } from '#server/routes/main.js';

describe('Сервер/Страница', () => {
	test('Издание рукописи использует свои ассеты и og:url', async () => {
		const { author, baseUrl } = getSiteConfig();
		const html = await renderPage({
			heading: author,
			isManuscript: true,
			pathname: '/poem/prekrasnaya-pora',
		});

		assert.match(html, /manuscript\.css/);
		assert.match(html, new RegExp(`property="og:url" content="${baseUrl}${MANUSCRIPT_PREFIX}/poem/prekrasnaya-pora"`));
		assert.match(html, new RegExp(`href="${MANUSCRIPT_PREFIX}/favicon.svg"`));
		assert.match(html, /apple-mobile-web-app-title" content="Рукопись"/);
		assert.match(html, /<title>[^<]*\(режим рукописи\)<\/title>/);
		assert.match(html, /href="\/fonts\/tt-polls-400\.woff2" rel="preload"/);
		assert.doesNotMatch(html, /href="\/fonts\/georgia-400\.woff2" rel="preload"/);
	});

	test('Главная рендерит name="author" из конфига', async () => {
		const { author } = getSiteConfig();
		const html = await renderPage({
			heading: author,
			pathname: '/',
		});

		assert.match(html, new RegExp(`<meta name="author" content="${author}">`));

		const bannerIndex = html.indexOf('<div class="cookie-consent"');
		const scriptIndex = html.indexOf('<script src="/cookie-consent.js', bannerIndex);
		assert.ok(bannerIndex > -1 && scriptIndex > bannerIndex, 'banner идёт перед external reveal-скриптом');
		assert.match(html, /data-cookie-consent-name="[^"]+"/);
	});

	test('Страница произведения рендерит article:* из core', async () => {
		const { author, baseUrl } = getSiteConfig();
		const workPage = await getWorkPage({ book: 'poem', description: 'Стихотворение', slug: 'prekrasnaya-pora' });
		const html = await renderPage({
			...workPage,
			pathname: '/poem/prekrasnaya-pora',
		});

		assert.match(html, new RegExp(`<meta name="author" content="${author}">`));
		assert.match(html, new RegExp(`property="article:author" content="${baseUrl}/#author"`));
		assert.match(html, new RegExp(`property="article:published_time" content="${workPage.publishedTime}"`));
		assert.match(html, /"dateCreated":"2003-04-19"/);
		assert.match(html, /article: http:\/\/ogp\.me\/ns\/article#/);
	});

	test('Мягкие переносы достаются контенту, служебные регионы остаются чистыми', async () => {
		// Регионы названы здесь, а не взяты из `page.js`: тест должен краснеть именно на
		// выданной странице, а не на том же списке, которым её чистят. Переносы в них
		// живучи: `hyphens: none` разрыва по U+00AD не отменяет.
		const regions = {
			'заголовок раздела': /<h2[^>]*>[\s\S]*?<\/h2>/gu,
			'строка копирайта': /<p class="layout__copyright[^"]*">[\s\S]*?<\/p>/gu,
			'центрированные строки': /<div class="content content--centered[^"]*">[\s\S]*?<\/div>/gu,
		};
		const { author } = getSiteConfig();
		const { page: mainPage } = await mainRoute.GET(createRouteParams());
		const workPage = await getWorkPage({ book: 'poem', description: 'Стихотворение', slug: 'prekrasnaya-pora' });
		const pages = {
			главная: await renderPage({ ...mainPage, heading: author, pathname: '/' }),
			'страница произведения': await renderPage({ ...workPage, pathname: '/poem/prekrasnaya-pora' }),
		};
		/** @type {Record<string, number>} */
		const coverage = Object.fromEntries(Object.keys(regions).map((name) => [name, 0]));

		for (const [page, html] of Object.entries(pages)) {
			assert.ok(html.includes('\u00AD'), `${page}: тело произведения переносится`);

			for (const [name, region] of Object.entries(regions)) {
				const blocks = [...html.matchAll(region)];
				coverage[name] += blocks.length;

				for (const [index, block] of blocks.entries()) {
					assert.ok(
						!block[0].includes('\u00AD'),
						`${page}, ${name} ${index + 1}/${blocks.length}: переносов в регионе нет`,
					);
				}
			}
		}

		// Каждый регион обязан найтись на живой выдаче: пустой список давал бы зелёный тест,
		// ничего не проверяя.
		assert.deepEqual(
			Object.entries(coverage)
				.filter(([, blocks]) => blocks === 0)
				.map(([name]) => name),
			[],
			'все регионы присутствуют на собранных страницах',
		);
	});
});
