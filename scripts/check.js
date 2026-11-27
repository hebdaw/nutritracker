import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { compile } from 'svelte/compiler';
import { parse } from 'acorn';

async function findFiles(directory, extension) {
	const entries = await readdir(directory, { withFileTypes: true });
	const files = await Promise.all(entries.map(async (entry) => {
		const path = join(directory, entry.name);
		return entry.isDirectory() ? findFiles(path, extension) : path.endsWith(extension) ? [path] : [];
	}));
	return files.flat();
}

const components = await findFiles('src', '.svelte');
const scripts = [...await findFiles('src', '.js'), ...await findFiles('scripts', '.js')];
let warnings = 0;
for (const filename of components) {
	const { warnings: componentWarnings } = compile(await readFile(filename, 'utf8'), { filename, generate: 'server' });
	warnings += componentWarnings.length;
	for (const warning of componentWarnings) console.warn(`${filename}: ${warning.message}`);
}
for (const filename of scripts) {
	parse(await readFile(filename, 'utf8'), { sourceType: 'module', ecmaVersion: 'latest' });
}
console.log(`Checked ${components.length} Svelte components and ${scripts.length} JavaScript files (${warnings} Svelte warnings).`);
