var w1r = Nba,
  uCm = class H8a extends Lba {
    constructor(t, n, i) {
      super(t, null), this._configurationService = n, this._values = I6.forConfigKeys(), this._listener = this._configurationService.onDidChangeConfiguration(r => {
        if (r.source === 7) {
          const s = Array.from(this._values, ([o]) => o);
          this._values.clear(), i.fire(new Oba(s));
        } else {
          const s = [];
          for (const o of r.affectedKeys) {
            const a = `config.${o}`,
              c = this._values.findSuperstr(a);
            c !== void 0 && (s.push(...ba.map(c, ([l]) => l)), this._values.deleteSuperstr(a)), this._values.has(a) && (s.push(a), this._values.delete(a));
          }
          i.fire(new Oba(s));
        }
      });
    }
    dispose() {
      this._listener.dispose();
    }
    getValue(t) {
      if (t.indexOf(H8a._keyPrefix) !== 0) return super.getValue(t);
      if (this._values.has(t)) return this._values.get(t);
      const n = t.substr(H8a._keyPrefix.length),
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
      return this._values.set(t, r), r;
    }
    setValue(t, n) {
      return super.setValue(t, n);
    }
    removeValue(t) {
      return super.removeValue(t);
    }
    collectAllValues() {
      const t = Object.create(null);
      return this._values.forEach((n, i) => t[i] = n), {
        ...t,
        ...super.collectAllValues()
      };
    }
  };
uCm._keyPrefix = "config.";
var eqS = uCm,
  tqS = class {
    constructor(e, t, n) {
      this._service = e, this._key = t, this._defaultValue = n, this.reset();
    }
    set(e) {
      this._service.setContext(this._key, e);
    }
    reset() {
      typeof this._defaultValue > "u" ? this._service.removeContext(this._key) : this._service.setContext(this._key, this._defaultValue);
    }
    get() {
      return this._service.getContextKeyValue(this._key);
    }
  },
  dCm = class {
    constructor(e) {
      this.key = e;
    }
    affectsSome(e) {
      return e.has(this.key);
    }
    allKeysContainedIn(e) {
      return this.affectsSome(e);
    }
  },
  Oba = class {
    constructor(e) {
      this.keys = e;
    }
    affectsSome(e) {
      for (const t of this.keys) if (e.has(t)) return !0;
      return !1;
    }
    allKeysContainedIn(e) {
      return this.keys.every(t => e.has(t));
    }
  },
  nqS = class {
    constructor(e) {
      this.events = e;
    }
    affectsSome(e) {
      for (const t of this.events) if (t.affectsSome(e)) return !0;
      return !1;
    }
    allKeysContainedIn(e) {
      return this.events.every(t => t.allKeysContainedIn(e));
    }
  };
function iqS(e, t) {
  return e.allKeysContainedIn(new Set(Object.keys(t)));
}
var hCm = class extends Ee {
    constructor(e) {
      super(), this._onDidChangeContext = this._register(new _V({
        merge: t => new nqS(t)
      })), this.onDidChangeContext = this._onDidChangeContext.event, this._isDisposed = !1, this._myContextId = e;
    }
    get contextId() {
      return this._myContextId;
    }
    createKey(e, t) {
      if (this._isDisposed) throw new Error("AbstractContextKeyService has been disposed");
      return new tqS(this, e, t);
    }
    bufferChangeEvents(e) {
      this._onDidChangeContext.pause();
      try {
        e();
      } finally {
        this._onDidChangeContext.resume();
      }
    }
    createScoped(e) {
      if (this._isDisposed) throw new Error("AbstractContextKeyService has been disposed");
      return new rqS(this, e);
    }
    createOverlay(e = ba.empty()) {
      if (this._isDisposed) throw new Error("AbstractContextKeyService has been disposed");
      return new sqS(this, e);
    }
    contextMatchesRules(e) {
      if (this._isDisposed) throw new Error("AbstractContextKeyService has been disposed");
      const t = this.getContextValuesContainer(this._myContextId);
      return e ? e.evaluate(t) : !0;
    }
    getContextKeyValue(e) {
      if (!this._isDisposed) return this.getContextValuesContainer(this._myContextId).getValue(e);
    }
    setContext(e, t) {
      if (this._isDisposed) return;
      const n = this.getContextValuesContainer(this._myContextId);
      n && n.setValue(e, t) && this._onDidChangeContext.fire(new dCm(e));
    }
    removeContext(e) {
      this._isDisposed || this.getContextValuesContainer(this._myContextId).removeValue(e) && this._onDidChangeContext.fire(new dCm(e));
    }
    getContext(e) {
      return this._isDisposed ? w1r.INSTANCE : this.getContextValuesContainer(oqS(e));
    }
    dispose() {
      super.dispose(), this._isDisposed = !0;
    }
  },
  Fba = class extends hCm {
    constructor(e) {
      super(0), this._contexts = new Map(), this._lastContextId = 0;
      const t = this._register(new eqS(this._myContextId, e, this._onDidChangeContext));
      this._contexts.set(this._myContextId, t);
    }
    getContextValuesContainer(e) {
      return this._isDisposed ? w1r.INSTANCE : this._contexts.get(e) || w1r.INSTANCE;
    }
    createChildContext(e = this._myContextId) {
      if (this._isDisposed) throw new Error("ContextKeyService has been disposed");
      const t = ++this._lastContextId;
      return this._contexts.set(t, new Lba(t, this.getContextValuesContainer(e))), t;
    }
    disposeContext(e) {
      this._isDisposed || this._contexts.delete(e);
    }
    updateParent(e) {
      throw new Error("Cannot update parent of root ContextKeyService");
    }
  };
Fba = re([C(0, qt)], Fba);
var rqS = class extends hCm {
    constructor(e, t) {
      if (super(e.createChildContext()), this._parentChangeListener = this._register(new on()), this._parent = e, this._updateParentChangeListener(), this._domNode = t, this._domNode.hasAttribute(AKn)) {
        let n = "";
        this._domNode.classList && (n = Array.from(this._domNode.classList.values()).join(", ")), console.error(`Element already has context attribute${n ? ": " + n : ""}`);
      }
      this._domNode.setAttribute(AKn, String(this._myContextId));
    }
    _updateParentChangeListener() {
      this._parentChangeListener.value = this._parent.onDidChangeContext(e => {
        const n = this._parent.getContextValuesContainer(this._myContextId).value;
        iqS(e, n) || this._onDidChangeContext.fire(e);
      });
    }
    dispose() {
      this._isDisposed || (this._parent.disposeContext(this._myContextId), this._domNode.removeAttribute(AKn), super.dispose());
    }
    getContextValuesContainer(e) {
      return this._isDisposed ? w1r.INSTANCE : this._parent.getContextValuesContainer(e);
    }
    createChildContext(e = this._myContextId) {
      if (this._isDisposed) throw new Error("ScopedContextKeyService has been disposed");
      return this._parent.createChildContext(e);
    }
    disposeContext(e) {
      this._isDisposed || this._parent.disposeContext(e);
    }
    updateParent(e) {
      if (this._parent === e) return;
      const t = this._parent.getContextValuesContainer(this._myContextId),
        n = t.collectAllValues();
      this._parent = e, this._updateParentChangeListener();
      const i = this._parent.getContextValuesContainer(this._parent.contextId);
      t.updateParent(i);
      const r = t.collectAllValues(),
        s = {
          ...Fos(n, r),
          ...Fos(r, n)
        },
        o = Object.keys(s);
      this._onDidChangeContext.fire(new Oba(o));
    }
  },
  pCm = class {
    constructor(e, t) {
      this.parent = e, this.overlay = t;
    }
    getValue(e) {
      return this.overlay.has(e) ? this.overlay.get(e) : this.parent.getValue(e);
    }
  },
  sqS = class itg {
    constructor(t, n) {
      this.parent = t, this.overlay = new Map(n);
    }
    get contextId() {
      return this.parent.contextId;
    }
    get onDidChangeContext() {
      return this.parent.onDidChangeContext;
    }
    bufferChangeEvents(t) {
      this.parent.bufferChangeEvents(t);
    }
    createKey() {
      throw new Error("Not supported.");
    }
    getContext(t) {
      return new pCm(this.parent.getContext(t), this.overlay);
    }
    getContextValuesContainer(t) {
      const n = this.parent.getContextValuesContainer(t);
      return new pCm(n, this.overlay);
    }
    contextMatchesRules(t) {
      const n = this.getContextValuesContainer(this.contextId);
      return t ? t.evaluate(n) : !0;
    }
    getContextKeyValue(t) {
      return this.overlay.has(t) ? this.overlay.get(t) : this.parent.getContextKeyValue(t);
    }
    createScoped() {
      throw new Error("Not supported.");
    }
    createOverlay(t = ba.empty()) {
      return new itg(this, t);
    }
    updateParent() {
      throw new Error("Not supported.");
    }
  };
function oqS(e) {
  for (; e;) {
    if (e.hasAttribute(AKn)) {
      const t = e.getAttribute(AKn);
      return t ? parseInt(t, 10) : NaN;
    }
    e = e.parentElement;
  }
  return 0;
}
function aqS(e, t, n) {
  e.get(Tn).createKey(String(t), cqS(n));
}
function cqS(e) {
  return mwi(e, t => {
    if (typeof t == "object" && t.$mid === G0.Uri) return Ae.revive(t).toString();
    if (t instanceof Ae) return t.toString();
  });
}
xi.registerCommand("_setContext", aqS), xi.registerCommand({
  id: "getContextKeyInfo",
  handler() {
    return [...Mt.all()].sort((e, t) => e.key.localeCompare(t.key));
  },
  metadata: {
    description: k(1817, null),
    args: []
  }
}), xi.registerCommand("_generateContextKeyInfo", function () {
  const e = [],
    t = new Set();
  for (const n of Mt.all()) t.has(n.key) || (t.add(n.key), e.push(n));
  e.sort((n, i) => n.key.localeCompare(i.key)), console.log(JSON.stringify(e, void 0, 2));
}), dn(), L_(), I(), Ct(), we(), ya(), El(), Gl(), Sn();
var Bba = class extends Ee {
  constructor(e, t, n) {
    super(), this.configurationService = e, this.modelService = t, this.languageService = n, this._onDidChangeConfiguration = this._register(new be()), this.onDidChangeConfiguration = this._onDidChangeConfiguration.event, this._register(this.configurationService.onDidChangeConfiguration(i => this._onDidChangeConfiguration.fire(this.toResourceConfigurationChangeEvent(i))));
  }
  getValue(e, t, n) {
    return typeof n == "string" ? this._getValue(e, Yn.isIPosition(t) ? t : null, n) : this._getValue(e, null, typeof t == "string" ? t : void 0);
  }
  updateValue(e, t, n, i) {
    const r = e ? this.getLanguage(e, null) : null,
      s = this.configurationService.inspect(t, {
        resource: e,
        overrideIdentifier: r
      });
    i === void 0 && (i = this.deriveConfigurationTarget(s, r));
    const o = r && s.overrideIdentifiers?.includes(r) ? r : void 0;
    return this.configurationService.updateValue(t, n, {
      resource: e,
      overrideIdentifier: o
    }, i);
  }
  deriveConfigurationTarget(e, t) {
    if (t) {
      if (e.memory?.override !== void 0) return 8;
      if (e.workspaceFolder?.override !== void 0) return 6;
      if (e.workspace?.override !== void 0) return 5;
      if (e.userRemote?.override !== void 0) return 4;
      if (e.userLocal?.override !== void 0) return 3;
    }
    return e.memory?.value !== void 0 ? 8 : e.workspaceFolder?.value !== void 0 ? 6 : e.workspace?.value !== void 0 ? 5 : e.userRemote?.value !== void 0 ? 4 : 3;
  }
  _getValue(e, t, n) {
    const i = e ? this.getLanguage(e, t) : void 0;
    return typeof n > "u" ? this.configurationService.getValue({
      resource: e,
      overrideIdentifier: i
    }) : this.configurationService.getValue(n, {
      resource: e,
      overrideIdentifier: i
    });
  }
  inspect(e, t, n) {
    const i = e ? this.getLanguage(e, t) : void 0;
    return this.configurationService.inspect(n, {
      resource: e,
      overrideIdentifier: i
    });
  }
  getLanguage(e, t) {
    const n = this.modelService.getModel(e);
    return n ? t ? n.getLanguageIdAtPosition(t.lineNumber, t.column) : n.getLanguageId() : this.languageService.guessLanguageIdByFilepathOrFirstLine(e);
  }
  toResourceConfigurationChangeEvent(e) {
    return {
      affectedKeys: e.affectedKeys,
      affectsConfiguration: (t, n) => {
        const i = t ? this.getLanguage(t, null) : void 0;
        return e.affectsConfiguration(n, {
          resource: t,
          overrideIdentifier: i
        }) ? !0 : i ? e.affectedKeys.has(`[${i}]`) : !1;
      }
    };
  }
};
Bba = re([C(0, qt), C(1, yc), C(2, gc)], Bba), I(), Lr(), hi(), Wi();
var Uba = class {
  constructor(e, t) {
    this.requestService = e, this.fileService = t;
  }
  async download(e, t, n = ur.None) {
    if (e.scheme === ft.file || e.scheme === ft.vscodeRemote) {
      await this.fileService.copy(e, t);
      return;
    }
    const i = {
        type: "GET",
        url: e.toString(!0)
      },
      r = await this.requestService.request(i, n);
    if (r.res.statusCode === 200) await this.fileService.writeFile(t, r.stream);else {
      const s = await uxt(r);
      throw new Error(`Expected 200, got back ${r.res.statusCode} instead.

${s}`);
    }
  }
};
Uba = re([C(0, Gae), C(1, Mi)], Uba), I(), Jt(), ro(), Lr(), l2(), lc(), f2(), hi(), Ui(), Qt(), kd(), wi(), xD(), lo(), B2(), sE(), sd(), Vn(), Mp(), qUn(), nt(), ea(), I();
var lqS = new Set(["settings", "orgs", "marketplace", "features", "topics", "sponsors", "explore", "trending", "notifications", "new", "codespaces", "about", "pricing", "security", "enterprise", "readme", "login", "signup", "organizations", "apps", "collections"]);
function uqS(e) {
  return e.split("/").filter(Boolean);
}
function $ba(e, t) {
  return e.startsWith(t) && (e.length === t.length || e[t.length] === "/");
}
var dqS = /^[a-z][a-z0-9+.-]*:\/\/(?:[^/?#@]*@)?(?:[^./?#:@]+\.)*github\.com(?::\d+)?(?:[/?#]|$)/i,
  hqS = /^[a-z][a-z0-9+.-]*:\/\/(?:[^/?#@]*@)?(?:[^./?#:@]+\.)+ghe\.com(?::\d+)?(?:[/?#]|$)/i;
function mCm(e, t) {
  if (dqS.test(e) || hqS.test(e)) return !0;
  if (!t || t.size === 0) return !1;
  let n;
  try {
    n = new URL(e);
  } catch {
    return !1;
  }
  const i = n.hostname.toLowerCase();
  for (const r of t) if (r.toLowerCase() === i) return !0;
  return !1;
}
function pqS(e, t) {
  if (e === "github.com" || e.endsWith(".github.com") || e === "gist.github.com") return "dotcom";
  if (e.endsWith(".ghe.com")) return "ghe_cloud";
  if (t !== void 0) {
    for (const n of t) if (n.toLowerCase() === e) return "ghe_server";
  }
  return null;
}
function mqS(e, t) {
  let n;
  try {
    n = new URL(e);
  } catch {
    return null;
  }
  const i = n.hostname.toLowerCase(),
    r = n.pathname,
    s = pqS(i, t);
  if (s === null) return null;
  if (i === "gist.github.com") return {
    hostname: i,
    linkKind: "gist",
    hostType: s
  };
  const o = uqS(r);
  if (i === "github.com") {
    const c = r.toLowerCase();
    if ($ba(c, "/login/oauth")) return {
      hostname: i,
      linkKind: "oauth_authorize",
      hostType: s
    };
    if ($ba(c, "/login/device")) return {
      hostname: i,
      linkKind: "login_device",
      hostType: s
    };
    if ($ba(c, "/settings/tokens")) return {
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
  return !a && o.length === 2 && !lqS.has(o[0].toLowerCase()) ? {
    hostname: i,
    linkKind: "repository_root",
    hostType: s
  } : {
    hostname: i,
    linkKind: "other",
    hostType: s
  };
}
function gqS(e, t, n) {
  if (!e) return;
  const i = mqS(t, n.gheHostnames);
  if (i) try {
    const r = n.isPrivacyMode || i.hostType === "ghe_server";
    e.trackEvent("github.external_link_opened", {
      linkKind: i.linkKind,
      hostname: r ? void 0 : i.hostname,
      hostType: i.hostType,
      source: n.source,
      fromUserGesture: n.fromUserGesture
    });
  } catch {}
}
wo(), $I();
var Hba = class {
  constructor(e) {
    this._commandService = e;
  }
  async open(e, t) {
    if (!FP(e, ft.command)) return !1;
    if (!t?.allowCommands || (typeof e == "string" && (e = Ae.parse(e)), Array.isArray(t.allowCommands) && !t.allowCommands.includes(e.path))) return !0;
    let n = [];
    try {
      n = CY(decodeURIComponent(e.query));
    } catch {
      try {
        n = CY(e.query);
      } catch {}
    }
    return Array.isArray(n) || (n = [n]), await this._commandService.executeCommand(e.path, ...n), !0;
  }
};
Hba = re([C(0, Wn)], Hba);
var Wba = class {
  constructor(e) {
    this._editorService = e;
  }
  async open(e, t) {
    if (typeof e == "string" && (e = Ae.parse(e)), i9e(e, ft.http, ft.https, ft.mailto, ft.vsls)) return !1;
    const {
      selection: n,
      uri: i
    } = avt(e);
    return e = i, e.scheme === ft.file && (e = Myi(e)), await this._editorService.openCodeEditor({
      resource: e,
      options: {
        selection: n,
        source: t?.fromUserGesture ? SR.USER : SR.API,
        ...t?.editorOptions
      }
    }, this._editorService.getFocusedCodeEditor(), t?.openToSide), !0;
  }
};
Wba = re([C(0, ic)], Wba);
var Gba = class {
  constructor(e, t, n, i, r, s, o) {
    this._openers = new hA(), this._validators = new hA(), this._resolvers = new hA(), this._resolvedUriTargets = new $c(a => a.with({
      path: null,
      fragment: null,
      query: null
    }).toString()), this._externalOpeners = new hA(), this._gheHostnames = new Set(), this._gheHostnamesFetched = !1, this._gheGeneration = 0, this._commandService = t, this._cursorCredsService = n, this._storageService = i, this._remoteAgentService = r, this._urlOpenToastService = s, this._instantiationService = o, this._defaultExternalOpener = {
      openExternal: async a => (i9e(a, ft.http, ft.https) ? S7g(a) : rn.location.href = a, !0)
    }, this._openers.push({
      open: async (a, c) => {
        try {
          const l = typeof a == "string" ? Ae.parse(a) : a,
            u = ph(this._storageService, "autoOpenLocalhostUrls");
          if (!c?.openExternal && u && aqt(l)) {
            const h = hBn(a.toString()),
              p = cph(h, this._cursorCredsService.getBackendUrl()),
              g = this._remoteAgentService.getConnection()?.remoteAuthority,
              f = !!g && (g.startsWith("ssh-remote+") || g.includes("@ssh-remote+"));
            if (!p && !f) {
              let v = !1;
              try {
                v = this._ensureCursorAuthenticationService().granularPrivacyModeRawEnum() === bl.NO_STORAGE;
              } catch {
                v = !0;
              }
              return c?.suppressLocalhostAutoOpenToast || this._urlOpenToastService.showUrlOpenToast(h), await this._commandService.executeCommand("workbench.action.openBrowserEditor", {
                url: h,
                preserveFocus: !c?.fromUserGesture,
                trackingId: "opener_service",
                transient: v
              }), !0;
            }
          }
        } catch {}
        return c?.openExternal || i9e(a, ft.mailto, ft.http, ft.https, ft.vsls) ? (await this._doOpenExternal(a, c), !0) : !1;
      }
    }), this._openers.push(new Hba(t)), this._openers.push(new Wba(e));
  }
  registerOpener(e) {
    return {
      dispose: this._openers.unshift(e)
    };
  }
  registerValidator(e) {
    return {
      dispose: this._validators.push(e)
    };
  }
  registerExternalUriResolver(e) {
    return {
      dispose: this._resolvers.push(e)
    };
  }
  setDefaultExternalOpener(e) {
    this._defaultExternalOpener = e;
  }
  registerExternalOpener(e) {
    return {
      dispose: this._externalOpeners.push(e)
    };
  }
  async open(e, t) {
    if (!t?.skipValidation) {
      const n = typeof e == "string" ? Ae.parse(e) : e,
        i = this._resolvedUriTargets.get(n) ?? e;
      for (const r of this._validators) if (!(await r.shouldOpen(i, t))) return !1;
    }
    for (const n of this._openers) if (await n.open(e, t)) return !0;
    return !1;
  }
  async resolveExternalUri(e, t) {
    for (const n of this._resolvers) try {
      const i = await n.resolveExternalUri(e, t);
      if (i) return this._resolvedUriTargets.has(i.resolved) || this._resolvedUriTargets.set(i.resolved, e), i;
    } catch {}
    throw new Error("Could not resolve external URI: " + e.toString());
  }
  _ensureCursorAuthenticationService() {
    return this._cursorAuthenticationService || (this._cursorAuthenticationService = this._instantiationService.invokeFunction(e => e.get(Xs)), this._authLoginChangedListener = () => {
      this._gheGeneration++, this._gheHostnames = new Set(), this._gheHostnamesFetched = !1;
    }, this._cursorAuthenticationService.addLoginChangedListener(this._authLoginChangedListener)), this._cursorAuthenticationService;
  }
  _ensureGheHostnames() {
    return this._gheHostnamesFetched || (this._gheHostnamesFetched = !0, this._fetchGheHostnames()), this._gheHostnames;
  }
  async _fetchGheHostnames() {
    const e = this._gheGeneration;
    try {
      const n = await (await this._cursorAuthenticationService.dashboardClient()).listGithubEnterpriseApps({});
      if (this._gheGeneration !== e) return;
      const i = new Set();
      for (const r of n.apps) r.hostname && i.add(r.hostname.toLowerCase());
      this._gheHostnames = i;
    } catch {
      this._gheGeneration === e && (this._gheHostnamesFetched = !1);
    }
  }
  async _doOpenExternal(e, t) {
    const n = typeof e == "string" ? Ae.parse(e) : e;
    let i;
    try {
      i = (await this.resolveExternalUri(n, t)).resolved;
    } catch {
      i = n;
    }
    let r;
    typeof e == "string" && n.toString() === i.toString() ? r = e : r = encodeURI(i.toString(!0));
    let s = this._gheHostnames,
      o = mCm(r, s);
    try {
      const a = this._ensureCursorAuthenticationService();
      s = this._ensureGheHostnames(), o = mCm(r, s), o && (this._analyticsService || (this._analyticsService = this._instantiationService.invokeFunction(c => c.get(Yo))), gqS(this._analyticsService, r, {
        source: t?.githubLinkTelemetrySource ?? "workbench_opener",
        fromUserGesture: t?.fromUserGesture,
        gheHostnames: s,
        isPrivacyMode: a.privacyMode()
      }));
    } catch {}
    if (t?.allowContributedOpeners && !o) {
      const a = typeof t?.allowContributedOpeners == "string" ? t?.allowContributedOpeners : void 0;
      for (const c of this._externalOpeners) if (await c.openExternal(r, {
        sourceUri: n,
        preferredOpenerId: a
      }, ur.None)) return !0;
    }
    return this._defaultExternalOpener.openExternal(r, {
      sourceUri: n
    }, ur.None);
  }
  dispose() {
    this._cursorAuthenticationService && this._authLoginChangedListener && (this._cursorAuthenticationService.removeLoginChangedListener(this._authLoginChangedListener), this._authLoginChangedListener = void 0), this._validators.clear();
  }
};
Gba = re([C(0, ic), C(1, Wn), C(2, D1), C(3, _n), C(4, Jd), C(5, JYt), C(6, wt)], Gba), lo(), I(), br(), Sn(), nt();
var gCm = vn("IIgnoredExtensionsManagementService"),
  jba = class {
    constructor(e) {
      this.configurationService = e;
    }
    hasToNeverSyncExtension(e) {
      return this.getConfiguredIgnoredExtensions().includes(e.toLowerCase());
    }
    hasToAlwaysSyncExtension(e) {
      return this.getConfiguredIgnoredExtensions().includes(`-${e.toLowerCase()}`);
    }
    updateIgnoredExtensions(e, t) {
      let n = [...this.configurationService.getValue("settingsSync.ignoredExtensions")].map(i => i.toLowerCase());
      return n = n.filter(i => i !== e && i !== `-${e}`), t && n.push(e.toLowerCase()), this.configurationService.updateValue("settingsSync.ignoredExtensions", n.length ? n : void 0, 2);
    }
    updateSynchronizedExtensions(e, t) {
      let n = [...this.configurationService.getValue("settingsSync.ignoredExtensions")].map(i => i.toLowerCase());
      return n = n.filter(i => i !== e && i !== `-${e}`), t && n.push(`-${e.toLowerCase()}`), this.configurationService.updateValue("settingsSync.ignoredExtensions", n.length ? n : void 0, 2);
    }
    getIgnoredExtensions(e) {
      const t = e.filter(s => s.isMachineScoped).map(s => s.identifier.id.toLowerCase()),
        n = this.getConfiguredIgnoredExtensions().map(s => s.toLowerCase()),
        i = [],
        r = [];
      if (Array.isArray(n)) for (const s of n) s.startsWith("-") ? r.push(s.substring(1)) : i.push(s);
      return eg([...t, ...i].filter(s => !r.includes(s)));
    }
    getConfiguredIgnoredExtensions() {
      return (this.configurationService.getValue("settingsSync.ignoredExtensions") || []).map(e => e.toLowerCase());
    }
  };
jba = re([C(0, qt)], jba), I(), Ui(), ut(), tf(), Xn();
var Vba = class extends A3t {
  constructor(e, t) {
    super(), this.logger = this._register(e.createLogger(Zr(t.logsHome, `${Qvm}.log`), {
      id: Qvm,
      name: k(2641, null)
    }));
  }
  trace(e, ...t) {
    this.logger.trace(e, ...t);
  }
  debug(e, ...t) {
    this.logger.debug(e, ...t);
  }
  info(e, ...t) {
    this.logger.info(e, ...t);
  }
  warn(e, ...t) {
    this.logger.warn(e, ...t);
  }
  error(e, ...t) {
    this.logger.error(e, ...t);
  }
  flush() {
    this.logger.flush();
  }
};
Vba = re([C(0, c1), C(1, rv)], Vba), I(), $Vt(), aZ(), ti(), zy(), we(), bu(), Vn(), nt(), lc(), eo(), xo(), Xn(), dw(), fv(), Rvo();
var qba = "cursorAuth/azureApiKey",
  zba = "cursorAuth/bedrockAccessKey",
  Kba = "cursorAuth/bedrockSecretKey",
  C1r = {
    azureApiKey: qba,
    bedrockAccessKey: zba,
    bedrockSecretKey: Kba
  },
  fCm = ["availableDefaultModels2"];
function fqS(e) {
  return fCm.some(t => t === e);
}