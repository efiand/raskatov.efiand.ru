import { MANUSCRIPT_PREFIX } from '#common/constants.js';
import { renderLayout } from '#common/templates/layout.js';
import { getSiteConfig } from '#core/common/lib/site-config.js';
import { createRenderPage } from '#core/common/templates/page.js';
import { hyphenateRu } from '#core/server/lib/hyphenate.js';

const BOOK_FONT_PRELOAD_TEMPLATE = /* html */ `
	<link href="/fonts/georgia-400.woff2" rel="preload" as="font" type="font/woff2" crossorigin="anonymous">
	<link href="/fonts/georgia-400-italic.woff2" rel="preload" as="font" type="font/woff2" crossorigin="anonymous">
	<link href="/fonts/verdana-400.woff2" rel="preload" as="font" type="font/woff2" crossorigin="anonymous">
	<link href="/fonts/verdana-400-italic.woff2" rel="preload" as="font" type="font/woff2" crossorigin="anonymous">
`;

const MANUSCRIPT_FONT_PRELOAD_TEMPLATE = /* html */ `
	<link href="/fonts/tt-polls-400.woff2" rel="preload" as="font" type="font/woff2" crossorigin="anonymous">
`;

const MANUSCRIPT_IMAGE_PRELOAD_TEMPLATE = /* html */ `
	<link rel="preload" href="/images/back.webp" as="image" type="image/webp" media="(min-width: 928px)">
`;

/** @type {(documentTitleSuffix: string) => (data: LayoutData) => Promise<string>} */
function createCoreRenderer(documentTitleSuffix) {
	return createRenderPage({
		documentTitleSuffix,
		fonts: [],
		getPageAssetsOptions,
		renderLayout,
	});
}

const renderPageBook = createCoreRenderer('');
const renderPageManuscript = createCoreRenderer(' (режим рукописи)');

/** @type {(data: LayoutData) => PageAssetsOptions} */
function getPageAssetsOptions({ isManuscript = false }) {
	return {
		cssEntry: isManuscript ? 'manuscript' : 'main',
		devCssPath: isManuscript ? '/client/css/manuscript.css' : '/client/css/main.css',
	};
}

/** @type {(data: LayoutData) => Promise<string>} */
async function renderPage({ headTemplate = '', isManuscript = false, pageTemplate = '', pathname = '', ...rest }) {
	const hyphenatedPageTemplate = await hyphenateRu(pageTemplate);
	const manuscriptUrl = pathname === '/' ? MANUSCRIPT_PREFIX : `${MANUSCRIPT_PREFIX}${pathname}`;
	const editionHeadTemplate = isManuscript
		? `${MANUSCRIPT_IMAGE_PRELOAD_TEMPLATE}${MANUSCRIPT_FONT_PRELOAD_TEMPLATE}`
		: BOOK_FONT_PRELOAD_TEMPLATE;
	const renderCore = isManuscript ? renderPageManuscript : renderPageBook;

	return renderCore({
		...rest,
		faviconPrefix: isManuscript ? MANUSCRIPT_PREFIX : '',
		headTemplate: `${editionHeadTemplate}${headTemplate}`,
		isManuscript,
		ogPathname: isManuscript ? manuscriptUrl : undefined,
		pageTemplate: hyphenatedPageTemplate,
		pathname,
		webAppTitle: isManuscript ? 'Рукопись' : getSiteConfig().author,
	});
}

export { renderPage };
