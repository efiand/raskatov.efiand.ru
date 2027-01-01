declare global {
	type Book = 'poem' | 'tales';

	type CopyrightOptions = {
		authorTemplate?: string;
		isManuscript?: boolean;
		pathname?: string;
		year?: string;
	};

	type DataItem = {
		date?: string;
		slug: string;
		title: string;
	};

	interface LayoutData {
		isManuscript?: boolean;
		seriesLabel?: string;
	}

	interface RouteParams {
		isManuscript?: boolean;
	}

	type WorkPageOptions = {
		book: Book;
		description: string;
		isManuscript?: boolean;
		slug: string;
	};
}

export {};
