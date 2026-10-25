tS.ID = "workbench.editor.settings2", tS.NUM_INSTANCES = 0, tS.SEARCH_DEBOUNCE = 200, tS.SETTING_UPDATE_FAST_DEBOUNCE = 200, tS.SETTING_UPDATE_SLOW_DEBOUNCE = 1e3, tS.CONFIG_SCHEMA_UPDATE_DELAYER = 500, tS.TOC_MIN_WIDTH = 100, tS.TOC_RESET_WIDTH = 200, tS.EDITOR_MIN_WIDTH = 500, tS.NARROW_TOTAL_WIDTH = tS.TOC_RESET_WIDTH + tS.EDITOR_MIN_WIDTH, tS.SUGGESTIONS = [`@${fnn}`, "@tag:notebookLayout", "@tag:notebookOutputLayout", `@tag:${aya}`, `@tag:${kRt}`, "@tag:sync", "@tag:usesOnlineServices", "@tag:telemetry", "@tag:accessibility", "@tag:preview", "@tag:experimental", `@${jCm}`, `@${R1r}`, `@${mce}scm`, `@${mce}explorer`, `@${mce}search`, `@${mce}debug`, `@${mce}extensions`, `@${mce}terminal`, `@${mce}task`, `@${mce}problems`, `@${mce}output`, `@${mce}comments`, `@${mce}remote`, `@${mce}timeline`, `@${mce}notebook`, `@${vnn}`], tS = re([C(1, Une), C(2, Fv), C(3, Gr), C(4, sg), C(5, wt), C(6, xCm), C(7, Gn), C(8, Tn), C(9, _n), C(10, ys), C(11, oE), C(12, Ua), C(13, gc), C(14, KE), C(15, Ko), C(16, l0), C(17, _2), C(18, Z_)], tS);
var YKn = Kn.Preferences,
  _YS = "settings.action.search",
  bYS = "settings.action.focusSettingsFile",
  yYS = "settings.action.focusSettingsFromSearch",
  SYS = "settings.action.focusSettingsList",
  kYS = "settings.action.focusTOC",
  wYS = "settings.action.focusSettingControl",
  CYS = "settings.action.focusLevelUp",
  TYS = "settings.switchToJSON";
yn.as(Bh.EditorPane).registerEditorPane(ZS.create(tS, tS.ID, k(8623, null)), [new uc(mGe)]);
var EYS = class {
  canSerialize(e) {
    return !0;
  }
  serialize(e) {
    return "";
  }
  deserialize(e) {
    return e.createInstance(mGe, Vfm());
  }
};
yn.as(Bh.EditorFactory).registerEditorSerializer(mGe.ID, EYS);
function IYS(e, t) {
  return K2(t, e.get(hn), e.get(ys), e.get(fu)).groupedEditors[0]?.group;
}
function LGe(e) {
  const t = e.get(hn).activeEditorPane;
  return t instanceof tS ? t : null;
}
function xYS(e) {
  LGe(e)?.focusSearch();
}
Ye(class extends vt {
  constructor() {
    super({
      id: _YS,
      precondition: rFe,
      keybinding: {
        primary: Me.CtrlCmd | ve.KeyF,
        weight: 100,
        when: null
      },
      category: YKn,
      f1: !0,
      title: De(8628, "Focus Settings Search")
    });
  }
  run(e) {
    xYS(e);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: ACm,
      precondition: rFe,
      keybinding: {
        primary: ve.Escape,
        weight: 100,
        when: OKn
      },
      category: YKn,
      f1: !0,
      title: De(8629, "Clear Settings Search Results")
    });
  }
  run(e) {
    LGe(e)?.clearSearchResults();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: bYS,
      precondition: he.and(OKn, Um.Visible.toNegated()),
      keybinding: {
        primary: ve.DownArrow,
        weight: 100,
        when: null
      },
      title: k(8624, null)
    });
  }
  run(e, t) {
    LGe(e)?.focusSettings();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: yYS,
      precondition: he.and(OKn, Um.Visible.toNegated()),
      keybinding: {
        primary: ve.DownArrow,
        weight: 200,
        when: null
      },
      title: k(8625, null)
    });
  }
  run(e, t) {
    LGe(e)?.focusSettings();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: SYS,
      precondition: he.and(rFe, DCm),
      keybinding: {
        primary: ve.Enter,
        weight: 200,
        when: null
      },
      title: k(8626, null)
    });
  }
  run(e) {
    const t = LGe(e);
    t instanceof tS && t.focusSettings();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: kYS,
      precondition: rFe,
      f1: !0,
      keybinding: [{
        primary: ve.LeftArrow,
        weight: 200,
        when: oya
      }],
      category: YKn,
      title: De(8630, "Focus Settings Table of Contents")
    });
  }
  run(e) {
    const t = LGe(e);
    t instanceof tS && t.focusTOC();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: wYS,
      precondition: he.and(rFe, oya),
      keybinding: {
        primary: ve.Enter,
        weight: 200
      },
      title: k(8627, null)
    });
  }
  run(e) {
    const t = LGe(e);
    if (!(t instanceof tS)) return;
    t.getContainer()?.ownerDocument.activeElement?.classList.contains("monaco-list") && t.focusSettings(!0);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: RCm,
      precondition: rFe,
      keybinding: {
        primary: Me.Shift | ve.F9,
        weight: 200,
        when: null
      },
      f1: !0,
      category: YKn,
      title: De(8631, "Show Setting Context Menu")
    });
  }
  run(e) {
    const t = LGe(e);
    t instanceof tS && t.showContextMenu();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: CYS,
      precondition: he.and(rFe, OKn.toNegated(), MCm.toNegated()),
      keybinding: {
        primary: ve.Escape,
        weight: 200,
        when: null
      },
      f1: !0,
      category: YKn,
      title: De(8632, "Move Focus Up One Level")
    });
  }
  run(e) {
    const t = LGe(e);
    t instanceof tS && (t.currentFocusContext === 3 ? t.focusSettings() : t.currentFocusContext === 2 ? t.focusTOC() : t.currentFocusContext === 1 && t.focusSearch());
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: TYS,
      title: De(8633, "Open Settings (JSON)"),
      icon: Aen,
      menu: [{
        id: Le.EditorTitle,
        when: he.and(MCm.toNegated(), rFe),
        group: "navigation",
        order: 1
      }]
    });
  }
  run(e, ...t) {
    const i = IYS(e, t)?.activeEditorPane;
    return i instanceof tS ? i.switchToSettingsFile() : null;
  }
}), I(), ut(), gn(), kg(), we(), ao(), nt(), rr(), Cc(), I(), YE(), ya(), rr();
var AYS = class {
  static hasOpenBrace(e) {
    for (; e.scan() !== Fbe.EOF;) if (e.getToken() === Fbe.OpenBraceToken) return !0;
    return !1;
  }
  static offsetToPosition(e, t) {
    let n = 0;
    const i = e.getEOL().length,
      r = e.getLineCount();
    for (let s = 1; s <= r; s++) {
      const o = e.getLineLength(s) + i,
        a = n + o;
      if (a > t) return new Yn(s, t - n + 1);
      n = a;
    }
    return new Yn(r, e.getLineMaxColumn(r));
  }
  static insertSnippet(e, t) {
    const n = e.getValueLengthInRange(new _t(1, 1, t.lineNumber, t.column));
    let i;
    (p => {
      p[p.INVALID = 0] = "INVALID", p[p.AFTER_OBJECT = 1] = "AFTER_OBJECT", p[p.BEFORE_OBJECT = 2] = "BEFORE_OBJECT";
    })(i || (i = {}));
    let r = 0,
      s = -1,
      o = 0;
    const a = PSo(e.getValue());
    let c = 0,
      l = 0;
    const u = (p, g) => {
      g !== 0 && c === 1 && l === 0 ? (r = g, s = p, o = g) : r !== 0 && (r = 0, s = a.getTokenOffset());
    };
    for (; a.scan() !== Fbe.EOF;) {
      const p = a.getPosition(),
        g = a.getToken();
      let f = !1;
      switch (g) {
        case Fbe.OpenBracketToken:
          f = !0, c++, u(p, 2);
          break;
        case Fbe.CloseBracketToken:
          f = !0, c--, u(p, 0);
          break;
        case Fbe.CommaToken:
          f = !0, u(p, 2);
          break;
        case Fbe.OpenBraceToken:
          f = !0, l++, u(p, 0);
          break;
        case Fbe.CloseBraceToken:
          f = !0, l--, u(p, 1);
          break;
        case Fbe.Trivia:
        case Fbe.LineBreakTrivia:
          f = !0;
      }
      if (p >= n && (r !== 0 || s !== -1)) {
        let v, b;
        return r !== 0 ? (v = f ? p : a.getTokenOffset(), b = r) : (v = s, b = o), b === 1 ? {
          position: this.offsetToPosition(e, v),
          prepend: ",",
          append: ""
        } : (a.setPosition(v), {
          position: this.offsetToPosition(e, v),
          prepend: "",
          append: this.hasOpenBrace(a) ? "," : ""
        });
      }
    }
    const h = e.getLineCount();
    return {
      position: new Yn(h, e.getLineMaxColumn(h)),
      prepend: `
[`,
      append: "]"
    };
  }
};
YE(), I(), jy(), Hr(), Xre(), tvt(), qn(), I(), ii(), tvt(), Xre();
var Oya = class MLr extends Tns {
    constructor(t, n) {
      if (super(), n.length === 0) throw C_("chords");
      this._os = t, this._chords = n;
    }
    getLabel() {
      const t = evt.toLabel(this._os, this._chords, n => this._getLabel(n));
      return t ? t.replace(/Enter/g, "\u23CE").replace(/Backspace/g, "\u232B").replace(/Space/g, "\u2423").replace(/Escape/g, "Esc") : null;
    }
    getAriaLabel() {
      return rhs.toLabel(this._os, this._chords, t => this._getAriaLabel(t));
    }
    isProperPrefixOf(t) {
      if (!(t instanceof MLr) || t._chords.length <= this._chords.length) return !1;
      for (let n = 0; n < this._chords.length; n++) if (!this._chords[n].equals(t._chords[n])) return !1;
      return !0;
    }
    replacePrefixAndGetUserSettingsLabel(t, n) {
      if (!(t instanceof MLr) || !(n instanceof MLr) || !t.isProperPrefixOf(this)) return null;
      const i = [...n._chords, ...this._chords.slice(t._chords.length)];
      return this.getUserSettingsLabel(i);
    }
    getElectronAccelerator() {
      return this._chords.length > 1 || this._chords[0].isDuplicateModifierCase() ? null : nnl.toLabel(this._os, this._chords, t => this._getElectronAccelerator(t));
    }
    getUserSettingsLabel(t) {
      return _1i.toLabel(this._os, t ?? this._chords, n => this._getUserSettingsLabel(n));
    }
    isWYSIWYG() {
      return this._chords.every(t => this._isWYSIWYG(t));
    }
    hasMultipleChords() {
      return this._chords.length > 1;
    }
    getChords() {
      return this._chords.map(t => this._getChord(t));
    }
    _getChord(t) {
      return new NUc(t.ctrlKey, t.shiftKey, t.altKey, t.metaKey, this._getLabel(t), this._getAriaLabel(t));
    }
    getDispatchChords() {
      return this._dispatchChords ??= Object.freeze(this._chords.map(t => this._getChordDispatch(t))), this._dispatchChords;
    }
    getSingleModifierDispatchChords() {
      return this._chords.map(t => this._getSingleModifierChordDispatch(t));
    }
  },
  RYS = !1;
function MYS(e) {
  RYS && console.info(e);
}
var XKn = class extends Oya {
    constructor(e, t) {
      super(Wl.Windows, t), this._mapper = e;
    }
    _getLabel(e) {
      return e.isDuplicateModifierCase() ? "" : this._mapper.getUILabelForKeyCode(e.keyCode);
    }
    _getUSLabelForKeybinding(e) {
      return e.isDuplicateModifierCase() ? "" : UP.toString(e.keyCode);
    }
    getUSLabel() {
      return evt.toLabel(this._os, this._chords, e => this._getUSLabelForKeybinding(e));
    }
    _getAriaLabel(e) {
      return e.isDuplicateModifierCase() ? "" : this._mapper.getAriaLabelForKeyCode(e.keyCode);
    }
    _getElectronAccelerator(e) {
      return this._mapper.getElectronAcceleratorForKeyBinding(e);
    }
    _getUserSettingsLabel(e) {
      if (e.isDuplicateModifierCase()) return "";
      const t = this._mapper.getUserSettingsLabelForKeyCode(e.keyCode);
      return t && t.toLowerCase();
    }
    _isWYSIWYG(e) {
      return this.__isWYSIWYG(e.keyCode);
    }
    __isWYSIWYG(e) {
      if (e === ve.LeftArrow || e === ve.UpArrow || e === ve.RightArrow || e === ve.DownArrow) return !0;
      const t = this._mapper.getAriaLabelForKeyCode(e),
        n = this._mapper.getUserSettingsLabelForKeyCode(e);
      return t === n;
    }
    _getChordDispatch(e) {
      if (e.isModifierKey()) return null;
      let t = "";
      return e.ctrlKey && (t += "ctrl+"), e.shiftKey && (t += "shift+"), e.altKey && (t += "alt+"), e.metaKey && (t += "meta+"), t += UP.toString(e.keyCode), t;
    }
    _getSingleModifierChordDispatch(e) {
      return e.keyCode === ve.Ctrl && !e.shiftKey && !e.altKey && !e.metaKey ? "ctrl" : e.keyCode === ve.Shift && !e.ctrlKey && !e.altKey && !e.metaKey ? "shift" : e.keyCode === ve.Alt && !e.ctrlKey && !e.shiftKey && !e.metaKey ? "alt" : e.keyCode === ve.Meta && !e.ctrlKey && !e.shiftKey && !e.altKey ? "meta" : null;
    }
    static getProducedCharCode(e, t) {
      return t ? e.ctrlKey && e.shiftKey && e.altKey ? t.withShiftAltGr : e.ctrlKey && e.altKey ? t.withAltGr : e.shiftKey ? t.withShift : t.value : null;
    }
    static getProducedChar(e, t) {
      const n = this.getProducedCharCode(e, t);
      return n === null || n.length === 0 ? " --- " : "  " + n + "  ";
    }
  },
  DYS = class {
    constructor(e, t, n) {
      this._isUSStandard = e, this._mapAltGrToCtrlAlt = n, this._keyCodeToLabel = [], this._scanCodeToKeyCode = [], this._keyCodeToLabel = [], this._keyCodeExists = [], this._keyCodeToLabel[ve.Unknown] = UP.toString(ve.Unknown);
      for (let o = Go.None; o < Go.MAX_VALUE; o++) {
        const a = pY[o];
        a !== ve.DependsOnKbLayout && (this._scanCodeToKeyCode[o] = a, this._keyCodeToLabel[a] = UP.toString(a), this._keyCodeExists[a] = !0);
      }
      const i = [];
      let r = !1;
      this._codeInfo = [];
      for (const o in t) if (t.hasOwnProperty(o)) {
        const a = SV.toEnum(o);
        if (a === Go.None) {
          MYS(`Unknown scanCode ${o} in mapping.`);
          continue;
        }
        const c = t[o],
          l = pY[a];
        if (l !== ve.DependsOnKbLayout) {
          const b = Xyi[c.vkey] || ve.Unknown;
          if (b === ve.Unknown || l === b || a !== Go.NumpadComma) continue;
        }
        const u = c.value,
          h = c.withShift,
          p = c.withAltGr,
          g = c.withShiftAltGr,
          f = Xyi[c.vkey] || ve.Unknown,
          v = {
            scanCode: a,
            keyCode: f,
            value: u,
            withShift: h,
            withAltGr: p,
            withShiftAltGr: g
          };
        if (this._codeInfo[a] = v, this._scanCodeToKeyCode[a] = f, f === ve.Unknown) continue;
        if (this._keyCodeExists[f] = !0, u.length === 0) this._keyCodeToLabel[f] = null;else if (u.length > 1) this._keyCodeToLabel[f] = u;else {
          const b = u.charCodeAt(0);
          if (b >= Cn.a && b <= Cn.z) {
            const y = Cn.A + (b - Cn.a);
            i[y] = !0, r = !0, this._keyCodeToLabel[f] = String.fromCharCode(Cn.A + (b - Cn.a));
          } else b >= Cn.A && b <= Cn.Z ? (i[b] = !0, r = !0, this._keyCodeToLabel[f] = u) : this._keyCodeToLabel[f] = u;
        }
      }
      const s = (o, a) => {
        i[o] || (this._keyCodeToLabel[a] = String.fromCharCode(o));
      };
      if (s(Cn.A, ve.KeyA), s(Cn.B, ve.KeyB), s(Cn.C, ve.KeyC), s(Cn.D, ve.KeyD), s(Cn.E, ve.KeyE), s(Cn.F, ve.KeyF), s(Cn.G, ve.KeyG), s(Cn.H, ve.KeyH), s(Cn.I, ve.KeyI), s(Cn.J, ve.KeyJ), s(Cn.K, ve.KeyK), s(Cn.L, ve.KeyL), s(Cn.M, ve.KeyM), s(Cn.N, ve.KeyN), s(Cn.O, ve.KeyO), s(Cn.P, ve.KeyP), s(Cn.Q, ve.KeyQ), s(Cn.R, ve.KeyR), s(Cn.S, ve.KeyS), s(Cn.T, ve.KeyT), s(Cn.U, ve.KeyU), s(Cn.V, ve.KeyV), s(Cn.W, ve.KeyW), s(Cn.X, ve.KeyX), s(Cn.Y, ve.KeyY), s(Cn.Z, ve.KeyZ), !r) {
        const o = (a, c) => {
          this._keyCodeToLabel[a] = String.fromCharCode(c);
        };
        o(ve.Semicolon, Cn.Semicolon), o(ve.Equal, Cn.Equals), o(ve.Comma, Cn.Comma), o(ve.Minus, Cn.Dash), o(ve.Period, Cn.Period), o(ve.Slash, Cn.Slash), o(ve.Backquote, Cn.BackTick), o(ve.BracketLeft, Cn.OpenSquareBracket), o(ve.Backslash, Cn.Backslash), o(ve.BracketRight, Cn.CloseSquareBracket), o(ve.Quote, Cn.SingleQuote);
      }
    }
    dumpDebugInfo() {
      const e = [],
        t = [Go.ArrowUp, Go.Numpad0];
      let n = 0;
      e.push("-----------------------------------------------------------------------------------------------------------------------------------------");
      for (let i = Go.None; i < Go.MAX_VALUE; i++) {
        if (pY[i] !== ve.DependsOnKbLayout && t.indexOf(i) === -1) continue;
        n % 6 === 0 && (e.push("|       HW Code combination      |  Key  |    KeyCode combination    |          UI label         |        User settings       | WYSIWYG |"), e.push("-----------------------------------------------------------------------------------------------------------------------------------------")), n++;
        const r = this._codeInfo[i],
          s = SV.toString(i),
          o = [0, 2, 5, 7];
        for (const a of o) {
          const c = !!(a & 1),
            l = !!(a & 2),
            u = !!(a & 4),
            h = new s9e(c, l, u, !1, i),
            p = this._resolveChord(h),
            g = p ? UP.toString(p.keyCode) : null,
            f = p ? new XKn(this, [p]) : null,
            v = `${c ? "Ctrl+" : ""}${l ? "Shift+" : ""}${u ? "Alt+" : ""}${s}`,
            b = f ? f.getAriaLabel() : null,
            y = b ? b.replace(/Control\+/, "Ctrl+") : null,
            w = f ? f.getUserSettingsLabel() : null,
            E = XKn.getProducedChar(h, r),
            x = g ? `${c ? "Ctrl+" : ""}${l ? "Shift+" : ""}${u ? "Alt+" : ""}${g}` : null,
            M = (f ? f.isWYSIWYG() : !1) ? "       " : "   NO  ";
          e.push(`| ${this._leftPad(v, 30)} | ${E} | ${this._leftPad(x, 25)} | ${this._leftPad(y, 25)} |  ${this._leftPad(w, 25)} | ${M} |`);
        }
        e.push("-----------------------------------------------------------------------------------------------------------------------------------------");
      }
      return e.join(`
`);
    }
    _leftPad(e, t) {
      for (e === null && (e = "null"); e.length < t;) e = " " + e;
      return e;
    }
    getUILabelForKeyCode(e) {
      return this._getLabelForKeyCode(e);
    }
    getAriaLabelForKeyCode(e) {
      return this._getLabelForKeyCode(e);
    }
    getUserSettingsLabelForKeyCode(e) {
      return this._isUSStandard ? UP.toUserSettingsUS(e) : UP.toUserSettingsGeneral(e);
    }
    getElectronAcceleratorForKeyBinding(e) {
      return UP.toElectronAccelerator(e.keyCode);
    }
    _getLabelForKeyCode(e) {
      return this._keyCodeToLabel[e] || UP.toString(ve.Unknown);
    }
    resolveKeyboardEvent(e) {
      const t = e.ctrlKey || this._mapAltGrToCtrlAlt && e.altGraphKey,
        n = e.altKey || this._mapAltGrToCtrlAlt && e.altGraphKey,
        i = new mY(t, e.shiftKey, n, e.metaKey, e.keyCode);
      return new XKn(this, [i]);
    }
    _resolveChord(e) {
      if (!e) return null;
      if (e instanceof mY) return this._keyCodeExists[e.keyCode] ? e : null;
      const t = this._scanCodeToKeyCode[e.scanCode] || ve.Unknown;
      return t === ve.Unknown || !this._keyCodeExists[t] ? null : new mY(e.ctrlKey, e.shiftKey, e.altKey, e.metaKey, t);
    }
    resolveKeybinding(e) {
      const t = y0r(e.chords.map(n => this._resolveChord(n)));
      return t.length > 0 ? [new XKn(this, t)] : [];
    }
  };
us(), RV(), Ab(), Ir(), Ui(), py(), QS();
var PYS = k(8527, null),
  Fya = class extends Ee {
    constructor(e, t, n) {
      super(), this._editor = e, this._instantiationService = t, this._userDataProfileService = n, this._keybindingDecorationRenderer = this._register(new on()), this._defineWidget = this._register(this._instantiationService.createInstance(jjn, this._editor)), this._register(this._editor.onDidChangeModel(i => this._update())), this._update();
    }
    _update() {
      this._keybindingDecorationRenderer.value = Z0m(this._editor, this._userDataProfileService) ? this._instantiationService.createInstance(Y1r, this._editor) : void 0;
    }
    showDefineKeybindingWidget() {
      Z0m(this._editor, this._userDataProfileService) && this._defineWidget.start().then(e => this._onAccepted(e));
    }
    _onAccepted(e) {
      if (this._editor.focus(), e && this._editor.hasModel()) {
        new RegExp(/\\/g).test(e) && (e = e.slice(0, -1) + "\\\\");
        let i = ["{", '	"key": ' + JSON.stringify(e) + ",", '	"command": "${1:commandId}",', '	"when": "${2:editorTextFocus}"', "}$0"].join(`
`);
        const r = AYS.insertSnippet(this._editor.getModel(), this._editor.getPosition());
        i = r.prepend + i + r.append, this._editor.setPosition(r.position), Ew.get(this._editor)?.insert(i, {
          overwriteBefore: 0,
          overwriteAfter: 0
        });
      }
    }
  };
Fya = re([C(1, wt), C(2, Z_)], Fya);
var Y1r = class extends Ee {
  constructor(e, t) {
    super(), this._editor = e, this._keybindingService = t, this._dec = this._editor.createDecorationsCollection(), this._updateDecorations = this._register(new sc(() => this._updateDecorationsNow(), 500));
    const n = al(this._editor.getModel());
    this._register(n.onDidChangeContent(() => this._updateDecorations.schedule())), this._register(this._keybindingService.onDidUpdateKeybindings(() => this._updateDecorations.schedule())), this._register({
      dispose: () => {
        this._dec.clear(), this._updateDecorations.cancel();
      }
    }), this._updateDecorations.schedule();
  }
  _updateDecorationsNow() {
    const e = al(this._editor.getModel()),
      t = [],
      n = UZi(e.getValue());
    if (n && Array.isArray(n.children)) for (let i = 0, r = n.children.length; i < r; i++) {
      const s = n.children[i],
        o = this._getDecorationForEntry(e, s);
      o !== null && t.push(o);
    }
    this._dec.set(t);
  }
  _getDecorationForEntry(e, t) {
    if (!Array.isArray(t.children)) return null;
    for (let n = 0, i = t.children.length; n < i; n++) {
      const r = t.children[n];
      if (r.type !== "property" || !Array.isArray(r.children) || r.children.length !== 2 || r.children[0].value !== "key") continue;
      const o = r.children[1];
      if (o.type !== "string") continue;
      const a = this._keybindingService.resolveUserBinding(o.value);
      if (a.length === 0) return this._createDecoration(!0, null, null, e, o);
      const c = a[0];
      let l = null;
      if (c instanceof XKn && (l = c.getUSLabel()), !c.isWYSIWYG()) {
        const h = c.getLabel();
        return typeof h == "string" && o.value.toLowerCase() === h.toLowerCase() ? null : this._createDecoration(!1, c.getLabel(), l, e, o);
      }
      if (/abnt_|oem_/.test(o.value)) return this._createDecoration(!1, c.getLabel(), l, e, o);
      const u = c.getUserSettingsLabel();
      return typeof u == "string" && !Y1r._userSettingsFuzzyEquals(o.value, u) ? this._createDecoration(!1, c.getLabel(), l, e, o) : null;
    }
    return null;
  }
  static _userSettingsFuzzyEquals(e, t) {
    if (e = e.trim().toLowerCase(), t = t.trim().toLowerCase(), e === t) return !0;
    const n = Vqn.parseKeybinding(e),
      i = Vqn.parseKeybinding(t);
    return n === null && i === null ? !0 : !n || !i ? !1 : n.equals(i);
  }
  _createDecoration(e, t, n, i, r) {
    let s, o, a;
    e ? (s = new Lc().appendText(PYS), o = "keybindingError", a = jS(wwi)) : (n && t !== n ? s = new Lc(k(8528, null, t, n)) : s = new Lc(k(8529, null, t)), o = "keybindingInfo", a = jS(Cwi));
    const c = i.getPositionAt(r.offset),
      l = i.getPositionAt(r.offset + r.length);
    return {
      range: new _t(c.lineNumber, c.column, l.lineNumber, l.column),
      options: {
        description: "keybindings-widget",
        stickiness: 1,
        className: o,
        hoverMessage: s,
        overviewRuler: {
          color: a,
          position: ME.Right
        }
      }
    };
  }
};
Y1r = re([C(1, Yr)], Y1r);
function Z0m(e, t) {
  const n = e.getModel();
  return n ? xc(n.uri, t.currentProfile.keybindingsResource) : !1;
}
vp(n4o, Fya, 1), I(), QS(), br(), Ls(), Ky(), nt(), we(), Bg(), ES(), Sn(), Mn();
var Bya = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.instantiationService = e, this.configurationService = t, this.extensionManagementService = n, this.extensionEnablementService = i, this._installedExtensions = this.extensionManagementService.getInstalled(1).then(r => r.filter(s => this.extensionEnablementService.isEnabled(s)).filter(s => s.manifest && s.manifest.contributes && s.manifest.contributes.configuration).filter(s => !!s.identifier.uuid));
  }
  get remoteSearchAllowed() {
    return this.configurationService.getValue().workbench.settings.enableNaturalLanguageSearch;
  }
  getRemoteSearchProvider(e) {
    if (this.remoteSearchAllowed) return this._remoteSearchProvider ??= this.instantiationService.createInstance(Hya), this._remoteSearchProvider.setFilter(e), this._remoteSearchProvider;
  }
  getLocalSearchProvider(e) {
    return this.instantiationService.createInstance($ya, e);
  }
};
Bya = re([C(0, wt), C(1, qt), C(2, KE), C(3, qk)], Bya);
function Uya(e) {
  return e.replace(/[":]/g, " ").replace(/  /g, " ").trim();
}
var $ya = class {
  constructor(e, t) {
    this._filter = e, this.configurationService = t, this._filter = Uya(this._filter);
  }
  searchModel(e, t) {
    if (!this._filter) return Promise.resolve(null);
    const n = a => {
        let {
          matches: c,
          matchType: l,
          keyMatchScore: u
        } = new LYS(this._filter, a, !0, this.configurationService);
        return l === cP.None || c.length === 0 ? null : (jb(this._filter, a.key) && (l = cP.ExactMatch), {
          matches: c,
          matchType: l,
          keyMatchScore: u,
          score: 0
        });
      },
      i = e.filterSettings(this._filter, this.getGroupFilter(this._filter), n),
      r = Math.max(...i.map(a => a.matchType & Frp)),
      s = cP.DescriptionOrValueMatch | cP.LanguageTagSettingMatch,
      o = i.filter(a => a.matchType & r || a.matchType & s || a.matchType === cP.ExactMatch);
    return Promise.resolve({
      filterMatches: o,
      exactMatch: o.some(a => a.matchType === cP.ExactMatch)
    });
  }
  getGroupFilter(e) {
    const t = Yvn(e, !1, {
      global: !0
    });
    return n => n.id !== "defaultOverrides" && t.test(n.title);
  }
};
$ya = re([C(1, qt)], $ya);
var LYS = class {
    constructor(e, t, n, i) {
      this.searchDescription = n, this.configurationService = i, this.matchType = cP.None, this.keyMatchScore = 0, this.matches = eg(this._findMatchesInSetting(e, t), r => `${r.startLineNumber}_${r.startColumn}_${r.endLineNumber}_${r.endColumn}_`);
    }
    _findMatchesInSetting(e, t) {
      return this._doFindMatchesInSetting(e, t);
    }
    _keyToLabel(e) {
      return e.replace(/[-._]/g, " ").replace(/([a-z]+)([A-Z])/g, "$1 $2").replace(/([A-Za-z]+)(\d+)/g, "$1 $2").replace(/(\d+)([A-Za-z]+)/g, "$1 $2").toLowerCase();
    }
    _toAlphaNumeric(e) {
      return e.replace(/[^A-Za-z0-9]+/g, "");
    }
    _doFindMatchesInSetting(e, t) {
      const n = new Map(),
        i = new Map(),
        r = new Map(),
        s = this._keyToLabel(t.key),
        o = new Set(e.split(" "));
      for (const f of o) {
        const v = HMe(f, s, !0);
        v?.length && i.set(f, v.map(b => this.toKeyRange(t, b)));
      }
      i.size === o.size ? this.matchType |= cP.AllWordsInSettingsLabel : i.size >= 2 && (this.matchType |= cP.ContiguousWordsInSettingsLabel, this.keyMatchScore = i.size);
      const a = this._toAlphaNumeric(e),
        c = this._toAlphaNumeric(t.key),
        l = cXe(a, c);
      if (l?.length && (i.set(t.key, l.map(f => this.toKeyRange(t, f))), this.matchType |= cP.ContiguousQueryInSettingId), this.matchType === cP.None) {
        i.clear();
        for (const f of o) {
          const v = HMe(f, s, !1);
          v?.length && i.set(f, v.map(b => this.toKeyRange(t, b)));
        }
        if (i.size >= 2 || i.size === 1 && o.size === 1) this.matchType |= cP.NonContiguousWordsInSettingsLabel, this.keyMatchScore = i.size;else {
          const f = Cus(a, c);
          f?.length && (i.set(t.key, f.map(v => this.toKeyRange(t, v))), this.matchType |= cP.NonContiguousQueryInSettingId);
        }
      }
      if (t.overrides?.length && this.matchType !== cP.None) return this.matchType = cP.LanguageTagSettingMatch, [...(i.size ? Array.from(i.values()).flat() : [])];
      const u = this.matchType >= cP.ContiguousWordsInSettingsLabel;
      if (this.searchDescription && !u) {
        for (const f of o) for (let v = 0; v < t.description.length; v++) {
          const b = cXe(f, t.description[v]);
          b?.length && n.set(f, b.map(y => this.toDescriptionRange(t, y, v)));
        }
        n.size === o.size ? this.matchType |= cP.DescriptionOrValueMatch : n.clear();
      }
      if (!u) if (t.enum?.length) {
        for (const f of t.enum) if (typeof f == "string") {
          r.clear();
          for (const v of o) {
            const b = cXe(v, f);
            b?.length && r.set(v, b.map(y => this.toValueRange(t, y)));
          }
          if (r.size === o.size) {
            this.matchType |= cP.DescriptionOrValueMatch;
            break;
          } else r.clear();
        }
      } else {
        const f = this.configurationService.getValue(t.key);
        if (typeof f == "string") {
          for (const v of o) {
            const b = cXe(v, f);
            b?.length && r.set(v, b.map(y => this.toValueRange(t, y)));
          }
          r.size === o.size ? this.matchType |= cP.DescriptionOrValueMatch : r.clear();
        }
      }
      const h = n.size ? Array.from(n.values()).flat() : [],
        p = i.size ? Array.from(i.values()).flat() : [],
        g = r.size ? Array.from(r.values()).flat() : [];
      return [...h, ...p, ...g];
    }
    toKeyRange(e, t) {
      return {
        startLineNumber: e.keyRange.startLineNumber,
        startColumn: e.keyRange.startColumn + t.start,
        endLineNumber: e.keyRange.startLineNumber,
        endColumn: e.keyRange.startColumn + t.end
      };
    }
    toDescriptionRange(e, t, n) {
      const i = e.descriptionRanges[n];
      return i ? {
        startLineNumber: i.startLineNumber,
        startColumn: i.startColumn + t.start,
        endLineNumber: i.endLineNumber,
        endColumn: i.startColumn + t.end
      } : ML;
    }
    toValueRange(e, t) {
      return {
        startLineNumber: e.valueRange.startLineNumber,
        startColumn: e.valueRange.startColumn + t.start + 1,
        endLineNumber: e.valueRange.startLineNumber,
        endColumn: e.valueRange.startColumn + t.end + 1
      };
    }
  },
  NYS = class {
    constructor(e) {
      this.aiRelatedInformationService = e, this.settingKeys = [], this.settingsRecord = {};
    }
    updateModel(e) {
      e !== this.currentPreferencesModel && (this.currentPreferencesModel = e, this.refresh());
    }
    refresh() {
      if (this.settingKeys = [], this.settingsRecord = {}, !(!this.currentPreferencesModel || !this.aiRelatedInformationService.isEnabled())) {
        for (const e of this.currentPreferencesModel.settingsGroups) if (e.id !== "mostCommonlyUsed") for (const t of e.sections) for (const n of t.settings) this.settingKeys.push(n.key), this.settingsRecord[n.key] = n;
      }
    }
    getSettingKeys() {
      return this.settingKeys;
    }
    getSettingsRecord() {
      return this.settingsRecord;
    }
  },
  ZKn = class {
    constructor(e) {
      this.aiRelatedInformationService = e, this._filter = "", this._keysProvider = new NYS(e);
    }
    setFilter(e) {
      this._filter = Uya(e);
    }
    async searchModel(e, t) {
      return !this._filter || !this.aiRelatedInformationService.isEnabled() ? null : (this._keysProvider.updateModel(e), {
        filterMatches: await this.getAiRelatedInformationItems(t),
        exactMatch: !1
      });
    }
    async getAiRelatedInformationItems(e) {
      const t = this._keysProvider.getSettingsRecord(),
        n = [],
        i = await this.aiRelatedInformationService.getRelatedInformation(this._filter, [Jea.SettingInformation], e);
      i.sort((r, s) => s.weight - r.weight);
      for (const r of i) {
        if (n.length === ZKn.AI_RELATED_INFORMATION_MAX_PICKS) break;
        const s = r.setting;
        n.push({
          setting: t[s],
          matches: [t[s].range],
          matchType: cP.RemoteMatch,
          keyMatchScore: 0,
          score: r.weight
        });
      }
      return n;
    }
  };
ZKn.AI_RELATED_INFORMATION_MAX_PICKS = 5, ZKn = re([C(0, kGn)], ZKn);
var X1r = class DLr {
  constructor() {
    this._filter = "", this._documents = [], this._settingsRecord = {};
  }
  setFilter(t) {
    this._filter = Uya(t);
  }
  keyToLabel(t) {
    return t.replace(/[-._]/g, " ").replace(/([a-z]+)([A-Z])/g, "$1 $2").replace(/([A-Za-z]+)(\d+)/g, "$1 $2").replace(/(\d+)([A-Za-z]+)/g, "$1 $2").toLowerCase();
  }
  settingItemToEmbeddingString(t) {
    let n = `Setting Id: ${t.key}
`;
    return n += `Label: ${this.keyToLabel(t.key)}
`, n += `Description: ${t.description}
`, n;
  }
  async searchModel(t, n) {
    if (!this._filter) return null;
    if (this._currentPreferencesModel !== t) {
      this._currentPreferencesModel = t, this._documents = [], this._settingsRecord = {};
      for (const i of t.settingsGroups) if (i.id !== "mostCommonlyUsed") for (const r of i.sections) for (const s of r.settings) this._documents.push({
        key: s.key,
        textChunks: [this.settingItemToEmbeddingString(s)]
      }), this._settingsRecord[s.key] = s;
    }
    return {
      filterMatches: await this.getTfIdfItems(n),
      exactMatch: !1
    };
  }
  async getTfIdfItems(t) {
    const n = [],
      i = new Jkm();
    i.updateDocuments(this._documents);
    const r = i.calculateScores(this._filter, t);
    r.sort((o, a) => a.score - o.score);
    const s = r[0].score;
    if (s < DLr.TF_IDF_PRE_NORMALIZE_THRESHOLD) return [];
    for (const o of r) {
      if (o.score / s < DLr.TF_IDF_POST_NORMALIZE_THRESHOLD || n.length === DLr.TF_IDF_MAX_PICKS) break;
      const a = o.key;
      n.push({
        setting: this._settingsRecord[a],
        matches: [this._settingsRecord[a].range],
        matchType: cP.RemoteMatch,
        keyMatchScore: 0,
        score: o.score
      });
    }
    return n;
  }
};
X1r.TF_IDF_PRE_NORMALIZE_THRESHOLD = 50, X1r.TF_IDF_POST_NORMALIZE_THRESHOLD = .7, X1r.TF_IDF_MAX_PICKS = 5;
var OYS = X1r,
  Hya = class {
    constructor(e) {
      this.aiRelatedInformationService = e, this.filter = "";
    }
    initializeSearchProviders() {
      this.aiRelatedInformationService.isEnabled() && (this.adaSearchProvider ??= new ZKn(this.aiRelatedInformationService)), this.tfIdfSearchProvider ??= new OYS();
    }
    setFilter(e) {
      this.initializeSearchProviders(), this.filter = e, this.adaSearchProvider && this.adaSearchProvider.setFilter(e), this.tfIdfSearchProvider.setFilter(e);
    }
    async searchModel(e, t) {
      if (!this.filter) return null;
      if (!this.adaSearchProvider) return this.tfIdfSearchProvider.searchModel(e, t);
      let n = await this.adaSearchProvider.searchModel(e, t);
      return n?.filterMatches.length || !t.isCancellationRequested && (n = await this.tfIdfSearchProvider.searchModel(e, t), n?.filterMatches.length) ? n : null;
    }
  };
Hya = re([C(0, kGn)], Hya), un(xCm, Bya, 1), I(), ut(), ni(), nt(), pr(), Uu(), ms(), Nc(), I(), ut(), Qt(), hHe(), jl(), Nd(), El(), nt(), Gl(), iHe(), mc(), we(), kd(), I(), Jt(), ro(), Si(), Ct(), Hr(), we(), Cc(), kd(), wd(), ut(), ni(), dn(), Id(), nt(), ms(), $i();
var Q0m = "transientWordWrapState",
  Wya = "isWordWrapMinified",
  Gya = "isDominatedByLongLines",
  J0m = new Mt("canToggleWordWrap", !1, !0),
  e1m = new Mt("editorWordWrap", !1, k(5010, null));
function aFe(e, t, n) {
  n.setTransientModelProperty(e, Q0m, t);
}
function Tnn(e, t) {
  return t.getTransientModelProperty(e, Q0m);
}