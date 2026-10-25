var Hpa = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.viewDescriptorService = e, this.paneCompositeService = t, this.contextKeyService = n, this.layoutService = i, this.editorService = r, this._onDidChangeViewVisibility = this._register(new be()), this.onDidChangeViewVisibility = this._onDidChangeViewVisibility.event, this._onDidChangeViewContainerVisibility = this._register(new be()), this.onDidChangeViewContainerVisibility = this._onDidChangeViewContainerVisibility.event, this._onDidChangeFocusedView = this._register(new be()), this.onDidChangeFocusedView = this._onDidChangeFocusedView.event, this.viewContainerDisposables = this._register(new fo()), this.workbenchCommandRegistry = s, this.viewDisposable = new Map(), this.enabledViewContainersContextKeys = new Map(), this.visibleViewContextKeys = new Map(), this.viewPaneContainers = new Map(), this._register(en(() => {
      this.viewDisposable.forEach(o => o.dispose()), this.viewDisposable.clear();
    })), this.viewDescriptorService.viewContainers.forEach(o => this.onDidRegisterViewContainer(o, this.viewDescriptorService.getViewContainerLocation(o))), this._register(this.viewDescriptorService.onDidChangeViewContainers(({
      added: o,
      removed: a
    }) => this.onDidChangeContainers(o, a))), this._register(this.viewDescriptorService.onDidChangeContainerLocation(({
      viewContainer: o,
      from: a,
      to: c
    }) => this.onDidChangeContainerLocation(o, a, c))), this._register(this.paneCompositeService.onDidPaneCompositeOpen(o => this._onDidChangeViewContainerVisibility.fire({
      id: o.composite.getId(),
      visible: !0,
      location: o.viewContainerLocation
    }))), this._register(this.paneCompositeService.onDidPaneCompositeClose(o => this._onDidChangeViewContainerVisibility.fire({
      id: o.composite.getId(),
      visible: !1,
      location: o.viewContainerLocation
    }))), this.focusedViewContextKey = bT.bindTo(n);
  }
  onViewsAdded(e) {
    for (const t of e) this.onViewsVisibilityChanged(t, t.isBodyVisible());
  }
  onViewsVisibilityChanged(e, t) {
    this.getOrCreateActiveViewContextKey(e).set(t), this._onDidChangeViewVisibility.fire({
      id: e.id,
      visible: t
    });
  }
  onViewsRemoved(e) {
    for (const t of e) this.onViewsVisibilityChanged(t, !1);
  }
  getOrCreateActiveViewContextKey(e) {
    const t = DBo(e.id);
    let n = this.visibleViewContextKeys.get(t);
    return n || (n = new Mt(t, !1).bindTo(this.contextKeyService), this.visibleViewContextKeys.set(t, n)), n;
  }
  onDidChangeContainers(e, t) {
    for (const {
      container: n,
      location: i
    } of t) this.onDidDeregisterViewContainer(n, i);
    for (const {
      container: n,
      location: i
    } of e) this.onDidRegisterViewContainer(n, i);
  }
  onDidRegisterViewContainer(e, t) {
    this.registerPaneComposite(e, t);
    const n = new We(),
      i = this.viewDescriptorService.getViewContainerModel(e);
    this.onViewDescriptorsAdded(i.allViewDescriptors, e), n.add(i.onDidChangeAllViewDescriptors(({
      added: r,
      removed: s
    }) => {
      this.onViewDescriptorsAdded(r, e), this.onViewDescriptorsRemoved(s);
    })), this.updateViewContainerEnablementContextKey(e), n.add(i.onDidChangeActiveViewDescriptors(() => this.updateViewContainerEnablementContextKey(e))), n.add(this.registerOpenViewContainerAction(e)), this.viewContainerDisposables.set(e.id, n);
  }
  onDidDeregisterViewContainer(e, t) {
    this.deregisterPaneComposite(e, t), this.viewContainerDisposables.deleteAndDispose(e.id);
  }
  onDidChangeContainerLocation(e, t, n) {
    this.deregisterPaneComposite(e, t), this.registerPaneComposite(e, n), this.layoutService.isVisible(d0r(n)) && this.viewDescriptorService.getViewContainersByLocation(n).filter(i => this.isViewContainerActive(i.id)).length === 1 && this.openViewContainer(e.id);
  }
  onViewDescriptorsAdded(e, t) {
    if (this.viewDescriptorService.getViewContainerLocation(t) !== null) for (const i of e) {
      const r = new We();
      r.add(this.registerOpenViewAction(i)), r.add(this.registerFocusViewAction(i, t.title)), r.add(this.registerResetViewLocationAction(i)), this.viewDisposable.set(i, r);
    }
  }
  onViewDescriptorsRemoved(e) {
    for (const t of e) {
      const n = this.viewDisposable.get(t);
      n && (n.dispose(), this.viewDisposable.delete(t));
    }
  }
  updateViewContainerEnablementContextKey(e) {
    let t = this.enabledViewContainersContextKeys.get(e.id);
    t || (t = this.contextKeyService.createKey(u0r(e.id), !1), this.enabledViewContainersContextKeys.set(e.id, t)), t.set(!(e.hideIfEmpty && this.viewDescriptorService.getViewContainerModel(e).activeViewDescriptors.length === 0));
  }
  async openComposite(e, t, n) {
    return this.paneCompositeService.openPaneComposite(e, t, n);
  }
  getComposite(e, t) {
    return this.paneCompositeService.getPaneComposite(e, t);
  }
  isViewContainerVisible(e) {
    const t = this.viewDescriptorService.getViewContainerById(e);
    if (!t) return !1;
    const n = this.viewDescriptorService.getViewContainerLocation(t);
    return n === null ? !1 : this.paneCompositeService.getActivePaneComposite(n)?.getId() === e;
  }
  isViewContainerActive(e) {
    const t = this.viewDescriptorService.getViewContainerById(e);
    return t ? t.hideIfEmpty ? this.viewDescriptorService.getViewContainerModel(t).activeViewDescriptors.length > 0 : !0 : !1;
  }
  getVisibleViewContainer(e) {
    const t = this.paneCompositeService.getActivePaneComposite(e)?.getId();
    return t ? this.viewDescriptorService.getViewContainerById(t) : null;
  }
  getActiveViewPaneContainerWithId(e) {
    const t = this.viewDescriptorService.getViewContainerById(e);
    return t ? this.getActiveViewPaneContainer(t) : null;
  }
  async openViewContainer(e, t) {
    const n = this.viewDescriptorService.getViewContainerById(e);
    if (n) {
      const i = this.viewDescriptorService.getViewContainerLocation(n);
      if (i !== null) return (await this.paneCompositeService.openPaneComposite(e, i, t)) || null;
    }
    return null;
  }
  async closeViewContainer(e) {
    const t = this.viewDescriptorService.getViewContainerById(e);
    if (t) {
      const n = this.viewDescriptorService.getViewContainerLocation(t),
        i = n !== null && this.paneCompositeService.getActivePaneComposite(n);
      if (n !== null) return i ? this.layoutService.setPartHidden(!0, d0r(n)) : void 0;
    }
  }
  isViewVisible(e) {
    return this.getActiveViewWithId(e)?.isBodyVisible() || !1;
  }
  getActiveViewWithId(e) {
    const t = this.viewDescriptorService.getViewContainerByViewId(e);
    if (t) {
      const n = this.getActiveViewPaneContainer(t);
      if (n) return n.getView(e);
    }
    return null;
  }
  getViewWithId(e) {
    const t = this.viewDescriptorService.getViewContainerByViewId(e);
    if (t) {
      const n = this.viewPaneContainers.get(t.id);
      if (n) return n.getView(e);
    }
    return null;
  }
  getFocusedView() {
    const e = this.contextKeyService.getContextKeyValue(bT.key) ?? "";
    return this.viewDescriptorService.getViewDescriptorById(e.toString());
  }
  getFocusedViewName() {
    const e = this.editorService.activeTextEditorControl?.hasTextFocus() ? k(13344, null) : void 0;
    return this.getFocusedView()?.name?.value ?? e ?? "";
  }
  async openView(e, t) {
    const n = this.viewDescriptorService.getViewContainerByViewId(e);
    if (!n || !this.viewDescriptorService.getViewContainerModel(n).activeViewDescriptors.some(s => s.id === e)) return null;
    const i = this.viewDescriptorService.getViewContainerLocation(n),
      r = this.getComposite(n.id, i);
    if (r) {
      const s = await this.openComposite(r.id, i);
      if (s && s.openView) return s.openView(e, t) || null;
      t && s?.focus();
    }
    return null;
  }
  closeView(e) {
    const t = this.viewDescriptorService.getViewContainerByViewId(e);
    if (t) {
      const n = this.getActiveViewPaneContainer(t);
      if (n) {
        const i = n.getView(e);
        if (i) if (n.views.length === 1) {
          const r = this.viewDescriptorService.getViewContainerLocation(t);
          r === 0 ? this.paneCompositeService.hideActivePaneComposite(r) : (r === 1 || r === 2) && this.paneCompositeService.hideActivePaneComposite(r), this.focusedViewContextKey.get() === e && this.focusedViewContextKey.reset();
        } else i.setExpanded(!1);
      }
    }
  }
  getActiveViewPaneContainer(e) {
    const t = this.viewDescriptorService.getViewContainerLocation(e);
    if (t === null) return null;
    const n = this.paneCompositeService.getActivePaneComposite(t);
    return n?.getId() === e.id && n.getViewPaneContainer() || null;
  }
  getViewProgressIndicator(e) {
    const t = this.viewDescriptorService.getViewContainerByViewId(e);
    if (!t) return;
    const n = this.viewPaneContainers.get(t.id);
    if (!n) return;
    const i = n.getView(e);
    if (i) return n.isViewMergedWithContainer() ? this.getViewContainerProgressIndicator(t) : i.getProgressIndicator();
  }
  getViewContainerProgressIndicator(e) {
    const t = this.viewDescriptorService.getViewContainerLocation(e);
    if (t !== null) return this.paneCompositeService.getProgressIndicator(e.id, t);
  }
  registerOpenViewContainerAction(e) {
    const t = new We();
    if (e.openCommandActionDescriptor) {
      const {
          id: n,
          mnemonicTitle: i,
          keybindings: r,
          order: s
        } = e.openCommandActionDescriptor ?? {
          id: e.id
        },
        o = e.openCommandActionDescriptor.title ?? e.title,
        a = this;
      if (t.add(this.workbenchCommandRegistry.registerAction2(class extends vt {
        constructor() {
          super({
            id: n,
            get title() {
              const l = a.viewDescriptorService.getViewContainerLocation(e),
                u = typeof o == "string" ? o : o.value,
                h = typeof o == "string" ? o : o.original;
              return l === 0 ? {
                value: k(13345, null, u),
                original: `Show ${h}`
              } : {
                value: k(13346, null, u),
                original: `Toggle ${h}`
              };
            },
            category: Kn.View,
            precondition: he.has(u0r(e.id)),
            keybinding: r ? {
              ...r,
              weight: 200
            } : void 0,
            f1: !0
          });
        }
        async run(l) {
          const u = l.get(ys),
            h = l.get(ah),
            p = l.get(Vc),
            g = l.get(Oc),
            f = h.getViewContainerLocation(e);
          switch (f) {
            case 2:
            case 0:
              {
                const v = f === 0 ? "workbench.parts.sidebar" : "workbench.parts.auxiliarybar";
                !g.isViewContainerVisible(e.id) || !p.hasFocus(v) ? await g.openViewContainer(e.id, !0) : u.activeGroup.focus();
                break;
              }
            case 1:
              !g.isViewContainerVisible(e.id) || !p.hasFocus("workbench.parts.panel") ? await g.openViewContainer(e.id, !0) : g.closeViewContainer(e.id);
              break;
          }
        }
      })), i) {
        const c = this.viewDescriptorService.getDefaultViewContainerLocation(e);
        t.add(Fn.appendMenuItem(Le.MenubarViewMenu, {
          command: {
            id: n,
            title: i
          },
          group: c === 0 ? "3_sidebar" : c === 2 ? "4_auxbar" : "5_panel",
          when: he.and(he.has(u0r(e.id)), he.notEquals(nI.key, !0)),
          order: s ?? Number.MAX_VALUE
        }));
      }
    }
    return t;
  }
  registerOpenViewAction(e) {
    const t = new We(),
      n = e.openCommandActionDescriptor?.title ?? e.name,
      i = e.openCommandActionDescriptor?.id ?? `${e.id}.open`,
      r = this;
    if (t.add(this.workbenchCommandRegistry.registerAction2(class extends vt {
      constructor() {
        super({
          id: i,
          get title() {
            const o = r.viewDescriptorService.getViewLocationById(e.id),
              a = typeof n == "string" ? n : n.value,
              c = typeof n == "string" ? n : n.original;
            return o === 0 ? {
              value: k(13347, null, a),
              original: `Show ${c}`
            } : {
              value: k(13348, null, a),
              original: `Toggle ${c}`
            };
          },
          category: Kn.View,
          precondition: he.has(`${e.id}.active`),
          keybinding: e.openCommandActionDescriptor?.keybindings ? {
            ...e.openCommandActionDescriptor.keybindings,
            weight: 200
          } : void 0,
          f1: e.openCommandActionDescriptor ? !0 : void 0,
          metadata: {
            description: k(13349, null, e.name.value),
            args: [{
              name: "options",
              schema: {
                type: "object",
                properties: {
                  preserveFocus: {
                    type: "boolean",
                    default: !1,
                    description: k(13350, null)
                  }
                }
              }
            }]
          }
        });
      }
      async run(o, a) {
        const c = o.get(ys),
          l = o.get(ah),
          u = o.get(Vc),
          h = o.get(Oc),
          p = o.get(Tn);
        if (bT.getValue(p) === e.id && !a?.preserveFocus) {
          const f = l.getViewLocationById(e.id);
          l.getViewLocationById(e.id) === 0 ? c.activeGroup.focus() : f !== null && u.setPartHidden(!0, d0r(f));
        } else await h.openView(e.id, !a?.preserveFocus);
      }
    })), e.openCommandActionDescriptor?.mnemonicTitle) {
      const s = this.viewDescriptorService.getDefaultContainerById(e.id);
      if (s) {
        const o = this.viewDescriptorService.getDefaultViewContainerLocation(s),
          a = e.id === "terminal";
        t.add(Fn.appendMenuItem(Le.MenubarViewMenu, {
          command: {
            id: i,
            title: e.openCommandActionDescriptor.mnemonicTitle
          },
          group: o === 0 ? "3_sidebar" : o === 2 ? "4_auxbar" : "5_panel",
          when: he.and(he.has(`${e.id}.active`), a ? void 0 : he.notEquals(nI.key, !0)),
          order: e.openCommandActionDescriptor.order ?? Number.MAX_VALUE
        }));
      }
    }
    return t;
  }
  registerFocusViewAction(e, t) {
    const n = e.focusCommand ? e.focusCommand.id : `${e.id}.focus`;
    return this.workbenchCommandRegistry.registerAction2(class extends vt {
      constructor() {
        const r = De(13351, "Focus on {0} View", e.name.value);
        super({
          id: n,
          title: r,
          category: t,
          menu: [{
            id: Le.CommandPalette,
            when: e.when ?? void 0
          }],
          keybinding: {
            when: he.has(`${e.id}.active`),
            weight: 200,
            primary: e.focusCommand?.keybindings?.primary,
            secondary: e.focusCommand?.keybindings?.secondary,
            linux: e.focusCommand?.keybindings?.linux,
            mac: e.focusCommand?.keybindings?.mac,
            win: e.focusCommand?.keybindings?.win
          },
          metadata: {
            description: r.value,
            args: [{
              name: "focusOptions",
              description: "Focus Options",
              schema: {
                type: "object",
                properties: {
                  preserveFocus: {
                    type: "boolean",
                    default: !1
                  }
                }
              }
            }]
          }
        });
      }
      run(r, s) {
        r.get(Oc).openView(e.id, !s?.preserveFocus);
      }
    });
  }
  registerResetViewLocationAction(e) {
    return this.workbenchCommandRegistry.registerAction2(class extends vt {
      constructor() {
        super({
          id: `${e.id}.resetViewLocation`,
          title: De(13352, "Reset Location"),
          menu: [{
            id: Le.ViewTitleContext,
            when: he.and(he.equals("view", e.id), he.equals(`${e.id}.defaultViewLocation`, !1)),
            group: "1_hide",
            order: 2
          }]
        });
      }
      run(n) {
        const i = n.get(ah),
          r = i.getDefaultContainerById(e.id),
          s = i.getViewContainerModel(r);
        if (r.hideIfEmpty && s.visibleViewDescriptors.length === 0) {
          const o = i.getDefaultViewContainerLocation(r);
          i.moveViewContainerToLocation(r, o, void 0, this.desc.id);
        }
        i.moveViewsToContainer([e], r, void 0, this.desc.id), n.get(Oc).openView(e.id, !0);
      }
    });
  }
  registerPaneComposite(e, t) {
    const n = this;
    let i = class extends sia {
      constructor(r, s, o, a, c, l) {
        super(e.id, s, o, a, c, l, r);
      }
      createViewPaneContainer(r) {
        const s = this._register(new We()),
          o = n.createViewPaneContainer(r, e, t, s, this.instantiationService);
        return o instanceof l0r || s.add(It.any(o.onDidAddViews, o.onDidRemoveViews, o.onTitleAreaUpdate)(() => {
          this.updateTitleArea();
        })), o;
      }
    };
    i = re([C(0, ei), C(1, _n), C(2, wt), C(3, Gr), C(4, Jo), C(5, Ua)], i), yn.as(gfm(t)).registerPaneComposite(tPy.create(i, e.id, typeof e.title == "string" ? e.title : e.title.value, ns(e.icon) ? e.icon : void 0, e.order, e.requestedIndex, e.icon instanceof Ae ? e.icon : void 0));
  }
  deregisterPaneComposite(e, t) {
    yn.as(gfm(t)).deregisterPaneComposite(e.id);
  }
  createViewPaneContainer(e, t, n, i, r) {
    const s = r.createInstance(t.ctorDescriptor.ctor, ...(t.ctorDescriptor.staticArguments || []));
    return this.viewPaneContainers.set(s.getId(), s), i.add(en(() => this.viewPaneContainers.delete(s.getId()))), i.add(s.onDidAddViews(o => this.onViewsAdded(o))), i.add(s.onDidChangeViewVisibility(o => this.onViewsVisibilityChanged(o, o.isBodyVisible()))), i.add(s.onDidRemoveViews(o => this.onViewsRemoved(o))), i.add(s.onDidFocusView(o => {
      this.focusedViewContextKey.get() !== o.id && (this.focusedViewContextKey.set(o.id), this._onDidChangeFocusedView.fire());
    })), i.add(s.onDidBlurView(o => {
      this.focusedViewContextKey.get() === o.id && (this.focusedViewContextKey.reset(), this._onDidChangeFocusedView.fire());
    })), s;
  }
};
Hpa = re([C(0, ah), C(1, UC), C(2, Tn), C(3, Vc), C(4, hn), C(5, f4)], Hpa);
function u0r(e) {
  return `viewContainer.${e}.enabled`;
}
function gfm(e) {
  switch (e) {
    case 2:
      return OIe.Auxiliary;
    case 1:
      return OIe.Panels;
    case 0:
    default:
      return OIe.Viewlets;
  }
}
function d0r(e) {
  switch (e) {
    case 2:
      return "workbench.parts.auxiliarybar";
    case 1:
      return "workbench.parts.panel";
    case 0:
    default:
      return "workbench.parts.sidebar";
  }
}
un(Oc, Hpa, 0);
var nOS = Et("<div><div>"),
  iOS = Et("<span>"),
  rOS = Et("<div class=sidebar-list-item><div><span></span></div><div><span>"),
  $qn = Et("<div>"),
  sOS = Et("<div><div><div class=sidebar2-item-icon-anysphere><div>");
function ffm(e, t) {
  if (Ae.isUri(e)) {
    const n = PE(e),
      i = new Zre();
    i.update(n);
    const r = `sidebarpart2-activity-${t.replace(/\./g, "-")}-${i.digest()}`,
      s = `.${r}`;
    return FW(s, `
				mask: ${n} no-repeat 50% 50%;
				mask-size: 16px;
				-webkit-mask: ${n} no-repeat 50% 50%;
				-webkit-mask-size: 16px;
				width: 16px;
				height: 16px;
				background-color: var(--vscode-icon-foreground);
			`), r;
  } else if (Ft.isThemeIcon(e)) return Ft.asClassName(e);
  return "";
}
var h0r = {
  height: "26px",
  display: "flex",
  "flex-direction": "row",
  "border-width": "0",
  "box-sizing": "border-box",
  "align-items": "center",
  padding: "6px 8px",
  margin: "2px",
  width: "26px",
  "justify-content": "center",
  cursor: "pointer"
};
function vfm(e) {
  const [t, n] = $t(h0r);
  sn(() => {
    e.selected ? n({
      ...h0r
    }) : n(h0r);
  });
  const i = He(() => ffm(e.viewContainer.icon, e.viewContainer.id));
  return (() => {
    var r = nOS(),
      s = r.firstChild;
    return r.addEventListener("contextmenu", o => {
      e.onContextMenu(o);
    }), r.addEventListener("click", () => {
      e.onSelect();
    }), s.style.setProperty("align-items", "center"), s.style.setProperty("justify-content", "center"), s.style.setProperty("font-size", "16px"), s.style.setProperty("min-width", "16px"), s.style.setProperty("min-height", "16px"), s.style.setProperty("display", "flex"), Dn(o => {
      var a = t(),
        c = `sidebar2-item-icon-anysphere ${e.selected ? "sidebar-list-item-selected" : ""}`,
        l = i();
      return o.e = Oa(r, a, o.e), c !== o.t && Ki(r, o.t = c), l !== o.a && Ki(s, o.a = l), o;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), r;
  })();
}
function _fm(e) {
  const t = o0r(),
    n = He(() => ffm(e.viewContainer.icon, e.viewContainer.id));
  return (() => {
    var i = rOS(),
      r = i.firstChild,
      s = r.firstChild,
      o = r.nextSibling,
      a = o.firstChild;
    return i.addEventListener("click", () => {
      e.selectContainer(e.viewContainer.id);
    }), i.style.setProperty("padding-left", "16px"), i.style.setProperty("padding-right", "16px"), i.style.setProperty("padding-top", "3px"), i.style.setProperty("padding-bottom", "3px"), i.style.setProperty("display", "flex"), i.style.setProperty("flex-direction", "row"), i.style.setProperty("align-items", "center"), i.style.setProperty("justify-content", "space-between"), r.style.setProperty("display", "flex"), r.style.setProperty("flex-direction", "row"), r.style.setProperty("align-items", "center"), s.style.setProperty("padding-right", "4px"), s.style.setProperty("align-items", "center"), s.style.setProperty("justify-content", "center"), Fe(r, () => typeof e.viewContainer.title == "string" ? e.viewContainer.title : e.viewContainer.title.value, null), Fe(r, _e(Dt, {
      get when() {
        return e.extraInfo?.shortcut;
      },
      get children() {
        var c = iOS();
        return c.style.setProperty("margin-left", "6px"), c.style.setProperty("opacity", "0.5"), Fe(c, () => e.extraInfo?.shortcut), c;
      }
    }), null), o.style.setProperty("display", "flex"), o.style.setProperty("flex-direction", "row"), o.style.setProperty("align-items", "center"), a.addEventListener("click", c => {
      USe(e.viewContainer.id, t.sidebarData) ? (t.setSidebarData("pinnedViewContainerIDs", t.sidebarData.pinnedViewContainerIDs.filter(l => l !== e.viewContainer.id)), Uqn(t.storageService, t.sidebarData)) : (t.setSidebarData("pinnedViewContainerIDs", t.sidebarData.pinnedViewContainerIDs.concat(e.viewContainer.id)), Uqn(t.storageService, t.sidebarData)), c.stopPropagation();
    }), a.style.setProperty("cursor", "pointer"), a.style.setProperty("border-radius", "5px"), a.style.setProperty("padding", "2px"), a.style.setProperty("align-items", "center"), a.style.setProperty("justify-content", "center"), Dn(c => {
      var l = e.viewContainer.id === t.sidebarData.activeViewContainerID,
        u = n(),
        h = Ft.asClassName(Oe.pinned) + " sidebar-2-pinned-icon" + (USe(e.viewContainer.id, t.sidebarData) ? "" : " sidebar-2-pinned-icon-not-pinned");
      return l !== c.e && i.classList.toggle("sidebar-list-item-selected", c.e = l), u !== c.t && Ki(s, c.t = u), h !== c.a && Ki(a, c.a = h), c;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), i;
  })();
}
function oOS(e) {
  const t = Z2S(e.viewContainer.id);
  return (() => {
    var n = $qn();
    return ou(t, n, () => !0), Fe(n, _e(_fm, {
      get viewContainer() {
        return e.viewContainer;
      },
      get selectContainer() {
        return e.selectContainer;
      },
      get extraInfo() {
        return e.extraInfo;
      }
    })), Dn(i => (i = t.isActiveDraggable ? .5 : 1) != null ? n.style.setProperty("opacity", i) : n.style.removeProperty("opacity")), n;
  })();
}
function aOS(e) {
  const t = o0r(),
    n = pEt(),
    [i, r] = $t(0),
    [s, o] = $t([]),
    [a, c] = $t([]),
    [l, u] = $t([]),
    [h, p] = $t(!1),
    [g, f] = $t(void 0),
    [v, b] = $t(!1);
  sn(() => {
    USe(t.sidebarData.activeViewContainerID, t.sidebarData) ? f(void 0) : f(t.sidebarData.viewContainers.elements.find(O => O.id === t.sidebarData.activeViewContainerID));
  });
  const y = He(() => Math.min(l().length, Math.floor(i() / 40) - 1 - (g() !== void 0 ? 1 : 0)));
  sn(() => {
    const O = s().map(F => {
      const H = t.viewDescriptorService.getViewContainerModel(F);
      return t.contextKeyService.createKey(u0r(F.id), !1).set(!0), {
        shortcut: (H.keybindingId ? t.keybindingService.lookupKeybinding(H.keybindingId) : null)?.getLabel() ?? void 0
      };
    });
    c(O);
  }), sn(() => {
    t.sidebarData.activeViewContainerID && p(!1);
  }), sn(() => {
    s().find(F => F.id === t.sidebarData.activeViewContainerID)?.wantsActionToolbar === !0 ? b(!0) : b(!1);
  }), sn(() => {
    v() ? t.setSidebarData("heightOfTitle", 70) : t.setSidebarData("heightOfTitle", 35);
  });
  const w = () => {
    const O = t.sidebarData.viewContainers.elements.slice(0);
    O.sort((F, H) => {
      const B = USe(F.id, t.sidebarData),
        G = USe(H.id, t.sidebarData);
      if (B && !G) return -1;
      if (!B && G) return 1;
      const j = t.sidebarData.viewContainerOrders[F.id]?.order ?? F.order,
        q = t.sidebarData.viewContainerOrders[H.id]?.order ?? H.order;
      if (wf(q)) return -1;
      if (wf(j)) return 1;
      if (j !== q) return j - q;
      const z = t.sidebarData.viewContainerOrders[F.id]?.secondaryOrder ?? Math.abs(Math.sin(parseInt(F.id.replace(/\./g, ""), 36))),
        Y = t.sidebarData.viewContainerOrders[H.id]?.secondaryOrder ?? Math.abs(Math.sin(parseInt(H.id.replace(/\./g, ""), 36)));
      return z - Y;
    }), o(O);
  };
  sn(() => {
    w();
  }), sn(() => {
    u(s().filter(O => USe(O.id, t.sidebarData)));
  });
  const E = O => {
    O !== t.sidebarData.activeViewContainerID && t.openPaneComposite(O, !0), p(!1);
  };
  let x;
  il(() => {
    const O = new ResizeObserver(F => {
      for (const H of F) {
        const {
          width: B
        } = H.contentRect;
        r(B);
      }
    });
    x && O.observe(x), Rn(() => {
      O.disconnect();
    });
  });
  const A = ({
    draggable: O,
    droppable: F
  }) => {
    if (O && F) {
      let H = s(),
        B = H.findIndex(q => q.id === O.id),
        G = H.findIndex(q => q.id === F.id);
      const j = USe(H[B]?.id, t.sidebarData);
      if (H = H.filter(q => USe(q.id, t.sidebarData) === j), j || (B -= l().length, G -= l().length), G = Math.max(0, Math.min(G, H.length - 1)), B !== G && B >= 0) {
        G += B < G ? 1 : 0;
        const q = G >= 1 ? t.sidebarData.viewContainerOrders[H[G - 1]?.id]?.order ?? H[G - 1]?.order ?? 1e4 : -1,
          z = t.sidebarData.viewContainerOrders[H[G]?.id]?.order ?? H[G]?.order ?? 1e4,
          Y = (q + z) / 2;
        let Z = Math.abs(Math.sin(parseInt(H[B].id.replace(/\./g, ""), 36)));
        if (q === z) {
          const X = t.sidebarData.viewContainerOrders[H[G - 1]?.id]?.secondaryOrder ?? Math.abs(Math.sin(parseInt((G >= 1 ? H[G - 1].id ?? "000000" : "000000").replace(/\./g, ""), 36))),
            K = t.sidebarData.viewContainerOrders[H[G]?.id]?.secondaryOrder ?? Math.abs(Math.sin(parseInt((H[G]?.id ?? "ZZZZZZZ").replace(/\./g, ""), 36)));
          Z = (X + K) / 2;
        }
        t.setSidebarData("viewContainerOrders", H[B].id, {
          order: Y,
          secondaryOrder: Z
        }), Uqn(t.storageService, t.sidebarData);
      }
    }
  };
  il(() => {
    const O = t.viewDescriptorService.onDidChangeContainerLocation(() => {
      w();
    });
    Rn(() => {
      O.dispose();
    });
  });
  const M = O => {
      const F = [],
        H = typeof O.title == "string" ? O.title : O.title.value,
        B = t.viewDescriptorService.getViewContainerModel(O);
      if (B.keybindingId) {
        const K = t.keybindingService.lookupKeybinding(B.keybindingId)?.getLabel();
        F.push(uh({
          id: "configureKeybinding",
          label: K ? `${k(3927, null)}	${K}` : k(3928, null),
          run: () => {
            t.commandService.executeCommand("workbench.action.openGlobalKeybindings", B.keybindingId);
          }
        }));
      }
      const G = USe(O.id, t.sidebarData);
      F.push(uh({
        id: "togglePin",
        label: k(G ? 3929 : 3930, null, H),
        enabled: !G || t.sidebarData.pinnedViewContainerIDs.length > 1,
        run: () => {
          USe(O.id, t.sidebarData) ? t.setSidebarData("pinnedViewContainerIDs", t.sidebarData.pinnedViewContainerIDs.filter(K => K !== O.id)) : t.setSidebarData("pinnedViewContainerIDs", t.sidebarData.pinnedViewContainerIDs.concat(O.id)), Uqn(t.storageService, t.sidebarData);
        }
      }));
      const j = t.viewDescriptorService.getViewContainerLocation(O),
        q = t.contextKeyService.createScoped(document.createElement("div"));
      q.createKey("viewContainer", O.id), j !== null && q.createKey("viewContainerLocation", Unt(j));
      const z = t.menuService.getMenuActions(Le.ViewContainerTitleContext, q, {
          shouldForwardArgs: !0,
          arg: O.id
        }),
        Y = yse(z);
      Y.length > 0 && F.push(...Y), q.dispose(), F.push(new Jc());
      const Z = t.sidebarData.viewContainers.elements;
      for (const X of Z) {
        const K = typeof X.title == "string" ? X.title : X.title.value,
          Q = t.viewDescriptorService.getViewContainerModel(X),
          te = Q.keybindingId ? t.keybindingService.lookupKeybinding(Q.keybindingId) : null,
          ee = USe(X.id, t.sidebarData),
          ne = te?.getLabel();
        F.push(uh({
          id: X.id,
          label: ne ? `${K}	${ne}` : K,
          checked: ee,
          enabled: !ee || t.sidebarData.pinnedViewContainerIDs.length > 1,
          run: () => {
            USe(X.id, t.sidebarData) ? t.setSidebarData("pinnedViewContainerIDs", t.sidebarData.pinnedViewContainerIDs.filter(ce => ce !== X.id)) : t.setSidebarData("pinnedViewContainerIDs", t.sidebarData.pinnedViewContainerIDs.concat(X.id)), Uqn(t.storageService, t.sidebarData);
          }
        }));
      }
      return F;
    },
    D = (O, F) => {
      O.preventDefault(), O.stopPropagation();
      const H = M(F);
      H.length !== 0 && t.contextMenuService.showContextMenu({
        getAnchor: () => ({
          x: O.pageX,
          y: O.pageY
        }),
        getActions: () => H,
        getKeyBinding: B => t.keybindingService.lookupKeybinding(B.id)
      });
    },
    L = O => {
      if (O.target !== O.currentTarget) return;
      O.preventDefault(), O.stopPropagation();
      const H = t.workbenchLayoutService.getSideBarPosition() === 0,
        B = [];
      B.push({
        id: "workbench.action.toggleSidebarPosition",
        label: k(H ? 3931 : 3932, null),
        tooltip: k(H ? 3933 : 3934, null),
        class: void 0,
        enabled: !0,
        run: () => {
          t.commandService.executeCommand("workbench.action.toggleSidebarPosition");
        }
      }), B.length !== 0 && t.contextMenuService.showContextMenu({
        getAnchor: () => ({
          x: O.pageX,
          y: O.pageY
        }),
        getActions: () => B,
        getKeyBinding: G => t.keybindingService.lookupKeybinding(G.id)
      });
    };
  return (() => {
    var O = $qn(),
      F = x;
    return typeof F == "function" ? ou(F, O) : x = O, O.style.setProperty("position", "relative"), Fe(O, _e(j2S, {
      onDragEnd: A,
      collisionDetector: W2S,
      get children() {
        return [_e(J2S, {
          get window() {
            return n.window;
          }
        }), (() => {
          var H = sOS(),
            B = H.firstChild,
            G = B.firstChild,
            j = G.firstChild;
          return H.style.setProperty("position", "absolute"), H.style.setProperty("top", "0"), H.style.setProperty("left", "0"), H.style.setProperty("width", "100%"), H.style.setProperty("z-index", "100"), H.style.setProperty("background-color", "var(--vscode-sideBar-background)"), H.style.setProperty("border-style", "solid"), B.addEventListener("contextmenu", L), B.style.setProperty("display", "flex"), B.style.setProperty("flex-direction", "row"), B.style.setProperty("justify-content", "center"), B.style.setProperty("gap", "2px"), B.style.setProperty("width", "100%"), B.style.setProperty("height", "35px"), B.style.setProperty("align-items", "center"), B.style.setProperty("padding-left", "4px"), B.style.setProperty("padding-right", "6px"), B.style.setProperty("box-sizing", "border-box"), Fe(B, _e(Nm, {
            get each() {
              return l();
            },
            children: (q, z) => _e(Dt, {
              get when() {
                return z() < y();
              },
              get children() {
                return _e(vfm, {
                  viewContainer: q,
                  get selected() {
                    return t.sidebarData.activeViewContainerID === q.id;
                  },
                  onSelect: () => E(q.id),
                  onContextMenu: Y => D(Y, q)
                });
              }
            })
          }), G), Fe(B, _e(Dt, {
            get when() {
              return g();
            },
            get children() {
              return _e(vfm, {
                get viewContainer() {
                  return g();
                },
                selected: !0,
                onSelect: () => E(g().id),
                onContextMenu: q => D(q, g())
              });
            }
          }), G), G.addEventListener("click", () => {
            p(q => !q);
          }), j.style.setProperty("align-items", "center"), j.style.setProperty("justify-content", "center"), j.style.setProperty("font-size", "16px"), Fe(H, _e(Dt, {
            get when() {
              return h();
            },
            get children() {
              return _e(cOS, {
                get viewContainers() {
                  return s();
                },
                get viewContainersExtraInfo() {
                  return a();
                },
                selectContainer: E
              });
            }
          }), null), Fe(H, _e(Dt, {
            get when() {
              return Wr(() => !!v())() && !h();
            },
            get children() {
              var q = $qn();
              return q.style.setProperty("width", "100%"), q.style.setProperty("height", "35px"), q.style.setProperty("box-sizing", "border-box"), q.style.setProperty("display", "flex"), q.style.setProperty("flex-direction", "row"), q.style.setProperty("justify-content", "center"), q.style.setProperty("align-items", "center"), q.style.setProperty("padding", "12px 4px"), Fe(q, () => e.titleActionsContainer), q;
            }
          }), null), Dn(q => {
            var z = t.sidebarData.theme.getColor(C2e)?.toString() || t.sidebarData.theme.getColor(hc)?.toString(),
              Y = h() ? "0 0 1px 0" : "0",
              Z = h() ? "0px 5px 5px -3px var(--vscode-scrollbar-shadow)" : "none",
              X = {
                ...h0r
              },
              K = !!h(),
              Q = h() ? Ft.asClassName(Oe.chevronUp) : Ft.asClassName(Oe.chevronDown);
            return z !== q.e && ((q.e = z) != null ? H.style.setProperty("border-bottom-color", z) : H.style.removeProperty("border-bottom-color")), Y !== q.t && ((q.t = Y) != null ? H.style.setProperty("border-width", Y) : H.style.removeProperty("border-width")), Z !== q.a && ((q.a = Z) != null ? H.style.setProperty("box-shadow", Z) : H.style.removeProperty("box-shadow")), q.o = Oa(G, X, q.o), K !== q.i && G.classList.toggle("sidebar2-item-icon-anysphere-hover", q.i = K), Q !== q.n && Ki(j, q.n = Q), q;
          }, {
            e: void 0,
            t: void 0,
            a: void 0,
            o: void 0,
            i: void 0,
            n: void 0
          }), H;
        })(), _e(tOS, {
          get mount() {
            return n.portalElement;
          },
          children: H => (() => {
            var B = $qn();
            return Fe(B, _e(Dt, {
              get when() {
                return s().find(G => G.id === H?.id);
              },
              children: G => _e(_fm, {
                get viewContainer() {
                  return G();
                },
                selectContainer: () => {},
                get extraInfo() {
                  return a()[s().indexOf(G())];
                }
              })
            })), B;
          })()
        })];
      }
    })), Dn(H => (H = `${t.sidebarData.heightOfTitle}px`) != null ? O.style.setProperty("height", H) : O.style.removeProperty("height")), O;
  })();
}