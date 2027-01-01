/// <reference path="../../../src/types/view.d.ts" />

import { BOOKS, WORK_DATA } from '#common/constants.js';
import { renderCopyright } from '#common/templates/copyright.js';
import { ORDER_TEMPLATE } from '#common/templates/order.js';
import { renderToc } from '#common/templates/toc.js';
import { getSiteConfig } from '#core/common/lib/site-config.js';

/** @type {Book[]} */
const books = ['tales', 'poem'];

const mainRoute = {
	/** @type {RouteMethod} */
	async GET({ isManuscript }) {
		return {
			page: {
				articleSeries: books.map((id) => ({ id, title: BOOKS[id] })),
				description:
					'Стихотворения и сказки Андрея Раскатова. В сборнике — от осенних элегий до памфлетов и цикла сказок о деде Андрее и бабке Тане.',
				heading: getSiteConfig().author,
				pageTemplate: renderMainPage({ isManuscript }),
			},
		};
	},
};

/** @type {(book: Book, isManuscript: boolean) => string} */
function renderBookToc(book, isManuscript) {
	return /* html */ `<h2 class="layout__subtitle" id="${book}">${BOOKS[book]}</h2>${renderToc(WORK_DATA[book], book, isManuscript)}`;
}

/** @type {(params: { isManuscript?: boolean }) => string} */
function renderMainPage({ isManuscript = false }) {
	return /* html */ `
		<div class="content content--prose layout__text">
			<p>
				Сборник стихов и сказок Андрея Раскатова — автора, публиковавшегося в петербургском
				<a class="text-link text-link--inline-mobile" href="https://www.nev-almanah.spb.ru/2004/2_2008/40.shtml" target="_blank" rel="noopener noreferrer external">«Невском Альманахе»</a>.
				Сказки о деде Андрее и бабке Тане написаны подростком для детей — без последующих цензурных правок, с бытовыми сценами и крепким словцом.
			</p>
		</div>
		${books.map((book) => renderBookToc(book, Boolean(isManuscript))).join('')}
		${isManuscript ? '' : ORDER_TEMPLATE}
		${renderCopyright({
			authorTemplate: /* html */ `<a class="text-link" href="https://efiand.ru/">efiand</a>, разработка сайта`,
			isManuscript,
			pathname: '/',
			year: '2025',
		})}
	`;
}

export { mainRoute };
