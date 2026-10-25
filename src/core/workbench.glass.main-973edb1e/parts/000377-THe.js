THe,
  EHe,
  kdh,
  Wci,
  W2r,
  G2r,
  RC = L({
    "menuEntryActionViewItem.js"() {
      "use strict";

      E(), EZ(), qn(), iT(), xz(), Fci(), gu(), w8t(), Oa(), Ve(), Ri(), na(), Eo(), Lt(), Cy(), Abn(), T8t(), Vi(), wg(), kt(), nu(), Gs(), er(), pM(), Ip(), SE(), jl(), ss(), ba(), _v1(), THe = "data-command-id", EHe = class extends Gve {
        constructor(t, e, n, i, r, s, o, a, l) {
          super(void 0, t, {
            icon: !!(t.class || t.item.icon),
            label: !t.class && !t.item.icon,
            draggable: e?.draggable,
            keybinding: e?.keybinding,
            hoverDelegate: e?.hoverDelegate,
            keybindingNotRenderedWithLabel: e?.keybindingNotRenderedWithLabel
          }), this._options = e, this._keybindingService = n, this._notificationService = i, this._contextKeyService = r, this._themeService = s, this._contextMenuService = o, this._accessibilityService = a, this._actionBadgeService = l, this._wantsAltCommand = !1, this._itemClassDispose = this._register(new ei()), this._renderListeners = this._register(new Pt()), this._solidDisposable = this._register(new ei()), this._badgeDisposable = this._register(new ei()), this._altKey = Pve.getInstance(), this._register(this._actionBadgeService.onDidChangeBadge(c => {
            c.actionId === this._commandAction.id && this.updateBadge(c.badge);
          }));
        }
        get _menuItemAction() {
          return this._action;
        }
        get _commandAction() {
          return this._wantsAltCommand && this._menuItemAction.alt || this._menuItemAction;
        }
        async onClick(t) {
          t.preventDefault(), t.stopPropagation();
          try {
            await this.actionRunner.run(this._commandAction, this._context);
          } catch (e) {
            this._notificationService.error(e);
          }
        }
        render(t) {
          if (this._renderListeners.clear(), this._action.id === bfn) {
            const i = document.createElement("span");
            i.classList.add("keybinding");
            const r = this._keybindingService.lookupKeybinding(this._commandAction.id, this._contextKeyService),
              s = r && r.getLabel();
            i.textContent = s || "", i.style.fontSize = "10px", i.style.opacity = "0.5", i.style.display = "none", this.specialKbDiv = i;
            const o = this._contextKeyService;
            this._solidDisposable.value = o.onDidChangeContext(a => {
              a.affectsSome(new Set(["focusedView"])) && (o.getContextKeyValue("focusedView") === pD ? (this.startupTimeout && clearTimeout(this.startupTimeout), Date.now() - QFo < 3e3 ? this.startupTimeout = setTimeout(() => {
                i.style.display = "inline";
              }, 3e3 - (Date.now() - QFo)) : i.style.display = "inline") : i.style.display = "none");
            });
          }
          super.render(t), t.classList.add("menu-entry");
          try {
            const i = this._menuItemAction.item.id;
            i && (t.setAttribute(THe, i), this.element?.setAttribute(THe, i));
          } catch {}
          this.options.icon && this._updateItemClass(this._menuItemAction.item), this._badge = gr(t, wi(".badge")), this._badgeContent = gr(this._badge, wi(".badge-content")), P1(this._badge);
          const e = this._commandAction.item.badge,
            n = this._actionBadgeService.getBadge(this._commandAction.id);
          if ((e || n) && this.updateBadge(n || e), this._menuItemAction.alt) {
            let i = !1;
            const r = () => {
              const s = !!this._menuItemAction.alt?.enabled && (!this._accessibilityService.isMotionReduced() || i) && (this._altKey.keyStatus.altKey || this._altKey.keyStatus.shiftKey && i);
              s !== this._wantsAltCommand && (this._wantsAltCommand = s, this.updateLabel(), this.updateTooltip(), this.updateClass());
            };
            this._renderListeners.add(this._altKey.event(r)), this._renderListeners.add(si(t, "mouseleave", s => {
              i = !1, r();
            })), this._renderListeners.add(si(t, "mouseenter", s => {
              i = !0, r();
            })), r();
          }
        }
        updateLabel() {
          this.options.label && this.label && (this.label.textContent = this._commandAction.label);
        }
        getTooltip() {
          const t = this._keybindingService.lookupKeybinding(this._commandAction.id, this._contextKeyService),
            e = t && t.getLabel(),
            n = this._commandAction.tooltip || this._commandAction.label;
          let i = e ? D(1774, null, n, e) : n;
          if (!this._wantsAltCommand && this._menuItemAction.alt?.enabled) {
            const r = this._menuItemAction.alt.tooltip || this._menuItemAction.alt.label,
              s = this._keybindingService.lookupKeybinding(this._menuItemAction.alt.id, this._contextKeyService),
              o = s && s.getLabel(),
              a = o ? D(1775, null, r, o) : r;
            i = D(1776, null, i, k8t.modifierLabels[Hf].altKey, a);
          }
          return i;
        }
        updateClass() {
          this.options.icon && (this._commandAction !== this._menuItemAction ? this._menuItemAction.alt && this._updateItemClass(this._menuItemAction.alt.item) : this._updateItemClass(this._menuItemAction.item));
        }
        _updateItemClass(t) {
          this._itemClassDispose.value = void 0;
          const {
            element: e,
            label: n
          } = this;
          if (!e || !n) return;
          const i = this._commandAction.checked && Rea(t.toggled) && t.toggled.icon ? t.toggled.icon : t.icon;
          if (i) if (ni.isThemeIcon(i)) {
            const r = ni.asClassNameArray(i);
            n.classList.add(...r), this._itemClassDispose.value = On(() => {
              n.classList.remove(...r);
            });
          } else n.style.backgroundImage = she(this._themeService.getColorTheme().type) ? Iz(i.dark) : Iz(i.light), n.classList.add("icon"), this._itemClassDispose.value = bS(On(() => {
            n.style.backgroundImage = "", n.classList.remove("icon");
          }), this._themeService.onDidColorThemeChange(() => {
            this.updateClass();
          }));
        }
        updateBadge(t) {
          if ((!this._badge || !this._badgeContent) && this.element && t) this._badge = gr(this.element, wi(".badge")), this._badgeContent = gr(this._badge, wi(".badge-content")), P1(this._badge);else if (!this._badge || !this._badgeContent) return;
          const e = new Pt();
          if (this._badgeDisposable.value?.dispose(), this._badgeDisposable.value = e, ay(this._badgeContent), P1(this._badge), !t) return;
          const n = ["badge-content"];
          if (typeof t.value == "number") {
            let s = t.value.toString();
            if (t.value > 999) {
              const o = t.value / 1e3,
                a = Math.floor(o);
              o > a ? s = `${a}K+` : s = `${o}K`;
            }
            this._badgeContent.textContent = s, bw(this._badge);
          } else typeof t.value == "string" && (this._badgeContent.textContent = t.value, this._badgeContent.textContent ? this._badge.classList.remove("empty") : this._badge.classList.add("empty"), bw(this._badge));
          n.length && (this._badgeContent.classList.add(...n), e.add(On(() => this._badgeContent?.classList.remove(...n))));
          const i = t.foregroundColor || "var(--vscode-badge-foreground)",
            r = t.backgroundColor || "var(--vscode-badge-background)";
          this._badgeContent && (this._badgeContent.style.color = i ? i.toString() : "", this._badgeContent.style.backgroundColor = r ? r.toString() : "");
        }
      }, EHe = Ae([F(2, Nl), F(3, $r), F(4, Dr), F(5, Ul), F(6, Og), F(7, Q1), F(8, C8t)], EHe), kdh = class Gcy extends EHe {
        render(e) {
          this.options.label = !0, this.options.icon = !1, super.render(e), e.classList.add("text-only"), e.classList.toggle("use-comma", this._options?.useComma ?? !1);
        }
        updateLabel() {
          const e = this._keybindingService.lookupKeybinding(this._action.id, this._contextKeyService);
          if (!e) return super.updateLabel();
          if (this.label) {
            const n = Gcy._symbolPrintEnter(e);
            this._options?.conversational ? this.label.textContent = D(1777, null, this._action.label, n) : this.label.textContent = D(1778, null, this._action.label, n);
          }
        }
        static _symbolPrintEnter(e) {
          return e.getLabel()?.replace(/\benter\b/gi, "\u23CE").replace(/\bEscape\b/gi, "Esc");
        }
      }, Wci = class extends qnt {
        constructor(t, e, n, i, r) {
          const s = {
            ...e,
            menuAsChild: e?.menuAsChild ?? !1,
            classNames: e?.classNames ?? (ni.isThemeIcon(t.item.icon) ? ni.asClassName(t.item.icon) : void 0),
            keybindingProvider: e?.keybindingProvider ?? (o => n.lookupKeybinding(o.id))
          };
          super(t, {
            getActions: () => t.actions
          }, i, s), this._keybindingService = n, this._contextMenuService = i, this._themeService = r, this._themeListener = this._register(new ei());
        }
        render(t) {
          this._themeListener.clear(), super.render(t), Gv(this.element), t.classList.add("menu-entry");
          const e = this._action,
            {
              icon: n
            } = e.item;
          if (n && !ni.isThemeIcon(n)) {
            this.element.classList.add("icon");
            const i = () => {
              this.element && (this.element.style.backgroundImage = she(this._themeService.getColorTheme().type) ? Iz(n.dark) : Iz(n.light));
            };
            i(), this._themeListener.value = this._themeService.onDidColorThemeChange(() => {
              i();
            });
          }
        }
      }, Wci = Ae([F(2, Nl), F(3, Og), F(4, Ul)], Wci), W2r = class extends Hj {
        constructor(t, e, n, i, r, s, o, a) {
          super(null, t), this._keybindingService = n, this._notificationService = i, this._contextMenuService = r, this._menuService = s, this._instaService = o, this._storageService = a, this._defaultActionDisposables = this._register(new Pt()), this._renderListeners = this._register(new Pt()), this._container = null, this._options = e, this._storageKey = `${t.item.submenu.id}_lastActionId`;
          let l;
          const c = e?.persistLastActionId ? a.get(this._storageKey, 1) : void 0;
          c && (l = t.actions.find(d => c === d.id)), l || (l = t.actions[0]), this._defaultAction = this._defaultActionDisposables.add(this._instaService.createInstance(EHe, l, {
            keybinding: this._getDefaultActionKeybindingLabel(l)
          }));
          const u = {
            keybindingProvider: d => this._keybindingService.lookupKeybinding(d.id),
            ...e,
            menuAsChild: e?.menuAsChild ?? !0,
            classNames: e?.classNames ?? ["codicon", "codicon-chevron-down"],
            actionRunner: e?.actionRunner ?? this._register(new EY())
          };
          this._dropdown = this._register(new qnt(t, t.actions, this._contextMenuService, u)), this._register(this._dropdown.actionRunner.onDidRun(d => {
            d.action instanceof cF && this.update(d.action);
          }));
        }
        get onDidChangeDropdownVisibility() {
          return this._dropdown.onDidChangeVisibility;
        }
        update(t) {
          this._options?.persistLastActionId && this._storageService.store(this._storageKey, t.id, 1, 1), this._defaultActionDisposables.clear(), this._defaultAction = this._defaultActionDisposables.add(this._instaService.createInstance(EHe, t, {
            keybinding: this._getDefaultActionKeybindingLabel(t)
          })), this._defaultAction.actionRunner = this._defaultActionDisposables.add(new class extends EY {
            async runAction(e, n) {
              await e.run(void 0);
            }
          }()), this._container && this._defaultAction.render(eHe(this._container, wi(".action-container")));
        }
        _getDefaultActionKeybindingLabel(t) {
          let e;
          if (this._options?.renderKeybindingWithDefaultActionLabel) {
            const n = this._keybindingService.lookupKeybinding(t.id);
            n && (e = `(${n.getLabel()})`);
          }
          return e;
        }
        setActionContext(t) {
          super.setActionContext(t), this._defaultAction.setActionContext(t), this._dropdown.setActionContext(t);
        }
        render(t) {
          this._renderListeners.clear(), this._container = t, super.render(this._container), this._container.classList.add("monaco-dropdown-with-default");
          const e = wi(".action-container");
          this._defaultAction.render(gr(this._container, e)), this._renderListeners.add(si(e, Mr.KEY_DOWN, i => {
            const r = new tv(i);
            r.equals(Xe.RightArrow) && (this._defaultAction.element.tabIndex = -1, this._dropdown.focus(), r.stopPropagation());
          }));
          const n = wi(".dropdown-action-container");
          this._dropdown.render(gr(this._container, n)), this._renderListeners.add(si(n, Mr.KEY_DOWN, i => {
            const r = new tv(i);
            r.equals(Xe.LeftArrow) && (this._defaultAction.element.tabIndex = 0, this._dropdown.setFocusable(!1), this._defaultAction.element?.focus(), r.stopPropagation());
          }));
        }
        focus(t) {
          t ? this._dropdown.focus() : (this._defaultAction.element.tabIndex = 0, this._defaultAction.element.focus());
        }
        blur() {
          this._defaultAction.element.tabIndex = -1, this._dropdown.blur(), this._container.blur();
        }
        setFocusable(t) {
          t ? this._defaultAction.element.tabIndex = 0 : (this._defaultAction.element.tabIndex = -1, this._dropdown.setFocusable(!1));
        }
      }, W2r = Ae([F(2, Nl), F(3, $r), F(4, Og), F(5, Db), F(6, _n), F(7, yi)], W2r), G2r = class extends FJo {
        constructor(t, e) {
          super(null, t, t.actions.map(n => ({
            text: n.id === Qh.ID ? "\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500" : n.label,
            isDisabled: !n.enabled
          })), 0, e, Dea, {
            ariaLabel: t.tooltip,
            optionsAsChildren: !0
          }), this.select(Math.max(0, t.actions.findIndex(n => n.checked)));
        }
        render(t) {
          super.render(t), t.style.borderColor = tl($ai);
        }
        runAction(t, e) {
          const n = this.action.actions[e];
          n && this.actionRunner.run(n);
        }
      }, G2r = Ae([F(1, XN)], G2r);
    }
  }),
  Soe,
  Q1t,
  C0e = L({
    "toolbar.js"() {
      "use strict";

      E(), qn(), l2(), dv1(), gu(), ho(), $4t(), bi(), qt(), PT(), Ve(), Lt(), ds(), Vi(), wg(), kt(), nu(), zv(), ss(), Iea(), mv1(), RC(), Soe = class extends cdh {
        constructor(t, e, n, i, r, s, o, a) {
          super(t, r, {
            getKeyBinding: l => s.lookupKeybinding(l.id) ?? void 0,
            ...e,
            allowContextMenu: !0,
            skipTelemetry: typeof e?.telemetrySource == "string"
          }), this._options = e, this._menuService = n, this._contextKeyService = i, this._contextMenuService = r, this._keybindingService = s, this._commandService = o, this._sessionDisposables = this._store.add(new Pt());
        }
        setActions(t, e = [], n) {
          this._sessionDisposables.clear();
          const i = t.slice(),
            r = e.slice(),
            s = [];
          let o = 0;
          const a = [];
          let l = !1;
          if (this._options?.hiddenItemStrategy !== -1) for (let u = 0; u < i.length; u++) {
            const d = i[u];
            !(d instanceof cF) && !(d instanceof mZ) || d.hideActions && (s.push(d.hideActions.toggle), d.hideActions.toggle.checked && o++, d.hideActions.isHidden && (l = !0, i[u] = void 0, this._options?.hiddenItemStrategy !== 0 && (a[u] = d)));
          }
          if (this._options?.overflowBehavior !== void 0) {
            const u = BYy(new Set(this._options.overflowBehavior.exempted), ip.map(i, p => p?.id)),
              d = this._options.overflowBehavior.maxItems - u.size;
            let h = 0;
            for (let p = 0; p < i.length; p++) {
              const f = i[p];
              f && (h++, !u.has(f.id) && h >= d && (i[p] = void 0, a[p] = f));
            }
          }
          Pbr(i), Pbr(a);
          const c = Qh.join(a, r);
          if ((s.length > 0 || i.length > 0) && this._options?.resetMenu === Nt.EditorTitle) {
            const u = s.slice(),
              d = l;
            let h = n ? n.slice() : void 0;
            this._options?.resetMenu && !h && (h = [this._options.resetMenu]);
            const p = Cf({
              id: "configureIconVisibility",
              label: D(1779, null),
              run: () => {
                const f = this.getElement(),
                  _ = f.querySelector('[data-command-id="toolbar.toggle.more"]') || f.querySelector(".monaco-action-bar .action-item:last-child") || f,
                  b = [];
                u.length > 0 && b.push(...u), b.length > 0 && b.push(new Qh()), b.push(Cf({
                  id: "resetThisMenu",
                  label: D(1780, null),
                  run: () => this._menuService.resetHiddenStates(h)
                })), b.length > 0 && this._contextMenuService.showContextMenu({
                  getAnchor: () => _,
                  getActions: () => b,
                  menuId: this._options?.contextMenu,
                  menuActionOptions: {
                    renderShortTitle: !0,
                    ...this._options?.menuOptions
                  },
                  skipTelemetry: typeof this._options?.telemetrySource == "string",
                  contextKeyService: this._contextKeyService
                });
              }
            });
            c.length > 0 && c.push(new Qh()), c.push(p);
          }
          super.setActions(i, c), (s.length > 0 || i.length > 0) && this._sessionDisposables.add(si(this.getElement(), "contextmenu", u => {
            const d = new rT(Qr(this.getElement()), u),
              h = this.getItemAction(d.target);
            if (!h) return;
            d.preventDefault(), d.stopPropagation();
            const p = [];
            if (h instanceof cF && h.menuKeybinding) p.push(h.menuKeybinding);else if (!(h instanceof mZ || h instanceof F2r)) {
              const g = !!this._keybindingService.lookupKeybinding(h.id);
              p.push(Tea(this._commandService, this._keybindingService, h.id, void 0, g));
            }
            if (s.length > 0) {
              let g = !1;
              if (o === 1 && this._options?.hiddenItemStrategy === 0) {
                g = !0;
                for (let _ = 0; _ < s.length; _++) if (s[_].checked) {
                  s[_] = Cf({
                    id: h.id,
                    label: h.label,
                    checked: !0,
                    enabled: !1,
                    run() {}
                  });
                  break;
                }
              }
              if (!g && (h instanceof cF || h instanceof mZ)) {
                if (!h.hideActions) return;
                p.push(h.hideActions.hide);
              } else p.push(Cf({
                id: "label",
                label: D(1781, null),
                enabled: !1,
                run() {}
              }));
            }
            const f = Qh.join(p, s);
            this._options?.resetMenu && !n && (n = [this._options.resetMenu]), l && n && (f.push(new Qh()), f.push(Cf({
              id: "resetThisMenu",
              label: D(1782, null),
              run: () => this._menuService.resetHiddenStates(n)
            }))), f.length !== 0 && this._contextMenuService.showContextMenu({
              getAnchor: () => d,
              getActions: () => f,
              menuId: this._options?.contextMenu,
              menuActionOptions: {
                renderShortTitle: !0,
                ...this._options?.menuOptions
              },
              skipTelemetry: typeof this._options?.telemetrySource == "string",
              contextKeyService: this._contextKeyService
            });
          }));
        }
      }, Soe = Ae([F(2, Db), F(3, Dr), F(4, Og), F(5, Nl), F(6, sr), F(7, Ov)], Soe), Q1t = class extends Soe {
        constructor(t, e, n, i, r, s, o, a, l, c, u) {
          super(t, {
            resetMenu: e,
            ...n,
            actionViewItemProvider: (p, f) => {
              let g = c.lookUp(e, p instanceof mZ ? p.item.submenu.id : p.id);
              g || (g = n?.actionViewItemProvider);
              const _ = g?.(p, f);
              return _ || vRe(u, p, f);
            }
          }, i, r, s, o, a, l), this._onDidChangeMenuItems = this._store.add(new Ze()), this.onDidChangeMenuItems = this._onDidChangeMenuItems.event;
          const d = this._store.add(i.createMenu(e, r, {
              emitEventsForSubmenuChanges: !0,
              eventDebounceDelay: n?.eventDebounceDelay
            })),
            h = () => {
              const {
                primary: p,
                secondary: f
              } = znt(d.getActions(n?.menuOptions), n?.toolbarOptions?.primaryGroup, n?.toolbarOptions?.shouldInlineSubmenu, n?.toolbarOptions?.useSeparatorsInPrimaryActions);
              t.classList.toggle("has-no-actions", p.length === 0 && f.length === 0), super.setActions(p, f);
            };
          this._store.add(d.onDidChange(() => {
            h(), this._onDidChangeMenuItems.fire(this);
          })), this._store.add(c.onDidChange(p => {
            p === e && h();
          })), h();
        }
        setActions() {
          throw new Ph("This toolbar is populated from a menu.");
        }
      }, Q1t = Ae([F(3, Db), F(4, Dr), F(5, Og), F(6, Nl), F(7, sr), F(8, Ov), F(9, xea), F(10, _n)], Q1t);
    }
  }),
  iv,
  Knt,
  q2r,
  f1 = L({
    "hover.js"() {
      "use strict";

      E(), kt(), Ve(), ur(), qn(), Oa(), iv = Qn("hoverService"), Knt = class extends at {
        constructor(t, e, n = {}, i, r) {
          super(), this.placement = t, this.hoverOptions = e, this.overrideOptions = n, this.configurationService = i, this.hoverService = r, this.lastHoverHideTime = 0, this.timeLimit = 200, this.hoverDisposables = this._register(new Pt()), this._delay = this.configurationService.getValue("workbench.hover.delay"), this._register(this.configurationService.onDidChangeConfiguration(s => {
            s.affectsConfiguration("workbench.hover.delay") && (this._delay = this.configurationService.getValue("workbench.hover.delay"));
          }));
        }
        get delay() {
          return this.isInstantlyHovering() ? 0 : this.hoverOptions?.dynamicDelay ? t => this.hoverOptions?.dynamicDelay?.(t) ?? this._delay : this._delay;
        }
        showHover(t, e) {
          const n = typeof this.overrideOptions == "function" ? this.overrideOptions(t, e) : this.overrideOptions;
          this.hoverDisposables.clear();
          const i = Vc(t.target) ? [t.target] : t.target.targetElements;
          for (const s of i) this.hoverDisposables.add(X0(s, "keydown", o => {
            o.equals(Xe.Escape) && this.hoverService.hideHover();
          }));
          const r = Vc(t.content) ? void 0 : typeof t.content == "string" ? t.content.toString() : t.content.value;
          return this.hoverService.showInstantHover({
            ...t,
            ...n,
            persistence: {
              hideOnKeyDown: !0,
              ...n.persistence
            },
            id: r,
            appearance: {
              ...t.appearance,
              compact: !0,
              skipFadeInAnimation: this.isInstantlyHovering(),
              ...n.appearance
            }
          }, e);
        }
        isInstantlyHovering() {
          return !!this.hoverOptions?.instantHover && Date.now() - this.lastHoverHideTime < this.timeLimit;
        }
        setInstantHoverTimeLimit(t) {
          if (!this.hoverOptions?.instantHover) throw new Error("Instant hover is not enabled");
          this.timeLimit = t;
        }
        onDidHideHover() {
          this.hoverDisposables.clear(), this.hoverOptions?.instantHover && (this.lastHoverHideTime = Date.now());
        }
      }, Knt = Ae([F(3, fi), F(4, iv)], Knt), q2r = {
        showHover: function () {
          throw new Error("Native hover function not implemented.");
        },
        delay: 0,
        showNativeHover: !0
      };
    }
  }),
  I8t,
  Gci = L({
    "textModelText.js"() {
      "use strict";

      E(), IZ(), tRe(), I8t = class extends c2r {
        constructor(t) {
          super(), this._textModel = t;
        }
        getValueOfRange(t) {
          return this._textModel.getValueInRange(t);
        }
        getLineLength(t) {
          return this._textModel.getLineLength(t);
        }
        get length() {
          const t = this._textModel.getLineCount(),
            e = this._textModel.getLineLength(t);
          return new N6(t - 1, e);
        }
      };
    }
  }),
  Lea,
  wdh = L({
    "utils.js"() {
      "use strict";

      E(), gu(), Lea = class extends EY {
        constructor(t) {
          super(), this._getContext = t;
        }
        runAction(t, e) {
          const n = this._getContext();
          return super.runAction(t, n);
        }
      };
    }
  }),
  Cdh,
  Tdh,
  bv1 = L({
    "editorGutter.js"() {
      "use strict";

      E(), qn(), Ve(), Qc(), yD(), $3(), Cdh = class extends at {
        constructor(t, e, n) {
          super(), this._editor = t, this._domNode = e, this.itemProvider = n, this.scrollTop = qv(this, this._editor.onDidScrollChange, s => this._editor.getScrollTop()), this.isScrollTopZero = this.scrollTop.map(s => s === 0), this.modelAttached = qv(this, this._editor.onDidChangeModel, s => this._editor.hasModel()), this.editorOnDidChangeViewZones = SW("onDidChangeViewZones", this._editor.onDidChangeViewZones), this.editorOnDidContentSizeChange = SW("onDidContentSizeChange", this._editor.onDidContentSizeChange), this.domNodeSizeChanged = i0e("domNodeSizeChanged"), this.views = this._register(new ua()), this._domNode.className = "gutter monaco-editor";
          const i = this._domNode.appendChild(wv("div.scroll-decoration", {
              role: "presentation",
              ariaHidden: "true",
              style: {
                width: "100%"
              }
            }).root),
            r = new ResizeObserver(() => {
              vf(s => {
                this.domNodeSizeChanged.trigger(s);
              });
            });
          r.observe(this._domNode), this._register(On(() => r.disconnect())), this._register(eh(s => {
            i.className = this.isScrollTopZero.read(s) ? "" : "scroll-decoration";
          })), this._register(eh(s => this.render(s)));
        }
        dispose() {
          super.dispose(), yE(this._domNode);
        }
        render(t) {
          if (!this.modelAttached.read(t)) return;
          this.domNodeSizeChanged.read(t), this.editorOnDidChangeViewZones.read(t), this.editorOnDidContentSizeChange.read(t);
          const e = this.scrollTop.read(t),
            n = this._editor.getVisibleRanges(),
            i = new Set(this.views.keys()),
            r = km.ofStartAndLength(0, this._domNode.clientHeight);
          if (!r.isEmpty) for (const s of n) {
            const o = new md(s.startLineNumber, s.endLineNumber + 1),
              a = this.itemProvider.getIntersectingGutterItems(o, t);
            vf(l => {
              for (const c of a) {
                if (!c.range.intersect(o)) continue;
                i.delete(c.id);
                let u = this.views.get(c.id);
                if (u) u.item.set(c, l);else {
                  const f = document.createElement("div");
                  this._domNode.appendChild(f);
                  const g = Sc("item", c),
                    _ = this.itemProvider.createView(g, f);
                  u = new Tdh(g, _, f), this.views.set(c.id, u);
                }
                const d = c.range.startLineNumber <= this._editor.getModel().getLineCount() ? this._editor.getTopForLineNumber(c.range.startLineNumber, !0) - e : this._editor.getBottomForLineNumber(c.range.startLineNumber - 1, !1) - e,
                  p = (c.range.endLineNumberExclusive === 1 ? Math.max(d, this._editor.getTopForLineNumber(c.range.startLineNumber, !1) - e) : Math.max(d, this._editor.getBottomForLineNumber(c.range.endLineNumberExclusive - 1, !0) - e)) - d;
                u.domNode.style.top = `${d}px`, u.domNode.style.height = `${p}px`, u.gutterItemView.layout(km.ofStartAndLength(d, p), r);
              }
            });
          }
          for (const s of i) this.views.deleteAndDispose(s);
        }
      }, Tdh = class {
        constructor(t, e, n) {
          this.item = t, this.gutterItemView = e, this.domNode = n;
        }
        dispose() {
          this.gutterItemView.dispose(), this.domNode.remove();
        }
      };
    }
  }),
  z2r,
  qci,
  V2r,
  Oea,
  K2r