var hgf = W({
    "create-h.js"() {
      I(), IDi(), xDi(), agf(), dTn(), ZCs();
    }
  }),
  jIl,
  pgf = W({
    "svg-case-sensitive-tag-names.js"() {
      I(), jIl = ["altGlyph", "altGlyphDef", "altGlyphItem", "animateColor", "animateMotion", "animateTransform", "clipPath", "feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "foreignObject", "glyphRef", "linearGradient", "radialGradient", "solidColor", "textArea", "textPath"];
    }
  }),
  a0s,
  c0s,
  VIl = W({
    "index.js"() {
      I(), Z4t(), hgf(), pgf(), a0s = WIl(mbt, "div"), c0s = WIl(G0e, "g", jIl);
    }
  });
function mgf(e) {
  const t = String(e),
    n = [];
  return {
    toOffset: r,
    toPoint: i
  };
  function i(s) {
    if (typeof s == "number" && s > -1 && s <= t.length) {
      let o = 0;
      for (;;) {
        let a = n[o];
        if (a === void 0) {
          const c = qIl(t, n[o - 1]);
          a = c === -1 ? t.length + 1 : c + 1, n[o] = a;
        }
        if (a > s) return {
          line: o + 1,
          column: s - (o > 0 ? n[o - 1] : 0) + 1,
          offset: s
        };
        o++;
      }
    }
  }
  function r(s) {
    if (s && typeof s.line == "number" && typeof s.column == "number" && !Number.isNaN(s.line) && !Number.isNaN(s.column)) {
      for (; n.length < s.line;) {
        const a = n[n.length - 1],
          c = qIl(t, a),
          l = c === -1 ? t.length + 1 : c + 1;
        if (a === l) break;
        n.push(l);
      }
      const o = (s.line > 1 ? n[s.line - 2] : 0) + s.column - 1;
      if (o < n[s.line - 1]) return o;
    }
  }
}
function qIl(e, t) {
  const n = e.indexOf("\r", t),
    i = e.indexOf(`
`, t);
  return i === -1 ? n : n === -1 || n + 1 === i ? i : n < i ? n : i;
}
var ggf = W({
    "index.js"() {
      I();
    }
  }),
  j0e,
  ADi = W({
    "index.js"() {
      I(), j0e = {
        html: "http://www.w3.org/1999/xhtml",
        mathml: "http://www.w3.org/1998/Math/MathML",
        svg: "http://www.w3.org/2000/svg",
        xlink: "http://www.w3.org/1999/xlink",
        xml: "http://www.w3.org/XML/1998/namespace",
        xmlns: "http://www.w3.org/2000/xmlns/"
      };
    }
  });
function fgf(e, t) {
  const n = t || {};
  return l0s({
    file: n.file || void 0,
    location: !1,
    schema: n.space === "svg" ? G0e : mbt,
    verbose: n.verbose || !1
  }, e);
}
function l0s(e, t) {
  let n;
  switch (t.nodeName) {
    case "#comment":
      {
        const i = t;
        return n = {
          type: "comment",
          value: i.data
        }, RDi(e, i, n), n;
      }
    case "#document":
    case "#document-fragment":
      {
        const i = t,
          r = "mode" in i ? i.mode === "quirks" || i.mode === "limited-quirks" : !1;
        if (n = {
          type: "root",
          children: zIl(e, t.childNodes),
          data: {
            quirksMode: r
          }
        }, e.file && e.location) {
          const s = String(e.file),
            o = mgf(s),
            a = o.toPoint(0),
            c = o.toPoint(s.length);
          n.position = {
            start: a,
            end: c
          };
        }
        return n;
      }
    case "#documentType":
      {
        const i = t;
        return n = {
          type: "doctype"
        }, RDi(e, i, n), n;
      }
    case "#text":
      {
        const i = t;
        return n = {
          type: "text",
          value: i.value
        }, RDi(e, i, n), n;
      }
    default:
      return n = vgf(e, t), n;
  }
}
function zIl(e, t) {
  let n = -1;
  const i = [];
  for (; ++n < t.length;) {
    const r = l0s(e, t[n]);
    i.push(r);
  }
  return i;
}
function vgf(e, t) {
  const n = e.schema;
  e.schema = t.namespaceURI === j0e.svg ? G0e : mbt;
  let i = -1;
  const r = {};
  for (; ++i < t.attrs.length;) {
    const a = t.attrs[i],
      c = (a.prefix ? a.prefix + ":" : "") + a.name;
    u0s.call(YIl, c) || (r[c] = a.value);
  }
  const o = (e.schema.space === "svg" ? c0s : a0s)(t.tagName, r, zIl(e, t.childNodes));
  if (RDi(e, t, o), o.tagName === "template") {
    const a = t,
      c = a.sourceCodeLocation,
      l = c && c.startTag && Q4t(c.startTag),
      u = c && c.endTag && Q4t(c.endTag),
      h = l0s(e, a.content);
    l && u && e.file && (h.position = {
      start: l.end,
      end: u.start
    }), o.content = h;
  }
  return e.schema = n, o;
}
function RDi(e, t, n) {
  if ("sourceCodeLocation" in t && t.sourceCodeLocation && e.file) {
    const i = _gf(e, n, t.sourceCodeLocation);
    i && (e.location = !0, n.position = i);
  }
}
function _gf(e, t, n) {
  const i = Q4t(n);
  if (t.type === "element") {
    const r = t.children[t.children.length - 1];
    if (i && !n.endTag && r && r.position && r.position.end && (i.end = Object.assign({}, r.position.end)), e.verbose) {
      const s = {};
      let o;
      if (n.attrs) for (o in n.attrs) u0s.call(n.attrs, o) && (s[uTn(e.schema, o).property] = Q4t(n.attrs[o]));
      n.startTag;
      const a = Q4t(n.startTag),
        c = n.endTag ? Q4t(n.endTag) : void 0,
        l = {
          opening: a
        };
      c && (l.closing = c), l.properties = s, t.data = {
        position: l
      };
    }
  }
  return i;
}
function Q4t(e) {
  const t = KIl({
      line: e.startLine,
      column: e.startCol,
      offset: e.startOffset
    }),
    n = KIl({
      line: e.endLine,
      column: e.endCol,
      offset: e.endOffset
    });
  return t || n ? {
    start: t,
    end: n
  } : void 0;
}
function KIl(e) {
  return e.line && e.column ? e : void 0;
}
var u0s,
  YIl,
  bgf = W({
    "index.js"() {
      I(), FDe(), Z4t(), ADi(), ggf(), VIl(), dTn(), u0s = {}.hasOwnProperty, YIl = Object.prototype;
    }
  });
function d0s(e, t) {
  const n = t || {};
  function i(r, ...s) {
    let o = i.invalid;
    const a = i.handlers;
    if (r && h0s.call(r, e)) {
      const c = String(r[e]);
      o = h0s.call(a, c) ? a[c] : i.unknown;
    }
    if (o) return o.call(this, r, ...s);
  }
  return i.handlers = n.handlers || {}, i.invalid = n.invalid, i.unknown = n.unknown, i;
}
var h0s,
  p0s = W({
    "index.js"() {
      I(), h0s = {}.hasOwnProperty;
    }
  });
function ygf(e, t) {
  const i = (t || XIl).space;
  return g0s(e, i === "svg" ? G0e : mbt);
}
function Sgf(e, t) {
  const n = {
    nodeName: "#document",
    mode: (e.data || {}).quirksMode ? "quirks" : "no-quirks",
    childNodes: []
  };
  return n.childNodes = m0s(e.children, n, t), J4t(e, n), n;
}
function kgf(e, t) {
  const n = {
    nodeName: "#document-fragment",
    childNodes: []
  };
  return n.childNodes = m0s(e.children, n, t), J4t(e, n), n;
}
function wgf(e) {
  const t = {
    nodeName: "#documentType",
    name: "html",
    publicId: "",
    systemId: "",
    parentNode: null
  };
  return J4t(e, t), t;
}
function Cgf(e) {
  const t = {
    nodeName: "#text",
    value: e.value,
    parentNode: null
  };
  return J4t(e, t), t;
}
function Tgf(e) {
  const t = {
    nodeName: "#comment",
    data: e.value,
    parentNode: null
  };
  return J4t(e, t), t;
}
function Egf(e, t) {
  const n = t;
  let i = n;
  e.type === "element" && e.tagName.toLowerCase() === "svg" && n.space === "html" && (i = G0e);
  const r = [];
  let s;
  if (e.properties) {
    for (s in e.properties) if (s !== "children" && ZIl.call(e.properties, s)) {
      const c = Igf(i, s, e.properties[s]);
      c && r.push(c);
    }
  }
  const o = i.space;
  const a = {
    nodeName: e.tagName,
    tagName: e.tagName,
    attrs: r,
    namespaceURI: j0e[o],
    childNodes: [],
    parentNode: null
  };
  return a.childNodes = m0s(e.children, a, i), J4t(e, a), e.tagName === "template" && e.content && (a.content = kgf(e.content, i)), a;
}
function Igf(e, t, n) {
  const i = uTn(e, t);
  if (n === !1 || n === null || n === void 0 || typeof n == "number" && Number.isNaN(n) || !n && i.boolean) return;
  Array.isArray(n) && (n = i.commaSeparated ? i0s(n) : s0s(n));
  const r = {
    name: i.attribute,
    value: n === !0 ? "" : String(n)
  };
  if (i.space && i.space !== "html" && i.space !== "svg") {
    const s = r.name.indexOf(":");
    s < 0 ? r.prefix = "" : (r.name = r.name.slice(s + 1), r.prefix = i.attribute.slice(0, s)), r.namespace = j0e[i.space];
  }
  return r;
}
function m0s(e, t, n) {
  let i = -1;
  const r = [];
  if (e) for (; ++i < e.length;) {
    const s = g0s(e[i], n);
    s.parentNode = t, r.push(s);
  }
  return r;
}
function J4t(e, t) {
  const n = e.position;
  n && n.start && n.end && (n.start.offset, n.end.offset, t.sourceCodeLocation = {
    startLine: n.start.line,
    startCol: n.start.column,
    startOffset: n.start.offset,
    endLine: n.end.line,
    endCol: n.end.column,
    endOffset: n.end.offset
  });
}
var XIl,
  ZIl,
  g0s,
  xgf = W({
    "index.js"() {
      I(), IDi(), FDe(), Z4t(), xDi(), ADi(), p0s(), dTn(), XIl = {}, ZIl = {}.hasOwnProperty, g0s = d0s("type", {
        handlers: {
          root: Sgf,
          element: Egf,
          text: Cgf,
          comment: Tgf,
          doctype: wgf
        }
      });
    }
  }),
  f0s,
  QIl = W({
    "index.js"() {
      I(), f0s = ["area", "base", "basefont", "bgsound", "br", "col", "command", "embed", "frame", "hr", "image", "img", "input", "keygen", "link", "meta", "param", "source", "track", "wbr"];
    }
  });
function JIl(e) {
  return e >= 55296 && e <= 57343;
}
function Agf(e) {
  return e >= 56320 && e <= 57343;
}
function Rgf(e, t) {
  return (e - 55296) * 1024 + 9216 + t;
}
function exl(e) {
  return e !== 32 && e !== 10 && e !== 13 && e !== 9 && e !== 12 && e >= 1 && e <= 31 || e >= 127 && e <= 159;
}
function txl(e) {
  return e >= 64976 && e <= 65007 || nxl.has(e);
}
var nxl,
  T2,
  mr,
  Gee,
  v0s = W({
    "unicode.js"() {
      I(), nxl = new Set([65534, 65535, 131070, 131071, 196606, 196607, 262142, 262143, 327678, 327679, 393214, 393215, 458750, 458751, 524286, 524287, 589822, 589823, 655358, 655359, 720894, 720895, 786430, 786431, 851966, 851967, 917502, 917503, 983038, 983039, 1048574, 1048575, 1114110, 1114111]), T2 = "\uFFFD", (function (e) {
        e[e.EOF = -1] = "EOF", e[e.NULL = 0] = "NULL", e[e.TABULATION = 9] = "TABULATION", e[e.CARRIAGE_RETURN = 13] = "CARRIAGE_RETURN", e[e.LINE_FEED = 10] = "LINE_FEED", e[e.FORM_FEED = 12] = "FORM_FEED", e[e.SPACE = 32] = "SPACE", e[e.EXCLAMATION_MARK = 33] = "EXCLAMATION_MARK", e[e.QUOTATION_MARK = 34] = "QUOTATION_MARK", e[e.AMPERSAND = 38] = "AMPERSAND", e[e.APOSTROPHE = 39] = "APOSTROPHE", e[e.HYPHEN_MINUS = 45] = "HYPHEN_MINUS", e[e.SOLIDUS = 47] = "SOLIDUS", e[e.DIGIT_0 = 48] = "DIGIT_0", e[e.DIGIT_9 = 57] = "DIGIT_9", e[e.SEMICOLON = 59] = "SEMICOLON", e[e.LESS_THAN_SIGN = 60] = "LESS_THAN_SIGN", e[e.EQUALS_SIGN = 61] = "EQUALS_SIGN", e[e.GREATER_THAN_SIGN = 62] = "GREATER_THAN_SIGN", e[e.QUESTION_MARK = 63] = "QUESTION_MARK", e[e.LATIN_CAPITAL_A = 65] = "LATIN_CAPITAL_A", e[e.LATIN_CAPITAL_Z = 90] = "LATIN_CAPITAL_Z", e[e.RIGHT_SQUARE_BRACKET = 93] = "RIGHT_SQUARE_BRACKET", e[e.GRAVE_ACCENT = 96] = "GRAVE_ACCENT", e[e.LATIN_SMALL_A = 97] = "LATIN_SMALL_A", e[e.LATIN_SMALL_Z = 122] = "LATIN_SMALL_Z";
      })(mr || (mr = {})), Gee = {
        DASH_DASH: "--",
        CDATA_START: "[CDATA[",
        DOCTYPE: "doctype",
        SCRIPT: "script",
        PUBLIC: "public",
        SYSTEM: "system"
      };
    }
  }),
  ol,
  MDi = W({
    "error-codes.js"() {
      I(), (function (e) {
        e.controlCharacterInInputStream = "control-character-in-input-stream", e.noncharacterInInputStream = "noncharacter-in-input-stream", e.surrogateInInputStream = "surrogate-in-input-stream", e.nonVoidHtmlElementStartTagWithTrailingSolidus = "non-void-html-element-start-tag-with-trailing-solidus", e.endTagWithAttributes = "end-tag-with-attributes", e.endTagWithTrailingSolidus = "end-tag-with-trailing-solidus", e.unexpectedSolidusInTag = "unexpected-solidus-in-tag", e.unexpectedNullCharacter = "unexpected-null-character", e.unexpectedQuestionMarkInsteadOfTagName = "unexpected-question-mark-instead-of-tag-name", e.invalidFirstCharacterOfTagName = "invalid-first-character-of-tag-name", e.unexpectedEqualsSignBeforeAttributeName = "unexpected-equals-sign-before-attribute-name", e.missingEndTagName = "missing-end-tag-name", e.unexpectedCharacterInAttributeName = "unexpected-character-in-attribute-name", e.unknownNamedCharacterReference = "unknown-named-character-reference", e.missingSemicolonAfterCharacterReference = "missing-semicolon-after-character-reference", e.unexpectedCharacterAfterDoctypeSystemIdentifier = "unexpected-character-after-doctype-system-identifier", e.unexpectedCharacterInUnquotedAttributeValue = "unexpected-character-in-unquoted-attribute-value", e.eofBeforeTagName = "eof-before-tag-name", e.eofInTag = "eof-in-tag", e.missingAttributeValue = "missing-attribute-value", e.missingWhitespaceBetweenAttributes = "missing-whitespace-between-attributes", e.missingWhitespaceAfterDoctypePublicKeyword = "missing-whitespace-after-doctype-public-keyword", e.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers = "missing-whitespace-between-doctype-public-and-system-identifiers", e.missingWhitespaceAfterDoctypeSystemKeyword = "missing-whitespace-after-doctype-system-keyword", e.missingQuoteBeforeDoctypePublicIdentifier = "missing-quote-before-doctype-public-identifier", e.missingQuoteBeforeDoctypeSystemIdentifier = "missing-quote-before-doctype-system-identifier", e.missingDoctypePublicIdentifier = "missing-doctype-public-identifier", e.missingDoctypeSystemIdentifier = "missing-doctype-system-identifier", e.abruptDoctypePublicIdentifier = "abrupt-doctype-public-identifier", e.abruptDoctypeSystemIdentifier = "abrupt-doctype-system-identifier", e.cdataInHtmlContent = "cdata-in-html-content", e.incorrectlyOpenedComment = "incorrectly-opened-comment", e.eofInScriptHtmlCommentLikeText = "eof-in-script-html-comment-like-text", e.eofInDoctype = "eof-in-doctype", e.nestedComment = "nested-comment", e.abruptClosingOfEmptyComment = "abrupt-closing-of-empty-comment", e.eofInComment = "eof-in-comment", e.incorrectlyClosedComment = "incorrectly-closed-comment", e.eofInCdata = "eof-in-cdata", e.absenceOfDigitsInNumericCharacterReference = "absence-of-digits-in-numeric-character-reference", e.nullCharacterReference = "null-character-reference", e.surrogateCharacterReference = "surrogate-character-reference", e.characterReferenceOutsideUnicodeRange = "character-reference-outside-unicode-range", e.controlCharacterReference = "control-character-reference", e.noncharacterCharacterReference = "noncharacter-character-reference", e.missingWhitespaceBeforeDoctypeName = "missing-whitespace-before-doctype-name", e.missingDoctypeName = "missing-doctype-name", e.invalidCharacterSequenceAfterDoctypeName = "invalid-character-sequence-after-doctype-name", e.duplicateAttribute = "duplicate-attribute", e.nonConformingDoctype = "non-conforming-doctype", e.missingDoctype = "missing-doctype", e.misplacedDoctype = "misplaced-doctype", e.endTagWithoutMatchingOpenElement = "end-tag-without-matching-open-element", e.closingOfElementWithOpenChildElements = "closing-of-element-with-open-child-elements", e.disallowedContentInNoscriptInHead = "disallowed-content-in-noscript-in-head", e.openElementsLeftAfterEof = "open-elements-left-after-eof", e.abandonedHeadElementChild = "abandoned-head-element-child", e.misplacedStartTagForHeadElement = "misplaced-start-tag-for-head-element", e.nestedNoscriptInHead = "nested-noscript-in-head", e.eofInElementThatCanContainOnlyText = "eof-in-element-that-can-contain-only-text";
      })(ol || (ol = {}));
    }
  }),
  ixl,
  rxl,
  Mgf = W({
    "preprocessor.js"() {
      I(), v0s(), MDi(), ixl = 65536, rxl = class {
        constructor(e) {
          this.handler = e, this.html = "", this.pos = -1, this.lastGapPos = -2, this.gapStack = [], this.skipNextNewLine = !1, this.lastChunkWritten = !1, this.endOfChunkHit = !1, this.bufferWaterline = ixl, this.isEol = !1, this.lineStartPos = 0, this.droppedBufferSize = 0, this.line = 1, this.lastErrOffset = -1;
        }
        get col() {
          return this.pos - this.lineStartPos + +(this.lastGapPos !== this.pos);
        }
        get offset() {
          return this.droppedBufferSize + this.pos;
        }
        getError(e, t) {
          const {
              line: n,
              col: i,
              offset: r
            } = this,
            s = i + t,
            o = r + t;
          return {
            code: e,
            startLine: n,
            endLine: n,
            startCol: s,
            endCol: s,
            startOffset: o,
            endOffset: o
          };
        }
        _err(e) {
          this.handler.onParseError && this.lastErrOffset !== this.offset && (this.lastErrOffset = this.offset, this.handler.onParseError(this.getError(e, 0)));
        }
        _addGap() {
          this.gapStack.push(this.lastGapPos), this.lastGapPos = this.pos;
        }
        _processSurrogate(e) {
          if (this.pos !== this.html.length - 1) {
            const t = this.html.charCodeAt(this.pos + 1);
            if (Agf(t)) return this.pos++, this._addGap(), Rgf(e, t);
          } else if (!this.lastChunkWritten) return this.endOfChunkHit = !0, mr.EOF;
          return this._err(ol.surrogateInInputStream), e;
        }
        willDropParsedChunk() {
          return this.pos > this.bufferWaterline;
        }
        dropParsedChunk() {
          this.willDropParsedChunk() && (this.html = this.html.substring(this.pos), this.lineStartPos -= this.pos, this.droppedBufferSize += this.pos, this.pos = 0, this.lastGapPos = -2, this.gapStack.length = 0);
        }
        write(e, t) {
          this.html.length > 0 ? this.html += e : this.html = e, this.endOfChunkHit = !1, this.lastChunkWritten = t;
        }
        insertHtmlAtCurrentPos(e) {
          this.html = this.html.substring(0, this.pos + 1) + e + this.html.substring(this.pos + 1), this.endOfChunkHit = !1;
        }
        startsWith(e, t) {
          if (this.pos + e.length > this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, !1;
          if (t) return this.html.startsWith(e, this.pos);
          for (let n = 0; n < e.length; n++) if ((this.html.charCodeAt(this.pos + n) | 32) !== e.charCodeAt(n)) return !1;
          return !0;
        }
        peek(e) {
          const t = this.pos + e;
          if (t >= this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, mr.EOF;
          const n = this.html.charCodeAt(t);
          return n === mr.CARRIAGE_RETURN ? mr.LINE_FEED : n;
        }
        advance() {
          if (this.pos++, this.isEol && (this.isEol = !1, this.line++, this.lineStartPos = this.pos), this.pos >= this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, mr.EOF;
          let e = this.html.charCodeAt(this.pos);
          return e === mr.CARRIAGE_RETURN ? (this.isEol = !0, this.skipNextNewLine = !0, mr.LINE_FEED) : e === mr.LINE_FEED && (this.isEol = !0, this.skipNextNewLine) ? (this.line--, this.skipNextNewLine = !1, this._addGap(), this.advance()) : (this.skipNextNewLine = !1, JIl(e) && (e = this._processSurrogate(e)), this.handler.onParseError === null || e > 31 && e < 127 || e === mr.LINE_FEED || e === mr.CARRIAGE_RETURN || e > 159 && e < 64976 || this._checkForProblematicCharacters(e), e);
        }
        _checkForProblematicCharacters(e) {
          exl(e) ? this._err(ol.controlCharacterInInputStream) : txl(e) && this._err(ol.noncharacterInInputStream);
        }
        retreat(e) {
          for (this.pos -= e; this.pos < this.lastGapPos;) this.lastGapPos = this.gapStack.pop(), this.pos--;
          this.isEol = !1;
        }
      };
    }
  });
function sxl(e, t) {
  for (let n = e.attrs.length - 1; n >= 0; n--) if (e.attrs[n].name === t) return e.attrs[n].value;
  return null;
}