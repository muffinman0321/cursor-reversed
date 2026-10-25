var dPy = class extends Ee {
    constructor(e) {
      super(), this.themeService = e;
    }
    set tree(e) {
      this._tree = e;
    }
    alignIconWithTwisty(e) {
      if (e.collapsibleState !== RF.None || !this.hasIcon(e)) return !1;
      if (this._tree) {
        const t = this._tree.getParentElement(e) || this._tree.getInput();
        return this.hasIcon(t) ? !!t.children && t.children.some(n => n.collapsibleState !== RF.None && !this.hasIcon(n)) : !!t.children && t.children.every(n => n.collapsibleState === RF.None || !this.hasIcon(n));
      } else return !1;
    }
    hasIcon(e) {
      if (this.themeService.getColorTheme().type === ef.LIGHT ? e.icon : e.iconDark) return !0;
      if (e.resourceUri || e.themeIcon) {
        const n = this.themeService.getFileIconTheme();
        return (e.themeIcon ? e.themeIcon.id === ewi.id : e.collapsibleState !== RF.None) ? n.hasFileIcons && n.hasFolderIcons : n.hasFileIcons;
      }
      return !1;
    }
  },
  dqp = class extends fA {
    constructor(e, t) {
      super(), this.getSelectedResources = t, this._register(this.onDidRun(n => {
        n.error && !Ia(n.error) && e.error(k(4004, null, n.error.message, n.action.id));
      }));
    }
    async runAction(e, t) {
      const n = this.getSelectedResources();
      let i,
        r = !1;
      n.length > 1 && (i = n.map(s => ((s.handle === t.$treeItemHandle || t.$selectedTreeItems) && (r = !0), {
        $treeViewId: t.$treeViewId,
        $treeItemHandle: s.handle
      }))), !r && i && (i = void 0), await e.run(t, i);
    }
  },
  pia = class {
    constructor(e, t) {
      this.id = e, this.menuService = t, this._onDidChange = new be(), this.onDidChange = this._onDidChange.event, this.menuListener = Fn.onDidChangeMenu(n => {
        n.has(this.getMenuId()) && (this.entireMenuCtxCache = void 0);
      });
    }
    getResourceActions(e) {
      return this.getActions(this.getMenuId(), e).primary;
    }
    getResourceContextActions(e) {
      return this.getActions(this.getMenuId(), e).secondary;
    }
    setContextKeyService(e) {
      this.contextKeyService = e;
    }
    filterNonUniversalActions(e, t) {
      const n = new Set(t.map(i => i.id));
      for (const i of e) {
        const r = i.keys();
        for (const s of r) n.has(s) || i.delete(s);
      }
    }
    buildMenu(e) {
      const t = [];
      for (const n of e) n.size > 0 && (t.length && t.push(new Jc()), t.push(...n.values()));
      return t;
    }
    createGroups(e) {
      const t = [];
      let n = new Map();
      for (const i of e) i instanceof Jc ? (t.push(n), n = new Map()) : n.set(i.id, i);
      return t.push(n), t;
    }
    getElementOverlayContexts(e) {
      return new Map([["view", this.id], ["viewItem", e.contextValue]]);
    }
    getEntireMenuContexts() {
      return this.entireMenuCtxCache || (this.entireMenuCtxCache = this.menuService.getMenuContexts(this.getMenuId())), this.entireMenuCtxCache;
    }
    getMenuId() {
      return Le.ViewItemContext;
    }
    getActions(e, t) {
      if (!this.contextKeyService) return {
        primary: [],
        secondary: []
      };
      let n = [],
        i = [];
      for (let r = 0; r < t.length; r++) {
        const s = t[r],
          o = this.contextKeyService.createOverlay(this.getElementOverlayContexts(s)),
          a = this.menuService.getMenuActions(e, o, {
            shouldForwardArgs: !0
          }),
          c = Pue(a, "inline");
        r === 0 ? (n = this.createGroups(c.primary), i = this.createGroups(c.secondary)) : (this.filterNonUniversalActions(n, c.primary), this.filterNonUniversalActions(i, c.secondary));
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
pia = re([C(1, hu)], pia);
var mia = class extends dia {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y) {
    super(e, t, i, r, s, o, a, c, l, u, h, g, p, v, b, y), this.extensionId = n, this.extensionService = f;
  }
  activate() {
    this.activated || (this.createTree(), this.progressService.withProgress({
      location: this.id
    }, () => this.extensionService.activateByEvent(`onView:${this.id}`)).then(() => $l(2e3)).then(() => {
      this.updateMessage();
    }), this.activated = !0);
  }
};
mia = re([C(3, Gr), C(4, wt), C(5, Wn), C(6, qt), C(7, Om), C(8, Jo), C(9, Yr), C(10, pi), C(11, ah), C(12, Tn), C(13, _a), C(14, Ua), C(15, MB), C(16, Gn), C(17, zs)], mia);
var gia = class {
  constructor(e, t, n, i, r) {
    this.treeId = e, this.labelService = t, this.instantiationService = n, this.treeViewsDragAndDropService = i, this.logService = r, this.treeItemsTransfer = SA.getInstance(), this.treeMimeType = `application/vnd.code.tree.${e.toLowerCase()}`;
  }
  set controller(e) {
    this.dndController = e;
  }
  handleDragAndLog(e, t, n, i) {
    return e.handleDrag(t, n, i).then(r => {
      if (r) {
        const s = [];
        for (const o of r) o[0] !== this.treeMimeType && e.dragMimeTypes.findIndex(a => a === o[0]) < 0 && s.push(o[0]);
        s.length && this.logService.warn(`Drag and drop controller for tree ${this.treeId} adds the following data transfer types but does not declare them in dragMimeTypes: ${s.join(", ")}`);
      }
      return r;
    });
  }
  addExtensionProvidedTransferTypes(e, t) {
    if (!e.dataTransfer || !this.dndController) return;
    const n = zn();
    this.dragCancellationToken = new So(), this.treeViewsDragAndDropService.addDragOperationTransfer(n, this.handleDragAndLog(this.dndController, t, n, this.dragCancellationToken.token)), this.treeItemsTransfer.setData([new Qye(n)], Qye.prototype), e.dataTransfer.clearData(ab.text), this.dndController.dragMimeTypes.find(i => i === ab.uriList) && e.dataTransfer?.setData(CM.RESOURCES, ""), this.dndController.dragMimeTypes.forEach(i => {
      e.dataTransfer?.setData(i, "");
    });
  }
  addResourceInfoToTransfer(e, t) {
    if (t.length && e.dataTransfer) {
      this.instantiationService.invokeFunction(i => eWe(i, t, e));
      const n = t.filter(i => i.scheme === ft.file).map(i => i.fsPath);
      n.length && e.dataTransfer.setData(T$.FILES, JSON.stringify(n));
    }
  }
  onDragStart(e, t) {
    if (t.dataTransfer) {
      const n = e.getData(),
        i = [],
        r = {
          id: this.treeId,
          itemHandles: []
        };
      n.forEach(s => {
        r.itemHandles.push(s.handle), s.resourceUri && i.push(Ae.revive(s.resourceUri));
      }), this.addResourceInfoToTransfer(t, i), this.addExtensionProvidedTransferTypes(t, r.itemHandles), t.dataTransfer.setData(this.treeMimeType, JSON.stringify(r));
    }
  }
  debugLog(e) {
    e.size ? this.logService.debug(`TreeView dragged mime types: ${Array.from(e).join(", ")}`) : this.logService.debug("TreeView dragged with no supported mime types.");
  }
  onDragOver(e, t, n, i, r) {
    const s = vgr(r.dataTransfer),
      o = new Set(Array.from(s, l => l[0]));
    if (r.dataTransfer) {
      for (const l of r.dataTransfer.items) if (l.kind === "file" || l.type === CM.RESOURCES.toLowerCase()) {
        o.add(ab.uriList);
        break;
      }
    }
    this.debugLog(o);
    const a = this.dndController;
    return !a || !r.dataTransfer || a.dropMimeTypes.length === 0 ? !1 : Array.from(o).some((l, u) => l === this.treeMimeType ? !0 : a.dropMimeTypes.indexOf(l) >= 0) ? {
      accept: !0,
      bubble: dvt.Down,
      autoExpand: !0
    } : !1;
  }
  getDragURI(e) {
    return this.dndController ? e.resourceUri ? Ae.revive(e.resourceUri).toString() : e.handle : null;
  }
  getDragLabel(e) {
    if (!this.dndController) return;
    if (e.length > 1) return String(e.length);
    const t = e[0];
    return t.label ? JT(t.label.label) ? t.label.label.value : t.label.label : t.resourceUri ? this.labelService.getUriLabel(Ae.revive(t.resourceUri)) : void 0;
  }
  async drop(e, t, n, i, r) {
    const s = this.dndController;
    if (!r.dataTransfer || !s) return;
    let o, a;
    this.treeItemsTransfer.hasData(Qye.prototype) && (a = this.treeItemsTransfer.getData(Qye.prototype)[0].identifier);
    const c = vgr(r.dataTransfer, !0),
      l = new J$n();
    for (const [h, p] of c) if ((h === this.treeMimeType || s.dropMimeTypes.includes(h) || p.asFile() && s.dropMimeTypes.includes(CM.FILES.toLowerCase())) && (l.append(h, p), h === this.treeMimeType)) try {
      o = JSON.parse(await p.asString());
    } catch {}
    const u = await this.treeViewsDragAndDropService.removeDragOperationTransfer(a);
    if (u) for (const [h, p] of u) l.append(h, p);
    return s.handleDrop(l, t, ur.None, a, o?.id, o?.itemHandles);
  }
  onDragEnd(e) {
    e.dataTransfer?.dropEffect === "none" && this.dragCancellationToken?.cancel();
  }
  dispose() {}
};
gia = re([C(1, pc), C(2, wt), C(3, uHn), C(4, Gn)], gia);
function hqp(e) {
  const t = [];
  for (const n of e) if (n.checkbox !== void 0) {
    const i = o => {
      for (const a of o.children ?? []) a.checkbox !== void 0 && o.checkbox !== void 0 && a.checkbox.isChecked !== o.checkbox.isChecked && (a.checkbox.isChecked = o.checkbox.isChecked, t.push(a), i(a));
    };
    i(n);
    const r = new Set(),
      s = o => {
        if (o.parent && o.parent.checkbox !== void 0 && o.parent.children) {
          if (r.has(o.parent)) return;
          r.add(o.parent);
          let a = !1,
            c = !1;
          for (const l of o.parent.children) {
            if (a && c) break;
            l.checkbox !== void 0 && (l.checkbox.isChecked ? c = !0 : a = !0);
          }
          c && !a && o.parent.checkbox.isChecked !== !0 ? (o.parent.checkbox.isChecked = !0, t.push(o.parent), s(o.parent)) : a && o.parent.checkbox.isChecked !== !1 && (o.parent.checkbox.isChecked = !1, t.push(o.parent), s(o.parent));
        }
      };
    s(n);
  }
  return e.concat(t);
}
ms(), bd(), UA(), I(), ut(), we(), bd(), I(), ut(), Jt(), bd(), Op(), ao(), ka(), dn(), Sn(), nt(), lo(), tc(), wi(), Ct(), jr(), we(), tg(), Cse(), zo(), ni(), mm(), Lp(), tr(), sG(), r$(), Hr(), us(), Ar(), Qt(), B2(), wm(), ob(), OE(), I(), ut(), Si(), hh();
var pqp = Fi("remote-explorer-get-started", Oe.star, k(8903, null)),
  mqp = Fi("remote-explorer-documentation", Oe.book, k(8904, null)),
  A_C = Fi("remote-explorer-feedback", Oe.twitter, k(8905, null)),
  gqp = Fi("remote-explorer-review-issues", Oe.issues, k(8906, null)),
  fqp = Fi("remote-explorer-report-issues", Oe.comment, k(8907, null)),
  hPy = Fi("remote-explorer-view-icon", Oe.remoteExplorer, k(8908, null)),
  vqp = Fi("ports-view-icon", Oe.plug, k(8909, null)),
  R_C = Fi("ports-view-icon", Oe.plug, k(8910, null)),
  _qp = Fi("private-ports-view-icon", Oe.lock, k(8911, null)),
  pPy = Fi("ports-forward-icon", Oe.plus, k(8912, null)),
  mPy = Fi("ports-stop-forward-icon", Oe.x, k(8913, null)),
  gPy = Fi("ports-open-browser-icon", Oe.globe, k(8914, null)),
  fPy = Fi("ports-open-preview-icon", Oe.openPreview, k(8915, null)),
  vPy = Fi("ports-copy-address-icon", Oe.clippy, k(8916, null)),
  bqp = Fi("ports-label-icon", Oe.tag, k(8917, null)),
  _Py = Fi("ports-forwarded-without-process-icon", Oe.circleOutline, k(8918, null)),
  bPy = Fi("ports-forwarded-with-process-icon", Oe.circleFilled, k(8919, null));
Lr(), qn(), Em(), oc(), kg(), My(), Si(), rf(), Ff(), yu();
var yPy = new Mt("openPreviewEnabled", !1),
  SPy = class {
    constructor(e) {
      this.remoteExplorerService = e, this.headerRowHeight = 22;
    }
    getHeight(e) {
      return e.tunnelType === KF.Add && !this.remoteExplorerService.getEditableData(void 0) ? 30 : 22;
    }
  },
  fia = class {
    constructor(e, t) {
      this.remoteExplorerService = e, this.tunnelService = t, this._candidates = new Map(), this.input = {
        label: k(8948, null),
        icon: void 0,
        tunnelType: KF.Add,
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
          source: yJt.User,
          description: ""
        },
        protocol: pB.Http,
        privacy: {
          id: Nte.Private,
          themeIcon: _qp.id,
          label: k(8949, null)
        },
        strip: () => {}
      }, this.model = e.tunnelModel, this.onForwardedPortsChanged = It.any(this.model.onForwardPort, this.model.onClosePort, this.model.onPortName, this.model.onCandidatesChanged);
    }
    get all() {
      const e = [];
      return this._candidates = new Map(), this.model.candidates.forEach(t => {
        this._candidates.set(qR(t.host, t.port), t);
      }), (this.model.forwarded.size > 0 || this.remoteExplorerService.getEditableData(void 0)) && e.push(...this.forwarded), this.model.detected.size > 0 && e.push(...this.detected), e.push(this.input), e;
    }
    addProcessInfoFromCandidate(e) {
      const t = qR(e.remoteHost, e.remotePort);
      this._candidates.has(t) && (e.processDescription = this._candidates.get(t).detail);
    }
    get forwarded() {
      return Array.from(this.model.forwarded.values()).map(t => {
        const n = kQ.createFromTunnel(this.remoteExplorerService, this.tunnelService, t);
        return this.addProcessInfoFromCandidate(n), n;
      }).sort((t, n) => t.remotePort === n.remotePort ? t.remoteHost < n.remoteHost ? -1 : 1 : t.remotePort < n.remotePort ? -1 : 1);
    }
    get detected() {
      return Array.from(this.model.detected.values()).map(e => {
        const t = kQ.createFromTunnel(this.remoteExplorerService, this.tunnelService, e, KF.Detected, !1);
        return this.addProcessInfoFromCandidate(t), t;
      });
    }
    isEmpty() {
      return this.detected.length === 0 && (this.forwarded.length === 0 || this.forwarded.length === 1 && this.forwarded[0].tunnelType === KF.Add && !this.remoteExplorerService.getEditableData(void 0));
    }
  };
fia = re([C(0, IL), C(1, hL)], fia);
function rjn(e) {
  return {
    label: "",
    tunnel: e,
    editId: _Q.None,
    tooltip: ""
  };
}
var kPy = class {
    constructor() {
      this.label = "", this.tooltip = "", this.weight = 1, this.minimumWidth = 40, this.maximumWidth = 40, this.templateId = "actionbar";
    }
    project(e) {
      if (e.tunnelType === KF.Add) return rjn(e);
      const t = e.processDescription ? bPy : _Py;
      let n = "";
      return e instanceof kQ && (n = `${e.iconTooltip} ${e.tooltipPostfix}`), {
        label: "",
        icon: t,
        tunnel: e,
        editId: _Q.None,
        tooltip: n
      };
    }
  },
  wPy = class {
    constructor() {
      this.label = k(8950, null), this.tooltip = k(8951, null), this.weight = 1, this.templateId = "actionbar";
    }
    project(e) {
      const t = e.tunnelType === KF.Add,
        n = e.label;
      let i = "";
      return e instanceof kQ && !t ? i = `${e.portTooltip} ${e.tooltipPostfix}` : i = n, {
        label: n,
        tunnel: e,
        menuId: Le.TunnelPortInline,
        editId: e.tunnelType === KF.Add ? _Q.New : _Q.Label,
        tooltip: i
      };
    }
  },
  CPy = class VJm {
    constructor() {
      this.label = k(8952, null), this.tooltip = k(8953, null), this.weight = 1, this.templateId = "actionbar";
    }
    project(t) {
      if (t.tunnelType === KF.Add) return rjn(t);
      const n = t.localAddress ?? "";
      let i = n;
      return t instanceof kQ && (i = t.tooltipPostfix), {
        label: n,
        menuId: Le.TunnelLocalAddressInline,
        tunnel: t,
        editId: _Q.LocalPort,
        tooltip: i,
        markdownTooltip: n ? VJm.getHoverText(n) : void 0
      };
    }
    static getHoverText(t) {
      return function (n) {
        const i = n.getValue("editor");
        let r = "";
        i.multiCursorModifier === "ctrlCmd" ? Di ? r = k(8954, null) : r = k(8955, null) : Di ? r = k(8956, null) : r = k(8957, null);
        const s = new Lc("", !0),
          o = t.startsWith("http") ? t : `http://${t}`;
        return s.appendLink(o, "Follow link").appendMarkdown(` (${r})`);
      };
    }
  },
  TPy = class {
    constructor() {
      this.label = k(8958, null), this.tooltip = k(8959, null), this.weight = 2, this.templateId = "actionbar";
    }
    project(e) {
      return e.tunnelType === KF.Add ? rjn(e) : {
        label: e.processDescription ?? "",
        tunnel: e,
        editId: _Q.None,
        tooltip: e instanceof kQ ? e.processTooltip : ""
      };
    }
  },
  EPy = class {
    constructor() {
      this.label = k(8960, null), this.tooltip = k(8961, null), this.weight = 1, this.templateId = "actionbar";
    }
    project(e) {
      if (e.tunnelType === KF.Add) return rjn(e);
      const t = e.source.description,
        n = `${e instanceof kQ ? e.originTooltip : ""}. ${e instanceof kQ ? e.tooltipPostfix : ""}`;
      return {
        label: t,
        menuId: Le.TunnelOriginInline,
        tunnel: e,
        editId: _Q.None,
        tooltip: n
      };
    }
  },
  IPy = class {
    constructor() {
      this.label = k(8962, null), this.tooltip = k(8963, null), this.weight = 1, this.templateId = "actionbar";
    }
    project(e) {
      if (e.tunnelType === KF.Add) return rjn(e);
      const t = e.privacy?.label;
      let n = "";
      return e instanceof kQ && (n = `${e.privacy.label} ${e.tooltipPostfix}`), {
        label: t,
        tunnel: e,
        icon: {
          id: e.privacy.themeIcon
        },
        editId: _Q.None,
        tooltip: n
      };
    }
  },
  via = class {
    constructor(e, t, n, i, r, s, o) {
      this.instantiationService = e, this.contextKeyService = t, this.menuService = n, this.contextViewService = i, this.remoteExplorerService = r, this.commandService = s, this.configurationService = o, this.templateId = "actionbar", this._hoverDelegate = dh("mouse");
    }
    set actionRunner(e) {
      this._actionRunner = e;
    }
    renderTemplate(e) {
      const t = Ze(e, ze(".ports-view-actionbar-cell")),
        n = Ze(t, ze(".ports-view-actionbar-cell-icon")),
        i = new We(),
        r = new We();
      i.add(r);
      const s = i.add(new oG(t, {
          supportHighlights: !0,
          hoverDelegate: this._hoverDelegate
        })),
        o = Ze(t, ze(".actions")),
        a = i.add(new pm(o, {
          actionViewItemProvider: ED.bind(void 0, this.instantiationService),
          hoverDelegate: this._hoverDelegate
        }));
      return {
        label: s,
        icon: n,
        actionBar: a,
        container: t,
        templateDisposables: i,
        elementDisposables: r
      };
    }
    renderElement(e, t, n) {
      n.actionBar.clear(), n.icon.className = "ports-view-actionbar-cell-icon", n.icon.style.display = "none", n.label.setLabel(""), n.label.element.style.display = "none", n.container.style.height = "22px", n.button && (n.button.element.style.display = "none"), n.container.style.paddingLeft = "0px", n.elementDisposables.clear();
      let i;
      e.editId === _Q.New && (i = this.remoteExplorerService.getEditableData(void 0)) ? this.renderInputBox(n, i) : (i = this.remoteExplorerService.getEditableData(e.tunnel, e.editId), i ? this.renderInputBox(n, i) : e.tunnel.tunnelType === KF.Add && e.menuId === Le.TunnelPortInline ? this.renderButton(e, n) : this.renderActionBarItem(e, n));
    }
    renderButton(e, t) {
      t.container.style.paddingLeft = "7px", t.container.style.height = "28px", t.button = t.elementDisposables.add(new Kx(t.container, RI)), t.button.label = e.label, t.button.element.title = e.tooltip, t.elementDisposables.add(t.button.onDidClick(() => {
        this.commandService.executeCommand(NH.INLINE_ID);
      }));
    }
    tunnelContext(e) {
      let t;
      return e instanceof kQ && (t = e.strip()), t || (t = {
        tunnelType: e.tunnelType,
        remoteHost: e.remoteHost,
        remotePort: e.remotePort,
        localAddress: e.localAddress,
        protocol: e.protocol,
        localUri: e.localUri,
        localPort: e.localPort,
        name: e.name,
        closeable: e.closeable,
        source: e.source,
        privacy: e.privacy,
        processDescription: e.processDescription,
        label: e.label
      }), t;
    }
    renderActionBarItem(e, t) {
      t.label.element.style.display = "flex", t.label.setLabel(e.label, void 0, {
        title: e.markdownTooltip ? {
          markdown: e.markdownTooltip(this.configurationService),
          markdownNotSupportedFallback: e.tooltip
        } : e.tooltip,
        extraClasses: e.menuId === Le.TunnelLocalAddressInline ? ["ports-view-actionbar-cell-localaddress"] : void 0
      }), t.actionBar.context = this.tunnelContext(e.tunnel), t.container.style.paddingLeft = "10px";
      const n = [["view", Tot], [sjn.key, e.tunnel.tunnelType], [ojn.key, e.tunnel.closeable], [_ia.key, e.tunnel.privacy.id], [jyr.key, e.tunnel.protocol]],
        i = this.contextKeyService.createOverlay(n);
      if (e.menuId) {
        const r = t.elementDisposables.add(this.menuService.createMenu(e.menuId, i));
        let s = HY(r.getActions({
          shouldForwardArgs: !0
        }));
        if (s) {
          const o = s.filter(a => a.id.toLowerCase().indexOf("label") >= 0);
          o.length > 1 && (o.sort((a, c) => a.label.length - c.label.length), o.pop(), s = s.filter(a => o.indexOf(a) < 0)), t.actionBar.push(s, {
            icon: !0,
            label: !1
          }), this._actionRunner && (t.actionBar.actionRunner = this._actionRunner);
        }
      }
      e.icon && (t.icon.className = `ports-view-actionbar-cell-icon ${Ft.asClassName(e.icon)}`, t.icon.title = e.tooltip, t.icon.style.display = "inline");
    }
    renderInputBox(e, t) {
      this.inputDone && (this.inputDone(!1, !1), this.inputDone = void 0);
      const {
        container: n
      } = e;
      n.style.paddingLeft = "5px";
      const i = t.startingValue || "",
        r = new L5(n, this.contextViewService, {
          ariaLabel: k(8964, null),
          validationOptions: {
            validation: a => {
              const c = t.validationMessage(a);
              return c ? {
                content: c.content,
                formatContent: !0,
                type: c.severity === _i.Error ? ZP.ERROR : ZP.INFO
              } : null;
            }
          },
          placeholder: t.placeholder || "",
          inputBoxStyles: uN
        });
      r.value = i, r.focus(), r.select({
        start: 0,
        end: t.startingValue ? t.startingValue.length : 0
      });
      const s = f6(async (a, c) => {
        Oo(o), this.inputDone && (this.inputDone = void 0), r.element.style.display = "none";
        const l = r.value;
        if (c) return t.onFinish(l, a);
      });
      this.inputDone = s;
      const o = [r, Xp(r.inputElement, On.KEY_DOWN, async a => {
        if (a.equals(ve.Enter)) return a.stopPropagation(), r.validate() !== ZP.ERROR ? s(!0, !0) : s(!1, !0);
        if (a.equals(ve.Escape)) return a.preventDefault(), a.stopPropagation(), s(!1, !0);
      }), Yt(r.inputElement, On.BLUR, () => s(r.validate() !== ZP.ERROR, !0))];
      e.elementDisposables.add(en(() => {
        s(!1, !1);
      }));
    }
    disposeElement(e, t, n, i) {
      n.elementDisposables.clear();
    }
    disposeTemplate(e) {
      e.templateDisposables.dispose();
    }
  };
via = re([C(0, wt), C(1, Tn), C(2, hu), C(3, Mv), C(4, IL), C(5, Wn), C(6, qt)], via);
var kQ = class _8a {
    constructor(t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b) {
      this.tunnelType = t, this.remoteHost = n, this.remotePort = i, this.source = r, this.hasRunningProcess = s, this.protocol = o, this.localUri = a, this.localAddress = c, this.localPort = l, this.closeable = u, this.name = h, this.runningProcess = p, this.pid = g, this._privacy = f, this.remoteExplorerService = v, this.tunnelService = b;
    }
    static createFromTunnel(t, n, i, r = KF.Forwarded, s) {
      return new _8a(r, i.remoteHost, i.remotePort, i.source, !!i.hasRunningProcess, i.protocol, i.localUri, i.localAddress, i.localPort, s === void 0 ? i.closeable : s, i.name, i.runningProcess, i.pid, i.privacy, t, n);
    }
    strip() {
      return new _8a(this.tunnelType, this.remoteHost, this.remotePort, this.source, this.hasRunningProcess, this.protocol, this.localUri, this.localAddress, this.localPort, this.closeable, this.name, this.runningProcess, this.pid, this._privacy);
    }
    get label() {
      if (this.tunnelType === KF.Add && this.name) return this.name;
      const t = C7e(this.remoteHost) || JLe(this.remoteHost) ? `${this.remotePort}` : `${this.remoteHost}:${this.remotePort}`;
      return this.name ? `${this.name} (${t})` : t;
    }
    set processDescription(t) {
      this.runningProcess = t;
    }
    get processDescription() {
      let t = "";
      return this.runningProcess ? (this.pid && this.remoteExplorerService?.namedProcesses.has(this.pid) ? t = this.remoteExplorerService.namedProcesses.get(this.pid) : t = this.runningProcess.replace(/\0/g, " ").trim(), this.pid && (t += ` (${this.pid})`)) : this.hasRunningProcess && (t = k(8965, null)), t;
    }
    get tooltipPostfix() {
      let t;
      return this.localAddress ? t = k(8966, null, this.remoteHost, this.remotePort, this.localAddress) : t = k(8967, null, this.remoteHost, this.remotePort), t;
    }
    get iconTooltip() {
      return this.tunnelType === KF.Add ? this.label : `${this.processDescription ? k(8968, null) : k(8969, null)}`;
    }
    get portTooltip() {
      return this.tunnelType === KF.Add ? "" : `${this.name ? k(8970, null, this.name) : ""}`;
    }
    get processTooltip() {
      return this.processDescription ?? "";
    }
    get originTooltip() {
      return this.source.description;
    }
    get privacy() {
      return this.tunnelService?.privacyOptions ? this.tunnelService?.privacyOptions.find(t => t.id === this._privacy) ?? {
        id: "",
        themeIcon: Oe.question.id,
        label: k(8971, null)
      } : {
        id: Nte.Private,
        themeIcon: _qp.id,
        label: k(8972, null)
      };
    }
  },
  sjn = new Mt("tunnelType", KF.Add, !0),
  ojn = new Mt("tunnelCloseable", !1, !0),
  _ia = new Mt("tunnelPrivacy", void 0, !0),
  yqp = new Mt("tunnelPrivacyEnabled", !1, !0),
  jyr = new Mt("tunnelProtocol", pB.Http, !0),
  Vyr = new Mt("tunnelViewFocus", !1, k(8973, null)),
  ajn = "tunnelViewSelection",
  xPy = new Mt(ajn, void 0, !0),
  Sqp = "tunnelViewMultiSelection",
  kqp = new Mt(Sqp, void 0, !0),
  wqp = new Mt("portChangable", !1, !0),
  Cqp = new Mt("protocolChangable", !0, !0),
  wOe = class extends KI {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b) {
      super(t, n, i, s, r, a, o, c, p, f), this.viewModel = e, this.quickInputService = l, this.commandService = u, this.menuService = h, this.remoteExplorerService = g, this.tunnelService = v, this.contextViewService = b, this.tableDisposables = this._register(new We()), this.isEditing = !1, this.titleActions = [], this.lastFocus = [], this.height = 0, this.width = 0, this.tunnelTypeContext = sjn.bindTo(r), this.tunnelCloseableContext = ojn.bindTo(r), this.tunnelPrivacyContext = _ia.bindTo(r), this.tunnelPrivacyEnabledContext = yqp.bindTo(r), this.tunnelPrivacyEnabledContext.set(v.canChangePrivacy), this.protocolChangableContextKey = Cqp.bindTo(r), this.protocolChangableContextKey.set(v.canChangeProtocol), this.tunnelProtocolContext = jyr.bindTo(r), this.tunnelViewFocusContext = Vyr.bindTo(r), this.tunnelViewSelectionContext = xPy.bindTo(r), this.tunnelViewMultiSelectionContext = kqp.bindTo(r), this.portChangableContextKey = wqp.bindTo(r);
      const y = this.contextKeyService.createOverlay([["view", wOe.ID]]),
        w = this._register(this.menuService.createMenu(Le.TunnelTitle, y)),
        E = () => {
          this.titleActions = HY(w.getActions()), this.updateActions();
        };
      this._register(w.onDidChange(E)), E(), this._register(en(() => {
        this.titleActions = [];
      })), this.registerPrivacyActions(), this._register(It.once(this.tunnelService.onAddedTunnelProvider)(() => {
        let x = !1;
        this.tunnelPrivacyEnabledContext.get() === !1 && (this.tunnelPrivacyEnabledContext.set(v.canChangePrivacy), x = !0), this.protocolChangableContextKey.get() === !0 && (this.protocolChangableContextKey.set(v.canChangeProtocol), x = !0), x && (E(), this.registerPrivacyActions(), this.createTable(), this.table?.layout(this.height, this.width));
      }));
    }
    registerPrivacyActions() {
      for (const e of this.tunnelService.privacyOptions) {
        const t = `remote.tunnel.privacy${e.id}`;
        xi.registerCommand(t, yia.handler(e.id)), Fn.appendMenuItem(Le.TunnelPrivacy, {
          order: 0,
          command: {
            id: t,
            title: e.label,
            toggled: _ia.isEqualTo(e.id)
          }
        });
      }
    }
    get portCount() {
      return this.remoteExplorerService.tunnelModel.forwarded.size + this.remoteExplorerService.tunnelModel.detected.size;
    }
    createTable() {
      if (!this.panelContainer) return;
      this.tableDisposables.clear(), Hd(this.panelContainer);
      const e = Ze(this.panelContainer, ze(".customview-tree"));
      e.classList.add("ports-view"), e.classList.add("file-icon-themable-tree", "show-file-icons");
      const t = new via(this.instantiationService, this.contextKeyService, this.menuService, this.contextViewService, this.remoteExplorerService, this.commandService, this.configurationService),
        n = [new kPy(), new wPy(), new CPy(), new TPy()];
      this.tunnelService.canChangePrivacy && n.push(new IPy()), n.push(new EPy()), this.table = this.instantiationService.createInstance(C6e, "RemoteTunnels", e, new SPy(this.remoteExplorerService), n, [t], {
        keyboardNavigationLabelProvider: {
          getKeyboardNavigationLabel: o => o.label
        },
        multipleSelectionSupport: !0,
        accessibilityProvider: {
          getAriaLabel: o => o instanceof kQ ? `${o.tooltipPostfix} ${o.portTooltip} ${o.iconTooltip} ${o.processTooltip} ${o.originTooltip} ${this.tunnelService.canChangePrivacy ? o.privacy.label : ""}` : o.label,
          getWidgetAriaLabel: () => k(8974, null)
        },
        openOnSingleClick: !0
      });
      const i = this.tableDisposables.add(new fA());
      t.actionRunner = i, this.tableDisposables.add(this.table), this.tableDisposables.add(this.table.onContextMenu(o => this.onContextMenu(o, i))), this.tableDisposables.add(this.table.onMouseDblClick(o => this.onMouseDblClick(o))), this.tableDisposables.add(this.table.onDidChangeFocus(o => this.onFocusChanged(o))), this.tableDisposables.add(this.table.onDidChangeSelection(o => this.onSelectionChanged(o))), this.tableDisposables.add(this.table.onDidFocus(() => this.tunnelViewFocusContext.set(!0))), this.tableDisposables.add(this.table.onDidBlur(() => this.tunnelViewFocusContext.set(!1)));
      const r = () => this.table?.splice(0, Number.POSITIVE_INFINITY, this.viewModel.all);
      r();
      let s = this.portCount;
      this.tableDisposables.add(It.debounce(this.viewModel.onForwardedPortsChanged, (o, a) => a, 50)(() => {
        const o = this.portCount;
        (s === 0 || o === 0) && s !== o && this._onDidChangeViewWelcomeState.fire(), s = o, r();
      })), this.tableDisposables.add(this.table.onMouseClick(o => {
        if (this.hasOpenLinkModifier(o.browserEvent) && this.table) {
          const a = this.table.getSelectedElements();
          (a.length === 0 || a.length === 1 && a[0] === o.element) && this.commandService.executeCommand(sme.ID, o.element);
        }
      })), this.tableDisposables.add(this.table.onDidOpen(o => {
        !o.element || o.element.tunnelType !== KF.Forwarded || o.browserEvent?.type === "dblclick" && this.commandService.executeCommand(IWe.ID);
      })), this.tableDisposables.add(this.remoteExplorerService.onDidChangeEditable(o => {
        this.isEditing = !!this.remoteExplorerService.getEditableData(o?.tunnel, o?.editId), this._onDidChangeViewWelcomeState.fire(), this.isEditing || e.classList.remove("highlight"), r(), this.isEditing ? (e.classList.add("highlight"), o || this.table?.reveal(this.table.indexOf(this.viewModel.input))) : (o && o.tunnel.tunnelType !== KF.Add && this.table?.setFocus(this.lastFocus), this.focus());
      }));
    }
    renderBody(e) {
      super.renderBody(e), this.panelContainer = Ze(e, ze(".tree-explorer-viewlet-tree-view")), this.createTable();
    }
    shouldShowWelcome() {
      return this.viewModel.isEmpty() && !this.isEditing;
    }
    focus() {
      super.focus(), this.table?.domFocus();
    }
    onFocusChanged(e) {
      e.indexes.length > 0 && e.elements.length > 0 && (this.lastFocus = [...e.indexes]);
      const t = e.elements,
        n = t && t.length ? t[0] : void 0;
      n ? (this.tunnelViewSelectionContext.set(qR(n.remoteHost, n.remotePort)), this.tunnelTypeContext.set(n.tunnelType), this.tunnelCloseableContext.set(!!n.closeable), this.tunnelPrivacyContext.set(n.privacy.id), this.tunnelProtocolContext.set(n.protocol === pB.Https ? pB.Https : pB.Http), this.portChangableContextKey.set(!!n.localPort)) : (this.tunnelTypeContext.reset(), this.tunnelViewSelectionContext.reset(), this.tunnelCloseableContext.reset(), this.tunnelPrivacyContext.reset(), this.tunnelProtocolContext.reset(), this.portChangableContextKey.reset());
    }
    hasOpenLinkModifier(e) {
      const t = this.configurationService.getValue("editor");
      let n = !1;
      return t.multiCursorModifier === "ctrlCmd" ? n = e.altKey : Di ? n = e.metaKey : n = e.ctrlKey, n;
    }
    onSelectionChanged(e) {
      const t = e.elements;
      t.length > 1 ? this.tunnelViewMultiSelectionContext.set(t.map(n => qR(n.remoteHost, n.remotePort))) : this.tunnelViewMultiSelectionContext.set(void 0);
    }
    onContextMenu(e, t) {
      if (e.element !== void 0 && !(e.element instanceof kQ)) return;
      e.browserEvent.preventDefault(), e.browserEvent.stopPropagation();
      const n = e.element;
      n ? (this.table?.setFocus([this.table.indexOf(n)]), this.tunnelTypeContext.set(n.tunnelType), this.tunnelCloseableContext.set(!!n.closeable), this.tunnelPrivacyContext.set(n.privacy.id), this.tunnelProtocolContext.set(n.protocol), this.portChangableContextKey.set(!!n.localPort)) : (this.tunnelTypeContext.set(KF.Add), this.tunnelCloseableContext.set(!1), this.tunnelPrivacyContext.set(void 0), this.tunnelProtocolContext.set(void 0), this.portChangableContextKey.set(!1)), this.contextMenuService.showContextMenu({
        menuId: Le.TunnelContext,
        menuActionOptions: {
          shouldForwardArgs: !0
        },
        contextKeyService: this.table?.contextKeyService,
        getAnchor: () => e.anchor,
        getActionViewItem: i => {
          const r = this.keybindingService.lookupKeybinding(i.id);
          if (r) return new TM(i, i, {
            label: !0,
            keybinding: r.getLabel()
          });
        },
        onHide: i => {
          i && this.table?.domFocus();
        },
        getActionsContext: () => n?.strip(),
        actionRunner: t
      });
    }
    onMouseDblClick(e) {
      e.element || this.commandService.executeCommand(NH.INLINE_ID);
    }
    layoutBody(e, t) {
      this.height = e, this.width = t, super.layoutBody(e, t), this.table?.layout(e, t);
    }
  };
wOe.ID = Tot, wOe.TITLE = De(9005, "Ports"), wOe = re([C(2, Yr), C(3, Jo), C(4, Tn), C(5, qt), C(6, wt), C(7, ah), C(8, zs), C(9, Vs), C(10, Wn), C(11, hu), C(12, Gr), C(13, IL), C(14, _a), C(15, hL), C(16, Mv)], wOe);
var APy = class {
  constructor(e, t) {
    this.id = wOe.ID, this.name = wOe.TITLE, this.canToggleVisibility = !0, this.hideByDefault = !1, this.group = "details@0", this.order = -500, this.canMoveView = !0, this.containerIcon = vqp, this.ctorDescriptor = new uc(wOe, [e]), this.remoteAuthority = t.remoteAuthority ? t.remoteAuthority.split("+")[0] : void 0;
  }
};
function zot(e) {
  return e && e.tunnelType && e.remoteHost && e.source;
}
var IWe;