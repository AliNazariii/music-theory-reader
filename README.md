# The Basic Theory of Music

A Persian reader for the second edition of *The Basic Theory of Music* by Parviz Mansouri. The reader follows the book’s chapter and section hierarchy. Each section opens as one continuous article with its text, tables, and musical examples together.

[Open the live reader on GitHub Pages](https://alinazariii.github.io/music-theory-reader/).

## Read locally

Open `index.html` in your browser, or serve the repository root and visit `http://localhost:8000`.

```sh
python3 -m http.server 8000
```

Use the chapter index or search to go directly to a section. The reader remembers the last section in your browser. **دریافت متن** exports the text as Markdown organized by chapter and section.

## Content and notation

- `book.js` stores section content, tables, and structured music data.
- `notation.js` draws staves and musical symbols from clefs, pitches or staff positions, durations, rests, accidentals, and other notation data. `diagrams.js` draws explanatory charts from parameters.
- The source PDF and source images are kept outside Git. The reader uses generated SVG elements for notation and diagrams.
- Selected teaching examples were transcribed by hand. Other scores were recognized with Audiveris and require proofreading. Examples with no usable transcription are marked for review. Some historical illustrations are described in the text, and selected diagrams remain to be redrawn.

Vazirmatn is distributed under the [SIL Open Font License 1.1](fonts/Vazirmatn-OFL.txt).

## GitHub Pages

GitHub Pages serves the root of the `main` branch. All asset paths are relative, and the site has no build step.
