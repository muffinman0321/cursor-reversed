constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M) {
      super(t, e, n, i, r, s, o, a, l, c, u, d, g, _, y), this.editorService = h, this.pathService = p, this.treeViewsDragAndDropService = f, this.commandService = b, this.experimentService = y, this.layoutService = S, this.configurationService = k, this.storageService = w, this.composerService = T, this.composerDataService = I, this.backgroundComposerService = A, this.chatEditorGroupService = P, this.analyticsService = M, this.fgComposerTransfer = TD.getInstance(), this.bcTransfer = TD.getInstance(), this.closeEditorAction = this._register(this.instantiationService.createInstance(ysn, ysn.ID, ysn.LABEL)), this.unpinEditorAction = this._register(this.instantiationService.createInstance(bsn, bsn.ID, bsn.LABEL)), this.tabResourceLabels = this._register(this.instantiationService.createInstance(kct, uDn)), this.tabSpinnerElements = new WeakMap(), this.tabLabels = [], this.tabActionBars = [], this.tabDisposables = this._register(new ua()), this.dimensions = {
        container: ed.None,
        available: ed.None
      }, this.layoutScheduler = this._register(new ei()), this.path = La ? Xw : Cd, this.lastMouseWheelEventTime = 0, this.isMouseOverTabs = !1, this.editorGroupPosition = g$c, this.updateEditorLabelScheduler = this._register(new Wu(() => this.doUpdateEditorLabels(), 0)), this.composerEditorTabIsCloudAgentKey = Jis.bindTo(this.contextMenuContextKeyService), this.composerEditorTabCanRenameKey = ers.bindTo(this.contextMenuContextKeyService), (async () => this.path = await this.pathService.path)(), this._register(this.tabResourceLabels.onDidChangeDecorations(() => this.doHandleDecorationsChange()));
      const N = () => {
          this._store.isDisposed || (this.updateEditorGroupPosition(), this.updateLayoutActionsContainerVisibility(), this.tabsAndActionsContainer && vr && this.updateTabsContainerTrafficLightsSpacing(), this.updateTabsContainerBorderRight(), this.layout(this.dimensions));
        },
        O = new Set([wMe.key, Kqe, QPn.key]);
      this._register(a.onDidChangeContext(U => {
        U.affectsSome(O) && N(), U.affectsSome(new Set([ZPn.key])) && Qr(this.parent).requestAnimationFrame(() => {
          N();
        });
      })), this._register(this.layoutService.onDidChangePartVisibility(() => {
        N();
      })), this._register(this.configurationService.onDidChangeConfiguration(U => {
        U.affectsConfiguration("workbench.sideBar.location") && N();
      })), this.editorGroupsService = this.instantiationService.invokeFunction(U => U.get(wa)), this._register(this.editorGroupsService.onDidAddGroup(() => {
        N();
      })), this._register(this.editorGroupsService.onDidRemoveGroup(() => {
        N();
      })), this._register(this.editorGroupsService.onDidMoveGroup(() => {
        N();
      })), this._register(this.editorService.onDidVisibleEditorsChange(() => {
        N();
      })), this._register(this.storageService.onDidChangeValue(-1, "cursor/chatEditorGroupEnabled", this._store)(() => {
        N();
      })), this._register(Yxt(() => {
        N();
      })), this._register(this.storageService.onDidChangeValue(-1, "cursor/unifiedAppLayout", this._store)(() => {
        N();
      })), queueMicrotask(() => {
        N();
      });
    }
    updateComposerEditorTabForkContextKeys(t) {
      const e = $m.getOriginalUri(t, {
        supportSideBySide: Mm.PRIMARY
      });
      if (e?.scheme === Mt.composer) {
        const n = e.path,
          i = this.composerDataService.allComposersData.allComposers.find(l => l.composerId === n),
          r = this.composerDataService.getComposerDataIfLoaded(n),
          s = !!(i?.createdFromBackgroundAgent?.bcId ?? r?.createdFromBackgroundAgent?.bcId),
          o = !!(r?.fullConversationHeadersOnly.length || i?.conversationCheckpointLastUpdatedAt),
          a = s || o;
        this.composerEditorTabIsCloudAgentKey.set(s), this.composerEditorTabCanRenameKey.set(a);
      } else this.composerEditorTabIsCloudAgentKey.set(!1), this.composerEditorTabCanRenameKey.set(!1);
    }
    create(t) {
      return super.create(t), this.titleContainer = t, this.tabsAndActionsContainer = wi(".tabs-and-actions-container"), this.titleContainer.appendChild(this.tabsAndActionsContainer), this.createLeftActionsContainer(this.tabsAndActionsContainer), this.tabsContainer = wi(".tabs-container", {
        role: "tablist",
        draggable: !0
      }), this._register(dM.addTarget(this.tabsContainer)), this.tabSizingFixedDisposables = this._register(new ei()), this.tabSizingFixedDisposables.value = new Pt(), this.updateTabSizing(!1), this.tabsScrollbar = this.createTabsScrollbar(this.tabsContainer), this.tabsAndActionsContainer.appendChild(this.tabsScrollbar.getDomNode()), vr && this._register(Zde(() => {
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
      return L3t(this.contextKeyService);
    }
    getEditorActionsToolbarWidth() {
      const t = this.editorActionsToolbarContainer?.getBoundingClientRect().width ?? 0;
      if (Number.isFinite(t) && t > 0) return t;
      const e = this.editorActionsToolbarContainer?.offsetWidth ?? 0;
      return Number.isFinite(e) && e > 0 ? e : DVE;
    }
    updateLayoutActionsContainerVisibility() {
      !this.layoutActionsContainer || !this.tabsAndActionsContainer || !this.contextKeyService || !this.tabsScrollbar || (this.layoutActionsResizeObserver || (this.layoutActionsResizeObserver = Vwb({
        layoutActionsContainer: this.layoutActionsContainer,
        onWidthChange: () => this.layout(this.dimensions)
      })), this.updateTabsContainerTrafficLightsSpacing());
    }
    updateEditorGroupPosition() {
      this.editorGroupPosition = zwb(this.instantiationService, this.groupView);
    }
    getLayoutPositioningState() {
      return c$c({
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
      const t = this.tabsAndActionsContainer;
      if (!t?.style) return;
      const e = Hwb(t, {
          contextKeyService: this.contextKeyService,
          layoutService: this.layoutService,
          storageService: this.storageService,
          configurationService: this.configurationService,
          experimentService: this.experimentService,
          editorGroupsContainer: this.editorGroupsService.mainPart
        }),
        n = e !== void 0 && e > 0 && this.editorGroupPosition.isTopMost && this.editorGroupPosition.isLeftMost;
      n ? t.style.setProperty("padding-left", `${e}px`, "important") : t.style.removeProperty("padding-left"), t.classList.toggle("tabs-border-left", n);
    }
    updateSingleTabClass() {
      const t = this.tabsAndActionsContainer;
      t && t.classList.toggle("single-tab", this.tabsModel.count === 1);
    }
    updateTabsContainerBorderRight() {
      const t = this.tabsContainer;
      if (!t) return;
      if (this.isInsideAuxiliaryBar()) {
        t.style.borderRight = "";
        return;
      }
      let e = !1;
      if (this.groupsView.partOptions.editorActionsLocation !== "hidden") {
        const n = this.groupsView.partOptions.wrapTabs,
          i = this.tabsScrollbar?.getScrollDimensions(),
          r = i ? i.scrollWidth > i.width : !1;
        if (!n) r && (e = !0);else if (!(this.tabsAndActionsContainer?.classList.contains("wrapping") ?? !1) && !r) e = !1;else {
          const o = this.getLayoutPositioningState();
          e = this.editorGroupPosition.isTopMost && this.editorGroupPosition.isRightMost && o.noTitlebarLayoutEnabled && o.isRightEdgeEmpty || r;
        }
      }
      if (e) {
        const n = this.getColor(nDi) || this.getColor(Id);
        t.style.borderRight = n ? `1px solid ${n}` : "";
      } else t.style.borderRight = "";
    }
    createTabsScrollbar(t) {
      const e = this._register(new nRr(t, {
        horizontal: oO.Auto,
        horizontalScrollbarSize: this.getTabsScrollbarSizing(),
        vertical: oO.Hidden,
        scrollYToX: !0,
        useShadows: !1
      }));
      return this._register(e.onScroll(n => {
        n.scrollLeftChanged && (t.scrollLeft = n.scrollLeft), (n.scrollWidthChanged || n.widthChanged) && this.updateTabsContainerBorderRight();
      })), e;
    }
    updateTabsScrollbarSizing() {
      this.tabsScrollbar?.updateOptions({
        horizontalScrollbarSize: this.getTabsScrollbarSizing()
      });
    }
    updateTabSizing(t) {
      const [e, n] = wke(this.tabsContainer, this.tabSizingFixedDisposables?.value);
      n.clear();
      const i = this.groupsView.partOptions;
      i.tabSizing === "fixed" ? (e.style.setProperty("--tab-sizing-fixed-min-width", `${i.tabSizingFixedMinWidth}px`), e.style.setProperty("--tab-sizing-fixed-max-width", `${i.tabSizingFixedMaxWidth}px`), n.add(si(e, Mr.MOUSE_ENTER, () => {
        this.isMouseOverTabs = !0;
      })), n.add(si(e, Mr.MOUSE_LEAVE, () => {
        this.isMouseOverTabs = !1, this.updateTabsFixedWidth(!1);
      }))) : t && (e.style.removeProperty("--tab-sizing-fixed-min-width"), e.style.removeProperty("--tab-sizing-fixed-max-width"), this.updateTabsFixedWidth(!1));
    }
    updateTabsFixedWidth(t) {
      this.forEachTab((e, n, i) => {
        if (t) {
          const {
            width: r
          } = i.getBoundingClientRect();
          i.style.setProperty("--tab-sizing-current-width", `${r}px`);
        } else i.style.removeProperty("--tab-sizing-current-width");
      });
    }
    getTabsScrollbarSizing() {
      return this.groupsView.partOptions.titleScrollbarSizing !== "large" ? yq.SCROLLBAR_SIZES.default : yq.SCROLLBAR_SIZES.large;
    }
    registerTabsContainerListeners(t, e) {
      this._register(si(t, Mr.SCROLL, () => {
        t.classList.contains("scroll") && e.setScrollPosition({
          scrollLeft: t.scrollLeft
        });
      }));
      for (const s of [m1.Tap, Mr.DBLCLICK]) this._register(si(t, s, o => {
        if (s === Mr.DBLCLICK) {
          if (o.target !== t) return;
        } else if (o.tapCount !== 2 || o.initialTarget !== t) return;
        if (Md.stop(o), this.tabsModel.activeEditor?.typeId === iF) {
          this.commandService.executeCommand(Z_e, {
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
            override: lT.id
          }
        }, this.groupView.id);
      }));
      this._register(si(t, Mr.MOUSE_DOWN, s => {
        s.button === 1 && s.preventDefault();
      })), n_ && this._register(si(t, Mr.MOUSE_UP, s => {
        s.button === 1 && s.preventDefault();
      }));
      let n,
        i = !1;
      this._register(new loe(t, {
        onDragStart: s => {
          i = this.onGroupDragStart(s, t);
        },
        onDrag: s => {
          n = s;
        },
        onDragEnter: s => {
          if (t.classList.add("scroll"), s.target !== t) {
            this.updateDropBlockedFeedback(t, !1);
            return;
          }
          if (!this.isSupportedDropTransfer(s)) {
            s.dataTransfer && (s.dataTransfer.dropEffect = "none");
            const o = this.isDropBlockedForChatEditorGroup(s);
            this.updateDropBlockedFeedback(t, o);
            return;
          }
          this.editorTransfer.hasData(TR.prototype) || s.dataTransfer && (s.dataTransfer.dropEffect = "copy"), this.updateDropFeedback(t, !0, s), this.updateDropBlockedFeedback(t, !1);
        },
        onDragOver: s => {
          this.updateDropBlockedFeedback(t, !this.isSupportedDropTransfer(s) && this.isDropBlockedForChatEditorGroup(s));
        },
        onDragLeave: s => {
          this.updateDropFeedback(t, !1, s), this.updateDropBlockedFeedback(t, !1), t.classList.remove("scroll");
        },
        onDragEnd: s => {
          this.updateDropFeedback(t, !1, s), this.updateDropBlockedFeedback(t, !1), t.classList.remove("scroll"), this.onGroupDragEnd(s, n, t, i);
        },
        onDrop: s => {
          if (this.updateDropFeedback(t, !1, s), this.updateDropBlockedFeedback(t, !1), t.classList.remove("scroll"), s.target === t) {
            const o = this.groupTransfer.hasData(e9.prototype);
            this.onDrop(s, o ? this.groupView.count : this.tabsModel.count, t);
          }
        }
      })), this._register(si(t, Mr.MOUSE_WHEEL, s => {
        const o = this.groupView.activeEditor;
        if (!o || this.groupView.count < 2) return;
        if (this.groupsView.partOptions.scrollToSwitchTabs === !0) {
          if (s.shiftKey) return;
        } else if (!s.shiftKey) return;
        const a = Date.now();
        if (a - this.lastMouseWheelEventTime < yq.MOUSE_WHEEL_EVENT_THRESHOLD - 2 * (Math.abs(s.deltaX) + Math.abs(s.deltaY))) return;
        this.lastMouseWheelEventTime = a;
        let l;
        if (s.deltaX + s.deltaY < -yq.MOUSE_WHEEL_DISTANCE_THRESHOLD) l = -1;else if (s.deltaX + s.deltaY > yq.MOUSE_WHEEL_DISTANCE_THRESHOLD) l = 1;else return;
        const c = this.groupView.getEditorByIndex(this.groupView.getIndexOfEditor(o) + l);
        c && (this.groupView.openEditor(c), Md.stop(s, !0));
      }));
      const r = s => {
        Md.stop(s);
        let o = t;
        Wte(s) && (o = new rT(Qr(this.parent), s)), this.contextMenuService.showContextMenu({
          getAnchor: () => o,
          menuId: Nt.EditorTabsBarContext,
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
      this._register(si(t, m1.Contextmenu, s => r(s))), this._register(si(t, Mr.CONTEXT_MENU, s => r(s)));
    }
    doHandleDecorationsChange() {
      this.layout(this.dimensions);
    }
    updateEditorActionsToolbar() {
      this._store.isDisposed || (super.updateEditorActionsToolbar(), this.layout(this.dimensions));
    }
    openEditor(t, e) {
      const n = this.handleOpenedEditors();
      return e?.focusTabControl && this.withTab(t, (i, r, s) => s.focus()), n;
    }
    openEditors(t) {
      return this.handleOpenedEditors();
    }
    handleOpenedEditors() {
      this.updateTabsControlVisibility(), this.updateSingleTabClass();
      const [t, e] = wke(this.tabsContainer, this.tabsScrollbar),
        n = this.getTabChildrenOffset();
      for (let o = t.children.length - n; o < this.tabsModel.count; o++) t.appendChild(this.createTab(o, t, e));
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
    equalsEditorInputLabel(t, e) {
      return t === e ? !0 : !t || !e ? !1 : t.name === e.name && t.description === e.description && t.forceDescription === e.forceDescription && t.title === e.title && t.ariaLabel === e.ariaLabel;
    }
    beforeCloseEditor(t) {
      if (this.isMouseOverTabs && this.groupsView.partOptions.tabSizing === "fixed") {
        const e = this.tabsModel.isLast(t);
        this.updateTabsFixedWidth(!e);
      }
    }
    closeEditor(t) {
      this.handleClosedEditors();
    }
    closeEditors(t) {
      this.handleClosedEditors();
    }
    handleClosedEditors() {
      if (this.updateSingleTabClass(), this.tabsModel.count) {
        const t = Pd(this.tabsContainer),
          e = this.getTabChildrenOffset();
        for (; t.children.length - e > this.tabsModel.count;) {
          const n = t.children.length - e - 1;
          this.getTabAtIndex(n)?.remove(), this.tabDisposables.deleteAndDispose(n);
        }
        this.computeTabLabels(), this.redraw({
          forceRevealActiveTab: !0
        });
      } else this.tabsContainer && ay(this.tabsContainer), this.tabDisposables.clearAndDisposeAll(), this.tabResourceLabels.clear(), this.tabLabels = [], this.activeTabLabel = void 0, this.tabActionBars = [], this.clearEditorActionsToolbar(), this.updateTabsControlVisibility();
    }
    moveEditor(t, e, n) {
      const i = this.tabLabels[e];
      this.tabLabels.splice(e, 1), this.tabLabels.splice(n, 0, i), this.forEachTab((r, s, o, a, l, c) => {
        this.redrawTab(r, s, o, a, l, c);
      }, Math.min(e, n), Math.max(e, n)), this.layout(this.dimensions, {
        forceRevealActiveTab: !0
      });
    }
    pinEditor(t) {
      this.withTab(t, (e, n, i, r, s) => this.redrawTabLabel(e, n, i, r, s));
    }
    stickEditor(t) {
      this.doHandleStickyEditorChange(t);
    }
    unstickEditor(t) {
      this.doHandleStickyEditorChange(t);
    }
    doHandleStickyEditorChange(t) {
      this.withTab(t, (e, n, i, r, s, o) => this.redrawTab(e, n, i, r, s, o)), this.forEachTab((e, n, i, r, s) => {
        this.redrawTabBorders(n, i);
      }), this.layout(this.dimensions, {
        forceRevealActiveTab: !0
      });
    }
    setActive(t) {
      this.forEachTab((e, n, i, r, s, o) => {
        this.redrawTabSelectedActiveAndDirty(t, e, i, o);
      }), this.updateEditorActionsToolbar(), this.layout(this.dimensions, {
        forceRevealActiveTab: !0
      });
    }
    updateEditorSelections() {
      this.forEachTab((t, e, n, i, r, s) => {
        this.redrawTabSelectedActiveAndDirty(this.groupsView.activeGroup === this.groupView, t, n, s);
      });
    }
    updateEditorLabel(t) {
      this.updateEditorLabelScheduler.schedule();
    }
    doUpdateEditorLabels() {
      this.computeTabLabels(), this.forEachTab((t, e, n, i, r) => {
        this.redrawTabLabel(t, e, n, i, r);
      }), this.layout(this.dimensions);
    }
    updateEditorDirty(t) {
      this.withTab(t, (e, n, i, r, s, o) => this.redrawTabSelectedActiveAndDirty(this.groupsView.activeGroup === this.groupView, e, i, o));
    }
    updateOptions(t, e) {
      super.updateOptions(t, e), t.labelFormat !== e.labelFormat && this.computeTabLabels(), t.titleScrollbarSizing !== e.titleScrollbarSizing && this.updateTabsScrollbarSizing(), t.alwaysShowEditorActions !== e.alwaysShowEditorActions && this.updateEditorActionsToolbar(), (t.tabSizingFixedMinWidth !== e.tabSizingFixedMinWidth || t.tabSizingFixedMaxWidth !== e.tabSizingFixedMaxWidth || t.tabSizing !== e.tabSizing) && this.updateTabSizing(!0), (t.labelFormat !== e.labelFormat || t.tabActionLocation !== e.tabActionLocation || t.tabActionCloseVisibility !== e.tabActionCloseVisibility || t.tabActionUnpinVisibility !== e.tabActionUnpinVisibility || t.tabSizing !== e.tabSizing || t.pinnedTabSizing !== e.pinnedTabSizing || t.showIcons !== e.showIcons || t.hasIcons !== e.hasIcons || t.highlightModifiedTabs !== e.highlightModifiedTabs || t.wrapTabs !== e.wrapTabs || !Jh(t.decorations, e.decorations)) && this.redraw(), (t.wrapTabs !== e.wrapTabs || t.editorActionsLocation !== e.editorActionsLocation) && this.updateTabsContainerBorderRight();
    }
    updateStyles() {
      this.redraw();
    }
    forEachTab(t, e, n) {
      this.tabsModel.getEditors(1).forEach((i, r) => {
        typeof e == "number" && e > r || typeof n == "number" && n < r || this.doWithTab(r, i, t);
      });
    }
    withTab(t, e) {
      this.doWithTab(this.tabsModel.indexOf(t), t, e);
    }
    doWithTab(t, e, n) {
      const i = Pd(this.tabsContainer),
        r = this.getTabChildrenOffset(),
        s = i.children[t + r];
      if (!this.tabResourceLabels) return;
      const o = this.tabResourceLabels.get(t),
        a = this.tabLabels[t],
        l = this.tabActionBars[t];
      s && o && a && n(e, t, s, o, a, l);
    }
    createTab(t, e, n) {
      const i = wi(".tab", {
        draggable: !0,
        role: "tab"
      });
      this._register(dM.addTarget(i));
      const r = wi(".tab-border-top-container");
      i.appendChild(r);
      const s = this.tabResourceLabels.create(i, {
          hoverTargetOverride: i,
          supportIcons: !0,
          supportDescriptionHighlights: !0
        }),
        o = wi(".tab-actions");
      i.appendChild(o);
      const a = this,
        l = new f$c({
          groupId: this.groupView.id,
          get editorIndex() {
            return a.toEditorIndex(t);
          }
        }),
        c = new cR(o, {
          ariaLabel: D(3778, null),
          actionRunner: l
        }),
        u = c.onWillRun(g => {
          g.action.id === this.closeEditorAction.id && this.blockRevealActiveTabOnce();
        }),
        d = bS(l, c, u, On(LPo(this.tabActionBars, c))),
        h = wi(".tab-fade-hider");
      i.appendChild(h);
      const p = wi(".tab-border-bottom-container");
      i.appendChild(p);
      const f = this.registerTabListeners(i, t, e, n);
      return this.tabDisposables.set(t, bS(f, d, l, s)), i;
    }
    toEditorIndex(t) {
      const e = Pd(this.tabsModel.getEditorByIndex(t));
      return this.groupView.getIndexOfEditor(e);
    }
    registerTabListeners(t, e, n, i) {
      const r = new Pt(),
        s = async (c, u) => {
          if (t.blur(), Wte(c) && (c.button !== 0 || vr && c.ctrlKey)) {
            c.button === 1 && c.preventDefault();
            return;
          }
          if (this.originatesFromTabActionBar(c)) return;
          const d = this.tabsModel.getEditorByIndex(e);
          if (d) if (c.shiftKey) {
            let h;
            if (this.lastSingleSelectSelectedEditor && this.tabsModel.isSelected(this.lastSingleSelectSelectedEditor)) h = this.lastSingleSelectSelectedEditor;else {
              const p = Pd(this.groupView.activeEditor);
              this.lastSingleSelectSelectedEditor = p, h = p;
            }
            await this.selectEditorsBetween(d, h);
          } else if (c.ctrlKey && !vr || c.metaKey && vr) this.tabsModel.isSelected(d) ? await this.unselectEditor(d) : (await this.selectEditor(d), this.lastSingleSelectSelectedEditor = d);else {
            !this.tabsModel.isPinned(d) && MTe(d.typeId) && this.groupView.pinEditor(d);
            const h = this.tabsModel.isSelected(d) ? this.groupView.selectedEditors.filter(p => !p.matches(d)) : [];
            await this.groupView.openEditor(d, {
              preserveFocus: u,
              activation: MZ.ACTIVATE
            }, {
              inactiveSelection: h,
              focusTabControl: !0
            });
          }
        },
        o = c => {
          Md.stop(c);
          const u = this.tabsModel.getEditorByIndex(e);
          u && this.onTabContextMenu(u, c, t);
        };
      r.add(si(t, Mr.MOUSE_DOWN, c => s(c, !1))), r.add(si(t, m1.Tap, c => s(c, !0))), r.add(si(t, m1.Change, c => {
        i.setScrollPosition({
          scrollLeft: i.getScrollPosition().scrollLeft - c.translationX
        });
      })), r.add(si(t, Mr.MOUSE_UP, async c => {
        if (Md.stop(c), t.blur(), Wte(c) && (c.button !== 0 || vr && c.ctrlKey) || this.originatesFromTabActionBar(c)) return;
        !(c.ctrlKey && !vr || c.metaKey && vr) && !c.shiftKey && this.groupView.selectedEditors.length > 1 && (await this.unselectAllEditors());
      })), r.add(si(t, Mr.AUXCLICK, c => {
        if (c.button === 1) {
          Md.stop(c, !0);
          const u = this.tabsModel.getEditorByIndex(e);
          if (u) {
            if (vfh(this.tabsModel, u, vMr.MOUSE, this.groupsView.partOptions)) return;
            this.blockRevealActiveTabOnce(), this.closeEditorAction.run({
              groupId: this.groupView.id,
              editorIndex: this.groupView.getIndexOfEditor(u)
            });
          }
        }
      })), r.add(si(t, Mr.MOUSE_ENTER, () => {
        const c = this.tabsModel.getEditorByIndex(e);
        c && MTe(c.typeId) && c.resource && this.composerDataService.preloadComposerHandle(c.resource.path);
      })), r.add(si(t, Mr.KEY_DOWN, c => {
        const u = new tv(c);
        u.shiftKey && u.keyCode === Xe.F10 && o(c);
      })), r.add(si(t, m1.Contextmenu, c => {
        o(c);
      })), r.add(si(t, Mr.KEY_UP, c => {
        const u = new tv(c);
        let d = !1;
        if (u.equals(Xe.Enter) || u.equals(Xe.Space)) {
          d = !0;
          const h = this.tabsModel.getEditorByIndex(e);
          h && this.groupView.openEditor(h);
        } else if ([Xe.LeftArrow, Xe.RightArrow, Xe.UpArrow, Xe.DownArrow, Xe.Home, Xe.End].some(h => u.equals(h))) {
          let h = this.toEditorIndex(e);
          u.equals(Xe.LeftArrow) || u.equals(Xe.UpArrow) ? h = h - 1 : u.equals(Xe.RightArrow) || u.equals(Xe.DownArrow) ? h = h + 1 : u.equals(Xe.Home) ? h = 0 : h = this.groupView.count - 1;
          const p = this.groupView.getEditorByIndex(h);
          p && (d = !0, this.groupView.openEditor(p, {
            preserveFocus: !0
          }, {
            focusTabControl: !0
          }));
        }
        d && Md.stop(c, !0), i.setScrollPosition({
          scrollLeft: n.scrollLeft
        });
      }));
      for (const c of [m1.Tap, Mr.DBLCLICK]) r.add(si(t, c, u => {
        if (c === Mr.DBLCLICK) Md.stop(u);else if (u.tapCount !== 2) return;
        const d = this.tabsModel.getEditorByIndex(e),
          h = this.isInChatOnlyEditorGroup();
        if (d && this.tabsModel.isPinned(d)) {
          if (h) {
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
        } else this.groupView.pinEditor(d);
      }, c === Mr.DBLCLICK));
      r.add(si(t, Mr.CONTEXT_MENU, c => {
        Md.stop(c, !0);
        const u = this.tabsModel.getEditorByIndex(e);
        u && this.onTabContextMenu(u, c, t);
      }, !0));
      let a,
        l = !1;
      return r.add(new loe(t, {
        onDragStart: c => {
          const u = this.tabsModel.getEditorByIndex(e);
          if (!u) return;
          l = this.isNewWindowOperation(c);
          const d = this.groupView.selectedEditors;
          if (this.editorTransfer.setData(d.map(h => new TR({
            editor: h,
            groupId: this.groupView.id
          })), TR.prototype), c.dataTransfer) if (c.dataTransfer.effectAllowed = "copyMove", d.length > 1) {
            const h = `${u.getName()} + ${d.length - 1}`;
            bbn(c, t, h);
          } else c.dataTransfer.setDragImage(t, 0, 0);
          this.doFillResourceDataTransfers(d, c, l), sT(Qr(this.parent), () => this.updateDropFeedback(t, !1, c, e));
        },
        onDrag: c => {
          a = c;
        },
        onDragEnter: c => {
          if (!this.isSupportedDropTransfer(c)) {
            c.dataTransfer && (c.dataTransfer.dropEffect = "none");
            const u = this.isDropBlockedForChatEditorGroup(c);
            this.updateDropBlockedFeedback(n, u);
            return;
          }
          this.editorTransfer.hasData(TR.prototype) || c.dataTransfer && (c.dataTransfer.dropEffect = "copy"), this.updateDropFeedback(t, !0, c, e), this.updateDropBlockedFeedback(n, !1);
        },
        onDragOver: (c, u) => {
          if (u >= yq.DRAG_OVER_OPEN_TAB_THRESHOLD) {
            const h = this.tabsModel.getEditorByIndex(e);
            h && this.tabsModel.activeEditor !== h && this.groupView.openEditor(h, {
              preserveFocus: !0
            });
          }
          const d = !this.isSupportedDropTransfer(c) && this.isDropBlockedForChatEditorGroup(c);
          this.updateDropBlockedFeedback(n, d), !d && this.updateDropFeedback(t, !0, c, e);
        },
        onDragLeave: c => {
          this.updateDropFeedback(t, !1, c, e), this.updateDropBlockedFeedback(n, !1);
        },
        onDragEnd: async c => {
          this.updateDropFeedback(t, !1, c, e), this.updateDropBlockedFeedback(n, !1);
          const u = this.editorTransfer.getData(TR.prototype);
          if (this.editorTransfer.clearData(TR.prototype), !l || aJf() || !u || u.length === 0) return;
          const d = await this.maybeCreateAuxiliaryEditorPartAt(c, t);
          if (!d) return;
          const h = d.activeGroup,
            p = vvs(this.groupView, u.map(f => f.identifier.editor));
          this.isMoveOperation(a ?? c, h.id, u[0].identifier.editor) ? this.groupView.moveEditors(p, h) : this.groupView.copyEditors(p, h), h.focus();
        },
        onDrop: c => {
          this.updateDropFeedback(t, !1, c, e), this.updateDropBlockedFeedback(n, !1);
          let u = e;
          this.getTabDragOverLocation(c, t) === "right" && u++, this.onDrop(c, u, n);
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
    isSupportedDropTransfer(t) {
      if (!!this.groupsView.groupOnlyContainsComposerEditors?.(this.groupView)) {
        const n = this.groupTransfer.hasData(e9.prototype) ? this.groupTransfer.getData(e9.prototype) : void 0;
        let i = !1;
        if (Array.isArray(n) && n.length > 0) {
          const r = this.editorPartsView.getGroup(n[0].identifier);
          i = !!r && !!this.groupsView.groupOnlyContainsComposerEditors?.(r);
        }
        if (!kye() && !Y9e() && !i) return !1;
      }
      if (this.groupTransfer.hasData(e9.prototype)) {
        const n = this.groupTransfer.getData(e9.prototype);
        return !(Array.isArray(n) && n.length > 0 && n[0].identifier === this.groupView.id);
      }
      return !!(this.editorTransfer.hasData(TR.prototype) || kye() || t.dataTransfer && t.dataTransfer.types.length > 0);
    }
    isDropBlockedForChatEditorGroup(t) {
      if (!this.editorGroupsService.getPart(this.groupView).isChatOnlyEditorPart || kye() || Y9e()) return !1;
      const n = this.groupTransfer.hasData(e9.prototype) ? this.groupTransfer.getData(e9.prototype) : void 0;
      if (Array.isArray(n) && n.length > 0) {
        const i = this.editorPartsView.getGroup(n[0].identifier);
        if (!!i && !!this.groupsView.groupOnlyContainsComposerEditors?.(i)) return !1;
      }
      return this.editorTransfer.hasData(TR.prototype) || this.groupTransfer.hasData(e9.prototype) || t.dataTransfer !== null && t.dataTransfer.types.length > 0;
    }
    updateDropBlockedFeedback(t, e) {
      t.classList.toggle("drop-blocked", e);
    }
    async redirectDropToMainPart(t) {
      const n = this.editorGroupsService.mainPart.getGroups(1).find(i => i.count > 0) || this.editorGroupsService.mainPart.activeGroup;
      if (this.editorTransfer.hasData(TR.prototype)) {
        const i = this.editorTransfer.getData(TR.prototype);
        if (Array.isArray(i) && i.length > 0) {
          const r = this.editorPartsView.getGroup(i[0].identifier.groupId);
          if (r) for (const s of i) {
            const o = s.identifier.editor;
            r.id === s.identifier.groupId && (this.isMoveOperation(t, s.identifier.groupId, o) ? r.moveEditor(o, n, {
              pinned: !0
            }) : r.copyEditor(o, n, {
              pinned: !0
            }));
          }
        }
        n.focus(), this.editorTransfer.clearData(TR.prototype);
        return;
      }
      if (this.groupTransfer.hasData(e9.prototype)) {
        const i = this.groupTransfer.getData(e9.prototype);
        if (Array.isArray(i) && i.length > 0) {
          const r = this.editorPartsView.getGroup(i[0].identifier);
          if (r) {
            const s = {};
            this.isMoveOperation(t, r.id) || (s.mode = 0), this.editorGroupsService.mainPart.mergeGroup(r, n, s);
          }
        }
        n.focus(), this.groupTransfer.clearData(e9.prototype);
        return;
      }
      t.dataTransfer && t.dataTransfer.types.length > 0 && this.instantiationService.createInstance(OMn, {
        allowWorkspaceOpen: !1
      }).handleDrop(t, Qr(this.parent), () => n, () => n.focus(), {
        pinned: !0
      });
    }
    updateDropFeedback(t, e, n, i) {
      const r = typeof i == "number";
      let s;
      e ? r ? s = this.computeDropTarget(n, i, t) : s = {
        leftElement: t.lastElementChild,
        rightElement: void 0
      } : s = void 0, this.updateDropTarget(s);
    }
    updateDropTarget(t) {
      const e = this.dropTarget;
      if (e === t || e && t && e.leftElement === t.leftElement && e.rightElement === t.rightElement) return;
      const n = "drop-target-left",
        i = "drop-target-right";
      e && (e.leftElement?.classList.remove(n), e.rightElement?.classList.remove(i)), t && (t.leftElement?.classList.add(n), t.rightElement?.classList.add(i)), this.dropTarget = t;
    }
    getTabDragOverLocation(t, e) {
      const n = e.getBoundingClientRect();
      return t.clientX - n.left <= n.width / 2 ? "left" : "right";
    }
    computeDropTarget(t, e, n) {
      const i = this.getTabDragOverLocation(t, n) === "left",
        r = e === this.tabsModel.count - 1;
      if (i && e === 0) return {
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
    async selectEditor(t) {
      this.groupView.isActive(t) || (await this.groupView.setSelection(t, this.groupView.selectedEditors));
    }
    async selectEditorsBetween(t, e) {
      const n = this.groupView.getIndexOfEditor(t);
      if (n === -1) throw new Ph();
      const i = this.groupView.getIndexOfEditor(e);
      if (i === -1) throw new Ph();
      let r = this.groupView.selectedEditors,
        s = i;
      for (; s >= 0 && s <= this.groupView.count - 1;) {
        s = i < n ? s - 1 : s + 1;
        const u = this.groupView.getEditorByIndex(s);
        if (!u || !this.groupView.isSelected(u)) break;
        r = r.filter(d => !d.matches(u));
      }
      const o = i < n ? i : n,
        a = i < n ? n : i,
        l = this.groupView.getEditors(1).slice(o, a + 1);
      for (const u of l) this.groupView.isSelected(u) || r.push(u);
      const c = r.filter(u => !u.matches(t));
      await this.groupView.setSelection(t, c);
    }
    async unselectEditor(t) {
      const e = this.groupView.isActive(t);
      if (e && this.groupView.selectedEditors.length === 1) return;
      let n = Pd(this.groupView.activeEditor);
      if (e) {
        const r = this.groupView.getEditors(0);
        for (let s = 1; s < r.length; s++) {
          const o = r[s];
          if (this.groupView.isSelected(o)) {
            n = o;
            break;
          }
        }
      }
      const i = this.groupView.selectedEditors.filter(r => !r.matches(t) && !r.matches(n));
      await this.groupView.setSelection(n, i);
    }