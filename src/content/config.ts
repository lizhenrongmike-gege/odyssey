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
		coverWidth: z.number().default(1800),
		coverHeight: z.number().default(1200),
		scope: z.array(z.string()).default([]),
		// Gallery files live in public/assets/images/cilo/work/<slug>/.
		gallery: z
			.array(z.object({ file: z.string(), alt: z.string(), width: z.number(), height: z.number() }))
			.default([]),
	}),
});

export const collections = { projects };
