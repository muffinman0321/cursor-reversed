async function lOy({
  storageService: e,
  quickInputService: t,
  notificationService: n,
  logService: i
}, r) {
  if (r.autoVacuum === "full" || r.freeBytes < oOy) return;
  const s = iwi(r.freeBytes);
  if (r.diskShortfall) return `${s} is free inside state.vscdb, but rewriting it to give that back needs ${iwi(r.diskShortfall.neededBytes)} of free disk and ${iwi(r.diskShortfall.availableBytes)} is free.`;
  const o = r.autoVacuum === "none",
    a = {
      id: kKp,
      label: "Rewrite Now",
      detail: `Copies ${iwi(r.liveBytes)} into a new file${o ? " and lets later deletes shrink state.vscdb on their own" : ""}. Chats may not load until it finishes, and quitting Cursor cancels it.`
    };
  if ((await t.pick([a, {
    label: "Not Now",
    detail: "The free space stays inside state.vscdb"
  }], {
    placeHolder: `Give back ${s} of free space in state.vscdb?`
  }))?.id !== kKp) return;
  const l = Date.now(),
    u = () => `Rewriting state.vscdb to give back ${s} (${wKp(Date.now() - l)})`,
    h = n.notify({
      severity: _i.Info,
      message: u(),
      sticky: !0,
      progress: {
        infinite: !0
      }
    }),
    p = new CI();
  p.cancelAndSet(() => h.updateMessage(u()), 1e3);
  try {
    await e.optimize(-1);
  } catch (f) {
    return i.warn("[FreeSpaceRewrite] Rewriting state.vscdb failed", f), `Rewriting state.vscdb to give back ${s} failed: ${f instanceof Error ? f.message : String(f)}`;
  } finally {
    p.dispose(), h.close();
  }
  const g = wKp(Date.now() - l);
  return i.info(`[FreeSpaceRewrite] Rewrote state.vscdb in ${g}, giving back ${r.freeBytes} bytes`), `Gave back ${s} in ${g}.${o ? " Later deletes shrink state.vscdb without a rewrite." : ""}`;
}
function wKp(e) {
  const t = Math.floor(e / 1e3);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
}
T8(), oae(), rl(), I();
function CKp(e, t, n) {
  const i = e.getComposerDataIfLoaded(t);
  return !i || e.selectedComposerId !== t ? !1 : i.lastFocusedBubbleId === n;
}
function _ra(e, t) {
  return `classic:${e}:${t ?? "main"}`;
}
function TKp(e) {
  return {
    ownerId: _ra(e.composerId, e.bubbleId),
    keywordDetectionEnabled: !0
  };
}
I();
function uOy(e, t) {
  const n = a => a?.trim().toLowerCase().replace(/\s+/g, "-") || void 0,
    i = n(e),
    r = t.find(a => a.id === "agent"),
    s = i ? t.find(a => n(a.id) === i || n(a.name) === i) : void 0,
    o = s ?? r;
  return {
    internalUnifiedMode: o?.id ?? "agent",
    unifiedModeLabel: o?.name ?? o?.id ?? "Agent",
    isValidRequestedMode: s !== void 0
  };
}
function dOy(e, t) {
  const n = t?.trim().toLowerCase().replace(/\s+/g, "-");
  if (!n) return e;
  const i = e.toLowerCase(),
    r = `/${n}`,
    s = e[r.length];
  return i.startsWith(r) && (s === void 0 || s.trim() === "") ? e.slice(r.length).trimStart() : e;
}
I(), I();
var hSr = (e, t) => {
  if (e === "plan" || e === "debug" || e === "chat") return e;
  if (e === "multitask" && t?.multitaskEnabled !== !1) return "multitask";
};
function hOy(e, t, n) {
  e.emit({
    type: "newAgentRequested",
    payload: {
      initialMode: hSr(n) ?? "agent",
      pendingPrompt: {
        text: t,
        richText: void 0
      }
    }
  });
}
dHe(), I(), ro(), Si(), xo(), Ct(), we(), nt(), Na(), Vn(), us(), mm(), rNe(), BA(), Bx(), Gc(), $i(), Ks(), ep(), e9(), dHe(), Ty(), Tg(), If(), rl(), KKt(), WI(), I(), Ve(), ti(), fv(), _0(), I(), Ve(), Ve();
var pOy = Et("<div class=make-shine>"),
  bra = e => (() => {
    var t = pOy();
    return t.style.setProperty("display", "flex"), t.style.setProperty("align-items", "center"), t.style.setProperty("justify-content", "center"), t.style.setProperty("gap", "4px"), t.style.setProperty("opacity", "0.5"), t.style.setProperty("height", "100%"), t.style.setProperty("width", "100%"), Fe(t, () => e.textOverride || "Loading Chat"), t;
  })();
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), zy(), xy(), Rp(), Jt(), JZ(), we(), I(), I();
var mOy = Math.min,
  gOy = Math.max;
function EKp(e, t, n) {
  return gOy(e, mOy(t, n));
}
I(), I(), I(), I(), I(), I(), I(), I(), I(), I(), I(), I();
function fOy(e) {
  return {
    ...e,
    top: e.y,
    left: e.x,
    right: e.x + e.width,
    bottom: e.y + e.height
  };
}
I(), I(), I();
var vOy = ["top", "right", "bottom", "left"],
  N_C = vOy.reduce((e, t) => e.concat(t, `${t}-start`, `${t}-end`), []);
I(), I(), I(), I(), I(), I(), I(), I(), I(), I(), I(), I(), I(), I(), I(), I(), Jt();
function nAt(e) {
  return e.ownerDocument?.defaultView || Ii(e);
}
function _Oy(e) {
  return nAt(e).getComputedStyle(e);
}
I(), I();
function IKp(e) {
  return e instanceof nAt(e).HTMLElement;
}
function yra(e) {
  return e instanceof nAt(e).Element;
}
function bOy() {
  return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none");
}
I();
var pSr = Math.round;
function yOy(e) {
  const t = _Oy(e);
  let n = parseFloat(t.width) || 0,
    i = parseFloat(t.height) || 0;
  const r = IKp(e),
    s = r ? e.offsetWidth : n,
    o = r ? e.offsetHeight : i,
    a = pSr(n) !== s || pSr(i) !== o;
  return a && (n = s, i = o), {
    width: n,
    height: i,
    fallback: a
  };
}
I();
function xKp(e) {
  return yra(e) ? e : e.contextElement;
}
var AKp = {
  x: 1,
  y: 1
};
function Sra(e) {
  const t = xKp(e);
  if (!IKp(t)) return AKp;
  const n = t.getBoundingClientRect(),
    {
      width: i,
      height: r,
      fallback: s
    } = yOy(t);
  let o = (s ? pSr(n.width) : n.width) / i,
    a = (s ? pSr(n.height) : n.height) / r;
  return (!o || !Number.isFinite(o)) && (o = 1), (!a || !Number.isFinite(a)) && (a = 1), {
    x: o,
    y: a
  };
}
I(), ro();
var RKp = {
  x: 0,
  y: 0
};
function SOy(e, t = !0, n) {
  if (!bOy()) return RKp;
  const i = e ? nAt(e) : rn;
  return !n || t && n !== i ? RKp : {
    x: i.visualViewport?.offsetLeft || 0,
    y: i.visualViewport?.offsetTop || 0
  };
}
function kra(e, t = !1, n = !1, i) {
  const r = e.getBoundingClientRect(),
    s = xKp(e);
  let o = AKp;
  t && (i ? yra(i) && (o = Sra(i)) : o = Sra(e));
  const a = SOy(s, n, i);
  let c = (r.left + a.x) / o.x,
    l = (r.top + a.y) / o.y,
    u = r.width / o.x,
    h = r.height / o.y;
  if (s) {
    const p = nAt(s),
      g = i && yra(i) ? nAt(i) : i;
    let f = p.frameElement;
    for (; f && i && g !== p;) {
      const v = Sra(f),
        b = f.getBoundingClientRect(),
        y = p.getComputedStyle(f);
      b.x += (f.clientLeft + parseFloat(y.paddingLeft)) * v.x, b.y += (f.clientTop + parseFloat(y.paddingTop)) * v.y, c *= v.x, l *= v.y, u *= v.x, h *= v.y, c += b.x, l += b.y, f = nAt(f).frameElement;
    }
  }
  return fOy({
    width: u,
    height: h,
    x: c,
    y: l
  });
}
xo(), fv(), My(), Q$e(), KEt(), ho(), I(), Ve(), ti(), ho();
function kOy(e) {
  const t = xr(),
    [n, i] = $t(!1),
    r = e.nonReactiveDelay;
  return il(() => {
    if (r === 0) {
      i(!0), e.onLoad?.();
      return;
    }
    const s = t.window.requestIdleCallback(() => {
      i(!0), e.onLoad?.();
    }, {
      timeout: r
    });
    Rn(() => clearTimeout(s));
  }), _e(Dt, {
    get when() {
      return n();
    },
    get fallback() {
      return e.fallback;
    },
    get children() {
      return e.children;
    }
  });
}
vEt(), If(), I();
function MKp(e) {
  return {
    kind: "queue-item",
    targetId: e.targetId,
    snapshot: {
      text: e.text,
      richText: e.richText,
      context: e.context
    },
    ...(e.restoreSnapshot ? {
      restoreSnapshot: e.restoreSnapshot
    } : {})
  };
}
function wOy(e) {
  return {
    kind: "goal",
    targetId: e.targetId,
    editId: e.editId,
    snapshot: {
      text: e.objective,
      richText: "",
      context: e.emptyContext
    },
    restoreSnapshot: e.restoreSnapshot
  };
}
function COy(e) {
  return {
    inputEditSession: e,
    editingQueueItemId: void 0,
    editingQueueItemSnapshot: void 0,
    text: e.snapshot.text,
    richText: e.snapshot.richText,
    context: e.snapshot.context
  };
}
function DKp(e) {
  return {
    inputEditSession: void 0,
    editingQueueItemSnapshot: void 0,
    text: e.restoreSnapshot.text,
    richText: e.restoreSnapshot.richText,
    context: e.restoreSnapshot.context
  };
}
function mSr(e) {
  if (e.inputEditSession) return e.inputEditSession;
  const t = e.editingQueueItemSnapshot;
  if (!(!t || e.editingQueueItemId !== t.id)) return MKp({
    targetId: t.id,
    text: t.query,
    richText: t.richText,
    context: t.contextSnapshot
  });
}
function ROe(e) {
  const t = mSr(e);
  return t?.kind === "queue-item" ? t : void 0;
}
function gSr(e) {
  const t = mSr(e);
  return t?.kind === "goal" ? t : void 0;
}
function TOy(e) {
  return {
    inputEditSession: e,
    editingQueueItemSnapshot: {
      id: e.targetId,
      query: e.snapshot.text,
      richText: e.snapshot.richText,
      contextSnapshot: e.snapshot.context
    }
  };
}
function Cjn() {
  return {
    inputEditSession: void 0,
    editingQueueItemSnapshot: void 0
  };
}
function EOy(e) {
  return {
    ...Cjn(),
    editingQueueItemId: void 0,
    text: e.restoreSnapshot?.text ?? "",
    richText: e.restoreSnapshot?.richText ?? "",
    ...(e.restoreSnapshot ? {
      context: e.restoreSnapshot.context
    } : {})
  };
}
function IOy(e) {
  const t = e.draftObjective.trim();
  return t.length === 0 ? {
    action: "keep-editing"
  } : !e.canMutate || e.currentGoal?.id !== e.session.targetId ? {
    action: "cancel-stale"
  } : t === e.currentGoal.objective.trim() ? {
    action: "cancel-unchanged"
  } : {
    action: "submit",
    objective: t
  };
}
function wra(e) {
  return Cra(e, {
    queueItem: () => ({
      bannerLabel: "Editing queued message",
      placeholder: "Editing queued message...",
      cancelLabel: "Cancel",
      pillLabel: "Editing",
      pillTitle: "Editing queued message"
    }),
    goal: () => ({
      bannerLabel: "Edit Goal",
      placeholder: "Editing goal...",
      cancelLabel: "Cancel",
      pillLabel: "Edit Goal",
      pillTitle: "Editing goal"
    })
  });
}
function Cra(e, t) {
  switch (e.kind) {
    case "queue-item":
      return t.queueItem(e);
    case "goal":
      return t.goal(e);
  }
}
Tg(), I(), ti(), Nu(), ho(), I(), ti(), ho(), If();
function $Ie(e) {
  const t = xr(),
    n = e,
    i = He(() => n().data);
  return {
    composerDataHandle: n,
    currentComposer: i,
    updateCurrentComposer: r => {
      t.composerDataService.updateComposerData(n(), r);
    },
    composerId: () => yr(() => n().data.composerId)
  };
}
function ben(e) {
  const t = xr(),
    n = e,
    i = He(() => n().data),
    r = h => {
      t.composerDataService.updateComposerData(n(), h);
    },
    s = He(() => t.composerModesService.getComposerUnifiedMode(n().composerId)),
    o = He(() => t.composerModesService.getMode(s())),
    a = He(() => t.modelConfigService.getModelConfig("composer").modelName),
    c = He(() => {
      const h = s();
      return t.composerModesService.getModeThinkingLevel(h);
    }),
    l = h => {
      t.composerModesService.setModeThinkingLevel(s(), h);
    },
    u = He(() => i().composerId);
  return {
    composerDataHandle: n,
    currentComposer: i,
    updateCurrentComposer: r,
    unifiedMode: s,
    model: a,
    thinkingLevel: c,
    setThinkingLevel: l,
    composerMode: o,
    composerId: u
  };
}
function PKp(e) {
  const t = [];
  if (e === void 0) return t;
  for (let n = 0, i = e.length; n < i; n++) t.push(e[n]);
  return t;
}
function xOy(e) {
  const t = xr(),
    n = PY(() => PKp(e.currentComposer().subComposerIds), (p, g) => g.includes(p)),
    i = PY(() => PKp(e.currentComposer().subagentComposerIds), (p, g) => g.includes(p)),
    r = (p, g) => {
      if (g === p || n(g) || i(g)) return !0;
      const f = t.composerDataService.getComposerDataIfLoaded(g),
        v = t.composerDataService.getHandleIfLoaded(g),
        b = t.composerDataService.allComposersData.allComposers.find(w => w.composerId === g);
      return (f?.subagentInfo?.parentComposerId ?? v?.data.subagentInfo?.parentComposerId ?? b?.subagentInfo?.parentComposerId) === p;
    },
    s = () => {
      const p = e.currentComposer(),
        g = p.selectedSubComposerId;
      return Imo(p) ? e.composerId() : g && r(e.composerId(), g) ? g : e.composerId();
    },
    [o, a] = $t(s()),
    [c, l] = $t(void 0);
  sn(() => {
    const p = e.currentComposer(),
      g = e.composerId(),
      f = p.selectedSubComposerId;
    if (Imo(p)) {
      a(g), p.selectedSubComposerId !== void 0 && e.composerDataHandle().setData("selectedSubComposerId", void 0);
      return;
    }
    const v = f ? r(g, f) : !1;
    a(f && v ? f : g);
  }), sn(() => {
    const p = o();
    let g = !1;
    if (p === e.composerId()) {
      l(e.composerDataHandle()), Rn(() => {
        g = !0;
      });
      return;
    }
    const f = t.composerDataService.getHandleIfLoaded(p);
    if (f) {
      l(f), Rn(() => {
        g = !0;
      });
      return;
    }
    l(void 0), t.composerDataService.getComposerHandleById(p).then(v => {
      g || l(v ?? void 0);
    }), Rn(() => {
      g = !0;
    });
  });
  const u = He(() => c() ?? e.composerDataHandle()),
    h = He(() => {
      const p = o();
      return ((p === e.composerId() ? e.composerDataHandle() : t.composerDataService.getHandleIfLoadedReactive(p))?.data ?? e.currentComposer())?.createdFromBackgroundAgent?.bcId;
    });
  return {
    selectedConversationComposerId: o,
    setSelectedConversationComposerId: a,
    selectedConversationHandle: c,
    resolvedConversationHandle: u,
    resolvedBcId: h
  };
}
function Tjn(e) {
  const t = xr(),
    {
      composerDataService: n,
      composerCodeBlockService: i
    } = t,
    {
      currentComposer: r,
      composerDataHandle: s
    } = $Ie(e),
    o = He(() => r()?.status ?? "none"),
    a = He(() => o() === "generating" ? !1 : Object.values(r()?.codeBlockData ?? {}).some(h => Object.values(h).some(p => p.status === "applying" && !p.isNotApplied))),
    c = h => {
      const p = [];
      for (let g = h.length - 1; g >= 0; g--) {
        const f = h[g];
        if (f.type !== kr.AI) break;
        p.unshift(f);
      }
      return p;
    },
    l = He(() => {
      if (o() === "generating") return !1;
      const h = n.getLoadedConversation(s());
      if (!h || h.length === 0) return !1;
      const p = c(h);
      if (p.length === 0 || !p.some(b => {
        const y = b.codeBlocks?.filter(w => !w.unregistered);
        return y && y.length > 0;
      })) return !1;
      const f = o() === "aborted" && p.every(b => (b.codeBlocks?.length ?? 0) === 0),
        v = p.every(b => !b.codeBlocks || b.codeBlocks.length === 0 ? !0 : !b.codeBlocks.filter(y => !y.unregistered).some(y => i.getCodeBlockStatus(s(), y.uri, y.codeblockId) !== "cancelled" && i.getCodeBlockStatus(s(), y.uri, y.codeblockId) !== "aborted" && i.getCodeBlockStatus(s(), y.uri, y.codeblockId) !== "rejected"));
      return f || v;
    });
  return He(() => o() === "generating" ? "generating" : a() ? "applying" : l() ? "cancelled" : o() === "completed" ? "completed" : "cancelled");
}
I(), ti(), ho();
function LKp(e) {
  const t = xr();
  return He(() => {
    const i = e();
    if (i) return yr(() => t.composerDataService.allComposersData.allComposers.find(o => o.composerId === i && o.isSpec === !0)?.name);
  });
}
I(), ti(), ho();
function AOy(e = {}) {
  const n = xr().usageDataService,
    {
      fetchOnMount: i = !0
    } = e;
  return il(() => {
    n.addConsumer(), i && n.refetch();
  }), Rn(() => {
    n.removeConsumer();
  }), {
    displayMessage: n.displayMessage,
    autoModelSelectedDisplayMessage: n.autoModelSelectedDisplayMessage,
    namedModelSelectedDisplayMessage: n.namedModelSelectedDisplayMessage,
    autoBucketModels: n.autoBucketModels,
    planUsage: n.planUsage,
    spendLimitUsage: n.spendLimitUsage,
    isLoading: n.isLoading,
    error: n.error,
    usageDisplayEnabled: n.usageDisplayEnabled,
    refetch: () => n.refetch()
  };
}
dTt(), I(), uu(), Oit();
var NKp = "";
function ROy(e) {
  const t = new Set();
  for (const n of e) {
    const i = n.toolFormerData;
    if (i) switch (i.tool) {
      case ct.MCP:
        for (const r of i.params?.tools ?? []) {
          const s = r.serverName;
          s && t.add(s);
        }
        break;
      case ct.LIST_MCP_RESOURCES:
        {
          const r = i.params?.server;
          if (r) {
            t.add(r);
            break;
          }
          for (const s of i.result?.resources ?? []) s.server && t.add(s.server);
          break;
        }
      case ct.CALL_MCP_TOOL:
      case ct.READ_MCP_RESOURCE:
        {
          const r = i.params?.server;
          r && t.add(r);
          break;
        }
    }
  }
  return t;
}
function MOy(e) {
  const t = e.filter(n => {
    const i = n.grouping?.toolFormerTool;
    return i !== void 0 && JFh.has(i);
  }).map(n => `${n.bubbleId}${NKp}${n.grouping?.toolFormerStatus ?? ""}`);
  if (t.length !== 0) return t.join(`
`);
}
function DOy(e) {
  return e.map(t => t.split(NKp, 1)[0]);
}
async function POy(e, t) {
  if (e.length === 0) return new Set();
  const n = await t(e);
  return ROy(n.bodies.values());
}
I();
function Ejn(e, t = {}) {
  const n = Number(e.id);
  return {
    id: Number.isFinite(n) ? n : 0,
    name: e.name,
    displayName: e.displayName,
    description: e.description,
    logoUrl: e.logoUrl,
    publisher: e.publisher,
    skills: e.skills,
    subagents: e.subagents,
    hooks: e.hooks,
    rules: e.rules,
    commands: e.commands,
    mcpServers: e.mcpServers?.map(i => i.name) ?? [],
    curatedCategoryKeys: e.curatedCategoryKeys,
    slashCommandValue: t.slashCommandValue ?? e.name,
    sourceType: t.sourceType ?? (t.thirdPartySource ? "third-party" : "first-party"),
    installedSources: t.installedSources,
    thirdPartySource: t.thirdPartySource
  };
}
function LOy(e, t) {
  return e?.installedPlugins?.find(n => n.plugin.id === t)?.sources;
}
function Tra(e, t = "plugin") {
  return e.displayName || e.name || t;
}
function NOy(e) {
  return {
    id: e.id.toString(),
    name: e.name,
    displayName: e.displayName,
    description: e.description ?? "",
    logoUrl: e.logoUrl,
    publisher: e.publisher,
    status: "unspecified",
    tags: [],
    isPublished: !1,
    createdAt: BigInt(0),
    updatedAt: BigInt(0),
    isDeprecated: !1,
    gitUrl: "",
    fullRef: "",
    skills: e.skills ?? [],
    subagents: e.subagents ?? [],
    hooks: e.hooks ?? [],
    rules: e.rules ?? [],
    commands: [],
    mcpServers: [],
    capabilities: [],
    curatedCategoryKeys: [...(e.curatedCategoryKeys ?? [])],
    lifecycleState: "unspecified"
  };
}
function OKp(e) {
  return e.toLowerCase().endsWith(".git") ? e.slice(0, Math.max(0, e.length - 4)) : e;
}
function Era(e) {
  if (!e) return;
  const t = e.trim();
  if (!t) return;
  const n = t.split("/").filter(Boolean);
  if (!t.includes("://") && !t.startsWith("git@") && n.length >= 2) return `https://github.com/${n[0]}/${OKp(n[1])}`;
  let i = t;
  t.startsWith("git@github.com:") ? i = `https://github.com/${t.slice(15)}` : t.startsWith("ssh://git@github.com/") && (i = `https://github.com/${t.slice(21)}`);
  try {
    const r = new URL(i);
    if (!r.hostname.toLowerCase().includes("github.com")) return t;
    const s = r.pathname.split("/").filter(Boolean).slice(0, 2).map(OKp);
    return s.length < 2 ? void 0 : `https://github.com/${s[0]}/${s[1]}`;
  } catch {
    return;
  }
}
function OOy(e) {
  const t = e;
  return Era(t.repositoryUrl) ?? Era(t.gitUrl) ?? Era(t.fullRef);
}
I(), Ve(), Ve(), Ve(), zo(), Si(), xo(), ho(), Tg(), I(), Ve(), Ve(), Cae();
var FKp = e => {
    const {
      showHover: t,
      hideHover: n
    } = eQ({
      delay: 300,
      additionalClasses: ["chat-hover-tooltip"]
    });
    return _e(S0, Fk(e, {
      get onMouseEnter() {
        return e.hintText ? i => t(i, e.hintText) : void 0;
      },
      get onMouseLeave() {
        return e.hintText ? n : void 0;
      },
      get style() {
        return {
          "font-size": "12px",
          padding: "0px 4px",
          ...e.style
        };
      },
      get tabFocusable() {
        return e.tabFocusable;
      },
      get setRef() {
        return e.setRef || (i => {});
      },
      smallSpinner: !0
    }));
  },
  FOy = Et("<div>");
function BKp(e) {
  const t = xr();
  return (() => {
    var n = FOy();
    return n.style.setProperty("display", "flex"), n.style.setProperty("justify-content", "center"), n.style.setProperty("align-items", "center"), n.style.setProperty("gap", "2px"), Fe(n, _e(FKp, {
      type: "secondary",
      style: {
        width: "18px",
        height: "18px",
        padding: "0px",
        background: "transparent"
      },
      get codicon() {
        return Oe.add;
      },
      onMouseDown: i => {
        i.stopImmediatePropagation();
      },
      class: "composer-bar-control-button",
      onClick: () => {
        t.commandService.executeCommand(goe, {
          view: "pane",
          source: "composer_header"
        });
      }
    }), null), Fe(n, _e(FKp, {
      type: "secondary",
      style: {
        width: "18px",
        height: "18px",
        padding: "0px",
        background: "transparent"
      },
      class: "composer-bar-control-button",
      get codicon() {
        return Oe.ellipsis;
      },
      onMouseDown: i => {
        i.stopImmediatePropagation();
      },
      onClick: i => {
        i.stopImmediatePropagation(), t.contextMenuService.showContextMenu({
          getAnchor: () => i.target,
          getActions: () => [{
            id: xq,
            label: "Show History",
            tooltip: "Show History",
            class: "show-composer-history",
            enabled: !0,
            run: () => {
              t.commandService.executeCommand(xq, e.composerId);
            }
          }, new Jc(), {
            id: Q$i,
            label: "Open as Editor",
            tooltip: "Open as Editor",
            class: "open-composer-as-editor",
            enabled: !0,
            run: () => {
              t.commandService.executeCommand(Q$i, e.composerId);
            }
          }, {
            id: Z$i,
            label: "Open as Pane",
            tooltip: "Open as Pane",
            enabled: !0,
            class: "open-composer-as-pane",
            run: () => {
              t.commandService.executeCommand(Z$i, e.composerId);
            }
          }, new Jc(), {
            id: "reset-composer-position",
            label: "Reset Position",
            tooltip: "Reset Composer Position",
            enabled: !0,
            class: "reset-composer-position",
            run: () => {
              e.setPosition(null);
            }
          }, new Jc(), {
            id: "open-composer-settings",
            label: "Open Composer Settings",
            tooltip: "Open Composer Settings",
            enabled: !0,
            class: "open-composer-settings",
            run: () => {
              t.commandService.executeCommand(cR, "chat", "cursor-settings-chat-composer");
            }
          }, {
            id: "collapse-composer",
            label: "Collapse",
            tooltip: "Collapse Composer",
            enabled: !0,
            class: "collapse-composer",
            run: () => {
              e.setShouldCollapseMessages(!0);
            }
          }]
        });
      }
    }), null), n;
  })();
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Nu(), Si(), qn(), Ar(), v0(), ho(), Jw(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), JZ(), we(), b_(), SH();
var fSr = Et("<div>"),
  UKp = e => typeof e == "number" ? `${e}px` : e,
  $Kp = e => e === void 0 ? void 0 : `calc(-1 * ${e})`,
  HKp = To(!1),
  WKp = e => {
    let t;
    const n = Ug(),
      i = $a(n, HKp),
      r = p => {
        n.set(HKp, p);
      },
      s = () => {
        if (e.expanded) {
          e.onOverflowChange?.(!1);
          return;
        }
        const p = !!(t && t.scrollHeight > t.clientHeight);
        r(p), e.onOverflowChange?.(p);
      };
    il(() => {
      const p = new on(),
        g = () => {
          p.value = BF(() => {
            s();
          });
        },
        f = new ResizeObserver(() => {
          g();
        });
      t && f.observe(t), Rn(() => {
        p.dispose(), f.disconnect();
      });
    }), sn(xv(() => !!e.expanded, (p, g) => {
      g !== void 0 && s();
    }));
    const o = He(() => e.expanded || !i() ? "none" : `linear-gradient(to bottom, black ${e.fadeLength ? `calc(100% - ${e.fadeLength})` : `${100 - (e.fadePercent ?? 15)}%`}, transparent 100%)`),
      a = p => !e.expanded && i() && p ? UKp(p) : void 0,
      c = He(() => a(e.maskTopBleed)),
      l = He(() => a(e.maskBottomBleed)),
      u = He(() => `calc(${UKp(e.maxHeight)} + ${c() ?? "0px"} + ${l() ?? "0px"})`),
      h = He(() => e.expanded ? {
        overflow: "visible"
      } : {
        "max-height": u(),
        "box-sizing": "border-box",
        overflow: "hidden",
        "-webkit-mask-image": o(),
        "mask-image": o(),
        "padding-top": c(),
        "margin-top": $Kp(c()),
        "padding-bottom": l(),
        "margin-bottom": $Kp(l())
      });
    return (() => {
      var p = fSr(),
        g = t;
      return typeof g == "function" ? ou(g, p) : t = p, Fe(p, () => e.children), Dn(f => Oa(p, h(), f)), p;
    })();
  },
  GKp = To(!1),
  jKp = To(!1),
  Ira = To(!1),
  VKp = To(!1),
  qKp = To(!0),
  BOy = e => {
    const t = Ug();
    t.set(Ira, yr(() => e.staticHeight === !0));
    const n = $a(t, GKp),
      i = j => {
        t.set(GKp, j);
      },
      r = $a(t, jKp),
      s = j => {
        t.set(jKp, j);
      },
      o = $a(t, Ira),
      a = j => {
        t.set(Ira, j);
      };
    let c;
    const l = $a(t, VKp),
      u = j => {
        t.set(VKp, j);
      };
    let h;
    const p = $a(t, qKp),
      g = j => {
        t.set(qKp, j);
      };
    let f;
    const v = () => {
        u(!0), h && clearTimeout(h), h = window.setTimeout(() => {
          u(!1), h = void 0;
        }, 800);
      },
      b = e.scrollable,
      y = b === void 0,
      w = b ?? o8n();
    Rn(() => {
      y && w.dispose();
    });
    const E = j => Math.min(Math.max(j ?? 5, 0), 50),
      x = () => E(e.topFadeSize ?? e.fadeSize),
      A = () => E(e.bottomFadeSize ?? e.fadeSize),
      M = He(() => e.topFadeSizePx !== void 0 ? `${e.topFadeSizePx}px` : `${x()}%`),
      D = He(() => e.bottomFadeSizePx !== void 0 ? `${e.bottomFadeSizePx}px` : `${A()}%`),
      L = He(() => e.maxHeight),
      O = () => {
        if (!c) return;
        const {
            scrollHeight: j,
            height: q
          } = w.getScrollDimensions(),
          {
            scrollTop: z
          } = w.getCurrentScrollPosition();
        let Y = !1;
        const Z = yr(L);
        Z !== void 0 ? Y = q >= Z - 1 : Y = j > q, Y && !o() && a(!0), j > q ? (i(z > 5), s(z + q < j - 5)) : (i(!1), s(!1));
      },
      F = He(() => e.alwaysShowFade ? 1 : e.enableMasking === !1 || !o() ? 0 : n() ? 1 : 0),
      H = He(() => e.enableMasking === !1 || !o() ? 0 : r() ? 1 : 0),
      B = j => {
        O(), v(), e.onScroll?.(j);
      };
    il(() => {
      setTimeout(O, 0), e.instantInitialFade ? f = window.setTimeout(() => {
        g(!1), f = void 0;
      }, 500) : g(!1);
      const j = new ResizeObserver(() => {
        O();
      });
      c && j.observe(c), Rn(() => {
        j.disconnect(), f && (clearTimeout(f), f = void 0);
      });
    }), sn(xv(() => e.scrollToBottomTrigger, j => {
      j !== void 0 && v();
    })), Rn(() => {
      h && clearTimeout(h), f && clearTimeout(f);
    });
    const G = He(() => l() ? "opacity 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)" : "opacity 0.1s ease-out");
    return (() => {
      var j = fSr();
      return ou(q => c = q, j), j.style.setProperty("position", "relative"), j.style.setProperty("overflow", "hidden"), j.style.setProperty("height", "100%"), Fe(j, _e(sot, Fk(e, {
        get maxHeight() {
          return e.maxHeight;
        },
        get style() {
          return {
            ...(e.containerStyle || {})
          };
        },
        get innerContainerClass() {
          return `${e.innerContainerClass ?? ""} ${e.zeroPadding ? "zero-padding" : ""} masked-scrollable-inner`;
        },
        useResizeObserver: !0,
        get autoScrollToBottom() {
          return e.autoScrollToBottom;
        },
        get scrollToBottomTrigger() {
          return e.autoScrollToBottom ? e.scrollToBottomTrigger : void 0;
        },
        onScroll: B,
        setContainerRef: q => {
          c = q, q && setTimeout(O, 0), e.setScrollContainerRef?.(q);
        },
        scrollable: w,
        get children() {
          return e.children;
        }
      })), null), Fe(j, _e(Dt, {
        get when() {
          return e.enableMasking === !0;
        },
        get children() {
          var q = fSr();
          return q.style.setProperty("position", "absolute"), q.style.setProperty("top", "0"), q.style.setProperty("left", "0"), q.style.setProperty("right", "0"), q.style.setProperty("pointer-events", "none"), Dn(z => {
            var Y = M(),
              Z = `linear-gradient(to bottom, ${e.maskColor ?? "var(--vscode-sideBar-background)"} 0%, transparent 100%)`,
              X = F(),
              K = e.alwaysShowFade || e.instantInitialFade && p() ? "none" : G();
            return Y !== z.e && ((z.e = Y) != null ? q.style.setProperty("height", Y) : q.style.removeProperty("height")), Z !== z.t && ((z.t = Z) != null ? q.style.setProperty("background", Z) : q.style.removeProperty("background")), X !== z.a && ((z.a = X) != null ? q.style.setProperty("opacity", X) : q.style.removeProperty("opacity")), K !== z.o && ((z.o = K) != null ? q.style.setProperty("transition", K) : q.style.removeProperty("transition")), z;
          }, {
            e: void 0,
            t: void 0,
            a: void 0,
            o: void 0
          }), q;
        }
      }), null), Fe(j, _e(Dt, {
        get when() {
          return e.enableMasking === !0;
        },
        get children() {
          var q = fSr();
          return q.style.setProperty("position", "absolute"), q.style.setProperty("bottom", "0"), q.style.setProperty("left", "0"), q.style.setProperty("right", "0"), q.style.setProperty("pointer-events", "none"), Dn(z => {
            var Y = D(),
              Z = `linear-gradient(to top, ${e.maskColor ?? "var(--vscode-sideBar-background)"} 0%, transparent 100%)`,
              X = H(),
              K = e.alwaysShowFade || e.instantInitialFade && p() ? "none" : G();
            return Y !== z.e && ((z.e = Y) != null ? q.style.setProperty("height", Y) : q.style.removeProperty("height")), Z !== z.t && ((z.t = Z) != null ? q.style.setProperty("background", Z) : q.style.removeProperty("background")), X !== z.a && ((z.a = X) != null ? q.style.setProperty("opacity", X) : q.style.removeProperty("opacity")), K !== z.o && ((z.o = K) != null ? q.style.setProperty("transition", K) : q.style.removeProperty("transition")), z;
          }, {
            e: void 0,
            t: void 0,
            a: void 0,
            o: void 0
          }), q;
        }
      }), null), j;
    })();
  },
  UOy = e => _e(Dt, {
    get when() {
      return e.maxHeight;
    },
    get fallback() {
      return Wr(() => !!e.scrollable)() ? _e(V8, Fk(e, {
        get children() {
          return e.children(() => {});
        }
      })) : Wr(() => e.children(() => {}));
    },
    get children() {
      return _e(BOy, e);
    }
  });
CC(), I(), Nu(), qm();
var $Oy = "</reproduction_steps>",
  HOy = /<reproduction_steps>([\s\S]*?)(?:<\/reproduction_steps>|$)/g,
  WOy = {
    found: !1,
    isOpen: !1,
    content: ""
  };
function GOy(e) {
  return e ? zKp(e).length > 0 : !1;
}
function zKp(e) {
  const t = [],
    n = e.matchAll(HOy);
  for (const i of n) {
    const r = i[0],
      s = i[1],
      o = !r.includes($Oy);
    t.push({
      content: s.trim(),
      isOpen: o
    });
  }
  return t;
}
function xra(e) {
  const t = zKp(e);
  return t.length === 0 ? WOy : {
    found: !0,
    ...t[0]
  };
}
function Ara(e) {
  return e.type === kr.AI;
}
function Rra(e) {
  return e.type === kr.HUMAN;
}
function vSr(e, t) {
  return e[t.bubbleId];
}
function Mra(e, t) {
  return Ara(t) ? vSr(e, t)?.capabilityType !== fs.SUMMARIZATION : !1;
}
function Dra(e, t) {
  return GOy(vSr(e, t)?.text);
}
function _Sr(e, t, n) {
  for (let i = t - 1; i >= 0; i--) if (n(e[i])) return i;
  return -1;
}
function jOy(e, t, n) {
  for (let i = t; i < e.length; i++) if (n(e[i])) return i;
  return -1;
}
function KKp(e) {
  return e.replace(/\s+/g, " ").trim();
}
function VOy(e, t, n) {
  const i = _Sr(e, n, Rra);
  for (let r = n - 1; r > i; r--) {
    const s = e[r];
    if (Mra(t, s) && Dra(t, s)) return r;
  }
  return -1;
}
function bSr(e) {
  if (e.unifiedMode !== "debug") return null;
  const t = e.fullConversationHeadersOnly,
    n = e.conversationMap;
  if (e.status !== "aborted") {
    const o = VOy(t, n, t.length);
    return o === -1 ? null : t[o];
  }
  const i = _Sr(t, t.length, o => Mra(n, o));
  if (i === -1) return null;
  const r = t[i];
  if (Dra(n, r)) return r;
  const s = _Sr(t, i, Rra);
  if (s < 1) return null;
  for (let o = s - 1; o >= 0; o--) {
    const a = t[o];
    if (!Ara(a)) return null;
    if (Mra(n, a) && Dra(n, a)) return a;
  }
  return null;
}
function Pra(e) {
  if (e.status === "generating" || bSr(e) === null) return !1;
  const t = e.fullConversationHeadersOnly,
    n = _Sr(t, t.length, Ara);
  return n === -1 || !vSr(e.conversationMap, t[n])?.errorDetails;
}
function qOy(e, t, n) {
  if (e.status !== "aborted") return;
  const i = e.fullConversationHeadersOnly,
    r = i.findIndex(l => l.bubbleId === t);
  if (r === -1) return;
  const s = jOy(i, r + 1, Rra);
  if (s === -1) return;
  const o = i[s];
  if (s >= i.length - 1 || i[i.length - 1]?.type !== kr.AI) return;
  const c = vSr(e.conversationMap, o)?.text?.trim();
  if (c && KKp(c) === KKp(n)) return o.bubbleId;
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), Fo(), Si(), Ar(), ho(), Jw(), bL(), b_(), Cae(), h$e(), I(), hi(), Qt(), UR(), h$e(), GLe(), wF(), I(), aT(), ga();
function YKp(e) {
  if (!e.includes("%")) return e;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function zOy(e) {
  const t = e[0];
  if (!t) return 0;
  let n = t.length;
  for (const i of e.slice(1)) {
    n = Math.min(n, i.length);
    for (let r = 0; r < n; r++) if (i[r] !== t[r]) {
      n = r;
      break;
    }
  }
  return n;
}
function XKp(e) {
  const t = new Map();
  for (const i of e) {
    const r = i.split(/[\\/]+/).filter(a => a.length > 0).map(YKp),
      s = r[r.length - 1] ?? YKp(du(i)),
      o = t.get(s) ?? [];
    o.push({
      path: i,
      parentSegments: r.slice(0, -1)
    }), t.set(s, o);
  }
  const n = {};
  for (const [i, r] of t) {
    if (r.length < 2) {
      const c = r[0];
      c && (n[c.path] = i);
      continue;
    }
    const s = r.map(c => c.parentSegments),
      o = zOy(s),
      a = FXs(s.map(c => c.slice(o).join("/")), "/");
    r.forEach((c, l) => {
      const u = a[l]?.replace(/\/$/, "");
      n[c.path] = u ? `${u}/${i}` : i;
    });
  }
  return n;
}
function Lra(e) {
  const t = {};
  e.forEach(s => {
    const o = Ae.parse(s),
      a = o.fsPath;
    (o.scheme === ft.vscodeNotebookCell || o.scheme === ft.file && o.path.endsWith(".ipynb")) && (t[a] || (t[a] = []), t[a].push(s));
  });
  const n = new Set();
  Object.values(t).forEach(s => {
    s.forEach(o => n.add(o));
  });
  const i = e.filter(s => !n.has(s)),
    r = Object.keys(t).length + i.length;
  return {
    notebookGroups: t,
    standaloneFiles: i,
    totalCount: r
  };
}
function Nra(e, t) {
  return e === t || e !== void 0 && e.length === t.length && e.every((n, i) => n === t[i]);
}
var HIe = () => ({
  display: "flex",
  "align-items": "center",
  gap: "4px",
  cursor: "pointer",
  height: "18.5px",
  "flex-shrink": 0
});
function KOy(e) {
  return oI_(e.fsPath);
}
function yen(e, t, n) {
  try {
    const i = Ae.parse(e);
    return !!(t && jq(i, t) || x6n(i, n) || KOy(i) || Jtt(e));
  } catch {
    return !1;
  }
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve();
var YOy = Et("<div class=composer-tool-call-block-wrapper><div>");