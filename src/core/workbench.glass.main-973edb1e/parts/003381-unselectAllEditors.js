async unselectAllEditors() {
      if (this.groupView.selectedEditors.length > 1) {
        const t = Pd(this.groupView.activeEditor);
        await this.groupView.setSelection(t, []);
      }
    }
    computeTabLabels() {
      const {
          labelFormat: t
        } = this.groupsView.partOptions,
        {
          verbosity: e,
          shortenDuplicates: n
        } = this.getLabelConfigFlags(t),
        i = [];
      let r = -1;
      this.tabsModel.getEditors(1).forEach((s, o) => {
        const a = $m.getOriginalUri(s, {
            supportSideBySide: Mm.PRIMARY
          }),
          l = a ? t9e(a) : !1,
          c = s.getName();
        i.push({
          editor: s,
          name: c,
          description: s.getDescription(e),
          forceDescription: s.hasCapability(64),
          title: s.getTitle(2),
          ariaLabel: tTl(s, o, this.groupView, this.editorPartsView.count)
        }), s === this.tabsModel.activeEditor && (r = o);
      }), n && this.shortenTabLabels(i), this.tabLabels = i, this.activeTabLabel = i[r];
    }
    shortenTabLabels(t) {
      const e = new Map();
      for (const n of t) typeof n.description == "string" ? G4t(e, n.name, []).push(n) : n.description = "";
      for (const [, n] of e) {
        if (n.length === 1 && !n[0].forceDescription) {
          n[0].description = "";
          continue;
        }
        const i = new Map();
        for (const a of n) G4t(i, a.description, []).push(a);
        let r = !1;
        for (const [, a] of i) if (!r && a.length > 1) {
          const [l, ...c] = a.map(({
            editor: u
          }) => u.getDescription(2));
          r = c.some(u => u !== l);
        }
        if (r) {
          i.clear();
          for (const a of n) a.description = a.editor.getDescription(2), G4t(i, a.description, []).push(a);
        }
        const s = [];
        for (const [a] of i) s.push(a);
        if (s.length === 1) {
          for (const a of i.get(s[0]) || []) a.forceDescription || (a.description = "");
          continue;
        }
        const o = bUa(s, this.path.sep);
        s.forEach((a, l) => {
          for (const c of i.get(a) || []) c.description = o[l];
        });
      }
    }
    getLabelConfigFlags(t) {
      switch (t) {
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
    redraw(t) {
      if (this.tabsAndActionsContainer) {
        let e = this.getColor(jtg);
        !e && JAe(this.theme.type) && (e = this.getColor(nDi) || this.getColor(Id)), e ? (this.tabsAndActionsContainer.classList.add("tabs-border-bottom"), this.tabsAndActionsContainer.style.setProperty("--tabs-border-bottom-color", e.toString())) : (this.tabsAndActionsContainer.classList.remove("tabs-border-bottom"), this.tabsAndActionsContainer.style.removeProperty("--tabs-border-bottom-color"));
      }
      this.forEachTab((e, n, i, r, s, o) => {
        this.redrawTab(e, n, i, r, s, o);
      }), this.updateEditorActionsToolbar(), this.layout(this.dimensions, t);
    }
    redrawTab(t, e, n, i, r, s) {
      const o = this.tabsModel.isSticky(e),
        a = this.groupsView.partOptions;
      this.redrawTabLabel(t, e, n, i, r);
      const l = o && a.tabActionUnpinVisibility,
        c = !l && a.tabActionCloseVisibility,
        u = l || c;
      let d;
      u ? d = l ? this.unpinEditorAction : this.closeEditorAction : d = o ? this.unpinEditorAction : this.closeEditorAction, s.hasAction(d) || (s.isEmpty() || s.clear(), s.push(d, {
        icon: !0,
        label: !1,
        keybinding: this.getKeybindingLabel(d)
      })), n.classList.toggle("pinned-action-off", o && !l), n.classList.toggle("close-action-off", !l && !c);
      for (const p of ["left", "right"]) n.classList.toggle(`tab-actions-${p}`, u && a.tabActionLocation === p);
      const h = o && a.pinnedTabSizing === "shrink" ? "shrink" : a.tabSizing;
      for (const p of ["fit", "shrink", "fixed"]) n.classList.toggle(`sizing-${p}`, h === p);
      n.classList.toggle("has-icon", a.showIcons && a.hasIcons), n.classList.toggle("sticky", o);
      for (const p of ["normal", "compact", "shrink"]) n.classList.toggle(`sticky-${p}`, o && a.pinnedTabSizing === p);
      if (!a.wrapTabs && o && a.pinnedTabSizing !== "normal") {
        let p = 0;
        switch (a.pinnedTabSizing) {
          case "compact":
            p = yq.TAB_WIDTH.compact;
            break;
          case "shrink":
            p = yq.TAB_WIDTH.shrink;
            break;
        }
        n.style.left = `${e * p}px`;
      } else n.style.left = "auto";
      this.redrawTabBorders(e, n), this.redrawTabSelectedActiveAndDirty(this.groupsView.activeGroup === this.groupView, t, n, s);
    }
    redrawTabLabel(t, e, n, i, r) {
      const s = this.groupsView.partOptions;
      let o,
        a = !1,
        l = !!s.decorations?.badges;
      const c = !!s.decorations?.colors;
      let u;
      const d = $m.getOriginalUri(t, {
          supportSideBySide: Mm.PRIMARY
        }),
        h = d ? t9e(d) : !1;
      s.pinnedTabSizing === "compact" && this.tabsModel.isSticky(e) ? (o = s.showIcons && s.hasIcons ? "" : r.name?.charAt(0).toUpperCase(), u = "", a = !0, l = !1) : (o = r.name, u = h ? "$(git-branch)" : r.description || ""), r.ariaLabel && (n.setAttribute("aria-label", r.ariaLabel), n.setAttribute("aria-description", ""));
      let p = t.getIcon(),
        f;
      if (fS0(t)) {
        const k = t.getFaviconUri();
        k && (p = k);
      }
      ni.isThemeIcon(p) && p.id === uks.id && (p = void 0, f = this.tabSpinnerElements.get(n), f || (f = qR0(), this.tabSpinnerElements.set(n, f)));
      const g = t.getLabelExtraClasses(),
        _ = g.includes("composer-empty-chat"),
        b = MTe(t.typeId),
        y = s.showIcons === !1 || b && !p && !f;
      i.setResource({
        name: o,
        description: u,
        resource: $m.getOriginalUri(t, {
          supportSideBySide: Mm.BOTH
        })
      }, {
        title: _ ? "" : this.getHoverTitle(t),
        extraClasses: xm(["tab-label", l ? "tab-label-has-badge" : void 0, MTe(t.typeId) ? "composer-tab-label" : void 0, h ? "worktree-tab-label" : void 0].concat(g)),
        italic: !this.tabsModel.isPinned(t),
        forceLabel: a,
        fileDecorations: {
          colors: c,
          badges: l
        },
        icon: p,
        iconElement: f,
        hideIcon: y
      }), n.classList.toggle("icon-hidden", y);
      const S = $m.getOriginalUri(t, {
        supportSideBySide: Mm.PRIMARY
      });
      S ? n.setAttribute("data-resource-name", _8(S)) : n.removeAttribute("data-resource-name");
    }
    redrawTabSelectedActiveAndDirty(t, e, n, i) {
      const r = this.tabsModel.isActive(e),
        s = this.doRedrawTabDirty(t, r, e, n);
      this.doRedrawTabActive(t, !s, e, n, i);
    }
    doRedrawTabActive(t, e, n, i, r) {
      const s = this.tabsModel.isActive(n),
        o = this.tabsModel.isSelected(n);
      if (i.classList.toggle("active", s), i.classList.toggle("selected", o), i.setAttribute("aria-selected", s ? "true" : "false"), i.tabIndex = s ? 0 : -1, r.setFocusable(s), s) {
        const l = this.getColor(t ? iDi : Dtg);
        i.classList.toggle("tab-border-bottom", !!l), i.style.setProperty("--tab-border-bottom-color", l ?? "");
      }
      let a = null;
      e && (s && (a = this.getColor(t ? rDi : Ntg)), a === null && o && (a = this.getColor(Ltg))), i.classList.toggle("tab-border-top", !!a), i.style.setProperty("--tab-border-top-color", a ?? "");
    }
    doRedrawTabDirty(t, e, n, i) {
      let r = !1;
      if (n.isDirty() && !n.isSaving()) {
        if (i.classList.add("dirty"), this.groupsView.partOptions.highlightModifiedTabs) {
          let s;
          t && e ? s = this.getColor(KMn) : t && !e ? s = this.getColor(vbs) : !t && e ? s = this.getColor(Ftg) : s = this.getColor(Btg), s && (r = !0, i.classList.add("dirty-border-top"), i.style.setProperty("--tab-dirty-border-top-color", s));
        } else i.classList.remove("dirty-border-top"), i.style.removeProperty("--tab-dirty-border-top-color");
      } else i.classList.remove("dirty", "dirty-border-top"), i.style.removeProperty("--tab-dirty-border-top-color");
      return r;
    }
    redrawTabBorders(t, e) {
      const i = this.tabsModel.isSticky(t) && this.tabsModel.stickyCount === t + 1,
        r = this.tabsModel.stickyCount !== this.tabsModel.count,
        s = this.tabsModel.getEditorByIndex(t),
        o = s ? $m.getOriginalUri(s, {
          supportSideBySide: Mm.PRIMARY
        }) : void 0,
        a = o ? t9e(o) : !1,
        l = s ? this.tabsModel.isActive(s) : !1,
        c = this.tabsModel.activeEditor,
        u = c ? $m.getOriginalUri(c, {
          supportSideBySide: Mm.PRIMARY
        }) : void 0,
        d = u ? t9e(u) : !1,
        h = (i && r ? this.getColor(Mtg) : void 0) || this.getColor(nDi) || this.getColor(Id);
      e.style.borderRight = h ? `1px solid ${h}` : "";
      const p = this.getColor(Ixl);
      a && l && p ? (e.style.borderRight = `1px solid ${p}`, e.style.borderLeft = `1px solid ${p}`, e.style.borderTop = `1px solid ${p}`) : (e.style.outline = this.getColor(xk) ? `1px solid ${this.getColor(xk)}` : "", e.style.outlineOffset = "", e.style.borderTop = "", e.style.borderLeft = ""), d && !l && p ? e.style.borderBottom = `1px solid ${p}` : e.style.borderBottom = "", this.isInsideAuxiliaryBar() && !e.nextElementSibling && (e.style.borderRight = "");
    }
    prepareEditorActions(t, e) {
      if (this.groupsView.activeGroup === this.groupView) return t;
      {
        const i = [FXt, ...A8a];
        return {
          primary: this.groupsView.partOptions.alwaysShowEditorActions ? t.primary : t.primary.filter(r => i.includes(r.id)),
          secondary: t.secondary
        };
      }
    }
    getHeight() {
      return this.dimensions.used ? this.dimensions.used.height : this.computeHeight();
    }
    computeHeight() {
      let t;
      return this.visible ? this.groupsView.partOptions.wrapTabs && this.tabsAndActionsContainer?.classList.contains("wrapping") ? t = this.tabsAndActionsContainer.offsetHeight : t = this.tabHeight : t = 0, t;
    }
    layout(t, e) {
      if (t && this.dimensions && Object.assign(this.dimensions, t), this.visible && this.layoutScheduler) {
        if (!this.layoutScheduler.value) {
          const i = sT(Qr(this.parent), () => {
            this.dimensions && this.layoutScheduler && (this.doLayout(this.dimensions, this.layoutScheduler.value?.options), this.layoutScheduler.clear());
          });
          this.layoutScheduler.value = {
            options: e,
            dispose: () => i.dispose()
          };
        }
        const n = this.layoutScheduler.value;
        e?.forceRevealActiveTab && n && (n.options = {
          ...n.options,
          forceRevealActiveTab: !0
        });
      }
      return this.dimensions && !this.dimensions.used && t?.container && (this.dimensions.used = new ed(t.container.width, this.computeHeight())), this.dimensions?.used ?? new ed(0, 0);
    }
    doLayout(t, e) {
      t.container !== ed.None && t.available !== ed.None && this.doLayoutTabs(t, e);
      const n = this.dimensions.used,
        i = this.dimensions.used = new ed(t.container.width, this.computeHeight());
      n && n.height !== i.height && this.groupView.relayout();
    }
    doLayoutTabs(t, e) {
      this.doLayoutTabsWrapping(t) || this.doLayoutTabsNonWrapping(e);
    }
    doLayoutTabsWrapping(t) {
      const [e, n, i, r] = wke(this.tabsAndActionsContainer, this.tabsContainer, this.editorActionsToolbarContainer, this.tabsScrollbar),
        s = e.classList.contains("wrapping");
      let o = s;
      const a = this.leftActionsContainer,
        l = c => {
          const u = o;
          o = c, e.classList.toggle("wrapping", o), a && u !== o && (o ? n.prepend(a) : e.prepend(a)), n.style.setProperty("--last-tab-margin-right", o ? `${i.offsetWidth}px` : "0");
          for (const d of n.children) d.classList.contains("tab") && d.classList.remove("last-in-row");
        };
      if (this.groupsView.partOptions.wrapTabs) {
        const c = n.offsetWidth,
          u = n.scrollWidth,
          d = this.tabsModel.count > 1,
          h = () => {
            const p = this.getLastTab();
            return p ? !(p.offsetWidth + i.offsetWidth - t.available.width > 1) : !0;
          };
        d && u > c && h() && l(!0), o && (!d || n.offsetHeight > t.available.height || u <= c && n.offsetHeight === this.tabHeight || !h() ? l(!1) : l(!0));
      } else s && l(!1);
      if (o !== s && this.updateTabsContainerBorderRight(), o && !s) {
        const c = n.offsetWidth;
        r.setScrollDimensions({
          width: c,
          scrollWidth: c
        });
      }
      if (o) {
        const c = new Map();
        let u, d;
        for (const h of n.children) {
          const p = h;
          if (!p.classList.contains("tab")) continue;
          const f = p.offsetTop;
          f !== u && (u = f, d && c.set(d, !0)), d = p, c.set(p, !1);
        }
        d && c.set(d, !0);
        for (const [h, p] of c) h.classList.toggle("last-in-row", p);
      }
      return o;
    }
    doLayoutTabsNonWrapping(t) {
      const [e, n] = wke(this.tabsContainer, this.tabsScrollbar),
        i = e.offsetWidth,
        r = e.scrollWidth;
      let s = 0;
      if (this.tabsModel.stickyCount > 0) {
        let S = 0;
        switch (this.groupsView.partOptions.pinnedTabSizing) {
          case "compact":
            S = yq.TAB_WIDTH.compact;
            break;
          case "shrink":
            S = yq.TAB_WIDTH.shrink;
            break;
        }
        s = this.tabsModel.stickyCount * S;
      }
      const o = this.tabsModel.activeEditor ? this.getTabAndIndex(this.tabsModel.activeEditor) : void 0,
        [a, l] = o ?? [void 0, void 0];
      let c = this.groupsView.partOptions.pinnedTabSizing !== "normal" && typeof l == "number" && this.tabsModel.isSticky(l),
        u = i - s;
      this.tabsModel.stickyCount > 0 && u < yq.TAB_WIDTH.fit ? (e.classList.add("disable-sticky-tabs"), u = i, s = 0, c = !1) : e.classList.remove("disable-sticky-tabs");
      let d, h;
      !this.blockRevealActiveTab && a && (d = a.offsetLeft, h = a.offsetWidth);
      const {
        width: p,
        scrollWidth: f
      } = n.getScrollDimensions();
      n.setScrollDimensions({
        width: i,
        scrollWidth: r
      });
      const g = p !== i || f !== r;
      if (this.blockRevealActiveTab || typeof d != "number" || typeof h != "number" || c || !g && !t?.forceRevealActiveTab) {
        this.blockRevealActiveTab = !1;
        return;
      }
      const _ = n.getScrollPosition().scrollLeft,
        b = h <= u,
        y = d - s;
      b && _ + u < y + h ? n.setScrollPosition({
        scrollLeft: _ + (y + h - (_ + u))
      }) : (_ > y || !b) && n.setScrollPosition({
        scrollLeft: y
      });
    }
    updateTabsControlVisibility() {
      Pd(this.tabsAndActionsContainer).classList.toggle("empty", !this.visible), !this.visible && this.dimensions && (this.dimensions.used = void 0);
    }
    get visible() {
      return this.tabsModel.count > 0;
    }
    getTabAndIndex(t) {
      const e = this.tabsModel.indexOf(t),
        n = this.getTabAtIndex(e);
      if (n) return [n, e];
    }
    getTabChildrenOffset() {
      return this.tabsContainer?.firstElementChild?.classList.contains("left-actions-container") ? 1 : 0;
    }
    getTabAtIndex(t) {
      if (t >= 0) {
        const e = Pd(this.tabsContainer),
          n = this.getTabChildrenOffset();
        return e.children[t + n];
      }
    }
    getLastTab() {
      return this.getTabAtIndex(this.tabsModel.count - 1);
    }
    blockRevealActiveTabOnce() {
      this.blockRevealActiveTab = !0;
    }
    originatesFromTabActionBar(t) {
      let e;
      return Wte(t) ? e = t.target || t.srcElement : e = t.initialTarget, !!Bvn(e, "action-item", "tab");
    }
    async onDrop(t, e, n) {
      if (Md.stop(t, !0), this.updateDropFeedback(n, !1, t, e), n.classList.remove("scroll"), this.isDropBlockedForChatEditorGroup(t)) {
        await this.redirectDropToMainPart(t);
        return;
      }
      let i = this.tabsModel instanceof $wb ? e + this.groupView.stickyCount : e;
      const r = {
        sticky: this.tabsModel instanceof jwb && this.tabsModel.stickyCount === i,
        index: i
      };
      if (this.groupTransfer.hasData(e9.prototype)) {
        const s = this.groupTransfer.getData(e9.prototype);
        if (Array.isArray(s) && s.length > 0) {
          const o = this.editorPartsView.getGroup(s[0].identifier);
          if (o) {
            const a = {
              index: i
            };
            this.isMoveOperation(t, o.id) || (a.mode = 0), this.trackChatDraggedToEditorIfNeeded(o.id, this.groupView.id, "editor_tabs"), this.groupsView.mergeGroup(o, this.groupView, a);
          }
          this.groupView.focus(), this.groupTransfer.clearData(e9.prototype);
        }
      } else if (this.editorTransfer.hasData(TR.prototype)) {
        const s = this.editorTransfer.getData(TR.prototype);
        if (Array.isArray(s) && s.length > 0) {
          const o = this.editorPartsView.getGroup(s[0].identifier.groupId);
          if (o) {
            this.trackChatDraggedToEditorIfNeeded(o.id, this.groupView.id, "editor_tabs");
            for (const a of s) {
              const l = a.identifier.editor;
              if (o.id !== a.identifier.groupId) continue;
              const c = o.getIndexOfEditor(l);
              o === this.groupView && c < i && i--, this.isMoveOperation(t, a.identifier.groupId, l) ? o.moveEditor(l, this.groupView, {
                ...r,
                index: i
              }) : o.copyEditor(l, this.groupView, {
                ...r,
                index: i
              }), i++;
            }
          }
        }
        this.groupView.focus(), this.editorTransfer.clearData(TR.prototype);
      } else if (this.treeItemsTransfer.hasData(F3e.prototype)) {
        const s = this.treeItemsTransfer.getData(F3e.prototype);
        if (Array.isArray(s) && s.length > 0) {
          const o = [];
          for (const a of s) {
            const l = await this.treeViewsDragAndDropService.removeDragOperationTransfer(a.identifier);
            if (l) {
              const c = await oJf(l);
              o.push(...c.map(u => ({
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
        this.treeItemsTransfer.clearData(F3e.prototype);
      } else if (this.fgComposerTransfer.hasData(wye.prototype)) {
        const s = this.fgComposerTransfer.getData(wye.prototype);
        if (Array.isArray(s) && s.length > 0) {
          const o = s[0].composerId,
            a = this.getComposerEditorForId(o),
            l = a ? this.groupView.getIndexOfEditor(a) : -1;
          this.isChatGroup(this.groupView.id) || this.analyticsService.trackEvent("composer.drag_to_editor", {
            source: "pane",
            target: "editor_tabs"
          }), await this.composerService.handleOpenComposerEditor(o, {
            skipShowAndFocus: !1,
            openInNewTab: !0,
            targetGroup: this.groupView,
            createNewIfEmptyPane: !1
          }), this.moveComposerEditorToTargetIndex(o, i, l);
        }
        this.groupView.focus(), this.fgComposerTransfer.clearData(wye.prototype);
      } else if (this.bcTransfer.hasData(X9e.prototype)) {
        const s = this.bcTransfer.getData(X9e.prototype);
        if (Array.isArray(s) && s.length > 0) {
          const o = s[0].bcId,
            a = this.getComposerEditorIndices();
          await this.backgroundComposerService.openBackgroundComposerAsChat(o, {
            targetGroup: this.groupView
          });
          const l = this.getOpenedComposerIdFromActiveOrNew(a) ?? this.composerDataService.scanAllComposersForBackgroundAgentId(o);
          if (l) {
            const c = a.get(l) ?? -1;
            this.moveComposerEditorToTargetIndex(l, i, c);
          }
        }
        this.groupView.focus(), this.bcTransfer.clearData(X9e.prototype);
      } else this.instantiationService.createInstance(OMn, {
        allowWorkspaceOpen: !1
      }).handleDrop(t, Qr(this.parent), () => this.groupView, () => this.groupView.focus(), r);
    }
    getComposerEditorForId(t) {
      return this.groupView.editors.find(e => e.typeId === iF && e.resource?.path === t);
    }
    isChatGroup(t) {
      return this.chatEditorGroupService.getChatEditorGroupById(t) !== void 0;
    }
    trackChatDraggedToEditorIfNeeded(t, e, n) {
      this.isChatGroup(t) && !this.isChatGroup(e) && this.analyticsService.trackEvent("composer.drag_to_editor", {
        source: "chat_editor_group",
        target: n
      });
    }
    getComposerEditorIndices() {
      const t = new Map();
      for (const e of this.groupView.editors) {
        if (e.typeId !== iF) continue;
        const n = e.resource?.path;
        n !== void 0 && t.set(n, this.groupView.getIndexOfEditor(e));
      }
      return t;
    }
    getOpenedComposerIdFromActiveOrNew(t) {
      const e = this.groupView.activeEditor;
      return e?.typeId === iF ? e.resource?.path : this.groupView.editors.find(i => {
        if (i.typeId !== iF) return !1;
        const r = i.resource?.path;
        return r !== void 0 && !t.has(r);
      })?.resource?.path;
    }
    moveComposerEditorToTargetIndex(t, e, n) {
      const i = this.getComposerEditorForId(t);
      if (!i) return;
      let r = e;
      n >= 0 && n < r && r--, r = Math.max(0, Math.min(r, this.groupView.count - 1));
      const s = this.groupView.getIndexOfEditor(i);
      s >= 0 && s !== r && this.groupView.moveEditor(i, this.groupView, {
        index: r
      });
    }
    dispose() {
      super.dispose(), this.layoutActionsResizeObserver?.disconnect(), this.layoutActionsResizeObserver = void 0;
    }