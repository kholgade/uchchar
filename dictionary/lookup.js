// Finds dictionary words from everyday English spelling. Needs words.js.
const LETTERS = {
  "क": "k", "ख": "kh", "ग": "g", "घ": "gh", "ङ": "n", "च": "ch", "छ": "chh", "ज": "j", "झ": "jh", "ञ": "n",
  "ट": "t", "ठ": "th", "ड": "d", "ढ": "dh", "ण": "n", "त": "t", "थ": "th", "द": "d", "ध": "dh", "न": "n",
  "प": "p", "फ": "ph", "ब": "b", "भ": "bh", "म": "m", "य": "y", "र": "r", "ल": "l", "ळ": "l", "व": "v",
  "श": "sh", "ष": "sh", "स": "s", "ह": "h",
  "क़": "q", "ख़": "kh", "ग़": "g", "ज़": "z", "ड़": "d", "ढ़": "dh", "फ़": "f",
};
const EXACT_LETTERS = {
  ...LETTERS, "ङ": "ṅ", "च": "c", "छ": "ch", "ञ": "ñ", "ट": "ṭ", "ठ": "ṭh", "ड": "ḍ", "ढ": "ḍh", "ण": "ṇ",
  "ळ": "ḻ", "श": "ś", "ष": "ṣ", "ख़": "ḵh", "ग़": "ġ", "ड़": "ṛ", "ढ़": "ṛh",
};
const VOWEL_SOUNDS = {
  "अ": "a", "आ": "ā", "इ": "i", "ई": "ī", "उ": "u", "ऊ": "ū", "ऋ": "r̥", "ए": "e", "ऐ": "ai", "ओ": "o", "औ": "au", "ऑ": "ŏ", "ऍ": "ĕ",
  "ा": "ā", "ि": "i", "ी": "ī", "ु": "u", "ू": "ū", "ृ": "r̥", "े": "e", "ै": "ai", "ो": "o", "ौ": "au", "ॉ": "ŏ", "ॅ": "ĕ",
};
const NASAL_OF = { "क": "ṅ", "ख": "ṅ", "ग": "ṅ", "घ": "ṅ", "च": "ñ", "छ": "ñ", "ज": "ñ", "झ": "ñ", "ट": "ṇ", "ठ": "ṇ", "ड": "ṇ", "ढ": "ṇ",
  "त": "n", "थ": "n", "द": "n", "ध": "n", "प": "m", "फ": "m", "ब": "m", "भ": "m" };

// Split a word into letters: { cons, vowel, after }. A vowel of "" is a half letter.
function splitWord(word) {
  const parts = [];
  for (const m of word.normalize("NFC").matchAll(/([क-ह]़?)([्ा-ॄॅेैॉोौ]?)([ंःँ]?)|([अ-औ])([ंःँ]?)/gu)) {
    if (m[1]) parts.push({ cons: m[1], vowel: m[2] === "्" ? "" : m[2] ? VOWEL_SOUNDS[m[2]] : "a", silentable: !m[2] && !m[3], after: m[3] });
    else parts.push({ cons: "", vowel: VOWEL_SOUNDS[m[4]], after: m[5] });
  }
  return parts;
}

// Hindi and Marathi leave some written "a" sounds unspoken: बोलतो is bolto.
function dropSilent(parts, middle = true) {
  const out = parts.map((p) => ({ ...p })), last = out.length - 1;
  const spoken = (i) => out[i] && out[i].vowel !== "";
  if (last > 0 && out[last].silentable && spoken(last - 1)) out[last].vowel = "";
  if (middle)
    for (let i = last - 1; i > 0; i--)
      if (out[i].silentable && spoken(i - 1) && spoken(i + 1) && out[i + 1].cons) out[i].vowel = "";
  return out;
}

function spell(parts, exact, lang) {
  let text = "";
  parts.forEach((p, i) => {
    const next = parts[i + 1]?.cons?.[0];
    text += p.cons ? (exact ? EXACT_LETTERS : LETTERS)[p.cons] : "";
    text += p.vowel;
    if (p.after === "ः") text += exact ? "ḥ" : "h";
    else if (p.after) {
      const nasal = p.after === "ँ" ? "m̐" : NASAL_OF[next] || (lang === "sa" ? "ṃ" : next ? "ṃ" : "m̐");
      text += exact ? nasal : nasal === "m" || (nasal === "ṃ" && next) ? (next && "शषसहयरलव".includes(next) && lang !== "sa" ? "n" : "m") : "n";
    }
  });
  if (exact) return text;
  return text.replace(/jn/g, { mr: "dny", hi: "gy", sa: "jn" }[lang]).replace(/dnyy|gyy/g, (m) => m.slice(0, -1))
    .replace(/chchh/g, "cchh").replace(/r̥/g, lang === "mr" ? "ru" : "ri")
    .replace(/ā/g, "a").replace(/ī/g, "i").replace(/ū/g, "u").replace(/ŏ/g, "o").replace(/ĕ/g, "e");
}

// One key for all common spellings of the same letters: shree = shri = sri(sh) and so on.
function spellingKey(text) {
  return text.normalize("NFC").toLowerCase()
    .replace(/r̥|ṛ/g, "ri").normalize("NFD").replace(/ś|ṣ/g, "sh").replace(/[\u0300-\u036f]/g, "")
    .replace(/a+/g, "a").replace(/ee|ii/g, "i").replace(/oo|uu/g, "u").replace(/w/g, "v").replace(/z/g, "j").replace(/jh/g, "j")
    .replace(/f/g, "ph").replace(/q/g, "k").replace(/x/g, "ksh").replace(/dny|jny|jn/g, "gy")
    .replace(/c+h+(c*h*)/g, "ch").replace(/ck|c(?!h)/g, "k").replace(/m(?=[pb])|n(?=[pb])/g, "m").replace(/ein$/, "en").replace(/iy(?=[aeo])/g, "i").replace(/(.)\1/g, "$1");
}

// Nouns and other words that only look like verbs.
const NOT_VERBS = new Set(`घराणे नाणे धणे शेंगदाणे ठाणे अपना कितना इतना उतना जितना नाना दादा गन्ना पुराना सपना बिना चना पुदीना पसीना
महीना आईना कारख़ाना तहख़ाना रोज़ाना सुहाना चूना जुर्माना मैना पन्ना कोना`.split(/\s+/));

// बोलणे gives बोलतो, बोलते ...; बोलना gives बोलता, बोलती ... These are extra, not part of the 6,000.
function verbForms(word, lang) {
  if (NOT_VERBS.has(word)) return [];
  if (lang === "mr" && word.endsWith("णे")) return ["तो", "ते", "ता", "तात", "ताना", "णार"].map((e) => word.slice(0, -2) + e);
  if (lang === "hi" && word.endsWith("ना")) return ["ता", "ती", "ते", "ने"].map((e) => word.slice(0, -2) + e);
  return [];
}

function buildDictionary() {
  const words = [], index = new Map();
  for (const lang of ["sa", "mr", "hi"]) {
    const listed = UCHCHAR_WORDS[lang].trim().split(/\s+/), known = new Set(listed);
    const add = (word, rank, derived) => {
      const full = splitWord(word), ends = dropSilent(full, false), all = dropSilent(full);
      const spoken = lang === "sa" ? full : all;
      const entry = { word, lang, rank, everyday: spell(spoken, false, lang), exact: spell(spoken, true, lang), full: spell(full, true, lang), short: spell(all, false, lang) };
      if (!derived) words.push(entry);
      const keys = new Set();
      for (const s of [full, ends, all].map((p) => spell(p, false, lang))) {
        keys.add(spellingKey(s));
        if (/[ऋृ]/.test(word)) keys.add(spellingKey(s.replace(/r[iu]/g, "ri"))).add(spellingKey(s.replace(/r[iu]/g, "ru")));
        if (/ड़|ढ़/.test(word)) keys.add(spellingKey(s.replace(/d(h?)/g, "r$1")));
      }
      for (const key of keys) index.has(key) ? index.get(key).push(entry) : index.set(key, [entry]);
    };
    listed.forEach((word, rank) => add(word, rank, false));
    for (const word of listed) for (const form of verbForms(word, lang)) if (!known.has(form)) known.add(form), add(form, 2500, true);
  }
  return { words, index };
}

// Best matches first. Words of the chosen language come before the others.
function findWords(dictionary, typed, lang) {
  const plain = typed.toLowerCase();
  const longs = (s) => [...s.replace(/aa/g, "ā").replace(/ee|ii/g, "ī").replace(/oo|uu/g, "ū").matchAll(/[āīū]/g)].length;
  const order = { mr: ["mr", "sa", "hi"], hi: ["hi", "sa", "mr"], sa: ["sa", "mr", "hi"] }[lang];
  const wanted = longs(plain);
  const seen = new Set();
  return (dictionary.index.get(spellingKey(typed)) || [])
    // Someone who types a long vowel means it, so the word must have at least as many.
    .filter((e) => longs(e.full) >= wanted)
    .map((e) => ({ e, score: (e.everyday === plain || e.short === plain ? 0 : 3000) + order.indexOf(e.lang) * 1200 + e.rank + (wanted ? Math.abs(longs(e.full) - wanted) * 5000 : 0) }))
    .sort((a, b) => a.score - b.score).map((x) => x.e)
    .filter((e) => !seen.has(e.word) && seen.add(e.word));
}

if (typeof module !== "undefined") module.exports = { splitWord, dropSilent, spell, spellingKey, buildDictionary, findWords };
