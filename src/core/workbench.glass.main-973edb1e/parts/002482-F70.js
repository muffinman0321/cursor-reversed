function F70(t) {
  const e = t.restoreSlot?.get();
  if (e === void 0) return {
    viewport: t.initialViewport,
    pending: void 0
  };
  const n = t.rows.map(o => ({
      rowId: o.rowId,
      identity: o.identity,
      heightPx: e9l(o.parts),
      gapAfterPx: o.gapAfterPx ?? t.config.gapPx
    })),
    i = t.initialViewport.viewportHeightPx,
    r = u9l({
      saved: e,
      rows: n,
      viewportHeightPx: i
    }),
    s = e.kind === "anchor" && r.targetRowId === void 0 ? e : void 0;
  return {
    viewport: s === void 0 ? r.viewport : u9l({
      saved: {
        kind: "bottom"
      },
      rows: n,
      viewportHeightPx: i
    }).viewport,
    pending: s
  };
}
function B70(t, e) {
  const n = Kws({
      anchor: t.anchor,
      rows: e.map(r => r.identity)
    }),
    i = n === void 0 ? void 0 : e[n];
  return i === void 0 ? void 0 : {
    kind: "row",
    rowId: i.rowId,
    edgeOffsetPx: t.anchor.viewportOffsetPx
  };
}
function U70(t) {
  return t.mode.kind === "anchored" ? {
    target: {
      kind: "row",
      rowId: t.mode.rowId,
      edgeOffsetPx: t.mode.edgeOffsetPx
    },
    reissuesLeft: S9l
  } : void 0;
}
function j70(t, e) {
  const {
      rowId: n,
      edgeOffsetPx: i
    } = t.target,
    r = e.offsetOf(n);
  if (r === void 0) return "gone";
  if (Math.abs(r - e.viewport.scrollTopPx - i) < AR) return "landed";
  const s = e.viewport.mode;
  return s.kind === "anchored" && s.rowId === n && Math.abs(s.edgeOffsetPx - i) < AR ? "holding" : "reissue";
}
function $70(t, e, {
  readerMoved: n
}) {
  if (t.rows.length === 0 || t.viewport.viewportHeightPx <= 0 || !n) return;
  const i = new Map(e.map(a => [a.rowId, a.identity])),
    r = [],
    s = [];
  for (const [a, l] of t.rows.entries()) {
    const c = i.get(l.rowId),
      u = t.offsetOf(l.rowId);
    if (c === void 0 || u === void 0) return;
    r.push(c), s.push({
      index: a,
      start: u,
      end: u + l.heightPx
    });
  }
  const o = t.totalSizePx - t.viewport.viewportHeightPx - t.viewport.scrollTopPx;
  return nUg({
    isPinnedToBottom: t.viewport.mode.kind === "pinned-bottom",
    isAutoScrollDisabled: !1,
    isAtBottom: o <= d9l,
    measurements: s,
    rows: r,
    scrollOffset: t.viewport.scrollTopPx
  });
}
var S9l,
  H70 = L({
    "viewport-restore-bridge.ts"() {
      "use strict";

      E(), ZQt(), EAt(), iUg(), S9l = 8;
    }
  });
import { useCallback as k9l, useLayoutEffect as YUg, useMemo as XUg, useRef as dBe, useState as W70, useSyncExternalStore as G70 } from "./react-runtime/react/esm-index-production.js";
import { flushSync as q70 } from "./react-runtime/react-dom/esm-index-production.js";
function QUg(t) {
  const e = requestAnimationFrame(t);
  return () => {
    cancelAnimationFrame(e);
  };
}
function ZUg(t, e) {
  const [n] = W70(() => {
      const {
        viewport: k,
        pending: w
      } = F70(t);
      return {
        controller: new KUg({
          ...t,
          initialViewport: k
        }, cCs),
        viewport: k,
        pending: w,
        settling: w === void 0 && t.restoreSlot?.get() !== void 0 ? U70(k) : void 0
      };
    }),
    i = n.controller,
    r = dBe(n.pending),
    s = dBe(n.settling),
    o = dBe(i.getInteractionState().scrollInputCount),
    a = dBe(!1),
    l = k9l(() => a.current || i.getInteractionState().scrollInputCount !== o.current, [i]),
    c = dBe(t.rows),
    u = G70(i.subscribe, i.getSnapshot, i.getSnapshot),
    d = dBe(e),
    h = dBe(t.restoreSlot),
    p = dBe(null),
    f = dBe(new Map()),
    g = dBe(-1),
    _ = k9l(() => {
      const k = $70(i.getSnapshot().geometry, c.current, {
        readerMoved: l()
      });
      k !== void 0 && h.current?.set(k);
    }, [i, l]),
    b = dBe(void 0),
    y = k9l(k => {
      const w = b.current;
      w === k || typeof window > "u" || (w !== void 0 && window.removeEventListener("pagehide", w), k !== void 0 && window.addEventListener("pagehide", k), b.current = k);
    }, []);
  YUg(() => {
    const k = gB0({
      mint: (w, T) => d.current?.mint(w, T === "gesture" ? "disclosure-gesture" : "disclosure-settled"),
      schedule: (w, T) => ({
        dispose: cCs.scheduleDeadline(w, T)
      }),
      settleDelayMs: d.current?.disclosureSettleDelayMs
    });
    return p.current = k, i.mount(), () => {
      y(void 0), _(), i.unmount(), k.dispose(), p.current === k && (p.current = null);
    };
  }, [i, n.viewport, _, y]), YUg(() => {
    d.current = e;
    const k = i.getDebugState().lastPlan,
      w = k?.next.commitId === u.geometry.commitId ? k.defects : [];
    h.current = t.restoreSlot, y(t.restoreSlot === void 0 ? void 0 : _), c.current = t.rows;
    const T = t.followState ?? {
      kind: "active"
    };
    i.updateOptions({
      ...t,
      rows: CB0(t.rows, u.geometry),
      followState: T
    }), i.syncViewport();
    const I = r.current;
    if (I !== void 0) {
      const H = B70(I, t.rows);
      H !== void 0 ? (r.current = void 0, i.restoreTo(H), s.current = {
        target: H,
        reissuesLeft: S9l
      }) : l() && (r.current = void 0);
    }
    const A = s.current;
    if (A !== void 0) {
      const H = l() ? "gone" : j70(A, i.getSnapshot().geometry);
      H === "reissue" && A.reissuesLeft > 0 ? (s.current = {
        ...A,
        reissuesLeft: A.reissuesLeft - 1
      }, i.restoreTo(A.target)) : H !== "holding" && (s.current = void 0);
    }
    const P = u.geometry.commitId;
    if (e === void 0 || P === g.current) return;
    g.current = P;
    const M = vB0({
      defects: w,
      geometry: u.geometry
    });
    if (M.length === 0 && f.current.size === 0) return;
    const N = e.readLiveRevisions(),
      O = bB0({
        stateByRowId: f.current,
        liveRevisions: N
      });
    if (M.length === 0) {
      f.current = O;
      return;
    }
    const U = p.current,
      j = new Set(M.map(H => H.rowId).filter(H => U?.hasOpenBurst(H) === !0)),
      $ = _B0({
        rejections: M,
        liveRevisions: N,
        stateByRowId: O,
        nowMs: cCs.now(),
        capExemptRowIds: j
      });
    f.current = $.nextStateByRowId;
    for (const H of $.invalidateRowIds) e.mint(H, "local-growth");
  });
  const S = XUg(() => ({
    rowRef: k => i.getRowRef(k),
    rowRefs: k => i.getRowRefs(k),
    scrollElementRef: i.scrollElementRef,
    planeElementRef: i.planeElementRef,
    scrollTo: k => i.scrollTo(k),
    navigate: k => {
      const w = i.navigate(k);
      return w.kind === "started" && (a.current = !0), w;
    },
    reportMeasurement: (k, w) => i.reportMeasurement(k, w),
    writeUserInputProxyOffset: k => {
      i.writeUserInputProxyOffset(k);
    },
    preserveAnchor: k => i.preserveAnchor(k),
    setBottomOverscrollPx: i.setBottomOverscrollPx,
    getInteractionState: i.getInteractionState,
    getDebugState: i.getDebugState,
    hasPendingRestore: () => r.current !== void 0 && !l(),
    notifyDisclosureGesture: k => {
      p.current?.notifyGesture(k);
    }
  }), [i, l]);
  return {
    snapshot: u,
    handle: S
  };
}
function JUg(t, e) {
  const {
    snapshot: n,
    handle: i
  } = ZUg(t, e);
  return XUg(() => ({
    ...n,
    ...i
  }), [n, i]);
}
function z70(t, e) {
  const {
    snapshot: n,
    handle: i
  } = ZUg(t, e);
  return [n, i];
}
var ejg,
  cCs,
  tjg = L({
    "use-virtual-plane.ts"() {
      "use strict";

      E(), TB0(), O70(), sUg(), BUg(), lUg(), H70(), ejg = FUg(t => QUg(t)), cCs = {
        now: () => performance.now(),
        reducedMotion: () => typeof globalThis.matchMedia == "function" && globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches ? {
          kind: "reduce"
        } : {
          kind: "no-preference"
        },
        createResizeObserver: t => new ResizeObserver(n => {
          const i = n.map(r => {
            const s = r.borderBoxSize[0];
            return {
              target: r.target,
              heightPx: s?.blockSize ?? r.target.getBoundingClientRect().height
            };
          });
          t(i);
        }),
        queueObserverMicrotask: t => {
          queueMicrotask(t);
        },
        scheduleDeadline: (t, e) => {
          const n = setTimeout(t, e);
          return () => {
            clearTimeout(n);
          };
        },
        requestFrame: QUg,
        isFrameClockPaused: () => document.visibilityState === "hidden",
        publishObserverUpdate: t => {
          q70(t);
        },
        readElementHeightPx: t => t.isConnected ? t.getBoundingClientRect().height : void 0,
        layoutBatch: ejg
      };
    }
  });
import { useCallback as V70, useLayoutEffect as K70, useMemo as Y70, useState as w9l, useSyncExternalStore as X70 } from "./react-runtime/react/esm-index-production.js";
import { jsx as uCs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Q70(t, e) {
  return {
    rowId: Jle(t.id),
    kind: ijg,
    revision: e,
    parts: [{
      kind: "measured",
      partId: rjg,
      estimatePx: Yws(t.estimatePx),
      committedPx: Wie(t.estimatePx),
      policy: rCs({
        lateGrowth: "admit"
      })
    }],
    presentation: "content",
    identity: {
      stableIdentity: t.id,
      rowKey: t.id,
      collapseStableKey: t.id,
      bubbleIds: []
    }
  };
}
function Z70() {
  const t = new Map(),
    e = new WeakMap();
  return {
    project: n => n.map(i => {
      const r = t.get(i.id);
      if (r != null && r.version === i.version && r.estimatePx === i.estimatePx) return r.model;
      const s = r == null ? JLi(0) : Y4l(r.revision),
        o = Q70(i, s);
      return e.set(o, {
        version: i.version,
        estimatePx: i.estimatePx,
        revision: s,
        model: o
      }), o;
    }),
    commit: n => {
      const i = new Set();
      for (const r of n) {
        const s = String(r.rowId);
        i.add(s);
        const o = e.get(r);
        o != null && t.set(s, o);
      }
      for (const r of t.keys()) i.has(r) || t.delete(r);
    }
  };
}
function njg({
  row: t,
  controller: e,
  children: n
}) {
  return uCs("div", {
    "data-plane-row": String(t.model.rowId),
    ref: e.rowRef(t.model.rowId),
    style: mUg({
      topPx: t.topPx
    }),
    children: n
  });
}
function J70(t) {
  const [e, n] = w9l(null),
    [i] = w9l(Z70),
    [r] = w9l(() => ({
      ...ojg,
      gapPx: Wie(t.gapPx ?? 0)
    })),
    s = Y70(() => uUg(e), [e]),
    o = X70(s.subscribe, s.read, s.read),
    a = i.project(t.rows);
  K70(() => {
    i.commit(a);
  });
  const l = t.isGenerating ?? !1,
    c = JUg({
      rows: a,
      epoch: o,
      initialViewport: {
        mode: {
          kind: "pinned-bottom"
        },
        scrollTopPx: 0,
        viewportHeightPx: 0
      },
      config: r,
      overscanRows: t.overscanRows ?? sjg,
      ...(t.overscanPx === void 0 ? {} : {
        overscanPx: t.overscanPx
      }),
      isGenerating: l,
      revisionCause: l ? "stream-delta" : "hydration"
    }),
    u = c.scrollElementRef,
    d = V70(p => {
      u(p), n(p);
    }, [u]),
    h = new Map();
  for (const p of t.rows) h.set(p.id, p.render);
  return uCs("div", {
    "aria-label": t.label,
    className: t.className,
    "data-testid": t.testId,
    ref: d,
    role: "log",
    style: {
      ...t.style,
      ...ajg
    },
    children: uCs("div", {
      ref: c.planeElementRef,
      style: pUg(c.totalSizePx),
      children: c.rows.map(p => {
        const f = String(p.model.rowId);
        return uCs(njg, {
          controller: c,
          row: p,
          children: h.get(f)?.()
        }, f);
      })
    })
  });
}
var ijg,
  rjg,
  sjg,
  ojg,
  ajg,
  ljg,
  e80 = L({
    "plane.tsx"() {
      "use strict";

      E(), aDe(), ZQt(), hUg(), gUg(), tjg(), ijg = "plane-row", rjg = ZLi("body"), sjg = 4, ojg = {
        nearBottomThresholdPx: 4,
        userInputWindowMs: 250,
        driftTolerancePx: 1
      }, ajg = {
        overflowY: "auto",
        overflowAnchor: "none",
        position: "relative"
      }, ljg = Object.assign(J70, {
        Row: njg
      });
    }
  }),
  dCs = L({
    "index.ts"() {
      E(), sUg(), lUg(), e80(), hUg(), gUg(), tjg();
    }
  });
function t80(t, e) {
  if (O1r(t)) return dbd(t, {
    pathDelimiter: e?.pathDelimiter ?? (La ? "\\" : "/"),
    selfAgentId: e?.selfAgentId,
    resolveAgentName: e?.resolveAgentName,
    fallbackAgentLabel: "Agent"
  });
}
function n80(t, e, n) {
  const i = t80(t, n);
  return i === void 0 ? e : {
    ...e,
    displayText: i
  };
}
function cjg(t = {}) {
  const e = t.pathDelimiter ?? (La ? "\\" : "/"),
    n = t.resolveAgentName,
    i = t.getSelfAgentId;
  return r => {
    const s = hzt(r),
      o = {
        clickable: ICi(s)
      };
    return O1r(s) ? n80(s, o, {
      pathDelimiter: e,
      selfAgentId: i?.(),
      resolveAgentName: n
    }) : o;
  };
}
var ujg = L({
  "agentStoreInlineCodeDisplay.js"() {
    "use strict";

    E(), _a(), zo(), Ri();
  }
});
function out(t) {
  return `${t.workspaceUrlKey}/${t.identifier}`;
}
function hCs(t) {
  let e;
  try {
    e = new URL(t);
  } catch {
    return;
  }
  if (e.protocol !== "http:" && e.protocol !== "https:" || !djg.has(e.hostname.toLowerCase())) return;
  const n = e.pathname.split("/").filter(Boolean);
  if (n.length < 3 || n.length > 4 || n[1] !== "issue") return;
  const i = (n[0] ?? "").toLowerCase();
  if (!hjg.test(i)) return;
  const r = pjg.exec(n[2] ?? ""),
    [, s, o] = r ?? [];
  if (s === void 0 || o === void 0) return;
  const a = Number.parseInt(o, 10);
  if (!Number.isSafeInteger(a)) return;
  const l = s.toUpperCase(),
    c = `${l}-${a}`;
  return {
    workspaceUrlKey: i,
    teamKey: l,
    number: a,
    identifier: c,
    canonicalUrl: `https://linear.app/${i}/issue/${c}`
  };
}
var djg,
  hjg,
  pjg,
  pCs = L({
    "linearIssueIdentity.js"() {
      "use strict";

      E(), djg = new Set(["linear.app", "www.linear.app"]), hjg = /^[a-z0-9][a-z0-9-]*$/, pjg = /^([A-Za-z][A-Za-z0-9]*)-([1-9][0-9]*)$/;
    }
  });
function i80(t, e) {
  const n = i => Math.max(I9l, e ?? i);
  switch (t) {
    case Nqt.NOT_CONNECTED:
    case Nqt.WORKSPACE_MISMATCH:
      return ["not_available", gjg];
    case Nqt.BUDGET_RESERVED:
      return ["budget_reserved", n(vjg)];
    case Nqt.RATE_LIMITED:
      return ["rate_limited", n(E9l)];
    case Nqt.UNSPECIFIED:
    case void 0:
      return ["error", mCs];
    default:
      return ["error", mCs];
  }
}
function r80(t) {
  return {
    identifier: t.identifier,
    title: t.title,
    url: t.url,
    stateName: t.stateName,
    stateType: t.stateType,
    stateColor: t.stateColor,
    assigneeName: t.assigneeName,
    assigneeAvatarUrl: t.assigneeAvatarUrl,
    projectName: t.projectName,
    teamName: t.teamName,
    priority: t.priority,
    priorityLabel: t.priorityLabel,
    updatedAtMs: t.updatedAt === void 0 ? void 0 : Number(t.updatedAt)
  };
}
var C9l,
  mjg,
  fjg,
  gjg,
  T9l,
  mCs,
  vjg,
  E9l,
  I9l,
  x9l,
  tOi,
  fCs,
  _jg = L({
    "linearIssueSummaryStore.js"() {
      "use strict";

      E(), qt(), Ve(), kt(), Un(), Gd(), Mu(), pf(), Rs(), bs(), pCs(), dPi(), C9l = 25, mjg = 300 * 1e3, fjg = 300 * 1e3, gjg = 900 * 1e3, T9l = 3600 * 1e3, mCs = 60 * 1e3, vjg = 30 * 1e3, E9l = 60 * 1e3, I9l = 5 * 1e3, x9l = {
        kind: "loading"
      }, tOi = gl("linearIssueSummaryStore"), fCs = class extends at {
        constructor(t, e) {
          super(), this._cursorAuthenticationService = t, this._experimentService = e, this._entries = new Map(), this._inFlight = new Set(), this._batcher = this._register(new BYt(out, n => this._fetch(n))), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event;
        }
        _now() {
          return Date.now();
        }
        getSummary(t) {
          return this._entries.get(out(t))?.state ?? x9l;
        }
        request(t) {
          const e = out(t);
          if (this._inFlight.has(e)) return;
          const n = this._entries.get(e);
          if (!(n !== void 0 && n.freshUntilMs > this._now())) {
            if (!this._experimentService.checkFeatureGate("glass_preview_linear_tickets", {
              disableExposureLog: !0
            })) {
              this._set(e, {
                kind: "unavailable",
                reason: "disabled"
              }, T9l);
              return;
            }
            this._inFlight.add(e), this._batcher.schedule(t);
          }
        }
        async _fetch(t) {
          const e = new Map();
          for (const i of t) {
            const r = e.get(i.workspaceUrlKey);
            r === void 0 ? e.set(i.workspaceUrlKey, [i]) : r.push(i);
          }
          const n = [];
          for (const i of e.values()) for (let r = 0; r < i.length; r += C9l) n.push(i.slice(r, r + C9l));
          await Promise.all(n.map(i => this._fetchChunk(i)));
        }
        async _fetchChunk(t) {
          const e = t[0]?.workspaceUrlKey;
          if (e !== void 0) try {
            const i = await (await this._cursorAuthenticationService.dashboardClient()).batchGetLinearIssueSummaries(new Bqa({
              workspaceUrlKey: e,
              identifiers: t.map(r => r.identifier)
            }));
            if (this._store.isDisposed) return;
            this._applyResponse(t, i);
          } catch (n) {
            if (this._store.isDisposed) return;
            this._applyFailure(t, n);
          } finally {
            for (const n of t) this._inFlight.delete(out(n));
          }
        }
        _applyResponse(t, e) {
          const n = new Set();
          for (const a of e.issues) {
            const l = t.find(c => c.identifier === a.identifier);
            l !== void 0 && (n.add(l.identifier), this._set(out(l), {
              kind: "known",
              summary: r80(a)
            }, mjg));
          }
          for (const a of e.missingIdentifiers) {
            const l = t.find(c => c.identifier === a);
            l !== void 0 && (n.add(a), this._set(out(l), {
              kind: "unavailable",
              reason: "missing"
            }, fjg));
          }
          const i = t.filter(a => !n.has(a.identifier));
          if (i.length === 0) return;
          const r = e.retryAfterMs === void 0 ? void 0 : Number(e.retryAfterMs),
            [s, o] = i80(e.unavailableReason, r);
          for (const a of i) this._set(out(a), {
            kind: "unavailable",
            reason: s
          }, o);
        }
        _applyFailure(t, e) {
          let n = "error",
            i = mCs;
          e instanceof Ts && (e.code === tr.Unimplemented ? (n = "disabled", i = T9l) : e.code === tr.ResourceExhausted && (n = "rate_limited", i = Math.max(I9l, Jqe(e, this._now()) ?? E9l)));
          for (const r of t) this._set(out(r), {
            kind: "unavailable",
            reason: n
          }, i);
        }
        _set(t, e, n) {
          this._entries.set(t, {
            state: e,
            freshUntilMs: this._now() + n
          }), this._onDidChange.fire(t);
        }
      }, fCs = Ae([F(0, ts), F(1, Pr)], fCs), Cn(tOi, fCs, 1, 1);
    }
  });
import { useCallback as gCs, useState as s80, useSyncExternalStore as o80 } from "./react-runtime/react/esm-index-production.js";
import { jsx as Gie, Fragment as a80, jsxs as TNn } from "./react-runtime/react/esm-jsx-runtime-production.js";
function l80(t) {
  const e = jh(tOi),
    n = out(t),
    i = gCs(s => {
      if (!e) return () => {};
      const o = e.onDidChange(a => {
        a === n && s();
      });
      return () => o.dispose();
    }, [n, e]),
    r = gCs(() => e?.getSummary(t) ?? x9l, [t, e]);
  return o80(i, r, r);
}
function c80({
  color: t
}) {
  return Gie("span", {
    "aria-hidden": !0,
    ...Ma(A9l.stateDot, t !== void 0 && A9l.stateDotColor(t))
  });
}
function u80({
  identity: t,
  nowMs: e,
  summary: n
}) {
  const i = n.title.trim(),
    r = n.assigneeName?.trim(),
    s = n.stateName?.trim(),
    o = n.projectName?.trim() || n.teamName?.trim(),
    a = n.updatedAtMs !== void 0 && Number.isFinite(n.updatedAtMs) ? `Updated ${bds(n.updatedAtMs, e)} ago` : void 0;
  return TNn("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-w5ewwj",
    "data-linear-issue": t.identifier,
    children: [TNn("span", {
      className: "glass-t0psk2 glass-euugli glass-j0a0fe glass-spwq11",
      children: [Gie(Jt, {
        color: "primary",
        size: "sm",
        weight: "medium",
        children: i || t.identifier
      }), i ? TNn(a80, {
        children: [" ", Gie("span", {
          className: "glass-t0psk2 glass-uxw1ft",
          children: Gie(Jt, {
            color: "secondary",
            size: "sm",
            children: t.identifier
          })
        })]
      }) : null]
    }), TNn("div", {
      className: "glass-78zum5 glass-1a02dak glass-6s0dn4 glass-vptqrk glass-nz9w4z glass-euugli",
      children: [s ? TNn("span", {
        className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-euugli glass-uxw1ft",
        "data-linear-state": n.stateType,
        children: [Gie(c80, {
          color: n.stateColor
        }), Gie(Jt, {
          color: "secondary",
          size: "sm",
          children: s
        })]
      }) : null, r ? TNn("span", {
        className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-euugli glass-uxw1ft",
        children: [Gie(rG, {
          alt: "",
          fallback: r.slice(0, 1).toUpperCase(),
          size: "xs",
          src: n.assigneeAvatarUrl
        }), Gie(Jt, {
          color: "secondary",
          size: "sm",
          truncate: !0,
          children: r
        })]
      }) : null, o ? Gie(Jt, {
        color: "secondary",
        size: "sm",
        truncate: !0,
        children: o
      }) : null, a ? Gie(Jt, {
        color: "tertiary",
        size: "sm",
        children: a
      }) : null]
    })]
  });
}
function d80({
  identity: t,
  summary: e
}) {
  return Gie(Evs, {
    children: Gie(h80, {
      identity: t,
      summary: e
    })
  });
}
function h80({
  identity: t,
  summary: e
}) {
  const n = cN();
  return Gie(u80, {
    identity: t,
    nowMs: n,
    summary: e
  });
}
function p80({
  children: t,
  identity: e
}) {
  const n = jh(tOi),
    [i, r] = s80(!1),
    s = l80(e),
    o = s.kind === "known" ? s.summary : void 0,
    a = gCs(() => {
      n?.request(e);
    }, [e, n]),
    l = gCs((c, u) => {
      r(c), c && o === void 0 && u.cancel();
    }, [o]);
  return Gie("span", {
    className: "glass-jp7ctv",
    onFocus: a,
    onPointerOver: a,
    children: Gie(vB, {
      content: o ? Gie(d80, {
        identity: e,
        summary: o
      }) : null,
      onOpenChange: l,
      open: i && o !== void 0,
      placement: "bottom-start",
      children: t
    })
  });
}
function m80({
  children: t,
  identity: e
}) {
  return jh(tOi) === void 0 ? t : Gie(p80, {
    identity: e,
    children: t
  });
}
var A9l,
  f80 = L({
    "linear-issue-link-hover-card.react.js"() {
      "use strict";

      E(), Rt(), nf(), MP(), _jg(), pCs(), i1(), Nc(), A9l = {
        stateDot: {
          kzqmXN: "glass-1xc55vz",
          kZKoxP: "glass-dk7pt",
          kmuXW: "glass-2lah0s",
          kaIpWk: "glass-1i4c3av",
          kWkggS: "glass-xa9ouo",
          $$css: !0
        },
        stateDotColor: t => [{
          kWkggS: t != null ? "glass-l8spv7" : t,
          $$css: !0
        }, {
          "--x-backgroundColor": t ?? void 0
        }]
      };
    }
  });
function g80(t) {
  const e = IAt(t) ?? Sjg;
  return {
    name: e.name,
    color: e.color
  };
}
function bjg(t) {
  return kjg[t];
}
function IAt(t) {
  return t === void 0 ? null : yjg[t];
}
function eZt(t) {
  return IAt(sme(t));
}
var yjg,
  Sjg,
  kjg,
  vCs = L({
    "pr-lifecycle-presentation.js"() {
      "use strict";

      E(), i7(), yjg = {
        merged: {
          name: "git-merge",
          color: "purple",
          label: "merged"
        },
        closed: {
          name: "git-pull-request-closed",
          color: "git-removed",
          label: "closed"
        },
        draft: {
          name: "git-pull-request-draft",
          color: "tertiary",
          label: "draft"
        },
        open: {
          name: "git-pull-request",
          color: "git-added",
          label: "open"
        }
      }, Sjg = {
        name: "git-pull-request",
        color: "secondary",
        label: "pull request"
      }, kjg = {
        open: "git-added",
        draft: "secondary",
        merged: "purple",
        closed: "git-removed"
      };
    }
  });
import { jsx as wjg } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Cjg({
  prUrl: t,
  prLifecycle: e
}) {
  return !!t?.trim() && eZt(e) !== null;
}
function nOi({
  iconConfig: t,
  iconStyle: e,
  slotStyle: n
}) {
  const i = t.color === "purple" || t.color === "git-added" || t.color === "git-removed";
  return wjg("span", {
    ...{
      0: {
        className: "glass-6s0dn4 glass-78zum5 glass-2lah0s glass-1q5geii glass-l56j7k glass-ek66a6"
      },
      1: {
        className: "glass-6s0dn4 glass-78zum5 glass-2lah0s glass-1q5geii glass-l56j7k glass-ek66a6 glass-61iblb"
      }
    }[!!i << 0],
    "aria-label": `PR ${t.label}`,
    "data-sidebar-status-subdued": i || void 0,
    role: "img",
    style: n,
    children: wjg($t, {
      color: t.color,
      name: t.name,
      size: Tjg,
      style: e
    })
  });
}
var Tjg,
  ENn = L({
    "agent-pr-status-icon.react.js"() {
      "use strict";

      E(), Rt(), vCs(), Tjg = 13;
    }
  });
import { createContext as v80 } from "./react-runtime/react/esm-index-production.js";
var iOi,
  R9l = L({
    "pr-lifecycle-polling.react.js"() {
      "use strict";

      E(), iOi = v80(!0);
    }
  }),
  tZt,
  INn = L({
    "subscribable.js"() {
      E(), tZt = class {
        constructor() {
          this.listeners = new Set(), this.subscribe = this.subscribe.bind(this);
        }
        subscribe(t) {
          return this.listeners.add(t), this.onSubscribe(), () => {
            this.listeners.delete(t), this.onUnsubscribe();
          };
        }
        hasListeners() {
          return this.listeners.size > 0;
        }
        onSubscribe() {}
        onUnsubscribe() {}
      };
    }
  });
function bme() {}
function _80(t, e) {
  return typeof t == "function" ? t(e) : t;
}
function P9l(t) {
  return typeof t == "number" && t >= 0 && t !== 1 / 0;
}
function Ejg(t, e) {
  return Math.max(t + (e || 0) - Date.now(), 0);
}
function xAt(t, e) {
  return typeof t == "function" ? t(e) : t;
}
function lDe(t, e) {
  return typeof t == "function" ? t(e) : t;
}
function Ijg(t, e) {
  const {
    type: n = "all",
    exact: i,
    fetchStatus: r,
    predicate: s,
    queryKey: o,
    stale: a
  } = t;
  if (o) {
    if (i) {
      if (e.queryHash !== M9l(o, e.options)) return !1;
    } else if (!rOi(e.queryKey, o)) return !1;
  }
  if (n !== "all") {
    const l = e.isActive();
    if (n === "active" && !l || n === "inactive" && l) return !1;
  }
  return !(typeof a == "boolean" && e.isStale() !== a || r && r !== e.state.fetchStatus || s && !s(e));
}
function xjg(t, e) {
  const {
    exact: n,
    status: i,
    predicate: r,
    mutationKey: s
  } = t;
  if (s) {
    if (!e.options.mutationKey) return !1;
    if (n) {
      if (nZt(e.options.mutationKey) !== nZt(s)) return !1;
    } else if (!rOi(e.options.mutationKey, s)) return !1;
  }
  return !(i && e.state.status !== i || r && !r(e));
}
function M9l(t, e) {
  return (e?.queryKeyHashFn || nZt)(t);
}
function nZt(t) {
  return JSON.stringify(t, (e, n) => N9l(n) ? Object.keys(n).sort().reduce((i, r) => (i[r] = n[r], i), {}) : n);
}
function rOi(t, e) {
  return t === e ? !0 : typeof t != typeof e ? !1 : t && e && typeof t == "object" && typeof e == "object" ? Object.keys(e).every(n => rOi(t[n], e[n])) : !1;
}
function D9l(t, e) {
  if (t === e) return t;
  const n = Ajg(t) && Ajg(e);
  if (n || N9l(t) && N9l(e)) {
    const i = n ? t : Object.keys(t),
      r = i.length,
      s = n ? e : Object.keys(e),
      o = s.length,
      a = n ? [] : {},
      l = new Set(i);
    let c = 0;
    for (let u = 0; u < o; u++) {
      const d = n ? u : s[u];
      (!n && l.has(d) || n) && t[d] === void 0 && e[d] === void 0 ? (a[d] = void 0, c++) : (a[d] = D9l(t[d], e[d]), a[d] === t[d] && t[d] !== void 0 && c++);
    }
    return r === o && c === r ? t : a;
  }
  return e;
}
function _Cs(t, e) {
  if (!e || Object.keys(t).length !== Object.keys(e).length) return !1;
  for (const n in t) if (t[n] !== e[n]) return !1;
  return !0;
}
function Ajg(t) {
  return Array.isArray(t) && t.length === Object.keys(t).length;
}
function N9l(t) {
  if (!Rjg(t)) return !1;
  const e = t.constructor;
  if (e === void 0) return !0;
  const n = e.prototype;
  return !(!Rjg(n) || !n.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(t) !== Object.prototype);
}
function Rjg(t) {
  return Object.prototype.toString.call(t) === "[object Object]";
}
function b80(t) {
  return new Promise(e => {
    setTimeout(e, t);
  });
}
function L9l(t, e, n) {
  return typeof n.structuralSharing == "function" ? n.structuralSharing(t, e) : n.structuralSharing !== !1 ? D9l(t, e) : e;
}
function y80(t, e, n = 0) {
  const i = [...t, e];
  return n && i.length > n ? i.slice(1) : i;
}
function S80(t, e, n = 0) {
  const i = [e, ...t];
  return n && i.length > n ? i.slice(0, -1) : i;
}
function Pjg(t, e) {
  return !t.queryFn && e?.initialPromise ? () => e.initialPromise : !t.queryFn || t.queryFn === xNn ? () => Promise.reject(new Error(`Missing queryFn: '${t.queryHash}'`)) : t.queryFn;
}
function Mjg(t, e) {
  return typeof t == "function" ? t(...e) : !!t;
}
var AAt,
  xNn,
  cDe = L({
    "utils.js"() {
      E(), AAt = typeof window > "u" || "Deno" in globalThis, xNn = Symbol();
    }
  }),
  Djg,
  bCs,
  O9l = L({
    "focusManager.js"() {
      E(), INn(), cDe(), Djg = class extends tZt {
        #e;
        #t;
        #i;
        constructor() {
          super(), this.#i = t => {
            if (!AAt && window.addEventListener) {
              const e = () => t();
              return window.addEventListener("visibilitychange", e, !1), () => {
                window.removeEventListener("visibilitychange", e);
              };
            }
          };
        }
        onSubscribe() {
          this.#t || this.setEventListener(this.#i);
        }
        onUnsubscribe() {
          this.hasListeners() || (this.#t?.(), this.#t = void 0);
        }
        setEventListener(t) {
          this.#i = t, this.#t?.(), this.#t = t(e => {
            typeof e == "boolean" ? this.setFocused(e) : this.onFocus();
          });
        }
        setFocused(t) {
          this.#e !== t && (this.#e = t, this.onFocus());
        }
        onFocus() {
          const t = this.isFocused();
          this.listeners.forEach(e => {
            e(t);
          });
        }
        isFocused() {
          return typeof this.#e == "boolean" ? this.#e : globalThis.document?.visibilityState !== "hidden";
        }
      }, bCs = new Djg();
    }
  }),
  Njg,
  sOi,
  Ljg = L({
    "onlineManager.js"() {
      E(), INn(), cDe(), Njg = class extends tZt {
        #e = !0;
        #t;
        #i;
        constructor() {
          super(), this.#i = t => {
            if (!AAt && window.addEventListener) {
              const e = () => t(!0),
                n = () => t(!1);
              return window.addEventListener("online", e, !1), window.addEventListener("offline", n, !1), () => {
                window.removeEventListener("online", e), window.removeEventListener("offline", n);
              };
            }
          };
        }
        onSubscribe() {
          this.#t || this.setEventListener(this.#i);
        }
        onUnsubscribe() {
          this.hasListeners() || (this.#t?.(), this.#t = void 0);
        }
        setEventListener(t) {
          this.#i = t, this.#t?.(), this.#t = t(this.setOnline.bind(this));
        }
        setOnline(t) {
          this.#e !== t && (this.#e = t, this.listeners.forEach(n => {
            n(t);
          }));
        }
        isOnline() {
          return this.#e;
        }
      }, sOi = new Njg();
    }
  });
function F9l() {
  let t, e;
  const n = new Promise((r, s) => {
    t = r, e = s;
  });
  n.status = "pending", n.catch(() => {});
  function i(r) {
    Object.assign(n, r), delete n.resolve, delete n.reject;
  }
  return n.resolve = r => {
    i({
      status: "fulfilled",
      value: r
    }), t(r);
  }, n.reject = r => {
    i({
      status: "rejected",
      reason: r
    }), e(r);
  }, n;
}
var Ojg = L({
  "thenable.js"() {
    E();
  }
});
function k80(t) {
  return Math.min(1e3 * 2 ** t, 3e4);
}
function Fjg(t) {
  return (t ?? "online") === "online" ? sOi.isOnline() : !0;
}
function B9l(t) {
  return t instanceof U9l;
}
function Bjg(t) {
  let e = !1,
    n = 0,
    i = !1,
    r;
  const s = F9l(),
    o = g => {
      i || (h(new U9l(g)), t.abort?.());
    },
    a = () => {
      e = !0;
    },
    l = () => {
      e = !1;
    },
    c = () => bCs.isFocused() && (t.networkMode === "always" || sOi.isOnline()) && t.canRun(),
    u = () => Fjg(t.networkMode) && t.canRun(),
    d = g => {
      i || (i = !0, t.onSuccess?.(g), r?.(), s.resolve(g));
    },
    h = g => {
      i || (i = !0, t.onError?.(g), r?.(), s.reject(g));
    },
    p = () => new Promise(g => {
      r = _ => {
        (i || c()) && g(_);
      }, t.onPause?.();
    }).then(() => {
      r = void 0, i || t.onContinue?.();
    }),
    f = () => {
      if (i) return;
      let g;
      const _ = n === 0 ? t.initialPromise : void 0;
      try {
        g = _ ?? t.fn();
      } catch (b) {
        g = Promise.reject(b);
      }
      Promise.resolve(g).then(d).catch(b => {
        if (i) return;
        const y = t.retry ?? (AAt ? 0 : 3),
          S = t.retryDelay ?? k80,
          k = typeof S == "function" ? S(n, b) : S,
          w = y === !0 || typeof y == "number" && n < y || typeof y == "function" && y(n, b);
        if (e || !w) {
          h(b);
          return;
        }
        n++, t.onFail?.(n, b), b80(k).then(() => c() ? void 0 : p()).then(() => {
          e ? h(b) : f();
        });
      });
    };
  return {
    promise: s,
    cancel: o,
    continue: () => (r?.(), s),
    cancelRetry: a,
    continueRetry: l,
    canStart: u,
    start: () => (u() ? f() : p().then(f), s)
  };
}
var U9l,
  Ujg = L({
    "retryer.js"() {
      E(), O9l(), Ljg(), Ojg(), cDe(), U9l = class extends Error {
        constructor(t) {
          super("CancelledError"), this.revert = t?.revert, this.silent = t?.silent;
        }
      };
    }
  });
function w80() {
  let t = [],
    e = 0,
    n = a => {
      a();
    },
    i = a => {
      a();
    },
    r = jjg;
  const s = a => {
      e ? t.push(a) : r(() => {
        n(a);
      });
    },
    o = () => {
      const a = t;
      t = [], a.length && r(() => {
        i(() => {
          a.forEach(l => {
            n(l);
          });
        });
      });
    };
  return {
    batch: a => {
      let l;
      e++;
      try {
        l = a();
      } finally {
        e--, e || o();
      }
      return l;
    },
    batchCalls: a => (...l) => {
      s(() => {
        a(...l);
      });
    },
    schedule: s,
    setNotifyFunction: a => {
      n = a;
    },
    setBatchNotifyFunction: a => {
      i = a;
    },
    setScheduler: a => {
      r = a;
    }
  };
}
var jjg,
  H$,
  RAt = L({
    "notifyManager.js"() {
      E(), jjg = t => setTimeout(t, 0), H$ = w80();
    }
  }),
  j9l,
  $jg = L({
    "removable.js"() {
      E(), cDe(), j9l = class {
        #e;
        destroy() {
          this.clearGcTimeout();
        }
        scheduleGc() {
          this.clearGcTimeout(), P9l(this.gcTime) && (this.#e = setTimeout(() => {
            this.optionalRemove();
          }, this.gcTime));
        }
        updateGcTime(t) {
          this.gcTime = Math.max(this.gcTime || 0, t ?? (AAt ? 1 / 0 : 300 * 1e3));
        }
        clearGcTimeout() {
          this.#e && (clearTimeout(this.#e), this.#e = void 0);
        }
      };
    }
  });
function Hjg(t, e) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: Fjg(e.networkMode) ? "fetching" : "paused",
    ...(t === void 0 && {
      error: null,
      status: "pending"
    })
  };
}