import { defineConfig } from "vite";
import { resolve } from "node:path";
import fs from "node:fs";

function getHtmlEntries(): Record<string, string> {
	const entries: Record<string, string> = {
		main: resolve(import.meta.dirname, "index.html"),
	};

	const folders = ["senderos", "eventos", "blog"];

	for (const folder of folders) {
		const dirPath = resolve(import.meta.dirname, folder);
		if (!fs.existsSync(dirPath)) continue;

		for (const file of fs.readdirSync(dirPath)) {
			if (file.endsWith(".html")) {
				const name = `${folder}/${file.replace(/\.html$/, "")}`;
				entries[name] = resolve(dirPath, file);
			}
		}
	}

	return entries;
}

export default defineConfig({
	build: {
		rollupOptions: {
			input: getHtmlEntries(),
		},
	},
});
