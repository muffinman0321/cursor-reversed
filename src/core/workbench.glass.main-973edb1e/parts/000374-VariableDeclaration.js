var odh,
  adh,
  ldh = L({
    "dropdown.js"() {
      "use strict";

      E(), qn(), iT(), lO(), RW(), lR(), gu(), qt(), sdh(), odh = class extends EY {
        constructor(t, e) {
          super(), this._onDidChangeVisibility = this._register(new Ze()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this._element = gr(t, wi(".monaco-dropdown")), this._label = gr(this._element, wi(".dropdown-label"));
          let n = e.labelRenderer;
          n || (n = r => (r.textContent = e.label || "", null));
          for (const r of [Mr.CLICK, Mr.MOUSE_DOWN, m1.Tap]) this._register(si(this.element, r, s => Md.stop(s, !0)));
          for (const r of [Mr.MOUSE_DOWN, m1.Tap]) this._register(si(this._label, r, s => {
            Wte(s) && (s.detail > 1 || s.button !== 0) || (this.visible ? this.hide() : this.show());
          }));
          this._register(si(this._label, Mr.KEY_DOWN, r => {
            const s = new tv(r);
            (s.equals(3) || s.equals(10)) && (Md.stop(r, !0), this.visible ? this.hide() : this.show());
          }));
          const i = n(this._label);
          i && this._register(i), this._register(dM.addTarget(this._label));
        }
        get element() {
          return this._element;
        }
        get label() {
          return this._label;
        }
        set tooltip(t) {
          this._label && (!this.hover && t !== "" ? this.hover = this._register(lB().setupManagedHover(m2("mouse"), this._label, t)) : this.hover && this.hover.update(t));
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
        onEvent(t, e) {
          this.hide();
        }
        dispose() {
          super.dispose(), this.hide(), this.boxContainer && (this.boxContainer.remove(), this.boxContainer = void 0), this.contents && (this.contents.remove(), this.contents = void 0), this._label && (this._label.remove(), this._label = void 0);
        }
      }, adh = class extends odh {
        constructor(t, e) {
          super(t, e), this._options = e, this._actions = [], this.actions = e.actions || [];
        }
        set menuOptions(t) {
          this._menuOptions = t;
        }
        get menuOptions() {
          return this._menuOptions;
        }
        get actions() {
          return this._options.actionProvider ? this._options.actionProvider.getActions() : this._actions;
        }
        set actions(t) {
          this._actions = t;
        }
        show() {
          super.show(), this.element.classList.add("active"), this._options.contextMenuProvider.showContextMenu({
            getAnchor: () => this.element,
            getActions: () => this.actions,
            getActionsContext: () => this.menuOptions ? this.menuOptions.context : null,
            getActionViewItem: (t, e) => this.menuOptions && this.menuOptions.actionViewItemProvider ? this.menuOptions.actionViewItemProvider(t, e) : void 0,
            getKeyBinding: t => this.menuOptions && this.menuOptions.getKeyBinding ? this.menuOptions.getKeyBinding(t) : void 0,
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
  qnt,
  Fci = L({
    "dropdownActionViewItem.js"() {
      "use strict";

      E(), Lt(), gu(), vs(), qt(), Ve(), na(), qn(), iT(), xz(), RW(), lR(), sdh(), ldh(), qnt = class extends Hj {
        constructor(t, e, n, i = Object.create(null)) {
          super(null, t, i), this.actionItem = null, this.visibilityDisposables = this._register(new Pt()), this._onDidChangeVisibility = this._register(new Ze()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this.menuActionsOrProvider = e, this.contextMenuProvider = n, this.options = i, this.options.actionRunner && (this.actionRunner = this.options.actionRunner);
        }
        render(t) {
          this.visibilityDisposables.clear(), this.actionItem = t;
          const e = r => (this.element = gr(r, wi("a.action-label")), this.renderLabel(this.element)),
            n = Array.isArray(this.menuActionsOrProvider),
            i = {
              contextMenuProvider: this.contextMenuProvider,
              labelRenderer: e,
              menuAsChild: this.options.menuAsChild,
              actions: n ? this.menuActionsOrProvider : void 0,
              actionProvider: n ? void 0 : this.menuActionsOrProvider,
              skipTelemetry: this.options.skipTelemetry
            };
          if (this.dropdownMenu = this._register(new adh(t, i)), this.visibilityDisposables.add(this.dropdownMenu.onDidChangeVisibility(r => {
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
        renderLabel(t) {
          let e = [];
          return typeof this.options.classNames == "string" ? e = this.options.classNames.split(/\s+/g).filter(n => !!n) : this.options.classNames && (e = this.options.classNames), e.find(n => n === "icon") || e.push("codicon"), t.classList.add(...e), this._action.label && this._register(lB().setupManagedHover(this.options.hoverDelegate ?? m2("mouse"), t, this._action.label)), null;
        }
        setAriaLabelAttributes(t) {
          t.setAttribute("role", "button"), t.setAttribute("aria-haspopup", "true"), t.setAttribute("aria-expanded", "false"), t.ariaLabel = this._action.label || "";
        }
        getTooltip() {
          let t = null;
          return this.action.tooltip ? t = this.action.tooltip : this.action.label && (t = this.action.label), t ?? void 0;
        }
        setActionContext(t) {
          super.setActionContext(t), this.dropdownMenu && (this.dropdownMenu.menuOptions ? this.dropdownMenu.menuOptions.context = t : this.dropdownMenu.menuOptions = {
            context: t
          });
        }
        show() {
          this.dropdownMenu?.show();
        }
        updateEnabled() {
          const t = !this.action.enabled;
          this.actionItem?.classList.toggle("disabled", t), this.element?.classList.toggle("disabled", t);
        }
      };
    }
  }),
  uv1 = L({
    "toolbar.css"() {}
  }),
  cdh,
  Sea,
  F2r,
  dv1 = L({
    "toolbar.js"() {
      "use strict";

      E(), Lt(), gu(), vs(), qt(), Ve(), na(), FT(), Fci(), lR(), uv1(), cdh = class extends at {
        constructor(t, e, n = {
          orientation: 0
        }) {
          super(), this.submenuActionViewItems = [], this.hasSecondaryActions = !1, this._onDidChangeDropdownVisibility = this._register(new Tke()), this.onDidChangeDropdownVisibility = this._onDidChangeDropdownVisibility.event, this.disposables = this._register(new Pt()), n.hoverDelegate = n.hoverDelegate ?? this._register(yHe()), this.options = n, this.toggleMenuAction = this._register(new F2r(() => this.toggleMenuActionViewItem?.show(), n.toggleMenuTitle)), this.element = document.createElement("div"), this.element.className = "monaco-toolbar", t.appendChild(this.element), this.actionBar = this._register(new cR(this.element, {
            orientation: n.orientation,
            ariaLabel: n.ariaLabel,
            actionRunner: n.actionRunner,
            allowContextMenu: n.allowContextMenu,
            highlightToggledItems: n.highlightToggledItems,
            hoverDelegate: n.hoverDelegate,
            actionViewItemProvider: (i, r) => {
              if (i.id === F2r.ID) return this.toggleMenuActionViewItem = new qnt(i, i.menuActions, e, {
                actionViewItemProvider: this.options.actionViewItemProvider,
                actionRunner: this.actionRunner,
                keybindingProvider: this.options.getKeyBinding,
                classNames: ni.asClassNameArray(n.moreIcon ?? yt.ellipsisTwo),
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
              if (i instanceof yz) {
                const s = new qnt(i, i.actions, e, {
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
        set actionRunner(t) {
          this.actionBar.actionRunner = t;
        }
        get actionRunner() {
          return this.actionBar.actionRunner;
        }
        set context(t) {
          this.actionBar.context = t, this.toggleMenuActionViewItem?.setActionContext(t);
          for (const e of this.submenuActionViewItems) e.setActionContext(t);
        }
        getElement() {
          return this.element;
        }
        focus() {
          this.actionBar.focus();
        }
        getItemsWidth() {
          let t = 0;
          for (let e = 0; e < this.actionBar.length(); e++) t += this.actionBar.getWidth(e);
          return t;
        }
        getItemAction(t) {
          return this.actionBar.getAction(t);
        }
        getItemWidth(t) {
          return this.actionBar.getWidth(t);
        }
        getItemsLength() {
          return this.actionBar.length();
        }
        setAriaLabel(t) {
          this.actionBar.setAriaLabel(t);
        }
        setActions(t, e) {
          this.clear();
          const n = t ? t.slice(0) : [];
          this.hasSecondaryActions = !!(e && e.length > 0), this.hasSecondaryActions && e && (this.toggleMenuAction.menuActions = e.slice(0), (typeof this.options.moreActionPlacement == "function" ? this.options.moreActionPlacement(t, e) : this.options.moreActionPlacement ?? "end") === "start" ? n.unshift(this.toggleMenuAction) : n.push(this.toggleMenuAction)), n.forEach(i => {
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
        getKeybindingLabel(t) {
          return this.options.getKeyBinding?.(t)?.getLabel() ?? void 0;
        }
        clear() {
          this.submenuActionViewItems = [], this.disposables.clear(), this.actionBar.clear();
        }
        dispose() {
          this.clear(), this.disposables.dispose(), super.dispose();
        }
      }, Sea = class Wcy extends rl {
        constructor(e, n) {
          n = n || D(30, null), super(Wcy.ID, n, void 0, !0), this._menuActions = [], this.toggleDropdownMenu = e;
        }
        async run() {
          this.toggleDropdownMenu();
        }
        get menuActions() {
          return this._menuActions;
        }
        set menuActions(e) {
          this._menuActions = e;
        }
      }, Sea.ID = "toolbar.toggle.more", F2r = Sea;
    }
  }),
  Ov,
  udh,
  ddh,
  hdh,
  kea,
  B2r,
  wea,
  pdh,
  K1t,
  Cea,
  Bci,
  hv1,
  zv = L({
    "telemetry.js"() {
      "use strict";

      E(), kt(), Ov = Qn("telemetryService"), udh = "inlineDiffAccept", ddh = "inlineDiffReject", hdh = Qn("customEndpointTelemetryService"), kea = "telemetry.currentSessionDate", B2r = "telemetry.firstSessionDate", wea = "telemetry.lastSessionDate", pdh = "crashReporting", K1t = "crashReporting.enabled", Cea = "telemetry.enableCrashReporter", Bci = "telemetry.enableTelemetry", hv1 = Qn("mainProcessPerformanceTelemetryService");
    }
  });
function pv1(t, e, n) {
  const i = oc1(e) ? e.submenu.id : e.id,
    r = typeof e.title == "string" ? e.title : e.title.value,
    s = Cf({
      id: `hide/${t.id}/${i}`,
      label: D(1784, null, r),
      run() {
        n.updateHidden(t, i, !0);
      }
    }),
    o = Cf({
      id: `toggle/${t.id}/${i}`,
      label: r,
      get checked() {
        return !n.isHidden(t, i);
      },
      run() {
        n.updateHidden(t, i, !!this.checked);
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
function Tea(t, e, n, i = void 0, r = !0) {
  return Cf({
    id: `configureKeybinding/${n}`,
    label: D(1785, null),
    enabled: r,
    run() {
      const o = !!!e.lookupKeybinding(n) && i ? i.serialize() : void 0;
      t.executeCommand("workbench.action.openGlobalKeybindings", `@command:${n}` + (o ? ` +when:${o}` : ""));
    }
  });
}
var U2r,
  yoe,
  Eea,
  S8t,
  Uci,
  Iea = L({
    "menuService.js"() {
      "use strict";

      E(), gu(), ho(), Xn(), qt(), Ve(), Lt(), ds(), Vi(), nu(), er(), ur(), ba(), ss(), U2r = class {
        constructor(t, e, n, i) {
          this._commandService = t, this._keybindingService = e, this._hiddenStates = new yoe(n, i);
        }
        createMenu(t, e, n) {
          return new Uci(t, this._hiddenStates, {
            emitEventsForSubmenuChanges: !1,
            eventDebounceDelay: 50,
            ...n
          }, this._commandService, this._keybindingService, e);
        }
        getMenuActions(t, e, n) {
          const i = new Uci(t, this._hiddenStates, {
              emitEventsForSubmenuChanges: !1,
              eventDebounceDelay: 50,
              ...n
            }, this._commandService, this._keybindingService, e),
            r = i.getActions(n);
          return i.dispose(), r;
        }
        getMenuContexts(t) {
          const e = new Eea(t, !1);
          return new Set([...e.structureContextKeys, ...e.preconditionContextKeys, ...e.toggledContextKeys]);
        }
        resetHiddenStates(t) {
          this._hiddenStates.reset(t);
        }
      }, U2r = Ae([F(0, sr), F(1, Nl), F(2, yi), F(3, fi)], U2r), yoe = class {
        constructor(t, e) {
          this._storageService = t, this._configurationService = e, this._disposables = new Pt(), this._onDidChange = new Ze(), this.onDidChange = this._onDidChange.event, this._ignoreChangeEvent = !1, this._hiddenByDefaultCache = new Map();
          try {
            const n = t.get(yoe._key, 0, "{}");
            this._data = JSON.parse(n);
          } catch {
            this._data = Object.create(null);
          }
          this._disposables.add(t.onDidChangeValue(0, yoe._key, this._disposables)(() => {
            if (!this._ignoreChangeEvent) try {
              const n = t.get(yoe._key, 0, "{}");
              this._data = JSON.parse(n);
            } catch (n) {
              console.log("FAILED to read storage after UPDATE", n);
            }
            this._onDidChange.fire();
          }));
          try {
            const n = t.get(yoe._visibleCommandsKey, 0, "{}");
            this._visibleData = JSON.parse(n);
          } catch {
            this._visibleData = Object.create(null);
          }
          this._disposables.add(t.onDidChangeValue(0, yoe._visibleCommandsKey, this._disposables)(() => {
            if (!this._ignoreChangeEvent) try {
              const n = t.get(yoe._visibleCommandsKey, 0, "{}");
              this._visibleData = JSON.parse(n);
            } catch (n) {
              console.log("FAILED to read storage after UPDATE", n);
            }
            this._onDidChange.fire();
          }));
        }
        isEditorTitle(t) {
          return t.id === Nt.EditorTitle.id;
        }
        _matchesEditorTitleBuiltInCommandPrefix(t) {
          return yoe._editorTitleBuiltInCommandPrefixes.some(e => t.startsWith(e));
        }
        _isExtensionContributedEditorTitleCommand(t) {
          return Gi.getCommand(t)?.source ? !0 : Gi.getMenuItems(Nt.EditorTitle).some(e => lnt(e) && e.command.id === t && !!e.command.source);
        }
        _isEditorTitleCommandVisibleByDefault(t) {
          return this._isExtensionContributedEditorTitleCommand(t) ? this._matchesEditorTitleBuiltInCommandPrefix(t) : !0;
        }
        dispose() {
          this._onDidChange.dispose(), this._disposables.dispose();
        }
        _isHiddenByDefault(t, e) {
          return this._hiddenByDefaultCache.get(`${t.id}/${e}`) ?? !1;
        }
        setDefaultState(t, e, n) {
          this._hiddenByDefaultCache.set(`${t.id}/${e}`, n);
        }
        isHidden(t, e) {
          if (this.isEditorTitle(t)) return (this._configurationService.getValue(w4o) ?? []).includes(e) ? !1 : this._data[t.id]?.includes(e) ?? !1 ? !0 : this._visibleData[t.id]?.includes(e) ?? !1 ? !1 : !this._isEditorTitleCommandVisibleByDefault(e);
          const n = this._isHiddenByDefault(t, e),
            i = this._data[t.id]?.includes(e) ?? !1;
          return n ? !i : i;
        }
        updateHidden(t, e, n) {
          if (this.isEditorTitle(t)) {
            const s = this._data[t.id],
              o = this._visibleData[t.id];
            if (n) {
              if (s ? s.includes(e) || s.push(e) : this._data[t.id] = [e], o) {
                const a = o.indexOf(e);
                a >= 0 && xbr(o, a), o.length === 0 && delete this._visibleData[t.id];
              }
            } else {
              if (s) {
                const a = s.indexOf(e);
                a >= 0 && xbr(s, a), s.length === 0 && delete this._data[t.id];
              }
              if (this._isEditorTitleCommandVisibleByDefault(e)) {
                if (o) {
                  const a = o.indexOf(e);
                  a >= 0 && xbr(o, a), o.length === 0 && delete this._visibleData[t.id];
                }
              } else o ? o.includes(e) || o.push(e) : this._visibleData[t.id] = [e];
            }
            this._persist();
            return;
          }
          this._isHiddenByDefault(t, e) && (n = !n);
          const r = this._data[t.id];
          if (n) r ? r.indexOf(e) < 0 && r.push(e) : this._data[t.id] = [e];else if (r) {
            const s = r.indexOf(e);
            s >= 0 && xbr(r, s), r.length === 0 && delete this._data[t.id];
          }
          this._persist();
        }
        reset(t) {
          if (t === void 0) this._data = Object.create(null), this._visibleData = Object.create(null), this._persist();else {
            for (const {
              id: e
            } of t) this._data[e] && delete this._data[e], this._visibleData[e] && delete this._visibleData[e];
            this._persist();
          }
        }
        _persist() {
          try {
            this._ignoreChangeEvent = !0;
            const t = JSON.stringify(this._data);
            this._storageService.store(yoe._key, t, 0, 0);
            const e = JSON.stringify(this._visibleData);
            this._storageService.store(yoe._visibleCommandsKey, e, 0, 0);
          } finally {
            this._ignoreChangeEvent = !1;
          }
        }
      }, yoe._key = "menu.hiddenCommands", yoe._visibleCommandsKey = "menu.visibleCommands", yoe._editorTitleBuiltInCommandPrefixes = ["workbench.", "_workbench.", "editor.", "settings.", "debug.", "terminal.", "git.", "merge-conflict.", "markdown.", "composer."], yoe = Ae([F(0, yi), F(1, fi)], yoe), Eea = class sso {
        constructor(e, n) {
          this._id = e, this._collectContextKeysForSubmenus = n, this._menuGroups = [], this._allMenuIds = new Set(), this._structureContextKeys = new Set(), this._preconditionContextKeys = new Set(), this._toggledContextKeys = new Set(), this.refresh();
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
          const e = this._sort(Gi.getMenuItems(this._id));
          let n;
          for (const i of e) {
            const r = i.group || "";
            (!n || n[0] !== r) && (n = [r, []], this._menuGroups.push(n)), n[1].push(i), this._collectContextKeysAndSubmenuIds(i);
          }
          this._allMenuIds.add(this._id);
        }
        _sort(e) {
          return e;
        }
        _collectContextKeysAndSubmenuIds(e) {
          if (sso._fillInKbExprKeys(e.when, this._structureContextKeys), lnt(e)) {
            if (e.command.precondition && sso._fillInKbExprKeys(e.command.precondition, this._preconditionContextKeys), e.command.toggled) {
              const n = e.command.toggled.condition || e.command.toggled;
              sso._fillInKbExprKeys(n, this._toggledContextKeys);
            }
          } else this._collectContextKeysForSubmenus && (Gi.getMenuItems(e.submenu).forEach(this._collectContextKeysAndSubmenuIds, this), this._allMenuIds.add(e.submenu));
        }
        static _fillInKbExprKeys(e, n) {
          if (e) for (const i of e.keys()) n.add(i);
        }
      }, S8t = class extends Eea {
        constructor(t, e, n, i, r, s) {
          super(t, n), this._hiddenStates = e, this._commandService = i, this._keybindingService = r, this._contextKeyService = s, this.refresh();
        }
        createActionGroups(t) {
          const e = [];
          for (const n of this._menuGroups) {
            const [i, r] = n;
            let s;
            for (const o of r) if (this._contextKeyService.contextMatchesRules(o.when)) {
              const a = lnt(o);
              a && this._hiddenStates.setDefaultState(this._id, o.command.id, !!o.isHiddenByDefault);
              const l = pv1(this._id, a ? o.command : o, this._hiddenStates);
              if (a) {
                const c = Tea(this._commandService, this._keybindingService, o.command.id, o.when);
                (s ??= []).push(new cF(o.command, o.alt, t, l, c, this._contextKeyService, this._commandService));
              } else {
                const c = new S8t(o.submenu, this._hiddenStates, this._collectContextKeysForSubmenus, this._commandService, this._keybindingService, this._contextKeyService).createActionGroups(t),
                  u = Qh.join(...c.map(d => d[1]));
                u.length > 0 && (s ??= []).push(new mZ(o, l, u));
              }
            }
            s && s.length > 0 && e.push([i, s]);
          }
          return e;
        }
        _sort(t) {
          return t.sort(S8t._compareMenuItems);
        }
        static _compareMenuItems(t, e) {
          const n = t.group,
            i = e.group;
          if (n !== i) {
            if (n) {
              if (!i) return -1;
            } else return 1;
            if (n === "navigation") return -1;
            if (i === "navigation") return 1;
            const o = n.localeCompare(i);
            if (o !== 0) return o;
          }
          const r = t.order || 0,
            s = e.order || 0;
          return r < s ? -1 : r > s ? 1 : S8t._compareTitles(lnt(t) ? t.command.title : t.title, lnt(e) ? e.command.title : e.title);
        }
        static _compareTitles(t, e) {
          const n = typeof t == "string" ? t : t.original,
            i = typeof e == "string" ? e : e.original;
          return n.localeCompare(i);
        }
      }, S8t = Ae([F(3, sr), F(4, Nl), F(5, Dr)], S8t), Uci = class {
        constructor(t, e, n, i, r, s) {
          this._disposables = new Pt(), this._menuInfo = new S8t(t, e, n.emitEventsForSubmenuChanges, i, r, s);
          const o = new Wu(() => {
            this._menuInfo.refresh(), this._onDidChange.fire({
              menu: this,
              isStructuralChange: !0,
              isEnablementChange: !0,
              isToggleChange: !0
            });
          }, n.eventDebounceDelay);
          this._disposables.add(o), this._disposables.add(Gi.onDidChangeMenu(u => {
            for (const d of this._menuInfo.allMenuIds) if (u.has(d)) {
              o.schedule();
              break;
            }
          }));
          const a = this._disposables.add(new Pt()),
            l = u => {
              let d = !1,
                h = !1,
                p = !1;
              for (const f of u) if (d = d || f.isStructuralChange, h = h || f.isEnablementChange, p = p || f.isToggleChange, d && h && p) break;
              return {
                menu: this,
                isStructuralChange: d,
                isEnablementChange: h,
                isToggleChange: p
              };
            },
            c = () => {
              a.add(s.onDidChangeContext(u => {
                const d = u.affectsSome(this._menuInfo.structureContextKeys),
                  h = u.affectsSome(this._menuInfo.preconditionContextKeys),
                  p = u.affectsSome(this._menuInfo.toggledContextKeys);
                (d || h || p) && this._onDidChange.fire({
                  menu: this,
                  isStructuralChange: d,
                  isEnablementChange: h,
                  isToggleChange: p
                });
              })), a.add(e.onDidChange(u => {
                this._onDidChange.fire({
                  menu: this,
                  isStructuralChange: !0,
                  isEnablementChange: !1,
                  isToggleChange: !1
                });
              }));
            };
          this._onDidChange = new eMo({
            onWillAddFirstListener: c,
            onDidRemoveLastListener: a.clear.bind(a),
            delay: n.eventDebounceDelay,
            merge: l
          }), this.onDidChange = this._onDidChange.event;
        }
        getActions(t) {
          return this._menuInfo.createActionGroups(t);
        }
        dispose() {
          this._disposables.dispose(), this._onDidChange.dispose();
        }
      }, Uci = Ae([F(3, sr), F(4, Nl), F(5, Dr)], Uci);
    }
  }),
  xea,
  mdh,
  mv1 = L({
    "actionViewItemService.js"() {
      "use strict";

      E(), qt(), Ve(), Un(), kt(), ss(), xea = Qn("IActionViewItemService"), mdh = class {
        constructor() {
          this._providers = new Map(), this._onDidChange = new Ze(), this.onDidChange = this._onDidChange.event;
        }
        dispose() {
          this._onDidChange.dispose();
        }
        register(t, e, n, i) {
          const r = this._makeKey(t, e);
          if (this._providers.has(r)) throw new Error(`A provider for the command ${e} and menu ${t} is already registered.`);
          this._providers.set(r, n);
          const s = i?.(() => {
            this._onDidChange.fire(t);
          });
          return On(() => {
            s?.dispose(), this._providers.delete(r);
          });
        }
        lookUp(t, e) {
          return this._providers.get(this._makeKey(t, e));
        }
        _makeKey(t, e) {
          return `${t.id}/${e instanceof Nt ? e.id : e}`;
        }
      }, Cn(xea, mdh, 1);
    }
  });
function fv1(t, e, n) {
  if (e === null) return "";
  const i = [];
  return t.ctrlKey && i.push(n.ctrlKey), t.shiftKey && i.push(n.shiftKey), t.altKey && i.push(n.altKey), t.metaKey && i.push(n.metaKey), e !== "" && i.push(e), i.join(n.separator);
}
var jci,
  k8t,
  Aea,
  fdh,
  j2r,
  w8t = L({
    "keybindingLabels.js"() {
      "use strict";

      E(), Lt(), jci = class {
        constructor(t, e, n = e) {
          this.modifierLabels = [null], this.modifierLabels[2] = t, this.modifierLabels[1] = e, this.modifierLabels[3] = n;
        }
        toLabel(t, e, n) {
          if (e.length === 0) return null;
          const i = [];
          for (let r = 0, s = e.length; r < s; r++) {
            const o = e[r],
              a = n(o);
            if (a === null) return null;
            i[r] = fv1(o, a, this.modifierLabels[t]);
          }
          return i.join(" ");
        }
      }, k8t = new jci({
        ctrlKey: "\u2303",
        shiftKey: "\u21E7",
        altKey: "\u2325",
        metaKey: "\u2318",
        separator: ""
      }, {
        ctrlKey: D(123, null),
        shiftKey: D(124, null),
        altKey: D(125, null),
        metaKey: D(126, null),
        separator: "+"
      }, {
        ctrlKey: D(127, null),
        shiftKey: D(128, null),
        altKey: D(129, null),
        metaKey: D(130, null),
        separator: "+"
      }), Aea = new jci({
        ctrlKey: D(131, null),
        shiftKey: D(132, null),
        altKey: D(133, null),
        metaKey: D(134, null),
        separator: "+"
      }, {
        ctrlKey: D(135, null),
        shiftKey: D(136, null),
        altKey: D(137, null),
        metaKey: D(138, null),
        separator: "+"
      }, {
        ctrlKey: D(139, null),
        shiftKey: D(140, null),
        altKey: D(141, null),
        metaKey: D(142, null),
        separator: "+"
      }), fdh = new jci({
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
      }), j2r = new jci({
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
  C8t,
  gdh,
  Abn = L({
    "actionBadgeService.js"() {
      "use strict";

      E(), qt(), Un(), kt(), C8t = Qn("actionBadgeService"), gdh = class {
        constructor() {
          this._onDidChangeBadge = new Ze(), this.onDidChangeBadge = this._onDidChangeBadge.event, this._badgesByActionId = new Map();
        }
        setBadge(t, e) {
          e ? this._badgesByActionId.set(t, e) : this._badgesByActionId.delete(t), this._onDidChangeBadge.fire({
            actionId: t,
            badge: e
          });
        }
        getBadge(t) {
          return this._badgesByActionId.get(t);
        }
        clearBadge(t) {
          this._badgesByActionId.delete(t), this._onDidChangeBadge.fire({
            actionId: t,
            badge: void 0
          });
        }
      }, Cn(C8t, gdh, 0);
    }
  });
function $ci(t) {
  return t && typeof t == "object" && typeof t.original == "string" && typeof t.value == "string";
}
function Rea(t) {
  return t ? t.condition !== void 0 : !1;
}
var T8t = L({
  "action.js"() {
    "use strict";

    E();
  }
});
function gv1(t, e) {
  const n = {
    ...e
  };
  for (const i in t) {
    const r = t[i];
    n[i] = r !== void 0 ? tl(r) : void 0;
  }
  return n;
}
function Y1t(t) {
  return gv1(t, E8t);
}