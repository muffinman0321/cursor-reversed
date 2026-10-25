async unselectAllEditors() {
      if (this.groupView.selectedEditors.length > 1) {
        const e = al(this.groupView.activeEditor);
        await this.groupView.setSelection(e, []);
      }
    }
    computeTabLabels() {
      const {
          labelFormat: e
        } = this.groupsView.partOptions,
        {
          verbosity: t,
          shortenDuplicates: n
        } = this.getLabelConfigFlags(e),
        i = [];
      let r = -1;
      this.tabsModel.getEditors(1).forEach((s, o) => {
        const a = Cd.getOriginalUri(s, {
            supportSideBySide: Qd.PRIMARY
          }),
          c = a ? NEe(a) : !1,
          l = s.getName();
        i.push({
          editor: s,
          name: l,
          description: s.getDescription(t),
          forceDescription: s.hasCapability(64),
          title: s.getTitle(2),
          ariaLabel: rlr(s, o, this.groupView, this.editorPartsView.count)
        }), s === this.tabsModel.activeEditor && (r = o);
      }), n && this.shortenTabLabels(i), this.tabLabels = i, this.activeTabLabel = i[r];
    }
    shortenTabLabels(e) {
      const t = new Map();
      for (const n of e) typeof n.description == "string" ? qmt(t, n.name, []).push(n) : n.description = "";
      for (const [, n] of t) {
        if (n.length === 1 && !n[0].forceDescription) {
          n[0].description = "";
          continue;
        }
        const i = new Map();
        for (const a of n) qmt(i, a.description, []).push(a);
        let r = !1;
        for (const [, a] of i) if (!r && a.length > 1) {
          const [c, ...l] = a.map(({
            editor: u
          }) => u.getDescription(2));
          r = l.some(u => u !== c);
        }
        if (r) {
          i.clear();
          for (const a of n) a.description = a.editor.getDescription(2), qmt(i, a.description, []).push(a);
        }
        const s = [];
        for (const [a] of i) s.push(a);
        if (s.length === 1) {
          for (const a of i.get(s[0]) || []) a.forceDescription || (a.description = "");
          continue;
        }
        const o = FXs(s, this.path.sep);
        s.forEach((a, c) => {
          for (const l of i.get(a) || []) l.description = o[c];
        });
      }
    }
    getLabelConfigFlags(e) {
      switch (e) {
        case "short":
          return {
            verbosity: 0,
            shortenDuplicates: !1
          };
        case "medium":
          return {
            verbosity: 1,
            shortenDuplicates: !1
          };
        case "long":
          return {
            verbosity: 2,
            shortenDuplicates: !1
          };
        default:
          return {
            verbosity: 1,
            shortenDuplicates: !0
          };
      }
    }
    redraw(e) {
      if (this.tabsAndActionsContainer) {
        let t = this.getColor(jip);
        !t && ase(this.theme.type) && (t = this.getColor(k8n) || this.getColor(hc)), t ? (this.tabsAndActionsContainer.classList.add("tabs-border-bottom"), this.tabsAndActionsContainer.style.setProperty("--tabs-border-bottom-color", t.toString())) : (this.tabsAndActionsContainer.classList.remove("tabs-border-bottom"), this.tabsAndActionsContainer.style.removeProperty("--tabs-border-bottom-color"));
      }
      this.forEachTab((t, n, i, r, s, o) => {
        this.redrawTab(t, n, i, r, s, o);
      }), this.updateEditorActionsToolbar(), this.layout(this.dimensions, e);
    }
    redrawTab(e, t, n, i, r, s) {
      const o = this.tabsModel.isSticky(t),
        a = this.groupsView.partOptions;
      this.redrawTabLabel(e, t, n, i, r);
      const c = o && a.tabActionUnpinVisibility,
        l = !c && a.tabActionCloseVisibility,
        u = c || l;
      let h;
      u ? h = c ? this.unpinEditorAction : this.closeEditorAction : h = o ? this.unpinEditorAction : this.closeEditorAction, s.hasAction(h) || (s.isEmpty() || s.clear(), s.push(h, {
        icon: !0,
        label: !1,
        keybinding: this.getKeybindingLabel(h)
      })), n.classList.toggle("pinned-action-off", o && !c), n.classList.toggle("close-action-off", !c && !l);
      for (const g of ["left", "right"]) n.classList.toggle(`tab-actions-${g}`, u && a.tabActionLocation === g);
      const p = o && a.pinnedTabSizing === "shrink" ? "shrink" : a.tabSizing;
      for (const g of ["fit", "shrink", "fixed"]) n.classList.toggle(`sizing-${g}`, p === g);
      n.classList.toggle("has-icon", a.showIcons && a.hasIcons), n.classList.toggle("sticky", o);
      for (const g of ["normal", "compact", "shrink"]) n.classList.toggle(`sticky-${g}`, o && a.pinnedTabSizing === g);
      if (!a.wrapTabs && o && a.pinnedTabSizing !== "normal") {
        let g = 0;
        switch (a.pinnedTabSizing) {
          case "compact":
            g = j4.TAB_WIDTH.compact;
            break;
          case "shrink":
            g = j4.TAB_WIDTH.shrink;
            break;
        }
        n.style.left = `${t * g}px`;
      } else n.style.left = "auto";
      this.redrawTabBorders(t, n), this.redrawTabSelectedActiveAndDirty(this.groupsView.activeGroup === this.groupView, e, n, s);
    }
    redrawTabLabel(e, t, n, i, r) {
      const s = this.groupsView.partOptions;
      let o,
        a = !1,
        c = !!s.decorations?.badges;
      const l = !!s.decorations?.colors;
      let u;
      const h = Cd.getOriginalUri(e, {
          supportSideBySide: Qd.PRIMARY
        }),
        p = h ? NEe(h) : !1;
      s.pinnedTabSizing === "compact" && this.tabsModel.isSticky(t) ? (o = s.showIcons && s.hasIcons ? "" : r.name?.charAt(0).toUpperCase(), u = "", a = !0, c = !1) : (o = r.name, u = p ? "$(git-branch)" : r.description || ""), r.ariaLabel && (n.setAttribute("aria-label", r.ariaLabel), n.setAttribute("aria-description", ""));
      let g = e.getIcon(),
        f;
      if (gj_(e)) {
        const x = e.getFaviconUri();
        x && (g = x);
      }
      Ft.isThemeIcon(g) && g.id === bjn.id && (g = void 0, f = this.tabSpinnerElements.get(n), f || (f = x2y(), this.tabSpinnerElements.set(n, f)));
      const v = e.getLabelExtraClasses(),
        b = v.includes("composer-empty-chat"),
        y = Rpe(e.typeId),
        w = s.showIcons === !1 || y && !g && !f;
      i.setResource({
        name: o,
        description: u,
        resource: Cd.getOriginalUri(e, {
          supportSideBySide: Qd.BOTH
        })
      }, {
        title: b ? "" : this.getHoverTitle(e),
        extraClasses: id(["tab-label", c ? "tab-label-has-badge" : void 0, Rpe(e.typeId) ? "composer-tab-label" : void 0, p ? "worktree-tab-label" : void 0].concat(v)),
        italic: !this.tabsModel.isPinned(e),
        forceLabel: a,
        fileDecorations: {
          colors: l,
          badges: c
        },
        icon: g,
        iconElement: f,
        hideIcon: w
      }), n.classList.toggle("icon-hidden", w);
      const E = Cd.getOriginalUri(e, {
        supportSideBySide: Qd.PRIMARY
      });
      E ? n.setAttribute("data-resource-name", _D(E)) : n.removeAttribute("data-resource-name");
    }
    redrawTabSelectedActiveAndDirty(e, t, n, i) {
      const r = this.tabsModel.isActive(t),
        s = this.doRedrawTabDirty(e, r, t, n);
      this.doRedrawTabActive(e, !s, t, n, i);
    }
    doRedrawTabActive(e, t, n, i, r) {
      const s = this.tabsModel.isActive(n),
        o = this.tabsModel.isSelected(n);
      if (i.classList.toggle("active", s), i.classList.toggle("selected", o), i.setAttribute("aria-selected", s ? "true" : "false"), i.tabIndex = s ? 0 : -1, r.setFocusable(s), s) {
        const c = this.getColor(e ? w8n : Fip);
        i.classList.toggle("tab-border-bottom", !!c), i.style.setProperty("--tab-border-bottom-color", c ?? "");
      }
      let a = null;
      t && (s && (a = this.getColor(e ? C8n : Bip)), a === null && o && (a = this.getColor(Uip))), i.classList.toggle("tab-border-top", !!a), i.style.setProperty("--tab-border-top-color", a ?? "");
    }
    doRedrawTabDirty(e, t, n, i) {
      let r = !1;
      if (n.isDirty() && !n.isSaving()) {
        if (i.classList.add("dirty"), this.groupsView.partOptions.highlightModifiedTabs) {
          let s;
          e && t ? s = this.getColor(LXt) : e && !t ? s = this.getColor(kur) : !e && t ? s = this.getColor(Hip) : s = this.getColor(Wip), s && (r = !0, i.classList.add("dirty-border-top"), i.style.setProperty("--tab-dirty-border-top-color", s));
        } else i.classList.remove("dirty-border-top"), i.style.removeProperty("--tab-dirty-border-top-color");
      } else i.classList.remove("dirty", "dirty-border-top"), i.style.removeProperty("--tab-dirty-border-top-color");
      return r;
    }
    redrawTabBorders(e, t) {
      const i = this.tabsModel.isSticky(e) && this.tabsModel.stickyCount === e + 1,
        r = this.tabsModel.stickyCount !== this.tabsModel.count,
        s = this.tabsModel.getEditorByIndex(e),
        o = s ? Cd.getOriginalUri(s, {
          supportSideBySide: Qd.PRIMARY
        }) : void 0,
        a = o ? NEe(o) : !1,
        c = s ? this.tabsModel.isActive(s) : !1,
        l = this.tabsModel.activeEditor,
        u = l ? Cd.getOriginalUri(l, {
          supportSideBySide: Qd.PRIMARY
        }) : void 0,
        h = u ? NEe(u) : !1,
        p = (i && r ? this.getColor(Oip) : void 0) || this.getColor(k8n) || this.getColor(hc);
      t.style.borderRight = p ? `1px solid ${p}` : "";
      const g = this.getColor(M6o);
      a && c && g ? (t.style.borderRight = `1px solid ${g}`, t.style.borderLeft = `1px solid ${g}`, t.style.borderTop = `1px solid ${g}`) : (t.style.outline = this.getColor(qb) ? `1px solid ${this.getColor(qb)}` : "", t.style.outlineOffset = "", t.style.borderTop = "", t.style.borderLeft = ""), h && !c && g ? t.style.borderBottom = `1px solid ${g}` : t.style.borderBottom = "", this.isInsideAuxiliaryBar() && !t.nextElementSibling && (t.style.borderRight = "");
    }
    prepareEditorActions(e, t) {
      if (this.groupsView.activeGroup === this.groupView) return e;
      {
        const i = [FEt, ...eXs];
        return {
          primary: this.groupsView.partOptions.alwaysShowEditorActions ? e.primary : e.primary.filter(r => i.includes(r.id)),
          secondary: e.secondary
        };
      }
    }
    getHeight() {
      return this.dimensions.used ? this.dimensions.used.height : this.computeHeight();
    }
    computeHeight() {
      let e;
      return this.visible ? this.groupsView.partOptions.wrapTabs && this.tabsAndActionsContainer?.classList.contains("wrapping") ? e = this.tabsAndActionsContainer.offsetHeight : e = this.tabHeight : e = 0, e;
    }
    layout(e, t) {
      if (e && this.dimensions && Object.assign(this.dimensions, e), this.visible && this.layoutScheduler) {
        if (!this.layoutScheduler.value) {
          const i = E_(Ii(this.parent), () => {
            this.dimensions && this.layoutScheduler && (this.doLayout(this.dimensions, this.layoutScheduler.value?.options), this.layoutScheduler.clear());
          });
          this.layoutScheduler.value = {
            options: t,
            dispose: () => i.dispose()
          };
        }
        const n = this.layoutScheduler.value;
        t?.forceRevealActiveTab && n && (n.options = {
          ...n.options,
          forceRevealActiveTab: !0
        });
      }
      return this.dimensions && !this.dimensions.used && e?.container && (this.dimensions.used = new Pc(e.container.width, this.computeHeight())), this.dimensions?.used ?? new Pc(0, 0);
    }
    doLayout(e, t) {
      e.container !== Pc.None && e.available !== Pc.None && this.doLayoutTabs(e, t);
      const n = this.dimensions.used,
        i = this.dimensions.used = new Pc(e.container.width, this.computeHeight());
      n && n.height !== i.height && this.groupView.relayout();
    }
    doLayoutTabs(e, t) {
      this.doLayoutTabsWrapping(e) || this.doLayoutTabsNonWrapping(t);
    }
    doLayoutTabsWrapping(e) {
      const [t, n, i, r] = Qle(this.tabsAndActionsContainer, this.tabsContainer, this.editorActionsToolbarContainer, this.tabsScrollbar),
        s = t.classList.contains("wrapping");
      let o = s;
      const a = this.leftActionsContainer,
        c = l => {
          const u = o;
          o = l, t.classList.toggle("wrapping", o), a && u !== o && (o ? n.prepend(a) : t.prepend(a)), n.style.setProperty("--last-tab-margin-right", o ? `${i.offsetWidth}px` : "0");
          for (const h of n.children) h.classList.contains("tab") && h.classList.remove("last-in-row");
        };
      if (this.groupsView.partOptions.wrapTabs) {
        const l = n.offsetWidth,
          u = n.scrollWidth,
          h = this.tabsModel.count > 1,
          p = () => {
            const g = this.getLastTab();
            return g ? !(g.offsetWidth + i.offsetWidth - e.available.width > 1) : !0;
          };
        h && u > l && p() && c(!0), o && (!h || n.offsetHeight > e.available.height || u <= l && n.offsetHeight === this.tabHeight || !p() ? c(!1) : c(!0));
      } else s && c(!1);
      if (o !== s && this.updateTabsContainerBorderRight(), o && !s) {
        const l = n.offsetWidth;
        r.setScrollDimensions({
          width: l,
          scrollWidth: l
        });
      }
      if (o) {
        const l = new Map();
        let u, h;
        for (const p of n.children) {
          const g = p;
          if (!g.classList.contains("tab")) continue;
          const f = g.offsetTop;
          f !== u && (u = f, h && l.set(h, !0)), h = g, l.set(g, !1);
        }
        h && l.set(h, !0);
        for (const [p, g] of l) p.classList.toggle("last-in-row", g);
      }
      return o;
    }
    doLayoutTabsNonWrapping(e) {
      const [t, n] = Qle(this.tabsContainer, this.tabsScrollbar),
        i = t.offsetWidth,
        r = t.scrollWidth;
      let s = 0;
      if (this.tabsModel.stickyCount > 0) {
        let E = 0;
        switch (this.groupsView.partOptions.pinnedTabSizing) {
          case "compact":
            E = j4.TAB_WIDTH.compact;
            break;
          case "shrink":
            E = j4.TAB_WIDTH.shrink;
            break;
        }
        s = this.tabsModel.stickyCount * E;
      }
      const o = this.tabsModel.activeEditor ? this.getTabAndIndex(this.tabsModel.activeEditor) : void 0,
        [a, c] = o ?? [void 0, void 0];
      let l = this.groupsView.partOptions.pinnedTabSizing !== "normal" && typeof c == "number" && this.tabsModel.isSticky(c),
        u = i - s;
      this.tabsModel.stickyCount > 0 && u < j4.TAB_WIDTH.fit ? (t.classList.add("disable-sticky-tabs"), u = i, s = 0, l = !1) : t.classList.remove("disable-sticky-tabs");
      let h, p;
      !this.blockRevealActiveTab && a && (h = a.offsetLeft, p = a.offsetWidth);
      const {
        width: g,
        scrollWidth: f
      } = n.getScrollDimensions();
      n.setScrollDimensions({
        width: i,
        scrollWidth: r
      });
      const v = g !== i || f !== r;
      if (this.blockRevealActiveTab || typeof h != "number" || typeof p != "number" || l || !v && !e?.forceRevealActiveTab) {
        this.blockRevealActiveTab = !1;
        return;
      }
      const b = n.getScrollPosition().scrollLeft,
        y = p <= u,
        w = h - s;
      y && b + u < w + p ? n.setScrollPosition({
        scrollLeft: b + (w + p - (b + u))
      }) : (b > w || !y) && n.setScrollPosition({
        scrollLeft: w
      });
    }
    updateTabsControlVisibility() {
      al(this.tabsAndActionsContainer).classList.toggle("empty", !this.visible), !this.visible && this.dimensions && (this.dimensions.used = void 0);
    }
    get visible() {
      return this.tabsModel.count > 0;
    }
    getTabAndIndex(e) {
      const t = this.tabsModel.indexOf(e),
        n = this.getTabAtIndex(t);
      if (n) return [n, t];
    }
    getTabChildrenOffset() {
      return this.tabsContainer?.firstElementChild?.classList.contains("left-actions-container") ? 1 : 0;
    }
    getTabAtIndex(e) {
      if (e >= 0) {
        const t = al(this.tabsContainer),
          n = this.getTabChildrenOffset();
        return t.children[e + n];
      }
    }
    getLastTab() {
      return this.getTabAtIndex(this.tabsModel.count - 1);
    }
    blockRevealActiveTabOnce() {
      this.blockRevealActiveTab = !0;
    }
    originatesFromTabActionBar(e) {
      let t;
      return k6(e) ? t = e.target || e.srcElement : t = e.initialTarget, !!uue(t, "action-item", "tab");
    }
    async onDrop(e, t, n) {
      if (Xc.stop(e, !0), this.updateDropFeedback(n, !1, e, t), n.classList.remove("scroll"), this.isDropBlockedForChatEditorGroup(e)) {
        await this.redirectDropToMainPart(e);
        return;
      }
      let i = this.tabsModel instanceof Yzp ? t + this.groupView.stickyCount : t;
      const r = {
        sticky: this.tabsModel instanceof Kzp && this.tabsModel.stickyCount === i,
        index: i
      };
      if (this.groupTransfer.hasData(GF.prototype)) {
        const s = this.groupTransfer.getData(GF.prototype);
        if (Array.isArray(s) && s.length > 0) {
          const o = this.editorPartsView.getGroup(s[0].identifier);
          if (o) {
            const a = {
              index: i
            };
            this.isMoveOperation(e, o.id) || (a.mode = 0), this.trackChatDraggedToEditorIfNeeded(o.id, this.groupView.id, "editor_tabs"), this.groupsView.mergeGroup(o, this.groupView, a);
          }
          this.groupView.focus(), this.groupTransfer.clearData(GF.prototype);
        }
      } else if (this.editorTransfer.hasData(sI.prototype)) {
        const s = this.editorTransfer.getData(sI.prototype);
        if (Array.isArray(s) && s.length > 0) {
          const o = this.editorPartsView.getGroup(s[0].identifier.groupId);
          if (o) {
            this.trackChatDraggedToEditorIfNeeded(o.id, this.groupView.id, "editor_tabs");
            for (const a of s) {
              const c = a.identifier.editor;
              if (o.id !== a.identifier.groupId) continue;
              const l = o.getIndexOfEditor(c);
              o === this.groupView && l < i && i--, this.isMoveOperation(e, a.identifier.groupId, c) ? o.moveEditor(c, this.groupView, {
                ...r,
                index: i
              }) : o.copyEditor(c, this.groupView, {
                ...r,
                index: i
              }), i++;
            }
          }
        }
        this.groupView.focus(), this.editorTransfer.clearData(sI.prototype);
      } else if (this.treeItemsTransfer.hasData(Qye.prototype)) {
        const s = this.treeItemsTransfer.getData(Qye.prototype);
        if (Array.isArray(s) && s.length > 0) {
          const o = [];
          for (const a of s) {
            const c = await this.treeViewsDragAndDropService.removeDragOperationTransfer(a.identifier);
            if (c) {
              const l = await M2p(c);
              o.push(...l.map(u => ({
                ...u,
                options: {
                  ...u.options,
                  pinned: !0,
                  index: i
                }
              })));
            }
          }
          this.editorService.openEditors(o, this.groupView, {
            validateTrust: !0
          });
        }
        this.treeItemsTransfer.clearData(Qye.prototype);
      } else if (this.fgComposerTransfer.hasData(ame.prototype)) {
        const s = this.fgComposerTransfer.getData(ame.prototype);
        if (Array.isArray(s) && s.length > 0) {
          const o = s[0].composerId,
            a = this.getComposerEditorForId(o),
            c = a ? this.groupView.getIndexOfEditor(a) : -1;
          this.isChatGroup(this.groupView.id) || this.analyticsService.trackEvent("composer.drag_to_editor", {
            source: "pane",
            target: "editor_tabs"
          }), await this.composerService.handleOpenComposerEditor(o, {
            skipShowAndFocus: !1,
            openInNewTab: !0,
            targetGroup: this.groupView,
            createNewIfEmptyPane: !1
          }), this.moveComposerEditorToTargetIndex(o, i, c);
        }
        this.groupView.focus(), this.fgComposerTransfer.clearData(ame.prototype);
      } else if (this.bcTransfer.hasData(IOe.prototype)) {
        const s = this.bcTransfer.getData(IOe.prototype);
        if (Array.isArray(s) && s.length > 0) {
          const o = s[0].bcId,
            a = this.getComposerEditorIndices();
          await this.backgroundComposerService.openBackgroundComposerAsChat(o, {
            targetGroup: this.groupView
          });
          const c = this.getOpenedComposerIdFromActiveOrNew(a) ?? this.composerDataService.scanAllComposersForBackgroundAgentId(o);
          if (c) {
            const l = a.get(c) ?? -1;
            this.moveComposerEditorToTargetIndex(c, i, l);
          }
        }
        this.groupView.focus(), this.bcTransfer.clearData(IOe.prototype);
      } else this.instantiationService.createInstance(qIt, {
        allowWorkspaceOpen: !1
      }).handleDrop(e, Ii(this.parent), () => this.groupView, () => this.groupView.focus(), r);
    }
    getComposerEditorForId(e) {
      return this.groupView.editors.find(t => t.typeId === sN && t.resource?.path === e);
    }
    isChatGroup(e) {
      return this.chatEditorGroupService.getChatEditorGroupById(e) !== void 0;
    }
    trackChatDraggedToEditorIfNeeded(e, t, n) {
      this.isChatGroup(e) && !this.isChatGroup(t) && this.analyticsService.trackEvent("composer.drag_to_editor", {
        source: "chat_editor_group",
        target: n
      });
    }
    getComposerEditorIndices() {
      const e = new Map();
      for (const t of this.groupView.editors) {
        if (t.typeId !== sN) continue;
        const n = t.resource?.path;
        n !== void 0 && e.set(n, this.groupView.getIndexOfEditor(t));
      }
      return e;
    }
    getOpenedComposerIdFromActiveOrNew(e) {
      const t = this.groupView.activeEditor;
      return t?.typeId === sN ? t.resource?.path : this.groupView.editors.find(i => {
        if (i.typeId !== sN) return !1;
        const r = i.resource?.path;
        return r !== void 0 && !e.has(r);
      })?.resource?.path;
    }
    moveComposerEditorToTargetIndex(e, t, n) {
      const i = this.getComposerEditorForId(e);
      if (!i) return;
      let r = t;
      n >= 0 && n < r && r--, r = Math.max(0, Math.min(r, this.groupView.count - 1));
      const s = this.groupView.getIndexOfEditor(i);
      s >= 0 && s !== r && this.groupView.moveEditor(i, this.groupView, {
        index: r
      });
    }
    dispose() {
      super.dispose(), this.layoutActionsResizeObserver?.disconnect(), this.layoutActionsResizeObserver = void 0;
    }