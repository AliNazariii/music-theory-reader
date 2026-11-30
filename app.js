"use strict";

const book = window.MUSIC_THEORY_BOOK;
const $ = (id) => document.getElementById(id);
const faNumber = new Intl.NumberFormat("fa-IR", {useGrouping: false});
const arabicDigits = "٠١٢٣٤٥٦٧٨٩";
const persianDigits = "۰۱۲۳۴۵۶۷۸۹";

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function normalize(value) {
  return String(value)
    .normalize("NFKC")
    .replace(/[۰-۹]/g, (digit) => persianDigits.indexOf(digit))
    .replace(/[٠-٩]/g, (digit) => arabicDigits.indexOf(digit))
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[أإٱآ]/g, "ا")
    .replace(/[ۀة]/g, "ه")
    .replace(/[ؐ-ًؚ-ٰٟـ]/g, "")
    .replace(/[\u200c\u200d\s]+/g, " ")
    .trim()
    .toLowerCase();
}

function sectionURL(id) {
  return "#section=" + encodeURIComponent(id);
}

function sectionFromURL() {
  const params = new URLSearchParams(window.location.hash.slice(1));
  const legacy = params.get("page");
  return params.get("section") || (legacy && Object.hasOwn(book.legacy || {}, legacy) ? book.legacy[legacy] : null);
}

function sectionLink(text, id, className) {
  const link = element("a", className, text);
  link.href = sectionURL(id);
  link.dataset.section = id;
  return link;
}

function tableNode(block) {
  const table = element("table");
  if (block.direction === "ltr") table.dir = "ltr";
  const headers = block.headers || [];
  const rows = block.rows || [];
  const groupRows = new Set(block.groupRows);
  const columns = Math.max(headers.length, ...rows.map((row) => row.length), 1);
  if (block.label) table.append(element("caption", "", block.label));
  if (headers.length) {
    const row = table.createTHead().insertRow();
    for (const value of headers) {
      const cell = element("th", "", value);
      cell.scope = "col";
      cell.dir = "auto";
      row.append(cell);
    }
  }
  let body = table.createTBody();
  for (const [rowIndex, values] of rows.entries()) {
    const startsGroup = groupRows.has(rowIndex);
    if (startsGroup && rowIndex > 0) body = table.createTBody();
    const row = body.insertRow();
    if (startsGroup) row.className = "table-group";
    for (const [index, value] of values.entries()) {
      const rowHeader = block.rowHeaders && index === 0;
      const cell = element(rowHeader ? "th" : "td");
      if (rowHeader) cell.scope = startsGroup ? "rowgroup" : "row";
      cell.dir = "auto";
      readingText(cell, value ?? "");
      row.append(cell);
    }
  }
  const viewport = element("div", "table-viewport");
  viewport.append(table);
  table.style.setProperty("--columns", columns);
  if (columns >= 5) {
    viewport.tabIndex = 0;
    viewport.setAttribute("role", "region");
    viewport.setAttribute("aria-label", block.label || "جدول کتاب");
  }
  return viewport;
}

function readingText(node, text) {
  const content = String(text);
  const stackedNumbers = /[۰-۹0-9]+(?:[⁄∶][۰-۹0-9]+)+/g;
  let end = 0;
  for (const match of content.matchAll(stackedNumbers)) {
    node.append(content.slice(end, match.index));
    const figuredBass = match[0].includes("∶");
    const separator = figuredBass ? "∶" : "⁄";
    const numbers = match[0].split(separator);
    const inline = element("span", figuredBass ? "reading-stack" : "reading-stack reading-fraction");
    inline.setAttribute("role", "math");
    inline.setAttribute("aria-label", numbers.join(figuredBass ? "، " : " روی "));
    for (const [index, number] of numbers.entries()) {
      if (index > 0) inline.append(element("span", "sr-only", separator));
      inline.append(element("span", "", number));
    }
    node.append(inline);
    end = match.index + match[0].length;
  }
  node.append(content.slice(end));
}

function blockNode(block) {
  if (block.type === "score" || block.type === "diagram") return window.renderMusicExample?.(block);
  if (block.type === "table") return tableNode(block);
  if (block.type === "list") {
    const ordered = Number.isInteger(block.start);
    const list = element(ordered ? "ol" : "ul", "book-points");
    if (ordered) list.start = block.start;
    for (const value of block.items) {
      const item = element("li");
      item.dir = "auto";
      readingText(item, value);
      list.append(item);
    }
    return list;
  }
  if (block.type === "verse") {
    const verse = element("blockquote", "book-verse");
    verse.lang = block.lang;
    verse.dir = "auto";
    for (const [prefix, text] of block.lines) {
      const line = element("p");
      line.append(element("strong", "", prefix), text);
      verse.append(line);
    }
    return verse;
  }
  if (!block.text) return null;
  if (block.type === "note") {
    const note = element("aside", "book-note");
    note.setAttribute("role", "note");
    if (block.kind === "footnote") note.classList.add("book-footnote");
    if (block.label) note.append(element("p", "book-note-label", block.label));
    const body = element("p");
    readingText(body, block.text);
    note.append(body);
    return note;
  }
  const node = block.type === "heading"
    ? element("h2")
    : element("p", block.type === "caption" ? "caption" : "");
  node.dir = block.direction || "auto";
  readingText(node, block.text);
  return node;
}

function searchableText(block) {
  if (block.type === "table") {
    return [block.label, block.headers?.join(" "), ...(block.rows || []).map((row) => row.join(" "))]
      .filter(Boolean).join(" ");
  }
  if (block.type === "list") return block.items.join(" ");
  if (block.type === "verse") return block.lines.map((line) => line.join("")).join(" ");
  if (block.type === "note" && block.label) return block.label + " " + block.text;
  return typeof block.text === "string" ? block.text : typeof block.label === "string" ? block.label : "";
}

function snippetFor(text, words) {
  const flat = text.replace(/\s+/g, " ").trim();
  const normalized = normalize(flat);
  const firstWord = words.find((word) => normalized.includes(word));
  const index = firstWord ? normalized.indexOf(firstWord) : 0;
  const start = Math.max(0, index - 31);
  const end = Math.min(flat.length, start + 116);
  return (start ? "…" : "") + flat.slice(start, end).trim() + (end < flat.length ? "…" : "");
}

function initialize() {
  const chapters = (book?.chapters || []).filter((chapter) =>
    Array.isArray(chapter.sections) && chapter.sections.length);
  const records = chapters.flatMap((chapter) => chapter.sections.map((section) => ({chapter, section})));

  if (!records.length) {
    $("section-heading").textContent = "محتوای کتاب بارگذاری نشد";
    $("section-content").append(element("p", "", "فایل دادهٔ کتاب باید در پوشهٔ برنامه باشد."));
    $("sidebar").hidden = true;
    $("contents-toggle").hidden = true;
    return;
  }

  const byID = new Map(records.map((record, index) => [record.section.id, {...record, index}]));
  const contentLinks = new Map();
  const storageKey = "music-theory-reader:sections:" + book.title;
  let current;
  let searchIndex;
  let searchTimer;

  function getSavedSection() {
    try {
      return localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  }

  function saveSection(id) {
    try {
      localStorage.setItem(storageKey, id);
    } catch {
      // Reading still works when storage is unavailable.
    }
  }

  function setContentsOpen(open) {
    $("sidebar").classList.toggle("is-open", open);
    $("contents-toggle").setAttribute("aria-expanded", String(open));
  }

  function setChapterOpen(group, open) {
    group.toggle.setAttribute("aria-expanded", String(open));
    group.list.hidden = !open;
  }

  function buildContents() {
    const fragment = document.createDocumentFragment();
    for (const chapter of chapters) {
      const item = element("div", "chapter");
      const titleRow = element("div", "chapter-row");
      const firstSection = chapter.sections[0];
      const chapterLink = sectionLink(chapter.title, firstSection.id, "chapter-link");
      const group = {item, links: new Map(), chapterLink};

      titleRow.append(chapterLink);
      item.append(titleRow);
      if (chapter.sections.length !== 1 || chapter.title !== firstSection.title) {
        const toggle = element("button", "chapter-expand");
        const list = element("ul", "sections");
        list.id = "sections-" + chapter.id;
        toggle.type = "button";
        toggle.setAttribute("aria-label", "زیرعنوان‌های " + chapter.title);
        toggle.setAttribute("aria-controls", list.id);
        const chevron = element("span", "chevron");
        chevron.setAttribute("aria-hidden", "true");
        toggle.append(chevron);
        group.toggle = toggle;
        group.list = list;
        toggle.addEventListener("click", () => setChapterOpen(group, list.hidden));

        for (const section of chapter.sections) {
          const row = element("li");
          const link = sectionLink(section.title, section.id, "section-link");
          if (section.lang === "en") {
            link.dir = "ltr";
            link.lang = "en";
          }
          row.append(link);
          list.append(row);
          group.links.set(section.id, link);
        }
        titleRow.append(toggle);
        item.append(list);
        setChapterOpen(group, false);
      } else {
        group.links.set(firstSection.id, chapterLink);
      }

      contentLinks.set(chapter.id, group);
      fragment.append(item);
    }
    $("chapter-list").replaceChildren(fragment);
  }

  function highlightPosition() {
    for (const [id, group] of contentLinks) {
      const active = id === current.chapter.id;
      group.item.classList.toggle("current-chapter", active);
      for (const [sectionID, link] of group.links) {
        if (active && sectionID === current.section.id) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    }
    const active = contentLinks.get(current.chapter.id);
    if (active.toggle) setChapterOpen(active, true);
  }

  function renderContinuation() {
    const nav = $("continuation");
    const following = records[current.index + 1];
    nav.hidden = !following;
    if (!following) {
      nav.replaceChildren();
      return;
    }
    const link = sectionLink("", following.section.id, "continuation-link");
    const label = element("span", "continuation-label", "ادامهٔ کتاب");
    const title = element("span", "continuation-title", following.section.title);
    if (following.section.lang === "en") {
      title.dir = "ltr";
      title.lang = "en";
    }
    link.append(label, title);
    nav.replaceChildren(link);
  }

  function renderSection(record) {
    current = record;
    const {chapter, section} = current;
    const language = section.lang === "en" ? "en" : "fa";
    const heading = $("section-heading");
    const content = $("section-content");

    $("chapter-context").textContent = chapter.title === section.title ? "" : chapter.title;
    heading.textContent = section.title;
    heading.lang = language;
    heading.dir = language === "en" ? "ltr" : "rtl";
    content.lang = language;
    content.dir = heading.dir;
    const nested = (section.children || []).map((id) => byID.get(id)?.section).filter(Boolean);
    const blocks = nested.length ? nested.flatMap((subsection) => [
      {type: "heading", text: subsection.title},
      ...subsection.blocks,
    ]) : section.blocks || [];
    const review = $("ocr-note");
    const hasRecognizedNotation = blocks.some((block) => block.type === "score" && block.source === "omr");
    review.hidden = !hasRecognizedNotation;
    if (hasRecognizedNotation) review.textContent = "نمونه‌های نت‌خوانی ماشینی در این بخش به بازبینی نیاز دارند.";

    const fragment = document.createDocumentFragment();
    for (const [index, block] of blocks.entries()) {
      if (index === 0 && block.type === "heading" && normalize(block.text) === normalize(section.title)) continue;
      const node = blockNode(block);
      if (node) {
        node.id = "section-block-" + index;
        fragment.append(node);
      }
    }
    if (!fragment.childElementCount) {
      const notice = element("p", "section-empty", "متنی برای این بخش ثبت نشده است.");
      notice.lang = "fa";
      notice.dir = "rtl";
      fragment.append(notice);
    }
    content.replaceChildren(fragment);

    document.title = section.title === book.title ? book.title : section.title + " | " + book.title;
    highlightPosition();
    renderContinuation();
    saveSection(section.id);
  }

  function navigate(id, {focus = true, block, replace = false} = {}) {
    const record = byID.get(id);
    if (!record) return;
    const url = sectionURL(id);
    if (window.location.hash !== url) {
      if (replace) history.replaceState(null, "", url);
      else history.pushState(null, "", url);
    }
    if (current !== record) renderSection(record);
    if (!focus) return;

    setContentsOpen(false);
    const match = block === undefined ? null : $("section-block-" + block);
    if (match) {
      if (!match.hasAttribute("tabindex")) match.tabIndex = -1;
      match.focus({preventScroll: true});
      match.scrollIntoView({block: "start"});
    } else {
      window.scrollTo(0, 0);
      $("section-heading").focus({preventScroll: true});
    }
  }

  function buildSearchIndex() {
    return records.map((record) => {
      const blocks = (record.section.blocks || []).map((block, index) => {
        const text = searchableText(block);
        return {index, text, key: normalize(text)};
      }).filter(({key}) => key);
      const title = normalize(record.section.title + " " + record.chapter.title);
      return {record, blocks, key: [title, ...blocks.map((block) => block.key)].join(" ")};
    });
  }

  function updateSearch() {
    const query = normalize($("search-input").value);
    $("contents-panel").hidden = Boolean(query);
    $("search-panel").hidden = !query;
    if (!query) {
      $("search-results").replaceChildren();
      return;
    }

    searchIndex ||= buildSearchIndex();
    const words = query.split(" ");
    const results = document.createDocumentFragment();
    let count = 0;
    for (const {record, key, blocks} of searchIndex) {
      if (!words.every((word) => key.includes(word))) continue;
      const {chapter, section} = record;
      const best = blocks.find((block) => words.every((word) => block.key.includes(word)))
        || blocks.find((block) => words.some((word) => block.key.includes(word)));
      const link = sectionLink("", section.id);
      const title = element("span", "result-title", section.title);
      title.dir = "auto";
      if (section.lang === "en") title.lang = "en";
      link.append(title);
      if (section.title !== chapter.title) link.append(element("span", "result-context", chapter.title));
      if (best) {
        link.dataset.block = best.index;
        const snippet = element("span", "result-snippet", snippetFor(best.text, words));
        snippet.dir = "auto";
        link.append(snippet);
      }
      const item = element("li", "search-result");
      item.append(link);
      results.append(item);
      count += 1;
    }

    $("search-status").textContent = count ? faNumber.format(count) + " بخش پیدا شد" : "نتیجه‌ای پیدا نشد.";
    $("search-results").replaceChildren(results);
  }

  $("book-title").textContent = book.title;
  $("book-author").textContent = book.author || "";

  $("contents-toggle").addEventListener("click", () => {
    setContentsOpen(!$("sidebar").classList.contains("is-open"));
  });
  document.querySelector(".skip-link").addEventListener("click", (event) => {
    event.preventDefault();
    $("reading").focus();
  });
  $("search-form").addEventListener("submit", (event) => {
    event.preventDefault();
    clearTimeout(searchTimer);
    updateSearch();
  });
  $("search-input").addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(updateSearch, 140);
  });
  $("search-clear").addEventListener("click", () => {
    clearTimeout(searchTimer);
    $("search-input").value = "";
    updateSearch();
    $("search-input").focus();
  });

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-section]");
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(link.dataset.section, {block: link.dataset.block});
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && $("sidebar").classList.contains("is-open")) {
      setContentsOpen(false);
      $("contents-toggle").focus();
    }
  });

  function restoreHistory() {
    const id = sectionFromURL();
    if (id && (id !== current.section.id || window.location.hash !== sectionURL(id))) {
      navigate(id, {replace: true});
    }
  }
  window.addEventListener("hashchange", restoreHistory);
  window.addEventListener("popstate", restoreHistory);

  buildContents();
  const initial = [sectionFromURL(), getSavedSection(), records[0].section.id].find((id) => byID.has(id));
  navigate(initial, {focus: false, replace: true});
}

initialize();
