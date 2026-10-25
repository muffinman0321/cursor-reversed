function _Jv({
  composerDataHandle: t,
  agentLocation: e,
  worktreeManagerService: n,
  logService: i
}) {
  const r = zl(t, WbC),
    s = qbC(e),
    o = Qpc(() => o9(n.getWorktreesRoot()), [n]),
    a = GbC({
      agentLocation: s,
      composerState: r
    }),
    l = Qpc(() => ({
      ...r,
      worktreePath: a
    }), [r, a]),
    [c, u] = $bC(() => ({
      initialized: !1,
      paths: new Set(n.getWorktreeMetadataSnapshot().map(d => o9(d.path))),
      recentlyRemovedPaths: new Set()
    }));
  return cx(d => {
    const h = async () => {
      try {
        const p = await n.listCursorManagedWorktrees();
        if (d.isDisposed) return;
        const f = new Set(p.map(g => o9(g.path)));
        if (a) {
          const g = o9(a);
          if (!f.has(g) && R0v({
            normalizedPath: g,
            normalizedRoot: o
          })) {
            const _ = await n.getWorktree(a);
            if (d.isDisposed) return;
            _ && f.add(o9(_.path));
          }
        }
        u(g => {
          const _ = new Set(g.recentlyRemovedPaths);
          for (const b of f) _.delete(b);
          if (g.initialized && g.paths.size === f.size && g.recentlyRemovedPaths.size === _.size) {
            let b = !0;
            for (const y of f) if (!g.paths.has(y)) {
              b = !1;
              break;
            }
            if (b) {
              for (const y of _) if (!g.recentlyRemovedPaths.has(y)) {
                b = !1;
                break;
              }
            }
            if (b) return g;
          }
          return {
            initialized: !0,
            paths: f,
            recentlyRemovedPaths: _
          };
        });
      } catch (p) {
        d.isDisposed || i?.warn("[useComposerWorktreeMissing] list failed", p);
      }
    };
    h(), d.add(n.onDidCreateWorktree(p => {
      const f = o9(p.path);
      u(g => {
        if (!g.recentlyRemovedPaths.has(f)) return g;
        const _ = new Set(g.recentlyRemovedPaths);
        return _.delete(f), {
          ...g,
          recentlyRemovedPaths: _
        };
      }), h();
    })), d.add(n.onDidRemoveWorktree(p => {
      const f = o9(p);
      u(g => {
        if (g.recentlyRemovedPaths.has(f)) return g;
        const _ = new Set(g.recentlyRemovedPaths);
        return _.add(f), {
          ...g,
          recentlyRemovedPaths: _
        };
      }), h();
    })), d.add(n.onDidUpdateWorktreeMetadata(() => {
      h();
    }));
  }, [o, a, i, n]), Qpc(() => zbC({
    composerState: l,
    cursorManagedRoot: o,
    worktreePathsState: c
  }), [l, o, c]);
}
var btn,
  bJv = L({
    "use-composer-worktree-missing.react.js"() {
      "use strict";

      E(), zOn(), WA(), zf(), btn = {
        isMissing: !1,
        missingWorktreePath: void 0
      };
    }
  });
function yJv(t, e, n) {
  const i = t === void 0 ? void 0 : Yxn(t);
  if (i === void 0) return !1;
  const r = e.getPortServingWorkspace(i);
  return r === void 0 || r === n;
}
var SJv = L({
    "local-dev-url.js"() {
      "use strict";

      E(), PO();
    }
  }),
  u8i,
  X6s,
  kJv = L({
    "glass-local-server-service.js"() {
      "use strict";

      E(), bi(), qt(), Ve(), Un(), kt(), PO(), D$(), hEl(), ume(), SJv(), u8i = gl("glassLocalServerService"), X6s = class extends at {
        constructor(t, e, n) {
          super(), this.probeService = t, this.browserViewStore = e, this.ownershipService = n, this.checks = new Map(), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this.viewLoadListeners = this._register(new ua()), this._register(n.onDidChangeServedPorts(() => this.check([...this.checks.keys()]))), this._register(e.onDidCreateView(i => this.listenToLoads(i))), this._register(e.onDidDestroyView(i => this.viewLoadListeners.deleteAndDispose(i)));
          for (const i of e.getAllViewIds()) this.listenToLoads(i);
        }
        checkNew(t) {
          const e = new Set();
          for (const n of t) {
            const i = Yxn(n);
            i !== void 0 && !this.checks.has(i) && e.add(i);
          }
          this.check([...e]);
        }
        isServedLocalDevUrl(t, e) {
          if (!yJv(t, this.ownershipService, e)) return !1;
          const n = Yxn(t);
          return n !== void 0 && this.checks.get(n)?.served === !0;
        }
        isUnserved(t) {
          const e = Yxn(t);
          return e !== void 0 && this.checks.get(e)?.served === !1;
        }
        listenToLoads(t) {
          const e = this.browserViewStore.getView(t);
          e !== void 0 && this.viewLoadListeners.set(t, e.onDidFinishLoad(() => {
            const n = Yxn(e.getTabState()?.url || e.getURL());
            n !== void 0 && this.check([n]);
          }));
        }
        check(t) {
          if (t.length === 0) return;
          let e = this.queued;
          e === void 0 && (e = this.queued = new Map(), queueMicrotask(() => this.capture()));
          for (const n of t) if (!e.has(n)) {
            const i = {
              served: this.checks.get(n)?.served
            };
            this.checks.set(n, i), e.set(n, i);
          }
        }
        capture() {
          const t = this.queued;
          this.queued = void 0, !(t === void 0 || this._store.isDisposed) && this.probeService.captureLocalListeningPorts().then(e => {
            if (!this._store.isDisposed) {
              for (const [n, i] of t) i.served = e.status === "unavailable" || e.ports.includes(n);
              this._onDidChange.fire();
            }
          }, Sr);
        }
      }, X6s = Ae([F(0, zvs), F(1, QS), F(2, FG)], X6s), Cn(u8i, X6s, 2, 1);
    }
  });
import { c as Zpc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as wJv, useEffect as CJv, useRef as VbC, useSyncExternalStore as TJv } from "./react-runtime/react/esm-index-production.js";
function EJv(t) {
  if (t === void 0) return;
  const e = dg(t, dh),
    n = HO(QS),
    i = HO(FG),
    r = AJv(e);
  if (r === void 0) return;
  const s = Jpc(n, r);
  yJv(s, i, t.workspaceIdentifier.id) && !HO(u8i).isUnserved(s) && jcc(r);
}
function IJv(t) {
  const e = Zpc(16),
    {
      workspace: n,
      agentId: i,
      suppress: r
    } = t,
    s = r === void 0 ? !1 : r,
    o = Np(n, dh),
    a = xJv(o);
  let l;
  e[0] !== a || e[1] !== i || e[2] !== n ? (l = {
    workspace: n,
    activeBrowserId: a,
    agentId: i
  }, e[0] = a, e[1] = i, e[2] = n, e[3] = l) : l = e[3];
  const c = RJv(l),
    u = Qe(QS),
    d = Np(n, Lc);
  let h;
  e[4] !== i || e[5] !== u || e[6] !== d || e[7] !== o ? (h = S => {
    o !== void 0 && (jcc(S.browserId), CLs(S.browserId, {
      showHint: !0,
      source: "pill"
    }), u.setActiveViewId(S.browserId), o.activateApp("browser", {
      agentId: i
    }), d?.trace(`[design-mode-pill] armed ${S.browserId} (${S.url})`));
  }, e[4] = i, e[5] = u, e[6] = d, e[7] = o, e[8] = h) : h = e[8];
  const p = h;
  let f;
  e: {
    if (s || c === void 0) {
      let k;
      e[9] === Symbol.for("react.memo_cache_sentinel") ? (k = {
        kind: "hidden"
      }, e[9] = k) : k = e[9], f = k;
      break e;
    }
    let S;
    e[10] !== p || e[11] !== c ? (S = {
      kind: "open_design_mode",
      label: "Design Mode",
      onClick: () => p(c)
    }, e[10] = p, e[11] = c, e[12] = S) : S = e[12], f = S;
  }
  const g = f,
    _ = s ? c?.browserId : void 0;
  let b, y;
  return e[13] !== _ ? (b = () => {
    if (_ !== void 0) return VHv(_, !0), () => VHv(_, !1);
  }, y = [_], e[13] = _, e[14] = b, e[15] = y) : (b = e[14], y = e[15]), CJv(b, y), g;
}
function KbC(t, e) {
  const n = Zpc(10),
    i = ji(t, dh),
    r = xJv(i);
  let s;
  n[0] !== r || n[1] !== e || n[2] !== t ? (s = {
    workspace: t,
    activeBrowserId: r,
    agentId: e
  }, n[0] = r, n[1] = e, n[2] = t, n[3] = s) : s = n[3];
  const o = RJv(s);
  let a;
  n[4] !== o ? (a = () => o !== void 0 && NrC(o.browserId), n[4] = o, n[5] = a) : a = n[5];
  const l = Lp(YHv, a),
    c = o !== void 0 && !l,
    u = Qe(fC);
  let d, h;
  n[6] !== c || n[7] !== u ? (d = () => (c ? u.setContext(e1s.key, !0) : u.deleteContext(e1s.key), () => u.deleteContext(e1s.key)), h = [c, u], n[6] = c, n[7] = u, n[8] = d, n[9] = h) : (d = n[8], h = n[9]), CJv(d, h);
}
function xJv(t) {
  const e = Zpc(4);
  let n;
  e[0] !== t ? (n = o => {
    if (t === void 0) return YbC;
    const a = t.manager.subscribe("activeTabIdChanged", () => o()),
      l = t.panes.tilingManager.subscribe("panel-focused", () => o());
    return () => {
      a(), l();
    };
  }, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== t ? (r = () => t === void 0 ? void 0 : AJv(t), e[2] = t, e[3] = r) : r = e[3];
  const s = r;
  return TJv(i, s, s);
}
function YbC() {}
function AJv(t) {
  const e = t.getActiveTabId();
  if (!e) return;
  const n = t.manager.getTab({
    groupId: Ds,
    tabId: e
  });
  return n?.kind === Ot.Browser ? n.props.browserId : void 0;
}
function Jpc(t, e) {
  const n = t.getView(e),
    i = n?.getTabState();
  if (!(!n || i?.loadError)) return i?.url ?? n.getURL();
}
function XbC(t) {
  const {
    activeBrowserId: e,
    agentId: n,
    browserViewStore: i,
    ownershipService: r,
    agentRepositoryService: s,
    designAnnotationService: o,
    localServerService: a,
    workspaceId: l
  } = t;
  if (l === void 0 || e === void 0 || PrC(e) || o.getDesignModeSessionAgentId(e) !== void 0) return;
  const c = Jpc(i, e);
  if (!a.isServedLocalDevUrl(c, l)) return;
  const u = r.getBrowserOwner(e);
  if (!(u !== void 0 && u !== (n ?? uh) && s.getAgentHeader(u)?.environment.value.id !== l)) return {
    url: c,
    browserId: e
  };
}
function RJv({
  workspace: t,
  activeBrowserId: e,
  agentId: n
}) {
  const i = Qe(QS),
    r = Qe(FG),
    s = Qe(oa),
    o = Qe(cK),
    a = Qe(u8i),
    l = t?.workspaceIdentifier.id,
    c = VbC(void 0),
    u = wJv(() => {
      const h = XbC({
          activeBrowserId: e,
          agentId: n,
          browserViewStore: i,
          ownershipService: r,
          agentRepositoryService: s,
          designAnnotationService: o,
          localServerService: a,
          workspaceId: l
        }),
        p = c.current;
      return p?.url === h?.url && p?.browserId === h?.browserId ? p : (c.current = h, h);
    }, [e, n, s, i, o, a, r, l]),
    d = wJv(h => {
      const p = new Pt();
      p.add(a.onDidChange(h));
      const f = p.add(new ei()),
        g = () => {
          const _ = e === void 0 ? void 0 : i.getView(e);
          if (e === void 0 || _ === void 0) {
            f.clear();
            return;
          }
          const b = Jpc(i, e);
          a.checkNew(b === void 0 ? [] : [b]);
          const y = new Pt();
          y.add(_.onDidFinishLoad(h)), y.add(_.onDidFailLoad(h)), f.value = y;
        };
      return p.add(r.onDidChangeBrowserOwners(h)), p.add(r.onDidChangeServedPorts(h)), p.add(s.agents.onChange(h)), p.add(KHv(h)), p.add(o.onDidChange(h)), p.add(i.onDidDestroyView(MrC)), p.add(i.onDidCreateView(_ => {
        _ === e && (g(), h());
      })), g(), () => {
        p.dispose();
      };
    }, [e, s, i, o, a, r]);
  return TJv(d, u, u);
}
var d8i = L({
  "use-design-mode-pill.react.js"() {
    "use strict";

    E(), Ve(), D$(), ul(), jIt(), GPs(), ume(), Av(), hee(), ax(), kJv(), Cu(), rx(), dx(), l_(), SJv(), W5n(), Yn(), w_();
  }
});
function emc(t) {
  if (t) return t.toLowerCase().includes("git provider is not available") ? "gitProviderUnavailable" : wIl(t) ? "notGitRepository" : "unknown";
}
function QbC(t) {
  return !!t.snapshotError && t.visibleFileCount === 0;
}
function PJv(t) {
  return !t.isCloudAgent || t.snapshotErrorKind === "notGitRepository" ? !1 : t.workspaceConnectionState === "reconnecting" || t.workspaceConnectionState === "repairing" || t.workspaceConnectionState === "disconnected" || t.workspaceConnectionState === "preparing" && t.machineReachabilityStatus === "private-worker" || t.repositoryCount === 0 && t.hasSnapshotError && t.snapshotErrorKind === "gitProviderUnavailable";
}
function MJv(t) {
  return t.isCloudAgent && t.snapshotErrorKind !== "notGitRepository" && (t.machineReachabilityStatus === "unreachable" || PJv(t)) && t.machineReachabilityStatus !== "forbidden" && t.machineReachabilityStatus !== "private-worker";
}
function ZbC(t) {
  switch (t) {
    case "gitProviderUnavailable":
      return "Loading changes...";
    case "notGitRepository":
      return "This folder is not a git repository. Run `git init` to track changes and create pull requests";
    case "unknown":
      return "Failed to load changes";
    default:
      return t;
  }
}
function DJv(t) {
  return t === void 0 ? "unset" : t ? "true" : "false";
}
function JbC(t) {
  return [`gitEnabled=${DJv(t.gitEnabledConfig)}`, `gitMissing=${DJv(t.gitMissingContextKey)}`, `hasGitContextProvider=${t.hasGitContextProvider}`].join(", ");
}
var NJv = L({
  "diff-tab-error-state.js"() {
    "use strict";

    E(), cVv();
  }
});
function eyC(t) {
  if (t.autoBranch !== !1) return;
  const e = t.localStateBranch?.trim() ?? "";
  return eXa(e) ? e : void 0;
}
var tyC = L({
  "cloud-agent-pinned-diff-base.js"() {
    "use strict";

    E(), zo();
  }
});
import { c as nyC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as iyC, useState as ryC } from "./react-runtime/react/esm-index-production.js";
function syC(t, e) {
  let n = nmc.get(t);
  n || (n = new Map(), nmc.set(t, n));
  const i = n.get(e);
  if (i) return i;
  const r = t.backgroundComposerClient().then(s => s.getBackgroundComposerInfo(new xqe({
    bcId: e
  }))).then(s => eyC({
    autoBranch: s.composer?.autoBranch,
    localStateBranch: s.composer?.localStateBranch
  }));
  return n.set(e, r), r.catch(() => {
    n.get(e) === r && n.delete(e);
  }), r;
}
function oyC(t, e) {
  const n = nyC(7),
    i = Np(t, Ql),
    [r, s] = ryC(null);
  let o, a;
  n[0] !== i || n[1] !== e ? (o = () => {
    if (!e || !i) return;
    let c = !1;
    return syC(i, e).then(u => {
      c || s({
        bcId: e,
        ref: u
      });
    }, () => {
      c || s({
        bcId: e,
        ref: void 0
      });
    }), () => {
      c = !0;
    };
  }, a = [i, e], n[0] = i, n[1] = e, n[2] = o, n[3] = a) : (o = n[2], a = n[3]), iyC(o, a);
  let l;
  e: {
    if (!e || !i) {
      l = LJv;
      break e;
    }
    if (r?.bcId !== e) {
      let u;
      n[4] === Symbol.for("react.memo_cache_sentinel") ? (u = {
        pinnedBaseCommit: void 0,
        isResolving: !0
      }, n[4] = u) : u = n[4], l = u;
      break e;
    }
    let c;
    n[5] !== r.ref ? (c = {
      pinnedBaseCommit: r.ref,
      isResolving: !1
    }, n[5] = r.ref, n[6] = c) : c = n[6], l = c;
  }
  return l;
}
function tmc(t, e) {
  const n = Gm(e?.startedAsNewProject);
  return oyC(t, e !== void 0 && e.source === "cloud" && n === !0 ? e.id : null);
}
var LJv,
  nmc,
  imc = L({
    "use-cloud-agent-pinned-diff-base.react.js"() {
      "use strict";

      E(), Hu(), jc(), kd(), Yn(), tyC(), LJv = Object.freeze({
        pinnedBaseCommit: void 0,
        isResolving: !1
      }), nmc = new WeakMap();
    }
  });
import { c as ayC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as lyC, useState as OJv } from "./react-runtime/react/esm-index-production.js";
function rmc(t) {
  return t.pinnedBaseCommit !== void 0 ? {
    kind: "runDefault"
  } : {
    kind: "branch",
    branchName: t.branchName,
    repoUrl: t.repoUrl
  };
}
function cyC(t, e, n) {
  return `${t}\0${e ?? ""}\0${n ?? ""}`;
}
function uyC(t, e, n) {
  let i = amc.get(t);
  i || (i = new Map(), amc.set(t, i));
  const r = i.get(e);
  if (r) return r;
  const s = t.backgroundComposerClient().then(a => a.getOptimizedDiffDetails(n)).then(a => ({
    diffs: Cjf(a.diff?.diffs ?? []),
    fileContentsOmitted: a.diff?.fileContentsOmitted === !0
  }));
  i.set(e, s);
  const o = () => {
    i.get(e) === s && i.delete(e);
  };
  return s.then(o, o), s;
}
function smc(t, e, n) {
  const i = ayC(21),
    {
      target: r,
      enabled: s
    } = n,
    o = r.kind === "branch" ? r.branchName : void 0,
    a = r.kind === "branch" ? r.repoUrl : void 0,
    l = Np(t, Ql),
    [c, u] = OJv(null);
  let d;
  i[0] !== e || i[1] !== o || i[2] !== a ? (d = e ? cyC(e, o, a) : null, i[0] = e, i[1] = o, i[2] = a, i[3] = d) : d = i[3];
  const h = d,
    p = !!(s && e && h && l);
  let f;
  i[4] !== l || i[5] !== s || i[6] !== h ? (f = {
    key: h,
    aiService: l,
    enabled: s
  }, i[4] = l, i[5] = s, i[6] = h, i[7] = f) : f = i[7];
  const [g, _] = OJv(f);
  (g.key !== h || g.aiService !== l || g.enabled !== s) && (_({
    key: h,
    aiService: l,
    enabled: s
  }), p && c?.status === "error" && u(null));
  let b, y;
  i[8] !== l || i[9] !== e || i[10] !== o || i[11] !== s || i[12] !== h || i[13] !== a ? (b = () => {
    if (!s || !e || !h || !l) return;
    let k = !1;
    return (async () => {
      try {
        const w = await uyC(l, h, new CIn({
          bcId: e,
          excludeBeforeAfterDiffs: !1,
          branchName: o,
          repoUrl: a
        }));
        if (k) return;
        u({
          key: h,
          status: "loaded",
          ...w
        });
      } catch {
        k || u(w => w?.key === h && w.status === "loaded" ? w : {
          key: h,
          status: "error",
          diffs: omc,
          fileContentsOmitted: !1
        });
      }
    })(), () => {
      k = !0;
    };
  }, y = [l, e, o, a, s, h], i[8] = l, i[9] = e, i[10] = o, i[11] = s, i[12] = h, i[13] = a, i[14] = b, i[15] = y) : (b = i[14], y = i[15]), lyC(b, y);
  let S;
  e: {
    if (!s || !e || !l || c === null || c.key !== h) {
      let w;
      i[16] === Symbol.for("react.memo_cache_sentinel") ? (w = {
        status: "loading",
        diffs: omc,
        fileContentsOmitted: !1
      }, i[16] = w) : w = i[16], S = w;
      break e;
    }
    let k;
    i[17] !== c.diffs || i[18] !== c.fileContentsOmitted || i[19] !== c.status ? (k = {
      status: c.status,
      diffs: c.diffs,
      fileContentsOmitted: c.fileContentsOmitted
    }, i[17] = c.diffs, i[18] = c.fileContentsOmitted, i[19] = c.status, i[20] = k) : k = i[20], S = k;
  }
  return S;
}
var omc,
  amc,
  lmc = L({
    "use-cloud-cached-composer-diff.react.js"() {
      "use strict";

      E(), Hu(), Tjf(), jc(), Yn(), omc = [], amc = new WeakMap();
    }
  });
function cmc(t) {
  return !!t?.prUrl?.trim();
}
function dyC(t) {
  const e = t?.baseBranch?.trim() ?? "";
  return !!t?.branchName?.trim() && (!!e || (t?.diffs?.length ?? 0) > 0);
}
function umc(t) {
  return cmc(t) || dyC(t);
}
var Q6s = L({
  "glass-diff-tab-visibility.js"() {
    "use strict";

    E();
  }
});
function Z6s(t) {
  const e = cmc(t.pullRequestState),
    n = !!(t.pullRequestState?.prUrl && !t.pullRequestState.isMerged && !t.pullRequestState.isClosed),
    i = Fms(t.pullRequestState?.mergeableState),
    r = n && i === "dirty",
    s = t.localUncommittedCount > 0 || t.localCommittedCount > 0 || (t.pullRequestState?.diffs?.length ?? 0) > 0;
  return {
    hasPullRequest: e,
    hasOpenPr: n,
    hasMergeConflictsOnOpenPr: r,
    hasWorkForPullRequest: s,
    showCreatePr: s && !n && !e
  };
}
function dmc(t) {
  if (!t.isCloudAgent || t.pullRequestState === void 0 || t.pullRequestState.prUrl?.trim()) return !1;
  const e = t.pullRequestState.baseBranch?.trim() || t.fallbackBaseBranch?.trim() || "";
  if (e.length === 0) return !1;
  const n = t.createPrTargetBranch?.trim() || t.pullRequestState.branchName?.trim() || "";
  return n.length > 0 && n === e;
}
function hmc(t) {
  return t.createPrTargetsBaseBranch === !0 ? !1 : t.showCreatePr ? !0 : t.externalCommittedChanges && !t.isResolving && !t.hasPullRequest;
}
function FJv(t) {
  return t.isCloudAgent && !t.hasLocalCommittedChanges && !t.hasPullRequest;
}
function hyC(t) {
  if (!t.isResolving) return !1;
  const {
    showCreatePr: e,
    hasPullRequest: n
  } = Z6s(t);
  return hmc({
    showCreatePr: e,
    externalCommittedChanges: t.externalCommittedChanges,
    isResolving: !1,
    hasPullRequest: n,
    createPrTargetsBaseBranch: t.createPrTargetsBaseBranch
  });
}
var J6s = L({
  "glass-git-action-visibility.js"() {
    "use strict";

    E(), Bms(), Q6s();
  }
});
function BJv(t) {
  return t?.branchActions?.directCheckout !== void 0;
}
function UJv(t) {
  return t === void 0 ? !1 : t.header.source !== "cloud" || BJv(t);
}
var pmc = L({
  "agent-checkout-access.js"() {
    "use strict";

    E();
  }
});
function pyC(t) {
  if (t === void 0) return;
  const e = Date.parse(t);
  if (Number.isFinite(e)) return ewn(new Date(e), {
    longDateAfterDays: 30
  });
}
function myC(t) {
  const e = [t.authorLogin?.trim() || void 0, pyC(t.updatedAt)].filter(n => n !== void 0);
  return e.length === 0 ? void 0 : e.join(h8i);
}
var h8i,
  jJv = L({
    "pull-request-byline.js"() {
      "use strict";

      E(), Rt(), h8i = " \xB7 ";
    }
  });
function mmc(t, e) {
  const n = sV(e);
  return n === void 0 ? t : `${t}${h8i}#${n}`;
}
var $Jv = L({
  "pull-request-action-label.js"() {
    "use strict";

    E(), zo(), jJv();
  }
});
import { c as fyC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as gyC, useState as vyC } from "./react-runtime/react/esm-index-production.js";
function HJv(t) {
  const e = fyC(12),
    [n, i] = vyC(_yC),
    r = gyC(n);
  let s;
  e[0] !== n || e[1] !== t ? (s = n.has(t), e[0] = n, e[1] = t, e[2] = s) : s = e[2];
  const o = s;
  let a;
  e[3] !== t ? (a = () => r.current.has(t), e[3] = t, e[4] = a) : a = e[4];
  const l = a;
  let c;
  e[5] !== t ? (c = () => {
    if (r.current.has(t)) return;
    const f = {
        agentId: t
      },
      g = new Map(r.current);
    return g.set(t, f), r.current = g, i(g), f;
  }, e[5] = t, e[6] = c) : c = e[6];
  const u = c;
  let d;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (d = f => {
    const g = r.current;
    if (g.get(f.agentId) !== f) return !1;
    const _ = new Map(g);
    return _.delete(f.agentId), r.current = _, i(_), !0;
  }, e[7] = d) : d = e[7];
  const h = d;
  let p;
  return e[8] !== u || e[9] !== o || e[10] !== l ? (p = {
    isPending: o,
    isPendingNow: l,
    begin: u,
    end: h
  }, e[8] = u, e[9] = o, e[10] = l, e[11] = p) : p = e[11], p;
}
function _yC() {
  return new Map();
}
var WJv = L({
  "use-agent-pending-action-lock.react.js"() {
    "use strict";

    E();
  }
});
import { c as byC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function yyC(t) {
  const e = byC(15),
    {
      repoUrl: n,
      branchName: i
    } = t,
    r = XNn();
  let s;
  e[0] !== r || e[1] !== i || e[2] !== n ? (s = r.resolveBranch(n?.trim() ?? "", h2n(i) ?? ""), e[0] = r, e[1] = i, e[2] = n, e[3] = s) : s = e[3];
  const a = zu(s);
  let l;
  e[4] !== a ? (l = Mp.isResolved(a), e[4] = a, e[5] = l) : l = e[5];
  const c = !l;
  let u;
  e[6] !== a ? (u = Mp.isResolved(a) && a.value?.trim() || void 0, e[6] = a, e[7] = u) : u = e[7];
  const d = u;
  let h;
  e[8] !== i || e[9] !== d || e[10] !== n ? (h = d ? {
    prUrl: d,
    repoUrl: n,
    branchName: i ?? "",
    baseBranch: "",
    diffs: []
  } : void 0, e[8] = i, e[9] = d, e[10] = n, e[11] = h) : h = e[11];
  const f = kTs(h, d);
  let g;
  return e[12] !== c || e[13] !== f ? (g = {
    pullRequestState: f,
    isResolving: c
  }, e[12] = c, e[13] = f, e[14] = g) : g = e[14], g;
}
var SyC = L({
  "use-branch-pull-request-state.react.js"() {
    "use strict";

    E(), Hze(), Ug(), OOi(), KV(), kd();
  }
});
import { c as kyC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function GJv(t) {
  const e = kyC(11),
    {
      repoUrl: n,
      branchName: i,
      localUncommittedCount: r,
      localCommittedCount: s,
      authoritativePullRequestSource: o
    } = t,
    a = o?.state,
    l = Mp.isResolved(a),
    c = !o || l && !a.value,
    u = c ? n : void 0,
    d = c ? i : void 0;
  let h;
  e[0] !== u || e[1] !== d ? (h = {
    repoUrl: u,
    branchName: d
  }, e[0] = u, e[1] = d, e[2] = h) : h = e[2];
  const {
      pullRequestState: p,
      isResolving: f
    } = yyC(h),
    g = l && a.value ? a.value : p,
    _ = o && !l ? !0 : f;
  let b;
  e: {
    if (_) {
      b = !1;
      break e;
    }
    let k;
    e[3] !== s || e[4] !== r || e[5] !== g ? (k = Z6s({
      localUncommittedCount: r,
      localCommittedCount: s,
      pullRequestState: g
    }), e[3] = s, e[4] = r, e[5] = g, e[6] = k) : k = e[6], b = k.showCreatePr;
  }
  const y = b;
  let S;
  return e[7] !== _ || e[8] !== g || e[9] !== y ? (S = {
    pullRequestState: g,
    isResolving: _,
    showCreatePr: y
  }, e[7] = _, e[8] = g, e[9] = y, e[10] = S) : S = e[10], S;
}
var qJv = L({
  "use-branch-pull-request-visibility.react.js"() {
    "use strict";

    E(), Ug(), J6s(), SyC();
  }
});
import { c as wyC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function fmc(t) {
  const e = wyC(2);
  let n;
  e[0] !== t ? (n = () => t?.getHasUnpushedCommits() ?? !1, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  return Lp(t?.onDidChangeHasUnpushedCommits, i);
}
var gmc = L({
  "use-has-unpushed-commits.react.js"() {
    "use strict";

    E(), w_();
  }
});
import { c as CyC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function zJv(t) {
  const e = CyC(3),
    n = Gm(t?.environment),
    i = Gm(t?.location);
  let r;
  return e[0] !== n || e[1] !== i ? (r = n !== void 0 ? oTs(n, i) : !1, e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
var VJv = L({
  "use-is-worktree-agent-header.react.js"() {
    "use strict";

    E(), eee(), kd();
  }
});
import { useCallback as FYe, useEffect as TyC, useMemo as Wdt, useState as KJv, useSyncExternalStore as YJv } from "./react-runtime/react/esm-index-production.js";
function EyC(t) {
  const e = t.trim(),
    n = e.indexOf("/");
  if (!(n <= 0 || n >= e.length - 1)) return {
    remote: e.slice(0, n),
    branch: e.slice(n + 1)
  };
}
function IyC(t, e) {
  if (t === null) return null;
  switch (t) {
    case "fixMergeConflicts":
      return mmc("Fix Merge Conflicts", e);
    case "babysitPrInCloud":
      return null;
    case "fastForwardBranch":
      return Dzv;
    case "multitaskSplitPrs":
      return Mzv;
    case "createBranchAndCommit":
    case "createBranchCommitAndPush":
    case "createBranch":
    case "createPrWithChanges":
    case "createPr":
    case "commit":
    case "commitAndPush":
    case "push":
      return tFn[t].label;
    default:
      return t;
  }
}
function xyC(t) {
  if (t !== null) switch (t) {
    case "fixMergeConflicts":
      return "Fixing...";
    case "babysitPrInCloud":
      return;
    case "fastForwardBranch":
      return "Updating...";
    case "multitaskSplitPrs":
      return "Creating PRs...";
    case "createBranchAndCommit":
    case "createBranchCommitAndPush":
    case "createBranch":
    case "createPrWithChanges":
    case "createPr":
    case "commit":
    case "commitAndPush":
    case "push":
      return tFn[t].loadingLabel;
    default:
      return t;
  }
}
function AyC(t, e = !1) {
  const {
      workspace: n
    } = ox(),
    i = s6(t, Oc.Git),
    r = $y(i, iq),
    s = $y(i, ob),
    o = $y(i, _ie),
    a = Gm(o?.connectionState) ?? "connected",
    l = utn(r),
    c = Wdt(() => sFn(l), [l]),
    u = $y(i, Om),
    d = $y(i, Vu),
    h = $y(i, Zr),
    p = $y(i, Lc),
    f = Qe(el),
    g = t?.pullRequestState,
    _ = YJv(FYe(Wt => {
      if (!g) return () => {};
      const nn = g.onChange(Wt);
      return () => nn.dispose();
    }, [g]), FYe(() => g?.value, [g]), FYe(() => g?.value, [g])),
    b = _?.value,
    y = zu(t?.pullRequestStates ?? XJv),
    {
      activeBranchLabels: S,
      repoUrls: k
    } = G$(t?.header),
    w = t?.header.source === "draft",
    T = zl(t?.composerDataHandle, Wt => !!Wt?.data.glassDiffPreferViewCurrentGitState),
    I = mKv(r),
    A = YJv(FYe(Wt => {
      if (!r) return () => {};
      const nn = r.onDidChangeBranchContext(() => {
        Wt();
      });
      return () => nn.dispose();
    }, [r]), FYe(() => r?.getBaseBranch() ?? "", [r]), FYe(() => r?.getBaseBranch() ?? "", [r])),
    P = Ezv(I, A),
    M = t?.header.trackedGitRepos ?? QJv,
    N = zu(M),
    O = zJv(t?.header),
    U = Hdc({
      associatedBranchName: Ccs(N, c),
      currentBranch: I,
      preferLiveCheckout: w || O || T
    }),
    j = Wdt(() => KVv({
      associatedBranchName: w ? void 0 : S,
      currentWorkspaceBranchName: I,
      isViewingCurrentGitState: w || T
    }), [S, I, w, T]),
    $ = t?.header.source === "local" && !w && !O && j.shouldShowCurrentGitStateCta,
    H = iJv(r, "unstaged"),
    W = iJv(r, "staged"),
    z = FOs({
      service: r,
      scope: "committed"
    }),
    K = z.filePaths.length > 0,
    G = fmc(r),
    [Y, Q] = bN({
      key: Uh.DIFF_TAB_DEFAULT_ACTION,
      defaultValue: "auto"
    }),
    X = !$ && (H || W),
    ee = !$ && K,
    te = s5i(y),
    ie = Wdt(() => vtc({
      primaryState: _,
      pullRequestStatesSnapshot: te,
      branchName: U,
      repoPath: c
    }), [U, _, te, c]),
    re = kTs(Mp.isResolved(ie) ? ie.value : b),
    se = bpl(N, c) ?? k[0],
    oe = t?.header.source === "cloud",
    {
      pullRequestState: le,
      isResolving: ce,
      showCreatePr: ae
    } = GJv({
      repoUrl: se,
      branchName: U,
      localUncommittedCount: X ? 1 : 0,
      localCommittedCount: ee ? 1 : 0,
      authoritativePullRequestSource: oe ? {
        state: ie
      } : void 0
    }),
    de = emc(z.error),
    ue = !!z.error,
    pe = gYe(n, oe ? t?.header.id : void 0, {
      enabled: !!(oe && t)
    }),
    me = MJv({
      isCloudAgent: oe,
      repositoryCount: l.repositories.length,
      hasSnapshotError: ue,
      snapshotErrorKind: de,
      machineReachabilityStatus: pe.status,
      workspaceConnectionState: a
    }),
    fe = FJv({
      isCloudAgent: oe,
      hasLocalCommittedChanges: ee,
      hasPullRequest: !!le?.prUrl?.trim()
    }),
    {
      pinnedBaseCommit: be,
      isResolving: ge
    } = tmc(n, t?.header),
    _e = smc(n, oe ? t?.header.id ?? null : null, {
      target: rmc({
        pinnedBaseCommit: be,
        branchName: U,
        repoUrl: se || void 0
      }),
      enabled: (me || fe) && !ge
    }),
    Ee = me && _e.diffs.length > 0,
    ye = fe && _e.diffs.length > 0,
    Te = dmc({
      isCloudAgent: oe,
      createPrTargetBranch: U,
      pullRequestState: re,
      fallbackBaseBranch: A
    }),
    Ce = hmc({
      showCreatePr: ae,
      externalCommittedChanges: Ee || ye,
      isResolving: ce,
      hasPullRequest: !!le?.prUrl?.trim(),
      createPrTargetsBaseBranch: Te
    }),
    De = lFn({
      agentReference: t,
      statusReactive: t?.header.status
    }),
    Re = t?.header.source === "cloud" && De,
    Me = I.trim(),
    Fe = !UJv(t) || s === void 0 || c === void 0 || Me.length === 0 || Me === "HEAD" || X || Re,
    [we, $e] = KJv(cPt);
  Fe && we.kind !== "hidden" && $e(cPt), TyC(() => {
    if (Fe || s === void 0 || c === void 0) return;
    let Wt = !1;
    return (async () => {
      try {
        const nn = (await s.executeGitCommand(c, ["rev-parse", "--abbrev-ref", "--symbolic-full-name", "@{u}"], {
          caller: "GitActionPill.detectFastForwardBranch.upstream",
          retry: !1
        })).trim();
        if (nn.length === 0) {
          Wt || $e(cPt);
          return;
        }
        const tn = await s.getBranchDivergenceStatus({
          cwd: c,
          ref: Me,
          remoteRef: nn
        });
        if (Wt) return;
        $e(ucC({
          divergenceStatus: tn,
          hasUncommittedChanges: X,
          disableGitMutations: Re
        }) ? {
          kind: "visible",
          upstreamRefName: nn
        } : cPt);
      } catch (nn) {
        p?.debug?.("[GitActionPill] Fast-forward branch detection unavailable:", nn), Wt || $e(cPt);
      }
    })(), () => {
      Wt = !0;
    };
  }, [Me, Re, s, X, Fe, p, c]);
  const Le = Fe ? cPt : we,
    qe = Wdt(() => Z6s({
      localUncommittedCount: X ? 1 : 0,
      localCommittedCount: ee ? 1 : 0,
      pullRequestState: re
    }).hasMergeConflictsOnOpenPr, [ee, X, re]),
    Ue = Wdt(() => qe ? new Set() : r ? Izv({
      noChanges: !X,
      hasCommittedChanges: ee || Ee || ye,
      hasUnpushedCommits: Ee ? !1 : G,
      isOnDefaultBranch: P,
      showCreatePr: Ce,
      hasLoadError: !1,
      disableGitMutations: Re
    }) : new Set(), [r, Re, ee, ye, Ee, qe, X, G, P, Ce]),
    Pe = Wdt(() => m7i.filter(Wt => Ue.has(Wt)), [Ue]),
    Oe = (Ee || ye) && !!U?.trim() && I.trim().length > 0 && U !== I,
    Je = Wdt(() => qe ? "fixMergeConflicts" : Tzv(Y, Ue, Czv({
      isOnDefaultBranch: P,
      hasUnpushedCommits: Ee ? !1 : G,
      hasDirtyChanges: X,
      preferCreatePr: oe,
      externalWorkTargetsDifferentBranch: Oe
    })), [Oe, Ee, X, G, P, qe, oe, Y, Ue]),
    it = Je === null || Je === "fixMergeConflicts" ? null : Je,
    Ke = e && (H || W || K) && Je !== null && Je !== "fixMergeConflicts",
    nt = Le.kind === "visible" && Je !== "fixMergeConflicts",
    ze = Ke ? "multitaskSplitPrs" : nt ? "fastForwardBranch" : Je,
    ct = Wdt(() => ze === "fastForwardBranch" ? [] : Ke ? [] : it === null ? [] : Pe.filter(Wt => Wt !== it).map(Wt => ({
      value: Wt,
      label: tFn[Wt].label
    })), [ze, Ke, it, Pe]),
    ht = FYe(Wt => {
      Q(Wt);
    }, [Q]),
    xe = t?.header.id,
    {
      isPending: lt,
      begin: He,
      end: Ne
    } = HJv(xe),
    [tt, ot] = KJv(() => new Map()),
    gt = FYe(Wt => {
      const nn = He();
      return nn !== void 0 && ot(tn => new Map(tn).set(nn.agentId, {
        token: nn,
        action: Wt
      })), nn;
    }, [He]),
    pt = FYe(Wt => {
      Ne(Wt), ot(nn => {
        if (nn.get(Wt.agentId)?.token !== Wt) return nn;
        const tn = new Map(nn);
        return tn.delete(Wt.agentId), tn;
      });
    }, [Ne]),
    mt = tt.get(xe)?.action ?? null,
    bt = Jdc(),
    It = Zdc(xe, {
      prUrl: re?.prUrl
    }) === Ou.DIFF_TAB_FIX_MERGE_CONFLICTS && ze === "fixMergeConflicts",
    Et = FYe(() => {
      if (!ze || !t || It) return;
      if (ze === "fastForwardBranch") {
        if (Le.kind !== "visible" || s === void 0 || r === void 0 || c === void 0) return;
        const nn = gt(ze);
        if (nn === void 0) return;
        h?.trackEvent("glass.git_action.submitted", {
          action: ze,
          source: "agent_panel_pill"
        });
        const tn = Le.upstreamRefName;
        (async () => {
          try {
            const gn = EyC(tn);
            gn !== void 0 && (await s.gitFetch({
              cwd: c,
              remote: gn.remote,
              branch: gn.branch
            })), await s.executeGitCommand(c, ["merge", "--ff-only", tn], {
              caller: "GitActionPill.fastForwardBranch"
            }), $e(cPt), await r.refreshAllQuiet();
          } catch (gn) {
            p?.error("[GitActionPill] Failed to fast-forward branch:", gn);
          } finally {
            pt(nn);
          }
        })();
        return;
      }
      if (!u) return;
      const Wt = gt(ze);
      Wt !== void 0 && SKv({
        action: ze,
        source: "agent_panel_pill",
        agentReference: t,
        modelConfigService: u,
        diffService: r,
        storageService: d,
        analyticsService: h,
        gitContextService: s,
        logService: p,
        notificationService: f,
        holdCloudGitAction: bt
      }).finally(() => pt(Wt));
    }, [t, h, gt, r, ze, pt, Le, s, bt, It, p, u, f, c, d]),
    Tt = lt && mt !== null ? mt : ze,
    Gt = IyC(Tt, re?.prUrl),
    jt = xyC(Tt),
    Ft = lt || It;
  return Wdt(() => ({
    label: Gt,
    action: Tt,
    isLoading: Ft,
    loadingLabel: jt,
    dropdownActions: ct,
    createPrTargetsBaseBranch: Te,
    onSelectAction: ht,
    onClick: Et
  }), [Tt, Te, ct, Ft, Gt, jt, Et, ht]);
}
var XJv,
  QJv,
  cPt,
  RyC = L({
    "use-git-action-pill.react.js"() {
      "use strict";

      E(), Su(), vb(), Ug(), Ss(), j1(), qf(), zd(), Wpe(), X2t(), NJv(), Wdc(), imc(), lmc(), tK(), WLn(), Tdt(), F_(), eQ(), JX(), J6s(), Upc(), Cu(), xc(), fu(), pmc(), kKv(), $Jv(), WJv(), AYe(), o6(), qJv(), HF(), gmc(), GG(), VJv(), UOs(), KV(), kd(), Yn(), zf(), r6(), XJv = new aa([]), QJv = new aa([]), cPt = Object.freeze({
        kind: "hidden"
      });
    }
  });
import { c as PyC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function MyC(t, e) {
  return t === void 0 || t === 0 ? !0 : e === k2.OWNER || e === k2.MEMBER;
}