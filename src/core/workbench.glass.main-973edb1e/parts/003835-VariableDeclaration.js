var xhu = class extends at {
  constructor(t, e, n) {
    super(), this._contextKeyService = t, this._layoutService = e, this._configurationService = n, this._accessibilitySupport = 0, this._onDidChangeScreenReaderOptimized = this._register(new Ze()), this._onDidChangeReducedMotion = this._register(new Ze()), this._onDidChangeLinkUnderline = this._register(new Ze()), this._accessibilityModeEnabledContext = y4.bindTo(this._contextKeyService);
    const i = () => this._accessibilityModeEnabledContext.set(this.isScreenReaderOptimized());
    this._register(this._configurationService.onDidChangeConfiguration(s => {
      s.affectsConfiguration("editor.accessibilitySupport") && (i(), this._onDidChangeScreenReaderOptimized.fire()), s.affectsConfiguration("workbench.reduceMotion") && (this._configMotionReduced = this._configurationService.getValue("workbench.reduceMotion"), this._onDidChangeReducedMotion.fire());
    })), i(), this._register(this.onDidChangeScreenReaderOptimized(() => i()));
    const r = Ut.matchMedia("(prefers-reduced-motion: reduce)");
    this._systemMotionReduced = r.matches, this._configMotionReduced = this._configurationService.getValue("workbench.reduceMotion"), this._linkUnderlinesEnabled = this._configurationService.getValue("accessibility.underlineLinks"), this.initReducedMotionListeners(r), this.initLinkUnderlineListeners();
  }
  initReducedMotionListeners(t) {
    this._register(si(t, "change", () => {
      this._systemMotionReduced = t.matches, this._configMotionReduced === "auto" && this._onDidChangeReducedMotion.fire();
    }));
    const e = () => {
      const n = this.isMotionReduced();
      this._layoutService.mainContainer.classList.toggle("reduce-motion", n), this._layoutService.mainContainer.classList.toggle("enable-motion", !n);
    };
    e(), this._register(this.onDidChangeReducedMotion(() => e()));
  }
  initLinkUnderlineListeners() {
    this._register(this._configurationService.onDidChangeConfiguration(e => {
      if (e.affectsConfiguration("accessibility.underlineLinks")) {
        const n = this._configurationService.getValue("accessibility.underlineLinks");
        this._linkUnderlinesEnabled = n, this._onDidChangeLinkUnderline.fire();
      }
    }));
    const t = () => {
      const e = this._linkUnderlinesEnabled;
      this._layoutService.mainContainer.classList.toggle("underline-links", e);
    };
    t(), this._register(this.onDidChangeLinkUnderlines(() => t()));
  }
  onDidChangeLinkUnderlines(t) {
    return this._onDidChangeLinkUnderline.event(t);
  }
  get onDidChangeScreenReaderOptimized() {
    return this._onDidChangeScreenReaderOptimized.event;
  }
  isScreenReaderOptimized() {
    const t = this._configurationService.getValue("editor.accessibilitySupport");
    return t === "on" || t === "auto" && this._accessibilitySupport === 2;
  }
  get onDidChangeReducedMotion() {
    return this._onDidChangeReducedMotion.event;
  }
  isMotionReduced() {
    const t = this._configMotionReduced;
    return t === "on" || t === "auto" && this._systemMotionReduced;
  }
  alwaysUnderlineAccessKeys() {
    return Promise.resolve(!1);
  }
  getAccessibilitySupport() {
    return this._accessibilitySupport;
  }
  setAccessibilitySupport(t) {
    this._accessibilitySupport !== t && (this._accessibilitySupport = t, this._onDidChangeScreenReaderOptimized.fire());
  }
  alert(t) {
    R8(t);
  }
  status(t) {
    nhe(t);
  }
};
xhu = Ae([F(0, Dr), F(1, WI), F(2, fi)], xhu), Un(), mMe(), sa(), ED();
var Ahu = class extends xhu {
  constructor(t, e, n, i, r) {
    super(e, i, n), this.nativeHostService = r, this.shouldAlwaysUnderlineAccessKeys = void 0, this.setAccessibilitySupport(t.window.accessibilitySupport ? 2 : 1);
  }
  async alwaysUnderlineAccessKeys() {
    if (!La) return !1;
    if (typeof this.shouldAlwaysUnderlineAccessKeys != "boolean") {
      const t = await this.nativeHostService.windowsGetStringRegKey("HKEY_CURRENT_USER", "Control Panel\\Accessibility\\Keyboard Preference", "On");
      this.shouldAlwaysUnderlineAccessKeys = t === "1";
    }
    return this.shouldAlwaysUnderlineAccessKeys;
  }
  setAccessibilitySupport(t) {
    super.setAccessibilitySupport(t);
  }
};
Ahu = Ae([F(0, wb), F(1, Dr), F(2, fi), F(3, WI), F(4, Ah)], Ahu), Cn(Q1, Ahu, 1);
var Wer = class {
  constructor(t, e, n) {
    const i = () => {
      e.isScreenReaderOptimized() && t.write(n.argvResource, [{
        path: ["force-renderer-accessibility"],
        value: !0
      }], !0);
    };
    i(), e.onDidChangeScreenReaderOptimized(i);
  }
};
Wer.ID = "workbench.contrib.linuxAccessibility", Wer = Ae([F(0, aTe), F(1, Q1), F(2, wb)], Wer), n_ && Wo(Wer.ID, Wer, Ho.BlockRestore), E(), Ve(), qt(), Ri(), E();
var U7x = class {
  constructor(t) {
    this._eventCache = new Map(), this._actual = t, this._cache = new Map();
  }
  dumpDebugInfo() {
    return this._actual.dumpDebugInfo();
  }
  resolveKeyboardEvent(t) {
    const e = t.keyCode << 5 | (t.ctrlKey ? 1 : 0) | (t.shiftKey ? 2 : 0) | (t.altKey ? 4 : 0) | (t.metaKey ? 8 : 0) | (t.altGraphKey ? 16 : 0);
    let n = this._eventCache.get(t.code);
    n || (n = new Map(), this._eventCache.set(t.code, n));
    let i = n.get(e);
    return i || (i = this._actual.resolveKeyboardEvent(t), n.set(e, i)), i;
  }
  resolveKeybinding(t) {
    const e = t.getHashCode(),
      n = this._cache.get(e);
    if (!n) {
      const i = this._actual.resolveKeybinding(t);
      return this._cache.set(e, i), i;
    }
    return n;
  }
};
E(), Jke(), E(), Oa(), Jke(), Ri();
var j7x = class bbu extends RVc {
    constructor(e, n) {
      super(n, e);
    }
    _keyCodeToUILabel(e) {
      if (this._os === Ju.Macintosh) switch (e) {
        case Xe.LeftArrow:
          return "\u2190";
        case Xe.UpArrow:
          return "\u2191";
        case Xe.RightArrow:
          return "\u2192";
        case Xe.DownArrow:
          return "\u2193";
      }
      return D6.toString(e);
    }
    _getLabel(e) {
      return e.isDuplicateModifierCase() ? "" : this._keyCodeToUILabel(e.keyCode);
    }
    _getAriaLabel(e) {
      return e.isDuplicateModifierCase() ? "" : D6.toString(e.keyCode);
    }
    _getElectronAccelerator(e) {
      return D6.toElectronAccelerator(e.keyCode);
    }
    _getUserSettingsLabel(e) {
      if (e.isDuplicateModifierCase()) return "";
      const n = D6.toUserSettingsUS(e.keyCode);
      return n && n.toLowerCase();
    }
    _isWYSIWYG() {
      return !0;
    }
    _getChordDispatch(e) {
      return bbu.getDispatchStr(e);
    }
    static getDispatchStr(e) {
      if (e.isModifierKey()) return null;
      let n = "";
      return e.ctrlKey && (n += "ctrl+"), e.shiftKey && (n += "shift+"), e.altKey && (n += "alt+"), e.metaKey && (n += "meta+"), n += D6.toString(e.keyCode), n;
    }
    _getSingleModifierChordDispatch(e) {
      return e.keyCode === Xe.Ctrl && !e.shiftKey && !e.altKey && !e.metaKey ? "ctrl" : e.keyCode === Xe.Shift && !e.ctrlKey && !e.altKey && !e.metaKey ? "shift" : e.keyCode === Xe.Alt && !e.ctrlKey && !e.shiftKey && !e.metaKey ? "alt" : e.keyCode === Xe.Meta && !e.ctrlKey && !e.shiftKey && !e.altKey ? "meta" : null;
    }
    static _scanCodeToKeyCode(e) {
      const n = Jse[e];
      if (n !== Xe.DependsOnKbLayout) return n;
      switch (e) {
        case pl.KeyA:
          return Xe.KeyA;
        case pl.KeyB:
          return Xe.KeyB;
        case pl.KeyC:
          return Xe.KeyC;
        case pl.KeyD:
          return Xe.KeyD;
        case pl.KeyE:
          return Xe.KeyE;
        case pl.KeyF:
          return Xe.KeyF;
        case pl.KeyG:
          return Xe.KeyG;
        case pl.KeyH:
          return Xe.KeyH;
        case pl.KeyI:
          return Xe.KeyI;
        case pl.KeyJ:
          return Xe.KeyJ;
        case pl.KeyK:
          return Xe.KeyK;
        case pl.KeyL:
          return Xe.KeyL;
        case pl.KeyM:
          return Xe.KeyM;
        case pl.KeyN:
          return Xe.KeyN;
        case pl.KeyO:
          return Xe.KeyO;
        case pl.KeyP:
          return Xe.KeyP;
        case pl.KeyQ:
          return Xe.KeyQ;
        case pl.KeyR:
          return Xe.KeyR;
        case pl.KeyS:
          return Xe.KeyS;
        case pl.KeyT:
          return Xe.KeyT;
        case pl.KeyU:
          return Xe.KeyU;
        case pl.KeyV:
          return Xe.KeyV;
        case pl.KeyW:
          return Xe.KeyW;
        case pl.KeyX:
          return Xe.KeyX;
        case pl.KeyY:
          return Xe.KeyY;
        case pl.KeyZ:
          return Xe.KeyZ;
        case pl.Digit1:
          return Xe.Digit1;
        case pl.Digit2:
          return Xe.Digit2;
        case pl.Digit3:
          return Xe.Digit3;
        case pl.Digit4:
          return Xe.Digit4;
        case pl.Digit5:
          return Xe.Digit5;
        case pl.Digit6:
          return Xe.Digit6;
        case pl.Digit7:
          return Xe.Digit7;
        case pl.Digit8:
          return Xe.Digit8;
        case pl.Digit9:
          return Xe.Digit9;
        case pl.Digit0:
          return Xe.Digit0;
        case pl.Minus:
          return Xe.Minus;
        case pl.Equal:
          return Xe.Equal;
        case pl.BracketLeft:
          return Xe.BracketLeft;
        case pl.BracketRight:
          return Xe.BracketRight;
        case pl.Backslash:
          return Xe.Backslash;
        case pl.IntlHash:
          return Xe.Unknown;
        case pl.Semicolon:
          return Xe.Semicolon;
        case pl.Quote:
          return Xe.Quote;
        case pl.Backquote:
          return Xe.Backquote;
        case pl.Comma:
          return Xe.Comma;
        case pl.Period:
          return Xe.Period;
        case pl.Slash:
          return Xe.Slash;
        case pl.IntlBackslash:
          return Xe.IntlBackslash;
      }
      return Xe.Unknown;
    }
    static _toKeyCodeChord(e) {
      if (!e) return null;
      if (e instanceof eoe) return e;
      const n = this._scanCodeToKeyCode(e.scanCode);
      return n === Xe.Unknown ? null : new eoe(e.ctrlKey, e.shiftKey, e.altKey, e.metaKey, n);
    }
    static resolveKeybinding(e, n) {
      const i = gYs(e.chords.map(r => this._toKeyCodeChord(r)));
      return i.length > 0 ? [new bbu(i, n)] : [];
    }
  },
  Rhu = class {
    constructor(t, e) {
      this._mapAltGrToCtrlAlt = t, this._OS = e;
    }
    dumpDebugInfo() {
      return "FallbackKeyboardMapper dispatching on keyCode";
    }
    resolveKeyboardEvent(t) {
      const e = t.ctrlKey || this._mapAltGrToCtrlAlt && t.altGraphKey,
        n = t.altKey || this._mapAltGrToCtrlAlt && t.altGraphKey,
        i = new eoe(e, t.shiftKey, n, t.metaKey, t.keyCode);
      return this.resolveKeybinding(new a7t([i]))[0];
    }
    resolveKeybinding(t) {
      return j7x.resolveKeybinding(t, this._OS);
    }
  };
E(), T0(), Oa(), Jke(), Ri();
var Ger = [],
  Fiy = class extends RVc {
    constructor(t, e, n) {
      super(e, n), this._mapper = t;
    }
    _getLabel(t) {
      return this._mapper.getUILabelForScanCodeChord(t);
    }
    _getAriaLabel(t) {
      return this._mapper.getAriaLabelForScanCodeChord(t);
    }
    _getElectronAccelerator(t) {
      return this._mapper.getElectronAcceleratorLabelForScanCodeChord(t);
    }
    _getUserSettingsLabel(t) {
      return this._mapper.getUserSettingsLabelForScanCodeChord(t);
    }
    _isWYSIWYG(t) {
      if (!t || Jse[t.scanCode] !== Xe.DependsOnKbLayout) return !0;
      const e = this._mapper.getAriaLabelForScanCodeChord(t),
        n = this._mapper.getUserSettingsLabelForScanCodeChord(t);
      return !e && !n ? !0 : !e || !n ? !1 : e.toLowerCase() === n.toLowerCase();
    }
    _getChordDispatch(t) {
      return this._mapper.getDispatchStrForScanCodeChord(t);
    }
    _getSingleModifierChordDispatch(t) {
      return (t.scanCode === pl.ControlLeft || t.scanCode === pl.ControlRight) && !t.shiftKey && !t.altKey && !t.metaKey ? "ctrl" : (t.scanCode === pl.AltLeft || t.scanCode === pl.AltRight) && !t.ctrlKey && !t.shiftKey && !t.metaKey ? "alt" : (t.scanCode === pl.ShiftLeft || t.scanCode === pl.ShiftRight) && !t.ctrlKey && !t.altKey && !t.metaKey ? "shift" : (t.scanCode === pl.MetaLeft || t.scanCode === pl.MetaRight) && !t.ctrlKey && !t.shiftKey && !t.altKey ? "meta" : null;
    }
  },
  qer = class {
    constructor(t, e, n, i) {
      this.ctrlKey = t, this.shiftKey = e, this.altKey = n, this.scanCode = i;
    }
    toString() {
      return `${this.ctrlKey ? "Ctrl+" : ""}${this.shiftKey ? "Shift+" : ""}${this.altKey ? "Alt+" : ""}${Ute.toString(this.scanCode)}`;
    }
    equals(t) {
      return this.ctrlKey === t.ctrlKey && this.shiftKey === t.shiftKey && this.altKey === t.altKey && this.scanCode === t.scanCode;
    }
    getProducedCharCode(t) {
      return t ? this.ctrlKey && this.shiftKey && this.altKey ? t.withShiftAltGr : this.ctrlKey && this.altKey ? t.withAltGr : this.shiftKey ? t.withShift : t.value : "";
    }
    getProducedChar(t) {
      const e = Biy.getCharCode(this.getProducedCharCode(t));
      return e === 0 ? " --- " : e >= li.U_Combining_Grave_Accent && e <= li.U_Combining_Latin_Small_Letter_X ? "U+" + e.toString(16) : "  " + String.fromCharCode(e) + "  ";
    }
  },
  Phu = class {
    constructor(t, e, n, i) {
      this.ctrlKey = t, this.shiftKey = e, this.altKey = n, this.keyCode = i;
    }
    toString() {
      return `${this.ctrlKey ? "Ctrl+" : ""}${this.shiftKey ? "Shift+" : ""}${this.altKey ? "Alt+" : ""}${D6.toString(this.keyCode)}`;
    }
  },
  $7x = class {
    constructor() {
      this._scanCodeToKeyCode = [], this._keyCodeToScanCode = [], this._scanCodeToKeyCode = [], this._keyCodeToScanCode = [];
    }
    registrationComplete() {
      this._moveToEnd(pl.IntlHash), this._moveToEnd(pl.IntlBackslash);
    }
    _moveToEnd(t) {
      for (let e = 0; e < 8; e++) {
        const n = this._scanCodeToKeyCode[(t << 3) + e];
        if (n) for (let i = 0, r = n.length; i < r; i++) {
          const s = this._keyCodeToScanCode[n[i]];
          if (s.length !== 1) for (let o = 0, a = s.length; o < a; o++) {
            const l = s[o];
            if (l >>> 3 === t) {
              for (let u = o + 1; u < a; u++) s[u - 1] = s[u];
              s[a - 1] = l;
            }
          }
        }
      }
    }
    registerIfUnknown(t, e) {
      if (e.keyCode === Xe.Unknown) return;
      const n = this._encodeScanCodeCombo(t),
        i = this._encodeKeyCodeCombo(e),
        r = e.keyCode >= Xe.Digit0 && e.keyCode <= Xe.Digit9,
        s = e.keyCode >= Xe.KeyA && e.keyCode <= Xe.KeyZ,
        o = this._scanCodeToKeyCode[n];
      if (r || s) {
        if (o) {
          for (let a = 0, l = o.length; a < l; a++) if (o[a] === i) return;
        }
      } else if (o && o.length !== 0) return;
      this._scanCodeToKeyCode[n] = this._scanCodeToKeyCode[n] || [], this._scanCodeToKeyCode[n].unshift(i), this._keyCodeToScanCode[i] = this._keyCodeToScanCode[i] || [], this._keyCodeToScanCode[i].unshift(n);
    }
    lookupKeyCodeCombo(t) {
      const e = this._encodeKeyCodeCombo(t),
        n = this._keyCodeToScanCode[e];
      if (!n || n.length === 0) return [];
      const i = [];
      for (let r = 0, s = n.length; r < s; r++) {
        const o = n[r],
          a = !!(o & 1),
          l = !!(o & 2),
          c = !!(o & 4),
          u = o >>> 3;
        i[r] = new qer(a, l, c, u);
      }
      return i;
    }
    lookupScanCodeCombo(t) {
      const e = this._encodeScanCodeCombo(t),
        n = this._scanCodeToKeyCode[e];
      if (!n || n.length === 0) return [];
      const i = [];
      for (let r = 0, s = n.length; r < s; r++) {
        const o = n[r],
          a = !!(o & 1),
          l = !!(o & 2),
          c = !!(o & 4),
          u = o >>> 3;
        i[r] = new Phu(a, l, c, u);
      }
      return i;
    }
    guessStableKeyCode(t) {
      if (t >= pl.Digit1 && t <= pl.Digit0) switch (t) {
        case pl.Digit1:
          return Xe.Digit1;
        case pl.Digit2:
          return Xe.Digit2;
        case pl.Digit3:
          return Xe.Digit3;
        case pl.Digit4:
          return Xe.Digit4;
        case pl.Digit5:
          return Xe.Digit5;
        case pl.Digit6:
          return Xe.Digit6;
        case pl.Digit7:
          return Xe.Digit7;
        case pl.Digit8:
          return Xe.Digit8;
        case pl.Digit9:
          return Xe.Digit9;
        case pl.Digit0:
          return Xe.Digit0;
      }
      const e = this.lookupScanCodeCombo(new qer(!1, !1, !1, t)),
        n = this.lookupScanCodeCombo(new qer(!1, !0, !1, t));
      if (e.length === 1 && n.length === 1) {
        const i = e[0].shiftKey,
          r = e[0].keyCode,
          s = n[0].shiftKey,
          o = n[0].keyCode;
        if (r === o && i !== s) return r;
      }
      return Xe.DependsOnKbLayout;
    }
    _encodeScanCodeCombo(t) {
      return this._encode(t.ctrlKey, t.shiftKey, t.altKey, t.scanCode);
    }
    _encodeKeyCodeCombo(t) {
      return this._encode(t.ctrlKey, t.shiftKey, t.altKey, t.keyCode);
    }
    _encode(t, e, n, i) {
      return ((t ? 1 : 0) << 0 | (e ? 1 : 0) << 1 | (n ? 1 : 0) << 2 | i << 3) >>> 0;
    }
  },
  Biy = class CZe {
    constructor(e, n, i, r) {
      this._isUSStandard = e, this._mapAltGrToCtrlAlt = i, this._OS = r, this._scanCodeToLabel = [], this._scanCodeToDispatch = [], this._codeInfo = [], this._scanCodeKeyCodeMapper = new $7x(), this._scanCodeToLabel = [], this._scanCodeToDispatch = [];
      const s = (u, d, h, p, f, g, _, b) => {
          this._scanCodeKeyCodeMapper.registerIfUnknown(new qer(!!u, !!d, !!h, p), new Phu(!!f, !!g, !!_, b));
        },
        o = (u, d, h, p, f) => {
          for (let g = u; g <= 1; g++) for (let _ = d; _ <= 1; _++) for (let b = h; b <= 1; b++) s(g, _, b, p, g, _, b, f);
        };
      for (let u = pl.None; u < pl.MAX_VALUE; u++) this._scanCodeToLabel[u] = null;
      for (let u = pl.None; u < pl.MAX_VALUE; u++) this._scanCodeToDispatch[u] = null;
      for (let u = pl.None; u < pl.MAX_VALUE; u++) {
        const d = Jse[u];
        d !== Xe.DependsOnKbLayout && (o(0, 0, 0, u, d), this._scanCodeToLabel[u] = D6.toString(d), d === Xe.Unknown || d === Xe.Ctrl || d === Xe.Meta || d === Xe.Alt || d === Xe.Shift ? this._scanCodeToDispatch[u] = null : this._scanCodeToDispatch[u] = `[${Ute.toString(u)}]`);
      }
      const a = {};
      {
        const u = [];
        for (const h in n) if (n.hasOwnProperty(h)) {
          const p = Ute.toEnum(h);
          if (p === pl.None || Jse[p] !== Xe.DependsOnKbLayout) continue;
          const f = n[h],
            g = CZe.getCharCode(f.value);
          if (g >= li.a && g <= li.z) {
            const _ = li.A + (g - li.a);
            u[_] = !0;
          }
        }
        const d = (h, p, f, g) => {
          u[h] || (a[Ute.toString(p)] = {
            value: f,
            withShift: g,
            withAltGr: "",
            withShiftAltGr: ""
          });
        };
        d(li.A, pl.KeyA, "a", "A"), d(li.B, pl.KeyB, "b", "B"), d(li.C, pl.KeyC, "c", "C"), d(li.D, pl.KeyD, "d", "D"), d(li.E, pl.KeyE, "e", "E"), d(li.F, pl.KeyF, "f", "F"), d(li.G, pl.KeyG, "g", "G"), d(li.H, pl.KeyH, "h", "H"), d(li.I, pl.KeyI, "i", "I"), d(li.J, pl.KeyJ, "j", "J"), d(li.K, pl.KeyK, "k", "K"), d(li.L, pl.KeyL, "l", "L"), d(li.M, pl.KeyM, "m", "M"), d(li.N, pl.KeyN, "n", "N"), d(li.O, pl.KeyO, "o", "O"), d(li.P, pl.KeyP, "p", "P"), d(li.Q, pl.KeyQ, "q", "Q"), d(li.R, pl.KeyR, "r", "R"), d(li.S, pl.KeyS, "s", "S"), d(li.T, pl.KeyT, "t", "T"), d(li.U, pl.KeyU, "u", "U"), d(li.V, pl.KeyV, "v", "V"), d(li.W, pl.KeyW, "w", "W"), d(li.X, pl.KeyX, "x", "X"), d(li.Y, pl.KeyY, "y", "Y"), d(li.Z, pl.KeyZ, "z", "Z");
      }
      const l = [];
      let c = 0;
      for (const u in n) if (n.hasOwnProperty(u)) {
        const d = Ute.toEnum(u);
        if (d === pl.None || Jse[d] !== Xe.DependsOnKbLayout) continue;
        this._codeInfo[d] = n[u];
        const h = a[u] || n[u],
          p = CZe.getCharCode(h.value),
          f = CZe.getCharCode(h.withShift),
          g = CZe.getCharCode(h.withAltGr),
          _ = CZe.getCharCode(h.withShiftAltGr),
          b = {
            scanCode: d,
            value: p,
            withShift: f,
            withAltGr: g,
            withShiftAltGr: _
          };
        if (l[c++] = b, this._scanCodeToDispatch[d] = `[${Ute.toString(d)}]`, p >= li.a && p <= li.z) {
          const y = li.A + (p - li.a);
          this._scanCodeToLabel[d] = String.fromCharCode(y);
        } else p >= li.A && p <= li.Z ? this._scanCodeToLabel[d] = String.fromCharCode(p) : p ? this._scanCodeToLabel[d] = String.fromCharCode(p) : this._scanCodeToLabel[d] = null;
      }
      for (let u = l.length - 1; u >= 0; u--) {
        const d = l[u],
          h = d.scanCode,
          p = d.withShiftAltGr;
        if (p === d.withAltGr || p === d.withShift || p === d.value) continue;
        const f = CZe._charCodeToKb(p);
        if (!f) continue;
        const g = f.shiftKey,
          _ = f.keyCode;
        g ? s(1, 1, 1, h, 0, 1, 0, _) : s(1, 1, 1, h, 0, 0, 0, _);
      }
      for (let u = l.length - 1; u >= 0; u--) {
        const d = l[u],
          h = d.scanCode,
          p = d.withAltGr;
        if (p === d.withShift || p === d.value) continue;
        const f = CZe._charCodeToKb(p);
        if (!f) continue;
        const g = f.shiftKey,
          _ = f.keyCode;
        g ? s(1, 0, 1, h, 0, 1, 0, _) : s(1, 0, 1, h, 0, 0, 0, _);
      }
      for (let u = l.length - 1; u >= 0; u--) {
        const d = l[u],
          h = d.scanCode,
          p = d.withShift;
        if (p === d.value) continue;
        const f = CZe._charCodeToKb(p);
        if (!f) continue;
        const g = f.shiftKey,
          _ = f.keyCode;
        g ? (s(0, 1, 0, h, 0, 1, 0, _), s(0, 1, 1, h, 0, 1, 1, _), s(1, 1, 0, h, 1, 1, 0, _), s(1, 1, 1, h, 1, 1, 1, _)) : (s(0, 1, 0, h, 0, 0, 0, _), s(0, 1, 0, h, 0, 1, 0, _), s(0, 1, 1, h, 0, 0, 1, _), s(0, 1, 1, h, 0, 1, 1, _), s(1, 1, 0, h, 1, 0, 0, _), s(1, 1, 0, h, 1, 1, 0, _), s(1, 1, 1, h, 1, 0, 1, _), s(1, 1, 1, h, 1, 1, 1, _));
      }
      for (let u = l.length - 1; u >= 0; u--) {
        const d = l[u],
          h = d.scanCode,
          p = CZe._charCodeToKb(d.value);
        if (!p) continue;
        const f = p.shiftKey,
          g = p.keyCode;
        f ? (s(0, 0, 0, h, 0, 1, 0, g), s(0, 0, 1, h, 0, 1, 1, g), s(1, 0, 0, h, 1, 1, 0, g), s(1, 0, 1, h, 1, 1, 1, g)) : (s(0, 0, 0, h, 0, 0, 0, g), s(0, 0, 1, h, 0, 0, 1, g), s(0, 1, 0, h, 0, 1, 0, g), s(0, 1, 1, h, 0, 1, 1, g), s(1, 0, 0, h, 1, 0, 0, g), s(1, 0, 1, h, 1, 0, 1, g), s(1, 1, 0, h, 1, 1, 0, g), s(1, 1, 1, h, 1, 1, 1, g));
      }
      o(0, 0, 0, pl.Digit1, Xe.Digit1), o(0, 0, 0, pl.Digit2, Xe.Digit2), o(0, 0, 0, pl.Digit3, Xe.Digit3), o(0, 0, 0, pl.Digit4, Xe.Digit4), o(0, 0, 0, pl.Digit5, Xe.Digit5), o(0, 0, 0, pl.Digit6, Xe.Digit6), o(0, 0, 0, pl.Digit7, Xe.Digit7), o(0, 0, 0, pl.Digit8, Xe.Digit8), o(0, 0, 0, pl.Digit9, Xe.Digit9), o(0, 0, 0, pl.Digit0, Xe.Digit0), this._scanCodeKeyCodeMapper.registrationComplete();
    }
    dumpDebugInfo() {
      const e = [],
        n = [pl.ArrowUp, pl.Numpad0];
      let i = 0;
      e.push(`isUSStandard: ${this._isUSStandard}`), e.push("----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------");
      for (let r = pl.None; r < pl.MAX_VALUE; r++) {
        if (Jse[r] !== Xe.DependsOnKbLayout && n.indexOf(r) === -1) continue;
        i % 4 === 0 && (e.push("|       HW Code combination      |  Key  |    KeyCode combination    | Pri |          UI label         |         User settings          |    Electron accelerator   |       Dispatching string       | WYSIWYG |"), e.push("----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------")), i++;
        const s = this._codeInfo[r];
        for (let o = 0; o < 8; o++) {
          const a = !!(o & 1),
            l = !!(o & 2),
            c = !!(o & 4),
            u = new qer(a, l, c, r),
            d = this.resolveKeyboardEvent({
              _standardKeyboardEventBrand: !0,
              ctrlKey: u.ctrlKey,
              shiftKey: u.shiftKey,
              altKey: u.altKey,
              metaKey: !1,
              altGraphKey: !1,
              keyCode: Xe.DependsOnKbLayout,
              code: Ute.toString(r)
            }),
            h = u.toString(),
            p = u.getProducedChar(s),
            f = d.getAriaLabel(),
            g = f ? f.replace(/Control\+/, "Ctrl+") : null,
            _ = d.getUserSettingsLabel(),
            b = d.getElectronAccelerator(),
            y = d.getDispatchChords()[0],
            k = (d ? d.isWYSIWYG() : !1) ? "       " : "   NO  ",
            w = this._scanCodeKeyCodeMapper.lookupScanCodeCombo(u);
          if (w.length === 0) e.push(`| ${this._leftPad(h, 30)} | ${p} | ${this._leftPad("", 25)} | ${this._leftPad("", 3)} | ${this._leftPad(g, 25)} | ${this._leftPad(_, 30)} | ${this._leftPad(b, 25)} | ${this._leftPad(y, 30)} | ${k} |`);else for (let T = 0, I = w.length; T < I; T++) {
            const A = w[T];
            let P;
            const M = this._scanCodeKeyCodeMapper.lookupKeyCodeCombo(A);
            if (M.length === 1) P = "";else {
              let O = -1;
              for (let U = 0; U < M.length; U++) if (M[U].equals(u)) {
                O = U + 1;
                break;
              }
              P = String(O);
            }
            const N = A.toString();
            T === 0 ? e.push(`| ${this._leftPad(h, 30)} | ${p} | ${this._leftPad(N, 25)} | ${this._leftPad(P, 3)} | ${this._leftPad(g, 25)} | ${this._leftPad(_, 30)} | ${this._leftPad(b, 25)} | ${this._leftPad(y, 30)} | ${k} |`) : e.push(`| ${this._leftPad("", 30)} |       | ${this._leftPad(N, 25)} | ${this._leftPad(P, 3)} | ${this._leftPad("", 25)} | ${this._leftPad("", 30)} | ${this._leftPad("", 25)} | ${this._leftPad("", 30)} |         |`);
          }
        }
        e.push("----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------");
      }
      return e.join(`
`);
    }
    _leftPad(e, n) {
      for (e === null && (e = "null"); e.length < n;) e = " " + e;
      return e;
    }
    keyCodeChordToScanCodeChord(e) {
      if (e.keyCode === Xe.Enter) return [new Jtt(e.ctrlKey, e.shiftKey, e.altKey, e.metaKey, pl.Enter)];
      const n = this._scanCodeKeyCodeMapper.lookupKeyCodeCombo(new Phu(e.ctrlKey, e.shiftKey, e.altKey, e.keyCode)),
        i = [];
      for (let r = 0, s = n.length; r < s; r++) {
        const o = n[r];
        i[r] = new Jtt(o.ctrlKey, o.shiftKey, o.altKey, e.metaKey, o.scanCode);
      }
      return i;
    }
    getUILabelForScanCodeChord(e) {
      if (!e) return null;
      if (e.isDuplicateModifierCase()) return "";
      if (this._OS === Ju.Macintosh) switch (e.scanCode) {
        case pl.ArrowLeft:
          return "\u2190";
        case pl.ArrowUp:
          return "\u2191";
        case pl.ArrowRight:
          return "\u2192";
        case pl.ArrowDown:
          return "\u2193";
      }
      return this._scanCodeToLabel[e.scanCode];
    }
    getAriaLabelForScanCodeChord(e) {
      return e ? e.isDuplicateModifierCase() ? "" : this._scanCodeToLabel[e.scanCode] : null;
    }
    getDispatchStrForScanCodeChord(e) {
      const n = this._scanCodeToDispatch[e.scanCode];
      if (!n) return null;
      let i = "";
      return e.ctrlKey && (i += "ctrl+"), e.shiftKey && (i += "shift+"), e.altKey && (i += "alt+"), e.metaKey && (i += "meta+"), i += n, i;
    }
    getUserSettingsLabelForScanCodeChord(e) {
      if (!e) return null;
      if (e.isDuplicateModifierCase()) return "";
      const n = Jse[e.scanCode];
      if (n !== Xe.DependsOnKbLayout) return D6.toUserSettingsUS(n).toLowerCase();
      const i = this._scanCodeKeyCodeMapper.guessStableKeyCode(e.scanCode);
      if (i !== Xe.DependsOnKbLayout) {
        const r = this.keyCodeChordToScanCodeChord(new eoe(e.ctrlKey, e.shiftKey, e.altKey, e.metaKey, i));
        for (let s = 0, o = r.length; s < o; s++) if (r[s].scanCode === e.scanCode) return D6.toUserSettingsUS(i).toLowerCase();
      }
      return this._scanCodeToDispatch[e.scanCode];
    }
    getElectronAcceleratorLabelForScanCodeChord(e) {
      if (!e) return null;
      const n = Jse[e.scanCode];
      if (n !== Xe.DependsOnKbLayout) return D6.toElectronAccelerator(n);
      const i = this._scanCodeKeyCodeMapper.guessStableKeyCode(e.scanCode);
      return this._OS === Ju.Linux && !this._isUSStandard && (i === Xe.Semicolon || i === Xe.Equal || i === Xe.Comma || i === Xe.Minus || i === Xe.Period || i === Xe.Slash || i === Xe.Backquote || i === Xe.BracketLeft || i === Xe.Backslash || i === Xe.BracketRight) ? null : i !== Xe.DependsOnKbLayout ? D6.toElectronAccelerator(i) : null;
    }
    _toResolvedKeybinding(e) {
      if (e.length === 0) return [];
      const n = [];
      return this._generateResolvedKeybindings(e, 0, [], n), n;
    }
    _generateResolvedKeybindings(e, n, i, r) {
      const s = e[n],
        o = n === e.length - 1;
      for (let a = 0, l = s.length; a < l; a++) {
        const c = [...i, s[a]];
        o ? r.push(new Fiy(this, this._OS, c)) : this._generateResolvedKeybindings(e, n + 1, c, r);
      }
    }
    resolveKeyboardEvent(e) {
      let n = Ute.toEnum(e.code);
      n === pl.NumpadEnter && (n = pl.Enter);
      const i = e.keyCode;
      if (i === Xe.LeftArrow || i === Xe.UpArrow || i === Xe.RightArrow || i === Xe.DownArrow || i === Xe.Delete || i === Xe.Insert || i === Xe.Home || i === Xe.End || i === Xe.PageDown || i === Xe.PageUp || i === Xe.Backspace) {
        const a = Svn[i];
        a !== pl.DependsOnKbLayout && (n = a);
      } else if ((n === pl.Numpad1 || n === pl.Numpad2 || n === pl.Numpad3 || n === pl.Numpad4 || n === pl.Numpad5 || n === pl.Numpad6 || n === pl.Numpad7 || n === pl.Numpad8 || n === pl.Numpad9 || n === pl.Numpad0 || n === pl.NumpadDecimal) && i >= 0) {
        const a = Svn[i];
        a !== pl.DependsOnKbLayout && (n = a);
      }
      const r = e.ctrlKey || this._mapAltGrToCtrlAlt && e.altGraphKey,
        s = e.altKey || this._mapAltGrToCtrlAlt && e.altGraphKey,
        o = new Jtt(r, e.shiftKey, s, e.metaKey, n);
      return new Fiy(this, this._OS, [o]);
    }
    _resolveChord(e) {
      return e ? e instanceof Jtt ? [e] : this.keyCodeChordToScanCodeChord(e) : [];
    }
    resolveKeybinding(e) {
      const n = e.chords.map(i => this._resolveChord(i));
      return this._toResolvedKeybinding(n);
    }
    static _redirectCharCode(e) {
      switch (e) {
        case li.U_IDEOGRAPHIC_FULL_STOP:
          return li.Period;
        case li.U_LEFT_CORNER_BRACKET:
          return li.OpenSquareBracket;
        case li.U_RIGHT_CORNER_BRACKET:
          return li.CloseSquareBracket;
        case li.U_LEFT_BLACK_LENTICULAR_BRACKET:
          return li.OpenSquareBracket;
        case li.U_RIGHT_BLACK_LENTICULAR_BRACKET:
          return li.CloseSquareBracket;
        case li.U_FULLWIDTH_SEMICOLON:
          return li.Semicolon;
        case li.U_FULLWIDTH_COMMA:
          return li.Comma;
      }
      return e;
    }
    static _charCodeToKb(e) {
      return e = this._redirectCharCode(e), e < Ger.length ? Ger[e] : null;
    }
    static getCharCode(e) {
      if (e.length === 0) return 0;
      const n = e.charCodeAt(0);
      switch (n) {
        case li.U_Combining_Grave_Accent:
          return li.U_GRAVE_ACCENT;
        case li.U_Combining_Acute_Accent:
          return li.U_ACUTE_ACCENT;
        case li.U_Combining_Circumflex_Accent:
          return li.U_CIRCUMFLEX;
        case li.U_Combining_Tilde:
          return li.U_SMALL_TILDE;
        case li.U_Combining_Macron:
          return li.U_MACRON;
        case li.U_Combining_Overline:
          return li.U_OVERLINE;
        case li.U_Combining_Breve:
          return li.U_BREVE;
        case li.U_Combining_Dot_Above:
          return li.U_DOT_ABOVE;
        case li.U_Combining_Diaeresis:
          return li.U_DIAERESIS;
        case li.U_Combining_Ring_Above:
          return li.U_RING_ABOVE;
        case li.U_Combining_Double_Acute_Accent:
          return li.U_DOUBLE_ACUTE_ACCENT;
      }
      return n;
    }
  };
(function () {
  function t(e, n, i) {
    for (let r = Ger.length; r < e; r++) Ger[r] = null;
    Ger[e] = {
      keyCode: n,
      shiftKey: i
    };
  }
  for (let e = li.A; e <= li.Z; e++) t(e, Xe.KeyA + (e - li.A), !0);
  for (let e = li.a; e <= li.z; e++) t(e, Xe.KeyA + (e - li.a), !1);
  t(li.Semicolon, Xe.Semicolon, !1), t(li.Colon, Xe.Semicolon, !0), t(li.Equals, Xe.Equal, !1), t(li.Plus, Xe.Equal, !0), t(li.Comma, Xe.Comma, !1), t(li.LessThan, Xe.Comma, !0), t(li.Dash, Xe.Minus, !1), t(li.Underline, Xe.Minus, !0), t(li.Period, Xe.Period, !1), t(li.GreaterThan, Xe.Period, !0), t(li.Slash, Xe.Slash, !1), t(li.QuestionMark, Xe.Slash, !0), t(li.BackTick, Xe.Backquote, !1), t(li.Tilde, Xe.Backquote, !0), t(li.OpenSquareBracket, Xe.BracketLeft, !1), t(li.OpenCurlyBrace, Xe.BracketLeft, !0), t(li.Backslash, Xe.Backslash, !1), t(li.Pipe, Xe.Backslash, !0), t(li.CloseSquareBracket, Xe.BracketRight, !1), t(li.CloseCurlyBrace, Xe.BracketRight, !0), t(li.SingleQuote, Xe.Quote, !1), t(li.DoubleQuote, Xe.Quote, !0);
})(), E(), Lt(), Ri(), Jf(), To();
function H7x(t) {
  const e = t.getValue("keyboard"),
    n = e?.dispatch === "keyCode" ? 1 : 0,
    i = !!e?.mapAltGrToCtrlAlt;
  return {
    dispatch: n,
    mapAltGrToCtrlAlt: i
  };
}
var W7x = Ui.as(_p.Configuration),
  G7x = {
    id: "keyboard",
    order: 15,
    type: "object",
    title: D(2072, null),
    properties: {
      "keyboard.dispatch": {
        scope: 1,
        type: "string",
        enum: ["code", "keyCode"],
        default: "code",
        markdownDescription: D(2073, null),
        included: Hf === Ju.Macintosh || Hf === Ju.Linux
      },
      "keyboard.mapAltGrToCtrlAlt": {
        scope: 1,
        type: "boolean",
        default: !1,
        markdownDescription: D(2074, null),
        included: Hf === Ju.Windows
      }
    }
  };
W7x.registerConfiguration(G7x), ur(), E(), Un(), kt();
var Uiy = gl("sharedKeyboardMapperCacheService"),
  q7x = 8,
  z7x = class {
    constructor() {
      this._mappers = new Map();
    }
    getOrCreate(t, e, n) {
      const i = `${e}|${t ? JSON.stringify(t) : ""}`;
      let r = this._mappers.get(i);
      return r || (r = n(), this._mappers.size >= q7x && this._mappers.delete(this._mappers.keys().next().value), this._mappers.set(i, r)), r;
    }
  };
Cn(Uiy, z7x, 1, 1), Un();
var Mhu = class extends at {
  constructor(t, e, n) {
    super(), this._nativeKeyboardLayoutService = t, this._configurationService = e, this._sharedKeyboardMapperCache = n, this._onDidChangeKeyboardLayout = this._register(new Ze()), this.onDidChangeKeyboardLayout = this._onDidChangeKeyboardLayout.event, this._keyboardMapper = null, this._register(this._nativeKeyboardLayoutService.onDidChangeKeyboardLayout(async () => {
      this._keyboardMapper = null, this._onDidChangeKeyboardLayout.fire();
    })), this._register(e.onDidChangeConfiguration(async i => {
      i.affectsConfiguration("keyboard") && (this._keyboardMapper = null, this._onDidChangeKeyboardLayout.fire());
    }));
  }
  getRawKeyboardMapping() {
    return this._nativeKeyboardLayoutService.getRawKeyboardMapping();
  }
  getCurrentKeyboardLayout() {
    return this._nativeKeyboardLayoutService.getCurrentKeyboardLayout();
  }
  getAllKeyboardLayouts() {
    return [];
  }
  getKeyboardMapper() {
    const t = H7x(this._configurationService);
    if (t.dispatch === 1) return this._sharedKeyboardMapperCache.getOrCreate(null, `fallback|${t.mapAltGrToCtrlAlt}`, () => new Rhu(t.mapAltGrToCtrlAlt, Hf));
    if (!this._keyboardMapper) {
      const e = this.getCurrentKeyboardLayout(),
        n = this.getRawKeyboardMapping();
      this._keyboardMapper = this._sharedKeyboardMapperCache.getOrCreate(n, `mapped|${t.mapAltGrToCtrlAlt}|${jiy(e)}|${K7x(e)}`, () => new U7x(V7x(e, n, t.mapAltGrToCtrlAlt)));
    }
    return this._keyboardMapper;
  }
  validateCurrentKeyboardMapping(t) {}
};
Mhu = Ae([F(0, tiy), F(1, fi), F(2, Uiy)], Mhu);
function V7x(t, e, n) {
  const i = jiy(t);
  return Hf === Ju.Windows ? new qhI(i, e, n) : !e || Object.keys(e).length === 0 ? new Rhu(n, Hf) : Hf === Ju.Macintosh && t.id === "com.apple.keylayout.DVORAK-QWERTYCMD" ? new Rhu(n, Hf) : new Biy(i, e, n, Hf);
}
function K7x(t) {
  return Hf === Ju.Macintosh && !!t && t.id === "com.apple.keylayout.DVORAK-QWERTYCMD";
}