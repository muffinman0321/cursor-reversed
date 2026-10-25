var $2f,
  ojl,
  H2f = W({
    "elk.bundled.js"() {
      I(), N$(), F2f(), B2f(), $2f = u8t.exports;
    }
  }),
  ajl,
  cjl,
  W2f = W({
    "elk.bundled.js"() {
      "use strict";

      I(), N$(), H2f(), ajl = U2f(), cjl = Yxi(ajl);
    }
  }),
  ljl = {};
rc(ljl, {
  DEFAULTS: () => H2i,
  THEMES: () => xVl,
  fromShikiTheme: () => G2f,
  parseMermaid: () => NMs,
  renderMermaid: () => hql,
  renderMermaidASCII: () => tVl,
  renderMermaidAscii: () => lql,
  renderMermaidSVG: () => QMs,
  renderMermaidSVGAsync: () => CVl,
  renderMermaidSync: () => dql
});
function G2f(e) {
  const t = e.colors ?? {},
    n = e.type === "dark",
    i = r => e.tokenColors?.find(s => Array.isArray(s.scope) ? s.scope.includes(r) : s.scope === r)?.settings?.foreground;
  return {
    bg: t["editor.background"] ?? (n ? "#1e1e1e" : "#ffffff"),
    fg: t["editor.foreground"] ?? (n ? "#d4d4d4" : "#333333"),
    line: t["editorLineNumber.foreground"] ?? void 0,
    accent: t.focusBorder ?? i("keyword") ?? void 0,
    muted: i("comment") ?? t["editorLineNumber.foreground"] ?? void 0,
    surface: t["editor.selectionBackground"] ?? void 0,
    border: t["editorWidget.border"] ?? void 0
  };
}
function vIn(e, t) {
  const n = [`@import url('https://fonts.googleapis.com/css2?family=${encodeURIComponent(e)}:wght@400;500;600;700&amp;display=swap');`, ...(t ? ["@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&amp;display=swap');"] : [])],
    i = `
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) ${c1e.textSec}%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) ${c1e.textMuted}%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) ${c1e.textFaint}%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) ${c1e.line}%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) ${c1e.arrow}%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) ${c1e.nodeFill}%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) ${c1e.nodeStroke}%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) ${c1e.groupHeader}%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) ${c1e.innerStroke}%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) ${c1e.keyBadge}%, var(--bg));`;
  return ["<style>", `  ${n.join(`
  `)}`, `  text { font-family: '${e}', system-ui, sans-serif; }`, ...(t ? ["  .mono { font-family: 'JetBrains Mono', 'SF Mono', 'Fira Code', ui-monospace, monospace; }"] : []), `  svg {${i}`, "  }", "</style>"].join(`
`);
}
function _In(e, t, n, i) {
  const r = [`--bg:${n.bg}`, `--fg:${n.fg}`, n.line ? `--line:${n.line}` : "", n.accent ? `--accent:${n.accent}` : "", n.muted ? `--muted:${n.muted}` : "", n.surface ? `--surface:${n.surface}` : "", n.border ? `--border:${n.border}` : ""].filter(Boolean).join(";");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${t}" width="${e}" height="${t}" style="${r}${i ? "" : ";background:var(--bg)"}">`;
}
function j2f(e) {
  return e >= 768 && e <= 879 || e >= 6832 && e <= 6911 || e >= 7616 && e <= 7679 || e >= 8400 && e <= 8447 || e >= 65056 && e <= 65071;
}
function V2f(e) {
  return e >= 4352 && e <= 4447 || e >= 11904 && e <= 12031 || e >= 12032 && e <= 12255 || e >= 12288 && e <= 12351 || e >= 12352 && e <= 12447 || e >= 12448 && e <= 12543 || e >= 12544 && e <= 12591 || e >= 12592 && e <= 12687 || e >= 12688 && e <= 12799 || e >= 12800 && e <= 13311 || e >= 13312 && e <= 19903 || e >= 19968 && e <= 40959 || e >= 44032 && e <= 55215 || e >= 63744 && e <= 64255 || e >= 65280 && e <= 65376 || e >= 65504 && e <= 65510 || e >= 131072;
}
function q2f(e) {
  return PVl.test(e);
}
function z2f(e) {
  const t = e.codePointAt(0);
  return t === void 0 || j2f(t) ? 0 : V2f(t) || q2f(e) ? 2 : e === " " ? .3 : MVl.has(e) ? 1.5 : RVl.has(e) ? 1.2 : AVl.has(e) ? .4 : DVl.has(e) ? .5 : e === "r" ? .8 : t >= 65 && t <= 90 ? 1.2 : (t >= 48 && t <= 57, 1);
}
function ujl(e, t, n) {
  const i = n >= 600 ? .6 : n >= 500 ? .57 : .54;
  let r = 0;
  for (const o of e) r += z2f(o);
  const s = t * .15;
  return r * t * i + s;
}
function SQe(e, t, n) {
  const i = e.split(`
`),
    r = t * JMs;
  let s = 0;
  for (const o of i) {
    const a = o.replace(/<\/?(?:b|strong|i|em|u|s|del)\s*>/gi, ""),
      c = ujl(a, t, n);
    c > s && (s = c);
  }
  return {
    width: s,
    height: i.length * r,
    lines: i,
    lineHeight: r
  };
}
function B$(e) {
  return (e.startsWith('"') && e.endsWith('"') ? e.slice(1, -1) : e).replace(/<br\s*\/?>/gi, `
`).replace(/\\n/g, `
`).replace(/<\/?(?:sub|sup|small|mark)\s*>/gi, "").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(?<!\*)\*([^\s*](?:[^*]*[^\s*])?)\*(?!\*)/g, "<i>$1</i>").replace(/~~(.+?)~~/g, "<s>$1</s>");
}
function bIn(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function K2f(e) {
  const t = [];
  let n = !1,
    i = !1,
    r = !1,
    s = !1,
    o = 0;
  eDs.lastIndex = 0;
  let a;
  for (; (a = eDs.exec(e)) !== null;) {
    a.index > o && t.push({
      text: e.slice(o, a.index),
      bold: n,
      italic: i,
      underline: r,
      strikethrough: s
    }), o = a.index + a[0].length;
    const c = !!a[1];
    a[2] ? n = !c : a[3] ? i = !c : a[4] ? r = !c : a[5] && (s = !c);
  }
  return o < e.length && t.push({
    text: e.slice(o),
    bold: n,
    italic: i,
    underline: r,
    strikethrough: s
  }), t;
}
function djl(e) {
  if (!LVl.test(e)) return bIn(e);
  const t = K2f(e);
  return t.length === 0 ? "" : t.every(i => !i.bold && !i.italic && !i.underline && !i.strikethrough) ? t.map(i => bIn(i.text)).join("") : t.map(i => {
    const r = bIn(i.text);
    if (!i.bold && !i.italic && !i.underline && !i.strikethrough) return r;
    const s = [];
    i.bold && s.push('font-weight="bold"'), i.italic && s.push('font-style="italic"');
    const o = [];
    return i.underline && o.push("underline"), i.strikethrough && o.push("line-through"), o.length && s.push(`text-decoration="${o.join(" ")}"`), `<tspan ${s.join(" ")}>${r}</tspan>`;
  }).join("");
}
function wX(e, t, n, i, r, s = .35) {
  const o = e.split(`
`);
  if (o.length === 1) {
    const u = i * s;
    return `<text x="${t}" y="${n}" ${r} dy="${u}">${djl(e)}</text>`;
  }
  const a = i * JMs,
    c = -((o.length - 1) / 2) * a + i * s,
    l = o.map((u, h) => `<tspan x="${t}" dy="${h === 0 ? c : a}">${djl(u)}</tspan>`).join("");
  return `<text x="${t}" y="${n}" ${r}>${l}</text>`;
}
function Y2f(e, t, n, i, r, s, o, a, c) {
  const l = i + o * 2,
    u = r + o * 2,
    h = `<rect x="${t - l / 2}" y="${n - u / 2}" width="${l}" height="${u}" ${c} />`,
    p = wX(e, t, n, s, a);
  return `${h}
${p}`;
}
function NMs(e) {
  const t = e.split(`
`).map(i => i.trim()).filter(i => i.length > 0 && !i.startsWith("%%"));
  if (t.length === 0) throw new Error("Empty mermaid diagram");
  const n = t[0];
  return /^stateDiagram(-v2)?\s*$/i.test(n) ? Z2f(t) : X2f(t);
}
function X2f(e) {
  const t = e[0].match(/^(?:graph|flowchart)\s+(TD|TB|LR|BT|RL)\s*$/i);
  if (!t) throw new Error(`Invalid mermaid header: "${e[0]}". Expected "graph TD", "flowchart LR", "stateDiagram-v2", etc.`);
  const i = {
      direction: t[1].toUpperCase(),
      nodes: new Map(),
      edges: [],
      subgraphs: [],
      classDefs: new Map(),
      classAssignments: new Map(),
      nodeStyles: new Map(),
      linkStyles: new Map()
    },
    r = [];
  for (let s = 1; s < e.length; s++) {
    const o = e[s],
      a = o.match(/^classDef\s+(\w+)\s+(.+)$/);
    if (a) {
      const g = a[1],
        f = a[2],
        v = M2i(f);
      i.classDefs.set(g, v);
      continue;
    }
    const c = o.match(/^class\s+([\w,-]+)\s+(\w+)$/);
    if (c) {
      const g = c[1].split(",").map(v => v.trim()),
        f = c[2];
      for (const v of g) i.classAssignments.set(v, f);
      continue;
    }
    const l = o.match(/^style\s+([\w,-]+)\s+(.+)$/);
    if (l) {
      const g = l[1].split(",").map(v => v.trim()),
        f = M2i(l[2]);
      for (const v of g) i.nodeStyles.set(v, {
        ...i.nodeStyles.get(v),
        ...f
      });
      continue;
    }
    const u = o.match(/^linkStyle\s+(default|[\d,\s]+)\s+(.+)$/);
    if (u) {
      const g = u[1].trim(),
        f = M2i(u[2]);
      if (g === "default") i.linkStyles.set("default", {
        ...i.linkStyles.get("default"),
        ...f
      });else {
        const v = g.split(",").map(b => parseInt(b.trim(), 10));
        for (const b of v) isNaN(b) || i.linkStyles.set(b, {
          ...i.linkStyles.get(b),
          ...f
        });
      }
      continue;
    }
    const h = o.match(/^direction\s+(TD|TB|LR|BT|RL)\s*$/i);
    if (h && r.length > 0) {
      r[r.length - 1].direction = h[1].toUpperCase();
      continue;
    }
    const p = o.match(/^subgraph\s+(.+)$/);
    if (p) {
      const g = p[1].trim(),
        f = g.match(/^([\w-]+)\s*\[(.+)\]$/);
      let v, b;
      f ? (v = f[1], b = B$(f[2])) : (b = B$(g), v = g.replace(/\s+/g, "_").replace(/[^\w]/g, ""));
      const y = {
        id: v,
        label: b,
        nodeIds: [],
        children: []
      };
      r.push(y);
      continue;
    }
    if (o === "end") {
      const g = r.pop();
      g && (r.length > 0 ? r[r.length - 1].children.push(g) : i.subgraphs.push(g));
      continue;
    }
    Q2f(o, i, r);
  }
  return i;
}
function Z2f(e) {
  const t = {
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
  for (let o = 1; o < e.length; o++) {
    const a = e[o],
      c = a.match(/^direction\s+(TD|TB|LR|BT|RL)\s*$/i);
    if (c) {
      n.length > 0 ? n[n.length - 1].direction = c[1].toUpperCase() : t.direction = c[1].toUpperCase();
      continue;
    }
    const l = a.match(/^linkStyle\s+(default|[\d,\s]+)\s+(.+)$/);
    if (l) {
      const f = l[1].trim(),
        v = M2i(l[2]);
      if (f === "default") t.linkStyles.set("default", {
        ...t.linkStyles.get("default"),
        ...v
      });else {
        const b = f.split(",").map(y => parseInt(y.trim(), 10));
        for (const y of b) isNaN(y) || t.linkStyles.set(y, {
          ...t.linkStyles.get(y),
          ...v
        });
      }
      continue;
    }
    const u = a.match(/^state\s+(?:"([^"]+)"\s+as\s+)?([\w\p{L}]+)\s*\{$/u);
    if (u) {
      const f = u[1] ?? u[2],
        v = u[2],
        b = {
          id: v,
          label: f,
          nodeIds: [],
          children: []
        };
      n.push(b), i.add(v), t.nodes.delete(v);
      continue;
    }
    if (a === "}") {
      const f = n.pop();
      f && (n.length > 0 ? n[n.length - 1].children.push(f) : t.subgraphs.push(f));
      continue;
    }
    const h = a.match(/^state\s+"([^"]+)"\s+as\s+([\w\p{L}]+)\s*$/u);
    if (h) {
      const f = B$(h[1]),
        v = h[2];
      yIn(t, n, {
        id: v,
        label: f,
        shape: "rounded"
      });
      continue;
    }
    const p = a.match(/^(\[\*\]|[\w\p{L}-]+)\s*(-->)\s*(\[\*\]|[\w\p{L}-]+)(?:\s*:\s*(.+))?$/u);
    if (p) {
      let f = p[1],
        v = p[3];
      const b = p[4]?.trim(),
        y = b ? B$(b) : void 0;
      f === "[*]" ? (r++, f = `_start${r > 1 ? r : ""}`, yIn(t, n, {
        id: f,
        label: "",
        shape: "state-start"
      })) : i.has(f) || hjl(t, n, f), v === "[*]" ? (s++, v = `_end${s > 1 ? s : ""}`, yIn(t, n, {
        id: v,
        label: "",
        shape: "state-end"
      })) : i.has(v) || hjl(t, n, v), t.edges.push({
        source: f,
        target: v,
        label: y,
        style: "solid",
        hasArrowStart: !1,
        hasArrowEnd: !0
      });
      continue;
    }
    const g = a.match(/^([\w\p{L}-]+)\s*:\s*(.+)$/u);
    if (g) {
      const f = g[1],
        v = B$(g[2].trim());
      yIn(t, n, {
        id: f,
        label: v,
        shape: "rounded"
      });
      continue;
    }
  }
  return t;
}
function yIn(e, t, n) {
  if (!e.nodes.has(n.id) && e.nodes.set(n.id, n), t.length > 0) {
    const r = t[t.length - 1];
    r.nodeIds.includes(n.id) || r.nodeIds.push(n.id);
  }
}
function hjl(e, t, n) {
  if (!e.nodes.has(n)) yIn(e, t, {
    id: n,
    label: n,
    shape: "rounded"
  });else if (t.length > 0) {
    const i = t[t.length - 1];
    i.nodeIds.includes(n) || i.nodeIds.push(n);
  }
}
function M2i(e) {
  const t = e.replace(/;\s*$/, ""),
    n = {};
  for (const i of t.split(",")) {
    const r = i.indexOf(":");
    if (r > 0) {
      const s = i.slice(0, r).trim(),
        o = i.slice(r + 1).trim();
      s && o && (n[s] = o);
    }
  }
  return n;
}
function Q2f(e, t, n) {
  let i = e.trim();
  const r = pjl(i, t, n);
  if (!r || r.ids.length === 0) return;
  i = r.remaining.trim();
  let s = r.ids;
  for (; i.length > 0;) {
    let o, a, c, l;
    const u = i.match(NVl);
    if (u) {
      o = !!u[1];
      const p = u[2],
        g = u[3]?.trim();
      l = g ? B$(g) : void 0, i = i.slice(u[0].length).trim(), a = eOf(p), c = p.endsWith(">");
    } else {
      const p = i.match(OVl);
      if (!p) break;
      o = !!p[1];
      const g = p[3].trim();
      l = g ? B$(g) : void 0;
      const f = p[2],
        v = p[4];
      i = i.slice(p[0].length).trim(), a = tOf(f, v), c = v.endsWith(">");
    }
    const h = pjl(i, t, n);
    if (!h || h.ids.length === 0) break;
    i = h.remaining.trim();
    for (const p of s) for (const g of h.ids) t.edges.push({
      source: p,
      target: g,
      label: l,
      style: a,
      hasArrowStart: o,
      hasArrowEnd: c
    });
    s = h.ids;
  }
}
function pjl(e, t, n) {
  const i = mjl(e, t, n);
  if (!i) return null;
  const r = [i.id];
  let s = i.remaining.trim();
  for (; s.startsWith("&");) {
    s = s.slice(1).trim();
    const o = mjl(s, t, n);
    if (!o) break;
    r.push(o.id), s = o.remaining.trim();
  }
  return {
    ids: r,
    remaining: s
  };
}
function mjl(e, t, n) {
  let i = null,
    r = e;
  for (const {
    regex: o,
    shape: a
  } of FVl) {
    const c = e.match(o);
    if (c) {
      i = c[1];
      const l = B$(c[2]);
      gjl(t, n, {
        id: i,
        label: l,
        shape: a
      }), r = e.slice(c[0].length);
      break;
    }
  }
  if (i === null) {
    const o = e.match(BVl);
    o && (i = o[1], t.nodes.has(i) || gjl(t, n, {
      id: i,
      label: i,
      shape: "rectangle"
    }), r = e.slice(o[0].length));
  }
  if (i === null) return null;
  const s = r.match(UVl);
  return s && (t.classAssignments.set(i, s[1]), r = r.slice(s[0].length)), {
    id: i,
    remaining: r
  };
}
function gjl(e, t, n) {
  !e.nodes.has(n.id) && e.nodes.set(n.id, n), J2f(t, n.id);
}
function J2f(e, t) {
  if (e.length > 0) {
    const n = e[e.length - 1];
    n.nodeIds.includes(t) || n.nodeIds.push(t);
  }
}
function eOf(e) {
  return e === "-.->" || e === "-.-" ? "dotted" : e === "==>" || e === "===" ? "thick" : "solid";
}
function tOf(e, t) {
  return e === "-." || t === ".->" || t === "-.-" ? "dotted" : e === "==" || t === "==>" || t === "===" ? "thick" : "solid";
}
function fjl(e, t) {
  return e.x === t.x && e.y === t.y;
}
function OMs(e, t) {
  return e.x === t.x && e.y === t.y;
}
function D2i(e, t) {
  return {
    x: e.x + t.x,
    y: e.y + t.y
  };
}
function kQe(e) {
  return `${e.x},${e.y}`;
}
function nOf() {
  const e = globalThis.process;
  if (e) {
    if (!e.stdout?.isTTY) return "none";
    const t = e.env?.COLORTERM?.toLowerCase() ?? "",
      n = e.env?.TERM?.toLowerCase() ?? "";
    return t === "truecolor" || t === "24bit" ? "truecolor" : n.includes("256color") || n.includes("256") ? "ansi256" : n && n !== "dumb" ? "ansi16" : "none";
  }
  return typeof document < "u" ? "html" : "none";
}
function FMs(e) {
  const t = e.replace("#", "");
  return t.length === 3 ? {
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16)
  } : {
    r: parseInt(t.substring(0, 2), 16),
    g: parseInt(t.substring(2, 4), 16),
    b: parseInt(t.substring(4, 6), 16)
  };
}
function vjl(e) {
  const {
    r: t,
    g: n,
    b: i
  } = FMs(e);
  return `${IIn}38;2;${t};${n};${i}m`;
}
function iOf(e, t, n) {
  const i = (e + t + n) / 3;
  if (Math.max(Math.abs(e - i), Math.abs(t - i), Math.abs(n - i)) < 10) {
    const l = Math.round(i / 255 * 23);
    return 232 + Math.min(23, Math.max(0, l));
  }
  const s = l => l < 48 ? 0 : l < 115 ? 1 : Math.min(5, Math.floor((l - 35) / 40)),
    o = s(e),
    a = s(t),
    c = s(n);
  return 16 + 36 * o + 6 * a + c;
}
function _jl(e) {
  const {
      r: t,
      g: n,
      b: i
    } = FMs(e),
    r = iOf(t, n, i);
  return `${IIn}38;5;${r}m`;
}
function bjl(e) {
  const {
      r: t,
      g: n,
      b: i
    } = FMs(e),
    r = .299 * t + .587 * n + .114 * i,
    s = r > 100 ? 0 : 60;
  let o;
  return t > 180 && n < 100 && i < 100 ? o = 31 : n > 180 && t < 100 && i < 100 ? o = 32 : t > 150 && n > 150 && i < 100 ? o = 33 : i > 180 && t < 100 && n < 100 ? o = 34 : t > 150 && i > 150 && n < 100 ? o = 35 : n > 150 && i > 150 && t < 100 ? o = 36 : r > 200 ? o = 37 : r < 50 ? o = 30 : o = 37, `${IIn}${o + s}m`;
}
function yjl(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function Sjl(e, t) {
  return `<span style="color:${e}">${yjl(t)}</span>`;
}
function kjl(e, t) {
  switch (e) {
    case "text":
      return t.fg;
    case "border":
      return t.border;
    case "line":
      return t.line;
    case "arrow":
      return t.arrow;
    case "corner":
      return t.corner ?? t.line;
    case "junction":
      return t.junction ?? t.border;
    default:
      return t.fg;
  }
}
function BMs(e, t, n) {
  if (n === "none") return "";
  const i = kjl(e, t);
  switch (n) {
    case "truecolor":
      return vjl(i);
    case "ansi256":
      return _jl(i);
    case "ansi16":
      return bjl(i);
    default:
      return "";
  }
}
function rOf(e, t, n, i) {
  if (i === "none") return e.join("");
  if (i === "html") return sOf(e, t, n);
  let r = "",
    s = null,
    o = "";
  for (let a = 0; a < e.length; a++) {
    const c = e[a],
      l = t[a] ?? null;
    if (c === " ") {
      o.length > 0 && (s !== null ? r += BMs(s, n, i) + o + xIn : r += o, o = "", s = null), r += c;
      continue;
    }
    if (l === s) {
      o += c;
      continue;
    }
    o.length > 0 && (s !== null ? r += BMs(s, n, i) + o + xIn : r += o), o = c, s = l;
  }
  return o.length > 0 && s !== null ? r += BMs(s, n, i) + o + xIn : o.length > 0 && (r += o), r;
}
function sOf(e, t, n) {
  let i = "",
    r = null,
    s = "";
  const o = () => {
    s.length !== 0 && (r !== null ? i += Sjl(kjl(r, n), s) : i += yjl(s), s = "", r = null);
  };
  for (let a = 0; a < e.length; a++) {
    const c = e[a],
      l = t[a] ?? null;
    if (c === " ") {
      o(), i += " ";
      continue;
    }
    if (l === r) {
      s += c;
      continue;
    }
    o(), s = c, r = l;
  }
  return o(), i;
}
function UMs(e, t, n) {
  if (n === "none" || e.length === 0) return e;
  if (n === "html") return Sjl(t, e);
  let i;
  switch (n) {
    case "truecolor":
      i = vjl(t);
      break;
    case "ansi256":
      i = _jl(t);
      break;
    case "ansi16":
      i = bjl(t);
      break;
    default:
      return e;
  }
  return `${i}${e}${xIn}`;
}
function U$(e, t) {
  const n = [];
  for (let i = 0; i <= e; i++) {
    const r = [];
    for (let s = 0; s <= t; s++) r.push(" ");
    n.push(r);
  }
  return n;
}
function bG(e) {
  const [t, n] = wIn(e);
  return U$(t, n);
}
function SIn(e, t) {
  const n = [];
  for (let i = 0; i <= e; i++) {
    const r = [];
    for (let s = 0; s <= t; s++) r.push(null);
    n.push(r);
  }
  return n;
}
function eyt(e, t, n) {
  const i = e.length - 1,
    r = (e[0]?.length ?? 1) - 1,
    s = Math.max(t, i),
    o = Math.max(n, r),
    a = SIn(s, o);
  for (let c = 0; c < a.length; c++) for (let l = 0; l < a[0].length; l++) c < e.length && l < e[0].length && (a[c][l] = e[c][l]);
  return e.length = 0, e.push(...a), e;
}
function kIn(e, t, n, i) {
  (t >= e.length || n >= (e[0]?.length ?? 0)) && eyt(e, t, n), e[t][n] = i;
}
function wIn(e) {
  return [e.length - 1, (e[0]?.length ?? 1) - 1];
}
function wQe(e, t, n) {
  const [i, r] = wIn(e),
    s = Math.max(t, i),
    o = Math.max(n, r),
    a = U$(s, o);
  for (let c = 0; c < a.length; c++) for (let l = 0; l < a[0].length; l++) c < e.length && l < e[0].length && (a[c][l] = e[c][l]);
  return e.length = 0, e.push(...a), e;
}
function wjl(e) {
  return HVl.has(e);
}
function Cjl(e) {
  return /^[a-zA-Z0-9]$/.test(e);
}
function oOf(e, t) {
  return WVl[e]?.[t] ?? e;
}
function nPe(e, t, n, ...i) {
  let [r, s] = wIn(e);
  for (const a of i) {
    const [c, l] = wIn(a);
    r = Math.max(r, c + t.x), s = Math.max(s, l + t.y);
  }
  const o = U$(r, s);
  for (let a = 0; a <= r; a++) for (let c = 0; c <= s; c++) a < e.length && c < e[0].length && (o[a][c] = e[a][c]);
  for (const a of i) for (let c = 0; c < a.length; c++) for (let l = 0; l < a[0].length; l++) {
    const u = a[c][l];
    if (u !== " ") {
      const h = c + t.x,
        p = l + t.y,
        g = o[h][p];
      !n && wjl(u) && wjl(g) ? o[h][p] = oOf(g, u) : Cjl(g) && Cjl(u) || (o[h][p] = u);
    }
  }
  return o;
}
function P2i(e, t) {
  const [n, i] = wIn(e),
    r = [],
    s = t?.roleCanvas,
    o = t?.colorMode ?? "none",
    a = t?.theme ?? tDs;
  for (let c = 0; c <= i; c++) if (o === "none" || !s) {
    let l = "";
    for (let u = 0; u <= n; u++) l += e[u][c];
    r.push(l);
  } else {
    const l = [],
      u = [];
    for (let h = 0; h <= n; h++) l.push(e[h][c]), u.push(s[h]?.[c] ?? null);
    r.push(rOf(l, u, a, o));
  }
  return r.join(`
`);
}
function aOf(e) {
  for (const t of e) t.reverse();
  for (const t of e) for (let n = 0; n < t.length; n++) {
    const i = GVl[t[n]];
    i && (t[n] = i);
  }
  return e;
}
function cOf(e) {
  for (const t of e) t.reverse();
  return e;
}
function lOf(e, t, n, i = !1) {
  wQe(e, t.x + n.length, t.y);
  for (let r = 0; r < n.length; r++) {
    const s = t.x + r,
      o = e[s][t.y];
    (i || o === " ") && (e[s][t.y] = n[r]);
  }
}
function uOf(e, t, n) {
  let i = 0,
    r = 0;
  for (const s of t.values()) i += s;
  for (const s of n.values()) r += s;
  wQe(e, i - 1, r - 1);
}
function dOf(e, t, n) {
  let i = 0,
    r = 0;
  for (const s of t.values()) i += s;
  for (const s of n.values()) r += s;
  eyt(e, i - 1, r - 1);
}
function hOf(e, t) {
  const n = new Map();
  let i = 0;
  for (const [a, c] of e.nodes) {
    const l = {
      name: a,
      displayLabel: c.label,
      shape: c.shape,
      index: i,
      gridCoord: null,
      drawingCoord: null,
      drawing: null,
      drawn: !1,
      styleClassName: "",
      styleClass: $Vl
    };
    n.set(a, l), i++;
  }
  const r = [...n.values()],
    s = [];
  for (const a of e.edges) {
    const c = n.get(a.source),
      l = n.get(a.target);
    !c || !l || s.push({
      from: c,
      to: l,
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
  for (const a of e.subgraphs) Tjl(a, null, n, o);
  pOf(e.subgraphs, o, n, e);
  for (const [a, c] of e.classAssignments) {
    const l = n.get(a),
      u = e.classDefs.get(c);
    l && u && (l.styleClassName = c, l.styleClass = {
      name: c,
      styles: u
    });
  }
  return {
    nodes: r,
    edges: s,
    canvas: U$(0, 0),
    roleCanvas: SIn(0, 0),
    grid: new Map(),
    columnWidth: new Map(),
    rowHeight: new Map(),
    subgraphs: o,
    config: t,
    offsetX: 0,
    offsetY: 0,
    bundles: []
  };
}
function Tjl(e, t, n, i) {
  let r;
  e.direction && (r = e.direction === "LR" || e.direction === "RL" ? "LR" : "TD");
  const s = {
    name: e.label,
    nodes: [],
    parent: t,
    children: [],
    minX: 0,
    minY: 0,
    maxX: 0,
    maxY: 0,
    direction: r
  };
  for (const o of e.nodeIds) {
    const a = n.get(o);
    a && s.nodes.push(a);
  }
  i.push(s);
  for (const o of e.children) {
    const a = Tjl(o, s, n, i);
    s.children.push(a);
    for (const c of a.nodes) s.nodes.includes(c) || s.nodes.push(c);
  }
  return s;
}
function pOf(e, t, n, i) {
  const r = new Map();
  gOf(e, t, r);
  const s = new Map();
  function o(a) {
    const c = r.get(a);
    if (c) {
      for (const l of a.children) o(l);
      for (const l of a.nodeIds) s.has(l) || s.set(l, c);
    }
  }
  for (const a of e) o(a);
  for (const a of t) a.nodes = a.nodes.filter(c => {
    let l;
    for (const [h, p] of n) if (p === c) {
      l = h;
      break;
    }
    if (!l) return !1;
    const u = s.get(l);
    return u ? mOf(a, u) : !0;
  });
}
function mOf(e, t) {
  let n = t;
  for (; n !== null;) {
    if (n === e) return !0;
    n = n.parent;
  }
  return !1;
}
function gOf(e, t, n) {
  const i = [];
  function r(s) {
    for (const o of s) i.push(o), r(o.children);
  }
  r(e);
  for (let s = 0; s < i.length && s < t.length; s++) n.set(i[s], t[s]);
}
function fOf(e, t) {
  const n = Math.abs(e.x - t.x),
    i = Math.abs(e.y - t.y);
  return n === 0 || i === 0 ? n + i : n + i + 1;
}
function vOf(e, t) {
  return t.x < 0 || t.y < 0 ? !1 : !e.has(kQe(t));
}
function d8t(e, t, n) {
  const i = new jVl();
  i.push({
    coord: t,
    priority: 0
  });
  const r = new Map();
  r.set(kQe(t), 0);
  const s = new Map();
  for (s.set(kQe(t), null); i.length > 0;) {
    const o = i.pop().coord;
    if (fjl(o, n)) {
      const c = [];
      let l = o;
      for (; l !== null;) c.unshift(l), l = s.get(kQe(l)) ?? null;
      return c;
    }
    const a = r.get(kQe(o));
    for (const c of VVl) {
      const l = {
        x: o.x + c.x,
        y: o.y + c.y
      };
      if (!vOf(e, l) && !fjl(l, n)) continue;
      const u = a + 1,
        h = kQe(l),
        p = r.get(h);
      if (p === void 0 || u < p) {
        r.set(h, u);
        const g = u + fOf(l, n);
        i.push({
          coord: l,
          priority: g
        }), s.set(h, o);
      }
    }
  }
  return null;
}
function CQe(e) {
  if (e.length <= 2) return e;
  const t = new Set();
  let n = e[0],
    i = e[1];
  for (let r = 2; r < e.length; r++) {
    const s = e[r],
      o = i.x - n.x,
      a = i.y - n.y,
      c = s.x - i.x,
      l = s.y - i.y;
    o === c && a === l && t.add(r - 1), n = i, i = s;
  }
  return e.filter((r, s) => !t.has(s));
}
function L2i(e) {
  return e === ub ? jv : e === jv ? ub : e === db ? p_ : e === p_ ? db : e === T_e ? E_e : e === gde ? l1e : e === l1e ? gde : e === E_e ? T_e : IQe;
}
function nc(e, t) {
  return e.x === t.x && e.y === t.y;
}
function CX(e, t) {
  return e.x === t.x ? e.y < t.y ? jv : ub : e.y === t.y ? e.x < t.x ? p_ : db : e.x < t.x ? e.y < t.y ? l1e : T_e : e.y < t.y ? E_e : gde;
}
function _Of(e) {
  return e === "LR" ? [p_, jv, jv, p_] : [jv, p_, p_, jv];
}
function bOf(e, t) {
  if (e.from === e.to) return _Of(t);
  const n = CX(e.from.gridCoord, e.to.gridCoord);
  let i, r, s, o;
  const a = t === "LR" ? nc(n, db) || nc(n, gde) || nc(n, E_e) : nc(n, ub) || nc(n, gde) || nc(n, T_e);
  return nc(n, l1e) ? t === "LR" ? (i = jv, r = db, s = p_, o = ub) : (i = p_, r = ub, s = jv, o = db) : nc(n, T_e) ? t === "LR" ? (i = ub, r = db, s = p_, o = jv) : (i = p_, r = jv, s = ub, o = db) : nc(n, E_e) ? t === "LR" ? (i = jv, r = jv, s = db, o = ub) : (i = db, r = ub, s = jv, o = p_) : nc(n, gde) ? t === "LR" ? (i = jv, r = jv, s = db, o = jv) : (i = p_, r = p_, s = ub, o = p_) : a ? t === "LR" && nc(n, db) ? (i = jv, r = jv, s = db, o = p_) : t === "TD" && nc(n, ub) ? (i = p_, r = p_, s = ub, o = jv) : (i = n, r = L2i(n), s = n, o = L2i(n)) : (i = n, r = L2i(n), s = n, o = L2i(n)), [i, r, s, o];
}
function yOf(e, t) {
  const n = jse(e, t.from),
    i = jse(e, t.to),
    r = n && n === i && n.direction ? n.direction : e.config.graphDirection,
    [s, o, a, c] = bOf(t, r),
    l = D2i(t.from.gridCoord, s),
    u = D2i(t.to.gridCoord, o);
  let h = d8t(e.grid, l, u);
  const p = D2i(t.from.gridCoord, a),
    g = D2i(t.to.gridCoord, c);
  let f = d8t(e.grid, p, g);
  if (h !== null && f !== null) {
    h = CQe(h), f = CQe(f), h.length <= f.length ? (t.startDir = s, t.endDir = o, t.path = h) : (t.startDir = a, t.endDir = c, t.path = f);
    return;
  }
  if (h !== null) {
    t.startDir = s, t.endDir = o, t.path = CQe(h);
    return;
  }
  if (f !== null) {
    t.startDir = a, t.endDir = c, t.path = CQe(f);
    return;
  }
  t.startDir = s, t.endDir = o, t.path = [l, u];
}
function Ejl(e, t) {
  if (t.text.length === 0) return;
  const n = t.text.length,
    i = t.path.length,
    r = e.config.graphDirection === "TD",
    s = [];
  for (let p = 1; p < i; p++) {
    const g = t.path[p - 1],
      f = t.path[p],
      v = [g, f],
      b = SOf(e, v),
      y = g.x === f.x;
    s.push({
      line: v,
      width: b,
      index: p,
      isVertical: y
    });
  }
  const o = s.filter(p => p.width >= n && p.index > 1);
  let a;
  if (o.length > 0) o.sort((p, g) => g.index - p.index), a = o[0].line;else {
    const p = s.filter(g => g.width >= n);
    p.length > 0 ? (p.sort((g, f) => f.index - g.index), a = p[0].line) : (s.sort((g, f) => f.width - g.width), a = s[0]?.line ?? [t.path[0], t.path[1]]);
  }
  const c = Math.min(a[0].x, a[1].x),
    l = Math.max(a[0].x, a[1].x),
    u = c + Math.floor((l - c) / 2),
    h = e.columnWidth.get(u) ?? 0;
  e.columnWidth.set(u, Math.max(h, n + 2)), t.labelLine = [a[0], a[1]];
}
function SOf(e, t) {
  let n = 0;
  const i = Math.min(t[0].x, t[1].x),
    r = Math.max(t[0].x, t[1].x);
  for (let s = i; s <= r; s++) n += e.columnWidth.get(s) ?? 0;
  return n;
}
function kOf(e) {
  if (e.config.graphDirection !== "TD") return [];
  const t = [],
    n = new Set(),
    i = new Map();
  for (const s of e.edges) {
    if (s.from === s.to) continue;
    const o = i.get(s.to) ?? [];
    o.push(s), i.set(s.to, o);
  }
  for (const [s, o] of i) {
    if (o.length < 2 || !Ijl(o, e) || o.some(c => n.has(c))) continue;
    const a = {
      type: "fan-in",
      edges: [...o],
      sharedNode: s,
      otherNodes: o.map(c => c.from),
      junctionPoint: null,
      sharedPath: [],
      junctionDir: IQe,
      sharedNodeDir: IQe
    };
    for (const c of o) c.bundle = a, n.add(c);
    t.push(a);
  }
  const r = new Map();
  for (const s of e.edges) {
    if (s.from === s.to || n.has(s)) continue;
    const o = r.get(s.from) ?? [];
    o.push(s), r.set(s.from, o);
  }
  for (const [s, o] of r) {
    if (o.length < 2 || !Ijl(o, e)) continue;
    const a = {
      type: "fan-out",
      edges: [...o],
      sharedNode: s,
      otherNodes: o.map(c => c.to),
      junctionPoint: null,
      sharedPath: [],
      junctionDir: IQe,
      sharedNodeDir: IQe
    };
    for (const c of o) c.bundle = a, n.add(c);
    t.push(a);
  }
  return t;
}
function Ijl(e, t) {
  if (e.length < 2) return !1;
  const n = e[0].style,
    i = jse(t, e[0].from),
    r = jse(t, e[0].to);
  for (const s of e) {
    if (s.style !== n || s.text.length > 0) return !1;
    const o = jse(t, s.from),
      a = jse(t, s.to);
    if (o !== i || a !== r || o !== a) return !1;
  }
  return !0;
}
function wOf(e, t) {
  const n = e.config.graphDirection,
    i = t.sharedNode.gridCoord,
    r = t.otherNodes.map(s => s.gridCoord);
  if (t.type === "fan-in") {
    const s = Math.min(...r.map(l => l.x)),
      o = Math.max(...r.map(l => l.x)),
      a = Math.min(...r.map(l => l.y)),
      c = Math.max(...r.map(l => l.y));
    if (n === "TD") {
      const l = i.y - 1,
        u = Math.floor((s + o) / 2) + 1;
      return {
        x: i.x + 1,
        y: l
      };
    } else {
      const l = i.x - 1,
        u = i.y + 1;
      return {
        x: l,
        y: u
      };
    }
  } else {
    const s = Math.min(...r.map(l => l.x)),
      o = Math.max(...r.map(l => l.x)),
      a = Math.min(...r.map(l => l.y)),
      c = Math.max(...r.map(l => l.y));
    if (n === "TD") {
      const l = i.y + 3;
      return {
        x: i.x + 1,
        y: l
      };
    } else {
      const l = i.x + 3,
        u = i.y + 1;
      return {
        x: l,
        y: u
      };
    }
  }
}
function COf(e, t) {
  const n = e.config.graphDirection;
  t.junctionPoint = wOf(e, t);
  const i = t.junctionPoint;
  if (t.type === "fan-in") {
    t.junctionDir = n === "TD" ? ub : db, t.sharedNodeDir = n === "TD" ? jv : p_;
    const r = t.sharedNode.gridCoord,
      s = n === "TD" ? {
        x: r.x + 1,
        y: r.y
      } : {
        x: r.x,
        y: r.y + 1
      },
      o = d8t(e.grid, i, s);
    t.sharedPath = o ? CQe(o) : [i, s];
    for (const a of t.edges) {
      const c = a.from.gridCoord,
        l = n === "TD" ? {
          x: c.x + 1,
          y: c.y + 2
        } : {
          x: c.x + 2,
          y: c.y + 1
        },
        u = d8t(e.grid, l, i);
      a.pathToJunction = u ? CQe(u) : [l, i], a.startDir = n === "TD" ? jv : p_, a.endDir = n === "TD" ? ub : db, a.path = [...a.pathToJunction, ...t.sharedPath.slice(1)];
    }
  } else {
    t.junctionDir = n === "TD" ? jv : p_, t.sharedNodeDir = n === "TD" ? ub : db;
    const r = t.sharedNode.gridCoord,
      s = n === "TD" ? {
        x: r.x + 1,
        y: r.y + 2
      } : {
        x: r.x + 2,
        y: r.y + 1
      },
      o = d8t(e.grid, s, i);
    t.sharedPath = o ? CQe(o) : [s, i];
    for (const a of t.edges) {
      const c = a.to.gridCoord,
        l = n === "TD" ? {
          x: c.x + 1,
          y: c.y
        } : {
          x: c.x,
          y: c.y + 1
        },
        u = d8t(e.grid, i, l);
      a.pathToJunction = u ? CQe(u) : [i, l], a.startDir = n === "TD" ? jv : p_, a.endDir = n === "TD" ? ub : db, a.path = [...t.sharedPath, ...a.pathToJunction.slice(1)];
    }
  }
}
function TOf(e) {
  for (const t of e.bundles) COf(e, t);
}
function q5(e) {
  return e.split(`
`);
}
function $Ms(e) {
  const t = q5(e);
  return Math.max(...t.map(n => n.length), 0);
}
function xjl(e) {
  return q5(e).length;
}
function iPe(e, t) {
  const n = nDs[e] ?? nDs.rectangle;
  return t ? n.ascii : n.unicode;
}
function $4e(e, t) {
  const n = q5(e),
    i = Math.max(...n.map(u => u.length), 0),
    r = n.length,
    s = 2 * t.padding + i,
    o = s + 2,
    a = r + 2 * t.padding,
    c = a % 2 === 0 ? a + 1 : a,
    l = c + 2;
  return {
    width: o,
    height: l,
    labelArea: {
      x: 1 + t.padding,
      y: 1 + t.padding,
      width: i,
      height: r
    },
    gridColumns: [1, s, 1],
    gridRows: [1, c, 1]
  };
}
function H4e(e, t, n, i) {
  const {
      width: r,
      height: s
    } = t,
    o = U$(r - 1, s - 1),
    a = {
      x: 0,
      y: 0
    },
    c = {
      x: r - 1,
      y: s - 1
    },
    l = i ? "-" : "\u2500",
    u = i ? "|" : "\u2502";
  for (let b = a.x + 1; b < c.x; b++) o[b][a.y] = l, o[b][c.y] = l;
  for (let b = a.y + 1; b < c.y; b++) o[a.x][b] = u, o[c.x][b] = u;
  o[a.x][a.y] = n.tl, o[c.x][a.y] = n.tr, o[a.x][c.y] = n.bl, o[c.x][c.y] = n.br;
  const h = q5(e),
    p = r - 1,
    g = s - 1,
    v = Math.floor(g / 2) - Math.floor((h.length - 1) / 2);
  for (let b = 0; b < h.length; b++) {
    const y = h[b],
      w = Math.floor(p / 2) - Math.ceil(y.length / 2) + 1;
    for (let E = 0; E < y.length; E++) {
      const x = w + E,
        A = v + b;
      x >= 0 && x < o.length && A >= 0 && A < o[0].length && (o[x][A] = y[E]);
    }
  }
  return o;
}
function C_e(e, t, n) {
  const {
      width: i,
      height: r
    } = t,
    s = n.x + Math.floor(i / 2),
    o = n.y + Math.floor(r / 2);
  return nc(e, ub) ? {
    x: s,
    y: n.y
  } : nc(e, jv) ? {
    x: s,
    y: n.y + r - 1
  } : nc(e, db) ? {
    x: n.x,
    y: o
  } : nc(e, p_) ? {
    x: n.x + i - 1,
    y: o
  } : nc(e, gde) ? {
    x: n.x,
    y: n.y
  } : nc(e, T_e) ? {
    x: n.x + i - 1,
    y: n.y
  } : nc(e, E_e) ? {
    x: n.x,
    y: n.y + r - 1
  } : nc(e, l1e) ? {
    x: n.x + i - 1,
    y: n.y + r - 1
  } : {
    x: s,
    y: o
  };
}
function Ajl(e) {
  return sql.get(e) ?? iDs;
}
function EOf(e, t, n) {
  return Ajl(e).getDimensions(t, n);
}
function IOf(e, t, n, i) {
  return Ajl(e).getAttachmentPoint(t, n, i);
}
function xOf(e, t) {
  return AOf(e, t);
}