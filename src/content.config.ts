import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: z.object({
		title: z.string(),
		description: z.string(),
		// Transform string to Date object
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		heroImage: z.string().optional(),
	}),
});

// Comparison articles at /compare. Add one markdown file here per comparison.
// The H1 comes from `h1` below; the markdown body starts at the byline.
const compare = defineCollection({
	loader: glob({ base: './src/content/compare', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		meta_description: z.string(),
		h1: z.string(),
		slug: z.string(),
		canonical: z.string().url(),
		author: z.string(),
		date_published: z.coerce.date(),
		date_modified: z.coerce.date(),
	}),
});

export const collections = { blog, compare };
