var w2y = class extends oSr {
  _createTree(e, t) {
    const {
      config: n
    } = t.outline;
    return this._instantiationService.createInstance(k9t, "BreadcrumbsOutlinePicker", e, n.delegate, n.renderers, n.treeDataSource, {
      ...n.options,
      sorter: this._instantiationService.createInstance(nra, n.comparator, void 0),
      collapseByDefault: !0,
      expandOnlyOnTwistieClick: !0,
      multipleSelectionSupport: !1,
      showNotFoundMessage: !1
    });
  }
  _setInput(e) {
    const t = e.outline.captureViewState();
    this.restoreViewState = () => {
      t.dispose();
    };
    const n = this._tree;
    return n.setInput(e.outline), e.element !== e.outline && (n.reveal(e.element, .5), n.setFocus([e.element], this._fakeEvent)), n.domFocus(), Promise.resolve();
  }
  _previewElement(e) {
    return this._tree.getInput().preview(e);
  }
  async _revealElement(e, t, n) {
    return this._onWillPickElement.fire(), await this._tree.getInput().reveal(e, t, n, !1), !0;
  }
};
function Vzp(e, t) {
  if (e.element === t.element) return !0;
  if (e.outline !== t.outline || !(e.element instanceof P6) || !(t.element instanceof P6)) return !1;
  const n = e.element.symbol,
    i = t.element.symbol;
  return e.element.id === t.element.id && n.name === i.name && n.detail === i.detail && n.kind === i.kind && nh(n.tags, i.tags) && _t.equalsRange(n.range, i.range) && _t.equalsRange(n.selectionRange, i.selectionRange) && e.element.marker?.count === t.element.marker?.count && e.element.marker?.topSev === t.element.marker?.topSev;
}
var pen = class extends Xia {
  constructor(e, t, n, i) {
    super(), this.model = e, this.element = t, this.options = n, this._instantiationService = i, this._disposables = new We();
  }
  dispose() {
    this._disposables.dispose();
  }
  equals(e) {
    return e instanceof pen ? Vzp(this.element, e.element) && this.options.showFileIcons === e.options.showFileIcons && this.options.showSymbolIcons === e.options.showSymbolIcons : !1;
  }
  render(e) {
    const {
      element: t,
      outline: n
    } = this.element;
    if (t === n) {
      const o = ze("span", void 0, "\u2026");
      e.appendChild(o);
      return;
    }
    const i = n.config.delegate.getTemplateId(t),
      r = n.config.renderers.find(o => o.templateId === i);
    if (!r) {
      e.innerText = "<<NO RENDERER>>";
      return;
    }
    const s = r.renderTemplate(e);
    r.renderElement({
      element: t,
      children: [],
      depth: 0,
      visibleChildrenCount: 0,
      visibleChildIndex: 0,
      collapsible: !1,
      collapsed: !1,
      visible: !0,
      filterData: void 0
    }, 0, s, void 0), this._disposables.add(en(() => {
      r.disposeTemplate(s);
    })), t instanceof P6 && n.uri && this._disposables.add(this._instantiationService.invokeFunction(o => qzp(o, e, t.symbol.name, {
      symbol: t.symbol,
      uri: n.uri
    }, this.model, this.options.dragEditor)));
  }
};
pen = re([C(3, wt)], pen);
var _jn = class extends Xia {
  constructor(e, t, n, i, r, s) {
    super(), this.model = e, this.element = t, this.options = n, this._labels = i, this._hoverDelegate = r, this._instantiationService = s, this._disposables = new We();
  }
  dispose() {
    this._disposables.dispose();
  }
  equals(e) {
    return e instanceof _jn ? Sl.isEqual(this.element.uri, e.element.uri) && this.options.showFileIcons === e.options.showFileIcons && this.options.showSymbolIcons === e.options.showSymbolIcons && this.element.isWorktreesFolder === e.element.isWorktreesFolder && this.element.isPlansFolder === e.element.isPlansFolder : !1;
  }
  render(e) {
    const t = this._labels.create(e, {
      hoverDelegate: this._hoverDelegate
    });
    this.element.isPlansFolder ? t.setResource({
      resource: this.element.uri,
      name: "Plans"
    }, {
      hideIcon: this.element.kind === Mg.FOLDER || !this.options.showFileIcons,
      fileKind: this.element.kind,
      fileDecorations: {
        colors: this.options.showDecorationColors,
        badges: !1
      }
    }) : t.setFile(this.element.uri, {
      hidePath: !0,
      hideIcon: this.element.kind === Mg.FOLDER || !this.options.showFileIcons,
      fileKind: this.element.kind,
      fileDecorations: {
        colors: this.options.showDecorationColors,
        badges: !1
      }
    }), e.classList.add(Mg[this.element.kind].toLowerCase()), this._disposables.add(t), this.element.isWorktreesFolder ? e.setAttribute("data-worktrees-folder", "true") : e.removeAttribute("data-worktrees-folder"), this.element.isPlansFolder ? e.setAttribute("data-plans-folder", "true") : e.removeAttribute("data-plans-folder"), this._disposables.add(this._instantiationService.invokeFunction(n => qzp(n, e, _o(this.element.uri), this.element.uri, this.model, this.options.dragEditor)));
  }
};
_jn = re([C(5, wt)], _jn);
function qzp(e, t, n, i, r, s) {
  const o = e.get(wt);
  return t.draggable = !0, new BW(t, {
    onDragStart: a => {
      a.dataTransfer && (a.dataTransfer.effectAllowed = "copyMove", o.invokeFunction(c => {
        Ae.isUri(i) ? eWe(c, [i], a) : (eWe(c, [{
          resource: i.uri,
          selection: i.symbol.range
        }], a), Cnl([{
          name: i.symbol.name,
          fsPath: i.uri.fsPath,
          range: i.symbol.range,
          kind: i.symbol.kind
        }], a)), s && r.editor && r.editor?.input && SA.getInstance().setData([new sI({
          editor: r.editor.input,
          groupId: r.editor.group.id
        })], sI.prototype);
      }), zft(a, t, n));
    }
  });
}
var C2y = Fi("breadcrumb-separator", Oe.chevronRight, k(3338, null)),
  ek = class {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
      this._options = t, this._editorGroup = n, this._contextKeyService = i, this._contextViewService = r, this._instantiationService = s, this._quickInputService = o, this._fileService = a, this._editorService = c, this._labelService = l, this._disposables = new We(), this._breadcrumbsDisposables = new We(), this._model = new on(), this._breadcrumbsPickerShowing = !1, this._onDidVisibilityChange = this._disposables.add(new be()), this.domNode = document.createElement("div"), this.domNode.classList.add("breadcrumbs-control"), Ze(e, this.domNode), this._cfUseQuickPick = DWe.UseQuickPick.bindTo(u), this._cfShowIcons = DWe.Icons.bindTo(u), this._cfTitleScrollbarSizing = DWe.TitleScrollbarSizing.bindTo(u), this._labels = this._instantiationService.createInstance(CH, UEt);
      const p = this._cfTitleScrollbarSizing.getValue() ?? "default",
        g = t.widgetStyles ?? ahs;
      this._widget = new f2y(this.domNode, ek.SCROLLBAR_SIZES[p], C2y, g), this._widget.onDidSelectItem(this._onSelectEvent, this, this._disposables), this._widget.onDidFocusItem(this._onFocusEvent, this, this._disposables), this._widget.onDidChangeFocus(this._updateCkBreadcrumbsActive, this, this._disposables), this._ckBreadcrumbsPossible = ek.CK_BreadcrumbsPossible.bindTo(this._contextKeyService), this._ckBreadcrumbsVisible = ek.CK_BreadcrumbsVisible.bindTo(this._contextKeyService), this._ckBreadcrumbsActive = ek.CK_BreadcrumbsActive.bindTo(this._contextKeyService), this._hoverDelegate = dh("mouse"), this._disposables.add(h.register(this._editorGroup.id, this._widget)), this.hide();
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
    layout(e) {
      const t = this.domNode.clientWidth || e?.width || 0,
        n = e?.height ?? ek.HEIGHT;
      this._widget.layout(new Pc(t, n));
    }
    isHidden() {
      return this.domNode.classList.contains("hidden");
    }
    hide() {
      const e = this.isHidden();
      this._breadcrumbsDisposables.clear(), this._ckBreadcrumbsVisible.set(!1), this.domNode.classList.toggle("hidden", !0), e || this._onDidVisibilityChange.fire();
    }
    show() {
      const e = this.isHidden();
      this._ckBreadcrumbsVisible.set(!0), this.domNode.classList.toggle("hidden", !1), e && this._onDidVisibilityChange.fire();
    }
    revealLast() {
      this._widget.revealLast();
    }
    update() {
      this._breadcrumbsDisposables.clear();
      const e = Cd.getCanonicalUri(this._editorGroup.activeEditor, {
          supportSideBySide: Qd.PRIMARY
        }),
        t = this.isHidden();
      if (!e || !this._fileService.hasProvider(e)) return this._ckBreadcrumbsPossible.set(!1), t ? !1 : (this.hide(), !0);
      const n = Cd.getOriginalUri(this._editorGroup.activeEditor, {
        supportSideBySide: Qd.PRIMARY
      });
      this.show(), this._ckBreadcrumbsPossible.set(!0);
      const i = this._instantiationService.createInstance(Zia, n ?? e, this._editorGroup.activeEditorPane);
      this._model.value = i, this.domNode.classList.toggle("backslash-path", this._labelService.getSeparator(e.scheme, e.authority) === "\\");
      const r = () => {
          this.domNode.classList.toggle("relative-path", i.isRelative());
          const l = this._cfShowIcons.getValue(),
            u = {
              ...this._options,
              showFileIcons: this._options.showFileIcons && l,
              showSymbolIcons: this._options.showSymbolIcons && l
            },
            h = i.getElements().map(p => p instanceof rSr ? this._instantiationService.createInstance(_jn, i, p, u, this._labels, this._hoverDelegate) : this._instantiationService.createInstance(pen, i, p, u));
          h.length === 0 ? (this._widget.setEnabled(!1), this._widget.setItems([new class extends Xia {
            render(p) {
              p.innerText = k(3342, null);
            }
            equals(p) {
              return p === this;
            }
            dispose() {}
          }()])) : (this._widget.setEnabled(!0), this._widget.setItems(h), this._widget.reveal(h[h.length - 1]));
        },
        s = i.onDidUpdate(r),
        o = this._cfShowIcons.onDidChange(r);
      r(), this._breadcrumbsDisposables.clear(), this._breadcrumbsDisposables.add(s), this._breadcrumbsDisposables.add(en(() => this._model.clear())), this._breadcrumbsDisposables.add(o), this._breadcrumbsDisposables.add(en(() => this._widget.setItems([])));
      const a = () => {
        const l = this._cfTitleScrollbarSizing.getValue() ?? "default";
        this._widget.setHorizontalScrollbarSize(ek.SCROLLBAR_SIZES[l]);
      };
      a();
      const c = this._cfTitleScrollbarSizing.onDidChange(a);
      return this._breadcrumbsDisposables.add(c), this._breadcrumbsDisposables.add({
        dispose: () => {
          this._breadcrumbsPickerShowing && this._contextViewService.hideContextView({
            source: this
          });
        }
      }), t !== this.isHidden();
    }
    _onFocusEvent(e) {
      e.item && this._breadcrumbsPickerShowing && (this._breadcrumbsPickerIgnoreOnceItem = void 0, this._widget.setSelection(e.item));
    }
    _onSelectEvent(e) {
      if (!e.item) return;
      if (e.item === this._breadcrumbsPickerIgnoreOnceItem) {
        this._breadcrumbsPickerIgnoreOnceItem = void 0, this._widget.setFocused(void 0), this._widget.setSelection(void 0);
        return;
      }
      const t = e.item,
        n = t instanceof pen ? this._liveOutlineElement(t) : t.element;
      this._editorGroup.focus();
      const i = this._getEditorGroup(e.payload);
      if (i !== void 0) {
        this._widget.setFocused(void 0), this._widget.setSelection(void 0), this._revealInEditor(e, n, i);
        return;
      }
      if (this._cfUseQuickPick.getValue()) {
        this._widget.setFocused(void 0), this._widget.setSelection(void 0), this._quickInputService.quickAccess.show(n instanceof sSr ? "@" : "");
        return;
      }
      let r, s;
      this._contextViewService.showContextView({
        render: o => {
          e.item instanceof _jn ? r = this._instantiationService.createInstance(tra, o, e.item.model.resource) : e.item instanceof pen && (r = this._instantiationService.createInstance(w2y, o, e.item.model.resource));
          const a = r.onWillPickElement(() => this._contextViewService.hideContextView({
              source: this,
              didPick: !0
            })),
            c = M5.getInstance(Ii(this.domNode)).onDidChange(() => this._contextViewService.hideContextView({
              source: this
            })),
            l = uw(o),
            u = l.onDidBlur(() => {
              this._breadcrumbsPickerIgnoreOnceItem = this._widget.isDOMFocused() ? e.item : void 0, this._contextViewService.hideContextView({
                source: this
              });
            });
          return this._breadcrumbsPickerShowing = !0, this._updateCkBreadcrumbsActive(), T_(r, a, c, l, u);
        },
        getAnchor: () => {
          if (!s) {
            const o = Ii(this.domNode),
              a = o.innerWidth - 8;
            let c = Math.min(o.innerHeight * .7, 300);
            const l = Math.min(a, Math.max(240, a / 4.17)),
              u = 8;
            let h;
            const p = Nk(e.node.firstChild),
              g = p.top + p.height + u;
            g + c >= o.innerHeight && (c = o.innerHeight - g - 30);
            let f = p.left;
            if (f + l >= a && (f = a - l), e.payload instanceof sb) {
              const v = l - 2 * u;
              h = e.payload.posx - f, h > v && (f = Math.min(a - l, f + h - v), h = v);
            } else h = p.left + p.width * .3 - f;
            r.show(n, c, l, u, Math.max(0, h)), s = {
              x: f,
              y: g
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
      const e = this._widget.isDOMFocused() || this._breadcrumbsPickerShowing;
      this._ckBreadcrumbsActive.set(e);
    }
    _liveOutlineElement(e) {
      return e.model.getElements().find(t => t instanceof sSr && Vzp(t, e.element)) ?? e.element;
    }
    async _revealInEditor(e, t, n, i = !1) {
      if (t instanceof rSr) {
        if (t.kind === Mg.FILE) await this._editorService.openEditor({
          resource: t.uri,
          options: {
            pinned: i
          }
        }, n);else {
          const r = this._widget.getItems(),
            s = r.indexOf(e.item);
          this._widget.setFocused(r[s + 1]), this._widget.setSelection(r[s + 1], ek.Payload_Pick);
        }
      } else t.outline.reveal(t, {
        pinned: i
      }, n === cb, !1);
    }
    _getEditorGroup(e) {
      return e === ek.Payload_RevealAside ? cb : e === ek.Payload_Reveal ? f1 : void 0;
    }
  };
ek.HEIGHT = 32, ek.SCROLLBAR_SIZES = {
  default: 3,
  large: 8
}, ek.Payload_Reveal = {}, ek.Payload_RevealAside = {}, ek.Payload_Pick = {}, ek.CK_BreadcrumbsPossible = new Mt("breadcrumbsPossible", !1, k(3339, null)), ek.CK_BreadcrumbsVisible = new Mt("breadcrumbsVisible", !1, k(3340, null)), ek.CK_BreadcrumbsActive = new Mt("breadcrumbsActive", !1, k(3341, null)), ek = re([C(3, Tn), C(4, Mv), C(5, wt), C(6, Vs), C(7, Mi), C(8, hn), C(9, pc), C(10, qt), C(11, xOe)], ek);
var aSr = class {
  constructor(e, t, n, i, r, s) {
    this._container = e, this._editorGroup = t, this._options = n, this._instantiationService = r, this._disposables = new We(), this._controlDisposables = new We(), this._onDidEnablementChange = this._disposables.add(new be()), this._onDidVisibilityChange = this._disposables.add(new be());
    const o = this._disposables.add(DWe.IsEnabled.bindTo(i));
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
    const e = this._controlDisposables.add(this._instantiationService.createInstance(ek, this._container, this._options, this._editorGroup));
    return this._controlDisposables.add(e.onDidVisibilityChange(() => this._onDidVisibilityChange.fire())), e;
  }
  dispose() {
    this._disposables.dispose(), this._controlDisposables.dispose();
  }
};
aSr = re([C(3, qt), C(4, wt), C(5, Mi)], aSr), Ye(class extends vt {
  constructor() {
    super({
      id: "breadcrumbs.toggle",
      title: {
        ...De(3346, "Toggle Breadcrumbs"),
        mnemonicTitle: k(3343, null)
      },
      category: Kn.View,
      toggled: {
        condition: he.equals("config.breadcrumbs.enabled", !0),
        title: k(3344, null),
        mnemonicTitle: k(3345, null)
      },
      menu: [{
        id: Le.CommandPalette
      }, {
        id: Le.MenubarAppearanceMenu,
        group: "4_editor",
        order: 2
      }, {
        id: Le.NotebookToolbar,
        group: "notebookLayout",
        order: 2
      }, {
        id: Le.StickyScrollContext
      }, {
        id: Le.NotebookStickyScrollContext,
        group: "notebookView",
        order: 2
      }, {
        id: Le.NotebookToolbarContext,
        group: "notebookView",
        order: 2
      }]
    });
  }
  run(t) {
    const n = t.get(qt),
      i = DWe.IsEnabled.bindTo(n),
      r = i.getValue();
    i.updateValue(!r), i.dispose();
  }
});
function ira(e, t) {
  const n = e.get(ys),
    r = e.get(xOe).getWidget(n.activeGroup.id);
  if (r) {
    const s = r.getItems().at(-1);
    r.setFocused(s), t && r.setSelection(s, ek.Payload_Pick);
  }
}
Ye(class extends vt {
  constructor() {
    super({
      id: "breadcrumbs.focusAndSelect",
      title: De(3347, "Focus and Select Breadcrumbs"),
      precondition: ek.CK_BreadcrumbsVisible,
      keybinding: {
        weight: 200,
        primary: Me.CtrlCmd | Me.Shift | ve.Period,
        when: ek.CK_BreadcrumbsPossible
      },
      f1: !0
    });
  }
  run(t, ...n) {
    ira(t, !0);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "breadcrumbs.focus",
      title: De(3348, "Focus Breadcrumbs"),
      precondition: ek.CK_BreadcrumbsVisible,
      keybinding: {
        weight: 200,
        primary: Me.CtrlCmd | Me.Shift | ve.Semicolon,
        when: ek.CK_BreadcrumbsPossible
      },
      f1: !0
    });
  }
  run(t, ...n) {
    ira(t, !1);
  }
}), rs.registerCommandAndKeybindingRule({
  id: "breadcrumbs.toggleToOn",
  weight: 200,
  primary: Me.CtrlCmd | Me.Shift | ve.Period,
  when: he.not("config.breadcrumbs.enabled"),
  handler: async e => {
    const t = e.get(wt),
      n = e.get(qt),
      i = DWe.IsEnabled.bindTo(n);
    return i.getValue() || (await i.updateValue(!0), await $l(50)), i.dispose(), t.invokeFunction(ira, !0);
  }
}), rs.registerCommandAndKeybindingRule({
  id: "breadcrumbs.focusNext",
  weight: 200,
  primary: ve.RightArrow,
  secondary: [Me.CtrlCmd | ve.RightArrow],
  mac: {
    primary: ve.RightArrow,
    secondary: [Me.Alt | ve.RightArrow]
  },
  when: he.and(ek.CK_BreadcrumbsVisible, ek.CK_BreadcrumbsActive),
  handler(e) {
    const t = e.get(ys),
      i = e.get(xOe).getWidget(t.activeGroup.id);
    i && i.focusNext();
  }
}), rs.registerCommandAndKeybindingRule({
  id: "breadcrumbs.focusPrevious",
  weight: 200,
  primary: ve.LeftArrow,
  secondary: [Me.CtrlCmd | ve.LeftArrow],
  mac: {
    primary: ve.LeftArrow,
    secondary: [Me.Alt | ve.LeftArrow]
  },
  when: he.and(ek.CK_BreadcrumbsVisible, ek.CK_BreadcrumbsActive),
  handler(e) {
    const t = e.get(ys),
      i = e.get(xOe).getWidget(t.activeGroup.id);
    i && i.focusPrev();
  }
}), rs.registerCommandAndKeybindingRule({
  id: "breadcrumbs.focusNextWithPicker",
  weight: 201,
  primary: Me.CtrlCmd | ve.RightArrow,
  mac: {
    primary: Me.Alt | ve.RightArrow
  },
  when: he.and(ek.CK_BreadcrumbsVisible, ek.CK_BreadcrumbsActive, QC),
  handler(e) {
    const t = e.get(ys),
      i = e.get(xOe).getWidget(t.activeGroup.id);
    i && i.focusNext();
  }
}), rs.registerCommandAndKeybindingRule({
  id: "breadcrumbs.focusPreviousWithPicker",
  weight: 201,
  primary: Me.CtrlCmd | ve.LeftArrow,
  mac: {
    primary: Me.Alt | ve.LeftArrow
  },
  when: he.and(ek.CK_BreadcrumbsVisible, ek.CK_BreadcrumbsActive, QC),
  handler(e) {
    const t = e.get(ys),
      i = e.get(xOe).getWidget(t.activeGroup.id);
    i && i.focusPrev();
  }
}), rs.registerCommandAndKeybindingRule({
  id: "breadcrumbs.selectFocused",
  weight: 200,
  primary: ve.Enter,
  secondary: [ve.DownArrow],
  when: he.and(ek.CK_BreadcrumbsVisible, ek.CK_BreadcrumbsActive),
  handler(e) {
    const t = e.get(ys),
      i = e.get(xOe).getWidget(t.activeGroup.id);
    i && i.setSelection(i.getFocused(), ek.Payload_Pick);
  }
}), rs.registerCommandAndKeybindingRule({
  id: "breadcrumbs.revealFocused",
  weight: 200,
  primary: ve.Space,
  secondary: [Me.CtrlCmd | ve.Enter],
  when: he.and(ek.CK_BreadcrumbsVisible, ek.CK_BreadcrumbsActive),
  handler(e) {
    const t = e.get(ys),
      i = e.get(xOe).getWidget(t.activeGroup.id);
    i && i.setSelection(i.getFocused(), ek.Payload_Reveal);
  }
}), rs.registerCommandAndKeybindingRule({
  id: "breadcrumbs.selectEditor",
  weight: 201,
  primary: ve.Escape,
  when: he.and(ek.CK_BreadcrumbsVisible, ek.CK_BreadcrumbsActive),
  handler(e) {
    const t = e.get(ys),
      i = e.get(xOe).getWidget(t.activeGroup.id);
    i && (i.setFocused(void 0), i.setSelection(void 0), t.activeGroup.activeEditorPane?.focus());
  }
}), rs.registerCommandAndKeybindingRule({
  id: "breadcrumbs.revealFocusedFromTreeAside",
  weight: 200,
  primary: Me.CtrlCmd | ve.Enter,
  when: he.and(ek.CK_BreadcrumbsVisible, ek.CK_BreadcrumbsActive, QC),
  handler(e) {
    const t = e.get(hn),
      i = e.get(fu).lastFocusedList;
    if (!(i instanceof k9t) && !(i instanceof qU)) return;
    const r = i.getFocus()[0];
    if (Ae.isUri(r?.resource)) return t.openEditor({
      resource: r.resource,
      options: {
        pinned: !0
      }
    }, cb);
    const s = i.getInput();
    if (s && typeof s.outlineKind == "string") return s.reveal(r, {
      pinned: !0,
      preserveFocus: !1
    }, !0, !1);
  }
}), I(), e_(), Jt(), jg(), ow(), xI(), tg(), Kft(), kx(), br(), gn(), xo(), ii(), Hr(), hi(), aT(), we(), lc(), bu(), ga(), qn(), Ui(), A5(), Ar(), Ir(), ut(), ni(), wi(), Sn(), dn(), ka(), pN(), xD(), nt(), ao(), tr(), tc(), Vn(), oc(), yC(), us(), Id(), Nc(), I(), Ct(), we();
var zzp = class extends Ee {
    constructor(e) {
      super(), this.model = e, this._onDidModelChange = this._register(new be()), this.onDidModelChange = this._onDidModelChange.event, this._register(this.model.onDidModelChange(t => {
        const n = t.editorIndex ?? t.editor;
        n !== void 0 && !this.filter(n) || this._onDidModelChange.fire(t);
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
      return this.model.selectedEditors.filter(e => this.filter(e));
    }
    isPinned(e) {
      return this.model.isPinned(e);
    }
    isTransient(e) {
      return this.model.isTransient(e);
    }
    isSticky(e) {
      return this.model.isSticky(e);
    }
    isActive(e) {
      return this.model.isActive(e);
    }
    isSelected(e) {
      return this.model.isSelected(e);
    }
    isFirst(e) {
      return this.model.isFirst(e, this.getEditors(1));
    }
    isLast(e) {
      return this.model.isLast(e, this.getEditors(1));
    }
    getEditors(e, t) {
      return this.model.getEditors(e, t).filter(i => this.filter(i));
    }
    findEditor(e, t) {
      const n = this.model.findEditor(e, t);
      if (n) return this.filter(n[1]) ? n : void 0;
    }
  },
  Kzp = class extends zzp {
    get count() {
      return this.model.stickyCount;
    }
    getEditors(e, t) {
      return t?.excludeSticky ? [] : e === 1 ? this.model.getEditors(1).slice(0, this.model.stickyCount) : super.getEditors(e, t);
    }
    isSticky(e) {
      return !0;
    }
    getEditorByIndex(e) {
      return e < this.count ? this.model.getEditorByIndex(e) : void 0;
    }
    indexOf(e, t, n) {
      const i = this.model.indexOf(e, t, n);
      return i < 0 || i >= this.model.stickyCount ? -1 : i;
    }
    contains(e, t) {
      const n = this.model.indexOf(e, void 0, t);
      return n >= 0 && n < this.model.stickyCount;
    }
    filter(e) {
      return this.model.isSticky(e);
    }
  },
  Yzp = class extends zzp {
    get count() {
      return this.model.count - this.model.stickyCount;
    }
    get stickyCount() {
      return 0;
    }
    isSticky(e) {
      return !1;
    }
    getEditors(e, t) {
      return e === 1 ? this.model.getEditors(1).slice(this.model.stickyCount) : super.getEditors(e, t);
    }
    getEditorByIndex(e) {
      return e >= 0 ? this.model.getEditorByIndex(e + this.model.stickyCount) : void 0;
    }
    indexOf(e, t, n) {
      const i = this.model.indexOf(e, t, n);
      return i < this.model.stickyCount || i >= this.model.count ? -1 : i - this.model.stickyCount;
    }
    contains(e, t) {
      const n = this.model.indexOf(e, void 0, t);
      return n >= this.model.stickyCount && n < this.model.count;
    }
    filter(e) {
      return !this.model.isSticky(e);
    }
  };
My(), I(), Si(), Ar(), Qt();
var bjn = {
  id: "loading~spin"
};
function Xzp(e) {
  const o = .8999999999999999,
    a = [];
  for (let c = 0; c < 8; c++) {
    const u = (c * 45 - 90) * Math.PI / 180,
      h = Math.cos(u),
      p = Math.sin(u),
      g = 5.25 + h * 2.625,
      f = 5.25 + p * 2.625,
      v = 5.25 + h * 4.3785,
      b = 5.25 + p * 4.3785;
    a.push(`<line x1="${g.toFixed(2)}" y1="${f.toFixed(2)}" x2="${v.toFixed(2)}" y2="${b.toFixed(2)}" stroke="${e}" stroke-width="${o.toFixed(2)}" stroke-linecap="round"/>`);
  }
  return `<svg width="12" height="12" viewBox="0 0 ${10.5.toFixed(2)} ${10.5.toFixed(2)}" xmlns="http://www.w3.org/2000/svg" fill="none">${a.join("")}</svg>`;
}
var T2y = Xzp("#424242"),
  E2y = Xzp("#cccccc"),
  I2y = {
    dark: Ae.parse(`data:image/svg+xml;utf8,${encodeURIComponent(E2y)}`),
    light: Ae.parse(`data:image/svg+xml;utf8,${encodeURIComponent(T2y)}`)
  };
function x2y() {
  const s = .8999999999999999,
    o = "http://www.w3.org/2000/svg",
    a = document.createElementNS(o, "svg");
  a.setAttribute("width", String(12)), a.setAttribute("height", String(12)), a.setAttribute("viewBox", `0 0 ${10.5.toFixed(2)} ${10.5.toFixed(2)}`), a.setAttribute("fill", "none");
  for (let l = 0; l < 8; l++) {
    const h = (l * 45 - 90) * Math.PI / 180,
      p = Math.cos(h),
      g = Math.sin(h),
      f = 5.25 + p * 2.625,
      v = 5.25 + g * 2.625,
      b = 5.25 + p * 4.3785,
      y = 5.25 + g * 4.3785,
      w = document.createElementNS(o, "line");
    w.setAttribute("x1", f.toFixed(2)), w.setAttribute("y1", v.toFixed(2)), w.setAttribute("x2", b.toFixed(2)), w.setAttribute("y2", y.toFixed(2)), w.setAttribute("stroke", "currentColor"), w.setAttribute("stroke-width", s.toFixed(2)), w.setAttribute("stroke-linecap", "round"), a.appendChild(w);
  }
  const c = document.createElement("div");
  return c.appendChild(a), c;
}
function cSr(e) {
  return e.isBlocked ? Oe.question : e.isGenerating || e.isAwaitingBackgroundTaskResume ? bjn : e.isDraft ? Oe.editTwo : e.isArchived ? Oe.archive : Oe.checkCircled;
}
function A2y(e) {
  return e ? bjn : Oe.cloudTwo;
}
function rra(e) {
  return e.id === bjn.id ? {
    iconPath: I2y
  } : {
    iconClass: Ft.asClassName(e)
  };
}
BN(), I(), ro(), DN();
function tat(e) {
  const t = e?.getContextKeyValue(nNe);
  return t !== void 0 ? t : rn.document.body.classList.contains(CBn);
}
DN(), Frt(), Ty(), T8(), rl(), Tg(), dHe(), ea(), Gc(), qx(), $i(), Ks(), Ul(), ep(), Tu(), O$e(), W0(), TH(), I(), e_(), Jt(), qn(), ro(), AF(), Id(), DN();
function sra(e) {
  const {
      contextKeyService: t,
      layoutService: n,
      storageService: i,
      experimentService: r,
      editorGroupsContainer: s
    } = e,
    o = tat(t),
    a = aI(i, r),
    c = n.getSideBarPosition() === 0 ? "left" : "right",
    l = c === "left" ? "right" : "left",
    u = n.isVisible("workbench.parts.sidebar"),
    h = n.isVisible("workbench.parts.unifiedsidebar"),
    p = n.isVisible("workbench.parts.auxiliarybar"),
    g = t.getContextKeyValue(ype.key) === !0,
    f = c === "left" ? !u : !h && !p,
    v = c === "left" ? !h && !p : !u,
    b = c === "left" ? !u : !h,
    y = c === "left" ? !h : !u,
    w = s.groups.every(E => E.isEmpty);
  return {
    noTitlebarLayoutEnabled: o,
    isEditorVisible: n.isVisible("workbench.parts.editor", rn),
    isChatMaximized: g,
    primarySidebarPosition: c,
    unifiedSidebarPosition: l,
    isPrimarySidebarVisible: u,
    isUnifiedSidebarVisible: h,
    isAuxiliaryBarVisible: p,
    isLeftEdgeEmpty: f,
    isRightEdgeEmpty: v,
    isLeftSidebarHidden: b,
    isRightSidebarHidden: y,
    isChatEditorGroupEnabled: a,
    isAllMainEditorGroupsEmpty: w,
    isPanelVisible: n.isVisible("workbench.parts.panel"),
    panelPosition: n.getPanelPosition()
  };
}
function Zzp(e, t) {
  const n = sra(t);
  if (!Di || !n.noTitlebarLayoutEnabled) return;
  const i = Ii(e),
    r = yV(i) || E8(t.configurationService),
    s = aee(i),
    o = r ? 0 : xph(s),
    c = t.layoutService.activityBarDirection === "vertical" && t.layoutService.getSideBarPosition() === 0 && t.layoutService.isVisible("workbench.parts.activitybar") ? t.layoutService.getContainer(i, "workbench.parts.activitybar")?.offsetWidth ?? 0 : 0;
  if (e.closest(".part.auxiliarybar") !== null) return n.primarySidebarPosition === "left" && n.isChatMaximized && !n.isPrimarySidebarVisible ? o : void 0;
  if (n.isLeftEdgeEmpty) return Math.max(o - c, 0);
}
var ora = "--traffic-lights-offset-adjusted",
  Qzp = `var(${ora}, 0px)`;
function ara(e, t) {
  const n = e.document.documentElement;
  if (!Di || t) {
    n.style.setProperty(ora, "0px");
    return;
  }
  const i = aee(e),
    r = xph(i);
  n.style.setProperty(ora, `${r}px`);
}
function Jzp(e) {
  if (!e.noTitlebarLayoutEnabled) return "titlebar";
  if (e.isChatEditorGroupEnabled) {
    if (e.isAuxiliaryBarVisible && e.unifiedSidebarPosition === "left") return "titlebar";
    const t = e.isLeftEdgeEmpty && e.isAllMainEditorGroupsEmpty;
    return e.isLeftSidebarHidden && !t ? "editor-tabs" : "titlebar";
  } else {
    const t = !e.isEditorVisible || e.isAllMainEditorGroupsEmpty;
    return e.isLeftEdgeEmpty && !t ? "editor-tabs" : "titlebar";
  }
}
function R2y(e) {
  return e.noTitlebarLayoutEnabled ? e.isChatEditorGroupEnabled ? "editor-tabs" : Jzp(e) : "titlebar";
}
function M2y(e) {
  if (!e.noTitlebarLayoutEnabled) return "titlebar";
  if (e.isChatEditorGroupEnabled) {
    if (e.isAuxiliaryBarVisible && e.unifiedSidebarPosition === "right") return "titlebar";
    const t = e.primarySidebarPosition === "right" && (e.isEditorVisible || e.isPanelVisible) && e.isAllMainEditorGroupsEmpty,
      n = e.isRightEdgeEmpty && e.isPanelVisible && (!e.isEditorVisible || e.panelPosition === 1 || e.panelPosition === 3);
    return e.isRightSidebarHidden && !t && !n ? "editor-tabs" : "titlebar";
  } else {
    const t = !e.isEditorVisible || e.isAllMainEditorGroupsEmpty;
    return e.isRightEdgeEmpty && !t ? "editor-tabs" : "titlebar";
  }
}
HEe(), x4(), I(), ut(), BY(), Jt(), ow(), tg(), zo(), we(), mm(), ni(), dn(), ka(), nt(), ao(), tr(), tc(), us(), BA(), Nc(), Id(), Ir(), e_(), ii(), j8(), ID(), pN(), qx(), x4(), Gc(), qn(), Ul(), XC(), kg(), Kft(), Ks();