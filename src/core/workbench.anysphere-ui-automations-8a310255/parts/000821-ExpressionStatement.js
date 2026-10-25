Qr(JSr, {
  DEFAULTS: () => oLe,
  THEMES: () => dTr,
  fromShikiTheme: () => QSr,
  parseMermaid: () => qje,
  renderMermaid: () => KTr,
  renderMermaidASCII: () => qUt,
  renderMermaidAscii: () => HTr,
  renderMermaidSVG: () => aLe,
  renderMermaidSVGAsync: () => dGt,
  renderMermaidSync: () => ZTr
});
function QSr(r) {
  const e = r.colors ?? {},
    a = r.type === "dark",
    s = i(l => r.tokenColors?.find(u => Array.isArray(u.scope) ? u.scope.includes(l) : u.scope === l)?.settings?.foreground, "tokenColor");
  return {
    bg: e["editor.background"] ?? (a ? "#1e1e1e" : "#ffffff"),
    fg: e["editor.foreground"] ?? (a ? "#d4d4d4" : "#333333"),
    line: e["editorLineNumber.foreground"] ?? void 0,
    accent: e.focusBorder ?? s("keyword") ?? void 0,
    muted: s("comment") ?? e["editorLineNumber.foreground"] ?? void 0,
    surface: e["editor.selectionBackground"] ?? void 0,
    border: e["editorWidget.border"] ?? void 0
  };
}
function bQ(r, e) {
  const a = [`@import url('https://fonts.googleapis.com/css2?family=${encodeURIComponent(r)}:wght@400;500;600;700&amp;display=swap');`, ...(e ? ["@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&amp;display=swap');"] : [])],
    s = `
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) ${zC.textSec}%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) ${zC.textMuted}%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) ${zC.textFaint}%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) ${zC.line}%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) ${zC.arrow}%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) ${zC.nodeFill}%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) ${zC.nodeStroke}%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) ${zC.groupHeader}%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) ${zC.innerStroke}%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) ${zC.keyBadge}%, var(--bg));`;
  return ["<style>", `  ${a.join(`
  `)}`, `  text { font-family: '${r}', system-ui, sans-serif; }`, ...(e ? ["  .mono { font-family: 'JetBrains Mono', 'SF Mono', 'Fira Code', ui-monospace, monospace; }"] : []), `  svg {${s}`, "  }", "</style>"].join(`
`);
}
function yQ(r, e, a, s) {
  const l = [`--bg:${a.bg}`, `--fg:${a.fg}`, a.line ? `--line:${a.line}` : "", a.accent ? `--accent:${a.accent}` : "", a.muted ? `--muted:${a.muted}` : "", a.surface ? `--surface:${a.surface}` : "", a.border ? `--border:${a.border}` : ""].filter(Boolean).join(";");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r} ${e}" width="${r}" height="${e}" style="${l}${s ? "" : ";background:var(--bg)"}">`;
}
function e8r(r) {
  return r >= 768 && r <= 879 || r >= 6832 && r <= 6911 || r >= 7616 && r <= 7679 || r >= 8400 && r <= 8447 || r >= 65056 && r <= 65071;
}
function t8r(r) {
  return r >= 4352 && r <= 4447 || r >= 11904 && r <= 12031 || r >= 12032 && r <= 12255 || r >= 12288 && r <= 12351 || r >= 12352 && r <= 12447 || r >= 12448 && r <= 12543 || r >= 12544 && r <= 12591 || r >= 12592 && r <= 12687 || r >= 12688 && r <= 12799 || r >= 12800 && r <= 13311 || r >= 13312 && r <= 19903 || r >= 19968 && r <= 40959 || r >= 44032 && r <= 55215 || r >= 63744 && r <= 64255 || r >= 65280 && r <= 65376 || r >= 65504 && r <= 65510 || r >= 131072;
}
function n8r(r) {
  return gTr.test(r);
}
function r8r(r) {
  const e = r.codePointAt(0);
  return e === void 0 || e8r(e) ? 0 : t8r(e) || n8r(r) ? 2 : r === " " ? .3 : fTr.has(r) ? 1.5 : mTr.has(r) ? 1.2 : pTr.has(r) ? .4 : hTr.has(r) ? .5 : r === "r" ? .8 : e >= 65 && e <= 90 ? 1.2 : (e >= 48 && e <= 57, 1);
}
function Yqt(r, e, a) {
  const s = a >= 600 ? .6 : a >= 500 ? .57 : .54;
  let l = 0;
  for (const p of r) l += r8r(p);
  const u = e * .15;
  return l * e * s + u;
}
function _$(r, e, a) {
  const s = r.split(`
`),
    l = e * pGt;
  let u = 0;
  for (const p of s) {
    const m = p.replace(/<\/?(?:b|strong|i|em|u|s|del)\s*>/gi, ""),
      b = Yqt(m, e, a);
    b > u && (u = b);
  }
  return {
    width: u,
    height: s.length * l,
    lines: s,
    lineHeight: l
  };
}
function Fg(r) {
  return (r.startsWith('"') && r.endsWith('"') ? r.slice(1, -1) : r).replace(/<br\s*\/?>/gi, `
`).replace(/\\n/g, `
`).replace(/<\/?(?:sub|sup|small|mark)\s*>/gi, "").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(?<!\*)\*([^\s*](?:[^*]*[^\s*])?)\*(?!\*)/g, "<i>$1</i>").replace(/~~(.+?)~~/g, "<s>$1</s>");
}
function wQ(r) {
  return r.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function i8r(r) {
  const e = [];
  let a = !1,
    s = !1,
    l = !1,
    u = !1,
    p = 0;
  mGt.lastIndex = 0;
  let m;
  for (; (m = mGt.exec(r)) !== null;) {
    m.index > p && e.push({
      text: r.slice(p, m.index),
      bold: a,
      italic: s,
      underline: l,
      strikethrough: u
    }), p = m.index + m[0].length;
    const b = !!m[1];
    m[2] ? a = !b : m[3] ? s = !b : m[4] ? l = !b : m[5] && (u = !b);
  }
  return p < r.length && e.push({
    text: r.slice(p),
    bold: a,
    italic: s,
    underline: l,
    strikethrough: u
  }), e;
}
function Jqt(r) {
  if (!bTr.test(r)) return wQ(r);
  const e = i8r(r);
  return e.length === 0 ? "" : e.every(s => !s.bold && !s.italic && !s.underline && !s.strikethrough) ? e.map(s => wQ(s.text)).join("") : e.map(s => {
    const l = wQ(s.text);
    if (!s.bold && !s.italic && !s.underline && !s.strikethrough) return l;
    const u = [];
    s.bold && u.push('font-weight="bold"'), s.italic && u.push('font-style="italic"');
    const p = [];
    return s.underline && p.push("underline"), s.strikethrough && p.push("line-through"), p.length && u.push(`text-decoration="${p.join(" ")}"`), `<tspan ${u.join(" ")}>${l}</tspan>`;
  }).join("");
}
function I0(r, e, a, s, l, u = .35) {
  const p = r.split(`
`);
  if (p.length === 1) {
    const _ = s * u;
    return `<text x="${e}" y="${a}" ${l} dy="${_}">${Jqt(r)}</text>`;
  }
  const m = s * pGt,
    b = -((p.length - 1) / 2) * m + s * u,
    g = p.map((_, k) => `<tspan x="${e}" dy="${k === 0 ? b : m}">${Jqt(_)}</tspan>`).join("");
  return `<text x="${e}" y="${a}" ${l}>${g}</text>`;
}
function a8r(r, e, a, s, l, u, p, m, b) {
  const g = s + p * 2,
    _ = l + p * 2,
    k = `<rect x="${e - g / 2}" y="${a - _ / 2}" width="${g}" height="${_}" ${b} />`,
    x = I0(r, e, a, u, m);
  return `${k}
${x}`;
}
function qje(r) {
  const e = r.split(`
`).map(s => s.trim()).filter(s => s.length > 0 && !s.startsWith("%%"));
  if (e.length === 0) throw new Error("Empty mermaid diagram");
  const a = e[0];
  return /^stateDiagram(-v2)?\s*$/i.test(a) ? s8r(e) : o8r(e);
}
function o8r(r) {
  const e = r[0].match(/^(?:graph|flowchart)\s+(TD|TB|LR|BT|RL)\s*$/i);
  if (!e) throw new Error(`Invalid mermaid header: "${r[0]}". Expected "graph TD", "flowchart LR", "stateDiagram-v2", etc.`);
  const s = {
      direction: e[1].toUpperCase(),
      nodes: new Map(),
      edges: [],
      subgraphs: [],
      classDefs: new Map(),
      classAssignments: new Map(),
      nodeStyles: new Map(),
      linkStyles: new Map()
    },
    l = [];
  for (let u = 1; u < r.length; u++) {
    const p = r[u],
      m = p.match(/^classDef\s+(\w+)\s+(.+)$/);
    if (m) {
      const C = m[1],
        E = m[2],
        A = zge(E);
      s.classDefs.set(C, A);
      continue;
    }
    const b = p.match(/^class\s+([\w,-]+)\s+(\w+)$/);
    if (b) {
      const C = b[1].split(",").map(A => A.trim()),
        E = b[2];
      for (const A of C) s.classAssignments.set(A, E);
      continue;
    }
    const g = p.match(/^style\s+([\w,-]+)\s+(.+)$/);
    if (g) {
      const C = g[1].split(",").map(A => A.trim()),
        E = zge(g[2]);
      for (const A of C) s.nodeStyles.set(A, {
        ...s.nodeStyles.get(A),
        ...E
      });
      continue;
    }
    const _ = p.match(/^linkStyle\s+(default|[\d,\s]+)\s+(.+)$/);
    if (_) {
      const C = _[1].trim(),
        E = zge(_[2]);
      if (C === "default") s.linkStyles.set("default", {
        ...s.linkStyles.get("default"),
        ...E
      });else {
        const A = C.split(",").map($ => parseInt($.trim(), 10));
        for (const $ of A) isNaN($) || s.linkStyles.set($, {
          ...s.linkStyles.get($),
          ...E
        });
      }
      continue;
    }
    const k = p.match(/^direction\s+(TD|TB|LR|BT|RL)\s*$/i);
    if (k && l.length > 0) {
      l[l.length - 1].direction = k[1].toUpperCase();
      continue;
    }
    const x = p.match(/^subgraph\s+(.+)$/);
    if (x) {
      const C = x[1].trim(),
        E = C.match(/^([\w-]+)\s*\[(.+)\]$/);
      let A, $;
      E ? (A = E[1], $ = Fg(E[2])) : ($ = Fg(C), A = C.replace(/\s+/g, "_").replace(/[^\w]/g, ""));
      const I = {
        id: A,
        label: $,
        nodeIds: [],
        children: []
      };
      l.push(I);
      continue;
    }
    if (p === "end") {
      const C = l.pop();
      C && (l.length > 0 ? l[l.length - 1].children.push(C) : s.subgraphs.push(C));
      continue;
    }
    c8r(p, s, l);
  }
  return s;
}
function s8r(r) {
  const e = {
      direction: "TD",
      nodes: new Map(),
      edges: [],
      subgraphs: [],
      classDefs: new Map(),
      classAssignments: new Map(),
      nodeStyles: new Map(),
      linkStyles: new Map()
    },
    a = [],
    s = new Set();
  let l = 0,
    u = 0;
  for (let p = 1; p < r.length; p++) {
    const m = r[p],
      b = m.match(/^direction\s+(TD|TB|LR|BT|RL)\s*$/i);
    if (b) {
      a.length > 0 ? a[a.length - 1].direction = b[1].toUpperCase() : e.direction = b[1].toUpperCase();
      continue;
    }
    const g = m.match(/^linkStyle\s+(default|[\d,\s]+)\s+(.+)$/);
    if (g) {
      const E = g[1].trim(),
        A = zge(g[2]);
      if (E === "default") e.linkStyles.set("default", {
        ...e.linkStyles.get("default"),
        ...A
      });else {
        const $ = E.split(",").map(I => parseInt(I.trim(), 10));
        for (const I of $) isNaN(I) || e.linkStyles.set(I, {
          ...e.linkStyles.get(I),
          ...A
        });
      }
      continue;
    }
    const _ = m.match(/^state\s+(?:"([^"]+)"\s+as\s+)?([\w\p{L}]+)\s*\{$/u);
    if (_) {
      const E = _[1] ?? _[2],
        A = _[2],
        $ = {
          id: A,
          label: E,
          nodeIds: [],
          children: []
        };
      a.push($), s.add(A), e.nodes.delete(A);
      continue;
    }
    if (m === "}") {
      const E = a.pop();
      E && (a.length > 0 ? a[a.length - 1].children.push(E) : e.subgraphs.push(E));
      continue;
    }
    const k = m.match(/^state\s+"([^"]+)"\s+as\s+([\w\p{L}]+)\s*$/u);
    if (k) {
      const E = Fg(k[1]),
        A = k[2];
      _Q(e, a, {
        id: A,
        label: E,
        shape: "rounded"
      });
      continue;
    }
    const x = m.match(/^(\[\*\]|[\w\p{L}-]+)\s*(-->)\s*(\[\*\]|[\w\p{L}-]+)(?:\s*:\s*(.+))?$/u);
    if (x) {
      let E = x[1],
        A = x[3];
      const $ = x[4]?.trim(),
        I = $ ? Fg($) : void 0;
      E === "[*]" ? (l++, E = `_start${l > 1 ? l : ""}`, _Q(e, a, {
        id: E,
        label: "",
        shape: "state-start"
      })) : s.has(E) || Qqt(e, a, E), A === "[*]" ? (u++, A = `_end${u > 1 ? u : ""}`, _Q(e, a, {
        id: A,
        label: "",
        shape: "state-end"
      })) : s.has(A) || Qqt(e, a, A), e.edges.push({
        source: E,
        target: A,
        label: I,
        style: "solid",
        hasArrowStart: !1,
        hasArrowEnd: !0
      });
      continue;
    }
    const C = m.match(/^([\w\p{L}-]+)\s*:\s*(.+)$/u);
    if (C) {
      const E = C[1],
        A = Fg(C[2].trim());
      _Q(e, a, {
        id: E,
        label: A,
        shape: "rounded"
      });
      continue;
    }
  }
  return e;
}
function _Q(r, e, a) {
  if (!r.nodes.has(a.id) && r.nodes.set(a.id, a), e.length > 0) {
    const l = e[e.length - 1];
    l.nodeIds.includes(a.id) || l.nodeIds.push(a.id);
  }
}
function Qqt(r, e, a) {
  if (!r.nodes.has(a)) _Q(r, e, {
    id: a,
    label: a,
    shape: "rounded"
  });else if (e.length > 0) {
    const s = e[e.length - 1];
    s.nodeIds.includes(a) || s.nodeIds.push(a);
  }
}
function zge(r) {
  const e = r.replace(/;\s*$/, ""),
    a = {};
  for (const s of e.split(",")) {
    const l = s.indexOf(":");
    if (l > 0) {
      const u = s.slice(0, l).trim(),
        p = s.slice(l + 1).trim();
      u && p && (a[u] = p);
    }
  }
  return a;
}
function c8r(r, e, a) {
  let s = r.trim();
  const l = eUt(s, e, a);
  if (!l || l.ids.length === 0) return;
  s = l.remaining.trim();
  let u = l.ids;
  for (; s.length > 0;) {
    let p, m, b, g;
    const _ = s.match(yTr);
    if (_) {
      p = !!_[1];
      const x = _[2],
        C = _[3]?.trim();
      g = C ? Fg(C) : void 0, s = s.slice(_[0].length).trim(), m = u8r(x), b = x.endsWith(">");
    } else {
      const x = s.match(wTr);
      if (!x) break;
      p = !!x[1];
      const C = x[3].trim();
      g = C ? Fg(C) : void 0;
      const E = x[2],
        A = x[4];
      s = s.slice(x[0].length).trim(), m = d8r(E, A), b = A.endsWith(">");
    }
    const k = eUt(s, e, a);
    if (!k || k.ids.length === 0) break;
    s = k.remaining.trim();
    for (const x of u) for (const C of k.ids) e.edges.push({
      source: x,
      target: C,
      label: g,
      style: m,
      hasArrowStart: p,
      hasArrowEnd: b
    });
    u = k.ids;
  }
}
function eUt(r, e, a) {
  const s = tUt(r, e, a);
  if (!s) return null;
  const l = [s.id];
  let u = s.remaining.trim();
  for (; u.startsWith("&");) {
    u = u.slice(1).trim();
    const p = tUt(u, e, a);
    if (!p) break;
    l.push(p.id), u = p.remaining.trim();
  }
  return {
    ids: l,
    remaining: u
  };
}
function tUt(r, e, a) {
  let s = null,
    l = r;
  for (const {
    regex: p,
    shape: m
  } of _Tr) {
    const b = r.match(p);
    if (b) {
      s = b[1];
      const g = Fg(b[2]);
      nUt(e, a, {
        id: s,
        label: g,
        shape: m
      }), l = r.slice(b[0].length);
      break;
    }
  }
  if (s === null) {
    const p = r.match(vTr);
    p && (s = p[1], e.nodes.has(s) || nUt(e, a, {
      id: s,
      label: s,
      shape: "rectangle"
    }), l = r.slice(p[0].length));
  }
  if (s === null) return null;
  const u = l.match(kTr);
  return u && (e.classAssignments.set(s, u[1]), l = l.slice(u[0].length)), {
    id: s,
    remaining: l
  };
}
function nUt(r, e, a) {
  !r.nodes.has(a.id) && r.nodes.set(a.id, a), l8r(e, a.id);
}
function l8r(r, e) {
  if (r.length > 0) {
    const a = r[r.length - 1];
    a.nodeIds.includes(e) || a.nodeIds.push(e);
  }
}
function u8r(r) {
  return r === "-.->" || r === "-.-" ? "dotted" : r === "==>" || r === "===" ? "thick" : "solid";
}
function d8r(r, e) {
  return r === "-." || e === ".->" || e === "-.-" ? "dotted" : r === "==" || e === "==>" || e === "===" ? "thick" : "solid";
}
function rUt(r, e) {
  return r.x === e.x && r.y === e.y;
}
function Uje(r, e) {
  return r.x === e.x && r.y === e.y;
}
function Bge(r, e) {
  return {
    x: r.x + e.x,
    y: r.y + e.y
  };
}
function v$(r) {
  return `${r.x},${r.y}`;
}
function p8r() {
  const r = globalThis.process;
  if (r) {
    if (!r.stdout?.isTTY) return "none";
    const e = r.env?.COLORTERM?.toLowerCase() ?? "",
      a = r.env?.TERM?.toLowerCase() ?? "";
    return e === "truecolor" || e === "24bit" ? "truecolor" : a.includes("256color") || a.includes("256") ? "ansi256" : a && a !== "dumb" ? "ansi16" : "none";
  }
  return typeof document < "u" ? "html" : "none";
}
function Gje(r) {
  const e = r.replace("#", "");
  return e.length === 3 ? {
    r: parseInt(e[0] + e[0], 16),
    g: parseInt(e[1] + e[1], 16),
    b: parseInt(e[2] + e[2], 16)
  } : {
    r: parseInt(e.substring(0, 2), 16),
    g: parseInt(e.substring(2, 4), 16),
    b: parseInt(e.substring(4, 6), 16)
  };
}
function iUt(r) {
  const {
    r: e,
    g: a,
    b: s
  } = Gje(r);
  return `${Xge}38;2;${e};${a};${s}m`;
}
function m8r(r, e, a) {
  const s = (r + e + a) / 3;
  if (Math.max(Math.abs(r - s), Math.abs(e - s), Math.abs(a - s)) < 10) {
    const g = Math.round(s / 255 * 23);
    return 232 + Math.min(23, Math.max(0, g));
  }
  const u = i(g => g < 48 ? 0 : g < 115 ? 1 : Math.min(5, Math.floor((g - 35) / 40)), "toIndex"),
    p = u(r),
    m = u(e),
    b = u(a);
  return 16 + 36 * p + 6 * m + b;
}
function aUt(r) {
  const {
      r: e,
      g: a,
      b: s
    } = Gje(r),
    l = m8r(e, a, s);
  return `${Xge}38;5;${l}m`;
}
function oUt(r) {
  const {
      r: e,
      g: a,
      b: s
    } = Gje(r),
    l = .299 * e + .587 * a + .114 * s,
    u = l > 100 ? 0 : 60;
  let p;
  return e > 180 && a < 100 && s < 100 ? p = 31 : a > 180 && e < 100 && s < 100 ? p = 32 : e > 150 && a > 150 && s < 100 ? p = 33 : s > 180 && e < 100 && a < 100 ? p = 34 : e > 150 && s > 150 && a < 100 ? p = 35 : a > 150 && s > 150 && e < 100 ? p = 36 : l > 200 ? p = 37 : l < 50 ? p = 30 : p = 37, `${Xge}${p + u}m`;
}
function sUt(r) {
  return r.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function cUt(r, e) {
  return `<span style="color:${r}">${sUt(e)}</span>`;
}
function lUt(r, e) {
  switch (r) {
    case "text":
      return e.fg;
    case "border":
      return e.border;
    case "line":
      return e.line;
    case "arrow":
      return e.arrow;
    case "corner":
      return e.corner ?? e.line;
    case "junction":
      return e.junction ?? e.border;
    default:
      return e.fg;
  }
}
function Wje(r, e, a) {
  if (a === "none") return "";
  const s = lUt(r, e);
  switch (a) {
    case "truecolor":
      return iUt(s);
    case "ansi256":
      return aUt(s);
    case "ansi16":
      return oUt(s);
    default:
      return "";
  }
}
function f8r(r, e, a, s) {
  if (s === "none") return r.join("");
  if (s === "html") return h8r(r, e, a);
  let l = "",
    u = null,
    p = "";
  for (let m = 0; m < r.length; m++) {
    const b = r[m],
      g = e[m] ?? null;
    if (b === " ") {
      p.length > 0 && (u !== null ? l += Wje(u, a, s) + p + Yge : l += p, p = "", u = null), l += b;
      continue;
    }
    if (g === u) {
      p += b;
      continue;
    }
    p.length > 0 && (u !== null ? l += Wje(u, a, s) + p + Yge : l += p), p = b, u = g;
  }
  return p.length > 0 && u !== null ? l += Wje(u, a, s) + p + Yge : p.length > 0 && (l += p), l;
}
function h8r(r, e, a) {
  let s = "",
    l = null,
    u = "";
  const p = i(() => {
    u.length !== 0 && (l !== null ? s += cUt(lUt(l, a), u) : s += sUt(u), u = "", l = null);
  }, "flush");
  for (let m = 0; m < r.length; m++) {
    const b = r[m],
      g = e[m] ?? null;
    if (b === " ") {
      p(), s += " ";
      continue;
    }
    if (g === l) {
      u += b;
      continue;
    }
    p(), u = b, l = g;
  }
  return p(), s;
}
function Hje(r, e, a) {
  if (a === "none" || r.length === 0) return r;
  if (a === "html") return cUt(e, r);
  let s;
  switch (a) {
    case "truecolor":
      s = iUt(e);
      break;
    case "ansi256":
      s = aUt(e);
      break;
    case "ansi16":
      s = oUt(e);
      break;
    default:
      return r;
  }
  return `${s}${r}${Yge}`;
}
function Og(r, e) {
  const a = [];
  for (let s = 0; s <= r; s++) {
    const l = [];
    for (let u = 0; u <= e; u++) l.push(" ");
    a.push(l);
  }
  return a;
}
function Mb(r) {
  const [e, a] = xQ(r);
  return Og(e, a);
}
function vQ(r, e) {
  const a = [];
  for (let s = 0; s <= r; s++) {
    const l = [];
    for (let u = 0; u <= e; u++) l.push(null);
    a.push(l);
  }
  return a;
}
function OP(r, e, a) {
  const s = r.length - 1,
    l = (r[0]?.length ?? 1) - 1,
    u = Math.max(e, s),
    p = Math.max(a, l),
    m = vQ(u, p);
  for (let b = 0; b < m.length; b++) for (let g = 0; g < m[0].length; g++) b < r.length && g < r[0].length && (m[b][g] = r[b][g]);
  return r.length = 0, r.push(...m), r;
}
function kQ(r, e, a, s) {
  (e >= r.length || a >= (r[0]?.length ?? 0)) && OP(r, e, a), r[e][a] = s;
}
function xQ(r) {
  return [r.length - 1, (r[0]?.length ?? 1) - 1];
}
function k$(r, e, a) {
  const [s, l] = xQ(r),
    u = Math.max(e, s),
    p = Math.max(a, l),
    m = Og(u, p);
  for (let b = 0; b < m.length; b++) for (let g = 0; g < m[0].length; g++) b < r.length && g < r[0].length && (m[b][g] = r[b][g]);
  return r.length = 0, r.push(...m), r;
}
function uUt(r) {
  return CTr.has(r);
}
function dUt(r) {
  return /^[a-zA-Z0-9]$/.test(r);
}
function g8r(r, e) {
  return STr[r]?.[e] ?? r;
}
function DC(r, e, a, ...s) {
  let [l, u] = xQ(r);
  for (const m of s) {
    const [b, g] = xQ(m);
    l = Math.max(l, b + e.x), u = Math.max(u, g + e.y);
  }
  const p = Og(l, u);
  for (let m = 0; m <= l; m++) for (let b = 0; b <= u; b++) m < r.length && b < r[0].length && (p[m][b] = r[m][b]);
  for (const m of s) for (let b = 0; b < m.length; b++) for (let g = 0; g < m[0].length; g++) {
    const _ = m[b][g];
    if (_ !== " ") {
      const k = b + e.x,
        x = g + e.y,
        C = p[k][x];
      !a && uUt(_) && uUt(C) ? p[k][x] = g8r(C, _) : dUt(C) && dUt(_) || (p[k][x] = _);
    }
  }
  return p;
}
function qge(r, e) {
  const [a, s] = xQ(r),
    l = [],
    u = e?.roleCanvas,
    p = e?.colorMode ?? "none",
    m = e?.theme ?? fGt;
  for (let b = 0; b <= s; b++) if (p === "none" || !u) {
    let g = "";
    for (let _ = 0; _ <= a; _++) g += r[_][b];
    l.push(g);
  } else {
    const g = [],
      _ = [];
    for (let k = 0; k <= a; k++) g.push(r[k][b]), _.push(u[k]?.[b] ?? null);
    l.push(f8r(g, _, m, p));
  }
  return l.join(`
`);
}
function b8r(r) {
  for (const e of r) e.reverse();
  for (const e of r) for (let a = 0; a < e.length; a++) {
    const s = ETr[e[a]];
    s && (e[a] = s);
  }
  return r;
}
function y8r(r) {
  for (const e of r) e.reverse();
  return r;
}
function w8r(r, e, a, s = !1) {
  k$(r, e.x + a.length, e.y);
  for (let l = 0; l < a.length; l++) {
    const u = e.x + l,
      p = r[u][e.y];
    (s || p === " ") && (r[u][e.y] = a[l]);
  }
}
function _8r(r, e, a) {
  let s = 0,
    l = 0;
  for (const u of e.values()) s += u;
  for (const u of a.values()) l += u;
  k$(r, s - 1, l - 1);
}
function v8r(r, e, a) {
  let s = 0,
    l = 0;
  for (const u of e.values()) s += u;
  for (const u of a.values()) l += u;
  OP(r, s - 1, l - 1);
}
function k8r(r, e) {
  const a = new Map();
  let s = 0;
  for (const [m, b] of r.nodes) {
    const g = {
      name: m,
      displayLabel: b.label,
      shape: b.shape,
      index: s,
      gridCoord: null,
      drawingCoord: null,
      drawing: null,
      drawn: !1,
      styleClassName: "",
      styleClass: xTr
    };
    a.set(m, g), s++;
  }
  const l = [...a.values()],
    u = [];
  for (const m of r.edges) {
    const b = a.get(m.source),
      g = a.get(m.target);
    !b || !g || u.push({
      from: b,
      to: g,
      text: m.label ?? "",
      path: [],
      labelLine: [],
      startDir: {
        x: 0,
        y: 0
      },
      endDir: {
        x: 0,
        y: 0
      },
      style: m.style,
      hasArrowStart: m.hasArrowStart,
      hasArrowEnd: m.hasArrowEnd
    });
  }
  const p = [];
  for (const m of r.subgraphs) pUt(m, null, a, p);
  x8r(r.subgraphs, p, a, r);
  for (const [m, b] of r.classAssignments) {
    const g = a.get(m),
      _ = r.classDefs.get(b);
    g && _ && (g.styleClassName = b, g.styleClass = {
      name: b,
      styles: _
    });
  }
  return {
    nodes: l,
    edges: u,
    canvas: Og(0, 0),
    roleCanvas: vQ(0, 0),
    grid: new Map(),
    columnWidth: new Map(),
    rowHeight: new Map(),
    subgraphs: p,
    config: e,
    offsetX: 0,
    offsetY: 0,
    bundles: []
  };
}
function pUt(r, e, a, s) {
  let l;
  r.direction && (l = r.direction === "LR" || r.direction === "RL" ? "LR" : "TD");
  const u = {
    name: r.label,
    nodes: [],
    parent: e,
    children: [],
    minX: 0,
    minY: 0,
    maxX: 0,
    maxY: 0,
    direction: l
  };
  for (const p of r.nodeIds) {
    const m = a.get(p);
    m && u.nodes.push(m);
  }
  s.push(u);
  for (const p of r.children) {
    const m = pUt(p, u, a, s);
    u.children.push(m);
    for (const b of m.nodes) u.nodes.includes(b) || u.nodes.push(b);
  }
  return u;
}
function x8r(r, e, a, s) {
  const l = new Map();
  S8r(r, e, l);
  const u = new Map();
  function p(m) {
    const b = l.get(m);
    if (b) {
      for (const g of m.children) p(g);
      for (const g of m.nodeIds) u.has(g) || u.set(g, b);
    }
  }
  i(p, "claimNodes");
  for (const m of r) p(m);
  for (const m of e) m.nodes = m.nodes.filter(b => {
    let g;
    for (const [k, x] of a) if (x === b) {
      g = k;
      break;
    }
    if (!g) return !1;
    const _ = u.get(g);
    return _ ? C8r(m, _) : !0;
  });
}
function C8r(r, e) {
  let a = e;
  for (; a !== null;) {
    if (a === r) return !0;
    a = a.parent;
  }
  return !1;
}
function S8r(r, e, a) {
  const s = [];
  function l(u) {
    for (const p of u) s.push(p), l(p.children);
  }
  i(l, "flatten"), l(r);
  for (let u = 0; u < s.length && u < e.length; u++) a.set(s[u], e[u]);
}
function E8r(r, e) {
  const a = Math.abs(r.x - e.x),
    s = Math.abs(r.y - e.y);
  return a === 0 || s === 0 ? a + s : a + s + 1;
}
function A8r(r, e) {
  return e.x < 0 || e.y < 0 ? !1 : !r.has(v$(e));
}
function gq(r, e, a) {
  const s = new ATr();
  s.push({
    coord: e,
    priority: 0
  });
  const l = new Map();
  l.set(v$(e), 0);
  const u = new Map();
  for (u.set(v$(e), null); s.length > 0;) {
    const p = s.pop().coord;
    if (rUt(p, a)) {
      const b = [];
      let g = p;
      for (; g !== null;) b.unshift(g), g = u.get(v$(g)) ?? null;
      return b;
    }
    const m = l.get(v$(p));
    for (const b of TTr) {
      const g = {
        x: p.x + b.x,
        y: p.y + b.y
      };
      if (!A8r(r, g) && !rUt(g, a)) continue;
      const _ = m + 1,
        k = v$(g),
        x = l.get(k);
      if (x === void 0 || _ < x) {
        l.set(k, _);
        const C = _ + E8r(g, a);
        s.push({
          coord: g,
          priority: C
        }), u.set(k, p);
      }
    }
  }
  return null;
}
function x$(r) {
  if (r.length <= 2) return r;
  const e = new Set();
  let a = r[0],
    s = r[1];
  for (let l = 2; l < r.length; l++) {
    const u = r[l],
      p = s.x - a.x,
      m = s.y - a.y,
      b = u.x - s.x,
      g = u.y - s.y;
    p === b && m === g && e.add(l - 1), a = s, s = u;
  }
  return r.filter((l, u) => !e.has(u));
}
function Uge(r) {
  return r === ps ? jo : r === jo ? ps : r === ms ? Vo : r === Vo ? ms : r === e6 ? t6 : r === v3 ? BC : r === BC ? v3 : r === t6 ? e6 : BP;
}
function cr(r, e) {
  return r.x === e.x && r.y === e.y;
}
function N0(r, e) {
  return r.x === e.x ? r.y < e.y ? jo : ps : r.y === e.y ? r.x < e.x ? Vo : ms : r.x < e.x ? r.y < e.y ? BC : e6 : r.y < e.y ? t6 : v3;
}
function T8r(r) {
  return r === "LR" ? [Vo, jo, jo, Vo] : [jo, Vo, Vo, jo];
}
function $8r(r, e) {
  if (r.from === r.to) return T8r(e);
  const a = N0(r.from.gridCoord, r.to.gridCoord);
  let s, l, u, p;
  const m = e === "LR" ? cr(a, ms) || cr(a, v3) || cr(a, t6) : cr(a, ps) || cr(a, v3) || cr(a, e6);
  return cr(a, BC) ? e === "LR" ? (s = jo, l = ms, u = Vo, p = ps) : (s = Vo, l = ps, u = jo, p = ms) : cr(a, e6) ? e === "LR" ? (s = ps, l = ms, u = Vo, p = jo) : (s = Vo, l = jo, u = ps, p = ms) : cr(a, t6) ? e === "LR" ? (s = jo, l = jo, u = ms, p = ps) : (s = ms, l = ps, u = jo, p = Vo) : cr(a, v3) ? e === "LR" ? (s = jo, l = jo, u = ms, p = jo) : (s = Vo, l = Vo, u = ps, p = Vo) : m ? e === "LR" && cr(a, ms) ? (s = jo, l = jo, u = ms, p = Vo) : e === "TD" && cr(a, ps) ? (s = Vo, l = Vo, u = ps, p = jo) : (s = a, l = Uge(a), u = a, p = Uge(a)) : (s = a, l = Uge(a), u = a, p = Uge(a)), [s, l, u, p];
}
function I8r(r, e) {
  const a = vw(r, e.from),
    s = vw(r, e.to),
    l = a && a === s && a.direction ? a.direction : r.config.graphDirection,
    [u, p, m, b] = $8r(e, l),
    g = Bge(e.from.gridCoord, u),
    _ = Bge(e.to.gridCoord, p);
  let k = gq(r.grid, g, _);
  const x = Bge(e.from.gridCoord, m),
    C = Bge(e.to.gridCoord, b);
  let E = gq(r.grid, x, C);
  if (k !== null && E !== null) {
    k = x$(k), E = x$(E), k.length <= E.length ? (e.startDir = u, e.endDir = p, e.path = k) : (e.startDir = m, e.endDir = b, e.path = E);
    return;
  }
  if (k !== null) {
    e.startDir = u, e.endDir = p, e.path = x$(k);
    return;
  }
  if (E !== null) {
    e.startDir = m, e.endDir = b, e.path = x$(E);
    return;
  }
  e.startDir = u, e.endDir = p, e.path = [g, _];
}
function mUt(r, e) {
  if (e.text.length === 0) return;
  const a = e.text.length,
    s = e.path.length,
    l = r.config.graphDirection === "TD",
    u = [];
  for (let x = 1; x < s; x++) {
    const C = e.path[x - 1],
      E = e.path[x],
      A = [C, E],
      $ = N8r(r, A),
      I = C.x === E.x;
    u.push({
      line: A,
      width: $,
      index: x,
      isVertical: I
    });
  }
  const p = u.filter(x => x.width >= a && x.index > 1);
  let m;
  if (p.length > 0) p.sort((x, C) => C.index - x.index), m = p[0].line;else {
    const x = u.filter(C => C.width >= a);
    x.length > 0 ? (x.sort((C, E) => E.index - C.index), m = x[0].line) : (u.sort((C, E) => E.width - C.width), m = u[0]?.line ?? [e.path[0], e.path[1]]);
  }
  const b = Math.min(m[0].x, m[1].x),
    g = Math.max(m[0].x, m[1].x),
    _ = b + Math.floor((g - b) / 2),
    k = r.columnWidth.get(_) ?? 0;
  r.columnWidth.set(_, Math.max(k, a + 2)), e.labelLine = [m[0], m[1]];
}
function N8r(r, e) {
  let a = 0;
  const s = Math.min(e[0].x, e[1].x),
    l = Math.max(e[0].x, e[1].x);
  for (let u = s; u <= l; u++) a += r.columnWidth.get(u) ?? 0;
  return a;
}
function R8r(r) {
  if (r.config.graphDirection !== "TD") return [];
  const e = [],
    a = new Set(),
    s = new Map();
  for (const u of r.edges) {
    if (u.from === u.to) continue;
    const p = s.get(u.to) ?? [];
    p.push(u), s.set(u.to, p);
  }
  for (const [u, p] of s) {
    if (p.length < 2 || !fUt(p, r) || p.some(b => a.has(b))) continue;
    const m = {
      type: "fan-in",
      edges: [...p],
      sharedNode: u,
      otherNodes: p.map(b => b.from),
      junctionPoint: null,
      sharedPath: [],
      junctionDir: BP,
      sharedNodeDir: BP
    };
    for (const b of p) b.bundle = m, a.add(b);
    e.push(m);
  }
  const l = new Map();
  for (const u of r.edges) {
    if (u.from === u.to || a.has(u)) continue;
    const p = l.get(u.from) ?? [];
    p.push(u), l.set(u.from, p);
  }
  for (const [u, p] of l) {
    if (p.length < 2 || !fUt(p, r)) continue;
    const m = {
      type: "fan-out",
      edges: [...p],
      sharedNode: u,
      otherNodes: p.map(b => b.to),
      junctionPoint: null,
      sharedPath: [],
      junctionDir: BP,
      sharedNodeDir: BP
    };
    for (const b of p) b.bundle = m, a.add(b);
    e.push(m);
  }
  return e;
}
function fUt(r, e) {
  if (r.length < 2) return !1;
  const a = r[0].style,
    s = vw(e, r[0].from),
    l = vw(e, r[0].to);
  for (const u of r) {
    if (u.style !== a || u.text.length > 0) return !1;
    const p = vw(e, u.from),
      m = vw(e, u.to);
    if (p !== s || m !== l || p !== m) return !1;
  }
  return !0;
}
function M8r(r, e) {
  const a = r.config.graphDirection,
    s = e.sharedNode.gridCoord,
    l = e.otherNodes.map(u => u.gridCoord);
  if (e.type === "fan-in") {
    const u = Math.min(...l.map(g => g.x)),
      p = Math.max(...l.map(g => g.x)),
      m = Math.min(...l.map(g => g.y)),
      b = Math.max(...l.map(g => g.y));
    if (a === "TD") {
      const g = s.y - 1,
        _ = Math.floor((u + p) / 2) + 1;
      return {
        x: s.x + 1,
        y: g
      };
    } else {
      const g = s.x - 1,
        _ = s.y + 1;
      return {
        x: g,
        y: _
      };
    }
  } else {
    const u = Math.min(...l.map(g => g.x)),
      p = Math.max(...l.map(g => g.x)),
      m = Math.min(...l.map(g => g.y)),
      b = Math.max(...l.map(g => g.y));
    if (a === "TD") {
      const g = s.y + 3;
      return {
        x: s.x + 1,
        y: g
      };
    } else {
      const g = s.x + 3,
        _ = s.y + 1;
      return {
        x: g,
        y: _
      };
    }
  }
}
function P8r(r, e) {
  const a = r.config.graphDirection;
  e.junctionPoint = M8r(r, e);
  const s = e.junctionPoint;
  if (e.type === "fan-in") {
    e.junctionDir = a === "TD" ? ps : ms, e.sharedNodeDir = a === "TD" ? jo : Vo;
    const l = e.sharedNode.gridCoord,
      u = a === "TD" ? {
        x: l.x + 1,
        y: l.y
      } : {
        x: l.x,
        y: l.y + 1
      },
      p = gq(r.grid, s, u);
    e.sharedPath = p ? x$(p) : [s, u];
    for (const m of e.edges) {
      const b = m.from.gridCoord,
        g = a === "TD" ? {
          x: b.x + 1,
          y: b.y + 2
        } : {
          x: b.x + 2,
          y: b.y + 1
        },
        _ = gq(r.grid, g, s);
      m.pathToJunction = _ ? x$(_) : [g, s], m.startDir = a === "TD" ? jo : Vo, m.endDir = a === "TD" ? ps : ms, m.path = [...m.pathToJunction, ...e.sharedPath.slice(1)];
    }
  } else {
    e.junctionDir = a === "TD" ? jo : Vo, e.sharedNodeDir = a === "TD" ? ps : ms;
    const l = e.sharedNode.gridCoord,
      u = a === "TD" ? {
        x: l.x + 1,
        y: l.y + 2
      } : {
        x: l.x + 2,
        y: l.y + 1
      },
      p = gq(r.grid, u, s);
    e.sharedPath = p ? x$(p) : [u, s];
    for (const m of e.edges) {
      const b = m.to.gridCoord,
        g = a === "TD" ? {
          x: b.x + 1,
          y: b.y
        } : {
          x: b.x,
          y: b.y + 1
        },
        _ = gq(r.grid, s, g);
      m.pathToJunction = _ ? x$(_) : [s, g], m.startDir = a === "TD" ? jo : Vo, m.endDir = a === "TD" ? ps : ms, m.path = [...e.sharedPath, ...m.pathToJunction.slice(1)];
    }
  }
}
function j8r(r) {
  for (const e of r.bundles) P8r(r, e);
}
function Nf(r) {
  return r.split(`
`);
}
function Vje(r) {
  const e = Nf(r);
  return Math.max(...e.map(a => a.length), 0);
}
function hUt(r) {
  return Nf(r).length;
}
function FC(r, e) {
  const a = gGt[r] ?? gGt.rectangle;
  return e ? a.ascii : a.unicode;
}
function s8(r, e) {
  const a = Nf(r),
    s = Math.max(...a.map(_ => _.length), 0),
    l = a.length,
    u = 2 * e.padding + s,
    p = u + 2,
    m = l + 2 * e.padding,
    b = m % 2 === 0 ? m + 1 : m,
    g = b + 2;
  return {
    width: p,
    height: g,
    labelArea: {
      x: 1 + e.padding,
      y: 1 + e.padding,
      width: s,
      height: l
    },
    gridColumns: [1, u, 1],
    gridRows: [1, b, 1]
  };
}
function c8(r, e, a, s) {
  const {
      width: l,
      height: u
    } = e,
    p = Og(l - 1, u - 1),
    m = {
      x: 0,
      y: 0
    },
    b = {
      x: l - 1,
      y: u - 1
    },
    g = s ? "-" : "\u2500",
    _ = s ? "|" : "\u2502";
  for (let $ = m.x + 1; $ < b.x; $++) p[$][m.y] = g, p[$][b.y] = g;
  for (let $ = m.y + 1; $ < b.y; $++) p[m.x][$] = _, p[b.x][$] = _;
  p[m.x][m.y] = a.tl, p[b.x][m.y] = a.tr, p[m.x][b.y] = a.bl, p[b.x][b.y] = a.br;
  const k = Nf(r),
    x = l - 1,
    C = u - 1,
    A = Math.floor(C / 2) - Math.floor((k.length - 1) / 2);
  for (let $ = 0; $ < k.length; $++) {
    const I = k[$],
      R = Math.floor(x / 2) - Math.ceil(I.length / 2) + 1;
    for (let M = 0; M < I.length; M++) {
      const P = R + M,
        j = A + $;
      P >= 0 && P < p.length && j >= 0 && j < p[0].length && (p[P][j] = I[M]);
    }
  }
  return p;
}
function _3(r, e, a) {
  const {
      width: s,
      height: l
    } = e,
    u = a.x + Math.floor(s / 2),
    p = a.y + Math.floor(l / 2);
  return cr(r, ps) ? {
    x: u,
    y: a.y
  } : cr(r, jo) ? {
    x: u,
    y: a.y + l - 1
  } : cr(r, ms) ? {
    x: a.x,
    y: p
  } : cr(r, Vo) ? {
    x: a.x + s - 1,
    y: p
  } : cr(r, v3) ? {
    x: a.x,
    y: a.y
  } : cr(r, e6) ? {
    x: a.x + s - 1,
    y: a.y
  } : cr(r, t6) ? {
    x: a.x,
    y: a.y + l - 1
  } : cr(r, BC) ? {
    x: a.x + s - 1,
    y: a.y + l - 1
  } : {
    x: u,
    y: p
  };
}
function gUt(r) {
  return qTr.get(r) ?? bGt;
}
function L8r(r, e, a) {
  return gUt(r).getDimensions(e, a);
}
function D8r(r, e, a, s) {
  return gUt(r).getAttachmentPoint(e, a, s);
}
function F8r(r, e) {
  return O8r(r, e);
}