function tQ0(t) {
  const e = t.config ?? vjl,
    [n, i] = gjl(0),
    [r, s] = gjl(0),
    o = jZt(void 0),
    a = jZt(void 0),
    l = jZt(new Map()),
    c = jZt(new Set()),
    u = jZt(!1),
    [d, h] = gjl(0),
    p = jZt(t.plane.geometry.viewport.scrollTopPx);
  BEs(() => (u.current = !1, () => {
    u.current = !0, o.current = void 0, a.current !== void 0 && (clearTimeout(a.current), a.current = void 0), c.current.clear(), l.current.clear();
  }), [t.source]);
  const f = QX0(g => {
    let _ = !1;
    for (const b of t.source.getRowRequiredBubbleIds(g)) l.current.delete(b) && (_ = !0), c.current.has(b) || (c.current.add(b), _ = !0);
    _ && h(b => b + 1);
  }, [t.source]);
  return BEs(() => {
    if (o.current !== void 0 || a.current !== void 0) return;
    const g = t.plane.geometry,
      _ = p.current,
      b = g.viewport.scrollTopPx;
    p.current = b;
    const y = Math.sign(b - _),
      S = VX0({
        viewportTop: b,
        viewportHeight: g.viewport.viewportHeightPx,
        scrollDirection: y,
        rows: iQ0(t.source, t.rows, t.plane)
      }),
      k = nXg(t.rows, t.activeStickyRowId),
      w = Math.max(0, Math.floor(e.maxAutomaticAttempts)),
      I = rQ0([...k, ...t.source.getAlwaysRetainedBubbleIds(), ...S, ...c.current]).filter(M => {
        const N = t.source.getBubblePrefetchState(M);
        return N.kind === "loaded" ? (l.current.delete(M), c.current.delete(M), !1) : OEs(N) ? (l.current.get(M) ?? 0) < w : (c.current.delete(M), !1);
      }).slice(0, Math.max(1, e.loadChunkSize));
    if (I.length === 0) return;
    const A = t.source.loadBubbles(I);
    o.current = A;
    const P = () => {
      a.current = setTimeout(() => {
        a.current = void 0, u.current || s(M => M + 1);
      }, Math.max(1, e.retryDelayMs));
    };
    A.then(() => {
      if (u.current || o.current !== A) return;
      o.current = void 0;
      let M = !1;
      for (const N of I) {
        const O = t.source.getBubblePrefetchState(N);
        if (O.kind === "loaded") {
          l.current.delete(N), c.current.delete(N);
          continue;
        }
        l.current.set(N, (l.current.get(N) ?? 0) + 1), M = !0, OEs(O) || c.current.delete(N);
      }
      M && P(), i(N => N + 1);
    }, () => {
      if (!(u.current || o.current !== A)) {
        o.current = void 0;
        for (const M of I) l.current.set(M, (l.current.get(M) ?? 0) + 1);
        P();
      }
    });
  }, [e.loadChunkSize, e.maxAutomaticAttempts, e.retryDelayMs, t.activeStickyRowId, t.plane.geometry.commitId, t.rows, t.source, n, d, r]), {
    completedLoadCount: n,
    requestRow: f
  };
}
function nQ0(t) {
  const e = t.config ?? vjl,
    n = jZt(void 0);
  BEs(() => {
    n.current = void 0;
  }, [t.source]), BEs(() => {
    const i = t.scrollElement,
      r = i === null ? void 0 : Qr(i);
    if (!t.enabled || i === null || r === null || r === void 0) return;
    const s = r.setTimeout(() => {
      if (!i.isConnected) return;
      const o = t.plane.geometry,
        a = t.plane.window,
        l = a.firstIndex < 0 || a.lastIndex < 0 ? void 0 : {
          firstIndex: a.firstIndex,
          lastIndex: a.lastIndex
        },
        c = ZX0({
          followSuspended: t.followSuspended,
          isPinnedToBottom: o.viewport.mode.kind === "pinned-bottom",
          scrollTop: o.viewport.scrollTopPx,
          totalHeight: o.totalSizePx,
          viewportHeight: o.viewport.viewportHeightPx
        }),
        u = YX0({
          rows: t.rows,
          viewportRange: l,
          mountedRowIndexes: t.plane.rows.map(h => h.index),
          retainTail: c,
          alwaysRetainedBubbleIds: [...t.source.getAlwaysRetainedBubbleIds(), ...nXg(t.rows, t.activeStickyRowId)],
          getRequiredBubbleIds: h => h.requiredBubbleIds
        }),
        d = eQ0({
          candidateBubbleIds: JX0({
            source: t.source,
            retainedBubbleIds: u
          }),
          scrollTopPx: o.viewport.scrollTopPx,
          memory: n.current
        });
      n.current = d.memory, d.evictableBubbleIds.length > 0 && t.source.evictBubbles([...d.evictableBubbleIds]);
    }, e.evictionDelayMs);
    return () => {
      r.clearTimeout(s);
    };
  }, [e.evictionDelayMs, t.activeStickyRowId, t.completedLoadCount, t.enabled, t.followSuspended, t.plane.geometry.commitId, t.plane.window.firstIndex, t.plane.window.lastIndex, t.rows, t.scrollElement, t.source]);
}
function iQ0(t, e, n) {
  const i = [];
  for (let r = 0; r < n.geometry.rows.length; r++) {
    const s = n.geometry.rows[r],
      o = e[r];
    if (s === void 0 || o?.rowId !== s.rowId) continue;
    const a = n.geometry.offsetOf(s.rowId);
    a !== void 0 && i.push({
      index: r,
      start: a,
      end: a + s.heightPx,
      bubbles: o.requiredBubbleIds.map(l => t.getBubblePrefetchState(l))
    });
  }
  return i;
}
function rQ0(t) {
  return [...new Set(t)];
}
var vjl,
  iXg,
  sQ0 = L({
    "composerReactBubbleLifecycle.react.js"() {
      "use strict";

      E(), qn(), UEt(), KX0(), tXg(), vjl = {
        loadChunkSize: QYg,
        evictionDelayMs: fjl,
        retryDelayMs: 250,
        maxAutomaticAttempts: 3
      }, iXg = 2;
    }
  });
import { memo as rXg, useCallback as TBe, useContext as oQ0, useEffect as $Zt, useImperativeHandle as aQ0, useLayoutEffect as MLn, useMemo as zTe, useRef as UEs, useState as DLn, useSyncExternalStore as sXg } from "./react-runtime/react/esm-index-production.js";
import { jsx as rce, jsxs as oXg } from "./react-runtime/react/esm-jsx-runtime-production.js";
function lQ0(t) {
  return Lvp(t.flatMap(e => e.content.kind === "transcript" ? [e.content.row] : []));
}
function cQ0(t) {
  const {
      source: e,
      uiContextMenuServices: n
    } = t,
    i = TBe(r => n === void 0 ? [] : LEs({
      kind: "image",
      src: r.src,
      alt: r.alt
    }, n), [n]);
  return rce(qq0, {
    imageMenu: i,
    children: rce(uQ0, {
      ...t
    })
  }, e.sourceId);
}
function uQ0(t) {
  const {
      source: e,
      epoch: n,
      initialRevealIntent: i,
      initialViewport: r,
      conversationContext: s,
      toolApprovalContext: o,
      openExternalFileProtection: a,
      uiContextMenuServices: l,
      turnFeedback: c,
      responseComparisonByRowId: u,
      localImages: d,
      renderHostRow: h,
      renderHostCard: p,
      renderTranscriptRowOverride: f,
      streamInEnter: g,
      stickyEnabled: _ = !0,
      followState: b,
      onInteractionSnapshot: y,
      onInitialVisibleContentReady: S,
      onVisibleContentDisturbance: k,
      onScrollElementChange: w,
      onHoveredPairIndexChange: T,
      onPlaneContentElementChange: I,
      onContentShellElementChange: A,
      onNativeScroll: P,
      onCommittedRowHeights: M,
      overscanRows: N = r6i,
      userInputWindowMs: O = VIa,
      disclosureSettleDelayMs: U = h9l,
      scrollRestore: j,
      revealSettleConfig: $,
      revealFallbackMs: H,
      bubbleLifecycleConfig: W,
      className: z,
      style: K,
      contentStyle: G,
      trailingSidecarHost: Y,
      handleRef: Q
    } = t,
    X = sXg(e.subscribeRows, e.getRowsSnapshot, e.getRowsSnapshot),
    ee = zTe(() => new Map(X.rows.map(Ne => [Ne.rowId, Ne])), [X.rows]),
    te = zTe(() => ({
      nearBottomThresholdPx: P8l,
      userInputWindowMs: O,
      driftTolerancePx: qUr,
      gapPx: Wie(xZt),
      anchorFallsToSurvivingRow: !0,
      releaseHeldShrinkAtCommittedBox: !0,
      anchorFollowsReader: !0
    }), [O]),
    ie = zTe(() => Yz0(X.rows), [X.rows]),
    [re] = DLn(() => BX0({
      rows: X.rows,
      initialViewport: r,
      scrollRestore: j,
      gapPx: xZt
    })),
    se = zTe(() => _ ? X.rows.filter(Ne => Ne.stickyEligible).map(Ne => Jle(Ne.rowId)) : [], [X.rows, _]),
    [oe, le] = DLn(!1),
    ce = zTe(() => lQ0(X.rows), [X.rows]),
    ae = UEs(e);
  MLn(() => {
    ae.current = e;
  });
  const de = zTe(() => ({
      mint: (Ne, tt) => {
        ae.current.invalidateRowGeometry(Ne, tt === "local-growth" ? "async-media-resolved" : "disclosure-toggle");
      },
      readLiveRevisions: () => new Map(ae.current.getRowsSnapshot().rows.map(Ne => [Ne.rowId, Ne.revision])),
      disclosureSettleDelayMs: U
    }), [U]),
    ue = oQ0(E8l),
    pe = JUg({
      rows: ie,
      epoch: n,
      initialViewport: re.initialViewport,
      config: te,
      overscanRows: N,
      overscanPx: Pzg,
      isGenerating: X.isGenerating,
      revisionCause: X.revisionCause,
      followState: b,
      streamingFollowEligible: X.isGenerating && oe && !ce.endsInSteerBubble,
      surfaceHidden: ue,
      sticky: {
        kind: "candidates",
        rowIds: se,
        activationEpsilonPx: KIa,
        allowBottomPinnedStickySlack: !1
      }
    }, de),
    {
      rowRef: me,
      rowRefs: fe,
      scrollElementRef: be,
      planeElementRef: ge
    } = pe,
    [_e, Ee] = DLn(null),
    ye = TBe(Ne => {
      be(Ne), Ee(Ne), w?.(Ne);
    }, [be, w]),
    Te = pe.window.stickyOverlay === void 0 ? void 0 : {
      rowId: String(pe.window.stickyOverlay.rowId)
    },
    Ce = tQ0({
      source: e,
      rows: X.rows,
      plane: pe,
      activeStickyRowId: Te?.rowId,
      config: W
    }),
    De = Ce.requestRow,
    Re = UX0({
      source: e,
      headerStatus: X.status,
      initialRevealIntent: i,
      rows: X.rows,
      plane: pe,
      scrollElement: _e,
      scrollRestore: j,
      session: re,
      settleConfig: $,
      fallbackMs: H,
      onInitialVisibleContentReady: S,
      onVisibleContentDisturbance: k
    });
  nQ0({
    enabled: Re,
    source: e,
    rows: X.rows,
    plane: pe,
    activeStickyRowId: Te?.rowId,
    scrollElement: _e,
    followSuspended: b?.kind === "suspended",
    completedLoadCount: Ce.completedLoadCount,
    config: W
  }), $Zt(() => {
    le(Re);
  }, [Re]), $Zt(() => {
    if (y === void 0) return;
    const Ne = pe.geometry.viewport,
      ot = pe.getInteractionState().bottomPin.kind === "pinned";
    let gt = Te?.rowId;
    if (gt === void 0) {
      let pt;
      for (const mt of pe.rows) mt.topPx + mt.heightPx > Ne.scrollTopPx && (pt === void 0 || mt.topPx < pt.topPx) && (pt = mt);
      gt = pt === void 0 ? void 0 : String(pt.model.rowId);
    }
    y({
      isAtBottom: ot || Vus({
        scrollTop: Ne.scrollTopPx,
        totalHeight: pe.totalSizePx,
        viewportHeight: Ne.viewportHeightPx
      }),
      hasVerticalOverflow: pe.totalSizePx > Ne.viewportHeightPx,
      isPinnedToBottom: ot,
      scrollTopPx: Ne.scrollTopPx,
      totalSizePx: pe.totalSizePx,
      viewportHeightPx: Ne.viewportHeightPx,
      activeStickyRowId: Te?.rowId,
      currentRowId: gt
    });
  }, [Te?.rowId, y, pe]), MLn(() => {
    const Ne = pe.rows.map(ot => ({
        rowId: String(ot.model.rowId),
        heightPx: ot.heightPx
      })),
      tt = new Set(pe.geometry.rows.flatMap(ot => ot.parts.some(gt => gt.kind === "measured" && (gt.policy.kind === "settled-corrected" || gt.policy.observation.kind === "observed")) ? [String(ot.rowId)] : []));
    e.noteCommittedRowHeights(Ne, tt), M?.(Ne.filter(ot => tt.has(ot.rowId)));
  }, [e, M, pe.geometry.rows, pe.rows]);
  const Me = UEs(pe);
  MLn(() => {
    Me.current = pe;
  }), $Zt(() => {
    if (_e !== null) return PX0(_e, Ne => Me.current.writeUserInputProxyOffset(Ne));
  }, [_e]);
  const [Fe, we] = DLn(void 0),
    $e = TBe(Ne => {
      if (Me.current.getInteractionState().isScrolling) {
        we(void 0);
        return;
      }
      const tt = Ne.currentTarget;
      we(Xq0({
        target: Ne.target,
        clientY: Ne.clientY,
        container: tt
      }));
    }, []),
    Le = TBe(() => {
      we(void 0);
    }, []);
  $Zt(() => {
    T?.(Fe);
  }, [Fe, T]), $Zt(() => () => {
    T?.(void 0);
  }, [T]);
  const qe = UEs({
      created: 0,
      destroyed: 0
    }),
    Ue = UEs(new Set());
  MLn(() => {
    const Ne = Ue.current,
      tt = new Set();
    for (const pt of pe.rows) tt.add(String(pt.model.rowId));
    let ot = 0;
    for (const pt of tt) Ne.has(pt) || (ot += 1);
    let gt = 0;
    for (const pt of Ne) tt.has(pt) || (gt += 1);
    (ot !== 0 || gt !== 0) && (qe.current = {
      created: qe.current.created + ot,
      destroyed: qe.current.destroyed + gt
    }), Ue.current = tt;
  }, [pe.rows]);
  const Pe = TBe(Ne => {
      Me.current.preserveAnchor(Jle(Ne));
    }, []),
    Oe = TBe(Ne => {
      Me.current.preserveAnchor(Jle(Ne)), Me.current.notifyDisclosureGesture(Ne);
    }, []),
    Je = zTe(() => ({
      source: e,
      lifecycle: L8l()
    }), [e]),
    it = zTe(() => ({
      source: e,
      lifecycle: L8l()
    }), [e]),
    [rt, Ke] = DLn(() => ({
      session: Je,
      rowIds: HZt
    })),
    nt = rt.session === Je ? rt.rowIds : HZt,
    [ze, ct] = DLn(() => ({
      session: it,
      rowIds: HZt
    })),
    ht = ze.session === it ? ze.rowIds : HZt;
  MLn(() => () => {
    Je.lifecycle.invalidate(), it.lifecycle.invalidate();
  }, [Je, it]);
  const xe = zTe(() => ({
      isOpen: Ne => e.isRowExpanded(Ne.rowId),
      isLoading: Ne => ht.has(Ne.rowId),
      onOpenChange: (Ne, tt) => {
        if (tt && it.lifecycle.isInFlight(Ne.rowId)) return;
        const ot = tt ? e.collectHeaderIdsNeedingStructureBackfill(Ne.sourceIds) : [];
        O8l({
          lifecycle: it.lifecycle,
          rowId: Ne.rowId,
          open: tt,
          sourceIds: ot,
          load: gt => e.backfillHeaderStructure(gt),
          setLoading: gt => {
            ct(pt => {
              const mt = pt.session === it ? pt.rowIds : HZt,
                bt = new Set(mt);
              return gt ? bt.add(Ne.rowId) : bt.delete(Ne.rowId), {
                session: it,
                rowIds: bt
              };
            });
          },
          beforeCommit: () => {
            Oe(Ne.rowId);
          },
          commit: () => {
            e.setRowExpanded(Ne.rowId, tt);
          },
          commitOnLoadFailure: !1
        });
      },
      childrenVirtualized: !0,
      hasRenderableChildren: Ne => Ne.rows.some(tt => {
        const ot = e.getRowContent(tt.rowId);
        return ot !== void 0 && tz0(ot);
      })
    }), [e, ht, it, Oe]),
    lt = zTe(() => ({
      isOpen: Ne => e.isRowExpanded(Ne.rowId),
      onOpenChange: (Ne, tt) => {
        e.setRowExpanded(Ne.rowId, tt), tt && Ne.sourceIds.length > 0 && e.loadBubbles(Ne.sourceIds).then(() => {
          e.invalidateRowGeometry(Ne.rowId, "hydration");
        }, () => {});
      }
    }), [e]),
    He = zTe(() => ({
      isOpen: Ne => e.isRowExpanded(Ne.rowId),
      isLoading: Ne => nt.has(Ne.rowId),
      onOpenChange: (Ne, tt, ot) => {
        O8l({
          lifecycle: Je.lifecycle,
          rowId: Ne.rowId,
          open: tt,
          sourceIds: Ne.sourceIds,
          load: gt => e.loadBubbles(gt),
          setLoading: gt => {
            Ke(pt => {
              const mt = pt.session === Je ? pt.rowIds : HZt,
                bt = new Set(mt);
              return gt ? bt.add(Ne.rowId) : bt.delete(Ne.rowId), {
                session: Je,
                rowIds: bt
              };
            });
          },
          beforeCommit: ot,
          commit: () => {
            e.setRowExpanded(Ne.rowId, tt);
          }
        });
      }
    }), [e, nt, Je]);
  return aQ0(Q, () => ({
    scrollTo: Ne => Me.current.scrollTo(Ne.kind === "bottom" ? {
      kind: "bottom"
    } : {
      kind: "row",
      rowId: Jle(Ne.rowKey),
      edgeOffsetPx: Ne.edgeOffsetPx
    }),
    writeUserNavigationOffset: Ne => {
      Me.current.writeUserInputProxyOffset(Ne);
    },
    preserveAnchor: Ne => Me.current.preserveAnchor(Jle(Ne)),
    setBottomOverscrollPx: Ne => {
      Me.current.setBottomOverscrollPx(Ne);
    },
    requestRowLoad: De,
    setRowExpanded: (Ne, tt) => {
      Pe(Ne), e.setRowExpanded(Ne, tt);
    },
    getScrollElement: () => _e,
    isUserScrolling: () => Me.current.getInteractionState().isScrolling,
    getScrollInputCount: () => Me.current.getInteractionState().scrollInputCount,
    isRevealReady: () => Re,
    getRowChurn: () => ({
      ...qe.current,
      current: Ue.current.size
    }),
    resetRowChurn: () => {
      qe.current = {
        created: 0,
        destroyed: 0
      };
    },
    getRowPlacement: Ne => {
      const tt = Me.current,
        ot = Jle(Ne),
        gt = tt.geometry.indexOf(ot),
        pt = gt === void 0 ? void 0 : tt.geometry.rows[gt],
        mt = tt.geometry.offsetOf(ot);
      return gt === void 0 || pt === void 0 || mt === void 0 ? void 0 : {
        topPx: mt,
        heightPx: pt.heightPx,
        index: gt
      };
    },
    getViewport: () => {
      const Ne = Me.current;
      return {
        scrollTopPx: Ne.geometry.viewport.scrollTopPx,
        viewportHeightPx: Ne.geometry.viewport.viewportHeightPx,
        totalSizePx: Ne.totalSizePx
      };
    },
    getActiveStickyRowId: () => {
      const Ne = Me.current.window.stickyOverlay;
      return Ne === void 0 ? void 0 : String(Ne.rowId);
    },
    getPinTrace: () => Me.current.getDebugState().pinTrace,
    getGeometryDebug: () => {
      const Ne = Me.current,
        tt = Ne.geometry,
        ot = Ne.getDebugState();
      return {
        commitId: tt.commitId,
        totalSizePx: Ne.totalSizePx,
        scrollTopPx: tt.viewport.scrollTopPx,
        viewportHeightPx: tt.viewport.viewportHeightPx,
        viewportModeKind: tt.viewport.mode.kind,
        viewportAnchorRowId: tt.viewport.mode.kind === "anchored" ? tt.viewport.mode.rowId : void 0,
        epochId: String(tt.epoch.id),
        epochIdentityJson: I8g(tt.epoch),
        epochContentWidthPx: tt.epoch.contentWidthPx,
        heldMeasurementRowIds: ot.heldProposals.flatMap(gt => gt.proposal.kind === "measured-verification" || gt.proposal.kind === "content-revision" ? [String(gt.proposal.rowId)] : []),
        defects: ot.defects.map(gt => ({
          kind: gt.kind,
          rowId: "rowId" in gt ? String(gt.rowId) : void 0,
          detailPx: gt.kind === "prediction-miss" ? gt.deltaPx : gt.kind === "oscillation-terminated" ? gt.rejectedPx : gt.kind === "unattributed-viewport-motion" ? gt.deltaPx : void 0
        })),
        rows: tt.rows.map(gt => {
          const pt = gt.parts.find(mt => mt.kind === "measured");
          return {
            rowId: gt.rowId,
            revision: gt.revision,
            heightPx: gt.heightPx,
            gapAfterPx: gt.gapAfterPx,
            topPx: tt.offsetOf(gt.rowId) ?? 0,
            epochId: String(gt.epochId),
            measuredPolicy: pt?.policy.kind,
            measuredObserved: pt !== void 0 && (pt.policy.kind === "settled-corrected" || pt.policy.observation.kind === "observed")
          };
        })
      };
    }
  }), [e, Pe, De, Re, _e]), rce("div", {
    className: z === void 0 ? "composer-react-virtual-plane virtualized-composer-messages-scroll-container" : `composer-react-virtual-plane virtualized-composer-messages-scroll-container ${z}`,
    "data-reveal-ready": Re ? "true" : "false",
    "data-virtualization-owner": "react-plane",
    "data-cloud-conversation-start-hole": e.omitsStartAnchoredCloudStatus() ? "true" : void 0,
    onPointerLeave: Le,
    onPointerOver: $e,
    onScroll: P,
    ref: ye,
    style: {
      ...fUg,
      overflowX: "hidden",
      ...K,
      overflowAnchor: "none"
    },
    children: oXg("div", {
      className: "virtualized-composer-messages-layout",
      "data-has-sidecar": Y !== void 0 ? "true" : void 0,
      children: [rce("div", {
        className: "virtualized-composer-messages-content-shell",
        "data-react-transcript": "true",
        ref: A,
        style: G,
        children: oXg("div", {
          className: "composer-react-virtual-plane-inner virtualized-composer-messages-virtual-plane",
          ref: ge,
          style: {
            ...pUg(pe.totalSizePx),
            visibility: Re ? "visible" : "hidden"
          },
          children: [rce("div", {
            "aria-hidden": "true",
            ref: I,
            style: cXg
          }), pe.rows.map(Ne => {
            const tt = ee.get(String(Ne.model.rowId));
            if (tt === void 0) return null;
            const ot = tt.content.kind === "transcript" ? fe(Ne.model.rowId) : void 0,
              gt = pe.window.stickyOverlay?.rowId === Ne.model.rowId && Te?.rowId === Ne.model.rowId,
              pt = tt.content.kind === "fixed-geometry",
              mt = Fe !== void 0 && tt.pairIndex === Fe && tt.content.kind === "transcript" && tt.content.row.kind === "turnActions",
              It = !(Ne.stickyBoundaryHeightPx !== void 0) && ce.clipRowId !== void 0 && String(Ne.model.rowId) === ce.clipRowId;
            return rce(uXg, {
              activityGroupControl: He,
              clipsToCommittedHeight: It,
              conversationContext: s,
              descriptor: tt,
              heightPx: Ne.heightPx,
              index: Ne.index,
              isActiveSticky: gt,
              localImages: d,
              measurementRef: ot?.measurementRef,
              model: Ne.model,
              notificationControl: lt,
              onBeforeDisclosureChange: Oe,
              onDemandLoad: De,
              outerRef: pt ? void 0 : ot?.outerRef ?? me(Ne.model.rowId),
              renderHostCard: p,
              renderHostRow: h,
              renderTranscriptRowOverride: f,
              responseComparisonByRowId: u,
              revealsTurnTimestamp: mt,
              source: e,
              stickyBoundaryHeightPx: Ne.stickyBoundaryHeightPx,
              streamInEnter: g,
              toolApprovalContext: o,
              openExternalFileProtection: a,
              topPx: Ne.topPx,
              trackTurnFeedbackImpression: c?.trackImpressionRowIds.has(tt.rowId),
              turnFeedbackDeps: c?.deps,
              turnFeedbackResolution: c?.resolutionByRowId.get(tt.rowId),
              uiContextMenuServices: l,
              workGroupControl: xe
            }, Ne.model.rowId);
          })]
        })
      }), Y]
    })
  });
}
function dQ0(t) {
  const {
    activityGroupControl: e,
    conversationContext: n,
    descriptor: i,
    measurementRef: r,
    notificationControl: s,
    onBeforeDisclosureChange: o,
    onDemandLoad: a,
    localImages: l,
    renderHostRow: c,
    renderHostCard: u,
    renderTranscriptRowOverride: d,
    streamInEnter: h,
    responseComparisonByRowId: p,
    source: f,
    toolApprovalContext: g,
    openExternalFileProtection: _,
    turnFeedbackDeps: b,
    turnFeedbackResolution: y,
    trackTurnFeedbackImpression: S,
    uiContextMenuServices: k,
    workGroupControl: w
  } = t;
  switch (i.content.kind) {
    case "transcript":
      return rce(dXg, {
        activityGroupControl: e,
        conversationContext: n,
        descriptor: i,
        localImages: l,
        measurementRef: r,
        notificationControl: s,
        onBeforeDisclosureChange: o,
        onDemandLoad: a,
        pendingApprovalQueuedBehind: i.content.surfacedApprovalQueuedBehind,
        renderTranscriptRowOverride: d,
        responseComparisonByRowId: p,
        rowKey: i.rowId,
        source: f,
        streamInEnter: h,
        toolApprovalContext: g,
        openExternalFileProtection: _,
        trackTurnFeedbackImpression: S,
        turnFeedbackDeps: b,
        turnFeedbackResolution: y,
        uiContextMenuServices: k,
        workGroupControl: w
      });
    case "host-rendered":
      return rce(hQ0, {
        descriptor: i,
        onBeforeDisclosureChange: o,
        payload: i.content.payload,
        renderHostRow: c
      });
    case "host-card":
      return u?.(i.content.cardId) ?? null;
    case "fixed-geometry":
      return null;
    default:
      {
        const T = i.content;
        throw new Error(`Unhandled plane row content: ${T}`);
      }
  }
}
function hQ0({
  descriptor: t,
  onBeforeDisclosureChange: e,
  payload: n,
  renderHostRow: i
}) {
  const r = t.rowId,
    s = TBe(() => {
      e(r);
    }, [e, r]);
  return rce(e0n, {
    onBeforeTranscriptDisclosureChange: s,
    children: i?.(n, t) ?? null
  });
}
var HZt,
  aXg,
  lXg,
  cXg,
  uXg,
  dXg,
  pQ0 = L({
    "ComposerReactVirtualPlane.react.js"() {
      "use strict";

      E(), eOi(), dCs(), Rt(), fzg(), Qq0(), vzg(), dLn(), I8l(), jzg(), Xz0(), qzg(), gX0(), PYg(), wut(), RX0(), pLn(), FYg(), UEt(), WX0(), sQ0(), HZt = new Set(), aXg = SB0({
        zIndex: zUr,
        topInset: "var(--composer-messages-top-inset, 0px)"
      }), lXg = {
        kind: "outer-observer"
      }, cXg = {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 0,
        pointerEvents: "none"
      }, uXg = rXg(function (e) {
        const {
          clipsToCommittedHeight: n,
          descriptor: i,
          heightPx: r,
          index: s,
          isActiveSticky: o,
          model: a,
          outerRef: l,
          revealsTurnTimestamp: c,
          stickyBoundaryHeightPx: u,
          topPx: d,
          ...h
        } = e;
        $Zt(() => {
          _Ke.planeRowRenders += 1;
        });
        const p = i.content.kind === "fixed-geometry",
          f = u !== void 0;
        return rce("div", {
          className: "composer-react-virtual-plane-row virtualized-composer-messages-row",
          "data-find-bubble-ids": a.identity.bubbleIds.length > 0 ? a.identity.bubbleIds.join(`
`) : void 0,
          "data-find-row-key": a.rowId,
          "data-index": s,
          "data-pair-index": p ? void 0 : i.pairIndex,
          "data-sticky": o ? "true" : "false",
          "data-sticky-boundary": f ? "true" : void 0,
          ref: l,
          style: {
            ...mUg({
              topPx: d,
              stickyBoundaryHeightPx: u,
              clip: n ? {
                heightPx: r,
                marginPx: qUr
              } : void 0
            }),
            ...(p ? {
              height: `${r}px`
            } : void 0),
            ...(c ? {
              "--turn-actions-timestamp-opacity": "1"
            } : void 0)
          },
          children: rce("div", {
            className: "virtualized-composer-messages-row-body",
            "data-human-row": YTs(i) ? "true" : void 0,
            "data-host-card": i.content.kind === "host-card" ? "true" : void 0,
            style: f ? aXg : aCs,
            children: rce(dQ0, {
              descriptor: i,
              ...h
            })
          })
        });
      }), dXg = rXg(function (e) {
        const {
            source: n,
            rowKey: i,
            descriptor: r,
            measurementRef: s,
            conversationContext: o,
            toolApprovalContext: a,
            openExternalFileProtection: l,
            turnFeedbackDeps: c,
            turnFeedbackResolution: u,
            trackTurnFeedbackImpression: d,
            responseComparisonByRowId: h,
            localImages: p,
            workGroupControl: f,
            notificationControl: g,
            activityGroupControl: _,
            uiContextMenuServices: b,
            pendingApprovalQueuedBehind: y,
            renderTranscriptRowOverride: S,
            streamInEnter: k,
            onBeforeDisclosureChange: w,
            onDemandLoad: T
          } = e,
          I = TBe(H => n.subscribeRowContent(i, H), [n, i]),
          A = TBe(() => n.getRowContent(i), [n, i]),
          P = sXg(I, A, A);
        MLn(() => {
          const H = n.trackRow(i);
          return () => {
            H.dispose();
          };
        }, [n, i]), $Zt(() => {
          T(i);
        }, [T, i]);
        const M = TBe(() => {
            w(i);
          }, [w, i]),
          N = TBe(() => {
            k?.markEntered(i);
          }, [k, i]),
          O = zTe(() => ({
            invalidateVisualizationGeometry: () => n.invalidateRowGeometry(i, "async-media-resolved")
          }), [n, i]),
          U = zTe(() => s === void 0 ? lXg : {
            kind: "measurement-ref",
            measurementRef: s
          }, [s]),
          j = AX0(b, o.onFileClick, o.onLinkClick);
        if (P === void 0) return null;
        const $ = S?.(P, r);
        return $ !== void 0 ? rce("div", {
          ref: s,
          style: g9l,
          children: rce(e0n, {
            onBeforeTranscriptDisclosureChange: M,
            onFileReferenceContextMenu: j?.onFileReferenceContextMenu,
            onLinkTargetContextMenu: j?.onLinkTargetContextMenu,
            children: $
          })
        }) : rce(yX0, {
          value: O,
          children: rce(fX0, {
            activityGroupControl: _,
            conversationContext: o,
            enter: k?.shouldEnter(i) === !0,
            measurementOwner: U,
            notificationControl: g,
            onBeforeDisclosureChange: M,
            onEntered: k === void 0 ? void 0 : N,
            pendingApprovalQueuedBehind: y,
            resolveLocalImage: p?.resolveLocalImage,
            responseComparison: h?.get(i),
            row: P,
            toolApprovalContext: a,
            openExternalFileProtection: l,
            trackTurnFeedbackImpression: d,
            turnFeedbackDeps: c,
            turnFeedbackResolution: u,
            uiContextMenuServices: b,
            linkContextMenus: j,
            watchLocalImage: p?.watchLocalImage,
            workGroupControl: f
          })
        });
      });
    }
  });
function hXg() {
  let t = -1,
    e = -1,
    n = 0,
    i = 0;
  return {
    tick: ({
      widthPx: r,
      viewportHeightPx: s,
      lastCapturedWidthPx: o
    }) => (i += 1, r !== t || s !== e ? (t = r, e = s, n = 0) : n += 1, n >= pXg ? {
      kind: "capture",
      reason: "stable"
    } : i >= mXg ? {
      kind: "capture",
      reason: "deadline"
    } : i === fXg && r !== o ? {
      kind: "capture",
      reason: "interim"
    } : {
      kind: "continue"
    })
  };
}
var pXg,
  mXg,
  fXg,
  mQ0 = L({
    "composerReactGeometrySettle.js"() {
      "use strict";

      E(), pXg = 2, mXg = 30, fXg = 8;
    }
  });
function gXg(t) {
  let e = 0,
    n = "";
  for (const i of t) {
    if (i === `
`) {
      n += i, e = 0;
      continue;
    }
    if (i === "	") {
      const r = _jl - e % _jl;
      n += " ".repeat(r), e += r;
      continue;
    }
    n += i, e += 1;
  }
  return n;
}