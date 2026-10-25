function Pgf(e) {
  var t;
  return e >= 55296 && e <= 57343 || e > 1114111 ? 65533 : (t = cxl.get(e)) !== null && t !== void 0 ? t : e;
}
var _0s,
  cxl,
  Lgf,
  lxl = W({
    "decode-codepoint.js"() {
      I(), cxl = new Map([[0, 65533], [128, 8364], [130, 8218], [131, 402], [132, 8222], [133, 8230], [134, 8224], [135, 8225], [136, 710], [137, 8240], [138, 352], [139, 8249], [140, 338], [142, 381], [145, 8216], [146, 8217], [147, 8220], [148, 8221], [149, 8226], [150, 8211], [151, 8212], [152, 732], [153, 8482], [154, 353], [155, 8250], [156, 339], [158, 382], [159, 376]]), Lgf = (_0s = String.fromCodePoint) !== null && _0s !== void 0 ? _0s : function (e) {
        let t = "";
        return e > 65535 && (e -= 65536, t += String.fromCharCode(e >>> 10 & 1023 | 55296), e = 56320 | e & 1023), t += String.fromCharCode(e), t;
      };
    }
  });
function b0s(e) {
  return e >= fG.ZERO && e <= fG.NINE;
}
function Ngf(e) {
  return e >= fG.UPPER_A && e <= fG.UPPER_F || e >= fG.LOWER_A && e <= fG.LOWER_F;
}
function Ogf(e) {
  return e >= fG.UPPER_A && e <= fG.UPPER_Z || e >= fG.LOWER_A && e <= fG.LOWER_Z || b0s(e);
}
function Fgf(e) {
  return e === fG.EQUALS || Ogf(e);
}
function Bgf(e, t, n, i) {
  const r = (t & qZe.BRANCH_LENGTH) >> 7,
    s = t & qZe.JUMP_TABLE;
  if (r === 0) return s !== 0 && i === s ? n : -1;
  if (s) {
    const c = i - s;
    return c < 0 || c >= r ? -1 : e[n + c] - 1;
  }
  let o = n,
    a = o + r - 1;
  for (; o <= a;) {
    const c = o + a >>> 1,
      l = e[c];
    if (l < i) o = c + 1;else if (l > i) a = c - 1;else return e[c + r];
  }
  return -1;
}
var fG,
  uxl,
  qZe,
  vG,
  g4e,
  dxl,
  Ugf = W({
    "decode.js"() {
      I(), axl(), Dgf(), lxl(), lxl(), (function (e) {
        e[e.NUM = 35] = "NUM", e[e.SEMI = 59] = "SEMI", e[e.EQUALS = 61] = "EQUALS", e[e.ZERO = 48] = "ZERO", e[e.NINE = 57] = "NINE", e[e.LOWER_A = 97] = "LOWER_A", e[e.LOWER_F = 102] = "LOWER_F", e[e.LOWER_X = 120] = "LOWER_X", e[e.LOWER_Z = 122] = "LOWER_Z", e[e.UPPER_A = 65] = "UPPER_A", e[e.UPPER_F = 70] = "UPPER_F", e[e.UPPER_Z = 90] = "UPPER_Z";
      })(fG || (fG = {})), uxl = 32, (function (e) {
        e[e.VALUE_LENGTH = 49152] = "VALUE_LENGTH", e[e.BRANCH_LENGTH = 16256] = "BRANCH_LENGTH", e[e.JUMP_TABLE = 127] = "JUMP_TABLE";
      })(qZe || (qZe = {})), (function (e) {
        e[e.EntityStart = 0] = "EntityStart", e[e.NumericStart = 1] = "NumericStart", e[e.NumericDecimal = 2] = "NumericDecimal", e[e.NumericHex = 3] = "NumericHex", e[e.NamedEntity = 4] = "NamedEntity";
      })(vG || (vG = {})), (function (e) {
        e[e.Legacy = 0] = "Legacy", e[e.Strict = 1] = "Strict", e[e.Attribute = 2] = "Attribute";
      })(g4e || (g4e = {})), dxl = class {
        constructor(e, t, n) {
          this.decodeTree = e, this.emitCodePoint = t, this.errors = n, this.state = vG.EntityStart, this.consumed = 1, this.result = 0, this.treeIndex = 0, this.excess = 1, this.decodeMode = g4e.Strict;
        }
        startEntity(e) {
          this.decodeMode = e, this.state = vG.EntityStart, this.result = 0, this.treeIndex = 0, this.excess = 1, this.consumed = 1;
        }
        write(e, t) {
          switch (this.state) {
            case vG.EntityStart:
              return e.charCodeAt(t) === fG.NUM ? (this.state = vG.NumericStart, this.consumed += 1, this.stateNumericStart(e, t + 1)) : (this.state = vG.NamedEntity, this.stateNamedEntity(e, t));
            case vG.NumericStart:
              return this.stateNumericStart(e, t);
            case vG.NumericDecimal:
              return this.stateNumericDecimal(e, t);
            case vG.NumericHex:
              return this.stateNumericHex(e, t);
            case vG.NamedEntity:
              return this.stateNamedEntity(e, t);
          }
        }
        stateNumericStart(e, t) {
          return t >= e.length ? -1 : (e.charCodeAt(t) | uxl) === fG.LOWER_X ? (this.state = vG.NumericHex, this.consumed += 1, this.stateNumericHex(e, t + 1)) : (this.state = vG.NumericDecimal, this.stateNumericDecimal(e, t));
        }
        addToNumericResult(e, t, n, i) {
          if (t !== n) {
            const r = n - t;
            this.result = this.result * Math.pow(i, r) + Number.parseInt(e.substr(t, r), i), this.consumed += r;
          }
        }
        stateNumericHex(e, t) {
          const n = t;
          for (; t < e.length;) {
            const i = e.charCodeAt(t);
            if (b0s(i) || Ngf(i)) t += 1;else return this.addToNumericResult(e, n, t, 16), this.emitNumericEntity(i, 3);
          }
          return this.addToNumericResult(e, n, t, 16), -1;
        }
        stateNumericDecimal(e, t) {
          const n = t;
          for (; t < e.length;) {
            const i = e.charCodeAt(t);
            if (b0s(i)) t += 1;else return this.addToNumericResult(e, n, t, 10), this.emitNumericEntity(i, 2);
          }
          return this.addToNumericResult(e, n, t, 10), -1;
        }
        emitNumericEntity(e, t) {
          var n;
          if (this.consumed <= t) return (n = this.errors) === null || n === void 0 || n.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
          if (e === fG.SEMI) this.consumed += 1;else if (this.decodeMode === g4e.Strict) return 0;
          return this.emitCodePoint(Pgf(this.result), this.consumed), this.errors && (e !== fG.SEMI && this.errors.missingSemicolonAfterCharacterReference(), this.errors.validateNumericCharacterReference(this.result)), this.consumed;
        }
        stateNamedEntity(e, t) {
          const {
            decodeTree: n
          } = this;
          let i = n[this.treeIndex],
            r = (i & qZe.VALUE_LENGTH) >> 14;
          for (; t < e.length; t++, this.excess++) {
            const s = e.charCodeAt(t);
            if (this.treeIndex = Bgf(n, i, this.treeIndex + Math.max(1, r), s), this.treeIndex < 0) return this.result === 0 || this.decodeMode === g4e.Attribute && (r === 0 || Fgf(s)) ? 0 : this.emitNotTerminatedNamedEntity();
            if (i = n[this.treeIndex], r = (i & qZe.VALUE_LENGTH) >> 14, r !== 0) {
              if (s === fG.SEMI) return this.emitNamedEntityData(this.treeIndex, r, this.consumed + this.excess);
              this.decodeMode !== g4e.Strict && (this.result = this.treeIndex, this.consumed += this.excess, this.excess = 0);
            }
          }
          return -1;
        }
        emitNotTerminatedNamedEntity() {
          var e;
          const {
              result: t,
              decodeTree: n
            } = this,
            i = (n[t] & qZe.VALUE_LENGTH) >> 14;
          return this.emitNamedEntityData(t, i, this.consumed), (e = this.errors) === null || e === void 0 || e.missingSemicolonAfterCharacterReference(), this.consumed;
        }
        emitNamedEntityData(e, t, n) {
          const {
            decodeTree: i
          } = this;
          return this.emitCodePoint(t === 1 ? i[e] & ~qZe.VALUE_LENGTH : i[e + 1], n), t === 3 && this.emitCodePoint(i[e + 2], n), n;
        }
        end() {
          var e;
          switch (this.state) {
            case vG.NamedEntity:
              return this.result !== 0 && (this.decodeMode !== g4e.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
            case vG.NumericDecimal:
              return this.emitNumericEntity(0, 2);
            case vG.NumericHex:
              return this.emitNumericEntity(0, 3);
            case vG.NumericStart:
              return (e = this.errors) === null || e === void 0 || e.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
            case vG.EntityStart:
              return 0;
          }
        }
      };
    }
  });
function eUt(e) {
  var t;
  return (t = hxl.get(e)) !== null && t !== void 0 ? t : Ut.UNKNOWN;
}
var Td,
  gbt,
  g_e,
  fa,
  Ut,
  hxl,
  rh,
  pxl,
  PDi,
  $gf,
  f4e = W({
    "html.js"() {
      I(), (function (e) {
        e.HTML = "http://www.w3.org/1999/xhtml", e.MATHML = "http://www.w3.org/1998/Math/MathML", e.SVG = "http://www.w3.org/2000/svg", e.XLINK = "http://www.w3.org/1999/xlink", e.XML = "http://www.w3.org/XML/1998/namespace", e.XMLNS = "http://www.w3.org/2000/xmlns/";
      })(Td || (Td = {})), (function (e) {
        e.TYPE = "type", e.ACTION = "action", e.ENCODING = "encoding", e.PROMPT = "prompt", e.NAME = "name", e.COLOR = "color", e.FACE = "face", e.SIZE = "size";
      })(gbt || (gbt = {})), (function (e) {
        e.NO_QUIRKS = "no-quirks", e.QUIRKS = "quirks", e.LIMITED_QUIRKS = "limited-quirks";
      })(g_e || (g_e = {})), (function (e) {
        e.A = "a", e.ADDRESS = "address", e.ANNOTATION_XML = "annotation-xml", e.APPLET = "applet", e.AREA = "area", e.ARTICLE = "article", e.ASIDE = "aside", e.B = "b", e.BASE = "base", e.BASEFONT = "basefont", e.BGSOUND = "bgsound", e.BIG = "big", e.BLOCKQUOTE = "blockquote", e.BODY = "body", e.BR = "br", e.BUTTON = "button", e.CAPTION = "caption", e.CENTER = "center", e.CODE = "code", e.COL = "col", e.COLGROUP = "colgroup", e.DD = "dd", e.DESC = "desc", e.DETAILS = "details", e.DIALOG = "dialog", e.DIR = "dir", e.DIV = "div", e.DL = "dl", e.DT = "dt", e.EM = "em", e.EMBED = "embed", e.FIELDSET = "fieldset", e.FIGCAPTION = "figcaption", e.FIGURE = "figure", e.FONT = "font", e.FOOTER = "footer", e.FOREIGN_OBJECT = "foreignObject", e.FORM = "form", e.FRAME = "frame", e.FRAMESET = "frameset", e.H1 = "h1", e.H2 = "h2", e.H3 = "h3", e.H4 = "h4", e.H5 = "h5", e.H6 = "h6", e.HEAD = "head", e.HEADER = "header", e.HGROUP = "hgroup", e.HR = "hr", e.HTML = "html", e.I = "i", e.IMG = "img", e.IMAGE = "image", e.INPUT = "input", e.IFRAME = "iframe", e.KEYGEN = "keygen", e.LABEL = "label", e.LI = "li", e.LINK = "link", e.LISTING = "listing", e.MAIN = "main", e.MALIGNMARK = "malignmark", e.MARQUEE = "marquee", e.MATH = "math", e.MENU = "menu", e.META = "meta", e.MGLYPH = "mglyph", e.MI = "mi", e.MO = "mo", e.MN = "mn", e.MS = "ms", e.MTEXT = "mtext", e.NAV = "nav", e.NOBR = "nobr", e.NOFRAMES = "noframes", e.NOEMBED = "noembed", e.NOSCRIPT = "noscript", e.OBJECT = "object", e.OL = "ol", e.OPTGROUP = "optgroup", e.OPTION = "option", e.P = "p", e.PARAM = "param", e.PLAINTEXT = "plaintext", e.PRE = "pre", e.RB = "rb", e.RP = "rp", e.RT = "rt", e.RTC = "rtc", e.RUBY = "ruby", e.S = "s", e.SCRIPT = "script", e.SEARCH = "search", e.SECTION = "section", e.SELECT = "select", e.SOURCE = "source", e.SMALL = "small", e.SPAN = "span", e.STRIKE = "strike", e.STRONG = "strong", e.STYLE = "style", e.SUB = "sub", e.SUMMARY = "summary", e.SUP = "sup", e.TABLE = "table", e.TBODY = "tbody", e.TEMPLATE = "template", e.TEXTAREA = "textarea", e.TFOOT = "tfoot", e.TD = "td", e.TH = "th", e.THEAD = "thead", e.TITLE = "title", e.TR = "tr", e.TRACK = "track", e.TT = "tt", e.U = "u", e.UL = "ul", e.SVG = "svg", e.VAR = "var", e.WBR = "wbr", e.XMP = "xmp";
      })(fa || (fa = {})), (function (e) {
        e[e.UNKNOWN = 0] = "UNKNOWN", e[e.A = 1] = "A", e[e.ADDRESS = 2] = "ADDRESS", e[e.ANNOTATION_XML = 3] = "ANNOTATION_XML", e[e.APPLET = 4] = "APPLET", e[e.AREA = 5] = "AREA", e[e.ARTICLE = 6] = "ARTICLE", e[e.ASIDE = 7] = "ASIDE", e[e.B = 8] = "B", e[e.BASE = 9] = "BASE", e[e.BASEFONT = 10] = "BASEFONT", e[e.BGSOUND = 11] = "BGSOUND", e[e.BIG = 12] = "BIG", e[e.BLOCKQUOTE = 13] = "BLOCKQUOTE", e[e.BODY = 14] = "BODY", e[e.BR = 15] = "BR", e[e.BUTTON = 16] = "BUTTON", e[e.CAPTION = 17] = "CAPTION", e[e.CENTER = 18] = "CENTER", e[e.CODE = 19] = "CODE", e[e.COL = 20] = "COL", e[e.COLGROUP = 21] = "COLGROUP", e[e.DD = 22] = "DD", e[e.DESC = 23] = "DESC", e[e.DETAILS = 24] = "DETAILS", e[e.DIALOG = 25] = "DIALOG", e[e.DIR = 26] = "DIR", e[e.DIV = 27] = "DIV", e[e.DL = 28] = "DL", e[e.DT = 29] = "DT", e[e.EM = 30] = "EM", e[e.EMBED = 31] = "EMBED", e[e.FIELDSET = 32] = "FIELDSET", e[e.FIGCAPTION = 33] = "FIGCAPTION", e[e.FIGURE = 34] = "FIGURE", e[e.FONT = 35] = "FONT", e[e.FOOTER = 36] = "FOOTER", e[e.FOREIGN_OBJECT = 37] = "FOREIGN_OBJECT", e[e.FORM = 38] = "FORM", e[e.FRAME = 39] = "FRAME", e[e.FRAMESET = 40] = "FRAMESET", e[e.H1 = 41] = "H1", e[e.H2 = 42] = "H2", e[e.H3 = 43] = "H3", e[e.H4 = 44] = "H4", e[e.H5 = 45] = "H5", e[e.H6 = 46] = "H6", e[e.HEAD = 47] = "HEAD", e[e.HEADER = 48] = "HEADER", e[e.HGROUP = 49] = "HGROUP", e[e.HR = 50] = "HR", e[e.HTML = 51] = "HTML", e[e.I = 52] = "I", e[e.IMG = 53] = "IMG", e[e.IMAGE = 54] = "IMAGE", e[e.INPUT = 55] = "INPUT", e[e.IFRAME = 56] = "IFRAME", e[e.KEYGEN = 57] = "KEYGEN", e[e.LABEL = 58] = "LABEL", e[e.LI = 59] = "LI", e[e.LINK = 60] = "LINK", e[e.LISTING = 61] = "LISTING", e[e.MAIN = 62] = "MAIN", e[e.MALIGNMARK = 63] = "MALIGNMARK", e[e.MARQUEE = 64] = "MARQUEE", e[e.MATH = 65] = "MATH", e[e.MENU = 66] = "MENU", e[e.META = 67] = "META", e[e.MGLYPH = 68] = "MGLYPH", e[e.MI = 69] = "MI", e[e.MO = 70] = "MO", e[e.MN = 71] = "MN", e[e.MS = 72] = "MS", e[e.MTEXT = 73] = "MTEXT", e[e.NAV = 74] = "NAV", e[e.NOBR = 75] = "NOBR", e[e.NOFRAMES = 76] = "NOFRAMES", e[e.NOEMBED = 77] = "NOEMBED", e[e.NOSCRIPT = 78] = "NOSCRIPT", e[e.OBJECT = 79] = "OBJECT", e[e.OL = 80] = "OL", e[e.OPTGROUP = 81] = "OPTGROUP", e[e.OPTION = 82] = "OPTION", e[e.P = 83] = "P", e[e.PARAM = 84] = "PARAM", e[e.PLAINTEXT = 85] = "PLAINTEXT", e[e.PRE = 86] = "PRE", e[e.RB = 87] = "RB", e[e.RP = 88] = "RP", e[e.RT = 89] = "RT", e[e.RTC = 90] = "RTC", e[e.RUBY = 91] = "RUBY", e[e.S = 92] = "S", e[e.SCRIPT = 93] = "SCRIPT", e[e.SEARCH = 94] = "SEARCH", e[e.SECTION = 95] = "SECTION", e[e.SELECT = 96] = "SELECT", e[e.SOURCE = 97] = "SOURCE", e[e.SMALL = 98] = "SMALL", e[e.SPAN = 99] = "SPAN", e[e.STRIKE = 100] = "STRIKE", e[e.STRONG = 101] = "STRONG", e[e.STYLE = 102] = "STYLE", e[e.SUB = 103] = "SUB", e[e.SUMMARY = 104] = "SUMMARY", e[e.SUP = 105] = "SUP", e[e.TABLE = 106] = "TABLE", e[e.TBODY = 107] = "TBODY", e[e.TEMPLATE = 108] = "TEMPLATE", e[e.TEXTAREA = 109] = "TEXTAREA", e[e.TFOOT = 110] = "TFOOT", e[e.TD = 111] = "TD", e[e.TH = 112] = "TH", e[e.THEAD = 113] = "THEAD", e[e.TITLE = 114] = "TITLE", e[e.TR = 115] = "TR", e[e.TRACK = 116] = "TRACK", e[e.TT = 117] = "TT", e[e.U = 118] = "U", e[e.UL = 119] = "UL", e[e.SVG = 120] = "SVG", e[e.VAR = 121] = "VAR", e[e.WBR = 122] = "WBR", e[e.XMP = 123] = "XMP";
      })(Ut || (Ut = {})), hxl = new Map([[fa.A, Ut.A], [fa.ADDRESS, Ut.ADDRESS], [fa.ANNOTATION_XML, Ut.ANNOTATION_XML], [fa.APPLET, Ut.APPLET], [fa.AREA, Ut.AREA], [fa.ARTICLE, Ut.ARTICLE], [fa.ASIDE, Ut.ASIDE], [fa.B, Ut.B], [fa.BASE, Ut.BASE], [fa.BASEFONT, Ut.BASEFONT], [fa.BGSOUND, Ut.BGSOUND], [fa.BIG, Ut.BIG], [fa.BLOCKQUOTE, Ut.BLOCKQUOTE], [fa.BODY, Ut.BODY], [fa.BR, Ut.BR], [fa.BUTTON, Ut.BUTTON], [fa.CAPTION, Ut.CAPTION], [fa.CENTER, Ut.CENTER], [fa.CODE, Ut.CODE], [fa.COL, Ut.COL], [fa.COLGROUP, Ut.COLGROUP], [fa.DD, Ut.DD], [fa.DESC, Ut.DESC], [fa.DETAILS, Ut.DETAILS], [fa.DIALOG, Ut.DIALOG], [fa.DIR, Ut.DIR], [fa.DIV, Ut.DIV], [fa.DL, Ut.DL], [fa.DT, Ut.DT], [fa.EM, Ut.EM], [fa.EMBED, Ut.EMBED], [fa.FIELDSET, Ut.FIELDSET], [fa.FIGCAPTION, Ut.FIGCAPTION], [fa.FIGURE, Ut.FIGURE], [fa.FONT, Ut.FONT], [fa.FOOTER, Ut.FOOTER], [fa.FOREIGN_OBJECT, Ut.FOREIGN_OBJECT], [fa.FORM, Ut.FORM], [fa.FRAME, Ut.FRAME], [fa.FRAMESET, Ut.FRAMESET], [fa.H1, Ut.H1], [fa.H2, Ut.H2], [fa.H3, Ut.H3], [fa.H4, Ut.H4], [fa.H5, Ut.H5], [fa.H6, Ut.H6], [fa.HEAD, Ut.HEAD], [fa.HEADER, Ut.HEADER], [fa.HGROUP, Ut.HGROUP], [fa.HR, Ut.HR], [fa.HTML, Ut.HTML], [fa.I, Ut.I], [fa.IMG, Ut.IMG], [fa.IMAGE, Ut.IMAGE], [fa.INPUT, Ut.INPUT], [fa.IFRAME, Ut.IFRAME], [fa.KEYGEN, Ut.KEYGEN], [fa.LABEL, Ut.LABEL], [fa.LI, Ut.LI], [fa.LINK, Ut.LINK], [fa.LISTING, Ut.LISTING], [fa.MAIN, Ut.MAIN], [fa.MALIGNMARK, Ut.MALIGNMARK], [fa.MARQUEE, Ut.MARQUEE], [fa.MATH, Ut.MATH], [fa.MENU, Ut.MENU], [fa.META, Ut.META], [fa.MGLYPH, Ut.MGLYPH], [fa.MI, Ut.MI], [fa.MO, Ut.MO], [fa.MN, Ut.MN], [fa.MS, Ut.MS], [fa.MTEXT, Ut.MTEXT], [fa.NAV, Ut.NAV], [fa.NOBR, Ut.NOBR], [fa.NOFRAMES, Ut.NOFRAMES], [fa.NOEMBED, Ut.NOEMBED], [fa.NOSCRIPT, Ut.NOSCRIPT], [fa.OBJECT, Ut.OBJECT], [fa.OL, Ut.OL], [fa.OPTGROUP, Ut.OPTGROUP], [fa.OPTION, Ut.OPTION], [fa.P, Ut.P], [fa.PARAM, Ut.PARAM], [fa.PLAINTEXT, Ut.PLAINTEXT], [fa.PRE, Ut.PRE], [fa.RB, Ut.RB], [fa.RP, Ut.RP], [fa.RT, Ut.RT], [fa.RTC, Ut.RTC], [fa.RUBY, Ut.RUBY], [fa.S, Ut.S], [fa.SCRIPT, Ut.SCRIPT], [fa.SEARCH, Ut.SEARCH], [fa.SECTION, Ut.SECTION], [fa.SELECT, Ut.SELECT], [fa.SOURCE, Ut.SOURCE], [fa.SMALL, Ut.SMALL], [fa.SPAN, Ut.SPAN], [fa.STRIKE, Ut.STRIKE], [fa.STRONG, Ut.STRONG], [fa.STYLE, Ut.STYLE], [fa.SUB, Ut.SUB], [fa.SUMMARY, Ut.SUMMARY], [fa.SUP, Ut.SUP], [fa.TABLE, Ut.TABLE], [fa.TBODY, Ut.TBODY], [fa.TEMPLATE, Ut.TEMPLATE], [fa.TEXTAREA, Ut.TEXTAREA], [fa.TFOOT, Ut.TFOOT], [fa.TD, Ut.TD], [fa.TH, Ut.TH], [fa.THEAD, Ut.THEAD], [fa.TITLE, Ut.TITLE], [fa.TR, Ut.TR], [fa.TRACK, Ut.TRACK], [fa.TT, Ut.TT], [fa.U, Ut.U], [fa.UL, Ut.UL], [fa.SVG, Ut.SVG], [fa.VAR, Ut.VAR], [fa.WBR, Ut.WBR], [fa.XMP, Ut.XMP]]), rh = Ut, pxl = {
        [Td.HTML]: new Set([rh.ADDRESS, rh.APPLET, rh.AREA, rh.ARTICLE, rh.ASIDE, rh.BASE, rh.BASEFONT, rh.BGSOUND, rh.BLOCKQUOTE, rh.BODY, rh.BR, rh.BUTTON, rh.CAPTION, rh.CENTER, rh.COL, rh.COLGROUP, rh.DD, rh.DETAILS, rh.DIR, rh.DIV, rh.DL, rh.DT, rh.EMBED, rh.FIELDSET, rh.FIGCAPTION, rh.FIGURE, rh.FOOTER, rh.FORM, rh.FRAME, rh.FRAMESET, rh.H1, rh.H2, rh.H3, rh.H4, rh.H5, rh.H6, rh.HEAD, rh.HEADER, rh.HGROUP, rh.HR, rh.HTML, rh.IFRAME, rh.IMG, rh.INPUT, rh.LI, rh.LINK, rh.LISTING, rh.MAIN, rh.MARQUEE, rh.MENU, rh.META, rh.NAV, rh.NOEMBED, rh.NOFRAMES, rh.NOSCRIPT, rh.OBJECT, rh.OL, rh.P, rh.PARAM, rh.PLAINTEXT, rh.PRE, rh.SCRIPT, rh.SECTION, rh.SELECT, rh.SOURCE, rh.STYLE, rh.SUMMARY, rh.TABLE, rh.TBODY, rh.TD, rh.TEMPLATE, rh.TEXTAREA, rh.TFOOT, rh.TH, rh.THEAD, rh.TITLE, rh.TR, rh.TRACK, rh.UL, rh.WBR, rh.XMP]),
        [Td.MATHML]: new Set([rh.MI, rh.MO, rh.MN, rh.MS, rh.MTEXT, rh.ANNOTATION_XML]),
        [Td.SVG]: new Set([rh.TITLE, rh.FOREIGN_OBJECT, rh.DESC]),
        [Td.XLINK]: new Set(),
        [Td.XML]: new Set(),
        [Td.XMLNS]: new Set()
      }, PDi = new Set([rh.H1, rh.H2, rh.H3, rh.H4, rh.H5, rh.H6]), $gf = new Set([fa.STYLE, fa.SCRIPT, fa.XMP, fa.IFRAME, fa.NOEMBED, fa.NOFRAMES, fa.PLAINTEXT]);
    }
  });
function Hgf(e) {
  return e >= mr.DIGIT_0 && e <= mr.DIGIT_9;
}
function hTn(e) {
  return e >= mr.LATIN_CAPITAL_A && e <= mr.LATIN_CAPITAL_Z;
}
function Wgf(e) {
  return e >= mr.LATIN_SMALL_A && e <= mr.LATIN_SMALL_Z;
}
function zZe(e) {
  return Wgf(e) || hTn(e);
}
function mxl(e) {
  return zZe(e) || Hgf(e);
}
function LDi(e) {
  return e + 32;
}
function gxl(e) {
  return e === mr.SPACE || e === mr.LINE_FEED || e === mr.TABULATION || e === mr.FORM_FEED;
}
function fxl(e) {
  return gxl(e) || e === mr.SOLIDUS || e === mr.GREATER_THAN_SIGN;
}
function Ggf(e) {
  return e === mr.NULL ? ol.nullCharacterReference : e > 1114111 ? ol.characterReferenceOutsideUnicodeRange : JIl(e) ? ol.surrogateCharacterReference : txl(e) ? ol.noncharacterCharacterReference : exl(e) || e === mr.CARRIAGE_RETURN ? ol.controlCharacterReference : null;
}