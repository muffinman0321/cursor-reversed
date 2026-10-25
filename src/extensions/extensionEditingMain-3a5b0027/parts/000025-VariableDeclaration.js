var D1 = S(Be => {
  "use strict";

  var g = Be.NAMESPACES = {
    HTML: "http://www.w3.org/1999/xhtml",
    MATHML: "http://www.w3.org/1998/Math/MathML",
    SVG: "http://www.w3.org/2000/svg",
    XLINK: "http://www.w3.org/1999/xlink",
    XML: "http://www.w3.org/XML/1998/namespace",
    XMLNS: "http://www.w3.org/2000/xmlns/"
  };
  Be.ATTRS = {
    TYPE: "type",
    ACTION: "action",
    ENCODING: "encoding",
    PROMPT: "prompt",
    NAME: "name",
    COLOR: "color",
    FACE: "face",
    SIZE: "size"
  };
  Be.DOCUMENT_MODE = {
    NO_QUIRKS: "no-quirks",
    QUIRKS: "quirks",
    LIMITED_QUIRKS: "limited-quirks"
  };
  var I = Be.TAG_NAMES = {
      A: "a",
      ADDRESS: "address",
      ANNOTATION_XML: "annotation-xml",
      APPLET: "applet",
      AREA: "area",
      ARTICLE: "article",
      ASIDE: "aside",
      B: "b",
      BASE: "base",
      BASEFONT: "basefont",
      BGSOUND: "bgsound",
      BIG: "big",
      BLOCKQUOTE: "blockquote",
      BODY: "body",
      BR: "br",
      BUTTON: "button",
      CAPTION: "caption",
      CENTER: "center",
      CODE: "code",
      COL: "col",
      COLGROUP: "colgroup",
      DD: "dd",
      DESC: "desc",
      DETAILS: "details",
      DIALOG: "dialog",
      DIR: "dir",
      DIV: "div",
      DL: "dl",
      DT: "dt",
      EM: "em",
      EMBED: "embed",
      FIELDSET: "fieldset",
      FIGCAPTION: "figcaption",
      FIGURE: "figure",
      FONT: "font",
      FOOTER: "footer",
      FOREIGN_OBJECT: "foreignObject",
      FORM: "form",
      FRAME: "frame",
      FRAMESET: "frameset",
      H1: "h1",
      H2: "h2",
      H3: "h3",
      H4: "h4",
      H5: "h5",
      H6: "h6",
      HEAD: "head",
      HEADER: "header",
      HGROUP: "hgroup",
      HR: "hr",
      HTML: "html",
      I: "i",
      IMG: "img",
      IMAGE: "image",
      INPUT: "input",
      IFRAME: "iframe",
      KEYGEN: "keygen",
      LABEL: "label",
      LI: "li",
      LINK: "link",
      LISTING: "listing",
      MAIN: "main",
      MALIGNMARK: "malignmark",
      MARQUEE: "marquee",
      MATH: "math",
      MENU: "menu",
      MENUITEM: "menuitem",
      META: "meta",
      MGLYPH: "mglyph",
      MI: "mi",
      MO: "mo",
      MN: "mn",
      MS: "ms",
      MTEXT: "mtext",
      NAV: "nav",
      NOBR: "nobr",
      NOFRAMES: "noframes",
      NOEMBED: "noembed",
      NOSCRIPT: "noscript",
      OBJECT: "object",
      OL: "ol",
      OPTGROUP: "optgroup",
      OPTION: "option",
      P: "p",
      PARAM: "param",
      PLAINTEXT: "plaintext",
      PRE: "pre",
      RB: "rb",
      RP: "rp",
      RT: "rt",
      RTC: "rtc",
      RUBY: "ruby",
      S: "s",
      SCRIPT: "script",
      SECTION: "section",
      SELECT: "select",
      SOURCE: "source",
      SMALL: "small",
      SPAN: "span",
      STRIKE: "strike",
      STRONG: "strong",
      STYLE: "style",
      SUB: "sub",
      SUMMARY: "summary",
      SUP: "sup",
      TABLE: "table",
      TBODY: "tbody",
      TEMPLATE: "template",
      TEXTAREA: "textarea",
      TFOOT: "tfoot",
      TD: "td",
      TH: "th",
      THEAD: "thead",
      TITLE: "title",
      TR: "tr",
      TRACK: "track",
      TT: "tt",
      U: "u",
      UL: "ul",
      SVG: "svg",
      VAR: "var",
      WBR: "wbr",
      XMP: "xmp"
    },
    N = Be.SPECIAL_ELEMENTS = Object.create(null);
  N[g.HTML] = Object.create(null);
  N[g.HTML][I.ADDRESS] = !0;
  N[g.HTML][I.APPLET] = !0;
  N[g.HTML][I.AREA] = !0;
  N[g.HTML][I.ARTICLE] = !0;
  N[g.HTML][I.ASIDE] = !0;
  N[g.HTML][I.BASE] = !0;
  N[g.HTML][I.BASEFONT] = !0;
  N[g.HTML][I.BGSOUND] = !0;
  N[g.HTML][I.BLOCKQUOTE] = !0;
  N[g.HTML][I.BODY] = !0;
  N[g.HTML][I.BR] = !0;
  N[g.HTML][I.BUTTON] = !0;
  N[g.HTML][I.CAPTION] = !0;
  N[g.HTML][I.CENTER] = !0;
  N[g.HTML][I.COL] = !0;
  N[g.HTML][I.COLGROUP] = !0;
  N[g.HTML][I.DD] = !0;
  N[g.HTML][I.DETAILS] = !0;
  N[g.HTML][I.DIR] = !0;
  N[g.HTML][I.DIV] = !0;
  N[g.HTML][I.DL] = !0;
  N[g.HTML][I.DT] = !0;
  N[g.HTML][I.EMBED] = !0;
  N[g.HTML][I.FIELDSET] = !0;
  N[g.HTML][I.FIGCAPTION] = !0;
  N[g.HTML][I.FIGURE] = !0;
  N[g.HTML][I.FOOTER] = !0;
  N[g.HTML][I.FORM] = !0;
  N[g.HTML][I.FRAME] = !0;
  N[g.HTML][I.FRAMESET] = !0;
  N[g.HTML][I.H1] = !0;
  N[g.HTML][I.H2] = !0;
  N[g.HTML][I.H3] = !0;
  N[g.HTML][I.H4] = !0;
  N[g.HTML][I.H5] = !0;
  N[g.HTML][I.H6] = !0;
  N[g.HTML][I.HEAD] = !0;
  N[g.HTML][I.HEADER] = !0;
  N[g.HTML][I.HGROUP] = !0;
  N[g.HTML][I.HR] = !0;
  N[g.HTML][I.HTML] = !0;
  N[g.HTML][I.IFRAME] = !0;
  N[g.HTML][I.IMG] = !0;
  N[g.HTML][I.INPUT] = !0;
  N[g.HTML][I.LI] = !0;
  N[g.HTML][I.LINK] = !0;
  N[g.HTML][I.LISTING] = !0;
  N[g.HTML][I.MAIN] = !0;
  N[g.HTML][I.MARQUEE] = !0;
  N[g.HTML][I.MENU] = !0;
  N[g.HTML][I.META] = !0;
  N[g.HTML][I.NAV] = !0;
  N[g.HTML][I.NOEMBED] = !0;
  N[g.HTML][I.NOFRAMES] = !0;
  N[g.HTML][I.NOSCRIPT] = !0;
  N[g.HTML][I.OBJECT] = !0;
  N[g.HTML][I.OL] = !0;
  N[g.HTML][I.P] = !0;
  N[g.HTML][I.PARAM] = !0;
  N[g.HTML][I.PLAINTEXT] = !0;
  N[g.HTML][I.PRE] = !0;
  N[g.HTML][I.SCRIPT] = !0;
  N[g.HTML][I.SECTION] = !0;
  N[g.HTML][I.SELECT] = !0;
  N[g.HTML][I.SOURCE] = !0;
  N[g.HTML][I.STYLE] = !0;
  N[g.HTML][I.SUMMARY] = !0;
  N[g.HTML][I.TABLE] = !0;
  N[g.HTML][I.TBODY] = !0;
  N[g.HTML][I.TD] = !0;
  N[g.HTML][I.TEMPLATE] = !0;
  N[g.HTML][I.TEXTAREA] = !0;
  N[g.HTML][I.TFOOT] = !0;
  N[g.HTML][I.TH] = !0;
  N[g.HTML][I.THEAD] = !0;
  N[g.HTML][I.TITLE] = !0;
  N[g.HTML][I.TR] = !0;
  N[g.HTML][I.TRACK] = !0;
  N[g.HTML][I.UL] = !0;
  N[g.HTML][I.WBR] = !0;
  N[g.HTML][I.XMP] = !0;
  N[g.MATHML] = Object.create(null);
  N[g.MATHML][I.MI] = !0;
  N[g.MATHML][I.MO] = !0;
  N[g.MATHML][I.MN] = !0;
  N[g.MATHML][I.MS] = !0;
  N[g.MATHML][I.MTEXT] = !0;
  N[g.MATHML][I.ANNOTATION_XML] = !0;
  N[g.SVG] = Object.create(null);
  N[g.SVG][I.TITLE] = !0;
  N[g.SVG][I.FOREIGN_OBJECT] = !0;
  N[g.SVG][I.DESC] = !0;
});
var ca = S((U4, ua) => {
  "use strict";

  var aa = D1(),
    x = aa.TAG_NAMES,
    J = aa.NAMESPACES;
  function la(t) {
    switch (t.length) {
      case 1:
        return t === x.P;
      case 2:
        return t === x.RB || t === x.RP || t === x.RT || t === x.DD || t === x.DT || t === x.LI;
      case 3:
        return t === x.RTC;
      case 6:
        return t === x.OPTION;
      case 8:
        return t === x.OPTGROUP || t === x.MENUITEM;
    }
    return !1;
  }
  function Mt(t, e) {
    switch (t.length) {
      case 2:
        if (t === x.TD || t === x.TH) return e === J.HTML;
        if (t === x.MI || t === x.MO || t === x.MN || t === x.MS) return e === J.MATHML;
        break;
      case 4:
        if (t === x.HTML) return e === J.HTML;
        if (t === x.DESC) return e === J.SVG;
        break;
      case 5:
        if (t === x.TABLE) return e === J.HTML;
        if (t === x.MTEXT) return e === J.MATHML;
        if (t === x.TITLE) return e === J.SVG;
        break;
      case 6:
        return (t === x.APPLET || t === x.OBJECT) && e === J.HTML;
      case 7:
        return (t === x.CAPTION || t === x.MARQUEE) && e === J.HTML;
      case 8:
        return t === x.TEMPLATE && e === J.HTML;
      case 13:
        return t === x.FOREIGN_OBJECT && e === J.SVG;
      case 14:
        return t === x.ANNOTATION_XML && e === J.MATHML;
    }
    return !1;
  }
  var Q = ua.exports = function (t, e) {
    this.stackTop = -1, this.items = [], this.current = t, this.currentTagName = null, this.currentTmplContent = null, this.tmplCount = 0, this.treeAdapter = e;
  };
  Q.prototype._indexOf = function (t) {
    for (var e = -1, r = this.stackTop; r >= 0; r--) if (this.items[r] === t) {
      e = r;
      break;
    }
    return e;
  };
  Q.prototype._isInTemplate = function () {
    return this.currentTagName === x.TEMPLATE && this.treeAdapter.getNamespaceURI(this.current) === J.HTML;
  };
  Q.prototype._updateCurrentElement = function () {
    this.current = this.items[this.stackTop], this.currentTagName = this.current && this.treeAdapter.getTagName(this.current), this.currentTmplContent = this._isInTemplate() ? this.treeAdapter.getTemplateContent(this.current) : null;
  };
  Q.prototype.push = function (t) {
    this.items[++this.stackTop] = t, this._updateCurrentElement(), this._isInTemplate() && this.tmplCount++;
  };
  Q.prototype.pop = function () {
    this.stackTop--, this.tmplCount > 0 && this._isInTemplate() && this.tmplCount--, this._updateCurrentElement();
  };
  Q.prototype.replace = function (t, e) {
    var r = this._indexOf(t);
    this.items[r] = e, r === this.stackTop && this._updateCurrentElement();
  };
  Q.prototype.insertAfter = function (t, e) {
    var r = this._indexOf(t) + 1;
    this.items.splice(r, 0, e), r === ++this.stackTop && this._updateCurrentElement();
  };
  Q.prototype.popUntilTagNamePopped = function (t) {
    for (; this.stackTop > -1;) {
      var e = this.currentTagName,
        r = this.treeAdapter.getNamespaceURI(this.current);
      if (this.pop(), e === t && r === J.HTML) break;
    }
  };
  Q.prototype.popUntilElementPopped = function (t) {
    for (; this.stackTop > -1;) {
      var e = this.current;
      if (this.pop(), e === t) break;
    }
  };
  Q.prototype.popUntilNumberedHeaderPopped = function () {
    for (; this.stackTop > -1;) {
      var t = this.currentTagName,
        e = this.treeAdapter.getNamespaceURI(this.current);
      if (this.pop(), t === x.H1 || t === x.H2 || t === x.H3 || t === x.H4 || t === x.H5 || t === x.H6 && e === J.HTML) break;
    }
  };
  Q.prototype.popUntilTableCellPopped = function () {
    for (; this.stackTop > -1;) {
      var t = this.currentTagName,
        e = this.treeAdapter.getNamespaceURI(this.current);
      if (this.pop(), t === x.TD || t === x.TH && e === J.HTML) break;
    }
  };
  Q.prototype.popAllUpToHtmlElement = function () {
    this.stackTop = 0, this._updateCurrentElement();
  };
  Q.prototype.clearBackToTableContext = function () {
    for (; this.currentTagName !== x.TABLE && this.currentTagName !== x.TEMPLATE && this.currentTagName !== x.HTML || this.treeAdapter.getNamespaceURI(this.current) !== J.HTML;) this.pop();
  };
  Q.prototype.clearBackToTableBodyContext = function () {
    for (; this.currentTagName !== x.TBODY && this.currentTagName !== x.TFOOT && this.currentTagName !== x.THEAD && this.currentTagName !== x.TEMPLATE && this.currentTagName !== x.HTML || this.treeAdapter.getNamespaceURI(this.current) !== J.HTML;) this.pop();
  };
  Q.prototype.clearBackToTableRowContext = function () {
    for (; this.currentTagName !== x.TR && this.currentTagName !== x.TEMPLATE && this.currentTagName !== x.HTML || this.treeAdapter.getNamespaceURI(this.current) !== J.HTML;) this.pop();
  };
  Q.prototype.remove = function (t) {
    for (var e = this.stackTop; e >= 0; e--) if (this.items[e] === t) {
      this.items.splice(e, 1), this.stackTop--, this._updateCurrentElement();
      break;
    }
  };
  Q.prototype.tryPeekProperlyNestedBodyElement = function () {
    var t = this.items[1];
    return t && this.treeAdapter.getTagName(t) === x.BODY ? t : null;
  };
  Q.prototype.contains = function (t) {
    return this._indexOf(t) > -1;
  };
  Q.prototype.getCommonAncestor = function (t) {
    var e = this._indexOf(t);
    return --e >= 0 ? this.items[e] : null;
  };
  Q.prototype.isRootHtmlElementCurrent = function () {
    return this.stackTop === 0 && this.currentTagName === x.HTML;
  };
  Q.prototype.hasInScope = function (t) {
    for (var e = this.stackTop; e >= 0; e--) {
      var r = this.treeAdapter.getTagName(this.items[e]),
        n = this.treeAdapter.getNamespaceURI(this.items[e]);
      if (r === t && n === J.HTML) return !0;
      if (Mt(r, n)) return !1;
    }
    return !0;
  };
  Q.prototype.hasNumberedHeaderInScope = function () {
    for (var t = this.stackTop; t >= 0; t--) {
      var e = this.treeAdapter.getTagName(this.items[t]),
        r = this.treeAdapter.getNamespaceURI(this.items[t]);
      if ((e === x.H1 || e === x.H2 || e === x.H3 || e === x.H4 || e === x.H5 || e === x.H6) && r === J.HTML) return !0;
      if (Mt(e, r)) return !1;
    }
    return !0;
  };
  Q.prototype.hasInListItemScope = function (t) {
    for (var e = this.stackTop; e >= 0; e--) {
      var r = this.treeAdapter.getTagName(this.items[e]),
        n = this.treeAdapter.getNamespaceURI(this.items[e]);
      if (r === t && n === J.HTML) return !0;
      if ((r === x.UL || r === x.OL) && n === J.HTML || Mt(r, n)) return !1;
    }
    return !0;
  };
  Q.prototype.hasInButtonScope = function (t) {
    for (var e = this.stackTop; e >= 0; e--) {
      var r = this.treeAdapter.getTagName(this.items[e]),
        n = this.treeAdapter.getNamespaceURI(this.items[e]);
      if (r === t && n === J.HTML) return !0;
      if (r === x.BUTTON && n === J.HTML || Mt(r, n)) return !1;
    }
    return !0;
  };
  Q.prototype.hasInTableScope = function (t) {
    for (var e = this.stackTop; e >= 0; e--) {
      var r = this.treeAdapter.getTagName(this.items[e]),
        n = this.treeAdapter.getNamespaceURI(this.items[e]);
      if (n === J.HTML) {
        if (r === t) return !0;
        if (r === x.TABLE || r === x.TEMPLATE || r === x.HTML) return !1;
      }
    }
    return !0;
  };
  Q.prototype.hasTableBodyContextInTableScope = function () {
    for (var t = this.stackTop; t >= 0; t--) {
      var e = this.treeAdapter.getTagName(this.items[t]),
        r = this.treeAdapter.getNamespaceURI(this.items[t]);
      if (r === J.HTML) {
        if (e === x.TBODY || e === x.THEAD || e === x.TFOOT) return !0;
        if (e === x.TABLE || e === x.HTML) return !1;
      }
    }
    return !0;
  };
  Q.prototype.hasInSelectScope = function (t) {
    for (var e = this.stackTop; e >= 0; e--) {
      var r = this.treeAdapter.getTagName(this.items[e]),
        n = this.treeAdapter.getNamespaceURI(this.items[e]);
      if (n === J.HTML) {
        if (r === t) return !0;
        if (r !== x.OPTION && r !== x.OPTGROUP) return !1;
      }
    }
    return !0;
  };
  Q.prototype.generateImpliedEndTags = function () {
    for (; la(this.currentTagName);) this.pop();
  };
  Q.prototype.generateImpliedEndTagsWithExclusion = function (t) {
    for (; la(this.currentTagName) && this.currentTagName !== t;) this.pop();
  };
});
var ha = S((q4, fa) => {
  "use strict";

  var Dt = 3,
    a1 = fa.exports = function (t) {
      this.length = 0, this.entries = [], this.treeAdapter = t, this.bookmark = null;
    };
  a1.MARKER_ENTRY = "MARKER_ENTRY";
  a1.ELEMENT_ENTRY = "ELEMENT_ENTRY";
  a1.prototype._getNoahArkConditionCandidates = function (t) {
    var e = [];
    if (this.length >= Dt) for (var r = this.treeAdapter.getAttrList(t).length, n = this.treeAdapter.getTagName(t), i = this.treeAdapter.getNamespaceURI(t), o = this.length - 1; o >= 0; o--) {
      var a = this.entries[o];
      if (a.type === a1.MARKER_ENTRY) break;
      var l = a.element,
        u = this.treeAdapter.getAttrList(l),
        c = this.treeAdapter.getTagName(l) === n && this.treeAdapter.getNamespaceURI(l) === i && u.length === r;
      c && e.push({
        idx: o,
        attrs: u
      });
    }
    return e.length < Dt ? [] : e;
  };
  a1.prototype._ensureNoahArkCondition = function (t) {
    var e = this._getNoahArkConditionCandidates(t),
      r = e.length;
    if (r) {
      for (var n = this.treeAdapter.getAttrList(t), i = n.length, o = Object.create(null), a = 0; a < i; a++) {
        var l = n[a];
        o[l.name] = l.value;
      }
      for (a = 0; a < i; a++) for (var u = 0; u < r; u++) {
        var c = e[u].attrs[a];
        if (o[c.name] !== c.value && (e.splice(u, 1), r--), e.length < Dt) return;
      }
      for (a = r - 1; a >= Dt - 1; a--) this.entries.splice(e[a].idx, 1), this.length--;
    }
  };
  a1.prototype.insertMarker = function () {
    this.entries.push({
      type: a1.MARKER_ENTRY
    }), this.length++;
  };
  a1.prototype.pushElement = function (t, e) {
    this._ensureNoahArkCondition(t), this.entries.push({
      type: a1.ELEMENT_ENTRY,
      element: t,
      token: e
    }), this.length++;
  };
  a1.prototype.insertElementAfterBookmark = function (t, e) {
    for (var r = this.length - 1; r >= 0 && this.entries[r] !== this.bookmark; r--);
    this.entries.splice(r + 1, 0, {
      type: a1.ELEMENT_ENTRY,
      element: t,
      token: e
    }), this.length++;
  };
  a1.prototype.removeEntry = function (t) {
    for (var e = this.length - 1; e >= 0; e--) if (this.entries[e] === t) {
      this.entries.splice(e, 1), this.length--;
      break;
    }
  };
  a1.prototype.clearToLastMarker = function () {
    for (; this.length;) {
      var t = this.entries.pop();
      if (this.length--, t.type === a1.MARKER_ENTRY) break;
    }
  };
  a1.prototype.getElementEntryInScopeWithTagName = function (t) {
    for (var e = this.length - 1; e >= 0; e--) {
      var r = this.entries[e];
      if (r.type === a1.MARKER_ENTRY) return null;
      if (this.treeAdapter.getTagName(r.element) === t) return r;
    }
    return null;
  };
  a1.prototype.getElementEntry = function (t) {
    for (var e = this.length - 1; e >= 0; e--) {
      var r = this.entries[e];
      if (r.type === a1.ELEMENT_ENTRY && r.element === t) return r;
    }
    return null;
  };
});
var et = S((G4, Ta) => {
  "use strict";

  var Ql = Ta.exports = function (t) {
    var e = {},
      r = this._getOverriddenMethods(this, e);
    Object.keys(r).forEach(function (n) {
      typeof r[n] == "function" && (e[n] = t[n], t[n] = r[n]);
    });
  };
  Ql.prototype._getOverriddenMethods = function () {
    throw new Error("Not implemented");
  };
});
var Pr = S((K4, Ea) => {
  "use strict";

  var pa = et(),
    Xl = require("util").inherits,
    $l = He(),
    Jl = $l.CODE_POINTS,
    yr = Ea.exports = function (t) {
      return t.__locTracker || (t.__locTracker = this, pa.call(this, t), this.preprocessor = t, this.isEol = !1, this.lineStartPos = 0, this.droppedBufferSize = 0, this.col = -1, this.line = 1), t.__locTracker;
    };
  Xl(yr, pa);
  Object.defineProperty(yr.prototype, "offset", {
    get: function () {
      return this.droppedBufferSize + this.preprocessor.pos;
    }
  });
  yr.prototype._getOverriddenMethods = function (t, e) {
    return {
      advance: function () {
        var r = e.advance.call(this);
        return t.isEol && (t.isEol = !1, t.line++, t.lineStartPos = t.offset), r === Jl.LINE_FEED && (t.isEol = !0), t.col = t.offset - t.lineStartPos + 1, r;
      },
      retreat: function () {
        e.retreat.call(this), t.isEol = !1, t.col = t.offset - t.lineStartPos + 1;
      },
      dropParsedChunk: function () {
        var r = this.pos;
        e.dropParsedChunk.call(this), t.droppedBufferSize += r - this.pos;
      }
    };
  };
});
var Hr = S((z4, _a) => {
  "use strict";

  var da = et(),
    ma = Oe(),
    Zl = Pr(),
    e5 = require("util").inherits,
    Lt = _a.exports = function (t) {
      da.call(this, t), this.tokenizer = t, this.posTracker = new Zl(t.preprocessor), this.currentAttrLocation = null, this.currentTokenLocation = null;
    };
  e5(Lt, da);
  Lt.prototype._getCurrentLocation = function () {
    return {
      line: this.posTracker.line,
      col: this.posTracker.col,
      startOffset: this.posTracker.offset,
      endOffset: -1
    };
  };
  Lt.prototype._attachCurrentAttrLocationInfo = function () {
    this.currentAttrLocation.endOffset = this.posTracker.offset;
    var t = this.tokenizer.currentToken,
      e = this.tokenizer.currentAttr;
    t.location.attrs || (t.location.attrs = Object.create(null)), t.location.attrs[e.name] = this.currentAttrLocation;
  };
  Lt.prototype._getOverriddenMethods = function (t, e) {
    var r = {
      _createStartTagToken: function () {
        e._createStartTagToken.call(this), this.currentToken.location = t.currentTokenLocation;
      },
      _createEndTagToken: function () {
        e._createEndTagToken.call(this), this.currentToken.location = t.currentTokenLocation;
      },
      _createCommentToken: function () {
        e._createCommentToken.call(this), this.currentToken.location = t.currentTokenLocation;
      },
      _createDoctypeToken: function (n) {
        e._createDoctypeToken.call(this, n), this.currentToken.location = t.currentTokenLocation;
      },
      _createCharacterToken: function (n, i) {
        e._createCharacterToken.call(this, n, i), this.currentCharacterToken.location = t.currentTokenLocation;
      },
      _createAttr: function (n) {
        e._createAttr.call(this, n), t.currentAttrLocation = t._getCurrentLocation();
      },
      _leaveAttrName: function (n) {
        e._leaveAttrName.call(this, n), t._attachCurrentAttrLocationInfo();
      },
      _leaveAttrValue: function (n) {
        e._leaveAttrValue.call(this, n), t._attachCurrentAttrLocationInfo();
      },
      _emitCurrentToken: function () {
        this.currentCharacterToken && (this.currentCharacterToken.location.endOffset = this.currentToken.location.startOffset), this.currentToken.location.endOffset = t.posTracker.offset + 1, e._emitCurrentToken.call(this);
      },
      _emitCurrentCharacterToken: function () {
        this.currentCharacterToken && this.currentCharacterToken.location.endOffset === -1 && (this.currentCharacterToken.location.endOffset = t.posTracker.offset), e._emitCurrentCharacterToken.call(this);
      }
    };
    return Object.keys(ma.MODE).forEach(function (n) {
      var i = ma.MODE[n];
      r[i] = function (o) {
        t.currentTokenLocation = t._getCurrentLocation(), e[i].call(this, o);
      };
    }), r;
  };
});
var Sa = S((V4, Na) => {
  "use strict";

  var Aa = et(),
    t5 = require("util").inherits,
    ga = Na.exports = function (t, e) {
      Aa.call(this, t), this.onItemPop = e.onItemPop;
    };
  t5(ga, Aa);
  ga.prototype._getOverriddenMethods = function (t, e) {
    return {
      pop: function () {
        t.onItemPop(this.current), e.pop.call(this);
      },
      popAllUpToHtmlElement: function () {
        for (var r = this.stackTop; r > 0; r--) t.onItemPop(this.items[r]);
        e.popAllUpToHtmlElement.call(this);
      },
      remove: function (r) {
        t.onItemPop(this.current), e.remove.call(this, r);
      }
    };
  };
});
var Ia = S((Y4, ka) => {
  "use strict";

  var Oa = et(),
    wr = Oe(),
    r5 = Hr(),
    n5 = Pr(),
    i5 = Sa(),
    s5 = D1(),
    o5 = require("util").inherits,
    Fr = s5.TAG_NAMES,
    yt = ka.exports = function (t) {
      Oa.call(this, t), this.parser = t, this.posTracker = null, this.lastStartTagToken = null, this.lastFosterParentingLocation = null, this.currentToken = null;
    };
  o5(yt, Oa);
  yt.prototype._setStartLocation = function (t) {
    this.lastStartTagToken ? (t.__location = Object.create(this.lastStartTagToken.location), t.__location.startTag = this.lastStartTagToken.location) : t.__location = null;
  };
  yt.prototype._setEndLocation = function (t, e) {
    var r = t.__location;
    if (r) if (e.location) {
      var n = e.location,
        i = this.parser.treeAdapter.getTagName(t),
        o = e.type === wr.END_TAG_TOKEN && i === e.tagName;
      o ? (r.endTag = Object.create(n), r.endOffset = n.endOffset) : r.endOffset = n.startOffset;
    } else e.type === wr.EOF_TOKEN && (r.endOffset = this.posTracker.offset);
  };
  yt.prototype._getOverriddenMethods = function (t, e) {
    return {
      _bootstrap: function (r, n) {
        e._bootstrap.call(this, r, n), t.lastStartTagToken = null, t.lastFosterParentingLocation = null, t.currentToken = null, t.posTracker = new n5(this.tokenizer.preprocessor), new r5(this.tokenizer), new i5(this.openElements, {
          onItemPop: function (i) {
            t._setEndLocation(i, t.currentToken);
          }
        });
      },
      _runParsingLoop: function (r) {
        e._runParsingLoop.call(this, r);
        for (var n = this.openElements.stackTop; n >= 0; n--) t._setEndLocation(this.openElements.items[n], t.currentToken);
      },
      _processTokenInForeignContent: function (r) {
        t.currentToken = r, e._processTokenInForeignContent.call(this, r);
      },
      _processToken: function (r) {
        t.currentToken = r, e._processToken.call(this, r);
        var n = r.type === wr.END_TAG_TOKEN && (r.tagName === Fr.HTML || r.tagName === Fr.BODY && this.openElements.hasInScope(Fr.BODY));
        if (n) for (var i = this.openElements.stackTop; i >= 0; i--) {
          var o = this.openElements.items[i];
          if (this.treeAdapter.getTagName(o) === r.tagName) {
            t._setEndLocation(o, r);
            break;
          }
        }
      },
      _setDocumentType: function (r) {
        e._setDocumentType.call(this, r);
        for (var n = this.treeAdapter.getChildNodes(this.document), i = n.length, o = 0; o < i; o++) {
          var a = n[o];
          if (this.treeAdapter.isDocumentTypeNode(a)) {
            a.__location = r.location;
            break;
          }
        }
      },
      _attachElementToTree: function (r) {
        t._setStartLocation(r), t.lastStartTagToken = null, e._attachElementToTree.call(this, r);
      },
      _appendElement: function (r, n) {
        t.lastStartTagToken = r, e._appendElement.call(this, r, n);
      },
      _insertElement: function (r, n) {
        t.lastStartTagToken = r, e._insertElement.call(this, r, n);
      },
      _insertTemplate: function (r) {
        t.lastStartTagToken = r, e._insertTemplate.call(this, r);
        var n = this.treeAdapter.getTemplateContent(this.openElements.current);
        n.__location = null;
      },
      _insertFakeRootElement: function () {
        e._insertFakeRootElement.call(this), this.openElements.current.__location = null;
      },
      _appendCommentNode: function (r, n) {
        e._appendCommentNode.call(this, r, n);
        var i = this.treeAdapter.getChildNodes(n),
          o = i[i.length - 1];
        o.__location = r.location;
      },
      _findFosterParentingLocation: function () {
        return t.lastFosterParentingLocation = e._findFosterParentingLocation.call(this), t.lastFosterParentingLocation;
      },
      _insertCharacters: function (r) {
        e._insertCharacters.call(this, r);
        var n = this._shouldFosterParentOnInsertion(),
          i = n && t.lastFosterParentingLocation.parent || this.openElements.currentTmplContent || this.openElements.current,
          o = this.treeAdapter.getChildNodes(i),
          a = n && t.lastFosterParentingLocation.beforeElement ? o.indexOf(t.lastFosterParentingLocation.beforeElement) - 1 : o.length - 1,
          l = o[a];
        l.__location ? l.__location.endOffset = r.location.endOffset : l.__location = r.location;
      }
    };
  };
});
var Pt = S(Y => {
  "use strict";

  var a5 = D1().DOCUMENT_MODE;
  Y.createDocument = function () {
    return {
      nodeName: "#document",
      mode: a5.NO_QUIRKS,
      childNodes: []
    };
  };
  Y.createDocumentFragment = function () {
    return {
      nodeName: "#document-fragment",
      childNodes: []
    };
  };
  Y.createElement = function (t, e, r) {
    return {
      nodeName: t,
      tagName: t,
      attrs: r,
      namespaceURI: e,
      childNodes: [],
      parentNode: null
    };
  };
  Y.createCommentNode = function (t) {
    return {
      nodeName: "#comment",
      data: t,
      parentNode: null
    };
  };
  var Ca = function (t) {
      return {
        nodeName: "#text",
        value: t,
        parentNode: null
      };
    },
    va = Y.appendChild = function (t, e) {
      t.childNodes.push(e), e.parentNode = t;
    },
    l5 = Y.insertBefore = function (t, e, r) {
      var n = t.childNodes.indexOf(r);
      t.childNodes.splice(n, 0, e), e.parentNode = t;
    };
  Y.setTemplateContent = function (t, e) {
    t.content = e;
  };
  Y.getTemplateContent = function (t) {
    return t.content;
  };
  Y.setDocumentType = function (t, e, r, n) {
    for (var i = null, o = 0; o < t.childNodes.length; o++) if (t.childNodes[o].nodeName === "#documentType") {
      i = t.childNodes[o];
      break;
    }
    i ? (i.name = e, i.publicId = r, i.systemId = n) : va(t, {
      nodeName: "#documentType",
      name: e,
      publicId: r,
      systemId: n
    });
  };
  Y.setDocumentMode = function (t, e) {
    t.mode = e;
  };
  Y.getDocumentMode = function (t) {
    return t.mode;
  };
  Y.detachNode = function (t) {
    if (t.parentNode) {
      var e = t.parentNode.childNodes.indexOf(t);
      t.parentNode.childNodes.splice(e, 1), t.parentNode = null;
    }
  };
  Y.insertText = function (t, e) {
    if (t.childNodes.length) {
      var r = t.childNodes[t.childNodes.length - 1];
      if (r.nodeName === "#text") {
        r.value += e;
        return;
      }
    }
    va(t, Ca(e));
  };
  Y.insertTextBefore = function (t, e, r) {
    var n = t.childNodes[t.childNodes.indexOf(r) - 1];
    n && n.nodeName === "#text" ? n.value += e : l5(t, Ca(e), r);
  };
  Y.adoptAttributes = function (t, e) {
    for (var r = [], n = 0; n < t.attrs.length; n++) r.push(t.attrs[n].name);
    for (var i = 0; i < e.length; i++) r.indexOf(e[i].name) === -1 && t.attrs.push(e[i]);
  };
  Y.getFirstChild = function (t) {
    return t.childNodes[0];
  };
  Y.getChildNodes = function (t) {
    return t.childNodes;
  };
  Y.getParentNode = function (t) {
    return t.parentNode;
  };
  Y.getAttrList = function (t) {
    return t.attrs;
  };
  Y.getTagName = function (t) {
    return t.tagName;
  };
  Y.getNamespaceURI = function (t) {
    return t.namespaceURI;
  };
  Y.getTextNodeContent = function (t) {
    return t.value;
  };
  Y.getCommentNodeContent = function (t) {
    return t.data;
  };
  Y.getDocumentTypeNodeName = function (t) {
    return t.name;
  };
  Y.getDocumentTypeNodePublicId = function (t) {
    return t.publicId;
  };
  Y.getDocumentTypeNodeSystemId = function (t) {
    return t.systemId;
  };
  Y.isTextNode = function (t) {
    return t.nodeName === "#text";
  };
  Y.isCommentNode = function (t) {
    return t.nodeName === "#comment";
  };
  Y.isDocumentTypeNode = function (t) {
    return t.nodeName === "#documentType";
  };
  Y.isElementNode = function (t) {
    return !!t.tagName;
  };
});
var Ht = S((W4, Ra) => {
  "use strict";

  Ra.exports = function (e, r) {
    return r = r || Object.create(null), [e, r].reduce(function (n, i) {
      return Object.keys(i).forEach(function (o) {
        n[o] = i[o];
      }), n;
    }, Object.create(null));
  };
});
var Ft = S(Br => {
  "use strict";

  var Ue = D1().DOCUMENT_MODE,
    u5 = "html",
    c5 = "http://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd",
    Ma = ["+//silmaril//dtd html pro v0r11 19970101//en", "-//advasoft ltd//dtd html 3.0 aswedit + extensions//en", "-//as//dtd html 3.0 aswedit + extensions//en", "-//ietf//dtd html 2.0 level 1//en", "-//ietf//dtd html 2.0 level 2//en", "-//ietf//dtd html 2.0 strict level 1//en", "-//ietf//dtd html 2.0 strict level 2//en", "-//ietf//dtd html 2.0 strict//en", "-//ietf//dtd html 2.0//en", "-//ietf//dtd html 2.1e//en", "-//ietf//dtd html 3.0//en", "-//ietf//dtd html 3.0//en//", "-//ietf//dtd html 3.2 final//en", "-//ietf//dtd html 3.2//en", "-//ietf//dtd html 3//en", "-//ietf//dtd html level 0//en", "-//ietf//dtd html level 0//en//2.0", "-//ietf//dtd html level 1//en", "-//ietf//dtd html level 1//en//2.0", "-//ietf//dtd html level 2//en", "-//ietf//dtd html level 2//en//2.0", "-//ietf//dtd html level 3//en", "-//ietf//dtd html level 3//en//3.0", "-//ietf//dtd html strict level 0//en", "-//ietf//dtd html strict level 0//en//2.0", "-//ietf//dtd html strict level 1//en", "-//ietf//dtd html strict level 1//en//2.0", "-//ietf//dtd html strict level 2//en", "-//ietf//dtd html strict level 2//en//2.0", "-//ietf//dtd html strict level 3//en", "-//ietf//dtd html strict level 3//en//3.0", "-//ietf//dtd html strict//en", "-//ietf//dtd html strict//en//2.0", "-//ietf//dtd html strict//en//3.0", "-//ietf//dtd html//en", "-//ietf//dtd html//en//2.0", "-//ietf//dtd html//en//3.0", "-//metrius//dtd metrius presentational//en", "-//microsoft//dtd internet explorer 2.0 html strict//en", "-//microsoft//dtd internet explorer 2.0 html//en", "-//microsoft//dtd internet explorer 2.0 tables//en", "-//microsoft//dtd internet explorer 3.0 html strict//en", "-//microsoft//dtd internet explorer 3.0 html//en", "-//microsoft//dtd internet explorer 3.0 tables//en", "-//netscape comm. corp.//dtd html//en", "-//netscape comm. corp.//dtd strict html//en", "-//o'reilly and associates//dtd html 2.0//en", "-//o'reilly and associates//dtd html extended 1.0//en", "-//spyglass//dtd html 2.0 extended//en", "-//sq//dtd html 2.0 hotmetal + extensions//en", "-//sun microsystems corp.//dtd hotjava html//en", "-//sun microsystems corp.//dtd hotjava strict html//en", "-//w3c//dtd html 3 1995-03-24//en", "-//w3c//dtd html 3.2 draft//en", "-//w3c//dtd html 3.2 final//en", "-//w3c//dtd html 3.2//en", "-//w3c//dtd html 3.2s draft//en", "-//w3c//dtd html 4.0 frameset//en", "-//w3c//dtd html 4.0 transitional//en", "-//w3c//dtd html experimental 19960712//en", "-//w3c//dtd html experimental 970421//en", "-//w3c//dtd w3 html//en", "-//w3o//dtd w3 html 3.0//en", "-//w3o//dtd w3 html 3.0//en//", "-//webtechs//dtd mozilla html 2.0//en", "-//webtechs//dtd mozilla html//en"],
    f5 = Ma.concat(["-//w3c//dtd html 4.01 frameset//", "-//w3c//dtd html 4.01 transitional//"]),
    h5 = ["-//w3o//dtd w3 html strict 3.0//en//", "-/w3c/dtd html 4.0 transitional/en", "html"],
    Da = ["-//W3C//DTD XHTML 1.0 Frameset//", "-//W3C//DTD XHTML 1.0 Transitional//"],
    T5 = Da.concat(["-//W3C//DTD HTML 4.01 Frameset//", "-//W3C//DTD HTML 4.01 Transitional//"]);
  function xa(t) {
    var e = t.indexOf('"') !== -1 ? "'" : '"';
    return e + t + e;
  }
  function ba(t, e) {
    for (var r = 0; r < e.length; r++) if (t.indexOf(e[r]) === 0) return !0;
    return !1;
  }
  Br.getDocumentMode = function (t, e, r) {
    if (t !== u5 || r && r.toLowerCase() === c5) return Ue.QUIRKS;
    if (e !== null) {
      if (e = e.toLowerCase(), h5.indexOf(e) > -1) return Ue.QUIRKS;
      var n = r === null ? f5 : Ma;
      if (ba(e, n)) return Ue.QUIRKS;
      if (n = r === null ? Da : T5, ba(e, n)) return Ue.LIMITED_QUIRKS;
    }
    return Ue.NO_QUIRKS;
  };
  Br.serializeContent = function (t, e, r) {
    var n = "!DOCTYPE ";
    return t && (n += t), e !== null ? n += " PUBLIC " + xa(e) : r !== null && (n += " SYSTEM"), r !== null && (n += " " + xa(r)), n;
  };
});