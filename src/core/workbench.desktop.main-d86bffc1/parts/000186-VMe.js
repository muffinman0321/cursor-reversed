VMe,
  V3,
  lnl,
  qMe,
  b1i,
  y1i,
  mm = W({
    "menuEntryActionViewItem.js"() {
      "use strict";

      I(), eF(), Jt(), jg(), OE(), d0e(), zo(), tvt(), Hr(), we(), qn(), Ar(), Ir(), ut(), Hp(), _6e(), nvt(), dn(), ka(), nt(), ao(), tr(), Vn(), rf(), oc(), yC(), us(), ni(), xo(), cKg(), VMe = "data-command-id", V3 = class extends TM {
        constructor(e, t, n, i, r, s, o, a, c) {
          super(void 0, e, {
            icon: !!(e.class || e.item.icon),
            label: !e.class && !e.item.icon,
            draggable: t?.draggable,
            keybinding: t?.keybinding,
            hoverDelegate: t?.hoverDelegate,
            keybindingNotRenderedWithLabel: t?.keybindingNotRenderedWithLabel
          }), this._options = t, this._keybindingService = n, this._notificationService = i, this._contextKeyService = r, this._themeService = s, this._contextMenuService = o, this._accessibilityService = a, this._actionBadgeService = c, this._wantsAltCommand = !1, this._itemClassDispose = this._register(new on()), this._renderListeners = this._register(new We()), this._solidDisposable = this._register(new on()), this._badgeDisposable = this._register(new on()), this._altKey = UCe.getInstance(), this._register(this._actionBadgeService.onDidChangeBadge(l => {
            l.actionId === this._commandAction.id && this.updateBadge(l.badge);
          }));
        }
        get _menuItemAction() {
          return this._action;
        }
        get _commandAction() {
          return this._wantsAltCommand && this._menuItemAction.alt || this._menuItemAction;
        }
        async onClick(e) {
          e.preventDefault(), e.stopPropagation();
          try {
            await this.actionRunner.run(this._commandAction, this._context);
          } catch (t) {
            this._notificationService.error(t);
          }
        }
        render(e) {
          if (this._renderListeners.clear(), this._action.id === r3t) {
            const i = document.createElement("span");
            i.classList.add("keybinding");
            const r = this._keybindingService.lookupKeybinding(this._commandAction.id, this._contextKeyService),
              s = r && r.getLabel();
            i.textContent = s || "", i.style.fontSize = "10px", i.style.opacity = "0.5", i.style.display = "none", this.specialKbDiv = i;
            const o = this._contextKeyService;
            this._solidDisposable.value = o.onDidChangeContext(a => {
              a.affectsSome(new Set(["focusedView"])) && (o.getContextKeyValue("focusedView") === gA ? (this.startupTimeout && clearTimeout(this.startupTimeout), Date.now() - Qns < 3e3 ? this.startupTimeout = setTimeout(() => {
                i.style.display = "inline";
              }, 3e3 - (Date.now() - Qns)) : i.style.display = "inline") : i.style.display = "none");
            });
          }
          super.render(e), e.classList.add("menu-entry");
          try {
            const i = this._menuItemAction.item.id;
            i && (e.setAttribute(VMe, i), this.element?.setAttribute(VMe, i));
          } catch {}
          this.options.icon && this._updateItemClass(this._menuItemAction.item), this._badge = Ze(e, ze(".badge")), this._badgeContent = Ze(this._badge, ze(".badge-content")), xp(this._badge);
          const t = this._commandAction.item.badge,
            n = this._actionBadgeService.getBadge(this._commandAction.id);
          if ((t || n) && this.updateBadge(n || t), this._menuItemAction.alt) {
            let i = !1;
            const r = () => {
              const s = !!this._menuItemAction.alt?.enabled && (!this._accessibilityService.isMotionReduced() || i) && (this._altKey.keyStatus.altKey || this._altKey.keyStatus.shiftKey && i);
              s !== this._wantsAltCommand && (this._wantsAltCommand = s, this.updateLabel(), this.updateTooltip(), this.updateClass());
            };
            this._renderListeners.add(this._altKey.event(r)), this._renderListeners.add(Yt(e, "mouseleave", s => {
              i = !1, r();
            })), this._renderListeners.add(Yt(e, "mouseenter", s => {
              i = !0, r();
            })), r();
          }
        }
        updateLabel() {
          this.options.label && this.label && (this.label.textContent = this._commandAction.label);
        }
        getTooltip() {
          const e = this._keybindingService.lookupKeybinding(this._commandAction.id, this._contextKeyService),
            t = e && e.getLabel(),
            n = this._commandAction.tooltip || this._commandAction.label;
          let i = t ? k(1774, null, n, t) : n;
          if (!this._wantsAltCommand && this._menuItemAction.alt?.enabled) {
            const r = this._menuItemAction.alt.tooltip || this._menuItemAction.alt.label,
              s = this._keybindingService.lookupKeybinding(this._menuItemAction.alt.id, this._contextKeyService),
              o = s && s.getLabel(),
              a = o ? k(1775, null, r, o) : r;
            i = k(1776, null, i, evt.modifierLabels[dp].altKey, a);
          }
          return i;
        }
        updateClass() {
          this.options.icon && (this._commandAction !== this._menuItemAction ? this._menuItemAction.alt && this._updateItemClass(this._menuItemAction.alt.item) : this._updateItemClass(this._menuItemAction.item));
        }
        _updateItemClass(e) {
          this._itemClassDispose.value = void 0;
          const {
            element: t,
            label: n
          } = this;
          if (!t || !n) return;
          const i = this._commandAction.checked && shs(e.toggled) && e.toggled.icon ? e.toggled.icon : e.icon;
          if (i) if (Ft.isThemeIcon(i)) {
            const r = Ft.asClassNameArray(i);
            n.classList.add(...r), this._itemClassDispose.value = en(() => {
              n.classList.remove(...r);
            });
          } else n.style.backgroundImage = mee(this._themeService.getColorTheme().type) ? PE(i.dark) : PE(i.light), n.classList.add("icon"), this._itemClassDispose.value = T_(en(() => {
            n.style.backgroundImage = "", n.classList.remove("icon");
          }), this._themeService.onDidColorThemeChange(() => {
            this.updateClass();
          }));
        }
        updateBadge(e) {
          if ((!this._badge || !this._badgeContent) && this.element && e) this._badge = Ze(this.element, ze(".badge")), this._badgeContent = Ze(this._badge, ze(".badge-content")), xp(this._badge);else if (!this._badge || !this._badgeContent) return;
          const t = new We();
          if (this._badgeDisposable.value?.dispose(), this._badgeDisposable.value = t, Hd(this._badgeContent), xp(this._badge), !e) return;
          const n = ["badge-content"];
          if (typeof e.value == "number") {
            let s = e.value.toString();
            if (e.value > 999) {
              const o = e.value / 1e3,
                a = Math.floor(o);
              o > a ? s = `${a}K+` : s = `${o}K`;
            }
            this._badgeContent.textContent = s, Jg(this._badge);
          } else typeof e.value == "string" && (this._badgeContent.textContent = e.value, this._badgeContent.textContent ? this._badge.classList.remove("empty") : this._badge.classList.add("empty"), Jg(this._badge));
          n.length && (this._badgeContent.classList.add(...n), t.add(en(() => this._badgeContent?.classList.remove(...n))));
          const i = e.foregroundColor || "var(--vscode-badge-foreground)",
            r = e.backgroundColor || "var(--vscode-badge-background)";
          this._badgeContent && (this._badgeContent.style.color = i ? i.toString() : "", this._badgeContent.style.backgroundColor = r ? r.toString() : "");
        }
      }, V3 = re([C(2, Yr), C(3, pi), C(4, Tn), C(5, Gr), C(6, Jo), C(7, Cm), C(8, Sve)], V3), lnl = class AYm extends V3 {
        render(t) {
          this.options.label = !0, this.options.icon = !1, super.render(t), t.classList.add("text-only"), t.classList.toggle("use-comma", this._options?.useComma ?? !1);
        }
        updateLabel() {
          const t = this._keybindingService.lookupKeybinding(this._action.id, this._contextKeyService);
          if (!t) return super.updateLabel();
          if (this.label) {
            const n = AYm._symbolPrintEnter(t);
            this._options?.conversational ? this.label.textContent = k(1777, null, this._action.label, n) : this.label.textContent = k(1778, null, this._action.label, n);
          }
        }
        static _symbolPrintEnter(t) {
          return t.getLabel()?.replace(/\benter\b/gi, "\u23CE").replace(/\bEscape\b/gi, "Esc");
        }
      }, qMe = class extends BV {
        constructor(e, t, n, i, r) {
          const s = {
            ...t,
            menuAsChild: t?.menuAsChild ?? !1,
            classNames: t?.classNames ?? (Ft.isThemeIcon(e.item.icon) ? Ft.asClassName(e.item.icon) : void 0),
            keybindingProvider: t?.keybindingProvider ?? (o => n.lookupKeybinding(o.id))
          };
          super(e, {
            getActions: () => e.actions
          }, i, s), this._keybindingService = n, this._contextMenuService = i, this._themeService = r, this._themeListener = this._register(new on());
        }
        render(e) {
          this._themeListener.clear(), super.render(e), Pm(this.element), e.classList.add("menu-entry");
          const t = this._action,
            {
              icon: n
            } = t.item;
          if (n && !Ft.isThemeIcon(n)) {
            this.element.classList.add("icon");
            const i = () => {
              this.element && (this.element.style.backgroundImage = mee(this._themeService.getColorTheme().type) ? PE(n.dark) : PE(n.light));
            };
            i(), this._themeListener.value = this._themeService.onDidColorThemeChange(() => {
              i();
            });
          }
        }
      }, qMe = re([C(2, Yr), C(3, Jo), C(4, Gr)], qMe), b1i = class extends YP {
        constructor(e, t, n, i, r, s, o, a) {
          super(null, e), this._keybindingService = n, this._notificationService = i, this._contextMenuService = r, this._menuService = s, this._instaService = o, this._storageService = a, this._defaultActionDisposables = this._register(new We()), this._renderListeners = this._register(new We()), this._container = null, this._options = t, this._storageKey = `${e.item.submenu.id}_lastActionId`;
          let c;
          const l = t?.persistLastActionId ? a.get(this._storageKey, 1) : void 0;
          l && (c = e.actions.find(h => l === h.id)), c || (c = e.actions[0]), this._defaultAction = this._defaultActionDisposables.add(this._instaService.createInstance(V3, c, {
            keybinding: this._getDefaultActionKeybindingLabel(c)
          }));
          const u = {
            keybindingProvider: h => this._keybindingService.lookupKeybinding(h.id),
            ...t,
            menuAsChild: t?.menuAsChild ?? !0,
            classNames: t?.classNames ?? ["codicon", "codicon-chevron-down"],
            actionRunner: t?.actionRunner ?? this._register(new fA())
          };
          this._dropdown = this._register(new BV(e, e.actions, this._contextMenuService, u)), this._register(this._dropdown.actionRunner.onDidRun(h => {
            h.action instanceof iv && this.update(h.action);
          }));
        }
        get onDidChangeDropdownVisibility() {
          return this._dropdown.onDidChangeVisibility;
        }
        update(e) {
          this._options?.persistLastActionId && this._storageService.store(this._storageKey, e.id, 1, 1), this._defaultActionDisposables.clear(), this._defaultAction = this._defaultActionDisposables.add(this._instaService.createInstance(V3, e, {
            keybinding: this._getDefaultActionKeybindingLabel(e)
          })), this._defaultAction.actionRunner = this._defaultActionDisposables.add(new class extends fA {
            async runAction(t, n) {
              await t.run(void 0);
            }
          }()), this._container && this._defaultAction.render(BCe(this._container, ze(".action-container")));
        }
        _getDefaultActionKeybindingLabel(e) {
          let t;
          if (this._options?.renderKeybindingWithDefaultActionLabel) {
            const n = this._keybindingService.lookupKeybinding(e.id);
            n && (t = `(${n.getLabel()})`);
          }
          return t;
        }
        setActionContext(e) {
          super.setActionContext(e), this._defaultAction.setActionContext(e), this._dropdown.setActionContext(e);
        }
        render(e) {
          this._renderListeners.clear(), this._container = e, super.render(this._container), this._container.classList.add("monaco-dropdown-with-default");
          const t = ze(".action-container");
          this._defaultAction.render(Ze(this._container, t)), this._renderListeners.add(Yt(t, On.KEY_DOWN, i => {
            const r = new Cu(i);
            r.equals(ve.RightArrow) && (this._defaultAction.element.tabIndex = -1, this._dropdown.focus(), r.stopPropagation());
          }));
          const n = ze(".dropdown-action-container");
          this._dropdown.render(Ze(this._container, n)), this._renderListeners.add(Yt(n, On.KEY_DOWN, i => {
            const r = new Cu(i);
            r.equals(ve.LeftArrow) && (this._defaultAction.element.tabIndex = 0, this._dropdown.setFocusable(!1), this._defaultAction.element?.focus(), r.stopPropagation());
          }));
        }
        focus(e) {
          e ? this._dropdown.focus() : (this._defaultAction.element.tabIndex = 0, this._defaultAction.element.focus());
        }
        blur() {
          this._defaultAction.element.tabIndex = -1, this._dropdown.blur(), this._container.blur();
        }
        setFocusable(e) {
          e ? this._defaultAction.element.tabIndex = 0 : (this._defaultAction.element.tabIndex = -1, this._dropdown.setFocusable(!1));
        }
      }, b1i = re([C(2, Yr), C(3, pi), C(4, Jo), C(5, hu), C(6, wt), C(7, _n)], b1i), y1i = class extends MSn {
        constructor(e, t) {
          super(null, e, e.actions.map(n => ({
            text: n.id === Jc.ID ? "\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500" : n.label,
            isDisabled: !n.enabled
          })), 0, t, m0e, {
            ariaLabel: e.tooltip,
            optionsAsChildren: !0
          }), this.select(Math.max(0, e.actions.findIndex(n => n.checked)));
        }
        render(e) {
          super.render(e), e.style.borderColor = Ps(EYe);
        }
        runAction(e, t) {
          const n = this.action.actions[t];
          n && this.actionRunner.run(n);
        }
      }, y1i = re([C(1, Mv)], y1i);
    }
  }),
  MI,
  UV,
  ID = W({
    "toolbar.js"() {
      "use strict";

      I(), Jt(), ow(), jMe(), zo(), br(), Dfe(), ii(), Ct(), Ag(), we(), ut(), wi(), dn(), ka(), nt(), ao(), ap(), ni(), nhs(), sKg(), mm(), MI = class extends yve {
        constructor(e, t, n, i, r, s, o, a) {
          super(e, r, {
            getKeyBinding: c => s.lookupKeybinding(c.id) ?? void 0,
            ...t,
            allowContextMenu: !0,
            skipTelemetry: typeof t?.telemetrySource == "string"
          }), this._options = t, this._menuService = n, this._contextKeyService = i, this._contextMenuService = r, this._keybindingService = s, this._commandService = o, this._sessionDisposables = this._store.add(new We());
        }
        setActions(e, t = [], n) {
          this._sessionDisposables.clear();
          const i = e.slice(),
            r = t.slice(),
            s = [];
          let o = 0;
          const a = [];
          let c = !1;
          if (this._options?.hiddenItemStrategy !== -1) for (let u = 0; u < i.length; u++) {
            const h = i[u];
            !(h instanceof iv) && !(h instanceof d2) || h.hideActions && (s.push(h.hideActions.toggle), h.hideActions.toggle.checked && o++, h.hideActions.isHidden && (c = !0, i[u] = void 0, this._options?.hiddenItemStrategy !== 0 && (a[u] = h)));
          }
          if (this._options?.overflowBehavior !== void 0) {
            const u = c4g(new Set(this._options.overflowBehavior.exempted), ba.map(i, g => g?.id)),
              h = this._options.overflowBehavior.maxItems - u.size;
            let p = 0;
            for (let g = 0; g < i.length; g++) {
              const f = i[g];
              f && (p++, !u.has(f.id) && p >= h && (i[g] = void 0, a[g] = f));
            }
          }
          Lvn(i), Lvn(a);
          const l = Jc.join(a, r);
          if ((s.length > 0 || i.length > 0) && this._options?.resetMenu === Le.EditorTitle) {
            const u = s.slice(),
              h = c;
            let p = n ? n.slice() : void 0;
            this._options?.resetMenu && !p && (p = [this._options.resetMenu]);
            const g = uh({
              id: "configureIconVisibility",
              label: k(1779, null),
              run: () => {
                const f = this.getElement(),
                  b = f.querySelector('[data-command-id="toolbar.toggle.more"]') || f.querySelector(".monaco-action-bar .action-item:last-child") || f,
                  y = [];
                u.length > 0 && y.push(...u), y.length > 0 && y.push(new Jc()), y.push(uh({
                  id: "resetThisMenu",
                  label: k(1780, null),
                  run: () => this._menuService.resetHiddenStates(p)
                })), y.length > 0 && this._contextMenuService.showContextMenu({
                  getAnchor: () => b,
                  getActions: () => y,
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
            l.length > 0 && l.push(new Jc()), l.push(g);
          }
          super.setActions(i, l), (s.length > 0 || i.length > 0) && this._sessionDisposables.add(Yt(this.getElement(), "contextmenu", u => {
            const h = new sb(Ii(this.getElement()), u),
              p = this.getItemAction(h.target);
            if (!p) return;
            h.preventDefault(), h.stopPropagation();
            const g = [];
            if (p instanceof iv && p.menuKeybinding) g.push(p.menuKeybinding);else if (!(p instanceof d2 || p instanceof f1i)) {
              const v = !!this._keybindingService.lookupKeybinding(p.id);
              g.push(ehs(this._commandService, this._keybindingService, p.id, void 0, v));
            }
            if (s.length > 0) {
              let v = !1;
              if (o === 1 && this._options?.hiddenItemStrategy === 0) {
                v = !0;
                for (let b = 0; b < s.length; b++) if (s[b].checked) {
                  s[b] = uh({
                    id: p.id,
                    label: p.label,
                    checked: !0,
                    enabled: !1,
                    run() {}
                  });
                  break;
                }
              }
              if (!v && (p instanceof iv || p instanceof d2)) {
                if (!p.hideActions) return;
                g.push(p.hideActions.hide);
              } else g.push(uh({
                id: "label",
                label: k(1781, null),
                enabled: !1,
                run() {}
              }));
            }
            const f = Jc.join(g, s);
            this._options?.resetMenu && !n && (n = [this._options.resetMenu]), c && n && (f.push(new Jc()), f.push(uh({
              id: "resetThisMenu",
              label: k(1782, null),
              run: () => this._menuService.resetHiddenStates(n)
            }))), f.length !== 0 && this._contextMenuService.showContextMenu({
              getAnchor: () => h,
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
      }, MI = re([C(2, hu), C(3, Tn), C(4, Jo), C(5, Yr), C(6, Wn), C(7, jh)], MI), UV = class extends MI {
        constructor(e, t, n, i, r, s, o, a, c, l, u) {
          super(e, {
            resetMenu: t,
            ...n,
            actionViewItemProvider: (g, f) => {
              let v = l.lookUp(t, g instanceof d2 ? g.item.submenu.id : g.id);
              v || (v = n?.actionViewItemProvider);
              const b = v?.(g, f);
              return b || ED(u, g, f);
            }
          }, i, r, s, o, a, c), this._onDidChangeMenuItems = this._store.add(new be()), this.onDidChangeMenuItems = this._onDidChangeMenuItems.event;
          const h = this._store.add(i.createMenu(t, r, {
              emitEventsForSubmenuChanges: !0,
              eventDebounceDelay: n?.eventDebounceDelay
            })),
            p = () => {
              const {
                primary: g,
                secondary: f
              } = dN(h.getActions(n?.menuOptions), n?.toolbarOptions?.primaryGroup, n?.toolbarOptions?.shouldInlineSubmenu, n?.toolbarOptions?.useSeparatorsInPrimaryActions);
              e.classList.toggle("has-no-actions", g.length === 0 && f.length === 0), super.setActions(g, f);
            };
          this._store.add(h.onDidChange(() => {
            p(), this._onDidChangeMenuItems.fire(this);
          })), this._store.add(l.onDidChange(g => {
            g === t && p();
          })), p();
        }
        setActions() {
          throw new ld("This toolbar is populated from a menu.");
        }
      }, UV = re([C(3, hu), C(4, Tn), C(5, Jo), C(6, Yr), C(7, Wn), C(8, jh), C(9, ihs), C(10, wt)], UV);
    }
  }),
  _a,
  Lue,
  Y5t,
  yu = W({
    "hover.js"() {
      "use strict";

      I(), nt(), we(), Sn(), Jt(), Hr(), _a = vn("hoverService"), Lue = class extends Ee {
        constructor(e, t, n = {}, i, r) {
          super(), this.placement = e, this.hoverOptions = t, this.overrideOptions = n, this.configurationService = i, this.hoverService = r, this.lastHoverHideTime = 0, this.timeLimit = 200, this.hoverDisposables = this._register(new We()), this._delay = this.configurationService.getValue("workbench.hover.delay"), this._register(this.configurationService.onDidChangeConfiguration(s => {
            s.affectsConfiguration("workbench.hover.delay") && (this._delay = this.configurationService.getValue("workbench.hover.delay"));
          }));
        }
        get delay() {
          return this.isInstantlyHovering() ? 0 : this.hoverOptions?.dynamicDelay ? e => this.hoverOptions?.dynamicDelay?.(e) ?? this._delay : this._delay;
        }
        showHover(e, t) {
          const n = typeof this.overrideOptions == "function" ? this.overrideOptions(e, t) : this.overrideOptions;
          this.hoverDisposables.clear();
          const i = cu(e.target) ? [e.target] : e.target.targetElements;
          for (const s of i) this.hoverDisposables.add(Xp(s, "keydown", o => {
            o.equals(ve.Escape) && this.hoverService.hideHover();
          }));
          const r = cu(e.content) ? void 0 : typeof e.content == "string" ? e.content.toString() : e.content.value;
          return this.hoverService.showInstantHover({
            ...e,
            ...n,
            persistence: {
              hideOnKeyDown: !0,
              ...n.persistence
            },
            id: r,
            appearance: {
              ...e.appearance,
              compact: !0,
              skipFadeInAnimation: this.isInstantlyHovering(),
              ...n.appearance
            }
          }, t);
        }
        isInstantlyHovering() {
          return !!this.hoverOptions?.instantHover && Date.now() - this.lastHoverHideTime < this.timeLimit;
        }
        setInstantHoverTimeLimit(e) {
          if (!this.hoverOptions?.instantHover) throw new Error("Instant hover is not enabled");
          this.timeLimit = e;
        }
        onDidHideHover() {
          this.hoverDisposables.clear(), this.hoverOptions?.instantHover && (this.lastHoverHideTime = Date.now());
        }
      }, Lue = re([C(3, qt), C(4, _a)], Lue), Y5t = {
        showHover: function () {
          throw new Error("Native hover function not implemented.");
        },
        delay: 0,
        showNativeHover: !0
      };
    }
  }),
  svt,
  tkn = W({
    "textModelText.js"() {
      "use strict";

      I(), tG(), lve(), svt = class extends z0i {
        constructor(e) {
          super(), this._textModel = e;
        }
        getValueOfRange(e) {
          return this._textModel.getValueInRange(e);
        }
        getLineLength(e) {
          return this._textModel.getLineLength(e);
        }
        get length() {
          const e = this._textModel.getLineCount(),
            t = this._textModel.getLineLength(e);
          return new jP(e - 1, t);
        }
      };
    }
  }),
  lhs,
  unl = W({
    "utils.js"() {
      "use strict";

      I(), zo(), lhs = class extends fA {
        constructor(e) {
          super(), this._getContext = e;
        }
        runAction(e, t) {
          const n = this._getContext();
          return super.runAction(e, n);
        }
      };
    }
  }),
  dnl,
  hnl,
  lKg = W({
    "editorGutter.js"() {
      "use strict";

      I(), Jt(), we(), Ya(), bA(), uR(), dnl = class extends Ee {
        constructor(e, t, n) {
          super(), this._editor = e, this._domNode = t, this.itemProvider = n, this.scrollTop = Yp(this, this._editor.onDidScrollChange, s => this._editor.getScrollTop()), this.isScrollTopZero = this.scrollTop.map(s => s === 0), this.modelAttached = Yp(this, this._editor.onDidChangeModel, s => this._editor.hasModel()), this.editorOnDidChangeViewZones = S6("onDidChangeViewZones", this._editor.onDidChangeViewZones), this.editorOnDidContentSizeChange = S6("onDidContentSizeChange", this._editor.onDidContentSizeChange), this.domNodeSizeChanged = bY("domNodeSizeChanged"), this.views = this._register(new fo()), this._domNode.className = "gutter monaco-editor";
          const i = this._domNode.appendChild(_u("div.scroll-decoration", {
              role: "presentation",
              ariaHidden: "true",
              style: {
                width: "100%"
              }
            }).root),
            r = new ResizeObserver(() => {
              Gh(s => {
                this.domNodeSizeChanged.trigger(s);
              });
            });
          r.observe(this._domNode), this._register(en(() => r.disconnect())), this._register(Kc(s => {
            i.className = this.isScrollTopZero.read(s) ? "" : "scroll-decoration";
          })), this._register(Kc(s => this.render(s)));
        }
        dispose() {
          super.dispose(), Cp(this._domNode);
        }
        render(e) {
          if (!this.modelAttached.read(e)) return;
          this.domNodeSizeChanged.read(e), this.editorOnDidChangeViewZones.read(e), this.editorOnDidContentSizeChange.read(e);
          const t = this.scrollTop.read(e),
            n = this._editor.getVisibleRanges(),
            i = new Set(this.views.keys()),
            r = Oh.ofStartAndLength(0, this._domNode.clientHeight);
          if (!r.isEmpty) for (const s of n) {
            const o = new Zl(s.startLineNumber, s.endLineNumber + 1),
              a = this.itemProvider.getIntersectingGutterItems(o, e);
            Gh(c => {
              for (const l of a) {
                if (!l.range.intersect(o)) continue;
                i.delete(l.id);
                let u = this.views.get(l.id);
                if (u) u.item.set(l, c);else {
                  const f = document.createElement("div");
                  this._domNode.appendChild(f);
                  const v = Qo("item", l),
                    b = this.itemProvider.createView(v, f);
                  u = new hnl(v, b, f), this.views.set(l.id, u);
                }
                const h = l.range.startLineNumber <= this._editor.getModel().getLineCount() ? this._editor.getTopForLineNumber(l.range.startLineNumber, !0) - t : this._editor.getBottomForLineNumber(l.range.startLineNumber - 1, !1) - t,
                  g = (l.range.endLineNumberExclusive === 1 ? Math.max(h, this._editor.getTopForLineNumber(l.range.startLineNumber, !1) - t) : Math.max(h, this._editor.getBottomForLineNumber(l.range.endLineNumberExclusive - 1, !0) - t)) - h;
                u.domNode.style.top = `${h}px`, u.domNode.style.height = `${g}px`, u.gutterItemView.layout(Oh.ofStartAndLength(h, g), r);
              }
            });
          }
          for (const s of i) this.views.deleteAndDispose(s);
        }
      }, hnl = class {
        constructor(e, t, n) {
          this.item = e, this.gutterItemView = t, this.domNode = n;
        }
        dispose() {
          this.gutterItemView.dispose(), this.domNode.remove();
        }
      };
    }
  }),
  S1i,
  nkn,
  k1i,
  uhs,
  w1i