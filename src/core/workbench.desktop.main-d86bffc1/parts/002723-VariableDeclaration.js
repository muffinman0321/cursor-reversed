var Ftn = ze,
  sfm = class N9 extends Ee {
    constructor(t, n, i) {
      super(), this.container = t, this.options = n, this.menuStyle = i, this._mnemonicsInUse = !1, this.openedViaKeyboard = !1, this.awaitingAltRelease = !1, this.ignoreNextMouseUp = !1, this.updatePending = !1, this.numMenusShown = 0, this.overflowLayoutScheduled = this._register(new on()), this.menuDisposables = this._register(new We()), this.container.setAttribute("role", "menubar"), this.isCompact && this.container.classList.add("compact"), this.menus = [], this.mnemonics = new Map(), this._focusState = 1, this._onVisibilityChange = this._register(new be()), this._onFocusStateChange = this._register(new be()), this.createOverflowMenu(), this.menuUpdater = this._register(new sc(() => this.update(), 200)), this.actionRunner = this.options.actionRunner ?? this._register(new fA()), this._register(this.actionRunner.onWillRun(() => {
        this.setUnfocusedState();
      })), this._register(UCe.getInstance().event(this.onModifierKeyToggled, this)), this._register(Yt(this.container, On.KEY_DOWN, s => {
        const o = new Cu(s);
        let a = !0;
        const c = s.key ? s.key.toLocaleLowerCase() : "",
          l = Di && !this.isCompact;
        if (o.equals(15) || l && o.equals(1026)) this.focusPrevious();else if (o.equals(17) || l && o.equals(2)) this.focusNext();else if (o.equals(9) && this.isFocused && !this.isOpen) this.setUnfocusedState();else if (!this.isOpen && !o.ctrlKey && this.options.enableMnemonics && this.mnemonicsInUse && this.mnemonics.has(c)) {
          const u = this.mnemonics.get(c);
          this.onMenuTriggered(u, !1);
        } else a = !1;
        !this.isCompact && (o.equals(1026) || o.equals(2)) && o.preventDefault(), a && (o.preventDefault(), o.stopPropagation());
      }));
      const r = Ii(this.container);
      this._register(Yt(r, On.MOUSE_DOWN, () => {
        this.isFocused && this.setUnfocusedState();
      })), this._register(Yt(this.container, On.FOCUS_IN, s => {
        const o = s;
        o.relatedTarget && (this.container.contains(o.relatedTarget) || (this.focusToReturn = o.relatedTarget));
      })), this._register(Yt(this.container, On.FOCUS_OUT, s => {
        const o = s;
        o.relatedTarget ? o.relatedTarget && !this.container.contains(o.relatedTarget) && (this.focusToReturn = void 0, this.setUnfocusedState()) : this.setUnfocusedState();
      })), this._register(Yt(r, On.KEY_DOWN, s => {
        if (!this.options.enableMnemonics || !s.altKey || s.ctrlKey || s.defaultPrevented) return;
        const o = s.key.toLocaleLowerCase();
        if (!this.mnemonics.has(o)) return;
        this.mnemonicsInUse = !0, this.updateMnemonicVisibility(!0);
        const a = this.mnemonics.get(o);
        this.onMenuTriggered(a, !1);
      })), this.setUnfocusedState();
    }
    push(t) {
      fV(t).forEach(i => {
        const r = this.menus.length,
          s = Npa(i.label),
          o = Fqn.exec(i.label);
        if (o) {
          const a = o[1] ? o[1] : o[3];
          this.registerMnemonic(this.menus.length, a);
        }
        if (this.isCompact) this.menus.push(i);else {
          const a = Ftn("div.menubar-menu-button", {
              role: "menuitem",
              tabindex: -1,
              "aria-label": s,
              "aria-haspopup": !0
            }),
            c = Ftn("div.menubar-menu-title", {
              role: "none",
              "aria-hidden": !0
            });
          a.appendChild(c), this.container.insertBefore(a, this.overflowMenu.buttonElement), this.updateLabels(c, a, i.label), this._register(Yt(a, On.KEY_UP, l => {
            const u = new Cu(l);
            let h = !0;
            (u.equals(18) || u.equals(3)) && !this.isOpen ? (this.focusedMenu = {
              index: r
            }, this.openedViaKeyboard = !0, this.focusState = 3) : h = !1, h && (u.preventDefault(), u.stopPropagation());
          })), this._register(ZT.addTarget(a)), this._register(Yt(a, sv.Tap, l => {
            this.isOpen && this.focusedMenu && this.focusedMenu.holder && lw(l.initialTarget, this.focusedMenu.holder) || (this.ignoreNextMouseUp = !1, this.onMenuTriggered(r, !0), l.preventDefault(), l.stopPropagation());
          })), this._register(Yt(a, On.MOUSE_DOWN, l => {
            if (!new sb(Ii(a), l).leftButton) {
              l.preventDefault();
              return;
            }
            this.isOpen ? this.ignoreNextMouseUp = !1 : (this.ignoreNextMouseUp = !0, this.onMenuTriggered(r, !0)), l.preventDefault(), l.stopPropagation();
          })), this._register(Yt(a, On.MOUSE_UP, l => {
            l.defaultPrevented || (this.ignoreNextMouseUp ? this.ignoreNextMouseUp = !1 : this.isFocused && this.onMenuTriggered(r, !0));
          })), this._register(Yt(a, On.MOUSE_ENTER, () => {
            this.isOpen && !this.isCurrentMenu(r) ? (a.focus(), this.cleanupCustomMenu(), this.showCustomMenu(r, !1)) : this.isFocused && !this.isOpen && (this.focusedMenu = {
              index: r
            }, a.focus());
          })), this.menus.push({
            label: i.label,
            actions: i.actions,
            buttonElement: a,
            titleElement: c,
            renderedWithMnemonics: !!this.options.enableMnemonics
          });
        }
      });
    }
    createOverflowMenu() {
      const t = this.isCompact ? k(26, null) : k(27, null),
        n = Ftn("div.menubar-menu-button", {
          role: "menuitem",
          tabindex: this.isCompact ? 0 : -1,
          "aria-label": t,
          "aria-haspopup": !0
        }),
        i = Ftn("div.menubar-menu-title.toolbar-toggle-more" + Ft.asCSSSelector(Oe.menuBarMore), {
          role: "none",
          "aria-hidden": !0
        });
      n.appendChild(i), this.container.appendChild(n), n.style.visibility = "hidden", this._register(Yt(n, On.KEY_UP, r => {
        const s = new Cu(r);
        let o = !0;
        const a = [3];
        this.isCompact ? (a.push(10), this.options.compactMode?.horizontal === Fat.Right ? a.push(17) : this.options.compactMode?.horizontal === Fat.Left && a.push(15)) : a.push(18), a.some(c => s.equals(c)) && !this.isOpen ? (this.focusedMenu = {
          index: N9.OVERFLOW_INDEX
        }, this.openedViaKeyboard = !0, this.focusState = 3) : o = !1, o && (s.preventDefault(), s.stopPropagation());
      })), this._register(ZT.addTarget(n)), this._register(Yt(n, sv.Tap, r => {
        this.isOpen && this.focusedMenu && this.focusedMenu.holder && lw(r.initialTarget, this.focusedMenu.holder) || (this.ignoreNextMouseUp = !1, this.onMenuTriggered(N9.OVERFLOW_INDEX, !0), r.preventDefault(), r.stopPropagation());
      })), this._register(Yt(n, On.MOUSE_DOWN, r => {
        if (!new sb(Ii(n), r).leftButton) {
          r.preventDefault();
          return;
        }
        this.isOpen ? this.ignoreNextMouseUp = !1 : (this.ignoreNextMouseUp = !0, this.onMenuTriggered(N9.OVERFLOW_INDEX, !0)), r.preventDefault(), r.stopPropagation();
      })), this._register(Yt(n, On.MOUSE_UP, r => {
        r.defaultPrevented || (this.ignoreNextMouseUp ? this.ignoreNextMouseUp = !1 : this.isFocused && this.onMenuTriggered(N9.OVERFLOW_INDEX, !0));
      })), this._register(Yt(n, On.MOUSE_ENTER, () => {
        this.isOpen && !this.isCurrentMenu(N9.OVERFLOW_INDEX) ? (this.overflowMenu.buttonElement.focus(), this.cleanupCustomMenu(), this.showCustomMenu(N9.OVERFLOW_INDEX, !1)) : this.isFocused && !this.isOpen && (this.focusedMenu = {
          index: N9.OVERFLOW_INDEX
        }, n.focus());
      })), this.overflowMenu = {
        buttonElement: n,
        titleElement: i,
        label: "More",
        actions: []
      };
    }
    updateMenu(t) {
      const n = this.menus.filter(i => i.label === t.label);
      n && n.length && (n[0].actions = t.actions);
    }
    dispose() {
      super.dispose(), this.menus.forEach(t => {
        t.titleElement?.remove(), t.buttonElement?.remove();
      }), this.overflowMenu.titleElement.remove(), this.overflowMenu.buttonElement.remove(), this.overflowLayoutScheduled.clear();
    }
    blur() {
      this.setUnfocusedState();
    }
    getWidth() {
      if (!this.isCompact && this.menus) {
        const t = this.menus[0].buttonElement.getBoundingClientRect().left;
        return (this.hasOverflow ? this.overflowMenu.buttonElement.getBoundingClientRect().right : this.menus[this.menus.length - 1].buttonElement.getBoundingClientRect().right) - t;
      }
      return 0;
    }
    getHeight() {
      return this.container.clientHeight;
    }
    toggleFocus() {
      !this.isFocused && this.options.visibility !== "hidden" ? (this.mnemonicsInUse = !0, this.focusedMenu = {
        index: this.numMenusShown > 0 ? 0 : N9.OVERFLOW_INDEX
      }, this.focusState = 2) : this.isOpen || this.setUnfocusedState();
    }
    updateOverflowAction() {
      if (!this.menus || !this.menus.length) return;
      const t = "overflow-menu-only";
      this.container.classList.toggle(t, !1);
      const n = this.container.offsetWidth;
      let i = 0,
        r = this.isCompact;
      const s = this.numMenusShown;
      this.numMenusShown = 0;
      const o = this.menus.filter(a => a.buttonElement !== void 0 && a.titleElement !== void 0);
      for (const a of o) {
        if (!r) {
          const c = a.buttonElement.offsetWidth;
          i + c > n ? r = !0 : (i += c, this.numMenusShown++, this.numMenusShown > s && (a.buttonElement.style.visibility = "visible"));
        }
        r && (a.buttonElement.style.visibility = "hidden");
      }
      if (this.numMenusShown - 1 <= o.length / 4) {
        for (const a of o) a.buttonElement.style.visibility = "hidden";
        r = !0, this.numMenusShown = 0, i = 0;
      }
      if (this.isCompact) {
        this.overflowMenu.actions = [];
        for (let c = this.numMenusShown; c < this.menus.length; c++) this.overflowMenu.actions.push(new oN(`menubar.submenu.${this.menus[c].label}`, this.menus[c].label, this.menus[c].actions || []));
        const a = this.options.getCompactMenuActions?.();
        a && a.length && (this.overflowMenu.actions.push(new Jc()), this.overflowMenu.actions.push(...a)), this.overflowMenu.buttonElement.style.visibility = "visible";
      } else if (r) {
        for (; i + this.overflowMenu.buttonElement.offsetWidth > n && this.numMenusShown > 0;) {
          this.numMenusShown--;
          const a = o[this.numMenusShown].buttonElement.offsetWidth;
          o[this.numMenusShown].buttonElement.style.visibility = "hidden", i -= a;
        }
        this.overflowMenu.actions = [];
        for (let a = this.numMenusShown; a < o.length; a++) this.overflowMenu.actions.push(new oN(`menubar.submenu.${o[a].label}`, o[a].label, o[a].actions || []));
        this.overflowMenu.buttonElement.nextElementSibling !== o[this.numMenusShown].buttonElement && (this.overflowMenu.buttonElement.remove(), this.container.insertBefore(this.overflowMenu.buttonElement, o[this.numMenusShown].buttonElement)), this.overflowMenu.buttonElement.style.visibility = "visible";
      } else this.overflowMenu.buttonElement.remove(), this.container.appendChild(this.overflowMenu.buttonElement), this.overflowMenu.buttonElement.style.visibility = "hidden";
      this.container.classList.toggle(t, this.numMenusShown === 0);
    }
    updateLabels(t, n, i) {
      const r = Npa(i);
      if (this.options.enableMnemonics) {
        const o = uY(i);
        Ntn.lastIndex = 0;
        let a = Ntn.exec(o);
        for (; a && a[1];) a = Ntn.exec(o);
        const c = l => l.replace(/&amp;&amp;/g, "&amp;");
        a ? (t.innerText = "", t.append(J5e(c(o.substr(0, a.index)), " "), Ftn("mnemonic", {
          "aria-hidden": "true"
        }, a[3]), jre(c(o.substr(a.index + a[0].length)), " "))) : t.innerText = c(o).trim();
      } else t.innerText = r.replace(/&&/g, "&");
      const s = Fqn.exec(i);
      if (s) {
        const o = s[1] ? s[1] : s[3];
        this.options.enableMnemonics ? n.setAttribute("aria-keyshortcuts", "Alt+" + o.toLocaleLowerCase()) : n.removeAttribute("aria-keyshortcuts");
      }
    }
    update(t) {
      if (t && (this.options = t), this.isFocused) {
        this.updatePending = !0;
        return;
      }
      const n = !!this.options.enableMnemonics;
      this.menus.forEach(i => {
        !i.buttonElement || !i.titleElement || i.renderedWithMnemonics === n || (this.updateLabels(i.titleElement, i.buttonElement, i.label), i.renderedWithMnemonics = n);
      }), this.overflowLayoutScheduled.value || (this.overflowLayoutScheduled.value = E_(Ii(this.container), () => {
        this.updateOverflowAction(), this.overflowLayoutScheduled.clear();
      })), this.setUnfocusedState();
    }
    registerMnemonic(t, n) {
      this.mnemonics.set(n.toLocaleLowerCase(), t);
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
    set focusState(t) {
      if (this._focusState >= 2 && t < 2 && this.updatePending && (this.menuUpdater.schedule(), this.updatePending = !1), t === this._focusState) return;
      const n = this.isVisible,
        i = this.isOpen,
        r = this.isFocused;
      switch (this._focusState = t, t) {
        case 0:
          n && this.hideMenubar(), i && this.cleanupCustomMenu(), r && (this.focusedMenu = void 0, this.focusToReturn && (this.focusToReturn.focus(), this.focusToReturn = void 0));
          break;
        case 1:
          n || this.showMenubar(), i && this.cleanupCustomMenu(), r && (this.focusedMenu && (this.focusedMenu.index === N9.OVERFLOW_INDEX ? this.overflowMenu.buttonElement.blur() : this.menus[this.focusedMenu.index].buttonElement?.blur()), this.focusedMenu = void 0, this.focusToReturn && (this.focusToReturn.focus(), this.focusToReturn = void 0));
          break;
        case 2:
          n || this.showMenubar(), i && this.cleanupCustomMenu(), this.focusedMenu && (this.focusedMenu.index === 0 && this.numMenusShown === 0 && (this.focusedMenu.index = N9.OVERFLOW_INDEX), this.focusedMenu.index === N9.OVERFLOW_INDEX ? this.overflowMenu.buttonElement.focus() : this.menus[this.focusedMenu.index].buttonElement?.focus());
          break;
        case 3:
          n || this.showMenubar(), this.focusedMenu && (this.cleanupCustomMenu(), this.showCustomMenu(this.focusedMenu.index, this.openedViaKeyboard));
          break;
      }
      this._focusState = t, this._onFocusStateChange.fire(this.focusState >= 2);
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
      this.options.visibility === "toggle" || this.options.visibility === "hidden" ? this.focusState = 0 : this.options.visibility === "classic" && yV(rn) ? this.focusState = 0 : this.focusState = 1, this.ignoreNextMouseUp = !1, this.mnemonicsInUse = !1, this.updateMnemonicVisibility(!1);
    }
    focusPrevious() {
      if (!this.focusedMenu || this.numMenusShown === 0) return;
      let t = (this.focusedMenu.index - 1 + this.numMenusShown) % this.numMenusShown;
      this.focusedMenu.index === N9.OVERFLOW_INDEX ? t = this.numMenusShown - 1 : this.focusedMenu.index === 0 && this.hasOverflow && (t = N9.OVERFLOW_INDEX), t !== this.focusedMenu.index && (this.isOpen ? (this.cleanupCustomMenu(), this.showCustomMenu(t)) : this.isFocused && (this.focusedMenu.index = t, t === N9.OVERFLOW_INDEX ? this.overflowMenu.buttonElement.focus() : this.menus[t].buttonElement?.focus()));
    }
    focusNext() {
      if (!this.focusedMenu || this.numMenusShown === 0) return;
      let t = (this.focusedMenu.index + 1) % this.numMenusShown;
      this.focusedMenu.index === N9.OVERFLOW_INDEX ? t = 0 : this.focusedMenu.index === this.numMenusShown - 1 && (t = N9.OVERFLOW_INDEX), t !== this.focusedMenu.index && (this.isOpen ? (this.cleanupCustomMenu(), this.showCustomMenu(t)) : this.isFocused && (this.focusedMenu.index = t, t === N9.OVERFLOW_INDEX ? this.overflowMenu.buttonElement.focus() : this.menus[t].buttonElement?.focus()));
    }
    updateMnemonicVisibility(t) {
      this.menus && this.menus.forEach(n => {
        if (n.titleElement && n.titleElement.children.length) {
          const i = n.titleElement.children.item(0);
          i && (i.style.textDecoration = this.options.alwaysOnMnemonics || t ? "underline" : "");
        }
      });
    }
    get mnemonicsInUse() {
      return this._mnemonicsInUse;
    }
    set mnemonicsInUse(t) {
      this._mnemonicsInUse = t;
    }
    get shouldAltKeyFocus() {
      return Di ? !1 : !this.options.disableAltFocus || this.options.visibility === "toggle";
    }
    get onVisibilityChange() {
      return this._onVisibilityChange.event;
    }
    get onFocusStateChange() {
      return this._onFocusStateChange.event;
    }
    onMenuTriggered(t, n) {
      this.isOpen ? this.isCurrentMenu(t) ? this.setUnfocusedState() : (this.cleanupCustomMenu(), this.showCustomMenu(t, this.openedViaKeyboard)) : (this.focusedMenu = {
        index: t
      }, this.openedViaKeyboard = !n, this.focusState = 3);
    }
    onModifierKeyToggled(t) {
      const n = !t.altKey && !t.ctrlKey && !t.shiftKey && !t.metaKey;
      this.options.visibility !== "hidden" && (t.event && this.shouldAltKeyFocus && SV.toEnum(t.event.code) === 159 && t.event.preventDefault(), this.isFocused && t.lastKeyPressed === "alt" && t.altKey && (this.setUnfocusedState(), this.mnemonicsInUse = !1, this.awaitingAltRelease = !0), n && t.lastKeyPressed === "alt" && t.lastKeyReleased === "alt" && (this.awaitingAltRelease || (!this.isFocused && this.shouldAltKeyFocus ? (this.mnemonicsInUse = !0, this.focusedMenu = {
        index: this.numMenusShown > 0 ? 0 : N9.OVERFLOW_INDEX
      }, this.focusState = 2) : this.isOpen || this.setUnfocusedState())), !t.altKey && t.lastKeyReleased === "alt" && (this.awaitingAltRelease = !1), this.options.enableMnemonics && this.menus && !this.isOpen && this.updateMnemonicVisibility(!this.awaitingAltRelease && t.altKey || this.mnemonicsInUse));
    }
    isCurrentMenu(t) {
      return this.focusedMenu ? this.focusedMenu.index === t : !1;
    }
    cleanupCustomMenu() {
      this.focusedMenu && (this.focusedMenu.index === N9.OVERFLOW_INDEX ? this.overflowMenu.buttonElement.focus() : this.menus[this.focusedMenu.index].buttonElement?.focus(), this.focusedMenu.holder && (this.focusedMenu.holder.parentElement?.classList.remove("open"), this.focusedMenu.holder.remove()), this.focusedMenu.widget?.dispose(), this.focusedMenu = {
        index: this.focusedMenu.index
      }), this.menuDisposables.clear();
    }
    showCustomMenu(t, n = !0) {
      const i = t >= this.numMenusShown ? N9.OVERFLOW_INDEX : t,
        r = i === N9.OVERFLOW_INDEX ? this.overflowMenu : this.menus[i];
      if (!r.actions || !r.buttonElement || !r.titleElement) return;
      const s = Ftn("div.menubar-menu-items-holder", {
        title: ""
      });
      r.buttonElement.classList.add("open");
      const o = r.titleElement.getBoundingClientRect(),
        a = NSi(r.titleElement);
      if (this.options.compactMode?.horizontal === Fat.Right) s.style.left = `${o.left + this.container.clientWidth}px`;else if (this.options.compactMode?.horizontal === Fat.Left) {
        const u = Ii(this.container).innerWidth;
        s.style.right = `${u - o.left}px`, s.style.left = "auto";
      } else s.style.left = `${o.left * a}px`;
      this.options.compactMode?.vertical === Otn.Above ? s.style.top = `${o.top - this.menus.length * 30 + this.container.clientHeight}px` : this.options.compactMode?.vertical === Otn.Below ? s.style.top = `${o.top}px` : s.style.top = `${o.bottom * a}px`, r.buttonElement.appendChild(s);
      const c = {
          getKeyBinding: this.options.getKeybinding,
          actionRunner: this.actionRunner,
          enableMnemonics: this.options.alwaysOnMnemonics || this.mnemonicsInUse && this.options.enableMnemonics,
          ariaLabel: r.buttonElement.getAttribute("aria-label") ?? void 0,
          expandDirection: this.isCompact ? this.options.compactMode : {
            horizontal: Fat.Right,
            vertical: Otn.Below
          },
          useEventAsContext: !0
        },
        l = this.menuDisposables.add(new Dpa(s, r.actions, c, this.menuStyle));
      this.menuDisposables.add(l.onDidCancel(() => {
        this.focusState = 2;
      })), i !== t ? l.trigger(t - this.numMenusShown) : l.focus(n), this.focusedMenu = {
        index: i,
        holder: s,
        widget: l
      };
    }
  };
sfm.OVERFLOW_INDEX = -1;
var x2S = sfm;
aT(), Hp(), e_(), Ul(), sMe(), Hr(), sf(), wi(), nvt(), mm(), rf(), ro(), yu(), uz(), vR(), xo(), O$e(), Fn.appendMenuItem(Le.MenubarMainMenu, {
  submenu: Le.MenubarFileMenu,
  title: {
    value: "File",
    original: "File",
    mnemonicTitle: k(3946, null)
  },
  order: 1
}), Fn.appendMenuItem(Le.MenubarMainMenu, {
  submenu: Le.MenubarEditMenu,
  title: {
    value: "Edit",
    original: "Edit",
    mnemonicTitle: k(3947, null)
  },
  order: 2
}), Fn.appendMenuItem(Le.MenubarMainMenu, {
  submenu: Le.MenubarSelectionMenu,
  title: {
    value: "Selection",
    original: "Selection",
    mnemonicTitle: k(3948, null)
  },
  when: he.notEquals(nI.key, !0),
  order: 3
}), Fn.appendMenuItem(Le.MenubarMainMenu, {
  submenu: Le.MenubarViewMenu,
  title: {
    value: "View",
    original: "View",
    mnemonicTitle: k(3949, null)
  },
  order: 4
}), Fn.appendMenuItem(Le.MenubarMainMenu, {
  submenu: Le.MenubarGoMenu,
  title: {
    value: "Go",
    original: "Go",
    mnemonicTitle: k(3950, null)
  },
  when: he.notEquals(nI.key, !0),
  order: 5
}), Fn.appendMenuItem(Le.MenubarMainMenu, {
  submenu: Le.MenubarTerminalMenu,
  title: {
    value: "Terminal",
    original: "Terminal",
    mnemonicTitle: k(3951, null)
  },
  order: 7
}), Fn.appendMenuItem(Le.MenubarMainMenu, {
  submenu: Le.MenubarHelpMenu,
  title: {
    value: "Help",
    original: "Help",
    mnemonicTitle: k(3952, null)
  },
  order: 8
}), Fn.appendMenuItem(Le.MenubarMainMenu, {
  submenu: Le.MenubarPreferencesMenu,
  title: {
    value: "Preferences",
    original: "Preferences",
    mnemonicTitle: k(3953, null)
  },
  when: Ave,
  order: 9
});
var ofm = class x8a extends Ee {
  constructor(t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b) {
    super(), this.menuService = t, this.workspacesService = n, this.contextKeyService = i, this.keybindingService = r, this.configurationService = s, this.labelService = o, this.updateService = a, this.storageService = c, this.notificationService = l, this.preferencesService = u, this.environmentService = h, this.accessibilityService = p, this.hostService = g, this.commandService = f, this.hoverService = v, this.appLayoutService = b, this.keys = ["window.menuBarVisibility", "workbench.sideBar.location", "window.nativeTabs"], this.menus = {}, this.topLevelTitles = {}, this.recentlyOpened = {
      files: [],
      workspaces: []
    }, this.mainMenu = this._register(this.menuService.createMenu(Le.MenubarMainMenu, this.contextKeyService)), this.mainMenuDisposables = this._register(new We()), this.setupMainMenu(), this.menuUpdater = this._register(new sc(() => this.doUpdateMenubar(!1), 200)), this.notifyUserOfCustomMenubarAccessibility();
  }
  lookupMenuKeybinding(t) {
    const n = this.keybindingService.lookupKeybinding(t);
    if (n) return n;
    const i = gis.get(t);
    return i ? this.keybindingService.lookupKeybinding(i) : void 0;
  }
  registerListeners() {
    this._register(this.hostService.onDidChangeFocus(t => this.onDidChangeWindowFocus(t))), this._register(this.configurationService.onDidChangeConfiguration(t => this.onConfigurationUpdated(t))), this._register(this.updateService.onStateChange(() => this.onUpdateStateChange())), this._register(this.workspacesService.onDidChangeRecentlyOpened(() => {
      this.onDidChangeRecentlyOpened();
    })), this._register(this.keybindingService.onDidUpdateKeybindings(() => this.updateMenubar())), this._register(this.labelService.onDidChangeFormatters(() => {
      this.onDidChangeRecentlyOpened();
    })), this._register(this.mainMenu.onDidChange(() => {
      this.setupMainMenu(), this.doUpdateMenubar(!0);
    }));
  }
  setupMainMenu() {
    this.mainMenuDisposables.clear(), this.menus = {}, this.topLevelTitles = {};
    const [, t] = this.mainMenu.getActions()[0];
    for (const n of t) n instanceof d2 && typeof n.item.title != "string" && (this.menus[n.item.title.original] = this.mainMenuDisposables.add(this.menuService.createMenu(n.item.submenu, this.contextKeyService, {
      emitEventsForSubmenuChanges: !0
    })), this.topLevelTitles[n.item.title.original] = n.item.title.mnemonicTitle ?? n.item.title.value);
  }
  updateMenubar() {
    this.menuUpdater.schedule();
  }
  calculateActionLabel(t) {
    const n = t.label;
    switch (t.id) {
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
      workspaces: t,
      files: n
    } = this.recentlyOpened;
    n = n.filter(r => !NEe(r.fileUri));
    const i = [];
    if (t.length > 0) {
      for (let r = 0; r < x8a.MAX_MENU_RECENT_ENTRIES && r < t.length; r++) i.push(this.createOpenRecentMenuAction(t[r]));
      i.push(new Jc());
    }
    if (n.length > 0) {
      for (let r = 0; r < x8a.MAX_MENU_RECENT_ENTRIES && r < n.length; r++) i.push(this.createOpenRecentMenuAction(n[r]));
      i.push(new Jc());
    }
    return i;
  }
  onDidChangeWindowFocus(t) {
    t && this.onDidChangeRecentlyOpened();
  }
  onConfigurationUpdated(t) {
    this.keys.some(n => t.affectsConfiguration(n)) && this.updateMenubar(), t.affectsConfiguration("editor.accessibilitySupport") && this.notifyUserOfCustomMenubarAccessibility(), t.affectsConfiguration("window.menuBarVisibility") && this.onDidChangeRecentlyOpened();
  }
  get menubarHidden() {
    return Di && rb ? !1 : I7e(this.configurationService) === "hidden";
  }
  onDidChangeRecentlyOpened() {
    this.menubarHidden || this.workspacesService.getRecentlyOpened().then(t => {
      this.recentlyOpened = t, this.updateMenubar();
    });
  }
  createOpenRecentMenuAction(t) {
    let n, i, r, s;
    const o = t.remoteAuthority;
    WTe(t) ? (i = t.folderUri, n = t.label || this.labelService.getWorkspaceLabel(i, {
      verbose: 2
    }), r = "openRecentFolder", s = {
      folderUri: i
    }) : N0t(t) ? (i = t.workspace.configPath, n = t.label || this.labelService.getWorkspaceLabel(t.workspace, {
      verbose: 2
    }), r = "openRecentWorkspace", s = {
      workspaceUri: i
    }) : (i = t.fileUri, n = t.label || this.labelService.getUriLabel(i, {
      appendWorkspaceSuffix: !0
    }), r = "openRecentFile", s = {
      fileUri: i
    });
    const a = uh({
      id: r,
      label: BXs(n),
      run: c => {
        const l = c && (!Di && (c.ctrlKey || c.shiftKey) || Di && (c.metaKey || c.altKey));
        return this.hostService.openWindow([s], {
          forceNewWindow: !!l,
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
    if (Fl || Di) return;
    const t = this.storageService.getBoolean("menubar/accessibleMenubarNotified", -1, !1),
      n = !E8(this.configurationService);
    if (t || n || !this.accessibilityService.isScreenReaderOptimized()) return;
    const i = k(3954, null);
    this.notificationService.prompt(_i.Info, i, [{
      label: k(3955, null),
      run: () => this.preferencesService.openUserSettings({
        query: "window.titleBarStyle"
      })
    }]), this.storageService.store("menubar/accessibleMenubarNotified", !0, -1, 0);
  }
};
ofm.MAX_MENU_RECENT_ENTRIES = 10;
var afm = ofm,
  JCr = void 0;
function A2S() {
  return JCr || (JCr = new be(), Ye(class extends vt {
    constructor() {
      super({
        id: "workbench.actions.menubar.focus",
        title: De(3963, "Focus Application Menu"),
        keybinding: {
          primary: Me.Alt | ve.F10,
          weight: 200,
          when: HV
        },
        f1: !0
      });
    }
    async run() {
      JCr?.fire();
    }
  })), JCr;
}