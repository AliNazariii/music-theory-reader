"use strict";

const book = window.MUSIC_THEORY_BOOK;
const $ = (id) => document.getElementById(id);
const faNumber = new Intl.NumberFormat("fa-IR", {useGrouping: false});
const svgNamespace = "http://www.w3.org/2000/svg";
const arabicDigits = "٠١٢٣٤٥٦٧٨٩";
const persianDigits = "۰۱۲۳۴۵۶۷۸۹";

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function svgElement(tag, attributes) {
  const node = document.createElementNS(svgNamespace, tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  return node;
}

function localDigits(value) {
  return String(value).replace(/[0-9٠-٩]/g, (digit) => {
    const index = arabicDigits.indexOf(digit);
    return persianDigits[index === -1 ? Number(digit) : index];
  });
}

function latinDigits(value) {
  return String(value)
    .replace(/[۰-۹]/g, (digit) => persianDigits.indexOf(digit))
    .replace(/[٠-٩]/g, (digit) => arabicDigits.indexOf(digit));
}

function normalize(value) {
  return latinDigits(value)
    .normalize("NFKC")
    .replace(/ي|ى/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[أإٱآ]/g, "ا")
    .replace(/[ۀة]/g, "ه")
    .replace(/[ؐ-ًؚ-ٰٟـ]/g, "")
    .replace(/[\u200c\u200d\s]+/g, " ")
    .trim()
    .toLowerCase();
}

function pageURL(number) {
  return "#page=" + number;
}

function pageFromURL() {
  const match = /^#page=(\d+)$/.exec(window.location.hash);
  return match ? Number(match[1]) : null;
}

function figureNode(block) {
  const width = Number(block.width);
  const height = Number(block.height);
  if (!(width > 0 && height > 0 && Number.isFinite(width) && Number.isFinite(height))) return null;

  const figure = element("figure", "book-figure");
  const label = block.label || (block.kind === "staff" ? "نمونهٔ نت‌نویسی روی خط حامل" : "شکل کتاب");
  figure.style.setProperty("--figure-width", Math.min(width, 720) + "px");
  const viewport = element("div", "figure-viewport");
  const svg = svgElement("svg", {viewBox: "0 0 " + width + " " + height, role: "img", "aria-label": label});
  for (const line of block.lines || []) {
    const [x1, y1, x2, y2, stroke] = line;
    svg.append(svgElement("line", {x1, y1, x2, y2, stroke: "currentColor", "stroke-width": stroke ?? 1}));
  }
  if (block.path) svg.append(svgElement("path", {d: block.path, "fill-rule": "evenodd"}));
  viewport.append(svg);
  figure.append(viewport);
  if (block.label && block.showLabel) {
    const caption = element("figcaption", "caption figure-caption", block.label);
    caption.dir = "auto";
    figure.append(caption);
  }
  if (width > 350) {
    const zoom = element("button", "button text-button figure-zoom", "بزرگ‌نمایی");
    zoom.type = "button";
    zoom.setAttribute("aria-pressed", "false");
    zoom.addEventListener("click", () => {
      const expanded = figure.classList.toggle("is-zoomed");
      zoom.setAttribute("aria-pressed", String(expanded));
      if (expanded) {
        viewport.tabIndex = 0;
        viewport.setAttribute("aria-label", label);
      } else {
        viewport.removeAttribute("tabindex");
        viewport.removeAttribute("aria-label");
      }
    });
    figure.append(zoom);
  }
  return figure;
}

function tableNode(block) {
  const table = element("table");
  if (block.label) table.append(element("caption", "", block.label));
  if (block.headers?.length) {
    const row = table.createTHead().insertRow();
    for (const value of block.headers) {
      const cell = element("th", "", value);
      cell.scope = "col";
      cell.dir = "auto";
      row.append(cell);
    }
  }
  const body = table.createTBody();
  for (const values of block.rows || []) {
    const row = body.insertRow();
    for (const value of values) {
      const cell = row.insertCell();
      cell.dir = "auto";
      cell.textContent = value ?? "";
    }
  }
  const viewport = element("div", "table-viewport");
  viewport.append(table);
  if (block.headers?.length > 6) {
    viewport.tabIndex = 0;
    viewport.setAttribute("aria-label", block.label || "جدول کتاب");
  }
  return viewport;
}

function blockNode(block) {
  if (block.type === "figure") return figureNode(block);
  if (block.type === "table") return tableNode(block);
  if (!block.text) return null;
  const node = block.type === "heading"
    ? element("h2", "", block.text)
    : element("p", block.type === "caption" ? "caption" : "", block.text);
  node.dir = "auto";
  return node;
}

function pageLink(text, page, className) {
  const link = element("a", className, text);
  link.href = pageURL(page);
  link.dataset.page = page;
  return link;
}

function snippetFor(text, words) {
  const flatText = text.replace(/\s+/g, " ").trim();
  const firstWord = words.find((word) => normalize(flatText).includes(word));
  const index = firstWord ? normalize(flatText).indexOf(firstWord) : 0;
  const start = Math.max(0, index - 32);
  const end = Math.min(flatText.length, start + 118);
  return (start > 0 ? "…" : "") + flatText.slice(start, end).trim() + (end < flatText.length ? "…" : "");
}

function initialize() {
  if (!book || !Array.isArray(book.pages) || book.pages.length === 0) {
    $("page-heading").textContent = "محتوای کتاب بارگذاری نشد";
    $("page-content").append(element("p", "", "فایل دادهٔ کتاب باید در پوشهٔ برنامه باشد."));
    $("sidebar").hidden = true;
    $("contents-toggle").hidden = true;
    return;
  }

  const pages = [...book.pages].sort((a, b) => a.number - b.number);
  const pageByNumber = new Map(pages.map((page) => [page.number, page]));
  const chapters = book.chapters || [];
  const pageLinks = [];
  const totalPages = pages.length;
  const firstPage = pages[0].number;
  const lastPage = pages[totalPages - 1].number;
  const storageKey = "music-theory-reader:" + (book.id || book.title || "current");
  const pageFormatter = (number) => "برگهٔ " + faNumber.format(number);
  let currentPage;
  let activeRecord;
  let searchTimer;
  let searchIndex;
  let previousNumber;
  let nextNumber;

  function readSavedPage() {
    try {
      return Number(localStorage.getItem(storageKey));
    } catch {
      return null;
    }
  }

  function savePage(number) {
    try {
      localStorage.setItem(storageKey, number);
    } catch {
      // Reading still works when storage is unavailable.
    }
  }

  function chapterFor(number) {
    return chapters.findLast((chapter) => chapter.start <= number && number <= chapter.end);
  }

  function setContentsOpen(open) {
    $("sidebar").classList.toggle("is-open", open);
    $("contents-toggle").setAttribute("aria-expanded", String(open));
  }

  function setChapterOpen(record, open) {
    if (!record.toggle) return;
    record.toggle.setAttribute("aria-expanded", String(open));
    record.sections.hidden = !open;
  }

  function buildContents() {
    const group = document.createDocumentFragment();
    chapters.forEach((chapter, index) => {
      const item = element("div", "chapter");
      const row = element("div", "chapter-row");
      const chapterLink = pageLink(chapter.title, chapter.start, "chapter-link");
      const bookPage = pageByNumber.get(chapter.start);
      const sectionRecords = [];
      chapterLink.append(element("span", "chapter-page", localDigits(bookPage?.printed ?? chapter.start)));
      row.append(chapterLink);
      item.append(row);

      const entries = chapter.sections || [];
      let toggle;
      let sections;
      if (entries.length) {
        toggle = element("button", "chapter-expand");
        toggle.type = "button";
        toggle.setAttribute("aria-label", "زیرعنوان‌های " + chapter.title);
        toggle.setAttribute("aria-controls", "sections-" + index);
        toggle.setAttribute("aria-expanded", "false");
        toggle.append(element("span", "chevron"));
        toggle.firstElementChild.setAttribute("aria-hidden", "true");

        sections = element("ul", "sections");
        sections.id = "sections-" + index;
        sections.hidden = true;
        for (const section of entries) {
          const listItem = element("li");
          const sectionLink = pageLink(section.title, section.page, "section-link");
          sectionLink.dataset.heading = section.heading || section.title;
          sectionRecords.push({section, link: sectionLink});
          listItem.append(sectionLink);
          sections.append(listItem);
        }
        row.append(toggle);
        item.append(sections);
      }

      const record = {chapter, item, toggle, sections, chapterLink, sectionRecords};
      toggle?.addEventListener("click", () => setChapterOpen(record, sections.hidden));
      pageLinks.push(record);
      group.append(item);
    });
    $("chapter-list").replaceChildren(group);
  }

  function highlightPosition(chapter) {
    for (const record of pageLinks) {
      const isActive = record.chapter === chapter;
      record.item.classList.toggle("current-chapter", isActive);
      if (isActive && activeRecord !== record) setChapterOpen(record, true);
      if (isActive) activeRecord = record;

      if (isActive) record.chapterLink.setAttribute("aria-current", "location");
      else record.chapterLink.removeAttribute("aria-current");

      const section = record.sectionRecords.findLast((entry) => entry.section.page <= currentPage.number);
      for (const entry of record.sectionRecords) {
        if (isActive && section === entry) entry.link.setAttribute("aria-current", "location");
        else entry.link.removeAttribute("aria-current");
      }
    }
  }

  function adjacentPage(index, direction) {
    for (let at = index + direction; at >= 0 && at < totalPages; at += direction) {
      if (!pages[at].duplicateOf) return pages[at].number;
    }
    return null;
  }

  function renderPage(number) {
    currentPage = pageByNumber.get(number);
    const chapter = chapterFor(number);
    const position = pages.indexOf(currentPage);
    const blocks = currentPage.blocks || [];
    const printed = currentPage.printed;
    const pageTitle = currentPage.title || (chapter?.start === number ? chapter.title : pageFormatter(number));
    const pageLanguage = currentPage.lang === "en" ? "en" : "fa";
    const pageDirection = pageLanguage === "en" ? "ltr" : "rtl";

    $("current-chapter").textContent = chapter?.title || book.title;
    $("page-position").textContent = pageFormatter(number) + " از " + faNumber.format(lastPage);
    $("footer-position").textContent = faNumber.format(number) + " از " + faNumber.format(lastPage);
    $("page-kicker").textContent = printed == null ? "" : "صفحهٔ چاپی " + localDigits(printed);
    $("page-heading").textContent = pageTitle;
    $("page-heading").lang = currentPage.title ? pageLanguage : "fa";
    $("page-heading").dir = currentPage.title ? pageDirection : "rtl";
    $("page-content").lang = pageLanguage;
    $("page-content").dir = pageDirection;
    $("ocr-note").hidden = !(Number.isFinite(currentPage.ocrConfidence) && currentPage.ocrConfidence < 65 && !currentPage.blank);
    $("page-input").value = faNumber.format(number);
    clearJumpError();

    const content = document.createDocumentFragment();
    if (currentPage.duplicateOf && pageByNumber.has(currentPage.duplicateOf)) {
      const notice = element("p", "duplicate-notice", "این برگه در فایل کتاب تکرار شده است. ");
      const target = currentPage.duplicateOf;
      notice.append(pageLink("برگهٔ " + faNumber.format(target) + " را در ترتیب اصلی ببینید", target));
      content.append(notice);
    }
    for (const block of blocks) {
      const node = blockNode(block);
      if (node && !(block.type === "heading" && content.childElementCount === 0 &&
        normalize(block.text) === normalize(pageTitle))) content.append(node);
    }
    if (!content.childElementCount && !currentPage.titleOnly) {
      const message = currentPage.blank ? "این برگه در کتاب خالی است." : "متنی برای این برگه ثبت نشده است.";
      const notice = element("p", "page-empty", message);
      notice.lang = "fa";
      notice.dir = "rtl";
      content.append(notice);
    }
    $("page-content").replaceChildren(content);

    previousNumber = adjacentPage(position, -1);
    nextNumber = adjacentPage(position, 1);
    $("previous-page").disabled = previousNumber === null;
    $("next-page").disabled = nextNumber === null;
    $("reader-announcer").textContent = pageFormatter(number);
    document.title = pageTitle === book.title ? book.title : pageTitle + " | " + book.title;
    highlightPosition(chapter);
    savePage(number);
  }

  function navigate(number, {focus = true, heading, replace = false} = {}) {
    if (!pageByNumber.has(number)) return;
    if (pageFromURL() !== number) {
      if (replace) history.replaceState(null, "", pageURL(number));
      else history.pushState(null, "", pageURL(number));
    }
    if (currentPage?.number !== number) renderPage(number);
    if (focus) {
      setContentsOpen(false);
      const sectionHeading = heading && [...$("page-content").querySelectorAll("h2")]
        .find((node) => normalize(node.textContent) === normalize(heading));
      if (sectionHeading) {
        sectionHeading.tabIndex = -1;
        sectionHeading.focus({preventScroll: true});
        sectionHeading.scrollIntoView({block: "start"});
      } else {
        window.scrollTo(0, 0);
        $("page-heading").focus({preventScroll: true});
      }
    }
  }

  function clearJumpError() {
    $("jump-error").hidden = true;
    $("page-input").removeAttribute("aria-invalid");
  }

  function prepareSearch() {
    return pages.filter((page) => !page.duplicateOf).map((page) => {
      const original = [page.title];
      for (const block of page.blocks || []) {
        if (block.text) original.push(block.text);
        if (block.type === "table") {
          if (block.label) original.push(block.label);
          if (block.headers?.length) original.push(block.headers.join(" "));
          for (const row of block.rows || []) original.push(row.join(" "));
        }
      }
      const terms = original.filter(Boolean);
      return {page, original: terms, text: normalize(terms.join(" "))};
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

    searchIndex ||= prepareSearch();
    const words = query.split(" ");
    const matches = searchIndex.filter(({text}) => words.every((word) => text.includes(word)));
    const results = document.createDocumentFragment();
    for (const {page, original} of matches) {
      const candidate = original.find((text) => words.every((word) => normalize(text).includes(word))) ||
        original.find((text) => words.some((word) => normalize(text).includes(word))) || original[0] || "";
      const label = pageFormatter(page.number) + (page.title ? " · " + page.title : "");
      const link = pageLink("", page.number);
      link.append(element("span", "result-title", label), element("span", "result-snippet", snippetFor(candidate, words)));
      const item = element("li", "search-result");
      item.append(link);
      results.append(item);
    }

    $("search-status").textContent = matches.length
      ? faNumber.format(matches.length) + " برگه پیدا شد"
      : "نتیجه‌ای پیدا نشد.";
    $("search-results").replaceChildren(results);
  }

  function downloadText() {
    const headers = ["# " + book.title, book.author || ""];
    const documents = pages.map((page) => {
      const lines = ["## " + pageFormatter(page.number)];
      if (page.printed != null) lines.push("صفحهٔ چاپی " + localDigits(page.printed));
      if (page.title) lines.push("### " + page.title);
      if (page.duplicateOf) lines.push("برگهٔ تکراری. " + pageFormatter(page.duplicateOf) + " را نیز ببینید.");
      for (const block of page.blocks || []) {
        if (block.type === "figure") lines.push("[" + (block.label || "شکل در نسخهٔ وب") + "]");
        else if (block.type === "table") {
          if (block.label) lines.push(block.label);
          const rowText = (row) => "| " + row.map((value) => String(value ?? "").replace(/[\r\n]+/g, " ").replace(/\|/g, "\\|")).join(" | ") + " |";
          const rows = block.rows || [];
          if (block.headers?.length) {
            lines.push([rowText(block.headers), rowText(block.headers.map(() => "---")), ...rows.map(rowText)].join("\n"));
          } else {
            lines.push(rows.map((row) => row.join(" · ")).join("\n"));
          }
        }
        else if (block.text) lines.push((block.type === "heading" ? "#### " : "") + block.text);
      }
      return lines.join("\n\n");
    });
    const blob = new Blob([headers.join("\n\n"), "\n\n", documents.join("\n\n---\n\n"), "\n"],
      {type: "text/markdown;charset=utf-8"});
    const url = URL.createObjectURL(blob);
    const link = element("a");
    link.href = url;
    link.download = "music-theory-pages.md";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  $("book-title").textContent = book.title;
  $("book-author").textContent = book.author || "";
  $("bookmark-bar").hidden = false;
  $("pagination").hidden = false;
  $("text-download").hidden = false;
  $("text-download").addEventListener("click", downloadText);

  $("contents-toggle").addEventListener("click", () => {
    const open = !$("sidebar").classList.contains("is-open");
    setContentsOpen(open);
  });

  $("jump-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const value = latinDigits($("page-input").value).trim();
    const target = /^\d+$/.test(value) ? Number(value) : null;
    if (pageByNumber.has(target)) {
      navigate(target);
      return;
    }
    $("jump-error").textContent = "شماره‌ای از " + faNumber.format(firstPage) + " تا " + faNumber.format(lastPage) + " وارد کنید.";
    $("jump-error").hidden = false;
    $("page-input").setAttribute("aria-invalid", "true");
    $("page-input").focus();
  });
  $("page-input").addEventListener("input", clearJumpError);

  $("previous-page").addEventListener("click", () => navigate(previousNumber));
  $("next-page").addEventListener("click", () => navigate(nextNumber));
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
    const link = event.target.closest("a[data-page]");
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(Number(link.dataset.page), {heading: link.dataset.heading});
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && $("sidebar").classList.contains("is-open")) {
      setContentsOpen(false);
      $("contents-toggle").focus();
      return;
    }
    if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey ||
      event.target.closest("input, textarea, select, [contenteditable], .book-figure, .table-viewport")) return;
    if (event.key === "ArrowLeft" && nextNumber !== null && currentPage) {
      event.preventDefault();
      navigate(nextNumber);
    }
    if (event.key === "ArrowRight" && previousNumber !== null && currentPage) {
      event.preventDefault();
      navigate(previousNumber);
    }
  });

  function restoreHistory() {
    const number = pageFromURL();
    if (number && number !== currentPage.number) navigate(number);
  }
  window.addEventListener("hashchange", restoreHistory);
  window.addEventListener("popstate", restoreHistory);

  buildContents();
  const initialPage = [pageFromURL(), readSavedPage(), firstPage].find((number) => pageByNumber.has(number));
  navigate(initialPage, {focus: false, replace: true});
}

initialize();
