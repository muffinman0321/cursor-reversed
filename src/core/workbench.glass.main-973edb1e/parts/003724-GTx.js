function GTx(t, e) {
  if (t.kind === "missing") return {
    kind: "claim",
    opportunityNumber: 1,
    nextEligibleAtMs: e + lno,
    nextState: {
      kind: "shown_once",
      firstShownAtMs: e
    }
  };
  switch (t.state.kind) {
    case "shown_once":
      {
        const n = t.state.firstShownAtMs + lno;
        return e < n ? {
          kind: "cooldown",
          nextEligibleAtMs: n
        } : {
          kind: "claim",
          opportunityNumber: 2,
          nextEligibleAtMs: void 0,
          nextState: {
            kind: "exhausted"
          }
        };
      }
    case "exhausted":
      return {
        kind: "denied",
        reason: "exhausted"
      };
    case "suppressed":
      return {
        kind: "denied",
        reason: "suppressed"
      };
    default:
      return t.state;
  }
}
async function zXb(t) {
  return (t.current.kind === "missing" ? await t.storageService.cursorDiskKVSetIfAbsent(t.storageKey, t.nextRaw) : await t.storageService.cursorDiskKVReplaceIfEquals(t.storageKey, t.current.raw, t.nextRaw)) ? (await t.storageService.cursorDiskKVGet(t.storageKey)) === t.nextRaw ? "committed" : "unavailable" : "conflict";
}
async function qTx(t) {
  const e = WXb(t.authId);
  if (e === void 0 || !Number.isSafeInteger(t.nowMs) || t.nowMs <= 0 || t.nowMs > Number.MAX_SAFE_INTEGER - lno) return {
    kind: "denied",
    reason: "invalid_state"
  };
  try {
    for (let n = 0; n < HXb; n++) {
      const i = GXb(await t.storageService.cursorDiskKVGet(e));
      if (i.kind === "invalid") return {
        kind: "denied",
        reason: "invalid_state"
      };
      const r = GTx(i, t.nowMs);
      if (r.kind === "cooldown" || r.kind === "denied") return r;
      const s = await zXb({
        storageService: t.storageService,
        storageKey: e,
        current: i,
        nextRaw: qXb(r.nextState)
      });
      if (s !== "conflict") return s === "unavailable" ? {
        kind: "denied",
        reason: "storage_unavailable"
      } : {
        kind: "claimed",
        opportunityNumber: r.opportunityNumber,
        nextEligibleAtMs: r.nextEligibleAtMs
      };
    }
  } catch {
    return {
      kind: "denied",
      reason: "storage_unavailable"
    };
  }
  return {
    kind: "denied",
    reason: "contention"
  };
}
async function VXb(t) {
  const e = WXb(t.authId);
  if (e === void 0) return !1;
  try {
    for (let n = 0; n < HXb; n++) {
      const i = GXb(await t.storageService.cursorDiskKVGet(e));
      if (i.kind === "invalid") return !1;
      if (i.kind === "valid" && i.state.kind === "suppressed") return !0;
      const r = await zXb({
        storageService: t.storageService,
        storageKey: e,
        current: i,
        nextRaw: qXb({
          kind: "suppressed"
        })
      });
      if (r !== "conflict") return r === "committed";
    }
  } catch {
    return !1;
  }
  return !1;
}
mm(), t5s(), inn(), bIs(), kd(), Yn();
var zTx = "parallel_agents_try_cloud_nudge_glass",
  VTx = {
    status: "no_repo"
  };
function KTx(t, e) {
  switch (e.kind) {
    case "claimed":
      return e.nextEligibleAtMs === void 0 ? {
        authId: t,
        kind: "terminal"
      } : {
        authId: t,
        kind: "cooldown",
        nextEligibleAtMs: e.nextEligibleAtMs
      };
    case "cooldown":
      return {
        authId: t,
        kind: "cooldown",
        nextEligibleAtMs: e.nextEligibleAtMs
      };
    case "denied":
      return {
        authId: t,
        kind: "terminal"
      };
    default:
      return e;
  }
}
function YTx(t, e, n) {
  return t === void 0 || t.authId !== e ? !0 : t.kind === "cooldown" && n >= t.nextEligibleAtMs;
}
function XTx(t, e) {
  return t === void 0 || e === void 0 ? t === e : t.kind === e.kind && t.repoUrl === e.repoUrl && t.runningAgentCount === e.runningAgentCount && t.worktreeCount === e.worktreeCount;
}
var QTx = class extends Pt {
  constructor(t) {
    super(), this.header = t;
  }
};
function ZTx(t, e) {
  const n = () => {
    const o = [];
    for (const l of t.agents.value) {
      if (l.source !== "local" || l.subagentParentId !== void 0) continue;
      const c = BTx(l);
      c !== void 0 && o.push(c);
    }
    const a = e.getWorktreeMetadataSnapshot().map(UTx).filter(l => l !== void 0);
    return jTx(o, a);
  };
  let i = n();
  const r = new Set();
  return {
    subscribe: o => {
      const a = new Pt(),
        l = a.add(new ua()),
        c = () => {
          const p = n();
          XTx(i, p) || (i = p, o());
        },
        u = p => p.source === "local" && p.subagentParentId === void 0 && !p.isArchived.value && (r.has(p.id) || t.isAgentLoaded(p.id) || p.status.value === "in_progress"),
        d = p => {
          const f = new QTx(p);
          f.add(p.status.onChange(c)), f.add(p.isArchived.onChange(c)), f.add(kvl(p.trackedGitRepos, c)), p.location !== void 0 && f.add(p.location.onChange(c)), l.set(p.id, f);
        },
        h = () => {
          const p = new Map();
          for (const f of t.agents.value) u(f) && p.set(f.id, f);
          for (const f of [...l.keys()]) p.get(f) !== l.get(f)?.header && l.deleteAndDispose(f);
          for (const f of p.values()) l.has(f.id) || d(f);
          c();
        };
      return h(), a.add(t.agents.onChange(h)), a.add(t.onDidLoadAgent(p => {
        r.add(p), h();
      })), a.add(t.onDidArchiveAgent(h)), a.add(t.onDidUnarchiveAgent(h)), a.add(e.onDidCreateWorktree(c)), a.add(e.onDidRemoveWorktree(c)), a.add(e.onDidUpdateWorktreeMetadata(c)), () => {
        a.dispose();
      };
    },
    getSnapshot: () => i
  };
}
function JTx() {
  const t = FXb(3),
    e = Qe(oa),
    n = Qe(JB);
  let i;
  t[0] !== e || t[1] !== n ? (i = ZTx(e, n), t[0] = e, t[1] = n, t[2] = i) : i = t[2];
  const r = i;
  return DTx(r.subscribe, r.getSnapshot);
}
function eEx() {
  const t = FXb(67),
    e = Qe(Zr),
    n = Qe(el),
    i = Qe(ll),
    r = Qe($1),
    s = Qe(AO),
    o = Qe(Pr),
    a = Qe(Qbe),
    l = Qe(Vu),
    c = o5i(),
    u = jo(c),
    d = JTx(),
    h = jo(d),
    [p, f] = Xau(null),
    g = jo(p),
    [_, b] = Xau(),
    y = cN(),
    [S, k] = Xau(),
    {
      cancel: w,
      schedule: T
    } = Q8(),
    {
      cancel: I,
      schedule: A
    } = Q8(),
    P = e5s(),
    M = jo(P);
  let N, O;
  t[0] !== c || t[1] !== _ || t[2] !== w || t[3] !== T ? (N = () => {
    if (_ === void 0 || _.authId !== c || _.kind !== "cooldown") return;
    const Me = _.nextEligibleAtMs;
    return T(() => {
      k(Me);
    }, Math.max(0, Me - Date.now())), w;
  }, O = [c, _, w, T], t[0] = c, t[1] = _, t[2] = w, t[3] = T, t[4] = N, t[5] = O) : (N = t[4], O = t[5]), ano(N, O);
  let U;
  t[6] !== c.length || t[7] !== P || t[8] !== d ? (U = c.length > 0 && P ? $Xb(d) : void 0, t[6] = c.length, t[7] = P, t[8] = d, t[9] = U) : U = t[9];
  const j = U,
    $ = _?.kind === "cooldown" && S === _.nextEligibleAtMs ? Math.max(y, S) : y,
    H = YTx(_, c, $),
    W = j !== void 0 && H ? c : void 0,
    z = W === void 0 ? void 0 : j;
  let K, G;
  t[10] !== u || t[11] !== I || t[12] !== W || t[13] !== z || t[14] !== M || t[15] !== s || t[16] !== o || t[17] !== A || t[18] !== l || t[19] !== h ? (K = () => {
    if (W === void 0 || z === void 0) return;
    let Me = !1;
    const Fe = () => {
      if (u.current !== W || !M.current || !s.isInitializedForIdentity(W)) return;
      const we = h.current;
      return $Xb(we) === z ? we : void 0;
    };
    return A(() => {
      (async () => {
        if (await s.whenStartupRefreshComplete(), await s.whenAuthChangeRefreshComplete(), Me || Fe() === void 0) return;
        const we = Date.now(),
          $e = await qTx({
            storageService: l,
            authId: W,
            nowMs: we
          });
        if (Me || (b(KTx(W, $e)), $e.kind !== "claimed")) return;
        const Le = Fe();
        if (Le === void 0) return;
        const qe = o.getExperimentParam(zTx, "variant", {
          disableExposureLog: !1
        });
        f({
          authId: W,
          armedAtMs: we,
          trigger: {
            ...Le
          },
          variant: qe
        });
      })();
    }, OTx), () => {
      Me = !0, I();
    };
  }, G = [u, I, W, z, M, s, o, A, l, h], t[10] = u, t[11] = I, t[12] = W, t[13] = z, t[14] = M, t[15] = s, t[16] = o, t[17] = A, t[18] = l, t[19] = h, t[20] = K, t[21] = G) : (K = t[20], G = t[21]), ano(K, G);
  const Y = p?.authId === c ? p : null,
    Q = zu(r.data);
  let X;
  t[22] !== Q ? (X = pMe(Q, {
    includeGitRepoProjects: !0
  }), t[22] = Q, t[23] = X) : X = t[23];
  const ee = X,
    te = Y?.trigger.repoUrl;
  let ie;
  t[24] !== te || t[25] !== ee ? (ie = te === void 0 ? void 0 : fZt([te], ee), t[24] = te, t[25] = ee, t[26] = ie) : ie = t[26];
  const re = ie;
  let se;
  t[27] !== a || t[28] !== re ? (se = re === void 0 ? VTx : a.getProjectSiblingSections({
    selectedTarget: pDe(re)
  }).cloudAvailability, t[27] = a, t[28] = re, t[29] = se) : se = t[29];
  const oe = se;
  let le;
  t[30] !== te || t[31] !== i ? (le = () => {
    te !== void 0 && i.emit({
      type: "newAgentWithCloudTargetRequested",
      payload: {
        repoUrls: [te]
      }
    });
  }, t[30] = te, t[31] = i, t[32] = le) : le = t[32];
  const ce = le;
  let ae;
  t[33] !== oe || t[34] !== ce || t[35] !== re ? (ae = {
    cloudAvailability: oe,
    onAccessConfirmed: ce,
    reasonWhy: "cloud_runtime_selection",
    selectedTarget: re,
    source: "cloud-agent"
  }, t[33] = oe, t[34] = ce, t[35] = re, t[36] = ae) : ae = t[36];
  const {
      ensureCloudGithubAccess: de
    } = nnn(ae),
    ue = Yau(void 0),
    pe = Yau(c);
  let me, fe;
  t[37] !== c ? (me = () => {
    pe.current !== c && (pe.current = c, ue.current?.close(), ue.current = void 0);
  }, fe = [c], t[37] = c, t[38] = me, t[39] = fe) : (me = t[38], fe = t[39]), ano(me, fe);
  let be;
  t[40] !== e || t[41] !== g || t[42] !== u || t[43] !== de || t[44] !== ce || t[45] !== l ? (be = async () => {
    const Me = g.current;
    if (Me === null || u.current !== Me.authId || (e.trackEvent("glass.parallel_agents_cloud_nudge.try_cloud_clicked", {
      trigger: Me.trigger.kind
    }), b({
      authId: Me.authId,
      kind: "terminal"
    }), await VXb({
      storageService: l,
      authId: Me.authId
    }), u.current !== Me.authId)) return;
    const {
      didOpenConnectModal: Fe
    } = await de();
    Fe || ce();
  }, t[40] = e, t[41] = g, t[42] = u, t[43] = de, t[44] = ce, t[45] = l, t[46] = be) : be = t[46];
  const ge = jo(be);
  let _e;
  t[47] !== e || t[48] !== g || t[49] !== u ? (_e = () => {
    const Me = g.current;
    Me === null || u.current !== Me.authId || e.trackEvent("glass.parallel_agents_cloud_nudge.later_clicked", {
      trigger: Me.trigger.kind
    });
  }, t[47] = e, t[48] = g, t[49] = u, t[50] = _e) : _e = t[50];
  const Ee = jo(_e);
  let ye;
  t[51] !== e || t[52] !== g || t[53] !== u || t[54] !== l ? (ye = async () => {
    const Me = g.current;
    Me === null || u.current !== Me.authId || (e.trackEvent("glass.parallel_agents_cloud_nudge.got_it_clicked", {
      trigger: Me.trigger.kind
    }), b({
      authId: Me.authId,
      kind: "terminal"
    }), await VXb({
      storageService: l,
      authId: Me.authId
    }));
  }, t[51] = e, t[52] = g, t[53] = u, t[54] = l, t[55] = ye) : ye = t[55];
  const Te = jo(ye),
    Ce = Yau(null);
  let De;
  t[56] !== e || t[57] !== Te || t[58] !== Ee || t[59] !== ge || t[60] !== Y || t[61] !== n ? (De = () => {
    const Me = Y;
    if (Me === null || Me.variant !== "try_cloud" && Me.variant !== "educational" || Ce.current === Me || Date.now() - Me.armedAtMs > FTx) return;
    Ce.current = Me, e.trackEvent("glass.parallel_agents_cloud_nudge.shown", {
      trigger: Me.trigger.kind,
      variant: Me.variant,
      runningAgentCount: Me.trigger.runningAgentCount,
      worktreeCount: Me.trigger.worktreeCount
    });
    const Fe = Me.variant === "try_cloud" ? [new rl("glass.parallelAgentsCloudNudge.tryCloud", "Try Cloud", "", !0, () => {
      ge.current();
    }), new rl("glass.parallelAgentsCloudNudge.later", "Later", "", !0, () => {
      Ee.current();
    })] : [new rl("glass.parallelAgentsCloudNudge.gotIt", "Got It", "", !0, () => {
      Te.current();
    })];
    ue.current = n.notify({
      id: lzb,
      severity: ii.Info,
      toastDurationMs: Wcx,
      closeNotificationOnToastDismiss: !0,
      message: $Tx(Me.trigger.kind),
      toastDescription: HTx,
      actions: {
        primary: Fe
      }
    });
  }, t[56] = e, t[57] = Te, t[58] = Ee, t[59] = ge, t[60] = Y, t[61] = n, t[62] = De) : De = t[62];
  let Re;
  t[63] !== e || t[64] !== Y || t[65] !== n ? (Re = [Y, e, n], t[63] = e, t[64] = Y, t[65] = n, t[66] = Re) : Re = t[66], ano(De, Re);
}
E(), S_(), xct(), Sd(), O_(), vb(), yVt(), CF(), bs(), Bh(), bT(), BX(), F_(), fu(), qG(), uZt(), kme(), UE(), m7(), BBe(), mm(), pu(), HM();
import { useCallback as $Ji, useRef as tEx } from "./react-runtime/react/esm-index-production.js";
Yn(), HPt();
var cno = "default_web_users_cloud_in_glass";
function nEx(t) {
  return typeof t == "boolean" ? t : void 0;
}
function iEx(t) {
  const e = t.repoUrls?.[0];
  return (e ? EO(e) : void 0) || t.id?.trim() || e;
}
function rEx(t) {
  let e,
    n = -1 / 0;
  for (const i of t) {
    if (i.source !== "cloud" || i.isArchived.value || i.targetEnvironment.type !== "new") continue;
    const r = i.targetEnvironment.environment,
      s = r.selectedPoolName?.trim();
    if (r.usePrivateWorker !== !0 || !s) continue;
    const o = iEx(r);
    o && i.lastUpdatedAt.value > n && (e = {
      repoUrl: o,
      poolName: s
    }, n = i.lastUpdatedAt.value);
  }
  return e;
}
function KXb(t, e) {
  return t.targetEnvironment.type === "new" ? [...e, t.targetEnvironment.environment.id].filter(Boolean) : e;
}
function uno(t) {
  return new Set(t.map(e => tf(e)).filter(e => e.length > 0));
}
function dno(t, e) {
  return e.some(n => t.has(tf(n)));
}
function YXb(t, e, n, i) {
  const r = uno(e);
  if (r.size !== 0) return t.findMaterializedLocalWorkspace((s, o) => !HRt(s, i) && dno(r, o), n);
}
function sEx(t, e) {
  return t.repoUrls && t.repoUrls.length > 0 ? t.repoUrls : lle(e.getMetadata(t.workspaceIdentifier));
}
function oEx(t, e, n, i) {
  const r = uno(e);
  if (r.size !== 0) for (const s of t) {
    if (HRt(s.workspaceIdentifier, i)) continue;
    const o = s.remoteAuthority !== void 0 && s.remoteAuthority.length > 0,
      a = hVe(s),
      l = sEx(s, n);
    if (!o && !a && dno(r, l)) return s.workspaceIdentifier;
  }
}
function aEx(t, e, n) {
  const i = uno(e);
  if (i.size !== 0) return t.findMaterializedLocalWorkspace((r, s) => r.id === n.id && dno(i, s), n);
}
function lEx(t) {
  if (ru(t)) return {
    ...t,
    glassWorktreeMode: "fresh",
    glassWorktreeInfo: void 0
  };
}
function cEx(t, e) {
  return !ru(t) || e.length === 0 ? t : {
    ...t,
    repoUrls: e
  };
}
function uEx(t) {
  const {
    agentHeader: e,
    cloudProjects: n,
    privateWorkers: i,
    targetRepoUrls: r,
    workspaceMetadataService: s
  } = t;
  if (e.targetEnvironment.type !== "new" || e.targetEnvironment.environment.usePrivateWorker !== !0) return;
  const o = e.environment.value,
    a = s.getMetadata(o)?.workerId?.trim();
  if (!a || !r.some(u => cg(u).length > 0)) return;
  const l = pOi({
    privateWorkers: i,
    workerId: a
  });
  return l ? {
    ...fZt(r, n, e.targetEnvironment.environment.cloudTargetKey),
    usePrivateWorker: !0,
    privateWorker: mBe(l),
    privateWorkerSource: "cursor-agent-worker-extension",
    privateWorkspaceIdentifier: o
  } : void 0;
}
function dEx(t) {
  const {
    agentHeader: e,
    cloudProjects: n,
    glassWorkspacesService: i,
    privateWorkers: r,
    recentlyOpenedWorkspaceProjects: s,
    removedRecentProjects: o,
    sidebarWorkspaceProjects: a,
    homeWorkspaceIdentifier: l,
    workspaceMetadataService: c,
    rememberNewAgentEnvironmentSelection: u,
    newAgentDefaultEnvironment: d,
    lastUsedSharedPool: h,
    remoteControlAvailable: p,
    newProjectAvailable: f,
    resolveHeaderRepoUrls: g
  } = t;
  if (f && gHg(e)) return fOi();
  if (d !== "shared-pool" && e.targetEnvironment.type === "new" && e.targetEnvironment.environment.workspaceBinding !== void 0) {
    const I = jX(e.targetEnvironment, n, c, []);
    if (m5(I)) return I;
    const A = lut(e, c) ? MNn(e) : void 0;
    if (A !== void 0) return jX({
      type: "existing",
      environment: A
    }, n, c, []);
  }
  const _ = g(e),
    b = KXb(e, _);
  if (d !== "shared-pool") {
    const I = uEx({
      agentHeader: e,
      cloudProjects: n,
      privateWorkers: r,
      targetRepoUrls: b,
      workspaceMetadataService: c
    });
    if (I) return I;
  }
  const y = N0(c, e.environment.value),
    S = BAt(y);
  if (!u) {
    const I = S ? void 0 : YXb(i, b, l, o),
      A = I ? {
        type: "existing",
        environment: I
      } : Kjb(e.targetEnvironment, l, {
        repoUrls: b,
        recentlyOpenedWorkspaceProjects: s,
        removedRecentProjects: o
      });
    return jX(A, n, c, b);
  }
  const k = I => cEx(gZt(I, c), b),
    w = () => {
      const A = (HRt(e.environment.value, o) ? void 0 : aEx(i, b, e.environment.value)) ?? YXb(i, b, e.environment.value, o);
      if (A) return k(A);
      const P = e.targetEnvironment;
      if (P.type === "existing") {
        if (ZJ(P.environment)) return k(l);
        if (!HRt(P.environment, o)) return LBl(jX(P, n, c, b));
      }
      const M = oEx([...s, ...a], b, c, o);
      return M ? k(M) : void 0;
    },
    T = () => {
      const I = e.targetEnvironment;
      if (I.type === "new") {
        const P = jX(I, n, c, b);
        if (vOi(P)) return P;
      }
      const A = I.type === "new";
      return UAt({
        repoUrls: b,
        cloudProjects: n,
        displayName: A ? I.environment.name : void 0,
        preferredCloudTargetKey: A ? I.environment.cloudTargetKey : void 0
      });
    };
  switch (d) {
    case "cloud":
      return T() ?? w() ?? k(l);
    case "local":
      return w() ?? T() ?? k(l);
    case "new-worktree":
      {
        const I = w() ?? k(l);
        return ru(I) && bA(I.id) ? I : lEx(I);
      }
    case "shared-pool":
      {
        const I = e.targetEnvironment;
        return I.type === "new" && I.environment.usePrivateWorker === !0 && I.environment.selectedPoolName?.trim() ? jX(I, n, c, b) : h !== void 0 ? {
          ...SOi({
            repoUrl: h.repoUrl,
            poolName: h.poolName,
            cloudProjects: n
          }),
          startTargetSelection: "existingAgent"
        } : T() ?? w() ?? k(l);
      }
    case "remote-control":
      {
        const I = w() ?? gZt(l, c);
        if (!ru(I) || !p) return I;
        const P = (dno(uno(b), i.getWorkspaceRepoUrls(I.id)) ? b : lle(c.getMetadata(I.id))).filter(O => cg(O).length > 0),
          M = hC(I.id, {
            repoUrls: P
          });
        return (P.length === 0 ? qBl({
          project: M,
          workspaceMetadataService: c,
          connectedPrivateWorkers: r
        }) : zBl({
          project: M,
          cloudProjects: n,
          workspaceMetadataService: c,
          connectedPrivateWorkers: r
        })) ?? I;
      }
    case "last-used":
      {
        const I = e.targetEnvironment;
        return I.type === "existing" && (ZJ(I.environment) || HRt(I.environment, o)) ? w() ?? k(l) : uj0(jX(I, n, c, b), e, r);
      }
    default:
      return d;
  }
}
function hEx({
  agentHeader: t,
  workspaceMetadataService: e
}) {
  if (t.targetEnvironment.type === "new" && (t.targetEnvironment.environment.workspaceBinding !== void 0 || t.targetEnvironment.environment.usePrivateWorker === !0) || gHg(t)) return !0;
  const n = N0(e, t.environment.value);
  return BAt(n);
}
function pEx({
  agentHeader: t,
  fallbackHeader: e,
  baselineTarget: n,
  cloudProjects: i,
  workspaceMetadataService: r,
  resolveHeaderRepoUrls: s
}) {
  const o = t ?? e;
  if (o === void 0 || hEx({
    agentHeader: o,
    workspaceMetadataService: r
  })) return;
  const a = KXb(o, s(o)),
    l = t === void 0 ? jX(o.targetEnvironment, i, r, a) : n;
  if (l !== void 0 && vOi(l)) return;
  const c = o.targetEnvironment,
    u = UAt({
      repoUrls: a,
      cloudProjects: i,
      displayName: c.type === "new" ? c.environment.name : void 0,
      preferredCloudTargetKey: c.type === "new" ? c.environment.cloudTargetKey : void 0
    });
  return l !== void 0 && u !== void 0 && !cut(l, u) ? jAt(u, o) : void 0;
}
function mEx(t) {
  const {
      agentHeader: e,
      fallbackHeader: n,
      ...i
    } = t,
    r = e ?? (i.rememberNewAgentEnvironmentSelection && i.newAgentDefaultEnvironment !== "last-used" ? n : void 0);
  if (r === void 0) return;
  const s = dEx({
    ...i,
    agentHeader: r
  });
  return s === void 0 ? void 0 : jAt(s, r);
}
function fEx(t) {
  const e = t.getExperimentParam(cno, "enabled", {
    disableExposureLog: !0
  });
  return t.hasExperimentOverride(cno) ? e ? "treatment" : "control" : t.getExperimentGroup(cno, {
    disableExposureLog: !0
  }) === null ? void 0 : e ? "treatment" : "control";
}
function gEx({
  cloudProjects: t,
  findLastRealAgentHeader: e,
  findLastUsedSharedPool: n,
  glassWorkspacesService: i,
  privateWorkers: r,
  recentlyOpenedWorkspaceProjects: s,
  removedRecentProjects: o,
  sidebarWorkspaceProjects: a,
  workspaceMetadataService: l,
  newAgentDefaultEnvironment: c,
  remoteControlAvailable: u,
  newProjectAvailable: d
}) {
  const h = Qe(Vu),
    p = Qe(Pr),
    f = Qe(AO),
    {
      homeWorkspaceIdentifier: g
    } = $Pt(),
    {
      authId: _
    } = fN(),
    b = yb("glass_remember_new_agent_environment_selection", !0),
    y = tEx(!1),
    S = $Ji(A => {
      const P = Fk(A.trackedGitRepos.value).filter(Boolean);
      return P.length > 0 ? P : i.getWorkspaceRepoUrls(A.environment.value);
    }, [i]),
    k = $Ji(({
      agentHeader: A,
      fallbackHeader: P
    }) => A !== void 0 ? A : c === "last-used" ? e() : b ? P : void 0, [e, c, b]),
    w = $Ji(A => {
      const P = c === "shared-pool" ? n() : void 0;
      return mEx({
        agentHeader: A,
        cloudProjects: t,
        glassWorkspacesService: i,
        privateWorkers: r,
        recentlyOpenedWorkspaceProjects: s,
        removedRecentProjects: o,
        sidebarWorkspaceProjects: a,
        homeWorkspaceIdentifier: g,
        workspaceMetadataService: l,
        rememberNewAgentEnvironmentSelection: b,
        newAgentDefaultEnvironment: c,
        lastUsedSharedPool: P,
        remoteControlAvailable: u,
        newProjectAvailable: d,
        resolveHeaderRepoUrls: S
      });
    }, [t, n, i, c, d, r, s, o, a, b, u, S, g, l]),
    T = $Ji((A, P) => w(k({
      agentHeader: A,
      fallbackHeader: P?.fallbackHeader
    })), [k, w]),
    I = $Ji(async (A, P, M) => {
      if (y.current) return;
      const N = _.length > 0 ? KTt(Uh.DEFAULT_WEB_USERS_CLOUD_IN_GLASS_CONSUMED, _) : void 0,
        O = N === void 0 ? !1 : Ict(h.get(N, qo.APPLICATION), !1, nEx),
        U = c === "last-used" && !O && N !== void 0 && f.isInitializedForIdentity(_) ? fEx(p) : void 0,
        j = k({
          agentHeader: A,
          fallbackHeader: M?.fallbackHeader
        }),
        $ = w(j);
      if (U === void 0 || N === void 0) {
        await P($);
        return;
      }
      const H = pEx({
        agentHeader: j,
        fallbackHeader: M?.fallbackHeader,
        baselineTarget: $,
        cloudProjects: t,
        workspaceMetadataService: l,
        resolveHeaderRepoUrls: S
      });
      if (H === void 0) {
        await P($);
        return;
      }
      y.current = !0;
      try {
        if (!(await P(U === "treatment" ? H : $))) return;
        h.store(N, JSON.stringify(!0), qo.APPLICATION, qg.USER), f.isInitializedForIdentity(_) && p.getExperimentParam(cno, "enabled", {
          disableExposureLog: !1
        });
      } finally {
        y.current = !1;
      }
    }, [_, t, f, p, c, S, k, w, h, l]);
  return {
    previewPreferredTargetForHeader: T,
    runWithPreferredTargetForNewAgent: I
  };
}
kd(), i7e(), Yn();
function Zau(t) {
  return t === "new-agent" || t === "new-project";
}