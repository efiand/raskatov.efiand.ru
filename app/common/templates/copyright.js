/// <reference path="../../../src/types/view.d.ts" />

import { getSiteConfig } from '#core/common/lib/site-config.js';
import { renderCookieConsentSettingsControl } from '#core/common/templates/cookie-consent-settings-control.js';

/** @type {(options?: CopyrightOptions) => string} */
function renderCopyright({
	authorTemplate,
	isManuscript = false,
	pathname = '/',
	year = `${new Date().getFullYear()}`,
} = {}) {
	const authorName = authorTemplate ?? getSiteConfig().author;
	const cookieSettingsTemplate = isManuscript
		? ''
		: renderCookieConsentSettingsControl({ className: 'text-link', pathname });
	const settingsTemplate = cookieSettingsTemplate ? /* html */ `<br>${cookieSettingsTemplate}` : '';

	return /* html */ `
		<p class="layout__copyright _small">
			© ${authorName}, ${year}<br>
			<a class="text-link" href="/privacy">Политика конфиденциальности</a>${settingsTemplate}
		</p>
	`;
}

export { renderCopyright };
