kWc = Ae([F(0, kr), F(1, Fh), F(2, EF), F(3, iQe), F(4, nd), F(5, vls), F(6, $r), F(7, cs), F(8, Ec), F(9, Ni), F(10, qh), F(11, ts), F(12, Mh), F(13, Pr)], kWc), Cn(_ie, kWc, 1, 0), Cn(vls, Jyf, 1, 0), E(), Ve(), kt(), Un(), wr(), uTl(), zd();
var KZE = class {
    constructor(t, e) {
      this.workspaceContextService = t, this.instantiationService = e;
    }
    get workspaceIdentifier() {
      return _w(this.workspaceContextService.getWorkspace());
    }
    get displayName() {
      return DSf(this.workspaceIdentifier);
    }
  },
  wWc = class extends at {
    constructor(t, e) {
      super(), this.workbenchWorkspace = new KZE(t, e);
    }
  };
wWc = Ae([F(0, kr), F(1, _n)], wWc), Cn(yvs, wWc, 1), FPn(), E(), Ve(), Ri(), Gd(), Un(), au(), jm();
function CEb(t) {
  let e;
  try {
    e = typeof t == "string" ? t : JSON.stringify(t);
  } catch {
    return;
  }
  if (e !== void 0) return e.length > cfn ? e.slice(0, cfn) : e;
}
function YZE(t) {
  if (!t || t.length === 0) return;
  const e = [];
  for (const n of t) {
    if (e.length >= CFo) break;
    if (!(typeof n != "object" || n === null)) {
      if ("debug" in n && n.debug !== void 0) e.push({
        type: "type" in n ? n.type : "unknown",
        debug: CEb(n.debug)
      });else if ("getType" in n && typeof n.getType == "function") try {
        const i = n,
          r = i.getType().typeName;
        typeof i.toJson == "function" ? e.push({
          type: r,
          debug: CEb(i.toJson())
        }) : e.push({
          type: r
        });
      } catch {}
    }
  }
  return e.length > 0 ? e : void 0;
}
function TEb(t, e) {
  let n;
  const i = {};
  if (t instanceof Ts) {
    n = {
      message: t.rawMessage,
      stack: t.stack,
      kind: "ConnectError",
      code: t.code
    };
    const s = YZE(t.details);
    s !== void 0 && (i.errorDetailsDebug = s), "clientVisibleErrorMessage" in t && typeof t.clientVisibleErrorMessage == "string" && (i.clientVisibleErrorMessage = t.clientVisibleErrorMessage), "modelVisibleErrorMessage" in t && typeof t.modelVisibleErrorMessage == "string" && (i.modelVisibleErrorMessage = t.modelVisibleErrorMessage), "errorDetails" in t && typeof t.errorDetails == "string" && (i.errorDetails = t.errorDetails);
  } else if (t instanceof Error) {
    let s = t.name,
      o;
    ("code" in t && typeof t.code == "number" || "code" in t && typeof t.code == "string") && (o = t.code), n = {
      message: t.message,
      stack: t.stack,
      kind: s,
      code: o
    };
  } else typeof t == "object" && t !== null ? n = {
    message: String(t),
    kind: "Unknown"
  } : n = {
    message: `Unknown error (type ${t?.constructor?.name ?? typeof t}): ${String(t)}`,
    kind: "Unknown"
  };
  const r = e?.recursionDepth ?? 0;
  return r < 3 && typeof t == "object" && t !== null && "cause" in t && t.cause !== void 0 && t.cause instanceof Error && (i.cause = TEb(t.cause, {
    recursionDepth: r + 1
  })), {
    error: n,
    ...i
  };
}
function XZE(t) {
  const e = new Error(t.message);
  return e.name = t.name, e.stack = t.stack, e;
}
var EEb = 100,
  CWc = class extends at {
    constructor(t) {
      super(), this.productService = t, this._pendingLogs = [], this._platformTags = {
        arch: oAe ?? "unknown",
        platform: aAe ?? "unknown",
        channel: JUn(this.productService),
        client_version: this.productService.version
      };
    }
    debug(t, e, n, i) {
      this._log("debug", t, e, n, i);
    }
    info(t, e, n, i) {
      this._log("info", t, e, n, i);
    }
    warn(t, e, n, i) {
      this._log("warn", t, e, n, i);
    }
    error(t, e, n, i, r) {
      let s = i ?? {};
      n !== void 0 && (s = {
        ...TEb(n),
        ...s
      });
      const o = this._enrichMetadata(s);
      r?.disableConsoleFallback || console.error(`[${t}] ${e}`, n, o), this._provider ? this._provider.error(t, e, n, o) : this._pendingLogs && (this._pendingLogs.push({
        level: "error",
        key: t,
        message: e,
        metadata: o,
        error: n === void 0 ? void 0 : XZE(n)
      }), this._pendingLogs.length > EEb && this._pendingLogs.shift());
    }
    _log(t, e, n, i, r) {
      const s = this._enrichMetadata(i ?? {});
      if (!r?.disableConsoleFallback) switch (t) {
        case "debug":
          console.debug(`[${e}] ${n}`, s);
          break;
        case "info":
          console.info(`[${e}] ${n}`, s);
          break;
        case "warn":
          console.warn(`[${e}] ${n}`, s);
          break;
      }
      this._provider ? this._forwardToProvider(t, e, n, s) : this._pendingLogs && (this._pendingLogs.push({
        level: t,
        key: e,
        message: n,
        metadata: s
      }), this._pendingLogs.length > EEb && this._pendingLogs.shift());
    }
    _forwardToProvider(t, e, n, i, r) {
      if (this._provider) switch (t) {
        case "debug":
          this._provider.debug(e, n, i);
          break;
        case "info":
          this._provider.info(e, n, i);
          break;
        case "warn":
          this._provider.warn(e, n, i);
          break;
        case "error":
          this._provider.error(e, n, r, i);
          break;
        default:
          {
            console.error(`Unknown log level: ${t}`);
            break;
          }
      }
    }
    _enrichMetadata(t) {
      return {
        ...this._platformTags,
        ...t
      };
    }
    registerProvider(t) {
      if (this._provider = t, t && this._pendingLogs) {
        const e = this._pendingLogs;
        this._pendingLogs = void 0;
        for (const n of e) this._forwardToProvider(n.level, n.key, n.message, n.metadata, n.error);
      }
    }
    unregisterProvider() {
      this._provider = void 0, this._pendingLogs = [];
    }
    setPlatformTag(t) {
      t.value === void 0 ? delete this._platformTags[t.key] : this._platformTags[t.key] = t.value;
    }
  };
CWc = Ae([F(0, _c)], CWc), Cn(qh, CWc, 1), E(), Ve(), Un(), kt(), wu(), wr();
var IEb = Qn("aiUtilsService"),
  rjn = class extends at {
    constructor(t) {
      super(), this._workspaceContextService = t;
    }
    getWorkspaceRootPath() {
      const t = this._workspaceContextService.getWorkspace().folders;
      return t.length > 0 ? t[0].uri.path : void 0;
    }
    static getOrCreateUniqueWorkspaceId(t) {
      const e = tp(t, "uniqueCppWorkspaceId");
      let n = e.get();
      return n === void 0 && (n = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15), e.set(n, void 0)), e.dispose(), n;
    }
  };
rjn = Ae([F(0, kr)], rjn), Cn(IEb, rjn, 1), E(), Ve(), Xn(), Kg(), bi(), _i(), ym(), E(), Un(), kt(), gze(), E(), Ri(), Ve(), Un(), aIt();
var QZE = class extends at {
  setSharedProcessSessionMode(t, e) {}
  setSharedProcessGateEnabled(t, e) {}
  isSharedProcessGateEnabled(t) {
    return !1;
  }
  isSharedProcessSessionCommitted() {
    return !1;
  }
  setSharedProcessRoutingAllowed(t, e) {}
  isSharedProcessRoutingAllowed(t) {
    return !1;
  }
  markSharedProcessRoutingReady(t) {}
  whenSharedProcessRoutingReady(t) {
    return Promise.resolve();
  }
  registerWorkspaceMcpService(t, e) {
    return On(() => {});
  }
  async clearAllSharedProcessTokensForCurrentProfile() {
    return 0;
  }
};
Lpn || Cn(wlt, QZE, 0, 1), S6f(), EJ(), jRn(), DV(), I2();
var TWc = class {
  constructor(t) {
    return t.createInstance(Aie);
  }
};
TWc = Ae([F(0, _n)], TWc), Cn(Iw, TWc, 1), Un(), cM(), E(), cM();
function ZZE(t) {
  switch (t) {
    case "glass":
      return qEr.GLASS;
    case "ide":
      return qEr.IDE;
    default:
      return t;
  }
}
lOl(), pZ(), $Ce(), wu(), Llt(), hr(), Gd(), kt(), er(), $o(), qu(), ta(), Js(), au(), Dxn(), Ja(), ba(), zv(), wr(), RJ(), NA(), Rs(), uI(), sU(), Yi(), fT(), cC(), Aoi(), Pm(), FPn(), xw(), E(), _a(), Mu(), Xn(), Kg(), Ns(), za(), qt(), WB(), Ve(), VAe(), kCe(), Sn(), fs(), ds(), yR(), Un(), kt(), wu(), er(), g_(), Zw(), wr(), $o(), ao(), sh(), w4e(), oN(), Rs(), bd(), bs(), xw();
var xEb = ".mdc",
  AEb = 3e4,
  REb = [/\.cursor[/\\]projects[/\\][^/\\]+[/\\]rules[/\\](.+)$/, /\.cursor[/\\]skills-cursor[/\\](.+)$/, /\.cursor[/\\]skills[/\\](.+)$/, /\.claude[/\\]skills[/\\](.+)$/, /\.claude[/\\]plugins[/\\](.+)$/, /\.agents[/\\]skills[/\\](.+)$/, /\.codex[/\\]skills[/\\](.+)$/, /\.grok[/\\]skills[/\\](.+)$/, /\.cursor[/\\]plugins[/\\](.+)$/];
function JZE(t, e) {
  if (!e?.startsWith("plugin:") || REb.some(o => o.test(t))) return;
  const n = t.replace(/\\/g, "/"),
    i = n.endsWith("/SKILL.md") ? "/skills/" : n.includes("/rules/") ? "/rules/" : void 0;
  if (i === void 0) return;
  const r = n.lastIndexOf(i);
  if (r === -1) return;
  const s = n.slice(r + i.length);
  if (s) return `${e}/${s}`;
}
function V3t(t, e) {
  return !t && !e ? !0 : !t || !e || t.length !== e.length ? !1 : t.every((n, i) => n === e[i]);
}
function eJE(t, e) {
  return t.description === e.description && V3t(t.globs, e.globs) && t.alwaysApply === e.alwaysApply && t.filename === e.filename && t.body === e.body && t.frontmatter === e.frontmatter && t.fullPath === e.fullPath && t.gitRemoteOrigin === e.gitRemoteOrigin && t.parseError === e.parseError && V3t(t.warnings, e.warnings) && V3t(t.environments, e.environments) && V3t(t.disabledEnvironments, e.disabledEnvironments) && t.plugin === e.plugin && t.marketplace === e.marketplace && t.pluginId === e.pluginId && t.marketplaceId === e.marketplaceId;
}
function PEb(t) {
  return t ? "global" in t && t.global ? "global" : "fileGlobbed" in t && t.fileGlobbed ? "fileGlobbed" : "agentFetched" in t && t.agentFetched ? "agentFetched" : "manuallyAttached" in t && t.manuallyAttached ? "manuallyAttached" : "none" : "none";
}
function MEb(t, e) {
  if (t.fullPath !== e.fullPath || t.content !== e.content || t.frontmatter !== e.frontmatter || t.gitRemoteOrigin !== e.gitRemoteOrigin || t.parseError !== e.parseError || !V3t(t.warnings, e.warnings) || !V3t(t.environments, e.environments) || !V3t(t.disabledEnvironments, e.disabledEnvironments) || t.plugin !== e.plugin || t.marketplace !== e.marketplace || t.pluginId !== e.pluginId || t.marketplaceId !== e.marketplaceId) return !1;
  const n = PEb(t.type),
    i = PEb(e.type);
  if (n !== i) return !1;
  if (n === "fileGlobbed") {
    const r = t.type,
      s = e.type,
      o = r && "fileGlobbed" in r && r.fileGlobbed ? r.fileGlobbed.globs : void 0,
      a = s && "fileGlobbed" in s && s.fileGlobbed ? s.fileGlobbed.globs : void 0;
    if (!V3t(o, a)) return !1;
  } else if (n === "agentFetched") {
    const r = t.type,
      s = e.type,
      o = r && "agentFetched" in r && r.agentFetched ? r.agentFetched.description : void 0,
      a = s && "agentFetched" in s && s.agentFetched ? s.agentFetched.description : void 0;
    if (o !== a) return !1;
  }
  return !0;
}
function tJE(t, e) {
  if (t === e) return !0;
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (!MEb(t[n], e[n])) return !1;
  return !0;
}
function nJE(t, e) {
  if (!t || t.length === 0 || e.length === 0) return e;
  const n = new Map();
  for (const s of t) n.set(s.fullPath, s);
  let i = !1;
  const r = e.map(s => {
    const o = n.get(s.fullPath);
    return o && MEb(o, s) ? (i = !0, o) : s;
  });
  return i ? r : e;
}
var EWc = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
    super(), this.fileService = t, this.contextService = e, this.editorService = n, this.searchService = i, this.instantiationService = r, this.storageService = s, this.cursorAuthenticationService = o, this.experimentService = a, this.pathService = l, this.commandService = c, this.pluginsProviderService = u, this.workbenchEnvironmentService = d, this.hostService = h, this._onDidChangeRules = this._register(new Ze()), this.onDidChangeRules = this._onDidChangeRules.event, this._initialized = !1, this._initializationGeneration = 0, this._initializingPromiseGeneration = 0, this._localRulesReady = !1, this._localRulesReadyPromiseGeneration = 0, this.ruleUris = new Map(), this.ruleUriSuffixIndex = null, this.teamRules = [], this._teamRulesRefreshPoller = this._register(new ei()), this._localExecRules = new lV(), this._lastPushedRulesProto = void 0, this._providerRulesCache = new Map(), this._cursorRulesProvider = new lV(), this.thirdPartyExtensibilityObservable = this._register(tp(this.storageService, "thirdPartyExtensibilityEnabled")), this.disabledTeamRulesObservable = this._register(tp(this.storageService, "disabledTeamRules")), this._queryBuilder = this.instantiationService.createInstance(GCe), this._register(this.contextService.onDidChangeWorkspaceFolders(() => {
      this.reset();
    })), this._register(this.pluginsProviderService.onDidPluginsChange(() => {
      this.refresh();
    })), this._register(this.pluginsProviderService.onDidPluginsChangeWithoutRefetch(() => {
      this.refresh();
    })), this._register(lF(this.thirdPartyExtensibilityObservable, () => {
      this.refresh();
    })), this.initialize();
  }
  async reset() {
    this._initializationGeneration++, this._initialized = !1, this._localRulesReady = !1, this.ruleUris.clear(), this.ruleUriSuffixIndex = null, this._providerRulesCache.clear(), this._localExecRules.clear(), this._lastLocalExecRulesSnapshot = void 0, this._onDidChangeRules.fire(), await this.initialize();
  }
  async initialize(t) {
    if (this._initialized) return;
    const e = this._initializationGeneration;
    if (this._initializingPromise && this._initializingPromiseGeneration === e) {
      await (t ? QE(this._initializingPromise, t) : this._initializingPromise);
      return;
    }
    const n = this._initializingPromise = (async () => {
      await this._ensureLocalRules(), await this._startTeamRulesRefreshLoop(), this._initializationGeneration === e && (this._initialized = !0);
    })().finally(() => {
      this._initializingPromise === n && (this._initializingPromise = void 0);
    });
    this._initializingPromiseGeneration = e, await (t ? QE(n, t) : n);
  }
  async _ensureLocalRules(t) {
    if (this._localRulesReady) return;
    const e = this._initializationGeneration;
    if (!this._localRulesReadyPromise || this._localRulesReadyPromiseGeneration !== e) {
      const i = this._localRulesReadyPromise,
        r = this._localRulesReadyPromise = (async () => {
          await i?.catch(() => {}), await this.refresh(), this._initializationGeneration === e && (this._localRulesReady = !0);
        })().finally(() => {
          this._localRulesReadyPromise === r && (this._localRulesReadyPromise = void 0);
        });
      this._localRulesReadyPromiseGeneration = e;
    }
    const n = this._localRulesReadyPromise;
    await (t ? QE(n, t) : n);
  }
  refresh() {
    return this._unsentRefresh ??= this._sendRefresh(), this._unsentRefresh;
  }
  async _sendRefresh() {
    const t = await b_(this._cursorRulesProvider);
    this._unsentRefresh = void 0, await t.reloadRules();
  }
  async refreshTeamRules(t) {
    try {
      if (!this.cursorAuthenticationService.getTeamId()) return;
      const r = (await (await this.cursorAuthenticationService.dashboardClient()).getTeamRules({
        activeOnly: !0
      }, {
        signal: t
      })).rules.filter(o => o.agentType !== Oqt.SAND).map(o => {
        const a = o.globs && o.globs.length > 0 ? o.globs : void 0,
          l = !a || a.length === 0;
        return {
          description: "",
          globs: a,
          alwaysApply: l,
          filename: o.name,
          body: o.content,
          isRequired: o.isRequired,
          fullPath: ""
        };
      });
      (this.teamRules.length !== r.length || this.teamRules.some((o, a) => {
        const l = r[a];
        if (!l) return !0;
        const c = o.globs || [],
          u = l.globs || [],
          d = c.length !== u.length || c.some((h, p) => h !== u[p]);
        return o.filename !== l.filename || o.body !== l.body || o.alwaysApply !== l.alwaysApply || d;
      })) && (this.teamRules = r, this._onDidChangeRules.fire());
    } catch {} finally {
      this._initialTeamRulesRefresh?.complete(), this._initialTeamRulesRefresh = void 0;
    }
  }
  _startTeamRulesRefreshLoop() {
    if (this._teamRulesRefreshPoller.value) return this.refreshTeamRules();
    const t = this._initialTeamRulesRefresh = new df(),
      e = this._createTeamRulesRefreshPoller();
    return this._teamRulesRefreshPoller.value = e, e.start(), t.p;
  }
  _createTeamRulesRefreshPoller() {
    return new pX(t => this.refreshTeamRules(t), {
      focusedIntervalMs: 300 * 1e3,
      unfocusedIntervalMs: 1800 * 1e3,
      maxIntervalMs: 1800 * 1e3,
      focus: this.hostService,
      context: Ut
    });
  }
  resolveGlobPath(t, e) {
    if (t.startsWith("/")) return t.substring(1);
    if (t.startsWith("../")) {
      const n = e.split("/").filter(s => s);
      let i = 0;
      for (; t.startsWith("../");) i++, t = t.substring(3);
      const r = n.slice(0, Math.max(0, n.length - i));
      return r.length === 0 ? t : `${r.join("/")}/${t}`;
    }
    return t.startsWith("./") && (t = t.substring(2)), t.match(/^\*\.\w+$/) && e ? `${e}/**/${t}` : e ? `${e}/${t}` : t;
  }
  async getRootLevelRules(t) {
    return await this.initialize(), (await this.getProviderRules()).filter(n => !(t.requireDescription && !n.description || t.requireGlobs && (!n.globs || n.globs.length === 0)));
  }
  async getGlobalRules() {
    const e = (await this.getRootLevelRules({
        requireDescription: !1,
        requireGlobs: !1
      })).filter(r => {
        const s = r.alwaysApply,
          o = !r.globs || r.globs.length === 0;
        if (!s || !o) return !1;
        const a = this.ruleUris.get(r.filename);
        if (!a) return !1;
        const l = this.contextService.getWorkspaceFolder(a);
        if (!l) return !1;
        const c = a.path.substring(l.uri.path.length);
        let u = c === "/AGENTS.md";
        if (!u && this.thirdPartyExtensibilityObservable.get() && (u = c === "/CLAUDE.md" || c === "/CLAUDE.local.md"), u) return !0;
        const d = st.joinPath(l.uri, ".cursor", "rules");
        return a.path.startsWith(d.path);
      }),
      i = this.getTeamRules().filter(r => !r.globs || r.globs.length === 0);
    return [...e, ...i];
  }
  async getAllRules(t, e) {
    return e?.awaitReload === !1 ? this.getProviderRules(t) : (e?.awaitTeamRules === !1 ? await this._ensureLocalRules(t) : await this.initialize(t), this.getProviderRules(t));
  }
  getAllRulesCached() {
    return Array.from(this._providerRulesCache.values());
  }
  async getExplicitRules() {
    const t = await this.getRootLevelRules({
        requireDescription: !0
      }),
      e = await this.getGlobalRules();
    return this.dedupeRules(t, e);
  }
  async getRulesForFiles(t) {
    const e = this.contextService.getWorkspace().folders;
    if (e.length === 0) return [];
    const n = await this.getProviderRules(),
      i = this.getTeamRules(),
      r = [...n, ...i],
      s = r.filter(f => f.globs && f.globs.length > 0),
      o = r.filter(f => f.alwaysApply),
      a = [];
    for (const f of t) {
      const g = st.parse(f),
        _ = this.contextService.getWorkspaceFolder(g);
      if (!_) continue;
      let b = g.path.substring(_.uri.path.length);
      b.startsWith("/") && (b = b.substring(1)), a.push({
        relativePath: b,
        workspaceFolder: _.name
      });
    }
    if (a.length === 0) return [];
    const l = e.length > 1,
      c = s.filter(f => {
        let g;
        return l && f.filename.includes("/") && (g = f.filename.substring(0, f.filename.indexOf("/"))), f.globs?.some(b => {
          let y;
          return b.match(/^\*\.\w+$/) ? y = `**/${b}` : y = !b.includes("/") || b.lastIndexOf("/") === b.length - 1 ? `**/${b}` : b, a.some(k => l && g && g !== k.workspaceFolder ? !1 : f$(y, k.relativePath));
        });
      }),
      u = o.filter(f => {
        let g;
        return l && f.filename.includes("/") && (g = f.filename.substring(0, f.filename.indexOf("/"))), f.globs && f.globs.length > 0 ? a.some(y => l && g && g !== y.workspaceFolder ? !1 : f.globs?.some(k => {
          let w;
          return k.match(/^\*\.\w+$/) ? w = `**/${k}` : w = !k.includes("/") || k.lastIndexOf("/") === k.length - 1 ? `**/${k}` : k, f$(w, y.relativePath);
        })) : !1;
      }),
      d = [...c, ...u],
      h = new Set();
    return d.filter(f => h.has(f.filename) ? !1 : (h.add(f.filename), !0));
  }
  async openRule(t) {
    let e = this.getRuleUriByFilename(t);
    if (!e && (t.startsWith("/") || /^[A-Za-z]:[\\/]/.test(t)) && (e = this.createUriFromFullPath(t)), !!e) {
      if (this.workbenchEnvironmentService.isGlass) {
        await this.commandService.executeCommand("glass.openFileInStableTab", {
          uri: e.toJSON()
        });
        return;
      }
      await this.editorService.openEditor({
        resource: e,
        options: {
          pinned: !0
        }
      });
    }
  }
  getRule(t) {
    return this._providerRulesCache.get(t);
  }
  getRuleUriByFilename(t) {
    const e = this.ruleUris.get(t);
    if (e) return e;
    const n = jkf(t);
    if (!n) return;
    const i = this.getRuleUriSuffixIndex(),
      r = i.get(n);
    if (r !== void 0) return r ?? void 0;
    const s = n.split("/").slice(-2).join("/");
    if (s !== n) return i.get(s) ?? void 0;
  }
  getRuleUriSuffixIndex() {
    if (!this.ruleUriSuffixIndex) {
      const t = new Map();
      for (const [e, n] of this.ruleUris) {
        const i = e.split("/");
        for (let r = 0; r < i.length; r++) {
          const s = i.slice(r).join("/");
          t.set(s, t.has(s) ? null : n);
        }
      }
      this.ruleUriSuffixIndex = t;
    }
    return this.ruleUriSuffixIndex;
  }
  dedupeRules(t, e) {
    const n = new Set(t.map(r => r.filename)),
      i = e.filter(r => !n.has(r.filename));
    return [...t, ...i];
  }
  getTeamRules(t) {
    if (t?.includeDisabled) return this.teamRules;
    const e = this.disabledTeamRulesObservable.get();
    return this.teamRules.filter(n => n.isRequired || !e.includes(n.filename));
  }
  isTeamRuleDisabled(t) {
    return this.teamRules.find(i => i.filename === t)?.isRequired ? !1 : this.disabledTeamRulesObservable.get().includes(t);
  }
  setTeamRuleEnabled(t, e) {
    if (this.teamRules.find(s => s.filename === t)?.isRequired && !e) return;
    const i = this.disabledTeamRulesObservable.get(),
      r = i.includes(t);
    if (e && r) {
      const s = i.filter(o => o !== t);
      this.disabledTeamRulesObservable.set(s, void 0), this._onDidChangeRules.fire();
    } else if (!e && !r) {
      const s = [...i, t];
      this.disabledTeamRulesObservable.set(s, void 0), this._onDidChangeRules.fire();
    }
  }
  async doesGlobMatchAnyFiles(t, e) {
    const n = this.contextService.getWorkspace().folders;
    if (n.length === 0) return !1;
    const {
        subdirPath: i
      } = this.computePathsFromFullPath(e.path),
      r = i ? this.resolveGlobPath(t, i) : t;
    let s;
    r.match(/^\*\.\w+$/) ? s = `**/${r}` : s = !r.includes("/") || r.lastIndexOf("/") === r.length - 1 ? `**/${r}` : r;
    const o = this._queryBuilder.file(n, {
      _reason: "cursorRulesGlobMatch",
      includePattern: [s],
      maxResults: 1
    });
    return o.numThreads = 1, (await this.searchService.fileSearch(o)).results.length > 0;
  }
  getRuleTargetDirectory(t) {
    if (t) {
      const e = this.pathService.userHome({
        preferLocal: !0
      });
      return st.joinPath(e, ".cursor", "rules");
    } else {
      const e = this.contextService.getWorkspace();
      if (!e.folders.length) throw new Error("No workspace folder available for project rules");
      return st.joinPath(e.folders[0].uri, ".cursor", "rules");
    }
  }
  getRuleUri(t, e) {
    const n = this.getRuleTargetDirectory(e),
      i = `${t}.mdc`;
    return st.joinPath(n, i);
  }
  async createRule(t, e, n, i) {
    const r = this.getRuleTargetDirectory(n);
    (await this.fileService.exists(r)) || (await this.fileService.createFolder(r));
    const s = `${t}.mdc`,
      o = st.joinPath(r, s),
      a = i?.alwaysApply ?? !0,
      l = [];
    i?.globs && l.push(`globs: ${i.globs}`), l.push(`alwaysApply: ${a ? "true" : "false"}`);
    const c = `---
${l.join(`
`)}
---

${e.trimEnd()}
`;
    return await this.fileService.writeFile(o, Ar.fromString(c)), await this.refresh(), o;
  }
  async updateRule(t, e, n) {
    const i = this.createUriFromFullPath(t);
    if (!(await this.fileService.exists(i))) throw new Error(`Rule file not found: ${t}`);
    const r = n?.alwaysApply ?? !0,
      s = [];
    n?.description !== void 0 && s.push(`description: ${n.description}`), n?.globs && s.push(`globs: ${n.globs}`), s.push(`alwaysApply: ${r ? "true" : "false"}`);
    const o = `---
${s.join(`
`)}
---

${e.trimEnd()}
`;
    await this.fileService.writeFile(i, Ar.fromString(o)), await this.refresh();
  }
  async updateRules(t) {
    const e = nJE(this._lastLocalExecRulesSnapshot, t);
    this._lastPushedRulesProto = e, !(this._lastLocalExecRulesSnapshot && tJE(this._lastLocalExecRulesSnapshot, e)) && (this._lastLocalExecRulesSnapshot = e, this._localExecRules.clear(), await this.buildCacheFromPushedRules(e), this._localExecRules.set(e), this._onDidChangeRules.fire());
  }
  getPushedRulesProto() {
    return this._lastPushedRulesProto !== void 0 ? this._lastPushedRulesProto : b_(this._localExecRules);
  }
  peekPushedRulesProto() {
    return this._lastPushedRulesProto;
  }
  createUriFromFullPath(t) {
    const e = this.findWorkspaceFolderForPath(t);
    if (e) return st.from({
      scheme: e.uri.scheme,
      authority: e.uri.authority,
      path: t
    });
    const n = this.contextService.getWorkspace().folders;
    if (n.length > 0) {
      const i = n[0];
      if (i.uri.scheme !== "file") return st.from({
        scheme: i.uri.scheme,
        authority: i.uri.authority,
        path: t
      });
    }
    return st.file(t);
  }
  findWorkspaceFolderForPath(t) {
    const e = this.contextService.getWorkspace().folders;
    for (const n of e) if (t.startsWith(n.uri.path)) return n;
  }
  computePathsFromFullPath(t) {
    const e = this.createUriFromFullPath(t),
      n = this.contextService.getWorkspaceFolder(e),
      i = hve(t),
      r = `${oNo}/`;
    if (i?.relativePath.startsWith(r)) return {
      subdirPath: "",
      internalPath: i.relativePath.slice(r.length),
      workspaceFolder: n ?? void 0
    };
    for (const u of REb) {
      const d = t.match(u);
      if (d) return {
        subdirPath: "",
        internalPath: d[1].replace(/\\/g, "/"),
        workspaceFolder: n ?? void 0
      };
    }
    if (!n) return {
      subdirPath: "",
      internalPath: t.split("/").pop() || t,
      workspaceFolder: void 0
    };
    let s = e.path.substring(n.uri.path.length);
    s.startsWith("/") && (s = s.substring(1));
    const o = ".cursor/rules/",
      a = s.indexOf(o);
    if (a > 0) {
      const u = s.substring(0, a - 1),
        d = s.substring(a + o.length);
      return {
        subdirPath: u,
        internalPath: d,
        workspaceFolder: n
      };
    }
    if (a === 0) return {
      subdirPath: "",
      internalPath: s.substring(o.length),
      workspaceFolder: n
    };
    const l = t.split("/").pop() || "";
    if (l === "AGENTS.md" || l === "CLAUDE.md" || l === "CLAUDE.local.md") {
      const u = s.lastIndexOf("/");
      return {
        subdirPath: u > 0 ? s.substring(0, u) : "",
        internalPath: l,
        workspaceFolder: n
      };
    }
    return {
      subdirPath: "",
      internalPath: t.split("/").pop() || t,
      workspaceFolder: n
    };
  }
  async buildCacheFromPushedRules(t) {
    const e = this.thirdPartyExtensibilityObservable.get(),
      n = this.experimentService.checkFeatureGate("enable_cc_plugin_import", {
        disableExposureLog: !1
      }),
      i = new Set();
    try {
      for (const r of t) {
        if (!e && SEt(r.fullPath) || !n && SEt(r.fullPath)) continue;
        let s = !1,
          o,
          a = "";
        const l = r.type,
          c = r.parseError;
        l && ("global" in l && l.global ? s = !0 : "fileGlobbed" in l && l.fileGlobbed ? o = l.fileGlobbed.globs : "agentFetched" in l && l.agentFetched && (a = l.agentFetched.description ?? ""));
        const {
          subdirPath: u,
          internalPath: d,
          workspaceFolder: h
        } = this.computePathsFromFullPath(r.fullPath);
        let p;
        u && (p = [`${u}/**`]), !s && o && o.length > 0 && (p = o.map(b => this.resolveGlobPath(b, u))), s && !u && (p = void 0);
        let f = JZE(r.fullPath, r.gitRemoteOrigin) ?? (u ? `${u}/${d}` : d);
        h && this.contextService.getWorkspace().folders.length > 1 && (f = `${h.name}/${f}`);
        const g = {
          description: a,
          globs: p,
          alwaysApply: s,
          filename: f,
          body: r.content,
          frontmatter: r.frontmatter,
          fullPath: r.fullPath,
          gitRemoteOrigin: r.gitRemoteOrigin,
          parseError: c,
          ...(r.warnings?.length ? {
            warnings: r.warnings
          } : {}),
          environments: r.environments,
          disabledEnvironments: r.disabledEnvironments,
          plugin: r.plugin,
          marketplace: r.marketplace,
          pluginId: r.pluginId,
          marketplaceId: r.marketplaceId
        };
        i.add(f);
        const _ = this._providerRulesCache.get(f);
        _ && eJE(_, g) || this._providerRulesCache.set(f, g), this.ruleUris.set(f, this.createUriFromFullPath(r.fullPath)), this.ruleUriSuffixIndex = null;
      }
    } catch (r) {
      ubt(r);
    } finally {
      for (const r of Array.from(this._providerRulesCache.keys())) i.has(r) || this._providerRulesCache.delete(r);
    }
  }
  async getProviderRules(t) {
    const e = setTimeout(() => this.reportProviderRulesWaitStillPending(!!t), AEb);
    try {
      if (!t) return await b_(this._localExecRules), Array.from(this._providerRulesCache.values());
      const n = new AbortController();
      t.isCancellationRequested && n.abort();
      const i = t.onCancellationRequested(() => n.abort());
      try {
        await b_(this._localExecRules, n.signal);
      } finally {
        i.dispose();
      }
      return Array.from(this._providerRulesCache.values());
    } finally {
      clearTimeout(e);
    }
  }
  reportProviderRulesWaitStillPending(t) {
    const e = !!this.workbenchEnvironmentService.remoteAuthority;
    mv(new Error("Cursor rules provider wait still pending"), {
      captureContext: {
        tags: {
          client_error_type: "rules_provider_wait_slow",
          is_remote: String(e),
          had_cancellation_token: String(t)
        },
        extra: {
          phase: "provider_push_wait",
          threshold_ms: AEb,
          rule_count: this._providerRulesCache.size
        }
      }
    });
  }
  registerCursorRulesProvider(t) {
    return this._cursorRulesProvider.set(t), On(() => {
      this._cursorRulesProvider.clear();
    });
  }
};
EWc = Ae([F(0, Vr), F(1, kr), F(2, mr), F(3, WCe), F(4, _n), F(5, yi), F(6, ts), F(7, Pr), F(8, yd), F(9, sr), F(10, Gx), F(11, cs), F(12, Ec)], EWc), Cn(SR, EWc, 1), $3i(), Jy(), B4e(), qf(), k2n(), jc(), Tps(), Hl(), sKe(), $4e(), jm(), Xi(), DV(), Ss(), GFi(), E(), Gd(), Ve(), Ja(), jm(), cC(), uat(), rp();
var IWc = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.opts = t, this._reactiveStorageService = e, this._aiConnectRequestService = n, this._structuredLogService = i, this._metricsService = r, this._authWaitedOnce = !1, this.reactiveStorageRoot = this._register(this._reactiveStorageService.createScoped(this));
    const s = l => {
        l.transport = l.createSingleTransport(), l.client = KXm(l.opts.service, l.transport);
      },
      o = new WeakRef(this),
      a = this._aiConnectRequestService.onDidChangeTransport(() => {
        const l = o.deref();
        if (!l) {
          a.dispose();
          return;
        }
        s(l);
      });
    this._register(a), HJa.register(this, a), s(this);
  }
  createSingleTransport() {
    let t = async () => {
        const o = this.opts.service.typeName;
        if (this.opts.waitForAuth !== !1 && !this._authWaitedOnce) {
          const l = await this._aiConnectRequestService.waitForAuthReady();
          this._authWaitedOnce = !0, this._metricsService.distribution({
            stat: "backendClient.authReadyWaitMs",
            value: l.waitedMs ?? 0,
            tags: {
              service: o,
              isReady: l.isReady ? "true" : "false",
              hasToken: l.hasToken ? "true" : "false",
              raceConditionPrevented: l.raceConditionPrevented ? "true" : "false"
            }
          }), l.raceConditionPrevented && this._structuredLogService.info("auth", "BackendClient waited for auth before creating server", {
            subkey: "backend_client_auth_wait",
            service: o,
            waitedMs: String(l.waitedMs ?? 0),
            hasToken: String(l.hasToken)
          }), l.isReady || this._structuredLogService.warn("auth", "BackendClient proceeding without auth ready (timeout or logged out)", {
            subkey: "backend_client_no_auth",
            service: o,
            waitedMs: String(l.waitedMs ?? 0)
          });
        }
        return await this._aiConnectRequestService.transport();
      },
      e;
    const n = async () => {
        if (e === void 0) {
          const o = t();
          e = o, o.catch(() => {
            e === o && (e = void 0);
          });
        }
        return await e;
      },
      i = o => {
        if (o?.aborted) return Promise.reject(Ts.from(o.reason));
        const a = n();
        return o === void 0 ? a : new Promise((l, c) => {
          const u = () => c(Ts.from(o.reason));
          o.addEventListener("abort", u, {
            once: !0
          }), a.then(l, c).finally(() => o.removeEventListener("abort", u));
        });
      };
    let r = {
      unary: async (o, a, l, c, u, d, h) => (await i(l)).unary(o, a, l, c, u, d, h),
      stream: async (o, a, l, c, u, d, h) => (await i(l)).stream(o, a, l, c, u, d, h)
    };
    const s = r;
    if (this.opts.headerInjector) {
      const o = this.opts.headerInjector;
      r = {
        unary: async (a, l, c, u, d, h, p) => {
          const f = new Headers(d);
          for (const [g, _] of Object.entries(await o())) f.set(g, _);
          return s.unary(a, l, c, u, f, h, p);
        },
        stream: async (a, l, c, u, d, h, p) => {
          const f = new Headers(d);
          for (const [g, _] of Object.entries(await o())) f.set(g, _);
          return s.stream(a, l, c, u, Object.fromEntries(f), h, p);
        }
      };
    }
    return r;
  }
};
IWc = Ae([F(1, ia), F(2, jqe), F(3, qh), F(4, Mh)], IWc), E(), Rt(), rxn();
function DEb(t, e) {
  return e || t.supportsNonMaxMode === !1 ? t.supportsMaxMode === !1 ? void 0 : !0 : !1;
}
function iJE({
  modelId: t,
  parameters: e,
  availableModels: n,
  disabledModels: i,
  isModelBlocked: r
}) {
  const s = n.find(d => d.name === t);
  if (!t || s === void 0 || i?.includes(t) || wzt(s, r)) return;
  if (t === "default") return {
    modelId: "default",
    parameters: [],
    maxMode: !1
  };
  const o = e.map(d => ({
    id: d.id,
    value: d.value
  }));
  if ((s.parameterDefinitions?.length ?? 0) === 0) {
    if (o.length > 0) return;
    const d = DEb(s, !1);
    return d === void 0 ? void 0 : {
      modelId: t,
      parameters: [],
      maxMode: d
    };
  }
  const a = _we(s, o, !1);
  if (!o.every(d => a.some(h => h.id === d.id && h.value === d.value))) return;
  const c = I0n(s, a, !1),
    u = DEb(s, c?.isMaxMode === !0);
  if (u !== void 0) return {
    modelId: t,
    parameters: a,
    maxMode: u
  };
}
E(), B4e();
var VVi = "grok_45_app_open_recent_composers_2026_08",
  NEb = "app_open_model_nudge_pre_render_only";
function LEb(t, e) {
  return e && t.maxMode ? {
    ...t,
    maxMode: !1
  } : t;
}
function rJE(t) {
  return t.trigger === "cold-start" && t.modelNudgesEnabled;
}
function sJE(t) {
  return t.hasPendingInitialModel && t.isGlobalPlaceholder && t.isSelectedComposerPlaceholder && t.isCatalogReady;
}
function oJE(t) {
  return t.isByok || !t.isGlobalPlaceholder || !t.isSelectedComposerPlaceholder;
}
function xWc(t) {
  return t.maxMode === !0 || (t.selectedModels?.length ?? 0) > 1 ? !1 : !t.modelName.includes(",");
}
function aJE(t, e, n) {
  if (!xWc(t)) return !1;
  const i = t.selectedModels?.[0],
    r = i?.modelId ?? t.modelName,
    s = n.resolveModelNameToCatalog(r) ?? r,
    o = n.resolveModelParametersForSubmission(s, i?.parameters, t.maxMode);
  return s === e.modelId && (t.maxMode ?? !1) === e.maxMode && _lt(o, e.parameters);
}