var k$c = class {
  constructor(t, e, n) {
    this._dialogService = t, this._notificationService = e, this._commandService = n, this._editStacks = new Map(), this._uriComparisonKeyComputers = [];
  }
  registerUriComparisonKeyComputer(t, e) {
    return this._uriComparisonKeyComputers.push([t, e]), {
      dispose: () => {
        for (let n = 0, i = this._uriComparisonKeyComputers.length; n < i; n++) if (this._uriComparisonKeyComputers[n][1] === e) {
          this._uriComparisonKeyComputers.splice(n, 1);
          return;
        }
      }
    };
  }
  getUriComparisonKey(t) {
    for (const e of this._uriComparisonKeyComputers) if (e[0] === t.scheme) return e[1].getComparisonKey(t);
    return t.toString();
  }
  _print(t) {
    console.log("------------------------------------"), console.log(`AFTER ${t}: `);
    const e = [];
    for (const n of this._editStacks) e.push(n[1].toString());
    console.log(e.join(`
`));
  }
  blockPushElements(t) {
    const e = this.getUriComparisonKey(t);
    if (this._editStacks.has(e)) {
      const n = this._editStacks.get(e);
      n && n.setPushElementBlocked(!0);
    }
  }
  unblockPushElements(t) {
    const e = this.getUriComparisonKey(t);
    if (this._editStacks.has(e)) {
      const n = this._editStacks.get(e);
      n && n.setPushElementBlocked(!1);
    }
  }
  pushElement(t, e = Cli.None, n = b1t.None) {
    if (t.type === 0) {
      const i = uYs(t.resource),
        r = this.getUriComparisonKey(t.resource);
      this._pushElement(new dYs(t, i, r, e.id, e.nextOrder(), n.id, n.nextOrder()));
    } else {
      const i = new Set(),
        r = [],
        s = [];
      for (const o of t.resources) {
        const a = uYs(o),
          l = this.getUriComparisonKey(o);
        i.has(l) || (i.add(l), r.push(a), s.push(l));
      }
      r.length === 1 ? this._pushElement(new dYs(t, r[0], s[0], e.id, e.nextOrder(), n.id, n.nextOrder())) : this._pushElement(new FVE(t, r, s, e.id, e.nextOrder(), n.id, n.nextOrder()));
    }
    jUn && this._print("pushElement");
  }
  _pushElement(t) {
    for (let e = 0, n = t.strResources.length; e < n; e++) {
      const i = t.resourceLabels[e],
        r = t.strResources[e];
      let s;
      this._editStacks.has(r) ? s = this._editStacks.get(r) : (s = new Zwb(i, r), this._editStacks.set(r, s)), s.pushElement(t);
    }
  }
  getLastElement(t) {
    const e = this.getUriComparisonKey(t);
    if (this._editStacks.has(e)) {
      const n = this._editStacks.get(e);
      if (n.hasFutureElements()) return null;
      const i = n.getClosestPastElement();
      return i ? i.actual : null;
    }
    return null;
  }
  _splitPastWorkspaceElement(t, e) {
    const n = t.actual.split(),
      i = new Map();
    for (const r of n) {
      const s = uYs(r.resource),
        o = this.getUriComparisonKey(r.resource),
        a = new dYs(r, s, o, 0, 0, 0, 0);
      i.set(a.strResource, a);
    }
    for (const r of t.strResources) {
      if (e && e.has(r)) continue;
      this._editStacks.get(r).splitPastWorkspaceElement(t, i);
    }
  }
  _splitFutureWorkspaceElement(t, e) {
    const n = t.actual.split(),
      i = new Map();
    for (const r of n) {
      const s = uYs(r.resource),
        o = this.getUriComparisonKey(r.resource),
        a = new dYs(r, s, o, 0, 0, 0, 0);
      i.set(a.strResource, a);
    }
    for (const r of t.strResources) {
      if (e && e.has(r)) continue;
      this._editStacks.get(r).splitFutureWorkspaceElement(t, i);
    }
  }
  removeElements(t) {
    const e = typeof t == "string" ? t : this.getUriComparisonKey(t);
    if (this._editStacks.has(e)) {
      const n = this._editStacks.get(e);
      if (n.isPushElementBlocked) return;
      n.dispose(), this._editStacks.delete(e);
    }
    jUn && this._print("removeElements");
  }
  setElementsValidFlag(t, e, n) {
    const i = this.getUriComparisonKey(t);
    this._editStacks.has(i) && this._editStacks.get(i).setElementsValidFlag(e, n), jUn && this._print("setElementsValidFlag");
  }
  hasElements(t) {
    const e = this.getUriComparisonKey(t);
    if (this._editStacks.has(e)) {
      const n = this._editStacks.get(e);
      return n.hasPastElements() || n.hasFutureElements();
    }
    return !1;
  }
  createSnapshot(t) {
    const e = this.getUriComparisonKey(t);
    return this._editStacks.has(e) ? this._editStacks.get(e).createSnapshot(t) : new NXo(t, []);
  }
  restoreSnapshot(t) {
    const e = this.getUriComparisonKey(t.resource);
    if (this._editStacks.has(e)) {
      const n = this._editStacks.get(e);
      n.restoreSnapshot(t), !n.hasPastElements() && !n.hasFutureElements() && (n.dispose(), this._editStacks.delete(e));
    }
    jUn && this._print("restoreSnapshot");
  }
  getElements(t) {
    const e = this.getUriComparisonKey(t);
    return this._editStacks.has(e) ? this._editStacks.get(e).getElements() : {
      past: [],
      future: []
    };
  }
  _findClosestUndoElementWithSource(t) {
    if (!t) return [null, null];
    let e = null,
      n = null;
    for (const [i, r] of this._editStacks) {
      const s = r.getClosestPastElement();
      s && s.sourceId === t && (!e || s.sourceOrder > e.sourceOrder) && (e = s, n = i);
    }
    return [e, n];
  }
  canUndo(t) {
    if (t instanceof b1t) {
      const [, n] = this._findClosestUndoElementWithSource(t.id);
      return !!n;
    }
    const e = this.getUriComparisonKey(t);
    return this._editStacks.has(e) ? this._editStacks.get(e).hasPastElements() : !1;
  }
  _onError(t, e) {
    Sr(t);
    for (const n of e.strResources) this.removeElements(n);
    this._notificationService.error(t);
  }
  _acquireLocks(t) {
    for (const e of t.editStacks) if (e.locked) throw new Error("Cannot acquire edit stack lock");
    for (const e of t.editStacks) e.locked = !0;
    return () => {
      for (const e of t.editStacks) e.locked = !1;
    };
  }
  _safeInvokeWithLocks(t, e, n, i, r) {
    const s = this._acquireLocks(n);
    let o;
    try {
      o = e();
    } catch (a) {
      return s(), i.dispose(), this._onError(a, t);
    }
    return o ? o.then(() => (s(), i.dispose(), r()), a => (s(), i.dispose(), this._onError(a, t))) : (s(), i.dispose(), r());
  }
  async _invokeWorkspacePrepare(t) {
    if (typeof t.actual.prepareUndoRedo > "u") return at.None;
    const e = t.actual.prepareUndoRedo();
    return typeof e > "u" ? at.None : e;
  }
  _invokeResourcePrepare(t, e) {
    if (t.actual.type !== 1 || typeof t.actual.prepareUndoRedo > "u") return e(at.None);
    const n = t.actual.prepareUndoRedo();
    return n ? Cke(n) ? e(n) : n.then(i => e(i)) : e(at.None);
  }
  _getAffectedEditStacks(t) {
    const e = [];
    for (const n of t.strResources) e.push(this._editStacks.get(n) || Jwb);
    return new S$c(e);
  }
  _tryToSplitAndUndo(t, e, n, i) {
    if (e.canSplit()) return this._splitPastWorkspaceElement(e, n), this._notificationService.warn(i), new hYs(this._undo(t, 0, !0));
    for (const r of e.strResources) this.removeElements(r);
    return this._notificationService.warn(i), new hYs();
  }
  _checkWorkspaceUndo(t, e, n, i) {
    if (e.removedResources) return this._tryToSplitAndUndo(t, e, e.removedResources, D(2592, null, e.label, e.removedResources.createMessage()));
    if (i && e.invalidatedResources) return this._tryToSplitAndUndo(t, e, e.invalidatedResources, D(2593, null, e.label, e.invalidatedResources.createMessage()));
    const r = [];
    for (const o of n.editStacks) o.getClosestPastElement() !== e && r.push(o.resourceLabel);
    if (r.length > 0) return this._tryToSplitAndUndo(t, e, null, D(2594, null, e.label, r.join(", ")));
    const s = [];
    for (const o of n.editStacks) o.locked && s.push(o.resourceLabel);
    return s.length > 0 ? this._tryToSplitAndUndo(t, e, null, D(2595, null, e.label, s.join(", "))) : n.isValid() ? null : this._tryToSplitAndUndo(t, e, null, D(2596, null, e.label));
  }
  _workspaceUndo(t, e, n) {
    const i = this._getAffectedEditStacks(e),
      r = this._checkWorkspaceUndo(t, e, i, !1);
    return r ? r.returnValue : this._confirmAndExecuteWorkspaceUndo(t, e, i, n);
  }
  _isPartOfUndoGroup(t) {
    if (!t.groupId) return !1;
    for (const [, e] of this._editStacks) {
      const n = e.getClosestPastElement();
      if (n) {
        if (n === t) {
          const i = e.getSecondClosestPastElement();
          if (i && i.groupId === t.groupId) return !0;
        }
        if (n.groupId === t.groupId) return !0;
      }
    }
    return !1;
  }
  async _confirmAndExecuteWorkspaceUndo(t, e, n, i) {
    if (e.canSplit() && !this._isPartOfUndoGroup(e)) {
      let o;
      (c => {
        c[c.All = 0] = "All", c[c.This = 1] = "This", c[c.Cancel = 2] = "Cancel";
      })(o || (o = {}));
      const {
        result: a
      } = await this._dialogService.prompt({
        type: Wa.Info,
        message: D(2597, null, e.label),
        buttons: [{
          label: D(2598, null, n.editStacks.length),
          run: () => 0
        }, {
          label: D(2599, null),
          run: () => 1
        }],
        cancelButton: {
          run: () => 2
        }
      });
      if (a === 2) return;
      if (a === 1) return this._splitPastWorkspaceElement(e, null), this._undo(t, 0, !0);
      const l = this._checkWorkspaceUndo(t, e, n, !1);
      if (l) return l.returnValue;
      i = !0;
    }
    let r;
    try {
      r = await this._invokeWorkspacePrepare(e);
    } catch (o) {
      return this._onError(o, e);
    }
    const s = this._checkWorkspaceUndo(t, e, n, !0);
    if (s) return r.dispose(), s.returnValue;
    for (const o of n.editStacks) o.moveBackward(e);
    return this._safeInvokeWithLocks(e, () => e.actual.undo(), n, r, () => this._continueUndoInGroup(e.groupId, i));
  }
  _resourceUndo(t, e, n) {
    if (!e.isValid) {
      t.flushAllElements();
      return;
    }
    if (t.locked) {
      const i = D(2600, null, e.label);
      this._notificationService.warn(i);
      return;
    }
    return this._invokeResourcePrepare(e, i => (t.moveBackward(e), this._safeInvokeWithLocks(e, () => e.actual.undo(), new S$c([t]), i, () => this._continueUndoInGroup(e.groupId, n))));
  }
  _findClosestUndoElementInGroup(t) {
    if (!t) return [null, null];
    let e = null,
      n = null;
    for (const [i, r] of this._editStacks) {
      const s = r.getClosestPastElement();
      s && s.groupId === t && (!e || s.groupOrder > e.groupOrder) && (e = s, n = i);
    }
    return [e, n];
  }
  _continueUndoInGroup(t, e) {
    if (!t) return;
    const [, n] = this._findClosestUndoElementInGroup(t);
    if (n) return this._undo(n, 0, e);
  }
  undo(t) {
    if (t instanceof b1t) {
      const [, e] = this._findClosestUndoElementWithSource(t.id);
      return e ? this._undo(e, t.id, !1) : void 0;
    }
    return typeof t == "string" ? this._undo(t, 0, !1) : this._undo(this.getUriComparisonKey(t), 0, !1);
  }
  _undo(t, e = 0, n) {
    if (!this._editStacks.has(t)) return;
    const i = this._editStacks.get(t),
      r = i.getClosestPastElement();
    if (!r) return;
    if (r.groupId) {
      const [o, a] = this._findClosestUndoElementInGroup(r.groupId);
      if (r !== o && a) return this._undo(a, e, n);
    }
    if ((r.sourceId !== e || r.confirmBeforeUndo) && !n) return this._confirmAndContinueUndo(t, e, r);
    try {
      return r.type === 1 ? this._workspaceUndo(t, r, n) : this._resourceUndo(i, r, n);
    } finally {
      jUn && this._print("undo");
    }
  }
  async _confirmAndContinueUndo(t, e, n) {
    if ((await this._dialogService.confirm({
      message: D(2601, null, n.label),
      primaryButton: D(2602, null),
      cancelButton: D(2603, null)
    })).confirmed) return this._undo(t, e, !0);
  }
  _findClosestRedoElementWithSource(t) {
    if (!t) return [null, null];
    let e = null,
      n = null;
    for (const [i, r] of this._editStacks) {
      const s = r.getClosestFutureElement();
      s && s.sourceId === t && (!e || s.sourceOrder < e.sourceOrder) && (e = s, n = i);
    }
    return [e, n];
  }
  canRedo(t) {
    if (t instanceof b1t) {
      const [, n] = this._findClosestRedoElementWithSource(t.id);
      return !!n;
    }
    const e = this.getUriComparisonKey(t);
    return this._editStacks.has(e) ? this._editStacks.get(e).hasFutureElements() : !1;
  }
  _tryToSplitAndRedo(t, e, n, i) {
    if (e.canSplit()) return this._splitFutureWorkspaceElement(e, n), this._notificationService.warn(i), new hYs(this._redo(t));
    for (const r of e.strResources) this.removeElements(r);
    return this._notificationService.warn(i), new hYs();
  }
  _checkWorkspaceRedo(t, e, n, i) {
    if (e.removedResources) return this._tryToSplitAndRedo(t, e, e.removedResources, D(2604, null, e.label, e.removedResources.createMessage()));
    if (i && e.invalidatedResources) return this._tryToSplitAndRedo(t, e, e.invalidatedResources, D(2605, null, e.label, e.invalidatedResources.createMessage()));
    const r = [];
    for (const o of n.editStacks) o.getClosestFutureElement() !== e && r.push(o.resourceLabel);
    if (r.length > 0) return this._tryToSplitAndRedo(t, e, null, D(2606, null, e.label, r.join(", ")));
    const s = [];
    for (const o of n.editStacks) o.locked && s.push(o.resourceLabel);
    return s.length > 0 ? this._tryToSplitAndRedo(t, e, null, D(2607, null, e.label, s.join(", "))) : n.isValid() ? null : this._tryToSplitAndRedo(t, e, null, D(2608, null, e.label));
  }
  _workspaceRedo(t, e) {
    const n = this._getAffectedEditStacks(e),
      i = this._checkWorkspaceRedo(t, e, n, !1);
    return i ? i.returnValue : this._executeWorkspaceRedo(t, e, n);
  }
  async _executeWorkspaceRedo(t, e, n) {
    let i;
    try {
      i = await this._invokeWorkspacePrepare(e);
    } catch (s) {
      return this._onError(s, e);
    }
    const r = this._checkWorkspaceRedo(t, e, n, !0);
    if (r) return i.dispose(), r.returnValue;
    for (const s of n.editStacks) s.moveForward(e);
    return this._safeInvokeWithLocks(e, () => e.actual.redo(), n, i, () => this._continueRedoInGroup(e.groupId));
  }
  _resourceRedo(t, e) {
    if (!e.isValid) {
      t.flushAllElements();
      return;
    }
    if (t.locked) {
      const n = D(2609, null, e.label);
      this._notificationService.warn(n);
      return;
    }
    return this._invokeResourcePrepare(e, n => (t.moveForward(e), this._safeInvokeWithLocks(e, () => e.actual.redo(), new S$c([t]), n, () => this._continueRedoInGroup(e.groupId))));
  }
  _findClosestRedoElementInGroup(t) {
    if (!t) return [null, null];
    let e = null,
      n = null;
    for (const [i, r] of this._editStacks) {
      const s = r.getClosestFutureElement();
      s && s.groupId === t && (!e || s.groupOrder < e.groupOrder) && (e = s, n = i);
    }
    return [e, n];
  }
  _continueRedoInGroup(t) {
    if (!t) return;
    const [, e] = this._findClosestRedoElementInGroup(t);
    if (e) return this._redo(e);
  }
  redo(t) {
    if (t instanceof b1t) {
      const [, e] = this._findClosestRedoElementWithSource(t.id);
      return e ? this._redo(e) : void 0;
    }
    return typeof t == "string" ? this._redo(t) : this._redo(this.getUriComparisonKey(t));
  }
  _redo(t) {
    if (!this._editStacks.has(t)) return;
    const e = this._editStacks.get(t),
      n = e.getClosestFutureElement();
    if (n) {
      if (n.groupId) {
        const [i, r] = this._findClosestRedoElementInGroup(n.groupId);
        if (n !== i && r) return this._redo(r);
      }
      try {
        return n.type === 1 ? this._workspaceRedo(t, n) : this._resourceRedo(e, n);
      } finally {
        jUn && this._print("redo");
      }
    }
  }
  rebaseStack(t, e, n, i, r, s, o, a) {
    const l = this.getUriComparisonKey(t);
    if (!this._editStacks.has(l)) return;
    this._editStacks.get(l).rebase(e, n, i, r, s, o, a);
  }
};
k$c = Ae([F(0, ud), F(1, $r), F(2, sr)], k$c);
var hYs = class {
  constructor(t) {
    this.returnValue = t;
  }
};
Cn(N8, k$c, 1), E(), Un();
var BVE = class {
  constructor() {
    this._providers = new Map();
  }
  registerCanonicalUriProvider(t) {
    return this._providers.set(t.scheme, t), {
      dispose: () => this._providers.delete(t.scheme)
    };
  }
  async provideCanonicalUri(t, e, n) {
    const i = this._providers.get(t.scheme);
    if (i) return i.provideCanonicalUri(t, e, n);
  }
};
Cn(h_b, BVE, 1), jPn(), E(), qt(), n9e(), cve(), Ve(), Xn(), v8(), B3(), EZ(), jl(), na(), Da(), Lt(), bi(), fo(), Un(), yy(), zp(), ho(), Ip(), v_();
var eCb = class FGn {
  constructor(e, n, i) {
    this.themeService = e, this._refCounter = 0, this.data = n;
    const r = sR(i).toString(36);
    this.itemColorClassName = `${FGn._classNamesPrefix}-itemColor-${r}`, this.itemBadgeClassName = `${FGn._classNamesPrefix}-itemBadge-${r}`, this.bubbleBadgeClassName = `${FGn._classNamesPrefix}-bubbleBadge-${r}`, this.iconBadgeClassName = `${FGn._classNamesPrefix}-iconBadge-${r}`;
  }
  static keyOf(e) {
    if (Array.isArray(e)) return e.map(FGn.keyOf).join(",");
    {
      const {
        color: n,
        letter: i
      } = e;
      return ni.isThemeIcon(i) ? `${n}+${i.id}` : `${n}/${i}`;
    }
  }
  acquire() {
    this._refCounter += 1;
  }
  release() {
    return --this._refCounter === 0;
  }
  appendCSSRules(e) {
    Array.isArray(this.data) ? this._appendForMany(this.data, e) : this._appendForOne(this.data, e);
  }
  _appendForOne(e, n) {
    const {
      color: i,
      letter: r
    } = e;
    soe(`.${this.itemColorClassName}`, `color: ${ksn(i)};`, n), ni.isThemeIcon(r) ? this._createIconCSSRule(r, i, n) : r && soe(`.${this.itemBadgeClassName}::after`, `content: "${r}"; color: ${ksn(i)};`, n);
  }
  _appendForMany(e, n) {
    const {
      color: i
    } = e.find(o => !!o.color) ?? e[0];
    soe(`.${this.itemColorClassName}`, `color: ${ksn(i)};`, n);
    const r = [];
    let s;
    for (const o of e) if (ni.isThemeIcon(o.letter)) {
      s = o.letter;
      break;
    } else o.letter && r.push(o.letter);
    s ? this._createIconCSSRule(s, i, n) : (r.length && soe(`.${this.itemBadgeClassName}::after`, `content: "${r.join(", ")}"; color: ${ksn(i)};`, n), soe(`.${this.bubbleBadgeClassName}::after`, `content: "\uEA71"; color: ${ksn(i)}; font-family: codicon; font-size: 14px; margin-right: 14px; opacity: 0.4;`, n));
  }
  _createIconCSSRule(e, n, i) {
    const r = ni.getModifier(e);
    r && (e = ni.modify(e, void 0));
    const s = x6e().getIcon(e.id);
    if (!s) return;
    const o = this.themeService.getProductIconTheme().getIcon(s);
    o && soe(`.${this.iconBadgeClassName}::after`, `content: '${o.fontCharacter}';
			color: ${e.color ? ksn(e.color.id) : ksn(n)};
			font-family: ${NY(o.font?.id ?? "codicon")};
			font-size: 16px;
			margin-right: 14px;
			font-weight: normal;
			${r === "spin" ? "animation: codicon-spin 1.5s steps(30) infinite; font-style: normal !important;" : ""};
			`, i);
  }
  removeCSSRules(e) {
    snt(this.itemColorClassName, e), snt(this.itemBadgeClassName, e), snt(this.bubbleBadgeClassName, e), snt(this.iconBadgeClassName, e);
  }
};
eCb._classNamesPrefix = "monaco-decoration";
var tCb = eCb,
  UVE = class {
    constructor(t) {
      this._themeService = t, this._dispoables = new Pt(), this._styleElement = mP(void 0, void 0, this._dispoables), this._decorationRules = new Map();
    }
    dispose() {
      this._dispoables.dispose();
    }
    asDecoration(t, e) {
      t.sort((h, p) => (p.weight || 0) - (h.weight || 0));
      const n = tCb.keyOf(t);
      let i = this._decorationRules.get(n);
      i || (i = new tCb(this._themeService, t, n), this._decorationRules.set(n, i), i.appendCSSRules(this._styleElement)), i.acquire();
      const r = i.itemColorClassName;
      let s = i.itemBadgeClassName;
      const o = i.iconBadgeClassName;
      let a = Tk(t.filter(h => !lz(h.tooltip)).map(h => h.tooltip)).join(" \u2022 ");
      const l = t.some(h => h.strikethrough);
      e && (s = i.bubbleBadgeClassName, a = D(12361, null));
      const c = t[0],
        u = c && typeof c.letter == "string" ? c.letter : void 0,
        d = t.find(h => !!h.color)?.color;
      return {
        labelClassName: r,
        badgeClassName: s,
        iconClassName: o,
        strikethrough: l,
        tooltip: a,
        letter: u,
        color: d,
        dispose: () => {
          i?.release() && (this._decorationRules.delete(n), i.removeCSSRules(this._styleElement), i = void 0);
        }
      };
    }
  },
  jVE = class {
    constructor(t) {
      this._data = dz.forUris(e => !0), this._data.fill(!0, Tte(t));
    }
    affectsResource(t) {
      return this._data.hasElementOrSubtree(t);
    }
  },
  pYs = class {
    constructor(t, e) {
      this.source = t, this.thenable = e;
    }
  };
function ksn(t) {
  return t ? tl(t) : "inherit";
}
var w$c = class {
  constructor(t, e) {
    this._store = new Pt(), this._onDidChangeDecorationsDelayed = this._store.add(new eMo({
      merge: n => n.flat()
    })), this._onDidChangeDecorations = this._store.add(new Ze()), this.onDidChangeDecorations = this._onDidChangeDecorations.event, this._provider = new WN(), this._decorationStyles = this._store.add(new UVE(e)), this._data = dz.forUris(n => t.extUri.ignorePathCasing(n)), this._store.add(this._onDidChangeDecorationsDelayed.event(n => {
      this._onDidChangeDecorations.fire(new jVE(n));
    }));
  }
  dispose() {
    this._store.dispose(), this._data.clear();
  }
  registerDecorationsProvider(t) {
    const e = this._provider.unshift(t);
    this._onDidChangeDecorations.fire({
      affectsResource() {
        return !0;
      }
    });
    const n = () => {
        const r = [];
        for (const [s, o] of this._data) o.delete(t) && r.push(s);
        r.length > 0 && this._onDidChangeDecorationsDelayed.fire(r);
      },
      i = t.onDidChange(r => {
        if (!r) n();else for (const s of r) {
          const o = this._ensureEntry(s);
          this._fetchData(o, s, t);
        }
      });
    return On(() => {
      e(), i.dispose(), n();
    });
  }
  _ensureEntry(t) {
    let e = this._data.get(t);
    return e || (e = new Map(), this._data.set(t, e)), e;
  }
  getDecoration(t, e) {
    const n = [];
    let i = !1;
    const r = this._ensureEntry(t);
    for (const s of this._provider) {
      let o = r.get(s);
      o === void 0 && (o = this._fetchData(r, t, s)), o && !(o instanceof pYs) && n.push(o);
    }
    if (e) {
      const s = this._data.findSuperstr(t);
      if (s) for (const o of s) for (const a of o[1].values()) a && !(a instanceof pYs) && a.bubble && (n.push(a), i = !0);
    }
    return n.length === 0 ? void 0 : this._decorationStyles.asDecoration(n, i);
  }
  _fetchData(t, e, n) {
    const i = t.get(n);
    i instanceof pYs && (i.source.cancel(), t.delete(n));
    const r = new Al(),
      s = n.provideDecorations(e, r.token);
    if (xei(s)) {
      const o = new pYs(r, Promise.resolve(s).then(a => {
        t.get(n) === o && this._keepItem(t, n, e, a);
      }).catch(a => {
        !Ra(a) && t.get(n) === o && t.delete(n);
      }).finally(() => {
        r.dispose();
      }));
      return t.set(n, o), null;
    } else return r.dispose(), this._keepItem(t, n, e, s);
  }
  _keepItem(t, e, n, i) {
    const r = i || null,
      s = t.get(e);
    return t.set(e, r), (r || s) && this._onDidChangeDecorationsDelayed.fire(n), r;
  }
};
w$c = Ae([F(0, rh), F(1, Ul)], w$c), Cn(Zbe, w$c, 1), E(), rb(), Ve(), _d(), E(), Xn(), qt(), Ve();
var $VE = class extends at {
  constructor() {
    super(...arguments), this.dialogs = [], this._onWillShowDialog = this._register(new Ze()), this.onWillShowDialog = this._onWillShowDialog.event, this._onDidShowDialog = this._register(new Ze()), this.onDidShowDialog = this._onDidShowDialog.event;
  }
  show(t) {
    const e = new df(),
      n = {
        args: t,
        close: i => {
          this.dialogs.splice(0, 1), i instanceof Error ? e.error(i) : e.complete(i), this._onDidShowDialog.fire();
        }
      };
    return this.dialogs.push(n), this._onWillShowDialog.fire(), {
      item: n,
      result: e.p
    };
  }
};
Un(), ao(), Xi();
var C$c = class extends at {
  constructor(t, e) {
    super(), this.environmentService = t, this.logService = e, this.model = this._register(new $VE()), this.onWillShowDialog = this.model.onWillShowDialog, this.onDidShowDialog = this.model.onDidShowDialog;
  }
  skipDialogs() {
    return this.environmentService.isExtensionDevelopment && this.environmentService.extensionTestsLocationURI ? !0 : !!this.environmentService.enableSmokeTestDriver;
  }
  async confirm(t) {
    return this.skipDialogs() ? (this.logService.trace("DialogService: refused to show confirmation dialog in tests."), {
      confirmed: !0
    }) : await this.model.show({
      confirmArgs: {
        confirmation: t
      }
    }).result;
  }
  async prompt(t) {
    if (this.skipDialogs()) throw new Error(`DialogService: refused to show dialog in tests. Contents: ${t.message}`);
    const n = await this.model.show({
      promptArgs: {
        prompt: t
      }
    }).result;
    return {
      result: await n.result,
      checkboxChecked: n.checkboxChecked
    };
  }
  async input(t) {
    if (this.skipDialogs()) throw new Error("DialogService: refused to show input dialog in tests.");
    return await this.model.show({
      inputArgs: {
        input: t
      }
    }).result;
  }
  async info(t, e) {
    await this.prompt({
      type: Wa.Info,
      message: t,
      detail: e
    });
  }
  async warn(t, e) {
    await this.prompt({
      type: Wa.Warning,
      message: t,
      detail: e
    });
  }
  async error(t, e) {
    await this.prompt({
      type: Wa.Error,
      message: t,
      detail: e
    });
  }
  async customError(t, e) {
    await this.prompt({
      type: Wa.Error,
      message: t,
      detail: e,
      custom: !0
    });
  }
  async about() {
    if (this.skipDialogs()) throw new Error("DialogService: refused to show about dialog in tests.");
    await this.model.show({}).result;
  }
};
C$c = Ae([F(0, cs), F(1, Ni)], C$c), Cn(ud, C$c, 1), E(), A0(), E(), qn(), B3(), EZ(), qt(), Ve(), v8(), Da(), Sn(), n1t(), Jw(), jl();
var T$c = class extends at {
  constructor(t) {
    super(), this._themeService = t, this._onWillCreateCodeEditor = this._register(new Ze()), this.onWillCreateCodeEditor = this._onWillCreateCodeEditor.event, this._onCodeEditorAdd = this._register(new Ze()), this.onCodeEditorAdd = this._onCodeEditorAdd.event, this._onCodeEditorRemove = this._register(new Ze()), this.onCodeEditorRemove = this._onCodeEditorRemove.event, this._onWillCreateDiffEditor = this._register(new Ze()), this.onWillCreateDiffEditor = this._onWillCreateDiffEditor.event, this._onDiffEditorAdd = this._register(new Ze()), this.onDiffEditorAdd = this._onDiffEditorAdd.event, this._onDiffEditorRemove = this._register(new Ze()), this.onDiffEditorRemove = this._onDiffEditorRemove.event, this._onDidChangeTransientModelProperty = this._register(new Ze()), this.onDidChangeTransientModelProperty = this._onDidChangeTransientModelProperty.event, this._onDecorationTypeRegistered = this._register(new Ze()), this.onDecorationTypeRegistered = this._onDecorationTypeRegistered.event, this._decorationOptionProviders = new Map(), this._editorStyleSheets = new Map(), this._codeEditorOpenHandlers = new WN(), this._transientWatchers = this._register(new ua()), this._modelProperties = new Map(), this._codeEditors = Object.create(null), this._diffEditors = Object.create(null), this._globalStyleSheet = null;
  }
  willCreateCodeEditor() {
    this._onWillCreateCodeEditor.fire();
  }
  addCodeEditor(t) {
    this._codeEditors[t.getId()] = t, this._onCodeEditorAdd.fire(t);
  }
  removeCodeEditor(t) {
    delete this._codeEditors[t.getId()] && this._onCodeEditorRemove.fire(t);
  }
  listCodeEditors() {
    return Object.keys(this._codeEditors).map(t => this._codeEditors[t]);
  }
  willCreateDiffEditor() {
    this._onWillCreateDiffEditor.fire();
  }
  addDiffEditor(t) {
    this._diffEditors[t.getId()] = t, this._onDiffEditorAdd.fire(t);
  }
  removeDiffEditor(t) {
    delete this._diffEditors[t.getId()] && this._onDiffEditorRemove.fire(t);
  }
  listDiffEditors() {
    return Object.keys(this._diffEditors).map(t => this._diffEditors[t]);
  }
  getFocusedCodeEditor() {
    let t = null;
    const e = this.listCodeEditors();
    for (const n of e) {
      if (n.hasTextFocus()) return n;
      n.hasWidgetFocus() && (t = n);
    }
    return t;
  }
  _getOrCreateGlobalStyleSheet() {
    return this._globalStyleSheet || (this._globalStyleSheet = this._createGlobalStyleSheet()), this._globalStyleSheet;
  }
  _createGlobalStyleSheet() {
    return new GVE(mP());
  }
  _getOrCreateStyleSheet(t) {
    if (!t) return this._getOrCreateGlobalStyleSheet();
    const e = t.getContainerDomNode();
    if (!Zoi(e)) return this._getOrCreateGlobalStyleSheet();
    const n = t.getId();
    if (!this._editorStyleSheets.has(n)) {
      const i = new WVE(this, n, mP(e));
      this._editorStyleSheets.set(n, i);
    }
    return this._editorStyleSheets.get(n);
  }
  _removeEditorStyleSheets(t) {
    this._editorStyleSheets.delete(t);
  }
  registerDecorationType(t, e, n, i, r) {
    let s = this._decorationOptionProviders.get(e);
    if (!s) {
      const o = this._getOrCreateStyleSheet(r),
        a = {
          styleSheet: o,
          key: e,
          parentTypeKey: i,
          options: n || Object.create(null)
        };
      i ? s = new qVE(this._themeService, o, a) : s = new zVE(t, this._themeService, o, a), this._decorationOptionProviders.set(e, s), this._onDecorationTypeRegistered.fire(e);
    }
    return s.refCount++, {
      dispose: () => {
        this.removeDecorationType(e);
      }
    };
  }
  listDecorationTypes() {
    return Array.from(this._decorationOptionProviders.keys());
  }
  removeDecorationType(t) {
    const e = this._decorationOptionProviders.get(t);
    e && (e.refCount--, e.refCount <= 0 && (this._decorationOptionProviders.delete(t), e.dispose(), this.listCodeEditors().forEach(n => n.removeDecorationsByType(t))));
  }
  resolveDecorationOptions(t, e) {
    const n = this._decorationOptionProviders.get(t);
    if (!n) throw new Error("Unknown decoration type key: " + t);
    return n.getOptions(this, e);
  }
  resolveDecorationCSSRules(t) {
    const e = this._decorationOptionProviders.get(t);
    return e ? e.resolveDecorationCSSRules() : null;
  }
  setModelProperty(t, e, n) {
    const i = t.toString();
    let r;
    this._modelProperties.has(i) ? r = this._modelProperties.get(i) : (r = new Map(), this._modelProperties.set(i, r)), r.set(e, n);
  }
  getModelProperty(t, e) {
    const n = t.toString();
    if (this._modelProperties.has(n)) return this._modelProperties.get(n).get(e);
  }
  setTransientModelProperty(t, e, n) {
    const i = t.uri.toString();
    let r = this._transientWatchers.get(i);
    r || (r = new HVE(i, t, this), this._transientWatchers.set(i, r)), r.get(e) !== n && (r.set(e, n), this._onDidChangeTransientModelProperty.fire(t));
  }
  getTransientModelProperty(t, e) {
    const n = t.uri.toString(),
      i = this._transientWatchers.get(n);
    if (i) return i.get(e);
  }
  getTransientModelProperties(t) {
    const e = t.uri.toString(),
      n = this._transientWatchers.get(e);
    if (n) return n.keys().map(i => [i, n.get(i)]);
  }
  _removeWatcher(t) {
    this._transientWatchers.deleteAndDispose(t.uri);
  }
  async openCodeEditor(t, e, n) {
    for (const i of this._codeEditorOpenHandlers) {
      const r = await i(t, e, n);
      if (r !== null) return r;
    }
    return null;
  }
  registerCodeEditorOpenHandler(t) {
    const e = this._codeEditorOpenHandlers.unshift(t);
    return On(e);
  }
};
T$c = Ae([F(0, Ul)], T$c);