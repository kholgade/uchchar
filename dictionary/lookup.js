// Finds dictionary words from everyday English spelling. Needs words.js.
const LETTERS = {
  "क": "k", "ख": "kh", "ग": "g", "घ": "gh", "ङ": "n", "च": "ch", "छ": "chh", "ज": "j", "झ": "jh", "ञ": "n",
  "ट": "t", "ठ": "th", "ड": "d", "ढ": "dh", "ण": "n", "त": "t", "थ": "th", "द": "d", "ध": "dh", "न": "n",
  "प": "p", "फ": "ph", "ब": "b", "भ": "bh", "म": "m", "य": "y", "र": "r", "ल": "l", "ळ": "l", "व": "v",
  "श": "sh", "ष": "sh", "स": "s", "ह": "h",
  "क़": "q", "ख़": "kh", "ग़": "g", "ज़": "z", "ड़": "d", "ढ़": "dh", "फ़": "f",
};
const EXACT_LETTERS = {
  ...LETTERS, "ङ": "ṅ", "ञ": "ñ", "ट": "ṭ", "ठ": "ṭh", "ड": "ḍ", "ढ": "ḍh", "ण": "ṇ",
  "ळ": "ḻ", "श": "ś", "ष": "ṣ", "ख़": "ḵh", "ग़": "ġ", "ड़": "ṛ", "ढ़": "ṛh",
};
const VOWEL_SOUNDS = {
  "ॠ": "ṝ", "ॄ": "ṝ", "ऌ": "ḷ", "ॢ": "ḷ", "ॡ": "ḹ", "ॣ": "ḹ", "ॐ": "ōṃ", "ऽ": "'",
  "अ": "a", "आ": "ā", "इ": "i", "ई": "ī", "उ": "u", "ऊ": "ū", "ऋ": "r̥", "ए": "e", "ऐ": "ai", "ओ": "o", "औ": "au", "ऑ": "ŏ", "ऍ": "ĕ",
  "ा": "ā", "ि": "i", "ी": "ī", "ु": "u", "ू": "ū", "ृ": "r̥", "े": "e", "ै": "ai", "ो": "o", "ौ": "au", "ॉ": "ŏ", "ॅ": "ĕ",
};
const NASAL_OF = { "क": "ṅ", "ख": "ṅ", "ग": "ṅ", "घ": "ṅ", "च": "ñ", "छ": "ñ", "ज": "ñ", "झ": "ñ", "ट": "ṇ", "ठ": "ṇ", "ड": "ṇ", "ढ": "ṇ",
  "त": "n", "थ": "n", "द": "n", "ध": "n", "प": "m", "फ": "m", "ब": "m", "भ": "m" };

// Split a word into letters: { cons, vowel, after }. A vowel of "" is a half letter.
const compoundBreaks = new Map([["रामनगर", 2]]);
function splitWord(word) {
  const parts = [];
  for (const m of word.normalize("NFC").matchAll(/([क-ह]़?)([्ा-ॄॅेैॉोौॢॣ]?)([ंःँ]?)|([अ-औॠॡॐऽ])([ंःँ]?)/gu)) {
    if (m[1]) parts.push({ cons: m[1], vowel: m[2] === "्" ? "" : m[2] ? VOWEL_SOUNDS[m[2]] : "a", silentable: !m[2] && !m[3], after: m[3] });
    else parts.push({ cons: "", vowel: VOWEL_SOUNDS[m[4]], after: m[5] });
  }
  const boundary = compoundBreaks.get(word);
  if (boundary) parts[boundary].startsComponent = true;
  return parts;
}

// Hindi and Marathi leave some written "a" sounds unspoken: बोलतो is bolto.
function dropSilent(parts, middle = true) {
  const boundary = middle && parts.findIndex(p => p.startsComponent);
  if (boundary > 0) {
    return [...dropSilent(parts.slice(0, boundary)), ...dropSilent(parts.slice(boundary))];
  }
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
    else if (exact && p.after) text += p.after === "ँ" ? "m̐" : "ṃ";
    else if (p.after) {
      const nasal = p.after === "ँ" ? "m̐" : NASAL_OF[next] || (lang === "sa" ? "ṃ" : next ? "ṃ" : "m̐");
      text += exact ? nasal : nasal === "m" || (nasal === "ṃ" && next) ? (next && "शषसहयरलव".includes(next) && lang !== "sa" ? "n" : "m") : "n";
    }
  });
  if (exact) return text;
  return text.replace(/ōṃ/g, "om").replace(/jn/g, { mr: "dny", hi: "gy", sa: "jn" }[lang]).replace(/dnyy|gyy/g, (m) => m.slice(0, -1))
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

function buildDictionary(lists = UCHCHAR_WORDS) {
  const words = [], index = new Map();
  for (const lang of ["sa", "mr", "hi"]) {
    const listed = lists[lang].trim().split(/\s+/), known = new Set(listed);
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

// Turns everyday English spelling into Devanagari. Finer letters can be typed when needed.
const VOWELS = { // [letter at the start, sign after a consonant]
  "a": ["अ", ""], "ā": ["आ", "ा"], "i": ["इ", "ि"], "ī": ["ई", "ी"], "u": ["उ", "ु"], "ū": ["ऊ", "ू"],
  "ṛ": ["ऋ", "ृ"], "ṝ": ["ॠ", "ॄ"], "ḷ": ["ऌ", "ॢ"], "ḹ": ["ॡ", "ॣ"],
  "e": ["ए", "े"], "ē": ["ए", "े"], "ai": ["ऐ", "ै"], "o": ["ओ", "ो"], "ō": ["ओ", "ो"], "au": ["औ", "ौ"],
};
const CONSONANTS = {
  "k": "क", "kh": "ख", "g": "ग", "gh": "घ", "ṅ": "ङ", "c": "च", "ch": "च", "chh": "छ", "cch": "चछ",
  "j": "ज", "jh": "झ", "ñ": "ञ", "ṭ": "ट", "ṭh": "ठ", "ḍ": "ड", "ḍh": "ढ", "ṇ": "ण",
  "t": "त", "th": "थ", "d": "द", "dh": "ध", "n": "न", "p": "प", "ph": "फ", "b": "ब", "bh": "भ", "m": "म",
  "y": "य", "r": "र", "l": "ल", "v": "व", "w": "व", "sh": "श", "ś": "श", "ṣ": "ष", "s": "स", "h": "ह",
  "ḻ": "ळ", "f": "फ", "z": "झ", "q": "क", "x": "कष",
};
const SIGNS = { "ṃ": "ं", "ṁ": "ं", "m\u0310": "ँ", "ḥ": "ः", "'": "ऽ", "’": "ऽ", "||": "॥", "|": "।" };
const TYPING = {
  "aa": "ā", "ii": "ī", "ee": "ī", "uu": "ū", "oo": "ū",
  ".r.r": "ṝ", ".rr": "ṝ", ".r": "ṛ", ".l.l": "ḹ", ".ll": "ḹ", ".l": "ḷ",
  ".t": "ṭ", ".d": "ḍ", ".n": "ṇ", ".s": "ṣ", ".m": "ṃ", ".h": "ḥ", "~n": "ñ", '"n': "ṅ", '"s': "ś",
};
const CAPITALS = { T: "ṭ", D: "ḍ", N: "ṇ", L: "ḻ", A: "ā", I: "ī", U: "ū" };
const HALANT = "\u094D";

// Well-known words whose usual spelling does not show the exact sounds. To be reviewed.
// Hindi pronunciations where a written a disappears across a word boundary.
const HINDI_WORDS = new Map([
  ["paathshaalaa", "पाठशाला"],
  ["ramnagar", "रामनगर"],
  ["raamnagar", "रामनगर"],
]);

const WORDS = {};
for (const line of `
वैदिक vedic vedik vdic
वेद ved veda vedas
ऋग्वेद rigved rigveda
सामवेद samaved samaveda
उपनिषद् upanishad upanishads upaniṣad
पुराण puran purana puranas
रामायण ramayan ramayana
महाभारत mahabharat mahabharata
गीता gita geeta
भगवद्गीता bhagavadgita bhagvadgita
भागवत bhagwat bhagavata
संहिता samhita
राम ram rama
सीता sita seeta
कृष्ण krishna krushna
विष्णु vishnu
गणेश ganesh ganesha
लक्ष्मी lakshmi laxmi
पार्वती parvati
सरस्वती saraswati sarasvati
दुर्गा durga
गङ्गा ganga
हनुमान hanuman
नारायण narayan narayana
व्यास vyas vyasa
वाल्मीकि valmiki
पाणिनि panini
संस्कृत sanskrit samskrit
संस्कृति sanskriti
प्रकृति prakriti
सनातन sanatan sanatana
ऋषि rishi
आचार्य acharya
आश्रम ashram
आत्मा atma
ज्ञान gyan dnyan jnana dnyana
विज्ञान vigyan vidnyan vijnana
छन्दस् chandas
पूजा puja pooja
अहिंसा ahimsa
श्री shri shree sri
स्वामी swami
उच्चार uchchar uchchara ucchar ucchara ucchaar uccara
ॐ om aum
`.trim().split("\n")) {
  const [deva, ...spellings] = line.split(" ");
  for (const spelling of spellings) WORDS[spelling] = deva;
}

function longestMatch(table, text, at) {
  for (let n = 4; n > 0; n--) {
    const key = text.slice(at, at + n);
    if (key.length === n && Object.hasOwn(table, key)) return key;
  }
  return null;
}

function toSounds(word) {
  let text = "";
  for (let i = 0; i < word.length;) {
    const key = longestMatch(TYPING, word.toLowerCase(), i);
    const insideWord = /\p{Ll}$/u.test(text);
    text += key ? TYPING[key] : (insideWord && CAPITALS[word[i]]) || word[i];
    i += key ? key.length : 1;
  }
  text = text.toLowerCase().replace(/([a-z])ic$/, "$1ik"); // English ending: tantric, yogic
  // Scholarly spelling (IAST) writes छ as ch, so follow it when its letters are used.
  const scholarly = /[āīūēōṛṝḷḹṅñṭḍṇśṣḥṃṁḻ]/i.test(word);
  const sounds = [];
  for (let i = 0; i < text.length;) {
    const sign = longestMatch(SIGNS, text, i);
    const cons = sign ? null : longestMatch(CONSONANTS, text, i);
    const vowel = sign || cons ? null : longestMatch(VOWELS, text, i);
    if (cons) {
      const letters = scholarly && cons === "ch" ? "छ" : CONSONANTS[cons];
      for (const letter of letters) sounds.push({ type: "cons", letter, typed: cons });
    } else if (vowel) sounds.push({ type: "vowel", vowel });
    else if (text.startsWith("(a)", i) && sounds.at(-1)?.type === "cons") {
      sounds.push({ type: "vowel", vowel: "a" }); // silent a: written as a full letter
      i += 3;
      continue;
    } else if (text[i] === "&" && sounds.at(-1)?.type === "cons") sounds.push({ type: "halant" });
    else sounds.push({ type: "other", letter: sign ? SIGNS[sign] : text[i] });
    i += (sign || cons || vowel || text[i]).length;
  }
  return sounds;
}

const NASALS = { "ङ": "कखगघ", "ञ": "चछजझ", "ण": "टठडढ", "न": "तथदध", "म": "पफबभ" };
const nasalBefore = (next) => Object.keys(NASALS).find((n) => NASALS[n].includes(next)) || "";

// Sanskrit sound rules settle many spellings that English letters leave open.
function settleSounds(sounds, marathi) {
  const letter = (i) => (sounds[i]?.type === "cons" ? sounds[i].letter : "");
  const plain = (i, typed) => sounds[i]?.typed === typed;
  for (let i = 0; i < sounds.length; i++) {
    // ज्ञ is spelled jn, dny (Marathi) and, at the start of a word, gy (Hindi).
    if (plain(i + 1, "n") && (letter(i) === "ज" || (plain(i, "d") && plain(i + 2, "y")))) {
      sounds[i].letter = "ज";
      sounds[i + 1].letter = "ञ";
      if (plain(i + 2, "y")) sounds.splice(i + 2, 1);
    } else if (i === 0 && plain(0, "g") && plain(1, "y")) {
      sounds[0].letter = "ज";
      sounds[1].letter = "ञ";
    }
    if (plain(i, "sh")) {
      if (plain(i + 1, "t")) sounds[i + 1].letter = "ट";
      if (plain(i + 1, "th")) sounds[i + 1].letter = "ठ";
      if (letter(i - 1) === "क" || "टठण".includes(letter(i + 1) || "-")) sounds[i].letter = "ष";
    }
  }
  for (let i = 0; i < sounds.length; i++) {
    const next = letter(i + 1);
    if (!next) continue;
    // A nasal takes the place of the next letter. Marathi writes it as a dot
    // (पिंजरा), Sanskrit as a letter (पिञ्जरा). Exact typing such as ~n is kept.
    const nasal = (plain(i, "n") && letter(i) === "न") || plain(i, "m") ? nasalBefore(next) : "";
    if (nasal && (nasal === "म") === plain(i, "m")) {
      if (marathi) sounds[i] = { type: "other", letter: "ं" };
      else sounds[i].letter = nasal;
    }
    if (plain(i, "m") && "शषस".includes(next)) sounds[i] = { type: "other", letter: "ं" };
  }
  return sounds;
}

function wordToDevanagari(word, marathi) {
  const [, core, end] = word.match(/^(.*?)([.,;:!?]*)$/su);
  const ordinary = /^\p{L}\p{Ll}*$/u.test(core) || core === core.toUpperCase();
  const known = core.toLowerCase();
  if (ordinary && Object.hasOwn(WORDS, known)) {
    const listed = WORDS[known]; // stored in the Sanskrit spelling
    return (marathi ? listed.replace(/([ङञणनम])्(?=(.))/gu, (all, n, next) => (NASALS[n].includes(next) ? "ं" : all)) : listed) + end;
  }
  let out = "", previous = null;
  for (const sound of settleSounds(toSounds(core), marathi)) {
    const afterCons = previous?.type === "cons";
    if (sound.type === "cons") out += (afterCons ? HALANT : "") + sound.letter;
    else if (sound.type === "vowel") out += VOWELS[sound.vowel][afterCons ? 1 : 0];
    else if (sound.type === "halant") out += HALANT;
    else out += sound.letter;
    previous = sound;
  }
  return out + end;
}

function toDevanagari(input, marathi) {
  return input.normalize("NFC").replace(/[“”]/g, '"').replace(/\S+/g, (word) => wordToDevanagari(word, marathi));
}

// The dictionary decides words that spelling leaves open: kal can be काल or कल.
// Without the dictionary files, the rules above still work.
let typingDictionary;

function readWord(word, lang) {
  const [, before, core, after] = word.match(/^([("“‘]*)(.*?)([.,;:!?)"”’]*)$/su);
  const knownHindi = lang === "hi" && HINDI_WORDS.get(core.toLowerCase());
  if (knownHindi) return { text: before + knownHindi + after, others: [] };
  const dots = lang !== "sa"; // Marathi and Hindi write पिंजरा, Sanskrit पिञ्जरा
  let byRules = wordToDevanagari(word, dots);
  if (lang === "hi") byRules = byRules.replace(/फ/g, /f/i.test(core) ? "फ़" : "फ").replace(/झ/g, /z/i.test(core) ? "ज़" : "झ");
  // Exact typing (veD, k.r.s.na, ved(a), ā) is followed as it is.
  if (typeof UCHCHAR_WORDS === "undefined" || !/^[A-Za-z][a-z]*$|^[A-Z]+$/.test(core) || Object.hasOwn(WORDS, core.toLowerCase())) return { text: byRules, others: [] };
  typingDictionary ??= buildDictionary();
  const found = findWords(typingDictionary, core, lang).map((e) => (dots ? e.word.replace(/([ङञणनम])्(?=(.))/gu, (all, n, next) => (NASALS[n].includes(next) ? "ं" : all)) : e.word));
  if (!found.length || (lang === "hi" && /z/i.test(core) && !found[0].includes("ज़"))) return { text: byRules, others: [] };
  return { text: before + found[0] + after, others: [...new Set(found)].slice(1, 6), typed: core };
}

function readText(input, lang, exact = false) {
  if (exact) return { text: readExact(input), others: new Map() };
  const others = new Map();
  const text = input.normalize("NFC").replace(/\S+/g, (word) => {
    const result = readWord(word, lang);
    if (result.others.length) others.set(result.typed, result.others);
    return result.text;
  });
  return { text, others };
}


// A consonant without a following vowel is explicitly dead in full spelling.
const exactTokens = new Map([
  ["d~", { consonant: "ड़" }],
  ["d~h", { consonant: "ढ़" }],
]);
for (const [letter, sound] of Object.entries(EXACT_LETTERS)) {
  exactTokens.set(sound, { consonant: letter });
}
for (const [letter, sound] of Object.entries(VOWEL_SOUNDS)) {
  if (VOWELS[sound] || sound === "r̥") {
    exactTokens.set(sound, { vowel: sound === "r̥" ? VOWELS["ṛ"] : VOWELS[sound] });
  } else if ("ऑऍ".includes(letter)) {
    exactTokens.set(sound, { vowel: [letter, letter === "ऑ" ? "ॉ" : "ॅ"] });
  } else if ("ॐऽ".includes(letter)) {
    exactTokens.set(sound, { sign: letter });
  }
}
for (const [sound, sign] of Object.entries(SIGNS)) exactTokens.set(sound, { sign });
const tokens = [...exactTokens.keys()].sort((a, b) => b.length - a.length);

function readExact(input) {
  const text = input.normalize("NFC");
  let result = "", pending = false;
  for (let i = 0; i < text.length;) {
    const key = tokens.find((sound) => text.startsWith(sound, i));
    const token = exactTokens.get(key);
    if (pending && !token?.vowel) result += HALANT;
    result += token?.vowel?.[pending ? 1 : 0] ?? token?.consonant ?? token?.sign ?? text[i];
    pending = Boolean(token?.consonant);
    i += key?.length || 1;
  }
  return pending ? result + HALANT : result;
}

if (typeof module !== "undefined") module.exports = {
  splitWord, dropSilent, spell, spellingKey, buildDictionary, findWords, readText, readExact, toDevanagari
};
