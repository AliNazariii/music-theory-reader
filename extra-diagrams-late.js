(() => {
  "use strict";

  const namespace = "http://www.w3.org/2000/svg";
  const ink = "currentColor";
  const accent = "var(--accent, #833c26)";
  const paper = "var(--paper, #fffefa)";
  const rule = "var(--line, #d8d3c3)";

  function node(parent, name, attributes, content) {
    const result = document.createElementNS(namespace, name);
    for (const [key, value] of Object.entries(attributes)) result.setAttribute(key, value);
    if (content !== undefined) result.textContent = content;
    if (parent) parent.append(result);
    return result;
  }

  function label(svg, x, y, value, extra = {}) {
    node(svg, "text", {
      x, y, fill: ink, "font-size": 13, "text-anchor": "middle", class: "music-label", ...extra
    }, value);
  }

  function line(parent, x1, y1, x2, y2, stroke = ink, width = 1) {
    node(parent, "line", {x1, y1, x2, y2, stroke, "stroke-width": width});
  }

  function stroke(parent, d, color = ink, width = 1.6) {
    node(parent, "path", {d, fill: "none", stroke: color, "stroke-width": width, "stroke-linecap": "round"});
  }

  function arrow(parent, x1, y1, x2, y2, color = accent, size = 6) {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    line(parent, x1, y1, x2, y2, color);
    const wing = (delta) => [x2 - size * Math.cos(angle + delta), y2 - size * Math.sin(angle + delta)];
    const [a, b] = [wing(0.56), wing(-0.56)];
    node(parent, "polygon", {points: a.join(",") + " " + [x2,y2].join(",") + " " + b.join(","), fill: color});
  }

  function frame(block, width, height, wide = false) {
    const figure = document.createElement("figure");
    figure.className = "music-example music-diagram";
    const viewport = document.createElement("div");
    viewport.className = "music-viewport";
    const size = wide ? width + "px" : "min(100%, " + width + "px)";
    const svg = node(viewport, "svg", {
      viewBox: `0 0 ${width} ${height}`, role: "img",
      "aria-label": block.label, style: "--music-width:" + size
    });
    if (wide) {
      viewport.tabIndex = 0;
      viewport.setAttribute("aria-label", block.label);
    }
    figure.append(viewport);
    if (block.showLabel) {
      const caption = document.createElement("figcaption");
      caption.textContent = block.label;
      caption.dir = "auto";
      figure.append(caption);
    }
    return {figure, svg};
  }

  function clef(parent, x, y, type, scale = 1) {
    const g = node(parent, "g", {transform: `translate(${x} ${y}) scale(${scale})`});
    if (type === "treble") {
      stroke(g, "M7 4C18-3 24 14 14 20C5 26-8 19-8 9C-8-4 4-15 13-26C19-34 20-42 16-50C10-48 9-38 9-28C9-9 18 7 18 24C18 38 9 44 4 36C1 31 5 27 9 30", ink, 2.6);
      node(g, "circle", {cx: 8, cy: 32, r: 3, fill: ink});
    } else if (type === "bass") {
      stroke(g, "M1 0C-2-10 14-12 19-2C23 8 14 19 4 24", ink, 3.1);
      for (const [cx, cy, r] of [[2,0,4],[26,-5,2],[26,5,2]]) {
        node(g, "circle", {cx, cy, r, fill: ink});
      }
    } else if (type === "alto") {
      line(g, 0, -19, 0, 19, ink, 4);
      line(g, 5, -19, 5, 19, ink, 1.4);
      stroke(g, "M9-18C27-25 26-6 16-7Q11-7 9 0Q11 7 16 7C26 6 27 25 9 18", ink, 4);
      for (const cy of [-8,8]) node(g, "circle", {cx: 27, cy, r: 1.9, fill: ink});
    }
  }

  function clefGuide(block) {
    const {figure, svg} = frame(block, 274, 157);
    const bottom = block.direction === "ascending";
    const x = 153;
    const y = 75;
    clef(svg, x, y, "treble", 1.25);
    const startX = bottom ? x + 8 : x - 7;
    const startY = bottom ? y + 42 : y + 14;
    arrow(svg, 86, startY, startX - 4, startY);
    node(svg, "circle", {cx: startX, cy: startY, r: 3, fill: accent});
    label(svg, 49, startY + 5, block.startNote || "نقطهٔ آغاز");
    arrow(svg, x + 36, bottom ? y : y - 27, x + 36, bottom ? y - 19 : y - 7);
    return figure;
  }

  function clefOrigin(block) {
    const {figure, svg} = frame(block, 495, 128);
    clef(svg, 62, 74, "treble", 0.94);
    const cursive = node(svg, "g", {transform: "translate(189 55)"});
    stroke(cursive, "M9 7C-5 30-10 47 10 47C28 45 34 23 16 17C0 9-5-13 5-20C15-27 15-6 9 7C2 22 23 37 22 56", ink, 2);
    const transitional = node(svg, "g", {transform: "translate(337 56)"});
    stroke(transitional, "M16-11C10-26-12-25-18-3C-24 20-5 38 10 17C21 3 13-6 0 2C-10 8-9 16 3 9L24-12Q16 4 24 14", ink, 2.1);
    label(svg, 429, 82, "G", {"font-size": 51, "font-family": "Georgia, serif", "font-style": "italic"});
    return figure;
  }

  function clefMap(block) {
    const {figure, svg} = frame(block, 684, 302, true);
    const left = 106;
    const right = 548;
    const yAt = (index) => 275 - index * 25;
    for (const [index, name] of block.lineNames.entries()) {
      const y = yAt(index);
      line(svg, left, y, right, y, ink, 1.15);
      arrow(svg, 61, y, left, y, ink, 6);
      label(svg, 39, y + 4, name);
      label(svg, 73, y - 5, index + 1, {"font-size": 10});
    }
    for (const [index, name] of block.spaceNames.entries()) {
      const y = yAt(index) - 12.5;
      arrow(svg, right + 57, y, right, y, ink, 6);
      label(svg, right + 79, y + 4, name);
      label(svg, right + 29, y - 5, index + 1, {"font-size": 10});
    }
    line(svg, left, yAt(0), left, yAt(10), ink, 2.1);
    line(svg, right, yAt(0), right, yAt(10), ink, 2.1);
    for (const anchor of block.anchors) {
      const y = yAt(anchor.line - 1);
      const clefX = anchor.kind === "alto" ? 160 : 207;
      clef(svg, clefX, anchor.kind === "treble" ? y - 9 : y, anchor.kind, 0.85);
      line(svg, 269, y, 407, y, accent, 2);
      node(svg, "rect", {x: 408, y: y - 12, width: 119, height: 24, fill: paper});
      label(svg, 466, y + 5, anchor.label, {fill: accent, "font-size": 14});
    }
    return figure;
  }

  function duration(parent, x, y, value, side = 1, flagSide = 1, flagDirection = side) {
    node(parent, "ellipse", {
      cx: x, cy: y, rx: 5.3, ry: 3.05, transform: `rotate(-23 ${x} ${y})`,
      fill: value <= 2 ? paper : ink, stroke: ink, "stroke-width": 1.2
    });
    if (value === 1) return;
    const stemX = x + side * 4.5;
    const tip = y - side * 25;
    line(parent, stemX, y, stemX, tip, ink, 1.3);
    for (let strokeIndex = 0; strokeIndex < Math.max(0, Math.log2(value) - 2); strokeIndex += 1) {
      const y0 = tip + side * 5 * strokeIndex;
      stroke(parent, `M${stemX} ${y0} q${flagSide * 9} ${flagDirection * 4} ${flagSide * 9} ${flagDirection * 11}`, ink, 1.9);
    }
  }

  function flagComparison(block) {
    const {figure, svg} = frame(block, 612, 148);
    label(svg, 125, 18, "درست");
    label(svg, 463, 18, "نادرست");
    duration(svg, 75, 62, 8, -1, 1, -1);
    duration(svg, 167, 90, 8, 1, 1, 1);
    arrow(svg, 67, 105, 67, 78);
    arrow(svg, 184, 57, 184, 77);
    arrow(svg, 72, 43, 103, 43);
    arrow(svg, 161, 47, 192, 47);
    label(svg, 89, 124, "به سوی بالا", {"font-size": 11});
    label(svg, 174, 124, "به سوی پایین", {"font-size": 11});
    label(svg, 88, 35, "به سوی راست", {"font-size": 11});
    label(svg, 176, 39, "به سوی راست", {"font-size": 11});
    line(svg, 300, 35, 300, 115, rule);
    for (const [i, attributes] of [[16,1,-1,1],[8,-1,-1,-1],[8,1,1,-1],[8,-1,1,1]].entries()) {
      duration(svg, 340 + i * 71, 76, ...attributes);
    }
    return figure;
  }

  function durationTree(block) {
    const {figure, svg} = frame(block, 650, 315);
    const start = 32;
    const step = 73;
    for (const [row, level] of block.levels.entries()) {
      const y = 42 + row * 60;
      const spacing = 8 / level.count;
      for (let i = 0; i < level.count; i += 1) {
        const x = start + step * i * spacing;
        duration(svg, x, y, level.duration);
        if (level.labels?.[i]) label(svg, x, y + 17, level.labels[i], {"font-size": 12});
        if (row === block.levels.length - 1 && i % 2) {
          line(svg, x, y + 23, x, y + 40, accent);
          line(svg, x - step - 4, y + 40, x, y + 40, accent);
        }
      }
    }
    label(svg, 304, 294, "هر تقسیم به دو پارهٔ قوی‌تر و ضعیف‌تر");
    return figure;
  }

  const kinds = {
    "clef-guide": clefGuide, "clef-origin": clefOrigin, "clef-map": clefMap,
    "flag-comparison": flagComparison, "duration-tree": durationTree
  };

  window.renderLateDiagram = (block) => Object.hasOwn(kinds, block.kind) ? kinds[block.kind](block) : null;
})();
