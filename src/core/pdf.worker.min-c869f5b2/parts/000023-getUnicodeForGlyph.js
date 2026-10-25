function getUnicodeForGlyph(e, t) {
  let a = t[e];
  if (void 0 !== a) return a;
  if (!e) return -1;
  if ("u" === e[0]) {
    const t = e.length;
    let r;
    if (7 === t && "n" === e[1] && "i" === e[2]) r = e.substring(3);else {
      if (!(t >= 5 && t <= 7)) return -1;
      r = e.substring(1);
    }
    if (r === r.toUpperCase()) {
      a = parseInt(r, 16);
      if (a >= 0) return a;
    }
  }
  return -1;
}
const dr = [[0, 127], [128, 255], [256, 383], [384, 591], [592, 687, 7424, 7551, 7552, 7615], [688, 767, 42752, 42783], [768, 879, 7616, 7679], [880, 1023], [11392, 11519], [1024, 1279, 1280, 1327, 11744, 11775, 42560, 42655], [1328, 1423], [1424, 1535], [42240, 42559], [1536, 1791, 1872, 1919], [1984, 2047], [2304, 2431], [2432, 2559], [2560, 2687], [2688, 2815], [2816, 2943], [2944, 3071], [3072, 3199], [3200, 3327], [3328, 3455], [3584, 3711], [3712, 3839], [4256, 4351, 11520, 11567], [6912, 7039], [4352, 4607], [7680, 7935, 11360, 11391, 42784, 43007], [7936, 8191], [8192, 8303, 11776, 11903], [8304, 8351], [8352, 8399], [8400, 8447], [8448, 8527], [8528, 8591], [8592, 8703, 10224, 10239, 10496, 10623, 11008, 11263], [8704, 8959, 10752, 11007, 10176, 10223, 10624, 10751], [8960, 9215], [9216, 9279], [9280, 9311], [9312, 9471], [9472, 9599], [9600, 9631], [9632, 9727], [9728, 9983], [9984, 10175], [12288, 12351], [12352, 12447], [12448, 12543, 12784, 12799], [12544, 12591, 12704, 12735], [12592, 12687], [43072, 43135], [12800, 13055], [13056, 13311], [44032, 55215], [55296, 57343], [67840, 67871], [19968, 40959, 11904, 12031, 12032, 12255, 12272, 12287, 13312, 19903, 131072, 173791, 12688, 12703], [57344, 63743], [12736, 12783, 63744, 64255, 194560, 195103], [64256, 64335], [64336, 65023], [65056, 65071], [65040, 65055], [65104, 65135], [65136, 65279], [65280, 65519], [65520, 65535], [3840, 4095], [1792, 1871], [1920, 1983], [3456, 3583], [4096, 4255], [4608, 4991, 4992, 5023, 11648, 11743], [5024, 5119], [5120, 5759], [5760, 5791], [5792, 5887], [6016, 6143], [6144, 6319], [10240, 10495], [40960, 42127], [5888, 5919, 5920, 5951, 5952, 5983, 5984, 6015], [66304, 66351], [66352, 66383], [66560, 66639], [118784, 119039, 119040, 119295, 119296, 119375], [119808, 120831], [1044480, 1048573], [65024, 65039, 917760, 917999], [917504, 917631], [6400, 6479], [6480, 6527], [6528, 6623], [6656, 6687], [11264, 11359], [11568, 11647], [19904, 19967], [43008, 43055], [65536, 65663, 65664, 65791, 65792, 65855], [65856, 65935], [66432, 66463], [66464, 66527], [66640, 66687], [66688, 66735], [67584, 67647], [68096, 68191], [119552, 119647], [73728, 74751, 74752, 74879], [119648, 119679], [7040, 7103], [7168, 7247], [7248, 7295], [43136, 43231], [43264, 43311], [43312, 43359], [43520, 43615], [65936, 65999], [66e3, 66047], [66208, 66271, 66176, 66207, 67872, 67903], [127024, 127135, 126976, 127023]];
function getUnicodeRangeFor(e, t = -1) {
  if (-1 !== t) {
    const a = dr[t];
    for (let r = 0, i = a.length; r < i; r += 2) if (e >= a[r] && e <= a[r + 1]) return t;
  }
  for (let t = 0, a = dr.length; t < a; t++) {
    const a = dr[t];
    for (let r = 0, i = a.length; r < i; r += 2) if (e >= a[r] && e <= a[r + 1]) return t;
  }
  return -1;
}
const fr = new RegExp("^(\\s)|(\\p{Mn})|(\\p{Cf})$", "u"),
  gr = new Map();
const pr = !0,
  mr = 1,
  br = 2,
  yr = 4,
  wr = 32,
  xr = [".notdef", ".null", "nonmarkingreturn", "space", "exclam", "quotedbl", "numbersign", "dollar", "percent", "ampersand", "quotesingle", "parenleft", "parenright", "asterisk", "plus", "comma", "hyphen", "period", "slash", "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "colon", "semicolon", "less", "equal", "greater", "question", "at", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "bracketleft", "backslash", "bracketright", "asciicircum", "underscore", "grave", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "braceleft", "bar", "braceright", "asciitilde", "Adieresis", "Aring", "Ccedilla", "Eacute", "Ntilde", "Odieresis", "Udieresis", "aacute", "agrave", "acircumflex", "adieresis", "atilde", "aring", "ccedilla", "eacute", "egrave", "ecircumflex", "edieresis", "iacute", "igrave", "icircumflex", "idieresis", "ntilde", "oacute", "ograve", "ocircumflex", "odieresis", "otilde", "uacute", "ugrave", "ucircumflex", "udieresis", "dagger", "degree", "cent", "sterling", "section", "bullet", "paragraph", "germandbls", "registered", "copyright", "trademark", "acute", "dieresis", "notequal", "AE", "Oslash", "infinity", "plusminus", "lessequal", "greaterequal", "yen", "mu", "partialdiff", "summation", "product", "pi", "integral", "ordfeminine", "ordmasculine", "Omega", "ae", "oslash", "questiondown", "exclamdown", "logicalnot", "radical", "florin", "approxequal", "Delta", "guillemotleft", "guillemotright", "ellipsis", "nonbreakingspace", "Agrave", "Atilde", "Otilde", "OE", "oe", "endash", "emdash", "quotedblleft", "quotedblright", "quoteleft", "quoteright", "divide", "lozenge", "ydieresis", "Ydieresis", "fraction", "currency", "guilsinglleft", "guilsinglright", "fi", "fl", "daggerdbl", "periodcentered", "quotesinglbase", "quotedblbase", "perthousand", "Acircumflex", "Ecircumflex", "Aacute", "Edieresis", "Egrave", "Iacute", "Icircumflex", "Idieresis", "Igrave", "Oacute", "Ocircumflex", "apple", "Ograve", "Uacute", "Ucircumflex", "Ugrave", "dotlessi", "circumflex", "tilde", "macron", "breve", "dotaccent", "ring", "cedilla", "hungarumlaut", "ogonek", "caron", "Lslash", "lslash", "Scaron", "scaron", "Zcaron", "zcaron", "brokenbar", "Eth", "eth", "Yacute", "yacute", "Thorn", "thorn", "minus", "multiply", "onesuperior", "twosuperior", "threesuperior", "onehalf", "onequarter", "threequarters", "franc", "Gbreve", "gbreve", "Idotaccent", "Scedilla", "scedilla", "Cacute", "cacute", "Ccaron", "ccaron", "dcroat"];
function recoverGlyphName(e, t) {
  if (void 0 !== t[e]) return e;
  const a = getUnicodeForGlyph(e, t);
  if (-1 !== a) for (const e in t) if (t[e] === a) return e;
  info("Unable to recover a standard glyph name for: " + e);
  return e;
}
function type1FontGlyphMapping(e, t, a) {
  const r = Object.create(null);
  let i, n, s;
  const o = !!(e.flags & yr);
  if (e.isInternalFont) {
    s = t;
    for (n = 0; n < s.length; n++) {
      i = a.indexOf(s[n]);
      r[n] = i >= 0 ? i : 0;
    }
  } else if (e.baseEncodingName) {
    s = getEncoding(e.baseEncodingName);
    for (n = 0; n < s.length; n++) {
      i = a.indexOf(s[n]);
      r[n] = i >= 0 ? i : 0;
    }
  } else if (o) for (n in t) r[n] = t[n];else {
    s = nr;
    for (n = 0; n < s.length; n++) {
      i = a.indexOf(s[n]);
      r[n] = i >= 0 ? i : 0;
    }
  }
  const c = e.differences;
  let l;
  if (c) for (n in c) {
    const e = c[n];
    i = a.indexOf(e);
    if (-1 === i) {
      l || (l = lr());
      const t = recoverGlyphName(e, l);
      t !== e && (i = a.indexOf(t));
    }
    r[n] = i >= 0 ? i : 0;
  }
  return r;
}
function normalizeFontName(e) {
  return e.replaceAll(/[,_]/g, "-").replaceAll(/\s/g, "");
}
const Sr = getLookupTableFactory(e => {
  e[8211] = 65074;
  e[8212] = 65073;
  e[8229] = 65072;
  e[8230] = 65049;
  e[12289] = 65041;
  e[12290] = 65042;
  e[12296] = 65087;
  e[12297] = 65088;
  e[12298] = 65085;
  e[12299] = 65086;
  e[12300] = 65089;
  e[12301] = 65090;
  e[12302] = 65091;
  e[12303] = 65092;
  e[12304] = 65083;
  e[12305] = 65084;
  e[12308] = 65081;
  e[12309] = 65082;
  e[12310] = 65047;
  e[12311] = 65048;
  e[65103] = 65076;
  e[65281] = 65045;
  e[65288] = 65077;
  e[65289] = 65078;
  e[65292] = 65040;
  e[65306] = 65043;
  e[65307] = 65044;
  e[65311] = 65046;
  e[65339] = 65095;
  e[65341] = 65096;
  e[65343] = 65075;
  e[65371] = 65079;
  e[65373] = 65080;
});
const Ar = [".notdef", "space", "exclam", "quotedbl", "numbersign", "dollar", "percent", "ampersand", "quoteright", "parenleft", "parenright", "asterisk", "plus", "comma", "hyphen", "period", "slash", "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "colon", "semicolon", "less", "equal", "greater", "question", "at", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "bracketleft", "backslash", "bracketright", "asciicircum", "underscore", "quoteleft", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "braceleft", "bar", "braceright", "asciitilde", "exclamdown", "cent", "sterling", "fraction", "yen", "florin", "section", "currency", "quotesingle", "quotedblleft", "guillemotleft", "guilsinglleft", "guilsinglright", "fi", "fl", "endash", "dagger", "daggerdbl", "periodcentered", "paragraph", "bullet", "quotesinglbase", "quotedblbase", "quotedblright", "guillemotright", "ellipsis", "perthousand", "questiondown", "grave", "acute", "circumflex", "tilde", "macron", "breve", "dotaccent", "dieresis", "ring", "cedilla", "hungarumlaut", "ogonek", "caron", "emdash", "AE", "ordfeminine", "Lslash", "Oslash", "OE", "ordmasculine", "ae", "dotlessi", "lslash", "oslash", "oe", "germandbls", "onesuperior", "logicalnot", "mu", "trademark", "Eth", "onehalf", "plusminus", "Thorn", "onequarter", "divide", "brokenbar", "degree", "thorn", "threequarters", "twosuperior", "registered", "minus", "eth", "multiply", "threesuperior", "copyright", "Aacute", "Acircumflex", "Adieresis", "Agrave", "Aring", "Atilde", "Ccedilla", "Eacute", "Ecircumflex", "Edieresis", "Egrave", "Iacute", "Icircumflex", "Idieresis", "Igrave", "Ntilde", "Oacute", "Ocircumflex", "Odieresis", "Ograve", "Otilde", "Scaron", "Uacute", "Ucircumflex", "Udieresis", "Ugrave", "Yacute", "Ydieresis", "Zcaron", "aacute", "acircumflex", "adieresis", "agrave", "aring", "atilde", "ccedilla", "eacute", "ecircumflex", "edieresis", "egrave", "iacute", "icircumflex", "idieresis", "igrave", "ntilde", "oacute", "ocircumflex", "odieresis", "ograve", "otilde", "scaron", "uacute", "ucircumflex", "udieresis", "ugrave", "yacute", "ydieresis", "zcaron"],
  kr = [".notdef", "space", "exclamsmall", "Hungarumlautsmall", "dollaroldstyle", "dollarsuperior", "ampersandsmall", "Acutesmall", "parenleftsuperior", "parenrightsuperior", "twodotenleader", "onedotenleader", "comma", "hyphen", "period", "fraction", "zerooldstyle", "oneoldstyle", "twooldstyle", "threeoldstyle", "fouroldstyle", "fiveoldstyle", "sixoldstyle", "sevenoldstyle", "eightoldstyle", "nineoldstyle", "colon", "semicolon", "commasuperior", "threequartersemdash", "periodsuperior", "questionsmall", "asuperior", "bsuperior", "centsuperior", "dsuperior", "esuperior", "isuperior", "lsuperior", "msuperior", "nsuperior", "osuperior", "rsuperior", "ssuperior", "tsuperior", "ff", "fi", "fl", "ffi", "ffl", "parenleftinferior", "parenrightinferior", "Circumflexsmall", "hyphensuperior", "Gravesmall", "Asmall", "Bsmall", "Csmall", "Dsmall", "Esmall", "Fsmall", "Gsmall", "Hsmall", "Ismall", "Jsmall", "Ksmall", "Lsmall", "Msmall", "Nsmall", "Osmall", "Psmall", "Qsmall", "Rsmall", "Ssmall", "Tsmall", "Usmall", "Vsmall", "Wsmall", "Xsmall", "Ysmall", "Zsmall", "colonmonetary", "onefitted", "rupiah", "Tildesmall", "exclamdownsmall", "centoldstyle", "Lslashsmall", "Scaronsmall", "Zcaronsmall", "Dieresissmall", "Brevesmall", "Caronsmall", "Dotaccentsmall", "Macronsmall", "figuredash", "hypheninferior", "Ogoneksmall", "Ringsmall", "Cedillasmall", "onequarter", "onehalf", "threequarters", "questiondownsmall", "oneeighth", "threeeighths", "fiveeighths", "seveneighths", "onethird", "twothirds", "zerosuperior", "onesuperior", "twosuperior", "threesuperior", "foursuperior", "fivesuperior", "sixsuperior", "sevensuperior", "eightsuperior", "ninesuperior", "zeroinferior", "oneinferior", "twoinferior", "threeinferior", "fourinferior", "fiveinferior", "sixinferior", "seveninferior", "eightinferior", "nineinferior", "centinferior", "dollarinferior", "periodinferior", "commainferior", "Agravesmall", "Aacutesmall", "Acircumflexsmall", "Atildesmall", "Adieresissmall", "Aringsmall", "AEsmall", "Ccedillasmall", "Egravesmall", "Eacutesmall", "Ecircumflexsmall", "Edieresissmall", "Igravesmall", "Iacutesmall", "Icircumflexsmall", "Idieresissmall", "Ethsmall", "Ntildesmall", "Ogravesmall", "Oacutesmall", "Ocircumflexsmall", "Otildesmall", "Odieresissmall", "OEsmall", "Oslashsmall", "Ugravesmall", "Uacutesmall", "Ucircumflexsmall", "Udieresissmall", "Yacutesmall", "Thornsmall", "Ydieresissmall"],
  Cr = [".notdef", "space", "dollaroldstyle", "dollarsuperior", "parenleftsuperior", "parenrightsuperior", "twodotenleader", "onedotenleader", "comma", "hyphen", "period", "fraction", "zerooldstyle", "oneoldstyle", "twooldstyle", "threeoldstyle", "fouroldstyle", "fiveoldstyle", "sixoldstyle", "sevenoldstyle", "eightoldstyle", "nineoldstyle", "colon", "semicolon", "commasuperior", "threequartersemdash", "periodsuperior", "asuperior", "bsuperior", "centsuperior", "dsuperior", "esuperior", "isuperior", "lsuperior", "msuperior", "nsuperior", "osuperior", "rsuperior", "ssuperior", "tsuperior", "ff", "fi", "fl", "ffi", "ffl", "parenleftinferior", "parenrightinferior", "hyphensuperior", "colonmonetary", "onefitted", "rupiah", "centoldstyle", "figuredash", "hypheninferior", "onequarter", "onehalf", "threequarters", "oneeighth", "threeeighths", "fiveeighths", "seveneighths", "onethird", "twothirds", "zerosuperior", "onesuperior", "twosuperior", "threesuperior", "foursuperior", "fivesuperior", "sixsuperior", "sevensuperior", "eightsuperior", "ninesuperior", "zeroinferior", "oneinferior", "twoinferior", "threeinferior", "fourinferior", "fiveinferior", "sixinferior", "seveninferior", "eightinferior", "nineinferior", "centinferior", "dollarinferior", "periodinferior", "commainferior"],
  vr = [".notdef", "space", "exclam", "quotedbl", "numbersign", "dollar", "percent", "ampersand", "quoteright", "parenleft", "parenright", "asterisk", "plus", "comma", "hyphen", "period", "slash", "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "colon", "semicolon", "less", "equal", "greater", "question", "at", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "bracketleft", "backslash", "bracketright", "asciicircum", "underscore", "quoteleft", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "braceleft", "bar", "braceright", "asciitilde", "exclamdown", "cent", "sterling", "fraction", "yen", "florin", "section", "currency", "quotesingle", "quotedblleft", "guillemotleft", "guilsinglleft", "guilsinglright", "fi", "fl", "endash", "dagger", "daggerdbl", "periodcentered", "paragraph", "bullet", "quotesinglbase", "quotedblbase", "quotedblright", "guillemotright", "ellipsis", "perthousand", "questiondown", "grave", "acute", "circumflex", "tilde", "macron", "breve", "dotaccent", "dieresis", "ring", "cedilla", "hungarumlaut", "ogonek", "caron", "emdash", "AE", "ordfeminine", "Lslash", "Oslash", "OE", "ordmasculine", "ae", "dotlessi", "lslash", "oslash", "oe", "germandbls", "onesuperior", "logicalnot", "mu", "trademark", "Eth", "onehalf", "plusminus", "Thorn", "onequarter", "divide", "brokenbar", "degree", "thorn", "threequarters", "twosuperior", "registered", "minus", "eth", "multiply", "threesuperior", "copyright", "Aacute", "Acircumflex", "Adieresis", "Agrave", "Aring", "Atilde", "Ccedilla", "Eacute", "Ecircumflex", "Edieresis", "Egrave", "Iacute", "Icircumflex", "Idieresis", "Igrave", "Ntilde", "Oacute", "Ocircumflex", "Odieresis", "Ograve", "Otilde", "Scaron", "Uacute", "Ucircumflex", "Udieresis", "Ugrave", "Yacute", "Ydieresis", "Zcaron", "aacute", "acircumflex", "adieresis", "agrave", "aring", "atilde", "ccedilla", "eacute", "ecircumflex", "edieresis", "egrave", "iacute", "icircumflex", "idieresis", "igrave", "ntilde", "oacute", "ocircumflex", "odieresis", "ograve", "otilde", "scaron", "uacute", "ucircumflex", "udieresis", "ugrave", "yacute", "ydieresis", "zcaron", "exclamsmall", "Hungarumlautsmall", "dollaroldstyle", "dollarsuperior", "ampersandsmall", "Acutesmall", "parenleftsuperior", "parenrightsuperior", "twodotenleader", "onedotenleader", "zerooldstyle", "oneoldstyle", "twooldstyle", "threeoldstyle", "fouroldstyle", "fiveoldstyle", "sixoldstyle", "sevenoldstyle", "eightoldstyle", "nineoldstyle", "commasuperior", "threequartersemdash", "periodsuperior", "questionsmall", "asuperior", "bsuperior", "centsuperior", "dsuperior", "esuperior", "isuperior", "lsuperior", "msuperior", "nsuperior", "osuperior", "rsuperior", "ssuperior", "tsuperior", "ff", "ffi", "ffl", "parenleftinferior", "parenrightinferior", "Circumflexsmall", "hyphensuperior", "Gravesmall", "Asmall", "Bsmall", "Csmall", "Dsmall", "Esmall", "Fsmall", "Gsmall", "Hsmall", "Ismall", "Jsmall", "Ksmall", "Lsmall", "Msmall", "Nsmall", "Osmall", "Psmall", "Qsmall", "Rsmall", "Ssmall", "Tsmall", "Usmall", "Vsmall", "Wsmall", "Xsmall", "Ysmall", "Zsmall", "colonmonetary", "onefitted", "rupiah", "Tildesmall", "exclamdownsmall", "centoldstyle", "Lslashsmall", "Scaronsmall", "Zcaronsmall", "Dieresissmall", "Brevesmall", "Caronsmall", "Dotaccentsmall", "Macronsmall", "figuredash", "hypheninferior", "Ogoneksmall", "Ringsmall", "Cedillasmall", "questiondownsmall", "oneeighth", "threeeighths", "fiveeighths", "seveneighths", "onethird", "twothirds", "zerosuperior", "foursuperior", "fivesuperior", "sixsuperior", "sevensuperior", "eightsuperior", "ninesuperior", "zeroinferior", "oneinferior", "twoinferior", "threeinferior", "fourinferior", "fiveinferior", "sixinferior", "seveninferior", "eightinferior", "nineinferior", "centinferior", "dollarinferior", "periodinferior", "commainferior", "Agravesmall", "Aacutesmall", "Acircumflexsmall", "Atildesmall", "Adieresissmall", "Aringsmall", "AEsmall", "Ccedillasmall", "Egravesmall", "Eacutesmall", "Ecircumflexsmall", "Edieresissmall", "Igravesmall", "Iacutesmall", "Icircumflexsmall", "Idieresissmall", "Ethsmall", "Ntildesmall", "Ogravesmall", "Oacutesmall", "Ocircumflexsmall", "Otildesmall", "Odieresissmall", "OEsmall", "Oslashsmall", "Ugravesmall", "Uacutesmall", "Ucircumflexsmall", "Udieresissmall", "Yacutesmall", "Thornsmall", "Ydieresissmall", "001.000", "001.001", "001.002", "001.003", "Black", "Bold", "Book", "Light", "Medium", "Regular", "Roman", "Semibold"],
  Fr = 391,
  Ir = [null, {
    id: "hstem",
    min: 2,
    stackClearing: !0,
    stem: !0
  }, null, {
    id: "vstem",
    min: 2,
    stackClearing: !0,
    stem: !0
  }, {
    id: "vmoveto",
    min: 1,
    stackClearing: !0
  }, {
    id: "rlineto",
    min: 2,
    resetStack: !0
  }, {
    id: "hlineto",
    min: 1,
    resetStack: !0
  }, {
    id: "vlineto",
    min: 1,
    resetStack: !0
  }, {
    id: "rrcurveto",
    min: 6,
    resetStack: !0
  }, null, {
    id: "callsubr",
    min: 1,
    undefStack: !0
  }, {
    id: "return",
    min: 0,
    undefStack: !0
  }, null, null, {
    id: "endchar",
    min: 0,
    stackClearing: !0
  }, null, null, null, {
    id: "hstemhm",
    min: 2,
    stackClearing: !0,
    stem: !0
  }, {
    id: "hintmask",
    min: 0,
    stackClearing: !0
  }, {
    id: "cntrmask",
    min: 0,
    stackClearing: !0
  }, {
    id: "rmoveto",
    min: 2,
    stackClearing: !0
  }, {
    id: "hmoveto",
    min: 1,
    stackClearing: !0
  }, {
    id: "vstemhm",
    min: 2,
    stackClearing: !0,
    stem: !0
  }, {
    id: "rcurveline",
    min: 8,
    resetStack: !0
  }, {
    id: "rlinecurve",
    min: 8,
    resetStack: !0
  }, {
    id: "vvcurveto",
    min: 4,
    resetStack: !0
  }, {
    id: "hhcurveto",
    min: 4,
    resetStack: !0
  }, null, {
    id: "callgsubr",
    min: 1,
    undefStack: !0
  }, {
    id: "vhcurveto",
    min: 4,
    resetStack: !0
  }, {
    id: "hvcurveto",
    min: 4,
    resetStack: !0
  }],
  Tr = [null, null, null, {
    id: "and",
    min: 2,
    stackDelta: -1
  }, {
    id: "or",
    min: 2,
    stackDelta: -1
  }, {
    id: "not",
    min: 1,
    stackDelta: 0
  }, null, null, null, {
    id: "abs",
    min: 1,
    stackDelta: 0
  }, {
    id: "add",
    min: 2,
    stackDelta: -1,
    stackFn(e, t) {
      e[t - 2] = e[t - 2] + e[t - 1];
    }
  }, {
    id: "sub",
    min: 2,
    stackDelta: -1,
    stackFn(e, t) {
      e[t - 2] = e[t - 2] - e[t - 1];
    }
  }, {
    id: "div",
    min: 2,
    stackDelta: -1,
    stackFn(e, t) {
      e[t - 2] = e[t - 2] / e[t - 1];
    }
  }, null, {
    id: "neg",
    min: 1,
    stackDelta: 0,
    stackFn(e, t) {
      e[t - 1] = -e[t - 1];
    }
  }, {
    id: "eq",
    min: 2,
    stackDelta: -1
  }, null, null, {
    id: "drop",
    min: 1,
    stackDelta: -1
  }, null, {
    id: "put",
    min: 2,
    stackDelta: -2
  }, {
    id: "get",
    min: 1,
    stackDelta: 0
  }, {
    id: "ifelse",
    min: 4,
    stackDelta: -3
  }, {
    id: "random",
    min: 0,
    stackDelta: 1
  }, {
    id: "mul",
    min: 2,
    stackDelta: -1,
    stackFn(e, t) {
      e[t - 2] = e[t - 2] * e[t - 1];
    }
  }, null, {
    id: "sqrt",
    min: 1,
    stackDelta: 0
  }, {
    id: "dup",
    min: 1,
    stackDelta: 1
  }, {
    id: "exch",
    min: 2,
    stackDelta: 0
  }, {
    id: "index",
    min: 2,
    stackDelta: 0
  }, {
    id: "roll",
    min: 3,
    stackDelta: -2
  }, null, null, null, {
    id: "hflex",
    min: 7,
    resetStack: !0
  }, {
    id: "flex",
    min: 13,
    resetStack: !0
  }, {
    id: "hflex1",
    min: 9,
    resetStack: !0
  }, {
    id: "flex1",
    min: 11,
    resetStack: !0
  }];
class CFFParser {
  constructor(e, t, a) {
    this.bytes = e.getBytes();
    this.properties = t;
    this.seacAnalysisEnabled = !!a;
  }
  parse() {
    const e = this.properties,
      t = new CFF();
    this.cff = t;
    const a = this.parseHeader(),
      r = this.parseIndex(a.endPos),
      i = this.parseIndex(r.endPos),
      n = this.parseIndex(i.endPos),
      s = this.parseIndex(n.endPos),
      o = this.parseDict(i.obj.get(0)),
      c = this.createDict(CFFTopDict, o, t.strings);
    t.header = a.obj;
    t.names = this.parseNameIndex(r.obj);
    t.strings = this.parseStringIndex(n.obj);
    t.topDict = c;
    t.globalSubrIndex = s.obj;
    this.parsePrivateDict(t.topDict);
    t.isCIDFont = c.hasName("ROS");
    const l = c.getByName("CharStrings"),
      h = this.parseIndex(l).obj,
      u = c.getByName("FontMatrix");
    u && (e.fontMatrix = u);
    const d = c.getByName("FontBBox");
    if (d) {
      e.ascent = Math.max(d[3], d[1]);
      e.descent = Math.min(d[1], d[3]);
      e.ascentScaled = !0;
    }
    let f, g;
    if (t.isCIDFont) {
      const e = this.parseIndex(c.getByName("FDArray")).obj;
      for (let a = 0, r = e.count; a < r; ++a) {
        const r = e.get(a),
          i = this.createDict(CFFTopDict, this.parseDict(r), t.strings);
        this.parsePrivateDict(i);
        t.fdArray.push(i);
      }
      g = null;
      f = this.parseCharsets(c.getByName("charset"), h.count, t.strings, !0);
      t.fdSelect = this.parseFDSelect(c.getByName("FDSelect"), h.count);
    } else {
      f = this.parseCharsets(c.getByName("charset"), h.count, t.strings, !1);
      g = this.parseEncoding(c.getByName("Encoding"), e, t.strings, f.charset);
    }
    t.charset = f;
    t.encoding = g;
    const p = this.parseCharStrings({
      charStrings: h,
      localSubrIndex: c.privateDict.subrsIndex,
      globalSubrIndex: s.obj,
      fdSelect: t.fdSelect,
      fdArray: t.fdArray,
      privateDict: c.privateDict
    });
    t.charStrings = p.charStrings;
    t.seacs = p.seacs;
    t.widths = p.widths;
    return t;
  }
  parseHeader() {
    let e = this.bytes;
    const t = e.length;
    let a = 0;
    for (; a < t && 1 !== e[a];) ++a;
    if (a >= t) throw new FormatError("Invalid CFF header");
    if (0 !== a) {
      info("cff data is shifted");
      e = e.subarray(a);
      this.bytes = e;
    }
    const r = e[0],
      i = e[1],
      n = e[2],
      s = e[3];
    return {
      obj: new CFFHeader(r, i, n, s),
      endPos: n
    };
  }
  parseDict(e) {
    let t = 0;
    function parseOperand() {
      let a = e[t++];
      if (30 === a) return function parseFloatOperand() {
        let a = "";
        const r = 15,
          i = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "E", "E-", null, "-"],
          n = e.length;
        for (; t < n;) {
          const n = e[t++],
            s = n >> 4,
            o = 15 & n;
          if (s === r) break;
          a += i[s];
          if (o === r) break;
          a += i[o];
        }
        return parseFloat(a);
      }();
      if (28 === a) {
        a = readInt16(e, t);
        t += 2;
        return a;
      }
      if (29 === a) {
        a = e[t++];
        a = a << 8 | e[t++];
        a = a << 8 | e[t++];
        a = a << 8 | e[t++];
        return a;
      }
      if (a >= 32 && a <= 246) return a - 139;
      if (a >= 247 && a <= 250) return 256 * (a - 247) + e[t++] + 108;
      if (a >= 251 && a <= 254) return -256 * (a - 251) - e[t++] - 108;
      warn('CFFParser_parseDict: "' + a + '" is a reserved command.');
      return NaN;
    }
    let a = [];
    const r = [];
    t = 0;
    const i = e.length;
    for (; t < i;) {
      let i = e[t];
      if (i <= 21) {
        12 === i && (i = i << 8 | e[++t]);
        r.push([i, a]);
        a = [];
        ++t;
      } else a.push(parseOperand());
    }
    return r;
  }
  parseIndex(e) {
    const t = new CFFIndex(),
      a = this.bytes,
      r = a[e++] << 8 | a[e++],
      i = [];
    let n,
      s,
      o = e;
    if (0 !== r) {
      const t = a[e++],
        c = e + (r + 1) * t - 1;
      for (n = 0, s = r + 1; n < s; ++n) {
        let r = 0;
        for (let i = 0; i < t; ++i) {
          r <<= 8;
          r += a[e++];
        }
        i.push(c + r);
      }
      o = i[r];
    }
    for (n = 0, s = i.length - 1; n < s; ++n) {
      const e = i[n],
        r = i[n + 1];
      t.add(a.subarray(e, r));
    }
    return {
      obj: t,
      endPos: o
    };
  }
  parseNameIndex(e) {
    const t = [];
    for (let a = 0, r = e.count; a < r; ++a) {
      const r = e.get(a);
      t.push(bytesToString(r));
    }
    return t;
  }
  parseStringIndex(e) {
    const t = new CFFStrings();
    for (let a = 0, r = e.count; a < r; ++a) {
      const r = e.get(a);
      t.add(bytesToString(r));
    }
    return t;
  }
  createDict(e, t, a) {
    const r = new e(a);
    for (const [e, a] of t) r.setByKey(e, a);
    return r;
  }
  parseCharString(e, t, a, r) {
    if (!t || e.callDepth > 10) return !1;
    let i = e.stackSize;
    const n = e.stack;
    let s = t.length;
    for (let o = 0; o < s;) {
      const c = t[o++];
      let l = null;
      if (12 === c) {
        const e = t[o++];
        if (0 === e) {
          t[o - 2] = 139;
          t[o - 1] = 22;
          i = 0;
        } else l = Tr[e];
      } else if (28 === c) {
        n[i] = readInt16(t, o);
        o += 2;
        i++;
      } else if (14 === c) {
        if (i >= 4) {
          i -= 4;
          if (this.seacAnalysisEnabled) {
            e.seac = n.slice(i, i + 4);
            return !1;
          }
        }
        l = Ir[c];
      } else if (c >= 32 && c <= 246) {
        n[i] = c - 139;
        i++;
      } else if (c >= 247 && c <= 254) {
        n[i] = c < 251 ? (c - 247 << 8) + t[o] + 108 : -(c - 251 << 8) - t[o] - 108;
        o++;
        i++;
      } else if (255 === c) {
        n[i] = (t[o] << 24 | t[o + 1] << 16 | t[o + 2] << 8 | t[o + 3]) / 65536;
        o += 4;
        i++;
      } else if (19 === c || 20 === c) {
        e.hints += i >> 1;
        if (0 === e.hints) {
          t.copyWithin(o - 1, o, -1);
          o -= 1;
          s -= 1;
          continue;
        }
        o += e.hints + 7 >> 3;
        i %= 2;
        l = Ir[c];
      } else {
        if (10 === c || 29 === c) {
          const t = 10 === c ? a : r;
          if (!t) {
            l = Ir[c];
            warn("Missing subrsIndex for " + l.id);
            return !1;
          }
          let s = 32768;
          t.count < 1240 ? s = 107 : t.count < 33900 && (s = 1131);
          const o = n[--i] + s;
          if (o < 0 || o >= t.count || isNaN(o)) {
            l = Ir[c];
            warn("Out of bounds subrIndex for " + l.id);
            return !1;
          }
          e.stackSize = i;
          e.callDepth++;
          if (!this.parseCharString(e, t.get(o), a, r)) return !1;
          e.callDepth--;
          i = e.stackSize;
          continue;
        }
        if (11 === c) {
          e.stackSize = i;
          return !0;
        }
        if (0 === c && o === t.length) {
          t[o - 1] = 14;
          l = Ir[14];
        } else {
          if (9 === c) {
            t.copyWithin(o - 1, o, -1);
            o -= 1;
            s -= 1;
            continue;
          }
          l = Ir[c];
        }
      }
      if (l) {
        if (l.stem) {
          e.hints += i >> 1;
          if (3 === c || 23 === c) e.hasVStems = !0;else if (e.hasVStems && (1 === c || 18 === c)) {
            warn("CFF stem hints are in wrong order");
            t[o - 1] = 1 === c ? 3 : 23;
          }
        }
        if ("min" in l && !e.undefStack && i < l.min) {
          warn("Not enough parameters for " + l.id + "; actual: " + i + ", expected: " + l.min);
          if (0 === i) {
            t[o - 1] = 14;
            return !0;
          }
          return !1;
        }
        if (e.firstStackClearing && l.stackClearing) {
          e.firstStackClearing = !1;
          i -= l.min;
          i >= 2 && l.stem ? i %= 2 : i > 1 && warn("Found too many parameters for stack-clearing command");
          i > 0 && (e.width = n[i - 1]);
        }
        if ("stackDelta" in l) {
          "stackFn" in l && l.stackFn(n, i);
          i += l.stackDelta;
        } else if (l.stackClearing) i = 0;else if (l.resetStack) {
          i = 0;
          e.undefStack = !1;
        } else if (l.undefStack) {
          i = 0;
          e.undefStack = !0;
          e.firstStackClearing = !1;
        }
      }
    }
    s < t.length && t.fill(14, s);
    e.stackSize = i;
    return !0;
  }
  parseCharStrings({
    charStrings: e,
    localSubrIndex: t,
    globalSubrIndex: a,
    fdSelect: r,
    fdArray: i,
    privateDict: n
  }) {
    const s = [],
      o = [],
      c = e.count;
    for (let l = 0; l < c; l++) {
      const c = e.get(l),
        h = {
          callDepth: 0,
          stackSize: 0,
          stack: [],
          undefStack: !0,
          hints: 0,
          firstStackClearing: !0,
          seac: null,
          width: null,
          hasVStems: !1
        };
      let u = !0,
        d = null,
        f = n;
      if (r && i.length) {
        const e = r.getFDIndex(l);
        if (-1 === e) {
          warn("Glyph index is not in fd select.");
          u = !1;
        }
        if (e >= i.length) {
          warn("Invalid fd index for glyph index.");
          u = !1;
        }
        if (u) {
          f = i[e].privateDict;
          d = f.subrsIndex;
        }
      } else t && (d = t);
      u && (u = this.parseCharString(h, c, d, a));
      if (null !== h.width) {
        const e = f.getByName("nominalWidthX");
        o[l] = e + h.width;
      } else {
        const e = f.getByName("defaultWidthX");
        o[l] = e;
      }
      null !== h.seac && (s[l] = h.seac);
      u || e.set(l, new Uint8Array([14]));
    }
    return {
      charStrings: e,
      seacs: s,
      widths: o
    };
  }
  emptyPrivateDictionary(e) {
    const t = this.createDict(CFFPrivateDict, [], e.strings);
    e.setByKey(18, [0, 0]);
    e.privateDict = t;
  }
  parsePrivateDict(e) {
    if (!e.hasName("Private")) {
      this.emptyPrivateDictionary(e);
      return;
    }
    const t = e.getByName("Private");
    if (!Array.isArray(t) || 2 !== t.length) {
      e.removeByName("Private");
      return;
    }
    const a = t[0],
      r = t[1];
    if (0 === a || r >= this.bytes.length) {
      this.emptyPrivateDictionary(e);
      return;
    }
    const i = r + a,
      n = this.bytes.subarray(r, i),
      s = this.parseDict(n),
      o = this.createDict(CFFPrivateDict, s, e.strings);
    e.privateDict = o;
    0 === o.getByName("ExpansionFactor") && o.setByName("ExpansionFactor", .06);
    if (!o.getByName("Subrs")) return;
    const c = o.getByName("Subrs"),
      l = r + c;
    if (0 === c || l >= this.bytes.length) {
      this.emptyPrivateDictionary(e);
      return;
    }
    const h = this.parseIndex(l);
    o.subrsIndex = h.obj;
  }
  parseCharsets(e, t, a, r) {
    if (0 === e) return new CFFCharset(!0, Dr.ISO_ADOBE, Ar);
    if (1 === e) return new CFFCharset(!0, Dr.EXPERT, kr);
    if (2 === e) return new CFFCharset(!0, Dr.EXPERT_SUBSET, Cr);
    const i = this.bytes,
      n = e,
      s = i[e++],
      o = [r ? 0 : ".notdef"];
    let c, l, h;
    t -= 1;
    switch (s) {
      case 0:
        for (h = 0; h < t; h++) {
          c = i[e++] << 8 | i[e++];
          o.push(r ? c : a.get(c));
        }
        break;
      case 1:
        for (; o.length <= t;) {
          c = i[e++] << 8 | i[e++];
          l = i[e++];
          for (h = 0; h <= l; h++) o.push(r ? c++ : a.get(c++));
        }
        break;
      case 2:
        for (; o.length <= t;) {
          c = i[e++] << 8 | i[e++];
          l = i[e++] << 8 | i[e++];
          for (h = 0; h <= l; h++) o.push(r ? c++ : a.get(c++));
        }
        break;
      default:
        throw new FormatError("Unknown charset format");
    }
    const u = e,
      d = i.subarray(n, u);
    return new CFFCharset(!1, s, o, d);
  }
  parseEncoding(e, t, a, r) {
    const i = Object.create(null),
      n = this.bytes;
    let s,
      o,
      c,
      l = !1,
      h = null;
    if (0 === e || 1 === e) {
      l = !0;
      s = e;
      const t = e ? ar : nr;
      for (o = 0, c = r.length; o < c; o++) {
        const e = t.indexOf(r[o]);
        -1 !== e && (i[e] = o);
      }
    } else {
      const t = e;
      s = n[e++];
      switch (127 & s) {
        case 0:
          const t = n[e++];
          for (o = 1; o <= t; o++) i[n[e++]] = o;
          break;
        case 1:
          const a = n[e++];
          let r = 1;
          for (o = 0; o < a; o++) {
            const t = n[e++],
              a = n[e++];
            for (let e = t; e <= t + a; e++) i[e] = r++;
          }
          break;
        default:
          throw new FormatError(`Unknown encoding format: ${s} in CFF`);
      }
      const c = e;
      if (128 & s) {
        n[t] &= 127;
        !function readSupplement() {
          const t = n[e++];
          for (o = 0; o < t; o++) {
            const t = n[e++],
              s = (n[e++] << 8) + (255 & n[e++]);
            i[t] = r.indexOf(a.get(s));
          }
        }();
      }
      h = n.subarray(t, c);
    }
    s &= 127;
    return new CFFEncoding(l, s, i, h);
  }
  parseFDSelect(e, t) {
    const a = this.bytes,
      r = a[e++],
      i = [];
    let n;
    switch (r) {
      case 0:
        for (n = 0; n < t; ++n) {
          const t = a[e++];
          i.push(t);
        }
        break;
      case 3:
        const s = a[e++] << 8 | a[e++];
        for (n = 0; n < s; ++n) {
          let t = a[e++] << 8 | a[e++];
          if (0 === n && 0 !== t) {
            warn("parseFDSelect: The first range must have a first GID of 0 -- trying to recover.");
            t = 0;
          }
          const r = a[e++],
            s = a[e] << 8 | a[e + 1];
          for (let e = t; e < s; ++e) i.push(r);
        }
        e += 2;
        break;
      default:
        throw new FormatError(`parseFDSelect: Unknown format "${r}".`);
    }
    if (i.length !== t) throw new FormatError("parseFDSelect: Invalid font data.");
    return new CFFFDSelect(r, i);
  }
}
class CFF {
  constructor() {
    this.header = null;
    this.names = [];
    this.topDict = null;
    this.strings = new CFFStrings();
    this.globalSubrIndex = null;
    this.encoding = null;
    this.charset = null;
    this.charStrings = null;
    this.fdArray = [];
    this.fdSelect = null;
    this.isCIDFont = !1;
  }
  duplicateFirstGlyph() {
    if (this.charStrings.count >= 65535) {
      warn("Not enough space in charstrings to duplicate first glyph.");
      return;
    }
    const e = this.charStrings.get(0);
    this.charStrings.add(e);
    this.isCIDFont && this.fdSelect.fdSelect.push(this.fdSelect.fdSelect[0]);
  }
  hasGlyphId(e) {
    if (e < 0 || e >= this.charStrings.count) return !1;
    return this.charStrings.get(e).length > 0;
  }
}
class CFFHeader {
  constructor(e, t, a, r) {
    this.major = e;
    this.minor = t;
    this.hdrSize = a;
    this.offSize = r;
  }
}