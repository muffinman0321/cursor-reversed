function _P1(t, e, n) {
  const i = lSn(n);
  if (e.type === "element") {
    const r = e.children[e.children.length - 1];
    if (i && !n.endTag && r && r.position && r.position.end && (i.end = Object.assign({}, r.position.end)), t.verbose) {
      const s = {};
      let o;
      if (n.attrs) for (o in n.attrs) Hha.call(n.attrs, o) && (s[Xpi(t.schema, o).property] = lSn(n.attrs[o]));
      n.startTag;
      const a = lSn(n.startTag),
        l = n.endTag ? lSn(n.endTag) : void 0,
        c = {
          opening: a
        };
      l && (c.closing = l), c.properties = s, e.data = {
        position: c
      };
    }
  }
  return i;
}
function lSn(t) {
  const e = bPh({
      line: t.startLine,
      column: t.startCol,
      offset: t.startOffset
    }),
    n = bPh({
      line: t.endLine,
      column: t.endCol,
      offset: t.endOffset
    });
  return e || n ? {
    start: e,
    end: n
  } : void 0;
}
function bPh(t) {
  return t.line && t.column ? t : void 0;
}
var Hha,
  yPh,
  bP1 = L({
    "index.js"() {
      E(), wWe(), aSn(), d6r(), fP1(), gPh(), Qpi(), Hha = {}.hasOwnProperty, yPh = Object.prototype;
    }
  });
function Wha(t, e) {
  const n = e || {};
  function i(r, ...s) {
    let o = i.invalid;
    const a = i.handlers;
    if (r && Gha.call(r, t)) {
      const l = String(r[t]);
      o = Gha.call(a, l) ? a[l] : i.unknown;
    }
    if (o) return o.call(this, r, ...s);
  }
  return i.handlers = n.handlers || {}, i.invalid = n.invalid, i.unknown = n.unknown, i;
}
var Gha,
  qha = L({
    "index.js"() {
      E(), Gha = {}.hasOwnProperty;
    }
  });
function yP1(t, e) {
  const i = (e || SPh).space;
  return Vha(t, i === "svg" ? u5e : Njt);
}
function SP1(t, e) {
  const n = {
    nodeName: "#document",
    mode: (t.data || {}).quirksMode ? "quirks" : "no-quirks",
    childNodes: []
  };
  return n.childNodes = zha(t.children, n, e), cSn(t, n), n;
}
function kP1(t, e) {
  const n = {
    nodeName: "#document-fragment",
    childNodes: []
  };
  return n.childNodes = zha(t.children, n, e), cSn(t, n), n;
}
function wP1(t) {
  const e = {
    nodeName: "#documentType",
    name: "html",
    publicId: "",
    systemId: "",
    parentNode: null
  };
  return cSn(t, e), e;
}
function CP1(t) {
  const e = {
    nodeName: "#text",
    value: t.value,
    parentNode: null
  };
  return cSn(t, e), e;
}
function TP1(t) {
  const e = {
    nodeName: "#comment",
    data: t.value,
    parentNode: null
  };
  return cSn(t, e), e;
}
function EP1(t, e) {
  const n = e;
  let i = n;
  t.type === "element" && t.tagName.toLowerCase() === "svg" && n.space === "html" && (i = u5e);
  const r = [];
  let s;
  if (t.properties) {
    for (s in t.properties) if (s !== "children" && kPh.call(t.properties, s)) {
      const l = IP1(i, s, t.properties[s]);
      l && r.push(l);
    }
  }
  const o = i.space;
  const a = {
    nodeName: t.tagName,
    tagName: t.tagName,
    attrs: r,
    namespaceURI: d5e[o],
    childNodes: [],
    parentNode: null
  };
  return a.childNodes = zha(t.children, a, i), cSn(t, a), t.tagName === "template" && t.content && (a.content = kP1(t.content, i)), a;
}
function IP1(t, e, n) {
  const i = Xpi(t, e);
  if (n === !1 || n === null || n === void 0 || typeof n == "number" && Number.isNaN(n) || !n && i.boolean) return;
  Array.isArray(n) && (n = i.commaSeparated ? Lha(n) : Fha(n));
  const r = {
    name: i.attribute,
    value: n === !0 ? "" : String(n)
  };
  if (i.space && i.space !== "html" && i.space !== "svg") {
    const s = r.name.indexOf(":");
    s < 0 ? r.prefix = "" : (r.name = r.name.slice(s + 1), r.prefix = i.attribute.slice(0, s)), r.namespace = d5e[i.space];
  }
  return r;
}
function zha(t, e, n) {
  let i = -1;
  const r = [];
  if (t) for (; ++i < t.length;) {
    const s = Vha(t[i], n);
    s.parentNode = e, r.push(s);
  }
  return r;
}
function cSn(t, e) {
  const n = t.position;
  n && n.start && n.end && (n.start.offset, n.end.offset, e.sourceCodeLocation = {
    startLine: n.start.line,
    startCol: n.start.column,
    startOffset: n.start.offset,
    endLine: n.end.line,
    endCol: n.end.column,
    endOffset: n.end.offset
  });
}
var SPh,
  kPh,
  Vha,
  xP1 = L({
    "index.js"() {
      E(), c6r(), wWe(), aSn(), u6r(), d6r(), qha(), Qpi(), SPh = {}, kPh = {}.hasOwnProperty, Vha = Wha("type", {
        handlers: {
          root: SP1,
          element: EP1,
          text: CP1,
          comment: TP1,
          doctype: wP1
        }
      });
    }
  }),
  Kha,
  wPh = L({
    "index.js"() {
      E(), Kha = ["area", "base", "basefont", "bgsound", "br", "col", "command", "embed", "frame", "hr", "image", "img", "input", "keygen", "link", "meta", "param", "source", "track", "wbr"];
    }
  });
function CPh(t) {
  return t >= 55296 && t <= 57343;
}
function AP1(t) {
  return t >= 56320 && t <= 57343;
}
function RP1(t, e) {
  return (t - 55296) * 1024 + 9216 + e;
}
function TPh(t) {
  return t !== 32 && t !== 10 && t !== 13 && t !== 9 && t !== 12 && t >= 1 && t <= 31 || t >= 127 && t <= 159;
}
function EPh(t) {
  return t >= 64976 && t <= 65007 || IPh.has(t);
}
var IPh,
  T4,
  ks,
  Phe,
  Yha = L({
    "unicode.js"() {
      E(), IPh = new Set([65534, 65535, 131070, 131071, 196606, 196607, 262142, 262143, 327678, 327679, 393214, 393215, 458750, 458751, 524286, 524287, 589822, 589823, 655358, 655359, 720894, 720895, 786430, 786431, 851966, 851967, 917502, 917503, 983038, 983039, 1048574, 1048575, 1114110, 1114111]), T4 = "\uFFFD", (function (t) {
        t[t.EOF = -1] = "EOF", t[t.NULL = 0] = "NULL", t[t.TABULATION = 9] = "TABULATION", t[t.CARRIAGE_RETURN = 13] = "CARRIAGE_RETURN", t[t.LINE_FEED = 10] = "LINE_FEED", t[t.FORM_FEED = 12] = "FORM_FEED", t[t.SPACE = 32] = "SPACE", t[t.EXCLAMATION_MARK = 33] = "EXCLAMATION_MARK", t[t.QUOTATION_MARK = 34] = "QUOTATION_MARK", t[t.AMPERSAND = 38] = "AMPERSAND", t[t.APOSTROPHE = 39] = "APOSTROPHE", t[t.HYPHEN_MINUS = 45] = "HYPHEN_MINUS", t[t.SOLIDUS = 47] = "SOLIDUS", t[t.DIGIT_0 = 48] = "DIGIT_0", t[t.DIGIT_9 = 57] = "DIGIT_9", t[t.SEMICOLON = 59] = "SEMICOLON", t[t.LESS_THAN_SIGN = 60] = "LESS_THAN_SIGN", t[t.EQUALS_SIGN = 61] = "EQUALS_SIGN", t[t.GREATER_THAN_SIGN = 62] = "GREATER_THAN_SIGN", t[t.QUESTION_MARK = 63] = "QUESTION_MARK", t[t.LATIN_CAPITAL_A = 65] = "LATIN_CAPITAL_A", t[t.LATIN_CAPITAL_Z = 90] = "LATIN_CAPITAL_Z", t[t.RIGHT_SQUARE_BRACKET = 93] = "RIGHT_SQUARE_BRACKET", t[t.GRAVE_ACCENT = 96] = "GRAVE_ACCENT", t[t.LATIN_SMALL_A = 97] = "LATIN_SMALL_A", t[t.LATIN_SMALL_Z = 122] = "LATIN_SMALL_Z";
      })(ks || (ks = {})), Phe = {
        DASH_DASH: "--",
        CDATA_START: "[CDATA[",
        DOCTYPE: "doctype",
        SCRIPT: "script",
        PUBLIC: "public",
        SYSTEM: "system"
      };
    }
  }),
  mu,
  p6r = L({
    "error-codes.js"() {
      E(), (function (t) {
        t.controlCharacterInInputStream = "control-character-in-input-stream", t.noncharacterInInputStream = "noncharacter-in-input-stream", t.surrogateInInputStream = "surrogate-in-input-stream", t.nonVoidHtmlElementStartTagWithTrailingSolidus = "non-void-html-element-start-tag-with-trailing-solidus", t.endTagWithAttributes = "end-tag-with-attributes", t.endTagWithTrailingSolidus = "end-tag-with-trailing-solidus", t.unexpectedSolidusInTag = "unexpected-solidus-in-tag", t.unexpectedNullCharacter = "unexpected-null-character", t.unexpectedQuestionMarkInsteadOfTagName = "unexpected-question-mark-instead-of-tag-name", t.invalidFirstCharacterOfTagName = "invalid-first-character-of-tag-name", t.unexpectedEqualsSignBeforeAttributeName = "unexpected-equals-sign-before-attribute-name", t.missingEndTagName = "missing-end-tag-name", t.unexpectedCharacterInAttributeName = "unexpected-character-in-attribute-name", t.unknownNamedCharacterReference = "unknown-named-character-reference", t.missingSemicolonAfterCharacterReference = "missing-semicolon-after-character-reference", t.unexpectedCharacterAfterDoctypeSystemIdentifier = "unexpected-character-after-doctype-system-identifier", t.unexpectedCharacterInUnquotedAttributeValue = "unexpected-character-in-unquoted-attribute-value", t.eofBeforeTagName = "eof-before-tag-name", t.eofInTag = "eof-in-tag", t.missingAttributeValue = "missing-attribute-value", t.missingWhitespaceBetweenAttributes = "missing-whitespace-between-attributes", t.missingWhitespaceAfterDoctypePublicKeyword = "missing-whitespace-after-doctype-public-keyword", t.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers = "missing-whitespace-between-doctype-public-and-system-identifiers", t.missingWhitespaceAfterDoctypeSystemKeyword = "missing-whitespace-after-doctype-system-keyword", t.missingQuoteBeforeDoctypePublicIdentifier = "missing-quote-before-doctype-public-identifier", t.missingQuoteBeforeDoctypeSystemIdentifier = "missing-quote-before-doctype-system-identifier", t.missingDoctypePublicIdentifier = "missing-doctype-public-identifier", t.missingDoctypeSystemIdentifier = "missing-doctype-system-identifier", t.abruptDoctypePublicIdentifier = "abrupt-doctype-public-identifier", t.abruptDoctypeSystemIdentifier = "abrupt-doctype-system-identifier", t.cdataInHtmlContent = "cdata-in-html-content", t.incorrectlyOpenedComment = "incorrectly-opened-comment", t.eofInScriptHtmlCommentLikeText = "eof-in-script-html-comment-like-text", t.eofInDoctype = "eof-in-doctype", t.nestedComment = "nested-comment", t.abruptClosingOfEmptyComment = "abrupt-closing-of-empty-comment", t.eofInComment = "eof-in-comment", t.incorrectlyClosedComment = "incorrectly-closed-comment", t.eofInCdata = "eof-in-cdata", t.absenceOfDigitsInNumericCharacterReference = "absence-of-digits-in-numeric-character-reference", t.nullCharacterReference = "null-character-reference", t.surrogateCharacterReference = "surrogate-character-reference", t.characterReferenceOutsideUnicodeRange = "character-reference-outside-unicode-range", t.controlCharacterReference = "control-character-reference", t.noncharacterCharacterReference = "noncharacter-character-reference", t.missingWhitespaceBeforeDoctypeName = "missing-whitespace-before-doctype-name", t.missingDoctypeName = "missing-doctype-name", t.invalidCharacterSequenceAfterDoctypeName = "invalid-character-sequence-after-doctype-name", t.duplicateAttribute = "duplicate-attribute", t.nonConformingDoctype = "non-conforming-doctype", t.missingDoctype = "missing-doctype", t.misplacedDoctype = "misplaced-doctype", t.endTagWithoutMatchingOpenElement = "end-tag-without-matching-open-element", t.closingOfElementWithOpenChildElements = "closing-of-element-with-open-child-elements", t.disallowedContentInNoscriptInHead = "disallowed-content-in-noscript-in-head", t.openElementsLeftAfterEof = "open-elements-left-after-eof", t.abandonedHeadElementChild = "abandoned-head-element-child", t.misplacedStartTagForHeadElement = "misplaced-start-tag-for-head-element", t.nestedNoscriptInHead = "nested-noscript-in-head", t.eofInElementThatCanContainOnlyText = "eof-in-element-that-can-contain-only-text";
      })(mu || (mu = {}));
    }
  }),
  xPh,
  APh,
  PP1 = L({
    "preprocessor.js"() {
      E(), Yha(), p6r(), xPh = 65536, APh = class {
        constructor(t) {
          this.handler = t, this.html = "", this.pos = -1, this.lastGapPos = -2, this.gapStack = [], this.skipNextNewLine = !1, this.lastChunkWritten = !1, this.endOfChunkHit = !1, this.bufferWaterline = xPh, this.isEol = !1, this.lineStartPos = 0, this.droppedBufferSize = 0, this.line = 1, this.lastErrOffset = -1;
        }
        get col() {
          return this.pos - this.lineStartPos + +(this.lastGapPos !== this.pos);
        }
        get offset() {
          return this.droppedBufferSize + this.pos;
        }
        getError(t, e) {
          const {
              line: n,
              col: i,
              offset: r
            } = this,
            s = i + e,
            o = r + e;
          return {
            code: t,
            startLine: n,
            endLine: n,
            startCol: s,
            endCol: s,
            startOffset: o,
            endOffset: o
          };
        }
        _err(t) {
          this.handler.onParseError && this.lastErrOffset !== this.offset && (this.lastErrOffset = this.offset, this.handler.onParseError(this.getError(t, 0)));
        }
        _addGap() {
          this.gapStack.push(this.lastGapPos), this.lastGapPos = this.pos;
        }
        _processSurrogate(t) {
          if (this.pos !== this.html.length - 1) {
            const e = this.html.charCodeAt(this.pos + 1);
            if (AP1(e)) return this.pos++, this._addGap(), RP1(t, e);
          } else if (!this.lastChunkWritten) return this.endOfChunkHit = !0, ks.EOF;
          return this._err(mu.surrogateInInputStream), t;
        }
        willDropParsedChunk() {
          return this.pos > this.bufferWaterline;
        }
        dropParsedChunk() {
          this.willDropParsedChunk() && (this.html = this.html.substring(this.pos), this.lineStartPos -= this.pos, this.droppedBufferSize += this.pos, this.pos = 0, this.lastGapPos = -2, this.gapStack.length = 0);
        }
        write(t, e) {
          this.html.length > 0 ? this.html += t : this.html = t, this.endOfChunkHit = !1, this.lastChunkWritten = e;
        }
        insertHtmlAtCurrentPos(t) {
          this.html = this.html.substring(0, this.pos + 1) + t + this.html.substring(this.pos + 1), this.endOfChunkHit = !1;
        }
        startsWith(t, e) {
          if (this.pos + t.length > this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, !1;
          if (e) return this.html.startsWith(t, this.pos);
          for (let n = 0; n < t.length; n++) if ((this.html.charCodeAt(this.pos + n) | 32) !== t.charCodeAt(n)) return !1;
          return !0;
        }
        peek(t) {
          const e = this.pos + t;
          if (e >= this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, ks.EOF;
          const n = this.html.charCodeAt(e);
          return n === ks.CARRIAGE_RETURN ? ks.LINE_FEED : n;
        }
        advance() {
          if (this.pos++, this.isEol && (this.isEol = !1, this.line++, this.lineStartPos = this.pos), this.pos >= this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, ks.EOF;
          let t = this.html.charCodeAt(this.pos);
          return t === ks.CARRIAGE_RETURN ? (this.isEol = !0, this.skipNextNewLine = !0, ks.LINE_FEED) : t === ks.LINE_FEED && (this.isEol = !0, this.skipNextNewLine) ? (this.line--, this.skipNextNewLine = !1, this._addGap(), this.advance()) : (this.skipNextNewLine = !1, CPh(t) && (t = this._processSurrogate(t)), this.handler.onParseError === null || t > 31 && t < 127 || t === ks.LINE_FEED || t === ks.CARRIAGE_RETURN || t > 159 && t < 64976 || this._checkForProblematicCharacters(t), t);
        }
        _checkForProblematicCharacters(t) {
          TPh(t) ? this._err(mu.controlCharacterInInputStream) : EPh(t) && this._err(mu.noncharacterInInputStream);
        }
        retreat(t) {
          for (this.pos -= t; this.pos < this.lastGapPos;) this.lastGapPos = this.gapStack.pop(), this.pos--;
          this.isEol = !1;
        }
      };
    }
  });
function RPh(t, e) {
  for (let n = t.attrs.length - 1; n >= 0; n--) if (t.attrs[n].name === e) return t.attrs[n].value;
  return null;
}