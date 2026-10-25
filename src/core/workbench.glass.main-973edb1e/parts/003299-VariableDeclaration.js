var tQe = class extends at {
  constructor(t, e, n) {
    super(), this.instantiationService = e, this.configurationService = n, this._onDidModelChange = this._register(new Ze({
      leakWarningThreshold: 500
    })), this.onDidModelChange = this._onDidModelChange.event, this.editors = [], this.mru = [], this.editorListeners = this._register(new Pt()), this.locked = !1, this._hasHadEditors = !1, this.selection = [], this.preview = null, this.sticky = -1, this.transient = new Set(), Qzs(t) ? this._id = this.deserialize(t) : this._id = tQe.IDS++, this.onConfigurationUpdated(), this.registerListeners();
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
    this._register(this.configurationService.onDidChangeConfiguration(t => this.onConfigurationUpdated(t)));
  }
  onConfigurationUpdated(t) {
    t && !t.affectsConfiguration("workbench.editor.openPositioning") && !t.affectsConfiguration("workbench.editor.focusRecentEditorAfterClose") || (this.editorOpenPositioning = this.configurationService.getValue("workbench.editor.openPositioning"), this.focusRecentEditorAfterClose = this.configurationService.getValue("workbench.editor.focusRecentEditorAfterClose"));
  }
  get count() {
    return this.editors.length;
  }
  get stickyCount() {
    return this.sticky + 1;
  }
  getEditors(t, e) {
    const n = t === 0 ? this.mru.slice(0) : this.editors.slice(0);
    return e?.excludeSticky ? t === 0 ? n.filter(i => !this.isSticky(i)) : n.slice(this.sticky + 1) : n;
  }
  getEditorByIndex(t) {
    return this.editors[t];
  }
  get activeEditor() {
    return this.active;
  }
  isActive(t) {
    return this.matches(this.active, t);
  }
  get previewEditor() {
    return this.preview;
  }
  openEditor(t, e) {
    this._hasHadEditors = !0;
    const n = e?.sticky || typeof e?.index == "number" && this.isSticky(e.index),
      i = e?.pinned || e?.sticky,
      r = !!e?.transient,
      s = e?.active || !this.activeEditor || !i && this.preview === this.activeEditor,
      o = this.findEditor(t, e);
    if (o) {
      const [a, l] = o;
      return this.doSetTransient(a, l, r === !1 ? !1 : this.isTransient(a)), i && this.doPin(a, l), this.setSelection(s ? a : this.activeEditor, e?.inactiveSelection ?? []), e && typeof e.index == "number" && this.moveEditor(a, e.index), n && this.doStick(a, this.indexOf(a)), {
        editor: a,
        isNew: !1
      };
    } else {
      const a = t,
        l = this.indexOf(this.active);
      let c;
      if (e && typeof e.index == "number" ? c = e.index : this.editorOpenPositioning === e7c.FIRST ? (c = 0, !n && this.isSticky(c) && (c = this.sticky + 1)) : this.editorOpenPositioning === e7c.LAST ? c = this.editors.length : (this.editorOpenPositioning === e7c.LEFT ? l === 0 || !this.editors.length ? c = 0 : c = l : c = l + 1, !n && this.isSticky(c) && (c = this.sticky + 1)), n && (this.sticky++, this.isSticky(c) || (c = this.sticky)), (i || !this.preview) && this.splice(c, !1, a), r && this.doSetTransient(a, c, !0), !i) {
        if (this.preview) {
          const d = this.indexOf(this.preview);
          c > d && c--, this.replaceEditor(this.preview, a, c, !s);
        }
        this.preview = a;
      }
      this.registerEditorListeners(a);
      const u = {
        kind: 5,
        editor: a,
        editorIndex: c
      };
      return this._onDidModelChange.fire(u), this.setSelection(s ? a : this.activeEditor, e?.inactiveSelection ?? []), {
        editor: a,
        isNew: !0
      };
    }
  }
  registerEditorListeners(t) {
    const e = new Pt();
    this.editorListeners.add(e), e.add(sn.once(t.onWillDispose)(() => {
      const n = this.editors.indexOf(t);
      if (n >= 0) {
        const i = {
          kind: 15,
          editor: t,
          editorIndex: n
        };
        this._onDidModelChange.fire(i);
      }
    })), e.add(t.onDidChangeDirty(() => {
      const n = {
        kind: 14,
        editor: t,
        editorIndex: this.editors.indexOf(t)
      };
      this._onDidModelChange.fire(n);
    })), e.add(t.onDidChangeLabel(() => {
      const n = {
        kind: 9,
        editor: t,
        editorIndex: this.editors.indexOf(t)
      };
      this._onDidModelChange.fire(n);
    })), e.add(t.onDidChangeCapabilities(() => {
      const n = {
        kind: 10,
        editor: t,
        editorIndex: this.editors.indexOf(t)
      };
      this._onDidModelChange.fire(n);
    })), e.add(this.onDidModelChange(n => {
      n.kind === 6 && n.editor?.matches(t) && this.editorListeners.delete(e);
    }));
  }
  replaceEditor(t, e, n, i = !0) {
    const r = this.doCloseEditor(t, one.REPLACE, i);
    if (this.splice(n, !1, e), r) {
      const s = {
        kind: 6,
        ...r
      };
      this._onDidModelChange.fire(s);
    }
  }
  closeEditor(t, e = one.UNKNOWN, n = !0) {
    const i = this.doCloseEditor(t, e, n);
    if (i) {
      const r = {
        kind: 6,
        ...i
      };
      return this._onDidModelChange.fire(r), i;
    }
  }
  doCloseEditor(t, e, n) {
    const i = this.indexOf(t);
    if (i === -1) return;
    const r = this.editors[i],
      s = this.isSticky(i),
      o = this.active === r;
    if (n && o) {
      if (this.mru.length > 1) {
        let a;
        this.focusRecentEditorAfterClose ? a = this.mru[1] : i === this.editors.length - 1 ? a = this.editors[i - 1] : a = this.editors[i + 1];
        const l = this.selection.filter(c => c !== r && c !== a);
        this.doSetSelection(a, this.editors.indexOf(a), l);
      } else this.doSetSelection(null, void 0, []);
    } else if (!o && this.doIsSelected(r)) {
      const a = this.selection.filter(l => l !== r && l !== this.activeEditor);
      this.doSetSelection(this.activeEditor, this.indexOf(this.activeEditor), a);
    }
    return this.preview === r && (this.preview = null), this.transient.delete(r), this.splice(i, !0), {
      editor: r,
      sticky: s,
      editorIndex: i,
      context: e
    };
  }
  moveEditor(t, e) {
    e >= this.editors.length ? e = this.editors.length - 1 : e < 0 && (e = 0);
    const n = this.indexOf(t);
    if (n < 0 || e === n) return;
    const i = this.editors[n],
      r = this.sticky;
    this.isSticky(n) && e > this.sticky ? this.sticky-- : !this.isSticky(n) && e <= this.sticky && this.sticky++, this.editors.splice(n, 1), this.editors.splice(e, 0, i);
    const s = {
      kind: 7,
      editor: i,
      oldEditorIndex: n,
      editorIndex: e
    };
    if (this._onDidModelChange.fire(s), r !== this.sticky) {
      const o = {
        kind: 13,
        editor: i,
        editorIndex: e
      };
      this._onDidModelChange.fire(o);
    }
    return i;
  }
  setActive(t) {
    let e;
    return t ? e = this.setEditorActive(t) : this.setGroupActive(), e;
  }
  setGroupActive() {
    this._onDidModelChange.fire({
      kind: 0
    });
  }
  setEditorActive(t) {
    const e = this.findEditor(t);
    if (!e) return;
    const [n, i] = e;
    return this.doSetSelection(n, i, []), n;
  }
  get selectedEditors() {
    return this.editors.filter(t => this.doIsSelected(t));
  }
  isSelected(t) {
    let e;
    return typeof t == "number" ? e = this.editors[t] : e = this.findEditor(t)?.[0], !!e && this.doIsSelected(e);
  }
  doIsSelected(t) {
    return this.selection.includes(t);
  }
  setSelection(t, e) {
    const n = this.findEditor(t);
    if (!n) return;
    const [i, r] = n,
      s = new Set();
    for (const o of e) {
      const a = this.findEditor(o);
      if (!a) return;
      const [l] = a;
      l !== i && s.add(l);
    }
    this.doSetSelection(i, r, Array.from(s));
  }
  doSetSelection(t, e, n) {
    const i = this.activeEditor,
      r = this.selection;
    let s;
    t ? s = [t, ...n] : s = [], this.selection = s;
    const o = t && typeof e == "number" && i !== t;
    if (o) {
      const a = this.indexOf(t, this.mru);
      this.mru.splice(a, 1), this.mru.unshift(t);
      const l = {
        kind: 8,
        editor: t,
        editorIndex: e
      };
      this._onDidModelChange.fire(l);
    }
    if (o || r.length !== s.length || r.some(a => !s.includes(a))) {
      const a = {
        kind: 4
      };
      this._onDidModelChange.fire(a);
    }
  }
  setIndex(t) {
    this._onDidModelChange.fire({
      kind: 1
    });
  }
  setLabel(t) {
    this._onDidModelChange.fire({
      kind: 2
    });
  }
  pin(t) {
    const e = this.findEditor(t);
    if (!e) return;
    const [n, i] = e;
    return this.doPin(n, i), n;
  }
  doPin(t, e) {
    if (this.isPinned(t)) return;
    this.setTransient(t, !1), this.preview = null;
    const n = {
      kind: 11,
      editor: t,
      editorIndex: e
    };
    this._onDidModelChange.fire(n);
  }
  unpin(t) {
    const e = this.findEditor(t);
    if (!e) return;
    const [n, i] = e;
    return this.doUnpin(n, i), n;
  }
  doUnpin(t, e) {
    if (!this.isPinned(t)) return;
    const n = this.preview;
    this.preview = t;
    const i = {
      kind: 11,
      editor: t,
      editorIndex: e
    };
    this._onDidModelChange.fire(i), n && this.closeEditor(n, one.UNPIN);
  }
  isPinned(t) {
    let e;
    return typeof t == "number" ? e = this.editors[t] : e = t, !this.matches(this.preview, e);
  }
  stick(t) {
    const e = this.findEditor(t);
    if (!e) return;
    const [n, i] = e;
    return this.doStick(n, i), n;
  }
  doStick(t, e) {
    if (this.isSticky(e)) return;
    this.pin(t);
    const n = this.sticky + 1;
    this.moveEditor(t, n), this.sticky++;
    const i = {
      kind: 13,
      editor: t,
      editorIndex: n
    };
    this._onDidModelChange.fire(i);
  }
  unstick(t) {
    const e = this.findEditor(t);
    if (!e) return;
    const [n, i] = e;
    return this.doUnstick(n, i), n;
  }
  doUnstick(t, e) {
    if (!this.isSticky(e)) return;
    const n = this.sticky;
    this.moveEditor(t, n), this.sticky--;
    const i = {
      kind: 13,
      editor: t,
      editorIndex: n
    };
    this._onDidModelChange.fire(i);
  }
  isSticky(t) {
    if (this.sticky < 0) return !1;
    let e;
    return typeof t == "number" ? e = t : e = this.indexOf(t), e < 0 ? !1 : e <= this.sticky;
  }
  setTransient(t, e) {
    if (!e && this.transient.size === 0) return;
    const n = this.findEditor(t);
    if (!n) return;
    const [i, r] = n;
    return this.doSetTransient(i, r, e), i;
  }
  doSetTransient(t, e, n) {
    if (n) {
      if (this.transient.has(t)) return;
      this.transient.add(t);
    } else {
      if (!this.transient.has(t)) return;
      this.transient.delete(t);
    }
    const i = {
      kind: 12,
      editor: t,
      editorIndex: e
    };
    this._onDidModelChange.fire(i);
  }
  isTransient(t) {
    if (this.transient.size === 0) return !1;
    let e;
    return typeof t == "number" ? e = this.editors[t] : e = this.findEditor(t)?.[0], !!e && this.transient.has(e);
  }
  splice(t, e, n) {
    const i = this.editors[t];
    if (e && this.isSticky(t) && this.sticky--, n ? this.editors.splice(t, e ? 1 : 0, n) : this.editors.splice(t, e ? 1 : 0), !e && n) this.mru.length === 0 ? this.mru.push(n) : this.mru.splice(1, 0, n);else {
      const r = this.indexOf(i, this.mru);
      e && !n ? this.mru.splice(r, 1) : e && n && this.mru.splice(r, 1, n);
    }
  }
  indexOf(t, e = this.editors, n) {
    let i = -1;
    if (!t) return i;
    for (let r = 0; r < e.length; r++) {
      const s = e[r];
      if (this.matches(s, t, n)) if (n?.supportSideBySide && s instanceof pC && !(t instanceof pC)) i = r;else {
        i = r;
        break;
      }
    }
    return i;
  }
  findEditor(t, e) {
    const n = this.indexOf(t, this.editors, e);
    if (n !== -1) return [this.editors[n], n];
  }
  isFirst(t, e = this.editors) {
    return this.matches(e[0], t);
  }
  isLast(t, e = this.editors) {
    return this.matches(e[e.length - 1], t);
  }
  contains(t, e) {
    return this.indexOf(t, this.editors, e) !== -1;
  }
  matches(t, e, n) {
    if (!t || !e) return !1;
    if (n?.supportSideBySide && t instanceof pC && !(e instanceof pC)) switch (n.supportSideBySide) {
      case Mm.ANY:
        if (this.matches(t.primary, e, n) || this.matches(t.secondary, e, n)) return !0;
        break;
      case Mm.BOTH:
        if (this.matches(t.primary, e, n) && this.matches(t.secondary, e, n)) return !0;
        break;
    }
    const i = t === e;
    return n?.strictEquals ? i : i || t.matches(e);
  }
  get isLocked() {
    return this.locked;
  }
  lock(t) {
    this.isLocked !== t && (this.locked = t, this._onDidModelChange.fire({
      kind: 3
    }));
  }
  clone() {
    const t = this.instantiationService.createInstance(tQe, void 0);
    t.editors = this.editors.slice(0), t.mru = this.mru.slice(0), t.preview = this.preview, t.selection = this.selection.slice(0), t.sticky = this.sticky;
    for (const e of t.editors) t.registerEditorListeners(e);
    return t;
  }
  serialize() {
    const t = Ui.as(Vv.EditorFactory),
      e = [],
      n = [];
    let i,
      r = this.sticky;
    for (let o = 0; o < this.editors.length; o++) {
      const a = this.editors[o];
      let l = !1;
      const c = t.getEditorSerializer(a);
      if (c) {
        const u = c.canSerialize(a) ? c.serialize(a) : void 0;
        typeof u == "string" ? (l = !0, n.push({
          id: a.typeId,
          value: u
        }), e.push(a), this.preview === a && (i = e.length - 1)) : l = !1;
      }
      !l && this.isSticky(o) && r--;
    }
    const s = this.mru.map(o => this.indexOf(o, e)).filter(o => o >= 0);
    return {
      id: this.id,
      locked: this.locked ? !0 : void 0,
      editors: n,
      mru: s,
      preview: i,
      sticky: r >= 0 ? r : void 0
    };
  }
  deserialize(t) {
    const e = Ui.as(Vv.EditorFactory);
    return typeof t.id == "number" ? (this._id = t.id, tQe.IDS = Math.max(t.id + 1, tQe.IDS)) : this._id = tQe.IDS++, t.locked && (this.locked = !0), t.editors.length > 0 && (this._hasHadEditors = !0), this.editors = xm(t.editors.map((n, i) => {
      let r;
      const s = e.getEditorSerializer(n.id);
      if (s) {
        const o = s.deserialize(this.instantiationService, n.value);
        o instanceof MA && (r = o, this.registerEditorListeners(r));
      }
      return !r && typeof t.sticky == "number" && i <= t.sticky && t.sticky--, r;
    })), this.mru = xm(t.mru.map(n => this.editors[n])), this.selection = this.mru.length > 0 ? [this.mru[0]] : [], typeof t.preview == "number" && (this.preview = this.editors[t.preview]), typeof t.sticky == "number" && (this.sticky = t.sticky), this._id;
  }
  dispose() {
    this.transient.clear(), super.dispose();
  }
};
tQe.IDS = 0, tQe = Ae([F(1, _n), F(2, fi)], tQe), OV(), fxt(), E(), qn(), gu(), za(), Yi(), Gl(), Rr(), Eo(), Lt(), _d(), fs(), kt(), Xf(), rB(), cd(), zPe(), E(), ho(), Lt(), Vi(), kt(), LF();
var Zzs = Qn("customEditorService"),
  KkE = new pn("activeCustomEditorId", "", {
    type: "string",
    description: D(5376, null)
  }),
  YkE = new pn("focusedCustomEditorIsEditable", !1),
  jfb = class {
    constructor(t) {
      this.id = t.id, this.displayName = t.displayName, this.providerDisplayName = t.providerDisplayName, this.priority = t.priority, this.selector = t.selector;
    }
    matches(t) {
      return this.selector.some(e => e.filenamePattern && _vs(e.filenamePattern, t));
    }
  },
  n7c = class {
    constructor(t) {
      this.allEditors = Tk(t, e => e.id);
    }
    get length() {
      return this.allEditors.length;
    }
    get defaultEditor() {
      return this.allEditors.find(t => {
        switch (t.priority) {
          case nw.default:
          case nw.builtin:
            return this.allEditors.every(e => e === t || XkE(e, t));
          default:
            return !1;
        }
      });
    }
    get bestAvailableEditor() {
      return Array.from(this.allEditors).sort((e, n) => EMe(e.priority) - EMe(n.priority))[0];
    }
  };
function XkE(t, e) {
  return EMe(t.priority) < EMe(e.priority);
}
fye(), E(), Xn(), fo(), uM(), bi(), qt(), PT(), Ve(), dB(), kt(), jl(), Fle(), Nd(), $o(), fye(), E(), qn(), qt(), Ve(), Ri(), ta(), Lt(), Vi(), er(), jl(), BJ(), E(), qn(), Ve();
var $fb = class extends at {
  constructor(t, e) {
    super();
    const n = () => {
        e()?.windowDidDragStart();
      },
      i = () => {
        e()?.windowDidDragEnd();
      };
    this._register(si(t, Mr.DRAG_START, () => {
      n();
    })), this._register(si(t, Mr.DRAG_END, i)), this._register(si(t, Mr.MOUSE_MOVE, r => {
      r.buttons === 0 && i();
    })), this._register(si(t, Mr.DRAG, r => {
      r.shiftKey ? i() : n();
    })), this._register(si(t, Mr.DRAG_OVER, r => {
      r.shiftKey ? i() : n();
    }));
  }
};
E(), Yi(), na(), Sn(), ta(), SE(), jl(), BO();
var M7 = class extends MA {
  constructor(t, e, n) {
    super(), this._themeService = n, this._resourceId = xi(), this._hasTransfered = !1, this.viewType = t.viewType, this.providedId = t.providedId, this._name = t.name, this._iconPath = t.iconPath, this._webview = e, this._register(n.onDidColorThemeChange(() => {
      this._onDidChangeLabel.fire();
    }));
  }
  get typeId() {
    return M7.typeId;
  }
  get editorId() {
    return this.viewType;
  }
  get capabilities() {
    return 138;
  }
  get resource() {
    return st.from({
      scheme: Mt.webviewPanel,
      path: `webview-panel/webview-${this._resourceId}`
    });
  }
  dispose() {
    this.isDisposed() || this._hasTransfered || this._webview?.dispose(), super.dispose();
  }
  getName() {
    return this._name;
  }
  getTitle(t) {
    return this.getName();
  }
  getDescription() {}
  setName(t) {
    this._name = t, this.webview.setTitle(t), this._onDidChangeLabel.fire();
  }
  get webview() {
    return this._webview;
  }
  get extension() {
    return this.webview.extension;
  }
  getIcon() {
    if (this._iconPath) return ni.isThemeIcon(this._iconPath) ? this._iconPath : she(this._themeService.getColorTheme().type) ? this._iconPath.dark : this._iconPath.light ?? this._iconPath.dark;
  }
  get iconPath() {
    return this._iconPath;
  }
  set iconPath(t) {
    this._iconPath = t, this._onDidChangeLabel.fire();
  }
  matches(t) {
    return super.matches(t) || t === this;
  }
  get group() {
    return this._group;
  }
  updateGroup(t) {
    this._group = t;
  }
  transfer(t) {
    if (!this._hasTransfered) return this._hasTransfered = !0, t._webview = this._webview, t;
  }
  claim(t, e, n) {
    return this._webview.claim(t, e, n);
  }
};
M7.typeId = "workbench.editors.webviewInput", M7 = Ae([F(2, Ul)], M7), Nd(), $o(), bd(), Iv();
var QkE = new pn("activeWebviewPanelId", "", {
    type: "string",
    description: D(11609, null)
  }),
  Ipt = class extends xX {
    constructor(t, e, n, i, r, s, o, a) {
      super(Ipt.ID, t, e, n), this._editorGroupsService = i, this._editorService = r, this._workbenchLayoutService = s, this._hostService = o, this._contextKeyService = a, this._visible = !1, this._isDisposed = !1, this._webviewVisibleDisposables = this._register(new Pt()), this._onFocusWindowHandler = this._register(new ei()), this._onDidFocusWebview = this._register(new Ze()), this._scopedContextKeyService = this._register(new ei());
    }
    get onDidFocus() {
      return this._onDidFocusWebview.event;
    }
    get webview() {
      return this.input instanceof M7 ? this.input.webview : void 0;
    }
    get scopedContextKeyService() {
      return this._scopedContextKeyService.value;
    }
    createEditor(t) {
      const e = document.createElement("div");
      this._element = e, this._element.id = `webview-editor-element-${xi()}`, t.appendChild(e), this._scopedContextKeyService.value = this._register(this._contextKeyService.createScoped(e));
    }
    dispose() {
      this._isDisposed = !0, this._element?.remove(), this._element = void 0, super.dispose();
    }
    layout(t) {
      this.setEditorVisible(t.width > 0 && t.height > 0);
    }
    focus() {
      super.focus(), !this._onFocusWindowHandler.value && !ih && (this._onFocusWindowHandler.value = this._hostService.onDidChangeFocus(t => {
        t && this._editorService.activeEditorPane === this && this._workbenchLayoutService.hasFocus("workbench.parts.editor") && this.focus();
      })), this.webview?.focus();
    }
    setEditorVisible(t) {
      t !== this._visible && (this._visible = t, this.input instanceof M7 && this.webview && (t ? this.claimWebview(this.input) : this.webview.release(this)), super.setEditorVisible(t));
    }
    clearInput() {
      this.webview && (this.webview.release(this), this._webviewVisibleDisposables.clear()), super.clearInput();
    }
    async setInput(t, e, n, i) {
      if (this.input && t.matches(this.input)) return;
      const r = t instanceof M7 && t.webview === this.webview;
      this.webview && !r && this.webview.release(this), await super.setInput(t, e, n, i), await t.resolve(), !(i.isCancellationRequested || this._isDisposed) && t instanceof M7 && (t.updateGroup(this.group.id), r || this.claimWebview(t));
    }
    claimWebview(t) {
      t.claim(this, this.window, this.scopedContextKeyService), this._element && (this._element.setAttribute("aria-flowto", t.webview.container.id), PXd(t.webview.container, this._element)), this._clippingContainer = this._workbenchLayoutService.getContainer(this.window, "workbench.parts.editor"), this._webviewVisibleDisposables.clear(), this._webviewVisibleDisposables.add(this._editorGroupsService.createEditorDropTarget(t.webview.container, {
        containsGroup: e => this.group.id === e.id
      })), this._webviewVisibleDisposables.add(new $fb(this.window, () => this.webview)), this.setWebviewAnchorElement(t.webview), this._webviewVisibleDisposables.add(this.trackFocus(t.webview));
    }
    setWebviewAnchorElement(t) {
      this._element?.isConnected && t.setAnchorElement(this._element.parentElement, this._clippingContainer);
    }
    trackFocus(t) {
      const e = new Pt(),
        n = U3(t.container);
      return e.add(n), e.add(n.onDidFocus(() => this._onDidFocusWebview.fire())), e.add(t.onDidFocus(() => this._onDidFocusWebview.fire())), e;
    }
  };
Ipt.ID = "WebviewEditor", Ipt = Ae([F(1, Ul), F(2, yi), F(3, wa), F(4, mr), F(5, Td), F(6, Ec), F(7, Dr)], Ipt);
var qrn = Qn("webviewEditorService");
function i7c(t, e) {
  return t.canResolve(e);
}
var rUn = class extends M7 {
  constructor(t, e, n, i) {
    super(t, e, n), this._webviewWorkbenchService = i, this._resolved = !1;
  }
  dispose() {
    super.dispose(), this._resolvePromise?.cancel(), this._resolvePromise = void 0;
  }
  async resolve() {
    if (!this._resolved) {
      this._resolved = !0, this._resolvePromise = XE(t => this._webviewWorkbenchService.resolveWebview(this, t));
      try {
        await this._resolvePromise;
      } catch (t) {
        if (!Ra(t)) throw t;
      }
    }
    return super.resolve();
  }
  transfer(t) {
    if (super.transfer(t)) return t._resolved = this._resolved, t;
  }
};
Ae([cl], rUn.prototype, "resolve", null), rUn = Ae([F(2, Ul), F(3, qrn)], rUn);
var ZkE = class {
    constructor(t, e) {
      this.promise = t, this._listeners = e, this._disposed = !1;
    }
    dispose() {
      this._disposed || (this._disposed = !0, this._listeners.dispose(), this.promise.isSettled || this.promise.cancel());
    }
  },
  JkE = class extends at {
    constructor() {
      super(...arguments), this._awaitingRevival = this._register(new ua());
    }
    enqueueForRestoration(t, e) {
      const n = new df(),
        i = () => {
          this._awaitingRevival.deleteAndDispose(t);
        },
        r = bS(t.webview.onDidDispose(i), e.onCancellationRequested(() => {
          i(), n.isSettled || n.cancel();
        }));
      return this._awaitingRevival.set(t, new ZkE(n, r)), n.p;
    }
    reviveFor(t, e) {
      const n = [];
      for (const [i, r] of this._awaitingRevival) i7c(t, i) && n.push({
        input: i,
        entry: r
      });
      for (const {
        input: i,
        entry: r
      } of n) this._awaitingRevival.deleteAndLeak(i), t.resolveWebview(i, e).then(s => r.promise.complete(s), s => r.promise.error(s)).finally(() => {
        r.dispose();
      });
    }
  },
  r7c = class extends at {
    constructor(t, e, n, i) {
      super(), this._editorService = e, this._instantiationService = n, this._webviewService = i, this._revivers = new Set(), this._revivalPool = this._register(new JkE()), this._onDidChangeActiveWebviewEditor = this._register(new Ze()), this.onDidChangeActiveWebviewEditor = this._onDidChangeActiveWebviewEditor.event, this._register(t.registerContextKeyProvider({
        contextKey: QkE,
        getGroupContextKeyValue: r => this.getWebviewId(r.activeEditor)
      })), this._register(e.onDidActiveEditorChange(() => {
        this.updateActiveWebview();
      })), this._register(i.onDidChangeActiveWebview(() => {
        this.updateActiveWebview();
      })), this.updateActiveWebview();
    }
    getWebviewId(t) {
      let e;
      return t instanceof M7 ? e = t : t instanceof DP && (t.primary instanceof M7 ? e = t.primary : t.secondary instanceof M7 && (e = t.secondary)), e?.webview.providedViewType ?? "";
    }
    updateActiveWebview() {
      const t = this._editorService.activeEditor;
      let e;
      t instanceof M7 ? e = t : t instanceof DP && (t.primary instanceof M7 && t.primary.webview === this._webviewService.activeWebview ? e = t.primary : t.secondary instanceof M7 && t.secondary.webview === this._webviewService.activeWebview && (e = t.secondary)), e !== this._activeWebview && (this._activeWebview = e, this._onDidChangeActiveWebviewEditor.fire(e));
    }
    openWebview(t, e, n, i, r) {
      const s = this._webviewService.createWebviewOverlay(t),
        o = this._instantiationService.createInstance(M7, {
          viewType: e,
          name: n,
          providedId: t.providedViewType,
          iconPath: i
        }, s);
      return this._editorService.openEditor(o, {
        pinned: !0,
        preserveFocus: r.preserveFocus,
        activation: r.preserveFocus ? MZ.RESTORE : void 0
      }, r.group), o;
    }
    revealWebview(t, e, n) {
      const i = this.findTopLevelEditorForWebview(t);
      this._editorService.openEditor(i, {
        preserveFocus: n,
        activation: n ? MZ.RESTORE : void 0
      }, e);
    }
    findTopLevelEditorForWebview(t) {
      for (const e of this._editorService.editors) if (e === t || e instanceof DP && (t === e.primary || t === e.secondary)) return e;
      return t;
    }
    openRevivedWebview(t) {
      const e = this._webviewService.createWebviewOverlay(t.webviewInitInfo);
      e.state = t.state;
      const n = this._instantiationService.createInstance(rUn, {
        viewType: t.viewType,
        providedId: t.webviewInitInfo.providedViewType,
        name: t.title,
        iconPath: t.iconPath
      }, e);
      return n.iconPath = t.iconPath, typeof t.group == "number" && n.updateGroup(t.group), n;
    }
    registerResolver(t) {
      this._revivers.add(t);
      const e = new Al();
      return this._revivalPool.reviveFor(t, e.token), On(() => {
        this._revivers.delete(t), e.dispose(!0);
      });
    }
    shouldPersist(t) {
      return t instanceof rUn ? !0 : ip.some(this._revivers.values(), e => i7c(e, t));
    }
    async tryRevive(t, e) {
      for (const n of this._revivers.values()) if (i7c(n, t)) return await n.resolveWebview(t, e), !0;
      return !1;
    }
    async resolveWebview(t, e) {
      if (!(await this.tryRevive(t, e)) && !e.isCancellationRequested) return this._revivalPool.enqueueForRestoration(t, e);
    }
  };
r7c = Ae([F(0, wa), F(1, mr), F(2, _n), F(3, qMe)], r7c), Nd(), ZI(), Iv(), I9e(), jl();
var p9 = class extends rUn {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f) {
    super({
      providedId: t.viewType,
      viewType: t.viewType,
      name: "",
      iconPath: t.iconPath
    }, e, i, r), this.instantiationService = s, this.labelService = o, this.customEditorService = a, this.fileDialogService = l, this.undoRedoService = c, this.fileService = u, this.filesConfigurationService = d, this.editorGroupsService = h, this.layoutService = p, this.customEditorLabelService = f, this._editorName = void 0, this._shortDescription = void 0, this._mediumDescription = void 0, this._longDescription = void 0, this._shortTitle = void 0, this._mediumTitle = void 0, this._longTitle = void 0, this._editorResource = t.resource, this.oldResource = n.oldResource, this._defaultDirtyState = n.startsDirty, this._backupId = n.backupId, this._untitledDocumentData = n.untitledDocumentData, this.registerListeners();
  }
  static create(t, e, n, i, r) {
    return t.invokeFunction(s => {
      const o = s.get(E9e).getValue(e),
        a = o ? Ar.fromString(o) : void 0,
        l = s.get(qMe).createWebviewOverlay({
          providedViewType: n,
          title: void 0,
          options: {
            customClasses: r?.customClasses
          },
          contentOptions: {},
          extension: void 0
        }),
        c = t.createInstance(p9, {
          resource: e,
          viewType: n,
          iconPath: r?.iconPath
        }, l, {
          untitledDocumentData: a,
          oldResource: r?.oldResource
        });
      return typeof i < "u" && c.updateGroup(i), c;
    });
  }
  get resource() {
    return this._editorResource;
  }
  registerListeners() {
    this._register(this.labelService.onDidChangeFormatters(t => this.onLabelEvent(t.scheme))), this._register(this.fileService.onDidChangeFileSystemProviderRegistrations(t => this.onLabelEvent(t.scheme))), this._register(this.fileService.onDidChangeFileSystemProviderCapabilities(t => this.onLabelEvent(t.scheme))), this._register(this.customEditorLabelService.onDidChange(() => this.updateLabel())), this._register(this.filesConfigurationService.onDidChangeReadonly(() => this._onDidChangeCapabilities.fire()));
  }
  onLabelEvent(t) {
    t === this.resource.scheme && this.updateLabel();
  }
  updateLabel() {
    this._editorName = void 0, this._shortDescription = void 0, this._mediumDescription = void 0, this._longDescription = void 0, this._shortTitle = void 0, this._mediumTitle = void 0, this._longTitle = void 0, this._onDidChangeLabel.fire();
  }
  get typeId() {
    return p9.typeId;
  }
  get editorId() {
    return this.viewType;
  }
  get capabilities() {
    let t = 0;
    return t |= 128, this.customEditorService.getCustomEditorCapabilities(this.viewType)?.supportsMultipleEditorsPerDocument || (t |= 8), this._modelRef ? this._modelRef.object.isReadonly() && (t |= 2) : this.filesConfigurationService.isReadonly(this.resource) && (t |= 2), this.resource.scheme === Mt.untitled && (t |= 4), t;
  }
  getName() {
    return typeof this._editorName != "string" && (this._editorName = this.customEditorLabelService.getName(this.resource) ?? Yu(this.labelService.getUriLabel(this.resource))), this._editorName;
  }
  getDescription(t = 1) {
    switch (t) {
      case 0:
        return this.shortDescription;
      case 2:
        return this.longDescription;
      case 1:
      default:
        return this.mediumDescription;
    }
  }
  get shortDescription() {
    return typeof this._shortDescription != "string" && (this._shortDescription = this.labelService.getUriBasenameLabel(Dc(this.resource))), this._shortDescription;
  }
  get mediumDescription() {
    return typeof this._mediumDescription != "string" && (this._mediumDescription = this.labelService.getUriLabel(Dc(this.resource), {
      relative: !0
    })), this._mediumDescription;
  }
  get longDescription() {
    return typeof this._longDescription != "string" && (this._longDescription = this.labelService.getUriLabel(Dc(this.resource))), this._longDescription;
  }
  get shortTitle() {
    return typeof this._shortTitle != "string" && (this._shortTitle = this.getName()), this._shortTitle;
  }
  get mediumTitle() {
    return typeof this._mediumTitle != "string" && (this._mediumTitle = this.labelService.getUriLabel(this.resource, {
      relative: !0
    })), this._mediumTitle;
  }
  get longTitle() {
    return typeof this._longTitle != "string" && (this._longTitle = this.labelService.getUriLabel(this.resource)), this._longTitle;
  }
  getTitle(t) {
    switch (t) {
      case 0:
        return this.shortTitle;
      case 2:
        return this.longTitle;
      default:
      case 1:
        return this.mediumTitle;
    }
  }
  matches(t) {
    return super.matches(t) ? !0 : this === t || t instanceof p9 && this.viewType === t.viewType && Xc(this.resource, t.resource);
  }
  copy() {
    return p9.create(this.instantiationService, this.resource, this.viewType, this.group, {
      customClasses: this.webview.options.customClasses,
      iconPath: this.iconPath
    });
  }
  isReadonly() {
    return this._modelRef ? this._modelRef.object.isReadonly() : this.filesConfigurationService.isReadonly(this.resource);
  }
  isDirty() {
    return this._modelRef ? this._modelRef.object.isDirty() : !!this._defaultDirtyState;
  }
  async save(t, e) {
    if (!this._modelRef) return;
    const n = await this._modelRef.object.saveCustomEditor(e);
    if (n) return Xc(n, this.resource) ? this : {
      resource: n
    };
  }
  async saveAs(t, e) {
    if (!this._modelRef) return;
    const n = this._editorResource,
      i = await this.fileDialogService.pickFileToSave(n, e?.availableFileSystems);
    if (i && (await this._modelRef.object.saveCustomEditorAs(this._editorResource, i, e))) return (await this.rename(t, i))?.editor;
  }
  async revert(t, e) {
    if (this._modelRef) return this._modelRef.object.revert(e);
    this._defaultDirtyState = !1, this._onDidChangeDirty.fire();
  }
  async resolve() {
    if (await super.resolve(), this.isDisposed()) return null;
    if (!this._modelRef) {
      const t = this.capabilities;
      this._modelRef = this._register(Pd(await this.customEditorService.models.tryRetain(this.resource, this.viewType))), this._register(this._modelRef.object.onDidChangeDirty(() => this._onDidChangeDirty.fire())), this._register(this._modelRef.object.onDidChangeReadonly(() => this._onDidChangeCapabilities.fire())), this._untitledDocumentData && (this._defaultDirtyState = !0), this.isDirty() && this._onDidChangeDirty.fire(), this.capabilities !== t && this._onDidChangeCapabilities.fire();
    }
    return null;
  }
  async rename(t, e) {
    return {
      editor: {
        resource: e
      }
    };
  }
  undo() {
    return Pd(this._modelRef), this.undoRedoService.undo(this.resource);
  }
  redo() {
    return Pd(this._modelRef), this.undoRedoService.redo(this.resource);
  }
  onMove(t) {
    this._moveHandler = t;
  }
  transfer(t) {
    if (super.transfer(t)) return t._moveHandler = this._moveHandler, this._moveHandler = void 0, t;
  }
  get backupId() {
    return this._modelRef ? this._modelRef.object.backupId : this._backupId;
  }
  get untitledDocumentData() {
    return this._untitledDocumentData;
  }
  toUntyped() {
    return {
      resource: this.resource,
      options: {
        override: this.viewType
      }
    };
  }
  claim(t, e, n) {
    if (this.doCanMove(e.vscodeWindowId) !== !0) throw fMr(D(5372, null), [Cf({
      id: "openInOriginalWindow",
      label: D(5373, null),
      run: async () => {
        const i = this.editorGroupsService.getPart(this.layoutService.getContainer(Qr(this.webview.container).window));
        this.editorGroupsService.getPart(this.layoutService.getContainer(e.window)).activeGroup.moveEditor(this, i.activeGroup);
      }
    })], {
      forceMessage: !0
    });
    return super.claim(t, e, n);
  }
  canMove(t, e) {
    const n = this.editorGroupsService.getGroup(e);
    if (n) {
      const i = this.doCanMove(n.windowId);
      if (typeof i == "string") return i;
    }
    return super.canMove(t, e);
  }
  doCanMove(t) {
    return this.isModified() && this._modelRef?.object.canHotExit === !1 && Qr(this.webview.container).vscodeWindowId !== t ? D(5374, null, this.getName()) : !0;
  }
};
p9.typeId = "workbench.editors.webviewEditor", p9 = Ae([F(3, Ul), F(4, qrn), F(5, _n), F(6, Kp), F(7, Zzs), F(8, Zy), F(9, N8), F(10, Vr), F(11, gT), F(12, wa), F(13, Td), F(14, KCe)], p9), E(), qt(), Gl(), Rr(), b4(), Pm(), ur(), _d(), kt(), BO(), E(), qt(), Ve(), kt();
var e0E = Qn("IInteractiveDocumentService");
E(), ina(), Ve(), hu(), kt();
var t0E = Qn("IInteractiveHistoryService");
oU(), AIt(), Gqe();