function O7_(t) {
  const {
      composerId: e,
      inputs: n,
      composerDataService: i,
      backgroundComposerDataService: r,
      aiServerConfigService: s
    } = t,
    o = i.getHandleIfLoadedReactive(e),
    a = n.backgroundComposerId,
    l = n.composerHasBlockingPendingActions || o !== void 0 && (i.getIsBlockingUserDecision(o) || !!o.data.hasBlockingPendingActions),
    c = n.headerPendingInteraction || l,
    u = n.composerHeaderExists,
    d = mvw({
      backgroundComposerId: a,
      backgroundComposerDataService: r
    }),
    h = b1l({
      backgroundComposerStatus: Ops(r, a),
      loadedComposerStatus: o?.data.status
    }),
    p = wc(e),
    f = o?.data.status === "aborted",
    g = !p && f,
    {
      durableStatus: _,
      headerOnlyCloudSubagentIsActive: b,
      cloudSubagentHeaderIsTerminal: y
    } = UxT({
      childHeaderExists: n.childHeaderExists,
      hasLocalComposerRow: u,
      headerStatus: n.headerStatus,
      isCloudSubagentId: p,
      taskBubbleFallbackStatus: n.baseStatus
    }),
    S = jxT({
      handle: o,
      isCloudSubagentId: p,
      isGenerating: h,
      durableStatus: _,
      cloudSubagentHeaderIsTerminal: y,
      headerOnlyCloudSubagentIsActive: b,
      hasRegisteredBackgroundSubagentWork: n.hasRegisteredBackgroundSubagentWork,
      headerPinnedWorkerOffline: n.headerPinnedWorkerOffline
    }),
    k = Pmv({
      composerId: e,
      handle: o,
      composerDataService: i,
      backgroundComposerDataService: r,
      aiServerConfigService: s
    });
  return {
    backgroundSubagentIsStarting: d,
    durableStatus: _,
    hasLocalComposerRow: u,
    isGenerating: h,
    localComposerIsAborted: g,
    handleIsAborted: f,
    subagentIsActive: S,
    trayBlockingAttention: c,
    allowPendingToolApproval: k.pendingApproval !== void 0,
    pendingApprovalActionLabel: k.pendingApproval?.actionLabel,
    hasCreatePlanToolCall: k.hasCreatePlanToolCall
  };
}
function aRT(t) {
  const {
      composerId: e,
      inputs: n,
      composerDataService: i,
      backgroundComposerDataService: r,
      aiServerConfigService: s
    } = t,
    o = n.mcpServers,
    a = O7_({
      composerId: e,
      inputs: n,
      composerDataService: i,
      backgroundComposerDataService: r,
      aiServerConfigService: s
    }),
    {
      backgroundSubagentIsStarting: l,
      durableStatus: c,
      hasLocalComposerRow: u,
      isGenerating: d,
      localComposerIsAborted: h,
      handleIsAborted: p,
      subagentIsActive: f,
      trayBlockingAttention: g,
      allowPendingToolApproval: _,
      pendingApprovalActionLabel: b,
      hasCreatePlanToolCall: y
    } = a,
    S = i.getHandleIfLoadedReactive(e),
    k = n.backgroundComposerId,
    w = wc(e),
    T = dIt(S, {
      composerDataService: i,
      aiServerConfigService: s,
      mcpServers: o
    }),
    I = n.headerPinnedWorkerOffline && f && T === void 0,
    A = !I && $xT({
      backgroundSubagentIsStarting: l,
      baseStatus: c,
      childHeaderExists: n.childHeaderExists,
      hasLocalComposerRow: u,
      isCloudSubagentId: w
    }),
    P = wAs(S, f, {
      composerDataService: i,
      toolCallHumanReviewService: t.toolCallHumanReviewService,
      serverConfigService: s
    }),
    M = S !== void 0 && S.data.hasPendingPlan === !0,
    N = I ? lyd : Fvf({
      allowPendingToolApproval: _,
      currentActionLabel: P,
      handle: S,
      headerSubtitle: n.headerSubtitle,
      isActive: f,
      isStarting: A,
      pendingApprovalSummary: T?.summary
    }),
    O = S ? Fvf({
      allowPendingToolApproval: !1,
      handle: S,
      isActive: tll({
        handle: S,
        hasRealSubagentHandle: !w,
        serviceReportsGenerating: d
      }),
      isStarting: !1
    }).trim() : "",
    U = I || T !== void 0 || A || M || N === Eas || P === Eas;
  return {
    allowPendingToolApproval: _,
    pendingApprovalActionLabel: b,
    hasCreatePlanToolCall: y,
    hasLocalComposerRow: u,
    isStarting: A,
    name: n.composerName,
    environment: k ? "cloud" : i.isWorktreeComposer(e) ? "worktree" : void 0,
    localComposerIsAborted: h,
    handleIsAborted: p,
    trayBlockingAttention: g,
    subagentIsActive: f,
    subtitle: N,
    reactiveSubtitle: O,
    shouldPreferDerivedSubtitle: U
  };
}
function F7_(t, e) {
  const n = {},
    i = [...e],
    r = new Set(i);
  for (const s of i) {
    const o = t.getHandleIfLoadedReactive(s),
      a = h1e(o?.data.subagentComposerIds ?? []);
    n[s] = a;
    for (const l of a) r.has(l) || (r.add(l), i.push(l));
  }
  return n;
}
function B7_(t, e) {
  if (e === void 0) return bjs;
  const n = t.getHandleIfLoadedReactive(e);
  return n === void 0 ? bjs : h1e(n.data.subagentComposerIds ?? []);
}
function lRT(t, e) {
  return e === void 0 ? O2c : F7_(t, B7_(t, e));
}
function cRT(t, e, n, i = O2c) {
  if (e === void 0) return W7_;
  const r = n?.composerId === e ? n : void 0,
    s = new Map(N7_(r ?? t.getHandleIfLoadedReactive(e)));
  for (const [o, a] of Object.entries(i)) {
    if (!a.some(c => !wc(c))) continue;
    const l = N7_(t.getHandleIfLoadedReactive(o));
    for (const [c, u] of l) s.set(c, D7_(s.get(c), u));
  }
  return s;
}
function uRT(t, e) {
  return e === void 0 ? !1 : t.getHandleIfLoadedReactive(e)?.data.status === "generating";
}
function dRT(t, e, n) {
  const i = _js(15),
    r = Qe(no);
  let s;
  i[0] !== e ? (s = f => uRT(f, e), i[0] = e, i[1] = s) : s = i[1];
  const o = O2(r, s);
  let a;
  i[2] !== e ? (a = f => B7_(f, e), i[2] = e, i[3] = a) : a = i[3];
  const l = O2(r, a);
  let c;
  i[4] !== e ? (c = f => lRT(f, e), i[4] = e, i[5] = c) : c = i[5];
  const u = O2(r, c);
  let d;
  i[6] !== u || i[7] !== n || i[8] !== e ? (d = f => cRT(f, e, n, u), i[6] = u, i[7] = n, i[8] = e, i[9] = d) : d = i[9];
  const h = O2(r, d);
  let p;
  return i[10] !== l || i[11] !== u || i[12] !== o || i[13] !== h ? (p = {
    childComposerIds: l,
    nestedComposerIdsById: u,
    parentComposerIsGenerating: o,
    taskBubbleTrayFieldsByComposerId: h
  }, i[10] = l, i[11] = u, i[12] = o, i[13] = h, i[14] = p) : p = i[14], p;
}
function hRT(t) {
  const {
    currentAgentReference: e,
    headers: n,
    parentComposerId: i
  } = t;
  if (i !== void 0) return e?.header.id === i ? e.header : n.find(r => r.id === i) ?? t.getLoadedHeader(i);
}
function U7_(t) {
  const e = _js(7),
    {
      agentRepositoryService: n,
      cloudChildIds: i,
      projectWorkerIds: r,
      projectWorkerMembershipPending: s
    } = t;
  let o;
  if (e[0] !== i || e[1] !== r || e[2] !== s) {
    const h = new Set(r),
      p = [],
      f = [];
    for (const g of i) (l7_({
      childId: g,
      projectWorkerIdSet: h,
      projectWorkerMembershipPending: s
    }) ? p : f).push(g);
    o = {
      workerIds: p,
      conversationIds: f
    }, e[0] = i, e[1] = r, e[2] = s, e[3] = o;
  } else o = e[3];
  const {
      workerIds: a,
      conversationIds: l
    } = o,
    c = sZt(a, n, "header"),
    u = sZt(l, n, "conversation");
  let d;
  return e[4] !== u || e[5] !== c ? (d = x$g({
    primary: u,
    secondary: c
  }), e[4] = u, e[5] = c, e[6] = d) : d = e[6], d;
}
function pRT(t, e, n, i, r) {
  const s = _js(57),
    o = Qe(oa),
    a = jh(BC),
    l = ji(t, WD),
    c = R2c(l),
    u = zu(o.agents),
    d = r.parentComposerIsGenerating;
  let h;
  s[0] !== o ? (h = X => o.getAgentHeader(X), s[0] = o, s[1] = h) : h = s[1];
  let p;
  s[2] !== u || s[3] !== e || s[4] !== n || s[5] !== h ? (p = hRT({
    currentAgentReference: e,
    headers: u,
    parentComposerId: n,
    getLoadedHeader: h
  }), s[2] = u, s[3] = e, s[4] = n, s[5] = h, s[6] = p) : p = s[6];
  const f = p,
    g = XYv(f),
    _ = g !== void 0;
  let b, y;
  s[7] !== a || s[8] !== n || s[9] !== r.taskBubbleTrayFieldsByComposerId || s[10] !== _ ? (b = () => {
    if (!(a === void 0 || n === void 0)) for (const [X, ee] of r.taskBubbleTrayFieldsByComposerId) ee.toolCallId === void 0 || !wc(X) || (_ ? a.noteProjectWorkerDispatch(n, ee.toolCallId) : ee.statusOverride === "in_progress" && a.noteLiveCloudTaskCall(ee.toolCallId, X));
  }, y = [a, n, _, r.taskBubbleTrayFieldsByComposerId], s[7] = a, s[8] = n, s[9] = r.taskBubbleTrayFieldsByComposerId, s[10] = _, s[11] = b, s[12] = y) : (b = s[11], y = s[12]), N2c(b, y);
  const S = g?.workerIds ?? bjs,
    k = g?.placementByWorkerId ?? L2c,
    w = nRT(f?.conversationState);
  let T;
  s[13] !== r.taskBubbleTrayFieldsByComposerId || s[14] !== w.pendingTaskAgentIds ? (T = L7_(r.taskBubbleTrayFieldsByComposerId, w.pendingTaskAgentIds), s[13] = r.taskBubbleTrayFieldsByComposerId, s[14] = w.pendingTaskAgentIds, s[15] = T) : T = s[15];
  const I = T;
  let A;
  if (s[16] !== r.taskBubbleTrayFieldsByComposerId) {
    A = new Map();
    for (const [X, ee] of r.taskBubbleTrayFieldsByComposerId) ee.environment !== void 0 && A.set(X, ee.environment);
    s[16] = r.taskBubbleTrayFieldsByComposerId, s[17] = A;
  } else A = s[17];
  const P = A;
  let M;
  s[18] !== r.taskBubbleTrayFieldsByComposerId ? (M = JxT(r.taskBubbleTrayFieldsByComposerId), s[18] = r.taskBubbleTrayFieldsByComposerId, s[19] = M) : M = s[19];
  const N = M;
  let O;
  s[20] !== r.childComposerIds || s[21] !== w.cloudChildIds || s[22] !== S ? (O = h1e([...w.cloudChildIds, ...r.childComposerIds.filter(wc), ...S]), s[20] = r.childComposerIds, s[21] = w.cloudChildIds, s[22] = S, s[23] = O) : O = s[23];
  const U = O,
    j = g?.resolution === "pending";
  let $;
  s[24] !== o || s[25] !== U || s[26] !== S || s[27] !== j ? ($ = {
    agentRepositoryService: o,
    cloudChildIds: U,
    projectWorkerIds: S,
    projectWorkerMembershipPending: j
  }, s[24] = o, s[25] = U, s[26] = S, s[27] = j, s[28] = $) : $ = s[28];
  const H = U7_($);
  let W;
  if (s[29] !== u || s[30] !== H.headersById || s[31] !== U) {
    const X = new Map(u.map(mRT));
    for (const ee of U) if (!X.has(ee)) {
      const te = H.headersById.get(ee);
      te && X.set(ee, te);
    }
    W = X.size === u.length ? u : [...X.values()], s[29] = u, s[30] = H.headersById, s[31] = U, s[32] = W;
  } else W = s[32];
  const z = W;
  let K;
  s[33] !== c || s[34] !== H.statusById || s[35] !== z || s[36] !== i || s[37] !== n || s[38] !== d || s[39] !== r.childComposerIds || s[40] !== r.nestedComposerIdsById || s[41] !== r.taskBubbleTrayFieldsByComposerId || s[42] !== w.pendingTaskAgentIds || s[43] !== g || s[44] !== N || s[45] !== P || s[46] !== I ? (K = tAT({
    backgroundWorkItems: c,
    headerStatusByAgentId: H.statusById,
    headers: z,
    includeCompletedChildAgents: i,
    projectWorkerMembership: g,
    loadedChildComposerIds: r.childComposerIds,
    loadedNestedComposerIdsById: r.nestedComposerIdsById,
    pendingTaskAgentIds: w.pendingTaskAgentIds,
    parentComposerIsGenerating: d,
    parentComposerId: n,
    supersededTaskRunAliasIds: N,
    taskBubbleAgentIds: [...r.taskBubbleTrayFieldsByComposerId.keys()],
    taskBubbleEnvironmentByAgentId: P,
    taskBubbleStatusByAgentId: I
  }), s[33] = c, s[34] = H.statusById, s[35] = z, s[36] = i, s[37] = n, s[38] = d, s[39] = r.childComposerIds, s[40] = r.nestedComposerIdsById, s[41] = r.taskBubbleTrayFieldsByComposerId, s[42] = w.pendingTaskAgentIds, s[43] = g, s[44] = N, s[45] = P, s[46] = I, s[47] = K) : K = s[47];
  const G = K,
    Y = uDe(G.childAgentIds);
  let Q;
  return s[48] !== Y || s[49] !== G.canonicalIdByAlias || s[50] !== H || s[51] !== U || s[52] !== w || s[53] !== S || s[54] !== g || s[55] !== k ? (Q = {
    canonicalIdByAlias: G.canonicalIdByAlias,
    childAgentIds: Y,
    projectWorkerIds: S,
    projectWorkerMembership: g,
    projectWorkerPlacementById: k,
    parentConversation: w,
    cloudChildHeaderIndex: H,
    cloudChildIds: U
  }, s[48] = Y, s[49] = G.canonicalIdByAlias, s[50] = H, s[51] = U, s[52] = w, s[53] = S, s[54] = g, s[55] = k, s[56] = Q) : Q = s[56], Q;
}
function mRT(t) {
  return [t.id, t];
}
function fRT(t) {
  const e = _js(2);
  let n;
  e[0] !== t ? (n = HxT(t), e[0] = t, e[1] = n) : n = e[1];
  const i = n,
    [r, s] = M7_(i);
  return WxT(r, i) || s(i), r.headers;
}
function gRT({
  agentReference: t,
  canonicalIdByAlias: e,
  childAgentIds: n,
  cloudChildHeaderIndex: i,
  cloudChildIds: r,
  doneSectionEnabled: s,
  projectWorkerIds: o,
  projectWorkerMembershipPending: a = !1,
  projectWorkerPlacementById: l = L2c,
  projectRecentsEnabled: c = !1,
  resolveCompletedCloudReview: u = !0,
  resolveRowDetails: d = !0,
  parentAgentId: h,
  parentConversation: p,
  parentComposerSnapshot: f,
  trayWorkspace: g
}) {
  const _ = Qe(oa),
    b = Qe(no),
    y = ji(g, ep),
    S = ji(g, el),
    k = ji(g, dh),
    w = ji(g, TX),
    T = ji(g, RA),
    I = Qe(Fy),
    A = ji(g, WD),
    P = Qe(tg),
    M = ji(g, Iw),
    N = zl(M, A3e(ze => ze.allServers(), [])),
    O = R2c(A),
    U = zu(_.agents),
    j = (h === void 0 ? void 0 : _.getAgentHeader(h)) ?? t?.header,
    $ = j === void 0 ? void 0 : b.getRootComposerId(j.id),
    H = ($ === void 0 ? void 0 : _.getAgentHeader($)) ?? (t?.header.id === $ ? t?.header : void 0),
    W = Gm(H?.environment),
    z = fRT(U),
    K = FU(() => h1e(n).filter(wc), [n]),
    G = FU(() => new Set(r), [r]),
    Y = FU(() => K.filter(ze => !G.has(ze)), [K, G]),
    Q = iRT([]),
    [X, ee] = M7_(() => new Set());
  N2c(() => {
    const ze = Q.current.filter(ct => G.has(ct) && K.includes(ct));
    Q.current = Y, ze.length !== 0 && ee(ct => {
      const ht = new Set(ct);
      for (const xe of ze) ht.add(xe);
      return ht;
    });
  }, [K, G, Y]), N2c(() => {
    ee(ze => {
      let ct = !1;
      const ht = new Set(ze);
      for (const xe of ze) i.headersById.has(xe) && (ht.delete(xe), ct = !0);
      return ct ? ht : ze;
    });
  }, [i.headersById, i.loadRevision]);
  const te = uDe(FU(() => {
      const ze = [...Y];
      for (const ct of X) K.includes(ct) && !i.headersById.has(ct) && ze.push(ct);
      return ze;
    }, [K, i.headersById, Y, X])),
    ie = U7_({
      agentRepositoryService: _,
      cloudChildIds: te,
      projectWorkerIds: o,
      projectWorkerMembershipPending: a
    }),
    re = FU(() => x$g({
      primary: i,
      secondary: ie
    }), [i, ie]),
    se = re.loadRevision,
    oe = h,
    le = FU(() => {
      const ze = new Map();
      for (const ct of O) ct.kind === "subagent" && ze.set(x2c(ct), ct);
      return ze;
    }, [O]),
    ce = zl(b, A3e(ze => F7_(ze, n), [n])),
    ae = FU(() => oe === void 0 || n.length === 0 ? H7_ : OxT({
      canonicalIdByAlias: e,
      parentComposerId: oe,
      childComposerIds: n,
      headers: z,
      loadedNestedComposerIdsById: ce
    }), [e, z, n, ce, oe]),
    de = FU(() => {
      const ze = new Map(z.map(ct => [ct.id, ct]));
      for (const ct of ae.trayComposerIds) {
        const ht = re.headersById.get(ct) ?? _.getAgentHeader(ct);
        ht && ze.set(ct, ht);
      }
      return ze;
    }, [_, z, re.headersById, ae.trayComposerIds]),
    ue = FU(() => {
      const ze = new Set(o);
      return new Set(ae.trayComposerIds.filter(ct => l7_({
        childId: ct,
        projectWorkerIdSet: ze,
        projectWorkerMembershipPending: a
      })));
    }, [o, a, ae.trayComposerIds]),
    pe = f.taskBubbleTrayFieldsByComposerId,
    me = FU(() => L7_(pe, p.pendingTaskAgentIds, ue), [p.pendingTaskAgentIds, ue, pe]),
    fe = FU(() => ({
      composerDataService: b,
      composerIds: ae.trayComposerIds
    }), [b, ae.trayComposerIds]),
    be = O2(fe, oRT),
    ge = FU(() => {
      const ze = new Map();
      for (const ct of ae.trayComposerIds) {
        const ht = de.get(ct),
          xe = re.fieldsById.get(ct),
          lt = be.get(ct),
          He = me[ct],
          Ne = ue.has(ct);
        ze.set(ct, {
          baseStatus: He ?? xe?.status ?? ht?.status.value ?? (Ne ? "done" : "in_progress"),
          backgroundComposerId: lt?.backgroundComposerId,
          childHeaderExists: ht !== void 0,
          composerHasBlockingPendingActions: lt?.hasBlockingPendingActions ?? !1,
          composerHeaderExists: lt !== void 0,
          hasRegisteredBackgroundSubagentWork: !Ne && le.has(ct),
          headerStatus: xe?.status ?? ht?.status.value,
          headerPendingInteraction: xe?.hasPendingInteraction === !0 || ht?.hasPendingInteraction?.value === !0,
          headerSubtitle: xe?.subtitle?.trim() ?? ht?.subtitle.value?.trim() ?? "",
          headerPinnedWorkerOffline: xe?.pinnedWorkerOffline === !0 || ht?.pinnedWorkerOffline?.value === !0
        });
      }
      return ze;
    }, [le, re.fieldsById, be, ue, me, de, ae.trayComposerIds]),
    _e = FU(() => {
      const ze = new Set();
      if (!c) return ze;
      for (const [ct, ht] of ge) wc(ct) && ht.headerStatus === "done" && !ht.headerPendingInteraction && ze.add(ct);
      return ze;
    }, [c, ge]),
    Ee = FU(() => {
      const ze = new Map();
      if (d) return ze;
      if (_e.size === 0) return ge;
      for (const [ct, ht] of ge) _e.has(ct) || ze.set(ct, ht);
      return ze;
    }, [_e, d, ge]),
    ye = mws(b, Ee, A3e((ze, ct, ht) => O7_({
      composerId: ct,
      inputs: ht,
      composerDataService: ze,
      backgroundComposerDataService: T,
      aiServerConfigService: I
    }), [I, T])),
    Te = FU(() => {
      const ze = new Map();
      if (!d) return ze;
      for (const ct of ae.trayComposerIds) {
        if (_e.has(ct)) continue;
        const ht = ge.get(ct);
        if (!ht) continue;
        const xe = be.get(ct);
        ze.set(ct, {
          ...ht,
          composerName: xe?.name ?? "",
          mcpServers: N
        });
      }
      return ze;
    }, [be, N, _e, d, ge, ae.trayComposerIds]),
    Ce = mws(b, Te, A3e((ze, ct, ht) => aRT({
      composerId: ct,
      inputs: ht,
      composerDataService: ze,
      backgroundComposerDataService: T,
      aiServerConfigService: I,
      toolCallHumanReviewService: w
    }), [I, T, w])),
    De = FU(() => {
      if (!d || _e.size === 0) return Ce;
      const ze = new Map(Ce);
      for (const ct of _e) {
        const ht = de.get(ct),
          xe = re.fieldsById.get(ct),
          lt = be.get(ct);
        ze.set(ct, {
          allowPendingToolApproval: !1,
          hasCreatePlanToolCall: !1,
          hasLocalComposerRow: lt !== void 0,
          isStarting: !1,
          name: lt?.name ?? "",
          environment: void 0,
          localComposerIsAborted: !1,
          handleIsAborted: !1,
          trayBlockingAttention: !1,
          subagentIsActive: !1,
          subtitle: xe?.subtitle?.trim() ?? ht?.subtitle.value?.trim() ?? "",
          reactiveSubtitle: "",
          shouldPreferDerivedSubtitle: !0
        });
      }
      return ze;
    }, [re.fieldsById, be, _e, d, Ce, de]),
    Re = uDe(d ? ae.trayComposerIds.filter(ze => !ue.has(ze) && De.get(ze)?.subagentIsActive === !0) : []),
    Me = EAT(b, Re, se),
    Fe = FU(() => {
      if (!t || ae.trayComposerIds.length === 0) return new Map();
      const ze = new Set(o),
        ct = new Map();
      if (!d) {
        for (const ht of ae.trayComposerIds) {
          const xe = de.get(ht),
            lt = re.fieldsById.get(ht),
            He = pe.get(ht),
            Ne = me[ht],
            tt = lt?.status ?? xe?.status.value,
            ot = ye.get(ht),
            gt = I2c({
              subagentId: ht,
              childHeaderStatus: tt,
              taskBubbleStatus: Ne
            }),
            pt = ge.get(ht)?.headerPendingInteraction === !0,
            mt = a7_({
              headerPendingInteraction: pt,
              taskBubbleIsTerminal: gt,
              composerOrHandleBlocking: ot?.trayBlockingAttention === !0
            }),
            bt = E2c(tt),
            It = ot?.allowPendingToolApproval === !0,
            Et = ue.has(ht),
            Tt = !Et && (le.has(ht) || p.pendingTaskAgentIds.includes(ht)),
            Gt = ot?.subagentIsActive === !0 || mt || It || Tt,
            jt = mjs({
              isCloudSubagentId: wc(ht),
              taskEnvironment: He?.environment,
              taskBubbleStatus: Ne,
              headerStatus: tt,
              hasLiveActivity: Gt,
              headerPendingInteraction: pt
            });
          if (jt && !ze.has(ht)) continue;
          const Ft = ge.get(ht)?.baseStatus ?? tt ?? "in_progress",
            Wt = c7_({
              subagentId: ht,
              localComposerIsAborted: ot?.localComposerIsAborted === !0,
              childHeaderStatus: tt,
              taskBubbleStatus: Ne,
              headerDescribesWorkerNotCall: Et,
              liveActivity: ot?.subagentIsActive === !0 || Tt || Ft === "in_progress" && !bt
            });
          ct.set(ht, g7_({
            allowPendingToolApproval: !gt && It,
            pendingApprovalActionLabel: gt ? void 0 : ot?.pendingApprovalActionLabel,
            blockedOnUserDecision: mt,
            baseStatus: Ft,
            composerIsActive: Wt,
            hasCreatePlanToolCall: !gt && ot?.hasCreatePlanToolCall === !0,
            id: ht,
            isStarting: xe === void 0 && Ft === "in_progress",
            lastUpdatedAtMs: lt?.lastUpdatedAt ?? xe?.lastUpdatedAt.value,
            localComposerIsAborted: ot?.localComposerIsAborted === !0,
            stopped: f7_({
              handleIsAborted: ot?.handleIsAborted === !0,
              headerSubtitle: ge.get(ht)?.headerSubtitle
            }),
            name: d7_({
              backgroundWorkTitle: Et ? void 0 : le.get(ht)?.title.trim(),
              bubbleDescription: Et ? void 0 : He?.description,
              composerTitle: "",
              headerTitle: lt?.name.trim() ?? xe?.name.value.trim() ?? "",
              isCloudSubagent: wc(ht),
              placeholderTitle: Et ? void 0 : p.placeholderLabelsByAgentId[ht]
            }),
            environment: m7_({
              composerId: ht,
              taskBubbleEnvironment: He?.environment,
              childHeaderSource: xe?.source,
              parentHeaderSource: c ? t.header.source : void 0
            }),
            subtitle: "",
            terminalFailure: jt,
            trayBlockingAttention: mt
          }));
        }
        return ct;
      }
      for (const ht of ae.trayComposerIds) {
        const xe = De.get(ht);
        if (!xe) continue;
        const lt = de.get(ht),
          He = re.fieldsById.get(ht),
          Ne = wc(ht),
          tt = pe.get(ht),
          ot = me[ht],
          gt = He?.status ?? lt?.status.value,
          pt = ue.has(ht),
          mt = mjs({
            isCloudSubagentId: Ne,
            taskEnvironment: tt?.environment,
            taskBubbleStatus: ot,
            headerStatus: gt,
            hasLiveActivity: xe.subagentIsActive || xe.trayBlockingAttention || xe.allowPendingToolApproval || !pt && (le.has(ht) || p.pendingTaskAgentIds.includes(ht)),
            headerPendingInteraction: ge.get(ht)?.headerPendingInteraction === !0
          });
        if (mt && !ze.has(ht)) continue;
        const bt = He?.name.trim() ?? lt?.name.value.trim() ?? "",
          It = Te.get(ht)?.baseStatus ?? lt?.status.value ?? "in_progress",
          Et = d7_({
            backgroundWorkTitle: pt ? void 0 : le.get(ht)?.title.trim(),
            bubbleDescription: pt ? void 0 : tt?.description,
            composerTitle: xe.name,
            headerTitle: bt,
            isCloudSubagent: Ne,
            placeholderTitle: pt ? void 0 : p.placeholderLabelsByAgentId[ht]
          }),
          Tt = xe.subagentIsActive ? Me.get(ht)?.trim() : void 0,
          Gt = pt ? ge.get(ht)?.headerSubtitle ?? "" : xe.shouldPreferDerivedSubtitle ? xe.subtitle : Tt || xe.reactiveSubtitle || xe.subtitle,
          jt = I2c({
            subagentId: ht,
            childHeaderStatus: gt,
            taskBubbleStatus: ot
          }),
          Ft = ge.get(ht)?.headerPendingInteraction === !0,
          Wt = a7_({
            headerPendingInteraction: Ft,
            taskBubbleIsTerminal: jt,
            composerOrHandleBlocking: xe.trayBlockingAttention
          }),
          nn = E2c(gt),
          tn = c7_({
            subagentId: ht,
            localComposerIsAborted: xe.localComposerIsAborted,
            childHeaderStatus: gt,
            taskBubbleStatus: ot,
            headerDescribesWorkerNotCall: pt,
            liveActivity: xe.subagentIsActive || ot === "in_progress" && !nn
          }),
          gn = lt === void 0 ? void 0 : RAT({
            header: lt,
            workspaceMetadataService: P
          }),
          Tn = g7_({
            allowPendingToolApproval: !jt && xe.allowPendingToolApproval,
            pendingApprovalActionLabel: jt ? void 0 : xe.pendingApprovalActionLabel,
            baseStatus: It,
            composerIsActive: tn,
            localComposerIsAborted: xe.localComposerIsAborted,
            hasCreatePlanToolCall: !jt && xe.hasCreatePlanToolCall,
            id: ht,
            isStarting: !pt && !jt && xe.isStarting,
            lastUpdatedAtMs: He?.lastUpdatedAt ?? lt?.lastUpdatedAt.value,
            stopped: f7_({
              handleIsAborted: xe.handleIsAborted,
              headerSubtitle: ge.get(ht)?.headerSubtitle
            }),
            name: Et,
            environment: m7_({
              composerId: ht,
              coreEnvironment: xe.environment,
              taskBubbleEnvironment: tt?.environment,
              childHeaderSource: lt?.source,
              parentHeaderSource: c ? t.header.source : void 0
            }),
            environmentInfo: gn,
            environmentIcon: qWg({
              placement: l.get(ht),
              childHeader: lt,
              rootHeader: H,
              workspaceMetadataService: P
            }),
            subtitle: Gt,
            terminalFailure: mt,
            trayBlockingAttention: Wt,
            blockedOnUserDecision: Wt
          });
        ct.set(ht, Tn);
      }
      return ct;
    }, [t, le, re.fieldsById, ye, p.pendingTaskAgentIds, p.placeholderLabelsByAgentId, c, o, l, d, H, W, De, Te, ge, Me, pe, de, ae.trayComposerIds, P]),
    we = FU(() => ae.trayComposerIds.flatMap(ze => {
      const ct = Fe.get(ze);
      return ct === void 0 ? [] : [ct];
    }), [Fe, ae.trayComposerIds]),
    $e = FU(() => c ? we.flatMap(ze => {
      const ct = de.get(ze.id);
      return ct === void 0 ? [] : [ct];
    }) : [], [c, de, we]),
    Le = P9i($e),
    qe = FU(() => {
      if (!c || oe === void 0) return we;
      const ze = new Set(PWg(we.map(ct => ct.id), $e, oe));
      return MYe(we.filter(ct => ze.has(ct.id)), Le);
    }, [Le, oe, $e, c, we]),
    Ue = FU(() => {
      if (!s || !u) return [];
      const ze = [];
      for (const ct of Fe.values()) ct.state === "completed" && wc(ct.id) && ze.push(ct.id);
      return ze.sort();
    }, [Fe, s, u]),
    Pe = uDe(Ue),
    Oe = QAT({
      agentIds: Pe,
      trayWorkspace: g
    }),
    Je = FU(() => {
      if (!c) return oAT({
        twoLevelGroups: ae.twoLevelGroups,
        rowsByComposerId: Fe
      }).detailedGroups;
      const ze = pAT(qe);
      return [...ze.active, ...ze.recent].map(ct => ({
        topLevel: ct,
        nestedRows: []
      }));
    }, [Fe, c, qe, ae.twoLevelGroups]),
    it = FU(() => v7_(Je, {
      completedCloudReviewById: Oe,
      doneSectionEnabled: s,
      includeAllCompletedGroups: c
    }), [Oe, Je, s, c]),
    rt = Np(g, qh),
    Ke = c ? "project" : t?.header.source === "cloud" ? "cloud" : "local",
    nt = A3e(() => {
      const ze = new Map(),
        ct = [];
      for (const ht of ae.trayComposerIds) {
        const xe = ge.get(ht),
          lt = LAT(b.getHandleIfLoaded(ht)?.data.status);
        ct.push([ht, xe?.baseStatus, xe?.headerStatus, xe?.headerPendingInteraction, xe?.composerHasBlockingPendingActions, xe?.hasRegisteredBackgroundSubagentWork, xe?.childHeaderExists, xe?.composerHeaderExists].join("|"));
        const He = Fe.get(ht);
        He !== void 0 && ze.set(ht, {
          state: He.state,
          terminalFailure: He.terminalFailure === !0,
          task: He.task,
          headerStatus: xe?.headerStatus,
          headerPendingInteraction: xe?.headerPendingInteraction === !0,
          handleStatus: lt
        });
      }
      return {
        resolveRowDetails: d,
        inputsFingerprint: ct.join(`
`),
        pill: OAT(it),
        rowsById: ze
      };
    }, [b, Fe, it, d, ge, ae.trayComposerIds]);
  return jAT({
    structuredLogService: rt,
    agentKind: Ke,
    agentId: h,
    takeSnapshot: nt
  }), {
    model: it,
    rows: qe,
    aiServerConfigService: I,
    backgroundSubagentWorkByComposerId: le,
    backgroundWorkService: A,
    composerDataService: b,
    composerService: y,
    mcpServers: N,
    notificationService: S,
    parentComposerId: oe,
    tabPersistenceService: k,
    toolCallHumanReviewService: w
  };
}
function vRT({
  state: t,
  parentAgentId: e,
  onSelectAgent: n,
  setExpanded: i,
  dismissStaleRow: r
}) {
  const {
      aiServerConfigService: s,
      backgroundSubagentWorkByComposerId: o,
      backgroundWorkService: a,
      composerDataService: l,
      composerService: c,
      mcpServers: u,
      notificationService: d,
      parentComposerId: h,
      tabPersistenceService: p,
      toolCallHumanReviewService: f
    } = t,
    g = e ?? h,
    _ = A3e(async A => {
      let P = l.getHandleIfLoaded(A);
      if (P || (await c.openComposer(A, {
        skipShowAndFocus: !0
      }), P = l.getHandleIfLoaded(A)), !P) return;
      const M = dIt(P, {
        composerDataService: l,
        aiServerConfigService: s,
        mcpServers: u
      });
      M?.canApprove && E1l({
        handle: P,
        approval: M,
        services: {
          composerDataService: l,
          toolCallHumanReviewService: f
        }
      });
    }, [s, l, c, u, f]),
    b = A3e(A => {
      n(A, {
        resetSelectedSubagent: !0
      }), i(!1), p.openLatestPlanForAgent({
        agentId: A
      }).catch(Sr);
    }, [n, i, p]),
    y = A3e(A => {
      if (A.state !== "completed" || A.environment !== "cloud") return;
      p.openAgentChangesTab({
        bcId: A.id,
        label: A.name,
        initialFilterScope: "branch",
        ownerAgentId: g
      }) || d.error("Failed to open cloud agent changes.");
    }, [d, g, p]),
    S = A3e(A => {
      if (A.state !== "completed" || A.environment !== "cloud") return;
      p.openAgentVncTab({
        bcId: A.id,
        label: A.name,
        ownerAgentId: g
      }) || d.error("Failed to open cloud agent desktop.");
    }, [d, g, p]),
    k = A3e(A => {
      const P = A.id,
        M = o.get(P);
      (async () => {
        try {
          if (M && (await a.killBackgroundWork(M))) return;
          if (l.getHandleIfLoaded(P) === void 0 && r !== void 0 && !dDt(A.state)) {
            r(P);
            return;
          }
          await c.stopSubagent(P);
        } catch (N) {
          d.error(`Failed to stop ${A.name}.`), Sr(N);
        }
      })();
    }, [o, a, l, c, r, d]),
    w = A3e(A => {
      for (const P of A) dDt(P.state) && k(P);
    }, [k]),
    T = jh(BC),
    I = A3e(A => {
      e === void 0 || T === void 0 || T.unparentProjectWorker(A.id, e).catch(P => {
        const M = P instanceof Ts && P.code === tr.InvalidArgument ? P.rawMessage : void 0;
        d.error(M ? D("glass.subagentTray.unparentFailedWithReason", "Failed to remove {0} from the Project: {1}", A.name, M) : D("glass.subagentTray.unparentFailed", "Failed to remove {0} from the Project", A.name)), Sr(P);
      });
    }, [T, d, e]);
  return {
    allowRow: _,
    openCompletedCloudChanges: y,
    openCompletedCloudDesktop: S,
    stopRow: k,
    stopRows: w,
    unparentRow: I,
    viewPlan: b
  };
}
function j7_(t) {
  return t.activeGroups.length + t.completedGroups.length > 0;
}
var $7_,
  H7_,
  bjs,
  L2c,
  O2c,
  W7_,
  G7_ = L({
    "subagent-tray.state.react.js"() {
      "use strict";

      E(), _a(), Rt(), _i(), D1(), Gd(), Lu(), mp(), bi(), Lt(), CAs(), jB(), Lk(), pEt(), g1(), Hl(), cIt(), Pie(), hbe(), TYt(), _Kl(), Fbe(), MO(), ul(), vT(), jm(), DV(), Bh(), o6s(), QDe(), IL(), kd(), Yn(), zf(), s4n(), xc(), dx(), Fb(), mAT(), KAt(), Kie(), w7_(), AAT(), hDt(), pjs(), PAT(), $AT(), JAT(), P7_(), $7_ = new Map(), H7_ = {
        twoLevelGroups: [],
        trayComposerIds: []
      }, bjs = [], L2c = new Map(), O2c = {}, W7_ = new Map();
    }
  });
import { c as _RT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as q7_, useEffectEvent as bRT, useRef as yRT } from "./react-runtime/react/esm-index-production.js";
function SRT(t) {
  const e = _RT(14),
    {
      parentAgentId: n,
      enabled: i,
      activePreviewAgentId: r,
      onRestore: s
    } = t,
    o = Qe(SEe),
    a = yRT(void 0);
  let l, c;
  e[0] !== r || e[1] !== o || e[2] !== n ? (l = () => {
    const p = a.current;
    a.current = {
      parentAgentId: n,
      subagentId: r
    }, !(n === void 0 || p?.parentAgentId !== n) && p.subagentId !== r && o.pushSubagentPreviewStep(n, r);
  }, c = [r, o, n], e[0] = r, e[1] = o, e[2] = n, e[3] = l, e[4] = c) : (l = e[3], c = e[4]), q7_(l, c);
  const u = bRT(s);
  let d;
  e[5] !== i || e[6] !== o || e[7] !== n || e[8] !== u ? (d = () => {
    if (!i || n === void 0) return;
    const p = () => {
      const g = o.currentStep;
      g?.kind === "agent" && (g.agentId === n || g.selectedSubComposerId === n) && u(g.previewSubagentId);
    };
    p();
    const f = o.onDidChangeNavigation(p);
    return () => f.dispose();
  }, e[5] = i, e[6] = o, e[7] = n, e[8] = u, e[9] = d) : d = e[9];
  let h;
  e[10] !== i || e[11] !== o || e[12] !== n ? (h = [i, o, n], e[10] = i, e[11] = o, e[12] = n, e[13] = h) : h = e[13], q7_(d, h);
}
var kRT = L({
  "use-subagent-preview-history.react.js"() {
    "use strict";

    E(), Yn(), e3e();
  }
});
import { useCallback as dH, useEffect as wRT, useLayoutEffect as CRT, useMemo as jHi, useRef as z7_, useState as yjs } from "./react-runtime/react/esm-index-production.js";
function TRT(t) {
  if (Array.isArray(t)) return h1e(t.filter(e => typeof e == "string"));
}