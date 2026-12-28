# Use it on a website

Copy the folder `fonts/web` and `OFL.txt` to your site, and link the style sheet:

```html
<link rel="stylesheet" href="/fonts/web/uchchar.css">
```

```css
body { font-family: "Uchchar", serif; }
.transliteration { font-family: "Uchchar Learner", "Uchchar", serif; }
```

The files are split by script. A page without Devanagari loads about 40 KB for each style it uses. Devanagari adds 130 to 190 KB for each style, only on pages that need it.

## Good practice

- Use Uchchar Learner only on transliterated words, never on whole English pages.
- Store real letters (ā, ḍ) or Devanagari in your data. Search engines and screen readers see the stored text, not the font.
- Mark the language, for example `<span lang="sa-Latn">Rāmāyaṇa</span>` or `<span lang="mr">वेद</span>`.
