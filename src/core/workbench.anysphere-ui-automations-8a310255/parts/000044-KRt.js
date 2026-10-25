function KRt(r) {
  return e;
  function e(a) {
    const s = a && a.position && a.position[r] || {};
    if (typeof s.line == "number" && s.line > 0 && typeof s.column == "number" && s.column > 0) return {
      line: s.line,
      column: s.column,
      offset: typeof s.offset == "number" && s.offset > -1 ? s.offset : void 0
    };
  }
}
function XRt(r) {
  const e = EC(r),
    a = Gfe(r);
  if (e && a) return {
    start: e,
    end: a
  };
}
var Gfe,
  EC,
  L4i = Te({
    "index.js"() {
      Gfe = KRt("end"), EC = KRt("start"), i(KRt, "point"), i(XRt, "position");
    }
  }),
  Wfe = Te({
    "index.js"() {
      L4i();
    }
  });
function YRt(r, e) {
  const a = Blr(r),
    s = GNe("type", {
      handlers: {
        root: Rlr,
        element: Mlr,
        text: Plr,
        comment: QRt,
        doctype: jlr,
        raw: Dlr
      },
      unknown: Flr
    }),
    l = {
      parser: a ? new VRt(tMt) : VRt.getFragmentParser(void 0, tMt),
      handle(m) {
        s(m, l);
      },
      stitches: !1,
      options: e || {}
    };
  s(r, l), zB(l, EC());
  const u = a ? l.parser.document : l.parser.getFragment(),
    p = Lor(u, {
      file: l.options.file
    });
  return l.stitches && U4(p, "comment", function (m, b, g) {
    const _ = m;
    if (_.value.stitch && g && b !== void 0) {
      const k = g.children;
      return k[b] = _.value.stitch, b;
    }
  }), p.type === "root" && p.children.length === 1 && p.children[0].type === r.type ? p.children[0] : p;
}
function JRt(r, e) {
  let a = -1;
  if (r) for (; ++a < r.length;) e.handle(r[a]);
}
function Rlr(r, e) {
  JRt(r.children, e);
}
function Mlr(r, e) {
  Olr(r, e), JRt(r.children, e), zlr(r, e);
}
function Plr(r, e) {
  e.parser.tokenizer.state > 4 && (e.parser.tokenizer.state = 0);
  const a = {
    type: lJ.TokenType.CHARACTER,
    chars: r.value,
    location: vJ(r)
  };
  zB(e, EC(r)), e.parser.currentToken = a, e.parser._processToken(e.parser.currentToken);
}
function jlr(r, e) {
  const a = {
    type: lJ.TokenType.DOCTYPE,
    name: "html",
    forceQuirks: !1,
    publicId: "",
    systemId: "",
    location: vJ(r)
  };
  zB(e, EC(r)), e.parser.currentToken = a, e.parser._processToken(e.parser.currentToken);
}
function Llr(r, e) {
  e.stitches = !0;
  const a = qlr(r);
  if ("children" in r && "children" in a) {
    const s = YRt({
      type: "root",
      children: r.children
    }, e.options);
    a.children = s.children;
  }
  QRt({
    type: "comment",
    value: {
      stitch: a
    }
  }, e);
}
function QRt(r, e) {
  const a = r.value,
    s = {
      type: lJ.TokenType.COMMENT,
      data: a,
      location: vJ(r)
    };
  zB(e, EC(r)), e.parser.currentToken = s, e.parser._processToken(e.parser.currentToken);
}
function Dlr(r, e) {
  if (e.parser.tokenizer.preprocessor.html = "", e.parser.tokenizer.preprocessor.pos = -1, e.parser.tokenizer.preprocessor.lastGapPos = -2, e.parser.tokenizer.preprocessor.gapStack = [], e.parser.tokenizer.preprocessor.skipNextNewLine = !1, e.parser.tokenizer.preprocessor.lastChunkWritten = !1, e.parser.tokenizer.preprocessor.endOfChunkHit = !1, e.parser.tokenizer.preprocessor.isEol = !1, eMt(e, EC(r)), e.parser.tokenizer.write(e.options.tagfilter ? r.value.replace(Ulr, "&lt;$1$2") : r.value, !1), e.parser.tokenizer._runParsingLoop(), e.parser.tokenizer.state === 72 || e.parser.tokenizer.state === 78) {
    e.parser.tokenizer.preprocessor.lastChunkWritten = !0;
    const a = e.parser.tokenizer._consume();
    e.parser.tokenizer._callState(a);
  }
}
function Flr(r, e) {
  const a = r;
  if (e.options.passThrough && e.options.passThrough.includes(a.type)) Llr(a, e);else {
    let s = "";
    throw Glr.has(a.type) && (s = ". It looks like you are using MDX nodes with `hast-util-raw` (or `rehype-raw`). If you use this because you are using remark or rehype plugins that inject `'html'` nodes, then please raise an issue with that plugin, as its a bad and slow idea. If you use this because you are using markdown syntax, then you have to configure this utility (or plugin) to pass through these nodes (see `passThrough` in docs), but you can also migrate to use the MDX syntax"), new Error("Cannot compile `" + a.type + "` node" + s);
  }
}
function zB(r, e) {
  eMt(r, e);
  const a = r.parser.tokenizer.currentCharacterToken;
  a && a.location && (a.location.endLine = r.parser.tokenizer.preprocessor.line, a.location.endCol = r.parser.tokenizer.preprocessor.col + 1, a.location.endOffset = r.parser.tokenizer.preprocessor.offset + 1, r.parser.currentToken = a, r.parser._processToken(r.parser.currentToken)), r.parser.tokenizer.paused = !1, r.parser.tokenizer.inLoop = !1, r.parser.tokenizer.active = !1, r.parser.tokenizer.returnState = fh.DATA, r.parser.tokenizer.charRefCode = -1, r.parser.tokenizer.consumedAfterSnapshot = -1, r.parser.tokenizer.currentLocation = null, r.parser.tokenizer.currentCharacterToken = null, r.parser.tokenizer.currentToken = null, r.parser.tokenizer.currentAttr = {
    name: "",
    value: ""
  };
}
function eMt(r, e) {
  if (e && e.offset !== void 0) {
    const a = {
      startLine: e.line,
      startCol: e.column,
      startOffset: e.offset,
      endLine: -1,
      endCol: -1,
      endOffset: -1
    };
    r.parser.tokenizer.preprocessor.lineStartPos = -e.column + 1, r.parser.tokenizer.preprocessor.droppedBufferSize = e.offset, r.parser.tokenizer.preprocessor.line = e.line, r.parser.tokenizer.currentLocation = a;
  }
}
function Olr(r, e) {
  const a = r.tagName.toLowerCase();
  if (e.parser.tokenizer.state === fh.PLAINTEXT) return;
  zB(e, EC(r));
  const s = e.parser.openElements.current;
  let l = "namespaceURI" in s ? s.namespaceURI : SC.html;
  l === SC.html && a === "svg" && (l = SC.svg);
  const u = zor({
      ...r,
      children: []
    }, {
      space: l === SC.svg ? "svg" : "html"
    }),
    p = {
      type: lJ.TokenType.START_TAG,
      tagName: a,
      tagID: sRt.getTagID(a),
      selfClosing: !1,
      ackSelfClosing: !1,
      attrs: "attrs" in u ? u.attrs : [],
      location: vJ(r)
    };
  e.parser.currentToken = p, e.parser._processToken(e.parser.currentToken), e.parser.tokenizer.lastStartTagName = a;
}
function zlr(r, e) {
  const a = r.tagName.toLowerCase();
  if (!e.parser.tokenizer.inForeignNode && JNt.includes(a) || e.parser.tokenizer.state === fh.PLAINTEXT) return;
  zB(e, Gfe(r));
  const s = {
    type: lJ.TokenType.END_TAG,
    tagName: a,
    tagID: sRt.getTagID(a),
    selfClosing: !1,
    ackSelfClosing: !1,
    attrs: [],
    location: vJ(r)
  };
  e.parser.currentToken = s, e.parser._processToken(e.parser.currentToken), a === e.parser.tokenizer.lastStartTagName && (e.parser.tokenizer.state === fh.RCDATA || e.parser.tokenizer.state === fh.RAWTEXT || e.parser.tokenizer.state === fh.SCRIPT_DATA) && (e.parser.tokenizer.state = fh.DATA);
}
function Blr(r) {
  const e = r.type === "root" ? r.children[0] : r;
  return !!(e && (e.type === "doctype" || e.type === "element" && e.tagName.toLowerCase() === "html"));
}
function vJ(r) {
  const e = EC(r) || {
      line: void 0,
      column: void 0,
      offset: void 0
    },
    a = Gfe(r) || {
      line: void 0,
      column: void 0,
      offset: void 0
    };
  return {
    startLine: e.line,
    startCol: e.column,
    startOffset: e.offset,
    endLine: a.line,
    endCol: a.column,
    endOffset: a.offset
  };
}
function qlr(r) {
  return "children" in r ? uP({
    ...r,
    children: []
  }) : uP(r);
}
var Ulr,
  Glr,
  tMt,
  D4i = Te({
    "index.js"() {
      NNe(), k4i(), C4i(), Xor(), j4i(), Wfe(), $fe(), qNe(), XNt(), Ulr = /<(\/?)(iframe|noembed|noframes|plaintext|script|style|textarea|title|xmp)(?=[\t\n\f\r />])/gi, Glr = new Set(["mdxFlowExpression", "mdxJsxFlowElement", "mdxJsxTextElement", "mdxTextExpression", "mdxjsEsm"]), tMt = {
        sourceCodeLocationInfo: !0,
        scriptingEnabled: !1
      }, i(YRt, "raw"), i(JRt, "all"), i(Rlr, "root"), i(Mlr, "element"), i(Plr, "text"), i(jlr, "doctype"), i(Llr, "stitch"), i(QRt, "comment"), i(Dlr, "handleRaw"), i(Flr, "unknown"), i(zB, "resetTokenizer"), i(eMt, "setPoint"), i(Olr, "startTag"), i(zlr, "endTag"), i(Blr, "documentMode"), i(vJ, "createParse5Location"), i(qlr, "cloneWithoutChildren");
    }
  }),
  F4i = Te({
    "index.js"() {
      D4i();
    }
  });
function rRe(r) {
  return function (e, a) {
    return YRt(e, {
      ...r,
      file: a
    });
  };
}
var O4i = Te({
    "index.js"() {
      F4i(), i(rRe, "rehypeRaw");
    }
  }),
  z4i = Te({
    "index.js"() {
      O4i();
    }
  }),
  gP,
  W4,
  Wlr = Te({
    "schema.js"() {
      gP = ["ariaDescribedBy", "ariaLabel", "ariaLabelledBy"], W4 = {
        ancestors: {
          tbody: ["table"],
          td: ["table"],
          th: ["table"],
          thead: ["table"],
          tfoot: ["table"],
          tr: ["table"]
        },
        attributes: {
          a: [...gP, "dataFootnoteBackref", "dataFootnoteRef", ["className", "data-footnote-backref"], "href"],
          blockquote: ["cite"],
          code: [["className", /^language-./]],
          del: ["cite"],
          div: ["itemScope", "itemType"],
          dl: [...gP],
          h2: [["className", "sr-only"]],
          img: [...gP, "longDesc", "src"],
          input: [["disabled", !0], ["type", "checkbox"]],
          ins: ["cite"],
          li: [["className", "task-list-item"]],
          ol: [...gP, ["className", "contains-task-list"]],
          q: ["cite"],
          section: ["dataFootnotes", ["className", "footnotes"]],
          source: ["srcSet"],
          summary: [...gP],
          table: [...gP],
          ul: [...gP, ["className", "contains-task-list"]],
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
function Hlr(r, e) {
  let a = {
    type: "root",
    children: []
  };
  const s = {
      schema: e ? {
        ...W4,
        ...e
      } : W4,
      stack: []
    },
    l = nMt(s, r);
  return l && (Array.isArray(l) ? l.length === 1 ? a = l[0] : a.children = l : a = l), a;
}
function nMt(r, e) {
  if (e && typeof e == "object") {
    const a = e;
    switch (typeof a.type == "string" ? a.type : "") {
      case "comment":
        return Vlr(r, a);
      case "doctype":
        return Zlr(r, a);
      case "element":
        return Klr(r, a);
      case "root":
        return Xlr(r, a);
      case "text":
        return Ylr(r, a);
      default:
    }
  }
}
function Vlr(r, e) {
  if (r.schema.allowComments) {
    const a = typeof e.value == "string" ? e.value : "",
      s = a.indexOf("-->"),
      u = {
        type: "comment",
        value: s < 0 ? a : a.slice(0, s)
      };
    return kJ(u, e), u;
  }
}
function Zlr(r, e) {
  if (r.schema.allowDoctypes) {
    const a = {
      type: "doctype"
    };
    return kJ(a, e), a;
  }
}
function Klr(r, e) {
  const a = typeof e.tagName == "string" ? e.tagName : "";
  r.stack.push(a);
  const s = rMt(r, e.children),
    l = Jlr(r, e.properties);
  r.stack.pop();
  let u = !1;
  if (a && a !== "*" && (!r.schema.tagNames || r.schema.tagNames.includes(a)) && (u = !0, r.schema.ancestors && JT.call(r.schema.ancestors, a))) {
    const m = r.schema.ancestors[a];
    let b = -1;
    for (u = !1; ++b < m.length;) r.stack.includes(m[b]) && (u = !0);
  }
  if (!u) return r.schema.strip && !r.schema.strip.includes(a) ? s : void 0;
  const p = {
    type: "element",
    tagName: a,
    properties: l,
    children: s
  };
  return kJ(p, e), p;
}
function Xlr(r, e) {
  const s = {
    type: "root",
    children: rMt(r, e.children)
  };
  return kJ(s, e), s;
}
function Ylr(r, e) {
  const s = {
    type: "text",
    value: typeof e.value == "string" ? e.value : ""
  };
  return kJ(s, e), s;
}
function rMt(r, e) {
  const a = [];
  if (Array.isArray(e)) {
    const s = e;
    let l = -1;
    for (; ++l < s.length;) {
      const u = nMt(r, s[l]);
      u && (Array.isArray(u) ? a.push(...u) : a.push(u));
    }
  }
  return a;
}
function Jlr(r, e) {
  const a = r.stack[r.stack.length - 1],
    s = r.schema.attributes,
    l = r.schema.required,
    u = s && JT.call(s, a) ? s[a] : void 0,
    p = s && JT.call(s, "*") ? s["*"] : void 0,
    m = e && typeof e == "object" ? e : {},
    b = {};
  let g;
  for (g in m) if (JT.call(m, g)) {
    const _ = m[g];
    let k = iMt(r, oMt(u, g), g, _);
    k == null && (k = iMt(r, oMt(p, g), g, _)), k != null && (b[g] = k);
  }
  if (l && JT.call(l, a)) {
    const _ = l[a];
    for (g in _) JT.call(_, g) && !JT.call(b, g) && (b[g] = _[g]);
  }
  return b;
}
function iMt(r, e, a, s) {
  return e ? Array.isArray(s) ? Qlr(r, e, a, s) : aMt(r, e, a, s) : void 0;
}
function Qlr(r, e, a, s) {
  let l = -1;
  const u = [];
  for (; ++l < s.length;) {
    const p = aMt(r, e, a, s[l]);
    (typeof p == "number" || typeof p == "string") && u.push(p);
  }
  return u;
}
function aMt(r, e, a, s) {
  if (!(typeof s != "boolean" && typeof s != "number" && typeof s != "string") && eur(r, a, s)) {
    if (typeof e == "object" && e.length > 1) {
      let l = !1,
        u = 0;
      for (; ++u < e.length;) {
        const p = e[u];
        if (p && typeof p == "object" && "flags" in p) {
          if (p.test(String(s))) {
            l = !0;
            break;
          }
        } else if (p === s) {
          l = !0;
          break;
        }
      }
      if (!l) return;
    }
    return r.schema.clobber && r.schema.clobberPrefix && r.schema.clobber.includes(a) ? r.schema.clobberPrefix + s : s;
  }
}
function eur(r, e, a) {
  const s = r.schema.protocols && JT.call(r.schema.protocols, e) ? r.schema.protocols[e] : void 0;
  if (!s || s.length === 0) return !0;
  const l = String(a),
    u = l.indexOf(":"),
    p = l.indexOf("?"),
    m = l.indexOf("#"),
    b = l.indexOf("/");
  if (u < 0 || b > -1 && u > b || p > -1 && u > p || m > -1 && u > m) return !0;
  let g = -1;
  for (; ++g < s.length;) {
    const _ = s[g];
    if (u === _.length && l.slice(0, _.length) === _) return !0;
  }
  return !1;
}
function kJ(r, e) {
  const a = XRt(e);
  e.data && (r.data = uP(e.data)), a && (r.position = a);
}
function oMt(r, e) {
  let a,
    s = -1;
  if (r) for (; ++s < r.length;) {
    const l = r[s],
      u = typeof l == "string" ? l : l[0];
    if (u === e) return l;
    u === "data*" && (a = l);
  }
  if (e.length > 4 && e.slice(0, 4).toLowerCase() === "data") return a;
}
var JT,
  B4i = Te({
    "index.js"() {
      NNe(), Wfe(), Wlr(), JT = {}.hasOwnProperty, i(Hlr, "sanitize"), i(nMt, "transform"), i(Vlr, "comment"), i(Zlr, "doctype"), i(Klr, "element"), i(Xlr, "root"), i(Ylr, "text"), i(rMt, "children"), i(Jlr, "properties"), i(iMt, "propertyValue"), i(Qlr, "propertyValueMany"), i(aMt, "propertyValuePrimitive"), i(eur, "safeProtocol"), i(kJ, "patch"), i(oMt, "findDefinition");
    }
  }),
  tur = Te({
    "index.js"() {
      B4i(), Wlr();
    }
  });
function Hfe(r) {
  return function (e) {
    return Hlr(e, r);
  };
}
var q4i = Te({
    "index.js"() {
      tur(), i(Hfe, "rehypeSanitize");
    }
  }),
  nur = Te({
    "index.js"() {
      tur(), q4i();
    }
  });
function Vfe(r, e) {
  const a = String(r);
  if (typeof e != "string") throw new TypeError("Expected character");
  let s = 0,
    l = a.indexOf(e);
  for (; l !== -1;) s++, l = a.indexOf(e, l + e.length);
  return s;
}
var rur = Te({
  "index.js"() {
    i(Vfe, "ccount");
  }
});
function Zfe(r) {
  return r !== null && (r < 32 || r === 127);
}
function Ga(r) {
  return r !== null && r < -2;
}
function ip(r) {
  return r !== null && (r < 0 || r === 32);
}
function wl(r) {
  return r === -2 || r === -1 || r === 32;
}
function QT(r) {
  return e;
  function e(a) {
    return a !== null && a > -1 && r.test(String.fromCharCode(a));
  }
}
var zy,
  E0,
  iur,
  iRe,
  aur,
  our,
  Kfe,
  bP,
  Zl = Te({
    "index.js"() {
      zy = QT(/[A-Za-z]/), E0 = QT(/[\dA-Za-z]/), iur = QT(/[#-'*+\--9=?A-Z^-~]/), i(Zfe, "asciiControl"), iRe = QT(/\d/), aur = QT(/[\dA-Fa-f]/), our = QT(/[!-/:-@[-`{-~]/), i(Ga, "markdownLineEnding"), i(ip, "markdownLineEndingOrSpace"), i(wl, "markdownSpace"), Kfe = QT(/\p{P}|\p{S}/u), bP = QT(/\s/), i(QT, "regexCheck");
    }
  });
function sur(r) {
  if (typeof r != "string") throw new TypeError("Expected a string");
  return r.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
}
var U4i = Te({
  "index.js"() {
    i(sur, "escapeStringRegexp");
  }
});
function cur(r, e, a) {
  const l = eJ((a || {}).ignore || []),
    u = lur(e);
  let p = -1;
  for (; ++p < u.length;) tJ(r, "text", m);
  function m(g, _) {
    let k = -1,
      x;
    for (; ++k < _.length;) {
      const C = _[k],
        E = x ? x.children : void 0;
      if (l(C, E ? E.indexOf(C) : void 0, x)) return;
      x = C;
    }
    if (x) return b(g, _);
  }
  i(m, "visitor");
  function b(g, _) {
    const k = _[_.length - 1],
      x = u[p][0],
      C = u[p][1];
    let E = 0;
    const $ = k.children.indexOf(g);
    let I = !1,
      R = [];
    x.lastIndex = 0;
    let M = x.exec(g.value);
    for (; M;) {
      const P = M.index,
        j = {
          index: M.index,
          input: M.input,
          stack: [..._, g]
        };
      let L = C(...M, j);
      if (typeof L == "string" && (L = L.length > 0 ? {
        type: "text",
        value: L
      } : void 0), L === !1 ? x.lastIndex = P + 1 : (E !== P && R.push({
        type: "text",
        value: g.value.slice(E, P)
      }), Array.isArray(L) ? R.push(...L) : L && R.push(L), E = P + M[0].length, I = !0), !x.global) break;
      M = x.exec(g.value);
    }
    return I ? (E < g.value.length && R.push({
      type: "text",
      value: g.value.slice(E)
    }), k.children.splice($, 1, ...R)) : R = [g], $ + R.length;
  }
  i(b, "handler");
}
function lur(r) {
  const e = [];
  if (!Array.isArray(r)) throw new TypeError("Expected find and replace tuple or list of tuples");
  const a = !r[0] || Array.isArray(r[0]) ? r : [r];
  let s = -1;
  for (; ++s < a.length;) {
    const l = a[s];
    e.push([uur(l[0]), dur(l[1])]);
  }
  return e;
}
function uur(r) {
  return typeof r == "string" ? new RegExp(sur(r), "g") : r;
}
function dur(r) {
  return typeof r == "function" ? r : function () {
    return r;
  };
}
var G4i = Te({
    "index.js"() {
      U4i(), Tfe(), CNe(), i(cur, "findAndReplace"), i(lur, "toPairs"), i(uur, "toExpression"), i(dur, "toFunction");
    }
  }),
  W4i = Te({
    "index.js"() {
      G4i();
    }
  });
function pur() {
  return {
    transforms: [wur],
    enter: {
      literalAutolink: fur,
      literalAutolinkEmail: aRe,
      literalAutolinkHttp: aRe,
      literalAutolinkWww: aRe
    },
    exit: {
      literalAutolink: yur,
      literalAutolinkEmail: bur,
      literalAutolinkHttp: hur,
      literalAutolinkWww: gur
    }
  };
}
function mur() {
  return {
    unsafe: [{
      character: "@",
      before: "[+\\-.\\w]",
      after: "[\\-.\\w]",
      inConstruct: oRe,
      notInConstruct: sRe
    }, {
      character: ".",
      before: "[Ww]",
      after: "[\\-.\\w]",
      inConstruct: oRe,
      notInConstruct: sRe
    }, {
      character: ":",
      before: "[ps]",
      after: "\\/",
      inConstruct: oRe,
      notInConstruct: sRe
    }]
  };
}
function fur(r) {
  this.enter({
    type: "link",
    title: null,
    url: "",
    children: []
  }, r);
}
function aRe(r) {
  this.config.enter.autolinkProtocol.call(this, r);
}
function hur(r) {
  this.config.exit.autolinkProtocol.call(this, r);
}
function gur(r) {
  this.config.exit.data.call(this, r);
  const e = this.stack[this.stack.length - 1];
  e.type, e.url = "http://" + this.sliceSerialize(r);
}
function bur(r) {
  this.config.exit.autolinkEmail.call(this, r);
}
function yur(r) {
  this.exit(r);
}
function wur(r) {
  cur(r, [[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi, _ur], [/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu, vur]], {
    ignore: ["link", "linkReference"]
  });
}
function _ur(r, e, a, s, l) {
  let u = "";
  if (!sMt(l) || (/^w/i.test(e) && (a = e + a, e = "", u = "http://"), !kur(a))) return !1;
  const p = xur(a + s);
  if (!p[0]) return !1;
  const m = {
    type: "link",
    title: null,
    url: u + e + p[0],
    children: [{
      type: "text",
      value: e + p[0]
    }]
  };
  return p[1] ? [m, {
    type: "text",
    value: p[1]
  }] : m;
}
function vur(r, e, a, s) {
  return !sMt(s, !0) || /[-\d_]$/.test(a) ? !1 : {
    type: "link",
    title: null,
    url: "mailto:" + e + "@" + a,
    children: [{
      type: "text",
      value: e + "@" + a
    }]
  };
}
function kur(r) {
  const e = r.split(".");
  return !(e.length < 2 || e[e.length - 1] && (/_/.test(e[e.length - 1]) || !/[a-zA-Z\d]/.test(e[e.length - 1])) || e[e.length - 2] && (/_/.test(e[e.length - 2]) || !/[a-zA-Z\d]/.test(e[e.length - 2])));
}
function xur(r) {
  const e = /[!"&'),.:;<>?\]}]+$/.exec(r);
  if (!e) return [r, void 0];
  r = r.slice(0, e.index);
  let a = e[0],
    s = a.indexOf(")");
  const l = Vfe(r, "(");
  let u = Vfe(r, ")");
  for (; s !== -1 && l > u;) r += a.slice(0, s + 1), a = a.slice(s + 1), s = a.indexOf(")"), u++;
  return [r, a];
}
function sMt(r, e) {
  const a = r.input.charCodeAt(r.index - 1);
  return (r.index === 0 || bP(a) || Kfe(a)) && (!e || a !== 47);
}
var oRe,
  sRe,
  H4i = Te({
    "index.js"() {
      rur(), qS(), Zl(), W4i(), oRe = "phrasing", sRe = ["autolink", "link", "image", "label"], i(pur, "gfmAutolinkLiteralFromMarkdown"), i(mur, "gfmAutolinkLiteralToMarkdown"), i(fur, "enterLiteralAutolink"), i(aRe, "enterLiteralAutolinkValue"), i(hur, "exitLiteralAutolinkHttp"), i(gur, "exitLiteralAutolinkWww"), i(bur, "exitLiteralAutolinkEmail"), i(yur, "exitLiteralAutolink"), i(wur, "transformGfmAutolinkLiterals"), i(_ur, "findUrl"), i(vur, "findEmail"), i(kur, "isCorrectDomain"), i(xur, "splitUrl"), i(sMt, "previous");
    }
  }),
  V4i = Te({
    "index.js"() {
      H4i();
    }
  });
function H4(r) {
  return r.replace(/[\t\n\r ]+/g, " ").replace(/^ | $/g, "").toLowerCase().toUpperCase();
}
var Xfe = Te({
  "index.js"() {
    i(H4, "normalizeIdentifier");
  }
});
function Cur() {
  this.buffer();
}
function Sur(r) {
  this.enter({
    type: "footnoteReference",
    identifier: "",
    label: ""
  }, r);
}
function Eur() {
  this.buffer();
}
function Aur(r) {
  this.enter({
    type: "footnoteDefinition",
    identifier: "",
    label: "",
    children: []
  }, r);
}
function Tur(r) {
  const e = this.resume(),
    a = this.stack[this.stack.length - 1];
  a.type, a.identifier = H4(this.sliceSerialize(r)).toLowerCase(), a.label = e;
}
function $ur(r) {
  this.exit(r);
}
function Iur(r) {
  const e = this.resume(),
    a = this.stack[this.stack.length - 1];
  a.type, a.identifier = H4(this.sliceSerialize(r)).toLowerCase(), a.label = e;
}
function Nur(r) {
  this.exit(r);
}
function Rur() {
  return "[";
}
function cMt(r, e, a, s) {
  const l = a.createTracker(s);
  let u = l.move("[^");
  const p = a.enter("footnoteReference"),
    m = a.enter("reference");
  return u += l.move(a.safe(a.associationId(r), {
    after: "]",
    before: u
  })), m(), p(), u += l.move("]"), u;
}
function Mur() {
  return {
    enter: {
      gfmFootnoteCallString: Cur,
      gfmFootnoteCall: Sur,
      gfmFootnoteDefinitionLabelString: Eur,
      gfmFootnoteDefinition: Aur
    },
    exit: {
      gfmFootnoteCallString: Tur,
      gfmFootnoteCall: $ur,
      gfmFootnoteDefinitionLabelString: Iur,
      gfmFootnoteDefinition: Nur
    }
  };
}
function Pur(r) {
  let e = !1;
  return r && r.firstLineBlank && (e = !0), {
    handlers: {
      footnoteDefinition: a,
      footnoteReference: cMt
    },
    unsafe: [{
      character: "[",
      inConstruct: ["label", "phrasing", "reference"]
    }]
  };
  function a(s, l, u, p) {
    const m = u.createTracker(p);
    let b = m.move("[^");
    const g = u.enter("footnoteDefinition"),
      _ = u.enter("label");
    return b += m.move(u.safe(u.associationId(s), {
      before: b,
      after: "]"
    })), _(), b += m.move("]:"), s.children && s.children.length > 0 && (m.shift(4), b += m.move((e ? `
` : " ") + u.indentLines(u.containerFlow(s, m.current()), e ? lMt : jur))), g(), b;
  }
  i(a, "footnoteDefinition");
}
function jur(r, e, a) {
  return e === 0 ? r : lMt(r, e, a);
}
function lMt(r, e, a) {
  return (a ? "" : "    ") + r;
}
var Z4i = Te({
    "index.js"() {
      qS(), Xfe(), cMt.peek = Rur, i(Cur, "enterFootnoteCallString"), i(Sur, "enterFootnoteCall"), i(Eur, "enterFootnoteDefinitionLabelString"), i(Aur, "enterFootnoteDefinition"), i(Tur, "exitFootnoteCallString"), i($ur, "exitFootnoteCall"), i(Iur, "exitFootnoteDefinitionLabelString"), i(Nur, "exitFootnoteDefinition"), i(Rur, "footnoteReferencePeek"), i(cMt, "footnoteReference"), i(Mur, "gfmFootnoteFromMarkdown"), i(Pur, "gfmFootnoteToMarkdown"), i(jur, "mapExceptFirst"), i(lMt, "mapAll");
    }
  }),
  K4i = Te({
    "index.js"() {
      Z4i();
    }
  });
function Lur() {
  return {
    canContainEols: ["delete"],
    enter: {
      strikethrough: Fur
    },
    exit: {
      strikethrough: Our
    }
  };
}
function Dur() {
  return {
    unsafe: [{
      character: "~",
      inConstruct: "phrasing",
      notInConstruct: Bur
    }],
    handlers: {
      delete: uMt
    }
  };
}
function Fur(r) {
  this.enter({
    type: "delete",
    children: []
  }, r);
}
function Our(r) {
  this.exit(r);
}
function uMt(r, e, a, s) {
  const l = a.createTracker(s),
    u = a.enter("strikethrough");
  let p = l.move("~~");
  return p += a.containerPhrasing(r, {
    ...l.current(),
    before: p,
    after: "~"
  }), p += l.move("~~"), u(), p;
}
function zur() {
  return "~";
}
var Bur,
  X4i = Te({
    "index.js"() {
      Bur = ["autolink", "destinationLiteral", "destinationRaw", "reference", "titleQuote", "titleApostrophe"], uMt.peek = zur, i(Lur, "gfmStrikethroughFromMarkdown"), i(Dur, "gfmStrikethroughToMarkdown"), i(Fur, "enterStrikethrough"), i(Our, "exitStrikethrough"), i(uMt, "handleDelete"), i(zur, "peekDelete");
    }
  }),
  Y4i = Te({
    "index.js"() {
      X4i();
    }
  });
function qur(r, e = {}) {
  const a = (e.align || []).concat(),
    s = e.stringLength || Gur,
    l = [],
    u = [],
    p = [],
    m = [];
  let b = 0,
    g = -1;
  for (; ++g < r.length;) {
    const E = [],
      A = [];
    let $ = -1;
    for (r[g].length > b && (b = r[g].length); ++$ < r[g].length;) {
      const I = Uur(r[g][$]);
      if (e.alignDelimiters !== !1) {
        const R = s(I);
        A[$] = R, (m[$] === void 0 || R > m[$]) && (m[$] = R);
      }
      E.push(I);
    }
    u[g] = E, p[g] = A;
  }
  let _ = -1;
  if (typeof a == "object" && "length" in a) for (; ++_ < b;) l[_] = dMt(a[_]);else {
    const E = dMt(a);
    for (; ++_ < b;) l[_] = E;
  }
  _ = -1;
  const k = [],
    x = [];
  for (; ++_ < b;) {
    const E = l[_];
    let A = "",
      $ = "";
    E === 99 ? (A = ":", $ = ":") : E === 108 ? A = ":" : E === 114 && ($ = ":");
    let I = e.alignDelimiters === !1 ? 1 : Math.max(1, m[_] - A.length - $.length);
    const R = A + "-".repeat(I) + $;
    e.alignDelimiters !== !1 && (I = A.length + I + $.length, I > m[_] && (m[_] = I), x[_] = I), k[_] = R;
  }
  u.splice(1, 0, k), p.splice(1, 0, x), g = -1;
  const C = [];
  for (; ++g < u.length;) {
    const E = u[g],
      A = p[g];
    _ = -1;
    const $ = [];
    for (; ++_ < b;) {
      const I = E[_] || "";
      let R = "",
        M = "";
      if (e.alignDelimiters !== !1) {
        const P = m[_] - (A[_] || 0),
          j = l[_];
        j === 114 ? R = " ".repeat(P) : j === 99 ? P % 2 ? (R = " ".repeat(P / 2 + .5), M = " ".repeat(P / 2 - .5)) : (R = " ".repeat(P / 2), M = R) : M = " ".repeat(P);
      }
      e.delimiterStart !== !1 && !_ && $.push("|"), e.padding !== !1 && !(e.alignDelimiters === !1 && I === "") && (e.delimiterStart !== !1 || _) && $.push(" "), e.alignDelimiters !== !1 && $.push(R), $.push(I), e.alignDelimiters !== !1 && $.push(M), e.padding !== !1 && $.push(" "), (e.delimiterEnd !== !1 || _ !== b - 1) && $.push("|");
    }
    C.push(e.delimiterEnd === !1 ? $.join("").replace(/ +$/, "") : $.join(""));
  }
  return C.join(`
`);
}
function Uur(r) {
  return r == null ? "" : String(r);
}
function Gur(r) {
  return r.length;
}
function dMt(r) {
  const e = typeof r == "string" ? r.codePointAt(0) : 0;
  return e === 67 || e === 99 ? 99 : e === 76 || e === 108 ? 108 : e === 82 || e === 114 ? 114 : 0;
}
var J4i = Te({
  "index.js"() {
    i(qur, "markdownTable"), i(Uur, "serialize"), i(Gur, "defaultStringLength"), i(dMt, "toAlignment");
  }
});
function Wur(r, e, a, s) {
  const l = a.enter("blockquote"),
    u = a.createTracker(s);
  u.move("> "), u.shift(2);
  const p = a.indentLines(a.containerFlow(r, u.current()), Hur);
  return l(), p;
}
function Hur(r, e, a) {
  return ">" + (a ? "" : " ") + r;
}
var Q4i = Te({
  "blockquote.js"() {
    i(Wur, "blockquote"), i(Hur, "map");
  }
});
function Vur(r, e) {
  return pMt(r, e.inConstruct, !0) && !pMt(r, e.notInConstruct, !1);
}
function pMt(r, e, a) {
  if (typeof e == "string" && (e = [e]), !e || e.length === 0) return a;
  let s = -1;
  for (; ++s < e.length;) if (r.includes(e[s])) return !0;
  return !1;
}
var e6i = Te({
  "pattern-in-scope.js"() {
    i(Vur, "patternInScope"), i(pMt, "listInScope");
  }
});
function mMt(r, e, a, s) {
  let l = -1;
  for (; ++l < a.unsafe.length;) if (a.unsafe[l].character === `
` && Vur(a.stack, a.unsafe[l])) return /[ \t]/.test(s.before) ? "" : " ";
  return `\\
`;
}
var t6i = Te({
  "break.js"() {
    e6i(), i(mMt, "hardBreak");
  }
});
function fMt(r, e) {
  const a = String(r);
  let s = a.indexOf(e),
    l = s,
    u = 0,
    p = 0;
  if (typeof e != "string") throw new TypeError("Expected substring");
  for (; s !== -1;) s === l ? ++u > p && (p = u) : u = 1, l = s + e.length, s = a.indexOf(e, l);
  return p;
}
var Zur = Te({
  "index.js"() {
    i(fMt, "longestStreak");
  }
});
function Kur(r, e) {
  return !!(e.options.fences === !1 && r.value && !r.lang && /[^ \r\n]/.test(r.value) && !/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(r.value));
}
var n6i = Te({
  "format-code-as-indented.js"() {
    i(Kur, "formatCodeAsIndented");
  }
});
function Xur(r) {
  const e = r.options.fence || "`";
  if (e !== "`" && e !== "~") throw new Error("Cannot serialize code with `" + e + "` for `options.fence`, expected `` ` `` or `~`");
  return e;
}
var r6i = Te({
  "check-fence.js"() {
    i(Xur, "checkFence");
  }
});
function Yur(r, e, a, s) {
  const l = Xur(a),
    u = r.value || "",
    p = l === "`" ? "GraveAccent" : "Tilde";
  if (Kur(r, a)) {
    const k = a.enter("codeIndented"),
      x = a.indentLines(u, Jur);
    return k(), x;
  }
  const m = a.createTracker(s),
    b = l.repeat(Math.max(fMt(u, l) + 1, 3)),
    g = a.enter("codeFenced");
  let _ = m.move(b);
  if (r.lang) {
    const k = a.enter(`codeFencedLang${p}`);
    _ += m.move(a.safe(r.lang, {
      before: _,
      after: " ",
      encode: ["`"],
      ...m.current()
    })), k();
  }
  if (r.lang && r.meta) {
    const k = a.enter(`codeFencedMeta${p}`);
    _ += m.move(" "), _ += m.move(a.safe(r.meta, {
      before: _,
      after: `
`,
      encode: ["`"],
      ...m.current()
    })), k();
  }
  return _ += m.move(`
`), u && (_ += m.move(u + `
`)), _ += m.move(b), g(), _;
}
function Jur(r, e, a) {
  return (a ? "" : "    ") + r;
}
var i6i = Te({
  "code.js"() {
    Zur(), n6i(), r6i(), i(Yur, "code"), i(Jur, "map");
  }
});
function cRe(r) {
  const e = r.options.quote || '"';
  if (e !== '"' && e !== "'") throw new Error("Cannot serialize title with `" + e + "` for `options.quote`, expected `\"`, or `'`");
  return e;
}
var hMt = Te({
  "check-quote.js"() {
    i(cRe, "checkQuote");
  }
});
function Qur(r, e, a, s) {
  const l = cRe(a),
    u = l === '"' ? "Quote" : "Apostrophe",
    p = a.enter("definition");
  let m = a.enter("label");
  const b = a.createTracker(s);
  let g = b.move("[");
  return g += b.move(a.safe(a.associationId(r), {
    before: g,
    after: "]",
    ...b.current()
  })), g += b.move("]: "), m(), !r.url || /[\0- \u007F]/.test(r.url) ? (m = a.enter("destinationLiteral"), g += b.move("<"), g += b.move(a.safe(r.url, {
    before: g,
    after: ">",
    ...b.current()
  })), g += b.move(">")) : (m = a.enter("destinationRaw"), g += b.move(a.safe(r.url, {
    before: g,
    after: r.title ? " " : `
`,
    ...b.current()
  }))), m(), r.title && (m = a.enter(`title${u}`), g += b.move(" " + l), g += b.move(a.safe(r.title, {
    before: g,
    after: l,
    ...b.current()
  })), g += b.move(l), m()), p(), g;
}
var a6i = Te({
  "definition.js"() {
    hMt(), i(Qur, "definition");
  }
});
function edr(r) {
  const e = r.options.emphasis || "*";
  if (e !== "*" && e !== "_") throw new Error("Cannot serialize emphasis with `" + e + "` for `options.emphasis`, expected `*`, or `_`");
  return e;
}
var o6i = Te({
  "check-emphasis.js"() {
    i(edr, "checkEmphasis");
  }
});
function xJ(r) {
  return "&#x" + r.toString(16).toUpperCase() + ";";
}
var gMt = Te({
  "encode-character-reference.js"() {
    i(xJ, "encodeCharacterReference");
  }
});
function BB(r) {
  if (r === null || ip(r) || bP(r)) return 1;
  if (Kfe(r)) return 2;
}
var bMt = Te({
  "index.js"() {
    Zl(), i(BB, "classifyCharacter");
  }
});
function Yfe(r, e, a) {
  const s = BB(r),
    l = BB(e);
  return s === void 0 ? l === void 0 ? a === "_" ? {
    inside: !0,
    outside: !0
  } : {
    inside: !1,
    outside: !1
  } : l === 1 ? {
    inside: !0,
    outside: !0
  } : {
    inside: !1,
    outside: !0
  } : s === 1 ? l === void 0 ? {
    inside: !1,
    outside: !1
  } : l === 1 ? {
    inside: !0,
    outside: !0
  } : {
    inside: !1,
    outside: !1
  } : l === void 0 ? {
    inside: !1,
    outside: !1
  } : l === 1 ? {
    inside: !0,
    outside: !1
  } : {
    inside: !1,
    outside: !1
  };
}
var tdr = Te({
  "encode-info.js"() {
    bMt(), i(Yfe, "encodeInfo");
  }
});
function yMt(r, e, a, s) {
  const l = edr(a),
    u = a.enter("emphasis"),
    p = a.createTracker(s),
    m = p.move(l);
  let b = p.move(a.containerPhrasing(r, {
    after: l,
    before: m,
    ...p.current()
  }));
  const g = b.charCodeAt(0),
    _ = Yfe(s.before.charCodeAt(s.before.length - 1), g, l);
  _.inside && (b = xJ(g) + b.slice(1));
  const k = b.charCodeAt(b.length - 1),
    x = Yfe(s.after.charCodeAt(0), k, l);
  x.inside && (b = b.slice(0, -1) + xJ(k));
  const C = p.move(l);
  return u(), a.attentionEncodeSurroundingInfo = {
    after: x.outside,
    before: _.outside
  }, m + b + C;
}
function ndr(r, e, a) {
  return a.options.emphasis || "*";
}
var s6i = Te({
  "emphasis.js"() {
    o6i(), gMt(), tdr(), yMt.peek = ndr, i(yMt, "emphasis"), i(ndr, "emphasisPeek");
  }
});
function lRe(r, e) {
  const a = e || idr,
    s = typeof a.includeImageAlt == "boolean" ? a.includeImageAlt : !0,
    l = typeof a.includeHtml == "boolean" ? a.includeHtml : !0;
  return wMt(r, s, l);
}
function wMt(r, e, a) {
  if (rdr(r)) {
    if ("value" in r) return r.type === "html" && !a ? "" : r.value;
    if (e && "alt" in r && r.alt) return r.alt;
    if ("children" in r) return _Mt(r.children, e, a);
  }
  return Array.isArray(r) ? _Mt(r, e, a) : "";
}
function _Mt(r, e, a) {
  const s = [];
  let l = -1;
  for (; ++l < r.length;) s[l] = wMt(r[l], e, a);
  return s.join("");
}
function rdr(r) {
  return !!(r && typeof r == "object");
}