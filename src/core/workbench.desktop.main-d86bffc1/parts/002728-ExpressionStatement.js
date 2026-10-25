Gpa = re([C(0, Gr), C(1, Vc), C(2, _n), C(3, Tn), C(4, wt)], Gpa), un(Uat, Gpa, 0), rs.registerCommandAndKeybindingRule({
  id: "workbench.banner.focusBanner",
  weight: 200,
  primary: ve.Escape,
  when: PUn,
  handler: e => {
    e.get(Uat).focus();
  }
}), rs.registerCommandAndKeybindingRule({
  id: "workbench.banner.focusNextAction",
  weight: 200,
  primary: ve.RightArrow,
  secondary: [ve.DownArrow],
  when: PUn,
  handler: e => {
    e.get(Uat).focusNextAction();
  }
}), rs.registerCommandAndKeybindingRule({
  id: "workbench.banner.focusPreviousAction",
  weight: 200,
  primary: ve.LeftArrow,
  secondary: [ve.UpArrow],
  when: PUn,
  handler: e => {
    e.get(Uat).focusPreviousAction();
  }
});
var jpa = class A8a extends vt {
  constructor() {
    super({
      id: A8a.ID,
      title: A8a.LABEL,
      category: Kn.View,
      f1: !0
    });
  }
  async run(t) {
    t.get(Vc).focusPart("workbench.parts.banner");
  }
};
jpa.ID = "workbench.action.focusBanner", jpa.LABEL = De(3270, "Focus Banner");
var wOS = jpa;
Ye(wOS), I(), ut(), JZ(), we(), xI(), nt(), M1(), ka(), zo(), us(), My(), di(), oc(), Jt(), cw(), Vn(), ep(), Mn(), br(), ow(), Ir(), dn(), yC(), t_(), yu(), I(), ut(), M1(), zo(), ep(), Hr(), ob(), ni(), Uu(), $i(), Id(), Jt(), wi();
var COS = class extends dr {
    constructor(e, t, n) {
      super(e, t, void 0, !0), this.model = n, this.checked = !n.isHidden(e);
    }
    async run() {
      this.model.isHidden(this.id) ? this.model.show(this.id) : this.model.hide(this.id);
    }
  },
  TOS = class extends dr {
    constructor(e, t, n) {
      super(e, k(3936, null, t), void 0, !0), this.model = n;
    }
    async run() {
      this.model.hide(this.id);
    }
  },
  Vpa = class extends dr {
    constructor(e, t) {
      super("statusbar.manage.extension", k(3937, null)), this.extensionId = e, this.commandService = t;
    }
    run() {
      return this.commandService.executeCommand("_extensions.manage", this.extensionId);
    }
  };
Vpa = re([C(1, Wn)], Vpa), rs.registerCommandAndKeybindingRule({
  id: "workbench.statusBar.focusPrevious",
  weight: 200,
  primary: ve.LeftArrow,
  secondary: [ve.UpArrow],
  when: iEt,
  handler: e => {
    e.get(CS).focusPreviousEntry();
  }
}), rs.registerCommandAndKeybindingRule({
  id: "workbench.statusBar.focusNext",
  weight: 200,
  primary: ve.RightArrow,
  secondary: [ve.DownArrow],
  when: iEt,
  handler: e => {
    e.get(CS).focusNextEntry();
  }
}), rs.registerCommandAndKeybindingRule({
  id: "workbench.statusBar.focusFirst",
  weight: 200,
  primary: ve.Home,
  when: iEt,
  handler: e => {
    const t = e.get(CS);
    t.focus(!1), t.focusNextEntry();
  }
}), rs.registerCommandAndKeybindingRule({
  id: "workbench.statusBar.focusLast",
  weight: 200,
  primary: ve.End,
  when: iEt,
  handler: e => {
    const t = e.get(CS);
    t.focus(!1), t.focusPreviousEntry();
  }
}), rs.registerCommandAndKeybindingRule({
  id: "workbench.statusBar.clearFocus",
  weight: 200,
  primary: ve.Escape,
  when: iEt,
  handler: e => {
    const t = e.get(CS),
      n = e.get(hn);
    t.isEntryFocused() ? t.focus(!1) : n.activeEditorPane && n.activeEditorPane.focus();
  }
});
var EOS = class extends vt {
  constructor() {
    super({
      id: "workbench.action.focusStatusBar",
      title: De(3938, "Focus Status Bar"),
      category: Kn.View,
      f1: !0
    });
  }
  async run(e) {
    e.get(Vc).focusPart("workbench.parts.statusbar", ua());
  }
};
Ye(EOS), I(), we(), M1(), Jt(), Ct();
var Sfm = class Dri extends Ee {
  constructor(t) {
    super(), this.storageService = t, this._onDidChangeEntryVisibility = this._register(new be()), this.onDidChangeEntryVisibility = this._onDidChangeEntryVisibility.event, this._entries = [], this.hidden = new Set(), this.restoreState(), this.registerListeners();
  }
  get entries() {
    return this._entries.slice(0);
  }
  get lastFocusedEntry() {
    return this._lastFocusedEntry && !this.isHidden(this._lastFocusedEntry.id) ? this._lastFocusedEntry : void 0;
  }
  restoreState() {
    const t = this.storageService.get(Dri.HIDDEN_ENTRIES_KEY, 0);
    if (t) try {
      this.hidden = new Set(JSON.parse(t));
    } catch {}
  }
  registerListeners() {
    this._register(this.storageService.onDidChangeValue(0, Dri.HIDDEN_ENTRIES_KEY, this._store)(() => this.onDidStorageValueChange()));
  }
  onDidStorageValueChange() {
    const t = new Set(this.hidden);
    this.hidden.clear(), this.restoreState();
    const n = new Set();
    for (const i of t) this.hidden.has(i) || n.add(i);
    for (const i of this.hidden) t.has(i) || n.add(i);
    if (n.size > 0) for (const i of this._entries) n.has(i.id) && (this.updateVisibility(i.id, !0), n.delete(i.id));
  }
  add(t) {
    this._entries.push(t), this.updateVisibility(t, !1), this.sort(), this.markFirstLastVisibleEntry();
  }
  remove(t) {
    const n = this._entries.indexOf(t);
    n >= 0 && (this._entries.splice(n, 1), this._entries.some(i => V5n(i.priority.primary) && i.priority.primary.location.id === t.id) && this.sort(), this.markFirstLastVisibleEntry());
  }
  isHidden(t) {
    return this.hidden.has(t);
  }
  hide(t) {
    this.hidden.has(t) || (this.hidden.add(t), this.updateVisibility(t, !0), this.saveState());
  }
  show(t) {
    this.hidden.has(t) && (this.hidden.delete(t), this.updateVisibility(t, !0), this.saveState());
  }
  findEntry(t) {
    return this._entries.find(n => n.container === t);
  }
  getEntries(t) {
    return this._entries.filter(n => n.alignment === t);
  }
  focusNextEntry() {
    this.focusEntry(1, 0);
  }
  focusPreviousEntry() {
    this.focusEntry(-1, this.entries.length - 1);
  }
  isEntryFocused() {
    return !!this.getFocusedEntry();
  }
  getFocusedEntry() {
    return this._entries.find(t => SM(t.container));
  }
  focusEntry(t, n) {
    const i = o => {
        let a = o,
          c = a >= 0 && a < this._entries.length ? this._entries[a] : void 0;
        for (; c && this.isHidden(c.id);) a += t, c = a >= 0 && a < this._entries.length ? this._entries[a] : void 0;
        return c;
      },
      r = this.getFocusedEntry();
    if (r) {
      const o = i(this._entries.indexOf(r) + t);
      if (o) {
        this._lastFocusedEntry = o, o.labelContainer.focus();
        return;
      }
    }
    const s = i(n);
    s && (this._lastFocusedEntry = s, s.labelContainer.focus());
  }
  updateVisibility(t, n) {
    if (typeof t == "string") {
      const i = t;
      for (const r of this._entries) r.id === i && this.updateVisibility(r, n);
    } else {
      const i = t,
        r = this.isHidden(i.id);
      r ? xp(i.container) : Jg(i.container), n && this._onDidChangeEntryVisibility.fire({
        id: i.id,
        visible: !r
      }), this.markFirstLastVisibleEntry();
    }
  }
  saveState() {
    this.hidden.size > 0 ? this.storageService.store(Dri.HIDDEN_ENTRIES_KEY, JSON.stringify(Array.from(this.hidden.values())), 0, 0) : this.storageService.remove(Dri.HIDDEN_ENTRIES_KEY, 0);
  }
  sort() {
    const t = new Set(this._entries.map(o => o.id)),
      n = new Map(),
      i = new Map();
    for (let o = 0; o < this._entries.length; o++) {
      const a = this._entries[o];
      if (typeof a.priority.primary == "number" || !t.has(a.priority.primary.location.id)) n.set(a, o);else {
        const c = a.priority.primary.location.id;
        let l = i.get(c);
        if (!l) {
          for (const u of i.values()) if (u.has(c)) {
            l = u;
            break;
          }
          l || (l = new Map(), i.set(c, l));
        }
        l.set(a.id, a);
      }
    }
    const r = Array.from(n.keys());
    r.sort((o, a) => {
      if (o.alignment === a.alignment) {
        const c = typeof o.priority.primary == "number" ? o.priority.primary : o.priority.primary.location.priority,
          l = typeof a.priority.primary == "number" ? a.priority.primary : a.priority.primary.location.priority;
        return c !== l ? l - c : o.priority.secondary !== a.priority.secondary ? a.priority.secondary - o.priority.secondary : n.get(o) - n.get(a);
      }
      return o.alignment === 0 ? -1 : a.alignment === 0 ? 1 : 0;
    });
    let s;
    if (i.size > 0) {
      s = [];
      for (const o of r) {
        const a = i.get(o.id),
          c = a ? Array.from(a.values()) : void 0;
        c && s.push(...c.filter(l => V5n(l.priority.primary) && l.priority.primary.alignment === 0).sort((l, u) => u.priority.secondary - l.priority.secondary)), s.push(o), c && s.push(...c.filter(l => V5n(l.priority.primary) && l.priority.primary.alignment === 1).sort((l, u) => u.priority.secondary - l.priority.secondary)), i.delete(o.id);
      }
      for (const [, o] of i) s.push(...Array.from(o.values()).sort((a, c) => c.priority.secondary - a.priority.secondary));
    } else s = r;
    this._entries = s;
  }
  markFirstLastVisibleEntry() {
    this.doMarkFirstLastVisibleStatusbarItem(this.getEntries(0)), this.doMarkFirstLastVisibleStatusbarItem(this.getEntries(1));
  }
  doMarkFirstLastVisibleStatusbarItem(t) {
    let n, i;
    for (const r of t) r.container.classList.remove("first-visible-item", "last-visible-item"), !this.isHidden(r.id) && (n || (n = r), i = r);
    n?.container.classList.add("first-visible-item"), i?.container.classList.add("last-visible-item");
  }
};
Sfm.HIDDEN_ENTRIES_KEY = "workbench.statusbar.hidden";
var IOS = Sfm;
I(), GS(), we(), wi(), M1(), us(), zCe(), Jt(), tr(), Ir(), jg(), Hr(), NE(), hh(), kg(), xI(), yu();
var qpa = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this.container = e, this.hoverDelegate = n, this.commandService = i, this.hoverService = r, this.notificationService = s, this.themeService = o, this.entry = void 0, this.foregroundListener = this._register(new on()), this.backgroundListener = this._register(new on()), this.commandMouseListener = this._register(new on()), this.commandTouchListener = this._register(new on()), this.commandKeyboardListener = this._register(new on()), this.hover = void 0, this.labelContainer = ze("a.statusbar-item-label", {
      role: "button",
      tabIndex: -1
    }), this._register(ZT.addTarget(this.labelContainer)), this.label = this._register(new xOS(this.labelContainer)), this.container.appendChild(this.labelContainer), this.beakContainer = ze(".status-bar-item-beak-container"), this.container.appendChild(this.beakContainer), this.update(t);
  }
  get name() {
    return al(this.entry).name;
  }
  get hasCommand() {
    return typeof this.entry?.command < "u";
  }
  update(e) {
    if (this.label.showProgress = e.showProgress ?? !1, (!this.entry || e.text !== this.entry.text) && (this.label.text = e.text, e.text ? Jg(this.labelContainer) : xp(this.labelContainer)), (!this.entry || e.cssClass !== this.entry.cssClass) && (this.label.cssClass = e.cssClass), (!this.entry || e.ariaLabel !== this.entry.ariaLabel) && (this.container.setAttribute("aria-label", e.ariaLabel), this.labelContainer.setAttribute("aria-label", e.ariaLabel)), (!this.entry || e.role !== this.entry.role) && this.labelContainer.setAttribute("role", e.role || "button"), !this.entry || !this.isEqualTooltip(this.entry, e)) {
      let n, i;
      kk_(e.tooltip) ? (i = e.tooltip.content, n = {
        actions: e.tooltip.commands.map(s => ({
          commandId: s.id,
          label: s.title,
          run: () => this.executeCommand(s)
        }))
      }) : i = e.tooltip;
      const r = JT(i) ? {
        markdown: i,
        markdownNotSupportedFallback: void 0
      } : i;
      this.hover ? this.hover.update(r, n) : this.hover = this._register(this.hoverService.setupManagedHover(this.hoverDelegate, this.container, r, {
        ...n,
        dontHideHoverOnClick: e?.dontHideHoverOnClick
      }));
    }
    if (!this.entry || e.command !== this.entry.command || e.commandExecutionTrigger !== this.entry.commandExecutionTrigger) {
      this.commandMouseListener.clear(), this.commandTouchListener.clear(), this.commandKeyboardListener.clear();
      const n = e.command;
      if (n && (n !== tzt || this.hover)) {
        const i = this.getCommandExecutionTrigger(e);
        this.commandMouseListener.value = Yt(this.labelContainer, i === "mousedown" ? On.MOUSE_DOWN : On.CLICK, r => {
          if (i === "mousedown") {
            if (r.button !== 0) return;
            Xc.stop(r, !0);
          }
          this.executeCommand(n);
        }), this.commandTouchListener.value = Yt(this.labelContainer, sv.Tap, () => this.executeCommand(n)), this.commandKeyboardListener.value = Yt(this.labelContainer, On.KEY_DOWN, r => {
          const s = new Cu(r);
          s.equals(ve.Space) || s.equals(ve.Enter) ? (Xc.stop(r), this.executeCommand(n)) : (s.equals(ve.Escape) || s.equals(ve.LeftArrow) || s.equals(ve.RightArrow)) && (Xc.stop(r), this.hover?.hide());
        }), this.labelContainer.classList.remove("disabled");
      } else this.labelContainer.classList.add("disabled");
    }
    (!this.entry || e.showBeak !== this.entry.showBeak) && (e.showBeak ? this.container.classList.add("has-beak") : this.container.classList.remove("has-beak"));
    const t = !!e.backgroundColor || e.kind && e.kind !== "standard";
    if (!this.entry || e.kind !== this.entry.kind) {
      for (const n of fTh) this.container.classList.remove(`${n}-kind`);
      e.kind && e.kind !== "standard" && this.container.classList.add(`${e.kind}-kind`), this.container.classList.toggle("has-background-color", t);
    }
    (!this.entry || e.color !== this.entry.color) && this.applyColor(this.labelContainer, e.color), (!this.entry || e.backgroundColor !== this.entry.backgroundColor) && (this.container.classList.toggle("has-background-color", t), this.applyColor(this.container, e.backgroundColor, !0)), this.entry = e;
  }
  isEqualTooltip({
    tooltip: e
  }, {
    tooltip: t
  }) {
    return e === void 0 ? t === void 0 : JT(e) ? JT(t) && mJc(e, t) : e === t;
  }
  getCommandExecutionTrigger(e) {
    return e.commandExecutionTrigger ?? "click";
  }
  async executeCommand(e) {
    if (e === tzt) this.hover?.show(!0);else {
      const t = typeof e == "string" ? e : e.id,
        n = typeof e == "string" ? [] : e.arguments ?? [];
      try {
        await this.commandService.executeCommand(t, ...n);
      } catch (i) {
        this.notificationService.error(Rg(i));
      }
    }
  }
  applyColor(e, t, n) {
    let i;
    if (n ? this.backgroundListener.clear() : this.foregroundListener.clear(), t) if (sas(t)) {
      i = this.themeService.getColorTheme().getColor(t.id)?.toString();
      const r = this.themeService.onDidColorThemeChange(s => {
        const o = s.getColor(t.id)?.toString();
        n ? e.style.backgroundColor = o ?? "" : e.style.color = o ?? "";
      });
      n ? this.backgroundListener.value = r : this.foregroundListener.value = r;
    } else i = t;
    n ? e.style.backgroundColor = i ?? "" : e.style.color = i ?? "";
  }
};
qpa = re([C(3, Wn), C(4, _a), C(5, pi), C(6, Gr)], qpa);
var xOS = class extends xWe {
  constructor(e) {
    super(e), this.container = e, this.currentText = "", this.currentShowProgress = !1;
  }
  set showProgress(e) {
    this.currentShowProgress !== e && (this.currentShowProgress = e, e && (this.progressCodicon = D5(e === "syncing" ? Qel : B5t)), this.text = this.currentText);
  }
  set cssClass(e) {
    this.currentCssClass !== e && (this.currentCssClass && this.container.classList.remove(this.currentCssClass), e && this.container.classList.add(e), this.currentCssClass = e);
  }
  set text(e) {
    if (this.currentShowProgress && this.progressCodicon) {
      this.container.firstChild !== this.progressCodicon && this.container.appendChild(this.progressCodicon);
      for (const n of Array.from(this.container.childNodes)) n !== this.progressCodicon && n.remove();
      let t = e ?? "";
      t && (t = `\xA0${t}`), Ze(this.container, ...bS(t));
    } else super.text = e;
  }
};
Id(), Ct(), I();
function kfm(e) {
  const t = e;
  return typeof t == "object" && "markdown" in t && "markdownNotSupportedFallback" in t;
}
function AOS(e) {
  const t = e;
  return typeof t == "object" && "element" in t;
}
var ROS = "monaco-statusbar-split-view",
  $at = class extends eat {
    constructor(e, t, n, i, r, s, o, a) {
      super(e, {
        hasTitle: !1
      }, n, r, s), this.instantiationService = t, this.contextService = i, this.contextMenuService = o, this.contextKeyService = a, this.minimumWidth = 0, this.maximumWidth = Number.POSITIVE_INFINITY, this.minimumHeight = $at.HEIGHT, this.maximumHeight = $at.HEIGHT, this.pendingEntries = [], this._onWillDispose = this._register(new be()), this.onWillDispose = this._onWillDispose.event, this.onDidOverrideEntry = this._register(new be()), this.entryOverrides = new Map(), this.compactEntriesDisposable = this._register(new on()), this.styleOverrides = new Set(), this.viewModel = this._register(new IOS(r)), this.onDidChangeEntryVisibility = this.viewModel.onDidChangeEntryVisibility, this.hoverDelegate = this._register(this.instantiationService.createInstance(Lue, "element", {
        instantHover: !0,
        dynamicDelay(c) {
          if (typeof c == "function" || cu(c) || kfm(c) && typeof c.markdown == "function" || AOS(c)) return 500;
        }
      }, (c, l) => ({
        persistence: {
          hideOnKeyDown: !0,
          sticky: l
        }
      }))), this.registerListeners();
    }
    create(e, t) {
      super.create(e, t), this.markSplitViewContainer();
    }
    markSplitViewContainer() {
      const e = this.getContainer();
      if (!e) return;
      const t = () => {
        const s = e.closest(".split-view-view");
        return s ? (s.classList.add(ROS), !0) : !1;
      };
      if (t()) return;
      const n = Ii(e),
        i = this._register(new on()),
        r = () => {
          i.value = BF(() => {
            t() || r();
          }, void 0, n);
        };
      r();
    }
    getViewModel() {
      return this.viewModel;
    }
    registerListeners() {
      this._register(this.onDidChangeEntryVisibility(() => this.updateCompactEntries())), this._register(this.contextService.onDidChangeWorkbenchState(() => this.updateStyles()));
    }
    overrideEntry(e, t) {
      return this.entryOverrides.set(e, t), this.onDidOverrideEntry.fire(e), en(() => {
        this.entryOverrides.get(e) === t && (this.entryOverrides.delete(e), this.onDidOverrideEntry.fire(e));
      });
    }
    withEntryOverride(e, t) {
      const n = this.entryOverrides.get(t);
      return n && (e = {
        ...e,
        ...n
      }), e;
    }
    addEntry(e, t, n, i = 0) {
      let r;
      return Sk_(i) ? r = i : r = {
        primary: i,
        secondary: vC(t)
      }, this.element ? this.doAddEntry(e, t, n, r) : this.doAddPendingEntry(e, t, n, r);
    }
    doAddPendingEntry(e, t, n, i) {
      const r = {
        entry: e,
        id: t,
        alignment: n,
        priority: i
      };
      return this.pendingEntries.push(r), {
        update: o => {
          r.accessor ? r.accessor.update(o) : r.entry = o;
        },
        dispose: () => {
          r.accessor ? r.accessor.dispose() : this.pendingEntries = this.pendingEntries.filter(o => o !== r);
        }
      };
    }
    doAddEntry(e, t, n, i) {
      const r = new We(),
        s = this.doCreateStatusItem(t, n),
        o = r.add(this.instantiationService.createInstance(qpa, s, this.withEntryOverride(e, t), this.hoverDelegate)),
        a = new class {
          constructor() {
            this.id = t, this.extensionId = e.extensionId, this.alignment = n, this.priority = i, this.container = s, this.labelContainer = o.labelContainer;
          }
          get name() {
            return o.name;
          }
          get hasCommand() {
            return o.hasCommand;
          }
        }(),
        {
          needsFullRefresh: c
        } = this.doAddOrRemoveModelEntry(a, !0);
      c ? this.appendStatusbarEntries() : this.appendStatusbarEntry(a);
      let l = e;
      const u = {
        update: h => {
          l = h, o.update(this.withEntryOverride(h, t));
        },
        dispose: () => {
          const {
            needsFullRefresh: h
          } = this.doAddOrRemoveModelEntry(a, !1);
          h ? this.appendStatusbarEntries() : (s.remove(), this.updateCompactEntries()), r.dispose();
        }
      };
      return r.add(this.onDidOverrideEntry.event(h => {
        h === t && u.update(l);
      })), u;
    }
    doCreateStatusItem(e, t, ...n) {
      const i = ze(".statusbar-item", {
        id: e
      });
      return n && i.classList.add(...n), t === 1 ? i.classList.add("right") : i.classList.add("left"), i;
    }
    doAddOrRemoveModelEntry(e, t) {
      const n = this.viewModel.entries;
      t ? this.viewModel.add(e) : this.viewModel.remove(e);
      const i = this.viewModel.entries;
      return t ? n.splice(i.indexOf(e), 0, e) : n.splice(n.indexOf(e), 1), {
        needsFullRefresh: !nh(n, i)
      };
    }
    isEntryVisible(e) {
      return !this.viewModel.isHidden(e);
    }
    updateEntryVisibility(e, t) {
      t ? this.viewModel.show(e) : this.viewModel.hide(e);
    }
    focusNextEntry() {
      this.viewModel.focusNextEntry();
    }
    focusPreviousEntry() {
      this.viewModel.focusPreviousEntry();
    }
    isEntryFocused() {
      return this.viewModel.isEntryFocused();
    }
    focus(e = !0) {
      this.getContainer()?.focus();
      const t = this.viewModel.lastFocusedEntry;
      e && t && setTimeout(() => t.labelContainer.focus(), 0);
    }
    createContentArea(e) {
      this.element = e;
      const t = this._register(this.contextKeyService.createScoped(this.element));
      return iEt.bindTo(t).set(!0), this.leftItemsContainer = ze(".left-items.items-container"), this.element.appendChild(this.leftItemsContainer), this.element.tabIndex = 0, this.rightItemsContainer = ze(".right-items.items-container"), this.element.appendChild(this.rightItemsContainer), this._register(Yt(e, On.CONTEXT_MENU, n => this.showContextMenu(n))), this._register(ZT.addTarget(e)), this._register(Yt(e, sv.Contextmenu, n => this.showContextMenu(n))), this.createInitialStatusbarEntries(), this.element;
    }
    createInitialStatusbarEntries() {
      for (this.appendStatusbarEntries(); this.pendingEntries.length;) {
        const e = this.pendingEntries.shift();
        e && (e.accessor = this.addEntry(e.entry, e.id, e.alignment, e.priority.primary));
      }
    }
    appendStatusbarEntries() {
      const e = al(this.leftItemsContainer),
        t = al(this.rightItemsContainer);
      Hd(e), Hd(t);
      for (const n of [...this.viewModel.getEntries(0), ...this.viewModel.getEntries(1).reverse()]) (n.alignment === 0 ? e : t).appendChild(n.container);
      this.updateCompactEntries();
    }
    appendStatusbarEntry(e) {
      const t = this.viewModel.getEntries(e.alignment);
      e.alignment === 1 && t.reverse();
      const n = al(e.alignment === 0 ? this.leftItemsContainer : this.rightItemsContainer),
        i = t.indexOf(e);
      i + 1 === t.length ? n.appendChild(e.container) : n.insertBefore(e.container, t[i + 1].container), this.updateCompactEntries();
    }
    updateCompactEntries() {
      const e = this.viewModel.entries,
        t = new Map();
      for (const s of e) this.viewModel.isHidden(s.id) || t.set(s.id, s), s.container.classList.remove("compact-left", "compact-right");
      const n = new Map();
      for (const s of t.values()) if (V5n(s.priority.primary) && s.priority.primary.compact) {
        const o = s.priority.primary.location.id,
          a = t.get(o);
        if (!a) continue;
        let c = n.get(o);
        if (!c) {
          for (const l of n.values()) if (l.has(o)) {
            c = l;
            break;
          }
          c || (c = new Map(), n.set(o, c));
        }
        c.set(s.id, s), c.set(a.id, a), s.priority.primary.alignment === 0 ? (a.container.classList.add("compact-left"), s.container.classList.add("compact-right")) : (a.container.classList.add("compact-right"), s.container.classList.add("compact-left"));
      }
      const i = this.getColor(KEe),
        r = this.getColor(irp);
      if (this.compactEntriesDisposable.value = new We(), i && r && !ase(this.theme.type)) for (const [, s] of n) for (const o of s.values()) o.hasCommand && (this.compactEntriesDisposable.value.add(Yt(o.labelContainer, On.MOUSE_OVER, () => {
        s.forEach(a => a.labelContainer.style.backgroundColor = i), o.labelContainer.style.backgroundColor = r;
      })), this.compactEntriesDisposable.value.add(Yt(o.labelContainer, On.MOUSE_OUT, () => {
        s.forEach(a => a.labelContainer.style.backgroundColor = "");
      })));
    }
    showContextMenu(e) {
      Xc.stop(e, !0);
      const t = new sb(Ii(this.element), e);
      let n;
      this.contextMenuService.showContextMenu({
        getAnchor: () => t,
        getActions: () => (n = this.getContextMenuActions(t), n),
        onHide: () => {
          n && Jes(n);
        }
      });
    }
    getContextMenuActions(e) {
      const t = [];
      t.push(uh({
        id: Ryr.ID,
        label: k(3939, null),
        run: () => this.instantiationService.invokeFunction(r => new Ryr().run(r))
      })), t.push(new Jc());
      const n = new Set();
      for (const r of this.viewModel.entries) n.has(r.id) || (t.push(new COS(r.id, r.name, this.viewModel)), n.add(r.id));
      let i;
      for (let r = e.target; r; r = r.parentElement) {
        const s = this.viewModel.findEntry(r);
        if (s) {
          i = s;
          break;
        }
      }
      return i && (t.push(new Jc()), i.extensionId && t.push(this.instantiationService.createInstance(Vpa, i.extensionId)), t.push(new TOS(i.id, i.name, this.viewModel))), t;
    }
    updateStyles() {
      super.updateStyles();
      const e = al(this.getContainer()),
        t = [...this.styleOverrides].sort((a, c) => a.priority - c.priority)[0],
        n = this.getColor(t?.background ?? (this.contextService.getWorkbenchState() !== 1 ? P6o : L6o)) || "";
      e.style.backgroundColor = n;
      const i = this.getColor(t?.foreground ?? (this.contextService.getWorkbenchState() !== 1 ? Ipe : Jip)) || "";
      e.style.color = i;
      const r = this.getColor(nrp),
        s = this.getColor(t?.border ?? (this.contextService.getWorkbenchState() !== 1 ? T8n : trp)) || this.getColor(hc);
      s ? (e.classList.add("status-border-top"), e.style.setProperty("--status-border-top-color", s)) : (e.classList.remove("status-border-top"), e.style.removeProperty("--status-border-top-color"));
      const o = this.getColor(erp);
      this.styleElement || (this.styleElement = pS(e)), this.styleElement.textContent = `

				/* Status bar focus outline */
				.monaco-workbench .part.statusbar:focus {
					outline-color: ${o};
				}

				/* Status bar item focus outline */
				.monaco-workbench .part.statusbar > .items-container > .statusbar-item a:focus-visible {
					outline: 1px solid ${this.getColor(qb) ?? r};
					outline-offset: ${s ? "-2px" : "-1px"};
				}

				/* Notification Beak */
				.monaco-workbench .part.statusbar > .items-container > .statusbar-item.has-beak > .status-bar-item-beak-container:before {
					border-bottom-color: ${n};
				}
			`;
    }
    layout(e, t, n, i) {
      super.layout(e, t, n, i), super.layoutContents(e, t);
    }
    overrideStyle(e) {
      return this.styleOverrides.add(e), this.updateStyles(), en(() => {
        this.styleOverrides.delete(e), this.updateStyles();
      });
    }
    toJSON() {
      return {
        type: "workbench.parts.statusbar"
      };
    }
    dispose() {
      this._onWillDispose.fire(), super.dispose();
    }
  };
$at.HEIGHT = 22, $at = re([C(1, wt), C(2, Gr), C(3, ei), C(4, _n), C(5, Vc), C(6, Jo), C(7, Tn)], $at);
var zpa = class extends $at {
  constructor(e, t, n, i, r, s, o) {
    super("workbench.parts.statusbar", e, t, n, i, r, s, o);
  }
};
zpa = re([C(0, wt), C(1, Gr), C(2, ei), C(3, _n), C(4, Vc), C(5, Jo), C(6, Tn)], zpa);
var Hqn = class extends $at {
  constructor(e, t, n, i, r, s, o, a) {
    const c = Hqn.COUNTER++;
    super(`workbench.parts.auxiliaryStatus.${c}`, t, n, i, r, s, o, a), this.container = e, this.height = $at.HEIGHT;
  }
};
Hqn.COUNTER = 1, Hqn = re([C(1, wt), C(2, Gr), C(3, ei), C(4, _n), C(5, Vc), C(6, Jo), C(7, Tn)], Hqn);
var Kpa = class extends jia {
  constructor(e, t, n) {
    super("workbench.statusBarService", n, t), this.instantiationService = e, this._onDidCreateAuxiliaryStatusbarPart = this._register(new be()), this.onDidCreateAuxiliaryStatusbarPart = this._onDidCreateAuxiliaryStatusbarPart.event, this.mainPart = this._register(this.instantiationService.createInstance(zpa)), this._register(this.registerPart(this.mainPart)), this.onDidChangeEntryVisibility = this.mainPart.onDidChangeEntryVisibility;
  }
  getViewModel() {
    return this.mainPart.getViewModel();
  }
  createAuxiliaryStatusbarPart(e) {
    const t = ze("footer.part.statusbar", {
      role: "status",
      "aria-live": "off",
      tabIndex: "0"
    });
    t.style.position = "relative", e.appendChild(t);
    const n = this.instantiationService.createInstance(Hqn, t),
      i = this.registerPart(n);
    return n.create(t), It.once(n.onWillDispose)(() => i.dispose()), this._onDidCreateAuxiliaryStatusbarPart.fire(n), n;
  }
  createScoped(e, t) {
    return t.add(this.instantiationService.createInstance(Ypa, e));
  }
  addEntry(e, t, n, i = 0) {
    return e.showInAllWindows ? this.doAddEntryToAllWindows(e, t, n, i) : this.mainPart.addEntry(e, t, n, i);
  }
  doAddEntryToAllWindows(e, t, n, i = 0) {
    const r = new We(),
      s = new Set();
    let o = e;
    function a(c) {
      const l = new We();
      l.add(c.onWillDispose(() => l.dispose()));
      const u = l.add(c.addEntry(o, t, n, i));
      s.add(u), l.add(en(() => s.delete(u))), r.add(l), l.add(en(() => r.delete(l)));
    }
    for (const c of this.parts) a(c);
    return r.add(this.onDidCreateAuxiliaryStatusbarPart(c => a(c))), {
      update: c => {
        o = c;
        for (const l of s) l.update(c);
      },
      dispose: () => r.dispose()
    };
  }
  isEntryVisible(e) {
    return this.mainPart.isEntryVisible(e);
  }
  updateEntryVisibility(e, t) {
    for (const n of this.parts) n.updateEntryVisibility(e, t);
  }
  overrideEntry(e, t) {
    const n = new We();
    for (const i of this.parts) n.add(i.overrideEntry(e, t));
    return n;
  }
  focus(e) {
    this.activePart.focus(e);
  }
  focusNextEntry() {
    this.activePart.focusNextEntry();
  }
  focusPreviousEntry() {
    this.activePart.focusPreviousEntry();
  }
  isEntryFocused() {
    return this.activePart.isEntryFocused();
  }
  overrideStyle(e) {
    const t = new We();
    for (const n of this.parts) t.add(n.overrideStyle(e));
    return t;
  }
};
Kpa = re([C(0, wt), C(1, _n), C(2, Gr)], Kpa);
var Ypa = class extends Ee {
  constructor(e, t) {
    super(), this.statusbarEntryContainer = e, this.statusbarService = t, this.onDidChangeEntryVisibility = this.statusbarEntryContainer.onDidChangeEntryVisibility;
  }
  getViewModel() {
    return this.statusbarService.getViewModel();
  }
  createAuxiliaryStatusbarPart(e) {
    return this.statusbarService.createAuxiliaryStatusbarPart(e);
  }
  createScoped(e, t) {
    return this.statusbarService.createScoped(e, t);
  }
  getPart() {
    return this.statusbarEntryContainer;
  }
  addEntry(e, t, n, i = 0) {
    return this.statusbarEntryContainer.addEntry(e, t, n, i);
  }
  isEntryVisible(e) {
    return this.statusbarEntryContainer.isEntryVisible(e);
  }
  updateEntryVisibility(e, t) {
    this.statusbarEntryContainer.updateEntryVisibility(e, t);
  }
  overrideEntry(e, t) {
    return this.statusbarEntryContainer.overrideEntry(e, t);
  }
  focus(e) {
    this.statusbarEntryContainer.focus(e);
  }
  focusNextEntry() {
    this.statusbarEntryContainer.focusNextEntry();
  }
  focusPreviousEntry() {
    this.statusbarEntryContainer.focusPreviousEntry();
  }
  isEntryFocused() {
    return this.statusbarEntryContainer.isEntryFocused();
  }
  overrideStyle(e) {
    return this.statusbarEntryContainer.overrideStyle(e);
  }
};
Ypa = re([C(1, CS)], Ypa), un(CS, Kpa, 0), I(), Mn(), rNe(), un(Fte, PWe, 0), I(), Mn(), un(xOe, v2y, 1), I(), ni(), I(), ut(), Uu(), ni(), Xn();
var MOS = class extends vt {
  constructor() {
    super({
      id: "menu.resetHiddenStates",
      title: De(1783, "Reset All Menus"),
      category: Kn.View,
      f1: !0
    });
  }
  run(e) {
    e.get(hu).resetHiddenStates(), e.get(Gn).info("did RESET all menu hidden states");
  }
};
nhs(), Mn(), un(hu, v1i, 1), Ye(MOS), I(), _6e(), I(), ii(), we(), hi(), Zp(), ut(), wi(), jc(), Mn(), tr(), zP();
var $tn = !1;
function p0r(e) {
  return e.scheme === ft.file ? e.fsPath : e.path;
}