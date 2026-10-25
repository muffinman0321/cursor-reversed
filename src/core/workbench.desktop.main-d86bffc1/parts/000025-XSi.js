function XSi() {
  return Object.values(Oe);
}
var S$c,
  Oe,
  Si = W({
    "codicons.js"() {
      "use strict";

      I(), YSi(), y$c(), S$c = {
        dialogError: xt("dialog-error", "error"),
        dialogWarning: xt("dialog-warning", "warning"),
        dialogInfo: xt("dialog-info", "info"),
        dialogClose: xt("dialog-close", "close"),
        treeItemExpanded: xt("tree-item-expanded", "chevron-down"),
        treeFilterOnTypeOn: xt("tree-filter-on-type-on", "list-filter"),
        treeFilterOnTypeOff: xt("tree-filter-on-type-off", "list-selection"),
        treeFilterClear: xt("tree-filter-clear", "close"),
        treeItemLoading: xt("tree-item-loading", "loading"),
        menuSelection: xt("menu-selection", "check"),
        menuSubmenu: xt("menu-submenu", "chevron-right"),
        menuBarMore: xt("menubar-more", "more"),
        scrollbarButtonLeft: xt("scrollbar-button-left", "triangle-left"),
        scrollbarButtonRight: xt("scrollbar-button-right", "triangle-right"),
        scrollbarButtonUp: xt("scrollbar-button-up", "triangle-up"),
        scrollbarButtonDown: xt("scrollbar-button-down", "triangle-down"),
        toolBarMore: xt("toolbar-more", "more"),
        quickInputBack: xt("quick-input-back", "arrow-left"),
        dropDownButton: xt("drop-down-button", 60084),
        symbolCustomColor: xt("symbol-customcolor", 60252),
        exportIcon: xt("export", 60332),
        workspaceUnspecified: xt("workspace-unspecified", 60355),
        newLine: xt("newline", 60394),
        gitFetch: xt("git-fetch", 60445),
        lightbulbSparkleAutofix: xt("lightbulb-sparkle-autofix", 60447),
        debugBreakpointPending: xt("debug-breakpoint-pending", 60377),
        circles: xt("circles", 62352)
      }, Oe = {
        ...xrs,
        ...S$c
      };
    }
  });
function ese(e) {
  return {
    id: e
  };
}
var Ars,
  Ft,
  Ar = W({
    "themables.js"() {
      "use strict";

      I(), Si(), (e => {
        function t(n) {
          return n && typeof n == "object" && typeof n.id == "string";
        }
        e.isThemeColor = t;
      })(Ars || (Ars = {})), (e => {
        e.iconNameSegment = "[A-Za-z0-9]+", e.iconNameExpression = "[A-Za-z0-9-]+", e.iconModifierExpression = "~[A-Za-z]+", e.iconNameCharacter = "[A-Za-z0-9~-]";
        const t = new RegExp(`^(${e.iconNameExpression})(${e.iconModifierExpression})?$`);
        function n(p) {
          if (!p) return n(Oe.error);
          const g = t.exec(p.id);
          if (!g) return n(Oe.error);
          const [, f, v] = g,
            b = ["codicon", "codicon-" + f];
          return v && b.push("codicon-modifier-" + v.substring(1)), b;
        }
        e.asClassNameArray = n;
        function i(p) {
          if (!p) return i(Oe.error);
          const g = t.exec(p.id);
          if (!g) return i(Oe.error);
          const [, f, v] = g;
          let b = `codicon codicon-${f}`;
          return v && (b += ` codicon-modifier-${v.substring(1)}`), b;
        }
        e.asClassName = i;
        function r(p) {
          if (!p) return r(Oe.error);
          const g = t.exec(p.id);
          if (!g) return r(Oe.error);
          const [, f, v] = g;
          let b = `.codicon.codicon-${f}`;
          return v && (b += `.codicon-modifier-${v.substring(1)}`), b;
        }
        e.asCSSSelector = r;
        function s(p) {
          return p && typeof p == "object" && typeof p.id == "string" && (typeof p.color > "u" || Ars.isThemeColor(p.color));
        }
        e.isThemeIcon = s;
        const o = new RegExp(`^\\$\\((${e.iconNameExpression}(?:${e.iconModifierExpression})?)\\)$`);
        function a(p) {
          const g = o.exec(p);
          if (!g) return;
          const [, f] = g;
          return {
            id: f
          };
        }
        e.fromString = a;
        function c(p) {
          return {
            id: p
          };
        }
        e.fromId = c;
        function l(p, g) {
          let f = p.id;
          const v = f.lastIndexOf("~");
          return v !== -1 && (f = f.substring(0, v)), g && (f = `${f}~${g}`), {
            id: f
          };
        }
        e.modify = l;
        function u(p) {
          const g = p.id.lastIndexOf("~");
          if (g !== -1) return p.id.substring(g + 1);
        }
        e.getModifier = u;
        function h(p, g) {
          return p.id === g.id && p.color?.id === g.color?.id;
        }
        e.isEqual = h;
      })(Ft || (Ft = {}));
    }
  }),
  Wn,
  xi,
  wi = W({
    "commands.js"() {
      "use strict";

      I(), Ct(), Ag(), we(), l2(), Ir(), nt(), Wn = vn("commandService"), xi = new class {
        constructor() {
          this._commands = new Map(), this._onDidRegisterCommand = new be(), this.onDidRegisterCommand = this._onDidRegisterCommand.event;
        }
        registerCommand(e, t) {
          if (!e) throw new Error("invalid command");
          if (typeof e == "string") {
            if (!t) throw new Error("invalid command");
            return this.registerCommand({
              id: e,
              handler: t
            });
          }
          if (e.metadata && Array.isArray(e.metadata.args)) {
            const o = [];
            for (const c of e.metadata.args) o.push(c.constraint);
            const a = e.handler;
            e.handler = function (c, ...l) {
              return b6c(l, o), a(c, ...l);
            };
          }
          const {
            id: n
          } = e;
          let i = this._commands.get(n);
          i || (i = new hA(), this._commands.set(n, i));
          const r = i.unshift(e),
            s = en(() => {
              r(), this._commands.get(n)?.isEmpty() && this._commands.delete(n);
            });
          return this._onDidRegisterCommand.fire(n), $O(s);
        }
        registerCommandAlias(e, t) {
          return xi.registerCommand(e, (n, ...i) => n.get(Wn).executeCommand(t, ...i));
        }
        getCommand(e) {
          const t = this._commands.get(e);
          if (!(!t || t.isEmpty())) return ba.first(t);
        }
        getCommands() {
          const e = new Map();
          for (const t of this._commands.keys()) {
            const n = this.getCommand(t);
            n && e.set(t, n);
          }
          return e;
        }
      }(), xi.registerCommand("noop", () => {}), xi.registerCommandAlias("inlineChat.hideHint", "noop"), xi.registerCommandAlias("inlineChat.showHint", "noop");
    }
  }),
  Cn,
  jy = W({
    "charCode.js"() {
      "use strict";

      I(), Cn = (e => (e[e.Null = 0] = "Null", e[e.Backspace = 8] = "Backspace", e[e.Tab = 9] = "Tab", e[e.LineFeed = 10] = "LineFeed", e[e.CarriageReturn = 13] = "CarriageReturn", e[e.Space = 32] = "Space", e[e.ExclamationMark = 33] = "ExclamationMark", e[e.DoubleQuote = 34] = "DoubleQuote", e[e.Hash = 35] = "Hash", e[e.DollarSign = 36] = "DollarSign", e[e.PercentSign = 37] = "PercentSign", e[e.Ampersand = 38] = "Ampersand", e[e.SingleQuote = 39] = "SingleQuote", e[e.OpenParen = 40] = "OpenParen", e[e.CloseParen = 41] = "CloseParen", e[e.Asterisk = 42] = "Asterisk", e[e.Plus = 43] = "Plus", e[e.Comma = 44] = "Comma", e[e.Dash = 45] = "Dash", e[e.Period = 46] = "Period", e[e.Slash = 47] = "Slash", e[e.Digit0 = 48] = "Digit0", e[e.Digit1 = 49] = "Digit1", e[e.Digit2 = 50] = "Digit2", e[e.Digit3 = 51] = "Digit3", e[e.Digit4 = 52] = "Digit4", e[e.Digit5 = 53] = "Digit5", e[e.Digit6 = 54] = "Digit6", e[e.Digit7 = 55] = "Digit7", e[e.Digit8 = 56] = "Digit8", e[e.Digit9 = 57] = "Digit9", e[e.Colon = 58] = "Colon", e[e.Semicolon = 59] = "Semicolon", e[e.LessThan = 60] = "LessThan", e[e.Equals = 61] = "Equals", e[e.GreaterThan = 62] = "GreaterThan", e[e.QuestionMark = 63] = "QuestionMark", e[e.AtSign = 64] = "AtSign", e[e.A = 65] = "A", e[e.B = 66] = "B", e[e.C = 67] = "C", e[e.D = 68] = "D", e[e.E = 69] = "E", e[e.F = 70] = "F", e[e.G = 71] = "G", e[e.H = 72] = "H", e[e.I = 73] = "I", e[e.J = 74] = "J", e[e.K = 75] = "K", e[e.L = 76] = "L", e[e.M = 77] = "M", e[e.N = 78] = "N", e[e.O = 79] = "O", e[e.P = 80] = "P", e[e.Q = 81] = "Q", e[e.R = 82] = "R", e[e.S = 83] = "S", e[e.T = 84] = "T", e[e.U = 85] = "U", e[e.V = 86] = "V", e[e.W = 87] = "W", e[e.X = 88] = "X", e[e.Y = 89] = "Y", e[e.Z = 90] = "Z", e[e.OpenSquareBracket = 91] = "OpenSquareBracket", e[e.Backslash = 92] = "Backslash", e[e.CloseSquareBracket = 93] = "CloseSquareBracket", e[e.Caret = 94] = "Caret", e[e.Underline = 95] = "Underline", e[e.BackTick = 96] = "BackTick", e[e.a = 97] = "a", e[e.b = 98] = "b", e[e.c = 99] = "c", e[e.d = 100] = "d", e[e.e = 101] = "e", e[e.f = 102] = "f", e[e.g = 103] = "g", e[e.h = 104] = "h", e[e.i = 105] = "i", e[e.j = 106] = "j", e[e.k = 107] = "k", e[e.l = 108] = "l", e[e.m = 109] = "m", e[e.n = 110] = "n", e[e.o = 111] = "o", e[e.p = 112] = "p", e[e.q = 113] = "q", e[e.r = 114] = "r", e[e.s = 115] = "s", e[e.t = 116] = "t", e[e.u = 117] = "u", e[e.v = 118] = "v", e[e.w = 119] = "w", e[e.x = 120] = "x", e[e.y = 121] = "y", e[e.z = 122] = "z", e[e.OpenCurlyBrace = 123] = "OpenCurlyBrace", e[e.Pipe = 124] = "Pipe", e[e.CloseCurlyBrace = 125] = "CloseCurlyBrace", e[e.Tilde = 126] = "Tilde", e[e.NoBreakSpace = 160] = "NoBreakSpace", e[e.U_Combining_Grave_Accent = 768] = "U_Combining_Grave_Accent", e[e.U_Combining_Acute_Accent = 769] = "U_Combining_Acute_Accent", e[e.U_Combining_Circumflex_Accent = 770] = "U_Combining_Circumflex_Accent", e[e.U_Combining_Tilde = 771] = "U_Combining_Tilde", e[e.U_Combining_Macron = 772] = "U_Combining_Macron", e[e.U_Combining_Overline = 773] = "U_Combining_Overline", e[e.U_Combining_Breve = 774] = "U_Combining_Breve", e[e.U_Combining_Dot_Above = 775] = "U_Combining_Dot_Above", e[e.U_Combining_Diaeresis = 776] = "U_Combining_Diaeresis", e[e.U_Combining_Hook_Above = 777] = "U_Combining_Hook_Above", e[e.U_Combining_Ring_Above = 778] = "U_Combining_Ring_Above", e[e.U_Combining_Double_Acute_Accent = 779] = "U_Combining_Double_Acute_Accent", e[e.U_Combining_Caron = 780] = "U_Combining_Caron", e[e.U_Combining_Vertical_Line_Above = 781] = "U_Combining_Vertical_Line_Above", e[e.U_Combining_Double_Vertical_Line_Above = 782] = "U_Combining_Double_Vertical_Line_Above", e[e.U_Combining_Double_Grave_Accent = 783] = "U_Combining_Double_Grave_Accent", e[e.U_Combining_Candrabindu = 784] = "U_Combining_Candrabindu", e[e.U_Combining_Inverted_Breve = 785] = "U_Combining_Inverted_Breve", e[e.U_Combining_Turned_Comma_Above = 786] = "U_Combining_Turned_Comma_Above", e[e.U_Combining_Comma_Above = 787] = "U_Combining_Comma_Above", e[e.U_Combining_Reversed_Comma_Above = 788] = "U_Combining_Reversed_Comma_Above", e[e.U_Combining_Comma_Above_Right = 789] = "U_Combining_Comma_Above_Right", e[e.U_Combining_Grave_Accent_Below = 790] = "U_Combining_Grave_Accent_Below", e[e.U_Combining_Acute_Accent_Below = 791] = "U_Combining_Acute_Accent_Below", e[e.U_Combining_Left_Tack_Below = 792] = "U_Combining_Left_Tack_Below", e[e.U_Combining_Right_Tack_Below = 793] = "U_Combining_Right_Tack_Below", e[e.U_Combining_Left_Angle_Above = 794] = "U_Combining_Left_Angle_Above", e[e.U_Combining_Horn = 795] = "U_Combining_Horn", e[e.U_Combining_Left_Half_Ring_Below = 796] = "U_Combining_Left_Half_Ring_Below", e[e.U_Combining_Up_Tack_Below = 797] = "U_Combining_Up_Tack_Below", e[e.U_Combining_Down_Tack_Below = 798] = "U_Combining_Down_Tack_Below", e[e.U_Combining_Plus_Sign_Below = 799] = "U_Combining_Plus_Sign_Below", e[e.U_Combining_Minus_Sign_Below = 800] = "U_Combining_Minus_Sign_Below", e[e.U_Combining_Palatalized_Hook_Below = 801] = "U_Combining_Palatalized_Hook_Below", e[e.U_Combining_Retroflex_Hook_Below = 802] = "U_Combining_Retroflex_Hook_Below", e[e.U_Combining_Dot_Below = 803] = "U_Combining_Dot_Below", e[e.U_Combining_Diaeresis_Below = 804] = "U_Combining_Diaeresis_Below", e[e.U_Combining_Ring_Below = 805] = "U_Combining_Ring_Below", e[e.U_Combining_Comma_Below = 806] = "U_Combining_Comma_Below", e[e.U_Combining_Cedilla = 807] = "U_Combining_Cedilla", e[e.U_Combining_Ogonek = 808] = "U_Combining_Ogonek", e[e.U_Combining_Vertical_Line_Below = 809] = "U_Combining_Vertical_Line_Below", e[e.U_Combining_Bridge_Below = 810] = "U_Combining_Bridge_Below", e[e.U_Combining_Inverted_Double_Arch_Below = 811] = "U_Combining_Inverted_Double_Arch_Below", e[e.U_Combining_Caron_Below = 812] = "U_Combining_Caron_Below", e[e.U_Combining_Circumflex_Accent_Below = 813] = "U_Combining_Circumflex_Accent_Below", e[e.U_Combining_Breve_Below = 814] = "U_Combining_Breve_Below", e[e.U_Combining_Inverted_Breve_Below = 815] = "U_Combining_Inverted_Breve_Below", e[e.U_Combining_Tilde_Below = 816] = "U_Combining_Tilde_Below", e[e.U_Combining_Macron_Below = 817] = "U_Combining_Macron_Below", e[e.U_Combining_Low_Line = 818] = "U_Combining_Low_Line", e[e.U_Combining_Double_Low_Line = 819] = "U_Combining_Double_Low_Line", e[e.U_Combining_Tilde_Overlay = 820] = "U_Combining_Tilde_Overlay", e[e.U_Combining_Short_Stroke_Overlay = 821] = "U_Combining_Short_Stroke_Overlay", e[e.U_Combining_Long_Stroke_Overlay = 822] = "U_Combining_Long_Stroke_Overlay", e[e.U_Combining_Short_Solidus_Overlay = 823] = "U_Combining_Short_Solidus_Overlay", e[e.U_Combining_Long_Solidus_Overlay = 824] = "U_Combining_Long_Solidus_Overlay", e[e.U_Combining_Right_Half_Ring_Below = 825] = "U_Combining_Right_Half_Ring_Below", e[e.U_Combining_Inverted_Bridge_Below = 826] = "U_Combining_Inverted_Bridge_Below", e[e.U_Combining_Square_Below = 827] = "U_Combining_Square_Below", e[e.U_Combining_Seagull_Below = 828] = "U_Combining_Seagull_Below", e[e.U_Combining_X_Above = 829] = "U_Combining_X_Above", e[e.U_Combining_Vertical_Tilde = 830] = "U_Combining_Vertical_Tilde", e[e.U_Combining_Double_Overline = 831] = "U_Combining_Double_Overline", e[e.U_Combining_Grave_Tone_Mark = 832] = "U_Combining_Grave_Tone_Mark", e[e.U_Combining_Acute_Tone_Mark = 833] = "U_Combining_Acute_Tone_Mark", e[e.U_Combining_Greek_Perispomeni = 834] = "U_Combining_Greek_Perispomeni", e[e.U_Combining_Greek_Koronis = 835] = "U_Combining_Greek_Koronis", e[e.U_Combining_Greek_Dialytika_Tonos = 836] = "U_Combining_Greek_Dialytika_Tonos", e[e.U_Combining_Greek_Ypogegrammeni = 837] = "U_Combining_Greek_Ypogegrammeni", e[e.U_Combining_Bridge_Above = 838] = "U_Combining_Bridge_Above", e[e.U_Combining_Equals_Sign_Below = 839] = "U_Combining_Equals_Sign_Below", e[e.U_Combining_Double_Vertical_Line_Below = 840] = "U_Combining_Double_Vertical_Line_Below", e[e.U_Combining_Left_Angle_Below = 841] = "U_Combining_Left_Angle_Below", e[e.U_Combining_Not_Tilde_Above = 842] = "U_Combining_Not_Tilde_Above", e[e.U_Combining_Homothetic_Above = 843] = "U_Combining_Homothetic_Above", e[e.U_Combining_Almost_Equal_To_Above = 844] = "U_Combining_Almost_Equal_To_Above", e[e.U_Combining_Left_Right_Arrow_Below = 845] = "U_Combining_Left_Right_Arrow_Below", e[e.U_Combining_Upwards_Arrow_Below = 846] = "U_Combining_Upwards_Arrow_Below", e[e.U_Combining_Grapheme_Joiner = 847] = "U_Combining_Grapheme_Joiner", e[e.U_Combining_Right_Arrowhead_Above = 848] = "U_Combining_Right_Arrowhead_Above", e[e.U_Combining_Left_Half_Ring_Above = 849] = "U_Combining_Left_Half_Ring_Above", e[e.U_Combining_Fermata = 850] = "U_Combining_Fermata", e[e.U_Combining_X_Below = 851] = "U_Combining_X_Below", e[e.U_Combining_Left_Arrowhead_Below = 852] = "U_Combining_Left_Arrowhead_Below", e[e.U_Combining_Right_Arrowhead_Below = 853] = "U_Combining_Right_Arrowhead_Below", e[e.U_Combining_Right_Arrowhead_And_Up_Arrowhead_Below = 854] = "U_Combining_Right_Arrowhead_And_Up_Arrowhead_Below", e[e.U_Combining_Right_Half_Ring_Above = 855] = "U_Combining_Right_Half_Ring_Above", e[e.U_Combining_Dot_Above_Right = 856] = "U_Combining_Dot_Above_Right", e[e.U_Combining_Asterisk_Below = 857] = "U_Combining_Asterisk_Below", e[e.U_Combining_Double_Ring_Below = 858] = "U_Combining_Double_Ring_Below", e[e.U_Combining_Zigzag_Above = 859] = "U_Combining_Zigzag_Above", e[e.U_Combining_Double_Breve_Below = 860] = "U_Combining_Double_Breve_Below", e[e.U_Combining_Double_Breve = 861] = "U_Combining_Double_Breve", e[e.U_Combining_Double_Macron = 862] = "U_Combining_Double_Macron", e[e.U_Combining_Double_Macron_Below = 863] = "U_Combining_Double_Macron_Below", e[e.U_Combining_Double_Tilde = 864] = "U_Combining_Double_Tilde", e[e.U_Combining_Double_Inverted_Breve = 865] = "U_Combining_Double_Inverted_Breve", e[e.U_Combining_Double_Rightwards_Arrow_Below = 866] = "U_Combining_Double_Rightwards_Arrow_Below", e[e.U_Combining_Latin_Small_Letter_A = 867] = "U_Combining_Latin_Small_Letter_A", e[e.U_Combining_Latin_Small_Letter_E = 868] = "U_Combining_Latin_Small_Letter_E", e[e.U_Combining_Latin_Small_Letter_I = 869] = "U_Combining_Latin_Small_Letter_I", e[e.U_Combining_Latin_Small_Letter_O = 870] = "U_Combining_Latin_Small_Letter_O", e[e.U_Combining_Latin_Small_Letter_U = 871] = "U_Combining_Latin_Small_Letter_U", e[e.U_Combining_Latin_Small_Letter_C = 872] = "U_Combining_Latin_Small_Letter_C", e[e.U_Combining_Latin_Small_Letter_D = 873] = "U_Combining_Latin_Small_Letter_D", e[e.U_Combining_Latin_Small_Letter_H = 874] = "U_Combining_Latin_Small_Letter_H", e[e.U_Combining_Latin_Small_Letter_M = 875] = "U_Combining_Latin_Small_Letter_M", e[e.U_Combining_Latin_Small_Letter_R = 876] = "U_Combining_Latin_Small_Letter_R", e[e.U_Combining_Latin_Small_Letter_T = 877] = "U_Combining_Latin_Small_Letter_T", e[e.U_Combining_Latin_Small_Letter_V = 878] = "U_Combining_Latin_Small_Letter_V", e[e.U_Combining_Latin_Small_Letter_X = 879] = "U_Combining_Latin_Small_Letter_X", e[e.LINE_SEPARATOR = 8232] = "LINE_SEPARATOR", e[e.PARAGRAPH_SEPARATOR = 8233] = "PARAGRAPH_SEPARATOR", e[e.NEXT_LINE = 133] = "NEXT_LINE", e[e.U_CIRCUMFLEX = 94] = "U_CIRCUMFLEX", e[e.U_GRAVE_ACCENT = 96] = "U_GRAVE_ACCENT", e[e.U_DIAERESIS = 168] = "U_DIAERESIS", e[e.U_MACRON = 175] = "U_MACRON", e[e.U_ACUTE_ACCENT = 180] = "U_ACUTE_ACCENT", e[e.U_CEDILLA = 184] = "U_CEDILLA", e[e.U_MODIFIER_LETTER_LEFT_ARROWHEAD = 706] = "U_MODIFIER_LETTER_LEFT_ARROWHEAD", e[e.U_MODIFIER_LETTER_RIGHT_ARROWHEAD = 707] = "U_MODIFIER_LETTER_RIGHT_ARROWHEAD", e[e.U_MODIFIER_LETTER_UP_ARROWHEAD = 708] = "U_MODIFIER_LETTER_UP_ARROWHEAD", e[e.U_MODIFIER_LETTER_DOWN_ARROWHEAD = 709] = "U_MODIFIER_LETTER_DOWN_ARROWHEAD", e[e.U_MODIFIER_LETTER_CENTRED_RIGHT_HALF_RING = 722] = "U_MODIFIER_LETTER_CENTRED_RIGHT_HALF_RING", e[e.U_MODIFIER_LETTER_CENTRED_LEFT_HALF_RING = 723] = "U_MODIFIER_LETTER_CENTRED_LEFT_HALF_RING", e[e.U_MODIFIER_LETTER_UP_TACK = 724] = "U_MODIFIER_LETTER_UP_TACK", e[e.U_MODIFIER_LETTER_DOWN_TACK = 725] = "U_MODIFIER_LETTER_DOWN_TACK", e[e.U_MODIFIER_LETTER_PLUS_SIGN = 726] = "U_MODIFIER_LETTER_PLUS_SIGN", e[e.U_MODIFIER_LETTER_MINUS_SIGN = 727] = "U_MODIFIER_LETTER_MINUS_SIGN", e[e.U_BREVE = 728] = "U_BREVE", e[e.U_DOT_ABOVE = 729] = "U_DOT_ABOVE", e[e.U_RING_ABOVE = 730] = "U_RING_ABOVE", e[e.U_OGONEK = 731] = "U_OGONEK", e[e.U_SMALL_TILDE = 732] = "U_SMALL_TILDE", e[e.U_DOUBLE_ACUTE_ACCENT = 733] = "U_DOUBLE_ACUTE_ACCENT", e[e.U_MODIFIER_LETTER_RHOTIC_HOOK = 734] = "U_MODIFIER_LETTER_RHOTIC_HOOK", e[e.U_MODIFIER_LETTER_CROSS_ACCENT = 735] = "U_MODIFIER_LETTER_CROSS_ACCENT", e[e.U_MODIFIER_LETTER_EXTRA_HIGH_TONE_BAR = 741] = "U_MODIFIER_LETTER_EXTRA_HIGH_TONE_BAR", e[e.U_MODIFIER_LETTER_HIGH_TONE_BAR = 742] = "U_MODIFIER_LETTER_HIGH_TONE_BAR", e[e.U_MODIFIER_LETTER_MID_TONE_BAR = 743] = "U_MODIFIER_LETTER_MID_TONE_BAR", e[e.U_MODIFIER_LETTER_LOW_TONE_BAR = 744] = "U_MODIFIER_LETTER_LOW_TONE_BAR", e[e.U_MODIFIER_LETTER_EXTRA_LOW_TONE_BAR = 745] = "U_MODIFIER_LETTER_EXTRA_LOW_TONE_BAR", e[e.U_MODIFIER_LETTER_YIN_DEPARTING_TONE_MARK = 746] = "U_MODIFIER_LETTER_YIN_DEPARTING_TONE_MARK", e[e.U_MODIFIER_LETTER_YANG_DEPARTING_TONE_MARK = 747] = "U_MODIFIER_LETTER_YANG_DEPARTING_TONE_MARK", e[e.U_MODIFIER_LETTER_UNASPIRATED = 749] = "U_MODIFIER_LETTER_UNASPIRATED", e[e.U_MODIFIER_LETTER_LOW_DOWN_ARROWHEAD = 751] = "U_MODIFIER_LETTER_LOW_DOWN_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_UP_ARROWHEAD = 752] = "U_MODIFIER_LETTER_LOW_UP_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_LEFT_ARROWHEAD = 753] = "U_MODIFIER_LETTER_LOW_LEFT_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_RIGHT_ARROWHEAD = 754] = "U_MODIFIER_LETTER_LOW_RIGHT_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_RING = 755] = "U_MODIFIER_LETTER_LOW_RING", e[e.U_MODIFIER_LETTER_MIDDLE_GRAVE_ACCENT = 756] = "U_MODIFIER_LETTER_MIDDLE_GRAVE_ACCENT", e[e.U_MODIFIER_LETTER_MIDDLE_DOUBLE_GRAVE_ACCENT = 757] = "U_MODIFIER_LETTER_MIDDLE_DOUBLE_GRAVE_ACCENT", e[e.U_MODIFIER_LETTER_MIDDLE_DOUBLE_ACUTE_ACCENT = 758] = "U_MODIFIER_LETTER_MIDDLE_DOUBLE_ACUTE_ACCENT", e[e.U_MODIFIER_LETTER_LOW_TILDE = 759] = "U_MODIFIER_LETTER_LOW_TILDE", e[e.U_MODIFIER_LETTER_RAISED_COLON = 760] = "U_MODIFIER_LETTER_RAISED_COLON", e[e.U_MODIFIER_LETTER_BEGIN_HIGH_TONE = 761] = "U_MODIFIER_LETTER_BEGIN_HIGH_TONE", e[e.U_MODIFIER_LETTER_END_HIGH_TONE = 762] = "U_MODIFIER_LETTER_END_HIGH_TONE", e[e.U_MODIFIER_LETTER_BEGIN_LOW_TONE = 763] = "U_MODIFIER_LETTER_BEGIN_LOW_TONE", e[e.U_MODIFIER_LETTER_END_LOW_TONE = 764] = "U_MODIFIER_LETTER_END_LOW_TONE", e[e.U_MODIFIER_LETTER_SHELF = 765] = "U_MODIFIER_LETTER_SHELF", e[e.U_MODIFIER_LETTER_OPEN_SHELF = 766] = "U_MODIFIER_LETTER_OPEN_SHELF", e[e.U_MODIFIER_LETTER_LOW_LEFT_ARROW = 767] = "U_MODIFIER_LETTER_LOW_LEFT_ARROW", e[e.U_GREEK_LOWER_NUMERAL_SIGN = 885] = "U_GREEK_LOWER_NUMERAL_SIGN", e[e.U_GREEK_TONOS = 900] = "U_GREEK_TONOS", e[e.U_GREEK_DIALYTIKA_TONOS = 901] = "U_GREEK_DIALYTIKA_TONOS", e[e.U_GREEK_KORONIS = 8125] = "U_GREEK_KORONIS", e[e.U_GREEK_PSILI = 8127] = "U_GREEK_PSILI", e[e.U_GREEK_PERISPOMENI = 8128] = "U_GREEK_PERISPOMENI", e[e.U_GREEK_DIALYTIKA_AND_PERISPOMENI = 8129] = "U_GREEK_DIALYTIKA_AND_PERISPOMENI", e[e.U_GREEK_PSILI_AND_VARIA = 8141] = "U_GREEK_PSILI_AND_VARIA", e[e.U_GREEK_PSILI_AND_OXIA = 8142] = "U_GREEK_PSILI_AND_OXIA", e[e.U_GREEK_PSILI_AND_PERISPOMENI = 8143] = "U_GREEK_PSILI_AND_PERISPOMENI", e[e.U_GREEK_DASIA_AND_VARIA = 8157] = "U_GREEK_DASIA_AND_VARIA", e[e.U_GREEK_DASIA_AND_OXIA = 8158] = "U_GREEK_DASIA_AND_OXIA", e[e.U_GREEK_DASIA_AND_PERISPOMENI = 8159] = "U_GREEK_DASIA_AND_PERISPOMENI", e[e.U_GREEK_DIALYTIKA_AND_VARIA = 8173] = "U_GREEK_DIALYTIKA_AND_VARIA", e[e.U_GREEK_DIALYTIKA_AND_OXIA = 8174] = "U_GREEK_DIALYTIKA_AND_OXIA", e[e.U_GREEK_VARIA = 8175] = "U_GREEK_VARIA", e[e.U_GREEK_OXIA = 8189] = "U_GREEK_OXIA", e[e.U_GREEK_DASIA = 8190] = "U_GREEK_DASIA", e[e.U_IDEOGRAPHIC_FULL_STOP = 12290] = "U_IDEOGRAPHIC_FULL_STOP", e[e.U_LEFT_CORNER_BRACKET = 12300] = "U_LEFT_CORNER_BRACKET", e[e.U_RIGHT_CORNER_BRACKET = 12301] = "U_RIGHT_CORNER_BRACKET", e[e.U_LEFT_BLACK_LENTICULAR_BRACKET = 12304] = "U_LEFT_BLACK_LENTICULAR_BRACKET", e[e.U_RIGHT_BLACK_LENTICULAR_BRACKET = 12305] = "U_RIGHT_BLACK_LENTICULAR_BRACKET", e[e.U_OVERLINE = 8254] = "U_OVERLINE", e[e.UTF8_BOM = 65279] = "UTF8_BOM", e[e.U_FULLWIDTH_SEMICOLON = 65307] = "U_FULLWIDTH_SEMICOLON", e[e.U_FULLWIDTH_COMMA = 65292] = "U_FULLWIDTH_COMMA", e))(Cn || {});
    }
  });
function Rrs(...e) {
  switch (e.length) {
    case 1:
      return k(1839, null, e[0]);
    case 2:
      return k(1840, null, e[0], e[1]);
    case 3:
      return k(1841, null, e[0], e[1], e[2]);
    default:
      return;
  }
}
var k$c,
  w$c,
  ZSi,
  k3t,
  D7g = W({
    "scanner.js"() {
      "use strict";

      I(), jy(), ii(), ut(), k$c = k(1842, null), w$c = k(1843, null), ZSi = class D4a {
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
              throw Fes(`unhandled token type: ${JSON.stringify(t)}; have you forgotten to add a case?`);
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
            case Cn.OpenParen:
              this._addToken(0);
              break;
            case Cn.CloseParen:
              this._addToken(1);
              break;
            case Cn.ExclamationMark:
              if (this._match(Cn.Equals)) {
                const n = this._match(Cn.Equals);
                this._tokens.push({
                  type: 4,
                  offset: this._start,
                  isTripleEq: n
                });
              } else this._addToken(2);
              break;
            case Cn.SingleQuote:
              this._quotedString();
              break;
            case Cn.Slash:
              this._regex();
              break;
            case Cn.Equals:
              if (this._match(Cn.Equals)) {
                const n = this._match(Cn.Equals);
                this._tokens.push({
                  type: 3,
                  offset: this._start,
                  isTripleEq: n
                });
              } else this._match(Cn.Tilde) ? this._addToken(9) : this._error(Rrs("==", "=~"));
              break;
            case Cn.LessThan:
              this._addToken(this._match(Cn.Equals) ? 6 : 5);
              break;
            case Cn.GreaterThan:
              this._addToken(this._match(Cn.Equals) ? 8 : 7);
              break;
            case Cn.Ampersand:
              this._match(Cn.Ampersand) ? this._addToken(15) : this._error(Rrs("&&"));
              break;
            case Cn.Pipe:
              this._match(Cn.Pipe) ? this._addToken(16) : this._error(Rrs("||"));
              break;
            case Cn.Space:
            case Cn.CarriageReturn:
            case Cn.Tab:
            case Cn.LineFeed:
            case Cn.NoBreakSpace:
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
          return this._isAtEnd() ? Cn.Null : this._input.charCodeAt(this._current);
        }
        _addToken(t) {
          this._tokens.push({
            type: t,
            offset: this._start
          });
        }
        _error(t) {
          const n = this._start,
            i = this._input.substring(this._start, this._current),
            r = {
              type: 19,
              offset: this._start,
              lexeme: i
            };
          this._errors.push({
            offset: n,
            lexeme: i,
            additionalInfo: t
          }), this._tokens.push(r);
        }
        _string() {
          this.stringRe.lastIndex = this._start;
          const t = this.stringRe.exec(this._input);
          if (t) {
            this._current = this._start + t[0].length;
            const n = this._input.substring(this._start, this._current),
              i = D4a._keywords.get(n);
            i ? this._addToken(i) : this._tokens.push({
              type: 17,
              lexeme: n,
              offset: this._start
            });
          }
        }
        _quotedString() {
          for (; this._peek() !== Cn.SingleQuote && !this._isAtEnd();) this._advance();
          if (this._isAtEnd()) {
            this._error(k$c);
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
            n = !1,
            i = !1;
          for (;;) {
            if (t >= this._input.length) {
              this._current = t, this._error(w$c);
              return;
            }
            const s = this._input.charCodeAt(t);
            if (n) n = !1;else if (s === Cn.Slash && !i) {
              t++;
              break;
            } else s === Cn.OpenSquareBracket ? i = !0 : s === Cn.Backslash ? n = !0 : s === Cn.CloseSquareBracket && (i = !1);
            t++;
          }
          for (; t < this._input.length && D4a._regexFlags.has(this._input.charCodeAt(t));) t++;
          this._current = t;
          const r = this._input.substring(this._start, this._current);
          this._tokens.push({
            type: 10,
            lexeme: r,
            offset: this._start
          });
        }
        _isAtEnd() {
          return this._current >= this._input.length;
        }
      }, ZSi._regexFlags = new Set(["i", "g", "s", "m", "y", "u"].map(e => e.charCodeAt(0))), ZSi._keywords = new Map([["not", 14], ["in", 13], ["false", 12], ["true", 11]]), k3t = ZSi;
    }
  });
function P7g(e, t) {
  return w3t.has(e) && (console.warn(`A context key function with id '${e}' is already registered. Function collisions can lead to unexpected behavior.`), w3t.delete(e)), w3t.set(e, t), {
    dispose: () => {
      w3t.delete(e);
    }
  };
}
function C$c(e) {
  return w3t.get(e);
}
function L7g(e, t) {
  const n = T5.get(e);
  if (n !== void 0) {
    if (n === t) return;
    throw C_("contextkey.setConstant(k, v) invoked with conflicting value for already set constant `k`");
  }
  T5.set(e, t);
}
function N7g(e, t) {
  const n = e ? e.substituteConstants() : void 0,
    i = t ? t.substituteConstants() : void 0;
  return !n && !i ? !0 : !n || !i ? !1 : n.equals(i);
}
function X_n(e, t) {
  return e.cmp(t);
}
function QSi(e, t) {
  if (typeof e == "string") {
    const n = parseFloat(e);
    isNaN(n) || (e = n);
  }
  return typeof e == "string" || typeof e == "number" ? t(e) : IV.INSTANCE;
}
function T$c(e) {
  let t = null;
  for (let n = 0, i = e.length; n < i; n++) {
    const r = e[n].substituteConstants();
    if (e[n] !== r && t === null) {
      t = [];
      for (let s = 0; s < n; s++) t[s] = e[s];
    }
    t !== null && (t[n] = r);
  }
  return t === null ? e : t;
}
function Mrs(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function Fgt(e, t, n, i) {
  return e < n ? -1 : e > n ? 1 : t < i ? -1 : t > i ? 1 : 0;
}
function Drs(e, t) {
  if (e.type === 0 || t.type === 1) return !0;
  if (e.type === 9) return t.type === 9 ? E$c(e.expr, t.expr) : !1;
  if (t.type === 9) {
    for (const n of t.expr) if (Drs(e, n)) return !0;
    return !1;
  }
  if (e.type === 6) {
    if (t.type === 6) return E$c(t.expr, e.expr);
    for (const n of e.expr) if (Drs(n, t)) return !0;
    return !1;
  }
  return e.equals(t);
}
function E$c(e, t) {
  let n = 0,
    i = 0;
  for (; n < e.length && i < t.length;) {
    const r = e[n].cmp(t[i]);
    if (r < 0) return !1;
    r === 0 && n++, i++;
  }
  return n === e.length;
}
function I$c(e) {
  return e.type === 9 ? e.expr : [e];
}