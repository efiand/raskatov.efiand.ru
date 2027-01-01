import { MANUSCRIPT_PREFIX } from '#common/constants.js';
import { renderNavRing } from '#common/templates/nav-ring.js';
import { getSiteConfig } from '#core/common/lib/site-config.js';

/** @type {(params: { isManuscript?: boolean; pathname: string }) => string} */
function getEditionHref({ isManuscript = false, pathname }) {
	if (!isManuscript) {
		return `${MANUSCRIPT_PREFIX}${isCommonPage(pathname) ? '' : pathname}`;
	}

	return isCommonPage(pathname) ? '/' : pathname;
}

/** @type {(pathname: string) => boolean} */
function isCommonPage(pathname) {
	return pathname === '/' || pathname === '/privacy' || pathname.startsWith('/__/');
}

/** @type {(data: LayoutData) => string} */
function renderLayout({ heading, isManuscript, pageTemplate, pathname = '', seriesLabel = '' }) {
	const { author } = getSiteConfig();
	const currentAttribute = pathname === '/' ? 'aria-current="page"' : '';
	const editionHref = getEditionHref({ isManuscript, pathname });
	const editionLabel = isManuscript ? 'Книга' : 'Рукопись';
	const editionAriaLabel = isManuscript ? 'Перейти в режим «Книга»' : 'Перейти в режим «Рукопись»';
	const logoHref = isManuscript ? MANUSCRIPT_PREFIX : '/';

	return /* html */ `
		<div class="layout">
			<header class="layout__header">
				<a class="layout__logo" href="${logoHref}" aria-label="К содержанию" ${currentAttribute}></a>
				<a class="layout__edition-link" href="${editionHref}" aria-label="${editionAriaLabel}">${editionLabel}</a>
			</header>

			<main class="layout__main" data-layout>
				<section class="layout__content">
					${seriesLabel ? /* html */ `<p class="layout__title">${seriesLabel}</p>` : ''}
					${isCommonPage(pathname) && !isManuscript ? '' : /* html */ `<address class="layout__author">${author}</address>`}
					<h1 class="layout__${seriesLabel ? 'subtitle' : 'title'}">${heading}</h1>

					${pageTemplate}
				</section>
			</main>

			<footer class="layout__footer">
				<nav>${renderNavRing({ manuscriptPrefix: isManuscript ? MANUSCRIPT_PREFIX : '', pathname })}</nav>
			</footer>
		</div>
	`;
}

export { renderLayout };
