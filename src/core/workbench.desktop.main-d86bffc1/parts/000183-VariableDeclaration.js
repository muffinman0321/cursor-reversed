var Ktl,
  Ytl,
  Xtl = W({
    "dropdown.js"() {
      "use strict";

      I(), Jt(), jg(), xI(), BU(), Ff(), zo(), Ct(), ztl(), Ktl = class extends fA {
        constructor(e, t) {
          super(), this._onDidChangeVisibility = this._register(new be()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this._element = Ze(e, ze(".monaco-dropdown")), this._label = Ze(this._element, ze(".dropdown-label"));
          let n = t.labelRenderer;
          n || (n = r => (r.textContent = t.label || "", null));
          for (const r of [On.CLICK, On.MOUSE_DOWN, sv.Tap]) this._register(Yt(this.element, r, s => Xc.stop(s, !0)));
          for (const r of [On.MOUSE_DOWN, sv.Tap]) this._register(Yt(this._label, r, s => {
            k6(s) && (s.detail > 1 || s.button !== 0) || (this.visible ? this.hide() : this.show());
          }));
          this._register(Yt(this._label, On.KEY_DOWN, r => {
            const s = new Cu(r);
            (s.equals(3) || s.equals(10)) && (Xc.stop(r, !0), this.visible ? this.hide() : this.show());
          }));
          const i = n(this._label);
          i && this._register(i), this._register(ZT.addTarget(this._label));
        }
        get element() {
          return this._element;
        }
        get label() {
          return this._label;
        }
        set tooltip(e) {
          this._label && (!this.hover && e !== "" ? this.hover = this._register(tF().setupManagedHover(dh("mouse"), this._label, e)) : this.hover && this.hover.update(e));
        }
        show() {
          this.visible || (this.visible = !0, this._onDidChangeVisibility.fire(!0));
        }
        hide() {
          this.visible && (this.visible = !1, this._onDidChangeVisibility.fire(!1));
        }
        isVisible() {
          return !!this.visible;
        }
        onEvent(e, t) {
          this.hide();
        }
        dispose() {
          super.dispose(), this.hide(), this.boxContainer && (this.boxContainer.remove(), this.boxContainer = void 0), this.contents && (this.contents.remove(), this.contents = void 0), this._label && (this._label.remove(), this._label = void 0);
        }
      }, Ytl = class extends Ktl {
        constructor(e, t) {
          super(e, t), this._options = t, this._actions = [], this.actions = t.actions || [];
        }
        set menuOptions(e) {
          this._menuOptions = e;
        }
        get menuOptions() {
          return this._menuOptions;
        }
        get actions() {
          return this._options.actionProvider ? this._options.actionProvider.getActions() : this._actions;
        }
        set actions(e) {
          this._actions = e;
        }
        show() {
          super.show(), this.element.classList.add("active"), this._options.contextMenuProvider.showContextMenu({
            getAnchor: () => this.element,
            getActions: () => this.actions,
            getActionsContext: () => this.menuOptions ? this.menuOptions.context : null,
            getActionViewItem: (e, t) => this.menuOptions && this.menuOptions.actionViewItemProvider ? this.menuOptions.actionViewItemProvider(e, t) : void 0,
            getKeyBinding: e => this.menuOptions && this.menuOptions.getKeyBinding ? this.menuOptions.getKeyBinding(e) : void 0,
            getMenuClassName: () => this._options.menuClassName || "",
            onHide: () => this.onHide(),
            actionRunner: this.menuOptions ? this.menuOptions.actionRunner : void 0,
            anchorAlignment: this.menuOptions ? this.menuOptions.anchorAlignment : 0,
            domForShadowRoot: this._options.menuAsChild ? this.element : void 0,
            skipTelemetry: this._options.skipTelemetry
          });
        }
        hide() {
          super.hide();
        }
        onHide() {
          this.hide(), this.element.classList.remove("active");
        }
      };
    }
  }),
  BV,
  Ztl,
  d0e = W({
    "dropdownActionViewItem.js"() {
      "use strict";

      I(), ut(), zo(), Si(), Ct(), we(), Ar(), Jt(), jg(), OE(), BU(), Ff(), ztl(), Xtl(), BV = class extends YP {
        constructor(e, t, n, i = Object.create(null)) {
          super(null, e, i), this.actionItem = null, this.visibilityDisposables = this._register(new We()), this._onDidChangeVisibility = this._register(new be()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this.menuActionsOrProvider = t, this.contextMenuProvider = n, this.options = i, this.options.actionRunner && (this.actionRunner = this.options.actionRunner);
        }
        render(e) {
          this.visibilityDisposables.clear(), this.actionItem = e;
          const t = r => (this.element = Ze(r, ze("a.action-label")), this.renderLabel(this.element)),
            n = Array.isArray(this.menuActionsOrProvider),
            i = {
              contextMenuProvider: this.contextMenuProvider,
              labelRenderer: t,
              menuAsChild: this.options.menuAsChild,
              actions: n ? this.menuActionsOrProvider : void 0,
              actionProvider: n ? void 0 : this.menuActionsOrProvider,
              skipTelemetry: this.options.skipTelemetry
            };
          if (this.dropdownMenu = this._register(new Ytl(e, i)), this.visibilityDisposables.add(this.dropdownMenu.onDidChangeVisibility(r => {
            this.element?.setAttribute("aria-expanded", `${r}`), this._onDidChangeVisibility.fire(r);
          })), this.dropdownMenu.menuOptions = {
            actionViewItemProvider: this.options.actionViewItemProvider,
            actionRunner: this.actionRunner,
            getKeyBinding: this.options.keybindingProvider,
            context: this._context
          }, this.options.anchorAlignmentProvider) {
            const r = this;
            this.dropdownMenu.menuOptions = {
              ...this.dropdownMenu.menuOptions,
              get anchorAlignment() {
                return r.options.anchorAlignmentProvider();
              }
            };
          }
          this.updateTooltip(), this.updateEnabled();
        }
        renderLabel(e) {
          let t = [];
          return typeof this.options.classNames == "string" ? t = this.options.classNames.split(/\s+/g).filter(n => !!n) : this.options.classNames && (t = this.options.classNames), t.find(n => n === "icon") || t.push("codicon"), e.classList.add(...t), this._action.label && this._register(tF().setupManagedHover(this.options.hoverDelegate ?? dh("mouse"), e, this._action.label)), null;
        }
        setAriaLabelAttributes(e) {
          e.setAttribute("role", "button"), e.setAttribute("aria-haspopup", "true"), e.setAttribute("aria-expanded", "false"), e.ariaLabel = this._action.label || "";
        }
        getTooltip() {
          let e = null;
          return this.action.tooltip ? e = this.action.tooltip : this.action.label && (e = this.action.label), e ?? void 0;
        }
        setActionContext(e) {
          super.setActionContext(e), this.dropdownMenu && (this.dropdownMenu.menuOptions ? this.dropdownMenu.menuOptions.context = e : this.dropdownMenu.menuOptions = {
            context: e
          });
        }
        show() {
          this.dropdownMenu?.show();
        }
        updateEnabled() {
          const e = !this.action.enabled;
          this.actionItem?.classList.toggle("disabled", e), this.element?.classList.toggle("disabled", e);
        }
      }, Ztl = class extends TM {
        constructor(e, t, n, i) {
          super(e, t, n), this.contextMenuProvider = i, this.keyDownDisposables = this._register(new We());
        }
        render(e) {
          if (this.keyDownDisposables.clear(), super.render(e), this.element) {
            this.element.classList.add("action-dropdown-item");
            const t = {
                getActions: () => {
                  const r = this.options.menuActionsOrProvider;
                  return Array.isArray(r) ? r : r.getActions();
                }
              },
              n = this.options.menuActionClassNames || [],
              i = _u("div.action-dropdown-item-separator", [_u("div", {})]).root;
            i.classList.toggle("prominent", n.includes("prominent")), Ze(this.element, i), this.dropdownMenuActionViewItem = this._register(new BV(this._register(new dr("dropdownAction", k(8, null))), t, this.contextMenuProvider, {
              classNames: ["dropdown", ...Ft.asClassNameArray(Oe.dropDownButton), ...n],
              hoverDelegate: this.options.hoverDelegate
            })), this.dropdownMenuActionViewItem.render(this.element), this.keyDownDisposables.add(Yt(this.element, On.KEY_DOWN, r => {
              if (t.getActions().length === 0) return;
              const s = new Cu(r);
              let o = !1;
              this.dropdownMenuActionViewItem?.isFocused() && s.equals(15) ? (o = !0, this.dropdownMenuActionViewItem?.blur(), this.focus()) : this.isFocused() && s.equals(17) && (o = !0, this.blur(), this.dropdownMenuActionViewItem?.focus()), o && (s.preventDefault(), s.stopPropagation());
            }));
          }
        }
        blur() {
          super.blur(), this.dropdownMenuActionViewItem?.blur();
        }
        setFocusable(e) {
          super.setFocusable(e), this.dropdownMenuActionViewItem?.setFocusable(e);
        }
      };
    }
  }),
  nKg = W({
    "toolbar.css"() {}
  }),
  yve,
  Yds,
  f1i,
  jMe = W({
    "toolbar.js"() {
      "use strict";

      I(), ut(), zo(), Si(), Ct(), we(), Ar(), tg(), d0e(), Ff(), nKg(), yve = class extends Ee {
        constructor(e, t, n = {
          orientation: 0
        }) {
          super(), this.submenuActionViewItems = [], this.hasSecondaryActions = !1, this._onDidChangeDropdownVisibility = this._register(new Hre()), this.onDidChangeDropdownVisibility = this._onDidChangeDropdownVisibility.event, this.disposables = this._register(new We()), n.hoverDelegate = n.hoverDelegate ?? this._register(PV()), this.options = n, this.toggleMenuAction = this._register(new f1i(() => this.toggleMenuActionViewItem?.show(), n.toggleMenuTitle)), this.element = document.createElement("div"), this.element.className = "monaco-toolbar", e.appendChild(this.element), this.actionBar = this._register(new pm(this.element, {
            orientation: n.orientation,
            ariaLabel: n.ariaLabel,
            actionRunner: n.actionRunner,
            allowContextMenu: n.allowContextMenu,
            highlightToggledItems: n.highlightToggledItems,
            hoverDelegate: n.hoverDelegate,
            actionViewItemProvider: (i, r) => {
              if (i.id === f1i.ID) return this.toggleMenuActionViewItem = new BV(i, i.menuActions, t, {
                actionViewItemProvider: this.options.actionViewItemProvider,
                actionRunner: this.actionRunner,
                keybindingProvider: this.options.getKeyBinding,
                classNames: Ft.asClassNameArray(n.moreIcon ?? Oe.ellipsisTwo),
                anchorAlignmentProvider: this.options.anchorAlignmentProvider,
                menuAsChild: !!this.options.renderDropdownAsChildElement,
                skipTelemetry: this.options.skipTelemetry,
                isMenu: !0,
                hoverDelegate: this.options.hoverDelegate
              }), this.toggleMenuActionViewItem.setActionContext(this.actionBar.context), this.disposables.add(this._onDidChangeDropdownVisibility.add(this.toggleMenuActionViewItem.onDidChangeVisibility)), this.toggleMenuActionViewItem;
              if (n.actionViewItemProvider) {
                const s = n.actionViewItemProvider(i, r);
                if (s) return s;
              }
              if (i instanceof oN) {
                const s = new BV(i, i.actions, t, {
                  actionViewItemProvider: this.options.actionViewItemProvider,
                  actionRunner: this.actionRunner,
                  keybindingProvider: this.options.getKeyBinding,
                  classNames: i.class,
                  anchorAlignmentProvider: this.options.anchorAlignmentProvider,
                  menuAsChild: !!this.options.renderDropdownAsChildElement,
                  skipTelemetry: this.options.skipTelemetry,
                  hoverDelegate: this.options.hoverDelegate
                });
                return s.setActionContext(this.actionBar.context), this.submenuActionViewItems.push(s), this.disposables.add(this._onDidChangeDropdownVisibility.add(s.onDidChangeVisibility)), s;
              }
            }
          }));
        }
        set actionRunner(e) {
          this.actionBar.actionRunner = e;
        }
        get actionRunner() {
          return this.actionBar.actionRunner;
        }
        set context(e) {
          this.actionBar.context = e, this.toggleMenuActionViewItem?.setActionContext(e);
          for (const t of this.submenuActionViewItems) t.setActionContext(e);
        }
        getElement() {
          return this.element;
        }
        focus() {
          this.actionBar.focus();
        }
        getItemsWidth() {
          let e = 0;
          for (let t = 0; t < this.actionBar.length(); t++) e += this.actionBar.getWidth(t);
          return e;
        }
        getItemAction(e) {
          return this.actionBar.getAction(e);
        }
        getItemWidth(e) {
          return this.actionBar.getWidth(e);
        }
        getItemsLength() {
          return this.actionBar.length();
        }
        setAriaLabel(e) {
          this.actionBar.setAriaLabel(e);
        }
        setActions(e, t) {
          this.clear();
          const n = e ? e.slice(0) : [];
          this.hasSecondaryActions = !!(t && t.length > 0), this.hasSecondaryActions && t && (this.toggleMenuAction.menuActions = t.slice(0), (typeof this.options.moreActionPlacement == "function" ? this.options.moreActionPlacement(e, t) : this.options.moreActionPlacement ?? "end") === "start" ? n.unshift(this.toggleMenuAction) : n.push(this.toggleMenuAction)), n.forEach(i => {
            this.actionBar.push(i, {
              icon: this.options.icon ?? !0,
              label: this.options.label ?? !1,
              keybinding: this.getKeybindingLabel(i)
            });
          });
        }
        isEmpty() {
          return this.actionBar.isEmpty();
        }
        getKeybindingLabel(e) {
          return this.options.getKeyBinding?.(e)?.getLabel() ?? void 0;
        }
        clear() {
          this.submenuActionViewItems = [], this.disposables.clear(), this.actionBar.clear();
        }
        dispose() {
          this.clear(), this.disposables.dispose(), super.dispose();
        }
      }, Yds = class xYm extends dr {
        constructor(t, n) {
          n = n || k(30, null), super(xYm.ID, n, void 0, !0), this._menuActions = [], this.toggleDropdownMenu = t;
        }
        async run() {
          this.toggleDropdownMenu();
        }
        get menuActions() {
          return this._menuActions;
        }
        set menuActions(t) {
          this._menuActions = t;
        }
      }, Yds.ID = "toolbar.toggle.more", f1i = Yds;
    }
  }),
  jh,
  Qtl,
  Jtl,
  Xds,
  Zds,
  XSn,
  Qds,
  enl,
  kXe,
  Jds,
  ZSn,
  iKg,
  ap = W({
    "telemetry.js"() {
      "use strict";

      I(), nt(), jh = vn("telemetryService"), Qtl = "inlineDiffAccept", Jtl = "inlineDiffReject", Xds = vn("customEndpointTelemetryService"), Zds = "telemetry.currentSessionDate", XSn = "telemetry.firstSessionDate", Qds = "telemetry.lastSessionDate", enl = "crashReporting", kXe = "crashReporting.enabled", Jds = "telemetry.enableCrashReporter", ZSn = "telemetry.enableTelemetry", iKg = vn("mainProcessPerformanceTelemetryService");
    }
  });
function rKg(e, t, n) {
  const i = F7g(t) ? t.submenu.id : t.id,
    r = typeof t.title == "string" ? t.title : t.title.value,
    s = uh({
      id: `hide/${e.id}/${i}`,
      label: k(1784, null, r),
      run() {
        n.updateHidden(e, i, !0);
      }
    }),
    o = uh({
      id: `toggle/${e.id}/${i}`,
      label: r,
      get checked() {
        return !n.isHidden(e, i);
      },
      run() {
        n.updateHidden(e, i, !!this.checked);
      }
    });
  return {
    hide: s,
    toggle: o,
    get isHidden() {
      return !o.checked;
    }
  };
}
function ehs(e, t, n, i = void 0, r = !0) {
  return uh({
    id: `configureKeybinding/${n}`,
    label: k(1785, null),
    enabled: r,
    run() {
      const o = !!!t.lookupKeybinding(n) && i ? i.serialize() : void 0;
      e.executeCommand("workbench.action.openGlobalKeybindings", `@command:${n}` + (o ? ` +when:${o}` : ""));
    }
  });
}
var v1i,
  $Y,
  ths,
  Jft,
  QSn,
  nhs = W({
    "menuService.js"() {
      "use strict";

      I(), zo(), br(), gn(), Ct(), we(), ut(), wi(), dn(), ao(), Vn(), Sn(), xo(), ni(), v1i = class {
        constructor(e, t, n, i) {
          this._commandService = e, this._keybindingService = t, this._hiddenStates = new $Y(n, i);
        }
        createMenu(e, t, n) {
          return new QSn(e, this._hiddenStates, {
            emitEventsForSubmenuChanges: !1,
            eventDebounceDelay: 50,
            ...n
          }, this._commandService, this._keybindingService, t);
        }
        getMenuActions(e, t, n) {
          const i = new QSn(e, this._hiddenStates, {
              emitEventsForSubmenuChanges: !1,
              eventDebounceDelay: 50,
              ...n
            }, this._commandService, this._keybindingService, t),
            r = i.getActions(n);
          return i.dispose(), r;
        }
        getMenuContexts(e) {
          const t = new ths(e, !1);
          return new Set([...t.structureContextKeys, ...t.preconditionContextKeys, ...t.toggledContextKeys]);
        }
        resetHiddenStates(e) {
          this._hiddenStates.reset(e);
        }
      }, v1i = re([C(0, Wn), C(1, Yr), C(2, _n), C(3, qt)], v1i), $Y = class {
        constructor(e, t) {
          this._storageService = e, this._configurationService = t, this._disposables = new We(), this._onDidChange = new be(), this.onDidChange = this._onDidChange.event, this._ignoreChangeEvent = !1, this._hiddenByDefaultCache = new Map();
          try {
            const n = e.get($Y._key, 0, "{}");
            this._data = JSON.parse(n);
          } catch {
            this._data = Object.create(null);
          }
          this._disposables.add(e.onDidChangeValue(0, $Y._key, this._disposables)(() => {
            if (!this._ignoreChangeEvent) try {
              const n = e.get($Y._key, 0, "{}");
              this._data = JSON.parse(n);
            } catch (n) {
              console.log("FAILED to read storage after UPDATE", n);
            }
            this._onDidChange.fire();
          }));
          try {
            const n = e.get($Y._visibleCommandsKey, 0, "{}");
            this._visibleData = JSON.parse(n);
          } catch {
            this._visibleData = Object.create(null);
          }
          this._disposables.add(e.onDidChangeValue(0, $Y._visibleCommandsKey, this._disposables)(() => {
            if (!this._ignoreChangeEvent) try {
              const n = e.get($Y._visibleCommandsKey, 0, "{}");
              this._visibleData = JSON.parse(n);
            } catch (n) {
              console.log("FAILED to read storage after UPDATE", n);
            }
            this._onDidChange.fire();
          }));
        }
        isEditorTitle(e) {
          return e.id === Le.EditorTitle.id;
        }
        _matchesEditorTitleBuiltInCommandPrefix(e) {
          return $Y._editorTitleBuiltInCommandPrefixes.some(t => e.startsWith(t));
        }
        _isExtensionContributedEditorTitleCommand(e) {
          return Fn.getCommand(e)?.source ? !0 : Fn.getMenuItems(Le.EditorTitle).some(t => $Ce(t) && t.command.id === e && !!t.command.source);
        }
        _isEditorTitleCommandVisibleByDefault(e) {
          return this._isExtensionContributedEditorTitleCommand(e) ? this._matchesEditorTitleBuiltInCommandPrefix(e) : !0;
        }
        dispose() {
          this._onDidChange.dispose(), this._disposables.dispose();
        }
        _isHiddenByDefault(e, t) {
          return this._hiddenByDefaultCache.get(`${e.id}/${t}`) ?? !1;
        }
        setDefaultState(e, t, n) {
          this._hiddenByDefaultCache.set(`${e.id}/${t}`, n);
        }
        isHidden(e, t) {
          if (this.isEditorTitle(e)) return (this._configurationService.getValue(Eis) ?? []).includes(t) ? !1 : this._data[e.id]?.includes(t) ?? !1 ? !0 : this._visibleData[e.id]?.includes(t) ?? !1 ? !1 : !this._isEditorTitleCommandVisibleByDefault(t);
          const n = this._isHiddenByDefault(e, t),
            i = this._data[e.id]?.includes(t) ?? !1;
          return n ? !i : i;
        }
        updateHidden(e, t, n) {
          if (this.isEditorTitle(e)) {
            const s = this._data[e.id],
              o = this._visibleData[e.id];
            if (n) {
              if (s ? s.includes(t) || s.push(t) : this._data[e.id] = [t], o) {
                const a = o.indexOf(t);
                a >= 0 && jbi(o, a), o.length === 0 && delete this._visibleData[e.id];
              }
            } else {
              if (s) {
                const a = s.indexOf(t);
                a >= 0 && jbi(s, a), s.length === 0 && delete this._data[e.id];
              }
              if (this._isEditorTitleCommandVisibleByDefault(t)) {
                if (o) {
                  const a = o.indexOf(t);
                  a >= 0 && jbi(o, a), o.length === 0 && delete this._visibleData[e.id];
                }
              } else o ? o.includes(t) || o.push(t) : this._visibleData[e.id] = [t];
            }
            this._persist();
            return;
          }
          this._isHiddenByDefault(e, t) && (n = !n);
          const r = this._data[e.id];
          if (n) r ? r.indexOf(t) < 0 && r.push(t) : this._data[e.id] = [t];else if (r) {
            const s = r.indexOf(t);
            s >= 0 && jbi(r, s), r.length === 0 && delete this._data[e.id];
          }
          this._persist();
        }
        reset(e) {
          if (e === void 0) this._data = Object.create(null), this._visibleData = Object.create(null), this._persist();else {
            for (const {
              id: t
            } of e) this._data[t] && delete this._data[t], this._visibleData[t] && delete this._visibleData[t];
            this._persist();
          }
        }
        _persist() {
          try {
            this._ignoreChangeEvent = !0;
            const e = JSON.stringify(this._data);
            this._storageService.store($Y._key, e, 0, 0);
            const t = JSON.stringify(this._visibleData);
            this._storageService.store($Y._visibleCommandsKey, t, 0, 0);
          } finally {
            this._ignoreChangeEvent = !1;
          }
        }
      }, $Y._key = "menu.hiddenCommands", $Y._visibleCommandsKey = "menu.visibleCommands", $Y._editorTitleBuiltInCommandPrefixes = ["workbench.", "_workbench.", "editor.", "settings.", "debug.", "terminal.", "git.", "merge-conflict.", "markdown.", "composer."], $Y = re([C(0, _n), C(1, qt)], $Y), ths = class mPr {
        constructor(t, n) {
          this._id = t, this._collectContextKeysForSubmenus = n, this._menuGroups = [], this._allMenuIds = new Set(), this._structureContextKeys = new Set(), this._preconditionContextKeys = new Set(), this._toggledContextKeys = new Set(), this.refresh();
        }
        get allMenuIds() {
          return this._allMenuIds;
        }
        get structureContextKeys() {
          return this._structureContextKeys;
        }
        get preconditionContextKeys() {
          return this._preconditionContextKeys;
        }
        get toggledContextKeys() {
          return this._toggledContextKeys;
        }
        refresh() {
          this._menuGroups.length = 0, this._allMenuIds.clear(), this._structureContextKeys.clear(), this._preconditionContextKeys.clear(), this._toggledContextKeys.clear();
          const t = this._sort(Fn.getMenuItems(this._id));
          let n;
          for (const i of t) {
            const r = i.group || "";
            (!n || n[0] !== r) && (n = [r, []], this._menuGroups.push(n)), n[1].push(i), this._collectContextKeysAndSubmenuIds(i);
          }
          this._allMenuIds.add(this._id);
        }
        _sort(t) {
          return t;
        }
        _collectContextKeysAndSubmenuIds(t) {
          if (mPr._fillInKbExprKeys(t.when, this._structureContextKeys), $Ce(t)) {
            if (t.command.precondition && mPr._fillInKbExprKeys(t.command.precondition, this._preconditionContextKeys), t.command.toggled) {
              const n = t.command.toggled.condition || t.command.toggled;
              mPr._fillInKbExprKeys(n, this._toggledContextKeys);
            }
          } else this._collectContextKeysForSubmenus && (Fn.getMenuItems(t.submenu).forEach(this._collectContextKeysAndSubmenuIds, this), this._allMenuIds.add(t.submenu));
        }
        static _fillInKbExprKeys(t, n) {
          if (t) for (const i of t.keys()) n.add(i);
        }
      }, Jft = class extends ths {
        constructor(e, t, n, i, r, s) {
          super(e, n), this._hiddenStates = t, this._commandService = i, this._keybindingService = r, this._contextKeyService = s, this.refresh();
        }
        createActionGroups(e) {
          const t = [];
          for (const n of this._menuGroups) {
            const [i, r] = n;
            let s;
            for (const o of r) if (this._contextKeyService.contextMatchesRules(o.when)) {
              const a = $Ce(o);
              a && this._hiddenStates.setDefaultState(this._id, o.command.id, !!o.isHiddenByDefault);
              const c = rKg(this._id, a ? o.command : o, this._hiddenStates);
              if (a) {
                const l = ehs(this._commandService, this._keybindingService, o.command.id, o.when);
                (s ??= []).push(new iv(o.command, o.alt, e, c, l, this._contextKeyService, this._commandService));
              } else {
                const l = new Jft(o.submenu, this._hiddenStates, this._collectContextKeysForSubmenus, this._commandService, this._keybindingService, this._contextKeyService).createActionGroups(e),
                  u = Jc.join(...l.map(h => h[1]));
                u.length > 0 && (s ??= []).push(new d2(o, c, u));
              }
            }
            s && s.length > 0 && t.push([i, s]);
          }
          return t;
        }
        _sort(e) {
          return e.sort(Jft._compareMenuItems);
        }
        static _compareMenuItems(e, t) {
          const n = e.group,
            i = t.group;
          if (n !== i) {
            if (n) {
              if (!i) return -1;
            } else return 1;
            if (n === "navigation") return -1;
            if (i === "navigation") return 1;
            const o = n.localeCompare(i);
            if (o !== 0) return o;
          }
          const r = e.order || 0,
            s = t.order || 0;
          return r < s ? -1 : r > s ? 1 : Jft._compareTitles($Ce(e) ? e.command.title : e.title, $Ce(t) ? t.command.title : t.title);
        }
        static _compareTitles(e, t) {
          const n = typeof e == "string" ? e : e.original,
            i = typeof t == "string" ? t : t.original;
          return n.localeCompare(i);
        }
      }, Jft = re([C(3, Wn), C(4, Yr), C(5, Tn)], Jft), QSn = class {
        constructor(e, t, n, i, r, s) {
          this._disposables = new We(), this._menuInfo = new Jft(e, t, n.emitEventsForSubmenuChanges, i, r, s);
          const o = new sc(() => {
            this._menuInfo.refresh(), this._onDidChange.fire({
              menu: this,
              isStructuralChange: !0,
              isEnablementChange: !0,
              isToggleChange: !0
            });
          }, n.eventDebounceDelay);
          this._disposables.add(o), this._disposables.add(Fn.onDidChangeMenu(u => {
            for (const h of this._menuInfo.allMenuIds) if (u.has(h)) {
              o.schedule();
              break;
            }
          }));
          const a = this._disposables.add(new We()),
            c = u => {
              let h = !1,
                p = !1,
                g = !1;
              for (const f of u) if (h = h || f.isStructuralChange, p = p || f.isEnablementChange, g = g || f.isToggleChange, h && p && g) break;
              return {
                menu: this,
                isStructuralChange: h,
                isEnablementChange: p,
                isToggleChange: g
              };
            },
            l = () => {
              a.add(s.onDidChangeContext(u => {
                const h = u.affectsSome(this._menuInfo.structureContextKeys),
                  p = u.affectsSome(this._menuInfo.preconditionContextKeys),
                  g = u.affectsSome(this._menuInfo.toggledContextKeys);
                (h || p || g) && this._onDidChange.fire({
                  menu: this,
                  isStructuralChange: h,
                  isEnablementChange: p,
                  isToggleChange: g
                });
              })), a.add(t.onDidChange(u => {
                this._onDidChange.fire({
                  menu: this,
                  isStructuralChange: !0,
                  isEnablementChange: !1,
                  isToggleChange: !1
                });
              }));
            };
          this._onDidChange = new cts({
            onWillAddFirstListener: l,
            onDidRemoveLastListener: a.clear.bind(a),
            delay: n.eventDebounceDelay,
            merge: c
          }), this.onDidChange = this._onDidChange.event;
        }
        getActions(e) {
          return this._menuInfo.createActionGroups(e);
        }
        dispose() {
          this._disposables.dispose(), this._onDidChange.dispose();
        }
      }, QSn = re([C(3, Wn), C(4, Yr), C(5, Tn)], QSn);
    }
  }),
  ihs,
  tnl,
  sKg = W({
    "actionViewItemService.js"() {
      "use strict";

      I(), Ct(), we(), Mn(), nt(), ni(), ihs = vn("IActionViewItemService"), tnl = class {
        constructor() {
          this._providers = new Map(), this._onDidChange = new be(), this.onDidChange = this._onDidChange.event;
        }
        dispose() {
          this._onDidChange.dispose();
        }
        register(e, t, n, i) {
          const r = this._makeKey(e, t);
          if (this._providers.has(r)) throw new Error(`A provider for the command ${t} and menu ${e} is already registered.`);
          this._providers.set(r, n);
          const s = i?.(() => {
            this._onDidChange.fire(e);
          });
          return en(() => {
            s?.dispose(), this._providers.delete(r);
          });
        }
        lookUp(e, t) {
          return this._providers.get(this._makeKey(e, t));
        }
        _makeKey(e, t) {
          return `${e.id}/${t instanceof Le ? t.id : t}`;
        }
      }, un(ihs, tnl, 1);
    }
  });
function oKg(e, t, n) {
  if (t === null) return "";
  const i = [];
  return e.ctrlKey && i.push(n.ctrlKey), e.shiftKey && i.push(n.shiftKey), e.altKey && i.push(n.altKey), e.metaKey && i.push(n.metaKey), t !== "" && i.push(t), i.join(n.separator);
}
var JSn,
  evt,
  rhs,
  nnl,
  _1i,
  tvt = W({
    "keybindingLabels.js"() {
      "use strict";

      I(), ut(), JSn = class {
        constructor(e, t, n = t) {
          this.modifierLabels = [null], this.modifierLabels[2] = e, this.modifierLabels[1] = t, this.modifierLabels[3] = n;
        }
        toLabel(e, t, n) {
          if (t.length === 0) return null;
          const i = [];
          for (let r = 0, s = t.length; r < s; r++) {
            const o = t[r],
              a = n(o);
            if (a === null) return null;
            i[r] = oKg(o, a, this.modifierLabels[e]);
          }
          return i.join(" ");
        }
      }, evt = new JSn({
        ctrlKey: "\u2303",
        shiftKey: "\u21E7",
        altKey: "\u2325",
        metaKey: "\u2318",
        separator: ""
      }, {
        ctrlKey: k(123, null),
        shiftKey: k(124, null),
        altKey: k(125, null),
        metaKey: k(126, null),
        separator: "+"
      }, {
        ctrlKey: k(127, null),
        shiftKey: k(128, null),
        altKey: k(129, null),
        metaKey: k(130, null),
        separator: "+"
      }), rhs = new JSn({
        ctrlKey: k(131, null),
        shiftKey: k(132, null),
        altKey: k(133, null),
        metaKey: k(134, null),
        separator: "+"
      }, {
        ctrlKey: k(135, null),
        shiftKey: k(136, null),
        altKey: k(137, null),
        metaKey: k(138, null),
        separator: "+"
      }, {
        ctrlKey: k(139, null),
        shiftKey: k(140, null),
        altKey: k(141, null),
        metaKey: k(142, null),
        separator: "+"
      }), nnl = new JSn({
        ctrlKey: "Ctrl",
        shiftKey: "Shift",
        altKey: "Alt",
        metaKey: "Cmd",
        separator: "+"
      }, {
        ctrlKey: "Ctrl",
        shiftKey: "Shift",
        altKey: "Alt",
        metaKey: "Super",
        separator: "+"
      }), _1i = new JSn({
        ctrlKey: "ctrl",
        shiftKey: "shift",
        altKey: "alt",
        metaKey: "cmd",
        separator: "+"
      }, {
        ctrlKey: "ctrl",
        shiftKey: "shift",
        altKey: "alt",
        metaKey: "win",
        separator: "+"
      }, {
        ctrlKey: "ctrl",
        shiftKey: "shift",
        altKey: "alt",
        metaKey: "meta",
        separator: "+"
      });
    }
  }),
  Sve,
  inl,
  _6e = W({
    "actionBadgeService.js"() {
      "use strict";

      I(), Ct(), Mn(), nt(), Sve = vn("actionBadgeService"), inl = class {
        constructor() {
          this._onDidChangeBadge = new be(), this.onDidChangeBadge = this._onDidChangeBadge.event, this._badgesByActionId = new Map();
        }
        setBadge(e, t) {
          t ? this._badgesByActionId.set(e, t) : this._badgesByActionId.delete(e), this._onDidChangeBadge.fire({
            actionId: e,
            badge: t
          });
        }
        getBadge(e) {
          return this._badgesByActionId.get(e);
        }
        clearBadge(e) {
          this._badgesByActionId.delete(e), this._onDidChangeBadge.fire({
            actionId: e,
            badge: void 0
          });
        }
      }, un(Sve, inl, 0);
    }
  });
function ekn(e) {
  return e && typeof e == "object" && typeof e.original == "string" && typeof e.value == "string";
}
function shs(e) {
  return e ? e.condition !== void 0 : !1;
}
var nvt = W({
  "action.js"() {
    "use strict";

    I();
  }
});
function ohs(e, t) {
  const n = {
    ...t
  };
  for (const i in e) {
    const r = e[i];
    n[i] = r !== void 0 ? Ps(r) : void 0;
  }
  return n;
}
function wXe(e) {
  return ohs(e, uN);
}
function h0e(e) {
  return ohs(e, ivt);
}
function rnl(e) {
  return ohs(e, m0e);
}