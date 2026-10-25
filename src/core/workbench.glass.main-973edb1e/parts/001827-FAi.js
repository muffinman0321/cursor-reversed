function FAi(t) {
  const e = ZZk(t.mcpService, t.serverIdentifier, t.location);
  return e ? (t.analyticsService.trackEvent(t.eventName, e), !0) : !1;
}
var yxf = L({
  "mcpAuthAnalytics.js"() {
    "use strict";

    E(), I2();
  }
});
function JZk(t, e, n, i) {
  Ok(t, "info", "[MCP UI] Opening authorization URL", void 0, {
    subkey: "oauth_ui_open",
    source: e,
    identifier: n,
    hasAuthorizationUrl: String(!!i)
  });
}
var eJk = L({
  "mcpUiOpenLogging.js"() {
    "use strict";

    E(), sKt();
  }
});
async function BAi(t) {
  const {
    serverIdentifier: e,
    mcpService: n,
    metricsService: i,
    metricsSource: r,
    onStateUpdate: s,
    timeoutMs: o = Sxf,
    authTimeoutMs: a = kxf
  } = t;
  i.increment({
    stat: "mcp.login_click",
    tags: {
      source: r
    }
  }), s({
    phase: "connecting"
  });
  const l = n.allServers().find(d => d.identifier === e || d.name === e),
    c = {
      ...t,
      timeoutMs: o,
      authTimeoutMs: a
    };
  try {
    await n.clearServerOAuthState(e, "authenticate", l, {
      notifySharedStateChange: !1
    });
  } catch (d) {
    const h = `Failed to clear OAuth state: ${Cus(d)}`;
    return s({
      phase: "error",
      error: h
    }), {
      success: !1,
      error: h,
      failureKind: "error"
    };
  }
  const u = tJk(c);
  try {
    n.updateServerStatus(e, {
      type: "initializing"
    }), await n.reloadClient(e, "authenticate");
    const d = n.statusCache()[e];
    d && u.handleStatus(d);
  } catch (d) {
    u.dispose();
    const h = `Failed to reload MCP server: ${Cus(d)}`;
    return s({
      phase: "error",
      error: h
    }), {
      success: !1,
      error: h,
      failureKind: "error"
    };
  }
  return u.promise;
}
function tJk(t) {
  const {
    serverIdentifier: e,
    mcpService: n,
    openerService: i,
    analyticsService: r,
    structuredLogService: s,
    analyticsLocation: o,
    logSource: a,
    onStateUpdate: l,
    isRejected: c,
    abortSignal: u,
    timeoutMs: d,
    authTimeoutMs: h
  } = t;
  let p = !1,
    f = !1,
    g = !1,
    _,
    b,
    y,
    S;
  const k = new Promise(P => {
      S = P;
    }),
    w = () => {
      y?.dispose(), _ && clearTimeout(_), b && Ut.clearInterval(b), u?.removeEventListener("abort", I);
    },
    T = (P, M) => {
      p || (p = !0, w(), M && l(M), S(P));
    },
    I = () => {
      T({
        success: !1,
        error: "Authentication cancelled",
        failureKind: "cancelled"
      }, {
        phase: "cancelled",
        reason: "Authentication cancelled"
      });
    },
    A = P => {
      if (!p) if (P.type === "needsAuth" && !f) {
        g = !0;
        const M = nJk(P);
        M && (f = !0, l({
          phase: "waitingForAuth"
        }), _ && clearTimeout(_), _ = setTimeout(() => {
          T({
            success: !1,
            error: `Authentication timed out after ${wus(h)}`,
            failureKind: "authTimeout"
          }, {
            phase: "cancelled",
            reason: `Authentication timed out after ${wus(h)}`
          });
        }, h), JZk(s, a, e, M), FAi({
          analyticsService: r,
          mcpService: n,
          serverIdentifier: e,
          eventName: "marketplace.plugin_auth_started",
          location: o
        }), i.open(M, {
          openExternal: !0,
          skipValidation: !0
        }).then(void 0, N => {
          T({
            success: !1,
            error: `Failed to open authorization URL: ${Cus(N)}`,
            failureKind: "error"
          }, {
            phase: "error",
            error: `Failed to open authorization URL: ${Cus(N)}`
          });
        }));
      } else if (P.type === "initializing") g = !0, f && l({
        phase: "exchangingToken"
      });else if (P.type === "connected" || P.type === "degraded") g = !0, f && FAi({
        analyticsService: r,
        mcpService: n,
        serverIdentifier: e,
        eventName: "marketplace.plugin_auth_succeeded",
        location: o
      }), T({
        success: !0
      }, {
        phase: "connected"
      });else if (P.type === "error") {
        g = !0;
        const M = iJk(P);
        f && T({
          success: !1,
          error: M,
          failureKind: "error"
        }, {
          phase: "error",
          error: M
        });
      } else P.type === "disconnected" && g && T({
        success: !1,
        error: "Server disconnected",
        failureKind: "error"
      }, {
        phase: "error",
        error: "Server disconnected"
      });
    };
  return y = n.onDidChangeServerStatus(({
    identifier: P,
    status: M
  }) => {
    P === e && A(M);
  }), c && (b = Ut.setInterval(() => {
    c() && T({
      success: !1,
      error: "User rejected MCP authentication",
      failureKind: "cancelled"
    }, {
      phase: "cancelled",
      reason: "User rejected MCP authentication"
    });
  }, wxf)), u?.aborted ? (I(), {
    promise: k,
    dispose: w,
    handleStatus: A
  }) : (u?.addEventListener("abort", I, {
    once: !0
  }), _ = setTimeout(() => {
    T({
      success: !1,
      error: `Server did not respond within ${wus(d)}`,
      failureKind: "timeout"
    }, {
      phase: "cancelled",
      reason: `Server did not respond within ${wus(d)}`
    });
  }, d), {
    promise: k,
    dispose: w,
    handleStatus: A
  });
}
function nJk(t) {
  if (t.type === "needsAuth") return t.authorizationUrl || void 0;
}
function iJk(t) {
  return t.type !== "error" ? "Unknown error" : t.error || "Unknown error";
}
function wus(t) {
  const e = Math.max(1, Math.ceil(t / 1e3));
  if (e % 60 === 0) {
    const n = e / 60;
    return `${n} ${n === 1 ? "minute" : "minutes"}`;
  }
  return `${e} ${e === 1 ? "second" : "seconds"}`;
}
function Cus(t) {
  return t instanceof Error ? t.message : String(t);
}
var Sxf,
  kxf,
  wxf,
  UAi = L({
    "mcpConnectFlow.js"() {
      "use strict";

      E(), Ns(), yxf(), eJk(), Sxf = 3e4, kxf = 12e4, wxf = 200;
    }
  });
function _fl(t) {
  return Cxf[t];
}
function rJk(t) {
  return t === 0 ? "zero" : t <= 10 ? "1_10" : t <= 50 ? "11_50" : t <= 200 ? "51_200" : "gt_200";
}
function sJk(t) {
  const e = new Set();
  return n => {
    n.outcome !== "cancelled" && (e.has(n.source) || (e.add(n.source), t(n)));
  };
}
function oJk(t) {
  const {
      event: e,
      metricsService: n,
      agentKind: i
    } = t,
    r = {
      menu: "slash",
      source: e.source,
      outcome: e.outcome,
      agent_kind: i,
      item_count_bucket: rJk(e.itemCount)
    };
  n.increment({
    stat: "renderer.composer.menu_source_hydration.completed",
    value: 1,
    tags: r
  }), n.distribution({
    stat: "renderer.composer.menu_source_hydration.duration_ms",
    value: e.durationMs,
    tags: r
  }), n.distribution({
    stat: "renderer.composer.menu_source_hydration.item_count",
    value: e.itemCount,
    tags: r
  });
}
function aJk(t) {
  const {
      strategy: e,
      queryKind: n,
      settle: i,
      durationMs: r,
      agentKind: s,
      metricsService: o
    } = t,
    a = r >= bfl && i.kind === "items",
    l = {
      strategy: e,
      query_kind: n,
      outcome: a ? "timeout" : lJk(i),
      agent_kind: s
    };
  o.increment({
    stat: "renderer.composer.mention_request.completed",
    value: 1,
    tags: l
  }), o.distribution({
    stat: "renderer.composer.mention_request.duration_ms",
    value: r,
    tags: l
  });
}
function lJk(t) {
  switch (t.kind) {
    case "items":
      return t.hasDataItem ? "available" : "empty";
    case "error":
      return "error";
    case "cancelled":
      return "cancelled";
    case "timeout":
      return "timeout";
    default:
      return t;
  }
}
var Cxf,
  bfl,
  Tus = L({
    "menuSourceHydrationMetrics.js"() {
      "use strict";

      E(), Cxf = {
        local: "local",
        cloud: "cloud",
        draft: "draft",
        "claude-code": "claude_code"
      }, bfl = 9900;
    }
  }),
  Txf,
  Exf,
  cJk = L({
    "coalescedRefreshScheduler.js"() {
      "use strict";

      E(), Xn(), fo(), Txf = 6e4, Exf = class {
        constructor(t, e) {
          this._run = t, this._queue = new yyr(), this._isDisposed = !1, this._giveUpAfterMs = e?.giveUpAfterMs ?? Txf;
        }
        refresh() {
          return this._isDisposed ? Promise.resolve() : this._queue.queue(async () => {
            if (this._isDisposed) return;
            const t = new Al();
            this._runCts = t;
            try {
              const e = this._run(t.token);
              e.catch(() => {}), await Xd(e, this._giveUpAfterMs, () => t.cancel());
            } finally {
              this._runCts === t && (this._runCts = void 0), t.dispose();
            }
          }).catch(() => {});
        }
        dispose() {
          this._isDisposed || (this._isDisposed = !0, this._runCts?.cancel(), this._runCts?.dispose(), this._runCts = void 0);
        }
      };
    }
  }),
  yfl,
  Sfl,
  Ixf,
  xxf,
  OC,
  Eus,
  XPe,
  gL = L({
    "scm.js"() {
      "use strict";

      E(), kt(), yfl = "workbench.view.scm", Sfl = "workbench.scm", Ixf = "workbench.scm.repositories", xxf = "workbench.scm.history", OC = Qn("scm"), Eus = (t => (t[t.HistoryPrevious = 0] = "HistoryPrevious", t[t.HistoryNext = 1] = "HistoryNext", t))(Eus || {}), XPe = Qn("scmView");
    }
  });
function jAi(t) {
  const e = t.lastIndexOf(Ius);
  return e === -1 ? t : t.slice(0, e);
}
function Axf(t) {
  return `${Rxf}${jAi(t)}`;
}
function uJk(t) {
  return {
    id: kfl(t),
    name: Axf(t)
  };
}
function dJk(t) {
  const e = jAi(t);
  return e.startsWith("project-") ? `project-${hJk(e)}` : e;
}
function hJk(t) {
  return (Ode(t, 0) >>> 0).toString(16);
}
function kfl(t) {
  return `mcp-server-${encodeURIComponent(jAi(t))}`;
}
var Ius,
  Rxf,
  $Ai = L({
    "mcpProcessServerIdentifier.js"() {
      "use strict";

      E(), yy(), Ius = "::mcpScope:", Rxf = "MCP: ";
    }
  });
function pJk(t) {
  return Axf(t);
}
function mJk(t, e) {
  const n = kfl(e);
  return t.id === n || t.id?.startsWith(`${n}.workspaceId-`) || t.label === pJk(e);
}
function Pxf(t, e) {
  return t === e || t?.startsWith(`${e}.workspaceId-`) === !0;
}
function fJk(t) {
  return t.label === Dxf || Pxf(t.id, Nxf) || Pxf(t.id, wfl);
}
function Mxf(t, e) {
  return t.find(n => n.workspaceId === e) ?? t.find(n => n.workspaceId === void 0 || n.workspaceId === "empty-window") ?? t[0];
}
function gJk(t, e) {
  const n = Mxf(t.filter(i => mJk(i, e.serverIdentifier)), e.workspaceId);
  return e.useSharedProcessOutput ? n ?? Mxf(t.filter(fJk), e.workspaceId) : n;
}
function vJk(t) {
  if (t.useSharedProcessOutput) return HPe(wfl, t.workspaceId);
}
function _Jk(t, e) {
  return gJk(t, e)?.id ?? vJk(e);
}
var Dxf,
  Nxf,
  wfl,
  bJk = L({
    "mcpOutputChannelDescriptor.js"() {
      "use strict";

      E(), $Ai(), aN(), Dxf = "MCP Process", Nxf = "mcp", wfl = "mcpprocess";
    }
  });
async function Cfl(t) {
  const {
    server: e,
    mcpService: n,
    instantiationService: i,
    commandService: r,
    isGlass: s
  } = t;
  try {
    await i.invokeFunction(async o => {
      const a = o.get(KT),
        l = t.workspaceId ?? o.get(kr).getWorkspace().id,
        c = a.getChannelDescriptors(),
        u = _Jk(c, {
          serverIdentifier: e.identifier,
          useSharedProcessOutput: n.shouldUseMcpProcessOutput(e),
          workspaceId: l
        });
      if (u) {
        if (s) {
          await r.executeCommand(t.glassRevealAsTab === !0 ? Oxf : Lxf, {
            outputChannelId: u
          }), t.onDidShowGlassChannel?.();
          return;
        }
        await a.showChannel(u);
        return;
      }
      await r.executeCommand("workbench.action.showOutputChannels");
    });
  } catch (o) {
    i.invokeFunction(a => {
      a.get(Ni).error("[MCP] Failed to open MCP server output channel; falling back to the Output picker", o instanceof Error ? o.message : String(o));
    }), r.executeCommand("workbench.action.showOutputChannels");
  }
}
var Lxf,
  Oxf,
  Fxf = L({
    "openMcpServerOutput.js"() {
      "use strict";

      E(), Xi(), wr(), aN(), bJk(), Lxf = "glass.showOutputChannel", Oxf = "glass.showOutputChannelTab";
    }
  }),
  xus,
  Bxf = L({
    "branchOptions.js"() {
      "use strict";

      E(), xus = 50;
    }
  });
function qRn(t) {
  const e = t?.trim();
  return e && e !== "HEAD" ? e : void 0;
}
function Uxf(t) {
  const {
      localBranches: e,
      allBranches: n
    } = t,
    i = new Map(),
    r = new Set();
  for (const o of e) {
    const a = qRn(o);
    a && (r.add(a), i.set(a, (i.get(a) ?? 0) + 1));
  }
  const s = new Set(r);
  for (const o of n) {
    const a = qRn(o);
    if (!a) continue;
    const l = i.get(a) ?? 0;
    if (l > 0) {
      i.set(a, l - 1), s.add(a);
      continue;
    }
    if (!a.startsWith(Aus) || a === `${Aus}HEAD`) continue;
    const c = a.slice(Aus.length);
    c.length === 0 || r.has(c) || s.add(c);
  }
  for (const [o, a] of i) a > 0 && s.add(o);
  return [...s];
}
function yJk(t, e) {
  if (t !== void 0) return Uxf({
    localBranches: t,
    allBranches: e ?? t
  });
}
function SJk(t, e, n) {
  let i = Date.now();
  const r = t.getAllBranchNames({
      cwd: e,
      sortBy: "committerdate",
      includeRemotes: !1
    }),
    s = r.then(a => yJk(a, void 0));
  let o;
  return {
    get startedAtMs() {
      return i;
    },
    localOnly: s,
    full() {
      if (o) return o;
      i = Date.now();
      const a = t.getAllBranchNames({
        cwd: e,
        sortBy: "name",
        includeRemotes: !0
      }).catch(() => {});
      return o = r.then(async l => {
        if (l === void 0) return;
        const c = await a;
        return Uxf({
          localBranches: l,
          allBranches: c ?? l
        });
      }), o.then(l => {
        l === void 0 && n();
      }, n), o;
    }
  };
}
function kJk(t) {
  const {
    gitContextService: e,
    repoPath: n,
    reuseFresh: i
  } = t;
  let r = HAi.get(e);
  r || (r = new Map(), HAi.set(e, r));
  const s = r.get(n);
  if (i && s && Date.now() - s.startedAtMs < Tfl) return s;
  const o = () => {
      r.get(n) === a && r.delete(n);
    },
    a = SJk(e, n, o);
  return r.set(n, a), a.localOnly.then(l => {
    l === void 0 && o();
  }, o), a;
}
function jxf(t, e) {
  HAi.get(t)?.delete(e);
}
function wJk(t, e, n) {
  const i = HAi.get(t),
    r = i?.get(e);
  r !== void 0 && r.startedAtMs < n && i?.delete(e);
}
var Tfl,
  Aus,
  HAi,
  $xf = L({
    "localAgentBranchNames.js"() {
      "use strict";

      E(), Tfl = 300 * 1e3, Aus = "origin/", HAi = new WeakMap();
    }
  });
function Efl(t) {
  return t.now?.() ?? Date.now();
}
function Hxf(t, e) {
  const n = t.remoteAuthority ? `${t.remoteAuthority}:` : "";
  return `${qxf}${n}${e}`;
}
function CJk(t, e) {
  const n = t.storageService.get(Hxf(t, e), -1);
  if (n === void 0) return;
  const i = Number(n);
  return Number.isFinite(i) ? i : void 0;
}
function Wxf(t, e, n) {
  const i = CJk(t, e);
  return n === void 0 ? i : i === void 0 ? n : Math.max(n, i);
}
function TJk(t, e) {
  let n = Rus.get(t.gitContextService);
  n || (n = new Map(), Rus.set(t.gitContextService, n));
  let i = n.get(e);
  return i || (i = {
    lastFetchAtMs: void 0,
    lastAttemptAtMs: void 0,
    failureCount: 0,
    inFlight: void 0
  }, n.set(e, i)), i;
}
function EJk(t, e) {
  if (t === void 0) return !1;
  const n = e - t;
  return n >= 0 && n < Ifl;
}
function IJk(t, e) {
  if (!t.workspaceTrustManagementService.isWorkspaceTrusted()) return;
  const n = TJk(t, e);
  if (n.inFlight) return n.inFlight;
  const i = Efl(t),
    r = Wxf(t, e, n.lastFetchAtMs);
  if (r !== void 0 && n.lastAttemptAtMs !== void 0 && r > n.lastAttemptAtMs && (n.failureCount = 0, n.lastAttemptAtMs = void 0), EJk(r, i) || n.lastAttemptAtMs !== void 0 && i - n.lastAttemptAtMs < Ifl * Math.min(2 ** n.failureCount, zxf)) return;
  const s = AJk(t, e, n);
  n.inFlight = s;
  const o = () => {
    n.inFlight === s && (n.inFlight = void 0);
  };
  return s.then(o, o), s;
}
function xJk(t, e) {
  const n = Rus.get(t.gitContextService)?.get(e)?.lastFetchAtMs;
  return Wxf(t, e, n);
}
async function AJk(t, e, n) {
  n.lastAttemptAtMs = Efl(t);
  const i = t.gitContextService.executeGitCommand(e, ["fetch", "origin"], {
    retry: !1,
    caller: "RemoteRefsFreshness.fetchRemoteRefs",
    env: {
      VSCODE_GIT_FETCH_SILENT: "true"
    }
  }).then(() => !0);
  try {
    if ((await Xd(i, Vxf)) !== !0) return n.failureCount += 1, i.then(() => Gxf(t, e, n), () => {}), !1;
  } catch {
    return n.failureCount += 1, !1;
  }
  return Gxf(t, e, n), !0;
}
function Gxf(t, e, n) {
  n.failureCount = 0;
  const i = Efl(t);
  n.lastFetchAtMs = i, t.storageService.store(Hxf(t, e), String(i), -1, 1), jxf(t.gitContextService, e);
}
var qxf,
  Ifl,
  zxf,
  Vxf,
  Rus,
  RJk = L({
    "remoteRefsFreshness.js"() {
      "use strict";

      E(), Xn(), $xf(), qxf = "glass.remoteRefsFetchedAt.", Ifl = 1800 * 1e3, zxf = 4, Vxf = 60 * 1e3, Rus = new WeakMap();
    }
  });
function PJk(t, e) {
  const n = e.trim().toLowerCase();
  if (!n) return t;
  const i = [],
    r = [];
  for (const s of t) {
    const o = s.toLowerCase();
    o === n ? i.push(s) : o.includes(n) && r.push(s);
  }
  return [...i, ...r];
}
var Pus,
  Kxf,
  Yxf,
  Xxf,
  MJk = L({
    "localAgentBranchOptionsTracker.js"() {
      "use strict";

      E(), Xn(), Ve(), sp(), Rr(), wr(), Bh(), Ug(), Bxf(), $xf(), RJk(), Pus = 10, Kxf = "glass.localRepoBranchRecency.", Yxf = 2e3, Xxf = class extends at {
        constructor(t, e, n, i, r, s, o, a) {
          super(), this._workspaceIdentifier = t, this._gitContextService = e, this._scmService = n, this._workspaceContextService = i, this._workspaceMetadataService = r, this._storageService = s, this._workspaceTrustManagementService = o, this._remoteAuthority = a, this._defaultBranches = new aa([]), this.defaultBranches = this._defaultBranches, this._branchOptionsByRepo = new aa([]), this.branchOptionsByRepo = this._branchOptionsByRepo, this._branchStateByRepo = new Map(), this._trackedRepoPaths = [], this._trackedRepoPathsSet = new Set(), this._idleBranchOptionsPrewarm = this._register(new ei()), this._refreshTrackedRepoPaths(), this._register(this._workspaceMetadataService.onDidChangeMetadata(l => {
            l.metadata.workspaceId === this._workspaceIdentifier.id && this._refreshTrackedRepoPaths();
          })), this._register(this._workspaceContextService.onDidChangeWorkspaceFolders(() => {
            this._refreshTrackedRepoPaths();
          })), this._register(this._scmService.onDidAddRepository(() => this._refreshTrackedRepoPaths())), this._register(this._scmService.onDidRemoveRepository(() => this._refreshTrackedRepoPaths())), this._register(this._scmService.onDidUpdateRepository(() => this._refreshTrackedRepoPaths())), this._register(this._gitContextService.onDidChangeCachedBranch(({
            cwd: l,
            branch: c
          }) => {
            !l || !this._trackedRepoPathsSet.has(l) || this._updateCurrentBranchForRepoPath(l, c);
          })), this._register(this._gitContextService.onDidRunGitStatus(l => this._invalidateBranchCache(l))), this._register(this._gitContextService.onDidGitHeadChange(l => this._invalidateBranchCache(l)));
        }
        setQuery(t, e) {
          if (!this._trackedRepoPathsSet.has(t)) return;
          const n = this._ensureBranchState(t),
            i = e.trim();
          i.length === 0 && this._gitContextService.refreshCurrentBranch({
            cwd: t
          }), n.defaultBranchResolved || this._fetchDefaultBranch(t);
          const r = n.query !== i,
            s = n.allBranches === void 0 && !n.isLoading,
            o = !s && !n.isLoading && this._isBranchCacheStale(n);
          if (!(!r && !s && !o)) {
            if (n.query = i, n.page = 1, s || o) {
              this._fetchBranchOptions(t, {
                initial: s
              });
              return;
            }
            this._syncBranchOptionsByRepoReactive();
          }
        }
        notifyBranchPickerOpened(t) {
          if (!this._trackedRepoPathsSet.has(t)) return;
          const e = this._ensureBranchState(t),
            n = {
              gitContextService: this._gitContextService,
              storageService: this._storageService,
              workspaceTrustManagementService: this._workspaceTrustManagementService,
              remoteAuthority: this._remoteAuthority
            },
            i = xJk(n, t),
            r = i !== void 0 && (e.fetchedAtMs === void 0 || i > e.fetchedAtMs);
          r && (wJk(this._gitContextService, t, i), e.fetchedAtMs = void 0), (r || !e.hasRemoteNames && !e.remoteNamesPending) && this._fetchBranchOptions(t, {
            initial: e.allBranches === void 0,
            reuseFreshNames: !0
          });
          const s = IJk(n, t);
          s && this._subscribeToRemoteRefsAttempt(t, s);
        }
        primeBranchPicker(t) {
          if (!this._trackedRepoPathsSet.has(t)) return;
          const e = this._ensureBranchState(t);
          e.hasRemoteNames || e.remoteNamesPending || this._fetchBranchOptions(t, {
            initial: e.allBranches === void 0,
            reuseFreshNames: !0
          });
        }
        async loadMore(t) {
          if (!this._trackedRepoPathsSet.has(t)) return;
          const e = this._ensureBranchState(t),
            n = this._applyBranchFilters(e);
          Math.min(n.length, e.page * xus) >= n.length || (e.page += 1, this._syncBranchOptionsByRepoReactive());
        }
        async refresh(t) {
          this._trackedRepoPathsSet.has(t) && (await this._fetchBranchOptions(t, {
            initial: !1
          }));
        }
        recordSelection(t, e) {
          if (!this._trackedRepoPathsSet.has(t)) return;
          const n = this._ensureBranchState(t),
            i = e.trim();
          if (!i) return;
          const r = [i, ...this._loadRecency(t).filter(s => s !== i)].slice(0, Pus);
          n.recency = r, this._saveRecency(t, r), this._syncBranchOptionsByRepoReactive();
        }
        _recencyStorageKey(t) {
          return `${Kxf}${t}`;
        }
        _loadRecency(t) {
          const e = this._storageService.get(this._recencyStorageKey(t), -1);
          if (!e) return [];
          try {
            const n = JSON.parse(e);
            return Array.isArray(n) ? n.filter(i => typeof i == "string").slice(0, Pus) : [];
          } catch {
            return [];
          }
        }
        _saveRecency(t, e) {
          this._storageService.store(this._recencyStorageKey(t), JSON.stringify(e.slice(0, Pus)), -1, 1);
        }
        _resolveWorkspaceFolderRepoPaths() {
          const t = new Map();
          for (const e of this._workspaceContextService.getWorkspace().folders) {
            const n = this._scmService.getRepository(e.uri)?.provider.rootUri,
              i = n && dKt(n);
            i && i.trim().length > 0 && t.set(i, !0);
          }
          return [...t.keys()];
        }
        _resolveScmRepoPathsForAnchors(t) {
          const e = new Map();
          for (const n of this._scmService.repositories) {
            const i = n.provider.rootUri,
              r = i && dKt(i).trim();
            if (!(!i || !r)) {
              for (const s of t) if (t2(s, i) || t2(i, s)) {
                e.set(r, !0);
                break;
              }
            }
          }
          return [...e.keys()];
        }
        _refreshTrackedRepoPaths() {
          const t = this._workspaceMetadataService.getMetadata(this._workspaceIdentifier),
            e = t?.trackedGitRepos ?? [],
            n = new Map(e.map(d => [d.repoPath.trim(), d.repoUrl])),
            i = e.map(d => d.repoPath.trim()).filter(d => d.length > 0),
            r = this._workspaceContextService.getWorkspace().folders,
            s = this._resolveWorkspaceFolderRepoPaths(),
            o = t?.paths ?? [],
            a = [...r.map(d => d.uri), ...o.map(d => d.uri)],
            l = Eh(this._workspaceIdentifier) && a.length > 0 ? this._resolveScmRepoPathsForAnchors(a) : [],
            c = Eh(this._workspaceIdentifier) ? [...new Set([...i, ...s, ...l])].filter(d => d.length > 0) : i.length > 0 ? [...new Set(i)] : s,
            u = new Set(c);
          for (const d of this._branchStateByRepo.keys()) u.has(d) || this._branchStateByRepo.delete(d);
          this._trackedRepoPaths = c, this._trackedRepoPathsSet = u;
          for (const d of c) {
            const h = this._ensureBranchState(d),
              p = qRn(this._gitContextService.getCachedCurrentBranch({
                cwd: d
              }));
            p && (h.currentBranch = p, h.currentBranchResolved = !0);
          }
          this._setDefaultBranches(c.map(d => {
            const h = n.get(d);
            return {
              repoPath: d,
              branch: this._branchStateByRepo.get(d)?.currentBranch,
              ...(h ? {
                repoUrl: h
              } : {})
            };
          })), this._syncBranchOptionsByRepoReactive();
          for (const d of c) this._gitContextService.getOrFetchCurrentBranch({
            cwd: d
          }).catch(() => {}).then(h => this._updateCurrentBranchForRepoPath(d, h));
          this._scheduleIdleBranchOptionsPrewarm();
        }
        _scheduleIdleBranchOptionsPrewarm() {
          this._store.isDisposed || this._idleBranchOptionsPrewarm.value !== void 0 || !this._trackedRepoPaths.some(e => {
            const n = this._branchStateByRepo.get(e);
            return n === void 0 || n.allBranches === void 0 && !n.isLoading || !n.defaultBranchResolved;
          }) || (this._idleBranchOptionsPrewarm.value = mAe(() => {
            if (this._idleBranchOptionsPrewarm.clear(), !this._store.isDisposed) for (const e of this._trackedRepoPaths) this._prewarmBranchOptions(e);
          }, Yxf));
        }
        _prewarmBranchOptions(t) {
          const e = this._ensureBranchState(t);
          e.defaultBranchResolved || this._fetchDefaultBranch(t), !(e.isLoading || e.allBranches !== void 0) && this._fetchBranchOptions(t, {
            initial: !0,
            localOnly: !0
          });
        }
        _ensureBranchState(t) {
          let e = this._branchStateByRepo.get(t);
          if (!e) {
            const n = qRn(this._gitContextService.getCachedCurrentBranch({
              cwd: t
            }));
            e = {
              allBranches: void 0,
              hasRemoteNames: !1,
              remoteNamesPending: !1,
              page: 1,
              query: "",
              generation: 0,
              isLoading: !1,
              fetchedAtMs: void 0,
              remoteRefsAttemptSubscription: void 0,
              currentBranch: n,
              defaultBranch: void 0,
              defaultBranchResolved: !1,
              currentBranchResolved: n !== void 0,
              recency: this._loadRecency(t)
            }, this._branchStateByRepo.set(t, e);
          }
          return e;
        }
        _subscribeToRemoteRefsAttempt(t, e) {
          const n = this._ensureBranchState(t);
          n.remoteRefsAttemptSubscription !== e && (n.remoteRefsAttemptSubscription = e, e.then(i => {
            !i || this._store.isDisposed || !this._trackedRepoPathsSet.has(t) || (n.fetchedAtMs = void 0, this._fetchBranchOptions(t, {
              initial: !1,
              reuseFreshNames: !0
            }));
          }));
        }
        _isBranchCacheStale(t) {
          return t.fetchedAtMs === void 0 || Date.now() - t.fetchedAtMs >= Tfl;
        }
        _invalidateBranchCache(t) {
          if (!this._trackedRepoPathsSet.has(t)) return;
          jxf(this._gitContextService, t);
          const e = this._branchStateByRepo.get(t);
          e && (e.fetchedAtMs = void 0);
        }
        _updateCurrentBranchForRepoPath(t, e) {
          const n = qRn(e),
            i = this._branchStateByRepo.get(t);
          i && (i.currentBranch = n, i.currentBranchResolved = !0, n !== void 0 && i.allBranches !== void 0 && i.hasRemoteNames && !i.isLoading && !i.allBranches.includes(n) && this._fetchBranchOptions(t, {
            initial: !1
          })), this._setDefaultBranches(this._defaultBranches.value.map(r => r.repoPath === t ? {
            repoPath: t,
            branch: n,
            ...(r.repoUrl ? {
              repoUrl: r.repoUrl
            } : {})
          } : r)), this._syncBranchOptionsByRepoReactive();
        }
        async _fetchDefaultBranch(t) {
          const e = this._ensureBranchState(t),
            n = qRn(await this._gitContextService.getDefaultBranch({
              cwd: t,
              withoutOrigin: !0
            }).catch(() => {}));
          if (this._store.isDisposed) return;
          const i = e.defaultBranchResolved,
            r = n !== void 0 && e.defaultBranch !== n;
          e.defaultBranchResolved = !0, n !== void 0 && (e.defaultBranch = n), (r || !i) && this._syncBranchOptionsByRepoReactive();
        }
        async _fetchBranchOptions(t, e) {
          const n = this._ensureBranchState(t),
            i = ++n.generation;
          n.remoteNamesPending = e.localOnly !== !0, e.initial && (n.isLoading = !0, this._syncBranchOptionsByRepoReactive());
          try {
            const r = kJk({
                gitContextService: this._gitContextService,
                repoPath: t,
                reuseFresh: e.initial || e.reuseFreshNames === !0
              }),
              s = await r.localOnly;
            if (n.generation !== i || this._store.isDisposed || s === void 0 || ((e.initial || n.allBranches === void 0) && (n.allBranches = s, n.hasRemoteNames = !1, this._syncBranchOptionsByRepoReactive()), e.localOnly)) return;
            !n.hasRemoteNames && !n.isLoading && (n.isLoading = !0, this._syncBranchOptionsByRepoReactive());
            const o = await r.full();
            if (n.generation !== i || this._store.isDisposed) return;
            o !== void 0 && (n.allBranches = o, n.hasRemoteNames = !0, n.fetchedAtMs = r.startedAtMs);
          } catch {
            if (n.generation !== i || this._store.isDisposed) return;
            n.allBranches = n.allBranches ?? [];
          } finally {
            n.generation === i && !this._store.isDisposed && (n.isLoading = !1, n.remoteNamesPending = !1, this._syncBranchOptionsByRepoReactive());
          }
        }
        _applyBranchFilters(t) {
          const e = t.allBranches ?? [];
          if (t.query.length > 0) return PJk(e, t.query);
          const n = this._applyRecencyOrder(e, t.recency);
          return this._pinDefaultAndCurrentFirst({
            names: n,
            defaultBranch: t.defaultBranch,
            currentBranch: t.currentBranch
          });
        }
        _applyRecencyOrder(t, e) {
          if (e.length === 0) return t;
          const n = new Map(e.map((i, r) => [i, r]));
          return [...t].sort((i, r) => {
            const s = n.get(i),
              o = n.get(r);
            return s !== void 0 && o !== void 0 ? s - o : s !== void 0 ? -1 : o !== void 0 ? 1 : 0;
          });
        }
        _pinDefaultAndCurrentFirst(t) {
          const {
              names: e,
              defaultBranch: n,
              currentBranch: i
            } = t,
            r = [],
            s = new Set();
          return n && e.includes(n) && (r.push(n), s.add(n)), i && i !== n && e.includes(i) && (r.push(i), s.add(i)), r.length === 0 ? e : [...r, ...e.filter(o => !s.has(o))];
        }
        _buildBranchOptionsState(t) {
          if (t.allBranches === void 0) return t.isLoading ? this._buildLoadingShell(t) : void 0;
          const e = this._applyBranchFilters(t),
            n = Math.min(e.length, Math.max(1, t.page) * xus),
            i = e.slice(0, n),
            {
              currentBranch: r,
              defaultBranch: s
            } = t;
          return {
            branches: i.map(a => ({
              name: a,
              isDefault: !!s && a === s,
              isCurrent: !!r && a === r
            })),
            recentBranchNames: t.recency,
            query: t.query,
            page: t.page,
            hasMore: n < e.length,
            isLoading: t.isLoading,
            isLoadingMore: !1,
            isEmptyRepo: t.allBranches.length === 0,
            bootstrapBranch: r
          };
        }
        _buildLoadingShell(t) {
          return {
            branches: [],
            recentBranchNames: t.recency,
            query: t.query,
            page: t.page,
            hasMore: !1,
            isLoading: !0,
            isLoadingMore: !1,
            isEmptyRepo: !1,
            bootstrapBranch: t.currentBranch
          };
        }
        _setDefaultBranches(t) {
          Jh(this._defaultBranches.value, t) || this._defaultBranches.set(t);
        }
        _syncBranchOptionsByRepoReactive() {
          const t = this._trackedRepoPaths.map(e => {
            const n = this._branchStateByRepo.get(e);
            return {
              repoPath: e,
              branchOptions: n ? this._buildBranchOptionsState(n) : void 0
            };
          });
          Jh(this._branchOptionsByRepo.value, t) || this._branchOptionsByRepo.set(t);
        }
      };
    }
  });
function DJk(t) {
  for (const e of [0, 1]) for (const n of t.keys(0, e)) n.startsWith(Mfl) && t.remove(n, 0);
  for (const e of [-1, 0, 1]) for (const n of [0, 1]) for (const i of t.keys(e, n)) i.startsWith(Jxf) && t.remove(i, e);
  t.cursorDiskKVGetPrefixKeys(Mus).then(e => {
    for (const n of e) n.startsWith(WAi) || t.cursorDiskKVDelete(n);
  });
}
function NJk(t, e) {
  const n = e.slice(WAi.length);
  t.cursorDiskKVGetPrefixKeys(Mus).then(i => {
    for (const r of i) !r.startsWith(WAi) && r.endsWith(`/${n}`) && t.cursorDiskKVDelete(r);
  });
}
function LJk(t, e) {
  return {
    serialize: n => BJk(n) > Afl ? Rfl : UJk(n),
    loadAsync: async () => {
      const n = await t.cursorDiskKVGet(e);
      if (n === void 0) return;
      const i = _ls(n);
      if (i === void 0 || i.expiresAt <= Date.now()) {
        t.cursorDiskKVDelete(e);
        return;
      }
      return n.slice(i.valueOffset);
    },
    save: n => {
      n === Rfl || n.length > Afl ? t.cursorDiskKVDelete(e) : t.cursorDiskKVSet(e, n1f(n, Date.now() + Zxf)), NJk(t, e);
    }
  };
}
function OJk(t) {
  const e = t.includeCloudOnlyGlobalCommands ? "cloud" : "local";
  return t.targetEnvironment === void 0 ? e : `${e}.env-${t.targetEnvironment}`;
}
function FJk(t) {
  if (typeof t != "object" || t === null) return;
  const {
    displayName: e,
    logoUrl: n
  } = t;
  if (!(typeof e != "string" || e.length === 0)) return {
    displayName: e,
    ...(typeof n == "string" && n.length > 0 ? {
      logoUrl: n
    } : {})
  };
}
function BJk(t) {
  let e = 2;
  for (const n of t) {
    e += n.id.length + n.name.length, e += n.commandName?.length ?? 0, e += n.description?.length ?? 0;
    for (const i of n.searchAliases ?? []) e += i.length;
    n.pluginAttribution !== void 0 && (e += n.pluginAttribution.displayName.length, e += n.pluginAttribution.logoUrl?.length ?? 0), n.payload?.case === "cursor_skill" && (e += n.payload.filename.length, e += n.payload.displayName.length);
  }
  return e;
}
function UJk(t) {
  const e = t.map(n => {
    const i = n.payload?.case === "cursor_skill" ? n.payload : void 0,
      r = {
        id: n.id,
        name: n.name,
        commandName: n.commandName,
        searchAliases: n.searchAliases,
        description: n.description,
        type: n.type,
        slashSubject: n.slashSubject,
        badgeAppearance: n.badgeAppearance,
        pluginAttribution: n.pluginAttribution
      };
    return i === void 0 ? r : {
      ...r,
      cursorSkillFilename: i.filename,
      cursorSkillDisplayName: i.displayName
    };
  });
  return JSON.stringify(e);
}
function jJk(t) {
  return JSON.parse(t).map(n => {
    const i = fGe(n.badgeAppearance),
      r = n.cursorSkillFilename ?? (n.type === "skill" ? zRn(n.id, "skill-") : void 0);
    return {
      id: n.id,
      name: n.name,
      commandName: n.commandName,
      searchAliases: n.searchAliases,
      description: n.description,
      type: n.type,
      slashSubject: n.slashSubject,
      badgeAppearance: i,
      pluginAttribution: FJk(n.pluginAttribution),
      ...(r !== void 0 && r.length > 0 ? {
        payload: {
          case: "cursor_skill",
          filename: r,
          displayName: n.cursorSkillDisplayName ?? n.commandName ?? n.name
        }
      } : {}),
      onSelect: () => {}
    };
  });
}
function zRn(t, e) {
  return t.startsWith(e) ? t.slice(e.length) : t;
}
function Qxf(t) {
  return t.slashSubject === void 0 ? `fallback:${t.type ?? ""}:${t.id}` : `subject:${Qot(t.slashSubject)}:${t.id}`;
}