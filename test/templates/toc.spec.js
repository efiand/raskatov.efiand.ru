import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { MANUSCRIPT_PREFIX, WORK_DATA } from '#common/constants.js';
import { renderToc } from '#common/templates/toc.js';

describe('Шаблоны/Оглавление', () => {
	test('Добавляет префикс рукописи по запросу', () => {
		const result = renderToc(WORK_DATA.tales.slice(0, 1), 'tales', true);

		assert.match(result, new RegExp(`href="${MANUSCRIPT_PREFIX}/tales/nesostoyavshayasya-svadba"`));
	});

	test('Рендерит упорядоченный список со ссылками на работы', () => {
		const result = renderToc(WORK_DATA.poem.slice(0, 2), 'poem');

		assert.match(result, /^<ol class="toc layout__toc">/);
		assert.match(result, /href="\/poem\/prekrasnaya-pora"/);
		assert.match(result, /href="\/poem\/svetloe-hristovo-voskresenie"/);
		assert.match(result, /Прекрасная пора/);
	});
});
