(() => {
  "use strict";

  const ns = "http://www.w3.org/2000/svg";
  const lineStep = 10;
  const smuflStaffSpace = 250;
  // Bravura 1.392 clef outlines, © 2021 Steinberg Media Technologies GmbH.
  // Distributed under fonts/Bravura-OFL.txt.
  const clefGlyphs = {
    treble: {
      symbol: "g-clef", referenceStep: 32, ascent: 1098, // U+E050, G4
      outline: `
        M376 415 C374 427 376 428 382 434 C490 535 572 662 572 815 C572 902 548 988 507 1048
        C492 1070 466 1098 455 1098 C441 1098 410 1072 390 1050 C316 968 292 843 292 739
        C292 681 299 616 306 575 C308 563 309 561 297 551 C153 432 0 289 0 87
        C0 -87 119 -252 364 -252 C387 -252 413 -250 433 -246 C444 -244 446 -243 448 -255
        C460 -322 475 -409 475 -456 C475 -604 375 -622 316 -622 C262 -622 236 -606 236 -593
        C236 -586 245 -583 268 -576 C299 -567 335 -540 335 -482 C335 -427 300 -380 239 -380
        C172 -380 132 -433 132 -495 C132 -560 171 -658 322 -658 C389 -658 519 -628 519 -458
        C519 -401 501 -306 490 -244 C488 -232 489 -233 503 -227 C604 -187 671 -102 671 11
        C671 139 577 252 430 252 C404 252 404 252 401 270 Z
        M470 943 C503 943 530 916 530 861 C530 750 435 660 356 591 C349 585 345 586 343 599
        C339 625 337 659 337 691 C337 847 409 943 470 943 Z
        M361 262 C364 243 364 244 346 238 C258 208 201 129 201 44 C201 -46 248 -110 316 -133
        C324 -136 336 -139 343 -139 C351 -139 355 -134 355 -128 C355 -121 347 -118 340 -115
        C298 -97 268 -54 268 -8 C268 49 307 92 368 109 C384 113 386 112 388 101 L438 -197
        C440 -208 439 -208 424 -211 C408 -214 388 -216 368 -216 C193 -216 80 -119 80 20
        C80 79 90 158 173 252 C233 319 279 356 326 394 C336 402 338 401 340 390 Z
        M430 103 C428 115 429 118 441 117 C522 110 589 42 589 -46 C589 -109 551 -160 495 -188
        C483 -194 481 -194 479 -182 Z`
    },
    bass: {
      symbol: "f-clef", referenceStep: 24, ascent: 262, // U+E062, F3
      outline: `
        M252 262 C78 262 0 135 0 39 C0 -41 42 -110 123 -110 C186 -110 229 -66 229 -4
        C229 60 182 100 133 100 C106 100 96 93 83 93 C70 93 67 101 67 111 C67 151 127 224 229 224
        C335 224 381 120 381 -37 C381 -316 243 -472 10 -605 C1 -610 -5 -615 -5 -623
        C-5 -629 -1 -635 8 -635 C13 -635 19 -633 25 -630 C271 -510 531 -332 531 -28
        C531 146 425 262 252 262 Z
        M629 180 C598 180 574 156 574 125 C574 94 598 70 629 70 C660 70 684 94 684 125
        C684 156 660 180 629 180 Z
        M630 -71 C599 -71 576 -94 576 -125 C576 -156 599 -179 630 -179 C661 -179 684 -156 684 -125
        C684 -94 661 -71 630 -71 Z`
    },
    alto: {
      symbol: "c-clef", referenceStep: 28, ascent: 506, // U+E05C, C4
      outline: `
        M230 482 C230 496 223 503 209 503 L208 503 C194 503 187 496 187 482
        L187 -482 C187 -496 194 -503 208 -503 L209 -503 C223 -503 230 -496 230 -482 L230 -44
        C230 -36 235 -37 239 -38 C265 -45 307 -71 328 -184 C331 -200 337 -209 347 -209
        C358 -209 363 -199 368 -182 C381 -138 404 -89 475 -89 C540 -89 558 -153 558 -284
        C558 -415 535 -474 452 -474 C438 -474 367 -468 367 -447 C367 -442 383 -436 394 -432
        C414 -425 434 -405 434 -367 C434 -323 405 -298 366 -298 C323 -298 289 -327 289 -380
        C289 -443 344 -506 463 -506 C627 -506 699 -391 699 -287 C699 -149 623 -53 490 -53
        C461 -53 442 -58 429 -62 C419 -65 409 -67 400 -61 C386 -52 364 -20 364 0
        C364 20 386 52 400 61 C409 67 419 65 429 62 C442 58 461 53 490 53 C623 53 699 149 699 287
        C699 391 627 506 463 506 C344 506 289 443 289 380 C289 327 323 298 366 298
        C405 298 434 323 434 367 C434 405 414 425 394 432 C383 436 367 442 367 447
        C367 468 438 474 452 474 C535 474 558 415 558 284 C558 153 540 89 475 89
        C404 89 381 138 368 182 C363 199 358 209 347 209 C337 209 331 200 328 184
        C307 71 265 45 239 38 C235 37 230 36 230 44 Z
        M21 503 C7 503 0 496 0 482 L0 -482 C0 -496 7 -503 21 -503 L107 -503
        C121 -503 128 -496 128 -482 L128 482 C128 496 121 503 107 503 Z`
    }
  };
  const bottomStep = { treble: 30, bass: 18, "bass-baritone": 20, alto: 24, tenor: 22, mezzo: 26, soprano: 28, none: 30 };
  const pitchName = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };
  const fifths = {
    Cb: -7, Gb: -6, Db: -5, Ab: -4, Eb: -3, Bb: -2, F: -1,
    C: 0, G: 1, D: 2, A: 3, E: 4, B: 5, "F#": 6, "C#": 7,
    Abm: -7, Ebm: -6, Bbm: -5, Fm: -4, Cm: -3, Gm: -2, Dm: -1,
    Am: 0, Em: 1, Bm: 2, "F#m": 3, "C#m": 4, "G#m": 5, "D#m": 6, "A#m": 7
  };
  const sharpPositions = {
    treble: [8, 5, 9, 6, 3, 7, 4],
    bass: [6, 3, 7, 4, 1, 5, 2],
    alto: [7, 4, 8, 5, 2, 6, 3],
    tenor: [9, 6, 3, 7, 4, 8, 5]
  };
  const flatPositions = {
    treble: [4, 7, 3, 6, 2, 5, 1],
    bass: [2, 5, 1, 4, 0, 3, -1],
    alto: [3, 6, 2, 5, 1, 4, 0],
    tenor: [5, 8, 4, 7, 3, 6, 2]
  };

  function svgNode(parent, name, attributes = {}, content) {
    const node = document.createElementNS(ns, name);
    for (const [attribute, value] of Object.entries(attributes)) {
      if (value != null) node.setAttribute(attribute, value);
    }
    if (content != null) node.textContent = content;
    if (parent) parent.append(node);
    return node;
  }

  function segment(parent, x1, y1, x2, y2, width = 1) {
    svgNode(parent, "line", { x1, y1, x2, y2, "stroke-width": width, stroke: "currentColor" });
  }

  function curve(parent, d, options = {}) {
    svgNode(parent, "path", { d, ...options });
  }

  function stroke(parent, d, width = 1.8) {
    curve(parent, d, {
      fill: "none", stroke: "currentColor", "stroke-width": width,
      "stroke-linejoin": "round", "stroke-linecap": "round"
    });
  }


  function wave(parent, x1, y1, x2, y2, period = 7, amplitude = 2) {
    const length = Math.hypot(x2 - x1, y2 - y1);
    if (length < 1) return;
    const count = Math.max(2, Math.ceil(length / period) * 2);
    const ux = (x2 - x1) / length;
    const uy = (y2 - y1) / length;
    let path = `M${x1} ${y1}`;
    for (let index = 0; index < count; index++) {
      const center = (index + 0.5) / count * length;
      const end = (index + 1) / count * length;
      const side = index % 2 ? amplitude : -amplitude;
      path += `Q${x1 + ux * center - uy * side} ${y1 + uy * center + ux * side} ${x1 + ux * end} ${y1 + uy * end}`;
    }
    stroke(parent, path, 1.45);
  }

  function circle(parent, x, y, radius) {
    svgNode(parent, "circle", { cx: x, cy: y, r: radius, fill: "currentColor" });
  }

  function svgText(parent, x, y, value, options = {}) {
    svgNode(parent, "text", { x, y, fill: "currentColor", "text-anchor": "middle", ...options }, value);
  }

  function finite(value, fallback) {
    return typeof value === "number" && Number.isFinite(value) ? value : fallback;
  }

  function keyCount(key) {
    return Math.max(-7, Math.min(7, Number.isInteger(key) ? key : fifths[key] || 0));
  }

  function numericTime(time) {
    if (Array.isArray(time) && time.length === 2 && Number(time[0]) > 0 && Number(time[1]) > 0) return time;
    if (typeof time === "string" && /^\d+\/\d+$/.test(time)) return time.split("/").map(Number);
    return ["common", "cut"].includes(time) ? time : null;
  }

  function clefFamily(value) {
    const name = value.split(":")[0];
    if (name === "none" || name === "treble" || name === "bass") return name;
    if (name === "bass-baritone") return "bass";
    return "alto";
  }

  function clefName(value, line) {
    if (typeof value !== "string") return "treble";
    const name = Object.hasOwn(bottomStep, value) ? value : ({ G: "treble", F: "bass", C: "alto" }[value] || "treble");
    const staffLine = Number(line);
    if (Number.isInteger(staffLine) && staffLine >= 1 && staffLine <= 5 && name !== "none") {
      return `${clefFamily(name)}:${staffLine}`;
    }
    return name;
  }

  function clefBottom(value) {
    const [family, line] = value.split(":");
    if (!line) return bottomStep[value];
    return clefGlyphs[family].referenceStep - (Number(line) - 1) * 2;
  }

  function clefOffset(value) {
    return (clefGlyphs[clefFamily(value)].referenceStep - clefBottom(value)) * lineStep / 2;
  }

  function drawClefGlyph(parent, family, x, y, staffSpace = lineStep) {
    const { outline, symbol } = clefGlyphs[family];
    const scale = staffSpace / smuflStaffSpace;
    return svgNode(parent, "path", {
      d: outline, transform: `translate(${x} ${y}) scale(${scale} ${-scale})`,
      fill: "currentColor", "data-symbol": symbol
    });
  }

  function parsePitch(token, clef) {
    if (typeof token !== "string") return null;
    const pitch = /^([A-G])([#bxn]{0,2})(-?\d)$/i.exec(token.replaceAll("♯", "#").replaceAll("♭", "b"));
    if (!pitch) return null;
    const step = Number(pitch[3]) * 7 + pitchName[pitch[1].toUpperCase()] - clefBottom(clef);
    if (step < -20 || step > 28) return null;
    const marked = pitch[2].toLowerCase();
    return { step, accidental: marked === "x" ? "##" : marked };
  }

  function accidental(parent, x, y, type, scale = 1) {
    const g = svgNode(parent, "g", { transform: `translate(${x} ${y}) scale(${scale})` });
    if (type === "#") {
      stroke(g, "M-2-9V8M3-11V6", 1.3);
      stroke(g, "M-5-3L5-6M-5 3L5 0", 2.4);
    } else if (type === "b" || type === "bb" || type === "marked-flat") {
      const flat = "M-2-13V6C3 4 7 0 4-3C2-5-1-2-2 0M-2 5C4 1 4-2 2-2C0-2-1 0-2 1";
      stroke(g, flat, 1.35);
      if (type === "bb") {
        const duplicate = svgNode(g, "g", { transform: "translate(-6 0)" });
        stroke(duplicate, flat, 1.35);
      }
      if (type === "marked-flat") stroke(g, "M-5-9L2-12", 1.35);
    } else if (type === "n" || type === "natural") {
      stroke(g, "M-3-10V5L3 2V-4L-3-1M3 2V9", 1.55);
    } else if (type === "##") {
      stroke(g, "M-4-4L4 4M4-4L-4 4", 1.9);
      for (const dx of [-4, 4]) for (const dy of [-4, 4]) {
        svgNode(g, "rect", { x: dx - 1.3, y: dy - 1.3, width: 2.6, height: 2.6, fill: "currentColor" });
      }
    } else if (type === "koron") {
      stroke(g, "M-2 9V-12Q0-8 6-6Q3-2-2-1", 1.45);
    } else if (type === "sori") {
      svgText(g, 0, 4, "𝄲", { "font-size": 16 });
    } else {
      g.remove();
    }
  }

  function keySignature(parent, x, bottom, attrs) {
    const { key, keySigns, keySpacing, activeClef } = attrs;
    const count = keyCount(key);
    const family = clefFamily(activeClef);
    const positionFor = (type, index) => {
      const choices = type === "b" ? flatPositions : sharpPositions;
      const keyClef = choices[activeClef] ? activeClef : choices[family] ? family : "treble";
      let position = choices[keyClef][index % 7] + bottomStep[keyClef] - clefBottom(activeClef);
      if (position < -1) position += 7;
      if (position > 9) position -= 7;
      return position;
    };
    if (keySigns.length) {
      keySigns.forEach((sign, index) => {
        const mark = typeof sign === "string" ? sign : sign.type ?? sign.accidental;
        const note = typeof sign === "object" && sign.pitch ? parsePitch(sign.pitch, activeClef) : null;
        const step = finite(typeof sign === "object" ? sign.step : null, note?.step ?? positionFor(mark, index));
        accidental(parent, x + index * keySpacing + 5, bottom - step * 5, mark, 0.91);
      });
      return;
    }
    const mark = count > 0 ? "#" : "b";
    for (let i = 0; i < Math.abs(count); i++) {
      accidental(parent, x + i * keySpacing + 5, bottom - positionFor(mark, i) * 5, mark, 0.91);
    }
  }

  function timeSignature(parent, x, bottom, time) {
    if (Array.isArray(time)) {
      const style = { "font-size": 20, "font-weight": 750, "font-family": "Georgia, serif" };
      svgText(parent, x + 13, bottom - 22, time[0], style);
      svgText(parent, x + 13, bottom - 2, time[1], style);
    } else if (time) {
      svgText(parent, x + 12, bottom - 10, "C", { "font-size": 27, "font-family": "Georgia, serif" });
      if (time === "cut") segment(parent, x + 12, bottom - 34, x + 12, bottom - 6, 1.4);
    }
  }

  function keySignatureWidth(attrs) {
    const marks = attrs.keySigns.length || Math.abs(keyCount(attrs.key));
    return marks ? (marks - 1) * attrs.keySpacing + 19.5 : 0;
  }

  function prefixWidth(attrs) {
    return (attrs.clef && attrs.clef !== "none" ? 37 : 0) + keySignatureWidth(attrs) + (attrs.time ? 29 : 0);
  }

  function prefix(parent, x, bottom, attributes) {
    const { clef: signatureClef, time } = attributes;
    if (signatureClef && signatureClef !== "none") {
      drawClefGlyph(parent, clefFamily(signatureClef), x, bottom - clefOffset(signatureClef));
      x += 37;
    }
    const keySpace = keySignatureWidth(attributes);
    if (keySpace) {
      keySignature(parent, x, bottom, attributes);
      x += keySpace;
    }
    timeSignature(parent, x, bottom, time);
  }

  function durationFor(event) {
    const value = Number(event.duration ?? 4);
    return [1, 2, 4, 8, 16, 32, 64, 128].includes(value) ? value : 4;
  }

  function durationBeats(event) {
    const duration = durationFor(event);
    const dots = Math.max(0, Math.min(3, finite(event.dots, 0)));
    return finite(event.beats, 4 / duration * (2 - 0.5 ** dots));
  }

  function voicesFor(measure) {
    if (measure?.voices?.length) return measure.voices.filter(Array.isArray);
    return [Array.isArray(measure?.events) ? measure.events : []];
  }

  function timedVoice(voice) {
    let tick = 0;
    const events = [];
    const grace = [];
    for (const event of voice) {
      if (!event || typeof event !== "object") continue;
      const at = finite(event.beat, tick);
      if (event.grace) {
        grace.push(event);
        continue;
      }
      grace.forEach((note, index) => events.push({
        at: at - 0.06 * Math.min(12, grace.length - index), event: note
      }));
      grace.length = 0;
      events.push({ at, event });
      tick = Math.max(tick, at + durationBeats(event));
    }
    grace.forEach((note, index) => events.push({ at: tick + index * 0.06, event: note }));
    return events;
  }

  function symbolsAtMeasure(staff, measure, currentClef, index, previousKey) {
    const requestedClef = measure?.clef ?? (index === 0 ? staff.clef ?? "treble" : null);
    const signatureClef = requestedClef ? clefName(requestedClef, measure?.clefLine ?? (index === 0 ? staff.clefLine : null)) : null;
    const activeClef = signatureClef || currentClef;
    const requestedKey = measure?.key ?? (index === 0 ? staff.key : null);
    const time = numericTime(measure?.time ?? (index === 0 ? staff.time : null));
    const keyOnly = measure?.keyOnly ?? (index === 0 ? staff.keyOnly : null);
    const signs = measure?.keySigns ?? (index === 0 ? staff.keySigns : null);
    return {
      clef: keyOnly ? null : signatureClef, activeClef, time,
      key: requestedKey,
      keySigns: Array.isArray(signs) ? signs.filter(Boolean) : Array.isArray(keyOnly) ? keyOnly.filter(Boolean) : [],
      keySpacing: Math.max(7, Math.min(100, finite(measure?.keySpacing ?? staff.keySpacing, 10.5))),
      effectiveKey: requestedKey ?? previousKey ?? 0
    };
  }

  function pitchGeometry(event, activeClef) {
    const parsed = (event.pitches || (event.pitch ? [event.pitch] : []))
      .filter((note) => typeof note === "string")
      .map((note) => parsePitch(note, activeClef))
      .filter(Boolean);
    if (Number.isInteger(event.step ?? event.staffPosition)) {
      parsed.push({ step: event.step ?? 4 + event.staffPosition, accidental: "" });
    }
    if (Array.isArray(event.staffPositions)) {
      for (const position of event.staffPositions) {
        if (Number.isInteger(position)) parsed.push({ step: 4 + position, accidental: "" });
      }
    }
    return parsed.sort((a, b) => a.step - b.step);
  }

  function eventAccidental(event, parsed, index) {
    if (event.accidental === false) return "";
    if (Array.isArray(event.accidental)) return event.accidental[index] || "";
    if (typeof event.accidental === "string") return index ? "" : event.accidental;
    return parsed.accidental;
  }

  function measuredEventWidth(event, activeClef) {
    const positions = pitchGeometry(event, activeClef);
    const accidentals = positions.map((pitch, index) => eventAccidental(event, pitch, index)).filter(Boolean);
    const left = 8 + (accidentals.length ? 14 + Math.min(3, accidentals.length - 1) * 8 : 0);
    const right = 10 + 5 * Math.max(0, Math.min(3, finite(event.dots, 0)));
    if (event.grace) return { left: left * 0.68, right: right * 0.72 };
    return { left: event.arpeggio ? Math.max(19, left) : left, right };
  }

  function cappedMeasure(rows, index, start) {
    let prefixSpace = 0;
    const slots = new Map();
    const measureRows = rows.map((row) => {
      const measure = row.staff.measures?.[index];
      const attrs = symbolsAtMeasure(row.staff, measure, row.clef, index, row.key);
      row.clef = attrs.activeClef;
      row.key = attrs.effectiveKey;
      prefixSpace = Math.max(prefixSpace, prefixWidth(attrs));
      const voices = voicesFor(measure).map(timedVoice);
      for (const voice of voices) for (const { at, event } of voice) {
        const units = Math.round(at * 10000) / 10000;
        const size = measuredEventWidth(event, attrs.activeClef);
        const prior = slots.get(units) || { left: 0, right: 0 };
        slots.set(units, { left: Math.max(prior.left, size.left), right: Math.max(prior.right, size.right) });
      }
      return { measure, attrs, voices };
    });
    const positions = new Map();
    let x = start + 7 + prefixSpace;
    let previousBeat = 0;
    let previousRight = 0;
    for (const [beat, size] of [...slots].sort((a, b) => a[0] - b[0])) {
      const durationSpace = Math.max(0, Math.min(2.5, beat - previousBeat)) * 8;
      x += size.left + previousRight + durationSpace;
      positions.set(beat, x);
      previousBeat = beat;
      previousRight = size.right;
    }
    const empty = measureRows.some((entry) => entry.measure && entry.measure.events?.length === 0);
    const minWidth = Math.max(empty ? 90 : 44, ...measureRows.map(({ measure }) => finite(measure?.minWidth, 0)));
    const boundary = Math.max(start + prefixSpace + minWidth, x + previousRight + 9);
    const separator = measureRows.some(({ measure }) => measure?.separator || measure?.suffix);
    const end = boundary + (separator ? 18 : 0);
    return { start, boundary, end, positions, rows: measureRows };
  }

  function noteHead(parent, x, y, duration, scale, style) {
    if (style === "x") {
      stroke(parent, `M${x - 4 * scale} ${y - 3.5 * scale}l${8 * scale} ${7 * scale}m0 ${-7 * scale}l${-8 * scale} ${7 * scale}`, 1.85 * scale);
      return;
    }
    if (style === "slash") {
      stroke(parent, `M${x - 3 * scale} ${y + 6 * scale}l${6 * scale} ${-12 * scale}`, 2 * scale);
      return;
    }
    const attrs = {
      cx: x, cy: y, rx: (duration === 1 ? 6.6 : 5.8) * scale, ry: 3.5 * scale,
      transform: `rotate(${duration === 1 ? 0 : -24} ${x} ${y})`
    };
    if (duration >= 4 || style === "filled") {
      svgNode(parent, "ellipse", { ...attrs, fill: "currentColor" });
    } else {
      const g = svgNode(parent, "g", { transform: `translate(${x} ${y}) scale(${scale}) rotate(${duration === 1 ? 0 : -24})` });
      const large = style === "round" ? 4.3 : duration === 1 ? 6.7 : 5.9;
      const small = style === "round" ? 2.75 : duration === 1 ? 3.4 : 3.9;
      curve(g, `M${-large} 0a${large} 3.8 0 1 0 ${large * 2} 0a${large} 3.8 0 1 0 ${-large * 2} 0Z M${-small} 0a${small} 2.05 0 1 1 ${small * 2} 0a${small} 2.05 0 1 1 ${-small * 2} 0Z`, { "fill-rule": "evenodd", fill: "currentColor" });
    }
  }

  function fermata(parent, x, y) {
    stroke(parent, `M${x - 8} ${y}q8 -12 16 0`, 1.45);
    circle(parent, x, y - 1, 1.7);
  }

  function rest(parent, x, bottom, duration, event) {
    const y = bottom - finite(event.restStep, 4) * 5;
    const scale = event.grace ? 0.72 : 1;
    const g = svgNode(parent, "g", { transform: `translate(${x} ${y}) scale(${scale})` });
    const alternate = duration === 4 && event.variant === "reverse-eighth";
    if (duration === 1 || duration === 2) {
      svgNode(g, "rect", { x: -5.7, y: duration === 1 ? -10 : -5, width: 11.4, height: 5, fill: "currentColor" });
    } else if (duration === 4 && !alternate) {
      curve(g, "M2-14l-6 8 7 7C-6-2-4 6 2 10C-2 6 0 3 5 5L-1-5Z", { fill: "currentColor" });
    } else {
      const shape = alternate ? svgNode(g, "g", { transform: "scale(-1 1)" }) : g;
      const hooks = Math.max(1, Math.log2(duration) - 2);
      stroke(shape, `M4 ${-4 - (hooks - 1) * 6}L-4 10`, 1.65);
      for (let i = 0; i < hooks; i++) {
        const top = -4 - 6 * i;
        circle(shape, -1, top - 1.5, 2.4);
        stroke(shape, `M-1 ${top}q2.5 2 4.6 -1.1`, 1.3);
      }
    }
    for (let dot = 0; dot < finite(event.dots, 0) && dot < 3; dot++) circle(g, 9 + dot * 5, -3, 1.6);
    if (event.articulation === "fermata") fermata(parent, x, bottom - 49);
  }

  function pitchedEvent(parent, event, x, bottom, activeClef, forcedStem) {
    const duration = durationFor(event);
    if (event.measureRepeat) {
      const middle = bottom - 20;
      const pair = event.measureRepeat === 2;
      for (const offset of pair ? [-3, 3] : [0]) {
        segment(parent, x - 12 + offset, middle + 8, x + 12 + offset, middle - 8, 2.4);
      }
      circle(parent, x - (pair ? 10 : 7), middle - 5, 1.65);
      circle(parent, x + (pair ? 10 : 7), middle + 5, 1.65);
      return null;
    }
    if (event.rest) {
      rest(parent, x, bottom, duration, event);
      return null;
    }
    if (event.spacer) return null;
    const pitches = pitchGeometry(event, activeClef);
    if (!pitches.length) return null;
    const scale = event.grace ? 0.68 : 1;
    const lower = pitches[0].step;
    const upper = pitches.at(-1).step;
    const direction = event.stem === "up" ? 1 : event.stem === "down" ? -1 :
      (forcedStem || ((lower + upper) / 2 >= 4 ? -1 : 1));
    const stemX = x + direction * 4.9 * scale;
    const ledgers = new Set();
    let previous = -99;
    let displaced = false;
    let accidentalOrder = 0;
    for (const [index, pitch] of pitches.entries()) {
      displaced = pitch.step - previous === 1 && !displaced;
      const noteX = displaced ? x + 7.9 * scale * direction : x;
      const y = bottom - pitch.step * 5;
      for (let position = -2; position >= pitch.step; position -= 2) ledgers.add(position);
      for (let position = 10; position <= pitch.step; position += 2) ledgers.add(position);
      const mark = eventAccidental(event, pitch, index);
      if (mark) {
        accidental(parent, x - 16 * scale - 8 * scale * Math.min(accidentalOrder, 3), y, mark, scale);
        accidentalOrder++;
      }
      noteHead(parent, noteX, y, duration, scale, event.head);
      for (let dot = 0; dot < finite(event.dots, 0) && dot < 3; dot++) {
        circle(parent, noteX + (10 + dot * 5) * scale, y - (pitch.step % 2 === 0 ? 4 : 0), 1.6 * scale);
      }
      previous = pitch.step;
    }
    for (const position of ledgers) {
      const y = bottom - 5 * position;
      segment(parent, x - 9 * scale, y, x + (previous - lower === 1 ? 13 : 9) * scale, y, 1);
    }
    const stemY = bottom - 5 * (direction > 0 ? lower : upper);
    const endY = bottom - 5 * (direction > 0 ? upper : lower) - direction * 31 * scale;
    const artY = direction > 0 ? bottom - lower * 5 + 10 : bottom - upper * 5 - 10;
    switch (event.articulation) {
      case "staccato": {
        const dots = Math.max(1, Math.min(3, finite(event.articulationCount, 1)));
        for (let i = 0; i < dots; i++) circle(parent, x + (i - (dots - 1) / 2) * 5, artY, 1.7);
        break;
      }
      case "accent":
        stroke(parent, `M${x - 5} ${artY - 3}l10 3 -10 3`, 1.4);
        break;
      case "tenuto":
        segment(parent, x - 4.5, artY, x + 4.5, artY, 1.6);
        break;
      case "fermata":
        fermata(parent, x, artY);
        break;
    }
    if (event.arpeggio) {
      wave(parent, x - 13 * scale, bottom - upper * 5 - 4, x - 13 * scale, bottom - lower * 5 + 5, 6, 3);
    }
    if (event.ornament === "trill" || event.ornament === "trill-line") {
      const y = Math.min(bottom - 55, bottom - upper * 5 - 13);
      svgText(parent, x, y + 4, "tr", { "font-size": 17, "font-family": "Georgia, serif", "font-style": "italic", "font-weight": 700 });
      if (event.ornament === "trill-line") wave(parent, x + 9, y, x + 35, y, 7, 2.5);
    }
    if (event.ornament === "turn") {
      const y = Math.min(bottom - 56, bottom - upper * 5 - 24);
      const g = svgNode(parent, "g", {transform: `translate(${x} ${y})`});
      stroke(g, "M-10-2C-9-7-3-7 0 0S8 7 10 2M-10-2C-10 4-4 7 0 0S8-7 10 2", 1.4);
      if (event.ornamentAccidental) accidental(parent, x, y + 13, event.ornamentAccidental, 0.62);
    }
    if (event.text && !(event.ornament === "turn" && event.text.startsWith("𝆗"))) {
      const labelPosition = {
        above: bottom - 60,
        below: bottom + 25,
        "head-above": bottom - upper * 5 - 9,
        "head-below": bottom - lower * 5 + 15,
        "head-right": bottom - upper * 5 + 4
      };
      const labelX = event.textPosition === "head-right" ? x + 17 : x;
      svgText(parent, labelX, labelPosition[event.textPosition] ?? labelPosition.below, event.text, {
        class: "music-label", "font-size": 11
      });
    }
    if (event.number) svgText(parent, x, bottom + (event.textPosition === "head-above" ? 15 : -49),
      event.number, { class: "music-label", "font-size": 10 });
    if (event.guide === "above" || event.guide === "below") {
      const fromAbove = event.guide === "above";
      const y = bottom - lower * 5;
      const start = bottom + (fromAbove ? -53 : 12);
      const end = y + (fromAbove ? -7 : 7);
      const arrow = fromAbove ? -1 : 1;
      segment(parent, x, start, x, end, 0.7);
      curve(parent, `M${x} ${end}l-1.7 ${arrow * 4}h3.4Z`, { fill: "currentColor" });
    }
    return {
      x, bottom, y: bottom - lower * 5, direction, duration, scale, stemX, stemY, endY,
      beamCount: finite(event.beamCount, Math.max(0, Math.log2(duration) - 2)),
      activeClef,
      disabledStem: duration === 1 || event.stem === "none",
      event
    };
  }

  function flag(parent, note) {
    for (let i = 0; i < note.beamCount; i++) {
      const offset = i * 7 * note.scale;
      const y = note.endY + offset * note.direction;
      const g = svgNode(parent, "g", { transform: `translate(${note.stemX} ${y}) scale(${note.scale} ${note.direction * note.scale})` });
      curve(g, "M0-1C1 5 6 6 10 12C13 17 12 22 8 25C10 20 10 16 7 13C3 9 0 8 0 4Z", { fill: "currentColor" });
    }
  }

  function singleStem(parent, note) {
    if (note.disabledStem) return;
    segment(parent, note.stemX, note.stemY, note.stemX, note.endY, 1.25 * note.scale);
    if (note.beamCount > 0) flag(parent, note);
    if (note.event.grace && note.event.slash !== false) {
      segment(parent, note.stemX - 5, note.endY + note.direction * 11, note.stemX + 6, note.endY + note.direction * 4, 1);
    }
  }

  function beam(parent, notes) {
    if (notes.length < 2) {
      for (const note of notes) singleStem(parent, note);
      return;
    }
    const direction = notes[0].direction;
    if (notes.some((note) => note.direction !== direction || note.disabledStem)) {
      notes.forEach((note) => singleStem(parent, note));
      return;
    }
    const first = notes[0];
    const last = notes.at(-1);
    const slope = Math.max(-0.22, Math.min(0.22, (last.endY - first.endY) / (last.stemX - first.stemX || 1)));
    const baseline = direction > 0
      ? Math.min(...notes.map((note) => note.endY - slope * (note.stemX - first.stemX)))
      : Math.max(...notes.map((note) => note.endY - slope * (note.stemX - first.stemX)));
    const heightAt = (x) => baseline + slope * (x - first.stemX);
    for (const note of notes) {
      segment(parent, note.stemX, note.stemY, note.stemX, heightAt(note.stemX), 1.2);
    }
    const maxBeams = Math.max(...notes.map((item) => item.beamCount));
    for (let level = 0; level < maxBeams; level++) {
      const offset = level * 6 * direction * first.scale;
      const width = 3.6 * first.scale * direction;
      const active = (note) => note.beamCount > level;
      for (let i = 0; i < notes.length; i++) {
        const current = notes[i];
        if (!active(current)) continue;
        const next = notes[i + 1];
        const previous = notes[i - 1];
        if (previous && active(previous) && (!next || !active(next))) continue;
        const x1 = current.stemX;
        const x2 = next && active(next) ? next.stemX : x1 + (next ? 1 : -1) * 8;
        const y1 = heightAt(x1) + offset;
        const y2 = heightAt(x2) + offset;
        curve(parent, `M${x1} ${y1}L${x2} ${y2}v${width}L${x1} ${y1 + width}Z`, { fill: "currentColor" });
      }
    }
  }

  function renderVoice(parent, voice, measure, row, bottom, voiceIndex, memory) {
    let beamGroup = [];
    const flush = () => {
      beam(parent, beamGroup);
      beamGroup = [];
    };
    for (const { at, event } of voice) {
      const x = measure.positions.get(Math.round(at * 10000) / 10000);
      const forced = row.voices.length > 1 || event.beam ? (voiceIndex === 1 ? -1 : 1) : 0;
      const note = pitchedEvent(parent, event, x, bottom, row.attrs.activeClef, forced);
      if (note?.beamCount > 0 && ["begin", "continue", "end", "start", "stop"].includes(event.beam)) {
        if (event.beam === "begin" || event.beam === "start") flush();
        beamGroup.push(note);
        if (event.beam === "end" || event.beam === "stop") flush();
      } else {
        flush();
        if (note) singleStem(parent, note);
      }
      if (!note) continue;
      if (event.tuplet) memory.tuplet = note;
      if (event.tupletEnd && memory.tuplet) {
        const first = memory.tuplet;
        const count = first.event.tuplet;
        const middle = (first.x + note.x) / 2;
        const above = first.direction > 0;
        const y = above ? Math.min(first.endY, note.endY) - 8 : Math.max(first.endY, note.endY) + 13;
        if (count === 2 && above) {
          stroke(parent, `M${first.x - 3} ${y - 4}Q${middle} ${y - 19} ${note.x + 3} ${y - 4}`, 1.15);
        }
        svgText(parent, middle, y, count, { class: "music-label", "font-size": 11 });
        memory.tuplet = null;
      }
      if (memory.glissando) {
        const prior = memory.glissando;
        const start = prior.x + 11;
        const end = note.x - 9;
        if (end > start) {
          const firstY = prior.y - 8;
          const lastY = note.y + 8;
          if (prior.event.glissando === "wave") {
            wave(parent, start, firstY, end, lastY, 5, 2.7);
          } else {
            stroke(parent, `M${start} ${firstY}Q${(start + end) / 2} ${lastY - 6} ${end} ${lastY}`, 1.4);
            if (prior.event.glissando === "label") {
              const px = (start + end) / 2;
              const py = (firstY + lastY) / 2 + 10;
              svgText(parent, px, py, "gliss.", {
                "font-size": 10, "font-style": "italic",
                transform: `rotate(${Math.atan2(lastY - firstY, end - start) * 180 / Math.PI} ${px} ${py})`
              });
            }
          }
        }
        memory.glissando = null;
      }
      if (event.glissando) memory.glissando = note;
      if (event.tieIntoChord) {
        (memory.chordTies ??= []).push(note);
      } else if (memory.chordTies?.length && !event.grace) {
        for (const prior of memory.chordTies) {
          const target = prior.event.tieIntoChord === true ? prior.event.pitch : prior.event.tieIntoChord;
          if (!event.pitches?.includes(target)) continue;
          const destination = parsePitch(target, note.activeClef);
          if (!destination) continue;
          const dx = note.x - prior.x;
          const destY = note.bottom - destination.step * 5;
          if (dx > 7) stroke(parent, `M${prior.x + 3} ${prior.y + 3}q${dx / 2 - 3} 8 ${dx - 6} ${destY - prior.y}`, 0.9);
        }
        memory.chordTies = [];
      }
      for (const kind of ["slur", "tie"]) {
        const control = event[kind];
        const prior = memory[kind];
        if (prior && ["end", "stop", "both"].includes(control)) {
          const below = kind === "tie" || prior.event.slurPlacement === "below";
          const offset = below ? 5 : -3;
          const bend = kind === "tie" ? 9 : below ? 14 : -14;
          const distance = note.x - prior.x;
          if (distance > 8) stroke(parent,
            `M${prior.x + 4} ${prior.y + offset}q${distance / 2 - 4} ${bend} ${distance - 8} ${note.y - prior.y}`,
            kind === "tie" ? 1.35 : 1.15);
          memory[kind] = null;
        }
        if (["begin", "start", "both"].includes(control)) memory[kind] = note;
      }
    }
    flush();
  }

  function bar(parent, x, bottom, kind) {
    if (!kind || kind === "none") return;
    if (kind === "repeat-start" || kind === "repeat-end" || kind === "repeat-both") {
      segment(parent, x, bottom - 40, x, bottom, 2.8);
      for (const direction of kind === "repeat-both" ? [-1, 1] : [kind === "repeat-end" ? -1 : 1]) {
        segment(parent, x + direction * 4.8, bottom - 40, x + direction * 4.8, bottom);
        circle(parent, x + direction * 9, bottom - 15, 1.5);
        circle(parent, x + direction * 9, bottom - 25, 1.5);
      }
    } else if (kind === "double" || kind === "final") {
      segment(parent, x - 4, bottom - 40, x - 4, bottom);
      segment(parent, x, bottom - 40, x, bottom, kind === "final" ? 3.3 : 1);
    } else if (kind === "dashed") {
      svgNode(parent, "line", { x1: x, y1: bottom - 40, x2: x, y2: bottom, stroke: "currentColor", "stroke-dasharray": "2 3" });
    } else {
      segment(parent, x, bottom - 40, x, bottom);
    }
  }

  function notationOffsets(rows, measures, worksheet, firstStaffBottom) {
    let y = firstStaffBottom;
    return rows.map(({ staff }, index) => {
      let highest = 8;
      let lowest = 0;
      let activeClef = clefName(staff.clef, staff.clefLine);
      for (const measure of staff.measures || []) {
        if (measure.clef) activeClef = clefName(measure.clef, measure.clefLine);
        for (const note of voicesFor(measure).flat()) {
          if (!note) continue;
          for (const pitch of pitchGeometry(note, activeClef)) {
            highest = Math.max(highest, pitch.step);
            lowest = Math.min(lowest, pitch.step);
          }
        }
      }
      const clefAscent = Math.max(0, ...measures.map((measure) => {
        const clef = measure.rows[index].attrs.clef;
        if (!clef || clef === "none") return 0;
        return clefOffset(clef) + clefGlyphs[clefFamily(clef)].ascent * lineStep / smuflStaffSpace;
      }));
      y = Math.max(y + Math.max(0, highest - 9) * 5, Math.ceil(clefAscent) + 4);
      const bottom = y;
      y += lineStep * (worksheet ? 15 : 11) + Math.max(0, -lowest - 1) * 5;
      return { bottom, tail: Math.max(worksheet ? 79 : 32, (3 - lowest) * 5) };
    });
  }

  function describeScore(block, staves) {
    const title = block.label || "نمونهٔ نت‌نویسی";
    const parts = staves.flatMap((staff) => (staff.measures || []).flatMap((measure) =>
      voicesFor(measure).flat().map((note) => note?.pitch || note?.pitches?.join("+") || (note?.rest ? "سکوت" : ""))
    )).filter(Boolean);
    return parts.length && parts.length <= 24 ? title + ". " + parts.join("، ") : title;
  }


  function answerGrid(parent, measures, staffIndex, bottom, worksheet) {
    const eventX = [];
    for (const measure of measures) {
      for (const { at, event } of measure.rows[staffIndex].voices[0] || []) {
        if (event.pitch || event.pitches?.length || Number.isInteger(event.staffPosition ?? event.step)) {
          eventX.push(measure.positions.get(Math.round(at * 10000) / 10000));
        }
      }
    }
    if (!eventX.length) return;
    const labels = worksheet.rows;
    const ends = [eventX[0] - 10];
    for (let index = 1; index < eventX.length; index++) ends.push((eventX[index - 1] + eventX[index]) / 2);
    ends.push(eventX.at(-1) + 10);
    const rowHeight = 19;
    const top = bottom + 26;
    const base = top + labels.length * rowHeight;
    for (const x of ends) segment(parent, x, top, x, base, 0.6);
    for (let row = 0; row <= labels.length; row++) {
      const y = top + row * rowHeight;
      segment(parent, ends[0], y, ends.at(-1), y, 0.6);
      if (row === labels.length) continue;
      svgText(parent, ends.at(-1) + 26, y + 14, labels[row], { class: "music-label", "font-size": 12 });
      const worked = staffIndex === 0 ? worksheet.firstAnswers?.[row] : null;
      if (worked === "𝅗𝅥") {
        noteHead(parent, eventX[0], y + 13, 2, 0.62);
        segment(parent, eventX[0] + 3, y + 13, eventX[0] + 3, y + 3, 1);
      } else if (worked) {
        svgText(parent, eventX[0], y + 14, worked, { class: "music-label", "font-size": 11 });
      }
    }
  }

  function drawSpans(parent, measures, bottom, spans) {
    for (const span of spans) {
      const first = measures[span.start];
      const last = measures[span.end];
      if (!first || !last || last.boundary <= first.start) continue;
      const x0 = first.start + 5;
      const x1 = last.boundary - 3;
      const y = bottom - 64;
      const center = (x0 + x1) / 2;
      if (span.style === "brace") {
        stroke(parent, `M${x0} ${y + 5}q2 -5 8 -5H${center - 7}q5 0 7 -5q2 5 7 5H${x1 - 8}q6 0 8 5`, 1);
      } else {
        stroke(parent, `M${x0} ${y + 5}V${y}H${x1}v5`, 1);
      }
      if (span.label) svgText(parent, center, y - 8, span.label, { class: "music-label", "font-size": 11 });
    }
  }

  function makeScore(block) {
    const staves = Array.isArray(block.staves) ? block.staves.filter(Boolean) : Array.isArray(block.measures) ? [block] : [];
    if (!staves.length) return null;
    const rows = staves.map((staff) => ({ staff, clef: clefName(staff.clef, staff.clefLine), key: 0 }));
    const worksheet = block.worksheet?.rows?.length ? block.worksheet : null;
    const measureCount = Math.max(1, ...rows.map(({ staff }) => staff.measures?.length || 0));
    const list = [];
    const left = 17;
    let position = left;
    for (let index = 0; index < measureCount; index++) {
      const measure = cappedMeasure(rows, index, position);
      list.push(measure);
      position = measure.end;
    }
    const firstStaffBottom = (block.spans?.length ? 100 : 75) + Math.max(0, finite(block.topPadding, 0));
    const staffOffsets = notationOffsets(rows, list, worksheet, firstStaffBottom);
    const right = Math.max(position + 14, finite(block.minWidth, 0));
    const height = staffOffsets.at(-1).bottom + staffOffsets.at(-1).tail;
    const width = right + (worksheet ? 46 : 0);
    const svg = svgNode(null, "svg", {
      viewBox: `0 0 ${width} ${height}`, role: "img", "aria-label": describeScore(block, staves),
      style: `--music-width:${width}px`
    });
    if (block.spans?.length) drawSpans(svg, list, staffOffsets[0].bottom, block.spans);

    if (block.connectPitches) {
      for (const measure of list) for (let index = 0; index + 1 < rows.length; index++) {
        const top = measure.rows[index];
        const below = measure.rows[index + 1];
        const adjacent = new Map(below.voices.flat().map(({ event }) => [event.pitch, event]));
        for (const { at, event } of top.voices.flat()) {
          if (!event.pitch || !adjacent.has(event.pitch)) continue;
          const x = measure.positions.get(Math.round(at * 10000) / 10000);
          const a = parsePitch(event.pitch, top.attrs.activeClef);
          const b = parsePitch(event.pitch, below.attrs.activeClef);
          if (a && b) segment(svg, x, staffOffsets[index].bottom - a.step * 5 + 18,
            x, staffOffsets[index + 1].bottom - b.step * 5 - 7, 0.55);
        }
      }
    }

    for (let i = 0; i < rows.length; i++) {
      const bottom = staffOffsets[i].bottom;
      const staff = rows[i].staff;
      const count = Math.max(0, Math.min(8, finite(staff.lines ?? staff.staffLines, 5)));
      for (let line = 0; line < count; line++) {
        const y = bottom - line * lineStep;
        segment(svg, left, y, right - 12, y, 0.88);
      }
      if (staff.label) svgText(svg, 16, bottom - 56, staff.label, { class: "music-label", "text-anchor": "start", "font-size": 12 });
      if (staff.startBarline) bar(svg, left, bottom, staff.startBarline);
      const memory = new Map();
      for (const measure of list) {
        const row = measure.rows[i];
        prefix(svg, measure.start + 6, bottom, row.attrs);
        if (row.measure?.label) {
          svgText(svg, (measure.start + measure.boundary) / 2, bottom - 58, row.measure.label, {
            class: "music-label", "font-size": 11
          });
        }
        if (row.measure?.labelBelow) {
          svgText(svg, (measure.start + measure.boundary) / 2, bottom + 24, row.measure.labelBelow, {
            class: "music-label", "font-size": 11
          });
        }
        if (row.measure?.barlineAbove) {
          svgText(svg, measure.boundary - 4, bottom - 53, row.measure.barlineAbove, {
            class: "music-label", "font-size": 12
          });
        }
        for (const [index, voice] of row.voices.entries()) {
          if (!memory.has(index)) memory.set(index, {});
          renderVoice(svg, voice, measure, row, bottom, index, memory.get(index));
        }
        if (row.measure) bar(svg, measure.boundary, bottom, row.measure.barline ?? (measure === list.at(-1) ? "none" : "single"));
        if (row.measure?.separator || row.measure?.suffix) {
          svgText(svg, measure.boundary + 7, bottom - 16, row.measure.separator ?? row.measure.suffix, {
            "font-size": 21, "font-family": "Georgia, serif"
          });
        }
      }
      if (worksheet) answerGrid(svg, list, i, bottom, worksheet);
    }
    if (block.brace && rows.length >= 2) {
      const top = staffOffsets[0].bottom - 40;
      const bottom = staffOffsets.at(-1).bottom;
      const middle = (top + bottom) / 2;
      stroke(svg, `M${left - 1} ${top}Q${left - 9} ${top + 3} ${left - 7} ${middle - 8}Q${left - 9} ${middle} ${left - 13} ${middle}Q${left - 9} ${middle} ${left - 7} ${middle + 8}Q${left - 9} ${bottom - 3} ${left - 1} ${bottom}`, 1.7);
    }
    const figure = document.createElement("figure");
    figure.className = "music-example";
    const viewport = document.createElement("div");
    viewport.className = "music-viewport";
    if (width > 550) {
      viewport.tabIndex = 0;
      viewport.setAttribute("aria-label", block.label || "نمونهٔ نت‌نویسی");
    }
    viewport.append(svg);
    figure.append(viewport);
    if (block.label && block.showLabel) {
      const caption = document.createElement("figcaption");
      caption.textContent = block.label;
      caption.dir = "auto";
      figure.append(caption);
    }
    return figure;
  }

  window.drawClefGlyph = drawClefGlyph;
  window.renderMusicExample = (block) => block.type === "diagram" ? window.renderMusicDiagram?.(block) : makeScore(block);
})();
