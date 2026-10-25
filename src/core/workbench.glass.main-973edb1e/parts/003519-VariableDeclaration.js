var AXs = Jzc,
  MPb = class x_u extends Zzc {
    constructor(e, n, i) {
      super(e, null), this._configurationService = n, this._values = dz.forConfigKeys(), this._listener = this._configurationService.onDidChangeConfiguration(r => {
        if (r.source === 7) {
          const s = Array.from(this._values, ([o]) => o);
          this._values.clear(), i.fire(new eVc(s));
        } else {
          const s = [];
          for (const o of r.affectedKeys) {
            const a = `config.${o}`,
              l = this._values.findSuperstr(a);
            l !== void 0 && (s.push(...ip.map(l, ([c]) => c)), this._values.deleteSuperstr(a)), this._values.has(a) && (s.push(a), this._values.delete(a));
          }
          i.fire(new eVc(s));
        }
      });
    }
    dispose() {
      this._listener.dispose();
    }
    getValue(e) {
      if (e.indexOf(x_u._keyPrefix) !== 0) return super.getValue(e);
      if (this._values.has(e)) return this._values.get(e);
      const n = e.substr(x_u._keyPrefix.length),
        i = this._configurationService.getValue(n);
      let r;
      switch (typeof i) {
        case "number":
        case "boolean":
        case "string":
          r = i;
          break;
        default:
          Array.isArray(i) ? r = JSON.stringify(i) : r = i;
      }
      return this._values.set(e, r), r;
    }
    setValue(e, n) {
      return super.setValue(e, n);
    }
    removeValue(e) {
      return super.removeValue(e);
    }
    collectAllValues() {
      const e = Object.create(null);
      return this._values.forEach((n, i) => e[i] = n), {
        ...e,
        ...super.collectAllValues()
      };
    }
  };
MPb._keyPrefix = "config.";
var TdI = MPb,
  EdI = class {
    constructor(t, e, n) {
      this._service = t, this._key = e, this._defaultValue = n, this.reset();
    }
    set(t) {
      this._service.setContext(this._key, t);
    }
    reset() {
      typeof this._defaultValue > "u" ? this._service.removeContext(this._key) : this._service.setContext(this._key, this._defaultValue);
    }
    get() {
      return this._service.getContextKeyValue(this._key);
    }
  },
  DPb = class {
    constructor(t) {
      this.key = t;
    }
    affectsSome(t) {
      return t.has(this.key);
    }
    allKeysContainedIn(t) {
      return this.affectsSome(t);
    }
  },
  eVc = class {
    constructor(t) {
      this.keys = t;
    }
    affectsSome(t) {
      for (const e of this.keys) if (t.has(e)) return !0;
      return !1;
    }
    allKeysContainedIn(t) {
      return this.keys.every(e => t.has(e));
    }
  },
  IdI = class {
    constructor(t) {
      this.events = t;
    }
    affectsSome(t) {
      for (const e of this.events) if (e.affectsSome(t)) return !0;
      return !1;
    }
    allKeysContainedIn(t) {
      return this.events.every(e => e.allKeysContainedIn(t));
    }
  };
function xdI(t, e) {
  return t.allKeysContainedIn(new Set(Object.keys(e)));
}
var NPb = class extends at {
    constructor(t) {
      super(), this._onDidChangeContext = this._register(new Lse({
        merge: e => new IdI(e)
      })), this.onDidChangeContext = this._onDidChangeContext.event, this._isDisposed = !1, this._myContextId = t;
    }
    get contextId() {
      return this._myContextId;
    }
    createKey(t, e) {
      if (this._isDisposed) throw new Error("AbstractContextKeyService has been disposed");
      return new EdI(this, t, e);
    }
    bufferChangeEvents(t) {
      this._onDidChangeContext.pause();
      try {
        t();
      } finally {
        this._onDidChangeContext.resume();
      }
    }
    createScoped(t) {
      if (this._isDisposed) throw new Error("AbstractContextKeyService has been disposed");
      return new AdI(this, t);
    }
    createOverlay(t = ip.empty()) {
      if (this._isDisposed) throw new Error("AbstractContextKeyService has been disposed");
      return new RdI(this, t);
    }
    contextMatchesRules(t) {
      if (this._isDisposed) throw new Error("AbstractContextKeyService has been disposed");
      const e = this.getContextValuesContainer(this._myContextId);
      return t ? t.evaluate(e) : !0;
    }
    getContextKeyValue(t) {
      if (!this._isDisposed) return this.getContextValuesContainer(this._myContextId).getValue(t);
    }
    setContext(t, e) {
      if (this._isDisposed) return;
      const n = this.getContextValuesContainer(this._myContextId);
      n && n.setValue(t, e) && this._onDidChangeContext.fire(new DPb(t));
    }
    removeContext(t) {
      this._isDisposed || this.getContextValuesContainer(this._myContextId).removeValue(t) && this._onDidChangeContext.fire(new DPb(t));
    }
    getContext(t) {
      return this._isDisposed ? AXs.INSTANCE : this.getContextValuesContainer(PdI(t));
    }
    dispose() {
      super.dispose(), this._isDisposed = !0;
    }
  },
  tVc = class extends NPb {
    constructor(t) {
      super(0), this._contexts = new Map(), this._lastContextId = 0;
      const e = this._register(new TdI(this._myContextId, t, this._onDidChangeContext));
      this._contexts.set(this._myContextId, e);
    }
    getContextValuesContainer(t) {
      return this._isDisposed ? AXs.INSTANCE : this._contexts.get(t) || AXs.INSTANCE;
    }
    createChildContext(t = this._myContextId) {
      if (this._isDisposed) throw new Error("ContextKeyService has been disposed");
      const e = ++this._lastContextId;
      return this._contexts.set(e, new Zzc(e, this.getContextValuesContainer(t))), e;
    }
    disposeContext(t) {
      this._isDisposed || this._contexts.delete(t);
    }
    updateParent(t) {
      throw new Error("Cannot update parent of root ContextKeyService");
    }
  };
tVc = Ae([F(0, fi)], tVc);
var AdI = class extends NPb {
    constructor(t, e) {
      if (super(t.createChildContext()), this._parentChangeListener = this._register(new ei()), this._parent = t, this._updateParentChangeListener(), this._domNode = e, this._domNode.hasAttribute(ZKi)) {
        let n = "";
        this._domNode.classList && (n = Array.from(this._domNode.classList.values()).join(", ")), console.error(`Element already has context attribute${n ? ": " + n : ""}`);
      }
      this._domNode.setAttribute(ZKi, String(this._myContextId));
    }
    _updateParentChangeListener() {
      this._parentChangeListener.value = this._parent.onDidChangeContext(t => {
        const n = this._parent.getContextValuesContainer(this._myContextId).value;
        xdI(t, n) || this._onDidChangeContext.fire(t);
      });
    }
    dispose() {
      this._isDisposed || (this._parent.disposeContext(this._myContextId), this._domNode.removeAttribute(ZKi), super.dispose());
    }
    getContextValuesContainer(t) {
      return this._isDisposed ? AXs.INSTANCE : this._parent.getContextValuesContainer(t);
    }
    createChildContext(t = this._myContextId) {
      if (this._isDisposed) throw new Error("ScopedContextKeyService has been disposed");
      return this._parent.createChildContext(t);
    }
    disposeContext(t) {
      this._isDisposed || this._parent.disposeContext(t);
    }
    updateParent(t) {
      if (this._parent === t) return;
      const e = this._parent.getContextValuesContainer(this._myContextId),
        n = e.collectAllValues();
      this._parent = t, this._updateParentChangeListener();
      const i = this._parent.getContextValuesContainer(this._parent.contextId);
      e.updateParent(i);
      const r = e.collectAllValues(),
        s = {
          ...gYo(n, r),
          ...gYo(r, n)
        },
        o = Object.keys(s);
      this._onDidChangeContext.fire(new eVc(o));
    }
  },
  LPb = class {
    constructor(t, e) {
      this.parent = t, this.overlay = e;
    }
    getValue(t) {
      return this.overlay.has(t) ? this.overlay.get(t) : this.parent.getValue(t);
    }
  },
  RdI = class xfy {
    constructor(e, n) {
      this.parent = e, this.overlay = new Map(n);
    }
    get contextId() {
      return this.parent.contextId;
    }
    get onDidChangeContext() {
      return this.parent.onDidChangeContext;
    }
    bufferChangeEvents(e) {
      this.parent.bufferChangeEvents(e);
    }
    createKey() {
      throw new Error("Not supported.");
    }
    getContext(e) {
      return new LPb(this.parent.getContext(e), this.overlay);
    }
    getContextValuesContainer(e) {
      const n = this.parent.getContextValuesContainer(e);
      return new LPb(n, this.overlay);
    }
    contextMatchesRules(e) {
      const n = this.getContextValuesContainer(this.contextId);
      return e ? e.evaluate(n) : !0;
    }
    getContextKeyValue(e) {
      return this.overlay.has(e) ? this.overlay.get(e) : this.parent.getContextKeyValue(e);
    }
    createScoped() {
      throw new Error("Not supported.");
    }
    createOverlay(e = ip.empty()) {
      return new xfy(this, e);
    }
    updateParent() {
      throw new Error("Not supported.");
    }
  };
function PdI(t) {
  for (; t;) {
    if (t.hasAttribute(ZKi)) {
      const e = t.getAttribute(ZKi);
      return e ? parseInt(e, 10) : NaN;
    }
    t = t.parentElement;
  }
  return 0;
}
function MdI(t, e, n) {
  t.get(Dr).createKey(String(e), DdI(n));
}
function DdI(t) {
  return Wxr(t, e => {
    if (typeof e == "object" && e.$mid === $Me.Uri) return st.revive(e).toString();
    if (e instanceof st) return e.toString();
  });
}
us.registerCommand("_setContext", MdI), us.registerCommand({
  id: "getContextKeyInfo",
  handler() {
    return [...pn.all()].sort((t, e) => t.key.localeCompare(e.key));
  },
  metadata: {
    description: D(1817, null),
    args: []
  }
}), us.registerCommand("_generateContextKeyInfo", function () {
  const t = [],
    e = new Set();
  for (const n of pn.all()) e.has(n.key) || (e.add(n.key), t.push(n));
  t.sort((n, i) => n.key.localeCompare(i.key)), console.log(JSON.stringify(t, void 0, 2));
}), Vi(), mT(), E(), qt(), Ve(), qc(), Vp(), Ep(), ur();
var nVc = class extends at {
  constructor(t, e, n) {
    super(), this.configurationService = t, this.modelService = e, this.languageService = n, this._onDidChangeConfiguration = this._register(new Ze()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this._register(this.configurationService.onDidChangeConfiguration(i => this._onDidChangeConfiguration.fire(this.toResourceConfigurationChangeEvent(i))));
  }
  getValue(t, e, n) {
    return typeof n == "string" ? this._getValue(t, rr.isIPosition(e) ? e : null, n) : this._getValue(t, null, typeof e == "string" ? e : void 0);
  }
  updateValue(t, e, n, i) {
    const r = t ? this.getLanguage(t, null) : null,
      s = this.configurationService.inspect(e, {
        resource: t,
        overrideIdentifier: r
      });
    i === void 0 && (i = this.deriveConfigurationTarget(s, r));
    const o = r && s.overrideIdentifiers?.includes(r) ? r : void 0;
    return this.configurationService.updateValue(e, n, {
      resource: t,
      overrideIdentifier: o
    }, i);
  }
  deriveConfigurationTarget(t, e) {
    if (e) {
      if (t.memory?.override !== void 0) return 8;
      if (t.workspaceFolder?.override !== void 0) return 6;
      if (t.workspace?.override !== void 0) return 5;
      if (t.userRemote?.override !== void 0) return 4;
      if (t.userLocal?.override !== void 0) return 3;
    }
    return t.memory?.value !== void 0 ? 8 : t.workspaceFolder?.value !== void 0 ? 6 : t.workspace?.value !== void 0 ? 5 : t.userRemote?.value !== void 0 ? 4 : 3;
  }
  _getValue(t, e, n) {
    const i = t ? this.getLanguage(t, e) : void 0;
    return typeof n > "u" ? this.configurationService.getValue({
      resource: t,
      overrideIdentifier: i
    }) : this.configurationService.getValue(n, {
      resource: t,
      overrideIdentifier: i
    });
  }
  inspect(t, e, n) {
    const i = t ? this.getLanguage(t, e) : void 0;
    return this.configurationService.inspect(n, {
      resource: t,
      overrideIdentifier: i
    });
  }
  getLanguage(t, e) {
    const n = this.modelService.getModel(t);
    return n ? e ? n.getLanguageIdAtPosition(e.lineNumber, e.column) : n.getLanguageId() : this.languageService.guessLanguageIdByFilepathOrFirstLine(t);
  }
  toResourceConfigurationChangeEvent(t) {
    return {
      affectedKeys: t.affectedKeys,
      affectsConfiguration: (e, n) => {
        const i = e ? this.getLanguage(e, null) : void 0;
        return t.affectsConfiguration(n, {
          resource: e,
          overrideIdentifier: i
        }) ? !0 : i ? t.affectedKeys.has(`[${i}]`) : !1;
      }
    };
  }
};
nVc = Ae([F(0, fi), F(1, ld), F(2, Dh)], nVc), E(), fo(), Yi(), fs();
var iVc = class {
  constructor(t, e) {
    this.requestService = t, this.fileService = e;
  }
  async download(t, e, n = Qs.None) {
    if (t.scheme === Mt.file || t.scheme === Mt.vscodeRemote) {
      await this.fileService.copy(t, e);
      return;
    }
    const i = {
        type: "GET",
        url: t.toString(!0)
      },
      r = await this.requestService.request(i, n);
    if (r.res.statusCode === 200) await this.fileService.writeFile(e, r.stream);else {
      const s = await Xrn(r);
      throw new Error(`Expected 200, got back ${r.res.statusCode} instead.

${s}`);
    }
  }
};
iVc = Ae([F(0, D1e), F(1, Vr)], iVc), E(), qn(), Ns(), fo(), v8(), hu(), uz(), Yi(), Rr(), Sn(), lf(), ds(), dB(), kc(), PO(), s_(), wu(), er(), If(), uMi(), kt(), Ss(), E();
var NdI = new Set(["settings", "orgs", "marketplace", "features", "topics", "sponsors", "explore", "trending", "notifications", "new", "codespaces", "about", "pricing", "security", "enterprise", "readme", "login", "signup", "organizations", "apps", "collections"]);
function LdI(t) {
  return t.split("/").filter(Boolean);
}
function rVc(t, e) {
  return t.startsWith(e) && (t.length === e.length || t[e.length] === "/");
}
var OdI = /^[a-z][a-z0-9+.-]*:\/\/(?:[^/?#@]*@)?(?:[^./?#:@]+\.)*github\.com(?::\d+)?(?:[/?#]|$)/i,
  FdI = /^[a-z][a-z0-9+.-]*:\/\/(?:[^/?#@]*@)?(?:[^./?#:@]+\.)+ghe\.com(?::\d+)?(?:[/?#]|$)/i;
function OPb(t, e) {
  if (OdI.test(t) || FdI.test(t)) return !0;
  if (!e || e.size === 0) return !1;
  let n;
  try {
    n = new URL(t);
  } catch {
    return !1;
  }
  const i = n.hostname.toLowerCase();
  for (const r of e) if (r.toLowerCase() === i) return !0;
  return !1;
}
function BdI(t, e) {
  if (t === "github.com" || t.endsWith(".github.com") || t === "gist.github.com") return "dotcom";
  if (t.endsWith(".ghe.com")) return "ghe_cloud";
  if (e !== void 0) {
    for (const n of e) if (n.toLowerCase() === t) return "ghe_server";
  }
  return null;
}
function UdI(t, e) {
  let n;
  try {
    n = new URL(t);
  } catch {
    return null;
  }
  const i = n.hostname.toLowerCase(),
    r = n.pathname,
    s = BdI(i, e);
  if (s === null) return null;
  if (i === "gist.github.com") return {
    hostname: i,
    linkKind: "gist",
    hostType: s
  };
  const o = LdI(r);
  if (i === "github.com") {
    const l = r.toLowerCase();
    if (rVc(l, "/login/oauth")) return {
      hostname: i,
      linkKind: "oauth_authorize",
      hostType: s
    };
    if (rVc(l, "/login/device")) return {
      hostname: i,
      linkKind: "login_device",
      hostType: s
    };
    if (rVc(l, "/settings/tokens")) return {
      hostname: i,
      linkKind: "settings_token",
      hostType: s
    };
  }
  const a = s === "dotcom" && i !== "github.com";
  if (!a && o.length >= 3) switch (o[2].toLowerCase()) {
    case "pull":
    case "pulls":
      return {
        hostname: i,
        linkKind: "pull_request",
        hostType: s
      };
    case "issues":
      return {
        hostname: i,
        linkKind: "issues",
        hostType: s
      };
    case "commit":
    case "commits":
      return {
        hostname: i,
        linkKind: "commit",
        hostType: s
      };
    case "compare":
      return {
        hostname: i,
        linkKind: "compare",
        hostType: s
      };
    case "releases":
      return {
        hostname: i,
        linkKind: "releases",
        hostType: s
      };
    case "wiki":
      return {
        hostname: i,
        linkKind: "wiki",
        hostType: s
      };
    case "tree":
    case "blob":
      return {
        hostname: i,
        linkKind: "tree_blob",
        hostType: s
      };
  }
  return !a && o.length === 2 && !NdI.has(o[0].toLowerCase()) ? {
    hostname: i,
    linkKind: "repository_root",
    hostType: s
  } : {
    hostname: i,
    linkKind: "other",
    hostType: s
  };
}
function jdI(t, e, n) {
  if (!t) return;
  const i = UdI(e, n.gheHostnames);
  if (i) try {
    const r = n.isPrivacyMode || i.hostType === "ghe_server";
    t.trackEvent("github.external_link_opened", {
      linkKind: i.linkKind,
      hostname: r ? void 0 : i.hostname,
      hostType: i.hostType,
      source: n.source,
      fromUserGesture: n.fromUserGesture
    });
  } catch {}
}
Rs(), aI();
var sVc = class {
  constructor(t) {
    this._commandService = t;
  }
  async open(t, e) {
    if (!Ake(t, Mt.command)) return !1;
    if (!e?.allowCommands || (typeof t == "string" && (t = st.parse(t)), Array.isArray(e.allowCommands) && !e.allowCommands.includes(t.path))) return !0;
    let n = [];
    try {
      n = _bt(decodeURIComponent(t.query));
    } catch {
      try {
        n = _bt(t.query);
      } catch {}
    }
    return Array.isArray(n) || (n = [n]), await this._commandService.executeCommand(t.path, ...n), !0;
  }
};
sVc = Ae([F(0, sr)], sVc);
var oVc = class {
  constructor(t) {
    this._editorService = t;
  }
  async open(t, e) {
    if (typeof t == "string" && (t = st.parse(t)), Jet(t, Mt.http, Mt.https, Mt.mailto, Mt.vsls)) return !1;
    const {
      selection: n,
      uri: i
    } = A8t(t);
    return t = i, t.scheme === Mt.file && (t = sbt(t)), await this._editorService.openCodeEditor({
      resource: t,
      options: {
        selection: n,
        source: e?.fromUserGesture ? pO.USER : pO.API,
        ...e?.editorOptions
      }
    }, this._editorService.getFocusedCodeEditor(), e?.openToSide), !0;
  }
};
oVc = Ae([F(0, Xu)], oVc);
var aVc = class {
  constructor(t, e, n, i, r, s, o) {
    this._openers = new WN(), this._validators = new WN(), this._resolvers = new WN(), this._resolvedUriTargets = new od(a => a.with({
      path: null,
      fragment: null,
      query: null
    }).toString()), this._externalOpeners = new WN(), this._gheHostnames = new Set(), this._gheHostnamesFetched = !1, this._gheGeneration = 0, this._commandService = e, this._cursorCredsService = n, this._storageService = i, this._remoteAgentService = r, this._urlOpenToastService = s, this._instantiationService = o, this._defaultExternalOpener = {
      openExternal: async a => (Jet(a, Mt.http, Mt.https) ? Yl1(a) : Ut.location.href = a, !0)
    }, this._openers.push({
      open: async (a, l) => {
        try {
          const c = typeof a == "string" ? st.parse(a) : a,
            u = Lh(this._storageService, "autoOpenLocalhostUrls");
          if (!l?.openExternal && u && Kxn(c)) {
            const d = OEi(a.toString()),
              h = eof(d, this._cursorCredsService.getBackendUrl()),
              p = this._remoteAgentService.getConnection()?.remoteAuthority,
              f = !!p && (p.startsWith("ssh-remote+") || p.includes("@ssh-remote+"));
            if (!h && !f) {
              let g = !1;
              try {
                g = this._ensureCursorAuthenticationService().granularPrivacyModeRawEnum() === uu.NO_STORAGE;
              } catch {
                g = !0;
              }
              return l?.suppressLocalhostAutoOpenToast || this._urlOpenToastService.showUrlOpenToast(d), await this._commandService.executeCommand("workbench.action.openBrowserEditor", {
                url: d,
                preserveFocus: !l?.fromUserGesture,
                trackingId: "opener_service",
                transient: g
              }), !0;
            }
          }
        } catch {}
        return l?.openExternal || Jet(a, Mt.mailto, Mt.http, Mt.https, Mt.vsls) ? (await this._doOpenExternal(a, l), !0) : !1;
      }
    }), this._openers.push(new sVc(e)), this._openers.push(new oVc(t));
  }
  registerOpener(t) {
    return {
      dispose: this._openers.unshift(t)
    };
  }
  registerValidator(t) {
    return {
      dispose: this._validators.push(t)
    };
  }
  registerExternalUriResolver(t) {
    return {
      dispose: this._resolvers.push(t)
    };
  }
  setDefaultExternalOpener(t) {
    this._defaultExternalOpener = t;
  }
  registerExternalOpener(t) {
    return {
      dispose: this._externalOpeners.push(t)
    };
  }
  async open(t, e) {
    if (!e?.skipValidation) {
      const n = typeof t == "string" ? st.parse(t) : t,
        i = this._resolvedUriTargets.get(n) ?? t;
      for (const r of this._validators) if (!(await r.shouldOpen(i, e))) return !1;
    }
    for (const n of this._openers) if (await n.open(t, e)) return !0;
    return !1;
  }
  async resolveExternalUri(t, e) {
    for (const n of this._resolvers) try {
      const i = await n.resolveExternalUri(t, e);
      if (i) return this._resolvedUriTargets.has(i.resolved) || this._resolvedUriTargets.set(i.resolved, t), i;
    } catch {}
    throw new Error("Could not resolve external URI: " + t.toString());
  }
  _ensureCursorAuthenticationService() {
    return this._cursorAuthenticationService || (this._cursorAuthenticationService = this._instantiationService.invokeFunction(t => t.get(ts)), this._authLoginChangedListener = () => {
      this._gheGeneration++, this._gheHostnames = new Set(), this._gheHostnamesFetched = !1;
    }, this._cursorAuthenticationService.addLoginChangedListener(this._authLoginChangedListener)), this._cursorAuthenticationService;
  }
  _ensureGheHostnames() {
    return this._gheHostnamesFetched || (this._gheHostnamesFetched = !0, this._fetchGheHostnames()), this._gheHostnames;
  }
  async _fetchGheHostnames() {
    const t = this._gheGeneration;
    try {
      const n = await (await this._cursorAuthenticationService.dashboardClient()).listGithubEnterpriseApps({});
      if (this._gheGeneration !== t) return;
      const i = new Set();
      for (const r of n.apps) r.hostname && i.add(r.hostname.toLowerCase());
      this._gheHostnames = i;
    } catch {
      this._gheGeneration === t && (this._gheHostnamesFetched = !1);
    }
  }
  async _doOpenExternal(t, e) {
    const n = typeof t == "string" ? st.parse(t) : t;
    let i;
    try {
      i = (await this.resolveExternalUri(n, e)).resolved;
    } catch {
      i = n;
    }
    let r;
    typeof t == "string" && n.toString() === i.toString() ? r = t : r = encodeURI(i.toString(!0));
    let s = this._gheHostnames,
      o = OPb(r, s);
    try {
      const a = this._ensureCursorAuthenticationService();
      s = this._ensureGheHostnames(), o = OPb(r, s), o && (this._analyticsService || (this._analyticsService = this._instantiationService.invokeFunction(l => l.get(Zr))), jdI(this._analyticsService, r, {
        source: e?.githubLinkTelemetrySource ?? "workbench_opener",
        fromUserGesture: e?.fromUserGesture,
        gheHostnames: s,
        isPrivacyMode: a.privacyMode()
      }));
    } catch {}
    if (e?.allowContributedOpeners && !o) {
      const a = typeof e?.allowContributedOpeners == "string" ? e?.allowContributedOpeners : void 0;
      for (const l of this._externalOpeners) if (await l.openExternal(r, {
        sourceUri: n,
        preferredOpenerId: a
      }, Qs.None)) return !0;
    }
    return this._defaultExternalOpener.openExternal(r, {
      sourceUri: n
    }, Qs.None);
  }
  dispose() {
    this._cursorAuthenticationService && this._authLoginChangedListener && (this._cursorAuthenticationService.removeLoginChangedListener(this._authLoginChangedListener), this._authLoginChangedListener = void 0), this._validators.clear();
  }
};
aVc = Ae([F(0, Xu), F(1, sr), F(2, Fv), F(3, yi), F(4, Fh), F(5, sMn), F(6, _n)], aVc), kc(), E(), ho(), ur(), kt();
var FPb = Qn("IIgnoredExtensionsManagementService"),
  lVc = class {
    constructor(t) {
      this.configurationService = t;
    }
    hasToNeverSyncExtension(t) {
      return this.getConfiguredIgnoredExtensions().includes(t.toLowerCase());
    }
    hasToAlwaysSyncExtension(t) {
      return this.getConfiguredIgnoredExtensions().includes(`-${t.toLowerCase()}`);
    }
    updateIgnoredExtensions(t, e) {
      let n = [...this.configurationService.getValue("settingsSync.ignoredExtensions")].map(i => i.toLowerCase());
      return n = n.filter(i => i !== t && i !== `-${t}`), e && n.push(t.toLowerCase()), this.configurationService.updateValue("settingsSync.ignoredExtensions", n.length ? n : void 0, 2);
    }
    updateSynchronizedExtensions(t, e) {
      let n = [...this.configurationService.getValue("settingsSync.ignoredExtensions")].map(i => i.toLowerCase());
      return n = n.filter(i => i !== t && i !== `-${t}`), e && n.push(`-${t.toLowerCase()}`), this.configurationService.updateValue("settingsSync.ignoredExtensions", n.length ? n : void 0, 2);
    }
    getIgnoredExtensions(t) {
      const e = t.filter(s => s.isMachineScoped).map(s => s.identifier.id.toLowerCase()),
        n = this.getConfiguredIgnoredExtensions().map(s => s.toLowerCase()),
        i = [],
        r = [];
      if (Array.isArray(n)) for (const s of n) s.startsWith("-") ? r.push(s.substring(1)) : i.push(s);
      return Tk([...e, ...i].filter(s => !r.includes(s)));
    }
    getConfiguredIgnoredExtensions() {
      return (this.configurationService.getValue("settingsSync.ignoredExtensions") || []).map(t => t.toLowerCase());
    }
  };
lVc = Ae([F(0, fi)], lVc), E(), Rr(), Lt(), hb(), Xi();
var cVc = class extends umn {
  constructor(t, e) {
    super(), this.logger = this._register(t.createLogger(js(e.logsHome, `${uTb}.log`), {
      id: uTb,
      name: D(2641, null)
    }));
  }
  trace(t, ...e) {
    this.logger.trace(t, ...e);
  }
  debug(t, ...e) {
    this.logger.debug(t, ...e);
  }
  info(t, ...e) {
    this.logger.info(t, ...e);
  }
  warn(t, ...e) {
    this.logger.warn(t, ...e);
  }
  error(t, ...e) {
    this.logger.error(t, ...e);
  }
  flush() {
    this.logger.flush();
  }
};
cVc = Ae([F(0, gA), F(1, oy)], cVc), E(), Dxn(), Fae(), _i(), D1(), Ve(), sp(), er(), kt(), hu(), ta(), ba(), Xi(), uM(), g_(), UFo();
var uVc = "cursorAuth/azureApiKey",
  dVc = "cursorAuth/bedrockAccessKey",
  hVc = "cursorAuth/bedrockSecretKey",
  RXs = {
    azureApiKey: uVc,
    bedrockAccessKey: dVc,
    bedrockSecretKey: hVc
  },
  BPb = ["availableDefaultModels2"];
function $dI(t) {
  return BPb.some(e => e === t);
}