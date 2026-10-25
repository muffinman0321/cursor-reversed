function WQ_(e) {
  if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const t = e.target;
  if (!(t instanceof HTMLElement && (t.isContentEditable || t.closest("input, textarea, select") !== null || GQ_(t) || e.key === " " && t.closest("button") !== null))) switch (e.key) {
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
function GQ_(e) {
  const t = e.closest("[contenteditable]");
  return t !== null && t.getAttribute("contenteditable") !== "false";
}
var jQ_ = W({
  "keyboard-intent.ts"() {
    "use strict";

    I();
  }
});
function ofp(e) {
  const {
      sample: t,
      model: n,
      geometry: i,
      epoch: r
    } = e,
    s = i.indexOf(t.rowId),
    o = s === void 0 ? void 0 : i.rows[s];
  if (n === void 0 || !e.isCurrentSource || n.revision !== t.revision || (r.kind === "incoming" ? r.id : i.epoch.id) !== t.epochId || o === void 0 || o.revision !== t.revision || r.kind === "committed" && o.epochId !== t.epochId) return;
  const a = o.parts.find(l => l.kind === "measured");
  if (a === void 0) return;
  const c = t.source.kind === "border-box" ? Ohr(Math.max(0, t.heightPx - (o.heightPx - a.committedPx))) : t.heightPx;
  return {
    kind: "measured-verification",
    rowId: o.rowId,
    partId: a.partId,
    revision: o.revision,
    epochId: t.epochId,
    measuredPx: c,
    measurementOrder: t.measurementOrder
  };
}
function VQ_(e) {
  const t = [],
    n = [];
  for (const i of e.samples) {
    const r = ofp({
      sample: i,
      model: e.models.get(i.rowId),
      geometry: e.geometry,
      isCurrentSource: e.isCurrentSource(i),
      epoch: {
        kind: "committed"
      }
    });
    r !== void 0 && (qQ_(r, e.geometry, e.tolerancePx) ? n.push(r.rowId) : t.push(r));
  }
  return {
    proposals: t,
    reverified: n
  };
}
function qQ_(e, t, n) {
  const i = t.indexOf(e.rowId),
    s = (i === void 0 ? void 0 : t.rows[i])?.parts.find(o => o.partId === e.partId);
  return s?.kind === "measured" && zQ_(s.policy) && Math.abs(e.measuredPx - s.committedPx) <= n;
}
function zQ_(e) {
  return e.kind === "monotonic-streaming" && e.awaitsConfirmation === !0 ? !1 : e.kind === "settled-corrected" || e.observation.kind === "observed";
}
function KQ_(e) {
  const t = [],
    n = new Map();
  let i = e.latestMeasurementOrder;
  for (const r of e.rowIds) {
    const s = e.next.get(r),
      o = e.previous.get(r),
      a = e.measurementElements.get(r),
      c = s?.parts.find(h => h.kind === "measured");
    if (s === void 0 || o === void 0 || e.epochChanged !== !0 && s.revision <= o.revision || s.presentation === "placeholder" || a === void 0 || c === void 0) continue;
    const l = a.box === "border-box" ? s.parts.filter(h => h.kind !== "measured") : [];
    if (l.some(h => h.kind === "sibling-remainder")) continue;
    const u = e.sampler.readElementHeightPx(a.element);
    u === void 0 || u <= 0 || (i = ugp(i), n.set(r, u), t.push({
      kind: "measured-verification",
      rowId: r,
      partId: c.partId,
      revision: s.revision,
      epochId: e.epochId,
      measuredPx: Ohr(Math.max(0, u - X7o(l))),
      measurementOrder: i,
      ...(e.sampler.provisional ? {
        provisional: !0
      } : {})
    }));
  }
  return {
    proposals: t,
    sampledHeightPx: n,
    latestMeasurementOrder: i
  };
}
function YQ_(e) {
  const {
      source: t
    } = e,
    n = [];
  for (const a of t.kind === "surface-fold" ? t.samples : []) {
    const c = ofp({
      sample: a,
      model: e.next.get(a.rowId),
      geometry: e.geometry,
      isCurrentSource: e.isCurrentSource(a),
      epoch: {
        kind: "incoming",
        id: t.epochId
      }
    });
    c !== void 0 && n.push(c);
  }
  const i = new Set(n.map(a => a.rowId)),
    r = new Set();
  let s = e.latestMeasurementOrder;
  if (e.revisedRowSampler !== void 0) {
    const a = KQ_({
      previous: e.previous,
      next: e.next,
      rowIds: e.measuredRowIds.filter(c => !i.has(c)),
      measurementElements: e.measurementElements,
      epochId: t.epochId,
      epochChanged: t.kind === "surface-fold",
      sampler: e.revisedRowSampler,
      latestMeasurementOrder: s
    });
    s = a.latestMeasurementOrder;
    for (const c of a.proposals) n.push(c), i.add(c.rowId);
    for (const [c, l] of a.sampledHeightPx) {
      const u = e.measurementElements.get(c)?.element,
        h = u === void 0 ? void 0 : e.lastObservedHeightPx(u),
        p = e.revisedRowSampler.provisional && e.next.get(c)?.parts.some(g => g.kind === "measured" && g.policy.kind === "monotonic-streaming");
      h !== void 0 && Math.abs(h - l) <= e.tolerancePx && p !== !0 && r.add(c);
    }
  }
  const o = t.kind === "host" ? e.measuredRowIds.filter(a => !r.has(a)) : e.measuredRowIds.filter(a => !i.has(a) && e.next.get(a)?.presentation !== "placeholder");
  return {
    proposals: n,
    reobserve: o,
    latestMeasurementOrder: s
  };
}
function XQ_(e, t, n) {
  if (e !== void 0) for (const i of n) {
    const r = t.get(i);
    r !== void 0 && (e.unobserve(r.element), e.observe(r.element));
  }
}
function ZQ_(e, t) {
  if (t.releaseHeldShrinkAtCommittedBox !== !0 && !t.isDue) return [];
  const n = [...e.values()];
  return e.clear(), n;
}
function QQ_(e, t) {
  const n = [],
    i = new Map();
  for (const r of [...e, ...t]) if (r.kind === "measured-verification") {
    const s = i.get(r.rowId);
    (s === void 0 || r.measurementOrder > s.measurementOrder) && i.set(r.rowId, r);
  } else n.push(r);
  return [...n, ...i.values()];
}
var JQ_ = W({
  "measurement-proposals.ts"() {
    "use strict";

    I(), Gye(), QEt();
  }
});
function eJ_(e) {
  return e.request.kind === "instant" ? {
    kind: "instant",
    target: e.request.target,
    origin: e.request.origin,
    reason: "requested"
  } : e.reducedMotion.kind === "reduce" ? {
    kind: "instant",
    target: e.request.target,
    origin: e.request.origin,
    reason: "reduced-motion"
  } : e.request;
}
function tJ_(e) {
  switch (e.target.kind) {
    case "bottom":
      return MZt({
        snapshot: e.snapshot,
        destination: {
          kind: "bottom"
        }
      });
    case "row":
      {
        const t = afp(e.snapshot, e.target.rowId);
        if (t === void 0) return cfp(e.target.rowId);
        if (e.target.align !== "nearest") return MZt({
          snapshot: e.snapshot,
          destination: {
            kind: "row-aligned",
            rowId: e.target.rowId,
            align: e.target.align,
            offsetPx: e.target.offsetPx
          }
        });
        const n = e.snapshot.viewport.scrollTopPx,
          i = n + e.snapshot.viewport.viewportHeightPx,
          r = t.topPx + t.heightPx;
        return t.topPx >= n && r <= i || t.topPx <= n && r >= i ? MZt({
          snapshot: e.snapshot,
          destination: {
            kind: "row-edge",
            rowId: e.target.rowId,
            edgeOffsetPx: t.topPx - n
          }
        }) : MZt({
          snapshot: e.snapshot,
          destination: {
            kind: "row-aligned",
            rowId: e.target.rowId,
            align: r > i ? "end" : "start",
            offsetPx: e.target.offsetPx
          }
        });
      }
    case "offset":
      return MZt({
        snapshot: e.snapshot,
        destination: {
          kind: "offset",
          scrollTopPx: e.target.scrollTopPx,
          lastUserDirection: rJ_(e.snapshot.viewport.scrollTopPx, e.target.scrollTopPx)
        }
      });
    default:
      {
        const t = e.target;
        throw new TypeError(`unknown navigation target ${JSON.stringify(t)}`);
      }
  }
}
function MZt(e) {
  const t = iJ_(e.snapshot);
  switch (e.destination.kind) {
    case "bottom":
      {
        const n = {
          kind: "bottom"
        };
        return {
          kind: "resolved",
          resolved: {
            destination: e.destination,
            targetScrollTopPx: t,
            arrivalTarget: n
          }
        };
      }
    case "row-aligned":
    case "row-edge":
      {
        const n = afp(e.snapshot, e.destination.rowId);
        if (n === void 0) return cfp(e.destination.rowId);
        const i = e.destination.kind === "row-edge" ? n.topPx - e.destination.edgeOffsetPx : nJ_({
            rowTopPx: n.topPx,
            rowHeightPx: n.heightPx,
            viewportHeightPx: e.snapshot.viewport.viewportHeightPx,
            align: e.destination.align,
            offsetPx: e.destination.offsetPx
          }),
          r = lfp({
            value: i,
            min: 0,
            max: t
          }),
          s = {
            kind: "row",
            rowId: e.destination.rowId,
            edgeOffsetPx: n.topPx - r
          };
        return {
          kind: "resolved",
          resolved: {
            destination: e.destination,
            targetScrollTopPx: r,
            arrivalTarget: s
          }
        };
      }
    case "offset":
      {
        const n = lfp({
            value: e.destination.scrollTopPx,
            min: 0,
            max: t
          }),
          i = {
            kind: "offset",
            scrollTopPx: e.destination.scrollTopPx,
            arrivalMode: {
              kind: "free",
              lastUserDirection: e.destination.lastUserDirection
            }
          };
        return {
          kind: "resolved",
          resolved: {
            destination: e.destination,
            targetScrollTopPx: n,
            arrivalTarget: i
          }
        };
      }
    default:
      {
        const n = e.destination;
        throw new TypeError(`unknown navigation destination ${JSON.stringify(n)}`);
      }
  }
}
function afp(e, t) {
  const n = e.indexOf(t),
    i = n === void 0 ? void 0 : e.rows[n],
    r = e.offsetOf(t);
  return i === void 0 || r === void 0 ? void 0 : {
    topPx: r,
    heightPx: i.heightPx
  };
}
function nJ_(e) {
  switch (e.align) {
    case "start":
      return e.rowTopPx + e.offsetPx;
    case "center":
      return e.rowTopPx - (e.viewportHeightPx - e.rowHeightPx) / 2 + e.offsetPx;
    case "end":
      return e.rowTopPx + e.rowHeightPx - e.viewportHeightPx + e.offsetPx;
    default:
      {
        const t = e.align;
        throw new TypeError(`unknown resolved navigation alignment ${JSON.stringify(t)}`);
      }
  }
}
function iJ_(e) {
  return Math.max(0, e.totalSizePx - e.viewport.viewportHeightPx);
}
function cfp(e) {
  return {
    kind: "unresolved",
    reason: "row-not-found",
    rowId: e
  };
}
function rJ_(e, t) {
  return t > e ? 1 : t < e ? -1 : 0;
}
function lfp(e) {
  if (!Number.isFinite(e.value)) throw new RangeError(`navigation target must be finite, got ${e.value}`);
  return Math.min(e.max, Math.max(e.min, e.value));
}
function sJ_(e) {
  const t = tJ_({
    snapshot: e.snapshot,
    target: e.motion.target
  });
  return t.kind === "unresolved" ? {
    kind: "unresolved",
    resolution: t
  } : {
    kind: "started",
    state: e.motion.kind === "instant" ? {
      kind: "instant",
      navigationId: e.navigationId,
      target: e.motion.target,
      origin: e.motion.origin,
      resolvedTarget: t.resolved,
      startedAtMs: e.startedAtMs,
      reason: e.motion.reason
    } : {
      kind: "smooth",
      navigationId: e.navigationId,
      target: e.motion.target,
      origin: e.motion.origin,
      resolvedTarget: t.resolved,
      startedAtMs: e.startedAtMs,
      watchdogDeadlineMs: e.startedAtMs + e.motion.watchdog.timeoutMs
    }
  };
}
function oJ_(e, t) {
  return e.kind === "idle" || e.navigationId !== t.navigationId ? {
    kind: "stale",
    state: e
  } : {
    kind: "completed",
    state: {
      kind: "idle"
    },
    navigationId: t.navigationId,
    outcome: t.outcome
  };
}
function ufp(e) {
  const t = MZt({
    snapshot: e.snapshot,
    destination: e.state.resolvedTarget.destination
  });
  return t.kind === "unresolved" ? {
    kind: "unresolved",
    resolution: t
  } : {
    kind: "retargeted",
    state: {
      ...e.state,
      resolvedTarget: t.resolved
    }
  };
}
var qhr,
  aJ_ = W({
    "navigation.ts"() {
      "use strict";

      I(), qhr = 1;
    }
  });
function cJ_(e) {
  return Math.max(p$o, Math.abs(e.distancePx) / Math.max(e.remainingTravelMs ?? m$o, mfp));
}
function lJ_(e) {
  return {
    targetScrollTopPx: e.targetScrollTopPx,
    startScrollTopPx: e.startScrollTopPx,
    maxVelocityPxPerMs: e.pace.maxVelocityPxPerMs,
    positionPx: e.startScrollTopPx,
    landedPx: e.startScrollTopPx,
    velocityPxPerMs: 0,
    lastTickMs: e.nowMs,
    cancelFrame: () => {},
    cancelWatchdog: () => {}
  };
}
function uJ_(e, t) {
  e.targetScrollTopPx = t.targetPx, e.maxVelocityPxPerMs = Math.max(e.maxVelocityPxPerMs, t.pace.maxVelocityPxPerMs);
}
function dJ_(e, t, n) {
  if (t === void 0) return !1;
  const i = Math.abs(t.targetScrollTopPx - e) <= n;
  return !vfp.has(t.reason) && i;
}
function hJ_(e, t, n) {
  const i = Math.min(n, pfp),
    r = e.maxVelocityPxPerMs ?? p$o,
    s = t - e.positionPx;
  if (s === 0) return {
    positionPx: t,
    velocityPxPerMs: 0
  };
  const o = hfp,
    a = o * o * s - 2 * o * e.velocityPxPerMs,
    c = Math.sign(s),
    l = Math.max(-r, Math.min(r, e.velocityPxPerMs + a * i)),
    u = Math.max(gfp * i, ffp),
    h = Math.max(l * c * i, u),
    p = e.positionPx + c * h;
  return Math.sign(t - p) !== c ? {
    positionPx: t,
    velocityPxPerMs: 0
  } : {
    positionPx: p,
    velocityPxPerMs: i > 0 ? c * h / i : e.velocityPxPerMs
  };
}
var dfp,
  hfp,
  pfp,
  p$o,
  m$o,
  mfp,
  gfp,
  ffp,
  g$o,
  vfp,
  pJ_ = W({
    "smooth-follow.ts"() {
      "use strict";

      I(), dfp = 250, hfp = 2 * Math.PI / 350, pfp = 40, p$o = 3.6, m$o = 800, mfp = 250, gfp = .25, ffp = 1, g$o = 1, vfp = new Set(["user-navigation", "restore", "disclosure-toggle", "epoch-change"]);
    }
  });
function _fp(e) {
  return e.reuseScrollTopShadow === !0;
}
function mJ_(e, t, n) {
  const i = _fp(e) ? uE : 0;
  return t !== void 0 && t > n.totalSizePx - n.geometry.viewport.viewportHeightPx + i;
}
function gJ_(e, t, n, i) {
  if (t !== null) return _fp(e) ? n ?? i.geometry.viewport.scrollTopPx : t.scrollTop;
}
function fJ_(e, t, n, i) {
  return e.observePendingReaderScroll === !0 && i && t !== null && n !== void 0 && t.clientHeight > 0 && Math.abs(t.scrollTop - n) >= uE;
}
var bfp,
  vJ_ = W({
    "opt-in-reads.ts"() {
      "use strict";

      I(), fst(), bfp = class {
        constructor(e) {
          this.environment = e, this.heights = new WeakMap(), this.read = t => this.heights.get(t);
        }
        record(e, t) {
          this.heights.set(e, t);
        }
        sampler(e, t) {
          if (t) return;
          if (e.sampleObservedHeights === !0) return {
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
  yfp,
  _J_ = W({
    "read-width-epoch.ts"() {
      "use strict";

      I(), V7o(), yfp = class {
        constructor(e) {
          this.host = e, this.retained = [];
        }
        forHost(e, t) {
          return this.host = e.epoch, e.readContentWidthPx === void 0 && (this.readWidthPx = void 0), this.readWidthPx === void 0 ? e : {
            ...e,
            epoch: this.at(t.contentWidthPx)
          };
        }
        observe(e) {
          this.readWidthPx = e;
        }
        current() {
          return this.readWidthPx === void 0 ? void 0 : this.at(this.readWidthPx);
        }
        retain(e) {
          this.retained = e;
        }
        keepOutsideBand(e) {
          const {
            firstIndex: t,
            lastIndex: n
          } = e.window;
          return this.retained = this.retained.filter(i => {
            const r = e.geometry.indexOf(i);
            return r !== void 0 && (r < t || r > n);
          }), this.retained;
        }
        release() {
          const e = this.retained.length > 0;
          return this.retained = [], e;
        }
        withRetainedRows(e) {
          return this.retained.length === 0 ? e : {
            ...e,
            forcedRowIds: [...e.forcedRowIds, ...this.retained]
          };
        }
        at(e) {
          const t = this.composed;
          if (t !== void 0 && t.host.id === this.host.id && t.epoch.contentWidthPx === e) return t.epoch;
          const n = UZ_(this.host, e);
          return this.composed = {
            host: this.host,
            epoch: n
          }, n;
        }
      };
    }
  }),
  Sfp,
  bJ_ = W({
    "resize-turn-observer.ts"() {
      "use strict";

      I(), Sfp = class {
        constructor(e, t) {
          this.environment = e, this.inTurn = !1, this.held = new Set(), this.defers = t.deferObservesInResizeTurn === !0;
        }
        ensure(e) {
          this.observer ??= this.environment.createResizeObserver(t => this.turn(() => e(t)));
        }
        turn(e) {
          if (!this.defers) {
            e();
            return;
          }
          this.inTurn = !0;
          try {
            e();
          } finally {
            this.inTurn = !1;
          }
        }
        observe(e) {
          if (!this.inTurn) {
            this.observer?.observe(e);
            return;
          }
          this.held.add(e), this.cancelHeldFrame ??= this.environment.requestFrame(() => {
            this.cancelHeldFrame = void 0;
            const t = [...this.held];
            this.held.clear();
            for (const n of t) this.observer?.observe(n);
          });
        }
        unobserve(e) {
          this.held.delete(e), this.observer?.unobserve(e);
        }
        disconnect() {
          this.cancelHeldFrame?.(), this.cancelHeldFrame = void 0, this.held.clear(), this.observer?.disconnect();
        }
      };
    }
  });
function kfp(e, t, n) {
  let i = n;
  for (const r of e) if (!r.cancelled) try {
    r.run(t);
  } catch (s) {
    i ??= {
      error: s
    };
  }
  return i;
}
function wfp(e) {
  let t = [],
    n = [],
    i,
    r = !1;
  const s = c => {
      r = !1;
      const l = t;
      t = [], i = n, n = [];
      const u = kfp(l, c, void 0),
        h = i;
      i = void 0;
      const p = kfp(h, c, u);
      if (p !== void 0) throw p.error;
    },
    o = () => {
      r || (r = !0, e(s));
    },
    a = (c, l) => {
      const u = {
        run: l,
        cancelled: !1
      };
      return c.push(u), c !== i && o(), () => {
        u.cancelled = !0;
      };
    };
  return {
    read: c => a(t, c),
    write: c => a(i ?? n, c)
  };
}
var Cfp = W({
  "layout-batch.ts"() {
    "use strict";

    I();
  }
});
function yJ_(e) {
  return e.observeSurfaceVisibility === !0;
}
function SJ_(e) {
  return e.coalesceScrollTimers === !0;
}
function kJ_(e) {
  return e.batchLayoutReads === !0;
}
function Tfp(e) {
  return typeof e.checkVisibility != "function" || e.checkVisibility();
}
function Efp(e) {
  let t, n;
  const i = s => {
      n = {
        atMs: e.now() + s,
        cancel: e.scheduleDeadline(r, s)
      };
    },
    r = () => {
      n = void 0;
      const s = t;
      if (s === void 0) return;
      const o = s.atMs - e.now();
      if (o > 0) {
        i(o);
        return;
      }
      t = void 0, s.callback();
    };
  return (s, o) => {
    const a = {
      callback: s,
      atMs: e.now() + o
    };
    return t = a, (n === void 0 || n.atMs > a.atMs) && (n?.cancel(), i(o)), () => {
      t === a && (t = void 0);
    };
  };
}
var Ifp,
  wJ_ = W({
    "scroll-path.ts"() {
      "use strict";

      I(), fst(), Cfp(), Ifp = class {
        constructor(e, t) {
          this.environment = e, this.seenSurface = !1, this.readingScroll = !1, this.endingScroll = !1, this.observesVisibility = yJ_(t);
          const n = SJ_(t);
          this.scheduleScrollIdle = n ? Efp(e) : e.scheduleDeadline, this.scheduleHeldReplay = n ? Efp(e) : e.scheduleDeadline, this.batch = kJ_(t) ? e.layoutBatch ?? wfp(e.requestFrame) : void 0;
        }
        hasBox(e) {
          if (e === null) return !0;
          if (!this.observesVisibility) return Tfp(e);
          const t = this.box?.element === e ? this.box.boxed : void 0;
          if (t === !1 || t === !0 && e.clientHeight > 0) return t;
          const n = Tfp(e);
          return this.box = {
            element: e,
            boxed: n
          }, this.seenSurface = !0, n;
        }
        resizedLater({
          scrollTopPx: e,
          viewportHeightPx: t
        }, n) {
          return this.readingScroll && t !== n.geometry.viewport.viewportHeightPx && n.totalSizePx - e - t > uE;
        }
        forgetSurface() {
          this.box = void 0;
        }
        get unseen() {
          return this.observesVisibility && !this.seenSurface;
        }
        beforeFirstLook(e, t) {
          return this.observesVisibility && e !== null && !this.seenSurface ? t.geometry.viewport : void 0;
        }
        observeSurface(e, t) {
          return !this.observesVisibility || e === null ? !1 : (this.box = {
            element: e,
            boxed: t > 0
          }, this.seenSurface = !0, t > 0);
        }
        deferScroll(e) {
          const t = this.batch;
          return t === void 0 || this.readingScroll ? !1 : (this.cancelQueuedScrollEnd?.(), this.cancelQueuedScrollEnd = void 0, this.queuedScroll === void 0 && (this.queuedScroll = e, t.read(() => this.observeQueuedScroll())), !0);
        }
        flushScroll() {
          this.observeQueuedScroll(), this.commitQueuedScroll();
        }
        observeQueuedScroll() {
          const e = this.queuedScroll;
          if (e !== void 0) {
            this.queuedScroll = void 0, this.readingScroll = !0;
            try {
              e();
            } finally {
              this.readingScroll = !1;
            }
          }
        }
        commitQueuedScroll() {
          const e = this.queuedCommit;
          e !== void 0 && (this.queuedCommit = void 0, e());
        }
        deferScrollEnd(e) {
          const t = this.batch;
          return t === void 0 || this.endingScroll ? !1 : (this.cancelQueuedScrollEnd ??= t.write(() => {
            this.cancelQueuedScrollEnd = void 0, this.flushScroll(), this.endingScroll = !0;
            try {
              e();
            } finally {
              this.endingScroll = !1;
            }
          }), !0);
        }
        cancelScroll() {
          this.queuedScroll = void 0, this.queuedCommit = void 0, this.cancelQueuedScrollEnd?.(), this.cancelQueuedScrollEnd = void 0;
        }
        commitScroll(e) {
          const t = this.batch;
          if (t === void 0 || !this.readingScroll) {
            e();
            return;
          }
          this.queuedCommit = e, t.write(() => this.commitQueuedScroll());
        }
        requestFrame(e) {
          return this.batch === void 0 ? this.environment.requestFrame(e) : this.batch.write(t => {
            this.flushScroll(), e(t);
          });
        }
      };
    }
  });
function CJ_(e) {
  return Mfp(e.rows), Afp(e.rows, Hhr(e.rows), e, !1);
}
function TJ_(e) {
  return e.models.map(Dfp);
}
function EJ_(e, t) {
  const n = t.held.some(i => i.proposal.kind === "content-revision" || i.proposal.kind === "rows-replaced");
  return n === e.geometryMayLag ? e : {
    ...e,
    geometryMayLag: n
  };
}
function IJ_(e) {
  const {
      current: t,
      geometry: n,
      options: i
    } = e,
    r = e.viewportTopPx ?? n.viewport.scrollTopPx,
    s = OJ_(t.sourceRows, i.rows) ? void 0 : AJ_(t, i.rows);
  if (i.config.gapPx !== t.config.gapPx) throw new RangeError("VirtualPlaneConfig.gapPx is immutable for a plane; create a new plane for a different gap");
  const o = i.epoch.id !== n.epoch.id,
    a = s?.models ?? t.models,
    c = i.overscanRows !== t.overscanRows || i.overscanPx !== t.overscanPx || !Pfp(i.forcedRowIds ?? [], t.forcedRowIds) || !FJ_(i.sticky, t.sticky),
    l = i.isGenerating !== t.isGenerating || i.config.nearBottomThresholdPx !== t.config.nearBottomThresholdPx || i.config.userInputWindowMs !== t.config.userInputWindowMs || i.config.driftTolerancePx !== t.config.driftTolerancePx || i.config.releaseHeldShrinkAtCommittedBox !== t.config.releaseHeldShrinkAtCommittedBox || i.config.releaseHeldShrinkAtBottom !== t.config.releaseHeldShrinkAtBottom || i.config.anchorFollowsReader !== t.config.anchorFollowsReader || i.config.anchorLeftAboveFallsToRowInView !== t.config.anchorLeftAboveFallsToRowInView || i.config.observePendingReaderScroll !== t.config.observePendingReaderScroll || i.config.anchorFallsToSurvivingRow !== t.config.anchorFallsToSurvivingRow || i.config.anchorFallsToSurvivingRowInView !== t.config.anchorFallsToSurvivingRowInView || i.config.anchorKeepsStructuralShiftWhileScrolling !== t.config.anchorKeepsStructuralShiftWhileScrolling || i.config.sampleObservedHeights !== t.config.sampleObservedHeights || i.config.reuseScrollTopShadow !== t.config.reuseScrollTopShadow,
    u = s === void 0 && !o && !t.geometryMayLag ? [] : DJ_({
      geometry: n,
      viewportTopPx: r,
      current: t,
      options: i,
      nextModels: a,
      epochChanged: o,
      reconciled: s
    });
  if (u.length === 0 && s?.modelChanged !== !0 && !c && !l) return {
    kind: "unchanged"
  };
  const h = Afp(a, s?.positions ?? t.positions, i, t.geometryMayLag);
  return {
    kind: "commit",
    next: h,
    proposals: u,
    identityOf: p => (h.modelsById.get(p) ?? t.modelsById.get(p))?.identity,
    measuredRowsToReobserve: s === void 0 && !o ? [] : xJ_(t, h, e.registeredRowIds, o)
  };
}
function xJ_(e, t, n, i) {
  const r = [];
  for (const s of n) {
    const o = t.positions.indexOf(s);
    if (o === void 0) continue;
    const a = t.models[o],
      c = e.modelsById.get(s);
    a?.rowId === s && c !== void 0 && (i || a.revision > c.revision) && a.parts.some(l => l.kind === "measured") && r.push({
      rowId: s,
      index: o
    });
  }
  return r.sort((s, o) => s.index - o.index).map(s => s.rowId);
}
function xfp(e, t) {
  const n = RZt(t.rows, e.config.gapPx),
    i = gQ_(n, s => {
      const o = t.rows[s];
      if (o === void 0) throw new RangeError(`missing geometry row at index ${s}`);
      return o.rowId;
    }, {
      scrollTopPx: t.viewport.scrollTopPx,
      viewportHeightPx: t.viewport.viewportHeightPx,
      viewportMode: t.viewport.mode,
      overscanRows: e.overscanRows,
      overscanPx: e.overscanPx,
      forcedIndices: e.forcedRowIds.flatMap(s => {
        const o = t.indexOf(s);
        return o === void 0 ? [] : [o];
      }),
      sticky: e.sticky
    }),
    r = i.rows.map(s => {
      const o = e.modelsById.get(s.rowId);
      if (o === void 0) throw new RangeError(`missing virtual row model for "${s.rowId}"`);
      return {
        ...s,
        model: o
      };
    });
  return {
    geometry: t,
    window: i,
    rows: r,
    totalSizePx: i.totalSizePx
  };
}
function AJ_(e, t) {
  const n = $hr({
      prev: e.sourceRows,
      next: t
    }),
    {
      at: i,
      removedCount: r,
      insertedCount: s
    } = n,
    o = e.models.slice(i, i + r),
    a = new Map(o.map(h => [h.rowId, h])),
    c = t.slice(i, i + s);
  Mfp(c, a, e.modelsById), NJ_(a, c);
  const l = c.map(h => {
      const p = a.get(h.rowId);
      return p?.revision === h.revision ? p : h;
    }),
    u = [...e.models.slice(0, i), ...l, ...e.models.slice(i + r)];
  return {
    splice: n,
    models: u,
    positions: ggp(e.positions, n, {
      prev: e.models,
      next: u
    }),
    structureChanged: r !== s || l.some((h, p) => h.rowId !== o[p]?.rowId || h.kind !== o[p]?.kind),
    modelChanged: r !== s || l.some((h, p) => h !== o[p])
  };
}
function Afp(e, t, n, i) {
  return {
    sourceRows: n.rows,
    geometryMayLag: i,
    models: e,
    positions: t,
    modelsById: RJ_(e, t),
    config: n.config,
    overscanRows: n.overscanRows,
    overscanPx: n.overscanPx,
    isGenerating: n.isGenerating,
    forcedRowIds: n.forcedRowIds ?? [],
    sticky: n.sticky
  };
}
function RJ_(e, t) {
  const n = i => {
    const r = t.indexOf(i),
      s = r === void 0 ? void 0 : e[r];
    return s?.rowId === i ? s : void 0;
  };
  return {
    get: n,
    has: i => n(i) !== void 0
  };
}
function MJ_(e, t, n, i, r) {
  const s = Math.min(n.length, i.length);
  let o = 0;
  for (; o < s && n[o]?.rowId === i[o]?.rowId && n[o]?.kind === i[o]?.kind;) o++;
  const a = n[o];
  if (a === void 0) return r;
  const c = e.offsetOf(a.rowId);
  return c !== void 0 && c >= t ? r : "structure-change";
}
function DJ_(e) {
  const {
      geometry: t,
      current: n,
      options: i,
      nextModels: r,
      reconciled: s
    } = e,
    o = [];
  if (e.epochChanged && o.push({
    kind: "epoch-change",
    next: i.epoch
  }), s?.structureChanged === !0) return o.push({
    kind: "rows-replaced",
    cause: MJ_(t, e.viewportTopPx, n.models, s.models, i.revisionCause),
    epochId: i.epoch.id,
    rows: PJ_(t, n, r, s.splice, i.epoch.id)
  }), o;
  const a = s === void 0 || e.epochChanged || n.geometryMayLag,
    c = a ? 0 : s.splice.at,
    l = a ? r.length : s.splice.at + s.splice.insertedCount;
  for (let u = c; u < l; u++) {
    const h = r[u],
      p = t.rows[u];
    h === void 0 || p === void 0 || !e.epochChanged && h.revision === p.revision || o.push({
      kind: "content-revision",
      rowId: h.rowId,
      revision: h.revision,
      epochId: i.epoch.id,
      cause: i.revisionCause,
      parts: h.parts,
      presentation: h.presentation,
      gapAfterPx: h.gapAfterPx
    });
  }
  return o;
}
function PJ_(e, t, n, i, r) {
  const s = !t.geometryMayLag && e.rows.length === t.models.length,
    o = [],
    a = c => {
      const l = t.models[c];
      l !== void 0 && o.push(Rfp(e, l, r, s ? e.rows[c] : void 0));
    };
  for (let c = 0; c < i.at; c++) a(c);
  for (let c = i.at; c < i.at + i.insertedCount; c++) {
    const l = n[c];
    l !== void 0 && o.push(Rfp(e, l, r));
  }
  for (let c = i.at + i.removedCount; c < t.models.length; c++) a(c);
  return o;
}
function Rfp(e, t, n, i) {
  const r = i?.rowId === t.rowId ? i : LJ_(e, t.rowId);
  return r === void 0 || r.revision !== t.revision || r.epochId !== n ? Dfp(t) : r;
}
function LJ_(e, t) {
  const n = e.indexOf(t);
  return n === void 0 ? void 0 : e.rows[n];
}
function Mfp(e, t, n) {
  const i = new Set();
  for (const r of e) {
    if (i.has(r.rowId) || n?.has(r.rowId) === !0 && !t?.has(r.rowId)) throw new RangeError(`duplicate virtual rowId "${r.rowId}"`);
    if (i.add(r.rowId), t?.get(r.rowId)?.revision === r.revision) continue;
    Z7o(r.parts, r.rowId);
    const s = r.parts.filter(o => o.kind === "measured").length;
    if (s > 1) throw new RangeError(`row "${r.rowId}" has ${s} measured parts; one row observer cannot disambiguate them`);
  }
}
function NJ_(e, t) {
  for (const n of t) {
    const i = e.get(n.rowId);
    if (i !== void 0 && n.revision < i.revision) throw new RangeError(`row "${n.rowId}" revision moved backward from ${i.revision} to ${n.revision}`);
    if (i !== void 0 && n.kind !== i.kind && n.revision === i.revision) throw new RangeError(`row "${n.rowId}" changed kind without advancing revision ${n.revision}`);
    if (i !== void 0 && n.gapAfterPx !== i.gapAfterPx && n.revision === i.revision) throw new RangeError(`row "${n.rowId}" changed gapAfterPx without advancing revision ${n.revision}`);
  }
}
function Dfp(e) {
  return {
    rowId: e.rowId,
    kind: e.kind,
    revision: e.revision,
    parts: e.parts,
    presentation: e.presentation,
    gapAfterPx: e.gapAfterPx
  };
}
function OJ_(e, t) {
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function Pfp(e, t) {
  return e.length === t.length && e.every((n, i) => n === t[i]);
}
function FJ_(e, t) {
  return e === void 0 || t === void 0 ? e === t : e.kind !== t.kind ? !1 : e.kind === "active" && t.kind === "active" ? e.rowId === t.rowId : e.kind === "candidates" && t.kind === "candidates" ? Pfp(e.rowIds, t.rowIds) && e.activationEpsilonPx === t.activationEpsilonPx && e.allowBottomPinnedStickySlack === t.allowBottomPinnedStickySlack : !1;
}