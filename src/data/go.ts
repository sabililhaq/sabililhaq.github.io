export type GoLink = {
	id: string;
	label: string;
	url: string;
	type?: string;
	note?: string;
};

export const GO_LINKS: GoLink[] = [
	{
		id: '1',
		label: 'Designing Data-Intensive Applications — Martin Kleppmann (2017)',
		url: 'https://0-lucas.github.io/digital-garden/99.-Books/Martin-Kleppmann---Designing-Data-Intensive-Applications_-O%E2%80%99Reilly-Media-(2017).pdf',
		type: 'pdf',
		note: 'external link',
	},
];
