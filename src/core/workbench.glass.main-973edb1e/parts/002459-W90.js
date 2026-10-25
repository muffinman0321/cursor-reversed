function W90(t) {
  switch (t.kind) {
    case "settled-uncorrected":
    case "monotonic-streaming":
      return t.observation.kind === "observed" ? t.observation.measurementOrder : void 0;
    case "settled-corrected":
      return t.measurementOrder;
    default:
      {
        const e = t;
        throw new TypeError(`unknown measured part policy ${JSON.stringify(e)}`);
      }
  }
}
function G90(t, e) {
  switch (t.kind) {
    case "settled-uncorrected":
      return {
        kind: "settled-uncorrected",
        observation: iCs(e),
        lateGrowth: t.lateGrowth
      };
    case "settled-corrected":
      return {
        kind: "settled-corrected",
        measurementOrder: e,
        lateGrowth: t.lateGrowth
      };
    case "monotonic-streaming":
      return {
        kind: "monotonic-streaming",
        observation: iCs(e),
        hasAdmittedSample: t.hasAdmittedSample,
        ...(t.awaitsConfirmation === !0 ? {
          awaitsConfirmation: !0
        } : {})
      };
    default:
      {
        const n = t;
        throw new TypeError(`unknown measured part policy ${JSON.stringify(n)}`);
      }
  }
}
function q90(t, e) {
  return t.kind !== "monotonic-streaming" ? t : e === !0 ? {
    ...t,
    awaitsConfirmation: !0
  } : t.awaitsConfirmation !== !0 ? t : {
    kind: "monotonic-streaming",
    observation: t.observation,
    hasAdmittedSample: !0
  };
}
function iCs(t) {
  return {
    kind: "observed",
    measurementOrder: t
  };
}
var M8g = L({
  "measured-policy.ts"() {
    "use strict";

    E(), aDe();
  }
});
function D8g(t) {
  return !t.isGenerating && !t.isPinnedBottom && (t.isUserPointerDown || t.msSinceUserScrollInput <= t.userInputWindowMs);
}
var J4l = L({
  "motion.ts"() {
    "use strict";

    E();
  }
});
function rCs(t) {
  return {
    kind: "settled-uncorrected",
    observation: {
      kind: "none"
    },
    lateGrowth: t?.lateGrowth ?? "reject"
  };
}
function N8g() {
  return {
    kind: "monotonic-streaming",
    observation: {
      kind: "none"
    },
    hasAdmittedSample: !1
  };
}
function z90(t) {
  switch (t.phase) {
    case "reserved":
    case "terminal":
      return t.heightPx;
    case "state-table":
      {
        const e = t.sizes.get(t.active);
        if (e === void 0) throw new RangeError(`state-table slot has no size for active state "${t.active}"`);
        return e;
      }
  }
}
function L8g(t) {
  switch (t.kind) {
    case "text":
      return t.heightPx;
    case "slot":
      return z90(t.contract);
    case "measured":
      return t.committedPx;
    case "chrome":
      return t.heightPx;
    case "sibling-remainder":
      throw new RangeError(`sibling remainder "${t.partId}" requires sibling resolution`);
  }
}
function e9l(t) {
  let e = kNn;
  for (const n of t) e = Qws(e, L8g(n));
  return e;
}
function t9l(t, e) {
  const n = new Set();
  for (const i of t) {
    if (n.has(i.partId)) throw new RangeError(`row "${e}" has duplicate partId "${i.partId}"`);
    n.add(i.partId);
  }
}
var ZQt = L({
  "parts.ts"() {
    "use strict";

    E(), aDe();
  }
});
function O8g(t) {
  return i9l.has(t);
}
function n9l(t) {
  i9l.add(t);
}
var i9l,
  F8g = L({
    "remainder-free.ts"() {
      "use strict";

      E(), i9l = new WeakSet();
    }
  });
function r9l(t) {
  const e = U8g(t);
  return e.kind === "ordinary" ? e.ordinaryHeightPx : void 0;
}
function B8g(t) {
  const e = t.map(a => U8g(a)),
    n = new Map();
  for (const a of e) {
    if (n.has(a.row.rowId)) throw new RangeError(`duplicate rowId "${a.row.rowId}"`);
    n.set(a.row.rowId, a);
  }
  let i = !1;
  for (const a of e) a.kind !== "ordinary" && (i = !0, V90(a.remainder, n));
  let r = !1;
  const s = e.map(a => {
      const l = a.kind === "ordinary" ? a.ordinaryHeightPx : Qws(a.ordinaryHeightPx, K90(a.remainder, n));
      return l === a.row.heightPx ? a.row : (r = !0, {
        ...a.row,
        heightPx: l
      });
    }),
    o = r ? s : t;
  return i || n9l(o), o;
}
function U8g(t) {
  let e = kNn,
    n;
  for (const i of t.parts) {
    if (i.kind === "sibling-remainder") {
      if (n !== void 0) throw new RangeError(`row "${t.rowId}" has more than one sibling remainder`);
      n = i;
      continue;
    }
    e = Qws(e, L8g(i));
  }
  return n === void 0 ? {
    kind: "ordinary",
    row: t,
    ordinaryHeightPx: e
  } : {
    kind: "sibling-remainder",
    row: t,
    ordinaryHeightPx: e,
    remainder: n
  };
}
function V90(t, e) {
  const n = new Set();
  for (const i of t.contributorRowIds) {
    if (n.has(i)) throw new RangeError(`sibling remainder "${t.partId}" has duplicate contributor "${i}"`);
    n.add(i);
    const r = e.get(i);
    if (r === void 0) throw new RangeError(`sibling remainder "${t.partId}" is missing contributor "${i}"`);
    if (r.kind === "sibling-remainder") throw new RangeError(`sibling remainder "${t.partId}" cannot use derived contributor "${i}"`);
  }
}
function K90(t, e) {
  let n = kNn;
  for (const i of t.contributorRowIds) {
    const r = e.get(i);
    if (r === void 0 || r.kind === "sibling-remainder") throw new RangeError(`sibling remainder "${t.partId}" has invalid contributor "${i}"`);
    n = Qws(n, r.ordinaryHeightPx);
  }
  return Wie(Math.max(t.floorPx, t.targetCombinedHeightPx - n));
}
var j8g = L({
  "row-geometry.ts"() {
    "use strict";

    E(), aDe(), ZQt(), F8g();
  }
});
function Y90(t, e, n, i) {
  const r = $8g(t, e, n, i, n.scrollTopPx);
  return i.releaseHeldShrinkAtCommittedBox === !0 ? X90(r, t, e, n, i) : r;
}
function X90(t, e, n, i, r) {
  let s = t;
  for (let o = 0; o < Z8g; o += 1) {
    const a = s.scroll?.targetScrollTopPx;
    if (a === void 0 || s.scroll?.motion !== "instant" || a >= i.scrollTopPx - AR || !s.held.some(c => c.reason === "above-fold-during-motion")) return s;
    const l = $8g(e, n, i, r, a);
    if (l.held.length === s.held.length) return s;
    s = l;
  }
  return s;
}
function $8g(t, e, n, i, r) {
  const s = [],
    o = [];
  let a = t.epoch;
  const l = wNn(t.rows, i.gapPx),
    c = new Q8g(t.rows, l, i.gapPx);
  let u, d, h;
  const p = [...e.filter(O => O.kind === "epoch-change"), ...e.filter(O => O.kind !== "epoch-change")];
  for (const O of p) switch (O.kind) {
    case "epoch-change":
      {
        a = O.next, u = sCs(u, "epoch-change");
        break;
      }
    case "rows-replaced":
      {
        if (O.epochId !== a.id) {
          s.push({
            proposal: O,
            reason: "awaiting-epoch"
          });
          break;
        }
        const U = c.current(),
          j = eCs({
            prev: U,
            next: O.rows
          }),
          $ = U.slice(0, j.at);
        let H = !0;
        for (let W = j.at; W < j.at + j.insertedCount; W++) {
          const z = O.rows[W];
          if (z === void 0) continue;
          const K = tB0(z, c.lookup(z.rowId)?.row, a.id);
          H &&= K.heightPx === r9l(K), $.push(K);
        }
        for (let W = j.at + j.removedCount; W < U.length; W++) {
          const z = U[W];
          z !== void 0 && $.push(z);
        }
        c.replace($, H), u = sCs(u, O.cause);
        break;
      }
    case "content-revision":
      {
        const U = nB0(c, O, a.id);
        U.kind === "held" ? s.push({
          proposal: O,
          reason: U.reason
        }) : u = sCs(u, O.cause);
        break;
      }
    case "measured-verification":
      {
        const U = c.lookup(O.rowId),
          j = U?.row;
        if (j !== void 0 && j.epochId !== O.epochId) {
          s.push({
            proposal: O,
            reason: "awaiting-epoch"
          });
          break;
        }
        if (h?.mutationCount !== c.mutationCount && (h = {
          mutationCount: c.mutationCount,
          state: Z90(t, n, i, c.currentTotalSizePx())
        }), Q90({
          prev: t,
          row: j,
          proposal: O,
          input: n,
          config: i,
          isPinnedBottom: h.state.kind === "pinned",
          holdTopPx: r
        })) {
          s.push({
            proposal: O,
            reason: "above-fold-during-motion"
          });
          break;
        }
        const $ = iB0(c, U, O, i.driftTolerancePx);
        switch ($.kind) {
          case "unchanged":
            break;
          case "applied":
            u = sCs(u, "measured-verification");
            break;
          case "defect":
            o.push($.defect);
            break;
          default:
            {
              const H = $;
              throw new TypeError(`unknown measurement result ${JSON.stringify(H)}`);
            }
        }
        break;
      }
    case "scroll-intent":
      {
        d = O;
        break;
      }
  }
  const f = c.finalRows(),
    g = wNn(f, i.gapPx, {
      derivedFrom: c.positionsSharedWith
    }),
    _ = Math.max(0, g.totalSizePx - n.viewportHeightPx),
    b = Math.max(0, l.totalSizePx - t.viewport.viewportHeightPx),
    y = Math.max(0, n.bottomOverscrollPx ?? 0),
    S = _ + y;
  let k = t.viewport.mode,
    w,
    T = !1,
    I = !1;
  if (d !== void 0) switch (d.target.kind) {
    case "bottom":
      I = !0, k = {
        kind: "pinned-bottom"
      }, w = {
        targetScrollTopPx: _,
        reason: d.cause,
        motion: "instant"
      };
      break;
    case "row":
      {
        const O = g.offsetOf(d.target.rowId);
        O === void 0 ? s.push({
          proposal: d,
          reason: "stale-revision"
        }) : (I = !0, k = {
          kind: "anchored",
          rowId: d.target.rowId,
          edgeOffsetPx: d.target.edgeOffsetPx
        }, w = {
          targetScrollTopPx: rut({
            value: O - d.target.edgeOffsetPx,
            min: 0,
            max: _
          }),
          reason: d.cause,
          motion: "instant"
        });
        break;
      }
    case "offset":
      I = !0, k = d.target.arrivalMode, w = {
        targetScrollTopPx: rut({
          value: d.target.scrollTopPx,
          min: 0,
          max: _
        }),
        reason: d.cause,
        motion: "instant"
      };
      break;
    default:
      {
        const O = d.target;
        throw new TypeError(`unknown geometry scroll target ${JSON.stringify(O)}`);
      }
  }
  w?.reason === "restore" && n.navigation.kind === "in-flight" && (w = void 0);
  let A;
  if (w === void 0 && !I) {
    const O = b8g({
        isReady: !0,
        isScrolling: n.trigger === "scroll-observation",
        clampedOffset: rut({
          value: n.scrollTopPx,
          min: 0,
          max: _
        }),
        lastObservedScrollOffset: rut({
          value: t.viewport.scrollTopPx,
          min: 0,
          max: b
        }),
        totalHeight: g.totalSizePx,
        lastObservedTotalHeight: l.totalSizePx,
        viewportHeight: n.viewportHeightPx,
        lastObservedViewportHeight: t.viewport.viewportHeightPx,
        isProgrammaticScrollActive: n.isProgrammaticScrollActive,
        nearBottomThresholdPx: i.nearBottomThresholdPx,
        msSinceUserScrollInput: n.msSinceUserScrollInput,
        userInputWindowMs: i.userInputWindowMs,
        isUserPointerDown: n.isUserPointerDown,
        userInput: n.userInput,
        allowAutomaticRelatch: W8g(t.viewport.mode, n.navigation),
        allowScrollRangeClosedRelatch: n.navigation.kind === "idle"
      }),
      U = y8g(G8g(t.viewport.mode), O.event);
    if (A = {
      kind: "resolved",
      modeBefore: t.viewport.mode.kind,
      modeAfter: U.state.kind === "pinned" ? "pinned-bottom" : "free",
      transitionReason: `${U.reason.kind}:${U.reason.reason}`,
      atBottom: O.atBottom,
      distanceFromBottomPx: g.totalSizePx - n.scrollTopPx - n.viewportHeightPx,
      isScrolling: n.trigger === "scroll-observation",
      msSinceUserScrollInput: n.msSinceUserScrollInput,
      isProgrammaticScrollActive: n.isProgrammaticScrollActive,
      attribution: O.attribution
    }, U.state.kind === "pinned") {
      let j = Math.min(J90(t.viewport.mode), y);
      if (O.attribution.kind === "reader") {
        const X = n.scrollTopPx - _;
        j = X >= AR ? Math.min(X, y) : 0;
      }
      k = j > 0 ? {
        kind: "pinned-bottom",
        overscrollDepthPx: j
      } : {
        kind: "pinned-bottom"
      };
      const $ = _ + j,
        H = n.isProgrammaticScrollActive && u === void 0,
        W = $ - n.scrollTopPx,
        z = n.scrollTopPx - $,
        K = n.msSinceUserScrollInput <= i.userInputWindowMs && n.userInput.kind !== "undirected" && n.userInput.direction === -1,
        G = n.isUserPointerDown && n.follow.kind === "interrupted" && u === void 0,
        Y = K || G,
        Q = n.follow.kind !== "suspended" && n.navigation.kind === "idle" && !H && (W >= AR || z >= AR);
      if (T = Q && Y, Q && !Y) {
        const X = $ - n.scrollTopPx,
          ee = u ?? (n.follow.kind === "interrupted" ? X8g : void 0),
          te = n.streamingFollowEligible && ee !== void 0 && Y8g.has(ee) && X > AR && X <= n.viewportHeightPx ? "smooth" : "instant";
        w = {
          targetScrollTopPx: $,
          reason: ee ?? "stream-delta",
          motion: te
        };
      }
    } else {
      const j = rB0({
        prev: t,
        prevIndex: l,
        nextIndex: g,
        nextRows: f,
        input: n,
        maxScrollTop: _,
        dominantCause: u,
        config: i,
        epochChanged: a.id !== t.epoch.id
      });
      k = j.mode, w = j.scroll;
    }
  }
  const P = c.heightWrites(),
    M = w?.motion === "smooth" ? rut({
      value: n.scrollTopPx,
      min: 0,
      max: S
    }) : w?.targetScrollTopPx ?? rut({
      value: n.scrollTopPx,
      min: 0,
      max: S
    });
  return {
    next: {
      commitId: D90(t.commitId),
      epoch: a,
      rows: f,
      indexOf: g.indexOf,
      offsetOf: g.offsetOf,
      totalSizePx: g.totalSizePx,
      viewport: {
        mode: k,
        scrollTopPx: M,
        viewportHeightPx: n.viewportHeightPx
      }
    },
    rowHeightWrites: P,
    scroll: w,
    held: s,
    followAwaitsQuietInput: T,
    defects: o,
    pinResolution: A ?? {
      kind: "skipped",
      modeBefore: t.viewport.mode.kind,
      modeAfter: k.kind,
      transitionReason: "skipped:prior-scroll-write",
      atBottom: g.totalSizePx - n.scrollTopPx - n.viewportHeightPx <= i.nearBottomThresholdPx,
      distanceFromBottomPx: g.totalSizePx - n.scrollTopPx - n.viewportHeightPx,
      isScrolling: n.trigger === "scroll-observation",
      msSinceUserScrollInput: n.msSinceUserScrollInput,
      isProgrammaticScrollActive: n.isProgrammaticScrollActive
    }
  };
}
function Q90(t) {
  if (!D8g({
    isGenerating: t.input.isGenerating,
    isPinnedBottom: t.isPinnedBottom,
    isUserPointerDown: t.input.isUserPointerDown,
    msSinceUserScrollInput: t.input.msSinceUserScrollInput,
    userInputWindowMs: t.config.userInputWindowMs
  }) || t.config.releaseHeldShrinkAtBottom === !0 && s9l(t.input, t.config) >= 0 && t.input.scrollTopPx + t.input.viewportHeightPx >= t.prev.totalSizePx - t.config.nearBottomThresholdPx) return !1;
  const e = t.row;
  if (e === void 0 || e.revision !== t.proposal.revision || e.epochId !== t.proposal.epochId) return !1;
  const n = e.parts.find(d => d.partId === t.proposal.partId);
  if (n?.kind !== "measured") return !1;
  const i = P8g({
    part: n,
    measuredPx: t.proposal.measuredPx,
    measurementOrder: t.proposal.measurementOrder,
    tolerancePx: t.config.driftTolerancePx,
    shrinkPolicy: e.presentation === "placeholder" ? {
      kind: "blocked-placeholder"
    } : {
      kind: "allowed"
    }
  });
  if (i.kind !== "applied") return !1;
  const r = t.prev.indexOf(t.proposal.rowId),
    s = r === void 0 ? void 0 : t.prev.rows[r],
    o = t.prev.offsetOf(t.proposal.rowId),
    a = s?.parts.find(d => d.partId === t.proposal.partId);
  if (s === void 0 || o === void 0 || a?.kind !== "measured") return !1;
  const l = o + s.heightPx,
    c = l + i.part.committedPx - a.committedPx;
  return (t.config.releaseHeldShrinkAtCommittedBox === !0 && s9l(t.input, t.config) <= 0 ? Math.max(l, c) : c) <= t.holdTopPx + AR;
}
function s9l(t, e) {
  return e.releaseHeldShrinkAtCommittedBox === !0 && t.userInput.kind === "scroll" ? t.userInput.direction : t.userScrollDir;
}
function H8g(t, e) {
  const n = s9l(t, e);
  return n > 0 && t.userScrollDir <= 0 ? t.userScrollDir : n;
}
function W8g(t, e) {
  return t.kind !== "anchored" && e.kind === "idle";
}
function Z90(t, e, n, i) {
  const r = Math.max(0, i - e.viewportHeightPx),
    s = rut({
      value: e.scrollTopPx,
      min: 0,
      max: r
    }),
    o = rut({
      value: t.viewport.scrollTopPx,
      min: 0,
      max: Math.max(0, t.totalSizePx - t.viewport.viewportHeightPx)
    }),
    a = b8g({
      isReady: !0,
      isScrolling: e.trigger === "scroll-observation",
      clampedOffset: s,
      lastObservedScrollOffset: o,
      totalHeight: i,
      lastObservedTotalHeight: t.totalSizePx,
      viewportHeight: e.viewportHeightPx,
      lastObservedViewportHeight: t.viewport.viewportHeightPx,
      isProgrammaticScrollActive: e.isProgrammaticScrollActive,
      nearBottomThresholdPx: n.nearBottomThresholdPx,
      msSinceUserScrollInput: e.msSinceUserScrollInput,
      userInputWindowMs: n.userInputWindowMs,
      isUserPointerDown: e.isUserPointerDown,
      userInput: e.userInput,
      allowAutomaticRelatch: W8g(t.viewport.mode, e.navigation),
      allowScrollRangeClosedRelatch: e.navigation.kind === "idle"
    });
  return y8g(G8g(t.viewport.mode), a.event).state;
}
function J90(t) {
  return t.kind === "pinned-bottom" ? t.overscrollDepthPx ?? 0 : 0;
}
function G8g(t) {
  return t.kind === "pinned-bottom" ? {
    kind: "pinned"
  } : {
    kind: "released"
  };
}
function eB0(t) {
  const e = B8g(t.seeds.map(i => o9l(i, t.epoch.id))),
    n = wNn(e, t.gapPx);
  return {
    commitId: C8g,
    epoch: t.epoch,
    rows: e,
    indexOf: n.indexOf,
    offsetOf: n.offsetOf,
    totalSizePx: n.totalSizePx,
    viewport: {
      mode: t.mode,
      scrollTopPx: t.scrollTopPx,
      viewportHeightPx: t.viewportHeightPx
    }
  };
}
function o9l(t, e) {
  return t9l(t.parts, t.rowId), {
    rowId: t.rowId,
    kind: t.kind,
    revision: t.revision,
    epochId: e,
    parts: t.parts,
    heightPx: kNn,
    presentation: t.presentation,
    gapAfterPx: t.gapAfterPx
  };
}
function tB0(t, e, n) {
  return e !== void 0 && e.revision === t.revision ? e.epochId === n && e.parts === t.parts ? e : q8g({
    ...o9l(t, n),
    parts: z8g(e.parts, t.parts)
  }) : q8g(o9l(t, n));
}
function q8g(t) {
  const e = r9l(t);
  return e === void 0 || e === t.heightPx ? t : {
    ...t,
    heightPx: e
  };
}
function nB0(t, e, n) {
  if (e.epochId !== n) return {
    kind: "held",
    reason: "awaiting-epoch"
  };
  t9l(e.parts, e.rowId);
  const i = t.lookup(e.rowId);
  if (i === void 0) return {
    kind: "held",
    reason: "stale-revision"
  };
  const {
    index: r,
    row: s
  } = i;
  if (e.revision < s.revision) return {
    kind: "held",
    reason: "stale-revision"
  };
  const o = s.epochId !== e.epochId;
  return e.revision === s.revision && e.parts === s.parts && e.presentation === s.presentation && e.gapAfterPx === s.gapAfterPx && !o ? {
    kind: "applied"
  } : e.revision === s.revision && !o ? {
    kind: "held",
    reason: "stale-revision"
  } : (t.write(r, {
    ...s,
    revision: e.revision,
    epochId: n,
    parts: o && e.revision === s.revision ? z8g(s.parts, e.parts) : e.parts,
    presentation: e.presentation,
    gapAfterPx: e.gapAfterPx
  }), {
    kind: "applied"
  });
}
function z8g(t, e) {
  let n = !1;
  const i = e.map(r => {
    if (r.kind !== "measured") return r;
    const s = t.find(o => o.partId === r.partId);
    return s === void 0 || s.kind !== "measured" || s.committedPx === r.committedPx ? r : (n = !0, {
      ...r,
      committedPx: s.committedPx
    });
  });
  return n ? i : e;
}
function iB0(t, e, n, i) {
  if (e === void 0) return {
    kind: "unchanged"
  };
  const {
    index: r,
    row: s
  } = e;
  if (s.revision !== n.revision || s.epochId !== n.epochId) return {
    kind: "unchanged"
  };
  const o = s.parts.findIndex(c => c.partId === n.partId),
    a = o < 0 ? void 0 : s.parts[o];
  if (a === void 0) return {
    kind: "unchanged"
  };
  if (a.kind !== "measured") {
    if (a.kind === "sibling-remainder") return {
      kind: "unchanged"
    };
    const c = a.kind === "chrome" || a.kind === "text" ? a.heightPx : e9l([a]),
      u = n.measuredPx - c;
    return Math.abs(u) <= i ? {
      kind: "unchanged"
    } : {
      kind: "defect",
      defect: {
        kind: "prediction-miss",
        rowId: s.rowId,
        rowKind: s.kind,
        tier: a.kind === "text" ? "computed" : "declared",
        deltaPx: u
      }
    };
  }
  const l = P8g({
    part: a,
    measuredPx: n.measuredPx,
    measurementOrder: n.measurementOrder,
    tolerancePx: i,
    shrinkPolicy: s.presentation === "placeholder" ? {
      kind: "blocked-placeholder"
    } : {
      kind: "allowed"
    },
    provisional: n.provisional
  });
  switch (l.kind) {
    case "applied":
      return a9l(t, r, s, o, l.part), {
        kind: "applied"
      };
    case "ignored":
      return a9l(t, r, s, o, l.part), {
        kind: "unchanged"
      };
    case "rejected":
      return l.reason === "stale-order" ? {
        kind: "defect",
        defect: {
          kind: "stale-measurement-rejected",
          rowId: s.rowId,
          measurementOrder: n.measurementOrder,
          latestMeasurementOrder: l.latestMeasurementOrder
        }
      } : (a9l(t, r, s, o, l.part), {
        kind: "defect",
        defect: {
          kind: "oscillation-terminated",
          rowId: s.rowId,
          rejectedPx: n.measuredPx
        }
      });
    default:
      {
        const c = l;
        throw new TypeError(`unknown measured admission ${JSON.stringify(c)}`);
      }
  }
}
function a9l(t, e, n, i, r) {
  if (n.parts[i] === r) return;
  const s = [...n.parts];
  s[i] = r, t.write(e, {
    ...n,
    parts: s
  });
}
function rB0({
  prev: t,
  prevIndex: e,
  nextIndex: n,
  nextRows: i,
  input: r,
  maxScrollTop: s,
  dominantCause: o,
  config: a,
  epochChanged: l
}) {
  const c = r.trigger === "scroll-observation" && !r.isProgrammaticScrollActive || r.isUserPointerDown || r.msSinceUserScrollInput <= a.userInputWindowMs,
    u = a.anchorFollowsReader === !0 && r.navigation.kind === "idle" && r.userInput.kind !== "zoom" && !l && r.viewportHeightPx === t.viewport.viewportHeightPx,
    d = lB0(t, e, r, u && c ? H8g(r, a) : 0, a, u && !c && a.anchorLeftAboveFallsToRowInView === !0),
    h = d === void 0 || a.anchorFallsToSurvivingRow !== !0 ? d : oB0(t, e, i, n, r, d, a);
  if (h === void 0) return {
    mode: {
      kind: "free",
      lastUserDirection: r.userScrollDir
    }
  };
  const p = e.offsetOf(h),
    f = (p ?? 0) - r.scrollTopPx,
    g = t.viewport.mode.kind === "anchored" && t.viewport.mode.rowId === h ? t.viewport.mode.edgeOffsetPx : f,
    _ = r.navigation.kind === "idle" && !c && Math.abs(g - f) >= AR,
    b = K8g(t, i, n, h, a),
    y = e.indexOf(h),
    S = A90({
      anchor: p === void 0 ? void 0 : {
        mode: _ ? "preserve-once" : "read",
        edge: "top",
        rowIndex: y ?? 0,
        stableIdentity: h,
        rowKey: h,
        bubbleId: void 0,
        collapseStableKey: h,
        edgeOffset: p,
        viewportOffsetPx: g
      },
      resolvedOffset: b === void 0 ? void 0 : n.offsetAt(b),
      liveScrollTop: r.scrollTopPx,
      maxScrollTop: s,
      initReady: !0,
      pinnedFollowing: !1,
      isStreaming: r.isGenerating,
      isUserScrolling: c,
      userScrollDir: H8g(r, a),
      ...(a.anchorKeepsStructuralShiftWhileScrolling === !0 && y !== void 0 && b !== void 0 ? {
        structuralDeltaPx: () => sB0({
          prevIndex: e,
          nextIndex: n,
          nextRows: i,
          prevAnchorIndex: y,
          nextAnchorIndex: b
        })
      } : {})
    });
  if (b === void 0) return {
    mode: {
      kind: "free",
      lastUserDirection: r.userScrollDir
    }
  };
  const k = i[b]?.rowId ?? h,
    w = S.kind !== "skip" && S.anchorDisposition === "rebase-read" ? n.offsetAt(b) - (S.kind === "adjust" ? S.targetScrollTop : r.scrollTopPx) : _ ? g : f,
    T = {
      kind: "anchored",
      rowId: k,
      edgeOffsetPx: w
    },
    I = _ ? "restore" : o ?? "measured-verification";
  if (S.kind === "adjust") return {
    mode: T,
    scroll: {
      targetScrollTopPx: S.targetScrollTop,
      reason: I,
      motion: "instant"
    }
  };
  if (S.kind === "skip" && S.reason === "streaming-hold") {
    if (p !== void 0) {
      const A = n.offsetAt(b) - p;
      if (Math.abs(A) >= AR) return {
        mode: T,
        scroll: {
          targetScrollTopPx: rut({
            value: r.scrollTopPx + A,
            min: 0,
            max: s
          }),
          reason: I,
          motion: "instant"
        }
      };
    }
    return {
      mode: T
    };
  }
  return {
    mode: T
  };
}
function sB0({
  prevIndex: t,
  nextIndex: e,
  nextRows: n,
  prevAnchorIndex: i,
  nextAnchorIndex: r
}) {
  let s = 0;
  for (let o = 0; o < r; o++) {
    const a = n[o],
      l = a === void 0 ? void 0 : t.indexOf(a.rowId);
    l === void 0 || l >= i || (s += V8g(e, o) - V8g(t, l));
  }
  return e.offsetAt(r) - t.offsetAt(i) - s;
}
function V8g(t, e) {
  return t.offsetAt(e + 1) - t.offsetAt(e);
}
function K8g(t, e, n, i, r) {
  const s = n.indexOf(i);
  if (s !== void 0) return s;
  const o = r.identityOf;
  if (o === void 0) return;
  const a = t.rows.findIndex(c => c.rowId === i);
  if (a < 0) return;
  const l = t.rows[a];
  if (l !== void 0) return Kws({
    anchor: {
      mode: "read",
      edge: "top",
      rowIndex: a,
      ...o(l),
      bubbleId: o(l).bubbleIds[0],
      edgeOffset: 0,
      viewportOffsetPx: 0
    },
    rows: e.map(c => o(c))
  });
}
function oB0(t, e, n, i, r, s, o) {
  if (K8g(t, n, i, s, o) !== void 0) return s;
  const a = r.scrollTopPx + r.viewportHeightPx,
    l = e.indexOf(s);
  for (let c = o.anchorFallsToSurvivingRowInView === !0 ? aB0(e, r, l) : (l ?? e.rowCount) + 1; c < e.rowCount && e.offsetAt(c) < a; c++) {
    const u = t.rows[c];
    if (u !== void 0 && o.identityOf?.(u).anchorable !== !1 && i.indexOf(u.rowId) !== void 0) return u.rowId;
  }
  return s;
}
function aB0(t, e, n) {
  if (n === void 0) return t.rowCount;
  const i = e.scrollTopPx + e.viewportHeightPx;
  let r = Math.max(0, t.indexAtOffset(e.scrollTopPx));
  for (; r < t.rowCount - 1 && t.offsetAt(r) + t.heightAt(r) <= e.scrollTopPx + AR;) r++;
  return t.offsetAt(n) >= i ? r : Math.max(n + 1, r);
}
function lB0(t, e, n, i, r, s = !1) {
  const o = _ => {
      const b = t.rows[_];
      return b === void 0 || r.identityOf?.(b).anchorable !== !1;
    },
    a = (_, b) => {
      let y = _;
      for (; !o(y) && y + b >= 0 && y + b < e.rowCount;) y += b;
      return t.rows[y]?.rowId;
    },
    l = _ => _ >= n.scrollTopPx - AR && _ <= n.scrollTopPx + n.viewportHeightPx - AR,
    c = t.viewport.mode.kind === "anchored";
  let u = !1;
  if (t.viewport.mode.kind === "anchored") {
    const _ = t.viewport.mode.rowId,
      b = e.offsetOf(_),
      y = e.indexOf(_);
    if (u = s && b !== void 0 && y !== void 0 && b + e.heightAt(y) <= n.scrollTopPx + AR, b !== void 0 && y !== void 0 && o(y) && !u && (i === 0 || l(b))) return _;
  }
  if (e.rowCount === 0) return;
  const h = u ? 1 : c ? i : 0,
    p = n.scrollTopPx + n.viewportHeightPx;
  if (h < 0) {
    const _ = e.indexAtOffset(p - AR);
    return _ < 0 ? void 0 : a(_, -1);
  }
  const f = n.scrollTopPx;
  let g = e.indexAtOffset(f + AR);
  if (!(g < 0)) {
    for (; g < e.rowCount - 1 && e.offsetAt(g) + e.heightAt(g) <= f + AR;) g++;
    return h > 0 && g < e.rowCount - 1 && e.offsetAt(g) < f - AR && e.offsetAt(g + 1) < p - AR && g++, a(g, 1);
  }
}
function cB0(t, e) {
  const n = eCs({
      prev: t,
      next: e
    }),
    i = new Map();
  for (let s = n.at; s < n.at + n.removedCount; s++) {
    const o = t[s];
    o !== void 0 && i.set(o.rowId, o.heightPx);
  }
  const r = [];
  for (let s = n.at; s < n.at + n.insertedCount; s++) {
    const o = e[s];
    o !== void 0 && i.get(o.rowId) !== o.heightPx && r.push({
      rowId: o.rowId,
      heightPx: o.heightPx
    });
  }
  return r;
}
function sCs(t, e) {
  return t === void 0 || l9l[e] > l9l[t] ? e : t;
}
function rut(t) {
  return Math.min(t.max, Math.max(t.min, t.value));
}
var Y8g,
  X8g,
  Q8g,
  Z8g,
  l9l,
  J8g = L({
    "plan-frame.ts"() {
      "use strict";

      E(), S8g(), aDe(), Z4l(), M8g(), J4l(), ZQt(), F8g(), j8g(), Q4l(), EAt(), Y8g = new Set(["stream-delta", "measured-verification", "async-media-resolved", "tool-status-change", "probe-contract-minted"]), X8g = "stream-delta", Q8g = class {
        constructor(t, e, n) {
          this.initialRows = t, this.gapPx = n, this.appliedMutationCount = 0, this.resolvedMutationCount = 0, this.workingRowsShared = !1, this.writtenIndices = [], this.positionsSource = t, this.positionsIndex = e, this.totalSizePx = e.totalSizePx, this.heightsAreLocal = O8g(t), this.localThroughout = this.heightsAreLocal;
        }
        get mutationCount() {
          return this.appliedMutationCount;
        }
        get positionsSharedWith() {
          return this.positionsSource;
        }
        lookup(t) {
          const e = this.workingRows ?? this.initialRows,
            n = this.positionsIndex.indexOf(t);
          if (n === void 0) return;
          const i = e[n];
          return i === void 0 ? void 0 : {
            index: n,
            row: i
          };
        }
        write(t, e) {
          const n = this.mutableRows(),
            i = n[t];
          if (i === void 0 || i.rowId !== e.rowId) throw new RangeError(`frame editor write would desync rowId "${e.rowId}" at index ${t}`);
          if (this.appliedMutationCount++, !this.heightsAreLocal) {
            n[t] = e;
            return;
          }
          const r = r9l(e);
          if (r === void 0) {
            this.heightsAreLocal = !1, this.localThroughout = !1, n[t] = e;
            return;
          }
          n[t] = r === e.heightPx ? e : {
            ...e,
            heightPx: r
          };
          const s = t < n.length - 1 ? (e.gapAfterPx ?? this.gapPx) - (i.gapAfterPx ?? this.gapPx) : 0;
          this.totalSizePx += r - i.heightPx + s, this.writtenIndices.push(t);
        }
        replace(t, e) {
          this.positionsIndex = wNn(t, this.gapPx, {
            derivedFrom: this.positionsSource
          }), this.positionsSource = t, this.workingRows = t, this.workingRowsShared = !0, this.localThroughout = !1, this.appliedMutationCount++, this.heightsAreLocal = this.heightsAreLocal && e, this.heightsAreLocal && (this.totalSizePx = this.positionsIndex.totalSizePx, this.resolvedMutationCount = this.appliedMutationCount);
        }
        current() {
          return this.appliedMutationCount === 0 ? this.initialRows : this.resolvedRows();
        }
        finalRows() {
          const t = this.current();
          return this.appliedMutationCount !== 0 && this.heightsAreLocal && n9l(t), t;
        }
        currentTotalSizePx() {
          return this.appliedMutationCount !== 0 && this.resolvedRows(), this.totalSizePx;
        }
        heightWrites() {
          if (this.appliedMutationCount === 0) return [];
          const t = this.resolvedRows();
          if (!this.localThroughout) return cB0(this.initialRows, t);
          const e = [];
          let n = -1;
          for (const i of [...this.writtenIndices].sort((r, s) => r - s)) {
            if (i === n) continue;
            n = i;
            const r = t[i];
            r !== void 0 && this.initialRows[i]?.heightPx !== r.heightPx && e.push({
              rowId: r.rowId,
              heightPx: r.heightPx
            });
          }
          return e;
        }
        resolvedRows() {
          const t = this.ensureWorkingRows();
          if (this.heightsAreLocal || this.resolvedMutationCount === this.appliedMutationCount) return t;
          const e = B8g(t),
            n = e === t ? t : [...e];
          return O8g(e) && (n9l(n), this.heightsAreLocal = !0), this.workingRows = n, this.resolvedMutationCount = this.appliedMutationCount, this.totalSizePx = wNn(n, this.gapPx, {
            derivedFrom: this.positionsSource
          }).totalSizePx, this.workingRowsShared = !0, n;
        }
        ensureWorkingRows() {
          return this.workingRows === void 0 && (this.workingRows = [...this.initialRows]), this.workingRows;
        }
        mutableRows() {
          const t = this.ensureWorkingRows();
          return this.workingRowsShared ? (this.workingRows = [...t], this.workingRowsShared = !1, this.workingRows) : t;
        }
      }, Z8g = 4, l9l = {
        "user-navigation": 11,
        restore: 10,
        "disclosure-toggle": 9,
        "stream-settle": 8,
        "stream-delta": 7,
        "async-media-resolved": 6,
        "tool-status-change": 5,
        "probe-contract-minted": 4,
        "structure-change": 3,
        "epoch-change": 2,
        "measured-verification": 1,
        hydration: 0
      };
    }
  });
function uB0(t) {
  const e = t.stickyIndexes.length - 1;
  for (let n = e; n >= 0; n--) {
    const i = t.stickyIndexes[n];
    if (i === void 0) continue;
    const r = t.getMeasurementStart(i);
    if (r === void 0) continue;
    const s = t.allowBottomPinnedStickySlack && t.viewportMode.kind === "pinned-bottom" && n === e ? Math.max(t.epsilonPx, t.getMeasurementSize(i) ?? 0) : t.epsilonPx;
    if (r <= t.scrollTop + s) return i;
  }
}
function eUg(t) {
  return t.viewportHeight <= 0 || t.rowHeight < t.viewportHeight;
}
function dB0(t) {
  const e = t.nextStartPx ?? t.totalSizePx;
  return Math.max(0, e - t.startPx);
}
var tUg = L({
  "sticky.ts"() {
    "use strict";

    E();
  }
});
function nUg(t) {
  if (t.isAtBottom || t.isPinnedToBottom && !t.isAutoScrollDisabled) return {
    kind: "bottom"
  };
  const e = x90({
    measurements: t.measurements,
    rows: t.rows,
    scrollOffset: t.scrollOffset
  });
  if (!(e === void 0 || e.mode !== "read")) return {
    kind: "anchor",
    anchor: e
  };
}
function hB0(t, e) {
  let n = 0;
  for (let i = 0; i < e; i++) {
    const r = t[i];
    r !== void 0 && (n += r.heightPx + Math.max(0, r.gapAfterPx));
  }
  return n;
}
function c9l(t) {
  return Math.min(Math.max(0, t.totalHeightPx - t.viewportHeightPx), Math.max(0, t.scrollTopPx));
}
function u9l(t) {
  const e = t.rows.length - 1,
    n = t.rows.reduce((a, l, c) => a + l.heightPx + (c < e ? Math.max(0, l.gapAfterPx) : 0), 0),
    i = t.viewportHeightPx;
  if (t.saved.kind === "bottom") return {
    viewport: {
      mode: {
        kind: "pinned-bottom"
      },
      scrollTopPx: c9l({
        scrollTopPx: n - i,
        totalHeightPx: n,
        viewportHeightPx: i
      }),
      viewportHeightPx: i
    },
    targetRowId: void 0
  };
  const r = t.saved.anchor,
    s = Kws({
      anchor: r,
      rows: t.rows.map(a => a.identity)
    }),
    o = s === void 0 ? void 0 : t.rows[s];
  return s === void 0 || o === void 0 ? {
    viewport: {
      mode: {
        kind: "free",
        lastUserDirection: 0
      },
      scrollTopPx: c9l({
        scrollTopPx: r.edgeOffset - r.viewportOffsetPx,
        totalHeightPx: n,
        viewportHeightPx: i
      }),
      viewportHeightPx: i
    },
    targetRowId: void 0
  } : {
    viewport: {
      mode: {
        kind: "anchored",
        rowId: o.rowId,
        edgeOffsetPx: r.viewportOffsetPx
      },
      scrollTopPx: c9l({
        scrollTopPx: hB0(t.rows, s) - r.viewportOffsetPx,
        totalHeightPx: n,
        viewportHeightPx: i
      }),
      viewportHeightPx: i
    },
    targetRowId: o.rowId
  };
}
var d9l,
  iUg = L({
    "viewport-restore.ts"() {
      "use strict";

      E(), EAt(), d9l = 2;
    }
  });