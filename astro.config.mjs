// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://www.genuvt.com',
	experimental: {
		rustCompiler: true,
		queuedRendering: {
			enabled: true,
		},
	},
});
