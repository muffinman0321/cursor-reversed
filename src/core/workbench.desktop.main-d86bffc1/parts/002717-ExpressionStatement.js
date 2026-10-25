Ye(h2S), Ye(p2S), xi.registerCommand("cursor.browserAutomation.internal.captureScreenshot", async (e, t, n) => {
  const i = e.get(Wn),
    s = e.get(f0).getView(t);
  if (!s) return {
    success: !1,
    error: "Browser view not found"
  };
  const o = await s.getWebContentsId();
  return o === void 0 || typeof o != "number" ? {
    success: !1,
    error: "Could not get webContentsId for browser view."
  } : await i.executeCommand("cursor.browserAutomation.captureWebviewScreenshot", o, n);
}), xi.registerCommand("cursor.browserAutomation.internal.navigateWebview", async (e, t, n) => {
  const i = e.get(CTt),
    r = e.get(f0);
  try {
    const s = n.url,
      o = r.getView(t);
    return o ? (o.navigate(s), {
      success: !0,
      url: s
    }) : {
      success: !1,
      error: "Browser view not found"
    };
  } catch (s) {
    return {
      success: !1,
      error: s instanceof Error ? s.message : String(s)
    };
  }
});
var m2S = class extends vt {
  constructor() {
    super({
      id: xBu,
      title: {
        value: "Find in Chat",
        original: "Find in Chat"
      },
      f1: !1,
      keybinding: {
        primary: Me.CtrlCmd | ve.KeyF,
        weight: 200,
        when: he.and(he.has("composerFocused"), knt.negate())
      }
    });
  }
  async run(e) {
    const t = e.get(v_),
      i = e.get(Qs).selectedComposerId;
    i && t.revealFindWidget(i);
  }
};
Ye(m2S);
var g2S = class extends vt {
  constructor() {
    super({
      id: ABu,
      title: {
        value: "Close Find in Chat",
        original: "Close Find in Chat"
      },
      f1: !1,
      keybinding: {
        primary: ve.Escape,
        weight: 200,
        when: knt
      }
    });
  }
  async run(e) {
    const t = e.get(v_),
      i = e.get(Qs).selectedComposerId;
    i && t.hideFindWidget(i);
  }
};
Ye(g2S);
var f2S = class extends vt {
  constructor() {
    super({
      id: RBu,
      title: {
        value: "Find Next in Chat",
        original: "Find Next in Chat"
      },
      f1: !1,
      keybinding: [{
        primary: ve.F3,
        weight: 200,
        when: knt
      }, {
        primary: ve.Enter,
        weight: 200,
        when: knt
      }]
    });
  }
  async run(e) {
    const t = e.get(v_),
      i = e.get(Qs).selectedComposerId;
    i && t.findNext(i);
  }
};
Ye(f2S);
var v2S = class extends vt {
  constructor() {
    super({
      id: MBu,
      title: {
        value: "Find Previous in Chat",
        original: "Find Previous in Chat"
      },
      f1: !1,
      keybinding: [{
        primary: Me.Shift | ve.F3,
        weight: 200,
        when: knt
      }, {
        primary: Me.Shift | ve.Enter,
        weight: 200,
        when: knt
      }]
    });
  }
  async run(e) {
    const t = e.get(v_),
      i = e.get(Qs).selectedComposerId;
    i && t.findPrevious(i);
  }
};
Ye(v2S), rl(), Tg(), one(), ea();
var _2S = 1200,
  Dtn = class extends dr {
    constructor(e) {
      super(e.id, e.name, e.classNames?.join(" "), !0), this.item = e, this._onDidChangeCompositeBarActionItem = this._register(new be()), this.onDidChangeCompositeBarActionItem = this._onDidChangeCompositeBarActionItem.event, this._onDidChangeActivity = this._register(new be()), this.onDidChangeActivity = this._onDidChangeActivity.event, this._activities = [];
    }
    get compositeBarActionItem() {
      return this.item;
    }
    set compositeBarActionItem(e) {
      this._label = e.name, this.item = e, this._onDidChangeCompositeBarActionItem.fire(this);
    }
    get activities() {
      return this._activities;
    }
    set activities(e) {
      this._activities = e, this._onDidChangeActivity.fire(e);
    }
    activate() {
      this.checked || this._setChecked(!0);
    }
    deactivate() {
      this.checked && this._setChecked(!1);
    }
  },
  Oqn = class extends YP {
    constructor(e, t, n, i, r, s, o, a) {
      super(null, e, t), this.badgesEnabled = n, this.themeService = i, this.hoverService = r, this.configurationService = s, this.keybindingService = o, this.commandService = a, this.isRenaming = !1, this.originalMaxWidth = "", this.originalMinWidth = "", this._compositeBarRenderListeners = this._register(new We()), this.badgeDisposable = this._register(new on()), this.worktreeEffectDisposable = this._register(new on()), this.viewContainersRegistry = yn.as(Am.ViewContainersRegistry), this.options = t, this._register(this.themeService.onDidColorThemeChange(this.onThemeChange, this)), this._register(e.onDidChangeCompositeBarActionItem(() => this.update())), this._register(It.filter(o.onDidUpdateKeybindings, () => this.keybindingLabel !== this.computeKeybindingLabel())(() => this.updateTitle())), this._register(e.onDidChangeActivity(() => this.updateActivity()));
    }
    get compositeBarActionItem() {
      return this._action.compositeBarActionItem;
    }
    updateStyles() {
      const e = this.themeService.getColorTheme(),
        t = this.options.colors(e);
      if (this.label) {
        if (this.options.icon) {
          const n = this._action.checked ? t.activeForegroundColor : t.inactiveForegroundColor;
          this.compositeBarActionItem.iconUrl ? (this.label.style.backgroundColor = n ? n.toString() : "", this.label.style.color = "") : (this.label.style.color = n ? n.toString() : "", this.label.style.backgroundColor = "");
        } else {
          const n = this._action.checked ? t.activeForegroundColor : t.inactiveForegroundColor,
            i = this._action.checked ? t.activeBorderBottomColor : null;
          this.label.style.color = n ? n.toString() : "", this.label.style.borderBottomColor = i ? i.toString() : "";
        }
        this.container.style.setProperty("--insert-border-color", t.dragAndDropBorder ? t.dragAndDropBorder.toString() : "");
      }
      if (this.badgeContent) {
        const n = this.getActivities()[0]?.badge.getColors(e),
          i = n?.badgeForeground ?? t.badgeForeground ?? e.getColor(kMe),
          r = n?.badgeBackground ?? t.badgeBackground ?? e.getColor(rse),
          s = n?.badgeBorder ?? e.getColor(hc);
        this.badgeContent.style.color = i ? i.toString() : "", this.badgeContent.style.backgroundColor = r ? r.toString() : "", this.badgeContent.style.borderStyle = s && !this.options.compact ? "solid" : "", this.badgeContent.style.borderWidth = s ? "1px" : "", this.badgeContent.style.borderColor = s ? s.toString() : "";
      }
    }
    render(e) {
      super.render(e), this.container = e, this.container.classList.add("composite-bar-action-tab"), this.options.icon && this.container.classList.add("icon"), this.options.hasPopup ? (this.container.setAttribute("role", "button"), this.container.setAttribute("aria-haspopup", "true")) : this.container.setAttribute("role", "tab"), this.statusIndicator = document.createElement("div"), this.statusIndicator.className = "status-indicator", this.container.appendChild(this.statusIndicator), this.updateStatusIndicator(), this._compositeBarRenderListeners.clear(), this._compositeBarRenderListeners.add(Yt(this.container, On.MOUSE_DOWN, () => {
        this.container.classList.add("clicked");
      })), this._compositeBarRenderListeners.add(Yt(this.container, On.MOUSE_UP, () => {
        this.mouseUpTimeout && clearTimeout(this.mouseUpTimeout), this.mouseUpTimeout = setTimeout(() => {
          this.container.classList.remove("clicked");
        }, 800);
      }));
      const t = new We();
      this._register(t);
      const n = () => ({
          content: this.computeTitle(),
          target: this.container,
          position: {
            hoverPosition: this.options.hoverOptions.position()
          },
          persistence: {
            hideOnKeyDown: !0
          },
          appearance: {
            showPointer: !0,
            compact: !0
          }
        }),
        i = new sc(() => {
          this.hoverService.showInstantHover(n(), !1);
        }, _2S);
      t.add(i), t.add(Yt(this.container, On.MOUSE_OVER, () => {
        this.hasContainerDeletion(this.compositeBarActionItem.id) ? i.isScheduled() || i.schedule() : this.hoverService.showInstantHover(n(), !1);
      })), t.add(Yt(this.container, On.MOUSE_LEAVE, () => {
        i.cancel();
      }));
      const r = document.createElement("div");
      r.classList.add("composite-bar-action-tab-label"), r.style.display = "flex", r.style.alignItems = "center", r.style.flex = "1 1 auto", r.style.minWidth = "0", r.style.gap = "4px", this.container.appendChild(r), this.label = Ze(r, ze("a")), this.label.setAttribute("aria-id", "chat-horizontal-tab"), this.label.style.flex = "1 1 auto", this.label.style.minWidth = "0";
      const s = document.createElement("div");
      s.classList.add("codicon", "codicon-terminal"), s.style.display = "none", s.style.fontSize = "11px", s.style.color = "var(--cursor-icon-primary)", s.style.flexShrink = "0", s.style.alignSelf = "center", r.insertBefore(s, this.label);
      const o = document.createElement("div");
      o.classList.add("codicon", "codicon-cloud-two", "cloud-indicator"), o.style.display = "none", o.style.fontSize = "11px", o.style.color = "var(--vscode-foreground)", o.style.opacity = "0.7", o.style.flexShrink = "0", o.style.alignSelf = "center", o.style.marginInlineEnd = "-2px", r.insertBefore(o, this.label);
      const a = document.createElement("div");
      a.classList.add("codicon", "codicon-git-branch", "worktree-indicator"), a.style.display = "none", a.style.fontSize = "11px", a.style.color = "var(--vscode-foreground)", a.style.opacity = "0.7", a.style.flexShrink = "0", a.style.alignSelf = "center", a.style.marginInlineEnd = "-2px", r.insertBefore(a, this.label), this.badge = Ze(e, ze(".badge")), this.badgeContent = Ze(this.badge, ze(".badge-content")), this.removeButton = document.createElement("div"), this.removeButton.classList.add("codicon", "codicon-close", "remove-button"), this.removeButton.style.position = "absolute", this.removeButton.style.right = "0", this.removeButton.style.top = "50%", this.removeButton.style.transform = "translateY(-50%)", this.removeButton.style.cursor = "pointer", this.removeButton.style.zIndex = "2", this.removeButton.style.opacity = "0", this.removeButton.style.pointerEvents = "none", e.appendChild(this.removeButton), this._compositeBarRenderListeners.add(Yt(this.removeButton, On.CLICK, u => {
        if (u.stopPropagation(), u.preventDefault(), this.hasContainerDeletion(this.compositeBarActionItem.id)) {
          const h = this.viewContainersRegistry.get(this.compositeBarActionItem.id);
          if (h) {
            const p = this.viewContainersRegistry.getViewContainerDeletion(h.id);
            p && p();
          }
        }
      }));
      const c = () => {
          const u = this.label.scrollWidth > this.label.clientWidth;
          this.container.classList.toggle("is-truncated", u);
        },
        l = ua();
      if (l && "ResizeObserver" in l) {
        const u = new l.ResizeObserver(() => {
          c();
        });
        u.observe(this.label), this._register(en(() => u.disconnect()));
      }
      l.requestAnimationFrame(() => c()), this._compositeBarRenderListeners.add(Yt(this.container, "focus", () => {
        l.requestAnimationFrame(() => c());
      })), this._compositeBarRenderListeners.add(Yt(e, On.MOUSE_ENTER, () => {
        this.hasContainerDeletion(this.compositeBarActionItem.id) && this.removeButton && (this.removeButton.style.opacity = "1", this.removeButton.style.pointerEvents = "auto", this.updateStatusIndicator());
      })), this._compositeBarRenderListeners.add(Yt(e, On.MOUSE_LEAVE, () => {
        this.removeButton && (this.removeButton.style.opacity = "0", this.removeButton.style.pointerEvents = "none", this.updateStatusIndicator());
      })), this._compositeBarRenderListeners.add(Yt(this.removeButton, On.DBLCLICK, u => {
        u.stopPropagation();
      })), this._compositeBarRenderListeners.add(Yt(e, On.AUXCLICK, u => {
        if (u.button === 1 && (u.preventDefault(), u.stopPropagation(), this.hasContainerDeletion(this.compositeBarActionItem.id))) {
          const h = this.viewContainersRegistry.get(this.compositeBarActionItem.id);
          if (h) {
            const p = this.viewContainersRegistry.getViewContainerDeletion(h.id);
            p && p();
          }
        }
      })), this._compositeBarRenderListeners.add(Yt(this.container, On.DBLCLICK, u => {
        u.stopPropagation(), u.preventDefault(), this.startInlineRename();
      })), Ze(e, ze(".active-item-indicator")), xp(this.badge), this.update(), this.updateStyles(), this.updateTitle();
    }
    onThemeChange(e) {
      this.updateStyles();
    }
    update() {
      this.updateLabel(), this.updateActivity(), this.updateTitle(), this.updateStyles(), this.updateStatusIndicator(), this.refreshWorktreeIcon?.();
    }
    getActivities() {
      return this._action instanceof Dtn ? this._action.activities : [];
    }
    updateActivity() {
      if (!this.badge || !this.badgeContent || !(this._action instanceof Dtn)) return;
      const {
        badges: e,
        type: t
      } = this.getVisibleBadges(this.getActivities());
      this.badgeDisposable.value = new We(), Hd(this.badgeContent), xp(this.badge);
      const n = this.badgesEnabled(this.compositeBarActionItem.id);
      if (e.length > 0 && n) {
        const i = [];
        if (this.options.compact && i.push("compact"), t === "progress") Jg(this.badge), i.push("progress-badge");else if (t === "number") {
          const r = e.reduce((s, o) => s + (o instanceof SQ ? o.number : 0), 0);
          if (r > 0) {
            let s = r.toString();
            if (r > 999) {
              const o = r / 1e3,
                a = Math.floor(o);
              s = o > a ? `${a}K+` : `${o}K`;
            }
            this.options.compact && s.length >= 3 && i.push("compact-content"), this.badgeContent.textContent = s, Jg(this.badge);
          }
        } else if (t === "icon") {
          i.push("icon-badge");
          const r = ["icon-overlay", ...Ft.asClassNameArray(e[0].icon)];
          this.badgeContent.classList.add(...r), this.badgeDisposable.value.add(en(() => this.badgeContent?.classList.remove(...r))), Jg(this.badge);
        }
        i.length && (this.badge.classList.add(...i), this.badgeDisposable.value.add(en(() => this.badge.classList.remove(...i))));
      }
      this.updateTitle(), this.updateStyles();
    }
    getVisibleBadges(e) {
      const t = e.filter(r => r.badge instanceof nen).map(r => r.badge);
      if (t.length > 0) return {
        badges: t,
        type: "progress"
      };
      const n = e.filter(r => r.badge instanceof Gyr).map(r => r.badge);
      if (n.length > 0) return {
        badges: n,
        type: "icon"
      };
      const i = e.filter(r => r.badge instanceof SQ).map(r => r.badge);
      return i.length > 0 ? {
        badges: i,
        type: "number"
      } : {
        badges: [],
        type: void 0
      };
    }
    updateLabel() {
      this.label.className = "action-label", this.compositeBarActionItem.classNames && this.label.classList.add(...this.compositeBarActionItem.classNames), this.options.icon || (this.label.textContent = this.action.label);
    }
    updateTitle() {
      const e = this.computeTitle();
      [this.label, this.badge, this.container].forEach(t => {
        t && (t.setAttribute("aria-label", e), t.setAttribute("title", ""), t.removeAttribute("title"));
      });
    }
    computeTitle() {
      this.keybindingLabel = this.computeKeybindingLabel();
      let e = this.keybindingLabel ? k(3272, null, this.compositeBarActionItem.name, this.keybindingLabel) : this.compositeBarActionItem.name;
      const t = this.getVisibleBadges(this.action.activities).badges;
      for (const n of t) n.getDescription() && (e = `${e} - ${n.getDescription()}`);
      return e;
    }
    computeKeybindingLabel() {
      return (this.compositeBarActionItem.keybindingId ? this.keybindingService.lookupKeybinding(this.compositeBarActionItem.keybindingId) : null)?.getLabel();
    }
    dispose() {
      super.dispose(), this.mouseUpTimeout && (clearTimeout(this.mouseUpTimeout), this.mouseUpTimeout = null), this.badge && this.badge.remove(), this.removeButton && (this.removeButton.remove(), this.removeButton = void 0), this.statusIndicator && (this.statusIndicator.remove(), this.statusIndicator = void 0), this.renameInput && this.cancelRename();
    }
    hasContainerDeletion(e) {
      const t = this.viewContainersRegistry.get(e);
      return !!t && !!this.viewContainersRegistry.getViewContainerDeletion(t.id);
    }
    startInlineRename() {
      if (!this.compositeBarActionItem.id.startsWith(cue) || this.isRenaming) return;
      this.isRenaming = !0;
      const e = this.compositeBarActionItem.name;
      this.label.style.display = "none", this.originalMaxWidth = this.container.style.maxWidth, this.originalMinWidth = this.container.style.minWidth, this.renameInput = document.createElement("input"), this.renameInput.type = "text", this.renameInput.value = e, this.renameInput.className = "rename-input", this.renameInput.style.fontSize = "12px", this.renameInput.style.lineHeight = "14px", this.renameInput.style.padding = "0px 0px 0px 4px", this.container.style.maxWidth = "300px", this.container.style.minWidth = "60px", this.container.appendChild(this.renameInput), this.resizeInputToContent(), this.renameInput.focus(), this.renameInput.select(), this.renameInput.addEventListener("keydown", t => {
        t.stopPropagation(), t.key === "Enter" ? (t.preventDefault(), this.finishRename()) : t.key === "Escape" && (t.preventDefault(), this.cancelRename());
      }), this.renameInput.addEventListener("keyup", t => {
        t.stopPropagation();
      }), this.renameInput.addEventListener("keypress", t => {
        t.stopPropagation();
      }), this.renameInput.addEventListener("click", t => {
        t.stopPropagation();
      }), this.renameInput.addEventListener("input", () => {
        this.resizeInputToContent();
      }), this.renameInput.addEventListener("blur", () => {
        this.finishRename();
      });
    }
    resizeInputToContent() {
      if (!this.renameInput) return;
      const e = ua(),
        t = e.document.createElement("span");
      t.style.position = "absolute", t.style.visibility = "hidden", t.style.whiteSpace = "nowrap", t.style.pointerEvents = "none", t.style.top = "-9999px", t.style.left = "-9999px";
      const n = e.getComputedStyle(this.renameInput);
      t.style.font = n.font, t.style.fontSize = n.fontSize || "12px", t.style.fontFamily = n.fontFamily, t.style.fontWeight = n.fontWeight, t.style.letterSpacing = n.letterSpacing, t.textContent = this.renameInput.value || "W", e.document.body.appendChild(t);
      const i = t.offsetWidth;
      e.document.body.removeChild(t);
      const a = Math.max(60, Math.min(400, i + 30)),
        c = parseInt(this.container.style.width) || 0;
      Math.abs(a - c) > 5 && (this.container.style.width = `${a}px`, this.container.style.flexShrink = "0");
    }
    async finishRename() {
      if (!this.renameInput || !this.isRenaming) return;
      const e = this.renameInput.value.trim(),
        t = this.compositeBarActionItem.name;
      if (e && e !== t) try {
        await this.performRename(e);
      } catch (n) {
        console.error("Error renaming composer:", n);
      }
      this.cancelRename();
    }
    cancelRename() {
      if (this.isRenaming) {
        if (this.isRenaming = !1, this.renameInput) {
          if (this.container.style.maxWidth = this.originalMaxWidth, this.container.style.minWidth = this.originalMinWidth, this.container.style.width = "", this.container.style.flexShrink = "", this.renameInput.blur(), this.compositeBarActionItem.id.startsWith(cue)) try {
            this.commandService.executeCommand(Vkt);
          } catch (e) {
            console.log("[composer] Could not focus composer after rename:", e);
          }
          this.renameInput.remove(), this.renameInput = void 0;
        }
        this.label && (this.label.style.display = "");
      }
    }
    async performRename(e) {
      console.log("Rename not implemented in base class:", e);
    }
    updateStatusIndicator() {
      if (!this.statusIndicator) return;
      const e = this.viewContainersRegistry.getViewContainerStatus(this.compositeBarActionItem.id),
        t = this.statusIndicator.classList.contains("unread");
      e === "unread" ? this.statusIndicator.classList.add("unread") : this.statusIndicator.classList.remove("unread");
    }
  };
Oqn = re([C(3, Gr), C(4, _a), C(5, qt), C(6, Yr), C(7, Wn)], Oqn);
var Jgm = class extends Dtn {
    constructor(e, t) {
      super({
        id: "additionalComposites.action",
        name: t ? "More Chats" : k(3273, null),
        classNames: t ? Ft.asClassNameArray(Oe.chevronDown) : Ft.asClassNameArray(Oe.more)
      }), this.showMenu = e;
    }
    async run() {
      this.showMenu();
    }
  },
  Apa = class extends Oqn {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
      super(e, {
        icon: !0,
        colors: s,
        hasPopup: !0,
        hoverOptions: o
      }, () => !0, c, l, u, h, p), this.getOverflowingComposites = t, this.getActiveCompositeId = n, this.getBadge = i, this.getCompositeOpenAction = r, this.contextMenuService = a;
    }
    showMenu() {
      this.contextMenuService.showContextMenu({
        getAnchor: () => this.container,
        getActions: () => this.getActions(),
        getCheckedActionsRepresentation: () => "radio"
      });
    }
    getActions() {
      return this.getOverflowingComposites().map(e => {
        const t = this.getCompositeOpenAction(e.id);
        t.checked = this.getActiveCompositeId() === t.id;
        const n = this.getBadge(e.id);
        let i;
        return n instanceof SQ && (i = n.number), i ? t.label = k(3274, null, e.name, i) : t.label = e.name || "", t;
      });
    }
  };
Apa = re([C(7, Jo), C(8, Gr), C(9, _a), C(10, qt), C(11, Yr), C(12, Wn)], Apa);
var Rpa = class extends Oqn {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
    super(t, e, a.areBadgesEnabled.bind(a), h, p, g, l, f), this.toggleCompositePinnedAction = n, this.toggleCompositeBadgeAction = i, this.compositeContextMenuActionsProvider = r, this.contextMenuActionsProvider = s, this.dndHandler = o, this.compositeBar = a, this.contextMenuService = c, this.instantiationService = u, this._compositeRenderListeners = this._register(new We());
  }
  render(e) {
    super.render(e), this.updateChecked(), this.updateEnabled(), this._compositeRenderListeners.clear(), this._compositeRenderListeners.add(Yt(this.container, On.CONTEXT_MENU, s => {
      Xc.stop(s, !0), this.showContextMenu(e);
    }));
    let t;
    this.compositeBarActionItem.id !== "workbench.view.extension.backgroundAgent" && this._register(tWe.INSTANCE.registerDraggable(this.container, () => ({
      type: "composite",
      id: this.compositeBarActionItem.id
    }), {
      onDragOver: s => {
        const o = s.dragAndDropData.getData().id !== this.compositeBarActionItem.id && this.dndHandler.onDragOver(s.dragAndDropData, this.compositeBarActionItem.id, s.eventData);
        zIt(s.eventData.dataTransfer, "move", o), t = this.updateFromDragging(e, o, s.eventData);
      },
      onDragLeave: s => {
        t = this.updateFromDragging(e, !1, s.eventData);
      },
      onDragEnd: s => {
        t = this.updateFromDragging(e, !1, s.eventData);
      },
      onDrop: s => {
        Xc.stop(s.eventData, !0), this.dndHandler.drop(s.dragAndDropData, this.compositeBarActionItem.id, s.eventData, t), t = this.updateFromDragging(e, !1, s.eventData);
      },
      onDragStart: s => {
        s.dragAndDropData.getData().id === this.compositeBarActionItem.id && (s.eventData.dataTransfer && (s.eventData.dataTransfer.effectAllowed = "move"), this.blur());
      }
    })), [this.badge, this.label].forEach(s => this._register(new wus(s, () => {
      this.action.checked || this.action.run();
    }))), this.updateStyles();
    const n = this.container.querySelector(".codicon.codicon-terminal");
    if (n) {
      if (!this.compositeBarActionItem.id.startsWith(cue)) {
        n.style.display = "none";
        return;
      }
      const s = this.viewContainersRegistry.get(this.compositeBarActionItem.id),
        o = this.instantiationService.invokeFunction(p => p.get(Qs));
      let a = s ? o.getComposerIdFromViewContainer(s) : void 0;
      if (!a) {
        const p = this.compositeBarActionItem.id,
          g = p.lastIndexOf(".");
        a = g >= 0 ? p.slice(g + 1) : void 0;
      }
      const c = this.instantiationService.invokeFunction(p => p.get(yz)),
        l = this.instantiationService.invokeFunction(p => p.get(Co));
      (() => {
        if (!a) {
          n.style.display = "none";
          return;
        }
        const p = o.getHandleIfLoaded(a);
        if (!p) {
          n.style.display = "none";
          return;
        }
        const g = c.isToolformerCurrentlyWaitingForTerminalReview(p),
          v = o.allComposersData.allComposers.find(b => b.composerId === a)?.hasBlockingPendingActions === !0;
        n.style.display = g || v ? "" : "none";
      })();
      const h = l.onChangeEffectManuallyDisposed({
        deps: [() => {
          if (!a) return !1;
          const p = o.getHandleIfLoaded(a);
          return p ? c.isToolformerCurrentlyWaitingForTerminalReview(p) : !1;
        }, () => a ? o.allComposersData.allComposers.find(p => p.composerId === a)?.hasBlockingPendingActions === !0 : !1],
        onChange: ({
          deps: p
        }) => {
          const g = p?.[0] ?? !1,
            f = p?.[1] ?? !1;
          n.style.display = g || f ? "" : "none";
        }
      });
      this._register(h);
    }
    const i = this.container.querySelector(".worktree-indicator"),
      r = this.container.querySelector(".cloud-indicator");
    if (i && r) {
      if (!this.compositeBarActionItem.id.startsWith(cue)) {
        i.style.display = "none", r.style.display = "none", this.worktreeEffectDisposable.value = void 0, this.currentWorktreeComposerId = void 0, this.worktreeIcon = void 0, this.refreshWorktreeIcon = void 0;
        return;
      }
      const s = this.instantiationService.invokeFunction(v => v.get(Qs)),
        o = this.instantiationService.invokeFunction(v => v.get(Co)),
        a = () => {
          const v = this.viewContainersRegistry.get(this.compositeBarActionItem.id);
          let b = v ? s.getComposerIdFromViewContainer(v) : void 0;
          if (!b) {
            const y = this.compositeBarActionItem.id,
              w = y.lastIndexOf(".");
            b = w >= 0 ? y.slice(w + 1) : void 0;
          }
          return b;
        },
        c = v => s.allComposersData.allComposers.find(b => b.composerId === v),
        l = v => !!s.getComposerDataIfLoaded(v)?.createdFromBackgroundAgent?.bcId,
        u = v => !!c(v)?.createdFromBackgroundAgent?.bcId,
        h = v => {
          const b = s.getComposerDataIfLoaded(v);
          return !!(b?.gitWorktree || b?.worktreeStartedReadOnly);
        },
        p = v => c(v)?.isWorktree === !0,
        g = ({
          isCloudComposer: v,
          hasWorktree: b
        }) => {
          r.style.display = v ? "" : "none", i.style.display = !v && b ? "" : "none";
        },
        f = () => {
          const v = a();
          if (!v) {
            this.currentWorktreeComposerId = void 0, this.worktreeEffectDisposable.value = void 0, g({
              isCloudComposer: !1,
              hasWorktree: !1
            });
            return;
          }
          const b = () => {
            const y = l(v) || u(v),
              w = h(v) || p(v);
            g({
              isCloudComposer: y,
              hasWorktree: w
            });
          };
          v !== this.currentWorktreeComposerId ? (this.currentWorktreeComposerId = v, this.worktreeEffectDisposable.value = void 0, b(), this.worktreeEffectDisposable.value = o.onChangeEffectManuallyDisposed({
            deps: [() => l(v), () => u(v), () => h(v), () => p(v)],
            onChange: ({
              deps: y
            }) => {
              const w = !!(y?.[0] || y?.[1]),
                E = !!(y?.[2] || y?.[3]);
              g({
                isCloudComposer: w,
                hasWorktree: E
              });
            }
          })) : b();
        };
      this.worktreeIcon = i, this.refreshWorktreeIcon = f, f();
    } else i && (i.style.display = "none"), r && (r.style.display = "none"), this.worktreeEffectDisposable.value = void 0, this.currentWorktreeComposerId = void 0, this.worktreeIcon = void 0, this.refreshWorktreeIcon = void 0;
  }
  updateFromDragging(e, t, n) {
    const i = e.getBoundingClientRect(),
      r = n.clientX,
      s = n.clientY,
      o = i.bottom - i.top,
      a = i.right - i.left,
      c = s <= i.top + o * .4,
      l = s > i.bottom - o * .4,
      u = s <= i.top + o * .5,
      h = r <= i.left + a * .4,
      p = r > i.right - a * .4,
      g = r <= i.left + a * .5,
      f = e.classList,
      v = {
        vertical: f.contains("top") ? "top" : f.contains("bottom") ? "bottom" : void 0,
        horizontal: f.contains("left") ? "left" : f.contains("right") ? "right" : void 0
      },
      b = c || u && !v.vertical || !l && v.vertical === "top",
      y = l || !u && !v.vertical || !c && v.vertical === "bottom",
      w = h || g && !v.horizontal || !p && v.horizontal === "left",
      E = p || !g && !v.horizontal || !h && v.horizontal === "right";
    if (e.classList.toggle("top", t && b), e.classList.toggle("bottom", t && y), e.classList.toggle("left", t && w), e.classList.toggle("right", t && E), !!t) return {
      verticallyBefore: b,
      horizontallyBefore: w
    };
  }
  showContextMenu(e) {
    const t = [];
    if (this.compositeBarActionItem.id.startsWith(cue)) {
      const u = this.instantiationService.invokeFunction(h => h.get(Yo));
      t.push({
        id: "composer.renameComposer",
        label: "Rename Chat",
        tooltip: "Rename Chat",
        class: void 0,
        enabled: !0,
        run: () => this.startInlineRename()
      }, {
        id: wpa.ID,
        label: "Open as Editor",
        tooltip: "Open as Editor",
        class: void 0,
        enabled: !0,
        run: () => this.commandService.executeCommand(wpa.ID)
      }, {
        id: "composer.closeComposer",
        label: "Close Chat",
        tooltip: "Close Chat",
        class: void 0,
        enabled: !0,
        run: () => {
          try {
            u.trackEvent("composer.close_chat_sidebar", {
              source: "sidebar_button"
            });
          } catch {}
          const h = this.viewContainersRegistry.get(this.compositeBarActionItem.id),
            p = this.instantiationService.invokeFunction(f => f.get(Qs)),
            g = h ? p.getComposerIdFromViewContainer(h) : void 0;
          return this.commandService.executeCommand(vWt, g);
        }
      }, {
        id: "composer.closeOtherComposers",
        label: "Close Other Chats",
        tooltip: "Close Other Chats",
        class: void 0,
        enabled: !0,
        run: () => {
          const h = this.viewContainersRegistry.get(this.compositeBarActionItem.id),
            p = this.instantiationService.invokeFunction(f => f.get(Qs)),
            g = h ? p.getComposerIdFromViewContainer(h) : void 0;
          return this.commandService.executeCommand(uLn, g);
        }
      }, new Jc());
    }
    this.compositeBarActionItem.keybindingId && t.push(ehs(this.commandService, this.keybindingService, this.compositeBarActionItem.keybindingId)), t.push(this.toggleCompositePinnedAction, this.toggleCompositeBadgeAction);
    const i = this.compositeContextMenuActionsProvider(this.compositeBarActionItem.id);
    i.length && t.push(...i), this.compositeBar.isPinned(this.compositeBarActionItem.id) ? (this.toggleCompositePinnedAction.label = k(3275, null, this.compositeBarActionItem.name), this.toggleCompositePinnedAction.checked = !1, this.toggleCompositePinnedAction.enabled = this.compositeBar.getPinnedCompositeIds().length > 1) : (this.toggleCompositePinnedAction.label = k(3276, null, this.compositeBarActionItem.name), this.toggleCompositePinnedAction.enabled = !0), this.compositeBar.areBadgesEnabled(this.compositeBarActionItem.id) ? this.toggleCompositeBadgeAction.label = k(3277, null) : this.toggleCompositeBadgeAction.label = k(3278, null);
    const a = this.contextMenuActionsProvider().filter(u => !u.id.startsWith("workbench.panel.aichat."));
    a.length && a[0].id === "vs.actions.separator" && a.shift(), a.length && (t.push(new Jc()), t.push(...a));
    const c = Nk(e),
      l = {
        x: Math.floor(c.left + c.width / 2),
        y: c.top + c.height
      };
    this.contextMenuService.showContextMenu({
      getAnchor: () => l,
      getActions: () => t,
      getActionsContext: () => this.compositeBarActionItem.id
    });
  }
  updateChecked() {
    this.action.checked ? (this.container.classList.add("checked"), this.container.setAttribute("aria-label", this.getTooltip() ?? this.container.title), this.container.setAttribute("aria-expanded", "true"), this.container.setAttribute("aria-selected", "true")) : (this.container.classList.remove("checked"), this.container.setAttribute("aria-label", this.getTooltip() ?? this.container.title), this.container.setAttribute("aria-expanded", "false"), this.container.setAttribute("aria-selected", "false")), this.updateStyles();
  }
  updateEnabled() {
    this.element && (this.action.enabled ? this.element.classList.remove("disabled") : this.element.classList.add("disabled"));
  }
  dispose() {
    super.dispose(), this.label.remove();
  }
  async performRename(e) {
    if (this.compositeBarActionItem.id.startsWith(cue)) try {
      const t = this.instantiationService.invokeFunction(s => s.get(Qs)),
        n = this.viewContainersRegistry.get(this.compositeBarActionItem.id);
      if (!n) {
        console.error("[composer] No view container found for ID:", this.compositeBarActionItem.id);
        return;
      }
      const i = t.getComposerIdFromViewContainer(n);
      if (!i) {
        console.error("[composer] No composer ID found for view container:", n.id);
        return;
      }
      const r = await t.getComposerHandleById(i);
      if (r) {
        t.updateComposerDataSetStore(r, a => a("name", e));
        const s = t.getComposerData(r),
          o = Array.isArray(s?.subComposerIds) ? s.subComposerIds : [];
        for (const a of o) t.getComposerDataIfLoaded(a)?.isBestOfNSubcomposer === !0 && (await t.updateComposerDataAsync(a, l => l("name", e)));
      } else console.error("[composer] No composer data handle found for rename operation");
    } catch (t) {
      throw console.error("[composer] Error during rename operation:", t), t;
    }
  }
};
Rpa = re([C(8, Jo), C(9, Yr), C(10, wt), C(11, Gr), C(12, _a), C(13, qt), C(14, Wn)], Rpa);
var efm = class extends dr {
    constructor(e, t) {
      super("show.toggleCompositePinned", e ? e.name : k(3279, null)), this.activity = e, this.compositeBar = t, this.checked = !!this.activity && this.compositeBar.isPinned(this.activity.id);
    }
    async run(e) {
      const t = this.activity ? this.activity.id : e;
      this.compositeBar.isPinned(t) ? this.compositeBar.unpin(t) : this.compositeBar.pin(t);
    }
  },
  tfm = class extends dr {
    constructor(e, t) {
      super("show.toggleCompositeBadge", e ? e.name : k(3280, null)), this.compositeBarActionItem = e, this.compositeBar = t, this.checked = !1;
    }
    async run(e) {
      const t = this.compositeBarActionItem ? this.compositeBarActionItem.id : e;
      this.compositeBar.toggleBadgeEnablement(t);
    }
  };
Jt(), ow(), ka(), QO(), Ir(), Ct(), bd(), xI(), xo(), pN(), Ty(), kx(), A5(), we(), I();