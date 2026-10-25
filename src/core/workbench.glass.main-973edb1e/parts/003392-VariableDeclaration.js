var SVi = class {
  static _readModifiers(t) {
    t = t.toLowerCase().trim();
    let e = !1,
      n = !1,
      i = !1,
      r = !1,
      s;
    do s = !1, /^ctrl(\+|\-)/.test(t) && (e = !0, t = t.substr(5), s = !0), /^shift(\+|\-)/.test(t) && (n = !0, t = t.substr(6), s = !0), /^alt(\+|\-)/.test(t) && (i = !0, t = t.substr(4), s = !0), /^meta(\+|\-)/.test(t) && (r = !0, t = t.substr(5), s = !0), /^win(\+|\-)/.test(t) && (r = !0, t = t.substr(4), s = !0), /^cmd(\+|\-)/.test(t) && (r = !0, t = t.substr(4), s = !0); while (s);
    let o;
    const a = t.indexOf(" ");
    return a > 0 ? (o = t.substring(0, a), t = t.substring(a)) : (o = t, t = ""), {
      remains: t,
      ctrl: e,
      shift: n,
      alt: i,
      meta: r,
      key: o
    };
  }
  static parseChord(t) {
    const e = this._readModifiers(t),
      n = e.key.match(/^\[([^\]]+)\]$/);
    if (n) {
      const r = n[1],
        s = Ute.lowerCaseToEnum(r);
      return [new Jtt(e.ctrl, e.shift, e.alt, e.meta, s), e.remains];
    }
    const i = D6.fromUserSettings(e.key);
    return [new eoe(e.ctrl, e.shift, e.alt, e.meta, i), e.remains];
  }
  static parseKeybinding(t) {
    if (!t) return null;
    const e = [];
    let n;
    for (; t.length > 0;) [n, t] = this.parseChord(t), e.push(n);
    return e.length > 0 ? new a7t(e) : null;
  }
};
Jke(), Oa(), Ve(), sp(), Ri(), Rr(), T8t(), ss(), ds(), yX(), Vi(), fs(), Un(), hW(), E(), ho(), Xn(), ba(), bi(), qt(), dah(), Oa(), Ve(), Lt(), E(), ba(), Vi();
var kVi = {
    kind: 0
  },
  uKE = {
    kind: 1
  };
function dKE(t, e, n) {
  return {
    kind: 2,
    commandId: t,
    commandArgs: e,
    isBubble: n
  };
}
var hKE = ["explorer.newFile"],
  pKE = class loo {
    constructor(e, n, i, r) {
      this._log = i, this._filter = r, this._defaultKeybindings = e, this._defaultBoundCommands = new Map();
      for (const s of e) {
        const o = s.command;
        o && o.charAt(0) !== "-" && this._defaultBoundCommands.set(o, !0);
      }
      this._map = new Map(), this._lookupMap = new Map(), this._referenceMap = new Map(), this._keybindings = loo.handleRemovals([].concat(e).concat(n));
      for (let s = 0, o = this._keybindings.length; s < o; s++) {
        const a = this._keybindings[s];
        if (a.chords.length === 0) continue;
        const l = a.when?.substituteConstants();
        l && l.type === 0 || this._addKeyPress(a.chords[0], a);
      }
    }
    static _isTargetedForRemoval(e, n, i) {
      if (n) {
        for (let r = 0; r < n.length; r++) if (n[r] !== e.chords[r]) return !1;
      }
      return !(i && i.type !== 1 && (!e.when || !jQy(i, e.when)));
    }
    static handleRemovals(e) {
      const n = new Map();
      for (let r = 0, s = e.length; r < s; r++) {
        const o = e[r];
        if (o.command && o.command.charAt(0) === "-") {
          const a = o.command.substring(1);
          n.has(a) ? n.get(a).push(o) : n.set(a, [o]);
        }
      }
      if (n.size === 0) return e;
      const i = [];
      for (let r = 0, s = e.length; r < s; r++) {
        const o = e[r];
        if (!o.command || o.command.length === 0) {
          i.push(o);
          continue;
        }
        if (o.command.charAt(0) === "-") continue;
        const a = n.get(o.command);
        if (!a || !o.isDefault) {
          i.push(o);
          continue;
        }
        let l = !1;
        for (const c of a) {
          const u = c.when;
          if (this._isTargetedForRemoval(o, c.chords, u)) {
            l = !0;
            break;
          }
        }
        if (!l) {
          i.push(o);
          continue;
        }
      }
      return i;
    }
    _addKeyPress(e, n) {
      this._addToReferenceMap(n);
      const i = this._map.get(e);
      if (typeof i > "u") {
        this._map.set(e, [n]), this._addToLookupMap(n);
        return;
      }
      for (let r = i.length - 1; r >= 0; r--) {
        const s = i[r];
        if (s.command === n.command) continue;
        let o = !0;
        for (let a = 1; a < s.chords.length && a < n.chords.length; a++) if (s.chords[a] !== n.chords[a]) {
          o = !1;
          break;
        }
        o && loo.whenIsEntirelyIncluded(s.when, n.when) && this._removeFromLookupMap(s);
      }
      i.push(n), this._addToLookupMap(n);
    }
    _addToReferenceMap(e) {
      if (!e.command) return;
      let n = this._referenceMap.get(e.command);
      typeof n > "u" ? (n = [e], this._referenceMap.set(e.command, n)) : n.push(e);
    }
    _addToLookupMap(e) {
      if (!e.command) return;
      let n = this._lookupMap.get(e.command);
      typeof n > "u" ? (n = [e], this._lookupMap.set(e.command, n)) : n.push(e);
    }
    _removeFromLookupMap(e) {
      if (!e.command) return;
      const n = this._lookupMap.get(e.command);
      if (!(typeof n > "u")) {
        for (let i = 0, r = n.length; i < r; i++) if (n[i] === e) {
          n.splice(i, 1);
          return;
        }
      }
    }
    static whenIsEntirelyIncluded(e, n) {
      return !n || n.type === 1 ? !0 : !e || e.type === 1 ? !1 : IDo(e, n);
    }
    getDefaultBoundCommands() {
      return this._defaultBoundCommands;
    }
    getDefaultKeybindings() {
      return this._defaultKeybindings;
    }
    getKeybindings() {
      return this._keybindings;
    }
    lookupKeybindings(e) {
      const n = this._lookupMap.get(e);
      if (typeof n > "u" || n.length === 0) return [];
      const i = [];
      let r = 0;
      for (let s = n.length - 1; s >= 0; s--) i[r++] = n[s];
      return i;
    }
    lookupDefaultKeybindings(e) {
      const n = this._referenceMap.get(e);
      return typeof n > "u" || n.length === 0 ? [] : n;
    }
    lookupPrimaryKeybinding(e, n, i = !1) {
      const r = this._lookupMap.get(e);
      if (typeof r > "u" || r.length === 0) return null;
      if (r.length === 1 && !i) return r[0];
      for (let s = r.length - 1; s >= 0; s--) {
        const o = r[s];
        if (n.contextMatchesRules(o.when)) return o;
      }
      return i ? null : r[r.length - 1];
    }
    hasKeybindingsStartingWith(e) {
      return this._map.has(e);
    }
    resolve(e, n, i) {
      const r = [...n, i];
      this._log(`| Resolving ${r}`);
      const s = this._map.get(r[0]);
      if (s === void 0) return this._log("\\ No keybinding entries."), kVi;
      let o = null;
      if (r.length < 2) o = s;else {
        o = [];
        for (let c = 0, u = s.length; c < u; c++) {
          const d = s[c];
          if (r.length > d.chords.length) continue;
          let h = !0;
          for (let p = 1; p < r.length; p++) if (d.chords[p] !== r[p]) {
            h = !1;
            break;
          }
          h && o.push(d);
        }
      }
      const a = this._findCommand(e, o);
      if (!a) return this._log(`\\ From ${o.length} keybinding entries, no when clauses matched the context.`), kVi;
      if (r.length < a.chords.length) return this._log(`\\ From ${o.length} keybinding entries, awaiting ${a.chords.length - r.length} more chord(s), when: ${vCb(a.when)}, source: ${_Cb(a)}.`), uKE;
      const l = this._filter?.rewriteCommand(a.command, e) ?? a.command;
      return this._log(`\\ From ${o.length} keybinding entries, matched ${l}, when: ${vCb(a.when)}, source: ${_Cb(a)}.`), dKE(l, a.commandArgs, a.bubble);
    }
    _findCommand(e, n) {
      const i = e?.getValue("cursor.appLayout"),
        r = e?.getValue("composerFocused"),
        s = e?.getValue("agentsPaneFocused"),
        o = e?.getValue("activeEditor") === "workbench.editor.composer";
      for (let a = n.length - 1; a >= 0; a--) {
        const l = n[a];
        if (!this._filter?.shouldSkipCandidate(l, e) && !((i === Mj.Agent || r || s || o) && hKE.includes(l.command ?? "")) && loo._contextMatchesRules(e, l.when)) return l;
      }
      return null;
    }
    static _contextMatchesRules(e, n) {
      return n ? n.evaluate(e) : !0;
    }
  };
function vCb(t) {
  return t ? `${t.serialize()}` : "no when condition";
}
function _Cb(t) {
  return t.extensionId ? t.isBuiltinExtension ? `built-in extension ${t.extensionId}` : `user extension ${t.extensionId}` : t.isDefault ? "built-in" : "user";
}
Xi(), g_();
var mKE = /^(cursor|delete|undo|redo|tab|editor\.action\.clipboard)/,
  fKE = class extends at {
    constructor(t, e, n, i) {
      super(), this._contextKeyService = t, this._commandService = e, this._notificationService = n, this._logService = i, this._onDidUpdateKeybindings = this._register(new Ze()), this._onDidDispatchKeybinding = this._register(new Ze()), this.onDidDispatchKeybinding = this._onDidDispatchKeybinding.event, this._currentChords = [], this._currentChordChecker = new JE(), this._currentChordStatusMessage = null, this._ignoreSingleModifiers = _Ys.EMPTY, this._currentSingleModifier = null, this._currentSingleModifierClearTimeout = new ZE(), this._currentlyDispatchingCommandId = null, this._logging = !1;
    }
    get onDidUpdateKeybindings() {
      return this._onDidUpdateKeybindings ? this._onDidUpdateKeybindings.event : sn.None;
    }
    get inChordMode() {
      return this._currentChords.length > 0;
    }
    dispose() {
      super.dispose();
    }
    getDefaultKeybindingsContent() {
      return "";
    }
    toggleLogging() {
      return this._logging = !this._logging, this._logging;
    }
    _log(t) {
      this._logging && this._logService.info(`[KeybindingService]: ${t}`);
    }
    _traceDispatch(t, e) {
      this._logService.getLevel() === af.Trace && this._logService.trace("KeybindingService#dispatch", t.getLabel(), e);
    }
    getDefaultKeybindings() {
      return this._getResolver().getDefaultKeybindings();
    }
    getKeybindings() {
      return this._getResolver().getKeybindings();
    }
    customKeybindingsCount() {
      return 0;
    }
    lookupKeybindings(t) {
      return xm(this._getResolver().lookupKeybindings(t).map(e => e.resolvedKeybinding));
    }
    lookupDefaultKeybindings(t) {
      return xm(this._getResolver().lookupDefaultKeybindings(t).map(e => e.resolvedKeybinding));
    }
    lookupDefaultKeybindingItems(t) {
      return this._getResolver().lookupDefaultKeybindings(t);
    }
    lookupKeybinding(t, e, n = !1) {
      const i = this._getResolver().lookupPrimaryKeybinding(t, e || this._contextKeyService, n);
      if (i) return i.resolvedKeybinding;
    }
    dispatchEvent(t, e) {
      return this._dispatch(t, e);
    }
    dispatchEventWithContext(t, e) {
      return this._doDispatchWithContext(this.resolveKeyboardEvent(t), e, !1);
    }
    mightDispatch(t) {
      if (this.inChordMode || this._logging || this._logService.getLevel() === af.Trace) return !0;
      const e = this.resolveKeyboardEvent(t);
      if (e.hasMultipleChords()) return !0;
      const n = e.getDispatchChords()[0];
      return n !== null && this._getResolver().hasKeybindingsStartingWith(n);
    }
    get inKeybindingHoldMode() {
      return !1;
    }
    resetKeybindingHoldMode() {}
    registerKeyListenersOn(t) {
      return at.None;
    }
    softDispatch(t, e, n = !1, i = !1) {
      this._log("/ Soft dispatching keyboard event");
      const r = this.resolveKeyboardEvent(t);
      if (r.hasMultipleChords()) return console.warn("keyboard event should not be mapped to multiple chords"), kVi;
      const s = r.getDispatchChords()[0];
      if (s === null) return this._log("\\ Keyboard event cannot be dispatched"), kVi;
      const o = this._contextKeyService.getContext(e),
        a = n ? this._currentChords.filter(({
          keypress: l
        }) => l !== "Escape").map(({
          keypress: l
        }) => l) : this._currentChords.map(({
          keypress: l
        }) => l);
      if (i) {
        const l = this._getResolver().getKeybindings();
        for (const c of l) if (c.resolvedKeybinding && c.chords.length === a.length + 1 && c.chords[a.length] === s) {
          let u = !0;
          for (let d = 0; d < a.length; d++) if (c.chords[d] !== a[d]) {
            u = !1;
            break;
          }
          if (u) return {
            kind: 2,
            commandId: c.command,
            commandArgs: c.commandArgs,
            isBubble: c.bubble || !1
          };
        }
        return kVi;
      }
      return this._getResolver().resolve(o, a, s);
    }
    _scheduleLeaveChordMode() {
      const t = Date.now();
      this._currentChordChecker.cancelAndSet(() => {
        if (!this._documentHasFocus()) {
          this._leaveChordMode();
          return;
        }
        Date.now() - t > 5e3 && this._leaveChordMode();
      }, 500);
    }
    _expectAnotherChord(t, e) {
      switch (this._currentChords.push({
        keypress: t,
        label: e
      }), this._currentChords.length) {
        case 0:
          throw EPo("impossible");
        case 1:
          this._currentChordStatusMessage = this._notificationService.status(D(2068, null, e));
          break;
        default:
          {
            const n = this._currentChords.map(({
              label: i
            }) => i).join(", ");
            this._currentChordStatusMessage = this._notificationService.status(D(2069, null, n));
          }
      }
      this._scheduleLeaveChordMode(), ibn.enabled && ibn.disable();
    }
    _leaveChordMode() {
      this._currentChordStatusMessage && (this._currentChordStatusMessage.close(), this._currentChordStatusMessage = null), this._currentChordChecker.cancel(), this._currentChords = [], ibn.enable();
    }
    dispatchByUserSettingsLabel(t, e) {
      this._log(`/ Dispatching keybinding triggered via menu entry accelerator - ${t}`);
      const n = this.resolveUserBinding(t);
      n.length === 0 ? this._log(`\\ Could not resolve - ${t}`) : this._doDispatch(n[0], e, !1);
    }
    _dispatch(t, e) {
      return this._doDispatch(this.resolveKeyboardEvent(t), e, !1);
    }
    _singleModifierDispatch(t, e) {
      const n = this.resolveKeyboardEvent(t),
        [i] = n.getSingleModifierDispatchChords();
      if (i) return this._ignoreSingleModifiers.has(i) ? (this._log(`+ Ignoring single modifier ${i} due to it being pressed together with other keys.`), this._ignoreSingleModifiers = _Ys.EMPTY, this._currentSingleModifierClearTimeout.cancel(), this._currentSingleModifier = null, !1) : (this._ignoreSingleModifiers = _Ys.EMPTY, this._currentSingleModifier === null ? (this._log(`+ Storing single modifier for possible chord ${i}.`), this._currentSingleModifier = i, this._currentSingleModifierClearTimeout.cancelAndSet(() => {
        this._log("+ Clearing single modifier due to 300ms elapsed."), this._currentSingleModifier = null;
      }, 300), !1) : i === this._currentSingleModifier ? (this._log(`/ Dispatching single modifier chord ${i} ${i}`), this._currentSingleModifierClearTimeout.cancel(), this._currentSingleModifier = null, this._doDispatch(n, e, !0)) : (this._log(`+ Clearing single modifier due to modifier mismatch: ${this._currentSingleModifier} ${i}`), this._currentSingleModifierClearTimeout.cancel(), this._currentSingleModifier = null, !1));
      const [r] = n.getChords();
      return this._ignoreSingleModifiers = new _Ys(r), this._currentSingleModifier !== null && this._log("+ Clearing single modifier due to other key up."), this._currentSingleModifierClearTimeout.cancel(), this._currentSingleModifier = null, !1;
    }
    _doDispatch(t, e, n = !1) {
      return this._doDispatchWithContext(t, this._contextKeyService.getContext(e), n);
    }
    _doDispatchWithContext(t, e, n = !1) {
      let i = !1;
      if (t.hasMultipleChords()) return console.warn("Unexpected keyboard event mapped to multiple chords"), !1;
      let r, s;
      if (n) {
        const [l] = t.getSingleModifierDispatchChords();
        r = l, s = l ? [l] : [];
      } else r = t.getDispatchChords()[0], s = this._currentChords.map(({
        keypress: l
      }) => l);
      if (e.getValue("browserViewFocused") === !0 && r !== null) {
        const l = this._getResolver().resolve(e, s, r);
        return l.kind === 2 && l.commandId && yTd(l.commandId) ? (this._log(`+ Executing passthrough command ${l.commandId} despite browserViewFocused`), this._commandService.executeCommand(l.commandId, l.commandArgs), this._leaveChordMode(), !0) : (this._log("+ Skipping keybinding dispatch because browserViewFocused is true"), !1);
      }
      if (r === null) return this._log("\\ Keyboard event cannot be dispatched in keydown phase."), i;
      const a = this._getResolver().resolve(e, s, r);
      switch (a.kind) {
        case 0:
          {
            if (this._traceDispatch(t, "[ No matching keybinding ]"), this.inChordMode) {
              const l = t.getLabel(),
                c = this._currentChords.map(({
                  label: u
                }) => u).join(", ");
              this._log(`+ Leaving multi-chord mode: Nothing bound to "${c}, ${l}".`), this._notificationService.status(D(2070, null, c, l), {
                hideAfter: 10 * 1e3
              }), this._leaveChordMode(), i = !0;
            }
            return i;
          }
        case 1:
          return this._traceDispatch(t, "[ Several keybindings match - more chords needed ]"), i = !0, this._expectAnotherChord(r, t.getLabel()), this._log(this._currentChords.length === 1 ? "+ Entering multi-chord mode..." : "+ Continuing multi-chord mode..."), i;
        case 2:
          {
            if (this._traceDispatch(t, `[ Will dispatch command ${a.commandId} ]`), a.commandId === null || a.commandId === "") {
              if (this.inChordMode) {
                const l = t.getLabel(),
                  c = this._currentChords.map(({
                    label: u
                  }) => u).join(", ");
                this._log(`+ Leaving chord mode: Nothing bound to "${c}, ${l}".`), this._notificationService.status(D(2071, null, c, l), {
                  hideAfter: 10 * 1e3
                }), this._leaveChordMode(), i = !0;
              }
            } else {
              this.inChordMode && this._leaveChordMode(), a.isBubble || (i = !0), this._log(`+ Invoking command ${a.commandId}.`), this._currentlyDispatchingCommandId = a.commandId;
              try {
                typeof a.commandArgs > "u" ? this._commandService.executeCommand(a.commandId).then(void 0, c => this._notificationService.warn(c)) : this._commandService.executeCommand(a.commandId, a.commandArgs).then(void 0, c => this._notificationService.warn(c));
              } finally {
                this._currentlyDispatchingCommandId = null;
              }
              if (!mKE.test(a.commandId)) {
                const c = t.getUserSettingsLabel();
                c && Pke({
                  category: "keybinding",
                  message: `${c} -> ${a.commandId}`,
                  level: "info",
                  data: {
                    commandId: a.commandId,
                    keybinding: c,
                    focusedView: e.getValue("focusedView"),
                    editorFocus: e.getValue("editorFocus"),
                    terminalFocus: e.getValue("terminalFocus"),
                    panelFocus: e.getValue("panelFocus"),
                    sideBarFocus: e.getValue("sideBarFocus")
                  }
                });
              }
              const l = t.getUserSettingsLabel();
              l && this._onDidDispatchKeybinding.fire({
                commandId: a.commandId,
                userSettingsLabel: l
              });
            }
            return i;
          }
      }
    }
    mightProducePrintableCharacter(t) {
      return t.ctrlKey || t.metaKey ? !1 : t.keyCode >= Xe.KeyA && t.keyCode <= Xe.KeyZ || t.keyCode >= Xe.Digit0 && t.keyCode <= Xe.Digit9;
    }
  },
  H$c = class {
    constructor(e) {
      this._ctrlKey = e ? e.ctrlKey : !1, this._shiftKey = e ? e.shiftKey : !1, this._altKey = e ? e.altKey : !1, this._metaKey = e ? e.metaKey : !1;
    }
    has(e) {
      switch (e) {
        case "ctrl":
          return this._ctrlKey;
        case "shift":
          return this._shiftKey;
        case "alt":
          return this._altKey;
        case "meta":
          return this._metaKey;
      }
    }
  };
H$c.EMPTY = new H$c(null);
var _Ys = H$c;
nu(), NT(), E(), Oa(), kt();
var bCb = Qn("keyboardLayoutService");
function gKE(t, e) {
  return !t && !e ? !0 : !t || !e ? !1 : t.vkey === e.vkey && t.value === e.value && t.withShift === e.withShift && t.withAltGr === e.withAltGr && t.withShiftAltGr === e.withShiftAltGr;
}
function vKE(t, e) {
  if (!t && !e) return !0;
  if (!t || !e) return !1;
  for (let n = 0; n < pl.MAX_VALUE; n++) {
    const i = Ute.toString(n),
      r = t[i],
      s = e[i];
    if (!gKE(r, s)) return !1;
  }
  return !0;
}
function _KE(t, e) {
  return !t && !e ? !0 : !t || !e ? !1 : t.value === e.value && t.withShift === e.withShift && t.withAltGr === e.withAltGr && t.withShiftAltGr === e.withShiftAltGr;
}
function bKE(t, e) {
  if (!t && !e) return !0;
  if (!t || !e) return !1;
  for (let n = 0; n < pl.MAX_VALUE; n++) {
    const i = Ute.toString(n),
      r = t[i],
      s = e[i];
    if (!_KE(r, s)) return !1;
  }
  return !0;
}
Xi(), Gs(), To(), zp(), ho(), id(), d5(), bd(), ao(), Rw(), wr(), E(), Vi();
var yCb = class {
  static writeKeybindingItem(t, e) {
    if (!e.resolvedKeybinding) return;
    const n = JSON.stringify(e.resolvedKeybinding.getUserSettingsLabel());
    t.write(`{ "key": ${yKE(n + ",", 25)} "command": `);
    const i = e.when ? JSON.stringify(e.when.serialize()) : "",
      r = JSON.stringify(e.command);
    i.length > 0 ? (t.write(`${r},`), t.writeLine(), t.write(`                                     "when": ${i}`)) : t.write(`${r}`), e.commandArgs && (t.write(","), t.writeLine(), t.write(`                                     "args": ${JSON.stringify(e.commandArgs)}`)), t.write(" }");
  }
  static readUserKeybindingItem(t) {
    const e = "key" in t && typeof t.key == "string" ? SVi.parseKeybinding(t.key) : null,
      n = "when" in t && typeof t.when == "string" ? ft.deserialize(t.when) : void 0,
      i = "command" in t && typeof t.command == "string" ? t.command : null,
      r = "args" in t && typeof t.args < "u" ? t.args : void 0;
    return {
      keybinding: e,
      command: i,
      commandArgs: r,
      when: n,
      _sourceKey: "key" in t && typeof t.key == "string" ? t.key : void 0
    };
  }
};
function yKE(t, e) {
  return t.length < e ? t + new Array(e - t.length).join(" ") : t;
}
var SKE = class {
  constructor() {
    this._lines = [], this._currentLine = "";
  }
  write(t) {
    this._currentLine += t;
  }
  writeLine(t = "") {
    this._lines.push(this._currentLine + t), this._currentLine = "";
  }
  toString() {
    return this.writeLine(), this._lines.join(`
`);
  }
};
Cai();
function kKE(t) {
  return t.defaultPrevented && Sxr(t) !== void 0 && PKo(t.target) !== void 0;
}
function wKE(t, e) {
  return t ? typeof t.command != "string" ? (e.push(D(12852, null, "command")), !1) : t.key && typeof t.key != "string" ? (e.push(D(12853, null, "key")), !1) : t.when && typeof t.when != "string" ? (e.push(D(12854, null, "when")), !1) : t.mac && typeof t.mac != "string" ? (e.push(D(12855, null, "mac")), !1) : t.linux && typeof t.linux != "string" ? (e.push(D(12856, null, "linux")), !1) : t.win && typeof t.win != "string" ? (e.push(D(12857, null, "win")), !1) : !0 : (e.push(D(12851, null)), !1);
}
var SCb = {
    type: "object",
    default: {
      command: "",
      key: ""
    },
    properties: {
      command: {
        description: D(12858, null),
        type: "string"
      },
      args: {
        description: D(12859, null)
      },
      key: {
        description: D(12860, null),
        type: "string"
      },
      mac: {
        description: D(12861, null),
        type: "string"
      },
      linux: {
        description: D(12862, null),
        type: "string"
      },
      win: {
        description: D(12863, null),
        type: "string"
      },
      when: {
        description: D(12864, null),
        type: "string"
      }
    }
  },
  kCb = vI.registerExtensionPoint({
    extensionPoint: "keybindings",
    deps: [Lkb],
    jsonSchema: {
      description: D(12865, null),
      oneOf: [SCb, {
        type: "array",
        items: SCb
      }]
    }
  }),
  CKE = [pl.NumpadDivide, pl.NumpadMultiply, pl.NumpadSubtract, pl.NumpadAdd, pl.Numpad1, pl.Numpad2, pl.Numpad3, pl.Numpad4, pl.Numpad5, pl.Numpad6, pl.Numpad7, pl.Numpad8, pl.Numpad9, pl.Numpad0, pl.NumpadDecimal],
  T8e = new Map();
T8e.set(pl.Numpad1, Xe.Digit1), T8e.set(pl.Numpad2, Xe.Digit2), T8e.set(pl.Numpad3, Xe.Digit3), T8e.set(pl.Numpad4, Xe.Digit4), T8e.set(pl.Numpad5, Xe.Digit5), T8e.set(pl.Numpad6, Xe.Digit6), T8e.set(pl.Numpad7, Xe.Digit7), T8e.set(pl.Numpad8, Xe.Digit8), T8e.set(pl.Numpad9, Xe.Digit9), T8e.set(pl.Numpad0, Xe.Digit0);
var wCb = new WeakMap();
function TKE(t, e, n) {
  const i = wCb.get(t);
  if (i && i.registryVersion === e) return i.items;
  const r = n();
  return wCb.set(t, {
    registryVersion: e,
    items: r
  }), r;
}