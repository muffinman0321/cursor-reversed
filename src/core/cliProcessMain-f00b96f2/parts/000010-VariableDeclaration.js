var Gg = class Yf {
  constructor() {
    this._h0 = 1732584193, this._h1 = 4023233417, this._h2 = 2562383102, this._h3 = 271733878, this._h4 = 3285377520, this._buff = new Uint8Array(67), this._buffDV = new DataView(this._buff.buffer), this._buffLen = 0, this._totalLen = 0, this._leftoverHighSurrogate = 0, this._finished = !1;
  }
  update(t) {
    const i = t.length;
    if (i === 0) return;
    const r = this._buff;
    let s = this._buffLen,
      n = this._leftoverHighSurrogate,
      o,
      a;
    for (n !== 0 ? (o = n, a = -1, n = 0) : (o = t.charCodeAt(0), a = 0);;) {
      let l = o;
      if (q1(o)) {
        if (a + 1 < i) {
          const c = t.charCodeAt(a + 1);
          Tc(c) ? (a++, l = z1(o, c)) : l = 65533;
        } else {
          n = o;
          break;
        }
      } else Tc(o) && (l = 65533);
      if (s = this._push(r, s, l), a++, a < i) o = t.charCodeAt(a);else break;
    }
    this._buffLen = s, this._leftoverHighSurrogate = n;
  }
  _push(t, i, r) {
    return r < 128 ? t[i++] = r : r < 2048 ? (t[i++] = 192 | (r & 1984) >>> 6, t[i++] = 128 | (r & 63) >>> 0) : r < 65536 ? (t[i++] = 224 | (r & 61440) >>> 12, t[i++] = 128 | (r & 4032) >>> 6, t[i++] = 128 | (r & 63) >>> 0) : (t[i++] = 240 | (r & 1835008) >>> 18, t[i++] = 128 | (r & 258048) >>> 12, t[i++] = 128 | (r & 4032) >>> 6, t[i++] = 128 | (r & 63) >>> 0), i >= 64 && (this._step(), i -= 64, this._totalLen += 64, t[0] = t[64], t[1] = t[65], t[2] = t[66]), i;
  }
  digest() {
    return this._finished || (this._finished = !0, this._leftoverHighSurrogate && (this._leftoverHighSurrogate = 0, this._buffLen = this._push(this._buff, this._buffLen, 65533)), this._totalLen += this._buffLen, this._wrapUp()), jr(this._h0) + jr(this._h1) + jr(this._h2) + jr(this._h3) + jr(this._h4);
  }
  _wrapUp() {
    this._buff[this._buffLen++] = 128, this._buff.subarray(this._buffLen).fill(0), this._buffLen > 56 && (this._step(), this._buff.fill(0));
    const t = 8 * this._totalLen;
    this._buffDV.setUint32(56, Math.floor(t / 4294967296), !1), this._buffDV.setUint32(60, t % 4294967296, !1), this._step();
  }
  _step() {
    const t = Yf._bigBlock32,
      i = this._buffDV;
    for (let f = 0; f < 64; f += 4) t.setUint32(f, i.getUint32(f, !1), !1);
    for (let f = 64; f < 320; f += 4) t.setUint32(f, Lo(t.getUint32(f - 12, !1) ^ t.getUint32(f - 32, !1) ^ t.getUint32(f - 56, !1) ^ t.getUint32(f - 64, !1), 1), !1);
    let r = this._h0,
      s = this._h1,
      n = this._h2,
      o = this._h3,
      a = this._h4,
      l,
      c,
      h;
    for (let f = 0; f < 80; f++) f < 20 ? (l = s & n | ~s & o, c = 1518500249) : f < 40 ? (l = s ^ n ^ o, c = 1859775393) : f < 60 ? (l = s & n | s & o | n & o, c = 2400959708) : (l = s ^ n ^ o, c = 3395469782), h = Lo(r, 5) + l + a + c + t.getUint32(f * 4, !1) & 4294967295, a = o, o = n, n = Lo(s, 30), s = r, r = h;
    this._h0 = this._h0 + r & 4294967295, this._h1 = this._h1 + s & 4294967295, this._h2 = this._h2 + n & 4294967295, this._h3 = this._h3 + o & 4294967295, this._h4 = this._h4 + a & 4294967295;
  }
};
Gg._bigBlock32 = new DataView(new ArrayBuffer(320)), b(), b();
var ae = (e => (e[e.Null = 0] = "Null", e[e.Backspace = 8] = "Backspace", e[e.Tab = 9] = "Tab", e[e.LineFeed = 10] = "LineFeed", e[e.CarriageReturn = 13] = "CarriageReturn", e[e.Space = 32] = "Space", e[e.ExclamationMark = 33] = "ExclamationMark", e[e.DoubleQuote = 34] = "DoubleQuote", e[e.Hash = 35] = "Hash", e[e.DollarSign = 36] = "DollarSign", e[e.PercentSign = 37] = "PercentSign", e[e.Ampersand = 38] = "Ampersand", e[e.SingleQuote = 39] = "SingleQuote", e[e.OpenParen = 40] = "OpenParen", e[e.CloseParen = 41] = "CloseParen", e[e.Asterisk = 42] = "Asterisk", e[e.Plus = 43] = "Plus", e[e.Comma = 44] = "Comma", e[e.Dash = 45] = "Dash", e[e.Period = 46] = "Period", e[e.Slash = 47] = "Slash", e[e.Digit0 = 48] = "Digit0", e[e.Digit1 = 49] = "Digit1", e[e.Digit2 = 50] = "Digit2", e[e.Digit3 = 51] = "Digit3", e[e.Digit4 = 52] = "Digit4", e[e.Digit5 = 53] = "Digit5", e[e.Digit6 = 54] = "Digit6", e[e.Digit7 = 55] = "Digit7", e[e.Digit8 = 56] = "Digit8", e[e.Digit9 = 57] = "Digit9", e[e.Colon = 58] = "Colon", e[e.Semicolon = 59] = "Semicolon", e[e.LessThan = 60] = "LessThan", e[e.Equals = 61] = "Equals", e[e.GreaterThan = 62] = "GreaterThan", e[e.QuestionMark = 63] = "QuestionMark", e[e.AtSign = 64] = "AtSign", e[e.A = 65] = "A", e[e.B = 66] = "B", e[e.C = 67] = "C", e[e.D = 68] = "D", e[e.E = 69] = "E", e[e.F = 70] = "F", e[e.G = 71] = "G", e[e.H = 72] = "H", e[e.I = 73] = "I", e[e.J = 74] = "J", e[e.K = 75] = "K", e[e.L = 76] = "L", e[e.M = 77] = "M", e[e.N = 78] = "N", e[e.O = 79] = "O", e[e.P = 80] = "P", e[e.Q = 81] = "Q", e[e.R = 82] = "R", e[e.S = 83] = "S", e[e.T = 84] = "T", e[e.U = 85] = "U", e[e.V = 86] = "V", e[e.W = 87] = "W", e[e.X = 88] = "X", e[e.Y = 89] = "Y", e[e.Z = 90] = "Z", e[e.OpenSquareBracket = 91] = "OpenSquareBracket", e[e.Backslash = 92] = "Backslash", e[e.CloseSquareBracket = 93] = "CloseSquareBracket", e[e.Caret = 94] = "Caret", e[e.Underline = 95] = "Underline", e[e.BackTick = 96] = "BackTick", e[e.a = 97] = "a", e[e.b = 98] = "b", e[e.c = 99] = "c", e[e.d = 100] = "d", e[e.e = 101] = "e", e[e.f = 102] = "f", e[e.g = 103] = "g", e[e.h = 104] = "h", e[e.i = 105] = "i", e[e.j = 106] = "j", e[e.k = 107] = "k", e[e.l = 108] = "l", e[e.m = 109] = "m", e[e.n = 110] = "n", e[e.o = 111] = "o", e[e.p = 112] = "p", e[e.q = 113] = "q", e[e.r = 114] = "r", e[e.s = 115] = "s", e[e.t = 116] = "t", e[e.u = 117] = "u", e[e.v = 118] = "v", e[e.w = 119] = "w", e[e.x = 120] = "x", e[e.y = 121] = "y", e[e.z = 122] = "z", e[e.OpenCurlyBrace = 123] = "OpenCurlyBrace", e[e.Pipe = 124] = "Pipe", e[e.CloseCurlyBrace = 125] = "CloseCurlyBrace", e[e.Tilde = 126] = "Tilde", e[e.NoBreakSpace = 160] = "NoBreakSpace", e[e.U_Combining_Grave_Accent = 768] = "U_Combining_Grave_Accent", e[e.U_Combining_Acute_Accent = 769] = "U_Combining_Acute_Accent", e[e.U_Combining_Circumflex_Accent = 770] = "U_Combining_Circumflex_Accent", e[e.U_Combining_Tilde = 771] = "U_Combining_Tilde", e[e.U_Combining_Macron = 772] = "U_Combining_Macron", e[e.U_Combining_Overline = 773] = "U_Combining_Overline", e[e.U_Combining_Breve = 774] = "U_Combining_Breve", e[e.U_Combining_Dot_Above = 775] = "U_Combining_Dot_Above", e[e.U_Combining_Diaeresis = 776] = "U_Combining_Diaeresis", e[e.U_Combining_Hook_Above = 777] = "U_Combining_Hook_Above", e[e.U_Combining_Ring_Above = 778] = "U_Combining_Ring_Above", e[e.U_Combining_Double_Acute_Accent = 779] = "U_Combining_Double_Acute_Accent", e[e.U_Combining_Caron = 780] = "U_Combining_Caron", e[e.U_Combining_Vertical_Line_Above = 781] = "U_Combining_Vertical_Line_Above", e[e.U_Combining_Double_Vertical_Line_Above = 782] = "U_Combining_Double_Vertical_Line_Above", e[e.U_Combining_Double_Grave_Accent = 783] = "U_Combining_Double_Grave_Accent", e[e.U_Combining_Candrabindu = 784] = "U_Combining_Candrabindu", e[e.U_Combining_Inverted_Breve = 785] = "U_Combining_Inverted_Breve", e[e.U_Combining_Turned_Comma_Above = 786] = "U_Combining_Turned_Comma_Above", e[e.U_Combining_Comma_Above = 787] = "U_Combining_Comma_Above", e[e.U_Combining_Reversed_Comma_Above = 788] = "U_Combining_Reversed_Comma_Above", e[e.U_Combining_Comma_Above_Right = 789] = "U_Combining_Comma_Above_Right", e[e.U_Combining_Grave_Accent_Below = 790] = "U_Combining_Grave_Accent_Below", e[e.U_Combining_Acute_Accent_Below = 791] = "U_Combining_Acute_Accent_Below", e[e.U_Combining_Left_Tack_Below = 792] = "U_Combining_Left_Tack_Below", e[e.U_Combining_Right_Tack_Below = 793] = "U_Combining_Right_Tack_Below", e[e.U_Combining_Left_Angle_Above = 794] = "U_Combining_Left_Angle_Above", e[e.U_Combining_Horn = 795] = "U_Combining_Horn", e[e.U_Combining_Left_Half_Ring_Below = 796] = "U_Combining_Left_Half_Ring_Below", e[e.U_Combining_Up_Tack_Below = 797] = "U_Combining_Up_Tack_Below", e[e.U_Combining_Down_Tack_Below = 798] = "U_Combining_Down_Tack_Below", e[e.U_Combining_Plus_Sign_Below = 799] = "U_Combining_Plus_Sign_Below", e[e.U_Combining_Minus_Sign_Below = 800] = "U_Combining_Minus_Sign_Below", e[e.U_Combining_Palatalized_Hook_Below = 801] = "U_Combining_Palatalized_Hook_Below", e[e.U_Combining_Retroflex_Hook_Below = 802] = "U_Combining_Retroflex_Hook_Below", e[e.U_Combining_Dot_Below = 803] = "U_Combining_Dot_Below", e[e.U_Combining_Diaeresis_Below = 804] = "U_Combining_Diaeresis_Below", e[e.U_Combining_Ring_Below = 805] = "U_Combining_Ring_Below", e[e.U_Combining_Comma_Below = 806] = "U_Combining_Comma_Below", e[e.U_Combining_Cedilla = 807] = "U_Combining_Cedilla", e[e.U_Combining_Ogonek = 808] = "U_Combining_Ogonek", e[e.U_Combining_Vertical_Line_Below = 809] = "U_Combining_Vertical_Line_Below", e[e.U_Combining_Bridge_Below = 810] = "U_Combining_Bridge_Below", e[e.U_Combining_Inverted_Double_Arch_Below = 811] = "U_Combining_Inverted_Double_Arch_Below", e[e.U_Combining_Caron_Below = 812] = "U_Combining_Caron_Below", e[e.U_Combining_Circumflex_Accent_Below = 813] = "U_Combining_Circumflex_Accent_Below", e[e.U_Combining_Breve_Below = 814] = "U_Combining_Breve_Below", e[e.U_Combining_Inverted_Breve_Below = 815] = "U_Combining_Inverted_Breve_Below", e[e.U_Combining_Tilde_Below = 816] = "U_Combining_Tilde_Below", e[e.U_Combining_Macron_Below = 817] = "U_Combining_Macron_Below", e[e.U_Combining_Low_Line = 818] = "U_Combining_Low_Line", e[e.U_Combining_Double_Low_Line = 819] = "U_Combining_Double_Low_Line", e[e.U_Combining_Tilde_Overlay = 820] = "U_Combining_Tilde_Overlay", e[e.U_Combining_Short_Stroke_Overlay = 821] = "U_Combining_Short_Stroke_Overlay", e[e.U_Combining_Long_Stroke_Overlay = 822] = "U_Combining_Long_Stroke_Overlay", e[e.U_Combining_Short_Solidus_Overlay = 823] = "U_Combining_Short_Solidus_Overlay", e[e.U_Combining_Long_Solidus_Overlay = 824] = "U_Combining_Long_Solidus_Overlay", e[e.U_Combining_Right_Half_Ring_Below = 825] = "U_Combining_Right_Half_Ring_Below", e[e.U_Combining_Inverted_Bridge_Below = 826] = "U_Combining_Inverted_Bridge_Below", e[e.U_Combining_Square_Below = 827] = "U_Combining_Square_Below", e[e.U_Combining_Seagull_Below = 828] = "U_Combining_Seagull_Below", e[e.U_Combining_X_Above = 829] = "U_Combining_X_Above", e[e.U_Combining_Vertical_Tilde = 830] = "U_Combining_Vertical_Tilde", e[e.U_Combining_Double_Overline = 831] = "U_Combining_Double_Overline", e[e.U_Combining_Grave_Tone_Mark = 832] = "U_Combining_Grave_Tone_Mark", e[e.U_Combining_Acute_Tone_Mark = 833] = "U_Combining_Acute_Tone_Mark", e[e.U_Combining_Greek_Perispomeni = 834] = "U_Combining_Greek_Perispomeni", e[e.U_Combining_Greek_Koronis = 835] = "U_Combining_Greek_Koronis", e[e.U_Combining_Greek_Dialytika_Tonos = 836] = "U_Combining_Greek_Dialytika_Tonos", e[e.U_Combining_Greek_Ypogegrammeni = 837] = "U_Combining_Greek_Ypogegrammeni", e[e.U_Combining_Bridge_Above = 838] = "U_Combining_Bridge_Above", e[e.U_Combining_Equals_Sign_Below = 839] = "U_Combining_Equals_Sign_Below", e[e.U_Combining_Double_Vertical_Line_Below = 840] = "U_Combining_Double_Vertical_Line_Below", e[e.U_Combining_Left_Angle_Below = 841] = "U_Combining_Left_Angle_Below", e[e.U_Combining_Not_Tilde_Above = 842] = "U_Combining_Not_Tilde_Above", e[e.U_Combining_Homothetic_Above = 843] = "U_Combining_Homothetic_Above", e[e.U_Combining_Almost_Equal_To_Above = 844] = "U_Combining_Almost_Equal_To_Above", e[e.U_Combining_Left_Right_Arrow_Below = 845] = "U_Combining_Left_Right_Arrow_Below", e[e.U_Combining_Upwards_Arrow_Below = 846] = "U_Combining_Upwards_Arrow_Below", e[e.U_Combining_Grapheme_Joiner = 847] = "U_Combining_Grapheme_Joiner", e[e.U_Combining_Right_Arrowhead_Above = 848] = "U_Combining_Right_Arrowhead_Above", e[e.U_Combining_Left_Half_Ring_Above = 849] = "U_Combining_Left_Half_Ring_Above", e[e.U_Combining_Fermata = 850] = "U_Combining_Fermata", e[e.U_Combining_X_Below = 851] = "U_Combining_X_Below", e[e.U_Combining_Left_Arrowhead_Below = 852] = "U_Combining_Left_Arrowhead_Below", e[e.U_Combining_Right_Arrowhead_Below = 853] = "U_Combining_Right_Arrowhead_Below", e[e.U_Combining_Right_Arrowhead_And_Up_Arrowhead_Below = 854] = "U_Combining_Right_Arrowhead_And_Up_Arrowhead_Below", e[e.U_Combining_Right_Half_Ring_Above = 855] = "U_Combining_Right_Half_Ring_Above", e[e.U_Combining_Dot_Above_Right = 856] = "U_Combining_Dot_Above_Right", e[e.U_Combining_Asterisk_Below = 857] = "U_Combining_Asterisk_Below", e[e.U_Combining_Double_Ring_Below = 858] = "U_Combining_Double_Ring_Below", e[e.U_Combining_Zigzag_Above = 859] = "U_Combining_Zigzag_Above", e[e.U_Combining_Double_Breve_Below = 860] = "U_Combining_Double_Breve_Below", e[e.U_Combining_Double_Breve = 861] = "U_Combining_Double_Breve", e[e.U_Combining_Double_Macron = 862] = "U_Combining_Double_Macron", e[e.U_Combining_Double_Macron_Below = 863] = "U_Combining_Double_Macron_Below", e[e.U_Combining_Double_Tilde = 864] = "U_Combining_Double_Tilde", e[e.U_Combining_Double_Inverted_Breve = 865] = "U_Combining_Double_Inverted_Breve", e[e.U_Combining_Double_Rightwards_Arrow_Below = 866] = "U_Combining_Double_Rightwards_Arrow_Below", e[e.U_Combining_Latin_Small_Letter_A = 867] = "U_Combining_Latin_Small_Letter_A", e[e.U_Combining_Latin_Small_Letter_E = 868] = "U_Combining_Latin_Small_Letter_E", e[e.U_Combining_Latin_Small_Letter_I = 869] = "U_Combining_Latin_Small_Letter_I", e[e.U_Combining_Latin_Small_Letter_O = 870] = "U_Combining_Latin_Small_Letter_O", e[e.U_Combining_Latin_Small_Letter_U = 871] = "U_Combining_Latin_Small_Letter_U", e[e.U_Combining_Latin_Small_Letter_C = 872] = "U_Combining_Latin_Small_Letter_C", e[e.U_Combining_Latin_Small_Letter_D = 873] = "U_Combining_Latin_Small_Letter_D", e[e.U_Combining_Latin_Small_Letter_H = 874] = "U_Combining_Latin_Small_Letter_H", e[e.U_Combining_Latin_Small_Letter_M = 875] = "U_Combining_Latin_Small_Letter_M", e[e.U_Combining_Latin_Small_Letter_R = 876] = "U_Combining_Latin_Small_Letter_R", e[e.U_Combining_Latin_Small_Letter_T = 877] = "U_Combining_Latin_Small_Letter_T", e[e.U_Combining_Latin_Small_Letter_V = 878] = "U_Combining_Latin_Small_Letter_V", e[e.U_Combining_Latin_Small_Letter_X = 879] = "U_Combining_Latin_Small_Letter_X", e[e.LINE_SEPARATOR = 8232] = "LINE_SEPARATOR", e[e.PARAGRAPH_SEPARATOR = 8233] = "PARAGRAPH_SEPARATOR", e[e.NEXT_LINE = 133] = "NEXT_LINE", e[e.U_CIRCUMFLEX = 94] = "U_CIRCUMFLEX", e[e.U_GRAVE_ACCENT = 96] = "U_GRAVE_ACCENT", e[e.U_DIAERESIS = 168] = "U_DIAERESIS", e[e.U_MACRON = 175] = "U_MACRON", e[e.U_ACUTE_ACCENT = 180] = "U_ACUTE_ACCENT", e[e.U_CEDILLA = 184] = "U_CEDILLA", e[e.U_MODIFIER_LETTER_LEFT_ARROWHEAD = 706] = "U_MODIFIER_LETTER_LEFT_ARROWHEAD", e[e.U_MODIFIER_LETTER_RIGHT_ARROWHEAD = 707] = "U_MODIFIER_LETTER_RIGHT_ARROWHEAD", e[e.U_MODIFIER_LETTER_UP_ARROWHEAD = 708] = "U_MODIFIER_LETTER_UP_ARROWHEAD", e[e.U_MODIFIER_LETTER_DOWN_ARROWHEAD = 709] = "U_MODIFIER_LETTER_DOWN_ARROWHEAD", e[e.U_MODIFIER_LETTER_CENTRED_RIGHT_HALF_RING = 722] = "U_MODIFIER_LETTER_CENTRED_RIGHT_HALF_RING", e[e.U_MODIFIER_LETTER_CENTRED_LEFT_HALF_RING = 723] = "U_MODIFIER_LETTER_CENTRED_LEFT_HALF_RING", e[e.U_MODIFIER_LETTER_UP_TACK = 724] = "U_MODIFIER_LETTER_UP_TACK", e[e.U_MODIFIER_LETTER_DOWN_TACK = 725] = "U_MODIFIER_LETTER_DOWN_TACK", e[e.U_MODIFIER_LETTER_PLUS_SIGN = 726] = "U_MODIFIER_LETTER_PLUS_SIGN", e[e.U_MODIFIER_LETTER_MINUS_SIGN = 727] = "U_MODIFIER_LETTER_MINUS_SIGN", e[e.U_BREVE = 728] = "U_BREVE", e[e.U_DOT_ABOVE = 729] = "U_DOT_ABOVE", e[e.U_RING_ABOVE = 730] = "U_RING_ABOVE", e[e.U_OGONEK = 731] = "U_OGONEK", e[e.U_SMALL_TILDE = 732] = "U_SMALL_TILDE", e[e.U_DOUBLE_ACUTE_ACCENT = 733] = "U_DOUBLE_ACUTE_ACCENT", e[e.U_MODIFIER_LETTER_RHOTIC_HOOK = 734] = "U_MODIFIER_LETTER_RHOTIC_HOOK", e[e.U_MODIFIER_LETTER_CROSS_ACCENT = 735] = "U_MODIFIER_LETTER_CROSS_ACCENT", e[e.U_MODIFIER_LETTER_EXTRA_HIGH_TONE_BAR = 741] = "U_MODIFIER_LETTER_EXTRA_HIGH_TONE_BAR", e[e.U_MODIFIER_LETTER_HIGH_TONE_BAR = 742] = "U_MODIFIER_LETTER_HIGH_TONE_BAR", e[e.U_MODIFIER_LETTER_MID_TONE_BAR = 743] = "U_MODIFIER_LETTER_MID_TONE_BAR", e[e.U_MODIFIER_LETTER_LOW_TONE_BAR = 744] = "U_MODIFIER_LETTER_LOW_TONE_BAR", e[e.U_MODIFIER_LETTER_EXTRA_LOW_TONE_BAR = 745] = "U_MODIFIER_LETTER_EXTRA_LOW_TONE_BAR", e[e.U_MODIFIER_LETTER_YIN_DEPARTING_TONE_MARK = 746] = "U_MODIFIER_LETTER_YIN_DEPARTING_TONE_MARK", e[e.U_MODIFIER_LETTER_YANG_DEPARTING_TONE_MARK = 747] = "U_MODIFIER_LETTER_YANG_DEPARTING_TONE_MARK", e[e.U_MODIFIER_LETTER_UNASPIRATED = 749] = "U_MODIFIER_LETTER_UNASPIRATED", e[e.U_MODIFIER_LETTER_LOW_DOWN_ARROWHEAD = 751] = "U_MODIFIER_LETTER_LOW_DOWN_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_UP_ARROWHEAD = 752] = "U_MODIFIER_LETTER_LOW_UP_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_LEFT_ARROWHEAD = 753] = "U_MODIFIER_LETTER_LOW_LEFT_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_RIGHT_ARROWHEAD = 754] = "U_MODIFIER_LETTER_LOW_RIGHT_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_RING = 755] = "U_MODIFIER_LETTER_LOW_RING", e[e.U_MODIFIER_LETTER_MIDDLE_GRAVE_ACCENT = 756] = "U_MODIFIER_LETTER_MIDDLE_GRAVE_ACCENT", e[e.U_MODIFIER_LETTER_MIDDLE_DOUBLE_GRAVE_ACCENT = 757] = "U_MODIFIER_LETTER_MIDDLE_DOUBLE_GRAVE_ACCENT", e[e.U_MODIFIER_LETTER_MIDDLE_DOUBLE_ACUTE_ACCENT = 758] = "U_MODIFIER_LETTER_MIDDLE_DOUBLE_ACUTE_ACCENT", e[e.U_MODIFIER_LETTER_LOW_TILDE = 759] = "U_MODIFIER_LETTER_LOW_TILDE", e[e.U_MODIFIER_LETTER_RAISED_COLON = 760] = "U_MODIFIER_LETTER_RAISED_COLON", e[e.U_MODIFIER_LETTER_BEGIN_HIGH_TONE = 761] = "U_MODIFIER_LETTER_BEGIN_HIGH_TONE", e[e.U_MODIFIER_LETTER_END_HIGH_TONE = 762] = "U_MODIFIER_LETTER_END_HIGH_TONE", e[e.U_MODIFIER_LETTER_BEGIN_LOW_TONE = 763] = "U_MODIFIER_LETTER_BEGIN_LOW_TONE", e[e.U_MODIFIER_LETTER_END_LOW_TONE = 764] = "U_MODIFIER_LETTER_END_LOW_TONE", e[e.U_MODIFIER_LETTER_SHELF = 765] = "U_MODIFIER_LETTER_SHELF", e[e.U_MODIFIER_LETTER_OPEN_SHELF = 766] = "U_MODIFIER_LETTER_OPEN_SHELF", e[e.U_MODIFIER_LETTER_LOW_LEFT_ARROW = 767] = "U_MODIFIER_LETTER_LOW_LEFT_ARROW", e[e.U_GREEK_LOWER_NUMERAL_SIGN = 885] = "U_GREEK_LOWER_NUMERAL_SIGN", e[e.U_GREEK_TONOS = 900] = "U_GREEK_TONOS", e[e.U_GREEK_DIALYTIKA_TONOS = 901] = "U_GREEK_DIALYTIKA_TONOS", e[e.U_GREEK_KORONIS = 8125] = "U_GREEK_KORONIS", e[e.U_GREEK_PSILI = 8127] = "U_GREEK_PSILI", e[e.U_GREEK_PERISPOMENI = 8128] = "U_GREEK_PERISPOMENI", e[e.U_GREEK_DIALYTIKA_AND_PERISPOMENI = 8129] = "U_GREEK_DIALYTIKA_AND_PERISPOMENI", e[e.U_GREEK_PSILI_AND_VARIA = 8141] = "U_GREEK_PSILI_AND_VARIA", e[e.U_GREEK_PSILI_AND_OXIA = 8142] = "U_GREEK_PSILI_AND_OXIA", e[e.U_GREEK_PSILI_AND_PERISPOMENI = 8143] = "U_GREEK_PSILI_AND_PERISPOMENI", e[e.U_GREEK_DASIA_AND_VARIA = 8157] = "U_GREEK_DASIA_AND_VARIA", e[e.U_GREEK_DASIA_AND_OXIA = 8158] = "U_GREEK_DASIA_AND_OXIA", e[e.U_GREEK_DASIA_AND_PERISPOMENI = 8159] = "U_GREEK_DASIA_AND_PERISPOMENI", e[e.U_GREEK_DIALYTIKA_AND_VARIA = 8173] = "U_GREEK_DIALYTIKA_AND_VARIA", e[e.U_GREEK_DIALYTIKA_AND_OXIA = 8174] = "U_GREEK_DIALYTIKA_AND_OXIA", e[e.U_GREEK_VARIA = 8175] = "U_GREEK_VARIA", e[e.U_GREEK_OXIA = 8189] = "U_GREEK_OXIA", e[e.U_GREEK_DASIA = 8190] = "U_GREEK_DASIA", e[e.U_IDEOGRAPHIC_FULL_STOP = 12290] = "U_IDEOGRAPHIC_FULL_STOP", e[e.U_LEFT_CORNER_BRACKET = 12300] = "U_LEFT_CORNER_BRACKET", e[e.U_RIGHT_CORNER_BRACKET = 12301] = "U_RIGHT_CORNER_BRACKET", e[e.U_LEFT_BLACK_LENTICULAR_BRACKET = 12304] = "U_LEFT_BLACK_LENTICULAR_BRACKET", e[e.U_RIGHT_BLACK_LENTICULAR_BRACKET = 12305] = "U_RIGHT_BLACK_LENTICULAR_BRACKET", e[e.U_OVERLINE = 8254] = "U_OVERLINE", e[e.UTF8_BOM = 65279] = "UTF8_BOM", e[e.U_FULLWIDTH_SEMICOLON = 65307] = "U_FULLWIDTH_SEMICOLON", e[e.U_FULLWIDTH_COMMA = 65292] = "U_FULLWIDTH_COMMA", e))(ae || {});
b();
function To(...e) {
  switch (e.length) {
    case 1:
      return m(1839, null, e[0]);
    case 2:
      return m(1840, null, e[0], e[1]);
    case 3:
      return m(1841, null, e[0], e[1], e[2]);
    default:
      return;
  }
}
var Kg = m(1842, null),
  jg = m(1843, null),
  Co = class kl {
    constructor() {
      this._input = "", this._start = 0, this._current = 0, this._tokens = [], this._errors = [], this.stringRe = /[a-zA-Z0-9_<>\-\./\\:\*\?\+\[\]\^,#@;"%\$\p{L}-]+/uy;
    }
    static getLexeme(t) {
      switch (t.type) {
        case 0:
          return "(";
        case 1:
          return ")";
        case 2:
          return "!";
        case 3:
          return t.isTripleEq ? "===" : "==";
        case 4:
          return t.isTripleEq ? "!==" : "!=";
        case 5:
          return "<";
        case 6:
          return "<=";
        case 7:
          return ">=";
        case 8:
          return ">=";
        case 9:
          return "=~";
        case 10:
          return t.lexeme;
        case 11:
          return "true";
        case 12:
          return "false";
        case 13:
          return "in";
        case 14:
          return "not";
        case 15:
          return "&&";
        case 16:
          return "||";
        case 17:
          return t.lexeme;
        case 18:
          return t.lexeme;
        case 19:
          return t.lexeme;
        case 20:
          return "EOF";
        default:
          throw Bl(`unhandled token type: ${JSON.stringify(t)}; have you forgotten to add a case?`);
      }
    }
    get errors() {
      return this._errors;
    }
    reset(t) {
      return this._input = t, this._start = 0, this._current = 0, this._tokens = [], this._errors = [], this;
    }
    scan() {
      for (; !this._isAtEnd();) switch (this._start = this._current, this._advance()) {
        case ae.OpenParen:
          this._addToken(0);
          break;
        case ae.CloseParen:
          this._addToken(1);
          break;
        case ae.ExclamationMark:
          if (this._match(ae.Equals)) {
            const i = this._match(ae.Equals);
            this._tokens.push({
              type: 4,
              offset: this._start,
              isTripleEq: i
            });
          } else this._addToken(2);
          break;
        case ae.SingleQuote:
          this._quotedString();
          break;
        case ae.Slash:
          this._regex();
          break;
        case ae.Equals:
          if (this._match(ae.Equals)) {
            const i = this._match(ae.Equals);
            this._tokens.push({
              type: 3,
              offset: this._start,
              isTripleEq: i
            });
          } else this._match(ae.Tilde) ? this._addToken(9) : this._error(To("==", "=~"));
          break;
        case ae.LessThan:
          this._addToken(this._match(ae.Equals) ? 6 : 5);
          break;
        case ae.GreaterThan:
          this._addToken(this._match(ae.Equals) ? 8 : 7);
          break;
        case ae.Ampersand:
          this._match(ae.Ampersand) ? this._addToken(15) : this._error(To("&&"));
          break;
        case ae.Pipe:
          this._match(ae.Pipe) ? this._addToken(16) : this._error(To("||"));
          break;
        case ae.Space:
        case ae.CarriageReturn:
        case ae.Tab:
        case ae.LineFeed:
        case ae.NoBreakSpace:
          break;
        default:
          this._string();
      }
      return this._start = this._current, this._addToken(20), Array.from(this._tokens);
    }
    _match(t) {
      return this._isAtEnd() || this._input.charCodeAt(this._current) !== t ? !1 : (this._current++, !0);
    }
    _advance() {
      return this._input.charCodeAt(this._current++);
    }
    _peek() {
      return this._isAtEnd() ? ae.Null : this._input.charCodeAt(this._current);
    }
    _addToken(t) {
      this._tokens.push({
        type: t,
        offset: this._start
      });
    }
    _error(t) {
      const i = this._start,
        r = this._input.substring(this._start, this._current),
        s = {
          type: 19,
          offset: this._start,
          lexeme: r
        };
      this._errors.push({
        offset: i,
        lexeme: r,
        additionalInfo: t
      }), this._tokens.push(s);
    }
    _string() {
      this.stringRe.lastIndex = this._start;
      const t = this.stringRe.exec(this._input);
      if (t) {
        this._current = this._start + t[0].length;
        const i = this._input.substring(this._start, this._current),
          r = kl._keywords.get(i);
        r ? this._addToken(r) : this._tokens.push({
          type: 17,
          lexeme: i,
          offset: this._start
        });
      }
    }
    _quotedString() {
      for (; this._peek() !== ae.SingleQuote && !this._isAtEnd();) this._advance();
      if (this._isAtEnd()) {
        this._error(Kg);
        return;
      }
      this._advance(), this._tokens.push({
        type: 18,
        lexeme: this._input.substring(this._start + 1, this._current - 1),
        offset: this._start + 1
      });
    }
    _regex() {
      let t = this._current,
        i = !1,
        r = !1;
      for (;;) {
        if (t >= this._input.length) {
          this._current = t, this._error(jg);
          return;
        }
        const n = this._input.charCodeAt(t);
        if (i) i = !1;else if (n === ae.Slash && !r) {
          t++;
          break;
        } else n === ae.OpenSquareBracket ? r = !0 : n === ae.Backslash ? i = !0 : n === ae.CloseSquareBracket && (r = !1);
        t++;
      }
      for (; t < this._input.length && kl._regexFlags.has(this._input.charCodeAt(t));) t++;
      this._current = t;
      const s = this._input.substring(this._start, this._current);
      this._tokens.push({
        type: 10,
        lexeme: s,
        offset: this._start
      });
    }
    _isAtEnd() {
      return this._current >= this._input.length;
    }
  };
Co._regexFlags = new Set(["i", "g", "s", "m", "y", "u"].map(e => e.charCodeAt(0))), Co._keywords = new Map([["not", 14], ["in", 13], ["false", 12], ["true", 11]]);
var Hr = Co,
  We = new Map();
We.set("false", !1), We.set("true", !0), We.set("isMac", Tt), We.set("isLinux", tt), We.set("isWindows", Re), We.set("isWeb", zt), We.set("isMacNative", Tt && !zt), We.set("isEdge", A1), We.set("isFirefox", P1), We.set("isChrome", Sc), We.set("isSafari", R1);
var Xr = new Map();
function Hg(e, t) {
  return Xr.has(e) && (console.warn(`A context key function with id '${e}' is already registered. Function collisions can lead to unexpected behavior.`), Xr.delete(e)), Xr.set(e, t), {
    dispose: () => {
      Xr.delete(e);
    }
  };
}
function Uu(e) {
  return Xr.get(e);
}
var Xg = Object.prototype.hasOwnProperty,
  Qg = {
    regexParsingWithErrorRecovery: !0
  },
  Jg = m(1818, null),
  Yg = m(1819, null),
  Zg = m(1820, null),
  Nu = m(1821, null),
  e0 = m(1822, null),
  t0 = m(1823, null),
  i0 = m(1824, null),
  r0 = m(1825, null),
  Fu = class bs {
    constructor(t = Qg) {
      this._config = t, this._scanner = new Hr(), this._tokens = [], this._current = 0, this._parsingErrors = [], this._flagsGYRe = /g|y/g;
    }
    get lexingErrors() {
      return this._scanner.errors;
    }
    get parsingErrors() {
      return this._parsingErrors;
    }
    parse(t) {
      if (t === "") {
        this._parsingErrors.push({
          message: Jg,
          offset: 0,
          lexeme: "",
          additionalInfo: Yg
        });
        return;
      }
      this._tokens = this._scanner.reset(t).scan(), this._current = 0, this._parsingErrors = [];
      try {
        const i = this._expr();
        if (!this._isAtEnd()) {
          const r = this._peek(),
            s = r.type === 17 ? t0 : void 0;
          throw this._parsingErrors.push({
            message: e0,
            offset: r.offset,
            lexeme: Hr.getLexeme(r),
            additionalInfo: s
          }), bs._parseError;
        }
        return i;
      } catch (i) {
        if (i !== bs._parseError) throw i;
        return;
      }
    }
    _expr() {
      return this._or();
    }
    _or() {
      const t = [this._and()];
      for (; this._matchOne(16);) {
        const i = this._and();
        t.push(i);
      }
      return t.length === 1 ? t[0] : Xe.or(...t);
    }
    _and() {
      const t = [this._term()];
      for (; this._matchOne(15);) {
        const i = this._term();
        t.push(i);
      }
      return t.length === 1 ? t[0] : Xe.and(...t);
    }
    _term() {
      if (this._matchOne(2)) {
        const t = this._peek();
        switch (t.type) {
          case 11:
            return this._advance(), st.INSTANCE;
          case 12:
            return this._advance(), ft.INSTANCE;
          case 0:
            {
              this._advance();
              const i = this._expr();
              return this._consume(1, Nu), i?.negate();
            }
          case 17:
            return this._advance(), Yr.create(t.lexeme);
          default:
            throw this._errExpectedButGot("KEY | true | false | '(' expression ')'", t);
        }
      }
      return this._primary();
    }
    _primary() {
      const t = this._peek();
      switch (t.type) {
        case 11:
          return this._advance(), Xe.true();
        case 12:
          return this._advance(), Xe.false();
        case 0:
          {
            this._advance();
            const i = this._expr();
            return this._consume(1, Nu), i;
          }
        case 17:
          {
            if (t.lexeme.startsWith("@")) {
              this._advance();
              const s = t.lexeme.substring(1);
              if (s.startsWith("!")) {
                const o = s.substring(1),
                  a = Uu(o);
                if (a) return Oo.createWithoutRegistration(s, () => !a());
              }
              const n = Uu(s) || (() => !1);
              return Oo.createWithoutRegistration(s, n);
            }
            const i = t.lexeme;
            if (this._advance(), this._matchOne(9)) {
              const s = this._peek();
              if (!this._config.regexParsingWithErrorRecovery) {
                if (this._advance(), s.type !== 10) throw this._errExpectedButGot("REGEX", s);
                const n = s.lexeme,
                  o = n.lastIndexOf("/"),
                  a = o === n.length - 1 ? void 0 : this._removeFlagsGY(n.substring(o + 1));
                let l;
                try {
                  l = new RegExp(n.substring(1, o), a);
                } catch {
                  throw this._errExpectedButGot("REGEX", s);
                }
                return Bo.create(i, l);
              }
              switch (s.type) {
                case 10:
                case 19:
                  {
                    const n = [s.lexeme];
                    this._advance();
                    let o = this._peek(),
                      a = 0;
                    for (let d = 0; d < s.lexeme.length; d++) s.lexeme.charCodeAt(d) === ae.OpenParen ? a++ : s.lexeme.charCodeAt(d) === ae.CloseParen && a--;
                    for (; !this._isAtEnd() && o.type !== 15 && o.type !== 16;) {
                      switch (o.type) {
                        case 0:
                          a++;
                          break;
                        case 1:
                          a--;
                          break;
                        case 10:
                        case 18:
                          for (let d = 0; d < o.lexeme.length; d++) o.lexeme.charCodeAt(d) === ae.OpenParen ? a++ : s.lexeme.charCodeAt(d) === ae.CloseParen && a--;
                      }
                      if (a < 0) break;
                      n.push(Hr.getLexeme(o)), this._advance(), o = this._peek();
                    }
                    const l = n.join(""),
                      c = l.lastIndexOf("/"),
                      h = c === l.length - 1 ? void 0 : this._removeFlagsGY(l.substring(c + 1));
                    let f;
                    try {
                      f = new RegExp(l.substring(1, c), h);
                    } catch {
                      throw this._errExpectedButGot("REGEX", s);
                    }
                    return Xe.regex(i, f);
                  }
                case 18:
                  {
                    const n = s.lexeme;
                    this._advance();
                    let o = null;
                    if (!W1(n)) {
                      const a = n.indexOf("/"),
                        l = n.lastIndexOf("/");
                      if (a !== l && a >= 0) {
                        const c = n.slice(a + 1, l),
                          h = n[l + 1] === "i" ? "i" : "";
                        try {
                          o = new RegExp(c, h);
                        } catch {
                          throw this._errExpectedButGot("REGEX", s);
                        }
                      }
                    }
                    if (o === null) throw this._errExpectedButGot("REGEX", s);
                    return Bo.create(i, o);
                  }
                default:
                  throw this._errExpectedButGot("REGEX", this._peek());
              }
            }
            if (this._matchOne(14)) {
              this._consume(13, Zg);
              const s = this._value();
              return Xe.notIn(i, s);
            }
            switch (this._peek().type) {
              case 3:
                {
                  this._advance();
                  const s = this._value();
                  if (this._previous().type === 18) return Xe.equals(i, s);
                  switch (s) {
                    case "true":
                      return Xe.has(i);
                    case "false":
                      return Xe.not(i);
                    default:
                      return Xe.equals(i, s);
                  }
                }
              case 4:
                {
                  this._advance();
                  const s = this._value();
                  if (this._previous().type === 18) return Xe.notEquals(i, s);
                  switch (s) {
                    case "true":
                      return Xe.not(i);
                    case "false":
                      return Xe.has(i);
                    default:
                      return Xe.notEquals(i, s);
                  }
                }
              case 5:
                return this._advance(), Wo.create(i, this._value());
              case 6:
                return this._advance(), $o.create(i, this._value());
              case 7:
                return this._advance(), un.create(i, this._value());
              case 8:
                return this._advance(), Vo.create(i, this._value());
              case 13:
                return this._advance(), Xe.in(i, this._value());
              default:
                return Xe.has(i);
            }
          }
        case 20:
          throw this._parsingErrors.push({
            message: i0,
            offset: t.offset,
            lexeme: "",
            additionalInfo: r0
          }), bs._parseError;
        default:
          throw this._errExpectedButGot(`true | false | KEY 
	| KEY '=~' REGEX 
	| KEY ('==' | '!=' | '<' | '<=' | '>' | '>=' | 'in' | 'not' 'in') value`, this._peek());
      }
    }
    _value() {
      const t = this._peek();
      switch (t.type) {
        case 17:
        case 18:
          return this._advance(), t.lexeme;
        case 11:
          return this._advance(), "true";
        case 12:
          return this._advance(), "false";
        case 13:
          return this._advance(), "in";
        default:
          return "";
      }
    }
    _removeFlagsGY(t) {
      return t.replaceAll(this._flagsGYRe, "");
    }
    _previous() {
      return this._tokens[this._current - 1];
    }
    _matchOne(t) {
      return this._check(t) ? (this._advance(), !0) : !1;
    }
    _advance() {
      return this._isAtEnd() || this._current++, this._previous();
    }
    _consume(t, i) {
      if (this._check(t)) return this._advance();
      throw this._errExpectedButGot(i, this._peek());
    }
    _errExpectedButGot(t, i, r) {
      const s = m(1826, null, t, Hr.getLexeme(i)),
        n = i.offset,
        o = Hr.getLexeme(i);
      return this._parsingErrors.push({
        message: s,
        offset: n,
        lexeme: o,
        additionalInfo: r
      }), bs._parseError;
    }
    _check(t) {
      return this._peek().type === t;
    }
    _peek() {
      return this._tokens[this._current];
    }
    _isAtEnd() {
      return this._peek().type === 20;
    }
  };
Fu._parseError = new Error();