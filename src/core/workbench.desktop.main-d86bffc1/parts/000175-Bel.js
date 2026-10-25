function Bel(e, t) {
  return e.text === t.text && e.detail === t.detail && e.decoratorRight === t.decoratorRight && e.description === t.description && e.descriptionIsMarkdown === t.descriptionIsMarkdown && e.descriptionMarkdownActionHandler === t.descriptionMarkdownActionHandler && e.isDisabled === t.isDisabled;
}
var g6e,
  vXe = W({
    "selectBox.js"() {
      "use strict";

      I(), uzg(), dzg(), QO(), qn(), hzg(), g6e = class extends mR {
        constructor(e, t, n, i, r) {
          super(), Di && !r?.useCustomDrawn ? this.selectBoxDelegate = new Fel(e, t, i, r) : this.selectBoxDelegate = new Oel(e, t, n, i, r), this._register(this.selectBoxDelegate);
        }
        get onDidSelect() {
          return this.selectBoxDelegate.onDidSelect;
        }
        setOptions(e, t) {
          this.selectBoxDelegate.setOptions(e, t);
        }
        select(e) {
          this.selectBoxDelegate.select(e);
        }
        setAriaLabel(e) {
          this.selectBoxDelegate.setAriaLabel(e);
        }
        focus() {
          this.selectBoxDelegate.focus();
        }
        blur() {
          this.selectBoxDelegate.blur();
        }
        setFocusable(e) {
          this.selectBoxDelegate.setFocusable(e);
        }
        setEnabled(e) {
          this.selectBoxDelegate.setEnabled(e);
        }
        render(e) {
          this.selectBoxDelegate.render(e);
        }
      };
    }
  }),
  Uel = W({
    "actionbar.css"() {}
  }),
  YP,
  TM,
  MSn,
  OE = W({
    "actionViewItems.js"() {
      "use strict";

      I(), e_(), BY(), Jt(), xI(), Ff(), vXe(), zo(), we(), qn(), Ir(), Uel(), ut(), BU(), YP = class extends Ee {
        constructor(e, t, n = {}) {
          super(), this.options = n, this.elementDisposables = this._register(new We()), this._context = e || this, this._action = t, t instanceof dr && this._register(t.onDidChange(i => {
            this.element && this.handleActionChangeEvent(i);
          }));
        }
        get action() {
          return this._action;
        }
        handleActionChangeEvent(e) {
          e.enabled !== void 0 && this.updateEnabled(), e.checked !== void 0 && this.updateChecked(), e.class !== void 0 && this.updateClass(), e.label !== void 0 && (this.updateLabel(), this.updateTooltip()), e.tooltip !== void 0 && this.updateTooltip();
        }
        get actionRunner() {
          return this._actionRunner || (this._actionRunner = this._register(new fA())), this._actionRunner;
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
          this._register(ZT.addTarget(e));
          const n = this.options && this.options.draggable;
          n && (e.draggable = !0, w5 && this.elementDisposables.add(Yt(e, On.DRAG_START, i => i.dataTransfer?.setData(CM.TEXT, this._action.label)))), this.elementDisposables.add(Yt(t, sv.Tap, i => this.onClick(i, !0))), this.elementDisposables.add(Yt(t, On.MOUSE_DOWN, i => {
            n || Xc.stop(i, !0), this._action.enabled && i.button === 0 && t.classList.add("active");
          })), Di && this.elementDisposables.add(Yt(t, On.CONTEXT_MENU, i => {
            i.button === 0 && i.ctrlKey === !0 && this.onClick(i);
          })), this.elementDisposables.add(Yt(t, On.CLICK, i => {
            Xc.stop(i, !0), this.options && this.options.isMenu || this.onClick(i);
          })), this.elementDisposables.add(Yt(t, On.DBLCLICK, i => {
            Xc.stop(i, !0);
          })), [On.MOUSE_UP, On.MOUSE_OUT].forEach(i => {
            this.elementDisposables.add(Yt(t, i, r => {
              Xc.stop(r), t.classList.remove("active");
            }));
          });
        }
        onClick(e, t = !1) {
          Xc.stop(e, !0);
          const n = wf(this._context) ? this.options?.useEventAsContext ? e : {
            preserveFocus: t
          } : this._context;
          this.actionRunner.run(this._action, n);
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
            const t = this.options.hoverDelegate ?? dh("element");
            this.customHover = this._store.add(tF().setupManagedHover(t, this.element, e));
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
      }, TM = class extends YP {
        constructor(e, t, n) {
          super(e, t, n), this.options = n, this.options.icon = n.icon !== void 0 ? n.icon : !1, this.options.label = n.label !== void 0 ? n.label : !0, this.cssClass = "";
        }
        render(e) {
          super.render(e), Pm(this.element);
          const t = document.createElement("a");
          if (t.classList.add("action-label"), t.setAttribute("role", this.getDefaultAriaRole()), this.label = t, this.element.appendChild(t), this.options.label && this.options.keybinding && !this.options.keybindingNotRenderedWithLabel) {
            const n = document.createElement("span");
            n.classList.add("keybinding"), n.textContent = this.options.keybinding, this.element.appendChild(n);
          }
          this.updateClass(), this.updateLabel(), this.updateTooltip(), this.updateEnabled(), this.updateChecked();
        }
        getDefaultAriaRole() {
          return this._action.id === Jc.ID ? "presentation" : this.options.isMenu ? "menuitem" : this.options.isTabList ? "tab" : "button";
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
          return this.action.tooltip ? e = this.action.tooltip : this.action.label && (e = this.action.label, this.options.keybinding && (e = k(0, null, e, this.options.keybinding))), e ?? void 0;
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
      }, MSn = class extends YP {
        constructor(e, t, n, i, r, s, o) {
          super(e, t), this.selectBox = new g6e(n, i, r, s, o), this.selectBox.setFocusable(!1), this._register(this.selectBox), this.registerListeners();
        }
        setOptions(e, t) {
          this.selectBox.setOptions(e, t);
        }
        select(e) {
          this.selectBox.select(e);
        }
        registerListeners() {
          this._register(this.selectBox.onDidSelect(e => this.runAction(e.selected, e.index)));
        }
        runAction(e, t) {
          this.actionRunner.run(this._action, this.getActionContext(e, t));
        }
        getActionContext(e, t) {
          return e;
        }
        setFocusable(e) {
          this.selectBox.setFocusable(e);
        }
        focus() {
          this.selectBox?.focus();
        }
        blur() {
          this.selectBox?.blur();
        }
        render(e) {
          this.selectBox.render(e);
        }
      };
    }
  });
function OV(e) {
  if (!e.length) return e;
  let t = -1;
  for (let i = 0; i < e.length; i++) if (e[i].id !== Jc.ID) {
    t = i;
    break;
  }
  if (t === -1) return [];
  e = e.slice(t);
  for (let i = e.length - 1; i >= 0 && e[i].id === Jc.ID; i--) e.splice(i, 1);
  let n = !1;
  for (let i = e.length - 1; i >= 0; i--) {
    const r = e[i].id === Jc.ID;
    r && !n ? e.splice(i, 1) : r ? r && (n = !1) : n = !0;
  }
  return e;
}
var p1,
  pm,
  tg = W({
    "actionbar.js"() {
      "use strict";

      I(), Jt(), jg(), OE(), Ff(), zo(), Ct(), we(), Ir(), Uel(), p1 = (e => (e[e.HORIZONTAL = 0] = "HORIZONTAL", e[e.VERTICAL = 1] = "VERTICAL", e))(p1 || {}), pm = class extends Ee {
        constructor(e, t = {}) {
          super(), this._actionRunnerDisposables = this._register(new We()), this.viewItemDisposables = this._register(new fo()), this.triggerKeyDown = !1, this.focusable = !0, this._onDidBlur = this._register(new be()), this.onDidBlur = this._onDidBlur.event, this._onDidCancel = this._register(new be({
            onWillAddFirstListener: () => this.cancelHasListener = !0
          })), this.onDidCancel = this._onDidCancel.event, this.cancelHasListener = !1, this._onDidRun = this._register(new be()), this.onDidRun = this._onDidRun.event, this._onWillRun = this._register(new be()), this.onWillRun = this._onWillRun.event, this.options = t, this._context = t.context ?? null, this._orientation = this.options.orientation ?? 0, this._triggerKeys = {
            keyDown: this.options.triggerKeys?.keyDown ?? !1,
            keys: this.options.triggerKeys?.keys ?? [3, 10]
          }, this._hoverDelegate = t.hoverDelegate ?? this._register(PV()), this.options.actionRunner ? this._actionRunner = this.options.actionRunner : (this._actionRunner = new fA(), this._actionRunnerDisposables.add(this._actionRunner)), this._actionRunnerDisposables.add(this._actionRunner.onDidRun(r => this._onDidRun.fire(r))), this._actionRunnerDisposables.add(this._actionRunner.onWillRun(r => this._onWillRun.fire(r))), this.viewItems = [], this.focusedItem = void 0, this.domNode = document.createElement("div"), this.domNode.className = "monaco-action-bar";
          let n, i;
          switch (this._orientation) {
            case 0:
              n = [15], i = [17];
              break;
            case 1:
              n = [16], i = [18], this.domNode.className += " vertical";
              break;
          }
          this._register(Yt(this.domNode, On.KEY_DOWN, r => {
            const s = new Cu(r);
            let o = !0;
            const a = typeof this.focusedItem == "number" ? this.viewItems[this.focusedItem] : void 0;
            n && (s.equals(n[0]) || s.equals(n[1])) ? o = this.focusPrevious() : i && (s.equals(i[0]) || s.equals(i[1])) ? o = this.focusNext() : s.equals(9) && this.cancelHasListener ? this._onDidCancel.fire() : s.equals(14) ? o = this.focusFirst() : s.equals(13) ? o = this.focusLast() : s.equals(2) && a instanceof YP && a.trapsArrowNavigation ? o = this.focusNext(void 0, !0) : this.isTriggerKeyEvent(s) ? this._triggerKeys.keyDown ? this.doTrigger(s) : this.triggerKeyDown = !0 : o = !1, o && (s.preventDefault(), s.stopPropagation());
          })), this._register(Yt(this.domNode, On.KEY_UP, r => {
            const s = new Cu(r);
            this.isTriggerKeyEvent(s) ? (!this._triggerKeys.keyDown && this.triggerKeyDown && (this.triggerKeyDown = !1, this.doTrigger(s)), s.preventDefault(), s.stopPropagation()) : (s.equals(2) || s.equals(1026) || s.equals(16) || s.equals(18) || s.equals(15) || s.equals(17)) && this.updateFocusedItem();
          })), this.focusTracker = this._register(uw(this.domNode)), this._register(this.focusTracker.onDidBlur(() => {
            (mS() === this.domNode || !lw(mS(), this.domNode)) && (this._onDidBlur.fire(), this.previouslyFocusedItem = this.focusedItem, this.focusedItem = void 0, this.triggerKeyDown = !1);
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
            const t = this.viewItems.find(n => n instanceof YP && n.isEnabled());
            t instanceof YP && t.setFocusable(!0);
          } else this.viewItems.forEach(t => {
            t instanceof YP && t.setFocusable(!1);
          });
        }
        isTriggerKeyEvent(e) {
          let t = !1;
          return this._triggerKeys.keys.forEach(n => {
            t = t || e.equals(n);
          }), t;
        }
        updateFocusedItem() {
          for (let e = 0; e < this.actionsList.children.length; e++) {
            const t = this.actionsList.children[e];
            if (lw(mS(), t)) {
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
          if (cu(e)) {
            for (; e.parentElement !== this.actionsList;) {
              if (!e.parentElement) return;
              e = e.parentElement;
            }
            for (let t = 0; t < this.actionsList.childNodes.length; t++) if (this.actionsList.childNodes[t] === e) return this.viewItems[t].action;
          }
        }
        push(e, t = {}) {
          const n = Array.isArray(e) ? e : [e];
          let i = R0(t.index) ? t.index : null;
          n.forEach(r => {
            const s = document.createElement("li");
            s.className = "action-item", s.setAttribute("role", "presentation");
            let o;
            const a = {
              hoverDelegate: this._hoverDelegate,
              ...t,
              isTabList: this.options.ariaRole === "tablist"
            };
            this.options.actionViewItemProvider && (o = this.options.actionViewItemProvider(r, a)), o || (o = new TM(this.context, r, a)), this.options.allowContextMenu || this.viewItemDisposables.set(o, Yt(s, On.CONTEXT_MENU, c => {
              Xc.stop(c, !0);
            })), o.actionRunner = this._actionRunner, o.setActionContext(this.context), o.render(s), this.focusable && o instanceof YP && this.viewItems.length === 0 && o.setFocusable(!0), i === null || i < 0 || i >= this.actionsList.children.length ? (this.actionsList.appendChild(s), this.viewItems.push(o)) : (this.actionsList.insertBefore(s, this.actionsList.children[i]), this.viewItems.splice(i, 0, o), i++);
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
          e >= 0 && e < this.viewItems.length && (this.actionsList.childNodes[e].remove(), this.viewItemDisposables.deleteAndDispose(this.viewItems[e]), Oo(this.viewItems.splice(e, 1)), this.refreshRole());
        }
        clear() {
          this.isEmpty() || (this.viewItems = Oo(this.viewItems), this.viewItemDisposables.clearAndDisposeAll(), Hd(this.actionsList), this.refreshRole());
        }
        length() {
          return this.viewItems.length;
        }
        isEmpty() {
          return this.viewItems.length === 0;
        }
        focus(e) {
          let t = !1,
            n;
          if (e === void 0 ? t = !0 : typeof e == "number" ? n = e : typeof e == "boolean" && (t = e), t && typeof this.focusedItem > "u") {
            const i = this.viewItems.findIndex(r => r.isEnabled());
            this.focusedItem = i === -1 ? void 0 : i, this.updateFocus(void 0, void 0, !0);
          } else n !== void 0 && (this.focusedItem = n), this.updateFocus(void 0, void 0, !0);
        }
        focusFirst() {
          return this.focusedItem = this.length() - 1, this.focusNext(!0);
        }
        focusLast() {
          return this.focusedItem = 0, this.focusPrevious(!0);
        }
        focusNext(e, t) {
          if (typeof this.focusedItem > "u") this.focusedItem = this.viewItems.length - 1;else if (this.viewItems.length <= 1) return !1;
          const n = this.focusedItem;
          let i;
          do {
            if (!e && this.options.preventLoopNavigation && this.focusedItem + 1 >= this.viewItems.length) return this.focusedItem = n, !1;
            this.focusedItem = (this.focusedItem + 1) % this.viewItems.length, i = this.viewItems[this.focusedItem];
          } while (this.focusedItem !== n && (this.options.focusOnlyEnabledItems && !i.isEnabled() || i.action.id === Jc.ID));
          return this.updateFocus(void 0, void 0, t), !0;
        }
        focusPrevious(e) {
          if (typeof this.focusedItem > "u") this.focusedItem = 0;else if (this.viewItems.length <= 1) return !1;
          const t = this.focusedItem;
          let n;
          do {
            if (this.focusedItem = this.focusedItem - 1, this.focusedItem < 0) {
              if (!e && this.options.preventLoopNavigation) return this.focusedItem = t, !1;
              this.focusedItem = this.viewItems.length - 1;
            }
            n = this.viewItems[this.focusedItem];
          } while (this.focusedItem !== t && (this.options.focusOnlyEnabledItems && !n.isEnabled() || n.action.id === Jc.ID));
          return this.updateFocus(!0), !0;
        }
        updateFocus(e, t, n = !1) {
          typeof this.focusedItem > "u" && this.actionsList.focus({
            preventScroll: t
          }), this.previouslyFocusedItem !== void 0 && this.previouslyFocusedItem !== this.focusedItem && this.viewItems[this.previouslyFocusedItem]?.blur();
          const i = this.focusedItem !== void 0 ? this.viewItems[this.focusedItem] : void 0;
          if (i) {
            let r = !0;
            FKe(i.focus) || (r = !1), this.options.focusOnlyEnabledItems && FKe(i.isEnabled) && !i.isEnabled() && (r = !1), i.action.id === Jc.ID && (r = !1), r ? (n || this.previouslyFocusedItem !== this.focusedItem) && (i.focus(e), this.previouslyFocusedItem = this.focusedItem) : (this.actionsList.focus({
              preventScroll: t
            }), this.previouslyFocusedItem = void 0), r && i.showHover?.();
          }
        }
        doTrigger(e) {
          if (typeof this.focusedItem > "u") return;
          const t = this.viewItems[this.focusedItem];
          if (t instanceof YP) {
            const n = t._context === null || t._context === void 0 ? e : t._context;
            this.run(t._action, n);
          }
        }
        async run(e, t) {
          await this._actionRunner.run(e, t);
        }
        dispose() {
          this._context = void 0, this.viewItems = Oo(this.viewItems), this.getContainer().remove(), super.dispose();
        }
      };
    }
  });
function pzg(e, t, n, i) {
  if (e.length === 0) return t;
  if (t.length === 0) return e;
  const r = [];
  let s = 0,
    o = 0;
  for (; s < e.length && o < t.length;) {
    const a = e[s],
      c = t[o],
      l = n(a),
      u = n(c);
    l < u ? (r.push(a), s++) : l > u ? (r.push(c), o++) : (r.push(i(a, c)), s++, o++);
  }
  for (; s < e.length;) r.push(e[s]), s++;
  for (; o < t.length;) r.push(t[o]), o++;
  return r;
}
function W0i(e, t) {
  const n = new We(),
    i = e.createDecorationsCollection();
  return n.add(m9e({
    debugName: () => `Apply decorations from ${t.debugName}`
  }, r => {
    const s = t.read(r);
    i.set(s);
  })), n.add({
    dispose: () => {
      i.clear();
    }
  }), n;
}
function DSn(e, t) {
  return e.appendChild(t), en(() => {
    t.remove();
  });
}
function mzg(e, t) {
  return e.prepend(t), en(() => {
    t.remove();
  });
}
function $el(e, t, n) {
  let i = t.get(),
    r = i,
    s = i;
  const o = Qo("animatedValue", i);
  let a = -1;
  const c = 300;
  let l;
  n.add(h3t({
    createEmptyChangeSummary: () => ({
      animate: !1
    }),
    handleChange: (h, p) => (h.didChange(t) && (p.animate = p.animate || h.change), !0)
  }, (h, p) => {
    l !== void 0 && (e.cancelAnimationFrame(l), l = void 0), r = s, i = t.read(h), a = Date.now() - (p.animate ? 0 : c), u();
  }));
  function u() {
    const h = Date.now() - a;
    s = Math.floor(gzg(h, r, i - r, c)), h < c ? l = e.requestAnimationFrame(u) : s = i, o.set(s, void 0);
  }
  return o;
}
function gzg(e, t, n, i) {
  return e === i ? t + n : n * (-Math.pow(2, -10 * e / i) + 1) + t;
}
function _Xe(e, t) {
  return Kc(n => {
    for (let [i, r] of Object.entries(t)) r && typeof r == "object" && "read" in r && (r = r.read(n)), typeof r == "number" && (r = `${r}px`), i = i.replace(/[A-Z]/g, s => "-" + s.toLowerCase()), e.style[i] = r;
  });
}
function G0i(e, t, n, i) {
  const r = new We(),
    s = [];
  return r.add(aw((o, a) => {
    const c = t.read(o),
      l = new Map(),
      u = new Map();
    n && n(!0), e.changeViewZones(h => {
      for (const p of s) h.removeZone(p), i?.delete(p);
      s.length = 0;
      for (const p of c) {
        const g = h.addZone(p);
        p.setZoneId && p.setZoneId(g), s.push(g), i?.add(g), l.set(p, g);
      }
    }), n && n(!1), a.add(h3t({
      createEmptyChangeSummary() {
        return {
          zoneIds: []
        };
      },
      handleChange(h, p) {
        const g = u.get(h.changedObservable);
        return g !== void 0 && p.zoneIds.push(g), !0;
      }
    }, (h, p) => {
      for (const g of c) g.onChange && (u.set(g.onChange, l.get(g)), g.onChange.read(h));
      n && n(!0), e.changeViewZones(g => {
        for (const f of p.zoneIds) g.layoutZone(f);
      }), n && n(!1);
    }));
  })), r.add({
    dispose() {
      n && n(!0), e.changeViewZones(o => {
        for (const a of s) o.removeZone(a);
      }), i?.clear(), n && n(!1);
    }
  }), r;
}
function Hel(e, t) {
  const n = Ure(t, r => r.original.startLineNumber <= e.lineNumber);
  if (!n) return _t.fromPositions(e);
  if (n.original.endLineNumberExclusive <= e.lineNumber) {
    const r = e.lineNumber - n.original.endLineNumberExclusive + n.modified.endLineNumberExclusive;
    return _t.fromPositions(new Yn(r, e.column));
  }
  if (!n.innerChanges) return _t.fromPositions(new Yn(n.modified.startLineNumber, 1));
  const i = Ure(n.innerChanges, r => r.originalRange.getStartPosition().isBeforeOrEqual(e));
  if (!i) {
    const r = e.lineNumber - n.original.startLineNumber + n.modified.startLineNumber;
    return _t.fromPositions(new Yn(r, e.column));
  }
  if (i.originalRange.containsPosition(e)) return i.modifiedRange;
  {
    const r = fzg(i.originalRange.getEndPosition(), e);
    return _t.fromPositions(r.addToPosition(i.modifiedRange.getEndPosition()));
  }
}
function fzg(e, t) {
  return e.lineNumber === t.lineNumber ? new jP(0, t.column - e.column) : new jP(t.lineNumber - e.lineNumber, t.column - 1);
}
function vzg(e, t) {
  let n;
  return e.filter(i => {
    const r = t(i, n);
    return n = i, r;
  });
}
var pds,
  j0i,
  Xft,
  mds,
  Wel,
  Gel,
  Zft,
  V0i,
  jel,
  Rue = W({
    "utils.js"() {
      "use strict";

      I(), HT(), Lr(), we(), Ya(), UYc(), ya(), rr(), lve(), pds = class extends Ee {
        constructor(e, t) {
          super(), this._automaticLayout = !1, this.elementSizeObserver = this._register(new zcs(e, t)), this._width = Qo(this, this.elementSizeObserver.getWidth()), this._height = Qo(this, this.elementSizeObserver.getHeight()), this._register(this.elementSizeObserver.onDidChange(n => Gh(i => {
            this._width.set(this.elementSizeObserver.getWidth(), i), this._height.set(this.elementSizeObserver.getHeight(), i);
          })));
        }
        get width() {
          return this._width;
        }
        get height() {
          return this._height;
        }
        get automaticLayout() {
          return this._automaticLayout;
        }
        observe(e) {
          this.elementSizeObserver.observe(e);
        }
        setAutomaticLayout(e) {
          this._automaticLayout = e, e ? this.elementSizeObserver.startObserving() : this.elementSizeObserver.stopObserving();
        }
      }, j0i = class extends Ee {
        constructor(e, t, n) {
          super(), this._register(new Wel(e, n)), this._register(_Xe(n, {
            height: t.actualHeight,
            top: t.actualTop
          }));
        }
      }, Xft = class {
        constructor(e, t) {
          this._afterLineNumber = e, this.heightInPx = t, this.domNode = document.createElement("div"), this._actualTop = Qo(this, void 0), this._actualHeight = Qo(this, void 0), this.actualTop = this._actualTop, this.actualHeight = this._actualHeight, this.showInHiddenAreas = !0, this.onChange = this._afterLineNumber, this.onDomNodeTop = n => {
            this._actualTop.set(n, void 0);
          }, this.onComputedHeight = n => {
            this._actualHeight.set(n, void 0);
          };
        }
        get afterLineNumber() {
          return this._afterLineNumber.get();
        }
      }, mds = class SYm {
        constructor(t, n) {
          this._editor = t, this._domElement = n, this._overlayWidgetId = `managedOverlayWidget-${SYm._counter++}`, this._overlayWidget = {
            getId: () => this._overlayWidgetId,
            getDomNode: () => this._domElement,
            getPosition: () => null
          }, this._editor.addOverlayWidget(this._overlayWidget);
        }
        dispose() {
          this._editor.removeOverlayWidget(this._overlayWidget);
        }
      }, mds._counter = 0, Wel = mds, Gel = class extends So {
        dispose() {
          super.dispose(!0);
        }
      }, Zft = class {
        static create(e, t = void 0) {
          return new V0i(e, e, t);
        }
        static createWithDisposable(e, t, n = void 0) {
          const i = new We();
          return i.add(t), i.add(e), new V0i(e, i, n);
        }
        static createOfNonDisposable(e, t, n = void 0) {
          return new V0i(e, t, n);
        }
        [Symbol.dispose]() {
          this.dispose();
        }
      }, V0i = class extends Zft {
        constructor(e, t, n) {
          super(), this.object = e, this._disposable = t, this._debugOwner = n, this._refCount = 1, this._isDisposed = !1, this._owners = [], n && this._addOwner(n);
        }
        _addOwner(e) {
          e && this._owners.push(e);
        }
        createNewRef(e) {
          return this._refCount++, e && this._addOwner(e), new jel(this, e);
        }
        dispose() {
          this._isDisposed || (this._isDisposed = !0, this._decreaseRefCount(this._debugOwner));
        }
        _decreaseRefCount(e) {
          if (this._refCount--, this._refCount === 0 && this._disposable.dispose(), e) {
            const t = this._owners.indexOf(e);
            t !== -1 && this._owners.splice(t, 1);
          }
        }
      }, jel = class extends Zft {
        constructor(e, t) {
          super(), this._base = e, this._debugOwner = t, this._isDisposed = !1;
        }
        get object() {
          return this._base.object;
        }
        createNewRef(e) {
          return this._base.createNewRef(e);
        }
        dispose() {
          this._isDisposed || (this._isDisposed = !0, this._base._decreaseRefCount(this._debugOwner));
        }
      };
    }
  });
function q0i(e, t) {
  if (e.lineNumber === t.lineNumber && e.column === Number.MAX_SAFE_INTEGER) return _t.fromPositions(t, t);
  if (!e.isBeforeOrEqual(t)) throw new ld("start must be before end");
  return new _t(e.lineNumber, e.column, t.lineNumber, t.column);
}