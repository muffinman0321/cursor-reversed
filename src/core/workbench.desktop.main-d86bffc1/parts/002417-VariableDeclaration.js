var P5p = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.viewsService = t, this.notificationService = n, this.extensionService = i, this.logService = r, this._dataProviders = this._register(new fo()), this._dndControllers = new Map(), this._proxy = e.getProxy(og.ExtHostTreeViews);
  }
  async $registerTreeViewDataProvider(e, t) {
    this.logService.trace("MainThreadTreeViews#$registerTreeViewDataProvider", e, t), this.extensionService.whenInstalledExtensionsRegistered().then(() => {
      const n = new N6b(e, this._proxy, this.notificationService),
        i = new We();
      this._dataProviders.set(e, {
        dataProvider: n,
        dispose: () => i.dispose()
      });
      const r = t.hasHandleDrag || t.hasHandleDrop ? new L6b(e, t.dropMimeTypes, t.dragMimeTypes, t.hasHandleDrag, this._proxy) : void 0,
        s = this.getTreeView(e);
      s ? (s.showCollapseAllAction = t.showCollapseAll, s.canSelectMany = t.canSelectMany, s.manuallyManageCheckboxes = t.manuallyManageCheckboxes, s.dragAndDropController = r, r && this._dndControllers.set(e, r), s.dataProvider = n, this.registerListeners(e, s, i), this._proxy.$setVisible(e, s.visible)) : this.notificationService.error("No view is registered with id: " + e);
    });
  }
  $reveal(e, t, n) {
    return this.logService.trace("MainThreadTreeViews#$reveal", e, t?.item, t?.parentChain, n), this.viewsService.openView(e, n.focus).then(() => {
      const i = this.getTreeView(e);
      if (i && t) return this.reveal(i, this._dataProviders.get(e).dataProvider, t.item, t.parentChain, n);
    });
  }
  $refresh(e, t) {
    this.logService.trace("MainThreadTreeViews#$refresh", e, t);
    const n = this.getTreeView(e),
      i = this._dataProviders.get(e);
    if (n && i) {
      const r = i.dataProvider.getItemsToRefresh(t);
      return n.refresh(r.items.length ? r.items : void 0, r.checkboxes.length ? r.checkboxes : void 0);
    }
    return Promise.resolve();
  }
  $setMessage(e, t) {
    this.logService.trace("MainThreadTreeViews#$setMessage", e, t.toString());
    const n = this.getTreeView(e);
    n && (n.message = t);
  }
  $setTitle(e, t, n) {
    this.logService.trace("MainThreadTreeViews#$setTitle", e, t, n);
    const i = this.getTreeView(e);
    i && (i.title = t, i.description = n);
  }
  $setBadge(e, t) {
    this.logService.trace("MainThreadTreeViews#$setBadge", e, t?.value, t?.tooltip);
    const n = this.getTreeView(e);
    n && (n.badge = t);
  }
  $resolveDropFileData(e, t, n) {
    const i = this._dndControllers.get(e);
    if (!i) throw new Error("Unknown tree");
    return i.resolveDropFileData(t, n);
  }
  async $disposeTree(e) {
    const t = this.getTreeView(e);
    t && (t.dataProvider = void 0), this._dataProviders.deleteAndDispose(e);
  }
  async reveal(e, t, n, i, r) {
    r = r || {
      select: !1,
      focus: !1
    };
    const s = wf(r.select) ? !1 : r.select,
      o = wf(r.focus) ? !1 : r.focus;
    let a = Math.min(R0(r.expand) ? r.expand : r.expand === !0 ? 1 : 0, 3);
    t.isEmpty() && (await e.refresh());
    for (const l of i) {
      const u = t.getItem(l.handle);
      u && (await e.expand(u));
    }
    const c = t.getItem(n.handle);
    if (c) {
      await e.reveal(c), s && e.setSelection([c]), o === !1 ? e.setFocus() : o && e.setFocus(c);
      let l = [c];
      for (; l.length > 0 && a > 0; a--) await e.expand(l), l = l.reduce((u, h) => {
        const p = t.getItem(h.handle);
        return p && p.children && p.children.length && u.push(...p.children), u;
      }, []);
    }
  }
  registerListeners(e, t, n) {
    n.add(t.onDidExpandItem(i => this._proxy.$setExpanded(e, i.handle, !0))), n.add(t.onDidCollapseItem(i => this._proxy.$setExpanded(e, i.handle, !1))), n.add(t.onDidChangeSelectionAndFocus(i => this._proxy.$setSelectionAndFocus(e, i.selection.map(({
      handle: r
    }) => r), i.focus.handle))), n.add(t.onDidChangeVisibility(i => this._proxy.$setVisible(e, i))), n.add(t.onDidChangeCheckboxState(i => {
      this._proxy.$changeCheckboxState(e, i.map(r => ({
        treeItemHandle: r.handle,
        newState: r.checkbox?.isChecked ?? !1
      })));
    }));
  }
  getTreeView(e) {
    const t = yn.as(Am.ViewsRegistry).getView(e);
    return t ? t.treeView : null;
  }
  dispose() {
    for (const e of this._dataProviders) {
      const t = this.getTreeView(e[0]);
      t && (t.dataProvider = void 0);
    }
    this._dataProviders.dispose(), this._dndControllers.clear(), super.dispose();
  }
};
P5p = re([Wg(zp.MainThreadTreeViews), C(1, Oc), C(2, pi), C(3, Ua), C(4, Gn)], P5p);
var L6b = class {
    constructor(e, t, n, i, r) {
      this.treeViewId = e, this.dropMimeTypes = t, this.dragMimeTypes = n, this.hasWillDrop = i, this._proxy = r, this.dataTransfersCache = new gQo();
    }
    async handleDrop(e, t, n, i, r, s) {
      const o = this.dataTransfersCache.add(e);
      try {
        const a = await mJt.fromList(e);
        return n.isCancellationRequested ? void 0 : await this._proxy.$handleDrop(this.treeViewId, o.id, a, t?.handle, n, i, r, s);
      } finally {
        o.dispose();
      }
    }
    async handleDrag(e, t, n) {
      if (!this.hasWillDrop) return;
      const i = await this._proxy.$handleDrag(this.treeViewId, e, t, n);
      if (!i) return;
      const r = new J$n();
      return i.items.forEach(([s, o]) => {
        r.replace(s, Q$n(o.asString));
      }), r;
    }
    resolveDropFileData(e, t) {
      return this.dataTransfersCache.resolveFileData(e, t);
    }
  },
  N6b = class {
    constructor(e, t, n) {
      this.treeViewId = e, this._proxy = t, this.notificationService = n, this.itemsMap = new Map(), this.hasResolve = this._proxy.$hasResolve(this.treeViewId);
    }
    async getChildren(e) {
      return (await this.getChildrenBatch(e ? [e] : void 0))?.[0];
    }
    getChildrenBatch(e) {
      return e || this.itemsMap.clear(), this._proxy.$getChildren(this.treeViewId, e ? e.map(t => t.handle) : void 0).then(t => {
        const n = this.convertTransferChildren(e ?? [], t);
        return this.postGetChildren(n);
      }, t => (Vph.is(t) || this.notificationService.error(t), []));
    }
    convertTransferChildren(e, t) {
      const n = Array(e.length);
      if (t) for (const i of t) {
        const r = i[0];
        n[r] = i.slice(1);
      }
      return n;
    }
    getItemsToRefresh(e) {
      const t = [],
        n = [];
      if (e) for (const i of Object.keys(e)) {
        const r = this.getItem(i);
        if (r) {
          const s = e[i];
          if (r.checkbox?.isChecked !== s.checkbox?.isChecked && n.push(r), this.updateTreeItem(r, s), i === s.handle) t.push(r);else {
            this.itemsMap.delete(i), this.itemsMap.set(r.handle, r);
            const o = s.parentHandle ? this.itemsMap.get(s.parentHandle) : null;
            o && t.push(o);
          }
        }
      }
      return {
        items: t,
        checkboxes: n
      };
    }
    getItem(e) {
      return this.itemsMap.get(e);
    }
    isEmpty() {
      return this.itemsMap.size === 0;
    }
    async postGetChildren(e) {
      if (e === void 0) return;
      const t = [],
        n = await this.hasResolve;
      if (e) for (const i of e) {
        const r = [];
        if (t.push(r), !!i) for (const s of i) {
          const o = new fqt(s, n ? a => this._proxy.$resolve(this.treeViewId, s.handle, a) : void 0);
          this.itemsMap.set(s.handle, o), r.push(o);
        }
      }
      return t;
    }
    updateTreeItem(e, t) {
      if (t.children = t.children ? t.children : void 0, e) {
        const n = eg([...Object.keys(e instanceof fqt ? e.asTreeItem() : e), ...Object.keys(t)]);
        for (const i of n) e[i] = t[i];
        e instanceof fqt && e.resetResolve();
      }
    }
  };
I(), we(), I(), nt();
var bJt = vn("downloadService");
Qt();
var L5p = class extends Ee {
  constructor(e, t) {
    super(), this.downloadService = t;
  }
  $download(e, t) {
    return this.downloadService.download(Ae.revive(e), Ae.revive(t));
  }
};
L5p = re([Wg(zp.MainThreadDownloadService), C(1, bJt)], L5p), I(), Obe(), we(), I(), ut(), we(), Fo(), Qt(), Sn(), jc(), nt(), Vn(), Obe(), Ul(), mc(), V_(), Mn(), ms(), ni(), tc(), sf(), Xa(), Jt(), ro(), wi(), ii(), tr(), kg(), di(), Sc(), PM();
var O6b = 300 * 1e3,
  F6b = 30 * 1e3,
  PQo = "extensionUrlHandler.urlToHandle",
  B6b = "extensions.confirmedUriHandlerExtensionIds",
  N5p = "extensionUrlHandler.confirmedExtensions",
  LQo = "anysphere.cursor-mcp",
  U6b = Pe.object({
    id: Pe.string(),
    owner: Pe.object({
      workspaceId: Pe.string()
    }),
    surface: Pe.enum(["mcp_process", "exthost"]).optional().catch(void 0)
  });
function O5p(e) {
  return /^[a-z0-9][a-z0-9\-]*\.[a-z0-9][a-z0-9\-]*$/i.test(e);
}
var F5p = class {
    constructor(e) {
      this.storageService = e;
    }
    get extensions() {
      const e = this.storageService.get(N5p, 0, "[]");
      try {
        return JSON.parse(e);
      } catch {
        return [];
      }
    }
    has(e) {
      return this.extensions.indexOf(e) > -1;
    }
    add(e) {
      this.set([...this.extensions, e]);
    }
    set(e) {
      this.storageService.store(N5p, JSON.stringify(e), 0, 1);
    }
  },
  B5p = vn("extensionUrlHandler"),
  $Wn = class {
    static registerHandler(e) {
      return this.handlers.add(e), en(() => this.handlers.delete(e));
    }
    static getHandler(e) {
      for (const t of this.handlers) if (t.canHandleURL(e)) return t;
    }
  };
$Wn.handlers = new Set();
var U5p = class {
  static registerRouter(e) {
    return this.routers.add(e), en(() => this.routers.delete(e));
  }
  static async routeCallback(e, t) {
    for (const n of this.routers) if (await n.routeCallback(e, t)) return !0;
    return !1;
  }
};
U5p.routers = new Set();
function HWn(e) {
  if (!Bu.equals(e.authority, LQo) || e.path !== "/oauth/callback") return;
  const t = new URLSearchParams(e.query).get("state");
  if (t) try {
    const n = iN(ZZg(t)).toString(),
      i = U6b.safeParse(JSON.parse(n));
    return i.success ? i.data : void 0;
  } catch {
    return;
  }
}
var NQo = class {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    this.extensionService = t, this.dialogService = n, this.commandService = i, this.hostService = r, this.storageService = s, this.configurationService = o, this.notificationService = a, this.productService = c, this.contextService = l, this.extensionHandlers = new Map(), this.uriBuffer = new Map(), this.userTrustedExtensionsStorage = new F5p(s);
    const u = pMe(rn, () => this.garbageCollect(), F6b),
      h = this.storageService.get(PQo, 1);
    h && (this.storageService.remove(PQo, 1), this.handleURL(Ae.revive(JSON.parse(h)), {
      trusted: !0
    })), this.disposable = T_(e.registerHandler(this), u);
    const p = Wae.cache;
    setTimeout(() => p.forEach(([g, f]) => this.handleURL(g, f)));
  }
  async handleURL(e, t) {
    return this.handleURLInternal(e, t, !1);
  }
  async handleURLInternal(e, t, n) {
    if (!O5p(e.authority)) return !1;
    const i = e.authority,
      r = HWn(e),
      s = this.contextService.getWorkspace().id,
      o = $Wn.getHandler(e),
      a = t?.trusted || this.productService.trustedExtensionProtocolHandlers?.some(f => Bu.equals(f, i)) || this.didUserTrustExtension(Bu.toKey(i));
    if (o && a) {
      const f = await o.handleURL(e);
      if (f) return f;
    }
    if (!n && r && r.owner.workspaceId !== s) return !!(await U5p.routeCallback(e, t));
    const c = this.extensionHandlers.get(Bu.toKey(i));
    let l,
      u = !!c;
    if (c) l = c.extensionDisplayName;else {
      const f = await this.extensionService.getExtension(i);
      if (u = !!f, !f && !o) return await this.handleUnhandledURL(e, i, t, n), !0;
      l = f?.displayName ?? i;
    }
    if (!a) {
      const f = e.toString(!1);
      let v = f;
      v.length > 40 && (v = `${v.substring(0, 30)}...${v.substring(v.length - 5)}`);
      const b = await this.dialogService.confirm({
        message: k(12676, null, l),
        checkbox: {
          label: k(12677, null)
        },
        primaryButton: k(12678, null),
        custom: {
          markdownDetails: [{
            markdown: new Lc(`<div title="${f}" aria-label='${f}'>${v}</div>`, {
              supportHtml: !0
            })
          }]
        }
      });
      if (!b.confirmed) return !0;
      b.checkboxChecked && this.userTrustedExtensionsStorage.add(Bu.toKey(i));
    }
    if (o && !a) {
      const f = await o.handleURL(e);
      if (f) return f;
    }
    if (!u) return await this.handleUnhandledURL(e, i, {
      ...t,
      trusted: !0
    }, n), !0;
    const h = this.extensionHandlers.get(Bu.toKey(i));
    if (h) return c ? !1 : await this.handleURLByExtension(i, h, e, t);
    const p = new Date().getTime();
    let g = this.uriBuffer.get(Bu.toKey(i));
    return g || (g = [], this.uriBuffer.set(Bu.toKey(i), g)), g.push({
      timestamp: p,
      uri: e
    }), await this.extensionService.activateByEvent(`onUri:${Bu.toKey(i)}`, 1), !0;
  }
  registerExtensionHandler(e, t) {
    this.extensionHandlers.set(Bu.toKey(e), t);
    const n = this.uriBuffer.get(Bu.toKey(e)) || [];
    for (const {
      uri: i
    } of n) this.handleURLByExtension(e, t, i);
    this.uriBuffer.delete(Bu.toKey(e));
  }
  unregisterExtensionHandler(e) {
    this.extensionHandlers.delete(Bu.toKey(e));
  }
  async handleURLByExtensionId(e, t, n) {
    if (Bu.equals(e, LQo) && HWn(t)) {
      const r = $Wn.getHandler(t);
      if (r && (await r.handleURL(t))) return !0;
    }
    const i = this.extensionHandlers.get(Bu.toKey(e));
    return i ? this.handleURLByExtension(e, i, t, n) : this.handleURLInternal(t, n, !0);
  }
  async handleURLByExtension(e, t, n, i) {
    return await t.handleURL(n, i);
  }
  async handleUnhandledURL(e, t, n, i) {
    try {
      await this.commandService.executeCommand("workbench.extensions.installExtension", t, {
        justification: {
          reason: `${k(12679, null)}
${e.toString()}`,
          action: k(12680, null)
        },
        enable: !0
      });
    } catch (s) {
      Ia(s) || this.notificationService.error(s);
      return;
    }
    if (await this.extensionService.getExtension(t)) await this.handleURLInternal(e, {
      ...n,
      trusted: !0
    }, i);else {
      if (!(await this.dialogService.confirm({
        message: k(12681, null, t),
        primaryButton: k(12682, null)
      })).confirmed) return;
      this.storageService.store(PQo, JSON.stringify(e.toJSON()), 1, 1), await this.hostService.reload();
    }
  }
  garbageCollect() {
    const e = new Date().getTime(),
      t = new Map();
    this.uriBuffer.forEach((n, i) => {
      n = n.filter(({
        timestamp: r
      }) => e - r < O6b), n.length > 0 && t.set(i, n);
    }), this.uriBuffer = t;
  }
  didUserTrustExtension(e) {
    return this.userTrustedExtensionsStorage.has(e) ? !0 : this.getConfirmedTrustedExtensionIdsFromConfiguration().indexOf(e) > -1;
  }
  getConfirmedTrustedExtensionIdsFromConfiguration() {
    const e = this.configurationService.getValue(B6b);
    return Array.isArray(e) ? e : [];
  }
  dispose() {
    this.disposable.dispose(), this.extensionHandlers.clear(), this.uriBuffer.clear();
  }
};
NQo = re([C(0, Hoe), C(1, Ua), C(2, Mc), C(3, Wn), C(4, ec), C(5, _n), C(6, qt), C(7, pi), C(8, Ko), C(9, ei)], NQo), un(B5p, NQo, 0);
var Wae = class {
  static get cache() {
    Wae.disposable.dispose(), Wae.disposable = Ee.None;
    const e = Wae._cache;
    return Wae._cache = [], e;
  }
  constructor(e) {
    Wae.disposable = e.registerHandler(this);
  }
  async handleURL(e, t) {
    return O5p(e.authority) ? (Wae._cache.push([e, t]), !0) : !1;
  }
};
Wae.ID = "workbench.contrib.extensionUrlBootstrapHandler", Wae._cache = [], Wae.disposable = Ee.None, Wae = re([C(0, Hoe)], Wae), ls(Wae.ID, Wae, ds.BlockRestore);
var $6b = class extends vt {
  constructor() {
    super({
      id: "workbench.extensions.action.manageAuthorizedExtensionURIs",
      title: De(12684, "Manage Authorized Extension URIs..."),
      category: De(12685, "Extensions"),
      menu: {
        id: Le.CommandPalette,
        when: HV.toNegated()
      }
    });
  }
  async run(e) {
    const t = e.get(_n),
      n = e.get(Vs),
      i = new F5p(t),
      r = i.extensions.map(o => ({
        label: o,
        picked: !0
      }));
    if (r.length === 0) {
      await n.pick([{
        label: k(12683, null)
      }]);
      return;
    }
    const s = await n.pick(r, {
      canPickMany: !0
    });
    s && i.set(s.map(o => o.label));
  }
};
Ye($6b), V_(), I(), Jt(), ro(), we(), nt(), Vn(), $6n(), I(), Qt(), I(), Qt();
function OQo(e) {
  const t = typeof e == "string" ? Ae.parse(e) : e;
  return t.with({
    path: t.path.replace(/\/+$/, ""),
    query: null,
    fragment: null
  });
}
function $5p(e, t) {
  const n = OQo(e);
  let i = OQo(t);
  if (!/^[^./:]*:\/\//.test(t)) {
    if (n.scheme !== "http" && n.scheme !== "https") return !1;
    i = OQo(`${n.scheme}://${t}`);
  }
  return FQo(n.scheme, i.scheme) && FQo(n.authority, i.authority, !0) && (i.path === "/" || FQo(n.path, i.path));
}
function FQo(e, t, n = !1) {
  const i = Array.from({
    length: e.length + 1
  }).map(() => Array.from({
    length: t.length + 1
  }).map(() => {}));
  return cWe(i, n, e, t, 0, 0);
}
function cWe(e, t, n, i, r, s) {
  if (e[r]?.[s] !== void 0) return e[r][s];
  const o = [];
  if (r === n.length) return s === i.length ? !0 : t && i[s] + i[s + 1] === ":*" ? s + 2 === i.length : !1;
  if (s === i.length) return n.slice(r)[0] === "/";
  if (n[r] === i[s] && o.push(cWe(e, t, n, i, r + 1, s + 1)), i[s] + i[s + 1] === "*." && (["/", ":"].includes(n[r]) || o.push(cWe(e, t, n, i, r + 1, s)), (r === 0 || n[r - 1] === ".") && o.push(cWe(e, t, n, i, r, s + 2))), i[s] === "*" && (r + 1 === n.length ? o.push(cWe(e, t, n, i, r + 1, s + 1)) : o.push(cWe(e, t, n, i, r + 1, s)), o.push(cWe(e, t, n, i, r, s + 1))), t && i[s] + i[s + 1] === ":*") if (n[r] === ":") {
    let a = r + 1;
    do a++; while (/[0-9]/.test(n[a]));
    o.push(cWe(e, t, n, i, a, s + 2));
  } else o.push(cWe(e, t, n, i, r, s + 2));
  return e[r][s] = o.some(a => a === !0);
}
function H5p(e, t) {
  if (t = t.map(n => W5p(n.replace(/\\/g, "/"))), !H6b(e) && !t.includes("*")) return !1;
  if (e = Ae.parse(W5p(e.toString(!0).replace(/\\/g, "/"))), V6b(e.authority)) return !0;
  for (let n = 0; n < t.length; n++) if (t[n] === "*" || $5p(e, t[n])) return !0;
  return !1;
}
function H6b(e) {
  return e.authority.length > 0 && !W6b(e);
}
function W6b(e) {
  return e.authority.includes("@");
}
function W5p(e) {
  const t = ["github.com"];
  try {
    const n = typeof e == "string" ? Ae.parse(e, !0) : e;
    return t.includes(n.authority) ? n.with({
      path: n.path.toLowerCase()
    }).toString(!0) : n.toString(!0);
  } catch {
    return e.toString();
  }
}
var G6b = /^localhost(:\d+)?$/i,
  j6b = /^127.0.0.1(:\d+)?$/;
function V6b(e) {
  return G6b.test(e) || j6b.test(e);
}
Ct();
var BQo = vn("ITrustedDomainService"),
  UQo = class extends Ee {
    constructor(e, t) {
      super(), this._instantiationService = e, this._storageService = t, this._onDidChangeTrustedDomains = this._register(new be()), this.onDidChangeTrustedDomains = this._onDidChangeTrustedDomains.event;
      const n = () => new k9e(rn, () => {
        const {
          defaultTrustedDomains: i,
          trustedDomains: r
        } = this._instantiationService.invokeFunction(jir);
        return [...i, ...r];
      });
      this._staticTrustedDomainsResult = n(), this._register(this._storageService.onDidChangeValue(-1, jNe, this._store)(() => {
        this._staticTrustedDomainsResult?.dispose(), this._staticTrustedDomainsResult = n(), this._onDidChangeTrustedDomains.fire();
      }));
    }
    isValid(e) {
      const {
          defaultTrustedDomains: t,
          trustedDomains: n
        } = this._instantiationService.invokeFunction(jir),
        i = [...t, ...n];
      return H5p(e, i);
    }
  };
UQo = re([C(0, wt), C(1, _n)], UQo);
var q6b = class {
    constructor(e, t, n, i) {
      this.proxy = e, this.handle = t, this.extensionId = n, this.extensionDisplayName = i;
    }
    async handleURL(e, t) {
      return Bu.equals(this.extensionId, e.authority) ? (await this.proxy.$handleExternalUri(this.handle, e), !0) : !1;
    }
  },
  G5p = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.urlService = n, this.extensionUrlHandler = i, this.handlers = new Map(), this.handlerDisposables = this._register(new fo()), this.proxy = e.getProxy(og.ExtHostUrls);
    }
    async $registerUriHandler(e, t, n) {
      const i = this.handlers.get(e);
      i && this.extensionUrlHandler.unregisterExtensionHandler(i.extensionId);
      const r = new q6b(this.proxy, e, t, n),
        s = this.urlService.registerHandler(r);
      this.handlers.set(e, {
        extensionId: t
      }), this.handlerDisposables.set(e, s), this.extensionUrlHandler.registerExtensionHandler(t, r);
    }
    async $unregisterUriHandler(e) {
      const t = this.handlers.get(e);
      t && (this.extensionUrlHandler.unregisterExtensionHandler(t.extensionId), this.handlers.delete(e), this.handlerDisposables.deleteAndDispose(e));
    }
    async $createAppUri(e) {
      return this.urlService.create(e);
    }
    dispose() {
      this.handlers.forEach(({
        extensionId: e
      }) => {
        this.extensionUrlHandler.unregisterExtensionHandler(e);
      }), this.handlers.clear(), super.dispose();
    }
  };
G5p = re([Wg(zp.MainThreadUrls), C(1, BQo), C(2, Hoe), C(3, B5p)], G5p), I(), zo(), ii(), we(), hi(), ut(), tr(), lo(), Vn(), I(), _h(), Ux(), ut(), pr();
var WWn = "default",
  $Qo = "workbench.externalUriOpeners",
  HQo = {
    type: "string",
    enum: []
  },
  j5p = "\n- `https://microsoft.com`: Matches this specific domain using https\n- `https://microsoft.com:8080`: Matches this specific domain on this port using https\n- `https://microsoft.com:*`: Matches this specific domain on any port using https\n- `https://microsoft.com/foo`: Matches `https://microsoft.com/foo` and `https://microsoft.com/foo/bar`, but not `https://microsoft.com/foobar` or `https://microsoft.com/bar`\n- `https://*.microsoft.com`: Match all domains ending in `microsoft.com` using https\n- `microsoft.com`: Match this specific domain using either http or https\n- `*.microsoft.com`: Match all domains ending in `microsoft.com` using either http or https\n- `http://192.168.0.1`: Matches this specific IP using http\n- `http://192.168.0.*`: Matches all IP's with this prefix using http\n- `*`: Match all domains using either http or https",
  V5p = {
    ...lz,
    properties: {
      [$Qo]: {
        type: "object",
        markdownDescription: k(6933, null),
        defaultSnippets: [{
          body: {
            "example.com": "$1"
          }
        }],
        additionalProperties: {
          anyOf: [{
            type: "string",
            markdownDescription: k(6934, null, j5p)
          }, {
            type: "string",
            markdownDescription: k(6935, null, j5p),
            enum: [WWn],
            enumDescriptions: [k(6936, null)]
          }, HQo]
        }
      }
    }
  };
function z6b(e, t) {
  HQo.enum = e, HQo.enumDescriptions = t, yn.as(gu.Configuration).notifyConfigurationSchemaUpdated(V5p);
}
I(), we(), Vn(), Iz(), mc();
var GWn = class extends Ee {
  constructor(e, t) {
    super(), this._extensionService = t, this._openers = new Map(), this._memento = new b9(GWn.STORAGE_ID, e), this._mementoObject = this._memento.getMemento(0, 1);
    for (const [n, i] of Object.entries(this._mementoObject || {})) this.add(n, i.extensionId, {
      isCurrentlyRegistered: !1
    });
    this.invalidateOpenersOnExtensionsChanged(), this._register(this._extensionService.onDidChangeExtensions(() => this.invalidateOpenersOnExtensionsChanged())), this._register(this._extensionService.onDidChangeExtensionsStatus(() => this.invalidateOpenersOnExtensionsChanged()));
  }
  didRegisterOpener(e, t) {
    this.add(e, t, {
      isCurrentlyRegistered: !0
    });
  }
  add(e, t, n) {
    const i = this._openers.get(e);
    if (i) {
      i.isCurrentlyRegistered = i.isCurrentlyRegistered || n.isCurrentlyRegistered;
      return;
    }
    const r = {
      extensionId: t,
      isCurrentlyRegistered: n.isCurrentlyRegistered
    };
    this._openers.set(e, r), this._mementoObject[e] = r, this._memento.saveMemento(), this.updateSchema();
  }
  delete(e) {
    this._openers.delete(e), delete this._mementoObject[e], this._memento.saveMemento(), this.updateSchema();
  }
  async invalidateOpenersOnExtensionsChanged() {
    await this._extensionService.whenInstalledExtensionsRegistered();
    const e = this._extensionService.extensions;
    for (const [t, n] of this._openers) {
      const i = e.find(r => r.identifier.value === n.extensionId);
      i ? this._extensionService.canRemoveExtension(i) || n.isCurrentlyRegistered || this.delete(t) : this.delete(t);
    }
  }
  updateSchema() {
    const e = [],
      t = [];
    for (const [n, i] of this._openers) e.push(n), t.push(i.extensionId);
    z6b(e, t);
  }
};
GWn.STORAGE_ID = "externalUriOpeners", GWn = re([C(0, _n), C(1, Ua)], GWn), I(), Ag(), we(), l2(), qn(), Qt(), Vp(), ut(), Sn(), nt(), Xn(), lo(), tc(), QS();
var k_r = vn("externalUriOpenerService"),
  WQo = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.configurationService = t, this.logService = n, this.preferencesService = i, this.quickInputService = r, this._providers = new hA(), this._register(e.registerExternalOpener(this));
    }
    registerExternalOpenerProvider(e) {
      return {
        dispose: this._providers.push(e)
      };
    }
    async getOpeners(e, t, n, i) {
      const r = await this.getAllOpenersForUri(e);
      if (r.size === 0) return [];
      if (n.preferredOpenerId) {
        if (n.preferredOpenerId === WWn) return [];
        const c = r.get(n.preferredOpenerId);
        if (c) return [c];
      }
      const s = this.getConfiguredOpenerForUri(r, e);
      if (s) return s === WWn ? [] : [s];
      const o = [];
      if (await Promise.all(Array.from(r.values()).map(async c => {
        let l;
        try {
          l = await c.canOpen(n.sourceUri, i);
        } catch (u) {
          this.logService.error(u);
          return;
        }
        switch (l) {
          case bft.Option:
          case bft.Default:
          case bft.Preferred:
            o.push({
              opener: c,
              priority: l
            });
            break;
        }
      })), o.length === 0) return [];
      const a = o.filter(c => c.priority === bft.Preferred).at(0);
      return a ? [a.opener] : !t && o.every(c => c.priority === bft.Option) ? [] : o.map(c => c.opener);
    }
    async openExternal(e, t, n) {
      const i = typeof e == "string" ? Ae.parse(e) : e,
        r = await this.getOpeners(i, !1, t, n);
      return r.length === 0 ? !1 : r.length === 1 ? r[0].openExternalUri(i, t, n) : this.showOpenerPrompt(r, i, t, n);
    }
    async getOpener(e, t, n) {
      const i = await this.getOpeners(e, !0, t, n);
      if (i.length >= 1) return i[0];
    }
    async getAllOpenersForUri(e) {
      const t = new Map();
      return await Promise.all(ba.map(this._providers, async n => {
        for await (const i of n.getOpeners(e)) t.set(i.id, i);
      })), t;
    }
    getConfiguredOpenerForUri(e, t) {
      const n = this.configurationService.getValue($Qo) || {};
      for (const [i, r] of Object.entries(n)) if ($5p(t, i)) {
        if (r === WWn) return "default";
        const s = e.get(r);
        if (s) return s;
      }
    }
    async showOpenerPrompt(e, t, n, i) {
      const r = e.map(o => ({
        label: o.label,
        opener: o
      }));
      r.push({
        label: k(Fl ? 6937 : 6938, null),
        opener: void 0
      }, {
        type: "separator"
      }, {
        label: k(6939, null),
        opener: "configureDefault"
      });
      const s = await this.quickInputService.pick(r, {
        placeHolder: k(6940, null, t.toString())
      });
      return s ? typeof s.opener > "u" ? !1 : s.opener === "configureDefault" ? (await this.preferencesService.openUserSettings({
        jsonEditor: !0,
        revealSetting: {
          key: $Qo,
          edit: !0
        }
      }), !0) : s.opener.openExternalUri(t, n, i) : !0;
    }
  };
WQo = re([C(0, zs), C(1, qt), C(2, Gn), C(3, sg), C(4, Vs)], WQo), mc();
var q5p = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.extensionService = i, this.openerService = r, this.notificationService = s, this._registeredOpeners = new Map(), this.proxy = e.getProxy(og.ExtHostUriOpeners), this._register(n.registerExternalOpenerProvider(this)), this._contributedExternalUriOpenersStore = this._register(new GWn(t, i));
  }
  async *getOpeners(e) {
    if (!(e.scheme !== ft.http && e.scheme !== ft.https)) {
      await this.extensionService.activateByEvent(`onOpenExternalUri:${e.scheme}`);
      for (const [t, n] of this._registeredOpeners) n.schemes.has(e.scheme) && (yield this.createOpener(t, n));
    }
  }
  createOpener(e, t) {
    return {
      id: e,
      label: t.label,
      canOpen: (n, i) => this.proxy.$canOpenUri(e, n, i),
      openExternalUri: async (n, i, r) => {
        try {
          await this.proxy.$openUri(e, {
            resolvedUri: n,
            sourceUri: i.sourceUri
          }, r);
        } catch (s) {
          if (!Ia(s)) {
            const o = new dr("default", k(2788, null), void 0, void 0, async () => {
              await this.openerService.open(n, {
                allowTunneling: !1,
                allowContributedOpeners: WWn
              });
            });
            o.tooltip = n.toString(), this.notificationService.notify({
              severity: _i.Error,
              message: k(2789, null, e, s.toString()),
              actions: {
                primary: [o]
              }
            });
          }
        }
        return !0;
      }
    };
  }
  async $registerUriOpener(e, t, n, i) {
    if (this._registeredOpeners.has(e)) throw new Error(`Opener with id '${e}' already registered`);
    this._registeredOpeners.set(e, {
      schemes: new Set(t),
      label: i,
      extensionId: n
    }), this._contributedExternalUriOpenersStore.didRegisterOpener(e, n.value);
  }
  async $unregisterUriOpener(e) {
    this._registeredOpeners.delete(e), this._contributedExternalUriOpenersStore.delete(e);
  }
  dispose() {
    super.dispose(), this._registeredOpeners.clear();
  }
};
q5p = re([Wg(zp.MainThreadUriOpeners), C(1, _n), C(2, k_r), C(3, Ua), C(4, zs), C(5, pi)], q5p), I(), Ct(), we(), Qt(), lo(), Ul(), I(), gn(), Ct(), we(), Mn(), nt(), I();
var K6b = class {
    constructor() {
      this.todo = [], this.add = e => {
        this.todo.push(e);
      };
    }
    take(e, t) {
      this.add = n => t.createInstance(n, e), this.todo.forEach(this.add), this.todo = [];
    }
  },
  z5p = new K6b(),
  Y6b = 1e4,
  cxt = Zu("IUserActivityService"),
  GQo = class extends Ee {
    constructor(e) {
      super(), this.markInactive = this._register(new sc(() => {
        this.isActive = !1, this.changeEmitter.fire(!1);
      }, Y6b)), this.changeEmitter = this._register(new be()), this.active = 0, this.isActive = !0, this.onDidChangeIsActive = this.changeEmitter.event, this._register(jfe(() => z5p.take(this, e)));
    }
    markActive(e) {
      if (e?.whenHeldFor) {
        const t = new We();
        return t.add(nl(() => t.add(this.markActive()), e.whenHeldFor)), t;
      }
      return ++this.active === 1 && (this.isActive = !0, this.changeEmitter.fire(!0), this.markInactive.cancel()), en(() => {
        --this.active === 0 && this.markInactive.schedule();
      });
    }
  };
GQo = re([C(0, wt)], GQo), un(cxt, GQo, 1, 1), Fo();
var K5p = class {
  constructor(e, t, n, i) {
    this.hostService = t, this.openerService = n, this.userActivityService = i, this.disposables = new We(), this.proxy = e.getProxy(og.ExtHostWindow), It.latch(t.onDidChangeFocus)(this.proxy.$onDidChangeWindowFocus, this.proxy, this.disposables), i.onDidChangeIsActive(this.proxy.$onDidChangeWindowActive, this.proxy, this.disposables), this.registerNativeHandle();
  }
  dispose() {
    this.disposables.dispose();
  }
  registerNativeHandle() {
    It.latch(this.hostService.onDidChangeActiveWindow)(async e => {
      const t = await this.hostService.getNativeWindowHandle(e);
      this.proxy.$onDidChangeActiveNativeWindowHandle(t ? vx(t) : void 0);
    }, this, this.disposables);
  }
  $getInitialState() {
    return Promise.resolve({
      isFocused: this.hostService.hasFocus,
      isActive: this.userActivityService.isActive
    });
  }
  async $openUri(e, t, n) {
    const i = Ae.from(e);
    let r;
    return t && Ae.parse(t).toString() === i.toString() ? r = t : r = i, this.openerService.open(r, {
      openExternal: !0,
      allowTunneling: n.allowTunneling,
      allowContributedOpeners: n.allowContributedOpeners,
      githubLinkTelemetrySource: "extension_api"
    });
  }
  async $asExternalUri(e, t) {
    return (await this.openerService.resolveExternalUri(Ae.revive(e), t)).resolved;
  }
};
K5p = re([Wg(zp.MainThreadWindow), C(1, ec), C(2, zs), C(3, cxt)], K5p), I(), we(), nt(), I(), Jt(), gn(), Lr(), ii(), Ct(), we(), hi(), ga(), Ui(), Qt(), eo(), ut(), jc(), Wi(), nt(), xu(), Vn(), zP(), I(), Ct(), we(), ga(), Ui(), jl(), ut(), xu(), mc(), Dg();
var w_r = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.viewType = e, this._resource = t, this._model = n, this.textFileService = i, this._labelService = r, this._onDidChangeOrphaned = this._register(new be()), this.onDidChangeOrphaned = this._onDidChangeOrphaned.event, this._onDidChangeReadonly = this._register(new be()), this.onDidChangeReadonly = this._onDidChangeReadonly.event, this._onDidChangeDirty = this._register(new be()), this.onDidChangeDirty = this._onDidChangeDirty.event, this._onDidChangeContent = this._register(new be()), this.onDidChangeContent = this._onDidChangeContent.event, this._register(n), this._textFileModel = this.textFileService.files.get(t), this._textFileModel && (this._register(this._textFileModel.onDidChangeOrphaned(() => this._onDidChangeOrphaned.fire())), this._register(this._textFileModel.onDidChangeReadonly(() => this._onDidChangeReadonly.fire()))), this._register(this.textFileService.files.onDidChangeDirty(o => {
      xc(this.resource, o.resource) && (this._onDidChangeDirty.fire(), this._onDidChangeContent.fire());
    })), this._register(s.onWillStop(o => {
      o.veto(!0, k(5377, null, this.name));
    }));
  }
  static async create(e, t, n) {
    return e.invokeFunction(async i => {
      const s = await i.get(wc).createModelReference(n);
      return e.createInstance(w_r, t, n, s);
    });
  }
  get resource() {
    return this._resource;
  }
  get name() {
    return du(this._labelService.getUriLabel(this._resource));
  }
  isReadonly() {
    return this._model.object.isReadonly();
  }
  get backupId() {}
  get canHotExit() {
    return !0;
  }
  isDirty() {
    return this.textFileService.isDirty(this.resource);
  }
  isOrphaned() {
    return !!this._textFileModel?.hasState(4);
  }
  async revert(e) {
    return this.textFileService.revert(this.resource, e);
  }
  saveCustomEditor(e) {
    return this.textFileService.save(this.resource, e);
  }
  async saveCustomEditorAs(e, t, n) {
    return !!(await this.textFileService.saveAs(e, t, n));
  }
};
w_r = re([C(3, tm), C(4, pc), C(5, Ua)], w_r), zEe(), Gc(), $i(), jr(), mc(), Tu(), I(), gn(), Lr(), Ct(), we(), Wi();