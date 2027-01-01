import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import '#common/configure-site.js';
import { renderCopyright } from '#common/templates/copyright.js';
import { getSiteConfig } from '#core/common/lib/site-config.js';

describe('Шаблоны/Авторское право', () => {
	test('По умолчанию рендерит автора, год и ссылку на политику', () => {
		const { author } = getSiteConfig();
		const result = renderCopyright({ year: '2025' });

		assert.match(result, /layout__copyright/);
		assert.match(result, /_small/);
		assert.match(result, new RegExp(`© ${author}, 2025`));
		assert.match(result, /href="\/privacy"/);
		assert.match(result, /class="text-link"/);
		assert.match(result, /Политика конфиденциальности/);
		assert.match(result, /data-cookie-consent-settings/);
		assert.match(result, /Настройки cookie/);
	});

	test('Поддерживает произвольный шаблон автора', () => {
		const { author } = getSiteConfig();
		const result = renderCopyright({
			authorTemplate: /* html */ `<a href="https://efiand.ru/">efiand</a>`,
			year: '2025',
		});

		assert.match(result, /efiand/);
		assert.doesNotMatch(result, new RegExp(`© ${author},`));
	});

	test('В издании рукописи не рендерит контрол настроек cookie', () => {
		const result = renderCopyright({ isManuscript: true, pathname: '/', year: '2025' });

		assert.match(result, /href="\/privacy"/);
		assert.doesNotMatch(result, /data-cookie-consent-settings/);
	});
});
