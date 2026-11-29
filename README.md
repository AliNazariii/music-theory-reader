# The Basic Theory of Music

A Persian, right-to-left reader for the second edition of *The Basic Theory of Music* by Parviz Mansouri. It follows the book's 12 chapters and printed table of contents, with 317 scan-sheet positions and references to the original print pagination.

## Read locally

Open `index.html` in your browser. You can also serve the repository root with Python and visit `http://localhost:8000`.

```sh
python3 -m http.server 8000
```

Use the chapter and section index, full-text search, or the sheet-number field to navigate. The reader remembers the last sheet in your browser. On smaller screens, expand notation examples for a closer look. The **دریافت متن** button downloads the page-by-page transcription as Markdown.

## GitHub Pages

Open the [live reader](https://alinazariii.github.io/music-theory-reader/).

The app is a static website. The GitHub Pages publishing source is the root of the `main` branch. All asset paths are relative so the reader works under a repository-specific Pages URL.

## About the transcription

`book.js` contains the page text, chapter index, text tables, and vector data for musical examples and diagrams. The source PDF and page images are kept outside Git. Selected pages and tables were transcribed or corrected by hand. Some words and notation marks in faint or dense scans still need proofreading against the printed copy. Selected historical illustrations are represented by descriptions.

Two misplaced duplicate sheets are available by sheet number and link to their correct reading positions. Sequential navigation skips the duplicate copies.

Vazirmatn is distributed under the [SIL Open Font License 1.1](fonts/Vazirmatn-OFL.txt).
