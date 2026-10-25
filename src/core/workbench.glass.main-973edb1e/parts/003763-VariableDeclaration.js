var ler = /\(&([^\s&])\)|(^|[^&])&([^\s&])/,
  gWn = /(&amp;)?(&amp;)([^\s&])/g,
  fLt = (t => (t[t.Right = 0] = "Right", t[t.Left = 1] = "Left", t))(fLt || {}),
  vWn = (t => (t[t.Above = 0] = "Above", t[t.Below = 1] = "Below", t))(vWn || {}),
  suu = class Ooo extends cR {
    constructor(e, n, i, r) {
      e.classList.add("monaco-menu-container"), e.setAttribute("role", "presentation");
      const s = document.createElement("div");
      s.classList.add("monaco-menu"), s.setAttribute("role", "presentation"), super(s, {
        orientation: 1,
        actionViewItemProvider: c => this.doGetActionViewItem(c, i, o),
        context: i.context,
        actionRunner: i.actionRunner,
        ariaLabel: i.ariaLabel,
        ariaRole: "menu",
        focusOnlyEnabledItems: !0,
        triggerKeys: {
          keys: [3, ...(vr || n_ ? [10] : [])],
          keyDown: !0
        }
      }), this.menuStyles = r, this.menuElement = s, this.actionsList.tabIndex = 0, this.initializeOrUpdateStyleSheet(e, r), this._register(dM.addTarget(s)), this._register(si(s, Mr.KEY_DOWN, c => {
        new tv(c).equals(2) && c.preventDefault();
      })), i.enableMnemonics && this._register(si(s, Mr.KEY_DOWN, c => {
        const u = c.key.toLocaleLowerCase();
        if (this.mnemonics.has(u)) {
          Md.stop(c, !0);
          const d = this.mnemonics.get(u);
          if (d.length === 1 && (d[0] instanceof auu && d[0].container && this.focusItemByElement(d[0].container), d[0].onClick(c)), d.length > 1) {
            const h = d.shift();
            h && h.container && (this.focusItemByElement(h.container), d.push(h)), this.mnemonics.set(u, d);
          }
        }
      })), n_ && this._register(si(s, Mr.KEY_DOWN, c => {
        const u = new tv(c);
        u.equals(14) || u.equals(11) ? (this.focusedItem = this.viewItems.length - 1, this.focusNext(), Md.stop(c, !0)) : (u.equals(13) || u.equals(12)) && (this.focusedItem = 0, this.focusPrevious(), Md.stop(c, !0));
      })), this._register(si(this.domNode, Mr.MOUSE_OUT, c => {
        const u = c.relatedTarget;
        iI(u, this.domNode) || (this.focusedItem = void 0, this.updateFocus(), c.stopPropagation());
      })), this._register(si(this.actionsList, Mr.MOUSE_OVER, c => {
        let u = c.target;
        if (!(!u || !iI(u, this.actionsList) || u === this.actionsList)) {
          for (; u.parentElement !== this.actionsList && u.parentElement !== null;) u = u.parentElement;
          if (u.classList.contains("action-item")) {
            const d = this.focusedItem;
            this.setFocusedItem(u), d !== this.focusedItem && this.updateFocus();
          }
        }
      })), this._register(dM.addTarget(this.actionsList)), this._register(si(this.actionsList, m1.Tap, c => {
        let u = c.initialTarget;
        if (!(!u || !iI(u, this.actionsList) || u === this.actionsList)) {
          for (; u.parentElement !== this.actionsList && u.parentElement !== null;) u = u.parentElement;
          if (u.classList.contains("action-item")) {
            const d = this.focusedItem;
            this.setFocusedItem(u), d !== this.focusedItem && this.updateFocus();
          }
        }
      }));
      const o = {
        parent: this
      };
      this.mnemonics = new Map(), this.scrollableElement = this._register(new f0e(s, {
        alwaysConsumeMouseWheel: !0,
        horizontal: 2,
        vertical: 3,
        verticalScrollbarSize: 7,
        handleMouseWheel: !0,
        useShadows: !0
      }));
      const a = this.scrollableElement.getDomNode();
      a.style.position = "", this.styleScrollElement(a, r), this._register(si(s, m1.Change, c => {
        Md.stop(c, !0);
        const u = this.scrollableElement.getScrollPosition().scrollTop;
        this.scrollableElement.setScrollPosition({
          scrollTop: u - c.translationY
        });
      })), this._register(si(a, Mr.MOUSE_UP, c => {
        c.preventDefault();
      }));
      const l = Qr(e);
      s.style.maxHeight = `${Math.max(10, l.innerHeight - e.getBoundingClientRect().top - 35)}px`, n = n.filter((c, u) => i.submenuIds?.has(c.id) ? (console.warn(`Found submenu cycle: ${c.id}`), !1) : !(c instanceof Qh && (u === n.length - 1 || u === 0 || n[u - 1] instanceof Qh))), this.push(n, {
        icon: !0,
        label: !0,
        isMenu: !0
      }), e.appendChild(this.scrollableElement.getDomNode()), this.scrollableElement.scanDomNode(), this.viewItems.filter(c => !(c instanceof bey)).forEach((c, u, d) => {
        c.updatePositionInSet(u + 1, d.length);
      });
    }
    initializeOrUpdateStyleSheet(e, n) {
      this.styleSheet || (Zoi(e) ? this.styleSheet = mP(e) : (Ooo.globalStyleSheet || (Ooo.globalStyleSheet = mP()), this.styleSheet = Ooo.globalStyleSheet)), this.styleSheet.textContent = H3x(n, Zoi(e));
    }
    styleScrollElement(e, n) {
      const i = n.foregroundColor ?? "",
        r = n.backgroundColor ?? "",
        s = n.borderColor ? `1px solid ${n.borderColor}` : "",
        o = "5px",
        a = n.shadowColor ? `0 2px 8px ${n.shadowColor}` : "";
      e.style.outline = s, e.style.borderRadius = o, e.style.color = i, e.style.backgroundColor = r, e.style.boxShadow = a;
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
    trigger(e) {
      if (e <= this.viewItems.length && e >= 0) {
        const n = this.viewItems[e];
        if (n instanceof auu) super.focus(e), n.open(!0);else if (n instanceof ouu) super.run(n._action, n._context);else return;
      }
    }
    focusItemByElement(e) {
      const n = this.focusedItem;
      this.setFocusedItem(e), n !== this.focusedItem && this.updateFocus();
    }
    setFocusedItem(e) {
      for (let n = 0; n < this.actionsList.children.length; n++) {
        const i = this.actionsList.children[n];
        if (e === i) {
          this.focusedItem = n;
          break;
        }
      }
    }
    updateFocus(e) {
      super.updateFocus(e, !0, !0), typeof this.focusedItem < "u" && this.scrollableElement.setScrollPosition({
        scrollTop: Math.round(this.menuElement.scrollTop)
      });
    }
    doGetActionViewItem(e, n, i) {
      if (e instanceof Qh) return new bey(n.context, e, {
        icon: !0
      }, this.menuStyles);
      if (e instanceof yz) {
        const r = new auu(e, e.actions, i, {
          ...n,
          submenuIds: new Set([...(n.submenuIds || []), e.id])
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
          const o = n.getKeyBinding(e);
          if (o) {
            const a = o.getLabel();
            a && (r.keybinding = a);
          }
        }
        const s = new ouu(n.context, e, r, this.menuStyles);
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
  ouu = class extends Hj {
    constructor(t, e, n, i) {
      if (n.isMenu = !0, super(e, e, n), this.menuStyle = i, this.options = n, this.options.icon = n.icon !== void 0 ? n.icon : !1, this.options.label = n.label !== void 0 ? n.label : !0, this.cssClass = "", this.options.label && n.enableMnemonics) {
        const r = this.action.label;
        if (r) {
          const s = ler.exec(r);
          s && (this.mnemonic = (s[1] ? s[1] : s[3]).toLocaleLowerCase());
        }
      }
      this.runOnceToEnableMouseUp = new Wu(() => {
        this.element && (this._register(si(this.element, Mr.MOUSE_UP, r => {
          if (Md.stop(r, !0), I8) {
            if (new rT(Qr(this.element), r).rightButton) return;
            this.onClick(r);
          } else setTimeout(() => {
            this.onClick(r);
          }, 0);
        })), this._register(si(this.element, Mr.CONTEXT_MENU, r => {
          Md.stop(r, !0);
        })));
      }, 100), this._register(this.runOnceToEnableMouseUp);
    }
    render(t) {
      super.render(t), this.element && (this.container = t, this.item = gr(this.element, wi("a.action-menu-item")), this._action.id === Qh.ID ? this.item.setAttribute("role", "presentation") : (this.item.setAttribute("role", "menuitem"), this.mnemonic && this.item.setAttribute("aria-keyshortcuts", `${this.mnemonic}`)), this.check = gr(this.item, wi("span.menu-item-check" + ni.asCSSSelector(yt.menuSelection))), this.check.setAttribute("role", "none"), this.label = gr(this.item, wi("span.action-label")), this.options.label && this.options.keybinding && (gr(this.item, wi("span.keybinding")).textContent = this.options.keybinding), this.runOnceToEnableMouseUp.schedule(), this.updateClass(), this.updateLabel(), this.updateTooltip(), this.updateEnabled(), this.updateChecked(), this.applyStyle());
    }
    blur() {
      super.blur(), this.applyStyle();
    }
    focus() {
      super.focus(), this.item?.focus(), this.applyStyle();
    }
    updatePositionInSet(t, e) {
      this.item && (this.item.setAttribute("aria-posinset", `${t}`), this.item.setAttribute("aria-setsize", `${e}`));
    }
    updateLabel() {
      if (this.label && this.options.label) {
        ay(this.label);
        let t = m8t(this.action.label);
        if (t) {
          const e = luu(t);
          this.options.enableMnemonics || (t = e), this.label.setAttribute("aria-label", e.replace(/&&/g, "&"));
          const n = ler.exec(t);
          if (n) {
            t = oW(t), gWn.lastIndex = 0;
            let i = gWn.exec(t);
            for (; i && i[1];) i = gWn.exec(t);
            const r = s => s.replace(/&amp;&amp;/g, "&amp;");
            i ? this.label.append(Sei(r(t.substr(0, i.index)), " "), wi("u", {
              "aria-hidden": "true"
            }, i[3]), Ike(r(t.substr(i.index + i[0].length)), " ")) : this.label.innerText = r(t).trim(), this.item?.setAttribute("aria-keyshortcuts", (n[1] ? n[1] : n[3]).toLocaleLowerCase());
          } else this.label.innerText = t.replace(/&&/g, "&").trim();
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
      const t = this.action.checked;
      this.item.classList.toggle("checked", !!t), t !== void 0 ? (this.item.setAttribute("role", "menuitemcheckbox"), this.item.setAttribute("aria-checked", t ? "true" : "false")) : (this.item.setAttribute("role", "menuitem"), this.item.setAttribute("aria-checked", ""));
    }
    getMnemonic() {
      return this.mnemonic;
    }
    applyStyle() {
      const t = this.element && this.element.classList.contains("focused"),
        e = t && this.menuStyle.selectionForegroundColor ? this.menuStyle.selectionForegroundColor : this.menuStyle.foregroundColor,
        n = t && this.menuStyle.selectionBackgroundColor ? this.menuStyle.selectionBackgroundColor : void 0,
        i = t && this.menuStyle.selectionBorderColor ? `1px solid ${this.menuStyle.selectionBorderColor}` : "",
        r = t && this.menuStyle.selectionBorderColor ? "-1px" : "";
      this.item && (this.item.style.color = e ?? "", this.item.style.backgroundColor = n ?? "", this.item.style.outline = i, this.item.style.outlineOffset = r), this.check && (this.check.style.color = e ?? "");
    }
  },
  auu = class extends ouu {
    constructor(t, e, n, i, r) {
      super(t, t, i, r), this.submenuActions = e, this.parentData = n, this.submenuOptions = i, this.mysubmenu = null, this.submenuDisposables = this._register(new Pt()), this.submenuItemListeners = this._register(new Pt()), this.mouseOver = !1, this.expandDirection = i && i.expandDirection !== void 0 ? i.expandDirection : {
        horizontal: 0,
        vertical: 1
      }, this.showScheduler = new Wu(() => {
        this.mouseOver && (this.cleanupExistingSubmenu(!1), this.createSubmenu(!1));
      }, 250), this.hideScheduler = new Wu(() => {
        this.element && !iI(Y0(), this.element) && this.parentData.submenu === this.mysubmenu && (this.parentData.parent.focus(!1), this.cleanupExistingSubmenu(!0));
      }, 750);
    }
    render(t) {
      this.submenuItemListeners.clear(), super.render(t), this.element && (this.item && (this.item.classList.add("monaco-submenu-item"), this.item.tabIndex = 0, this.item.setAttribute("aria-haspopup", "true"), this.updateAriaExpanded("false"), this.submenuIndicator = gr(this.item, wi("span.submenu-indicator" + ni.asCSSSelector(yt.menuSubmenu))), this.submenuIndicator.setAttribute("aria-hidden", "true")), this.submenuItemListeners.add(si(this.element, Mr.KEY_UP, e => {
        const n = new tv(e);
        (n.equals(17) || n.equals(3)) && (Md.stop(e, !0), this.createSubmenu(!0));
      })), this.submenuItemListeners.add(si(this.element, Mr.KEY_DOWN, e => {
        const n = new tv(e);
        Y0() === this.item && (n.equals(17) || n.equals(3)) && Md.stop(e, !0);
      })), this.submenuItemListeners.add(si(this.element, Mr.MOUSE_OVER, e => {
        this.mouseOver || (this.mouseOver = !0, this.showScheduler.schedule());
      })), this.submenuItemListeners.add(si(this.element, Mr.MOUSE_LEAVE, e => {
        this.mouseOver = !1;
      })), this.submenuItemListeners.add(si(this.element, Mr.FOCUS_OUT, e => {
        this.element && !iI(Y0(), this.element) && this.hideScheduler.schedule();
      })), this._register(this.parentData.parent.onScroll(() => {
        this.parentData.submenu === this.mysubmenu && (this.parentData.parent.focus(!1), this.cleanupExistingSubmenu(!0));
      })));
    }
    updateEnabled() {}
    open(t) {
      this.cleanupExistingSubmenu(!1), this.createSubmenu(t);
    }
    onClick(t) {
      Md.stop(t, !0), this.cleanupExistingSubmenu(!1), this.createSubmenu(!0);
    }
    cleanupExistingSubmenu(t) {
      if (this.parentData.submenu && (t || this.parentData.submenu !== this.mysubmenu)) {
        try {
          this.parentData.submenu.dispose();
        } catch {}
        this.parentData.submenu = void 0, this.updateAriaExpanded("false"), this.submenuContainer && (this.submenuDisposables.clear(), this.submenuContainer = void 0);
      }
    }
    calculateSubmenuMenuLayout(t, e, n, i) {
      const r = {
        top: 0,
        left: 0
      };
      return r.left = FUn(t.width, e.width, {
        position: i.horizontal === 0 ? 0 : 1,
        offset: n.left,
        size: n.width
      }), r.left >= n.left && r.left < n.left + n.width && (n.left + 10 + e.width <= t.width && (r.left = n.left + 10), n.top += 10, n.height = 0), r.top = FUn(t.height, e.height, {
        position: 0,
        offset: n.top,
        size: 0
      }), r.top + e.height === n.top && r.top + n.height + e.height <= t.height && (r.top += n.height), r;
    }
    createSubmenu(t = !0) {
      if (this.element) if (this.parentData.submenu) this.parentData.submenu.focus(!1);else {
        this.updateAriaExpanded("true"), this.submenuContainer = gr(this.element, wi("div.monaco-submenu")), this.submenuContainer.classList.add("menubar-menu-items-holder", "context-view");
        const e = Qr(this.parentData.parent.domNode).getComputedStyle(this.parentData.parent.domNode),
          n = parseFloat(e.paddingTop || "0") || 0;
        this.submenuContainer.style.position = "fixed", this.submenuContainer.style.top = "0", this.submenuContainer.style.left = "0", this.parentData.submenu = new suu(this.submenuContainer, this.submenuActions.length ? this.submenuActions : [new JXd()], this.submenuOptions, this.menuStyle);
        const i = this.element.getBoundingClientRect(),
          r = {
            top: i.top - n,
            left: i.left,
            height: i.height + 2 * n,
            width: i.width
          },
          s = this.submenuContainer.getBoundingClientRect(),
          o = Qr(this.element),
          {
            top: a,
            left: l
          } = this.calculateSubmenuMenuLayout(new ed(o.innerWidth, o.innerHeight), ed.lift(s), r, this.expandDirection);
        this.submenuContainer.style.left = `${l - s.left}px`, this.submenuContainer.style.top = `${a - s.top}px`, this.submenuDisposables.add(si(this.submenuContainer, Mr.KEY_UP, c => {
          new tv(c).equals(15) && (Md.stop(c, !0), this.parentData.parent.focus(), this.cleanupExistingSubmenu(!0));
        })), this.submenuDisposables.add(si(this.submenuContainer, Mr.KEY_DOWN, c => {
          new tv(c).equals(15) && Md.stop(c, !0);
        })), this.submenuDisposables.add(this.parentData.submenu.onDidCancel(() => {
          this.parentData.parent.focus(), this.cleanupExistingSubmenu(!0);
        })), this.parentData.submenu.focus(t), this.mysubmenu = this.parentData.submenu;
      }
    }
    updateAriaExpanded(t) {
      this.item && this.item?.setAttribute("aria-expanded", t);
    }
    applyStyle() {
      super.applyStyle();
      const e = this.element && this.element.classList.contains("focused") && this.menuStyle.selectionForegroundColor ? this.menuStyle.selectionForegroundColor : this.menuStyle.foregroundColor;
      this.submenuIndicator && (this.submenuIndicator.style.color = e ?? "");
    }
    dispose() {
      super.dispose(), this.hideScheduler.dispose(), this.mysubmenu && (this.mysubmenu.dispose(), this.mysubmenu = null), this.submenuContainer && (this.submenuContainer = void 0);
    }
  },
  bey = class extends Gve {
    constructor(t, e, n, i) {
      super(t, e, n), this.menuStyles = i;
    }
    render(t) {
      super.render(t), this.label && (this.label.style.borderBottomColor = this.menuStyles.separatorColor ? `${this.menuStyles.separatorColor}` : "");
    }
  };
function luu(t) {
  const e = ler,
    n = e.exec(t);
  if (!n) return t;
  const i = !n[1];
  return t.replace(e, i ? "$2$3" : "").trim();
}
function yey(t) {
  const e = eQd()[t.id];
  return `.codicon-${t.id}:before { content: '\\${e.toString(16)}'; }`;
}
function H3x(t, e) {
  let n = `
.monaco-menu {
	font-size: 13px;
	border-radius: 5px;
	min-width: 160px;
}

${yey(yt.menuSelection)}
${yey(yt.menuSubmenu)}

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
  if (e) {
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
    const i = t.scrollbarShadow;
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
    const r = t.scrollbarSliderBackground;
    r && (n += `
				.monaco-scrollable-element > .scrollbar > .slider {
					background: ${r};
				}
			`);
    const s = t.scrollbarSliderHoverBackground;
    s && (n += `
				.monaco-scrollable-element > .scrollbar > .slider:hover {
					background: ${s};
				}
			`);
    const o = t.scrollbarSliderActiveBackground;
    o && (n += `
				.monaco-scrollable-element > .scrollbar > .slider.active {
					background: ${o};
				}
			`);
  }
  return n;
}
gu(), ho(), Xn(), vs(), na(), qt(), Oa(), Ve(), Ri(), Da(), Lt(), Ns();