function swS(e, t) {
  return !(e.pairIndex !== t.pairIndex || e.estimatedHeightPx !== t.estimatedHeightPx || e.stickyEligible !== t.stickyEligible || e.collapseStableKey !== t.collapseStableKey || e.content.kind !== t.content.kind || !WOe(e.bubbleIds, t.bubbleIds) || !WOe(e.requiredBubbleIds, t.requiredBubbleIds) || t.content.kind === "fixed-geometry" && e.content.kind === "fixed-geometry" && e.content.heightPx !== t.content.heightPx || t.content.kind === "transcript" && e.content.kind === "transcript" && e.content.surfacedApprovalQueuedBehind !== t.content.surfacedApprovalQueuedBehind);
}
function owS(e) {
  const t = new Map();
  for (const n of e) if (!(n.content.kind !== "transcript" || n.content.row.kind !== "workGroup")) for (const i of n.content.row.sourceIds) {
    const r = t.get(i);
    r === void 0 ? t.set(i, [n.rowId]) : r.push(n.rowId);
  }
  return t;
}
function awS(e, t) {
  return VWe.planeDescriptorRowsVisited += e.length, e.length === t.length && e.every((n, i) => n.rowId === t[i]?.rowId && n.estimatedHeightPx === t[i]?.estimatedHeightPx);
}
function WOe(e, t) {
  return e.length === t.length && e.every((n, i) => n === t[i]);
}
function DTC(e) {}
function cwS(e, t) {
  const n = new Set();
  let i;
  for (const r of e) {
    const s = t.get(r);
    s !== void 0 && (n.add(s.runId), s.status !== void 0 && (i = s.status));
  }
  return n.size === 0 ? {
    runningTaskCount: void 0,
    runningTaskStatus: void 0
  } : {
    runningTaskCount: n.size,
    runningTaskStatus: i
  };
}
I(), Jt(), we(), xXt();
var lwS = 60,
  uwS = 1e3,
  dwS = 8,
  mda = "[data-find-row-key]",
  hwS = "[data-message-id]",
  Rum = ".virtualized-composer-messages-scroll-container";
function pwS(e, t, n) {
  const i = e.getBoundingClientRect(),
    r = t.getBoundingClientRect();
  return i.top - r.top + n.scrollTopPx - n.viewportHeightPx / 2 + i.height / 2;
}
function mwS(e) {
  let t, n;
  const i = v => {
      if (v !== void 0 && v !== n) return;
      const b = n !== void 0;
      t?.dispose(), t = void 0, n = void 0, b && e.setActiveRevealBubbleId(void 0);
    },
    r = (v, b) => {
      i(), n = b, e.setActiveRevealBubbleId(v);
      const y = b.onCancellationRequested(() => i(b));
      n === b ? t = y : y.dispose();
    },
    s = v => v.isCancellationRequested || !e.isScopeCurrent(),
    o = e.scheduleMountRetry ?? E_,
    a = () => {
      const v = e.source.getStructureRows().flatMap(b => b.content.kind === "transcript" ? [b.content.row] : []);
      return ZKy({
        headers: e.getFilteredHeaders(),
        skeletonRows: v,
        isRowExpanded: b => e.source.isRowExpanded(b),
        resolveVirtualRowKey: (b, y) => y
      });
    },
    c = () => {
      const v = e.getScrollElement(),
        b = new Map(),
        y = new Set();
      if (v == null) return {
        elementsByBubbleId: b,
        representedBubbleIds: y
      };
      if (!v.isConnected) return {
        elementsByBubbleId: b,
        representedBubbleIds: y
      };
      for (const w of v.querySelectorAll(mda)) {
        if (w.closest(Rum) !== v) continue;
        const E = (w.dataset.findBubbleIds?.split(`
`) ?? []).filter(M => M.length > 0),
          x = new Set(E);
        for (const M of E) y.add(M);
        for (const M of w.querySelectorAll(hwS)) {
          const D = M.dataset.messageId;
          D === void 0 || !x.has(D) || M.closest(mda) !== w || M.closest(Rum) !== v || b.has(D) || b.set(D, M);
        }
        const A = w.dataset.messageId;
        A !== void 0 && x.has(A) && !b.has(A) && b.set(A, w);
      }
      return {
        elementsByBubbleId: b,
        representedBubbleIds: y
      };
    },
    l = (v, b) => {
      const y = c().elementsByBubbleId.get(b);
      if (!(y === void 0 || y.closest(mda)?.dataset.findRowKey !== v) && y.dataset.messageId === b) return y;
    },
    u = (v, b, y, w) => {
      const E = J2p(v, b);
      if (E === void 0 || E.domSnapshot.textNodes.length === 0) return;
      const x = _8n(E.domSnapshot.text, w.value, w.options, y + 1)[y];
      if (x === void 0) return;
      const A = lur(x, E.domSnapshot.textNodes);
      if (!(A === null || !rip(A, v))) return {
        ...E,
        range: A
      };
    },
    h = (v, b) => v >= lwS || Date.now() - b >= uwS,
    p = (v, b, y, w) => {
      if (h(y, w)) return !1;
      const E = e.getPlaneHandle();
      if (E == null) return !1;
      const x = v.getBoundingClientRect();
      if (x.height <= 0) return !1;
      const A = b.getBoundingClientRect();
      if (x.top <= A.bottom) return !1;
      const M = E.getViewport();
      return x.bottom - A.top + M.scrollTopPx > M.totalSizePx + dwS;
    },
    g = (v, b) => {
      if (v.getBoundingClientRect().height <= 0) return;
      const y = e.getPlaneHandle();
      y?.writeUserNavigationOffset(Math.max(0, pwS(v, b, y.getViewport())));
    },
    f = (v, b, y, w, E, x, A) => new Promise(M => {
      const D = new We();
      let L = !1;
      const O = Date.now(),
        F = B => {
          L || (L = !0, D.dispose(), M(B));
        },
        H = B => {
          if (s(x)) {
            F({
              ok: !1,
              reason: "stale"
            });
            return;
          }
          const G = e.getScrollElement();
          if (G == null || !G.isConnected) {
            F({
              ok: !1,
              reason: "unmounted"
            });
            return;
          }
          const j = l(v, b);
          if (j !== void 0 && j.isConnected) {
            const q = u(j, y, w, E);
            if (q !== void 0) {
              if (p(q.range, G, B, O)) {
                D.add(o(Ii(G), () => H(B + 1)));
                return;
              }
              (!A || !rip(q.range, G)) && g(q.range, G), F({
                ok: !0,
                bubbleElement: j,
                targetElement: q.targetElement,
                domSnapshot: q.domSnapshot
              });
              return;
            }
          }
          if (h(B, O)) {
            F({
              ok: !1,
              reason: j === void 0 ? "timeout" : "unavailable"
            });
            return;
          }
          D.add(o(Ii(G), () => H(B + 1)));
        };
      D.add(x.onCancellationRequested(() => F({
        ok: !1,
        reason: "stale"
      }))), H(0);
    });
  return {
    scopeId: e.scopeId,
    composerId: e.composerId,
    placement: e.getPlacement,
    getAnchorElement: () => e.getScrollElement() ?? void 0,
    getUnits: a,
    getMountedTargets: c,
    async peekTextSegments(v, b) {
      if (s(b)) return [];
      const y = [...new Set(v.flatMap(x => x.bubbleIds))],
        w = y.length === 0 ? new Map() : await e.peekBubbleBodies(y);
      if (s(b)) return [];
      const E = new Map(e.getFilteredHeaders().map(x => [x.bubbleId, x]));
      return v.flatMap(x => x.bubbleIds.flatMap(A => {
        const M = w.get(A);
        return M === void 0 ? [] : e.projectTextSegments(M, E.get(A)).map(D => ({
          rowKey: x.rowKey,
          bubbleId: A,
          target: D.target,
          text: D.text
        }));
      }));
    },
    async reveal(v, b, y) {
      if (v.scopeId !== e.scopeId || v.composerId !== e.composerId || s(b)) return i(b), {
        ok: !1,
        reason: "stale"
      };
      const w = e.getPlaneHandle();
      if (w == null) return {
        ok: !1,
        reason: "unmounted"
      };
      const E = l(v.rowKey, v.bubbleId),
        x = E !== void 0 && u(E, v.target, v.ordinalInTarget, y) === void 0,
        A = E !== void 0 && !x;
      A && w.preserveAnchor(v.rowKey);
      for (const M of v.expansion) {
        if (s(b)) return i(b), {
          ok: !1,
          reason: "stale"
        };
        M.kind === "react-row" && e.source.setRowExpanded(M.rowId, !0);
      }
      r(v.bubbleId, b);
      try {
        const M = () => e.source.getRowsSnapshot().rows.find(j => j.rowId === v.rowKey) ?? e.source.getRowsSnapshot().rows.find(j => j.bubbleIds.includes(v.bubbleId)),
          D = M(),
          L = new Set([v.bubbleId]);
        if (D !== void 0) for (const j of D.bubbleIds) L.add(j);
        if (await e.loadBubbleBodies([...L]), s(b)) return i(b), {
          ok: !1,
          reason: "stale"
        };
        const O = M();
        if (O === void 0) return i(b), {
          ok: !1,
          reason: "unmounted"
        };
        const F = e.getPlaneHandle();
        if (F == null) return i(b), {
          ok: !1,
          reason: "unmounted"
        };
        const H = F.getRowPlacement(O.rowId)?.heightPx ?? O.estimatedHeightPx,
          B = F.getViewport().viewportHeightPx;
        if (l(O.rowId, v.bubbleId) === void 0) {
          const j = H >= B ? 0 : (B - H) / 2;
          if (!F.scrollTo({
            kind: "row",
            rowKey: O.rowId,
            edgeOffsetPx: j
          })) return i(b), {
            ok: !1,
            reason: "unmounted"
          };
        }
        const G = await f(O.rowId, v.bubbleId, v.target, v.ordinalInTarget, y, b, A);
        return G.ok || i(b), G;
      } catch (M) {
        throw i(b), M;
      }
    }
  };
}
I(), I(), mi(), I(), ti(), br(), NPo();
function vCr(e, t = Object.is) {
  let n = e,
    i = !1;
  const r = new Set(),
    s = () => {
      yr(() => {
        for (const o of r) o();
      });
    };
  return {
    subscribe: o => i ? () => {} : (r.add(o), () => {
      r.delete(o);
    }),
    getSnapshot: () => n,
    publish: o => i || t(n, o) ? !1 : (n = o, _rr(s), !0),
    dispose: () => {
      i || (i = !0, r.clear());
    }
  };
}
function gwS(e) {
  return He(e, void 0, {
    equals: nh
  });
}
function fwS(e, t) {
  if (e.deps !== t.deps || e.resolutionByRowId.size !== t.resolutionByRowId.size || e.trackImpressionRowIds.size !== t.trackImpressionRowIds.size) return !1;
  for (const [n, i] of e.resolutionByRowId) {
    const r = t.resolutionByRowId.get(n);
    if (r === void 0 || !fdu(i, r)) return !1;
  }
  for (const n of e.trackImpressionRowIds) if (!t.trackImpressionRowIds.has(n)) return !1;
  return !0;
}
function vwS(e, t, n) {
  const i = e?.resolutionByRowId.get(t);
  return i !== void 0 && fdu(i, n) ? i : n;
}
function _wS(e) {
  return vCr(e, bwS);
}
function bwS(e, t) {
  return e.conversationContext === t.conversationContext && e.toolApprovalContext === t.toolApprovalContext && e.openExternalFileProtection === t.openExternalFileProtection && e.uiContextMenuServices === t.uiContextMenuServices && e.getAssistantMessageCopyText === t.getAssistantMessageCopyText && e.turnFeedback === t.turnFeedback && e.responseComparisonByRowId === t.responseComparisonByRowId && e.localImages === t.localImages && e.stickyEnabled === t.stickyEnabled && e.followSuspended === t.followSuspended && e.conversationMaxWidthCss === t.conversationMaxWidthCss && e.bottomInsetPx === t.bottomInsetPx && e.hasStandaloneSidecar === t.hasStandaloneSidecar;
}
function ywS(e) {
  return {
    ...e.bindings,
    stickyEnabled: e.stickyEnabled,
    followSuspended: e.followSuspended,
    conversationMaxWidthCss: e.conversationMaxWidthCss,
    bottomInsetPx: e.bottomInsetPx,
    hasStandaloneSidecar: e.hasStandaloneSidecar
  };
}
function SwS(e) {
  const t = _wS(e.snapshot),
    n = vCr(void 0),
    i = vCr(void 0);
  return {
    session: {
      source: e.source,
      host: t,
      planeHandle: n,
      currentRowId: i,
      history: e.history,
      runtime: e.runtime,
      geometryEpoch: e.geometryEpoch,
      scrollRestore: e.scrollRestore,
      config: e.config,
      keyboardNav: e.keyboardNav,
      commands: e.commands,
      renderTranscriptRowOverride: e.renderTranscriptRowOverride,
      streamInEnter: e.streamInEnter,
      renderHostRow: e.renderHostRow
    },
    publish: r => t.publish(r),
    dispose: () => {
      t.dispose(), n.dispose(), i.dispose();
    }
  };
}
Dit(), I(), ro();
var kwS;
function wwS(e) {
  return kwS === e;
}
I();
function CwS(e) {
  return `activity:${e.bubbleId}:tool:${e.toolCallId}`;
}
function TwS(e) {
  const t = [];
  for (const n of e.requests) {
    const i = n.toolCallId;
    if (i === void 0 || i.length === 0) continue;
    const r = e.resolveBubbleId(i);
    r === void 0 || r.length === 0 || t.push({
      requestId: n.id,
      toolCallId: i,
      bubbleId: r,
      rowKey: CwS({
        bubbleId: r,
        toolCallId: i
      })
    });
  }
  return t;
}
function EwS(e) {
  if (e.rows.some(t => t.key === e.preferredRowKey)) return {
    rowKey: e.preferredRowKey,
    expandRowIds: []
  };
  for (const t of e.rows) {
    const n = t.reactRow;
    if (n?.kind === "activityGroup" && n.sourceIds.includes(e.bubbleId)) return {
      rowKey: t.key,
      expandRowIds: [n.rowId]
    };
  }
}
function IwS(e) {
  for (const t of e.targets) {
    if (e.revealedRequestIds.has(t.requestId)) continue;
    const n = EwS({
      preferredRowKey: t.rowKey,
      bubbleId: t.bubbleId,
      rows: e.rows
    });
    n !== void 0 && e.ensureExpanded(n.expandRowIds) && (e.revealedRequestIds.add(t.requestId), e.reveal(n.rowKey));
  }
}
I(), mi(), ti(), br(), U7n(), I();
var xwS = class {
  constructor(e) {
    this.shouldTrack = e, this.seen = new Set(), this.armed = new Set(), this.seeded = !1;
  }
  sync(e) {
    if (!this.seeded) {
      this.seeded = !0;
      for (const n of e) this.seen.add(n);
      return;
    }
    const t = new Set(e);
    for (const n of t) this.seen.has(n) || (this.seen.add(n), this.shouldTrack(n) && this.armed.add(n));
    for (const n of [...this.seen]) t.has(n) || (this.seen.delete(n), this.armed.delete(n));
  }
  shouldEnter(e) {
    return this.armed.has(e);
  }
  markEntered(e) {
    this.armed.delete(e);
  }
};
I(), mi(), a_(), Il(), ti(), RA(), uu(), $I(), xo(), El(), YG(), rEo(), bNe(), Lp(), tr(), lo(), Yy(), di(), ea(), eh(), b$e(), NA(), rEe(), N_(), $N(), Tu(), Yw(), Q$e(), m9();
import { createElement as Mum } from "./react-runtime/react/esm-index-production.js";
I(), mi(), Hf(), ti(), ho(), b_();
var gda = To(dHt);
function AwS(e, t) {
  const n = xr(),
    i = Ug();
  i.set(gda, dHt);
  const r = $a(i, gda),
    s = o => {
      i.set(gda, o);
    };
  return sn(() => {
    const o = e(),
      a = t();
    if (!o) {
      s(dHt);
      return;
    }
    const c = n.videoAnnotationService;
    let l = !1;
    const u = () => {
        l || s(c.getAnnotations(o));
      },
      h = async () => {
        l || (await c.ensureLoaded(o, a), u());
      };
    u();
    const p = c.onDidChange(f => {
        f === o && u();
      }),
      g = n.cloudAgentStorageService.getCloudAgentStateProperty({
        bcId: o,
        composerId: a
      }).event(() => {
        h();
      });
    h(), Rn(() => {
      l = !0, p.dispose(), g.dispose();
    });
  }), r;
}
I(), a_(), mi(), ti(), Nbe(), gn(), B2(), Rp(), f$e(), Yw(), R6n(), I(), a_();
var RwS = new Set(["0.0.0.0", "[::]", "[::1]"]);
function MwS(e) {
  return e >= 26e3 && e <= 26999 || e >= 5870 && e <= 5890 ? !0 : e === 2375 || e === 5901 || e === 50052;
}
function Dum(e) {
  if (!Vko(e)) return;
  let t;
  try {
    t = new URL(e);
  } catch {
    return;
  }
  if (t.protocol !== "http:" && t.protocol !== "https:") return;
  const n = t.port !== "" ? Number.parseInt(t.port, 10) : t.protocol === "https:" ? 443 : 80;
  if (!Number.isInteger(n) || n <= 0 || n > 65535 || MwS(n)) return;
  const i = RwS.has(t.hostname) ? "127.0.0.1" : t.hostname;
  return {
    protocol: t.protocol,
    remoteHost: i,
    remotePort: n,
    suffix: `${t.pathname}${t.search}${t.hash}`
  };
}
function fda(e, t) {
  const n = DwS(e);
  return n === void 0 ? `${(/^[a-z][a-z0-9+.-]*:\/\//i.test(e) ? e : `${t.protocol}//${e}`).replace(/\/+$/, "")}${t.suffix}` : `${t.protocol}//${t.remoteHost}:${n}${t.suffix}`;
}
function DwS(e) {
  const t = /:(\d{1,5})\/?$/.exec(e);
  if (t === null) return;
  const n = Number.parseInt(t[1], 10);
  return n > 0 && n <= 65535 ? n : void 0;
}
function Pum(e) {
  let t;
  try {
    t = new URL(e);
  } catch {
    return "invalid";
  }
  return t.protocol !== "http:" && t.protocol !== "https:" ? "invalid" : Vko(e) ? t.hostname.endsWith(".localhost") ? "loopback-vhost" : "loopback" : "not-loopback";
}
gH(), q1t(), L1(), I(), Lp(), tr(), eh(), sE(), I1(), wo();
import { jsx as PwS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function LwS(e) {
  const {
    bcId: t,
    absolutePath: n,
    aiService: i,
    clipboardService: r,
    notificationService: s,
    cursorCredsService: o,
    cursorAuthenticationService: a,
    adminSettingsService: c
  } = e.instantiationService.invokeFunction(u => ({
    bcId: e.bcId,
    absolutePath: e.absolutePath,
    aiService: u.get(ju),
    clipboardService: u.get(Fu),
    notificationService: u.get(pi),
    cursorCredsService: u.get(D1),
    cursorAuthenticationService: u.get(Xs),
    adminSettingsService: u.get(kw)
  }));
  function l({
    onOpenChange: u
  }) {
    return PwS(bYp, {
      absolutePath: n,
      adminSettingsService: c,
      aiService: i,
      bcId: t,
      clipboardService: r,
      cursorAuthenticationService: a,
      cursorCredsService: o,
      notificationService: s,
      onOpenChange: u
    });
  }
  return l;
}
function NwS(e, t) {
  return {
    viewImages: (n, i, r) => {
      const s = n.map(o => ({
        src: o.src,
        alt: o.alt,
        path: o.path
      }));
      eum({
        bcId: r?.bcId,
        images: s,
        initialIndex: i,
        instantiationService: e.instantiationService,
        portalElement: e.portalElement
      });
    },
    playVideo: ({
      videoUrl: n,
      chapters: i,
      annotation: r,
      title: s,
      bcId: o,
      absolutePath: a,
      localPath: c
    }) => {
      const l = HG.get(e.window) ?? e.window.document.body,
        u = typeof o == "string" && typeof a == "string" && c === void 0 && X8e(o) ? LwS({
          bcId: o,
          absolutePath: a,
          instantiationService: e.instantiationService
        }) : void 0;
      ISr({
        annotation: r,
        videoUrl: n,
        chapters: i,
        title: s,
        topBarActions: u,
        onVideoContextMenu: h => {
          gnm({
            contextMenuService: e.contextMenuService,
            event: h,
            sections: Qkr({
              kind: "video",
              src: n,
              artifactPath: c === void 0 ? a : void 0,
              localPath: c
            }, {
              instantiationService: e.instantiationService,
              artifactAgentId: o,
              agentReference: t?.()
            }),
            portalElement: l
          });
        },
        instantiationService: e.instantiationService,
        portalElement: l,
        document: l.ownerDocument
      });
    }
  };
}
function OwS(e, t) {
  const n = e.artifactCacheService,
    i = new zd(o => n.resolveArtifactUrl(t() ?? "", o)),
    r = new zd((o, a) => n.fetchArtifactBytes(t() ?? "", o, a)),
    s = new zd(o => n.getArtifactBytes(t() ?? "", o));
  return sn(() => {
    const o = t() ?? "";
    i.set(a => n.resolveArtifactUrl(o, a)), r.set((a, c) => n.fetchArtifactBytes(o, a, c)), s.set(a => n.getArtifactBytes(o, a));
  }), {
    resolveUrlReactive: i,
    fetchBytesReactive: r,
    getBytesReactive: s
  };
}
var FwS = 3e3,
  Lum = 1e4;
function Num(e) {
  const t = e.backgroundComposerData;
  if (t !== void 0) return t.isArchived || t.isKilled === !0 || t.status === yo.EXPIRED || t.status === yo.ERROR;
}
var vda = new Set(),
  Oum = new WeakMap(),
  Fum = new Set();
function _da(e, t) {
  return `${e}|${t.remoteHost}|${t.remotePort}`;
}
function Bum(e) {
  return e.experimentService.checkFeatureGate("cloud_agent_preview_port_forward", {
    disableExposureLog: !0
  });
}
async function bda(e, t, n, i) {
  const r = e.structuredLogService;
  let s;
  try {
    const h = t();
    if (h === void 0 || h.isDisposed) return;
    s = await Nit(h.workspaceFactory, P1.Unknown, A6n);
  } catch (h) {
    r.error("background_composer", "[previewTunnel] failed to resolve the agent workspace", h instanceof Error ? h : void 0, i);
    return;
  }
  const o = t();
  if (o === void 0 || o.isDisposed) {
    r.warn("background_composer", "[previewTunnel] agent unloaded while the workspace materialized", i);
    return;
  }
  let a = Oum.get(s);
  a === void 0 && (a = new Map(), Oum.set(s, a));
  const c = a,
    l = _da(i.bcId, n);
  let u = c.get(l);
  if (u === void 0) {
    const h = {
      promise: BwS(e, s, n, i).then(p => (p === void 0 && c.get(l) === h && c.delete(l), p)),
      disposeIfCurrent: () => {
        c.get(l) === h && (c.delete(l), h.promise.then(p => p?.dispose()));
      }
    };
    c.set(l, h), u = h;
  }
  return u;
}
async function BwS(e, t, n, i) {
  const r = e.structuredLogService;
  try {
    r.debug("background_composer", "[previewTunnel] opening preview tunnel", i);
    const o = t.instantiationService.invokeFunction(c => c.get(hL)).openTunnel(void 0, n.remoteHost, n.remotePort);
    if (o === void 0) {
      r.warn("background_composer", "[previewTunnel] tunnel unavailable: no tunnel provider on the agent workspace (no live VM connection?), or another forward for this port is mid-creation", i);
      return;
    }
    const a = await op(Promise.resolve(o), Lum, () => {
      Promise.resolve(o).then(c => {
        c !== void 0 && typeof c != "string" && c.dispose();
      });
    });
    if (a === void 0) {
      r.warn("background_composer", `[previewTunnel] tunnel did not open within ${Lum}ms or provider returned nothing`, i);
      return;
    }
    if (typeof a == "string") {
      r.warn("background_composer", "[previewTunnel] tunnel provider returned an error", {
        ...i,
        providerError: a
      });
      return;
    }
    return r.info("background_composer", "[previewTunnel] tunnel established", {
      ...i,
      tunnelLocalPort: a.tunnelLocalPort
    }), a;
  } catch (s) {
    r.error("background_composer", "[previewTunnel] failed to open preview tunnel", s instanceof Error ? s : void 0, i);
    return;
  }
}
async function UwS(e, t, n) {
  const i = e.structuredLogService;
  if (!Bum(e)) return i.debug("background_composer", "[previewTunnel] port forwarding disabled by gate; opening Desktop tab"), !1;
  const r = Pum(n),
    s = Dum(n);
  if (s === void 0) return i.info("background_composer", "[previewTunnel] preview URL is not tunnelable; opening Desktop tab", {
    hrefClass: r
  }), !1;
  const o = t();
  if (o === void 0 || o.isDisposed) return i.info("background_composer", "[previewTunnel] no live agent reference for transcript; opening Desktop tab", {
    hrefClass: r,
    hasRef: o !== void 0
  }), !1;
  const a = o.header.id;
  if (Num(o) === !0) return i.info("background_composer", "[previewTunnel] run is terminal (VM gone); opening Desktop tab", {
    bcId: a,
    hrefClass: r
  }), !1;
  const c = {
      bcId: a,
      hrefClass: r,
      remotePort: s.remotePort
    },
    l = _da(a, s);
  if (vda.has(l)) return i.debug("background_composer", "[previewTunnel] ignoring click: an open for this preview is already in flight", c), !0;
  vda.add(l);
  try {
    const u = await bda(e, t, s, c),
      h = u === void 0 ? void 0 : await u.promise;
    if (h === void 0) return !1;
    const p = fda(h.localAddress, s);
    return i.info("background_composer", "[previewTunnel] opening forwarded preview", c), Fum.add(l), BZ(e.openerService, p), !0;
  } finally {
    vda.delete(l);
  }
}
async function yda(e) {
  try {
    return await fetch(e, {
      mode: "no-cors",
      cache: "no-store",
      signal: AbortSignal.timeout(FwS)
    }), !0;
  } catch {
    return !1;
  }
}
async function $wS(e, t, n) {
  if (!Bum(e)) return;
  const i = Dum(n);
  if (i === void 0) return;
  const r = t();
  if (r === void 0 || r.isDisposed || !Fum.has(_da(r.header.id, i))) return;
  const s = {
      bcId: r.header.id,
      hrefClass: Pum(n),
      remotePort: i.remotePort
    },
    o = await bda(e, t, i, s);
  if (o === void 0) return;
  const a = await o.promise;
  if (a === void 0) return;
  if (await yda(fda(a.localAddress, i))) return !0;
  o.disposeIfCurrent();
  const c = await bda(e, t, i, s),
    l = c === void 0 ? void 0 : await c.promise;
  if (l === void 0) return;
  const u = await yda(fda(l.localAddress, i));
  return u || e.structuredLogService.debug("background_composer", "[previewTunnel] probe through fresh tunnel failed; reporting preview offline", s), u;
}
function HwS(e, t, n, i) {
  const r = NwS(e, () => i?.()),
    {
      resolveUrlReactive: s,
      fetchBytesReactive: o,
      getBytesReactive: a
    } = OwS(e, t),
    c = (u, h, p, g) => {
      const f = n?.().get(p),
        v = f ? G6v(f) : h,
        b = p.split(/[/\\]/).pop() || p,
        y = t();
      r.playVideo({
        videoUrl: u,
        chapters: v,
        annotation: f,
        title: b,
        bcId: y,
        absolutePath: p,
        localPath: g
      });
    },
    l = wXy({
      resolveUrlReactive: s,
      fetchBytesReactive: o,
      getBytesReactive: a,
      enableLocalImageRouting: !0,
      copyToClipboard: u => {
        e.clipboardService.writeText(u);
      },
      downloadArtifact: u => {
        const h = t();
        h !== void 0 && fnm({
          agentId: h,
          absolutePath: u
        }, e);
      },
      onView: (u, h) => {
        r.viewImages(u.map(p => ({
          src: p.resolvedUrl,
          alt: p.alt,
          path: p.artifactPath
        })), h, {
          bcId: t()
        });
      },
      onPlay: c,
      openPreview: u => {
        const h = t();
        if (h !== void 0 && X8e(h)) {
          UwS(e, () => i?.(), u).then(p => {
            p || BZ(e.openerService, j1t({
              kind: "cloud",
              id: h,
              view: "desktop"
            }));
          });
          return;
        }
        BZ(e.openerService, u);
      },
      probePreviewUrl: async u => {
        const h = t();
        if (h !== void 0 && X8e(h)) {
          const p = i?.();
          if (p === void 0) return;
          const g = Num(p);
          return g === void 0 ? void 0 : g ? !1 : $wS(e, () => i?.(), u);
        }
        return yda(u);
      },
      startPreview: i === void 0 ? void 0 : u => {
        const h = i();
        h === void 0 || h.isDisposed || h.submitMessage(Bc_(u));
      }
    });
  return {
    customComponents: () => t() ? l : void 0,
    openArtifactVideo: async u => {
      const h = t();
      if (h === void 0) return !1;
      let p;
      try {
        p = (await e.artifactCacheService.resolveArtifactUrl(h, u)).url;
      } catch {
        return !1;
      }
      return c(p, [], u), !0;
    }
  };
}
I();
function WwS(e) {
  const {
    workspaceContextService: t,
    fileService: n
  } = e;
  return {
    resolveLocalImage: async s => {
      const o = t.resolveRelativePath(s);
      if (!o) throw new Error(`Cannot resolve path: ${s}`);
      return (await n.readFile(o)).value.buffer;
    },
    watchLocalImage: (s, o) => {
      const a = t.resolveRelativePath(s);
      if (!a) return () => {};
      const c = h => {
        h.contains(a, 0, 1) && o();
      };
      if (t.getWorkspaceFolder(a)) {
        const h = n.onDidFilesChange(c);
        return () => h.dispose();
      }
      const l = n.createWatcher(a, {
          recursive: !1,
          excludes: [],
          filter: 6
        }),
        u = l.onDidChange(c);
      return () => {
        u.dispose(), l.dispose();
      };
    }
  };
}
gH(), I(), a_(), mi(), a_();
var GwS = [...Kwo, {
    domain: "buildkite.com",
    presentation: {
      icon: {
        name: "globe"
      }
    }
  }, {
    domain: "datadoghq.com",
    presentation: {
      icon: {
        name: "globe"
      }
    }
  }],
  jwS = nxu({
    rules: GwS,
    fallbackPresentation: {
      icon: {
        name: "globe"
      }
    }
  });
Ocr(), f2e(), L7n(), I(), Il(), gn(), m2e();
async function Sda(e, t, n, i) {
  const r = gGv(e, t);
  if (r !== void 0) return zYt(r);
  const s = mGv(e);
  if (s === void 0) return;
  const o = await n?.(s);
  if (o !== void 0) return o;
  if (!pGv(e) || i === void 0) return;
  const a = await i();
  if (a !== void 0) return zYt({
    storeId: a,
    canvasId: s
  });
}
function VwS(e) {
  return t => !fzi(t) || !e.isGateEnabled() ? !1 : ((async () => {
    const n = $l(e.waitMs);
    let i;
    try {
      i = await Promise.race([e.fetchRoots().catch(() => {}), n.then(() => {}, () => {})]);
    } finally {
      n.cancel();
    }
    const r = await Sda(t, i ?? [], e.lookupByCanvasId, e.resolveUserStoreId);
    r !== void 0 && (await e.openCloudCanvas(r));
  })().catch(() => {}), !0);
}
m2e(), BN(), ho(), Urt(), fir(), spr(), I(), gn(), we();
var qwS = e => jfe(e);
function Uum(e, t, n, i = qwS) {
  if (!t) return Ee.None;
  let r = !1,
    s,
    o;
  const a = i(() => {
    r || (s = e.subscribeToCloudSubagentHeader(t, "conversation"), e.ensureLoadableCloudSubagent(t).then(() => {
      if (r) return;
      o = e.getAgentHeader(t)?.status.onChange(n), n();
    }).catch(() => {}));
  });
  return {
    dispose: () => {
      r = !0, a.dispose(), o?.dispose(), s?.dispose();
    }
  };
}
I(), ti(), A_(), br(), we(), fir(), s1t(), ner(), lit(), W7e(), I(), _Z(), uu(), A_(), I(), ti(), Nu(), uu(), YKt(), W7e(), I(), Il(), uu(), qC(), ga();
function zwS(e) {
  return e?.query || void 0;
}
function KwS(e) {
  return e?.relativeWorkspacePath ? du(e.relativeWorkspacePath) : void 0;
}
function $um(e) {
  return !e || e === "." ? "current directory" : Szi(e) ? "terminals" : du(e);
}
function YwS(e, t) {
  if (t) switch (e) {
    case ct.READ_FILE:
      {
        const n = t;
        if (!n?.relativeWorkspacePath) return;
        if (wKd(n.relativeWorkspacePath)) return "tool output";
        const i = Wtt(n.relativeWorkspacePath);
        if (i) return `${i.id}`;
        const r = du(n.relativeWorkspacePath);
        return n.readEntireFile === !0 ? r : n.startLineOneIndexed !== void 0 && n.endLineOneIndexedInclusive !== void 0 ? `${r} L${n.startLineOneIndexed}-${n.endLineOneIndexedInclusive}` : r;
      }
    case ct.LIST_DIR:
      return $um(t?.directoryPath);
    case ct.EDIT_FILE:
    case ct.EDIT_FILE_V2:
    case ct.DELETE_FILE:
    case ct.REAPPLY:
      return KwS(t);
    case ct.FILE_SEARCH:
    case ct.SEMANTIC_SEARCH_FULL:
    case ct.READ_SEMSEARCH_FILES:
    case ct.SEARCH_SYMBOLS:
    case ct.DEEP_SEARCH:
      return zwS(t);
    case ct.RIPGREP_SEARCH:
      {
        const n = t,
          i = [];
        return n?.patternInfo?.pattern && i.push(n.patternInfo.pattern), n?.options?.includePattern?.pattern && i.push(`(${n.options.includePattern.pattern})`), i.join(" ") || void 0;
      }
    case ct.RIPGREP_RAW_SEARCH:
      {
        const n = t;
        if (!n) return;
        let i = "";
        if (n.pattern && (i += n.pattern), n.path) {
          let r = n.path;
          if (r.endsWith("/")) {
            const s = r.slice(0, -1).split("/").pop();
            r = s ? `${s}/` : r;
          } else r = r.split("/").pop() || r;
          i += `${i ? " " : ""}in ${r}`;
        }
        return n.glob && (i += `${i ? " " : ""}(${n.glob})`), n.type && (i += `${i ? " " : ""}[type:${n.type}]`), i || void 0;
      }
    case ct.GO_TO_DEFINITION:
      return t?.symbol || void 0;
    case ct.TODO_READ:
    case ct.TODO_WRITE:
      return "to-do list";
    case ct.WEB_SEARCH:
      return t?.searchTerm || void 0;
    case ct.LIST_DIR_V2:
      return $um(t?.targetDirectory);
    case ct.READ_FILE_V2:
      {
        const n = t;
        if (!n?.targetFile) return;
        if (wKd(n.targetFile)) return "tool output";
        const i = Wtt(n.targetFile);
        if (i) return `${i.id}`;
        const r = du(n.targetFile);
        return n.offset !== void 0 && n.limit !== void 0 ? `${r} L${n.offset}-${n.offset + n.limit}` : r;
      }
    case ct.GLOB_FILE_SEARCH:
      return t?.globPattern || void 0;
    case ct.READ_LINTS:
      {
        const n = t;
        if (!n?.path) return;
        let i;
        if (n.path.endsWith("/")) {
          const r = n.path.slice(0, -1).split("/").pop();
          i = r ? `${r}/` : void 0;
        } else i = n.path.split("/").pop() || void 0;
        return i ? `in ${i}` : void 0;
      }
    case ct.RUN_TERMINAL_COMMAND_V2:
    case ct.FETCH_RULES:
    case ct.WEB_FETCH:
    case ct.MCP:
    case ct.BACKGROUND_COMPOSER_FOLLOWUP:
    case ct.KNOWLEDGE_BASE:
    case ct.FETCH_PULL_REQUEST:
    case ct.CREATE_DIAGRAM:
    case ct.FIX_LINTS:
    case ct.TASK:
    case ct.AWAIT_TASK:
    case ct.AWAIT:
    case ct.CREATE_PLAN:
    case ct.LIST_MCP_RESOURCES:
    case ct.READ_MCP_RESOURCE:
    case ct.READ_PROJECT:
    case ct.UPDATE_PROJECT:
    case ct.TASK_V2:
    case ct.UNSPECIFIED:
    case ct.CALL_MCP_TOOL:
    case ct.APPLY_AGENT_DIFF:
    case ct.ASK_QUESTION:
    case ct.SWITCH_MODE:
    case ct.GENERATE_IMAGE:
    case ct.COMPUTER_USE:
    case ct.WRITE_SHELL_STDIN:
    case ct.RECORD_SCREEN:
    case ct.REPORT_BUGFIX_RESULTS:
    case ct.AI_ATTRIBUTION:
    case ct.MCP_AUTH:
    case ct.CONNECT_SCM:
    case ct.REFLECT:
    case ct.GET_MCP_TOOLS:
    case ct.SEND_TO_USER:
      return;
    default:
      eN(e);
  }
}
function XwS(e, t, n) {
  if (n === "loading") return e[0];
  switch (t) {
    case "loading":
      return e[0];
    case "completed":
    case void 0:
      return e[1];
    case "error":
    case "cancelled":
      return e[2];
    default:
      eN(t);
  }
}
function ZwS(e, t, n, i) {
  const r = YwS(e, t);
  if (r === void 0 && i?.includeVerbWithoutDetails === !1) return;
  const s = QOb(e, t),
    o = XwS(s, n, i?.verbForm ?? "status");
  return r ? `${o} ${r}` : o;
}
ho(), umo();
function Hum(e, t = 20) {
  return e.length > t ? e.slice(0, t) + "..." : e;
}
function QwS(e) {
  const n = e.replace(/\\/g, "/").split("/");
  return n[n.length - 1] || e;
}
function JwS(e, t = 30) {
  return e.length > t ? e.slice(0, t) + "..." : e;
}
function eCS(e) {
  if (e.relativeWorkspacePath) {
    const t = QwS(e.relativeWorkspacePath);
    return `Awaiting approval to edit ${JwS(t)}`;
  }
}
function Wum(e, t) {
  if (e.parsingResult && !e.parsingResult.parsingFailed) {
    const i = t.cachedServerConfig?.runTerminalServerConfig?.compositeShellCommands ?? [],
      r = L7h(e.parsingResult.executableCommands, i);
    if (r.length > 0) {
      const s = r.join(", ");
      return `Awaiting approval to run ${Hum(s)}`;
    }
  }
  if (e.command) {
    const n = e.command.trim();
    return `Awaiting approval to run ${Hum(n)}`;
  }
}