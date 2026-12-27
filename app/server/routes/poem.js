import { getWorkPage } from '#server/lib/work-page.js';

/** @type {Route} */
const poemRoute = {
	async GET({ isManuscript, slug }) {
		return {
			page: await getWorkPage({
				book: 'poem',
				description: 'Стихотворение Андрея Раскатова',
				isManuscript,
				slug: /** @type {string} */ (slug),
			}),
		};
	},
};

export { poemRoute };
