function For(r, e, a) {
  const s = DB(a);
  if (e.type === "element") {
    const l = e.children[e.children.length - 1];
    if (s && !a.endTag && l && l.position && l.position.end && (s.end = Object.assign({}, l.position.end)), r.verbose) {
      const u = {};
      let p;
      if (a.attrs) for (p in a.attrs) ZNt.call(a.attrs, p) && (u[cJ(r.schema, p).property] = DB(a.attrs[p]));
      a.startTag;
      const m = DB(a.startTag),
        b = a.endTag ? DB(a.endTag) : void 0,
        g = {
          opening: m
        };
      b && (g.closing = b), g.properties = u, e.data = {
        position: g
      };
    }
  }
  return s;
}
function DB(r) {
  const e = VNt({
      line: r.startLine,
      column: r.startCol,
      offset: r.startOffset
    }),
    a = VNt({
      line: r.endLine,
      column: r.endCol,
      offset: r.endOffset
    });
  return e || a ? {
    start: e,
    end: a
  } : void 0;
}
function VNt(r) {
  return r.line && r.column ? r : void 0;
}
var ZNt,
  Oor,
  v4i = Te({
    "index.js"() {
      qS(), Por(), LB(), _4i(), qNe(), ZNt = {}.hasOwnProperty, Oor = Object.prototype, i(Lor, "fromParse5"), i(UNe, "one"), i(HNt, "all"), i(Dor, "element"), i(Mfe, "patch"), i(For, "createLocation"), i(DB, "position"), i(VNt, "point");
    }
  }),
  k4i = Te({
    "index.js"() {
      v4i();
    }
  });
function GNe(r, e) {
  const a = e || {};
  function s(l, ...u) {
    let p = s.invalid;
    const m = s.handlers;
    if (l && KNt.call(l, r)) {
      const b = String(l[r]);
      p = KNt.call(m, b) ? m[b] : s.unknown;
    }
    if (p) return p.call(this, l, ...u);
  }
  return i(s, "one"), s.handlers = a.handlers || {}, s.invalid = a.invalid, s.unknown = a.unknown, s;
}
var KNt,
  XNt = Te({
    "index.js"() {
      KNt = {}.hasOwnProperty, i(GNe, "zwitch");
    }
  });
function zor(r, e) {
  const s = (e || Zor).space;
  return YNt(r, s === "svg" ? CC : jB);
}
function Bor(r, e) {
  const a = {
    nodeName: "#document",
    mode: (r.data || {}).quirksMode ? "quirks" : "no-quirks",
    childNodes: []
  };
  return a.childNodes = WNe(r.children, a, e), FB(r, a), a;
}
function qor(r, e) {
  const a = {
    nodeName: "#document-fragment",
    childNodes: []
  };
  return a.childNodes = WNe(r.children, a, e), FB(r, a), a;
}
function Uor(r) {
  const e = {
    nodeName: "#documentType",
    name: "html",
    publicId: "",
    systemId: "",
    parentNode: null
  };
  return FB(r, e), e;
}
function Gor(r) {
  const e = {
    nodeName: "#text",
    value: r.value,
    parentNode: null
  };
  return FB(r, e), e;
}
function Wor(r) {
  const e = {
    nodeName: "#comment",
    data: r.value,
    parentNode: null
  };
  return FB(r, e), e;
}
function Hor(r, e) {
  const a = e;
  let s = a;
  r.type === "element" && r.tagName.toLowerCase() === "svg" && a.space === "html" && (s = CC);
  const l = [];
  let u;
  if (r.properties) {
    for (u in r.properties) if (u !== "children" && Kor.call(r.properties, u)) {
      const b = Vor(s, u, r.properties[u]);
      b && l.push(b);
    }
  }
  const p = s.space;
  const m = {
    nodeName: r.tagName,
    tagName: r.tagName,
    attrs: l,
    namespaceURI: SC[p],
    childNodes: [],
    parentNode: null
  };
  return m.childNodes = WNe(r.children, m, s), FB(r, m), r.tagName === "template" && r.content && (m.content = qor(r.content, s)), m;
}
function Vor(r, e, a) {
  const s = cJ(r, e);
  if (a === !1 || a === null || a === void 0 || typeof a == "number" && Number.isNaN(a) || !a && s.boolean) return;
  Array.isArray(a) && (a = s.commaSeparated ? DNe(a) : ONe(a));
  const l = {
    name: s.attribute,
    value: a === !0 ? "" : String(a)
  };
  if (s.space && s.space !== "html" && s.space !== "svg") {
    const u = l.name.indexOf(":");
    u < 0 ? l.prefix = "" : (l.name = l.name.slice(u + 1), l.prefix = s.attribute.slice(0, u)), l.namespace = SC[s.space];
  }
  return l;
}
function WNe(r, e, a) {
  let s = -1;
  const l = [];
  if (r) for (; ++s < r.length;) {
    const u = YNt(r[s], a);
    u.parentNode = e, l.push(u);
  }
  return l;
}
function FB(r, e) {
  const a = r.position;
  a && a.start && a.end && (a.start.offset, a.end.offset, e.sourceCodeLocation = {
    startLine: a.start.line,
    startCol: a.start.column,
    startOffset: a.start.offset,
    endLine: a.end.line,
    endCol: a.end.column,
    endOffset: a.end.offset
  });
}
var Zor,
  Kor,
  YNt,
  x4i = Te({
    "index.js"() {
      FNe(), qS(), LB(), zNe(), qNe(), XNt(), Zor = {}, Kor = {}.hasOwnProperty, YNt = GNe("type", {
        handlers: {
          root: Bor,
          element: Hor,
          text: Gor,
          comment: Wor,
          doctype: Uor
        }
      }), i(zor, "toParse5"), i(Bor, "root"), i(qor, "fragment"), i(Uor, "doctype"), i(Gor, "text"), i(Wor, "comment"), i(Hor, "element"), i(Vor, "createProperty"), i(WNe, "all"), i(FB, "patch");
    }
  }),
  C4i = Te({
    "index.js"() {
      x4i();
    }
  }),
  JNt,
  Xor = Te({
    "index.js"() {
      JNt = ["area", "base", "basefont", "bgsound", "br", "col", "command", "embed", "frame", "hr", "image", "img", "input", "keygen", "link", "meta", "param", "source", "track", "wbr"];
    }
  });
function QNt(r) {
  return r >= 55296 && r <= 57343;
}
function Yor(r) {
  return r >= 56320 && r <= 57343;
}
function Jor(r, e) {
  return (r - 55296) * 1024 + 9216 + e;
}
function eRt(r) {
  return r !== 32 && r !== 10 && r !== 13 && r !== 9 && r !== 12 && r >= 1 && r <= 31 || r >= 127 && r <= 159;
}
function tRt(r) {
  return r >= 64976 && r <= 65007 || Qor.has(r);
}
var Qor,
  dm,
  $t,
  bw,
  nRt = Te({
    "unicode.js"() {
      Qor = new Set([65534, 65535, 131070, 131071, 196606, 196607, 262142, 262143, 327678, 327679, 393214, 393215, 458750, 458751, 524286, 524287, 589822, 589823, 655358, 655359, 720894, 720895, 786430, 786431, 851966, 851967, 917502, 917503, 983038, 983039, 1048574, 1048575, 1114110, 1114111]), dm = "\uFFFD", (function (r) {
        r[r.EOF = -1] = "EOF", r[r.NULL = 0] = "NULL", r[r.TABULATION = 9] = "TABULATION", r[r.CARRIAGE_RETURN = 13] = "CARRIAGE_RETURN", r[r.LINE_FEED = 10] = "LINE_FEED", r[r.FORM_FEED = 12] = "FORM_FEED", r[r.SPACE = 32] = "SPACE", r[r.EXCLAMATION_MARK = 33] = "EXCLAMATION_MARK", r[r.QUOTATION_MARK = 34] = "QUOTATION_MARK", r[r.AMPERSAND = 38] = "AMPERSAND", r[r.APOSTROPHE = 39] = "APOSTROPHE", r[r.HYPHEN_MINUS = 45] = "HYPHEN_MINUS", r[r.SOLIDUS = 47] = "SOLIDUS", r[r.DIGIT_0 = 48] = "DIGIT_0", r[r.DIGIT_9 = 57] = "DIGIT_9", r[r.SEMICOLON = 59] = "SEMICOLON", r[r.LESS_THAN_SIGN = 60] = "LESS_THAN_SIGN", r[r.EQUALS_SIGN = 61] = "EQUALS_SIGN", r[r.GREATER_THAN_SIGN = 62] = "GREATER_THAN_SIGN", r[r.QUESTION_MARK = 63] = "QUESTION_MARK", r[r.LATIN_CAPITAL_A = 65] = "LATIN_CAPITAL_A", r[r.LATIN_CAPITAL_Z = 90] = "LATIN_CAPITAL_Z", r[r.RIGHT_SQUARE_BRACKET = 93] = "RIGHT_SQUARE_BRACKET", r[r.GRAVE_ACCENT = 96] = "GRAVE_ACCENT", r[r.LATIN_SMALL_A = 97] = "LATIN_SMALL_A", r[r.LATIN_SMALL_Z = 122] = "LATIN_SMALL_Z";
      })($t || ($t = {})), bw = {
        DASH_DASH: "--",
        CDATA_START: "[CDATA[",
        DOCTYPE: "doctype",
        SCRIPT: "script",
        PUBLIC: "public",
        SYSTEM: "system"
      }, i(QNt, "isSurrogate"), i(Yor, "isSurrogatePair"), i(Jor, "getSurrogatePairCodePoint"), i(eRt, "isControlCodePoint"), i(tRt, "isUndefinedCodePoint");
    }
  }),
  kr,
  HNe = Te({
    "error-codes.js"() {
      (function (r) {
        r.controlCharacterInInputStream = "control-character-in-input-stream", r.noncharacterInInputStream = "noncharacter-in-input-stream", r.surrogateInInputStream = "surrogate-in-input-stream", r.nonVoidHtmlElementStartTagWithTrailingSolidus = "non-void-html-element-start-tag-with-trailing-solidus", r.endTagWithAttributes = "end-tag-with-attributes", r.endTagWithTrailingSolidus = "end-tag-with-trailing-solidus", r.unexpectedSolidusInTag = "unexpected-solidus-in-tag", r.unexpectedNullCharacter = "unexpected-null-character", r.unexpectedQuestionMarkInsteadOfTagName = "unexpected-question-mark-instead-of-tag-name", r.invalidFirstCharacterOfTagName = "invalid-first-character-of-tag-name", r.unexpectedEqualsSignBeforeAttributeName = "unexpected-equals-sign-before-attribute-name", r.missingEndTagName = "missing-end-tag-name", r.unexpectedCharacterInAttributeName = "unexpected-character-in-attribute-name", r.unknownNamedCharacterReference = "unknown-named-character-reference", r.missingSemicolonAfterCharacterReference = "missing-semicolon-after-character-reference", r.unexpectedCharacterAfterDoctypeSystemIdentifier = "unexpected-character-after-doctype-system-identifier", r.unexpectedCharacterInUnquotedAttributeValue = "unexpected-character-in-unquoted-attribute-value", r.eofBeforeTagName = "eof-before-tag-name", r.eofInTag = "eof-in-tag", r.missingAttributeValue = "missing-attribute-value", r.missingWhitespaceBetweenAttributes = "missing-whitespace-between-attributes", r.missingWhitespaceAfterDoctypePublicKeyword = "missing-whitespace-after-doctype-public-keyword", r.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers = "missing-whitespace-between-doctype-public-and-system-identifiers", r.missingWhitespaceAfterDoctypeSystemKeyword = "missing-whitespace-after-doctype-system-keyword", r.missingQuoteBeforeDoctypePublicIdentifier = "missing-quote-before-doctype-public-identifier", r.missingQuoteBeforeDoctypeSystemIdentifier = "missing-quote-before-doctype-system-identifier", r.missingDoctypePublicIdentifier = "missing-doctype-public-identifier", r.missingDoctypeSystemIdentifier = "missing-doctype-system-identifier", r.abruptDoctypePublicIdentifier = "abrupt-doctype-public-identifier", r.abruptDoctypeSystemIdentifier = "abrupt-doctype-system-identifier", r.cdataInHtmlContent = "cdata-in-html-content", r.incorrectlyOpenedComment = "incorrectly-opened-comment", r.eofInScriptHtmlCommentLikeText = "eof-in-script-html-comment-like-text", r.eofInDoctype = "eof-in-doctype", r.nestedComment = "nested-comment", r.abruptClosingOfEmptyComment = "abrupt-closing-of-empty-comment", r.eofInComment = "eof-in-comment", r.incorrectlyClosedComment = "incorrectly-closed-comment", r.eofInCdata = "eof-in-cdata", r.absenceOfDigitsInNumericCharacterReference = "absence-of-digits-in-numeric-character-reference", r.nullCharacterReference = "null-character-reference", r.surrogateCharacterReference = "surrogate-character-reference", r.characterReferenceOutsideUnicodeRange = "character-reference-outside-unicode-range", r.controlCharacterReference = "control-character-reference", r.noncharacterCharacterReference = "noncharacter-character-reference", r.missingWhitespaceBeforeDoctypeName = "missing-whitespace-before-doctype-name", r.missingDoctypeName = "missing-doctype-name", r.invalidCharacterSequenceAfterDoctypeName = "invalid-character-sequence-after-doctype-name", r.duplicateAttribute = "duplicate-attribute", r.nonConformingDoctype = "non-conforming-doctype", r.missingDoctype = "missing-doctype", r.misplacedDoctype = "misplaced-doctype", r.endTagWithoutMatchingOpenElement = "end-tag-without-matching-open-element", r.closingOfElementWithOpenChildElements = "closing-of-element-with-open-child-elements", r.disallowedContentInNoscriptInHead = "disallowed-content-in-noscript-in-head", r.openElementsLeftAfterEof = "open-elements-left-after-eof", r.abandonedHeadElementChild = "abandoned-head-element-child", r.misplacedStartTagForHeadElement = "misplaced-start-tag-for-head-element", r.nestedNoscriptInHead = "nested-noscript-in-head", r.eofInElementThatCanContainOnlyText = "eof-in-element-that-can-contain-only-text";
      })(kr || (kr = {}));
    }
  }),
  esr,
  rRt,
  tsr,
  S4i = Te({
    "preprocessor.js"() {
      nRt(), HNe(), esr = 65536, rRt = class {
        constructor(e) {
          this.handler = e, this.html = "", this.pos = -1, this.lastGapPos = -2, this.gapStack = [], this.skipNextNewLine = !1, this.lastChunkWritten = !1, this.endOfChunkHit = !1, this.bufferWaterline = esr, this.isEol = !1, this.lineStartPos = 0, this.droppedBufferSize = 0, this.line = 1, this.lastErrOffset = -1;
        }
        get col() {
          return this.pos - this.lineStartPos + +(this.lastGapPos !== this.pos);
        }
        get offset() {
          return this.droppedBufferSize + this.pos;
        }
        getError(e, a) {
          const {
              line: s,
              col: l,
              offset: u
            } = this,
            p = l + a,
            m = u + a;
          return {
            code: e,
            startLine: s,
            endLine: s,
            startCol: p,
            endCol: p,
            startOffset: m,
            endOffset: m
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
            const a = this.html.charCodeAt(this.pos + 1);
            if (Yor(a)) return this.pos++, this._addGap(), Jor(e, a);
          } else if (!this.lastChunkWritten) return this.endOfChunkHit = !0, $t.EOF;
          return this._err(kr.surrogateInInputStream), e;
        }
        willDropParsedChunk() {
          return this.pos > this.bufferWaterline;
        }
        dropParsedChunk() {
          this.willDropParsedChunk() && (this.html = this.html.substring(this.pos), this.lineStartPos -= this.pos, this.droppedBufferSize += this.pos, this.pos = 0, this.lastGapPos = -2, this.gapStack.length = 0);
        }
        write(e, a) {
          this.html.length > 0 ? this.html += e : this.html = e, this.endOfChunkHit = !1, this.lastChunkWritten = a;
        }
        insertHtmlAtCurrentPos(e) {
          this.html = this.html.substring(0, this.pos + 1) + e + this.html.substring(this.pos + 1), this.endOfChunkHit = !1;
        }
        startsWith(e, a) {
          if (this.pos + e.length > this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, !1;
          if (a) return this.html.startsWith(e, this.pos);
          for (let s = 0; s < e.length; s++) if ((this.html.charCodeAt(this.pos + s) | 32) !== e.charCodeAt(s)) return !1;
          return !0;
        }
        peek(e) {
          const a = this.pos + e;
          if (a >= this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, $t.EOF;
          const s = this.html.charCodeAt(a);
          return s === $t.CARRIAGE_RETURN ? $t.LINE_FEED : s;
        }
        advance() {
          if (this.pos++, this.isEol && (this.isEol = !1, this.line++, this.lineStartPos = this.pos), this.pos >= this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, $t.EOF;
          let e = this.html.charCodeAt(this.pos);
          return e === $t.CARRIAGE_RETURN ? (this.isEol = !0, this.skipNextNewLine = !0, $t.LINE_FEED) : e === $t.LINE_FEED && (this.isEol = !0, this.skipNextNewLine) ? (this.line--, this.skipNextNewLine = !1, this._addGap(), this.advance()) : (this.skipNextNewLine = !1, QNt(e) && (e = this._processSurrogate(e)), this.handler.onParseError === null || e > 31 && e < 127 || e === $t.LINE_FEED || e === $t.CARRIAGE_RETURN || e > 159 && e < 64976 || this._checkForProblematicCharacters(e), e);
        }
        _checkForProblematicCharacters(e) {
          eRt(e) ? this._err(kr.controlCharacterInInputStream) : tRt(e) && this._err(kr.noncharacterInInputStream);
        }
        retreat(e) {
          for (this.pos -= e; this.pos < this.lastGapPos;) this.lastGapPos = this.gapStack.pop(), this.pos--;
          this.isEol = !1;
        }
      }, i(rRt, "Preprocessor"), tsr = rRt;
    }
  }),
  lJ = {};
Qr(lJ, {
  TokenType: () => su,
  getTokenAttr: () => VNe
});
function VNe(r, e) {
  for (let a = r.attrs.length - 1; a >= 0; a--) if (r.attrs[a].name === e) return r.attrs[a].value;
  return null;
}