import { readFile } from 'node:fs/promises';
import { cwd } from 'node:process';
import { getSiteConfig } from '#core/common/lib/site-config.js';
import { renderCookieConsentSettingsControl } from '#core/common/templates/cookie-consent-settings-control.js';
import { renderTimeTag } from '#core/common/templates/time.js';

const PRIVACY_HEADING = 'Политика обработки персональных данных';
let cache = '';

const privacyRoute = {
	/** @type {RouteMethod} */
	async GET({ isManuscript = false }) {
		if (!cache) {
			cache = await readFile(`${cwd()}/app/common/data/privacy.html`, 'utf-8');
		}

		const { privacyRevisionDate } = getSiteConfig();
		const cookieSettingsTemplate = isManuscript
			? ''
			: renderCookieConsentSettingsControl({ className: 'text-link', pathname: '/privacy' });
		const settingsTemplate = cookieSettingsTemplate
			? /* html */ `
					<div class="time _separated">
						${cookieSettingsTemplate}
					</div>
				`
			: '';

		return {
			page: {
				description: 'Страница политики конфиденциальности.',
				heading: PRIVACY_HEADING,
				pageTemplate: /* html */ `
					<div class="content content--prose layout__text">
						${cache}
						<div class="time _separated">
							<b>Дата публикации:</b>
							${renderTimeTag({ date: privacyRevisionDate })}
						</div>
						${settingsTemplate}
					</div>
				`,
			},
		};
	},
};

export { privacyRoute };
