function eQ_(e, t, n, i) {
  const r = Math.max(0, i - t.viewportHeightPx),
    s = EHe({
      value: t.scrollTopPx,
      min: 0,
      max: r
    }),
    o = EHe({
      value: e.viewport.scrollTopPx,
      min: 0,
      max: Math.max(0, e.totalSizePx - e.viewport.viewportHeightPx)
    }),
    a = ogp({
      isReady: !0,
      isScrolling: t.trigger === "scroll-observation",
      clampedOffset: s,
      lastObservedScrollOffset: o,
      totalHeight: i,
      lastObservedTotalHeight: e.totalSizePx,
      viewportHeight: t.viewportHeightPx,
      lastObservedViewportHeight: e.viewport.viewportHeightPx,
      isProgrammaticScrollActive: t.isProgrammaticScrollActive,
      nearBottomThresholdPx: n.nearBottomThresholdPx,
      msSinceUserScrollInput: t.msSinceUserScrollInput,
      userInputWindowMs: n.userInputWindowMs,
      isUserPointerDown: t.isUserPointerDown,
      userInput: t.userInput,
      allowAutomaticRelatch: Agp(e.viewport.mode, t.navigation),
      allowScrollRangeClosedRelatch: t.navigation.kind === "idle"
    });
  return agp(Rgp(e.viewport.mode), a.event).state;
}
function tQ_(e) {
  return e.kind === "pinned-bottom" ? e.overscrollDepthPx ?? 0 : 0;
}
function Rgp(e) {
  return e.kind === "pinned-bottom" ? {
    kind: "pinned"
  } : {
    kind: "released"
  };
}
function nQ_(e) {
  const t = Cgp(e.seeds.map(i => n$o(i, e.epoch.id))),
    n = RZt(t, e.gapPx);
  return {
    commitId: dgp,
    epoch: e.epoch,
    rows: t,
    indexOf: n.indexOf,
    offsetOf: n.offsetOf,
    totalSizePx: n.totalSizePx,
    viewport: {
      mode: e.mode,
      scrollTopPx: e.scrollTopPx,
      viewportHeightPx: e.viewportHeightPx
    }
  };
}
function n$o(e, t) {
  return Z7o(e.parts, e.rowId), {
    rowId: e.rowId,
    kind: e.kind,
    revision: e.revision,
    epochId: t,
    parts: e.parts,
    heightPx: AZt,
    presentation: e.presentation,
    gapAfterPx: e.gapAfterPx
  };
}
function iQ_(e, t, n) {
  return t !== void 0 && t.revision === e.revision ? t.epochId === n && t.parts === e.parts ? t : Mgp({
    ...n$o(e, n),
    parts: Dgp(t.parts, e.parts)
  }) : Mgp(n$o(e, n));
}
function Mgp(e) {
  const t = e$o(e);
  return t === void 0 || t === e.heightPx ? e : {
    ...e,
    heightPx: t
  };
}
function rQ_(e, t, n) {
  if (t.epochId !== n) return {
    kind: "held",
    reason: "awaiting-epoch"
  };
  Z7o(t.parts, t.rowId);
  const i = e.lookup(t.rowId);
  if (i === void 0) return {
    kind: "held",
    reason: "stale-revision"
  };
  const {
    index: r,
    row: s
  } = i;
  if (t.revision < s.revision) return {
    kind: "held",
    reason: "stale-revision"
  };
  const o = s.epochId !== t.epochId;
  return t.revision === s.revision && t.parts === s.parts && t.presentation === s.presentation && t.gapAfterPx === s.gapAfterPx && !o ? {
    kind: "applied"
  } : t.revision === s.revision && !o ? {
    kind: "held",
    reason: "stale-revision"
  } : (e.write(r, {
    ...s,
    revision: t.revision,
    epochId: n,
    parts: o && t.revision === s.revision ? Dgp(s.parts, t.parts) : t.parts,
    presentation: t.presentation,
    gapAfterPx: t.gapAfterPx
  }), {
    kind: "applied"
  });
}
function Dgp(e, t) {
  let n = !1;
  const i = t.map(r => {
    if (r.kind !== "measured") return r;
    const s = e.find(o => o.partId === r.partId);
    return s === void 0 || s.kind !== "measured" || s.committedPx === r.committedPx ? r : (n = !0, {
      ...r,
      committedPx: s.committedPx
    });
  });
  return n ? i : t;
}
function sQ_(e, t, n, i) {
  if (t === void 0) return {
    kind: "unchanged"
  };
  const {
    index: r,
    row: s
  } = t;
  if (s.revision !== n.revision || s.epochId !== n.epochId) return {
    kind: "unchanged"
  };
  const o = s.parts.findIndex(l => l.partId === n.partId),
    a = o < 0 ? void 0 : s.parts[o];
  if (a === void 0) return {
    kind: "unchanged"
  };
  if (a.kind !== "measured") {
    if (a.kind === "sibling-remainder") return {
      kind: "unchanged"
    };
    const l = a.kind === "chrome" || a.kind === "text" ? a.heightPx : X7o([a]),
      u = n.measuredPx - l;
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
  const c = _gp({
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
  switch (c.kind) {
    case "applied":
      return i$o(e, r, s, o, c.part), {
        kind: "applied"
      };
    case "ignored":
      return i$o(e, r, s, o, c.part), {
        kind: "unchanged"
      };
    case "rejected":
      return c.reason === "stale-order" ? {
        kind: "defect",
        defect: {
          kind: "stale-measurement-rejected",
          rowId: s.rowId,
          measurementOrder: n.measurementOrder,
          latestMeasurementOrder: c.latestMeasurementOrder
        }
      } : (i$o(e, r, s, o, c.part), {
        kind: "defect",
        defect: {
          kind: "oscillation-terminated",
          rowId: s.rowId,
          rejectedPx: n.measuredPx
        }
      });
    default:
      {
        const l = c;
        throw new TypeError(`unknown measured admission ${JSON.stringify(l)}`);
      }
  }
}
function i$o(e, t, n, i, r) {
  if (n.parts[i] === r) return;
  const s = [...n.parts];
  s[i] = r, e.write(t, {
    ...n,
    parts: s
  });
}
function oQ_({
  prev: e,
  prevIndex: t,
  nextIndex: n,
  nextRows: i,
  input: r,
  maxScrollTop: s,
  dominantCause: o,
  config: a,
  epochChanged: c
}) {
  const l = r.trigger === "scroll-observation" && !r.isProgrammaticScrollActive || r.isUserPointerDown || r.msSinceUserScrollInput <= a.userInputWindowMs,
    u = a.anchorFollowsReader === !0 && r.navigation.kind === "idle" && r.userInput.kind !== "zoom" && !c && r.viewportHeightPx === e.viewport.viewportHeightPx,
    h = uQ_(e, t, r, u && l ? xgp(r, a) : 0, a, u && !l && a.anchorLeftAboveFallsToRowInView === !0),
    p = h === void 0 || a.anchorFallsToSurvivingRow !== !0 ? h : cQ_(e, t, i, n, r, h, a);
  if (p === void 0) return {
    mode: {
      kind: "free",
      lastUserDirection: r.userScrollDir
    }
  };
  const g = t.offsetOf(p),
    f = (g ?? 0) - r.scrollTopPx,
    v = e.viewport.mode.kind === "anchored" && e.viewport.mode.rowId === p ? e.viewport.mode.edgeOffsetPx : f,
    b = r.navigation.kind === "idle" && !l && Math.abs(v - f) >= uE,
    y = Lgp(e, i, n, p, a),
    w = t.indexOf(p),
    E = AZ_({
      anchor: g === void 0 ? void 0 : {
        mode: b ? "preserve-once" : "read",
        edge: "top",
        rowIndex: w ?? 0,
        stableIdentity: p,
        rowKey: p,
        bubbleId: void 0,
        collapseStableKey: p,
        edgeOffset: g,
        viewportOffsetPx: v
      },
      resolvedOffset: y === void 0 ? void 0 : n.offsetAt(y),
      liveScrollTop: r.scrollTopPx,
      maxScrollTop: s,
      initReady: !0,
      pinnedFollowing: !1,
      isStreaming: r.isGenerating,
      isUserScrolling: l,
      userScrollDir: xgp(r, a),
      ...(a.anchorKeepsStructuralShiftWhileScrolling === !0 && w !== void 0 && y !== void 0 ? {
        structuralDeltaPx: () => aQ_({
          prevIndex: t,
          nextIndex: n,
          nextRows: i,
          prevAnchorIndex: w,
          nextAnchorIndex: y
        })
      } : {})
    });
  if (y === void 0) return {
    mode: {
      kind: "free",
      lastUserDirection: r.userScrollDir
    }
  };
  const x = i[y]?.rowId ?? p,
    A = E.kind !== "skip" && E.anchorDisposition === "rebase-read" ? n.offsetAt(y) - (E.kind === "adjust" ? E.targetScrollTop : r.scrollTopPx) : b ? v : f,
    M = {
      kind: "anchored",
      rowId: x,
      edgeOffsetPx: A
    },
    D = b ? "restore" : o ?? "measured-verification";
  if (E.kind === "adjust") return {
    mode: M,
    scroll: {
      targetScrollTopPx: E.targetScrollTop,
      reason: D,
      motion: "instant"
    }
  };
  if (E.kind === "skip" && E.reason === "streaming-hold") {
    if (g !== void 0) {
      const L = n.offsetAt(y) - g;
      if (Math.abs(L) >= uE) return {
        mode: M,
        scroll: {
          targetScrollTopPx: EHe({
            value: r.scrollTopPx + L,
            min: 0,
            max: s
          }),
          reason: D,
          motion: "instant"
        }
      };
    }
    return {
      mode: M
    };
  }
  return {
    mode: M
  };
}
function aQ_({
  prevIndex: e,
  nextIndex: t,
  nextRows: n,
  prevAnchorIndex: i,
  nextAnchorIndex: r
}) {
  let s = 0;
  for (let o = 0; o < r; o++) {
    const a = n[o],
      c = a === void 0 ? void 0 : e.indexOf(a.rowId);
    c === void 0 || c >= i || (s += Pgp(t, o) - Pgp(e, c));
  }
  return t.offsetAt(r) - e.offsetAt(i) - s;
}
function Pgp(e, t) {
  return e.offsetAt(t + 1) - e.offsetAt(t);
}
function Lgp(e, t, n, i, r) {
  const s = n.indexOf(i);
  if (s !== void 0) return s;
  const o = r.identityOf;
  if (o === void 0) return;
  const a = e.rows.findIndex(l => l.rowId === i);
  if (a < 0) return;
  const c = e.rows[a];
  if (c !== void 0) return Nhr({
    anchor: {
      mode: "read",
      edge: "top",
      rowIndex: a,
      ...o(c),
      bubbleId: o(c).bubbleIds[0],
      edgeOffset: 0,
      viewportOffsetPx: 0
    },
    rows: t.map(l => o(l))
  });
}
function cQ_(e, t, n, i, r, s, o) {
  if (Lgp(e, n, i, s, o) !== void 0) return s;
  const a = r.scrollTopPx + r.viewportHeightPx,
    c = t.indexOf(s);
  for (let l = o.anchorFallsToSurvivingRowInView === !0 ? lQ_(t, r, c) : (c ?? t.rowCount) + 1; l < t.rowCount && t.offsetAt(l) < a; l++) {
    const u = e.rows[l];
    if (u !== void 0 && o.identityOf?.(u).anchorable !== !1 && i.indexOf(u.rowId) !== void 0) return u.rowId;
  }
  return s;
}
function lQ_(e, t, n) {
  if (n === void 0) return e.rowCount;
  const i = t.scrollTopPx + t.viewportHeightPx;
  let r = Math.max(0, e.indexAtOffset(t.scrollTopPx));
  for (; r < e.rowCount - 1 && e.offsetAt(r) + e.heightAt(r) <= t.scrollTopPx + uE;) r++;
  return e.offsetAt(n) >= i ? r : Math.max(n + 1, r);
}
function uQ_(e, t, n, i, r, s = !1) {
  const o = b => {
      const y = e.rows[b];
      return y === void 0 || r.identityOf?.(y).anchorable !== !1;
    },
    a = (b, y) => {
      let w = b;
      for (; !o(w) && w + y >= 0 && w + y < t.rowCount;) w += y;
      return e.rows[w]?.rowId;
    },
    c = b => b >= n.scrollTopPx - uE && b <= n.scrollTopPx + n.viewportHeightPx - uE,
    l = e.viewport.mode.kind === "anchored";
  let u = !1;
  if (e.viewport.mode.kind === "anchored") {
    const b = e.viewport.mode.rowId,
      y = t.offsetOf(b),
      w = t.indexOf(b);
    if (u = s && y !== void 0 && w !== void 0 && y + t.heightAt(w) <= n.scrollTopPx + uE, y !== void 0 && w !== void 0 && o(w) && !u && (i === 0 || c(y))) return b;
  }
  if (t.rowCount === 0) return;
  const p = u ? 1 : l ? i : 0,
    g = n.scrollTopPx + n.viewportHeightPx;
  if (p < 0) {
    const b = t.indexAtOffset(g - uE);
    return b < 0 ? void 0 : a(b, -1);
  }
  const f = n.scrollTopPx;
  let v = t.indexAtOffset(f + uE);
  if (!(v < 0)) {
    for (; v < t.rowCount - 1 && t.offsetAt(v) + t.heightAt(v) <= f + uE;) v++;
    return p > 0 && v < t.rowCount - 1 && t.offsetAt(v) < f - uE && t.offsetAt(v + 1) < g - uE && v++, a(v, 1);
  }
}
function dQ_(e, t) {
  const n = $hr({
      prev: e,
      next: t
    }),
    i = new Map();
  for (let s = n.at; s < n.at + n.removedCount; s++) {
    const o = e[s];
    o !== void 0 && i.set(o.rowId, o.heightPx);
  }
  const r = [];
  for (let s = n.at; s < n.at + n.insertedCount; s++) {
    const o = t[s];
    o !== void 0 && i.get(o.rowId) !== o.heightPx && r.push({
      rowId: o.rowId,
      heightPx: o.heightPx
    });
  }
  return r;
}
function jhr(e, t) {
  return e === void 0 || r$o[t] > r$o[e] ? t : e;
}
function EHe(e) {
  return Math.min(e.max, Math.max(e.min, e.value));
}
var Ngp,
  Ogp,
  Fgp,
  Bgp,
  r$o,
  Ugp = W({
    "plan-frame.ts"() {
      "use strict";

      I(), cgp(), Gye(), z7o(), bgp(), K7o(), QEt(), wgp(), Egp(), q7o(), fst(), Ngp = new Set(["stream-delta", "measured-verification", "async-media-resolved", "tool-status-change", "probe-contract-minted"]), Ogp = "stream-delta", Fgp = class {
        constructor(e, t, n) {
          this.initialRows = e, this.gapPx = n, this.appliedMutationCount = 0, this.resolvedMutationCount = 0, this.workingRowsShared = !1, this.writtenIndices = [], this.positionsSource = e, this.positionsIndex = t, this.totalSizePx = t.totalSizePx, this.heightsAreLocal = kgp(e), this.localThroughout = this.heightsAreLocal;
        }
        get mutationCount() {
          return this.appliedMutationCount;
        }
        get positionsSharedWith() {
          return this.positionsSource;
        }
        lookup(e) {
          const t = this.workingRows ?? this.initialRows,
            n = this.positionsIndex.indexOf(e);
          if (n === void 0) return;
          const i = t[n];
          return i === void 0 ? void 0 : {
            index: n,
            row: i
          };
        }
        write(e, t) {
          const n = this.mutableRows(),
            i = n[e];
          if (i === void 0 || i.rowId !== t.rowId) throw new RangeError(`frame editor write would desync rowId "${t.rowId}" at index ${e}`);
          if (this.appliedMutationCount++, !this.heightsAreLocal) {
            n[e] = t;
            return;
          }
          const r = e$o(t);
          if (r === void 0) {
            this.heightsAreLocal = !1, this.localThroughout = !1, n[e] = t;
            return;
          }
          n[e] = r === t.heightPx ? t : {
            ...t,
            heightPx: r
          };
          const s = e < n.length - 1 ? (t.gapAfterPx ?? this.gapPx) - (i.gapAfterPx ?? this.gapPx) : 0;
          this.totalSizePx += r - i.heightPx + s, this.writtenIndices.push(e);
        }
        replace(e, t) {
          this.positionsIndex = RZt(e, this.gapPx, {
            derivedFrom: this.positionsSource
          }), this.positionsSource = e, this.workingRows = e, this.workingRowsShared = !0, this.localThroughout = !1, this.appliedMutationCount++, this.heightsAreLocal = this.heightsAreLocal && t, this.heightsAreLocal && (this.totalSizePx = this.positionsIndex.totalSizePx, this.resolvedMutationCount = this.appliedMutationCount);
        }
        current() {
          return this.appliedMutationCount === 0 ? this.initialRows : this.resolvedRows();
        }
        finalRows() {
          const e = this.current();
          return this.appliedMutationCount !== 0 && this.heightsAreLocal && Q7o(e), e;
        }
        currentTotalSizePx() {
          return this.appliedMutationCount !== 0 && this.resolvedRows(), this.totalSizePx;
        }
        heightWrites() {
          if (this.appliedMutationCount === 0) return [];
          const e = this.resolvedRows();
          if (!this.localThroughout) return dQ_(this.initialRows, e);
          const t = [];
          let n = -1;
          for (const i of [...this.writtenIndices].sort((r, s) => r - s)) {
            if (i === n) continue;
            n = i;
            const r = e[i];
            r !== void 0 && this.initialRows[i]?.heightPx !== r.heightPx && t.push({
              rowId: r.rowId,
              heightPx: r.heightPx
            });
          }
          return t;
        }
        resolvedRows() {
          const e = this.ensureWorkingRows();
          if (this.heightsAreLocal || this.resolvedMutationCount === this.appliedMutationCount) return e;
          const t = Cgp(e),
            n = t === e ? e : [...t];
          return kgp(t) && (Q7o(n), this.heightsAreLocal = !0), this.workingRows = n, this.resolvedMutationCount = this.appliedMutationCount, this.totalSizePx = RZt(n, this.gapPx, {
            derivedFrom: this.positionsSource
          }).totalSizePx, this.workingRowsShared = !0, n;
        }
        ensureWorkingRows() {
          return this.workingRows === void 0 && (this.workingRows = [...this.initialRows]), this.workingRows;
        }
        mutableRows() {
          const e = this.ensureWorkingRows();
          return this.workingRowsShared ? (this.workingRows = [...e], this.workingRowsShared = !1, this.workingRows) : e;
        }
      }, Bgp = 4, r$o = {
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
function hQ_(e) {
  const t = e.stickyIndexes.length - 1;
  for (let n = t; n >= 0; n--) {
    const i = e.stickyIndexes[n];
    if (i === void 0) continue;
    const r = e.getMeasurementStart(i);
    if (r === void 0) continue;
    const s = e.allowBottomPinnedStickySlack && e.viewportMode.kind === "pinned-bottom" && n === t ? Math.max(e.epsilonPx, e.getMeasurementSize(i) ?? 0) : e.epsilonPx;
    if (r <= e.scrollTop + s) return i;
  }
}
function $gp(e) {
  return e.viewportHeight <= 0 || e.rowHeight < e.viewportHeight;
}
function pQ_(e) {
  const t = e.nextStartPx ?? e.totalSizePx;
  return Math.max(0, t - e.startPx);
}
var Hgp = W({
  "sticky.ts"() {
    "use strict";

    I();
  }
});
function Wgp(e) {
  if (e.isAtBottom || e.isPinnedToBottom && !e.isAutoScrollDisabled) return {
    kind: "bottom"
  };
  const t = xZ_({
    measurements: e.measurements,
    rows: e.rows,
    scrollOffset: e.scrollOffset
  });
  if (!(t === void 0 || t.mode !== "read")) return {
    kind: "anchor",
    anchor: t
  };
}
function mQ_(e, t) {
  let n = 0;
  for (let i = 0; i < t; i++) {
    const r = e[i];
    r !== void 0 && (n += r.heightPx + Math.max(0, r.gapAfterPx));
  }
  return n;
}
function s$o(e) {
  return Math.min(Math.max(0, e.totalHeightPx - e.viewportHeightPx), Math.max(0, e.scrollTopPx));
}
function o$o(e) {
  const t = e.rows.length - 1,
    n = e.rows.reduce((a, c, l) => a + c.heightPx + (l < t ? Math.max(0, c.gapAfterPx) : 0), 0),
    i = e.viewportHeightPx;
  if (e.saved.kind === "bottom") return {
    viewport: {
      mode: {
        kind: "pinned-bottom"
      },
      scrollTopPx: s$o({
        scrollTopPx: n - i,
        totalHeightPx: n,
        viewportHeightPx: i
      }),
      viewportHeightPx: i
    },
    targetRowId: void 0
  };
  const r = e.saved.anchor,
    s = Nhr({
      anchor: r,
      rows: e.rows.map(a => a.identity)
    }),
    o = s === void 0 ? void 0 : e.rows[s];
  return s === void 0 || o === void 0 ? {
    viewport: {
      mode: {
        kind: "free",
        lastUserDirection: 0
      },
      scrollTopPx: s$o({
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
      scrollTopPx: s$o({
        scrollTopPx: mQ_(e.rows, s) - r.viewportOffsetPx,
        totalHeightPx: n,
        viewportHeightPx: i
      }),
      viewportHeightPx: i
    },
    targetRowId: o.rowId
  };
}
var a$o,
  Ggp = W({
    "viewport-restore.ts"() {
      "use strict";

      I(), fst(), a$o = 2;
    }
  });
function gQ_(e, t, n) {
  if (e.rowCount === 0) return {
    rows: [],
    firstIndex: -1,
    lastIndex: -1,
    totalSizePx: e.totalSizePx
  };
  if (n.viewportHeightPx < 0) throw new RangeError(`viewportHeightPx must be non-negative, got ${n.viewportHeightPx}`);
  const i = n.overscanPx;
  if (i !== void 0 && (Number.isNaN(i) || i < 0)) throw new RangeError(`overscanPx must be non-negative, got ${i}`);
  const r = Math.max(0, Math.floor(n.overscanRows)),
    s = Math.max(0, n.scrollTopPx),
    o = s + n.viewportHeightPx,
    a = x => {
      const A = e.offsetAt(x);
      return A < o && A + e.heightAt(x) > s;
    };
  let c = e.indexAtOffset(s);
  for (; c < e.rowCount - 1 && e.offsetAt(c) + e.heightAt(c) <= s;) c++;
  let l = c;
  for (; l < e.rowCount - 1 && e.offsetAt(l + 1) < o;) l++;
  const u = a(c);
  let h = -1,
    p = -1;
  if (u) if (h = c, p = l, i === void 0) r > 0 && (h = Math.max(0, c - r), p = Math.min(e.rowCount - 1, l + r));else {
    for (; h > 0 && c - h < r && s - e.offsetAt(h) < i;) h--;
    for (; p < e.rowCount - 1 && p - l < r && e.offsetAt(p) + e.heightAt(p) - o < i;) p++;
  }
  const g = new Set();
  if (u) for (let x = h; x <= p; x++) g.add(x);
  for (const x of n.forcedIndices ?? []) x >= 0 && x < e.rowCount && g.add(x);
  let f,
    v = [];
  if (n.sticky?.kind === "active") f = e.indexOf(n.sticky.rowId), f !== void 0 && (v = [f]);else if (n.sticky?.kind === "candidates") {
    v = [...new Set(n.sticky.rowIds.flatMap(A => {
      const M = e.indexOf(A);
      return M === void 0 ? [] : [M];
    }))].sort((A, M) => A - M);
    const x = hQ_({
      stickyIndexes: v,
      getMeasurementStart: A => e.offsetAt(A),
      getMeasurementSize: A => e.heightAt(A),
      scrollTop: s,
      epsilonPx: n.sticky.activationEpsilonPx,
      viewportMode: n.viewportMode,
      allowBottomPinnedStickySlack: n.sticky.allowBottomPinnedStickySlack
    });
    x !== void 0 && $gp({
      rowHeight: e.heightAt(x),
      viewportHeight: n.viewportHeightPx
    }) && (f = x);
  }
  let b;
  f !== void 0 && (g.add(f), b = {
    rowId: t(f),
    index: f
  });
  const y = new Map();
  for (let x = 0; x < v.length; x++) {
    const A = v[x];
    if (A === void 0 || !$gp({
      rowHeight: e.heightAt(A),
      viewportHeight: n.viewportHeightPx
    })) continue;
    const M = v[x + 1];
    y.set(A, Ope(pQ_({
      startPx: e.offsetAt(A),
      nextStartPx: M === void 0 ? void 0 : e.offsetAt(M),
      totalSizePx: e.totalSizePx
    })));
  }
  return {
    rows: [...g].sort((x, A) => x - A).map(x => ({
      rowId: t(x),
      index: x,
      topPx: e.offsetAt(x),
      heightPx: e.heightAt(x),
      stickyBoundaryHeightPx: y.get(x)
    })),
    firstIndex: h,
    lastIndex: p,
    totalSizePx: e.totalSizePx,
    stickyOverlay: b
  };
}
var jgp = W({
  "window.ts"() {
    "use strict";

    I(), Gye(), Hgp();
  }
});
function fQ_(e) {
  const t = new Map(e.state.deadlineByRowId);
  return t.set(e.rowId, e.nowMs + e.settleDelayMs), {
    state: {
      deadlineByRowId: t
    }
  };
}
function vQ_(e) {
  const t = [];
  for (const [i, r] of e.state.deadlineByRowId) r <= e.nowMs && t.push(i);
  if (t.length === 0) return {
    settledRowIds: t,
    state: e.state
  };
  const n = new Map(e.state.deadlineByRowId);
  for (const i of t) n.delete(i);
  return {
    settledRowIds: t,
    state: {
      deadlineByRowId: n
    }
  };
}
function _Q_(e) {
  const t = e.settleDelayMs ?? c$o,
    n = e.now ?? (() => Date.now()),
    {
      schedule: i
    } = e;
  let r = l$o,
    s,
    o = !1;
  function a() {
    if (s?.dispose(), s = void 0, o || r.deadlineByRowId.size === 0) return;
    const l = Math.min(...r.deadlineByRowId.values());
    s = i(c, Math.max(0, l - n()));
  }
  function c() {
    s?.dispose(), s = void 0;
    const l = vQ_({
      state: r,
      nowMs: n()
    });
    r = l.state, a();
    for (const u of l.settledRowIds) e.mint(u, "settled");
  }
  return {
    notifyGesture: l => {
      if (o) return;
      r = fQ_({
        state: r,
        rowId: l,
        nowMs: n(),
        settleDelayMs: t
      }).state, a(), e.mint(l, "gesture");
    },
    hasOpenBurst: l => !o && r.deadlineByRowId.has(l),
    dispose: () => {
      o = !0, s?.dispose(), s = void 0, r = l$o;
    }
  };
}
var c$o,
  l$o,
  Vgp = W({
    "disclosure-gesture.ts"() {
      "use strict";

      I(), c$o = 350, l$o = {
        deadlineByRowId: new Map()
      };
    }
  });
function bQ_(e) {
  const t = [];
  for (const n of e.defects) {
    if (n.kind !== "oscillation-terminated") continue;
    const i = e.geometry.rows.find(r => r.rowId === n.rowId);
    i !== void 0 && t.push({
      rowId: String(n.rowId),
      revision: i.revision
    });
  }
  return t;
}
function yQ_(e) {
  const t = [],
    n = new Map(e.stateByRowId);
  for (const i of e.rejections) {
    const r = e.liveRevisions.get(i.rowId);
    if (r === void 0 || r !== i.revision) continue;
    const s = n.get(i.rowId);
    if (s !== void 0 && s.mintedFromRevision >= i.revision) continue;
    const a = s !== void 0 && i.revision === s.mintedFromRevision + 1 && e.nowMs - s.mintedAtMs <= zgp ? s.consecutiveBridges + 1 : 1;
    a > qgp && e.capExemptRowIds?.has(i.rowId) !== !0 || (n.set(i.rowId, {
      mintedFromRevision: i.revision,
      consecutiveBridges: a,
      mintedAtMs: e.nowMs
    }), t.push(i.rowId));
  }
  return {
    invalidateRowIds: t,
    nextStateByRowId: n
  };
}
function SQ_(e) {
  let t;
  for (const [n, i] of e.stateByRowId) {
    const r = e.liveRevisions.get(n);
    r !== void 0 && r <= i.mintedFromRevision + 1 || (t ??= new Map(e.stateByRowId), t.delete(n));
  }
  return t ?? e.stateByRowId;
}
var qgp,
  zgp,
  Kgp = W({
    "local-growth-bridge.ts"() {
      "use strict";

      I(), qgp = 8, zgp = 1e3;
    }
  });
function kQ_(e) {
  return !Number.isFinite(e) || e <= 0 ? 1 : Math.max(.5, Math.round(e * 4) / 4);
}
function Vhr(e, t) {
  const n = Number.parseFloat(e);
  return Number.isFinite(n) && n > 0 ? n : t;
}
function Ygp(e) {
  const t = Vhr(e.fontSize, 14),
    n = Vhr(e.lineHeight, Math.round(t * 1.5)),
    i = e.font !== "" ? e.font : `${e.fontWeight || "400"} ${t}px ${e.fontFamily || "sans-serif"}`,
    r = {
      ...Zgp,
      font: i,
      lineHeightPx: n,
      letterSpacingPx: Number.parseFloat(e.letterSpacing) || 0
    };
  return {
    epoch: lgp(`${i}/${n}`),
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
function Xgp(e) {
  if (e == null || typeof getComputedStyle != "function") return Uhr({
    contentWidthPx: 0,
    typography: Ygp({}),
    zoomFactor: 1,
    dprBucket: 1,
    schemaVersion: u$o
  });
  const t = getComputedStyle(e),
    n = Vhr(t.paddingLeft, 0) + Vhr(t.paddingRight, 0);
  return Uhr({
    contentWidthPx: Math.max(0, e.clientWidth - n),
    typography: Ygp(t),
    zoomFactor: 1,
    dprBucket: kQ_(typeof devicePixelRatio == "number" ? devicePixelRatio : 1),
    schemaVersion: u$o
  });
}
function wQ_(e) {
  let t = Xgp(e);
  return {
    subscribe(n) {
      if (e == null) return () => {};
      const i = () => {
        const o = Xgp(e);
        o.id !== t.id && (t = o, n());
      };
      i();
      const r = typeof ResizeObserver == "function" ? new ResizeObserver(i) : null;
      r?.observe(e);
      const s = e.ownerDocument.defaultView;
      return s?.addEventListener("resize", i), () => {
        r?.disconnect(), s?.removeEventListener("resize", i);
      };
    },
    read: () => t
  };
}
var u$o,
  Zgp,
  Qgp = W({
    "plane-epoch.ts"() {
      "use strict";

      I(), Gye(), V7o(), u$o = 1, Zgp = {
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
function Jgp(e) {
  return {
    height: `${e}px`,
    position: "relative",
    width: "100%"
  };
}
function CQ_(e) {
  const {
    zIndex: t,
    topInset: n = 0
  } = e;
  return {
    ...d$o,
    pointerEvents: "auto",
    position: "sticky",
    top: n,
    zIndex: t
  };
}
function TQ_(e) {
  return {
    maxHeight: `${e.heightPx}px`,
    overflowY: "clip",
    overflowClipMargin: `${e.marginPx}px`
  };
}
function efp(e) {
  const {
      topPx: t,
      stickyBoundaryHeightPx: n,
      clip: i
    } = e,
    r = n !== void 0;
  return {
    position: "absolute",
    top: r ? `${t}px` : 0,
    left: 0,
    right: 0,
    ...(r ? {
      height: `${n}px`,
      pointerEvents: "none"
    } : {
      transform: `translateY(${t}px)`
    }),
    ...(i === void 0 ? void 0 : TQ_(i))
  };
}
var tfp,
  d$o,
  h$o,
  nfp = W({
    "row-frame.ts"() {
      "use strict";

      I(), tfp = {
        height: "100%",
        overflowAnchor: "none",
        overflowY: "auto",
        position: "relative",
        scrollbarGutter: "stable both-edges"
      }, d$o = {
        contain: "layout",
        display: "flow-root"
      }, h$o = {
        display: "flow-root"
      };
    }
  });
function EQ_(e) {
  switch (e.kind) {
    case "settled-uncorrected":
      return e.observation.kind === "observed";
    case "settled-corrected":
      return !0;
    case "monotonic-streaming":
      return e.hasAdmittedSample;
    default:
      {
        const t = e;
        throw new TypeError(`unknown measured policy ${JSON.stringify(t)}`);
      }
  }
}
function IQ_(e, t) {
  let n;
  for (const [i, r] of e.entries()) {
    const s = t.rows[t.indexOf(r.rowId) ?? -1];
    if (s === void 0 || s.rowId !== r.rowId || s.revision === r.revision) continue;
    let o;
    for (const [a, c] of r.parts.entries()) {
      if (c.kind !== "measured") continue;
      const l = s.parts.find(u => u.kind === "measured" && u.partId === c.partId);
      l === void 0 || l.kind !== "measured" || !EQ_(l.policy) || l.committedPx === c.committedPx || (o ??= [...r.parts], o[a] = {
        ...c,
        estimatePx: W7o(l.committedPx),
        committedPx: l.committedPx
      });
    }
    o !== void 0 && (n ??= [...e], n[i] = {
      ...r,
      parts: o
    });
  }
  return n ?? e;
}
var xQ_ = W({
  "carry-committed-heights.ts"() {
    "use strict";

    I(), Gye();
  }
});
function AQ_(e, t, n, i) {
  t !== null && ifp(t, e);
  for (const [r, s] of n) rfp(e, r, s, i);
}
function ifp(e, t) {
  const n = `${t.totalSizePx}px`;
  e.style.height !== n && (e.style.height = n);
}
function rfp(e, t, n, i) {
  const r = e.rows.find(l => l.rowId === t);
  if (r === void 0) return;
  const s = r.stickyBoundaryHeightPx !== void 0;
  if (!s && !i.has(n)) {
    const l = `translateY(${r.topPx}px)`;
    n.style.transform !== l && (n.style.transform = l);
    return;
  }
  s ? i.add(n) : i.delete(n);
  const o = s ? `${r.topPx}px` : "",
    a = s ? "" : `translateY(${r.topPx}px)`,
    c = s ? `${r.stickyBoundaryHeightPx}px` : "";
  n.style.top !== o && (n.style.top = o), n.style.transform !== a && (n.style.transform = a), n.style.height !== c && (n.style.height = c);
}
var RQ_ = W({
  "apply-committed-geometry.ts"() {
    "use strict";

    I();
  }
});
function JEt(e, t) {
  switch (t.kind) {
    case "input":
      {
        const n = igp(t.input),
          i = n === 0 ? sfp(e) : n;
        return e.kind === "pointer-held" ? {
          kind: "pointer-held",
          lastInputAtMs: t.atMs,
          direction: i,
          input: t.input
        } : {
          kind: "recent",
          lastInputAtMs: t.atMs,
          direction: i,
          input: t.input
        };
      }
    case "pointer-down":
      return {
        kind: "pointer-held",
        lastInputAtMs: t.atMs,
        direction: sfp(e),
        input: U7o
      };
    case "pointer-up":
      return e.kind === "pointer-held" ? {
        kind: "recent",
        lastInputAtMs: e.lastInputAtMs,
        direction: e.direction,
        input: e.input
      } : e;
    case "scroll-direction":
      switch (e.kind) {
        case "idle":
          return e;
        case "recent":
          return {
            ...e,
            direction: t.direction
          };
        case "pointer-held":
          return {
            ...e,
            direction: t.direction
          };
        default:
          {
            const n = e;
            throw new TypeError(`unknown user input state ${JSON.stringify(n)}`);
          }
      }
    case "time-observed":
      return e.kind === "recent" && t.nowMs - e.lastInputAtMs > t.inputWindowMs ? {
        kind: "idle"
      } : e;
    case "reset":
      return {
        kind: "idle"
      };
    default:
      {
        const n = t;
        throw new TypeError(`unknown user input event ${JSON.stringify(n)}`);
      }
  }
}
function MQ_(e) {
  const t = JEt(e.state, {
    kind: "time-observed",
    nowMs: e.nowMs,
    inputWindowMs: e.inputWindowMs
  });
  switch (t.kind) {
    case "idle":
      return {
        state: t,
        msSinceUserInput: rgp,
        direction: 0,
        input: U7o,
        isPointerHeld: !1
      };
    case "recent":
      return {
        state: t,
        msSinceUserInput: Math.max(0, e.nowMs - t.lastInputAtMs),
        direction: t.direction,
        input: t.input,
        isPointerHeld: !1
      };
    case "pointer-held":
      return {
        state: t,
        msSinceUserInput: Math.max(0, e.nowMs - t.lastInputAtMs),
        direction: t.direction,
        input: t.input,
        isPointerHeld: !0
      };
    default:
      {
        const n = t;
        throw new TypeError(`unknown user input state ${JSON.stringify(n)}`);
      }
  }
}
function DQ_(e, t) {
  switch (t.kind) {
    case "bound-correction-requested":
      return {
        kind: "awaiting-observation",
        targetScrollTopPx: t.targetScrollTopPx
      };
    case "unbound-correction-requested":
      return {
        kind: "pending-bind",
        targetScrollTopPx: t.targetScrollTopPx
      };
    case "write-applied":
      return e.kind === "idle" ? e : {
        kind: "awaiting-observation",
        targetScrollTopPx: t.observedScrollTopPx
      };
    case "write-skipped":
      return {
        kind: "idle"
      };
    case "clamp-observed":
      return {
        kind: "awaiting-observation",
        targetScrollTopPx: t.observedScrollTopPx
      };
    case "scroll-observed":
      return e.kind === "pending-bind" ? e : {
        kind: "idle"
      };
    case "user-input":
      return e.kind === "awaiting-observation" ? e : {
        kind: "idle"
      };
    case "element-unbound":
      return e.kind === "awaiting-observation" ? {
        kind: "pending-bind",
        targetScrollTopPx: e.targetScrollTopPx
      } : e;
    default:
      {
        const n = t;
        throw new TypeError(`unknown programmatic scroll event ${JSON.stringify(n)}`);
      }
  }
}
function PQ_(e, t) {
  return e.kind === "awaiting-observation" && e.targetScrollTopPx === t;
}
function sfp(e) {
  return e.kind === "idle" ? 0 : e.direction;
}
function LQ_(e, t, n) {
  const i = e.scroll;
  if (i === void 0 || i.motion === "smooth" === t) return e.next;
  const r = t ? n : i.targetScrollTopPx;
  return {
    ...e.next,
    viewport: {
      ...e.next.viewport,
      scrollTopPx: r
    }
  };
}
var NQ_ = W({
  "controller-state.ts"() {
    "use strict";

    I(), $7o();
  }
});
function OQ_(e) {
  switch (e) {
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
        const t = e;
        throw new TypeError(`unknown publish source ${JSON.stringify(t)}`);
      }
  }
}
function FQ_(e) {
  const t = OQ_(e.source),
    n = e.followState.kind === "active" && (e.source === "input-quiet" || e.followOwedAtQuietInput);
  return {
    ...e.facts,
    trigger: t,
    isProgrammaticScrollActive: e.programmaticMotionActive || t === "scroll-observation" && e.offsetMatchesProgrammaticWrite,
    follow: n ? {
      kind: "interrupted"
    } : e.followState,
    isUserPointerDown: e.userInput.isPointerHeld,
    msSinceUserScrollInput: e.userInput.msSinceUserInput,
    userScrollDir: e.userInput.direction,
    userInput: e.userInput.input
  };
}
function BQ_(e, t) {
  return e.trigger === "state-change" && e.follow.kind === "interrupted" && !e.isUserPointerDown && e.msSinceUserScrollInput > t;
}
var UQ_ = W({
  "frame-trigger.ts"() {
    "use strict";

    I();
  }
});
function $Q_({
  hidden: e,
  parked: t,
  scrollElement: n
}) {
  return e === !0 ? "park" : e !== !1 || !t || n === null ? void 0 : (typeof n.checkVisibility != "function" || n.checkVisibility()) && n.clientHeight > 0 ? "unpark" : void 0;
}
var HQ_ = W({
  "host-surface-visibility.ts"() {
    "use strict";

    I();
  }
});