function uJy(e) {
  const {
      source: t,
      epoch: n,
      initialRevealIntent: i,
      initialViewport: r,
      conversationContext: s,
      toolApprovalContext: o,
      openExternalFileProtection: a,
      uiContextMenuServices: c,
      turnFeedback: l,
      responseComparisonByRowId: u,
      localImages: h,
      renderHostRow: p,
      renderHostCard: g,
      renderTranscriptRowOverride: f,
      streamInEnter: v,
      stickyEnabled: b = !0,
      followState: y,
      onInteractionSnapshot: w,
      onInitialVisibleContentReady: E,
      onVisibleContentDisturbance: x,
      onScrollElementChange: A,
      onHoveredPairIndexChange: M,
      onPlaneContentElementChange: D,
      onContentShellElementChange: L,
      onNativeScroll: O,
      onCommittedRowHeights: F,
      overscanRows: H = ipr,
      userInputWindowMs: B = Xou,
      disclosureSettleDelayMs: G = c$o,
      scrollRestore: j,
      revealSettleConfig: q,
      revealFallbackMs: z,
      bubbleLifecycleConfig: Y,
      className: Z,
      style: X,
      contentStyle: K,
      trailingSidecarHost: Q,
      handleRef: te
    } = e,
    ee = XQp(t.subscribeRows, t.getRowsSnapshot, t.getRowsSnapshot),
    ne = cme(() => new Map(ee.rows.map(bt => [bt.rowId, bt])), [ee.rows]),
    oe = cme(() => ({
      nearBottomThresholdPx: Bvp,
      userInputWindowMs: B,
      driftTolerancePx: _Fs,
      gapPx: Ope(B7n),
      anchorFallsToSurvivingRow: !0,
      releaseHeldShrinkAtCommittedBox: !0,
      anchorFollowsReader: !0
    }), [B]),
    ce = cme(() => HYy(ee.rows), [ee.rows]),
    [le] = Nen(() => NQy({
      rows: ee.rows,
      initialViewport: r,
      scrollRestore: j,
      gapPx: B7n
    })),
    ue = cme(() => b ? ee.rows.filter(bt => bt.stickyEligible).map(bt => oIe(bt.rowId)) : [], [ee.rows, b]),
    [de, pe] = Nen(!1),
    fe = cme(() => cJy(ee.rows), [ee.rows]),
    me = lkr(t);
  Len(() => {
    me.current = t;
  });
  const Ce = cme(() => ({
      mint: (bt, Bt) => {
        me.current.invalidateRowGeometry(bt, Bt === "local-growth" ? "async-media-resolved" : "disclosure-toggle");
      },
      readLiveRevisions: () => new Map(me.current.getRowsSnapshot().rows.map(bt => [bt.rowId, bt.revision])),
      disclosureSettleDelayMs: G
    }), [G]),
    ye = sWy(VKy),
    ke = Bfp({
      rows: ce,
      epoch: n,
      initialViewport: le.initialViewport,
      config: oe,
      overscanRows: H,
      overscanPx: Fvp,
      isGenerating: ee.isGenerating,
      revisionCause: ee.revisionCause,
      followState: y,
      streamingFollowEligible: ee.isGenerating && de && !fe.endsInSteerBubble,
      surfaceHidden: ye,
      sticky: {
        kind: "candidates",
        rowIds: ue,
        activationEpsilonPx: Zou,
        allowBottomPinnedStickySlack: !1
      }
    }, Ce),
    {
      rowRef: Re,
      rowRefs: Ne,
      scrollElementRef: Ke,
      planeElementRef: qe
    } = ke,
    [je, it] = Nen(null),
    Ge = zIe(bt => {
      Ke(bt), it(bt), A?.(bt);
    }, [Ke, A]),
    Xe = ke.window.stickyOverlay === void 0 ? void 0 : {
      rowId: String(ke.window.stickyOverlay.rowId)
    },
    Be = tJy({
      source: t,
      rows: ee.rows,
      plane: ke,
      activeStickyRowId: Xe?.rowId,
      config: Y
    }),
    dt = Be.requestRow,
    et = OQy({
      source: t,
      headerStatus: ee.status,
      initialRevealIntent: i,
      rows: ee.rows,
      plane: ke,
      scrollElement: je,
      scrollRestore: j,
      session: le,
      settleConfig: q,
      fallbackMs: z,
      onInitialVisibleContentReady: E,
      onVisibleContentDisturbance: x
    });
  nJy({
    enabled: et,
    source: t,
    rows: ee.rows,
    plane: ke,
    activeStickyRowId: Xe?.rowId,
    scrollElement: je,
    followSuspended: y?.kind === "suspended",
    completedLoadCount: Be.completedLoadCount,
    config: Y
  }), dAt(() => {
    pe(et);
  }, [et]), dAt(() => {
    if (w === void 0) return;
    const bt = ke.geometry.viewport,
      Xt = ke.getInteractionState().bottomPin.kind === "pinned";
    let tn = Xe?.rowId;
    if (tn === void 0) {
      let ln;
      for (const an of ke.rows) an.topPx + an.heightPx > bt.scrollTopPx && (ln === void 0 || an.topPx < ln.topPx) && (ln = an);
      tn = ln === void 0 ? void 0 : String(ln.model.rowId);
    }
    w({
      isAtBottom: Xt || sir({
        scrollTop: bt.scrollTopPx,
        totalHeight: ke.totalSizePx,
        viewportHeight: bt.viewportHeightPx
      }),
      hasVerticalOverflow: ke.totalSizePx > bt.viewportHeightPx,
      isPinnedToBottom: Xt,
      scrollTopPx: bt.scrollTopPx,
      totalSizePx: ke.totalSizePx,
      viewportHeightPx: bt.viewportHeightPx,
      activeStickyRowId: Xe?.rowId,
      currentRowId: tn
    });
  }, [Xe?.rowId, w, ke]), Len(() => {
    const bt = ke.rows.map(Xt => ({
        rowId: String(Xt.model.rowId),
        heightPx: Xt.heightPx
      })),
      Bt = new Set(ke.geometry.rows.flatMap(Xt => Xt.parts.some(tn => tn.kind === "measured" && (tn.policy.kind === "settled-corrected" || tn.policy.observation.kind === "observed")) ? [String(Xt.rowId)] : []));
    t.noteCommittedRowHeights(bt, Bt), F?.(bt.filter(Xt => Bt.has(Xt.rowId)));
  }, [t, F, ke.geometry.rows, ke.rows]);
  const Qe = lkr(ke);
  Len(() => {
    Qe.current = ke;
  }), dAt(() => {
    if (je !== null) return IQy(je, bt => Qe.current.writeUserInputProxyOffset(bt));
  }, [je]);
  const [lt, xe] = Nen(void 0),
    rt = zIe(bt => {
      if (Qe.current.getInteractionState().isScrolling) {
        xe(void 0);
        return;
      }
      const Bt = bt.currentTarget;
      xe(GKy({
        target: bt.target,
        clientY: bt.clientY,
        container: Bt
      }));
    }, []),
    Ue = zIe(() => {
      xe(void 0);
    }, []);
  dAt(() => {
    M?.(lt);
  }, [lt, M]), dAt(() => () => {
    M?.(void 0);
  }, [M]);
  const mt = lkr({
      created: 0,
      destroyed: 0
    }),
    at = lkr(new Set());
  Len(() => {
    const bt = at.current,
      Bt = new Set();
    for (const ln of ke.rows) Bt.add(String(ln.model.rowId));
    let Xt = 0;
    for (const ln of Bt) bt.has(ln) || (Xt += 1);
    let tn = 0;
    for (const ln of bt) Bt.has(ln) || (tn += 1);
    (Xt !== 0 || tn !== 0) && (mt.current = {
      created: mt.current.created + Xt,
      destroyed: mt.current.destroyed + tn
    }), at.current = Bt;
  }, [ke.rows]);
  const Je = zIe(bt => {
      Qe.current.preserveAnchor(oIe(bt));
    }, []),
    ht = zIe(bt => {
      Qe.current.preserveAnchor(oIe(bt)), Qe.current.notifyDisclosureGesture(bt);
    }, []),
    Ot = cme(() => ({
      source: t,
      lifecycle: Eaa()
    }), [t]),
    Tt = cme(() => ({
      source: t,
      lifecycle: Eaa()
    }), [t]),
    [Wt, Ht] = Nen(() => ({
      session: Ot,
      rowIds: Yen
    })),
    Pt = Wt.session === Ot ? Wt.rowIds : Yen,
    [Kt, gt] = Nen(() => ({
      session: Tt,
      rowIds: Yen
    })),
    st = Kt.session === Tt ? Kt.rowIds : Yen;
  Len(() => () => {
    Ot.lifecycle.invalidate(), Tt.lifecycle.invalidate();
  }, [Ot, Tt]);
  const tt = cme(() => ({
      isOpen: bt => t.isRowExpanded(bt.rowId),
      isLoading: bt => st.has(bt.rowId),
      onOpenChange: (bt, Bt) => {
        if (Bt && Tt.lifecycle.isInFlight(bt.rowId)) return;
        const Xt = Bt ? t.collectHeaderIdsNeedingStructureBackfill(bt.sourceIds) : [];
        Iaa({
          lifecycle: Tt.lifecycle,
          rowId: bt.rowId,
          open: Bt,
          sourceIds: Xt,
          load: tn => t.backfillHeaderStructure(tn),
          setLoading: tn => {
            gt(ln => {
              const an = ln.session === Tt ? ln.rowIds : Yen,
                pn = new Set(an);
              return tn ? pn.add(bt.rowId) : pn.delete(bt.rowId), {
                session: Tt,
                rowIds: pn
              };
            });
          },
          beforeCommit: () => {
            ht(bt.rowId);
          },
          commit: () => {
            t.setRowExpanded(bt.rowId, Bt);
          },
          commitOnLoadFailure: !1
        });
      },
      childrenVirtualized: !0,
      hasRenderableChildren: bt => bt.rows.some(Bt => {
        const Xt = t.getRowContent(Bt.rowId);
        return Xt !== void 0 && KKy(Xt);
      })
    }), [t, st, Tt, ht]),
    St = cme(() => ({
      isOpen: bt => t.isRowExpanded(bt.rowId),
      onOpenChange: (bt, Bt) => {
        t.setRowExpanded(bt.rowId, Bt), Bt && bt.sourceIds.length > 0 && t.loadBubbles(bt.sourceIds).then(() => {
          t.invalidateRowGeometry(bt.rowId, "hydration");
        }, () => {});
      }
    }), [t]),
    kt = cme(() => ({
      isOpen: bt => t.isRowExpanded(bt.rowId),
      isLoading: bt => Pt.has(bt.rowId),
      onOpenChange: (bt, Bt, Xt) => {
        Iaa({
          lifecycle: Ot.lifecycle,
          rowId: bt.rowId,
          open: Bt,
          sourceIds: bt.sourceIds,
          load: tn => t.loadBubbles(tn),
          setLoading: tn => {
            Ht(ln => {
              const an = ln.session === Ot ? ln.rowIds : Yen,
                pn = new Set(an);
              return tn ? pn.add(bt.rowId) : pn.delete(bt.rowId), {
                session: Ot,
                rowIds: pn
              };
            });
          },
          beforeCommit: Xt,
          commit: () => {
            t.setRowExpanded(bt.rowId, Bt);
          }
        });
      }
    }), [t, Pt, Ot]);
  return oWy(te, () => ({
    scrollTo: bt => Qe.current.scrollTo(bt.kind === "bottom" ? {
      kind: "bottom"
    } : {
      kind: "row",
      rowId: oIe(bt.rowKey),
      edgeOffsetPx: bt.edgeOffsetPx
    }),
    writeUserNavigationOffset: bt => {
      Qe.current.writeUserInputProxyOffset(bt);
    },
    preserveAnchor: bt => Qe.current.preserveAnchor(oIe(bt)),
    setBottomOverscrollPx: bt => {
      Qe.current.setBottomOverscrollPx(bt);
    },
    requestRowLoad: dt,
    setRowExpanded: (bt, Bt) => {
      Je(bt), t.setRowExpanded(bt, Bt);
    },
    getScrollElement: () => je,
    isUserScrolling: () => Qe.current.getInteractionState().isScrolling,
    getScrollInputCount: () => Qe.current.getInteractionState().scrollInputCount,
    isRevealReady: () => et,
    getRowChurn: () => ({
      ...mt.current,
      current: at.current.size
    }),
    resetRowChurn: () => {
      mt.current = {
        created: 0,
        destroyed: 0
      };
    },
    getRowPlacement: bt => {
      const Bt = Qe.current,
        Xt = oIe(bt),
        tn = Bt.geometry.indexOf(Xt),
        ln = tn === void 0 ? void 0 : Bt.geometry.rows[tn],
        an = Bt.geometry.offsetOf(Xt);
      return tn === void 0 || ln === void 0 || an === void 0 ? void 0 : {
        topPx: an,
        heightPx: ln.heightPx,
        index: tn
      };
    },
    getViewport: () => {
      const bt = Qe.current;
      return {
        scrollTopPx: bt.geometry.viewport.scrollTopPx,
        viewportHeightPx: bt.geometry.viewport.viewportHeightPx,
        totalSizePx: bt.totalSizePx
      };
    },
    getActiveStickyRowId: () => {
      const bt = Qe.current.window.stickyOverlay;
      return bt === void 0 ? void 0 : String(bt.rowId);
    },
    getPinTrace: () => Qe.current.getDebugState().pinTrace,
    getGeometryDebug: () => {
      const bt = Qe.current,
        Bt = bt.geometry,
        Xt = bt.getDebugState();
      return {
        commitId: Bt.commitId,
        totalSizePx: bt.totalSizePx,
        scrollTopPx: Bt.viewport.scrollTopPx,
        viewportHeightPx: Bt.viewport.viewportHeightPx,
        viewportModeKind: Bt.viewport.mode.kind,
        viewportAnchorRowId: Bt.viewport.mode.kind === "anchored" ? Bt.viewport.mode.rowId : void 0,
        epochId: String(Bt.epoch.id),
        epochIdentityJson: mgp(Bt.epoch),
        epochContentWidthPx: Bt.epoch.contentWidthPx,
        heldMeasurementRowIds: Xt.heldProposals.flatMap(tn => tn.proposal.kind === "measured-verification" || tn.proposal.kind === "content-revision" ? [String(tn.proposal.rowId)] : []),
        defects: Xt.defects.map(tn => ({
          kind: tn.kind,
          rowId: "rowId" in tn ? String(tn.rowId) : void 0,
          detailPx: tn.kind === "prediction-miss" ? tn.deltaPx : tn.kind === "oscillation-terminated" ? tn.rejectedPx : tn.kind === "unattributed-viewport-motion" ? tn.deltaPx : void 0
        })),
        rows: Bt.rows.map(tn => {
          const ln = tn.parts.find(an => an.kind === "measured");
          return {
            rowId: tn.rowId,
            revision: tn.revision,
            heightPx: tn.heightPx,
            gapAfterPx: tn.gapAfterPx,
            topPx: Bt.offsetOf(tn.rowId) ?? 0,
            epochId: String(tn.epochId),
            measuredPolicy: ln?.policy.kind,
            measuredObserved: ln !== void 0 && (ln.policy.kind === "settled-corrected" || ln.policy.observation.kind === "observed")
          };
        })
      };
    }
  }), [t, Je, dt, et, je]), TQ("div", {
    className: Z === void 0 ? "composer-react-virtual-plane virtualized-composer-messages-scroll-container" : `composer-react-virtual-plane virtualized-composer-messages-scroll-container ${Z}`,
    "data-reveal-ready": et ? "true" : "false",
    "data-virtualization-owner": "react-plane",
    "data-cloud-conversation-start-hole": t.omitsStartAnchoredCloudStatus() ? "true" : void 0,
    onPointerLeave: Ue,
    onPointerOver: rt,
    onScroll: O,
    ref: Ge,
    style: {
      ...tfp,
      overflowX: "hidden",
      ...X,
      overflowAnchor: "none"
    },
    children: jnm("div", {
      className: "virtualized-composer-messages-layout",
      "data-has-sidecar": Q !== void 0 ? "true" : void 0,
      children: [TQ("div", {
        className: "virtualized-composer-messages-content-shell",
        "data-react-transcript": "true",
        ref: L,
        style: K,
        children: jnm("div", {
          className: "composer-react-virtual-plane-inner virtualized-composer-messages-virtual-plane",
          ref: qe,
          style: {
            ...Jgp(ke.totalSizePx),
            visibility: et ? "visible" : "hidden"
          },
          children: [TQ("div", {
            "aria-hidden": "true",
            ref: D,
            style: aJy
          }), ke.rows.map(bt => {
            const Bt = ne.get(String(bt.model.rowId));
            if (Bt === void 0) return null;
            const Xt = Bt.content.kind === "transcript" ? Ne(bt.model.rowId) : void 0,
              tn = ke.window.stickyOverlay?.rowId === bt.model.rowId && Xe?.rowId === bt.model.rowId,
              ln = Bt.content.kind === "fixed-geometry",
              an = lt !== void 0 && Bt.pairIndex === lt && Bt.content.kind === "transcript" && Bt.content.row.kind === "turnActions",
              In = !(bt.stickyBoundaryHeightPx !== void 0) && fe.clipRowId !== void 0 && String(bt.model.rowId) === fe.clipRowId;
            return TQ(dJy, {
              activityGroupControl: kt,
              clipsToCommittedHeight: In,
              conversationContext: s,
              descriptor: Bt,
              heightPx: bt.heightPx,
              index: bt.index,
              isActiveSticky: tn,
              localImages: h,
              measurementRef: Xt?.measurementRef,
              model: bt.model,
              notificationControl: St,
              onBeforeDisclosureChange: ht,
              onDemandLoad: dt,
              outerRef: ln ? void 0 : Xt?.outerRef ?? Re(bt.model.rowId),
              renderHostCard: g,
              renderHostRow: p,
              renderTranscriptRowOverride: f,
              responseComparisonByRowId: u,
              revealsTurnTimestamp: an,
              source: t,
              stickyBoundaryHeightPx: bt.stickyBoundaryHeightPx,
              streamInEnter: v,
              toolApprovalContext: o,
              openExternalFileProtection: a,
              topPx: bt.topPx,
              trackTurnFeedbackImpression: l?.trackImpressionRowIds.has(Bt.rowId),
              turnFeedbackDeps: l?.deps,
              turnFeedbackResolution: l?.resolutionByRowId.get(Bt.rowId),
              uiContextMenuServices: c,
              workGroupControl: tt
            }, bt.model.rowId);
          })]
        })
      }), Q]
    })
  });
}
var dJy = YQp(function (t) {
  const {
    clipsToCommittedHeight: n,
    descriptor: i,
    heightPx: r,
    index: s,
    isActiveSticky: o,
    model: a,
    outerRef: c,
    revealsTurnTimestamp: l,
    stickyBoundaryHeightPx: u,
    topPx: h,
    ...p
  } = t;
  dAt(() => {
    VWe.planeRowRenders += 1;
  });
  const g = i.content.kind === "fixed-geometry",
    f = u !== void 0;
  return TQ("div", {
    className: "composer-react-virtual-plane-row virtualized-composer-messages-row",
    "data-find-bubble-ids": a.identity.bubbleIds.length > 0 ? a.identity.bubbleIds.join(`
`) : void 0,
    "data-find-row-key": a.rowId,
    "data-index": s,
    "data-pair-index": g ? void 0 : i.pairIndex,
    "data-sticky": o ? "true" : "false",
    "data-sticky-boundary": f ? "true" : void 0,
    ref: c,
    style: {
      ...efp({
        topPx: h,
        stickyBoundaryHeightPx: u,
        clip: n ? {
          heightPx: r,
          marginPx: _Fs
        } : void 0
      }),
      ...(g ? {
        height: `${r}px`
      } : void 0),
      ...(l ? {
        "--turn-actions-timestamp-opacity": "1"
      } : void 0)
    },
    children: TQ("div", {
      className: "virtualized-composer-messages-row-body",
      "data-human-row": $kr(i) ? "true" : void 0,
      "data-host-card": i.content.kind === "host-card" ? "true" : void 0,
      style: f ? sJy : d$o,
      children: TQ(hJy, {
        descriptor: i,
        ...p
      })
    })
  });
});
function hJy(e) {
  const {
    activityGroupControl: t,
    conversationContext: n,
    descriptor: i,
    measurementRef: r,
    notificationControl: s,
    onBeforeDisclosureChange: o,
    onDemandLoad: a,
    localImages: c,
    renderHostRow: l,
    renderHostCard: u,
    renderTranscriptRowOverride: h,
    streamInEnter: p,
    responseComparisonByRowId: g,
    source: f,
    toolApprovalContext: v,
    openExternalFileProtection: b,
    turnFeedbackDeps: y,
    turnFeedbackResolution: w,
    trackTurnFeedbackImpression: E,
    uiContextMenuServices: x,
    workGroupControl: A
  } = e;
  switch (i.content.kind) {
    case "transcript":
      return TQ(mJy, {
        activityGroupControl: t,
        conversationContext: n,
        descriptor: i,
        localImages: c,
        measurementRef: r,
        notificationControl: s,
        onBeforeDisclosureChange: o,
        onDemandLoad: a,
        pendingApprovalQueuedBehind: i.content.surfacedApprovalQueuedBehind,
        renderTranscriptRowOverride: h,
        responseComparisonByRowId: g,
        rowKey: i.rowId,
        source: f,
        streamInEnter: p,
        toolApprovalContext: v,
        openExternalFileProtection: b,
        trackTurnFeedbackImpression: E,
        turnFeedbackDeps: y,
        turnFeedbackResolution: w,
        uiContextMenuServices: x,
        workGroupControl: A
      });
    case "host-rendered":
      return TQ(pJy, {
        descriptor: i,
        onBeforeDisclosureChange: o,
        payload: i.content.payload,
        renderHostRow: l
      });
    case "host-card":
      return u?.(i.content.cardId) ?? null;
    case "fixed-geometry":
      return null;
    default:
      {
        const M = i.content;
        throw new Error(`Unhandled plane row content: ${M}`);
      }
  }
}
function pJy({
  descriptor: e,
  onBeforeDisclosureChange: t,
  payload: n,
  renderHostRow: i
}) {
  const r = e.rowId,
    s = zIe(() => {
      t(r);
    }, [t, r]);
  return TQ(OFi, {
    onBeforeTranscriptDisclosureChange: s,
    children: i?.(n, e) ?? null
  });
}
var mJy = YQp(function (t) {
  const {
      source: n,
      rowKey: i,
      descriptor: r,
      measurementRef: s,
      conversationContext: o,
      toolApprovalContext: a,
      openExternalFileProtection: c,
      turnFeedbackDeps: l,
      turnFeedbackResolution: u,
      trackTurnFeedbackImpression: h,
      responseComparisonByRowId: p,
      localImages: g,
      workGroupControl: f,
      notificationControl: v,
      activityGroupControl: b,
      uiContextMenuServices: y,
      pendingApprovalQueuedBehind: w,
      renderTranscriptRowOverride: E,
      streamInEnter: x,
      onBeforeDisclosureChange: A,
      onDemandLoad: M
    } = t,
    D = zIe(z => n.subscribeRowContent(i, z), [n, i]),
    L = zIe(() => n.getRowContent(i), [n, i]),
    O = XQp(D, L, L);
  Len(() => {
    const z = n.trackRow(i);
    return () => {
      z.dispose();
    };
  }, [n, i]), dAt(() => {
    M(i);
  }, [M, i]);
  const F = zIe(() => {
      A(i);
    }, [A, i]),
    H = zIe(() => {
      x?.markEntered(i);
    }, [x, i]),
    B = cme(() => ({
      invalidateVisualizationGeometry: () => n.invalidateRowGeometry(i, "async-media-resolved")
    }), [n, i]),
    G = cme(() => s === void 0 ? oJy : {
      kind: "measurement-ref",
      measurementRef: s
    }, [s]),
    j = TQy(y, o.onFileClick, o.onLinkClick);
  if (O === void 0) return null;
  const q = E?.(O, r);
  return q !== void 0 ? TQ("div", {
    ref: s,
    style: h$o,
    children: TQ(OFi, {
      onBeforeTranscriptDisclosureChange: F,
      onFileReferenceContextMenu: j?.onFileReferenceContextMenu,
      onLinkTargetContextMenu: j?.onLinkTargetContextMenu,
      children: q
    })
  }) : TQ(fQy, {
    value: B,
    children: TQ(hQy, {
      activityGroupControl: b,
      conversationContext: o,
      enter: x?.shouldEnter(i) === !0,
      measurementOwner: G,
      notificationControl: v,
      onBeforeDisclosureChange: F,
      onEntered: x === void 0 ? void 0 : H,
      pendingApprovalQueuedBehind: w,
      resolveLocalImage: g?.resolveLocalImage,
      responseComparison: p?.get(i),
      row: O,
      toolApprovalContext: a,
      openExternalFileProtection: c,
      trackTurnFeedbackImpression: h,
      turnFeedbackDeps: l,
      turnFeedbackResolution: u,
      uiContextMenuServices: y,
      linkContextMenus: j,
      watchLocalImage: g?.watchLocalImage,
      workGroupControl: f
    })
  });
});
I();
var gJy = 2,
  fJy = 30,
  vJy = 8;
function Vnm() {
  let e = -1,
    t = -1,
    n = 0,
    i = 0;
  return {
    tick: ({
      widthPx: r,
      viewportHeightPx: s,
      lastCapturedWidthPx: o
    }) => (i += 1, r !== e || s !== t ? (e = r, t = s, n = 0) : n += 1, n >= gJy ? {
      kind: "capture",
      reason: "stable"
    } : i >= fJy ? {
      kind: "capture",
      reason: "deadline"
    } : i === vJy && r !== o ? {
      kind: "capture",
      reason: "interim"
    } : {
      kind: "continue"
    })
  };
}
I(), mi(), Jt();
import { createContext as _Jy, useCallback as IVn, useContext as bJy, useEffect as qnm, useLayoutEffect as yJy, useMemo as znm, useRef as iwr, useSyncExternalStore as SJy } from "./react-runtime/react/esm-index-production.js";
I(), I(), I();
var Knm = 4;
function Ynm(e) {
  let t = 0,
    n = "";
  for (const i of e) {
    if (i === `
`) {
      n += i, t = 0;
      continue;
    }
    if (i === "	") {
      const r = Knm - t % Knm;
      n += " ".repeat(r), t += r;
      continue;
    }
    n += i, t += 1;
  }
  return n;
}
var kJy = [{
    id: "latin-prose-short",
    scriptClass: "latin-prose",
    text: "The build finished before lunch, and the reviewer approved the small change.",
    whiteSpace: "normal"
  }, {
    id: "latin-prose-medium",
    scriptClass: "latin-prose",
    text: "A narrow panel rewards concise sentences. Wider panels keep related clauses together, so the reader can scan without losing context. Both layouts should preserve the same words and punctuation.",
    whiteSpace: "normal"
  }, {
    id: "latin-prose-long",
    scriptClass: "latin-prose",
    text: "The transcript opens with a compact status update. A later paragraph explains why the operation paused and what will happen next. The user scrolls upward while new text arrives below the fold. Stable line counts keep the visible rows in place. Once the stream settles, the final block can be admitted again. The browser remains responsible for painting and selection.",
    whiteSpace: "normal"
  }],
  wJy = [{
    id: "latin-markdown-release-notes",
    scriptClass: "latin-markdown",
    text: `## Release notes

The **layout ledger** now records committed row heights before paint. See the [verification guide](https://example.com/verify) for the expected checks.`,
    whiteSpace: "normal"
  }, {
    id: "latin-markdown-review-list",
    scriptClass: "latin-markdown",
    text: `### Review checklist

- Confirm the font shorthand matches the rendered text.
- Compare every configured width.
- Record any prediction miss before changing admission.`,
    whiteSpace: "normal"
  }],
  CJy = [{
    id: "code-typescript-tabs",
    scriptClass: "code",
    text: Ynm(`type Job = {
	id: string;
	state: "queued" | "running";
};
function start(job: Job) {
	if (job.state === "running") return job;
	return { ...job, state: "running" };
}`),
    whiteSpace: "pre-wrap"
  }, {
    id: "code-shell-tabs",
    scriptClass: "code",
    text: Ynm(`for file in "$@"; do
	if [ -f "$file" ]; then
		printf "%s\\n" "$file"
	fi
done`),
    whiteSpace: "pre-wrap"
  }],
  TJy = [{
    id: "cjk-japanese-weather",
    scriptClass: "cjk",
    text: "\u671D\u306E\u96E8\u304C\u4E0A\u304C\u308B\u3068\u3001\u99C5\u524D\u306E\u901A\u308A\u306B\u67D4\u3089\u304B\u306A\u5149\u304C\u5DEE\u3057\u8FBC\u3093\u3060\u3002\u5E97\u54E1\u306F\u770B\u677F\u3092\u5916\u3078\u904B\u3073\u3001\u6700\u521D\u306E\u5BA2\u3092\u8FCE\u3048\u308B\u6E96\u5099\u3092\u59CB\u3081\u305F\u3002",
    whiteSpace: "normal"
  }, {
    id: "cjk-japanese-layout",
    scriptClass: "cjk",
    text: "\u9577\u3044\u4F1A\u8A71\u3067\u306F\u3001\u753B\u9762\u306B\u898B\u3048\u3066\u3044\u308B\u884C\u306E\u4F4D\u7F6E\u304C\u5909\u308F\u3089\u306A\u3044\u3053\u3068\u304C\u91CD\u8981\u3067\u3059\u3002\u65B0\u3057\u3044\u6587\u7AE0\u304C\u8FFD\u52A0\u3055\u308C\u3066\u3082\u3001\u8AAD\u3093\u3067\u3044\u308B\u5834\u6240\u306F\u305D\u306E\u307E\u307E\u4FDD\u305F\u308C\u307E\u3059\u3002",
    whiteSpace: "normal"
  }, {
    id: "cjk-chinese-station",
    scriptClass: "cjk",
    text: "\u6E05\u6668\u7684\u8F66\u7AD9\u9010\u6E10\u70ED\u95F9\u8D77\u6765\uFF0C\u5E7F\u64AD\u63D0\u9192\u65C5\u5BA2\u63D0\u524D\u51C6\u5907\u8F66\u7968\u3002\u7A97\u5916\u7684\u96FE\u6162\u6162\u6563\u53BB\uFF0C\u8FDC\u5904\u7684\u5C71\u7EBF\u53D8\u5F97\u6E05\u6670\u3002",
    whiteSpace: "normal"
  }, {
    id: "cjk-chinese-layout",
    scriptClass: "cjk",
    text: "\u6D88\u606F\u6301\u7EED\u5230\u8FBE\u65F6\uFF0C\u5DF2\u7ECF\u663E\u793A\u7684\u6BB5\u843D\u4E0D\u5E94\u8BE5\u7A81\u7136\u79FB\u52A8\u3002\u7A33\u5B9A\u7684\u6362\u884C\u7ED3\u679C\u53EF\u4EE5\u8BA9\u6EDA\u52A8\u4F4D\u7F6E\u4FDD\u6301\u53EF\u9884\u6D4B\u3002",
    whiteSpace: "normal"
  }],
  EJy = [{
    id: "mixed-cjk-latin-api",
    scriptClass: "mixed-cjk-latin",
    text: "\u65B0\u3057\u3044 API \u306F `prepare` \u3068 `layout` \u3092\u5206\u3051\u3066\u547C\u3073\u51FA\u3057\u307E\u3059\u3002The prepared text can then be reused at 280px, 420px, and 640px.",
    whiteSpace: "normal"
  }, {
    id: "mixed-cjk-latin-cache",
    scriptClass: "mixed-cjk-latin",
    text: "\u7F13\u5B58\u547D\u4E2D\u65F6\u663E\u793A cache hit\uFF0C\u5B57\u4F53\u548C\u6587\u672C\u7247\u6BB5\u5171\u540C\u51B3\u5B9A\u952E\u503C\u3002\u66F4\u65B0 locale \u540E\u9700\u8981\u91CD\u65B0\u51C6\u5907\u5185\u5BB9\uFF0C\u4F46\u5BBD\u5EA6\u53D8\u5316\u53EA\u89E6\u53D1\u5E03\u5C40\u8BA1\u7B97\u3002",
    whiteSpace: "normal"
  }],
  IJy = [{
    id: "emoji-zwj-professions",
    scriptClass: "emoji",
    text: "The release crew includes \u{1F469}\u200D\u{1F4BB}, \u{1F468}\u{1F3FD}\u200D\u{1F527}, and \u{1F9D1}\u{1F3FF}\u200D\u{1F680}. Their status stays readable beside \u2705, \u26A0\uFE0F, and \u{1F680}.",
    whiteSpace: "normal"
  }, {
    id: "emoji-zwj-families",
    scriptClass: "emoji",
    text: "A family \u{1F468}\u200D\u{1F469}\u200D\u{1F467}\u200D\u{1F466} meets friends \u{1F9D1}\u200D\u{1F91D}\u200D\u{1F9D1} under the \u{1F3F3}\uFE0F\u200D\u{1F308} flag. Combined emoji must remain intact when a line wraps.",
    whiteSpace: "normal"
  }],
  xJy = [{
    id: "arabic-rtl-library",
    scriptClass: "arabic-rtl",
    text: "\u0648\u0635\u0644\u062A \u0627\u0644\u062D\u0627\u0641\u0644\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u0643\u062A\u0628\u0629 \u0642\u0628\u0644 \u0627\u0644\u063A\u0631\u0648\u0628 \u0628\u0642\u0644\u064A\u0644. \u0623\u0639\u0627\u062F \u0627\u0644\u0637\u0644\u0627\u0628 \u0643\u062A\u0628\u0647\u0645 \u062B\u0645 \u062C\u0644\u0633\u0648\u0627 \u0641\u064A \u0627\u0644\u0642\u0627\u0639\u0629 \u0627\u0644\u0647\u0627\u062F\u0626\u0629 \u0644\u0644\u0645\u0631\u0627\u062C\u0639\u0629.",
    whiteSpace: "normal"
  }, {
    id: "arabic-rtl-messages",
    scriptClass: "arabic-rtl",
    text: "\u062A\u0635\u0644 \u0627\u0644\u0631\u0633\u0627\u0626\u0644 \u0627\u0644\u062C\u062F\u064A\u062F\u0629 \u062A\u0628\u0627\u0639\u0627 \u0623\u062B\u0646\u0627\u0621 \u0627\u0644\u0642\u0631\u0627\u0621\u0629. \u064A\u062C\u0628 \u0623\u0646 \u064A\u0628\u0642\u0649 \u0627\u0644\u0633\u0637\u0631 \u0627\u0644\u0638\u0627\u0647\u0631 \u0641\u064A \u0645\u0643\u0627\u0646\u0647 \u062D\u062A\u0649 \u064A\u0642\u0631\u0631 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u0646\u0647\u0627\u064A\u0629.",
    whiteSpace: "normal"
  }],
  AJy = [{
    id: "mixed-rtl-ltr-release",
    scriptClass: "mixed-rtl-ltr",
    text: "\u062A\u0645 \u0646\u0634\u0631 \u0627\u0644\u0625\u0635\u062F\u0627\u0631 v2.4 \u0628\u0639\u062F \u0646\u062C\u0627\u062D build 817\u060C \u0648\u064A\u0645\u0643\u0646 \u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0641\u064A release-notes.md.",
    whiteSpace: "normal"
  }, {
    id: "mixed-rtl-ltr-command",
    scriptClass: "mixed-rtl-ltr",
    text: "\u0634\u063A\u0651\u0644 \u0627\u0644\u0623\u0645\u0631 pnpm test \u062B\u0645 \u0627\u0641\u062A\u062D report.json \u0644\u0644\u062A\u0623\u0643\u062F \u0645\u0646 \u0627\u0644\u0646\u062A\u064A\u062C\u0629. The final status should read passed.",
    whiteSpace: "normal"
  }],
  WSC = [...kJy, ...wJy, ...CJy, ...TJy, ...EJy, ...IJy, ...xJy, ...AJy];
I(), I(), I(), I();