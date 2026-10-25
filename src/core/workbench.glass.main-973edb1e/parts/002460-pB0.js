function pB0(t, e, n) {
  if (t.rowCount === 0) return {
    rows: [],
    firstIndex: -1,
    lastIndex: -1,
    totalSizePx: t.totalSizePx
  };
  if (n.viewportHeightPx < 0) throw new RangeError(`viewportHeightPx must be non-negative, got ${n.viewportHeightPx}`);
  const i = n.overscanPx;
  if (i !== void 0 && (Number.isNaN(i) || i < 0)) throw new RangeError(`overscanPx must be non-negative, got ${i}`);
  const r = Math.max(0, Math.floor(n.overscanRows)),
    s = Math.max(0, n.scrollTopPx),
    o = s + n.viewportHeightPx,
    a = k => {
      const w = t.offsetAt(k);
      return w < o && w + t.heightAt(k) > s;
    };
  let l = t.indexAtOffset(s);
  for (; l < t.rowCount - 1 && t.offsetAt(l) + t.heightAt(l) <= s;) l++;
  let c = l;
  for (; c < t.rowCount - 1 && t.offsetAt(c + 1) < o;) c++;
  const u = a(l);
  let d = -1,
    h = -1;
  if (u) if (d = l, h = c, i === void 0) r > 0 && (d = Math.max(0, l - r), h = Math.min(t.rowCount - 1, c + r));else {
    for (; d > 0 && l - d < r && s - t.offsetAt(d) < i;) d--;
    for (; h < t.rowCount - 1 && h - c < r && t.offsetAt(h) + t.heightAt(h) - o < i;) h++;
  }
  const p = new Set();
  if (u) for (let k = d; k <= h; k++) p.add(k);
  for (const k of n.forcedIndices ?? []) k >= 0 && k < t.rowCount && p.add(k);
  let f,
    g = [];
  if (n.sticky?.kind === "active") f = t.indexOf(n.sticky.rowId), f !== void 0 && (g = [f]);else if (n.sticky?.kind === "candidates") {
    g = [...new Set(n.sticky.rowIds.flatMap(w => {
      const T = t.indexOf(w);
      return T === void 0 ? [] : [T];
    }))].sort((w, T) => w - T);
    const k = uB0({
      stickyIndexes: g,
      getMeasurementStart: w => t.offsetAt(w),
      getMeasurementSize: w => t.heightAt(w),
      scrollTop: s,
      epsilonPx: n.sticky.activationEpsilonPx,
      viewportMode: n.viewportMode,
      allowBottomPinnedStickySlack: n.sticky.allowBottomPinnedStickySlack
    });
    k !== void 0 && eUg({
      rowHeight: t.heightAt(k),
      viewportHeight: n.viewportHeightPx
    }) && (f = k);
  }
  let _;
  f !== void 0 && (p.add(f), _ = {
    rowId: e(f),
    index: f
  });
  const b = new Map();
  for (let k = 0; k < g.length; k++) {
    const w = g[k];
    if (w === void 0 || !eUg({
      rowHeight: t.heightAt(w),
      viewportHeight: n.viewportHeightPx
    })) continue;
    const T = g[k + 1];
    b.set(w, Wie(dB0({
      startPx: t.offsetAt(w),
      nextStartPx: T === void 0 ? void 0 : t.offsetAt(T),
      totalSizePx: t.totalSizePx
    })));
  }
  return {
    rows: [...p].sort((k, w) => k - w).map(k => ({
      rowId: e(k),
      index: k,
      topPx: t.offsetAt(k),
      heightPx: t.heightAt(k),
      stickyBoundaryHeightPx: b.get(k)
    })),
    firstIndex: d,
    lastIndex: h,
    totalSizePx: t.totalSizePx,
    stickyOverlay: _
  };
}
var rUg = L({
    "window.ts"() {
      "use strict";

      E(), aDe(), tUg();
    }
  }),
  eOi = L({
    "index.ts"() {
      E(), S8g(), aDe(), X4l(), V4l(), Z4l(), M8g(), J4l(), ZQt(), J8g(), j8g(), tUg(), EAt(), iUg(), rUg();
    }
  });
function mB0(t) {
  const e = new Map(t.state.deadlineByRowId);
  return e.set(t.rowId, t.nowMs + t.settleDelayMs), {
    state: {
      deadlineByRowId: e
    }
  };
}
function fB0(t) {
  const e = [];
  for (const [i, r] of t.state.deadlineByRowId) r <= t.nowMs && e.push(i);
  if (e.length === 0) return {
    settledRowIds: e,
    state: t.state
  };
  const n = new Map(t.state.deadlineByRowId);
  for (const i of e) n.delete(i);
  return {
    settledRowIds: e,
    state: {
      deadlineByRowId: n
    }
  };
}
function gB0(t) {
  const e = t.settleDelayMs ?? h9l,
    n = t.now ?? (() => Date.now()),
    {
      schedule: i
    } = t;
  let r = p9l,
    s,
    o = !1;
  function a() {
    if (s?.dispose(), s = void 0, o || r.deadlineByRowId.size === 0) return;
    const c = Math.min(...r.deadlineByRowId.values());
    s = i(l, Math.max(0, c - n()));
  }
  function l() {
    s?.dispose(), s = void 0;
    const c = fB0({
      state: r,
      nowMs: n()
    });
    r = c.state, a();
    for (const u of c.settledRowIds) t.mint(u, "settled");
  }
  return {
    notifyGesture: c => {
      if (o) return;
      r = mB0({
        state: r,
        rowId: c,
        nowMs: n(),
        settleDelayMs: e
      }).state, a(), t.mint(c, "gesture");
    },
    hasOpenBurst: c => !o && r.deadlineByRowId.has(c),
    dispose: () => {
      o = !0, s?.dispose(), s = void 0, r = p9l;
    }
  };
}
var h9l,
  p9l,
  sUg = L({
    "disclosure-gesture.ts"() {
      "use strict";

      E(), h9l = 350, p9l = {
        deadlineByRowId: new Map()
      };
    }
  });
function vB0(t) {
  const e = [];
  for (const n of t.defects) {
    if (n.kind !== "oscillation-terminated") continue;
    const i = t.geometry.rows.find(r => r.rowId === n.rowId);
    i !== void 0 && e.push({
      rowId: String(n.rowId),
      revision: i.revision
    });
  }
  return e;
}
function _B0(t) {
  const e = [],
    n = new Map(t.stateByRowId);
  for (const i of t.rejections) {
    const r = t.liveRevisions.get(i.rowId);
    if (r === void 0 || r !== i.revision) continue;
    const s = n.get(i.rowId);
    if (s !== void 0 && s.mintedFromRevision >= i.revision) continue;
    const a = s !== void 0 && i.revision === s.mintedFromRevision + 1 && t.nowMs - s.mintedAtMs <= aUg ? s.consecutiveBridges + 1 : 1;
    a > oUg && t.capExemptRowIds?.has(i.rowId) !== !0 || (n.set(i.rowId, {
      mintedFromRevision: i.revision,
      consecutiveBridges: a,
      mintedAtMs: t.nowMs
    }), e.push(i.rowId));
  }
  return {
    invalidateRowIds: e,
    nextStateByRowId: n
  };
}
function bB0(t) {
  let e;
  for (const [n, i] of t.stateByRowId) {
    const r = t.liveRevisions.get(n);
    r !== void 0 && r <= i.mintedFromRevision + 1 || (e ??= new Map(t.stateByRowId), e.delete(n));
  }
  return e ?? t.stateByRowId;
}
var oUg,
  aUg,
  lUg = L({
    "local-growth-bridge.ts"() {
      "use strict";

      E(), oUg = 8, aUg = 1e3;
    }
  });
function yB0(t) {
  return !Number.isFinite(t) || t <= 0 ? 1 : Math.max(.5, Math.round(t * 4) / 4);
}
function oCs(t, e) {
  const n = Number.parseFloat(t);
  return Number.isFinite(n) && n > 0 ? n : e;
}
function cUg(t) {
  const e = oCs(t.fontSize, 14),
    n = oCs(t.lineHeight, Math.round(e * 1.5)),
    i = t.font !== "" ? t.font : `${t.fontWeight || "400"} ${e}px ${t.fontFamily || "sans-serif"}`,
    r = {
      ...dUg,
      font: i,
      lineHeightPx: n,
      letterSpacingPx: Number.parseFloat(t.letterSpacing) || 0
    };
  return {
    epoch: k8g(`${i}/${n}`),
    body: r,
    heading1: r,
    heading2: r,
    code: {
      ...r,
      whiteSpace: "pre-wrap"
    },
    marker: r
  };
}
function m9l(t) {
  if (t == null || typeof getComputedStyle != "function") return Jws({
    contentWidthPx: 0,
    typography: cUg({}),
    zoomFactor: 1,
    dprBucket: 1,
    schemaVersion: f9l
  });
  const e = getComputedStyle(t),
    n = oCs(e.paddingLeft, 0) + oCs(e.paddingRight, 0);
  return Jws({
    contentWidthPx: Math.max(0, t.clientWidth - n),
    typography: cUg(e),
    zoomFactor: 1,
    dprBucket: yB0(typeof devicePixelRatio == "number" ? devicePixelRatio : 1),
    schemaVersion: f9l
  });
}
function uUg(t) {
  let e = m9l(t);
  return {
    subscribe(n) {
      if (t == null) return () => {};
      const i = () => {
        const o = m9l(t);
        o.id !== e.id && (e = o, n());
      };
      i();
      const r = typeof ResizeObserver == "function" ? new ResizeObserver(i) : null;
      r?.observe(t);
      const s = t.ownerDocument.defaultView;
      return s?.addEventListener("resize", i), () => {
        r?.disconnect(), s?.removeEventListener("resize", i);
      };
    },
    read: () => e
  };
}
var f9l,
  dUg,
  hUg = L({
    "plane-epoch.ts"() {
      "use strict";

      E(), aDe(), X4l(), f9l = 1, dUg = {
        font: "400 14px sans-serif",
        lineHeightPx: 20,
        letterSpacingPx: 0,
        whiteSpace: "normal",
        wordBreak: "normal",
        overflowWrap: "break-word",
        fontKerning: "none",
        fontVariantLigatures: "none"
      };
    }
  });
function pUg(t) {
  return {
    height: `${t}px`,
    position: "relative",
    width: "100%"
  };
}
function SB0(t) {
  const {
    zIndex: e,
    topInset: n = 0
  } = t;
  return {
    ...aCs,
    pointerEvents: "auto",
    position: "sticky",
    top: n,
    zIndex: e
  };
}
function kB0(t) {
  return {
    maxHeight: `${t.heightPx}px`,
    overflowY: "clip",
    overflowClipMargin: `${t.marginPx}px`
  };
}
function mUg(t) {
  const {
      topPx: e,
      stickyBoundaryHeightPx: n,
      clip: i
    } = t,
    r = n !== void 0;
  return {
    position: "absolute",
    top: r ? `${e}px` : 0,
    left: 0,
    right: 0,
    ...(r ? {
      height: `${n}px`,
      pointerEvents: "none"
    } : {
      transform: `translateY(${e}px)`
    }),
    ...(i === void 0 ? void 0 : kB0(i))
  };
}
var fUg,
  aCs,
  g9l,
  gUg = L({
    "row-frame.ts"() {
      "use strict";

      E(), fUg = {
        height: "100%",
        overflowAnchor: "none",
        overflowY: "auto",
        position: "relative",
        scrollbarGutter: "stable both-edges"
      }, aCs = {
        contain: "layout",
        display: "flow-root"
      }, g9l = {
        display: "flow-root"
      };
    }
  });
function wB0(t) {
  switch (t.kind) {
    case "settled-uncorrected":
      return t.observation.kind === "observed";
    case "settled-corrected":
      return !0;
    case "monotonic-streaming":
      return t.hasAdmittedSample;
    default:
      {
        const e = t;
        throw new TypeError(`unknown measured policy ${JSON.stringify(e)}`);
      }
  }
}
function CB0(t, e) {
  let n;
  for (const [i, r] of t.entries()) {
    const s = e.rows[e.indexOf(r.rowId) ?? -1];
    if (s === void 0 || s.rowId !== r.rowId || s.revision === r.revision) continue;
    let o;
    for (const [a, l] of r.parts.entries()) {
      if (l.kind !== "measured") continue;
      const c = s.parts.find(u => u.kind === "measured" && u.partId === l.partId);
      c === void 0 || c.kind !== "measured" || !wB0(c.policy) || c.committedPx === l.committedPx || (o ??= [...r.parts], o[a] = {
        ...l,
        estimatePx: Yws(c.committedPx),
        committedPx: c.committedPx
      });
    }
    o !== void 0 && (n ??= [...t], n[i] = {
      ...r,
      parts: o
    });
  }
  return n ?? t;
}
var TB0 = L({
  "carry-committed-heights.ts"() {
    "use strict";

    E(), aDe();
  }
});
function EB0(t, e, n, i) {
  e !== null && vUg(e, t);
  for (const [r, s] of n) _Ug(t, r, s, i);
}
function vUg(t, e) {
  const n = `${e.totalSizePx}px`;
  t.style.height !== n && (t.style.height = n);
}
function _Ug(t, e, n, i) {
  const r = t.rows.find(c => c.rowId === e);
  if (r === void 0) return;
  const s = r.stickyBoundaryHeightPx !== void 0;
  if (!s && !i.has(n)) {
    const c = `translateY(${r.topPx}px)`;
    n.style.transform !== c && (n.style.transform = c);
    return;
  }
  s ? i.add(n) : i.delete(n);
  const o = s ? `${r.topPx}px` : "",
    a = s ? "" : `translateY(${r.topPx}px)`,
    l = s ? `${r.stickyBoundaryHeightPx}px` : "";
  n.style.top !== o && (n.style.top = o), n.style.transform !== a && (n.style.transform = a), n.style.height !== l && (n.style.height = l);
}
var IB0 = L({
  "apply-committed-geometry.ts"() {
    "use strict";

    E();
  }
});
function JQt(t, e) {
  switch (e.kind) {
    case "input":
      {
        const n = g8g(e.input),
          i = n === 0 ? bUg(t) : n;
        return t.kind === "pointer-held" ? {
          kind: "pointer-held",
          lastInputAtMs: e.atMs,
          direction: i,
          input: e.input
        } : {
          kind: "recent",
          lastInputAtMs: e.atMs,
          direction: i,
          input: e.input
        };
      }
    case "pointer-down":
      return {
        kind: "pointer-held",
        lastInputAtMs: e.atMs,
        direction: bUg(t),
        input: z4l
      };
    case "pointer-up":
      return t.kind === "pointer-held" ? {
        kind: "recent",
        lastInputAtMs: t.lastInputAtMs,
        direction: t.direction,
        input: t.input
      } : t;
    case "scroll-direction":
      switch (t.kind) {
        case "idle":
          return t;
        case "recent":
          return {
            ...t,
            direction: e.direction
          };
        case "pointer-held":
          return {
            ...t,
            direction: e.direction
          };
        default:
          {
            const n = t;
            throw new TypeError(`unknown user input state ${JSON.stringify(n)}`);
          }
      }
    case "time-observed":
      return t.kind === "recent" && e.nowMs - t.lastInputAtMs > e.inputWindowMs ? {
        kind: "idle"
      } : t;
    case "reset":
      return {
        kind: "idle"
      };
    default:
      {
        const n = e;
        throw new TypeError(`unknown user input event ${JSON.stringify(n)}`);
      }
  }
}
function xB0(t) {
  const e = JQt(t.state, {
    kind: "time-observed",
    nowMs: t.nowMs,
    inputWindowMs: t.inputWindowMs
  });
  switch (e.kind) {
    case "idle":
      return {
        state: e,
        msSinceUserInput: v8g,
        direction: 0,
        input: z4l,
        isPointerHeld: !1
      };
    case "recent":
      return {
        state: e,
        msSinceUserInput: Math.max(0, t.nowMs - e.lastInputAtMs),
        direction: e.direction,
        input: e.input,
        isPointerHeld: !1
      };
    case "pointer-held":
      return {
        state: e,
        msSinceUserInput: Math.max(0, t.nowMs - e.lastInputAtMs),
        direction: e.direction,
        input: e.input,
        isPointerHeld: !0
      };
    default:
      {
        const n = e;
        throw new TypeError(`unknown user input state ${JSON.stringify(n)}`);
      }
  }
}
function AB0(t, e) {
  switch (e.kind) {
    case "bound-correction-requested":
      return {
        kind: "awaiting-observation",
        targetScrollTopPx: e.targetScrollTopPx
      };
    case "unbound-correction-requested":
      return {
        kind: "pending-bind",
        targetScrollTopPx: e.targetScrollTopPx
      };
    case "write-applied":
      return t.kind === "idle" ? t : {
        kind: "awaiting-observation",
        targetScrollTopPx: e.observedScrollTopPx
      };
    case "write-skipped":
      return {
        kind: "idle"
      };
    case "clamp-observed":
      return {
        kind: "awaiting-observation",
        targetScrollTopPx: e.observedScrollTopPx
      };
    case "scroll-observed":
      return t.kind === "pending-bind" ? t : {
        kind: "idle"
      };
    case "user-input":
      return t.kind === "awaiting-observation" ? t : {
        kind: "idle"
      };
    case "element-unbound":
      return t.kind === "awaiting-observation" ? {
        kind: "pending-bind",
        targetScrollTopPx: t.targetScrollTopPx
      } : t;
    default:
      {
        const n = e;
        throw new TypeError(`unknown programmatic scroll event ${JSON.stringify(n)}`);
      }
  }
}
function RB0(t, e) {
  return t.kind === "awaiting-observation" && t.targetScrollTopPx === e;
}
function bUg(t) {
  return t.kind === "idle" ? 0 : t.direction;
}
function PB0(t, e, n) {
  const i = t.scroll;
  if (i === void 0 || i.motion === "smooth" === e) return t.next;
  const r = e ? n : i.targetScrollTopPx;
  return {
    ...t.next,
    viewport: {
      ...t.next.viewport,
      scrollTopPx: r
    }
  };
}
var MB0 = L({
  "controller-state.ts"() {
    "use strict";

    E(), V4l();
  }
});
function DB0(t) {
  switch (t) {
    case "scroll":
      return "scroll-observation";
    case "observer":
    case "options":
    case "layout":
    case "input":
    case "deadline":
    case "input-quiet":
    case "held-replay":
    case "navigation":
      return "state-change";
    default:
      {
        const e = t;
        throw new TypeError(`unknown publish source ${JSON.stringify(e)}`);
      }
  }
}
function NB0(t) {
  const e = DB0(t.source),
    n = t.followState.kind === "active" && (t.source === "input-quiet" || t.followOwedAtQuietInput);
  return {
    ...t.facts,
    trigger: e,
    isProgrammaticScrollActive: t.programmaticMotionActive || e === "scroll-observation" && t.offsetMatchesProgrammaticWrite,
    follow: n ? {
      kind: "interrupted"
    } : t.followState,
    isUserPointerDown: t.userInput.isPointerHeld,
    msSinceUserScrollInput: t.userInput.msSinceUserInput,
    userScrollDir: t.userInput.direction,
    userInput: t.userInput.input
  };
}
function LB0(t, e) {
  return t.trigger === "state-change" && t.follow.kind === "interrupted" && !t.isUserPointerDown && t.msSinceUserScrollInput > e;
}
var OB0 = L({
  "frame-trigger.ts"() {
    "use strict";

    E();
  }
});
function FB0({
  hidden: t,
  parked: e,
  scrollElement: n
}) {
  return t === !0 ? "park" : t !== !1 || !e || n === null ? void 0 : (typeof n.checkVisibility != "function" || n.checkVisibility()) && n.clientHeight > 0 ? "unpark" : void 0;
}
var BB0 = L({
  "host-surface-visibility.ts"() {
    "use strict";

    E();
  }
});
function UB0(t) {
  if (t.defaultPrevented || t.altKey || t.ctrlKey || t.metaKey || t.shiftKey) return;
  const e = t.target;
  if (!(e instanceof HTMLElement && (e.isContentEditable || e.closest("input, textarea, select") !== null || jB0(e) || t.key === " " && e.closest("button") !== null))) switch (t.key) {
    case "ArrowDown":
    case "PageDown":
    case "End":
    case " ":
      return 1;
    case "ArrowUp":
    case "PageUp":
    case "Home":
      return -1;
    default:
      return;
  }
}
function jB0(t) {
  const e = t.closest("[contenteditable]");
  return e !== null && e.getAttribute("contenteditable") !== "false";
}
var $B0 = L({
  "keyboard-intent.ts"() {
    "use strict";

    E();
  }
});
function yUg(t) {
  const {
      sample: e,
      model: n,
      geometry: i,
      epoch: r
    } = t,
    s = i.indexOf(e.rowId),
    o = s === void 0 ? void 0 : i.rows[s];
  if (n === void 0 || !t.isCurrentSource || n.revision !== e.revision || (r.kind === "incoming" ? r.id : i.epoch.id) !== e.epochId || o === void 0 || o.revision !== e.revision || r.kind === "committed" && o.epochId !== e.epochId) return;
  const a = o.parts.find(c => c.kind === "measured");
  if (a === void 0) return;
  const l = e.source.kind === "border-box" ? Xws(Math.max(0, e.heightPx - (o.heightPx - a.committedPx))) : e.heightPx;
  return {
    kind: "measured-verification",
    rowId: o.rowId,
    partId: a.partId,
    revision: o.revision,
    epochId: e.epochId,
    measuredPx: l,
    measurementOrder: e.measurementOrder
  };
}
function HB0(t) {
  const e = [],
    n = [];
  for (const i of t.samples) {
    const r = yUg({
      sample: i,
      model: t.models.get(i.rowId),
      geometry: t.geometry,
      isCurrentSource: t.isCurrentSource(i),
      epoch: {
        kind: "committed"
      }
    });
    r !== void 0 && (WB0(r, t.geometry, t.tolerancePx) ? n.push(r.rowId) : e.push(r));
  }
  return {
    proposals: e,
    reverified: n
  };
}
function WB0(t, e, n) {
  const i = e.indexOf(t.rowId),
    s = (i === void 0 ? void 0 : e.rows[i])?.parts.find(o => o.partId === t.partId);
  return s?.kind === "measured" && GB0(s.policy) && Math.abs(t.measuredPx - s.committedPx) <= n;
}
function GB0(t) {
  return t.kind === "monotonic-streaming" && t.awaitsConfirmation === !0 ? !1 : t.kind === "settled-corrected" || t.observation.kind === "observed";
}
function qB0(t) {
  const e = [],
    n = new Map();
  let i = t.latestMeasurementOrder;
  for (const r of t.rowIds) {
    const s = t.next.get(r),
      o = t.previous.get(r),
      a = t.measurementElements.get(r),
      l = s?.parts.find(d => d.kind === "measured");
    if (s === void 0 || o === void 0 || t.epochChanged !== !0 && s.revision <= o.revision || s.presentation === "placeholder" || a === void 0 || l === void 0) continue;
    const c = a.box === "border-box" ? s.parts.filter(d => d.kind !== "measured") : [];
    if (c.some(d => d.kind === "sibling-remainder")) continue;
    const u = t.sampler.readElementHeightPx(a.element);
    u === void 0 || u <= 0 || (i = w8g(i), n.set(r, u), e.push({
      kind: "measured-verification",
      rowId: r,
      partId: l.partId,
      revision: s.revision,
      epochId: t.epochId,
      measuredPx: Xws(Math.max(0, u - e9l(c))),
      measurementOrder: i,
      ...(t.sampler.provisional ? {
        provisional: !0
      } : {})
    }));
  }
  return {
    proposals: e,
    sampledHeightPx: n,
    latestMeasurementOrder: i
  };
}
function zB0(t) {
  const {
      source: e
    } = t,
    n = [];
  for (const a of e.kind === "surface-fold" ? e.samples : []) {
    const l = yUg({
      sample: a,
      model: t.next.get(a.rowId),
      geometry: t.geometry,
      isCurrentSource: t.isCurrentSource(a),
      epoch: {
        kind: "incoming",
        id: e.epochId
      }
    });
    l !== void 0 && n.push(l);
  }
  const i = new Set(n.map(a => a.rowId)),
    r = new Set();
  let s = t.latestMeasurementOrder;
  if (t.revisedRowSampler !== void 0) {
    const a = qB0({
      previous: t.previous,
      next: t.next,
      rowIds: t.measuredRowIds.filter(l => !i.has(l)),
      measurementElements: t.measurementElements,
      epochId: e.epochId,
      epochChanged: e.kind === "surface-fold",
      sampler: t.revisedRowSampler,
      latestMeasurementOrder: s
    });
    s = a.latestMeasurementOrder;
    for (const l of a.proposals) n.push(l), i.add(l.rowId);
    for (const [l, c] of a.sampledHeightPx) {
      const u = t.measurementElements.get(l)?.element,
        d = u === void 0 ? void 0 : t.lastObservedHeightPx(u),
        h = t.revisedRowSampler.provisional && t.next.get(l)?.parts.some(p => p.kind === "measured" && p.policy.kind === "monotonic-streaming");
      d !== void 0 && Math.abs(d - c) <= t.tolerancePx && h !== !0 && r.add(l);
    }
  }
  const o = e.kind === "host" ? t.measuredRowIds.filter(a => !r.has(a)) : t.measuredRowIds.filter(a => !i.has(a) && t.next.get(a)?.presentation !== "placeholder");
  return {
    proposals: n,
    reobserve: o,
    latestMeasurementOrder: s
  };
}
function VB0(t, e, n) {
  if (t !== void 0) for (const i of n) {
    const r = e.get(i);
    r !== void 0 && (t.unobserve(r.element), t.observe(r.element));
  }
}
function KB0(t, e) {
  if (e.releaseHeldShrinkAtCommittedBox !== !0 && !e.isDue) return [];
  const n = [...t.values()];
  return t.clear(), n;
}
function YB0(t, e) {
  const n = [],
    i = new Map();
  for (const r of [...t, ...e]) if (r.kind === "measured-verification") {
    const s = i.get(r.rowId);
    (s === void 0 || r.measurementOrder > s.measurementOrder) && i.set(r.rowId, r);
  } else n.push(r);
  return [...n, ...i.values()];
}
var XB0 = L({
  "measurement-proposals.ts"() {
    "use strict";

    E(), aDe(), ZQt();
  }
});
function QB0(t) {
  return t.request.kind === "instant" ? {
    kind: "instant",
    target: t.request.target,
    origin: t.request.origin,
    reason: "requested"
  } : t.reducedMotion.kind === "reduce" ? {
    kind: "instant",
    target: t.request.target,
    origin: t.request.origin,
    reason: "reduced-motion"
  } : t.request;
}
function ZB0(t) {
  switch (t.target.kind) {
    case "bottom":
      return CNn({
        snapshot: t.snapshot,
        destination: {
          kind: "bottom"
        }
      });
    case "row":
      {
        const e = SUg(t.snapshot, t.target.rowId);
        if (e === void 0) return kUg(t.target.rowId);
        if (t.target.align !== "nearest") return CNn({
          snapshot: t.snapshot,
          destination: {
            kind: "row-aligned",
            rowId: t.target.rowId,
            align: t.target.align,
            offsetPx: t.target.offsetPx
          }
        });
        const n = t.snapshot.viewport.scrollTopPx,
          i = n + t.snapshot.viewport.viewportHeightPx,
          r = e.topPx + e.heightPx;
        return e.topPx >= n && r <= i || e.topPx <= n && r >= i ? CNn({
          snapshot: t.snapshot,
          destination: {
            kind: "row-edge",
            rowId: t.target.rowId,
            edgeOffsetPx: e.topPx - n
          }
        }) : CNn({
          snapshot: t.snapshot,
          destination: {
            kind: "row-aligned",
            rowId: t.target.rowId,
            align: r > i ? "end" : "start",
            offsetPx: t.target.offsetPx
          }
        });
      }
    case "offset":
      return CNn({
        snapshot: t.snapshot,
        destination: {
          kind: "offset",
          scrollTopPx: t.target.scrollTopPx,
          lastUserDirection: t70(t.snapshot.viewport.scrollTopPx, t.target.scrollTopPx)
        }
      });
    default:
      {
        const e = t.target;
        throw new TypeError(`unknown navigation target ${JSON.stringify(e)}`);
      }
  }
}
function CNn(t) {
  const e = e70(t.snapshot);
  switch (t.destination.kind) {
    case "bottom":
      {
        const n = {
          kind: "bottom"
        };
        return {
          kind: "resolved",
          resolved: {
            destination: t.destination,
            targetScrollTopPx: e,
            arrivalTarget: n
          }
        };
      }
    case "row-aligned":
    case "row-edge":
      {
        const n = SUg(t.snapshot, t.destination.rowId);
        if (n === void 0) return kUg(t.destination.rowId);
        const i = t.destination.kind === "row-edge" ? n.topPx - t.destination.edgeOffsetPx : JB0({
            rowTopPx: n.topPx,
            rowHeightPx: n.heightPx,
            viewportHeightPx: t.snapshot.viewport.viewportHeightPx,
            align: t.destination.align,
            offsetPx: t.destination.offsetPx
          }),
          r = wUg({
            value: i,
            min: 0,
            max: e
          }),
          s = {
            kind: "row",
            rowId: t.destination.rowId,
            edgeOffsetPx: n.topPx - r
          };
        return {
          kind: "resolved",
          resolved: {
            destination: t.destination,
            targetScrollTopPx: r,
            arrivalTarget: s
          }
        };
      }
    case "offset":
      {
        const n = wUg({
            value: t.destination.scrollTopPx,
            min: 0,
            max: e
          }),
          i = {
            kind: "offset",
            scrollTopPx: t.destination.scrollTopPx,
            arrivalMode: {
              kind: "free",
              lastUserDirection: t.destination.lastUserDirection
            }
          };
        return {
          kind: "resolved",
          resolved: {
            destination: t.destination,
            targetScrollTopPx: n,
            arrivalTarget: i
          }
        };
      }
    default:
      {
        const n = t.destination;
        throw new TypeError(`unknown navigation destination ${JSON.stringify(n)}`);
      }
  }
}
function SUg(t, e) {
  const n = t.indexOf(e),
    i = n === void 0 ? void 0 : t.rows[n],
    r = t.offsetOf(e);
  return i === void 0 || r === void 0 ? void 0 : {
    topPx: r,
    heightPx: i.heightPx
  };
}
function JB0(t) {
  switch (t.align) {
    case "start":
      return t.rowTopPx + t.offsetPx;
    case "center":
      return t.rowTopPx - (t.viewportHeightPx - t.rowHeightPx) / 2 + t.offsetPx;
    case "end":
      return t.rowTopPx + t.rowHeightPx - t.viewportHeightPx + t.offsetPx;
    default:
      {
        const e = t.align;
        throw new TypeError(`unknown resolved navigation alignment ${JSON.stringify(e)}`);
      }
  }
}
function e70(t) {
  return Math.max(0, t.totalSizePx - t.viewport.viewportHeightPx);
}
function kUg(t) {
  return {
    kind: "unresolved",
    reason: "row-not-found",
    rowId: t
  };
}
function t70(t, e) {
  return e > t ? 1 : e < t ? -1 : 0;
}
function wUg(t) {
  if (!Number.isFinite(t.value)) throw new RangeError(`navigation target must be finite, got ${t.value}`);
  return Math.min(t.max, Math.max(t.min, t.value));
}
function n70(t) {
  const e = ZB0({
    snapshot: t.snapshot,
    target: t.motion.target
  });
  return e.kind === "unresolved" ? {
    kind: "unresolved",
    resolution: e
  } : {
    kind: "started",
    state: t.motion.kind === "instant" ? {
      kind: "instant",
      navigationId: t.navigationId,
      target: t.motion.target,
      origin: t.motion.origin,
      resolvedTarget: e.resolved,
      startedAtMs: t.startedAtMs,
      reason: t.motion.reason
    } : {
      kind: "smooth",
      navigationId: t.navigationId,
      target: t.motion.target,
      origin: t.motion.origin,
      resolvedTarget: e.resolved,
      startedAtMs: t.startedAtMs,
      watchdogDeadlineMs: t.startedAtMs + t.motion.watchdog.timeoutMs
    }
  };
}
function i70(t, e) {
  return t.kind === "idle" || t.navigationId !== e.navigationId ? {
    kind: "stale",
    state: t
  } : {
    kind: "completed",
    state: {
      kind: "idle"
    },
    navigationId: e.navigationId,
    outcome: e.outcome
  };
}
function CUg(t) {
  const e = CNn({
    snapshot: t.snapshot,
    destination: t.state.resolvedTarget.destination
  });
  return e.kind === "unresolved" ? {
    kind: "unresolved",
    resolution: e
  } : {
    kind: "retargeted",
    state: {
      ...t.state,
      resolvedTarget: e.resolved
    }
  };
}
var lCs,
  r70 = L({
    "navigation.ts"() {
      "use strict";

      E(), lCs = 1;
    }
  });
function s70(t) {
  return Math.max(v9l, Math.abs(t.distancePx) / Math.max(t.remainingTravelMs ?? _9l, xUg));
}
function o70(t) {
  return {
    targetScrollTopPx: t.targetScrollTopPx,
    startScrollTopPx: t.startScrollTopPx,
    maxVelocityPxPerMs: t.pace.maxVelocityPxPerMs,
    positionPx: t.startScrollTopPx,
    landedPx: t.startScrollTopPx,
    velocityPxPerMs: 0,
    lastTickMs: t.nowMs,
    cancelFrame: () => {},
    cancelWatchdog: () => {}
  };
}
function a70(t, e) {
  t.targetScrollTopPx = e.targetPx, t.maxVelocityPxPerMs = Math.max(t.maxVelocityPxPerMs, e.pace.maxVelocityPxPerMs);
}
function l70(t, e, n) {
  if (e === void 0) return !1;
  const i = Math.abs(e.targetScrollTopPx - t) <= n;
  return !PUg.has(e.reason) && i;
}
function c70(t, e, n) {
  const i = Math.min(n, IUg),
    r = t.maxVelocityPxPerMs ?? v9l,
    s = e - t.positionPx;
  if (s === 0) return {
    positionPx: e,
    velocityPxPerMs: 0
  };
  const o = EUg,
    a = o * o * s - 2 * o * t.velocityPxPerMs,
    l = Math.sign(s),
    c = Math.max(-r, Math.min(r, t.velocityPxPerMs + a * i)),
    u = Math.max(AUg * i, RUg),
    d = Math.max(c * l * i, u),
    h = t.positionPx + l * d;
  return Math.sign(e - h) !== l ? {
    positionPx: e,
    velocityPxPerMs: 0
  } : {
    positionPx: h,
    velocityPxPerMs: i > 0 ? l * d / i : t.velocityPxPerMs
  };
}
var TUg,
  EUg,
  IUg,
  v9l,
  _9l,
  xUg,
  AUg,
  RUg,
  b9l,
  PUg,
  u70 = L({
    "smooth-follow.ts"() {
      "use strict";

      E(), TUg = 250, EUg = 2 * Math.PI / 350, IUg = 40, v9l = 3.6, _9l = 800, xUg = 250, AUg = .25, RUg = 1, b9l = 1, PUg = new Set(["user-navigation", "restore", "disclosure-toggle", "epoch-change"]);
    }
  });
function MUg(t) {
  return t.reuseScrollTopShadow === !0;
}
function d70(t, e, n) {
  const i = MUg(t) ? AR : 0;
  return e !== void 0 && e > n.totalSizePx - n.geometry.viewport.viewportHeightPx + i;
}
function h70(t, e, n, i) {
  if (e !== null) return MUg(t) ? n ?? i.geometry.viewport.scrollTopPx : e.scrollTop;
}
function p70(t, e, n, i) {
  return t.observePendingReaderScroll === !0 && i && e !== null && n !== void 0 && e.clientHeight > 0 && Math.abs(e.scrollTop - n) >= AR;
}
var DUg,
  m70 = L({
    "opt-in-reads.ts"() {
      "use strict";

      E(), EAt(), DUg = class {
        constructor(t) {
          this.environment = t, this.heights = new WeakMap(), this.read = e => this.heights.get(e);
        }
        record(t, e) {
          this.heights.set(t, e);
        }
        sampler(t, e) {
          if (e) return;
          if (t.sampleObservedHeights === !0) return {
            readElementHeightPx: this.read,
            provisional: !0
          };
          const n = this.environment.readElementHeightPx;
          return n === void 0 ? void 0 : {
            readElementHeightPx: n,
            provisional: !1
          };
        }
      };
    }
  }),
  NUg,
  f70 = L({
    "read-width-epoch.ts"() {
      "use strict";

      E(), X4l(), NUg = class {
        constructor(t) {
          this.host = t, this.retained = [];
        }
        forHost(t, e) {
          return this.host = t.epoch, t.readContentWidthPx === void 0 && (this.readWidthPx = void 0), this.readWidthPx === void 0 ? t : {
            ...t,
            epoch: this.at(e.contentWidthPx)
          };
        }
        observe(t) {
          this.readWidthPx = t;
        }
        current() {
          return this.readWidthPx === void 0 ? void 0 : this.at(this.readWidthPx);
        }
        retain(t) {
          this.retained = t;
        }
        keepOutsideBand(t) {
          const {
            firstIndex: e,
            lastIndex: n
          } = t.window;
          return this.retained = this.retained.filter(i => {
            const r = t.geometry.indexOf(i);
            return r !== void 0 && (r < e || r > n);
          }), this.retained;
        }
        release() {
          const t = this.retained.length > 0;
          return this.retained = [], t;
        }
        withRetainedRows(t) {
          return this.retained.length === 0 ? t : {
            ...t,
            forcedRowIds: [...t.forcedRowIds, ...this.retained]
          };
        }
        at(t) {
          const e = this.composed;
          if (e !== void 0 && e.host.id === this.host.id && e.epoch.contentWidthPx === t) return e.epoch;
          const n = B90(this.host, t);
          return this.composed = {
            host: this.host,
            epoch: n
          }, n;
        }
      };
    }
  }),
  LUg,
  g70 = L({
    "resize-turn-observer.ts"() {
      "use strict";

      E(), LUg = class {
        constructor(t, e) {
          this.environment = t, this.inTurn = !1, this.held = new Set(), this.defers = e.deferObservesInResizeTurn === !0;
        }
        ensure(t) {
          this.observer ??= this.environment.createResizeObserver(e => this.turn(() => t(e)));
        }
        turn(t) {
          if (!this.defers) {
            t();
            return;
          }
          this.inTurn = !0;
          try {
            t();
          } finally {
            this.inTurn = !1;
          }
        }
        observe(t) {
          if (!this.inTurn) {
            this.observer?.observe(t);
            return;
          }
          this.held.add(t), this.cancelHeldFrame ??= this.environment.requestFrame(() => {
            this.cancelHeldFrame = void 0;
            const e = [...this.held];
            this.held.clear();
            for (const n of e) this.observer?.observe(n);
          });
        }
        unobserve(t) {
          this.held.delete(t), this.observer?.unobserve(t);
        }
        disconnect() {
          this.cancelHeldFrame?.(), this.cancelHeldFrame = void 0, this.held.clear(), this.observer?.disconnect();
        }
      };
    }
  });
function OUg(t, e, n) {
  let i = n;
  for (const r of t) if (!r.cancelled) try {
    r.run(e);
  } catch (s) {
    i ??= {
      error: s
    };
  }
  return i;
}
function FUg(t) {
  let e = [],
    n = [],
    i,
    r = !1;
  const s = l => {
      r = !1;
      const c = e;
      e = [], i = n, n = [];
      const u = OUg(c, l, void 0),
        d = i;
      i = void 0;
      const h = OUg(d, l, u);
      if (h !== void 0) throw h.error;
    },
    o = () => {
      r || (r = !0, t(s));
    },
    a = (l, c) => {
      const u = {
        run: c,
        cancelled: !1
      };
      return l.push(u), l !== i && o(), () => {
        u.cancelled = !0;
      };
    };
  return {
    read: l => a(e, l),
    write: l => a(i ?? n, l)
  };
}
var BUg = L({
  "layout-batch.ts"() {
    "use strict";

    E();
  }
});
function v70(t) {
  return t.observeSurfaceVisibility === !0;
}
function _70(t) {
  return t.coalesceScrollTimers === !0;
}
function b70(t) {
  return t.batchLayoutReads === !0;
}
function UUg(t) {
  return typeof t.checkVisibility != "function" || t.checkVisibility();
}
function jUg(t) {
  let e, n;
  const i = s => {
      n = {
        atMs: t.now() + s,
        cancel: t.scheduleDeadline(r, s)
      };
    },
    r = () => {
      n = void 0;
      const s = e;
      if (s === void 0) return;
      const o = s.atMs - t.now();
      if (o > 0) {
        i(o);
        return;
      }
      e = void 0, s.callback();
    };
  return (s, o) => {
    const a = {
      callback: s,
      atMs: t.now() + o
    };
    return e = a, (n === void 0 || n.atMs > a.atMs) && (n?.cancel(), i(o)), () => {
      e === a && (e = void 0);
    };
  };
}