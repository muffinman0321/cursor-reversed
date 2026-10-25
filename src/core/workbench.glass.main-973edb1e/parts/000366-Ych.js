function Ych(t, e) {
  return t.text === e.text && t.detail === e.detail && t.decoratorRight === e.decoratorRight && t.description === e.description && t.descriptionIsMarkdown === e.descriptionIsMarkdown && t.descriptionMarkdownActionHandler === e.descriptionMarkdownActionHandler && t.isDisabled === e.isDisabled;
}
var Xch,
  OJo = L({
    "selectBox.js"() {
      "use strict";

      E(), vg1(), _g1(), MY(), Ri(), bg1(), Xch = class extends S4 {
        constructor(t, e, n, i, r) {
          super(), vr && !r?.useCustomDrawn ? this.selectBoxDelegate = new Kch(t, e, i, r) : this.selectBoxDelegate = new Vch(t, e, n, i, r), this._register(this.selectBoxDelegate);
        }
        get onDidSelect() {
          return this.selectBoxDelegate.onDidSelect;
        }
        setOptions(t, e) {
          this.selectBoxDelegate.setOptions(t, e);
        }
        select(t) {
          this.selectBoxDelegate.select(t);
        }
        setAriaLabel(t) {
          this.selectBoxDelegate.setAriaLabel(t);
        }
        focus() {
          this.selectBoxDelegate.focus();
        }
        blur() {
          this.selectBoxDelegate.blur();
        }
        setFocusable(t) {
          this.selectBoxDelegate.setFocusable(t);
        }
        setEnabled(t) {
          this.selectBoxDelegate.setEnabled(t);
        }
        render(t) {
          this.selectBoxDelegate.render(t);
        }
      };
    }
  }),
  Qch = L({
    "actionbar.css"() {}
  }),
  Hj,
  Gve,
  FJo,
  xz = L({
    "actionViewItems.js"() {
      "use strict";

      E(), R_(), v0e(), qn(), lO(), lR(), OJo(), gu(), Ve(), Ri(), Eo(), Qch(), Lt(), RW(), Hj = class extends at {
        constructor(t, e, n = {}) {
          super(), this.options = n, this.elementDisposables = this._register(new Pt()), this._context = t || this, this._action = e, e instanceof rl && this._register(e.onDidChange(i => {
            this.element && this.handleActionChangeEvent(i);
          }));
        }
        get action() {
          return this._action;
        }
        handleActionChangeEvent(t) {
          t.enabled !== void 0 && this.updateEnabled(), t.checked !== void 0 && this.updateChecked(), t.class !== void 0 && this.updateClass(), t.label !== void 0 && (this.updateLabel(), this.updateTooltip()), t.tooltip !== void 0 && this.updateTooltip();
        }
        get actionRunner() {
          return this._actionRunner || (this._actionRunner = this._register(new EY())), this._actionRunner;
        }
        set actionRunner(t) {
          this._actionRunner = t;
        }
        isEnabled() {
          return this._action.enabled;
        }
        setActionContext(t) {
          this._context = t;
        }
        render(t) {
          this.elementDisposables.clear();
          const e = this.element = t;
          this._register(dM.addTarget(t));
          const n = this.options && this.options.draggable;
          n && (t.draggable = !0, I8 && this.elementDisposables.add(si(t, Mr.DRAG_START, i => i.dataTransfer?.setData(dF.TEXT, this._action.label)))), this.elementDisposables.add(si(e, m1.Tap, i => this.onClick(i, !0))), this.elementDisposables.add(si(e, Mr.MOUSE_DOWN, i => {
            n || Md.stop(i, !0), this._action.enabled && i.button === 0 && e.classList.add("active");
          })), vr && this.elementDisposables.add(si(e, Mr.CONTEXT_MENU, i => {
            i.button === 0 && i.ctrlKey === !0 && this.onClick(i);
          })), this.elementDisposables.add(si(e, Mr.CLICK, i => {
            Md.stop(i, !0), this.options && this.options.isMenu || this.onClick(i);
          })), this.elementDisposables.add(si(e, Mr.DBLCLICK, i => {
            Md.stop(i, !0);
          })), [Mr.MOUSE_UP, Mr.MOUSE_OUT].forEach(i => {
            this.elementDisposables.add(si(e, i, r => {
              Md.stop(r), e.classList.remove("active");
            }));
          });
        }
        onClick(t, e = !1) {
          Md.stop(t, !0);
          const n = G0(this._context) ? this.options?.useEventAsContext ? t : {
            preserveFocus: e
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
        setFocusable(t) {
          this.element && (this.element.tabIndex = t ? 0 : -1);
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
          const t = this.getTooltip() ?? "";
          if (this.updateAriaLabel(), this.options.hoverDelegate?.showNativeHover) this.element.title = t;else if (!this.customHover && t !== "") {
            const e = this.options.hoverDelegate ?? m2("element");
            this.customHover = this._store.add(lB().setupManagedHover(e, this.element, t));
          } else this.customHover && this.customHover.update(t);
        }
        updateAriaLabel() {
          if (this.element) {
            const t = this.getTooltip() ?? "";
            this.element.setAttribute("aria-label", t);
          }
        }
        updateClass() {}
        updateChecked() {}
        dispose() {
          this.element && (this.element.remove(), this.element = void 0), this._context = void 0, super.dispose();
        }
      }, Gve = class extends Hj {
        constructor(t, e, n) {
          super(t, e, n), this.options = n, this.options.icon = n.icon !== void 0 ? n.icon : !1, this.options.label = n.label !== void 0 ? n.label : !0, this.cssClass = "";
        }
        render(t) {
          super.render(t), Gv(this.element);
          const e = document.createElement("a");
          if (e.classList.add("action-label"), e.setAttribute("role", this.getDefaultAriaRole()), this.label = e, this.element.appendChild(e), this.options.label && this.options.keybinding && !this.options.keybindingNotRenderedWithLabel) {
            const n = document.createElement("span");
            n.classList.add("keybinding"), n.textContent = this.options.keybinding, this.element.appendChild(n);
          }
          this.updateClass(), this.updateLabel(), this.updateTooltip(), this.updateEnabled(), this.updateChecked();
        }
        getDefaultAriaRole() {
          return this._action.id === Qh.ID ? "presentation" : this.options.isMenu ? "menuitem" : this.options.isTabList ? "tab" : "button";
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
        setFocusable(t) {
          this.label && (this.label.tabIndex = t ? 0 : -1);
        }
        updateLabel() {
          this.options.label && this.label && (this.label.textContent = this.action.label);
        }
        getTooltip() {
          let t = null;
          return this.action.tooltip ? t = this.action.tooltip : this.action.label && (t = this.action.label, this.options.keybinding && (t = D(0, null, t, this.options.keybinding))), t ?? void 0;
        }
        updateClass() {
          this.cssClass && this.label && this.label.classList.remove(...this.cssClass.split(" ")), this.options.icon ? (this.cssClass = this.getClass(), this.label && (this.label.classList.add("codicon"), this.cssClass && this.label.classList.add(...this.cssClass.split(" "))), this.updateEnabled()) : this.label?.classList.remove("codicon");
        }
        updateEnabled() {
          this.action.enabled ? (this.label && (this.label.removeAttribute("aria-disabled"), this.label.classList.remove("disabled")), this.element?.classList.remove("disabled")) : (this.label && (this.label.setAttribute("aria-disabled", "true"), this.label.classList.add("disabled")), this.element?.classList.add("disabled"));
        }
        updateAriaLabel() {
          if (this.label) {
            const t = this.getTooltip() ?? "";
            this.label.setAttribute("aria-label", t);
          }
        }
        updateChecked() {
          this.label && (this.action.checked !== void 0 ? (this.label.classList.toggle("checked", this.action.checked), this.options.isTabList ? this.label.setAttribute("aria-selected", this.action.checked ? "true" : "false") : (this.label.setAttribute("aria-checked", this.action.checked ? "true" : "false"), this.label.setAttribute("role", "checkbox"))) : (this.label.classList.remove("checked"), this.label.removeAttribute(this.options.isTabList ? "aria-selected" : "aria-checked"), this.label.setAttribute("role", this.getDefaultAriaRole())));
        }
      }, FJo = class extends Hj {
        constructor(t, e, n, i, r, s, o) {
          super(t, e), this.selectBox = new Xch(n, i, r, s, o), this.selectBox.setFocusable(!1), this._register(this.selectBox), this.registerListeners();
        }
        setOptions(t, e) {
          this.selectBox.setOptions(t, e);
        }
        select(t) {
          this.selectBox.select(t);
        }
        registerListeners() {
          this._register(this.selectBox.onDidSelect(t => this.runAction(t.selected, t.index)));
        }
        runAction(t, e) {
          this.actionRunner.run(this._action, this.getActionContext(t, e));
        }
        getActionContext(t, e) {
          return t;
        }
        setFocusable(t) {
          this.selectBox.setFocusable(t);
        }
        focus() {
          this.selectBox?.focus();
        }
        blur() {
          this.selectBox?.blur();
        }
        render(t) {
          this.selectBox.render(t);
        }
      };
    }
  });
function phe(t) {
  if (!t.length) return t;
  let e = -1;
  for (let i = 0; i < t.length; i++) if (t[i].id !== Qh.ID) {
    e = i;
    break;
  }
  if (e === -1) return [];
  t = t.slice(e);
  for (let i = t.length - 1; i >= 0 && t[i].id === Qh.ID; i--) t.splice(i, 1);
  let n = !1;
  for (let i = t.length - 1; i >= 0; i--) {
    const r = t[i].id === Qh.ID;
    r && !n ? t.splice(i, 1) : r ? r && (n = !1) : n = !0;
  }
  return t;
}
var hM,
  cR,
  FT = L({
    "actionbar.js"() {
      "use strict";

      E(), qn(), iT(), xz(), lR(), gu(), qt(), Ve(), Eo(), Qch(), hM = (t => (t[t.HORIZONTAL = 0] = "HORIZONTAL", t[t.VERTICAL = 1] = "VERTICAL", t))(hM || {}), cR = class extends at {
        constructor(t, e = {}) {
          super(), this._actionRunnerDisposables = this._register(new Pt()), this.viewItemDisposables = this._register(new ua()), this.triggerKeyDown = !1, this.focusable = !0, this._onDidBlur = this._register(new Ze()), this.onDidBlur = this._onDidBlur.event, this._onDidCancel = this._register(new Ze({
            onWillAddFirstListener: () => this.cancelHasListener = !0
          })), this.onDidCancel = this._onDidCancel.event, this.cancelHasListener = !1, this._onDidRun = this._register(new Ze()), this.onDidRun = this._onDidRun.event, this._onWillRun = this._register(new Ze()), this.onWillRun = this._onWillRun.event, this.options = e, this._context = e.context ?? null, this._orientation = this.options.orientation ?? 0, this._triggerKeys = {
            keyDown: this.options.triggerKeys?.keyDown ?? !1,
            keys: this.options.triggerKeys?.keys ?? [3, 10]
          }, this._hoverDelegate = e.hoverDelegate ?? this._register(yHe()), this.options.actionRunner ? this._actionRunner = this.options.actionRunner : (this._actionRunner = new EY(), this._actionRunnerDisposables.add(this._actionRunner)), this._actionRunnerDisposables.add(this._actionRunner.onDidRun(r => this._onDidRun.fire(r))), this._actionRunnerDisposables.add(this._actionRunner.onWillRun(r => this._onWillRun.fire(r))), this.viewItems = [], this.focusedItem = void 0, this.domNode = document.createElement("div"), this.domNode.className = "monaco-action-bar";
          let n, i;
          switch (this._orientation) {
            case 0:
              n = [15], i = [17];
              break;
            case 1:
              n = [16], i = [18], this.domNode.className += " vertical";
              break;
          }
          this._register(si(this.domNode, Mr.KEY_DOWN, r => {
            const s = new tv(r);
            let o = !0;
            const a = typeof this.focusedItem == "number" ? this.viewItems[this.focusedItem] : void 0;
            n && (s.equals(n[0]) || s.equals(n[1])) ? o = this.focusPrevious() : i && (s.equals(i[0]) || s.equals(i[1])) ? o = this.focusNext() : s.equals(9) && this.cancelHasListener ? this._onDidCancel.fire() : s.equals(14) ? o = this.focusFirst() : s.equals(13) ? o = this.focusLast() : s.equals(2) && a instanceof Hj && a.trapsArrowNavigation ? o = this.focusNext(void 0, !0) : this.isTriggerKeyEvent(s) ? this._triggerKeys.keyDown ? this.doTrigger(s) : this.triggerKeyDown = !0 : o = !1, o && (s.preventDefault(), s.stopPropagation());
          })), this._register(si(this.domNode, Mr.KEY_UP, r => {
            const s = new tv(r);
            this.isTriggerKeyEvent(s) ? (!this._triggerKeys.keyDown && this.triggerKeyDown && (this.triggerKeyDown = !1, this.doTrigger(s)), s.preventDefault(), s.stopPropagation()) : (s.equals(2) || s.equals(1026) || s.equals(16) || s.equals(18) || s.equals(15) || s.equals(17)) && this.updateFocusedItem();
          })), this.focusTracker = this._register(U3(this.domNode)), this._register(this.focusTracker.onDidBlur(() => {
            (Y0() === this.domNode || !iI(Y0(), this.domNode)) && (this._onDidBlur.fire(), this.previouslyFocusedItem = this.focusedItem, this.focusedItem = void 0, this.triggerKeyDown = !1);
          })), this._register(this.focusTracker.onDidFocus(() => this.updateFocusedItem())), this.actionsList = document.createElement("ul"), this.actionsList.className = "actions-container", this.options.highlightToggledItems && this.actionsList.classList.add("highlight-toggled"), this.actionsList.setAttribute("role", this.options.ariaRole || "toolbar"), this.options.ariaLabel && this.actionsList.setAttribute("aria-label", this.options.ariaLabel), this.domNode.appendChild(this.actionsList), t.appendChild(this.domNode);
        }
        refreshRole() {
          this.length() >= 1 ? this.actionsList.setAttribute("role", this.options.ariaRole || "toolbar") : this.actionsList.setAttribute("role", "presentation");
        }
        setAriaLabel(t) {
          t ? this.actionsList.setAttribute("aria-label", t) : this.actionsList.removeAttribute("aria-label");
        }
        setFocusable(t) {
          if (this.focusable = t, this.focusable) {
            const e = this.viewItems.find(n => n instanceof Hj && n.isEnabled());
            e instanceof Hj && e.setFocusable(!0);
          } else this.viewItems.forEach(e => {
            e instanceof Hj && e.setFocusable(!1);
          });
        }
        isTriggerKeyEvent(t) {
          let e = !1;
          return this._triggerKeys.keys.forEach(n => {
            e = e || t.equals(n);
          }), e;
        }
        updateFocusedItem() {
          for (let t = 0; t < this.actionsList.children.length; t++) {
            const e = this.actionsList.children[t];
            if (iI(Y0(), e)) {
              this.focusedItem = t, this.viewItems[this.focusedItem]?.showHover?.();
              break;
            }
          }
        }
        get context() {
          return this._context;
        }
        set context(t) {
          this._context = t, this.viewItems.forEach(e => e.setActionContext(t));
        }
        get actionRunner() {
          return this._actionRunner;
        }
        set actionRunner(t) {
          this._actionRunner = t, this._actionRunnerDisposables.clear(), this._actionRunnerDisposables.add(this._actionRunner.onDidRun(e => this._onDidRun.fire(e))), this._actionRunnerDisposables.add(this._actionRunner.onWillRun(e => this._onWillRun.fire(e))), this.viewItems.forEach(e => e.actionRunner = t);
        }
        getContainer() {
          return this.domNode;
        }
        hasAction(t) {
          return this.viewItems.findIndex(e => e.action.id === t.id) !== -1;
        }
        getAction(t) {
          if (typeof t == "number") return this.viewItems[t]?.action;
          if (Vc(t)) {
            for (; t.parentElement !== this.actionsList;) {
              if (!t.parentElement) return;
              t = t.parentElement;
            }
            for (let e = 0; e < this.actionsList.childNodes.length; e++) if (this.actionsList.childNodes[e] === t) return this.viewItems[e].action;
          }
        }
        push(t, e = {}) {
          const n = Array.isArray(t) ? t : [t];
          let i = ZR(e.index) ? e.index : null;
          n.forEach(r => {
            const s = document.createElement("li");
            s.className = "action-item", s.setAttribute("role", "presentation");
            let o;
            const a = {
              hoverDelegate: this._hoverDelegate,
              ...e,
              isTabList: this.options.ariaRole === "tablist"
            };
            this.options.actionViewItemProvider && (o = this.options.actionViewItemProvider(r, a)), o || (o = new Gve(this.context, r, a)), this.options.allowContextMenu || this.viewItemDisposables.set(o, si(s, Mr.CONTEXT_MENU, l => {
              Md.stop(l, !0);
            })), o.actionRunner = this._actionRunner, o.setActionContext(this.context), o.render(s), this.focusable && o instanceof Hj && this.viewItems.length === 0 && o.setFocusable(!0), i === null || i < 0 || i >= this.actionsList.children.length ? (this.actionsList.appendChild(s), this.viewItems.push(o)) : (this.actionsList.insertBefore(s, this.actionsList.children[i]), this.viewItems.splice(i, 0, o), i++);
          }), typeof this.focusedItem == "number" && this.focus(this.focusedItem), this.refreshRole();
        }
        getWidth(t) {
          if (t >= 0 && t < this.actionsList.children.length) {
            const e = this.actionsList.children.item(t);
            if (e) return e.clientWidth;
          }
          return 0;
        }
        getHeight(t) {
          if (t >= 0 && t < this.actionsList.children.length) {
            const e = this.actionsList.children.item(t);
            if (e) return e.clientHeight;
          }
          return 0;
        }
        pull(t) {
          t >= 0 && t < this.viewItems.length && (this.actionsList.childNodes[t].remove(), this.viewItemDisposables.deleteAndDispose(this.viewItems[t]), Bc(this.viewItems.splice(t, 1)), this.refreshRole());
        }
        clear() {
          this.isEmpty() || (this.viewItems = Bc(this.viewItems), this.viewItemDisposables.clearAndDisposeAll(), ay(this.actionsList), this.refreshRole());
        }
        length() {
          return this.viewItems.length;
        }
        isEmpty() {
          return this.viewItems.length === 0;
        }
        focus(t) {
          let e = !1,
            n;
          if (t === void 0 ? e = !0 : typeof t == "number" ? n = t : typeof t == "boolean" && (e = t), e && typeof this.focusedItem > "u") {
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
        focusNext(t, e) {
          if (typeof this.focusedItem > "u") this.focusedItem = this.viewItems.length - 1;else if (this.viewItems.length <= 1) return !1;
          const n = this.focusedItem;
          let i;
          do {
            if (!t && this.options.preventLoopNavigation && this.focusedItem + 1 >= this.viewItems.length) return this.focusedItem = n, !1;
            this.focusedItem = (this.focusedItem + 1) % this.viewItems.length, i = this.viewItems[this.focusedItem];
          } while (this.focusedItem !== n && (this.options.focusOnlyEnabledItems && !i.isEnabled() || i.action.id === Qh.ID));
          return this.updateFocus(void 0, void 0, e), !0;
        }
        focusPrevious(t) {
          if (typeof this.focusedItem > "u") this.focusedItem = 0;else if (this.viewItems.length <= 1) return !1;
          const e = this.focusedItem;
          let n;
          do {
            if (this.focusedItem = this.focusedItem - 1, this.focusedItem < 0) {
              if (!t && this.options.preventLoopNavigation) return this.focusedItem = e, !1;
              this.focusedItem = this.viewItems.length - 1;
            }
            n = this.viewItems[this.focusedItem];
          } while (this.focusedItem !== e && (this.options.focusOnlyEnabledItems && !n.isEnabled() || n.action.id === Qh.ID));
          return this.updateFocus(!0), !0;
        }
        updateFocus(t, e, n = !1) {
          typeof this.focusedItem > "u" && this.actionsList.focus({
            preventScroll: e
          }), this.previouslyFocusedItem !== void 0 && this.previouslyFocusedItem !== this.focusedItem && this.viewItems[this.previouslyFocusedItem]?.blur();
          const i = this.focusedItem !== void 0 ? this.viewItems[this.focusedItem] : void 0;
          if (i) {
            let r = !0;
            z_t(i.focus) || (r = !1), this.options.focusOnlyEnabledItems && z_t(i.isEnabled) && !i.isEnabled() && (r = !1), i.action.id === Qh.ID && (r = !1), r ? (n || this.previouslyFocusedItem !== this.focusedItem) && (i.focus(t), this.previouslyFocusedItem = this.focusedItem) : (this.actionsList.focus({
              preventScroll: e
            }), this.previouslyFocusedItem = void 0), r && i.showHover?.();
          }
        }
        doTrigger(t) {
          if (typeof this.focusedItem > "u") return;
          const e = this.viewItems[this.focusedItem];
          if (e instanceof Hj) {
            const n = e._context === null || e._context === void 0 ? t : e._context;
            this.run(e._action, n);
          }
        }
        async run(t, e) {
          await this._actionRunner.run(t, e);
        }
        dispose() {
          this._context = void 0, this.viewItems = Bc(this.viewItems), this.getContainer().remove(), super.dispose();
        }
      };
    }
  });
function yg1(t, e, n, i) {
  if (t.length === 0) return e;
  if (e.length === 0) return t;
  const r = [];
  let s = 0,
    o = 0;
  for (; s < t.length && o < e.length;) {
    const a = t[s],
      l = e[o],
      c = n(a),
      u = n(l);
    c < u ? (r.push(a), s++) : c > u ? (r.push(l), o++) : (r.push(i(a, l)), s++, o++);
  }
  for (; s < t.length;) r.push(t[s]), s++;
  for (; o < e.length;) r.push(e[o]), o++;
  return r;
}
function r2r(t, e) {
  const n = new Pt(),
    i = t.createDecorationsCollection();
  return n.add(Pyt({
    debugName: () => `Apply decorations from ${e.debugName}`
  }, r => {
    const s = e.read(r);
    i.set(s);
  })), n.add({
    dispose: () => {
      i.clear();
    }
  }), n;
}
function Sci(t, e) {
  return t.appendChild(e), On(() => {
    e.remove();
  });
}
function Sg1(t, e) {
  return t.prepend(e), On(() => {
    e.remove();
  });
}
function Zch(t, e, n) {
  let i = e.get(),
    r = i,
    s = i;
  const o = Sc("animatedValue", i);
  let a = -1;
  const l = 300;
  let c;
  n.add(Rvn({
    createEmptyChangeSummary: () => ({
      animate: !1
    }),
    handleChange: (d, h) => (d.didChange(e) && (h.animate = h.animate || d.change), !0)
  }, (d, h) => {
    c !== void 0 && (t.cancelAnimationFrame(c), c = void 0), r = s, i = e.read(d), a = Date.now() - (h.animate ? 0 : l), u();
  }));
  function u() {
    const d = Date.now() - a;
    s = Math.floor(kg1(d, r, i - r, l)), d < l ? c = t.requestAnimationFrame(u) : s = i, o.set(s, void 0);
  }
  return o;
}
function kg1(t, e, n, i) {
  return t === i ? e + n : n * (-Math.pow(2, -10 * t / i) + 1) + e;
}
function G1t(t, e) {
  return eh(n => {
    for (let [i, r] of Object.entries(e)) r && typeof r == "object" && "read" in r && (r = r.read(n)), typeof r == "number" && (r = `${r}px`), i = i.replace(/[A-Z]/g, s => "-" + s.toLowerCase()), t.style[i] = r;
  });
}
function s2r(t, e, n, i) {
  const r = new Pt(),
    s = [];
  return r.add(BI((o, a) => {
    const l = e.read(o),
      c = new Map(),
      u = new Map();
    n && n(!0), t.changeViewZones(d => {
      for (const h of s) d.removeZone(h), i?.delete(h);
      s.length = 0;
      for (const h of l) {
        const p = d.addZone(h);
        h.setZoneId && h.setZoneId(p), s.push(p), i?.add(p), c.set(h, p);
      }
    }), n && n(!1), a.add(Rvn({
      createEmptyChangeSummary() {
        return {
          zoneIds: []
        };
      },
      handleChange(d, h) {
        const p = u.get(d.changedObservable);
        return p !== void 0 && h.zoneIds.push(p), !0;
      }
    }, (d, h) => {
      for (const p of l) p.onChange && (u.set(p.onChange, c.get(p)), p.onChange.read(d));
      n && n(!0), t.changeViewZones(p => {
        for (const f of h.zoneIds) p.layoutZone(f);
      }), n && n(!1);
    }));
  })), r.add({
    dispose() {
      n && n(!0), t.changeViewZones(o => {
        for (const a of s) o.removeZone(a);
      }), i?.clear(), n && n(!1);
    }
  }), r;
}
function Jch(t, e) {
  const n = rAe(e, r => r.original.startLineNumber <= t.lineNumber);
  if (!n) return zt.fromPositions(t);
  if (n.original.endLineNumberExclusive <= t.lineNumber) {
    const r = t.lineNumber - n.original.endLineNumberExclusive + n.modified.endLineNumberExclusive;
    return zt.fromPositions(new rr(r, t.column));
  }
  if (!n.innerChanges) return zt.fromPositions(new rr(n.modified.startLineNumber, 1));
  const i = rAe(n.innerChanges, r => r.originalRange.getStartPosition().isBeforeOrEqual(t));
  if (!i) {
    const r = t.lineNumber - n.original.startLineNumber + n.modified.startLineNumber;
    return zt.fromPositions(new rr(r, t.column));
  }
  if (i.originalRange.containsPosition(t)) return i.modifiedRange;
  {
    const r = wg1(i.originalRange.getEndPosition(), t);
    return zt.fromPositions(r.addToPosition(i.modifiedRange.getEndPosition()));
  }
}
function wg1(t, e) {
  return t.lineNumber === e.lineNumber ? new N6(0, e.column - t.column) : new N6(e.lineNumber - t.lineNumber, e.column - 1);
}
function Cg1(t, e) {
  let n;
  return t.filter(i => {
    const r = e(i, n);
    return n = i, r;
  });
}
var BJo,
  o2r,
  _8t,
  UJo,
  euh,
  tuh,
  b8t,
  a2r,
  nuh,
  y0e = L({
    "utils.js"() {
      "use strict";

      E(), p4(), fo(), Ve(), Qc(), GAr(), qc(), Js(), tRe(), BJo = class extends at {
        constructor(t, e) {
          super(), this._automaticLayout = !1, this.elementSizeObserver = this._register(new WAr(t, e)), this._width = Sc(this, this.elementSizeObserver.getWidth()), this._height = Sc(this, this.elementSizeObserver.getHeight()), this._register(this.elementSizeObserver.onDidChange(n => vf(i => {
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
        observe(t) {
          this.elementSizeObserver.observe(t);
        }
        setAutomaticLayout(t) {
          this._automaticLayout = t, t ? this.elementSizeObserver.startObserving() : this.elementSizeObserver.stopObserving();
        }
      }, o2r = class extends at {
        constructor(t, e, n) {
          super(), this._register(new euh(t, n)), this._register(G1t(n, {
            height: e.actualHeight,
            top: e.actualTop
          }));
        }
      }, _8t = class {
        constructor(t, e) {
          this._afterLineNumber = t, this.heightInPx = e, this.domNode = document.createElement("div"), this._actualTop = Sc(this, void 0), this._actualHeight = Sc(this, void 0), this.actualTop = this._actualTop, this.actualHeight = this._actualHeight, this.showInHiddenAreas = !0, this.onChange = this._afterLineNumber, this.onDomNodeTop = n => {
            this._actualTop.set(n, void 0);
          }, this.onComputedHeight = n => {
            this._actualHeight.set(n, void 0);
          };
        }
        get afterLineNumber() {
          return this._afterLineNumber.get();
        }
      }, UJo = class Ocy {
        constructor(e, n) {
          this._editor = e, this._domElement = n, this._overlayWidgetId = `managedOverlayWidget-${Ocy._counter++}`, this._overlayWidget = {
            getId: () => this._overlayWidgetId,
            getDomNode: () => this._domElement,
            getPosition: () => null
          }, this._editor.addOverlayWidget(this._overlayWidget);
        }
        dispose() {
          this._editor.removeOverlayWidget(this._overlayWidget);
        }
      }, UJo._counter = 0, euh = UJo, tuh = class extends Al {
        dispose() {
          super.dispose(!0);
        }
      }, b8t = class {
        static create(t, e = void 0) {
          return new a2r(t, t, e);
        }
        static createWithDisposable(t, e, n = void 0) {
          const i = new Pt();
          return i.add(e), i.add(t), new a2r(t, i, n);
        }
        static createOfNonDisposable(t, e, n = void 0) {
          return new a2r(t, e, n);
        }
        [Symbol.dispose]() {
          this.dispose();
        }
      }, a2r = class extends b8t {
        constructor(t, e, n) {
          super(), this.object = t, this._disposable = e, this._debugOwner = n, this._refCount = 1, this._isDisposed = !1, this._owners = [], n && this._addOwner(n);
        }
        _addOwner(t) {
          t && this._owners.push(t);
        }
        createNewRef(t) {
          return this._refCount++, t && this._addOwner(t), new nuh(this, t);
        }
        dispose() {
          this._isDisposed || (this._isDisposed = !0, this._decreaseRefCount(this._debugOwner));
        }
        _decreaseRefCount(t) {
          if (this._refCount--, this._refCount === 0 && this._disposable.dispose(), t) {
            const e = this._owners.indexOf(t);
            e !== -1 && this._owners.splice(e, 1);
          }
        }
      }, nuh = class extends b8t {
        constructor(t, e) {
          super(), this._base = t, this._debugOwner = e, this._isDisposed = !1;
        }
        get object() {
          return this._base.object;
        }
        createNewRef(t) {
          return this._base.createNewRef(t);
        }
        dispose() {
          this._isDisposed || (this._isDisposed = !0, this._base._decreaseRefCount(this._debugOwner));
        }
      };
    }
  });
function l2r(t, e) {
  if (t.lineNumber === e.lineNumber && t.column === Number.MAX_SAFE_INTEGER) return zt.fromPositions(e, e);
  if (!t.isBeforeOrEqual(e)) throw new Ph("start must be before end");
  return new zt(t.lineNumber, t.column, e.lineNumber, e.column);
}