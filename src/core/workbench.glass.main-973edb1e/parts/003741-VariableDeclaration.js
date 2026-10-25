var aJb = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t),
  lJb = t => {
    throw TypeError(t);
  },
  eMx = (t, e, n) => {
    if (e != null) {
      typeof e != "object" && typeof e != "function" && lJb("Object expected");
      var i, r;
      n && (i = e[aJb("asyncDispose")]), i === void 0 && (i = e[aJb("dispose")], n && (r = i)), typeof i != "function" && lJb("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), t.push([n, i, e]);
    } else n && t.push([n]);
    return e;
  },
  tMx = (t, e, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
        return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
      },
      r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = t.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
        } catch (l) {
          r(l);
        }
        if (n) throw e;
      };
    return s();
  },
  nMx = class {
    constructor(t, e) {
      this.workspaceCollectionService = t, this.logService = e;
    }
    async routeCallback(t, e) {
      var n = [];
      try {
        const s = fUn(t);
        if (!s) return !1;
        const o = this.workspaceCollectionService.getMaterializedWorkspaceIdentifiers().find(u => u.id === s.owner.workspaceId);
        if (!o) return this.logService.trace("[GlassMcpOAuthCallbackRouter] No materialized workspace for MCP OAuth callback owner:", s.owner.workspaceId), !1;
        this.logService.trace("[GlassMcpOAuthCallbackRouter] Routing MCP OAuth callback to workspace:", s.owner.workspaceId, t.toString(!0));
        const l = eMx(n, await this.workspaceCollectionService.createWorkspaceReference(o, Oc.Uri | Oc.Mcp)).object;
        return await dg(l, J7c).handleURLByExtensionId(FVs, t, e);
      } catch (s) {
        var i = s,
          r = !0;
      } finally {
        tMx(n, i, r);
      }
    }
  };
function iMx(t, e) {
  return e8c.registerRouter(new nMx(t, e));
}
xc(), dEe(), gv(), E(), Ve(), Un(), kt(), S6s(), ul(), i1(), oS(), gv(), Rs(), bs(), Bh(), dEe(), _I(), ire(), fu();
var cJb = gl("glassStartupHandoffService"),
  ccu = class extends at {
    constructor(t, e, n, i, r, s, o, a) {
      super(), this._environmentService = t, this._storageService = e, this._experimentService = n, this._cursorAuthenticationService = i, this._agentRepositoryService = r, this._glassActiveAgentService = s, this._glassActiveWorkspaceService = o, this._glassWorkspacesService = a;
      const l = this._environmentService.glassLaunchIntent;
      if (!this._environmentService.isGlass) return;
      if (!l) {
        this._applyStartOnNewChat();
        return;
      }
      if (!this._isLaunchSnapshotOwnedByCurrentUser(l)) return;
      const c = cgC(l);
      if (!c.isCloudIdeAgent) {
        const d = hgC(c);
        this._glassActiveAgentService.setActiveAgentId(d);
      }
      const u = c.workspaceIdentifier;
      u && (this._glassActiveWorkspaceService.setPreferredWorkspaceIdentifier(u), this._seedEmptyStateDraftFromHandoff(u)), this._runBootstrap(c);
    }
    _applyStartOnNewChat() {
      if (!this._environmentService.isInitialStartup || this._environmentService.wasRestarted) return;
      const t = this._glassActiveAgentService.getActiveAgentId();
      t === void 0 || t === uh || this._glassActiveAgentService.clearActiveAgentForStartup();
    }
    _isLaunchSnapshotOwnedByCurrentUser(t) {
      if (typeof t.ownerAuthId != "string" || t.ownerAuthId.trim() === "") return !1;
      const e = this._storageService.get(cpc, qo.APPLICATION);
      return (e ? this._cursorAuthenticationService.getAuthIdFromToken(e) : void 0) === t.ownerAuthId;
    }
    async _runBootstrap(t) {
      await this._agentRepositoryService.whenLocalAgentScanComplete, this._applyIdeWorkspaceHandoff(t);
    }
    _seedEmptyStateDraftFromHandoff(t) {
      this._experimentService.checkFeatureGate("glass_remember_new_agent_environment_selection", {
        disableExposureLog: !0
      }) && this._agentRepositoryService.updateDraftHeader(uh, {
        type: "existing",
        environment: t
      });
    }
    _applyIdeWorkspaceHandoff(t) {
      sQv(t, {
        setPreferredWorkspaceIdentifier: e => this._glassActiveWorkspaceService.setPreferredWorkspaceIdentifier(e),
        addWorkspaceProject: e => this._glassWorkspacesService.addProject({
          type: "workspace",
          id: `workspace:${e.id}`,
          workspaceIdentifier: e,
          name: RF(e),
          remoteAuthority: hKt(e)
        })
      });
    }
  };
ccu = Ae([F(0, jC), F(1, Vu), F(2, Pr), F(3, ts), F(4, oa), F(5, Jp), F(6, $me), F(7, LP)], ccu), Cn(cJb, ccu, 0, 1), h7i(), E(), Gd(), qt(), Ve(), hu(), Yi(), Sn(), vv(), kt(), sa(), vT(), tKt(), jc();
var ucu = class extends at {
  constructor(t, e) {
    super(), this.aiService = t, this.capabilities = stt.Readonly + stt.FileReadWrite, this.onDidChangeCapabilities = sn.None, this._onDidChangeFile = this._register(new Ze()), this.onDidChangeFile = this._onDidChangeFile.event, this._watchCounts = new od(), this._register(e.onDidCompleteCloudAgentEdit(n => this._onDidCompleteCloudAgentEdit(n)));
  }
  _onDidCompleteCloudAgentEdit({
    agentId: t,
    path: e
  }) {
    const n = [];
    for (const i of this._watchCounts.keys()) izk(i, t, e) && n.push({
      type: hz.UPDATED,
      resource: i
    });
    n.length > 0 && this._onDidChangeFile.fire(n);
  }
  async _read(t) {
    const e = Rxi(t);
    if (e === void 0) throw cW("Invalid cursor-worker URI", sk.FileNotFound);
    try {
      return (await (await this.aiService.backgroundComposerClient()).readBinaryFile({
        bcId: t.authority,
        path: e
      })).content;
    } catch (n) {
      throw rMx(n);
    }
  }
  async stat(t) {
    const e = await this._read(t),
      n = Date.now();
    return {
      type: R6.File,
      ctime: n,
      mtime: n,
      size: e.byteLength,
      permissions: rtt.Readonly
    };
  }
  async readFile(t) {
    return this._read(t);
  }
  watch(t) {
    return this._watchCounts.set(t, (this._watchCounts.get(t) ?? 0) + 1), On(() => {
      const e = (this._watchCounts.get(t) ?? 1) - 1;
      e > 0 ? this._watchCounts.set(t, e) : this._watchCounts.delete(t);
    });
  }
  async readdir() {
    return [];
  }
  async mkdir() {
    throw Pno();
  }
  async delete() {
    throw Pno();
  }
  async rename() {
    throw Pno();
  }
  async writeFile() {
    throw Pno();
  }
};
ucu = Ae([F(0, Ql), F(1, BC)], ucu);
function Pno() {
  return cW("cursor-worker files are read-only", sk.NoPermissions);
}
function rMx(t) {
  const e = Ts.from(t).code;
  return e === tr.NotFound || e === tr.InvalidArgument ? cW("File not found", sk.FileNotFound) : e === tr.PermissionDenied || e === tr.Unauthenticated ? cW("Not authorized to read this file", sk.NoPermissions) : cW(Ts.from(t).message, sk.Unavailable);
}
var dcu = class extends at {
  constructor(t, e) {
    super();
    const n = st.from({
      scheme: Mt.cursorWorker,
      path: "/"
    });
    if (t.hasProvider(n)) return;
    const i = this._register(e.createInstance(ucu));
    this._register(t.registerProvider(Mt.cursorWorker, i));
  }
};
dcu = Ae([F(0, a_), F(1, _n)], dcu);
function sMx(t) {
  t.registerWorkbenchContribution2.bind(t)(void 0, dcu, Ho.AfterRestored);
}
sMx(m9t.INSTANCE), E(), Ve(), Ss(), IR(), Dp();
var Mno = class extends at {
  constructor(t, e) {
    super(), this._analyticsService = e, this._reportedCommandIds = new Set(), this._register(t.onDidExecuteCommand(({
      commandId: n
    }) => this._trackCommand(n)));
  }
  _trackCommand(t) {
    this._reportedCommandIds.has(t) || !DTe.has(t) || (this._reportedCommandIds.add(t), this._analyticsService.trackEvent("feature_usage.glass_command_used", {
      commandId: t
    }));
  }
};
Mno.ID = "workbench.contrib.glassCommandUsageTelemetry", Mno = Ae([F(0, iu), F(1, Zr)], Mno), E(), _I(), bi(), Ve(), M0(), Ss(), id(), E(), ba();
var oMx = "__redacted__";
function aMx(t) {
  const e = t.indexOf(":");
  return e === -1 ? t : t.slice(0, e);
}
function lMx(t) {
  const e = t.extensionId.value.toLowerCase(),
    n = cMx(e),
    i = uMx.has(e),
    r = aMx(t.activationReason.activationEvent);
  return {
    extensionId: n ? e : oMx,
    extensionIdRedacted: !n,
    activationCategory: r,
    startup: t.activationReason.startup,
    isLanguageFeatureExtension: i,
    workspaceLspEnabled: t.workspaceLspEnabled,
    glassWorkspaceRole: t.glassWorkspaceRole ?? "unknown",
    workspaceLocation: t.workspaceLocation,
    codeLoadingTimeMs: t.codeLoadingTime,
    activateCallTimeMs: t.activateCallTime
  };
}
function cMx(t) {
  const e = t.toLowerCase();
  return e.startsWith("vscode.") || dMx.has(e);
}
var uMx = new Set(_0r.map(t => t.toLowerCase())),
  dMx = new Set([...NTd, ...Dbt, ..._0r].map(t => t.toLowerCase()));
mm(), L9s();
var Dno = class extends at {
  constructor(t, e, n, i) {
    super(), this._extensionService = t, this._analyticsService = e, this._environmentService = n, this._workspaceLspService = i, this._emittedExtensionIds = new Set(), this._register(this._extensionService.onDidChangeExtensionsStatus(r => {
      for (const s of r) this._trackActivationIfNeeded(s);
    })), this._scanExistingActivations();
  }
  _scanExistingActivations() {
    for (const t of Object.keys(this._extensionService.getExtensionsStatus())) this._trackActivationIfNeeded(new am(t));
  }
  _trackActivationIfNeeded(t) {
    const e = t.value,
      n = this._extensionService.getExtensionsStatus()[e]?.activationTimes;
    if (!n) {
      this._emittedExtensionIds.delete(e);
      return;
    }
    if (!this._emittedExtensionIds.has(e)) {
      this._emittedExtensionIds.add(e);
      try {
        this._analyticsService.trackEvent("glass.extension.activated", lMx({
          extensionId: t,
          activationReason: n.activationReason,
          codeLoadingTime: n.codeLoadingTime,
          activateCallTime: n.activateCallTime,
          glassWorkspaceRole: this._environmentService.glassWorkspaceRole,
          workspaceLspEnabled: this._workspaceLspService.isEnabled(),
          workspaceLocation: hMx({
            remoteAuthority: this._environmentService.remoteAuthority,
            isCursorWorktreeAgentWorkspace: this._environmentService.isGlassCursorWorktreeAgentWorkspace
          })
        }));
      } catch (i) {
        Sr(i);
      }
    }
  }
};
Dno.ID = "workbench.contrib.glassExtensionActivationTelemetry", Dno = Ae([F(0, nd), F(1, Zr), F(2, jC), F(3, dnn)], Dno);
function hMx({
  remoteAuthority: t,
  isCursorWorktreeAgentWorkspace: e
}) {
  const n = c_(t);
  return n.type === "background-agent" ? "cloud" : e ? "worktree" : n.type;
}
E(), sa(), E(), _i(), Ve(), Un(), kt(), E(), Ve();
var iWn = "other",
  JJi;
function pMx(t) {
  return JJi = t, On(() => {
    JJi === t && (JJi = void 0);
  });
}
function hcu() {
  if (JJi === void 0) return iWn;
  try {
    return JJi();
  } catch {
    return iWn;
  }
}
ul(), gv(), E(), Fb();
function mMx(t) {
  const {
    activeAgentId: e,
    getHeader: n
  } = t;
  if (e === void 0) return "other";
  const i = n(e);
  if (i === void 0) return "agent_chat";
  const r = i.subagentParentId,
    s = r !== void 0 && r.length > 0 ? n(r) : void 0;
  return xOi({
    header: i,
    parentHeader: s
  }) ? "project_chat" : "agent_chat";
}
var uJb = gl("glassActivePerfSurfaceService"),
  pcu = class extends at {
    constructor(t, e) {
      super(), this._register(pMx(() => ws(() => mMx({
        activeAgentId: t.getActiveAgentId(),
        getHeader: n => e.getAgentHeader(n)
      }))));
    }
  };
pcu = Ae([F(0, Jp), F(1, oa)], pcu), Cn(uJb, pcu, 1, 1);
var mcu = class {
  constructor(t) {}
};
mcu = Ae([F(0, uJb)], mcu), Wo("glass.activePerfSurface", mcu, Ho.Eventually), E(), Xn(), Ve(), sa(), Lk(), _J(), ul(), vT(), _I(), HX(), E(), Sn();
var fMx = 6,
  gMx = 200,
  vMx = 2e3,
  _Mx = ["_store", "_toDispose", "_listeners", "_deliveryQueue", "_subscriptions"];
function bMx(t) {
  return "value" in t && typeof t.onChange == "function";
}
function Nno(t) {
  if (Array.isArray(t)) return `Array(${t.length})`;
  const e = Object.getPrototypeOf(t)?.constructor?.name;
  return typeof e == "string" && e.length > 0 ? e : "Object";
}
function yMx(t) {
  return t instanceof Error ? t.message : String(t);
}
function dJb(t, e) {
  let n = "...";
  for (; n in t;) n += ".";
  t[n] = e;
}
function SMx(t, e) {
  const n = [],
    i = new Set(),
    r = o => {
      e.has(o) || i.has(o) || (i.add(o), n.push(o));
    };
  for (const o of Object.keys(t)) r(o);
  let s = Object.getPrototypeOf(t);
  for (; s !== null && s !== Object.prototype;) {
    for (const [o, a] of Object.entries(Object.getOwnPropertyDescriptors(s))) typeof a.get == "function" && r(o);
    s = Object.getPrototypeOf(s);
  }
  return n;
}
function hJb(t, e = {}) {
  const n = e.depth ?? fMx,
    i = e.maxEntries ?? gMx,
    r = e.maxStringLength ?? vMx,
    s = new Set([..._Mx, ...(e.skip ?? [])]),
    o = new Set();
  function a(h, p) {
    try {
      return h[p];
    } catch (f) {
      return `[threw ${yMx(f)}]`;
    }
  }
  function l(h, p, f) {
    const g = [];
    if (i > 0) {
      for (const _ of h) if (g.push(d(_, f - 1)), g.length >= i) break;
    }
    return p > i && g.push(`... ${p - i} more`), g;
  }
  function c(h, p) {
    const f = [];
    if (i > 0) {
      for (const b of h.entries()) if (f.push(b), f.length >= i) break;
    }
    const g = h.size - f.length;
    if (f.some(([b]) => typeof b != "string")) {
      const b = f.map(([y, S]) => [d(y, p - 1), d(S, p - 1)]);
      return g > 0 && b.push(`... ${g} more`), b;
    }
    const _ = {};
    for (const [b, y] of f) _[b] = d(y, p - 1);
    return g > 0 && dJb(_, `${g} more`), _;
  }
  function u(h, p) {
    const f = {},
      g = Nno(h);
    g !== "Object" && (f["[class]"] = g);
    const _ = SMx(h, s);
    for (const b of _.slice(0, i)) f[b] = d(a(h, b), p - 1);
    return _.length > i && dJb(f, `${_.length - i} more keys`), f;
  }
  function d(h, p) {
    switch (typeof h) {
      case "string":
        return h.length > r ? `${h.slice(0, r)} ... (${h.length} chars)` : h;
      case "function":
        return `[Function ${h.name || "anonymous"}]`;
      case "bigint":
        return `${h.toString()}n`;
      case "symbol":
        return h.toString();
      case "number":
      case "boolean":
      case "undefined":
        return h;
    }
    if (h === null) return null;
    const f = h;
    if (o.has(f)) return `[Circular ${Nno(f)}]`;
    if (f instanceof Date) return f.toISOString();
    if (f instanceof RegExp || f instanceof Error) return String(f);
    if (ArrayBuffer.isView(f)) return `[${Nno(f)} ${f.byteLength} bytes]`;
    if (st.isUri(f)) return st.revive(f).toString();
    if (bMx(f)) {
      o.add(f);
      try {
        return d(a(f, "value"), p);
      } finally {
        o.delete(f);
      }
    }
    if (p <= 0) return `[${Nno(f)}]`;
    o.add(f);
    try {
      return Array.isArray(f) ? l(f, f.length, p) : f instanceof Set ? l(f, f.size, p) : f instanceof Map ? c(f, p) : u(f, p);
    } finally {
      o.delete(f);
    }
  }
  return d(t, n);
}
Fb(), KAt();
var kMx = 8;
function pJb(t) {
  const e = t.agents.value.filter(jf);
  return aTs(e, "updated").sort((n, i) => Number(n.isArchived.value) - Number(i.isArchived.value));
}
function mJb(t, e, n) {
  const i = e.source === "cloud" ? n?.getProjectWorkerMembership(e.id) : void 0,
    r = e.conversationState.value,
    s = ROi({
      conversationState: r,
      subagentComposerIds: void 0,
      additionalAgentIds: [...dTs(r), ...(i?.workerIds ?? [])]
    }),
    {
      headers: o
    } = MWg(t.agents.value, s, d => t.getAgentHeader(d)),
    a = AOi(o, e.id, new Set(s)),
    l = new Set(a.map(d => d.id)),
    c = [],
    u = [];
  for (const d of s) l.has(d) || (t.getAgentHeader(d) === void 0 ? c.push(d) : u.push(d));
  return {
    headers: a,
    knownSubagentCount: l.size + c.length + u.length,
    unresolvedSubagentIds: c,
    excludedSubagentIds: u,
    workerMembership: i
  };
}
function fJb(t, e, n) {
  const i = mJb(t, e, n);
  return {
    id: e.id,
    name: e.name.value,
    source: e.source,
    isArchived: e.isArchived.value,
    subagentCount: i.knownSubagentCount,
    hydratedSubagentCount: i.headers.length,
    unresolvedSubagentIds: i.unresolvedSubagentIds,
    excludedSubagentIds: i.excludedSubagentIds,
    subagents: i.headers,
    workerMembership: i.workerMembership,
    header: e
  };
}
function gJb(t, e) {
  const n = e.trim(),
    i = t.filter(o => o.id === n);
  if (i.length > 0) return i;
  const r = n.toLowerCase(),
    s = t.filter(o => o.name.value.trim().toLowerCase() === r);
  return s.length > 0 ? s : t.filter(o => o.name.value.toLowerCase().includes(r));
}
var fcu = 20;
function wMx(t, e) {
  if (t.length === 0) return new Error(`No Glass projects exist in this window. "${e}" matched nothing.`);
  const n = t.slice(0, fcu).map(r => `"${r.name.value}"`).join(", "),
    i = t.length > fcu ? `, and ${t.length - fcu} more` : "";
  return new Error(`No Glass project matches "${e}". Projects: ${n}${i}`);
}
function vJb(t, e, n, i) {
  const r = pJb(t);
  if (typeof e != "string") return hJb(r.map(a => fJb(t, a, i)), e);
  const s = gJb(r, e);
  if (s.length === 0) throw wMx(r, e);
  const o = s.map(a => fJb(t, a, i));
  return hJb(o.length === 1 ? o[0] : o, n);
}
function CMx(t, e, n) {
  const i = pJb(t),
    r = e === void 0 ? i : gJb(i, e),
    s = new Set();
  for (const o of r) for (const a of mJb(t, o, n).unresolvedSubagentIds) s.add(a);
  return [...s];
}
async function TMx(t, e, n, i) {
  const s = CMx(t, typeof e == "string" ? e : void 0, i);
  if (s.length > 0) {
    const o = new Rx(kMx);
    try {
      await Promise.all(s.map(a => o.queue(() => t.ensureLoadableCloudSubagent(a).catch(() => {}))));
    } finally {
      o.dispose();
    }
  }
  return vJb(t, e, n, i);
}
var eer = class extends at {
  constructor(t, e, n, i, r) {
    super();
    const s = n.cachedServerConfig?.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
    e.isBuilt && !e.isExtensionDevelopment && !s || (this._register(t.register("projects", (a, l) => (typeof a == "string" ? l : a)?.hydrate === !0 ? TMx(i, a, l, r) : vJb(i, a, l, r))), this._register(t.register("cloudStreams", () => {
      const a = r.getCloudStreamDiagnostics();
      return {
        ...a,
        headerOnly: a.headerOnlyIds.length
      };
    })));
  }
};
eer.ID = "glass.agentModelDevTools", eer = Ae([F(0, KB), F(1, jC), F(2, Fy), F(3, oa), F(4, BC)], eer), Wo(eer.ID, eer, Ho.Eventually), E(), Lu(), qn(), Ns(), Xn(), mp(), Ve(), wu(), qx(), sa(), xV(), Hl(), iS(), t7(), rle(), N2n(), zhs(), ul(), Cu(), fu(), E(), _a(), mp();
var EMx = 7200 * 1e3;
function gcu(t, e) {
  return !(t.source !== "local" || wc(t.agentId) || t.unfinishedRunAt === void 0 || t.isArchived || t.status === "needs_attention" || e - t.unfinishedRunAt > EMx);
}
function _Jb(t) {
  return !!t.subagentParentId?.trim() && t.subagentTypeName !== tI;
}
function bJb(t) {
  return yJb(t).filter(e => !_Jb(e)).map(e => e.agentId);
}
function IMx(t) {
  const e = new Map(t.candidates.map(n => [n.agentId, n]));
  return yJb(t).flatMap(n => {
    const i = n.subagentParentId?.trim();
    return !i || !_Jb(n) ? [] : e.get(i)?.subagentParentId?.trim() ? [] : [{
      agentId: n.agentId,
      parentId: i
    }];
  });
}
function yJb(t) {
  const e = [];
  for (const n of t.candidates) gcu(n, t.nowMs) && e.push(n);
  return e.sort((n, i) => i.unfinishedRunAt - n.unfinishedRunAt);
}
WO();
var vcu = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this._storageService = t, this._agentRepositoryService = e, this._localAgentStorageService = n, this._logService = i, this._composerDataService = r, this._composerEventService = s, this._disposed = !1, this._retained = new Map(), this._preloadedChildrenByParent = new Map(), this._register(On(() => {
      this._disposed = !0;
      const o = [...this._retained.keys()];
      for (const a of this._retained.values()) a.dispose();
      this._retained.clear(), this._preloadedChildrenByParent.clear(), o.length > 0 && this._localAgentStorageService.releaseAgentsForAutoContinue(o, fD(Ut));
    })), Lh(this._storageService, "glassAutoContinueInterruptedAgents") && this._continueInterruptedAgents().catch(o => {
      this._disposed || this._logService.warn("[glass-auto-continue] Failed to run startup pass", o);
    });
  }
  async _continueInterruptedAgents() {
    if (await this._agentRepositoryService.whenLocalAgentScanComplete, this._disposed) return;
    const t = this._agentRepositoryService.agents.value.map(i => ({
        agentId: i.id,
        unfinishedRunAt: i.unfinishedRunAt,
        isArchived: i.isArchived.value,
        subagentParentId: i.subagentParentId?.trim() || void 0,
        subagentTypeName: i.subagentTypeName,
        status: i.status.value,
        source: i.source
      })),
      e = Date.now(),
      n = fD(Ut);
    try {
      try {
        await this._prepareInterruptedSubagents(t, e, n);
      } catch (s) {
        this._disposed || this._logService.warn("[glass-auto-continue] Failed to prepare interrupted subagents", s);
      }
      if (this._disposed) return;
      const i = bJb({
        candidates: t,
        nowMs: e
      });
      let r = 0;
      for (const s of i) {
        if (this._disposed) return;
        (await this._continueParentAgent(s, n)) && r++;
      }
      this._disposed || this._logService.info(`[glass-auto-continue] Continued ${r} interrupted agents`);
    } finally {
      this._disposed && (await this._releaseAllRetained(n));
    }
  }
  async _continueParentAgent(t, e) {
    const n = this._retained.get(t) ?? (await this._retain(t, e));
    if (!n) return await this._releasePreloadedChildren(t, e), !1;
    const i = this._unattendedStartSkipReason(n);
    if (i) return this._logSkip("agent", t, i), await this._releaseParentAndPreloadedChildren(t, e), !1;
    try {
      return await n.resume(), this._preloadedChildrenByParent.delete(t), !0;
    } catch (r) {
      return await this._releaseParentAndPreloadedChildren(t, e), this._logService.warn(`[glass-auto-continue] Failed to continue interrupted agent ${t}`, r), !1;
    }
  }
  async _prepareInterruptedSubagents(t, e, n) {
    const i = bJb({
        candidates: t,
        nowMs: e
      }),
      r = new Map(t.map(u => [u.agentId, u])),
      s = new Map();
    for (const u of IMx({
      candidates: t,
      nowMs: e
    })) s.set(u.agentId, u);
    for (const u of i) {
      if (this._disposed) return;
      const d = await this._retain(u, n);
      if (d) for (const h of this._linkedChildIds(d)) s.has(h) || r.has(h) || s.set(h, {
        agentId: h,
        parentId: u
      });
    }
    const o = new Set(i);
    let a = 0,
      l = 0;
    const c = new Set();
    try {
      for (const u of s.values()) {
        if (this._disposed) return;
        try {
          const d = await this._prepareOneInterruptedSubagent(u, n, {
            nowMs: e,
            scanCandidate: r.get(u.agentId),
            parentWillResume: o.has(u.parentId)
          });
          if (d === "recovered-background") a++, c.add(u.parentId);else if (d === "preloaded") {
            l++;
            const h = this._preloadedChildrenByParent.get(u.parentId) ?? new Set();
            this._preloadedChildrenByParent.set(u.parentId, h), h.add(u.agentId);
          }
        } catch (d) {
          this._logService.warn(`[glass-auto-continue] Failed to prepare interrupted subagent ${u.agentId}`, d), await this._release(u.agentId, n);
        }
      }
    } finally {
      if (!this._disposed) for (const u of new Set([...s.values()].map(d => d.parentId))) this._retained.has(u) && !o.has(u) && !c.has(u) && (await this._release(u, n));
    }
    this._disposed || this._logService.info(`[glass-auto-continue] Recovered ${a} background subagents and preloaded ${l} for parent replay`);
  }
  async _prepareOneInterruptedSubagent(t, e, n) {
    const {
      agentId: i,
      parentId: r
    } = t;
    if (!(await this._retain(r, e))) return this._logService.info(`[glass-auto-continue] Skipped interrupted subagent ${i}: parent ${r} could not be retained`), "skipped";
    if (this._disposed) return "skipped";
    const o = await this._retain(i, e);
    if (!o) return this._logService.info(`[glass-auto-continue] Skipped interrupted subagent ${i}: could not retain claim`), "skipped";
    const a = this._interruptionSkipReason(o, n.scanCandidate, n.nowMs);
    if (a) return this._logSkip("subagent", i, a), await this._release(i, e), "skipped";
    const l = this._unattendedStartSkipReason(o);
    if (l) return this._logSkip("subagent", i, l), await this._release(i, e), "skipped";
    const c = await this._recoverRetainedBackgroundSubagent(o, r);
    return c.outcome === "recovered" ? "recovered-background" : c.outcome === "not-backgrounded" ? n.parentWillResume ? "preloaded" : (this._logSkip("subagent", i, "parent will not resume"), await this._release(i, e), "skipped") : (this._logSkip("subagent", i, c.reason), await this._release(i, e), "skipped");
  }
  _interruptionSkipReason(t, e, n) {
    if (e !== void 0) return gcu(e, n) ? void 0 : "not eligible";
    const i = t.composerDataHandle.data,
      r = {
        agentId: i.composerId,
        unfinishedRunAt: i.unfinishedRunAt,
        isArchived: i.isArchived === !0,
        subagentParentId: i.subagentInfo?.parentComposerId?.trim() || void 0,
        subagentTypeName: i.subagentInfo?.subagentTypeName,
        status: i.hasBlockingPendingActions === !0 || i.hasPendingPlan === !0 ? "needs_attention" : "done",
        source: t.header.source
      };
    if (!gcu(r, n)) return i.unfinishedRunAt === void 0 ? "no interruption marker" : "not eligible";
  }
  _linkedChildIds(t) {
    const e = new Set();
    for (const n of t.composerDataHandle.data.subagentComposerIds ?? []) {
      const i = n.trim();
      i && e.add(i);
    }
    return [...e];
  }
  async _recoverRetainedBackgroundSubagent(t, e) {
    const n = t.composerDataHandle,
      i = n.data.composerId,
      r = this._agentWorkspaceServices(t);
    if (!r) return {
      outcome: "skipped",
      reason: "no workspace"
    };
    const {
      composerChatService: s,
      subagentComposerService: o
    } = r;
    if (o.isRunningInBackground({
      composerId: i
    })) return {
      outcome: "skipped",
      reason: "already running"
    };
    if (wc(i)) return {
      outcome: "skipped",
      reason: "cloud agent"
    };
    const a = n.data.subagentInfo?.parentComposerId?.trim() || void 0,
      l = n.data.subagentInfo?.toolCallId?.trim() || void 0;
    if (!a || !l) return {
      outcome: "skipped",
      reason: "no subagent info"
    };
    const c = await this._loadParentTaskBubble({
      parentId: e,
      toolCallId: l
    });
    if (!c || c.tool !== St.TASK_V2) return {
      outcome: "skipped",
      reason: "parent not found"
    };
    const u = WWk(c);
    if (u === "completion-already-recorded") return {
      outcome: "skipped",
      reason: "completion already recorded"
    };
    if (u === "not-backgrounded") return {
      outcome: "not-backgrounded"
    };
    const d = new AbortController();
    d.signal.addEventListener("abort", () => s.handleAbortChat(n, {
      abortReason: "user"
    }), {
      once: !0
    });
    const h = new df(),
      p = g => {
        h.isSettled || (f.dispose(), h.complete(g));
      },
      f = this._composerEventService.onDidFinishStreamChatForWorkspace(g => {
        if (g.composerId === i) {
          if (g.isCompleted) {
            p({
              success: !0,
              composerId: i,
              finalMessage: qhs(this._composerDataService.getLoadedConversation(n)),
              toolCallCount: 0
            });
            return;
          }
          if (g.isErrored) {
            p({
              success: !1,
              composerId: i,
              error: "Subagent failed after relaunch recovery",
              terminationReason: "error"
            });
            return;
          }
          g.isAborted && p({
            success: !1,
            composerId: i,
            error: "Subagent was aborted",
            terminationReason: "aborted"
          });
        }
      });
    this._register(On(() => f.dispose()));
    try {
      s.resumeChat(n);
    } catch (g) {
      return p({
        success: !1,
        composerId: i,
        error: `Failed to resume: ${g instanceof Error ? g.message : String(g)}`,
        terminationReason: "error"
      }), {
        outcome: "skipped",
        reason: "resume failed"
      };
    }
    return o.registerBackgroundPromise({
      composerId: i,
      promise: h.p,
      abortController: d,
      metadata: {
        parentComposerId: a,
        toolCallId: l
      }
    }), {
      outcome: "recovered"
    };
  }
  async _loadParentTaskBubble(t) {
    const e = this._retained.get(t.parentId);
    return !e || !e.workspaceFactory.workspace.value ? void 0 : (await this._composerDataService.getToolFormer(e.composerDataHandle)?.getHydratedBubbleByToolCallId(t.toolCallId))?.bubbleData;
  }
  async _retain(t, e) {
    const n = this._retained.get(t);
    if (n) return n;
    if ((await this._localAgentStorageService.claimAgentsForAutoContinue([t], e)).includes(t)) {
      if (this._disposed) {
        await this._releaseClaim(t, e);
        return;
      }
      try {
        const r = await this._agentRepositoryService.loadAgent(t);
        if (this._disposed || r.isDisposed) {
          r.dispose(), await this._releaseClaim(t, e);
          return;
        }
        if (!r.workspaceFactory.workspace.value) {
          r.dispose(), await this._releaseClaim(t, e), this._logService.info(`[glass-auto-continue] Skipped interrupted agent ${t}: no workspace`);
          return;
        }
        return this._retained.set(t, r), r;
      } catch (r) {
        await this._releaseClaim(t, e), this._logService.warn(`[glass-auto-continue] Failed to load interrupted agent ${t}`, r);
        return;
      }
    }
  }
  async _release(t, e) {
    const n = this._retained.get(t);
    n && (this._retained.delete(t), n.dispose()), await this._releaseClaim(t, e);
  }
  async _releasePreloadedChildren(t, e) {
    const n = this._preloadedChildrenByParent.get(t);
    if (n) {
      this._preloadedChildrenByParent.delete(t);
      for (const i of n) await this._release(i, e);
    }
  }
  async _releaseParentAndPreloadedChildren(t, e) {
    await this._releasePreloadedChildren(t, e), await this._release(t, e);
  }
  async _releaseAllRetained(t) {
    this._preloadedChildrenByParent.clear();
    for (const e of [...this._retained.keys()]) await this._release(e, t);
  }
  async _releaseClaim(t, e) {
    await this._localAgentStorageService.releaseAgentsForAutoContinue([t], e);
  }
  _unattendedStartSkipReason(t) {
    const e = t.workspaceFactory.workspace.value;
    if (!e) return "no workspace";
    const n = t9(e, FM);
    if (!t9(e, NM).isWorkspaceTrusted()) return "untrusted workspace";
    if (t.composerDataHandle.data.status !== "aborted" || n.getHasPendingQuestionnaireAwaitingInput(t.composerDataHandle)) return "blocking or not aborted";
  }
  _agentWorkspaceServices(t) {
    const e = t.workspaceFactory.workspace.value;
    if (e) return {
      composerChatService: t9(e, L0),
      subagentComposerService: t9(e, Zze)
    };
  }
  _logSkip(t, e, n) {
    this._logService.info(`[glass-auto-continue] Skipped interrupted ${t} ${e}: ${n}`);
  }
};
vcu = Ae([F(0, Vu), F(1, oa), F(2, $sn), F(3, Lc), F(4, no), F(5, Xb)], vcu), Wo("glass.autoContinueInterruptedAgentsContribution", vcu, Ho.Eventually), E(), Ve(), s0(), A_(), _I(), sa(), Lk(), _J(), IR();
var SJb = new Set(),
  kJb = new Pt(),
  wJb = new WeakSet();
function CJb(t) {
  SJb.has(t) || (SJb.add(t), kJb.add(Ir({
    id: `debug.${t}`,
    title: oaf(t),
    icon: "terminal",
    glassCategory: "Developer",
    keywords: ["debug", "console", "_console", t],
    f1: {
      when: ft.or(ch, Sm)
    },
    run: async e => {
      const n = e.get(jC),
        r = e.get(Fy).cachedServerConfig?.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
      if (n.isBuilt && !n.isExtensionDevelopment && !r) {
        console.warn(`[Debug] ${t} is not available in production builds for non-dev users.`);
        return;
      }
      const s = e.get(KB).getDebugFunctions().get(t);
      if (!s) {
        console.warn(`[Debug] ${t} is no longer registered.`);
        return;
      }
      try {
        const o = await Promise.resolve(s());
        o !== void 0 && console.log(`[Debug] ${t} result:`, o);
      } catch (o) {
        console.error(`[Debug] Error executing ${t}:`, o);
      }
    }
  })));
}
var _cu = class extends at {
  constructor(t) {
    if (super(), !wJb.has(t)) {
      wJb.add(t);
      for (const e of t.getDebugFunctions().keys()) CJb(e);
      kJb.add(t.onDidRegisterFunction(({
        name: e
      }) => {
        CJb(e);
      }));
    }
  }
};
_cu = Ae([F(0, KB)], _cu), Wo("glass.devConsoleCommands", _cu, Ho.Eventually), E(), sa(), E(), _i(), qn(), Ns(), Ve(), Un(), kt(), E();
var xMx = 256,
  TJb = 4,
  AMx = /^(.*?)\[src=(.*)\](.*)$/,
  RMx = /^[a-z][a-z0-9+.-]*:\/{0,2}/i;
function rWn(t) {
  if (!t) return t;
  let e = t;
  const n = t.match(AMx);
  if (n) {
    const [, i, r, s] = n,
      o = r.match(RMx);
    e = `${i}[src=${o ? o[0] : ""}\u2026]${s}`;
  } else if (t.includes("://")) try {
    const i = new URL(t),
      r = i.pathname.split("/").filter(a => a.length > 0),
      s = r.slice(-TJb),
      o = r.length > s.length ? "\u2026/" : "";
    e = `${i.protocol}//${o}${s.join("/")}`;
  } catch {
    e = t.split(/[\\/]+/).filter(r => r.length > 0).slice(-TJb).join("/");
  }
  return e.slice(0, xMx);
}
var Nfe = (t => (t.CLICK = "click", t.MOUSEDOWN = "mousedown", t.MOUSEUP = "mouseup", t.POINTER = "pointer", t.TOUCH = "touch", t.KEYDOWN = "keydown", t.KEYUP = "keyup", t.SCROLL = "scroll", t.LONG_ANIMATION_FRAME = "long-animation-frame", t))(Nfe || {}),
  Lfe = (t => (t.CLICK = "click", t.KEYPRESS = "keypress", t.OTHER = "other", t))(Lfe || {}),
  Lno = "cursor/debuggingCapture/start",
  Ono = "cursor/debuggingCapture/end";
E(), kt();
var _Ne = Qn("processService");
g_(), jB(), Hl(), cIt(), ul(), OM(), gv(), rp(), Rs(), bs();
var EJb = gl("glassFpsMonitorService"),
  sWn = "glass_fps_monitor_config",
  IJb = 30,
  xJb = 3,
  AJb = 60,
  PMx = 1200,
  MMx = 5,
  DMx = 50,
  RJb = 300;
function oWn(t, e) {
  return typeof t == "number" && t > 0 ? t : e;
}
function PJb(t, e) {
  return typeof t == "number" && Number.isFinite(t) ? Math.min(1, Math.max(0, t)) : e;
}
function MJb(t, e) {
  return t !== void 0 && t >= 0 ? t : e;
}
function aWn(t, e) {
  return typeof t == "number" && Number.isFinite(t) ? t : e;
}
function wQ(t) {
  return Number.isFinite(t) ? Math.round(t) : 0;
}
function NMx(t) {
  let e = 0,
    n = 0,
    i = 0,
    r = 0;
  for (const s of t) e += s.le33Count, n += s.from33To100Count, i += s.from100To250Count, r += s.gt250Count;
  return {
    le33Count: e,
    from33To100Count: n,
    from100To250Count: i,
    gt250Count: r
  };
}
function LMx(t) {
  const e = aWn(t.startTime, 0),
    n = Math.max(0, aWn(t.duration, 0));
  return {
    startTimeMs: e,
    endTimeMs: e + n,
    blockingDurationMs: Math.max(0, aWn(t.blockingDuration, 0)),
    scripts: (t.scripts ?? []).map(i => ({
      sourceURL: rWn(i.sourceURL ?? ""),
      sourceFunctionName: rWn(i.sourceFunctionName ?? ""),
      sourceCharPosition: aWn(i.sourceCharPosition, -1),
      durationMs: Math.max(0, aWn(i.duration, 0)),
      forcedStyleAndLayoutMs: Math.max(0, aWn(i.forcedStyleAndLayoutDuration, 0))
    }))
  };
}
function OMx(t, e, n, i) {
  const r = e - n;
  let s = 0;
  for (; s < t.length && t[s].endTimeMs < r;) s += 1;
  const o = t.length - s - i,
    a = s + Math.max(0, o);
  a > 0 && t.splice(0, a);
}