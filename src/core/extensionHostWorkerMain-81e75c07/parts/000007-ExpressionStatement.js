(function () {
  typeof globalThis.requestIdleCallback != "function" || typeof globalThis.cancelIdleCallback != "function" ? _runWhenIdle = (e, a, n) => {
    setTimeout0(() => {
      if (t) return;
      const s = Date.now() + 15;
      a(Object.freeze({
        didTimeout: !0,
        timeRemaining() {
          return Math.max(0, s - Date.now());
        }
      }));
    });
    let t = !1;
    return {
      dispose() {
        t || (t = !0);
      }
    };
  } : _runWhenIdle = (e, a, n) => {
    const t = e.requestIdleCallback(a, typeof n == "number" ? {
      timeout: n
    } : void 0);
    let s = !1;
    return {
      dispose() {
        s || (s = !0, e.cancelIdleCallback(t));
      }
    };
  }, runWhenGlobalIdle = (e, a) => _runWhenIdle(globalThis, e, a);
})();
var AbstractIdleValue = class {
    constructor(e, a) {
      this._didRun = !1, this._executor = () => {
        try {
          this._value = a();
        } catch (n) {
          this._error = n;
        } finally {
          this._didRun = !0;
        }
      }, this._handle = _runWhenIdle(e, () => this._executor());
    }
    dispose() {
      this._handle.dispose();
    }
    get value() {
      if (this._didRun || (this._handle.dispose(), this._executor()), this._error) throw this._error;
      return this._value;
    }
    get isInitialized() {
      return this._didRun;
    }
  },
  GlobalIdleValue = class extends AbstractIdleValue {
    constructor(e) {
      super(globalThis, e);
    }
  },
  IntervalCounter = class {
    constructor(e, a = () => Date.now()) {
      this.interval = e, this.nowFn = a, this.lastIncrementTime = 0, this.value = 0;
    }
    increment() {
      const e = this.nowFn();
      return e - this.lastIncrementTime > this.interval && (this.lastIncrementTime = e, this.value = 0), this.value++, this.value;
    }
  },
  DeferredPromise = class qt {
    static fromPromise(a) {
      const n = new qt();
      return n.settleWith(a), n;
    }
    get isRejected() {
      return this.outcome?.outcome === 1;
    }
    get isResolved() {
      return this.outcome?.outcome === 0;
    }
    get isSettled() {
      return !!this.outcome;
    }
    get value() {
      return this.outcome?.outcome === 0 ? this.outcome?.value : void 0;
    }
    constructor() {
      this.p = new Promise((a, n) => {
        this.completeCallback = a, this.errorCallback = n;
      });
    }
    complete(a) {
      return new Promise(n => {
        this.completeCallback(a), this.outcome = {
          outcome: 0,
          value: a
        }, n();
      });
    }
    error(a) {
      return new Promise(n => {
        this.errorCallback(a), this.outcome = {
          outcome: 1,
          value: a
        }, n();
      });
    }
    settleWith(a) {
      return a.then(n => this.complete(n), n => this.error(n));
    }
    cancel() {
      return this.error(new CancellationError());
    }
  },
  Promises;
(e => {
  async function a(t) {
    let s;
    const r = await Promise.all(t.map(o => o.then(i => i, i => {
      s || (s = i);
    })));
    if (typeof s < "u") throw s;
    return r;
  }
  e.settled = a;
  function n(t) {
    return new Promise(async (s, r) => {
      try {
        await t(s, r);
      } catch (o) {
        r(o);
      }
    });
  }
  e.withAsyncBody = n;
})(Promises || (Promises = {}));
var _AsyncIterableObject = class Re {
  static fromArray(a) {
    return new Re(n => {
      n.emitMany(a);
    });
  }
  static fromPromise(a) {
    return new Re(async n => {
      n.emitMany(await a);
    });
  }
  static fromPromisesResolveOrder(a) {
    return new Re(async n => {
      await Promise.all(a.map(async t => n.emitOne(await t)));
    });
  }
  static merge(a) {
    return new Re(async n => {
      await Promise.all(a.map(async t => {
        for await (const s of t) n.emitOne(s);
      }));
    });
  }
  constructor(a, n) {
    this._state = 0, this._results = [], this._error = null, this._onReturn = n, this._onStateChanged = new Emitter(), queueMicrotask(async () => {
      const t = {
        emitOne: s => this.emitOne(s),
        emitMany: s => this.emitMany(s),
        reject: s => this.reject(s)
      };
      try {
        await Promise.resolve(a(t)), this.resolve();
      } catch (s) {
        this.reject(s);
      } finally {
        t.emitOne = void 0, t.emitMany = void 0, t.reject = void 0;
      }
    });
  }
  [Symbol.asyncIterator]() {
    let a = 0;
    return {
      next: async () => {
        do {
          if (this._state === 2) throw this._error;
          if (a < this._results.length) return {
            done: !1,
            value: this._results[a++]
          };
          if (this._state === 1) return {
            done: !0,
            value: void 0
          };
          await Event2.toPromise(this._onStateChanged.event);
        } while (!0);
      },
      return: async () => (this._onReturn?.(), {
        done: !0,
        value: void 0
      })
    };
  }
  static map(a, n) {
    return new Re(async t => {
      for await (const s of a) t.emitOne(n(s));
    });
  }
  map(a) {
    return Re.map(this, a);
  }
  static filter(a, n) {
    return new Re(async t => {
      for await (const s of a) n(s) && t.emitOne(s);
    });
  }
  filter(a) {
    return Re.filter(this, a);
  }
  static coalesce(a) {
    return Re.filter(a, n => !!n);
  }
  coalesce() {
    return Re.coalesce(this);
  }
  static async toPromise(a) {
    const n = [];
    for await (const t of a) n.push(t);
    return n;
  }
  toPromise() {
    return Re.toPromise(this);
  }
  emitOne(a) {
    this._state === 0 && (this._results.push(a), this._onStateChanged.fire());
  }
  emitMany(a) {
    this._state === 0 && (this._results = this._results.concat(a), this._onStateChanged.fire());
  }
  resolve() {
    this._state === 0 && (this._state = 1, this._onStateChanged.fire());
  }
  reject(a) {
    this._state === 0 && (this._state = 2, this._error = a, this._onStateChanged.fire());
  }
};
_AsyncIterableObject.EMPTY = _AsyncIterableObject.fromArray([]);
var AsyncIterableObject = _AsyncIterableObject,
  CharCode = (e => (e[e.Null = 0] = "Null", e[e.Backspace = 8] = "Backspace", e[e.Tab = 9] = "Tab", e[e.LineFeed = 10] = "LineFeed", e[e.CarriageReturn = 13] = "CarriageReturn", e[e.Space = 32] = "Space", e[e.ExclamationMark = 33] = "ExclamationMark", e[e.DoubleQuote = 34] = "DoubleQuote", e[e.Hash = 35] = "Hash", e[e.DollarSign = 36] = "DollarSign", e[e.PercentSign = 37] = "PercentSign", e[e.Ampersand = 38] = "Ampersand", e[e.SingleQuote = 39] = "SingleQuote", e[e.OpenParen = 40] = "OpenParen", e[e.CloseParen = 41] = "CloseParen", e[e.Asterisk = 42] = "Asterisk", e[e.Plus = 43] = "Plus", e[e.Comma = 44] = "Comma", e[e.Dash = 45] = "Dash", e[e.Period = 46] = "Period", e[e.Slash = 47] = "Slash", e[e.Digit0 = 48] = "Digit0", e[e.Digit1 = 49] = "Digit1", e[e.Digit2 = 50] = "Digit2", e[e.Digit3 = 51] = "Digit3", e[e.Digit4 = 52] = "Digit4", e[e.Digit5 = 53] = "Digit5", e[e.Digit6 = 54] = "Digit6", e[e.Digit7 = 55] = "Digit7", e[e.Digit8 = 56] = "Digit8", e[e.Digit9 = 57] = "Digit9", e[e.Colon = 58] = "Colon", e[e.Semicolon = 59] = "Semicolon", e[e.LessThan = 60] = "LessThan", e[e.Equals = 61] = "Equals", e[e.GreaterThan = 62] = "GreaterThan", e[e.QuestionMark = 63] = "QuestionMark", e[e.AtSign = 64] = "AtSign", e[e.A = 65] = "A", e[e.B = 66] = "B", e[e.C = 67] = "C", e[e.D = 68] = "D", e[e.E = 69] = "E", e[e.F = 70] = "F", e[e.G = 71] = "G", e[e.H = 72] = "H", e[e.I = 73] = "I", e[e.J = 74] = "J", e[e.K = 75] = "K", e[e.L = 76] = "L", e[e.M = 77] = "M", e[e.N = 78] = "N", e[e.O = 79] = "O", e[e.P = 80] = "P", e[e.Q = 81] = "Q", e[e.R = 82] = "R", e[e.S = 83] = "S", e[e.T = 84] = "T", e[e.U = 85] = "U", e[e.V = 86] = "V", e[e.W = 87] = "W", e[e.X = 88] = "X", e[e.Y = 89] = "Y", e[e.Z = 90] = "Z", e[e.OpenSquareBracket = 91] = "OpenSquareBracket", e[e.Backslash = 92] = "Backslash", e[e.CloseSquareBracket = 93] = "CloseSquareBracket", e[e.Caret = 94] = "Caret", e[e.Underline = 95] = "Underline", e[e.BackTick = 96] = "BackTick", e[e.a = 97] = "a", e[e.b = 98] = "b", e[e.c = 99] = "c", e[e.d = 100] = "d", e[e.e = 101] = "e", e[e.f = 102] = "f", e[e.g = 103] = "g", e[e.h = 104] = "h", e[e.i = 105] = "i", e[e.j = 106] = "j", e[e.k = 107] = "k", e[e.l = 108] = "l", e[e.m = 109] = "m", e[e.n = 110] = "n", e[e.o = 111] = "o", e[e.p = 112] = "p", e[e.q = 113] = "q", e[e.r = 114] = "r", e[e.s = 115] = "s", e[e.t = 116] = "t", e[e.u = 117] = "u", e[e.v = 118] = "v", e[e.w = 119] = "w", e[e.x = 120] = "x", e[e.y = 121] = "y", e[e.z = 122] = "z", e[e.OpenCurlyBrace = 123] = "OpenCurlyBrace", e[e.Pipe = 124] = "Pipe", e[e.CloseCurlyBrace = 125] = "CloseCurlyBrace", e[e.Tilde = 126] = "Tilde", e[e.NoBreakSpace = 160] = "NoBreakSpace", e[e.U_Combining_Grave_Accent = 768] = "U_Combining_Grave_Accent", e[e.U_Combining_Acute_Accent = 769] = "U_Combining_Acute_Accent", e[e.U_Combining_Circumflex_Accent = 770] = "U_Combining_Circumflex_Accent", e[e.U_Combining_Tilde = 771] = "U_Combining_Tilde", e[e.U_Combining_Macron = 772] = "U_Combining_Macron", e[e.U_Combining_Overline = 773] = "U_Combining_Overline", e[e.U_Combining_Breve = 774] = "U_Combining_Breve", e[e.U_Combining_Dot_Above = 775] = "U_Combining_Dot_Above", e[e.U_Combining_Diaeresis = 776] = "U_Combining_Diaeresis", e[e.U_Combining_Hook_Above = 777] = "U_Combining_Hook_Above", e[e.U_Combining_Ring_Above = 778] = "U_Combining_Ring_Above", e[e.U_Combining_Double_Acute_Accent = 779] = "U_Combining_Double_Acute_Accent", e[e.U_Combining_Caron = 780] = "U_Combining_Caron", e[e.U_Combining_Vertical_Line_Above = 781] = "U_Combining_Vertical_Line_Above", e[e.U_Combining_Double_Vertical_Line_Above = 782] = "U_Combining_Double_Vertical_Line_Above", e[e.U_Combining_Double_Grave_Accent = 783] = "U_Combining_Double_Grave_Accent", e[e.U_Combining_Candrabindu = 784] = "U_Combining_Candrabindu", e[e.U_Combining_Inverted_Breve = 785] = "U_Combining_Inverted_Breve", e[e.U_Combining_Turned_Comma_Above = 786] = "U_Combining_Turned_Comma_Above", e[e.U_Combining_Comma_Above = 787] = "U_Combining_Comma_Above", e[e.U_Combining_Reversed_Comma_Above = 788] = "U_Combining_Reversed_Comma_Above", e[e.U_Combining_Comma_Above_Right = 789] = "U_Combining_Comma_Above_Right", e[e.U_Combining_Grave_Accent_Below = 790] = "U_Combining_Grave_Accent_Below", e[e.U_Combining_Acute_Accent_Below = 791] = "U_Combining_Acute_Accent_Below", e[e.U_Combining_Left_Tack_Below = 792] = "U_Combining_Left_Tack_Below", e[e.U_Combining_Right_Tack_Below = 793] = "U_Combining_Right_Tack_Below", e[e.U_Combining_Left_Angle_Above = 794] = "U_Combining_Left_Angle_Above", e[e.U_Combining_Horn = 795] = "U_Combining_Horn", e[e.U_Combining_Left_Half_Ring_Below = 796] = "U_Combining_Left_Half_Ring_Below", e[e.U_Combining_Up_Tack_Below = 797] = "U_Combining_Up_Tack_Below", e[e.U_Combining_Down_Tack_Below = 798] = "U_Combining_Down_Tack_Below", e[e.U_Combining_Plus_Sign_Below = 799] = "U_Combining_Plus_Sign_Below", e[e.U_Combining_Minus_Sign_Below = 800] = "U_Combining_Minus_Sign_Below", e[e.U_Combining_Palatalized_Hook_Below = 801] = "U_Combining_Palatalized_Hook_Below", e[e.U_Combining_Retroflex_Hook_Below = 802] = "U_Combining_Retroflex_Hook_Below", e[e.U_Combining_Dot_Below = 803] = "U_Combining_Dot_Below", e[e.U_Combining_Diaeresis_Below = 804] = "U_Combining_Diaeresis_Below", e[e.U_Combining_Ring_Below = 805] = "U_Combining_Ring_Below", e[e.U_Combining_Comma_Below = 806] = "U_Combining_Comma_Below", e[e.U_Combining_Cedilla = 807] = "U_Combining_Cedilla", e[e.U_Combining_Ogonek = 808] = "U_Combining_Ogonek", e[e.U_Combining_Vertical_Line_Below = 809] = "U_Combining_Vertical_Line_Below", e[e.U_Combining_Bridge_Below = 810] = "U_Combining_Bridge_Below", e[e.U_Combining_Inverted_Double_Arch_Below = 811] = "U_Combining_Inverted_Double_Arch_Below", e[e.U_Combining_Caron_Below = 812] = "U_Combining_Caron_Below", e[e.U_Combining_Circumflex_Accent_Below = 813] = "U_Combining_Circumflex_Accent_Below", e[e.U_Combining_Breve_Below = 814] = "U_Combining_Breve_Below", e[e.U_Combining_Inverted_Breve_Below = 815] = "U_Combining_Inverted_Breve_Below", e[e.U_Combining_Tilde_Below = 816] = "U_Combining_Tilde_Below", e[e.U_Combining_Macron_Below = 817] = "U_Combining_Macron_Below", e[e.U_Combining_Low_Line = 818] = "U_Combining_Low_Line", e[e.U_Combining_Double_Low_Line = 819] = "U_Combining_Double_Low_Line", e[e.U_Combining_Tilde_Overlay = 820] = "U_Combining_Tilde_Overlay", e[e.U_Combining_Short_Stroke_Overlay = 821] = "U_Combining_Short_Stroke_Overlay", e[e.U_Combining_Long_Stroke_Overlay = 822] = "U_Combining_Long_Stroke_Overlay", e[e.U_Combining_Short_Solidus_Overlay = 823] = "U_Combining_Short_Solidus_Overlay", e[e.U_Combining_Long_Solidus_Overlay = 824] = "U_Combining_Long_Solidus_Overlay", e[e.U_Combining_Right_Half_Ring_Below = 825] = "U_Combining_Right_Half_Ring_Below", e[e.U_Combining_Inverted_Bridge_Below = 826] = "U_Combining_Inverted_Bridge_Below", e[e.U_Combining_Square_Below = 827] = "U_Combining_Square_Below", e[e.U_Combining_Seagull_Below = 828] = "U_Combining_Seagull_Below", e[e.U_Combining_X_Above = 829] = "U_Combining_X_Above", e[e.U_Combining_Vertical_Tilde = 830] = "U_Combining_Vertical_Tilde", e[e.U_Combining_Double_Overline = 831] = "U_Combining_Double_Overline", e[e.U_Combining_Grave_Tone_Mark = 832] = "U_Combining_Grave_Tone_Mark", e[e.U_Combining_Acute_Tone_Mark = 833] = "U_Combining_Acute_Tone_Mark", e[e.U_Combining_Greek_Perispomeni = 834] = "U_Combining_Greek_Perispomeni", e[e.U_Combining_Greek_Koronis = 835] = "U_Combining_Greek_Koronis", e[e.U_Combining_Greek_Dialytika_Tonos = 836] = "U_Combining_Greek_Dialytika_Tonos", e[e.U_Combining_Greek_Ypogegrammeni = 837] = "U_Combining_Greek_Ypogegrammeni", e[e.U_Combining_Bridge_Above = 838] = "U_Combining_Bridge_Above", e[e.U_Combining_Equals_Sign_Below = 839] = "U_Combining_Equals_Sign_Below", e[e.U_Combining_Double_Vertical_Line_Below = 840] = "U_Combining_Double_Vertical_Line_Below", e[e.U_Combining_Left_Angle_Below = 841] = "U_Combining_Left_Angle_Below", e[e.U_Combining_Not_Tilde_Above = 842] = "U_Combining_Not_Tilde_Above", e[e.U_Combining_Homothetic_Above = 843] = "U_Combining_Homothetic_Above", e[e.U_Combining_Almost_Equal_To_Above = 844] = "U_Combining_Almost_Equal_To_Above", e[e.U_Combining_Left_Right_Arrow_Below = 845] = "U_Combining_Left_Right_Arrow_Below", e[e.U_Combining_Upwards_Arrow_Below = 846] = "U_Combining_Upwards_Arrow_Below", e[e.U_Combining_Grapheme_Joiner = 847] = "U_Combining_Grapheme_Joiner", e[e.U_Combining_Right_Arrowhead_Above = 848] = "U_Combining_Right_Arrowhead_Above", e[e.U_Combining_Left_Half_Ring_Above = 849] = "U_Combining_Left_Half_Ring_Above", e[e.U_Combining_Fermata = 850] = "U_Combining_Fermata", e[e.U_Combining_X_Below = 851] = "U_Combining_X_Below", e[e.U_Combining_Left_Arrowhead_Below = 852] = "U_Combining_Left_Arrowhead_Below", e[e.U_Combining_Right_Arrowhead_Below = 853] = "U_Combining_Right_Arrowhead_Below", e[e.U_Combining_Right_Arrowhead_And_Up_Arrowhead_Below = 854] = "U_Combining_Right_Arrowhead_And_Up_Arrowhead_Below", e[e.U_Combining_Right_Half_Ring_Above = 855] = "U_Combining_Right_Half_Ring_Above", e[e.U_Combining_Dot_Above_Right = 856] = "U_Combining_Dot_Above_Right", e[e.U_Combining_Asterisk_Below = 857] = "U_Combining_Asterisk_Below", e[e.U_Combining_Double_Ring_Below = 858] = "U_Combining_Double_Ring_Below", e[e.U_Combining_Zigzag_Above = 859] = "U_Combining_Zigzag_Above", e[e.U_Combining_Double_Breve_Below = 860] = "U_Combining_Double_Breve_Below", e[e.U_Combining_Double_Breve = 861] = "U_Combining_Double_Breve", e[e.U_Combining_Double_Macron = 862] = "U_Combining_Double_Macron", e[e.U_Combining_Double_Macron_Below = 863] = "U_Combining_Double_Macron_Below", e[e.U_Combining_Double_Tilde = 864] = "U_Combining_Double_Tilde", e[e.U_Combining_Double_Inverted_Breve = 865] = "U_Combining_Double_Inverted_Breve", e[e.U_Combining_Double_Rightwards_Arrow_Below = 866] = "U_Combining_Double_Rightwards_Arrow_Below", e[e.U_Combining_Latin_Small_Letter_A = 867] = "U_Combining_Latin_Small_Letter_A", e[e.U_Combining_Latin_Small_Letter_E = 868] = "U_Combining_Latin_Small_Letter_E", e[e.U_Combining_Latin_Small_Letter_I = 869] = "U_Combining_Latin_Small_Letter_I", e[e.U_Combining_Latin_Small_Letter_O = 870] = "U_Combining_Latin_Small_Letter_O", e[e.U_Combining_Latin_Small_Letter_U = 871] = "U_Combining_Latin_Small_Letter_U", e[e.U_Combining_Latin_Small_Letter_C = 872] = "U_Combining_Latin_Small_Letter_C", e[e.U_Combining_Latin_Small_Letter_D = 873] = "U_Combining_Latin_Small_Letter_D", e[e.U_Combining_Latin_Small_Letter_H = 874] = "U_Combining_Latin_Small_Letter_H", e[e.U_Combining_Latin_Small_Letter_M = 875] = "U_Combining_Latin_Small_Letter_M", e[e.U_Combining_Latin_Small_Letter_R = 876] = "U_Combining_Latin_Small_Letter_R", e[e.U_Combining_Latin_Small_Letter_T = 877] = "U_Combining_Latin_Small_Letter_T", e[e.U_Combining_Latin_Small_Letter_V = 878] = "U_Combining_Latin_Small_Letter_V", e[e.U_Combining_Latin_Small_Letter_X = 879] = "U_Combining_Latin_Small_Letter_X", e[e.LINE_SEPARATOR = 8232] = "LINE_SEPARATOR", e[e.PARAGRAPH_SEPARATOR = 8233] = "PARAGRAPH_SEPARATOR", e[e.NEXT_LINE = 133] = "NEXT_LINE", e[e.U_CIRCUMFLEX = 94] = "U_CIRCUMFLEX", e[e.U_GRAVE_ACCENT = 96] = "U_GRAVE_ACCENT", e[e.U_DIAERESIS = 168] = "U_DIAERESIS", e[e.U_MACRON = 175] = "U_MACRON", e[e.U_ACUTE_ACCENT = 180] = "U_ACUTE_ACCENT", e[e.U_CEDILLA = 184] = "U_CEDILLA", e[e.U_MODIFIER_LETTER_LEFT_ARROWHEAD = 706] = "U_MODIFIER_LETTER_LEFT_ARROWHEAD", e[e.U_MODIFIER_LETTER_RIGHT_ARROWHEAD = 707] = "U_MODIFIER_LETTER_RIGHT_ARROWHEAD", e[e.U_MODIFIER_LETTER_UP_ARROWHEAD = 708] = "U_MODIFIER_LETTER_UP_ARROWHEAD", e[e.U_MODIFIER_LETTER_DOWN_ARROWHEAD = 709] = "U_MODIFIER_LETTER_DOWN_ARROWHEAD", e[e.U_MODIFIER_LETTER_CENTRED_RIGHT_HALF_RING = 722] = "U_MODIFIER_LETTER_CENTRED_RIGHT_HALF_RING", e[e.U_MODIFIER_LETTER_CENTRED_LEFT_HALF_RING = 723] = "U_MODIFIER_LETTER_CENTRED_LEFT_HALF_RING", e[e.U_MODIFIER_LETTER_UP_TACK = 724] = "U_MODIFIER_LETTER_UP_TACK", e[e.U_MODIFIER_LETTER_DOWN_TACK = 725] = "U_MODIFIER_LETTER_DOWN_TACK", e[e.U_MODIFIER_LETTER_PLUS_SIGN = 726] = "U_MODIFIER_LETTER_PLUS_SIGN", e[e.U_MODIFIER_LETTER_MINUS_SIGN = 727] = "U_MODIFIER_LETTER_MINUS_SIGN", e[e.U_BREVE = 728] = "U_BREVE", e[e.U_DOT_ABOVE = 729] = "U_DOT_ABOVE", e[e.U_RING_ABOVE = 730] = "U_RING_ABOVE", e[e.U_OGONEK = 731] = "U_OGONEK", e[e.U_SMALL_TILDE = 732] = "U_SMALL_TILDE", e[e.U_DOUBLE_ACUTE_ACCENT = 733] = "U_DOUBLE_ACUTE_ACCENT", e[e.U_MODIFIER_LETTER_RHOTIC_HOOK = 734] = "U_MODIFIER_LETTER_RHOTIC_HOOK", e[e.U_MODIFIER_LETTER_CROSS_ACCENT = 735] = "U_MODIFIER_LETTER_CROSS_ACCENT", e[e.U_MODIFIER_LETTER_EXTRA_HIGH_TONE_BAR = 741] = "U_MODIFIER_LETTER_EXTRA_HIGH_TONE_BAR", e[e.U_MODIFIER_LETTER_HIGH_TONE_BAR = 742] = "U_MODIFIER_LETTER_HIGH_TONE_BAR", e[e.U_MODIFIER_LETTER_MID_TONE_BAR = 743] = "U_MODIFIER_LETTER_MID_TONE_BAR", e[e.U_MODIFIER_LETTER_LOW_TONE_BAR = 744] = "U_MODIFIER_LETTER_LOW_TONE_BAR", e[e.U_MODIFIER_LETTER_EXTRA_LOW_TONE_BAR = 745] = "U_MODIFIER_LETTER_EXTRA_LOW_TONE_BAR", e[e.U_MODIFIER_LETTER_YIN_DEPARTING_TONE_MARK = 746] = "U_MODIFIER_LETTER_YIN_DEPARTING_TONE_MARK", e[e.U_MODIFIER_LETTER_YANG_DEPARTING_TONE_MARK = 747] = "U_MODIFIER_LETTER_YANG_DEPARTING_TONE_MARK", e[e.U_MODIFIER_LETTER_UNASPIRATED = 749] = "U_MODIFIER_LETTER_UNASPIRATED", e[e.U_MODIFIER_LETTER_LOW_DOWN_ARROWHEAD = 751] = "U_MODIFIER_LETTER_LOW_DOWN_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_UP_ARROWHEAD = 752] = "U_MODIFIER_LETTER_LOW_UP_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_LEFT_ARROWHEAD = 753] = "U_MODIFIER_LETTER_LOW_LEFT_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_RIGHT_ARROWHEAD = 754] = "U_MODIFIER_LETTER_LOW_RIGHT_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_RING = 755] = "U_MODIFIER_LETTER_LOW_RING", e[e.U_MODIFIER_LETTER_MIDDLE_GRAVE_ACCENT = 756] = "U_MODIFIER_LETTER_MIDDLE_GRAVE_ACCENT", e[e.U_MODIFIER_LETTER_MIDDLE_DOUBLE_GRAVE_ACCENT = 757] = "U_MODIFIER_LETTER_MIDDLE_DOUBLE_GRAVE_ACCENT", e[e.U_MODIFIER_LETTER_MIDDLE_DOUBLE_ACUTE_ACCENT = 758] = "U_MODIFIER_LETTER_MIDDLE_DOUBLE_ACUTE_ACCENT", e[e.U_MODIFIER_LETTER_LOW_TILDE = 759] = "U_MODIFIER_LETTER_LOW_TILDE", e[e.U_MODIFIER_LETTER_RAISED_COLON = 760] = "U_MODIFIER_LETTER_RAISED_COLON", e[e.U_MODIFIER_LETTER_BEGIN_HIGH_TONE = 761] = "U_MODIFIER_LETTER_BEGIN_HIGH_TONE", e[e.U_MODIFIER_LETTER_END_HIGH_TONE = 762] = "U_MODIFIER_LETTER_END_HIGH_TONE", e[e.U_MODIFIER_LETTER_BEGIN_LOW_TONE = 763] = "U_MODIFIER_LETTER_BEGIN_LOW_TONE", e[e.U_MODIFIER_LETTER_END_LOW_TONE = 764] = "U_MODIFIER_LETTER_END_LOW_TONE", e[e.U_MODIFIER_LETTER_SHELF = 765] = "U_MODIFIER_LETTER_SHELF", e[e.U_MODIFIER_LETTER_OPEN_SHELF = 766] = "U_MODIFIER_LETTER_OPEN_SHELF", e[e.U_MODIFIER_LETTER_LOW_LEFT_ARROW = 767] = "U_MODIFIER_LETTER_LOW_LEFT_ARROW", e[e.U_GREEK_LOWER_NUMERAL_SIGN = 885] = "U_GREEK_LOWER_NUMERAL_SIGN", e[e.U_GREEK_TONOS = 900] = "U_GREEK_TONOS", e[e.U_GREEK_DIALYTIKA_TONOS = 901] = "U_GREEK_DIALYTIKA_TONOS", e[e.U_GREEK_KORONIS = 8125] = "U_GREEK_KORONIS", e[e.U_GREEK_PSILI = 8127] = "U_GREEK_PSILI", e[e.U_GREEK_PERISPOMENI = 8128] = "U_GREEK_PERISPOMENI", e[e.U_GREEK_DIALYTIKA_AND_PERISPOMENI = 8129] = "U_GREEK_DIALYTIKA_AND_PERISPOMENI", e[e.U_GREEK_PSILI_AND_VARIA = 8141] = "U_GREEK_PSILI_AND_VARIA", e[e.U_GREEK_PSILI_AND_OXIA = 8142] = "U_GREEK_PSILI_AND_OXIA", e[e.U_GREEK_PSILI_AND_PERISPOMENI = 8143] = "U_GREEK_PSILI_AND_PERISPOMENI", e[e.U_GREEK_DASIA_AND_VARIA = 8157] = "U_GREEK_DASIA_AND_VARIA", e[e.U_GREEK_DASIA_AND_OXIA = 8158] = "U_GREEK_DASIA_AND_OXIA", e[e.U_GREEK_DASIA_AND_PERISPOMENI = 8159] = "U_GREEK_DASIA_AND_PERISPOMENI", e[e.U_GREEK_DIALYTIKA_AND_VARIA = 8173] = "U_GREEK_DIALYTIKA_AND_VARIA", e[e.U_GREEK_DIALYTIKA_AND_OXIA = 8174] = "U_GREEK_DIALYTIKA_AND_OXIA", e[e.U_GREEK_VARIA = 8175] = "U_GREEK_VARIA", e[e.U_GREEK_OXIA = 8189] = "U_GREEK_OXIA", e[e.U_GREEK_DASIA = 8190] = "U_GREEK_DASIA", e[e.U_IDEOGRAPHIC_FULL_STOP = 12290] = "U_IDEOGRAPHIC_FULL_STOP", e[e.U_LEFT_CORNER_BRACKET = 12300] = "U_LEFT_CORNER_BRACKET", e[e.U_RIGHT_CORNER_BRACKET = 12301] = "U_RIGHT_CORNER_BRACKET", e[e.U_LEFT_BLACK_LENTICULAR_BRACKET = 12304] = "U_LEFT_BLACK_LENTICULAR_BRACKET", e[e.U_RIGHT_BLACK_LENTICULAR_BRACKET = 12305] = "U_RIGHT_BLACK_LENTICULAR_BRACKET", e[e.U_OVERLINE = 8254] = "U_OVERLINE", e[e.UTF8_BOM = 65279] = "UTF8_BOM", e[e.U_FULLWIDTH_SEMICOLON = 65307] = "U_FULLWIDTH_SEMICOLON", e[e.U_FULLWIDTH_COMMA = 65292] = "U_FULLWIDTH_COMMA", e))(CharCode || {}),
  MarshalledId = (e => (e[e.Uri = 1] = "Uri", e[e.Regexp = 2] = "Regexp", e[e.ScmResource = 3] = "ScmResource", e[e.ScmResourceGroup = 4] = "ScmResourceGroup", e[e.ScmProvider = 5] = "ScmProvider", e[e.CommentController = 6] = "CommentController", e[e.CommentThread = 7] = "CommentThread", e[e.CommentThreadInstance = 8] = "CommentThreadInstance", e[e.CommentThreadReply = 9] = "CommentThreadReply", e[e.CommentNode = 10] = "CommentNode", e[e.CommentThreadNode = 11] = "CommentThreadNode", e[e.TimelineActionContext = 12] = "TimelineActionContext", e[e.NotebookCellActionContext = 13] = "NotebookCellActionContext", e[e.NotebookActionContext = 14] = "NotebookActionContext", e[e.TerminalContext = 15] = "TerminalContext", e[e.TestItemContext = 16] = "TestItemContext", e[e.Date = 17] = "Date", e[e.TestMessageMenuArgs = 18] = "TestMessageMenuArgs", e[e.ChatViewContext = 19] = "ChatViewContext", e[e.LanguageModelToolResult = 20] = "LanguageModelToolResult", e[e.LanguageModelTextPart = 21] = "LanguageModelTextPart", e[e.LanguageModelPromptTsxPart = 22] = "LanguageModelPromptTsxPart", e[e.LanguageModelDataPart = 23] = "LanguageModelDataPart", e[e.LanguageModelThinkingPart = 24] = "LanguageModelThinkingPart", e))(MarshalledId || {}),
  DefaultURITransformer = new class {
    transformIncoming(e) {
      return e;
    }
    transformOutgoing(e) {
      return e;
    }
    transformOutgoingURI(e) {
      return e;
    }
    transformOutgoingScheme(e) {
      return e;
    }
  }();
function _transformIncomingURIs(e, a, n, t) {
  if (!e || t > 200) return null;
  if (typeof e == "object") {
    if (e.$mid === 1) return n ? URI.revive(a.transformIncoming(e)) : a.transformIncoming(e);
    if (e instanceof VSBuffer) return null;
    for (const s in e) if (Object.hasOwnProperty.call(e, s)) {
      const r = _transformIncomingURIs(e[s], a, n, t + 1);
      r !== null && (e[s] = r);
    }
  }
  return null;
}
function transformIncomingURIs(e, a) {
  const n = _transformIncomingURIs(e, a, !1, 0);
  return n === null ? e : n;
}
var DEBUG_BUILD = !1,
  GLOBAL_OBJ = globalThis,
  SDK_VERSION = "10.25.0-cursor";
function getMainCarrier() {
  return getSentryCarrier(GLOBAL_OBJ), GLOBAL_OBJ;
}
function getSentryCarrier(e) {
  const a = e.__SENTRY__ = e.__SENTRY__ || {};
  return a.version = a.version || SDK_VERSION, a[SDK_VERSION] = a[SDK_VERSION] || {};
}
function getGlobalSingleton(e, a, n = GLOBAL_OBJ) {
  const t = n.__SENTRY__ = n.__SENTRY__ || {},
    s = t[SDK_VERSION] = t[SDK_VERSION] || {};
  return s[e] || (s[e] = a());
}
var CONSOLE_LEVELS = ["debug", "info", "warn", "error", "log", "assert", "trace"],
  PREFIX = "Sentry Logger ",
  originalConsoleMethods = {};
function consoleSandbox(e) {
  if (!("console" in GLOBAL_OBJ)) return e();
  const a = GLOBAL_OBJ.console,
    n = {},
    t = Object.keys(originalConsoleMethods);
  t.forEach(s => {
    const r = originalConsoleMethods[s];
    n[s] = a[s], a[s] = r;
  });
  try {
    return e();
  } finally {
    t.forEach(s => {
      a[s] = n[s];
    });
  }
}
function enable() {
  _getLoggerSettings().enabled = !0;
}
function disable() {
  _getLoggerSettings().enabled = !1;
}
function isEnabled() {
  return _getLoggerSettings().enabled;
}
function log(...e) {
  _maybeLog("log", ...e);
}
function warn(...e) {
  _maybeLog("warn", ...e);
}
function error(...e) {
  _maybeLog("error", ...e);
}
function _maybeLog(e, ...a) {
  DEBUG_BUILD && isEnabled() && consoleSandbox(() => {
    GLOBAL_OBJ.console[e](`${PREFIX}[${e}]:`, ...a);
  });
}
function _getLoggerSettings() {
  return DEBUG_BUILD ? getGlobalSingleton("loggerSettings", () => ({
    enabled: !1
  })) : {
    enabled: !1
  };
}
var debug = {
    enable,
    disable,
    isEnabled,
    log,
    warn,
    error
  },
  defaultFunctionName = "<anonymous>";
function getFunctionName(e) {
  try {
    return !e || typeof e != "function" ? defaultFunctionName : e.name || defaultFunctionName;
  } catch {
    return defaultFunctionName;
  }
}
function getFramesFromEvent(e) {
  const a = e.exception;
  if (a) {
    const n = [];
    try {
      return a.values.forEach(t => {
        t.stacktrace.frames && n.push(...t.stacktrace.frames);
      }), n;
    } catch {
      return;
    }
  }
}
var handlers = {},
  instrumented = {};
function addHandler(e, a) {
  handlers[e] = handlers[e] || [], handlers[e].push(a);
}
function maybeInstrument(e, a) {
  if (!instrumented[e]) {
    instrumented[e] = !0;
    try {
      a();
    } catch (n) {
      DEBUG_BUILD && debug.error(`Error while instrumenting ${e}`, n);
    }
  }
}
function triggerHandlers(e, a) {
  const n = e && handlers[e];
  if (n) for (const t of n) try {
    t(a);
  } catch (s) {
    DEBUG_BUILD && debug.error(`Error while triggering instrumentation handler.
Type: ${e}
Name: ${getFunctionName(t)}
Error:`, s);
  }
}
var objectToString = Object.prototype.toString;
function isError(e) {
  switch (objectToString.call(e)) {
    case "[object Error]":
    case "[object Exception]":
    case "[object DOMException]":
    case "[object WebAssembly.Exception]":
      return !0;
    default:
      return isInstanceOf(e, Error);
  }
}
function isBuiltin(e, a) {
  return objectToString.call(e) === `[object ${a}]`;
}
function isString2(e) {
  return isBuiltin(e, "String");
}
function isParameterizedString(e) {
  return typeof e == "object" && e !== null && "__sentry_template_string__" in e && "__sentry_template_values__" in e;
}
function isPrimitive(e) {
  return e === null || isParameterizedString(e) || typeof e != "object" && typeof e != "function";
}
function isPlainObject(e) {
  return isBuiltin(e, "Object");
}
function isEvent(e) {
  return typeof Event < "u" && isInstanceOf(e, Event);
}
function isElement(e) {
  return typeof Element < "u" && isInstanceOf(e, Element);
}
function isRegExp(e) {
  return isBuiltin(e, "RegExp");
}
function isThenable2(e) {
  return !!(e?.then && typeof e.then == "function");
}
function isSyntheticEvent(e) {
  return isPlainObject(e) && "nativeEvent" in e && "preventDefault" in e && "stopPropagation" in e;
}
function isInstanceOf(e, a) {
  try {
    return e instanceof a;
  } catch {
    return !1;
  }
}
function isVueViewModel(e) {
  return !!(typeof e == "object" && e !== null && (e.__isVue || e._isVue));
}
var WINDOW = GLOBAL_OBJ,
  DEFAULT_MAX_STRING_LENGTH = 80;
function htmlTreeAsString(e, a = {}) {
  if (!e) return "<unknown>";
  try {
    let n = e;
    const t = 5,
      s = [];
    let r = 0,
      o = 0;
    const i = " > ",
      l = i.length;
    let m;
    const d = Array.isArray(a) ? a : a.keyAttrs,
      c = !Array.isArray(a) && a.maxStringLength || DEFAULT_MAX_STRING_LENGTH;
    for (; n && r++ < t && (m = _htmlElementAsString(n, d), !(m === "html" || r > 1 && o + s.length * l + m.length >= c));) s.push(m), o += m.length, n = n.parentNode;
    return s.reverse().join(i);
  } catch {
    return "<unknown>";
  }
}
function _htmlElementAsString(e, a) {
  const n = e,
    t = [];
  if (!n?.tagName) return "";
  if (WINDOW.HTMLElement && n instanceof HTMLElement && n.dataset) {
    if (n.dataset.sentryComponent) return n.dataset.sentryComponent;
    if (n.dataset.sentryElement) return n.dataset.sentryElement;
  }
  t.push(n.tagName.toLowerCase());
  const s = a?.length ? a.filter(o => n.getAttribute(o)).map(o => [o, n.getAttribute(o)]) : null;
  if (s?.length) s.forEach(o => {
    t.push(`[${o[0]}="${o[1]}"]`);
  });else {
    n.id && t.push(`#${n.id}`);
    const o = n.className;
    if (o && isString2(o)) {
      const i = o.split(/\s+/);
      for (const l of i) t.push(`.${l}`);
    }
  }
  const r = ["aria-label", "type", "name", "title", "alt"];
  for (const o of r) {
    const i = n.getAttribute(o);
    i && t.push(`[${o}="${i}"]`);
  }
  return t.join("");
}
function fill(e, a, n) {
  if (!(a in e)) return;
  const t = e[a];
  if (typeof t != "function") return;
  const s = n(t);
  typeof s == "function" && markFunctionWrapped(s, t);
  try {
    e[a] = s;
  } catch {
    DEBUG_BUILD && debug.log(`Failed to replace method "${a}" in object`, e);
  }
}
function addNonEnumerableProperty(e, a, n) {
  try {
    Object.defineProperty(e, a, {
      value: n,
      writable: !0,
      configurable: !0
    });
  } catch {
    DEBUG_BUILD && debug.log(`Failed to add non-enumerable property "${a}" to object`, e);
  }
}
function markFunctionWrapped(e, a) {
  try {
    const n = a.prototype || {};
    e.prototype = a.prototype = n, addNonEnumerableProperty(e, "__sentry_original__", a);
  } catch {}
}
function getOriginalFunction(e) {
  return e.__sentry_original__;
}
function convertToPlainObject(e) {
  if (isError(e)) return {
    message: e.message,
    name: e.name,
    stack: e.stack,
    ...getOwnProperties(e)
  };
  if (isEvent(e)) {
    const a = {
      type: e.type,
      target: serializeEventTarget(e.target),
      currentTarget: serializeEventTarget(e.currentTarget),
      ...getOwnProperties(e)
    };
    return typeof CustomEvent < "u" && isInstanceOf(e, CustomEvent) && (a.detail = e.detail), a;
  } else return e;
}
function serializeEventTarget(e) {
  try {
    return isElement(e) ? htmlTreeAsString(e) : Object.prototype.toString.call(e);
  } catch {
    return "<unknown>";
  }
}
function getOwnProperties(e) {
  if (typeof e == "object" && e !== null) {
    const a = {};
    for (const n in e) Object.prototype.hasOwnProperty.call(e, n) && (a[n] = e[n]);
    return a;
  } else return {};
}
function truncate(e, a = 0) {
  return typeof e != "string" || a === 0 || e.length <= a ? e : `${e.slice(0, a)}...`;
}
function safeJoin(e, a) {
  if (!Array.isArray(e)) return "";
  const n = [];
  for (let t = 0; t < e.length; t++) {
    const s = e[t];
    try {
      isVueViewModel(s) ? n.push("[VueViewModel]") : n.push(String(s));
    } catch {
      n.push("[value cannot be serialized]");
    }
  }
  return n.join(a);
}
function isMatchingPattern(e, a, n = !1) {
  return isString2(e) ? isRegExp(a) ? a.test(e) : isString2(a) ? n ? e === a : e.includes(a) : !1 : !1;
}
function stringMatchesSomePattern(e, a = [], n = !1) {
  return a.some(t => isMatchingPattern(e, t, n));
}
function getCrypto() {
  const e = GLOBAL_OBJ;
  return e.crypto || e.msCrypto;
}
var emptyUuid;
function getRandomByte() {
  return Math.random() * 16;
}
function uuid4(e = getCrypto()) {
  try {
    if (e?.randomUUID) return e.randomUUID().replace(/-/g, "");
  } catch {}
  return emptyUuid || (emptyUuid = "10000000100040008000" + 1e11), emptyUuid.replace(/[018]/g, a => (a ^ (getRandomByte() & 15) >> a / 4).toString(16));
}
function getFirstException(e) {
  return e.exception?.values?.[0];
}
function getEventDescription(e) {
  const {
    message: a,
    event_id: n
  } = e;
  if (a) return a;
  const t = getFirstException(e);
  return t ? t.type && t.value ? `${t.type}: ${t.value}` : t.type || t.value || n || "<unknown>" : n || "<unknown>";
}
function addExceptionMechanism(e, a) {
  const n = getFirstException(e);
  if (!n) return;
  const t = {
      type: "generic",
      handled: !0
    },
    s = n.mechanism;
  if (n.mechanism = {
    ...t,
    ...s,
    ...a
  }, a && "data" in a) {
    const r = {
      ...s?.data,
      ...a.data
    };
    n.mechanism.data = r;
  }
}
var ONE_SECOND_IN_MS = 1e3;
function dateTimestampInSeconds() {
  return Date.now() / ONE_SECOND_IN_MS;
}
function createUnixTimestampInSecondsFunc() {
  const {
    performance: e
  } = GLOBAL_OBJ;
  if (!e?.now || !e.timeOrigin) return dateTimestampInSeconds;
  const a = e.timeOrigin;
  return () => (a + e.now()) / ONE_SECOND_IN_MS;
}
var _cachedTimestampInSeconds;
function timestampInSeconds() {
  return (_cachedTimestampInSeconds ?? (_cachedTimestampInSeconds = createUnixTimestampInSecondsFunc()))();
}
function updateSession(e, a = {}) {
  if (a.user && (!e.ipAddress && a.user.ip_address && (e.ipAddress = a.user.ip_address), !e.did && !a.did && (e.did = a.user.id || a.user.email || a.user.username)), e.timestamp = a.timestamp || timestampInSeconds(), a.abnormal_mechanism && (e.abnormal_mechanism = a.abnormal_mechanism), a.ignoreDuration && (e.ignoreDuration = a.ignoreDuration), a.sid && (e.sid = a.sid.length === 32 ? a.sid : uuid4()), a.init !== void 0 && (e.init = a.init), !e.did && a.did && (e.did = `${a.did}`), typeof a.started == "number" && (e.started = a.started), e.ignoreDuration) e.duration = void 0;else if (typeof a.duration == "number") e.duration = a.duration;else {
    const n = e.timestamp - e.started;
    e.duration = n >= 0 ? n : 0;
  }
  a.release && (e.release = a.release), a.environment && (e.environment = a.environment), !e.ipAddress && a.ipAddress && (e.ipAddress = a.ipAddress), !e.userAgent && a.userAgent && (e.userAgent = a.userAgent), typeof a.errors == "number" && (e.errors = a.errors), a.status && (e.status = a.status);
}
function merge(e, a, n = 2) {
  if (!a || typeof a != "object" || n <= 0) return a;
  if (e && Object.keys(a).length === 0) return e;
  const t = {
    ...e
  };
  for (const s in a) Object.prototype.hasOwnProperty.call(a, s) && (t[s] = merge(t[s], a[s], n - 1));
  return t;
}
function generateTraceId() {
  return uuid4();
}
function generateSpanId() {
  return uuid4().substring(16);
}
var SCOPE_SPAN_FIELD = "_sentrySpan";
function _setSpanForScope(e, a) {
  a ? addNonEnumerableProperty(e, SCOPE_SPAN_FIELD, a) : delete e[SCOPE_SPAN_FIELD];
}
function _getSpanForScope(e) {
  return e[SCOPE_SPAN_FIELD];
}