function mdC(t, e, n) {
  const i = pdC(17),
    r = n.enabled,
    s = Np(e, iq),
    o = Np(e, ob),
    a = Np(e, Om),
    l = Np(e, Vu),
    c = Np(e, Zr),
    u = Np(e, Lc),
    d = Qe(el),
    h = Jdc(),
    p = r && t !== void 0 && e !== void 0 && s !== void 0 && a !== void 0;
  let f;
  i[0] !== t || i[1] !== e || i[2] !== c || i[3] !== s || i[4] !== r || i[5] !== o || i[6] !== h || i[7] !== u || i[8] !== a || i[9] !== d || i[10] !== l ? (f = S => !r || t === void 0 || e === void 0 || s === void 0 || a === void 0 ? !1 : (SKv({
    action: S.action,
    source: "slash_command",
    agentReference: t,
    modelConfigService: a,
    diffService: s,
    storageService: l,
    analyticsService: c,
    gitContextService: o,
    logService: u,
    notificationService: d,
    holdCloudGitAction: h,
    userContext: S.userContext
  }), !0), i[0] = t, i[1] = e, i[2] = c, i[3] = s, i[4] = r, i[5] = o, i[6] = h, i[7] = u, i[8] = a, i[9] = d, i[10] = l, i[11] = f) : f = i[11];
  const g = f;
  let _;
  i[12] !== p ? (_ = p ? kcC() : CKv, i[12] = p, i[13] = _) : _ = i[13];
  const b = _;
  let y;
  return i[14] !== b || i[15] !== g ? (y = {
    commands: b,
    submitGitAction: g
  }, i[14] = b, i[15] = g, i[16] = y) : y = i[16], y;
}
var CKv,
  fdC = L({
    "use-git-action-slash-commands.react.js"() {
      "use strict";

      E(), Ss(), j1(), qf(), JX(), Cu(), xc(), fu(), kKv(), Ozv(), UOs(), Yn(), CKv = [];
    }
  });
import { c as gdC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function TKv(t) {
  const e = gdC(3),
    n = Pme(dW),
    i = zl(t.agentReference, vdC),
    r = zu(t.agentReference.header.status),
    s = t.agentReference.header.source === "cloud" && i === void 0 ? r === "in_progress" : i,
    o = !t.hasPendingMigration && s === !0 && !t.forceSubmit;
  let a;
  e[0] !== o || e[1] !== n ? (a = c => o && n === "steer" && c.isQueueSteeringAvailable(), e[0] = o, e[1] = n, e[2] = a) : a = e[2];
  const l = zl(t.agentReference, a);
  return o ? l ? "steer" : "queue" : "send";
}
function vdC(t) {
  switch (t.header.source) {
    case "local":
      return t.composerDataHandle.data.status === "generating";
    case "cloud":
      {
        const e = t.backgroundComposerData?.status;
        return e === void 0 ? void 0 : lvl({
          legacyStatus: e,
          workflowStatus: t.backgroundComposerData?.workflowStatus,
          hasPendingQueueItems: (t.composerDataHandle.data.queueItems?.length ?? 0) > 0
        });
      }
    case "claude-code":
    case "draft":
      return !1;
    default:
      return t.header.source;
  }
}
var EKv = L({
  "use-glass-primary-submit-action.react.js"() {
    "use strict";

    E(), ba(), Qpe(), kDe(), kd(), zf();
  }
});
import { useCallback as _dC } from "./react-runtime/react/esm-index-production.js";
function bdC() {
  var t = typeof SuppressedError == "function" ? SuppressedError : function (r, s) {
      var o = Error();
      return o.name = "SuppressedError", o.error = r, o.suppressed = s, o;
    },
    e = {},
    n = [];
  function i(r, s) {
    if (s != null) {
      if (Object(s) !== s) throw new TypeError("using declarations can only be used with objects, functions, null, or undefined.");
      if (r) var o = s[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
      if (o === void 0 && (o = s[Symbol.dispose || Symbol.for("Symbol.dispose")], r)) var a = o;
      if (typeof o != "function") throw new TypeError("Object is not disposable.");
      a && (o = function () {
        try {
          a.call(s);
        } catch (l) {
          return Promise.reject(l);
        }
      }), n.push({
        v: s,
        d: o,
        a: r
      });
    } else r && n.push({
      d: s,
      a: r
    });
    return s;
  }
  return {
    e,
    u: i.bind(null, !1),
    a: i.bind(null, !0),
    d: function () {
      var r,
        s = this.e,
        o = 0;
      function a() {
        for (; r = n.pop();) try {
          if (!r.a && o === 1) return o = 0, n.push(r), Promise.resolve().then(a);
          if (r.d) {
            var c = r.d.call(r.v);
            if (r.a) return o |= 2, Promise.resolve(c).then(a, l);
          } else o |= 1;
        } catch (u) {
          return l(u);
        }
        if (o === 1) return s !== e ? Promise.reject(s) : Promise.resolve();
        if (s !== e) throw s;
      }
      function l(c) {
        return s = s !== e ? new t(c, s) : c, a();
      }
      return a();
    }
  };
}
function IKv(t) {
  const {
      agentReference: e,
      agentWorkspace: n
    } = t,
    i = Qe(oa),
    r = Np(n, dh),
    s = Qe(el),
    o = Qe(Lc),
    a = Qe(Zr),
    l = Qe(Om);
  return {
    createSideChat: _dC(async (u, d) => {
      try {
        var h = bdC();
        if (e.isDisposed) return o.warn("[GlassSideChats] createSideChat called with a disposed parent ref; ignoring."), !1;
        const p = u.trim(),
          f = e.header,
          g = rH0({
            header: f
          }),
          _ = g === f.id ? f : i.getAgentHeader(g) ?? f,
          b = (d.nameText ?? p).trim(),
          y = f.source === "cloud" && p.length > 0 ? eSd(b, i.agents.value.filter(H => y1(H) && H.subagentParentId === g).map(H => H.name.value)) : YOe,
          S = d.initialMentions ?? [],
          k = S.length > 0 ? x6i(S) : void 0,
          w = f.id === g ? e.workspaceFactory : ult(i, g, H => H.workspaceFactory);
        if (!w) return o.warn(`[GlassSideChats] Stamp parent ${g} is unavailable; ignoring.`), !1;
        const T = (i.getAgentHeader(g) ?? f).source === "cloud";
        let I = r;
        if (!(T && w.workspace.value === void 0)) try {
          const H = await AG(w, Oc.Editor, tme);
          I = dg(H, dh);
        } catch (H) {
          o.warn("[GlassSideChats] Parent workspace did not materialize; using the hook-bound tab service.", H);
        }
        if (!I) return s.notify({
          severity: ii.Error,
          message: "Failed to start side chat: editor panel is unavailable"
        }), !1;
        const P = {
            label: y,
            tabPersistenceService: I
          },
          M = _.source === "cloud" ? "cloud" : "local",
          N = H => {
            s.notify({
              severity: ii.Error,
              message: zU0(H)
            });
          };
        let O;
        const U = H => {
          O = H, H.kind === "failed" && N(H.error), d.onCreationSettled?.(H);
        };
        let j;
        try {
          j = await hBl({
            agentRepositoryService: i,
            analyticsService: a,
            parentAgentId: g,
            presentation: P,
            creationOptions: {
              name: y,
              initialPrompt: k,
              creationId: d.creationId ?? xi()
            },
            creationMethod: d.creationMethod,
            hasInitialPrompt: p.length > 0 || k !== void 0,
            parentSource: M,
            onCreationSettled: U
          });
        } catch (H) {
          return O?.kind !== "failed" && O?.kind !== "cancelled" && N(H), !1;
        }
        const $ = h.u(j);
        try {
          if (p.length > 0 || d.submitContext !== void 0) {
            const H = $.composerDataHandle.data,
              W = d.submitContext ?? H.context,
              z = H.unifiedMode === "background" ? "background-composer" : "composer",
              G = {
                ...(H.modelConfig ? $ae(H.modelConfig) : l.getModelConfig(z)),
                ...(d.modelOverride !== void 0 ? {
                  modelName: d.modelOverride,
                  selectedModels: void 0
                } : {}),
                ...(d.maxModeOverride !== void 0 ? {
                  maxMode: d.maxModeOverride
                } : {})
              };
            await $.submitMessage(p, {
              context: W,
              modelConfig: G,
              richText: d.initialRichText
            });
          }
        } catch (H) {
          o.error("[GlassSideChats] Side-chat first submit failed:", H);
        }
        return !0;
      } catch (p) {
        h.e = p;
      } finally {
        h.d();
      }
    }, [e, i, a, o, l, s, r])
  };
}
var xKv = L({
  "use-glass-side-chats.react.js"() {
    "use strict";

    E(), _a(), ta(), Vg(), TEs(), OM(), ul(), Eie(), $ze(), Ss(), qf(), zd(), Cu(), xc(), a3(), RR(), Fb(), Yn();
  }
});
import { c as ydC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as SdC } from "./react-runtime/react/esm-index-production.js";
function kdC(t) {
  const e = ydC(15);
  let n;
  e[0] !== t ? (n = {
    ownerAgentId: t,
    request: void 0
  }, e[0] = t, e[1] = n) : n = e[1];
  const [i, r] = SdC(n);
  i.ownerAgentId !== t && r({
    ownerAgentId: t,
    request: void 0
  });
  let s;
  e[2] !== t ? (s = (p, f) => {
    r(g => g.ownerAgentId !== t ? g : {
      ownerAgentId: t,
      request: {
        ownerAgentId: t,
        target: p,
        entrypoint: f?.entrypoint,
        pillKind: f?.pillKind ?? "default"
      }
    });
  }, e[2] = t, e[3] = s) : s = e[3];
  const o = s;
  let a;
  e[4] !== t ? (a = () => {
    r(p => p.ownerAgentId === t ? {
      ownerAgentId: t,
      request: void 0
    } : p);
  }, e[4] = t, e[5] = a) : a = e[5];
  const l = a;
  let c;
  e[6] !== t || e[7] !== i.ownerAgentId || e[8] !== i.request ? (c = p => {
    const f = i.ownerAgentId === t ? i.request : void 0;
    return r(g => g.ownerAgentId === t ? {
      ownerAgentId: t,
      request: void 0
    } : g), {
      target: p,
      entrypoint: f?.entrypoint,
      pillKind: f?.pillKind ?? "default"
    };
  }, e[6] = t, e[7] = i.ownerAgentId, e[8] = i.request, e[9] = c) : c = e[9];
  const u = c,
    d = i.ownerAgentId === t ? i.request : void 0;
  let h;
  return e[10] !== l || e[11] !== u || e[12] !== o || e[13] !== d ? (h = {
    pending: d,
    replace: o,
    clear: l,
    consume: u
  }, e[10] = l, e[11] = u, e[12] = o, e[13] = d, e[14] = h) : h = e[14], h;
}
var wdC = L({
  "use-pending-compute-target.react.js"() {
    "use strict";

    E();
  }
});
function AKv(t) {
  return Object.fromEntries(Object.entries(t).filter(([, e]) => e !== void 0));
}
function CdC({
  activeAgentService: t,
  agentRepositoryService: e,
  workspaceContextService: n
}) {
  const i = t.getActiveAgentId();
  if (i !== void 0) {
    const o = e.getAgentHeader(i)?.environment.value;
    if (o && _b(o)) return {
      initialMcpFilterTabId: PRi
    };
  }
  const r = IAv(t, e, n);
  if (r !== void 0) return {
    initialMcpWorkspaceId: r
  };
  const s = e.getEmptyStateDraft().workspaceIdentifier;
  return _b(s) ? {
    initialMcpFilterTabId: PRi
  } : s.id !== eI.id ? {
    initialMcpWorkspaceId: s.id
  } : {};
}
function RKv(t, e) {
  let n = {};
  typeof e == "string" ? n = {
    openTab: e
  } : e && (n = {
    openTab: e.openTab ?? e.defaultTab,
    initialMcpFilterTabId: e.initialMcpFilterTabId,
    initialMcpWorkspaceId: e.initialMcpWorkspaceId,
    selectedPluginId: e.selectedPluginId,
    idToScrollTo: e.idToScrollTo,
    scrollToSettingsLabelFullText: e.scrollToSettingsLabelFullText,
    skipScrollToId: e.skipScrollToId,
    highlightStyle: e.highlightStyle
  });
  const i = n.openTab ?? (n.initialMcpFilterTabId || n.initialMcpWorkspaceId ? "mcp" : void 0);
  if (i !== "mcp") return AKv({
    ...n,
    openTab: i
  });
  const r = CdC(t());
  return AKv({
    ...n,
    openTab: i,
    initialMcpFilterTabId: n.initialMcpFilterTabId ?? r.initialMcpFilterTabId,
    initialMcpWorkspaceId: n.initialMcpWorkspaceId ?? r.initialMcpWorkspaceId
  });
}
function PKv(t, e, n) {
  t.setSettingsOpenData(n ? {
    ...n
  } : {}), e.emit({
    type: "sidebarActionRequested",
    payload: {
      actionId: "settings"
    }
  });
}
function TdC(t, e) {
  const n = t.get(Y_),
    i = t.get(ll),
    r = RKv(() => ({
      activeAgentService: t.get(Jp),
      agentRepositoryService: t.get(oa),
      workspaceContextService: t.get(J_)
    }), e);
  ir0(t, r.openTab, r) || PKv(n, i, r);
}
var MKv = L({
  "openGlassSettings.js"() {
    "use strict";

    E(), Sd(), zbe(), Vvl(), ul(), i1(), gv(), Yy(), Dw();
  }
});
import { c as EdC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function JBe() {
  const t = EdC(4),
    e = Qe(Y_),
    n = Qe(ll),
    i = RN0();
  let r;
  return t[0] !== n || t[1] !== i || t[2] !== e ? (r = s => {
    const o = RKv(() => ({
        activeAgentService: i(Jp),
        agentRepositoryService: i(oa),
        workspaceContextService: i(J_)
      }), s),
      a = fMf(o.openTab, o);
    if (a !== void 0) {
      zds(n, a);
      return;
    }
    PKv(e, n, o);
  }, t[0] = n, t[1] = i, t[2] = e, t[3] = r) : r = t[3], r;
}
var e7e = L({
  "use-open-glass-settings.react.js"() {
    "use strict";

    E(), zbe(), ul(), gv(), Yy(), Dw(), Sd(), MKv(), Yn();
  }
});
function IdC(t) {
  const e = t.get(Uh.PROJECT_SELECTOR_PRIVATE_WORKER_LIST, qo.APPLICATION);
  if (!e) return T7i;
  let n;
  try {
    n = JSON.parse(e);
  } catch {
    return T7i;
  }
  if (!Array.isArray(n)) return T7i;
  const i = [];
  for (const r of n) {
    const s = BKv.safeParse(r);
    s.success && i.push(new vCi(s.data));
  }
  return i.length > 0 ? lHg(i) : T7i;
}
function xdC(t, e) {
  const n = e.map(i => ({
    workerId: i.workerId,
    repoOwner: i.repoOwner,
    repoName: i.repoName,
    repoUrl: i.repoUrl,
    workspaceRootPath: i.workspaceRootPath,
    connectedAtMs: i.connectedAtMs,
    displayName: i.displayName,
    labels: i.labels?.map(r => ({
      key: r.key,
      value: r.value
    }))
  }));
  t.store(Uh.PROJECT_SELECTOR_PRIVATE_WORKER_LIST, JSON.stringify(n), qo.APPLICATION, qg.MACHINE);
}
function AdC(t, e) {
  return t.isLoading === e.isLoading && t.hasLoaded === e.hasLoaded && t.workers === e.workers;
}
var DKv,
  NKv,
  LKv,
  OKv,
  T7i,
  FKv,
  BKv,
  E7i,
  jOs,
  $Os = L({
    "glass-private-worker-list-service.js"() {
      "use strict";

      E(), Ng(), Hu(), Xn(), qt(), Ve(), Un(), kt(), jc(), BX(), F_(), fu(), DKv = 50, NKv = 5e3, LKv = 4, OKv = 3e4, T7i = [], FKv = Ko.object({
        key: Ko.string(),
        value: Ko.string()
      }), BKv = Ko.object({
        workerId: Ko.string(),
        repoOwner: Ko.string(),
        repoName: Ko.string(),
        repoUrl: Ko.string().optional(),
        workspaceRootPath: Ko.string(),
        connectedAtMs: Ko.number().optional(),
        displayName: Ko.string().optional(),
        labels: Ko.array(FKv).optional()
      }), E7i = gl("glassPrivateWorkerListService"), jOs = class extends at {
        constructor(t, e) {
          super(), this.aiService = t, this.storageService = e, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._isDisposed = !1, this._consumerCount = 0, this._retryAttempt = 0, this._loadToken = 0, this._loadRequestedWhileIdle = !1, this._retryTimeout = this._register(new ei()), this._releaseAbortControllers = new Map();
          const n = IdC(this.storageService);
          this._snapshot = {
            workers: n,
            isLoading: !1,
            hasLoaded: n.length > 0
          };
        }
        dispose() {
          this._isDisposed = !0, this._cancelPendingLoad();
          for (const t of this._releaseAbortControllers.values()) t.abort();
          this._releaseAbortControllers.clear(), super.dispose();
        }
        getSnapshot() {
          return this._snapshot;
        }
        acquire() {
          this._consumerCount += 1, (this._consumerCount === 1 || this._loadRequestedWhileIdle) && (this._loadRequestedWhileIdle = !1, this._startLoad());
          let t = !1;
          return {
            dispose: () => {
              t || (t = !0, this._consumerCount = Math.max(0, this._consumerCount - 1), this._consumerCount === 0 && (this._cancelPendingLoad(), this._retryAttempt = 0, this._setSnapshot({
                workers: this._snapshot.workers,
                isLoading: !1,
                hasLoaded: this._snapshot.hasLoaded
              })));
            }
          };
        }
        refetch() {
          if (!this._isDisposed) {
            if (this._consumerCount === 0) {
              this._loadRequestedWhileIdle = !0;
              return;
            }
            this._startLoad();
          }
        }
        async releaseWorker({
          workerId: t
        }) {
          this._releaseAbortControllers.get(t)?.abort();
          const e = new AbortController();
          this._releaseAbortControllers.set(t, e);
          try {
            await (await this.aiService.backgroundComposerClient()).releasePrivateWorker(new kYa({
              workerId: t
            }), {
              signal: e.signal
            }), this.refetch();
          } catch (n) {
            if (e.signal.aborted) return;
            throw n;
          } finally {
            this._releaseAbortControllers.get(t) === e && this._releaseAbortControllers.delete(t);
          }
        }
        _startLoad() {
          if (this._isDisposed) return;
          this._cancelPendingLoad(), this._retryAttempt = 0;
          const t = ++this._loadToken,
            e = new AbortController();
          this._loadAbortController = e, this._setSnapshot({
            workers: this._snapshot.workers,
            isLoading: !0,
            hasLoaded: this._snapshot.hasLoaded
          }), this._fetchWorkers(t, e.signal);
        }
        async _fetchWorkers(t, e) {
          try {
            const n = await this._listWorkers(e);
            if (e.aborted || t !== this._loadToken || this._consumerCount === 0) return;
            this._retryAttempt = 0, this._setSnapshot({
              workers: n,
              isLoading: !1,
              hasLoaded: !0
            });
            try {
              xdC(this.storageService, n);
            } catch {}
          } catch {
            if (e.aborted || t !== this._loadToken || this._consumerCount === 0) return;
            if (this._retryAttempt >= LKv) {
              this._setSnapshot({
                workers: this._snapshot.workers,
                isLoading: !1,
                hasLoaded: !0
              });
              return;
            }
            const n = Math.min(NKv * 2 ** this._retryAttempt, OKv),
              i = Math.round(n * (.5 + Math.random()));
            this._retryAttempt += 1, this._retryTimeout.value = $l(() => {
              this._fetchWorkers(t, e);
            }, i);
          }
        }
        async _listWorkers(t) {
          const n = await (await this.aiService.backgroundComposerClient()).listPrivateWorkers(new vYa({
            statusFilter: wVa.ALL,
            pageSize: DKv,
            listScope: wIn.PERSONAL
          }), {
            signal: t
          });
          return lHg(n.workers);
        }
        _cancelPendingLoad() {
          this._loadToken += 1, this._loadAbortController?.abort(), this._loadAbortController = void 0, this._retryTimeout.clear();
        }
        _setSnapshot(t) {
          AdC(this._snapshot, t) || (this._snapshot = t, this._onDidChange.fire(t));
        }
      }, jOs = Ae([F(0, Ql), F(1, Vu)], jOs), Cn(E7i, jOs, 1, 1);
    }
  });
import { c as RdC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as PdC, useSyncExternalStore as MdC } from "./react-runtime/react/esm-index-production.js";
function dtn(t) {
  const e = RdC(16),
    n = Qe(E7i);
  let i, r;
  e[0] !== t || e[1] !== n ? (i = () => {
    if (!t) return;
    const p = n.acquire();
    return () => p.dispose();
  }, r = [t, n], e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (i = e[2], r = e[3]), PdC(i, r);
  let s;
  e[4] !== n ? (s = p => {
    const f = n.onDidChange(p);
    return () => f.dispose();
  }, e[4] = n, e[5] = s) : s = e[5];
  let o;
  e[6] !== n ? (o = () => n.getSnapshot(), e[6] = n, e[7] = o) : o = e[7];
  let a;
  e[8] !== n ? (a = () => n.getSnapshot(), e[8] = n, e[9] = a) : a = e[9];
  const l = MdC(s, o, a);
  let c;
  e[10] !== n ? (c = () => n.refetch(), e[10] = n, e[11] = c) : c = e[11];
  const u = c,
    d = t && (l.isLoading || !l.hasLoaded);
  let h;
  return e[12] !== u || e[13] !== l.workers || e[14] !== d ? (h = {
    workers: l.workers,
    isLoading: d,
    refetch: u
  }, e[12] = u, e[13] = l.workers, e[14] = d, e[15] = h) : h = e[15], h;
}
var htn = L({
  "use-private-workers.react.js"() {
    "use strict";

    E(), Yn(), $Os();
  }
});
function UKv(t) {
  return t.cloudAgentsAllowed && t.privacyModeAllowsRemoteControl && t.hasWorkspaceBackedPrivateWorker && t.remoteControlUserSettingEnabled && t.migrationDirections.includes("to-cloud") && !t.shouldSuppressMissingWorktreeQuickActions && !t.hasActiveComputeTargetPill && t.hasValidDashboardUserId;
}
function jKv(t) {
  return UKv(t) && t.remoteControlTarget !== void 0;
}
function ehc(t) {
  if (!t.agentHeader) return;
  const e = t.repoUrls.map(r => r.trim()).filter(r => r.length > 0),
    n = hC(t.agentHeader.environment.value, {
      repoUrls: e
    });
  if (e.length === 0) return qBl({
    project: n,
    workspaceMetadataService: t.workspaceMetadataService,
    connectedPrivateWorkers: t.connectedPrivateWorkers
  });
  const i = zBl({
    project: n,
    cloudProjects: t.cloudProjects,
    workspaceMetadataService: t.workspaceMetadataService,
    connectedPrivateWorkers: t.connectedPrivateWorkers
  });
  return i === void 0 ? void 0 : {
    ...i,
    startTargetSelection: "existingAgent"
  };
}
function $Kv(t) {
  const e = t.selectedTarget;
  if (e === void 0 || z$(e) || p7(e) || m5(e) || !ru(e) && e.usePrivateWorker === !0 && e.privateWorkerSource === "cursor-agent-worker-extension") return;
  const n = new Set(LPn(e, t.workspaceMetadataService));
  if (n.size === 0) return ru(e) ? qBl({
    project: hC(e.id, {
      remoteAuthority: e.remoteAuthority,
      repoUrls: []
    }),
    workspaceMetadataService: t.workspaceMetadataService,
    connectedPrivateWorkers: t.connectedPrivateWorkers,
    workerIdOverride: t.workerIdOverride
  }) : void 0;
  const i = ru(e) ? [hC(e.id, {
    remoteAuthority: e.remoteAuthority,
    repoUrls: e.repoUrls
  })] : t.recentProjects.filter(r => lS(r) && LPn(mN(r), t.workspaceMetadataService).some(s => n.has(s)));
  for (const r of i) {
    const s = zBl({
      project: r,
      cloudProjects: t.cloudProjects,
      workspaceMetadataService: t.workspaceMetadataService,
      connectedPrivateWorkers: t.connectedPrivateWorkers,
      workerIdOverride: ru(e) ? t.workerIdOverride : void 0
    });
    if (s !== void 0) return s;
  }
}
var I7i = L({
  "remote-control-migration-target.js"() {
    "use strict";

    E(), O_(), bT(), qG(), UE();
  }
});
import { c as DdC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as NdC, useState as LdC, useSyncExternalStore as OdC } from "./react-runtime/react/esm-index-production.js";
function t7e() {
  const t = DdC(7),
    e = Qe(ts);
  let n;
  t[0] !== e ? (n = c => {
    const u = e.onDidPotentiallyChangePrivacyMode(() => c());
    return () => u.dispose();
  }, t[0] = e, t[1] = n) : n = t[1];
  let i;
  t[2] !== e ? (i = () => !e.isBackgroundComposerEnabled(), t[2] = e, t[3] = i) : i = t[3];
  const r = OdC(n, i, FdC),
    [s, o] = LdC(!1);
  let a, l;
  return t[4] !== e ? (a = () => {
    let c = !1;
    const u = () => {
      c || o(!0);
    };
    e.awaitInitialPrivacyModeFetch().then(u);
    const d = e.onDidPotentiallyChangePrivacyMode(u);
    return () => {
      c = !0, d.dispose();
    };
  }, l = [e], t[4] = e, t[5] = a, t[6] = l) : (a = t[5], l = t[6]), NdC(a, l), s && r;
}
function FdC() {
  return !1;
}
var n7e = L({
    "use-cloud-agents-privacy.react.js"() {
      "use strict";

      E(), Rs(), Yn();
    }
  }),
  HKv,
  aFn,
  thc = L({
    "remoteControlUserSettingSync.js"() {
      "use strict";

      E(), qt(), HKv = class {
        constructor() {
          this._onDidChange = new Ze(), this.onDidChange = this._onDidChange.event;
        }
        notifyChanged(t) {
          this._onDidChange.fire(t);
        }
      }, aFn = new HKv();
    }
  });
import { useEffect as BdC, useState as UdC } from "./react-runtime/react/esm-index-production.js";
function WKv() {
  ptn.current++;
}
function jdC() {
  return ++ptn.current;
}
function $dC() {
  return ptn.current;
}
function x7i() {
  const t = Qe(Ql),
    e = yb("internal_cloud_project_remote_control", !0),
    [n, i] = UdC(!1);
  return BdC(() => {
    let r = !1;
    const s = ptn.current;
    (async () => {
      try {
        const a = await t.getBackgroundComposerUserSettings();
        if (r || ptn.current !== s) return;
        i(a.remoteControlEnabled === !0);
      } catch {
        !r && ptn.current === s && i(!1);
      }
    })();
    const o = aFn.onDidChange(a => {
      WKv(), i(a);
    });
    return () => {
      r = !0, o.dispose();
    };
  }, [t]), n || e;
}
var ptn,
  HOs = L({
    "use-remote-control-user-setting.react.js"() {
      "use strict";

      E(), jc(), thc(), pu(), Yn(), ptn = {
        current: 0
      };
    }
  });
import { c as GKv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as HdC, useEffect as qKv, useState as WdC } from "./react-runtime/react/esm-index-production.js";
function GdC(t) {
  return pIk(t) && t !== Ur.EXPRESS && t !== Ur.PRO_STUDENT;
}
function zKv() {
  const t = GKv(18),
    e = Qe(ts),
    n = Qe(fb),
    i = Qe(Vu);
  let r;
  t[0] !== e ? (r = _ => {
    const b = () => {
      _();
    };
    return e.addLoginChangedListener(b), {
      dispose: () => e.removeLoginChangedListener(b)
    };
  }, t[0] = e, t[1] = r) : r = t[1];
  const s = r;
  let o;
  t[2] !== e ? (o = _ => {
    const b = () => {
      _();
    };
    return e.addSubscriptionChangedListener(b), {
      dispose: () => e.removeSubscriptionChangedListener(b)
    };
  }, t[2] = e, t[3] = o) : o = t[3];
  const a = o;
  let l;
  t[4] !== e ? (l = _ => {
    const b = () => {
      _();
    };
    return e.addSubscriptionStatusChangedListener(b), {
      dispose: () => e.removeSubscriptionStatusChangedListener(b)
    };
  }, t[4] = e, t[5] = l) : l = t[5];
  const c = l;
  let u;
  t[6] !== i ? (u = _ => {
    const b = new Pt(),
      y = i.onDidChangeValue(qo.APPLICATION, pxn, b);
    return b.add(y(() => _())), b;
  }, t[6] = i, t[7] = u) : u = t[7];
  const d = u;
  let h;
  t[8] !== n.onDidChange || t[9] !== e.onDidChangeTeamIds || t[10] !== s || t[11] !== d || t[12] !== a || t[13] !== c ? (h = sn.any(e.onDidChangeTeamIds, s, a, c, d, n.onDidChange), t[8] = n.onDidChange, t[9] = e.onDidChangeTeamIds, t[10] = s, t[11] = d, t[12] = a, t[13] = c, t[14] = h) : h = t[14];
  const p = h;
  let f;
  return t[15] !== n || t[16] !== e ? (f = () => {
    if (e.getTeamId() !== void 0) {
      const b = n.getCached().backgroundAgentSettings;
      return b?.allowRemoteControl === !0 || b?.allowPrivateWorkers === !0 ? "team-allowed" : "team-blocked";
    }
    return GdC(e.membershipType()) ? "eligible-individual" : "ineligible-individual";
  }, t[15] = n, t[16] = e, t[17] = f) : f = t[17], Lp(p, f);
}
function VKv() {
  return zKv() !== "ineligible-individual";
}
function KKv() {
  const t = GKv(10),
    e = Qe(ts),
    n = Qe(fb),
    i = Qe(ia);
  let r;
  t[0] !== n || t[1] !== e || t[2] !== i.applicationUserPersistentStorage ? (r = () => {
    if (e.getTeamId() === void 0) return !0;
    const u = n.getCached().backgroundAgentSettings,
      d = u?.allowlistConfig ?? DFe.UNSPECIFIED;
    if (d !== DFe.ALLOWLIST && d !== DFe.BLOCKLIST) return !0;
    const h = i.applicationUserPersistentStorage.dashboardUserId;
    if (h === void 0 || h <= 0) return !0;
    const p = (u?.allowlist ?? []).includes(h.toString());
    return d === DFe.ALLOWLIST ? p : !p;
  }, t[0] = n, t[1] = e, t[2] = i.applicationUserPersistentStorage, t[3] = r) : r = t[3];
  const s = r,
    [o, a] = WdC(s);
  let l, c;
  return t[4] !== n || t[5] !== e || t[6] !== i || t[7] !== s ? (l = () => {
    const u = () => a(s());
    u();
    const d = n.onDidChange(u),
      h = e.onDidChangeTeamIds(u);
    e.addLoginChangedListener(u);
    const p = i.applicationUserPersistentStorage,
      f = i.onChangeEffectManuallyDisposed({
        deps: [() => p.dashboardUserId],
        onChange: u
      });
    return () => {
      d.dispose(), h.dispose(), e.removeLoginChangedListener(u), f.dispose();
    };
  }, c = [n, e, i, s], t[4] = n, t[5] = e, t[6] = i, t[7] = s, t[8] = l, t[9] = c) : (l = t[8], c = t[9]), qKv(l, c), o;
}
function A7i() {
  const t = zKv(),
    e = KKv();
  return t !== "ineligible-individual" && t !== "team-blocked" && e;
}
function YKv() {
  const t = A7i(),
    e = x7i();
  return t && e;
}
function WOs() {
  const t = Qe(i0),
    e = Qe(Ql),
    n = A7i(),
    i = x7i(),
    r = t7e();
  qKv(() => {
    !n || !i || r || pOs(t);
  }, [r, n, i, t]);
  const s = HdC(o => {
    const a = jdC(),
      l = i;
    aFn.notifyChanged(o), (async () => {
      try {
        await e.updateBackgroundComposerUserSettings({
          remoteControlEnabled: o,
          ...(o ? {
            allowPrivateWorkers: !0
          } : {})
        }), await pOs(t), WKv(), aFn.notifyChanged(o);
      } catch {
        $dC() === a && aFn.notifyChanged(l);
      }
    })();
  }, [e, i, t]);
  return {
    isRemoteControlAvailable: n,
    remoteControlEnabled: n ? i : !1,
    setRemoteControlEnabled: s
  };
}
var i7e = L({
  "use-remote-control.react.js"() {
    "use strict";

    E(), Mu(), qt(), Ve(), Ja(), Hm(), jc(), Jy(), thc(), Rs(), zd(), fu(), sdc(), n7e(), HOs(), Yn(), w_();
  }
});
import { c as qdC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as XKv } from "./react-runtime/react/esm-index-production.js";
function zdC(t, e) {
  return ehc(e);
}
function VdC(t) {
  const e = qdC(38),
    {
      agentReference: n,
      cloudProjects: i,
      workspaceMetadataService: r,
      reactiveStorageService: s,
      repoUrls: o,
      migrationDirections: a,
      shouldSuppressMissingWorktreeQuickActions: l,
      hasActiveComputeTargetPill: c,
      enabled: u,
      onActivateTarget: d,
      remoteControlPending: h,
      onActivatePending: p,
      onClearPending: f
    } = t,
    g = l === void 0 ? !1 : l,
    _ = h === void 0 ? !1 : h,
    b = x7i(),
    y = A7i(),
    S = !t7e(),
    {
      workers: k
    } = dtn(!0),
    w = n.header.environment.value;
  let T;
  e[0] !== w || e[1] !== n.header || e[2] !== i || e[3] !== k || e[4] !== o || e[5] !== r ? (T = () => zdC(w, {
    agentHeader: n.header,
    repoUrls: o,
    cloudProjects: i,
    workspaceMetadataService: r,
    connectedPrivateWorkers: k
  }), e[0] = w, e[1] = n.header, e[2] = i, e[3] = k, e[4] = o, e[5] = r, e[6] = T) : T = e[6];
  const I = T;
  let A;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (A = {
    isEqual: Jh
  }, e[7] = A) : A = e[7];
  const P = Lp(r.onDidChangeMetadata, I, A),
    M = P !== void 0 || k.length > 0,
    N = s.applicationUserPersistentStorage.dashboardUserId,
    O = N !== void 0 && N > 0;
  let U;
  e[8] !== y || e[9] !== c || e[10] !== M || e[11] !== a || e[12] !== S || e[13] !== b || e[14] !== g || e[15] !== O ? (U = UKv({
    remoteControlUserSettingEnabled: b,
    migrationDirections: a,
    shouldSuppressMissingWorktreeQuickActions: g,
    hasActiveComputeTargetPill: c,
    hasValidDashboardUserId: O,
    cloudAgentsAllowed: y,
    privacyModeAllowsRemoteControl: S,
    hasWorkspaceBackedPrivateWorker: M
  }), e[8] = y, e[9] = c, e[10] = M, e[11] = a, e[12] = S, e[13] = b, e[14] = g, e[15] = O, e[16] = U) : U = e[16];
  const j = U,
    $ = j && P !== void 0,
    H = j && P === void 0;
  let W, z;
  e[17] !== j || e[18] !== d || e[19] !== _ || e[20] !== P ? (W = () => {
    _ && j && P && d && d(P);
  }, z = [j, d, _, P], e[17] = j, e[18] = d, e[19] = _, e[20] = P, e[21] = W, e[22] = z) : (W = e[21], z = e[22]), XKv(W, z);
  let K, G;
  e[23] !== j || e[24] !== f || e[25] !== _ ? (G = () => {
    _ && !j && f?.();
  }, K = [j, f, _], e[23] = j, e[24] = f, e[25] = _, e[26] = K, e[27] = G) : (K = e[26], G = e[27]), XKv(G, K);
  let Y;
  e[28] !== d || e[29] !== P ? (Y = () => {
    !P || !d || d(P);
  }, e[28] = d, e[29] = P, e[30] = Y) : Y = e[30];
  const Q = Y;
  let X;
  e[31] !== p || e[32] !== _ ? (X = () => {
    _ || p?.();
  }, e[31] = p, e[32] = _, e[33] = X) : X = e[33];
  const ee = X;
  let te;
  e: {
    if (!u || !d || !$ && !H) {
      te = void 0;
      break e;
    }
    let ie, re;
    e[34] === Symbol.for("react.memo_cache_sentinel") ? (ie = D("glass.agentPanel.remoteControlSlashActionDescription", "Convert this agent to remote control"), re = D("glass.agentPanel.remoteControlSlashActionTooltip", "Keep this agent running here and control it from another machine"), e[34] = ie, e[35] = re) : (ie = e[34], re = e[35]);
    const se = $ ? Q : ee;
    let oe;
    e[36] !== se ? (oe = {
      id: "action-remote-control",
      name: "remote-control",
      description: ie,
      tooltip: re,
      type: "action",
      sectionTitle: "Open",
      leadingIcon: "device-desktop",
      onAction: se
    }, e[36] = se, e[37] = oe) : oe = e[37], te = oe;
  }
  return te;
}
var KdC = L({
  "use-remote-control-slash-action.react.js"() {
    "use strict";

    E(), sp(), Lt(), htn(), I7i(), n7e(), i7e(), HOs(), w_();
  }
});
function QKv(t) {
  const e = Qe(cK),
    n = Qe(Xb);
  cx(i => {
    let r = 0;
    const s = Mx(o => (jn(() => {
      const a = t.data.richText,
        l = ++r;
      e.holdsSentTurn(a) && Promise.resolve().then(() => {
        l === r && e.reclaimRejectedTurn(t) && n.fireShouldForceText({
          composerId: t.composerId
        });
      });
    }), o));
    i.add(On(() => {
      r++, s();
    }));
  }, [t, n, e]);
}
var ZKv = L({
  "use-reclaim-rejected-design-annotation-turn.react.js"() {
    "use strict";

    E(), _i(), Ve(), iS(), hee(), WA(), Yn();
  }
});
import { c as YdC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function XdC(t, e) {
  const n = YdC(9),
    i = Qe(cK),
    r = zl(t.composerDataHandle, QdC);
  let s;
  n[0] !== e || n[1] !== r ? (s = mzv({
    hasPendingMigration: e,
    isEditingInput: r
  }), n[0] = e, n[1] = r, n[2] = s) : s = n[2];
  const o = s;
  let a;
  n[3] !== t || n[4] !== i ? (a = (u, d) => mzv({
    hasPendingMigration: d.hasPendingMigration,
    isEditingInput: UTe(t.composerDataHandle.data) !== void 0
  }) ? i.prepareRequestedSubmission(t, u) : void 0, n[3] = t, n[4] = i, n[5] = a) : a = n[5];
  const l = a;
  let c;
  return n[6] !== l || n[7] !== o ? (c = {
    sendsNotes: o,
    prepareSubmission: l
  }, n[6] = l, n[7] = o, n[8] = c) : c = n[8], c;
}
function QdC(t) {
  return UTe(t.data) !== void 0;
}
var ZdC = L({
  "use-followup-design-annotations.react.js"() {
    "use strict";

    E(), Bie(), hee(), Zuc(), Yn(), zf();
  }
});
import { c as nhc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as ST, useContext as JKv, useEffect as eYv, useLayoutEffect as ihc, useMemo as nPt, useRef as R7i, useState as JdC } from "./react-runtime/react/esm-index-production.js";
function tYv(t) {
  t.notify({
    severity: ii.Error,
    message: D("glassQueuedMessageUpdateFailed", "Failed to update queued message."),
    id: lm.queuedMessageUpdateFailed
  });
}
function rhc(t) {
  t.notify({
    severity: ii.Error,
    message: D("glass.goalTray.editFailed", "Failed to update the goal."),
    id: lm.goalUpdateFailed
  });
}
function ehC(t) {
  return Np(t, s5);
}
function nYv(t) {
  t.notify({
    severity: ii.Info,
    message: D("glassQueuedMessageImagesStillConverting", "Images are still converting. Please wait and try again.")
  });
}
function iYv(t, e) {
  const n = SS(t ?? Ly());
  return n.selectedImages = [], e.supportsPromptAttachments || (delete n.selectedVideos, delete n.mentions?.selectedVideos), n;
}
function thC(t, e, n, i, r) {
  const s = nhc(6);
  let o;
  return s[0] !== i || s[1] !== e || s[2] !== n || s[3] !== t || s[4] !== r ? (o = () => {
    const a = t.current?.getSubmitData?.();
    if (!a) return;
    if (quv(e)) {
      nYv(n);
      return;
    }
    const l = BLn(iYv(i, {
      supportsPromptAttachments: r
    }), a.commands, a.mentions);
    return {
      data: a,
      images: e.map(nhC),
      derivedState: l
    };
  }, s[0] = i, s[1] = e, s[2] = n, s[3] = t, s[4] = r, s[5] = o) : o = s[5], o;
}
function nhC(t) {
  return t.file;
}
function ihC(t, e) {
  const n = nhc(3);
  let i;
  return n[0] !== e || n[1] !== t ? (i = r => FKt(t, e, r), n[0] = e, n[1] = t, n[2] = i) : i = n[2], i;
}