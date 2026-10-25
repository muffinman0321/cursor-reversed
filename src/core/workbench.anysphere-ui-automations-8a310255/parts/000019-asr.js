function asr(r) {
  var e;
  return r >= 55296 && r <= 57343 || r > 1114111 ? 65533 : (e = osr.get(r)) !== null && e !== void 0 ? e : r;
}
var aRt,
  osr,
  E4i,
  ssr = Te({
    "decode-codepoint.js"() {
      osr = new Map([[0, 65533], [128, 8364], [130, 8218], [131, 402], [132, 8222], [133, 8230], [134, 8224], [135, 8225], [136, 710], [137, 8240], [138, 352], [139, 8249], [140, 338], [142, 381], [145, 8216], [146, 8217], [147, 8220], [148, 8221], [149, 8226], [150, 8211], [151, 8212], [152, 732], [153, 8482], [154, 353], [155, 8250], [156, 339], [158, 382], [159, 376]]), E4i = (aRt = String.fromCodePoint) !== null && aRt !== void 0 ? aRt : function (r) {
        let e = "";
        return r > 65535 && (r -= 65536, e += String.fromCharCode(r >>> 10 & 1023 | 55296), r = 56320 | r & 1023), e += String.fromCharCode(r), e;
      }, i(asr, "replaceCodePoint");
    }
  });
function ZNe(r) {
  return r >= _1.ZERO && r <= _1.NINE;
}
function csr(r) {
  return r >= _1.UPPER_A && r <= _1.UPPER_F || r >= _1.LOWER_A && r <= _1.LOWER_F;
}
function lsr(r) {
  return r >= _1.UPPER_A && r <= _1.UPPER_Z || r >= _1.LOWER_A && r <= _1.LOWER_Z || ZNe(r);
}
function usr(r) {
  return r === _1.EQUALS || lsr(r);
}
function dsr(r, e, a, s) {
  const l = (e & pP.BRANCH_LENGTH) >> 7,
    u = e & pP.JUMP_TABLE;
  if (l === 0) return u !== 0 && s === u ? a : -1;
  if (u) {
    const b = s - u;
    return b < 0 || b >= l ? -1 : r[a + b] - 1;
  }
  let p = a,
    m = p + l - 1;
  for (; p <= m;) {
    const b = p + m >>> 1,
      g = r[b];
    if (g < s) p = b + 1;else if (g > s) m = b - 1;else return r[b + l];
  }
  return -1;
}
var _1,
  psr,
  pP,
  v1,
  KT,
  oRt,
  msr,
  A4i = Te({
    "decode.js"() {
      rsr(), isr(), ssr(), rsr(), isr(), ssr(), (function (r) {
        r[r.NUM = 35] = "NUM", r[r.SEMI = 59] = "SEMI", r[r.EQUALS = 61] = "EQUALS", r[r.ZERO = 48] = "ZERO", r[r.NINE = 57] = "NINE", r[r.LOWER_A = 97] = "LOWER_A", r[r.LOWER_F = 102] = "LOWER_F", r[r.LOWER_X = 120] = "LOWER_X", r[r.LOWER_Z = 122] = "LOWER_Z", r[r.UPPER_A = 65] = "UPPER_A", r[r.UPPER_F = 70] = "UPPER_F", r[r.UPPER_Z = 90] = "UPPER_Z";
      })(_1 || (_1 = {})), psr = 32, (function (r) {
        r[r.VALUE_LENGTH = 49152] = "VALUE_LENGTH", r[r.BRANCH_LENGTH = 16256] = "BRANCH_LENGTH", r[r.JUMP_TABLE = 127] = "JUMP_TABLE";
      })(pP || (pP = {})), i(ZNe, "isNumber"), i(csr, "isHexadecimalCharacter"), i(lsr, "isAsciiAlphaNumeric"), i(usr, "isEntityInAttributeInvalidEnd"), (function (r) {
        r[r.EntityStart = 0] = "EntityStart", r[r.NumericStart = 1] = "NumericStart", r[r.NumericDecimal = 2] = "NumericDecimal", r[r.NumericHex = 3] = "NumericHex", r[r.NamedEntity = 4] = "NamedEntity";
      })(v1 || (v1 = {})), (function (r) {
        r[r.Legacy = 0] = "Legacy", r[r.Strict = 1] = "Strict", r[r.Attribute = 2] = "Attribute";
      })(KT || (KT = {})), oRt = class {
        constructor(e, a, s) {
          this.decodeTree = e, this.emitCodePoint = a, this.errors = s, this.state = v1.EntityStart, this.consumed = 1, this.result = 0, this.treeIndex = 0, this.excess = 1, this.decodeMode = KT.Strict;
        }
        startEntity(e) {
          this.decodeMode = e, this.state = v1.EntityStart, this.result = 0, this.treeIndex = 0, this.excess = 1, this.consumed = 1;
        }
        write(e, a) {
          switch (this.state) {
            case v1.EntityStart:
              return e.charCodeAt(a) === _1.NUM ? (this.state = v1.NumericStart, this.consumed += 1, this.stateNumericStart(e, a + 1)) : (this.state = v1.NamedEntity, this.stateNamedEntity(e, a));
            case v1.NumericStart:
              return this.stateNumericStart(e, a);
            case v1.NumericDecimal:
              return this.stateNumericDecimal(e, a);
            case v1.NumericHex:
              return this.stateNumericHex(e, a);
            case v1.NamedEntity:
              return this.stateNamedEntity(e, a);
          }
        }
        stateNumericStart(e, a) {
          return a >= e.length ? -1 : (e.charCodeAt(a) | psr) === _1.LOWER_X ? (this.state = v1.NumericHex, this.consumed += 1, this.stateNumericHex(e, a + 1)) : (this.state = v1.NumericDecimal, this.stateNumericDecimal(e, a));
        }
        addToNumericResult(e, a, s, l) {
          if (a !== s) {
            const u = s - a;
            this.result = this.result * Math.pow(l, u) + Number.parseInt(e.substr(a, u), l), this.consumed += u;
          }
        }
        stateNumericHex(e, a) {
          const s = a;
          for (; a < e.length;) {
            const l = e.charCodeAt(a);
            if (ZNe(l) || csr(l)) a += 1;else return this.addToNumericResult(e, s, a, 16), this.emitNumericEntity(l, 3);
          }
          return this.addToNumericResult(e, s, a, 16), -1;
        }
        stateNumericDecimal(e, a) {
          const s = a;
          for (; a < e.length;) {
            const l = e.charCodeAt(a);
            if (ZNe(l)) a += 1;else return this.addToNumericResult(e, s, a, 10), this.emitNumericEntity(l, 2);
          }
          return this.addToNumericResult(e, s, a, 10), -1;
        }
        emitNumericEntity(e, a) {
          var s;
          if (this.consumed <= a) return (s = this.errors) === null || s === void 0 || s.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
          if (e === _1.SEMI) this.consumed += 1;else if (this.decodeMode === KT.Strict) return 0;
          return this.emitCodePoint(asr(this.result), this.consumed), this.errors && (e !== _1.SEMI && this.errors.missingSemicolonAfterCharacterReference(), this.errors.validateNumericCharacterReference(this.result)), this.consumed;
        }
        stateNamedEntity(e, a) {
          const {
            decodeTree: s
          } = this;
          let l = s[this.treeIndex],
            u = (l & pP.VALUE_LENGTH) >> 14;
          for (; a < e.length; a++, this.excess++) {
            const p = e.charCodeAt(a);
            if (this.treeIndex = dsr(s, l, this.treeIndex + Math.max(1, u), p), this.treeIndex < 0) return this.result === 0 || this.decodeMode === KT.Attribute && (u === 0 || usr(p)) ? 0 : this.emitNotTerminatedNamedEntity();
            if (l = s[this.treeIndex], u = (l & pP.VALUE_LENGTH) >> 14, u !== 0) {
              if (p === _1.SEMI) return this.emitNamedEntityData(this.treeIndex, u, this.consumed + this.excess);
              this.decodeMode !== KT.Strict && (this.result = this.treeIndex, this.consumed += this.excess, this.excess = 0);
            }
          }
          return -1;
        }
        emitNotTerminatedNamedEntity() {
          var e;
          const {
              result: a,
              decodeTree: s
            } = this,
            l = (s[a] & pP.VALUE_LENGTH) >> 14;
          return this.emitNamedEntityData(a, l, this.consumed), (e = this.errors) === null || e === void 0 || e.missingSemicolonAfterCharacterReference(), this.consumed;
        }
        emitNamedEntityData(e, a, s) {
          const {
            decodeTree: l
          } = this;
          return this.emitCodePoint(a === 1 ? l[e] & ~pP.VALUE_LENGTH : l[e + 1], s), a === 3 && this.emitCodePoint(l[e + 2], s), s;
        }
        end() {
          var e;
          switch (this.state) {
            case v1.NamedEntity:
              return this.result !== 0 && (this.decodeMode !== KT.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
            case v1.NumericDecimal:
              return this.emitNumericEntity(0, 2);
            case v1.NumericHex:
              return this.emitNumericEntity(0, 3);
            case v1.NumericStart:
              return (e = this.errors) === null || e === void 0 || e.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
            case v1.EntityStart:
              return 0;
          }
        }
      }, i(oRt, "EntityDecoder"), msr = oRt, i(dsr, "determineBranch");
    }
  }),
  sRt = {};
Qr(sRt, {
  ATTRS: () => mP,
  DOCUMENT_MODE: () => d3,
  NS: () => di,
  NUMBERED_HEADERS: () => Pfe,
  SPECIAL_ELEMENTS: () => cRt,
  TAG_ID: () => be,
  TAG_NAMES: () => Gn,
  getTagID: () => uJ,
  hasUnescapedText: () => fsr
});
function uJ(r) {
  var e;
  return (e = hsr.get(r)) !== null && e !== void 0 ? e : be.UNKNOWN;
}
function fsr(r, e) {
  return gsr.has(r) || e && r === Gn.NOSCRIPT;
}
var di,
  mP,
  d3,
  Gn,
  be,
  hsr,
  Ei,
  cRt,
  Pfe,
  gsr,
  fP = Te({
    "html.js"() {
      (function (r) {
        r.HTML = "http://www.w3.org/1999/xhtml", r.MATHML = "http://www.w3.org/1998/Math/MathML", r.SVG = "http://www.w3.org/2000/svg", r.XLINK = "http://www.w3.org/1999/xlink", r.XML = "http://www.w3.org/XML/1998/namespace", r.XMLNS = "http://www.w3.org/2000/xmlns/";
      })(di || (di = {})), (function (r) {
        r.TYPE = "type", r.ACTION = "action", r.ENCODING = "encoding", r.PROMPT = "prompt", r.NAME = "name", r.COLOR = "color", r.FACE = "face", r.SIZE = "size";
      })(mP || (mP = {})), (function (r) {
        r.NO_QUIRKS = "no-quirks", r.QUIRKS = "quirks", r.LIMITED_QUIRKS = "limited-quirks";
      })(d3 || (d3 = {})), (function (r) {
        r.A = "a", r.ADDRESS = "address", r.ANNOTATION_XML = "annotation-xml", r.APPLET = "applet", r.AREA = "area", r.ARTICLE = "article", r.ASIDE = "aside", r.B = "b", r.BASE = "base", r.BASEFONT = "basefont", r.BGSOUND = "bgsound", r.BIG = "big", r.BLOCKQUOTE = "blockquote", r.BODY = "body", r.BR = "br", r.BUTTON = "button", r.CAPTION = "caption", r.CENTER = "center", r.CODE = "code", r.COL = "col", r.COLGROUP = "colgroup", r.DD = "dd", r.DESC = "desc", r.DETAILS = "details", r.DIALOG = "dialog", r.DIR = "dir", r.DIV = "div", r.DL = "dl", r.DT = "dt", r.EM = "em", r.EMBED = "embed", r.FIELDSET = "fieldset", r.FIGCAPTION = "figcaption", r.FIGURE = "figure", r.FONT = "font", r.FOOTER = "footer", r.FOREIGN_OBJECT = "foreignObject", r.FORM = "form", r.FRAME = "frame", r.FRAMESET = "frameset", r.H1 = "h1", r.H2 = "h2", r.H3 = "h3", r.H4 = "h4", r.H5 = "h5", r.H6 = "h6", r.HEAD = "head", r.HEADER = "header", r.HGROUP = "hgroup", r.HR = "hr", r.HTML = "html", r.I = "i", r.IMG = "img", r.IMAGE = "image", r.INPUT = "input", r.IFRAME = "iframe", r.KEYGEN = "keygen", r.LABEL = "label", r.LI = "li", r.LINK = "link", r.LISTING = "listing", r.MAIN = "main", r.MALIGNMARK = "malignmark", r.MARQUEE = "marquee", r.MATH = "math", r.MENU = "menu", r.META = "meta", r.MGLYPH = "mglyph", r.MI = "mi", r.MO = "mo", r.MN = "mn", r.MS = "ms", r.MTEXT = "mtext", r.NAV = "nav", r.NOBR = "nobr", r.NOFRAMES = "noframes", r.NOEMBED = "noembed", r.NOSCRIPT = "noscript", r.OBJECT = "object", r.OL = "ol", r.OPTGROUP = "optgroup", r.OPTION = "option", r.P = "p", r.PARAM = "param", r.PLAINTEXT = "plaintext", r.PRE = "pre", r.RB = "rb", r.RP = "rp", r.RT = "rt", r.RTC = "rtc", r.RUBY = "ruby", r.S = "s", r.SCRIPT = "script", r.SEARCH = "search", r.SECTION = "section", r.SELECT = "select", r.SOURCE = "source", r.SMALL = "small", r.SPAN = "span", r.STRIKE = "strike", r.STRONG = "strong", r.STYLE = "style", r.SUB = "sub", r.SUMMARY = "summary", r.SUP = "sup", r.TABLE = "table", r.TBODY = "tbody", r.TEMPLATE = "template", r.TEXTAREA = "textarea", r.TFOOT = "tfoot", r.TD = "td", r.TH = "th", r.THEAD = "thead", r.TITLE = "title", r.TR = "tr", r.TRACK = "track", r.TT = "tt", r.U = "u", r.UL = "ul", r.SVG = "svg", r.VAR = "var", r.WBR = "wbr", r.XMP = "xmp";
      })(Gn || (Gn = {})), (function (r) {
        r[r.UNKNOWN = 0] = "UNKNOWN", r[r.A = 1] = "A", r[r.ADDRESS = 2] = "ADDRESS", r[r.ANNOTATION_XML = 3] = "ANNOTATION_XML", r[r.APPLET = 4] = "APPLET", r[r.AREA = 5] = "AREA", r[r.ARTICLE = 6] = "ARTICLE", r[r.ASIDE = 7] = "ASIDE", r[r.B = 8] = "B", r[r.BASE = 9] = "BASE", r[r.BASEFONT = 10] = "BASEFONT", r[r.BGSOUND = 11] = "BGSOUND", r[r.BIG = 12] = "BIG", r[r.BLOCKQUOTE = 13] = "BLOCKQUOTE", r[r.BODY = 14] = "BODY", r[r.BR = 15] = "BR", r[r.BUTTON = 16] = "BUTTON", r[r.CAPTION = 17] = "CAPTION", r[r.CENTER = 18] = "CENTER", r[r.CODE = 19] = "CODE", r[r.COL = 20] = "COL", r[r.COLGROUP = 21] = "COLGROUP", r[r.DD = 22] = "DD", r[r.DESC = 23] = "DESC", r[r.DETAILS = 24] = "DETAILS", r[r.DIALOG = 25] = "DIALOG", r[r.DIR = 26] = "DIR", r[r.DIV = 27] = "DIV", r[r.DL = 28] = "DL", r[r.DT = 29] = "DT", r[r.EM = 30] = "EM", r[r.EMBED = 31] = "EMBED", r[r.FIELDSET = 32] = "FIELDSET", r[r.FIGCAPTION = 33] = "FIGCAPTION", r[r.FIGURE = 34] = "FIGURE", r[r.FONT = 35] = "FONT", r[r.FOOTER = 36] = "FOOTER", r[r.FOREIGN_OBJECT = 37] = "FOREIGN_OBJECT", r[r.FORM = 38] = "FORM", r[r.FRAME = 39] = "FRAME", r[r.FRAMESET = 40] = "FRAMESET", r[r.H1 = 41] = "H1", r[r.H2 = 42] = "H2", r[r.H3 = 43] = "H3", r[r.H4 = 44] = "H4", r[r.H5 = 45] = "H5", r[r.H6 = 46] = "H6", r[r.HEAD = 47] = "HEAD", r[r.HEADER = 48] = "HEADER", r[r.HGROUP = 49] = "HGROUP", r[r.HR = 50] = "HR", r[r.HTML = 51] = "HTML", r[r.I = 52] = "I", r[r.IMG = 53] = "IMG", r[r.IMAGE = 54] = "IMAGE", r[r.INPUT = 55] = "INPUT", r[r.IFRAME = 56] = "IFRAME", r[r.KEYGEN = 57] = "KEYGEN", r[r.LABEL = 58] = "LABEL", r[r.LI = 59] = "LI", r[r.LINK = 60] = "LINK", r[r.LISTING = 61] = "LISTING", r[r.MAIN = 62] = "MAIN", r[r.MALIGNMARK = 63] = "MALIGNMARK", r[r.MARQUEE = 64] = "MARQUEE", r[r.MATH = 65] = "MATH", r[r.MENU = 66] = "MENU", r[r.META = 67] = "META", r[r.MGLYPH = 68] = "MGLYPH", r[r.MI = 69] = "MI", r[r.MO = 70] = "MO", r[r.MN = 71] = "MN", r[r.MS = 72] = "MS", r[r.MTEXT = 73] = "MTEXT", r[r.NAV = 74] = "NAV", r[r.NOBR = 75] = "NOBR", r[r.NOFRAMES = 76] = "NOFRAMES", r[r.NOEMBED = 77] = "NOEMBED", r[r.NOSCRIPT = 78] = "NOSCRIPT", r[r.OBJECT = 79] = "OBJECT", r[r.OL = 80] = "OL", r[r.OPTGROUP = 81] = "OPTGROUP", r[r.OPTION = 82] = "OPTION", r[r.P = 83] = "P", r[r.PARAM = 84] = "PARAM", r[r.PLAINTEXT = 85] = "PLAINTEXT", r[r.PRE = 86] = "PRE", r[r.RB = 87] = "RB", r[r.RP = 88] = "RP", r[r.RT = 89] = "RT", r[r.RTC = 90] = "RTC", r[r.RUBY = 91] = "RUBY", r[r.S = 92] = "S", r[r.SCRIPT = 93] = "SCRIPT", r[r.SEARCH = 94] = "SEARCH", r[r.SECTION = 95] = "SECTION", r[r.SELECT = 96] = "SELECT", r[r.SOURCE = 97] = "SOURCE", r[r.SMALL = 98] = "SMALL", r[r.SPAN = 99] = "SPAN", r[r.STRIKE = 100] = "STRIKE", r[r.STRONG = 101] = "STRONG", r[r.STYLE = 102] = "STYLE", r[r.SUB = 103] = "SUB", r[r.SUMMARY = 104] = "SUMMARY", r[r.SUP = 105] = "SUP", r[r.TABLE = 106] = "TABLE", r[r.TBODY = 107] = "TBODY", r[r.TEMPLATE = 108] = "TEMPLATE", r[r.TEXTAREA = 109] = "TEXTAREA", r[r.TFOOT = 110] = "TFOOT", r[r.TD = 111] = "TD", r[r.TH = 112] = "TH", r[r.THEAD = 113] = "THEAD", r[r.TITLE = 114] = "TITLE", r[r.TR = 115] = "TR", r[r.TRACK = 116] = "TRACK", r[r.TT = 117] = "TT", r[r.U = 118] = "U", r[r.UL = 119] = "UL", r[r.SVG = 120] = "SVG", r[r.VAR = 121] = "VAR", r[r.WBR = 122] = "WBR", r[r.XMP = 123] = "XMP";
      })(be || (be = {})), hsr = new Map([[Gn.A, be.A], [Gn.ADDRESS, be.ADDRESS], [Gn.ANNOTATION_XML, be.ANNOTATION_XML], [Gn.APPLET, be.APPLET], [Gn.AREA, be.AREA], [Gn.ARTICLE, be.ARTICLE], [Gn.ASIDE, be.ASIDE], [Gn.B, be.B], [Gn.BASE, be.BASE], [Gn.BASEFONT, be.BASEFONT], [Gn.BGSOUND, be.BGSOUND], [Gn.BIG, be.BIG], [Gn.BLOCKQUOTE, be.BLOCKQUOTE], [Gn.BODY, be.BODY], [Gn.BR, be.BR], [Gn.BUTTON, be.BUTTON], [Gn.CAPTION, be.CAPTION], [Gn.CENTER, be.CENTER], [Gn.CODE, be.CODE], [Gn.COL, be.COL], [Gn.COLGROUP, be.COLGROUP], [Gn.DD, be.DD], [Gn.DESC, be.DESC], [Gn.DETAILS, be.DETAILS], [Gn.DIALOG, be.DIALOG], [Gn.DIR, be.DIR], [Gn.DIV, be.DIV], [Gn.DL, be.DL], [Gn.DT, be.DT], [Gn.EM, be.EM], [Gn.EMBED, be.EMBED], [Gn.FIELDSET, be.FIELDSET], [Gn.FIGCAPTION, be.FIGCAPTION], [Gn.FIGURE, be.FIGURE], [Gn.FONT, be.FONT], [Gn.FOOTER, be.FOOTER], [Gn.FOREIGN_OBJECT, be.FOREIGN_OBJECT], [Gn.FORM, be.FORM], [Gn.FRAME, be.FRAME], [Gn.FRAMESET, be.FRAMESET], [Gn.H1, be.H1], [Gn.H2, be.H2], [Gn.H3, be.H3], [Gn.H4, be.H4], [Gn.H5, be.H5], [Gn.H6, be.H6], [Gn.HEAD, be.HEAD], [Gn.HEADER, be.HEADER], [Gn.HGROUP, be.HGROUP], [Gn.HR, be.HR], [Gn.HTML, be.HTML], [Gn.I, be.I], [Gn.IMG, be.IMG], [Gn.IMAGE, be.IMAGE], [Gn.INPUT, be.INPUT], [Gn.IFRAME, be.IFRAME], [Gn.KEYGEN, be.KEYGEN], [Gn.LABEL, be.LABEL], [Gn.LI, be.LI], [Gn.LINK, be.LINK], [Gn.LISTING, be.LISTING], [Gn.MAIN, be.MAIN], [Gn.MALIGNMARK, be.MALIGNMARK], [Gn.MARQUEE, be.MARQUEE], [Gn.MATH, be.MATH], [Gn.MENU, be.MENU], [Gn.META, be.META], [Gn.MGLYPH, be.MGLYPH], [Gn.MI, be.MI], [Gn.MO, be.MO], [Gn.MN, be.MN], [Gn.MS, be.MS], [Gn.MTEXT, be.MTEXT], [Gn.NAV, be.NAV], [Gn.NOBR, be.NOBR], [Gn.NOFRAMES, be.NOFRAMES], [Gn.NOEMBED, be.NOEMBED], [Gn.NOSCRIPT, be.NOSCRIPT], [Gn.OBJECT, be.OBJECT], [Gn.OL, be.OL], [Gn.OPTGROUP, be.OPTGROUP], [Gn.OPTION, be.OPTION], [Gn.P, be.P], [Gn.PARAM, be.PARAM], [Gn.PLAINTEXT, be.PLAINTEXT], [Gn.PRE, be.PRE], [Gn.RB, be.RB], [Gn.RP, be.RP], [Gn.RT, be.RT], [Gn.RTC, be.RTC], [Gn.RUBY, be.RUBY], [Gn.S, be.S], [Gn.SCRIPT, be.SCRIPT], [Gn.SEARCH, be.SEARCH], [Gn.SECTION, be.SECTION], [Gn.SELECT, be.SELECT], [Gn.SOURCE, be.SOURCE], [Gn.SMALL, be.SMALL], [Gn.SPAN, be.SPAN], [Gn.STRIKE, be.STRIKE], [Gn.STRONG, be.STRONG], [Gn.STYLE, be.STYLE], [Gn.SUB, be.SUB], [Gn.SUMMARY, be.SUMMARY], [Gn.SUP, be.SUP], [Gn.TABLE, be.TABLE], [Gn.TBODY, be.TBODY], [Gn.TEMPLATE, be.TEMPLATE], [Gn.TEXTAREA, be.TEXTAREA], [Gn.TFOOT, be.TFOOT], [Gn.TD, be.TD], [Gn.TH, be.TH], [Gn.THEAD, be.THEAD], [Gn.TITLE, be.TITLE], [Gn.TR, be.TR], [Gn.TRACK, be.TRACK], [Gn.TT, be.TT], [Gn.U, be.U], [Gn.UL, be.UL], [Gn.SVG, be.SVG], [Gn.VAR, be.VAR], [Gn.WBR, be.WBR], [Gn.XMP, be.XMP]]), i(uJ, "getTagID"), Ei = be, cRt = {
        [di.HTML]: new Set([Ei.ADDRESS, Ei.APPLET, Ei.AREA, Ei.ARTICLE, Ei.ASIDE, Ei.BASE, Ei.BASEFONT, Ei.BGSOUND, Ei.BLOCKQUOTE, Ei.BODY, Ei.BR, Ei.BUTTON, Ei.CAPTION, Ei.CENTER, Ei.COL, Ei.COLGROUP, Ei.DD, Ei.DETAILS, Ei.DIR, Ei.DIV, Ei.DL, Ei.DT, Ei.EMBED, Ei.FIELDSET, Ei.FIGCAPTION, Ei.FIGURE, Ei.FOOTER, Ei.FORM, Ei.FRAME, Ei.FRAMESET, Ei.H1, Ei.H2, Ei.H3, Ei.H4, Ei.H5, Ei.H6, Ei.HEAD, Ei.HEADER, Ei.HGROUP, Ei.HR, Ei.HTML, Ei.IFRAME, Ei.IMG, Ei.INPUT, Ei.LI, Ei.LINK, Ei.LISTING, Ei.MAIN, Ei.MARQUEE, Ei.MENU, Ei.META, Ei.NAV, Ei.NOEMBED, Ei.NOFRAMES, Ei.NOSCRIPT, Ei.OBJECT, Ei.OL, Ei.P, Ei.PARAM, Ei.PLAINTEXT, Ei.PRE, Ei.SCRIPT, Ei.SECTION, Ei.SELECT, Ei.SOURCE, Ei.STYLE, Ei.SUMMARY, Ei.TABLE, Ei.TBODY, Ei.TD, Ei.TEMPLATE, Ei.TEXTAREA, Ei.TFOOT, Ei.TH, Ei.THEAD, Ei.TITLE, Ei.TR, Ei.TRACK, Ei.UL, Ei.WBR, Ei.XMP]),
        [di.MATHML]: new Set([Ei.MI, Ei.MO, Ei.MN, Ei.MS, Ei.MTEXT, Ei.ANNOTATION_XML]),
        [di.SVG]: new Set([Ei.TITLE, Ei.FOREIGN_OBJECT, Ei.DESC]),
        [di.XLINK]: new Set(),
        [di.XML]: new Set(),
        [di.XMLNS]: new Set()
      }, Pfe = new Set([Ei.H1, Ei.H2, Ei.H3, Ei.H4, Ei.H5, Ei.H6]), gsr = new Set([Gn.STYLE, Gn.SCRIPT, Gn.XMP, Gn.IFRAME, Gn.NOEMBED, Gn.NOFRAMES, Gn.PLAINTEXT]), i(fsr, "hasUnescapedText");
    }
  });
function bsr(r) {
  return r >= $t.DIGIT_0 && r <= $t.DIGIT_9;
}
function dJ(r) {
  return r >= $t.LATIN_CAPITAL_A && r <= $t.LATIN_CAPITAL_Z;
}
function ysr(r) {
  return r >= $t.LATIN_SMALL_A && r <= $t.LATIN_SMALL_Z;
}
function XT(r) {
  return ysr(r) || dJ(r);
}
function lRt(r) {
  return XT(r) || bsr(r);
}
function jfe(r) {
  return r + 32;
}
function uRt(r) {
  return r === $t.SPACE || r === $t.LINE_FEED || r === $t.TABULATION || r === $t.FORM_FEED;
}
function dRt(r) {
  return uRt(r) || r === $t.SOLIDUS || r === $t.GREATER_THAN_SIGN;
}
function wsr(r) {
  return r === $t.NULL ? kr.nullCharacterReference : r > 1114111 ? kr.characterReferenceOutsideUnicodeRange : QNt(r) ? kr.surrogateCharacterReference : tRt(r) ? kr.noncharacterCharacterReference : eRt(r) || r === $t.CARRIAGE_RETURN ? kr.controlCharacterReference : null;
}