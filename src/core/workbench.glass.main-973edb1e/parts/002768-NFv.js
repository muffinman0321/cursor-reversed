function NFv(t, e, n, i) {
  const r = new Pt(),
    s = r.add(new Pt()),
    o = () => {
      s.clear();
      for (const l of e) {
        const c = t.getAgentHeader(l);
        if (c !== void 0) for (const u of n) s.add(c[u].onChange(i));
      }
    },
    a = () => {
      o(), i();
    };
  return o(), r.add(t.agents.onChange(a)), r.add(t.onDidChangeCloudSubagentHeaderIdentity(a)), r;
}
var nBi = L({
  "agent-header-status-subscription.js"() {
    "use strict";

    E(), Ve();
  }
});
function nqw(t) {
  let e = t;
  for (; e.type === "branch";) e = e.children[0];
  return e.id;
}
function iBi(t, e) {
  if (t.type === "leaf") return;
  const [n, i] = t.children;
  return t.direction === "horizontal" && n.type === "leaf" && n.id === e ? i.type === "leaf" ? i.id : nqw(i) : iBi(n, e) ?? iBi(i, e);
}
var ioc = L({
  "project-conversation-pane-layout.js"() {
    "use strict";

    E(), IAs();
  }
});
function iqw(t) {
  OFv = t;
}
function rqw(t) {
  return OFv?.(t);
}
function LFv() {
  for (const t of [...S3s]) t();
}
function roc(t) {
  return S3s.add(t), () => {
    S3s.delete(t);
  };
}
var OFv,
  S3s,
  rBi = L({
    "project-conversation-panes-state.js"() {
      "use strict";

      E(), BKt(), S3s = new Set();
    }
  });
function sqw() {
  Ut.__glassChatSwitchDump !== qFv && (Ut.__glassChatSwitchDump = qFv);
}
function oqw() {
  return S2t;
}
function aqw() {
  S2t = eE.kind === "idle" ? {
    kind: "idle"
  } : {
    ...ooc(eE.trace),
    ...aoc(eE.trace)
  }, aBi.fire();
}
function lqw(t) {
  const e = aBi.event(t);
  return () => e.dispose();
}
function cqw() {
  return aBi.hasListeners();
}
function soc(t) {
  S2t = t, aBi.fire();
}
function oYe(t, e = Date.now()) {
  return Math.max(0, Math.round(e - t));
}
function uqw(t, e) {
  const n = t.findIndex(r => r.id === e.id);
  if (n === -1) return [...t, e];
  const i = t.slice();
  return i[n] = e, i;
}
function dqw(t) {
  const e = t.attributes.branch;
  return {
    schemaVersion: 1,
    note: "copy-dump-is-later-datadog-payload",
    switchStartMs: t.switchStartMs,
    agentId: t.agentId,
    ...(t.composerId === void 0 ? {} : {
      composerId: t.composerId
    }),
    ...(e === "cached-adopt" || e === "cold-load" ? {
      branch: e
    } : {}),
    attributes: {
      ...t.attributes
    },
    phases: t.phases.map(n => ({
      ...n
    })),
    ...(t.lastNoSwitch === void 0 ? {} : {
      lastNoSwitch: t.lastNoSwitch
    })
  };
}
function ooc(t) {
  const e = dqw({
    switchStartMs: t.switchStartMs,
    agentId: t.agentId,
    composerId: t.composerId,
    attributes: t.visibleContentAttributes,
    phases: t.phases,
    lastNoSwitch: s5n
  });
  return {
    agentId: t.agentId,
    ...(t.composerId === void 0 ? {} : {
      composerId: t.composerId
    }),
    attributes: {
      ...t.visibleContentAttributes
    },
    ...(t.attachedLiveMs === void 0 ? {} : {
      attachedLiveMs: oYe(t.switchStartMs, t.attachedLiveMs)
    }),
    phases: e.phases,
    dump: e,
    ...(s5n === void 0 ? {} : {
      lastNoSwitch: s5n
    })
  };
}
function aoc(t) {
  if (t.frame2Ms === void 0) return {
    kind: "trace-started",
    elapsedMs: oYe(t.switchStartMs)
  };
  const e = oYe(t.switchStartMs, t.frame2Ms);
  if (t.visibleContentReadyMs === void 0) return {
    kind: "shell-presented",
    shellPresentedMs: e
  };
  const n = Math.max(t.frame2Ms, t.visibleContentReadyMs),
    i = {
      shellPresentedMs: e,
      visibleContentReadyMs: oYe(t.switchStartMs, n),
      postPresentHydrationMs: oYe(t.frame2Ms, n)
    };
  return t.settledAtMs === void 0 ? {
    kind: "visible-content-ready",
    ...i
  } : {
    kind: "transcript-settled",
    ...i,
    settledMs: oYe(t.switchStartMs, t.settledAtMs),
    lateHydrationCount: t.lateHydrationCount,
    timedOut: t.settledTimedOut === !0,
    ...(t.settledInterrupted === void 0 ? {} : {
      interrupted: t.settledInterrupted
    })
  };
}
function ydt(t) {
  soc({
    ...ooc(t),
    ...aoc(t)
  });
}
function FFv(t, e) {
  soc({
    ...ooc(t),
    kind: "ended",
    elapsedMs: oYe(t.switchStartMs),
    outcome: e,
    progress: aoc(t)
  });
}
function b2t(t) {
  const e = eE;
  return e.kind === "switching" && e.trace.generation === t ? e.trace : void 0;
}
function loc(t) {
  return eE.kind !== "idle" && eE.trace === t;
}
function BFv(t, e) {
  for (const [n, i] of Object.entries(t.visibleContentAttributes)) e.setInheritableAttribute(n, i);
  e.end();
}
function sBi(t, e) {
  gAe({
    parentSpanContext: t.root.spanContext(),
    name: e.name,
    startTimeMs: e.startTimeMs,
    endTimeMs: e.endTimeMs,
    attributes: {
      ...t.visibleContentAttributes,
      ...e.extra
    }
  });
}
function UFv(t) {
  if (eE.kind !== "awaiting-visible-content" || eE.trace !== t || t.frame2Ms === void 0 || t.visibleContentReadyMs === void 0) return;
  const e = Math.max(t.frame2Ms, t.visibleContentReadyMs);
  sBi(t, {
    name: "glass.chat_switch.visible_content_ready",
    startTimeMs: t.switchStartMs,
    endTimeMs: e,
    extra: {
      post_present_hydration_ms: oYe(t.frame2Ms, e)
    }
  }), ydt(t), t.visibleContentRecordedEndMs = e, eE = {
    kind: "awaiting-settled",
    trace: t
  }, coc(t), t.settleCapTimer = Ut.setTimeout(() => {
    t.settleCapTimer = void 0, uoc(t, {
      timedOut: !0
    });
  }, t4v);
}
function jFv(t) {
  t.settleQuietTimer !== void 0 && (Ut.clearTimeout(t.settleQuietTimer), t.settleQuietTimer = void 0), t.settleCapTimer !== void 0 && (Ut.clearTimeout(t.settleCapTimer), t.settleCapTimer = void 0);
}
function coc(t) {
  t.settleQuietTimer !== void 0 && Ut.clearTimeout(t.settleQuietTimer), t.settleQuietTimer = Ut.setTimeout(() => {
    t.settleQuietTimer = void 0, uoc(t, {
      timedOut: !1
    });
  }, e4v);
}
function uoc(t, e) {
  if (eE.kind !== "awaiting-settled" || eE.trace !== t) return;
  jFv(t);
  const n = t.visibleContentRecordedEndMs ?? Date.now(),
    i = e.timedOut || e.interrupted !== void 0 ? Date.now() : Math.max(n, t.lastDisturbanceMs ?? 0, t.attachedLiveMs ?? 0);
  sBi(t, {
    name: "glass.chat_switch.transcript_settled",
    startTimeMs: t.switchStartMs,
    endTimeMs: i,
    extra: {
      late_hydration_count: t.lateHydrationCount,
      post_ready_settle_ms: Math.max(0, Math.round(i - n)),
      timed_out: e.timedOut,
      attached_live: t.attachedLiveMs !== void 0,
      ...(e.interrupted === void 0 ? {} : {
        interrupted: e.interrupted
      })
    }
  }), t.settledAtMs = i, t.settledTimedOut = e.timedOut, t.settledInterrupted = e.interrupted, ydt(t), oBi = t.attachedLiveMs === void 0 ? t : void 0, eE = {
    kind: "idle"
  };
}
function hqw(t) {
  if (t.prologueEndMs !== void 0 && t.branchStartMs !== void 0 && t.root.setAttribute("dispatch_ms", Math.max(0, Math.round(t.branchStartMs - t.prologueEndMs))), t.branchStartMs !== void 0 && t.loadOrAdoptEndMs !== void 0) {
    const e = Math.max(0, Math.round(t.loadOrAdoptEndMs - t.branchStartMs));
    t.branchKind === "adopt" ? t.root.setAttribute("adopt_ms", e) : t.branchKind === "load" && t.root.setAttribute("load_ms", e);
  }
  t.commitScheduledMs !== void 0 && t.commitAnchorMs !== void 0 && t.root.setAttribute("commit_ms", Math.max(0, Math.round(t.commitAnchorMs - t.commitScheduledMs))), t.commitAnchorMs !== void 0 && t.frame1Ms !== void 0 && t.root.setAttribute("present_frame1_ms", Math.max(0, Math.round(t.frame1Ms - t.commitAnchorMs))), t.frame1Ms !== void 0 && t.frame2Ms !== void 0 && t.root.setAttribute("present_frame2_ms", Math.max(0, Math.round(t.frame2Ms - t.frame1Ms)));
}
function k3s(t, e) {
  const n = eE.kind === "idle" ? oBi : eE.trace;
  if (n !== void 0 && !(t === void 0 && e === void 0) && !(t !== void 0 && n.agentId !== t) && !(e !== void 0 && n.composerId !== void 0 && n.composerId !== e) && !(e !== void 0 && n.composerId === void 0 && t === void 0)) return n;
}
function doc(t, e) {
  t.phases = uqw(t.phases, e), (loc(t) || oBi === t) && ydt(t);
}
function $Fv(t, e, n, i) {
  const r = k3s(t, i);
  r === void 0 || r.phases.find(o => o.id === e) !== void 0 || doc(r, {
    id: e,
    lane: C0l(e),
    status: "running",
    startedAtMs: Date.now(),
    ...(n === void 0 ? {} : {
      extra: n
    })
  });
}
function HFv(t, e, n, i) {
  const r = k3s(t, i);
  if (r === void 0) return;
  const s = r.phases.find(l => l.id === e),
    o = Date.now(),
    a = s?.startedAtMs ?? o;
  doc(r, {
    id: e,
    lane: C0l(e),
    status: "done",
    startedAtMs: a,
    endedAtMs: o,
    durationMs: oYe(a, o),
    ...(s?.extra === void 0 && n === void 0 ? {} : {
      extra: {
        ...s?.extra,
        ...n
      }
    })
  });
}
function WFv(t, e, n, i) {
  const r = k3s(t, i);
  if (r === void 0 || r.phases.some(l => l.id === e && l.status === "done")) return;
  const s = Date.now(),
    o = r.phases.find(l => l.id === e),
    a = o?.startedAtMs ?? s;
  doc(r, {
    id: e,
    lane: C0l(e),
    status: "done",
    startedAtMs: a,
    endedAtMs: s,
    durationMs: oYe(a, s),
    ...(o?.extra === void 0 && n === void 0 ? {} : {
      extra: {
        ...o?.extra,
        ...n
      }
    })
  });
}
function GFv(t, e) {
  const n = b2t(t);
  n === void 0 || n.composerId === e || (n.composerId = e, ydt(n));
}
function pqw(t) {
  if (s5n = {
    agentId: t,
    atMs: Date.now()
  }, eE.kind === "idle") {
    if (S2t.kind !== "idle") {
      const e = S2t;
      soc({
        ...e,
        lastNoSwitch: s5n,
        dump: {
          ...e.dump,
          lastNoSwitch: s5n
        }
      });
    }
    return;
  }
  ydt(eE.trace);
}
function mqw(t) {
  if (t.composerId !== void 0 && t.agentId !== void 0) {
    const e = k3s(t.agentId, t.composerId);
    e !== void 0 && e.composerId === void 0 && (e.composerId = t.composerId);
  }
  if (t.stage === "begin") {
    $Fv(t.agentId, t.id, t.extra, t.composerId);
    return;
  }
  if (t.stage === "end") {
    HFv(t.agentId, t.id, t.extra, t.composerId);
    return;
  }
  WFv(t.agentId, t.id, t.extra, t.composerId);
}
function qFv() {
  if (S2t.kind !== "idle") return S2t.dump;
}
function fqw(t) {
  return wc(t) ? "bcId" : "composer.id";
}
function gqw(t) {
  w3s("superseded");
  const e = hoc.has(t.agentId);
  t.root.setInheritableAttribute("revisit", e);
  const n = fqw(t.agentId);
  t.root.setInheritableAttribute(n, t.agentId);
  const i = Date.now(),
    r = {
      generation: t.generation,
      agentId: t.agentId,
      root: t.root,
      switchStartMs: i,
      visibleContentAttributes: {
        revisit: e,
        [n]: t.agentId
      },
      phases: [],
      lateHydrationCount: 0,
      paintAnchorScheduled: !1,
      visibleContentPaintAnchorScheduled: !1
    };
  eE = {
    kind: "switching",
    trace: r
  }, WFv(t.agentId, "will_select", {
    atMs: i
  }), sqw(), ydt(r);
}
function vqw(t) {
  const e = b2t(t);
  e === void 0 || e.prologueEndMs !== void 0 || (e.prologueEndMs = Date.now());
}
function _qw(t, e) {
  const n = b2t(t);
  n === void 0 || n.branchStartMs !== void 0 || (n.branchKind = e, n.branchStartMs = Date.now(), $Fv(n.agentId, e === "adopt" ? "adopt" : "load"));
}
function zFv(t) {
  const e = b2t(t);
  e === void 0 || e.loadOrAdoptEndMs !== void 0 || (e.loadOrAdoptEndMs = Date.now(), (e.branchKind === "adopt" || e.branchKind === "load") && HFv(e.agentId, e.branchKind));
}
function VFv(t) {
  const e = b2t(t);
  e !== void 0 && (hoc.add(e.agentId), e.commitScheduledMs === void 0 && (e.commitScheduledMs = Date.now()));
}
function Cen(t, e, n) {
  if (eE.kind !== "switching" || eE.trace.generation !== t) return;
  const i = eE.trace;
  hqw(i), i.root.setAttribute("outcome", e), e === "error" && (i.root.setAttribute("error_kind", n ?? "other"), i.root.setError("load_failed")), i.root.end(), e === "presented" ? (eE = {
    kind: "awaiting-visible-content",
    trace: i
  }, ydt(i), UFv(i)) : (eE = {
    kind: "idle"
  }, FFv(i, e));
}
function w3s(t = "abandoned") {
  if (oBi = void 0, eE.kind !== "idle") {
    if (eE.kind !== "switching") {
      const e = eE.trace;
      jFv(e), eE = {
        kind: "idle"
      }, FFv(e, t);
      return;
    }
    Cen(eE.trace.generation, t);
  }
}
function KFv(t) {
  const e = t instanceof Error ? t.message : String(t ?? "");
  return /Agent not found|Agent header not found/i.test(e) ? "not_found" : /has no workbench/i.test(e) ? "no_workbench" : /Failed to load composer data/i.test(e) ? "composer_data" : /workspace/i.test(e) ? "workspace_ref" : "other";
}
function bqw(t, e) {
  return e === "claude-code" ? "claude-code" : e === "cloud" || /^bc[-_]/i.test(t) ? "cloud" : "local";
}
function yqw(t) {
  return t <= 0 ? "0" : t === 1 ? "1" : t <= 5 ? "2-5" : t <= 9 ? "6-9" : t <= 49 ? "10-49" : t <= 199 ? "50-199" : t <= 749 ? "200-749" : t <= 1999 ? "750-1999" : t <= 4999 ? "2000-4999" : "5000+";
}
function y2t(t, e, n) {
  const i = b2t(t);
  i !== void 0 && (i.root.setInheritableAttribute(e, n), i.visibleContentAttributes[e] = n, ydt(i));
}
function YFv(t) {
  y2t(t.generation, "present_size", yqw(t.bubbleCount));
}
function Sqw(t) {
  const e = b2t(t);
  if (e === void 0) return n4v;
  const n = D3(e.root, "glass.chat_switch.prologue");
  let i = !1;
  return {
    end: () => {
      i || (i = !0, BFv(e, n), vqw(e.generation));
    }
  };
}
function XFv(t, e) {
  const n = b2t(t);
  if (n === void 0) return i4v;
  _qw(t, e);
  const i = e === "adopt" ? D3(n.root, "glass.chat_switch.adopt") : s9t({
    parentSpanContext: n.root.spanContext(),
    name: "glass.chat_switch.load"
  });
  let r = !1;
  const s = o => {
    r || (r = !0, o !== void 0 && i.setError(o), BFv(n, i));
  };
  return {
    traceParent: i.spanContext(),
    end: () => s(),
    endFailed: () => s("load_failed")
  };
}
function QFv(t) {
  if (eE.kind !== "switching") return;
  const e = eE.trace;
  if (e.agentId !== t || e.paintAnchorScheduled) return;
  e.paintAnchorScheduled = !0, e.commitAnchorMs = Date.now();
  const n = e;
  Ut.requestAnimationFrame(() => {
    eE.kind !== "switching" || eE.trace !== n || (n.frame1Ms = Date.now(), Ut.requestAnimationFrame(() => {
      if (eE.kind !== "switching" || eE.trace !== n) return;
      n.frame2Ms = Date.now();
      const i = n.commitScheduledMs,
        r = n.commitAnchorMs ?? Date.now();
      i !== void 0 && sBi(n, {
        name: "glass.chat_switch.react_commit",
        startTimeMs: i,
        endTimeMs: r
      }), sBi(n, {
        name: "glass.chat_switch.post_commit_present",
        startTimeMs: r,
        endTimeMs: n.frame2Ms
      }), Cen(n.generation, "presented");
    }));
  });
}
function ZFv(t) {
  const e = eE.kind === "idle" ? void 0 : eE.trace;
  e === void 0 || e.agentId !== t || e.visibleContentPaintAnchorScheduled || (e.visibleContentPaintAnchorScheduled = !0, Ut.requestAnimationFrame(() => {
    loc(e) && Ut.requestAnimationFrame(() => {
      loc(e) && (e.visibleContentReadyMs = Date.now(), UFv(e));
    });
  }));
}
function kqw(t, e) {
  if (eE.kind !== "awaiting-settled") return;
  const n = eE.trace;
  if (n.agentId === t) {
    if (e === "scroll") {
      uoc(n, {
        timedOut: !1,
        interrupted: "scroll"
      });
      return;
    }
    n.visibleContentAttributes.agent_running !== !0 && (n.lateHydrationCount += 1, n.lastDisturbanceMs = Date.now(), coc(n));
  }
}
function wqw(t) {
  const e = eE.kind === "idle" ? oBi : eE.trace;
  e === void 0 || e.agentId !== t || e.attachedLiveMs !== void 0 || (e.attachedLiveMs = Date.now(), sBi(e, {
    name: "glass.chat_switch.attached_live",
    startTimeMs: e.switchStartMs,
    endTimeMs: e.attachedLiveMs
  }), ydt(e), eE.kind === "awaiting-settled" && coc(e));
}
var JFv,
  e4v,
  t4v,
  eE,
  oBi,
  aBi,
  S2t,
  s5n,
  hoc,
  n4v,
  i4v,
  o5n = L({
    "glass-chat-switch-trace.js"() {
      "use strict";

      E(), Ns(), mp(), qt(), g_(), E0l(), JFv = {
        will_select: "Will select",
        adopt: "Adopt",
        load: "Load",
        remeasure: "Remeasure",
        reveal_settle: "Reveal settle",
        initial_state_wait: "Initial state wait",
        snapshot_hydrate: "Snapshot hydrate",
        drain_buffered: "Drain buffered"
      }, e4v = 1e3, t4v = 15e3, eE = {
        kind: "idle"
      }, aBi = new Ze(), S2t = {
        kind: "idle"
      }, hoc = new Set(), n4v = {
        end: () => {}
      }, i4v = {
        traceParent: void 0,
        end: () => {},
        endFailed: () => {}
      }, B$f(t => {
        mqw(t);
      });
    }
  });
function r4v(t) {
  switch (t.source) {
    case "cloud":
      return "cloud";
    case "draft":
      return "draft";
    case "claude-code":
      return "local";
    case "local":
      return Sme(t) ? "worktree" : o4v(t.environment.value);
    default:
      {
        const e = t.source;
        return "unknown";
      }
  }
}
function s4v(t) {
  return t.type === "new" ? "cloud" : t.glassWorktreePicker?.mode === "fresh" ? "worktree" : o4v(t.environment);
}
function o4v(t) {
  if (_b(t)) return "cloud";
  if (ZJ(t)) return "worktree";
  const e = c_(Cqw(t));
  switch (e.type) {
    case "local":
      return "local";
    case "remote-ssh":
      return "remote-ssh";
    case "remote-wsl":
      return "remote-wsl";
    case "dev-container":
      return "dev-container";
    case "background-agent":
      return "cloud";
    default:
      {
        const n = e;
        return "unknown";
      }
  }
}
function Cqw(t) {
  if (Kl(t)) return t.uri.authority || void 0;
  if (Eh(t)) return t.configPath.authority || void 0;
}
var Tqw = L({
  "agent-migration-analytics.js"() {
    "use strict";

    E(), Sd(), i1(), eee(), mm();
  }
});
function C3s(t) {
  return t.gitRepoCatalogIncomplete ? !0 : pMe(t, {
    includeGitRepoProjects: !0
  }).some(e => wYt(e).trim().length > 0);
}
function Eqw(t) {
  return C3s(t) ? !1 : t.githubConnected !== !0;
}
function poc(t) {
  switch (t.status) {
    case "available":
    case "checking_github_access":
    case "github_access_check_failed":
    case "needs_github_connect":
    case "repo_not_accessible":
      return !0;
    case "no_repo":
      return !1;
    default:
      return t;
  }
}
function Iqw(t) {
  switch (t.status) {
    case "available":
    case "no_repo":
      return;
    case "checking_github_access":
    case "github_access_check_failed":
    case "needs_github_connect":
    case "repo_not_accessible":
      return t.repoUrl;
    default:
      return t;
  }
}
function xqw(t) {
  return {
    type: "gitRepo",
    name: t,
    url: t
  };
}
function a4v({
  cloudAvailability: t,
  runInCloudTarget: e
}) {
  if (e !== void 0) return e;
  const n = Iqw(t);
  return n ? xqw(n) : void 0;
}
function moc(t, e) {
  const n = t.getAvailableRemotes();
  if (!e) return n.preferred;
  const i = tf(e),
    r = n.all.find(s => tf(s.url) === i);
  return r || (n.preferred ? {
    ...n.preferred,
    url: e
  } : {
    name: "origin",
    url: e,
    rootUri: st.from({
      scheme: "file",
      path: "/"
    })
  });
}
function foc(t) {
  return t.status === "repo_not_accessible";
}
function Aqw(t, e) {
  return e.hasAccess ? {
    status: "available"
  } : e.errorType === Cqe.NO_AUTH_TOKEN ? {
    status: "needs_github_connect",
    repoUrl: t
  } : e.errorType === void 0 || e.errorType === Cqe.UNSPECIFIED ? {
    status: "github_access_check_failed",
    repoUrl: t
  } : {
    status: "repo_not_accessible",
    repoUrl: t
  };
}
async function l4v({
  backgroundComposerService: t,
  onAccessGranted: e,
  repoUrl: n,
  signal: i
}) {
  const r = moc(t, n),
    s = await t.hasGithubAccess({
      poll: !1,
      selectedRemote: r,
      signal: i,
      skipCache: !0
    }),
    o = Aqw(n, s);
  return o.status === "available" && e?.(n), o;
}
async function c4v({
  cloudAvailability: t,
  cloudEnvironmentTemplateService: e,
  readCloudAvailability: n
}) {
  return t.status !== "checking_github_access" || e.data.value.gitRepoLookupsInFlight === 0 ? t : (await e.whenGitRepoLookupsSettled(), n());
}
async function goc({
  backgroundComposerService: t,
  cloudAvailability: e,
  onAccessGranted: n,
  signal: i
}) {
  return foc(e) ? l4v({
    backgroundComposerService: t,
    onAccessGranted: n,
    repoUrl: e.repoUrl,
    signal: i
  }) : e;
}
var k2t = L({
  "cloud-entrypoint-github-setup.js"() {
    "use strict";

    E(), zo(), Hu(), Sn(), n7();
  }
});
function u4v(t) {
  const e = fKe(t);
  if (Eh(e)) return hC(e);
  const n = Fk(t.trackedGitRepos.value);
  if (n.length > 0) {
    const i = yZt(t);
    return i !== void 0 || t.source === "cloud" ? l6n(n, i) : Rle(n);
  }
  if (t.targetEnvironment.type === "existing") return hC(t.targetEnvironment.environment);
}
var d4v = L({
  "created-agent-sidebar-project.js"() {
    "use strict";

    E(), Sd(), O_(), vb(), HX(), BBe(), eee();
  }
});
function h4v(t) {
  return t.replace(/\.git$/i, "").replace(/^https?:\/\/(?:www\.)?github\.com\//i, "").split("/").slice(-2).join("/") || t;
}
function Ten(t, e) {
  const n = e === void 0 ? {} : {
    why: e.why
  };
  switch (t.status) {
    case "needs_github_connect":
      return {
        kind: "connect_account",
        repoUrl: t.repoUrl,
        ...n
      };
    case "repo_not_accessible":
      return {
        kind: "grant_repo_access",
        repoUrl: t.repoUrl,
        ...n
      };
    case "checking_github_access":
    case "github_access_check_failed":
    case "available":
    case "no_repo":
      return;
    default:
      return t;
  }
}
function T3s(t) {
  switch (t.kind) {
    case "connect_account":
      return {
        connectLabel: "Connect GitHub",
        description: t.why === "cloud_runtime_selection" ? "Cloud agents work from a clone of your repository in a secure sandbox. Connect GitHub to get started." : "Cloud agents work in secure, isolated VMs with a clone of your repo. Connect to get started.",
        kind: t.kind,
        repoUrl: t.repoUrl,
        title: "Connect GitHub to Cursor"
      };
    case "grant_repo_access":
      return t.why === "cloud_runtime_selection" ? {
        connectLabel: "Grant Access",
        description: "",
        kind: t.kind,
        repoAccessByline: "connect",
        repoUrl: t.repoUrl,
        title: "Grant repository access"
      } : {
        connectLabel: "Grant Access",
        description: "",
        kind: t.kind,
        repoUrl: t.repoUrl,
        title: "Grant repository access"
      };
    default:
      return t;
  }
}
function p4v(t, e) {
  if (t === void 0) return {
    source: e
  };
  switch (t.kind) {
    case "connect_account":
      return {
        githubRepo: t.repoUrl,
        source: e
      };
    case "grant_repo_access":
      return {
        githubRepo: t.repoUrl,
        source: e
      };
    default:
      return t;
  }
}
function lBi(t) {
  return t?.repoUrl ?? "";
}
var w2t = L({
  "github-connect-reason.js"() {
    "use strict";

    E();
  }
});
function voc({
  cloudEnvironmentTemplateService: t,
  hostService: e,
  onRefresh: n,
  onTimeout: i,
  selectedTargetRepoUrl: r
}) {
  let s = 0,
    o = !1,
    a,
    l;
  const c = () => {
      s++, a && (clearTimeout(a), a = void 0);
    },
    u = async () => (await t.refreshGitRepoEnvironmentTemplates(), (await n?.()) === !0),
    d = () => {
      c();
      const h = s,
        p = n !== void 0,
        f = Date.now(),
        g = () => h === s,
        _ = () => {
          if (!g()) return;
          const y = Date.now() - f < _oc ? m4v : f4v;
          a = setTimeout(() => {
            a = void 0, (async () => {
              if (await u()) {
                g() && c();
                return;
              }
              if (g()) {
                if (!p && Date.now() - f >= _oc) {
                  c();
                  return;
                }
                if (Date.now() - f >= g4v) {
                  c(), i?.();
                  return;
                }
                _();
              }
            })();
          }, y);
        };
      _();
    };
  return l = e.onDidChangeFocus(h => {
    h && o ? (o = !1, d()) : c();
  }), {
    begin() {
      o = !0;
    },
    dispose() {
      o = !1, c(), l?.dispose(), l = void 0;
    }
  };
}
var m4v,
  _oc,
  f4v,
  g4v,
  boc = L({
    "github-connect-refresh.js"() {
      "use strict";

      E(), m4v = 5e3, _oc = 3e4, f4v = 15e3, g4v = 5 * 6e4;
    }
  });
function v4v(t) {
  return t.text.trim().length > 0;
}
function Rqw(t) {
  return t ? v4v(t) || t.hasUserContext : !1;
}
function Pqw(t, e) {
  const n = a5n.get(t) ?? [];
  return n.push(e), a5n.set(t, n), {
    dispose() {
      const i = a5n.get(t);
      if (!i) return;
      const r = i.lastIndexOf(e);
      r !== -1 && (i.splice(r, 1), i.length === 0 && a5n.delete(t));
    }
  };
}
function Mqw(t) {
  const e = a5n.get(t);
  if (!e || e.length === 0) return;
  const n = [];
  for (let i = e.length - 1; i >= 0; i--) {
    const r = e[i];
    if (r) try {
      const s = r();
      Rqw(s) && n.unshift(s);
    } catch {}
  }
  if (n.length !== 0) {
    for (let i = n.length - 1; i >= 0; i--) {
      const r = n[i];
      if (r && v4v(r)) return r;
    }
    return n[n.length - 1];
  }
}
var a5n,
  _4v = L({
    "migration-prompt-draft.js"() {
      "use strict";

      E(), a5n = new Map();
    }
  });
function b4v(t, e, n) {
  const i = N0(n, t);
  return Kl(t) ? {
    openable: {
      folderUri: t.uri
    },
    remoteAuthority: i
  } : Eh(t) ? {
    openable: {
      workspaceUri: t.configPath
    },
    remoteAuthority: i
  } : {
    openable: {
      folderUri: e.userHome({
        preferLocal: !0
      })
    },
    remoteAuthority: void 0
  };
}
async function Dqw(t, e) {
  const n = {
    forceNewWindow: !0,
    cursorForceNewWindow: !0,
    remoteAuthority: e.remoteAuthority,
    cursorOpenSource: "glass_open_in_cursor"
  };
  (await t.cursorOpenWindow([e.openable], n)).length === 0 && (await t.openWindow([e.openable], n));
}
var yoc = L({
  "open-workspace-in-cursor.js"() {
    "use strict";

    E(), Sd(), Bh();
  }
});
function Nqw(t) {
  return t.type !== "existing" ? !1 : t.glassWorktreePicker?.mode === "fresh" || ZJ(t.environment);
}
function y4v(t) {
  return t.sourceKind === "cloud" && (t.targetKind === "local" || t.targetKind === "worktree");
}
function Lqw(t, e) {
  let n = "local";
  if (t) switch (t.source) {
    case "cloud":
      n = "cloud";
      break;
    case "local":
      n = Sme(t) ? "worktree" : "local";
      break;
    case "draft":
      n = "local";
      break;
    case "claude-code":
      n = "local";
      break;
    default:
      {
        const r = t.source;
      }
  }
  const i = e.type === "new" ? "cloud" : Nqw(e) ? "worktree" : "local";
  return {
    sourceKind: n,
    targetKind: i
  };
}
var S4v = L({
  "agent-migration-kind-classifier.js"() {
    "use strict";

    E(), eee(), mm();
  }
});
function Soc(t) {
  const e = t.value;
  return e.phase === "complete" ? Promise.resolve(e.agentId) : e.phase === "idle" || e.phase === "error" ? Promise.resolve(void 0) : new Promise(n => {
    const i = t.onChange(r => {
      r.phase === "complete" ? (i.dispose(), n(r.agentId)) : (r.phase === "idle" || r.phase === "error") && (i.dispose(), n(void 0));
    });
  });
}
function Oqw(t) {
  return {
    environment: t.targetEnvironment
  };
}
function Fqw(t, e) {
  const {
    request: n,
    preflightResult: i,
    reporter: r
  } = t;
  return {
    progress: {
      report(s) {
        s.message && r.reportPhase("transferring", s.message);
      }
    },
    message: n.message,
    resumeLastMessage: t.migration.wasActiveTurn === !0 ? !0 : void 0,
    targetLabel: n.sourceKind === "cloud" && n.targetKind === "local" ? "this machine" : n.targetLabel,
    submitOptions: n.submitOptions,
    includeUncommittedChanges: i.includeUncommittedChanges,
    targetConflictResolution: i.targetConflictResolution,
    deferComplete: !0,
    ignoreWorktreeDetachFailure: n.ignoreWorktreeDetachFailure,
    onAsyncMigrationStarted: e?.onAsyncMigrationStarted,
    onAsyncMigrationCompleted: e?.onAsyncMigrationCompleted,
    onAsyncMigrationFailed: e?.onAsyncMigrationFailed,
    onMigrationStageStarted: e?.onMigrationStageStarted,
    onMigrationStageCompleted: e?.onMigrationStageCompleted,
    onMigrationStageFailed: e?.onMigrationStageFailed,
    promoteMirrorBcId: n.promoteMirrorBcId,
    cloudProjectAgentId: n.cloudProjectAgentId
  };
}
async function Bqw(t) {
  t && (await t.cleanupOnFailure?.(), t.dispose?.());
}
async function Uqw(t, e, n, i) {
  let r = "validate",
    s = {},
    o,
    a,
    l;
  try {
    if (e.cloudProjectAgentId !== void 0 && e.targetKind !== "cloud") throw new Error(`Only a cloud destination can join a cloud Project (got ${e.targetKind})`);
    t.validate?.(e), r = "preflight", n.reportPhase("preflight", "Running preflight checks\u2026"), s = t.preflight ? await t.preflight(e) : {}, r = "prepareTarget", n.reportPhase("preparing", "Preparing migration\u2026");
    const c = t.prepareTarget ? await t.prepareTarget(e, s, n) : Oqw(e);
    o = c, r = "createHandle", l = await t.repo.beginMigration(e.sourceAgentId, {
      planBuild: e.planBuild,
      skipWorktreeChangeCapture: e.targetKind === "cloud"
    });
    const u = {
      request: e,
      reporter: n,
      repo: t.repo,
      migration: l,
      preflightResult: s,
      preparedTarget: c
    };
    let d;
    const h = y4v(e);
    r = "createTarget", n.reportPhase("transferring", "Transferring conversation\u2026");
    const p = await t.repo.createAgentFromMigration(l, c.environment, {
      ...Fqw(u, i),
      deferPublication: h,
      onDeferredPublicationReady: b => {
        d = b;
      }
    });
    a = p;
    const f = {
      ...u,
      agentReference: p
    };
    r = "didCreateTarget", await t.didCreateTarget?.(f), r = "finalize", n.reportPhase("completing", "Finalizing\u2026");
    const g = t.archiveSourceAfterComplete !== !1,
      _ = d;
    return {
      agentReference: p,
      finalizeBeforeVisibleHandoff: _ ? async () => {
        g && (await f.migration.sourceFinalizer.commitArchive());
      } : void 0,
      publishTarget: _,
      afterComplete: async () => {
        _ || g && (await f.migration.sourceFinalizer.commitArchive());
      }
    };
  } catch (c) {
    throw Ra(c) || (i?.onPipelineMigrationFailed?.({
      request: e,
      stage: r,
      error: c
    }), await t.onFailure?.({
      request: e,
      stage: r,
      error: c,
      migration: l,
      preparedTarget: o,
      createdAgentReference: a
    })), a?.dispose(), await Bqw(o), c;
  }
}
function C2t(t) {
  return {
    id: t.id,
    canHandle: e => e.sourceKind === t.sourceKind && e.targetKind === t.targetKind,
    execute: (e, n, i) => Uqw(t, e, n, i)
  };
}
function jqw(...t) {
  const e = new Set();
  for (const n of t) {
    if (e.has(n.id)) throw new Error(`Duplicate migration strategy id: "${n.id}"`);
    e.add(n.id);
  }
  return t;
}
function k4v(t) {
  switch (t.phase) {
    case "idle":
      return {
        phase: "idle"
      };
    case "complete":
      return {
        phase: "complete",
        agentId: t.agentId
      };
    case "error":
      return {
        phase: "error",
        message: t.message
      };
    default:
      return {
        phase: "migrating"
      };
  }
}
function $qw(t, e) {
  return t.phase !== e.phase ? !1 : t.phase === "complete" && e.phase === "complete" ? t.agentId === e.agentId : t.phase === "error" && e.phase === "error" ? t.message === e.message : !0;
}
function Hqw(t) {
  const e = new aa(k4v(t.value)),
    n = t.onChange(i => {
      const r = k4v(i);
      $qw(e.value, r) || e.set(r);
    });
  return {
    get value() {
      return e.value;
    },
    onChange: i => e.onChange(i),
    dispose: () => n.dispose()
  };
}
var w4v,
  cBi = L({
    "agent-migration-pipeline.js"() {
      "use strict";

      E(), bi(), Ug(), S4v(), w4v = class {
        constructor(t) {
          this._strategies = t;
        }
        run(t, e, n) {
          const i = new aa({
            phase: "preflight"
          });
          return this._execute(t, i, e, n), i;
        }
        async _execute(t, e, n, i) {
          try {
            const r = this._selectStrategy(t),
              s = {
                reportPhase(l, c) {
                  e.set({
                    phase: l,
                    message: c
                  });
                }
              };
            this._safeCall(() => n?.onMigrationStarted?.());
            const o = await r.execute(t, s, i),
              a = o.agentReference.header.id;
            this._safeCall(() => n?.onTargetAgentCreatedBeforeSourceFinalize?.({
              sourceAgentId: t.sourceAgentId,
              createdAgentId: a
            })), o.finalizeBeforeVisibleHandoff && (await o.finalizeBeforeVisibleHandoff()), o.publishTarget?.(), this._safeCall(() => n?.onHandoffRequested?.({
              sourceAgentId: t.sourceAgentId,
              createdAgentId: a
            }));
            try {
              this._safeCall(() => n?.onTargetAgentCreated?.(a));
            } finally {
              o.agentReference.dispose();
            }
            if (e.set({
              phase: "complete",
              agentId: a
            }), this._safeCall(() => n?.onMigrationCompleted?.(a)), o.afterComplete) try {
              await o.afterComplete();
            } catch (l) {
              const c = l instanceof Error ? l : new Error(String(l));
              this._safeCall(() => n?.onPostCompletionCleanupFailed?.(c));
            }
          } catch (r) {
            if (Ra(r)) {
              e.set({
                phase: "idle"
              }), this._safeCall(() => n?.onMigrationCancelled?.());
              return;
            }
            const s = r instanceof Error ? r : new Error(String(r));
            e.set({
              phase: "error",
              message: s.message
            }), this._safeCall(() => n?.onMigrationFailed?.(s));
          }
        }
        _selectStrategy(t) {
          let e;
          const n = [];
          for (const i of this._strategies) {
            let r;
            try {
              r = i.canHandle(t);
            } catch (s) {
              n.push({
                id: i.id,
                error: s
              });
              continue;
            }
            if (r) {
              if (e) throw new Error(`Ambiguous migration: strategies "${e.id}" and "${i.id}" both handle ${t.sourceKind} \u2192 ${t.targetKind}`);
              e = i;
            }
          }
          if (!e) {
            const i = n.length > 0 ? ` (${n.length} strategy canHandle threw: ${n.map(r => `${r.id}: ${r.error}`).join(", ")})` : "";
            throw new Error(`No migration strategy for ${t.sourceKind} \u2192 ${t.targetKind}${i}`);
          }
          return e;
        }
        _safeCall(t) {
          try {
            t();
          } catch {}
        }
      };
    }
  });
function Wqw(t) {
  return jqw(C2t({
    id: "local-to-cloud",
    sourceKind: "local",
    targetKind: "cloud",
    repo: t.repo,
    archiveSourceAfterComplete: !1,
    preflight: t.preflightLocalToCloud
  }), C2t({
    id: "cloud-to-local",
    sourceKind: "cloud",
    targetKind: "local",
    repo: t.repo
  }), C2t({
    id: "cloud-to-worktree",
    sourceKind: "cloud",
    targetKind: "worktree",
    repo: t.repo
  }), C2t({
    id: "worktree-to-local",
    sourceKind: "worktree",
    targetKind: "local",
    repo: t.repo,
    preflight: t.preflightWorktreeToLocal
  }), C2t({
    id: "worktree-to-cloud",
    sourceKind: "worktree",
    targetKind: "cloud",
    repo: t.repo,
    archiveSourceAfterComplete: !1,
    preflight: t.preflightLocalToCloud
  }), C2t({
    id: "local-to-local",
    sourceKind: "local",
    targetKind: "local",
    repo: t.repo
  }), C2t({
    id: "local-to-worktree",
    sourceKind: "local",
    targetKind: "worktree",
    repo: t.repo
  }), C2t({
    id: "worktree-to-worktree",
    sourceKind: "worktree",
    targetKind: "worktree",
    repo: t.repo,
    preflight: t.preflightWorktreeToLocal
  }));
}
var Gqw = L({
  "index.js"() {
    "use strict";

    E(), cBi();
  }
});
function C4v({
  sourceKind: t,
  targetKind: e
}) {
  return t === "local" && e === "cloud" ? "local_to_cloud" : t === "cloud" && e === "local" ? "cloud_to_local" : t === "cloud" && e === "worktree" ? "cloud_to_worktree" : t === "worktree" && e === "local" ? "worktree_to_local" : t === "worktree" && e === "cloud" ? "worktree_to_cloud" : t === "worktree" && e === "worktree" ? "worktree_to_worktree" : t === "local" && e === "local" ? "local_to_local" : t === "local" && e === "worktree" ? "local_to_worktree" : "other";
}
function qqw(t) {
  if (t !== void 0) return t instanceof Error ? t.name || "Error" : typeof t;
}
function E3s(t) {
  if (t !== void 0) return {
    errorKind: qqw(t),
    failureCategory: Q2n(t)
  };
}
function DcR(t) {
  return t;
}