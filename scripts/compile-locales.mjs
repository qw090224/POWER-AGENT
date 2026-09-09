import fs from 'node:fs';
const source = JSON.parse(
  fs.readFileSync(new URL('../locales/source.json', import.meta.url), 'utf8'),
);
const languages = ['en', 'ro', 'id', 'ru'];
const dictionaries = languages.map(() => ({}));
const seen = new Set();
for (const line of fs
  .readFileSync(new URL('../locales/translations.tsv', import.meta.url), 'utf8')
  .split(/\r?\n/)) {
  if (!line) continue;
  const [index, ...values] = line.split('\t');
  const key = source[Number(index)];
  if (
    !key ||
    seen.has(index) ||
    values.length !== 4 ||
    values.some((v) => !v.trim())
  )
    throw new Error(`Invalid translation row ${index}`);
  seen.add(index);
  values.forEach((value, i) => {
    dictionaries[i][key] = value.replaceAll('\\n', '\n');
  });
}
if (seen.size !== source.length)
  throw new Error(
    `Missing translations: ${source.map((_, i) => String(i)).filter((i) => !seen.has(i))}`,
  );
languages.forEach((lang, i) =>
  fs.writeFileSync(
    new URL(`../locales/${lang}.json`, import.meta.url),
    JSON.stringify(dictionaries[i], null, 2) + '\n',
  ),
);
console.log(
  `Compiled ${source.length} phrases for ${languages.join(', ')}, entirely offline.`,
);
