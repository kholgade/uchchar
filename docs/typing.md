# How to type

This is for **Uchchar Learner**. Type as you normally do. `sh kh gh ch chh jh th dh ph bh ksh` all stay as they are, and a half letter is marked by itself when another consonant follows, as in `dharma`.

## When the exact sound matters

| Type | See | Example |
|---|---|---|
| `aa` | ā | `raam` राम |
| `ee` or `ii` | ī | `geetaa` गीता |
| `oo` or `uu` | ū | `poojaa` पूजा |
| Capital `T D N L` inside a word | ṭ ḍ ṇ ḻ | `veD` वेड, `kamaL` कमळ |
| `&` at the end of a word | half letter | `vaak&` वाक् |
| `(a)` after a consonant | hollow, silent a | `ved(a)` वेद |

## Every letter

The Velthuis scheme also works, for those who want each letter exactly.

| Type | See | | Type | See |
|---|---|---|---|---|
| `.r` `.rr` | ṛ ṝ | | `.m` `.h` | ṃ ḥ |
| `.l` `.ll` | ḷ ḹ | | `"n` `~n` | ṅ ñ |
| `.t` `.d` `.n` `.s` | ṭ ḍ ṇ ṣ | | `"s` | ś |

ळ is written ḻ, because ḷ is the vowel ऌ.

## In plain Uchchar

The same rules are present but off. Apps that support stylistic sets can turn them on: `ss01` typing, `ss02` half letters, `ss03` silent a.

## The typing page

`index.html` also turns the typing into Devanagari. That is a small script in the page, not the font. It uses the [mini dictionary](dictionary.md) to settle words that spelling leaves open, and shows other readings below: `kal` can be कल or काल.

It offers Marathi and Hindi spelling (पिंजरा) and Sanskrit spelling (पिञ्जरा).

## Exact spelling on the typing page

Select **Exact spelling** to enter the full written form without dictionary guesses.
Include every written vowel, even a silent a. For example, use `laṛakā` for लड़का
and `pāṭhaśālā` for पाठशाला. A consonant without a vowel takes a halant,
so `aham` gives अहम् and `ahama` gives अहम.

Use ch/chh for च/छ, r̥ for ऋ, ṛ for ड़, ṝ for ॠ, ḷ for ऌ, ḹ for ॡ,
ŏ for ऑ and ĕ for ऍ. Use ṃ for ं, m̐ for ँ and an apostrophe for ऽ.
Uchchar reserves ōṃ for ॐ to distinguish it from ओं (oṃ) and ओम् (om).
Everyday typing still accepts kṛṣṇa for कृष्ण.

The dictionary's pronunciation column can omit silent vowels. For conversion
use the full spelling returned by `buildDictionary().words` in the `full` field.
Run `node tests/roundtrip.js` to check the shared cases and all 6,000 entries.

In Hindi everyday mode, use `ladka`, `paaThshaalaa` and `raamnagar` for
लड़का, पाठशाला and रामनगर. In exact mode, `d~` and `d~h` also work for
ड़ and ढ़. This keeps द (d), ड (ḍ) and ड़ (d~) distinct.
