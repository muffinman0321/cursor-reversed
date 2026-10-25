function HD1(t, e) {
  if (e.parser.tokenizer.preprocessor.html = "", e.parser.tokenizer.preprocessor.pos = -1, e.parser.tokenizer.preprocessor.lastGapPos = -2, e.parser.tokenizer.preprocessor.gapStack = [], e.parser.tokenizer.preprocessor.skipNextNewLine = !1, e.parser.tokenizer.preprocessor.lastChunkWritten = !1, e.parser.tokenizer.preprocessor.endOfChunkHit = !1, e.parser.tokenizer.preprocessor.isEol = !1, BMh(e, p5e(t)), e.parser.tokenizer.write(e.options.tagfilter ? t.value.replace(UMh, "&lt;$1$2") : t.value, !1), e.parser.tokenizer._runParsingLoop(), e.parser.tokenizer.state === 72 || e.parser.tokenizer.state === 78) {
    e.parser.tokenizer.preprocessor.lastChunkWritten = !0;
    const n = e.parser.tokenizer._consume();
    e.parser.tokenizer._callState(n);
  }
}
function WD1(t, e) {
  const n = t;
  if (e.options.passThrough && e.options.passThrough.includes(n.type)) $D1(n, e);else {
    let i = "";
    throw jMh.has(n.type) && (i = ". It looks like you are using MDX nodes with `hast-util-raw` (or `rehype-raw`). If you use this because you are using remark or rehype plugins that inject `'html'` nodes, then please raise an issue with that plugin, as its a bad and slow idea. If you use this because you are using markdown syntax, then you have to configure this utility (or plugin) to pass through these nodes (see `passThrough` in docs), but you can also migrate to use the MDX syntax"), new Error("Cannot compile `" + n.type + "` node" + i);
  }
}
function hSn(t, e) {
  BMh(t, e);
  const n = t.parser.tokenizer.currentCharacterToken;
  n && n.location && (n.location.endLine = t.parser.tokenizer.preprocessor.line, n.location.endCol = t.parser.tokenizer.preprocessor.col + 1, n.location.endOffset = t.parser.tokenizer.preprocessor.offset + 1, t.parser.currentToken = n, t.parser._processToken(t.parser.currentToken)), t.parser.tokenizer.paused = !1, t.parser.tokenizer.inLoop = !1, t.parser.tokenizer.active = !1, t.parser.tokenizer.returnState = Jj.DATA, t.parser.tokenizer.charRefCode = -1, t.parser.tokenizer.consumedAfterSnapshot = -1, t.parser.tokenizer.currentLocation = null, t.parser.tokenizer.currentCharacterToken = null, t.parser.tokenizer.currentToken = null, t.parser.tokenizer.currentAttr = {
    name: "",
    value: ""
  };
}
function BMh(t, e) {
  if (e && e.offset !== void 0) {
    const n = {
      startLine: e.line,
      startCol: e.column,
      startOffset: e.offset,
      endLine: -1,
      endCol: -1,
      endOffset: -1
    };
    t.parser.tokenizer.preprocessor.lineStartPos = -e.column + 1, t.parser.tokenizer.preprocessor.droppedBufferSize = e.offset, t.parser.tokenizer.preprocessor.line = e.line, t.parser.tokenizer.currentLocation = n;
  }
}
function GD1(t, e) {
  const n = t.tagName.toLowerCase();
  if (e.parser.tokenizer.state === Jj.PLAINTEXT) return;
  hSn(e, p5e(t));
  const i = e.parser.openElements.current;
  let r = "namespaceURI" in i ? i.namespaceURI : d5e.html;
  r === d5e.html && n === "svg" && (r = d5e.svg);
  const s = yP1({
      ...t,
      children: []
    }, {
      space: r === d5e.svg ? "svg" : "html"
    }),
    o = {
      type: qI.START_TAG,
      tagName: n,
      tagID: uSn(n),
      selfClosing: !1,
      ackSelfClosing: !1,
      attrs: "attrs" in s ? s.attrs : [],
      location: dmi(t)
    };
  e.parser.currentToken = o, e.parser._processToken(e.parser.currentToken), e.parser.tokenizer.lastStartTagName = n;
}
function qD1(t, e) {
  const n = t.tagName.toLowerCase();
  if (!e.parser.tokenizer.inForeignNode && Kha.includes(n) || e.parser.tokenizer.state === Jj.PLAINTEXT) return;
  hSn(e, cmi(t));
  const i = {
    type: qI.END_TAG,
    tagName: n,
    tagID: uSn(n),
    selfClosing: !1,
    ackSelfClosing: !1,
    attrs: [],
    location: dmi(t)
  };
  e.parser.currentToken = i, e.parser._processToken(e.parser.currentToken), n === e.parser.tokenizer.lastStartTagName && (e.parser.tokenizer.state === Jj.RCDATA || e.parser.tokenizer.state === Jj.RAWTEXT || e.parser.tokenizer.state === Jj.SCRIPT_DATA) && (e.parser.tokenizer.state = Jj.DATA);
}
function zD1(t) {
  const e = t.type === "root" ? t.children[0] : t;
  return !!(e && (e.type === "doctype" || e.type === "element" && e.tagName.toLowerCase() === "html"));
}
function dmi(t) {
  const e = p5e(t) || {
      line: void 0,
      column: void 0,
      offset: void 0
    },
    n = cmi(t) || {
      line: void 0,
      column: void 0,
      offset: void 0
    };
  return {
    startLine: e.line,
    startCol: e.column,
    startOffset: e.offset,
    endLine: n.line,
    endCol: n.column,
    endOffset: n.offset
  };
}
function VD1(t) {
  return "children" in t ? lkt({
    ...t,
    children: []
  }) : lkt(t);
}
var UMh,
  jMh,
  ypa,
  KD1 = L({
    "index.js"() {
      E(), i6r(), wPh(), OD1(), d6r(), qha(), MMh(), umi(), bP1(), qpi(), m6r(), Zha(), xP1(), Qit(), UMh = /<(\/?)(iframe|noembed|noframes|plaintext|script|style|textarea|title|xmp)(?=[\t\n\f\r />])/gi, jMh = new Set(["mdxFlowExpression", "mdxJsxFlowElement", "mdxJsxTextElement", "mdxTextExpression", "mdxjsEsm"]), ypa = {
        sourceCodeLocationInfo: !0,
        scriptingEnabled: !1
      };
    }
  });
function Spa(t) {
  return function (e, n) {
    return LMh(e, {
      ...t,
      file: n
    });
  };
}
var YD1 = L({
    "index.js"() {
      E(), KD1();
    }
  }),
  dkt,
  t2e,
  kpa = L({
    "schema.js"() {
      E(), dkt = ["ariaDescribedBy", "ariaLabel", "ariaLabelledBy"], t2e = {
        ancestors: {
          tbody: ["table"],
          td: ["table"],
          th: ["table"],
          thead: ["table"],
          tfoot: ["table"],
          tr: ["table"]
        },
        attributes: {
          a: [...dkt, "dataFootnoteBackref", "dataFootnoteRef", ["className", "data-footnote-backref"], "href"],
          blockquote: ["cite"],
          code: [["className", /^language-./]],
          del: ["cite"],
          div: ["itemScope", "itemType"],
          dl: [...dkt],
          h2: [["className", "sr-only"]],
          img: [...dkt, "longDesc", "src"],
          input: [["disabled", !0], ["type", "checkbox"]],
          ins: ["cite"],
          li: [["className", "task-list-item"]],
          ol: [...dkt, ["className", "contains-task-list"]],
          q: ["cite"],
          section: ["dataFootnotes", ["className", "footnotes"]],
          source: ["srcSet"],
          summary: [...dkt],
          table: [...dkt],
          ul: [...dkt, ["className", "contains-task-list"]],
          "*": ["abbr", "accept", "acceptCharset", "accessKey", "action", "align", "alt", "axis", "border", "cellPadding", "cellSpacing", "char", "charOff", "charSet", "checked", "clear", "colSpan", "color", "cols", "compact", "coords", "dateTime", "dir", "encType", "frame", "hSpace", "headers", "height", "hrefLang", "htmlFor", "id", "isMap", "itemProp", "label", "lang", "maxLength", "media", "method", "multiple", "name", "noHref", "noShade", "noWrap", "open", "prompt", "readOnly", "rev", "rowSpan", "rows", "rules", "scope", "selected", "shape", "size", "span", "start", "summary", "tabIndex", "title", "useMap", "vAlign", "value", "width"]
        },
        clobber: ["ariaDescribedBy", "ariaLabelledBy", "id", "name"],
        clobberPrefix: "user-content-",
        protocols: {
          cite: ["http", "https"],
          href: ["http", "https", "irc", "ircs", "mailto", "xmpp"],
          longDesc: ["http", "https"],
          src: ["http", "https"]
        },
        required: {
          input: {
            disabled: !0,
            type: "checkbox"
          }
        },
        strip: ["script"],
        tagNames: ["a", "b", "blockquote", "br", "code", "dd", "del", "details", "div", "dl", "dt", "em", "h1", "h2", "h3", "h4", "h5", "h6", "hr", "i", "img", "input", "ins", "kbd", "li", "ol", "p", "picture", "pre", "q", "rp", "rt", "ruby", "s", "samp", "section", "source", "span", "strike", "strong", "sub", "summary", "sup", "table", "tbody", "td", "tfoot", "th", "thead", "tr", "tt", "ul", "var"]
      };
    }
  });
function XD1(t, e) {
  let n = {
    type: "root",
    children: []
  };
  const i = {
      schema: e ? {
        ...t2e,
        ...e
      } : t2e,
      stack: []
    },
    r = $Mh(i, t);
  return r && (Array.isArray(r) ? r.length === 1 ? n = r[0] : n.children = r : n = r), n;
}
function $Mh(t, e) {
  if (e && typeof e == "object") {
    const n = e;
    switch (typeof n.type == "string" ? n.type : "") {
      case "comment":
        return QD1(t, n);
      case "doctype":
        return ZD1(t, n);
      case "element":
        return JD1(t, n);
      case "root":
        return e31(t, n);
      case "text":
        return t31(t, n);
      default:
    }
  }
}
function QD1(t, e) {
  if (t.schema.allowComments) {
    const n = typeof e.value == "string" ? e.value : "",
      i = n.indexOf("-->"),
      s = {
        type: "comment",
        value: i < 0 ? n : n.slice(0, i)
      };
    return hmi(s, e), s;
  }
}
function ZD1(t, e) {
  if (t.schema.allowDoctypes) {
    const n = {
      type: "doctype"
    };
    return hmi(n, e), n;
  }
}
function JD1(t, e) {
  const n = typeof e.tagName == "string" ? e.tagName : "";
  t.stack.push(n);
  const i = HMh(t, e.children),
    r = n31(t, e.properties);
  t.stack.pop();
  let s = !1;
  if (n && n !== "*" && (!t.schema.tagNames || t.schema.tagNames.includes(n)) && (s = !0, t.schema.ancestors && Jit.call(t.schema.ancestors, n))) {
    const a = t.schema.ancestors[n];
    let l = -1;
    for (s = !1; ++l < a.length;) t.stack.includes(a[l]) && (s = !0);
  }
  if (!s) return t.schema.strip && !t.schema.strip.includes(n) ? i : void 0;
  const o = {
    type: "element",
    tagName: n,
    properties: r,
    children: i
  };
  return hmi(o, e), o;
}
function e31(t, e) {
  const i = {
    type: "root",
    children: HMh(t, e.children)
  };
  return hmi(i, e), i;
}
function t31(t, e) {
  const i = {
    type: "text",
    value: typeof e.value == "string" ? e.value : ""
  };
  return hmi(i, e), i;
}
function HMh(t, e) {
  const n = [];
  if (Array.isArray(e)) {
    const i = e;
    let r = -1;
    for (; ++r < i.length;) {
      const s = $Mh(t, i[r]);
      s && (Array.isArray(s) ? n.push(...s) : n.push(s));
    }
  }
  return n;
}
function n31(t, e) {
  const n = t.stack[t.stack.length - 1],
    i = t.schema.attributes,
    r = t.schema.required,
    s = i && Jit.call(i, n) ? i[n] : void 0,
    o = i && Jit.call(i, "*") ? i["*"] : void 0,
    a = e && typeof e == "object" ? e : {},
    l = {};
  let c;
  for (c in a) if (Jit.call(a, c)) {
    const u = a[c];
    let d = WMh(t, qMh(s, c), c, u);
    d == null && (d = WMh(t, qMh(o, c), c, u)), d != null && (l[c] = d);
  }
  if (r && Jit.call(r, n)) {
    const u = r[n];
    for (c in u) Jit.call(u, c) && !Jit.call(l, c) && (l[c] = u[c]);
  }
  return l;
}
function WMh(t, e, n, i) {
  return e ? Array.isArray(i) ? i31(t, e, n, i) : GMh(t, e, n, i) : void 0;
}
function i31(t, e, n, i) {
  let r = -1;
  const s = [];
  for (; ++r < i.length;) {
    const o = GMh(t, e, n, i[r]);
    (typeof o == "number" || typeof o == "string") && s.push(o);
  }
  return s;
}
function GMh(t, e, n, i) {
  if (!(typeof i != "boolean" && typeof i != "number" && typeof i != "string") && r31(t, n, i)) {
    if (typeof e == "object" && e.length > 1) {
      let r = !1,
        s = 0;
      for (; ++s < e.length;) {
        const o = e[s];
        if (o && typeof o == "object" && "flags" in o) {
          if (o.test(String(i))) {
            r = !0;
            break;
          }
        } else if (o === i) {
          r = !0;
          break;
        }
      }
      if (!r) return;
    }
    return t.schema.clobber && t.schema.clobberPrefix && t.schema.clobber.includes(n) ? t.schema.clobberPrefix + i : i;
  }
}
function r31(t, e, n) {
  const i = t.schema.protocols && Jit.call(t.schema.protocols, e) ? t.schema.protocols[e] : void 0;
  if (!i || i.length === 0) return !0;
  const r = String(n),
    s = r.indexOf(":"),
    o = r.indexOf("?"),
    a = r.indexOf("#"),
    l = r.indexOf("/");
  if (s < 0 || l > -1 && s > l || o > -1 && s > o || a > -1 && s > a) return !0;
  let c = -1;
  for (; ++c < i.length;) {
    const u = i[c];
    if (s === u.length && r.slice(0, u.length) === u) return !0;
  }
  return !1;
}
function hmi(t, e) {
  const n = NMh(e);
  e.data && (t.data = lkt(e.data)), n && (t.position = n);
}
function qMh(t, e) {
  let n,
    i = -1;
  if (t) for (; ++i < t.length;) {
    const r = t[i],
      s = typeof r == "string" ? r : r[0];
    if (s === e) return r;
    s === "data*" && (n = r);
  }
  if (e.length > 4 && e.slice(0, 4).toLowerCase() === "data") return n;
}
var Jit,
  s31 = L({
    "index.js"() {
      E(), i6r(), kpa(), umi(), Jit = {}.hasOwnProperty;
    }
  });
function T6r(t) {
  return function (e) {
    return XD1(e, t);
  };
}
var zMh = L({
  "index.js"() {
    E(), s31();
  }
});
function E6r(t, e) {
  const n = String(t);
  if (typeof e != "string") throw new TypeError("Expected character");
  let i = 0,
    r = n.indexOf(e);
  for (; r !== -1;) i++, r = n.indexOf(e, r + e.length);
  return i;
}
var VMh = L({
  "index.js"() {
    E();
  }
});
function I6r(t) {
  return t !== null && (t < 32 || t === 127);
}
function N_(t) {
  return t !== null && t < -2;
}
function q6(t) {
  return t !== null && (t < 0 || t === 32);
}
function Bx(t) {
  return t === -2 || t === -1 || t === 32;
}
function hkt(t) {
  return e;
  function e(n) {
    return n !== null && n > -1 && t.test(String.fromCharCode(n));
  }
}
var zoe,
  yne,
  KMh,
  x6r,
  YMh,
  XMh,
  pmi,
  pkt,
  mR = L({
    "index.js"() {
      E(), zoe = hkt(/[A-Za-z]/), yne = hkt(/[\dA-Za-z]/), KMh = hkt(/[#-'*+\--9=?A-Z^-~]/), x6r = hkt(/\d/), YMh = hkt(/[\dA-Fa-f]/), XMh = hkt(/[!-/:-@[-`{-~]/), pmi = hkt(/\p{P}|\p{S}/u), pkt = hkt(/\s/);
    }
  });
function o31(t) {
  if (typeof t != "string") throw new TypeError("Expected a string");
  return t.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
}
var a31 = L({
  "index.js"() {
    E();
  }
});
function l31(t, e, n) {
  const r = J1n((n || {}).ignore || []),
    s = c31(e);
  let o = -1;
  for (; ++o < s.length;) Gpi(t, "text", a);
  function a(c, u) {
    let d = -1,
      h;
    for (; ++d < u.length;) {
      const p = u[d],
        f = h ? h.children : void 0;
      if (r(p, f ? f.indexOf(p) : void 0, h)) return;
      h = p;
    }
    if (h) return l(c, u);
  }
  function l(c, u) {
    const d = u[u.length - 1],
      h = s[o][0],
      p = s[o][1];
    let f = 0;
    const _ = d.children.indexOf(c);
    let b = !1,
      y = [];
    h.lastIndex = 0;
    let S = h.exec(c.value);
    for (; S;) {
      const k = S.index,
        w = {
          index: S.index,
          input: S.input,
          stack: [...u, c]
        };
      let T = p(...S, w);
      if (typeof T == "string" && (T = T.length > 0 ? {
        type: "text",
        value: T
      } : void 0), T === !1 ? h.lastIndex = k + 1 : (f !== k && y.push({
        type: "text",
        value: c.value.slice(f, k)
      }), Array.isArray(T) ? y.push(...T) : T && y.push(T), f = k + S[0].length, b = !0), !h.global) break;
      S = h.exec(c.value);
    }
    return b ? (f < c.value.length && y.push({
      type: "text",
      value: c.value.slice(f)
    }), d.children.splice(_, 1, ...y)) : y = [c], _ + y.length;
  }
}
function c31(t) {
  const e = [];
  if (!Array.isArray(t)) throw new TypeError("Expected find and replace tuple or list of tuples");
  const n = !t[0] || Array.isArray(t[0]) ? t : [t];
  let i = -1;
  for (; ++i < n.length;) {
    const r = n[i];
    e.push([u31(r[0]), d31(r[1])]);
  }
  return e;
}
function u31(t) {
  return typeof t == "string" ? new RegExp(o31(t), "g") : t;
}
function d31(t) {
  return typeof t == "function" ? t : function () {
    return t;
  };
}
var h31 = L({
  "index.js"() {
    E(), a31(), XOr(), tSn();
  }
});
function p31() {
  return {
    transforms: [y31],
    enter: {
      literalAutolink: f31,
      literalAutolinkEmail: wpa,
      literalAutolinkHttp: wpa,
      literalAutolinkWww: wpa
    },
    exit: {
      literalAutolink: b31,
      literalAutolinkEmail: _31,
      literalAutolinkHttp: g31,
      literalAutolinkWww: v31
    }
  };
}
function m31() {
  return {
    unsafe: [{
      character: "@",
      before: "[+\\-.\\w]",
      after: "[\\-.\\w]",
      inConstruct: A6r,
      notInConstruct: R6r
    }, {
      character: ".",
      before: "[Ww]",
      after: "[\\-.\\w]",
      inConstruct: A6r,
      notInConstruct: R6r
    }, {
      character: ":",
      before: "[ps]",
      after: "\\/",
      inConstruct: A6r,
      notInConstruct: R6r
    }]
  };
}
function f31(t) {
  this.enter({
    type: "link",
    title: null,
    url: "",
    children: []
  }, t);
}
function wpa(t) {
  this.config.enter.autolinkProtocol.call(this, t);
}
function g31(t) {
  this.config.exit.autolinkProtocol.call(this, t);
}
function v31(t) {
  this.config.exit.data.call(this, t);
  const e = this.stack[this.stack.length - 1];
  e.type, e.url = "http://" + this.sliceSerialize(t);
}
function _31(t) {
  this.config.exit.autolinkEmail.call(this, t);
}
function b31(t) {
  this.exit(t);
}
function y31(t) {
  l31(t, [[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi, S31], [/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu, k31]], {
    ignore: ["link", "linkReference"]
  });
}
function S31(t, e, n, i, r) {
  let s = "";
  if (!QMh(r) || (/^w/i.test(e) && (n = e + n, e = "", s = "http://"), !w31(n))) return !1;
  const o = C31(n + i);
  if (!o[0]) return !1;
  const a = {
    type: "link",
    title: null,
    url: s + e + o[0],
    children: [{
      type: "text",
      value: e + o[0]
    }]
  };
  return o[1] ? [a, {
    type: "text",
    value: o[1]
  }] : a;
}
function k31(t, e, n, i) {
  return !QMh(i, !0) || /[-\d_]$/.test(n) ? !1 : {
    type: "link",
    title: null,
    url: "mailto:" + e + "@" + n,
    children: [{
      type: "text",
      value: e + "@" + n
    }]
  };
}
function w31(t) {
  const e = t.split(".");
  return !(e.length < 2 || e[e.length - 1] && (/_/.test(e[e.length - 1]) || !/[a-zA-Z\d]/.test(e[e.length - 1])) || e[e.length - 2] && (/_/.test(e[e.length - 2]) || !/[a-zA-Z\d]/.test(e[e.length - 2])));
}
function C31(t) {
  const e = /[!"&'),.:;<>?\]}]+$/.exec(t);
  if (!e) return [t, void 0];
  t = t.slice(0, e.index);
  let n = e[0],
    i = n.indexOf(")");
  const r = E6r(t, "(");
  let s = E6r(t, ")");
  for (; i !== -1 && r > s;) t += n.slice(0, i + 1), n = n.slice(i + 1), i = n.indexOf(")"), s++;
  return [t, n];
}
function QMh(t, e) {
  const n = t.input.charCodeAt(t.index - 1);
  return (t.index === 0 || pkt(n) || pmi(n)) && (!e || n !== 47);
}
var A6r,
  R6r,
  T31 = L({
    "index.js"() {
      E(), VMh(), wWe(), mR(), h31(), A6r = "phrasing", R6r = ["autolink", "link", "image", "label"];
    }
  });
function m5e(t) {
  return t.replace(/[\t\n\r ]+/g, " ").replace(/^ | $/g, "").toLowerCase().toUpperCase();
}
var mmi = L({
  "index.js"() {
    E();
  }
});
function E31() {
  this.buffer();
}
function I31(t) {
  this.enter({
    type: "footnoteReference",
    identifier: "",
    label: ""
  }, t);
}
function x31() {
  this.buffer();
}
function A31(t) {
  this.enter({
    type: "footnoteDefinition",
    identifier: "",
    label: "",
    children: []
  }, t);
}
function R31(t) {
  const e = this.resume(),
    n = this.stack[this.stack.length - 1];
  n.type, n.identifier = m5e(this.sliceSerialize(t)).toLowerCase(), n.label = e;
}
function P31(t) {
  this.exit(t);
}
function M31(t) {
  const e = this.resume(),
    n = this.stack[this.stack.length - 1];
  n.type, n.identifier = m5e(this.sliceSerialize(t)).toLowerCase(), n.label = e;
}
function D31(t) {
  this.exit(t);
}
function N31() {
  return "[";
}
function ZMh(t, e, n, i) {
  const r = n.createTracker(i);
  let s = r.move("[^");
  const o = n.enter("footnoteReference"),
    a = n.enter("reference");
  return s += r.move(n.safe(n.associationId(t), {
    after: "]",
    before: s
  })), a(), o(), s += r.move("]"), s;
}
function L31() {
  return {
    enter: {
      gfmFootnoteCallString: E31,
      gfmFootnoteCall: I31,
      gfmFootnoteDefinitionLabelString: x31,
      gfmFootnoteDefinition: A31
    },
    exit: {
      gfmFootnoteCallString: R31,
      gfmFootnoteCall: P31,
      gfmFootnoteDefinitionLabelString: M31,
      gfmFootnoteDefinition: D31
    }
  };
}
function O31(t) {
  let e = !1;
  return t && t.firstLineBlank && (e = !0), {
    handlers: {
      footnoteDefinition: n,
      footnoteReference: ZMh
    },
    unsafe: [{
      character: "[",
      inConstruct: ["label", "phrasing", "reference"]
    }]
  };
  function n(i, r, s, o) {
    const a = s.createTracker(o);
    let l = a.move("[^");
    const c = s.enter("footnoteDefinition"),
      u = s.enter("label");
    return l += a.move(s.safe(s.associationId(i), {
      before: l,
      after: "]"
    })), u(), l += a.move("]:"), i.children && i.children.length > 0 && (a.shift(4), l += a.move((e ? `
` : " ") + s.indentLines(s.containerFlow(i, a.current()), e ? JMh : F31))), c(), l;
  }
}
function F31(t, e, n) {
  return e === 0 ? t : JMh(t, e, n);
}
function JMh(t, e, n) {
  return (n ? "" : "    ") + t;
}
var B31 = L({
  "index.js"() {
    E(), wWe(), mmi(), ZMh.peek = N31;
  }
});
function U31() {
  return {
    canContainEols: ["delete"],
    enter: {
      strikethrough: $31
    },
    exit: {
      strikethrough: H31
    }
  };
}
function j31() {
  return {
    unsafe: [{
      character: "~",
      inConstruct: "phrasing",
      notInConstruct: tDh
    }],
    handlers: {
      delete: eDh
    }
  };
}
function $31(t) {
  this.enter({
    type: "delete",
    children: []
  }, t);
}
function H31(t) {
  this.exit(t);
}
function eDh(t, e, n, i) {
  const r = n.createTracker(i),
    s = n.enter("strikethrough");
  let o = r.move("~~");
  return o += n.containerPhrasing(t, {
    ...r.current(),
    before: o,
    after: "~"
  }), o += r.move("~~"), s(), o;
}
function W31() {
  return "~";
}
var tDh,
  G31 = L({
    "index.js"() {
      E(), tDh = ["autolink", "destinationLiteral", "destinationRaw", "reference", "titleQuote", "titleApostrophe"], eDh.peek = W31;
    }
  });
function q31(t, e = {}) {
  const n = (e.align || []).concat(),
    i = e.stringLength || V31,
    r = [],
    s = [],
    o = [],
    a = [];
  let l = 0,
    c = -1;
  for (; ++c < t.length;) {
    const f = [],
      g = [];
    let _ = -1;
    for (t[c].length > l && (l = t[c].length); ++_ < t[c].length;) {
      const b = z31(t[c][_]);
      if (e.alignDelimiters !== !1) {
        const y = i(b);
        g[_] = y, (a[_] === void 0 || y > a[_]) && (a[_] = y);
      }
      f.push(b);
    }
    s[c] = f, o[c] = g;
  }
  let u = -1;
  if (typeof n == "object" && "length" in n) for (; ++u < l;) r[u] = nDh(n[u]);else {
    const f = nDh(n);
    for (; ++u < l;) r[u] = f;
  }
  u = -1;
  const d = [],
    h = [];
  for (; ++u < l;) {
    const f = r[u];
    let g = "",
      _ = "";
    f === 99 ? (g = ":", _ = ":") : f === 108 ? g = ":" : f === 114 && (_ = ":");
    let b = e.alignDelimiters === !1 ? 1 : Math.max(1, a[u] - g.length - _.length);
    const y = g + "-".repeat(b) + _;
    e.alignDelimiters !== !1 && (b = g.length + b + _.length, b > a[u] && (a[u] = b), h[u] = b), d[u] = y;
  }
  s.splice(1, 0, d), o.splice(1, 0, h), c = -1;
  const p = [];
  for (; ++c < s.length;) {
    const f = s[c],
      g = o[c];
    u = -1;
    const _ = [];
    for (; ++u < l;) {
      const b = f[u] || "";
      let y = "",
        S = "";
      if (e.alignDelimiters !== !1) {
        const k = a[u] - (g[u] || 0),
          w = r[u];
        w === 114 ? y = " ".repeat(k) : w === 99 ? k % 2 ? (y = " ".repeat(k / 2 + .5), S = " ".repeat(k / 2 - .5)) : (y = " ".repeat(k / 2), S = y) : S = " ".repeat(k);
      }
      e.delimiterStart !== !1 && !u && _.push("|"), e.padding !== !1 && !(e.alignDelimiters === !1 && b === "") && (e.delimiterStart !== !1 || u) && _.push(" "), e.alignDelimiters !== !1 && _.push(y), _.push(b), e.alignDelimiters !== !1 && _.push(S), e.padding !== !1 && _.push(" "), (e.delimiterEnd !== !1 || u !== l - 1) && _.push("|");
    }
    p.push(e.delimiterEnd === !1 ? _.join("").replace(/ +$/, "") : _.join(""));
  }
  return p.join(`
`);
}
function z31(t) {
  return t == null ? "" : String(t);
}
function V31(t) {
  return t.length;
}
function nDh(t) {
  const e = typeof t == "string" ? t.codePointAt(0) : 0;
  return e === 67 || e === 99 ? 99 : e === 76 || e === 108 ? 108 : e === 82 || e === 114 ? 114 : 0;
}
var K31 = L({
  "index.js"() {
    E();
  }
});
function Y31(t, e, n, i) {
  const r = n.enter("blockquote"),
    s = n.createTracker(i);
  s.move("> "), s.shift(2);
  const o = n.indentLines(n.containerFlow(t, s.current()), X31);
  return r(), o;
}
function X31(t, e, n) {
  return ">" + (n ? "" : " ") + t;
}
var Q31 = L({
  "blockquote.js"() {
    E();
  }
});
function Z31(t, e) {
  return iDh(t, e.inConstruct, !0) && !iDh(t, e.notInConstruct, !1);
}
function iDh(t, e, n) {
  if (typeof e == "string" && (e = [e]), !e || e.length === 0) return n;
  let i = -1;
  for (; ++i < e.length;) if (t.includes(e[i])) return !0;
  return !1;
}
var J31 = L({
  "pattern-in-scope.js"() {
    E();
  }
});
function rDh(t, e, n, i) {
  let r = -1;
  for (; ++r < n.unsafe.length;) if (n.unsafe[r].character === `
` && Z31(n.stack, n.unsafe[r])) return /[ \t]/.test(i.before) ? "" : " ";
  return `\\
`;
}
var eN1 = L({
  "break.js"() {
    E(), J31();
  }
});
function sDh(t, e) {
  const n = String(t);
  let i = n.indexOf(e),
    r = i,
    s = 0,
    o = 0;
  if (typeof e != "string") throw new TypeError("Expected substring");
  for (; i !== -1;) i === r ? ++s > o && (o = s) : s = 1, r = i + e.length, i = n.indexOf(e, r);
  return o;
}
var oDh = L({
  "index.js"() {
    E();
  }
});
function tN1(t, e) {
  return !!(e.options.fences === !1 && t.value && !t.lang && /[^ \r\n]/.test(t.value) && !/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(t.value));
}
var nN1 = L({
  "format-code-as-indented.js"() {
    E();
  }
});
function iN1(t) {
  const e = t.options.fence || "`";
  if (e !== "`" && e !== "~") throw new Error("Cannot serialize code with `" + e + "` for `options.fence`, expected `` ` `` or `~`");
  return e;
}
var rN1 = L({
  "check-fence.js"() {
    E();
  }
});
function sN1(t, e, n, i) {
  const r = iN1(n),
    s = t.value || "",
    o = r === "`" ? "GraveAccent" : "Tilde";
  if (tN1(t, n)) {
    const d = n.enter("codeIndented"),
      h = n.indentLines(s, oN1);
    return d(), h;
  }
  const a = n.createTracker(i),
    l = r.repeat(Math.max(sDh(s, r) + 1, 3)),
    c = n.enter("codeFenced");
  let u = a.move(l);
  if (t.lang) {
    const d = n.enter(`codeFencedLang${o}`);
    u += a.move(n.safe(t.lang, {
      before: u,
      after: " ",
      encode: ["`"],
      ...a.current()
    })), d();
  }
  if (t.lang && t.meta) {
    const d = n.enter(`codeFencedMeta${o}`);
    u += a.move(" "), u += a.move(n.safe(t.meta, {
      before: u,
      after: `
`,
      encode: ["`"],
      ...a.current()
    })), d();
  }
  return u += a.move(`
`), s && (u += a.move(s + `
`)), u += a.move(l), c(), u;
}
function oN1(t, e, n) {
  return (n ? "" : "    ") + t;
}
var aN1 = L({
  "code.js"() {
    E(), oDh(), nN1(), rN1();
  }
});
function Cpa(t) {
  const e = t.options.quote || '"';
  if (e !== '"' && e !== "'") throw new Error("Cannot serialize title with `" + e + "` for `options.quote`, expected `\"`, or `'`");
  return e;
}
var Tpa = L({
  "check-quote.js"() {
    E();
  }
});
function lN1(t, e, n, i) {
  const r = Cpa(n),
    s = r === '"' ? "Quote" : "Apostrophe",
    o = n.enter("definition");
  let a = n.enter("label");
  const l = n.createTracker(i);
  let c = l.move("[");
  return c += l.move(n.safe(n.associationId(t), {
    before: c,
    after: "]",
    ...l.current()
  })), c += l.move("]: "), a(), !t.url || /[\0- \u007F]/.test(t.url) ? (a = n.enter("destinationLiteral"), c += l.move("<"), c += l.move(n.safe(t.url, {
    before: c,
    after: ">",
    ...l.current()
  })), c += l.move(">")) : (a = n.enter("destinationRaw"), c += l.move(n.safe(t.url, {
    before: c,
    after: t.title ? " " : `
`,
    ...l.current()
  }))), a(), t.title && (a = n.enter(`title${s}`), c += l.move(" " + r), c += l.move(n.safe(t.title, {
    before: c,
    after: r,
    ...l.current()
  })), c += l.move(r), a()), o(), c;
}
var cN1 = L({
  "definition.js"() {
    E(), Tpa();
  }
});
function uN1(t) {
  const e = t.options.emphasis || "*";
  if (e !== "*" && e !== "_") throw new Error("Cannot serialize emphasis with `" + e + "` for `options.emphasis`, expected `*`, or `_`");
  return e;
}
var dN1 = L({
  "check-emphasis.js"() {
    E();
  }
});
function fmi(t) {
  return "&#x" + t.toString(16).toUpperCase() + ";";
}
var Epa = L({
  "encode-character-reference.js"() {
    E();
  }
});
function pSn(t) {
  if (t === null || q6(t) || pkt(t)) return 1;
  if (pmi(t)) return 2;
}
var Ipa = L({
  "index.js"() {
    E(), mR();
  }
});
function P6r(t, e, n) {
  const i = pSn(t),
    r = pSn(e);
  return i === void 0 ? r === void 0 ? n === "_" ? {
    inside: !0,
    outside: !0
  } : {
    inside: !1,
    outside: !1
  } : r === 1 ? {
    inside: !0,
    outside: !0
  } : {
    inside: !1,
    outside: !0
  } : i === 1 ? r === void 0 ? {
    inside: !1,
    outside: !1
  } : r === 1 ? {
    inside: !0,
    outside: !0
  } : {
    inside: !1,
    outside: !1
  } : r === void 0 ? {
    inside: !1,
    outside: !1
  } : r === 1 ? {
    inside: !0,
    outside: !1
  } : {
    inside: !1,
    outside: !1
  };
}
var aDh = L({
  "encode-info.js"() {
    E(), Ipa();
  }
});
function lDh(t, e, n, i) {
  const r = uN1(n),
    s = n.enter("emphasis"),
    o = n.createTracker(i),
    a = o.move(r);
  let l = o.move(n.containerPhrasing(t, {
    after: r,
    before: a,
    ...o.current()
  }));
  const c = l.charCodeAt(0),
    u = P6r(i.before.charCodeAt(i.before.length - 1), c, r);
  u.inside && (l = fmi(c) + l.slice(1));
  const d = l.charCodeAt(l.length - 1),
    h = P6r(i.after.charCodeAt(0), d, r);
  h.inside && (l = l.slice(0, -1) + fmi(d));
  const p = o.move(r);
  return s(), n.attentionEncodeSurroundingInfo = {
    after: h.outside,
    before: u.outside
  }, a + l + p;
}
function hN1(t, e, n) {
  return n.options.emphasis || "*";
}
var pN1 = L({
  "emphasis.js"() {
    E(), dN1(), Epa(), aDh(), lDh.peek = hN1;
  }
});
function xpa(t, e) {
  const n = e || dDh,
    i = typeof n.includeImageAlt == "boolean" ? n.includeImageAlt : !0,
    r = typeof n.includeHtml == "boolean" ? n.includeHtml : !0;
  return cDh(t, i, r);
}
function cDh(t, e, n) {
  if (mN1(t)) {
    if ("value" in t) return t.type === "html" && !n ? "" : t.value;
    if (e && "alt" in t && t.alt) return t.alt;
    if ("children" in t) return uDh(t.children, e, n);
  }
  return Array.isArray(t) ? uDh(t, e, n) : "";
}
function uDh(t, e, n) {
  const i = [];
  let r = -1;
  for (; ++r < t.length;) i[r] = cDh(t[r], e, n);
  return i.join("");
}
function mN1(t) {
  return !!(t && typeof t == "object");
}
var dDh,
  Apa = L({
    "index.js"() {
      E(), dDh = {};
    }
  });
function fN1(t, e) {
  let n = !1;
  return c5e(t, function (i) {
    if ("value" in i && /\r?\n|\r/.test(i.value) || i.type === "break") return n = !0, QOr;
  }), !!((!t.depth || t.depth < 3) && xpa(t) && (e.options.setext || n));
}
var gN1 = L({
  "format-heading-as-setext.js"() {
    E(), qpi(), tSn(), Apa();
  }
});
function vN1(t, e, n, i) {
  const r = Math.max(Math.min(6, t.depth || 1), 1),
    s = n.createTracker(i);
  if (fN1(t, n)) {
    const u = n.enter("headingSetext"),
      d = n.enter("phrasing"),
      h = n.containerPhrasing(t, {
        ...s.current(),
        before: `
`,
        after: `
`
      });
    return d(), u(), h + `
` + (r === 1 ? "=" : "-").repeat(h.length - (Math.max(h.lastIndexOf("\r"), h.lastIndexOf(`
`)) + 1));
  }
  const o = "#".repeat(r),
    a = n.enter("headingAtx"),
    l = n.enter("phrasing");
  s.move(o + " ");
  let c = n.containerPhrasing(t, {
    before: "# ",
    after: `
`,
    ...s.current()
  });
  return /^[\t ]/.test(c) && (c = fmi(c.charCodeAt(0)) + c.slice(1)), c = c ? o + " " + c : o, n.options.closeAtx && (c += " " + o), l(), a(), c;
}
var _N1 = L({
  "heading.js"() {
    E(), Epa(), gN1();
  }
});
function hDh(t) {
  return t.value || "";
}
function bN1() {
  return "<";
}
var yN1 = L({
  "html.js"() {
    E(), hDh.peek = bN1;
  }
});
function pDh(t, e, n, i) {
  const r = Cpa(n),
    s = r === '"' ? "Quote" : "Apostrophe",
    o = n.enter("image");
  let a = n.enter("label");
  const l = n.createTracker(i);
  let c = l.move("![");
  return c += l.move(n.safe(t.alt, {
    before: c,
    after: "]",
    ...l.current()
  })), c += l.move("]("), a(), !t.url && t.title || /[\0- \u007F]/.test(t.url) ? (a = n.enter("destinationLiteral"), c += l.move("<"), c += l.move(n.safe(t.url, {
    before: c,
    after: ">",
    ...l.current()
  })), c += l.move(">")) : (a = n.enter("destinationRaw"), c += l.move(n.safe(t.url, {
    before: c,
    after: t.title ? " " : ")",
    ...l.current()
  }))), a(), t.title && (a = n.enter(`title${s}`), c += l.move(" " + r), c += l.move(n.safe(t.title, {
    before: c,
    after: r,
    ...l.current()
  })), c += l.move(r), a()), c += l.move(")"), o(), c;
}
function SN1() {
  return "!";
}
var kN1 = L({
  "image.js"() {
    E(), Tpa(), pDh.peek = SN1;
  }
});
function mDh(t, e, n, i) {
  const r = t.referenceType,
    s = n.enter("imageReference");
  let o = n.enter("label");
  const a = n.createTracker(i);
  let l = a.move("![");
  const c = n.safe(t.alt, {
    before: l,
    after: "]",
    ...a.current()
  });
  l += a.move(c + "]["), o();
  const u = n.stack;
  n.stack = [], o = n.enter("reference");
  const d = n.safe(n.associationId(t), {
    before: l,
    after: "]",
    ...a.current()
  });
  return o(), n.stack = u, s(), r === "full" || !c || c !== d ? l += a.move(d + "]") : r === "shortcut" ? l = l.slice(0, -1) : l += a.move("]"), l;
}
function wN1() {
  return "!";
}
var CN1 = L({
  "image-reference.js"() {
    E(), mDh.peek = wN1;
  }
});
function fDh(t, e, n) {
  let i = t.value || "",
    r = "`",
    s = -1;
  for (; new RegExp("(^|[^`])" + r + "([^`]|$)").test(i);) r += "`";
  for (/[^ \r\n]/.test(i) && (/^[ \r\n]/.test(i) && /[ \r\n]$/.test(i) || /^`|`$/.test(i)) && (i = " " + i + " "); ++s < n.unsafe.length;) {
    const o = n.unsafe[s],
      a = n.compilePattern(o);
    let l;
    if (o.atBreak) for (; l = a.exec(i);) {
      let c = l.index;
      i.charCodeAt(c) === 10 && i.charCodeAt(c - 1) === 13 && c--, i = i.slice(0, c) + " " + i.slice(l.index + 1);
    }
  }
  return r + i + r;
}
function TN1() {
  return "`";
}
var EN1 = L({
  "inline-code.js"() {
    E(), fDh.peek = TN1;
  }
});
function gDh(t, e) {
  const n = xpa(t);
  return !!(!e.options.resourceLink && t.url && !t.title && t.children && t.children.length === 1 && t.children[0].type === "text" && (n === t.url || "mailto:" + n === t.url) && /^[a-z][a-z+.-]+:/i.test(t.url) && !/[\0- <>\u007F]/.test(t.url));
}
var IN1 = L({
  "format-link-as-autolink.js"() {
    E(), Apa();
  }
});
function vDh(t, e, n, i) {
  const r = Cpa(n),
    s = r === '"' ? "Quote" : "Apostrophe",
    o = n.createTracker(i);
  let a, l;
  if (gDh(t, n)) {
    const u = n.stack;
    n.stack = [], a = n.enter("autolink");
    let d = o.move("<");
    return d += o.move(n.containerPhrasing(t, {
      before: d,
      after: ">",
      ...o.current()
    })), d += o.move(">"), a(), n.stack = u, d;
  }
  a = n.enter("link"), l = n.enter("label");
  let c = o.move("[");
  return c += o.move(n.containerPhrasing(t, {
    before: c,
    after: "](",
    ...o.current()
  })), c += o.move("]("), l(), !t.url && t.title || /[\0- \u007F]/.test(t.url) ? (l = n.enter("destinationLiteral"), c += o.move("<"), c += o.move(n.safe(t.url, {
    before: c,
    after: ">",
    ...o.current()
  })), c += o.move(">")) : (l = n.enter("destinationRaw"), c += o.move(n.safe(t.url, {
    before: c,
    after: t.title ? " " : ")",
    ...o.current()
  }))), l(), t.title && (l = n.enter(`title${s}`), c += o.move(" " + r), c += o.move(n.safe(t.title, {
    before: c,
    after: r,
    ...o.current()
  })), c += o.move(r), l()), c += o.move(")"), a(), c;
}
function xN1(t, e, n) {
  return gDh(t, n) ? "<" : "[";
}
var AN1 = L({
  "link.js"() {
    E(), Tpa(), IN1(), vDh.peek = xN1;
  }
});