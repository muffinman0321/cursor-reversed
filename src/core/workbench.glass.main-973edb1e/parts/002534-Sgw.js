function Sgw(t, e, n) {
  const i = t.getBoundingClientRect(),
    r = e.getBoundingClientRect();
  return i.top - r.top + n.scrollTopPx - n.viewportHeightPx / 2 + i.height / 2;
}
function kgw(t) {
  let e, n;
  const i = g => {
      if (g !== void 0 && g !== n) return;
      const _ = n !== void 0;
      e?.dispose(), e = void 0, n = void 0, _ && t.setActiveRevealBubbleId(void 0);
    },
    r = (g, _) => {
      i(), n = _, t.setActiveRevealBubbleId(g);
      const b = _.onCancellationRequested(() => i(_));
      n === _ ? e = b : b.dispose();
    },
    s = g => g.isCancellationRequested || !t.isScopeCurrent(),
    o = t.scheduleMountRetry ?? sT,
    a = () => {
      const g = t.source.getStructureRows().flatMap(_ => _.content.kind === "transcript" ? [_.content.row] : []);
      return rz0({
        headers: t.getFilteredHeaders(),
        skeletonRows: g,
        isRowExpanded: _ => t.source.isRowExpanded(_),
        resolveVirtualRowKey: (_, b) => b
      });
    },
    l = () => {
      const g = t.getScrollElement(),
        _ = new Map(),
        b = new Set();
      if (g == null) return {
        elementsByBubbleId: _,
        representedBubbleIds: b
      };
      if (!g.isConnected) return {
        elementsByBubbleId: _,
        representedBubbleIds: b
      };
      for (const y of g.querySelectorAll(gAs)) {
        if (y.closest(nKl) !== g) continue;
        const S = (y.dataset.findBubbleIds?.split(`
`) ?? []).filter(T => T.length > 0),
          k = new Set(S);
        for (const T of S) b.add(T);
        for (const T of y.querySelectorAll(umv)) {
          const I = T.dataset.messageId;
          I === void 0 || !k.has(I) || T.closest(gAs) !== y || T.closest(nKl) !== g || _.has(I) || _.set(I, T);
        }
        const w = y.dataset.messageId;
        w !== void 0 && k.has(w) && !_.has(w) && _.set(w, y);
      }
      return {
        elementsByBubbleId: _,
        representedBubbleIds: b
      };
    },
    c = (g, _) => {
      const b = l().elementsByBubbleId.get(_);
      if (!(b === void 0 || b.closest(gAs)?.dataset.findRowKey !== g) && b.dataset.messageId === _) return b;
    },
    u = (g, _, b, y) => {
      const S = Ieg(g, _);
      if (S === void 0 || S.domSnapshot.textNodes.length === 0) return;
      const k = QMi(S.domSnapshot.text, y.value, y.options, b + 1)[b];
      if (k === void 0) return;
      const w = Z_s(k, S.domSnapshot.textNodes);
      if (!(w === null || !Eeg(w, g))) return {
        ...S,
        range: w
      };
    },
    d = (g, _) => g >= amv || Date.now() - _ >= lmv,
    h = (g, _, b, y) => {
      if (d(b, y)) return !1;
      const S = t.getPlaneHandle();
      if (S == null) return !1;
      const k = g.getBoundingClientRect();
      if (k.height <= 0) return !1;
      const w = _.getBoundingClientRect();
      if (k.top <= w.bottom) return !1;
      const T = S.getViewport();
      return k.bottom - w.top + T.scrollTopPx > T.totalSizePx + cmv;
    },
    p = (g, _) => {
      if (g.getBoundingClientRect().height <= 0) return;
      const b = t.getPlaneHandle();
      b?.writeUserNavigationOffset(Math.max(0, Sgw(g, _, b.getViewport())));
    },
    f = (g, _, b, y, S, k, w) => new Promise(T => {
      const I = new Pt();
      let A = !1;
      const P = Date.now(),
        M = O => {
          A || (A = !0, I.dispose(), T(O));
        },
        N = O => {
          if (s(k)) {
            M({
              ok: !1,
              reason: "stale"
            });
            return;
          }
          const U = t.getScrollElement();
          if (U == null || !U.isConnected) {
            M({
              ok: !1,
              reason: "unmounted"
            });
            return;
          }
          const j = c(g, _);
          if (j !== void 0 && j.isConnected) {
            const $ = u(j, b, y, S);
            if ($ !== void 0) {
              if (h($.range, U, O, P)) {
                I.add(o(Qr(U), () => N(O + 1)));
                return;
              }
              (!w || !Eeg($.range, U)) && p($.range, U), M({
                ok: !0,
                bubbleElement: j,
                targetElement: $.targetElement,
                domSnapshot: $.domSnapshot
              });
              return;
            }
          }
          if (d(O, P)) {
            M({
              ok: !1,
              reason: j === void 0 ? "timeout" : "unavailable"
            });
            return;
          }
          I.add(o(Qr(U), () => N(O + 1)));
        };
      I.add(k.onCancellationRequested(() => M({
        ok: !1,
        reason: "stale"
      }))), N(0);
    });
  return {
    scopeId: t.scopeId,
    composerId: t.composerId,
    placement: t.getPlacement,
    getAnchorElement: () => t.getScrollElement() ?? void 0,
    getUnits: a,
    getMountedTargets: l,
    async peekTextSegments(g, _) {
      if (s(_)) return [];
      const b = [...new Set(g.flatMap(k => k.bubbleIds))],
        y = b.length === 0 ? new Map() : await t.peekBubbleBodies(b);
      if (s(_)) return [];
      const S = new Map(t.getFilteredHeaders().map(k => [k.bubbleId, k]));
      return g.flatMap(k => k.bubbleIds.flatMap(w => {
        const T = y.get(w);
        return T === void 0 ? [] : t.projectTextSegments(T, S.get(w)).map(I => ({
          rowKey: k.rowKey,
          bubbleId: w,
          target: I.target,
          text: I.text
        }));
      }));
    },
    async reveal(g, _, b) {
      if (g.scopeId !== t.scopeId || g.composerId !== t.composerId || s(_)) return i(_), {
        ok: !1,
        reason: "stale"
      };
      const y = t.getPlaneHandle();
      if (y == null) return {
        ok: !1,
        reason: "unmounted"
      };
      const S = c(g.rowKey, g.bubbleId),
        k = S !== void 0 && u(S, g.target, g.ordinalInTarget, b) === void 0,
        w = S !== void 0 && !k;
      w && y.preserveAnchor(g.rowKey);
      for (const T of g.expansion) {
        if (s(_)) return i(_), {
          ok: !1,
          reason: "stale"
        };
        T.kind === "react-row" && t.source.setRowExpanded(T.rowId, !0);
      }
      r(g.bubbleId, _);
      try {
        const T = () => t.source.getRowsSnapshot().rows.find(j => j.rowId === g.rowKey) ?? t.source.getRowsSnapshot().rows.find(j => j.bubbleIds.includes(g.bubbleId)),
          I = T(),
          A = new Set([g.bubbleId]);
        if (I !== void 0) for (const j of I.bubbleIds) A.add(j);
        if (await t.loadBubbleBodies([...A]), s(_)) return i(_), {
          ok: !1,
          reason: "stale"
        };
        const P = T();
        if (P === void 0) return i(_), {
          ok: !1,
          reason: "unmounted"
        };
        const M = t.getPlaneHandle();
        if (M == null) return i(_), {
          ok: !1,
          reason: "unmounted"
        };
        const N = M.getRowPlacement(P.rowId)?.heightPx ?? P.estimatedHeightPx,
          O = M.getViewport().viewportHeightPx;
        if (c(P.rowId, g.bubbleId) === void 0) {
          const j = N >= O ? 0 : (O - N) / 2;
          if (!M.scrollTo({
            kind: "row",
            rowKey: P.rowId,
            edgeOffsetPx: j
          })) return i(_), {
            ok: !1,
            reason: "unmounted"
          };
        }
        const U = await f(P.rowId, g.bubbleId, g.target, g.ordinalInTarget, b, _, w);
        return U.ok || i(_), U;
      } catch (T) {
        throw i(_), T;
      }
    }
  };
}
var amv,
  lmv,
  cmv,
  gAs,
  umv,
  nKl,
  wgw = L({
    "composerReactTranscriptFind.js"() {
      "use strict";

      E(), qn(), Ve(), HMn(), wXt(), I8l(), amv = 60, lmv = 1e3, cmv = 8, gAs = "[data-find-row-key]", umv = "[data-message-id]", nKl = ".virtualized-composer-messages-scroll-container";
    }
  });
function vAs(t, e = Object.is) {
  let n = t,
    i = !1;
  const r = new Set(),
    s = () => {
      ws(() => {
        for (const o of r) o();
      });
    };
  return {
    subscribe: o => i ? () => {} : (r.add(o), () => {
      r.delete(o);
    }),
    getSnapshot: () => n,
    publish: o => i || e(n, o) ? !1 : (n = o, phs(s), !0),
    dispose: () => {
      i || (i = !0, r.clear());
    }
  };
}
function Cgw(t) {
  return vt(t, void 0, {
    equals: dm
  });
}
var iKl = L({
  "composerReactExternalStore.js"() {
    "use strict";

    E(), _i(), ho(), V_l();
  }
});
function Tgw(t, e) {
  if (t.deps !== e.deps || t.resolutionByRowId.size !== e.resolutionByRowId.size || t.trackImpressionRowIds.size !== e.trackImpressionRowIds.size) return !1;
  for (const [n, i] of t.resolutionByRowId) {
    const r = e.resolutionByRowId.get(n);
    if (r === void 0 || !uRa(i, r)) return !1;
  }
  for (const n of t.trackImpressionRowIds) if (!e.trackImpressionRowIds.has(n)) return !1;
  return !0;
}
function Egw(t, e, n) {
  const i = t?.resolutionByRowId.get(e);
  return i !== void 0 && uRa(i, n) ? i : n;
}
function Igw(t) {
  return vAs(t, xgw);
}
function xgw(t, e) {
  return t.conversationContext === e.conversationContext && t.toolApprovalContext === e.toolApprovalContext && t.openExternalFileProtection === e.openExternalFileProtection && t.uiContextMenuServices === e.uiContextMenuServices && t.getAssistantMessageCopyText === e.getAssistantMessageCopyText && t.turnFeedback === e.turnFeedback && t.responseComparisonByRowId === e.responseComparisonByRowId && t.localImages === e.localImages && t.stickyEnabled === e.stickyEnabled && t.followSuspended === e.followSuspended && t.conversationMaxWidthCss === e.conversationMaxWidthCss && t.bottomInsetPx === e.bottomInsetPx && t.hasStandaloneSidecar === e.hasStandaloneSidecar;
}
var dmv = L({
  "composerReactTranscriptHostStore.js"() {
    "use strict";

    E(), Rt(), iKl();
  }
});
function Agw(t) {
  return {
    ...t.bindings,
    stickyEnabled: t.stickyEnabled,
    followSuspended: t.followSuspended,
    conversationMaxWidthCss: t.conversationMaxWidthCss,
    bottomInsetPx: t.bottomInsetPx,
    hasStandaloneSidecar: t.hasStandaloneSidecar
  };
}
function Rgw(t) {
  const e = Igw(t.snapshot),
    n = vAs(void 0),
    i = vAs(void 0);
  return {
    session: {
      source: t.source,
      host: e,
      planeHandle: n,
      currentRowId: i,
      history: t.history,
      runtime: t.runtime,
      geometryEpoch: t.geometryEpoch,
      scrollRestore: t.scrollRestore,
      config: t.config,
      keyboardNav: t.keyboardNav,
      commands: t.commands,
      renderTranscriptRowOverride: t.renderTranscriptRowOverride,
      streamInEnter: t.streamInEnter,
      renderHostRow: t.renderHostRow
    },
    publish: r => e.publish(r),
    dispose: () => {
      e.dispose(), n.dispose(), i.dispose();
    }
  };
}
var Pgw = L({
  "createComposerReactTranscriptSession.js"() {
    "use strict";

    E(), dmv(), iKl();
  }
});
function rKl(t) {
  _As !== void 0 && Ut.clearTimeout(_As), oKl = t, _As = Ut.setTimeout(() => {
    oKl = void 0, _As = void 0;
  }, hmv);
}
function sKl(t) {
  return oKl === t;
}
var hmv,
  oKl,
  _As,
  bAs = L({
    "composerTranscriptHumanEnter.js"() {
      "use strict";

      E(), Ns(), hmv = 1e3;
    }
  });
function Mgw(t) {
  return `activity:${t.bubbleId}:tool:${t.toolCallId}`;
}
function Dgw(t) {
  const e = [];
  for (const n of t.requests) {
    const i = n.toolCallId;
    if (i === void 0 || i.length === 0) continue;
    const r = t.resolveBubbleId(i);
    r === void 0 || r.length === 0 || e.push({
      requestId: n.id,
      toolCallId: i,
      bubbleId: r,
      rowKey: Mgw({
        bubbleId: r,
        toolCallId: i
      })
    });
  }
  return e;
}
function Ngw(t) {
  if (t.rows.some(e => e.key === t.preferredRowKey)) return {
    rowKey: t.preferredRowKey,
    expandRowIds: []
  };
  for (const e of t.rows) {
    const n = e.reactRow;
    if (n?.kind === "activityGroup" && n.sourceIds.includes(t.bubbleId)) return {
      rowKey: e.key,
      expandRowIds: [n.rowId]
    };
  }
}
function Lgw(t) {
  for (const e of t.targets) {
    if (t.revealedRequestIds.has(e.requestId)) continue;
    const n = Ngw({
      preferredRowKey: e.rowKey,
      bubbleId: e.bubbleId,
      rows: t.rows
    });
    n !== void 0 && t.ensureExpanded(n.expandRowIds) && (t.revealedRequestIds.add(e.requestId), t.reveal(n.rowKey));
  }
}
var Ogw = L({
    "composerMcpElicitationReveal.js"() {
      "use strict";

      E();
    }
  }),
  pmv,
  Fgw = L({
    "composerTranscriptStreamIn.js"() {
      "use strict";

      E(), pmv = class {
        constructor(t) {
          this.shouldTrack = t, this.seen = new Set(), this.armed = new Set(), this.seeded = !1;
        }
        sync(t) {
          if (!this.seeded) {
            this.seeded = !0;
            for (const n of t) this.seen.add(n);
            return;
          }
          const e = new Set(t);
          for (const n of e) this.seen.has(n) || (this.seen.add(n), this.shouldTrack(n) && this.armed.add(n));
          for (const n of [...this.seen]) e.has(n) || (this.seen.delete(n), this.armed.delete(n));
        }
        shouldEnter(t) {
          return this.armed.has(t);
        }
        markEntered(t) {
          this.armed.delete(t);
        }
      };
    }
  });
function Bgw(t, e) {
  const n = as(),
    i = Hp();
  i.set(yAs, GGt);
  const r = ja(i, yAs),
    s = o => {
      i.set(yAs, o);
    };
  return jn(() => {
    const o = t(),
      a = e();
    if (!o) {
      s(GGt);
      return;
    }
    const l = n.videoAnnotationService;
    let c = !1;
    const u = () => {
        c || s(l.getAnnotations(o));
      },
      d = async () => {
        c || (await l.ensureLoaded(o, a), u());
      };
    u();
    const h = l.onDidChange(f => {
        f === o && u();
      }),
      p = n.cloudAgentStorageService.getCloudAgentStateProperty({
        bcId: o,
        composerId: a
      }).event(() => {
        d();
      });
    d(), Zn(() => {
      c = !0, h.dispose(), p.dispose();
    });
  }), r;
}
var yAs,
  Ugw = L({
    "useCloudAgentVideoAnnotations.js"() {
      "use strict";

      E(), Rt(), Fm(), _i(), Vo(), o_(), yAs = ys(GGt);
    }
  });
function jgw(t) {
  return t >= 26e3 && t <= 26999 || t >= 5870 && t <= 5890 ? !0 : t === 2375 || t === 5901 || t === 50052;
}
function mmv(t) {
  if (!Nrl(t)) return;
  let e;
  try {
    e = new URL(t);
  } catch {
    return;
  }
  if (e.protocol !== "http:" && e.protocol !== "https:") return;
  const n = e.port !== "" ? Number.parseInt(e.port, 10) : e.protocol === "https:" ? 443 : 80;
  if (!Number.isInteger(n) || n <= 0 || n > 65535 || jgw(n)) return;
  const i = gmv.has(e.hostname) ? "127.0.0.1" : e.hostname;
  return {
    protocol: e.protocol,
    remoteHost: i,
    remotePort: n,
    suffix: `${e.pathname}${e.search}${e.hash}`
  };
}
function aKl(t, e) {
  const n = $gw(t);
  return n === void 0 ? `${(/^[a-z][a-z0-9+.-]*:\/\//i.test(t) ? t : `${e.protocol}//${t}`).replace(/\/+$/, "")}${e.suffix}` : `${e.protocol}//${e.remoteHost}:${n}${e.suffix}`;
}
function $gw(t) {
  const e = /:(\d{1,5})\/?$/.exec(t);
  if (e === null) return;
  const n = Number.parseInt(e[1], 10);
  return n > 0 && n <= 65535 ? n : void 0;
}
function fmv(t) {
  let e;
  try {
    e = new URL(t);
  } catch {
    return "invalid";
  }
  return e.protocol !== "http:" && e.protocol !== "https:" ? "invalid" : Nrl(t) ? e.hostname.endsWith(".localhost") ? "loopback-vhost" : "loopback" : "not-loopback";
}
var gmv,
  Hgw = L({
    "previewTunnel.js"() {
      "use strict";

      E(), lp(), gmv = new Set(["0.0.0.0", "[::]", "[::1]"]);
    }
  });
import { jsx as Wgw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Ggw(t) {
  const {
    bcId: e,
    absolutePath: n,
    aiService: i,
    clipboardService: r,
    notificationService: s,
    cursorCredsService: o,
    cursorAuthenticationService: a,
    adminSettingsService: l
  } = t.instantiationService.invokeFunction(u => ({
    bcId: t.bcId,
    absolutePath: t.absolutePath,
    aiService: u.get(Ql),
    clipboardService: u.get(Wf),
    notificationService: u.get($r),
    cursorCredsService: u.get(Fv),
    cursorAuthenticationService: u.get(ts),
    adminSettingsService: u.get(fb)
  }));
  function c({
    onOpenChange: u
  }) {
    return Wgw(NMg, {
      absolutePath: n,
      adminSettingsService: l,
      aiService: i,
      bcId: e,
      clipboardService: r,
      cursorAuthenticationService: a,
      cursorCredsService: o,
      notificationService: s,
      onOpenChange: u
    });
  }
  return c;
}
var qgw = L({
  "createArtifactShareTopBarActions.react.js"() {
    "use strict";

    E(), M_(), Gs(), jc(), s_(), Jy(), Rs(), LMg();
  }
});
function vmv(t, e) {
  return {
    viewImages: (n, i, r) => {
      const s = n.map(o => ({
        src: o.src,
        alt: o.alt,
        path: o.path
      }));
      RVl({
        bcId: r?.bcId,
        images: s,
        initialIndex: i,
        instantiationService: t.instantiationService,
        portalElement: t.portalElement
      });
    },
    playVideo: ({
      videoUrl: n,
      chapters: i,
      annotation: r,
      title: s,
      bcId: o,
      absolutePath: a,
      localPath: l
    }) => {
      const c = pV.get(t.window) ?? t.window.document.body,
        u = typeof o == "string" && typeof a == "string" && l === void 0 && pCe(o) ? Ggw({
          bcId: o,
          absolutePath: a,
          instantiationService: t.instantiationService
        }) : void 0;
      LQt({
        annotation: r,
        videoUrl: n,
        chapters: i,
        title: s,
        topBarActions: u,
        onVideoContextMenu: d => {
          tKg({
            contextMenuService: t.contextMenuService,
            event: d,
            sections: LEs({
              kind: "video",
              src: n,
              artifactPath: l === void 0 ? a : void 0,
              localPath: l
            }, {
              instantiationService: t.instantiationService,
              artifactAgentId: o,
              agentReference: e?.()
            }),
            portalElement: c
          });
        },
        instantiationService: t.instantiationService,
        portalElement: c,
        document: c.ownerDocument
      });
    }
  };
}
function _mv(t, e) {
  const n = t.artifactCacheService,
    i = new aa(o => n.resolveArtifactUrl(e() ?? "", o)),
    r = new aa((o, a) => n.fetchArtifactBytes(e() ?? "", o, a)),
    s = new aa(o => n.getArtifactBytes(e() ?? "", o));
  return jn(() => {
    const o = e() ?? "";
    i.set(a => n.resolveArtifactUrl(o, a)), r.set((a, l) => n.fetchArtifactBytes(o, a, l)), s.set(a => n.getArtifactBytes(o, a));
  }), {
    resolveUrlReactive: i,
    fetchBytesReactive: r,
    getBytesReactive: s
  };
}
function bmv(t) {
  const e = t.backgroundComposerData;
  if (e !== void 0) return e.isArchived || e.isKilled === !0 || e.status === Io.EXPIRED || e.status === Io.ERROR;
}
function lKl(t, e) {
  return `${t}|${e.remoteHost}|${e.remotePort}`;
}
function ymv(t) {
  return t.experimentService.checkFeatureGate("cloud_agent_preview_port_forward", {
    disableExposureLog: !0
  });
}
async function cKl(t, e, n, i) {
  const r = t.structuredLogService;
  let s;
  try {
    const d = e();
    if (d === void 0 || d.isDisposed) return;
    s = await AG(d.workspaceFactory, Oc.Unknown, tme);
  } catch (d) {
    r.error("background_composer", "[previewTunnel] failed to resolve the agent workspace", d instanceof Error ? d : void 0, i);
    return;
  }
  const o = e();
  if (o === void 0 || o.isDisposed) {
    r.warn("background_composer", "[previewTunnel] agent unloaded while the workspace materialized", i);
    return;
  }
  let a = hKl.get(s);
  a === void 0 && (a = new Map(), hKl.set(s, a));
  const l = a,
    c = lKl(i.bcId, n);
  let u = l.get(c);
  if (u === void 0) {
    const d = {
      promise: zgw(t, s, n, i).then(h => (h === void 0 && l.get(c) === d && l.delete(c), h)),
      disposeIfCurrent: () => {
        l.get(c) === d && (l.delete(c), d.promise.then(h => h?.dispose()));
      }
    };
    l.set(c, d), u = d;
  }
  return u;
}
async function zgw(t, e, n, i) {
  const r = t.structuredLogService;
  try {
    r.debug("background_composer", "[previewTunnel] opening preview tunnel", i);
    const o = e.instantiationService.invokeFunction(l => l.get(e5)).openTunnel(void 0, n.remoteHost, n.remotePort);
    if (o === void 0) {
      r.warn("background_composer", "[previewTunnel] tunnel unavailable: no tunnel provider on the agent workspace (no live VM connection?), or another forward for this port is mid-creation", i);
      return;
    }
    const a = await Xd(Promise.resolve(o), dKl, () => {
      Promise.resolve(o).then(l => {
        l !== void 0 && typeof l != "string" && l.dispose();
      });
    });
    if (a === void 0) {
      r.warn("background_composer", `[previewTunnel] tunnel did not open within ${dKl}ms or provider returned nothing`, i);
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
async function Vgw(t, e, n) {
  const i = t.structuredLogService;
  if (!ymv(t)) return i.debug("background_composer", "[previewTunnel] port forwarding disabled by gate; opening Desktop tab"), !1;
  const r = fmv(n),
    s = mmv(n);
  if (s === void 0) return i.info("background_composer", "[previewTunnel] preview URL is not tunnelable; opening Desktop tab", {
    hrefClass: r
  }), !1;
  const o = e();
  if (o === void 0 || o.isDisposed) return i.info("background_composer", "[previewTunnel] no live agent reference for transcript; opening Desktop tab", {
    hrefClass: r,
    hasRef: o !== void 0
  }), !1;
  const a = o.header.id;
  if (bmv(o) === !0) return i.info("background_composer", "[previewTunnel] run is terminal (VM gone); opening Desktop tab", {
    bcId: a,
    hrefClass: r
  }), !1;
  const l = {
      bcId: a,
      hrefClass: r,
      remotePort: s.remotePort
    },
    c = lKl(a, s);
  if (SAs.has(c)) return i.debug("background_composer", "[previewTunnel] ignoring click: an open for this preview is already in flight", l), !0;
  SAs.add(c);
  try {
    const u = await cKl(t, e, s, l),
      d = u === void 0 ? void 0 : await u.promise;
    if (d === void 0) return !1;
    const h = aKl(d.localAddress, s);
    return i.info("background_composer", "[previewTunnel] opening forwarded preview", l), pKl.add(c), wie(t.openerService, h), !0;
  } finally {
    SAs.delete(c);
  }
}
async function uKl(t) {
  try {
    return await fetch(t, {
      mode: "no-cors",
      cache: "no-store",
      signal: AbortSignal.timeout(Smv)
    }), !0;
  } catch {
    return !1;
  }
}
async function Kgw(t, e, n) {
  if (!ymv(t)) return;
  const i = mmv(n);
  if (i === void 0) return;
  const r = e();
  if (r === void 0 || r.isDisposed || !pKl.has(lKl(r.header.id, i))) return;
  const s = {
      bcId: r.header.id,
      hrefClass: fmv(n),
      remotePort: i.remotePort
    },
    o = await cKl(t, e, i, s);
  if (o === void 0) return;
  const a = await o.promise;
  if (a === void 0) return;
  if (await uKl(aKl(a.localAddress, i))) return !0;
  o.disposeIfCurrent();
  const l = await cKl(t, e, i, s),
    c = l === void 0 ? void 0 : await l.promise;
  if (c === void 0) return;
  const u = await uKl(aKl(c.localAddress, i));
  return u || t.structuredLogService.debug("background_composer", "[previewTunnel] probe through fresh tunnel failed; reporting preview offline", s), u;
}
function Ygw(t, e, n, i) {
  const r = vmv(t, () => i?.()),
    {
      resolveUrlReactive: s,
      fetchBytesReactive: o,
      getBytesReactive: a
    } = _mv(t, e),
    l = (u, d, h, p) => {
      const f = n?.().get(h),
        g = f ? L7a(f) : d,
        _ = h.split(/[/\\]/).pop() || h,
        b = e();
      r.playVideo({
        videoUrl: u,
        chapters: g,
        annotation: f,
        title: _,
        bcId: b,
        absolutePath: h,
        localPath: p
      });
    },
    c = G8l({
      resolveUrlReactive: s,
      fetchBytesReactive: o,
      getBytesReactive: a,
      enableLocalImageRouting: !0,
      copyToClipboard: u => {
        t.clipboardService.writeText(u);
      },
      downloadArtifact: u => {
        const d = e();
        d !== void 0 && nKg({
          agentId: d,
          absolutePath: u
        }, t);
      },
      onView: (u, d) => {
        r.viewImages(u.map(h => ({
          src: h.resolvedUrl,
          alt: h.alt,
          path: h.artifactPath
        })), d, {
          bcId: e()
        });
      },
      onPlay: l,
      openPreview: u => {
        const d = e();
        if (d !== void 0 && pCe(d)) {
          Vgw(t, () => i?.(), u).then(h => {
            h || wie(t.openerService, AKt({
              kind: "cloud",
              id: d,
              view: "desktop"
            }));
          });
          return;
        }
        wie(t.openerService, u);
      },
      probePreviewUrl: async u => {
        const d = e();
        if (d !== void 0 && pCe(d)) {
          const h = i?.();
          if (h === void 0) return;
          const p = bmv(h);
          return p === void 0 ? void 0 : p ? !1 : Kgw(t, () => i?.(), u);
        }
        return uKl(u);
      },
      startPreview: i === void 0 ? void 0 : u => {
        const d = i();
        d === void 0 || d.isDisposed || d.submitMessage(oOk(u));
      }
    });
  return {
    customComponents: () => e() ? c : void 0,
    openArtifactVideo: async u => {
      const d = e();
      if (d === void 0) return !1;
      let h;
      try {
        h = (await t.artifactCacheService.resolveArtifactUrl(d, u)).url;
      } catch {
        return !1;
      }
      return l(h, [], u), !0;
    }
  };
}
var Smv,
  dKl,
  SAs,
  hKl,
  pKl,
  kmv = L({
    "artifactMarkdownWiring.js"() {
      "use strict";

      E(), lp(), Rt(), _i(), Cbe(), Xn(), PO(), Hu(), Eie(), zd(), $ze(), Hgw(), R2(), FEt(), Ug(), PVl(), m6i(), wut(), qgw(), bUl(), OQt(), Smv = 3e3, dKl = 1e4, SAs = new Set(), hKl = new WeakMap(), pKl = new Set();
    }
  });
function Xgw(t) {
  const {
    workspaceContextService: e,
    fileService: n
  } = t;
  return {
    resolveLocalImage: async s => {
      const o = e.resolveRelativePath(s);
      if (!o) throw new Error(`Cannot resolve path: ${s}`);
      return (await n.readFile(o)).value.buffer;
    },
    watchLocalImage: (s, o) => {
      const a = e.resolveRelativePath(s);
      if (!a) return () => {};
      const l = d => {
        d.contains(a, 0, 1) && o();
      };
      if (e.getWorkspaceFolder(a)) {
        const d = n.onDidFilesChange(l);
        return () => d.dispose();
      }
      const c = n.createWatcher(a, {
          recursive: !1,
          excludes: [],
          filter: 6
        }),
        u = c.onDidChange(l);
      return () => {
        u.dispose(), c.dispose();
      };
    }
  };
}
var Qgw = L({
    "localAgentImageResolution.js"() {
      "use strict";

      E();
    }
  }),
  wmv,
  mKl,
  kAs = L({
    "richLinkPresentationProvider.js"() {
      "use strict";

      E(), lp(), Rt(), lp(), wmv = [...Osl, {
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
      }], mKl = X9a({
        rules: wmv,
        fallbackPresentation: {
          icon: {
            name: "globe"
          }
        }
      });
    }
  });
async function fKl(t, e, n, i) {
  const r = o1k(t, e);
  if (r !== void 0) return JPn(r);
  const s = s1k(t);
  if (s === void 0) return;
  const o = await n?.(s);
  if (o !== void 0) return o;
  if (!r1k(t) || i === void 0) return;
  const a = await i();
  if (a !== void 0) return JPn({
    storeId: a,
    canvasId: s
  });
}
function Zgw(t) {
  return e => !Nes(e) || !t.isGateEnabled() ? !1 : ((async () => {
    const n = pd(t.waitMs);
    let i;
    try {
      i = await Promise.race([t.fetchRoots().catch(() => {}), n.then(() => {}, () => {})]);
    } finally {
      n.cancel();
    }
    const r = await fKl(e, i ?? [], t.lookupByCanvasId, t.resolveUserStoreId);
    r !== void 0 && (await t.openCloudCanvas(r));
  })().catch(() => {}), !0);
}
var Jgw = L({
  "canvasStorePathClick.js"() {
    "use strict";

    E(), zo(), Xn(), STe();
  }
});
function Cmv(t, e, n, i = Tmv) {
  if (!e) return at.None;
  let r = !1,
    s,
    o;
  const a = i(() => {
    r || (s = t.subscribeToCloudSubagentHeader(e, "conversation"), t.ensureLoadableCloudSubagent(e).then(() => {
      if (r) return;
      o = t.getAgentHeader(e)?.status.onChange(n), n();
    }).catch(() => {}));
  });
  return {
    dispose: () => {
      r = !0, a.dispose(), o?.dispose(), s?.dispose();
    }
  };
}
var Tmv,
  Emv = L({
    "cloudSubagentHeaderSubscription.js"() {
      "use strict";

      E(), Xn(), Ve(), Tmv = t => mAe(t);
    }
  });
function evw(t) {
  return t?.query || void 0;
}
function tvw(t) {
  return t?.relativeWorkspacePath ? Yu(t.relativeWorkspacePath) : void 0;
}
function Imv(t) {
  return !t || t === "." ? "current directory" : Kes(t) ? "terminals" : Yu(t);
}
function nvw(t, e) {
  if (e) switch (t) {
    case St.READ_FILE:
      {
        const n = e;
        if (!n?.relativeWorkspacePath) return;
        if (dGm(n.relativeWorkspacePath)) return "tool output";
        const i = JCt(n.relativeWorkspacePath);
        if (i) return `${i.id}`;
        const r = Yu(n.relativeWorkspacePath);
        return n.readEntireFile === !0 ? r : n.startLineOneIndexed !== void 0 && n.endLineOneIndexedInclusive !== void 0 ? `${r} L${n.startLineOneIndexed}-${n.endLineOneIndexedInclusive}` : r;
      }
    case St.LIST_DIR:
      return Imv(e?.directoryPath);
    case St.EDIT_FILE:
    case St.EDIT_FILE_V2:
    case St.DELETE_FILE:
    case St.REAPPLY:
      return tvw(e);
    case St.FILE_SEARCH:
    case St.SEMANTIC_SEARCH_FULL:
    case St.READ_SEMSEARCH_FILES:
    case St.SEARCH_SYMBOLS:
    case St.DEEP_SEARCH:
      return evw(e);
    case St.RIPGREP_SEARCH:
      {
        const n = e,
          i = [];
        return n?.patternInfo?.pattern && i.push(n.patternInfo.pattern), n?.options?.includePattern?.pattern && i.push(`(${n.options.includePattern.pattern})`), i.join(" ") || void 0;
      }
    case St.RIPGREP_RAW_SEARCH:
      {
        const n = e;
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
    case St.GO_TO_DEFINITION:
      return e?.symbol || void 0;
    case St.TODO_READ:
    case St.TODO_WRITE:
      return "to-do list";
    case St.WEB_SEARCH:
      return e?.searchTerm || void 0;
    case St.LIST_DIR_V2:
      return Imv(e?.targetDirectory);
    case St.READ_FILE_V2:
      {
        const n = e;
        if (!n?.targetFile) return;
        if (dGm(n.targetFile)) return "tool output";
        const i = JCt(n.targetFile);
        if (i) return `${i.id}`;
        const r = Yu(n.targetFile);
        return n.offset !== void 0 && n.limit !== void 0 ? `${r} L${n.offset}-${n.offset + n.limit}` : r;
      }
    case St.GLOB_FILE_SEARCH:
      return e?.globPattern || void 0;
    case St.READ_LINTS:
      {
        const n = e;
        if (!n?.path) return;
        let i;
        if (n.path.endsWith("/")) {
          const r = n.path.slice(0, -1).split("/").pop();
          i = r ? `${r}/` : void 0;
        } else i = n.path.split("/").pop() || void 0;
        return i ? `in ${i}` : void 0;
      }
    case St.RUN_TERMINAL_COMMAND_V2:
    case St.FETCH_RULES:
    case St.WEB_FETCH:
    case St.MCP:
    case St.BACKGROUND_COMPOSER_FOLLOWUP:
    case St.KNOWLEDGE_BASE:
    case St.FETCH_PULL_REQUEST:
    case St.CREATE_DIAGRAM:
    case St.FIX_LINTS:
    case St.TASK:
    case St.AWAIT_TASK:
    case St.AWAIT:
    case St.CREATE_PLAN:
    case St.LIST_MCP_RESOURCES:
    case St.READ_MCP_RESOURCE:
    case St.READ_PROJECT:
    case St.UPDATE_PROJECT:
    case St.TASK_V2:
    case St.UNSPECIFIED:
    case St.CALL_MCP_TOOL:
    case St.APPLY_AGENT_DIFF:
    case St.ASK_QUESTION:
    case St.SWITCH_MODE:
    case St.GENERATE_IMAGE:
    case St.COMPUTER_USE:
    case St.WRITE_SHELL_STDIN:
    case St.RECORD_SCREEN:
    case St.REPORT_BUGFIX_RESULTS:
    case St.AI_ATTRIBUTION:
    case St.MCP_AUTH:
    case St.CONNECT_SCM:
    case St.REFLECT:
    case St.GET_MCP_TOOLS:
    case St.SEND_TO_USER:
      return;
    default:
      QL(t);
  }
}
function ivw(t, e, n) {
  if (n === "loading") return t[0];
  switch (e) {
    case "loading":
      return t[0];
    case "completed":
    case void 0:
      return t[1];
    case "error":
    case "cancelled":
      return t[2];
    default:
      QL(e);
  }
}
function rvw(t, e, n, i) {
  const r = nvw(t, e);
  if (r === void 0 && i?.includeVerbWithoutDetails === !1) return;
  const s = II0(t, e),
    o = ivw(s, n, i?.verbForm ?? "status");
  return r ? `${o} ${r}` : o;
}
var svw = L({
  "toolStatusText.js"() {
    "use strict";

    E(), zo(), Lu(), gE(), Gl(), Zrg();
  }
});
function xmv(t, e = 20) {
  return t.length > e ? t.slice(0, e) + "..." : t;
}
function ovw(t) {
  const n = t.replace(/\\/g, "/").split("/");
  return n[n.length - 1] || t;
}
function avw(t, e = 30) {
  return t.length > e ? t.slice(0, e) + "..." : t;
}
function lvw(t) {
  if (t.relativeWorkspacePath) {
    const e = ovw(t.relativeWorkspacePath);
    return `Awaiting approval to edit ${avw(e)}`;
  }
}
function Amv(t, e) {
  if (t.parsingResult && !t.parsingResult.parsingFailed) {
    const i = e.cachedServerConfig?.runTerminalServerConfig?.compositeShellCommands ?? [],
      r = cFf(t.parsingResult.executableCommands, i);
    if (r.length > 0) {
      const s = r.join(", ");
      return `Awaiting approval to run ${xmv(s)}`;
    }
  }
  if (t.command) {
    const n = t.command.trim();
    return `Awaiting approval to run ${xmv(n)}`;
  }
}