function vDo(t) {
  switch (t) {
    case 1:
      return "Starting";
    case 2:
      return "Ready";
    case 3:
      return "Restored";
    case 4:
      return "Eventually";
  }
}
var Cp,
  jei,
  jp = L({
    "lifecycle.js"() {
      "use strict";

      E(), kt(), Cp = Qn("lifecycleService"), jei = (t => (t[t.Default = 1] = "Default", t[t.Last = 2] = "Last", t))(jei || {});
    }
  }),
  Hfd,
  Ui,
  To = L({
    "platform.js"() {
      "use strict";

      E(), gE(), Eo(), Hfd = class {
        constructor() {
          this.data = new Map();
        }
        add(t, e) {
          Ipn(Zo(t)), Ipn(Sg(e)), Ipn(!this.data.has(t), "There is already an extension with this id"), this.data.set(t, e);
        }
        knows(t) {
          return this.data.has(t);
        }
        as(t) {
          return this.data.get(t) || null;
        }
        dispose() {
          this.data.forEach(t => {
            z_t(t.dispose) && t.dispose();
          }), this.data.clear();
        }
      }, Ui = new Hfd();
    }
  });
function _Do(t) {
  const e = [];
  typeof t == "number" && e.push("code/timeOrigin", t);
  function n(s, o) {
    e.push(s, o?.startTime ?? Date.now());
  }
  function i() {
    const s = [];
    for (let o = 0; o < e.length; o += 2) s.push({
      name: e[o],
      startTime: e[o + 1]
    });
    return s;
  }
  function r(s) {
    for (let o = e.length - 2; o >= 0; o -= 2) e[o] === s && e.splice(o, 2);
  }
  return {
    mark: n,
    getMarks: i,
    clearMarks: r
  };
}
function MQy() {
  if (typeof performance == "object" && typeof performance.mark == "function" && !performance.nodeTiming) {
    if (typeof performance.timeOrigin != "number" && !performance.timing) return _Do();
    {
      const t = new Map();
      return {
        mark(e, n) {
          if (!t.has(e)) {
            const [i] = performance.getEntriesByName(e, "mark");
            i && t.set(e, i.startTime);
          }
          t.has(e) && performance.clearMarks(e), performance.mark(e, n);
        },
        clearMarks(e) {
          t.delete(e), performance.clearMarks(e);
        },
        getMarks() {
          let e = performance.timeOrigin;
          typeof e != "number" && (e = performance.timing.navigationStart || performance.timing.redirectStart || performance.timing.fetchStart);
          const n = [];
          for (const [r, s] of t) n.push({
            name: r,
            startTime: s
          });
          for (const r of performance.getEntriesByType("mark")) n.push({
            name: r.name,
            startTime: r.startTime
          });
          n.sort((r, s) => r.startTime - s.startTime);
          const i = [{
            name: "code/timeOrigin",
            startTime: Math.round(e)
          }];
          for (const r of n) i.push({
            name: r.name,
            startTime: Math.round(e + r.startTime)
          });
          return i;
        }
      };
    }
  } else if (typeof process == "object") {
    const t = performance?.timeOrigin;
    return _Do(t);
  } else return console.trace("perf-util loaded in UNKNOWN environment"), _Do();
}
function DQy(t) {
  return t.MonacoPerformanceMarks || (t.MonacoPerformanceMarks = MQy()), t.MonacoPerformanceMarks;
}
function Wfd(t) {
  yDo = t;
}
function bDo(t, e, n, i) {
  if (yDo && !(typeof performance != "object" || typeof performance.measure != "function")) try {
    if (i?.track) {
      const r = performance.measure;
      r(t, {
        start: e,
        end: n,
        detail: {
          devtools: {
            dataType: "track-entry",
            track: i.track,
            ...(i.trackGroup ? {
              trackGroup: i.trackGroup
            } : {}),
            ...(i.color ? {
              color: i.color
            } : {})
          }
        }
      });
    } else performance.measure(t, e, n);
  } catch {}
}
var Lyr,
  ad,
  rmn,
  Oyr,
  Gfd,
  yDo,
  uP = L({
    "performance.js"() {
      "use strict";

      E(), Lyr = DQy(globalThis), ad = Lyr.mark, rmn = Lyr.getMarks, Oyr = Lyr.clearMarks, Gfd = "Cursor startup", yDo = !1;
    }
  });
function SDo(t, e) {
  return e && (t.stack || t.stacktrace) ? D(108, null, zfd(t), qfd(t.stack) || qfd(t.stacktrace)) : zfd(t);
}
function qfd(t) {
  return Array.isArray(t) ? t.join(`
`) : t;
}
function zfd(t) {
  return t.code === "ERR_UNC_HOST_NOT_ALLOWED" ? `${t.message}. Please update the 'security.allowedUNCHosts' setting if you want to allow this host.` : typeof t.code == "string" && typeof t.errno == "number" && typeof t.syscall == "string" ? D(109, null, t.message) : t.message || D(110, null);
}
function Gg(t = null, e = !1) {
  if (!t) return D(111, null);
  if (Array.isArray(t)) {
    const n = xm(t),
      i = Gg(n[0], e);
    return n.length > 1 ? D(112, null, i, n.length) : i;
  }
  if (Zo(t)) return t;
  if (t.detail) {
    const n = t.detail;
    if (n.error) return SDo(n.error, e);
    if (n.exception) return SDo(n.exception, e);
  }
  return t.stack ? SDo(t, e) : t.message ? t.message : D(113, null);
}
function kDo(t) {
  const e = t;
  return e instanceof Error && Array.isArray(e.actions);
}
function Vfd(t, e) {
  let n;
  return typeof t == "string" ? n = new Error(t) : n = t, n.actions = e, n;
}
var nT = L({
  "errorMessage.js"() {
    "use strict";

    E(), ho(), Eo(), Lt();
  }
});
function sR(t) {
  return Fyr(t, 0);
}
function Fyr(t, e) {
  switch (typeof t) {
    case "object":
      return t === null ? p$e(349, e) : Array.isArray(t) ? LQy(t, e) : OQy(t, e);
    case "string":
      return Ode(t, e);
    case "boolean":
      return NQy(t, e);
    case "number":
      return p$e(t, e);
    case "undefined":
      return p$e(937, e);
    default:
      return p$e(617, e);
  }
}
function p$e(t, e) {
  return (e << 5) - e + t | 0;
}
function NQy(t, e) {
  return p$e(t ? 433 : 863, e);
}
function Ode(t, e) {
  e = p$e(149417, e);
  for (let n = 0, i = t.length; n < i; n++) e = p$e(t.charCodeAt(n), e);
  return e;
}
function LQy(t, e) {
  return e = p$e(104579, e), t.reduce((n, i) => Fyr(i, n), e);
}
function OQy(t, e) {
  return e = p$e(181387, e), Object.keys(t).sort().reduce((n, i) => (n = Ode(i, n), Fyr(t[i], n)), e);
}
function wDo(t, e, n = 32) {
  const i = n - e,
    r = ~((1 << i) - 1);
  return (t << e | (r & t) >>> i) >>> 0;
}
function c9t(t, e = 32) {
  return t instanceof ArrayBuffer ? Array.from(new Uint8Array(t)).map(n => n.toString(16).padStart(2, "0")).join("") : (t >>> 0).toString(16).padStart(e / 4, "0");
}
async function u9t(t) {
  if (globalThis?.crypto?.subtle) {
    const e = Ar.fromString(t, {
        dontUseNodeBuffer: !0
      }).buffer,
      n = await globalThis.crypto.subtle.digest({
        name: "sha-1"
      }, e);
    return c9t(n);
  } else {
    const e = new Bse();
    return e.update(t), e.digest();
  }
}
async function d9t(t) {
  const n = new TextEncoder().encode(t),
    i = await crypto.subtle.digest("SHA-256", n);
  return c9t(i);
}
var CDo,
  Bse,
  yy = L({
    "hash.js"() {
      "use strict";

      E(), za(), Da(), CDo = class Sly {
        constructor() {
          this._h0 = 1732584193, this._h1 = 4023233417, this._h2 = 2562383102, this._h3 = 271733878, this._h4 = 3285377520, this._buff = new Uint8Array(67), this._buffDV = new DataView(this._buff.buffer), this._buffLen = 0, this._totalLen = 0, this._leftoverHighSurrogate = 0, this._finished = !1;
        }
        update(e) {
          const n = e.length;
          if (n === 0) return;
          const i = this._buff;
          let r = this._buffLen,
            s = this._leftoverHighSurrogate,
            o,
            a;
          for (s !== 0 ? (o = s, a = -1, s = 0) : (o = e.charCodeAt(0), a = 0);;) {
            let l = o;
            if (K9(o)) {
              if (a + 1 < n) {
                const c = e.charCodeAt(a + 1);
                Z4t(c) ? (a++, l = CMo(o, c)) : l = 65533;
              } else {
                s = o;
                break;
              }
            } else Z4t(o) && (l = 65533);
            if (r = this._push(i, r, l), a++, a < n) o = e.charCodeAt(a);else break;
          }
          this._buffLen = r, this._leftoverHighSurrogate = s;
        }
        _push(e, n, i) {
          return i < 128 ? e[n++] = i : i < 2048 ? (e[n++] = 192 | (i & 1984) >>> 6, e[n++] = 128 | (i & 63) >>> 0) : i < 65536 ? (e[n++] = 224 | (i & 61440) >>> 12, e[n++] = 128 | (i & 4032) >>> 6, e[n++] = 128 | (i & 63) >>> 0) : (e[n++] = 240 | (i & 1835008) >>> 18, e[n++] = 128 | (i & 258048) >>> 12, e[n++] = 128 | (i & 4032) >>> 6, e[n++] = 128 | (i & 63) >>> 0), n >= 64 && (this._step(), n -= 64, this._totalLen += 64, e[0] = e[64], e[1] = e[65], e[2] = e[66]), n;
        }
        digest() {
          return this._finished || (this._finished = !0, this._leftoverHighSurrogate && (this._leftoverHighSurrogate = 0, this._buffLen = this._push(this._buff, this._buffLen, 65533)), this._totalLen += this._buffLen, this._wrapUp()), c9t(this._h0) + c9t(this._h1) + c9t(this._h2) + c9t(this._h3) + c9t(this._h4);
        }
        _wrapUp() {
          this._buff[this._buffLen++] = 128, this._buff.subarray(this._buffLen).fill(0), this._buffLen > 56 && (this._step(), this._buff.fill(0));
          const e = 8 * this._totalLen;
          this._buffDV.setUint32(56, Math.floor(e / 4294967296), !1), this._buffDV.setUint32(60, e % 4294967296, !1), this._step();
        }
        _step() {
          const e = Sly._bigBlock32,
            n = this._buffDV;
          for (let d = 0; d < 64; d += 4) e.setUint32(d, n.getUint32(d, !1), !1);
          for (let d = 64; d < 320; d += 4) e.setUint32(d, wDo(e.getUint32(d - 12, !1) ^ e.getUint32(d - 32, !1) ^ e.getUint32(d - 56, !1) ^ e.getUint32(d - 64, !1), 1), !1);
          let i = this._h0,
            r = this._h1,
            s = this._h2,
            o = this._h3,
            a = this._h4,
            l,
            c,
            u;
          for (let d = 0; d < 80; d++) d < 20 ? (l = r & s | ~r & o, c = 1518500249) : d < 40 ? (l = r ^ s ^ o, c = 1859775393) : d < 60 ? (l = r & s | r & o | s & o, c = 2400959708) : (l = r ^ s ^ o, c = 3395469782), u = wDo(i, 5) + l + a + c + e.getUint32(d * 4, !1) & 4294967295, a = o, o = s, s = wDo(r, 30), r = i, i = u;
          this._h0 = this._h0 + i & 4294967295, this._h1 = this._h1 + r & 4294967295, this._h2 = this._h2 + s & 4294967295, this._h3 = this._h3 + o & 4294967295, this._h4 = this._h4 + a & 4294967295;
        }
      }, CDo._bigBlock32 = new DataView(new ArrayBuffer(320)), Bse = CDo;
    }
  }),
  li,
  T0 = L({
    "charCode.js"() {
      "use strict";

      E(), li = (t => (t[t.Null = 0] = "Null", t[t.Backspace = 8] = "Backspace", t[t.Tab = 9] = "Tab", t[t.LineFeed = 10] = "LineFeed", t[t.CarriageReturn = 13] = "CarriageReturn", t[t.Space = 32] = "Space", t[t.ExclamationMark = 33] = "ExclamationMark", t[t.DoubleQuote = 34] = "DoubleQuote", t[t.Hash = 35] = "Hash", t[t.DollarSign = 36] = "DollarSign", t[t.PercentSign = 37] = "PercentSign", t[t.Ampersand = 38] = "Ampersand", t[t.SingleQuote = 39] = "SingleQuote", t[t.OpenParen = 40] = "OpenParen", t[t.CloseParen = 41] = "CloseParen", t[t.Asterisk = 42] = "Asterisk", t[t.Plus = 43] = "Plus", t[t.Comma = 44] = "Comma", t[t.Dash = 45] = "Dash", t[t.Period = 46] = "Period", t[t.Slash = 47] = "Slash", t[t.Digit0 = 48] = "Digit0", t[t.Digit1 = 49] = "Digit1", t[t.Digit2 = 50] = "Digit2", t[t.Digit3 = 51] = "Digit3", t[t.Digit4 = 52] = "Digit4", t[t.Digit5 = 53] = "Digit5", t[t.Digit6 = 54] = "Digit6", t[t.Digit7 = 55] = "Digit7", t[t.Digit8 = 56] = "Digit8", t[t.Digit9 = 57] = "Digit9", t[t.Colon = 58] = "Colon", t[t.Semicolon = 59] = "Semicolon", t[t.LessThan = 60] = "LessThan", t[t.Equals = 61] = "Equals", t[t.GreaterThan = 62] = "GreaterThan", t[t.QuestionMark = 63] = "QuestionMark", t[t.AtSign = 64] = "AtSign", t[t.A = 65] = "A", t[t.B = 66] = "B", t[t.C = 67] = "C", t[t.D = 68] = "D", t[t.E = 69] = "E", t[t.F = 70] = "F", t[t.G = 71] = "G", t[t.H = 72] = "H", t[t.I = 73] = "I", t[t.J = 74] = "J", t[t.K = 75] = "K", t[t.L = 76] = "L", t[t.M = 77] = "M", t[t.N = 78] = "N", t[t.O = 79] = "O", t[t.P = 80] = "P", t[t.Q = 81] = "Q", t[t.R = 82] = "R", t[t.S = 83] = "S", t[t.T = 84] = "T", t[t.U = 85] = "U", t[t.V = 86] = "V", t[t.W = 87] = "W", t[t.X = 88] = "X", t[t.Y = 89] = "Y", t[t.Z = 90] = "Z", t[t.OpenSquareBracket = 91] = "OpenSquareBracket", t[t.Backslash = 92] = "Backslash", t[t.CloseSquareBracket = 93] = "CloseSquareBracket", t[t.Caret = 94] = "Caret", t[t.Underline = 95] = "Underline", t[t.BackTick = 96] = "BackTick", t[t.a = 97] = "a", t[t.b = 98] = "b", t[t.c = 99] = "c", t[t.d = 100] = "d", t[t.e = 101] = "e", t[t.f = 102] = "f", t[t.g = 103] = "g", t[t.h = 104] = "h", t[t.i = 105] = "i", t[t.j = 106] = "j", t[t.k = 107] = "k", t[t.l = 108] = "l", t[t.m = 109] = "m", t[t.n = 110] = "n", t[t.o = 111] = "o", t[t.p = 112] = "p", t[t.q = 113] = "q", t[t.r = 114] = "r", t[t.s = 115] = "s", t[t.t = 116] = "t", t[t.u = 117] = "u", t[t.v = 118] = "v", t[t.w = 119] = "w", t[t.x = 120] = "x", t[t.y = 121] = "y", t[t.z = 122] = "z", t[t.OpenCurlyBrace = 123] = "OpenCurlyBrace", t[t.Pipe = 124] = "Pipe", t[t.CloseCurlyBrace = 125] = "CloseCurlyBrace", t[t.Tilde = 126] = "Tilde", t[t.NoBreakSpace = 160] = "NoBreakSpace", t[t.U_Combining_Grave_Accent = 768] = "U_Combining_Grave_Accent", t[t.U_Combining_Acute_Accent = 769] = "U_Combining_Acute_Accent", t[t.U_Combining_Circumflex_Accent = 770] = "U_Combining_Circumflex_Accent", t[t.U_Combining_Tilde = 771] = "U_Combining_Tilde", t[t.U_Combining_Macron = 772] = "U_Combining_Macron", t[t.U_Combining_Overline = 773] = "U_Combining_Overline", t[t.U_Combining_Breve = 774] = "U_Combining_Breve", t[t.U_Combining_Dot_Above = 775] = "U_Combining_Dot_Above", t[t.U_Combining_Diaeresis = 776] = "U_Combining_Diaeresis", t[t.U_Combining_Hook_Above = 777] = "U_Combining_Hook_Above", t[t.U_Combining_Ring_Above = 778] = "U_Combining_Ring_Above", t[t.U_Combining_Double_Acute_Accent = 779] = "U_Combining_Double_Acute_Accent", t[t.U_Combining_Caron = 780] = "U_Combining_Caron", t[t.U_Combining_Vertical_Line_Above = 781] = "U_Combining_Vertical_Line_Above", t[t.U_Combining_Double_Vertical_Line_Above = 782] = "U_Combining_Double_Vertical_Line_Above", t[t.U_Combining_Double_Grave_Accent = 783] = "U_Combining_Double_Grave_Accent", t[t.U_Combining_Candrabindu = 784] = "U_Combining_Candrabindu", t[t.U_Combining_Inverted_Breve = 785] = "U_Combining_Inverted_Breve", t[t.U_Combining_Turned_Comma_Above = 786] = "U_Combining_Turned_Comma_Above", t[t.U_Combining_Comma_Above = 787] = "U_Combining_Comma_Above", t[t.U_Combining_Reversed_Comma_Above = 788] = "U_Combining_Reversed_Comma_Above", t[t.U_Combining_Comma_Above_Right = 789] = "U_Combining_Comma_Above_Right", t[t.U_Combining_Grave_Accent_Below = 790] = "U_Combining_Grave_Accent_Below", t[t.U_Combining_Acute_Accent_Below = 791] = "U_Combining_Acute_Accent_Below", t[t.U_Combining_Left_Tack_Below = 792] = "U_Combining_Left_Tack_Below", t[t.U_Combining_Right_Tack_Below = 793] = "U_Combining_Right_Tack_Below", t[t.U_Combining_Left_Angle_Above = 794] = "U_Combining_Left_Angle_Above", t[t.U_Combining_Horn = 795] = "U_Combining_Horn", t[t.U_Combining_Left_Half_Ring_Below = 796] = "U_Combining_Left_Half_Ring_Below", t[t.U_Combining_Up_Tack_Below = 797] = "U_Combining_Up_Tack_Below", t[t.U_Combining_Down_Tack_Below = 798] = "U_Combining_Down_Tack_Below", t[t.U_Combining_Plus_Sign_Below = 799] = "U_Combining_Plus_Sign_Below", t[t.U_Combining_Minus_Sign_Below = 800] = "U_Combining_Minus_Sign_Below", t[t.U_Combining_Palatalized_Hook_Below = 801] = "U_Combining_Palatalized_Hook_Below", t[t.U_Combining_Retroflex_Hook_Below = 802] = "U_Combining_Retroflex_Hook_Below", t[t.U_Combining_Dot_Below = 803] = "U_Combining_Dot_Below", t[t.U_Combining_Diaeresis_Below = 804] = "U_Combining_Diaeresis_Below", t[t.U_Combining_Ring_Below = 805] = "U_Combining_Ring_Below", t[t.U_Combining_Comma_Below = 806] = "U_Combining_Comma_Below", t[t.U_Combining_Cedilla = 807] = "U_Combining_Cedilla", t[t.U_Combining_Ogonek = 808] = "U_Combining_Ogonek", t[t.U_Combining_Vertical_Line_Below = 809] = "U_Combining_Vertical_Line_Below", t[t.U_Combining_Bridge_Below = 810] = "U_Combining_Bridge_Below", t[t.U_Combining_Inverted_Double_Arch_Below = 811] = "U_Combining_Inverted_Double_Arch_Below", t[t.U_Combining_Caron_Below = 812] = "U_Combining_Caron_Below", t[t.U_Combining_Circumflex_Accent_Below = 813] = "U_Combining_Circumflex_Accent_Below", t[t.U_Combining_Breve_Below = 814] = "U_Combining_Breve_Below", t[t.U_Combining_Inverted_Breve_Below = 815] = "U_Combining_Inverted_Breve_Below", t[t.U_Combining_Tilde_Below = 816] = "U_Combining_Tilde_Below", t[t.U_Combining_Macron_Below = 817] = "U_Combining_Macron_Below", t[t.U_Combining_Low_Line = 818] = "U_Combining_Low_Line", t[t.U_Combining_Double_Low_Line = 819] = "U_Combining_Double_Low_Line", t[t.U_Combining_Tilde_Overlay = 820] = "U_Combining_Tilde_Overlay", t[t.U_Combining_Short_Stroke_Overlay = 821] = "U_Combining_Short_Stroke_Overlay", t[t.U_Combining_Long_Stroke_Overlay = 822] = "U_Combining_Long_Stroke_Overlay", t[t.U_Combining_Short_Solidus_Overlay = 823] = "U_Combining_Short_Solidus_Overlay", t[t.U_Combining_Long_Solidus_Overlay = 824] = "U_Combining_Long_Solidus_Overlay", t[t.U_Combining_Right_Half_Ring_Below = 825] = "U_Combining_Right_Half_Ring_Below", t[t.U_Combining_Inverted_Bridge_Below = 826] = "U_Combining_Inverted_Bridge_Below", t[t.U_Combining_Square_Below = 827] = "U_Combining_Square_Below", t[t.U_Combining_Seagull_Below = 828] = "U_Combining_Seagull_Below", t[t.U_Combining_X_Above = 829] = "U_Combining_X_Above", t[t.U_Combining_Vertical_Tilde = 830] = "U_Combining_Vertical_Tilde", t[t.U_Combining_Double_Overline = 831] = "U_Combining_Double_Overline", t[t.U_Combining_Grave_Tone_Mark = 832] = "U_Combining_Grave_Tone_Mark", t[t.U_Combining_Acute_Tone_Mark = 833] = "U_Combining_Acute_Tone_Mark", t[t.U_Combining_Greek_Perispomeni = 834] = "U_Combining_Greek_Perispomeni", t[t.U_Combining_Greek_Koronis = 835] = "U_Combining_Greek_Koronis", t[t.U_Combining_Greek_Dialytika_Tonos = 836] = "U_Combining_Greek_Dialytika_Tonos", t[t.U_Combining_Greek_Ypogegrammeni = 837] = "U_Combining_Greek_Ypogegrammeni", t[t.U_Combining_Bridge_Above = 838] = "U_Combining_Bridge_Above", t[t.U_Combining_Equals_Sign_Below = 839] = "U_Combining_Equals_Sign_Below", t[t.U_Combining_Double_Vertical_Line_Below = 840] = "U_Combining_Double_Vertical_Line_Below", t[t.U_Combining_Left_Angle_Below = 841] = "U_Combining_Left_Angle_Below", t[t.U_Combining_Not_Tilde_Above = 842] = "U_Combining_Not_Tilde_Above", t[t.U_Combining_Homothetic_Above = 843] = "U_Combining_Homothetic_Above", t[t.U_Combining_Almost_Equal_To_Above = 844] = "U_Combining_Almost_Equal_To_Above", t[t.U_Combining_Left_Right_Arrow_Below = 845] = "U_Combining_Left_Right_Arrow_Below", t[t.U_Combining_Upwards_Arrow_Below = 846] = "U_Combining_Upwards_Arrow_Below", t[t.U_Combining_Grapheme_Joiner = 847] = "U_Combining_Grapheme_Joiner", t[t.U_Combining_Right_Arrowhead_Above = 848] = "U_Combining_Right_Arrowhead_Above", t[t.U_Combining_Left_Half_Ring_Above = 849] = "U_Combining_Left_Half_Ring_Above", t[t.U_Combining_Fermata = 850] = "U_Combining_Fermata", t[t.U_Combining_X_Below = 851] = "U_Combining_X_Below", t[t.U_Combining_Left_Arrowhead_Below = 852] = "U_Combining_Left_Arrowhead_Below", t[t.U_Combining_Right_Arrowhead_Below = 853] = "U_Combining_Right_Arrowhead_Below", t[t.U_Combining_Right_Arrowhead_And_Up_Arrowhead_Below = 854] = "U_Combining_Right_Arrowhead_And_Up_Arrowhead_Below", t[t.U_Combining_Right_Half_Ring_Above = 855] = "U_Combining_Right_Half_Ring_Above", t[t.U_Combining_Dot_Above_Right = 856] = "U_Combining_Dot_Above_Right", t[t.U_Combining_Asterisk_Below = 857] = "U_Combining_Asterisk_Below", t[t.U_Combining_Double_Ring_Below = 858] = "U_Combining_Double_Ring_Below", t[t.U_Combining_Zigzag_Above = 859] = "U_Combining_Zigzag_Above", t[t.U_Combining_Double_Breve_Below = 860] = "U_Combining_Double_Breve_Below", t[t.U_Combining_Double_Breve = 861] = "U_Combining_Double_Breve", t[t.U_Combining_Double_Macron = 862] = "U_Combining_Double_Macron", t[t.U_Combining_Double_Macron_Below = 863] = "U_Combining_Double_Macron_Below", t[t.U_Combining_Double_Tilde = 864] = "U_Combining_Double_Tilde", t[t.U_Combining_Double_Inverted_Breve = 865] = "U_Combining_Double_Inverted_Breve", t[t.U_Combining_Double_Rightwards_Arrow_Below = 866] = "U_Combining_Double_Rightwards_Arrow_Below", t[t.U_Combining_Latin_Small_Letter_A = 867] = "U_Combining_Latin_Small_Letter_A", t[t.U_Combining_Latin_Small_Letter_E = 868] = "U_Combining_Latin_Small_Letter_E", t[t.U_Combining_Latin_Small_Letter_I = 869] = "U_Combining_Latin_Small_Letter_I", t[t.U_Combining_Latin_Small_Letter_O = 870] = "U_Combining_Latin_Small_Letter_O", t[t.U_Combining_Latin_Small_Letter_U = 871] = "U_Combining_Latin_Small_Letter_U", t[t.U_Combining_Latin_Small_Letter_C = 872] = "U_Combining_Latin_Small_Letter_C", t[t.U_Combining_Latin_Small_Letter_D = 873] = "U_Combining_Latin_Small_Letter_D", t[t.U_Combining_Latin_Small_Letter_H = 874] = "U_Combining_Latin_Small_Letter_H", t[t.U_Combining_Latin_Small_Letter_M = 875] = "U_Combining_Latin_Small_Letter_M", t[t.U_Combining_Latin_Small_Letter_R = 876] = "U_Combining_Latin_Small_Letter_R", t[t.U_Combining_Latin_Small_Letter_T = 877] = "U_Combining_Latin_Small_Letter_T", t[t.U_Combining_Latin_Small_Letter_V = 878] = "U_Combining_Latin_Small_Letter_V", t[t.U_Combining_Latin_Small_Letter_X = 879] = "U_Combining_Latin_Small_Letter_X", t[t.LINE_SEPARATOR = 8232] = "LINE_SEPARATOR", t[t.PARAGRAPH_SEPARATOR = 8233] = "PARAGRAPH_SEPARATOR", t[t.NEXT_LINE = 133] = "NEXT_LINE", t[t.U_CIRCUMFLEX = 94] = "U_CIRCUMFLEX", t[t.U_GRAVE_ACCENT = 96] = "U_GRAVE_ACCENT", t[t.U_DIAERESIS = 168] = "U_DIAERESIS", t[t.U_MACRON = 175] = "U_MACRON", t[t.U_ACUTE_ACCENT = 180] = "U_ACUTE_ACCENT", t[t.U_CEDILLA = 184] = "U_CEDILLA", t[t.U_MODIFIER_LETTER_LEFT_ARROWHEAD = 706] = "U_MODIFIER_LETTER_LEFT_ARROWHEAD", t[t.U_MODIFIER_LETTER_RIGHT_ARROWHEAD = 707] = "U_MODIFIER_LETTER_RIGHT_ARROWHEAD", t[t.U_MODIFIER_LETTER_UP_ARROWHEAD = 708] = "U_MODIFIER_LETTER_UP_ARROWHEAD", t[t.U_MODIFIER_LETTER_DOWN_ARROWHEAD = 709] = "U_MODIFIER_LETTER_DOWN_ARROWHEAD", t[t.U_MODIFIER_LETTER_CENTRED_RIGHT_HALF_RING = 722] = "U_MODIFIER_LETTER_CENTRED_RIGHT_HALF_RING", t[t.U_MODIFIER_LETTER_CENTRED_LEFT_HALF_RING = 723] = "U_MODIFIER_LETTER_CENTRED_LEFT_HALF_RING", t[t.U_MODIFIER_LETTER_UP_TACK = 724] = "U_MODIFIER_LETTER_UP_TACK", t[t.U_MODIFIER_LETTER_DOWN_TACK = 725] = "U_MODIFIER_LETTER_DOWN_TACK", t[t.U_MODIFIER_LETTER_PLUS_SIGN = 726] = "U_MODIFIER_LETTER_PLUS_SIGN", t[t.U_MODIFIER_LETTER_MINUS_SIGN = 727] = "U_MODIFIER_LETTER_MINUS_SIGN", t[t.U_BREVE = 728] = "U_BREVE", t[t.U_DOT_ABOVE = 729] = "U_DOT_ABOVE", t[t.U_RING_ABOVE = 730] = "U_RING_ABOVE", t[t.U_OGONEK = 731] = "U_OGONEK", t[t.U_SMALL_TILDE = 732] = "U_SMALL_TILDE", t[t.U_DOUBLE_ACUTE_ACCENT = 733] = "U_DOUBLE_ACUTE_ACCENT", t[t.U_MODIFIER_LETTER_RHOTIC_HOOK = 734] = "U_MODIFIER_LETTER_RHOTIC_HOOK", t[t.U_MODIFIER_LETTER_CROSS_ACCENT = 735] = "U_MODIFIER_LETTER_CROSS_ACCENT", t[t.U_MODIFIER_LETTER_EXTRA_HIGH_TONE_BAR = 741] = "U_MODIFIER_LETTER_EXTRA_HIGH_TONE_BAR", t[t.U_MODIFIER_LETTER_HIGH_TONE_BAR = 742] = "U_MODIFIER_LETTER_HIGH_TONE_BAR", t[t.U_MODIFIER_LETTER_MID_TONE_BAR = 743] = "U_MODIFIER_LETTER_MID_TONE_BAR", t[t.U_MODIFIER_LETTER_LOW_TONE_BAR = 744] = "U_MODIFIER_LETTER_LOW_TONE_BAR", t[t.U_MODIFIER_LETTER_EXTRA_LOW_TONE_BAR = 745] = "U_MODIFIER_LETTER_EXTRA_LOW_TONE_BAR", t[t.U_MODIFIER_LETTER_YIN_DEPARTING_TONE_MARK = 746] = "U_MODIFIER_LETTER_YIN_DEPARTING_TONE_MARK", t[t.U_MODIFIER_LETTER_YANG_DEPARTING_TONE_MARK = 747] = "U_MODIFIER_LETTER_YANG_DEPARTING_TONE_MARK", t[t.U_MODIFIER_LETTER_UNASPIRATED = 749] = "U_MODIFIER_LETTER_UNASPIRATED", t[t.U_MODIFIER_LETTER_LOW_DOWN_ARROWHEAD = 751] = "U_MODIFIER_LETTER_LOW_DOWN_ARROWHEAD", t[t.U_MODIFIER_LETTER_LOW_UP_ARROWHEAD = 752] = "U_MODIFIER_LETTER_LOW_UP_ARROWHEAD", t[t.U_MODIFIER_LETTER_LOW_LEFT_ARROWHEAD = 753] = "U_MODIFIER_LETTER_LOW_LEFT_ARROWHEAD", t[t.U_MODIFIER_LETTER_LOW_RIGHT_ARROWHEAD = 754] = "U_MODIFIER_LETTER_LOW_RIGHT_ARROWHEAD", t[t.U_MODIFIER_LETTER_LOW_RING = 755] = "U_MODIFIER_LETTER_LOW_RING", t[t.U_MODIFIER_LETTER_MIDDLE_GRAVE_ACCENT = 756] = "U_MODIFIER_LETTER_MIDDLE_GRAVE_ACCENT", t[t.U_MODIFIER_LETTER_MIDDLE_DOUBLE_GRAVE_ACCENT = 757] = "U_MODIFIER_LETTER_MIDDLE_DOUBLE_GRAVE_ACCENT", t[t.U_MODIFIER_LETTER_MIDDLE_DOUBLE_ACUTE_ACCENT = 758] = "U_MODIFIER_LETTER_MIDDLE_DOUBLE_ACUTE_ACCENT", t[t.U_MODIFIER_LETTER_LOW_TILDE = 759] = "U_MODIFIER_LETTER_LOW_TILDE", t[t.U_MODIFIER_LETTER_RAISED_COLON = 760] = "U_MODIFIER_LETTER_RAISED_COLON", t[t.U_MODIFIER_LETTER_BEGIN_HIGH_TONE = 761] = "U_MODIFIER_LETTER_BEGIN_HIGH_TONE", t[t.U_MODIFIER_LETTER_END_HIGH_TONE = 762] = "U_MODIFIER_LETTER_END_HIGH_TONE", t[t.U_MODIFIER_LETTER_BEGIN_LOW_TONE = 763] = "U_MODIFIER_LETTER_BEGIN_LOW_TONE", t[t.U_MODIFIER_LETTER_END_LOW_TONE = 764] = "U_MODIFIER_LETTER_END_LOW_TONE", t[t.U_MODIFIER_LETTER_SHELF = 765] = "U_MODIFIER_LETTER_SHELF", t[t.U_MODIFIER_LETTER_OPEN_SHELF = 766] = "U_MODIFIER_LETTER_OPEN_SHELF", t[t.U_MODIFIER_LETTER_LOW_LEFT_ARROW = 767] = "U_MODIFIER_LETTER_LOW_LEFT_ARROW", t[t.U_GREEK_LOWER_NUMERAL_SIGN = 885] = "U_GREEK_LOWER_NUMERAL_SIGN", t[t.U_GREEK_TONOS = 900] = "U_GREEK_TONOS", t[t.U_GREEK_DIALYTIKA_TONOS = 901] = "U_GREEK_DIALYTIKA_TONOS", t[t.U_GREEK_KORONIS = 8125] = "U_GREEK_KORONIS", t[t.U_GREEK_PSILI = 8127] = "U_GREEK_PSILI", t[t.U_GREEK_PERISPOMENI = 8128] = "U_GREEK_PERISPOMENI", t[t.U_GREEK_DIALYTIKA_AND_PERISPOMENI = 8129] = "U_GREEK_DIALYTIKA_AND_PERISPOMENI", t[t.U_GREEK_PSILI_AND_VARIA = 8141] = "U_GREEK_PSILI_AND_VARIA", t[t.U_GREEK_PSILI_AND_OXIA = 8142] = "U_GREEK_PSILI_AND_OXIA", t[t.U_GREEK_PSILI_AND_PERISPOMENI = 8143] = "U_GREEK_PSILI_AND_PERISPOMENI", t[t.U_GREEK_DASIA_AND_VARIA = 8157] = "U_GREEK_DASIA_AND_VARIA", t[t.U_GREEK_DASIA_AND_OXIA = 8158] = "U_GREEK_DASIA_AND_OXIA", t[t.U_GREEK_DASIA_AND_PERISPOMENI = 8159] = "U_GREEK_DASIA_AND_PERISPOMENI", t[t.U_GREEK_DIALYTIKA_AND_VARIA = 8173] = "U_GREEK_DIALYTIKA_AND_VARIA", t[t.U_GREEK_DIALYTIKA_AND_OXIA = 8174] = "U_GREEK_DIALYTIKA_AND_OXIA", t[t.U_GREEK_VARIA = 8175] = "U_GREEK_VARIA", t[t.U_GREEK_OXIA = 8189] = "U_GREEK_OXIA", t[t.U_GREEK_DASIA = 8190] = "U_GREEK_DASIA", t[t.U_IDEOGRAPHIC_FULL_STOP = 12290] = "U_IDEOGRAPHIC_FULL_STOP", t[t.U_LEFT_CORNER_BRACKET = 12300] = "U_LEFT_CORNER_BRACKET", t[t.U_RIGHT_CORNER_BRACKET = 12301] = "U_RIGHT_CORNER_BRACKET", t[t.U_LEFT_BLACK_LENTICULAR_BRACKET = 12304] = "U_LEFT_BLACK_LENTICULAR_BRACKET", t[t.U_RIGHT_BLACK_LENTICULAR_BRACKET = 12305] = "U_RIGHT_BLACK_LENTICULAR_BRACKET", t[t.U_OVERLINE = 8254] = "U_OVERLINE", t[t.UTF8_BOM = 65279] = "UTF8_BOM", t[t.U_FULLWIDTH_SEMICOLON = 65307] = "U_FULLWIDTH_SEMICOLON", t[t.U_FULLWIDTH_COMMA = 65292] = "U_FULLWIDTH_COMMA", t))(li || {});
    }
  });
function TDo(...t) {
  switch (t.length) {
    case 1:
      return D(1839, null, t[0]);
    case 2:
      return D(1840, null, t[0], t[1]);
    case 3:
      return D(1841, null, t[0], t[1], t[2]);
    default:
      return;
  }
}
var Kfd,
  Yfd,
  Byr,
  smn,
  FQy = L({
    "scanner.js"() {
      "use strict";

      E(), T0(), bi(), Lt(), Kfd = D(1842, null), Yfd = D(1843, null), Byr = class fgu {
        constructor() {
          this._input = "", this._start = 0, this._current = 0, this._tokens = [], this._errors = [], this.stringRe = /[a-zA-Z0-9_<>\-\./\\:\*\?\+\[\]\^,#@;"%\$\p{L}-]+/uy;
        }
        static getLexeme(e) {
          switch (e.type) {
            case 0:
              return "(";
            case 1:
              return ")";
            case 2:
              return "!";
            case 3:
              return e.isTripleEq ? "===" : "==";
            case 4:
              return e.isTripleEq ? "!==" : "!=";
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
              return e.lexeme;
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
              return e.lexeme;
            case 18:
              return e.lexeme;
            case 19:
              return e.lexeme;
            case 20:
              return "EOF";
            default:
              throw EPo(`unhandled token type: ${JSON.stringify(e)}; have you forgotten to add a case?`);
          }
        }
        get errors() {
          return this._errors;
        }
        reset(e) {
          return this._input = e, this._start = 0, this._current = 0, this._tokens = [], this._errors = [], this;
        }
        scan() {
          for (; !this._isAtEnd();) switch (this._start = this._current, this._advance()) {
            case li.OpenParen:
              this._addToken(0);
              break;
            case li.CloseParen:
              this._addToken(1);
              break;
            case li.ExclamationMark:
              if (this._match(li.Equals)) {
                const n = this._match(li.Equals);
                this._tokens.push({
                  type: 4,
                  offset: this._start,
                  isTripleEq: n
                });
              } else this._addToken(2);
              break;
            case li.SingleQuote:
              this._quotedString();
              break;
            case li.Slash:
              this._regex();
              break;
            case li.Equals:
              if (this._match(li.Equals)) {
                const n = this._match(li.Equals);
                this._tokens.push({
                  type: 3,
                  offset: this._start,
                  isTripleEq: n
                });
              } else this._match(li.Tilde) ? this._addToken(9) : this._error(TDo("==", "=~"));
              break;
            case li.LessThan:
              this._addToken(this._match(li.Equals) ? 6 : 5);
              break;
            case li.GreaterThan:
              this._addToken(this._match(li.Equals) ? 8 : 7);
              break;
            case li.Ampersand:
              this._match(li.Ampersand) ? this._addToken(15) : this._error(TDo("&&"));
              break;
            case li.Pipe:
              this._match(li.Pipe) ? this._addToken(16) : this._error(TDo("||"));
              break;
            case li.Space:
            case li.CarriageReturn:
            case li.Tab:
            case li.LineFeed:
            case li.NoBreakSpace:
              break;
            default:
              this._string();
          }
          return this._start = this._current, this._addToken(20), Array.from(this._tokens);
        }
        _match(e) {
          return this._isAtEnd() || this._input.charCodeAt(this._current) !== e ? !1 : (this._current++, !0);
        }
        _advance() {
          return this._input.charCodeAt(this._current++);
        }
        _peek() {
          return this._isAtEnd() ? li.Null : this._input.charCodeAt(this._current);
        }
        _addToken(e) {
          this._tokens.push({
            type: e,
            offset: this._start
          });
        }
        _error(e) {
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
            additionalInfo: e
          }), this._tokens.push(r);
        }
        _string() {
          this.stringRe.lastIndex = this._start;
          const e = this.stringRe.exec(this._input);
          if (e) {
            this._current = this._start + e[0].length;
            const n = this._input.substring(this._start, this._current),
              i = fgu._keywords.get(n);
            i ? this._addToken(i) : this._tokens.push({
              type: 17,
              lexeme: n,
              offset: this._start
            });
          }
        }
        _quotedString() {
          for (; this._peek() !== li.SingleQuote && !this._isAtEnd();) this._advance();
          if (this._isAtEnd()) {
            this._error(Kfd);
            return;
          }
          this._advance(), this._tokens.push({
            type: 18,
            lexeme: this._input.substring(this._start + 1, this._current - 1),
            offset: this._start + 1
          });
        }
        _regex() {
          let e = this._current,
            n = !1,
            i = !1;
          for (;;) {
            if (e >= this._input.length) {
              this._current = e, this._error(Yfd);
              return;
            }
            const s = this._input.charCodeAt(e);
            if (n) n = !1;else if (s === li.Slash && !i) {
              e++;
              break;
            } else s === li.OpenSquareBracket ? i = !0 : s === li.Backslash ? n = !0 : s === li.CloseSquareBracket && (i = !1);
            e++;
          }
          for (; e < this._input.length && fgu._regexFlags.has(this._input.charCodeAt(e));) e++;
          this._current = e;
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
      }, Byr._regexFlags = new Set(["i", "g", "s", "m", "y", "u"].map(t => t.charCodeAt(0))), Byr._keywords = new Map([["not", 14], ["in", 13], ["false", 12], ["true", 11]]), smn = Byr;
    }
  });
function BQy(t, e) {
  return omn.has(t) && (console.warn(`A context key function with id '${t}' is already registered. Function collisions can lead to unexpected behavior.`), omn.delete(t)), omn.set(t, e), {
    dispose: () => {
      omn.delete(t);
    }
  };
}
function Xfd(t) {
  return omn.get(t);
}
function UQy(t, e) {
  const n = Rj.get(t);
  if (n !== void 0) {
    if (n === e) return;
    throw _S("contextkey.setConstant(k, v) invoked with conflicting value for already set constant `k`");
  }
  Rj.set(t, e);
}
function jQy(t, e) {
  const n = t ? t.substituteConstants() : void 0,
    i = e ? e.substituteConstants() : void 0;
  return !n && !i ? !0 : !n || !i ? !1 : n.equals(i);
}
function $ei(t, e) {
  return t.cmp(e);
}
function Uyr(t, e) {
  if (typeof t == "string") {
    const n = parseFloat(t);
    isNaN(n) || (t = n);
  }
  return typeof t == "string" || typeof t == "number" ? e(t) : xte.INSTANCE;
}
function Qfd(t) {
  let e = null;
  for (let n = 0, i = t.length; n < i; n++) {
    const r = t[n].substituteConstants();
    if (t[n] !== r && e === null) {
      e = [];
      for (let s = 0; s < n; s++) e[s] = t[s];
    }
    e !== null && (e[n] = r);
  }
  return e === null ? t : e;
}
function EDo(t, e) {
  return t < e ? -1 : t > e ? 1 : 0;
}
function h9t(t, e, n, i) {
  return t < n ? -1 : t > n ? 1 : e < i ? -1 : e > i ? 1 : 0;
}
function IDo(t, e) {
  if (t.type === 0 || e.type === 1) return !0;
  if (t.type === 9) return e.type === 9 ? Zfd(t.expr, e.expr) : !1;
  if (e.type === 9) {
    for (const n of e.expr) if (IDo(t, n)) return !0;
    return !1;
  }
  if (t.type === 6) {
    if (e.type === 6) return Zfd(e.expr, t.expr);
    for (const n of t.expr) if (IDo(n, e)) return !0;
    return !1;
  }
  return t.equals(e);
}
function Zfd(t, e) {
  let n = 0,
    i = 0;
  for (; n < t.length && i < e.length;) {
    const r = t[n].cmp(e[i]);
    if (r < 0) return !1;
    r === 0 && n++, i++;
  }
  return n === t.length;
}
function Jfd(t) {
  return t.type === 9 ? t.expr : [t];
}