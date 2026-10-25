var Ltn = class extends QAt {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
    super("workbench.parts.panel", {
      hasTitle: !0
    }, Ltn.activePanelSettingsKey, VZh.bindTo(l), wrt.bindTo(l), "panel", "panel", void 0, crp, e, t, n, i, r, s, o, a, c, l, u, p, f, v, g), this.commandService = h, this.minimumWidth = 300, this.maximumWidth = Number.POSITIVE_INFINITY, this.minimumHeight = 77, this.maximumHeight = Number.POSITIVE_INFINITY, this._register(this.configurationService.onDidChangeConfiguration(b => {
      b.affectsConfiguration("workbench.panel.showLabels") && this.updateCompositeBar(!0);
    }));
  }
  get snap() {
    return super.snap;
  }
  get preferredHeight() {
    return this.layoutService.mainContainerDimension.height * .4;
  }
  get preferredWidth() {
    const e = this.getActivePaneComposite();
    if (!e) return;
    const t = e.getOptimalWidth();
    if (typeof t == "number") return Math.max(t, 300);
  }
  createTitleArea(e) {
    const t = super.createTitleArea(e);
    return this.isNoTitlebarLayoutActive() && (this.layoutActionsContainer = void 0), t;
  }
  getLayoutActionsContainer() {
    if (!this.isNoTitlebarLayoutActive()) return this.layoutActionsContainer;
  }
  isNoTitlebarLayoutActive() {
    return tat(this.contextKeyService);
  }
  updateStyles() {
    super.updateStyles();
    const e = al(this.getContainer());
    e.style.backgroundColor = this.getColor(w2e) || "";
    const t = this.getColor(Az) || this.getColor(hc) || "";
    e.style.borderLeftColor = t, e.style.borderRightColor = t, e.style.borderBottomColor = t;
    const n = this.getTitleArea();
    n && (n.style.borderTopColor = this.getColor(Az) || this.getColor(hc) || "");
  }
  getCompositeBarOptions() {
    return {
      partContainerClass: "panel",
      pinnedViewContainersKey: "workbench.panel.pinnedPanels",
      placeholderViewContainersKey: "workbench.panel.placeholderPanels",
      viewContainersWorkspaceStateKey: "workbench.panel.viewContainersWorkspaceState",
      icon: this.configurationService.getValue("workbench.panel.showLabels") === !1,
      orientation: p1.HORIZONTAL,
      recomputeSizes: !0,
      activityHoverOptions: {
        position: () => this.layoutService.getPanelPosition() === 2 && !this.layoutService.isPanelMaximized() ? Al.ABOVE : Al.BELOW
      },
      fillExtraContextMenuActions: e => this.fillExtraContextMenuActions(e),
      compositeSize: 0,
      iconSize: 16,
      compact: !0,
      overflowActionSize: 44,
      colors: e => ({
        activeBackgroundColor: e.getColor(w2e),
        inactiveBackgroundColor: e.getColor(w2e),
        activeBorderBottomColor: e.getColor(j6o),
        activeForegroundColor: e.getColor(Vrt),
        inactiveForegroundColor: e.getColor(G6o),
        badgeBackground: e.getColor(lrp),
        badgeForeground: e.getColor(urp),
        dragAndDropBorder: e.getColor(V6o)
      })
    };
  }
  fillExtraContextMenuActions(e) {
    if (this.getCompositeBarPosition() === HH.TITLE) {
      const a = this.getViewsSubmenuAction();
      a && (e.push(new Jc()), e.push(a));
    }
    const t = this.menuService.getMenuActions(Le.PanelPositionMenu, this.contextKeyService, {
        shouldForwardArgs: !0
      }),
      n = this.menuService.getMenuActions(Le.PanelAlignmentMenu, this.contextKeyService, {
        shouldForwardArgs: !0
      }),
      i = Pue(t).secondary,
      r = Pue(n).secondary,
      s = this.configurationService.getValue("workbench.panel.showLabels"),
      o = uh({
        id: "workbench.action.panel.toggleShowLabels",
        label: k(s ? 3920 : 3921, null),
        run: () => this.configurationService.updateValue("workbench.panel.showLabels", !s)
      });
    e.push(new Jc(), new oN("workbench.action.panel.position", k(3922, null), i), new oN("workbench.action.panel.align", k(3923, null), r), o, uh({
      id: qJt.ID,
      label: k(3924, null),
      run: () => this.commandService.executeCommand(qJt.ID)
    }));
  }
  layout(e, t, n, i) {
    let r;
    switch (this.layoutService.getPanelPosition()) {
      case 1:
        r = new Pc(e - 1, t);
        break;
      case 3:
        r = new Pc(e, t - 1);
        break;
      default:
        r = new Pc(e, t);
        break;
    }
    super.layout(r.width, r.height, n, i);
  }
  shouldShowCompositeBar() {
    return !0;
  }
  getCompositeBarPosition() {
    return HH.TITLE;
  }
  toJSON() {
    return {
      type: "workbench.parts.panel"
    };
  }
};
Ltn.activePanelSettingsKey = "workbench.panelpart.activepanelid", Ltn = re([C(0, pi), C(1, _n), C(2, Jo), C(3, Vc), C(4, Yr), C(5, _a), C(6, wt), C(7, Gr), C(8, ah), C(9, Tn), C(10, Ua), C(11, Wn), C(12, hu), C(13, qt), C(14, Yo), C(15, zr)], Ltn), I(), tg(), Rb(), ro(), zo(), we(), Ir(), ut(), ni(), Sn(), dn(), ka(), jc(), yu(), nt(), ao(), tr(), Vn(), oc(), us(), Id(), My(), bd(), ea(), Ks(), mc(), ep(), I(), ut(), tg(), ep(), nt(), we(), us(), My(), oc(), Jt(), Ir(), I(), ut(), ni(), AF(), dn(), Id(), zo(), Jt(), ao(), qn(), Sn(), Ct(), we(), FR(), gn(), xu(), l4(), Vn(), tr(), QS(), jr(), I(), e_(), Jt(), jg(), ow(), xI(), I(), e_(), xI(), Jt(), cw(), jg(), ow(), tg(), OE(), kx(), zo(), gn(), Si(), YSi(), Ar(), eG(), we(), qn(), Ls();
var Fqn = /\(&([^\s&])\)|(^|[^&])&([^\s&])/,
  Ntn = /(&amp;)?(&amp;)([^\s&])/g,
  Fat = (e => (e[e.Right = 0] = "Right", e[e.Left = 1] = "Left", e))(Fat || {}),
  Otn = (e => (e[e.Above = 0] = "Above", e[e.Below = 1] = "Below", e))(Otn || {}),
  Dpa = class fLr extends pm {
    constructor(t, n, i, r) {
      t.classList.add("monaco-menu-container"), t.setAttribute("role", "presentation");
      const s = document.createElement("div");
      s.classList.add("monaco-menu"), s.setAttribute("role", "presentation"), super(s, {
        orientation: 1,
        actionViewItemProvider: l => this.doGetActionViewItem(l, i, o),
        context: i.context,
        actionRunner: i.actionRunner,
        ariaLabel: i.ariaLabel,
        ariaRole: "menu",
        focusOnlyEnabledItems: !0,
        triggerKeys: {
          keys: [3, ...(Di || ff ? [10] : [])],
          keyDown: !0
        }
      }), this.menuStyles = r, this.menuElement = s, this.actionsList.tabIndex = 0, this.initializeOrUpdateStyleSheet(t, r), this._register(ZT.addTarget(s)), this._register(Yt(s, On.KEY_DOWN, l => {
        new Cu(l).equals(2) && l.preventDefault();
      })), i.enableMnemonics && this._register(Yt(s, On.KEY_DOWN, l => {
        const u = l.key.toLocaleLowerCase();
        if (this.mnemonics.has(u)) {
          Xc.stop(l, !0);
          const h = this.mnemonics.get(u);
          if (h.length === 1 && (h[0] instanceof Lpa && h[0].container && this.focusItemByElement(h[0].container), h[0].onClick(l)), h.length > 1) {
            const p = h.shift();
            p && p.container && (this.focusItemByElement(p.container), h.push(p)), this.mnemonics.set(u, h);
          }
        }
      })), ff && this._register(Yt(s, On.KEY_DOWN, l => {
        const u = new Cu(l);
        u.equals(14) || u.equals(11) ? (this.focusedItem = this.viewItems.length - 1, this.focusNext(), Xc.stop(l, !0)) : (u.equals(13) || u.equals(12)) && (this.focusedItem = 0, this.focusPrevious(), Xc.stop(l, !0));
      })), this._register(Yt(this.domNode, On.MOUSE_OUT, l => {
        const u = l.relatedTarget;
        lw(u, this.domNode) || (this.focusedItem = void 0, this.updateFocus(), l.stopPropagation());
      })), this._register(Yt(this.actionsList, On.MOUSE_OVER, l => {
        let u = l.target;
        if (!(!u || !lw(u, this.actionsList) || u === this.actionsList)) {
          for (; u.parentElement !== this.actionsList && u.parentElement !== null;) u = u.parentElement;
          if (u.classList.contains("action-item")) {
            const h = this.focusedItem;
            this.setFocusedItem(u), h !== this.focusedItem && this.updateFocus();
          }
        }
      })), this._register(ZT.addTarget(this.actionsList)), this._register(Yt(this.actionsList, sv.Tap, l => {
        let u = l.initialTarget;
        if (!(!u || !lw(u, this.actionsList) || u === this.actionsList)) {
          for (; u.parentElement !== this.actionsList && u.parentElement !== null;) u = u.parentElement;
          if (u.classList.contains("action-item")) {
            const h = this.focusedItem;
            this.setFocusedItem(u), h !== this.focusedItem && this.updateFocus();
          }
        }
      }));
      const o = {
        parent: this
      };
      this.mnemonics = new Map(), this.scrollableElement = this._register(new JO(s, {
        alwaysConsumeMouseWheel: !0,
        horizontal: 2,
        vertical: 3,
        verticalScrollbarSize: 7,
        handleMouseWheel: !0,
        useShadows: !0
      }));
      const a = this.scrollableElement.getDomNode();
      a.style.position = "", this.styleScrollElement(a, r), this._register(Yt(s, sv.Change, l => {
        Xc.stop(l, !0);
        const u = this.scrollableElement.getScrollPosition().scrollTop;
        this.scrollableElement.setScrollPosition({
          scrollTop: u - l.translationY
        });
      })), this._register(Yt(a, On.MOUSE_UP, l => {
        l.preventDefault();
      }));
      const c = Ii(t);
      s.style.maxHeight = `${Math.max(10, c.innerHeight - t.getBoundingClientRect().top - 35)}px`, n = n.filter((l, u) => i.submenuIds?.has(l.id) ? (console.warn(`Found submenu cycle: ${l.id}`), !1) : !(l instanceof Jc && (u === n.length - 1 || u === 0 || n[u - 1] instanceof Jc))), this.push(n, {
        icon: !0,
        label: !0,
        isMenu: !0
      }), t.appendChild(this.scrollableElement.getDomNode()), this.scrollableElement.scanDomNode(), this.viewItems.filter(l => !(l instanceof ifm)).forEach((l, u, h) => {
        l.updatePositionInSet(u + 1, h.length);
      });
    }
    initializeOrUpdateStyleSheet(t, n) {
      this.styleSheet || (q_n(t) ? this.styleSheet = pS(t) : (fLr.globalStyleSheet || (fLr.globalStyleSheet = pS()), this.styleSheet = fLr.globalStyleSheet)), this.styleSheet.textContent = I2S(n, q_n(t));
    }
    styleScrollElement(t, n) {
      const i = n.foregroundColor ?? "",
        r = n.backgroundColor ?? "",
        s = n.borderColor ? `1px solid ${n.borderColor}` : "",
        o = "5px",
        a = n.shadowColor ? `0 2px 8px ${n.shadowColor}` : "";
      t.style.outline = s, t.style.borderRadius = o, t.style.color = i, t.style.backgroundColor = r, t.style.boxShadow = a;
    }
    getContainer() {
      return this.scrollableElement.getDomNode();
    }
    get onScroll() {
      return this.scrollableElement.onScroll;
    }
    get scrollOffset() {
      return this.menuElement.scrollTop;
    }
    trigger(t) {
      if (t <= this.viewItems.length && t >= 0) {
        const n = this.viewItems[t];
        if (n instanceof Lpa) super.focus(t), n.open(!0);else if (n instanceof Ppa) super.run(n._action, n._context);else return;
      }
    }
    focusItemByElement(t) {
      const n = this.focusedItem;
      this.setFocusedItem(t), n !== this.focusedItem && this.updateFocus();
    }
    setFocusedItem(t) {
      for (let n = 0; n < this.actionsList.children.length; n++) {
        const i = this.actionsList.children[n];
        if (t === i) {
          this.focusedItem = n;
          break;
        }
      }
    }
    updateFocus(t) {
      super.updateFocus(t, !0, !0), typeof this.focusedItem < "u" && this.scrollableElement.setScrollPosition({
        scrollTop: Math.round(this.menuElement.scrollTop)
      });
    }
    doGetActionViewItem(t, n, i) {
      if (t instanceof Jc) return new ifm(n.context, t, {
        icon: !0
      }, this.menuStyles);
      if (t instanceof oN) {
        const r = new Lpa(t, t.actions, i, {
          ...n,
          submenuIds: new Set([...(n.submenuIds || []), t.id])
        }, this.menuStyles);
        if (n.enableMnemonics) {
          const s = r.getMnemonic();
          if (s && r.isEnabled()) {
            let o = [];
            this.mnemonics.has(s) && (o = this.mnemonics.get(s)), o.push(r), this.mnemonics.set(s, o);
          }
        }
        return r;
      } else {
        const r = {
          enableMnemonics: n.enableMnemonics,
          useEventAsContext: n.useEventAsContext
        };
        if (n.getKeyBinding) {
          const o = n.getKeyBinding(t);
          if (o) {
            const a = o.getLabel();
            a && (r.keybinding = a);
          }
        }
        const s = new Ppa(n.context, t, r, this.menuStyles);
        if (n.enableMnemonics) {
          const o = s.getMnemonic();
          if (o && s.isEnabled()) {
            let a = [];
            this.mnemonics.has(o) && (a = this.mnemonics.get(o)), a.push(s), this.mnemonics.set(o, a);
          }
        }
        return s;
      }
    }
  },
  Ppa = class extends YP {
    constructor(e, t, n, i) {
      if (n.isMenu = !0, super(t, t, n), this.menuStyle = i, this.options = n, this.options.icon = n.icon !== void 0 ? n.icon : !1, this.options.label = n.label !== void 0 ? n.label : !0, this.cssClass = "", this.options.label && n.enableMnemonics) {
        const r = this.action.label;
        if (r) {
          const s = Fqn.exec(r);
          s && (this.mnemonic = (s[1] ? s[1] : s[3]).toLocaleLowerCase());
        }
      }
      this.runOnceToEnableMouseUp = new sc(() => {
        this.element && (this._register(Yt(this.element, On.MOUSE_UP, r => {
          if (Xc.stop(r, !0), w5) {
            if (new sb(Ii(this.element), r).rightButton) return;
            this.onClick(r);
          } else setTimeout(() => {
            this.onClick(r);
          }, 0);
        })), this._register(Yt(this.element, On.CONTEXT_MENU, r => {
          Xc.stop(r, !0);
        })));
      }, 100), this._register(this.runOnceToEnableMouseUp);
    }
    render(e) {
      super.render(e), this.element && (this.container = e, this.item = Ze(this.element, ze("a.action-menu-item")), this._action.id === Jc.ID ? this.item.setAttribute("role", "presentation") : (this.item.setAttribute("role", "menuitem"), this.mnemonic && this.item.setAttribute("aria-keyshortcuts", `${this.mnemonic}`)), this.check = Ze(this.item, ze("span.menu-item-check" + Ft.asCSSSelector(Oe.menuSelection))), this.check.setAttribute("role", "none"), this.label = Ze(this.item, ze("span.action-label")), this.options.label && this.options.keybinding && (Ze(this.item, ze("span.keybinding")).textContent = this.options.keybinding), this.runOnceToEnableMouseUp.schedule(), this.updateClass(), this.updateLabel(), this.updateTooltip(), this.updateEnabled(), this.updateChecked(), this.applyStyle());
    }
    blur() {
      super.blur(), this.applyStyle();
    }
    focus() {
      super.focus(), this.item?.focus(), this.applyStyle();
    }
    updatePositionInSet(e, t) {
      this.item && (this.item.setAttribute("aria-posinset", `${e}`), this.item.setAttribute("aria-setsize", `${t}`));
    }
    updateLabel() {
      if (this.label && this.options.label) {
        Hd(this.label);
        let e = vse(this.action.label);
        if (e) {
          const t = Npa(e);
          this.options.enableMnemonics || (e = t), this.label.setAttribute("aria-label", t.replace(/&&/g, "&"));
          const n = Fqn.exec(e);
          if (n) {
            e = uY(e), Ntn.lastIndex = 0;
            let i = Ntn.exec(e);
            for (; i && i[1];) i = Ntn.exec(e);
            const r = s => s.replace(/&amp;&amp;/g, "&amp;");
            i ? this.label.append(J5e(r(e.substr(0, i.index)), " "), ze("u", {
              "aria-hidden": "true"
            }, i[3]), jre(r(e.substr(i.index + i[0].length)), " ")) : this.label.innerText = r(e).trim(), this.item?.setAttribute("aria-keyshortcuts", (n[1] ? n[1] : n[3]).toLocaleLowerCase());
          } else this.label.innerText = e.replace(/&&/g, "&").trim();
        }
      }
    }
    updateTooltip() {}
    updateClass() {
      this.cssClass && this.item && this.item.classList.remove(...this.cssClass.split(" ")), this.options.icon && this.label ? (this.cssClass = this.action.class || "", this.label.classList.add("icon"), this.cssClass && this.label.classList.add(...this.cssClass.split(" ")), this.updateEnabled()) : this.label && this.label.classList.remove("icon");
    }
    updateEnabled() {
      this.action.enabled ? (this.element && (this.element.classList.remove("disabled"), this.element.removeAttribute("aria-disabled")), this.item && (this.item.classList.remove("disabled"), this.item.removeAttribute("aria-disabled"), this.item.tabIndex = 0)) : (this.element && (this.element.classList.add("disabled"), this.element.setAttribute("aria-disabled", "true")), this.item && (this.item.classList.add("disabled"), this.item.setAttribute("aria-disabled", "true")));
    }
    updateChecked() {
      if (!this.item) return;
      const e = this.action.checked;
      this.item.classList.toggle("checked", !!e), e !== void 0 ? (this.item.setAttribute("role", "menuitemcheckbox"), this.item.setAttribute("aria-checked", e ? "true" : "false")) : (this.item.setAttribute("role", "menuitem"), this.item.setAttribute("aria-checked", ""));
    }
    getMnemonic() {
      return this.mnemonic;
    }
    applyStyle() {
      const e = this.element && this.element.classList.contains("focused"),
        t = e && this.menuStyle.selectionForegroundColor ? this.menuStyle.selectionForegroundColor : this.menuStyle.foregroundColor,
        n = e && this.menuStyle.selectionBackgroundColor ? this.menuStyle.selectionBackgroundColor : void 0,
        i = e && this.menuStyle.selectionBorderColor ? `1px solid ${this.menuStyle.selectionBorderColor}` : "",
        r = e && this.menuStyle.selectionBorderColor ? "-1px" : "";
      this.item && (this.item.style.color = t ?? "", this.item.style.backgroundColor = n ?? "", this.item.style.outline = i, this.item.style.outlineOffset = r), this.check && (this.check.style.color = t ?? "");
    }
  },
  Lpa = class extends Ppa {
    constructor(e, t, n, i, r) {
      super(e, e, i, r), this.submenuActions = t, this.parentData = n, this.submenuOptions = i, this.mysubmenu = null, this.submenuDisposables = this._register(new We()), this.submenuItemListeners = this._register(new We()), this.mouseOver = !1, this.expandDirection = i && i.expandDirection !== void 0 ? i.expandDirection : {
        horizontal: 0,
        vertical: 1
      }, this.showScheduler = new sc(() => {
        this.mouseOver && (this.cleanupExistingSubmenu(!1), this.createSubmenu(!1));
      }, 250), this.hideScheduler = new sc(() => {
        this.element && !lw(mS(), this.element) && this.parentData.submenu === this.mysubmenu && (this.parentData.parent.focus(!1), this.cleanupExistingSubmenu(!0));
      }, 750);
    }
    render(e) {
      this.submenuItemListeners.clear(), super.render(e), this.element && (this.item && (this.item.classList.add("monaco-submenu-item"), this.item.tabIndex = 0, this.item.setAttribute("aria-haspopup", "true"), this.updateAriaExpanded("false"), this.submenuIndicator = Ze(this.item, ze("span.submenu-indicator" + Ft.asCSSSelector(Oe.menuSubmenu))), this.submenuIndicator.setAttribute("aria-hidden", "true")), this.submenuItemListeners.add(Yt(this.element, On.KEY_UP, t => {
        const n = new Cu(t);
        (n.equals(17) || n.equals(3)) && (Xc.stop(t, !0), this.createSubmenu(!0));
      })), this.submenuItemListeners.add(Yt(this.element, On.KEY_DOWN, t => {
        const n = new Cu(t);
        mS() === this.item && (n.equals(17) || n.equals(3)) && Xc.stop(t, !0);
      })), this.submenuItemListeners.add(Yt(this.element, On.MOUSE_OVER, t => {
        this.mouseOver || (this.mouseOver = !0, this.showScheduler.schedule());
      })), this.submenuItemListeners.add(Yt(this.element, On.MOUSE_LEAVE, t => {
        this.mouseOver = !1;
      })), this.submenuItemListeners.add(Yt(this.element, On.FOCUS_OUT, t => {
        this.element && !lw(mS(), this.element) && this.hideScheduler.schedule();
      })), this._register(this.parentData.parent.onScroll(() => {
        this.parentData.submenu === this.mysubmenu && (this.parentData.parent.focus(!1), this.cleanupExistingSubmenu(!0));
      })));
    }
    updateEnabled() {}
    open(e) {
      this.cleanupExistingSubmenu(!1), this.createSubmenu(e);
    }
    onClick(e) {
      Xc.stop(e, !0), this.cleanupExistingSubmenu(!1), this.createSubmenu(!0);
    }
    cleanupExistingSubmenu(e) {
      if (this.parentData.submenu && (e || this.parentData.submenu !== this.mysubmenu)) {
        try {
          this.parentData.submenu.dispose();
        } catch {}
        this.parentData.submenu = void 0, this.updateAriaExpanded("false"), this.submenuContainer && (this.submenuDisposables.clear(), this.submenuContainer = void 0);
      }
    }
    calculateSubmenuMenuLayout(e, t, n, i) {
      const r = {
        top: 0,
        left: 0
      };
      return r.left = WJt(e.width, t.width, {
        position: i.horizontal === 0 ? 0 : 1,
        offset: n.left,
        size: n.width
      }), r.left >= n.left && r.left < n.left + n.width && (n.left + 10 + t.width <= e.width && (r.left = n.left + 10), n.top += 10, n.height = 0), r.top = WJt(e.height, t.height, {
        position: 0,
        offset: n.top,
        size: 0
      }), r.top + t.height === n.top && r.top + n.height + t.height <= e.height && (r.top += n.height), r;
    }
    createSubmenu(e = !0) {
      if (this.element) if (this.parentData.submenu) this.parentData.submenu.focus(!1);else {
        this.updateAriaExpanded("true"), this.submenuContainer = Ze(this.element, ze("div.monaco-submenu")), this.submenuContainer.classList.add("menubar-menu-items-holder", "context-view");
        const t = Ii(this.parentData.parent.domNode).getComputedStyle(this.parentData.parent.domNode),
          n = parseFloat(t.paddingTop || "0") || 0;
        this.submenuContainer.style.position = "fixed", this.submenuContainer.style.top = "0", this.submenuContainer.style.left = "0", this.parentData.submenu = new Dpa(this.submenuContainer, this.submenuActions.length ? this.submenuActions : [new _$c()], this.submenuOptions, this.menuStyle);
        const i = this.element.getBoundingClientRect(),
          r = {
            top: i.top - n,
            left: i.left,
            height: i.height + 2 * n,
            width: i.width
          },
          s = this.submenuContainer.getBoundingClientRect(),
          o = Ii(this.element),
          {
            top: a,
            left: c
          } = this.calculateSubmenuMenuLayout(new Pc(o.innerWidth, o.innerHeight), Pc.lift(s), r, this.expandDirection);
        this.submenuContainer.style.left = `${c - s.left}px`, this.submenuContainer.style.top = `${a - s.top}px`, this.submenuDisposables.add(Yt(this.submenuContainer, On.KEY_UP, l => {
          new Cu(l).equals(15) && (Xc.stop(l, !0), this.parentData.parent.focus(), this.cleanupExistingSubmenu(!0));
        })), this.submenuDisposables.add(Yt(this.submenuContainer, On.KEY_DOWN, l => {
          new Cu(l).equals(15) && Xc.stop(l, !0);
        })), this.submenuDisposables.add(this.parentData.submenu.onDidCancel(() => {
          this.parentData.parent.focus(), this.cleanupExistingSubmenu(!0);
        })), this.parentData.submenu.focus(e), this.mysubmenu = this.parentData.submenu;
      }
    }
    updateAriaExpanded(e) {
      this.item && this.item?.setAttribute("aria-expanded", e);
    }
    applyStyle() {
      super.applyStyle();
      const t = this.element && this.element.classList.contains("focused") && this.menuStyle.selectionForegroundColor ? this.menuStyle.selectionForegroundColor : this.menuStyle.foregroundColor;
      this.submenuIndicator && (this.submenuIndicator.style.color = t ?? "");
    }
    dispose() {
      super.dispose(), this.hideScheduler.dispose(), this.mysubmenu && (this.mysubmenu.dispose(), this.mysubmenu = null), this.submenuContainer && (this.submenuContainer = void 0);
    }
  },
  ifm = class extends TM {
    constructor(e, t, n, i) {
      super(e, t, n), this.menuStyles = i;
    }
    render(e) {
      super.render(e), this.label && (this.label.style.borderBottomColor = this.menuStyles.separatorColor ? `${this.menuStyles.separatorColor}` : "");
    }
  };
function Npa(e) {
  const t = Fqn,
    n = t.exec(e);
  if (!n) return e;
  const i = !n[1];
  return e.replace(t, i ? "$2$3" : "").trim();
}
function rfm(e) {
  const t = b$c()[e.id];
  return `.codicon-${e.id}:before { content: '\\${t.toString(16)}'; }`;
}
function I2S(e, t) {
  let n = `
.monaco-menu {
	font-size: 13px;
	border-radius: 5px;
	min-width: 160px;
}

${rfm(Oe.menuSelection)}
${rfm(Oe.menuSubmenu)}

.monaco-menu .monaco-action-bar {
	text-align: right;
	overflow: hidden;
	white-space: nowrap;
}

.monaco-menu .monaco-action-bar .actions-container {
	display: flex;
	margin: 0 auto;
	padding: 0;
	width: 100%;
	justify-content: flex-end;
}

.monaco-menu .monaco-action-bar.vertical .actions-container {
	display: inline-block;
}

.monaco-menu .monaco-action-bar.reverse .actions-container {
	flex-direction: row-reverse;
}

.monaco-menu .monaco-action-bar .action-item {
	cursor: pointer;
	display: inline-block;
	transition: transform 50ms ease;
	position: relative;  /* DO NOT REMOVE - this is the key to preventing the ghosting icon bug in Chrome 42 */
}

.monaco-menu .monaco-action-bar .action-item.disabled {
	cursor: default;
}

.monaco-menu .monaco-action-bar .action-item .icon,
.monaco-menu .monaco-action-bar .action-item .codicon {
	display: inline-block;
}

.monaco-menu .monaco-action-bar .action-item .codicon {
	display: flex;
	align-items: center;
}

.monaco-menu .monaco-action-bar .action-label {
	font-size: 11px;
	margin-right: 4px;
}

.monaco-menu .monaco-action-bar .action-item.disabled .action-label,
.monaco-menu .monaco-action-bar .action-item.disabled .action-label:hover {
	color: var(--vscode-disabledForeground);
}

/* Vertical actions */

.monaco-menu .monaco-action-bar.vertical {
	text-align: left;
}

.monaco-menu .monaco-action-bar.vertical .action-item {
	display: block;
}

.monaco-menu .monaco-action-bar.vertical .action-label.separator {
	display: block;
	border-bottom: 1px solid var(--vscode-menu-separatorBackground);
	padding-top: 1px;
	padding: 30px;
}

.monaco-menu .secondary-actions .monaco-action-bar .action-label {
	margin-left: 6px;
}

/* Action Items */
.monaco-menu .monaco-action-bar .action-item.select-container {
	overflow: hidden; /* somehow the dropdown overflows its container, we prevent it here to not push */
	flex: 1;
	max-width: 170px;
	min-width: 60px;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-right: 10px;
}

.monaco-menu .monaco-action-bar.vertical {
	margin-left: 0;
	overflow: visible;
}

.monaco-menu .monaco-action-bar.vertical .actions-container {
	display: block;
}

.monaco-menu .monaco-action-bar.vertical .action-item {
	padding: 0;
	transform: none;
	display: flex;
}

.monaco-menu .monaco-action-bar.vertical .action-item.active {
	transform: none;
}

.monaco-menu .monaco-action-bar.vertical .action-menu-item {
	flex: 1 1 auto;
	display: flex;
	height: 2em;
	align-items: center;
	position: relative;
	margin: 0 4px;
	border-radius: 4px;
}

.monaco-menu .monaco-action-bar.vertical .action-menu-item:hover .keybinding,
.monaco-menu .monaco-action-bar.vertical .action-menu-item:focus .keybinding {
	opacity: unset;
}

.monaco-menu .monaco-action-bar.vertical .action-label {
	flex: 1 1 auto;
	text-decoration: none;
	padding: 0 1em;
	background: none;
	font-size: 12px;
	line-height: 1;
}

.monaco-menu .monaco-action-bar.vertical .keybinding,
.monaco-menu .monaco-action-bar.vertical .submenu-indicator {
	display: inline-block;
	flex: 2 1 auto;
	padding: 0 1em;
	text-align: right;
	font-size: 12px;
	line-height: 1;
	opacity: 0.7;
}

.monaco-menu .monaco-action-bar.vertical .submenu-indicator {
	height: 100%;
}

.monaco-menu .monaco-action-bar.vertical .submenu-indicator.codicon {
	font-size: 16px !important;
	display: flex;
	align-items: center;
}

.monaco-menu .monaco-action-bar.vertical .submenu-indicator.codicon::before {
	margin-left: auto;
	margin-right: -20px;
}

.monaco-menu .monaco-action-bar.vertical .action-item.disabled .keybinding,
.monaco-menu .monaco-action-bar.vertical .action-item.disabled .submenu-indicator {
	opacity: 0.4;
}

.monaco-menu .monaco-action-bar.vertical .action-label:not(.separator) {
	display: inline-block;
	box-sizing: border-box;
	margin: 0;
}

.monaco-menu .monaco-action-bar.vertical .action-item {
	position: static;
	overflow: visible;
}

.monaco-menu .monaco-action-bar.vertical .action-item .monaco-submenu {
	position: absolute;
}

.monaco-menu .monaco-action-bar.vertical .action-label.separator {
	width: 100%;
	height: 0px !important;
	opacity: 1;
}

.monaco-menu .monaco-action-bar.vertical .action-label.separator.text {
	padding: 0.7em 1em 0.1em 1em;
	font-weight: bold;
	opacity: 1;
}

.monaco-menu .monaco-action-bar.vertical .action-label:hover {
	color: inherit;
}

.monaco-menu .monaco-action-bar.vertical .menu-item-check {
	position: absolute;
	visibility: hidden;
	width: 1em;
	height: 100%;
}

.monaco-menu .monaco-action-bar.vertical .action-menu-item.checked .menu-item-check {
	visibility: visible;
	display: flex;
	align-items: center;
	justify-content: center;
}

/* Context Menu */

.context-view.monaco-menu-container {
	outline: 0;
	border: none;
	animation: fadeIn 0.083s linear;
	-webkit-app-region: no-drag;
}

.context-view.monaco-menu-container :focus,
.context-view.monaco-menu-container .monaco-action-bar.vertical:focus,
.context-view.monaco-menu-container .monaco-action-bar.vertical :focus {
	outline: 0;
}

.hc-black .context-view.monaco-menu-container,
.hc-light .context-view.monaco-menu-container,
:host-context(.hc-black) .context-view.monaco-menu-container,
:host-context(.hc-light) .context-view.monaco-menu-container {
	box-shadow: none;
}

.hc-black .monaco-menu .monaco-action-bar.vertical .action-item.focused,
.hc-light .monaco-menu .monaco-action-bar.vertical .action-item.focused,
:host-context(.hc-black) .monaco-menu .monaco-action-bar.vertical .action-item.focused,
:host-context(.hc-light) .monaco-menu .monaco-action-bar.vertical .action-item.focused {
	background: none;
}

/* Vertical Action Bar Styles */

.monaco-menu .monaco-action-bar.vertical {
	padding: 4px 0;
}

.monaco-menu .monaco-action-bar.vertical .action-menu-item {
	height: 2em;
}

.monaco-menu .monaco-action-bar.vertical .action-label:not(.separator),
.monaco-menu .monaco-action-bar.vertical .keybinding {
	font-size: inherit;
	padding: 0 2em;
	max-height: 100%;
}

.monaco-menu .monaco-action-bar.vertical .menu-item-check {
	font-size: inherit;
	width: 2em;
}

.monaco-menu .monaco-action-bar.vertical .action-label.separator {
	font-size: inherit;
	margin: 5px 0 !important;
	padding: 0;
	border-radius: 0;
}

.linux .monaco-menu .monaco-action-bar.vertical .action-label.separator,
:host-context(.linux) .monaco-menu .monaco-action-bar.vertical .action-label.separator {
	margin-left: 0;
	margin-right: 0;
}

.monaco-menu .monaco-action-bar.vertical .submenu-indicator {
	font-size: 60%;
	padding: 0 1.8em;
}

.linux .monaco-menu .monaco-action-bar.vertical .submenu-indicator,
:host-context(.linux) .monaco-menu .monaco-action-bar.vertical .submenu-indicator {
	height: 100%;
	mask-size: 10px 10px;
	-webkit-mask-size: 10px 10px;
}

.monaco-menu .action-item {
	cursor: default;
}`;
  if (t) {
    n += `
			/* Arrows */
			.monaco-scrollable-element > .scrollbar > .scra {
				cursor: pointer;
				font-size: 11px !important;
			}

			.monaco-scrollable-element > .visible {
				opacity: 1;

				/* Background rule added for IE9 - to allow clicks on dom node */
				background:rgba(0,0,0,0);

				transition: opacity 100ms linear;
			}
			.monaco-scrollable-element > .invisible {
				opacity: 0;
				pointer-events: none;
			}
			.monaco-scrollable-element > .invisible.fade {
				transition: opacity 800ms linear;
			}

			/* Scrollable Content Inset Shadow */
			.monaco-scrollable-element > .shadow {
				position: absolute;
				display: none;
			}
			.monaco-scrollable-element > .shadow.top {
				display: block;
				top: 0;
				left: 3px;
				height: 3px;
				width: 100%;
			}
			.monaco-scrollable-element > .shadow.left {
				display: block;
				top: 3px;
				left: 0;
				height: 100%;
				width: 3px;
			}
			.monaco-scrollable-element > .shadow.top-left-corner {
				display: block;
				top: 0;
				left: 0;
				height: 3px;
				width: 3px;
			}
			/* Fix for https://github.com/microsoft/vscode/issues/103170 */
			.monaco-menu .action-item .monaco-submenu {
				z-index: 1;
			}
		`;
    const i = e.scrollbarShadow;
    i && (n += `
				.monaco-scrollable-element > .shadow.top {
					box-shadow: ${i} 0 6px 6px -6px inset;
				}

				.monaco-scrollable-element > .shadow.left {
					box-shadow: ${i} 6px 0 6px -6px inset;
				}

				.monaco-scrollable-element > .shadow.top.left {
					box-shadow: ${i} 6px 6px 6px -6px inset;
				}
			`);
    const r = e.scrollbarSliderBackground;
    r && (n += `
				.monaco-scrollable-element > .scrollbar > .slider {
					background: ${r};
				}
			`);
    const s = e.scrollbarSliderHoverBackground;
    s && (n += `
				.monaco-scrollable-element > .scrollbar > .slider:hover {
					background: ${s};
				}
			`);
    const o = e.scrollbarSliderActiveBackground;
    o && (n += `
				.monaco-scrollable-element > .scrollbar > .slider.active {
					background: ${o};
				}
			`);
  }
  return n;
}
zo(), br(), gn(), Si(), Ar(), Ct(), Hr(), we(), qn(), Ls(), ut(), ro();