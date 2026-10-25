var F3a = class extends Ee {
  constructor(e, t, n) {
    super(), this._contextKeyService = e, this._layoutService = t, this._configurationService = n, this._accessibilitySupport = 0, this._onDidChangeScreenReaderOptimized = this._register(new be()), this._onDidChangeReducedMotion = this._register(new be()), this._onDidChangeLinkUnderline = this._register(new be()), this._accessibilityModeEnabledContext = AE.bindTo(this._contextKeyService);
    const i = () => this._accessibilityModeEnabledContext.set(this.isScreenReaderOptimized());
    this._register(this._configurationService.onDidChangeConfiguration(s => {
      s.affectsConfiguration("editor.accessibilitySupport") && (i(), this._onDidChangeScreenReaderOptimized.fire()), s.affectsConfiguration("workbench.reduceMotion") && (this._configMotionReduced = this._configurationService.getValue("workbench.reduceMotion"), this._onDidChangeReducedMotion.fire());
    })), i(), this._register(this.onDidChangeScreenReaderOptimized(() => i()));
    const r = rn.matchMedia("(prefers-reduced-motion: reduce)");
    this._systemMotionReduced = r.matches, this._configMotionReduced = this._configurationService.getValue("workbench.reduceMotion"), this._linkUnderlinesEnabled = this._configurationService.getValue("accessibility.underlineLinks"), this.initReducedMotionListeners(r), this.initLinkUnderlineListeners();
  }
  initReducedMotionListeners(e) {
    this._register(Yt(e, "change", () => {
      this._systemMotionReduced = e.matches, this._configMotionReduced === "auto" && this._onDidChangeReducedMotion.fire();
    }));
    const t = () => {
      const n = this.isMotionReduced();
      this._layoutService.mainContainer.classList.toggle("reduce-motion", n), this._layoutService.mainContainer.classList.toggle("enable-motion", !n);
    };
    t(), this._register(this.onDidChangeReducedMotion(() => t()));
  }
  initLinkUnderlineListeners() {
    this._register(this._configurationService.onDidChangeConfiguration(t => {
      if (t.affectsConfiguration("accessibility.underlineLinks")) {
        const n = this._configurationService.getValue("accessibility.underlineLinks");
        this._linkUnderlinesEnabled = n, this._onDidChangeLinkUnderline.fire();
      }
    }));
    const e = () => {
      const t = this._linkUnderlinesEnabled;
      this._layoutService.mainContainer.classList.toggle("underline-links", t);
    };
    e(), this._register(this.onDidChangeLinkUnderlines(() => e()));
  }
  onDidChangeLinkUnderlines(e) {
    return this._onDidChangeLinkUnderline.event(e);
  }
  get onDidChangeScreenReaderOptimized() {
    return this._onDidChangeScreenReaderOptimized.event;
  }
  isScreenReaderOptimized() {
    const e = this._configurationService.getValue("editor.accessibilitySupport");
    return e === "on" || e === "auto" && this._accessibilitySupport === 2;
  }
  get onDidChangeReducedMotion() {
    return this._onDidChangeReducedMotion.event;
  }
  isMotionReduced() {
    const e = this._configMotionReduced;
    return e === "on" || e === "auto" && this._systemMotionReduced;
  }
  alwaysUnderlineAccessKeys() {
    return Promise.resolve(!1);
  }
  getAccessibilitySupport() {
    return this._accessibilitySupport;
  }
  setAccessibilitySupport(e) {
    this._accessibilitySupport !== e && (this._accessibilitySupport = e, this._onDidChangeScreenReaderOptimized.fire());
  }
  alert(e) {
    Gy(e);
  }
  status(e) {
    _x(e);
  }
};
F3a = re([C(0, Tn), C(1, kC), C(2, qt)], F3a), Mn(), mpe(), ms(), DI();
var B3a = class extends F3a {
  constructor(e, t, n, i, r) {
    super(t, i, n), this.nativeHostService = r, this.shouldAlwaysUnderlineAccessKeys = void 0, this.setAccessibilitySupport(e.window.accessibilitySupport ? 2 : 1);
  }
  async alwaysUnderlineAccessKeys() {
    if (!Ho) return !1;
    if (typeof this.shouldAlwaysUnderlineAccessKeys != "boolean") {
      const e = await this.nativeHostService.windowsGetStringRegKey("HKEY_CURRENT_USER", "Control Panel\\Accessibility\\Keyboard Preference", "On");
      this.shouldAlwaysUnderlineAccessKeys = e === "1";
    }
    return this.shouldAlwaysUnderlineAccessKeys;
  }
  setAccessibilitySupport(e) {
    super.setAccessibilitySupport(e);
  }
};
B3a = re([C(0, yv), C(1, Tn), C(2, qt), C(3, kC), C(4, yd)], B3a), un(Cm, B3a, 1);
var hti = class {
  constructor(e, t, n) {
    const i = () => {
      t.isScreenReaderOptimized() && e.write(n.argvResource, [{
        path: ["force-renderer-accessibility"],
        value: !0
      }], !0);
    };
    i(), t.onDidChangeScreenReaderOptimized(i);
  }
};
hti.ID = "workbench.contrib.linuxAccessibility", hti = re([C(0, KZ), C(1, Cm), C(2, yv)], hti), ff && ls(hti.ID, hti, ds.BlockRestore), I(), we(), Ct(), qn(), I();
var iew = class {
  constructor(e) {
    this._eventCache = new Map(), this._actual = e, this._cache = new Map();
  }
  dumpDebugInfo() {
    return this._actual.dumpDebugInfo();
  }
  resolveKeyboardEvent(e) {
    const t = e.keyCode << 5 | (e.ctrlKey ? 1 : 0) | (e.shiftKey ? 2 : 0) | (e.altKey ? 4 : 0) | (e.metaKey ? 8 : 0) | (e.altGraphKey ? 16 : 0);
    let n = this._eventCache.get(e.code);
    n || (n = new Map(), this._eventCache.set(e.code, n));
    let i = n.get(t);
    return i || (i = this._actual.resolveKeyboardEvent(e), n.set(t, i)), i;
  }
  resolveKeybinding(e) {
    const t = e.getHashCode(),
      n = this._cache.get(t);
    if (!n) {
      const i = this._actual.resolveKeybinding(e);
      return this._cache.set(t, i), i;
    }
    return n;
  }
};
I(), Xre(), I(), Hr(), Xre(), qn();
var rew = class O7a extends Oya {
    constructor(t, n) {
      super(n, t);
    }
    _keyCodeToUILabel(t) {
      if (this._os === Wl.Macintosh) switch (t) {
        case ve.LeftArrow:
          return "\u2190";
        case ve.UpArrow:
          return "\u2191";
        case ve.RightArrow:
          return "\u2192";
        case ve.DownArrow:
          return "\u2193";
      }
      return UP.toString(t);
    }
    _getLabel(t) {
      return t.isDuplicateModifierCase() ? "" : this._keyCodeToUILabel(t.keyCode);
    }
    _getAriaLabel(t) {
      return t.isDuplicateModifierCase() ? "" : UP.toString(t.keyCode);
    }
    _getElectronAccelerator(t) {
      return UP.toElectronAccelerator(t.keyCode);
    }
    _getUserSettingsLabel(t) {
      if (t.isDuplicateModifierCase()) return "";
      const n = UP.toUserSettingsUS(t.keyCode);
      return n && n.toLowerCase();
    }
    _isWYSIWYG() {
      return !0;
    }
    _getChordDispatch(t) {
      return O7a.getDispatchStr(t);
    }
    static getDispatchStr(t) {
      if (t.isModifierKey()) return null;
      let n = "";
      return t.ctrlKey && (n += "ctrl+"), t.shiftKey && (n += "shift+"), t.altKey && (n += "alt+"), t.metaKey && (n += "meta+"), n += UP.toString(t.keyCode), n;
    }
    _getSingleModifierChordDispatch(t) {
      return t.keyCode === ve.Ctrl && !t.shiftKey && !t.altKey && !t.metaKey ? "ctrl" : t.keyCode === ve.Shift && !t.ctrlKey && !t.altKey && !t.metaKey ? "shift" : t.keyCode === ve.Alt && !t.ctrlKey && !t.shiftKey && !t.metaKey ? "alt" : t.keyCode === ve.Meta && !t.ctrlKey && !t.shiftKey && !t.altKey ? "meta" : null;
    }
    static _scanCodeToKeyCode(t) {
      const n = pY[t];
      if (n !== ve.DependsOnKbLayout) return n;
      switch (t) {
        case Go.KeyA:
          return ve.KeyA;
        case Go.KeyB:
          return ve.KeyB;
        case Go.KeyC:
          return ve.KeyC;
        case Go.KeyD:
          return ve.KeyD;
        case Go.KeyE:
          return ve.KeyE;
        case Go.KeyF:
          return ve.KeyF;
        case Go.KeyG:
          return ve.KeyG;
        case Go.KeyH:
          return ve.KeyH;
        case Go.KeyI:
          return ve.KeyI;
        case Go.KeyJ:
          return ve.KeyJ;
        case Go.KeyK:
          return ve.KeyK;
        case Go.KeyL:
          return ve.KeyL;
        case Go.KeyM:
          return ve.KeyM;
        case Go.KeyN:
          return ve.KeyN;
        case Go.KeyO:
          return ve.KeyO;
        case Go.KeyP:
          return ve.KeyP;
        case Go.KeyQ:
          return ve.KeyQ;
        case Go.KeyR:
          return ve.KeyR;
        case Go.KeyS:
          return ve.KeyS;
        case Go.KeyT:
          return ve.KeyT;
        case Go.KeyU:
          return ve.KeyU;
        case Go.KeyV:
          return ve.KeyV;
        case Go.KeyW:
          return ve.KeyW;
        case Go.KeyX:
          return ve.KeyX;
        case Go.KeyY:
          return ve.KeyY;
        case Go.KeyZ:
          return ve.KeyZ;
        case Go.Digit1:
          return ve.Digit1;
        case Go.Digit2:
          return ve.Digit2;
        case Go.Digit3:
          return ve.Digit3;
        case Go.Digit4:
          return ve.Digit4;
        case Go.Digit5:
          return ve.Digit5;
        case Go.Digit6:
          return ve.Digit6;
        case Go.Digit7:
          return ve.Digit7;
        case Go.Digit8:
          return ve.Digit8;
        case Go.Digit9:
          return ve.Digit9;
        case Go.Digit0:
          return ve.Digit0;
        case Go.Minus:
          return ve.Minus;
        case Go.Equal:
          return ve.Equal;
        case Go.BracketLeft:
          return ve.BracketLeft;
        case Go.BracketRight:
          return ve.BracketRight;
        case Go.Backslash:
          return ve.Backslash;
        case Go.IntlHash:
          return ve.Unknown;
        case Go.Semicolon:
          return ve.Semicolon;
        case Go.Quote:
          return ve.Quote;
        case Go.Backquote:
          return ve.Backquote;
        case Go.Comma:
          return ve.Comma;
        case Go.Period:
          return ve.Period;
        case Go.Slash:
          return ve.Slash;
        case Go.IntlBackslash:
          return ve.IntlBackslash;
      }
      return ve.Unknown;
    }
    static _toKeyCodeChord(t) {
      if (!t) return null;
      if (t instanceof mY) return t;
      const n = this._scanCodeToKeyCode(t.scanCode);
      return n === ve.Unknown ? null : new mY(t.ctrlKey, t.shiftKey, t.altKey, t.metaKey, n);
    }
    static resolveKeybinding(t, n) {
      const i = y0r(t.chords.map(r => this._toKeyCodeChord(r)));
      return i.length > 0 ? [new O7a(i, n)] : [];
    }
  },
  U3a = class {
    constructor(e, t) {
      this._mapAltGrToCtrlAlt = e, this._OS = t;
    }
    dumpDebugInfo() {
      return "FallbackKeyboardMapper dispatching on keyCode";
    }
    resolveKeyboardEvent(e) {
      const t = e.ctrlKey || this._mapAltGrToCtrlAlt && e.altGraphKey,
        n = e.altKey || this._mapAltGrToCtrlAlt && e.altGraphKey,
        i = new mY(t, e.shiftKey, n, e.metaKey, e.keyCode);
      return this.resolveKeybinding(new hgt([i]))[0];
    }
    resolveKeybinding(e) {
      return rew.resolveKeybinding(e, this._OS);
    }
  };
I(), jy(), Hr(), Xre(), qn();
var pti = [],
  KHm = class extends Oya {
    constructor(e, t, n) {
      super(t, n), this._mapper = e;
    }
    _getLabel(e) {
      return this._mapper.getUILabelForScanCodeChord(e);
    }
    _getAriaLabel(e) {
      return this._mapper.getAriaLabelForScanCodeChord(e);
    }
    _getElectronAccelerator(e) {
      return this._mapper.getElectronAcceleratorLabelForScanCodeChord(e);
    }
    _getUserSettingsLabel(e) {
      return this._mapper.getUserSettingsLabelForScanCodeChord(e);
    }
    _isWYSIWYG(e) {
      if (!e || pY[e.scanCode] !== ve.DependsOnKbLayout) return !0;
      const t = this._mapper.getAriaLabelForScanCodeChord(e),
        n = this._mapper.getUserSettingsLabelForScanCodeChord(e);
      return !t && !n ? !0 : !t || !n ? !1 : t.toLowerCase() === n.toLowerCase();
    }
    _getChordDispatch(e) {
      return this._mapper.getDispatchStrForScanCodeChord(e);
    }
    _getSingleModifierChordDispatch(e) {
      return (e.scanCode === Go.ControlLeft || e.scanCode === Go.ControlRight) && !e.shiftKey && !e.altKey && !e.metaKey ? "ctrl" : (e.scanCode === Go.AltLeft || e.scanCode === Go.AltRight) && !e.ctrlKey && !e.shiftKey && !e.metaKey ? "alt" : (e.scanCode === Go.ShiftLeft || e.scanCode === Go.ShiftRight) && !e.ctrlKey && !e.altKey && !e.metaKey ? "shift" : (e.scanCode === Go.MetaLeft || e.scanCode === Go.MetaRight) && !e.ctrlKey && !e.shiftKey && !e.altKey ? "meta" : null;
    }
  },
  mti = class {
    constructor(e, t, n, i) {
      this.ctrlKey = e, this.shiftKey = t, this.altKey = n, this.scanCode = i;
    }
    toString() {
      return `${this.ctrlKey ? "Ctrl+" : ""}${this.shiftKey ? "Shift+" : ""}${this.altKey ? "Alt+" : ""}${SV.toString(this.scanCode)}`;
    }
    equals(e) {
      return this.ctrlKey === e.ctrlKey && this.shiftKey === e.shiftKey && this.altKey === e.altKey && this.scanCode === e.scanCode;
    }
    getProducedCharCode(e) {
      return e ? this.ctrlKey && this.shiftKey && this.altKey ? e.withShiftAltGr : this.ctrlKey && this.altKey ? e.withAltGr : this.shiftKey ? e.withShift : e.value : "";
    }
    getProducedChar(e) {
      const t = YHm.getCharCode(this.getProducedCharCode(e));
      return t === 0 ? " --- " : t >= Cn.U_Combining_Grave_Accent && t <= Cn.U_Combining_Latin_Small_Letter_X ? "U+" + t.toString(16) : "  " + String.fromCharCode(t) + "  ";
    }
  },
  $3a = class {
    constructor(e, t, n, i) {
      this.ctrlKey = e, this.shiftKey = t, this.altKey = n, this.keyCode = i;
    }
    toString() {
      return `${this.ctrlKey ? "Ctrl+" : ""}${this.shiftKey ? "Shift+" : ""}${this.altKey ? "Alt+" : ""}${UP.toString(this.keyCode)}`;
    }
  },
  sew = class {
    constructor() {
      this._scanCodeToKeyCode = [], this._keyCodeToScanCode = [], this._scanCodeToKeyCode = [], this._keyCodeToScanCode = [];
    }
    registrationComplete() {
      this._moveToEnd(Go.IntlHash), this._moveToEnd(Go.IntlBackslash);
    }
    _moveToEnd(e) {
      for (let t = 0; t < 8; t++) {
        const n = this._scanCodeToKeyCode[(e << 3) + t];
        if (n) for (let i = 0, r = n.length; i < r; i++) {
          const s = this._keyCodeToScanCode[n[i]];
          if (s.length !== 1) for (let o = 0, a = s.length; o < a; o++) {
            const c = s[o];
            if (c >>> 3 === e) {
              for (let u = o + 1; u < a; u++) s[u - 1] = s[u];
              s[a - 1] = c;
            }
          }
        }
      }
    }
    registerIfUnknown(e, t) {
      if (t.keyCode === ve.Unknown) return;
      const n = this._encodeScanCodeCombo(e),
        i = this._encodeKeyCodeCombo(t),
        r = t.keyCode >= ve.Digit0 && t.keyCode <= ve.Digit9,
        s = t.keyCode >= ve.KeyA && t.keyCode <= ve.KeyZ,
        o = this._scanCodeToKeyCode[n];
      if (r || s) {
        if (o) {
          for (let a = 0, c = o.length; a < c; a++) if (o[a] === i) return;
        }
      } else if (o && o.length !== 0) return;
      this._scanCodeToKeyCode[n] = this._scanCodeToKeyCode[n] || [], this._scanCodeToKeyCode[n].unshift(i), this._keyCodeToScanCode[i] = this._keyCodeToScanCode[i] || [], this._keyCodeToScanCode[i].unshift(n);
    }
    lookupKeyCodeCombo(e) {
      const t = this._encodeKeyCodeCombo(e),
        n = this._keyCodeToScanCode[t];
      if (!n || n.length === 0) return [];
      const i = [];
      for (let r = 0, s = n.length; r < s; r++) {
        const o = n[r],
          a = !!(o & 1),
          c = !!(o & 2),
          l = !!(o & 4),
          u = o >>> 3;
        i[r] = new mti(a, c, l, u);
      }
      return i;
    }
    lookupScanCodeCombo(e) {
      const t = this._encodeScanCodeCombo(e),
        n = this._scanCodeToKeyCode[t];
      if (!n || n.length === 0) return [];
      const i = [];
      for (let r = 0, s = n.length; r < s; r++) {
        const o = n[r],
          a = !!(o & 1),
          c = !!(o & 2),
          l = !!(o & 4),
          u = o >>> 3;
        i[r] = new $3a(a, c, l, u);
      }
      return i;
    }
    guessStableKeyCode(e) {
      if (e >= Go.Digit1 && e <= Go.Digit0) switch (e) {
        case Go.Digit1:
          return ve.Digit1;
        case Go.Digit2:
          return ve.Digit2;
        case Go.Digit3:
          return ve.Digit3;
        case Go.Digit4:
          return ve.Digit4;
        case Go.Digit5:
          return ve.Digit5;
        case Go.Digit6:
          return ve.Digit6;
        case Go.Digit7:
          return ve.Digit7;
        case Go.Digit8:
          return ve.Digit8;
        case Go.Digit9:
          return ve.Digit9;
        case Go.Digit0:
          return ve.Digit0;
      }
      const t = this.lookupScanCodeCombo(new mti(!1, !1, !1, e)),
        n = this.lookupScanCodeCombo(new mti(!1, !0, !1, e));
      if (t.length === 1 && n.length === 1) {
        const i = t[0].shiftKey,
          r = t[0].keyCode,
          s = n[0].shiftKey,
          o = n[0].keyCode;
        if (r === o && i !== s) return r;
      }
      return ve.DependsOnKbLayout;
    }
    _encodeScanCodeCombo(e) {
      return this._encode(e.ctrlKey, e.shiftKey, e.altKey, e.scanCode);
    }
    _encodeKeyCodeCombo(e) {
      return this._encode(e.ctrlKey, e.shiftKey, e.altKey, e.keyCode);
    }
    _encode(e, t, n, i) {
      return ((e ? 1 : 0) << 0 | (t ? 1 : 0) << 1 | (n ? 1 : 0) << 2 | i << 3) >>> 0;
    }
  },
  YHm = class k3e {
    constructor(t, n, i, r) {
      this._isUSStandard = t, this._mapAltGrToCtrlAlt = i, this._OS = r, this._scanCodeToLabel = [], this._scanCodeToDispatch = [], this._codeInfo = [], this._scanCodeKeyCodeMapper = new sew(), this._scanCodeToLabel = [], this._scanCodeToDispatch = [];
      const s = (u, h, p, g, f, v, b, y) => {
          this._scanCodeKeyCodeMapper.registerIfUnknown(new mti(!!u, !!h, !!p, g), new $3a(!!f, !!v, !!b, y));
        },
        o = (u, h, p, g, f) => {
          for (let v = u; v <= 1; v++) for (let b = h; b <= 1; b++) for (let y = p; y <= 1; y++) s(v, b, y, g, v, b, y, f);
        };
      for (let u = Go.None; u < Go.MAX_VALUE; u++) this._scanCodeToLabel[u] = null;
      for (let u = Go.None; u < Go.MAX_VALUE; u++) this._scanCodeToDispatch[u] = null;
      for (let u = Go.None; u < Go.MAX_VALUE; u++) {
        const h = pY[u];
        h !== ve.DependsOnKbLayout && (o(0, 0, 0, u, h), this._scanCodeToLabel[u] = UP.toString(h), h === ve.Unknown || h === ve.Ctrl || h === ve.Meta || h === ve.Alt || h === ve.Shift ? this._scanCodeToDispatch[u] = null : this._scanCodeToDispatch[u] = `[${SV.toString(u)}]`);
      }
      const a = {};
      {
        const u = [];
        for (const p in n) if (n.hasOwnProperty(p)) {
          const g = SV.toEnum(p);
          if (g === Go.None || pY[g] !== ve.DependsOnKbLayout) continue;
          const f = n[p],
            v = k3e.getCharCode(f.value);
          if (v >= Cn.a && v <= Cn.z) {
            const b = Cn.A + (v - Cn.a);
            u[b] = !0;
          }
        }
        const h = (p, g, f, v) => {
          u[p] || (a[SV.toString(g)] = {
            value: f,
            withShift: v,
            withAltGr: "",
            withShiftAltGr: ""
          });
        };
        h(Cn.A, Go.KeyA, "a", "A"), h(Cn.B, Go.KeyB, "b", "B"), h(Cn.C, Go.KeyC, "c", "C"), h(Cn.D, Go.KeyD, "d", "D"), h(Cn.E, Go.KeyE, "e", "E"), h(Cn.F, Go.KeyF, "f", "F"), h(Cn.G, Go.KeyG, "g", "G"), h(Cn.H, Go.KeyH, "h", "H"), h(Cn.I, Go.KeyI, "i", "I"), h(Cn.J, Go.KeyJ, "j", "J"), h(Cn.K, Go.KeyK, "k", "K"), h(Cn.L, Go.KeyL, "l", "L"), h(Cn.M, Go.KeyM, "m", "M"), h(Cn.N, Go.KeyN, "n", "N"), h(Cn.O, Go.KeyO, "o", "O"), h(Cn.P, Go.KeyP, "p", "P"), h(Cn.Q, Go.KeyQ, "q", "Q"), h(Cn.R, Go.KeyR, "r", "R"), h(Cn.S, Go.KeyS, "s", "S"), h(Cn.T, Go.KeyT, "t", "T"), h(Cn.U, Go.KeyU, "u", "U"), h(Cn.V, Go.KeyV, "v", "V"), h(Cn.W, Go.KeyW, "w", "W"), h(Cn.X, Go.KeyX, "x", "X"), h(Cn.Y, Go.KeyY, "y", "Y"), h(Cn.Z, Go.KeyZ, "z", "Z");
      }
      const c = [];
      let l = 0;
      for (const u in n) if (n.hasOwnProperty(u)) {
        const h = SV.toEnum(u);
        if (h === Go.None || pY[h] !== ve.DependsOnKbLayout) continue;
        this._codeInfo[h] = n[u];
        const p = a[u] || n[u],
          g = k3e.getCharCode(p.value),
          f = k3e.getCharCode(p.withShift),
          v = k3e.getCharCode(p.withAltGr),
          b = k3e.getCharCode(p.withShiftAltGr),
          y = {
            scanCode: h,
            value: g,
            withShift: f,
            withAltGr: v,
            withShiftAltGr: b
          };
        if (c[l++] = y, this._scanCodeToDispatch[h] = `[${SV.toString(h)}]`, g >= Cn.a && g <= Cn.z) {
          const w = Cn.A + (g - Cn.a);
          this._scanCodeToLabel[h] = String.fromCharCode(w);
        } else g >= Cn.A && g <= Cn.Z ? this._scanCodeToLabel[h] = String.fromCharCode(g) : g ? this._scanCodeToLabel[h] = String.fromCharCode(g) : this._scanCodeToLabel[h] = null;
      }
      for (let u = c.length - 1; u >= 0; u--) {
        const h = c[u],
          p = h.scanCode,
          g = h.withShiftAltGr;
        if (g === h.withAltGr || g === h.withShift || g === h.value) continue;
        const f = k3e._charCodeToKb(g);
        if (!f) continue;
        const v = f.shiftKey,
          b = f.keyCode;
        v ? s(1, 1, 1, p, 0, 1, 0, b) : s(1, 1, 1, p, 0, 0, 0, b);
      }
      for (let u = c.length - 1; u >= 0; u--) {
        const h = c[u],
          p = h.scanCode,
          g = h.withAltGr;
        if (g === h.withShift || g === h.value) continue;
        const f = k3e._charCodeToKb(g);
        if (!f) continue;
        const v = f.shiftKey,
          b = f.keyCode;
        v ? s(1, 0, 1, p, 0, 1, 0, b) : s(1, 0, 1, p, 0, 0, 0, b);
      }
      for (let u = c.length - 1; u >= 0; u--) {
        const h = c[u],
          p = h.scanCode,
          g = h.withShift;
        if (g === h.value) continue;
        const f = k3e._charCodeToKb(g);
        if (!f) continue;
        const v = f.shiftKey,
          b = f.keyCode;
        v ? (s(0, 1, 0, p, 0, 1, 0, b), s(0, 1, 1, p, 0, 1, 1, b), s(1, 1, 0, p, 1, 1, 0, b), s(1, 1, 1, p, 1, 1, 1, b)) : (s(0, 1, 0, p, 0, 0, 0, b), s(0, 1, 0, p, 0, 1, 0, b), s(0, 1, 1, p, 0, 0, 1, b), s(0, 1, 1, p, 0, 1, 1, b), s(1, 1, 0, p, 1, 0, 0, b), s(1, 1, 0, p, 1, 1, 0, b), s(1, 1, 1, p, 1, 0, 1, b), s(1, 1, 1, p, 1, 1, 1, b));
      }
      for (let u = c.length - 1; u >= 0; u--) {
        const h = c[u],
          p = h.scanCode,
          g = k3e._charCodeToKb(h.value);
        if (!g) continue;
        const f = g.shiftKey,
          v = g.keyCode;
        f ? (s(0, 0, 0, p, 0, 1, 0, v), s(0, 0, 1, p, 0, 1, 1, v), s(1, 0, 0, p, 1, 1, 0, v), s(1, 0, 1, p, 1, 1, 1, v)) : (s(0, 0, 0, p, 0, 0, 0, v), s(0, 0, 1, p, 0, 0, 1, v), s(0, 1, 0, p, 0, 1, 0, v), s(0, 1, 1, p, 0, 1, 1, v), s(1, 0, 0, p, 1, 0, 0, v), s(1, 0, 1, p, 1, 0, 1, v), s(1, 1, 0, p, 1, 1, 0, v), s(1, 1, 1, p, 1, 1, 1, v));
      }
      o(0, 0, 0, Go.Digit1, ve.Digit1), o(0, 0, 0, Go.Digit2, ve.Digit2), o(0, 0, 0, Go.Digit3, ve.Digit3), o(0, 0, 0, Go.Digit4, ve.Digit4), o(0, 0, 0, Go.Digit5, ve.Digit5), o(0, 0, 0, Go.Digit6, ve.Digit6), o(0, 0, 0, Go.Digit7, ve.Digit7), o(0, 0, 0, Go.Digit8, ve.Digit8), o(0, 0, 0, Go.Digit9, ve.Digit9), o(0, 0, 0, Go.Digit0, ve.Digit0), this._scanCodeKeyCodeMapper.registrationComplete();
    }
    dumpDebugInfo() {
      const t = [],
        n = [Go.ArrowUp, Go.Numpad0];
      let i = 0;
      t.push(`isUSStandard: ${this._isUSStandard}`), t.push("----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------");
      for (let r = Go.None; r < Go.MAX_VALUE; r++) {
        if (pY[r] !== ve.DependsOnKbLayout && n.indexOf(r) === -1) continue;
        i % 4 === 0 && (t.push("|       HW Code combination      |  Key  |    KeyCode combination    | Pri |          UI label         |         User settings          |    Electron accelerator   |       Dispatching string       | WYSIWYG |"), t.push("----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------")), i++;
        const s = this._codeInfo[r];
        for (let o = 0; o < 8; o++) {
          const a = !!(o & 1),
            c = !!(o & 2),
            l = !!(o & 4),
            u = new mti(a, c, l, r),
            h = this.resolveKeyboardEvent({
              _standardKeyboardEventBrand: !0,
              ctrlKey: u.ctrlKey,
              shiftKey: u.shiftKey,
              altKey: u.altKey,
              metaKey: !1,
              altGraphKey: !1,
              keyCode: ve.DependsOnKbLayout,
              code: SV.toString(r)
            }),
            p = u.toString(),
            g = u.getProducedChar(s),
            f = h.getAriaLabel(),
            v = f ? f.replace(/Control\+/, "Ctrl+") : null,
            b = h.getUserSettingsLabel(),
            y = h.getElectronAccelerator(),
            w = h.getDispatchChords()[0],
            x = (h ? h.isWYSIWYG() : !1) ? "       " : "   NO  ",
            A = this._scanCodeKeyCodeMapper.lookupScanCodeCombo(u);
          if (A.length === 0) t.push(`| ${this._leftPad(p, 30)} | ${g} | ${this._leftPad("", 25)} | ${this._leftPad("", 3)} | ${this._leftPad(v, 25)} | ${this._leftPad(b, 30)} | ${this._leftPad(y, 25)} | ${this._leftPad(w, 30)} | ${x} |`);else for (let M = 0, D = A.length; M < D; M++) {
            const L = A[M];
            let O;
            const F = this._scanCodeKeyCodeMapper.lookupKeyCodeCombo(L);
            if (F.length === 1) O = "";else {
              let B = -1;
              for (let G = 0; G < F.length; G++) if (F[G].equals(u)) {
                B = G + 1;
                break;
              }
              O = String(B);
            }
            const H = L.toString();
            M === 0 ? t.push(`| ${this._leftPad(p, 30)} | ${g} | ${this._leftPad(H, 25)} | ${this._leftPad(O, 3)} | ${this._leftPad(v, 25)} | ${this._leftPad(b, 30)} | ${this._leftPad(y, 25)} | ${this._leftPad(w, 30)} | ${x} |`) : t.push(`| ${this._leftPad("", 30)} |       | ${this._leftPad(H, 25)} | ${this._leftPad(O, 3)} | ${this._leftPad("", 25)} | ${this._leftPad("", 30)} | ${this._leftPad("", 25)} | ${this._leftPad("", 30)} |         |`);
          }
        }
        t.push("----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------");
      }
      return t.join(`
`);
    }
    _leftPad(t, n) {
      for (t === null && (t = "null"); t.length < n;) t = " " + t;
      return t;
    }
    keyCodeChordToScanCodeChord(t) {
      if (t.keyCode === ve.Enter) return [new s9e(t.ctrlKey, t.shiftKey, t.altKey, t.metaKey, Go.Enter)];
      const n = this._scanCodeKeyCodeMapper.lookupKeyCodeCombo(new $3a(t.ctrlKey, t.shiftKey, t.altKey, t.keyCode)),
        i = [];
      for (let r = 0, s = n.length; r < s; r++) {
        const o = n[r];
        i[r] = new s9e(o.ctrlKey, o.shiftKey, o.altKey, t.metaKey, o.scanCode);
      }
      return i;
    }
    getUILabelForScanCodeChord(t) {
      if (!t) return null;
      if (t.isDuplicateModifierCase()) return "";
      if (this._OS === Wl.Macintosh) switch (t.scanCode) {
        case Go.ArrowLeft:
          return "\u2190";
        case Go.ArrowUp:
          return "\u2191";
        case Go.ArrowRight:
          return "\u2192";
        case Go.ArrowDown:
          return "\u2193";
      }
      return this._scanCodeToLabel[t.scanCode];
    }
    getAriaLabelForScanCodeChord(t) {
      return t ? t.isDuplicateModifierCase() ? "" : this._scanCodeToLabel[t.scanCode] : null;
    }
    getDispatchStrForScanCodeChord(t) {
      const n = this._scanCodeToDispatch[t.scanCode];
      if (!n) return null;
      let i = "";
      return t.ctrlKey && (i += "ctrl+"), t.shiftKey && (i += "shift+"), t.altKey && (i += "alt+"), t.metaKey && (i += "meta+"), i += n, i;
    }
    getUserSettingsLabelForScanCodeChord(t) {
      if (!t) return null;
      if (t.isDuplicateModifierCase()) return "";
      const n = pY[t.scanCode];
      if (n !== ve.DependsOnKbLayout) return UP.toUserSettingsUS(n).toLowerCase();
      const i = this._scanCodeKeyCodeMapper.guessStableKeyCode(t.scanCode);
      if (i !== ve.DependsOnKbLayout) {
        const r = this.keyCodeChordToScanCodeChord(new mY(t.ctrlKey, t.shiftKey, t.altKey, t.metaKey, i));
        for (let s = 0, o = r.length; s < o; s++) if (r[s].scanCode === t.scanCode) return UP.toUserSettingsUS(i).toLowerCase();
      }
      return this._scanCodeToDispatch[t.scanCode];
    }
    getElectronAcceleratorLabelForScanCodeChord(t) {
      if (!t) return null;
      const n = pY[t.scanCode];
      if (n !== ve.DependsOnKbLayout) return UP.toElectronAccelerator(n);
      const i = this._scanCodeKeyCodeMapper.guessStableKeyCode(t.scanCode);
      return this._OS === Wl.Linux && !this._isUSStandard && (i === ve.Semicolon || i === ve.Equal || i === ve.Comma || i === ve.Minus || i === ve.Period || i === ve.Slash || i === ve.Backquote || i === ve.BracketLeft || i === ve.Backslash || i === ve.BracketRight) ? null : i !== ve.DependsOnKbLayout ? UP.toElectronAccelerator(i) : null;
    }
    _toResolvedKeybinding(t) {
      if (t.length === 0) return [];
      const n = [];
      return this._generateResolvedKeybindings(t, 0, [], n), n;
    }
    _generateResolvedKeybindings(t, n, i, r) {
      const s = t[n],
        o = n === t.length - 1;
      for (let a = 0, c = s.length; a < c; a++) {
        const l = [...i, s[a]];
        o ? r.push(new KHm(this, this._OS, l)) : this._generateResolvedKeybindings(t, n + 1, l, r);
      }
    }
    resolveKeyboardEvent(t) {
      let n = SV.toEnum(t.code);
      n === Go.NumpadEnter && (n = Go.Enter);
      const i = t.keyCode;
      if (i === ve.LeftArrow || i === ve.UpArrow || i === ve.RightArrow || i === ve.DownArrow || i === ve.Delete || i === ve.Insert || i === ve.Home || i === ve.End || i === ve.PageDown || i === ve.PageUp || i === ve.Backspace) {
        const a = KFt[i];
        a !== Go.DependsOnKbLayout && (n = a);
      } else if ((n === Go.Numpad1 || n === Go.Numpad2 || n === Go.Numpad3 || n === Go.Numpad4 || n === Go.Numpad5 || n === Go.Numpad6 || n === Go.Numpad7 || n === Go.Numpad8 || n === Go.Numpad9 || n === Go.Numpad0 || n === Go.NumpadDecimal) && i >= 0) {
        const a = KFt[i];
        a !== Go.DependsOnKbLayout && (n = a);
      }
      const r = t.ctrlKey || this._mapAltGrToCtrlAlt && t.altGraphKey,
        s = t.altKey || this._mapAltGrToCtrlAlt && t.altGraphKey,
        o = new s9e(r, t.shiftKey, s, t.metaKey, n);
      return new KHm(this, this._OS, [o]);
    }
    _resolveChord(t) {
      return t ? t instanceof s9e ? [t] : this.keyCodeChordToScanCodeChord(t) : [];
    }
    resolveKeybinding(t) {
      const n = t.chords.map(i => this._resolveChord(i));
      return this._toResolvedKeybinding(n);
    }
    static _redirectCharCode(t) {
      switch (t) {
        case Cn.U_IDEOGRAPHIC_FULL_STOP:
          return Cn.Period;
        case Cn.U_LEFT_CORNER_BRACKET:
          return Cn.OpenSquareBracket;
        case Cn.U_RIGHT_CORNER_BRACKET:
          return Cn.CloseSquareBracket;
        case Cn.U_LEFT_BLACK_LENTICULAR_BRACKET:
          return Cn.OpenSquareBracket;
        case Cn.U_RIGHT_BLACK_LENTICULAR_BRACKET:
          return Cn.CloseSquareBracket;
        case Cn.U_FULLWIDTH_SEMICOLON:
          return Cn.Semicolon;
        case Cn.U_FULLWIDTH_COMMA:
          return Cn.Comma;
      }
      return t;
    }
    static _charCodeToKb(t) {
      return t = this._redirectCharCode(t), t < pti.length ? pti[t] : null;
    }
    static getCharCode(t) {
      if (t.length === 0) return 0;
      const n = t.charCodeAt(0);
      switch (n) {
        case Cn.U_Combining_Grave_Accent:
          return Cn.U_GRAVE_ACCENT;
        case Cn.U_Combining_Acute_Accent:
          return Cn.U_ACUTE_ACCENT;
        case Cn.U_Combining_Circumflex_Accent:
          return Cn.U_CIRCUMFLEX;
        case Cn.U_Combining_Tilde:
          return Cn.U_SMALL_TILDE;
        case Cn.U_Combining_Macron:
          return Cn.U_MACRON;
        case Cn.U_Combining_Overline:
          return Cn.U_OVERLINE;
        case Cn.U_Combining_Breve:
          return Cn.U_BREVE;
        case Cn.U_Combining_Dot_Above:
          return Cn.U_DOT_ABOVE;
        case Cn.U_Combining_Diaeresis:
          return Cn.U_DIAERESIS;
        case Cn.U_Combining_Ring_Above:
          return Cn.U_RING_ABOVE;
        case Cn.U_Combining_Double_Acute_Accent:
          return Cn.U_DOUBLE_ACUTE_ACCENT;
      }
      return n;
    }
  };
(function () {
  function e(t, n, i) {
    for (let r = pti.length; r < t; r++) pti[r] = null;
    pti[t] = {
      keyCode: n,
      shiftKey: i
    };
  }
  for (let t = Cn.A; t <= Cn.Z; t++) e(t, ve.KeyA + (t - Cn.A), !0);
  for (let t = Cn.a; t <= Cn.z; t++) e(t, ve.KeyA + (t - Cn.a), !1);
  e(Cn.Semicolon, ve.Semicolon, !1), e(Cn.Colon, ve.Semicolon, !0), e(Cn.Equals, ve.Equal, !1), e(Cn.Plus, ve.Equal, !0), e(Cn.Comma, ve.Comma, !1), e(Cn.LessThan, ve.Comma, !0), e(Cn.Dash, ve.Minus, !1), e(Cn.Underline, ve.Minus, !0), e(Cn.Period, ve.Period, !1), e(Cn.GreaterThan, ve.Period, !0), e(Cn.Slash, ve.Slash, !1), e(Cn.QuestionMark, ve.Slash, !0), e(Cn.BackTick, ve.Backquote, !1), e(Cn.Tilde, ve.Backquote, !0), e(Cn.OpenSquareBracket, ve.BracketLeft, !1), e(Cn.OpenCurlyBrace, ve.BracketLeft, !0), e(Cn.Backslash, ve.Backslash, !1), e(Cn.Pipe, ve.Backslash, !0), e(Cn.CloseSquareBracket, ve.BracketRight, !1), e(Cn.CloseCurlyBrace, ve.BracketRight, !0), e(Cn.SingleQuote, ve.Quote, !1), e(Cn.DoubleQuote, ve.Quote, !0);
})(), I(), ut(), qn(), _h(), pr();
function oew(e) {
  const t = e.getValue("keyboard"),
    n = t?.dispatch === "keyCode" ? 1 : 0,
    i = !!t?.mapAltGrToCtrlAlt;
  return {
    dispatch: n,
    mapAltGrToCtrlAlt: i
  };
}
var aew = yn.as(gu.Configuration),
  cew = {
    id: "keyboard",
    order: 15,
    type: "object",
    title: k(2072, null),
    properties: {
      "keyboard.dispatch": {
        scope: 1,
        type: "string",
        enum: ["code", "keyCode"],
        default: "code",
        markdownDescription: k(2073, null),
        included: dp === Wl.Macintosh || dp === Wl.Linux
      },
      "keyboard.mapAltGrToCtrlAlt": {
        scope: 1,
        type: "boolean",
        default: !1,
        markdownDescription: k(2074, null),
        included: dp === Wl.Windows
      }
    }
  };
aew.registerConfiguration(cew), Sn(), I(), Mn(), nt();
var XHm = Zu("sharedKeyboardMapperCacheService"),
  lew = 8,
  uew = class {
    constructor() {
      this._mappers = new Map();
    }
    getOrCreate(e, t, n) {
      const i = `${t}|${e ? JSON.stringify(e) : ""}`;
      let r = this._mappers.get(i);
      return r || (r = n(), this._mappers.size >= lew && this._mappers.delete(this._mappers.keys().next().value), this._mappers.set(i, r)), r;
    }
  };
un(XHm, uew, 1, 1), Mn();
var H3a = class extends Ee {
  constructor(e, t, n) {
    super(), this._nativeKeyboardLayoutService = e, this._configurationService = t, this._sharedKeyboardMapperCache = n, this._onDidChangeKeyboardLayout = this._register(new be()), this.onDidChangeKeyboardLayout = this._onDidChangeKeyboardLayout.event, this._keyboardMapper = null, this._register(this._nativeKeyboardLayoutService.onDidChangeKeyboardLayout(async () => {
      this._keyboardMapper = null, this._onDidChangeKeyboardLayout.fire();
    })), this._register(t.onDidChangeConfiguration(async i => {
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
    const e = oew(this._configurationService);
    if (e.dispatch === 1) return this._sharedKeyboardMapperCache.getOrCreate(null, `fallback|${e.mapAltGrToCtrlAlt}`, () => new U3a(e.mapAltGrToCtrlAlt, dp));
    if (!this._keyboardMapper) {
      const t = this.getCurrentKeyboardLayout(),
        n = this.getRawKeyboardMapping();
      this._keyboardMapper = this._sharedKeyboardMapperCache.getOrCreate(n, `mapped|${e.mapAltGrToCtrlAlt}|${ZHm(t)}|${hew(t)}`, () => new iew(dew(t, n, e.mapAltGrToCtrlAlt)));
    }
    return this._keyboardMapper;
  }
  validateCurrentKeyboardMapping(e) {}
};
H3a = re([C(0, X$m), C(1, qt), C(2, XHm)], H3a);
function dew(e, t, n) {
  const i = ZHm(e);
  return dp === Wl.Windows ? new DYS(i, t, n) : !t || Object.keys(t).length === 0 ? new U3a(n, dp) : dp === Wl.Macintosh && e.id === "com.apple.keylayout.DVORAK-QWERTYCMD" ? new U3a(n, dp) : new YHm(i, t, n, dp);
}
function hew(e) {
  return dp === Wl.Macintosh && !!e && e.id === "com.apple.keylayout.DVORAK-QWERTYCMD";
}