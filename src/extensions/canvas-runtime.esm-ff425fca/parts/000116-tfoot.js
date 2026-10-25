function tfoot(e, n, t) {
  return !siblingAfter(t, n);
}
function tr(e, n, t) {
  const a = siblingAfter(t, n);
  return !a || "element" === a.type && "tr" === a.tagName;
}
function cells(e, n, t) {
  const a = siblingAfter(t, n);
  return !a || "element" === a.type && ("td" === a.tagName || "th" === a.tagName);
}
var opening = omission({
  body: body2,
  colgroup,
  head,
  html: html4,
  tbody: tbody2
});
function html4(e) {
  const n = siblingAfter(e, -1);
  return !n || "comment" !== n.type;
}
function head(e) {
  const n = new Set();
  for (const t of e.children) if ("element" === t.type && ("base" === t.tagName || "title" === t.tagName)) {
    if (n.has(t.tagName)) return !1;
    n.add(t.tagName);
  }
  const t = e.children[0];
  return !t || "element" === t.type;
}
function body2(e) {
  const n = siblingAfter(e, -1, !0);
  return !(n && ("comment" === n.type || "text" === n.type && whitespace(n.value.charAt(0)) || "element" === n.type && ("meta" === n.tagName || "link" === n.tagName || "script" === n.tagName || "style" === n.tagName || "template" === n.tagName)));
}
function colgroup(e, n, t) {
  const a = siblingBefore(t, n),
    r = siblingAfter(e, -1, !0);
  return !(t && a && "element" === a.type && "colgroup" === a.tagName && closing(a, t.children.indexOf(a), t)) && Boolean(r && "element" === r.type && "col" === r.tagName);
}
function tbody2(e, n, t) {
  const a = siblingBefore(t, n),
    r = siblingAfter(e, -1);
  return (!t || !a || "element" !== a.type || "thead" !== a.tagName && "tbody" !== a.tagName || !closing(a, t.children.indexOf(a), t)) && Boolean(r && "element" === r.type && "tr" === r.tagName);
}
var constants = {
  name: [["\t\n\f\r &/=>".split(""), "\t\n\f\r \"&'/=>`".split("")], ["\0\t\n\f\r \"&'/<=>".split(""), "\0\t\n\f\r \"&'/<=>`".split("")]],
  unquoted: [["\t\n\f\r &>".split(""), "\0\t\n\f\r \"&'<=>`".split("")], ["\0\t\n\f\r \"&'<=>`".split(""), "\0\t\n\f\r \"&'<=>`".split("")]],
  single: [["&'".split(""), "\"&'`".split("")], ["\0&'".split(""), "\0\"&'`".split("")]],
  double: [['"&'.split(""), "\"&'`".split("")], ['\0"&'.split(""), "\0\"&'`".split("")]]
};
function element(e, n, t, a) {
  const r = a.schema,
    s = "svg" !== r.space && a.settings.omitOptionalTags;
  let i = "svg" === r.space ? a.settings.closeEmptyElements : a.settings.voids.includes(e.tagName.toLowerCase());
  const o = [];
  let l;
  "html" === r.space && "svg" === e.tagName && (a.schema = svg2);
  const c = serializeAttributes(a, e.properties),
    u = a.all("html" === r.space && "template" === e.tagName ? e.content : e);
  return a.schema = r, u && (i = !1), !c && s && opening(e, n, t) || (o.push("<", e.tagName, c ? " " + c : ""), i && ("svg" === r.space || a.settings.closeSelfClosing) && (l = c.charAt(c.length - 1), (!a.settings.tightSelfClosing || "/" === l || l && '"' !== l && "'" !== l) && o.push(" "), o.push("/")), o.push(">")), o.push(u), i || s && closing(e, n, t) || o.push("</" + e.tagName + ">"), o.join("");
}
function serializeAttributes(e, n) {
  const t = [];
  let a,
    r = -1;
  if (n) for (a in n) if (null !== n[a] && void 0 !== n[a]) {
    const r = serializeAttribute(e, a, n[a]);
    r && t.push(r);
  }
  for (; ++r < t.length;) {
    const n = e.settings.tightAttributes ? t[r].charAt(t[r].length - 1) : void 0;
    r !== t.length - 1 && '"' !== n && "'" !== n && (t[r] += " ");
  }
  return t.join("");
}
function serializeAttribute(e, n, t) {
  const a = find(e.schema, n),
    r = e.settings.allowParseErrors && "html" === e.schema.space ? 0 : 1,
    s = e.settings.allowDangerousCharacters ? 0 : 1;
  let i,
    o = e.quote;
  if (!a.overloadedBoolean || t !== a.attribute && "" !== t ? !a.boolean && !a.overloadedBoolean || "string" == typeof t && t !== a.attribute && "" !== t || (t = Boolean(t)) : t = !0, null == t || !1 === t || "number" == typeof t && Number.isNaN(t)) return "";
  const l = stringifyEntities(a.attribute, Object.assign({}, e.settings.characterReferences, {
    subset: constants.name[r][s]
  }));
  return !0 === t ? l : (t = Array.isArray(t) ? (a.commaSeparated ? stringify : stringify2)(t, {
    padLeft: !e.settings.tightCommaSeparatedLists
  }) : String(t), e.settings.collapseEmptyAttributes && !t ? l : (e.settings.preferUnquoted && (i = stringifyEntities(t, Object.assign({}, e.settings.characterReferences, {
    attribute: !0,
    subset: constants.unquoted[r][s]
  }))), i !== t && (e.settings.quoteSmart && ccount(t, o) > ccount(t, e.alternative) && (o = e.alternative), i = o + stringifyEntities(t, Object.assign({}, e.settings.characterReferences, {
    subset: ("'" === o ? constants.single : constants.double)[r][s],
    attribute: !0
  })) + o), l + (i ? "=" + i : i)));
}
var textEntitySubset = ["<", "&"];
function text(e, n, t, a) {
  return !t || "element" !== t.type || "script" !== t.tagName && "style" !== t.tagName ? stringifyEntities(e.value, Object.assign({}, a.settings.characterReferences, {
    subset: textEntitySubset
  })) : e.value;
}
function raw(e, n, t, a) {
  return a.settings.allowDangerousHtml ? e.value : text(e, n, t, a);
}
function root(e, n, t, a) {
  return a.all(e);
}
var handle = zwitch("type", {
  invalid,
  unknown,
  handlers: {
    comment,
    doctype,
    element,
    raw,
    root,
    text
  }
});
function invalid(e) {
  throw new Error("Expected node, not `" + e + "`");
}
function unknown(e) {
  throw new Error("Cannot compile unknown node `" + e.type + "`");
}
var emptyOptions = {},
  emptyCharacterReferences = {},
  emptyChildren2 = [];
function toHtml(e, n) {
  const t = n || emptyOptions,
    a = t.quote || '"',
    r = '"' === a ? "'" : '"';
  if ('"' !== a && "'" !== a) throw new Error("Invalid quote `" + a + "`, expected `'` or `\"`");
  return {
    one,
    all,
    settings: {
      omitOptionalTags: t.omitOptionalTags || !1,
      allowParseErrors: t.allowParseErrors || !1,
      allowDangerousCharacters: t.allowDangerousCharacters || !1,
      quoteSmart: t.quoteSmart || !1,
      preferUnquoted: t.preferUnquoted || !1,
      tightAttributes: t.tightAttributes || !1,
      upperDoctype: t.upperDoctype || !1,
      tightDoctype: t.tightDoctype || !1,
      bogusComments: t.bogusComments || !1,
      tightCommaSeparatedLists: t.tightCommaSeparatedLists || !1,
      tightSelfClosing: t.tightSelfClosing || !1,
      collapseEmptyAttributes: t.collapseEmptyAttributes || !1,
      allowDangerousHtml: t.allowDangerousHtml || !1,
      voids: t.voids || htmlVoidElements,
      characterReferences: t.characterReferences || emptyCharacterReferences,
      closeSelfClosing: t.closeSelfClosing || !1,
      closeEmptyElements: t.closeEmptyElements || !1
    },
    schema: "svg" === t.space ? svg2 : html2,
    quote: a,
    alternative: r
  }.one(Array.isArray(e) ? {
    type: "root",
    children: e
  } : e, void 0, void 0);
}
function one(e, n, t) {
  return handle(e, n, t, this);
}
function all(e) {
  const n = [],
    t = e && e.children || emptyChildren2;
  let a = -1;
  for (; ++a < t.length;) n[a] = this.one(t[a], a, e);
  return n.join("");
}
function addClassToHast(e, n) {
  if (!n) return e;
  e.properties ||= {}, e.properties.class ||= [], "string" == typeof e.properties.class && (e.properties.class = e.properties.class.split(/\s+/g)), Array.isArray(e.properties.class) || (e.properties.class = []);
  const t = Array.isArray(n) ? n : n.split(/\s+/g);
  for (const n of t) n && !e.properties.class.includes(n) && e.properties.class.push(n);
  return e;
}
function createPositionConverter(e) {
  const n = splitLines(e, !0).map(([e]) => e);
  return {
    lines: n,
    indexToPos: function (t) {
      if (t === e.length) return {
        line: n.length - 1,
        character: n[n.length - 1].length
      };
      let a = t,
        r = 0;
      for (const e of n) {
        if (a < e.length) break;
        a -= e.length, r++;
      }
      return {
        line: r,
        character: a
      };
    },
    posToIndex: function (e, t) {
      let a = 0;
      for (let t = 0; t < e; t++) a += n[t].length;
      return a += t, a;
    }
  };
}
var DEFAULT_COLOR_LIGHT_DARK = "light-dark()",
  COLOR_KEYS = ["color", "background-color"];
function splitToken(e, n) {
  let t = 0;
  const a = [];
  for (const r of n) r > t && a.push({
    ...e,
    content: e.content.slice(t, r),
    offset: e.offset + t
  }), t = r;
  return t < e.content.length && a.push({
    ...e,
    content: e.content.slice(t),
    offset: e.offset + t
  }), a;
}
function splitTokens(e, n) {
  const t = Array.from(n instanceof Set ? n : new Set(n)).sort((e, n) => e - n);
  return t.length ? e.map(e => e.flatMap(e => {
    const n = t.filter(n => e.offset < n && n < e.offset + e.content.length).map(n => n - e.offset).sort((e, n) => e - n);
    return n.length ? splitToken(e, n) : e;
  })) : e;
}
function flatTokenVariants(e, n, t, a, r = "css-vars") {
  const s = {
      content: e.content,
      explanation: e.explanation,
      offset: e.offset
    },
    i = n.map(n => getTokenStyleObject(e.variants[n])),
    o = new Set(i.flatMap(e => Object.keys(e))),
    l = {},
    c = (e, a) => {
      const r = "color" === a ? "" : "background-color" === a ? "-bg" : `-${a}`;
      return t + n[e] + ("color" === a ? "" : r);
    };
  return i.forEach((e, t) => {
    for (const s of o) {
      const o = e[s] || "inherit";
      if (0 === t && a && COLOR_KEYS.includes(s)) {
        if (a === DEFAULT_COLOR_LIGHT_DARK && i.length > 1) {
          const e = n.findIndex(e => "light" === e),
            a = n.findIndex(e => "dark" === e);
          if (-1 === e || -1 === a) throw new ShikiError('When using `defaultColor: "light-dark()"`, you must provide both `light` and `dark` themes');
          l[s] = `light-dark(${i[e][s] || "inherit"}, ${i[a][s] || "inherit"})`, "css-vars" === r && (l[c(t, s)] = o);
        } else l[s] = o;
      } else "css-vars" === r && (l[c(t, s)] = o);
    }
  }), s.htmlStyle = l, s;
}
function getTokenStyleObject(e) {
  const n = {};
  if (e.color && (n.color = e.color), e.bgColor && (n["background-color"] = e.bgColor), e.fontStyle) {
    e.fontStyle & FontStyle.Italic && (n["font-style"] = "italic"), e.fontStyle & FontStyle.Bold && (n["font-weight"] = "bold");
    const t = [];
    e.fontStyle & FontStyle.Underline && t.push("underline"), e.fontStyle & FontStyle.Strikethrough && t.push("line-through"), t.length && (n["text-decoration"] = t.join(" "));
  }
  return n;
}
function stringifyTokenStyle(e) {
  return "string" == typeof e ? e : Object.entries(e).map(([e, n]) => `${e}:${n}`).join(";");
}
function transformerDecorations() {
  const e = new WeakMap();
  function n(n) {
    if (!e.has(n.meta)) {
      let t = function (e) {
        if ("number" == typeof e) {
          if (e < 0 || e > n.source.length) throw new ShikiError(`Invalid decoration offset: ${e}. Code length: ${n.source.length}`);
          return {
            ...a.indexToPos(e),
            offset: e
          };
        }
        {
          const n = a.lines[e.line];
          if (void 0 === n) throw new ShikiError(`Invalid decoration position ${JSON.stringify(e)}. Lines length: ${a.lines.length}`);
          let t = e.character;
          if (t < 0 && (t = n.length + t), t < 0 || t > n.length) throw new ShikiError(`Invalid decoration position ${JSON.stringify(e)}. Line ${e.line} length: ${n.length}`);
          return {
            ...e,
            character: t,
            offset: a.posToIndex(e.line, t)
          };
        }
      };
      const a = createPositionConverter(n.source),
        r = (n.options.decorations || []).map(e => ({
          ...e,
          start: t(e.start),
          end: t(e.end)
        }));
      verifyIntersections(r), e.set(n.meta, {
        decorations: r,
        converter: a,
        source: n.source
      });
    }
    return e.get(n.meta);
  }
  return {
    name: "shiki:decorations",
    tokens(e) {
      if (this.options.decorations?.length) return splitTokens(e, n(this).decorations.flatMap(e => [e.start.offset, e.end.offset]));
    },
    code(e) {
      if (!this.options.decorations?.length) return;
      const t = n(this),
        a = Array.from(e.children).filter(e => "element" === e.type && "span" === e.tagName);
      if (a.length !== t.converter.lines.length) throw new ShikiError(`Number of lines in code element (${a.length}) does not match the number of lines in the source (${t.converter.lines.length}). Failed to apply decorations.`);
      function r(e, n, t, r) {
        const s = a[e];
        let o = "",
          l = -1,
          c = -1;
        if (0 === n && (l = 0), 0 === t && (c = 0), t === Number.POSITIVE_INFINITY && (c = s.children.length), -1 === l || -1 === c) for (let e = 0; e < s.children.length; e++) o += stringify3(s.children[e]), -1 === l && o.length === n && (l = e + 1), -1 === c && o.length === t && (c = e + 1);
        if (-1 === l) throw new ShikiError(`Failed to find start index for decoration ${JSON.stringify(r.start)}`);
        if (-1 === c) throw new ShikiError(`Failed to find end index for decoration ${JSON.stringify(r.end)}`);
        const u = s.children.slice(l, c);
        if (r.alwaysWrap || u.length !== s.children.length) {
          if (r.alwaysWrap || 1 !== u.length || "element" !== u[0].type) {
            const e = {
              type: "element",
              tagName: "span",
              properties: {},
              children: u
            };
            i(e, r, "wrapper"), s.children.splice(l, u.length, e);
          } else i(u[0], r, "token");
        } else i(s, r, "line");
      }
      function s(e, n) {
        a[e] = i(a[e], n, "line");
      }
      function i(e, n, t) {
        const a = n.properties || {},
          r = n.transform || (e => e);
        return e.tagName = n.tagName || "span", e.properties = {
          ...e.properties,
          ...a,
          class: e.properties.class
        }, n.properties?.class && addClassToHast(e, n.properties.class), e = r(e, t) || e;
      }
      const o = [],
        l = t.decorations.sort((e, n) => n.start.offset - e.start.offset || e.end.offset - n.end.offset);
      for (const e of l) {
        const {
          start: n,
          end: t
        } = e;
        if (n.line === t.line) r(n.line, n.character, t.character, e);else if (n.line < t.line) {
          r(n.line, n.character, Number.POSITIVE_INFINITY, e);
          for (let a = n.line + 1; a < t.line; a++) o.unshift(() => s(a, e));
          r(t.line, 0, t.character, e);
        }
      }
      o.forEach(e => e());
    }
  };
}
function verifyIntersections(e) {
  for (let n = 0; n < e.length; n++) {
    const t = e[n];
    if (t.start.offset > t.end.offset) throw new ShikiError(`Invalid decoration range: ${JSON.stringify(t.start)} - ${JSON.stringify(t.end)}`);
    for (let a = n + 1; a < e.length; a++) {
      const n = e[a],
        r = t.start.offset <= n.start.offset && n.start.offset < t.end.offset,
        s = t.start.offset < n.end.offset && n.end.offset <= t.end.offset,
        i = n.start.offset <= t.start.offset && t.start.offset < n.end.offset,
        o = n.start.offset < t.end.offset && t.end.offset <= n.end.offset;
      if (r || s || i || o) {
        if (r && s) continue;
        if (i && o) continue;
        if (i && t.start.offset === t.end.offset) continue;
        if (s && n.start.offset === n.end.offset) continue;
        throw new ShikiError(`Decorations ${JSON.stringify(t.start)} and ${JSON.stringify(n.start)} intersect.`);
      }
    }
  }
}
function stringify3(e) {
  return "text" === e.type ? e.value : "element" === e.type ? e.children.map(stringify3).join("") : "";
}
var builtInTransformers = [transformerDecorations()];
function getTransformers(e) {
  const n = sortTransformersByEnforcement(e.transformers || []);
  return [...n.pre, ...n.normal, ...n.post, ...builtInTransformers];
}
function sortTransformersByEnforcement(e) {
  const n = [],
    t = [],
    a = [];
  for (const r of e) switch (r.enforce) {
    case "pre":
      n.push(r);
      break;
    case "post":
      t.push(r);
      break;
    default:
      a.push(r);
  }
  return {
    pre: n,
    post: t,
    normal: a
  };
}
var namedColors = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white", "brightBlack", "brightRed", "brightGreen", "brightYellow", "brightBlue", "brightMagenta", "brightCyan", "brightWhite"],
  decorations = {
    1: "bold",
    2: "dim",
    3: "italic",
    4: "underline",
    7: "reverse",
    8: "hidden",
    9: "strikethrough"
  };
function findSequence(e, n) {
  const t = e.indexOf("", n);
  if (-1 !== t && "[" === e[t + 1]) {
    const n = e.indexOf("m", t);
    if (-1 !== n) return {
      sequence: e.substring(t + 2, n).split(";"),
      startPosition: t,
      position: n + 1
    };
  }
  return {
    position: e.length
  };
}
function parseColor(e) {
  const n = e.shift();
  if ("2" === n) {
    const n = e.splice(0, 3).map(e => Number.parseInt(e));
    if (3 !== n.length || n.some(e => Number.isNaN(e))) return;
    return {
      type: "rgb",
      rgb: n
    };
  }
  if ("5" === n) {
    const n = e.shift();
    if (n) return {
      type: "table",
      index: Number(n)
    };
  }
}
function parseSequence(e) {
  const n = [];
  for (; e.length > 0;) {
    const t = e.shift();
    if (!t) continue;
    const a = Number.parseInt(t);
    if (!Number.isNaN(a)) if (0 === a) n.push({
      type: "resetAll"
    });else if (a <= 9) decorations[a] && n.push({
      type: "setDecoration",
      value: decorations[a]
    });else if (a <= 29) {
      const e = decorations[a - 20];
      e && (n.push({
        type: "resetDecoration",
        value: e
      }), "dim" === e && n.push({
        type: "resetDecoration",
        value: "bold"
      }));
    } else if (a <= 37) n.push({
      type: "setForegroundColor",
      value: {
        type: "named",
        name: namedColors[a - 30]
      }
    });else if (38 === a) {
      const t = parseColor(e);
      t && n.push({
        type: "setForegroundColor",
        value: t
      });
    } else if (39 === a) n.push({
      type: "resetForegroundColor"
    });else if (a <= 47) n.push({
      type: "setBackgroundColor",
      value: {
        type: "named",
        name: namedColors[a - 40]
      }
    });else if (48 === a) {
      const t = parseColor(e);
      t && n.push({
        type: "setBackgroundColor",
        value: t
      });
    } else 49 === a ? n.push({
      type: "resetBackgroundColor"
    }) : 53 === a ? n.push({
      type: "setDecoration",
      value: "overline"
    }) : 55 === a ? n.push({
      type: "resetDecoration",
      value: "overline"
    }) : a >= 90 && a <= 97 ? n.push({
      type: "setForegroundColor",
      value: {
        type: "named",
        name: namedColors[a - 90 + 8]
      }
    }) : a >= 100 && a <= 107 && n.push({
      type: "setBackgroundColor",
      value: {
        type: "named",
        name: namedColors[a - 100 + 8]
      }
    });
  }
  return n;
}
function createAnsiSequenceParser() {
  let e = null,
    n = null,
    t = new Set();
  return {
    parse(a) {
      const r = [];
      let s = 0;
      do {
        const i = findSequence(a, s),
          o = i.sequence ? a.substring(s, i.startPosition) : a.substring(s);
        if (o.length > 0 && r.push({
          value: o,
          foreground: e,
          background: n,
          decorations: new Set(t)
        }), i.sequence) {
          const a = parseSequence(i.sequence);
          for (const r of a) "resetAll" === r.type ? (e = null, n = null, t.clear()) : "resetForegroundColor" === r.type ? e = null : "resetBackgroundColor" === r.type ? n = null : "resetDecoration" === r.type && t.delete(r.value);
          for (const r of a) "setForegroundColor" === r.type ? e = r.value : "setBackgroundColor" === r.type ? n = r.value : "setDecoration" === r.type && t.add(r.value);
        }
        s = i.position;
      } while (s < a.length);
      return r;
    }
  };
}
var defaultNamedColorsMap = {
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
};
function createColorPalette(e = defaultNamedColorsMap) {
  function n(n) {
    return e[n];
  }
  function t(e) {
    return `#${e.map(e => Math.max(0, Math.min(e, 255)).toString(16).padStart(2, "0")).join("")}`;
  }
  let a;
  function r(e) {
    return function () {
      if (a) return a;
      a = [];
      for (let e = 0; e < namedColors.length; e++) a.push(n(namedColors[e]));
      let e = [0, 95, 135, 175, 215, 255];
      for (let n = 0; n < 6; n++) for (let r = 0; r < 6; r++) for (let s = 0; s < 6; s++) a.push(t([e[n], e[r], e[s]]));
      let r = 8;
      for (let e = 0; e < 24; e++, r += 10) a.push(t([r, r, r]));
      return a;
    }()[e];
  }
  return {
    value: function (e) {
      switch (e.type) {
        case "named":
          return n(e.name);
        case "rgb":
          return t(e.rgb);
        case "table":
          return r(e.index);
      }
    }
  };
}
var defaultAnsiColors = {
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
};
function tokenizeAnsiWithTheme(e, n, t) {
  const a = resolveColorReplacements(e, t),
    r = splitLines(n),
    s = createColorPalette(Object.fromEntries(namedColors.map(n => {
      const t = `terminal.ansi${n[0].toUpperCase()}${n.substring(1)}`;
      return [n, e.colors?.[t] || defaultAnsiColors[n]];
    }))),
    i = createAnsiSequenceParser();
  return r.map(n => i.parse(n[0]).map(t => {
    let r, i;
    t.decorations.has("reverse") ? (r = t.background ? s.value(t.background) : e.bg, i = t.foreground ? s.value(t.foreground) : e.fg) : (r = t.foreground ? s.value(t.foreground) : e.fg, i = t.background ? s.value(t.background) : void 0), r = applyColorReplacements(r, a), i = applyColorReplacements(i, a), t.decorations.has("dim") && (r = dimColor(r));
    let o = FontStyle.None;
    return t.decorations.has("bold") && (o |= FontStyle.Bold), t.decorations.has("italic") && (o |= FontStyle.Italic), t.decorations.has("underline") && (o |= FontStyle.Underline), t.decorations.has("strikethrough") && (o |= FontStyle.Strikethrough), {
      content: t.value,
      offset: n[1],
      color: r,
      bgColor: i,
      fontStyle: o
    };
  }));
}
function dimColor(e) {
  const n = e.match(/#([0-9a-f]{3,8})/i);
  if (n) {
    const e = n[1];
    if (8 === e.length) {
      const n = Math.round(Number.parseInt(e.slice(6, 8), 16) / 2).toString(16).padStart(2, "0");
      return `#${e.slice(0, 6)}${n}`;
    }
    if (6 === e.length) return `#${e}80`;
    if (4 === e.length) {
      const n = e[0],
        t = e[1],
        a = e[2],
        r = e[3];
      return `#${n}${n}${t}${t}${a}${a}${Math.round(Number.parseInt(`${r}${r}`, 16) / 2).toString(16).padStart(2, "0")}`;
    }
    if (3 === e.length) {
      const n = e[0],
        t = e[1],
        a = e[2];
      return `#${n}${n}${t}${t}${a}${a}80`;
    }
  }
  const t = e.match(/var\((--[\w-]+-ansi-[\w-]+)\)/);
  return t ? `var(${t[1]}-dim)` : e;
}
function codeToTokensBase2(e, n, t = {}) {
  const a = e.resolveLangAlias(t.lang || "text"),
    {
      theme: r = e.getLoadedThemes()[0]
    } = t;
  if (!isPlainLang(a) && !isNoneTheme(r) && "ansi" === a) {
    const {
      theme: a
    } = e.setTheme(r);
    return tokenizeAnsiWithTheme(a, n, t);
  }
  return codeToTokensBase(e, n, t);
}
function codeToTokens(e, n, t) {
  let a, r, s, i, o, l;
  if ("themes" in t) {
    const {
        defaultColor: c = "light",
        cssVariablePrefix: u = "--shiki-",
        colorsRendering: p = "css-vars"
      } = t,
      d = Object.entries(t.themes).filter(e => e[1]).map(e => ({
        color: e[0],
        theme: e[1]
      })).sort((e, n) => e.color === c ? -1 : n.color === c ? 1 : 0);
    if (0 === d.length) throw new ShikiError("`themes` option must not be empty");
    const m = codeToTokensWithThemes(e, n, t, codeToTokensBase2);
    if (l = getLastGrammarStateFromMap(m), c && DEFAULT_COLOR_LIGHT_DARK !== c && !d.find(e => e.color === c)) throw new ShikiError(`\`themes\` option must contain the defaultColor key \`${c}\``);
    const g = d.map(n => e.getTheme(n.theme)),
      h = d.map(e => e.color);
    s = m.map(e => e.map(e => flatTokenVariants(e, h, u, c, p))), l && setLastGrammarStateToMap(s, l);
    const b = d.map(e => resolveColorReplacements(e.theme, t));
    r = mapThemeColors(d, g, b, u, c, "fg", p), a = mapThemeColors(d, g, b, u, c, "bg", p), i = `shiki-themes ${g.map(e => e.name).join(" ")}`, o = c ? void 0 : [r, a].join(";");
  } else {
    if (!("theme" in t)) throw new ShikiError("Invalid options, either `theme` or `themes` must be provided");
    {
      const o = resolveColorReplacements(t.theme, t);
      s = codeToTokensBase2(e, n, t);
      const c = e.getTheme(t.theme);
      a = applyColorReplacements(c.bg, o), r = applyColorReplacements(c.fg, o), i = c.name, l = getLastGrammarStateFromMap(s);
    }
  }
  return {
    tokens: s,
    fg: r,
    bg: a,
    themeName: i,
    rootStyle: o,
    grammarState: l
  };
}
function mapThemeColors(e, n, t, a, r, s, i) {
  return e.map((o, l) => {
    const c = applyColorReplacements(n[l][s], t[l]) || "inherit",
      u = `${a + o.color}${"bg" === s ? "-bg" : ""}:${c}`;
    if (0 === l && r) {
      if (r === DEFAULT_COLOR_LIGHT_DARK && e.length > 1) {
        const a = e.findIndex(e => "light" === e.color),
          r = e.findIndex(e => "dark" === e.color);
        if (-1 === a || -1 === r) throw new ShikiError('When using `defaultColor: "light-dark()"`, you must provide both `light` and `dark` themes');
        return `light-dark(${applyColorReplacements(n[a][s], t[a]) || "inherit"}, ${applyColorReplacements(n[r][s], t[r]) || "inherit"});${u}`;
      }
      return c;
    }
    return "css-vars" === i ? u : null;
  }).filter(e => !!e).join(";");
}
function codeToHast(e, n, t, a = {
  meta: {},
  options: t,
  codeToHast: (n, t) => codeToHast(e, n, t),
  codeToTokens: (n, t) => codeToTokens(e, n, t)
}) {
  let r = n;
  for (const e of getTransformers(t)) r = e.preprocess?.call(a, r, t) || r;
  let {
    tokens: s,
    fg: i,
    bg: o,
    themeName: l,
    rootStyle: c,
    grammarState: u
  } = codeToTokens(e, r, t);
  const {
    mergeWhitespaces: p = !0,
    mergeSameStyleTokens: d = !1
  } = t;
  !0 === p ? s = mergeWhitespaceTokens(s) : "never" === p && (s = splitWhitespaceTokens(s)), d && (s = mergeAdjacentStyledTokens(s));
  const m = {
    ...a,
    get source() {
      return r;
    }
  };
  for (const e of getTransformers(t)) s = e.tokens?.call(m, s) || s;
  return tokensToHast(s, {
    ...t,
    fg: i,
    bg: o,
    themeName: l,
    rootStyle: !1 !== t.rootStyle && (t.rootStyle ?? c)
  }, m, u);
}
function tokensToHast(e, n, t, a = getLastGrammarStateFromMap(e)) {
  const r = getTransformers(n),
    s = [],
    i = {
      type: "root",
      children: []
    },
    {
      structure: o = "classic",
      tabindex: l = "0"
    } = n,
    c = {
      class: `shiki ${n.themeName || ""}`
    };
  !1 !== n.rootStyle && (null != n.rootStyle ? c.style = n.rootStyle : c.style = `background-color:${n.bg};color:${n.fg}`), !1 !== l && null != l && (c.tabindex = l.toString());
  for (const [e, t] of Object.entries(n.meta || {})) e.startsWith("_") || (c[e] = t);
  let u = {
      type: "element",
      tagName: "pre",
      properties: c,
      children: [],
      data: n.data
    },
    p = {
      type: "element",
      tagName: "code",
      properties: {},
      children: s
    };
  const d = [],
    m = {
      ...t,
      structure: o,
      addClassToHast,
      get source() {
        return t.source;
      },
      get tokens() {
        return e;
      },
      get options() {
        return n;
      },
      get root() {
        return i;
      },
      get pre() {
        return u;
      },
      get code() {
        return p;
      },
      get lines() {
        return d;
      }
    };
  if (e.forEach((e, n) => {
    n && ("inline" === o ? i.children.push({
      type: "element",
      tagName: "br",
      properties: {},
      children: []
    }) : "classic" === o && s.push({
      type: "text",
      value: "\n"
    }));
    let t = {
        type: "element",
        tagName: "span",
        properties: {
          class: "line"
        },
        children: []
      },
      a = 0;
    for (const s of e) {
      let e = {
        type: "element",
        tagName: "span",
        properties: {
          ...s.htmlAttrs
        },
        children: [{
          type: "text",
          value: s.content
        }]
      };
      const l = stringifyTokenStyle(s.htmlStyle || getTokenStyleObject(s));
      l && (e.properties.style = l);
      for (const i of r) e = i?.span?.call(m, e, n + 1, a, t, s) || e;
      "inline" === o ? i.children.push(e) : "classic" === o && t.children.push(e), a += s.content.length;
    }
    if ("classic" === o) {
      for (const e of r) t = e?.line?.call(m, t, n + 1) || t;
      d.push(t), s.push(t);
    } else "inline" === o && d.push(t);
  }), "classic" === o) {
    for (const e of r) p = e?.code?.call(m, p) || p;
    u.children.push(p);
    for (const e of r) u = e?.pre?.call(m, u) || u;
    i.children.push(u);
  } else if ("inline" === o) {
    const e = [];
    let n = {
      type: "element",
      tagName: "span",
      properties: {
        class: "line"
      },
      children: []
    };
    for (const t of i.children) "element" === t.type && "br" === t.tagName ? (e.push(n), n = {
      type: "element",
      tagName: "span",
      properties: {
        class: "line"
      },
      children: []
    }) : "element" !== t.type && "text" !== t.type || n.children.push(t);
    e.push(n);
    let t = {
      type: "element",
      tagName: "code",
      properties: {},
      children: e
    };
    for (const e of r) t = e?.code?.call(m, t) || t;
    i.children = [];
    for (let e = 0; e < t.children.length; e++) {
      e > 0 && i.children.push({
        type: "element",
        tagName: "br",
        properties: {},
        children: []
      });
      const n = t.children[e];
      "element" === n.type && i.children.push(...n.children);
    }
  }
  let g = i;
  for (const e of r) g = e?.root?.call(m, g) || g;
  return a && setLastGrammarStateToMap(g, a), g;
}
function mergeWhitespaceTokens(e) {
  return e.map(e => {
    const n = [];
    let t,
      a = "";
    return e.forEach((r, s) => {
      const i = !(r.fontStyle && (r.fontStyle & FontStyle.Underline || r.fontStyle & FontStyle.Strikethrough));
      i && r.content.match(/^\s+$/) && e[s + 1] ? (void 0 === t && (t = r.offset), a += r.content) : a ? (i ? n.push({
        ...r,
        offset: t,
        content: a + r.content
      }) : n.push({
        content: a,
        offset: t
      }, r), t = void 0, a = "") : n.push(r);
    }), n;
  });
}
function splitWhitespaceTokens(e) {
  return e.map(e => e.flatMap(e => {
    if (e.content.match(/^\s+$/)) return e;
    const n = e.content.match(/^(\s*)(.*?)(\s*)$/);
    if (!n) return e;
    const [, t, a, r] = n;
    if (!t && !r) return e;
    const s = [{
      ...e,
      offset: e.offset + t.length,
      content: a
    }];
    return t && s.unshift({
      content: t,
      offset: e.offset
    }), r && s.push({
      content: r,
      offset: e.offset + t.length + a.length
    }), s;
  }));
}
function mergeAdjacentStyledTokens(e) {
  return e.map(e => {
    const n = [];
    for (const t of e) {
      if (0 === n.length) {
        n.push({
          ...t
        });
        continue;
      }
      const e = n[n.length - 1],
        a = stringifyTokenStyle(e.htmlStyle || getTokenStyleObject(e)),
        r = stringifyTokenStyle(t.htmlStyle || getTokenStyleObject(t)),
        s = e.fontStyle && (e.fontStyle & FontStyle.Underline || e.fontStyle & FontStyle.Strikethrough),
        i = t.fontStyle && (t.fontStyle & FontStyle.Underline || t.fontStyle & FontStyle.Strikethrough);
      s || i || a !== r ? n.push({
        ...t
      }) : e.content += t.content;
    }
    return n;
  });
}
var hastToHtml = toHtml;
function codeToHtml(e, n, t) {
  const a = {
    meta: {},
    options: t,
    codeToHast: (n, t) => codeToHast(e, n, t),
    codeToTokens: (n, t) => codeToTokens(e, n, t)
  };
  let r = hastToHtml(codeToHast(e, n, t, a));
  for (const e of getTransformers(t)) r = e.postprocess?.call(a, r, t) || r;
  return r;
}
function createHighlighterCoreSync(e) {
  const n = createShikiPrimitive(e);
  return {
    getLastGrammarState: (...e) => getLastGrammarState(n, ...e),
    codeToTokensBase: (e, t) => codeToTokensBase2(n, e, t),
    codeToTokensWithThemes: (e, t) => codeToTokensWithThemes(n, e, t),
    codeToTokens: (e, t) => codeToTokens(n, e, t),
    codeToHast: (e, t) => codeToHast(n, e, t),
    codeToHtml: (e, t) => codeToHtml(n, e, t),
    getBundledLanguages: () => ({}),
    getBundledThemes: () => ({}),
    ...n,
    getInternalContext: () => n
  };
}
var MAX = 4294967295,
  JavaScriptScanner = class {
    regexps;
    constructor(e, n = {}) {
      this.patterns = e, this.options = n;
      const {
        forgiving: t = !1,
        cache: a,
        regexConstructor: r
      } = n;
      if (!r) throw new Error("Option `regexConstructor` is not provided");
      this.regexps = e.map(e => {
        if ("string" != typeof e) return e;
        const n = a?.get(e);
        if (n) {
          if (n instanceof RegExp) return n;
          if (t) return null;
          throw n;
        }
        try {
          const n = r(e);
          return a?.set(e, n), n;
        } catch (n) {
          if (a?.set(e, n), t) return null;
          throw n;
        }
      });
    }
    findNextMatchSync(e, n, t) {
      const a = "string" == typeof e ? e : e.content,
        r = [];
      function s(e, n, t = 0) {
        return {
          index: e,
          captureIndices: n.indices.map(e => null == e ? {
            start: MAX,
            end: MAX,
            length: 0
          } : {
            start: e[0] + t,
            end: e[1] + t,
            length: e[1] - e[0]
          })
        };
      }
      for (let e = 0; e < this.regexps.length; e++) {
        const t = this.regexps[e];
        if (t) try {
          t.lastIndex = n;
          const i = t.exec(a);
          if (!i) continue;
          if (i.index === n) return s(e, i, 0);
          r.push([e, i, 0]);
        } catch (e) {
          if (this.options.forgiving) continue;
          throw e;
        }
      }
      if (r.length) {
        const e = Math.min(...r.map(e => e[1].index));
        for (const [n, t, a] of r) if (t.index === e) return s(n, t, a);
      }
      return null;
    }
  };
function r(e) {
  if (1 !== [...e].length) throw new Error(`Expected "${e}" to be a single code point`);
  return e.codePointAt(0);
}
function l(e, n, t) {
  return e.has(n) || e.set(n, t), e.get(n);
}
var i = new Set(["alnum", "alpha", "ascii", "blank", "cntrl", "digit", "graph", "lower", "print", "punct", "space", "upper", "word", "xdigit"]),
  o = String.raw;
function u(e, n) {
  if (null == e) throw new Error(n ?? "Value expected");
  return e;
}
var m = o`\[\^?`,
  b = `c.? | C(?:-.?)?|${o`[pP]\{(?:\^?[-\x20_]*[A-Za-z][-\x20\w]*\})?`}|${o`x[89A-Fa-f]\p{AHex}(?:\\x[89A-Fa-f]\p{AHex})*`}|${o`u(?:\p{AHex}{4})? | x\{[^\}]*\}? | x\p{AHex}{0,2}`}|${o`o\{[^\}]*\}?`}|${o`\d{1,3}`}`,
  y = /[?*+][?+]?|\{(?:\d+(?:,\d*)?|,\d+)\}\??/,
  C = new RegExp(o`
  \\ (?:
    ${b}
    | [gk]<[^>]*>?
    | [gk]'[^']*'?
    | .
  )
  | \( (?:
    \? (?:
      [:=!>({]
      | <[=!]
      | <[^>]*>
      | '[^']*'
      | ~\|?
      | #(?:[^)\\]|\\.?)*
      | [^:)]*[:)]
    )?
    | \*[^\)]*\)?
  )?
  | (?:${y.source})+
  | ${m}
  | .
`.replace(/\s+/g, ""), "gsu"),
  T = new RegExp(o`
  \\ (?:
    ${b}
    | .
  )
  | \[:(?:\^?\p{Alpha}+|\^):\]
  | ${m}
  | &&
  | .
`.replace(/\s+/g, ""), "gsu");