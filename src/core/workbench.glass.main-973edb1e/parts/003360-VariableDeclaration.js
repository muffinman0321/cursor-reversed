var gGE = class extends at {
    constructor(t) {
      super(), this.themeService = t;
    }
    set tree(t) {
      this._tree = t;
    }
    alignIconWithTwisty(t) {
      if (t.collapsibleState !== VB.None || !this.hasIcon(t)) return !1;
      if (this._tree) {
        const e = this._tree.getParentElement(t) || this._tree.getInput();
        return this.hasIcon(e) ? !!e.children && e.children.some(n => n.collapsibleState !== VB.None && !this.hasIcon(n)) : !!e.children && e.children.every(n => n.collapsibleState === VB.None || !this.hasIcon(n));
      } else return !1;
    }
    hasIcon(t) {
      if (this.themeService.getColorTheme().type === Lg.LIGHT ? t.icon : t.iconDark) return !0;
      if (t.resourceUri || t.themeIcon) {
        const n = this.themeService.getFileIconTheme();
        return (t.themeIcon ? t.themeIcon.id === Uxr.id : t.collapsibleState !== VB.None) ? n.hasFileIcons && n.hasFolderIcons : n.hasFileIcons;
      }
      return !1;
    }
  },
  n0b = class extends EY {
    constructor(t, e) {
      super(), this.getSelectedResources = e, this._register(this.onDidRun(n => {
        n.error && !Ra(n.error) && t.error(D(4004, null, n.error.message, n.action.id));
      }));
    }
    async runAction(t, e) {
      const n = this.getSelectedResources();
      let i,
        r = !1;
      n.length > 1 && (i = n.map(s => ((s.handle === e.$treeItemHandle || e.$selectedTreeItems) && (r = !0), {
        $treeViewId: e.$treeViewId,
        $treeItemHandle: s.handle
      }))), !r && i && (i = void 0), await t.run(e, i);
    }
  },
  yjc = class {
    constructor(t, e) {
      this.id = t, this.menuService = e, this._onDidChange = new Ze(), this.onDidChange = this._onDidChange.event, this.menuListener = Gi.onDidChangeMenu(n => {
        n.has(this.getMenuId()) && (this.entireMenuCtxCache = void 0);
      });
    }
    getResourceActions(t) {
      return this.getActions(this.getMenuId(), t).primary;
    }
    getResourceContextActions(t) {
      return this.getActions(this.getMenuId(), t).secondary;
    }
    setContextKeyService(t) {
      this.contextKeyService = t;
    }
    filterNonUniversalActions(t, e) {
      const n = new Set(e.map(i => i.id));
      for (const i of t) {
        const r = i.keys();
        for (const s of r) n.has(s) || i.delete(s);
      }
    }
    buildMenu(t) {
      const e = [];
      for (const n of t) n.size > 0 && (e.length && e.push(new Qh()), e.push(...n.values()));
      return e;
    }
    createGroups(t) {
      const e = [];
      let n = new Map();
      for (const i of t) i instanceof Qh ? (e.push(n), n = new Map()) : n.set(i.id, i);
      return e.push(n), e;
    }
    getElementOverlayContexts(t) {
      return new Map([["view", this.id], ["viewItem", t.contextValue]]);
    }
    getEntireMenuContexts() {
      return this.entireMenuCtxCache || (this.entireMenuCtxCache = this.menuService.getMenuContexts(this.getMenuId())), this.entireMenuCtxCache;
    }
    getMenuId() {
      return Nt.ViewItemContext;
    }
    getActions(t, e) {
      if (!this.contextKeyService) return {
        primary: [],
        secondary: []
      };
      let n = [],
        i = [];
      for (let r = 0; r < e.length; r++) {
        const s = e[r],
          o = this.contextKeyService.createOverlay(this.getElementOverlayContexts(s)),
          a = this.menuService.getMenuActions(t, o, {
            shouldForwardArgs: !0
          }),
          l = $2r(a, "inline");
        r === 0 ? (n = this.createGroups(l.primary), i = this.createGroups(l.secondary)) : (this.filterNonUniversalActions(n, l.primary), this.filterNonUniversalActions(i, l.secondary));
      }
      return {
        primary: this.buildMenu(n),
        secondary: this.buildMenu(i)
      };
    }
    dispose() {
      this.contextKeyService = void 0, this._onDidChange.dispose(), this.menuListener.dispose();
    }
  };
yjc = Ae([F(1, Db)], yjc);
var Sjc = class extends _jc {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b) {
    super(t, e, i, r, s, o, a, l, c, u, d, p, h, g, _, b), this.extensionId = n, this.extensionService = f;
  }
  activate() {
    this.activated || (this.createTree(), this.progressService.withProgress({
      location: this.id
    }, () => this.extensionService.activateByEvent(`onView:${this.id}`)).then(() => pd(2e3)).then(() => {
      this.updateMessage();
    }), this.activated = !0);
  }
};
Sjc = Ae([F(3, Ul), F(4, _n), F(5, sr), F(6, fi), F(7, HS), F(8, Og), F(9, Nl), F(10, $r), F(11, KS), F(12, Dr), F(13, iv), F(14, nd), F(15, Ere), F(16, Ni), F(17, oc)], Sjc);
var kjc = class {
  constructor(t, e, n, i, r) {
    this.treeId = t, this.labelService = e, this.instantiationService = n, this.treeViewsDragAndDropService = i, this.logService = r, this.treeItemsTransfer = TD.getInstance(), this.treeMimeType = `application/vnd.code.tree.${t.toLowerCase()}`;
  }
  set controller(t) {
    this.dndController = t;
  }
  handleDragAndLog(t, e, n, i) {
    return t.handleDrag(e, n, i).then(r => {
      if (r) {
        const s = [];
        for (const o of r) o[0] !== this.treeMimeType && t.dragMimeTypes.findIndex(a => a === o[0]) < 0 && s.push(o[0]);
        s.length && this.logService.warn(`Drag and drop controller for tree ${this.treeId} adds the following data transfer types but does not declare them in dragMimeTypes: ${s.join(", ")}`);
      }
      return r;
    });
  }
  addExtensionProvidedTransferTypes(t, e) {
    if (!t.dataTransfer || !this.dndController) return;
    const n = xi();
    this.dragCancellationToken = new Al(), this.treeViewsDragAndDropService.addDragOperationTransfer(n, this.handleDragAndLog(this.dndController, e, n, this.dragCancellationToken.token)), this.treeItemsTransfer.setData([new F3e(n)], F3e.prototype), t.dataTransfer.clearData(Zk.text), this.dndController.dragMimeTypes.find(i => i === Zk.uriList) && t.dataTransfer?.setData(dF.RESOURCES, ""), this.dndController.dragMimeTypes.forEach(i => {
      t.dataTransfer?.setData(i, "");
    });
  }
  addResourceInfoToTransfer(t, e) {
    if (e.length && t.dataTransfer) {
      this.instantiationService.invokeFunction(i => LMn(i, e, t));
      const n = e.filter(i => i.scheme === Mt.file).map(i => i.fsPath);
      n.length && t.dataTransfer.setData(woe.FILES, JSON.stringify(n));
    }
  }
  onDragStart(t, e) {
    if (e.dataTransfer) {
      const n = t.getData(),
        i = [],
        r = {
          id: this.treeId,
          itemHandles: []
        };
      n.forEach(s => {
        r.itemHandles.push(s.handle), s.resourceUri && i.push(st.revive(s.resourceUri));
      }), this.addResourceInfoToTransfer(e, i), this.addExtensionProvidedTransferTypes(e, r.itemHandles), e.dataTransfer.setData(this.treeMimeType, JSON.stringify(r));
    }
  }
  debugLog(t) {
    t.size ? this.logService.debug(`TreeView dragged mime types: ${Array.from(t).join(", ")}`) : this.logService.debug("TreeView dragged with no supported mime types.");
  }
  onDragOver(t, e, n, i, r) {
    const s = ePr(r.dataTransfer),
      o = new Set(Array.from(s, c => c[0]));
    if (r.dataTransfer) {
      for (const c of r.dataTransfer.items) if (c.kind === "file" || c.type === dF.RESOURCES.toLowerCase()) {
        o.add(Zk.uriList);
        break;
      }
    }
    this.debugLog(o);
    const a = this.dndController;
    return !a || !r.dataTransfer || a.dropMimeTypes.length === 0 ? !1 : Array.from(o).some((c, u) => c === this.treeMimeType ? !0 : a.dropMimeTypes.indexOf(c) >= 0) ? {
      accept: !0,
      bubble: sna.Down,
      autoExpand: !0
    } : !1;
  }
  getDragURI(t) {
    return this.dndController ? t.resourceUri ? st.revive(t.resourceUri).toString() : t.handle : null;
  }
  getDragLabel(t) {
    if (!this.dndController) return;
    if (t.length > 1) return String(t.length);
    const e = t[0];
    return e.label ? cO(e.label.label) ? e.label.label.value : e.label.label : e.resourceUri ? this.labelService.getUriLabel(st.revive(e.resourceUri)) : void 0;
  }
  async drop(t, e, n, i, r) {
    const s = this.dndController;
    if (!r.dataTransfer || !s) return;
    let o, a;
    this.treeItemsTransfer.hasData(F3e.prototype) && (a = this.treeItemsTransfer.getData(F3e.prototype)[0].identifier);
    const l = ePr(r.dataTransfer, !0),
      c = new Mbn();
    for (const [d, h] of l) if ((d === this.treeMimeType || s.dropMimeTypes.includes(d) || h.asFile() && s.dropMimeTypes.includes(dF.FILES.toLowerCase())) && (c.append(d, h), d === this.treeMimeType)) try {
      o = JSON.parse(await h.asString());
    } catch {}
    const u = await this.treeViewsDragAndDropService.removeDragOperationTransfer(a);
    if (u) for (const [d, h] of u) c.append(d, h);
    return s.handleDrop(c, e, Qs.None, a, o?.id, o?.itemHandles);
  }
  onDragEnd(t) {
    t.dataTransfer?.dropEffect === "none" && this.dragCancellationToken?.cancel();
  }
  dispose() {}
};
kjc = Ae([F(1, Kp), F(2, _n), F(3, vqi), F(4, Ni)], kjc);
function i0b(t) {
  const e = [];
  for (const n of t) if (n.checkbox !== void 0) {
    const i = o => {
      for (const a of o.children ?? []) a.checkbox !== void 0 && o.checkbox !== void 0 && a.checkbox.isChecked !== o.checkbox.isChecked && (a.checkbox.isChecked = o.checkbox.isChecked, e.push(a), i(a));
    };
    i(n);
    const r = new Set(),
      s = o => {
        if (o.parent && o.parent.checkbox !== void 0 && o.parent.children) {
          if (r.has(o.parent)) return;
          r.add(o.parent);
          let a = !1,
            l = !1;
          for (const c of o.parent.children) {
            if (a && l) break;
            c.checkbox !== void 0 && (c.checkbox.isChecked ? l = !0 : a = !0);
          }
          l && !a && o.parent.checkbox.isChecked !== !0 ? (o.parent.checkbox.isChecked = !0, e.push(o.parent), s(o.parent)) : a && o.parent.checkbox.isChecked !== !1 && (o.parent.checkbox.isChecked = !1, e.push(o.parent), s(o.parent));
        }
      };
    s(n);
  }
  return t.concat(e);
}
sa(), dk(), fU(), E(), Lt(), Ve(), dk(), E(), Lt(), qn(), dk(), YT(), nu(), wg(), Vi(), ur(), kt(), kc(), Gu(), ds(), qt(), ao(), Ve(), FT(), rit(), gu(), ss(), RC(), M_(), Gs(), Jnt(), Nse(), Oa(), jl(), na(), Sn(), PO(), US(), NT(), xz(), E(), Lt(), vs(), v_();
var r0b = Xa("remote-explorer-get-started", yt.star, D(8903, null)),
  s0b = Xa("remote-explorer-documentation", yt.book, D(8904, null)),
  uHR = Xa("remote-explorer-feedback", yt.twitter, D(8905, null)),
  o0b = Xa("remote-explorer-review-issues", yt.issues, D(8906, null)),
  a0b = Xa("remote-explorer-report-issues", yt.comment, D(8907, null)),
  vGE = Xa("remote-explorer-view-icon", yt.remoteExplorer, D(8908, null)),
  l0b = Xa("ports-view-icon", yt.plug, D(8909, null)),
  dHR = Xa("ports-view-icon", yt.plug, D(8910, null)),
  c0b = Xa("private-ports-view-icon", yt.lock, D(8911, null)),
  _GE = Xa("ports-forward-icon", yt.plus, D(8912, null)),
  bGE = Xa("ports-stop-forward-icon", yt.x, D(8913, null)),
  yGE = Xa("ports-open-browser-icon", yt.globe, D(8914, null)),
  SGE = Xa("ports-open-preview-icon", yt.openPreview, D(8915, null)),
  kGE = Xa("ports-copy-address-icon", yt.clippy, D(8916, null)),
  u0b = Xa("ports-label-icon", yt.tag, D(8917, null)),
  wGE = Xa("ports-forwarded-without-process-icon", yt.circleOutline, D(8918, null)),
  CGE = Xa("ports-forwarded-with-process-icon", yt.circleFilled, D(8919, null));
fo(), Ri(), g2(), Xnt(), Ip(), Rk(), L2(), vs(), pM(), lR(), f1();
var TGE = new pn("openPreviewEnabled", !1),
  EGE = class {
    constructor(t) {
      this.remoteExplorerService = t, this.headerRowHeight = 22;
    }
    getHeight(t) {
      return t.tunnelType === D7.Add && !this.remoteExplorerService.getEditableData(void 0) ? 30 : 22;
    }
  },
  wjc = class {
    constructor(t, e) {
      this.remoteExplorerService = t, this.tunnelService = e, this._candidates = new Map(), this.input = {
        label: D(8948, null),
        icon: void 0,
        tunnelType: D7.Add,
        hasRunningProcess: !1,
        remoteHost: "",
        remotePort: 0,
        processDescription: "",
        tooltipPostfix: "",
        iconTooltip: "",
        portTooltip: "",
        processTooltip: "",
        originTooltip: "",
        privacyTooltip: "",
        source: {
          source: Jrn.User,
          description: ""
        },
        protocol: lU.Http,
        privacy: {
          id: xpe.Private,
          themeIcon: c0b.id,
          label: D(8949, null)
        },
        strip: () => {}
      }, this.model = t.tunnelModel, this.onForwardedPortsChanged = sn.any(this.model.onForwardPort, this.model.onClosePort, this.model.onPortName, this.model.onCandidatesChanged);
    }
    get all() {
      const t = [];
      return this._candidates = new Map(), this.model.candidates.forEach(e => {
        this._candidates.set(WC(e.host, e.port), e);
      }), (this.model.forwarded.size > 0 || this.remoteExplorerService.getEditableData(void 0)) && t.push(...this.forwarded), this.model.detected.size > 0 && t.push(...this.detected), t.push(this.input), t;
    }
    addProcessInfoFromCandidate(t) {
      const e = WC(t.remoteHost, t.remotePort);
      this._candidates.has(e) && (t.processDescription = this._candidates.get(e).detail);
    }
    get forwarded() {
      return Array.from(this.model.forwarded.values()).map(e => {
        const n = sue.createFromTunnel(this.remoteExplorerService, this.tunnelService, e);
        return this.addProcessInfoFromCandidate(n), n;
      }).sort((e, n) => e.remotePort === n.remotePort ? e.remoteHost < n.remoteHost ? -1 : 1 : e.remotePort < n.remotePort ? -1 : 1);
    }
    get detected() {
      return Array.from(this.model.detected.values()).map(t => {
        const e = sue.createFromTunnel(this.remoteExplorerService, this.tunnelService, t, D7.Detected, !1);
        return this.addProcessInfoFromCandidate(e), e;
      });
    }
    isEmpty() {
      return this.detected.length === 0 && (this.forwarded.length === 0 || this.forwarded.length === 1 && this.forwarded[0].tunnelType === D7.Add && !this.remoteExplorerService.getEditableData(void 0));
    }
  };
wjc = Ae([F(0, l3), F(1, e5)], wjc);
function nVi(t) {
  return {
    label: "",
    tunnel: t,
    editId: iue.None,
    tooltip: ""
  };
}
var IGE = class {
    constructor() {
      this.label = "", this.tooltip = "", this.weight = 1, this.minimumWidth = 40, this.maximumWidth = 40, this.templateId = "actionbar";
    }
    project(t) {
      if (t.tunnelType === D7.Add) return nVi(t);
      const e = t.processDescription ? CGE : wGE;
      let n = "";
      return t instanceof sue && (n = `${t.iconTooltip} ${t.tooltipPostfix}`), {
        label: "",
        icon: e,
        tunnel: t,
        editId: iue.None,
        tooltip: n
      };
    }
  },
  xGE = class {
    constructor() {
      this.label = D(8950, null), this.tooltip = D(8951, null), this.weight = 1, this.templateId = "actionbar";
    }
    project(t) {
      const e = t.tunnelType === D7.Add,
        n = t.label;
      let i = "";
      return t instanceof sue && !e ? i = `${t.portTooltip} ${t.tooltipPostfix}` : i = n, {
        label: n,
        tunnel: t,
        menuId: Nt.TunnelPortInline,
        editId: t.tunnelType === D7.Add ? iue.New : iue.Label,
        tooltip: i
      };
    }
  },
  AGE = class Fmy {
    constructor() {
      this.label = D(8952, null), this.tooltip = D(8953, null), this.weight = 1, this.templateId = "actionbar";
    }
    project(e) {
      if (e.tunnelType === D7.Add) return nVi(e);
      const n = e.localAddress ?? "";
      let i = n;
      return e instanceof sue && (i = e.tooltipPostfix), {
        label: n,
        menuId: Nt.TunnelLocalAddressInline,
        tunnel: e,
        editId: iue.LocalPort,
        tooltip: i,
        markdownTooltip: n ? Fmy.getHoverText(n) : void 0
      };
    }
    static getHoverText(e) {
      return function (n) {
        const i = n.getValue("editor");
        let r = "";
        i.multiCursorModifier === "ctrlCmd" ? vr ? r = D(8954, null) : r = D(8955, null) : vr ? r = D(8956, null) : r = D(8957, null);
        const s = new zg("", !0),
          o = e.startsWith("http") ? e : `http://${e}`;
        return s.appendLink(o, "Follow link").appendMarkdown(` (${r})`);
      };
    }
  },
  RGE = class {
    constructor() {
      this.label = D(8958, null), this.tooltip = D(8959, null), this.weight = 2, this.templateId = "actionbar";
    }
    project(t) {
      return t.tunnelType === D7.Add ? nVi(t) : {
        label: t.processDescription ?? "",
        tunnel: t,
        editId: iue.None,
        tooltip: t instanceof sue ? t.processTooltip : ""
      };
    }
  },
  PGE = class {
    constructor() {
      this.label = D(8960, null), this.tooltip = D(8961, null), this.weight = 1, this.templateId = "actionbar";
    }
    project(t) {
      if (t.tunnelType === D7.Add) return nVi(t);
      const e = t.source.description,
        n = `${t instanceof sue ? t.originTooltip : ""}. ${t instanceof sue ? t.tooltipPostfix : ""}`;
      return {
        label: e,
        menuId: Nt.TunnelOriginInline,
        tunnel: t,
        editId: iue.None,
        tooltip: n
      };
    }
  },
  MGE = class {
    constructor() {
      this.label = D(8962, null), this.tooltip = D(8963, null), this.weight = 1, this.templateId = "actionbar";
    }
    project(t) {
      if (t.tunnelType === D7.Add) return nVi(t);
      const e = t.privacy?.label;
      let n = "";
      return t instanceof sue && (n = `${t.privacy.label} ${t.tooltipPostfix}`), {
        label: e,
        tunnel: t,
        icon: {
          id: t.privacy.themeIcon
        },
        editId: iue.None,
        tooltip: n
      };
    }
  },
  Cjc = class {
    constructor(t, e, n, i, r, s, o) {
      this.instantiationService = t, this.contextKeyService = e, this.menuService = n, this.contextViewService = i, this.remoteExplorerService = r, this.commandService = s, this.configurationService = o, this.templateId = "actionbar", this._hoverDelegate = m2("mouse");
    }
    set actionRunner(t) {
      this._actionRunner = t;
    }
    renderTemplate(t) {
      const e = gr(t, wi(".ports-view-actionbar-cell")),
        n = gr(e, wi(".ports-view-actionbar-cell-icon")),
        i = new Pt(),
        r = new Pt();
      i.add(r);
      const s = i.add(new ERe(e, {
          supportHighlights: !0,
          hoverDelegate: this._hoverDelegate
        })),
        o = gr(e, wi(".actions")),
        a = i.add(new cR(o, {
          actionViewItemProvider: vRe.bind(void 0, this.instantiationService),
          hoverDelegate: this._hoverDelegate
        }));
      return {
        label: s,
        icon: n,
        actionBar: a,
        container: e,
        templateDisposables: i,
        elementDisposables: r
      };
    }
    renderElement(t, e, n) {
      n.actionBar.clear(), n.icon.className = "ports-view-actionbar-cell-icon", n.icon.style.display = "none", n.label.setLabel(""), n.label.element.style.display = "none", n.container.style.height = "22px", n.button && (n.button.element.style.display = "none"), n.container.style.paddingLeft = "0px", n.elementDisposables.clear();
      let i;
      t.editId === iue.New && (i = this.remoteExplorerService.getEditableData(void 0)) ? this.renderInputBox(n, i) : (i = this.remoteExplorerService.getEditableData(t.tunnel, t.editId), i ? this.renderInputBox(n, i) : t.tunnel.tunnelType === D7.Add && t.menuId === Nt.TunnelPortInline ? this.renderButton(t, n) : this.renderActionBarItem(t, n));
    }
    renderButton(t, e) {
      e.container.style.paddingLeft = "7px", e.container.style.height = "28px", e.button = e.elementDisposables.add(new yRe(e.container, X1t)), e.button.label = t.label, e.button.element.title = t.tooltip, e.elementDisposables.add(e.button.onDidClick(() => {
        this.commandService.executeCommand(dQ.INLINE_ID);
      }));
    }
    tunnelContext(t) {
      let e;
      return t instanceof sue && (e = t.strip()), e || (e = {
        tunnelType: t.tunnelType,
        remoteHost: t.remoteHost,
        remotePort: t.remotePort,
        localAddress: t.localAddress,
        protocol: t.protocol,
        localUri: t.localUri,
        localPort: t.localPort,
        name: t.name,
        closeable: t.closeable,
        source: t.source,
        privacy: t.privacy,
        processDescription: t.processDescription,
        label: t.label
      }), e;
    }
    renderActionBarItem(t, e) {
      e.label.element.style.display = "flex", e.label.setLabel(t.label, void 0, {
        title: t.markdownTooltip ? {
          markdown: t.markdownTooltip(this.configurationService),
          markdownNotSupportedFallback: t.tooltip
        } : t.tooltip,
        extraClasses: t.menuId === Nt.TunnelLocalAddressInline ? ["ports-view-actionbar-cell-localaddress"] : void 0
      }), e.actionBar.context = this.tunnelContext(t.tunnel), e.container.style.paddingLeft = "10px";
      const n = [["view", v3t], [iVi.key, t.tunnel.tunnelType], [rVi.key, t.tunnel.closeable], [Tjc.key, t.tunnel.privacy.id], [zKs.key, t.tunnel.protocol]],
        i = this.contextKeyService.createOverlay(n);
      if (t.menuId) {
        const r = e.elementDisposables.add(this.menuService.createMenu(t.menuId, i));
        let s = Vnt(r.getActions({
          shouldForwardArgs: !0
        }));
        if (s) {
          const o = s.filter(a => a.id.toLowerCase().indexOf("label") >= 0);
          o.length > 1 && (o.sort((a, l) => a.label.length - l.label.length), o.pop(), s = s.filter(a => o.indexOf(a) < 0)), e.actionBar.push(s, {
            icon: !0,
            label: !1
          }), this._actionRunner && (e.actionBar.actionRunner = this._actionRunner);
        }
      }
      t.icon && (e.icon.className = `ports-view-actionbar-cell-icon ${ni.asClassName(t.icon)}`, e.icon.title = t.tooltip, e.icon.style.display = "inline");
    }
    renderInputBox(t, e) {
      this.inputDone && (this.inputDone(!1, !1), this.inputDone = void 0);
      const {
        container: n
      } = t;
      n.style.paddingLeft = "5px";
      const i = e.startingValue || "",
        r = new Qbn(n, this.contextViewService, {
          ariaLabel: D(8964, null),
          validationOptions: {
            validation: a => {
              const l = e.validationMessage(a);
              return l ? {
                content: l.content,
                formatContent: !0,
                type: l.severity === ii.Error ? Eoe.ERROR : Eoe.INFO
              } : null;
            }
          },
          placeholder: e.placeholder || "",
          inputBoxStyles: gRe
        });
      r.value = i, r.focus(), r.select({
        start: 0,
        end: e.startingValue ? e.startingValue.length : 0
      });
      const s = aZ(async (a, l) => {
        Bc(o), this.inputDone && (this.inputDone = void 0), r.element.style.display = "none";
        const c = r.value;
        if (l) return e.onFinish(c, a);
      });
      this.inputDone = s;
      const o = [r, X0(r.inputElement, Mr.KEY_DOWN, async a => {
        if (a.equals(Xe.Enter)) return a.stopPropagation(), r.validate() !== Eoe.ERROR ? s(!0, !0) : s(!1, !0);
        if (a.equals(Xe.Escape)) return a.preventDefault(), a.stopPropagation(), s(!1, !0);
      }), si(r.inputElement, Mr.BLUR, () => s(r.validate() !== Eoe.ERROR, !0))];
      t.elementDisposables.add(On(() => {
        s(!1, !1);
      }));
    }
    disposeElement(t, e, n, i) {
      n.elementDisposables.clear();
    }
    disposeTemplate(t) {
      t.templateDisposables.dispose();
    }
  };
Cjc = Ae([F(0, _n), F(1, Dr), F(2, Db), F(3, XN), F(4, l3), F(5, sr), F(6, fi)], Cjc);
var sue = class u_u {
    constructor(e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _) {
      this.tunnelType = e, this.remoteHost = n, this.remotePort = i, this.source = r, this.hasRunningProcess = s, this.protocol = o, this.localUri = a, this.localAddress = l, this.localPort = c, this.closeable = u, this.name = d, this.runningProcess = h, this.pid = p, this._privacy = f, this.remoteExplorerService = g, this.tunnelService = _;
    }
    static createFromTunnel(e, n, i, r = D7.Forwarded, s) {
      return new u_u(r, i.remoteHost, i.remotePort, i.source, !!i.hasRunningProcess, i.protocol, i.localUri, i.localAddress, i.localPort, s === void 0 ? i.closeable : s, i.name, i.runningProcess, i.pid, i.privacy, e, n);
    }
    strip() {
      return new u_u(this.tunnelType, this.remoteHost, this.remotePort, this.source, this.hasRunningProcess, this.protocol, this.localUri, this.localAddress, this.localPort, this.closeable, this.name, this.runningProcess, this.pid, this._privacy);
    }
    get label() {
      if (this.tunnelType === D7.Add && this.name) return this.name;
      const e = s4e(this.remoteHost) || TPe(this.remoteHost) ? `${this.remotePort}` : `${this.remoteHost}:${this.remotePort}`;
      return this.name ? `${this.name} (${e})` : e;
    }
    set processDescription(e) {
      this.runningProcess = e;
    }
    get processDescription() {
      let e = "";
      return this.runningProcess ? (this.pid && this.remoteExplorerService?.namedProcesses.has(this.pid) ? e = this.remoteExplorerService.namedProcesses.get(this.pid) : e = this.runningProcess.replace(/\0/g, " ").trim(), this.pid && (e += ` (${this.pid})`)) : this.hasRunningProcess && (e = D(8965, null)), e;
    }
    get tooltipPostfix() {
      let e;
      return this.localAddress ? e = D(8966, null, this.remoteHost, this.remotePort, this.localAddress) : e = D(8967, null, this.remoteHost, this.remotePort), e;
    }
    get iconTooltip() {
      return this.tunnelType === D7.Add ? this.label : `${this.processDescription ? D(8968, null) : D(8969, null)}`;
    }
    get portTooltip() {
      return this.tunnelType === D7.Add ? "" : `${this.name ? D(8970, null, this.name) : ""}`;
    }
    get processTooltip() {
      return this.processDescription ?? "";
    }
    get originTooltip() {
      return this.source.description;
    }
    get privacy() {
      return this.tunnelService?.privacyOptions ? this.tunnelService?.privacyOptions.find(e => e.id === this._privacy) ?? {
        id: "",
        themeIcon: yt.question.id,
        label: D(8971, null)
      } : {
        id: xpe.Private,
        themeIcon: c0b.id,
        label: D(8972, null)
      };
    }
  },
  iVi = new pn("tunnelType", D7.Add, !0),
  rVi = new pn("tunnelCloseable", !1, !0),
  Tjc = new pn("tunnelPrivacy", void 0, !0),
  d0b = new pn("tunnelPrivacyEnabled", !1, !0),
  zKs = new pn("tunnelProtocol", lU.Http, !0),
  VKs = new pn("tunnelViewFocus", !1, D(8973, null)),
  sVi = "tunnelViewSelection",
  DGE = new pn(sVi, void 0, !0),
  h0b = "tunnelViewMultiSelection",
  p0b = new pn(h0b, void 0, !0),
  m0b = new pn("portChangable", !1, !0),
  f0b = new pn("protocolChangable", !0, !0),
  uQe = class extends lQe {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _) {
      super(e, n, i, s, r, a, o, l, h, f), this.viewModel = t, this.quickInputService = c, this.commandService = u, this.menuService = d, this.remoteExplorerService = p, this.tunnelService = g, this.contextViewService = _, this.tableDisposables = this._register(new Pt()), this.isEditing = !1, this.titleActions = [], this.lastFocus = [], this.height = 0, this.width = 0, this.tunnelTypeContext = iVi.bindTo(r), this.tunnelCloseableContext = rVi.bindTo(r), this.tunnelPrivacyContext = Tjc.bindTo(r), this.tunnelPrivacyEnabledContext = d0b.bindTo(r), this.tunnelPrivacyEnabledContext.set(g.canChangePrivacy), this.protocolChangableContextKey = f0b.bindTo(r), this.protocolChangableContextKey.set(g.canChangeProtocol), this.tunnelProtocolContext = zKs.bindTo(r), this.tunnelViewFocusContext = VKs.bindTo(r), this.tunnelViewSelectionContext = DGE.bindTo(r), this.tunnelViewMultiSelectionContext = p0b.bindTo(r), this.portChangableContextKey = m0b.bindTo(r);
      const b = this.contextKeyService.createOverlay([["view", uQe.ID]]),
        y = this._register(this.menuService.createMenu(Nt.TunnelTitle, b)),
        S = () => {
          this.titleActions = Vnt(y.getActions()), this.updateActions();
        };
      this._register(y.onDidChange(S)), S(), this._register(On(() => {
        this.titleActions = [];
      })), this.registerPrivacyActions(), this._register(sn.once(this.tunnelService.onAddedTunnelProvider)(() => {
        let k = !1;
        this.tunnelPrivacyEnabledContext.get() === !1 && (this.tunnelPrivacyEnabledContext.set(g.canChangePrivacy), k = !0), this.protocolChangableContextKey.get() === !0 && (this.protocolChangableContextKey.set(g.canChangeProtocol), k = !0), k && (S(), this.registerPrivacyActions(), this.createTable(), this.table?.layout(this.height, this.width));
      }));
    }
    registerPrivacyActions() {
      for (const t of this.tunnelService.privacyOptions) {
        const e = `remote.tunnel.privacy${t.id}`;
        us.registerCommand(e, Ijc.handler(t.id)), Gi.appendMenuItem(Nt.TunnelPrivacy, {
          order: 0,
          command: {
            id: e,
            title: t.label,
            toggled: Tjc.isEqualTo(t.id)
          }
        });
      }
    }
    get portCount() {
      return this.remoteExplorerService.tunnelModel.forwarded.size + this.remoteExplorerService.tunnelModel.detected.size;
    }
    createTable() {
      if (!this.panelContainer) return;
      this.tableDisposables.clear(), ay(this.panelContainer);
      const t = gr(this.panelContainer, wi(".customview-tree"));
      t.classList.add("ports-view"), t.classList.add("file-icon-themable-tree", "show-file-icons");
      const e = new Cjc(this.instantiationService, this.contextKeyService, this.menuService, this.contextViewService, this.remoteExplorerService, this.commandService, this.configurationService),
        n = [new IGE(), new xGE(), new AGE(), new RGE()];
      this.tunnelService.canChangePrivacy && n.push(new MGE()), n.push(new PGE()), this.table = this.instantiationService.createInstance(QPr, "RemoteTunnels", t, new EGE(this.remoteExplorerService), n, [e], {
        keyboardNavigationLabelProvider: {
          getKeyboardNavigationLabel: o => o.label
        },
        multipleSelectionSupport: !0,
        accessibilityProvider: {
          getAriaLabel: o => o instanceof sue ? `${o.tooltipPostfix} ${o.portTooltip} ${o.iconTooltip} ${o.processTooltip} ${o.originTooltip} ${this.tunnelService.canChangePrivacy ? o.privacy.label : ""}` : o.label,
          getWidgetAriaLabel: () => D(8974, null)
        },
        openOnSingleClick: !0
      });
      const i = this.tableDisposables.add(new EY());
      e.actionRunner = i, this.tableDisposables.add(this.table), this.tableDisposables.add(this.table.onContextMenu(o => this.onContextMenu(o, i))), this.tableDisposables.add(this.table.onMouseDblClick(o => this.onMouseDblClick(o))), this.tableDisposables.add(this.table.onDidChangeFocus(o => this.onFocusChanged(o))), this.tableDisposables.add(this.table.onDidChangeSelection(o => this.onSelectionChanged(o))), this.tableDisposables.add(this.table.onDidFocus(() => this.tunnelViewFocusContext.set(!0))), this.tableDisposables.add(this.table.onDidBlur(() => this.tunnelViewFocusContext.set(!1)));
      const r = () => this.table?.splice(0, Number.POSITIVE_INFINITY, this.viewModel.all);
      r();
      let s = this.portCount;
      this.tableDisposables.add(sn.debounce(this.viewModel.onForwardedPortsChanged, (o, a) => a, 50)(() => {
        const o = this.portCount;
        (s === 0 || o === 0) && s !== o && this._onDidChangeViewWelcomeState.fire(), s = o, r();
      })), this.tableDisposables.add(this.table.onMouseClick(o => {
        if (this.hasOpenLinkModifier(o.browserEvent) && this.table) {
          const a = this.table.getSelectedElements();
          (a.length === 0 || a.length === 1 && a[0] === o.element) && this.commandService.executeCommand(rIe.ID, o.element);
        }
      })), this.tableDisposables.add(this.table.onDidOpen(o => {
        !o.element || o.element.tunnelType !== D7.Forwarded || o.browserEvent?.type === "dblclick" && this.commandService.executeCommand(jpt.ID);
      })), this.tableDisposables.add(this.remoteExplorerService.onDidChangeEditable(o => {
        this.isEditing = !!this.remoteExplorerService.getEditableData(o?.tunnel, o?.editId), this._onDidChangeViewWelcomeState.fire(), this.isEditing || t.classList.remove("highlight"), r(), this.isEditing ? (t.classList.add("highlight"), o || this.table?.reveal(this.table.indexOf(this.viewModel.input))) : (o && o.tunnel.tunnelType !== D7.Add && this.table?.setFocus(this.lastFocus), this.focus());
      }));
    }
    renderBody(t) {
      super.renderBody(t), this.panelContainer = gr(t, wi(".tree-explorer-viewlet-tree-view")), this.createTable();
    }
    shouldShowWelcome() {
      return this.viewModel.isEmpty() && !this.isEditing;
    }
    focus() {
      super.focus(), this.table?.domFocus();
    }
    onFocusChanged(t) {
      t.indexes.length > 0 && t.elements.length > 0 && (this.lastFocus = [...t.indexes]);
      const e = t.elements,
        n = e && e.length ? e[0] : void 0;
      n ? (this.tunnelViewSelectionContext.set(WC(n.remoteHost, n.remotePort)), this.tunnelTypeContext.set(n.tunnelType), this.tunnelCloseableContext.set(!!n.closeable), this.tunnelPrivacyContext.set(n.privacy.id), this.tunnelProtocolContext.set(n.protocol === lU.Https ? lU.Https : lU.Http), this.portChangableContextKey.set(!!n.localPort)) : (this.tunnelTypeContext.reset(), this.tunnelViewSelectionContext.reset(), this.tunnelCloseableContext.reset(), this.tunnelPrivacyContext.reset(), this.tunnelProtocolContext.reset(), this.portChangableContextKey.reset());
    }
    hasOpenLinkModifier(t) {
      const e = this.configurationService.getValue("editor");
      let n = !1;
      return e.multiCursorModifier === "ctrlCmd" ? n = t.altKey : vr ? n = t.metaKey : n = t.ctrlKey, n;
    }
    onSelectionChanged(t) {
      const e = t.elements;
      e.length > 1 ? this.tunnelViewMultiSelectionContext.set(e.map(n => WC(n.remoteHost, n.remotePort))) : this.tunnelViewMultiSelectionContext.set(void 0);
    }
    onContextMenu(t, e) {
      if (t.element !== void 0 && !(t.element instanceof sue)) return;
      t.browserEvent.preventDefault(), t.browserEvent.stopPropagation();
      const n = t.element;
      n ? (this.table?.setFocus([this.table.indexOf(n)]), this.tunnelTypeContext.set(n.tunnelType), this.tunnelCloseableContext.set(!!n.closeable), this.tunnelPrivacyContext.set(n.privacy.id), this.tunnelProtocolContext.set(n.protocol), this.portChangableContextKey.set(!!n.localPort)) : (this.tunnelTypeContext.set(D7.Add), this.tunnelCloseableContext.set(!1), this.tunnelPrivacyContext.set(void 0), this.tunnelProtocolContext.set(void 0), this.portChangableContextKey.set(!1)), this.contextMenuService.showContextMenu({
        menuId: Nt.TunnelContext,
        menuActionOptions: {
          shouldForwardArgs: !0
        },
        contextKeyService: this.table?.contextKeyService,
        getAnchor: () => t.anchor,
        getActionViewItem: i => {
          const r = this.keybindingService.lookupKeybinding(i.id);
          if (r) return new Gve(i, i, {
            label: !0,
            keybinding: r.getLabel()
          });
        },
        onHide: i => {
          i && this.table?.domFocus();
        },
        getActionsContext: () => n?.strip(),
        actionRunner: e
      });
    }
    onMouseDblClick(t) {
      t.element || this.commandService.executeCommand(dQ.INLINE_ID);
    }
    layoutBody(t, e) {
      this.height = t, this.width = e, super.layoutBody(t, e), this.table?.layout(t, e);
    }
  };
uQe.ID = v3t, uQe.TITLE = xt(9005, "Ports"), uQe = Ae([F(2, Nl), F(3, Og), F(4, Dr), F(5, fi), F(6, _n), F(7, KS), F(8, oc), F(9, Pl), F(10, sr), F(11, Db), F(12, Ul), F(13, l3), F(14, iv), F(15, e5), F(16, XN)], uQe);
var NGE = class {
  constructor(t, e) {
    this.id = uQe.ID, this.name = uQe.TITLE, this.canToggleVisibility = !0, this.hideByDefault = !1, this.group = "details@0", this.order = -500, this.canMoveView = !0, this.containerIcon = l0b, this.ctorDescriptor = new qp(uQe, [t]), this.remoteAuthority = e.remoteAuthority ? e.remoteAuthority.split("+")[0] : void 0;
  }
};
function E3t(t) {
  return t && t.tunnelType && t.remoteHost && t.source;
}
var jpt;