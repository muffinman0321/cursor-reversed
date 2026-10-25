function DP1(t) {
  var e;
  return t >= 55296 && t <= 57343 || t > 1114111 ? 65533 : (e = DPh.get(t)) !== null && e !== void 0 ? e : t;
}
var Xha,
  DPh,
  NP1,
  NPh = L({
    "decode-codepoint.js"() {
      E(), DPh = new Map([[0, 65533], [128, 8364], [130, 8218], [131, 402], [132, 8222], [133, 8230], [134, 8224], [135, 8225], [136, 710], [137, 8240], [138, 352], [139, 8249], [140, 338], [142, 381], [145, 8216], [146, 8217], [147, 8220], [148, 8221], [149, 8226], [150, 8211], [151, 8212], [152, 732], [153, 8482], [154, 353], [155, 8250], [156, 339], [158, 382], [159, 376]]), NP1 = (Xha = String.fromCodePoint) !== null && Xha !== void 0 ? Xha : function (t) {
        let e = "";
        return t > 65535 && (t -= 65536, e += String.fromCharCode(t >>> 10 & 1023 | 55296), t = 56320 | t & 1023), e += String.fromCharCode(t), e;
      };
    }
  });
function Qha(t) {
  return t >= jZ.ZERO && t <= jZ.NINE;
}
function LP1(t) {
  return t >= jZ.UPPER_A && t <= jZ.UPPER_F || t >= jZ.LOWER_A && t <= jZ.LOWER_F;
}
function OP1(t) {
  return t >= jZ.UPPER_A && t <= jZ.UPPER_Z || t >= jZ.LOWER_A && t <= jZ.LOWER_Z || Qha(t);
}
function FP1(t) {
  return t === jZ.EQUALS || OP1(t);
}
function BP1(t, e, n, i) {
  const r = (e & ckt.BRANCH_LENGTH) >> 7,
    s = e & ckt.JUMP_TABLE;
  if (r === 0) return s !== 0 && i === s ? n : -1;
  if (s) {
    const l = i - s;
    return l < 0 || l >= r ? -1 : t[n + l] - 1;
  }
  let o = n,
    a = o + r - 1;
  for (; o <= a;) {
    const l = o + a >>> 1,
      c = t[l];
    if (c < i) o = l + 1;else if (c > i) a = l - 1;else return t[l + r];
  }
  return -1;
}
var jZ,
  LPh,
  ckt,
  $Z,
  Xit,
  OPh,
  UP1 = L({
    "decode.js"() {
      E(), MPh(), MP1(), NPh(), NPh(), (function (t) {
        t[t.NUM = 35] = "NUM", t[t.SEMI = 59] = "SEMI", t[t.EQUALS = 61] = "EQUALS", t[t.ZERO = 48] = "ZERO", t[t.NINE = 57] = "NINE", t[t.LOWER_A = 97] = "LOWER_A", t[t.LOWER_F = 102] = "LOWER_F", t[t.LOWER_X = 120] = "LOWER_X", t[t.LOWER_Z = 122] = "LOWER_Z", t[t.UPPER_A = 65] = "UPPER_A", t[t.UPPER_F = 70] = "UPPER_F", t[t.UPPER_Z = 90] = "UPPER_Z";
      })(jZ || (jZ = {})), LPh = 32, (function (t) {
        t[t.VALUE_LENGTH = 49152] = "VALUE_LENGTH", t[t.BRANCH_LENGTH = 16256] = "BRANCH_LENGTH", t[t.JUMP_TABLE = 127] = "JUMP_TABLE";
      })(ckt || (ckt = {})), (function (t) {
        t[t.EntityStart = 0] = "EntityStart", t[t.NumericStart = 1] = "NumericStart", t[t.NumericDecimal = 2] = "NumericDecimal", t[t.NumericHex = 3] = "NumericHex", t[t.NamedEntity = 4] = "NamedEntity";
      })($Z || ($Z = {})), (function (t) {
        t[t.Legacy = 0] = "Legacy", t[t.Strict = 1] = "Strict", t[t.Attribute = 2] = "Attribute";
      })(Xit || (Xit = {})), OPh = class {
        constructor(t, e, n) {
          this.decodeTree = t, this.emitCodePoint = e, this.errors = n, this.state = $Z.EntityStart, this.consumed = 1, this.result = 0, this.treeIndex = 0, this.excess = 1, this.decodeMode = Xit.Strict;
        }
        startEntity(t) {
          this.decodeMode = t, this.state = $Z.EntityStart, this.result = 0, this.treeIndex = 0, this.excess = 1, this.consumed = 1;
        }
        write(t, e) {
          switch (this.state) {
            case $Z.EntityStart:
              return t.charCodeAt(e) === jZ.NUM ? (this.state = $Z.NumericStart, this.consumed += 1, this.stateNumericStart(t, e + 1)) : (this.state = $Z.NamedEntity, this.stateNamedEntity(t, e));
            case $Z.NumericStart:
              return this.stateNumericStart(t, e);
            case $Z.NumericDecimal:
              return this.stateNumericDecimal(t, e);
            case $Z.NumericHex:
              return this.stateNumericHex(t, e);
            case $Z.NamedEntity:
              return this.stateNamedEntity(t, e);
          }
        }
        stateNumericStart(t, e) {
          return e >= t.length ? -1 : (t.charCodeAt(e) | LPh) === jZ.LOWER_X ? (this.state = $Z.NumericHex, this.consumed += 1, this.stateNumericHex(t, e + 1)) : (this.state = $Z.NumericDecimal, this.stateNumericDecimal(t, e));
        }
        addToNumericResult(t, e, n, i) {
          if (e !== n) {
            const r = n - e;
            this.result = this.result * Math.pow(i, r) + Number.parseInt(t.substr(e, r), i), this.consumed += r;
          }
        }
        stateNumericHex(t, e) {
          const n = e;
          for (; e < t.length;) {
            const i = t.charCodeAt(e);
            if (Qha(i) || LP1(i)) e += 1;else return this.addToNumericResult(t, n, e, 16), this.emitNumericEntity(i, 3);
          }
          return this.addToNumericResult(t, n, e, 16), -1;
        }
        stateNumericDecimal(t, e) {
          const n = e;
          for (; e < t.length;) {
            const i = t.charCodeAt(e);
            if (Qha(i)) e += 1;else return this.addToNumericResult(t, n, e, 10), this.emitNumericEntity(i, 2);
          }
          return this.addToNumericResult(t, n, e, 10), -1;
        }
        emitNumericEntity(t, e) {
          var n;
          if (this.consumed <= e) return (n = this.errors) === null || n === void 0 || n.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
          if (t === jZ.SEMI) this.consumed += 1;else if (this.decodeMode === Xit.Strict) return 0;
          return this.emitCodePoint(DP1(this.result), this.consumed), this.errors && (t !== jZ.SEMI && this.errors.missingSemicolonAfterCharacterReference(), this.errors.validateNumericCharacterReference(this.result)), this.consumed;
        }
        stateNamedEntity(t, e) {
          const {
            decodeTree: n
          } = this;
          let i = n[this.treeIndex],
            r = (i & ckt.VALUE_LENGTH) >> 14;
          for (; e < t.length; e++, this.excess++) {
            const s = t.charCodeAt(e);
            if (this.treeIndex = BP1(n, i, this.treeIndex + Math.max(1, r), s), this.treeIndex < 0) return this.result === 0 || this.decodeMode === Xit.Attribute && (r === 0 || FP1(s)) ? 0 : this.emitNotTerminatedNamedEntity();
            if (i = n[this.treeIndex], r = (i & ckt.VALUE_LENGTH) >> 14, r !== 0) {
              if (s === jZ.SEMI) return this.emitNamedEntityData(this.treeIndex, r, this.consumed + this.excess);
              this.decodeMode !== Xit.Strict && (this.result = this.treeIndex, this.consumed += this.excess, this.excess = 0);
            }
          }
          return -1;
        }
        emitNotTerminatedNamedEntity() {
          var t;
          const {
              result: e,
              decodeTree: n
            } = this,
            i = (n[e] & ckt.VALUE_LENGTH) >> 14;
          return this.emitNamedEntityData(e, i, this.consumed), (t = this.errors) === null || t === void 0 || t.missingSemicolonAfterCharacterReference(), this.consumed;
        }
        emitNamedEntityData(t, e, n) {
          const {
            decodeTree: i
          } = this;
          return this.emitCodePoint(e === 1 ? i[t] & ~ckt.VALUE_LENGTH : i[t + 1], n), e === 3 && this.emitCodePoint(i[t + 2], n), n;
        }
        end() {
          var t;
          switch (this.state) {
            case $Z.NamedEntity:
              return this.result !== 0 && (this.decodeMode !== Xit.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
            case $Z.NumericDecimal:
              return this.emitNumericEntity(0, 2);
            case $Z.NumericHex:
              return this.emitNumericEntity(0, 3);
            case $Z.NumericStart:
              return (t = this.errors) === null || t === void 0 || t.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
            case $Z.EntityStart:
              return 0;
          }
        }
      };
    }
  });
function uSn(t) {
  var e;
  return (e = FPh.get(t)) !== null && e !== void 0 ? e : rn.UNKNOWN;
}
var op,
  Ljt,
  e2e,
  ql,
  rn,
  FPh,
  $p,
  BPh,
  f6r,
  jP1,
  Qit = L({
    "html.js"() {
      E(), (function (t) {
        t.HTML = "http://www.w3.org/1999/xhtml", t.MATHML = "http://www.w3.org/1998/Math/MathML", t.SVG = "http://www.w3.org/2000/svg", t.XLINK = "http://www.w3.org/1999/xlink", t.XML = "http://www.w3.org/XML/1998/namespace", t.XMLNS = "http://www.w3.org/2000/xmlns/";
      })(op || (op = {})), (function (t) {
        t.TYPE = "type", t.ACTION = "action", t.ENCODING = "encoding", t.PROMPT = "prompt", t.NAME = "name", t.COLOR = "color", t.FACE = "face", t.SIZE = "size";
      })(Ljt || (Ljt = {})), (function (t) {
        t.NO_QUIRKS = "no-quirks", t.QUIRKS = "quirks", t.LIMITED_QUIRKS = "limited-quirks";
      })(e2e || (e2e = {})), (function (t) {
        t.A = "a", t.ADDRESS = "address", t.ANNOTATION_XML = "annotation-xml", t.APPLET = "applet", t.AREA = "area", t.ARTICLE = "article", t.ASIDE = "aside", t.B = "b", t.BASE = "base", t.BASEFONT = "basefont", t.BGSOUND = "bgsound", t.BIG = "big", t.BLOCKQUOTE = "blockquote", t.BODY = "body", t.BR = "br", t.BUTTON = "button", t.CAPTION = "caption", t.CENTER = "center", t.CODE = "code", t.COL = "col", t.COLGROUP = "colgroup", t.DD = "dd", t.DESC = "desc", t.DETAILS = "details", t.DIALOG = "dialog", t.DIR = "dir", t.DIV = "div", t.DL = "dl", t.DT = "dt", t.EM = "em", t.EMBED = "embed", t.FIELDSET = "fieldset", t.FIGCAPTION = "figcaption", t.FIGURE = "figure", t.FONT = "font", t.FOOTER = "footer", t.FOREIGN_OBJECT = "foreignObject", t.FORM = "form", t.FRAME = "frame", t.FRAMESET = "frameset", t.H1 = "h1", t.H2 = "h2", t.H3 = "h3", t.H4 = "h4", t.H5 = "h5", t.H6 = "h6", t.HEAD = "head", t.HEADER = "header", t.HGROUP = "hgroup", t.HR = "hr", t.HTML = "html", t.I = "i", t.IMG = "img", t.IMAGE = "image", t.INPUT = "input", t.IFRAME = "iframe", t.KEYGEN = "keygen", t.LABEL = "label", t.LI = "li", t.LINK = "link", t.LISTING = "listing", t.MAIN = "main", t.MALIGNMARK = "malignmark", t.MARQUEE = "marquee", t.MATH = "math", t.MENU = "menu", t.META = "meta", t.MGLYPH = "mglyph", t.MI = "mi", t.MO = "mo", t.MN = "mn", t.MS = "ms", t.MTEXT = "mtext", t.NAV = "nav", t.NOBR = "nobr", t.NOFRAMES = "noframes", t.NOEMBED = "noembed", t.NOSCRIPT = "noscript", t.OBJECT = "object", t.OL = "ol", t.OPTGROUP = "optgroup", t.OPTION = "option", t.P = "p", t.PARAM = "param", t.PLAINTEXT = "plaintext", t.PRE = "pre", t.RB = "rb", t.RP = "rp", t.RT = "rt", t.RTC = "rtc", t.RUBY = "ruby", t.S = "s", t.SCRIPT = "script", t.SEARCH = "search", t.SECTION = "section", t.SELECT = "select", t.SOURCE = "source", t.SMALL = "small", t.SPAN = "span", t.STRIKE = "strike", t.STRONG = "strong", t.STYLE = "style", t.SUB = "sub", t.SUMMARY = "summary", t.SUP = "sup", t.TABLE = "table", t.TBODY = "tbody", t.TEMPLATE = "template", t.TEXTAREA = "textarea", t.TFOOT = "tfoot", t.TD = "td", t.TH = "th", t.THEAD = "thead", t.TITLE = "title", t.TR = "tr", t.TRACK = "track", t.TT = "tt", t.U = "u", t.UL = "ul", t.SVG = "svg", t.VAR = "var", t.WBR = "wbr", t.XMP = "xmp";
      })(ql || (ql = {})), (function (t) {
        t[t.UNKNOWN = 0] = "UNKNOWN", t[t.A = 1] = "A", t[t.ADDRESS = 2] = "ADDRESS", t[t.ANNOTATION_XML = 3] = "ANNOTATION_XML", t[t.APPLET = 4] = "APPLET", t[t.AREA = 5] = "AREA", t[t.ARTICLE = 6] = "ARTICLE", t[t.ASIDE = 7] = "ASIDE", t[t.B = 8] = "B", t[t.BASE = 9] = "BASE", t[t.BASEFONT = 10] = "BASEFONT", t[t.BGSOUND = 11] = "BGSOUND", t[t.BIG = 12] = "BIG", t[t.BLOCKQUOTE = 13] = "BLOCKQUOTE", t[t.BODY = 14] = "BODY", t[t.BR = 15] = "BR", t[t.BUTTON = 16] = "BUTTON", t[t.CAPTION = 17] = "CAPTION", t[t.CENTER = 18] = "CENTER", t[t.CODE = 19] = "CODE", t[t.COL = 20] = "COL", t[t.COLGROUP = 21] = "COLGROUP", t[t.DD = 22] = "DD", t[t.DESC = 23] = "DESC", t[t.DETAILS = 24] = "DETAILS", t[t.DIALOG = 25] = "DIALOG", t[t.DIR = 26] = "DIR", t[t.DIV = 27] = "DIV", t[t.DL = 28] = "DL", t[t.DT = 29] = "DT", t[t.EM = 30] = "EM", t[t.EMBED = 31] = "EMBED", t[t.FIELDSET = 32] = "FIELDSET", t[t.FIGCAPTION = 33] = "FIGCAPTION", t[t.FIGURE = 34] = "FIGURE", t[t.FONT = 35] = "FONT", t[t.FOOTER = 36] = "FOOTER", t[t.FOREIGN_OBJECT = 37] = "FOREIGN_OBJECT", t[t.FORM = 38] = "FORM", t[t.FRAME = 39] = "FRAME", t[t.FRAMESET = 40] = "FRAMESET", t[t.H1 = 41] = "H1", t[t.H2 = 42] = "H2", t[t.H3 = 43] = "H3", t[t.H4 = 44] = "H4", t[t.H5 = 45] = "H5", t[t.H6 = 46] = "H6", t[t.HEAD = 47] = "HEAD", t[t.HEADER = 48] = "HEADER", t[t.HGROUP = 49] = "HGROUP", t[t.HR = 50] = "HR", t[t.HTML = 51] = "HTML", t[t.I = 52] = "I", t[t.IMG = 53] = "IMG", t[t.IMAGE = 54] = "IMAGE", t[t.INPUT = 55] = "INPUT", t[t.IFRAME = 56] = "IFRAME", t[t.KEYGEN = 57] = "KEYGEN", t[t.LABEL = 58] = "LABEL", t[t.LI = 59] = "LI", t[t.LINK = 60] = "LINK", t[t.LISTING = 61] = "LISTING", t[t.MAIN = 62] = "MAIN", t[t.MALIGNMARK = 63] = "MALIGNMARK", t[t.MARQUEE = 64] = "MARQUEE", t[t.MATH = 65] = "MATH", t[t.MENU = 66] = "MENU", t[t.META = 67] = "META", t[t.MGLYPH = 68] = "MGLYPH", t[t.MI = 69] = "MI", t[t.MO = 70] = "MO", t[t.MN = 71] = "MN", t[t.MS = 72] = "MS", t[t.MTEXT = 73] = "MTEXT", t[t.NAV = 74] = "NAV", t[t.NOBR = 75] = "NOBR", t[t.NOFRAMES = 76] = "NOFRAMES", t[t.NOEMBED = 77] = "NOEMBED", t[t.NOSCRIPT = 78] = "NOSCRIPT", t[t.OBJECT = 79] = "OBJECT", t[t.OL = 80] = "OL", t[t.OPTGROUP = 81] = "OPTGROUP", t[t.OPTION = 82] = "OPTION", t[t.P = 83] = "P", t[t.PARAM = 84] = "PARAM", t[t.PLAINTEXT = 85] = "PLAINTEXT", t[t.PRE = 86] = "PRE", t[t.RB = 87] = "RB", t[t.RP = 88] = "RP", t[t.RT = 89] = "RT", t[t.RTC = 90] = "RTC", t[t.RUBY = 91] = "RUBY", t[t.S = 92] = "S", t[t.SCRIPT = 93] = "SCRIPT", t[t.SEARCH = 94] = "SEARCH", t[t.SECTION = 95] = "SECTION", t[t.SELECT = 96] = "SELECT", t[t.SOURCE = 97] = "SOURCE", t[t.SMALL = 98] = "SMALL", t[t.SPAN = 99] = "SPAN", t[t.STRIKE = 100] = "STRIKE", t[t.STRONG = 101] = "STRONG", t[t.STYLE = 102] = "STYLE", t[t.SUB = 103] = "SUB", t[t.SUMMARY = 104] = "SUMMARY", t[t.SUP = 105] = "SUP", t[t.TABLE = 106] = "TABLE", t[t.TBODY = 107] = "TBODY", t[t.TEMPLATE = 108] = "TEMPLATE", t[t.TEXTAREA = 109] = "TEXTAREA", t[t.TFOOT = 110] = "TFOOT", t[t.TD = 111] = "TD", t[t.TH = 112] = "TH", t[t.THEAD = 113] = "THEAD", t[t.TITLE = 114] = "TITLE", t[t.TR = 115] = "TR", t[t.TRACK = 116] = "TRACK", t[t.TT = 117] = "TT", t[t.U = 118] = "U", t[t.UL = 119] = "UL", t[t.SVG = 120] = "SVG", t[t.VAR = 121] = "VAR", t[t.WBR = 122] = "WBR", t[t.XMP = 123] = "XMP";
      })(rn || (rn = {})), FPh = new Map([[ql.A, rn.A], [ql.ADDRESS, rn.ADDRESS], [ql.ANNOTATION_XML, rn.ANNOTATION_XML], [ql.APPLET, rn.APPLET], [ql.AREA, rn.AREA], [ql.ARTICLE, rn.ARTICLE], [ql.ASIDE, rn.ASIDE], [ql.B, rn.B], [ql.BASE, rn.BASE], [ql.BASEFONT, rn.BASEFONT], [ql.BGSOUND, rn.BGSOUND], [ql.BIG, rn.BIG], [ql.BLOCKQUOTE, rn.BLOCKQUOTE], [ql.BODY, rn.BODY], [ql.BR, rn.BR], [ql.BUTTON, rn.BUTTON], [ql.CAPTION, rn.CAPTION], [ql.CENTER, rn.CENTER], [ql.CODE, rn.CODE], [ql.COL, rn.COL], [ql.COLGROUP, rn.COLGROUP], [ql.DD, rn.DD], [ql.DESC, rn.DESC], [ql.DETAILS, rn.DETAILS], [ql.DIALOG, rn.DIALOG], [ql.DIR, rn.DIR], [ql.DIV, rn.DIV], [ql.DL, rn.DL], [ql.DT, rn.DT], [ql.EM, rn.EM], [ql.EMBED, rn.EMBED], [ql.FIELDSET, rn.FIELDSET], [ql.FIGCAPTION, rn.FIGCAPTION], [ql.FIGURE, rn.FIGURE], [ql.FONT, rn.FONT], [ql.FOOTER, rn.FOOTER], [ql.FOREIGN_OBJECT, rn.FOREIGN_OBJECT], [ql.FORM, rn.FORM], [ql.FRAME, rn.FRAME], [ql.FRAMESET, rn.FRAMESET], [ql.H1, rn.H1], [ql.H2, rn.H2], [ql.H3, rn.H3], [ql.H4, rn.H4], [ql.H5, rn.H5], [ql.H6, rn.H6], [ql.HEAD, rn.HEAD], [ql.HEADER, rn.HEADER], [ql.HGROUP, rn.HGROUP], [ql.HR, rn.HR], [ql.HTML, rn.HTML], [ql.I, rn.I], [ql.IMG, rn.IMG], [ql.IMAGE, rn.IMAGE], [ql.INPUT, rn.INPUT], [ql.IFRAME, rn.IFRAME], [ql.KEYGEN, rn.KEYGEN], [ql.LABEL, rn.LABEL], [ql.LI, rn.LI], [ql.LINK, rn.LINK], [ql.LISTING, rn.LISTING], [ql.MAIN, rn.MAIN], [ql.MALIGNMARK, rn.MALIGNMARK], [ql.MARQUEE, rn.MARQUEE], [ql.MATH, rn.MATH], [ql.MENU, rn.MENU], [ql.META, rn.META], [ql.MGLYPH, rn.MGLYPH], [ql.MI, rn.MI], [ql.MO, rn.MO], [ql.MN, rn.MN], [ql.MS, rn.MS], [ql.MTEXT, rn.MTEXT], [ql.NAV, rn.NAV], [ql.NOBR, rn.NOBR], [ql.NOFRAMES, rn.NOFRAMES], [ql.NOEMBED, rn.NOEMBED], [ql.NOSCRIPT, rn.NOSCRIPT], [ql.OBJECT, rn.OBJECT], [ql.OL, rn.OL], [ql.OPTGROUP, rn.OPTGROUP], [ql.OPTION, rn.OPTION], [ql.P, rn.P], [ql.PARAM, rn.PARAM], [ql.PLAINTEXT, rn.PLAINTEXT], [ql.PRE, rn.PRE], [ql.RB, rn.RB], [ql.RP, rn.RP], [ql.RT, rn.RT], [ql.RTC, rn.RTC], [ql.RUBY, rn.RUBY], [ql.S, rn.S], [ql.SCRIPT, rn.SCRIPT], [ql.SEARCH, rn.SEARCH], [ql.SECTION, rn.SECTION], [ql.SELECT, rn.SELECT], [ql.SOURCE, rn.SOURCE], [ql.SMALL, rn.SMALL], [ql.SPAN, rn.SPAN], [ql.STRIKE, rn.STRIKE], [ql.STRONG, rn.STRONG], [ql.STYLE, rn.STYLE], [ql.SUB, rn.SUB], [ql.SUMMARY, rn.SUMMARY], [ql.SUP, rn.SUP], [ql.TABLE, rn.TABLE], [ql.TBODY, rn.TBODY], [ql.TEMPLATE, rn.TEMPLATE], [ql.TEXTAREA, rn.TEXTAREA], [ql.TFOOT, rn.TFOOT], [ql.TD, rn.TD], [ql.TH, rn.TH], [ql.THEAD, rn.THEAD], [ql.TITLE, rn.TITLE], [ql.TR, rn.TR], [ql.TRACK, rn.TRACK], [ql.TT, rn.TT], [ql.U, rn.U], [ql.UL, rn.UL], [ql.SVG, rn.SVG], [ql.VAR, rn.VAR], [ql.WBR, rn.WBR], [ql.XMP, rn.XMP]]), $p = rn, BPh = {
        [op.HTML]: new Set([$p.ADDRESS, $p.APPLET, $p.AREA, $p.ARTICLE, $p.ASIDE, $p.BASE, $p.BASEFONT, $p.BGSOUND, $p.BLOCKQUOTE, $p.BODY, $p.BR, $p.BUTTON, $p.CAPTION, $p.CENTER, $p.COL, $p.COLGROUP, $p.DD, $p.DETAILS, $p.DIR, $p.DIV, $p.DL, $p.DT, $p.EMBED, $p.FIELDSET, $p.FIGCAPTION, $p.FIGURE, $p.FOOTER, $p.FORM, $p.FRAME, $p.FRAMESET, $p.H1, $p.H2, $p.H3, $p.H4, $p.H5, $p.H6, $p.HEAD, $p.HEADER, $p.HGROUP, $p.HR, $p.HTML, $p.IFRAME, $p.IMG, $p.INPUT, $p.LI, $p.LINK, $p.LISTING, $p.MAIN, $p.MARQUEE, $p.MENU, $p.META, $p.NAV, $p.NOEMBED, $p.NOFRAMES, $p.NOSCRIPT, $p.OBJECT, $p.OL, $p.P, $p.PARAM, $p.PLAINTEXT, $p.PRE, $p.SCRIPT, $p.SECTION, $p.SELECT, $p.SOURCE, $p.STYLE, $p.SUMMARY, $p.TABLE, $p.TBODY, $p.TD, $p.TEMPLATE, $p.TEXTAREA, $p.TFOOT, $p.TH, $p.THEAD, $p.TITLE, $p.TR, $p.TRACK, $p.UL, $p.WBR, $p.XMP]),
        [op.MATHML]: new Set([$p.MI, $p.MO, $p.MN, $p.MS, $p.MTEXT, $p.ANNOTATION_XML]),
        [op.SVG]: new Set([$p.TITLE, $p.FOREIGN_OBJECT, $p.DESC]),
        [op.XLINK]: new Set(),
        [op.XML]: new Set(),
        [op.XMLNS]: new Set()
      }, f6r = new Set([$p.H1, $p.H2, $p.H3, $p.H4, $p.H5, $p.H6]), jP1 = new Set([ql.STYLE, ql.SCRIPT, ql.XMP, ql.IFRAME, ql.NOEMBED, ql.NOFRAMES, ql.PLAINTEXT]);
    }
  });
function $P1(t) {
  return t >= ks.DIGIT_0 && t <= ks.DIGIT_9;
}
function Zpi(t) {
  return t >= ks.LATIN_CAPITAL_A && t <= ks.LATIN_CAPITAL_Z;
}
function HP1(t) {
  return t >= ks.LATIN_SMALL_A && t <= ks.LATIN_SMALL_Z;
}
function ukt(t) {
  return HP1(t) || Zpi(t);
}
function UPh(t) {
  return ukt(t) || $P1(t);
}
function g6r(t) {
  return t + 32;
}
function jPh(t) {
  return t === ks.SPACE || t === ks.LINE_FEED || t === ks.TABULATION || t === ks.FORM_FEED;
}
function $Ph(t) {
  return jPh(t) || t === ks.SOLIDUS || t === ks.GREATER_THAN_SIGN;
}
function WP1(t) {
  return t === ks.NULL ? mu.nullCharacterReference : t > 1114111 ? mu.characterReferenceOutsideUnicodeRange : CPh(t) ? mu.surrogateCharacterReference : EPh(t) ? mu.noncharacterCharacterReference : TPh(t) || t === ks.CARRIAGE_RETURN ? mu.controlCharacterReference : null;
}