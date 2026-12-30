import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const outDirectory = join(projectRoot, 'out');
const englishDirectory = join(outDirectory, 'en');
const homepageContract = `<!--
THESIS: LoopPocket is a saved-moments contact sheet, not a standard app hero with a phone mockup.
OWN-WORLD: Matte off-black, warm white, signal pink, dusty-mauve crop marks, contact prints, and compact frame labels.
STORY: See the real app, understand import to moment to replay, then open the official App Store listing.
FIRST VIEWPORT: A concise offer and one App Store action face three offset full-height App Store screenshots crossing the fold.
FORM: Saved-moments contact sheet, grounded direction 4, seed b386f1a5.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
-->`;

async function fixEnglishLanguage(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);

    if (entry.isDirectory()) {
      await fixEnglishLanguage(path);
      continue;
    }

    if (!entry.name.endsWith('.html') && !entry.name.endsWith('.txt')) continue;

    const original = await readFile(path, 'utf8');
    // Only the document language changes. Language links keep their own lang.
    const corrected = original
      .replace('<html lang="fr"', '<html lang="en"')
      .replaceAll('"html",null,{"lang":"fr"', '"html",null,{"lang":"en"')
      .replaceAll('\\"html\\",null,{\\"lang\\":\\"fr\\"', '\\"html\\",null,{\\"lang\\":\\"en\\"');

    if (corrected !== original) await writeFile(path, corrected, 'utf8');
  }
}

async function injectHomepageContract(locale) {
  const homepagePath = join(outDirectory, locale, 'index.html');
  const original = await readFile(homepagePath, 'utf8');

  if (!original.includes('seed b386f1a5')) {
    await writeFile(homepagePath, original.replace('<body>', `<body>${homepageContract}`), 'utf8');
  }
}

await fixEnglishLanguage(englishDirectory);
await injectHomepageContract('en');
await injectHomepageContract('fr');
await writeFile(join(outDirectory, '.nojekyll'), '', 'utf8');
