var _Wn = wi,
  Sey = class EH extends at {
    constructor(e, n, i) {
      super(), this.container = e, this.options = n, this.menuStyle = i, this._mnemonicsInUse = !1, this.openedViaKeyboard = !1, this.awaitingAltRelease = !1, this.ignoreNextMouseUp = !1, this.updatePending = !1, this.numMenusShown = 0, this.overflowLayoutScheduled = this._register(new ei()), this.menuDisposables = this._register(new Pt()), this.container.setAttribute("role", "menubar"), this.isCompact && this.container.classList.add("compact"), this.menus = [], this.mnemonics = new Map(), this._focusState = 1, this._onVisibilityChange = this._register(new Ze()), this._onFocusStateChange = this._register(new Ze()), this.createOverflowMenu(), this.menuUpdater = this._register(new Wu(() => this.update(), 200)), this.actionRunner = this.options.actionRunner ?? this._register(new EY()), this._register(this.actionRunner.onWillRun(() => {
        this.setUnfocusedState();
      })), this._register(Pve.getInstance().event(this.onModifierKeyToggled, this)), this._register(si(this.container, Mr.KEY_DOWN, s => {
        const o = new tv(s);
        let a = !0;
        const l = s.key ? s.key.toLocaleLowerCase() : "",
          c = vr && !this.isCompact;
        if (o.equals(15) || c && o.equals(1026)) this.focusPrevious();else if (o.equals(17) || c && o.equals(2)) this.focusNext();else if (o.equals(9) && this.isFocused && !this.isOpen) this.setUnfocusedState();else if (!this.isOpen && !o.ctrlKey && this.options.enableMnemonics && this.mnemonicsInUse && this.mnemonics.has(l)) {
          const u = this.mnemonics.get(l);
          this.onMenuTriggered(u, !1);
        } else a = !1;
        !this.isCompact && (o.equals(1026) || o.equals(2)) && o.preventDefault(), a && (o.preventDefault(), o.stopPropagation());
      }));
      const r = Qr(this.container);
      this._register(si(r, Mr.MOUSE_DOWN, () => {
        this.isFocused && this.setUnfocusedState();
      })), this._register(si(this.container, Mr.FOCUS_IN, s => {
        const o = s;
        o.relatedTarget && (this.container.contains(o.relatedTarget) || (this.focusToReturn = o.relatedTarget));
      })), this._register(si(this.container, Mr.FOCUS_OUT, s => {
        const o = s;
        o.relatedTarget ? o.relatedTarget && !this.container.contains(o.relatedTarget) && (this.focusToReturn = void 0, this.setUnfocusedState()) : this.setUnfocusedState();
      })), this._register(si(r, Mr.KEY_DOWN, s => {
        if (!this.options.enableMnemonics || !s.altKey || s.ctrlKey || s.defaultPrevented) return;
        const o = s.key.toLocaleLowerCase();
        if (!this.mnemonics.has(o)) return;
        this.mnemonicsInUse = !0, this.updateMnemonicVisibility(!0);
        const a = this.mnemonics.get(o);
        this.onMenuTriggered(a, !1);
      })), this.setUnfocusedState();
    }
    push(e) {
      Tte(e).forEach(i => {
        const r = this.menus.length,
          s = luu(i.label),
          o = ler.exec(i.label);
        if (o) {
          const a = o[1] ? o[1] : o[3];
          this.registerMnemonic(this.menus.length, a);
        }
        if (this.isCompact) this.menus.push(i);else {
          const a = _Wn("div.menubar-menu-button", {
              role: "menuitem",
              tabindex: -1,
              "aria-label": s,
              "aria-haspopup": !0
            }),
            l = _Wn("div.menubar-menu-title", {
              role: "none",
              "aria-hidden": !0
            });
          a.appendChild(l), this.container.insertBefore(a, this.overflowMenu.buttonElement), this.updateLabels(l, a, i.label), this._register(si(a, Mr.KEY_UP, c => {
            const u = new tv(c);
            let d = !0;
            (u.equals(18) || u.equals(3)) && !this.isOpen ? (this.focusedMenu = {
              index: r
            }, this.openedViaKeyboard = !0, this.focusState = 3) : d = !1, d && (u.preventDefault(), u.stopPropagation());
          })), this._register(dM.addTarget(a)), this._register(si(a, m1.Tap, c => {
            this.isOpen && this.focusedMenu && this.focusedMenu.holder && iI(c.initialTarget, this.focusedMenu.holder) || (this.ignoreNextMouseUp = !1, this.onMenuTriggered(r, !0), c.preventDefault(), c.stopPropagation());
          })), this._register(si(a, Mr.MOUSE_DOWN, c => {
            if (!new rT(Qr(a), c).leftButton) {
              c.preventDefault();
              return;
            }
            this.isOpen ? this.ignoreNextMouseUp = !1 : (this.ignoreNextMouseUp = !0, this.onMenuTriggered(r, !0)), c.preventDefault(), c.stopPropagation();
          })), this._register(si(a, Mr.MOUSE_UP, c => {
            c.defaultPrevented || (this.ignoreNextMouseUp ? this.ignoreNextMouseUp = !1 : this.isFocused && this.onMenuTriggered(r, !0));
          })), this._register(si(a, Mr.MOUSE_ENTER, () => {
            this.isOpen && !this.isCurrentMenu(r) ? (a.focus(), this.cleanupCustomMenu(), this.showCustomMenu(r, !1)) : this.isFocused && !this.isOpen && (this.focusedMenu = {
              index: r
            }, a.focus());
          })), this.menus.push({
            label: i.label,
            actions: i.actions,
            buttonElement: a,
            titleElement: l,
            renderedWithMnemonics: !!this.options.enableMnemonics
          });
        }
      });
    }
    createOverflowMenu() {
      const e = this.isCompact ? D(26, null) : D(27, null),
        n = _Wn("div.menubar-menu-button", {
          role: "menuitem",
          tabindex: this.isCompact ? 0 : -1,
          "aria-label": e,
          "aria-haspopup": !0
        }),
        i = _Wn("div.menubar-menu-title.toolbar-toggle-more" + ni.asCSSSelector(yt.menuBarMore), {
          role: "none",
          "aria-hidden": !0
        });
      n.appendChild(i), this.container.appendChild(n), n.style.visibility = "hidden", this._register(si(n, Mr.KEY_UP, r => {
        const s = new tv(r);
        let o = !0;
        const a = [3];
        this.isCompact ? (a.push(10), this.options.compactMode?.horizontal === fLt.Right ? a.push(17) : this.options.compactMode?.horizontal === fLt.Left && a.push(15)) : a.push(18), a.some(l => s.equals(l)) && !this.isOpen ? (this.focusedMenu = {
          index: EH.OVERFLOW_INDEX
        }, this.openedViaKeyboard = !0, this.focusState = 3) : o = !1, o && (s.preventDefault(), s.stopPropagation());
      })), this._register(dM.addTarget(n)), this._register(si(n, m1.Tap, r => {
        this.isOpen && this.focusedMenu && this.focusedMenu.holder && iI(r.initialTarget, this.focusedMenu.holder) || (this.ignoreNextMouseUp = !1, this.onMenuTriggered(EH.OVERFLOW_INDEX, !0), r.preventDefault(), r.stopPropagation());
      })), this._register(si(n, Mr.MOUSE_DOWN, r => {
        if (!new rT(Qr(n), r).leftButton) {
          r.preventDefault();
          return;
        }
        this.isOpen ? this.ignoreNextMouseUp = !1 : (this.ignoreNextMouseUp = !0, this.onMenuTriggered(EH.OVERFLOW_INDEX, !0)), r.preventDefault(), r.stopPropagation();
      })), this._register(si(n, Mr.MOUSE_UP, r => {
        r.defaultPrevented || (this.ignoreNextMouseUp ? this.ignoreNextMouseUp = !1 : this.isFocused && this.onMenuTriggered(EH.OVERFLOW_INDEX, !0));
      })), this._register(si(n, Mr.MOUSE_ENTER, () => {
        this.isOpen && !this.isCurrentMenu(EH.OVERFLOW_INDEX) ? (this.overflowMenu.buttonElement.focus(), this.cleanupCustomMenu(), this.showCustomMenu(EH.OVERFLOW_INDEX, !1)) : this.isFocused && !this.isOpen && (this.focusedMenu = {
          index: EH.OVERFLOW_INDEX
        }, n.focus());
      })), this.overflowMenu = {
        buttonElement: n,
        titleElement: i,
        label: "More",
        actions: []
      };
    }
    updateMenu(e) {
      const n = this.menus.filter(i => i.label === e.label);
      n && n.length && (n[0].actions = e.actions);
    }
    dispose() {
      super.dispose(), this.menus.forEach(e => {
        e.titleElement?.remove(), e.buttonElement?.remove();
      }), this.overflowMenu.titleElement.remove(), this.overflowMenu.buttonElement.remove(), this.overflowLayoutScheduled.clear();
    }
    blur() {
      this.setUnfocusedState();
    }
    getWidth() {
      if (!this.isCompact && this.menus) {
        const e = this.menus[0].buttonElement.getBoundingClientRect().left;
        return (this.hasOverflow ? this.overflowMenu.buttonElement.getBoundingClientRect().right : this.menus[this.menus.length - 1].buttonElement.getBoundingClientRect().right) - e;
      }
      return 0;
    }
    getHeight() {
      return this.container.clientHeight;
    }
    toggleFocus() {
      !this.isFocused && this.options.visibility !== "hidden" ? (this.mnemonicsInUse = !0, this.focusedMenu = {
        index: this.numMenusShown > 0 ? 0 : EH.OVERFLOW_INDEX
      }, this.focusState = 2) : this.isOpen || this.setUnfocusedState();
    }
    updateOverflowAction() {
      if (!this.menus || !this.menus.length) return;
      const e = "overflow-menu-only";
      this.container.classList.toggle(e, !1);
      const n = this.container.offsetWidth;
      let i = 0,
        r = this.isCompact;
      const s = this.numMenusShown;
      this.numMenusShown = 0;
      const o = this.menus.filter(a => a.buttonElement !== void 0 && a.titleElement !== void 0);
      for (const a of o) {
        if (!r) {
          const l = a.buttonElement.offsetWidth;
          i + l > n ? r = !0 : (i += l, this.numMenusShown++, this.numMenusShown > s && (a.buttonElement.style.visibility = "visible"));
        }
        r && (a.buttonElement.style.visibility = "hidden");
      }
      if (this.numMenusShown - 1 <= o.length / 4) {
        for (const a of o) a.buttonElement.style.visibility = "hidden";
        r = !0, this.numMenusShown = 0, i = 0;
      }
      if (this.isCompact) {
        this.overflowMenu.actions = [];
        for (let l = this.numMenusShown; l < this.menus.length; l++) this.overflowMenu.actions.push(new yz(`menubar.submenu.${this.menus[l].label}`, this.menus[l].label, this.menus[l].actions || []));
        const a = this.options.getCompactMenuActions?.();
        a && a.length && (this.overflowMenu.actions.push(new Qh()), this.overflowMenu.actions.push(...a)), this.overflowMenu.buttonElement.style.visibility = "visible";
      } else if (r) {
        for (; i + this.overflowMenu.buttonElement.offsetWidth > n && this.numMenusShown > 0;) {
          this.numMenusShown--;
          const a = o[this.numMenusShown].buttonElement.offsetWidth;
          o[this.numMenusShown].buttonElement.style.visibility = "hidden", i -= a;
        }
        this.overflowMenu.actions = [];
        for (let a = this.numMenusShown; a < o.length; a++) this.overflowMenu.actions.push(new yz(`menubar.submenu.${o[a].label}`, o[a].label, o[a].actions || []));
        this.overflowMenu.buttonElement.nextElementSibling !== o[this.numMenusShown].buttonElement && (this.overflowMenu.buttonElement.remove(), this.container.insertBefore(this.overflowMenu.buttonElement, o[this.numMenusShown].buttonElement)), this.overflowMenu.buttonElement.style.visibility = "visible";
      } else this.overflowMenu.buttonElement.remove(), this.container.appendChild(this.overflowMenu.buttonElement), this.overflowMenu.buttonElement.style.visibility = "hidden";
      this.container.classList.toggle(e, this.numMenusShown === 0);
    }
    updateLabels(e, n, i) {
      const r = luu(i);
      if (this.options.enableMnemonics) {
        const o = oW(i);
        gWn.lastIndex = 0;
        let a = gWn.exec(o);
        for (; a && a[1];) a = gWn.exec(o);
        const l = c => c.replace(/&amp;&amp;/g, "&amp;");
        a ? (e.innerText = "", e.append(Sei(l(o.substr(0, a.index)), " "), _Wn("mnemonic", {
          "aria-hidden": "true"
        }, a[3]), Ike(l(o.substr(a.index + a[0].length)), " "))) : e.innerText = l(o).trim();
      } else e.innerText = r.replace(/&&/g, "&");
      const s = ler.exec(i);
      if (s) {
        const o = s[1] ? s[1] : s[3];
        this.options.enableMnemonics ? n.setAttribute("aria-keyshortcuts", "Alt+" + o.toLocaleLowerCase()) : n.removeAttribute("aria-keyshortcuts");
      }
    }
    update(e) {
      if (e && (this.options = e), this.isFocused) {
        this.updatePending = !0;
        return;
      }
      const n = !!this.options.enableMnemonics;
      this.menus.forEach(i => {
        !i.buttonElement || !i.titleElement || i.renderedWithMnemonics === n || (this.updateLabels(i.titleElement, i.buttonElement, i.label), i.renderedWithMnemonics = n);
      }), this.overflowLayoutScheduled.value || (this.overflowLayoutScheduled.value = sT(Qr(this.container), () => {
        this.updateOverflowAction(), this.overflowLayoutScheduled.clear();
      })), this.setUnfocusedState();
    }
    registerMnemonic(e, n) {
      this.mnemonics.set(n.toLocaleLowerCase(), e);
    }
    hideMenubar() {
      this.container.style.display !== "none" && (this.container.style.display = "none", this._onVisibilityChange.fire(!1));
    }
    showMenubar() {
      this.container.style.display !== "flex" && (this.container.style.display = "flex", this._onVisibilityChange.fire(!0), this.updateOverflowAction());
    }
    get focusState() {
      return this._focusState;
    }
    set focusState(e) {
      if (this._focusState >= 2 && e < 2 && this.updatePending && (this.menuUpdater.schedule(), this.updatePending = !1), e === this._focusState) return;
      const n = this.isVisible,
        i = this.isOpen,
        r = this.isFocused;
      switch (this._focusState = e, e) {
        case 0:
          n && this.hideMenubar(), i && this.cleanupCustomMenu(), r && (this.focusedMenu = void 0, this.focusToReturn && (this.focusToReturn.focus(), this.focusToReturn = void 0));
          break;
        case 1:
          n || this.showMenubar(), i && this.cleanupCustomMenu(), r && (this.focusedMenu && (this.focusedMenu.index === EH.OVERFLOW_INDEX ? this.overflowMenu.buttonElement.blur() : this.menus[this.focusedMenu.index].buttonElement?.blur()), this.focusedMenu = void 0, this.focusToReturn && (this.focusToReturn.focus(), this.focusToReturn = void 0));
          break;
        case 2:
          n || this.showMenubar(), i && this.cleanupCustomMenu(), this.focusedMenu && (this.focusedMenu.index === 0 && this.numMenusShown === 0 && (this.focusedMenu.index = EH.OVERFLOW_INDEX), this.focusedMenu.index === EH.OVERFLOW_INDEX ? this.overflowMenu.buttonElement.focus() : this.menus[this.focusedMenu.index].buttonElement?.focus());
          break;
        case 3:
          n || this.showMenubar(), this.focusedMenu && (this.cleanupCustomMenu(), this.showCustomMenu(this.focusedMenu.index, this.openedViaKeyboard));
          break;
      }
      this._focusState = e, this._onFocusStateChange.fire(this.focusState >= 2);
    }
    get isVisible() {
      return this.focusState >= 1;
    }
    get isFocused() {
      return this.focusState >= 2;
    }
    get isOpen() {
      return this.focusState >= 3;
    }
    get hasOverflow() {
      return this.isCompact || this.numMenusShown < this.menus.length;
    }
    get isCompact() {
      return this.options.compactMode !== void 0;
    }
    setUnfocusedState() {
      this.options.visibility === "toggle" || this.options.visibility === "hidden" ? this.focusState = 0 : this.options.visibility === "classic" && TY(Ut) ? this.focusState = 0 : this.focusState = 1, this.ignoreNextMouseUp = !1, this.mnemonicsInUse = !1, this.updateMnemonicVisibility(!1);
    }
    focusPrevious() {
      if (!this.focusedMenu || this.numMenusShown === 0) return;
      let e = (this.focusedMenu.index - 1 + this.numMenusShown) % this.numMenusShown;
      this.focusedMenu.index === EH.OVERFLOW_INDEX ? e = this.numMenusShown - 1 : this.focusedMenu.index === 0 && this.hasOverflow && (e = EH.OVERFLOW_INDEX), e !== this.focusedMenu.index && (this.isOpen ? (this.cleanupCustomMenu(), this.showCustomMenu(e)) : this.isFocused && (this.focusedMenu.index = e, e === EH.OVERFLOW_INDEX ? this.overflowMenu.buttonElement.focus() : this.menus[e].buttonElement?.focus()));
    }
    focusNext() {
      if (!this.focusedMenu || this.numMenusShown === 0) return;
      let e = (this.focusedMenu.index + 1) % this.numMenusShown;
      this.focusedMenu.index === EH.OVERFLOW_INDEX ? e = 0 : this.focusedMenu.index === this.numMenusShown - 1 && (e = EH.OVERFLOW_INDEX), e !== this.focusedMenu.index && (this.isOpen ? (this.cleanupCustomMenu(), this.showCustomMenu(e)) : this.isFocused && (this.focusedMenu.index = e, e === EH.OVERFLOW_INDEX ? this.overflowMenu.buttonElement.focus() : this.menus[e].buttonElement?.focus()));
    }
    updateMnemonicVisibility(e) {
      this.menus && this.menus.forEach(n => {
        if (n.titleElement && n.titleElement.children.length) {
          const i = n.titleElement.children.item(0);
          i && (i.style.textDecoration = this.options.alwaysOnMnemonics || e ? "underline" : "");
        }
      });
    }
    get mnemonicsInUse() {
      return this._mnemonicsInUse;
    }
    set mnemonicsInUse(e) {
      this._mnemonicsInUse = e;
    }
    get shouldAltKeyFocus() {
      return vr ? !1 : !this.options.disableAltFocus || this.options.visibility === "toggle";
    }
    get onVisibilityChange() {
      return this._onVisibilityChange.event;
    }
    get onFocusStateChange() {
      return this._onFocusStateChange.event;
    }
    onMenuTriggered(e, n) {
      this.isOpen ? this.isCurrentMenu(e) ? this.setUnfocusedState() : (this.cleanupCustomMenu(), this.showCustomMenu(e, this.openedViaKeyboard)) : (this.focusedMenu = {
        index: e
      }, this.openedViaKeyboard = !n, this.focusState = 3);
    }
    onModifierKeyToggled(e) {
      const n = !e.altKey && !e.ctrlKey && !e.shiftKey && !e.metaKey;
      this.options.visibility !== "hidden" && (e.event && this.shouldAltKeyFocus && Ute.toEnum(e.event.code) === 159 && e.event.preventDefault(), this.isFocused && e.lastKeyPressed === "alt" && e.altKey && (this.setUnfocusedState(), this.mnemonicsInUse = !1, this.awaitingAltRelease = !0), n && e.lastKeyPressed === "alt" && e.lastKeyReleased === "alt" && (this.awaitingAltRelease || (!this.isFocused && this.shouldAltKeyFocus ? (this.mnemonicsInUse = !0, this.focusedMenu = {
        index: this.numMenusShown > 0 ? 0 : EH.OVERFLOW_INDEX
      }, this.focusState = 2) : this.isOpen || this.setUnfocusedState())), !e.altKey && e.lastKeyReleased === "alt" && (this.awaitingAltRelease = !1), this.options.enableMnemonics && this.menus && !this.isOpen && this.updateMnemonicVisibility(!this.awaitingAltRelease && e.altKey || this.mnemonicsInUse));
    }
    isCurrentMenu(e) {
      return this.focusedMenu ? this.focusedMenu.index === e : !1;
    }
    cleanupCustomMenu() {
      this.focusedMenu && (this.focusedMenu.index === EH.OVERFLOW_INDEX ? this.overflowMenu.buttonElement.focus() : this.menus[this.focusedMenu.index].buttonElement?.focus(), this.focusedMenu.holder && (this.focusedMenu.holder.parentElement?.classList.remove("open"), this.focusedMenu.holder.remove()), this.focusedMenu.widget?.dispose(), this.focusedMenu = {
        index: this.focusedMenu.index
      }), this.menuDisposables.clear();
    }
    showCustomMenu(e, n = !0) {
      const i = e >= this.numMenusShown ? EH.OVERFLOW_INDEX : e,
        r = i === EH.OVERFLOW_INDEX ? this.overflowMenu : this.menus[i];
      if (!r.actions || !r.buttonElement || !r.titleElement) return;
      const s = _Wn("div.menubar-menu-items-holder", {
        title: ""
      });
      r.buttonElement.classList.add("open");
      const o = r.titleElement.getBoundingClientRect(),
        a = RIr(r.titleElement);
      if (this.options.compactMode?.horizontal === fLt.Right) s.style.left = `${o.left + this.container.clientWidth}px`;else if (this.options.compactMode?.horizontal === fLt.Left) {
        const u = Qr(this.container).innerWidth;
        s.style.right = `${u - o.left}px`, s.style.left = "auto";
      } else s.style.left = `${o.left * a}px`;
      this.options.compactMode?.vertical === vWn.Above ? s.style.top = `${o.top - this.menus.length * 30 + this.container.clientHeight}px` : this.options.compactMode?.vertical === vWn.Below ? s.style.top = `${o.top}px` : s.style.top = `${o.bottom * a}px`, r.buttonElement.appendChild(s);
      const l = {
          getKeyBinding: this.options.getKeybinding,
          actionRunner: this.actionRunner,
          enableMnemonics: this.options.alwaysOnMnemonics || this.mnemonicsInUse && this.options.enableMnemonics,
          ariaLabel: r.buttonElement.getAttribute("aria-label") ?? void 0,
          expandDirection: this.isCompact ? this.options.compactMode : {
            horizontal: fLt.Right,
            vertical: vWn.Below
          },
          useEventAsContext: !0
        },
        c = this.menuDisposables.add(new suu(s, r.actions, l, this.menuStyle));
      this.menuDisposables.add(c.onDidCancel(() => {
        this.focusState = 2;
      })), i !== e ? c.trigger(e - this.numMenusShown) : c.focus(n), this.focusedMenu = {
        index: i,
        holder: s,
        widget: c
      };
    }
  };
Sey.OVERFLOW_INDEX = -1;
var W3x = Sey;
jx(), Cy(), R_(), bd(), Eyt(), Oa(), A_(), ds(), T8t(), RC(), pM(), Ns(), f1(), ple(), Yy(), ba(), Ult(), Gi.appendMenuItem(Nt.MenubarMainMenu, {
  submenu: Nt.MenubarFileMenu,
  title: {
    value: "File",
    original: "File",
    mnemonicTitle: D(3946, null)
  },
  order: 1
}), Gi.appendMenuItem(Nt.MenubarMainMenu, {
  submenu: Nt.MenubarEditMenu,
  title: {
    value: "Edit",
    original: "Edit",
    mnemonicTitle: D(3947, null)
  },
  order: 2
}), Gi.appendMenuItem(Nt.MenubarMainMenu, {
  submenu: Nt.MenubarSelectionMenu,
  title: {
    value: "Selection",
    original: "Selection",
    mnemonicTitle: D(3948, null)
  },
  when: ft.notEquals(BA.key, !0),
  order: 3
}), Gi.appendMenuItem(Nt.MenubarMainMenu, {
  submenu: Nt.MenubarViewMenu,
  title: {
    value: "View",
    original: "View",
    mnemonicTitle: D(3949, null)
  },
  order: 4
}), Gi.appendMenuItem(Nt.MenubarMainMenu, {
  submenu: Nt.MenubarGoMenu,
  title: {
    value: "Go",
    original: "Go",
    mnemonicTitle: D(3950, null)
  },
  when: ft.notEquals(BA.key, !0),
  order: 5
}), Gi.appendMenuItem(Nt.MenubarMainMenu, {
  submenu: Nt.MenubarTerminalMenu,
  title: {
    value: "Terminal",
    original: "Terminal",
    mnemonicTitle: D(3951, null)
  },
  order: 7
}), Gi.appendMenuItem(Nt.MenubarMainMenu, {
  submenu: Nt.MenubarHelpMenu,
  title: {
    value: "Help",
    original: "Help",
    mnemonicTitle: D(3952, null)
  },
  order: 8
}), Gi.appendMenuItem(Nt.MenubarMainMenu, {
  submenu: Nt.MenubarPreferencesMenu,
  title: {
    value: "Preferences",
    original: "Preferences",
    mnemonicTitle: D(3953, null)
  },
  when: uZ,
  order: 9
});
var key = class obu extends at {
  constructor(e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _) {
    super(), this.menuService = e, this.workspacesService = n, this.contextKeyService = i, this.keybindingService = r, this.configurationService = s, this.labelService = o, this.updateService = a, this.storageService = l, this.notificationService = c, this.preferencesService = u, this.environmentService = d, this.accessibilityService = h, this.hostService = p, this.commandService = f, this.hoverService = g, this.appLayoutService = _, this.keys = ["window.menuBarVisibility", "workbench.sideBar.location", "window.nativeTabs"], this.menus = {}, this.topLevelTitles = {}, this.recentlyOpened = {
      files: [],
      workspaces: []
    }, this.mainMenu = this._register(this.menuService.createMenu(Nt.MenubarMainMenu, this.contextKeyService)), this.mainMenuDisposables = this._register(new Pt()), this.setupMainMenu(), this.menuUpdater = this._register(new Wu(() => this.doUpdateMenubar(!1), 200)), this.notifyUserOfCustomMenubarAccessibility();
  }
  lookupMenuKeybinding(e) {
    const n = this.keybindingService.lookupKeybinding(e);
    if (n) return n;
    const i = m4o.get(e);
    return i ? this.keybindingService.lookupKeybinding(i) : void 0;
  }
  registerListeners() {
    this._register(this.hostService.onDidChangeFocus(e => this.onDidChangeWindowFocus(e))), this._register(this.configurationService.onDidChangeConfiguration(e => this.onConfigurationUpdated(e))), this._register(this.updateService.onStateChange(() => this.onUpdateStateChange())), this._register(this.workspacesService.onDidChangeRecentlyOpened(() => {
      this.onDidChangeRecentlyOpened();
    })), this._register(this.keybindingService.onDidUpdateKeybindings(() => this.updateMenubar())), this._register(this.labelService.onDidChangeFormatters(() => {
      this.onDidChangeRecentlyOpened();
    })), this._register(this.mainMenu.onDidChange(() => {
      this.setupMainMenu(), this.doUpdateMenubar(!0);
    }));
  }
  setupMainMenu() {
    this.mainMenuDisposables.clear(), this.menus = {}, this.topLevelTitles = {};
    const [, e] = this.mainMenu.getActions()[0];
    for (const n of e) n instanceof mZ && typeof n.item.title != "string" && (this.menus[n.item.title.original] = this.mainMenuDisposables.add(this.menuService.createMenu(n.item.submenu, this.contextKeyService, {
      emitEventsForSubmenuChanges: !0
    })), this.topLevelTitles[n.item.title.original] = n.item.title.mnemonicTitle ?? n.item.title.value);
  }
  updateMenubar() {
    this.menuUpdater.schedule();
  }
  calculateActionLabel(e) {
    const n = e.label;
    switch (e.id) {
      default:
        break;
    }
    return n;
  }
  onUpdateStateChange() {
    this.updateMenubar();
  }
  onUpdateKeybindings() {
    this.updateMenubar();
  }
  getOpenRecentActions() {
    if (!this.recentlyOpened) return [];
    let {
      workspaces: e,
      files: n
    } = this.recentlyOpened;
    n = n.filter(r => !t9e(r.fileUri));
    const i = [];
    if (e.length > 0) {
      for (let r = 0; r < obu.MAX_MENU_RECENT_ENTRIES && r < e.length; r++) i.push(this.createOpenRecentMenuAction(e[r]));
      i.push(new Qh());
    }
    if (n.length > 0) {
      for (let r = 0; r < obu.MAX_MENU_RECENT_ENTRIES && r < n.length; r++) i.push(this.createOpenRecentMenuAction(n[r]));
      i.push(new Qh());
    }
    return i;
  }
  onDidChangeWindowFocus(e) {
    e && this.onDidChangeRecentlyOpened();
  }
  onConfigurationUpdated(e) {
    this.keys.some(n => e.affectsConfiguration(n)) && this.updateMenubar(), e.affectsConfiguration("editor.accessibilitySupport") && this.notifyUserOfCustomMenubarAccessibility(), e.affectsConfiguration("window.menuBarVisibility") && this.onDidChangeRecentlyOpened();
  }
  get menubarHidden() {
    return vr && vw ? !1 : Sat(this.configurationService) === "hidden";
  }
  onDidChangeRecentlyOpened() {
    this.menubarHidden || this.workspacesService.getRecentlyOpened().then(e => {
      this.recentlyOpened = e, this.updateMenubar();
    });
  }
  createOpenRecentMenuAction(e) {
    let n, i, r, s;
    const o = e.remoteAuthority;
    zqe(e) ? (i = e.folderUri, n = e.label || this.labelService.getWorkspaceLabel(i, {
      verbose: 2
    }), r = "openRecentFolder", s = {
      folderUri: i
    }) : jEi(e) ? (i = e.workspace.configPath, n = e.label || this.labelService.getWorkspaceLabel(e.workspace, {
      verbose: 2
    }), r = "openRecentWorkspace", s = {
      workspaceUri: i
    }) : (i = e.fileUri, n = e.label || this.labelService.getUriLabel(i, {
      appendWorkspaceSuffix: !0
    }), r = "openRecentFile", s = {
      fileUri: i
    });
    const a = Cf({
      id: r,
      label: yUa(n),
      run: l => {
        const c = l && (!vr && (l.ctrlKey || l.shiftKey) || vr && (l.metaKey || l.altKey));
        return this.hostService.openWindow([s], {
          forceNewWindow: !!c,
          remoteAuthority: o || null
        });
      }
    });
    return Object.assign(a, {
      uri: i,
      remoteAuthority: o
    });
  }
  notifyUserOfCustomMenubarAccessibility() {
    if (ih || vr) return;
    const e = this.storageService.getBoolean("menubar/accessibleMenubarNotified", -1, !1),
      n = !hG(this.configurationService);
    if (e || n || !this.accessibilityService.isScreenReaderOptimized()) return;
    const i = D(3954, null);
    this.notificationService.prompt(ii.Info, i, [{
      label: D(3955, null),
      run: () => this.preferencesService.openUserSettings({
        query: "window.titleBarStyle"
      })
    }]), this.storageService.store("menubar/accessibleMenubarNotified", !0, -1, 0);
  }
};
key.MAX_MENU_RECENT_ENTRIES = 10;
var wey = key,
  eio = void 0;
function G3x() {
  return eio || (eio = new Ze(), Ht(class extends ln {
    constructor() {
      super({
        id: "workbench.actions.menubar.focus",
        title: xt(3963, "Focus Application Menu"),
        keybinding: {
          primary: dt.Alt | Xe.F10,
          weight: 200,
          when: vve
        },
        f1: !0
      });
    }
    async run() {
      eio?.fire();
    }
  })), eio;
}