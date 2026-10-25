function a3T(t) {
  if (t.kind === "unavailable") return null;
  const e = t.activeCanvasPath;
  if (!e) return null;
  const n = pSt(e),
    i = t.createdCanvasesByKey.get(n);
  return {
    id: n,
    value: i ?? {
      canvasPath: e,
      sourceResource: void 0
    },
    eligible: i !== void 0
  };
}
function l3T(t) {
  const e = s3T(13),
    {
      agentReference: n,
      canAutoOpen: i,
      tabPersistenceService: r
    } = t,
    s = O2(n?.composerDataHandle, o3T),
    o = n?.header.id,
    a = n?.header.source === "cloud";
  let l;
  e[0] !== o || e[1] !== a || e[2] !== r ? (l = _ => {
    r?.createCanvasTab({
      canvasPath: _.canvasPath,
      ownerAgentId: o,
      ...(a && o !== void 0 ? {
        sourceAgentId: o,
        sourceResource: _.sourceResource
      } : {}),
      openTrigger: "automatic"
    });
  }, e[0] = o, e[1] = a, e[2] = r, e[3] = l) : l = e[3];
  const c = l,
    u = n?.composerDataHandle,
    d = s.kind === "ready",
    h = s.kind === "ready" ? s.initialArtifactIds : Cj_;
  let p;
  e[4] !== s ? (p = a3T(s), e[4] = s, e[5] = p) : p = e[5];
  const f = i && r !== void 0;
  let g;
  e[6] !== c || e[7] !== u || e[8] !== d || e[9] !== h || e[10] !== p || e[11] !== f ? (g = {
    consumer: wj_,
    owner: u,
    isReady: d,
    initialArtifactIds: h,
    artifact: p,
    canOpen: f,
    openArtifact: c
  }, e[6] = c, e[7] = u, e[8] = d, e[9] = h, e[10] = p, e[11] = f, e[12] = g) : g = e[12], Sj_(g);
}
var wj_,
  Cj_,
  c3T = L({
    "use-auto-open-created-canvas.react.js"() {
      "use strict";

      E(), ID(), FHe(), kj_(), zf(), wj_ = bj_(), Cj_ = [];
    }
  });
function u3T(t) {
  const e = {};
  for (const n of (t ?? "").split(`
`).slice(1)) {
    const i = n.indexOf(": ");
    i > 0 && (e[n.slice(0, i)] = n.slice(i + 2).trim());
  }
  return e;
}
function d3T(t) {
  const e = t?.split(" \u2192 ");
  return e !== void 0 && e.length === 2 && e[0] && e[1] ? {
    headBranch: e[0],
    baseBranch: e[1]
  } : void 0;
}
function h3T(t) {
  const e = Number(t?.replace(/^#/, ""));
  return Number.isInteger(e) && e > 0 ? e : void 0;
}
function VPc(t, e, n = "https://cursor.com") {
  const i = t.pullRequest,
    r = u3T(e),
    s = d3T(r.Branches);
  if (i !== void 0) return {
    resolved: !0,
    title: i.title,
    repository: i.repository,
    number: i.number,
    headBranch: i.headRef ?? s?.headBranch,
    baseBranch: i.baseRef ?? s?.baseBranch,
    headSha: r.Head,
    mergeMethod: i.mergeMethod ?? r["Merge method"],
    url: i.url ?? r.Link,
    summary: i.summary,
    author: i.author,
    additions: i.additions,
    deletions: i.deletions,
    changedFiles: i.changedFiles,
    files: i.files
  };
  const o = r.Repository,
    a = h3T(r["Pull request"]);
  return {
    resolved: !1,
    title: r.Title,
    repository: o ?? r.Target ?? t.target,
    number: a,
    headBranch: s?.headBranch,
    baseBranch: s?.baseBranch,
    headSha: r.Head,
    mergeMethod: r["Merge method"],
    url: r.Link ?? (o !== void 0 && a !== void 0 ? `${n}/codebase/${o}/pull/${a}` : void 0),
    summary: void 0,
    author: void 0,
    additions: void 0,
    deletions: void 0,
    changedFiles: void 0,
    files: []
  };
}
function p3T(t) {
  switch (t) {
    case "squash":
      return "Squash merge";
    case "merge commit":
      return "Merge commit";
    case void 0:
      return;
    default:
      return t.charAt(0).toUpperCase() + t.slice(1);
  }
}
function m3T(t) {
  return t.repository !== void 0 && t.number !== void 0 ? `${t.repository}#${t.number}` : t.repository ?? (t.number === void 0 ? void 0 : `#${t.number}`);
}
function f3T(t, e) {
  const n = VPc(t, e),
    i = [];
  return n.title !== void 0 && i.push("Title:"), n.repository !== void 0 && i.push("Repository:", "Target:"), n.number !== void 0 && i.push("Pull request:"), n.resolved && n.headBranch !== void 0 && n.baseBranch !== void 0 && i.push("Branches:"), n.headSha !== void 0 && i.push("Head:"), n.mergeMethod !== void 0 && i.push("Merge method:"), n.url !== void 0 && i.push("Link:"), i;
}
function Tj_(t, e) {
  if (t.kind !== "origin_contents_write") return e;
  const i = e.split(`
`).slice(1),
    r = f3T(t, e),
    s = i.filter(o => !r.some(a => o.startsWith(a))).join(`
`);
  return s.length > 0 ? s : i.length === 0 ? e : "";
}
function g3T(t, e) {
  if (Tj_(t, e).length > 0) return !0;
  const n = VPc(t, e);
  return n.resolved || n.title !== void 0 || n.repository !== void 0 && n.number !== void 0 ? !0 : t.kind !== "origin_contents_write" ? !1 : e.split(`
`).slice(1).length > 0;
}
function v3T(t) {
  const e = Ts.from(t);
  return {
    kind: "error",
    message: e.code === tr.PermissionDenied ? "the server did not return this approval; it may have been decided elsewhere" : e.rawMessage || String(t)
  };
}
var KPc = L({
  "cloud-agent-approval-facts.js"() {
    "use strict";

    E(), Gd();
  }
});
import { useCallback as YPc, useEffect as Ej_, useRef as o$s, useState as XPc, useSyncExternalStore as _3T } from "./react-runtime/react/esm-index-production.js";
function b3T(t, e) {
  const n = YPc(y => {
      if (e === void 0) return () => {};
      const S = t.onDidChangeCloudAgentApprovals(k => {
        k.agentId === e && y();
      });
      return () => S.dispose();
    }, [e, t]),
    i = YPc(() => {
      if (e === void 0) return QPc;
      const y = t.getPendingCloudAgentApprovals(e);
      return y.length === 0 ? QPc : y;
    }, [e, t]),
    r = _3T(n, i, i),
    [s, o] = XPc({
      agentId: e,
      byId: a$s
    }),
    a = s.agentId === e ? s.byId : a$s,
    l = o$s(new Set()),
    c = o$s(new Map()),
    u = o$s(new Map()),
    d = o$s(e);
  Ej_(() => {
    d.current = e;
  }, [e]);
  const [h, p] = XPc(null),
    [f, g] = XPc(0),
    _ = Mye(ZPc);
  Ej_(() => {
    const y = l.current,
      S = Date.now();
    let k;
    for (const T of r) {
      const I = `${e}:${T.approvalId}`,
        A = a[T.approvalId];
      if (A?.kind !== "loaded") {
        if (A?.kind === "error") {
          const P = c.current.get(I) ?? 0;
          if (P >= xj_) continue;
          const M = u.current.get(I) ?? 0,
            N = Math.min(ZPc * 2 ** Math.max(0, P - 1), Ij_),
            O = M + N;
          if (S < O) {
            k = Math.min(k ?? O, O);
            continue;
          }
        }
        y.has(I) || (y.add(I), t.fetchCloudAgentApproval({
          approvalId: T.approvalId
        }).then(P => ({
          kind: "loaded",
          summary: P.summary,
          approval: P.approval
        }), v3T).then(P => {
          if (y.delete(I), d.current === e) {
            if (P.kind === "error") {
              const M = (c.current.get(I) ?? 0) + 1;
              c.current.set(I, M), u.current.set(I, Date.now());
            } else c.current.delete(I), u.current.delete(I);
            o(M => {
              const N = M.agentId === e ? M.byId : a$s;
              return {
                agentId: e,
                byId: {
                  ...N,
                  [T.approvalId]: P
                }
              };
            });
          }
        }));
      }
    }
    if (k === void 0) {
      _.cancel();
      return;
    }
    const w = Math.max(0, k - Date.now());
    return _.trigger(() => {
      g(T => T + 1);
    }, w), () => {
      _.cancel();
    };
  }, [e, t, r, a, _, f]);
  const b = YPc(async (y, S) => {
    if (e === void 0) return "no_agent";
    p(y);
    try {
      return (await t.resolveCloudAgentApproval({
        agentId: e,
        approvalId: y,
        decision: S
      })) ? "accepted" : "already_decided";
    } finally {
      p(k => k === y ? null : k);
    }
  }, [e, t]);
  return {
    approvals: r,
    detailsById: a,
    resolvingApprovalId: h,
    resolve: b
  };
}
var QPc,
  a$s,
  ZPc,
  Ij_,
  xj_,
  y3T = L({
    "use-cloud-agent-approvals.react.js"() {
      "use strict";

      E(), KPc(), YTe(), QPc = [], a$s = {}, ZPc = 2e3, Ij_ = 6e4, xj_ = 8;
    }
  });
import { c as S3T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as k3T } from "./react-runtime/react/esm-index-production.js";
function w3T(t, e) {
  if (t === void 0) return;
  const n = vhe(t.data.activeCanvas);
  if (n === void 0) return;
  if (e === void 0) return {
    activeCanvas: n,
    openOptions: void 0
  };
  const i = pSt(n.path),
    r = t.data.newlyCreatedFiles.find(s => pSt(s.uri.fsPath) === i);
  return {
    activeCanvas: n,
    openOptions: {
      ownerAgentId: e,
      sourceResource: r?.uri ?? y4l({
        ownerAgentId: e,
        sourcePath: n.path
      })
    }
  };
}
function JPc(t) {
  const e = S3T(19),
    {
      agentReference: n,
      agentWorkspace: i
    } = t,
    r = n?.header.source === "cloud" ? n.header.id : void 0;
  let s;
  e[0] !== r ? (s = w => w3T(w, r), e[0] = r, e[1] = s) : s = e[1];
  const o = zl(n?.composerDataHandle, s),
    a = o?.activeCanvas,
    l = zl(n?.composerDataHandle, E3T),
    c = jh(no),
    u = Np(i, a5),
    d = Np(i, el),
    h = n?.composerDataHandle;
  let p;
  e[2] !== h || e[3] !== c ? (p = () => {
    const w = h;
    !w || !c || c.updateComposerDataSetStore(w, T3T);
  }, e[2] = h, e[3] = c, e[4] = p) : p = e[4];
  const f = p;
  let g;
  e[5] !== h || e[6] !== c ? (g = () => {
    const w = h;
    !w || !c || c.updateComposerDataSetStore(w, C3T);
  }, e[5] = h, e[6] = c, e[7] = g) : g = e[7];
  const _ = g,
    b = k3T(!1);
  let y;
  e[8] !== a || e[9] !== u || e[10] !== d || e[11] !== o?.openOptions ? (y = () => {
    const w = a;
    !w || !u || !d || b.current || (b.current = !0, DBg(w, u, d, {
      openOptions: o?.openOptions
    }).finally(() => {
      b.current = !1;
    }));
  }, e[8] = a, e[9] = u, e[10] = d, e[11] = o?.openOptions, e[12] = y) : y = e[12], o?.openOptions;
  const S = y;
  let k;
  return e[13] !== a || e[14] !== f || e[15] !== _ || e[16] !== l || e[17] !== S ? (k = {
    activeCanvas: a,
    clearActiveCanvas: f,
    collapsedToPill: l,
    collapseToPill: _,
    openActiveCanvas: S
  }, e[13] = a, e[14] = f, e[15] = _, e[16] = l, e[17] = S, e[18] = k) : k = e[18], k;
}
function C3T(t) {
  return t("canvasPillCollapsed", !0);
}
function T3T(t) {
  return t("activeCanvas", void 0);
}
function E3T(t) {
  return t?.data.canvasPillCollapsed ?? !1;
}
var eMc = L({
  "use-canvas-surface.react.js"() {
    "use strict";

    E(), YQt(), Mle(), ID(), FHe(), Hl(), NBg(), xc(), Yn(), zf();
  }
});
function I3T(t, e) {
  return t.handle === e ? t : {
    handle: e,
    attempts: 0
  };
}
function x3T(t) {
  return t.attempts > 0 ? !1 : (t.attempts = 1, !0);
}
var A3T = L({
  "auto-switch-attempt-state.js"() {
    "use strict";

    E();
  }
});
function R3T(t) {
  const {
      streamError: e
    } = t,
    n = e.kind === "transient" ? t.cloudRunActive : t.cloudRunActive || t.composerStatus === "generating";
  if (fe1({
    errorKind: e.kind,
    isRunActive: n
  })) return ye1(e);
}
function P3T(t, e) {
  return t === void 0 || e === void 0 ? t === e : t.title === e.title && t.action === e.action && t.paragraphs.length === e.paragraphs.length && t.paragraphs.every((n, i) => n === e.paragraphs[i]);
}
var M3T = L({
  "cloud-agent-stream-error-tray.js"() {
    "use strict";

    E(), _a();
  }
});
import { c as Tin } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as tMc, useEffect as l$s, useMemo as zht, useRef as D3T, useState as tWi } from "./react-runtime/react/esm-index-production.js";
function N3T(t) {
  return t === "switchModel" || t === "upgradeChoice" || t === "upgrade" || t === "configureSpendLimit" || t === "url" || t === "dashboardAction" || t === "reloadWindow" || t === "clientAction";
}
function L3T(t, e) {
  return t === e ? !0 : t === null || e === null ? !1 : t.title === e.title && t.detail === e.detail && t.errorMessage === e.errorMessage && t.stackTrace === e.stackTrace && t.requestId === e.requestId && t.showRequestId === e.showRequestId && t.error === e.error && t.isCorrupted === e.isCorrupted && t.extraButtons === e.extraButtons && t.lastAiBubbleId === e.lastAiBubbleId && t.displayMode === e.displayMode && t.errorJson === e.errorJson && t.allowCommandLinks === e.allowCommandLinks && t.resumeOnRetry === e.resumeOnRetry && t.isRetryable === e.isRetryable && P3T(t.cloudAgentStreamErrorTray, e.cloudAgentStreamErrorTray);
}
function Aj_(t) {
  for (let e = t.length - 1; e >= 0; e--) if (t[e].type === qr.AI) return t[e].bubbleId;
}
function Rj_(t, e) {
  return t === !0 && wc(e.composerId);
}
function Pj_(t, e, n, i) {
  Rj_(t.resumeOnRetry, e) || i?.(), OCl(n, e);
}
function Mj_(t) {
  if (t) try {
    return JSON.stringify(t);
  } catch {
    return;
  }
}
function O3T(t) {
  const e = Tin(6),
    {
      handle: n,
      cloudRunActive: i,
      transcriptDrawsRunFailure: r
    } = t,
    [s, o] = tWi(null);
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = d => {
    o(h => L3T(h, d) ? h : d);
  }, e[0] = a) : a = e[0];
  const l = a;
  let c, u;
  return e[1] !== i || e[2] !== n || e[3] !== r ? (c = () => {
    if (!n) {
      l(null);
      return;
    }
    const d = Mx(h => (jn(() => {
      const p = n.data.hasCorruptedCheckpoints,
        f = n.data.submitErrorDetails;
      if (p) {
        l({
          title: "Conversation Corrupted",
          detail: "This conversation has corrupted data. You can view and export it, but new messages cannot be sent. Please start a new conversation to continue.",
          errorMessage: void 0,
          stackTrace: void 0,
          requestId: void 0,
          showRequestId: !1,
          error: void 0,
          isCorrupted: !0,
          extraButtons: void 0,
          lastAiBubbleId: void 0,
          displayMode: "generic",
          errorJson: void 0,
          allowCommandLinks: !1,
          resumeOnRetry: !1,
          isRetryable: !1,
          cloudAgentStreamErrorTray: void 0
        });
        return;
      }
      if (f && !(r && f.origin === "runFailure")) {
        const j = n.data.latestChatGenerationUUID,
          $ = f.error?.details?.title ?? f.title ?? "Error",
          H = f.error?.details?.detail ?? f.message ?? "An unexpected error occurred.",
          W = f.requestId ?? j,
          z = f.error?.details?.showRequestId,
          K = z !== void 0 ? z : !0,
          G = iMn(f.error),
          Y = Mj_(f.error),
          Q = f.error?.details?.allowCommandLinksPotentiallyUnsafePleaseOnlyUseForHandwrittenTrustedMarkdown ?? !1;
        l({
          title: $,
          detail: H,
          errorMessage: f.message,
          stackTrace: f.stackTrace,
          requestId: W,
          showRequestId: K,
          error: f.error,
          isCorrupted: !1,
          extraButtons: f.extraButtons,
          lastAiBubbleId: void 0,
          displayMode: G,
          errorJson: Y,
          allowCommandLinks: Q,
          resumeOnRetry: f.resumeOnRetry === !0,
          isRetryable: f.isRetryable ?? f.error?.details?.isRetryable,
          cloudAgentStreamErrorTray: void 0
        });
        return;
      }
      const g = n.data.cloudAgentStreamError,
        _ = g === void 0 || r && g.kind === "terminal" ? void 0 : R3T({
          streamError: g,
          cloudRunActive: i,
          composerStatus: n.data.status
        });
      if (_ !== void 0) {
        l({
          title: _.title,
          detail: _.paragraphs.join(`

`),
          errorMessage: void 0,
          stackTrace: void 0,
          requestId: void 0,
          showRequestId: !1,
          error: void 0,
          isCorrupted: !1,
          extraButtons: void 0,
          lastAiBubbleId: void 0,
          displayMode: "generic",
          errorJson: void 0,
          allowCommandLinks: !1,
          resumeOnRetry: !1,
          isRetryable: !1,
          cloudAgentStreamErrorTray: _
        });
        return;
      }
      const b = n.data.text;
      if (r || b !== "") {
        l(null);
        return;
      }
      const y = n.data.fullConversationHeadersOnly,
        S = y.length === 0 ? void 0 : ws(() => Aj_(y));
      if (!S) {
        l(null);
        return;
      }
      const k = n.data.conversationMap[S]?.errorDetails;
      if (!k) {
        l(null);
        return;
      }
      const w = k.error?.details?.title ?? k.title ?? "Error",
        T = k.error?.details?.detail ?? k.message ?? "An unexpected error occurred.",
        I = n.data.latestChatGenerationUUID,
        A = k.requestId ?? I,
        P = k.error?.details?.showRequestId,
        M = P !== void 0 ? P : !0,
        N = iMn(k.error),
        O = Mj_(k.error),
        U = k.error?.details?.allowCommandLinksPotentiallyUnsafePleaseOnlyUseForHandwrittenTrustedMarkdown ?? !1;
      l({
        title: w,
        detail: T,
        errorMessage: k.message,
        stackTrace: k.stackTrace,
        requestId: A,
        showRequestId: M,
        error: k.error,
        isCorrupted: !1,
        extraButtons: k.extraButtons,
        lastAiBubbleId: S,
        displayMode: N,
        errorJson: O,
        allowCommandLinks: U,
        resumeOnRetry: !1,
        isRetryable: k.isRetryable ?? k.error?.details?.isRetryable,
        cloudAgentStreamErrorTray: void 0
      });
    }), h));
    return () => d();
  }, u = [n, i, r, l], e[1] = i, e[2] = n, e[3] = r, e[4] = c, e[5] = u) : (c = e[4], u = e[5]), l$s(c, u), s;
}
function F3T(t, e, n, i) {
  const r = s => {
    n.openerService.open(st.parse(s), {
      openExternal: !0
    });
  };
  switch (t.action) {
    case void 0:
      return;
    case "retry":
      return e !== void 0 ? {
        label: "Retry",
        variant: "primary",
        onClick: () => i.resumeCloudAgent(e.composerId)
      } : void 0;
    case "manage-usage":
      return {
        label: "Manage Usage",
        variant: "primary",
        onClick: i.openUsageSettings
      };
    case "view-github-ip-allowlist-docs":
      return {
        label: "View Setup Instructions",
        variant: "primary",
        onClick: () => r(TNo)
      };
    case "manage-environments":
      return {
        label: "Manage Environments",
        variant: "primary",
        onClick: () => r(gFv(n.cursorCredsService.getCredentials().websiteUrl ?? "", void 0))
      };
    default:
      return t.action;
  }
}
function B3T(t, e, n, i, r, s, o, a, l) {
  const c = Tin(35);
  let u;
  e: {
    if (!t) {
      let h;
      c[0] === Symbol.for("react.memo_cache_sentinel") ? (h = [], c[0] = h) : h = c[0], u = h;
      break e;
    }
    if (t.cloudAgentStreamErrorTray !== void 0) {
      let h;
      c[1] !== o || c[2] !== e || c[3] !== n || c[4] !== t.cloudAgentStreamErrorTray ? (h = F3T(t.cloudAgentStreamErrorTray, e, n, o), c[1] = o, c[2] = e, c[3] = n, c[4] = t.cloudAgentStreamErrorTray, c[5] = h) : h = c[5];
      const p = h;
      let f;
      c[6] !== p ? (f = p === void 0 ? [] : [p], c[6] = p, c[7] = f) : f = c[7], u = f;
      break e;
    }
    if (t.isCorrupted) {
      let h;
      c[8] !== n ? (h = [{
        label: "Start New Chat",
        variant: "primary",
        onClick: () => {
          n.commandService.executeCommand("composer.createNew");
        }
      }], c[8] = n, c[9] = h) : h = c[9], u = h;
      break e;
    }
    let d;
    if (c[10] !== i || c[11] !== e || c[12] !== r || c[13] !== n || c[14] !== t || c[15] !== a || c[16] !== s || c[17] !== l?.planChoices || c[18] !== l?.selectedTier) {
      d = [];
      const h = t.extraButtons?.filter(f => typeof f.callback == "function" || f.id === "resume" && e !== void 0) ?? [],
        p = h.length > 0;
      if (p) for (const f of h) {
        const g = f.variant === "primary" || f.variant === "secondary" || f.variant === "text" ? f.variant : void 0;
        d.push({
          label: f.label,
          variant: g,
          onClick: () => {
            if (typeof f.callback == "function") {
              f.callback();
              return;
            }
            f.id === "resume" && e && i.resumeChat(e);
          },
          isLoading: f.isLoading
        });
      } else {
        let f;
        c[20] !== a ? (f = a?.isSettingLimit != null ? () => a.isSettingLimit : void 0, c[20] = a, c[21] = f) : f = c[21];
        const g = HCl(n, e, t.error, {
            fallbackModel: t.error?.details?.additionalInfo?.fallbackModel,
            planChoices: l?.planChoices,
            selectedTier: l?.selectedTier,
            onDismiss: r,
            isSettingLimit: f,
            onOpenSpendLimitPicker: a?.onOpenSpendLimitPicker,
            onConfirmSpendLimit: a?.onConfirmSpendLimit,
            isConfirmLoading: a?.isConfirmLoading
          }),
          _ = g.length > 1 ? g.length - 1 : 0;
        for (const b of g) d.push({
          label: b.label,
          variant: g.length > 1 && d.length === 0 ? "secondary" : d.length === _ ? "primary" : void 0,
          onClick: b.onClick,
          isLoading: b.isLoading
        });
      }
      if (d.length === 0 && wTe(t.error?.error, ko.CONVERSATION_TOO_LONG) && s) {
        let f;
        c[22] !== s ? (f = {
          label: "Start New Thread With Summary",
          variant: "primary",
          onClick: s
        }, c[22] = s, c[23] = f) : f = c[23], d.push(f);
      }
      if (d.length === 0 && (wTe(t.error?.error, ko.BAD_MODEL_NAME) || DCl(t.error, f => n.aiSettingsService.isModelDisabled(f)) !== void 0)) {
        let f;
        c[24] !== e || c[25] !== n ? (f = {
          label: "Choose a Different Model",
          variant: "primary",
          onClick: () => {
            e && Luv(e.composerId)?.open() || n.commandService.executeCommand(THl);
          }
        }, c[24] = e, c[25] = n, c[26] = f) : f = c[26], d.push(f);
      }
      if (!p && e && t.isRetryable !== !1) {
        const g = d.some(U3T) ? "secondary" : "primary";
        let _;
        c[27] !== e || c[28] !== r || c[29] !== n || c[30] !== t ? (_ = () => Pj_(t, e, n, r), c[27] = e, c[28] = r, c[29] = n, c[30] = t, c[31] = _) : _ = c[31];
        let b;
        c[32] !== g || c[33] !== _ ? (b = {
          label: nMc,
          variant: g,
          onClick: _
        }, c[32] = g, c[33] = _, c[34] = b) : b = c[34], d.push(b);
      }
      c[10] = i, c[11] = e, c[12] = r, c[13] = n, c[14] = t, c[15] = a, c[16] = s, c[17] = l?.planChoices, c[18] = l?.selectedTier, c[19] = d;
    } else d = c[19];
    u = d;
  }
  return u;
}
function U3T(t) {
  return t.variant === "primary";
}
function j3T(t, e, n, i, r, s) {
  const o = Tin(18);
  let a;
  e: {
    if (!t?.error?.details?.buttons) {
      let S;
      o[0] === Symbol.for("react.memo_cache_sentinel") ? (S = [], o[0] = S) : S = o[0], a = S;
      break e;
    }
    const l = t.error.details.buttons,
      c = t.error.details?.additionalInfo?.fallbackModel,
      u = s?.planChoices,
      d = s?.selectedTier;
    let h;
    o[1] !== r ? (h = r?.isSettingLimit != null ? () => r.isSettingLimit : void 0, o[1] = r, o[2] = h) : h = o[2];
    const p = r?.onOpenSpendLimitPicker,
      f = r?.onConfirmSpendLimit,
      g = r?.isConfirmLoading;
    let _;
    o[3] !== e || o[4] !== i || o[5] !== n || o[6] !== t.error || o[7] !== c || o[8] !== u || o[9] !== d || o[10] !== h || o[11] !== p || o[12] !== f || o[13] !== g ? (_ = HCl(n, e, t.error, {
      fallbackModel: c,
      planChoices: u,
      selectedTier: d,
      onDismiss: i,
      isSettingLimit: h,
      onOpenSpendLimitPicker: p,
      onConfirmSpendLimit: f,
      isConfirmLoading: g
    }), o[3] = e, o[4] = i, o[5] = n, o[6] = t.error, o[7] = c, o[8] = u, o[9] = d, o[10] = h, o[11] = p, o[12] = f, o[13] = g, o[14] = _) : _ = o[14];
    const b = _;
    let y;
    if (o[15] !== b || o[16] !== l) {
      y = [];
      let S = 0;
      for (let k = 0; k < l.length; k++) {
        const w = l[k].action.case;
        if (!N3T(w)) continue;
        const T = b[S];
        T && (S++, y.push({
          actionCase: w,
          label: T.label,
          onClick: T.onClick,
          isLoading: T.isLoading
        }));
      }
      o[15] = b, o[16] = l, o[17] = y;
    } else y = o[17];
    a = y;
  }
  return a;
}
function $3T(t, e, n) {
  const i = Tin(3);
  let r;
  i[0] !== t || i[1] !== n ? (r = () => {
    t && Zgs(n, t);
  }, i[0] = t, i[1] = n, i[2] = r) : r = i[2];
  const s = r;
  if (!(!e || e.isCorrupted)) return s;
}
function H3T(t, e, n, i, r) {
  const s = Tin(8);
  let o;
  s[0] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    handle: void 0,
    attempts: 0
  }, s[0] = o) : o = s[0];
  const a = D3T(o);
  let l, c;
  s[1] !== r || s[2] !== e || s[3] !== n || s[4] !== t || s[5] !== i ? (l = () => {
    if (a.current = I3T(a.current, e), !t || !e) return;
    const u = t.error?.details?.additionalInfo?.autoSwitchToModel,
      d = t.error?.details?.additionalInfo?.autoSwitchMessage;
    if (!u) {
      const p = i.autoSwitchNoticeComposerId();
      p !== void 0 && p !== e.composerId && i.setAutoSwitchNotice(null);
      return;
    }
    if (n.aiSettingsService.isModelDisabled(u)) {
      i.autoSwitchNoticeComposerId() === e.composerId && i.setAutoSwitchNotice(null);
      return;
    }
    const h = Osg({
      autoSwitchToModel: u,
      experimentService: r,
      isEnterprise: n.cursorAuthService.membershipType() === Ur.ENTERPRISE
    });
    h && i.setAutoSwitchNotice("Switched to Cursor Models. Other Models limit reached.", e.composerId), UB(e) !== void 0 && e.data.modelConfig?.modelName !== u && x3T(a.current) && Jgs(n, e, u, {
      respectUserDisabledModel: !0,
      ...(!h && d ? {
        pendingServiceStatusUpdate: {
          message: d,
          codicon: "info"
        }
      } : {})
    });
  }, c = [t, e, n, i, r], s[1] = r, s[2] = e, s[3] = n, s[4] = t, s[5] = i, s[6] = l, s[7] = c) : (l = s[6], c = s[7]), l$s(l, c);
}
function W3T(t, e, n, i) {
  const r = Tin(10);
  let s;
  r[0] !== e || r[1] !== n || r[2] !== t?.error?.error || r[3] !== i ? (s = () => {
    const l = (c, u) => {
      const d = t?.error?.error;
      if (wTe(d, ko.RATE_LIMITED_CHANGEABLE) && Tzf(u, c)) {
        Zgs(n, e), i.setAutoSwitchNotice(null), i.refetch(!0);
        const h = wzf(c),
          p = Ezf(u, c) ? `Successfully upgraded to the ${h} Plan!` : `Successfully upgraded to ${h} Plan!`;
        n.notificationService.info(p);
      }
    };
    return n.cursorAuthService.addSubscriptionChangedListener(l), () => {
      n.cursorAuthService.removeSubscriptionChangedListener(l);
    };
  }, r[0] = e, r[1] = n, r[2] = t?.error?.error, r[3] = i, r[4] = s) : s = r[4];
  const o = t?.error?.error;
  let a;
  r[5] !== e || r[6] !== n || r[7] !== o || r[8] !== i ? (a = [o, e, n, i], r[5] = e, r[6] = n, r[7] = o, r[8] = i, r[9] = a) : a = r[9], l$s(s, a);
}
function G3T(t, e) {
  return t ?? e?.[0]?.value;
}
function q3T(t) {
  if (!t?.error) return;
  const e = t.error.details?.additionalInfo?.spendLimits,
    n = $Cl(e);
  if (!n) return;
  const i = n.map(r => ({
    value: r.startsWith("$") ? r : `$${r}`,
    label: r.startsWith("$") ? r : `$${r}`
  }));
  return i.push({
    value: "custom",
    label: "Custom"
  }), i;
}
function z3T(t) {
  const e = Tin(14);
  let n;
  e[0] !== t ? (n = () => ({
    snapshot: t,
    selectedAmount: void 0,
    customAmountValue: ""
  }), e[0] = t, e[1] = n) : n = e[1];
  const [i, r] = tWi(n);
  let s = i;
  if (i.snapshot !== t) {
    let f;
    e[2] !== t ? (f = {
      snapshot: t,
      selectedAmount: void 0,
      customAmountValue: ""
    }, e[2] = t, e[3] = f) : f = e[3], s = f, r(s);
  }
  let o, a;
  e[4] !== s.selectedAmount || e[5] !== t ? (o = q3T(t), a = G3T(s.selectedAmount, o), e[4] = s.selectedAmount, e[5] = t, e[6] = o, e[7] = a) : (o = e[6], a = e[7]);
  const l = a;
  let c;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (c = f => {
    r(g => ({
      ...g,
      selectedAmount: f
    }));
  }, e[8] = c) : c = e[8];
  const u = c;
  let d;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (d = f => {
    const g = f.replace(/[^0-9]/g, ""),
      _ = g !== "" && Number.parseInt(g, 10) > 1e5 ? "100000" : g;
    r(b => ({
      ...b,
      customAmountValue: _
    }));
  }, e[9] = d) : d = e[9];
  const h = d;
  let p;
  return e[10] !== o || e[11] !== s.customAmountValue || e[12] !== l ? (p = {
    amountOptions: o,
    selectedAmount: l,
    onAmountSelect: u,
    customAmountValue: s.customAmountValue,
    onCustomAmountChange: h
  }, e[10] = o, e[11] = s.customAmountValue, e[12] = l, e[13] = p) : p = e[13], p;
}
function V3T(t, e) {
  return e === void 0 ? t : t.replace(Oj_, e);
}
function K3T(t, e) {
  return e.length === 0 || e.some(i => i.value === t) ? t : e[0].value;
}