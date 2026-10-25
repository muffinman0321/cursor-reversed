var lqo = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this._delegate = i, this._contextViewService = r, this._keybindingService = s, this._layoutService = o, this._actionLineHeight = 24, this._headerLineHeight = 26, this.cts = this._register(new So()), this.domNode = document.createElement("div"), this.domNode.classList.add("actionList");
    const a = {
      getHeight: c => c.kind === "header" ? this._headerLineHeight : this._actionLineHeight,
      getTemplateId: c => c.kind
    };
    this._list = this._register(new gR(e, this.domNode, a, [new cqo(t, this._keybindingService), new M1b()], {
      keyboardSupport: !1,
      typeNavigationEnabled: !0,
      keyboardNavigationLabelProvider: {
        getKeyboardNavigationLabel: P1b
      },
      accessibilityProvider: {
        getAriaLabel: c => {
          if (c.kind === "action") {
            let l = c.label ? kMp(c?.label) : "";
            return c.disabled && (l = k(1788, null, l, c.disabled)), l;
          }
          return null;
        },
        getWidgetAriaLabel: () => k(1789, null),
        getRole: c => c.kind === "action" ? "option" : "separator",
        getWidgetRole: () => "listbox"
      }
    })), this._list.style(ivt), this._register(this._list.onMouseClick(c => this.onListClick(c))), this._register(this._list.onMouseOver(c => this.onListHover(c))), this._register(this._list.onDidChangeFocus(() => this.onFocus())), this._register(this._list.onDidChangeSelection(c => this.onListSelection(c))), this._allMenuItems = n, this._list.splice(0, this._list.length, this._allMenuItems), this._list.length && this.focusNext();
  }
  focusCondition(e) {
    return !e.disabled && e.kind === "action";
  }
  hide(e) {
    this._delegate.onHide(e), this.cts.cancel(), this._contextViewService.hideContextView();
  }
  layout(e) {
    const t = this._allMenuItems.filter(a => a.kind === "header").length,
      i = this._allMenuItems.length * this._actionLineHeight + t * this._headerLineHeight - t * this._actionLineHeight;
    this._list.layout(i);
    let r = e;
    if (this._allMenuItems.length >= 50) r = 380;else {
      const a = [];
      for (let c = 0; c < this._allMenuItems.length; c++) {
        const l = this.domNode.ownerDocument.getElementById(this._list.getElementID(c));
        l && (l.style.width = "auto", a.push(l));
      }
      try {
        const c = a.map(l => l.getBoundingClientRect().width);
        r = Math.max(...c, e);
      } finally {
        for (const c of a) c.style.width = "";
      }
    }
    const o = Math.min(i, this._layoutService.getContainer(Ii(this.domNode)).clientHeight * .7);
    return this._list.layout(o, r), this.domNode.style.height = `${o}px`, this._list.domFocus(), r;
  }
  focusPrevious() {
    this._list.focusPrevious(1, !0, void 0, this.focusCondition);
    const e = this._list.getFocus();
    e.length > 0 && this._list.reveal(e[0]);
  }
  focusNext() {
    this._list.focusNext(1, !0, void 0, this.focusCondition);
    const e = this._list.getFocus();
    e.length > 0 && this._list.reveal(e[0]);
  }
  acceptSelected(e) {
    const t = this._list.getFocus();
    if (t.length === 0) return;
    const n = t[0],
      i = this._list.element(n);
    if (!this.focusCondition(i)) return;
    const r = e ? new SMp() : new D1b();
    this._list.setSelection([n], r);
  }
  onListSelection(e) {
    if (!e.elements.length) return;
    const t = e.elements[0];
    t.item && this.focusCondition(t) ? this._delegate.onSelect(t.item, e.browserEvent instanceof SMp) : this._list.setSelection([]);
  }
  onFocus() {
    const e = this._list.getFocus();
    if (e.length === 0) return;
    const t = e[0],
      n = this._list.element(t);
    this._delegate.onFocus?.(n.item);
  }
  async onListHover(e) {
    const t = e.element;
    if (t && t.item && this.focusCondition(t)) {
      if (this._delegate.onHover && !t.disabled && t.kind === "action") {
        const n = await this._delegate.onHover(t.item, this.cts.token);
        t.canPreview = n ? n.canPreview : void 0;
      }
      e.index && this._list.splice(e.index, 1, [t]);
    }
    this._list.setFocus(typeof e.index == "number" ? [e.index] : []);
  }
  onListClick(e) {
    e.element && this.focusCondition(e.element) && this._list.setFocus([]);
  }
};
lqo = re([C(4, Mv), C(5, Yr), C(6, kC)], lqo);
function kMp(e) {
  return e.replace(/\r\n|\r|\n/g, " ");
}
ni(), dn(), ka(), Mn(), nt(), oc(), Nt("actionBar.toggledBackground", TYe, k(1790, null));
var IIt = {
    Visible: new Mt("codeActionMenuVisible", !1, k(1791, null))
  },
  GHe = vn("actionWidgetService"),
  xIt = class extends Ee {
    constructor(e, t, n) {
      super(), this._contextViewService = e, this._contextKeyService = t, this._instantiationService = n, this._list = this._register(new on());
    }
    get isVisible() {
      return IIt.Visible.getValue(this._contextKeyService) || !1;
    }
    show(e, t, n, i, r, s, o) {
      const a = IIt.Visible.bindTo(this._contextKeyService),
        c = this._instantiationService.createInstance(lqo, e, t, n, i);
      this._contextViewService.showContextView({
        getAnchor: () => r,
        render: l => (a.set(!0), this._renderWidget(l, c, o ?? [])),
        onHide: l => {
          a.reset(), this._onWidgetClosed(l);
        }
      }, s, !1);
    }
    acceptSelected(e) {
      this._list.value?.acceptSelected(e);
    }
    focusPrevious() {
      this._list?.value?.focusPrevious();
    }
    focusNext() {
      this._list?.value?.focusNext();
    }
    hide(e) {
      this._list.value?.hide(e), this._list.clear();
    }
    clear() {
      this._list.clear();
    }
    _renderWidget(e, t, n) {
      const i = document.createElement("div");
      if (i.classList.add("action-widget"), e.appendChild(i), this._list.value = t, this._list.value) i.appendChild(this._list.value.domNode);else throw new Error("List has no value");
      const r = new We(),
        s = document.createElement("div"),
        o = e.appendChild(s);
      o.classList.add("context-view-block"), r.add(Yt(o, On.MOUSE_DOWN, p => p.stopPropagation()));
      const a = document.createElement("div"),
        c = e.appendChild(a);
      c.classList.add("context-view-pointerBlock"), r.add(Yt(c, On.POINTER_MOVE, () => c.remove())), r.add(Yt(c, On.MOUSE_DOWN, () => c.remove()));
      let l = 0;
      if (n.length) {
        const p = this._createActionBar(".action-widget-action-bar", n);
        p && (i.appendChild(p.getContainer().parentElement), r.add(p), l = p.getContainer().offsetWidth);
      }
      const u = this._list.value?.layout(l);
      i.style.width = `${u}px`;
      const h = r.add(uw(e));
      return r.add(h.onDidBlur(() => this.hide(!0))), r;
    }
    _createActionBar(e, t) {
      if (!t.length) return;
      const n = ze(e),
        i = new pm(n);
      return i.push(t, {
        icon: !1,
        label: !0
      }), i;
    }
    _onWidgetClosed(e) {
      this._list.value?.hide(e);
    }
  };
xIt = re([C(0, Mv), C(1, Tn), C(2, wt)], xIt), un(GHe, xIt, 1);
var nHn = 1100;
Ye(class extends vt {
  constructor() {
    super({
      id: "hideCodeActionWidget",
      title: De(1792, "Hide action widget"),
      precondition: IIt.Visible,
      keybinding: {
        weight: nHn,
        primary: ve.Escape,
        secondary: [Me.Shift | ve.Escape]
      }
    });
  }
  run(e) {
    e.get(GHe).hide(!0);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "selectPrevCodeAction",
      title: De(1793, "Select previous action"),
      precondition: IIt.Visible,
      keybinding: {
        weight: nHn,
        primary: ve.UpArrow,
        secondary: [Me.CtrlCmd | ve.UpArrow],
        mac: {
          primary: ve.UpArrow,
          secondary: [Me.CtrlCmd | ve.UpArrow, Me.WinCtrl | ve.KeyP]
        }
      }
    });
  }
  run(e) {
    const t = e.get(GHe);
    t instanceof xIt && t.focusPrevious();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "selectNextCodeAction",
      title: De(1794, "Select next action"),
      precondition: IIt.Visible,
      keybinding: {
        weight: nHn,
        primary: ve.DownArrow,
        secondary: [Me.CtrlCmd | ve.DownArrow],
        mac: {
          primary: ve.DownArrow,
          secondary: [Me.CtrlCmd | ve.DownArrow, Me.WinCtrl | ve.KeyN]
        }
      }
    });
  }
  run(e) {
    const t = e.get(GHe);
    t instanceof xIt && t.focusNext();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: bMp,
      title: De(1795, "Accept selected action"),
      precondition: IIt.Visible,
      keybinding: {
        weight: nHn,
        primary: ve.Enter,
        secondary: [Me.CtrlCmd | ve.Period]
      }
    });
  }
  run(e) {
    const t = e.get(GHe);
    t instanceof xIt && t.acceptSelected();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: yMp,
      title: De(1796, "Preview selected action"),
      precondition: IIt.Visible,
      keybinding: {
        weight: nHn,
        primary: Me.CtrlCmd | ve.Enter
      }
    });
  }
  run(e) {
    const t = e.get(GHe);
    t instanceof xIt && t.acceptSelected(!0);
  }
}), dn(), nt(), ao(), tr(), wve();
var iHn = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(), this.typeId = e, this.editor = t, this.showCommand = i, this.range = r, this.edits = s, this.onSelectNewEdit = o, this.additionalActions = a, this._keybindingService = u, this._actionWidgetService = h, this.allowEditorOverflow = !0, this.suppressMouseDown = !0, this._editSession = c ? this._register(c.take()) : void 0, this.create(), this.visibleContext = n.bindTo(l), this.visibleContext.set(!0), this._register(en(() => this.visibleContext.reset())), this.editor.addContentWidget(this), this.editor.layoutContentWidget(this), this._register(en(() => this.editor.removeContentWidget(this))), this._register(this.editor.onDidChangeCursorPosition(p => {
      this.dispose();
    })), this._register(It.runAndSubscribe(u.onDidUpdateKeybindings, () => {
      this._updateButtonTitle();
    }));
  }
  _updateButtonTitle() {
    const e = this._keybindingService.lookupKeybinding(this.showCommand.id)?.getLabel();
    this.button.element.title = this.showCommand.label + (e ? ` (${e})` : "");
  }
  create() {
    this.domNode = ze(".post-edit-widget"), this.button = this._register(new Kx(this.domNode, {
      supportIcons: !0
    })), this.button.label = "$(insert)", this._register(Yt(this.domNode, On.CLICK, () => this.showSelector()));
  }
  getId() {
    return iHn.baseId + "." + this.typeId;
  }
  getDomNode() {
    return this.domNode;
  }
  getPosition() {
    return {
      position: this.range.getEndPosition(),
      preference: [2]
    };
  }
  showSelector() {
    const e = Nk(this.button.element),
      t = {
        x: e.left + e.width,
        y: e.top + e.height
      };
    this._actionWidgetService.show("postEditWidget", !1, this.edits.allEdits.map((n, i) => ({
      kind: "action",
      item: n,
      label: n.title,
      disabled: !1,
      canPreview: !1,
      group: {
        title: "",
        icon: Ft.fromId(i === this.edits.activeEditIndex ? Oe.check.id : Oe.blank.id)
      }
    })), {
      onHide: () => {
        this.editor.focus();
      },
      onSelect: n => {
        this._actionWidgetService.hide(!1);
        const i = this.edits.allEdits.findIndex(r => r === n);
        if (i !== this.edits.activeEditIndex) return this.onSelectNewEdit(i, this._editSession?.take());
      }
    }, t, this.editor.getDomNode() ?? void 0, this.additionalActions);
  }
};
iHn.baseId = "editor.widget.postEditWidget", iHn = re([C(9, Tn), C(10, Yr), C(11, GHe)], iHn);
var wgr = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this._id = e, this._editor = t, this._visibleContext = n, this._showCommand = i, this._getAdditionalActions = r, this._instantiationService = s, this._bulkEditService = o, this._notificationService = a, this._currentWidget = this._register(new on()), this._register(It.any(t.onDidChangeModel, t.onDidChangeModelContent)(() => this.clear()));
  }
  async applyEditAndShowIfNeeded(e, t, n, i, r, s) {
    if (!e.length || !this._editor.hasModel()) return;
    const o = this._editor.getModel(),
      a = t.allEdits.at(t.activeEditIndex);
    if (!a) return;
    const c = async (y, w) => {
        try {
          this.clear();
          const E = this._editor.getModel();
          if (!E) return;
          await E.undo(), await this.applyEditAndShowIfNeeded(e, {
            activeEditIndex: y,
            allEdits: t.allEdits
          }, n, i, r, w);
        } finally {
          w?.dispose();
        }
      },
      l = (y, w) => {
        Ia(y) || (this._notificationService.error(w), n && this.show(e[0], t, c, s));
      },
      u = new zMe(this._editor, 3, void 0, r);
    let h;
    try {
      h = await BP(i(a, u.token), u.token);
    } catch (y) {
      return l(y, k(1073, null, a.title, Rg(y)));
    } finally {
      u.dispose();
    }
    if (r.isCancellationRequested) return;
    const p = gMp(o.uri, e, h),
      g = e[0],
      f = o.deltaDecorations([], [{
        range: g,
        options: {
          description: "paste-line-suffix",
          stickiness: 0
        }
      }]);
    this._editor.focus();
    let v, b;
    try {
      v = await this._bulkEditService.apply(p, {
        editor: this._editor,
        token: r
      }), b = o.getDecorationRange(f[0]);
    } catch (y) {
      return l(y, k(1074, null, a.title, Rg(y)));
    } finally {
      o.deltaDecorations(f, []);
    }
    r.isCancellationRequested || n && v.isApplied && t.allEdits.length > 1 && this.show(b ?? g, t, c, s);
  }
  show(e, t, n, i) {
    this.clear(), this._editor.hasModel() && (this._currentWidget.value = this._instantiationService.createInstance(iHn, this._id, this._editor, this._visibleContext, this._showCommand, e, t, n, this._getAdditionalActions(), i));
  }
  clear() {
    this._currentWidget.clear();
  }
  tryShowSelector() {
    this._currentWidget.value?.showSelector();
  }
};
wgr = re([C(5, wt), C(6, wL), C(7, pi)], wgr), lse();
var wMp = "editor.changePasteType",
  uqo = "editor.pasteAs.preferences",
  dqo = new Mt("pasteWidgetVisible", !1, k(1053, null)),
  hqo = "application/vnd.code.copymetadata",
  CL = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(), this._bulkEditService = n, this._clipboardService = i, this._commandService = r, this._configService = s, this._languageFeaturesService = o, this._quickInputService = a, this._progressService = c, this._tooltipService = l, this._uiOverlayService = u, this._editor = e;
      const h = e.getContainerDomNode();
      this._register(Yt(h, "copy", p => this.handleCopy(p))), this._register(Yt(h, "cut", p => this.handleCopy(p))), this._register(Yt(h, "paste", p => this.handlePaste(p), !0)), this._pasteProgressManager = this._register(new kgr("pasteIntoEditor", e, t)), this._postPasteWidgetManager = this._register(t.createInstance(wgr, "pasteIntoEditor", e, dqo, {
        id: wMp,
        label: k(1054, null)
      }, () => CL._configureDefaultAction ? [CL._configureDefaultAction] : []));
    }
    static get(e) {
      return e.getContribution(CL.ID);
    }
    static setConfigureDefaultAction(e) {
      CL._configureDefaultAction = e;
    }
    changePasteType() {
      this._postPasteWidgetManager.tryShowSelector();
    }
    pasteAs(e) {
      this._editor.focus();
      try {
        this._pasteAsActionContext = {
          preferred: e
        }, this._commandService.executeCommand("editor.action.clipboardPasteAction");
      } finally {
        this._pasteAsActionContext = void 0;
      }
    }
    clearWidgets() {
      this._postPasteWidgetManager.clear();
    }
    isPasteAsEnabled() {
      return this._editor.getOption(89).enabled;
    }
    async finishedPaste() {
      await this._currentPasteOperation;
    }
    handleCopy(e) {
      if (this._editor.isChatCodeblock === !0 ? this._tooltipService.registerEvent("chat.copy.codeblock.manual") : this._editor.isSimpleWidget === !1 && this._tooltipService.registerEvent("editor.copy.non_vim_mode"), !this._editor.hasTextFocus() || (this._clipboardService.clearInternalState?.(), !e.clipboardData)) return;
      const t = this._editor.getModel(),
        n = this._editor.getSelections();
      if (!t || !n?.length) return;
      const i = this._editor.getOption(38);
      let r = n;
      const s = n.length === 1 && n[0].isEmpty();
      if (s) {
        if (!i) return;
        r = [new _t(r[0].startLineNumber, 1, r[0].startLineNumber, 1 + t.getLineLength(r[0].startLineNumber))];
      }
      const o = this._editor._getViewModel()?.getPlainTextToCopy(n, i, Ho),
        a = Array.isArray(o) ? o : null;
      if (this._uiOverlayService.lastCopyData = {
        text: Array.isArray(o) ? o.join(`
`) : o ?? "",
        range: {
          selectionStartLineNumber: r[0].startLineNumber,
          selectionStartColumn: r[0].startColumn,
          positionLineNumber: r[0].endLineNumber,
          positionColumn: r[0].endColumn
        },
        languageId: t?.getLanguageIdAtPosition(r[0].startLineNumber, r[0].startColumn) ?? "",
        uri: t.uri
      }, !this.isPasteAsEnabled()) return;
      const c = {
          multicursorText: a,
          pasteOnNewLine: s,
          mode: null
        },
        l = this._languageFeaturesService.documentPasteEditProvider.ordered(t).filter(f => !!f.prepareDocumentPaste);
      if (!l.length) {
        this.setCopyMetadata(e.clipboardData, {
          defaultPastePayload: c
        });
        return;
      }
      const u = aMp(e.clipboardData),
        h = l.flatMap(f => f.copyMimeTypes ?? []),
        p = zn();
      this.setCopyMetadata(e.clipboardData, {
        id: p,
        providerCopyMimeTypes: h,
        defaultPastePayload: c
      });
      const g = l.map(f => ({
        providerMimeTypes: f.copyMimeTypes,
        operation: Vb(v => f.prepareDocumentPaste(t, r, u, v).catch(b => {
          console.error(b);
        }))
      }));
      CL._currentCopyOperation?.operations.forEach(f => f.operation.cancel()), CL._currentCopyOperation = {
        handle: p,
        operations: g
      };
    }
    async handlePaste(e) {
      if (!e.clipboardData || !this._editor.hasTextFocus()) return;
      y2.get(this._editor)?.closeMessage(), this._currentPasteOperation?.cancel(), this._currentPasteOperation = void 0;
      const t = this._editor.getModel(),
        n = this._editor.getSelections();
      if (!n?.length || !t || this._editor.getOption(96) || !this.isPasteAsEnabled() && !this._pasteAsActionContext) return;
      const i = this.fetchCopyMetadata(e),
        r = vgr(e.clipboardData);
      r.delete(hqo);
      const s = Array.from(e.clipboardData.files).map(c => c.type),
        o = [...e.clipboardData.types, ...s, ...(i?.providerCopyMimeTypes ?? []), ab.uriList],
        a = this._languageFeaturesService.documentPasteEditProvider.ordered(t).filter(c => {
          const l = this._pasteAsActionContext?.preferred;
          return l && !this.providerMatchesPreference(c, l) ? !1 : c.pasteMimeTypes?.some(u => sMp(u, o));
        });
      if (!a.length) {
        this._pasteAsActionContext?.preferred && (this.showPasteAsNoEditMessage(n, this._pasteAsActionContext.preferred), e.preventDefault(), e.stopImmediatePropagation());
        return;
      }
      e.preventDefault(), e.stopImmediatePropagation(), !this._editor.isSimpleWidget && !this._editor.isChatCodeblock && this._tooltipService.registerEvent("editor.paste"), this._pasteAsActionContext ? this.showPasteAsPick(this._pasteAsActionContext.preferred, a, n, r, i) : this.doPasteInline(a, n, r, i, e);
    }
    showPasteAsNoEditMessage(e, t) {
      const n = "only" in t ? t.only.value : "preferences" in t ? t.preferences.length ? t.preferences.map(i => i.value).join(", ") : k(1055, null) : t.providerId;
      y2.get(this._editor)?.showMessage(k(1056, null, n), e[0].getStartPosition());
    }
    doPasteInline(e, t, n, i, r) {
      const s = this._editor;
      if (!s.hasModel()) return;
      const o = new zMe(s, 3, void 0),
        a = Vb(async c => {
          const l = this._editor;
          if (!l.hasModel()) return;
          const u = l.getModel(),
            h = new We(),
            p = h.add(new So(c)),
            g = h.add(o.token.onCancellationRequested(() => p.cancel())),
            f = p.token;
          try {
            if (await this.mergeInDataFromCopy(e, n, i, f), f.isCancellationRequested) return;
            const v = e.filter(w => this.isSupportedPasteProvider(w, n));
            if (!v.length || v.length === 1 && v[0] instanceof eHn) return this.applyDefaultPasteHandler(n, i, f, r);
            const b = {
                triggerKind: Cyn.Automatic
              },
              y = await vV(this.getPasteEdits(v, n, u, t, b, f), h);
            if (f.isCancellationRequested) return;
            if (y.edits.length === 1 && y.edits[0].provider instanceof eHn) return this.applyDefaultPasteHandler(n, i, f, r);
            if (y.edits.length) {
              const w = l.getOption(89).showPasteSelector === "afterPaste";
              return h.delete(g), await this._postPasteWidgetManager.applyEditAndShowIfNeeded(t, {
                activeEditIndex: this.getInitialActiveEditIndex(u, y.edits),
                allEdits: y.edits
              }, w, async (E, x) => {
                if (!E.provider.resolveDocumentPasteEdit) return E;
                const A = E.provider.resolveDocumentPasteEdit(E, x),
                  M = new $p(),
                  D = await this._pasteProgressManager.showWhile(t[0].getEndPosition(), k(1057, null, E.title), Pk(Promise.race([M.p, A]), x), {
                    cancel: () => M.cancel()
                  }, 0);
                return D && (E.insertText = D.insertText, E.additionalEdit = D.additionalEdit), E;
              }, f, y);
            }
            await this.applyDefaultPasteHandler(n, i, f, r);
          } finally {
            h.dispose(), this._currentPasteOperation === a && (this._currentPasteOperation = void 0);
          }
        });
      this._pasteProgressManager.showWhile(t[0].getEndPosition(), k(1058, null), a, {
        cancel: async () => {
          try {
            if (a.cancel(), o.token.isCancellationRequested) return;
            await this.applyDefaultPasteHandler(n, i, o.token, r);
          } finally {
            o.dispose();
          }
        }
      }).then(() => {
        o.dispose();
      }), this._currentPasteOperation = a;
    }
    showPasteAsPick(e, t, n, i, r) {
      const s = Vb(async o => {
        const a = this._editor;
        if (!a.hasModel()) return;
        const c = a.getModel(),
          l = new We(),
          u = l.add(new zMe(a, 3, void 0, o));
        try {
          if (await this.mergeInDataFromCopy(t, i, r, u.token), u.token.isCancellationRequested) return;
          let h = t.filter(y => this.isSupportedPasteProvider(y, i, e));
          e && (h = h.filter(y => this.providerMatchesPreference(y, e)));
          const p = {
              triggerKind: Cyn.PasteAs,
              only: e && "only" in e ? e.only : void 0
            },
            g = await vV(this.getPasteEdits(h, i, c, n, p, u.token), l);
          if (u.token.isCancellationRequested) return;
          let f = g.edits;
          if (e && (f = f.filter(y => "only" in e ? e.only.contains(y.kind) : "preferences" in e ? e.preferences.some(w => w.contains(y.kind)) : e.providerId === y.provider.id)), !f.length) {
            e && this.showPasteAsNoEditMessage(n, e);
            return;
          }
          let v;
          if (e) v = f.at(0);else {
            const y = {
                id: "editor.pasteAs.default",
                label: k(1059, null),
                edit: void 0
              },
              w = await this._quickInputService.pick([...f.map(E => ({
                label: E.title,
                description: E.kind?.value,
                edit: E
              })), ...(CL._configureDefaultAction ? [{
                type: "separator"
              }, {
                label: CL._configureDefaultAction.label,
                edit: void 0
              }] : [])], {
                placeHolder: k(1060, null)
              });
            if (w === y) {
              CL._configureDefaultAction?.run();
              return;
            }
            v = w?.edit;
          }
          if (!v) return;
          const b = gMp(c.uri, n, v);
          await this._bulkEditService.apply(b, {
            editor: this._editor
          });
        } finally {
          l.dispose(), this._currentPasteOperation === s && (this._currentPasteOperation = void 0);
        }
      });
      this._progressService.withProgress({
        location: 10,
        title: k(1061, null)
      }, () => s);
    }
    setCopyMetadata(e, t) {
      e.setData(hqo, JSON.stringify(t));
    }
    fetchCopyMetadata(e) {
      if (!e.clipboardData) return;
      const t = e.clipboardData.getData(hqo);
      if (t) try {
        return JSON.parse(t);
      } catch {
        return;
      }
      const [n, i] = l5t.getTextData(e.clipboardData);
      if (i) return {
        defaultPastePayload: {
          mode: i.mode,
          multicursorText: i.multicursorText ?? null,
          pasteOnNewLine: !!i.isFromEmptySelection
        }
      };
    }
    async mergeInDataFromCopy(e, t, n, i) {
      if (n?.id && CL._currentCopyOperation?.handle === n.id) {
        const r = CL._currentCopyOperation.operations.filter(o => e.some(a => a.pasteMimeTypes.some(c => sMp(c, o.providerMimeTypes)))).map(o => o.operation),
          s = await Promise.all(r);
        if (i.isCancellationRequested) return;
        for (const o of s.reverse()) if (o) for (const [a, c] of o) t.replace(a, c);
      }
      if (!t.has(ab.uriList)) {
        const r = await this._clipboardService.readResources();
        if (i.isCancellationRequested) return;
        r.length && t.append(ab.uriList, Q$n(HHe.create(r)));
      }
    }
    async getPasteEdits(e, t, n, i, r, s) {
      const o = new We(),
        a = await Pk(Promise.all(e.map(async l => {
          try {
            const u = await l.provideDocumentPasteEdits?.(n, i, t, r, s);
            if (o.isDisposed) {
              u?.dispose();
              return;
            }
            return u && o.add(u), u?.edits?.map(h => ({
              ...h,
              provider: l
            }));
          } catch (u) {
            Ia(u) || console.error(u);
            return;
          }
        })), s),
        c = id(a ?? []).flat().filter(l => !r.only || r.only.contains(l.kind));
      return new x1b(fMp(c), o);
    }
    async applyDefaultPasteHandler(e, t, n, i) {
      const s = (await (e.get(ab.text) ?? e.get("text"))?.asString()) ?? "";
      if (n.isCancellationRequested) return;
      const o = {
        clipboardEvent: i,
        text: s,
        pasteOnNewLine: t?.defaultPastePayload.pasteOnNewLine ?? !1,
        multicursorText: t?.defaultPastePayload.multicursorText ?? null,
        mode: null
      };
      this._editor.trigger("keyboard", "paste", o);
    }
    isSupportedPasteProvider(e, t, n) {
      return e.pasteMimeTypes?.some(i => t.matches(i)) ? !n || this.providerMatchesPreference(e, n) : !1;
    }
    providerMatchesPreference(e, t) {
      return "only" in t ? e.providedPasteEditKinds.some(n => t.only.contains(n)) : "preferences" in t ? t.preferences.some(n => t.preferences.some(i => i.contains(n))) : e.id === t.providerId;
    }
    getInitialActiveEditIndex(e, t) {
      const n = this._configService.getValue(uqo, {
        resource: e.uri
      });
      for (const i of Array.isArray(n) ? n : []) {
        const r = new Ck(i),
          s = t.findIndex(o => r.contains(o.kind));
        if (s >= 0) return s;
      }
      return 0;
    }
  };
CL.ID = "editor.contrib.copyPasteActionController", CL = re([C(1, wt), C(2, wL), C(3, Fu), C(4, Wn), C(5, qt), C(6, sl), C(7, Vs), C(8, Om), C(9, EY), C(10, m1)], CL);
var AIt = "9_cutcopypaste",
  L1b = rb || document.queryCommandSupported && document.queryCommandSupported("cut"),
  CMp = rb || document.queryCommandSupported && document.queryCommandSupported("copy"),
  N1b = typeof navigator.clipboard > "u" || w5 ? document.queryCommandSupported && document.queryCommandSupported("paste") : !0;
function pqo(e) {
  return e.register(), e;
}
var jst = L1b ? pqo(new C9e({
    id: "editor.action.clipboardCutAction",
    precondition: void 0,
    kbOpts: rb ? {
      primary: Me.CtrlCmd | ve.KeyX,
      win: {
        primary: Me.CtrlCmd | ve.KeyX,
        secondary: [Me.Shift | ve.Delete]
      },
      weight: 100
    } : void 0,
    menuOpts: [{
      menuId: Le.MenubarEditMenu,
      group: "2_ccp",
      title: k(948, null),
      order: 1
    }, {
      menuId: Le.EditorContext,
      group: AIt,
      title: k(949, null),
      when: mn.writable,
      order: 1
    }, {
      menuId: Le.CommandPalette,
      group: "",
      title: k(950, null),
      order: 1
    }, {
      menuId: Le.SimpleEditorContext,
      group: AIt,
      title: k(951, null),
      when: mn.writable,
      order: 1
    }]
  })) : void 0,
  Vst = CMp ? pqo(new C9e({
    id: "editor.action.clipboardCopyAction",
    precondition: void 0,
    kbOpts: rb ? {
      primary: Me.CtrlCmd | ve.KeyC,
      win: {
        primary: Me.CtrlCmd | ve.KeyC,
        secondary: [Me.CtrlCmd | ve.Insert]
      },
      weight: 100
    } : void 0,
    menuOpts: [{
      menuId: Le.MenubarEditMenu,
      group: "2_ccp",
      title: k(952, null),
      order: 2
    }, {
      menuId: Le.EditorContext,
      group: AIt,
      title: k(953, null),
      order: 2
    }, {
      menuId: Le.CommandPalette,
      group: "",
      title: k(954, null),
      order: 1
    }, {
      menuId: Le.SimpleEditorContext,
      group: AIt,
      title: k(955, null),
      order: 2
    }]
  })) : void 0;
Fn.appendMenuItem(Le.MenubarEditMenu, {
  submenu: Le.MenubarCopy,
  title: De(960, "Copy As"),
  group: "2_ccp",
  order: 3
}), Fn.appendMenuItem(Le.EditorContext, {
  submenu: Le.EditorContextCopy,
  title: De(961, "Copy As"),
  group: AIt,
  order: 3
}), Fn.appendMenuItem(Le.EditorContext, {
  submenu: Le.EditorContextShare,
  title: De(962, "Share"),
  group: "11_share",
  order: -1,
  when: he.and(he.notEquals("resourceScheme", "output"), mn.editorTextFocus)
}), Fn.appendMenuItem(Le.ExplorerContext, {
  submenu: Le.ExplorerContextShare,
  title: De(963, "Share"),
  group: "11_share",
  order: -1
});
var z2e = N1b ? pqo(new C9e({
    id: "editor.action.clipboardPasteAction",
    precondition: void 0,
    kbOpts: rb ? {
      primary: Me.CtrlCmd | ve.KeyV,
      win: {
        primary: Me.CtrlCmd | ve.KeyV,
        secondary: [Me.Shift | ve.Insert]
      },
      linux: {
        primary: Me.CtrlCmd | ve.KeyV,
        secondary: [Me.Shift | ve.Insert]
      },
      weight: 100
    } : void 0,
    menuOpts: [{
      menuId: Le.MenubarEditMenu,
      group: "2_ccp",
      title: k(956, null),
      order: 4
    }, {
      menuId: Le.EditorContext,
      group: AIt,
      title: k(957, null),
      when: mn.writable,
      order: 4
    }, {
      menuId: Le.CommandPalette,
      group: "",
      title: k(958, null),
      order: 1
    }, {
      menuId: Le.SimpleEditorContext,
      group: AIt,
      title: k(959, null),
      when: mn.writable,
      order: 4
    }]
  })) : void 0,
  O1b = class extends Ka {
    constructor() {
      super({
        id: "editor.action.clipboardCopyWithSyntaxHighlightingAction",
        label: De(964, "Copy with Syntax Highlighting"),
        precondition: void 0,
        kbOpts: {
          kbExpr: mn.textInputFocus,
          primary: 0,
          weight: 100
        }
      });
    }
    run(e, t) {
      !t.hasModel() || !t.getOption(38) && t.getSelection().isEmpty() || (WCi.forceCopyWithSyntaxHighlighting = !0, t.focus(), t.getContainerDomNode().ownerDocument.execCommand("copy"), WCi.forceCopyWithSyntaxHighlighting = !1);
    }
  };
function TMp(e, t) {
  e && (e.addImplementation(1e4, "code-editor", (n, i) => {
    const r = n.get(ic).getFocusedCodeEditor();
    if (r && r.hasTextFocus()) {
      const s = r.getOption(38),
        o = r.getSelection();
      return o && o.isEmpty() && !s || (r.getOption(157) && t === "cut" ? (r.getContainerDomNode().ownerDocument.execCommand("copy"), r.trigger(void 0, "cut", void 0)) : r.getContainerDomNode().ownerDocument.execCommand(t)), !0;
    }
    return !1;
  }), e.addImplementation(0, "generic-dom", (n, i) => (_C().execCommand(t), !0)));
}
TMp(jst, "cut"), TMp(Vst, "copy"), z2e && (z2e.addImplementation(1e4, "code-editor", (e, t) => {
  const n = e.get(ic),
    i = e.get(Fu),
    r = n.getFocusedCodeEditor();
  if (r && r.hasModel() && r.hasTextFocus()) {
    let s;
    if (r.getOption(157)) {
      const a = mus.get(r.getId());
      a ? s = a.executePaste() : s = !1;
    } else s = r.getContainerDomNode().ownerDocument.execCommand("paste");
    return s ? CL.get(r)?.finishedPaste() ?? Promise.resolve() : Fl ? (async () => {
      const a = await i.readText();
      if (a !== "") {
        const c = c5t.INSTANCE.get(a);
        let l = !1,
          u = null,
          h = null;
        c && (l = r.getOption(38) && !!c.isFromEmptySelection, u = typeof c.multicursorText < "u" ? c.multicursorText : null, h = c.mode), r.trigger("keyboard", "paste", {
          text: a,
          pasteOnNewLine: l,
          multicursorText: u,
          mode: h
        });
      }
    })() : !0;
  }
  return !1;
}), z2e.addImplementation(0, "generic-dom", (e, t) => (_C().execCommand("paste"), !0))), CMp && vo(O1b), I(), Cc(), I(), Gtl(), d1(), gwi(), ut(), _h(), pr();