import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
	type: 'content',
	schema: z.object({
		title: z.string(),
		category: z.string(),
		order: z.number().default(0),
		summary: z.string().optional(),
		// Colour block used for this project (see .tone-* in site.css).
		tone: z.enum(['oxblood', 'olive', 'sage', 'butter', 'periwinkle', 'clay', 'cream']).default('sage'),
		// The cover lives at public/assets/images/cilo/work/<slug>.jpg.
		coverAlt: z.string().default(''),
		// Which part of the cover to keep where it is cropped to fill a frame
		// (CSS object-position), e.g. 'top' for a poster with its title at the top.
		coverPosition: z.string().optional(),
		// Optional separate image for this project's colour bar (the Work index and
		// "Next project"), for when a slice of the cover does not read well there.
		// The file lives in the gallery folder.
		barImage: z.string().optional(),
		barAlt: z.string().optional(),
		coverWidth: z.number().default(1800),
		coverHeight: z.number().default(1200),
		scope: z.array(z.string()).default([]),
		// Headline results shown on the case page. Placeholders until the client
		// supplies real figures.
		resultsTitle: z.string().default('Results'),
		results: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
		// Product shots, shown three in a row above the gallery. Files live in the
		// same folder as the gallery.
		products: z.array(z.object({ file: z.string(), name: z.string(), alt: z.string() })).default([]),
		// Gallery files live in public/assets/images/cilo/work/<slug>/.
		// Photos alternate between the two columns unless `side` says where one goes.
		gallery: z
			.array(
				z.object({
					file: z.string(),
					alt: z.string(),
					width: z.number(),
					height: z.number(),
					side: z.enum(['left', 'right']).optional(),
				})
			)
			.default([]),
	}),
});

export const collections = { projects };
