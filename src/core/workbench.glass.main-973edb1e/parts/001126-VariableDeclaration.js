var ifi,
  Z81 = L({
    "element.js"() {
      E(), VMh(), c6r(), aSn(), u6r(), n$h(), K81(), Qpi(), qva(), ifi = {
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
function r$h(t, e, n, i) {
  return n && n.type === "element" && (n.tagName === "script" || n.tagName === "style") ? t.value : KSn(t.value, Object.assign({}, i.settings.characterReferences, {
    subset: s$h
  }));
}
var s$h,
  o$h = L({
    "text.js"() {
      E(), qva(), s$h = ["<", "&"];
    }
  });
function J81(t, e, n, i) {
  return i.settings.allowDangerousHtml ? t.value : r$h(t, e, n, i);
}
var eU1 = L({
  "raw.js"() {
    E(), o$h();
  }
});
function tU1(t, e, n, i) {
  return i.all(t);
}
var nU1 = L({
  "root.js"() {
    E();
  }
});
function iU1(t) {
  throw new Error("Expected node, not `" + t + "`");
}
function rU1(t) {
  const e = t;
  throw new Error("Cannot compile unknown node `" + e.type + "`");
}
var a$h,
  sU1 = L({
    "index.js"() {
      E(), qha(), x81(), R81(), Z81(), eU1(), nU1(), o$h(), a$h = Wha("type", {
        invalid: iU1,
        unknown: rU1,
        handlers: {
          comment: I81,
          doctype: A81,
          element: Y81,
          raw: J81,
          root: tU1,
          text: r$h
        }
      });
    }
  });
function oU1(t, e) {
  const n = e || l$h,
    i = n.quote || '"',
    r = i === '"' ? "'" : '"';
  if (i !== '"' && i !== "'") throw new Error("Invalid quote `" + i + "`, expected `'` or `\"`");
  return {
    one: aU1,
    all: lU1,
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
      voids: n.voids || Kha,
      characterReferences: n.characterReferences || c$h,
      closeSelfClosing: n.closeSelfClosing || !1,
      closeEmptyElements: n.closeEmptyElements || !1
    },
    schema: n.space === "svg" ? u5e : Njt,
    quote: i,
    alternative: r
  }.one(Array.isArray(t) ? {
    type: "root",
    children: t
  } : t, void 0, void 0);
}
function aU1(t, e, n) {
  return a$h(t, e, n, this);
}
function lU1(t) {
  const e = [],
    n = t && t.children || u$h;
  let i = -1;
  for (; ++i < n.length;) e[i] = this.one(n[i], i, t);
  return e.join("");
}
var l$h,
  c$h,
  u$h,
  cU1 = L({
    "index.js"() {
      E(), wPh(), aSn(), sU1(), l$h = {}, c$h = {}, u$h = [];
    }
  });
function d$h(t, e) {
  var n;
  if (!e) return t;
  t.properties || (t.properties = {}), (n = t.properties).class || (n.class = []), typeof t.properties.class == "string" && (t.properties.class = t.properties.class.split(/\s+/g)), Array.isArray(t.properties.class) || (t.properties.class = []);
  const i = Array.isArray(e) ? e : e.split(/\s+/g);
  for (const r of i) r && !t.properties.class.includes(r) && t.properties.class.push(r);
  return t;
}
function uU1(t) {
  const e = gFr(t, !0).map(([r]) => r);
  function n(r) {
    if (r === t.length) return {
      line: e.length - 1,
      character: e[e.length - 1].length
    };
    let s = r,
      o = 0;
    for (const a of e) {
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
    for (let a = 0; a < r; a++) o += e[a].length;
    return o += s, o;
  }
  return {
    lines: e,
    indexToPos: n,
    posToIndex: i
  };
}
function dU1(t, e) {
  let n = 0;
  const i = [];
  for (const r of e) r > n && i.push({
    ...t,
    content: t.content.slice(n, r),
    offset: t.offset + n
  }), n = r;
  return n < t.content.length && i.push({
    ...t,
    content: t.content.slice(n),
    offset: t.offset + n
  }), i;
}
function hU1(t, e) {
  const n = Array.from(e instanceof Set ? e : new Set(e)).sort((i, r) => i - r);
  return n.length ? t.map(i => i.flatMap(r => {
    const s = n.filter(o => r.offset < o && o < r.offset + r.content.length).map(o => o - r.offset).sort((o, a) => o - a);
    return s.length ? dU1(r, s) : r;
  })) : t;
}
function pU1(t, e, n, i, r = "css-vars") {
  const s = {
      content: t.content,
      explanation: t.explanation,
      offset: t.offset
    },
    o = e.map(u => kFr(t.variants[u])),
    a = new Set(o.flatMap(u => Object.keys(u))),
    l = {},
    c = (u, d) => {
      const h = d === "color" ? "" : d === "background-color" ? "-bg" : `-${d}`;
      return n + e[u] + (d === "color" ? "" : h);
    };
  return o.forEach((u, d) => {
    for (const h of a) {
      const p = u[h] || "inherit";
      if (d === 0 && i && f$h.includes(h)) {
        if (i === EFr && o.length > 1) {
          const f = e.findIndex(_ => _ === "light"),
            g = e.findIndex(_ => _ === "dark");
          if (f === -1 || g === -1) throw new x4('When using `defaultColor: "light-dark()"`, you must provide both `light` and `dark` themes');
          l[h] = `light-dark(${o[f][h] || "inherit"}, ${o[g][h] || "inherit"})`, r === "css-vars" && (l[c(d, h)] = p);
        } else l[h] = p;
      } else r === "css-vars" && (l[c(d, h)] = p);
    }
  }), s.htmlStyle = l, s;
}
function kFr(t) {
  const e = {};
  if (t.color && (e.color = t.color), t.bgColor && (e["background-color"] = t.bgColor), t.fontStyle) {
    t.fontStyle & wne.Italic && (e["font-style"] = "italic"), t.fontStyle & wne.Bold && (e["font-weight"] = "bold");
    const n = [];
    t.fontStyle & wne.Underline && n.push("underline"), t.fontStyle & wne.Strikethrough && n.push("line-through"), n.length && (e["text-decoration"] = n.join(" "));
  }
  return e;
}
function Kva(t) {
  return typeof t == "string" ? t : Object.entries(t).map(([e, n]) => `${e}:${n}`).join(";");
}
function mU1() {
  const t = new WeakMap();
  function e(n) {
    if (!t.has(n.meta)) {
      let i = function (o) {
        if (typeof o == "number") {
          if (o < 0 || o > n.source.length) throw new x4(`Invalid decoration offset: ${o}. Code length: ${n.source.length}`);
          return {
            ...r.indexToPos(o),
            offset: o
          };
        } else {
          const a = r.lines[o.line];
          if (a === void 0) throw new x4(`Invalid decoration position ${JSON.stringify(o)}. Lines length: ${r.lines.length}`);
          let l = o.character;
          if (l < 0 && (l = a.length + l), l < 0 || l > a.length) throw new x4(`Invalid decoration position ${JSON.stringify(o)}. Line ${o.line} length: ${a.length}`);
          return {
            ...o,
            character: l,
            offset: r.posToIndex(o.line, l)
          };
        }
      };
      const r = uU1(n.source),
        s = (n.options.decorations || []).map(o => ({
          ...o,
          start: i(o.start),
          end: i(o.end)
        }));
      fU1(s), t.set(n.meta, {
        decorations: s,
        converter: r,
        source: n.source
      });
    }
    return t.get(n.meta);
  }
  return {
    name: "shiki:decorations",
    tokens(n) {
      if (this.options.decorations?.length) return hU1(n, e(this).decorations.flatMap(i => [i.start.offset, i.end.offset]));
    },
    code(n) {
      if (!this.options.decorations?.length) return;
      const i = e(this),
        r = Array.from(n.children).filter(u => u.type === "element" && u.tagName === "span");
      if (r.length !== i.converter.lines.length) throw new x4(`Number of lines in code element (${r.length}) does not match the number of lines in the source (${i.converter.lines.length}). Failed to apply decorations.`);
      function s(u, d, h, p) {
        const f = r[u];
        let g = "",
          _ = -1,
          b = -1;
        if (d === 0 && (_ = 0), h === 0 && (b = 0), h === Number.POSITIVE_INFINITY && (b = f.children.length), _ === -1 || b === -1) for (let S = 0; S < f.children.length; S++) g += h$h(f.children[S]), _ === -1 && g.length === d && (_ = S + 1), b === -1 && g.length === h && (b = S + 1);
        if (_ === -1) throw new x4(`Failed to find start index for decoration ${JSON.stringify(p.start)}`);
        if (b === -1) throw new x4(`Failed to find end index for decoration ${JSON.stringify(p.end)}`);
        const y = f.children.slice(_, b);
        if (!p.alwaysWrap && y.length === f.children.length) a(f, p, "line");else if (!p.alwaysWrap && y.length === 1 && y[0].type === "element") a(y[0], p, "token");else {
          const S = {
            type: "element",
            tagName: "span",
            properties: {},
            children: y
          };
          a(S, p, "wrapper"), f.children.splice(_, y.length, S);
        }
      }
      function o(u, d) {
        r[u] = a(r[u], d, "line");
      }
      function a(u, d, h) {
        const p = d.properties || {},
          f = d.transform || (g => g);
        return u.tagName = d.tagName || "span", u.properties = {
          ...u.properties,
          ...p,
          class: u.properties.class
        }, d.properties?.class && d$h(u, d.properties.class), u = f(u, h) || u, u;
      }
      const l = [],
        c = i.decorations.sort((u, d) => d.start.offset - u.start.offset || u.end.offset - d.end.offset);
      for (const u of c) {
        const {
          start: d,
          end: h
        } = u;
        if (d.line === h.line) s(d.line, d.character, h.character, u);else if (d.line < h.line) {
          s(d.line, d.character, Number.POSITIVE_INFINITY, u);
          for (let p = d.line + 1; p < h.line; p++) l.unshift(() => o(p, u));
          s(h.line, 0, h.character, u);
        }
      }
      l.forEach(u => u());
    }
  };
}
function fU1(t) {
  for (let e = 0; e < t.length; e++) {
    const n = t[e];
    if (n.start.offset > n.end.offset) throw new x4(`Invalid decoration range: ${JSON.stringify(n.start)} - ${JSON.stringify(n.end)}`);
    for (let i = e + 1; i < t.length; i++) {
      const r = t[i],
        s = n.start.offset <= r.start.offset && r.start.offset < n.end.offset,
        o = n.start.offset < r.end.offset && r.end.offset <= n.end.offset,
        a = r.start.offset <= n.start.offset && n.start.offset < r.end.offset,
        l = r.start.offset < n.end.offset && n.end.offset <= r.end.offset;
      if (s || o || a || l) {
        if (s && o || a && l || a && n.start.offset === n.end.offset || o && r.start.offset === r.end.offset) continue;
        throw new x4(`Decorations ${JSON.stringify(n.start)} and ${JSON.stringify(r.start)} intersect.`);
      }
    }
  }
}
function h$h(t) {
  return t.type === "text" ? t.value : t.type === "element" ? t.children.map(h$h).join("") : "";
}
function wFr(t) {
  const e = gU1(t.transformers || []);
  return [...e.pre, ...e.normal, ...e.post, ...g$h];
}
function gU1(t) {
  const e = [],
    n = [],
    i = [];
  for (const r of t) switch (r.enforce) {
    case "pre":
      e.push(r);
      break;
    case "post":
      n.push(r);
      break;
    default:
      i.push(r);
  }
  return {
    pre: e,
    post: n,
    normal: i
  };
}
function vU1(t, e) {
  const n = t.indexOf("\x1B", e);
  if (n !== -1 && t[n + 1] === "[") {
    const i = t.indexOf("m", n);
    if (i !== -1) return {
      sequence: t.substring(n + 2, i).split(";"),
      startPosition: n,
      position: i + 1
    };
  }
  return {
    position: t.length
  };
}
function p$h(t) {
  const e = t.shift();
  if (e === "2") {
    const n = t.splice(0, 3).map(i => Number.parseInt(i));
    return n.length !== 3 || n.some(i => Number.isNaN(i)) ? void 0 : {
      type: "rgb",
      rgb: n
    };
  } else if (e === "5") {
    const n = t.shift();
    if (n) return {
      type: "table",
      index: Number(n)
    };
  }
}
function _U1(t) {
  const e = [];
  for (; t.length > 0;) {
    const n = t.shift();
    if (!n) continue;
    const i = Number.parseInt(n);
    if (!Number.isNaN(i)) if (i === 0) e.push({
      type: "resetAll"
    });else if (i <= 9) IFr[i] && e.push({
      type: "setDecoration",
      value: IFr[i]
    });else if (i <= 29) {
      const r = IFr[i - 20];
      r && (e.push({
        type: "resetDecoration",
        value: r
      }), r === "dim" && e.push({
        type: "resetDecoration",
        value: "bold"
      }));
    } else if (i <= 37) e.push({
      type: "setForegroundColor",
      value: {
        type: "named",
        name: Tkt[i - 30]
      }
    });else if (i === 38) {
      const r = p$h(t);
      r && e.push({
        type: "setForegroundColor",
        value: r
      });
    } else if (i === 39) e.push({
      type: "resetForegroundColor"
    });else if (i <= 47) e.push({
      type: "setBackgroundColor",
      value: {
        type: "named",
        name: Tkt[i - 40]
      }
    });else if (i === 48) {
      const r = p$h(t);
      r && e.push({
        type: "setBackgroundColor",
        value: r
      });
    } else i === 49 ? e.push({
      type: "resetBackgroundColor"
    }) : i === 53 ? e.push({
      type: "setDecoration",
      value: "overline"
    }) : i === 55 ? e.push({
      type: "resetDecoration",
      value: "overline"
    }) : i >= 90 && i <= 97 ? e.push({
      type: "setForegroundColor",
      value: {
        type: "named",
        name: Tkt[i - 90 + 8]
      }
    }) : i >= 100 && i <= 107 && e.push({
      type: "setBackgroundColor",
      value: {
        type: "named",
        name: Tkt[i - 100 + 8]
      }
    });
  }
  return e;
}
function bU1() {
  let t = null,
    e = null,
    n = new Set();
  return {
    parse(i) {
      const r = [];
      let s = 0;
      do {
        const o = vU1(i, s),
          a = o.sequence ? i.substring(s, o.startPosition) : i.substring(s);
        if (a.length > 0 && r.push({
          value: a,
          foreground: t,
          background: e,
          decorations: new Set(n)
        }), o.sequence) {
          const l = _U1(o.sequence);
          for (const c of l) c.type === "resetAll" ? (t = null, e = null, n.clear()) : c.type === "resetForegroundColor" ? t = null : c.type === "resetBackgroundColor" ? e = null : c.type === "resetDecoration" && n.delete(c.value);
          for (const c of l) c.type === "setForegroundColor" ? t = c.value : c.type === "setBackgroundColor" ? e = c.value : c.type === "setDecoration" && n.add(c.value);
        }
        s = o.position;
      } while (s < i.length);
      return r;
    }
  };
}
function yU1(t = v$h) {
  function e(a) {
    return t[a];
  }
  function n(a) {
    return `#${a.map(l => Math.max(0, Math.min(l, 255)).toString(16).padStart(2, "0")).join("")}`;
  }
  let i;
  function r() {
    if (i) return i;
    i = [];
    for (let c = 0; c < Tkt.length; c++) i.push(e(Tkt[c]));
    let a = [0, 95, 135, 175, 215, 255];
    for (let c = 0; c < 6; c++) for (let u = 0; u < 6; u++) for (let d = 0; d < 6; d++) i.push(n([a[c], a[u], a[d]]));
    let l = 8;
    for (let c = 0; c < 24; c++, l += 10) i.push(n([l, l, l]));
    return i;
  }
  function s(a) {
    return r()[a];
  }
  function o(a) {
    switch (a.type) {
      case "named":
        return e(a.name);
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
function SU1(t, e, n) {
  const i = pFr(t, n),
    r = gFr(e),
    s = yU1(Object.fromEntries(Tkt.map(a => {
      const l = `terminal.ansi${a[0].toUpperCase()}${a.substring(1)}`;
      return [a, t.colors?.[l] || _$h[a]];
    }))),
    o = bU1();
  return r.map(a => o.parse(a[0]).map(l => {
    let c, u;
    l.decorations.has("reverse") ? (c = l.background ? s.value(l.background) : t.bg, u = l.foreground ? s.value(l.foreground) : t.fg) : (c = l.foreground ? s.value(l.foreground) : t.fg, u = l.background ? s.value(l.background) : void 0), c = Ckt(c, i), u = Ckt(u, i), l.decorations.has("dim") && (c = kU1(c));
    let d = wne.None;
    return l.decorations.has("bold") && (d |= wne.Bold), l.decorations.has("italic") && (d |= wne.Italic), l.decorations.has("underline") && (d |= wne.Underline), l.decorations.has("strikethrough") && (d |= wne.Strikethrough), {
      content: l.value,
      offset: a[1],
      color: c,
      bgColor: u,
      fontStyle: d
    };
  }));
}
function kU1(t) {
  const e = t.match(/#([0-9a-f]{3,8})/i);
  if (e) {
    const i = e[1];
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
  const n = t.match(/var\((--[\w-]+-ansi-[\w-]+)\)/);
  return n ? `var(${n[1]}-dim)` : t;
}
function Yva(t, e, n = {}) {
  const i = t.resolveLangAlias(n.lang || "text"),
    {
      theme: r = t.getLoadedThemes()[0]
    } = n;
  if (!mFr(i) && !fFr(r) && i === "ansi") {
    const {
      theme: s
    } = t.setTheme(r);
    return SU1(s, e, n);
  }
  return Ajh(t, e, n);
}
function CFr(t, e, n) {
  let i, r, s, o, a, l;
  if ("themes" in n) {
    const {
        defaultColor: c = "light",
        cssVariablePrefix: u = "--shiki-",
        colorsRendering: d = "css-vars"
      } = n,
      h = Object.entries(n.themes).filter(b => b[1]).map(b => ({
        color: b[0],
        theme: b[1]
      })).sort((b, y) => b.color === c ? -1 : y.color === c ? 1 : 0);
    if (h.length === 0) throw new x4("`themes` option must not be empty");
    const p = Pjh(t, e, n, Yva);
    if (l = tfi(p), c && EFr !== c && !h.find(b => b.color === c)) throw new x4(`\`themes\` option must contain the defaultColor key \`${c}\``);
    const f = h.map(b => t.getTheme(b.theme)),
      g = h.map(b => b.color);
    s = p.map(b => b.map(y => pU1(y, g, u, c, d))), l && vFr(s, l);
    const _ = h.map(b => pFr(b.theme, n));
    r = m$h(h, f, _, u, c, "fg", d), i = m$h(h, f, _, u, c, "bg", d), o = `shiki-themes ${f.map(b => b.name).join(" ")}`, a = c ? void 0 : [r, i].join(";");
  } else if ("theme" in n) {
    const c = pFr(n.theme, n);
    s = Yva(t, e, n);
    const u = t.getTheme(n.theme);
    i = Ckt(u.bg, c), r = Ckt(u.fg, c), o = u.name, l = tfi(s);
  } else throw new x4("Invalid options, either `theme` or `themes` must be provided");
  return {
    tokens: s,
    fg: r,
    bg: i,
    themeName: o,
    rootStyle: a,
    grammarState: l
  };
}
function m$h(t, e, n, i, r, s, o) {
  return t.map((a, l) => {
    const c = Ckt(e[l][s], n[l]) || "inherit",
      u = `${i + a.color}${s === "bg" ? "-bg" : ""}:${c}`;
    if (l === 0 && r) {
      if (r === EFr && t.length > 1) {
        const d = t.findIndex(p => p.color === "light"),
          h = t.findIndex(p => p.color === "dark");
        if (d === -1 || h === -1) throw new x4('When using `defaultColor: "light-dark()"`, you must provide both `light` and `dark` themes');
        return `light-dark(${Ckt(e[d][s], n[d]) || "inherit"}, ${Ckt(e[h][s], n[h]) || "inherit"});${u}`;
      }
      return c;
    }
    return o === "css-vars" ? u : null;
  }).filter(a => !!a).join(";");
}
function TFr(t, e, n, i = {
  meta: {},
  options: n,
  codeToHast: (r, s) => TFr(t, r, s),
  codeToTokens: (r, s) => CFr(t, r, s)
}) {
  let r = e;
  for (const f of wFr(n)) r = f.preprocess?.call(i, r, n) || r;
  let {
    tokens: s,
    fg: o,
    bg: a,
    themeName: l,
    rootStyle: c,
    grammarState: u
  } = CFr(t, r, n);
  const {
    mergeWhitespaces: d = !0,
    mergeSameStyleTokens: h = !1
  } = n;
  d === !0 ? s = CU1(s) : d === "never" && (s = TU1(s)), h && (s = EU1(s));
  const p = {
    ...i,
    get source() {
      return r;
    }
  };
  for (const f of wFr(n)) s = f.tokens?.call(p, s) || s;
  return wU1(s, {
    ...n,
    fg: o,
    bg: a,
    themeName: l,
    rootStyle: n.rootStyle === !1 ? !1 : n.rootStyle ?? c
  }, p, u);
}
function wU1(t, e, n, i = tfi(t)) {
  const r = wFr(e),
    s = [],
    o = {
      type: "root",
      children: []
    },
    {
      structure: a = "classic",
      tabindex: l = "0"
    } = e,
    c = {
      class: `shiki ${e.themeName || ""}`
    };
  e.rootStyle !== !1 && (e.rootStyle != null ? c.style = e.rootStyle : c.style = `background-color:${e.bg};color:${e.fg}`), l !== !1 && l != null && (c.tabindex = l.toString());
  for (const [g, _] of Object.entries(e.meta || {})) g.startsWith("_") || (c[g] = _);
  let u = {
      type: "element",
      tagName: "pre",
      properties: c,
      children: [],
      data: e.data
    },
    d = {
      type: "element",
      tagName: "code",
      properties: {},
      children: s
    };
  const h = [],
    p = {
      ...n,
      structure: a,
      addClassToHast: d$h,
      get source() {
        return n.source;
      },
      get tokens() {
        return t;
      },
      get options() {
        return e;
      },
      get root() {
        return o;
      },
      get pre() {
        return u;
      },
      get code() {
        return d;
      },
      get lines() {
        return h;
      }
    };
  if (t.forEach((g, _) => {
    _ && (a === "inline" ? o.children.push({
      type: "element",
      tagName: "br",
      properties: {},
      children: []
    }) : a === "classic" && s.push({
      type: "text",
      value: `
`
    }));
    let b = {
        type: "element",
        tagName: "span",
        properties: {
          class: "line"
        },
        children: []
      },
      y = 0;
    for (const S of g) {
      let k = {
        type: "element",
        tagName: "span",
        properties: {
          ...S.htmlAttrs
        },
        children: [{
          type: "text",
          value: S.content
        }]
      };
      const w = Kva(S.htmlStyle || kFr(S));
      w && (k.properties.style = w);
      for (const T of r) k = T?.span?.call(p, k, _ + 1, y, b, S) || k;
      a === "inline" ? o.children.push(k) : a === "classic" && b.children.push(k), y += S.content.length;
    }
    if (a === "classic") {
      for (const S of r) b = S?.line?.call(p, b, _ + 1) || b;
      h.push(b), s.push(b);
    } else a === "inline" && h.push(b);
  }), a === "classic") {
    for (const g of r) d = g?.code?.call(p, d) || d;
    u.children.push(d);
    for (const g of r) u = g?.pre?.call(p, u) || u;
    o.children.push(u);
  } else if (a === "inline") {
    const g = [];
    let _ = {
      type: "element",
      tagName: "span",
      properties: {
        class: "line"
      },
      children: []
    };
    for (const y of o.children) y.type === "element" && y.tagName === "br" ? (g.push(_), _ = {
      type: "element",
      tagName: "span",
      properties: {
        class: "line"
      },
      children: []
    }) : (y.type === "element" || y.type === "text") && _.children.push(y);
    g.push(_);
    let b = {
      type: "element",
      tagName: "code",
      properties: {},
      children: g
    };
    for (const y of r) b = y?.code?.call(p, b) || b;
    o.children = [];
    for (let y = 0; y < b.children.length; y++) {
      y > 0 && o.children.push({
        type: "element",
        tagName: "br",
        properties: {},
        children: []
      });
      const S = b.children[y];
      S.type === "element" && o.children.push(...S.children);
    }
  }
  let f = o;
  for (const g of r) f = g?.root?.call(p, f) || f;
  return i && vFr(f, i), f;
}
function CU1(t) {
  return t.map(e => {
    const n = [];
    let i = "",
      r;
    return e.forEach((s, o) => {
      const a = !(s.fontStyle && (s.fontStyle & wne.Underline || s.fontStyle & wne.Strikethrough));
      a && s.content.match(/^\s+$/) && e[o + 1] ? (r === void 0 && (r = s.offset), i += s.content) : i ? (a ? n.push({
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
function TU1(t) {
  return t.map(e => e.flatMap(n => {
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
function EU1(t) {
  return t.map(e => {
    const n = [];
    for (const i of e) {
      if (n.length === 0) {
        n.push({
          ...i
        });
        continue;
      }
      const r = n[n.length - 1],
        s = Kva(r.htmlStyle || kFr(r)),
        o = Kva(i.htmlStyle || kFr(i)),
        a = r.fontStyle && (r.fontStyle & wne.Underline || r.fontStyle & wne.Strikethrough),
        l = i.fontStyle && (i.fontStyle & wne.Underline || i.fontStyle & wne.Strikethrough);
      !a && !l && s === o ? r.content += i.content : n.push({
        ...i
      });
    }
    return n;
  });
}
function IU1(t, e, n) {
  const i = {
    meta: {},
    options: n,
    codeToHast: (s, o) => TFr(t, s, o),
    codeToTokens: (s, o) => CFr(t, s, o)
  };
  let r = b$h(TFr(t, e, n, i));
  for (const s of wFr(n)) r = s.postprocess?.call(i, r, n) || r;
  return r;
}
function xU1(t) {
  const e = t81(t);
  return {
    getLastGrammarState: (...n) => r81(e, ...n),
    codeToTokensBase: (n, i) => Yva(e, n, i),
    codeToTokensWithThemes: (n, i) => Pjh(e, n, i),
    codeToTokens: (n, i) => CFr(e, n, i),
    codeToHast: (n, i) => TFr(e, n, i),
    codeToHtml: (n, i) => IU1(e, n, i),
    getBundledLanguages: () => ({}),
    getBundledThemes: () => ({}),
    ...e,
    getInternalContext: () => e
  };
}
var EFr,
  f$h,
  g$h,
  Tkt,
  IFr,
  v$h,
  _$h,
  b$h,
  AU1 = L({
    "index.js"() {
      E(), UUh(), d81(), Ejh(), cU1(), EFr = "light-dark()", f$h = ["color", "background-color"], g$h = [mU1()], Tkt = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightBlack", "brightRed", "brightGreen", "brightYellow", "brightBlue", "brightMagenta", "brightCyan", "brightWhite"], IFr = {
        1: "bold",
        2: "dim",
        3: "italic",
        4: "underline",
        7: "reverse",
        8: "hidden",
        9: "strikethrough"
      }, v$h = {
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
      }, _$h = {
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
      }, b$h = oU1;
    }
  }),
  y$h,
  S$h,
  k$h,
  Xva,
  w$h,
  RU1 = L({
    "scanner-BFcBmQR1.js"() {
      E(), y$h = Object.defineProperty, S$h = (t, e, n) => e in t ? y$h(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, k$h = (t, e, n) => S$h(t, typeof e != "symbol" ? e + "" : e, n), Xva = 4294967295, w$h = class {
        constructor(t, e = {}) {
          k$h(this, "regexps"), this.patterns = t, this.options = e;
          const {
            forgiving: n = !1,
            cache: i,
            regexConstructor: r
          } = e;
          if (!r) throw new Error("Option `regexConstructor` is not provided");
          this.regexps = t.map(s => {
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
        findNextMatchSync(t, e, n) {
          const i = typeof t == "string" ? t : t.content,
            r = [];
          function s(o, a, l = 0) {
            return {
              index: o,
              captureIndices: a.indices.map(c => c == null ? {
                start: Xva,
                end: Xva,
                length: 0
              } : {
                start: c[0] + l,
                end: c[1] + l,
                length: c[1] - c[0]
              })
            };
          }
          for (let o = 0; o < this.regexps.length; o++) {
            const a = this.regexps[o];
            if (a) try {
              a.lastIndex = e;
              const l = a.exec(i);
              if (!l) continue;
              if (l.index === e) return s(o, l, 0);
              r.push([o, l, 0]);
            } catch (l) {
              if (this.options.forgiving) continue;
              throw l;
            }
          }
          if (r.length) {
            const o = Math.min(...r.map(a => a[1].index));
            for (const [a, l, c] of r) if (l.index === o) return s(a, l, c);
          }
          return null;
        }
      };
    }
  });
function YSn(t) {
  if ([...t].length !== 1) throw new Error(`Expected "${t}" to be a single code point`);
  return t.codePointAt(0);
}
function PU1(t, e, n) {
  return t.has(e) || t.set(e, n), t.get(e);
}
function XSn(t, e) {
  if (t == null) throw new Error(e ?? "Value expected");
  return t;
}
var xFr,
  YY,
  Qva = L({
    "utils.js"() {
      E(), xFr = new Set(["alnum", "alpha", "ascii", "blank", "cntrl", "digit", "graph", "lower", "print", "punct", "space", "upper", "word", "xdigit"]), YY = String.raw;
    }
  });
function MU1(t, e = {}) {
  const n = {
    flags: "",
    ...e,
    rules: {
      captureGroup: !1,
      singleline: !1,
      ...e.rules
    }
  };
  if (typeof t != "string") throw new Error("String expected as pattern");
  const i = XU1(n.flags),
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
      pushModX(d) {
        r.push(d);
      },
      replaceCurrentModX(d) {
        r[r.length - 1] = d;
      },
      singleline: n.rules.singleline
    };
  let o = [],
    a;
  for (rfi.lastIndex = 0; a = rfi.exec(t);) {
    const d = DU1(s, t, a[0], rfi.lastIndex);
    d.tokens ? o.push(...d.tokens) : d.token && o.push(d.token), d.lastIndex !== void 0 && (rfi.lastIndex = d.lastIndex);
  }
  const l = [];
  let c = 0;
  o.filter(d => d.type === "GroupOpen").forEach(d => {
    d.kind === "capturing" ? d.number = ++c : d.raw === "(" && l.push(d);
  }), c || l.forEach((d, h) => {
    d.kind = "capturing", d.number = h + 1;
  });
  const u = c || l.length;
  return {
    tokens: o.map(d => d.type === "EscapedNumber" ? ZU1(d, u) : d).flat(),
    flags: i
  };
}
function DU1(t, e, n, i) {
  const [r, s] = n;
  if (n === "[" || n === "[^") {
    const o = NU1(e, n, i);
    return {
      tokens: o.tokens,
      lastIndex: o.lastIndex
    };
  }
  if (r === "\\") {
    if ("AbBGyYzZ".includes(s)) return {
      token: T$h(n, n)
    };
    if (/^\\g[<']/.test(n)) {
      if (!/^\\g(?:<[^>]+>|'[^']+')$/.test(n)) throw new Error(`Invalid group name "${n}"`);
      return {
        token: GU1(n)
      };
    }
    if (/^\\k[<']/.test(n)) {
      if (!/^\\k(?:<[^>]+>|'[^']+')$/.test(n)) throw new Error(`Invalid group name "${n}"`);
      return {
        token: E$h(n)
      };
    }
    if (s === "K") return {
      token: x$h("keep", n)
    };
    if (s === "N" || s === "R") return {
      token: Qjt("newline", n, {
        negate: s === "N"
      })
    };
    if (s === "O") return {
      token: Qjt("any", n)
    };
    if (s === "X") return {
      token: Qjt("text_segment", n)
    };
    const o = C$h(n, {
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
      token: VU1(n)
    };
    if (n === "(?{") throw new Error(`Unsupported callout "${n}"`);
    if (n.startsWith("(?#")) {
      if (e[i] !== ")") throw new Error('Unclosed comment group "(?#"');
      return {
        lastIndex: i + 1
      };
    }
    if (/^\(\?[-imx]+[:)]$/.test(n)) return {
      token: zU1(n, t)
    };
    if (t.pushModX(t.getCurrentModX()), t.numOpenGroups++, n === "(" && !t.captureGroup || n === "(?:") return {
      token: QSn("group", n)
    };
    if (n === "(?>") return {
      token: QSn("atomic", n)
    };
    if (n === "(?=" || n === "(?!" || n === "(?<=" || n === "(?<!") return {
      token: QSn(n[2] === "<" ? "lookbehind" : "lookahead", n, {
        negate: n.endsWith("!")
      })
    };
    if (n === "(" && t.captureGroup || n.startsWith("(?<") && n.endsWith(">") || n.startsWith("(?'") && n.endsWith("'")) return {
      token: QSn("capturing", n, {
        ...(n !== "(" && {
          name: n.slice(3, -1)
        })
      })
    };
    if (n.startsWith("(?~")) {
      if (n === "(?~|") throw new Error(`Unsupported absence function kind "${n}"`);
      return {
        token: QSn("absence_repeater", n)
      };
    }
    throw n === "(?(" ? new Error(`Unsupported conditional "${n}"`) : new Error(`Invalid or unsupported group option "${n}"`);
  }
  if (n === ")") {
    if (t.popModX(), t.numOpenGroups--, t.numOpenGroups < 0) throw new Error('Unmatched ")"');
    return {
      token: $U1(n)
    };
  }
  if (t.getCurrentModX()) {
    if (n === "#") {
      const o = e.indexOf(`
`, i);
      return {
        lastIndex: o === -1 ? e.length : o
      };
    }
    if (/^\s$/.test(n)) {
      const o = /\s+/y;
      return o.lastIndex = i, {
        lastIndex: o.exec(e) ? o.lastIndex : i
      };
    }
  }
  if (n === ".") return {
    token: Qjt("dot", n)
  };
  if (n === "^" || n === "$") {
    const o = t.singleline ? {
      "^": YY`\A`,
      $: YY`\Z`
    }[n] : n;
    return {
      token: T$h(o, n)
    };
  }
  return n === "|" ? {
    token: OU1(n)
  } : AFr.test(n) ? {
    tokens: JU1(n)
  } : {
    token: urt(YSn(n), n)
  };
}
function NU1(t, e, n) {
  const i = [I$h(e[1] === "^", e)];
  let r = 1,
    s;
  for (RFr.lastIndex = n; s = RFr.exec(t);) {
    const o = s[0];
    if (o[0] === "[" && o[1] !== ":") r++, i.push(I$h(o[1] === "^", o));else if (o === "]") {
      if (i.at(-1).type === "CharacterClassOpen") i.push(urt(93, o));else if (r--, i.push(FU1(o)), !r) break;
    } else {
      const a = LU1(o);
      Array.isArray(a) ? i.push(...a) : i.push(a);
    }
  }
  return {
    tokens: i,
    lastIndex: RFr.lastIndex || t.length
  };
}
function LU1(t) {
  if (t[0] === "\\") return C$h(t, {
    inCharClass: !0
  });
  if (t[0] === "[") {
    const e = /\[:(?<negate>\^?)(?<name>[a-z]+):\]/.exec(t);
    if (!e || !xFr.has(e.groups.name)) throw new Error(`Invalid POSIX class "${t}"`);
    return Qjt("posix", t, {
      value: e.groups.name,
      negate: !!e.groups.negate
    });
  }
  return t === "-" ? BU1(t) : t === "&&" ? UU1(t) : urt(YSn(t), t);
}