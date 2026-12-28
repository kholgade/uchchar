![Uchchar: see the sounds of Indian words in English letters](docs/images/hero.png)

**Uchchar (उच्चार, "pronunciation") is a font that shows the sounds of Sanskrit, Marathi and Hindi words written in English letters.** It has Regular, Italic, Bold and Bold Italic, and includes full Devanagari with Vedic accents.

[Why it exists](docs/why.md) · [How to type](docs/typing.md) · [Mini dictionary](docs/dictionary.md) · [Use it on a website](docs/web.md) · [What changed](docs/changes.md)

## Why, when good Devanagari fonts already exist?

Because the problem is not in Devanagari. It is in the English letters.

![वेद and वेड are clearly different in Devanagari, both become "ved" in everyday English letters, and Uchchar Learner shows them as ved and veḍ](docs/images/problem.png)

Devanagari already shows every sound. In everyday English spelling, the reader cannot tell द from ड, a short अ from a long आ, or a half letter from a full one. Devanagari fonts do not address this, because it is not their job. [Read the full reasoning](docs/why.md).

## What it adds

![Four marks: a wider ā for long vowels, a strong dot on ḍ, a small stroke under half letters, and a hollow a that is written but not spoken](docs/images/marks.png)

Compare the same words:

![राम, पाणी, धर्म and कृष्ण written in Georgia and in Uchchar Learner](docs/images/compare.png)

## Nothing new to learn

Common spellings such as *sh*, *kh*, *dh*, *ch* and *ksh* stay as they are. The extras are only for when the exact sound matters.

![Typing shiva, moksha, raam, kamaL and ved(a), what Uchchar Learner shows, and the Devanagari](docs/images/typing.png)

**Try it:** download this repository and open `index.html`. Type in English letters and see Devanagari.

## Two families

| Family | Use it for | What it does |
|---|---|---|
| **Uchchar** | Any text, including ordinary English | Wide ā ī ū ē ō, and strong dots on ṭ ḍ ṇ ṣ ṛ ḷ |
| **Uchchar Learner** | Transliterated words only | The same, plus easy typing, half-letter marks and a hollow silent a |

Do not set English sentences in Uchchar Learner. It marks half letters and changes spellings such as `ee` and `oo`.

## Mini dictionary

![Sample words: ज्ञान jñāna, धर्म dharma, पाऊस pāūs, डोळे ḍoḻe, पानी pānī, फूल phūl](docs/images/dictionary.png)

Open `dictionary.html` to look up 6,000 common words by English spelling or in Devanagari: 2,000 each in Sanskrit, Marathi and Hindi. The typing page uses it too, so `ram` gives राम and `pani` gives पाणी. [More about the dictionary](docs/dictionary.md).

## Install

Download the files in [`fonts/ttf`](fonts/ttf).

- **Mac and Windows:** double-click each file and choose Install.
- **Linux:** copy the files to `~/.local/share/fonts`.
- **Websites:** see [Use it on a website](docs/web.md).

## Tested on

| System | Checked with |
|---|---|
| Windows | Windows' own text engine, Edge, Chromium, Firefox |
| Mac | Apple's text engine, Chrome, WebKit (the engine in Safari) |
| Linux | Chromium, Firefox, WebKit |
| Android 13 | The built-in web view, on an emulator |

Not yet tested in Microsoft Word, or on an iPhone.

## Limits

- **Bold is computed, not drawn.** Each stroke was thickened by a program. It is clean, but a type designer would do better.
- **The font cannot know the language or the word.** Only the typing page, with its dictionary, can tell that `ram` means राम.
- **The word lists still need review** by language experts.
- **Learner changes only the picture.** Copied text is still what was typed. For text that is searched or published, use real letters such as ā.
- **It does not affect text-to-speech** or screen readers, which read the stored letters.
- **It has not been tested with learners.** We do not yet know how much it helps people learn.

## Credits

Uchchar is a modified version of [Tiro Devanagari Sanskrit](https://github.com/TiroTypeworks/Indigo) 1.52 by Tiro Typeworks Ltd.

- **Devanagari design:** John Hudson and Fiona Ross
- **Latin design:** John Hudson
- **Italic:** with Paul Hanslow

Nearly all of the drawing is theirs. Tiro Typeworks has not endorsed this version, and "Tiro Devanagari Sanskrit" is their trademark. The same credits are stored inside every font file.

The dictionary's word choice uses word counts from [Wikipedia](https://dumps.wikimedia.org/) text in nine Indian languages.

## Licence

- **Fonts:** [SIL Open Font License 1.1](OFL.txt). You may use, change and share them, also in commercial work. You may not sell them on their own, and changed versions must keep this licence and the copyright notices.
- **Word lists** (`dictionary/words.js`): [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), the licence of the Wikipedia text used to choose them.
