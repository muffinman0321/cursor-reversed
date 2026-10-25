var Xr = S((J4, $a) => {
  "use strict";

  var oc = Pt(),
    ac = Ht(),
    lc = Ft(),
    Xa = D1(),
    X = Xa.TAG_NAMES,
    Vt = Xa.NAMESPACES,
    uc = {
      treeAdapter: oc
    },
    cc = /&/g,
    fc = /\u00a0/g,
    hc = /"/g,
    Tc = /</g,
    pc = />/g,
    J1 = $a.exports = function (t, e) {
      this.options = ac(uc, e), this.treeAdapter = this.options.treeAdapter, this.html = "", this.startNode = t;
    };
  J1.escapeString = function (t, e) {
    return t = t.replace(cc, "&amp;").replace(fc, "&nbsp;"), e ? t = t.replace(hc, "&quot;") : t = t.replace(Tc, "&lt;").replace(pc, "&gt;"), t;
  };
  J1.prototype.serialize = function () {
    return this._serializeChildNodes(this.startNode), this.html;
  };
  J1.prototype._serializeChildNodes = function (t) {
    var e = this.treeAdapter.getChildNodes(t);
    if (e) for (var r = 0, n = e.length; r < n; r++) {
      var i = e[r];
      this.treeAdapter.isElementNode(i) ? this._serializeElement(i) : this.treeAdapter.isTextNode(i) ? this._serializeTextNode(i) : this.treeAdapter.isCommentNode(i) ? this._serializeCommentNode(i) : this.treeAdapter.isDocumentTypeNode(i) && this._serializeDocumentTypeNode(i);
    }
  };
  J1.prototype._serializeElement = function (t) {
    var e = this.treeAdapter.getTagName(t),
      r = this.treeAdapter.getNamespaceURI(t);
    if (this.html += "<" + e, this._serializeAttributes(t), this.html += ">", e !== X.AREA && e !== X.BASE && e !== X.BASEFONT && e !== X.BGSOUND && e !== X.BR && e !== X.BR && e !== X.COL && e !== X.EMBED && e !== X.FRAME && e !== X.HR && e !== X.IMG && e !== X.INPUT && e !== X.KEYGEN && e !== X.LINK && e !== X.MENUITEM && e !== X.META && e !== X.PARAM && e !== X.SOURCE && e !== X.TRACK && e !== X.WBR) {
      var n = e === X.TEMPLATE && r === Vt.HTML ? this.treeAdapter.getTemplateContent(t) : t;
      this._serializeChildNodes(n), this.html += "</" + e + ">";
    }
  };
  J1.prototype._serializeAttributes = function (t) {
    for (var e = this.treeAdapter.getAttrList(t), r = 0, n = e.length; r < n; r++) {
      var i = e[r],
        o = J1.escapeString(i.value, !0);
      this.html += " ", i.namespace ? i.namespace === Vt.XML ? this.html += "xml:" + i.name : i.namespace === Vt.XMLNS ? (i.name !== "xmlns" && (this.html += "xmlns:"), this.html += i.name) : i.namespace === Vt.XLINK ? this.html += "xlink:" + i.name : this.html += i.namespace + ":" + i.name : this.html += i.name, this.html += '="' + o + '"';
    }
  };
  J1.prototype._serializeTextNode = function (t) {
    var e = this.treeAdapter.getTextNodeContent(t),
      r = this.treeAdapter.getParentNode(t),
      n = void 0;
    r && this.treeAdapter.isElementNode(r) && (n = this.treeAdapter.getTagName(r)), n === X.STYLE || n === X.SCRIPT || n === X.XMP || n === X.IFRAME || n === X.NOEMBED || n === X.NOFRAMES || n === X.PLAINTEXT || n === X.NOSCRIPT ? this.html += e : this.html += J1.escapeString(e, !1);
  };
  J1.prototype._serializeCommentNode = function (t) {
    this.html += "<!--" + this.treeAdapter.getCommentNodeContent(t) + "-->";
  };
  J1.prototype._serializeDocumentTypeNode = function (t) {
    var e = this.treeAdapter.getDocumentTypeNodeName(t);
    this.html += "<" + lc.serializeContent(e, null, null) + ">";
  };
});
var t0 = S(j => {
  "use strict";

  var Ec = Ft(),
    mc = D1().DOCUMENT_MODE,
    Ja = {
      element: 1,
      text: 3,
      cdata: 4,
      comment: 8
    },
    Za = {
      tagName: "name",
      childNodes: "children",
      parentNode: "parent",
      previousSibling: "prev",
      nextSibling: "next",
      nodeValue: "data"
    },
    Ee = function (t) {
      for (var e in t) t.hasOwnProperty(e) && (this[e] = t[e]);
    };
  Ee.prototype = {
    get firstChild() {
      var t = this.children;
      return t && t[0] || null;
    },
    get lastChild() {
      var t = this.children;
      return t && t[t.length - 1] || null;
    },
    get nodeType() {
      return Ja[this.type] || Ja.element;
    }
  };
  Object.keys(Za).forEach(function (t) {
    var e = Za[t];
    Object.defineProperty(Ee.prototype, t, {
      get: function () {
        return this[e] || null;
      },
      set: function (r) {
        return this[e] = r, r;
      }
    });
  });
  j.createDocument = function () {
    return new Ee({
      type: "root",
      name: "root",
      parent: null,
      prev: null,
      next: null,
      children: [],
      "x-mode": mc.NO_QUIRKS
    });
  };
  j.createDocumentFragment = function () {
    return new Ee({
      type: "root",
      name: "root",
      parent: null,
      prev: null,
      next: null,
      children: []
    });
  };
  j.createElement = function (t, e, r) {
    for (var n = Object.create(null), i = Object.create(null), o = Object.create(null), a = 0; a < r.length; a++) {
      var l = r[a].name;
      n[l] = r[a].value, i[l] = r[a].namespace, o[l] = r[a].prefix;
    }
    return new Ee({
      type: t === "script" || t === "style" ? t : "tag",
      name: t,
      namespace: e,
      attribs: n,
      "x-attribsNamespace": i,
      "x-attribsPrefix": o,
      children: [],
      parent: null,
      prev: null,
      next: null
    });
  };
  j.createCommentNode = function (t) {
    return new Ee({
      type: "comment",
      data: t,
      parent: null,
      prev: null,
      next: null
    });
  };
  var e0 = function (t) {
      return new Ee({
        type: "text",
        data: t,
        parent: null,
        prev: null,
        next: null
      });
    },
    $r = j.appendChild = function (t, e) {
      var r = t.children[t.children.length - 1];
      r && (r.next = e, e.prev = r), t.children.push(e), e.parent = t;
    },
    dc = j.insertBefore = function (t, e, r) {
      var n = t.children.indexOf(r),
        i = r.prev;
      i && (i.next = e, e.prev = i), r.prev = e, e.next = r, t.children.splice(n, 0, e), e.parent = t;
    };
  j.setTemplateContent = function (t, e) {
    $r(t, e);
  };
  j.getTemplateContent = function (t) {
    return t.children[0];
  };
  j.setDocumentType = function (t, e, r, n) {
    for (var i = Ec.serializeContent(e, r, n), o = null, a = 0; a < t.children.length; a++) if (t.children[a].type === "directive" && t.children[a].name === "!doctype") {
      o = t.children[a];
      break;
    }
    o ? (o.data = i, o["x-name"] = e, o["x-publicId"] = r, o["x-systemId"] = n) : $r(t, new Ee({
      type: "directive",
      name: "!doctype",
      data: i,
      "x-name": e,
      "x-publicId": r,
      "x-systemId": n
    }));
  };
  j.setDocumentMode = function (t, e) {
    t["x-mode"] = e;
  };
  j.getDocumentMode = function (t) {
    return t["x-mode"];
  };
  j.detachNode = function (t) {
    if (t.parent) {
      var e = t.parent.children.indexOf(t),
        r = t.prev,
        n = t.next;
      t.prev = null, t.next = null, r && (r.next = n), n && (n.prev = r), t.parent.children.splice(e, 1), t.parent = null;
    }
  };
  j.insertText = function (t, e) {
    var r = t.children[t.children.length - 1];
    r && r.type === "text" ? r.data += e : $r(t, e0(e));
  };
  j.insertTextBefore = function (t, e, r) {
    var n = t.children[t.children.indexOf(r) - 1];
    n && n.type === "text" ? n.data += e : dc(t, e0(e), r);
  };
  j.adoptAttributes = function (t, e) {
    for (var r = 0; r < e.length; r++) {
      var n = e[r].name;
      typeof t.attribs[n] > "u" && (t.attribs[n] = e[r].value, t["x-attribsNamespace"][n] = e[r].namespace, t["x-attribsPrefix"][n] = e[r].prefix);
    }
  };
  j.getFirstChild = function (t) {
    return t.children[0];
  };
  j.getChildNodes = function (t) {
    return t.children;
  };
  j.getParentNode = function (t) {
    return t.parent;
  };
  j.getAttrList = function (t) {
    var e = [];
    for (var r in t.attribs) e.push({
      name: r,
      value: t.attribs[r],
      namespace: t["x-attribsNamespace"][r],
      prefix: t["x-attribsPrefix"][r]
    });
    return e;
  };
  j.getTagName = function (t) {
    return t.name;
  };
  j.getNamespaceURI = function (t) {
    return t.namespace;
  };
  j.getTextNodeContent = function (t) {
    return t.data;
  };
  j.getCommentNodeContent = function (t) {
    return t.data;
  };
  j.getDocumentTypeNodeName = function (t) {
    return t["x-name"];
  };
  j.getDocumentTypeNodePublicId = function (t) {
    return t["x-publicId"];
  };
  j.getDocumentTypeNodeSystemId = function (t) {
    return t["x-systemId"];
  };
  j.isTextNode = function (t) {
    return t.type === "text";
  };
  j.isCommentNode = function (t) {
    return t.type === "comment";
  };
  j.isDocumentTypeNode = function (t) {
    return t.type === "directive" && t.name === "!doctype";
  };
  j.isElementNode = function (t) {
    return !!t.attribs;
  };
});
var Zr = S((e8, r0) => {
  "use strict";

  var Jr = require("stream").Writable,
    _c = require("util").inherits,
    Ac = Qr(),
    ve = r0.exports = function (t) {
      Jr.call(this), this.parser = new Ac(t), this.lastChunkWritten = !1, this.writeCallback = null, this.pausedByScript = !1, this.document = this.parser.treeAdapter.createDocument(), this.pendingHtmlInsertions = [], this._resume = this._resume.bind(this), this._documentWrite = this._documentWrite.bind(this), this._scriptHandler = this._scriptHandler.bind(this), this.parser._bootstrap(this.document, null);
    };
  _c(ve, Jr);
  ve.prototype._write = function (t, e, r) {
    this.writeCallback = r, this.parser.tokenizer.write(t.toString("utf8"), this.lastChunkWritten), this._runParsingLoop();
  };
  ve.prototype.end = function (t, e, r) {
    this.lastChunkWritten = !0, Jr.prototype.end.call(this, t || "", e, r);
  };
  ve.prototype._runParsingLoop = function () {
    this.parser.runParsingLoopForCurrentChunk(this.writeCallback, this._scriptHandler);
  };
  ve.prototype._resume = function () {
    if (!this.pausedByScript) throw new Error("Parser was already resumed");
    for (; this.pendingHtmlInsertions.length;) {
      var t = this.pendingHtmlInsertions.pop();
      this.parser.tokenizer.insertHtmlAtCurrentPos(t);
    }
    this.pausedByScript = !1, this.parser.tokenizer.active && this._runParsingLoop();
  };
  ve.prototype._documentWrite = function (t) {
    this.parser.stopped || this.pendingHtmlInsertions.push(t);
  };
  ve.prototype._scriptHandler = function (t) {
    this.listeners("script").length ? (this.pausedByScript = !0, this.emit("script", t, this._documentWrite, this._resume)) : this._runParsingLoop();
  };
});
var s0 = S((t8, i0) => {
  "use strict";

  var n0 = Zr(),
    gc = require("util").inherits,
    Yt = D1().TAG_NAMES,
    Nc = i0.exports = function (t) {
      n0.call(this, t), this.parser._insertFakeElement(Yt.HTML), this.parser._insertFakeElement(Yt.HEAD), this.parser.openElements.pop(), this.parser._insertFakeElement(Yt.BODY), this.parser._insertFakeElement(Yt.PRE), this.parser.treeAdapter.insertText(this.parser.openElements.current, `
`), this.parser.switchToPlaintextParsing();
    };
  gc(Nc, n0);
});
var u0 = S((r8, l0) => {
  "use strict";

  var o0 = require("stream").Readable,
    Sc = require("util").inherits,
    Oc = Xr(),
    a0 = l0.exports = function (t, e) {
      o0.call(this), this.serializer = new Oc(t, e), Object.defineProperty(this.serializer, "html", {
        get: function () {
          return "";
        },
        set: this.push.bind(this)
      });
    };
  Sc(a0, o0);
  a0.prototype._read = function () {
    this.serializer.serialize(), this.push(null);
  };
});
var T0 = S((n8, h0) => {
  "use strict";

  var c0 = require("stream").Writable,
    kc = require("util"),
    f0 = h0.exports = function () {
      c0.call(this);
    };
  kc.inherits(f0, c0);
  f0.prototype._write = function (t, e, r) {
    r();
  };
});
var m0 = S((i8, E0) => {
  "use strict";

  var Z1 = Oe(),
    ee = Gr(),
    Ic = He(),
    p0 = D1(),
    o1 = p0.TAG_NAMES,
    R1 = p0.NAMESPACES,
    Ke = E0.exports = function (t) {
      this.tokenizer = t, this.namespaceStack = [], this.namespaceStackTop = -1, this._enterNamespace(R1.HTML);
    };
  Ke.prototype.getNextToken = function () {
    var t = this.tokenizer.getNextToken();
    if (t.type === Z1.START_TAG_TOKEN) this._handleStartTagToken(t);else if (t.type === Z1.END_TAG_TOKEN) this._handleEndTagToken(t);else if (t.type === Z1.NULL_CHARACTER_TOKEN && this.inForeignContent) t.type = Z1.CHARACTER_TOKEN, t.chars = Ic.REPLACEMENT_CHARACTER;else if (this.skipNextNewLine && (t.type !== Z1.HIBERNATION_TOKEN && (this.skipNextNewLine = !1), t.type === Z1.WHITESPACE_CHARACTER_TOKEN && t.chars[0] === `
`)) {
      if (t.chars.length === 1) return this.getNextToken();
      t.chars = t.chars.substr(1);
    }
    return t;
  };
  Ke.prototype._enterNamespace = function (t) {
    this.namespaceStackTop++, this.namespaceStack.push(t), this.inForeignContent = t !== R1.HTML, this.currentNamespace = t, this.tokenizer.allowCDATA = this.inForeignContent;
  };
  Ke.prototype._leaveCurrentNamespace = function () {
    this.namespaceStackTop--, this.namespaceStack.pop(), this.currentNamespace = this.namespaceStack[this.namespaceStackTop], this.inForeignContent = this.currentNamespace !== R1.HTML, this.tokenizer.allowCDATA = this.inForeignContent;
  };
  Ke.prototype._ensureTokenizerMode = function (t) {
    t === o1.TEXTAREA || t === o1.TITLE ? this.tokenizer.state = Z1.MODE.RCDATA : t === o1.PLAINTEXT ? this.tokenizer.state = Z1.MODE.PLAINTEXT : t === o1.SCRIPT ? this.tokenizer.state = Z1.MODE.SCRIPT_DATA : (t === o1.STYLE || t === o1.IFRAME || t === o1.XMP || t === o1.NOEMBED || t === o1.NOFRAMES || t === o1.NOSCRIPT) && (this.tokenizer.state = Z1.MODE.RAWTEXT);
  };
  Ke.prototype._handleStartTagToken = function (t) {
    var e = t.tagName;
    if (e === o1.SVG ? this._enterNamespace(R1.SVG) : e === o1.MATH && this._enterNamespace(R1.MATHML), this.inForeignContent) {
      if (ee.causesExit(t)) {
        this._leaveCurrentNamespace();
        return;
      }
      var r = this.currentNamespace;
      r === R1.MATHML ? ee.adjustTokenMathMLAttrs(t) : r === R1.SVG && (ee.adjustTokenSVGTagName(t), ee.adjustTokenSVGAttrs(t)), ee.adjustTokenXMLAttrs(t), e = t.tagName, !t.selfClosing && ee.isIntegrationPoint(e, r, t.attrs) && this._enterNamespace(R1.HTML);
    } else e === o1.PRE || e === o1.TEXTAREA || e === o1.LISTING ? this.skipNextNewLine = !0 : e === o1.IMAGE && (t.tagName = o1.IMG), this._ensureTokenizerMode(e);
  };
  Ke.prototype._handleEndTagToken = function (t) {
    var e = t.tagName;
    if (this.inForeignContent) (e === o1.SVG && this.currentNamespace === R1.SVG || e === o1.MATH && this.currentNamespace === R1.MATHML) && this._leaveCurrentNamespace();else {
      var r = this.namespaceStack[this.namespaceStackTop - 1];
      r === R1.SVG && ee.SVG_TAG_NAMES_ADJUSTMENT_MAP[e] && (e = ee.SVG_TAG_NAMES_ADJUSTMENT_MAP[e]), ee.isIntegrationPoint(e, r, t.attrs) && this._leaveCurrentNamespace();
    }
    this.currentNamespace === R1.SVG && ee.adjustTokenSVGTagName(t);
  };
});
var _0 = S((s8, d0) => {
  "use strict";

  var en = require("stream").Transform,
    Cc = T0(),
    vc = require("util").inherits,
    te = Oe(),
    Rc = Hr(),
    xc = m0(),
    bc = Ht(),
    Mc = {
      locationInfo: !1
    },
    me = d0.exports = function (t) {
      en.call(this), this.options = bc(Mc, t), this.tokenizer = new te(t), this.options.locationInfo && new Rc(this.tokenizer), this.parserFeedbackSimulator = new xc(this.tokenizer), this.pendingText = null, this.currentTokenLocation = void 0, this.lastChunkWritten = !1, this.stopped = !1, this.pipe(new Cc());
    };
  vc(me, en);
  me.prototype._transform = function (t, e, r) {
    this.stopped || (this.tokenizer.write(t.toString("utf8"), this.lastChunkWritten), this._runParsingLoop()), this.push(t), r();
  };
  me.prototype._flush = function (t) {
    t();
  };
  me.prototype.end = function (t, e, r) {
    this.lastChunkWritten = !0, en.prototype.end.call(this, t, e, r);
  };
  me.prototype.stop = function () {
    this.stopped = !0;
  };
  me.prototype._runParsingLoop = function () {
    do {
      var t = this.parserFeedbackSimulator.getNextToken();
      if (t.type === te.HIBERNATION_TOKEN) break;
      t.type === te.CHARACTER_TOKEN || t.type === te.WHITESPACE_CHARACTER_TOKEN || t.type === te.NULL_CHARACTER_TOKEN ? (this.options.locationInfo && (this.pendingText === null ? this.currentTokenLocation = t.location : this.currentTokenLocation.endOffset = t.location.endOffset), this.pendingText = (this.pendingText || "") + t.chars) : (this._emitPendingText(), this._handleToken(t));
    } while (!this.stopped && t.type !== te.EOF_TOKEN);
  };
  me.prototype._handleToken = function (t) {
    this.options.locationInfo && (this.currentTokenLocation = t.location), t.type === te.START_TAG_TOKEN ? this.emit("startTag", t.tagName, t.attrs, t.selfClosing, this.currentTokenLocation) : t.type === te.END_TAG_TOKEN ? this.emit("endTag", t.tagName, this.currentTokenLocation) : t.type === te.COMMENT_TOKEN ? this.emit("comment", t.data, this.currentTokenLocation) : t.type === te.DOCTYPE_TOKEN && this.emit("doctype", t.name, t.publicId, t.systemId, this.currentTokenLocation);
  };
  me.prototype._emitPendingText = function () {
    this.pendingText !== null && (this.emit("text", this.pendingText, this.currentTokenLocation), this.pendingText = null);
  };
});
var g0 = S(oe => {
  "use strict";

  var A0 = Qr(),
    Dc = Xr();
  oe.parse = function (e, r) {
    var n = new A0(r);
    return n.parse(e);
  };
  oe.parseFragment = function (e, r, n) {
    typeof e == "string" && (n = r, r = e, e = null);
    var i = new A0(n);
    return i.parseFragment(r, e);
  };
  oe.serialize = function (t, e) {
    var r = new Dc(t, e);
    return r.serialize();
  };
  oe.treeAdapters = {
    default: Pt(),
    htmlparser2: t0()
  };
  oe.ParserStream = Zr();
  oe.PlainTextConversionStream = s0();
  oe.SerializerStream = u0();
  oe.SAXParser = _0();
});
var Zc = {};
R0(Zc, {
  activate: () => Xc
});
module.exports = x0(Zc);
var nn = xe(require("vscode"));
var $ = xe(require("vscode"));
function it(t, e = !1) {
  let r = t.length,
    n = 0,
    i = "",
    o = 0,
    a = 16,
    l = 0,
    u = 0,
    c = 0,
    f = 0,
    d = 0;
  function m(A, P) {
    let w = 0,
      k = 0;
    for (; w < A || !P;) {
      let b = t.charCodeAt(n);
      if (b >= 48 && b <= 57) k = k * 16 + b - 48;else if (b >= 65 && b <= 70) k = k * 16 + b - 65 + 10;else if (b >= 97 && b <= 102) k = k * 16 + b - 97 + 10;else break;
      n++, w++;
    }
    return w < A && (k = -1), k;
  }
  function E(A) {
    n = A, i = "", o = 0, a = 16, d = 0;
  }
  function _() {
    let A = n;
    if (t.charCodeAt(n) === 48) n++;else for (n++; n < t.length && be(t.charCodeAt(n));) n++;
    if (n < t.length && t.charCodeAt(n) === 46) if (n++, n < t.length && be(t.charCodeAt(n))) for (n++; n < t.length && be(t.charCodeAt(n));) n++;else return d = 3, t.substring(A, n);
    let P = n;
    if (n < t.length && (t.charCodeAt(n) === 69 || t.charCodeAt(n) === 101)) if (n++, (n < t.length && t.charCodeAt(n) === 43 || t.charCodeAt(n) === 45) && n++, n < t.length && be(t.charCodeAt(n))) {
      for (n++; n < t.length && be(t.charCodeAt(n));) n++;
      P = n;
    } else d = 3;
    return t.substring(A, P);
  }
  function O() {
    let A = "",
      P = n;
    for (;;) {
      if (n >= r) {
        A += t.substring(P, n), d = 2;
        break;
      }
      let w = t.charCodeAt(n);
      if (w === 34) {
        A += t.substring(P, n), n++;
        break;
      }
      if (w === 92) {
        if (A += t.substring(P, n), n++, n >= r) {
          d = 2;
          break;
        }
        switch (t.charCodeAt(n++)) {
          case 34:
            A += '"';
            break;
          case 92:
            A += "\\";
            break;
          case 47:
            A += "/";
            break;
          case 98:
            A += "\b";
            break;
          case 102:
            A += "\f";
            break;
          case 110:
            A += `
`;
            break;
          case 114:
            A += "\r";
            break;
          case 116:
            A += "	";
            break;
          case 117:
            let b = m(4, !0);
            b >= 0 ? A += String.fromCharCode(b) : d = 4;
            break;
          default:
            d = 5;
        }
        P = n;
        continue;
      }
      if (w >= 0 && w <= 31) if (Ve(w)) {
        A += t.substring(P, n), d = 2;
        break;
      } else d = 6;
      n++;
    }
    return A;
  }
  function C() {
    if (i = "", d = 0, o = n, u = l, f = c, n >= r) return o = r, a = 17;
    let A = t.charCodeAt(n);
    if (Wt(A)) {
      do n++, i += String.fromCharCode(A), A = t.charCodeAt(n); while (Wt(A));
      return a = 15;
    }
    if (Ve(A)) return n++, i += String.fromCharCode(A), A === 13 && t.charCodeAt(n) === 10 && (n++, i += `
`), l++, c = n, a = 14;
    switch (A) {
      case 123:
        return n++, a = 1;
      case 125:
        return n++, a = 2;
      case 91:
        return n++, a = 3;
      case 93:
        return n++, a = 4;
      case 58:
        return n++, a = 6;
      case 44:
        return n++, a = 5;
      case 34:
        return n++, i = O(), a = 10;
      case 47:
        let P = n - 1;
        if (t.charCodeAt(n + 1) === 47) {
          for (n += 2; n < r && !Ve(t.charCodeAt(n));) n++;
          return i = t.substring(P, n), a = 12;
        }
        if (t.charCodeAt(n + 1) === 42) {
          n += 2;
          let w = r - 1,
            k = !1;
          for (; n < w;) {
            let b = t.charCodeAt(n);
            if (b === 42 && t.charCodeAt(n + 1) === 47) {
              n += 2, k = !0;
              break;
            }
            n++, Ve(b) && (b === 13 && t.charCodeAt(n) === 10 && n++, l++, c = n);
          }
          return k || (n++, d = 1), i = t.substring(P, n), a = 13;
        }
        return i += String.fromCharCode(A), n++, a = 16;
      case 45:
        if (i += String.fromCharCode(A), n++, n === r || !be(t.charCodeAt(n))) return a = 16;
      case 48:
      case 49:
      case 50:
      case 51:
      case 52:
      case 53:
      case 54:
      case 55:
      case 56:
      case 57:
        return i += _(), a = 11;
      default:
        for (; n < r && v(A);) n++, A = t.charCodeAt(n);
        if (o !== n) {
          switch (i = t.substring(o, n), i) {
            case "true":
              return a = 8;
            case "false":
              return a = 9;
            case "null":
              return a = 7;
          }
          return a = 16;
        }
        return i += String.fromCharCode(A), n++, a = 16;
    }
  }
  function v(A) {
    if (Wt(A) || Ve(A)) return !1;
    switch (A) {
      case 125:
      case 93:
      case 123:
      case 91:
      case 34:
      case 58:
      case 44:
      case 47:
        return !1;
    }
    return !0;
  }
  function R() {
    let A;
    do A = C(); while (A >= 12 && A <= 15);
    return A;
  }
  return {
    setPosition: E,
    getPosition: () => n,
    scan: e ? R : C,
    getToken: () => a,
    getTokenValue: () => i,
    getTokenOffset: () => o,
    getTokenLength: () => n - o,
    getTokenStartLine: () => u,
    getTokenStartCharacter: () => o - f,
    getTokenError: () => d
  };
}
function Wt(t) {
  return t === 32 || t === 9;
}
function Ve(t) {
  return t === 10 || t === 13;
}
function be(t) {
  return t >= 48 && t <= 57;
}
var an;
(function (t) {
  t[t.lineFeed = 10] = "lineFeed", t[t.carriageReturn = 13] = "carriageReturn", t[t.space = 32] = "space", t[t._0 = 48] = "_0", t[t._1 = 49] = "_1", t[t._2 = 50] = "_2", t[t._3 = 51] = "_3", t[t._4 = 52] = "_4", t[t._5 = 53] = "_5", t[t._6 = 54] = "_6", t[t._7 = 55] = "_7", t[t._8 = 56] = "_8", t[t._9 = 57] = "_9", t[t.a = 97] = "a", t[t.b = 98] = "b", t[t.c = 99] = "c", t[t.d = 100] = "d", t[t.e = 101] = "e", t[t.f = 102] = "f", t[t.g = 103] = "g", t[t.h = 104] = "h", t[t.i = 105] = "i", t[t.j = 106] = "j", t[t.k = 107] = "k", t[t.l = 108] = "l", t[t.m = 109] = "m", t[t.n = 110] = "n", t[t.o = 111] = "o", t[t.p = 112] = "p", t[t.q = 113] = "q", t[t.r = 114] = "r", t[t.s = 115] = "s", t[t.t = 116] = "t", t[t.u = 117] = "u", t[t.v = 118] = "v", t[t.w = 119] = "w", t[t.x = 120] = "x", t[t.y = 121] = "y", t[t.z = 122] = "z", t[t.A = 65] = "A", t[t.B = 66] = "B", t[t.C = 67] = "C", t[t.D = 68] = "D", t[t.E = 69] = "E", t[t.F = 70] = "F", t[t.G = 71] = "G", t[t.H = 72] = "H", t[t.I = 73] = "I", t[t.J = 74] = "J", t[t.K = 75] = "K", t[t.L = 76] = "L", t[t.M = 77] = "M", t[t.N = 78] = "N", t[t.O = 79] = "O", t[t.P = 80] = "P", t[t.Q = 81] = "Q", t[t.R = 82] = "R", t[t.S = 83] = "S", t[t.T = 84] = "T", t[t.U = 85] = "U", t[t.V = 86] = "V", t[t.W = 87] = "W", t[t.X = 88] = "X", t[t.Y = 89] = "Y", t[t.Z = 90] = "Z", t[t.asterisk = 42] = "asterisk", t[t.backslash = 92] = "backslash", t[t.closeBrace = 125] = "closeBrace", t[t.closeBracket = 93] = "closeBracket", t[t.colon = 58] = "colon", t[t.comma = 44] = "comma", t[t.dot = 46] = "dot", t[t.doubleQuote = 34] = "doubleQuote", t[t.minus = 45] = "minus", t[t.openBrace = 123] = "openBrace", t[t.openBracket = 91] = "openBracket", t[t.plus = 43] = "plus", t[t.slash = 47] = "slash", t[t.formFeed = 12] = "formFeed", t[t.tab = 9] = "tab";
})(an || (an = {}));
var M0 = new Array(20).fill(0).map((t, e) => " ".repeat(e)),
  Me = 200,
  D0 = {
    " ": {
      "\n": new Array(Me).fill(0).map((t, e) => `
` + " ".repeat(e)),
      "\r": new Array(Me).fill(0).map((t, e) => "\r" + " ".repeat(e)),
      "\r\n": new Array(Me).fill(0).map((t, e) => `\r
` + " ".repeat(e))
    },
    "	": {
      "\n": new Array(Me).fill(0).map((t, e) => `
` + "	".repeat(e)),
      "\r": new Array(Me).fill(0).map((t, e) => "\r" + "	".repeat(e)),
      "\r\n": new Array(Me).fill(0).map((t, e) => `\r
` + "	".repeat(e))
    }
  };
var st;
(function (t) {
  t.DEFAULT = {
    allowTrailingComma: !1
  };
})(st || (st = {}));
function ln(t, e) {
  let r = [],
    n = new Object(),
    i,
    o = {
      value: {},
      offset: 0,
      length: 0,
      type: "object",
      parent: void 0
    },
    a = !1;
  function l(u, c, f, d) {
    o.value = u, o.offset = c, o.length = f, o.type = d, o.colonOffset = void 0, i = o;
  }
  try {
    $t(t, {
      onObjectBegin: (u, c) => {
        if (e <= u) throw n;
        i = void 0, a = e > u, r.push("");
      },
      onObjectProperty: (u, c, f) => {
        if (e < c || (l(u, c, f, "property"), r[r.length - 1] = u, e <= c + f)) throw n;
      },
      onObjectEnd: (u, c) => {
        if (e <= u) throw n;
        i = void 0, r.pop();
      },
      onArrayBegin: (u, c) => {
        if (e <= u) throw n;
        i = void 0, r.push(0);
      },
      onArrayEnd: (u, c) => {
        if (e <= u) throw n;
        i = void 0, r.pop();
      },
      onLiteralValue: (u, c, f) => {
        if (e < c || (l(u, c, f, un(u)), e <= c + f)) throw n;
      },
      onSeparator: (u, c, f) => {
        if (e <= c) throw n;
        if (u === ":" && i && i.type === "property") i.colonOffset = c, a = !1, i = void 0;else if (u === ",") {
          let d = r[r.length - 1];
          typeof d == "number" ? r[r.length - 1] = d + 1 : (a = !0, r[r.length - 1] = ""), i = void 0;
        }
      }
    });
  } catch (u) {
    if (u !== n) throw u;
  }
  return {
    path: r,
    previousNode: i,
    isAtPropertyKey: a,
    matches: u => {
      let c = 0;
      for (let f = 0; c < u.length && f < r.length; f++) if (u[c] === r[f] || u[c] === "*") c++;else if (u[c] !== "**") return !1;
      return c === u.length;
    }
  };
}
function Qt(t, e = [], r = st.DEFAULT) {
  let n = {
    type: "array",
    offset: -1,
    length: -1,
    children: [],
    parent: void 0
  };
  function i(u) {
    n.type === "property" && (n.length = u - n.offset, n = n.parent);
  }
  function o(u) {
    return n.children.push(u), u;
  }
  $t(t, {
    onObjectBegin: u => {
      n = o({
        type: "object",
        offset: u,
        length: -1,
        parent: n,
        children: []
      });
    },
    onObjectProperty: (u, c, f) => {
      n = o({
        type: "property",
        offset: c,
        length: -1,
        parent: n,
        children: []
      }), n.children.push({
        type: "string",
        value: u,
        offset: c,
        length: f,
        parent: n
      });
    },
    onObjectEnd: (u, c) => {
      i(u + c), n.length = u + c - n.offset, n = n.parent, i(u + c);
    },
    onArrayBegin: (u, c) => {
      n = o({
        type: "array",
        offset: u,
        length: -1,
        parent: n,
        children: []
      });
    },
    onArrayEnd: (u, c) => {
      n.length = u + c - n.offset, n = n.parent, i(u + c);
    },
    onLiteralValue: (u, c, f) => {
      o({
        type: un(u),
        offset: c,
        length: f,
        parent: n,
        value: u
      }), i(c + f);
    },
    onSeparator: (u, c, f) => {
      n.type === "property" && (u === ":" ? n.colonOffset = c : u === "," && i(c));
    },
    onError: (u, c, f) => {
      e.push({
        error: u,
        offset: c,
        length: f
      });
    }
  }, r);
  let l = n.children[0];
  return l && delete l.parent, l;
}
function Xt(t, e) {
  if (!t) return;
  let r = t;
  for (let n of e) if (typeof n == "string") {
    if (r.type !== "object" || !Array.isArray(r.children)) return;
    let i = !1;
    for (let o of r.children) if (Array.isArray(o.children) && o.children[0].value === n && o.children.length === 2) {
      r = o.children[1], i = !0;
      break;
    }
    if (!i) return;
  } else {
    let i = n;
    if (r.type !== "array" || i < 0 || !Array.isArray(r.children) || i >= r.children.length) return;
    r = r.children[i];
  }
  return r;
}
function ot(t) {
  switch (t.type) {
    case "array":
      return t.children.map(ot);
    case "object":
      let e = Object.create(null);
      for (let r of t.children) {
        let n = r.children[1];
        n && (e[r.children[0].value] = ot(n));
      }
      return e;
    case "null":
    case "string":
    case "number":
    case "boolean":
      return t.value;
    default:
      return;
  }
}
function $t(t, e, r = st.DEFAULT) {
  let n = it(t, !1),
    i = [],
    o = 0;
  function a(G) {
    return G ? () => o === 0 && G(n.getTokenOffset(), n.getTokenLength(), n.getTokenStartLine(), n.getTokenStartCharacter()) : () => !0;
  }
  function l(G) {
    return G ? e1 => o === 0 && G(e1, n.getTokenOffset(), n.getTokenLength(), n.getTokenStartLine(), n.getTokenStartCharacter()) : () => !0;
  }
  function u(G) {
    return G ? e1 => o === 0 && G(e1, n.getTokenOffset(), n.getTokenLength(), n.getTokenStartLine(), n.getTokenStartCharacter(), () => i.slice()) : () => !0;
  }
  function c(G) {
    return G ? () => {
      o > 0 ? o++ : G(n.getTokenOffset(), n.getTokenLength(), n.getTokenStartLine(), n.getTokenStartCharacter(), () => i.slice()) === !1 && (o = 1);
    } : () => !0;
  }
  function f(G) {
    return G ? () => {
      o > 0 && o--, o === 0 && G(n.getTokenOffset(), n.getTokenLength(), n.getTokenStartLine(), n.getTokenStartCharacter());
    } : () => !0;
  }
  let d = c(e.onObjectBegin),
    m = u(e.onObjectProperty),
    E = f(e.onObjectEnd),
    _ = c(e.onArrayBegin),
    O = f(e.onArrayEnd),
    C = u(e.onLiteralValue),
    v = l(e.onSeparator),
    R = a(e.onComment),
    A = l(e.onError),
    P = r && r.disallowComments,
    w = r && r.allowTrailingComma;
  function k() {
    for (;;) {
      let G = n.scan();
      switch (n.getTokenError()) {
        case 4:
          b(14);
          break;
        case 5:
          b(15);
          break;
        case 3:
          b(13);
          break;
        case 1:
          P || b(11);
          break;
        case 2:
          b(12);
          break;
        case 6:
          b(16);
          break;
      }
      switch (G) {
        case 12:
        case 13:
          P ? b(10) : R();
          break;
        case 16:
          b(1);
          break;
        case 15:
        case 14:
          break;
        default:
          return G;
      }
    }
  }
  function b(G, e1 = [], f1 = []) {
    if (A(G), e1.length + f1.length > 0) {
      let le = n.getToken();
      for (; le !== 17;) {
        if (e1.indexOf(le) !== -1) {
          k();
          break;
        } else if (f1.indexOf(le) !== -1) break;
        le = k();
      }
    }
  }
  function n1(G) {
    let e1 = n.getTokenValue();
    return G ? C(e1) : (m(e1), i.push(e1)), k(), !0;
  }
  function Re() {
    switch (n.getToken()) {
      case 11:
        let G = n.getTokenValue(),
          e1 = Number(G);
        isNaN(e1) && (b(2), e1 = 0), C(e1);
        break;
      case 7:
        C(null);
        break;
      case 8:
        C(!0);
        break;
      case 9:
        C(!1);
        break;
      default:
        return !1;
    }
    return k(), !0;
  }
  function z() {
    return n.getToken() !== 10 ? (b(3, [], [2, 5]), !1) : (n1(!1), n.getToken() === 6 ? (v(":"), k(), ae() || b(4, [], [2, 5])) : b(5, [], [2, 5]), i.pop(), !0);
  }
  function t1() {
    d(), k();
    let G = !1;
    for (; n.getToken() !== 2 && n.getToken() !== 17;) {
      if (n.getToken() === 5) {
        if (G || b(4, [], []), v(","), k(), n.getToken() === 2 && w) break;
      } else G && b(6, [], []);
      z() || b(4, [], [2, 5]), G = !0;
    }
    return E(), n.getToken() !== 2 ? b(7, [2], []) : k(), !0;
  }
  function ze() {
    _(), k();
    let G = !0,
      e1 = !1;
    for (; n.getToken() !== 4 && n.getToken() !== 17;) {
      if (n.getToken() === 5) {
        if (e1 || b(4, [], []), v(","), k(), n.getToken() === 4 && w) break;
      } else e1 && b(6, [], []);
      G ? (i.push(0), G = !1) : i[i.length - 1]++, ae() || b(4, [], [4, 5]), e1 = !0;
    }
    return O(), G || i.pop(), n.getToken() !== 4 ? b(8, [4], []) : k(), !0;
  }
  function ae() {
    switch (n.getToken()) {
      case 3:
        return ze();
      case 1:
        return t1();
      case 10:
        return n1(!0);
      default:
        return Re();
    }
  }
  return k(), n.getToken() === 17 ? r.allowEmptyContent ? !0 : (b(4, [], []), !1) : ae() ? (n.getToken() !== 17 && b(9, [], []), !0) : (b(4, [], []), !1);
}
function un(t) {
  switch (typeof t) {
    case "boolean":
      return "boolean";
    case "number":
      return "number";
    case "string":
      return "string";
    case "object":
      {
        if (t) {
          if (Array.isArray(t)) return "array";
        } else return "null";
        return "object";
      }
    default:
      return "null";
  }
}
var cn;
(function (t) {
  t[t.None = 0] = "None", t[t.UnexpectedEndOfComment = 1] = "UnexpectedEndOfComment", t[t.UnexpectedEndOfString = 2] = "UnexpectedEndOfString", t[t.UnexpectedEndOfNumber = 3] = "UnexpectedEndOfNumber", t[t.InvalidUnicode = 4] = "InvalidUnicode", t[t.InvalidEscapeCharacter = 5] = "InvalidEscapeCharacter", t[t.InvalidCharacter = 6] = "InvalidCharacter";
})(cn || (cn = {}));
var fn;
(function (t) {
  t[t.OpenBraceToken = 1] = "OpenBraceToken", t[t.CloseBraceToken = 2] = "CloseBraceToken", t[t.OpenBracketToken = 3] = "OpenBracketToken", t[t.CloseBracketToken = 4] = "CloseBracketToken", t[t.CommaToken = 5] = "CommaToken", t[t.ColonToken = 6] = "ColonToken", t[t.NullKeyword = 7] = "NullKeyword", t[t.TrueKeyword = 8] = "TrueKeyword", t[t.FalseKeyword = 9] = "FalseKeyword", t[t.StringLiteral = 10] = "StringLiteral", t[t.NumericLiteral = 11] = "NumericLiteral", t[t.LineCommentTrivia = 12] = "LineCommentTrivia", t[t.BlockCommentTrivia = 13] = "BlockCommentTrivia", t[t.LineBreakTrivia = 14] = "LineBreakTrivia", t[t.Trivia = 15] = "Trivia", t[t.Unknown = 16] = "Unknown", t[t.EOF = 17] = "EOF";
})(fn || (fn = {}));
var Tn = ln;
var Jt = Qt,
  q = Xt;
var Ye = ot;
var hn;
(function (t) {
  t[t.InvalidSymbol = 1] = "InvalidSymbol", t[t.InvalidNumberFormat = 2] = "InvalidNumberFormat", t[t.PropertyNameExpected = 3] = "PropertyNameExpected", t[t.ValueExpected = 4] = "ValueExpected", t[t.ColonExpected = 5] = "ColonExpected", t[t.CommaExpected = 6] = "CommaExpected", t[t.CloseBraceExpected = 7] = "CloseBraceExpected", t[t.CloseBracketExpected = 8] = "CloseBracketExpected", t[t.EndOfFileExpected = 9] = "EndOfFileExpected", t[t.InvalidCommentToken = 10] = "InvalidCommentToken", t[t.UnexpectedEndOfComment = 11] = "UnexpectedEndOfComment", t[t.UnexpectedEndOfString = 12] = "UnexpectedEndOfString", t[t.UnexpectedEndOfNumber = 13] = "UnexpectedEndOfNumber", t[t.InvalidUnicode = 14] = "InvalidUnicode", t[t.InvalidEscapeCharacter = 15] = "InvalidEscapeCharacter", t[t.InvalidCharacter = 16] = "InvalidCharacter";
})(hn || (hn = {}));
var Zt = require("vscode"),
  at = Zt.l10n.t("This activation event cannot be explicitly listed by your extension."),
  lt = Zt.l10n.t("This activation event can be removed as VS Code generates these automatically from your package.json contribution declarations.");