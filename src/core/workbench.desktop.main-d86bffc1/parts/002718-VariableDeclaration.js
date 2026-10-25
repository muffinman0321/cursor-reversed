var b2S = class {
    constructor(e) {
      this.sizes = e, this.invalidated = !0;
    }
    invalidate() {
      this.invalidated = !0;
    }
    getItemsToMeasure(e) {
      return this.invalidated ? [...e] : e.filter(t => !this.sizes.has(t.id));
    }
    reconcile(e) {
      this.invalidated = !this.hasAll(e);
    }
    hasAll(e) {
      return e.every(t => this.sizes.has(t.id));
    }
  },
  y2S = "inlineAgentTabsHostChanged",
  S2S = class {
    constructor(e, t, n, i, r, s) {
      this.viewDescriptorService = e, this.targetContainerLocation = t, this.orientation = n, this.openComposite = i, this.moveComposite = r, this.getItems = s;
    }
    drop(e, t, n, i) {
      const r = e.getData();
      if (r.type === "composite") {
        const s = this.viewDescriptorService.getViewContainerById(r.id),
          o = this.viewDescriptorService.getViewContainerLocation(s);
        let a = !1;
        o === this.targetContainerLocation ? t && (this.moveComposite(r.id, t, i), a = !0) : (this.viewDescriptorService.moveViewContainerToLocation(s, this.targetContainerLocation, this.getTargetIndex(t, i), "dnd"), a = !0), a && this.openComposite(s.id, !0);
      }
      if (r.type === "view") {
        const s = this.viewDescriptorService.getViewDescriptorById(r.id);
        if (s && s.canMoveView) {
          this.viewDescriptorService.moveViewToLocation(s, this.targetContainerLocation, "dnd");
          const o = this.viewDescriptorService.getViewContainerByViewId(s.id);
          t && this.moveComposite(o.id, t, i), this.openComposite(o.id, !0).then(a => {
            a?.openView(s.id, !0);
          });
        }
      }
    }
    onDragEnter(e, t, n) {
      return this.canDrop(e, t);
    }
    onDragOver(e, t, n) {
      return this.canDrop(e, t);
    }
    getTargetIndex(e, t) {
      if (!e) return;
      const n = this.getItems(),
        i = this.orientation === p1.HORIZONTAL ? t?.horizontallyBefore : t?.verticallyBefore;
      return n.filter(r => r.visible).findIndex(r => r.id === e) + (i ? 0 : 1);
    }
    canDrop(e, t) {
      const n = e.getData();
      if (n.type === "composite") {
        const i = this.viewDescriptorService.getViewContainerById(n.id);
        return this.viewDescriptorService.getViewContainerLocation(i) === this.targetContainerLocation ? n.id !== t : !0;
      } else {
        const i = this.viewDescriptorService.getViewDescriptorById(n.id);
        return !(!i || !i.canMoveView);
      }
    }
  },
  k2S = class {
    constructor(e, t, n, i, r) {
      this.compositeBarContainer = e, this.actionBarContainer = t, this.compositeBarModel = n, this.dndHandler = i, this.orientation = r, this.insertDropBefore = void 0;
    }
    onDragOver(e) {
      const t = this.compositeBarModel.visibleItems;
      if (!t.length || e.eventData.target && lw(e.eventData.target, this.actionBarContainer)) {
        this.insertDropBefore = this.updateFromDragging(this.compositeBarContainer, !1, !1, !0);
        return;
      }
      const n = this.insertAtFront(this.actionBarContainer, e.eventData),
        i = n ? t[0] : t[t.length - 1],
        r = this.dndHandler.onDragOver(e.dragAndDropData, i.id, e.eventData);
      zIt(e.eventData.dataTransfer, "move", r), this.insertDropBefore = this.updateFromDragging(this.compositeBarContainer, r, n, !0);
    }
    onDragLeave(e) {
      this.insertDropBefore = this.updateFromDragging(this.compositeBarContainer, !1, !1, !1);
    }
    onDragEnd(e) {
      this.insertDropBefore = this.updateFromDragging(this.compositeBarContainer, !1, !1, !1);
    }
    onDrop(e) {
      const t = this.compositeBarModel.visibleItems;
      let n;
      t.length && (n = this.insertAtFront(this.actionBarContainer, e.eventData) ? t[0].id : t[t.length - 1].id), this.dndHandler.drop(e.dragAndDropData, n, e.eventData, this.insertDropBefore), this.insertDropBefore = this.updateFromDragging(this.compositeBarContainer, !1, !1, !1);
    }
    insertAtFront(e, t) {
      const n = e.getBoundingClientRect(),
        i = t.clientX,
        r = t.clientY;
      switch (this.orientation) {
        case p1.HORIZONTAL:
          return i < n.left;
        case p1.VERTICAL:
          return r < n.top;
      }
    }
    updateFromDragging(e, t, n, i) {
      if (e.classList.toggle("dragged-over", i), e.classList.toggle("dragged-over-head", t && n), e.classList.toggle("dragged-over-tail", t && !n), !!t) return {
        verticallyBefore: n,
        horizontallyBefore: n
      };
    }
  },
  Mpa = class extends mR {
    constructor(e, t, n, i, r, s) {
      super(), this.options = t, this.instantiationService = n, this.contextMenuService = i, this.viewDescriptorService = r, this.composerService = s, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this.compositeOverflowStore = this._register(new We()), this._scrollUpdateScheduled = !1, this.model = new w2S(e, t), this.visibleComposites = [], this.compositeSizeInBar = new Map(), this.compositeSizeCache = new b2S(this.compositeSizeInBar), this.computeSizes(this.model.visibleItems), this.compositeSizeCache.reconcile(this.model.visibleItems);
    }
    getCompositeBarItems() {
      return [...this.model.items];
    }
    setCompositeBarItems(e) {
      this.model.setItems(e), this.compositeSizeCache.invalidate(), this.ensureCompositeSizes(this.model.visibleItems), this.updateCompositeSwitcher(!0);
    }
    getPinnedComposites() {
      return this.model.pinnedItems;
    }
    getPinnedCompositeIds() {
      return this.getPinnedComposites().map(e => e.id);
    }
    getVisibleComposites() {
      return this.model.visibleItems;
    }
    create(e) {
      const t = ze(".composite-bar");
      if (this.options.scrollable) {
        const s = {
          horizontal: u1.Auto,
          vertical: u1.Hidden,
          className: "composite-bar-scrollable",
          consumeMouseWheelIfScrollbarIsNeeded: !1,
          horizontalScrollbarSize: 3,
          verticalScrollbarSize: 0,
          verticalSliderSize: 0,
          useShadows: !1
        };
        this.options.orientation === p1.HORIZONTAL && (s.scrollPredominantAxis = !1, s.scrollYToX = !0);
        const o = new JO(t, s);
        this.scrollableElement = this._register(o), e.appendChild(o.getDomNode());
      } else e.appendChild(t);
      const n = t;
      this.compositeSwitcherBar = this._register(new pm(n, {
        actionViewItemProvider: (s, o) => {
          if (s instanceof Jgm) return this.compositeOverflowActionViewItem;
          const a = this.model.findItem(s.id);
          return a && this.instantiationService.createInstance(Rpa, {
            ...o,
            draggable: !0,
            colors: this.options.colors,
            icon: this.options.icon,
            hoverOptions: this.options.activityHoverOptions,
            compact: this.options.compact
          }, s, a.pinnedAction, a.toggleBadgeAction, c => this.options.getContextMenuActionsForComposite(c), () => this.getContextMenuActions(), this.options.dndHandler, this);
        },
        orientation: this.options.orientation,
        ariaLabel: k(3271, null),
        ariaRole: "tablist",
        preventLoopNavigation: this.options.preventLoopNavigation,
        triggerKeys: {
          keyDown: !0
        }
      })), this._register(Yt(t, y2S, () => {
        this.options.location === 2 && this.options.scrollable && (this.updateScrollDimensions(), this.options.orientation === p1.HORIZONTAL && this.autoScrollActiveItemIntoView());
      })), this._register(Yt(e, On.CONTEXT_MENU, s => this.showContextMenu(Ii(e), s))), this._register(ZT.addTarget(e)), this._register(Yt(e, sv.Contextmenu, s => this.showContextMenu(Ii(e), s)));
      const i = new k2S(e, n, this.model, this.options.dndHandler, this.options.orientation);
      this._register(tWe.INSTANCE.registerTarget(e, i));
      const r = SA.getInstance();
      return this._register(new BW(e, {
        onDragEnter: s => {
          r.hasData(sI.prototype) && (e.classList.add("dragged-over"), zIt(s.dataTransfer, "move", !0));
        },
        onDragOver: s => {
          r.hasData(sI.prototype) && zIt(s.dataTransfer, "move", !0);
        },
        onDragLeave: s => {
          e.classList.remove("dragged-over");
        },
        onDragEnd: s => {
          e.classList.remove("dragged-over");
        },
        onDrop: s => {
          if (e.classList.remove("dragged-over"), r.hasData(sI.prototype)) {
            const o = r.getData(sI.prototype);
            if (Array.isArray(o) && o.length > 0) {
              const a = o[0].identifier.editor;
              if (a.typeId === "workbench.editor.composer.input") {
                const c = a.composerId;
                this.composerService.handleOpenComposerPane(c);
              }
            }
            r.clearData(sI.prototype);
          }
          Xc.stop(s, !0);
        }
      })), n;
    }
    focus(e) {
      this.compositeSwitcherBar?.focus(e);
    }
    recomputeSizes() {
      this.compositeSizeCache.invalidate(), this.ensureCompositeSizes(this.model.visibleItems), this.updateCompositeSwitcher();
    }
    layout(e) {
      const t = this.dimension;
      this.dimension = e, !(e.height === 0 || e.width === 0) && (t && (t.width !== e.width || t.height !== e.height) && this.compositeSizeCache.invalidate(), this.ensureCompositeSizes(this.model.visibleItems), this.updateCompositeSwitcher());
    }
    addComposite({
      id: e,
      name: t,
      order: n,
      requestedIndex: i
    }) {
      this.model.add(e, t, n, i) && (this.compositeSizeCache.invalidate(), this.ensureCompositeSizes(this.model.visibleItems), this.updateCompositeSwitcher());
    }
    removeComposite(e) {
      this.isPinned(e) && this.unpin(e), this.model.remove(e) && this.updateCompositeSwitcher();
    }
    hideComposite(e) {
      this.model.hide(e) && (this.resetActiveComposite(e), this.updateCompositeSwitcher());
    }
    activateComposite(e) {
      const t = this.model.activeItem;
      this.model.activate(e) && ((this.visibleComposites.indexOf(e) === -1 || this.model.activeItem && !this.model.activeItem.pinned || t && !t.pinned) && this.updateCompositeSwitcher(), this.options.scrollable && this.options.orientation === p1.HORIZONTAL && this.options.location === 2 && ua().requestAnimationFrame(() => this.autoScrollActiveItemIntoView()));
    }
    deactivateComposite(e) {
      const t = this.model.activeItem;
      this.model.deactivate() && t && !t.pinned && this.updateCompositeSwitcher();
    }
    async pin(e, t) {
      this.model.setPinned(e, !0) && (this.updateCompositeSwitcher(), t && (await this.options.openComposite(e), this.activateComposite(e)));
    }
    unpin(e) {
      this.model.setPinned(e, !1) && (this.updateCompositeSwitcher(), this.resetActiveComposite(e));
    }
    areBadgesEnabled(e) {
      return this.viewDescriptorService.getViewContainerBadgeEnablementState(e);
    }
    toggleBadgeEnablement(e) {
      this.viewDescriptorService.setViewContainerBadgeEnablementState(e, !this.areBadgesEnabled(e)), this.updateCompositeSwitcher();
      const t = this.model.findItem(e);
      t && (t.activityAction.activities = t.activityAction.activities);
    }
    resetActiveComposite(e) {
      const t = this.options.getDefaultCompositeId();
      if (!(!this.model.activeItem || this.model.activeItem.id !== e)) if (this.deactivateComposite(e), t && t !== e && this.isPinned(t)) this.options.openComposite(t, !0);else {
        const n = this.visibleComposites.find(i => i !== e);
        n && this.options.openComposite(n);
      }
    }
    isPinned(e) {
      return this.model.findItem(e)?.pinned;
    }
    move(e, t, n) {
      if (n !== void 0) {
        const i = this.model.items.findIndex(s => s.id === e);
        let r = this.model.items.findIndex(s => s.id === t);
        i >= 0 && r >= 0 && (!n && i > r && r++, n && i < r && r--, r < this.model.items.length && r >= 0 && r !== i && this.model.move(this.model.items[i].id, this.model.items[r].id) && setTimeout(() => this.updateCompositeSwitcher(), 0));
      } else this.model.move(e, t) && setTimeout(() => this.updateCompositeSwitcher(), 0);
    }
    getAction(e) {
      return this.model.findItem(e)?.activityAction;
    }
    computeSizes(e) {
      const t = this.options.compositeSize;
      if (t) e.forEach(n => this.compositeSizeInBar.set(n.id, t));else {
        const n = this.compositeSwitcherBar;
        if (n && this.dimension && this.dimension.height !== 0 && this.dimension.width !== 0) {
          const i = n.viewItems.length;
          n.push(e.map(r => r.activityAction)), e.map((r, s) => this.compositeSizeInBar.set(r.id, this.options.orientation === p1.VERTICAL ? n.getHeight(i + s) : n.getWidth(i + s))), e.forEach(() => n.pull(n.viewItems.length - 1));
        }
      }
    }
    ensureCompositeSizes(e) {
      const t = this.compositeSizeCache.getItemsToMeasure(e);
      t.length && (t.forEach(n => this.compositeSizeInBar.delete(n.id)), this.computeSizes(t)), this.compositeSizeCache.reconcile(e);
    }
    updateCompositeSwitcher(e) {
      const t = this.compositeSwitcherBar;
      if (!t || !this.dimension) return;
      let n = this.model.visibleItems.filter(l => l.pinned || this.model.activeItem && this.model.activeItem.id === l.id).map(l => l.id),
        i = n.length;
      const r = n.length;
      let s = 0;
      const o = this.options.scrollable ? Number.POSITIVE_INFINITY : this.options.orientation === p1.VERTICAL ? this.dimension.height : this.dimension.width;
      for (let l = 0; l < n.length; l++) {
        const u = this.compositeSizeInBar.get(n[l]);
        if (s + u > o) {
          i = l;
          break;
        }
        s += u;
      }
      for (r > i && (n = n.slice(0, i)), this.model.activeItem && n.every(l => !!this.model.activeItem && l !== this.model.activeItem.id) && (s += this.compositeSizeInBar.get(this.model.activeItem.id), n.push(this.model.activeItem.id)); s > o && n.length;) {
        const l = n.length > 1 ? n.splice(n.length - 2, 1)[0] : n.pop();
        s -= this.compositeSizeInBar.get(l);
      }
      for (r > n.length && (s += this.options.overflowActionSize); s > o && n.length;) {
        const l = n.length > 1 && n[n.length - 1] === this.model.activeItem?.id ? n.splice(n.length - 2, 1)[0] : n.pop();
        s -= this.compositeSizeInBar.get(l);
      }
      r === n.length && this.compositeOverflowAction && (t.pull(t.length() - 1), this.compositeOverflowStore.clear(), this.compositeOverflowAction = void 0, this.compositeOverflowActionViewItem = void 0);
      const a = [];
      this.visibleComposites.forEach((l, u) => {
        n.includes(l) || a.push(u);
      }), a.reverse().forEach(l => {
        t.pull(l), this.visibleComposites.splice(l, 1);
      }), n.forEach((l, u) => {
        const h = this.visibleComposites.indexOf(l);
        u !== h && (h !== -1 && (t.pull(h), this.visibleComposites.splice(h, 1)), t.push(this.model.findItem(l).activityAction, {
          label: !0,
          icon: this.options.icon,
          index: u
        }), this.visibleComposites.splice(u, 0, l));
      });
      const c = this.options.location === 2;
      r > n.length && !this.compositeOverflowAction && (this.compositeOverflowAction = this.compositeOverflowStore.add(this.instantiationService.createInstance(Jgm, () => {
        this.compositeOverflowActionViewItem?.showMenu();
      }, c)), this.compositeOverflowActionViewItem = this.compositeOverflowStore.add(this.instantiationService.createInstance(Apa, this.compositeOverflowAction, () => this.getOverflowingComposites(), () => this.model.activeItem ? this.model.activeItem.id : void 0, l => this.model.findItem(l)?.activity[0]?.badge, this.options.getOnCompositeClickAction, this.options.colors, this.options.activityHoverOptions)), t.push(this.compositeOverflowAction, {
        label: !1,
        icon: !0
      })), e || this._onDidChange.fire(), this.updateScrollDimensions();
    }
    updateScrollDimensions() {
      this.scrollableElement && (this._scrollUpdateScheduled || (this._scrollUpdateScheduled = !0, ua().requestAnimationFrame(() => {
        this._scrollUpdateScheduled = !1, this.scrollableElement?.scanDomNode();
      })));
    }
    autoScrollActiveItemIntoView() {
      if (!this.options.scrollable || this.options.orientation !== p1.HORIZONTAL || this.options.location !== 2 || !this.scrollableElement) return;
      const e = this.model.activeItem;
      if (!e) return;
      const t = this.scrollableElement.getDomNode().querySelector(".composite-bar");
      if (!t) return;
      const n = this.visibleComposites.indexOf(e.id);
      let i = null;
      if (n >= 0) {
        const r = t.querySelectorAll(".action-item");
        n < r.length && (i = r[n]);
      }
      if (!i) {
        const r = t.querySelector('.action-item .action-label[aria-selected="true"]');
        i = r ? r.parentElement : null;
      }
      if (!i) {
        const r = t.querySelector(".action-item .action-label.checked");
        i = r ? r.parentElement : null;
      }
      i && ua().requestAnimationFrame(() => {
        if (!this.scrollableElement) return;
        const r = this.scrollableElement.getDomNode();
        if (!r || !r.isConnected) return;
        const s = i.offsetLeft,
          o = s + i.offsetWidth,
          a = this.scrollableElement.getScrollPosition().scrollLeft,
          c = t.clientWidth;
        if (c < 150) return;
        const l = a,
          u = l + c;
        let h;
        s < l ? h = s : o > u && (h = o - c), h !== void 0 && h !== a && this.scrollableElement.setScrollPosition({
          scrollLeft: h
        });
      });
    }
    getOverflowingComposites() {
      let e = this.model.visibleItems.filter(t => t.pinned).map(t => t.id);
      return this.model.activeItem && !this.model.activeItem.pinned && e.push(this.model.activeItem.id), e = e.filter(t => !this.visibleComposites.includes(t)), this.model.visibleItems.filter(t => e.includes(t.id)).map(t => ({
        id: t.id,
        name: this.getAction(t.id)?.label || t.name
      }));
    }
    showContextMenu(e, t) {
      Xc.stop(t, !0);
      const n = new sb(e, t);
      this.contextMenuService.showContextMenu({
        getAnchor: () => n,
        getActions: () => this.getContextMenuActions(t)
      });
    }
    getContextMenuActions(e) {
      const t = this.model.visibleItems.map(({
        id: n,
        name: i,
        activityAction: r
      }) => {
        const s = this.isPinned(n);
        return uh({
          id: n,
          label: this.getAction(n).label || i || n,
          checked: s,
          enabled: r.enabled && (!s || this.getPinnedCompositeIds().length > 1),
          run: () => {
            this.isPinned(n) ? this.unpin(n) : this.pin(n, !0);
          }
        });
      });
      return this.options.fillExtraContextMenuActions(t, e), t;
    }
  };
Mpa = re([C(2, wt), C(3, Jo), C(4, ah), C(5, Hh)], Mpa);
var w2S = class {
  constructor(e, t) {
    this._items = [], this.options = t, this.setItems(e);
  }
  get items() {
    return this._items;
  }
  setItems(e) {
    this._items = [], this._items = e.map(t => this.createCompositeBarItem(t.id, t.name, t.order, t.pinned, t.visible));
  }
  get visibleItems() {
    return this.items.filter(e => e.visible);
  }
  get pinnedItems() {
    return this.items.filter(e => e.visible && e.pinned);
  }
  createCompositeBarItem(e, t, n, i, r) {
    const s = this.options;
    return {
      id: e,
      name: t,
      pinned: i,
      order: n,
      visible: r,
      activity: [],
      get activityAction() {
        return s.getActivityAction(e);
      },
      get pinnedAction() {
        return s.getCompositePinnedAction(e);
      },
      get toggleBadgeAction() {
        return s.getCompositeBadgeAction(e);
      }
    };
  }
  add(e, t, n, i) {
    const r = this.findItem(e);
    if (r) {
      let s = !1;
      if (r.name = t, new RegExp(`^${cue}`).test(r.id)) {
        if (!wf(n) && r.order !== n) {
          r.order = n, s = !0;
          const c = this.findIndex(e);
          if (c !== -1) if (this.items.splice(c, 1), wf(i)) {
            if (wf(n)) this.items.push(r);else {
              let l = 0;
              for (; l < this.items.length && typeof this.items[l].order == "number" && this.items[l].order < n;) l++;
              this.items.splice(l, 0, r);
            }
          } else {
            let l = 0,
              u = i;
            for (; u > 0 && l < this.items.length;) this.items[l++].visible && u--;
            this.items.splice(l, 0, r);
          }
        } else wf(n) || (r.order = n);
      } else wf(n) || (s = r.order !== n, r.order = n);
      return r.visible || (r.visible = !0, s = !0), s;
    } else {
      const s = this.createCompositeBarItem(e, t, n, !0, !0);
      if (wf(i)) {
        if (wf(n)) this.items.push(s);else {
          let o = 0;
          for (; o < this.items.length && typeof this.items[o].order == "number" && this.items[o].order < n;) o++;
          this.items.splice(o, 0, s);
        }
      } else {
        let o = 0,
          a = i;
        for (; a > 0 && o < this.items.length;) this.items[o++].visible && a--;
        this.items.splice(o, 0, s);
      }
      return !0;
    }
  }
  remove(e) {
    for (let t = 0; t < this.items.length; t++) if (this.items[t].id === e) return this.items.splice(t, 1), !0;
    return !1;
  }
  hide(e) {
    for (const t of this.items) if (t.id === e) return t.visible ? (t.visible = !1, !0) : !1;
    return !1;
  }
  move(e, t) {
    const n = this.findIndex(e),
      i = this.findIndex(t);
    if (n === -1 || i === -1) return !1;
    const r = this.items.splice(n, 1)[0];
    return this.items.splice(i, 0, r), r.pinned = !0, !0;
  }
  setPinned(e, t) {
    for (const n of this.items) if (n.id === e) return n.pinned !== t ? (n.pinned = t, !0) : !1;
    return !1;
  }
  activate(e) {
    if (!this.activeItem || this.activeItem.id !== e) {
      this.activeItem && this.deactivate();
      for (const t of this.items) if (t.id === e) return this.activeItem = t, this.activeItem.activityAction.activate(), !0;
    }
    return !1;
  }
  deactivate() {
    return this.activeItem ? (this.activeItem.activityAction.deactivate(), this.activeItem = void 0, !0) : !1;
  }
  findItem(e) {
    return this.items.filter(t => t.id === e)[0];
  }
  findIndex(e) {
    for (let t = 0; t < this.items.length; t++) if (this.items[t].id === e) return t;
    return -1;
  }
};
Jt(), cw(), eF(), Vn(), mc(), Qt(), bd(), dn(), Ir(), jr(), qn(), Ar(), zo(), t_(), Sn(), Op(), EC();