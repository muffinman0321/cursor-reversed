var Di = class extends ee {
    constructor(e, t, i = {}) {
      super(), this.options = i, this.elementDisposables = this._register(new q()), this._context = e || this, this._action = t, t instanceof _a && this._register(t.onDidChange(s => {
        this.element && this.handleActionChangeEvent(s);
      }));
    }
    get action() {
      return this._action;
    }
    handleActionChangeEvent(e) {
      e.enabled !== void 0 && this.updateEnabled(), e.checked !== void 0 && this.updateChecked(), e.class !== void 0 && this.updateClass(), e.label !== void 0 && (this.updateLabel(), this.updateTooltip()), e.tooltip !== void 0 && this.updateTooltip();
    }
    get actionRunner() {
      return this._actionRunner || (this._actionRunner = this._register(new Xd())), this._actionRunner;
    }
    set actionRunner(e) {
      this._actionRunner = e;
    }
    isEnabled() {
      return this._action.enabled;
    }
    setActionContext(e) {
      this._context = e;
    }
    render(e) {
      this.elementDisposables.clear();
      const t = this.element = e;
      this._register(qn.addTarget(e));
      const i = this.options && this.options.draggable;
      i && (e.draggable = !0, yn && this.elementDisposables.add(O(e, Y.DRAG_START, s => s.dataTransfer?.setData(qh.TEXT, this._action.label)))), this.elementDisposables.add(O(t, Ve.Tap, s => this.onClick(s, !0))), this.elementDisposables.add(O(t, Y.MOUSE_DOWN, s => {
        i || fe.stop(s, !0), this._action.enabled && s.button === 0 && t.classList.add("active");
      })), Pe && this.elementDisposables.add(O(t, Y.CONTEXT_MENU, s => {
        s.button === 0 && s.ctrlKey === !0 && this.onClick(s);
      })), this.elementDisposables.add(O(t, Y.CLICK, s => {
        fe.stop(s, !0), this.options && this.options.isMenu || this.onClick(s);
      })), this.elementDisposables.add(O(t, Y.DBLCLICK, s => {
        fe.stop(s, !0);
      })), [Y.MOUSE_UP, Y.MOUSE_OUT].forEach(s => {
        this.elementDisposables.add(O(t, s, n => {
          fe.stop(n), t.classList.remove("active");
        }));
      });
    }
    onClick(e, t = !1) {
      fe.stop(e, !0);
      const i = mn(this._context) ? this.options?.useEventAsContext ? e : {
        preserveFocus: t
      } : this._context;
      this.actionRunner.run(this._action, i);
    }
    focus() {
      this.element && (this.element.tabIndex = 0, this.element.focus(), this.element.classList.add("focused"));
    }
    isFocused() {
      return !!this.element?.classList.contains("focused");
    }
    blur() {
      this.element && (this.element.blur(), this.element.tabIndex = -1, this.element.classList.remove("focused"));
    }
    setFocusable(e) {
      this.element && (this.element.tabIndex = e ? 0 : -1);
    }
    get trapsArrowNavigation() {
      return !1;
    }
    updateEnabled() {}
    updateLabel() {}
    getClass() {
      return this.action.class;
    }
    getTooltip() {
      return this.action.tooltip;
    }
    updateTooltip() {
      if (!this.element) return;
      const e = this.getTooltip() ?? "";
      if (this.updateAriaLabel(), this.options.hoverDelegate?.showNativeHover) this.element.title = e;else if (!this.customHover && e !== "") {
        const t = this.options.hoverDelegate ?? Ji("element");
        this.customHover = this._store.add(ar().setupManagedHover(t, this.element, e));
      } else this.customHover && this.customHover.update(e);
    }
    updateAriaLabel() {
      if (this.element) {
        const e = this.getTooltip() ?? "";
        this.element.setAttribute("aria-label", e);
      }
    }
    updateClass() {}
    updateChecked() {}
    dispose() {
      this.element && (this.element.remove(), this.element = void 0), this._context = void 0, super.dispose();
    }
  },
  X2 = class extends Di {
    constructor(e, t, i) {
      super(e, t, i), this.options = i, this.options.icon = i.icon !== void 0 ? i.icon : !1, this.options.label = i.label !== void 0 ? i.label : !0, this.cssClass = "";
    }
    render(e) {
      super.render(e), C1(this.element);
      const t = document.createElement("a");
      if (t.classList.add("action-label"), t.setAttribute("role", this.getDefaultAriaRole()), this.label = t, this.element.appendChild(t), this.options.label && this.options.keybinding && !this.options.keybindingNotRenderedWithLabel) {
        const i = document.createElement("span");
        i.classList.add("keybinding"), i.textContent = this.options.keybinding, this.element.appendChild(i);
      }
      this.updateClass(), this.updateLabel(), this.updateTooltip(), this.updateEnabled(), this.updateChecked();
    }
    getDefaultAriaRole() {
      return this._action.id === dr.ID ? "presentation" : this.options.isMenu ? "menuitem" : this.options.isTabList ? "tab" : "button";
    }
    focus() {
      this.label && (this.label.tabIndex = 0, this.label.focus());
    }
    isFocused() {
      return !!this.label && this.label?.tabIndex === 0;
    }
    blur() {
      this.label && (this.label.tabIndex = -1);
    }
    setFocusable(e) {
      this.label && (this.label.tabIndex = e ? 0 : -1);
    }
    updateLabel() {
      this.options.label && this.label && (this.label.textContent = this.action.label);
    }
    getTooltip() {
      let e = null;
      return this.action.tooltip ? e = this.action.tooltip : this.action.label && (e = this.action.label, this.options.keybinding && (e = W(0, null, e, this.options.keybinding))), e ?? void 0;
    }
    updateClass() {
      this.cssClass && this.label && this.label.classList.remove(...this.cssClass.split(" ")), this.options.icon ? (this.cssClass = this.getClass(), this.label && (this.label.classList.add("codicon"), this.cssClass && this.label.classList.add(...this.cssClass.split(" "))), this.updateEnabled()) : this.label?.classList.remove("codicon");
    }
    updateEnabled() {
      this.action.enabled ? (this.label && (this.label.removeAttribute("aria-disabled"), this.label.classList.remove("disabled")), this.element?.classList.remove("disabled")) : (this.label && (this.label.setAttribute("aria-disabled", "true"), this.label.classList.add("disabled")), this.element?.classList.add("disabled"));
    }
    updateAriaLabel() {
      if (this.label) {
        const e = this.getTooltip() ?? "";
        this.label.setAttribute("aria-label", e);
      }
    }
    updateChecked() {
      this.label && (this.action.checked !== void 0 ? (this.label.classList.toggle("checked", this.action.checked), this.options.isTabList ? this.label.setAttribute("aria-selected", this.action.checked ? "true" : "false") : (this.label.setAttribute("aria-checked", this.action.checked ? "true" : "false"), this.label.setAttribute("role", "checkbox"))) : (this.label.classList.remove("checked"), this.label.removeAttribute(this.options.isTabList ? "aria-selected" : "aria-checked"), this.label.setAttribute("role", this.getDefaultAriaRole())));
    }
  },
  Qd = class extends ee {
    constructor(e, t = {}) {
      super(), this._actionRunnerDisposables = this._register(new q()), this.viewItemDisposables = this._register(new L1()), this.triggerKeyDown = !1, this.focusable = !0, this._onDidBlur = this._register(new L()), this.onDidBlur = this._onDidBlur.event, this._onDidCancel = this._register(new L({
        onWillAddFirstListener: () => this.cancelHasListener = !0
      })), this.onDidCancel = this._onDidCancel.event, this.cancelHasListener = !1, this._onDidRun = this._register(new L()), this.onDidRun = this._onDidRun.event, this._onWillRun = this._register(new L()), this.onWillRun = this._onWillRun.event, this.options = t, this._context = t.context ?? null, this._orientation = this.options.orientation ?? 0, this._triggerKeys = {
        keyDown: this.options.triggerKeys?.keyDown ?? !1,
        keys: this.options.triggerKeys?.keys ?? [3, 10]
      }, this._hoverDelegate = t.hoverDelegate ?? this._register($o()), this.options.actionRunner ? this._actionRunner = this.options.actionRunner : (this._actionRunner = new Xd(), this._actionRunnerDisposables.add(this._actionRunner)), this._actionRunnerDisposables.add(this._actionRunner.onDidRun(n => this._onDidRun.fire(n))), this._actionRunnerDisposables.add(this._actionRunner.onWillRun(n => this._onWillRun.fire(n))), this.viewItems = [], this.focusedItem = void 0, this.domNode = document.createElement("div"), this.domNode.className = "monaco-action-bar";
      let i, s;
      switch (this._orientation) {
        case 0:
          i = [15], s = [17];
          break;
        case 1:
          i = [16], s = [18], this.domNode.className += " vertical";
          break;
      }
      this._register(O(this.domNode, Y.KEY_DOWN, n => {
        const r = new Oe(n);
        let o = !0;
        const a = typeof this.focusedItem == "number" ? this.viewItems[this.focusedItem] : void 0;
        i && (r.equals(i[0]) || r.equals(i[1])) ? o = this.focusPrevious() : s && (r.equals(s[0]) || r.equals(s[1])) ? o = this.focusNext() : r.equals(9) && this.cancelHasListener ? this._onDidCancel.fire() : r.equals(14) ? o = this.focusFirst() : r.equals(13) ? o = this.focusLast() : r.equals(2) && a instanceof Di && a.trapsArrowNavigation ? o = this.focusNext(void 0, !0) : this.isTriggerKeyEvent(r) ? this._triggerKeys.keyDown ? this.doTrigger(r) : this.triggerKeyDown = !0 : o = !1, o && (r.preventDefault(), r.stopPropagation());
      })), this._register(O(this.domNode, Y.KEY_UP, n => {
        const r = new Oe(n);
        this.isTriggerKeyEvent(r) ? (!this._triggerKeys.keyDown && this.triggerKeyDown && (this.triggerKeyDown = !1, this.doTrigger(r)), r.preventDefault(), r.stopPropagation()) : (r.equals(2) || r.equals(1026) || r.equals(16) || r.equals(18) || r.equals(15) || r.equals(17)) && this.updateFocusedItem();
      })), this.focusTracker = this._register(ng(this.domNode)), this._register(this.focusTracker.onDidBlur(() => {
        (Qi() === this.domNode || !Zi(Qi(), this.domNode)) && (this._onDidBlur.fire(), this.previouslyFocusedItem = this.focusedItem, this.focusedItem = void 0, this.triggerKeyDown = !1);
      })), this._register(this.focusTracker.onDidFocus(() => this.updateFocusedItem())), this.actionsList = document.createElement("ul"), this.actionsList.className = "actions-container", this.options.highlightToggledItems && this.actionsList.classList.add("highlight-toggled"), this.actionsList.setAttribute("role", this.options.ariaRole || "toolbar"), this.options.ariaLabel && this.actionsList.setAttribute("aria-label", this.options.ariaLabel), this.domNode.appendChild(this.actionsList), e.appendChild(this.domNode);
    }
    refreshRole() {
      this.length() >= 1 ? this.actionsList.setAttribute("role", this.options.ariaRole || "toolbar") : this.actionsList.setAttribute("role", "presentation");
    }
    setAriaLabel(e) {
      e ? this.actionsList.setAttribute("aria-label", e) : this.actionsList.removeAttribute("aria-label");
    }
    setFocusable(e) {
      if (this.focusable = e, this.focusable) {
        const t = this.viewItems.find(i => i instanceof Di && i.isEnabled());
        t instanceof Di && t.setFocusable(!0);
      } else this.viewItems.forEach(t => {
        t instanceof Di && t.setFocusable(!1);
      });
    }
    isTriggerKeyEvent(e) {
      let t = !1;
      return this._triggerKeys.keys.forEach(i => {
        t = t || e.equals(i);
      }), t;
    }
    updateFocusedItem() {
      for (let e = 0; e < this.actionsList.children.length; e++) {
        const t = this.actionsList.children[e];
        if (Zi(Qi(), t)) {
          this.focusedItem = e, this.viewItems[this.focusedItem]?.showHover?.();
          break;
        }
      }
    }
    get context() {
      return this._context;
    }
    set context(e) {
      this._context = e, this.viewItems.forEach(t => t.setActionContext(e));
    }
    get actionRunner() {
      return this._actionRunner;
    }
    set actionRunner(e) {
      this._actionRunner = e, this._actionRunnerDisposables.clear(), this._actionRunnerDisposables.add(this._actionRunner.onDidRun(t => this._onDidRun.fire(t))), this._actionRunnerDisposables.add(this._actionRunner.onWillRun(t => this._onWillRun.fire(t))), this.viewItems.forEach(t => t.actionRunner = e);
    }
    getContainer() {
      return this.domNode;
    }
    hasAction(e) {
      return this.viewItems.findIndex(t => t.action.id === e.id) !== -1;
    }
    getAction(e) {
      if (typeof e == "number") return this.viewItems[e]?.action;
      if (Mt(e)) {
        for (; e.parentElement !== this.actionsList;) {
          if (!e.parentElement) return;
          e = e.parentElement;
        }
        for (let t = 0; t < this.actionsList.childNodes.length; t++) if (this.actionsList.childNodes[t] === e) return this.viewItems[t].action;
      }
    }
    push(e, t = {}) {
      const i = Array.isArray(e) ? e : [e];
      let s = Or(t.index) ? t.index : null;
      i.forEach(n => {
        const r = document.createElement("li");
        r.className = "action-item", r.setAttribute("role", "presentation");
        let o;
        const a = {
          hoverDelegate: this._hoverDelegate,
          ...t,
          isTabList: this.options.ariaRole === "tablist"
        };
        this.options.actionViewItemProvider && (o = this.options.actionViewItemProvider(n, a)), o || (o = new X2(this.context, n, a)), this.options.allowContextMenu || this.viewItemDisposables.set(o, O(r, Y.CONTEXT_MENU, c => {
          fe.stop(c, !0);
        })), o.actionRunner = this._actionRunner, o.setActionContext(this.context), o.render(r), this.focusable && o instanceof Di && this.viewItems.length === 0 && o.setFocusable(!0), s === null || s < 0 || s >= this.actionsList.children.length ? (this.actionsList.appendChild(r), this.viewItems.push(o)) : (this.actionsList.insertBefore(r, this.actionsList.children[s]), this.viewItems.splice(s, 0, o), s++);
      }), typeof this.focusedItem == "number" && this.focus(this.focusedItem), this.refreshRole();
    }
    getWidth(e) {
      if (e >= 0 && e < this.actionsList.children.length) {
        const t = this.actionsList.children.item(e);
        if (t) return t.clientWidth;
      }
      return 0;
    }
    getHeight(e) {
      if (e >= 0 && e < this.actionsList.children.length) {
        const t = this.actionsList.children.item(e);
        if (t) return t.clientHeight;
      }
      return 0;
    }
    pull(e) {
      e >= 0 && e < this.viewItems.length && (this.actionsList.childNodes[e].remove(), this.viewItemDisposables.deleteAndDispose(this.viewItems[e]), nt(this.viewItems.splice(e, 1)), this.refreshRole());
    }
    clear() {
      this.isEmpty() || (this.viewItems = nt(this.viewItems), this.viewItemDisposables.clearAndDisposeAll(), pi(this.actionsList), this.refreshRole());
    }
    length() {
      return this.viewItems.length;
    }
    isEmpty() {
      return this.viewItems.length === 0;
    }
    focus(e) {
      let t = !1,
        i;
      if (e === void 0 ? t = !0 : typeof e == "number" ? i = e : typeof e == "boolean" && (t = e), t && typeof this.focusedItem > "u") {
        const s = this.viewItems.findIndex(n => n.isEnabled());
        this.focusedItem = s === -1 ? void 0 : s, this.updateFocus(void 0, void 0, !0);
      } else i !== void 0 && (this.focusedItem = i), this.updateFocus(void 0, void 0, !0);
    }
    focusFirst() {
      return this.focusedItem = this.length() - 1, this.focusNext(!0);
    }
    focusLast() {
      return this.focusedItem = 0, this.focusPrevious(!0);
    }
    focusNext(e, t) {
      if (typeof this.focusedItem > "u") this.focusedItem = this.viewItems.length - 1;else if (this.viewItems.length <= 1) return !1;
      const i = this.focusedItem;
      let s;
      do {
        if (!e && this.options.preventLoopNavigation && this.focusedItem + 1 >= this.viewItems.length) return this.focusedItem = i, !1;
        this.focusedItem = (this.focusedItem + 1) % this.viewItems.length, s = this.viewItems[this.focusedItem];
      } while (this.focusedItem !== i && (this.options.focusOnlyEnabledItems && !s.isEnabled() || s.action.id === dr.ID));
      return this.updateFocus(void 0, void 0, t), !0;
    }
    focusPrevious(e) {
      if (typeof this.focusedItem > "u") this.focusedItem = 0;else if (this.viewItems.length <= 1) return !1;
      const t = this.focusedItem;
      let i;
      do {
        if (this.focusedItem = this.focusedItem - 1, this.focusedItem < 0) {
          if (!e && this.options.preventLoopNavigation) return this.focusedItem = t, !1;
          this.focusedItem = this.viewItems.length - 1;
        }
        i = this.viewItems[this.focusedItem];
      } while (this.focusedItem !== t && (this.options.focusOnlyEnabledItems && !i.isEnabled() || i.action.id === dr.ID));
      return this.updateFocus(!0), !0;
    }
    updateFocus(e, t, i = !1) {
      typeof this.focusedItem > "u" && this.actionsList.focus({
        preventScroll: t
      }), this.previouslyFocusedItem !== void 0 && this.previouslyFocusedItem !== this.focusedItem && this.viewItems[this.previouslyFocusedItem]?.blur();
      const s = this.focusedItem !== void 0 ? this.viewItems[this.focusedItem] : void 0;
      if (s) {
        let n = !0;
        Fr(s.focus) || (n = !1), this.options.focusOnlyEnabledItems && Fr(s.isEnabled) && !s.isEnabled() && (n = !1), s.action.id === dr.ID && (n = !1), n ? (i || this.previouslyFocusedItem !== this.focusedItem) && (s.focus(e), this.previouslyFocusedItem = this.focusedItem) : (this.actionsList.focus({
          preventScroll: t
        }), this.previouslyFocusedItem = void 0), n && s.showHover?.();
      }
    }
    doTrigger(e) {
      if (typeof this.focusedItem > "u") return;
      const t = this.viewItems[this.focusedItem];
      if (t instanceof Di) {
        const i = t._context === null || t._context === void 0 ? e : t._context;
        this.run(t._action, i);
      }
    }
    async run(e, t) {
      await this._actionRunner.run(e, t);
    }
    dispose() {
      this._context = void 0, this.viewItems = nt(this.viewItems), this.getContainer().remove(), super.dispose();
    }
  },
  Jd = {
    inputActiveOptionBorder: "#007ACC00",
    inputActiveOptionForeground: "#FFFFFF",
    inputActiveOptionBackground: "#0E639C50"
  },
  js = class extends _i {
    constructor(e) {
      super(), this._onChange = this._register(new L()), this.onChange = this._onChange.event, this._onKeyDown = this._register(new L()), this.onKeyDown = this._onKeyDown.event, this._opts = e, this._checked = this._opts.isChecked;
      const t = ["monaco-custom-toggle"];
      this._opts.icon && (this._icon = this._opts.icon, t.push(...we.asClassNameArray(this._icon))), this._opts.actionClassName && t.push(...this._opts.actionClassName.split(" ")), this._checked && t.push("checked"), this.domNode = document.createElement("div"), this._hover = this._register(ar().setupManagedHover(e.hoverDelegate ?? Ji("mouse"), this.domNode, this._opts.title)), this.domNode.classList.add(...t), this._opts.notFocusable || (this.domNode.tabIndex = 0), this.domNode.setAttribute("role", "checkbox"), this.domNode.setAttribute("aria-checked", String(this._checked)), this.domNode.setAttribute("aria-label", this._opts.title), this.applyStyles(), this.onclick(this.domNode, i => {
        this.enabled && (this.checked = !this._checked, this._onChange.fire(!1), i.preventDefault());
      }), this._register(this.ignoreGesture(this.domNode)), this.onkeydown(this.domNode, i => {
        if (i.keyCode === 10 || i.keyCode === 3) {
          this.checked = !this._checked, this._onChange.fire(!0), i.preventDefault(), i.stopPropagation();
          return;
        }
        this._onKeyDown.fire(i);
      });
    }
    get enabled() {
      return this.domNode.getAttribute("aria-disabled") !== "true";
    }
    focus() {
      this.domNode.focus();
    }
    get checked() {
      return this._checked;
    }
    set checked(e) {
      this._checked = e, this.domNode.setAttribute("aria-checked", String(this._checked)), this.domNode.classList.toggle("checked", this._checked), this.applyStyles();
    }
    setIcon(e) {
      this._icon && this.domNode.classList.remove(...we.asClassNameArray(this._icon)), this._icon = e, this._icon && this.domNode.classList.add(...we.asClassNameArray(this._icon));
    }
    width() {
      return 22;
    }
    applyStyles() {
      this.domNode && (this.domNode.style.borderColor = this._checked && this._opts.inputActiveOptionBorder || "", this.domNode.style.color = this._checked && this._opts.inputActiveOptionForeground || "inherit", this.domNode.style.backgroundColor = this._checked && this._opts.inputActiveOptionBackground || "");
    }
    enable() {
      this.domNode.setAttribute("aria-disabled", String(!1));
    }
    disable() {
      this.domNode.setAttribute("aria-disabled", String(!0));
    }
    setTitle(e) {
      this._hover.update(e), this.domNode.setAttribute("aria-label", e);
    }
    set visible(e) {
      this.domNode.style.display = e ? "" : "none";
    }
    get visible() {
      return this.domNode.style.display !== "none";
    }
  },
  Z2 = class Uu extends _i {
    constructor(t, i, s) {
      super(), this.title = t, this.isChecked = i, this._onChange = this._register(new L()), this.onChange = this._onChange.event, this.checkbox = this._register(new js({
        title: this.title,
        isChecked: this.isChecked,
        icon: be.check,
        actionClassName: Uu.CLASS_NAME,
        ...Jd
      })), this.domNode = this.checkbox.domNode, this.styles = s, this.applyStyles(), this._register(this.checkbox.onChange(n => {
        this.applyStyles(), this._onChange.fire(n);
      }));
    }
    get checked() {
      return this.checkbox.checked;
    }
    get enabled() {
      return this.checkbox.enabled;
    }
    set checked(t) {
      this.checkbox.checked = t, this.applyStyles();
    }
    focus() {
      this.domNode.focus();
    }
    hasFocus() {
      return Is(this.domNode);
    }
    enable() {
      this.checkbox.enable();
    }
    disable() {
      this.checkbox.disable();
    }
    applyStyles() {
      this.domNode.style.color = this.styles.checkboxForeground || "", this.domNode.style.backgroundColor = this.styles.checkboxBackground || "", this.domNode.style.borderColor = this.styles.checkboxBorder || "";
    }
  };
Z2.CLASS_NAME = "monaco-checkbox";