/// <reference path="../../../src/types/view.d.ts" />

import { BOOKS, WORK_ORDER } from '#common/constants.js';

/** @type {(payload: { manuscriptPrefix?: string; pathname?: string; }) => string} */
function renderNavRing({ manuscriptPrefix = '', pathname = '' }) {
	const [, book, slug = ''] = /** @type {[void, Book, string]} */ (pathname.split('/'));
	const [first] = WORK_ORDER;
	const last = WORK_ORDER[WORK_ORDER.length - 1];
	let next = first;
	let prev = last;
	let hash = '';

	if (BOOKS[book]) {
		const index = WORK_ORDER.findIndex((work) => work.book === book && work.slug === slug);

		hash = `#${book}`;

		if (index >= 0) {
			next = index === WORK_ORDER.length - 1 ? first : WORK_ORDER[index + 1];
			prev = index === 0 ? last : WORK_ORDER[index - 1];
		}
	}

	const nextPath = `/${next.book}/${next.slug}`;
	const prevPath = `/${prev.book}/${prev.slug}`;

	return /* html */ `
		<ul class="nav-ring">
			<li>
				<a class="nav-ring__link nav-ring__link--prev" rel="prev" href="${manuscriptPrefix}${prevPath}">
					<span class="nav-ring__text">Назад</span>
				</a>
			</li>
			${
				pathname === '/'
					? ''
					: /* html */ `
						<li>
							<a class="nav-ring__link nav-ring__link--toc" rel="toc" href="${manuscriptPrefix}/${hash}">Содержание</a>
						</li>
					`
			}
			<li>
				<a class="nav-ring__link nav-ring__link--next" rel="next" href="${manuscriptPrefix}${nextPath}">
					<span class="nav-ring__text">Далее</span>
				</a>
			</li>
		</ul>
	`;
}

export { renderNavRing };
