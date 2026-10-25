var CharCode = (e => (e[e.Null = 0] = "Null", e[e.Backspace = 8] = "Backspace", e[e.Tab = 9] = "Tab", e[e.LineFeed = 10] = "LineFeed", e[e.CarriageReturn = 13] = "CarriageReturn", e[e.Space = 32] = "Space", e[e.ExclamationMark = 33] = "ExclamationMark", e[e.DoubleQuote = 34] = "DoubleQuote", e[e.Hash = 35] = "Hash", e[e.DollarSign = 36] = "DollarSign", e[e.PercentSign = 37] = "PercentSign", e[e.Ampersand = 38] = "Ampersand", e[e.SingleQuote = 39] = "SingleQuote", e[e.OpenParen = 40] = "OpenParen", e[e.CloseParen = 41] = "CloseParen", e[e.Asterisk = 42] = "Asterisk", e[e.Plus = 43] = "Plus", e[e.Comma = 44] = "Comma", e[e.Dash = 45] = "Dash", e[e.Period = 46] = "Period", e[e.Slash = 47] = "Slash", e[e.Digit0 = 48] = "Digit0", e[e.Digit1 = 49] = "Digit1", e[e.Digit2 = 50] = "Digit2", e[e.Digit3 = 51] = "Digit3", e[e.Digit4 = 52] = "Digit4", e[e.Digit5 = 53] = "Digit5", e[e.Digit6 = 54] = "Digit6", e[e.Digit7 = 55] = "Digit7", e[e.Digit8 = 56] = "Digit8", e[e.Digit9 = 57] = "Digit9", e[e.Colon = 58] = "Colon", e[e.Semicolon = 59] = "Semicolon", e[e.LessThan = 60] = "LessThan", e[e.Equals = 61] = "Equals", e[e.GreaterThan = 62] = "GreaterThan", e[e.QuestionMark = 63] = "QuestionMark", e[e.AtSign = 64] = "AtSign", e[e.A = 65] = "A", e[e.B = 66] = "B", e[e.C = 67] = "C", e[e.D = 68] = "D", e[e.E = 69] = "E", e[e.F = 70] = "F", e[e.G = 71] = "G", e[e.H = 72] = "H", e[e.I = 73] = "I", e[e.J = 74] = "J", e[e.K = 75] = "K", e[e.L = 76] = "L", e[e.M = 77] = "M", e[e.N = 78] = "N", e[e.O = 79] = "O", e[e.P = 80] = "P", e[e.Q = 81] = "Q", e[e.R = 82] = "R", e[e.S = 83] = "S", e[e.T = 84] = "T", e[e.U = 85] = "U", e[e.V = 86] = "V", e[e.W = 87] = "W", e[e.X = 88] = "X", e[e.Y = 89] = "Y", e[e.Z = 90] = "Z", e[e.OpenSquareBracket = 91] = "OpenSquareBracket", e[e.Backslash = 92] = "Backslash", e[e.CloseSquareBracket = 93] = "CloseSquareBracket", e[e.Caret = 94] = "Caret", e[e.Underline = 95] = "Underline", e[e.BackTick = 96] = "BackTick", e[e.a = 97] = "a", e[e.b = 98] = "b", e[e.c = 99] = "c", e[e.d = 100] = "d", e[e.e = 101] = "e", e[e.f = 102] = "f", e[e.g = 103] = "g", e[e.h = 104] = "h", e[e.i = 105] = "i", e[e.j = 106] = "j", e[e.k = 107] = "k", e[e.l = 108] = "l", e[e.m = 109] = "m", e[e.n = 110] = "n", e[e.o = 111] = "o", e[e.p = 112] = "p", e[e.q = 113] = "q", e[e.r = 114] = "r", e[e.s = 115] = "s", e[e.t = 116] = "t", e[e.u = 117] = "u", e[e.v = 118] = "v", e[e.w = 119] = "w", e[e.x = 120] = "x", e[e.y = 121] = "y", e[e.z = 122] = "z", e[e.OpenCurlyBrace = 123] = "OpenCurlyBrace", e[e.Pipe = 124] = "Pipe", e[e.CloseCurlyBrace = 125] = "CloseCurlyBrace", e[e.Tilde = 126] = "Tilde", e[e.NoBreakSpace = 160] = "NoBreakSpace", e[e.U_Combining_Grave_Accent = 768] = "U_Combining_Grave_Accent", e[e.U_Combining_Acute_Accent = 769] = "U_Combining_Acute_Accent", e[e.U_Combining_Circumflex_Accent = 770] = "U_Combining_Circumflex_Accent", e[e.U_Combining_Tilde = 771] = "U_Combining_Tilde", e[e.U_Combining_Macron = 772] = "U_Combining_Macron", e[e.U_Combining_Overline = 773] = "U_Combining_Overline", e[e.U_Combining_Breve = 774] = "U_Combining_Breve", e[e.U_Combining_Dot_Above = 775] = "U_Combining_Dot_Above", e[e.U_Combining_Diaeresis = 776] = "U_Combining_Diaeresis", e[e.U_Combining_Hook_Above = 777] = "U_Combining_Hook_Above", e[e.U_Combining_Ring_Above = 778] = "U_Combining_Ring_Above", e[e.U_Combining_Double_Acute_Accent = 779] = "U_Combining_Double_Acute_Accent", e[e.U_Combining_Caron = 780] = "U_Combining_Caron", e[e.U_Combining_Vertical_Line_Above = 781] = "U_Combining_Vertical_Line_Above", e[e.U_Combining_Double_Vertical_Line_Above = 782] = "U_Combining_Double_Vertical_Line_Above", e[e.U_Combining_Double_Grave_Accent = 783] = "U_Combining_Double_Grave_Accent", e[e.U_Combining_Candrabindu = 784] = "U_Combining_Candrabindu", e[e.U_Combining_Inverted_Breve = 785] = "U_Combining_Inverted_Breve", e[e.U_Combining_Turned_Comma_Above = 786] = "U_Combining_Turned_Comma_Above", e[e.U_Combining_Comma_Above = 787] = "U_Combining_Comma_Above", e[e.U_Combining_Reversed_Comma_Above = 788] = "U_Combining_Reversed_Comma_Above", e[e.U_Combining_Comma_Above_Right = 789] = "U_Combining_Comma_Above_Right", e[e.U_Combining_Grave_Accent_Below = 790] = "U_Combining_Grave_Accent_Below", e[e.U_Combining_Acute_Accent_Below = 791] = "U_Combining_Acute_Accent_Below", e[e.U_Combining_Left_Tack_Below = 792] = "U_Combining_Left_Tack_Below", e[e.U_Combining_Right_Tack_Below = 793] = "U_Combining_Right_Tack_Below", e[e.U_Combining_Left_Angle_Above = 794] = "U_Combining_Left_Angle_Above", e[e.U_Combining_Horn = 795] = "U_Combining_Horn", e[e.U_Combining_Left_Half_Ring_Below = 796] = "U_Combining_Left_Half_Ring_Below", e[e.U_Combining_Up_Tack_Below = 797] = "U_Combining_Up_Tack_Below", e[e.U_Combining_Down_Tack_Below = 798] = "U_Combining_Down_Tack_Below", e[e.U_Combining_Plus_Sign_Below = 799] = "U_Combining_Plus_Sign_Below", e[e.U_Combining_Minus_Sign_Below = 800] = "U_Combining_Minus_Sign_Below", e[e.U_Combining_Palatalized_Hook_Below = 801] = "U_Combining_Palatalized_Hook_Below", e[e.U_Combining_Retroflex_Hook_Below = 802] = "U_Combining_Retroflex_Hook_Below", e[e.U_Combining_Dot_Below = 803] = "U_Combining_Dot_Below", e[e.U_Combining_Diaeresis_Below = 804] = "U_Combining_Diaeresis_Below", e[e.U_Combining_Ring_Below = 805] = "U_Combining_Ring_Below", e[e.U_Combining_Comma_Below = 806] = "U_Combining_Comma_Below", e[e.U_Combining_Cedilla = 807] = "U_Combining_Cedilla", e[e.U_Combining_Ogonek = 808] = "U_Combining_Ogonek", e[e.U_Combining_Vertical_Line_Below = 809] = "U_Combining_Vertical_Line_Below", e[e.U_Combining_Bridge_Below = 810] = "U_Combining_Bridge_Below", e[e.U_Combining_Inverted_Double_Arch_Below = 811] = "U_Combining_Inverted_Double_Arch_Below", e[e.U_Combining_Caron_Below = 812] = "U_Combining_Caron_Below", e[e.U_Combining_Circumflex_Accent_Below = 813] = "U_Combining_Circumflex_Accent_Below", e[e.U_Combining_Breve_Below = 814] = "U_Combining_Breve_Below", e[e.U_Combining_Inverted_Breve_Below = 815] = "U_Combining_Inverted_Breve_Below", e[e.U_Combining_Tilde_Below = 816] = "U_Combining_Tilde_Below", e[e.U_Combining_Macron_Below = 817] = "U_Combining_Macron_Below", e[e.U_Combining_Low_Line = 818] = "U_Combining_Low_Line", e[e.U_Combining_Double_Low_Line = 819] = "U_Combining_Double_Low_Line", e[e.U_Combining_Tilde_Overlay = 820] = "U_Combining_Tilde_Overlay", e[e.U_Combining_Short_Stroke_Overlay = 821] = "U_Combining_Short_Stroke_Overlay", e[e.U_Combining_Long_Stroke_Overlay = 822] = "U_Combining_Long_Stroke_Overlay", e[e.U_Combining_Short_Solidus_Overlay = 823] = "U_Combining_Short_Solidus_Overlay", e[e.U_Combining_Long_Solidus_Overlay = 824] = "U_Combining_Long_Solidus_Overlay", e[e.U_Combining_Right_Half_Ring_Below = 825] = "U_Combining_Right_Half_Ring_Below", e[e.U_Combining_Inverted_Bridge_Below = 826] = "U_Combining_Inverted_Bridge_Below", e[e.U_Combining_Square_Below = 827] = "U_Combining_Square_Below", e[e.U_Combining_Seagull_Below = 828] = "U_Combining_Seagull_Below", e[e.U_Combining_X_Above = 829] = "U_Combining_X_Above", e[e.U_Combining_Vertical_Tilde = 830] = "U_Combining_Vertical_Tilde", e[e.U_Combining_Double_Overline = 831] = "U_Combining_Double_Overline", e[e.U_Combining_Grave_Tone_Mark = 832] = "U_Combining_Grave_Tone_Mark", e[e.U_Combining_Acute_Tone_Mark = 833] = "U_Combining_Acute_Tone_Mark", e[e.U_Combining_Greek_Perispomeni = 834] = "U_Combining_Greek_Perispomeni", e[e.U_Combining_Greek_Koronis = 835] = "U_Combining_Greek_Koronis", e[e.U_Combining_Greek_Dialytika_Tonos = 836] = "U_Combining_Greek_Dialytika_Tonos", e[e.U_Combining_Greek_Ypogegrammeni = 837] = "U_Combining_Greek_Ypogegrammeni", e[e.U_Combining_Bridge_Above = 838] = "U_Combining_Bridge_Above", e[e.U_Combining_Equals_Sign_Below = 839] = "U_Combining_Equals_Sign_Below", e[e.U_Combining_Double_Vertical_Line_Below = 840] = "U_Combining_Double_Vertical_Line_Below", e[e.U_Combining_Left_Angle_Below = 841] = "U_Combining_Left_Angle_Below", e[e.U_Combining_Not_Tilde_Above = 842] = "U_Combining_Not_Tilde_Above", e[e.U_Combining_Homothetic_Above = 843] = "U_Combining_Homothetic_Above", e[e.U_Combining_Almost_Equal_To_Above = 844] = "U_Combining_Almost_Equal_To_Above", e[e.U_Combining_Left_Right_Arrow_Below = 845] = "U_Combining_Left_Right_Arrow_Below", e[e.U_Combining_Upwards_Arrow_Below = 846] = "U_Combining_Upwards_Arrow_Below", e[e.U_Combining_Grapheme_Joiner = 847] = "U_Combining_Grapheme_Joiner", e[e.U_Combining_Right_Arrowhead_Above = 848] = "U_Combining_Right_Arrowhead_Above", e[e.U_Combining_Left_Half_Ring_Above = 849] = "U_Combining_Left_Half_Ring_Above", e[e.U_Combining_Fermata = 850] = "U_Combining_Fermata", e[e.U_Combining_X_Below = 851] = "U_Combining_X_Below", e[e.U_Combining_Left_Arrowhead_Below = 852] = "U_Combining_Left_Arrowhead_Below", e[e.U_Combining_Right_Arrowhead_Below = 853] = "U_Combining_Right_Arrowhead_Below", e[e.U_Combining_Right_Arrowhead_And_Up_Arrowhead_Below = 854] = "U_Combining_Right_Arrowhead_And_Up_Arrowhead_Below", e[e.U_Combining_Right_Half_Ring_Above = 855] = "U_Combining_Right_Half_Ring_Above", e[e.U_Combining_Dot_Above_Right = 856] = "U_Combining_Dot_Above_Right", e[e.U_Combining_Asterisk_Below = 857] = "U_Combining_Asterisk_Below", e[e.U_Combining_Double_Ring_Below = 858] = "U_Combining_Double_Ring_Below", e[e.U_Combining_Zigzag_Above = 859] = "U_Combining_Zigzag_Above", e[e.U_Combining_Double_Breve_Below = 860] = "U_Combining_Double_Breve_Below", e[e.U_Combining_Double_Breve = 861] = "U_Combining_Double_Breve", e[e.U_Combining_Double_Macron = 862] = "U_Combining_Double_Macron", e[e.U_Combining_Double_Macron_Below = 863] = "U_Combining_Double_Macron_Below", e[e.U_Combining_Double_Tilde = 864] = "U_Combining_Double_Tilde", e[e.U_Combining_Double_Inverted_Breve = 865] = "U_Combining_Double_Inverted_Breve", e[e.U_Combining_Double_Rightwards_Arrow_Below = 866] = "U_Combining_Double_Rightwards_Arrow_Below", e[e.U_Combining_Latin_Small_Letter_A = 867] = "U_Combining_Latin_Small_Letter_A", e[e.U_Combining_Latin_Small_Letter_E = 868] = "U_Combining_Latin_Small_Letter_E", e[e.U_Combining_Latin_Small_Letter_I = 869] = "U_Combining_Latin_Small_Letter_I", e[e.U_Combining_Latin_Small_Letter_O = 870] = "U_Combining_Latin_Small_Letter_O", e[e.U_Combining_Latin_Small_Letter_U = 871] = "U_Combining_Latin_Small_Letter_U", e[e.U_Combining_Latin_Small_Letter_C = 872] = "U_Combining_Latin_Small_Letter_C", e[e.U_Combining_Latin_Small_Letter_D = 873] = "U_Combining_Latin_Small_Letter_D", e[e.U_Combining_Latin_Small_Letter_H = 874] = "U_Combining_Latin_Small_Letter_H", e[e.U_Combining_Latin_Small_Letter_M = 875] = "U_Combining_Latin_Small_Letter_M", e[e.U_Combining_Latin_Small_Letter_R = 876] = "U_Combining_Latin_Small_Letter_R", e[e.U_Combining_Latin_Small_Letter_T = 877] = "U_Combining_Latin_Small_Letter_T", e[e.U_Combining_Latin_Small_Letter_V = 878] = "U_Combining_Latin_Small_Letter_V", e[e.U_Combining_Latin_Small_Letter_X = 879] = "U_Combining_Latin_Small_Letter_X", e[e.LINE_SEPARATOR = 8232] = "LINE_SEPARATOR", e[e.PARAGRAPH_SEPARATOR = 8233] = "PARAGRAPH_SEPARATOR", e[e.NEXT_LINE = 133] = "NEXT_LINE", e[e.U_CIRCUMFLEX = 94] = "U_CIRCUMFLEX", e[e.U_GRAVE_ACCENT = 96] = "U_GRAVE_ACCENT", e[e.U_DIAERESIS = 168] = "U_DIAERESIS", e[e.U_MACRON = 175] = "U_MACRON", e[e.U_ACUTE_ACCENT = 180] = "U_ACUTE_ACCENT", e[e.U_CEDILLA = 184] = "U_CEDILLA", e[e.U_MODIFIER_LETTER_LEFT_ARROWHEAD = 706] = "U_MODIFIER_LETTER_LEFT_ARROWHEAD", e[e.U_MODIFIER_LETTER_RIGHT_ARROWHEAD = 707] = "U_MODIFIER_LETTER_RIGHT_ARROWHEAD", e[e.U_MODIFIER_LETTER_UP_ARROWHEAD = 708] = "U_MODIFIER_LETTER_UP_ARROWHEAD", e[e.U_MODIFIER_LETTER_DOWN_ARROWHEAD = 709] = "U_MODIFIER_LETTER_DOWN_ARROWHEAD", e[e.U_MODIFIER_LETTER_CENTRED_RIGHT_HALF_RING = 722] = "U_MODIFIER_LETTER_CENTRED_RIGHT_HALF_RING", e[e.U_MODIFIER_LETTER_CENTRED_LEFT_HALF_RING = 723] = "U_MODIFIER_LETTER_CENTRED_LEFT_HALF_RING", e[e.U_MODIFIER_LETTER_UP_TACK = 724] = "U_MODIFIER_LETTER_UP_TACK", e[e.U_MODIFIER_LETTER_DOWN_TACK = 725] = "U_MODIFIER_LETTER_DOWN_TACK", e[e.U_MODIFIER_LETTER_PLUS_SIGN = 726] = "U_MODIFIER_LETTER_PLUS_SIGN", e[e.U_MODIFIER_LETTER_MINUS_SIGN = 727] = "U_MODIFIER_LETTER_MINUS_SIGN", e[e.U_BREVE = 728] = "U_BREVE", e[e.U_DOT_ABOVE = 729] = "U_DOT_ABOVE", e[e.U_RING_ABOVE = 730] = "U_RING_ABOVE", e[e.U_OGONEK = 731] = "U_OGONEK", e[e.U_SMALL_TILDE = 732] = "U_SMALL_TILDE", e[e.U_DOUBLE_ACUTE_ACCENT = 733] = "U_DOUBLE_ACUTE_ACCENT", e[e.U_MODIFIER_LETTER_RHOTIC_HOOK = 734] = "U_MODIFIER_LETTER_RHOTIC_HOOK", e[e.U_MODIFIER_LETTER_CROSS_ACCENT = 735] = "U_MODIFIER_LETTER_CROSS_ACCENT", e[e.U_MODIFIER_LETTER_EXTRA_HIGH_TONE_BAR = 741] = "U_MODIFIER_LETTER_EXTRA_HIGH_TONE_BAR", e[e.U_MODIFIER_LETTER_HIGH_TONE_BAR = 742] = "U_MODIFIER_LETTER_HIGH_TONE_BAR", e[e.U_MODIFIER_LETTER_MID_TONE_BAR = 743] = "U_MODIFIER_LETTER_MID_TONE_BAR", e[e.U_MODIFIER_LETTER_LOW_TONE_BAR = 744] = "U_MODIFIER_LETTER_LOW_TONE_BAR", e[e.U_MODIFIER_LETTER_EXTRA_LOW_TONE_BAR = 745] = "U_MODIFIER_LETTER_EXTRA_LOW_TONE_BAR", e[e.U_MODIFIER_LETTER_YIN_DEPARTING_TONE_MARK = 746] = "U_MODIFIER_LETTER_YIN_DEPARTING_TONE_MARK", e[e.U_MODIFIER_LETTER_YANG_DEPARTING_TONE_MARK = 747] = "U_MODIFIER_LETTER_YANG_DEPARTING_TONE_MARK", e[e.U_MODIFIER_LETTER_UNASPIRATED = 749] = "U_MODIFIER_LETTER_UNASPIRATED", e[e.U_MODIFIER_LETTER_LOW_DOWN_ARROWHEAD = 751] = "U_MODIFIER_LETTER_LOW_DOWN_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_UP_ARROWHEAD = 752] = "U_MODIFIER_LETTER_LOW_UP_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_LEFT_ARROWHEAD = 753] = "U_MODIFIER_LETTER_LOW_LEFT_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_RIGHT_ARROWHEAD = 754] = "U_MODIFIER_LETTER_LOW_RIGHT_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_RING = 755] = "U_MODIFIER_LETTER_LOW_RING", e[e.U_MODIFIER_LETTER_MIDDLE_GRAVE_ACCENT = 756] = "U_MODIFIER_LETTER_MIDDLE_GRAVE_ACCENT", e[e.U_MODIFIER_LETTER_MIDDLE_DOUBLE_GRAVE_ACCENT = 757] = "U_MODIFIER_LETTER_MIDDLE_DOUBLE_GRAVE_ACCENT", e[e.U_MODIFIER_LETTER_MIDDLE_DOUBLE_ACUTE_ACCENT = 758] = "U_MODIFIER_LETTER_MIDDLE_DOUBLE_ACUTE_ACCENT", e[e.U_MODIFIER_LETTER_LOW_TILDE = 759] = "U_MODIFIER_LETTER_LOW_TILDE", e[e.U_MODIFIER_LETTER_RAISED_COLON = 760] = "U_MODIFIER_LETTER_RAISED_COLON", e[e.U_MODIFIER_LETTER_BEGIN_HIGH_TONE = 761] = "U_MODIFIER_LETTER_BEGIN_HIGH_TONE", e[e.U_MODIFIER_LETTER_END_HIGH_TONE = 762] = "U_MODIFIER_LETTER_END_HIGH_TONE", e[e.U_MODIFIER_LETTER_BEGIN_LOW_TONE = 763] = "U_MODIFIER_LETTER_BEGIN_LOW_TONE", e[e.U_MODIFIER_LETTER_END_LOW_TONE = 764] = "U_MODIFIER_LETTER_END_LOW_TONE", e[e.U_MODIFIER_LETTER_SHELF = 765] = "U_MODIFIER_LETTER_SHELF", e[e.U_MODIFIER_LETTER_OPEN_SHELF = 766] = "U_MODIFIER_LETTER_OPEN_SHELF", e[e.U_MODIFIER_LETTER_LOW_LEFT_ARROW = 767] = "U_MODIFIER_LETTER_LOW_LEFT_ARROW", e[e.U_GREEK_LOWER_NUMERAL_SIGN = 885] = "U_GREEK_LOWER_NUMERAL_SIGN", e[e.U_GREEK_TONOS = 900] = "U_GREEK_TONOS", e[e.U_GREEK_DIALYTIKA_TONOS = 901] = "U_GREEK_DIALYTIKA_TONOS", e[e.U_GREEK_KORONIS = 8125] = "U_GREEK_KORONIS", e[e.U_GREEK_PSILI = 8127] = "U_GREEK_PSILI", e[e.U_GREEK_PERISPOMENI = 8128] = "U_GREEK_PERISPOMENI", e[e.U_GREEK_DIALYTIKA_AND_PERISPOMENI = 8129] = "U_GREEK_DIALYTIKA_AND_PERISPOMENI", e[e.U_GREEK_PSILI_AND_VARIA = 8141] = "U_GREEK_PSILI_AND_VARIA", e[e.U_GREEK_PSILI_AND_OXIA = 8142] = "U_GREEK_PSILI_AND_OXIA", e[e.U_GREEK_PSILI_AND_PERISPOMENI = 8143] = "U_GREEK_PSILI_AND_PERISPOMENI", e[e.U_GREEK_DASIA_AND_VARIA = 8157] = "U_GREEK_DASIA_AND_VARIA", e[e.U_GREEK_DASIA_AND_OXIA = 8158] = "U_GREEK_DASIA_AND_OXIA", e[e.U_GREEK_DASIA_AND_PERISPOMENI = 8159] = "U_GREEK_DASIA_AND_PERISPOMENI", e[e.U_GREEK_DIALYTIKA_AND_VARIA = 8173] = "U_GREEK_DIALYTIKA_AND_VARIA", e[e.U_GREEK_DIALYTIKA_AND_OXIA = 8174] = "U_GREEK_DIALYTIKA_AND_OXIA", e[e.U_GREEK_VARIA = 8175] = "U_GREEK_VARIA", e[e.U_GREEK_OXIA = 8189] = "U_GREEK_OXIA", e[e.U_GREEK_DASIA = 8190] = "U_GREEK_DASIA", e[e.U_IDEOGRAPHIC_FULL_STOP = 12290] = "U_IDEOGRAPHIC_FULL_STOP", e[e.U_LEFT_CORNER_BRACKET = 12300] = "U_LEFT_CORNER_BRACKET", e[e.U_RIGHT_CORNER_BRACKET = 12301] = "U_RIGHT_CORNER_BRACKET", e[e.U_LEFT_BLACK_LENTICULAR_BRACKET = 12304] = "U_LEFT_BLACK_LENTICULAR_BRACKET", e[e.U_RIGHT_BLACK_LENTICULAR_BRACKET = 12305] = "U_RIGHT_BLACK_LENTICULAR_BRACKET", e[e.U_OVERLINE = 8254] = "U_OVERLINE", e[e.UTF8_BOM = 65279] = "UTF8_BOM", e[e.U_FULLWIDTH_SEMICOLON = 65307] = "U_FULLWIDTH_SEMICOLON", e[e.U_FULLWIDTH_COMMA = 65292] = "U_FULLWIDTH_COMMA", e))(CharCode || {}),
  Position = class H {
    constructor(t, n) {
      this.lineNumber = t, this.column = n;
    }
    with(t = this.lineNumber, n = this.column) {
      return t === this.lineNumber && n === this.column ? this : new H(t, n);
    }
    delta(t = 0, n = 0) {
      return this.with(Math.max(1, this.lineNumber + t), Math.max(1, this.column + n));
    }
    equals(t) {
      return H.equals(this, t);
    }
    static equals(t, n) {
      return !t && !n ? !0 : !!t && !!n && t.lineNumber === n.lineNumber && t.column === n.column;
    }
    isBefore(t) {
      return H.isBefore(this, t);
    }
    static isBefore(t, n) {
      return t.lineNumber < n.lineNumber ? !0 : n.lineNumber < t.lineNumber ? !1 : t.column < n.column;
    }
    isBeforeOrEqual(t) {
      return H.isBeforeOrEqual(this, t);
    }
    static isBeforeOrEqual(t, n) {
      return t.lineNumber < n.lineNumber ? !0 : n.lineNumber < t.lineNumber ? !1 : t.column <= n.column;
    }
    static compare(t, n) {
      const i = t.lineNumber | 0,
        r = n.lineNumber | 0;
      if (i === r) {
        const s = t.column | 0,
          o = n.column | 0;
        return s - o;
      }
      return i - r;
    }
    clone() {
      return new H(this.lineNumber, this.column);
    }
    toString() {
      return "(" + this.lineNumber + "," + this.column + ")";
    }
    static lift(t) {
      return new H(t.lineNumber, t.column);
    }
    static isIPosition(t) {
      return t && typeof t.lineNumber == "number" && typeof t.column == "number";
    }
    toJSON() {
      return {
        lineNumber: this.lineNumber,
        column: this.column
      };
    }
  },
  Range = class M {
    constructor(t, n, i, r) {
      let s, o, l, a;
      t == null || typeof t == "number" || Number.isNaN(t) ? (s = t, o = n, l = i, a = r) : "startLineNumber" in t && "startColumn" in t ? (s = t.startLineNumber, o = t.startColumn, l = t.endLineNumber, a = t.endColumn) : (s = t.startLineNumber, o = 1, l = t.endLineNumberExclusive, a = 1), s > l || s === l && o > a ? (this.startLineNumber = l, this.startColumn = a, this.endLineNumber = s, this.endColumn = o) : (this.startLineNumber = s, this.startColumn = o, this.endLineNumber = l, this.endColumn = a);
    }
    asIRange() {
      return {
        startLineNumber: this.startLineNumber,
        startColumn: this.startColumn,
        endLineNumber: this.endLineNumber,
        endColumn: this.endColumn
      };
    }
    isEmpty() {
      return M.isEmpty(this);
    }
    static isEmpty(t) {
      return t.startLineNumber === t.endLineNumber && t.startColumn === t.endColumn;
    }
    containsPosition(t) {
      return M.containsPosition(this, t);
    }
    static containsPosition(t, n) {
      return !(n.lineNumber < t.startLineNumber || n.lineNumber > t.endLineNumber || n.lineNumber === t.startLineNumber && n.column < t.startColumn || n.lineNumber === t.endLineNumber && n.column > t.endColumn);
    }
    static strictContainsPosition(t, n) {
      return !(n.lineNumber < t.startLineNumber || n.lineNumber > t.endLineNumber || n.lineNumber === t.startLineNumber && n.column <= t.startColumn || n.lineNumber === t.endLineNumber && n.column >= t.endColumn);
    }
    containsRange(t) {
      return M.containsRange(this, t);
    }
    static containsRange(t, n) {
      return !(n.startLineNumber < t.startLineNumber || n.endLineNumber < t.startLineNumber || n.startLineNumber > t.endLineNumber || n.endLineNumber > t.endLineNumber || n.startLineNumber === t.startLineNumber && n.startColumn < t.startColumn || n.endLineNumber === t.endLineNumber && n.endColumn > t.endColumn);
    }
    strictContainsRange(t) {
      return M.strictContainsRange(this, t);
    }
    static strictContainsRange(t, n) {
      return !(n.startLineNumber < t.startLineNumber || n.endLineNumber < t.startLineNumber || n.startLineNumber > t.endLineNumber || n.endLineNumber > t.endLineNumber || n.startLineNumber === t.startLineNumber && n.startColumn <= t.startColumn || n.endLineNumber === t.endLineNumber && n.endColumn >= t.endColumn);
    }
    plusRange(t) {
      return M.plusRange(this, t);
    }
    static getRangeAbove(t, n) {
      const i = Math.max(t.startLineNumber - n, 1),
        r = t.startLineNumber;
      return new M(i, t.startColumn, r, t.startColumn);
    }
    static getRangeOnBelow(t, n, i) {
      const r = t.endLineNumber,
        s = Math.min(t.endLineNumber + n, i);
      return new M(r, t.endColumn, s, t.endColumn);
    }
    static getExtendedRange(t, n, i) {
      const r = Math.max(t.startLineNumber - n, 0),
        s = Math.min(t.endLineNumber + n, i);
      return new M(r, t.startColumn, s, t.endColumn);
    }
    static plusRange(t, n) {
      let i, r, s, o;
      return n.startLineNumber < t.startLineNumber ? (i = n.startLineNumber, r = n.startColumn) : n.startLineNumber === t.startLineNumber ? (i = n.startLineNumber, r = Math.min(n.startColumn, t.startColumn)) : (i = t.startLineNumber, r = t.startColumn), n.endLineNumber > t.endLineNumber ? (s = n.endLineNumber, o = n.endColumn) : n.endLineNumber === t.endLineNumber ? (s = n.endLineNumber, o = Math.max(n.endColumn, t.endColumn)) : (s = t.endLineNumber, o = t.endColumn), new M(i, r, s, o);
    }
    intersectRanges(t) {
      return M.intersectRanges(this, t);
    }
    static intersectRanges(t, n) {
      let i = t.startLineNumber,
        r = t.startColumn,
        s = t.endLineNumber,
        o = t.endColumn;
      const l = n.startLineNumber,
        a = n.startColumn,
        u = n.endLineNumber,
        f = n.endColumn;
      return i < l ? (i = l, r = a) : i === l && (r = Math.max(r, a)), s > u ? (s = u, o = f) : s === u && (o = Math.min(o, f)), i > s || i === s && r > o ? null : new M(i, r, s, o);
    }
    static inverseEditRange(t, n) {
      return {
        startLineNumber: t.startLineNumber,
        startColumn: t.startColumn,
        endLineNumber: t.startLineNumber + n.split(`
`).length - 1,
        endColumn: n.lastIndexOf(`
`) === -1 ? t.startColumn + n.length : n.length - n.lastIndexOf(`
`)
      };
    }
    whereIs(t) {
      return t.endLineNumber < this.startLineNumber || t.endLineNumber === this.startLineNumber && t.endColumn <= this.startColumn ? "before" : t.startLineNumber > this.endLineNumber || t.startLineNumber === this.endLineNumber && t.startColumn >= this.endColumn ? "after" : "overlapping";
    }
    static rangeAfterEdit(t, n) {
      const i = M.lift(t).whereIs(n.range);
      switch (i) {
        case "overlapping":
          throw new Error("Range is overlapping. The range after edit is ambiguous.");
        case "after":
          return t;
        case "before":
          {
            const r = n.text.split(`
`).length - 1 - (n.range.endLineNumber - n.range.startLineNumber);
            if (n.range.endLineNumber < t.startLineNumber) return {
              startLineNumber: t.startLineNumber + r,
              startColumn: t.startColumn,
              endLineNumber: t.endLineNumber + r,
              endColumn: t.endColumn
            };
            {
              const s = n.text.lastIndexOf(`
`) === -1 ? n.text.length : n.text.length - n.text.lastIndexOf(`
`) - 1,
                o = n.range.startLineNumber === n.range.endLineNumber ? n.range.endColumn - n.range.startColumn : n.range.endColumn - 1,
                l = s - o;
              return {
                startLineNumber: t.startLineNumber + r,
                startColumn: t.startColumn + l,
                endLineNumber: t.endLineNumber + r,
                endColumn: t.startLineNumber === t.endLineNumber ? t.endColumn + l : t.endColumn
              };
            }
          }
        default:
          {
            const r = i;
            return t;
          }
      }
    }
    equalsRange(t) {
      return M.equalsRange(this, t);
    }
    static equalsRange(t, n) {
      return !t && !n ? !0 : !!t && !!n && t.startLineNumber === n.startLineNumber && t.startColumn === n.startColumn && t.endLineNumber === n.endLineNumber && t.endColumn === n.endColumn;
    }
    getEndPosition() {
      return M.getEndPosition(this);
    }
    static getEndPosition(t) {
      return new Position(t.endLineNumber, t.endColumn);
    }
    getStartPosition() {
      return M.getStartPosition(this);
    }
    static getStartPosition(t) {
      return new Position(t.startLineNumber, t.startColumn);
    }
    toString() {
      return "[" + this.startLineNumber + "," + this.startColumn + " -> " + this.endLineNumber + "," + this.endColumn + "]";
    }
    setEndPosition(t, n) {
      return new M(this.startLineNumber, this.startColumn, t, n);
    }
    setStartPosition(t, n) {
      return new M(t, n, this.endLineNumber, this.endColumn);
    }
    collapseToStart() {
      return M.collapseToStart(this);
    }
    static collapseToStart(t) {
      return new M(t.startLineNumber, t.startColumn, t.startLineNumber, t.startColumn);
    }
    collapseToEnd() {
      return M.collapseToEnd(this);
    }
    static collapseToEnd(t) {
      return new M(t.endLineNumber, t.endColumn, t.endLineNumber, t.endColumn);
    }
    delta(t) {
      return new M(this.startLineNumber + t, this.startColumn, this.endLineNumber + t, this.endColumn);
    }
    isSingleLine() {
      return this.startLineNumber === this.endLineNumber;
    }
    static fromPositions(t, n = t) {
      return new M(t.lineNumber, t.column, n.lineNumber, n.column);
    }
    static lift(t) {
      return t ? new M(t.startLineNumber, t.startColumn, t.endLineNumber, t.endColumn) : null;
    }
    static isIRange(t) {
      return t && typeof t.startLineNumber == "number" && typeof t.startColumn == "number" && typeof t.endLineNumber == "number" && typeof t.endColumn == "number";
    }
    static areIntersectingOrTouching(t, n) {
      return !(t.endLineNumber < n.startLineNumber || t.endLineNumber === n.startLineNumber && t.endColumn < n.startColumn || n.endLineNumber < t.startLineNumber || n.endLineNumber === t.startLineNumber && n.endColumn < t.startColumn);
    }
    static areIntersecting(t, n) {
      return !(t.endLineNumber < n.startLineNumber || t.endLineNumber === n.startLineNumber && t.endColumn <= n.startColumn || n.endLineNumber < t.startLineNumber || n.endLineNumber === t.startLineNumber && n.endColumn <= t.startColumn);
    }
    static areOnlyIntersecting(t, n) {
      return !(t.endLineNumber < n.startLineNumber - 1 || t.endLineNumber === n.startLineNumber && t.endColumn < n.startColumn - 1 || n.endLineNumber < t.startLineNumber - 1 || n.endLineNumber === t.startLineNumber && n.endColumn < t.startColumn - 1);
    }
    static compareRangesUsingStarts(t, n) {
      if (t && n) {
        const s = t.startLineNumber | 0,
          o = n.startLineNumber | 0;
        if (s === o) {
          const l = t.startColumn | 0,
            a = n.startColumn | 0;
          if (l === a) {
            const u = t.endLineNumber | 0,
              f = n.endLineNumber | 0;
            if (u === f) {
              const c = t.endColumn | 0,
                h = n.endColumn | 0;
              return c - h;
            }
            return u - f;
          }
          return l - a;
        }
        return s - o;
      }
      return (t ? 1 : 0) - (n ? 1 : 0);
    }
    static compareRangesUsingEnds(t, n) {
      return t.endLineNumber === n.endLineNumber ? t.endColumn === n.endColumn ? t.startLineNumber === n.startLineNumber ? t.startColumn - n.startColumn : t.startLineNumber - n.startLineNumber : t.endColumn - n.endColumn : t.endLineNumber - n.endLineNumber;
    }
    static spansMultipleLines(t) {
      return t.endLineNumber > t.startLineNumber;
    }
    toJSON() {
      return this;
    }
  };
function filter(e, t) {
  const n = Object.create(null);
  for (const [i, r] of Object.entries(e)) t(i, r) && (n[i] = r);
  return n;
}
var _hex = [];
for (let e = 0; e < 256; e++) _hex.push(e.toString(16).padStart(2, "0"));
var generateUuid = (function () {
    if (typeof crypto.randomUUID == "function") return crypto.randomUUID.bind(crypto);
    const e = new Uint8Array(16);
    return function () {
      crypto.getRandomValues(e), e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
      let n = 0,
        i = "";
      return i += _hex[e[n++]], i += _hex[e[n++]], i += _hex[e[n++]], i += _hex[e[n++]], i += "-", i += _hex[e[n++]], i += _hex[e[n++]], i += "-", i += _hex[e[n++]], i += _hex[e[n++]], i += "-", i += _hex[e[n++]], i += _hex[e[n++]], i += "-", i += _hex[e[n++]], i += _hex[e[n++]], i += _hex[e[n++]], i += _hex[e[n++]], i += _hex[e[n++]], i += _hex[e[n++]], i;
    };
  })(),
  FindMatch = class {
    constructor(e, t) {
      this._findMatchBrand = void 0, this.range = e, this.matches = t;
    }
  },
  SearchData = class {
    constructor(e, t, n) {
      this.regex = e, this.wordSeparators = t, this.simpleSearch = n;
    }
  },
  ApplyEditsResult = class {
    constructor(e, t, n) {
      this.reverseEdits = e, this.changes = t, this.trimAutoWhitespaceLineNumbers = n;
    }
  },
  TreeNode = class {
    constructor(e, t) {
      this.piece = e, this.color = t, this.size_left = 0, this.lf_left = 0, this.parent = this, this.left = this, this.right = this;
    }
    next() {
      if (this.right !== SENTINEL) return leftest(this.right);
      let e = this;
      for (; e.parent !== SENTINEL && e.parent.left !== e;) e = e.parent;
      return e.parent === SENTINEL ? SENTINEL : e.parent;
    }
    prev() {
      if (this.left !== SENTINEL) return righttest(this.left);
      let e = this;
      for (; e.parent !== SENTINEL && e.parent.right !== e;) e = e.parent;
      return e.parent === SENTINEL ? SENTINEL : e.parent;
    }
    detach() {
      this.parent = null, this.left = null, this.right = null;
    }
  },
  SENTINEL = new TreeNode(null, 0);
SENTINEL.parent = SENTINEL, SENTINEL.left = SENTINEL, SENTINEL.right = SENTINEL, SENTINEL.color = 0;
function leftest(e) {
  for (; e.left !== SENTINEL;) e = e.left;
  return e;
}
function righttest(e) {
  for (; e.right !== SENTINEL;) e = e.right;
  return e;
}
function calculateSize(e) {
  return e === SENTINEL ? 0 : e.size_left + e.piece.length + calculateSize(e.right);
}
function calculateLF(e) {
  return e === SENTINEL ? 0 : e.lf_left + e.piece.lineFeedCnt + calculateLF(e.right);
}
function resetSentinel() {
  SENTINEL.parent = SENTINEL;
}
function leftRotate2(e, t) {
  const n = t.right;
  n.size_left += t.size_left + (t.piece ? t.piece.length : 0), n.lf_left += t.lf_left + (t.piece ? t.piece.lineFeedCnt : 0), t.right = n.left, n.left !== SENTINEL && (n.left.parent = t), n.parent = t.parent, t.parent === SENTINEL ? e.root = n : t.parent.left === t ? t.parent.left = n : t.parent.right = n, n.left = t, t.parent = n;
}
function rightRotate(e, t) {
  const n = t.left;
  t.left = n.right, n.right !== SENTINEL && (n.right.parent = t), n.parent = t.parent, t.size_left -= n.size_left + (n.piece ? n.piece.length : 0), t.lf_left -= n.lf_left + (n.piece ? n.piece.lineFeedCnt : 0), t.parent === SENTINEL ? e.root = n : t === t.parent.right ? t.parent.right = n : t.parent.left = n, n.right = t, t.parent = n;
}
function rbDelete(e, t) {
  let n, i;
  if (t.left === SENTINEL ? (i = t, n = i.right) : t.right === SENTINEL ? (i = t, n = i.left) : (i = leftest(t.right), n = i.right), i === e.root) {
    e.root = n, n.color = 0, t.detach(), resetSentinel(), e.root.parent = SENTINEL;
    return;
  }
  const r = i.color === 1;
  if (i === i.parent.left ? i.parent.left = n : i.parent.right = n, i === t ? (n.parent = i.parent, recomputeTreeMetadata(e, n)) : (i.parent === t ? n.parent = i : n.parent = i.parent, recomputeTreeMetadata(e, n), i.left = t.left, i.right = t.right, i.parent = t.parent, i.color = t.color, t === e.root ? e.root = i : t === t.parent.left ? t.parent.left = i : t.parent.right = i, i.left !== SENTINEL && (i.left.parent = i), i.right !== SENTINEL && (i.right.parent = i), i.size_left = t.size_left, i.lf_left = t.lf_left, recomputeTreeMetadata(e, i)), t.detach(), n.parent.left === n) {
    const o = calculateSize(n),
      l = calculateLF(n);
    if (o !== n.parent.size_left || l !== n.parent.lf_left) {
      const a = o - n.parent.size_left,
        u = l - n.parent.lf_left;
      n.parent.size_left = o, n.parent.lf_left = l, updateTreeMetadata(e, n.parent, a, u);
    }
  }
  if (recomputeTreeMetadata(e, n.parent), r) {
    resetSentinel();
    return;
  }
  let s;
  for (; n !== e.root && n.color === 0;) n === n.parent.left ? (s = n.parent.right, s.color === 1 && (s.color = 0, n.parent.color = 1, leftRotate2(e, n.parent), s = n.parent.right), s.left.color === 0 && s.right.color === 0 ? (s.color = 1, n = n.parent) : (s.right.color === 0 && (s.left.color = 0, s.color = 1, rightRotate(e, s), s = n.parent.right), s.color = n.parent.color, n.parent.color = 0, s.right.color = 0, leftRotate2(e, n.parent), n = e.root)) : (s = n.parent.left, s.color === 1 && (s.color = 0, n.parent.color = 1, rightRotate(e, n.parent), s = n.parent.left), s.left.color === 0 && s.right.color === 0 ? (s.color = 1, n = n.parent) : (s.left.color === 0 && (s.right.color = 0, s.color = 1, leftRotate2(e, s), s = n.parent.left), s.color = n.parent.color, n.parent.color = 0, s.left.color = 0, rightRotate(e, n.parent), n = e.root));
  n.color = 0, resetSentinel();
}
function fixInsert(e, t) {
  for (recomputeTreeMetadata(e, t); t !== e.root && t.parent.color === 1;) if (t.parent === t.parent.parent.left) {
    const n = t.parent.parent.right;
    n.color === 1 ? (t.parent.color = 0, n.color = 0, t.parent.parent.color = 1, t = t.parent.parent) : (t === t.parent.right && (t = t.parent, leftRotate2(e, t)), t.parent.color = 0, t.parent.parent.color = 1, rightRotate(e, t.parent.parent));
  } else {
    const n = t.parent.parent.left;
    n.color === 1 ? (t.parent.color = 0, n.color = 0, t.parent.parent.color = 1, t = t.parent.parent) : (t === t.parent.left && (t = t.parent, rightRotate(e, t)), t.parent.color = 0, t.parent.parent.color = 1, leftRotate2(e, t.parent.parent));
  }
  e.root.color = 0;
}
function updateTreeMetadata(e, t, n, i) {
  for (; t !== e.root && t !== SENTINEL;) t.parent.left === t && (t.parent.size_left += n, t.parent.lf_left += i), t = t.parent;
}
function recomputeTreeMetadata(e, t) {
  let n = 0,
    i = 0;
  if (t !== e.root) {
    for (; t !== e.root && t === t.parent.right;) t = t.parent;
    if (t !== e.root) for (t = t.parent, n = calculateSize(t.left) - t.size_left, i = calculateLF(t.left) - t.lf_left, t.size_left += n, t.lf_left += i; t !== e.root && (n !== 0 || i !== 0);) t.parent.left === t && (t.parent.size_left += n, t.parent.lf_left += i), t = t.parent;
  }
}
var minute = 60,
  hour = minute * 60,
  day = hour * 24,
  week = day * 7,
  month = day * 30,
  year = day * 365,
  safeIntl = {
    DateTimeFormat(e, t) {
      try {
        return new Intl.DateTimeFormat(e, t);
      } catch {
        return new Intl.DateTimeFormat(void 0, t);
      }
    },
    Collator(e, t) {
      try {
        return new Intl.Collator(e, t);
      } catch {
        return new Intl.Collator(void 0, t);
      }
    },
    Segmenter(e, t) {
      try {
        return new Intl.Segmenter(e, t);
      } catch {
        return new Intl.Segmenter(void 0, t);
      }
    },
    Locale(e, t) {
      try {
        return new Intl.Locale(e, t);
      } catch {
        return new Intl.Locale(LANGUAGE_DEFAULT, t);
      }
    }
  };
function toUint8(e) {
  return e < 0 ? 0 : e > 255 ? 255 : e | 0;
}
function toUint32(e) {
  return e < 0 ? 0 : e > 4294967295 ? 4294967295 : e | 0;
}