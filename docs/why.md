# Why this font exists

There are many good Devanagari fonts. Uchchar does not try to replace them, and its own Devanagari comes from one of them. It works on a different problem: **what happens to Indian words when they are written in English letters.**

## The problem

Millions of people read and write Sanskrit, Marathi and Hindi words in English letters every day, in messages, books, websites and names. English has 26 letters and Devanagari has many more sounds, so some of them disappear.

| Devanagari | Everyday spelling | What is lost |
|---|---|---|
| वेद (sacred knowledge) and वेड (madness, craze) | ved, ved | द and ड look the same |
| कमल (lotus) and कमळ (lotus, in Marathi) | kamal, kamal | ल and ळ look the same |
| राम (Ram) and रम (rum) | ram, ram | long आ and short अ look the same |
| धर्म | dharma | nothing shows that र is a half letter |
| वेद | veda or ved | Sanskrit speaks the last a, Marathi does not |

One word also gets many spellings. वैदिक is written *vedic*, *vedik*, *vaidik* and *vaidika*.

Someone who knows the language fills the gaps from memory. A child, a learner, or a reader who grew up outside India cannot.

## Why other solutions were not enough

| Solution | What it does well | What it leaves open |
|---|---|---|
| **Devanagari fonts** (Mukta, Noto, Tiro and others) | Show Devanagari correctly and beautifully | They help only people who read Devanagari. Many also have letters such as ā and ḍ, but draw them for scholars, with small marks |
| **Older Indian fonts** (Kruti Dev and similar) | Made it possible to type and print Devanagari before Unicode | They store Devanagari as English keyboard characters, so the text turns to nonsense without the font. They do not show sounds in English letters |
| **Scholarly spelling** (IAST: *kṛṣṇa*, *śiva*) | Exact: one spelling for each sound | The reader must learn it. In IAST, च is *c*, which most people read as *k*, and the marks are easy to miss |
| **Typing schemes** (Velthuis, ITRANS, Harvard-Kyoto) | Exact, on a plain keyboard | Made for typing, not for reading. `k.r.s.na` is hard on the eyes |

## What Uchchar does

One rule guides the design: **do not ask people to change spellings that already work.** *sh*, *kh*, *dh*, *ch* and *ksh* stay as they are. Something is added only where a sound would be lost.

1. **Long vowels are wider.** ā takes more room than a, so length can be seen, as it is heard.
2. **ट ठ ड ढ ण ष get a strong dot.** The dot is about a third larger than in the original, so ḍ does not pass for d.
3. **Half letters get a small stroke below,** taken from the halant in क्.
4. **A silent a is hollow.** It is there in writing and absent in speech.
5. **Easy typing.** In Uchchar Learner, `aa` shows as ā and `veD` shows as veḍ, on an ordinary keyboard.

Everything is normal Unicode. If the font is missing, the text can still be read.

## Why it is built on an existing font

Drawing about 1,800 letters and combinations well takes experts a long time. Tiro Devanagari Sanskrit was made for Sanskrit by specialists, already had Vedic accents and nearly all scholarly letters, and has a licence that allows changes. The effort went into what was missing.

## What it is not

- It is not a better Devanagari font. The Devanagari shapes in Regular and Italic are Tiro's, unchanged.
- It is not a replacement for learning Devanagari, or for hearing a good teacher.
- It is not a spelling corrector. A font cannot know that *vedic* means वैदिक. The typing page can, with its [dictionary](dictionary.md).
- We did not find another font that marks half letters and silent vowels in English letters. If you know of one, please open an issue.
