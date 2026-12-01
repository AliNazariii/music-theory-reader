(function () {
  "use strict";

  const namespace = "http://www.w3.org/2000/svg";
  const ink = "currentColor";
  const paper = "var(--paper, #fffefa)";
  const muted = "var(--muted, #57564d)";
  const gridColor = "var(--line, #d8d3c3)";
  const accent = "var(--accent, #833c26)";
  const tint = "var(--accent-pale, #f3e5dc)";

  function numeric(value, fallback) {
    return Number.isFinite(Number(value)) && value != null ? Number(value) : fallback;
  }

  function cap(value, lower, upper) {
    return Math.max(lower, Math.min(upper, value));
  }

  function svgNode(parent, name, attributes, value) {
    const node = document.createElementNS(namespace, name);
    for (const [key, attribute] of Object.entries(attributes)) node.setAttribute(key, attribute);
    if (value != null) node.textContent = value;
    if (parent) parent.append(node);
    return node;
  }

  function line(svg, x1, y1, x2, y2, color = ink, width = 1) {
    return svgNode(svg, "line", {x1, y1, x2, y2, stroke: color, "stroke-width": width});
  }

  function rect(svg, x, y, width, height, attributes = {}) {
    return svgNode(svg, "rect", {x, y, width, height, ...attributes});
  }

  function label(svg, x, y, text, attributes = {}) {
    svgNode(svg, "text", {
      x, y, fill: muted, class: "music-label", "font-size": 13,
      "text-anchor": "middle", ...attributes
    }, text);
  }

  function illustration(block, fallback, width, height, wide = false) {
    const alt = block.label || fallback;
    const figure = document.createElement("figure");
    figure.className = "music-example music-diagram";
    const viewport = document.createElement("div");
    viewport.className = "music-viewport";
    if (wide) {
      viewport.tabIndex = 0;
      viewport.setAttribute("aria-label", alt);
    }
    const preferred = wide ? width + "px" : "min(100%, " + width + "px)";
    const svg = svgNode(viewport, "svg", {
      role: "img", "aria-label": alt, viewBox: "0 0 " + width + " " + height,
      style: "--music-width:" + preferred
    });
    figure.append(viewport);
    if (block.label && block.showLabel) {
      const caption = document.createElement("figcaption");
      caption.dir = "auto";
      caption.textContent = block.label;
      figure.append(caption);
    }
    return {figure, svg};
  }

  function waveform(block) {
    const series = (block.series || []).slice(0, 10);
    if (!series.length) return null;
    const overlay = block.overlay === true;
    const width = 580;
    const height = (overlay ? 1 : series.length) * 103 + 10;
    const {figure, svg} = illustration(block, "نمودار موج", width, height);
    const left = 26;
    const right = width - 23;
    const rowHeight = 103;
    const points = 256;

    for (let index = 0; index < series.length; index += 1) {
      const wave = series[index];
      const top = 12 + (overlay ? 0 : index * rowHeight);
      const middle = top + 42;
      const amplitude = cap(numeric(wave.amplitude, 0.8), -1.25, 1.25);
      const phase = numeric(wave.phase, 0);
      const offset = cap(numeric(wave.offset, 0), -1.25, 1.25);
      const cycles = cap(numeric(wave.cycles, 2), 0, 50);
      const color = overlay && index % 2 ? ink : accent;
      const samples = Array.isArray(wave.samples) ? wave.samples : [];

      if (!overlay || index === 0) {
        if (block.grid) {
          for (let step = 0; step <= 10; step += 1) {
            const x = left + step * (right - left) / 10;
            line(svg, x, top + 7, x, top + 78, gridColor);
          }
          for (const distance of [-30, -15, 15, 30]) {
            line(svg, left, middle + distance, right, middle + distance, gridColor);
          }
        }
        line(svg, left, middle, right, middle, muted, 0.9);
      }
      const coordinates = [];
      for (let i = 0; i <= points; i += 1) {
        const t = i / points;
        const sample = t * Math.max(0, samples.length - 1);
        const from = numeric(samples[Math.floor(sample)], 0);
        const to = numeric(samples[Math.ceil(sample)], from);
        const value = samples.length ? cap(from + (to - from) * (sample % 1), -1.25, 1.25)
          : Math.sin(t * cycles * 2 * Math.PI + phase);
        const x = left + t * (right - left);
        const y = cap(middle - 28 * (offset + amplitude * value), top + 2, top + 79);
        coordinates.push(x.toFixed(1) + "," + y.toFixed(1));
      }
      svgNode(svg, "polyline", {
        points: coordinates.join(" "), fill: "none", stroke: color,
        "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round",
        ...(overlay && index % 2 ? {"stroke-dasharray": "5 3"} : {})
      });
      if (wave.label) {
        const x = overlay ? left + 7 + (right - left - 20) * index / series.length : left;
        label(svg, x, top + 84, wave.label, {"text-anchor": "start"});
      }
    }
    return figure;
  }

  function piano(block) {
    const notes = ["C", "D", "E", "F", "G", "A", "B"];
    const first = Math.max(0, notes.indexOf(String(block.start || "C").charAt(0).toUpperCase()));
    const count = Math.round(cap(numeric(block.keys, 8), 2, 28));
    const keyWidth = 31;
    const left = 15;
    const top = 12;
    const keyHeight = 98;
    const width = left * 2 + count * keyWidth;
    const {figure, svg} = illustration(block, "کلاویه‌های پیانو", width, 126, count > 12);
    const highlighted = new Set(block.highlight || []);
    const blackHighlighted = new Set(block.blackHighlight || []);

    for (let i = 0; i < count; i += 1) {
      const x = left + i * keyWidth;
      const active = highlighted.has(i);
      rect(svg, x, top, keyWidth, keyHeight, {
        fill: active ? tint : paper, stroke: ink, rx: 1.8, "stroke-width": 1
      });
      if (block.labels?.[i]) {
        label(svg, x + keyWidth / 2, top + 83, block.labels[i], {fill: active ? accent : muted});
      }
    }
    for (let i = 0; i < count - 1; i += 1) {
      const pitch = notes[(first + i) % notes.length];
      if (pitch === "E" || pitch === "B") continue;
      const boundary = left + (i + 1) * keyWidth;
      rect(svg, boundary - 8.5, top, 17, keyHeight * 0.59, {
        fill: blackHighlighted.has(i) ? accent : ink, stroke: ink, rx: 1
      });
    }
    return figure;
  }

  function metronome(block) {
    const {figure, svg} = illustration(block, "مترونوم مکانیکی", 292, 245);
    svgNode(svg, "path", {
      d: "M73 211L114 32Q117 22 128 22H164Q175 22 178 32L219 211Z",
      fill: tint, stroke: ink, "stroke-width": 2.2, "stroke-linejoin": "round"
    });
    svgNode(svg, "path", {
      d: "M99 199L127 41H164L193 199Z",
      fill: paper, stroke: muted, "stroke-width": 1.4
    });
    rect(svg, 66, 208, 160, 13, {fill: ink, rx: 2});
    const bpm = Number.isFinite(block.bpm) ? block.bpm : null;
    const tempos = [48, 60, 72, 88, 104, 126, 152, 184, 208];
    const nearest = tempos.reduce((best, tempo) => Math.abs(tempo - bpm) < Math.abs(best - bpm) ? tempo : best);
    line(svg, 146, 56, 146, 184, muted, 0.8);
    tempos.forEach((tempo, index) => {
      const y = 58 + index * 14.5;
      const highlight = bpm !== null && tempo === nearest;
      line(svg, 137, y, 146, y, highlight ? accent : muted, highlight ? 2 : 0.8);
      label(svg, 133, y + 2.5, tempo, {
        "text-anchor": "end", "font-size": 8, fill: highlight ? accent : muted
      });
    });
    line(svg, 146, 189, 169, 43, ink, 2);
    svgNode(svg, "circle", {cx: 146, cy: 189, r: 3, fill: ink});
    const weightY = bpm === null ? 108 : 61 + tempos.indexOf(nearest) * 13;
    const weightX = 146 + (189 - weightY) * 23 / 146;
    rect(svg, weightX - 6, weightY - 7, 12, 14, {
      fill: accent, stroke: ink, rx: 1, transform: "rotate(9 " + weightX + " " + weightY + ")"
    });
    return figure;
  }

  function staffLayout(block) {
    const systems = Array.isArray(block.systems) && block.systems.length
      ? block.systems.slice(0, 8)
      : [{staves: block.staves, lines: block.lines, brace: block.brace}];
    const height = 18 + systems.reduce((sum, system) =>
      sum + 61 * Math.round(cap(numeric(system.staves, 1), 1, 8)) + 12, 0);
    const {figure, svg} = illustration(block, "چیدمان خط‌های حامل", 580, height);
    const first = 45;
    const end = 560;
    let y = 22;
    for (const system of systems) {
      const count = Math.round(cap(numeric(system.staves, 1), 1, 8));
      const lastLines = Array.isArray(system.lines) ? system.lines[count - 1] : system.lines;
      const bottom = y + 61 * (count - 1) + 7 * (Math.round(cap(numeric(lastLines, 5), 1, 8)) - 1);
      if (count > 1) {
        line(svg, first, y, first, bottom, ink, 1.2);
        if (system.brace) {
          const half = (y + bottom) / 2;
          svgNode(svg, "path", {
            d: `M41,${y} Q33,${y + 2} 35,${half - 9} Q34,${half - 3} 29,${half} Q34,${half + 3} 35,${half + 9} Q33,${bottom - 2} 41,${bottom}`,
            fill: "none", stroke: ink, "stroke-width": 1.6, "stroke-linecap": "round"
          });
        }
      }
      for (let index = 0; index < count; index += 1) {
        const top = y + index * 61;
        const lineCount = Array.isArray(system.lines) ? system.lines[index] : system.lines;
        const lines = Math.round(cap(numeric(lineCount, 5), 1, 8));
        for (let at = 0; at < lines; at += 1) {
          line(svg, first, top + at * 7, end, top + at * 7, ink, 0.9);
        }
        if (system.labels?.[index]) {
          label(svg, first, top - 7, system.labels[index], {"text-anchor": "start", "font-size": 10});
        }
        for (const fraction of system.barlines || []) {
          const x = first + cap(numeric(fraction, 0), 0, 1) * (end - first);
          line(svg, x, top, x, top + 7 * (lines - 1), ink, 1);
        }
      }
      y += count * 61 + 12;
    }
    return figure;
  }

  function pitchSequence(block) {
    const syllables = ["دو", "ر", "می", "فا", "سل", "لا", "سی"];
    const octaves = Math.round(cap(numeric(block.octaves, 3), 1, 5));
    const step = 30;
    const width = (octaves * 7 + 1) * step + 30;
    const {figure, svg} = illustration(block, "توالی نام نت‌ها و اکتاوها", width, 146, true);
    const first = 23;
    const right = width - 20;
    line(svg, first, 44, right, 44, muted);
    svgNode(svg, "path", {d: `M${right - 8} 39L${right} 44L${right - 8} 49`, fill: "none", stroke: muted});
    for (let index = 0; index <= octaves * 7; index++) {
      const x = first + step * index;
      const isRoot = index % 7 === 0;
      line(svg, x, 40, x, 50, isRoot ? accent : muted, isRoot ? 2 : 1);
      label(svg, x, 69, syllables[index % 7], {fill: isRoot ? accent : muted});
    }
    for (let index = 0; index < octaves; index++) {
      const x1 = first + index * step * 7;
      const x2 = x1 + step * 7;
      svgNode(svg, "path", {d: `M${x1} 79V92H${x2}V79`, fill: "none", stroke: gridColor, "stroke-width": 1.5});
      label(svg, (x1 + x2) / 2, 116, "یک اکتاو");
    }
    return figure;
  }

  function ledgerComparison(block) {
    const configurations = [
      {label: "فاصله‌گذاری درست", columns: [[6, 7], [6], [-1, -2, -3], [-1, -2]]},
      {label: "فاصله‌گذاری نادرست", columns: [[5.6, 6.5, 6.9], [6.8, 7.2], [-1.0, -1.55, -2.7], [-0.4, -1.55, -1.95, -2.8]]}
    ];
    const {figure, svg} = illustration(block, "مقایسهٔ فاصله‌گذاری خط‌های تکمیلی", 580, 156);
    for (const [index, group] of configurations.entries()) {
      const x = 24 + index * 282;
      const top = 49;
      const distance = 10;
      for (let staffLine = 0; staffLine < 5; staffLine++) {
        const y = top + staffLine * distance;
        line(svg, x, y, x + 234, y, ink, 0.9);
      }
      for (const [column, ledgerLines] of group.columns.entries()) {
        for (const staffLine of ledgerLines) {
          const y = top + staffLine * distance;
          const at = x + 47 + column * 50;
          line(svg, at - 11, y, at + 11, y, index ? muted : accent, 1.4);
        }
      }
      label(svg, x + 117, 131, group.label);
    }
    return figure;
  }

  function staffExplanation(block) {
    const {figure, svg} = illustration(block, "شمارهٔ خطوط و فضاهای حامل", 600, 153);
    const linesLeft = 131;
    const linesRight = 471;
    const top = 49;
    const step = 14;
    const numerals = ["۱", "۲", "۳", "۴", "۵"];
    label(svg, 45, 78, "خط‌ها");
    label(svg, 552, 78, "میان خط‌ها");
    for (let i = 0; i < 5; i++) {
      const y = top + step * i;
      line(svg, linesLeft, y, linesRight, y, ink, 1.05);
      label(svg, 98, y + 4, numerals[4 - i]);
      line(svg, 111, y, linesLeft - 5, y, accent);
      if (i < 4) {
        label(svg, 505, y + step / 2 + 4, numerals[3 - i]);
        line(svg, linesRight + 5, y + step / 2, 490, y + step / 2, accent);
      }
    }
    line(svg, 189, top - 6, 217, top - 19, accent);
    label(svg, 261, top - 22, "بالای حامل");
    line(svg, 385, top + 4.5 * step, 361, 136, accent);
    label(svg, 316, 140, "پایین حامل");
    return figure;
  }

  function historicalValues(block) {
    const names = ["Maxima", "Longa", "Breve", "Semibreve", "Minima", "Semi-minima", "Fusa"];
    const {figure, svg} = illustration(block, "شکل‌های قدیمی نت", 657, 133, true);
    names.forEach((name, i) => {
      const x = 54 + 91 * i;
      const y = 52;
      label(svg, x, 21, name, {"font-family": "Georgia, serif", "font-style": "italic"});
      if (i < 3) {
        const half = [18, 14, 9][i];
        rect(svg, x - half, y - 5, 2 * half, 10, {fill: paper, stroke: ink, "stroke-width": 1.7});
        line(svg, x + half, y - (i ? 10 : 5), x + half, y + (i === 0 ? 23 : 10), ink, 1.7);
        if (i) line(svg, x - half, y - 10, x - half, y + 10, ink, 1.7);
      } else {
        svgNode(svg, "polygon", {points: `${x},${y - 6} ${x + 7},${y} ${x},${y + 6} ${x - 7},${y}`,
          fill: i < 5 ? paper : ink, stroke: ink, "stroke-width": 1.7});
        if (i >= 4) line(svg, x - 6, y + 1, x - 6, y + 27, ink, 1.7);
        for (let flag = 0; flag < i - 4; flag++) {
          const fy = y + 26 - flag * 5;
          line(svg, x - 6, fy, x + 2, fy - 5, ink, 2.1);
        }
      }
    });
    return figure;
  }

  function schematic(block) {
    const width = cap(numeric(block.width, 620), 120, 1250);
    const height = cap(numeric(block.height, 160), 32, 800);
    const {figure, svg} = illustration(block, "نمودار آموزشی", width, height, block.wide === true);
    function arrow(from, to, color) {
      const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
      const size = 7;
      const sides = [-0.55, 0.55].map((offset) => [
        to[0] - size * Math.cos(angle + offset), to[1] - size * Math.sin(angle + offset),
      ]);
      svgNode(svg, "polygon", {points: [to, ...sides].map((point) => point.join(",")).join(" "), fill: color});
    }
    for (const feature of block.elements || []) {
      const color = feature.accent ? accent : (feature.muted ? muted : ink);
      const thickness = cap(numeric(feature.thickness, 1.3), 0.5, 6);
      const dashed = feature.dashed ? {"stroke-dasharray": "4 4"} : {};
      switch (feature.type) {
        case "line": {
          const {x1, y1, x2, y2} = feature;
          svgNode(svg, "line", {x1, y1, x2, y2, stroke: color, "stroke-width": thickness, ...dashed});
          if (feature.arrow) arrow([x1, y1], [x2, y2], color);
          if (feature.arrow === "both") arrow([x2, y2], [x1, y1], color);
          break;
        }
        case "curve": {
          const {from, control, to} = feature;
          if (!Array.isArray(from) || !Array.isArray(control) || !Array.isArray(to)) break;
          const through = feature.control2;
          const middle = Array.isArray(through) ? `C${control.join(" ")} ${through.join(" ")}` : "Q" + control.join(" ");
          svgNode(svg, "path", {d: `M${from.join(" ")}${middle} ${to.join(" ")}`,
            fill: "none", stroke: color, "stroke-width": thickness, ...dashed});
          if (feature.arrow) arrow(through || control, to, color);
          if (feature.arrow === "both") arrow(control, from, color);
          break;
        }
        case "text":
          label(svg, feature.x, feature.y, feature.text, {
            "text-anchor": feature.anchor || "middle", "font-size": cap(numeric(feature.size, 13), 8, 40), fill: color,
          });
          break;
        case "dot":
        case "circle":
          svgNode(svg, "circle", {cx: feature.x, cy: feature.y, r: cap(numeric(feature.r, 3), 1, 80),
            fill: feature.type === "dot" ? color : "none", stroke: color, "stroke-width": thickness});
          break;
        case "rect":
          rect(svg, feature.x, feature.y, feature.width, feature.height, {fill: "none", stroke: color, "stroke-width": thickness});
          break;
        case "clef":
          window.drawClefGlyph(svg, feature.family, feature.x, feature.y, feature.spacing);
          break;
      }
    }
    return figure;
  }

  function scoreChart(block) {
    const wrapper = document.createElement("div");
    wrapper.className = "score-chart";
    if (block.label) wrapper.setAttribute("aria-label", block.label);
    const table = document.createElement("table");
    wrapper.append(table);
    const caption = table.createCaption();
    caption.textContent = block.label || "مقایسهٔ نمونه‌های نت‌نویسی";
    if (block.headers?.length) {
      const row = table.createTHead().insertRow();
      for (const value of block.headers) {
        const head = document.createElement("th");
        head.scope = "col";
        head.textContent = value;
        row.append(head);
      }
    }
    const body = table.createTBody();
    for (const values of block.rows || []) {
      const row = body.insertRow();
      for (const value of values) {
        const cell = row.insertCell();
        if (value?.type === "score") {
          const figure = window.renderMusicExample(value);
          if (figure) cell.append(figure);
        } else {
          cell.textContent = value?.text || value || "";
        }
      }
    }
    return wrapper;
  }

  const constructions = {
    wave: waveform, piano, metronome, "staff-layout": staffLayout,
    "pitch-sequence": pitchSequence, "ledger-comparison": ledgerComparison,
    "staff-explanation": staffExplanation, "historical-values": historicalValues,
    schematic, "score-chart": scoreChart,
  };
  window.renderMusicDiagram = (block) => Object.hasOwn(constructions, block.kind)
    ? constructions[block.kind](block)
    : window.renderLateDiagram?.(block) || null;
})();
