const assert = require("node:assert/strict");
global.UCHCHAR_WORDS = require("../dictionary/words");
const { buildDictionary, readText, spell, splitWord } = require("../dictionary/lookup");
const cases = require("./cases.json");

for (const [word, roman] of Object.entries(cases.exact)) {
  assert.equal(spell(splitWord(word), true, "sa"), roman);
  assert.equal(readText(roman, "sa", true).text, word.normalize());
}
for (const [lang, input, expected] of cases.everyday) {
  assert.equal(readText(input, lang).text, expected, input);
}
const { words } = buildDictionary();
for (const lang of ["sa", "mr", "hi"]) {
  const entries = words.filter(e => e.lang === lang);
  assert.equal(entries.length, 2000);
  for (const { word, full } of entries) {
    assert.equal(readText(full, lang, true).text, word.normalize(), word + " → " + full);
  }
  console.log(lang, entries.length, "full spellings passed");
}
assert.equal(readText("lad~akā", "hi", true).text, "लड़का");
const { dropSilent } = require("../dictionary/lookup");
assert.equal(spell(dropSilent(splitWord("रामनगर")), true, "hi"), "rāmnagar");
