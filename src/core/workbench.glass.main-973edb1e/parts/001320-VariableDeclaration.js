var nV1,
  $Kh,
  iV1 = L({
    "elk.bundled.js"() {
      E(), GY(), Jz1(), eV1(), nV1 = gkn.exports;
    }
  }),
  HKh,
  WKh,
  rV1 = L({
    "elk.bundled.js"() {
      "use strict";

      E(), GY(), iV1(), HKh = tV1(), WKh = M3r(HKh);
    }
  }),
  GKh = {};
fa(GKh, {
  DEFAULTS: () => A9r,
  THEMES: () => cXh,
  fromShikiTheme: () => sV1,
  parseMermaid: () => O1a,
  renderMermaid: () => VXh,
  renderMermaidASCII: () => OYh,
  renderMermaidAscii: () => GXh,
  renderMermaidSVG: () => J1a,
  renderMermaidSVGAsync: () => sXh,
  renderMermaidSync: () => zXh
});
function sV1(t) {
  const e = t.colors ?? {},
    n = t.type === "dark",
    i = r => t.tokenColors?.find(s => Array.isArray(s.scope) ? s.scope.includes(r) : s.scope === r)?.settings?.foreground;
  return {
    bg: e["editor.background"] ?? (n ? "#1e1e1e" : "#ffffff"),
    fg: e["editor.foreground"] ?? (n ? "#d4d4d4" : "#333333"),
    line: e["editorLineNumber.foreground"] ?? void 0,
    accent: e.focusBorder ?? i("keyword") ?? void 0,
    muted: i("comment") ?? e["editorLineNumber.foreground"] ?? void 0,
    surface: e["editor.selectionBackground"] ?? void 0,
    border: e["editorWidget.border"] ?? void 0
  };
}
function ngi(t, e) {
  const n = [`@import url('https://fonts.googleapis.com/css2?family=${encodeURIComponent(t)}:wght@400;500;600;700&amp;display=swap');`, ...(e ? ["@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&amp;display=swap');"] : [])],
    i = `
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) ${R5e.textSec}%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) ${R5e.textMuted}%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) ${R5e.textFaint}%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) ${R5e.line}%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) ${R5e.arrow}%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) ${R5e.nodeFill}%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) ${R5e.nodeStroke}%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) ${R5e.groupHeader}%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) ${R5e.innerStroke}%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) ${R5e.keyBadge}%, var(--bg));`;
  return ["<style>", `  ${n.join(`
  `)}`, `  text { font-family: '${t}', system-ui, sans-serif; }`, ...(e ? ["  .mono { font-family: 'JetBrains Mono', 'SF Mono', 'Fira Code', ui-monospace, monospace; }"] : []), `  svg {${i}`, "  }", "</style>"].join(`
`);
}
function igi(t, e, n, i) {
  const r = [`--bg:${n.bg}`, `--fg:${n.fg}`, n.line ? `--line:${n.line}` : "", n.accent ? `--accent:${n.accent}` : "", n.muted ? `--muted:${n.muted}` : "", n.surface ? `--surface:${n.surface}` : "", n.border ? `--border:${n.border}` : ""].filter(Boolean).join(";");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${e}" width="${t}" height="${e}" style="${r}${i ? "" : ";background:var(--bg)"}">`;
}
function oV1(t) {
  return t >= 768 && t <= 879 || t >= 6832 && t <= 6911 || t >= 7616 && t <= 7679 || t >= 8400 && t <= 8447 || t >= 65056 && t <= 65071;
}
function aV1(t) {
  return t >= 4352 && t <= 4447 || t >= 11904 && t <= 12031 || t >= 12032 && t <= 12255 || t >= 12288 && t <= 12351 || t >= 12352 && t <= 12447 || t >= 12448 && t <= 12543 || t >= 12544 && t <= 12591 || t >= 12592 && t <= 12687 || t >= 12688 && t <= 12799 || t >= 12800 && t <= 13311 || t >= 13312 && t <= 19903 || t >= 19968 && t <= 40959 || t >= 44032 && t <= 55215 || t >= 63744 && t <= 64255 || t >= 65280 && t <= 65376 || t >= 65504 && t <= 65510 || t >= 131072;
}
function lV1(t) {
  return mXh.test(t);
}
function cV1(t) {
  const e = t.codePointAt(0);
  return e === void 0 || oV1(e) ? 0 : aV1(e) || lV1(t) ? 2 : t === " " ? .3 : hXh.has(t) ? 1.5 : dXh.has(t) ? 1.2 : uXh.has(t) ? .4 : pXh.has(t) ? .5 : t === "r" ? .8 : e >= 65 && e <= 90 ? 1.2 : (e >= 48 && e <= 57, 1);
}
function qKh(t, e, n) {
  const i = n >= 600 ? .6 : n >= 500 ? .57 : .54;
  let r = 0;
  for (const o of t) r += cV1(o);
  const s = e * .15;
  return r * e * i + s;
}
function Ukt(t, e, n) {
  const i = t.split(`
`),
    r = e * eSa;
  let s = 0;
  for (const o of i) {
    const a = o.replace(/<\/?(?:b|strong|i|em|u|s|del)\s*>/gi, ""),
      l = qKh(a, e, n);
    l > s && (s = l);
  }
  return {
    width: s,
    height: i.length * r,
    lines: i,
    lineHeight: r
  };
}
function XY(t) {
  return (t.startsWith('"') && t.endsWith('"') ? t.slice(1, -1) : t).replace(/<br\s*\/?>/gi, `
`).replace(/\\n/g, `
`).replace(/<\/?(?:sub|sup|small|mark)\s*>/gi, "").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(?<!\*)\*([^\s*](?:[^*]*[^\s*])?)\*(?!\*)/g, "<i>$1</i>").replace(/~~(.+?)~~/g, "<s>$1</s>");
}
function rgi(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function uV1(t) {
  const e = [];
  let n = !1,
    i = !1,
    r = !1,
    s = !1,
    o = 0;
  tSa.lastIndex = 0;
  let a;
  for (; (a = tSa.exec(t)) !== null;) {
    a.index > o && e.push({
      text: t.slice(o, a.index),
      bold: n,
      italic: i,
      underline: r,
      strikethrough: s
    }), o = a.index + a[0].length;
    const l = !!a[1];
    a[2] ? n = !l : a[3] ? i = !l : a[4] ? r = !l : a[5] && (s = !l);
  }
  return o < t.length && e.push({
    text: t.slice(o),
    bold: n,
    italic: i,
    underline: r,
    strikethrough: s
  }), e;
}
function zKh(t) {
  if (!fXh.test(t)) return rgi(t);
  const e = uV1(t);
  return e.length === 0 ? "" : e.every(i => !i.bold && !i.italic && !i.underline && !i.strikethrough) ? e.map(i => rgi(i.text)).join("") : e.map(i => {
    const r = rgi(i.text);
    if (!i.bold && !i.italic && !i.underline && !i.strikethrough) return r;
    const s = [];
    i.bold && s.push('font-weight="bold"'), i.italic && s.push('font-style="italic"');
    const o = [];
    return i.underline && o.push("underline"), i.strikethrough && o.push("line-through"), o.length && s.push(`text-decoration="${o.join(" ")}"`), `<tspan ${s.join(" ")}>${r}</tspan>`;
  }).join("");
}
function nae(t, e, n, i, r, s = .35) {
  const o = t.split(`
`);
  if (o.length === 1) {
    const u = i * s;
    return `<text x="${e}" y="${n}" ${r} dy="${u}">${zKh(t)}</text>`;
  }
  const a = i * eSa,
    l = -((o.length - 1) / 2) * a + i * s,
    c = o.map((u, d) => `<tspan x="${e}" dy="${d === 0 ? l : a}">${zKh(u)}</tspan>`).join("");
  return `<text x="${e}" y="${n}" ${r}>${c}</text>`;
}
function dV1(t, e, n, i, r, s, o, a, l) {
  const c = i + o * 2,
    u = r + o * 2,
    d = `<rect x="${e - c / 2}" y="${n - u / 2}" width="${c}" height="${u}" ${l} />`,
    h = nae(t, e, n, s, a);
  return `${d}
${h}`;
}
function O1a(t) {
  const e = t.split(`
`).map(i => i.trim()).filter(i => i.length > 0 && !i.startsWith("%%"));
  if (e.length === 0) throw new Error("Empty mermaid diagram");
  const n = e[0];
  return /^stateDiagram(-v2)?\s*$/i.test(n) ? pV1(e) : hV1(e);
}
function hV1(t) {
  const e = t[0].match(/^(?:graph|flowchart)\s+(TD|TB|LR|BT|RL)\s*$/i);
  if (!e) throw new Error(`Invalid mermaid header: "${t[0]}". Expected "graph TD", "flowchart LR", "stateDiagram-v2", etc.`);
  const i = {
      direction: e[1].toUpperCase(),
      nodes: new Map(),
      edges: [],
      subgraphs: [],
      classDefs: new Map(),
      classAssignments: new Map(),
      nodeStyles: new Map(),
      linkStyles: new Map()
    },
    r = [];
  for (let s = 1; s < t.length; s++) {
    const o = t[s],
      a = o.match(/^classDef\s+(\w+)\s+(.+)$/);
    if (a) {
      const p = a[1],
        f = a[2],
        g = b9r(f);
      i.classDefs.set(p, g);
      continue;
    }
    const l = o.match(/^class\s+([\w,-]+)\s+(\w+)$/);
    if (l) {
      const p = l[1].split(",").map(g => g.trim()),
        f = l[2];
      for (const g of p) i.classAssignments.set(g, f);
      continue;
    }
    const c = o.match(/^style\s+([\w,-]+)\s+(.+)$/);
    if (c) {
      const p = c[1].split(",").map(g => g.trim()),
        f = b9r(c[2]);
      for (const g of p) i.nodeStyles.set(g, {
        ...i.nodeStyles.get(g),
        ...f
      });
      continue;
    }
    const u = o.match(/^linkStyle\s+(default|[\d,\s]+)\s+(.+)$/);
    if (u) {
      const p = u[1].trim(),
        f = b9r(u[2]);
      if (p === "default") i.linkStyles.set("default", {
        ...i.linkStyles.get("default"),
        ...f
      });else {
        const g = p.split(",").map(_ => parseInt(_.trim(), 10));
        for (const _ of g) isNaN(_) || i.linkStyles.set(_, {
          ...i.linkStyles.get(_),
          ...f
        });
      }
      continue;
    }
    const d = o.match(/^direction\s+(TD|TB|LR|BT|RL)\s*$/i);
    if (d && r.length > 0) {
      r[r.length - 1].direction = d[1].toUpperCase();
      continue;
    }
    const h = o.match(/^subgraph\s+(.+)$/);
    if (h) {
      const p = h[1].trim(),
        f = p.match(/^([\w-]+)\s*\[(.+)\]$/);
      let g, _;
      f ? (g = f[1], _ = XY(f[2])) : (_ = XY(p), g = p.replace(/\s+/g, "_").replace(/[^\w]/g, ""));
      const b = {
        id: g,
        label: _,
        nodeIds: [],
        children: []
      };
      r.push(b);
      continue;
    }
    if (o === "end") {
      const p = r.pop();
      p && (r.length > 0 ? r[r.length - 1].children.push(p) : i.subgraphs.push(p));
      continue;
    }
    mV1(o, i, r);
  }
  return i;
}
function pV1(t) {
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
    n = [],
    i = new Set();
  let r = 0,
    s = 0;
  for (let o = 1; o < t.length; o++) {
    const a = t[o],
      l = a.match(/^direction\s+(TD|TB|LR|BT|RL)\s*$/i);
    if (l) {
      n.length > 0 ? n[n.length - 1].direction = l[1].toUpperCase() : e.direction = l[1].toUpperCase();
      continue;
    }
    const c = a.match(/^linkStyle\s+(default|[\d,\s]+)\s+(.+)$/);
    if (c) {
      const f = c[1].trim(),
        g = b9r(c[2]);
      if (f === "default") e.linkStyles.set("default", {
        ...e.linkStyles.get("default"),
        ...g
      });else {
        const _ = f.split(",").map(b => parseInt(b.trim(), 10));
        for (const b of _) isNaN(b) || e.linkStyles.set(b, {
          ...e.linkStyles.get(b),
          ...g
        });
      }
      continue;
    }
    const u = a.match(/^state\s+(?:"([^"]+)"\s+as\s+)?([\w\p{L}]+)\s*\{$/u);
    if (u) {
      const f = u[1] ?? u[2],
        g = u[2],
        _ = {
          id: g,
          label: f,
          nodeIds: [],
          children: []
        };
      n.push(_), i.add(g), e.nodes.delete(g);
      continue;
    }
    if (a === "}") {
      const f = n.pop();
      f && (n.length > 0 ? n[n.length - 1].children.push(f) : e.subgraphs.push(f));
      continue;
    }
    const d = a.match(/^state\s+"([^"]+)"\s+as\s+([\w\p{L}]+)\s*$/u);
    if (d) {
      const f = XY(d[1]),
        g = d[2];
      sgi(e, n, {
        id: g,
        label: f,
        shape: "rounded"
      });
      continue;
    }
    const h = a.match(/^(\[\*\]|[\w\p{L}-]+)\s*(-->)\s*(\[\*\]|[\w\p{L}-]+)(?:\s*:\s*(.+))?$/u);
    if (h) {
      let f = h[1],
        g = h[3];
      const _ = h[4]?.trim(),
        b = _ ? XY(_) : void 0;
      f === "[*]" ? (r++, f = `_start${r > 1 ? r : ""}`, sgi(e, n, {
        id: f,
        label: "",
        shape: "state-start"
      })) : i.has(f) || VKh(e, n, f), g === "[*]" ? (s++, g = `_end${s > 1 ? s : ""}`, sgi(e, n, {
        id: g,
        label: "",
        shape: "state-end"
      })) : i.has(g) || VKh(e, n, g), e.edges.push({
        source: f,
        target: g,
        label: b,
        style: "solid",
        hasArrowStart: !1,
        hasArrowEnd: !0
      });
      continue;
    }
    const p = a.match(/^([\w\p{L}-]+)\s*:\s*(.+)$/u);
    if (p) {
      const f = p[1],
        g = XY(p[2].trim());
      sgi(e, n, {
        id: f,
        label: g,
        shape: "rounded"
      });
      continue;
    }
  }
  return e;
}
function sgi(t, e, n) {
  if (!t.nodes.has(n.id) && t.nodes.set(n.id, n), e.length > 0) {
    const r = e[e.length - 1];
    r.nodeIds.includes(n.id) || r.nodeIds.push(n.id);
  }
}
function VKh(t, e, n) {
  if (!t.nodes.has(n)) sgi(t, e, {
    id: n,
    label: n,
    shape: "rounded"
  });else if (e.length > 0) {
    const i = e[e.length - 1];
    i.nodeIds.includes(n) || i.nodeIds.push(n);
  }
}
function b9r(t) {
  const e = t.replace(/;\s*$/, ""),
    n = {};
  for (const i of e.split(",")) {
    const r = i.indexOf(":");
    if (r > 0) {
      const s = i.slice(0, r).trim(),
        o = i.slice(r + 1).trim();
      s && o && (n[s] = o);
    }
  }
  return n;
}
function mV1(t, e, n) {
  let i = t.trim();
  const r = KKh(i, e, n);
  if (!r || r.ids.length === 0) return;
  i = r.remaining.trim();
  let s = r.ids;
  for (; i.length > 0;) {
    let o, a, l, c;
    const u = i.match(gXh);
    if (u) {
      o = !!u[1];
      const h = u[2],
        p = u[3]?.trim();
      c = p ? XY(p) : void 0, i = i.slice(u[0].length).trim(), a = gV1(h), l = h.endsWith(">");
    } else {
      const h = i.match(vXh);
      if (!h) break;
      o = !!h[1];
      const p = h[3].trim();
      c = p ? XY(p) : void 0;
      const f = h[2],
        g = h[4];
      i = i.slice(h[0].length).trim(), a = vV1(f, g), l = g.endsWith(">");
    }
    const d = KKh(i, e, n);
    if (!d || d.ids.length === 0) break;
    i = d.remaining.trim();
    for (const h of s) for (const p of d.ids) e.edges.push({
      source: h,
      target: p,
      label: c,
      style: a,
      hasArrowStart: o,
      hasArrowEnd: l
    });
    s = d.ids;
  }
}
function KKh(t, e, n) {
  const i = YKh(t, e, n);
  if (!i) return null;
  const r = [i.id];
  let s = i.remaining.trim();
  for (; s.startsWith("&");) {
    s = s.slice(1).trim();
    const o = YKh(s, e, n);
    if (!o) break;
    r.push(o.id), s = o.remaining.trim();
  }
  return {
    ids: r,
    remaining: s
  };
}
function YKh(t, e, n) {
  let i = null,
    r = t;
  for (const {
    regex: o,
    shape: a
  } of _Xh) {
    const l = t.match(o);
    if (l) {
      i = l[1];
      const c = XY(l[2]);
      XKh(e, n, {
        id: i,
        label: c,
        shape: a
      }), r = t.slice(l[0].length);
      break;
    }
  }
  if (i === null) {
    const o = t.match(bXh);
    o && (i = o[1], e.nodes.has(i) || XKh(e, n, {
      id: i,
      label: i,
      shape: "rectangle"
    }), r = t.slice(o[0].length));
  }
  if (i === null) return null;
  const s = r.match(yXh);
  return s && (e.classAssignments.set(i, s[1]), r = r.slice(s[0].length)), {
    id: i,
    remaining: r
  };
}
function XKh(t, e, n) {
  !t.nodes.has(n.id) && t.nodes.set(n.id, n), fV1(e, n.id);
}
function fV1(t, e) {
  if (t.length > 0) {
    const n = t[t.length - 1];
    n.nodeIds.includes(e) || n.nodeIds.push(e);
  }
}
function gV1(t) {
  return t === "-.->" || t === "-.-" ? "dotted" : t === "==>" || t === "===" ? "thick" : "solid";
}
function vV1(t, e) {
  return t === "-." || e === ".->" || e === "-.-" ? "dotted" : t === "==" || e === "==>" || e === "===" ? "thick" : "solid";
}
function QKh(t, e) {
  return t.x === e.x && t.y === e.y;
}
function F1a(t, e) {
  return t.x === e.x && t.y === e.y;
}
function y9r(t, e) {
  return {
    x: t.x + e.x,
    y: t.y + e.y
  };
}
function jkt(t) {
  return `${t.x},${t.y}`;
}
function _V1() {
  const t = globalThis.process;
  if (t) {
    if (!t.stdout?.isTTY) return "none";
    const e = t.env?.COLORTERM?.toLowerCase() ?? "",
      n = t.env?.TERM?.toLowerCase() ?? "";
    return e === "truecolor" || e === "24bit" ? "truecolor" : n.includes("256color") || n.includes("256") ? "ansi256" : n && n !== "dumb" ? "ansi16" : "none";
  }
  return typeof document < "u" ? "html" : "none";
}
function B1a(t) {
  const e = t.replace("#", "");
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
function ZKh(t) {
  const {
    r: e,
    g: n,
    b: i
  } = B1a(t);
  return `${hgi}38;2;${e};${n};${i}m`;
}
function bV1(t, e, n) {
  const i = (t + e + n) / 3;
  if (Math.max(Math.abs(t - i), Math.abs(e - i), Math.abs(n - i)) < 10) {
    const c = Math.round(i / 255 * 23);
    return 232 + Math.min(23, Math.max(0, c));
  }
  const s = c => c < 48 ? 0 : c < 115 ? 1 : Math.min(5, Math.floor((c - 35) / 40)),
    o = s(t),
    a = s(e),
    l = s(n);
  return 16 + 36 * o + 6 * a + l;
}
function JKh(t) {
  const {
      r: e,
      g: n,
      b: i
    } = B1a(t),
    r = bV1(e, n, i);
  return `${hgi}38;5;${r}m`;
}
function eYh(t) {
  const {
      r: e,
      g: n,
      b: i
    } = B1a(t),
    r = .299 * e + .587 * n + .114 * i,
    s = r > 100 ? 0 : 60;
  let o;
  return e > 180 && n < 100 && i < 100 ? o = 31 : n > 180 && e < 100 && i < 100 ? o = 32 : e > 150 && n > 150 && i < 100 ? o = 33 : i > 180 && e < 100 && n < 100 ? o = 34 : e > 150 && i > 150 && n < 100 ? o = 35 : n > 150 && i > 150 && e < 100 ? o = 36 : r > 200 ? o = 37 : r < 50 ? o = 30 : o = 37, `${hgi}${o + s}m`;
}
function tYh(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function nYh(t, e) {
  return `<span style="color:${t}">${tYh(e)}</span>`;
}
function iYh(t, e) {
  switch (t) {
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
function U1a(t, e, n) {
  if (n === "none") return "";
  const i = iYh(t, e);
  switch (n) {
    case "truecolor":
      return ZKh(i);
    case "ansi256":
      return JKh(i);
    case "ansi16":
      return eYh(i);
    default:
      return "";
  }
}
function yV1(t, e, n, i) {
  if (i === "none") return t.join("");
  if (i === "html") return SV1(t, e, n);
  let r = "",
    s = null,
    o = "";
  for (let a = 0; a < t.length; a++) {
    const l = t[a],
      c = e[a] ?? null;
    if (l === " ") {
      o.length > 0 && (s !== null ? r += U1a(s, n, i) + o + pgi : r += o, o = "", s = null), r += l;
      continue;
    }
    if (c === s) {
      o += l;
      continue;
    }
    o.length > 0 && (s !== null ? r += U1a(s, n, i) + o + pgi : r += o), o = l, s = c;
  }
  return o.length > 0 && s !== null ? r += U1a(s, n, i) + o + pgi : o.length > 0 && (r += o), r;
}
function SV1(t, e, n) {
  let i = "",
    r = null,
    s = "";
  const o = () => {
    s.length !== 0 && (r !== null ? i += nYh(iYh(r, n), s) : i += tYh(s), s = "", r = null);
  };
  for (let a = 0; a < t.length; a++) {
    const l = t[a],
      c = e[a] ?? null;
    if (l === " ") {
      o(), i += " ";
      continue;
    }
    if (c === r) {
      s += l;
      continue;
    }
    o(), s = l, r = c;
  }
  return o(), i;
}
function j1a(t, e, n) {
  if (n === "none" || t.length === 0) return t;
  if (n === "html") return nYh(e, t);
  let i;
  switch (n) {
    case "truecolor":
      i = ZKh(e);
      break;
    case "ansi256":
      i = JKh(e);
      break;
    case "ansi16":
      i = eYh(e);
      break;
    default:
      return t;
  }
  return `${i}${t}${pgi}`;
}
function QY(t, e) {
  const n = [];
  for (let i = 0; i <= t; i++) {
    const r = [];
    for (let s = 0; s <= e; s++) r.push(" ");
    n.push(r);
  }
  return n;
}
function GZ(t) {
  const [e, n] = lgi(t);
  return QY(e, n);
}
function ogi(t, e) {
  const n = [];
  for (let i = 0; i <= t; i++) {
    const r = [];
    for (let s = 0; s <= e; s++) r.push(null);
    n.push(r);
  }
  return n;
}
function I$t(t, e, n) {
  const i = t.length - 1,
    r = (t[0]?.length ?? 1) - 1,
    s = Math.max(e, i),
    o = Math.max(n, r),
    a = ogi(s, o);
  for (let l = 0; l < a.length; l++) for (let c = 0; c < a[0].length; c++) l < t.length && c < t[0].length && (a[l][c] = t[l][c]);
  return t.length = 0, t.push(...a), t;
}
function agi(t, e, n, i) {
  (e >= t.length || n >= (t[0]?.length ?? 0)) && I$t(t, e, n), t[e][n] = i;
}
function lgi(t) {
  return [t.length - 1, (t[0]?.length ?? 1) - 1];
}
function $kt(t, e, n) {
  const [i, r] = lgi(t),
    s = Math.max(e, i),
    o = Math.max(n, r),
    a = QY(s, o);
  for (let l = 0; l < a.length; l++) for (let c = 0; c < a[0].length; c++) l < t.length && c < t[0].length && (a[l][c] = t[l][c]);
  return t.length = 0, t.push(...a), t;
}
function rYh(t) {
  return kXh.has(t);
}
function sYh(t) {
  return /^[a-zA-Z0-9]$/.test(t);
}
function kV1(t, e) {
  return wXh[t]?.[e] ?? t;
}
function HWe(t, e, n, ...i) {
  let [r, s] = lgi(t);
  for (const a of i) {
    const [l, c] = lgi(a);
    r = Math.max(r, l + e.x), s = Math.max(s, c + e.y);
  }
  const o = QY(r, s);
  for (let a = 0; a <= r; a++) for (let l = 0; l <= s; l++) a < t.length && l < t[0].length && (o[a][l] = t[a][l]);
  for (const a of i) for (let l = 0; l < a.length; l++) for (let c = 0; c < a[0].length; c++) {
    const u = a[l][c];
    if (u !== " ") {
      const d = l + e.x,
        h = c + e.y,
        p = o[d][h];
      !n && rYh(u) && rYh(p) ? o[d][h] = kV1(p, u) : sYh(p) && sYh(u) || (o[d][h] = u);
    }
  }
  return o;
}
function S9r(t, e) {
  const [n, i] = lgi(t),
    r = [],
    s = e?.roleCanvas,
    o = e?.colorMode ?? "none",
    a = e?.theme ?? nSa;
  for (let l = 0; l <= i; l++) if (o === "none" || !s) {
    let c = "";
    for (let u = 0; u <= n; u++) c += t[u][l];
    r.push(c);
  } else {
    const c = [],
      u = [];
    for (let d = 0; d <= n; d++) c.push(t[d][l]), u.push(s[d]?.[l] ?? null);
    r.push(yV1(c, u, a, o));
  }
  return r.join(`
`);
}
function wV1(t) {
  for (const e of t) e.reverse();
  for (const e of t) for (let n = 0; n < e.length; n++) {
    const i = CXh[e[n]];
    i && (e[n] = i);
  }
  return t;
}
function CV1(t) {
  for (const e of t) e.reverse();
  return t;
}
function TV1(t, e, n, i = !1) {
  $kt(t, e.x + n.length, e.y);
  for (let r = 0; r < n.length; r++) {
    const s = e.x + r,
      o = t[s][e.y];
    (i || o === " ") && (t[s][e.y] = n[r]);
  }
}
function EV1(t, e, n) {
  let i = 0,
    r = 0;
  for (const s of e.values()) i += s;
  for (const s of n.values()) r += s;
  $kt(t, i - 1, r - 1);
}
function IV1(t, e, n) {
  let i = 0,
    r = 0;
  for (const s of e.values()) i += s;
  for (const s of n.values()) r += s;
  I$t(t, i - 1, r - 1);
}
function xV1(t, e) {
  const n = new Map();
  let i = 0;
  for (const [a, l] of t.nodes) {
    const c = {
      name: a,
      displayLabel: l.label,
      shape: l.shape,
      index: i,
      gridCoord: null,
      drawingCoord: null,
      drawing: null,
      drawn: !1,
      styleClassName: "",
      styleClass: SXh
    };
    n.set(a, c), i++;
  }
  const r = [...n.values()],
    s = [];
  for (const a of t.edges) {
    const l = n.get(a.source),
      c = n.get(a.target);
    !l || !c || s.push({
      from: l,
      to: c,
      text: a.label ?? "",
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
      style: a.style,
      hasArrowStart: a.hasArrowStart,
      hasArrowEnd: a.hasArrowEnd
    });
  }
  const o = [];
  for (const a of t.subgraphs) oYh(a, null, n, o);
  AV1(t.subgraphs, o, n, t);
  for (const [a, l] of t.classAssignments) {
    const c = n.get(a),
      u = t.classDefs.get(l);
    c && u && (c.styleClassName = l, c.styleClass = {
      name: l,
      styles: u
    });
  }
  return {
    nodes: r,
    edges: s,
    canvas: QY(0, 0),
    roleCanvas: ogi(0, 0),
    grid: new Map(),
    columnWidth: new Map(),
    rowHeight: new Map(),
    subgraphs: o,
    config: e,
    offsetX: 0,
    offsetY: 0,
    bundles: []
  };
}
function oYh(t, e, n, i) {
  let r;
  t.direction && (r = t.direction === "LR" || t.direction === "RL" ? "LR" : "TD");
  const s = {
    name: t.label,
    nodes: [],
    parent: e,
    children: [],
    minX: 0,
    minY: 0,
    maxX: 0,
    maxY: 0,
    direction: r
  };
  for (const o of t.nodeIds) {
    const a = n.get(o);
    a && s.nodes.push(a);
  }
  i.push(s);
  for (const o of t.children) {
    const a = oYh(o, s, n, i);
    s.children.push(a);
    for (const l of a.nodes) s.nodes.includes(l) || s.nodes.push(l);
  }
  return s;
}
function AV1(t, e, n, i) {
  const r = new Map();
  PV1(t, e, r);
  const s = new Map();
  function o(a) {
    const l = r.get(a);
    if (l) {
      for (const c of a.children) o(c);
      for (const c of a.nodeIds) s.has(c) || s.set(c, l);
    }
  }
  for (const a of t) o(a);
  for (const a of e) a.nodes = a.nodes.filter(l => {
    let c;
    for (const [d, h] of n) if (h === l) {
      c = d;
      break;
    }
    if (!c) return !1;
    const u = s.get(c);
    return u ? RV1(a, u) : !0;
  });
}
function RV1(t, e) {
  let n = e;
  for (; n !== null;) {
    if (n === t) return !0;
    n = n.parent;
  }
  return !1;
}
function PV1(t, e, n) {
  const i = [];
  function r(s) {
    for (const o of s) i.push(o), r(o.children);
  }
  r(t);
  for (let s = 0; s < i.length && s < e.length; s++) n.set(i[s], e[s]);
}
function MV1(t, e) {
  const n = Math.abs(t.x - e.x),
    i = Math.abs(t.y - e.y);
  return n === 0 || i === 0 ? n + i : n + i + 1;
}
function DV1(t, e) {
  return e.x < 0 || e.y < 0 ? !1 : !t.has(jkt(e));
}
function vkn(t, e, n) {
  const i = new TXh();
  i.push({
    coord: e,
    priority: 0
  });
  const r = new Map();
  r.set(jkt(e), 0);
  const s = new Map();
  for (s.set(jkt(e), null); i.length > 0;) {
    const o = i.pop().coord;
    if (QKh(o, n)) {
      const l = [];
      let c = o;
      for (; c !== null;) l.unshift(c), c = s.get(jkt(c)) ?? null;
      return l;
    }
    const a = r.get(jkt(o));
    for (const l of EXh) {
      const c = {
        x: o.x + l.x,
        y: o.y + l.y
      };
      if (!DV1(t, c) && !QKh(c, n)) continue;
      const u = a + 1,
        d = jkt(c),
        h = r.get(d);
      if (h === void 0 || u < h) {
        r.set(d, u);
        const p = u + MV1(c, n);
        i.push({
          coord: c,
          priority: p
        }), s.set(d, o);
      }
    }
  }
  return null;
}
function Hkt(t) {
  if (t.length <= 2) return t;
  const e = new Set();
  let n = t[0],
    i = t[1];
  for (let r = 2; r < t.length; r++) {
    const s = t[r],
      o = i.x - n.x,
      a = i.y - n.y,
      l = s.x - i.x,
      c = s.y - i.y;
    o === l && a === c && e.add(r - 1), n = i, i = s;
  }
  return t.filter((r, s) => !e.has(s));
}
function k9r(t) {
  return t === wS ? Ny : t === Ny ? wS : t === CS ? v1 : t === v1 ? CS : t === d2e ? h2e : t === Z0e ? P5e : t === P5e ? Z0e : t === h2e ? d2e : qkt;
}
function bc(t, e) {
  return t.x === e.x && t.y === e.y;
}
function iae(t, e) {
  return t.x === e.x ? t.y < e.y ? Ny : wS : t.y === e.y ? t.x < e.x ? v1 : CS : t.x < e.x ? t.y < e.y ? P5e : d2e : t.y < e.y ? h2e : Z0e;
}
function NV1(t) {
  return t === "LR" ? [v1, Ny, Ny, v1] : [Ny, v1, v1, Ny];
}
function LV1(t, e) {
  if (t.from === t.to) return NV1(e);
  const n = iae(t.from.gridCoord, t.to.gridCoord);
  let i, r, s, o;
  const a = e === "LR" ? bc(n, CS) || bc(n, Z0e) || bc(n, h2e) : bc(n, wS) || bc(n, Z0e) || bc(n, d2e);
  return bc(n, P5e) ? e === "LR" ? (i = Ny, r = CS, s = v1, o = wS) : (i = v1, r = wS, s = Ny, o = CS) : bc(n, d2e) ? e === "LR" ? (i = wS, r = CS, s = v1, o = Ny) : (i = v1, r = Ny, s = wS, o = CS) : bc(n, h2e) ? e === "LR" ? (i = Ny, r = Ny, s = CS, o = wS) : (i = CS, r = wS, s = Ny, o = v1) : bc(n, Z0e) ? e === "LR" ? (i = Ny, r = Ny, s = CS, o = Ny) : (i = v1, r = v1, s = wS, o = v1) : a ? e === "LR" && bc(n, CS) ? (i = Ny, r = Ny, s = CS, o = v1) : e === "TD" && bc(n, wS) ? (i = v1, r = v1, s = wS, o = Ny) : (i = n, r = k9r(n), s = n, o = k9r(n)) : (i = n, r = k9r(n), s = n, o = k9r(n)), [i, r, s, o];
}
function OV1(t, e) {
  const n = S_e(t, e.from),
    i = S_e(t, e.to),
    r = n && n === i && n.direction ? n.direction : t.config.graphDirection,
    [s, o, a, l] = LV1(e, r),
    c = y9r(e.from.gridCoord, s),
    u = y9r(e.to.gridCoord, o);
  let d = vkn(t.grid, c, u);
  const h = y9r(e.from.gridCoord, a),
    p = y9r(e.to.gridCoord, l);
  let f = vkn(t.grid, h, p);
  if (d !== null && f !== null) {
    d = Hkt(d), f = Hkt(f), d.length <= f.length ? (e.startDir = s, e.endDir = o, e.path = d) : (e.startDir = a, e.endDir = l, e.path = f);
    return;
  }
  if (d !== null) {
    e.startDir = s, e.endDir = o, e.path = Hkt(d);
    return;
  }
  if (f !== null) {
    e.startDir = a, e.endDir = l, e.path = Hkt(f);
    return;
  }
  e.startDir = s, e.endDir = o, e.path = [c, u];
}
function aYh(t, e) {
  if (e.text.length === 0) return;
  const n = e.text.length,
    i = e.path.length,
    r = t.config.graphDirection === "TD",
    s = [];
  for (let h = 1; h < i; h++) {
    const p = e.path[h - 1],
      f = e.path[h],
      g = [p, f],
      _ = FV1(t, g),
      b = p.x === f.x;
    s.push({
      line: g,
      width: _,
      index: h,
      isVertical: b
    });
  }
  const o = s.filter(h => h.width >= n && h.index > 1);
  let a;
  if (o.length > 0) o.sort((h, p) => p.index - h.index), a = o[0].line;else {
    const h = s.filter(p => p.width >= n);
    h.length > 0 ? (h.sort((p, f) => f.index - p.index), a = h[0].line) : (s.sort((p, f) => f.width - p.width), a = s[0]?.line ?? [e.path[0], e.path[1]]);
  }
  const l = Math.min(a[0].x, a[1].x),
    c = Math.max(a[0].x, a[1].x),
    u = l + Math.floor((c - l) / 2),
    d = t.columnWidth.get(u) ?? 0;
  t.columnWidth.set(u, Math.max(d, n + 2)), e.labelLine = [a[0], a[1]];
}
function FV1(t, e) {
  let n = 0;
  const i = Math.min(e[0].x, e[1].x),
    r = Math.max(e[0].x, e[1].x);
  for (let s = i; s <= r; s++) n += t.columnWidth.get(s) ?? 0;
  return n;
}
function BV1(t) {
  if (t.config.graphDirection !== "TD") return [];
  const e = [],
    n = new Set(),
    i = new Map();
  for (const s of t.edges) {
    if (s.from === s.to) continue;
    const o = i.get(s.to) ?? [];
    o.push(s), i.set(s.to, o);
  }
  for (const [s, o] of i) {
    if (o.length < 2 || !lYh(o, t) || o.some(l => n.has(l))) continue;
    const a = {
      type: "fan-in",
      edges: [...o],
      sharedNode: s,
      otherNodes: o.map(l => l.from),
      junctionPoint: null,
      sharedPath: [],
      junctionDir: qkt,
      sharedNodeDir: qkt
    };
    for (const l of o) l.bundle = a, n.add(l);
    e.push(a);
  }
  const r = new Map();
  for (const s of t.edges) {
    if (s.from === s.to || n.has(s)) continue;
    const o = r.get(s.from) ?? [];
    o.push(s), r.set(s.from, o);
  }
  for (const [s, o] of r) {
    if (o.length < 2 || !lYh(o, t)) continue;
    const a = {
      type: "fan-out",
      edges: [...o],
      sharedNode: s,
      otherNodes: o.map(l => l.to),
      junctionPoint: null,
      sharedPath: [],
      junctionDir: qkt,
      sharedNodeDir: qkt
    };
    for (const l of o) l.bundle = a, n.add(l);
    e.push(a);
  }
  return e;
}
function lYh(t, e) {
  if (t.length < 2) return !1;
  const n = t[0].style,
    i = S_e(e, t[0].from),
    r = S_e(e, t[0].to);
  for (const s of t) {
    if (s.style !== n || s.text.length > 0) return !1;
    const o = S_e(e, s.from),
      a = S_e(e, s.to);
    if (o !== i || a !== r || o !== a) return !1;
  }
  return !0;
}
function UV1(t, e) {
  const n = t.config.graphDirection,
    i = e.sharedNode.gridCoord,
    r = e.otherNodes.map(s => s.gridCoord);
  if (e.type === "fan-in") {
    const s = Math.min(...r.map(c => c.x)),
      o = Math.max(...r.map(c => c.x)),
      a = Math.min(...r.map(c => c.y)),
      l = Math.max(...r.map(c => c.y));
    if (n === "TD") {
      const c = i.y - 1,
        u = Math.floor((s + o) / 2) + 1;
      return {
        x: i.x + 1,
        y: c
      };
    } else {
      const c = i.x - 1,
        u = i.y + 1;
      return {
        x: c,
        y: u
      };
    }
  } else {
    const s = Math.min(...r.map(c => c.x)),
      o = Math.max(...r.map(c => c.x)),
      a = Math.min(...r.map(c => c.y)),
      l = Math.max(...r.map(c => c.y));
    if (n === "TD") {
      const c = i.y + 3;
      return {
        x: i.x + 1,
        y: c
      };
    } else {
      const c = i.x + 3,
        u = i.y + 1;
      return {
        x: c,
        y: u
      };
    }
  }
}
function jV1(t, e) {
  const n = t.config.graphDirection;
  e.junctionPoint = UV1(t, e);
  const i = e.junctionPoint;
  if (e.type === "fan-in") {
    e.junctionDir = n === "TD" ? wS : CS, e.sharedNodeDir = n === "TD" ? Ny : v1;
    const r = e.sharedNode.gridCoord,
      s = n === "TD" ? {
        x: r.x + 1,
        y: r.y
      } : {
        x: r.x,
        y: r.y + 1
      },
      o = vkn(t.grid, i, s);
    e.sharedPath = o ? Hkt(o) : [i, s];
    for (const a of e.edges) {
      const l = a.from.gridCoord,
        c = n === "TD" ? {
          x: l.x + 1,
          y: l.y + 2
        } : {
          x: l.x + 2,
          y: l.y + 1
        },
        u = vkn(t.grid, c, i);
      a.pathToJunction = u ? Hkt(u) : [c, i], a.startDir = n === "TD" ? Ny : v1, a.endDir = n === "TD" ? wS : CS, a.path = [...a.pathToJunction, ...e.sharedPath.slice(1)];
    }
  } else {
    e.junctionDir = n === "TD" ? Ny : v1, e.sharedNodeDir = n === "TD" ? wS : CS;
    const r = e.sharedNode.gridCoord,
      s = n === "TD" ? {
        x: r.x + 1,
        y: r.y + 2
      } : {
        x: r.x + 2,
        y: r.y + 1
      },
      o = vkn(t.grid, s, i);
    e.sharedPath = o ? Hkt(o) : [s, i];
    for (const a of e.edges) {
      const l = a.to.gridCoord,
        c = n === "TD" ? {
          x: l.x + 1,
          y: l.y
        } : {
          x: l.x,
          y: l.y + 1
        },
        u = vkn(t.grid, i, c);
      a.pathToJunction = u ? Hkt(u) : [i, c], a.startDir = n === "TD" ? Ny : v1, a.endDir = n === "TD" ? wS : CS, a.path = [...e.sharedPath, ...a.pathToJunction.slice(1)];
    }
  }
}
function $V1(t) {
  for (const e of t.bundles) jV1(t, e);
}
function t$(t) {
  return t.split(`
`);
}
function $1a(t) {
  const e = t$(t);
  return Math.max(...e.map(n => n.length), 0);
}
function cYh(t) {
  return t$(t).length;
}
function WWe(t, e) {
  const n = iSa[t] ?? iSa.rectangle;
  return e ? n.ascii : n.unicode;
}
function Trt(t, e) {
  const n = t$(t),
    i = Math.max(...n.map(u => u.length), 0),
    r = n.length,
    s = 2 * e.padding + i,
    o = s + 2,
    a = r + 2 * e.padding,
    l = a % 2 === 0 ? a + 1 : a,
    c = l + 2;
  return {
    width: o,
    height: c,
    labelArea: {
      x: 1 + e.padding,
      y: 1 + e.padding,
      width: i,
      height: r
    },
    gridColumns: [1, s, 1],
    gridRows: [1, l, 1]
  };
}
function Ert(t, e, n, i) {
  const {
      width: r,
      height: s
    } = e,
    o = QY(r - 1, s - 1),
    a = {
      x: 0,
      y: 0
    },
    l = {
      x: r - 1,
      y: s - 1
    },
    c = i ? "-" : "\u2500",
    u = i ? "|" : "\u2502";
  for (let _ = a.x + 1; _ < l.x; _++) o[_][a.y] = c, o[_][l.y] = c;
  for (let _ = a.y + 1; _ < l.y; _++) o[a.x][_] = u, o[l.x][_] = u;
  o[a.x][a.y] = n.tl, o[l.x][a.y] = n.tr, o[a.x][l.y] = n.bl, o[l.x][l.y] = n.br;
  const d = t$(t),
    h = r - 1,
    p = s - 1,
    g = Math.floor(p / 2) - Math.floor((d.length - 1) / 2);
  for (let _ = 0; _ < d.length; _++) {
    const b = d[_],
      y = Math.floor(h / 2) - Math.ceil(b.length / 2) + 1;
    for (let S = 0; S < b.length; S++) {
      const k = y + S,
        w = g + _;
      k >= 0 && k < o.length && w >= 0 && w < o[0].length && (o[k][w] = b[S]);
    }
  }
  return o;
}
function u2e(t, e, n) {
  const {
      width: i,
      height: r
    } = e,
    s = n.x + Math.floor(i / 2),
    o = n.y + Math.floor(r / 2);
  return bc(t, wS) ? {
    x: s,
    y: n.y
  } : bc(t, Ny) ? {
    x: s,
    y: n.y + r - 1
  } : bc(t, CS) ? {
    x: n.x,
    y: o
  } : bc(t, v1) ? {
    x: n.x + i - 1,
    y: o
  } : bc(t, Z0e) ? {
    x: n.x,
    y: n.y
  } : bc(t, d2e) ? {
    x: n.x + i - 1,
    y: n.y
  } : bc(t, h2e) ? {
    x: n.x,
    y: n.y + r - 1
  } : bc(t, P5e) ? {
    x: n.x + i - 1,
    y: n.y + r - 1
  } : {
    x: s,
    y: o
  };
}
function uYh(t) {
  return jXh.get(t) ?? rSa;
}
function HV1(t, e, n) {
  return uYh(t).getDimensions(e, n);
}
function WV1(t, e, n, i) {
  return uYh(t).getAttachmentPoint(e, n, i);
}
function GV1(t, e) {
  return qV1(t, e);
}