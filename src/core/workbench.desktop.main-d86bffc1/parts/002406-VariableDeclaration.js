var v3p = class {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y) {
    this._modelService = t, this._textFileService = n, this._editorService = i, this._editorGroupService = a, this._clipboardService = p, this._metricsService = b, this._experimentService = y, this._toDispose = new We(), this._textEditors = this._toDispose.add(new fo()), this._metricsHostTags = {
      role: $rh(e.extensionHostRole),
      kind: F0(e.extensionHostKind)
    }, this._proxy = this._wrapProxy(e.getProxy(og.ExtHostDocumentsAndEditors));
    const w = E => Rvr(E) ? (this._metricsService.increment({
      stat: "documentsAndEditors.sync_size_cap_revoked",
      tags: {
        ...this._metricsHostTags,
        scheme: E.uri.scheme
      }
    }), this._stateComputer.refreshState(), !0) : !1;
    this._mainThreadDocuments = this._toDispose.add(new iZo(e, w, this._modelService, this._textFileService, s, o, l, h, u, g)), e.set(zp.MainThreadDocuments, this._mainThreadDocuments), this._mainThreadEditors = this._toDispose.add(new fWn(this, e, r, this._editorService, this._editorGroupService, f, v, h)), e.set(zp.MainThreadTextEditors, this._mainThreadEditors), this._stateComputer = this._toDispose.add(new _Zo(E => this._onDelta(E), t, r, this._editorService, c));
  }
  dispose() {
    this._toDispose.dispose();
  }
  _wrapProxy(e) {
    return new Proxy(e, {
      get: (t, n) => {
        const i = t[n];
        return typeof i != "function" ? i : (...r) => {
          const s = performance.now(),
            o = i.apply(t, r),
            a = String(n),
            c = () => {
              this._metricsService.increment({
                stat: "documentsAndEditors.count",
                tags: {
                  method: a
                }
              }), this._metricsService.distribution({
                stat: "documentsAndEditors.duration",
                value: performance.now() - s,
                tags: {
                  method: a
                }
              });
            };
          return o instanceof Promise ? o.finally(c) : (c(), o);
        };
      }
    });
  }
  _onDelta(e) {
    const t = [],
      n = [],
      i = e.removedDocuments.map(o => o.uri);
    for (const o of e.addedEditors) {
      const a = new O5b(o.id, o.editor.getModel(), o.editor, {
        onGainedFocus() {},
        onLostFocus() {}
      }, this._mainThreadDocuments, this._modelService, this._clipboardService);
      this._textEditors.set(o.id, a), n.push(a);
    }
    for (const {
      id: o
    } of e.removedEditors) this._textEditors.get(o) && (this._textEditors.deleteAndDispose(o), t.push(o));
    const r = Object.create(null);
    let s = !0;
    if (e.newActiveEditor !== void 0 && (s = !1, r.newActiveEditor = e.newActiveEditor), i.length > 0 && (s = !1, r.removedDocuments = i), t.length > 0 && (s = !1, r.removedEditors = t), e.addedDocuments.length > 0) {
      s = !1;
      for (const o of e.addedDocuments) o.syncedWithLSP = !0;
      r.addedDocuments = e.addedDocuments.map(o => this._toModelAddData(o));
    }
    e.addedEditors.length > 0 && (s = !1, r.addedEditors = n.map(o => this._toTextEditorAddData(o))), s || (this._recordDeltaMetrics(r), this._proxy.$acceptDocumentsAndEditorsDelta(new xne(r)), i.forEach(this._mainThreadDocuments.handleModelRemoved, this._mainThreadDocuments), e.addedDocuments.forEach(this._mainThreadDocuments.handleModelAdded, this._mainThreadDocuments), t.forEach(this._mainThreadEditors.handleTextEditorRemoved, this._mainThreadEditors), n.forEach(this._mainThreadEditors.handleTextEditorAdded, this._mainThreadEditors));
  }
  _recordDeltaMetrics(e) {
    const t = this._metricsHostTags;
    if (e.addedDocuments?.length) {
      this._metricsService.distribution({
        stat: "documentsAndEditors.delta.documents_added",
        value: e.addedDocuments.length,
        tags: t
      });
      const n = e.addedDocuments.reduce((i, r) => i + (r.lines?.length ?? 0), 0);
      this._metricsService.distribution({
        stat: "documentsAndEditors.delta.total_lines_added",
        value: n,
        tags: t
      });
    }
    e.removedDocuments?.length && this._metricsService.distribution({
      stat: "documentsAndEditors.delta.documents_removed",
      value: e.removedDocuments.length,
      tags: t
    }), e.addedEditors?.length && this._metricsService.distribution({
      stat: "documentsAndEditors.delta.editors_added",
      value: e.addedEditors.length,
      tags: t
    }), e.removedEditors?.length && this._metricsService.distribution({
      stat: "documentsAndEditors.delta.editors_removed",
      value: e.removedEditors.length,
      tags: t
    });
  }
  _toModelAddData(e) {
    const t = this._experimentService.checkFeatureGate(G5b, {
      disableExposureLog: !0
    });
    return {
      uri: e.uri,
      versionId: e.getVersionId(),
      ...V5b(e, t),
      EOL: e.getEOL(),
      languageId: e.getLanguageId(),
      isDirty: this._textFileService.isDirty(e.uri),
      encoding: this._textFileService.getEncoding(e.uri)
    };
  }
  _toTextEditorAddData(e) {
    const t = e.getProperties();
    return {
      id: e.getId(),
      documentUri: e.getModel().uri,
      options: t.options,
      selections: t.selections,
      visibleRanges: t.visibleRanges,
      editorPosition: this._findEditorPosition(e)
    };
  }
  _findEditorPosition(e) {
    for (const t of this._editorService.visibleEditorPanes) if (e.matches(t)) return tHe(this._editorGroupService, t.group);
  }
  findTextEditorIdFor(e) {
    for (const [t, n] of this._textEditors) if (n.matches(e)) return t;
  }
  getIdOfCodeEditor(e) {
    for (const [t, n] of this._textEditors) if (n.getCodeEditor() === e) return t;
  }
  getEditor(e) {
    return this._textEditors.get(e);
  }
};
v3p = re([ZQt, C(1, yc), C(2, tm), C(3, hn), C(4, ic), C(5, Mi), C(6, wc), C(7, ys), C(8, UC), C(9, nr), C(10, RH), C(11, xa), C(12, Fu), C(13, ql), C(14, qt), C(15, txt), C(16, yp), C(17, zr)], v3p), I(), Ct(), we(), Ui(), Qt(), Sn(), Xn(), Nc(), Rz(), I(), Ct(), Nc(), Bx(), j8(), nt(), Sn(), we(), pr(), br();
var bZo = {
  LEFT: "left",
  RIGHT: "right",
  FIRST: "first",
  LAST: "last"
};
function Mvr(e) {
  const t = e;
  return !!(t && typeof t == "object" && Array.isArray(t.editors) && Array.isArray(t.mru));
}
function yZo(e) {
  const t = e;
  return t.kind === 5 && t.editorIndex !== void 0;
}
function z5b(e) {
  const t = e;
  return t.kind === 7 && t.editorIndex !== void 0 && t.oldEditorIndex !== void 0;
}
function K5b(e) {
  const t = e;
  return t.kind === 6 && t.editorIndex !== void 0 && t.context !== void 0 && t.sticky !== void 0;
}
var sOe = class extends Ee {
  constructor(e, t, n) {
    super(), this.instantiationService = t, this.configurationService = n, this._onDidModelChange = this._register(new be({
      leakWarningThreshold: 500
    })), this.onDidModelChange = this._onDidModelChange.event, this.editors = [], this.mru = [], this.editorListeners = this._register(new We()), this.locked = !1, this._hasHadEditors = !1, this.selection = [], this.preview = null, this.sticky = -1, this.transient = new Set(), Mvr(e) ? this._id = this.deserialize(e) : this._id = sOe.IDS++, this.onConfigurationUpdated(), this.registerListeners();
  }
  get id() {
    return this._id;
  }
  get hasHadEditors() {
    return this._hasHadEditors;
  }
  get active() {
    return this.selection[0] ?? null;
  }
  registerListeners() {
    this._register(this.configurationService.onDidChangeConfiguration(e => this.onConfigurationUpdated(e)));
  }
  onConfigurationUpdated(e) {
    e && !e.affectsConfiguration("workbench.editor.openPositioning") && !e.affectsConfiguration("workbench.editor.focusRecentEditorAfterClose") || (this.editorOpenPositioning = this.configurationService.getValue("workbench.editor.openPositioning"), this.focusRecentEditorAfterClose = this.configurationService.getValue("workbench.editor.focusRecentEditorAfterClose"));
  }
  get count() {
    return this.editors.length;
  }
  get stickyCount() {
    return this.sticky + 1;
  }
  getEditors(e, t) {
    const n = e === 0 ? this.mru.slice(0) : this.editors.slice(0);
    return t?.excludeSticky ? e === 0 ? n.filter(i => !this.isSticky(i)) : n.slice(this.sticky + 1) : n;
  }
  getEditorByIndex(e) {
    return this.editors[e];
  }
  get activeEditor() {
    return this.active;
  }
  isActive(e) {
    return this.matches(this.active, e);
  }
  get previewEditor() {
    return this.preview;
  }
  openEditor(e, t) {
    this._hasHadEditors = !0;
    const n = t?.sticky || typeof t?.index == "number" && this.isSticky(t.index),
      i = t?.pinned || t?.sticky,
      r = !!t?.transient,
      s = t?.active || !this.activeEditor || !i && this.preview === this.activeEditor,
      o = this.findEditor(e, t);
    if (o) {
      const [a, c] = o;
      return this.doSetTransient(a, c, r === !1 ? !1 : this.isTransient(a)), i && this.doPin(a, c), this.setSelection(s ? a : this.activeEditor, t?.inactiveSelection ?? []), t && typeof t.index == "number" && this.moveEditor(a, t.index), n && this.doStick(a, this.indexOf(a)), {
        editor: a,
        isNew: !1
      };
    } else {
      const a = e,
        c = this.indexOf(this.active);
      let l;
      if (t && typeof t.index == "number" ? l = t.index : this.editorOpenPositioning === bZo.FIRST ? (l = 0, !n && this.isSticky(l) && (l = this.sticky + 1)) : this.editorOpenPositioning === bZo.LAST ? l = this.editors.length : (this.editorOpenPositioning === bZo.LEFT ? c === 0 || !this.editors.length ? l = 0 : l = c : l = c + 1, !n && this.isSticky(l) && (l = this.sticky + 1)), n && (this.sticky++, this.isSticky(l) || (l = this.sticky)), (i || !this.preview) && this.splice(l, !1, a), r && this.doSetTransient(a, l, !0), !i) {
        if (this.preview) {
          const h = this.indexOf(this.preview);
          l > h && l--, this.replaceEditor(this.preview, a, l, !s);
        }
        this.preview = a;
      }
      this.registerEditorListeners(a);
      const u = {
        kind: 5,
        editor: a,
        editorIndex: l
      };
      return this._onDidModelChange.fire(u), this.setSelection(s ? a : this.activeEditor, t?.inactiveSelection ?? []), {
        editor: a,
        isNew: !0
      };
    }
  }
  registerEditorListeners(e) {
    const t = new We();
    this.editorListeners.add(t), t.add(It.once(e.onWillDispose)(() => {
      const n = this.editors.indexOf(e);
      if (n >= 0) {
        const i = {
          kind: 15,
          editor: e,
          editorIndex: n
        };
        this._onDidModelChange.fire(i);
      }
    })), t.add(e.onDidChangeDirty(() => {
      const n = {
        kind: 14,
        editor: e,
        editorIndex: this.editors.indexOf(e)
      };
      this._onDidModelChange.fire(n);
    })), t.add(e.onDidChangeLabel(() => {
      const n = {
        kind: 9,
        editor: e,
        editorIndex: this.editors.indexOf(e)
      };
      this._onDidModelChange.fire(n);
    })), t.add(e.onDidChangeCapabilities(() => {
      const n = {
        kind: 10,
        editor: e,
        editorIndex: this.editors.indexOf(e)
      };
      this._onDidModelChange.fire(n);
    })), t.add(this.onDidModelChange(n => {
      n.kind === 6 && n.editor?.matches(e) && this.editorListeners.delete(t);
    }));
  }
  replaceEditor(e, t, n, i = !0) {
    const r = this.doCloseEditor(e, qV.REPLACE, i);
    if (this.splice(n, !1, t), r) {
      const s = {
        kind: 6,
        ...r
      };
      this._onDidModelChange.fire(s);
    }
  }
  closeEditor(e, t = qV.UNKNOWN, n = !0) {
    const i = this.doCloseEditor(e, t, n);
    if (i) {
      const r = {
        kind: 6,
        ...i
      };
      return this._onDidModelChange.fire(r), i;
    }
  }
  doCloseEditor(e, t, n) {
    const i = this.indexOf(e);
    if (i === -1) return;
    const r = this.editors[i],
      s = this.isSticky(i),
      o = this.active === r;
    if (n && o) {
      if (this.mru.length > 1) {
        let a;
        this.focusRecentEditorAfterClose ? a = this.mru[1] : i === this.editors.length - 1 ? a = this.editors[i - 1] : a = this.editors[i + 1];
        const c = this.selection.filter(l => l !== r && l !== a);
        this.doSetSelection(a, this.editors.indexOf(a), c);
      } else this.doSetSelection(null, void 0, []);
    } else if (!o && this.doIsSelected(r)) {
      const a = this.selection.filter(c => c !== r && c !== this.activeEditor);
      this.doSetSelection(this.activeEditor, this.indexOf(this.activeEditor), a);
    }
    return this.preview === r && (this.preview = null), this.transient.delete(r), this.splice(i, !0), {
      editor: r,
      sticky: s,
      editorIndex: i,
      context: t
    };
  }
  moveEditor(e, t) {
    t >= this.editors.length ? t = this.editors.length - 1 : t < 0 && (t = 0);
    const n = this.indexOf(e);
    if (n < 0 || t === n) return;
    const i = this.editors[n],
      r = this.sticky;
    this.isSticky(n) && t > this.sticky ? this.sticky-- : !this.isSticky(n) && t <= this.sticky && this.sticky++, this.editors.splice(n, 1), this.editors.splice(t, 0, i);
    const s = {
      kind: 7,
      editor: i,
      oldEditorIndex: n,
      editorIndex: t
    };
    if (this._onDidModelChange.fire(s), r !== this.sticky) {
      const o = {
        kind: 13,
        editor: i,
        editorIndex: t
      };
      this._onDidModelChange.fire(o);
    }
    return i;
  }
  setActive(e) {
    let t;
    return e ? t = this.setEditorActive(e) : this.setGroupActive(), t;
  }
  setGroupActive() {
    this._onDidModelChange.fire({
      kind: 0
    });
  }
  setEditorActive(e) {
    const t = this.findEditor(e);
    if (!t) return;
    const [n, i] = t;
    return this.doSetSelection(n, i, []), n;
  }
  get selectedEditors() {
    return this.editors.filter(e => this.doIsSelected(e));
  }
  isSelected(e) {
    let t;
    return typeof e == "number" ? t = this.editors[e] : t = this.findEditor(e)?.[0], !!t && this.doIsSelected(t);
  }
  doIsSelected(e) {
    return this.selection.includes(e);
  }
  setSelection(e, t) {
    const n = this.findEditor(e);
    if (!n) return;
    const [i, r] = n,
      s = new Set();
    for (const o of t) {
      const a = this.findEditor(o);
      if (!a) return;
      const [c] = a;
      c !== i && s.add(c);
    }
    this.doSetSelection(i, r, Array.from(s));
  }
  doSetSelection(e, t, n) {
    const i = this.activeEditor,
      r = this.selection;
    let s;
    e ? s = [e, ...n] : s = [], this.selection = s;
    const o = e && typeof t == "number" && i !== e;
    if (o) {
      const a = this.indexOf(e, this.mru);
      this.mru.splice(a, 1), this.mru.unshift(e);
      const c = {
        kind: 8,
        editor: e,
        editorIndex: t
      };
      this._onDidModelChange.fire(c);
    }
    if (o || r.length !== s.length || r.some(a => !s.includes(a))) {
      const a = {
        kind: 4
      };
      this._onDidModelChange.fire(a);
    }
  }
  setIndex(e) {
    this._onDidModelChange.fire({
      kind: 1
    });
  }
  setLabel(e) {
    this._onDidModelChange.fire({
      kind: 2
    });
  }
  pin(e) {
    const t = this.findEditor(e);
    if (!t) return;
    const [n, i] = t;
    return this.doPin(n, i), n;
  }
  doPin(e, t) {
    if (this.isPinned(e)) return;
    this.setTransient(e, !1), this.preview = null;
    const n = {
      kind: 11,
      editor: e,
      editorIndex: t
    };
    this._onDidModelChange.fire(n);
  }
  unpin(e) {
    const t = this.findEditor(e);
    if (!t) return;
    const [n, i] = t;
    return this.doUnpin(n, i), n;
  }
  doUnpin(e, t) {
    if (!this.isPinned(e)) return;
    const n = this.preview;
    this.preview = e;
    const i = {
      kind: 11,
      editor: e,
      editorIndex: t
    };
    this._onDidModelChange.fire(i), n && this.closeEditor(n, qV.UNPIN);
  }
  isPinned(e) {
    let t;
    return typeof e == "number" ? t = this.editors[e] : t = e, !this.matches(this.preview, t);
  }
  stick(e) {
    const t = this.findEditor(e);
    if (!t) return;
    const [n, i] = t;
    return this.doStick(n, i), n;
  }
  doStick(e, t) {
    if (this.isSticky(t)) return;
    this.pin(e);
    const n = this.sticky + 1;
    this.moveEditor(e, n), this.sticky++;
    const i = {
      kind: 13,
      editor: e,
      editorIndex: n
    };
    this._onDidModelChange.fire(i);
  }
  unstick(e) {
    const t = this.findEditor(e);
    if (!t) return;
    const [n, i] = t;
    return this.doUnstick(n, i), n;
  }
  doUnstick(e, t) {
    if (!this.isSticky(t)) return;
    const n = this.sticky;
    this.moveEditor(e, n), this.sticky--;
    const i = {
      kind: 13,
      editor: e,
      editorIndex: n
    };
    this._onDidModelChange.fire(i);
  }
  isSticky(e) {
    if (this.sticky < 0) return !1;
    let t;
    return typeof e == "number" ? t = e : t = this.indexOf(e), t < 0 ? !1 : t <= this.sticky;
  }
  setTransient(e, t) {
    if (!t && this.transient.size === 0) return;
    const n = this.findEditor(e);
    if (!n) return;
    const [i, r] = n;
    return this.doSetTransient(i, r, t), i;
  }
  doSetTransient(e, t, n) {
    if (n) {
      if (this.transient.has(e)) return;
      this.transient.add(e);
    } else {
      if (!this.transient.has(e)) return;
      this.transient.delete(e);
    }
    const i = {
      kind: 12,
      editor: e,
      editorIndex: t
    };
    this._onDidModelChange.fire(i);
  }
  isTransient(e) {
    if (this.transient.size === 0) return !1;
    let t;
    return typeof e == "number" ? t = this.editors[e] : t = this.findEditor(e)?.[0], !!t && this.transient.has(t);
  }
  splice(e, t, n) {
    const i = this.editors[e];
    if (t && this.isSticky(e) && this.sticky--, n ? this.editors.splice(e, t ? 1 : 0, n) : this.editors.splice(e, t ? 1 : 0), !t && n) this.mru.length === 0 ? this.mru.push(n) : this.mru.splice(1, 0, n);else {
      const r = this.indexOf(i, this.mru);
      t && !n ? this.mru.splice(r, 1) : t && n && this.mru.splice(r, 1, n);
    }
  }
  indexOf(e, t = this.editors, n) {
    let i = -1;
    if (!e) return i;
    for (let r = 0; r < t.length; r++) {
      const s = t[r];
      if (this.matches(s, e, n)) if (n?.supportSideBySide && s instanceof wk && !(e instanceof wk)) i = r;else {
        i = r;
        break;
      }
    }
    return i;
  }
  findEditor(e, t) {
    const n = this.indexOf(e, this.editors, t);
    if (n !== -1) return [this.editors[n], n];
  }
  isFirst(e, t = this.editors) {
    return this.matches(t[0], e);
  }
  isLast(e, t = this.editors) {
    return this.matches(t[t.length - 1], e);
  }
  contains(e, t) {
    return this.indexOf(e, this.editors, t) !== -1;
  }
  matches(e, t, n) {
    if (!e || !t) return !1;
    if (n?.supportSideBySide && e instanceof wk && !(t instanceof wk)) switch (n.supportSideBySide) {
      case Qd.ANY:
        if (this.matches(e.primary, t, n) || this.matches(e.secondary, t, n)) return !0;
        break;
      case Qd.BOTH:
        if (this.matches(e.primary, t, n) && this.matches(e.secondary, t, n)) return !0;
        break;
    }
    const i = e === t;
    return n?.strictEquals ? i : i || e.matches(t);
  }
  get isLocked() {
    return this.locked;
  }
  lock(e) {
    this.isLocked !== e && (this.locked = e, this._onDidModelChange.fire({
      kind: 3
    }));
  }
  clone() {
    const e = this.instantiationService.createInstance(sOe, void 0);
    e.editors = this.editors.slice(0), e.mru = this.mru.slice(0), e.preview = this.preview, e.selection = this.selection.slice(0), e.sticky = this.sticky;
    for (const t of e.editors) e.registerEditorListeners(t);
    return e;
  }
  serialize() {
    const e = yn.as(Bh.EditorFactory),
      t = [],
      n = [];
    let i,
      r = this.sticky;
    for (let o = 0; o < this.editors.length; o++) {
      const a = this.editors[o];
      let c = !1;
      const l = e.getEditorSerializer(a);
      if (l) {
        const u = l.canSerialize(a) ? l.serialize(a) : void 0;
        typeof u == "string" ? (c = !0, n.push({
          id: a.typeId,
          value: u
        }), t.push(a), this.preview === a && (i = t.length - 1)) : c = !1;
      }
      !c && this.isSticky(o) && r--;
    }
    const s = this.mru.map(o => this.indexOf(o, t)).filter(o => o >= 0);
    return {
      id: this.id,
      locked: this.locked ? !0 : void 0,
      editors: n,
      mru: s,
      preview: i,
      sticky: r >= 0 ? r : void 0
    };
  }
  deserialize(e) {
    const t = yn.as(Bh.EditorFactory);
    return typeof e.id == "number" ? (this._id = e.id, sOe.IDS = Math.max(e.id + 1, sOe.IDS)) : this._id = sOe.IDS++, e.locked && (this.locked = !0), e.editors.length > 0 && (this._hasHadEditors = !0), this.editors = id(e.editors.map((n, i) => {
      let r;
      const s = t.getEditorSerializer(n.id);
      if (s) {
        const o = s.deserialize(this.instantiationService, n.value);
        o instanceof p0 && (r = o, this.registerEditorListeners(r));
      }
      return !r && typeof e.sticky == "number" && i <= e.sticky && e.sticky--, r;
    })), this.mru = id(e.mru.map(n => this.editors[n])), this.selection = this.mru.length > 0 ? [this.mru[0]] : [], typeof e.preview == "number" && (this.preview = this.editors[e.preview]), typeof e.sticky == "number" && (this.sticky = e.sticky), this._id;
  }
  dispose() {
    this.transient.clear(), super.dispose();
  }
};
sOe.IDS = 0, sOe = re([C(1, wt), C(2, qt)], sOe), j8(), hHe(), I(), Jt(), zo(), Fo(), hi(), ga(), Ui(), Ir(), ut(), jc(), Wi(), nt(), xu(), zP(), Nc(), ipe(), I(), br(), ut(), dn(), nt(), qx();
var Dvr = vn("customEditorService"),
  Y5b = new Mt("activeCustomEditorId", "", {
    type: "string",
    description: k(5376, null)
  }),
  X5b = new Mt("focusedCustomEditorIsEditable", !1),
  _3p = class {
    constructor(e) {
      this.id = e.id, this.displayName = e.displayName, this.providerDisplayName = e.providerDisplayName, this.priority = e.priority, this.selector = e.selector;
    }
    matches(e) {
      return this.selector.some(t => t.filenamePattern && llr(t.filenamePattern, e));
    }
  },
  SZo = class {
    constructor(e) {
      this.allEditors = eg(e, t => t.id);
    }
    get length() {
      return this.allEditors.length;
    }
    get defaultEditor() {
      return this.allEditors.find(e => {
        switch (e.priority) {
          case _b.default:
          case _b.builtin:
            return this.allEditors.every(t => t === e || Z5b(t, e));
          default:
            return !1;
        }
      });
    }
    get bestAvailableEditor() {
      return Array.from(this.allEditors).sort((t, n) => Rye(t.priority) - Rye(n.priority))[0];
    }
  };
function Z5b(e, t) {
  return Rye(e.priority) < Rye(t.priority);
}
I(), gn(), Lr(), dw(), ii(), Ct(), Ag(), we(), xD(), nt(), us(), Rz(), Gc(), $i(), I(), Jt(), Ct(), we(), qn(), eo(), ut(), dn(), Vn(), us(), BA(), I(), Jt(), we();
var kZo = class extends Ee {
  constructor(e, t) {
    super();
    const n = () => {
        t()?.windowDidDragStart();
      },
      i = () => {
        t()?.windowDidDragEnd();
      };
    this._register(Yt(e, On.DRAG_START, () => {
      n();
    })), this._register(Yt(e, On.DRAG_END, i)), this._register(Yt(e, On.MOUSE_MOVE, r => {
      r.buttons === 0 && i();
    })), this._register(Yt(e, On.DRAG, r => {
      r.shiftKey ? i() : n();
    })), this._register(Yt(e, On.DRAG_OVER, r => {
      r.shiftKey ? i() : n();
    }));
  }
};
I(), hi(), Ar(), Qt(), eo(), yC(), us(), Bx();
var VF = class extends p0 {
  constructor(e, t, n) {
    super(), this._themeService = n, this._resourceId = zn(), this._hasTransfered = !1, this.viewType = e.viewType, this.providedId = e.providedId, this._name = e.name, this._iconPath = e.iconPath, this._webview = t, this._register(n.onDidColorThemeChange(() => {
      this._onDidChangeLabel.fire();
    }));
  }
  get typeId() {
    return VF.typeId;
  }
  get editorId() {
    return this.viewType;
  }
  get capabilities() {
    return 138;
  }
  get resource() {
    return Ae.from({
      scheme: ft.webviewPanel,
      path: `webview-panel/webview-${this._resourceId}`
    });
  }
  dispose() {
    this.isDisposed() || this._hasTransfered || this._webview?.dispose(), super.dispose();
  }
  getName() {
    return this._name;
  }
  getTitle(e) {
    return this.getName();
  }
  getDescription() {}
  setName(e) {
    this._name = e, this.webview.setTitle(e), this._onDidChangeLabel.fire();
  }
  get webview() {
    return this._webview;
  }
  get extension() {
    return this.webview.extension;
  }
  getIcon() {
    if (this._iconPath) return Ft.isThemeIcon(this._iconPath) ? this._iconPath : mee(this._themeService.getColorTheme().type) ? this._iconPath.dark : this._iconPath.light ?? this._iconPath.dark;
  }
  get iconPath() {
    return this._iconPath;
  }
  set iconPath(e) {
    this._iconPath = e, this._onDidChangeLabel.fire();
  }
  matches(e) {
    return super.matches(e) || e === this;
  }
  get group() {
    return this._group;
  }
  updateGroup(e) {
    this._group = e;
  }
  transfer(e) {
    if (!this._hasTransfered) return this._hasTransfered = !0, e._webview = this._webview, e;
  }
  claim(e, t, n) {
    return this._webview.claim(e, t, n);
  }
};
VF.typeId = "workbench.editors.webviewInput", VF = re([C(2, Gr)], VF), Gc(), $i(), Ul(), ep();
var Q5b = new Mt("activeWebviewPanelId", "", {
    type: "string",
    description: k(11609, null)
  }),
  oWe = class extends jx {
    constructor(e, t, n, i, r, s, o, a) {
      super(oWe.ID, e, t, n), this._editorGroupsService = i, this._editorService = r, this._workbenchLayoutService = s, this._hostService = o, this._contextKeyService = a, this._visible = !1, this._isDisposed = !1, this._webviewVisibleDisposables = this._register(new We()), this._onFocusWindowHandler = this._register(new on()), this._onDidFocusWebview = this._register(new be()), this._scopedContextKeyService = this._register(new on());
    }
    get onDidFocus() {
      return this._onDidFocusWebview.event;
    }
    get webview() {
      return this.input instanceof VF ? this.input.webview : void 0;
    }
    get scopedContextKeyService() {
      return this._scopedContextKeyService.value;
    }
    createEditor(e) {
      const t = document.createElement("div");
      this._element = t, this._element.id = `webview-editor-element-${zn()}`, e.appendChild(t), this._scopedContextKeyService.value = this._register(this._contextKeyService.createScoped(t));
    }
    dispose() {
      this._isDisposed = !0, this._element?.remove(), this._element = void 0, super.dispose();
    }
    layout(e) {
      this.setEditorVisible(e.width > 0 && e.height > 0);
    }
    focus() {
      super.focus(), !this._onFocusWindowHandler.value && !Fl && (this._onFocusWindowHandler.value = this._hostService.onDidChangeFocus(e => {
        e && this._editorService.activeEditorPane === this && this._workbenchLayoutService.hasFocus("workbench.parts.editor") && this.focus();
      })), this.webview?.focus();
    }
    setEditorVisible(e) {
      e !== this._visible && (this._visible = e, this.input instanceof VF && this.webview && (e ? this.claimWebview(this.input) : this.webview.release(this)), super.setEditorVisible(e));
    }
    clearInput() {
      this.webview && (this.webview.release(this), this._webviewVisibleDisposables.clear()), super.clearInput();
    }
    async setInput(e, t, n, i) {
      if (this.input && e.matches(this.input)) return;
      const r = e instanceof VF && e.webview === this.webview;
      this.webview && !r && this.webview.release(this), await super.setInput(e, t, n, i), await e.resolve(), !(i.isCancellationRequested || this._isDisposed) && e instanceof VF && (e.updateGroup(this.group.id), r || this.claimWebview(e));
    }
    claimWebview(e) {
      e.claim(this, this.window, this.scopedContextKeyService), this._element && (this._element.setAttribute("aria-flowto", e.webview.container.id), V_n(e.webview.container, this._element)), this._clippingContainer = this._workbenchLayoutService.getContainer(this.window, "workbench.parts.editor"), this._webviewVisibleDisposables.clear(), this._webviewVisibleDisposables.add(this._editorGroupsService.createEditorDropTarget(e.webview.container, {
        containsGroup: t => this.group.id === t.id
      })), this._webviewVisibleDisposables.add(new kZo(this.window, () => this.webview)), this.setWebviewAnchorElement(e.webview), this._webviewVisibleDisposables.add(this.trackFocus(e.webview));
    }
    setWebviewAnchorElement(e) {
      this._element?.isConnected && e.setAnchorElement(this._element.parentElement, this._clippingContainer);
    }
    trackFocus(e) {
      const t = new We(),
        n = uw(e.container);
      return t.add(n), t.add(n.onDidFocus(() => this._onDidFocusWebview.fire())), t.add(e.onDidFocus(() => this._onDidFocusWebview.fire())), t;
    }
  };
oWe.ID = "WebviewEditor", oWe = re([C(1, Gr), C(2, _n), C(3, ys), C(4, hn), C(5, Vc), C(6, ec), C(7, Tn)], oWe);
var nxt = vn("webviewEditorService");
function wZo(e, t) {
  return e.canResolve(t);
}
var nJt = class extends VF {
  constructor(e, t, n, i) {
    super(e, t, n), this._webviewWorkbenchService = i, this._resolved = !1;
  }
  dispose() {
    super.dispose(), this._resolvePromise?.cancel(), this._resolvePromise = void 0;
  }
  async resolve() {
    if (!this._resolved) {
      this._resolved = !0, this._resolvePromise = Vb(e => this._webviewWorkbenchService.resolveWebview(this, e));
      try {
        await this._resolvePromise;
      } catch (e) {
        if (!Ia(e)) throw e;
      }
    }
    return super.resolve();
  }
  transfer(e) {
    if (super.transfer(e)) return e._resolved = this._resolved, e;
  }
};
re([Po], nJt.prototype, "resolve", null), nJt = re([C(2, Gr), C(3, nxt)], nJt);
var J5b = class {
    constructor(e, t) {
      this.promise = e, this._listeners = t, this._disposed = !1;
    }
    dispose() {
      this._disposed || (this._disposed = !0, this._listeners.dispose(), this.promise.isSettled || this.promise.cancel());
    }
  },
  e9b = class extends Ee {
    constructor() {
      super(...arguments), this._awaitingRevival = this._register(new fo());
    }
    enqueueForRestoration(e, t) {
      const n = new $p(),
        i = () => {
          this._awaitingRevival.deleteAndDispose(e);
        },
        r = T_(e.webview.onDidDispose(i), t.onCancellationRequested(() => {
          i(), n.isSettled || n.cancel();
        }));
      return this._awaitingRevival.set(e, new J5b(n, r)), n.p;
    }
    reviveFor(e, t) {
      const n = [];
      for (const [i, r] of this._awaitingRevival) wZo(e, i) && n.push({
        input: i,
        entry: r
      });
      for (const {
        input: i,
        entry: r
      } of n) this._awaitingRevival.deleteAndLeak(i), e.resolveWebview(i, t).then(s => r.promise.complete(s), s => r.promise.error(s)).finally(() => {
        r.dispose();
      });
    }
  },
  CZo = class extends Ee {
    constructor(e, t, n, i) {
      super(), this._editorService = t, this._instantiationService = n, this._webviewService = i, this._revivers = new Set(), this._revivalPool = this._register(new e9b()), this._onDidChangeActiveWebviewEditor = this._register(new be()), this.onDidChangeActiveWebviewEditor = this._onDidChangeActiveWebviewEditor.event, this._register(e.registerContextKeyProvider({
        contextKey: Q5b,
        getGroupContextKeyValue: r => this.getWebviewId(r.activeEditor)
      })), this._register(t.onDidActiveEditorChange(() => {
        this.updateActiveWebview();
      })), this._register(i.onDidChangeActiveWebview(() => {
        this.updateActiveWebview();
      })), this.updateActiveWebview();
    }
    getWebviewId(e) {
      let t;
      return e instanceof VF ? t = e : e instanceof rI && (e.primary instanceof VF ? t = e.primary : e.secondary instanceof VF && (t = e.secondary)), t?.webview.providedViewType ?? "";
    }
    updateActiveWebview() {
      const e = this._editorService.activeEditor;
      let t;
      e instanceof VF ? t = e : e instanceof rI && (e.primary instanceof VF && e.primary.webview === this._webviewService.activeWebview ? t = e.primary : e.secondary instanceof VF && e.secondary.webview === this._webviewService.activeWebview && (t = e.secondary)), t !== this._activeWebview && (this._activeWebview = t, this._onDidChangeActiveWebviewEditor.fire(t));
    }
    openWebview(e, t, n, i, r) {
      const s = this._webviewService.createWebviewOverlay(e),
        o = this._instantiationService.createInstance(VF, {
          viewType: t,
          name: n,
          providedId: e.providedViewType,
          iconPath: i
        }, s);
      return this._editorService.openEditor(o, {
        pinned: !0,
        preserveFocus: r.preserveFocus,
        activation: r.preserveFocus ? YU.RESTORE : void 0
      }, r.group), o;
    }
    revealWebview(e, t, n) {
      const i = this.findTopLevelEditorForWebview(e);
      this._editorService.openEditor(i, {
        preserveFocus: n,
        activation: n ? YU.RESTORE : void 0
      }, t);
    }
    findTopLevelEditorForWebview(e) {
      for (const t of this._editorService.editors) if (t === e || t instanceof rI && (e === t.primary || e === t.secondary)) return t;
      return e;
    }
    openRevivedWebview(e) {
      const t = this._webviewService.createWebviewOverlay(e.webviewInitInfo);
      t.state = e.state;
      const n = this._instantiationService.createInstance(nJt, {
        viewType: e.viewType,
        providedId: e.webviewInitInfo.providedViewType,
        name: e.title,
        iconPath: e.iconPath
      }, t);
      return n.iconPath = e.iconPath, typeof e.group == "number" && n.updateGroup(e.group), n;
    }
    registerResolver(e) {
      this._revivers.add(e);
      const t = new So();
      return this._revivalPool.reviveFor(e, t.token), en(() => {
        this._revivers.delete(e), t.dispose(!0);
      });
    }
    shouldPersist(e) {
      return e instanceof nJt ? !0 : ba.some(this._revivers.values(), t => wZo(t, e));
    }
    async tryRevive(e, t) {
      for (const n of this._revivers.values()) if (wZo(n, e)) return await n.resolveWebview(e, t), !0;
      return !1;
    }
    async resolveWebview(e, t) {
      if (!(await this.tryRevive(e, t)) && !t.isCancellationRequested) return this._revivalPool.enqueueForRestoration(e, t);
    }
  };
CZo = re([C(0, ys), C(1, hn), C(2, wt), C(3, Hae)], CZo), Gc(), aE(), ep(), OEt(), us();