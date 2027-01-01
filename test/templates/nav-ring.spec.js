import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { MANUSCRIPT_PREFIX } from '#common/constants.js';
import { renderNavRing } from '#common/templates/nav-ring.js';

describe('Шаблоны/Кольцо навигации', () => {
	test('Кольцо первой сказки ведёт назад к последней работе стихотворений', () => {
		const result = renderNavRing({ pathname: '/tales/nesostoyavshayasya-svadba' });

		assert.match(result, /href="\/poem\/proschanie-s-letom"/);
		assert.match(result, /href="\/tales\/vodka-i-eyo-posledstviya"/);
		assert.match(result, /href="\/#tales"/);
	});

	test('Кольцо последней работы стихотворений ведёт вперёд к первой сказке', () => {
		const result = renderNavRing({ pathname: '/poem/proschanie-s-letom' });

		assert.match(result, /href="\/poem\/posle-grozy"/);
		assert.match(result, /href="\/tales\/nesostoyavshayasya-svadba"/);
	});

	test('В издании рукописи у ссылок назад и вперёд появляется префикс', () => {
		const result = renderNavRing({ manuscriptPrefix: MANUSCRIPT_PREFIX, pathname: '/poem/lico-iraka' });

		assert.match(result, new RegExp(`href="${MANUSCRIPT_PREFIX}/poem/svetloe-hristovo-voskresenie"`));
		assert.match(result, new RegExp(`href="${MANUSCRIPT_PREFIX}/poem/osenie-poteri"`));
	});

	test('На главной рукописи в кольце только переходы между работами', () => {
		const result = renderNavRing({ manuscriptPrefix: MANUSCRIPT_PREFIX, pathname: '/' });

		assert.doesNotMatch(result, /rel="toc"/);
		assert.doesNotMatch(result, /Книга/);
		assert.doesNotMatch(result, /Содержание/);
	});

	test('На странице произведения есть ссылка на содержание со якорем сборника', () => {
		const result = renderNavRing({ pathname: '/tales/vodka-i-eyo-posledstviya' });

		assert.match(result, /href="\/#tales"/);
		assert.match(result, /Содержание/);
	});
});
