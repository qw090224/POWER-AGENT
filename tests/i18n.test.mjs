import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import ts from 'typescript';

const requireFromI18n = createRequire(
  new URL('../lib/i18n.ts', import.meta.url),
);
const i18nSource = await import('node:fs').then((fs) =>
  fs.readFileSync(new URL('../lib/i18n.ts', import.meta.url), 'utf8'),
);
const compiled = ts.transpileModule(i18nSource, {
  compilerOptions: {
    esModuleInterop: true,
    module: ts.ModuleKind.CommonJS,
    resolveJsonModule: true,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText;
const i18nModule = { exports: {} };
new Function('require', 'module', 'exports', compiled)(
  requireFromI18n,
  i18nModule,
  i18nModule.exports,
);

const { createTranslator, locales } = i18nModule.exports;
const source = requireFromI18n('../locales/source.json');
const extra = requireFromI18n('../locales/extra.json');
const dictionaries = Object.fromEntries(
  ['en', 'ro', 'id', 'ru'].map((locale) => [
    locale,
    requireFromI18n(`../locales/${locale}.json`),
  ]),
);
const hasHan = (value) => /[\u3400-\u9fff]/.test(value);

test('every source phrase has complete non-Chinese translations', () => {
  for (const locale of ['en', 'ro', 'id', 'ru']) {
    const translate = createTranslator(locale);
    for (const phrase of source) {
      const translated = translate(phrase);
      assert.equal(
        translated,
        dictionaries[locale][phrase],
        `${locale} missing exact dictionary entry for ${phrase}`,
      );
      assert.equal(
        hasHan(translated),
        false,
        `${locale} translation still contains Chinese for ${phrase}`,
      );
    }
  }
});

test('extra interface phrases cover dialogs, validation and legacy headings', () => {
  for (const [key, zh, en, ro, id, ru] of extra) {
    const expected = { zh, en, ro, id, ru };
    for (const locale of locales) {
      assert.equal(
        createTranslator(locale)(key),
        expected[locale],
        `${locale} missing extra phrase for ${key}`,
      );
    }
  }
});

test('fixed Chinese templates translate while user-entered Chinese stays intact', () => {
  const translate = createTranslator('en');
  assert.equal(
    translate('专利访问申请\n姓名：'),
    'Patent access request\nName:',
  );
  assert.equal(translate('\n申请专利：'), '\nRequested patent:');
  assert.equal(
    translate('\n请管理员审核：通过 / 不通过'),
    '\nAdministrator review: approve / reject',
  );
  assert.equal(translate('项目申报'), '项目申报');
  assert.equal(translate('陈伟 · 项目申报'), '陈伟 · 项目申报');
});

test('arrays are translated recursively and non-strings are left as-is', () => {
  const translate = createTranslator('ru');
  const marker = { type: 'span', props: { children: '关闭' } };
  assert.deepEqual(translate(['关闭', marker, 3]), ['Закрыть', marker, 3]);
});
