var $Ug,
  y70 = L({
    "scroll-path.ts"() {
      "use strict";

      E(), EAt(), BUg(), $Ug = class {
        constructor(t, e) {
          this.environment = t, this.seenSurface = !1, this.readingScroll = !1, this.endingScroll = !1, this.observesVisibility = v70(e);
          const n = _70(e);
          this.scheduleScrollIdle = n ? jUg(t) : t.scheduleDeadline, this.scheduleHeldReplay = n ? jUg(t) : t.scheduleDeadline, this.batch = b70(e) ? t.layoutBatch ?? FUg(t.requestFrame) : void 0;
        }
        hasBox(t) {
          if (t === null) return !0;
          if (!this.observesVisibility) return UUg(t);
          const e = this.box?.element === t ? this.box.boxed : void 0;
          if (e === !1 || e === !0 && t.clientHeight > 0) return e;
          const n = UUg(t);
          return this.box = {
            element: t,
            boxed: n
          }, this.seenSurface = !0, n;
        }
        resizedLater({
          scrollTopPx: t,
          viewportHeightPx: e
        }, n) {
          return this.readingScroll && e !== n.geometry.viewport.viewportHeightPx && n.totalSizePx - t - e > AR;
        }
        forgetSurface() {
          this.box = void 0;
        }
        get unseen() {
          return this.observesVisibility && !this.seenSurface;
        }
        beforeFirstLook(t, e) {
          return this.observesVisibility && t !== null && !this.seenSurface ? e.geometry.viewport : void 0;
        }
        observeSurface(t, e) {
          return !this.observesVisibility || t === null ? !1 : (this.box = {
            element: t,
            boxed: e > 0
          }, this.seenSurface = !0, e > 0);
        }
        deferScroll(t) {
          const e = this.batch;
          return e === void 0 || this.readingScroll ? !1 : (this.cancelQueuedScrollEnd?.(), this.cancelQueuedScrollEnd = void 0, this.queuedScroll === void 0 && (this.queuedScroll = t, e.read(() => this.observeQueuedScroll())), !0);
        }
        flushScroll() {
          this.observeQueuedScroll(), this.commitQueuedScroll();
        }
        observeQueuedScroll() {
          const t = this.queuedScroll;
          if (t !== void 0) {
            this.queuedScroll = void 0, this.readingScroll = !0;
            try {
              t();
            } finally {
              this.readingScroll = !1;
            }
          }
        }
        commitQueuedScroll() {
          const t = this.queuedCommit;
          t !== void 0 && (this.queuedCommit = void 0, t());
        }
        deferScrollEnd(t) {
          const e = this.batch;
          return e === void 0 || this.endingScroll ? !1 : (this.cancelQueuedScrollEnd ??= e.write(() => {
            this.cancelQueuedScrollEnd = void 0, this.flushScroll(), this.endingScroll = !0;
            try {
              t();
            } finally {
              this.endingScroll = !1;
            }
          }), !0);
        }
        cancelScroll() {
          this.queuedScroll = void 0, this.queuedCommit = void 0, this.cancelQueuedScrollEnd?.(), this.cancelQueuedScrollEnd = void 0;
        }
        commitScroll(t) {
          const e = this.batch;
          if (e === void 0 || !this.readingScroll) {
            t();
            return;
          }
          this.queuedCommit = t, e.write(() => this.commitQueuedScroll());
        }
        requestFrame(t) {
          return this.batch === void 0 ? this.environment.requestFrame(t) : this.batch.write(e => {
            this.flushScroll(), t(e);
          });
        }
      };
    }
  });
function S70(t) {
  return qUg(t.rows), WUg(t.rows, tCs(t.rows), t, !1);
}
function k70(t) {
  return t.models.map(zUg);
}
function w70(t, e) {
  const n = e.held.some(i => i.proposal.kind === "content-revision" || i.proposal.kind === "rows-replaced");
  return n === t.geometryMayLag ? t : {
    ...t,
    geometryMayLag: n
  };
}
function C70(t) {
  const {
      current: e,
      geometry: n,
      options: i
    } = t,
    r = t.viewportTopPx ?? n.viewport.scrollTopPx,
    s = D70(e.sourceRows, i.rows) ? void 0 : E70(e, i.rows);
  if (i.config.gapPx !== e.config.gapPx) throw new RangeError("VirtualPlaneConfig.gapPx is immutable for a plane; create a new plane for a different gap");
  const o = i.epoch.id !== n.epoch.id,
    a = s?.models ?? e.models,
    l = i.overscanRows !== e.overscanRows || i.overscanPx !== e.overscanPx || !VUg(i.forcedRowIds ?? [], e.forcedRowIds) || !N70(i.sticky, e.sticky),
    c = i.isGenerating !== e.isGenerating || i.config.nearBottomThresholdPx !== e.config.nearBottomThresholdPx || i.config.userInputWindowMs !== e.config.userInputWindowMs || i.config.driftTolerancePx !== e.config.driftTolerancePx || i.config.releaseHeldShrinkAtCommittedBox !== e.config.releaseHeldShrinkAtCommittedBox || i.config.releaseHeldShrinkAtBottom !== e.config.releaseHeldShrinkAtBottom || i.config.anchorFollowsReader !== e.config.anchorFollowsReader || i.config.anchorLeftAboveFallsToRowInView !== e.config.anchorLeftAboveFallsToRowInView || i.config.observePendingReaderScroll !== e.config.observePendingReaderScroll || i.config.anchorFallsToSurvivingRow !== e.config.anchorFallsToSurvivingRow || i.config.anchorFallsToSurvivingRowInView !== e.config.anchorFallsToSurvivingRowInView || i.config.anchorKeepsStructuralShiftWhileScrolling !== e.config.anchorKeepsStructuralShiftWhileScrolling || i.config.sampleObservedHeights !== e.config.sampleObservedHeights || i.config.reuseScrollTopShadow !== e.config.reuseScrollTopShadow,
    u = s === void 0 && !o && !e.geometryMayLag ? [] : A70({
      geometry: n,
      viewportTopPx: r,
      current: e,
      options: i,
      nextModels: a,
      epochChanged: o,
      reconciled: s
    });
  if (u.length === 0 && s?.modelChanged !== !0 && !l && !c) return {
    kind: "unchanged"
  };
  const d = WUg(a, s?.positions ?? e.positions, i, e.geometryMayLag);
  return {
    kind: "commit",
    next: d,
    proposals: u,
    identityOf: h => (d.modelsById.get(h) ?? e.modelsById.get(h))?.identity,
    measuredRowsToReobserve: s === void 0 && !o ? [] : T70(e, d, t.registeredRowIds, o)
  };
}
function T70(t, e, n, i) {
  const r = [];
  for (const s of n) {
    const o = e.positions.indexOf(s);
    if (o === void 0) continue;
    const a = e.models[o],
      l = t.modelsById.get(s);
    a?.rowId === s && l !== void 0 && (i || a.revision > l.revision) && a.parts.some(c => c.kind === "measured") && r.push({
      rowId: s,
      index: o
    });
  }
  return r.sort((s, o) => s.index - o.index).map(s => s.rowId);
}
function HUg(t, e) {
  const n = wNn(e.rows, t.config.gapPx),
    i = pB0(n, s => {
      const o = e.rows[s];
      if (o === void 0) throw new RangeError(`missing geometry row at index ${s}`);
      return o.rowId;
    }, {
      scrollTopPx: e.viewport.scrollTopPx,
      viewportHeightPx: e.viewport.viewportHeightPx,
      viewportMode: e.viewport.mode,
      overscanRows: t.overscanRows,
      overscanPx: t.overscanPx,
      forcedIndices: t.forcedRowIds.flatMap(s => {
        const o = e.indexOf(s);
        return o === void 0 ? [] : [o];
      }),
      sticky: t.sticky
    }),
    r = i.rows.map(s => {
      const o = t.modelsById.get(s.rowId);
      if (o === void 0) throw new RangeError(`missing virtual row model for "${s.rowId}"`);
      return {
        ...s,
        model: o
      };
    });
  return {
    geometry: e,
    window: i,
    rows: r,
    totalSizePx: i.totalSizePx
  };
}
function E70(t, e) {
  const n = eCs({
      prev: t.sourceRows,
      next: e
    }),
    {
      at: i,
      removedCount: r,
      insertedCount: s
    } = n,
    o = t.models.slice(i, i + r),
    a = new Map(o.map(d => [d.rowId, d])),
    l = e.slice(i, i + s);
  qUg(l, a, t.modelsById), M70(a, l);
  const c = l.map(d => {
      const h = a.get(d.rowId);
      return h?.revision === d.revision ? h : d;
    }),
    u = [...t.models.slice(0, i), ...c, ...t.models.slice(i + r)];
  return {
    splice: n,
    models: u,
    positions: x8g(t.positions, n, {
      prev: t.models,
      next: u
    }),
    structureChanged: r !== s || c.some((d, h) => d.rowId !== o[h]?.rowId || d.kind !== o[h]?.kind),
    modelChanged: r !== s || c.some((d, h) => d !== o[h])
  };
}
function WUg(t, e, n, i) {
  return {
    sourceRows: n.rows,
    geometryMayLag: i,
    models: t,
    positions: e,
    modelsById: I70(t, e),
    config: n.config,
    overscanRows: n.overscanRows,
    overscanPx: n.overscanPx,
    isGenerating: n.isGenerating,
    forcedRowIds: n.forcedRowIds ?? [],
    sticky: n.sticky
  };
}
function I70(t, e) {
  const n = i => {
    const r = e.indexOf(i),
      s = r === void 0 ? void 0 : t[r];
    return s?.rowId === i ? s : void 0;
  };
  return {
    get: n,
    has: i => n(i) !== void 0
  };
}
function x70(t, e, n, i, r) {
  const s = Math.min(n.length, i.length);
  let o = 0;
  for (; o < s && n[o]?.rowId === i[o]?.rowId && n[o]?.kind === i[o]?.kind;) o++;
  const a = n[o];
  if (a === void 0) return r;
  const l = t.offsetOf(a.rowId);
  return l !== void 0 && l >= e ? r : "structure-change";
}
function A70(t) {
  const {
      geometry: e,
      current: n,
      options: i,
      nextModels: r,
      reconciled: s
    } = t,
    o = [];
  if (t.epochChanged && o.push({
    kind: "epoch-change",
    next: i.epoch
  }), s?.structureChanged === !0) return o.push({
    kind: "rows-replaced",
    cause: x70(e, t.viewportTopPx, n.models, s.models, i.revisionCause),
    epochId: i.epoch.id,
    rows: R70(e, n, r, s.splice, i.epoch.id)
  }), o;
  const a = s === void 0 || t.epochChanged || n.geometryMayLag,
    l = a ? 0 : s.splice.at,
    c = a ? r.length : s.splice.at + s.splice.insertedCount;
  for (let u = l; u < c; u++) {
    const d = r[u],
      h = e.rows[u];
    d === void 0 || h === void 0 || !t.epochChanged && d.revision === h.revision || o.push({
      kind: "content-revision",
      rowId: d.rowId,
      revision: d.revision,
      epochId: i.epoch.id,
      cause: i.revisionCause,
      parts: d.parts,
      presentation: d.presentation,
      gapAfterPx: d.gapAfterPx
    });
  }
  return o;
}
function R70(t, e, n, i, r) {
  const s = !e.geometryMayLag && t.rows.length === e.models.length,
    o = [],
    a = l => {
      const c = e.models[l];
      c !== void 0 && o.push(GUg(t, c, r, s ? t.rows[l] : void 0));
    };
  for (let l = 0; l < i.at; l++) a(l);
  for (let l = i.at; l < i.at + i.insertedCount; l++) {
    const c = n[l];
    c !== void 0 && o.push(GUg(t, c, r));
  }
  for (let l = i.at + i.removedCount; l < e.models.length; l++) a(l);
  return o;
}
function GUg(t, e, n, i) {
  const r = i?.rowId === e.rowId ? i : P70(t, e.rowId);
  return r === void 0 || r.revision !== e.revision || r.epochId !== n ? zUg(e) : r;
}
function P70(t, e) {
  const n = t.indexOf(e);
  return n === void 0 ? void 0 : t.rows[n];
}
function qUg(t, e, n) {
  const i = new Set();
  for (const r of t) {
    if (i.has(r.rowId) || n?.has(r.rowId) === !0 && !e?.has(r.rowId)) throw new RangeError(`duplicate virtual rowId "${r.rowId}"`);
    if (i.add(r.rowId), e?.get(r.rowId)?.revision === r.revision) continue;
    t9l(r.parts, r.rowId);
    const s = r.parts.filter(o => o.kind === "measured").length;
    if (s > 1) throw new RangeError(`row "${r.rowId}" has ${s} measured parts; one row observer cannot disambiguate them`);
  }
}
function M70(t, e) {
  for (const n of e) {
    const i = t.get(n.rowId);
    if (i !== void 0 && n.revision < i.revision) throw new RangeError(`row "${n.rowId}" revision moved backward from ${i.revision} to ${n.revision}`);
    if (i !== void 0 && n.kind !== i.kind && n.revision === i.revision) throw new RangeError(`row "${n.rowId}" changed kind without advancing revision ${n.revision}`);
    if (i !== void 0 && n.gapAfterPx !== i.gapAfterPx && n.revision === i.revision) throw new RangeError(`row "${n.rowId}" changed gapAfterPx without advancing revision ${n.revision}`);
  }
}
function zUg(t) {
  return {
    rowId: t.rowId,
    kind: t.kind,
    revision: t.revision,
    parts: t.parts,
    presentation: t.presentation,
    gapAfterPx: t.gapAfterPx
  };
}
function D70(t, e) {
  if (t === e) return !0;
  if (t.length !== e.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function VUg(t, e) {
  return t.length === e.length && t.every((n, i) => n === e[i]);
}
function N70(t, e) {
  return t === void 0 || e === void 0 ? t === e : t.kind !== e.kind ? !1 : t.kind === "active" && e.kind === "active" ? t.rowId === e.rowId : t.kind === "candidates" && e.kind === "candidates" ? VUg(t.rowIds, e.rowIds) && t.activationEpsilonPx === e.activationEpsilonPx && t.allowBottomPinnedStickySlack === e.allowBottomPinnedStickySlack : !1;
}