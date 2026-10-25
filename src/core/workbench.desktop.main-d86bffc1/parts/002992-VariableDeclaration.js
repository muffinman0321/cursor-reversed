var Nme = class {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    this.isCollapsed = e, this.explorerService = t, this.editorService = n, this.dialogService = i, this.contextService = r, this.fileService = s, this.configurationService = o, this.instantiationService = a, this.workspaceEditingService = c, this.uriIdentityService = l, this.compressedDropTargetDisposable = new on(), this.disposables = new We(), this.dropEnabled = !1;
    const u = h => {
      (!h || h.affectsConfiguration("explorer.enableDragAndDrop")) && (this.dropEnabled = this.configurationService.getValue("explorer.enableDragAndDrop"));
    };
    u(void 0), this.disposables.add(this.configurationService.onDidChangeConfiguration(h => u(h)));
  }
  onDragOver(e, t, n, i, r) {
    if (!this.dropEnabled) return !1;
    if (t) {
      const s = Nme.getCompressedStatFromDragEvent(t, r);
      if (s) {
        const o = rxr(r.target);
        if (o && o.index < o.count - 1) {
          const a = this.handleDragOver(e, s, n, i, r);
          return a ? (o.element !== this.compressedDragOverElement && (this.compressedDragOverElement = o.element, this.compressedDropTargetDisposable.value = en(() => {
            o.element.classList.remove("drop-target"), this.compressedDragOverElement = void 0;
          }), o.element.classList.add("drop-target")), typeof a == "boolean" ? a : {
            ...a,
            feedback: []
          }) : (this.compressedDropTargetDisposable.clear(), !1);
        }
      }
    }
    return this.compressedDropTargetDisposable.clear(), this.handleDragOver(e, t, n, i, r);
  }
  handleDragOver(e, t, n, i, r) {
    const s = r && (r.ctrlKey && !Di || r.altKey && Di),
      o = e instanceof L5t,
      c = {
        type: o || s ? WMe.Copy : WMe.Move,
        position: Aue.Over
      };
    if (o) {
      if (!EXe(r, CM.FILES, T$.FILES, CM.RESOURCES)) return !1;
    } else {
      if (e instanceof sds) return !1;
      {
        const l = Nme.getStatsFromDragAndDropData(e),
          u = l.every(h => h.isRoot);
        if (!t) return !s && l.every(h => !!h.parent && h.parent.isRoot) ? !1 : u ? {
          accept: !0,
          effect: {
            type: WMe.Move,
            position: Aue.After
          }
        } : {
          accept: !0,
          bubble: dvt.Down,
          effect: c,
          autoExpand: !1
        };
        if (!Array.isArray(l) || !s && l.every(h => h.isReadonly) || l.some(h => h.isRoot ? !1 : !!(this.uriIdentityService.extUri.isEqual(h.resource, t.resource) || !s && this.uriIdentityService.extUri.isEqual(fl(h.resource), t.resource) || this.uriIdentityService.extUri.isEqualOrParent(t.resource, h.resource)))) return !1;
        if (u) {
          if (!t.isRoot) return !1;
          let h;
          switch (i) {
            case G3.TOP:
            case G3.CENTER_TOP:
              h = Aue.Before;
              break;
            case G3.CENTER_BOTTOM:
            case G3.BOTTOM:
              h = Aue.After;
              break;
          }
          return {
            accept: !0,
            effect: {
              type: WMe.Move,
              position: h
            }
          };
        }
      }
    }
    if (t) {
      if (t.isDirectory) return t.isReadonly ? !1 : {
        accept: !0,
        bubble: dvt.Down,
        effect: c,
        autoExpand: !0
      };
      if (this.contextService.getWorkspace().folders.every(l => l.uri.toString() !== t.resource.toString())) return {
        accept: !0,
        bubble: dvt.Up,
        effect: c
      };
    } else return {
      accept: !0,
      bubble: dvt.Down,
      effect: c
    };
    return !1;
  }
  getDragURI(e) {
    return this.explorerService.isEditable(e) ? null : e.resource.toString();
  }
  getDragLabel(e, t) {
    return e.length === 1 ? Nme.getCompressedStatFromDragEvent(e[0], t).name : String(e.length);
  }
  onDragStart(e, t) {
    const n = Nme.getStatsFromDragAndDropData(e, t);
    if (n && n.length && t.dataTransfer) {
      this.instantiationService.invokeFunction(r => eWe(r, n, t));
      const i = n.filter(r => r.resource.scheme === ft.file).map(r => r.resource.fsPath);
      i.length && t.dataTransfer.setData(T$.FILES, JSON.stringify(i));
    }
  }
  async drop(e, t, n, i, r) {
    if (this.compressedDropTargetDisposable.clear(), t) {
      const o = Nme.getCompressedStatFromDragEvent(t, r);
      o && (t = o);
    }
    if (t || (t = this.explorerService.roots[this.explorerService.roots.length - 1], i = G3.BOTTOM), !t.isDirectory && t.parent && (t = t.parent), t.isReadonly) return;
    const s = t;
    if (s) try {
      e instanceof L5t ? !Fl || EMe(this.contextService.getWorkspace()) && SZn.supported(rn) ? await this.instantiationService.createInstance(jTa).import(s, r, rn) : await this.instantiationService.createInstance(AMt).upload(t, r) : await this.handleExplorerDrop(e, s, n, i, r);
    } catch (o) {
      this.dialogService.error(Rg(o));
    }
  }
  async handleExplorerDrop(e, t, n, i, r) {
    const s = Nme.getStatsFromDragAndDropData(e),
      o = new Map(s.map(h => [h, this.isCollapsed(h)]));
    for (const [h, p] of o) if (p) {
      const g = h.nestedChildren;
      if (g) for (const f of g) o.set(f, !0);
    }
    const a = uns([...o.keys()], h => h.resource),
      c = r.ctrlKey && !Di || r.altKey && Di;
    if (!c && this.configurationService.getValue(Nme.CONFIRM_DND_SETTING_KEY)) {
      const h = a.length > 1 && a.every(f => f.isRoot) ? k(7302, null) : a.length > 1 ? k(7303, null, a.length, t.name) : a[0].isRoot ? k(7304, null, a[0].name) : k(7305, null, a[0].name, t.name),
        p = a.length > 1 && !a.every(f => f.isRoot) ? ITe(a.map(f => f.resource)) : void 0,
        g = await this.dialogService.confirm({
          message: h,
          detail: p,
          checkbox: {
            label: k(7306, null)
          },
          primaryButton: k(7307, null)
        });
      if (!g.confirmed) return;
      g.checkboxChecked === !0 && (await this.configurationService.updateValue(Nme.CONFIRM_DND_SETTING_KEY, !1));
    }
    await this.doHandleRootDrop(a.filter(h => h.isRoot), t, i);
    const u = a.filter(h => !h.isRoot);
    return c ? this.doHandleExplorerDropOnCopy(u, t) : this.doHandleExplorerDropOnMove(u, t);
  }
  async doHandleRootDrop(e, t, n) {
    if (e.length === 0) return;
    const i = this.contextService.getWorkspace().folders;
    let r;
    const s = [],
      o = [],
      a = [];
    for (let c = 0; c < i.length; c++) {
      const l = {
        uri: i[c].uri,
        name: i[c].name
      };
      t instanceof a7 && this.uriIdentityService.extUri.isEqual(i[c].uri, t.resource) && (r = c);
      for (const u of e) if (this.uriIdentityService.extUri.isEqual(i[c].uri, u.resource)) {
        s.push(c);
        break;
      }
      e.every(u => u.resource.toString() !== i[c].uri.toString()) ? o.push(l) : a.push(l);
    }
    if (r === void 0) r = o.length;else {
      switch (n) {
        case G3.BOTTOM:
        case G3.CENTER_BOTTOM:
          r++;
          break;
      }
      for (const c of s) c < r && r--;
    }
    return o.splice(r, 0, ...a), this.workspaceEditingService.updateFolders(0, o.length, o);
  }
  async doHandleExplorerDropOnCopy(e, t) {
    const n = this.configurationService.getValue().explorer,
      i = [];
    for (const {
      resource: o,
      isDirectory: a
    } of e) {
      const c = n.incrementalNaming === "disabled",
        l = await zTa(this.explorerService, this.fileService, this.dialogService, t, {
          resource: o,
          isDirectory: a,
          allowOverwrite: c
        }, n.incrementalNaming);
      if (!l) continue;
      const u = new KM(o, l, {
        copy: !0,
        overwrite: c
      });
      i.push(u);
    }
    const r = ILm(e);
    await this.explorerService.applyBulkEdit(i, {
      confirmBeforeUndo: n.confirmUndo === "default" || n.confirmUndo === "verbose",
      undoLabel: k(7308, null, r),
      progressLabel: k(7309, null, r)
    });
    const s = i.filter(o => {
      const a = o.newResource ? this.explorerService.findClosest(o.newResource) : void 0;
      return a && !a.isDirectory;
    }).map(o => ({
      resource: o.newResource,
      options: {
        pinned: !0
      }
    }));
    await this.editorService.openEditors(s);
  }
  async doHandleExplorerDropOnMove(e, t) {
    const n = e.filter(s => !s.isReadonly).map(s => new KM(s.resource, Zr(t.resource, s.name))),
      i = ILm(e),
      r = {
        confirmBeforeUndo: this.configurationService.getValue().explorer.confirmUndo === "verbose",
        undoLabel: k(7310, null, i),
        progressLabel: k(7311, null, i)
      };
    try {
      await this.explorerService.applyBulkEdit(n, r);
    } catch (s) {
      if (s.fileOperationResult === 4) {
        const o = [];
        for (const l of n) l.newResource && (await this.fileService.exists(l.newResource)) && o.push(l.newResource);
        const a = nbk(o),
          {
            confirmed: c
          } = await this.dialogService.confirm(a);
        c && (await this.explorerService.applyBulkEdit(n.map(l => new KM(l.oldResource, l.newResource, {
          overwrite: !0
        })), r));
      } else throw s;
    }
  }
  static getStatsFromDragAndDropData(e, t) {
    return e.context ? e.context : t && e.elements.length === 1 ? (e.context = [Nme.getCompressedStatFromDragEvent(e.elements[0], t)], e.context) : e.elements;
  }
  static getCompressedStatFromDragEvent(e, t) {
    const n = Ii(t).document.elementFromPoint(t.clientX, t.clientY),
      i = rxr(n);
    if (i) {
      const {
        count: r,
        index: s
      } = i;
      let o = r - 1;
      for (; o > s && e.parent;) e = e.parent, o--;
      return e;
    }
    return e;
  }
  onDragEnd() {
    this.compressedDropTargetDisposable.clear();
  }
  dispose() {
    this.compressedDropTargetDisposable.dispose(), this.disposables.dispose();
  }
};
Nme.CONFIRM_DND_SETTING_KEY = "explorer.confirmDragAndDrop", Nme = re([C(1, tk), C(2, hn), C(3, Mc), C(4, ei), C(5, Mi), C(6, qt), C(7, wt), C(8, bae), C(9, xa)], Nme);
function rxr(e) {
  if (!cu(e)) return null;
  let t = e;
  for (; t && !t.classList.contains("monaco-list-row");) {
    if (t.classList.contains("label-name") && t.hasAttribute("data-icon-label-count")) {
      const n = Number(t.getAttribute("data-icon-label-count")),
        i = Number(t.getAttribute("data-icon-label-index"));
      if (R0(n) && R0(i)) return {
        element: t,
        count: n,
        index: i
      };
    }
    t = t.parentElement;
  }
  return null;
}
function Vbk(e) {
  return !!rxr(e);
}
var qbk = class {
  isIncompressible(e) {
    return e.isRoot || !e.isDirectory || e instanceof uSr || !e.parent || e.parent.isRoot;
  }
};
function ILm(e) {
  return e.length === 1 ? e[0].name : e.every(t => t.isDirectory) ? k(7312, null, e.length) : e.every(t => !t.isDirectory) ? k(7313, null, e.length) : `${e.length} files and folders`;
}
GS();
function zbk(e) {
  if (e.isRoot && e.error) return {
    tooltip: k(7286, null, Rg(e.error)),
    letter: "!",
    color: XGc
  };
  if (e.isSymbolicLink) return {
    tooltip: k(7287, null),
    letter: "\u2937"
  };
  if (e.isUnknown) return {
    tooltip: k(7288, null),
    letter: "?"
  };
  if (e.isExcluded) return {
    color: cos
  };
}
var hEa = class {
  constructor(e, t) {
    this.explorerService = e, this.label = k(7289, null), this._onDidChange = new be(), this.toDispose = new We(), this.toDispose.add(this._onDidChange), this.toDispose.add(t.onDidChangeWorkspaceFolders(n => {
      this._onDidChange.fire(n.changed.concat(n.added).map(i => i.uri));
    })), this.toDispose.add(oEa.event(n => {
      this._onDidChange.fire([n]);
    }));
  }
  get onDidChange() {
    return this._onDidChange.event;
  }
  async provideDecorations(e) {
    const t = this.explorerService.findClosest(e);
    if (!t) throw new Error("ExplorerItem not found");
    return zbk(t);
  }
  dispose() {
    this.toDispose.dispose();
  }
};
hEa = re([C(0, tk), C(1, ei)], hEa), di(), Sn(), ao(), nt(), bp(), ka(), dn(), Id(), OEe(), Em(), BY(), $i(), Gc(), xu(), us(), GU(), ni(), ap(), TH(), Vn(), Lp(), Wi(), we(), Ct(), bd(), Op(), lo(), ul(), Nc(), Si(), wi(), qx(), xD(), lc(), Bue(), yu(), aEi();
function Kbk(e, t) {
  for (const n of t) if (e.hasNode(n) && !e.isCollapsed(n)) {
    for (const [, i] of n.children.entries()) if (e.hasNode(i) && e.isCollapsible(i) && !e.isCollapsed(i)) return !0;
  }
  return !1;
}
function Ybk(e, t) {
  for (const n of t) if (e.hasNode(n) && !e.isCollapsed(n)) return !0;
  return !1;
}
var Xbk = {
  getId: e => e instanceof uSr ? `new:${e.getId()}` : e.getId()
};
function Zbk(e, t, n, i) {
  let r;
  r = e.length ? e[0] : void 0, n && t.length > 1 && (r = void 0);
  const s = r && i.getCompressedNavigationController(r),
    o = s && s.length ? s[0] : void 0;
  r = o ? o.current : r;
  const a = [];
  for (const c of t) {
    const l = i.getCompressedNavigationController(c),
      u = l && l.length ? l[0] : void 0;
    if (u && r && u === o) {
      c === r && a.push(c);
      continue;
    }
    u ? a.push(...u.items) : a.push(c);
  }
  return r ? n && a.indexOf(r) >= 0 ? a : [r] : n ? a : [];
}
var vMC = {
    id: "fuzzyMatch",
    title: "Fuzzy Match",
    icon: Oe.searchFuzzy,
    isChecked: !1
  },
  dje = class extends KI {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O) {
      super(e, u, t, p, h, n, i, L, v, y), this.contextService = r, this.progressService = s, this.editorService = o, this.editorGroupsService = a, this.editorResolverService = c, this.layoutService = l, this.decorationService = g, this.labelService = f, this.telemetryService = b, this.explorerService = w, this.storageService = E, this.clipboardService = x, this.fileService = A, this.uriIdentityService = M, this.commandService = D, this.contextViewService = O, this.headerListeners = this._register(new We()), this.bodyListeners = this._register(new We()), this._autoReveal = !1, this.delegate = e.delegate, this.resourceContext = i.createInstance(Ru), this._register(this.resourceContext), this.parentReadonlyContext = a4o.bindTo(h), this.folderContext = lP.bindTo(h), this.readonlyContext = o4o.bindTo(h), this.availableEditorIdsContext = c4o.bindTo(h), this.rootContext = nQ.bindTo(h), this.resourceMoveableToTrash = HXt.bindTo(h), this.compressedFocusContext = WXt.bindTo(h), this.compressedFocusFirstContext = Pur.bindTo(h), this.compressedFocusLastContext = Lur.bindTo(h), this.viewHasSomeCollapsibleRootItem = $rp.bindTo(h), this.viewVisibleContextKey = qrt.bindTo(h), this.explorerService.registerView(this);
    }
    getPreferredOpenTargetGroup(e) {
      const t = this.editorService.activeEditorPane?.group ?? this.editorGroupsService.activeGroup,
        n = this.editorGroupsService.mainPart.getGroups(1);
      if (e) {
        if (!t) return cb;
        const r = this.editorGroupsService.findGroup({
            direction: 3
          }, t),
          s = this.editorGroupsService.findGroup({
            direction: 2
          }, t),
          o = this.editorGroupsService.findGroup({
            direction: 1
          }, t),
          a = [r, s, o],
          c = Ems(a);
        if (c) return c;
        const l = Ems(n, t.id);
        return l || (oDe(a) ?? cb);
      }
      const i = t ? [t, ...n.filter(r => r.id !== t.id)] : n;
      return oDe(i) ?? f1;
    }
    get autoReveal() {
      return this._autoReveal;
    }
    set autoReveal(e) {
      this._autoReveal = e;
    }
    get name() {
      return this.labelService.getWorkspaceLabel(this.contextService.getWorkspace());
    }
    get title() {
      return this.name;
    }
    set title(e) {}
    setVisible(e) {
      this.viewVisibleContextKey.set(e), super.setVisible(e);
    }
    get fileCopiedContextKey() {
      return mLm.bindTo(this.contextKeyService);
    }
    get resourceCutContextKey() {
      return l4o.bindTo(this.contextKeyService);
    }
    renderHeader(e) {
      super.renderHeader(e), this.headerListeners.clear(), this.dragHandler = new wus(e, () => this.setExpanded(!0));
      const t = e.querySelector(".title"),
        n = () => {
          t.textContent = this.name, this.updateTitle(this.name), this.ariaHeaderLabel = k(7290, null, this.name), t.setAttribute("aria-label", this.ariaHeaderLabel);
        };
      this.headerListeners.add(this.contextService.onDidChangeWorkspaceName(n)), this.headerListeners.add(this.labelService.onDidChangeFormatters(n)), n();
    }
    layoutBody(e, t) {
      super.layoutBody(e, t), this.tree.layout(e, t);
    }
    renderBody(e) {
      super.renderBody(e), this.bodyListeners.clear(), this.container = e, this.treeContainer = Ze(e, ze(".explorer-folders-view")), this.createTree(this.treeContainer), this.bodyListeners.add(this.labelService.onDidChangeFormatters(() => {
        this._onDidChangeTitleArea.fire();
      })), this.onConfigurationUpdated(void 0), this.bodyListeners.add(this.editorService.onDidActiveEditorChange(() => {
        this.selectActiveFile();
      })), this.bodyListeners.add(this.configurationService.onDidChangeConfiguration(t => this.onConfigurationUpdated(t))), this.bodyListeners.add(this.onDidChangeBodyVisibility(async t => {
        t && (await this.setTreeInput(), this.updateAnyCollapsedContext(), this.selectActiveFile(!0));
      })), this.bodyListeners.add(Yt(Ii(this.container), On.PASTE, async t => {
        if (!(!this.hasFocus() || this.readonlyContext.get() || this.explorerService.isEditable(void 0) || C5(t.target))) {
          if (t.clipboardData?.files?.length) await this.commandService.executeCommand("filesExplorer.paste", t.clipboardData?.files);else if (t.clipboardData) {
            const n = t.clipboardData.getData("text/plain");
            n && n.trim().length > 0 && (t.preventDefault(), await this.commandService.executeCommand("explorer.createFileFromPaste", n));
          }
        }
      }));
    }
    focus() {
      if (super.focus(), this.tree.domFocus(), this.tree.getFocusedPart() === J1i.Tree) {
        const e = this.tree.getFocus();
        e.length === 1 && this._autoReveal && this.tree.reveal(e[0], .5);
      }
    }
    hasFocus() {
      return SM(this.container);
    }
    getFocus() {
      return this.tree.getFocus();
    }
    focusNext() {
      this.tree.focusNext();
    }
    focusLast() {
      this.tree.focusLast();
    }
    getContext(e) {
      const t = this.tree.getFocusedPart() === J1i.StickyScroll ? this.tree.getStickyScrollFocus() : this.tree.getFocus();
      return Zbk(t, this.tree.getSelection(), e, this.renderer);
    }
    isItemVisible(e) {
      return this.filter ? this.filter.filter(e, bR.Visible) : !1;
    }
    isItemCollapsed(e) {
      return this.tree.isCollapsed(e);
    }
    async setEditable(e, t) {
      t ? (this.horizontalScrolling = this.tree.options.horizontalScrolling, this.horizontalScrolling && this.tree.updateOptions({
        horizontalScrolling: !1
      }), await this.tree.expand(e.parent)) : (this.horizontalScrolling !== void 0 && this.tree.updateOptions({
        horizontalScrolling: this.horizontalScrolling
      }), this.horizontalScrolling = void 0, this.treeContainer.classList.remove("highlight")), await this.refresh(!1, e.parent, !1), t ? (this.treeContainer.classList.add("highlight"), this.tree.reveal(e)) : this.tree.domFocus();
    }
    async selectActiveFile(e = this._autoReveal) {
      if (this._autoReveal) {
        const t = Cd.getCanonicalUri(this.editorService.activeEditor, {
          supportSideBySide: Qd.PRIMARY
        });
        if (t) {
          const n = this.tree.getFocus(),
            i = this.tree.getSelection();
          return n.length === 1 && this.uriIdentityService.extUri.isEqual(n[0].resource, t) && i.length === 1 && this.uriIdentityService.extUri.isEqual(i[0].resource, t) ? void 0 : this.explorerService.select(t, e);
        }
      }
    }
    createTree(e) {
      this.filter = this.instantiationService.createInstance(uEa), this._register(this.filter), this._register(this.filter.onDidChange(() => this.refresh(!0)));
      const t = this.instantiationService.createInstance(CH, {
        onDidChangeVisibility: this.onDidChangeBodyVisibility
      });
      this._register(t), this.findProvider = this.instantiationService.createInstance(cEa, this.filter, () => this.tree);
      const n = o => this.tree.updateWidth(o);
      this.renderer = this.instantiationService.createInstance(krn, e, t, this.findProvider.highlightTree, n), this._register(this.renderer), this._register(Qbk(e, this.themeService));
      const i = () => this.configurationService.getValue("explorer.compactFolders"),
        r = o => this.configurationService.getValue({
          resource: o?.root.resource
        }).explorer.fileNesting;
      this.tree = this.instantiationService.createInstance(_vt, "FileExplorer", e, new TLm(), new qbk(), [this.renderer], this.instantiationService.createInstance(aEa, this.filter, this.findProvider), {
        compressionEnabled: i(),
        accessibilityProvider: this.renderer,
        identityProvider: Xbk,
        keyboardNavigationLabelProvider: {
          getKeyboardNavigationLabel: o => {
            if (!this.explorerService.isEditable(o)) return o.name;
          },
          getCompressedNodeKeyboardNavigationLabel: o => {
            if (!o.some(a => this.explorerService.isEditable(a))) return o.map(a => a.name).join("/");
          }
        },
        multipleSelectionSupport: !0,
        filter: this.filter,
        sorter: this.instantiationService.createInstance(dEa),
        dnd: this.instantiationService.createInstance(Nme, o => this.isItemCollapsed(o)),
        collapseByDefault: o => !(o instanceof a7 && (o.hasNests && r(o).expand || this.findProvider.isShowingFilterResults())),
        autoExpandSingleChildren: !0,
        expandOnlyOnTwistieClick: o => {
          if (o instanceof a7) {
            if (o.hasNests) return !0;
            if (this.configurationService.getValue("workbench.tree.expandMode") === "doubleClick") return !0;
          }
          return !1;
        },
        paddingBottom: TLm.ITEM_HEIGHT,
        overrideStyles: this.getLocationBasedColors().listOverrideStyles,
        findProvider: this.findProvider,
        contextViewProvider: this.contextViewService
      }), this._register(this.tree), this._register(this.themeService.onDidColorThemeChange(() => this.tree.rerender()));
      const s = It.filter(this.configurationService.onDidChangeConfiguration, o => o.affectsConfiguration("explorer.compactFolders"));
      this._register(s(o => this.tree.updateOptions({
        compressionEnabled: i()
      }))), u4o.bindTo(this.tree.contextKeyService), Dur.bindTo(this.tree.contextKeyService), this._register(this.tree.onDidChangeFocus(o => this.onFocusChanged(o.elements))), this.onFocusChanged([]), this._register(this.tree.onDidOpen(async o => {
        const a = o.element;
        if (!a) return;
        if (!(CV(o.browserEvent) && o.browserEvent.shiftKey)) {
          if (a.isDirectory || this.explorerService.isEditable(void 0)) return;
          try {
            this.delegate?.willOpenElement(o.browserEvent);
            const l = this.getPreferredOpenTargetGroup(o.sideBySide);
            await this.editorService.openEditor({
              resource: a.resource,
              options: {
                preserveFocus: o.editorOptions.preserveFocus,
                pinned: o.editorOptions.pinned,
                source: SR.USER
              }
            }, l);
          } finally {
            this.delegate?.didOpenElement();
          }
        }
      })), this._register(this.tree.onContextMenu(o => this.onContextMenu(o))), this._register(this.tree.onDidScroll(async o => {
        const a = this.explorerService.getEditable();
        o.scrollTopChanged && a && this.tree.getRelativeTop(a.stat) === null && (await a.data.onFinish("", !1));
      })), this._register(this.tree.onDidChangeCollapseState(o => {
        const a = o.node.element?.element;
        a && this.renderer.getCompressedNavigationController(a instanceof Array ? a[0] : a)?.forEach(l => l.updateCollapsed(o.node.collapsed)), this.updateAnyCollapsedContext();
      })), this.updateAnyCollapsedContext(), this._register(this.tree.onMouseDblClick(o => {
        const a = this.configurationService.getValue("workbench.list.scrollByPage");
        o.element === null && !a && this.commandService.executeCommand(kZn);
      })), this._register(this.storageService.onWillSaveState(() => {
        this.storeTreeViewState();
      }));
    }
    onConfigurationUpdated(e) {
      if (!e || e.affectsConfiguration("explorer.autoReveal")) {
        const t = this.configurationService.getValue();
        this._autoReveal = t?.explorer?.autoReveal;
      }
      e && (e.affectsConfiguration("explorer.decorations.colors") || e.affectsConfiguration("explorer.decorations.badges")) && this.refresh(!0);
    }
    storeTreeViewState() {
      this.storageService.store(dje.TREE_VIEW_STATE_STORAGE_KEY, JSON.stringify(this.tree.getViewState()), 1, 1);
    }
    setContextKeys(e) {
      const t = this.contextService.getWorkspace().folders,
        n = e ? e.resource : t[t.length - 1].uri;
      if (e = e || this.explorerService.findClosest(n), this.resourceContext.set(n), this.folderContext.set(!!e && e.isDirectory), this.readonlyContext.set(!!e && !!e.isReadonly), this.parentReadonlyContext.set(!!e?.parent?.isReadonly), this.rootContext.set(!!e && e.isRoot), n) {
        const i = n ? this.editorResolverService.getEditors(n).map(r => r.id) : [];
        this.availableEditorIdsContext.set(i.join(","));
      } else this.availableEditorIdsContext.reset();
    }
    async onContextMenu(e) {
      if (C5(e.browserEvent.target)) return;
      const t = e.element;
      let n = e.anchor;
      if (cu(n) && t) {
        const o = this.renderer.getCompressedNavigationController(t);
        o && o.length > 0 && (CV(e.browserEvent) || Vbk(e.browserEvent.target) ? n = o[0].labels[o[0].index] : o.forEach(a => a.last()));
      }
      this.fileCopiedContextKey.set(await this.clipboardService.hasResources()), this.setContextKeys(t);
      const i = this.tree.getSelection(),
        r = this.explorerService.roots;
      let s;
      if (t instanceof a7) {
        const o = this.renderer.getCompressedNavigationController(t);
        s = o && o.length ? o[0].current.resource : t.resource;
      } else s = r.length === 1 ? r[0].resource : {};
      this.contextMenuService.showContextMenu({
        menuId: Le.ExplorerContext,
        menuActionOptions: {
          arg: s,
          shouldForwardArgs: !0
        },
        contextKeyService: this.tree.contextKeyService,
        getAnchor: () => n,
        onHide: o => {
          o && this.tree.domFocus();
        },
        getActionsContext: () => t && i && i.indexOf(t) >= 0 ? i.map(o => o.resource) : t instanceof a7 ? [t.resource] : []
      });
    }
    onFocusChanged(e) {
      const t = e && e.length ? e[0] : void 0;
      if (this.setContextKeys(t), t) {
        const i = !!this.configurationService.getValue().files?.enableTrash,
          r = this.fileService.hasCapability(t.resource, 4096);
        this.resourceMoveableToTrash.set(i && r);
      } else this.resourceMoveableToTrash.reset();
      const n = t && this.renderer.getCompressedNavigationController(t);
      if (!n) {
        this.compressedFocusContext.set(!1);
        return;
      }
      this.compressedFocusContext.set(!0), n.forEach(i => {
        this.updateCompressedNavigationContextKeys(i);
      });
    }
    refresh(e, t, n = !0) {
      if (!this.tree || !this.isBodyVisible() || t && !this.tree.hasNode(t) || this.findProvider?.isShowingFilterResults() && e) return Promise.resolve(void 0);
      n && this.explorerService.isEditable(void 0) && this.tree.domFocus();
      const i = t || this.tree.getInput();
      return this.tree.updateChildren(i, e, !!t);
    }
    getOptimalWidth() {
      const e = this.tree.getHTMLElement(),
        t = [].slice.call(e.querySelectorAll(".explorer-item .label-name"));
      return hrs(e, t);
    }
    async setTreeInput() {
      if (!this.isBodyVisible()) return Promise.resolve(void 0);
      this.setTreeInputPromise && (await this.setTreeInputPromise);
      const e = !this.tree.getInput();
      e && Vl("code/willResolveExplorer");
      const t = this.explorerService.roots;
      let n = t[0];
      (this.contextService.getWorkbenchState() !== 2 || t[0].error) && (n = t);
      let i;
      if (this.tree && this.tree.getInput()) i = this.tree.getViewState();else {
        const o = this.storageService.get(dje.TREE_VIEW_STATE_STORAGE_KEY, 1);
        o && (i = JSON.parse(o));
      }
      const r = this.tree.getInput(),
        s = this.setTreeInputPromise = this.tree.setInput(n, i).then(async () => {
          if (Array.isArray(n)) {
            if (!i || r instanceof a7) for (let o = 0; o < Math.min(n.length, 5); o++) try {
              await this.tree.expand(n[o]);
            } catch {}
            if (!r && n.length === 1 && this.configurationService.getValue().explorer.expandSingleFolderWorkspaces && (await this.tree.expand(n[0]).catch(() => {})), Array.isArray(r)) {
              const o = new $c();
              r.forEach(a => o.set(a.resource, !0)), await Promise.all(n.map(async a => {
                if (!o.has(a.resource)) try {
                  await this.tree.expand(a);
                } catch {}
              }));
            }
          }
          e && Vl("code/didResolveExplorer");
        });
      this.progressService.withProgress({
        location: 1,
        delay: this.layoutService.isRestored() ? 800 : 1500
      }, o => s), await s, this.decorationsProvider || (this.decorationsProvider = new hEa(this.explorerService, this.contextService), this._register(this.decorationService.registerDecorationsProvider(this.decorationsProvider)));
    }
    async selectResource(e, t = this._autoReveal, n = 0) {
      if (n === 2 || !e || !this.isBodyVisible()) return;
      this.setTreeInputPromise && (await this.setTreeInputPromise);
      let i = this.explorerService.findClosestRoot(e);
      for (; i && i.resource.toString() !== e.toString();) {
        try {
          await this.tree.expand(i);
        } catch {
          return this.selectResource(e, t, n + 1);
        }
        if (!i.children.size) i = null;else for (const r of i.children.values()) {
          if (this.uriIdentityService.extUri.isEqualOrParent(e, r.resource)) {
            i = r;
            break;
          }
          i = null;
        }
      }
      if (i) {
        if (i === this.tree.getInput()) {
          this.tree.setFocus([]), this.tree.setSelection([]);
          return;
        }
        try {
          i.nestedParent && (await this.tree.expand(i.nestedParent)), (t === !0 || t === "force") && this.tree.getRelativeTop(i) === null && this.tree.reveal(i, .5), this.tree.setFocus([i]), this.tree.setSelection([i]);
        } catch {
          return this.selectResource(e, t, n + 1);
        }
      }
    }
    itemsCopied(e, t, n) {
      this.fileCopiedContextKey.set(e.length > 0), this.resourceCutContextKey.set(t && e.length > 0), n?.forEach(i => this.tree.rerender(i)), t && e.forEach(i => this.tree.rerender(i));
    }
    expandAll() {
      this.explorerService.isEditable(void 0) && this.tree.domFocus(), this.tree.expandAll();
    }
    collapseAll() {
      this.explorerService.isEditable(void 0) && this.tree.domFocus();
      const e = this.tree.getInput();
      if (Array.isArray(e) && Kbk(this.tree, e)) {
        e.forEach(t => {
          t.children.forEach(n => this.tree.hasNode(n) && this.tree.collapse(n, !0));
        });
        return;
      }
      this.tree.collapseAll();
    }
    previousCompressedStat() {
      const e = this.tree.getFocus();
      if (!e.length) return;
      this.renderer.getCompressedNavigationController(e[0]).forEach(n => {
        n.previous(), this.updateCompressedNavigationContextKeys(n);
      });
    }
    nextCompressedStat() {
      const e = this.tree.getFocus();
      if (!e.length) return;
      this.renderer.getCompressedNavigationController(e[0]).forEach(n => {
        n.next(), this.updateCompressedNavigationContextKeys(n);
      });
    }
    firstCompressedStat() {
      const e = this.tree.getFocus();
      if (!e.length) return;
      this.renderer.getCompressedNavigationController(e[0]).forEach(n => {
        n.first(), this.updateCompressedNavigationContextKeys(n);
      });
    }
    lastCompressedStat() {
      const e = this.tree.getFocus();
      if (!e.length) return;
      this.renderer.getCompressedNavigationController(e[0]).forEach(n => {
        n.last(), this.updateCompressedNavigationContextKeys(n);
      });
    }
    updateCompressedNavigationContextKeys(e) {
      this.compressedFocusFirstContext.set(e.index === 0), this.compressedFocusLastContext.set(e.index === e.count - 1);
    }
    updateAnyCollapsedContext() {
      const e = this.tree.getInput();
      if (e === void 0) return;
      const t = Array.isArray(e) ? e : Array.from(e.children.values());
      this.viewHasSomeCollapsibleRootItem.set(Ybk(this.tree, t)), this.storeTreeViewState();
    }
    hasPhantomElements() {
      return !!this.findProvider?.isShowingFilterResults();
    }
    dispose() {
      this.dragHandler?.dispose(), super.dispose();
    }
  };
dje.TREE_VIEW_STATE_STORAGE_KEY = "workbench.explorer.treeViewState", re([Po], dje.prototype, "fileCopiedContextKey", null), re([Po], dje.prototype, "resourceCutContextKey", null), dje = re([C(1, Jo), C(2, ah), C(3, wt), C(4, ei), C(5, Om), C(6, hn), C(7, ys), C(8, Vx), C(9, Vc), C(10, Yr), C(11, Tn), C(12, qt), C(13, _ae), C(14, pc), C(15, Gr), C(16, jh), C(17, _a), C(18, tk), C(19, _n), C(20, Fu), C(21, Mi), C(22, xa), C(23, Wn), C(24, zs), C(25, Mv)], dje);
function Qbk(e, t) {
  e.classList.add("file-icon-themable-tree"), e.classList.add("show-file-icons");
  const n = i => {
    e.classList.toggle("align-icons-and-twisties", i.hasFileIcons && !i.hasFolderIcons), e.classList.toggle("hide-arrows", i.hidesExplorerArrows === !0);
  };
  return n(t.getFileIconTheme()), t.onDidFileIconThemeChange(n);
}
var xLm = he.or(he.and(lP, ZEe), he.and(lP.toNegated(), a4o.toNegated()));
Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.files.action.createFileFromExplorer",
      title: k(7291, null),
      f1: !1,
      icon: Oe.newFile,
      precondition: xLm,
      menu: {
        id: Le.ViewTitle,
        group: "navigation",
        when: he.equals("view", kH),
        order: 10
      }
    });
  }
  run(e) {
    e.get(Wn).executeCommand(kZn);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.files.action.createFolderFromExplorer",
      title: k(7292, null),
      f1: !1,
      icon: Oe.newFolder,
      precondition: xLm,
      menu: {
        id: Le.ViewTitle,
        group: "navigation",
        when: he.equals("view", kH),
        order: 20
      }
    });
  }
  run(e) {
    e.get(Wn).executeCommand(JIr);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.files.action.refreshFilesExplorer",
      title: De(7293, "Refresh Explorer"),
      f1: !0,
      icon: Oe.refresh,
      menu: {
        id: Le.ViewTitle,
        group: "navigation",
        when: he.equals("view", kH),
        order: 30
      },
      metadata: {
        description: De(7294, "Forces a refresh of the Explorer.")
      },
      precondition: d4o.negate()
    });
  }
  async run(e) {
    const t = e.get(Oc),
      n = e.get(tk);
    await t.openView(kH), await n.refresh();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.files.action.collapseExplorerFolders",
      title: De(7295, "Collapse Folders in Explorer"),
      f1: !0,
      icon: Oe.collapseAll,
      menu: {
        id: Le.ViewTitle,
        group: "navigation",
        when: he.equals("view", kH),
        order: 40
      },
      metadata: {
        description: De(7296, "Folds all folders in the Explorer.")
      }
    });
  }
  run(e) {
    const n = e.get(Oc).getViewWithId(kH);
    n !== null && n.collapseAll();
  }
}), I(), ut(), nt(), us(), ao(), ka(), di(), Sn(), oc(), xu(), dn(), bd(), lo(), qn(), Jt(), yu();