# The Basic Theory of Music

A Persian reader for the second edition of *The Basic Theory of Music* by Parviz Mansouri. The reader follows the chapter and section hierarchy of the book’s instructional and reference material. Each section opens as one continuous article with its text, tables, and musical examples together.

[Open the live reader on GitHub Pages](https://alinazariii.github.io/music-theory-reader/).

## Read locally

Open `index.html` in your browser, or serve the repository root and visit `http://localhost:8000`.

```sh
python3 -m http.server 8000
```

Use the chapter index or search to go directly to a section. The reader remembers the last section in your browser.

## Content and notation

- `book.js` stores the lesson text, reference tables, footnotes, exercises, and structured music data.
- `notation.js` draws staves and musical symbols from clefs, pitches or staff positions, durations, rests, accidentals, and other notation data. `diagrams.js` draws explanatory charts from parameters.
- The source PDF and source images are kept outside Git. The reader uses generated SVG elements for notation and diagrams.
- Selected examples and the string staves in the Scheherazade excerpt were transcribed by hand. Machine-recognized notation is marked for proofreading. Historical manuscript facsimiles are described in the text.

The excerpt from the first movement of Beethoven’s *Pathétique* uses [Noctave’s CC0 MusicXML engraving](https://noctavepiano.com/en/sheet-music/beethoven-pathetique-1/), based on Chris Sawer’s Mutopia transcription. The excerpt follows the passage shown in the book. The two editions number its measures differently.

Vazirmatn is distributed under the [SIL Open Font License 1.1](fonts/Vazirmatn-OFL.txt).

The G, F, and C clefs use Bravura 1.392 glyph outlines in both scores and diagrams. [Bravura release](https://github.com/steinbergmedia/bravura/releases/tag/bravura-1.392) · [SIL Open Font License 1.1](fonts/Bravura-OFL.txt)

## GitHub Pages

GitHub Pages serves the root of the `main` branch. All asset paths are relative, and the site has no build step.
