var vxx = class extends ln {
  constructor() {
    super({
      id: "workbench.action.devGetGlassActiveComposerDataForTesting",
      title: xt("devGetGlassActiveComposerDataForTesting", "Dev Get Glass Active Composer Data (For Testing)"),
      category: Zi.Developer,
      f1: !1,
      precondition: ch
    });
  }
  async run(t, e) {
    if (!t.get(jC).enableSmokeTestDriver) throw new Error("DevGetGlassActiveComposerDataForTesting can only be used with --enable-smoke-test-driver");
    const i = t.get(no),
      r = t.get(Jp),
      s = t.get(oa),
      o = _xx({
        explicitComposerId: e,
        glassActiveAgentService: r,
        agentRepositoryService: s,
        composerDataService: i
      });
    if (!o) throw new Error("Could not resolve an active Glass composer id");
    const a = i.getComposerDataIfLoaded(o);
    if (!a) throw new Error(`Composer not found for id: ${o}`);
    return {
      composerId: a.composerId,
      isBestOfNParent: a.isBestOfNParent === !0,
      isBestOfNSubcomposer: a.isBestOfNSubcomposer === !0,
      subComposerIds: Array.isArray(a.subComposerIds) ? a.subComposerIds : [],
      selectedSubComposerId: typeof a.selectedSubComposerId == "string" ? a.selectedSubComposerId : void 0,
      gitWorktreePath: a.gitWorktree?.worktreePath,
      reservedWorktreePath: a.reservedWorktree?.worktreePath,
      applied: a.applied === !0,
      modelName: a.modelConfig?.modelName,
      selectedModels: a.modelConfig?.selectedModels?.map(l => ({
        modelId: l.modelId,
        parameters: (l.parameters ?? []).map(c => ({
          id: c.id,
          value: c.value
        }))
      })),
      pendingCreateWorktree: a.pendingCreateWorktree === !0,
      pendingBackgroundAgent: a.pendingBackgroundAgent === !0
    };
  }
};
function _xx(t) {
  if (typeof t.explicitComposerId == "string" && t.explicitComposerId.length > 0) return t.explicitComposerId;
  const e = t.glassActiveAgentService.getActiveAgentId();
  if (e) {
    const i = FKt(t.agentRepositoryService, e, r => r.composerId);
    if (typeof i == "string" && i.length > 0) return i;
  }
  try {
    const r = t.agentRepositoryService.getEmptyStateDraft()?.composerDataHandle.composerId;
    if (typeof r == "string" && r.length > 0) return r;
  } catch {}
  const n = t.composerDataService.selectedComposerId;
  return typeof n == "string" && n.length > 0 ? n : void 0;
}
Ht(vxx), E(), gEe(), cz(), IR(), S1(), Dp();
var bxx = "No leaking disposables were tracked.",
  yxx = "Disposable tracking was not running.";
function Sxx(t) {
  return t === void 0 ? yxx : t || bxx;
}
function kxx(t) {
  const e = t.activeInstance;
  if (!e) throw new Error(t.instances.length === 0 ? "No terminal to relaunch: open one before measuring." : `No active terminal to relaunch: focus one of the ${t.instances.length} open terminals before measuring.`);
  return e;
}
Qw.commit || (Ir({
  id: "relaunchTerminalForBackportVerify",
  title: "Developer: Relaunch Active Terminal for Backport Verification",
  icon: "debug-restart",
  glassCategory: "Developer",
  keywords: ["terminal", "relaunch", "backport", "memory"],
  f1: !0,
  scope: wl.AGENT_WORKSPACE,
  run: t => kxx(t.get(dre)).relaunch()
}), Ir({
  id: "startTrackDisposables",
  title: "Developer: Start Tracking Disposables",
  icon: "pulse",
  glassCategory: "Developer",
  keywords: ["leak", "disposable", "memory", "track"],
  f1: !0,
  run: t => t.get(iu).executeCommand("workbench.action.startTrackDisposables")
}), Ir({
  id: "snapshotTrackedDisposables",
  title: "Developer: Snapshot Tracked Disposables",
  icon: "inspect",
  glassCategory: "Developer",
  keywords: ["leak", "disposable", "memory", "snapshot"],
  f1: !0,
  run: t => t.get(iu).executeCommand("workbench.action.snapshotTrackedDisposables")
}), Ir({
  id: "stopTrackDisposables",
  title: "Developer: Stop Tracking Disposables and Copy Report",
  icon: "beaker-stop",
  glassCategory: "Developer",
  keywords: ["leak", "disposable", "memory", "stop", "report"],
  f1: !0,
  run: async t => {
    const e = t.get(iu),
      n = t.get(Sb),
      i = await e.executeCommand("workbench.action.stopTrackDisposables");
    await n.writeText(Sxx(i));
  }
})), E(), IR(), Av(), kEe();
var hQb = nQ[Ry.Light],
  pQb = nQ[Ry.Dark],
  mQb = nQ[Ry.HighContrast];
Ir({
  id: "lightTheme",
  title: "Light Theme",
  dynamicTitle: [{
    title: "Switch to Cursor Light",
    when: VXt
  }],
  icon: "color-mode",
  themePreviewSettingsId: hQb,
  glassCategory: "Appearance",
  keywords: ["light", "theme", "bright", "appearance", "color"],
  f1: !0,
  run: async t => {
    t.get(gre).applyThemeBySettingsId(hQb);
  }
}), Ir({
  id: "darkTheme",
  title: "Dark Theme",
  dynamicTitle: [{
    title: "Switch to Cursor Dark",
    when: VXt
  }],
  icon: "color-mode",
  themePreviewSettingsId: pQb,
  glassCategory: "Appearance",
  keywords: ["dark", "theme", "night", "appearance", "color"],
  f1: !0,
  run: async t => {
    t.get(gre).applyThemeBySettingsId(pQb);
  }
}), Ir({
  id: "systemTheme",
  title: "System Theme",
  icon: "color-mode",
  glassCategory: "Appearance",
  keywords: ["system", "auto", "theme", "appearance", "detect", "color"],
  f1: {
    when: VXt.negate()
  },
  run: async t => {
    t.get(gre).setDetectColorScheme(!0);
  }
}), Ir({
  id: "highContrastTheme",
  title: "High Contrast Theme",
  dynamicTitle: [{
    title: "Switch to Cursor High Contrast",
    when: VXt
  }],
  icon: "color-mode",
  themePreviewSettingsId: mQb,
  glassCategory: "Appearance",
  keywords: ["high", "contrast", "accessibility", "theme", "appearance", "color"],
  f1: !0,
  run: async t => {
    t.get(gre).applyThemeBySettingsId(mQb);
  }
}), E(), Ng(), qn(), Ns(), mp(), bi(), Oa(), Yi(), Sn(), ta(), hf(), ss(), A_(), jm(), ID(), Bg(), Zie(), sRt(), nRt(), BKt(), KI(), E(), l3l(), a3l(), kt(), cC(), Lk(), b5c();
async function wxx(t) {
  const e = t.get(_n),
    n = t.get(Fy),
    i = e.createInstance(gb, {
      service: tNi
    });
  try {
    await (await i.get()).resetUserAdViews(new o3l({})), UoE(), await n.forceRefreshServerConfig();
  } finally {
    i.dispose();
  }
}
R6n(), ex(), R2(), ul(), vT(), i1(), oS(), gv(), Ss(), NA(), x2(), Jy(), bs(), qf(), H3c(), pLc(), IR(), Av(), S1(), Dp(), Dw(), s0(), hee(), EL(), _I(), vv(), xce(), ax(), SDe(), Oie(), Cu(), VHs(), xc(), dy(), q$(), Ice(), Sd(), JG(), l_(), E(), OM(), Eie(), vb(), $ze(), uze(), zd(), dx(), WO();
function Cxx(t) {
  const e = t.conversationState.value?.subagentRunsByParentToolCallId;
  return e ? e instanceof Map ? [...e.values()] : Object.values(e) : [];
}
function fQb(t, e) {
  const n = Cxx(t),
    i = [];
  for (const s of n) {
    const o = s.subagentId?.trim();
    o && i.push(o);
  }
  const r = hEt(t.conversationState.value, i);
  return n.find(s => {
    const o = s.subagentId?.trim();
    return o !== void 0 && r.get(o) === e;
  });
}
function gQb(t) {
  const e = t.headers.find(h => h.id === t.agentId) ?? (t.hydratedChildHeader?.id === t.agentId ? t.hydratedChildHeader : void 0),
    n = t.headers.filter(h => fQb(h, t.agentId) !== void 0 || rxi(h.conversationState.value).includes(t.agentId)),
    i = t.headers.find(h => h.id === t.activeAgentId),
    r = t.activeAgentId && t.activeChildAgentIds !== void 0 && new Set(hEt(i?.conversationState.value, t.activeChildAgentIds).values()).has(t.agentId) ? t.activeAgentId : void 0,
    s = e?.subagentParentId?.trim(),
    o = s && t.headers.some(h => h.id === s) && (n.length === 0 || n.some(h => h.id === s)) ? s : void 0,
    a = r ?? n.find(h => h.id === t.activeAgentId)?.id ?? o ?? (n.length === 1 ? n[0]?.id : void 0);
  if (!a) return;
  const l = t.headers.find(h => h.id === a),
    c = l ? fQb(l, t.agentId)?.title?.trim() : void 0,
    u = e?.name.value.trim(),
    d = r && t.activeChildAgentLabel?.trim() ? t.activeChildAgentLabel.trim() : u && u !== wG ? u : c || "Cloud agent";
  return {
    agentId: t.agentId,
    label: d,
    ownerAgentId: a
  };
}
function Txx(t) {
  switch (t.view) {
    case "changes":
      return t.tabPersistenceService.openAgentChangesTab({
        bcId: t.route.agentId,
        initialFilterScope: "branch",
        label: t.route.label,
        ownerAgentId: t.route.ownerAgentId
      });
    case "desktop":
      return t.tabPersistenceService.openAgentVncTab({
        bcId: t.route.agentId,
        label: t.route.label,
        ownerAgentId: t.route.ownerAgentId
      });
    default:
      return t.view;
  }
}
async function Exx(t) {
  try {
    return await dlt(t.agentRepositoryService, t.route.ownerAgentId, async e => {
      const n = await AG(e.workspaceFactory, Oc.Editor, tme);
      return Txx({
        route: t.route,
        tabPersistenceService: dg(n, dh),
        view: t.view
      });
    });
  } catch {
    return !1;
  }
}
Mee(), d1e(), E(), Oa(), s0(), Av(), Bm();
var tWn = dt.CtrlCmd | Xe.Enter,
  Ixx = dt.CtrlCmd | dt.Alt | Xe.Enter,
  xxx = Object.freeze({
    [K6i]: tWn,
    [Y6i]: tWn,
    [X6i]: tWn,
    [Q6i]: tWn,
    [Z6i]: Xe.Enter,
    [J6i]: Xe.Enter,
    [aIs]: tWn
  });
function Axx(t) {
  return San({
    ...t,
    commandId: J6i
  }).map(e => ({
    ...e,
    secondary: [tWn, Xe.Space]
  }));
}
function San(t) {
  const e = Zys,
    n = t.when ? ft.and(t.when, e.negate()) : e.negate(),
    i = t.when ? ft.and(t.when, e) : e;
  return [{
    weight: t.weight,
    primary: xxx[t.commandId],
    when: n,
    availableWhen: e.negate()
  }, {
    weight: t.weight,
    primary: Ixx,
    when: i,
    availableWhen: e
  }];
}
Fb(), KAt(), mm(), Vxs(), nce(), E(), qn(), Ns(), nRt(), ul(), gv(), Oie(), rx(), dx(), l_(), RR(), DX(), nce(), AYe(), Yn();
var vQb = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t),
  _Qb = t => {
    throw TypeError(t);
  },
  ulu = (t, e, n) => {
    if (e != null) {
      typeof e != "object" && typeof e != "function" && _Qb("Object expected");
      var i, r;
      n && (i = e[vQb("asyncDispose")]), i === void 0 && (i = e[vQb("dispose")], n && (r = i)), typeof i != "function" && _Qb("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), t.push([n, i, e]);
    } else n && t.push([n]);
    return e;
  },
  dlu = (t, e, n) => {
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
  };
function Rxx(t) {
  switch (t.kind) {
    case "chat-popout":
    case "focused-conversation":
    case "focused-prompt":
    case "fullscreen-tab":
      return [t.agentId];
    case "agent-panel":
      return [t.openSideChatAgentId, t.activeAgentId];
  }
}
function Pxx(t, e) {
  return Rxx(t).find(n => n !== void 0 && e(n));
}
function Mxx({
  source: t,
  hasLoadedAgent: e,
  isComposerGenerating: n,
  isHeaderInProgress: i,
  isCloudTurnActive: r
}) {
  return !e || t === void 0 || t === "draft" ? !1 : phc({
    source: t,
    isComposerGenerating: n,
    isHeaderInProgress: i,
    isCloudTurnActive: r
  });
}
function Dxx({
  editorPanelVisible: t,
  activeAgentId: e,
  getAgentHeader: n,
  getMaterializedTabPersistenceService: i,
  isUnarchivedSideChatAgent: r
}) {
  if (!t || e === void 0) return;
  const s = L9e(e, n),
    o = i(s),
    a = o?.getActiveTabId();
  if (!o || !a) return;
  const l = o.manager.getTab({
    groupId: Ds,
    tabId: a
  });
  if (l?.kind === Ot.SideChat) {
    const c = l.props.agentId?.trim();
    return c && r(c) ? {
      kind: "side-chat",
      agentId: c
    } : void 0;
  }
  if (l?.kind === Ot.AgentChat) {
    const c = l.props.agentId?.trim();
    return c ? {
      kind: "main-chat",
      agentId: c
    } : void 0;
  }
}
function Nxx(t, e, n) {
  const i = t.get(oa);
  return Dxx({
    editorPanelVisible: e,
    activeAgentId: n,
    getAgentHeader: r => i.getAgentHeader(r),
    getMaterializedTabPersistenceService: r => {
      var s = [];
      try {
        const c = ulu(s, i.getAgent(r))?.workspaceFactory.workspace.value;
        return c ? dg(c, dh) : void 0;
      } catch (l) {
        var o = l,
          a = !0;
      } finally {
        dlu(s, o, a);
      }
    },
    isUnarchivedSideChatAgent: r => {
      const s = i.getAgentHeader(r);
      return s !== void 0 && LAt(s);
    }
  });
}
function Lxx(t, e) {
  const n = t.get(z1e).getAgentIdForWindow(e);
  if (n !== void 0) return {
    kind: "chat-popout",
    agentId: n
  };
  if (e !== Ut) return;
  const i = t.get(Mw).getSnapshot(),
    r = t.get(Jp).getActiveAgentId(),
    s = Nxx(t, i.editorPanelVisible, r);
  if (i.editorPanelFullscreen) return {
    kind: "fullscreen-tab",
    agentId: s?.agentId
  };
  const o = wK0(e);
  if (o !== void 0) return {
    kind: "focused-prompt",
    agentId: o.agentId
  };
  const a = hEs(e);
  return a !== void 0 ? {
    kind: "focused-conversation",
    agentId: a
  } : {
    kind: "agent-panel",
    openSideChatAgentId: s?.kind === "side-chat" ? s.agentId : void 0,
    activeAgentId: r
  };
}
function Oxx(t, e) {
  var n = [];
  try {
    const s = t.getAgentHeader(e),
      o = ulu(n, t.getAgent(e)),
      a = o?.composerDataHandle.data.status;
    return Mxx({
      source: s?.source,
      hasLoadedAgent: o !== void 0,
      isComposerGenerating: a === void 0 ? void 0 : a === "generating",
      isHeaderInProgress: s?.status.value === "in_progress",
      isCloudTurnActive: s?.source === "cloud" ? XOs(o?.backgroundComposerData) : void 0
    });
  } catch (s) {
    var i = s,
      r = !0;
  } finally {
    dlu(n, i, r);
  }
}
function Fxx(t) {
  const e = Lxx(t, al());
  if (e === void 0) return;
  const n = t.get(oa),
    i = Pxx(e, a => Oxx(n, a));
  if (i !== void 0) {
    var r = [];
    try {
      ulu(r, n.getAgent(i))?.abortChat();
    } catch (a) {
      var s = a,
        o = !0;
    } finally {
      dlu(r, s, o);
    }
  }
}
Bm(), E(), Oa(), s0(), A_(), ex(), Av();
var fno = ft.and(HMe.negate(), is.focusInAny.negate(), ft.or(uW.negate(), CRl)),
  bQb = [dt.CtrlCmd | Xe.UpArrow, dt.CtrlCmd | dt.Shift | Xe.KeyU],
  yQb = [dt.CtrlCmd | Xe.DownArrow, dt.CtrlCmd | dt.Shift | Xe.KeyY];
CTc(), E(), s0(), ex(), Av();
var hlu = ft.and(is.focusInAny.negate(), GJ.isEqualTo("plan"), HMe.negate());
E(), Ng(), ul(), oS(), ZB(), Dw(), Cu(), Mee();
var SQb = Ge.string(),
  Bxx = Ge.object({
    promoteEmptyStateDraft: Ge.boolean().optional()
  });
async function Uxx(t, e) {
  const n = SQb.safeParse(e);
  if (!n.success) return !1;
  const i = t.get(oa),
    r = t.get(ll);
  if (lN(n.data)) return r.emit({
    type: "newAgentRequested"
  }), !0;
  const s = i.getAgentHeader(n.data);
  if (s === void 0) return !1;
  const o = (l, c) => {
    r.emit({
      type: "selectAgentRequested",
      payload: {
        agentId: l,
        ...c
      }
    });
  };
  return qat(s.subagentParentId) && i.agents.value.some(l => l.id === s.id) && ABb(s.id, "open-coordinator") || i7n({
    header: s,
    onSelectAgent: o,
    origin: {
      surface: "command"
    }
  }), GB_({
    agentRepositoryService: i,
    agentId: n.data
  });
}
async function jxx(t, e, n) {
  const i = SQb.safeParse(e);
  if (!i.success) return !1;
  const r = Bxx.safeParse(n),
    s = r.success && r.data.promoteEmptyStateDraft === !0,
    o = t.get(oa),
    a = t.get(ll),
    l = t.get(Lc),
    c = await gin({
      agentRepositoryService: o,
      logService: l,
      agentId: i.data,
      logTag: "openCloudAgentById"
    });
  return c === void 0 ? !1 : (i7n({
    header: c,
    onSelectAgent: (d, h) => {
      a.emit({
        type: "selectAgentRequested",
        payload: {
          agentId: d,
          ...h
        }
      });
    },
    origin: {
      surface: "command"
    },
    promoteEmptyStateDraft: s
  }), !0);
}
E(), Ng(), ul(), Ss(), Av(), s0(), Cu(), Mee();
var $xx = Ge.string().min(1);
async function Hxx(t, e) {
  const n = $xx.safeParse(e);
  if (!n.success || !t.get(QD).getContextKeyValue(e3i.key)) return !1;
  const i = t.get(oa),
    r = t.get(Zr),
    s = t.get(z1e),
    o = t.get(Lc),
    a = await gin({
      agentRepositoryService: i,
      logService: o,
      agentId: n.data,
      logTag: "openAgentInNewWindow"
    });
  return a === void 0 ? !1 : qYb({
    header: a,
    source: "chat_mention",
    agentRepositoryService: i,
    analyticsService: r,
    glassChatPopoutService: s,
    logService: o
  });
}
E(), Ng(), mp(), g1(), Hl(), ul(), gv(), Ss(), Jy(), Dp(), xce(), Cu(), bdt(), Mee(), RR(), Fb(), KAt();
var kQb = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t),
  wQb = t => {
    throw TypeError(t);
  },
  Wxx = (t, e, n) => {
    if (e != null) {
      typeof e != "object" && typeof e != "function" && wQb("Object expected");
      var i, r;
      n && (i = e[kQb("asyncDispose")]), i === void 0 && (i = e[kQb("dispose")], n && (r = i)), typeof i != "function" && wQb("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), t.push([n, i, e]);
    } else n && t.push([n]);
    return e;
  },
  Gxx = (t, e, n) => {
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
  qxx = Ge.enum(["tray", "project_app_agents", "transcript_link"]),
  zxx = Ge.union([Ge.string(), Ge.object({
    agentId: Ge.string(),
    forceSplit: Ge.boolean().optional(),
    source: qxx.optional()
  })]);
async function Vxx(t, e) {
  var n = [];
  try {
    const s = zxx.safeParse(e);
    if (!s.success) return !1;
    const o = typeof s.data == "string" ? s.data : s.data.agentId,
      a = typeof s.data == "string" ? !1 : s.data.forceSplit === !0,
      l = typeof s.data == "string" ? "transcript_link" : s.data.source ?? "transcript_link",
      c = t.get(oa),
      u = t.get(Jp),
      d = u.getActiveAgentId(),
      h = t.get(Lc),
      p = t.get(iu),
      f = t.get(no),
      g = t.get(ep),
      _ = t.get(fb),
      b = t.get(vee),
      y = t.get(Zr),
      S = await gin({
        agentRepositoryService: c,
        logService: h,
        agentId: o,
        logTag: "tryOpenSubagentPreviewById"
      });
    if (u.getActiveAgentId() !== d) return !0;
    if (!S) return !1;
    const k = Wxx(n, d ? c.getAgent(d) : void 0),
      T = (k?.header ?? (d ? c.getAgentHeader(d) : void 0))?.conversationState.value,
      I = [...(k?.composerDataHandle.data.subagentComposerIds ?? []), ...dTs(T)],
      A = [...c.agents.value],
      P = gQb({
        activeAgentId: d,
        activeChildAgentIds: I,
        agentId: o,
        headers: A,
        hydratedChildHeader: A.some(H => H.id === S.id) ? void 0 : S
      }),
      M = P ? f.getRootComposerId(P.ownerAgentId) : void 0,
      N = M ? c.getAgentHeader(M) : void 0,
      U = (N !== void 0 && jf(N) ? M : yxi({
        glassProjectsEnabled: kZt(_),
        header: S,
        parentAgentId: S.subagentParentId?.trim() || f.getComposerDataIfLoaded(o)?.subagentInfo?.parentComposerId?.trim(),
        getAgentHeader: H => c.getAgentHeader(H)
      })) ?? M;
    if (U === void 0) return !1;
    const j = c.getAgentHeader(U),
      $ = j !== void 0 && jf(j);
    if (Z$n({
      projectAgentId: U,
      agentId: o,
      forceSplit: a ? !0 : void 0,
      focusPrompt: !0,
      source: l
    }) === "opened") return f.setLastFocusedComposerId(o), !0;
    if ($) {
      if (!iH0({
        activeAgentId: d,
        projectRootId: U,
        getRootComposerId: z => f.getRootComposerId(z)
      })) return !1;
      f.getComposerDataIfLoaded(o) || (await g.openComposer(o, {
        skipShowAndFocus: !0
      }));
      const H = f.getHandleIfLoaded(U) ?? (await f.getComposerHandleById(U));
      if (!H) return !1;
      const W = !b.getOpenSubagentIds(U).includes(o);
      return H.setData("selectedSubComposerId", o), b.open({
        parentAgentId: U,
        subagentId: o
      }), y.trackEvent("glass.projects.thread_opened", {
        projectId: U,
        threadId: o,
        source: l,
        threadKind: y1(S) ? "fork" : "plain",
        childEnvironment: _dt({
          agentId: o,
          header: S
        }),
        surface: "fullscreen_strip",
        forcedSplit: a,
        firstOpen: W
      }), f.setLastFocusedComposerId(o), !0;
    }
    return !P || P.ownerAgentId !== d ? !1 : (await p.executeCommand("glass.openSubagentPreviewInAgentsTray", {
      composerId: o,
      name: S.name.value?.trim() || "Subagent",
      environment: wc(o) ? "cloud" : "local"
    })) === !0;
  } catch (s) {
    var i = s,
      r = !0;
  } finally {
    Gxx(n, i, r);
  }
}
E(), ul(), gv(), Ss(), xce(), Cu(), Fb();
async function Kxx(t) {
  const e = t.get(Jp).getActiveAgentId();
  if (e === void 0) return;
  const n = t.get(oa),
    i = n.getAgentHeader(e);
  if (i === void 0 || !i.isArchived.value) return;
  const r = t.get(Zr),
    s = t.get(vee),
    o = t.get(Lc);
  try {
    await n.unarchiveAgent(e);
  } catch (a) {
    o.error("[Glass] Failed to unarchive active agent:", a);
    return;
  }
  jf(i) && r.trackEvent("glass.projects.archive_toggled", {
    action: "unarchived",
    source: "keyboard_shortcut",
    openThreadCount: s.getOpenSubagentIds(i.id).length
  });
}
function kan() {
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
function Yxx(t, e) {
  const n = t.get(oa);
  return bK0({
    focusedConversationAgentId: hEs(e),
    windowAgentId: t.get(z1e).getAgentIdForWindow(e),
    activeAgentId: t.get(Jp).getActiveAgentId(),
    getComposerIdForAgent: i => {
      try {
        var r = kan();
        return r.u(n.getAgent(i))?.composerDataHandle.composerId;
      } catch (s) {
        r.e = s;
      } finally {
        r.d();
      }
    },
    getEmptyStateDraftComposerId: () => n.getEmptyStateDraft().composerDataHandle.composerId
  });
}
function plu(t, e) {
  const n = t.get(ll),
    i = t.get(fC);
  return i.getContextOverride(N9e.key) === !0 && i.getContextOverride(yI.HasSearchResults.key) === !0 ? (n.emit({
    type: e === 1 ? "workspaceSearchNextResultRequested" : "workspaceSearchPreviousResultRequested"
  }), !0) : !1;
}
function CQb(t, e) {
  if (plu(t, e)) return;
  t.get(ll).emit({
    type: "cycleAgentDirectRequested",
    payload: {
      direction: e
    }
  });
}
function mlu(t, e) {
  const n = al(),
    i = Yxx(t, n);
  if (i === void 0) return;
  const r = AK0(i, n),
    s = r?.voiceOwnerId;
  s && t.get(oCe).start({
    ownerId: s,
    keywordDetectionEnabled: e === "detect-submit-keywords" && r.supportsSubmitKeywords
  });
}
var yk = 250,
  TQb = ft.and(is.focusInAny.negate(), ft.or(GJ.isEqualTo("plugin-confirm"), GJ.isEqualTo("plugin-installed"))),
  Xxx = Ge.object({
    direction: Ge.enum(["up", "down", "left", "right"])
  }),
  Qxx = Ge.object({
    agentId: Ge.string(),
    query: Ge.string(),
    richText: Ge.string().optional(),
    mode: Ge.string().optional(),
    restoreToSection: Ge.boolean().optional(),
    context: Ge.custom().optional()
  }),
  Zxx = Ge.object({
    agentId: Ge.string(),
    view: Ge.enum(["changes", "desktop"])
  }),
  Jxx = Ge.enum(["local", "cloud", "worktree"]),
  eAx = Ge.object({
    composerId: Ge.string(),
    name: Ge.string(),
    initialPrompt: Ge.string().optional(),
    initialPromptTaskToolCallId: Ge.string().optional(),
    environment: Jxx.optional()
  });
function tAx(t, e, n) {
  return gin({
    agentRepositoryService: t.get(oa),
    logService: t.get(Lc),
    agentId: e,
    logTag: n
  });
}
function nAx(t) {
  const e = t.selectedModels?.[0];
  return e !== void 0 ? {
    modelId: e.modelId,
    parameters: e.parameters
  } : {
    modelId: t.modelName
  };
}
function EQb(t, e) {
  const n = t.get(oa),
    i = t.get(Om),
    r = t.get(ll),
    o = n.getEmptyStateDraft().composerDataHandle.data.modelConfig?.maxMode ?? i.getModelConfig("composer").maxMode;
  r.emit({
    type: "newAgentRequested"
  });
  const a = n.getEmptyStateDraft(),
    l = i.resolveModelParametersForSubmission(e.modelId, e.parameters, o);
  i.setModelConfigForComposer(a.composerDataHandle, {
    selectedModels: [{
      modelId: e.modelId,
      parameters: l
    }]
  }, void 0, {
    updateGlobalConfig: !0
  }), t.get(Ece).incrementModelVersion();
}
function IQb(t, e) {
  const n = t.get(qh),
    i = iDf(e);
  if (!i) {
    rDf(n, e);
    return;
  }
  EQb(t, nAx(i));
}
function iAx(t) {
  const e = t.get(QD).getContextKeyValue(_Rl.key);
  return typeof e == "string" && e.length > 0 ? e : t.get(Jp).getActiveAgentId();
}
function rAx(t) {
  const e = iAx(t);
  if (!e) return;
  const i = t.get(oa).getAgentHeader(e);
  if (!i) return;
  const r = t.get(BC),
    s = r.pinnedAgentIds.value,
    o = KHs(s, e),
    a = o !== "already-pinned",
    l = RWg(t.get(Pr), t.get(fb));
  TIT(i, a, {
    projectPinningEnabled: l
  }) && (o === "already-pinned" ? r.unpinAgent(e) : o === "add" ? r.pinAgent(e) : y7l(t.get(el), t.get(Lc), {
    pinnedAgentCount: s.length,
    source: "command",
    targetAgentId: e
  }));
}