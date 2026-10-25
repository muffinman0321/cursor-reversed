nfa = re([C(0, ei), C(1, Jd), C(2, F2), C(3, rxt), C(4, Ua), C(5, gEo), C(6, pi), C(7, nr), C(8, ec), C(9, Gn), C(10, Yh), C(11, Xs), C(12, yp), C(13, zr)], nfa), un(Y7e, nfa, 1, 0), un(gEo, oTh, 1, 0), I(), we(), nt(), Mn(), di(), hlr(), Yw();
var Q9S = class {
    constructor(e, t) {
      this.workspaceContextService = e, this.instantiationService = t;
    }
    get workspaceIdentifier() {
      return fS(this.workspaceContextService.getWorkspace());
    }
    get displayName() {
      return Zk_(this.workspaceIdentifier);
    }
  },
  ifa = class extends Ee {
    constructor(e, t) {
      super(), this.workbenchWorkspace = new Q9S(e, t);
    }
  };
ifa = re([C(0, ei), C(1, wt)], ifa), un(YUn, ifa, 1), Var(), I(), we(), qn(), fm(), Mn(), Xa(), em();
function hbm(e) {
  let t;
  try {
    t = typeof e == "string" ? e : JSON.stringify(e);
  } catch {
    return;
  }
  if (t !== void 0) return t.length > uVt ? t.slice(0, uVt) : t;
}
function J9S(e) {
  if (!e || e.length === 0) return;
  const t = [];
  for (const n of e) {
    if (t.length >= ifo) break;
    if (!(typeof n != "object" || n === null)) {
      if ("debug" in n && n.debug !== void 0) t.push({
        type: "type" in n ? n.type : "unknown",
        debug: hbm(n.debug)
      });else if ("getType" in n && typeof n.getType == "function") try {
        const i = n,
          r = i.getType().typeName;
        typeof i.toJson == "function" ? t.push({
          type: r,
          debug: hbm(i.toJson())
        }) : t.push({
          type: r
        });
      } catch {}
    }
  }
  return t.length > 0 ? t : void 0;
}
function pbm(e, t) {
  let n;
  const i = {};
  if (e instanceof Wo) {
    n = {
      message: e.rawMessage,
      stack: e.stack,
      kind: "ConnectError",
      code: e.code
    };
    const s = J9S(e.details);
    s !== void 0 && (i.errorDetailsDebug = s), "clientVisibleErrorMessage" in e && typeof e.clientVisibleErrorMessage == "string" && (i.clientVisibleErrorMessage = e.clientVisibleErrorMessage), "modelVisibleErrorMessage" in e && typeof e.modelVisibleErrorMessage == "string" && (i.modelVisibleErrorMessage = e.modelVisibleErrorMessage), "errorDetails" in e && typeof e.errorDetails == "string" && (i.errorDetails = e.errorDetails);
  } else if (e instanceof Error) {
    let s = e.name,
      o;
    ("code" in e && typeof e.code == "number" || "code" in e && typeof e.code == "string") && (o = e.code), n = {
      message: e.message,
      stack: e.stack,
      kind: s,
      code: o
    };
  } else typeof e == "object" && e !== null ? n = {
    message: String(e),
    kind: "Unknown"
  } : n = {
    message: `Unknown error (type ${e?.constructor?.name ?? typeof e}): ${String(e)}`,
    kind: "Unknown"
  };
  const r = t?.recursionDepth ?? 0;
  return r < 3 && typeof e == "object" && e !== null && "cause" in e && e.cause !== void 0 && e.cause instanceof Error && (i.cause = pbm(e.cause, {
    recursionDepth: r + 1
  })), {
    error: n,
    ...i
  };
}
function e6S(e) {
  const t = new Error(e.message);
  return t.name = e.name, t.stack = e.stack, t;
}
var mbm = 100,
  rfa = class extends Ee {
    constructor(e) {
      super(), this.productService = e, this._pendingLogs = [], this._platformTags = {
        arch: Ffe ?? "unknown",
        platform: Bfe ?? "unknown",
        channel: tnn(this.productService),
        client_version: this.productService.version
      };
    }
    debug(e, t, n, i) {
      this._log("debug", e, t, n, i);
    }
    info(e, t, n, i) {
      this._log("info", e, t, n, i);
    }
    warn(e, t, n, i) {
      this._log("warn", e, t, n, i);
    }
    error(e, t, n, i, r) {
      let s = i ?? {};
      n !== void 0 && (s = {
        ...pbm(n),
        ...s
      });
      const o = this._enrichMetadata(s);
      r?.disableConsoleFallback || console.error(`[${e}] ${t}`, n, o), this._provider ? this._provider.error(e, t, n, o) : this._pendingLogs && (this._pendingLogs.push({
        level: "error",
        key: e,
        message: t,
        metadata: o,
        error: n === void 0 ? void 0 : e6S(n)
      }), this._pendingLogs.length > mbm && this._pendingLogs.shift());
    }
    _log(e, t, n, i, r) {
      const s = this._enrichMetadata(i ?? {});
      if (!r?.disableConsoleFallback) switch (e) {
        case "debug":
          console.debug(`[${t}] ${n}`, s);
          break;
        case "info":
          console.info(`[${t}] ${n}`, s);
          break;
        case "warn":
          console.warn(`[${t}] ${n}`, s);
          break;
      }
      this._provider ? this._forwardToProvider(e, t, n, s) : this._pendingLogs && (this._pendingLogs.push({
        level: e,
        key: t,
        message: n,
        metadata: s
      }), this._pendingLogs.length > mbm && this._pendingLogs.shift());
    }
    _forwardToProvider(e, t, n, i, r) {
      if (this._provider) switch (e) {
        case "debug":
          this._provider.debug(t, n, i);
          break;
        case "info":
          this._provider.info(t, n, i);
          break;
        case "warn":
          this._provider.warn(t, n, i);
          break;
        case "error":
          this._provider.error(t, n, r, i);
          break;
        default:
          {
            console.error(`Unknown log level: ${e}`);
            break;
          }
      }
    }
    _enrichMetadata(e) {
      return {
        ...this._platformTags,
        ...e
      };
    }
    registerProvider(e) {
      if (this._provider = e, e && this._pendingLogs) {
        const t = this._pendingLogs;
        this._pendingLogs = void 0;
        for (const n of t) this._forwardToProvider(n.level, n.key, n.message, n.metadata, n.error);
      }
    }
    unregisterProvider() {
      this._provider = void 0, this._pendingLogs = [];
    }
    setPlatformTag(e) {
      e.value === void 0 ? delete this._platformTags[e.key] : this._platformTags[e.key] = e.value;
    }
  };
rfa = re([C(0, Ko)], rfa), un(Yh, rfa, 1), I(), we(), Mn(), nt(), sd(), di();
var gbm = vn("aiUtilsService"),
  onn = class extends Ee {
    constructor(e) {
      super(), this._workspaceContextService = e;
    }
    getWorkspaceRootPath() {
      const e = this._workspaceContextService.getWorkspace().folders;
      return e.length > 0 ? e[0].uri.path : void 0;
    }
    static getOrCreateUniqueWorkspaceId(e) {
      const t = Rh(e, "uniqueCppWorkspaceId");
      let n = t.get();
      return n === void 0 && (n = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15), t.set(n, void 0)), t.dispose(), n;
    }
  };
onn = re([C(0, ei)], onn), un(gbm, onn, 1), I(), we(), gn(), Ov(), ii(), ti(), hm(), I(), Mn(), nt(), K7e(), I(), qn(), we(), Mn(), ITt();
var t6S = class extends Ee {
  setSharedProcessSessionMode(e, t) {}
  setSharedProcessGateEnabled(e, t) {}
  isSharedProcessGateEnabled(e) {
    return !1;
  }
  isSharedProcessSessionCommitted() {
    return !1;
  }
  setSharedProcessRoutingAllowed(e, t) {}
  isSharedProcessRoutingAllowed(e) {
    return !1;
  }
  markSharedProcessRoutingReady(e) {}
  whenSharedProcessRoutingReady(e) {
    return Promise.resolve();
  }
  registerWorkspaceMcpService(e, t) {
    return en(() => {});
  }
  async clearAllSharedProcessTokensForCurrentProfile() {
    return 0;
  }
};
IFt || un(ert, t6S, 0, 1), XUh(), KG(), $zt(), qZ(), NA();
var sfa = class {
  constructor(e) {
    return e.createInstance(bz);
  }
};
sfa = re([C(0, wt)], sfa), un($0, sfa, 1), Mn(), RA(), I(), RA();
function n6S(e) {
  switch (e) {
    case "glass":
      return Yji.GLASS;
    case "ide":
      return Yji.IDE;
    default:
      return e;
  }
}
Dq(), Qhe(), sd(), Kg(), yi(), fm(), nt(), Vn(), $i(), Su(), eo(), rr(), Xa(), $Vt(), Na(), xo(), ap(), di(), fz(), vB(), wo(), qE(), t9(), hi(), Cw(), lT(), N2n(), jl(), Var(), NC(), I(), Sc(), $u(), gn(), Ov(), ro(), Fo(), Ct(), ZD(), we(), Yfe(), Nhe(), Qt(), Wi(), wi(), W2(), Mn(), nt(), sd(), Vn(), fv(), Lk(), di(), $i(), jr(), Tu(), Xte(), pT(), wo(), Ul(), Ks(), NC();
var fbm = ".mdc",
  vbm = 3e4,
  _bm = [/\.cursor[/\\]projects[/\\][^/\\]+[/\\]rules[/\\](.+)$/, /\.cursor[/\\]skills-cursor[/\\](.+)$/, /\.cursor[/\\]skills[/\\](.+)$/, /\.claude[/\\]skills[/\\](.+)$/, /\.claude[/\\]plugins[/\\](.+)$/, /\.agents[/\\]skills[/\\](.+)$/, /\.codex[/\\]skills[/\\](.+)$/, /\.grok[/\\]skills[/\\](.+)$/, /\.cursor[/\\]plugins[/\\](.+)$/];
function i6S(e, t) {
  if (!t?.startsWith("plugin:") || _bm.some(o => o.test(e))) return;
  const n = e.replace(/\\/g, "/"),
    i = n.endsWith("/SKILL.md") ? "/skills/" : n.includes("/rules/") ? "/rules/" : void 0;
  if (i === void 0) return;
  const r = n.lastIndexOf(i);
  if (r === -1) return;
  const s = n.slice(r + i.length);
  if (s) return `${t}/${s}`;
}
function Jat(e, t) {
  return !e && !t ? !0 : !e || !t || e.length !== t.length ? !1 : e.every((n, i) => n === t[i]);
}
function r6S(e, t) {
  return e.description === t.description && Jat(e.globs, t.globs) && e.alwaysApply === t.alwaysApply && e.filename === t.filename && e.body === t.body && e.frontmatter === t.frontmatter && e.fullPath === t.fullPath && e.gitRemoteOrigin === t.gitRemoteOrigin && e.parseError === t.parseError && Jat(e.warnings, t.warnings) && Jat(e.environments, t.environments) && Jat(e.disabledEnvironments, t.disabledEnvironments) && e.plugin === t.plugin && e.marketplace === t.marketplace && e.pluginId === t.pluginId && e.marketplaceId === t.marketplaceId;
}
function bbm(e) {
  return e ? "global" in e && e.global ? "global" : "fileGlobbed" in e && e.fileGlobbed ? "fileGlobbed" : "agentFetched" in e && e.agentFetched ? "agentFetched" : "manuallyAttached" in e && e.manuallyAttached ? "manuallyAttached" : "none" : "none";
}
function ybm(e, t) {
  if (e.fullPath !== t.fullPath || e.content !== t.content || e.frontmatter !== t.frontmatter || e.gitRemoteOrigin !== t.gitRemoteOrigin || e.parseError !== t.parseError || !Jat(e.warnings, t.warnings) || !Jat(e.environments, t.environments) || !Jat(e.disabledEnvironments, t.disabledEnvironments) || e.plugin !== t.plugin || e.marketplace !== t.marketplace || e.pluginId !== t.pluginId || e.marketplaceId !== t.marketplaceId) return !1;
  const n = bbm(e.type),
    i = bbm(t.type);
  if (n !== i) return !1;
  if (n === "fileGlobbed") {
    const r = e.type,
      s = t.type,
      o = r && "fileGlobbed" in r && r.fileGlobbed ? r.fileGlobbed.globs : void 0,
      a = s && "fileGlobbed" in s && s.fileGlobbed ? s.fileGlobbed.globs : void 0;
    if (!Jat(o, a)) return !1;
  } else if (n === "agentFetched") {
    const r = e.type,
      s = t.type,
      o = r && "agentFetched" in r && r.agentFetched ? r.agentFetched.description : void 0,
      a = s && "agentFetched" in s && s.agentFetched ? s.agentFetched.description : void 0;
    if (o !== a) return !1;
  }
  return !0;
}
function s6S(e, t) {
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (!ybm(e[n], t[n])) return !1;
  return !0;
}
function o6S(e, t) {
  if (!e || e.length === 0 || t.length === 0) return t;
  const n = new Map();
  for (const s of e) n.set(s.fullPath, s);
  let i = !1;
  const r = t.map(s => {
    const o = n.get(s.fullPath);
    return o && ybm(o, s) ? (i = !0, o) : s;
  });
  return i ? r : t;
}
var ofa = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
    super(), this.fileService = e, this.contextService = t, this.editorService = n, this.searchService = i, this.instantiationService = r, this.storageService = s, this.cursorAuthenticationService = o, this.experimentService = a, this.pathService = c, this.commandService = l, this.pluginsProviderService = u, this.workbenchEnvironmentService = h, this.hostService = p, this._onDidChangeRules = this._register(new be()), this.onDidChangeRules = this._onDidChangeRules.event, this._initialized = !1, this._initializationGeneration = 0, this._initializingPromiseGeneration = 0, this._localRulesReady = !1, this._localRulesReadyPromiseGeneration = 0, this.ruleUris = new Map(), this.ruleUriSuffixIndex = null, this.teamRules = [], this._teamRulesRefreshPoller = this._register(new on()), this._localExecRules = new S8(), this._lastPushedRulesProto = void 0, this._providerRulesCache = new Map(), this._cursorRulesProvider = new S8(), this.thirdPartyExtensibilityObservable = this._register(Rh(this.storageService, "thirdPartyExtensibilityEnabled")), this.disabledTeamRulesObservable = this._register(Rh(this.storageService, "disabledTeamRules")), this._queryBuilder = this.instantiationService.createInstance(rz), this._register(this.contextService.onDidChangeWorkspaceFolders(() => {
      this.reset();
    })), this._register(this.pluginsProviderService.onDidPluginsChange(() => {
      this.refresh();
    })), this._register(this.pluginsProviderService.onDidPluginsChangeWithoutRefetch(() => {
      this.refresh();
    })), this._register(KO(this.thirdPartyExtensibilityObservable, () => {
      this.refresh();
    })), this.initialize();
  }
  async reset() {
    this._initializationGeneration++, this._initialized = !1, this._localRulesReady = !1, this.ruleUris.clear(), this.ruleUriSuffixIndex = null, this._providerRulesCache.clear(), this._localExecRules.clear(), this._lastLocalExecRulesSnapshot = void 0, this._onDidChangeRules.fire(), await this.initialize();
  }
  async initialize(e) {
    if (this._initialized) return;
    const t = this._initializationGeneration;
    if (this._initializingPromise && this._initializingPromiseGeneration === t) {
      await (e ? Pk(this._initializingPromise, e) : this._initializingPromise);
      return;
    }
    const n = this._initializingPromise = (async () => {
      await this._ensureLocalRules(), await this._startTeamRulesRefreshLoop(), this._initializationGeneration === t && (this._initialized = !0);
    })().finally(() => {
      this._initializingPromise === n && (this._initializingPromise = void 0);
    });
    this._initializingPromiseGeneration = t, await (e ? Pk(n, e) : n);
  }
  async _ensureLocalRules(e) {
    if (this._localRulesReady) return;
    const t = this._initializationGeneration;
    if (!this._localRulesReadyPromise || this._localRulesReadyPromiseGeneration !== t) {
      const i = this._localRulesReadyPromise,
        r = this._localRulesReadyPromise = (async () => {
          await i?.catch(() => {}), await this.refresh(), this._initializationGeneration === t && (this._localRulesReady = !0);
        })().finally(() => {
          this._localRulesReadyPromise === r && (this._localRulesReadyPromise = void 0);
        });
      this._localRulesReadyPromiseGeneration = t;
    }
    const n = this._localRulesReadyPromise;
    await (e ? Pk(n, e) : n);
  }
  refresh() {
    return this._unsentRefresh ??= this._sendRefresh(), this._unsentRefresh;
  }
  async _sendRefresh() {
    const e = await zg(this._cursorRulesProvider);
    this._unsentRefresh = void 0, await e.reloadRules();
  }
  async refreshTeamRules(e) {
    try {
      if (!this.cursorAuthenticationService.getTeamId()) return;
      const r = (await (await this.cursorAuthenticationService.dashboardClient()).getTeamRules({
        activeOnly: !0
      }, {
        signal: e
      })).rules.filter(o => o.agentType !== nCt.SAND).map(o => {
        const a = o.globs && o.globs.length > 0 ? o.globs : void 0,
          c = !a || a.length === 0;
        return {
          description: "",
          globs: a,
          alwaysApply: c,
          filename: o.name,
          body: o.content,
          isRequired: o.isRequired,
          fullPath: ""
        };
      });
      (this.teamRules.length !== r.length || this.teamRules.some((o, a) => {
        const c = r[a];
        if (!c) return !0;
        const l = o.globs || [],
          u = c.globs || [],
          h = l.length !== u.length || l.some((p, g) => p !== u[g]);
        return o.filename !== c.filename || o.body !== c.body || o.alwaysApply !== c.alwaysApply || h;
      })) && (this.teamRules = r, this._onDidChangeRules.fire());
    } catch {} finally {
      this._initialTeamRulesRefresh?.complete(), this._initialTeamRulesRefresh = void 0;
    }
  }
  _startTeamRulesRefreshLoop() {
    if (this._teamRulesRefreshPoller.value) return this.refreshTeamRules();
    const e = this._initialTeamRulesRefresh = new $p(),
      t = this._createTeamRulesRefreshPoller();
    return this._teamRulesRefreshPoller.value = t, t.start(), e.p;
  }
  _createTeamRulesRefreshPoller() {
    return new qq(e => this.refreshTeamRules(e), {
      focusedIntervalMs: 300 * 1e3,
      unfocusedIntervalMs: 1800 * 1e3,
      maxIntervalMs: 1800 * 1e3,
      focus: this.hostService,
      context: rn
    });
  }
  resolveGlobPath(e, t) {
    if (e.startsWith("/")) return e.substring(1);
    if (e.startsWith("../")) {
      const n = t.split("/").filter(s => s);
      let i = 0;
      for (; e.startsWith("../");) i++, e = e.substring(3);
      const r = n.slice(0, Math.max(0, n.length - i));
      return r.length === 0 ? e : `${r.join("/")}/${e}`;
    }
    return e.startsWith("./") && (e = e.substring(2)), e.match(/^\*\.\w+$/) && t ? `${t}/**/${e}` : t ? `${t}/${e}` : e;
  }
  async getRootLevelRules(e) {
    return await this.initialize(), (await this.getProviderRules()).filter(n => !(e.requireDescription && !n.description || e.requireGlobs && (!n.globs || n.globs.length === 0)));
  }
  async getGlobalRules() {
    const t = (await this.getRootLevelRules({
        requireDescription: !1,
        requireGlobs: !1
      })).filter(r => {
        const s = r.alwaysApply,
          o = !r.globs || r.globs.length === 0;
        if (!s || !o) return !1;
        const a = this.ruleUris.get(r.filename);
        if (!a) return !1;
        const c = this.contextService.getWorkspaceFolder(a);
        if (!c) return !1;
        const l = a.path.substring(c.uri.path.length);
        let u = l === "/AGENTS.md";
        if (!u && this.thirdPartyExtensibilityObservable.get() && (u = l === "/CLAUDE.md" || l === "/CLAUDE.local.md"), u) return !0;
        const h = Ae.joinPath(c.uri, ".cursor", "rules");
        return a.path.startsWith(h.path);
      }),
      i = this.getTeamRules().filter(r => !r.globs || r.globs.length === 0);
    return [...t, ...i];
  }
  async getAllRules(e, t) {
    return t?.awaitReload === !1 ? this.getProviderRules(e) : (t?.awaitTeamRules === !1 ? await this._ensureLocalRules(e) : await this.initialize(e), this.getProviderRules(e));
  }
  getAllRulesCached() {
    return Array.from(this._providerRulesCache.values());
  }
  async getExplicitRules() {
    const e = await this.getRootLevelRules({
        requireDescription: !0
      }),
      t = await this.getGlobalRules();
    return this.dedupeRules(e, t);
  }
  async getRulesForFiles(e) {
    const t = this.contextService.getWorkspace().folders;
    if (t.length === 0) return [];
    const n = await this.getProviderRules(),
      i = this.getTeamRules(),
      r = [...n, ...i],
      s = r.filter(f => f.globs && f.globs.length > 0),
      o = r.filter(f => f.alwaysApply),
      a = [];
    for (const f of e) {
      const v = Ae.parse(f),
        b = this.contextService.getWorkspaceFolder(v);
      if (!b) continue;
      let y = v.path.substring(b.uri.path.length);
      y.startsWith("/") && (y = y.substring(1)), a.push({
        relativePath: y,
        workspaceFolder: b.name
      });
    }
    if (a.length === 0) return [];
    const c = t.length > 1,
      l = s.filter(f => {
        let v;
        return c && f.filename.includes("/") && (v = f.filename.substring(0, f.filename.indexOf("/"))), f.globs?.some(y => {
          let w;
          return y.match(/^\*\.\w+$/) ? w = `**/${y}` : w = !y.includes("/") || y.lastIndexOf("/") === y.length - 1 ? `**/${y}` : y, a.some(x => c && v && v !== x.workspaceFolder ? !1 : EF(w, x.relativePath));
        });
      }),
      u = o.filter(f => {
        let v;
        return c && f.filename.includes("/") && (v = f.filename.substring(0, f.filename.indexOf("/"))), f.globs && f.globs.length > 0 ? a.some(w => c && v && v !== w.workspaceFolder ? !1 : f.globs?.some(x => {
          let A;
          return x.match(/^\*\.\w+$/) ? A = `**/${x}` : A = !x.includes("/") || x.lastIndexOf("/") === x.length - 1 ? `**/${x}` : x, EF(A, w.relativePath);
        })) : !1;
      }),
      h = [...l, ...u],
      p = new Set();
    return h.filter(f => p.has(f.filename) ? !1 : (p.add(f.filename), !0));
  }
  async openRule(e) {
    let t = this.getRuleUriByFilename(e);
    if (!t && (e.startsWith("/") || /^[A-Za-z]:[\\/]/.test(e)) && (t = this.createUriFromFullPath(e)), !!t) {
      if (this.workbenchEnvironmentService.isGlass) {
        await this.commandService.executeCommand("glass.openFileInStableTab", {
          uri: t.toJSON()
        });
        return;
      }
      await this.editorService.openEditor({
        resource: t,
        options: {
          pinned: !0
        }
      });
    }
  }
  getRule(e) {
    return this._providerRulesCache.get(e);
  }
  getRuleUriByFilename(e) {
    const t = this.ruleUris.get(e);
    if (t) return t;
    const n = KIh(e);
    if (!n) return;
    const i = this.getRuleUriSuffixIndex(),
      r = i.get(n);
    if (r !== void 0) return r ?? void 0;
    const s = n.split("/").slice(-2).join("/");
    if (s !== n) return i.get(s) ?? void 0;
  }
  getRuleUriSuffixIndex() {
    if (!this.ruleUriSuffixIndex) {
      const e = new Map();
      for (const [t, n] of this.ruleUris) {
        const i = t.split("/");
        for (let r = 0; r < i.length; r++) {
          const s = i.slice(r).join("/");
          e.set(s, e.has(s) ? null : n);
        }
      }
      this.ruleUriSuffixIndex = e;
    }
    return this.ruleUriSuffixIndex;
  }
  dedupeRules(e, t) {
    const n = new Set(e.map(r => r.filename)),
      i = t.filter(r => !n.has(r.filename));
    return [...e, ...i];
  }
  getTeamRules(e) {
    if (e?.includeDisabled) return this.teamRules;
    const t = this.disabledTeamRulesObservable.get();
    return this.teamRules.filter(n => n.isRequired || !t.includes(n.filename));
  }
  isTeamRuleDisabled(e) {
    return this.teamRules.find(i => i.filename === e)?.isRequired ? !1 : this.disabledTeamRulesObservable.get().includes(e);
  }
  setTeamRuleEnabled(e, t) {
    if (this.teamRules.find(s => s.filename === e)?.isRequired && !t) return;
    const i = this.disabledTeamRulesObservable.get(),
      r = i.includes(e);
    if (t && r) {
      const s = i.filter(o => o !== e);
      this.disabledTeamRulesObservable.set(s, void 0), this._onDidChangeRules.fire();
    } else if (!t && !r) {
      const s = [...i, e];
      this.disabledTeamRulesObservable.set(s, void 0), this._onDidChangeRules.fire();
    }
  }
  async doesGlobMatchAnyFiles(e, t) {
    const n = this.contextService.getWorkspace().folders;
    if (n.length === 0) return !1;
    const {
        subdirPath: i
      } = this.computePathsFromFullPath(t.path),
      r = i ? this.resolveGlobPath(e, i) : e;
    let s;
    r.match(/^\*\.\w+$/) ? s = `**/${r}` : s = !r.includes("/") || r.lastIndexOf("/") === r.length - 1 ? `**/${r}` : r;
    const o = this._queryBuilder.file(n, {
      _reason: "cursorRulesGlobMatch",
      includePattern: [s],
      maxResults: 1
    });
    return o.numThreads = 1, (await this.searchService.fileSearch(o)).results.length > 0;
  }
  getRuleTargetDirectory(e) {
    if (e) {
      const t = this.pathService.userHome({
        preferLocal: !0
      });
      return Ae.joinPath(t, ".cursor", "rules");
    } else {
      const t = this.contextService.getWorkspace();
      if (!t.folders.length) throw new Error("No workspace folder available for project rules");
      return Ae.joinPath(t.folders[0].uri, ".cursor", "rules");
    }
  }
  getRuleUri(e, t) {
    const n = this.getRuleTargetDirectory(t),
      i = `${e}.mdc`;
    return Ae.joinPath(n, i);
  }
  async createRule(e, t, n, i) {
    const r = this.getRuleTargetDirectory(n);
    (await this.fileService.exists(r)) || (await this.fileService.createFolder(r));
    const s = `${e}.mdc`,
      o = Ae.joinPath(r, s),
      a = i?.alwaysApply ?? !0,
      c = [];
    i?.globs && c.push(`globs: ${i.globs}`), c.push(`alwaysApply: ${a ? "true" : "false"}`);
    const l = `---
${c.join(`
`)}
---

${t.trimEnd()}
`;
    return await this.fileService.writeFile(o, Ai.fromString(l)), await this.refresh(), o;
  }
  async updateRule(e, t, n) {
    const i = this.createUriFromFullPath(e);
    if (!(await this.fileService.exists(i))) throw new Error(`Rule file not found: ${e}`);
    const r = n?.alwaysApply ?? !0,
      s = [];
    n?.description !== void 0 && s.push(`description: ${n.description}`), n?.globs && s.push(`globs: ${n.globs}`), s.push(`alwaysApply: ${r ? "true" : "false"}`);
    const o = `---
${s.join(`
`)}
---

${t.trimEnd()}
`;
    await this.fileService.writeFile(i, Ai.fromString(o)), await this.refresh();
  }
  async updateRules(e) {
    const t = o6S(this._lastLocalExecRulesSnapshot, e);
    this._lastPushedRulesProto = t, !(this._lastLocalExecRulesSnapshot && s6S(this._lastLocalExecRulesSnapshot, t)) && (this._lastLocalExecRulesSnapshot = t, this._localExecRules.clear(), await this.buildCacheFromPushedRules(t), this._localExecRules.set(t), this._onDidChangeRules.fire());
  }
  getPushedRulesProto() {
    return this._lastPushedRulesProto !== void 0 ? this._lastPushedRulesProto : zg(this._localExecRules);
  }
  peekPushedRulesProto() {
    return this._lastPushedRulesProto;
  }
  createUriFromFullPath(e) {
    const t = this.findWorkspaceFolderForPath(e);
    if (t) return Ae.from({
      scheme: t.uri.scheme,
      authority: t.uri.authority,
      path: e
    });
    const n = this.contextService.getWorkspace().folders;
    if (n.length > 0) {
      const i = n[0];
      if (i.uri.scheme !== "file") return Ae.from({
        scheme: i.uri.scheme,
        authority: i.uri.authority,
        path: e
      });
    }
    return Ae.file(e);
  }
  findWorkspaceFolderForPath(e) {
    const t = this.contextService.getWorkspace().folders;
    for (const n of t) if (e.startsWith(n.uri.path)) return n;
  }
  computePathsFromFullPath(e) {
    const t = this.createUriFromFullPath(e),
      n = this.contextService.getWorkspaceFolder(t),
      i = aDe(e),
      r = `${Nms}/`;
    if (i?.relativePath.startsWith(r)) return {
      subdirPath: "",
      internalPath: i.relativePath.slice(r.length),
      workspaceFolder: n ?? void 0
    };
    for (const u of _bm) {
      const h = e.match(u);
      if (h) return {
        subdirPath: "",
        internalPath: h[1].replace(/\\/g, "/"),
        workspaceFolder: n ?? void 0
      };
    }
    if (!n) return {
      subdirPath: "",
      internalPath: e.split("/").pop() || e,
      workspaceFolder: void 0
    };
    let s = t.path.substring(n.uri.path.length);
    s.startsWith("/") && (s = s.substring(1));
    const o = ".cursor/rules/",
      a = s.indexOf(o);
    if (a > 0) {
      const u = s.substring(0, a - 1),
        h = s.substring(a + o.length);
      return {
        subdirPath: u,
        internalPath: h,
        workspaceFolder: n
      };
    }
    if (a === 0) return {
      subdirPath: "",
      internalPath: s.substring(o.length),
      workspaceFolder: n
    };
    const c = e.split("/").pop() || "";
    if (c === "AGENTS.md" || c === "CLAUDE.md" || c === "CLAUDE.local.md") {
      const u = s.lastIndexOf("/");
      return {
        subdirPath: u > 0 ? s.substring(0, u) : "",
        internalPath: c,
        workspaceFolder: n
      };
    }
    return {
      subdirPath: "",
      internalPath: e.split("/").pop() || e,
      workspaceFolder: n
    };
  }
  async buildCacheFromPushedRules(e) {
    const t = this.thirdPartyExtensibilityObservable.get(),
      n = this.experimentService.checkFeatureGate("enable_cc_plugin_import", {
        disableExposureLog: !1
      }),
      i = new Set();
    try {
      for (const r of e) {
        if (!t && yit(r.fullPath) || !n && yit(r.fullPath)) continue;
        let s = !1,
          o,
          a = "";
        const c = r.type,
          l = r.parseError;
        c && ("global" in c && c.global ? s = !0 : "fileGlobbed" in c && c.fileGlobbed ? o = c.fileGlobbed.globs : "agentFetched" in c && c.agentFetched && (a = c.agentFetched.description ?? ""));
        const {
          subdirPath: u,
          internalPath: h,
          workspaceFolder: p
        } = this.computePathsFromFullPath(r.fullPath);
        let g;
        u && (g = [`${u}/**`]), !s && o && o.length > 0 && (g = o.map(y => this.resolveGlobPath(y, u))), s && !u && (g = void 0);
        let f = i6S(r.fullPath, r.gitRemoteOrigin) ?? (u ? `${u}/${h}` : h);
        p && this.contextService.getWorkspace().folders.length > 1 && (f = `${p.name}/${f}`);
        const v = {
          description: a,
          globs: g,
          alwaysApply: s,
          filename: f,
          body: r.content,
          frontmatter: r.frontmatter,
          fullPath: r.fullPath,
          gitRemoteOrigin: r.gitRemoteOrigin,
          parseError: l,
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
        const b = this._providerRulesCache.get(f);
        b && r6S(b, v) || this._providerRulesCache.set(f, v), this.ruleUris.set(f, this.createUriFromFullPath(r.fullPath)), this.ruleUriSuffixIndex = null;
      }
    } catch (r) {
      JKe(r);
    } finally {
      for (const r of Array.from(this._providerRulesCache.keys())) i.has(r) || this._providerRulesCache.delete(r);
    }
  }
  async getProviderRules(e) {
    const t = setTimeout(() => this.reportProviderRulesWaitStillPending(!!e), vbm);
    try {
      if (!e) return await zg(this._localExecRules), Array.from(this._providerRulesCache.values());
      const n = new AbortController();
      e.isCancellationRequested && n.abort();
      const i = e.onCancellationRequested(() => n.abort());
      try {
        await zg(this._localExecRules, n.signal);
      } finally {
        i.dispose();
      }
      return Array.from(this._providerRulesCache.values());
    } finally {
      clearTimeout(t);
    }
  }
  reportProviderRulesWaitStillPending(e) {
    const t = !!this.workbenchEnvironmentService.remoteAuthority;
    Jm(new Error("Cursor rules provider wait still pending"), {
      captureContext: {
        tags: {
          client_error_type: "rules_provider_wait_slow",
          is_remote: String(t),
          had_cancellation_token: String(e)
        },
        extra: {
          phase: "provider_push_wait",
          threshold_ms: vbm,
          rule_count: this._providerRulesCache.size
        }
      }
    });
  }
  registerCursorRulesProvider(e) {
    return this._cursorRulesProvider.set(e), en(() => {
      this._cursorRulesProvider.clear();
    });
  }
};
ofa = re([C(0, Mi), C(1, ei), C(2, hn), C(3, AZ), C(4, wt), C(5, _n), C(6, Xs), C(7, zr), C(8, ql), C(9, Wn), C(10, mL), C(11, nr), C(12, ec)], ofa), un(BR, ofa, 1), I1(), Wit(), Vw(), rrr(), eh(), Csr(), rl(), qit(), em(), Xn(), qZ(), ea(), I(), eo(), lc(), we(), Yy(), nt(), Mn(), Xn(), Vn();
var afa = Zu("aiGenerationRegistryService"),
  cfa = class extends Ee {
    constructor(e, t) {
      super(), this._storageService = e, this._logService = t, this.inprogressAIGenerations = this._register(new vv([])), this.streamingAbortControllers = new Map(), this.generationCache = new ug(50), this.GENERATIONS_STORAGE_KEY = "aiService.generations", this.loadGenerationsFromStorage();
      let n = [...this.inprogressAIGenerations.value];
      this._register(this.inprogressAIGenerations.event(i => {
        const r = i.map(s => s.generationUUID);
        for (const [s, o] of this.streamingAbortControllers) if (!r.includes(s)) {
          const a = n.find(l => l.generationUUID === s);
          a?.metadata?.type === "composer" && a?.metadata?.isNAL || o.abort(), this.streamingAbortControllers.delete(s);
        }
        n = [...i];
      })), this._register(this._storageService.onWillSaveState(() => {
        this.saveGenerationsToStorage();
      }));
    }
    getPastGenerations() {
      return Array.from(this.generationCache.values()).sort((e, t) => t.unixMs - e.unixMs);
    }
    clearGenerationCache() {
      this.generationCache.clear(), this._storageService.store(this.GENERATIONS_STORAGE_KEY, JSON.stringify([]), 1, 1);
    }
    registerNewGeneration(e) {
      this.streamingAbortControllers.size > 100 && (console.warn("There are more than 100 streaming abort controllers. This should not happen unless the user is starting a massive amount of generations in parallel. Clearing all of them."), this.streamingAbortControllers.clear());
      const t = e.generationUUID ?? zn(),
        n = new AbortController();
      this.streamingAbortControllers.set(t, n), this.inprogressAIGenerations.change([...this.inprogressAIGenerations.value, {
        generationUUID: t,
        metadata: e.metadata ?? {
          type: void 0
        },
        queuePositionResponse: void 0,
        rerunQuery: e.rerunQuery
      }]);
      const i = e.metadata !== void 0 && "textDescription" in e.metadata ? e.metadata.textDescription : void 0,
        r = 100 * 1024,
        s = i !== void 0 && i.length > r ? i.slice(0, r) : i;
      return this.generationCache.set(t, {
        unixMs: Date.now(),
        generationUUID: t,
        type: e.metadata?.type,
        textDescription: s
      }), this.saveGenerationsToStorage(), [t, n];
    }
    removeInprogressAIGeneration(e) {
      const t = this.inprogressAIGenerations.value.filter(n => n.generationUUID !== e);
      t.length !== this.inprogressAIGenerations.value.length && this.inprogressAIGenerations.change(t);
    }
    getGenerationMetadata(e) {
      return this.inprogressAIGenerations.value.find(n => n.generationUUID === e)?.metadata;
    }
    loadGenerationsFromStorage() {
      const e = this._storageService.get(this.GENERATIONS_STORAGE_KEY, 1, "[]");
      try {
        const t = JSON.parse(e);
        if (!Array.isArray(t)) throw new Error("Stored generation cache is not an array");
        t.forEach(n => this.generationCache.set(n.generationUUID, n));
      } catch (t) {
        this._logService.warn("[AIGenerationRegistryService] Failed to load generation cache; resetting it.", t), this.clearGenerationCache();
      }
    }
    saveGenerationsToStorage() {
      const e = Array.from(this.generationCache.values());
      this._storageService.store(this.GENERATIONS_STORAGE_KEY, JSON.stringify(e), 1, 1);
    }
  };
cfa = re([C(0, _n), C(1, Gn)], cfa), un(afa, cfa, 1, 1), I(), fm(), we(), Na(), em(), lT(), g7e(), Tp();