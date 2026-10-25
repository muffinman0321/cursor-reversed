var bEn,
  sxf = W({
    "element.js"() {
      I(), kAl(), IDi(), Z4t(), xDi(), P4l(), txf(), dTn(), rxs(), bEn = {
        name: [[`	
\f\r &/=>`.split(""), `	
\f\r "&'/=>\``.split("")], [`\0	
\f\r "&'/<=>`.split(""), `\0	
\f\r "&'/<=>\``.split("")]],
        unquoted: [[`	
\f\r &>`.split(""), `\0	
\f\r "&'<=>\``.split("")], [`\0	
\f\r "&'<=>\``.split(""), `\0	
\f\r "&'<=>\``.split("")]],
        single: [["&'".split(""), "\"&'`".split("")], ["\0&'".split(""), "\0\"&'`".split("")]],
        double: [['"&'.split(""), "\"&'`".split("")], ['\0"&'.split(""), "\0\"&'`".split("")]]
      };
    }
  });
function N4l(e, t, n, i) {
  return n && n.type === "element" && (n.tagName === "script" || n.tagName === "style") ? e.value : WUt(e.value, Object.assign({}, i.settings.characterReferences, {
    subset: O4l
  }));
}
var O4l,
  F4l = W({
    "text.js"() {
      I(), rxs(), O4l = ["<", "&"];
    }
  });
function oxf(e, t, n, i) {
  return i.settings.allowDangerousHtml ? e.value : N4l(e, t, n, i);
}
var axf = W({
  "raw.js"() {
    I(), F4l();
  }
});
function cxf(e, t, n, i) {
  return i.all(e);
}
var lxf = W({
  "root.js"() {
    I();
  }
});
function uxf(e) {
  throw new Error("Expected node, not `" + e + "`");
}
function dxf(e) {
  const t = e;
  throw new Error("Cannot compile unknown node `" + t.type + "`");
}
var B4l,
  hxf = W({
    "index.js"() {
      I(), p0s(), NIf(), FIf(), sxf(), axf(), lxf(), F4l(), B4l = d0s("type", {
        invalid: uxf,
        unknown: dxf,
        handlers: {
          comment: LIf,
          doctype: OIf,
          element: nxf,
          raw: oxf,
          root: cxf,
          text: N4l
        }
      });
    }
  });
function pxf(e, t) {
  const n = t || U4l,
    i = n.quote || '"',
    r = i === '"' ? "'" : '"';
  if (i !== '"' && i !== "'") throw new Error("Invalid quote `" + i + "`, expected `'` or `\"`");
  return {
    one: mxf,
    all: gxf,
    settings: {
      omitOptionalTags: n.omitOptionalTags || !1,
      allowParseErrors: n.allowParseErrors || !1,
      allowDangerousCharacters: n.allowDangerousCharacters || !1,
      quoteSmart: n.quoteSmart || !1,
      preferUnquoted: n.preferUnquoted || !1,
      tightAttributes: n.tightAttributes || !1,
      upperDoctype: n.upperDoctype || !1,
      tightDoctype: n.tightDoctype || !1,
      bogusComments: n.bogusComments || !1,
      tightCommaSeparatedLists: n.tightCommaSeparatedLists || !1,
      tightSelfClosing: n.tightSelfClosing || !1,
      collapseEmptyAttributes: n.collapseEmptyAttributes || !1,
      allowDangerousHtml: n.allowDangerousHtml || !1,
      voids: n.voids || f0s,
      characterReferences: n.characterReferences || $4l,
      closeSelfClosing: n.closeSelfClosing || !1,
      closeEmptyElements: n.closeEmptyElements || !1
    },
    schema: n.space === "svg" ? G0e : mbt,
    quote: i,
    alternative: r
  }.one(Array.isArray(e) ? {
    type: "root",
    children: e
  } : e, void 0, void 0);
}
function mxf(e, t, n) {
  return B4l(e, t, n, this);
}
function gxf(e) {
  const t = [],
    n = e && e.children || H4l;
  let i = -1;
  for (; ++i < n.length;) t[i] = this.one(n[i], i, e);
  return t.join("");
}
var U4l,
  $4l,
  H4l,
  fxf = W({
    "index.js"() {
      I(), QIl(), Z4t(), hxf(), U4l = {}, $4l = {}, H4l = [];
    }
  });
function W4l(e, t) {
  var n;
  if (!t) return e;
  e.properties || (e.properties = {}), (n = e.properties).class || (n.class = []), typeof e.properties.class == "string" && (e.properties.class = e.properties.class.split(/\s+/g)), Array.isArray(e.properties.class) || (e.properties.class = []);
  const i = Array.isArray(t) ? t : t.split(/\s+/g);
  for (const r of i) r && !e.properties.class.includes(r) && e.properties.class.push(r);
  return e;
}
function vxf(e) {
  const t = DLi(e, !0).map(([r]) => r);
  function n(r) {
    if (r === e.length) return {
      line: t.length - 1,
      character: t[t.length - 1].length
    };
    let s = r,
      o = 0;
    for (const a of t) {
      if (s < a.length) break;
      s -= a.length, o++;
    }
    return {
      line: o,
      character: s
    };
  }
  function i(r, s) {
    let o = 0;
    for (let a = 0; a < r; a++) o += t[a].length;
    return o += s, o;
  }
  return {
    lines: t,
    indexToPos: n,
    posToIndex: i
  };
}
function _xf(e, t) {
  let n = 0;
  const i = [];
  for (const r of t) r > n && i.push({
    ...e,
    content: e.content.slice(n, r),
    offset: e.offset + n
  }), n = r;
  return n < e.content.length && i.push({
    ...e,
    content: e.content.slice(n),
    offset: e.offset + n
  }), i;
}
function bxf(e, t) {
  const n = Array.from(t instanceof Set ? t : new Set(t)).sort((i, r) => i - r);
  return n.length ? e.map(i => i.flatMap(r => {
    const s = n.filter(o => r.offset < o && o < r.offset + r.content.length).map(o => o - r.offset).sort((o, a) => o - a);
    return s.length ? _xf(r, s) : r;
  })) : e;
}
function yxf(e, t, n, i, r = "css-vars") {
  const s = {
      content: e.content,
      explanation: e.explanation,
      offset: e.offset
    },
    o = t.map(u => BLi(e.variants[u])),
    a = new Set(o.flatMap(u => Object.keys(u))),
    c = {},
    l = (u, h) => {
      const p = h === "color" ? "" : h === "background-color" ? "-bg" : `-${h}`;
      return n + t[u] + (h === "color" ? "" : p);
    };
  return o.forEach((u, h) => {
    for (const p of a) {
      const g = u[p] || "inherit";
      if (h === 0 && i && q4l.includes(p)) {
        if (i === WLi && o.length > 1) {
          const f = t.findIndex(b => b === "light"),
            v = t.findIndex(b => b === "dark");
          if (f === -1 || v === -1) throw new I2('When using `defaultColor: "light-dark()"`, you must provide both `light` and `dark` themes');
          c[p] = `light-dark(${o[f][p] || "inherit"}, ${o[v][p] || "inherit"})`, r === "css-vars" && (c[l(h, p)] = g);
        } else c[p] = g;
      } else r === "css-vars" && (c[l(h, p)] = g);
    }
  }), s.htmlStyle = c, s;
}
function BLi(e) {
  const t = {};
  if (e.color && (t.color = e.color), e.bgColor && (t["background-color"] = e.bgColor), e.fontStyle) {
    e.fontStyle & lq.Italic && (t["font-style"] = "italic"), e.fontStyle & lq.Bold && (t["font-weight"] = "bold");
    const n = [];
    e.fontStyle & lq.Underline && n.push("underline"), e.fontStyle & lq.Strikethrough && n.push("line-through"), n.length && (t["text-decoration"] = n.join(" "));
  }
  return t;
}
function axs(e) {
  return typeof e == "string" ? e : Object.entries(e).map(([t, n]) => `${t}:${n}`).join(";");
}
function Sxf() {
  const e = new WeakMap();
  function t(n) {
    if (!e.has(n.meta)) {
      let i = function (o) {
        if (typeof o == "number") {
          if (o < 0 || o > n.source.length) throw new I2(`Invalid decoration offset: ${o}. Code length: ${n.source.length}`);
          return {
            ...r.indexToPos(o),
            offset: o
          };
        } else {
          const a = r.lines[o.line];
          if (a === void 0) throw new I2(`Invalid decoration position ${JSON.stringify(o)}. Lines length: ${r.lines.length}`);
          let c = o.character;
          if (c < 0 && (c = a.length + c), c < 0 || c > a.length) throw new I2(`Invalid decoration position ${JSON.stringify(o)}. Line ${o.line} length: ${a.length}`);
          return {
            ...o,
            character: c,
            offset: r.posToIndex(o.line, c)
          };
        }
      };
      const r = vxf(n.source),
        s = (n.options.decorations || []).map(o => ({
          ...o,
          start: i(o.start),
          end: i(o.end)
        }));
      kxf(s), e.set(n.meta, {
        decorations: s,
        converter: r,
        source: n.source
      });
    }
    return e.get(n.meta);
  }
  return {
    name: "shiki:decorations",
    tokens(n) {
      if (this.options.decorations?.length) return bxf(n, t(this).decorations.flatMap(i => [i.start.offset, i.end.offset]));
    },
    code(n) {
      if (!this.options.decorations?.length) return;
      const i = t(this),
        r = Array.from(n.children).filter(u => u.type === "element" && u.tagName === "span");
      if (r.length !== i.converter.lines.length) throw new I2(`Number of lines in code element (${r.length}) does not match the number of lines in the source (${i.converter.lines.length}). Failed to apply decorations.`);
      function s(u, h, p, g) {
        const f = r[u];
        let v = "",
          b = -1,
          y = -1;
        if (h === 0 && (b = 0), p === 0 && (y = 0), p === Number.POSITIVE_INFINITY && (y = f.children.length), b === -1 || y === -1) for (let E = 0; E < f.children.length; E++) v += G4l(f.children[E]), b === -1 && v.length === h && (b = E + 1), y === -1 && v.length === p && (y = E + 1);
        if (b === -1) throw new I2(`Failed to find start index for decoration ${JSON.stringify(g.start)}`);
        if (y === -1) throw new I2(`Failed to find end index for decoration ${JSON.stringify(g.end)}`);
        const w = f.children.slice(b, y);
        if (!g.alwaysWrap && w.length === f.children.length) a(f, g, "line");else if (!g.alwaysWrap && w.length === 1 && w[0].type === "element") a(w[0], g, "token");else {
          const E = {
            type: "element",
            tagName: "span",
            properties: {},
            children: w
          };
          a(E, g, "wrapper"), f.children.splice(b, w.length, E);
        }
      }
      function o(u, h) {
        r[u] = a(r[u], h, "line");
      }
      function a(u, h, p) {
        const g = h.properties || {},
          f = h.transform || (v => v);
        return u.tagName = h.tagName || "span", u.properties = {
          ...u.properties,
          ...g,
          class: u.properties.class
        }, h.properties?.class && W4l(u, h.properties.class), u = f(u, p) || u, u;
      }
      const c = [],
        l = i.decorations.sort((u, h) => h.start.offset - u.start.offset || u.end.offset - h.end.offset);
      for (const u of l) {
        const {
          start: h,
          end: p
        } = u;
        if (h.line === p.line) s(h.line, h.character, p.character, u);else if (h.line < p.line) {
          s(h.line, h.character, Number.POSITIVE_INFINITY, u);
          for (let g = h.line + 1; g < p.line; g++) c.unshift(() => o(g, u));
          s(p.line, 0, p.character, u);
        }
      }
      c.forEach(u => u());
    }
  };
}
function kxf(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (n.start.offset > n.end.offset) throw new I2(`Invalid decoration range: ${JSON.stringify(n.start)} - ${JSON.stringify(n.end)}`);
    for (let i = t + 1; i < e.length; i++) {
      const r = e[i],
        s = n.start.offset <= r.start.offset && r.start.offset < n.end.offset,
        o = n.start.offset < r.end.offset && r.end.offset <= n.end.offset,
        a = r.start.offset <= n.start.offset && n.start.offset < r.end.offset,
        c = r.start.offset < n.end.offset && n.end.offset <= r.end.offset;
      if (s || o || a || c) {
        if (s && o || a && c || a && n.start.offset === n.end.offset || o && r.start.offset === r.end.offset) continue;
        throw new I2(`Decorations ${JSON.stringify(n.start)} and ${JSON.stringify(r.start)} intersect.`);
      }
    }
  }
}
function G4l(e) {
  return e.type === "text" ? e.value : e.type === "element" ? e.children.map(G4l).join("") : "";
}
function ULi(e) {
  const t = wxf(e.transformers || []);
  return [...t.pre, ...t.normal, ...t.post, ...z4l];
}
function wxf(e) {
  const t = [],
    n = [],
    i = [];
  for (const r of e) switch (r.enforce) {
    case "pre":
      t.push(r);
      break;
    case "post":
      n.push(r);
      break;
    default:
      i.push(r);
  }
  return {
    pre: t,
    post: n,
    normal: i
  };
}
function Cxf(e, t) {
  const n = e.indexOf("\x1B", t);
  if (n !== -1 && e[n + 1] === "[") {
    const i = e.indexOf("m", n);
    if (i !== -1) return {
      sequence: e.substring(n + 2, i).split(";"),
      startPosition: n,
      position: i + 1
    };
  }
  return {
    position: e.length
  };
}
function j4l(e) {
  const t = e.shift();
  if (t === "2") {
    const n = e.splice(0, 3).map(i => Number.parseInt(i));
    return n.length !== 3 || n.some(i => Number.isNaN(i)) ? void 0 : {
      type: "rgb",
      rgb: n
    };
  } else if (t === "5") {
    const n = e.shift();
    if (n) return {
      type: "table",
      index: Number(n)
    };
  }
}
function Txf(e) {
  const t = [];
  for (; e.length > 0;) {
    const n = e.shift();
    if (!n) continue;
    const i = Number.parseInt(n);
    if (!Number.isNaN(i)) if (i === 0) t.push({
      type: "resetAll"
    });else if (i <= 9) GLi[i] && t.push({
      type: "setDecoration",
      value: GLi[i]
    });else if (i <= 29) {
      const r = GLi[i - 20];
      r && (t.push({
        type: "resetDecoration",
        value: r
      }), r === "dim" && t.push({
        type: "resetDecoration",
        value: "bold"
      }));
    } else if (i <= 37) t.push({
      type: "setForegroundColor",
      value: {
        type: "named",
        name: lQe[i - 30]
      }
    });else if (i === 38) {
      const r = j4l(e);
      r && t.push({
        type: "setForegroundColor",
        value: r
      });
    } else if (i === 39) t.push({
      type: "resetForegroundColor"
    });else if (i <= 47) t.push({
      type: "setBackgroundColor",
      value: {
        type: "named",
        name: lQe[i - 40]
      }
    });else if (i === 48) {
      const r = j4l(e);
      r && t.push({
        type: "setBackgroundColor",
        value: r
      });
    } else i === 49 ? t.push({
      type: "resetBackgroundColor"
    }) : i === 53 ? t.push({
      type: "setDecoration",
      value: "overline"
    }) : i === 55 ? t.push({
      type: "resetDecoration",
      value: "overline"
    }) : i >= 90 && i <= 97 ? t.push({
      type: "setForegroundColor",
      value: {
        type: "named",
        name: lQe[i - 90 + 8]
      }
    }) : i >= 100 && i <= 107 && t.push({
      type: "setBackgroundColor",
      value: {
        type: "named",
        name: lQe[i - 100 + 8]
      }
    });
  }
  return t;
}
function Exf() {
  let e = null,
    t = null,
    n = new Set();
  return {
    parse(i) {
      const r = [];
      let s = 0;
      do {
        const o = Cxf(i, s),
          a = o.sequence ? i.substring(s, o.startPosition) : i.substring(s);
        if (a.length > 0 && r.push({
          value: a,
          foreground: e,
          background: t,
          decorations: new Set(n)
        }), o.sequence) {
          const c = Txf(o.sequence);
          for (const l of c) l.type === "resetAll" ? (e = null, t = null, n.clear()) : l.type === "resetForegroundColor" ? e = null : l.type === "resetBackgroundColor" ? t = null : l.type === "resetDecoration" && n.delete(l.value);
          for (const l of c) l.type === "setForegroundColor" ? e = l.value : l.type === "setBackgroundColor" ? t = l.value : l.type === "setDecoration" && n.add(l.value);
        }
        s = o.position;
      } while (s < i.length);
      return r;
    }
  };
}
function Ixf(e = K4l) {
  function t(a) {
    return e[a];
  }
  function n(a) {
    return `#${a.map(c => Math.max(0, Math.min(c, 255)).toString(16).padStart(2, "0")).join("")}`;
  }
  let i;
  function r() {
    if (i) return i;
    i = [];
    for (let l = 0; l < lQe.length; l++) i.push(t(lQe[l]));
    let a = [0, 95, 135, 175, 215, 255];
    for (let l = 0; l < 6; l++) for (let u = 0; u < 6; u++) for (let h = 0; h < 6; h++) i.push(n([a[l], a[u], a[h]]));
    let c = 8;
    for (let l = 0; l < 24; l++, c += 10) i.push(n([c, c, c]));
    return i;
  }
  function s(a) {
    return r()[a];
  }
  function o(a) {
    switch (a.type) {
      case "named":
        return t(a.name);
      case "rgb":
        return n(a.rgb);
      case "table":
        return s(a.index);
    }
  }
  return {
    value: o
  };
}
function xxf(e, t, n) {
  const i = ALi(e, n),
    r = DLi(t),
    s = Ixf(Object.fromEntries(lQe.map(a => {
      const c = `terminal.ansi${a[0].toUpperCase()}${a.substring(1)}`;
      return [a, e.colors?.[c] || Y4l[a]];
    }))),
    o = Exf();
  return r.map(a => o.parse(a[0]).map(c => {
    let l, u;
    c.decorations.has("reverse") ? (l = c.background ? s.value(c.background) : e.bg, u = c.foreground ? s.value(c.foreground) : e.fg) : (l = c.foreground ? s.value(c.foreground) : e.fg, u = c.background ? s.value(c.background) : void 0), l = cQe(l, i), u = cQe(u, i), c.decorations.has("dim") && (l = Axf(l));
    let h = lq.None;
    return c.decorations.has("bold") && (h |= lq.Bold), c.decorations.has("italic") && (h |= lq.Italic), c.decorations.has("underline") && (h |= lq.Underline), c.decorations.has("strikethrough") && (h |= lq.Strikethrough), {
      content: c.value,
      offset: a[1],
      color: l,
      bgColor: u,
      fontStyle: h
    };
  }));
}
function Axf(e) {
  const t = e.match(/#([0-9a-f]{3,8})/i);
  if (t) {
    const i = t[1];
    if (i.length === 8) {
      const r = Math.round(Number.parseInt(i.slice(6, 8), 16) / 2).toString(16).padStart(2, "0");
      return `#${i.slice(0, 6)}${r}`;
    } else {
      if (i.length === 6) return `#${i}80`;
      if (i.length === 4) {
        const r = i[0],
          s = i[1],
          o = i[2],
          a = i[3];
        return `#${r}${r}${s}${s}${o}${o}${Math.round(Number.parseInt(`${a}${a}`, 16) / 2).toString(16).padStart(2, "0")}`;
      } else if (i.length === 3) {
        const r = i[0],
          s = i[1],
          o = i[2];
        return `#${r}${r}${s}${s}${o}${o}80`;
      }
    }
  }
  const n = e.match(/var\((--[\w-]+-ansi-[\w-]+)\)/);
  return n ? `var(${n[1]}-dim)` : e;
}
function cxs(e, t, n = {}) {
  const i = e.resolveLangAlias(n.lang || "text"),
    {
      theme: r = e.getLoadedThemes()[0]
    } = n;
  if (!RLi(i) && !MLi(r) && i === "ansi") {
    const {
      theme: s
    } = e.setTheme(r);
    return xxf(s, t, n);
  }
  return o4l(e, t, n);
}
function $Li(e, t, n) {
  let i, r, s, o, a, c;
  if ("themes" in n) {
    const {
        defaultColor: l = "light",
        cssVariablePrefix: u = "--shiki-",
        colorsRendering: h = "css-vars"
      } = n,
      p = Object.entries(n.themes).filter(y => y[1]).map(y => ({
        color: y[0],
        theme: y[1]
      })).sort((y, w) => y.color === l ? -1 : w.color === l ? 1 : 0);
    if (p.length === 0) throw new I2("`themes` option must not be empty");
    const g = c4l(e, t, n, cxs);
    if (c = vEn(g), l && WLi !== l && !p.find(y => y.color === l)) throw new I2(`\`themes\` option must contain the defaultColor key \`${l}\``);
    const f = p.map(y => e.getTheme(y.theme)),
      v = p.map(y => y.color);
    s = g.map(y => y.map(w => yxf(w, v, u, l, h))), c && PLi(s, c);
    const b = p.map(y => ALi(y.theme, n));
    r = V4l(p, f, b, u, l, "fg", h), i = V4l(p, f, b, u, l, "bg", h), o = `shiki-themes ${f.map(y => y.name).join(" ")}`, a = l ? void 0 : [r, i].join(";");
  } else if ("theme" in n) {
    const l = ALi(n.theme, n);
    s = cxs(e, t, n);
    const u = e.getTheme(n.theme);
    i = cQe(u.bg, l), r = cQe(u.fg, l), o = u.name, c = vEn(s);
  } else throw new I2("Invalid options, either `theme` or `themes` must be provided");
  return {
    tokens: s,
    fg: r,
    bg: i,
    themeName: o,
    rootStyle: a,
    grammarState: c
  };
}
function V4l(e, t, n, i, r, s, o) {
  return e.map((a, c) => {
    const l = cQe(t[c][s], n[c]) || "inherit",
      u = `${i + a.color}${s === "bg" ? "-bg" : ""}:${l}`;
    if (c === 0 && r) {
      if (r === WLi && e.length > 1) {
        const h = e.findIndex(g => g.color === "light"),
          p = e.findIndex(g => g.color === "dark");
        if (h === -1 || p === -1) throw new I2('When using `defaultColor: "light-dark()"`, you must provide both `light` and `dark` themes');
        return `light-dark(${cQe(t[h][s], n[h]) || "inherit"}, ${cQe(t[p][s], n[p]) || "inherit"});${u}`;
      }
      return l;
    }
    return o === "css-vars" ? u : null;
  }).filter(a => !!a).join(";");
}
function HLi(e, t, n, i = {
  meta: {},
  options: n,
  codeToHast: (r, s) => HLi(e, r, s),
  codeToTokens: (r, s) => $Li(e, r, s)
}) {
  let r = t;
  for (const f of ULi(n)) r = f.preprocess?.call(i, r, n) || r;
  let {
    tokens: s,
    fg: o,
    bg: a,
    themeName: c,
    rootStyle: l,
    grammarState: u
  } = $Li(e, r, n);
  const {
    mergeWhitespaces: h = !0,
    mergeSameStyleTokens: p = !1
  } = n;
  h === !0 ? s = Mxf(s) : h === "never" && (s = Dxf(s)), p && (s = Pxf(s));
  const g = {
    ...i,
    get source() {
      return r;
    }
  };
  for (const f of ULi(n)) s = f.tokens?.call(g, s) || s;
  return Rxf(s, {
    ...n,
    fg: o,
    bg: a,
    themeName: c,
    rootStyle: n.rootStyle === !1 ? !1 : n.rootStyle ?? l
  }, g, u);
}
function Rxf(e, t, n, i = vEn(e)) {
  const r = ULi(t),
    s = [],
    o = {
      type: "root",
      children: []
    },
    {
      structure: a = "classic",
      tabindex: c = "0"
    } = t,
    l = {
      class: `shiki ${t.themeName || ""}`
    };
  t.rootStyle !== !1 && (t.rootStyle != null ? l.style = t.rootStyle : l.style = `background-color:${t.bg};color:${t.fg}`), c !== !1 && c != null && (l.tabindex = c.toString());
  for (const [v, b] of Object.entries(t.meta || {})) v.startsWith("_") || (l[v] = b);
  let u = {
      type: "element",
      tagName: "pre",
      properties: l,
      children: [],
      data: t.data
    },
    h = {
      type: "element",
      tagName: "code",
      properties: {},
      children: s
    };
  const p = [],
    g = {
      ...n,
      structure: a,
      addClassToHast: W4l,
      get source() {
        return n.source;
      },
      get tokens() {
        return e;
      },
      get options() {
        return t;
      },
      get root() {
        return o;
      },
      get pre() {
        return u;
      },
      get code() {
        return h;
      },
      get lines() {
        return p;
      }
    };
  if (e.forEach((v, b) => {
    b && (a === "inline" ? o.children.push({
      type: "element",
      tagName: "br",
      properties: {},
      children: []
    }) : a === "classic" && s.push({
      type: "text",
      value: `
`
    }));
    let y = {
        type: "element",
        tagName: "span",
        properties: {
          class: "line"
        },
        children: []
      },
      w = 0;
    for (const E of v) {
      let x = {
        type: "element",
        tagName: "span",
        properties: {
          ...E.htmlAttrs
        },
        children: [{
          type: "text",
          value: E.content
        }]
      };
      const A = axs(E.htmlStyle || BLi(E));
      A && (x.properties.style = A);
      for (const M of r) x = M?.span?.call(g, x, b + 1, w, y, E) || x;
      a === "inline" ? o.children.push(x) : a === "classic" && y.children.push(x), w += E.content.length;
    }
    if (a === "classic") {
      for (const E of r) y = E?.line?.call(g, y, b + 1) || y;
      p.push(y), s.push(y);
    } else a === "inline" && p.push(y);
  }), a === "classic") {
    for (const v of r) h = v?.code?.call(g, h) || h;
    u.children.push(h);
    for (const v of r) u = v?.pre?.call(g, u) || u;
    o.children.push(u);
  } else if (a === "inline") {
    const v = [];
    let b = {
      type: "element",
      tagName: "span",
      properties: {
        class: "line"
      },
      children: []
    };
    for (const w of o.children) w.type === "element" && w.tagName === "br" ? (v.push(b), b = {
      type: "element",
      tagName: "span",
      properties: {
        class: "line"
      },
      children: []
    }) : (w.type === "element" || w.type === "text") && b.children.push(w);
    v.push(b);
    let y = {
      type: "element",
      tagName: "code",
      properties: {},
      children: v
    };
    for (const w of r) y = w?.code?.call(g, y) || y;
    o.children = [];
    for (let w = 0; w < y.children.length; w++) {
      w > 0 && o.children.push({
        type: "element",
        tagName: "br",
        properties: {},
        children: []
      });
      const E = y.children[w];
      E.type === "element" && o.children.push(...E.children);
    }
  }
  let f = o;
  for (const v of r) f = v?.root?.call(g, f) || f;
  return i && PLi(f, i), f;
}
function Mxf(e) {
  return e.map(t => {
    const n = [];
    let i = "",
      r;
    return t.forEach((s, o) => {
      const a = !(s.fontStyle && (s.fontStyle & lq.Underline || s.fontStyle & lq.Strikethrough));
      a && s.content.match(/^\s+$/) && t[o + 1] ? (r === void 0 && (r = s.offset), i += s.content) : i ? (a ? n.push({
        ...s,
        offset: r,
        content: i + s.content
      }) : n.push({
        content: i,
        offset: r
      }, s), r = void 0, i = "") : n.push(s);
    }), n;
  });
}
function Dxf(e) {
  return e.map(t => t.flatMap(n => {
    if (n.content.match(/^\s+$/)) return n;
    const i = n.content.match(/^(\s*)(.*?)(\s*)$/);
    if (!i) return n;
    const [, r, s, o] = i;
    if (!r && !o) return n;
    const a = [{
      ...n,
      offset: n.offset + r.length,
      content: s
    }];
    return r && a.unshift({
      content: r,
      offset: n.offset
    }), o && a.push({
      content: o,
      offset: n.offset + r.length + s.length
    }), a;
  }));
}
function Pxf(e) {
  return e.map(t => {
    const n = [];
    for (const i of t) {
      if (n.length === 0) {
        n.push({
          ...i
        });
        continue;
      }
      const r = n[n.length - 1],
        s = axs(r.htmlStyle || BLi(r)),
        o = axs(i.htmlStyle || BLi(i)),
        a = r.fontStyle && (r.fontStyle & lq.Underline || r.fontStyle & lq.Strikethrough),
        c = i.fontStyle && (i.fontStyle & lq.Underline || i.fontStyle & lq.Strikethrough);
      !a && !c && s === o ? r.content += i.content : n.push({
        ...i
      });
    }
    return n;
  });
}
function Lxf(e, t, n) {
  const i = {
    meta: {},
    options: n,
    codeToHast: (s, o) => HLi(e, s, o),
    codeToTokens: (s, o) => $Li(e, s, o)
  };
  let r = X4l(HLi(e, t, n, i));
  for (const s of ULi(n)) r = s.postprocess?.call(i, r, n) || r;
  return r;
}
function Nxf(e) {
  const t = cIf(e);
  return {
    getLastGrammarState: (...n) => dIf(t, ...n),
    codeToTokensBase: (n, i) => cxs(t, n, i),
    codeToTokensWithThemes: (n, i) => c4l(t, n, i),
    codeToTokens: (n, i) => $Li(t, n, i),
    codeToHast: (n, i) => HLi(t, n, i),
    codeToHtml: (n, i) => Lxf(t, n, i),
    getBundledLanguages: () => ({}),
    getBundledThemes: () => ({}),
    ...t,
    getInternalContext: () => t
  };
}
var WLi,
  q4l,
  z4l,
  lQe,
  GLi,
  K4l,
  Y4l,
  X4l,
  Oxf = W({
    "index.js"() {
      I(), f6l(), _If(), i4l(), fxf(), WLi = "light-dark()", q4l = ["color", "background-color"], z4l = [Sxf()], lQe = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightBlack", "brightRed", "brightGreen", "brightYellow", "brightBlue", "brightMagenta", "brightCyan", "brightWhite"], GLi = {
        1: "bold",
        2: "dim",
        3: "italic",
        4: "underline",
        7: "reverse",
        8: "hidden",
        9: "strikethrough"
      }, K4l = {
        black: "#000000",
        red: "#bb0000",
        green: "#00bb00",
        yellow: "#bbbb00",
        blue: "#0000bb",
        magenta: "#ff00ff",
        cyan: "#00bbbb",
        white: "#eeeeee",
        brightBlack: "#555555",
        brightRed: "#ff5555",
        brightGreen: "#00ff00",
        brightYellow: "#ffff55",
        brightBlue: "#5555ff",
        brightMagenta: "#ff55ff",
        brightCyan: "#55ffff",
        brightWhite: "#ffffff"
      }, Y4l = {
        black: "#000000",
        red: "#cd3131",
        green: "#0DBC79",
        yellow: "#E5E510",
        blue: "#2472C8",
        magenta: "#BC3FBC",
        cyan: "#11A8CD",
        white: "#E5E5E5",
        brightBlack: "#666666",
        brightRed: "#F14C4C",
        brightGreen: "#23D18B",
        brightYellow: "#F5F543",
        brightBlue: "#3B8EEA",
        brightMagenta: "#D670D6",
        brightCyan: "#29B8DB",
        brightWhite: "#FFFFFF"
      }, X4l = pxf;
    }
  }),
  Z4l,
  Q4l,
  J4l,
  lxs,
  eUl,
  Fxf = W({
    "scanner-BFcBmQR1.js"() {
      I(), Z4l = Object.defineProperty, Q4l = (e, t, n) => t in e ? Z4l(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, J4l = (e, t, n) => Q4l(e, typeof t != "symbol" ? t + "" : t, n), lxs = 4294967295, eUl = class {
        constructor(e, t = {}) {
          J4l(this, "regexps"), this.patterns = e, this.options = t;
          const {
            forgiving: n = !1,
            cache: i,
            regexConstructor: r
          } = t;
          if (!r) throw new Error("Option `regexConstructor` is not provided");
          this.regexps = e.map(s => {
            if (typeof s != "string") return s;
            const o = i?.get(s);
            if (o) {
              if (o instanceof RegExp) return o;
              if (n) return null;
              throw o;
            }
            try {
              const a = r(s);
              return i?.set(s, a), a;
            } catch (a) {
              if (i?.set(s, a), n) return null;
              throw a;
            }
          });
        }
        findNextMatchSync(e, t, n) {
          const i = typeof e == "string" ? e : e.content,
            r = [];
          function s(o, a, c = 0) {
            return {
              index: o,
              captureIndices: a.indices.map(l => l == null ? {
                start: lxs,
                end: lxs,
                length: 0
              } : {
                start: l[0] + c,
                end: l[1] + c,
                length: l[1] - l[0]
              })
            };
          }
          for (let o = 0; o < this.regexps.length; o++) {
            const a = this.regexps[o];
            if (a) try {
              a.lastIndex = t;
              const c = a.exec(i);
              if (!c) continue;
              if (c.index === t) return s(o, c, 0);
              r.push([o, c, 0]);
            } catch (c) {
              if (this.options.forgiving) continue;
              throw c;
            }
          }
          if (r.length) {
            const o = Math.min(...r.map(a => a[1].index));
            for (const [a, c, l] of r) if (c.index === o) return s(a, c, l);
          }
          return null;
        }
      };
    }
  });
function GUt(e) {
  if ([...e].length !== 1) throw new Error(`Expected "${e}" to be a single code point`);
  return e.codePointAt(0);
}
function Bxf(e, t, n) {
  return e.has(t) || e.set(t, n), e.get(t);
}
function jUt(e, t) {
  if (e == null) throw new Error(t ?? "Value expected");
  return e;
}
var jLi,
  F$,
  uxs = W({
    "utils.js"() {
      I(), jLi = new Set(["alnum", "alpha", "ascii", "blank", "cntrl", "digit", "graph", "lower", "print", "punct", "space", "upper", "word", "xdigit"]), F$ = String.raw;
    }
  });
function Uxf(e, t = {}) {
  const n = {
    flags: "",
    ...t,
    rules: {
      captureGroup: !1,
      singleline: !1,
      ...t.rules
    }
  };
  if (typeof e != "string") throw new Error("String expected as pattern");
  const i = iAf(n.flags),
    r = [i.extended],
    s = {
      captureGroup: n.rules.captureGroup,
      getCurrentModX() {
        return r.at(-1);
      },
      numOpenGroups: 0,
      popModX() {
        r.pop();
      },
      pushModX(h) {
        r.push(h);
      },
      replaceCurrentModX(h) {
        r[r.length - 1] = h;
      },
      singleline: n.rules.singleline
    };
  let o = [],
    a;
  for (yEn.lastIndex = 0; a = yEn.exec(e);) {
    const h = $xf(s, e, a[0], yEn.lastIndex);
    h.tokens ? o.push(...h.tokens) : h.token && o.push(h.token), h.lastIndex !== void 0 && (yEn.lastIndex = h.lastIndex);
  }
  const c = [];
  let l = 0;
  o.filter(h => h.type === "GroupOpen").forEach(h => {
    h.kind === "capturing" ? h.number = ++l : h.raw === "(" && c.push(h);
  }), l || c.forEach((h, p) => {
    h.kind = "capturing", h.number = p + 1;
  });
  const u = l || c.length;
  return {
    tokens: o.map(h => h.type === "EscapedNumber" ? sAf(h, u) : h).flat(),
    flags: i
  };
}
function $xf(e, t, n, i) {
  const [r, s] = n;
  if (n === "[" || n === "[^") {
    const o = Hxf(t, n, i);
    return {
      tokens: o.tokens,
      lastIndex: o.lastIndex
    };
  }
  if (r === "\\") {
    if ("AbBGyYzZ".includes(s)) return {
      token: nUl(n, n)
    };
    if (/^\\g[<']/.test(n)) {
      if (!/^\\g(?:<[^>]+>|'[^']+')$/.test(n)) throw new Error(`Invalid group name "${n}"`);
      return {
        token: Zxf(n)
      };
    }
    if (/^\\k[<']/.test(n)) {
      if (!/^\\k(?:<[^>]+>|'[^']+')$/.test(n)) throw new Error(`Invalid group name "${n}"`);
      return {
        token: iUl(n)
      };
    }
    if (s === "K") return {
      token: sUl("keep", n)
    };
    if (s === "N" || s === "R") return {
      token: xbt("newline", n, {
        negate: s === "N"
      })
    };
    if (s === "O") return {
      token: xbt("any", n)
    };
    if (s === "X") return {
      token: xbt("text_segment", n)
    };
    const o = tUl(n, {
      inCharClass: !1
    });
    return Array.isArray(o) ? {
      tokens: o
    } : {
      token: o
    };
  }
  if (r === "(") {
    if (s === "*") return {
      token: eAf(n)
    };
    if (n === "(?{") throw new Error(`Unsupported callout "${n}"`);
    if (n.startsWith("(?#")) {
      if (t[i] !== ")") throw new Error('Unclosed comment group "(?#"');
      return {
        lastIndex: i + 1
      };
    }
    if (/^\(\?[-imx]+[:)]$/.test(n)) return {
      token: Jxf(n, e)
    };
    if (e.pushModX(e.getCurrentModX()), e.numOpenGroups++, n === "(" && !e.captureGroup || n === "(?:") return {
      token: VUt("group", n)
    };
    if (n === "(?>") return {
      token: VUt("atomic", n)
    };
    if (n === "(?=" || n === "(?!" || n === "(?<=" || n === "(?<!") return {
      token: VUt(n[2] === "<" ? "lookbehind" : "lookahead", n, {
        negate: n.endsWith("!")
      })
    };
    if (n === "(" && e.captureGroup || n.startsWith("(?<") && n.endsWith(">") || n.startsWith("(?'") && n.endsWith("'")) return {
      token: VUt("capturing", n, {
        ...(n !== "(" && {
          name: n.slice(3, -1)
        })
      })
    };
    if (n.startsWith("(?~")) {
      if (n === "(?~|") throw new Error(`Unsupported absence function kind "${n}"`);
      return {
        token: VUt("absence_repeater", n)
      };
    }
    throw n === "(?(" ? new Error(`Unsupported conditional "${n}"`) : new Error(`Invalid or unsupported group option "${n}"`);
  }
  if (n === ")") {
    if (e.popModX(), e.numOpenGroups--, e.numOpenGroups < 0) throw new Error('Unmatched ")"');
    return {
      token: Kxf(n)
    };
  }
  if (e.getCurrentModX()) {
    if (n === "#") {
      const o = t.indexOf(`
`, i);
      return {
        lastIndex: o === -1 ? t.length : o
      };
    }
    if (/^\s$/.test(n)) {
      const o = /\s+/y;
      return o.lastIndex = i, {
        lastIndex: o.exec(t) ? o.lastIndex : i
      };
    }
  }
  if (n === ".") return {
    token: xbt("dot", n)
  };
  if (n === "^" || n === "$") {
    const o = e.singleline ? {
      "^": F$`\A`,
      $: F$`\Z`
    }[n] : n;
    return {
      token: nUl(o, n)
    };
  }
  return n === "|" ? {
    token: Gxf(n)
  } : VLi.test(n) ? {
    tokens: oAf(n)
  } : {
    token: E4e(GUt(n), n)
  };
}
function Hxf(e, t, n) {
  const i = [rUl(t[1] === "^", t)];
  let r = 1,
    s;
  for (qLi.lastIndex = n; s = qLi.exec(e);) {
    const o = s[0];
    if (o[0] === "[" && o[1] !== ":") r++, i.push(rUl(o[1] === "^", o));else if (o === "]") {
      if (i.at(-1).type === "CharacterClassOpen") i.push(E4e(93, o));else if (r--, i.push(jxf(o)), !r) break;
    } else {
      const a = Wxf(o);
      Array.isArray(a) ? i.push(...a) : i.push(a);
    }
  }
  return {
    tokens: i,
    lastIndex: qLi.lastIndex || e.length
  };
}
function Wxf(e) {
  if (e[0] === "\\") return tUl(e, {
    inCharClass: !0
  });
  if (e[0] === "[") {
    const t = /\[:(?<negate>\^?)(?<name>[a-z]+):\]/.exec(e);
    if (!t || !jLi.has(t.groups.name)) throw new Error(`Invalid POSIX class "${e}"`);
    return xbt("posix", e, {
      value: t.groups.name,
      negate: !!t.groups.negate
    });
  }
  return e === "-" ? Vxf(e) : e === "&&" ? qxf(e) : E4e(GUt(e), e);
}