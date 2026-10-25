var qRb = class extends mjn {
    constructor(t, e) {
      super({
        id: "additionalComposites.action",
        name: e ? "More Chats" : D(3273, null),
        classNames: e ? ni.asClassNameArray(yt.chevronDown) : ni.asClassNameArray(yt.more)
      }), this.showMenu = t;
    }
    async run() {
      this.showMenu();
    }
  },
  iqc = class extends yKi {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
      super(t, {
        icon: !0,
        colors: s,
        hasPopup: !0,
        hoverOptions: o
      }, () => !0, l, c, u, d, h), this.getOverflowingComposites = e, this.getActiveCompositeId = n, this.getBadge = i, this.getCompositeOpenAction = r, this.contextMenuService = a;
    }
    showMenu() {
      this.contextMenuService.showContextMenu({
        getAnchor: () => this.container,
        getActions: () => this.getActions(),
        getCheckedActionsRepresentation: () => "radio"
      });
    }
    getActions() {
      return this.getOverflowingComposites().map(t => {
        const e = this.getCompositeOpenAction(t.id);
        e.checked = this.getActiveCompositeId() === e.id;
        const n = this.getBadge(t.id);
        let i;
        return n instanceof g8e && (i = n.number), i ? e.label = D(3274, null, t.name, i) : e.label = t.name || "", e;
      });
    }
  };
iqc = Ae([F(7, Og), F(8, Ul), F(9, iv), F(10, fi), F(11, Nl), F(12, sr)], iqc);
var rqc = class extends yKi {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f) {
    super(e, t, a.areBadgesEnabled.bind(a), d, h, p, c, f), this.toggleCompositePinnedAction = n, this.toggleCompositeBadgeAction = i, this.compositeContextMenuActionsProvider = r, this.contextMenuActionsProvider = s, this.dndHandler = o, this.compositeBar = a, this.contextMenuService = l, this.instantiationService = u, this._compositeRenderListeners = this._register(new Pt());
  }
  render(t) {
    super.render(t), this.updateChecked(), this.updateEnabled(), this._compositeRenderListeners.clear(), this._compositeRenderListeners.add(si(this.container, Mr.CONTEXT_MENU, s => {
      Md.stop(s, !0), this.showContextMenu(t);
    }));
    let e;
    this.compositeBarActionItem.id !== "workbench.view.extension.backgroundAgent" && this._register(EVe.INSTANCE.registerDraggable(this.container, () => ({
      type: "composite",
      id: this.compositeBarActionItem.id
    }), {
      onDragOver: s => {
        const o = s.dragAndDropData.getData().id !== this.compositeBarActionItem.id && this.dndHandler.onDragOver(s.dragAndDropData, this.compositeBarActionItem.id, s.eventData);
        bXt(s.eventData.dataTransfer, "move", o), e = this.updateFromDragging(t, o, s.eventData);
      },
      onDragLeave: s => {
        e = this.updateFromDragging(t, !1, s.eventData);
      },
      onDragEnd: s => {
        e = this.updateFromDragging(t, !1, s.eventData);
      },
      onDrop: s => {
        Md.stop(s.eventData, !0), this.dndHandler.drop(s.dragAndDropData, this.compositeBarActionItem.id, s.eventData, e), e = this.updateFromDragging(t, !1, s.eventData);
      },
      onDragStart: s => {
        s.dragAndDropData.getData().id === this.compositeBarActionItem.id && (s.eventData.dataTransfer && (s.eventData.dataTransfer.effectAllowed = "move"), this.blur());
      }
    })), [this.badge, this.label].forEach(s => this._register(new Gah(s, () => {
      this.action.checked || this.action.run();
    }))), this.updateStyles();
    const n = this.container.querySelector(".codicon.codicon-terminal");
    if (n) {
      if (!this.compositeBarActionItem.id.startsWith(Uke)) {
        n.style.display = "none";
        return;
      }
      const s = this.viewContainersRegistry.get(this.compositeBarActionItem.id),
        o = this.instantiationService.invokeFunction(h => h.get(no));
      let a = s ? o.getComposerIdFromViewContainer(s) : void 0;
      if (!a) {
        const h = this.compositeBarActionItem.id,
          p = h.lastIndexOf(".");
        a = p >= 0 ? h.slice(p + 1) : void 0;
      }
      const l = this.instantiationService.invokeFunction(h => h.get(TX)),
        c = this.instantiationService.invokeFunction(h => h.get(ia));
      (() => {
        if (!a) {
          n.style.display = "none";
          return;
        }
        const h = o.getHandleIfLoaded(a);
        if (!h) {
          n.style.display = "none";
          return;
        }
        const p = l.isToolformerCurrentlyWaitingForTerminalReview(h),
          g = o.allComposersData.allComposers.find(_ => _.composerId === a)?.hasBlockingPendingActions === !0;
        n.style.display = p || g ? "" : "none";
      })();
      const d = c.onChangeEffectManuallyDisposed({
        deps: [() => {
          if (!a) return !1;
          const h = o.getHandleIfLoaded(a);
          return h ? l.isToolformerCurrentlyWaitingForTerminalReview(h) : !1;
        }, () => a ? o.allComposersData.allComposers.find(h => h.composerId === a)?.hasBlockingPendingActions === !0 : !1],
        onChange: ({
          deps: h
        }) => {
          const p = h?.[0] ?? !1,
            f = h?.[1] ?? !1;
          n.style.display = p || f ? "" : "none";
        }
      });
      this._register(d);
    }
    const i = this.container.querySelector(".worktree-indicator"),
      r = this.container.querySelector(".cloud-indicator");
    if (i && r) {
      if (!this.compositeBarActionItem.id.startsWith(Uke)) {
        i.style.display = "none", r.style.display = "none", this.worktreeEffectDisposable.value = void 0, this.currentWorktreeComposerId = void 0, this.worktreeIcon = void 0, this.refreshWorktreeIcon = void 0;
        return;
      }
      const s = this.instantiationService.invokeFunction(g => g.get(no)),
        o = this.instantiationService.invokeFunction(g => g.get(ia)),
        a = () => {
          const g = this.viewContainersRegistry.get(this.compositeBarActionItem.id);
          let _ = g ? s.getComposerIdFromViewContainer(g) : void 0;
          if (!_) {
            const b = this.compositeBarActionItem.id,
              y = b.lastIndexOf(".");
            _ = y >= 0 ? b.slice(y + 1) : void 0;
          }
          return _;
        },
        l = g => s.allComposersData.allComposers.find(_ => _.composerId === g),
        c = g => !!s.getComposerDataIfLoaded(g)?.createdFromBackgroundAgent?.bcId,
        u = g => !!l(g)?.createdFromBackgroundAgent?.bcId,
        d = g => {
          const _ = s.getComposerDataIfLoaded(g);
          return !!(_?.gitWorktree || _?.worktreeStartedReadOnly);
        },
        h = g => l(g)?.isWorktree === !0,
        p = ({
          isCloudComposer: g,
          hasWorktree: _
        }) => {
          r.style.display = g ? "" : "none", i.style.display = !g && _ ? "" : "none";
        },
        f = () => {
          const g = a();
          if (!g) {
            this.currentWorktreeComposerId = void 0, this.worktreeEffectDisposable.value = void 0, p({
              isCloudComposer: !1,
              hasWorktree: !1
            });
            return;
          }
          const _ = () => {
            const b = c(g) || u(g),
              y = d(g) || h(g);
            p({
              isCloudComposer: b,
              hasWorktree: y
            });
          };
          g !== this.currentWorktreeComposerId ? (this.currentWorktreeComposerId = g, this.worktreeEffectDisposable.value = void 0, _(), this.worktreeEffectDisposable.value = o.onChangeEffectManuallyDisposed({
            deps: [() => c(g), () => u(g), () => d(g), () => h(g)],
            onChange: ({
              deps: b
            }) => {
              const y = !!(b?.[0] || b?.[1]),
                S = !!(b?.[2] || b?.[3]);
              p({
                isCloudComposer: y,
                hasWorktree: S
              });
            }
          })) : _();
        };
      this.worktreeIcon = i, this.refreshWorktreeIcon = f, f();
    } else i && (i.style.display = "none"), r && (r.style.display = "none"), this.worktreeEffectDisposable.value = void 0, this.currentWorktreeComposerId = void 0, this.worktreeIcon = void 0, this.refreshWorktreeIcon = void 0;
  }
  updateFromDragging(t, e, n) {
    const i = t.getBoundingClientRect(),
      r = n.clientX,
      s = n.clientY,
      o = i.bottom - i.top,
      a = i.right - i.left,
      l = s <= i.top + o * .4,
      c = s > i.bottom - o * .4,
      u = s <= i.top + o * .5,
      d = r <= i.left + a * .4,
      h = r > i.right - a * .4,
      p = r <= i.left + a * .5,
      f = t.classList,
      g = {
        vertical: f.contains("top") ? "top" : f.contains("bottom") ? "bottom" : void 0,
        horizontal: f.contains("left") ? "left" : f.contains("right") ? "right" : void 0
      },
      _ = l || u && !g.vertical || !c && g.vertical === "top",
      b = c || !u && !g.vertical || !l && g.vertical === "bottom",
      y = d || p && !g.horizontal || !h && g.horizontal === "left",
      S = h || !p && !g.horizontal || !d && g.horizontal === "right";
    if (t.classList.toggle("top", e && _), t.classList.toggle("bottom", e && b), t.classList.toggle("left", e && y), t.classList.toggle("right", e && S), !!e) return {
      verticallyBefore: _,
      horizontallyBefore: y
    };
  }
  showContextMenu(t) {
    const e = [];
    if (this.compositeBarActionItem.id.startsWith(Uke)) {
      const u = this.instantiationService.invokeFunction(d => d.get(Zr));
      e.push({
        id: "composer.renameComposer",
        label: "Rename Chat",
        tooltip: "Rename Chat",
        class: void 0,
        enabled: !0,
        run: () => this.startInlineRename()
      }, {
        id: EGc.ID,
        label: "Open as Editor",
        tooltip: "Open as Editor",
        class: void 0,
        enabled: !0,
        run: () => this.commandService.executeCommand(EGc.ID)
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
          const d = this.viewContainersRegistry.get(this.compositeBarActionItem.id),
            h = this.instantiationService.invokeFunction(f => f.get(no)),
            p = d ? h.getComposerIdFromViewContainer(d) : void 0;
          return this.commandService.executeCommand(cEn, p);
        }
      }, {
        id: "composer.closeOtherComposers",
        label: "Close Other Chats",
        tooltip: "Close Other Chats",
        class: void 0,
        enabled: !0,
        run: () => {
          const d = this.viewContainersRegistry.get(this.compositeBarActionItem.id),
            h = this.instantiationService.invokeFunction(f => f.get(no)),
            p = d ? h.getComposerIdFromViewContainer(d) : void 0;
          return this.commandService.executeCommand(Kki, p);
        }
      }, new Qh());
    }
    this.compositeBarActionItem.keybindingId && e.push(Tea(this.commandService, this.keybindingService, this.compositeBarActionItem.keybindingId)), e.push(this.toggleCompositePinnedAction, this.toggleCompositeBadgeAction);
    const i = this.compositeContextMenuActionsProvider(this.compositeBarActionItem.id);
    i.length && e.push(...i), this.compositeBar.isPinned(this.compositeBarActionItem.id) ? (this.toggleCompositePinnedAction.label = D(3275, null, this.compositeBarActionItem.name), this.toggleCompositePinnedAction.checked = !1, this.toggleCompositePinnedAction.enabled = this.compositeBar.getPinnedCompositeIds().length > 1) : (this.toggleCompositePinnedAction.label = D(3276, null, this.compositeBarActionItem.name), this.toggleCompositePinnedAction.enabled = !0), this.compositeBar.areBadgesEnabled(this.compositeBarActionItem.id) ? this.toggleCompositeBadgeAction.label = D(3277, null) : this.toggleCompositeBadgeAction.label = D(3278, null);
    const a = this.contextMenuActionsProvider().filter(u => !u.id.startsWith("workbench.panel.aichat."));
    a.length && a[0].id === "vs.actions.separator" && a.shift(), a.length && (e.push(new Qh()), e.push(...a));
    const l = Ox(t),
      c = {
        x: Math.floor(l.left + l.width / 2),
        y: l.top + l.height
      };
    this.contextMenuService.showContextMenu({
      getAnchor: () => c,
      getActions: () => e,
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
  async performRename(t) {
    if (this.compositeBarActionItem.id.startsWith(Uke)) try {
      const e = this.instantiationService.invokeFunction(s => s.get(no)),
        n = this.viewContainersRegistry.get(this.compositeBarActionItem.id);
      if (!n) {
        console.error("[composer] No view container found for ID:", this.compositeBarActionItem.id);
        return;
      }
      const i = e.getComposerIdFromViewContainer(n);
      if (!i) {
        console.error("[composer] No composer ID found for view container:", n.id);
        return;
      }
      const r = await e.getComposerHandleById(i);
      if (r) {
        e.updateComposerDataSetStore(r, a => a("name", t));
        const s = e.getComposerData(r),
          o = Array.isArray(s?.subComposerIds) ? s.subComposerIds : [];
        for (const a of o) e.getComposerDataIfLoaded(a)?.isBestOfNSubcomposer === !0 && (await e.updateComposerDataAsync(a, c => c("name", t)));
      } else console.error("[composer] No composer data handle found for rename operation");
    } catch (e) {
      throw console.error("[composer] Error during rename operation:", e), e;
    }
  }
};
rqc = Ae([F(8, Og), F(9, Nl), F(10, _n), F(11, Ul), F(12, iv), F(13, fi), F(14, sr)], rqc);
var zRb = class extends rl {
    constructor(t, e) {
      super("show.toggleCompositePinned", t ? t.name : D(3279, null)), this.activity = t, this.compositeBar = e, this.checked = !!this.activity && this.compositeBar.isPinned(this.activity.id);
    }
    async run(t) {
      const e = this.activity ? this.activity.id : t;
      this.compositeBar.isPinned(e) ? this.compositeBar.unpin(e) : this.compositeBar.pin(e);
    }
  },
  VRb = class extends rl {
    constructor(t, e) {
      super("show.toggleCompositeBadge", t ? t.name : D(3280, null)), this.compositeBarActionItem = t, this.compositeBar = e, this.checked = !1;
    }
    async run(t) {
      const e = this.compositeBarActionItem ? this.compositeBarActionItem.id : t;
      this.compositeBar.toggleBadgeEnablement(e);
    }
  };
qn(), l2(), wg(), MY(), Eo(), qt(), dk(), PTe(), lO(), ba(), dO(), g1(), aB(), Xte(), Ve(), E();
var qoI = class {
    constructor(t) {
      this.sizes = t, this.invalidated = !0;
    }
    invalidate() {
      this.invalidated = !0;
    }
    getItemsToMeasure(t) {
      return this.invalidated ? [...t] : t.filter(e => !this.sizes.has(e.id));
    }
    reconcile(t) {
      this.invalidated = !this.hasAll(t);
    }
    hasAll(t) {
      return t.every(e => this.sizes.has(e.id));
    }
  },
  zoI = "inlineAgentTabsHostChanged",
  VoI = class {
    constructor(t, e, n, i, r, s) {
      this.viewDescriptorService = t, this.targetContainerLocation = e, this.orientation = n, this.openComposite = i, this.moveComposite = r, this.getItems = s;
    }
    drop(t, e, n, i) {
      const r = t.getData();
      if (r.type === "composite") {
        const s = this.viewDescriptorService.getViewContainerById(r.id),
          o = this.viewDescriptorService.getViewContainerLocation(s);
        let a = !1;
        o === this.targetContainerLocation ? e && (this.moveComposite(r.id, e, i), a = !0) : (this.viewDescriptorService.moveViewContainerToLocation(s, this.targetContainerLocation, this.getTargetIndex(e, i), "dnd"), a = !0), a && this.openComposite(s.id, !0);
      }
      if (r.type === "view") {
        const s = this.viewDescriptorService.getViewDescriptorById(r.id);
        if (s && s.canMoveView) {
          this.viewDescriptorService.moveViewToLocation(s, this.targetContainerLocation, "dnd");
          const o = this.viewDescriptorService.getViewContainerByViewId(s.id);
          e && this.moveComposite(o.id, e, i), this.openComposite(o.id, !0).then(a => {
            a?.openView(s.id, !0);
          });
        }
      }
    }
    onDragEnter(t, e, n) {
      return this.canDrop(t, e);
    }
    onDragOver(t, e, n) {
      return this.canDrop(t, e);
    }
    getTargetIndex(t, e) {
      if (!t) return;
      const n = this.getItems(),
        i = this.orientation === hM.HORIZONTAL ? e?.horizontallyBefore : e?.verticallyBefore;
      return n.filter(r => r.visible).findIndex(r => r.id === t) + (i ? 0 : 1);
    }
    canDrop(t, e) {
      const n = t.getData();
      if (n.type === "composite") {
        const i = this.viewDescriptorService.getViewContainerById(n.id);
        return this.viewDescriptorService.getViewContainerLocation(i) === this.targetContainerLocation ? n.id !== e : !0;
      } else {
        const i = this.viewDescriptorService.getViewDescriptorById(n.id);
        return !(!i || !i.canMoveView);
      }
    }
  },
  KoI = class {
    constructor(t, e, n, i, r) {
      this.compositeBarContainer = t, this.actionBarContainer = e, this.compositeBarModel = n, this.dndHandler = i, this.orientation = r, this.insertDropBefore = void 0;
    }
    onDragOver(t) {
      const e = this.compositeBarModel.visibleItems;
      if (!e.length || t.eventData.target && iI(t.eventData.target, this.actionBarContainer)) {
        this.insertDropBefore = this.updateFromDragging(this.compositeBarContainer, !1, !1, !0);
        return;
      }
      const n = this.insertAtFront(this.actionBarContainer, t.eventData),
        i = n ? e[0] : e[e.length - 1],
        r = this.dndHandler.onDragOver(t.dragAndDropData, i.id, t.eventData);
      bXt(t.eventData.dataTransfer, "move", r), this.insertDropBefore = this.updateFromDragging(this.compositeBarContainer, r, n, !0);
    }
    onDragLeave(t) {
      this.insertDropBefore = this.updateFromDragging(this.compositeBarContainer, !1, !1, !1);
    }
    onDragEnd(t) {
      this.insertDropBefore = this.updateFromDragging(this.compositeBarContainer, !1, !1, !1);
    }
    onDrop(t) {
      const e = this.compositeBarModel.visibleItems;
      let n;
      e.length && (n = this.insertAtFront(this.actionBarContainer, t.eventData) ? e[0].id : e[e.length - 1].id), this.dndHandler.drop(t.dragAndDropData, n, t.eventData, this.insertDropBefore), this.insertDropBefore = this.updateFromDragging(this.compositeBarContainer, !1, !1, !1);
    }
    insertAtFront(t, e) {
      const n = t.getBoundingClientRect(),
        i = e.clientX,
        r = e.clientY;
      switch (this.orientation) {
        case hM.HORIZONTAL:
          return i < n.left;
        case hM.VERTICAL:
          return r < n.top;
      }
    }
    updateFromDragging(t, e, n, i) {
      if (t.classList.toggle("dragged-over", i), t.classList.toggle("dragged-over-head", e && n), t.classList.toggle("dragged-over-tail", e && !n), !!e) return {
        verticallyBefore: n,
        horizontallyBefore: n
      };
    }
  },
  sqc = class extends S4 {
    constructor(t, e, n, i, r, s) {
      super(), this.options = e, this.instantiationService = n, this.contextMenuService = i, this.viewDescriptorService = r, this.composerService = s, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this.compositeOverflowStore = this._register(new Pt()), this._scrollUpdateScheduled = !1, this.model = new YoI(t, e), this.visibleComposites = [], this.compositeSizeInBar = new Map(), this.compositeSizeCache = new qoI(this.compositeSizeInBar), this.computeSizes(this.model.visibleItems), this.compositeSizeCache.reconcile(this.model.visibleItems);
    }
    getCompositeBarItems() {
      return [...this.model.items];
    }
    setCompositeBarItems(t) {
      this.model.setItems(t), this.compositeSizeCache.invalidate(), this.ensureCompositeSizes(this.model.visibleItems), this.updateCompositeSwitcher(!0);
    }
    getPinnedComposites() {
      return this.model.pinnedItems;
    }
    getPinnedCompositeIds() {
      return this.getPinnedComposites().map(t => t.id);
    }
    getVisibleComposites() {
      return this.model.visibleItems;
    }
    create(t) {
      const e = wi(".composite-bar");
      if (this.options.scrollable) {
        const s = {
          horizontal: oO.Auto,
          vertical: oO.Hidden,
          className: "composite-bar-scrollable",
          consumeMouseWheelIfScrollbarIsNeeded: !1,
          horizontalScrollbarSize: 3,
          verticalScrollbarSize: 0,
          verticalSliderSize: 0,
          useShadows: !1
        };
        this.options.orientation === hM.HORIZONTAL && (s.scrollPredominantAxis = !1, s.scrollYToX = !0);
        const o = new f0e(e, s);
        this.scrollableElement = this._register(o), t.appendChild(o.getDomNode());
      } else t.appendChild(e);
      const n = e;
      this.compositeSwitcherBar = this._register(new cR(n, {
        actionViewItemProvider: (s, o) => {
          if (s instanceof qRb) return this.compositeOverflowActionViewItem;
          const a = this.model.findItem(s.id);
          return a && this.instantiationService.createInstance(rqc, {
            ...o,
            draggable: !0,
            colors: this.options.colors,
            icon: this.options.icon,
            hoverOptions: this.options.activityHoverOptions,
            compact: this.options.compact
          }, s, a.pinnedAction, a.toggleBadgeAction, l => this.options.getContextMenuActionsForComposite(l), () => this.getContextMenuActions(), this.options.dndHandler, this);
        },
        orientation: this.options.orientation,
        ariaLabel: D(3271, null),
        ariaRole: "tablist",
        preventLoopNavigation: this.options.preventLoopNavigation,
        triggerKeys: {
          keyDown: !0
        }
      })), this._register(si(e, zoI, () => {
        this.options.location === 2 && this.options.scrollable && (this.updateScrollDimensions(), this.options.orientation === hM.HORIZONTAL && this.autoScrollActiveItemIntoView());
      })), this._register(si(t, Mr.CONTEXT_MENU, s => this.showContextMenu(Qr(t), s))), this._register(dM.addTarget(t)), this._register(si(t, m1.Contextmenu, s => this.showContextMenu(Qr(t), s)));
      const i = new KoI(t, n, this.model, this.options.dndHandler, this.options.orientation);
      this._register(EVe.INSTANCE.registerTarget(t, i));
      const r = TD.getInstance();
      return this._register(new loe(t, {
        onDragEnter: s => {
          r.hasData(TR.prototype) && (t.classList.add("dragged-over"), bXt(s.dataTransfer, "move", !0));
        },
        onDragOver: s => {
          r.hasData(TR.prototype) && bXt(s.dataTransfer, "move", !0);
        },
        onDragLeave: s => {
          t.classList.remove("dragged-over");
        },
        onDragEnd: s => {
          t.classList.remove("dragged-over");
        },
        onDrop: s => {
          if (t.classList.remove("dragged-over"), r.hasData(TR.prototype)) {
            const o = r.getData(TR.prototype);
            if (Array.isArray(o) && o.length > 0) {
              const a = o[0].identifier.editor;
              if (a.typeId === "workbench.editor.composer.input") {
                const l = a.composerId;
                this.composerService.handleOpenComposerPane(l);
              }
            }
            r.clearData(TR.prototype);
          }
          Md.stop(s, !0);
        }
      })), n;
    }
    focus(t) {
      this.compositeSwitcherBar?.focus(t);
    }
    recomputeSizes() {
      this.compositeSizeCache.invalidate(), this.ensureCompositeSizes(this.model.visibleItems), this.updateCompositeSwitcher();
    }
    layout(t) {
      const e = this.dimension;
      this.dimension = t, !(t.height === 0 || t.width === 0) && (e && (e.width !== t.width || e.height !== t.height) && this.compositeSizeCache.invalidate(), this.ensureCompositeSizes(this.model.visibleItems), this.updateCompositeSwitcher());
    }
    addComposite({
      id: t,
      name: e,
      order: n,
      requestedIndex: i
    }) {
      this.model.add(t, e, n, i) && (this.compositeSizeCache.invalidate(), this.ensureCompositeSizes(this.model.visibleItems), this.updateCompositeSwitcher());
    }
    removeComposite(t) {
      this.isPinned(t) && this.unpin(t), this.model.remove(t) && this.updateCompositeSwitcher();
    }
    hideComposite(t) {
      this.model.hide(t) && (this.resetActiveComposite(t), this.updateCompositeSwitcher());
    }
    activateComposite(t) {
      const e = this.model.activeItem;
      this.model.activate(t) && ((this.visibleComposites.indexOf(t) === -1 || this.model.activeItem && !this.model.activeItem.pinned || e && !e.pinned) && this.updateCompositeSwitcher(), this.options.scrollable && this.options.orientation === hM.HORIZONTAL && this.options.location === 2 && al().requestAnimationFrame(() => this.autoScrollActiveItemIntoView()));
    }
    deactivateComposite(t) {
      const e = this.model.activeItem;
      this.model.deactivate() && e && !e.pinned && this.updateCompositeSwitcher();
    }
    async pin(t, e) {
      this.model.setPinned(t, !0) && (this.updateCompositeSwitcher(), e && (await this.options.openComposite(t), this.activateComposite(t)));
    }
    unpin(t) {
      this.model.setPinned(t, !1) && (this.updateCompositeSwitcher(), this.resetActiveComposite(t));
    }
    areBadgesEnabled(t) {
      return this.viewDescriptorService.getViewContainerBadgeEnablementState(t);
    }
    toggleBadgeEnablement(t) {
      this.viewDescriptorService.setViewContainerBadgeEnablementState(t, !this.areBadgesEnabled(t)), this.updateCompositeSwitcher();
      const e = this.model.findItem(t);
      e && (e.activityAction.activities = e.activityAction.activities);
    }
    resetActiveComposite(t) {
      const e = this.options.getDefaultCompositeId();
      if (!(!this.model.activeItem || this.model.activeItem.id !== t)) if (this.deactivateComposite(t), e && e !== t && this.isPinned(e)) this.options.openComposite(e, !0);else {
        const n = this.visibleComposites.find(i => i !== t);
        n && this.options.openComposite(n);
      }
    }
    isPinned(t) {
      return this.model.findItem(t)?.pinned;
    }
    move(t, e, n) {
      if (n !== void 0) {
        const i = this.model.items.findIndex(s => s.id === t);
        let r = this.model.items.findIndex(s => s.id === e);
        i >= 0 && r >= 0 && (!n && i > r && r++, n && i < r && r--, r < this.model.items.length && r >= 0 && r !== i && this.model.move(this.model.items[i].id, this.model.items[r].id) && setTimeout(() => this.updateCompositeSwitcher(), 0));
      } else this.model.move(t, e) && setTimeout(() => this.updateCompositeSwitcher(), 0);
    }
    getAction(t) {
      return this.model.findItem(t)?.activityAction;
    }
    computeSizes(t) {
      const e = this.options.compositeSize;
      if (e) t.forEach(n => this.compositeSizeInBar.set(n.id, e));else {
        const n = this.compositeSwitcherBar;
        if (n && this.dimension && this.dimension.height !== 0 && this.dimension.width !== 0) {
          const i = n.viewItems.length;
          n.push(t.map(r => r.activityAction)), t.map((r, s) => this.compositeSizeInBar.set(r.id, this.options.orientation === hM.VERTICAL ? n.getHeight(i + s) : n.getWidth(i + s))), t.forEach(() => n.pull(n.viewItems.length - 1));
        }
      }
    }
    ensureCompositeSizes(t) {
      const e = this.compositeSizeCache.getItemsToMeasure(t);
      e.length && (e.forEach(n => this.compositeSizeInBar.delete(n.id)), this.computeSizes(e)), this.compositeSizeCache.reconcile(t);
    }
    updateCompositeSwitcher(t) {
      const e = this.compositeSwitcherBar;
      if (!e || !this.dimension) return;
      let n = this.model.visibleItems.filter(c => c.pinned || this.model.activeItem && this.model.activeItem.id === c.id).map(c => c.id),
        i = n.length;
      const r = n.length;
      let s = 0;
      const o = this.options.scrollable ? Number.POSITIVE_INFINITY : this.options.orientation === hM.VERTICAL ? this.dimension.height : this.dimension.width;
      for (let c = 0; c < n.length; c++) {
        const u = this.compositeSizeInBar.get(n[c]);
        if (s + u > o) {
          i = c;
          break;
        }
        s += u;
      }
      for (r > i && (n = n.slice(0, i)), this.model.activeItem && n.every(c => !!this.model.activeItem && c !== this.model.activeItem.id) && (s += this.compositeSizeInBar.get(this.model.activeItem.id), n.push(this.model.activeItem.id)); s > o && n.length;) {
        const c = n.length > 1 ? n.splice(n.length - 2, 1)[0] : n.pop();
        s -= this.compositeSizeInBar.get(c);
      }
      for (r > n.length && (s += this.options.overflowActionSize); s > o && n.length;) {
        const c = n.length > 1 && n[n.length - 1] === this.model.activeItem?.id ? n.splice(n.length - 2, 1)[0] : n.pop();
        s -= this.compositeSizeInBar.get(c);
      }
      r === n.length && this.compositeOverflowAction && (e.pull(e.length() - 1), this.compositeOverflowStore.clear(), this.compositeOverflowAction = void 0, this.compositeOverflowActionViewItem = void 0);
      const a = [];
      this.visibleComposites.forEach((c, u) => {
        n.includes(c) || a.push(u);
      }), a.reverse().forEach(c => {
        e.pull(c), this.visibleComposites.splice(c, 1);
      }), n.forEach((c, u) => {
        const d = this.visibleComposites.indexOf(c);
        u !== d && (d !== -1 && (e.pull(d), this.visibleComposites.splice(d, 1)), e.push(this.model.findItem(c).activityAction, {
          label: !0,
          icon: this.options.icon,
          index: u
        }), this.visibleComposites.splice(u, 0, c));
      });
      const l = this.options.location === 2;
      r > n.length && !this.compositeOverflowAction && (this.compositeOverflowAction = this.compositeOverflowStore.add(this.instantiationService.createInstance(qRb, () => {
        this.compositeOverflowActionViewItem?.showMenu();
      }, l)), this.compositeOverflowActionViewItem = this.compositeOverflowStore.add(this.instantiationService.createInstance(iqc, this.compositeOverflowAction, () => this.getOverflowingComposites(), () => this.model.activeItem ? this.model.activeItem.id : void 0, c => this.model.findItem(c)?.activity[0]?.badge, this.options.getOnCompositeClickAction, this.options.colors, this.options.activityHoverOptions)), e.push(this.compositeOverflowAction, {
        label: !1,
        icon: !0
      })), t || this._onDidChange.fire(), this.updateScrollDimensions();
    }
    updateScrollDimensions() {
      this.scrollableElement && (this._scrollUpdateScheduled || (this._scrollUpdateScheduled = !0, al().requestAnimationFrame(() => {
        this._scrollUpdateScheduled = !1, this.scrollableElement?.scanDomNode();
      })));
    }
    autoScrollActiveItemIntoView() {
      if (!this.options.scrollable || this.options.orientation !== hM.HORIZONTAL || this.options.location !== 2 || !this.scrollableElement) return;
      const t = this.model.activeItem;
      if (!t) return;
      const e = this.scrollableElement.getDomNode().querySelector(".composite-bar");
      if (!e) return;
      const n = this.visibleComposites.indexOf(t.id);
      let i = null;
      if (n >= 0) {
        const r = e.querySelectorAll(".action-item");
        n < r.length && (i = r[n]);
      }
      if (!i) {
        const r = e.querySelector('.action-item .action-label[aria-selected="true"]');
        i = r ? r.parentElement : null;
      }
      if (!i) {
        const r = e.querySelector(".action-item .action-label.checked");
        i = r ? r.parentElement : null;
      }
      i && al().requestAnimationFrame(() => {
        if (!this.scrollableElement) return;
        const r = this.scrollableElement.getDomNode();
        if (!r || !r.isConnected) return;
        const s = i.offsetLeft,
          o = s + i.offsetWidth,
          a = this.scrollableElement.getScrollPosition().scrollLeft,
          l = e.clientWidth;
        if (l < 150) return;
        const c = a,
          u = c + l;
        let d;
        s < c ? d = s : o > u && (d = o - l), d !== void 0 && d !== a && this.scrollableElement.setScrollPosition({
          scrollLeft: d
        });
      });
    }
    getOverflowingComposites() {
      let t = this.model.visibleItems.filter(e => e.pinned).map(e => e.id);
      return this.model.activeItem && !this.model.activeItem.pinned && t.push(this.model.activeItem.id), t = t.filter(e => !this.visibleComposites.includes(e)), this.model.visibleItems.filter(e => t.includes(e.id)).map(e => ({
        id: e.id,
        name: this.getAction(e.id)?.label || e.name
      }));
    }
    showContextMenu(t, e) {
      Md.stop(e, !0);
      const n = new rT(t, e);
      this.contextMenuService.showContextMenu({
        getAnchor: () => n,
        getActions: () => this.getContextMenuActions(e)
      });
    }
    getContextMenuActions(t) {
      const e = this.model.visibleItems.map(({
        id: n,
        name: i,
        activityAction: r
      }) => {
        const s = this.isPinned(n);
        return Cf({
          id: n,
          label: this.getAction(n).label || i || n,
          checked: s,
          enabled: r.enabled && (!s || this.getPinnedCompositeIds().length > 1),
          run: () => {
            this.isPinned(n) ? this.unpin(n) : this.pin(n, !0);
          }
        });
      });
      return this.options.fillExtraContextMenuActions(e, t), e;
    }
  };
sqc = Ae([F(2, _n), F(3, Og), F(4, KS), F(5, ep)], sqc);