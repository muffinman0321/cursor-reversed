function Jxr(r, e) {
  const a = [];
  let s = -1,
    l;
  if (e) {
    for (l in e) if (e[l] !== null && e[l] !== void 0) {
      const u = Qxr(r, l, e[l]);
      u && a.push(u);
    }
  }
  for (; ++s < a.length;) {
    const u = r.settings.tightAttributes ? a[s].charAt(a[s].length - 1) : void 0;
    s !== a.length - 1 && u !== '"' && u !== "'" && (a[s] += " ");
  }
  return a.join("");
}
function Qxr(r, e, a) {
  const s = cJ(r.schema, e),
    l = r.settings.allowParseErrors && r.schema.space === "html" ? 0 : 1,
    u = r.settings.allowDangerousCharacters ? 0 : 1;
  let p = r.quote,
    m;
  if (s.overloadedBoolean && (a === s.attribute || a === "") ? a = !0 : (s.boolean || s.overloadedBoolean) && (typeof a != "string" || a === s.attribute || a === "") && (a = !!a), a == null || a === !1 || typeof a == "number" && Number.isNaN(a)) return "";
  const b = YB(s.attribute, Object.assign({}, r.settings.characterReferences, {
    subset: Whe.name[l][u]
  }));
  return a === !0 || (a = Array.isArray(a) ? (s.commaSeparated ? DNe : ONe)(a, {
    padLeft: !r.settings.tightCommaSeparatedLists
  }) : String(a), r.settings.collapseEmptyAttributes && !a) ? b : (r.settings.preferUnquoted && (m = YB(a, Object.assign({}, r.settings.characterReferences, {
    attribute: !0,
    subset: Whe.unquoted[l][u]
  }))), m !== a && (r.settings.quoteSmart && Vfe(a, p) > Vfe(a, r.alternative) && (p = r.alternative), m = p + YB(a, Object.assign({}, r.settings.characterReferences, {
    subset: (p === "'" ? Whe.single : Whe.double)[l][u],
    attribute: !0
  })) + p), b + (m && "=" + m));
}
var Whe,
  I9i = Te({
    "element.js"() {
      rur(), FNe(), LB(), zNe(), ZFt(), Gxr(), $9i(), Whe = {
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
      }, i(Yxr, "element"), i(Jxr, "serializeAttributes"), i(Qxr, "serializeAttribute");
    }
  });
function eOt(r, e, a, s) {
  return a && a.type === "element" && (a.tagName === "script" || a.tagName === "style") ? r.value : YB(r.value, Object.assign({}, s.settings.characterReferences, {
    subset: e4r
  }));
}
var e4r,
  t4r = Te({
    "text.js"() {
      ZFt(), e4r = ["<", "&"], i(eOt, "text");
    }
  });
function n4r(r, e, a, s) {
  return s.settings.allowDangerousHtml ? r.value : eOt(r, e, a, s);
}
var N9i = Te({
  "raw.js"() {
    t4r(), i(n4r, "raw");
  }
});
function r4r(r, e, a, s) {
  return s.all(r);
}
var R9i = Te({
  "root.js"() {
    i(r4r, "root");
  }
});
function i4r(r) {
  throw new Error("Expected node, not `" + r + "`");
}
function a4r(r) {
  const e = r;
  throw new Error("Cannot compile unknown node `" + e.type + "`");
}
var o4r,
  M9i = Te({
    "index.js"() {
      XNt(), A9i(), T9i(), I9i(), N9i(), R9i(), t4r(), o4r = GNe("type", {
        invalid: i4r,
        unknown: a4r,
        handlers: {
          comment: xxr,
          doctype: Axr,
          element: Yxr,
          raw: n4r,
          root: r4r,
          text: eOt
        }
      }), i(i4r, "invalid"), i(a4r, "unknown");
    }
  });
function s4r(r, e) {
  const a = e || u4r,
    s = a.quote || '"',
    l = s === '"' ? "'" : '"';
  if (s !== '"' && s !== "'") throw new Error("Invalid quote `" + s + "`, expected `'` or `\"`");
  return {
    one: c4r,
    all: l4r,
    settings: {
      omitOptionalTags: a.omitOptionalTags || !1,
      allowParseErrors: a.allowParseErrors || !1,
      allowDangerousCharacters: a.allowDangerousCharacters || !1,
      quoteSmart: a.quoteSmart || !1,
      preferUnquoted: a.preferUnquoted || !1,
      tightAttributes: a.tightAttributes || !1,
      upperDoctype: a.upperDoctype || !1,
      tightDoctype: a.tightDoctype || !1,
      bogusComments: a.bogusComments || !1,
      tightCommaSeparatedLists: a.tightCommaSeparatedLists || !1,
      tightSelfClosing: a.tightSelfClosing || !1,
      collapseEmptyAttributes: a.collapseEmptyAttributes || !1,
      allowDangerousHtml: a.allowDangerousHtml || !1,
      voids: a.voids || JNt,
      characterReferences: a.characterReferences || d4r,
      closeSelfClosing: a.closeSelfClosing || !1,
      closeEmptyElements: a.closeEmptyElements || !1
    },
    schema: a.space === "svg" ? CC : jB,
    quote: s,
    alternative: l
  }.one(Array.isArray(r) ? {
    type: "root",
    children: r
  } : r, void 0, void 0);
}
function c4r(r, e, a) {
  return o4r(r, e, a, this);
}
function l4r(r) {
  const e = [],
    a = r && r.children || p4r;
  let s = -1;
  for (; ++s < a.length;) e[s] = this.one(a[s], s, r);
  return e.join("");
}
var u4r,
  d4r,
  p4r,
  P9i = Te({
    "index.js"() {
      Xor(), LB(), M9i(), u4r = {}, d4r = {}, p4r = [], i(s4r, "toHtml"), i(c4r, "one"), i(l4r, "all");
    }
  }),
  j9i = Te({
    "index.js"() {
      P9i();
    }
  });
function tOt(r, e) {
  var a;
  if (!e) return r;
  r.properties || (r.properties = {}), (a = r.properties).class || (a.class = []), typeof r.properties.class == "string" && (r.properties.class = r.properties.class.split(/\s+/g)), Array.isArray(r.properties.class) || (r.properties.class = []);
  const s = Array.isArray(e) ? e : e.split(/\s+/g);
  for (const l of s) l && !r.properties.class.includes(l) && r.properties.class.push(l);
  return r;
}
function m4r(r) {
  const e = qhe(r, !0).map(([l]) => l);
  function a(l) {
    if (l === r.length) return {
      line: e.length - 1,
      character: e[e.length - 1].length
    };
    let u = l,
      p = 0;
    for (const m of e) {
      if (u < m.length) break;
      u -= m.length, p++;
    }
    return {
      line: p,
      character: u
    };
  }
  i(a, "indexToPos");
  function s(l, u) {
    let p = 0;
    for (let m = 0; m < l; m++) p += e[m].length;
    return p += u, p;
  }
  return i(s, "posToIndex"), {
    lines: e,
    indexToPos: a,
    posToIndex: s
  };
}
function f4r(r, e) {
  let a = 0;
  const s = [];
  for (const l of e) l > a && s.push({
    ...r,
    content: r.content.slice(a, l),
    offset: r.offset + a
  }), a = l;
  return a < r.content.length && s.push({
    ...r,
    content: r.content.slice(a),
    offset: r.offset + a
  }), s;
}
function h4r(r, e) {
  const a = Array.from(e instanceof Set ? e : new Set(e)).sort((s, l) => s - l);
  return a.length ? r.map(s => s.flatMap(l => {
    const u = a.filter(p => l.offset < p && p < l.offset + l.content.length).map(p => p - l.offset).sort((p, m) => p - m);
    return u.length ? f4r(l, u) : l;
  })) : r;
}
function g4r(r, e, a, s, l = "css-vars") {
  const u = {
      content: r.content,
      explanation: r.explanation,
      offset: r.offset
    },
    p = e.map(_ => Hhe(r.variants[_])),
    m = new Set(p.flatMap(_ => Object.keys(_))),
    b = {},
    g = i((_, k) => {
      const x = k === "color" ? "" : k === "background-color" ? "-bg" : `-${k}`;
      return a + e[_] + (k === "color" ? "" : x);
    }, "varKey");
  return p.forEach((_, k) => {
    for (const x of m) {
      const C = _[x] || "inherit";
      if (k === 0 && s && R4r.includes(x)) {
        if (s === lPe && p.length > 1) {
          const E = e.findIndex($ => $ === "light"),
            A = e.findIndex($ => $ === "dark");
          if (E === -1 || A === -1) throw new pm('When using `defaultColor: "light-dark()"`, you must provide both `light` and `dark` themes');
          b[x] = `light-dark(${p[E][x] || "inherit"}, ${p[A][x] || "inherit"})`, l === "css-vars" && (b[g(k, x)] = C);
        } else b[x] = C;
      } else l === "css-vars" && (b[g(k, x)] = C);
    }
  }), u.htmlStyle = b, u;
}
function Hhe(r) {
  const e = {};
  if (r.color && (e.color = r.color), r.bgColor && (e["background-color"] = r.bgColor), r.fontStyle) {
    r.fontStyle & T0.Italic && (e["font-style"] = "italic"), r.fontStyle & T0.Bold && (e["font-weight"] = "bold");
    const a = [];
    r.fontStyle & T0.Underline && a.push("underline"), r.fontStyle & T0.Strikethrough && a.push("line-through"), a.length && (e["text-decoration"] = a.join(" "));
  }
  return e;
}
function sPe(r) {
  return typeof r == "string" ? r : Object.entries(r).map(([e, a]) => `${e}:${a}`).join(";");
}
function b4r() {
  const r = new WeakMap();
  function e(a) {
    if (!r.has(a.meta)) {
      let s = function (p) {
        if (typeof p == "number") {
          if (p < 0 || p > a.source.length) throw new pm(`Invalid decoration offset: ${p}. Code length: ${a.source.length}`);
          return {
            ...l.indexToPos(p),
            offset: p
          };
        } else {
          const m = l.lines[p.line];
          if (m === void 0) throw new pm(`Invalid decoration position ${JSON.stringify(p)}. Lines length: ${l.lines.length}`);
          let b = p.character;
          if (b < 0 && (b = m.length + b), b < 0 || b > m.length) throw new pm(`Invalid decoration position ${JSON.stringify(p)}. Line ${p.line} length: ${m.length}`);
          return {
            ...p,
            character: b,
            offset: l.posToIndex(p.line, b)
          };
        }
      };
      i(s, "normalizePosition");
      const l = m4r(a.source),
        u = (a.options.decorations || []).map(p => ({
          ...p,
          start: s(p.start),
          end: s(p.end)
        }));
      y4r(u), r.set(a.meta, {
        decorations: u,
        converter: l,
        source: a.source
      });
    }
    return r.get(a.meta);
  }
  return i(e, "getContext"), {
    name: "shiki:decorations",
    tokens(a) {
      if (this.options.decorations?.length) return h4r(a, e(this).decorations.flatMap(s => [s.start.offset, s.end.offset]));
    },
    code(a) {
      if (!this.options.decorations?.length) return;
      const s = e(this),
        l = Array.from(a.children).filter(_ => _.type === "element" && _.tagName === "span");
      if (l.length !== s.converter.lines.length) throw new pm(`Number of lines in code element (${l.length}) does not match the number of lines in the source (${s.converter.lines.length}). Failed to apply decorations.`);
      function u(_, k, x, C) {
        const E = l[_];
        let A = "",
          $ = -1,
          I = -1;
        if (k === 0 && ($ = 0), x === 0 && (I = 0), x === Number.POSITIVE_INFINITY && (I = E.children.length), $ === -1 || I === -1) for (let M = 0; M < E.children.length; M++) A += nOt(E.children[M]), $ === -1 && A.length === k && ($ = M + 1), I === -1 && A.length === x && (I = M + 1);
        if ($ === -1) throw new pm(`Failed to find start index for decoration ${JSON.stringify(C.start)}`);
        if (I === -1) throw new pm(`Failed to find end index for decoration ${JSON.stringify(C.end)}`);
        const R = E.children.slice($, I);
        if (!C.alwaysWrap && R.length === E.children.length) m(E, C, "line");else if (!C.alwaysWrap && R.length === 1 && R[0].type === "element") m(R[0], C, "token");else {
          const M = {
            type: "element",
            tagName: "span",
            properties: {},
            children: R
          };
          m(M, C, "wrapper"), E.children.splice($, R.length, M);
        }
      }
      i(u, "applyLineSection");
      function p(_, k) {
        l[_] = m(l[_], k, "line");
      }
      i(p, "applyLine");
      function m(_, k, x) {
        const C = k.properties || {},
          E = k.transform || (A => A);
        return _.tagName = k.tagName || "span", _.properties = {
          ..._.properties,
          ...C,
          class: _.properties.class
        }, k.properties?.class && tOt(_, k.properties.class), _ = E(_, x) || _, _;
      }
      i(m, "applyDecoration");
      const b = [],
        g = s.decorations.sort((_, k) => k.start.offset - _.start.offset || _.end.offset - k.end.offset);
      for (const _ of g) {
        const {
          start: k,
          end: x
        } = _;
        if (k.line === x.line) u(k.line, k.character, x.character, _);else if (k.line < x.line) {
          u(k.line, k.character, Number.POSITIVE_INFINITY, _);
          for (let C = k.line + 1; C < x.line; C++) b.unshift(() => p(C, _));
          u(x.line, 0, x.character, _);
        }
      }
      b.forEach(_ => _());
    }
  };
}
function y4r(r) {
  for (let e = 0; e < r.length; e++) {
    const a = r[e];
    if (a.start.offset > a.end.offset) throw new pm(`Invalid decoration range: ${JSON.stringify(a.start)} - ${JSON.stringify(a.end)}`);
    for (let s = e + 1; s < r.length; s++) {
      const l = r[s],
        u = a.start.offset <= l.start.offset && l.start.offset < a.end.offset,
        p = a.start.offset < l.end.offset && l.end.offset <= a.end.offset,
        m = l.start.offset <= a.start.offset && a.start.offset < l.end.offset,
        b = l.start.offset < a.end.offset && a.end.offset <= l.end.offset;
      if (u || p || m || b) {
        if (u && p || m && b || m && a.start.offset === a.end.offset || p && l.start.offset === l.end.offset) continue;
        throw new pm(`Decorations ${JSON.stringify(a.start)} and ${JSON.stringify(l.start)} intersect.`);
      }
    }
  }
}
function nOt(r) {
  return r.type === "text" ? r.value : r.type === "element" ? r.children.map(nOt).join("") : "";
}
function Vhe(r) {
  const e = w4r(r.transformers || []);
  return [...e.pre, ...e.normal, ...e.post, ...M4r];
}
function w4r(r) {
  const e = [],
    a = [],
    s = [];
  for (const l of r) switch (l.enforce) {
    case "pre":
      e.push(l);
      break;
    case "post":
      a.push(l);
      break;
    default:
      s.push(l);
  }
  return {
    pre: e,
    post: a,
    normal: s
  };
}
function _4r(r, e) {
  const a = r.indexOf("\x1B", e);
  if (a !== -1 && r[a + 1] === "[") {
    const s = r.indexOf("m", a);
    if (s !== -1) return {
      sequence: r.substring(a + 2, s).split(";"),
      startPosition: a,
      position: s + 1
    };
  }
  return {
    position: r.length
  };
}
function rOt(r) {
  const e = r.shift();
  if (e === "2") {
    const a = r.splice(0, 3).map(s => Number.parseInt(s));
    return a.length !== 3 || a.some(s => Number.isNaN(s)) ? void 0 : {
      type: "rgb",
      rgb: a
    };
  } else if (e === "5") {
    const a = r.shift();
    if (a) return {
      type: "table",
      index: Number(a)
    };
  }
}
function v4r(r) {
  const e = [];
  for (; r.length > 0;) {
    const a = r.shift();
    if (!a) continue;
    const s = Number.parseInt(a);
    if (!Number.isNaN(s)) if (s === 0) e.push({
      type: "resetAll"
    });else if (s <= 9) uPe[s] && e.push({
      type: "setDecoration",
      value: uPe[s]
    });else if (s <= 29) {
      const l = uPe[s - 20];
      l && (e.push({
        type: "resetDecoration",
        value: l
      }), l === "dim" && e.push({
        type: "resetDecoration",
        value: "bold"
      }));
    } else if (s <= 37) e.push({
      type: "setForegroundColor",
      value: {
        type: "named",
        name: AP[s - 30]
      }
    });else if (s === 38) {
      const l = rOt(r);
      l && e.push({
        type: "setForegroundColor",
        value: l
      });
    } else if (s === 39) e.push({
      type: "resetForegroundColor"
    });else if (s <= 47) e.push({
      type: "setBackgroundColor",
      value: {
        type: "named",
        name: AP[s - 40]
      }
    });else if (s === 48) {
      const l = rOt(r);
      l && e.push({
        type: "setBackgroundColor",
        value: l
      });
    } else s === 49 ? e.push({
      type: "resetBackgroundColor"
    }) : s === 53 ? e.push({
      type: "setDecoration",
      value: "overline"
    }) : s === 55 ? e.push({
      type: "resetDecoration",
      value: "overline"
    }) : s >= 90 && s <= 97 ? e.push({
      type: "setForegroundColor",
      value: {
        type: "named",
        name: AP[s - 90 + 8]
      }
    }) : s >= 100 && s <= 107 && e.push({
      type: "setBackgroundColor",
      value: {
        type: "named",
        name: AP[s - 100 + 8]
      }
    });
  }
  return e;
}
function k4r() {
  let r = null,
    e = null,
    a = new Set();
  return {
    parse(s) {
      const l = [];
      let u = 0;
      do {
        const p = _4r(s, u),
          m = p.sequence ? s.substring(u, p.startPosition) : s.substring(u);
        if (m.length > 0 && l.push({
          value: m,
          foreground: r,
          background: e,
          decorations: new Set(a)
        }), p.sequence) {
          const b = v4r(p.sequence);
          for (const g of b) g.type === "resetAll" ? (r = null, e = null, a.clear()) : g.type === "resetForegroundColor" ? r = null : g.type === "resetBackgroundColor" ? e = null : g.type === "resetDecoration" && a.delete(g.value);
          for (const g of b) g.type === "setForegroundColor" ? r = g.value : g.type === "setBackgroundColor" ? e = g.value : g.type === "setDecoration" && a.add(g.value);
        }
        u = p.position;
      } while (u < s.length);
      return l;
    }
  };
}
function x4r(r = P4r) {
  function e(m) {
    return r[m];
  }
  i(e, "namedColor");
  function a(m) {
    return `#${m.map(b => Math.max(0, Math.min(b, 255)).toString(16).padStart(2, "0")).join("")}`;
  }
  i(a, "rgbColor");
  let s;
  function l() {
    if (s) return s;
    s = [];
    for (let g = 0; g < AP.length; g++) s.push(e(AP[g]));
    let m = [0, 95, 135, 175, 215, 255];
    for (let g = 0; g < 6; g++) for (let _ = 0; _ < 6; _++) for (let k = 0; k < 6; k++) s.push(a([m[g], m[_], m[k]]));
    let b = 8;
    for (let g = 0; g < 24; g++, b += 10) s.push(a([b, b, b]));
    return s;
  }
  i(l, "getColorTable");
  function u(m) {
    return l()[m];
  }
  i(u, "tableColor");
  function p(m) {
    switch (m.type) {
      case "named":
        return e(m.name);
      case "rgb":
        return a(m.rgb);
      case "table":
        return u(m.index);
    }
  }
  return i(p, "value"), {
    value: p
  };
}
function C4r(r, e, a) {
  const s = Ohe(r, a),
    l = qhe(e),
    u = x4r(Object.fromEntries(AP.map(m => {
      const b = `terminal.ansi${m[0].toUpperCase()}${m.substring(1)}`;
      return [m, r.colors?.[b] || j4r[m]];
    }))),
    p = k4r();
  return l.map(m => p.parse(m[0]).map(b => {
    let g, _;
    b.decorations.has("reverse") ? (g = b.background ? u.value(b.background) : r.bg, _ = b.foreground ? u.value(b.foreground) : r.fg) : (g = b.foreground ? u.value(b.foreground) : r.fg, _ = b.background ? u.value(b.background) : void 0), g = s$(g, s), _ = s$(_, s), b.decorations.has("dim") && (g = S4r(g));
    let k = T0.None;
    return b.decorations.has("bold") && (k |= T0.Bold), b.decorations.has("italic") && (k |= T0.Italic), b.decorations.has("underline") && (k |= T0.Underline), b.decorations.has("strikethrough") && (k |= T0.Strikethrough), {
      content: b.value,
      offset: m[1],
      color: g,
      bgColor: _,
      fontStyle: k
    };
  }));
}
function S4r(r) {
  const e = r.match(/#([0-9a-f]{3,8})/i);
  if (e) {
    const s = e[1];
    if (s.length === 8) {
      const l = Math.round(Number.parseInt(s.slice(6, 8), 16) / 2).toString(16).padStart(2, "0");
      return `#${s.slice(0, 6)}${l}`;
    } else {
      if (s.length === 6) return `#${s}80`;
      if (s.length === 4) {
        const l = s[0],
          u = s[1],
          p = s[2],
          m = s[3];
        return `#${l}${l}${u}${u}${p}${p}${Math.round(Number.parseInt(`${m}${m}`, 16) / 2).toString(16).padStart(2, "0")}`;
      } else if (s.length === 3) {
        const l = s[0],
          u = s[1],
          p = s[2];
        return `#${l}${l}${u}${u}${p}${p}80`;
      }
    }
  }
  const a = r.match(/var\((--[\w-]+-ansi-[\w-]+)\)/);
  return a ? `var(${a[1]}-dim)` : r;
}
function cPe(r, e, a = {}) {
  const s = r.resolveLangAlias(a.lang || "text"),
    {
      theme: l = r.getLoadedThemes()[0]
    } = a;
  if (!zhe(s) && !Bhe(l) && s === "ansi") {
    const {
      theme: u
    } = r.setTheme(l);
    return C4r(u, e, a);
  }
  return DFt(r, e, a);
}
function Zhe(r, e, a) {
  let s, l, u, p, m, b;
  if ("themes" in a) {
    const {
        defaultColor: g = "light",
        cssVariablePrefix: _ = "--shiki-",
        colorsRendering: k = "css-vars"
      } = a,
      x = Object.entries(a.themes).filter(I => I[1]).map(I => ({
        color: I[0],
        theme: I[1]
      })).sort((I, R) => I.color === g ? -1 : R.color === g ? 1 : 0);
    if (x.length === 0) throw new pm("`themes` option must not be empty");
    const C = OFt(r, e, a, cPe);
    if (b = tQ(C), g && lPe !== g && !x.find(I => I.color === g)) throw new pm(`\`themes\` option must contain the defaultColor key \`${g}\``);
    const E = x.map(I => r.getTheme(I.theme)),
      A = x.map(I => I.color);
    u = C.map(I => I.map(R => g4r(R, A, _, g, k))), b && Uhe(u, b);
    const $ = x.map(I => Ohe(I.theme, a));
    l = iOt(x, E, $, _, g, "fg", k), s = iOt(x, E, $, _, g, "bg", k), p = `shiki-themes ${E.map(I => I.name).join(" ")}`, m = g ? void 0 : [l, s].join(";");
  } else if ("theme" in a) {
    const g = Ohe(a.theme, a);
    u = cPe(r, e, a);
    const _ = r.getTheme(a.theme);
    s = s$(_.bg, g), l = s$(_.fg, g), p = _.name, b = tQ(u);
  } else throw new pm("Invalid options, either `theme` or `themes` must be provided");
  return {
    tokens: u,
    fg: l,
    bg: s,
    themeName: p,
    rootStyle: m,
    grammarState: b
  };
}
function iOt(r, e, a, s, l, u, p) {
  return r.map((m, b) => {
    const g = s$(e[b][u], a[b]) || "inherit",
      _ = `${s + m.color}${u === "bg" ? "-bg" : ""}:${g}`;
    if (b === 0 && l) {
      if (l === lPe && r.length > 1) {
        const k = r.findIndex(C => C.color === "light"),
          x = r.findIndex(C => C.color === "dark");
        if (k === -1 || x === -1) throw new pm('When using `defaultColor: "light-dark()"`, you must provide both `light` and `dark` themes');
        return `light-dark(${s$(e[k][u], a[k]) || "inherit"}, ${s$(e[x][u], a[x]) || "inherit"});${_}`;
      }
      return g;
    }
    return p === "css-vars" ? _ : null;
  }).filter(m => !!m).join(";");
}
function Khe(r, e, a, s = {
  meta: {},
  options: a,
  codeToHast: i((l, u) => Khe(r, l, u), "codeToHast"),
  codeToTokens: i((l, u) => Zhe(r, l, u), "codeToTokens")
}) {
  let l = e;
  for (const E of Vhe(a)) l = E.preprocess?.call(s, l, a) || l;
  let {
    tokens: u,
    fg: p,
    bg: m,
    themeName: b,
    rootStyle: g,
    grammarState: _
  } = Zhe(r, l, a);
  const {
    mergeWhitespaces: k = !0,
    mergeSameStyleTokens: x = !1
  } = a;
  k === !0 ? u = A4r(u) : k === "never" && (u = T4r(u)), x && (u = $4r(u));
  const C = {
    ...s,
    get source() {
      return l;
    }
  };
  for (const E of Vhe(a)) u = E.tokens?.call(C, u) || u;
  return E4r(u, {
    ...a,
    fg: p,
    bg: m,
    themeName: b,
    rootStyle: a.rootStyle === !1 ? !1 : a.rootStyle ?? g
  }, C, _);
}
function E4r(r, e, a, s = tQ(r)) {
  const l = Vhe(e),
    u = [],
    p = {
      type: "root",
      children: []
    },
    {
      structure: m = "classic",
      tabindex: b = "0"
    } = e,
    g = {
      class: `shiki ${e.themeName || ""}`
    };
  e.rootStyle !== !1 && (e.rootStyle != null ? g.style = e.rootStyle : g.style = `background-color:${e.bg};color:${e.fg}`), b !== !1 && b != null && (g.tabindex = b.toString());
  for (const [A, $] of Object.entries(e.meta || {})) A.startsWith("_") || (g[A] = $);
  let _ = {
      type: "element",
      tagName: "pre",
      properties: g,
      children: [],
      data: e.data
    },
    k = {
      type: "element",
      tagName: "code",
      properties: {},
      children: u
    };
  const x = [],
    C = {
      ...a,
      structure: m,
      addClassToHast: tOt,
      get source() {
        return a.source;
      },
      get tokens() {
        return r;
      },
      get options() {
        return e;
      },
      get root() {
        return p;
      },
      get pre() {
        return _;
      },
      get code() {
        return k;
      },
      get lines() {
        return x;
      }
    };
  if (r.forEach((A, $) => {
    $ && (m === "inline" ? p.children.push({
      type: "element",
      tagName: "br",
      properties: {},
      children: []
    }) : m === "classic" && u.push({
      type: "text",
      value: `
`
    }));
    let I = {
        type: "element",
        tagName: "span",
        properties: {
          class: "line"
        },
        children: []
      },
      R = 0;
    for (const M of A) {
      let P = {
        type: "element",
        tagName: "span",
        properties: {
          ...M.htmlAttrs
        },
        children: [{
          type: "text",
          value: M.content
        }]
      };
      const j = sPe(M.htmlStyle || Hhe(M));
      j && (P.properties.style = j);
      for (const L of l) P = L?.span?.call(C, P, $ + 1, R, I, M) || P;
      m === "inline" ? p.children.push(P) : m === "classic" && I.children.push(P), R += M.content.length;
    }
    if (m === "classic") {
      for (const M of l) I = M?.line?.call(C, I, $ + 1) || I;
      x.push(I), u.push(I);
    } else m === "inline" && x.push(I);
  }), m === "classic") {
    for (const A of l) k = A?.code?.call(C, k) || k;
    _.children.push(k);
    for (const A of l) _ = A?.pre?.call(C, _) || _;
    p.children.push(_);
  } else if (m === "inline") {
    const A = [];
    let $ = {
      type: "element",
      tagName: "span",
      properties: {
        class: "line"
      },
      children: []
    };
    for (const R of p.children) R.type === "element" && R.tagName === "br" ? (A.push($), $ = {
      type: "element",
      tagName: "span",
      properties: {
        class: "line"
      },
      children: []
    }) : (R.type === "element" || R.type === "text") && $.children.push(R);
    A.push($);
    let I = {
      type: "element",
      tagName: "code",
      properties: {},
      children: A
    };
    for (const R of l) I = R?.code?.call(C, I) || I;
    p.children = [];
    for (let R = 0; R < I.children.length; R++) {
      R > 0 && p.children.push({
        type: "element",
        tagName: "br",
        properties: {},
        children: []
      });
      const M = I.children[R];
      M.type === "element" && p.children.push(...M.children);
    }
  }
  let E = p;
  for (const A of l) E = A?.root?.call(C, E) || E;
  return s && Uhe(E, s), E;
}
function A4r(r) {
  return r.map(e => {
    const a = [];
    let s = "",
      l;
    return e.forEach((u, p) => {
      const m = !(u.fontStyle && (u.fontStyle & T0.Underline || u.fontStyle & T0.Strikethrough));
      m && u.content.match(/^\s+$/) && e[p + 1] ? (l === void 0 && (l = u.offset), s += u.content) : s ? (m ? a.push({
        ...u,
        offset: l,
        content: s + u.content
      }) : a.push({
        content: s,
        offset: l
      }, u), l = void 0, s = "") : a.push(u);
    }), a;
  });
}
function T4r(r) {
  return r.map(e => e.flatMap(a => {
    if (a.content.match(/^\s+$/)) return a;
    const s = a.content.match(/^(\s*)(.*?)(\s*)$/);
    if (!s) return a;
    const [, l, u, p] = s;
    if (!l && !p) return a;
    const m = [{
      ...a,
      offset: a.offset + l.length,
      content: u
    }];
    return l && m.unshift({
      content: l,
      offset: a.offset
    }), p && m.push({
      content: p,
      offset: a.offset + l.length + u.length
    }), m;
  }));
}
function $4r(r) {
  return r.map(e => {
    const a = [];
    for (const s of e) {
      if (a.length === 0) {
        a.push({
          ...s
        });
        continue;
      }
      const l = a[a.length - 1],
        u = sPe(l.htmlStyle || Hhe(l)),
        p = sPe(s.htmlStyle || Hhe(s)),
        m = l.fontStyle && (l.fontStyle & T0.Underline || l.fontStyle & T0.Strikethrough),
        b = s.fontStyle && (s.fontStyle & T0.Underline || s.fontStyle & T0.Strikethrough);
      !m && !b && u === p ? l.content += s.content : a.push({
        ...s
      });
    }
    return a;
  });
}
function I4r(r, e, a) {
  const s = {
    meta: {},
    options: a,
    codeToHast: i((u, p) => Khe(r, u, p), "codeToHast"),
    codeToTokens: i((u, p) => Zhe(r, u, p), "codeToTokens")
  };
  let l = L4r(Khe(r, e, a, s));
  for (const u of Vhe(a)) l = u.postprocess?.call(s, l, a) || l;
  return l;
}
function N4r(r) {
  const e = K3r(r);
  return {
    getLastGrammarState: i((...a) => J3r(e, ...a), "getLastGrammarState"),
    codeToTokensBase: i((a, s) => cPe(e, a, s), "codeToTokensBase"),
    codeToTokensWithThemes: i((a, s) => OFt(e, a, s), "codeToTokensWithThemes"),
    codeToTokens: i((a, s) => Zhe(e, a, s), "codeToTokens"),
    codeToHast: i((a, s) => Khe(e, a, s), "codeToHast"),
    codeToHtml: i((a, s) => I4r(e, a, s), "codeToHtml"),
    getBundledLanguages: i(() => ({}), "getBundledLanguages"),
    getBundledThemes: i(() => ({}), "getBundledThemes"),
    ...e,
    getInternalContext: i(() => e, "getInternalContext")
  };
}
var lPe,
  R4r,
  M4r,
  AP,
  uPe,
  P4r,
  j4r,
  L4r,
  L9i = Te({
    "index.mjs"() {
      BMe(), b9i(), U3r(), j9i(), BMe(), i(tOt, "addClassToHast"), i(m4r, "createPositionConverter"), lPe = "light-dark()", R4r = ["color", "background-color"], i(f4r, "splitToken"), i(h4r, "splitTokens"), i(g4r, "flatTokenVariants"), i(Hhe, "getTokenStyleObject"), i(sPe, "stringifyTokenStyle"), i(b4r, "transformerDecorations"), i(y4r, "verifyIntersections"), i(nOt, "stringify"), M4r = [b4r()], i(Vhe, "getTransformers"), i(w4r, "sortTransformersByEnforcement"), AP = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightBlack", "brightRed", "brightGreen", "brightYellow", "brightBlue", "brightMagenta", "brightCyan", "brightWhite"], uPe = {
        1: "bold",
        2: "dim",
        3: "italic",
        4: "underline",
        7: "reverse",
        8: "hidden",
        9: "strikethrough"
      }, i(_4r, "findSequence"), i(rOt, "parseColor"), i(v4r, "parseSequence"), i(k4r, "createAnsiSequenceParser"), P4r = {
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
      }, i(x4r, "createColorPalette"), j4r = {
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
      }, i(C4r, "tokenizeAnsiWithTheme"), i(S4r, "dimColor"), i(cPe, "codeToTokensBase"), i(Zhe, "codeToTokens"), i(iOt, "mapThemeColors"), i(Khe, "codeToHast"), i(E4r, "tokensToHast"), i(A4r, "mergeWhitespaceTokens"), i(T4r, "splitWhitespaceTokens"), i($4r, "mergeAdjacentStyledTokens"), L4r = s4r, i(I4r, "codeToHtml"), i(N4r, "createHighlighterCoreSync");
    }
  }),
  D9i = Te({
    "core.mjs"() {
      L9i();
    }
  }),
  aOt,
  oOt,
  D4r,
  F9i = Te({
    "scanner-BFcBmQR1.mjs"() {
      aOt = 4294967295, D4r = (oOt = class {
        constructor(r, e = {}) {
          Ye(this, "regexps"), this.patterns = r, this.options = e;
          const {
            forgiving: a = !1,
            cache: s,
            regexConstructor: l
          } = e;
          if (!l) throw new Error("Option `regexConstructor` is not provided");
          this.regexps = r.map(u => {
            if (typeof u != "string") return u;
            const p = s?.get(u);
            if (p) {
              if (p instanceof RegExp) return p;
              if (a) return null;
              throw p;
            }
            try {
              const m = l(u);
              return s?.set(u, m), m;
            } catch (m) {
              if (s?.set(u, m), a) return null;
              throw m;
            }
          });
        }
        findNextMatchSync(r, e, a) {
          const s = typeof r == "string" ? r : r.content,
            l = [];
          function u(p, m, b = 0) {
            return {
              index: p,
              captureIndices: m.indices.map(g => g == null ? {
                start: aOt,
                end: aOt,
                length: 0
              } : {
                start: g[0] + b,
                end: g[1] + b,
                length: g[1] - g[0]
              })
            };
          }
          i(u, "toResult");
          for (let p = 0; p < this.regexps.length; p++) {
            const m = this.regexps[p];
            if (m) try {
              m.lastIndex = e;
              const b = m.exec(s);
              if (!b) continue;
              if (b.index === e) return u(p, b, 0);
              l.push([p, b, 0]);
            } catch (b) {
              if (this.options.forgiving) continue;
              throw b;
            }
          }
          if (l.length) {
            const p = Math.min(...l.map(m => m[1].index));
            for (const [m, b, g] of l) if (b.index === p) return u(m, b, g);
          }
          return null;
        }
      }, i(oOt, "JavaScriptScanner"), oOt);
    }
  });
function JB(r) {
  if ([...r].length !== 1) throw new Error(`Expected "${r}" to be a single code point`);
  return r.codePointAt(0);
}
function F4r(r, e, a) {
  return r.has(e) || r.set(e, a), r.get(e);
}
function QB(r, e) {
  if (r == null) throw new Error(e ?? "Value expected");
  return r;
}
var dPe,
  Rb,
  sOt = Te({
    "utils.js"() {
      "use strict";

      i(JB, "r"), i(F4r, "l"), dPe = new Set(["alnum", "alpha", "ascii", "blank", "cntrl", "digit", "graph", "lower", "print", "punct", "space", "upper", "word", "xdigit"]), Rb = String.raw, i(QB, "u");
    }
  });
function O4r(r, e = {}) {
  const a = {
    flags: "",
    ...e,
    rules: {
      captureGroup: !1,
      singleline: !1,
      ...e.rules
    }
  };
  if (typeof r != "string") throw new Error("String expected as pattern");
  const s = r6r(a.flags),
    l = [s.extended],
    u = {
      captureGroup: a.rules.captureGroup,
      getCurrentModX() {
        return l.at(-1);
      },
      numOpenGroups: 0,
      popModX() {
        l.pop();
      },
      pushModX(k) {
        l.push(k);
      },
      replaceCurrentModX(k) {
        l[l.length - 1] = k;
      },
      singleline: a.rules.singleline
    };
  let p = [],
    m;
  for (Xhe.lastIndex = 0; m = Xhe.exec(r);) {
    const k = z4r(u, r, m[0], Xhe.lastIndex);
    k.tokens ? p.push(...k.tokens) : k.token && p.push(k.token), k.lastIndex !== void 0 && (Xhe.lastIndex = k.lastIndex);
  }
  const b = [];
  let g = 0;
  p.filter(k => k.type === "GroupOpen").forEach(k => {
    k.kind === "capturing" ? k.number = ++g : k.raw === "(" && b.push(k);
  }), g || b.forEach((k, x) => {
    k.kind = "capturing", k.number = x + 1;
  });
  const _ = g || b.length;
  return {
    tokens: p.map(k => k.type === "EscapedNumber" ? a6r(k, _) : k).flat(),
    flags: s
  };
}