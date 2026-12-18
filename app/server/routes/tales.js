import { getWorkPage } from '#server/lib/work-page.js';

/** @type {Route} */
const talesRoute = {
	async GET({ isManuscript, slug }) {
		return {
			page: await getWorkPage({
				book: 'tales',
				description: 'Современная бытовая сказка о деде Андрее и бабке Тане',
				isManuscript,
				slug: /** @type {string} */ (slug),
			}),
		};
	},
};

export { talesRoute };
