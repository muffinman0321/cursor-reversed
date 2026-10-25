async function ORo(e) {
  const {
    serverIdentifier: t,
    mcpService: n,
    metricsService: i,
    metricsSource: r,
    onStateUpdate: s,
    timeoutMs: o = ELh,
    authTimeoutMs: a = ILh
  } = e;
  i.increment({
    stat: "mcp.login_click",
    tags: {
      source: r
    }
  }), s({
    phase: "connecting"
  });
  const c = n.allServers().find(h => h.identifier === t || h.name === t),
    l = {
      ...e,
      timeoutMs: o,
      authTimeoutMs: a
    };
  try {
    await n.clearServerOAuthState(t, "authenticate", c, {
      notifySharedStateChange: !1
    });
  } catch (h) {
    const p = `Failed to clear OAuth state: ${Hnr(h)}`;
    return s({
      phase: "error",
      error: p
    }), {
      success: !1,
      error: p,
      failureKind: "error"
    };
  }
  const u = II_(l);
  try {
    n.updateServerStatus(t, {
      type: "initializing"
    }), await n.reloadClient(t, "authenticate");
    const h = n.statusCache()[t];
    h && u.handleStatus(h);
  } catch (h) {
    u.dispose();
    const p = `Failed to reload MCP server: ${Hnr(h)}`;
    return s({
      phase: "error",
      error: p
    }), {
      success: !1,
      error: p,
      failureKind: "error"
    };
  }
  return u.promise;
}
function II_(e) {
  const {
    serverIdentifier: t,
    mcpService: n,
    openerService: i,
    analyticsService: r,
    structuredLogService: s,
    analyticsLocation: o,
    logSource: a,
    onStateUpdate: c,
    isRejected: l,
    abortSignal: u,
    timeoutMs: h,
    authTimeoutMs: p
  } = e;
  let g = !1,
    f = !1,
    v = !1,
    b,
    y,
    w,
    E;
  const x = new Promise(O => {
      E = O;
    }),
    A = () => {
      w?.dispose(), b && clearTimeout(b), y && rn.clearInterval(y), u?.removeEventListener("abort", D);
    },
    M = (O, F) => {
      g || (g = !0, A(), F && c(F), E(O));
    },
    D = () => {
      M({
        success: !1,
        error: "Authentication cancelled",
        failureKind: "cancelled"
      }, {
        phase: "cancelled",
        reason: "Authentication cancelled"
      });
    },
    L = O => {
      if (!g) if (O.type === "needsAuth" && !f) {
        v = !0;
        const F = xI_(O);
        F && (f = !0, c({
          phase: "waitingForAuth"
        }), b && clearTimeout(b), b = setTimeout(() => {
          M({
            success: !1,
            error: `Authentication timed out after ${$nr(p)}`,
            failureKind: "authTimeout"
          }, {
            phase: "cancelled",
            reason: `Authentication timed out after ${$nr(p)}`
          });
        }, p), TI_(s, a, t, F), e6n({
          analyticsService: r,
          mcpService: n,
          serverIdentifier: t,
          eventName: "marketplace.plugin_auth_started",
          location: o
        }), i.open(F, {
          openExternal: !0,
          skipValidation: !0
        }).then(void 0, H => {
          M({
            success: !1,
            error: `Failed to open authorization URL: ${Hnr(H)}`,
            failureKind: "error"
          }, {
            phase: "error",
            error: `Failed to open authorization URL: ${Hnr(H)}`
          });
        }));
      } else if (O.type === "initializing") v = !0, f && c({
        phase: "exchangingToken"
      });else if (O.type === "connected" || O.type === "degraded") v = !0, f && e6n({
        analyticsService: r,
        mcpService: n,
        serverIdentifier: t,
        eventName: "marketplace.plugin_auth_succeeded",
        location: o
      }), M({
        success: !0
      }, {
        phase: "connected"
      });else if (O.type === "error") {
        v = !0;
        const F = AI_(O);
        f && M({
          success: !1,
          error: F,
          failureKind: "error"
        }, {
          phase: "error",
          error: F
        });
      } else O.type === "disconnected" && v && M({
        success: !1,
        error: "Server disconnected",
        failureKind: "error"
      }, {
        phase: "error",
        error: "Server disconnected"
      });
    };
  return w = n.onDidChangeServerStatus(({
    identifier: O,
    status: F
  }) => {
    O === t && L(F);
  }), l && (y = rn.setInterval(() => {
    l() && M({
      success: !1,
      error: "User rejected MCP authentication",
      failureKind: "cancelled"
    }, {
      phase: "cancelled",
      reason: "User rejected MCP authentication"
    });
  }, xLh)), u?.aborted ? (D(), {
    promise: x,
    dispose: A,
    handleStatus: L
  }) : (u?.addEventListener("abort", D, {
    once: !0
  }), b = setTimeout(() => {
    M({
      success: !1,
      error: `Server did not respond within ${$nr(h)}`,
      failureKind: "timeout"
    }, {
      phase: "cancelled",
      reason: `Server did not respond within ${$nr(h)}`
    });
  }, h), {
    promise: x,
    dispose: A,
    handleStatus: L
  });
}
function xI_(e) {
  if (e.type === "needsAuth") return e.authorizationUrl || void 0;
}
function AI_(e) {
  return e.type !== "error" ? "Unknown error" : e.error || "Unknown error";
}
function $nr(e) {
  const t = Math.max(1, Math.ceil(e / 1e3));
  if (t % 60 === 0) {
    const n = t / 60;
    return `${n} ${n === 1 ? "minute" : "minutes"}`;
  }
  return `${t} ${t === 1 ? "second" : "seconds"}`;
}
function Hnr(e) {
  return e instanceof Error ? e.message : String(e);
}
var ELh,
  ILh,
  xLh,
  FRo = W({
    "mcpConnectFlow.js"() {
      "use strict";

      I(), ro(), TLh(), EI_(), ELh = 3e4, ILh = 12e4, xLh = 200;
    }
  });
function RI_(e) {
  return e === 0 ? "zero" : e <= 10 ? "1_10" : e <= 50 ? "11_50" : e <= 200 ? "51_200" : "gt_200";
}
function MI_(e) {
  const t = new Set();
  return n => {
    n.outcome !== "cancelled" && (t.has(n.source) || (t.add(n.source), e(n)));
  };
}
function DI_(e) {
  const {
      event: t,
      metricsService: n,
      agentKind: i
    } = e,
    r = {
      menu: "slash",
      source: t.source,
      outcome: t.outcome,
      agent_kind: i,
      item_count_bucket: RI_(t.itemCount)
    };
  n.increment({
    stat: "renderer.composer.menu_source_hydration.completed",
    value: 1,
    tags: r
  }), n.distribution({
    stat: "renderer.composer.menu_source_hydration.duration_ms",
    value: t.durationMs,
    tags: r
  }), n.distribution({
    stat: "renderer.composer.menu_source_hydration.item_count",
    value: t.itemCount,
    tags: r
  });
}
var PI_ = W({
    "menuSourceHydrationMetrics.js"() {
      "use strict";

      I();
    }
  }),
  ALh,
  RLh,
  LI_ = W({
    "coalescedRefreshScheduler.js"() {
      "use strict";

      I(), gn(), Lr(), ALh = 6e4, RLh = class {
        constructor(e, t) {
          this._run = e, this._queue = new Lyi(), this._isDisposed = !1, this._giveUpAfterMs = t?.giveUpAfterMs ?? ALh;
        }
        refresh() {
          return this._isDisposed ? Promise.resolve() : this._queue.queue(async () => {
            if (this._isDisposed) return;
            const e = new So();
            this._runCts = e;
            try {
              const t = this._run(e.token);
              t.catch(() => {}), await op(t, this._giveUpAfterMs, () => e.cancel());
            } finally {
              this._runCts === e && (this._runCts = void 0), e.dispose();
            }
          }).catch(() => {});
        }
        dispose() {
          this._isDisposed || (this._isDisposed = !0, this._runCts?.cancel(), this._runCts?.dispose(), this._runCts = void 0);
        }
      };
    }
  }),
  t6n,
  LF,
  BRo,
  c$e,
  H0,
  n6n,
  O8,
  cE = W({
    "scm.js"() {
      "use strict";

      I(), nt(), t6n = "workbench.view.scm", LF = "workbench.scm", BRo = "workbench.scm.repositories", c$e = "workbench.scm.history", H0 = vn("scm"), n6n = (e => (e[e.HistoryPrevious = 0] = "HistoryPrevious", e[e.HistoryNext = 1] = "HistoryNext", e))(n6n || {}), O8 = vn("scmView");
    }
  });
function i6n(e) {
  const t = e.lastIndexOf(Wnr);
  return t === -1 ? e : e.slice(0, t);
}
function MLh(e) {
  return `${DLh}${i6n(e)}`;
}
function NI_(e) {
  return {
    id: URo(e),
    name: MLh(e)
  };
}
function OI_(e) {
  const t = i6n(e);
  return t.startsWith("project-") ? `project-${FI_(t)}` : t;
}
function FI_(e) {
  return (cee(e, 0) >>> 0).toString(16);
}
function URo(e) {
  return `mcp-server-${encodeURIComponent(i6n(e))}`;
}
var Wnr,
  DLh,
  r6n = W({
    "mcpProcessServerIdentifier.js"() {
      "use strict";

      I(), t_(), Wnr = "::mcpScope:", DLh = "MCP: ";
    }
  });
function BI_(e) {
  return MLh(e);
}
function UI_(e, t) {
  const n = URo(t);
  return e.id === n || e.id?.startsWith(`${n}.workspaceId-`) || e.label === BI_(t);
}
function PLh(e, t) {
  return e === t || e?.startsWith(`${t}.workspaceId-`) === !0;
}
function $I_(e) {
  return e.label === NLh || PLh(e.id, OLh) || PLh(e.id, $Ro);
}
function LLh(e, t) {
  return e.find(n => n.workspaceId === t) ?? e.find(n => n.workspaceId === void 0 || n.workspaceId === "empty-window") ?? e[0];
}
function HI_(e, t) {
  const n = LLh(e.filter(i => UI_(i, t.serverIdentifier)), t.workspaceId);
  return t.useSharedProcessOutput ? n ?? LLh(e.filter($I_), t.workspaceId) : n;
}
function WI_(e) {
  if (e.useSharedProcessOutput) return Jbe($Ro, e.workspaceId);
}
function GI_(e, t) {
  return HI_(e, t)?.id ?? WI_(t);
}
var NLh,
  OLh,
  $Ro,
  jI_ = W({
    "mcpOutputChannelDescriptor.js"() {
      "use strict";

      I(), r6n(), OA(), NLh = "MCP Process", OLh = "mcp", $Ro = "mcpprocess";
    }
  });
async function HRo(e) {
  const {
    server: t,
    mcpService: n,
    instantiationService: i,
    commandService: r,
    isGlass: s
  } = e;
  try {
    await i.invokeFunction(async o => {
      const a = o.get(Vk),
        c = e.workspaceId ?? o.get(ei).getWorkspace().id,
        l = a.getChannelDescriptors(),
        u = GI_(l, {
          serverIdentifier: t.identifier,
          useSharedProcessOutput: n.shouldUseMcpProcessOutput(t),
          workspaceId: c
        });
      if (u) {
        if (s) {
          await r.executeCommand(e.glassRevealAsTab === !0 ? BLh : FLh, {
            outputChannelId: u
          }), e.onDidShowGlassChannel?.();
          return;
        }
        await a.showChannel(u);
        return;
      }
      await r.executeCommand("workbench.action.showOutputChannels");
    });
  } catch (o) {
    i.invokeFunction(a => {
      a.get(Gn).error("[MCP] Failed to open MCP server output channel; falling back to the Output picker", o instanceof Error ? o.message : String(o));
    }), r.executeCommand("workbench.action.showOutputChannels");
  }
}
var FLh,
  BLh,
  ULh = W({
    "openMcpServerOutput.js"() {
      "use strict";

      I(), Xn(), di(), OA(), jI_(), FLh = "glass.showOutputChannel", BLh = "glass.showOutputChannelTab";
    }
  }),
  WRo,
  VI_ = W({
    "branchOptions.js"() {
      "use strict";

      I(), WRo = 50;
    }
  });
function qzt(e) {
  const t = e?.trim();
  return t && t !== "HEAD" ? t : void 0;
}
function $Lh(e) {
  const {
      localBranches: t,
      allBranches: n
    } = e,
    i = new Map(),
    r = new Set();
  for (const o of t) {
    const a = qzt(o);
    a && (r.add(a), i.set(a, (i.get(a) ?? 0) + 1));
  }
  const s = new Set(r);
  for (const o of n) {
    const a = qzt(o);
    if (!a) continue;
    const c = i.get(a) ?? 0;
    if (c > 0) {
      i.set(a, c - 1), s.add(a);
      continue;
    }
    if (!a.startsWith(Gnr) || a === `${Gnr}HEAD`) continue;
    const l = a.slice(Gnr.length);
    l.length === 0 || r.has(l) || s.add(l);
  }
  for (const [o, a] of i) a > 0 && s.add(o);
  return [...s];
}
function qI_(e, t) {
  if (e !== void 0) return $Lh({
    localBranches: e,
    allBranches: t ?? e
  });
}
function zI_(e, t, n) {
  let i = Date.now();
  const r = e.getAllBranchNames({
      cwd: t,
      sortBy: "committerdate",
      includeRemotes: !1
    }),
    s = r.then(a => qI_(a, void 0));
  let o;
  return {
    get startedAtMs() {
      return i;
    },
    localOnly: s,
    full() {
      if (o) return o;
      i = Date.now();
      const a = e.getAllBranchNames({
        cwd: t,
        sortBy: "name",
        includeRemotes: !0
      }).catch(() => {});
      return o = r.then(async c => {
        if (c === void 0) return;
        const l = await a;
        return $Lh({
          localBranches: c,
          allBranches: l ?? c
        });
      }), o.then(c => {
        c === void 0 && n();
      }, n), o;
    }
  };
}
function KI_(e) {
  const {
    gitContextService: t,
    repoPath: n,
    reuseFresh: i
  } = e;
  let r = s6n.get(t);
  r || (r = new Map(), s6n.set(t, r));
  const s = r.get(n);
  if (i && s && Date.now() - s.startedAtMs < GRo) return s;
  const o = () => {
      r.get(n) === a && r.delete(n);
    },
    a = zI_(t, n, o);
  return r.set(n, a), a.localOnly.then(c => {
    c === void 0 && o();
  }, o), a;
}
function HLh(e, t) {
  s6n.get(e)?.delete(t);
}
function YI_(e, t, n) {
  const i = s6n.get(e),
    r = i?.get(t);
  r !== void 0 && r.startedAtMs < n && i?.delete(t);
}
var GRo,
  Gnr,
  s6n,
  WLh = W({
    "localAgentBranchNames.js"() {
      "use strict";

      I(), GRo = 300 * 1e3, Gnr = "origin/", s6n = new WeakMap();
    }
  });
function jRo(e) {
  return e.now?.() ?? Date.now();
}
function GLh(e, t) {
  const n = e.remoteAuthority ? `${e.remoteAuthority}:` : "";
  return `${qLh}${n}${t}`;
}
function XI_(e, t) {
  const n = e.storageService.get(GLh(e, t), -1);
  if (n === void 0) return;
  const i = Number(n);
  return Number.isFinite(i) ? i : void 0;
}
function jLh(e, t, n) {
  const i = XI_(e, t);
  return n === void 0 ? i : i === void 0 ? n : Math.max(n, i);
}
function ZI_(e, t) {
  let n = jnr.get(e.gitContextService);
  n || (n = new Map(), jnr.set(e.gitContextService, n));
  let i = n.get(t);
  return i || (i = {
    lastFetchAtMs: void 0,
    lastAttemptAtMs: void 0,
    failureCount: 0,
    inFlight: void 0
  }, n.set(t, i)), i;
}
function QI_(e, t) {
  if (e === void 0) return !1;
  const n = t - e;
  return n >= 0 && n < VRo;
}
function JI_(e, t) {
  if (!e.workspaceTrustManagementService.isWorkspaceTrusted()) return;
  const n = ZI_(e, t);
  if (n.inFlight) return n.inFlight;
  const i = jRo(e),
    r = jLh(e, t, n.lastFetchAtMs);
  if (r !== void 0 && n.lastAttemptAtMs !== void 0 && r > n.lastAttemptAtMs && (n.failureCount = 0, n.lastAttemptAtMs = void 0), QI_(r, i) || n.lastAttemptAtMs !== void 0 && i - n.lastAttemptAtMs < VRo * Math.min(2 ** n.failureCount, zLh)) return;
  const s = tx_(e, t, n);
  n.inFlight = s;
  const o = () => {
    n.inFlight === s && (n.inFlight = void 0);
  };
  return s.then(o, o), s;
}
function ex_(e, t) {
  const n = jnr.get(e.gitContextService)?.get(t)?.lastFetchAtMs;
  return jLh(e, t, n);
}
async function tx_(e, t, n) {
  n.lastAttemptAtMs = jRo(e);
  const i = e.gitContextService.executeGitCommand(t, ["fetch", "origin"], {
    retry: !1,
    caller: "RemoteRefsFreshness.fetchRemoteRefs",
    env: {
      VSCODE_GIT_FETCH_SILENT: "true"
    }
  }).then(() => !0);
  try {
    if ((await op(i, KLh)) !== !0) return n.failureCount += 1, i.then(() => VLh(e, t, n), () => {}), !1;
  } catch {
    return n.failureCount += 1, !1;
  }
  return VLh(e, t, n), !0;
}
function VLh(e, t, n) {
  n.failureCount = 0;
  const i = jRo(e);
  n.lastFetchAtMs = i, e.storageService.store(GLh(e, t), String(i), -1, 1), HLh(e.gitContextService, t);
}
var qLh,
  VRo,
  zLh,
  KLh,
  jnr,
  nx_ = W({
    "remoteRefsFreshness.js"() {
      "use strict";

      I(), gn(), WLh(), qLh = "glass.remoteRefsFetchedAt.", VRo = 1800 * 1e3, zLh = 4, KLh = 60 * 1e3, jnr = new WeakMap();
    }
  });
function ix_(e, t) {
  const n = t.trim().toLowerCase();
  if (!n) return e;
  const i = [],
    r = [];
  for (const s of e) {
    const o = s.toLowerCase();
    o === n ? i.push(s) : o.includes(n) && r.push(s);
  }
  return [...i, ...r];
}
var Vnr,
  YLh,
  XLh,
  ZLh,
  rx_ = W({
    "localAgentBranchOptionsTracker.js"() {
      "use strict";

      I(), gn(), we(), bu(), Ui(), di(), d0(), L1(), VI_(), WLh(), nx_(), Vnr = 10, YLh = "glass.localRepoBranchRecency.", XLh = 2e3, ZLh = class extends Ee {
        constructor(e, t, n, i, r, s, o, a) {
          super(), this._workspaceIdentifier = e, this._gitContextService = t, this._scmService = n, this._workspaceContextService = i, this._workspaceMetadataService = r, this._storageService = s, this._workspaceTrustManagementService = o, this._remoteAuthority = a, this._defaultBranches = new zd([]), this.defaultBranches = this._defaultBranches, this._branchOptionsByRepo = new zd([]), this.branchOptionsByRepo = this._branchOptionsByRepo, this._branchStateByRepo = new Map(), this._trackedRepoPaths = [], this._trackedRepoPathsSet = new Set(), this._idleBranchOptionsPrewarm = this._register(new on()), this._refreshTrackedRepoPaths(), this._register(this._workspaceMetadataService.onDidChangeMetadata(c => {
            c.metadata.workspaceId === this._workspaceIdentifier.id && this._refreshTrackedRepoPaths();
          })), this._register(this._workspaceContextService.onDidChangeWorkspaceFolders(() => {
            this._refreshTrackedRepoPaths();
          })), this._register(this._scmService.onDidAddRepository(() => this._refreshTrackedRepoPaths())), this._register(this._scmService.onDidRemoveRepository(() => this._refreshTrackedRepoPaths())), this._register(this._scmService.onDidUpdateRepository(() => this._refreshTrackedRepoPaths())), this._register(this._gitContextService.onDidChangeCachedBranch(({
            cwd: c,
            branch: l
          }) => {
            !c || !this._trackedRepoPathsSet.has(c) || this._updateCurrentBranchForRepoPath(c, l);
          })), this._register(this._gitContextService.onDidRunGitStatus(c => this._invalidateBranchCache(c))), this._register(this._gitContextService.onDidGitHeadChange(c => this._invalidateBranchCache(c)));
        }
        setQuery(e, t) {
          if (!this._trackedRepoPathsSet.has(e)) return;
          const n = this._ensureBranchState(e),
            i = t.trim();
          i.length === 0 && this._gitContextService.refreshCurrentBranch({
            cwd: e
          }), n.defaultBranchResolved || this._fetchDefaultBranch(e);
          const r = n.query !== i,
            s = n.allBranches === void 0 && !n.isLoading,
            o = !s && !n.isLoading && this._isBranchCacheStale(n);
          if (!(!r && !s && !o)) {
            if (n.query = i, n.page = 1, s || o) {
              this._fetchBranchOptions(e, {
                initial: s
              });
              return;
            }
            this._syncBranchOptionsByRepoReactive();
          }
        }
        notifyBranchPickerOpened(e) {
          if (!this._trackedRepoPathsSet.has(e)) return;
          const t = this._ensureBranchState(e),
            n = {
              gitContextService: this._gitContextService,
              storageService: this._storageService,
              workspaceTrustManagementService: this._workspaceTrustManagementService,
              remoteAuthority: this._remoteAuthority
            },
            i = ex_(n, e),
            r = i !== void 0 && (t.fetchedAtMs === void 0 || i > t.fetchedAtMs);
          r && (YI_(this._gitContextService, e, i), t.fetchedAtMs = void 0), (r || !t.hasRemoteNames && !t.remoteNamesPending) && this._fetchBranchOptions(e, {
            initial: t.allBranches === void 0,
            reuseFreshNames: !0
          });
          const s = JI_(n, e);
          s && this._subscribeToRemoteRefsAttempt(e, s);
        }
        primeBranchPicker(e) {
          if (!this._trackedRepoPathsSet.has(e)) return;
          const t = this._ensureBranchState(e);
          t.hasRemoteNames || t.remoteNamesPending || this._fetchBranchOptions(e, {
            initial: t.allBranches === void 0,
            reuseFreshNames: !0
          });
        }
        async loadMore(e) {
          if (!this._trackedRepoPathsSet.has(e)) return;
          const t = this._ensureBranchState(e),
            n = this._applyBranchFilters(t);
          Math.min(n.length, t.page * WRo) >= n.length || (t.page += 1, this._syncBranchOptionsByRepoReactive());
        }
        async refresh(e) {
          this._trackedRepoPathsSet.has(e) && (await this._fetchBranchOptions(e, {
            initial: !1
          }));
        }
        recordSelection(e, t) {
          if (!this._trackedRepoPathsSet.has(e)) return;
          const n = this._ensureBranchState(e),
            i = t.trim();
          if (!i) return;
          const r = [i, ...this._loadRecency(e).filter(s => s !== i)].slice(0, Vnr);
          n.recency = r, this._saveRecency(e, r), this._syncBranchOptionsByRepoReactive();
        }
        _recencyStorageKey(e) {
          return `${YLh}${e}`;
        }
        _loadRecency(e) {
          const t = this._storageService.get(this._recencyStorageKey(e), -1);
          if (!t) return [];
          try {
            const n = JSON.parse(t);
            return Array.isArray(n) ? n.filter(i => typeof i == "string").slice(0, Vnr) : [];
          } catch {
            return [];
          }
        }
        _saveRecency(e, t) {
          this._storageService.store(this._recencyStorageKey(e), JSON.stringify(t.slice(0, Vnr)), -1, 1);
        }
        _resolveWorkspaceFolderRepoPaths() {
          const e = new Map();
          for (const t of this._workspaceContextService.getWorkspace().folders) {
            const n = this._scmService.getRepository(t.uri)?.provider.rootUri,
              i = n && Szt(n);
            i && i.trim().length > 0 && e.set(i, !0);
          }
          return [...e.keys()];
        }
        _resolveScmRepoPathsForAnchors(e) {
          const t = new Map();
          for (const n of this._scmService.repositories) {
            const i = n.provider.rootUri,
              r = i && Szt(i).trim();
            if (!(!i || !r)) {
              for (const s of e) if (P3(s, i) || P3(i, s)) {
                t.set(r, !0);
                break;
              }
            }
          }
          return [...t.keys()];
        }
        _refreshTrackedRepoPaths() {
          const e = this._workspaceMetadataService.getMetadata(this._workspaceIdentifier),
            t = e?.trackedGitRepos ?? [],
            n = new Map(t.map(h => [h.repoPath.trim(), h.repoUrl])),
            i = t.map(h => h.repoPath.trim()).filter(h => h.length > 0),
            r = this._workspaceContextService.getWorkspace().folders,
            s = this._resolveWorkspaceFolderRepoPaths(),
            o = e?.paths ?? [],
            a = [...r.map(h => h.uri), ...o.map(h => h.uri)],
            c = mk(this._workspaceIdentifier) && a.length > 0 ? this._resolveScmRepoPathsForAnchors(a) : [],
            l = mk(this._workspaceIdentifier) ? [...new Set([...i, ...s, ...c])].filter(h => h.length > 0) : i.length > 0 ? [...new Set(i)] : s,
            u = new Set(l);
          for (const h of this._branchStateByRepo.keys()) u.has(h) || this._branchStateByRepo.delete(h);
          this._trackedRepoPaths = l, this._trackedRepoPathsSet = u;
          for (const h of l) {
            const p = this._ensureBranchState(h),
              g = qzt(this._gitContextService.getCachedCurrentBranch({
                cwd: h
              }));
            g && (p.currentBranch = g, p.currentBranchResolved = !0);
          }
          this._setDefaultBranches(l.map(h => {
            const p = n.get(h);
            return {
              repoPath: h,
              branch: this._branchStateByRepo.get(h)?.currentBranch,
              ...(p ? {
                repoUrl: p
              } : {})
            };
          })), this._syncBranchOptionsByRepoReactive();
          for (const h of l) this._gitContextService.getOrFetchCurrentBranch({
            cwd: h
          }).catch(() => {}).then(p => this._updateCurrentBranchForRepoPath(h, p));
          this._scheduleIdleBranchOptionsPrewarm();
        }
        _scheduleIdleBranchOptionsPrewarm() {
          this._store.isDisposed || this._idleBranchOptionsPrewarm.value !== void 0 || !this._trackedRepoPaths.some(t => {
            const n = this._branchStateByRepo.get(t);
            return n === void 0 || n.allBranches === void 0 && !n.isLoading || !n.defaultBranchResolved;
          }) || (this._idleBranchOptionsPrewarm.value = jfe(() => {
            if (this._idleBranchOptionsPrewarm.clear(), !this._store.isDisposed) for (const t of this._trackedRepoPaths) this._prewarmBranchOptions(t);
          }, XLh));
        }
        _prewarmBranchOptions(e) {
          const t = this._ensureBranchState(e);
          t.defaultBranchResolved || this._fetchDefaultBranch(e), !(t.isLoading || t.allBranches !== void 0) && this._fetchBranchOptions(e, {
            initial: !0,
            localOnly: !0
          });
        }
        _ensureBranchState(e) {
          let t = this._branchStateByRepo.get(e);
          if (!t) {
            const n = qzt(this._gitContextService.getCachedCurrentBranch({
              cwd: e
            }));
            t = {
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
              recency: this._loadRecency(e)
            }, this._branchStateByRepo.set(e, t);
          }
          return t;
        }
        _subscribeToRemoteRefsAttempt(e, t) {
          const n = this._ensureBranchState(e);
          n.remoteRefsAttemptSubscription !== t && (n.remoteRefsAttemptSubscription = t, t.then(i => {
            !i || this._store.isDisposed || !this._trackedRepoPathsSet.has(e) || (n.fetchedAtMs = void 0, this._fetchBranchOptions(e, {
              initial: !1,
              reuseFreshNames: !0
            }));
          }));
        }
        _isBranchCacheStale(e) {
          return e.fetchedAtMs === void 0 || Date.now() - e.fetchedAtMs >= GRo;
        }
        _invalidateBranchCache(e) {
          if (!this._trackedRepoPathsSet.has(e)) return;
          HLh(this._gitContextService, e);
          const t = this._branchStateByRepo.get(e);
          t && (t.fetchedAtMs = void 0);
        }
        _updateCurrentBranchForRepoPath(e, t) {
          const n = qzt(t),
            i = this._branchStateByRepo.get(e);
          i && (i.currentBranch = n, i.currentBranchResolved = !0, n !== void 0 && i.allBranches !== void 0 && i.hasRemoteNames && !i.isLoading && !i.allBranches.includes(n) && this._fetchBranchOptions(e, {
            initial: !1
          })), this._setDefaultBranches(this._defaultBranches.value.map(r => r.repoPath === e ? {
            repoPath: e,
            branch: n,
            ...(r.repoUrl ? {
              repoUrl: r.repoUrl
            } : {})
          } : r)), this._syncBranchOptionsByRepoReactive();
        }
        async _fetchDefaultBranch(e) {
          const t = this._ensureBranchState(e),
            n = qzt(await this._gitContextService.getDefaultBranch({
              cwd: e,
              withoutOrigin: !0
            }).catch(() => {}));
          if (this._store.isDisposed) return;
          const i = t.defaultBranchResolved,
            r = n !== void 0 && t.defaultBranch !== n;
          t.defaultBranchResolved = !0, n !== void 0 && (t.defaultBranch = n), (r || !i) && this._syncBranchOptionsByRepoReactive();
        }
        async _fetchBranchOptions(e, t) {
          const n = this._ensureBranchState(e),
            i = ++n.generation;
          n.remoteNamesPending = t.localOnly !== !0, t.initial && (n.isLoading = !0, this._syncBranchOptionsByRepoReactive());
          try {
            const r = KI_({
                gitContextService: this._gitContextService,
                repoPath: e,
                reuseFresh: t.initial || t.reuseFreshNames === !0
              }),
              s = await r.localOnly;
            if (n.generation !== i || this._store.isDisposed || s === void 0 || ((t.initial || n.allBranches === void 0) && (n.allBranches = s, n.hasRemoteNames = !1, this._syncBranchOptionsByRepoReactive()), t.localOnly)) return;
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
        _applyBranchFilters(e) {
          const t = e.allBranches ?? [];
          if (e.query.length > 0) return ix_(t, e.query);
          const n = this._applyRecencyOrder(t, e.recency);
          return this._pinDefaultAndCurrentFirst({
            names: n,
            defaultBranch: e.defaultBranch,
            currentBranch: e.currentBranch
          });
        }
        _applyRecencyOrder(e, t) {
          if (t.length === 0) return e;
          const n = new Map(t.map((i, r) => [i, r]));
          return [...e].sort((i, r) => {
            const s = n.get(i),
              o = n.get(r);
            return s !== void 0 && o !== void 0 ? s - o : s !== void 0 ? -1 : o !== void 0 ? 1 : 0;
          });
        }
        _pinDefaultAndCurrentFirst(e) {
          const {
              names: t,
              defaultBranch: n,
              currentBranch: i
            } = e,
            r = [],
            s = new Set();
          return n && t.includes(n) && (r.push(n), s.add(n)), i && i !== n && t.includes(i) && (r.push(i), s.add(i)), r.length === 0 ? t : [...r, ...t.filter(o => !s.has(o))];
        }
        _buildBranchOptionsState(e) {
          if (e.allBranches === void 0) return e.isLoading ? this._buildLoadingShell(e) : void 0;
          const t = this._applyBranchFilters(e),
            n = Math.min(t.length, Math.max(1, e.page) * WRo),
            i = t.slice(0, n),
            {
              currentBranch: r,
              defaultBranch: s
            } = e;
          return {
            branches: i.map(a => ({
              name: a,
              isDefault: !!s && a === s,
              isCurrent: !!r && a === r
            })),
            recentBranchNames: e.recency,
            query: e.query,
            page: e.page,
            hasMore: n < t.length,
            isLoading: e.isLoading,
            isLoadingMore: !1,
            isEmptyRepo: e.allBranches.length === 0,
            bootstrapBranch: r
          };
        }
        _buildLoadingShell(e) {
          return {
            branches: [],
            recentBranchNames: e.recency,
            query: e.query,
            page: e.page,
            hasMore: !1,
            isLoading: !0,
            isLoadingMore: !1,
            isEmptyRepo: !1,
            bootstrapBranch: e.currentBranch
          };
        }
        _setDefaultBranches(e) {
          Wd(this._defaultBranches.value, e) || this._defaultBranches.set(e);
        }
        _syncBranchOptionsByRepoReactive() {
          const e = this._trackedRepoPaths.map(t => {
            const n = this._branchStateByRepo.get(t);
            return {
              repoPath: t,
              branchOptions: n ? this._buildBranchOptionsState(n) : void 0
            };
          });
          Wd(this._branchOptionsByRepo.value, e) || this._branchOptionsByRepo.set(e);
        }
      };
    }
  });
function sx_(e) {
  for (const t of [0, 1]) for (const n of e.keys(0, t)) n.startsWith(XRo) && e.remove(n, 0);
  for (const t of [-1, 0, 1]) for (const n of [0, 1]) for (const i of e.keys(t, n)) i.startsWith(eNh) && e.remove(i, t);
  e.cursorDiskKVGetPrefixKeys(qnr).then(t => {
    for (const n of t) n.startsWith(o6n) || e.cursorDiskKVDelete(n);
  });
}
function ox_(e, t) {
  const n = t.slice(o6n.length);
  e.cursorDiskKVGetPrefixKeys(qnr).then(i => {
    for (const r of i) !r.startsWith(o6n) && r.endsWith(`/${n}`) && e.cursorDiskKVDelete(r);
  });
}
function ax_(e, t) {
  return {
    serialize: n => ux_(n) > zRo ? KRo : dx_(n),
    loadAsync: async () => {
      const n = await e.cursorDiskKVGet(t);
      if (n === void 0) return;
      const i = Wer(n);
      if (i === void 0 || i.expiresAt <= Date.now()) {
        e.cursorDiskKVDelete(t);
        return;
      }
      return n.slice(i.valueOffset);
    },
    save: n => {
      n === KRo || n.length > zRo ? e.cursorDiskKVDelete(t) : e.cursorDiskKVSet(t, lTh(n, Date.now() + JLh)), ox_(e, t);
    }
  };
}
function cx_(e) {
  const t = e.includeCloudOnlyGlobalCommands ? "cloud" : "local";
  return e.targetEnvironment === void 0 ? t : `${t}.env-${e.targetEnvironment}`;
}
function lx_(e) {
  if (typeof e != "object" || e === null) return;
  const {
    displayName: t,
    logoUrl: n
  } = e;
  if (!(typeof t != "string" || t.length === 0)) return {
    displayName: t,
    ...(typeof n == "string" && n.length > 0 ? {
      logoUrl: n
    } : {})
  };
}
function ux_(e) {
  let t = 2;
  for (const n of e) {
    t += n.id.length + n.name.length, t += n.commandName?.length ?? 0, t += n.description?.length ?? 0;
    for (const i of n.searchAliases ?? []) t += i.length;
    n.pluginAttribution !== void 0 && (t += n.pluginAttribution.displayName.length, t += n.pluginAttribution.logoUrl?.length ?? 0), n.payload?.case === "cursor_skill" && (t += n.payload.filename.length, t += n.payload.displayName.length);
  }
  return t;
}
function dx_(e) {
  const t = e.map(n => {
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
  return JSON.stringify(t);
}
function hx_(e) {
  return JSON.parse(e).map(n => {
    const i = vJe(n.badgeAppearance),
      r = n.cursorSkillFilename ?? (n.type === "skill" ? zzt(n.id, "skill-") : void 0);
    return {
      id: n.id,
      name: n.name,
      commandName: n.commandName,
      searchAliases: n.searchAliases,
      description: n.description,
      type: n.type,
      slashSubject: n.slashSubject,
      badgeAppearance: i,
      pluginAttribution: lx_(n.pluginAttribution),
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
function zzt(e, t) {
  return e.startsWith(t) ? e.slice(t.length) : e;
}
function QLh(e) {
  return e.slashSubject === void 0 ? `fallback:${e.type ?? ""}:${e.id}` : `subject:${Z8e(e.slashSubject)}:${e.id}`;
}
function px_({
  currentItems: e,
  partialItems: t
}) {
  const n = new Map();
  for (const r of e) n.set(QLh(r), r);
  for (const r of t) n.set(QLh(r), r);
  const i = [...n.values()];
  return [...i.filter(r => r.type === "skill"), ...i.filter(r => r.type === "command"), ...i.filter(r => r.type === "subagent"), ...i.filter(r => r.type !== "skill" && r.type !== "command" && r.type !== "subagent")];
}
function mx_(e, t) {
  return qRo(e, t);
}
function qRo(e, t) {
  if (e === t || typeof e == "function" && typeof t == "function") return !0;
  if (e == null || t === null || t === void 0 || typeof e != typeof t || typeof e != "object") return !1;
  if (Array.isArray(e) || Array.isArray(t)) return !Array.isArray(e) || !Array.isArray(t) || e.length !== t.length ? !1 : e.every((r, s) => qRo(r, t[s]));
  const n = Object.keys(e).filter(r => r !== "lastUsedTime").sort(),
    i = Object.keys(t).filter(r => r !== "lastUsedTime").sort();
  return n.length !== i.length || n.some((r, s) => r !== i[s]) ? !1 : n.every(r => qRo(e[r], t[r]));
}