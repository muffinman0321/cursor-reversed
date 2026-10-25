var wfm = 0,
  m0r = class {
    constructor(e, t, n, i, r, s, o) {
      this.id = ++wfm, this.type = 0, this.actual = e, this.label = e.label, this.confirmBeforeUndo = e.confirmBeforeUndo || !1, this.resourceLabel = t, this.strResource = n, this.resourceLabels = [this.resourceLabel], this.strResources = [this.strResource], this.groupId = i, this.groupOrder = r, this.sourceId = s, this.sourceOrder = o, this.isValid = !0;
    }
    setValid(e) {
      this.isValid = e;
    }
    toString() {
      return `[id:${this.id}] [group:${this.groupId}] [${this.isValid ? "  VALID" : "INVALID"}] ${this.actual.constructor.name} - ${this.actual}`;
    }
  },
  Cfm = class {
    constructor(e, t) {
      this.resourceLabel = e, this.reason = t;
    }
  },
  Tfm = class {
    constructor() {
      this.elements = new Map();
    }
    createMessage() {
      const e = [],
        t = [];
      for (const [, i] of this.elements) (i.reason === 0 ? e : t).push(i.resourceLabel);
      const n = [];
      return e.length > 0 && n.push(k(2590, null, e.join(", "))), t.length > 0 && n.push(k(2591, null, t.join(", "))), n.join(`
`);
    }
    get size() {
      return this.elements.size;
    }
    has(e) {
      return this.elements.has(e);
    }
    set(e, t) {
      this.elements.set(e, t);
    }
    delete(e) {
      return this.elements.delete(e);
    }
  },
  DOS = class {
    constructor(e, t, n, i, r, s, o) {
      this.id = ++wfm, this.type = 1, this.actual = e, this.label = e.label, this.confirmBeforeUndo = e.confirmBeforeUndo || !1, this.resourceLabels = t, this.strResources = n, this.groupId = i, this.groupOrder = r, this.sourceId = s, this.sourceOrder = o, this.removedResources = null, this.invalidatedResources = null;
    }
    canSplit() {
      return typeof this.actual.split == "function";
    }
    removeResource(e, t, n) {
      this.removedResources || (this.removedResources = new Tfm()), this.removedResources.has(t) || this.removedResources.set(t, new Cfm(e, n));
    }
    setValid(e, t, n) {
      n ? this.invalidatedResources && (this.invalidatedResources.delete(t), this.invalidatedResources.size === 0 && (this.invalidatedResources = null)) : (this.invalidatedResources || (this.invalidatedResources = new Tfm()), this.invalidatedResources.has(t) || this.invalidatedResources.set(t, new Cfm(e, 0)));
    }
    toString() {
      return `[id:${this.id}] [group:${this.groupId}] [${this.invalidatedResources ? "INVALID" : "  VALID"}] ${this.actual.constructor.name} - ${this.actual}`;
    }
  },
  Efm = class {
    constructor(e, t) {
      this.resourceLabel = e, this.strResource = t, this._past = [], this._future = [], this.locked = !1, this.isPushElementBlocked = !1, this.versionId = 1;
    }
    dispose() {
      for (const e of this._past) e.type === 1 && e.removeResource(this.resourceLabel, this.strResource, 0);
      for (const e of this._future) e.type === 1 && e.removeResource(this.resourceLabel, this.strResource, 0);
      this.versionId++;
    }
    setPushElementBlocked(e) {
      this.isPushElementBlocked = e;
    }
    toString() {
      const e = [];
      e.push(`* ${this.strResource}:`);
      for (let t = 0; t < this._past.length; t++) e.push(`   * [UNDO] ${this._past[t].toString()}`);
      for (let t = this._future.length - 1; t >= 0; t--) e.push(`   * [REDO] ${this._future[t].toString()}`);
      return e.join(`
`);
    }
    flushAllElements() {
      this._past = [], this._future = [], this.versionId++;
    }
    setElementsIsValid(e) {
      for (const t of this._past) t.type === 1 ? t.setValid(this.resourceLabel, this.strResource, e) : t.setValid(e);
      for (const t of this._future) t.type === 1 ? t.setValid(this.resourceLabel, this.strResource, e) : t.setValid(e);
    }
    _setElementValidFlag(e, t) {
      e.type === 1 ? e.setValid(this.resourceLabel, this.strResource, t) : e.setValid(t);
    }
    setElementsValidFlag(e, t) {
      for (const n of this._past) t(n.actual) && this._setElementValidFlag(n, e);
      for (const n of this._future) t(n.actual) && this._setElementValidFlag(n, e);
    }
    pushElement(e) {
      if (!this.isPushElementBlocked) {
        for (const t of this._future) t.type === 1 && t.removeResource(this.resourceLabel, this.strResource, 1);
        this._future = [], this._past.push(e), this.versionId++;
      }
    }
    createSnapshot(e) {
      const t = [];
      for (let n = 0, i = this._past.length; n < i; n++) t.push(this._past[n].id);
      for (let n = this._future.length - 1; n >= 0; n--) t.push(this._future[n].id);
      return new tcs(e, t);
    }
    restoreSnapshot(e) {
      const t = e.elements.length;
      let n = !0,
        i = 0,
        r = -1;
      for (let o = 0, a = this._past.length; o < a; o++, i++) {
        const c = this._past[o];
        n && (i >= t || c.id !== e.elements[i]) && (n = !1, r = 0), !n && c.type === 1 && c.removeResource(this.resourceLabel, this.strResource, 0);
      }
      let s = -1;
      for (let o = this._future.length - 1; o >= 0; o--, i++) {
        const a = this._future[o];
        n && (i >= t || a.id !== e.elements[i]) && (n = !1, s = o), !n && a.type === 1 && a.removeResource(this.resourceLabel, this.strResource, 0);
      }
      r !== -1 && (this._past = this._past.slice(0, r)), s !== -1 && (this._future = this._future.slice(s + 1)), this.versionId++;
    }
    getElements() {
      const e = [],
        t = [];
      for (const n of this._past) e.push(n.actual);
      for (const n of this._future) t.push(n.actual);
      return {
        past: e,
        future: t
      };
    }
    getClosestPastElement() {
      return this._past.length === 0 ? null : this._past[this._past.length - 1];
    }
    getSecondClosestPastElement() {
      return this._past.length < 2 ? null : this._past[this._past.length - 2];
    }
    getClosestFutureElement() {
      return this._future.length === 0 ? null : this._future[this._future.length - 1];
    }
    hasPastElements() {
      return this._past.length > 0;
    }
    hasFutureElements() {
      return this._future.length > 0;
    }
    splitPastWorkspaceElement(e, t) {
      for (let n = this._past.length - 1; n >= 0; n--) if (this._past[n] === e) {
        t.has(this.strResource) ? this._past[n] = t.get(this.strResource) : this._past.splice(n, 1);
        break;
      }
      this.versionId++;
    }
    splitFutureWorkspaceElement(e, t) {
      for (let n = this._future.length - 1; n >= 0; n--) if (this._future[n] === e) {
        t.has(this.strResource) ? this._future[n] = t.get(this.strResource) : this._future.splice(n, 1);
        break;
      }
      this.versionId++;
    }
    moveBackward(e) {
      this._past.pop(), this._future.push(e), this.versionId++;
    }
    moveForward(e) {
      this._future.pop(), this._past.push(e), this.versionId++;
    }
    rebase(e, t, n, i, r, s, o) {
      for (const a of [...this._past]) a.type === 0 && a.actual.type === 0 && a.actual.rebase(e, t, n, !0, i, r, s, o);
      for (const a of [...this._future]) a.type === 0 && a.actual.type === 0 && a.actual.rebase(e, t, n, !1, i, r, s, o);
    }
  },
  Xpa = class {
    constructor(e) {
      this.editStacks = e, this._versionIds = [];
      for (let t = 0, n = this.editStacks.length; t < n; t++) this._versionIds[t] = this.editStacks[t].versionId;
    }
    isValid() {
      for (let e = 0, t = this.editStacks.length; e < t; e++) if (this._versionIds[e] !== this.editStacks[e].versionId) return !1;
      return !0;
    }
  },
  Ifm = new Efm("", "");
Ifm.locked = !0;
var Zpa = class {
  constructor(e, t, n) {
    this._dialogService = e, this._notificationService = t, this._commandService = n, this._editStacks = new Map(), this._uriComparisonKeyComputers = [];
  }
  registerUriComparisonKeyComputer(e, t) {
    return this._uriComparisonKeyComputers.push([e, t]), {
      dispose: () => {
        for (let n = 0, i = this._uriComparisonKeyComputers.length; n < i; n++) if (this._uriComparisonKeyComputers[n][1] === t) {
          this._uriComparisonKeyComputers.splice(n, 1);
          return;
        }
      }
    };
  }
  getUriComparisonKey(e) {
    for (const t of this._uriComparisonKeyComputers) if (t[0] === e.scheme) return t[1].getComparisonKey(e);
    return e.toString();
  }
  _print(e) {
    console.log("------------------------------------"), console.log(`AFTER ${e}: `);
    const t = [];
    for (const n of this._editStacks) t.push(n[1].toString());
    console.log(t.join(`
`));
  }
  blockPushElements(e) {
    const t = this.getUriComparisonKey(e);
    if (this._editStacks.has(t)) {
      const n = this._editStacks.get(t);
      n && n.setPushElementBlocked(!0);
    }
  }
  unblockPushElements(e) {
    const t = this.getUriComparisonKey(e);
    if (this._editStacks.has(t)) {
      const n = this._editStacks.get(t);
      n && n.setPushElementBlocked(!1);
    }
  }
  pushElement(e, t = Myn.None, n = Sft.None) {
    if (e.type === 0) {
      const i = p0r(e.resource),
        r = this.getUriComparisonKey(e.resource);
      this._pushElement(new m0r(e, i, r, t.id, t.nextOrder(), n.id, n.nextOrder()));
    } else {
      const i = new Set(),
        r = [],
        s = [];
      for (const o of e.resources) {
        const a = p0r(o),
          c = this.getUriComparisonKey(o);
        i.has(c) || (i.add(c), r.push(a), s.push(c));
      }
      r.length === 1 ? this._pushElement(new m0r(e, r[0], s[0], t.id, t.nextOrder(), n.id, n.nextOrder())) : this._pushElement(new DOS(e, r, s, t.id, t.nextOrder(), n.id, n.nextOrder()));
    }
    $tn && this._print("pushElement");
  }
  _pushElement(e) {
    for (let t = 0, n = e.strResources.length; t < n; t++) {
      const i = e.resourceLabels[t],
        r = e.strResources[t];
      let s;
      this._editStacks.has(r) ? s = this._editStacks.get(r) : (s = new Efm(i, r), this._editStacks.set(r, s)), s.pushElement(e);
    }
  }
  getLastElement(e) {
    const t = this.getUriComparisonKey(e);
    if (this._editStacks.has(t)) {
      const n = this._editStacks.get(t);
      if (n.hasFutureElements()) return null;
      const i = n.getClosestPastElement();
      return i ? i.actual : null;
    }
    return null;
  }
  _splitPastWorkspaceElement(e, t) {
    const n = e.actual.split(),
      i = new Map();
    for (const r of n) {
      const s = p0r(r.resource),
        o = this.getUriComparisonKey(r.resource),
        a = new m0r(r, s, o, 0, 0, 0, 0);
      i.set(a.strResource, a);
    }
    for (const r of e.strResources) {
      if (t && t.has(r)) continue;
      this._editStacks.get(r).splitPastWorkspaceElement(e, i);
    }
  }
  _splitFutureWorkspaceElement(e, t) {
    const n = e.actual.split(),
      i = new Map();
    for (const r of n) {
      const s = p0r(r.resource),
        o = this.getUriComparisonKey(r.resource),
        a = new m0r(r, s, o, 0, 0, 0, 0);
      i.set(a.strResource, a);
    }
    for (const r of e.strResources) {
      if (t && t.has(r)) continue;
      this._editStacks.get(r).splitFutureWorkspaceElement(e, i);
    }
  }
  removeElements(e) {
    const t = typeof e == "string" ? e : this.getUriComparisonKey(e);
    if (this._editStacks.has(t)) {
      const n = this._editStacks.get(t);
      if (n.isPushElementBlocked) return;
      n.dispose(), this._editStacks.delete(t);
    }
    $tn && this._print("removeElements");
  }
  setElementsValidFlag(e, t, n) {
    const i = this.getUriComparisonKey(e);
    this._editStacks.has(i) && this._editStacks.get(i).setElementsValidFlag(t, n), $tn && this._print("setElementsValidFlag");
  }
  hasElements(e) {
    const t = this.getUriComparisonKey(e);
    if (this._editStacks.has(t)) {
      const n = this._editStacks.get(t);
      return n.hasPastElements() || n.hasFutureElements();
    }
    return !1;
  }
  createSnapshot(e) {
    const t = this.getUriComparisonKey(e);
    return this._editStacks.has(t) ? this._editStacks.get(t).createSnapshot(e) : new tcs(e, []);
  }
  restoreSnapshot(e) {
    const t = this.getUriComparisonKey(e.resource);
    if (this._editStacks.has(t)) {
      const n = this._editStacks.get(t);
      n.restoreSnapshot(e), !n.hasPastElements() && !n.hasFutureElements() && (n.dispose(), this._editStacks.delete(t));
    }
    $tn && this._print("restoreSnapshot");
  }
  getElements(e) {
    const t = this.getUriComparisonKey(e);
    return this._editStacks.has(t) ? this._editStacks.get(t).getElements() : {
      past: [],
      future: []
    };
  }
  _findClosestUndoElementWithSource(e) {
    if (!e) return [null, null];
    let t = null,
      n = null;
    for (const [i, r] of this._editStacks) {
      const s = r.getClosestPastElement();
      s && s.sourceId === e && (!t || s.sourceOrder > t.sourceOrder) && (t = s, n = i);
    }
    return [t, n];
  }
  canUndo(e) {
    if (e instanceof Sft) {
      const [, n] = this._findClosestUndoElementWithSource(e.id);
      return !!n;
    }
    const t = this.getUriComparisonKey(e);
    return this._editStacks.has(t) ? this._editStacks.get(t).hasPastElements() : !1;
  }
  _onError(e, t) {
    Vr(e);
    for (const n of t.strResources) this.removeElements(n);
    this._notificationService.error(e);
  }
  _acquireLocks(e) {
    for (const t of e.editStacks) if (t.locked) throw new Error("Cannot acquire edit stack lock");
    for (const t of e.editStacks) t.locked = !0;
    return () => {
      for (const t of e.editStacks) t.locked = !1;
    };
  }
  _safeInvokeWithLocks(e, t, n, i, r) {
    const s = this._acquireLocks(n);
    let o;
    try {
      o = t();
    } catch (a) {
      return s(), i.dispose(), this._onError(a, e);
    }
    return o ? o.then(() => (s(), i.dispose(), r()), a => (s(), i.dispose(), this._onError(a, e))) : (s(), i.dispose(), r());
  }
  async _invokeWorkspacePrepare(e) {
    if (typeof e.actual.prepareUndoRedo > "u") return Ee.None;
    const t = e.actual.prepareUndoRedo();
    return typeof t > "u" ? Ee.None : t;
  }
  _invokeResourcePrepare(e, t) {
    if (e.actual.type !== 1 || typeof e.actual.prepareUndoRedo > "u") return t(Ee.None);
    const n = e.actual.prepareUndoRedo();
    return n ? o$(n) ? t(n) : n.then(i => t(i)) : t(Ee.None);
  }
  _getAffectedEditStacks(e) {
    const t = [];
    for (const n of e.strResources) t.push(this._editStacks.get(n) || Ifm);
    return new Xpa(t);
  }
  _tryToSplitAndUndo(e, t, n, i) {
    if (t.canSplit()) return this._splitPastWorkspaceElement(t, n), this._notificationService.warn(i), new g0r(this._undo(e, 0, !0));
    for (const r of t.strResources) this.removeElements(r);
    return this._notificationService.warn(i), new g0r();
  }
  _checkWorkspaceUndo(e, t, n, i) {
    if (t.removedResources) return this._tryToSplitAndUndo(e, t, t.removedResources, k(2592, null, t.label, t.removedResources.createMessage()));
    if (i && t.invalidatedResources) return this._tryToSplitAndUndo(e, t, t.invalidatedResources, k(2593, null, t.label, t.invalidatedResources.createMessage()));
    const r = [];
    for (const o of n.editStacks) o.getClosestPastElement() !== t && r.push(o.resourceLabel);
    if (r.length > 0) return this._tryToSplitAndUndo(e, t, null, k(2594, null, t.label, r.join(", ")));
    const s = [];
    for (const o of n.editStacks) o.locked && s.push(o.resourceLabel);
    return s.length > 0 ? this._tryToSplitAndUndo(e, t, null, k(2595, null, t.label, s.join(", "))) : n.isValid() ? null : this._tryToSplitAndUndo(e, t, null, k(2596, null, t.label));
  }
  _workspaceUndo(e, t, n) {
    const i = this._getAffectedEditStacks(t),
      r = this._checkWorkspaceUndo(e, t, i, !1);
    return r ? r.returnValue : this._confirmAndExecuteWorkspaceUndo(e, t, i, n);
  }
  _isPartOfUndoGroup(e) {
    if (!e.groupId) return !1;
    for (const [, t] of this._editStacks) {
      const n = t.getClosestPastElement();
      if (n) {
        if (n === e) {
          const i = t.getSecondClosestPastElement();
          if (i && i.groupId === e.groupId) return !0;
        }
        if (n.groupId === e.groupId) return !0;
      }
    }
    return !1;
  }
  async _confirmAndExecuteWorkspaceUndo(e, t, n, i) {
    if (t.canSplit() && !this._isPartOfUndoGroup(t)) {
      let o;
      (l => {
        l[l.All = 0] = "All", l[l.This = 1] = "This", l[l.Cancel = 2] = "Cancel";
      })(o || (o = {}));
      const {
        result: a
      } = await this._dialogService.prompt({
        type: Ws.Info,
        message: k(2597, null, t.label),
        buttons: [{
          label: k(2598, null, n.editStacks.length),
          run: () => 0
        }, {
          label: k(2599, null),
          run: () => 1
        }],
        cancelButton: {
          run: () => 2
        }
      });
      if (a === 2) return;
      if (a === 1) return this._splitPastWorkspaceElement(t, null), this._undo(e, 0, !0);
      const c = this._checkWorkspaceUndo(e, t, n, !1);
      if (c) return c.returnValue;
      i = !0;
    }
    let r;
    try {
      r = await this._invokeWorkspacePrepare(t);
    } catch (o) {
      return this._onError(o, t);
    }
    const s = this._checkWorkspaceUndo(e, t, n, !0);
    if (s) return r.dispose(), s.returnValue;
    for (const o of n.editStacks) o.moveBackward(t);
    return this._safeInvokeWithLocks(t, () => t.actual.undo(), n, r, () => this._continueUndoInGroup(t.groupId, i));
  }
  _resourceUndo(e, t, n) {
    if (!t.isValid) {
      e.flushAllElements();
      return;
    }
    if (e.locked) {
      const i = k(2600, null, t.label);
      this._notificationService.warn(i);
      return;
    }
    return this._invokeResourcePrepare(t, i => (e.moveBackward(t), this._safeInvokeWithLocks(t, () => t.actual.undo(), new Xpa([e]), i, () => this._continueUndoInGroup(t.groupId, n))));
  }
  _findClosestUndoElementInGroup(e) {
    if (!e) return [null, null];
    let t = null,
      n = null;
    for (const [i, r] of this._editStacks) {
      const s = r.getClosestPastElement();
      s && s.groupId === e && (!t || s.groupOrder > t.groupOrder) && (t = s, n = i);
    }
    return [t, n];
  }
  _continueUndoInGroup(e, t) {
    if (!e) return;
    const [, n] = this._findClosestUndoElementInGroup(e);
    if (n) return this._undo(n, 0, t);
  }
  undo(e) {
    if (e instanceof Sft) {
      const [, t] = this._findClosestUndoElementWithSource(e.id);
      return t ? this._undo(t, e.id, !1) : void 0;
    }
    return typeof e == "string" ? this._undo(e, 0, !1) : this._undo(this.getUriComparisonKey(e), 0, !1);
  }
  _undo(e, t = 0, n) {
    if (!this._editStacks.has(e)) return;
    const i = this._editStacks.get(e),
      r = i.getClosestPastElement();
    if (!r) return;
    if (r.groupId) {
      const [o, a] = this._findClosestUndoElementInGroup(r.groupId);
      if (r !== o && a) return this._undo(a, t, n);
    }
    if ((r.sourceId !== t || r.confirmBeforeUndo) && !n) return this._confirmAndContinueUndo(e, t, r);
    try {
      return r.type === 1 ? this._workspaceUndo(e, r, n) : this._resourceUndo(i, r, n);
    } finally {
      $tn && this._print("undo");
    }
  }
  async _confirmAndContinueUndo(e, t, n) {
    if ((await this._dialogService.confirm({
      message: k(2601, null, n.label),
      primaryButton: k(2602, null),
      cancelButton: k(2603, null)
    })).confirmed) return this._undo(e, t, !0);
  }
  _findClosestRedoElementWithSource(e) {
    if (!e) return [null, null];
    let t = null,
      n = null;
    for (const [i, r] of this._editStacks) {
      const s = r.getClosestFutureElement();
      s && s.sourceId === e && (!t || s.sourceOrder < t.sourceOrder) && (t = s, n = i);
    }
    return [t, n];
  }
  canRedo(e) {
    if (e instanceof Sft) {
      const [, n] = this._findClosestRedoElementWithSource(e.id);
      return !!n;
    }
    const t = this.getUriComparisonKey(e);
    return this._editStacks.has(t) ? this._editStacks.get(t).hasFutureElements() : !1;
  }
  _tryToSplitAndRedo(e, t, n, i) {
    if (t.canSplit()) return this._splitFutureWorkspaceElement(t, n), this._notificationService.warn(i), new g0r(this._redo(e));
    for (const r of t.strResources) this.removeElements(r);
    return this._notificationService.warn(i), new g0r();
  }
  _checkWorkspaceRedo(e, t, n, i) {
    if (t.removedResources) return this._tryToSplitAndRedo(e, t, t.removedResources, k(2604, null, t.label, t.removedResources.createMessage()));
    if (i && t.invalidatedResources) return this._tryToSplitAndRedo(e, t, t.invalidatedResources, k(2605, null, t.label, t.invalidatedResources.createMessage()));
    const r = [];
    for (const o of n.editStacks) o.getClosestFutureElement() !== t && r.push(o.resourceLabel);
    if (r.length > 0) return this._tryToSplitAndRedo(e, t, null, k(2606, null, t.label, r.join(", ")));
    const s = [];
    for (const o of n.editStacks) o.locked && s.push(o.resourceLabel);
    return s.length > 0 ? this._tryToSplitAndRedo(e, t, null, k(2607, null, t.label, s.join(", "))) : n.isValid() ? null : this._tryToSplitAndRedo(e, t, null, k(2608, null, t.label));
  }
  _workspaceRedo(e, t) {
    const n = this._getAffectedEditStacks(t),
      i = this._checkWorkspaceRedo(e, t, n, !1);
    return i ? i.returnValue : this._executeWorkspaceRedo(e, t, n);
  }
  async _executeWorkspaceRedo(e, t, n) {
    let i;
    try {
      i = await this._invokeWorkspacePrepare(t);
    } catch (s) {
      return this._onError(s, t);
    }
    const r = this._checkWorkspaceRedo(e, t, n, !0);
    if (r) return i.dispose(), r.returnValue;
    for (const s of n.editStacks) s.moveForward(t);
    return this._safeInvokeWithLocks(t, () => t.actual.redo(), n, i, () => this._continueRedoInGroup(t.groupId));
  }
  _resourceRedo(e, t) {
    if (!t.isValid) {
      e.flushAllElements();
      return;
    }
    if (e.locked) {
      const n = k(2609, null, t.label);
      this._notificationService.warn(n);
      return;
    }
    return this._invokeResourcePrepare(t, n => (e.moveForward(t), this._safeInvokeWithLocks(t, () => t.actual.redo(), new Xpa([e]), n, () => this._continueRedoInGroup(t.groupId))));
  }
  _findClosestRedoElementInGroup(e) {
    if (!e) return [null, null];
    let t = null,
      n = null;
    for (const [i, r] of this._editStacks) {
      const s = r.getClosestFutureElement();
      s && s.groupId === e && (!t || s.groupOrder < t.groupOrder) && (t = s, n = i);
    }
    return [t, n];
  }
  _continueRedoInGroup(e) {
    if (!e) return;
    const [, t] = this._findClosestRedoElementInGroup(e);
    if (t) return this._redo(t);
  }
  redo(e) {
    if (e instanceof Sft) {
      const [, t] = this._findClosestRedoElementWithSource(e.id);
      return t ? this._redo(t) : void 0;
    }
    return typeof e == "string" ? this._redo(e) : this._redo(this.getUriComparisonKey(e));
  }
  _redo(e) {
    if (!this._editStacks.has(e)) return;
    const t = this._editStacks.get(e),
      n = t.getClosestFutureElement();
    if (n) {
      if (n.groupId) {
        const [i, r] = this._findClosestRedoElementInGroup(n.groupId);
        if (n !== i && r) return this._redo(r);
      }
      try {
        return n.type === 1 ? this._workspaceRedo(e, n) : this._resourceRedo(t, n);
      } finally {
        $tn && this._print("redo");
      }
    }
  }
  rebaseStack(e, t, n, i, r, s, o, a) {
    const c = this.getUriComparisonKey(e);
    if (!this._editStacks.has(c)) return;
    this._editStacks.get(c).rebase(t, n, i, r, s, o, a);
  }
};
Zpa = re([C(0, Mc), C(1, pi), C(2, Wn)], Zpa);
var g0r = class {
  constructor(e) {
    this.returnValue = e;
  }
};
un(qP, Zpa, 1), I(), Mn();
var POS = class {
  constructor() {
    this._providers = new Map();
  }
  registerCanonicalUriProvider(e) {
    return this._providers.set(e.scheme, e), {
      dispose: () => this._providers.delete(e.scheme)
    };
  }
  async provideCanonicalUri(e, t, n) {
    const i = this._providers.get(e.scheme);
    if (i) return i.provideCanonicalUri(e, t, n);
  }
};
un(i9p, POS, 1), ZTt(), I(), Ct(), OEe(), gee(), we(), gn(), l2(), cw(), eF(), us(), Ar(), Ls(), ut(), ii(), Lr(), Mn(), t_(), ul(), br(), oc(), hh();
var xfm = class rcn {
  constructor(t, n, i) {
    this.themeService = t, this._refCounter = 0, this.data = n;
    const r = vC(i).toString(36);
    this.itemColorClassName = `${rcn._classNamesPrefix}-itemColor-${r}`, this.itemBadgeClassName = `${rcn._classNamesPrefix}-itemBadge-${r}`, this.bubbleBadgeClassName = `${rcn._classNamesPrefix}-bubbleBadge-${r}`, this.iconBadgeClassName = `${rcn._classNamesPrefix}-iconBadge-${r}`;
  }
  static keyOf(t) {
    if (Array.isArray(t)) return t.map(rcn.keyOf).join(",");
    {
      const {
        color: n,
        letter: i
      } = t;
      return Ft.isThemeIcon(i) ? `${n}+${i.id}` : `${n}/${i}`;
    }
  }
  acquire() {
    this._refCounter += 1;
  }
  release() {
    return --this._refCounter === 0;
  }
  appendCSSRules(t) {
    Array.isArray(this.data) ? this._appendForMany(this.data, t) : this._appendForOne(this.data, t);
  }
  _appendForOne(t, n) {
    const {
      color: i,
      letter: r
    } = t;
    FW(`.${this.itemColorClassName}`, `color: ${nRt(i)};`, n), Ft.isThemeIcon(r) ? this._createIconCSSRule(r, i, n) : r && FW(`.${this.itemBadgeClassName}::after`, `content: "${r}"; color: ${nRt(i)};`, n);
  }
  _appendForMany(t, n) {
    const {
      color: i
    } = t.find(o => !!o.color) ?? t[0];
    FW(`.${this.itemColorClassName}`, `color: ${nRt(i)};`, n);
    const r = [];
    let s;
    for (const o of t) if (Ft.isThemeIcon(o.letter)) {
      s = o.letter;
      break;
    } else o.letter && r.push(o.letter);
    s ? this._createIconCSSRule(s, i, n) : (r.length && FW(`.${this.itemBadgeClassName}::after`, `content: "${r.join(", ")}"; color: ${nRt(i)};`, n), FW(`.${this.bubbleBadgeClassName}::after`, `content: "\uEA71"; color: ${nRt(i)}; font-family: codicon; font-size: 14px; margin-right: 14px; opacity: 0.4;`, n));
  }
  _createIconCSSRule(t, n, i) {
    const r = Ft.getModifier(t);
    r && (t = Ft.modify(t, void 0));
    const s = u0e().getIcon(t.id);
    if (!s) return;
    const o = this.themeService.getProductIconTheme().getIcon(s);
    o && FW(`.${this.iconBadgeClassName}::after`, `content: '${o.fontCharacter}';
			color: ${t.color ? nRt(t.color.id) : nRt(n)};
			font-family: ${y$(o.font?.id ?? "codicon")};
			font-size: 16px;
			margin-right: 14px;
			font-weight: normal;
			${r === "spin" ? "animation: codicon-spin 1.5s steps(30) infinite; font-style: normal !important;" : ""};
			`, i);
  }
  removeCSSRules(t) {
    b9e(this.itemColorClassName, t), b9e(this.itemBadgeClassName, t), b9e(this.bubbleBadgeClassName, t), b9e(this.iconBadgeClassName, t);
  }
};
xfm._classNamesPrefix = "monaco-decoration";
var Afm = xfm,
  LOS = class {
    constructor(e) {
      this._themeService = e, this._dispoables = new We(), this._styleElement = pS(void 0, void 0, this._dispoables), this._decorationRules = new Map();
    }
    dispose() {
      this._dispoables.dispose();
    }
    asDecoration(e, t) {
      e.sort((p, g) => (g.weight || 0) - (p.weight || 0));
      const n = Afm.keyOf(e);
      let i = this._decorationRules.get(n);
      i || (i = new Afm(this._themeService, e, n), this._decorationRules.set(n, i), i.appendCSSRules(this._styleElement)), i.acquire();
      const r = i.itemColorClassName;
      let s = i.itemBadgeClassName;
      const o = i.iconBadgeClassName;
      let a = eg(e.filter(p => !S5(p.tooltip)).map(p => p.tooltip)).join(" \u2022 ");
      const c = e.some(p => p.strikethrough);
      t && (s = i.bubbleBadgeClassName, a = k(12361, null));
      const l = e[0],
        u = l && typeof l.letter == "string" ? l.letter : void 0,
        h = e.find(p => !!p.color)?.color;
      return {
        labelClassName: r,
        badgeClassName: s,
        iconClassName: o,
        strikethrough: c,
        tooltip: a,
        letter: u,
        color: h,
        dispose: () => {
          i?.release() && (this._decorationRules.delete(n), i.removeCSSRules(this._styleElement), i = void 0);
        }
      };
    }
  },
  NOS = class {
    constructor(e) {
      this._data = I6.forUris(t => !0), this._data.fill(!0, fV(e));
    }
    affectsResource(e) {
      return this._data.hasElementOrSubtree(e);
    }
  },
  f0r = class {
    constructor(e, t) {
      this.source = e, this.thenable = t;
    }
  };
function nRt(e) {
  return e ? Ps(e) : "inherit";
}
var Qpa = class {
  constructor(e, t) {
    this._store = new We(), this._onDidChangeDecorationsDelayed = this._store.add(new cts({
      merge: n => n.flat()
    })), this._onDidChangeDecorations = this._store.add(new be()), this.onDidChangeDecorations = this._onDidChangeDecorations.event, this._provider = new hA(), this._decorationStyles = this._store.add(new LOS(t)), this._data = I6.forUris(n => e.extUri.ignorePathCasing(n)), this._store.add(this._onDidChangeDecorationsDelayed.event(n => {
      this._onDidChangeDecorations.fire(new NOS(n));
    }));
  }
  dispose() {
    this._store.dispose(), this._data.clear();
  }
  registerDecorationsProvider(e) {
    const t = this._provider.unshift(e);
    this._onDidChangeDecorations.fire({
      affectsResource() {
        return !0;
      }
    });
    const n = () => {
        const r = [];
        for (const [s, o] of this._data) o.delete(e) && r.push(s);
        r.length > 0 && this._onDidChangeDecorationsDelayed.fire(r);
      },
      i = e.onDidChange(r => {
        if (!r) n();else for (const s of r) {
          const o = this._ensureEntry(s);
          this._fetchData(o, s, e);
        }
      });
    return en(() => {
      t(), i.dispose(), n();
    });
  }
  _ensureEntry(e) {
    let t = this._data.get(e);
    return t || (t = new Map(), this._data.set(e, t)), t;
  }
  getDecoration(e, t) {
    const n = [];
    let i = !1;
    const r = this._ensureEntry(e);
    for (const s of this._provider) {
      let o = r.get(s);
      o === void 0 && (o = this._fetchData(r, e, s)), o && !(o instanceof f0r) && n.push(o);
    }
    if (t) {
      const s = this._data.findSuperstr(e);
      if (s) for (const o of s) for (const a of o[1].values()) a && !(a instanceof f0r) && a.bubble && (n.push(a), i = !0);
    }
    return n.length === 0 ? void 0 : this._decorationStyles.asDecoration(n, i);
  }
  _fetchData(e, t, n) {
    const i = e.get(n);
    i instanceof f0r && (i.source.cancel(), e.delete(n));
    const r = new So(),
      s = n.provideDecorations(t, r.token);
    if (e_n(s)) {
      const o = new f0r(r, Promise.resolve(s).then(a => {
        e.get(n) === o && this._keepItem(e, n, t, a);
      }).catch(a => {
        !Ia(a) && e.get(n) === o && e.delete(n);
      }).finally(() => {
        r.dispose();
      }));
      return e.set(n, o), null;
    } else return r.dispose(), this._keepItem(e, n, t, s);
  }
  _keepItem(e, t, n, i) {
    const r = i || null,
      s = e.get(t);
    return e.set(t, r), (r || s) && this._onDidChangeDecorationsDelayed.fire(n), r;
  }
};
Qpa = re([C(0, xa), C(1, Gr)], Qpa), un(_ae, Qpa, 1), I(), Zp(), we(), jc(), I(), gn(), Ct(), we();
var OOS = class extends Ee {
  constructor() {
    super(...arguments), this.dialogs = [], this._onWillShowDialog = this._register(new be()), this.onWillShowDialog = this._onWillShowDialog.event, this._onDidShowDialog = this._register(new be()), this.onDidShowDialog = this._onDidShowDialog.event;
  }
  show(e) {
    const t = new $p(),
      n = {
        args: e,
        close: i => {
          this.dialogs.splice(0, 1), i instanceof Error ? t.error(i) : t.complete(i), this._onDidShowDialog.fire();
        }
      };
    return this.dialogs.push(n), this._onWillShowDialog.fire(), {
      item: n,
      result: t.p
    };
  }
};
Mn(), jr(), Xn();
var Jpa = class extends Ee {
  constructor(e, t) {
    super(), this.environmentService = e, this.logService = t, this.model = this._register(new OOS()), this.onWillShowDialog = this.model.onWillShowDialog, this.onDidShowDialog = this.model.onDidShowDialog;
  }
  skipDialogs() {
    return this.environmentService.isExtensionDevelopment && this.environmentService.extensionTestsLocationURI ? !0 : !!this.environmentService.enableSmokeTestDriver;
  }
  async confirm(e) {
    return this.skipDialogs() ? (this.logService.trace("DialogService: refused to show confirmation dialog in tests."), {
      confirmed: !0
    }) : await this.model.show({
      confirmArgs: {
        confirmation: e
      }
    }).result;
  }
  async prompt(e) {
    if (this.skipDialogs()) throw new Error(`DialogService: refused to show dialog in tests. Contents: ${e.message}`);
    const n = await this.model.show({
      promptArgs: {
        prompt: e
      }
    }).result;
    return {
      result: await n.result,
      checkboxChecked: n.checkboxChecked
    };
  }
  async input(e) {
    if (this.skipDialogs()) throw new Error("DialogService: refused to show input dialog in tests.");
    return await this.model.show({
      inputArgs: {
        input: e
      }
    }).result;
  }
  async info(e, t) {
    await this.prompt({
      type: Ws.Info,
      message: e,
      detail: t
    });
  }
  async warn(e, t) {
    await this.prompt({
      type: Ws.Warning,
      message: e,
      detail: t
    });
  }
  async error(e, t) {
    await this.prompt({
      type: Ws.Error,
      message: e,
      detail: t
    });
  }
  async customError(e, t) {
    await this.prompt({
      type: Ws.Error,
      message: e,
      detail: t,
      custom: !0
    });
  }
  async about() {
    if (this.skipDialogs()) throw new Error("DialogService: refused to show about dialog in tests.");
    await this.model.show({}).result;
  }
};
Jpa = re([C(0, nr), C(1, Gn)], Jpa), un(Mc, Jpa, 1), I(), ut(), we(), bp(), M1(), gn(), tr(), zo(), Ct(), Mn(), DI(), I(), ut(), Jt(), jg(), tg(), $U(), sG(), zo(), Si(), Ar(), aT(), we(), qn(), Xtl();