import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const outDirectory = join(projectRoot, 'out');
const englishDirectory = join(outDirectory, 'en');

async function fixEnglishLanguage(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);

    if (entry.isDirectory()) {
      await fixEnglishLanguage(path);
      continue;
    }

    if (!entry.name.endsWith('.html') && !entry.name.endsWith('.txt')) continue;

    const original = await readFile(path, 'utf8');
    const corrected = original
      .replaceAll('lang="fr"', 'lang="en"')
      .replaceAll('"lang":"fr"', '"lang":"en"')
      .replaceAll('\\"lang\\":\\"fr\\"', '\\"lang\\":\\"en\\"');

    if (corrected !== original) await writeFile(path, corrected, 'utf8');
  }
}

await fixEnglishLanguage(englishDirectory);
await writeFile(join(outDirectory, '.nojekyll'), '', 'utf8');
