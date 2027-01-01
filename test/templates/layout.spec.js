import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import '#common/configure-site.js';
import { MANUSCRIPT_PREFIX } from '#common/constants.js';
import { renderLayout } from '#common/templates/layout.js';
import { getSiteConfig } from '#core/common/lib/site-config.js';

const base = {
	heading: 'Heading',
	isManuscript: false,
	pageTemplate: /* html */ `<p>content</p>`,
	pathname: '/poem/prekrasnaya-pora',
};

describe('Шаблоны/Компоновка', () => {
	test('На общих страницах скрывает адрес автора', () => {
		const result = renderLayout({ ...base, pathname: '/privacy' });

		assert.doesNotMatch(result, /layout__author/);
	});

	test('Книга ссылается на рукопись и показывает автора', () => {
		const { author } = getSiteConfig();
		const result = renderLayout(base);

		assert.match(result, /href="\/manuscript\/poem\/prekrasnaya-pora"/);
		assert.match(result, />Рукопись</);
		assert.match(result, /aria-label="Перейти в\sрежим\s«Рукопись»"/);
		assert.match(result, new RegExp(`<address class="layout__author">${author}</address>`));
	});

	test('Рукопись ссылается на книгу', () => {
		const result = renderLayout({ ...base, isManuscript: true, pathname: '/poem/prekrasnaya-pora' });

		assert.match(result, /href="\/poem\/prekrasnaya-pora"/);
		assert.match(result, />Книга</);
		assert.match(result, /aria-label="Перейти в\sрежим\s«Книга»"/);
		assert.match(result, new RegExp(`href="${MANUSCRIPT_PREFIX}"`));
	});

	test('Помечает логотип главной как текущую страницу', () => {
		const result = renderLayout({ ...base, pathname: '/' });

		assert.match(result, /layout__logo" href="\/" aria-label="К содержанию" aria-current="page"/);
	});

	test('Метка сборника идёт кикером перед h1, заголовок произведения получает класс', () => {
		const result = renderLayout({ ...base, seriesLabel: 'Стихотворения' });

		assert.match(result, /<p class="layout__title">Стихотворения<\/p>/);
		assert.match(result, /<h1 class="layout__subtitle">Heading<\/h1>/);
	});

	test('Без метки сборника заголовок страницы получает класс layout__title', () => {
		const result = renderLayout(base);

		assert.match(result, /<h1 class="layout__title">Heading<\/h1>/);
		assert.doesNotMatch(result, /<p class="layout__title">/);
	});
});
