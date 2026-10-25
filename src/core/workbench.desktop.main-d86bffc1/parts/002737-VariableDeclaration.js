var k0r = class {
  constructor(e, t, n, i) {
    this.uriIdentityService = e, this.lifecycleService = t, this.fileService = n, this.pathService = i;
  }
  preferResourceEditorInput(e) {
    const t = Cd.getOriginalUri(e);
    if (t?.scheme === ft.file || t?.scheme === ft.vscodeRemote || t?.scheme === ft.vscodeUserData || t?.scheme === ft.composer || t?.scheme === this.pathService.defaultUriScheme) {
      if (oy(e)) {
        const i = e.toUntyped();
        if (A$(i)) return i;
      }
      return e;
    } else return oy(e) ? e : void 0;
  }
  matchesEditor(e, t) {
    return e instanceof $9e || e instanceof U9e ? oy(t) ? !1 : e instanceof $9e ? e.contains(t.resource, 2) : this.matchesFile(t.resource, e) : oy(e) ? oy(t) ? e.matches(t) : this.matchesFile(t.resource, e) : oy(t) ? this.matchesFile(e.resource, t) : e && t && this.uriIdentityService.extUri.isEqual(e.resource, t.resource);
  }
  matchesFile(e, t) {
    if (t instanceof $9e) return t.contains(e, 2);
    if (t instanceof U9e) return this.uriIdentityService.extUri.isEqualOrParent(e, t.resource);
    if (oy(t)) {
      const n = t.resource;
      return !n || this.lifecycleService.phase >= 3 && n.scheme !== ft.composer && !this.fileService.hasProvider(n) ? !1 : this.uriIdentityService.extUri.isEqual(n, e);
    }
    return this.uriIdentityService.extUri.isEqual(t?.resource, e);
  }
  matchesEditorIdentifier(e, t) {
    return !t?.group || e.groupId !== t.group.id ? !1 : t.input ? e.editor.matches(t.input) : !1;
  }
  onEditorDispose(e, t, n) {
    const i = It.once(e.onWillDispose)(() => {
      try {
        t();
      } finally {
        n.deleteAndLeak(e)?.dispose();
      }
    });
    let r = n.get(e);
    r || (r = new We(), n.set(e, r)), r.add(i);
  }
  clearOnEditorDispose(e, t) {
    oy(e) && t.deleteAndDispose(e);
  }
};
k0r = re([C(0, xa), C(1, Ed), C(2, Mi), C(3, ql)], k0r), I(), we(), Mn(), bd(), Ct(), nt();
var fma = class extends Ee {
  constructor(e, t, n) {
    super(), this.viewId = e, this.viewDescriptorService = t, this.activityService = n, this.activity = void 0, this.activityDisposable = this._register(new on()), this._register(It.filter(this.viewDescriptorService.onDidChangeContainer, i => i.views.some(r => r.id === e))(() => this.update())), this._register(It.filter(this.viewDescriptorService.onDidChangeLocation, i => i.views.some(r => r.id === e))(() => this.update()));
  }
  setActivity(e) {
    this.activity = e, this.update();
  }
  clearActivity() {
    this.activity = void 0, this.update();
  }
  update() {
    this.activityDisposable.clear();
    const e = this.viewDescriptorService.getViewContainerByViewId(this.viewId);
    e && this.activity && (this.activityDisposable.value = this.activityService.showViewContainerActivity(e.id, this.activity));
  }
};
fma = re([C(1, ah), C(2, MB)], fma);
var vma = class extends Ee {
  constructor(e, t) {
    super(), this.viewDescriptorService = e, this.instantiationService = t, this.viewActivities = new Map(), this._onDidChangeActivity = this._register(new be()), this.onDidChangeActivity = this._onDidChangeActivity.event, this.viewContainerActivities = new Map(), this.globalActivities = new Map();
  }
  showViewContainerActivity(e, t) {
    const n = this.viewDescriptorService.getViewContainerById(e);
    if (!n) return Ee.None;
    let i = this.viewContainerActivities.get(e);
    return i || (i = [], this.viewContainerActivities.set(e, i)), i.push(t), this._onDidChangeActivity.fire(n), en(() => {
      i.splice(i.indexOf(t), 1), i.length === 0 && this.viewContainerActivities.delete(e), this._onDidChangeActivity.fire(n);
    });
  }
  getViewContainerActivities(e) {
    return this.viewDescriptorService.getViewContainerById(e) ? this.viewContainerActivities.get(e) ?? [] : [];
  }
  showViewActivity(e, t) {
    let n = this.viewActivities.get(e);
    n ? n.id++ : (n = {
      id: 1,
      activity: this.instantiationService.createInstance(fma, e)
    }, this.viewActivities.set(e, n));
    const i = n.id;
    n.activity.setActivity(t);
    const r = n;
    return en(() => {
      r.id === i && (r.activity.dispose(), this.viewActivities.delete(e));
    });
  }
  showAccountsActivity(e) {
    return this.showActivity(dGe, e);
  }
  showGlobalActivity(e) {
    return this.showActivity(uGe, e);
  }
  getActivity(e) {
    return this.globalActivities.get(e) ?? [];
  }
  showActivity(e, t) {
    let n = this.globalActivities.get(e);
    return n || (n = [], this.globalActivities.set(e, n)), n.push(t), this._onDidChangeActivity.fire(e), en(() => {
      n.splice(n.indexOf(t), 1), n.length === 0 && this.globalActivities.delete(e), this._onDidChangeActivity.fire(e);
    });
  }
};
vma = re([C(0, ah), C(1, wt)], vma), un(MB, vma, 1), I(), ut(), e_(), sMe(), Jt(), jg(), ro(), gn(), Ct(), YE(), tvt(), I(), Hr(), Xre();
var Vqn = class {
  static _readModifiers(e) {
    e = e.toLowerCase().trim();
    let t = !1,
      n = !1,
      i = !1,
      r = !1,
      s;
    do s = !1, /^ctrl(\+|\-)/.test(e) && (t = !0, e = e.substr(5), s = !0), /^shift(\+|\-)/.test(e) && (n = !0, e = e.substr(6), s = !0), /^alt(\+|\-)/.test(e) && (i = !0, e = e.substr(4), s = !0), /^meta(\+|\-)/.test(e) && (r = !0, e = e.substr(5), s = !0), /^win(\+|\-)/.test(e) && (r = !0, e = e.substr(4), s = !0), /^cmd(\+|\-)/.test(e) && (r = !0, e = e.substr(4), s = !0); while (s);
    let o;
    const a = e.indexOf(" ");
    return a > 0 ? (o = e.substring(0, a), e = e.substring(a)) : (o = e, e = ""), {
      remains: e,
      ctrl: t,
      shift: n,
      alt: i,
      meta: r,
      key: o
    };
  }
  static parseChord(e) {
    const t = this._readModifiers(e),
      n = t.key.match(/^\[([^\]]+)\]$/);
    if (n) {
      const r = n[1],
        s = SV.lowerCaseToEnum(r);
      return [new s9e(t.ctrl, t.shift, t.alt, t.meta, s), t.remains];
    }
    const i = UP.fromUserSettings(t.key);
    return [new mY(t.ctrl, t.shift, t.alt, t.meta, i), t.remains];
  }
  static parseKeybinding(e) {
    if (!e) return null;
    const t = [];
    let n;
    for (; e.length > 0;) [n, e] = this.parseChord(e), t.push(n);
    return t.length > 0 ? new hgt(t) : null;
  }
};
Xre(), Hr(), we(), bu(), qn(), Ui(), nvt(), ni(), wi(), M8(), dn(), Wi(), Mn(), F3(), I(), br(), gn(), xo(), ii(), Ct(), pQc(), Hr(), we(), ut(), I(), xo(), dn();
var qqn = {
    kind: 0
  },
  aFS = {
    kind: 1
  };
function cFS(e, t, n) {
  return {
    kind: 2,
    commandId: e,
    commandArgs: t,
    isBubble: n
  };
}
var lFS = ["explorer.newFile"],
  uFS = class vLr {
    constructor(t, n, i, r) {
      this._log = i, this._filter = r, this._defaultKeybindings = t, this._defaultBoundCommands = new Map();
      for (const s of t) {
        const o = s.command;
        o && o.charAt(0) !== "-" && this._defaultBoundCommands.set(o, !0);
      }
      this._map = new Map(), this._lookupMap = new Map(), this._referenceMap = new Map(), this._keybindings = vLr.handleRemovals([].concat(t).concat(n));
      for (let s = 0, o = this._keybindings.length; s < o; s++) {
        const a = this._keybindings[s];
        if (a.chords.length === 0) continue;
        const c = a.when?.substituteConstants();
        c && c.type === 0 || this._addKeyPress(a.chords[0], a);
      }
    }
    static _isTargetedForRemoval(t, n, i) {
      if (n) {
        for (let r = 0; r < n.length; r++) if (n[r] !== t.chords[r]) return !1;
      }
      return !(i && i.type !== 1 && (!t.when || !N7g(i, t.when)));
    }
    static handleRemovals(t) {
      const n = new Map();
      for (let r = 0, s = t.length; r < s; r++) {
        const o = t[r];
        if (o.command && o.command.charAt(0) === "-") {
          const a = o.command.substring(1);
          n.has(a) ? n.get(a).push(o) : n.set(a, [o]);
        }
      }
      if (n.size === 0) return t;
      const i = [];
      for (let r = 0, s = t.length; r < s; r++) {
        const o = t[r];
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
        let c = !1;
        for (const l of a) {
          const u = l.when;
          if (this._isTargetedForRemoval(o, l.chords, u)) {
            c = !0;
            break;
          }
        }
        if (!c) {
          i.push(o);
          continue;
        }
      }
      return i;
    }
    _addKeyPress(t, n) {
      this._addToReferenceMap(n);
      const i = this._map.get(t);
      if (typeof i > "u") {
        this._map.set(t, [n]), this._addToLookupMap(n);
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
        o && vLr.whenIsEntirelyIncluded(s.when, n.when) && this._removeFromLookupMap(s);
      }
      i.push(n), this._addToLookupMap(n);
    }
    _addToReferenceMap(t) {
      if (!t.command) return;
      let n = this._referenceMap.get(t.command);
      typeof n > "u" ? (n = [t], this._referenceMap.set(t.command, n)) : n.push(t);
    }
    _addToLookupMap(t) {
      if (!t.command) return;
      let n = this._lookupMap.get(t.command);
      typeof n > "u" ? (n = [t], this._lookupMap.set(t.command, n)) : n.push(t);
    }
    _removeFromLookupMap(t) {
      if (!t.command) return;
      const n = this._lookupMap.get(t.command);
      if (!(typeof n > "u")) {
        for (let i = 0, r = n.length; i < r; i++) if (n[i] === t) {
          n.splice(i, 1);
          return;
        }
      }
    }
    static whenIsEntirelyIncluded(t, n) {
      return !n || n.type === 1 ? !0 : !t || t.type === 1 ? !1 : Drs(t, n);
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
    lookupKeybindings(t) {
      const n = this._lookupMap.get(t);
      if (typeof n > "u" || n.length === 0) return [];
      const i = [];
      let r = 0;
      for (let s = n.length - 1; s >= 0; s--) i[r++] = n[s];
      return i;
    }
    lookupDefaultKeybindings(t) {
      const n = this._referenceMap.get(t);
      return typeof n > "u" || n.length === 0 ? [] : n;
    }
    lookupPrimaryKeybinding(t, n, i = !1) {
      const r = this._lookupMap.get(t);
      if (typeof r > "u" || r.length === 0) return null;
      if (r.length === 1 && !i) return r[0];
      for (let s = r.length - 1; s >= 0; s--) {
        const o = r[s];
        if (n.contextMatchesRules(o.when)) return o;
      }
      return i ? null : r[r.length - 1];
    }
    hasKeybindingsStartingWith(t) {
      return this._map.has(t);
    }
    resolve(t, n, i) {
      const r = [...n, i];
      this._log(`| Resolving ${r}`);
      const s = this._map.get(r[0]);
      if (s === void 0) return this._log("\\ No keybinding entries."), qqn;
      let o = null;
      if (r.length < 2) o = s;else {
        o = [];
        for (let l = 0, u = s.length; l < u; l++) {
          const h = s[l];
          if (r.length > h.chords.length) continue;
          let p = !0;
          for (let g = 1; g < r.length; g++) if (h.chords[g] !== r[g]) {
            p = !1;
            break;
          }
          p && o.push(h);
        }
      }
      const a = this._findCommand(t, o);
      if (!a) return this._log(`\\ From ${o.length} keybinding entries, no when clauses matched the context.`), qqn;
      if (r.length < a.chords.length) return this._log(`\\ From ${o.length} keybinding entries, awaiting ${a.chords.length - r.length} more chord(s), when: ${Xfm(a.when)}, source: ${Zfm(a)}.`), aFS;
      const c = this._filter?.rewriteCommand(a.command, t) ?? a.command;
      return this._log(`\\ From ${o.length} keybinding entries, matched ${c}, when: ${Xfm(a.when)}, source: ${Zfm(a)}.`), cFS(c, a.commandArgs, a.bubble);
    }
    _findCommand(t, n) {
      const i = t?.getValue("cursor.appLayout"),
        r = t?.getValue("composerFocused"),
        s = t?.getValue("agentsPaneFocused"),
        o = t?.getValue("activeEditor") === "workbench.editor.composer";
      for (let a = n.length - 1; a >= 0; a--) {
        const c = n[a];
        if (!this._filter?.shouldSkipCandidate(c, t) && !((i === N3.Agent || r || s || o) && lFS.includes(c.command ?? "")) && vLr._contextMatchesRules(t, c.when)) return c;
      }
      return null;
    }
    static _contextMatchesRules(t, n) {
      return n ? n.evaluate(t) : !0;
    }
  };
function Xfm(e) {
  return e ? `${e.serialize()}` : "no when condition";
}
function Zfm(e) {
  return e.extensionId ? e.isBuiltinExtension ? `built-in extension ${e.extensionId}` : `user extension ${e.extensionId}` : e.isDefault ? "built-in" : "user";
}
Xn(), fv();
var dFS = /^(cursor|delete|undo|redo|tab|editor\.action\.clipboard)/,
  hFS = class extends Ee {
    constructor(e, t, n, i) {
      super(), this._contextKeyService = e, this._commandService = t, this._notificationService = n, this._logService = i, this._onDidUpdateKeybindings = this._register(new be()), this._onDidDispatchKeybinding = this._register(new be()), this.onDidDispatchKeybinding = this._onDidDispatchKeybinding.event, this._currentChords = [], this._currentChordChecker = new CI(), this._currentChordStatusMessage = null, this._ignoreSingleModifiers = w0r.EMPTY, this._currentSingleModifier = null, this._currentSingleModifierClearTimeout = new IE(), this._currentlyDispatchingCommandId = null, this._logging = !1;
    }
    get onDidUpdateKeybindings() {
      return this._onDidUpdateKeybindings ? this._onDidUpdateKeybindings.event : It.None;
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
    _log(e) {
      this._logging && this._logService.info(`[KeybindingService]: ${e}`);
    }
    _traceDispatch(e, t) {
      this._logService.getLevel() === Nh.Trace && this._logService.trace("KeybindingService#dispatch", e.getLabel(), t);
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
    lookupKeybindings(e) {
      return id(this._getResolver().lookupKeybindings(e).map(t => t.resolvedKeybinding));
    }
    lookupDefaultKeybindings(e) {
      return id(this._getResolver().lookupDefaultKeybindings(e).map(t => t.resolvedKeybinding));
    }
    lookupDefaultKeybindingItems(e) {
      return this._getResolver().lookupDefaultKeybindings(e);
    }
    lookupKeybinding(e, t, n = !1) {
      const i = this._getResolver().lookupPrimaryKeybinding(e, t || this._contextKeyService, n);
      if (i) return i.resolvedKeybinding;
    }
    dispatchEvent(e, t) {
      return this._dispatch(e, t);
    }
    dispatchEventWithContext(e, t) {
      return this._doDispatchWithContext(this.resolveKeyboardEvent(e), t, !1);
    }
    mightDispatch(e) {
      if (this.inChordMode || this._logging || this._logService.getLevel() === Nh.Trace) return !0;
      const t = this.resolveKeyboardEvent(e);
      if (t.hasMultipleChords()) return !0;
      const n = t.getDispatchChords()[0];
      return n !== null && this._getResolver().hasKeybindingsStartingWith(n);
    }
    get inKeybindingHoldMode() {
      return !1;
    }
    resetKeybindingHoldMode() {}
    registerKeyListenersOn(e) {
      return Ee.None;
    }
    softDispatch(e, t, n = !1, i = !1) {
      this._log("/ Soft dispatching keyboard event");
      const r = this.resolveKeyboardEvent(e);
      if (r.hasMultipleChords()) return console.warn("keyboard event should not be mapped to multiple chords"), qqn;
      const s = r.getDispatchChords()[0];
      if (s === null) return this._log("\\ Keyboard event cannot be dispatched"), qqn;
      const o = this._contextKeyService.getContext(t),
        a = n ? this._currentChords.filter(({
          keypress: c
        }) => c !== "Escape").map(({
          keypress: c
        }) => c) : this._currentChords.map(({
          keypress: c
        }) => c);
      if (i) {
        const c = this._getResolver().getKeybindings();
        for (const l of c) if (l.resolvedKeybinding && l.chords.length === a.length + 1 && l.chords[a.length] === s) {
          let u = !0;
          for (let h = 0; h < a.length; h++) if (l.chords[h] !== a[h]) {
            u = !1;
            break;
          }
          if (u) return {
            kind: 2,
            commandId: l.command,
            commandArgs: l.commandArgs,
            isBubble: l.bubble || !1
          };
        }
        return qqn;
      }
      return this._getResolver().resolve(o, a, s);
    }
    _scheduleLeaveChordMode() {
      const e = Date.now();
      this._currentChordChecker.cancelAndSet(() => {
        if (!this._documentHasFocus()) {
          this._leaveChordMode();
          return;
        }
        Date.now() - e > 5e3 && this._leaveChordMode();
      }, 500);
    }
    _expectAnotherChord(e, t) {
      switch (this._currentChords.push({
        keypress: e,
        label: t
      }), this._currentChords.length) {
        case 0:
          throw Fes("impossible");
        case 1:
          this._currentChordStatusMessage = this._notificationService.status(k(2068, null, t));
          break;
        default:
          {
            const n = this._currentChords.map(({
              label: i
            }) => i).join(", ");
            this._currentChordStatusMessage = this._notificationService.status(k(2069, null, n));
          }
      }
      this._scheduleLeaveChordMode(), _5t.enabled && _5t.disable();
    }
    _leaveChordMode() {
      this._currentChordStatusMessage && (this._currentChordStatusMessage.close(), this._currentChordStatusMessage = null), this._currentChordChecker.cancel(), this._currentChords = [], _5t.enable();
    }
    dispatchByUserSettingsLabel(e, t) {
      this._log(`/ Dispatching keybinding triggered via menu entry accelerator - ${e}`);
      const n = this.resolveUserBinding(e);
      n.length === 0 ? this._log(`\\ Could not resolve - ${e}`) : this._doDispatch(n[0], t, !1);
    }
    _dispatch(e, t) {
      return this._doDispatch(this.resolveKeyboardEvent(e), t, !1);
    }
    _singleModifierDispatch(e, t) {
      const n = this.resolveKeyboardEvent(e),
        [i] = n.getSingleModifierDispatchChords();
      if (i) return this._ignoreSingleModifiers.has(i) ? (this._log(`+ Ignoring single modifier ${i} due to it being pressed together with other keys.`), this._ignoreSingleModifiers = w0r.EMPTY, this._currentSingleModifierClearTimeout.cancel(), this._currentSingleModifier = null, !1) : (this._ignoreSingleModifiers = w0r.EMPTY, this._currentSingleModifier === null ? (this._log(`+ Storing single modifier for possible chord ${i}.`), this._currentSingleModifier = i, this._currentSingleModifierClearTimeout.cancelAndSet(() => {
        this._log("+ Clearing single modifier due to 300ms elapsed."), this._currentSingleModifier = null;
      }, 300), !1) : i === this._currentSingleModifier ? (this._log(`/ Dispatching single modifier chord ${i} ${i}`), this._currentSingleModifierClearTimeout.cancel(), this._currentSingleModifier = null, this._doDispatch(n, t, !0)) : (this._log(`+ Clearing single modifier due to modifier mismatch: ${this._currentSingleModifier} ${i}`), this._currentSingleModifierClearTimeout.cancel(), this._currentSingleModifier = null, !1));
      const [r] = n.getChords();
      return this._ignoreSingleModifiers = new w0r(r), this._currentSingleModifier !== null && this._log("+ Clearing single modifier due to other key up."), this._currentSingleModifierClearTimeout.cancel(), this._currentSingleModifier = null, !1;
    }
    _doDispatch(e, t, n = !1) {
      return this._doDispatchWithContext(e, this._contextKeyService.getContext(t), n);
    }
    _doDispatchWithContext(e, t, n = !1) {
      let i = !1;
      if (e.hasMultipleChords()) return console.warn("Unexpected keyboard event mapped to multiple chords"), !1;
      let r, s;
      if (n) {
        const [c] = e.getSingleModifierDispatchChords();
        r = c, s = c ? [c] : [];
      } else r = e.getDispatchChords()[0], s = this._currentChords.map(({
        keypress: c
      }) => c);
      if (t.getValue("browserViewFocused") === !0 && r !== null) {
        const c = this._getResolver().resolve(t, s, r);
        return c.kind === 2 && c.commandId && a8c(c.commandId) ? (this._log(`+ Executing passthrough command ${c.commandId} despite browserViewFocused`), this._commandService.executeCommand(c.commandId, c.commandArgs), this._leaveChordMode(), !0) : (this._log("+ Skipping keybinding dispatch because browserViewFocused is true"), !1);
      }
      if (r === null) return this._log("\\ Keyboard event cannot be dispatched in keydown phase."), i;
      const a = this._getResolver().resolve(t, s, r);
      switch (a.kind) {
        case 0:
          {
            if (this._traceDispatch(e, "[ No matching keybinding ]"), this.inChordMode) {
              const c = e.getLabel(),
                l = this._currentChords.map(({
                  label: u
                }) => u).join(", ");
              this._log(`+ Leaving multi-chord mode: Nothing bound to "${l}, ${c}".`), this._notificationService.status(k(2070, null, l, c), {
                hideAfter: 10 * 1e3
              }), this._leaveChordMode(), i = !0;
            }
            return i;
          }
        case 1:
          return this._traceDispatch(e, "[ Several keybindings match - more chords needed ]"), i = !0, this._expectAnotherChord(r, e.getLabel()), this._log(this._currentChords.length === 1 ? "+ Entering multi-chord mode..." : "+ Continuing multi-chord mode..."), i;
        case 2:
          {
            if (this._traceDispatch(e, `[ Will dispatch command ${a.commandId} ]`), a.commandId === null || a.commandId === "") {
              if (this.inChordMode) {
                const c = e.getLabel(),
                  l = this._currentChords.map(({
                    label: u
                  }) => u).join(", ");
                this._log(`+ Leaving chord mode: Nothing bound to "${l}, ${c}".`), this._notificationService.status(k(2071, null, l, c), {
                  hideAfter: 10 * 1e3
                }), this._leaveChordMode(), i = !0;
              }
            } else {
              this.inChordMode && this._leaveChordMode(), a.isBubble || (i = !0), this._log(`+ Invoking command ${a.commandId}.`), this._currentlyDispatchingCommandId = a.commandId;
              try {
                typeof a.commandArgs > "u" ? this._commandService.executeCommand(a.commandId).then(void 0, l => this._notificationService.warn(l)) : this._commandService.executeCommand(a.commandId, a.commandArgs).then(void 0, l => this._notificationService.warn(l));
              } finally {
                this._currentlyDispatchingCommandId = null;
              }
              if (!dFS.test(a.commandId)) {
                const l = e.getUserSettingsLabel();
                l && nue({
                  category: "keybinding",
                  message: `${l} -> ${a.commandId}`,
                  level: "info",
                  data: {
                    commandId: a.commandId,
                    keybinding: l,
                    focusedView: t.getValue("focusedView"),
                    editorFocus: t.getValue("editorFocus"),
                    terminalFocus: t.getValue("terminalFocus"),
                    panelFocus: t.getValue("panelFocus"),
                    sideBarFocus: t.getValue("sideBarFocus")
                  }
                });
              }
              const c = e.getUserSettingsLabel();
              c && this._onDidDispatchKeybinding.fire({
                commandId: a.commandId,
                userSettingsLabel: c
              });
            }
            return i;
          }
      }
    }
    mightProducePrintableCharacter(e) {
      return e.ctrlKey || e.metaKey ? !1 : e.keyCode >= ve.KeyA && e.keyCode <= ve.KeyZ || e.keyCode >= ve.Digit0 && e.keyCode <= ve.Digit9;
    }
  },
  _ma = class {
    constructor(t) {
      this._ctrlKey = t ? t.ctrlKey : !1, this._shiftKey = t ? t.shiftKey : !1, this._altKey = t ? t.altKey : !1, this._metaKey = t ? t.metaKey : !1;
    }
    has(t) {
      switch (t) {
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
_ma.EMPTY = new _ma(null);
var w0r = _ma;
ao(), I(), nt();
var Qfm = vn("keybindingResolveFilter"),
  pFS = class {
    shouldSkipCandidate(e, t) {
      return !1;
    }
    rewriteCommand(e, t) {
      return e;
    }
  };
ob(), I(), Hr(), nt();
var Jfm = vn("keyboardLayoutService");
function mFS(e, t) {
  return !e && !t ? !0 : !e || !t ? !1 : e.vkey === t.vkey && e.value === t.value && e.withShift === t.withShift && e.withAltGr === t.withAltGr && e.withShiftAltGr === t.withShiftAltGr;
}
function gFS(e, t) {
  if (!e && !t) return !0;
  if (!e || !t) return !1;
  for (let n = 0; n < Go.MAX_VALUE; n++) {
    const i = SV.toString(n),
      r = e[i],
      s = t[i];
    if (!mFS(r, s)) return !1;
  }
  return !0;
}
function fFS(e, t) {
  return !e && !t ? !0 : !e || !t ? !1 : e.value === t.value && e.withShift === t.withShift && e.withAltGr === t.withAltGr && e.withShiftAltGr === t.withShiftAltGr;
}
function vFS(e, t) {
  if (!e && !t) return !0;
  if (!e || !t) return !1;
  for (let n = 0; n < Go.MAX_VALUE; n++) {
    const i = SV.toString(n),
      r = e[i],
      s = t[i];
    if (!fFS(r, s)) return !1;
  }
  return !0;
}
Xn(), tr(), pr(), ul(), br(), mc(), Ul(), jr(), py(), di(), I(), dn();
var evm = class {
  static writeKeybindingItem(e, t) {
    if (!t.resolvedKeybinding) return;
    const n = JSON.stringify(t.resolvedKeybinding.getUserSettingsLabel());
    e.write(`{ "key": ${_FS(n + ",", 25)} "command": `);
    const i = t.when ? JSON.stringify(t.when.serialize()) : "",
      r = JSON.stringify(t.command);
    i.length > 0 ? (e.write(`${r},`), e.writeLine(), e.write(`                                     "when": ${i}`)) : e.write(`${r}`), t.commandArgs && (e.write(","), e.writeLine(), e.write(`                                     "args": ${JSON.stringify(t.commandArgs)}`)), e.write(" }");
  }
  static readUserKeybindingItem(e) {
    const t = "key" in e && typeof e.key == "string" ? Vqn.parseKeybinding(e.key) : null,
      n = "when" in e && typeof e.when == "string" ? he.deserialize(e.when) : void 0,
      i = "command" in e && typeof e.command == "string" ? e.command : null,
      r = "args" in e && typeof e.args < "u" ? e.args : void 0;
    return {
      keybinding: t,
      command: i,
      commandArgs: r,
      when: n,
      _sourceKey: "key" in e && typeof e.key == "string" ? e.key : void 0
    };
  }
};
function _FS(e, t) {
  return e.length < t ? e + new Array(t - e.length).join(" ") : e;
}
var bFS = class {
  constructor() {
    this._lines = [], this._currentLine = "";
  }
  write(e) {
    this._currentLine += e;
  }
  writeLine(e = "") {
    this._lines.push(this._currentLine + e), this._currentLine = "";
  }
  toString() {
    return this.writeLine(), this._lines.join(`
`);
  }
};
Rss();
function yFS(e) {
  return e.defaultPrevented && TWc(e) !== void 0 && xss(e.target) !== void 0;
}
function SFS(e, t) {
  return e ? typeof e.command != "string" ? (t.push(k(12852, null, "command")), !1) : e.key && typeof e.key != "string" ? (t.push(k(12853, null, "key")), !1) : e.when && typeof e.when != "string" ? (t.push(k(12854, null, "when")), !1) : e.mac && typeof e.mac != "string" ? (t.push(k(12855, null, "mac")), !1) : e.linux && typeof e.linux != "string" ? (t.push(k(12856, null, "linux")), !1) : e.win && typeof e.win != "string" ? (t.push(k(12857, null, "win")), !1) : !0 : (t.push(k(12851, null)), !1);
}
var tvm = {
    type: "object",
    default: {
      command: "",
      key: ""
    },
    properties: {
      command: {
        description: k(12858, null),
        type: "string"
      },
      args: {
        description: k(12859, null)
      },
      key: {
        description: k(12860, null),
        type: "string"
      },
      mac: {
        description: k(12861, null),
        type: "string"
      },
      linux: {
        description: k(12862, null),
        type: "string"
      },
      win: {
        description: k(12863, null),
        type: "string"
      },
      when: {
        description: k(12864, null),
        type: "string"
      }
    }
  },
  nvm = Iw.registerExtensionPoint({
    extensionPoint: "keybindings",
    deps: [VVp],
    jsonSchema: {
      description: k(12865, null),
      oneOf: [tvm, {
        type: "array",
        items: tvm
      }]
    }
  }),
  kFS = [Go.NumpadDivide, Go.NumpadMultiply, Go.NumpadSubtract, Go.NumpadAdd, Go.Numpad1, Go.Numpad2, Go.Numpad3, Go.Numpad4, Go.Numpad5, Go.Numpad6, Go.Numpad7, Go.Numpad8, Go.Numpad9, Go.Numpad0, Go.NumpadDecimal],
  rxe = new Map();
rxe.set(Go.Numpad1, ve.Digit1), rxe.set(Go.Numpad2, ve.Digit2), rxe.set(Go.Numpad3, ve.Digit3), rxe.set(Go.Numpad4, ve.Digit4), rxe.set(Go.Numpad5, ve.Digit5), rxe.set(Go.Numpad6, ve.Digit6), rxe.set(Go.Numpad7, ve.Digit7), rxe.set(Go.Numpad8, ve.Digit8), rxe.set(Go.Numpad9, ve.Digit9), rxe.set(Go.Numpad0, ve.Digit0);
var ivm = new WeakMap();
function wFS(e, t, n) {
  const i = ivm.get(e);
  if (i && i.registryVersion === t) return i.items;
  const r = n();
  return ivm.set(e, {
    registryVersion: t,
    items: r
  }), r;
}