constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F) {
      super(e, t, n, i, r, s, o, a, c, l, u, h, v, b, w), this.editorService = p, this.pathService = g, this.treeViewsDragAndDropService = f, this.commandService = y, this.experimentService = w, this.layoutService = E, this.configurationService = x, this.storageService = A, this.composerService = M, this.composerDataService = D, this.backgroundComposerService = L, this.chatEditorGroupService = O, this.analyticsService = F, this.fgComposerTransfer = SA.getInstance(), this.bcTransfer = SA.getInstance(), this.closeEditorAction = this._register(this.instantiationService.createInstance(Jxt, Jxt.ID, Jxt.LABEL)), this.unpinEditorAction = this._register(this.instantiationService.createInstance(EOe, EOe.ID, EOe.LABEL)), this.tabResourceLabels = this._register(this.instantiationService.createInstance(CH, UEt)), this.tabSpinnerElements = new WeakMap(), this.tabLabels = [], this.tabActionBars = [], this.tabDisposables = this._register(new fo()), this.dimensions = {
        container: Pc.None,
        available: Pc.None
      }, this.layoutScheduler = this._register(new on()), this.path = Ho ? rw : su, this.lastMouseWheelEventTime = 0, this.isMouseOverTabs = !1, this.editorGroupPosition = lra, this.updateEditorLabelScheduler = this._register(new sc(() => this.doUpdateEditorLabels(), 0)), this.composerEditorTabIsCloudAgentKey = GXi.bindTo(this.contextMenuContextKeyService), this.composerEditorTabCanRenameKey = jXi.bindTo(this.contextMenuContextKeyService), (async () => this.path = await this.pathService.path)(), this._register(this.tabResourceLabels.onDidChangeDecorations(() => this.doHandleDecorationsChange()));
      const H = () => {
          this._store.isDisposed || (this.updateEditorGroupPosition(), this.updateLayoutActionsContainerVisibility(), this.tabsAndActionsContainer && Di && this.updateTabsContainerTrafficLightsSpacing(), this.updateTabsContainerBorderRight(), this.layout(this.dimensions));
        },
        B = new Set([xye.key, nNe, VYt.key]);
      this._register(a.onDidChangeContext(G => {
        G.affectsSome(B) && H(), G.affectsSome(new Set([qYt.key])) && Ii(this.parent).requestAnimationFrame(() => {
          H();
        });
      })), this._register(this.layoutService.onDidChangePartVisibility(() => {
        H();
      })), this._register(this.configurationService.onDidChangeConfiguration(G => {
        G.affectsConfiguration("workbench.sideBar.location") && H();
      })), this.editorGroupsService = this.instantiationService.invokeFunction(G => G.get(ys)), this._register(this.editorGroupsService.onDidAddGroup(() => {
        H();
      })), this._register(this.editorGroupsService.onDidRemoveGroup(() => {
        H();
      })), this._register(this.editorGroupsService.onDidMoveGroup(() => {
        H();
      })), this._register(this.editorService.onDidVisibleEditorsChange(() => {
        H();
      })), this._register(this.storageService.onDidChangeValue(-1, "cursor/chatEditorGroupEnabled", this._store)(() => {
        H();
      })), this._register(_xt(() => {
        H();
      })), this._register(this.storageService.onDidChangeValue(-1, "cursor/unifiedAppLayout", this._store)(() => {
        H();
      })), queueMicrotask(() => {
        H();
      });
    }
    updateComposerEditorTabForkContextKeys(e) {
      const t = Cd.getOriginalUri(e, {
        supportSideBySide: Qd.PRIMARY
      });
      if (t?.scheme === ft.composer) {
        const n = t.path,
          i = this.composerDataService.allComposersData.allComposers.find(c => c.composerId === n),
          r = this.composerDataService.getComposerDataIfLoaded(n),
          s = !!(i?.createdFromBackgroundAgent?.bcId ?? r?.createdFromBackgroundAgent?.bcId),
          o = !!(r?.fullConversationHeadersOnly.length || i?.conversationCheckpointLastUpdatedAt),
          a = s || o;
        this.composerEditorTabIsCloudAgentKey.set(s), this.composerEditorTabCanRenameKey.set(a);
      } else this.composerEditorTabIsCloudAgentKey.set(!1), this.composerEditorTabCanRenameKey.set(!1);
    }
    create(e) {
      return super.create(e), this.titleContainer = e, this.tabsAndActionsContainer = ze(".tabs-and-actions-container"), this.titleContainer.appendChild(this.tabsAndActionsContainer), this.createLeftActionsContainer(this.tabsAndActionsContainer), this.tabsContainer = ze(".tabs-container", {
        role: "tablist",
        draggable: !0
      }), this._register(ZT.addTarget(this.tabsContainer)), this.tabSizingFixedDisposables = this._register(new on()), this.tabSizingFixedDisposables.value = new We(), this.updateTabSizing(!1), this.tabsScrollbar = this.createTabsScrollbar(this.tabsContainer), this.tabsAndActionsContainer.appendChild(this.tabsScrollbar.getDomNode()), Di && this._register(iue(() => {
        this.tabsAndActionsContainer && this.updateTabsContainerTrafficLightsSpacing();
      })), this.registerTabsContainerListeners(this.tabsContainer, this.tabsScrollbar), this.createEditorActionsToolBar(this.tabsAndActionsContainer, ["editor-actions"]), this.createLayoutActionsContainer(this.tabsAndActionsContainer), this.updateTabsControlVisibility(), this.tabsAndActionsContainer;
    }
    getLayoutActionsContainer() {
      return this.layoutActionsContainer;
    }
    getLeftActionsContainer() {
      return this.leftActionsContainer;
    }
    isNoTitlebarLayoutActive() {
      return tat(this.contextKeyService);
    }
    getEditorActionsToolbarWidth() {
      const e = this.editorActionsToolbarContainer?.getBoundingClientRect().width ?? 0;
      if (Number.isFinite(e) && e > 0) return e;
      const t = this.editorActionsToolbarContainer?.offsetWidth ?? 0;
      return Number.isFinite(t) && t > 0 ? t : D2y;
    }
    updateLayoutActionsContainerVisibility() {
      !this.layoutActionsContainer || !this.tabsAndActionsContainer || !this.contextKeyService || !this.tabsScrollbar || (this.layoutActionsResizeObserver || (this.layoutActionsResizeObserver = tKp({
        layoutActionsContainer: this.layoutActionsContainer,
        onWidthChange: () => this.layout(this.dimensions)
      })), this.updateTabsContainerTrafficLightsSpacing());
    }
    updateEditorGroupPosition() {
      this.editorGroupPosition = eKp(this.instantiationService, this.groupView);
    }
    getLayoutPositioningState() {
      return sra({
        contextKeyService: this.contextKeyService,
        layoutService: this.layoutService,
        storageService: this.storageService,
        configurationService: this.configurationService,
        experimentService: this.experimentService,
        editorGroupsContainer: this.editorGroupsService.mainPart
      });
    }
    isInsideAuxiliaryBar() {
      return this.parent.closest(".part.auxiliarybar") !== null;
    }
    updateTabsContainerTrafficLightsSpacing() {
      const e = this.tabsAndActionsContainer;
      if (!e?.style) return;
      const t = Zzp(e, {
          contextKeyService: this.contextKeyService,
          layoutService: this.layoutService,
          storageService: this.storageService,
          configurationService: this.configurationService,
          experimentService: this.experimentService,
          editorGroupsContainer: this.editorGroupsService.mainPart
        }),
        n = t !== void 0 && t > 0 && this.editorGroupPosition.isTopMost && this.editorGroupPosition.isLeftMost;
      n ? e.style.setProperty("padding-left", `${t}px`, "important") : e.style.removeProperty("padding-left"), e.classList.toggle("tabs-border-left", n);
    }
    updateSingleTabClass() {
      const e = this.tabsAndActionsContainer;
      e && e.classList.toggle("single-tab", this.tabsModel.count === 1);
    }
    updateTabsContainerBorderRight() {
      const e = this.tabsContainer;
      if (!e) return;
      if (this.isInsideAuxiliaryBar()) {
        e.style.borderRight = "";
        return;
      }
      let t = !1;
      if (this.groupsView.partOptions.editorActionsLocation !== "hidden") {
        const n = this.groupsView.partOptions.wrapTabs,
          i = this.tabsScrollbar?.getScrollDimensions(),
          r = i ? i.scrollWidth > i.width : !1;
        if (!n) r && (t = !0);else if (!(this.tabsAndActionsContainer?.classList.contains("wrapping") ?? !1) && !r) t = !1;else {
          const o = this.getLayoutPositioningState();
          t = this.editorGroupPosition.isTopMost && this.editorGroupPosition.isRightMost && o.noTitlebarLayoutEnabled && o.isRightEdgeEmpty || r;
        }
      }
      if (t) {
        const n = this.getColor(k8n) || this.getColor(hc);
        e.style.borderRight = n ? `1px solid ${n}` : "";
      } else e.style.borderRight = "";
    }
    createTabsScrollbar(e) {
      const t = this._register(new UCi(e, {
        horizontal: u1.Auto,
        horizontalScrollbarSize: this.getTabsScrollbarSizing(),
        vertical: u1.Hidden,
        scrollYToX: !0,
        useShadows: !1
      }));
      return this._register(t.onScroll(n => {
        n.scrollLeftChanged && (e.scrollLeft = n.scrollLeft), (n.scrollWidthChanged || n.widthChanged) && this.updateTabsContainerBorderRight();
      })), t;
    }
    updateTabsScrollbarSizing() {
      this.tabsScrollbar?.updateOptions({
        horizontalScrollbarSize: this.getTabsScrollbarSizing()
      });
    }
    updateTabSizing(e) {
      const [t, n] = Qle(this.tabsContainer, this.tabSizingFixedDisposables?.value);
      n.clear();
      const i = this.groupsView.partOptions;
      i.tabSizing === "fixed" ? (t.style.setProperty("--tab-sizing-fixed-min-width", `${i.tabSizingFixedMinWidth}px`), t.style.setProperty("--tab-sizing-fixed-max-width", `${i.tabSizingFixedMaxWidth}px`), n.add(Yt(t, On.MOUSE_ENTER, () => {
        this.isMouseOverTabs = !0;
      })), n.add(Yt(t, On.MOUSE_LEAVE, () => {
        this.isMouseOverTabs = !1, this.updateTabsFixedWidth(!1);
      }))) : e && (t.style.removeProperty("--tab-sizing-fixed-min-width"), t.style.removeProperty("--tab-sizing-fixed-max-width"), this.updateTabsFixedWidth(!1));
    }
    updateTabsFixedWidth(e) {
      this.forEachTab((t, n, i) => {
        if (e) {
          const {
            width: r
          } = i.getBoundingClientRect();
          i.style.setProperty("--tab-sizing-current-width", `${r}px`);
        } else i.style.removeProperty("--tab-sizing-current-width");
      });
    }
    getTabsScrollbarSizing() {
      return this.groupsView.partOptions.titleScrollbarSizing !== "large" ? j4.SCROLLBAR_SIZES.default : j4.SCROLLBAR_SIZES.large;
    }
    registerTabsContainerListeners(e, t) {
      this._register(Yt(e, On.SCROLL, () => {
        e.classList.contains("scroll") && t.setScrollPosition({
          scrollLeft: e.scrollLeft
        });
      }));
      for (const s of [sv.Tap, On.DBLCLICK]) this._register(Yt(e, s, o => {
        if (s === On.DBLCLICK) {
          if (o.target !== e) return;
        } else if (o.tapCount !== 2 || o.initialTarget !== e) return;
        if (Xc.stop(o), this.tabsModel.activeEditor?.typeId === sN) {
          this.commandService.executeCommand(goe, {
            targetGroup: this.groupView,
            source: "composer_header"
          });
          return;
        }
        this.editorService.openEditor({
          resource: void 0,
          options: {
            pinned: !0,
            index: this.groupView.count,
            override: yS.id
          }
        }, this.groupView.id);
      }));
      this._register(Yt(e, On.MOUSE_DOWN, s => {
        s.button === 1 && s.preventDefault();
      })), ff && this._register(Yt(e, On.MOUSE_UP, s => {
        s.button === 1 && s.preventDefault();
      }));
      let n,
        i = !1;
      this._register(new BW(e, {
        onDragStart: s => {
          i = this.onGroupDragStart(s, e);
        },
        onDrag: s => {
          n = s;
        },
        onDragEnter: s => {
          if (e.classList.add("scroll"), s.target !== e) {
            this.updateDropBlockedFeedback(e, !1);
            return;
          }
          if (!this.isSupportedDropTransfer(s)) {
            s.dataTransfer && (s.dataTransfer.dropEffect = "none");
            const o = this.isDropBlockedForChatEditorGroup(s);
            this.updateDropBlockedFeedback(e, o);
            return;
          }
          this.editorTransfer.hasData(sI.prototype) || s.dataTransfer && (s.dataTransfer.dropEffect = "copy"), this.updateDropFeedback(e, !0, s), this.updateDropBlockedFeedback(e, !1);
        },
        onDragOver: s => {
          this.updateDropBlockedFeedback(e, !this.isSupportedDropTransfer(s) && this.isDropBlockedForChatEditorGroup(s));
        },
        onDragLeave: s => {
          this.updateDropFeedback(e, !1, s), this.updateDropBlockedFeedback(e, !1), e.classList.remove("scroll");
        },
        onDragEnd: s => {
          this.updateDropFeedback(e, !1, s), this.updateDropBlockedFeedback(e, !1), e.classList.remove("scroll"), this.onGroupDragEnd(s, n, e, i);
        },
        onDrop: s => {
          if (this.updateDropFeedback(e, !1, s), this.updateDropBlockedFeedback(e, !1), e.classList.remove("scroll"), s.target === e) {
            const o = this.groupTransfer.hasData(GF.prototype);
            this.onDrop(s, o ? this.groupView.count : this.tabsModel.count, e);
          }
        }
      })), this._register(Yt(e, On.MOUSE_WHEEL, s => {
        const o = this.groupView.activeEditor;
        if (!o || this.groupView.count < 2) return;
        if (this.groupsView.partOptions.scrollToSwitchTabs === !0) {
          if (s.shiftKey) return;
        } else if (!s.shiftKey) return;
        const a = Date.now();
        if (a - this.lastMouseWheelEventTime < j4.MOUSE_WHEEL_EVENT_THRESHOLD - 2 * (Math.abs(s.deltaX) + Math.abs(s.deltaY))) return;
        this.lastMouseWheelEventTime = a;
        let c;
        if (s.deltaX + s.deltaY < -j4.MOUSE_WHEEL_DISTANCE_THRESHOLD) c = -1;else if (s.deltaX + s.deltaY > j4.MOUSE_WHEEL_DISTANCE_THRESHOLD) c = 1;else return;
        const l = this.groupView.getEditorByIndex(this.groupView.getIndexOfEditor(o) + c);
        l && (this.groupView.openEditor(l), Xc.stop(s, !0));
      }));
      const r = s => {
        Xc.stop(s);
        let o = e;
        k6(s) && (o = new sb(Ii(this.parent), s)), this.contextMenuService.showContextMenu({
          getAnchor: () => o,
          menuId: Le.EditorTabsBarContext,
          contextKeyService: this.contextKeyService,
          menuActionOptions: {
            shouldForwardArgs: !0
          },
          getActionsContext: () => ({
            groupId: this.groupView.id
          }),
          getKeyBinding: a => this.getKeybinding(a),
          onHide: () => this.groupView.focus()
        });
      };
      this._register(Yt(e, sv.Contextmenu, s => r(s))), this._register(Yt(e, On.CONTEXT_MENU, s => r(s)));
    }
    doHandleDecorationsChange() {
      this.layout(this.dimensions);
    }
    updateEditorActionsToolbar() {
      this._store.isDisposed || (super.updateEditorActionsToolbar(), this.layout(this.dimensions));
    }
    openEditor(e, t) {
      const n = this.handleOpenedEditors();
      return t?.focusTabControl && this.withTab(e, (i, r, s) => s.focus()), n;
    }
    openEditors(e) {
      return this.handleOpenedEditors();
    }
    handleOpenedEditors() {
      this.updateTabsControlVisibility(), this.updateSingleTabClass();
      const [e, t] = Qle(this.tabsContainer, this.tabsScrollbar),
        n = this.getTabChildrenOffset();
      for (let o = e.children.length - n; o < this.tabsModel.count; o++) e.appendChild(this.createTab(o, e, t));
      const i = this.didActiveEditorChange(),
        r = this.tabLabels;
      this.computeTabLabels();
      let s = !1;
      return i || r.length !== this.tabLabels.length || r.some((o, a) => !this.equalsEditorInputLabel(o, this.tabLabels.at(a))) ? (this.redraw({
        forceRevealActiveTab: !0
      }), s = !0) : this.layout(this.dimensions, {
        forceRevealActiveTab: !0
      }), s;
    }
    didActiveEditorChange() {
      return !!(!this.activeTabLabel?.editor && this.tabsModel.activeEditor || this.activeTabLabel?.editor && !this.tabsModel.activeEditor || !this.activeTabLabel?.editor || !this.tabsModel.isActive(this.activeTabLabel.editor));
    }
    equalsEditorInputLabel(e, t) {
      return e === t ? !0 : !e || !t ? !1 : e.name === t.name && e.description === t.description && e.forceDescription === t.forceDescription && e.title === t.title && e.ariaLabel === t.ariaLabel;
    }
    beforeCloseEditor(e) {
      if (this.isMouseOverTabs && this.groupsView.partOptions.tabSizing === "fixed") {
        const t = this.tabsModel.isLast(e);
        this.updateTabsFixedWidth(!t);
      }
    }
    closeEditor(e) {
      this.handleClosedEditors();
    }
    closeEditors(e) {
      this.handleClosedEditors();
    }
    handleClosedEditors() {
      if (this.updateSingleTabClass(), this.tabsModel.count) {
        const e = al(this.tabsContainer),
          t = this.getTabChildrenOffset();
        for (; e.children.length - t > this.tabsModel.count;) {
          const n = e.children.length - t - 1;
          this.getTabAtIndex(n)?.remove(), this.tabDisposables.deleteAndDispose(n);
        }
        this.computeTabLabels(), this.redraw({
          forceRevealActiveTab: !0
        });
      } else this.tabsContainer && Hd(this.tabsContainer), this.tabDisposables.clearAndDisposeAll(), this.tabResourceLabels.clear(), this.tabLabels = [], this.activeTabLabel = void 0, this.tabActionBars = [], this.clearEditorActionsToolbar(), this.updateTabsControlVisibility();
    }
    moveEditor(e, t, n) {
      const i = this.tabLabels[t];
      this.tabLabels.splice(t, 1), this.tabLabels.splice(n, 0, i), this.forEachTab((r, s, o, a, c, l) => {
        this.redrawTab(r, s, o, a, c, l);
      }, Math.min(t, n), Math.max(t, n)), this.layout(this.dimensions, {
        forceRevealActiveTab: !0
      });
    }
    pinEditor(e) {
      this.withTab(e, (t, n, i, r, s) => this.redrawTabLabel(t, n, i, r, s));
    }
    stickEditor(e) {
      this.doHandleStickyEditorChange(e);
    }
    unstickEditor(e) {
      this.doHandleStickyEditorChange(e);
    }
    doHandleStickyEditorChange(e) {
      this.withTab(e, (t, n, i, r, s, o) => this.redrawTab(t, n, i, r, s, o)), this.forEachTab((t, n, i, r, s) => {
        this.redrawTabBorders(n, i);
      }), this.layout(this.dimensions, {
        forceRevealActiveTab: !0
      });
    }
    setActive(e) {
      this.forEachTab((t, n, i, r, s, o) => {
        this.redrawTabSelectedActiveAndDirty(e, t, i, o);
      }), this.updateEditorActionsToolbar(), this.layout(this.dimensions, {
        forceRevealActiveTab: !0
      });
    }
    updateEditorSelections() {
      this.forEachTab((e, t, n, i, r, s) => {
        this.redrawTabSelectedActiveAndDirty(this.groupsView.activeGroup === this.groupView, e, n, s);
      });
    }
    updateEditorLabel(e) {
      this.updateEditorLabelScheduler.schedule();
    }
    doUpdateEditorLabels() {
      this.computeTabLabels(), this.forEachTab((e, t, n, i, r) => {
        this.redrawTabLabel(e, t, n, i, r);
      }), this.layout(this.dimensions);
    }
    updateEditorDirty(e) {
      this.withTab(e, (t, n, i, r, s, o) => this.redrawTabSelectedActiveAndDirty(this.groupsView.activeGroup === this.groupView, t, i, o));
    }
    updateOptions(e, t) {
      super.updateOptions(e, t), e.labelFormat !== t.labelFormat && this.computeTabLabels(), e.titleScrollbarSizing !== t.titleScrollbarSizing && this.updateTabsScrollbarSizing(), e.alwaysShowEditorActions !== t.alwaysShowEditorActions && this.updateEditorActionsToolbar(), (e.tabSizingFixedMinWidth !== t.tabSizingFixedMinWidth || e.tabSizingFixedMaxWidth !== t.tabSizingFixedMaxWidth || e.tabSizing !== t.tabSizing) && this.updateTabSizing(!0), (e.labelFormat !== t.labelFormat || e.tabActionLocation !== t.tabActionLocation || e.tabActionCloseVisibility !== t.tabActionCloseVisibility || e.tabActionUnpinVisibility !== t.tabActionUnpinVisibility || e.tabSizing !== t.tabSizing || e.pinnedTabSizing !== t.pinnedTabSizing || e.showIcons !== t.showIcons || e.hasIcons !== t.hasIcons || e.highlightModifiedTabs !== t.highlightModifiedTabs || e.wrapTabs !== t.wrapTabs || !Wd(e.decorations, t.decorations)) && this.redraw(), (e.wrapTabs !== t.wrapTabs || e.editorActionsLocation !== t.editorActionsLocation) && this.updateTabsContainerBorderRight();
    }
    updateStyles() {
      this.redraw();
    }
    forEachTab(e, t, n) {
      this.tabsModel.getEditors(1).forEach((i, r) => {
        typeof t == "number" && t > r || typeof n == "number" && n < r || this.doWithTab(r, i, e);
      });
    }
    withTab(e, t) {
      this.doWithTab(this.tabsModel.indexOf(e), e, t);
    }
    doWithTab(e, t, n) {
      const i = al(this.tabsContainer),
        r = this.getTabChildrenOffset(),
        s = i.children[e + r];
      if (!this.tabResourceLabels) return;
      const o = this.tabResourceLabels.get(e),
        a = this.tabLabels[e],
        c = this.tabActionBars[e];
      s && o && a && n(t, e, s, o, a, c);
    }
    createTab(e, t, n) {
      const i = ze(".tab", {
        draggable: !0,
        role: "tab"
      });
      this._register(ZT.addTarget(i));
      const r = ze(".tab-border-top-container");
      i.appendChild(r);
      const s = this.tabResourceLabels.create(i, {
          hoverTargetOverride: i,
          supportIcons: !0,
          supportDescriptionHighlights: !0
        }),
        o = ze(".tab-actions");
      i.appendChild(o);
      const a = this,
        c = new cra({
          groupId: this.groupView.id,
          get editorIndex() {
            return a.toEditorIndex(e);
          }
        }),
        l = new pm(o, {
          ariaLabel: k(3778, null),
          actionRunner: c
        }),
        u = l.onWillRun(v => {
          v.action.id === this.closeEditorAction.id && this.blockRevealActiveTabOnce();
        }),
        h = T_(c, l, u, en(OKe(this.tabActionBars, l))),
        p = ze(".tab-fade-hider");
      i.appendChild(p);
      const g = ze(".tab-border-bottom-container");
      i.appendChild(g);
      const f = this.registerTabListeners(i, e, t, n);
      return this.tabDisposables.set(e, T_(f, h, c, s)), i;
    }
    toEditorIndex(e) {
      const t = al(this.tabsModel.getEditorByIndex(e));
      return this.groupView.getIndexOfEditor(t);
    }
    registerTabListeners(e, t, n, i) {
      const r = new We(),
        s = async (l, u) => {
          if (e.blur(), k6(l) && (l.button !== 0 || Di && l.ctrlKey)) {
            l.button === 1 && l.preventDefault();
            return;
          }
          if (this.originatesFromTabActionBar(l)) return;
          const h = this.tabsModel.getEditorByIndex(t);
          if (h) if (l.shiftKey) {
            let p;
            if (this.lastSingleSelectSelectedEditor && this.tabsModel.isSelected(this.lastSingleSelectSelectedEditor)) p = this.lastSingleSelectSelectedEditor;else {
              const g = al(this.groupView.activeEditor);
              this.lastSingleSelectSelectedEditor = g, p = g;
            }
            await this.selectEditorsBetween(h, p);
          } else if (l.ctrlKey && !Di || l.metaKey && Di) this.tabsModel.isSelected(h) ? await this.unselectEditor(h) : (await this.selectEditor(h), this.lastSingleSelectSelectedEditor = h);else {
            !this.tabsModel.isPinned(h) && Rpe(h.typeId) && this.groupView.pinEditor(h);
            const p = this.tabsModel.isSelected(h) ? this.groupView.selectedEditors.filter(g => !g.matches(h)) : [];
            await this.groupView.openEditor(h, {
              preserveFocus: u,
              activation: YU.ACTIVATE
            }, {
              inactiveSelection: p,
              focusTabControl: !0
            });
          }
        },
        o = l => {
          Xc.stop(l);
          const u = this.tabsModel.getEditorByIndex(t);
          u && this.onTabContextMenu(u, l, e);
        };
      r.add(Yt(e, On.MOUSE_DOWN, l => s(l, !1))), r.add(Yt(e, sv.Tap, l => s(l, !0))), r.add(Yt(e, sv.Change, l => {
        i.setScrollPosition({
          scrollLeft: i.getScrollPosition().scrollLeft - l.translationX
        });
      })), r.add(Yt(e, On.MOUSE_UP, async l => {
        if (Xc.stop(l), e.blur(), k6(l) && (l.button !== 0 || Di && l.ctrlKey) || this.originatesFromTabActionBar(l)) return;
        !(l.ctrlKey && !Di || l.metaKey && Di) && !l.shiftKey && this.groupView.selectedEditors.length > 1 && (await this.unselectAllEditors());
      })), r.add(Yt(e, On.AUXCLICK, l => {
        if (l.button === 1) {
          Xc.stop(l, !0);
          const u = this.tabsModel.getEditorByIndex(t);
          if (u) {
            if (Bgs(this.tabsModel, u, Jwn.MOUSE, this.groupsView.partOptions)) return;
            this.blockRevealActiveTabOnce(), this.closeEditorAction.run({
              groupId: this.groupView.id,
              editorIndex: this.groupView.getIndexOfEditor(u)
            });
          }
        }
      })), r.add(Yt(e, On.MOUSE_ENTER, () => {
        const l = this.tabsModel.getEditorByIndex(t);
        l && Rpe(l.typeId) && l.resource && this.composerDataService.preloadComposerHandle(l.resource.path);
      })), r.add(Yt(e, On.KEY_DOWN, l => {
        const u = new Cu(l);
        u.shiftKey && u.keyCode === ve.F10 && o(l);
      })), r.add(Yt(e, sv.Contextmenu, l => {
        o(l);
      })), r.add(Yt(e, On.KEY_UP, l => {
        const u = new Cu(l);
        let h = !1;
        if (u.equals(ve.Enter) || u.equals(ve.Space)) {
          h = !0;
          const p = this.tabsModel.getEditorByIndex(t);
          p && this.groupView.openEditor(p);
        } else if ([ve.LeftArrow, ve.RightArrow, ve.UpArrow, ve.DownArrow, ve.Home, ve.End].some(p => u.equals(p))) {
          let p = this.toEditorIndex(t);
          u.equals(ve.LeftArrow) || u.equals(ve.UpArrow) ? p = p - 1 : u.equals(ve.RightArrow) || u.equals(ve.DownArrow) ? p = p + 1 : u.equals(ve.Home) ? p = 0 : p = this.groupView.count - 1;
          const g = this.groupView.getEditorByIndex(p);
          g && (h = !0, this.groupView.openEditor(g, {
            preserveFocus: !0
          }, {
            focusTabControl: !0
          }));
        }
        h && Xc.stop(l, !0), i.setScrollPosition({
          scrollLeft: n.scrollLeft
        });
      }));
      for (const l of [sv.Tap, On.DBLCLICK]) r.add(Yt(e, l, u => {
        if (l === On.DBLCLICK) Xc.stop(u);else if (u.tapCount !== 2) return;
        const h = this.tabsModel.getEditorByIndex(t),
          p = this.isInChatOnlyEditorGroup();
        if (h && this.tabsModel.isPinned(h)) {
          if (p) {
            this.handleChatOnlyGroupDoubleClick();
            return;
          }
          switch (this.groupsView.partOptions.doubleClickTabToToggleEditorGroupSizes) {
            case "maximize":
              this.groupsView.toggleMaximizeGroup(this.groupView);
              break;
            case "expand":
              this.groupsView.toggleExpandGroup(this.groupView);
              break;
            case "off":
              break;
          }
        } else this.groupView.pinEditor(h);
      }, l === On.DBLCLICK));
      r.add(Yt(e, On.CONTEXT_MENU, l => {
        Xc.stop(l, !0);
        const u = this.tabsModel.getEditorByIndex(t);
        u && this.onTabContextMenu(u, l, e);
      }, !0));
      let a,
        c = !1;
      return r.add(new BW(e, {
        onDragStart: l => {
          const u = this.tabsModel.getEditorByIndex(t);
          if (!u) return;
          c = this.isNewWindowOperation(l);
          const h = this.groupView.selectedEditors;
          if (this.editorTransfer.setData(h.map(p => new sI({
            editor: p,
            groupId: this.groupView.id
          })), sI.prototype), l.dataTransfer) if (l.dataTransfer.effectAllowed = "copyMove", h.length > 1) {
            const p = `${u.getName()} + ${h.length - 1}`;
            zft(l, e, p);
          } else l.dataTransfer.setDragImage(e, 0, 0);
          this.doFillResourceDataTransfers(h, l, c), E_(Ii(this.parent), () => this.updateDropFeedback(e, !1, l, t));
        },
        onDrag: l => {
          a = l;
        },
        onDragEnter: l => {
          if (!this.isSupportedDropTransfer(l)) {
            l.dataTransfer && (l.dataTransfer.dropEffect = "none");
            const u = this.isDropBlockedForChatEditorGroup(l);
            this.updateDropBlockedFeedback(n, u);
            return;
          }
          this.editorTransfer.hasData(sI.prototype) || l.dataTransfer && (l.dataTransfer.dropEffect = "copy"), this.updateDropFeedback(e, !0, l, t), this.updateDropBlockedFeedback(n, !1);
        },
        onDragOver: (l, u) => {
          if (u >= j4.DRAG_OVER_OPEN_TAB_THRESHOLD) {
            const p = this.tabsModel.getEditorByIndex(t);
            p && this.tabsModel.activeEditor !== p && this.groupView.openEditor(p, {
              preserveFocus: !0
            });
          }
          const h = !this.isSupportedDropTransfer(l) && this.isDropBlockedForChatEditorGroup(l);
          this.updateDropBlockedFeedback(n, h), !h && this.updateDropFeedback(e, !0, l, t);
        },
        onDragLeave: l => {
          this.updateDropFeedback(e, !1, l, t), this.updateDropBlockedFeedback(n, !1);
        },
        onDragEnd: async l => {
          this.updateDropFeedback(e, !1, l, t), this.updateDropBlockedFeedback(n, !1);
          const u = this.editorTransfer.getData(sI.prototype);
          if (this.editorTransfer.clearData(sI.prototype), !c || P2p() || !u || u.length === 0) return;
          const h = await this.maybeCreateAuxiliaryEditorPartAt(l, e);
          if (!h) return;
          const p = h.activeGroup,
            g = clr(this.groupView, u.map(f => f.identifier.editor));
          this.isMoveOperation(a ?? l, p.id, u[0].identifier.editor) ? this.groupView.moveEditors(g, p) : this.groupView.copyEditors(g, p), p.focus();
        },
        onDrop: l => {
          this.updateDropFeedback(e, !1, l, t), this.updateDropBlockedFeedback(n, !1);
          let u = t;
          this.getTabDragOverLocation(l, e) === "right" && u++, this.onDrop(l, u, n);
        }
      })), r;
    }
    isInChatOnlyEditorGroup() {
      return this.editorGroupsService.getPart(this.groupView).isChatOnlyEditorPart;
    }
    handleChatOnlyGroupDoubleClick() {
      switch (this.groupsView.partOptions.doubleClickTabToToggleEditorGroupSizes) {
        case "maximize":
          this.commandService.executeCommand("workbench.action.maximizeChatSize", {
            source: "double_click_tab"
          });
          break;
        case "expand":
          this.layoutService.toggleExpandAuxiliaryBar();
          break;
        case "off":
          break;
      }
    }
    isSupportedDropTransfer(e) {
      if (!!this.groupsView.groupOnlyContainsComposerEditors?.(this.groupView)) {
        const n = this.groupTransfer.hasData(GF.prototype) ? this.groupTransfer.getData(GF.prototype) : void 0;
        let i = !1;
        if (Array.isArray(n) && n.length > 0) {
          const r = this.editorPartsView.getGroup(n[0].identifier);
          i = !!r && !!this.groupsView.groupOnlyContainsComposerEditors?.(r);
        }
        if (!Jae() && !UIe() && !i) return !1;
      }
      if (this.groupTransfer.hasData(GF.prototype)) {
        const n = this.groupTransfer.getData(GF.prototype);
        return !(Array.isArray(n) && n.length > 0 && n[0].identifier === this.groupView.id);
      }
      return !!(this.editorTransfer.hasData(sI.prototype) || Jae() || e.dataTransfer && e.dataTransfer.types.length > 0);
    }
    isDropBlockedForChatEditorGroup(e) {
      if (!this.editorGroupsService.getPart(this.groupView).isChatOnlyEditorPart || Jae() || UIe()) return !1;
      const n = this.groupTransfer.hasData(GF.prototype) ? this.groupTransfer.getData(GF.prototype) : void 0;
      if (Array.isArray(n) && n.length > 0) {
        const i = this.editorPartsView.getGroup(n[0].identifier);
        if (!!i && !!this.groupsView.groupOnlyContainsComposerEditors?.(i)) return !1;
      }
      return this.editorTransfer.hasData(sI.prototype) || this.groupTransfer.hasData(GF.prototype) || e.dataTransfer !== null && e.dataTransfer.types.length > 0;
    }
    updateDropBlockedFeedback(e, t) {
      e.classList.toggle("drop-blocked", t);
    }
    async redirectDropToMainPart(e) {
      const n = this.editorGroupsService.mainPart.getGroups(1).find(i => i.count > 0) || this.editorGroupsService.mainPart.activeGroup;
      if (this.editorTransfer.hasData(sI.prototype)) {
        const i = this.editorTransfer.getData(sI.prototype);
        if (Array.isArray(i) && i.length > 0) {
          const r = this.editorPartsView.getGroup(i[0].identifier.groupId);
          if (r) for (const s of i) {
            const o = s.identifier.editor;
            r.id === s.identifier.groupId && (this.isMoveOperation(e, s.identifier.groupId, o) ? r.moveEditor(o, n, {
              pinned: !0
            }) : r.copyEditor(o, n, {
              pinned: !0
            }));
          }
        }
        n.focus(), this.editorTransfer.clearData(sI.prototype);
        return;
      }
      if (this.groupTransfer.hasData(GF.prototype)) {
        const i = this.groupTransfer.getData(GF.prototype);
        if (Array.isArray(i) && i.length > 0) {
          const r = this.editorPartsView.getGroup(i[0].identifier);
          if (r) {
            const s = {};
            this.isMoveOperation(e, r.id) || (s.mode = 0), this.editorGroupsService.mainPart.mergeGroup(r, n, s);
          }
        }
        n.focus(), this.groupTransfer.clearData(GF.prototype);
        return;
      }
      e.dataTransfer && e.dataTransfer.types.length > 0 && this.instantiationService.createInstance(qIt, {
        allowWorkspaceOpen: !1
      }).handleDrop(e, Ii(this.parent), () => n, () => n.focus(), {
        pinned: !0
      });
    }
    updateDropFeedback(e, t, n, i) {
      const r = typeof i == "number";
      let s;
      t ? r ? s = this.computeDropTarget(n, i, e) : s = {
        leftElement: e.lastElementChild,
        rightElement: void 0
      } : s = void 0, this.updateDropTarget(s);
    }
    updateDropTarget(e) {
      const t = this.dropTarget;
      if (t === e || t && e && t.leftElement === e.leftElement && t.rightElement === e.rightElement) return;
      const n = "drop-target-left",
        i = "drop-target-right";
      t && (t.leftElement?.classList.remove(n), t.rightElement?.classList.remove(i)), e && (e.leftElement?.classList.add(n), e.rightElement?.classList.add(i)), this.dropTarget = e;
    }
    getTabDragOverLocation(e, t) {
      const n = t.getBoundingClientRect();
      return e.clientX - n.left <= n.width / 2 ? "left" : "right";
    }
    computeDropTarget(e, t, n) {
      const i = this.getTabDragOverLocation(e, n) === "left",
        r = t === this.tabsModel.count - 1;
      if (i && t === 0) return {
        leftElement: void 0,
        rightElement: n
      };
      if (!i && r) return {
        leftElement: n,
        rightElement: void 0
      };
      const o = i ? n.previousElementSibling : n,
        a = i ? n : n.nextElementSibling;
      return {
        leftElement: o,
        rightElement: a
      };
    }
    async selectEditor(e) {
      this.groupView.isActive(e) || (await this.groupView.setSelection(e, this.groupView.selectedEditors));
    }
    async selectEditorsBetween(e, t) {
      const n = this.groupView.getIndexOfEditor(e);
      if (n === -1) throw new ld();
      const i = this.groupView.getIndexOfEditor(t);
      if (i === -1) throw new ld();
      let r = this.groupView.selectedEditors,
        s = i;
      for (; s >= 0 && s <= this.groupView.count - 1;) {
        s = i < n ? s - 1 : s + 1;
        const u = this.groupView.getEditorByIndex(s);
        if (!u || !this.groupView.isSelected(u)) break;
        r = r.filter(h => !h.matches(u));
      }
      const o = i < n ? i : n,
        a = i < n ? n : i,
        c = this.groupView.getEditors(1).slice(o, a + 1);
      for (const u of c) this.groupView.isSelected(u) || r.push(u);
      const l = r.filter(u => !u.matches(e));
      await this.groupView.setSelection(e, l);
    }
    async unselectEditor(e) {
      const t = this.groupView.isActive(e);
      if (t && this.groupView.selectedEditors.length === 1) return;
      let n = al(this.groupView.activeEditor);
      if (t) {
        const r = this.groupView.getEditors(0);
        for (let s = 1; s < r.length; s++) {
          const o = r[s];
          if (this.groupView.isSelected(o)) {
            n = o;
            break;
          }
        }
      }
      const i = this.groupView.selectedEditors.filter(r => !r.matches(e) && !r.matches(n));
      await this.groupView.setSelection(n, i);
    }