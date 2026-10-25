function Wvf(e, t) {
  if (t.parser.tokenizer.preprocessor.html = "", t.parser.tokenizer.preprocessor.pos = -1, t.parser.tokenizer.preprocessor.lastGapPos = -2, t.parser.tokenizer.preprocessor.gapStack = [], t.parser.tokenizer.preprocessor.skipNextNewLine = !1, t.parser.tokenizer.preprocessor.lastChunkWritten = !1, t.parser.tokenizer.preprocessor.endOfChunkHit = !1, t.parser.tokenizer.preprocessor.isEol = !1, pAl(t, q0e(e)), t.parser.tokenizer.write(t.options.tagfilter ? e.value.replace(mAl, "&lt;$1$2") : e.value, !1), t.parser.tokenizer._runParsingLoop(), t.parser.tokenizer.state === 72 || t.parser.tokenizer.state === 78) {
    t.parser.tokenizer.preprocessor.lastChunkWritten = !0;
    const n = t.parser.tokenizer._consume();
    t.parser.tokenizer._callState(n);
  }
}
function Gvf(e, t) {
  const n = e;
  if (t.options.passThrough && t.options.passThrough.includes(n.type)) Hvf(n, t);else {
    let i = "";
    throw gAl.has(n.type) && (i = ". It looks like you are using MDX nodes with `hast-util-raw` (or `rehype-raw`). If you use this because you are using remark or rehype plugins that inject `'html'` nodes, then please raise an issue with that plugin, as its a bad and slow idea. If you use this because you are using markdown syntax, then you have to configure this utility (or plugin) to pass through these nodes (see `passThrough` in docs), but you can also migrate to use the MDX syntax"), new Error("Cannot compile `" + n.type + "` node" + i);
  }
}
function nUt(e, t) {
  pAl(e, t);
  const n = e.parser.tokenizer.currentCharacterToken;
  n && n.location && (n.location.endLine = e.parser.tokenizer.preprocessor.line, n.location.endCol = e.parser.tokenizer.preprocessor.col + 1, n.location.endOffset = e.parser.tokenizer.preprocessor.offset + 1, e.parser.currentToken = n, e.parser._processToken(e.parser.currentToken)), e.parser.tokenizer.paused = !1, e.parser.tokenizer.inLoop = !1, e.parser.tokenizer.active = !1, e.parser.tokenizer.returnState = j5.DATA, e.parser.tokenizer.charRefCode = -1, e.parser.tokenizer.consumedAfterSnapshot = -1, e.parser.tokenizer.currentLocation = null, e.parser.tokenizer.currentCharacterToken = null, e.parser.tokenizer.currentToken = null, e.parser.tokenizer.currentAttr = {
    name: "",
    value: ""
  };
}
function pAl(e, t) {
  if (t && t.offset !== void 0) {
    const n = {
      startLine: t.line,
      startCol: t.column,
      startOffset: t.offset,
      endLine: -1,
      endCol: -1,
      endOffset: -1
    };
    e.parser.tokenizer.preprocessor.lineStartPos = -t.column + 1, e.parser.tokenizer.preprocessor.droppedBufferSize = t.offset, e.parser.tokenizer.preprocessor.line = t.line, e.parser.tokenizer.currentLocation = n;
  }
}
function jvf(e, t) {
  const n = e.tagName.toLowerCase();
  if (t.parser.tokenizer.state === j5.PLAINTEXT) return;
  nUt(t, q0e(e));
  const i = t.parser.openElements.current;
  let r = "namespaceURI" in i ? i.namespaceURI : j0e.html;
  r === j0e.html && n === "svg" && (r = j0e.svg);
  const s = ygf({
      ...e,
      children: []
    }, {
      space: r === j0e.svg ? "svg" : "html"
    }),
    o = {
      type: L0.START_TAG,
      tagName: n,
      tagID: eUt(n),
      selfClosing: !1,
      ackSelfClosing: !1,
      attrs: "attrs" in s ? s.attrs : [],
      location: TTn(e)
    };
  t.parser.currentToken = o, t.parser._processToken(t.parser.currentToken), t.parser.tokenizer.lastStartTagName = n;
}
function Vvf(e, t) {
  const n = e.tagName.toLowerCase();
  if (!t.parser.tokenizer.inForeignNode && f0s.includes(n) || t.parser.tokenizer.state === j5.PLAINTEXT) return;
  nUt(t, wTn(e));
  const i = {
    type: L0.END_TAG,
    tagName: n,
    tagID: eUt(n),
    selfClosing: !1,
    ackSelfClosing: !1,
    attrs: [],
    location: TTn(e)
  };
  t.parser.currentToken = i, t.parser._processToken(t.parser.currentToken), n === t.parser.tokenizer.lastStartTagName && (t.parser.tokenizer.state === j5.RCDATA || t.parser.tokenizer.state === j5.RAWTEXT || t.parser.tokenizer.state === j5.SCRIPT_DATA) && (t.parser.tokenizer.state = j5.DATA);
}
function qvf(e) {
  const t = e.type === "root" ? e.children[0] : e;
  return !!(t && (t.type === "doctype" || t.type === "element" && t.tagName.toLowerCase() === "html"));
}
function TTn(e) {
  const t = q0e(e) || {
      line: void 0,
      column: void 0,
      offset: void 0
    },
    n = wTn(e) || {
      line: void 0,
      column: void 0,
      offset: void 0
    };
  return {
    startLine: t.line,
    startCol: t.column,
    startOffset: t.offset,
    endLine: n.line,
    endCol: n.column,
    endOffset: n.offset
  };
}
function zvf(e) {
  return "children" in e ? VZe({
    ...e,
    children: []
  }) : VZe(e);
}
var mAl,
  gAl,
  W0s,
  Kvf = W({
    "index.js"() {
      I(), SDi(), QIl(), Ovf(), ADi(), p0s(), aAl(), CTn(), bgf(), sTn(), DDi(), y0s(), xgf(), f4e(), mAl = /<(\/?)(iframe|noembed|noframes|plaintext|script|style|textarea|title|xmp)(?=[\t\n\f\r />])/gi, gAl = new Set(["mdxFlowExpression", "mdxJsxFlowElement", "mdxJsxTextElement", "mdxTextExpression", "mdxjsEsm"]), W0s = {
        sourceCodeLocationInfo: !0,
        scriptingEnabled: !1
      };
    }
  });
function G0s(e) {
  return function (t, n) {
    return uAl(t, {
      ...e,
      file: n
    });
  };
}
var Yvf = W({
    "index.js"() {
      I(), Kvf();
    }
  }),
  KZe,
  f_e,
  j0s = W({
    "schema.js"() {
      I(), KZe = ["ariaDescribedBy", "ariaLabel", "ariaLabelledBy"], f_e = {
        ancestors: {
          tbody: ["table"],
          td: ["table"],
          th: ["table"],
          thead: ["table"],
          tfoot: ["table"],
          tr: ["table"]
        },
        attributes: {
          a: [...KZe, "dataFootnoteBackref", "dataFootnoteRef", ["className", "data-footnote-backref"], "href"],
          blockquote: ["cite"],
          code: [["className", /^language-./]],
          del: ["cite"],
          div: ["itemScope", "itemType"],
          dl: [...KZe],
          h2: [["className", "sr-only"]],
          img: [...KZe, "longDesc", "src"],
          input: [["disabled", !0], ["type", "checkbox"]],
          ins: ["cite"],
          li: [["className", "task-list-item"]],
          ol: [...KZe, ["className", "contains-task-list"]],
          q: ["cite"],
          section: ["dataFootnotes", ["className", "footnotes"]],
          source: ["srcSet"],
          summary: [...KZe],
          table: [...KZe],
          ul: [...KZe, ["className", "contains-task-list"]],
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
function Xvf(e, t) {
  let n = {
    type: "root",
    children: []
  };
  const i = {
      schema: t ? {
        ...f_e,
        ...t
      } : f_e,
      stack: []
    },
    r = fAl(i, e);
  return r && (Array.isArray(r) ? r.length === 1 ? n = r[0] : n.children = r : n = r), n;
}
function fAl(e, t) {
  if (t && typeof t == "object") {
    const n = t;
    switch (typeof n.type == "string" ? n.type : "") {
      case "comment":
        return Zvf(e, n);
      case "doctype":
        return Qvf(e, n);
      case "element":
        return Jvf(e, n);
      case "root":
        return e_f(e, n);
      case "text":
        return t_f(e, n);
      default:
    }
  }
}
function Zvf(e, t) {
  if (e.schema.allowComments) {
    const n = typeof t.value == "string" ? t.value : "",
      i = n.indexOf("-->"),
      s = {
        type: "comment",
        value: i < 0 ? n : n.slice(0, i)
      };
    return ETn(s, t), s;
  }
}
function Qvf(e, t) {
  if (e.schema.allowDoctypes) {
    const n = {
      type: "doctype"
    };
    return ETn(n, t), n;
  }
}
function Jvf(e, t) {
  const n = typeof t.tagName == "string" ? t.tagName : "";
  e.stack.push(n);
  const i = vAl(e, t.children),
    r = n_f(e, t.properties);
  e.stack.pop();
  let s = !1;
  if (n && n !== "*" && (!e.schema.tagNames || e.schema.tagNames.includes(n)) && (s = !0, e.schema.ancestors && _4e.call(e.schema.ancestors, n))) {
    const a = e.schema.ancestors[n];
    let c = -1;
    for (s = !1; ++c < a.length;) e.stack.includes(a[c]) && (s = !0);
  }
  if (!s) return e.schema.strip && !e.schema.strip.includes(n) ? i : void 0;
  const o = {
    type: "element",
    tagName: n,
    properties: r,
    children: i
  };
  return ETn(o, t), o;
}
function e_f(e, t) {
  const i = {
    type: "root",
    children: vAl(e, t.children)
  };
  return ETn(i, t), i;
}
function t_f(e, t) {
  const i = {
    type: "text",
    value: typeof t.value == "string" ? t.value : ""
  };
  return ETn(i, t), i;
}
function vAl(e, t) {
  const n = [];
  if (Array.isArray(t)) {
    const i = t;
    let r = -1;
    for (; ++r < i.length;) {
      const s = fAl(e, i[r]);
      s && (Array.isArray(s) ? n.push(...s) : n.push(s));
    }
  }
  return n;
}
function n_f(e, t) {
  const n = e.stack[e.stack.length - 1],
    i = e.schema.attributes,
    r = e.schema.required,
    s = i && _4e.call(i, n) ? i[n] : void 0,
    o = i && _4e.call(i, "*") ? i["*"] : void 0,
    a = t && typeof t == "object" ? t : {},
    c = {};
  let l;
  for (l in a) if (_4e.call(a, l)) {
    const u = a[l];
    let h = _Al(e, yAl(s, l), l, u);
    h == null && (h = _Al(e, yAl(o, l), l, u)), h != null && (c[l] = h);
  }
  if (r && _4e.call(r, n)) {
    const u = r[n];
    for (l in u) _4e.call(u, l) && !_4e.call(c, l) && (c[l] = u[l]);
  }
  return c;
}
function _Al(e, t, n, i) {
  return t ? Array.isArray(i) ? i_f(e, t, n, i) : bAl(e, t, n, i) : void 0;
}
function i_f(e, t, n, i) {
  let r = -1;
  const s = [];
  for (; ++r < i.length;) {
    const o = bAl(e, t, n, i[r]);
    (typeof o == "number" || typeof o == "string") && s.push(o);
  }
  return s;
}
function bAl(e, t, n, i) {
  if (!(typeof i != "boolean" && typeof i != "number" && typeof i != "string") && r_f(e, n, i)) {
    if (typeof t == "object" && t.length > 1) {
      let r = !1,
        s = 0;
      for (; ++s < t.length;) {
        const o = t[s];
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
    return e.schema.clobber && e.schema.clobberPrefix && e.schema.clobber.includes(n) ? e.schema.clobberPrefix + i : i;
  }
}
function r_f(e, t, n) {
  const i = e.schema.protocols && _4e.call(e.schema.protocols, t) ? e.schema.protocols[t] : void 0;
  if (!i || i.length === 0) return !0;
  const r = String(n),
    s = r.indexOf(":"),
    o = r.indexOf("?"),
    a = r.indexOf("#"),
    c = r.indexOf("/");
  if (s < 0 || c > -1 && s > c || o > -1 && s > o || a > -1 && s > a) return !0;
  let l = -1;
  for (; ++l < i.length;) {
    const u = i[l];
    if (s === u.length && r.slice(0, u.length) === u) return !0;
  }
  return !1;
}
function ETn(e, t) {
  const n = lAl(t);
  t.data && (e.data = VZe(t.data)), n && (e.position = n);
}
function yAl(e, t) {
  let n,
    i = -1;
  if (e) for (; ++i < e.length;) {
    const r = e[i],
      s = typeof r == "string" ? r : r[0];
    if (s === t) return r;
    s === "data*" && (n = r);
  }
  if (t.length > 4 && t.slice(0, 4).toLowerCase() === "data") return n;
}
var _4e,
  s_f = W({
    "index.js"() {
      I(), SDi(), j0s(), CTn(), _4e = {}.hasOwnProperty;
    }
  });
function GDi(e) {
  return function (t) {
    return Xvf(t, e);
  };
}
var SAl = W({
  "index.js"() {
    I(), s_f();
  }
});
function jDi(e, t) {
  const n = String(e);
  if (typeof t != "string") throw new TypeError("Expected character");
  let i = 0,
    r = n.indexOf(t);
  for (; r !== -1;) i++, r = n.indexOf(t, r + t.length);
  return i;
}
var kAl = W({
  "index.js"() {
    I();
  }
});
function VDi(e) {
  return e !== null && (e < 32 || e === 127);
}
function af(e) {
  return e !== null && e < -2;
}
function rL(e) {
  return e !== null && (e < 0 || e === 32);
}
function b1(e) {
  return e === -2 || e === -1 || e === 32;
}
function YZe(e) {
  return t;
  function t(n) {
    return n !== null && n > -1 && e.test(String.fromCharCode(n));
  }
}
var hX,
  oq,
  wAl,
  qDi,
  CAl,
  TAl,
  ITn,
  XZe,
  tE = W({
    "index.js"() {
      I(), hX = YZe(/[A-Za-z]/), oq = YZe(/[\dA-Za-z]/), wAl = YZe(/[#-'*+\--9=?A-Z^-~]/), qDi = YZe(/\d/), CAl = YZe(/[\dA-Fa-f]/), TAl = YZe(/[!-/:-@[-`{-~]/), ITn = YZe(/\p{P}|\p{S}/u), XZe = YZe(/\s/);
    }
  });
function o_f(e) {
  if (typeof e != "string") throw new TypeError("Expected a string");
  return e.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
}
var a_f = W({
  "index.js"() {
    I();
  }
});
function c_f(e, t, n) {
  const r = G4t((n || {}).ignore || []),
    s = l_f(t);
  let o = -1;
  for (; ++o < s.length;) rTn(e, "text", a);
  function a(l, u) {
    let h = -1,
      p;
    for (; ++h < u.length;) {
      const g = u[h],
        f = p ? p.children : void 0;
      if (r(g, f ? f.indexOf(g) : void 0, p)) return;
      p = g;
    }
    if (p) return c(l, u);
  }
  function c(l, u) {
    const h = u[u.length - 1],
      p = s[o][0],
      g = s[o][1];
    let f = 0;
    const b = h.children.indexOf(l);
    let y = !1,
      w = [];
    p.lastIndex = 0;
    let E = p.exec(l.value);
    for (; E;) {
      const x = E.index,
        A = {
          index: E.index,
          input: E.input,
          stack: [...u, l]
        };
      let M = g(...E, A);
      if (typeof M == "string" && (M = M.length > 0 ? {
        type: "text",
        value: M
      } : void 0), M === !1 ? p.lastIndex = x + 1 : (f !== x && w.push({
        type: "text",
        value: l.value.slice(f, x)
      }), Array.isArray(M) ? w.push(...M) : M && w.push(M), f = x + E[0].length, y = !0), !p.global) break;
      E = p.exec(l.value);
    }
    return y ? (f < l.value.length && w.push({
      type: "text",
      value: l.value.slice(f)
    }), h.children.splice(b, 1, ...w)) : w = [l], b + w.length;
  }
}
function l_f(e) {
  const t = [];
  if (!Array.isArray(e)) throw new TypeError("Expected find and replace tuple or list of tuples");
  const n = !e[0] || Array.isArray(e[0]) ? e : [e];
  let i = -1;
  for (; ++i < n.length;) {
    const r = n[i];
    t.push([u_f(r[0]), d_f(r[1])]);
  }
  return t;
}
function u_f(e) {
  return typeof e == "string" ? new RegExp(o_f(e), "g") : e;
}
function d_f(e) {
  return typeof e == "function" ? e : function () {
    return e;
  };
}
var h_f = W({
  "index.js"() {
    I(), a_f(), mDi(), V4t();
  }
});
function p_f() {
  return {
    transforms: [y_f],
    enter: {
      literalAutolink: g_f,
      literalAutolinkEmail: V0s,
      literalAutolinkHttp: V0s,
      literalAutolinkWww: V0s
    },
    exit: {
      literalAutolink: b_f,
      literalAutolinkEmail: __f,
      literalAutolinkHttp: f_f,
      literalAutolinkWww: v_f
    }
  };
}
function m_f() {
  return {
    unsafe: [{
      character: "@",
      before: "[+\\-.\\w]",
      after: "[\\-.\\w]",
      inConstruct: zDi,
      notInConstruct: KDi
    }, {
      character: ".",
      before: "[Ww]",
      after: "[\\-.\\w]",
      inConstruct: zDi,
      notInConstruct: KDi
    }, {
      character: ":",
      before: "[ps]",
      after: "\\/",
      inConstruct: zDi,
      notInConstruct: KDi
    }]
  };
}
function g_f(e) {
  this.enter({
    type: "link",
    title: null,
    url: "",
    children: []
  }, e);
}
function V0s(e) {
  this.config.enter.autolinkProtocol.call(this, e);
}
function f_f(e) {
  this.config.exit.autolinkProtocol.call(this, e);
}
function v_f(e) {
  this.config.exit.data.call(this, e);
  const t = this.stack[this.stack.length - 1];
  t.type, t.url = "http://" + this.sliceSerialize(e);
}
function __f(e) {
  this.config.exit.autolinkEmail.call(this, e);
}
function b_f(e) {
  this.exit(e);
}
function y_f(e) {
  c_f(e, [[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi, S_f], [/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu, k_f]], {
    ignore: ["link", "linkReference"]
  });
}
function S_f(e, t, n, i, r) {
  let s = "";
  if (!EAl(r) || (/^w/i.test(t) && (n = t + n, t = "", s = "http://"), !w_f(n))) return !1;
  const o = C_f(n + i);
  if (!o[0]) return !1;
  const a = {
    type: "link",
    title: null,
    url: s + t + o[0],
    children: [{
      type: "text",
      value: t + o[0]
    }]
  };
  return o[1] ? [a, {
    type: "text",
    value: o[1]
  }] : a;
}
function k_f(e, t, n, i) {
  return !EAl(i, !0) || /[-\d_]$/.test(n) ? !1 : {
    type: "link",
    title: null,
    url: "mailto:" + t + "@" + n,
    children: [{
      type: "text",
      value: t + "@" + n
    }]
  };
}
function w_f(e) {
  const t = e.split(".");
  return !(t.length < 2 || t[t.length - 1] && (/_/.test(t[t.length - 1]) || !/[a-zA-Z\d]/.test(t[t.length - 1])) || t[t.length - 2] && (/_/.test(t[t.length - 2]) || !/[a-zA-Z\d]/.test(t[t.length - 2])));
}
function C_f(e) {
  const t = /[!"&'),.:;<>?\]}]+$/.exec(e);
  if (!t) return [e, void 0];
  e = e.slice(0, t.index);
  let n = t[0],
    i = n.indexOf(")");
  const r = jDi(e, "(");
  let s = jDi(e, ")");
  for (; i !== -1 && r > s;) e += n.slice(0, i + 1), n = n.slice(i + 1), i = n.indexOf(")"), s++;
  return [e, n];
}
function EAl(e, t) {
  const n = e.input.charCodeAt(e.index - 1);
  return (e.index === 0 || XZe(n) || ITn(n)) && (!t || n !== 47);
}
var zDi,
  KDi,
  T_f = W({
    "index.js"() {
      I(), kAl(), FDe(), tE(), h_f(), zDi = "phrasing", KDi = ["autolink", "link", "image", "label"];
    }
  });
function z0e(e) {
  return e.replace(/[\t\n\r ]+/g, " ").replace(/^ | $/g, "").toLowerCase().toUpperCase();
}
var xTn = W({
  "index.js"() {
    I();
  }
});
function E_f() {
  this.buffer();
}
function I_f(e) {
  this.enter({
    type: "footnoteReference",
    identifier: "",
    label: ""
  }, e);
}
function x_f() {
  this.buffer();
}
function A_f(e) {
  this.enter({
    type: "footnoteDefinition",
    identifier: "",
    label: "",
    children: []
  }, e);
}
function R_f(e) {
  const t = this.resume(),
    n = this.stack[this.stack.length - 1];
  n.type, n.identifier = z0e(this.sliceSerialize(e)).toLowerCase(), n.label = t;
}
function M_f(e) {
  this.exit(e);
}
function D_f(e) {
  const t = this.resume(),
    n = this.stack[this.stack.length - 1];
  n.type, n.identifier = z0e(this.sliceSerialize(e)).toLowerCase(), n.label = t;
}
function P_f(e) {
  this.exit(e);
}
function L_f() {
  return "[";
}
function IAl(e, t, n, i) {
  const r = n.createTracker(i);
  let s = r.move("[^");
  const o = n.enter("footnoteReference"),
    a = n.enter("reference");
  return s += r.move(n.safe(n.associationId(e), {
    after: "]",
    before: s
  })), a(), o(), s += r.move("]"), s;
}
function N_f() {
  return {
    enter: {
      gfmFootnoteCallString: E_f,
      gfmFootnoteCall: I_f,
      gfmFootnoteDefinitionLabelString: x_f,
      gfmFootnoteDefinition: A_f
    },
    exit: {
      gfmFootnoteCallString: R_f,
      gfmFootnoteCall: M_f,
      gfmFootnoteDefinitionLabelString: D_f,
      gfmFootnoteDefinition: P_f
    }
  };
}
function O_f(e) {
  let t = !1;
  return e && e.firstLineBlank && (t = !0), {
    handlers: {
      footnoteDefinition: n,
      footnoteReference: IAl
    },
    unsafe: [{
      character: "[",
      inConstruct: ["label", "phrasing", "reference"]
    }]
  };
  function n(i, r, s, o) {
    const a = s.createTracker(o);
    let c = a.move("[^");
    const l = s.enter("footnoteDefinition"),
      u = s.enter("label");
    return c += a.move(s.safe(s.associationId(i), {
      before: c,
      after: "]"
    })), u(), c += a.move("]:"), i.children && i.children.length > 0 && (a.shift(4), c += a.move((t ? `
` : " ") + s.indentLines(s.containerFlow(i, a.current()), t ? xAl : F_f))), l(), c;
  }
}
function F_f(e, t, n) {
  return t === 0 ? e : xAl(e, t, n);
}
function xAl(e, t, n) {
  return (n ? "" : "    ") + e;
}
var B_f = W({
  "index.js"() {
    I(), FDe(), xTn(), IAl.peek = L_f;
  }
});
function U_f() {
  return {
    canContainEols: ["delete"],
    enter: {
      strikethrough: H_f
    },
    exit: {
      strikethrough: W_f
    }
  };
}
function $_f() {
  return {
    unsafe: [{
      character: "~",
      inConstruct: "phrasing",
      notInConstruct: RAl
    }],
    handlers: {
      delete: AAl
    }
  };
}
function H_f(e) {
  this.enter({
    type: "delete",
    children: []
  }, e);
}
function W_f(e) {
  this.exit(e);
}
function AAl(e, t, n, i) {
  const r = n.createTracker(i),
    s = n.enter("strikethrough");
  let o = r.move("~~");
  return o += n.containerPhrasing(e, {
    ...r.current(),
    before: o,
    after: "~"
  }), o += r.move("~~"), s(), o;
}
function G_f() {
  return "~";
}
var RAl,
  j_f = W({
    "index.js"() {
      I(), RAl = ["autolink", "destinationLiteral", "destinationRaw", "reference", "titleQuote", "titleApostrophe"], AAl.peek = G_f;
    }
  });
function V_f(e, t = {}) {
  const n = (t.align || []).concat(),
    i = t.stringLength || z_f,
    r = [],
    s = [],
    o = [],
    a = [];
  let c = 0,
    l = -1;
  for (; ++l < e.length;) {
    const f = [],
      v = [];
    let b = -1;
    for (e[l].length > c && (c = e[l].length); ++b < e[l].length;) {
      const y = q_f(e[l][b]);
      if (t.alignDelimiters !== !1) {
        const w = i(y);
        v[b] = w, (a[b] === void 0 || w > a[b]) && (a[b] = w);
      }
      f.push(y);
    }
    s[l] = f, o[l] = v;
  }
  let u = -1;
  if (typeof n == "object" && "length" in n) for (; ++u < c;) r[u] = MAl(n[u]);else {
    const f = MAl(n);
    for (; ++u < c;) r[u] = f;
  }
  u = -1;
  const h = [],
    p = [];
  for (; ++u < c;) {
    const f = r[u];
    let v = "",
      b = "";
    f === 99 ? (v = ":", b = ":") : f === 108 ? v = ":" : f === 114 && (b = ":");
    let y = t.alignDelimiters === !1 ? 1 : Math.max(1, a[u] - v.length - b.length);
    const w = v + "-".repeat(y) + b;
    t.alignDelimiters !== !1 && (y = v.length + y + b.length, y > a[u] && (a[u] = y), p[u] = y), h[u] = w;
  }
  s.splice(1, 0, h), o.splice(1, 0, p), l = -1;
  const g = [];
  for (; ++l < s.length;) {
    const f = s[l],
      v = o[l];
    u = -1;
    const b = [];
    for (; ++u < c;) {
      const y = f[u] || "";
      let w = "",
        E = "";
      if (t.alignDelimiters !== !1) {
        const x = a[u] - (v[u] || 0),
          A = r[u];
        A === 114 ? w = " ".repeat(x) : A === 99 ? x % 2 ? (w = " ".repeat(x / 2 + .5), E = " ".repeat(x / 2 - .5)) : (w = " ".repeat(x / 2), E = w) : E = " ".repeat(x);
      }
      t.delimiterStart !== !1 && !u && b.push("|"), t.padding !== !1 && !(t.alignDelimiters === !1 && y === "") && (t.delimiterStart !== !1 || u) && b.push(" "), t.alignDelimiters !== !1 && b.push(w), b.push(y), t.alignDelimiters !== !1 && b.push(E), t.padding !== !1 && b.push(" "), (t.delimiterEnd !== !1 || u !== c - 1) && b.push("|");
    }
    g.push(t.delimiterEnd === !1 ? b.join("").replace(/ +$/, "") : b.join(""));
  }
  return g.join(`
`);
}
function q_f(e) {
  return e == null ? "" : String(e);
}
function z_f(e) {
  return e.length;
}
function MAl(e) {
  const t = typeof e == "string" ? e.codePointAt(0) : 0;
  return t === 67 || t === 99 ? 99 : t === 76 || t === 108 ? 108 : t === 82 || t === 114 ? 114 : 0;
}
var K_f = W({
  "index.js"() {
    I();
  }
});
function Y_f(e, t, n, i) {
  const r = n.enter("blockquote"),
    s = n.createTracker(i);
  s.move("> "), s.shift(2);
  const o = n.indentLines(n.containerFlow(e, s.current()), X_f);
  return r(), o;
}
function X_f(e, t, n) {
  return ">" + (n ? "" : " ") + e;
}
var Z_f = W({
  "blockquote.js"() {
    I();
  }
});
function Q_f(e, t) {
  return DAl(e, t.inConstruct, !0) && !DAl(e, t.notInConstruct, !1);
}
function DAl(e, t, n) {
  if (typeof t == "string" && (t = [t]), !t || t.length === 0) return n;
  let i = -1;
  for (; ++i < t.length;) if (e.includes(t[i])) return !0;
  return !1;
}
var J_f = W({
  "pattern-in-scope.js"() {
    I();
  }
});
function PAl(e, t, n, i) {
  let r = -1;
  for (; ++r < n.unsafe.length;) if (n.unsafe[r].character === `
` && Q_f(n.stack, n.unsafe[r])) return /[ \t]/.test(i.before) ? "" : " ";
  return `\\
`;
}
var ebf = W({
  "break.js"() {
    I(), J_f();
  }
});
function LAl(e, t) {
  const n = String(e);
  let i = n.indexOf(t),
    r = i,
    s = 0,
    o = 0;
  if (typeof t != "string") throw new TypeError("Expected substring");
  for (; i !== -1;) i === r ? ++s > o && (o = s) : s = 1, r = i + t.length, i = n.indexOf(t, r);
  return o;
}
var NAl = W({
  "index.js"() {
    I();
  }
});
function tbf(e, t) {
  return !!(t.options.fences === !1 && e.value && !e.lang && /[^ \r\n]/.test(e.value) && !/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(e.value));
}
var nbf = W({
  "format-code-as-indented.js"() {
    I();
  }
});
function ibf(e) {
  const t = e.options.fence || "`";
  if (t !== "`" && t !== "~") throw new Error("Cannot serialize code with `" + t + "` for `options.fence`, expected `` ` `` or `~`");
  return t;
}
var rbf = W({
  "check-fence.js"() {
    I();
  }
});
function sbf(e, t, n, i) {
  const r = ibf(n),
    s = e.value || "",
    o = r === "`" ? "GraveAccent" : "Tilde";
  if (tbf(e, n)) {
    const h = n.enter("codeIndented"),
      p = n.indentLines(s, obf);
    return h(), p;
  }
  const a = n.createTracker(i),
    c = r.repeat(Math.max(LAl(s, r) + 1, 3)),
    l = n.enter("codeFenced");
  let u = a.move(c);
  if (e.lang) {
    const h = n.enter(`codeFencedLang${o}`);
    u += a.move(n.safe(e.lang, {
      before: u,
      after: " ",
      encode: ["`"],
      ...a.current()
    })), h();
  }
  if (e.lang && e.meta) {
    const h = n.enter(`codeFencedMeta${o}`);
    u += a.move(" "), u += a.move(n.safe(e.meta, {
      before: u,
      after: `
`,
      encode: ["`"],
      ...a.current()
    })), h();
  }
  return u += a.move(`
`), s && (u += a.move(s + `
`)), u += a.move(c), l(), u;
}
function obf(e, t, n) {
  return (n ? "" : "    ") + e;
}
var abf = W({
  "code.js"() {
    I(), NAl(), nbf(), rbf();
  }
});
function q0s(e) {
  const t = e.options.quote || '"';
  if (t !== '"' && t !== "'") throw new Error("Cannot serialize title with `" + t + "` for `options.quote`, expected `\"`, or `'`");
  return t;
}
var z0s = W({
  "check-quote.js"() {
    I();
  }
});
function cbf(e, t, n, i) {
  const r = q0s(n),
    s = r === '"' ? "Quote" : "Apostrophe",
    o = n.enter("definition");
  let a = n.enter("label");
  const c = n.createTracker(i);
  let l = c.move("[");
  return l += c.move(n.safe(n.associationId(e), {
    before: l,
    after: "]",
    ...c.current()
  })), l += c.move("]: "), a(), !e.url || /[\0- \u007F]/.test(e.url) ? (a = n.enter("destinationLiteral"), l += c.move("<"), l += c.move(n.safe(e.url, {
    before: l,
    after: ">",
    ...c.current()
  })), l += c.move(">")) : (a = n.enter("destinationRaw"), l += c.move(n.safe(e.url, {
    before: l,
    after: e.title ? " " : `
`,
    ...c.current()
  }))), a(), e.title && (a = n.enter(`title${s}`), l += c.move(" " + r), l += c.move(n.safe(e.title, {
    before: l,
    after: r,
    ...c.current()
  })), l += c.move(r), a()), o(), l;
}
var lbf = W({
  "definition.js"() {
    I(), z0s();
  }
});
function ubf(e) {
  const t = e.options.emphasis || "*";
  if (t !== "*" && t !== "_") throw new Error("Cannot serialize emphasis with `" + t + "` for `options.emphasis`, expected `*`, or `_`");
  return t;
}
var dbf = W({
  "check-emphasis.js"() {
    I();
  }
});
function ATn(e) {
  return "&#x" + e.toString(16).toUpperCase() + ";";
}
var K0s = W({
  "encode-character-reference.js"() {
    I();
  }
});
function iUt(e) {
  if (e === null || rL(e) || XZe(e)) return 1;
  if (ITn(e)) return 2;
}
var Y0s = W({
  "index.js"() {
    I(), tE();
  }
});
function YDi(e, t, n) {
  const i = iUt(e),
    r = iUt(t);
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
var OAl = W({
  "encode-info.js"() {
    I(), Y0s();
  }
});
function FAl(e, t, n, i) {
  const r = ubf(n),
    s = n.enter("emphasis"),
    o = n.createTracker(i),
    a = o.move(r);
  let c = o.move(n.containerPhrasing(e, {
    after: r,
    before: a,
    ...o.current()
  }));
  const l = c.charCodeAt(0),
    u = YDi(i.before.charCodeAt(i.before.length - 1), l, r);
  u.inside && (c = ATn(l) + c.slice(1));
  const h = c.charCodeAt(c.length - 1),
    p = YDi(i.after.charCodeAt(0), h, r);
  p.inside && (c = c.slice(0, -1) + ATn(h));
  const g = o.move(r);
  return s(), n.attentionEncodeSurroundingInfo = {
    after: p.outside,
    before: u.outside
  }, a + c + g;
}
function hbf(e, t, n) {
  return n.options.emphasis || "*";
}
var pbf = W({
  "emphasis.js"() {
    I(), dbf(), K0s(), OAl(), FAl.peek = hbf;
  }
});
function X0s(e, t) {
  const n = t || $Al,
    i = typeof n.includeImageAlt == "boolean" ? n.includeImageAlt : !0,
    r = typeof n.includeHtml == "boolean" ? n.includeHtml : !0;
  return BAl(e, i, r);
}
function BAl(e, t, n) {
  if (mbf(e)) {
    if ("value" in e) return e.type === "html" && !n ? "" : e.value;
    if (t && "alt" in e && e.alt) return e.alt;
    if ("children" in e) return UAl(e.children, t, n);
  }
  return Array.isArray(e) ? UAl(e, t, n) : "";
}
function UAl(e, t, n) {
  const i = [];
  let r = -1;
  for (; ++r < e.length;) i[r] = BAl(e[r], t, n);
  return i.join("");
}
function mbf(e) {
  return !!(e && typeof e == "object");
}
var $Al,
  Z0s = W({
    "index.js"() {
      I(), $Al = {};
    }
  });
function gbf(e, t) {
  let n = !1;
  return W0e(e, function (i) {
    if ("value" in i && /\r?\n|\r/.test(i.value) || i.type === "break") return n = !0, gDi;
  }), !!((!e.depth || e.depth < 3) && X0s(e) && (t.options.setext || n));
}
var fbf = W({
  "format-heading-as-setext.js"() {
    I(), sTn(), V4t(), Z0s();
  }
});
function vbf(e, t, n, i) {
  const r = Math.max(Math.min(6, e.depth || 1), 1),
    s = n.createTracker(i);
  if (gbf(e, n)) {
    const u = n.enter("headingSetext"),
      h = n.enter("phrasing"),
      p = n.containerPhrasing(e, {
        ...s.current(),
        before: `
`,
        after: `
`
      });
    return h(), u(), p + `
` + (r === 1 ? "=" : "-").repeat(p.length - (Math.max(p.lastIndexOf("\r"), p.lastIndexOf(`
`)) + 1));
  }
  const o = "#".repeat(r),
    a = n.enter("headingAtx"),
    c = n.enter("phrasing");
  s.move(o + " ");
  let l = n.containerPhrasing(e, {
    before: "# ",
    after: `
`,
    ...s.current()
  });
  return /^[\t ]/.test(l) && (l = ATn(l.charCodeAt(0)) + l.slice(1)), l = l ? o + " " + l : o, n.options.closeAtx && (l += " " + o), c(), a(), l;
}
var _bf = W({
  "heading.js"() {
    I(), K0s(), fbf();
  }
});
function HAl(e) {
  return e.value || "";
}
function bbf() {
  return "<";
}
var ybf = W({
  "html.js"() {
    I(), HAl.peek = bbf;
  }
});
function WAl(e, t, n, i) {
  const r = q0s(n),
    s = r === '"' ? "Quote" : "Apostrophe",
    o = n.enter("image");
  let a = n.enter("label");
  const c = n.createTracker(i);
  let l = c.move("![");
  return l += c.move(n.safe(e.alt, {
    before: l,
    after: "]",
    ...c.current()
  })), l += c.move("]("), a(), !e.url && e.title || /[\0- \u007F]/.test(e.url) ? (a = n.enter("destinationLiteral"), l += c.move("<"), l += c.move(n.safe(e.url, {
    before: l,
    after: ">",
    ...c.current()
  })), l += c.move(">")) : (a = n.enter("destinationRaw"), l += c.move(n.safe(e.url, {
    before: l,
    after: e.title ? " " : ")",
    ...c.current()
  }))), a(), e.title && (a = n.enter(`title${s}`), l += c.move(" " + r), l += c.move(n.safe(e.title, {
    before: l,
    after: r,
    ...c.current()
  })), l += c.move(r), a()), l += c.move(")"), o(), l;
}
function Sbf() {
  return "!";
}
var kbf = W({
  "image.js"() {
    I(), z0s(), WAl.peek = Sbf;
  }
});
function GAl(e, t, n, i) {
  const r = e.referenceType,
    s = n.enter("imageReference");
  let o = n.enter("label");
  const a = n.createTracker(i);
  let c = a.move("![");
  const l = n.safe(e.alt, {
    before: c,
    after: "]",
    ...a.current()
  });
  c += a.move(l + "]["), o();
  const u = n.stack;
  n.stack = [], o = n.enter("reference");
  const h = n.safe(n.associationId(e), {
    before: c,
    after: "]",
    ...a.current()
  });
  return o(), n.stack = u, s(), r === "full" || !l || l !== h ? c += a.move(h + "]") : r === "shortcut" ? c = c.slice(0, -1) : c += a.move("]"), c;
}
function wbf() {
  return "!";
}
var Cbf = W({
  "image-reference.js"() {
    I(), GAl.peek = wbf;
  }
});
function jAl(e, t, n) {
  let i = e.value || "",
    r = "`",
    s = -1;
  for (; new RegExp("(^|[^`])" + r + "([^`]|$)").test(i);) r += "`";
  for (/[^ \r\n]/.test(i) && (/^[ \r\n]/.test(i) && /[ \r\n]$/.test(i) || /^`|`$/.test(i)) && (i = " " + i + " "); ++s < n.unsafe.length;) {
    const o = n.unsafe[s],
      a = n.compilePattern(o);
    let c;
    if (o.atBreak) for (; c = a.exec(i);) {
      let l = c.index;
      i.charCodeAt(l) === 10 && i.charCodeAt(l - 1) === 13 && l--, i = i.slice(0, l) + " " + i.slice(c.index + 1);
    }
  }
  return r + i + r;
}
function Tbf() {
  return "`";
}
var Ebf = W({
  "inline-code.js"() {
    I(), jAl.peek = Tbf;
  }
});
function VAl(e, t) {
  const n = X0s(e);
  return !!(!t.options.resourceLink && e.url && !e.title && e.children && e.children.length === 1 && e.children[0].type === "text" && (n === e.url || "mailto:" + n === e.url) && /^[a-z][a-z+.-]+:/i.test(e.url) && !/[\0- <>\u007F]/.test(e.url));
}
var Ibf = W({
  "format-link-as-autolink.js"() {
    I(), Z0s();
  }
});
function qAl(e, t, n, i) {
  const r = q0s(n),
    s = r === '"' ? "Quote" : "Apostrophe",
    o = n.createTracker(i);
  let a, c;
  if (VAl(e, n)) {
    const u = n.stack;
    n.stack = [], a = n.enter("autolink");
    let h = o.move("<");
    return h += o.move(n.containerPhrasing(e, {
      before: h,
      after: ">",
      ...o.current()
    })), h += o.move(">"), a(), n.stack = u, h;
  }
  a = n.enter("link"), c = n.enter("label");
  let l = o.move("[");
  return l += o.move(n.containerPhrasing(e, {
    before: l,
    after: "](",
    ...o.current()
  })), l += o.move("]("), c(), !e.url && e.title || /[\0- \u007F]/.test(e.url) ? (c = n.enter("destinationLiteral"), l += o.move("<"), l += o.move(n.safe(e.url, {
    before: l,
    after: ">",
    ...o.current()
  })), l += o.move(">")) : (c = n.enter("destinationRaw"), l += o.move(n.safe(e.url, {
    before: l,
    after: e.title ? " " : ")",
    ...o.current()
  }))), c(), e.title && (c = n.enter(`title${s}`), l += o.move(" " + r), l += o.move(n.safe(e.title, {
    before: l,
    after: r,
    ...o.current()
  })), l += o.move(r), c()), l += o.move(")"), a(), l;
}
function xbf(e, t, n) {
  return VAl(e, n) ? "<" : "[";
}
var Abf = W({
  "link.js"() {
    I(), z0s(), Ibf(), qAl.peek = xbf;
  }
});