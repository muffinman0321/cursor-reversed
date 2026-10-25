var Yvb = class {
    constructor(t) {
      this.storageService = t;
    }
    get extensions() {
      const t = this.storageService.get(Vvb, 0, "[]");
      try {
        return JSON.parse(t);
      } catch {
        return [];
      }
    }
    has(t) {
      return this.extensions.indexOf(t) > -1;
    }
    add(t) {
      this.set([...this.extensions, t]);
    }
    set(t) {
      this.storageService.store(Vvb, JSON.stringify(t), 0, 1);
    }
  },
  J7c = Qn("extensionUrlHandler"),
  Czi = class {
    static registerHandler(t) {
      return this.handlers.add(t), On(() => this.handlers.delete(t));
    }
    static getHandler(t) {
      for (const e of this.handlers) if (e.canHandleURL(t)) return e;
    }
  };
Czi.handlers = new Set();
var e8c = class {
  static registerRouter(t) {
    return this.routers.add(t), On(() => this.routers.delete(t));
  }
  static async routeCallback(t, e) {
    for (const n of this.routers) if (await n.routeCallback(t, e)) return !0;
    return !1;
  }
};
e8c.routers = new Set();
function fUn(t) {
  if (!am.equals(t.authority, FVs) || t.path !== "/oauth/callback") return;
  const e = new URLSearchParams(t.query).get("state");
  if (e) try {
    const n = P3(rt1(e)).toString(),
      i = MwE.safeParse(JSON.parse(n));
    return i.success ? i.data : void 0;
  } catch {
    return;
  }
}
var t8c = class {
  constructor(t, e, n, i, r, s, o, a, l, c) {
    this.extensionService = e, this.dialogService = n, this.commandService = i, this.hostService = r, this.storageService = s, this.configurationService = o, this.notificationService = a, this.productService = l, this.contextService = c, this.extensionHandlers = new Map(), this.uriBuffer = new Map(), this.userTrustedExtensionsStorage = new Yvb(s);
    const u = ont(Ut, () => this.garbageCollect(), RwE),
      d = this.storageService.get(Z7c, 1);
    d && (this.storageService.remove(Z7c, 1), this.handleURL(st.revive(JSON.parse(d)), {
      trusted: !0
    })), this.disposable = bS(t.registerHandler(this), u);
    const h = M1e.cache;
    setTimeout(() => h.forEach(([p, f]) => this.handleURL(p, f)));
  }
  async handleURL(t, e) {
    return this.handleURLInternal(t, e, !1);
  }
  async handleURLInternal(t, e, n) {
    if (!Kvb(t.authority)) return !1;
    const i = t.authority,
      r = fUn(t),
      s = this.contextService.getWorkspace().id,
      o = Czi.getHandler(t),
      a = e?.trusted || this.productService.trustedExtensionProtocolHandlers?.some(f => am.equals(f, i)) || this.didUserTrustExtension(am.toKey(i));
    if (o && a) {
      const f = await o.handleURL(t);
      if (f) return f;
    }
    if (!n && r && r.owner.workspaceId !== s) return !!(await e8c.routeCallback(t, e));
    const l = this.extensionHandlers.get(am.toKey(i));
    let c,
      u = !!l;
    if (l) c = l.extensionDisplayName;else {
      const f = await this.extensionService.getExtension(i);
      if (u = !!f, !f && !o) return await this.handleUnhandledURL(t, i, e, n), !0;
      c = f?.displayName ?? i;
    }
    if (!a) {
      const f = t.toString(!1);
      let g = f;
      g.length > 40 && (g = `${g.substring(0, 30)}...${g.substring(g.length - 5)}`);
      const _ = await this.dialogService.confirm({
        message: D(12676, null, c),
        checkbox: {
          label: D(12677, null)
        },
        primaryButton: D(12678, null),
        custom: {
          markdownDetails: [{
            markdown: new zg(`<div title="${f}" aria-label='${f}'>${g}</div>`, {
              supportHtml: !0
            })
          }]
        }
      });
      if (!_.confirmed) return !0;
      _.checkboxChecked && this.userTrustedExtensionsStorage.add(am.toKey(i));
    }
    if (o && !a) {
      const f = await o.handleURL(t);
      if (f) return f;
    }
    if (!u) return await this.handleUnhandledURL(t, i, {
      ...e,
      trusted: !0
    }, n), !0;
    const d = this.extensionHandlers.get(am.toKey(i));
    if (d) return l ? !1 : await this.handleURLByExtension(i, d, t, e);
    const h = new Date().getTime();
    let p = this.uriBuffer.get(am.toKey(i));
    return p || (p = [], this.uriBuffer.set(am.toKey(i), p)), p.push({
      timestamp: h,
      uri: t
    }), await this.extensionService.activateByEvent(`onUri:${am.toKey(i)}`, 1), !0;
  }
  registerExtensionHandler(t, e) {
    this.extensionHandlers.set(am.toKey(t), e);
    const n = this.uriBuffer.get(am.toKey(t)) || [];
    for (const {
      uri: i
    } of n) this.handleURLByExtension(t, e, i);
    this.uriBuffer.delete(am.toKey(t));
  }
  unregisterExtensionHandler(t) {
    this.extensionHandlers.delete(am.toKey(t));
  }
  async handleURLByExtensionId(t, e, n) {
    if (am.equals(t, FVs) && fUn(e)) {
      const r = Czi.getHandler(e);
      if (r && (await r.handleURL(e))) return !0;
    }
    const i = this.extensionHandlers.get(am.toKey(t));
    return i ? this.handleURLByExtension(t, i, e, n) : this.handleURLInternal(e, n, !0);
  }
  async handleURLByExtension(t, e, n, i) {
    return await e.handleURL(n, i);
  }
  async handleUnhandledURL(t, e, n, i) {
    try {
      await this.commandService.executeCommand("workbench.extensions.installExtension", e, {
        justification: {
          reason: `${D(12679, null)}
${t.toString()}`,
          action: D(12680, null)
        },
        enable: !0
      });
    } catch (s) {
      Ra(s) || this.notificationService.error(s);
      return;
    }
    if (await this.extensionService.getExtension(e)) await this.handleURLInternal(t, {
      ...n,
      trusted: !0
    }, i);else {
      if (!(await this.dialogService.confirm({
        message: D(12681, null, e),
        primaryButton: D(12682, null)
      })).confirmed) return;
      this.storageService.store(Z7c, JSON.stringify(t.toJSON()), 1, 1), await this.hostService.reload();
    }
  }
  garbageCollect() {
    const t = new Date().getTime(),
      e = new Map();
    this.uriBuffer.forEach((n, i) => {
      n = n.filter(({
        timestamp: r
      }) => t - r < AwE), n.length > 0 && e.set(i, n);
    }), this.uriBuffer = e;
  }
  didUserTrustExtension(t) {
    return this.userTrustedExtensionsStorage.has(t) ? !0 : this.getConfirmedTrustedExtensionIdsFromConfiguration().indexOf(t) > -1;
  }
  getConfirmedTrustedExtensionIdsFromConfiguration() {
    const t = this.configurationService.getValue(PwE);
    return Array.isArray(t) ? t : [];
  }
  dispose() {
    this.disposable.dispose(), this.extensionHandlers.clear(), this.uriBuffer.clear();
  }
};
t8c = Ae([F(0, Tbe), F(1, nd), F(2, ud), F(3, sr), F(4, Ec), F(5, yi), F(6, fi), F(7, $r), F(8, _c), F(9, kr)], t8c), Cn(J7c, t8c, 0);
var M1e = class {
  static get cache() {
    M1e.disposable.dispose(), M1e.disposable = at.None;
    const t = M1e._cache;
    return M1e._cache = [], t;
  }
  constructor(t) {
    M1e.disposable = t.registerHandler(this);
  }
  async handleURL(t, e) {
    return Kvb(t.authority) ? (M1e._cache.push([t, e]), !0) : !1;
  }
};
M1e.ID = "workbench.contrib.extensionUrlBootstrapHandler", M1e._cache = [], M1e.disposable = at.None, M1e = Ae([F(0, Tbe)], M1e), Wo(M1e.ID, M1e, Ho.BlockRestore);
var DwE = class extends ln {
  constructor() {
    super({
      id: "workbench.extensions.action.manageAuthorizedExtensionURIs",
      title: xt(12684, "Manage Authorized Extension URIs..."),
      category: xt(12685, "Extensions"),
      menu: {
        id: Nt.CommandPalette,
        when: vve.toNegated()
      }
    });
  }
  async run(t) {
    const e = t.get(yi),
      n = t.get(Pl),
      i = new Yvb(e),
      r = i.extensions.map(o => ({
        label: o,
        picked: !0
      }));
    if (r.length === 0) {
      await n.pick([{
        label: D(12683, null)
      }]);
      return;
    }
    const s = await n.pick(r, {
      canPickMany: !0
    });
    s && i.set(s.map(o => o.label));
  }
};
Ht(DwE), M0(), E(), qn(), Ns(), Ve(), kt(), er(), ARi(), E(), Sn(), E(), Sn();
function n8c(t) {
  const e = typeof t == "string" ? st.parse(t) : t;
  return e.with({
    path: e.path.replace(/\/+$/, ""),
    query: null,
    fragment: null
  });
}
function Xvb(t, e) {
  const n = n8c(t);
  let i = n8c(e);
  if (!/^[^./:]*:\/\//.test(e)) {
    if (n.scheme !== "http" && n.scheme !== "https") return !1;
    i = n8c(`${n.scheme}://${e}`);
  }
  return i8c(n.scheme, i.scheme) && i8c(n.authority, i.authority, !0) && (i.path === "/" || i8c(n.path, i.path));
}
function i8c(t, e, n = !1) {
  const i = Array.from({
    length: t.length + 1
  }).map(() => Array.from({
    length: e.length + 1
  }).map(() => {}));
  return Rpt(i, n, t, e, 0, 0);
}
function Rpt(t, e, n, i, r, s) {
  if (t[r]?.[s] !== void 0) return t[r][s];
  const o = [];
  if (r === n.length) return s === i.length ? !0 : e && i[s] + i[s + 1] === ":*" ? s + 2 === i.length : !1;
  if (s === i.length) return n.slice(r)[0] === "/";
  if (n[r] === i[s] && o.push(Rpt(t, e, n, i, r + 1, s + 1)), i[s] + i[s + 1] === "*." && (["/", ":"].includes(n[r]) || o.push(Rpt(t, e, n, i, r + 1, s)), (r === 0 || n[r - 1] === ".") && o.push(Rpt(t, e, n, i, r, s + 2))), i[s] === "*" && (r + 1 === n.length ? o.push(Rpt(t, e, n, i, r + 1, s + 1)) : o.push(Rpt(t, e, n, i, r + 1, s)), o.push(Rpt(t, e, n, i, r, s + 1))), e && i[s] + i[s + 1] === ":*") if (n[r] === ":") {
    let a = r + 1;
    do a++; while (/[0-9]/.test(n[a]));
    o.push(Rpt(t, e, n, i, a, s + 2));
  } else o.push(Rpt(t, e, n, i, r, s + 2));
  return t[r][s] = o.some(a => a === !0);
}
function Qvb(t, e) {
  if (e = e.map(n => Zvb(n.replace(/\\/g, "/"))), !NwE(t) && !e.includes("*")) return !1;
  if (t = st.parse(Zvb(t.toString(!0).replace(/\\/g, "/"))), BwE(t.authority)) return !0;
  for (let n = 0; n < e.length; n++) if (e[n] === "*" || Xvb(t, e[n])) return !0;
  return !1;
}
function NwE(t) {
  return t.authority.length > 0 && !LwE(t);
}
function LwE(t) {
  return t.authority.includes("@");
}
function Zvb(t) {
  const e = ["github.com"];
  try {
    const n = typeof t == "string" ? st.parse(t, !0) : t;
    return e.includes(n.authority) ? n.with({
      path: n.path.toLowerCase()
    }).toString(!0) : n.toString(!0);
  } catch {
    return t.toString();
  }
}
var OwE = /^localhost(:\d+)?$/i,
  FwE = /^127.0.0.1(:\d+)?$/;
function BwE(t) {
  return OwE.test(t) || FwE.test(t);
}
qt();
var r8c = Qn("ITrustedDomainService"),
  s8c = class extends at {
    constructor(t, e) {
      super(), this._instantiationService = t, this._storageService = e, this._onDidChangeTrustedDomains = this._register(new Ze()), this.onDidChangeTrustedDomains = this._onDidChangeTrustedDomains.event;
      const n = () => new Fyt(Ut, () => {
        const {
          defaultTrustedDomains: i,
          trustedDomains: r
        } = this._instantiationService.invokeFunction(Fds);
        return [...i, ...r];
      });
      this._staticTrustedDomainsResult = n(), this._register(this._storageService.onDidChangeValue(-1, zze, this._store)(() => {
        this._staticTrustedDomainsResult?.dispose(), this._staticTrustedDomainsResult = n(), this._onDidChangeTrustedDomains.fire();
      }));
    }
    isValid(t) {
      const {
          defaultTrustedDomains: e,
          trustedDomains: n
        } = this._instantiationService.invokeFunction(Fds),
        i = [...e, ...n];
      return Qvb(t, i);
    }
  };
s8c = Ae([F(0, _n), F(1, yi)], s8c);
var UwE = class {
    constructor(t, e, n, i) {
      this.proxy = t, this.handle = e, this.extensionId = n, this.extensionDisplayName = i;
    }
    async handleURL(t, e) {
      return am.equals(this.extensionId, t.authority) ? (await this.proxy.$handleExternalUri(this.handle, t), !0) : !1;
    }
  },
  Jvb = class extends at {
    constructor(t, e, n, i) {
      super(), this.urlService = n, this.extensionUrlHandler = i, this.handlers = new Map(), this.handlerDisposables = this._register(new ua()), this.proxy = t.getProxy(kb.ExtHostUrls);
    }
    async $registerUriHandler(t, e, n) {
      const i = this.handlers.get(t);
      i && this.extensionUrlHandler.unregisterExtensionHandler(i.extensionId);
      const r = new UwE(this.proxy, t, e, n),
        s = this.urlService.registerHandler(r);
      this.handlers.set(t, {
        extensionId: e
      }), this.handlerDisposables.set(t, s), this.extensionUrlHandler.registerExtensionHandler(e, r);
    }
    async $unregisterUriHandler(t) {
      const e = this.handlers.get(t);
      e && (this.extensionUrlHandler.unregisterExtensionHandler(e.extensionId), this.handlers.delete(t), this.handlerDisposables.deleteAndDispose(t));
    }
    async $createAppUri(t) {
      return this.urlService.create(t);
    }
    dispose() {
      this.handlers.forEach(({
        extensionId: t
      }) => {
        this.extensionUrlHandler.unregisterExtensionHandler(t);
      }), this.handlers.clear(), super.dispose();
    }
  };
Jvb = Ae([Uv(hg.MainThreadUrls), F(1, r8c), F(2, Tbe), F(3, J7c)], Jvb), E(), gu(), bi(), Ve(), Yi(), Lt(), Gs(), kc(), er(), E(), Jf(), r5(), Lt(), To();
var Tzi = "default",
  o8c = "workbench.externalUriOpeners",
  a8c = {
    type: "string",
    enum: []
  },
  e_b = "\n- `https://microsoft.com`: Matches this specific domain using https\n- `https://microsoft.com:8080`: Matches this specific domain on this port using https\n- `https://microsoft.com:*`: Matches this specific domain on any port using https\n- `https://microsoft.com/foo`: Matches `https://microsoft.com/foo` and `https://microsoft.com/foo/bar`, but not `https://microsoft.com/foobar` or `https://microsoft.com/bar`\n- `https://*.microsoft.com`: Match all domains ending in `microsoft.com` using https\n- `microsoft.com`: Match this specific domain using either http or https\n- `*.microsoft.com`: Match all domains ending in `microsoft.com` using either http or https\n- `http://192.168.0.1`: Matches this specific IP using http\n- `http://192.168.0.*`: Matches all IP's with this prefix using http\n- `*`: Match all domains using either http or https",
  t_b = {
    ...Kpe,
    properties: {
      [o8c]: {
        type: "object",
        markdownDescription: D(6933, null),
        defaultSnippets: [{
          body: {
            "example.com": "$1"
          }
        }],
        additionalProperties: {
          anyOf: [{
            type: "string",
            markdownDescription: D(6934, null, e_b)
          }, {
            type: "string",
            markdownDescription: D(6935, null, e_b),
            enum: [Tzi],
            enumDescriptions: [D(6936, null)]
          }, a8c]
        }
      }
    }
  };
function jwE(t, e) {
  a8c.enum = t, a8c.enumDescriptions = e, Ui.as(_p.Configuration).notifyConfigurationSchemaUpdated(t_b);
}
E(), Ve(), er(), l9e(), id();
var Ezi = class extends at {
  constructor(t, e) {
    super(), this._extensionService = e, this._openers = new Map(), this._memento = new lme(Ezi.STORAGE_ID, t), this._mementoObject = this._memento.getMemento(0, 1);
    for (const [n, i] of Object.entries(this._mementoObject || {})) this.add(n, i.extensionId, {
      isCurrentlyRegistered: !1
    });
    this.invalidateOpenersOnExtensionsChanged(), this._register(this._extensionService.onDidChangeExtensions(() => this.invalidateOpenersOnExtensionsChanged())), this._register(this._extensionService.onDidChangeExtensionsStatus(() => this.invalidateOpenersOnExtensionsChanged()));
  }
  didRegisterOpener(t, e) {
    this.add(t, e, {
      isCurrentlyRegistered: !0
    });
  }
  add(t, e, n) {
    const i = this._openers.get(t);
    if (i) {
      i.isCurrentlyRegistered = i.isCurrentlyRegistered || n.isCurrentlyRegistered;
      return;
    }
    const r = {
      extensionId: e,
      isCurrentlyRegistered: n.isCurrentlyRegistered
    };
    this._openers.set(t, r), this._mementoObject[t] = r, this._memento.saveMemento(), this.updateSchema();
  }
  delete(t) {
    this._openers.delete(t), delete this._mementoObject[t], this._memento.saveMemento(), this.updateSchema();
  }
  async invalidateOpenersOnExtensionsChanged() {
    await this._extensionService.whenInstalledExtensionsRegistered();
    const t = this._extensionService.extensions;
    for (const [e, n] of this._openers) {
      const i = t.find(r => r.identifier.value === n.extensionId);
      i ? this._extensionService.canRemoveExtension(i) || n.isCurrentlyRegistered || this.delete(e) : this.delete(e);
    }
  }
  updateSchema() {
    const t = [],
      e = [];
    for (const [n, i] of this._openers) t.push(n), e.push(i.extensionId);
    jwE(t, e);
  }
};
Ezi.STORAGE_ID = "externalUriOpeners", Ezi = Ae([F(0, yi), F(1, nd)], Ezi), E(), PT(), Ve(), v8(), Ri(), Sn(), Ey(), Lt(), ur(), kt(), Xi(), kc(), Gu(), jM();
var BVs = Qn("externalUriOpenerService"),
  l8c = class extends at {
    constructor(t, e, n, i, r) {
      super(), this.configurationService = e, this.logService = n, this.preferencesService = i, this.quickInputService = r, this._providers = new WN(), this._register(t.registerExternalOpener(this));
    }
    registerExternalOpenerProvider(t) {
      return {
        dispose: this._providers.push(t)
      };
    }
    async getOpeners(t, e, n, i) {
      const r = await this.getAllOpenersForUri(t);
      if (r.size === 0) return [];
      if (n.preferredOpenerId) {
        if (n.preferredOpenerId === Tzi) return [];
        const l = r.get(n.preferredOpenerId);
        if (l) return [l];
      }
      const s = this.getConfiguredOpenerForUri(r, t);
      if (s) return s === Tzi ? [] : [s];
      const o = [];
      if (await Promise.all(Array.from(r.values()).map(async l => {
        let c;
        try {
          c = await l.canOpen(n.sourceUri, i);
        } catch (u) {
          this.logService.error(u);
          return;
        }
        switch (c) {
          case X7t.Option:
          case X7t.Default:
          case X7t.Preferred:
            o.push({
              opener: l,
              priority: c
            });
            break;
        }
      })), o.length === 0) return [];
      const a = o.filter(l => l.priority === X7t.Preferred).at(0);
      return a ? [a.opener] : !e && o.every(l => l.priority === X7t.Option) ? [] : o.map(l => l.opener);
    }
    async openExternal(t, e, n) {
      const i = typeof t == "string" ? st.parse(t) : t,
        r = await this.getOpeners(i, !1, e, n);
      return r.length === 0 ? !1 : r.length === 1 ? r[0].openExternalUri(i, e, n) : this.showOpenerPrompt(r, i, e, n);
    }
    async getOpener(t, e, n) {
      const i = await this.getOpeners(t, !0, e, n);
      if (i.length >= 1) return i[0];
    }
    async getAllOpenersForUri(t) {
      const e = new Map();
      return await Promise.all(ip.map(this._providers, async n => {
        for await (const i of n.getOpeners(t)) e.set(i.id, i);
      })), e;
    }
    getConfiguredOpenerForUri(t, e) {
      const n = this.configurationService.getValue(o8c) || {};
      for (const [i, r] of Object.entries(n)) if (Xvb(e, i)) {
        if (r === Tzi) return "default";
        const s = t.get(r);
        if (s) return s;
      }
    }
    async showOpenerPrompt(t, e, n, i) {
      const r = t.map(o => ({
        label: o.label,
        opener: o
      }));
      r.push({
        label: D(ih ? 6937 : 6938, null),
        opener: void 0
      }, {
        type: "separator"
      }, {
        label: D(6939, null),
        opener: "configureDefault"
      });
      const s = await this.quickInputService.pick(r, {
        placeHolder: D(6940, null, e.toString())
      });
      return s ? typeof s.opener > "u" ? !1 : s.opener === "configureDefault" ? (await this.preferencesService.openUserSettings({
        jsonEditor: !0,
        revealSetting: {
          key: o8c,
          edit: !0
        }
      }), !0) : s.opener.openExternalUri(e, n, i) : !0;
    }
  };
l8c = Ae([F(0, oc), F(1, fi), F(2, Ni), F(3, xy), F(4, Pl)], l8c), id();
var n_b = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this.extensionService = i, this.openerService = r, this.notificationService = s, this._registeredOpeners = new Map(), this.proxy = t.getProxy(kb.ExtHostUriOpeners), this._register(n.registerExternalOpenerProvider(this)), this._contributedExternalUriOpenersStore = this._register(new Ezi(e, i));
  }
  async *getOpeners(t) {
    if (!(t.scheme !== Mt.http && t.scheme !== Mt.https)) {
      await this.extensionService.activateByEvent(`onOpenExternalUri:${t.scheme}`);
      for (const [e, n] of this._registeredOpeners) n.schemes.has(t.scheme) && (yield this.createOpener(e, n));
    }
  }
  createOpener(t, e) {
    return {
      id: t,
      label: e.label,
      canOpen: (n, i) => this.proxy.$canOpenUri(t, n, i),
      openExternalUri: async (n, i, r) => {
        try {
          await this.proxy.$openUri(t, {
            resolvedUri: n,
            sourceUri: i.sourceUri
          }, r);
        } catch (s) {
          if (!Ra(s)) {
            const o = new rl("default", D(2788, null), void 0, void 0, async () => {
              await this.openerService.open(n, {
                allowTunneling: !1,
                allowContributedOpeners: Tzi
              });
            });
            o.tooltip = n.toString(), this.notificationService.notify({
              severity: ii.Error,
              message: D(2789, null, t, s.toString()),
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
  async $registerUriOpener(t, e, n, i) {
    if (this._registeredOpeners.has(t)) throw new Error(`Opener with id '${t}' already registered`);
    this._registeredOpeners.set(t, {
      schemes: new Set(e),
      label: i,
      extensionId: n
    }), this._contributedExternalUriOpenersStore.didRegisterOpener(t, n.value);
  }
  async $unregisterUriOpener(t) {
    this._registeredOpeners.delete(t), this._contributedExternalUriOpenersStore.delete(t);
  }
  dispose() {
    super.dispose(), this._registeredOpeners.clear();
  }
};
n_b = Ae([Uv(hg.MainThreadUriOpeners), F(1, yi), F(2, BVs), F(3, nd), F(4, oc), F(5, $r)], n_b), E(), qt(), Ve(), Sn(), kc(), bd(), E(), Xn(), qt(), Ve(), Un(), kt(), E();
var $wE = class {
    constructor() {
      this.todo = [], this.add = t => {
        this.todo.push(t);
      };
    }
    take(t, e) {
      this.add = n => e.createInstance(n, t), this.todo.forEach(this.add), this.todo = [];
    }
  },
  i_b = new $wE(),
  HwE = 1e4,
  gUn = gl("IUserActivityService"),
  c8c = class extends at {
    constructor(t) {
      super(), this.markInactive = this._register(new Wu(() => {
        this.isActive = !1, this.changeEmitter.fire(!1);
      }, HwE)), this.changeEmitter = this._register(new Ze()), this.active = 0, this.isActive = !0, this.onDidChangeIsActive = this.changeEmitter.event, this._register(mAe(() => i_b.take(this, t)));
    }
    markActive(t) {
      if (t?.whenHeldFor) {
        const e = new Pt();
        return e.add($l(() => e.add(this.markActive()), t.whenHeldFor)), e;
      }
      return ++this.active === 1 && (this.isActive = !0, this.changeEmitter.fire(!0), this.markInactive.cancel()), On(() => {
        --this.active === 0 && this.markInactive.schedule();
      });
    }
  };
c8c = Ae([F(0, _n)], c8c), Cn(gUn, c8c, 1, 1), za();
var r_b = class {
  constructor(t, e, n, i) {
    this.hostService = e, this.openerService = n, this.userActivityService = i, this.disposables = new Pt(), this.proxy = t.getProxy(kb.ExtHostWindow), sn.latch(e.onDidChangeFocus)(this.proxy.$onDidChangeWindowFocus, this.proxy, this.disposables), i.onDidChangeIsActive(this.proxy.$onDidChangeWindowActive, this.proxy, this.disposables), this.registerNativeHandle();
  }
  dispose() {
    this.disposables.dispose();
  }
  registerNativeHandle() {
    sn.latch(this.hostService.onDidChangeActiveWindow)(async t => {
      const e = await this.hostService.getNativeWindowHandle(t);
      this.proxy.$onDidChangeActiveNativeWindowHandle(e ? e2(e) : void 0);
    }, this, this.disposables);
  }
  $getInitialState() {
    return Promise.resolve({
      isFocused: this.hostService.hasFocus,
      isActive: this.userActivityService.isActive
    });
  }
  async $openUri(t, e, n) {
    const i = st.from(t);
    let r;
    return e && st.parse(e).toString() === i.toString() ? r = e : r = i, this.openerService.open(r, {
      openExternal: !0,
      allowTunneling: n.allowTunneling,
      allowContributedOpeners: n.allowContributedOpeners,
      githubLinkTelemetrySource: "extension_api"
    });
  }
  async $asExternalUri(t, e) {
    return (await this.openerService.resolveExternalUri(st.revive(t), e)).resolved;
  }
};
r_b = Ae([Uv(hg.MainThreadWindow), F(1, Ec), F(2, oc), F(3, gUn)], r_b), E(), Ve(), kt(), E(), qn(), Xn(), fo(), bi(), qt(), Ve(), Yi(), Gl(), Rr(), Sn(), ta(), Lt(), _d(), fs(), kt(), Xf(), er(), rB(), E(), qt(), Ve(), Gl(), Rr(), Pm(), Lt(), Xf(), id(), y_();
var UVs = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this.viewType = t, this._resource = e, this._model = n, this.textFileService = i, this._labelService = r, this._onDidChangeOrphaned = this._register(new Ze()), this.onDidChangeOrphaned = this._onDidChangeOrphaned.event, this._onDidChangeReadonly = this._register(new Ze()), this.onDidChangeReadonly = this._onDidChangeReadonly.event, this._onDidChangeDirty = this._register(new Ze()), this.onDidChangeDirty = this._onDidChangeDirty.event, this._onDidChangeContent = this._register(new Ze()), this.onDidChangeContent = this._onDidChangeContent.event, this._register(n), this._textFileModel = this.textFileService.files.get(e), this._textFileModel && (this._register(this._textFileModel.onDidChangeOrphaned(() => this._onDidChangeOrphaned.fire())), this._register(this._textFileModel.onDidChangeReadonly(() => this._onDidChangeReadonly.fire()))), this._register(this.textFileService.files.onDidChangeDirty(o => {
      Xc(this.resource, o.resource) && (this._onDidChangeDirty.fire(), this._onDidChangeContent.fire());
    })), this._register(s.onWillStop(o => {
      o.veto(!0, D(5377, null, this.name));
    }));
  }
  static async create(t, e, n) {
    return t.invokeFunction(async i => {
      const s = await i.get(zh).createModelReference(n);
      return t.createInstance(UVs, e, n, s);
    });
  }
  get resource() {
    return this._resource;
  }
  get name() {
    return Yu(this._labelService.getUriLabel(this._resource));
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
  async revert(t) {
    return this.textFileService.revert(this.resource, t);
  }
  saveCustomEditor(t) {
    return this.textFileService.save(this.resource, t);
  }
  async saveCustomEditorAs(t, e, n) {
    return !!(await this.textFileService.saveAs(t, e, n));
  }
};
UVs = Ae([F(3, lv), F(4, Kp), F(5, nd)], UVs), fye(), oxt(), Nd(), $o(), ao(), id(), sh(), E(), Xn(), fo(), qt(), Ve(), fs();
var jVs = class extends at {
  constructor(t, e) {
    super(), this.resource = t, this.fileService = e, this._onDidChangeOrphaned = this._register(new Ze()), this.onDidChangeOrphaned = this._onDidChangeOrphaned.event, this.orphaned = !1, this._onWillDispose = this._register(new Ze()), this.onWillDispose = this._onWillDispose.event, this._register(this.fileService.onDidFilesChange(n => this.onDidFilesChange(n)));
  }
  isOrphaned() {
    return this.orphaned;
  }
  async onDidFilesChange(t) {
    let e = !1,
      n;
    if (this.orphaned ? t.contains(this.resource, 1) && (n = !1, e = !0) : t.contains(this.resource, 2) && (n = !0, e = !0), e && this.orphaned !== n) {
      let i = !1;
      n && (await pd(100, Qs.None), this.isDisposed() ? i = !0 : i = !(await this.fileService.exists(this.resource))), this.orphaned !== i && !this.isDisposed() && this.setOrphaned(i);
    }
  }
  setOrphaned(t) {
    this.orphaned !== t && (this.orphaned = t, this._onDidChangeOrphaned.fire());
  }
  isDisposed() {
    return this._store.isDisposed;
  }
  dispose() {
    this.orphaned = !1, this._onWillDispose.fire(), super.dispose();
  }
  isModified() {
    return this.isDirty();
  }
};
jVs = Ae([F(1, Vr)], jVs), nDn(), Hle(), G4(), zp();
var u8c = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
    super(), this.mainThreadWebview = e, this.mainThreadWebviewPanels = n, this._customEditorService = a, this._editorGroupService = l, this._editorService = c, this._instantiationService = u, this._webviewWorkbenchService = d, this._uriIdentityService = h, this._editorProviders = this._register(new ua()), this._editorRenameBackups = new Map(), this._webviewOriginStore = new LDn("mainThreadCustomEditors.origins", r), this._proxyCustomEditors = t.getProxy(kb.ExtHostCustomEditors), this._register(o.registerWorkingCopyProvider(p => {
      const f = [];
      for (const g of s.workingCopies) g instanceof p3t && t2(p, g.editorResource) && f.push(g);
      return f;
    })), this._register(d.registerResolver({
      canResolve: p => (p instanceof p9 && i.activateByEvent(`onCustomEditor:${p.viewType}`), !1),
      resolveWebview: () => {
        throw new Error("not implemented");
      }
    })), this._register(o.onWillRunWorkingCopyFileOperation(async p => this.onWillRunWorkingCopyFileOperation(p)));
  }
  $registerTextEditorProvider(t, e, n, i, r) {
    this.registerEditorProvider(1, Vzs(t), e, n, i, !0, r);
  }
  $registerCustomEditorProvider(t, e, n, i, r) {
    this.registerEditorProvider(0, Vzs(t), e, n, {}, i, r);
  }
  registerEditorProvider(t, e, n, i, r, s, o) {
    if (this._editorProviders.has(n)) throw new Error(`Provider for ${n} already registered`);
    const a = new Pt();
    a.add(this._customEditorService.registerCustomEditorCapabilities(n, {
      supportsMultipleEditorsPerDocument: s
    })), a.add(this._webviewWorkbenchService.registerResolver({
      canResolve: l => l instanceof p9 && l.viewType === n,
      resolveWebview: async (l, c) => {
        const u = xi(),
          d = l.resource;
        l.webview.origin = this._webviewOriginStore.getOrigin(n, e.id), this.mainThreadWebviewPanels.addWebviewInput(u, l, {
          serializeBuffersForPostMessage: o
        }), l.webview.options = i, l.webview.extension = e;
        let h = l.backupId;
        l.oldResource && !l.backupId && (h = this._editorRenameBackups.get(l.oldResource.toString())?.backupId, this._editorRenameBackups.delete(l.oldResource.toString()));
        let p;
        try {
          p = await this.getOrCreateCustomEditorModel(t, d, n, {
            backupId: h
          }, c);
        } catch (g) {
          Sr(g), l.webview.setHtml(this.mainThreadWebview.getWebviewResolvedFailedContent(n));
          return;
        }
        if (c.isCancellationRequested) {
          p.dispose();
          return;
        }
        const f = l.webview.onDidDispose(() => {
          if (f.dispose(), p.object.isDirty()) {
            const g = p.object.onDidChangeDirty(() => {
              p.object.isDirty() || (g.dispose(), p.dispose());
            });
            return;
          }
          p.dispose();
        });
        r.supportsMove && l.onMove(async g => {
          const _ = p;
          p = await this.getOrCreateCustomEditorModel(t, g, n, {}, Qs.None), this._proxyCustomEditors.$onMoveCustomEditor(u, g, n), _.dispose();
        });
        try {
          await this._proxyCustomEditors.$resolveCustomEditor(this._uriIdentityService.asCanonicalUri(d), u, n, {
            title: l.getTitle(),
            contentOptions: l.webview.contentOptions,
            options: l.webview.options,
            active: l === this._editorService.activeEditor
          }, EXt(this._editorGroupService, l.group || 0), c);
        } catch (g) {
          Sr(g), l.webview.setHtml(this.mainThreadWebview.getWebviewResolvedFailedContent(n)), p.dispose();
          return;
        }
      }
    })), this._editorProviders.set(n, a);
  }
  $unregisterEditorProvider(t) {
    if (!this._editorProviders.has(t)) throw new Error(`No provider for ${t} registered`);
    this._editorProviders.deleteAndDispose(t), this._customEditorService.models.disposeAllModelsForView(t);
  }
  async getOrCreateCustomEditorModel(t, e, n, i, r) {
    const s = this._customEditorService.models.tryRetain(e, n);
    if (s) return s;
    switch (t) {
      case 1:
        {
          const o = UVs.create(this._instantiationService, n, e);
          return this._customEditorService.models.add(e, n, o);
        }
      case 0:
        {
          const o = p3t.create(this._instantiationService, this._proxyCustomEditors, n, e, i, () => Array.from(this.mainThreadWebviewPanels.webviewInputs).filter(a => a instanceof p9 && Xc(a.resource, e)), r);
          return this._customEditorService.models.add(e, n, o);
        }
    }
  }
  async $onDidEdit(t, e, n, i) {
    (await this.getCustomEditorModel(t, e)).pushEdit(n, i);
  }
  async $onContentChange(t, e) {
    (await this.getCustomEditorModel(t, e)).changeContent();
  }
  async getCustomEditorModel(t, e) {
    const n = st.revive(t),
      i = await this._customEditorService.models.get(n, e);
    if (!i || !(i instanceof p3t)) throw new Error("Could not find model for webview editor");
    return i;
  }
  async onWillRunWorkingCopyFileOperation(t) {
    t.operation === 2 && t.waitUntil((async () => {
      const e = [];
      for (const n of t.files) n.source && e.push(...(await this._customEditorService.models.getAllModels(n.source)));
      for (const n of e) if (n instanceof p3t && n.isDirty()) {
        const i = await n.backup(Qs.None);
        i.meta && this._editorRenameBackups.set(n.editorResource.toString(), i.meta);
      }
    })());
  }
};
u8c = Ae([F(3, nd), F(4, yi), F(5, i5), F(6, NX), F(7, Zzs), F(8, wa), F(9, mr), F(10, _n), F(11, qrn), F(12, rh)], u8c);
var Yrn;
(t => {
  let e;
  (i => {
    i[i.Allowed = 0] = "Allowed", i[i.NotAllowed = 1] = "NotAllowed", i[i.Pending = 2] = "Pending";
  })(e = t.Type || (t.Type = {})), t.Allowed = Object.freeze({
    type: 0
  }), t.NotAllowed = Object.freeze({
    type: 1
  });
  class n {
    constructor(r) {
      this.operation = r, this.type = 2;
    }
  }
  t.Pending = n;
})(Yrn || (Yrn = {}));