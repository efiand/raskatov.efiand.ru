/// <reference path="../../src/types/view.d.ts" />

/** @type {Record<Book, string>} */
const BOOKS = {
	poem: 'Стихотворения',
	tales: 'Сказки о деде Андрее и бабке Тане',
};

const MANUSCRIPT_PREFIX = '/manuscript';

const WORK_DATA = {
	poem: [
		{ date: '2003-04-19', slug: 'prekrasnaya-pora', title: 'Прекрасная пора' },
		{ date: '2003-04-26', slug: 'svetloe-hristovo-voskresenie', title: 'Светлое Христово Воскресение' },
		{ date: '2003-04-29', slug: 'lico-iraka', title: 'Лицо Ирака' },
		{ date: '2005-10-14', slug: 'osenie-poteri', title: 'Осенние потери' },
		{ date: '2005-11-02', slug: 'mihailu-lermontovu', title: 'Михаилу Лермонтову' },
		{ date: '2005-12-25', slug: 'svet-tvorchestva', title: 'Свет творчества' },
		{ date: '2006-01-26', slug: 'poeticheskoe-predosterezhenie', title: 'Поэтическое предостережение' },
		{ date: '2006-01-26', slug: 'vokrug-parnasa', title: 'Вокруг Парнаса' },
		{ date: '2007-06-02', slug: 'urozhaynyy-motiv', title: 'Урожайный мотив' },
		{ date: '2007-10-02', slug: 'beznadyoga', title: 'Безнадёга' },
		{ date: '2007-10-02', slug: 'osenniy-pessimizm', title: 'Осенний пессимизм' },
		{ date: '2008-01-02', slug: 'lzhekorifeyam', title: 'Лжекорифеям' },
		{ date: '2011-05-07', slug: 'posle-grozy', title: 'После грозы' },
		{ date: '2011-05-07', slug: 'proschanie-s-letom', title: 'Прощание с летом' },
	],
	tales: [
		{ date: '1997-03-10', slug: 'nesostoyavshayasya-svadba', title: 'Несостоявшаяся свадьба' },
		{ date: '1997-03-16', slug: 'vodka-i-eyo-posledstviya', title: 'Водка и её последствия' },
		{ date: '1997-03-10', slug: 'skazka-o-porosenke', title: 'Сказка о поросёнке' },
	],
};

const WORK_ORDER = Object.entries(WORK_DATA).flatMap(([book, works]) => works.map(({ slug }) => ({ book, slug })));

const WORK_PAGES = WORK_ORDER.map(({ book, slug }) => `/${book}/${slug}`);

export { BOOKS, MANUSCRIPT_PREFIX, WORK_DATA, WORK_ORDER, WORK_PAGES };
