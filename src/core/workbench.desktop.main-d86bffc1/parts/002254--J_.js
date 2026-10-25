function $J_(e) {
  const t = e.restoreSlot?.get();
  if (t === void 0) return {
    viewport: e.initialViewport,
    pending: void 0
  };
  const n = e.rows.map(o => ({
      rowId: o.rowId,
      identity: o.identity,
      heightPx: X7o(o.parts),
      gapAfterPx: o.gapAfterPx ?? e.config.gapPx
    })),
    i = e.initialViewport.viewportHeightPx,
    r = o$o({
      saved: t,
      rows: n,
      viewportHeightPx: i
    }),
    s = t.kind === "anchor" && r.targetRowId === void 0 ? t : void 0;
  return {
    viewport: s === void 0 ? r.viewport : o$o({
      saved: {
        kind: "bottom"
      },
      rows: n,
      viewportHeightPx: i
    }).viewport,
    pending: s
  };
}
function HJ_(e, t) {
  const n = Nhr({
      anchor: e.anchor,
      rows: t.map(r => r.identity)
    }),
    i = n === void 0 ? void 0 : t[n];
  return i === void 0 ? void 0 : {
    kind: "row",
    rowId: i.rowId,
    edgeOffsetPx: e.anchor.viewportOffsetPx
  };
}
function WJ_(e) {
  return e.mode.kind === "anchored" ? {
    target: {
      kind: "row",
      rowId: e.mode.rowId,
      edgeOffsetPx: e.mode.edgeOffsetPx
    },
    reissuesLeft: v$o
  } : void 0;
}
function GJ_(e, t) {
  const {
      rowId: n,
      edgeOffsetPx: i
    } = e.target,
    r = t.offsetOf(n);
  if (r === void 0) return "gone";
  if (Math.abs(r - t.viewport.scrollTopPx - i) < uE) return "landed";
  const s = t.viewport.mode;
  return s.kind === "anchored" && s.rowId === n && Math.abs(s.edgeOffsetPx - i) < uE ? "holding" : "reissue";
}
function jJ_(e, t, {
  readerMoved: n
}) {
  if (e.rows.length === 0 || e.viewport.viewportHeightPx <= 0 || !n) return;
  const i = new Map(t.map(a => [a.rowId, a.identity])),
    r = [],
    s = [];
  for (const [a, c] of e.rows.entries()) {
    const l = i.get(c.rowId),
      u = e.offsetOf(c.rowId);
    if (l === void 0 || u === void 0) return;
    r.push(l), s.push({
      index: a,
      start: u,
      end: u + c.heightPx
    });
  }
  const o = e.totalSizePx - e.viewport.viewportHeightPx - e.viewport.scrollTopPx;
  return Wgp({
    isPinnedToBottom: e.viewport.mode.kind === "pinned-bottom",
    isAutoScrollDisabled: !1,
    isAtBottom: o <= a$o,
    measurements: s,
    rows: r,
    scrollOffset: e.viewport.scrollTopPx
  });
}
var v$o,
  VJ_ = W({
    "viewport-restore-bridge.ts"() {
      "use strict";

      I(), QEt(), fst(), Ggp(), v$o = 8;
    }
  });
import { useCallback as _$o, useLayoutEffect as Nfp, useMemo as Ofp, useRef as aIe, useState as qJ_, useSyncExternalStore as zJ_ } from "./react-runtime/react/esm-index-production.js";
import { flushSync as KJ_ } from "./react-runtime/react-dom/esm-index-production.js";
function Ffp(e) {
  const t = requestAnimationFrame(e);
  return () => {
    cancelAnimationFrame(t);
  };
}
function YJ_(e, t) {
  const [n] = qJ_(() => {
      const {
        viewport: x,
        pending: A
      } = $J_(e);
      return {
        controller: new Lfp({
          ...e,
          initialViewport: x
        }, zhr),
        viewport: x,
        pending: A,
        settling: A === void 0 && e.restoreSlot?.get() !== void 0 ? WJ_(x) : void 0
      };
    }),
    i = n.controller,
    r = aIe(n.pending),
    s = aIe(n.settling),
    o = aIe(i.getInteractionState().scrollInputCount),
    a = aIe(!1),
    c = _$o(() => a.current || i.getInteractionState().scrollInputCount !== o.current, [i]),
    l = aIe(e.rows),
    u = zJ_(i.subscribe, i.getSnapshot, i.getSnapshot),
    h = aIe(t),
    p = aIe(e.restoreSlot),
    g = aIe(null),
    f = aIe(new Map()),
    v = aIe(-1),
    b = _$o(() => {
      const x = jJ_(i.getSnapshot().geometry, l.current, {
        readerMoved: c()
      });
      x !== void 0 && p.current?.set(x);
    }, [i, c]),
    y = aIe(void 0),
    w = _$o(x => {
      const A = y.current;
      A === x || typeof window > "u" || (A !== void 0 && window.removeEventListener("pagehide", A), x !== void 0 && window.addEventListener("pagehide", x), y.current = x);
    }, []);
  Nfp(() => {
    const x = _Q_({
      mint: (A, M) => h.current?.mint(A, M === "gesture" ? "disclosure-gesture" : "disclosure-settled"),
      schedule: (A, M) => ({
        dispose: zhr.scheduleDeadline(A, M)
      }),
      settleDelayMs: h.current?.disclosureSettleDelayMs
    });
    return g.current = x, i.mount(), () => {
      w(void 0), b(), i.unmount(), x.dispose(), g.current === x && (g.current = null);
    };
  }, [i, n.viewport, b, w]), Nfp(() => {
    h.current = t;
    const x = i.getDebugState().lastPlan,
      A = x?.next.commitId === u.geometry.commitId ? x.defects : [];
    p.current = e.restoreSlot, w(e.restoreSlot === void 0 ? void 0 : b), l.current = e.rows;
    const M = e.followState ?? {
      kind: "active"
    };
    i.updateOptions({
      ...e,
      rows: IQ_(e.rows, u.geometry),
      followState: M
    }), i.syncViewport();
    const D = r.current;
    if (D !== void 0) {
      const z = HJ_(D, e.rows);
      z !== void 0 ? (r.current = void 0, i.restoreTo(z), s.current = {
        target: z,
        reissuesLeft: v$o
      }) : c() && (r.current = void 0);
    }
    const L = s.current;
    if (L !== void 0) {
      const z = c() ? "gone" : GJ_(L, i.getSnapshot().geometry);
      z === "reissue" && L.reissuesLeft > 0 ? (s.current = {
        ...L,
        reissuesLeft: L.reissuesLeft - 1
      }, i.restoreTo(L.target)) : z !== "holding" && (s.current = void 0);
    }
    const O = u.geometry.commitId;
    if (t === void 0 || O === v.current) return;
    v.current = O;
    const F = bQ_({
      defects: A,
      geometry: u.geometry
    });
    if (F.length === 0 && f.current.size === 0) return;
    const H = t.readLiveRevisions(),
      B = SQ_({
        stateByRowId: f.current,
        liveRevisions: H
      });
    if (F.length === 0) {
      f.current = B;
      return;
    }
    const G = g.current,
      j = new Set(F.map(z => z.rowId).filter(z => G?.hasOpenBurst(z) === !0)),
      q = yQ_({
        rejections: F,
        liveRevisions: H,
        stateByRowId: B,
        nowMs: zhr.now(),
        capExemptRowIds: j
      });
    f.current = q.nextStateByRowId;
    for (const z of q.invalidateRowIds) t.mint(z, "local-growth");
  });
  const E = Ofp(() => ({
    rowRef: x => i.getRowRef(x),
    rowRefs: x => i.getRowRefs(x),
    scrollElementRef: i.scrollElementRef,
    planeElementRef: i.planeElementRef,
    scrollTo: x => i.scrollTo(x),
    navigate: x => {
      const A = i.navigate(x);
      return A.kind === "started" && (a.current = !0), A;
    },
    reportMeasurement: (x, A) => i.reportMeasurement(x, A),
    writeUserInputProxyOffset: x => {
      i.writeUserInputProxyOffset(x);
    },
    preserveAnchor: x => i.preserveAnchor(x),
    setBottomOverscrollPx: i.setBottomOverscrollPx,
    getInteractionState: i.getInteractionState,
    getDebugState: i.getDebugState,
    hasPendingRestore: () => r.current !== void 0 && !c(),
    notifyDisclosureGesture: x => {
      g.current?.notifyGesture(x);
    }
  }), [i, c]);
  return {
    snapshot: u,
    handle: E
  };
}
function Bfp(e, t) {
  const {
    snapshot: n,
    handle: i
  } = YJ_(e, t);
  return Ofp(() => ({
    ...n,
    ...i
  }), [n, i]);
}
var Ufp,
  zhr,
  $fp = W({
    "use-virtual-plane.ts"() {
      "use strict";

      I(), xQ_(), UJ_(), Vgp(), Cfp(), Kgp(), VJ_(), Ufp = wfp(e => Ffp(e)), zhr = {
        now: () => performance.now(),
        reducedMotion: () => typeof globalThis.matchMedia == "function" && globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches ? {
          kind: "reduce"
        } : {
          kind: "no-preference"
        },
        createResizeObserver: e => new ResizeObserver(n => {
          const i = n.map(r => {
            const s = r.borderBoxSize[0];
            return {
              target: r.target,
              heightPx: s?.blockSize ?? r.target.getBoundingClientRect().height
            };
          });
          e(i);
        }),
        queueObserverMicrotask: e => {
          queueMicrotask(e);
        },
        scheduleDeadline: (e, t) => {
          const n = setTimeout(e, t);
          return () => {
            clearTimeout(n);
          };
        },
        requestFrame: Ffp,
        isFrameClockPaused: () => document.visibilityState === "hidden",
        publishObserverUpdate: e => {
          KJ_(e);
        },
        readElementHeightPx: e => e.isConnected ? e.getBoundingClientRect().height : void 0,
        layoutBatch: Ufp
      };
    }
  });
import { useCallback as XJ_, useLayoutEffect as ZJ_, useMemo as QJ_, useState as b$o, useSyncExternalStore as JJ_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as Khr } from "./react-runtime/react/esm-jsx-runtime-production.js";
function eeb(e, t) {
  return {
    rowId: oIe(e.id),
    kind: Wfp,
    revision: t,
    parts: [{
      kind: "measured",
      partId: Gfp,
      estimatePx: W7o(e.estimatePx),
      committedPx: Ope(e.estimatePx),
      policy: Y7o({
        lateGrowth: "admit"
      })
    }],
    presentation: "content",
    identity: {
      stableIdentity: e.id,
      rowKey: e.id,
      collapseStableKey: e.id,
      bubbleIds: []
    }
  };
}
function teb() {
  const e = new Map(),
    t = new WeakMap();
  return {
    project: n => n.map(i => {
      const r = e.get(i.id);
      if (r != null && r.version === i.version && r.estimatePx === i.estimatePx) return r.model;
      const s = r == null ? j7o(0) : NZ_(r.revision),
        o = eeb(i, s);
      return t.set(o, {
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
        const o = t.get(r);
        o != null && e.set(s, o);
      }
      for (const r of e.keys()) i.has(r) || e.delete(r);
    }
  };
}
function Hfp({
  row: e,
  controller: t,
  children: n
}) {
  return Khr("div", {
    "data-plane-row": String(e.model.rowId),
    ref: t.rowRef(e.model.rowId),
    style: efp({
      topPx: e.topPx
    }),
    children: n
  });
}
function neb(e) {
  const [t, n] = b$o(null),
    [i] = b$o(teb),
    [r] = b$o(() => ({
      ...Vfp,
      gapPx: Ope(e.gapPx ?? 0)
    })),
    s = QJ_(() => wQ_(t), [t]),
    o = JJ_(s.subscribe, s.read, s.read),
    a = i.project(e.rows);
  ZJ_(() => {
    i.commit(a);
  });
  const c = e.isGenerating ?? !1,
    l = Bfp({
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
      overscanRows: e.overscanRows ?? jfp,
      ...(e.overscanPx === void 0 ? {} : {
        overscanPx: e.overscanPx
      }),
      isGenerating: c,
      revisionCause: c ? "stream-delta" : "hydration"
    }),
    u = l.scrollElementRef,
    h = XJ_(g => {
      u(g), n(g);
    }, [u]),
    p = new Map();
  for (const g of e.rows) p.set(g.id, g.render);
  return Khr("div", {
    "aria-label": e.label,
    className: e.className,
    "data-testid": e.testId,
    ref: h,
    role: "log",
    style: {
      ...e.style,
      ...qfp
    },
    children: Khr("div", {
      ref: l.planeElementRef,
      style: Jgp(l.totalSizePx),
      children: l.rows.map(g => {
        const f = String(g.model.rowId);
        return Khr(Hfp, {
          controller: l,
          row: g,
          children: p.get(f)?.()
        }, f);
      })
    })
  });
}
var Wfp,
  Gfp,
  jfp,
  Vfp,
  qfp,
  zfp,
  ieb = W({
    "plane.tsx"() {
      "use strict";

      I(), Gye(), QEt(), Qgp(), nfp(), $fp(), Wfp = "plane-row", Gfp = G7o("body"), jfp = 4, Vfp = {
        nearBottomThresholdPx: 4,
        userInputWindowMs: 250,
        driftTolerancePx: 1
      }, qfp = {
        overflowY: "auto",
        overflowAnchor: "none",
        position: "relative"
      }, zfp = Object.assign(neb, {
        Row: Hfp
      });
    }
  }),
  y$o = W({
    "index.ts"() {
      I(), Vgp(), Kgp(), ieb(), Qgp(), nfp(), $fp();
    }
  });
function xHe(e) {
  return `${e.workspaceUrlKey}/${e.identifier}`;
}
function Yhr(e) {
  let t;
  try {
    t = new URL(e);
  } catch {
    return;
  }
  if (t.protocol !== "http:" && t.protocol !== "https:" || !Kfp.has(t.hostname.toLowerCase())) return;
  const n = t.pathname.split("/").filter(Boolean);
  if (n.length < 3 || n.length > 4 || n[1] !== "issue") return;
  const i = (n[0] ?? "").toLowerCase();
  if (!Yfp.test(i)) return;
  const r = Xfp.exec(n[2] ?? ""),
    [, s, o] = r ?? [];
  if (s === void 0 || o === void 0) return;
  const a = Number.parseInt(o, 10);
  if (!Number.isSafeInteger(a)) return;
  const c = s.toUpperCase(),
    l = `${c}-${a}`;
  return {
    workspaceUrlKey: i,
    teamKey: c,
    number: a,
    identifier: l,
    canonicalUrl: `https://linear.app/${i}/issue/${l}`
  };
}
var Kfp,
  Yfp,
  Xfp,
  Xhr = W({
    "linearIssueIdentity.js"() {
      "use strict";

      I(), Kfp = new Set(["linear.app", "www.linear.app"]), Yfp = /^[a-z0-9][a-z0-9-]*$/, Xfp = /^([A-Za-z][A-Za-z0-9]*)-([1-9][0-9]*)$/;
    }
  });
function reb(e) {
  const t = S$o(e) ?? Qfp;
  return {
    name: t.name,
    color: t.color
  };
}
function seb(e) {
  return Jfp[e];
}
function S$o(e) {
  return e === void 0 ? null : Zfp[e];
}
function k$o(e) {
  return S$o(uYt(e));
}
var Zfp,
  Qfp,
  Jfp,
  Zhr = W({
    "pr-lifecycle-presentation.js"() {
      "use strict";

      I(), yye(), Zfp = {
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
      }, Qfp = {
        name: "git-pull-request",
        color: "secondary",
        label: "pull request"
      }, Jfp = {
        open: "git-added",
        draft: "secondary",
        merged: "purple",
        closed: "git-removed"
      };
    }
  }),
  eIt,
  DZt = W({
    "subscribable.js"() {
      I(), eIt = class {
        constructor() {
          this.listeners = new Set(), this.subscribe = this.subscribe.bind(this);
        }
        subscribe(e) {
          return this.listeners.add(e), this.onSubscribe(), () => {
            this.listeners.delete(e), this.onUnsubscribe();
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
function gne() {}
function oeb(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function w$o(e) {
  return typeof e == "number" && e >= 0 && e !== 1 / 0;
}
function evp(e, t) {
  return Math.max(e + (t || 0) - Date.now(), 0);
}
function vst(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function jye(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function tvp(e, t) {
  const {
    type: n = "all",
    exact: i,
    fetchStatus: r,
    predicate: s,
    queryKey: o,
    stale: a
  } = e;
  if (o) {
    if (i) {
      if (t.queryHash !== C$o(o, t.options)) return !1;
    } else if (!O7n(t.queryKey, o)) return !1;
  }
  if (n !== "all") {
    const c = t.isActive();
    if (n === "active" && !c || n === "inactive" && c) return !1;
  }
  return !(typeof a == "boolean" && t.isStale() !== a || r && r !== t.state.fetchStatus || s && !s(t));
}
function nvp(e, t) {
  const {
    exact: n,
    status: i,
    predicate: r,
    mutationKey: s
  } = e;
  if (s) {
    if (!t.options.mutationKey) return !1;
    if (n) {
      if (tIt(t.options.mutationKey) !== tIt(s)) return !1;
    } else if (!O7n(t.options.mutationKey, s)) return !1;
  }
  return !(i && t.state.status !== i || r && !r(t));
}
function C$o(e, t) {
  return (t?.queryKeyHashFn || tIt)(e);
}
function tIt(e) {
  return JSON.stringify(e, (t, n) => T$o(n) ? Object.keys(n).sort().reduce((i, r) => (i[r] = n[r], i), {}) : n);
}
function O7n(e, t) {
  return e === t ? !0 : typeof e != typeof t ? !1 : e && t && typeof e == "object" && typeof t == "object" ? Object.keys(t).every(n => O7n(e[n], t[n])) : !1;
}
function ivp(e, t) {
  if (e === t) return e;
  const n = rvp(e) && rvp(t);
  if (n || T$o(e) && T$o(t)) {
    const i = n ? e : Object.keys(e),
      r = i.length,
      s = n ? t : Object.keys(t),
      o = s.length,
      a = n ? [] : {},
      c = new Set(i);
    let l = 0;
    for (let u = 0; u < o; u++) {
      const h = n ? u : s[u];
      (!n && c.has(h) || n) && e[h] === void 0 && t[h] === void 0 ? (a[h] = void 0, l++) : (a[h] = ivp(e[h], t[h]), a[h] === e[h] && e[h] !== void 0 && l++);
    }
    return r === o && l === r ? e : a;
  }
  return t;
}
function Qhr(e, t) {
  if (!t || Object.keys(e).length !== Object.keys(t).length) return !1;
  for (const n in e) if (e[n] !== t[n]) return !1;
  return !0;
}
function rvp(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length;
}
function T$o(e) {
  if (!svp(e)) return !1;
  const t = e.constructor;
  if (t === void 0) return !0;
  const n = t.prototype;
  return !(!svp(n) || !n.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(e) !== Object.prototype);
}
function svp(e) {
  return Object.prototype.toString.call(e) === "[object Object]";
}
function aeb(e) {
  return new Promise(t => {
    setTimeout(t, e);
  });
}
function E$o(e, t, n) {
  return typeof n.structuralSharing == "function" ? n.structuralSharing(e, t) : n.structuralSharing !== !1 ? ivp(e, t) : t;
}
function ceb(e, t, n = 0) {
  const i = [...e, t];
  return n && i.length > n ? i.slice(1) : i;
}
function leb(e, t, n = 0) {
  const i = [t, ...e];
  return n && i.length > n ? i.slice(0, -1) : i;
}
function ovp(e, t) {
  return !e.queryFn && t?.initialPromise ? () => t.initialPromise : !e.queryFn || e.queryFn === Jhr ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`)) : e.queryFn;
}
function avp(e, t) {
  return typeof e == "function" ? e(...t) : !!e;
}
var _st,
  Jhr,
  Vye = W({
    "utils.js"() {
      I(), _st = typeof window > "u" || "Deno" in globalThis, Jhr = Symbol();
    }
  }),
  cvp,
  epr,
  I$o = W({
    "focusManager.js"() {
      I(), DZt(), Vye(), cvp = class extends eIt {
        #e;
        #t;
        #n;
        constructor() {
          super(), this.#n = e => {
            if (!_st && window.addEventListener) {
              const t = () => e();
              return window.addEventListener("visibilitychange", t, !1), () => {
                window.removeEventListener("visibilitychange", t);
              };
            }
          };
        }
        onSubscribe() {
          this.#t || this.setEventListener(this.#n);
        }
        onUnsubscribe() {
          this.hasListeners() || (this.#t?.(), this.#t = void 0);
        }
        setEventListener(e) {
          this.#n = e, this.#t?.(), this.#t = e(t => {
            typeof t == "boolean" ? this.setFocused(t) : this.onFocus();
          });
        }
        setFocused(e) {
          this.#e !== e && (this.#e = e, this.onFocus());
        }
        onFocus() {
          const e = this.isFocused();
          this.listeners.forEach(t => {
            t(e);
          });
        }
        isFocused() {
          return typeof this.#e == "boolean" ? this.#e : globalThis.document?.visibilityState !== "hidden";
        }
      }, epr = new cvp();
    }
  }),
  lvp,
  F7n,
  uvp = W({
    "onlineManager.js"() {
      I(), DZt(), Vye(), lvp = class extends eIt {
        #e = !0;
        #t;
        #n;
        constructor() {
          super(), this.#n = e => {
            if (!_st && window.addEventListener) {
              const t = () => e(!0),
                n = () => e(!1);
              return window.addEventListener("online", t, !1), window.addEventListener("offline", n, !1), () => {
                window.removeEventListener("online", t), window.removeEventListener("offline", n);
              };
            }
          };
        }
        onSubscribe() {
          this.#t || this.setEventListener(this.#n);
        }
        onUnsubscribe() {
          this.hasListeners() || (this.#t?.(), this.#t = void 0);
        }
        setEventListener(e) {
          this.#n = e, this.#t?.(), this.#t = e(this.setOnline.bind(this));
        }
        setOnline(e) {
          this.#e !== e && (this.#e = e, this.listeners.forEach(n => {
            n(e);
          }));
        }
        isOnline() {
          return this.#e;
        }
      }, F7n = new lvp();
    }
  });
function x$o() {
  let e, t;
  const n = new Promise((r, s) => {
    e = r, t = s;
  });
  n.status = "pending", n.catch(() => {});
  function i(r) {
    Object.assign(n, r), delete n.resolve, delete n.reject;
  }
  return n.resolve = r => {
    i({
      status: "fulfilled",
      value: r
    }), e(r);
  }, n.reject = r => {
    i({
      status: "rejected",
      reason: r
    }), t(r);
  }, n;
}
var dvp = W({
  "thenable.js"() {
    I();
  }
});
function ueb(e) {
  return Math.min(1e3 * 2 ** e, 3e4);
}
function hvp(e) {
  return (e ?? "online") === "online" ? F7n.isOnline() : !0;
}
function A$o(e) {
  return e instanceof R$o;
}
function pvp(e) {
  let t = !1,
    n = 0,
    i = !1,
    r;
  const s = x$o(),
    o = v => {
      i || (p(new R$o(v)), e.abort?.());
    },
    a = () => {
      t = !0;
    },
    c = () => {
      t = !1;
    },
    l = () => epr.isFocused() && (e.networkMode === "always" || F7n.isOnline()) && e.canRun(),
    u = () => hvp(e.networkMode) && e.canRun(),
    h = v => {
      i || (i = !0, e.onSuccess?.(v), r?.(), s.resolve(v));
    },
    p = v => {
      i || (i = !0, e.onError?.(v), r?.(), s.reject(v));
    },
    g = () => new Promise(v => {
      r = b => {
        (i || l()) && v(b);
      }, e.onPause?.();
    }).then(() => {
      r = void 0, i || e.onContinue?.();
    }),
    f = () => {
      if (i) return;
      let v;
      const b = n === 0 ? e.initialPromise : void 0;
      try {
        v = b ?? e.fn();
      } catch (y) {
        v = Promise.reject(y);
      }
      Promise.resolve(v).then(h).catch(y => {
        if (i) return;
        const w = e.retry ?? (_st ? 0 : 3),
          E = e.retryDelay ?? ueb,
          x = typeof E == "function" ? E(n, y) : E,
          A = w === !0 || typeof w == "number" && n < w || typeof w == "function" && w(n, y);
        if (t || !A) {
          p(y);
          return;
        }
        n++, e.onFail?.(n, y), aeb(x).then(() => l() ? void 0 : g()).then(() => {
          t ? p(y) : f();
        });
      });
    };
  return {
    promise: s,
    cancel: o,
    continue: () => (r?.(), s),
    cancelRetry: a,
    continueRetry: c,
    canStart: u,
    start: () => (u() ? f() : g().then(f), s)
  };
}
var R$o,
  mvp = W({
    "retryer.js"() {
      I(), I$o(), uvp(), dvp(), Vye(), R$o = class extends Error {
        constructor(e) {
          super("CancelledError"), this.revert = e?.revert, this.silent = e?.silent;
        }
      };
    }
  });
function deb() {
  let e = [],
    t = 0,
    n = a => {
      a();
    },
    i = a => {
      a();
    },
    r = gvp;
  const s = a => {
      t ? e.push(a) : r(() => {
        n(a);
      });
    },
    o = () => {
      const a = e;
      e = [], a.length && r(() => {
        i(() => {
          a.forEach(c => {
            n(c);
          });
        });
      });
    };
  return {
    batch: a => {
      let c;
      t++;
      try {
        c = a();
      } finally {
        t--, t || o();
      }
      return c;
    },
    batchCalls: a => (...c) => {
      s(() => {
        a(...c);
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
var gvp,
  Y8,
  bst = W({
    "notifyManager.js"() {
      I(), gvp = e => setTimeout(e, 0), Y8 = deb();
    }
  }),
  M$o,
  fvp = W({
    "removable.js"() {
      I(), Vye(), M$o = class {
        #e;
        destroy() {
          this.clearGcTimeout();
        }
        scheduleGc() {
          this.clearGcTimeout(), w$o(this.gcTime) && (this.#e = setTimeout(() => {
            this.optionalRemove();
          }, this.gcTime));
        }
        updateGcTime(e) {
          this.gcTime = Math.max(this.gcTime || 0, e ?? (_st ? 1 / 0 : 300 * 1e3));
        }
        clearGcTimeout() {
          this.#e && (clearTimeout(this.#e), this.#e = void 0);
        }
      };
    }
  });
function vvp(e, t) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: hvp(t.networkMode) ? "fetching" : "paused",
    ...(e === void 0 && {
      error: null,
      status: "pending"
    })
  };
}
function heb(e) {
  const t = typeof e.initialData == "function" ? e.initialData() : e.initialData,
    n = t !== void 0,
    i = n ? typeof e.initialDataUpdatedAt == "function" ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
  return {
    data: t,
    dataUpdateCount: 0,
    dataUpdatedAt: n ? i ?? Date.now() : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: n ? "success" : "pending",
    fetchStatus: "idle"
  };
}