var xVE = Xa("breadcrumb-separator", yt.chevronRight, D(3338, null)),
  $w = class {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
      this._options = e, this._editorGroup = n, this._contextKeyService = i, this._contextViewService = r, this._instantiationService = s, this._quickInputService = o, this._fileService = a, this._editorService = l, this._labelService = c, this._disposables = new Pt(), this._breadcrumbsDisposables = new Pt(), this._model = new ei(), this._breadcrumbsPickerShowing = !1, this._onDidVisibilityChange = this._disposables.add(new Ze()), this.domNode = document.createElement("div"), this.domNode.classList.add("breadcrumbs-control"), gr(t, this.domNode), this._cfUseQuickPick = kpt.UseQuickPick.bindTo(u), this._cfShowIcons = kpt.Icons.bindTo(u), this._cfTitleScrollbarSizing = kpt.TitleScrollbarSizing.bindTo(u), this._labels = this._instantiationService.createInstance(kct, uDn);
      const h = this._cfTitleScrollbarSizing.getValue() ?? "default",
        p = e.widgetStyles ?? Mea;
      this._widget = new SVE(this.domNode, $w.SCROLLBAR_SIZES[h], xVE, p), this._widget.onDidSelectItem(this._onSelectEvent, this, this._disposables), this._widget.onDidFocusItem(this._onFocusEvent, this, this._disposables), this._widget.onDidChangeFocus(this._updateCkBreadcrumbsActive, this, this._disposables), this._ckBreadcrumbsPossible = $w.CK_BreadcrumbsPossible.bindTo(this._contextKeyService), this._ckBreadcrumbsVisible = $w.CK_BreadcrumbsVisible.bindTo(this._contextKeyService), this._ckBreadcrumbsActive = $w.CK_BreadcrumbsActive.bindTo(this._contextKeyService), this._hoverDelegate = m2("mouse"), this._disposables.add(d.register(this._editorGroup.id, this._widget)), this.hide();
    }
    get onDidVisibilityChange() {
      return this._onDidVisibilityChange.event;
    }
    dispose() {
      this._disposables.dispose(), this._breadcrumbsDisposables.dispose(), this._model.dispose(), this._ckBreadcrumbsPossible.reset(), this._ckBreadcrumbsVisible.reset(), this._ckBreadcrumbsActive.reset(), this._cfUseQuickPick.dispose(), this._cfShowIcons.dispose(), this._cfTitleScrollbarSizing.dispose(), this._widget.dispose(), this._labels.dispose(), this.domNode.remove();
    }
    get model() {
      return this._model.value;
    }
    layout(t) {
      const e = this.domNode.clientWidth || t?.width || 0,
        n = t?.height ?? $w.HEIGHT;
      this._widget.layout(new ed(e, n));
    }
    isHidden() {
      return this.domNode.classList.contains("hidden");
    }
    hide() {
      const t = this.isHidden();
      this._breadcrumbsDisposables.clear(), this._ckBreadcrumbsVisible.set(!1), this.domNode.classList.toggle("hidden", !0), t || this._onDidVisibilityChange.fire();
    }
    show() {
      const t = this.isHidden();
      this._ckBreadcrumbsVisible.set(!0), this.domNode.classList.toggle("hidden", !1), t && this._onDidVisibilityChange.fire();
    }
    revealLast() {
      this._widget.revealLast();
    }
    update() {
      this._breadcrumbsDisposables.clear();
      const t = $m.getCanonicalUri(this._editorGroup.activeEditor, {
          supportSideBySide: Mm.PRIMARY
        }),
        e = this.isHidden();
      if (!t || !this._fileService.hasProvider(t)) return this._ckBreadcrumbsPossible.set(!1), e ? !1 : (this.hide(), !0);
      const n = $m.getOriginalUri(this._editorGroup.activeEditor, {
        supportSideBySide: Mm.PRIMARY
      });
      this.show(), this._ckBreadcrumbsPossible.set(!0);
      const i = this._instantiationService.createInstance(n$c, n ?? t, this._editorGroup.activeEditorPane);
      this._model.value = i, this.domNode.classList.toggle("backslash-path", this._labelService.getSeparator(t.scheme, t.authority) === "\\");
      const r = () => {
          this.domNode.classList.toggle("relative-path", i.isRelative());
          const c = this._cfShowIcons.getValue(),
            u = {
              ...this._options,
              showFileIcons: this._options.showFileIcons && c,
              showSymbolIcons: this._options.showSymbolIcons && c
            },
            d = i.getElements().map(h => h instanceof oYs ? this._instantiationService.createInstance(vVi, i, h, u, this._labels, this._hoverDelegate) : this._instantiationService.createInstance(LUn, i, h, u));
          d.length === 0 ? (this._widget.setEnabled(!1), this._widget.setItems([new class extends t$c {
            render(h) {
              h.innerText = D(3342, null);
            }
            equals(h) {
              return h === this;
            }
            dispose() {}
          }()])) : (this._widget.setEnabled(!0), this._widget.setItems(d), this._widget.reveal(d[d.length - 1]));
        },
        s = i.onDidUpdate(r),
        o = this._cfShowIcons.onDidChange(r);
      r(), this._breadcrumbsDisposables.clear(), this._breadcrumbsDisposables.add(s), this._breadcrumbsDisposables.add(On(() => this._model.clear())), this._breadcrumbsDisposables.add(o), this._breadcrumbsDisposables.add(On(() => this._widget.setItems([])));
      const a = () => {
        const c = this._cfTitleScrollbarSizing.getValue() ?? "default";
        this._widget.setHorizontalScrollbarSize($w.SCROLLBAR_SIZES[c]);
      };
      a();
      const l = this._cfTitleScrollbarSizing.onDidChange(a);
      return this._breadcrumbsDisposables.add(l), this._breadcrumbsDisposables.add({
        dispose: () => {
          this._breadcrumbsPickerShowing && this._contextViewService.hideContextView({
            source: this
          });
        }
      }), e !== this.isHidden();
    }
    _onFocusEvent(t) {
      t.item && this._breadcrumbsPickerShowing && (this._breadcrumbsPickerIgnoreOnceItem = void 0, this._widget.setSelection(t.item));
    }
    _onSelectEvent(t) {
      if (!t.item) return;
      if (t.item === this._breadcrumbsPickerIgnoreOnceItem) {
        this._breadcrumbsPickerIgnoreOnceItem = void 0, this._widget.setFocused(void 0), this._widget.setSelection(void 0);
        return;
      }
      const e = t.item,
        n = e instanceof LUn ? this._liveOutlineElement(e) : e.element;
      this._editorGroup.focus();
      const i = this._getEditorGroup(t.payload);
      if (i !== void 0) {
        this._widget.setFocused(void 0), this._widget.setSelection(void 0), this._revealInEditor(t, n, i);
        return;
      }
      if (this._cfUseQuickPick.getValue()) {
        this._widget.setFocused(void 0), this._widget.setSelection(void 0), this._quickInputService.quickAccess.show(n instanceof aYs ? "@" : "");
        return;
      }
      let r, s;
      this._contextViewService.showContextView({
        render: o => {
          t.item instanceof vVi ? r = this._instantiationService.createInstance(o$c, o, t.item.model.resource) : t.item instanceof LUn && (r = this._instantiationService.createInstance(IVE, o, t.item.model.resource));
          const a = r.onWillPickElement(() => this._contextViewService.hideContextView({
              source: this,
              didPick: !0
            })),
            l = Rnt.getInstance(Qr(this.domNode)).onDidChange(() => this._contextViewService.hideContextView({
              source: this
            })),
            c = U3(o),
            u = c.onDidBlur(() => {
              this._breadcrumbsPickerIgnoreOnceItem = this._widget.isDOMFocused() ? t.item : void 0, this._contextViewService.hideContextView({
                source: this
              });
            });
          return this._breadcrumbsPickerShowing = !0, this._updateCkBreadcrumbsActive(), bS(r, a, l, c, u);
        },
        getAnchor: () => {
          if (!s) {
            const o = Qr(this.domNode),
              a = o.innerWidth - 8;
            let l = Math.min(o.innerHeight * .7, 300);
            const c = Math.min(a, Math.max(240, a / 4.17)),
              u = 8;
            let d;
            const h = Ox(t.node.firstChild),
              p = h.top + h.height + u;
            p + l >= o.innerHeight && (l = o.innerHeight - p - 30);
            let f = h.left;
            if (f + c >= a && (f = a - c), t.payload instanceof rT) {
              const g = c - 2 * u;
              d = t.payload.posx - f, d > g && (f = Math.min(a - c, f + d - g), d = g);
            } else d = h.left + h.width * .3 - f;
            r.show(n, l, c, u, Math.max(0, d)), s = {
              x: f,
              y: p
            };
          }
          return s;
        },
        onHide: o => {
          o?.didPick || r.restoreViewState(), this._breadcrumbsPickerShowing = !1, this._updateCkBreadcrumbsActive(), o?.source === this && (this._widget.setFocused(void 0), this._widget.setSelection(void 0)), r.dispose();
        }
      });
    }
    _updateCkBreadcrumbsActive() {
      const t = this._widget.isDOMFocused() || this._breadcrumbsPickerShowing;
      this._ckBreadcrumbsActive.set(t);
    }
    _liveOutlineElement(t) {
      return t.model.getElements().find(e => e instanceof aYs && Fwb(e, t.element)) ?? t.element;
    }
    async _revealInEditor(t, e, n, i = !1) {
      if (e instanceof oYs) {
        if (e.kind === Ek.FILE) await this._editorService.openEditor({
          resource: e.uri,
          options: {
            pinned: i
          }
        }, n);else {
          const r = this._widget.getItems(),
            s = r.indexOf(t.item);
          this._widget.setFocused(r[s + 1]), this._widget.setSelection(r[s + 1], $w.Payload_Pick);
        }
      } else e.outline.reveal(e, {
        pinned: i
      }, n === _2, !1);
    }
    _getEditorGroup(t) {
      return t === $w.Payload_RevealAside ? _2 : t === $w.Payload_Reveal ? hB : void 0;
    }
  };
$w.HEIGHT = 32, $w.SCROLLBAR_SIZES = {
  default: 3,
  large: 8
}, $w.Payload_Reveal = {}, $w.Payload_RevealAside = {}, $w.Payload_Pick = {}, $w.CK_BreadcrumbsPossible = new pn("breadcrumbsPossible", !1, D(3339, null)), $w.CK_BreadcrumbsVisible = new pn("breadcrumbsVisible", !1, D(3340, null)), $w.CK_BreadcrumbsActive = new pn("breadcrumbsActive", !1, D(3341, null)), $w = Ae([F(3, Dr), F(4, XN), F(5, _n), F(6, Pl), F(7, Vr), F(8, mr), F(9, Kp), F(10, fi), F(11, JXe)], $w);
var cYs = class {
  constructor(t, e, n, i, r, s) {
    this._container = t, this._editorGroup = e, this._options = n, this._instantiationService = r, this._disposables = new Pt(), this._controlDisposables = new Pt(), this._onDidEnablementChange = this._disposables.add(new Ze()), this._onDidVisibilityChange = this._disposables.add(new Ze());
    const o = this._disposables.add(kpt.IsEnabled.bindTo(i));
    this._disposables.add(o.onDidChange(() => {
      const a = o.getValue();
      !a && this._control ? (this._controlDisposables.clear(), this._control = void 0, this._onDidEnablementChange.fire()) : a && !this._control && (this._control = this.createControl(), this._control.update(), this._onDidEnablementChange.fire());
    })), o.getValue() && (this._control = this.createControl()), this._disposables.add(s.onDidChangeFileSystemProviderRegistrations(a => {
      this._control?.model && this._control.model.resource.scheme !== a.scheme || this._control?.update() && this._onDidEnablementChange.fire();
    }));
  }
  get control() {
    return this._control;
  }
  get onDidEnablementChange() {
    return this._onDidEnablementChange.event;
  }
  get onDidVisibilityChange() {
    return this._onDidVisibilityChange.event;
  }
  createControl() {
    const t = this._controlDisposables.add(this._instantiationService.createInstance($w, this._container, this._options, this._editorGroup));
    return this._controlDisposables.add(t.onDidVisibilityChange(() => this._onDidVisibilityChange.fire())), t;
  }
  dispose() {
    this._disposables.dispose(), this._controlDisposables.dispose();
  }
};
cYs = Ae([F(3, fi), F(4, _n), F(5, Vr)], cYs), Ht(class extends ln {
  constructor() {
    super({
      id: "breadcrumbs.toggle",
      title: {
        ...xt(3346, "Toggle Breadcrumbs"),
        mnemonicTitle: D(3343, null)
      },
      category: Zi.View,
      toggled: {
        condition: ft.equals("config.breadcrumbs.enabled", !0),
        title: D(3344, null),
        mnemonicTitle: D(3345, null)
      },
      menu: [{
        id: Nt.CommandPalette
      }, {
        id: Nt.MenubarAppearanceMenu,
        group: "4_editor",
        order: 2
      }, {
        id: Nt.NotebookToolbar,
        group: "notebookLayout",
        order: 2
      }, {
        id: Nt.StickyScrollContext
      }, {
        id: Nt.NotebookStickyScrollContext,
        group: "notebookView",
        order: 2
      }, {
        id: Nt.NotebookToolbarContext,
        group: "notebookView",
        order: 2
      }]
    });
  }
  run(e) {
    const n = e.get(fi),
      i = kpt.IsEnabled.bindTo(n),
      r = i.getValue();
    i.updateValue(!r), i.dispose();
  }
});
function l$c(t, e) {
  const n = t.get(wa),
    r = t.get(JXe).getWidget(n.activeGroup.id);
  if (r) {
    const s = r.getItems().at(-1);
    r.setFocused(s), e && r.setSelection(s, $w.Payload_Pick);
  }
}
Ht(class extends ln {
  constructor() {
    super({
      id: "breadcrumbs.focusAndSelect",
      title: xt(3347, "Focus and Select Breadcrumbs"),
      precondition: $w.CK_BreadcrumbsVisible,
      keybinding: {
        weight: 200,
        primary: dt.CtrlCmd | dt.Shift | Xe.Period,
        when: $w.CK_BreadcrumbsPossible
      },
      f1: !0
    });
  }
  run(e, ...n) {
    l$c(e, !0);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "breadcrumbs.focus",
      title: xt(3348, "Focus Breadcrumbs"),
      precondition: $w.CK_BreadcrumbsVisible,
      keybinding: {
        weight: 200,
        primary: dt.CtrlCmd | dt.Shift | Xe.Semicolon,
        when: $w.CK_BreadcrumbsPossible
      },
      f1: !0
    });
  }
  run(e, ...n) {
    l$c(e, !1);
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "breadcrumbs.toggleToOn",
  weight: 200,
  primary: dt.CtrlCmd | dt.Shift | Xe.Period,
  when: ft.not("config.breadcrumbs.enabled"),
  handler: async t => {
    const e = t.get(_n),
      n = t.get(fi),
      i = kpt.IsEnabled.bindTo(n);
    return i.getValue() || (await i.updateValue(!0), await pd(50)), i.dispose(), e.invokeFunction(l$c, !0);
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "breadcrumbs.focusNext",
  weight: 200,
  primary: Xe.RightArrow,
  secondary: [dt.CtrlCmd | Xe.RightArrow],
  mac: {
    primary: Xe.RightArrow,
    secondary: [dt.Alt | Xe.RightArrow]
  },
  when: ft.and($w.CK_BreadcrumbsVisible, $w.CK_BreadcrumbsActive),
  handler(t) {
    const e = t.get(wa),
      i = t.get(JXe).getWidget(e.activeGroup.id);
    i && i.focusNext();
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "breadcrumbs.focusPrevious",
  weight: 200,
  primary: Xe.LeftArrow,
  secondary: [dt.CtrlCmd | Xe.LeftArrow],
  mac: {
    primary: Xe.LeftArrow,
    secondary: [dt.Alt | Xe.LeftArrow]
  },
  when: ft.and($w.CK_BreadcrumbsVisible, $w.CK_BreadcrumbsActive),
  handler(t) {
    const e = t.get(wa),
      i = t.get(JXe).getWidget(e.activeGroup.id);
    i && i.focusPrev();
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "breadcrumbs.focusNextWithPicker",
  weight: 201,
  primary: dt.CtrlCmd | Xe.RightArrow,
  mac: {
    primary: dt.Alt | Xe.RightArrow
  },
  when: ft.and($w.CK_BreadcrumbsVisible, $w.CK_BreadcrumbsActive, GI),
  handler(t) {
    const e = t.get(wa),
      i = t.get(JXe).getWidget(e.activeGroup.id);
    i && i.focusNext();
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "breadcrumbs.focusPreviousWithPicker",
  weight: 201,
  primary: dt.CtrlCmd | Xe.LeftArrow,
  mac: {
    primary: dt.Alt | Xe.LeftArrow
  },
  when: ft.and($w.CK_BreadcrumbsVisible, $w.CK_BreadcrumbsActive, GI),
  handler(t) {
    const e = t.get(wa),
      i = t.get(JXe).getWidget(e.activeGroup.id);
    i && i.focusPrev();
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "breadcrumbs.selectFocused",
  weight: 200,
  primary: Xe.Enter,
  secondary: [Xe.DownArrow],
  when: ft.and($w.CK_BreadcrumbsVisible, $w.CK_BreadcrumbsActive),
  handler(t) {
    const e = t.get(wa),
      i = t.get(JXe).getWidget(e.activeGroup.id);
    i && i.setSelection(i.getFocused(), $w.Payload_Pick);
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "breadcrumbs.revealFocused",
  weight: 200,
  primary: Xe.Space,
  secondary: [dt.CtrlCmd | Xe.Enter],
  when: ft.and($w.CK_BreadcrumbsVisible, $w.CK_BreadcrumbsActive),
  handler(t) {
    const e = t.get(wa),
      i = t.get(JXe).getWidget(e.activeGroup.id);
    i && i.setSelection(i.getFocused(), $w.Payload_Reveal);
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "breadcrumbs.selectEditor",
  weight: 201,
  primary: Xe.Escape,
  when: ft.and($w.CK_BreadcrumbsVisible, $w.CK_BreadcrumbsActive),
  handler(t) {
    const e = t.get(wa),
      i = t.get(JXe).getWidget(e.activeGroup.id);
    i && (i.setFocused(void 0), i.setSelection(void 0), e.activeGroup.activeEditorPane?.focus());
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "breadcrumbs.revealFocusedFromTreeAside",
  weight: 200,
  primary: dt.CtrlCmd | Xe.Enter,
  when: ft.and($w.CK_BreadcrumbsVisible, $w.CK_BreadcrumbsActive, GI),
  handler(t) {
    const e = t.get(mr),
      i = t.get(pp).lastFocusedList;
    if (!(i instanceof Iui) && !(i instanceof LHe)) return;
    const r = i.getFocus()[0];
    if (st.isUri(r?.resource)) return e.openEditor({
      resource: r.resource,
      options: {
        pinned: !0
      }
    }, _2);
    const s = i.getInput();
    if (s && typeof s.outlineKind == "string") return s.reveal(r, {
      pinned: !0,
      preserveFocus: !1
    }, !0, !1);
  }
}), E(), R_(), qn(), iT(), l2(), lO(), FT(), ybn(), aB(), ho(), Xn(), ba(), bi(), Oa(), Yi(), jx(), Ve(), hu(), sp(), Gl(), Ri(), Rr(), Xte(), na(), Eo(), Lt(), ss(), ds(), ur(), Vi(), wg(), dO(), dB(), kt(), nu(), Gs(), Gu(), er(), Ip(), SE(), jl(), ug(), cd(), E(), qt(), Ve();
var Uwb = class extends at {
    constructor(t) {
      super(), this.model = t, this._onDidModelChange = this._register(new Ze()), this.onDidModelChange = this._onDidModelChange.event, this._register(this.model.onDidModelChange(e => {
        const n = e.editorIndex ?? e.editor;
        n !== void 0 && !this.filter(n) || this._onDidModelChange.fire(e);
      }));
    }
    get id() {
      return this.model.id;
    }
    get isLocked() {
      return this.model.isLocked;
    }
    get stickyCount() {
      return this.model.stickyCount;
    }
    get hasHadEditors() {
      return this.model.hasHadEditors;
    }
    get activeEditor() {
      return this.model.activeEditor && this.filter(this.model.activeEditor) ? this.model.activeEditor : null;
    }
    get previewEditor() {
      return this.model.previewEditor && this.filter(this.model.previewEditor) ? this.model.previewEditor : null;
    }
    get selectedEditors() {
      return this.model.selectedEditors.filter(t => this.filter(t));
    }
    isPinned(t) {
      return this.model.isPinned(t);
    }
    isTransient(t) {
      return this.model.isTransient(t);
    }
    isSticky(t) {
      return this.model.isSticky(t);
    }
    isActive(t) {
      return this.model.isActive(t);
    }
    isSelected(t) {
      return this.model.isSelected(t);
    }
    isFirst(t) {
      return this.model.isFirst(t, this.getEditors(1));
    }
    isLast(t) {
      return this.model.isLast(t, this.getEditors(1));
    }
    getEditors(t, e) {
      return this.model.getEditors(t, e).filter(i => this.filter(i));
    }
    findEditor(t, e) {
      const n = this.model.findEditor(t, e);
      if (n) return this.filter(n[1]) ? n : void 0;
    }
  },
  jwb = class extends Uwb {
    get count() {
      return this.model.stickyCount;
    }
    getEditors(t, e) {
      return e?.excludeSticky ? [] : t === 1 ? this.model.getEditors(1).slice(0, this.model.stickyCount) : super.getEditors(t, e);
    }
    isSticky(t) {
      return !0;
    }
    getEditorByIndex(t) {
      return t < this.count ? this.model.getEditorByIndex(t) : void 0;
    }
    indexOf(t, e, n) {
      const i = this.model.indexOf(t, e, n);
      return i < 0 || i >= this.model.stickyCount ? -1 : i;
    }
    contains(t, e) {
      const n = this.model.indexOf(t, void 0, e);
      return n >= 0 && n < this.model.stickyCount;
    }
    filter(t) {
      return this.model.isSticky(t);
    }
  },
  $wb = class extends Uwb {
    get count() {
      return this.model.count - this.model.stickyCount;
    }
    get stickyCount() {
      return 0;
    }
    isSticky(t) {
      return !1;
    }
    getEditors(t, e) {
      return t === 1 ? this.model.getEditors(1).slice(this.model.stickyCount) : super.getEditors(t, e);
    }
    getEditorByIndex(t) {
      return t >= 0 ? this.model.getEditorByIndex(t + this.model.stickyCount) : void 0;
    }
    indexOf(t, e, n) {
      const i = this.model.indexOf(t, e, n);
      return i < this.model.stickyCount || i >= this.model.count ? -1 : i - this.model.stickyCount;
    }
    contains(t, e) {
      const n = this.model.indexOf(t, void 0, e);
      return n >= this.model.stickyCount && n < this.model.count;
    }
    filter(t) {
      return !this.model.isSticky(t);
    }
  };
L2(), gLl(), _L(), mI(), d3n(), E(), Ns(), j4();
function L3t(t) {
  const e = t?.getContextKeyValue(Kqe);
  return e !== void 0 ? e : Ut.document.body.classList.contains(Wil);
}
j4(), zIt(), K9e(), g1(), F4(), Hl(), Bg(), gct(), Ss(), Nd(), LF(), $o(), bs(), bd(), Iv(), sh(), Ult(), PTe(), Q4(), BXt(), E(), R_(), qn(), Ri(), Ns(), zB(), ug(), _L(), j4();
function c$c(t) {
  const {
      contextKeyService: e,
      layoutService: n,
      storageService: i,
      experimentService: r,
      editorGroupsContainer: s
    } = t,
    o = L3t(e),
    a = NP(i, r),
    l = n.getSideBarPosition() === 0 ? "left" : "right",
    c = l === "left" ? "right" : "left",
    u = n.isVisible("workbench.parts.sidebar"),
    d = n.isVisible("workbench.parts.unifiedsidebar"),
    h = n.isVisible("workbench.parts.auxiliarybar"),
    p = e.getContextKeyValue(vTe.key) === !0,
    f = l === "left" ? !u : !d && !h,
    g = l === "left" ? !d && !h : !u,
    _ = l === "left" ? !u : !d,
    b = l === "left" ? !d : !u,
    y = s.groups.every(S => S.isEmpty);
  return {
    noTitlebarLayoutEnabled: o,
    isEditorVisible: n.isVisible("workbench.parts.editor", Ut),
    isChatMaximized: p,
    primarySidebarPosition: l,
    unifiedSidebarPosition: c,
    isPrimarySidebarVisible: u,
    isUnifiedSidebarVisible: d,
    isAuxiliaryBarVisible: h,
    isLeftEdgeEmpty: f,
    isRightEdgeEmpty: g,
    isLeftSidebarHidden: _,
    isRightSidebarHidden: b,
    isChatEditorGroupEnabled: a,
    isAllMainEditorGroupsEmpty: y,
    isPanelVisible: n.isVisible("workbench.parts.panel"),
    panelPosition: n.getPanelPosition()
  };
}
function Hwb(t, e) {
  const n = c$c(e);
  if (!vr || !n.noTitlebarLayoutEnabled) return;
  const i = Qr(t),
    r = TY(i) || hG(e.configurationService),
    s = E8(i),
    o = r ? 0 : Uil(s),
    l = e.layoutService.activityBarDirection === "vertical" && e.layoutService.getSideBarPosition() === 0 && e.layoutService.isVisible("workbench.parts.activitybar") ? e.layoutService.getContainer(i, "workbench.parts.activitybar")?.offsetWidth ?? 0 : 0;
  if (t.closest(".part.auxiliarybar") !== null) return n.primarySidebarPosition === "left" && n.isChatMaximized && !n.isPrimarySidebarVisible ? o : void 0;
  if (n.isLeftEdgeEmpty) return Math.max(o - l, 0);
}
var u$c = "--traffic-lights-offset-adjusted",
  Wwb = `var(${u$c}, 0px)`;
function d$c(t, e) {
  const n = t.document.documentElement;
  if (!vr || e) {
    n.style.setProperty(u$c, "0px");
    return;
  }
  const i = E8(t),
    r = Uil(i);
  n.style.setProperty(u$c, `${r}px`);
}
function Gwb(t) {
  if (!t.noTitlebarLayoutEnabled) return "titlebar";
  if (t.isChatEditorGroupEnabled) {
    if (t.isAuxiliaryBarVisible && t.unifiedSidebarPosition === "left") return "titlebar";
    const e = t.isLeftEdgeEmpty && t.isAllMainEditorGroupsEmpty;
    return t.isLeftSidebarHidden && !e ? "editor-tabs" : "titlebar";
  } else {
    const e = !t.isEditorVisible || t.isAllMainEditorGroupsEmpty;
    return t.isLeftEdgeEmpty && !e ? "editor-tabs" : "titlebar";
  }
}
function AVE(t) {
  return t.noTitlebarLayoutEnabled ? t.isChatEditorGroupEnabled ? "editor-tabs" : Gwb(t) : "titlebar";
}
function RVE(t) {
  if (!t.noTitlebarLayoutEnabled) return "titlebar";
  if (t.isChatEditorGroupEnabled) {
    if (t.isAuxiliaryBarVisible && t.unifiedSidebarPosition === "right") return "titlebar";
    const e = t.primarySidebarPosition === "right" && (t.isEditorVisible || t.isPanelVisible) && t.isAllMainEditorGroupsEmpty,
      n = t.isRightEdgeEmpty && t.isPanelVisible && (!t.isEditorVisible || t.panelPosition === 1 || t.panelPosition === 3);
    return t.isRightSidebarHidden && !e && !n ? "editor-tabs" : "titlebar";
  } else {
    const e = !t.isEditorVisible || t.isAllMainEditorGroupsEmpty;
    return t.isRightEdgeEmpty && !e ? "editor-tabs" : "titlebar";
  }
}
c9e(), $J(), E(), Lt(), v0e(), qn(), l2(), FT(), gu(), Ve(), RC(), ss(), Vi(), wg(), kt(), nu(), Gs(), Gu(), jl(), PTe(), BJ(), cd(), ug(), E(), Eyt(), qn(), Ve(), Ri(), t2r();
var OUn = (t => (t[t.ABSOLUTE = 1] = "ABSOLUTE", t[t.FIXED = 2] = "FIXED", t[t.FIXED_SHADOW = 3] = "FIXED_SHADOW", t))(OUn || {});
function qwb(t) {
  const e = t;
  return !!e && typeof e.x == "number" && typeof e.y == "number";
}
var V3e = (t => (t[t.LEFT = 0] = "LEFT", t[t.RIGHT = 1] = "RIGHT", t))(V3e || {}),
  h$c = (t => (t[t.BELOW = 0] = "BELOW", t[t.ABOVE = 1] = "ABOVE", t))(h$c || {}),
  p$c = (t => (t[t.VERTICAL = 0] = "VERTICAL", t[t.HORIZONTAL = 1] = "HORIZONTAL", t))(p$c || {});
function FUn(t, e, n) {
  const i = n.mode === 1 ? n.offset : n.offset + n.size,
    r = n.mode === 1 ? n.offset + n.size : n.offset;
  return n.position === 0 ? e <= t - i ? i : e <= r ? r - e : Math.max(t - e, 0) : e <= r ? r - e : e <= t - i ? i : 0;
}
var m$c = class m_u extends at {
  constructor(e, n) {
    super(), this.container = null, this.useFixedPosition = !1, this.useShadowDOM = !1, this.delegate = null, this.toDisposeOnClean = this._register(new ei()), this.toDisposeOnSetContainer = this._register(new ei()), this.shadowRoot = null, this.shadowRootHostElement = null, this.view = wi(".context-view"), P1(this.view), this.setContainer(e, n), this._register(On(() => this.setContainer(null, 1)));
  }
  setContainer(e, n) {
    this.useFixedPosition = n !== 1;
    const i = this.useShadowDOM;
    if (this.useShadowDOM = n === 3, !(e === this.container && i === this.useShadowDOM) && (this.container && (this.toDisposeOnSetContainer.clear(), this.view.remove(), this.shadowRoot && (this.shadowRoot = null, this.shadowRootHostElement?.remove(), this.shadowRootHostElement = null), this.container = null), e)) {
      if (this.container = e, this.useShadowDOM) {
        this.shadowRootHostElement = wi(".shadow-root-host"), this.container.appendChild(this.shadowRootHostElement), this.shadowRoot = this.shadowRootHostElement.attachShadow({
          mode: "open"
        });
        const s = document.createElement("style");
        s.textContent = MVE, this.shadowRoot.appendChild(s), this.shadowRoot.appendChild(this.view), this.shadowRoot.appendChild(wi("slot"));
      } else this.container.appendChild(this.view);
      const r = new Pt();
      m_u.BUBBLE_UP_EVENTS.forEach(s => {
        r.add(X0(this.container, s, o => {
          this.onDOMEvent(o, !1);
        }));
      }), m_u.BUBBLE_DOWN_EVENTS.forEach(s => {
        r.add(X0(this.container, s, o => {
          this.onDOMEvent(o, !0);
        }, !0));
      }), this.toDisposeOnSetContainer.value = r;
    }
  }
  show(e) {
    this.isVisible() && this.hide(), ay(this.view), this.view.className = "context-view monaco-component", this.view.style.top = "0px", this.view.style.left = "0px", this.view.style.zIndex = `${2575 + (e.layer ?? 0)}`, this.view.style.position = this.useFixedPosition ? "fixed" : "absolute", bw(this.view), this.toDisposeOnClean.value = e.render(this.view) || void 0, this.delegate = e, this.doLayout(), this.delegate.focus?.();
  }
  getViewElement() {
    return this.view;
  }
  layout() {
    if (this.isVisible()) {
      if (this.delegate.canRelayout === !1 && !(pY && jte.pointerEvents)) {
        this.hide();
        return;
      }
      this.delegate?.layout?.(), this.doLayout();
    }
  }
  doLayout() {
    if (!this.isVisible()) return;
    const e = this.delegate.getAnchor();
    let n;
    if (Vc(e)) {
      const h = Ox(e),
        p = RIr(e);
      n = {
        top: h.top * p,
        left: h.left * p,
        width: h.width * p,
        height: h.height * p
      };
    } else qwb(e) ? n = {
      top: e.y,
      left: e.x,
      width: e.width || 1,
      height: e.height || 2
    } : n = {
      top: e.posy,
      left: e.posx,
      width: 2,
      height: 2
    };
    const i = Bj(this.view),
      r = YAe(this.view),
      s = this.delegate.anchorPosition ?? 0,
      o = this.delegate.anchorAlignment ?? 0,
      a = this.delegate.anchorAxisAlignment ?? 0;
    let l, c;
    const u = al();
    if (a === 0) {
      const h = {
          offset: n.top - u.pageYOffset,
          size: n.height,
          position: s === 0 ? 0 : 1
        },
        p = {
          offset: n.left,
          size: n.width,
          position: o === 0 ? 0 : 1,
          mode: 1
        };
      l = FUn(u.innerHeight, r, h) + u.pageYOffset, LY.intersects({
        start: l,
        end: l + r
      }, {
        start: h.offset,
        end: h.offset + h.size
      }) && (p.mode = 0), c = FUn(u.innerWidth, i, p);
    } else {
      const h = {
          offset: n.left,
          size: n.width,
          position: o === 0 ? 0 : 1
        },
        p = {
          offset: n.top,
          size: n.height,
          position: s === 0 ? 0 : 1,
          mode: 1
        };
      c = FUn(u.innerWidth, i, h), LY.intersects({
        start: c,
        end: c + i
      }, {
        start: h.offset,
        end: h.offset + h.size
      }) && (p.mode = 0), l = FUn(u.innerHeight, r, p) + u.pageYOffset;
    }
    this.view.classList.remove("top", "bottom", "left", "right"), this.view.classList.add(s === 0 ? "bottom" : "top"), this.view.classList.add(o === 0 ? "left" : "right"), this.view.classList.toggle("fixed", this.useFixedPosition);
    const d = Ox(this.container);
    this.view.style.top = `${l - (this.useFixedPosition ? Ox(this.view).top : d.top)}px`, this.view.style.left = `${c - (this.useFixedPosition ? Ox(this.view).left : d.left)}px`, this.view.style.width = "initial";
  }
  hide(e) {
    const n = this.delegate;
    this.delegate = null, n?.onHide && n.onHide(e), this.toDisposeOnClean.clear(), P1(this.view);
  }
  isVisible() {
    return !!this.delegate;
  }
  onDOMEvent(e, n) {
    this.delegate && (this.delegate.onDOMEvent ? this.delegate.onDOMEvent(e, Qr(e).document.activeElement) : n && !iI(e.target, this.container) && this.hide());
  }
  dispose() {
    this.hide(), super.dispose();
  }
};
m$c.BUBBLE_UP_EVENTS = ["click", "keydown", "focus", "blur"], m$c.BUBBLE_DOWN_EVENTS = ["click"];
var PVE = m$c,
  MVE = `
	:host {
		all: initial; /* 1st rule so subsequent properties are reset. */
	}

	.codicon[class*='codicon-'] {
		font: normal normal normal 16px/1 codicon;
		display: inline-block;
		text-decoration: none;
		text-rendering: auto;
		text-align: center;
		-webkit-font-smoothing: antialiased;
		-moz-osx-font-smoothing: grayscale;
		user-select: none;
		-webkit-user-select: none;
		-ms-user-select: none;
	}

	:host {
		font-family: -apple-system, BlinkMacSystemFont, "Segoe WPC", "Segoe UI", "HelveticaNeue-Light", system-ui, "Ubuntu", "Droid Sans", sans-serif;
	}

	:host-context(.mac) { font-family: -apple-system, BlinkMacSystemFont, sans-serif; }
	:host-context(.mac:lang(zh-Hans)) { font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", sans-serif; }
	:host-context(.mac:lang(zh-Hant)) { font-family: -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif; }
	:host-context(.mac:lang(ja)) { font-family: -apple-system, BlinkMacSystemFont, "Hiragino Kaku Gothic Pro", sans-serif; }
	:host-context(.mac:lang(ko)) { font-family: -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Nanum Gothic", "AppleGothic", sans-serif; }

	:host-context(.windows) { font-family: "Segoe WPC", "Segoe UI", sans-serif; }
	:host-context(.windows:lang(zh-Hans)) { font-family: "Segoe WPC", "Segoe UI", "Microsoft YaHei", sans-serif; }
	:host-context(.windows:lang(zh-Hant)) { font-family: "Segoe WPC", "Segoe UI", "Microsoft Jhenghei", sans-serif; }
	:host-context(.windows:lang(ja)) { font-family: "Segoe WPC", "Segoe UI", "Yu Gothic UI", "Meiryo UI", sans-serif; }
	:host-context(.windows:lang(ko)) { font-family: "Segoe WPC", "Segoe UI", "Malgun Gothic", "Dotom", sans-serif; }

	:host-context(.linux) { font-family: system-ui, "Ubuntu", "Droid Sans", sans-serif; }
	:host-context(.linux:lang(zh-Hans)) { font-family: system-ui, "Ubuntu", "Droid Sans", "Source Han Sans SC", "Source Han Sans CN", "Source Han Sans", sans-serif; }
	:host-context(.linux:lang(zh-Hant)) { font-family: system-ui, "Ubuntu", "Droid Sans", "Source Han Sans TC", "Source Han Sans TW", "Source Han Sans", sans-serif; }
	:host-context(.linux:lang(ja)) { font-family: system-ui, "Ubuntu", "Droid Sans", "Source Han Sans J", "Source Han Sans JP", "Source Han Sans", sans-serif; }
	:host-context(.linux:lang(ko)) { font-family: system-ui, "Ubuntu", "Droid Sans", "Source Han Sans K", "Source Han Sans JR", "Source Han Sans", "UnDotum", "FBaekmuk Gulim", sans-serif; }
`;
Eo(), R_(), bi(), OV(), C0e(), dO(), LF(), $J(), Nd(), Ri(), bd(), IW(), Rk(), ybn(), bs();