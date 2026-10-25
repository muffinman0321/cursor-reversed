function Qpw(t) {
  const {
      bcId: e,
      isSetupSettled: n,
      isSetupStatusKnown: i,
      warningMayStillChange: r,
      source: s
    } = t,
    o = wRt(!1),
    a = wRt(void 0);
  i && !n ? (o.current = !0, a.current = void 0) : n && o.current && (a.current ??= Date.now());
  const [c, u] = Zdv(void 0),
    [d, h] = Zdv(0),
    p = wRt(s);
  p.current = s;
  const f = wRt(c);
  f.current = c;
  const g = wRt(n);
  g.current = n;
  const _ = wRt(i);
  _.current = i;
  const b = wRt(r);
  b.current = r;
  const y = s?.websiteUrl,
    S = s !== void 0,
    k = wRt(void 0),
    w = [e, S, n, i, y].join("|");
  return k.current?.key !== w && (k.current = {
    key: w,
    atMs: Date.now()
  }), Qdv(() => {
    const T = e?.trim(),
      I = p.current;
    if (!I || !T) {
      u(void 0);
      return;
    }
    let A = !1;
    return Vdv({
      loader: I.loader,
      bcId: T,
      previous: f.current,
      warningMayStillChange: r
    }).then(P => {
      A || u(P);
    }), () => {
      A = !0;
    };
  }, [e, d, S, n, i, r, y]), Qdv(() => {
    if (!S || !AVl({
      fields: c,
      isSetupSettled: n,
      isSetupStatusKnown: i,
      setupSettledAtMs: a.current,
      liveReadTriggeredAtMs: k.current?.atMs,
      warningMayStillChange: r
    })) return;
    const T = Ut.setInterval(() => {
      if (!AVl({
        fields: f.current,
        isSetupSettled: g.current,
        isSetupStatusKnown: _.current,
        setupSettledAtMs: a.current,
        liveReadTriggeredAtMs: k.current?.atMs,
        warningMayStillChange: b.current,
        nowMs: Date.now()
      })) {
        Ut.clearInterval(T);
        return;
      }
      h(I => I + 1);
    }, 2e3);
    return () => {
      Ut.clearInterval(T);
    };
  }, [c, S, n, i, r]), Xpw(() => ({
    environmentLine: y === void 0 ? void 0 : $dv({
      websiteUrl: y,
      fields: c
    }),
    startupWarnings: Wdv(c)
  }), [c, y]);
}
var Zpw = L({
  "useCloudAgentUsedEnvironment.react.js"() {
    "use strict";

    E(), Ns(), sAs();
  }
});
function Jdv(t) {
  {
    if (!t.bcId) return "not_loaded";
    const n = t.workflowStatus,
      i = t.serverStatus,
      r = t.hasStreamedMessages,
      s = t.hasConversation;
    if (n !== "not_loaded") {
      if (!i) switch (n) {
        case Oh.RUNNING:
          return r ? "idle" : "running";
        case Oh.WAITING_FOR_BACKGROUND_WORK:
          return "running";
        case Oh.NOT_YET_STARTED:
          return "running";
        case Oh.IDLE:
          return "idle";
        case Oh.ERROR:
          return "error";
        case Oh.EXPIRED:
          return "expired";
        case Oh.ARCHIVED:
          return "archived";
        case Oh.UNSPECIFIED:
          return "not_loaded";
        default:
          return n;
      }
      switch (i) {
        case Io.FINISHED:
          return n === Oh.UNSPECIFIED || HEt(n) ? "idle" : oFi(n);
        case Io.CREATING:
          return n === Oh.UNSPECIFIED || r ? "running" : oFi(n);
        case Io.RUNNING:
          return n === Oh.UNSPECIFIED ? "running" : oFi(n);
        case Io.ERROR:
          switch (n) {
            case Oh.ERROR:
            case Oh.EXPIRED:
            case Oh.ARCHIVED:
              return oFi(n);
            default:
              return "error";
          }
        default:
          return n === Oh.UNSPECIFIED ? s === !0 ? "idle" : "not_loaded" : oFi(n);
      }
    }
    if (i !== void 0) switch (i) {
      case Io.RUNNING:
      case Io.CREATING:
        return "running";
      case Io.ERROR:
        return "error";
      case Io.FINISHED:
        return "idle";
      default:
        return s === !0 ? "idle" : "not_loaded";
    }
    return "not_loaded";
  }
}
function Jpw(t, e) {
  if (t === void 0) return e === !0 ? "idle" : "not_loaded";
  switch (t) {
    case Io.RUNNING:
    case Io.CREATING:
      return "running";
    case Io.ERROR:
      return "error";
    case Io.FINISHED:
      return "idle";
    case Io.EXPIRED:
      return "expired";
    case Io.UNSPECIFIED:
    default:
      return e === !0 ? "idle" : "not_loaded";
  }
}
function oFi(t) {
  switch (t) {
    case Oh.RUNNING:
    case Oh.WAITING_FOR_BACKGROUND_WORK:
      return "running";
    case Oh.NOT_YET_STARTED:
      return "running";
    case Oh.IDLE:
      return "idle";
    case Oh.ERROR:
      return "error";
    case Oh.EXPIRED:
      return "expired";
    case Oh.ARCHIVED:
      return "archived";
    case Oh.UNSPECIFIED:
      return "not_loaded";
    default:
      return t;
  }
}
var ehv = L({
  "useCloudAgentStatus.js"() {
    "use strict";

    E(), Hu(), Qpe();
  }
});
function emw(t) {
  switch (t) {
    case Mot.NO_CONNECTED_WORKERS:
      return "No self-hosted workers connected";
    case Mot.LABEL_MISMATCH:
      return "No self-hosted worker matches the requested labels";
    case Mot.OWNER_FILTERED:
      return "No selected self-hosted worker belongs to this user";
    case Mot.SHARED_ASSIGNMENT_FILTERED:
      return "No matching self-hosted worker is eligible";
    case Mot.ALL_BUSY:
      return "All matching self-hosted workers are busy";
    case Mot.UNSPECIFIED:
    case void 0:
      return;
    default:
      return t;
  }
}
function tmw(t) {
  if (!Number.isFinite(t) || t < 1e3) return;
  if (t < 6e4) return `${(t / 1e3).toFixed(1)}s`;
  const e = Math.round(t / 1e3),
    n = Math.floor(e / 60),
    i = e % 60;
  return `${n}m ${i}s`;
}
function nmw(t, e, n) {
  if (t === "waitingForWorker" && e === "running") return emw(n?.substates.waitingForWorker.waitReason) ?? WQa(t);
  switch (t) {
    case "hydration":
    case "repoStateLock":
    case "imagePull":
    case "build":
    case "prepare":
    case "verify":
    case "start":
    case "extensionInstall":
    case "snapshot":
    case "postStart":
    case "extensionStart":
    case "waitingForWorker":
    case "completion":
      return e === "running" ? WQa(t) : qwk(t);
    case "installDependencies":
      return e === "running" ? "Installing Cursor dependencies" : "Installed Cursor dependencies";
    case "install":
      return e === "running" ? "Running install script" : "Ran install script";
    case "repositorySetup":
      return e === "running" ? "Preparing repository" : "Prepared repository";
    default:
      return t;
  }
}
function imw(t) {
  return t === "completed" ? "completed" : "running";
}
function thv(t, e, n = !1) {
  if (n) return "completed";
  const i = t.substates[e].status;
  return e === "install" && i === "completed" && t.substates.installDependencies.status !== "completed" ? "running" : imw(i);
}
function rmw(t) {
  return t.phaseOrder.some(e => e === "postStart" || e === "completion" ? !1 : t.substates[e].status !== "completed");
}
function smw(t, e) {
  const n = t.substates[e];
  if (!(n.startedAtMs === void 0 || n.completedAtMs === void 0 || n.completedAtMs <= n.startedAtMs)) return tmw(n.completedAtMs - n.startedAtMs);
}
function omw(t, e) {
  return e !== "installDependencies" && e !== "install" && e !== "postStart" ? [] : dmw(t?.substates[e]);
}
function amw(t) {
  return t === "installDependencies" || t === "postStart";
}
function lmw(t) {
  if (t.isArchived || t.hasStreamedMessagesOnClient === !0 || t.effectiveStatus === "error" || t.effectiveStatus === "expired" || t.effectiveStatus === "archived") return !1;
  const e = (t.startupState?.show ?? !1) || (t.startupState?.phaseOrder.length ?? 0) > 0;
  if (t.hasStartedVm || t.startupState?.status === "completed") return !1;
  if (t.startupState && rmw(t.startupState) || e) return !0;
  switch (t.effectiveStatus) {
    case "running":
    case "not_loaded":
      return !0;
    case "idle":
      return !1;
    default:
      return t.effectiveStatus;
  }
}
function cmw(t) {
  return t.isArchived || t.hasVisibleStartupPhases ? !1 : t.isSettingUpEnvironment;
}
function umw(t) {
  const {
    headers: e,
    kickoffMessageId: n
  } = t;
  let i = n === void 0,
    r = 0;
  for (const s of e) {
    if (!i) if (s.bubbleId === n || s.serverBubbleId === n) i = !0;else continue;
    if (s.type === qr.HUMAN && (r++, r > 1)) return !0;
  }
  return !1;
}
function dmw(t) {
  return t ? t.commands.map(e => {
    const n = e.logs.filter(i => i.data.trim().length > 0).map(i => ({
      id: `phase-command-${e.index}-line-${i.index}`,
      text: i.data,
      kind: i.status === "stdin" ? "command" : i.status
    }));
    return {
      id: `phase-command-${e.index}`,
      lines: n
    };
  }).filter(e => e.lines.length > 0) : [];
}
var hmw = L({
  "cloudAgentEnvironmentStatusUtils.js"() {
    "use strict";

    E(), KIn(), ju(), tZr();
  }
});
function pmw(t) {
  return t === null ? [] : [{
    key: "request-received",
    label: "Request received",
    durationMs: 0
  }, t.timeToPrewarmedPodReceivedMs !== void 0 ? {
    key: "prewarmed-pod-received",
    label: "Received prewarmed pod",
    durationMs: t.timeToPrewarmedPodReceivedMs
  } : void 0, t.timeToStaleSnapshotUsedMs !== void 0 ? {
    key: "stale-snapshot-used",
    label: "Stale snapshot from warm fork",
    durationMs: t.timeToStaleSnapshotUsedMs
  } : void 0, t.timeToPodRequestedMs !== void 0 ? {
    key: "pod-requested",
    label: "Pod requested",
    durationMs: t.timeToPodRequestedMs
  } : void 0, t.timeToPodReadyMs !== void 0 ? {
    key: "pod-ready",
    label: "Pod ready",
    durationMs: t.timeToPodReadyMs
  } : void 0, t.timeToFirstTokenMs !== void 0 ? {
    key: "first-token",
    label: "First token",
    durationMs: t.timeToFirstTokenMs
  } : void 0].filter(n => n !== void 0);
}
var mmw = L({
  "CloudAgentTurnTimings.js"() {
    "use strict";

    E();
  }
});
import { useEffect as fmw, useState as gmw } from "./react-runtime/react/esm-index-production.js";
function nhv(t, e) {
  const [n, i] = gmw(() => e ? t.peekState(e) : void 0);
  return fmw(() => {
    if (!e) {
      i(void 0);
      return;
    }
    const r = t.getState(e);
    i(r.value);
    const s = r.onChange(o => {
      i(o);
    });
    return () => {
      s.dispose(), r.dispose();
    };
  }, [e, t]), n;
}
var vmw = L({
  "useCloudEnvironmentStatusData.react.js"() {
    "use strict";

    E();
  }
});
import { useEffect as ihv, useMemo as aFi, useRef as _mw, useState as vJt } from "./react-runtime/react/esm-index-production.js";
import { jsx as g5, Fragment as rhv, jsxs as FKe } from "./react-runtime/react/esm-jsx-runtime-production.js";
function bmw(t) {
  const {
      runtime: e,
      bcId: n
    } = t,
    r = e.composerDataHandle().data,
    s = r.fullConversationHeadersOnly,
    o = r.conversationMap,
    a = r.createdFromBackgroundAgent?.kickoffMessageId,
    l = (() => {
      let h = !1,
        p = !1;
      ZRn(s);
      const f = ws(() => s.slice());
      for (const g of f) {
        const _ = o[g.bubbleId];
        if (!(_?.type !== qr.AI || !(_.requestId === n || _.bcId === n)) && (!h && (_.text !== void 0 && _.text.trim().length > 0 || _.thinking?.text !== void 0 && _.thinking.text.trim().length > 0 || _.capabilityType !== void 0) && (h = !0), !p && _.errorDetails !== void 0 && (p = !0), h && p)) break;
      }
      return {
        hasStreamed: h,
        hasErrorDetails: p,
        firstToken: DRf(s, g => o[g]),
        multipleTurns: umw({
          headers: f,
          kickoffMessageId: a
        })
      };
    })(),
    u = e.backgroundComposerData() ?? e.backgroundComposerDataService.data.backgroundComposers.find(h => h.bcId === n),
    d = Pgl(s);
  return {
    isPreparingRequest: r.cloudAgentStartPhase === "preparing-request",
    isLoadingConversation: r.isLoadingBackgroundConversationFromState === !0,
    createdAtMs: new Date(r.createdAt).getTime(),
    firstTokenStreamed: l.firstToken,
    hasAgentOutput: d !== void 0,
    firstAgentOutputAtMs: d?.startedAtMs,
    hasMultipleClientHumanTurns: l.multipleTurns,
    hasStreamedMessagesOnClient: l.hasStreamed,
    hasErrorDetailsOnBubble: l.hasErrorDetails,
    detailedBc: u
  };
}
function ymw(t) {
  const {
      summary: e
    } = t,
    [n, i] = vJt(!1),
    r = pmw(e),
    s = Math.max(e?.totalDurationMs ?? 0, 1e4);
  return g5("div", {
    className: "composer-cloud-agent-turn-timings",
    children: g5(PIi, {
      onToggle: () => i(o => !o),
      open: n,
      title: g5("span", {
        children: "Timeline [internal]"
      }),
      children: r.length === 0 ? g5("div", {
        className: "composer-cloud-agent-turn-timings__loading",
        children: "\u2026"
      }) : FKe("div", {
        className: "composer-cloud-agent-turn-timings__content",
        children: [g5("div", {
          className: "composer-cloud-agent-turn-timings__bar",
          children: r.map((o, a) => {
            const l = r[a - 1],
              c = l === void 0 ? 0 : l.durationMs / s * 100,
              u = o.durationMs / s * 100;
            return g5("div", {
              className: "composer-cloud-agent-turn-timings__bar-segment",
              "data-has-left-separator": c > 0 ? "true" : "false",
              "data-metric": o.key,
              style: {
                left: `${c}%`,
                width: `${Math.max(u - c, 0)}%`
              }
            }, o.key);
          })
        }), g5("div", {
          className: "composer-cloud-agent-turn-timings__metrics",
          children: r.map((o, a) => {
            const l = r[a - 1],
              c = l === void 0 ? 0 : Math.max(0, o.durationMs - l.durationMs);
            return FKe("div", {
              className: "composer-cloud-agent-turn-timings__metric",
              children: [a !== 0 && g5("div", {
                className: "composer-cloud-agent-turn-timings__marker",
                "data-metric": o.key
              }), FKe("div", {
                className: "composer-cloud-agent-turn-timings__metric-text",
                children: [g5("div", {
                  className: "composer-cloud-agent-turn-timings__label",
                  children: o.label
                }), FKe("div", {
                  className: "composer-cloud-agent-turn-timings__time",
                  children: [x1k(o.durationMs), a !== 0 && FKe(rhv, {
                    children: [" ", "(+", I1k(c), ")"]
                  })]
                })]
              })]
            }, o.key);
          })
        })]
      })
    })
  });
}
function Smw(t) {
  const {
      copyText: e,
      durationLabel: n,
      isOpen: i,
      label: r,
      nestedCommands: s,
      onToggle: o,
      stderrSameColorAsStdout: a
    } = t,
    l = FKe("span", {
      className: "flex min-w-0 items-center gap-1 text-foreground/70",
      children: [g5("span", {
        className: "min-w-0 wrap-break-word",
        children: r
      }), n !== void 0 && FKe("span", {
        className: "text-foreground/55",
        children: ["for ", n]
      })]
    });
  return g5("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--ui-collapsible-content-gap, 4px)"
    },
    children: s.length > 0 ? g5(PIi, {
      onToggle: o,
      open: i,
      title: l,
      children: g5(dFa, {
        commands: s,
        copyText: e,
        stderrSameColorAsStdout: a
      })
    }) : l
  });
}
function kmw(t) {
  const {
      bcId: e,
      internalTimings: n,
      runtime: i,
      snapshot: r
    } = t,
    o = nhv(i.cloudEnvironmentLogService, e)?.startupLoadingState,
    a = aFi(() => i.cloudAgentStorageService.getCloudAgentStateProperty({
      bcId: e,
      composerId: i.composerDataHandle().composerId
    }), [e, i]),
    l = YO(a),
    [c, u] = vJt("not_loaded"),
    d = l !== "not_loaded" ? l.numTurns > 0 : c;
  d !== c && u(d);
  const h = aFi(() => i.cloudAgentStorageService.getMetadataProperty(e), [e, i]),
    p = YO(h),
    f = r.detailedBc,
    g = i.backgroundComposerData() !== void 0 ? Jpw(i.backgroundComposerData()?.status, d) : Jdv({
      bcId: e,
      workflowStatus: p === "not_loaded" ? "not_loaded" : p.workflowStatus,
      serverStatus: f?.status,
      hasStreamedMessages: !1,
      hasConversation: d
    }),
    [_, b] = vJt(void 0),
    [y, S] = vJt({}),
    [k, w] = vJt({}),
    [T, I] = vJt(e);
  T !== e && (I(e), b(void 0), S({}), w({})), ihv(() => {
    o && w(te => {
      let ie;
      for (const re of o.phaseOrder) te[re] !== !0 && thv(o, re) === "completed" && (ie ??= {
        ...te
      }, ie[re] = !0);
      return ie ?? te;
    });
  }, [o]);
  const A = g === "archived" || f?.isArchived === !0,
    P = f?.hasStartedVm === !0 && (f.status === Io.RUNNING || f.status === Io.CREATING) && o?.substates.completion.startupCompleted !== !0,
    M = lmw({
      effectiveStatus: g,
      hasStartedVm: f?.hasStartedVm === !0,
      isArchived: A,
      startupState: o
    }),
    N = aFi(() => {
      if (!o) return [];
      let te = o.phaseOrder.filter((ie, re) => ie === "postStart" ? !1 : ie !== "completion" ? !0 : M && re === o.phaseOrder.length - 1);
      return te.length === 0 && o.phaseOrder.at(-1) === "completion" && (te = ["completion"]), te;
    }, [o, M]),
    O = te => o === void 0 ? "running" : thv(o, te, k[te] === !0),
    U = o !== void 0 && N.some(te => O(te) === "running"),
    j = P ? !0 : r.hasMultipleClientHumanTurns ? !1 : M || U ? !0 : g === "running" && N.length === 0 && o?.show !== !0 && !r.hasStreamedMessagesOnClient && d !== !0,
    $ = cmw({
      isArchived: A,
      isSettingUpEnvironment: j,
      hasVisibleStartupPhases: N.length > 0
    }),
    H = N.length > 0 || $ || n !== void 0,
    W = A ? "Archived" : g === "error" ? "Errored" : g === "expired" ? "Expired" : r.isPreparingRequest ? "Preparing request" : j ? "Setting up environment" : "Environment ready",
    z = f === void 0 && !r.isLoadingConversation && !r.hasStreamedMessagesOnClient && Date.now() - r.createdAtMs < shv * 1e3,
    K = z && !M,
    G = r.isLoadingConversation && !A && !M && g !== "running" && g !== "not_loaded",
    Y = A || r.hasErrorDetailsOnBubble ? !1 : z || $ ? !0 : M && o?.show === !0,
    Q = _ ?? Y,
    X = te => {
      S(ie => ({
        ...ie,
        [te]: !(ie[te] ?? !1)
      }));
    },
    ee = te => {
      i.clipboardService.writeText(te);
    };
  return FKe(rhv, {
    children: [K && g5(C8r, {
      message: "Starting up environment"
    }), FKe("div", {
      children: [g5(PIi, {
        loading: r.isPreparingRequest || j,
        onToggle: () => b(!Q),
        open: Q && H,
        showChevron: H,
        title: W,
        children: FKe("div", {
          style: {
            display: "flex",
            flexDirection: "column",
            gap: "var(--ui-collapsible-content-gap, 4px)",
            fontSize: "var(--conversation-font-size, 13px)",
            lineHeight: H7r.lineHeight
          },
          children: [n, N.map(te => g5(Smw, {
            copyText: ee,
            durationLabel: o === void 0 ? void 0 : smw(o, te),
            isOpen: y[te] ?? !1,
            label: nmw(te, O(te), o),
            nestedCommands: omw(o, te),
            onToggle: () => X(te),
            stderrSameColorAsStdout: amw(te)
          }, te)), $ && g5("div", {
            style: {
              display: "flex",
              alignItems: "center"
            },
            children: g5("span", {
              className: "make-shine",
              style: {
                color: "var(--vscode-foreground)",
                opacity: .8
              },
              children: "Waiting for environment\u2026"
            })
          })]
        })
      }), G && g5("div", {
        children: g5("span", {
          className: "make-shine",
          style: {
            fontSize: "12px",
            color: "var(--vscode-foreground)",
            opacity: .8
          },
          children: "Loading conversation"
        })
      })]
    })]
  });
}
function wmw(t) {
  const {
      bcId: e,
      internalTimings: n,
      runtime: i,
      snapshot: r
    } = t,
    s = nhv(i.cloudEnvironmentLogService, e),
    o = i.backgroundComposerData() ?? r.detailedBc,
    a = o?.status,
    l = o?.isKilled,
    c = o?.usePrivateWorker,
    u = o?.createdAt,
    {
      hasAgentOutput: d,
      firstAgentOutputAtMs: h
    } = r,
    p = aFi(() => zjl(s, qjl({
      status: a,
      isKilled: l,
      usePrivateWorker: c,
      runCreatedAtMs: u,
      hasAgentOutput: d,
      firstAgentOutputAtMs: h
    })), [s, a, l, c, u, d, h]),
    [f, g] = vJt(!1);
  r.firstTokenStreamed && !f && g(!0);
  const _ = f || r.firstTokenStreamed,
    b = {
      isKilled: o?.isKilled === !0,
      status: o?.status,
      hasStartedVm: o?.hasStartedVm === !0 && !p.isAwaitingPrivateWorkerOutput,
      waterfallComplete: p.isComplete
    },
    y = Gdv(b),
    S = Kdv(b),
    k = !r.isLoadingConversation && !_ && !r.hasAgentOutput,
    w = Qpw({
      bcId: e,
      isSetupSettled: y,
      isSetupStatusKnown: S,
      warningMayStillChange: k,
      source: i.usedEnvironmentSource
    }),
    T = i.openerService === void 0 ? void 0 : w.environmentLine,
    I = w.startupWarnings.map((P, M) => ({
      key: `startup-warning:${M}`,
      message: P
    })),
    A = {
      overallStatus: p.overallStatus,
      headerLabel: p.headerLabel,
      hasContent: p.hasContent,
      totalWarningCount: p.totalWarningCount,
      totalDurationLabel: p.totalDurationLabel,
      buckets: p.buckets.map(P => ({
        spanId: P.spanId,
        label: P.label,
        status: P.status,
        warnings: P.warnings.map((M, N) => ({
          key: `${P.spanId}:warning:${N}`,
          message: M.message
        })),
        error: P.error === void 0 ? void 0 : {
          key: `${P.spanId}:error`,
          message: P.error.message
        },
        showDuration: P.showDuration,
        durationLabel: P.durationLabel,
        commands: cZg(s, P),
        initiallyOpen: p.expandedSpanIds.includes(P.spanId),
        isActive: P.spanId === p.activeBucketSpanId
      }))
    };
  return g5(v4k, {
    copyText: P => {
      i.clipboardService.writeText(P);
    },
    environmentLine: T,
    internalTimings: n,
    isPreparingRequest: r.isPreparingRequest,
    isVmReady: y,
    onOpenExternal: P => {
      i.openerService?.open(P, {
        openExternal: !0
      });
    },
    startupWarnings: I,
    view: A
  });
}
function Cmw(t) {
  const {
      invalidation: e,
      resolvedBcId: n,
      rowId: i,
      runtime: r,
      turnNumber: s
    } = t,
    o = aFi(() => ({
      runtime: r,
      bcId: n
    }), [n, r]),
    a = O2(o, bmw),
    l = _mw(null);
  ihv(() => {
    const d = l.current;
    if (d === null) return;
    const h = Qr(d);
    let p;
    const f = new h.ResizeObserver(g => {
      const _ = g[0];
      if (_ === void 0) return;
      const b = _.borderBoxSize[0]?.blockSize ?? _.target.getBoundingClientRect().height;
      if (Number.isFinite(b)) {
        if (p === void 0) {
          p = b;
          return;
        }
        Math.abs(b - p) <= 1 || (p = b, e.invalidateRow(i, "hydration"));
      }
    });
    return f.observe(d), () => {
      f.disconnect();
    };
  }, [e, i]);
  const u = r.isCloudAgentTimingsVisible() ? g5(ymw, {
    summary: r.cloudAgentTimingSummaryByTurnNumber().get(s) ?? null
  }) : void 0;
  return g5("div", {
    className: "composer-react-transcript-status-muted-outer",
    ref: l,
    children: g5("div", {
      className: "composer-react-transcript-status-muted-inner",
      children: g5(y4k, {
        children: r.isGlass ? g5(wmw, {
          bcId: n,
          internalTimings: u,
          runtime: r,
          snapshot: a
        }) : g5(kmw, {
          bcId: n,
          internalTimings: u,
          runtime: r,
          snapshot: a
        })
      })
    })
  });
}
var shv,
  Tmw = L({
    "ComposerCloudEnvironmentStatusRow.react.js"() {
      "use strict";

      E(), lp(), Rt(), _i(), qn(), ju(), zo(), Hu(), Wut(), p5(), Vjl(), Zpw(), sAs(), ehv(), hmw(), e7(), mmw(), vmw(), shv = 30;
    }
  });
function Emw(t) {
  switch (t) {
    case Io.CREATING:
      return "creating";
    case Io.RUNNING:
      return "running";
    case Io.ERROR:
      return "error";
    default:
      return;
  }
}
function Imw(t) {
  const {
      runtime: e
    } = t,
    n = () => t.enabled() ? t.resolvedBcId() : void 0,
    [i, r] = Yt(void 0);
  jn(() => {
    const O = n();
    if (O === void 0) {
      r(void 0);
      return;
    }
    const U = e.cloudEnvironmentLogService.getState(O);
    r({
      bcId: O,
      state: U.value
    });
    const j = U.onChange($ => r({
      bcId: O,
      state: $
    }));
    Zn(() => {
      j.dispose(), U.dispose();
    });
  });
  const s = vt(() => {
      const O = n();
      return O === void 0 ? void 0 : e.cloudAgentStorageService.getMetadataProperty(O);
    }),
    [o, a] = Yt(0);
  jn(() => {
    const O = s();
    if (O === void 0) return;
    const U = O.event(() => a(j => j + 1));
    Zn(() => U.dispose());
  });
  const l = vt(() => (o(), s()?.nonReactive() ?? "not_loaded")),
    c = vt(() => {
      const O = n();
      if (O !== void 0) return e.backgroundComposerData() ?? e.backgroundComposerDataService.data.backgroundComposers.find(U => U.bcId === O);
    }),
    u = vt(() => n() === void 0 ? void 0 : Pgl(e.composerDataHandle().data.fullConversationHeadersOnly)),
    d = vt(() => {
      const O = n(),
        U = i(),
        j = O === void 0 ? void 0 : U !== void 0 && U.bcId === O ? U.state : e.cloudEnvironmentLogService.peekState(O),
        $ = c(),
        H = u();
      return zjl(j, qjl({
        status: $?.status,
        isKilled: $?.isKilled,
        usePrivateWorker: $?.usePrivateWorker,
        runCreatedAtMs: $?.createdAt,
        hasAgentOutput: H !== void 0,
        firstAgentOutputAtMs: H?.startedAtMs
      }));
    });
  let h,
    p = !1;
  const f = vt(() => {
      const O = n();
      if (O !== h && (h = O, p = !1), O === void 0) return !1;
      if (!p) {
        const U = e.composerDataHandle().data;
        p = DRf(U.fullConversationHeadersOnly, j => U.conversationMap[j]);
      }
      return p;
    }),
    g = vt(() => e.composerDataHandle().data.isLoadingBackgroundConversationFromState !== !0 && !f() && u() === void 0),
    _ = vt(() => {
      const O = c(),
        U = d();
      return {
        isKilled: O?.isKilled === !0,
        status: O?.status,
        hasStartedVm: O?.hasStartedVm === !0 && !U.isAwaitingPrivateWorkerOutput,
        waterfallComplete: U.isComplete
      };
    }),
    b = vt(() => Gdv(_())),
    y = vt(() => Kdv(_())),
    [S, k] = Yt(void 0),
    w = vt(() => {
      const O = S();
      return O !== void 0 && O.bcId === n() ? O : void 0;
    }),
    T = vt(() => w()?.environmentLine === !0),
    I = vt(() => w()?.startupWarnings === !0),
    A = e.usedEnvironmentSource,
    P = e.openerService !== void 0;
  if (A !== void 0) {
    const [O, U] = Yt(0);
    let j,
      $ = !1,
      H;
    jn(() => {
      const W = n();
      if (O(), W !== j && (j = W, $ = !1, H = void 0), W === void 0) return;
      const z = b(),
        K = y(),
        G = g();
      K && !z ? ($ = !0, H = void 0) : z && $ && (H ??= Date.now());
      let Y = !1,
        Q;
      Vdv({
        loader: A.loader,
        bcId: W,
        warningMayStillChange: G
      }).then(X => {
        Y || (k({
          bcId: W,
          environmentLine: P && $dv({
            websiteUrl: A.websiteUrl,
            fields: X
          }) !== void 0,
          startupWarnings: Wdv(X).length > 0
        }), AVl({
          fields: X,
          isSetupSettled: z,
          isSetupStatusKnown: K,
          setupSettledAtMs: H,
          warningMayStillChange: G
        }) && (Q = Ut.setTimeout(() => U(ee => ee + 1), ohv)));
      }), Zn(() => {
        Y = !0, Q !== void 0 && Ut.clearTimeout(Q);
      });
    });
  }
  let M,
    N = !1;
  return vt(() => {
    const O = n();
    if (O !== M && (M = O, N = !1), O === void 0) return !1;
    const U = f(),
      j = c()?.status,
      $ = l(),
      H = Jdv({
        bcId: O,
        workflowStatus: $ === "not_loaded" ? "not_loaded" : $.workflowStatus,
        serverStatus: j,
        hasStreamedMessages: U,
        hasConversation: void 0
      }),
      W = d().hasContent;
    return N = evp(N, {
      status: H,
      serverStatus: Emw(j),
      firstTokenStreamed: U,
      hasWaterfallContent: W,
      isVmReady: b()
    }), tvp({
      isPreparingRequest: e.composerDataHandle().data.cloudAgentStartPhase === "preparing-request",
      hasWaterfallContent: W,
      isStartingUp: N,
      hasInternalTimings: e.isCloudAgentTimingsVisible(),
      hasEnvironmentLine: T(),
      hasStartupWarnings: I()
    });
  });
}
var ohv,
  xmw = L({
    "cloudEnvironmentStatusRowVisibility.js"() {
      "use strict";

      E(), Rt(), _i(), Ns(), Hu(), Vjl(), sAs(), e7(), ehv(), ohv = 2e3;
    }
  });
function Amw(t) {
  const {
    services: e
  } = t;
  return {
    composerDataHandle: t.composerDataHandle,
    cloudEnvironmentLogService: e.cloudEnvironmentLogService,
    cloudAgentStorageService: e.cloudAgentStorageService,
    backgroundComposerDataService: e.backgroundComposerDataService,
    clipboardService: e.clipboardService,
    openerService: e.openerService,
    usedEnvironmentSource: {
      websiteUrl: e.cursorCredsService.getWebsiteUrl(),
      loader: zpw({
        getCachedDetails: (n, i) => e.backgroundComposerCachedDetailsStorageService.getCachedDetails(n, i),
        getLiveDetails: n => e.backgroundComposerService.getBackgroundComposerInfo(n)
      })
    },
    isGlass: e.workbenchEnvironmentService.isGlass === !0,
    backgroundComposerData: t.backgroundComposerData,
    isCloudAgentTimingsVisible: t.isCloudAgentTimingsVisible,
    cloudAgentTimingSummaryByTurnNumber: t.cloudAgentTimingSummaryByTurnNumber
  };
}
var Rmw = L({
  "createComposerCloudEnvironmentStatusRuntime.js"() {
    "use strict";

    E(), sAs();
  }
});
import { useEffect as Pmw, useMemo as Mmw, useState as Dmw } from "./react-runtime/react/esm-index-production.js";
import { jsx as Nmw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Lmw({
  artifactCacheService: t,
  ...e
}) {
  const {
      bcId: n,
      images: i
    } = e,
    [r, s] = Dmw(new Map());
  Pmw(() => {
    if (n === void 0) return;
    let a = !1;
    const l = [],
      c = (u, d) => {
        s(h => {
          if (h.get(u) === d) return h;
          const p = new Map(h);
          return p.set(u, d), p;
        });
      };
    for (const u of i) {
      const d = u.path;
      d && t.resolveArtifactUrl(n, d).then(h => {
        a || (c(d, h.url), l.push(h.onDidChange(p => c(d, p))));
      }).catch(() => {});
    }
    return () => {
      a = !0;
      for (const u of l) u.dispose();
    };
  }, [t, n, i]);
  const o = Mmw(() => i.map(a => {
    const l = a.path ? r.get(a.path) : void 0;
    return l && l !== a.src ? {
      ...a,
      src: l
    } : a;
  }), [i, r]);
  return Nmw(JMg, {
    ...e,
    images: o
  });
}
function Omw(t, e) {
  const n = st.file(t.path);
  return {
    src: `${Gp.uriToBrowserUri(n).toString()}?t=${t.loadedAt}`,
    alt: `Attached image ${e + 1}`,
    path: t.path
  };
}
function RVl(t) {
  if (t.images.length === 0) return;
  const n = t.portalElement.ownerDocument.createElement("div");
  t.portalElement.appendChild(n);
  const {
      instantiationService: i
    } = t,
    {
      artifactCacheService: r,
      isGlass: s,
      services: o
    } = i.invokeFunction(h => ({
      artifactCacheService: h.get(Zqe),
      isGlass: h.get(cs).isGlass === !0,
      services: {
        adminSettingsService: h.get(fb),
        aiService: h.get(Ql),
        clipboardService: h.get(Wf),
        cursorAuthenticationService: h.get(ts),
        cursorCredsService: h.get(Fv),
        fileDialogService: h.get(Zy),
        fileService: h.get(Vr),
        notificationService: h.get($r),
        storageService: h.get(yi)
      }
    }));
  let a,
    l,
    c = !1;
  const u = () => {
      c || (c = !0, l !== void 0 && (clearTimeout(l), l = void 0), a?.dispose(), n.remove());
    },
    d = () => {
      l !== void 0 || c || (l = setTimeout(() => {
        l = void 0, u();
      }, 100));
    };
  return a = R3n(Lmw, {
    artifactCacheService: r,
    bcId: t.bcId,
    images: t.images,
    initialIndex: t.initialIndex,
    isOpen: !0,
    onAddToChat: s ? h => {
      oRt({
        kind: "image",
        image: h
      }, i).catch(Sr);
    } : void 0,
    onClose: d,
    services: o
  }, n), {
    dispose: u
  };
}
function Fmw(t) {
  return RVl({
    ...t,
    images: t.images.map(Omw)
  });
}
var PVl = L({
  "openMultiImageViewerModal.react.js"() {
    "use strict";

    E(), bi(), Yi(), Sn(), M_(), _d(), fs(), Gs(), er(), wat(), jc(), s_(), Jy(), Rs(), ao(), P3n(), RLn(), eDg();
  }
});
async function Bmw(t, e) {
  const n = e.richText ? ZLp(e.richText) : null;
  n && c6a(e.plainText, n), await t.writeText(e.plainText);
}
var Umw = L({
  "composerPromptClipboard.js"() {
    "use strict";

    E(), Rt();
  }
});
function ahv(t) {
  const e = t.composer.conversationMap[t.bubbleId];
  return e?.requestId ? e.requestId : t.isLastHumanMessage ? t.composer.latestChatGenerationUUID ?? t.composer.chatGenerationUUID ?? t.composer.createdFromBackgroundAgent?.bcId : t.composer.createdFromBackgroundAgent?.bcId;
}
function jmw(t) {
  const e = {
      plainText: t.promptText,
      richText: t.promptRichText
    },
    n = t.selectedText ? [{
      id: "copySelection",
      label: "Copy",
      onSelect: () => {
        t.clipboardService.writeText(t.selectedText);
      }
    }] : [];
  return DZt({
    addToChat: t.addToChat,
    copy: [...n, {
      id: "composer.standalone.copyPrompt",
      label: "Copy Prompt",
      onSelect: () => {
        Bmw(t.clipboardService, e);
      }
    }, {
      id: "composer.standalone.copyRequestId",
      label: "Copy Request ID",
      onSelect: () => {
        if (t.requestId === void 0) {
          t.notificationService.notify({
            message: "No request ID found",
            severity: ii.Info
          });
          return;
        }
        t.clipboardService.writeText(t.requestId), t.notificationService.notify({
          message: "Request ID copied to clipboard",
          severity: ii.Info
        });
      }
    }]
  });
}
var $mw = L({
  "composerHumanMessageContextMenu.js"() {
    "use strict";

    E(), Gs(), bLn(), Umw();
  }
});
function lhv(t) {
  return t.diff?.fileContentsOmitted === !0 ? !0 : (t.submoduleDiffs ?? []).some(e => !e.errored && e.diff?.fileContentsOmitted === !0);
}
var oAs,
  aAs,
  lAs,
  lFi = L({
    "cloudAgentDiffContentsOmitted.js"() {
      "use strict";

      E(), oAs = "Diff too large to display", aAs = "It has too many files, or some files are too large", lAs = `${oAs}. ${aAs}.`;
    }
  });
function MVl(t) {
  const e = Hmw(t.cacheKey),
    [n, i] = Yt(e.hasValue ? e.value : t.defaultValue),
    [r, s] = Yt(!e.isInitialized),
    o = async () => {
      try {
        const a = await t.fetchValue();
        e.value = a, e.hasValue = !0, i(() => a);
      } catch (a) {
        console.error("useCachedAsyncValue fetch error:", a), e.value = t.defaultValue, e.hasValue = !0, i(() => t.defaultValue);
      } finally {
        e.isInitialized = !0, s(!1);
      }
    };
  return tu(() => {
    if (o(), t.onInvalidate) {
      const a = t.onInvalidate();
      a && Zn(() => {
        a.dispose();
      });
    }
  }), {
    value: n,
    isLoading: r,
    refetch: o
  };
}
function Hmw(t) {
  return cAs.has(t) || cAs.set(t, {
    value: void 0,
    hasValue: !1,
    isInitialized: !1
  }), cAs.get(t);
}
var cAs,
  DVl = L({
    "useCachedAsyncValue.js"() {
      "use strict";

      E(), _i(), cAs = new Map();
    }
  });
function Wmw(t) {
  return t ? "Commit is unavailable until there are reviewable changes" : "Install Git to enable committing from Review Changes";
}
async function Gmw(t) {
  return (await t.isGithubRepo()) ? !0 : ube(await t.getGitUpstreamURL());
}
async function chv(t, e) {
  try {
    return (await t.executeGitCommand(e, ["rev-parse", "--verify", "--quiet", "HEAD"], {
      caller: "ReviewChangesCommitButton.readHeadRevision",
      retry: !1
    })).trim() || void 0;
  } catch {
    return;
  }
}
function qmw({
  headBefore: t,
  headAfter: e
}) {
  return e !== void 0 && e !== t;
}
var uhv = L({
  "reviewChangesCommitButtonUtils.js"() {
    "use strict";

    E(), zo();
  }
});
function zmw(t) {
  const {
    value: e,
    isLoading: n
  } = MVl({
    cacheKey: "git:canCreatePullRequest",
    fetchValue: async () => (t.hasGitContextProvider() || (await t.waitForGitContextProvider()), Gmw(t)),
    defaultValue: !1
  });
  return {
    canCreatePullRequest: e,
    isLoading: n
  };
}
var Vmw = L({
  "useCachedCanCreatePullRequest.js"() {
    "use strict";

    E(), DVl(), uhv();
  }
});