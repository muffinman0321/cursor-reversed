function MJ0(t) {
  const {
      session: e,
      renderHostCard: n
    } = t,
    i = xme(ce => e.host.subscribe(ce), [e.host]),
    r = xme(() => e.host.getSnapshot(), [e.host]),
    s = zQg(i, r, r),
    o = xme(ce => e.geometryEpoch.subscribe(ce), [e.geometryEpoch]),
    a = xme(() => e.geometryEpoch.getRevision(), [e.geometryEpoch]),
    l = zQg(o, a, a),
    [c, u] = $6i(null),
    [d, h] = $6i(null),
    [p, f] = $6i(null),
    [g, _] = $6i(null),
    [b, y] = $6i(null),
    S = eIs(!1),
    k = RJ0(() => {
      const ce = e.runtime.computedHeights;
      return ce === void 0 ? void 0 : ae => ce.getBubbleText(ae);
    }, [e.runtime.computedHeights]),
    w = sJ0({
      source: e.source,
      scrollElement: d,
      epoch: b?.epoch ?? null,
      getBubbleText: k
    }),
    T = nJ0(w),
    I = xme(() => w.getParityCounters(), [w]);
  Bjl(() => (e.runtime.output.onComputedHeightParityChange?.(I), () => {
    e.runtime.output.onComputedHeightParityChange?.(void 0);
  }), [I, e]), Bjl(() => {
    if (c === null) return;
    let ce = -1,
      ae = -1,
      de = -1,
      ue = -1,
      pe = -1,
      me = -1,
      fe = -1;
    const be = () => {
        d === null || g === null || yDe(d) && (de = TJ0({
          scrollElement: d,
          contentShellElement: g
        }, de));
      },
      ge = Me => {
        const Fe = d ?? c;
        for (const we of Me) {
          if (!yDe(we.target)) continue;
          const $e = we.contentBoxSize[0],
            Le = $e?.inlineSize ?? we.contentRect.width,
            qe = $e?.blockSize ?? we.contentRect.height;
          if (we.target === p && (ue = Le), we.target === Fe && (pe = Le, me = qe), we.target === c) {
            const Ue = we.borderBoxSize[0]?.inlineSize ?? we.contentRect.width;
            Math.abs(Ue - fe) >= 1 && (fe = Ue);
          }
          we.target === d && be();
        }
      },
      _e = Me => {
        const Fe = d ?? c;
        Me === "bootstrap" && (ue = p !== null ? p.clientWidth : -1, pe = Fe.clientWidth, me = Fe.clientHeight, fe = e.source.hasHeightTail ? c.getBoundingClientRect().width : -1, be()), e.source.hasHeightTail && fe > 0 && e.source.setHeightTailLayout(EJ0(c, fe));
        const we = ue > 0 ? ue : pe,
          $e = me;
        if (we <= 0 || $e <= 0 || we === ce && $e === ae) return;
        ce = we, ae = $e;
        const Le = e.geometryEpoch.capture(Fe, we),
          qe = e.config.initialViewport ?? {
            mode: {
              kind: "pinned-bottom"
            },
            scrollTopPx: 0,
            viewportHeightPx: $e
          };
        y(Ue => Ue?.epoch.id === Le.id && Ue.initialViewport.scrollTopPx === qe.scrollTopPx && Ue.initialViewport.viewportHeightPx === qe.viewportHeightPx && Ue.initialViewport.mode.kind === qe.mode.kind ? Ue : {
          epoch: Le,
          initialViewport: qe
        });
      };
    S.current || (S.current = !0, _e("bootstrap"));
    const Ee = Qr(c),
      ye = Ee.ResizeObserver;
    if (ye === void 0) return;
    const Te = new ei();
    let Ce = hXg();
    const De = () => {
        Te.clear();
        const Me = ue > 0 ? ue : pe;
        if (Ce.tick({
          widthPx: Me,
          viewportHeightPx: me,
          lastCapturedWidthPx: ce,
          lastCapturedViewportHeightPx: ae
        }).kind === "capture") {
          _e("observed");
          return;
        }
        Te.value = H1(De, void 0, Ee);
      },
      Re = new ye(Me => {
        ge(Me), Te.value || (Ce = hXg(), Te.value = H1(De, void 0, Ee));
      });
    return Re.observe(c), d !== null && Re.observe(d), p !== null && Re.observe(p), () => {
      Re.disconnect(), Te.dispose();
    };
  }, [g, l, p, d, e, c]);
  const A = eIs(void 0),
    P = xme(() => A.current, []),
    M = wJ0({
      session: e,
      getPlaneHandle: P
    }),
    N = eIs(M);
  Bjl(() => {
    N.current = M;
  }, [M]);
  const O = xme(ce => {
      A.current = ce ?? void 0, e.runtime.output.onHandleChange(ce ?? void 0), e.planeHandle.publish(ce ?? void 0), N.current(ce ?? void 0);
    }, [e]),
    U = xme(ce => {
      e.runtime.output.onScrollStateChange(ce), e.currentRowId.publish(ce.currentRowId);
    }, [e]),
    j = xme(ce => {
      e.runtime.output.onHoveredPairIndexChange?.(ce);
    }, [e]),
    $ = xme(ce => {
      w.recordCommittedHeights(ce);
    }, [w]),
    H = xme(() => {
      e.config.onNativeScroll?.();
    }, [e.config]),
    W = e.runtime.output.onInitialVisibleContentReady,
    z = e.runtime.output.onVisibleContentDisturbance,
    K = xme(ce => {
      e.runtime.output.onSidecarContainerChange(ce ?? void 0);
    }, [e]),
    G = xme(() => d ?? c, [d, c]),
    Y = cJ0({
      services: s.uiContextMenuServices,
      getAssistantMessageCopyText: s.getAssistantMessageCopyText,
      getScrollableContainer: G
    }),
    Q = Y.onContextMenu,
    X = eIs(null),
    ee = xme(ce => {
      X.current = ce, u(ce);
    }, []),
    te = xme(() => X.current, []),
    ie = gJ0({
      runtime: e.keyboardNav,
      source: e.source,
      getPlaneHandle: P,
      getRootElement: te
    }),
    re = ie.onKeyDown,
    se = ie.onBlur,
    oe = ie.onClick,
    le = s.hasStandaloneSidecar ? Ujl("div", {
      className: "composer-messages-standalone-sidecar-host",
      ref: K
    }) : void 0;
  return Ujl(Njl.Provider, {
    value: T,
    children: PJ0("div", {
      className: "composer-react-transcript-root",
      "data-perf-surface": "composer-transcript",
      "data-react-transcript-root": "",
      onBlur: se,
      onClick: oe,
      onContextMenu: Q,
      onKeyDown: re,
      ref: ee,
      style: {
        height: e.config.maxHeightPx === void 0 ? "100%" : `${e.config.maxHeightPx}px`,
        minHeight: 0,
        maxHeight: e.config.maxHeightPx === void 0 ? void 0 : `${e.config.maxHeightPx}px`,
        outline: "none"
      },
      tabIndex: e.keyboardNav === void 0 ? void 0 : 0,
      children: [Y.menu, b === null ? null : Ujl(cQ0, {
        bubbleLifecycleConfig: e.config.bubbleLifecycleConfig,
        className: e.config.className,
        contentStyle: {
          marginInline: "auto",
          maxWidth: s.conversationMaxWidthCss,
          width: "100%",
          ...e.config.contentStyle
        },
        conversationContext: s.conversationContext,
        epoch: b.epoch,
        followState: s.followSuspended ? {
          kind: "suspended"
        } : {
          kind: "active"
        },
        handleRef: O,
        initialRevealIntent: e.config.initialRevealIntent,
        initialViewport: b.initialViewport,
        localImages: s.localImages,
        onCommittedRowHeights: $,
        onContentShellElementChange: _,
        onHoveredPairIndexChange: j,
        onInitialVisibleContentReady: W,
        onInteractionSnapshot: U,
        onNativeScroll: H,
        onPlaneContentElementChange: f,
        onScrollElementChange: h,
        onVisibleContentDisturbance: z,
        overscanRows: e.config.overscanRows,
        renderHostCard: n,
        renderHostRow: e.renderHostRow,
        renderTranscriptRowOverride: e.renderTranscriptRowOverride,
        responseComparisonByRowId: s.responseComparisonByRowId,
        revealFallbackMs: e.config.revealFallbackMs,
        revealSettleConfig: e.config.revealSettleConfig,
        scrollRestore: e.scrollRestore,
        source: e.source,
        stickyEnabled: s.stickyEnabled,
        streamInEnter: e.streamInEnter,
        style: {
          height: e.config.maxHeightPx === void 0 ? "100%" : `${e.config.maxHeightPx}px`,
          maxHeight: e.config.maxHeightPx === void 0 ? void 0 : `${e.config.maxHeightPx}px`,
          "--composer-messages-bottom-inset": `${s.bottomInsetPx}px`
        },
        toolApprovalContext: s.toolApprovalContext,
        openExternalFileProtection: s.openExternalFileProtection,
        trailingSidecarHost: le,
        turnFeedback: s.turnFeedback,
        uiContextMenuServices: Y.servicesForRows
      })]
    })
  });
}
var DJ0 = L({
  "ComposerReactTranscriptRoot.react.js"() {
    "use strict";

    E(), qn(), CR(), Ve(), pQ0(), mQ0(), EQg(), uJ0(), vJ0(), CJ0(), NQg(), KTe(), JEs();
  }
});
import { jsx as NJ0 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function VQg({
  session: t,
  renderHostCard: e
}) {
  return NJ0(MJ0, {
    renderHostCard: e,
    session: t
  });
}
var KQg = L({
  "ComposerReactTranscriptHost.react.js"() {
    "use strict";

    E(), DJ0();
  }
});
import { useMemo as YQg } from "./react-runtime/react/esm-index-production.js";
import { jsx as XQg } from "./react-runtime/react/esm-jsx-runtime-production.js";
function QQg(t, e) {
  const n = t8p(jh(HG), t),
    i = YQg(() => n.length === 0 ? i6i : n.map(({
      callId: s,
      anchor: o
    }) => ({
      cardId: s,
      anchor: Z7p(o),
      estimatedHeightPx: ZQg
    })), [n]),
    r = YQg(() => t === void 0 ? void 0 : s => XQg(LJ0, {
      agentId: t,
      callId: s,
      useOpenTranscript: e
    }), [t, e]);
  return {
    hostCards: i,
    renderHostCard: r
  };
}
function LJ0({
  agentId: t,
  callId: e,
  useOpenTranscript: n
}) {
  const i = n(t),
    r = jh(HG),
    s = hFa(r, {
      agentId: t,
      callId: e
    }),
    o = pFa(r, s);
  return s === void 0 || o === void 0 ? null : XQg(p8p, {
    onOpenTranscript: i && (() => i(e)),
    status: o
  });
}
var ZQg,
  JQg = L({
    "realtime-voice-call-card.react.js"() {
      "use strict";

      E(), Rt(), Nc(), hLn(), WG(), ZQg = 58;
    }
  });
import { useLayoutEffect as eZg } from "./react-runtime/react/esm-index-production.js";
import { jsx as OJ0 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function FJ0({
  session: t
}) {
  const e = NN0(eDe),
    {
      hostCards: n,
      renderHostCard: i
    } = QQg(e ? t.source.composerId : void 0, m9g);
  return eZg(() => {
    t.source.setHostCards(n);
  }, [n, t]), eZg(() => () => t.source.setHostCards(i6i), [t]), OJ0(VQg, {
    renderHostCard: i,
    session: t
  });
}
var BJ0 = L({
    "composer-realtime-voice-transcript-host.react.js"() {
      "use strict";

      E(), pN(), KQg(), hLn(), JQg(), WG(), f9g();
    }
  }),
  tZg,
  UJ0 = L({
    "ComposerReactTranscriptHostMount.js"() {
      "use strict";

      E(), Pw(), BJ0(), tZg = tx(FJ0);
    }
  });
function jJ0(t, e, n) {
  return n?.(e) ?? t().selectedBubbleId === e;
}
function $J0() {
  return DT(jjl);
}
var jjl,
  $jl = L({
    "composerMessagesContexts.js"() {
      "use strict";

      E(), _i(), jjl = L3();
    }
  });
function HJ0(t) {
  return Ie(jjl.Provider, {
    get value() {
      return {
        ...t.messageContext,
        autoRunConfig: t.autoRunConfig
      };
    },
    get children() {
      return t.children;
    }
  });
}
var WJ0 = L({
  "VirtualizedComposerProviders.js"() {
    "use strict";

    E(), ut(), $jl();
  }
});
function VZt(t, e) {
  const [n, i] = Yt(ws(() => {
    const r = t();
    return r ? r.value : e;
  }));
  return jn(() => {
    const r = t();
    if (!r) {
      i(() => e);
      return;
    }
    i(() => r.value);
    const s = r.onChange(o => i(() => o));
    Zn(() => s.dispose());
  }), n;
}
function nZg() {
  const t = DT(lKe),
    e = VZt(() => t()?.header.status, "done"),
    n = vt(() => t()?.header.source === "cloud");
  return vt(() => n() && e() === "in_progress");
}
var Hjl = L({
  "useComposerTurnInProgress.js"() {
    "use strict";

    E(), _i(), tut();
  }
});
function GJ0(t) {
  const e = as();
  let n = (() => {
      const o = t.bcId();
      return o ? e.cloudEnvironmentLogService.getStartupLoadingState(o) : void 0;
    })(),
    i = t.bcId();
  const [r, s] = Yt(n?.value);
  return jn(() => {
    const o = t.bcId();
    if (!o) {
      n?.dispose(), n = void 0, i = void 0, s(void 0);
      return;
    }
    (!n || i !== o) && (n?.dispose(), n = e.cloudEnvironmentLogService.getStartupLoadingState(o), i = o, s(n.value));
    const l = n;
    if (!l) return;
    const c = l.onChange(u => {
      s(u);
    });
    Zn(() => {
      c.dispose();
    });
  }), Zn(() => {
    n?.dispose(), n = void 0, i = void 0;
  }), r;
}
var qJ0 = L({
  "useCloudEnvironmentStartupLoadingState.js"() {
    "use strict";

    E(), _i(), Vo();
  }
});
function Wjl(t, e) {
  return t || e;
}
function zJ0({
  shouldShow: t,
  hasToolActivity: e,
  hasCustomMessage: n
}) {
  return t && (!e || n);
}
var VJ0 = L({
  "composerSimulatedThinkingVisibility.js"() {
    "use strict";

    E();
  }
});
function KJ0(t) {
  const e = Hp();
  e.set(H6i, {
    version: 0,
    service: void 0
  });
  const n = ja(e, H6i),
    i = r => {
      e.set(iZg, {
        service: r
      });
    };
  return jn(() => {
    if (!t.isGlass) {
      i(void 0);
      return;
    }
    const r = t.agentReference();
    if (!r || r.isDisposed) {
      i(void 0);
      return;
    }
    const s = r.workspaceFactory.workspace;
    let o;
    const a = c => {
      if (o?.dispose(), o = void 0, !c || r.isDisposed) {
        i(void 0);
        return;
      }
      try {
        const u = c.instantiationService.invokeFunction(p => p.get(_ie)),
          d = new Pt();
        o = d;
        const h = () => {
          if (r.isDisposed) {
            d.dispose(), o === d && (o = void 0), i(void 0);
            return;
          }
          i(u);
        };
        h(), d.add(u.connectionState.onChange(h)), d.add(u.onDidChangeCanCancelConnecting(h));
      } catch {
        i(void 0);
      }
    };
    a(s.value);
    const l = s.onChange(a);
    Zn(() => {
      l.dispose(), o?.dispose();
    });
  }), () => n().service;
}
var H6i,
  iZg,
  YJ0 = L({
    "useAgentWorkspaceConnection.js"() {
      "use strict";

      E(), Fm(), _i(), Ve(), Wpe(), o_(), H6i = ys({
        version: 0,
        service: void 0
      }), iZg = ys(null, (t, e, n) => {
        e(H6i, {
          version: t(H6i).version + 1,
          service: n.service
        });
      });
    }
  });
function XJ0(t) {
  const e = as(),
    n = DT(lKe),
    {
      clientNumericMetricsService: i,
      asyncOperationRegistry: r,
      experimentService: s,
      metricsService: o,
      notificationService: a,
      environmentService: l,
      workbenchEnvironmentService: c,
      composerChatService: u,
      composerDataService: d,
      instantiationService: h
    } = e;
  let p;
  jn(q_([t.isActive, t.composerId, () => d.getComposerDataIfLoaded(t.composerId())?.chatGenerationUUID], ([f, g, _]) => {
    if (!f) return;
    const b = Date.now(),
      y = ws(() => t.isWindDown?.()) === !0,
      S = _ !== void 0 && _ !== p && !y;
    S && (p = _);
    const k = s.getDynamicConfigParam("simulated_thinking_error_timeout", "timeout_ms", {
        disableExposureLog: !1
      }) ?? 0,
      w = k > 0 && !y;
    let T;
    w && (T = setTimeout(() => {
      u.markAgentTurnSimulatedThinkingTimeout(g, k), t.setIsTimedOut?.(!0);
    }, k));
    const I = k && setTimeout(async () => {
      const A = d.getComposerDataIfLoaded(g),
        P = A?.chatGenerationUUID,
        M = A?.latestChatGenerationUUID,
        N = M ?? P,
        O = r.getActiveOperationsWithMetadata(g),
        U = O.map(ee => ee.location),
        j = {
          event_version: "v2",
          client_error_type: "simulated_thinking",
          stuck_location_count: String(U.length),
          force_upload: "forced"
        };
      U.forEach(ee => {
        j[`stuck_${ee}`] = "true";
      });
      const H = O.find(ee => ee.location === "tool_loop_next_datum")?.metadata ?? O.find(ee => ee.metadata)?.metadata,
        W = O.find(ee => ee.metadata?.capabilityName)?.metadata?.capabilityName;
      W && (j.stuck_capability_name = W), c.remoteAuthority && (j.stuck_is_remote = "true", j.stuck_remote_authority = c.remoteAuthority.split("+")[0]);
      let z;
      if (U.includes("request_context_provider_wait")) try {
        const ee = h.invokeFunction(te => te.get(Vbe)).getProviderWaitDiagnostics();
        j.stuck_provider_registry_state = ee.legacyState, j.stuck_provider_had_perauth = String(ee.hadPerauthFulfilled), j.stuck_provider_ms_since_mutation = ee.msSinceLastMutationBucket, j.stuck_provider_legacy_generation = String(ee.legacyGeneration), j.stuck_provider_perauth_count = String(ee.perAuthorityCount), ee.perAuthoritySummary && (j.stuck_provider_perauth_summary = ee.perAuthoritySummary), j.stuck_provider_ms_since_mutation_exact = String(ee.msSinceLastMutation), z = ee.recentMutationsJson;
      } catch {}
      let K, G, Y;
      H && (K = H.enteredAt, G = H.lastToolCallId, Y = H.lastModelCallId, H.lastToolType && (j.last_tool_type = H.lastToolType), H.lastToolName && (j.last_tool_name = H.lastToolName), H.lastAction && (j.last_action = H.lastAction), H.currentStreamingToolId && (j.has_streaming_tool = "true"), H.pendingParallelToolCount !== void 0 && H.pendingParallelToolCount > 0 && (j.pending_parallel_tools = String(H.pendingParallelToolCount)), H.enteredAt && (j.stuck_duration_ms = String(Date.now() - H.enteredAt)), H.waitingForFirstChunk !== void 0 && (j.waiting_for_first_chunk = String(H.waitingForFirstChunk)), H.totalChunksReceived !== void 0 && (j.total_chunks_received = String(H.totalChunksReceived)), H.lastChunkReceivedAt !== void 0 && (j.time_since_last_chunk_ms = String(Date.now() - H.lastChunkReceivedAt)), H.streamStartedAt !== void 0 && (j.stream_duration_ms = String(Date.now() - H.streamStartedAt)), H.lastChunkIntervalMs !== void 0 && (j.last_chunk_interval_ms = String(H.lastChunkIntervalMs)), H.avgChunkIntervalMs !== void 0 && (j.avg_chunk_interval_ms = String(H.avgChunkIntervalMs)));
      const Q = t.message() ?? "Planning next moves";
      let X;
      try {
        X = await (n()?.workspaceFactory.workspace.value?.instantiationService ?? h).invokeFunction(re => re.get(D3i)).getLiveRequestTraceAttachment({
          requestId: N,
          composerId: g
        });
      } catch {
        X = void 0;
      }
      mv(new Error(`Simulated thinking: ${Q}`), {
        attachments: X ? [X] : [],
        captureContext: {
          tags: j,
          extra: {
            reason: Q,
            message: t.message(),
            composerId: g,
            requestId: N,
            chatGenerationUUID: P,
            latestChatGenerationUUID: M,
            stuckEnteredAt: K,
            lastToolCallId: G,
            lastModelCallId: Y,
            stuckLocations: U,
            operationsWithMetadata: JSON.stringify(O),
            providerRecentMutations: z
          }
        }
      }), (!l.isBuilt || l.isExtensionDevelopment) && a.info(`Simulated thinking exceeded timeout (${Q}). Sentry event captured.`);
    }, k);
    Zn(() => {
      if (i.report("client.simulated_thinking_duration_ms", Date.now() - b), S) {
        const A = d.getComposerDataIfLoaded(g),
          P = A?.subagentInfo?.parentComposerId;
        o.distribution({
          stat: rZg,
          value: Date.now() - b,
          tags: {
            surface_kind: A ? jDf({
              composer: A,
              parentComposer: P !== void 0 ? d.getComposerDataIfLoaded(P) : void 0
            }) : "agent"
          }
        });
      }
      clearTimeout(I), T !== void 0 && clearTimeout(T), t.setIsTimedOut?.(!1);
    });
  }));
}
var rZg,
  QJ0 = L({
    "useSimulatedThinkingObservability.js"() {
      "use strict";

      E(), _i(), Zw(), Vo(), Y1s(), PJ(), tut(), lTe(), rZg = "composer.submitChat.firstVisibleResponseMs";
    }
  });
function ZJ0() {
  const [t, e] = Yt(Ut.document.visibilityState === "visible"),
    n = () => {
      e(Ut.document.visibilityState === "visible");
    };
  return Ut.document.addEventListener("visibilitychange", n), Zn(() => {
    Ut.document.removeEventListener("visibilitychange", n);
  }), t;
}
function JJ0(t) {
  const e = as(),
    n = DT(lKe),
    i = ZJ0(),
    r = () => {
      const Me = t.backgroundComposerData?.();
      if (Me) return Me;
      const Fe = t.currentComposer().createdFromBackgroundAgent?.bcId;
      if (Fe) return e.backgroundComposerDataService.data.backgroundComposers.find(we => we.bcId === Fe);
    },
    [s, o] = Yt(void 0),
    a = vt(() => {
      const Me = t.currentComposer();
      return Me.connectionState !== "reconnecting" ? !1 : Xt0({
        originatingRequestId: Me.reconnectTrigger?.originatingRequestId,
        currentRequestId: Me.latestChatGenerationUUID ?? Me.chatGenerationUUID
      });
    }),
    l = KJ0({
      isGlass: e.workbenchEnvironmentService.isGlass === !0,
      agentReference: n
    }),
    c = vt(() => {
      const Me = l()?.connectionState.value;
      return Me === "reconnecting" || Me === "repairing";
    }),
    u = vt(() => l()?.canCancelConnecting ?? !1),
    d = vt(() => {
      const Me = n()?.workspaceIdentifier ?? t.currentComposer().workspaceIdentifier;
      return Me === void 0 ? void 0 : N0(e.workspaceMetadataService, Me);
    }),
    h = vt(() => c() && P_l(d())),
    p = vt(() => {
      const Me = t.currentComposer();
      return !!Me.pendingBackgroundAgent && !Me.createdFromBackgroundAgent?.bcId;
    }),
    f = vt(() => t.currentComposer().localWorktreeSetupState !== void 0),
    g = vt(() => t.currentComposer().createdFromBackgroundAgent?.bcId),
    _ = GJ0({
      bcId: g
    }),
    b = vt(() => {
      const Me = r();
      return Me?.hasStartedVm !== !0 || Me.status !== Io.RUNNING && Me.status !== Io.CREATING ? !1 : _()?.substates.completion.startupCompleted !== !0;
    }),
    y = nZg(),
    S = VZt(() => n()?.header.pinnedWorkerOffline, !1),
    k = VZt(() => n()?.header.privateWorkerDisplayName, void 0),
    w = vt(() => S() && y()),
    T = vt(() => {
      const Me = t.chatStatus();
      return y() && (Me === "completed" || Me === "applying");
    }),
    [I, A] = Yt(!1),
    [P, M] = Yt(void 0),
    [N, O] = Yt(!1),
    [U, j] = Yt(!1),
    [$, H] = Yt(void 0),
    [W, z] = Yt(void 0),
    K = N2("rate_limited_reconnect_message_kill_switch"),
    G = AMi("rate_limited_reconnect_message_config", "message"),
    Y = vt(() => Jt0({
      isReconnectingForCurrentRequest: a(),
      trigger: t.currentComposer().reconnectTrigger,
      killSwitchEnabled: K()
    })),
    Q = vt(() => {
      const Me = t.currentComposer().pendingCloudInterruptAtMs;
      return Me === void 0 || Date.now() - Me > sZg ? !1 : t.chatStatus() === "generating";
    }),
    X = vt(() => Q() && !a() && !h()),
    ee = vt(() => {
      if (a() || h()) return Y() ? G() : iRi;
      if (X()) return P8r;
      if (w()) return Ue0(k());
      if (p()) return "Starting environment setup";
      if (I()) return !!t.currentComposer().createdFromBackgroundAgent?.bcId ? Agl : CRf;
      const Me = $();
      if (Me) return Me;
      const Fe = P();
      if (Fe === "canvas") return TRf;
      if (Fe === "visualization") return ERf;
      const we = eIa(t.currentComposer().subagentInfo?.subagentTypeName);
      if (we) return we;
      if (W() !== void 0) return Gjl;
      if (U()) return "Taking longer than expected\u2026";
      if (T()) return STa;
    }),
    te = vt(() => {
      const Me = ee();
      return Me !== void 0 && Me === $();
    }),
    ie = vt(() => {
      if (ee() === Gjl) return W();
    });
  let re;
  jn(() => {
    const Me = t.currentComposer().composerId;
    re && (re.dispose(), re = void 0);
    const we = e.instantiationService.invokeFunction($e => $e.get(s5)).getWaitingForMachineObservable(Me);
    if (we) {
      re = we.onChange(Le => {
        Le.state === "fulfilled" && A((Le.value ?? 0) > 0);
      });
      const $e = we.getState();
      $e.state === "fulfilled" && A(($e.value ?? 0) > 0);
    }
    Zn(() => {
      re && (re.dispose(), re = void 0);
    });
  });
  const se = N2("show_dev_only_ttft_warning");
  let oe, le, ce, ae;
  const de = vt(() => {
      const Me = t.lastPairAiHeaders();
      if (!t.hasAnyPair()) return {
        hasBubble: !1,
        hasText: !1,
        isThinking: !1,
        isSummarization: !1
      };
      if (Me.length === 0) return {
        hasBubble: !1,
        hasText: !1,
        isThinking: !1,
        isSummarization: !1
      };
      let Fe = Me[Me.length - 1];
      if (Me.length > 1) {
        const $e = ws(() => e.composerDataService.getComposerBubbleUntracked(t.composerDataHandle(), Fe.bubbleId));
        !$e?.text && $e?.capabilityType === void 0 && !$e?.thinking?.text && (Fe = Me[Me.length - 2]);
      }
      const we = e.composerDataService.getComposerBubble(t.composerDataHandle(), Fe.bubbleId);
      return {
        hasBubble: we !== void 0,
        hasText: !!we?.text,
        isThinking: we?.capabilityType === lo.THINKING || !!we?.thinking?.text,
        isSummarization: we?.capabilityType === lo.SUMMARIZATION
      };
    }, void 0, {
      equals: (Me, Fe) => Me.hasBubble === Fe.hasBubble && Me.hasText === Fe.hasText && Me.isThinking === Fe.isThinking && Me.isSummarization === Fe.isSummarization
    }),
    ue = vt(() => {
      const Me = r();
      return Me ? Me.status === Io.RUNNING || Me.status === Io.CREATING : (t.currentComposer().createdFromBackgroundAgent?.bcId, t.chatStatus() === "generating");
    }),
    pe = vt(() => {
      if (!t.currentComposer().createdFromBackgroundAgent?.bcId) return !1;
      const Fe = r();
      return Fe ? Fe.hasStartedVm !== !0 : !0;
    }),
    me = vt(() => {
      if (!t.currentComposer().createdFromBackgroundAgent?.bcId) return !0;
      const Fe = r();
      return Fe ? Fe.hasStartedVm === !0 : !1;
    }),
    fe = Wse(() => [...(t.currentComposer().generatingBubbleIds ?? [])], (Me, Fe) => Fe.includes(Me)),
    be = vt(() => {
      const Me = e.composerDataService.getLastBubble(t.composerDataHandle());
      return Me?.capabilityType !== lo.SUMMARIZATION ? !1 : fe(Me.bubbleId);
    }),
    ge = vt(() => ee() !== void 0);
  jn(q_([() => t.lastPairAiHeaders(), ue, () => t.pendingDecisionGroup(), de, pe, me, b, be, () => t.isActiveHiddenCommitReminderTurn(), ge, i], ([Me, Fe, we, $e, Le, qe, Ue, Pe, Oe, Je, it]) => {
    ce !== void 0 && (clearInterval(ce), ce = void 0), ae !== void 0 && (clearTimeout(ae), ae = void 0);
    const rt = $e.hasText || $e.isThinking || $e.isSummarization && Pe;
    if (!ws(() => t.hasAnyPair()) || !Fe || Oe || rt || Le || qe === !1 || Ue) {
      o(void 0), M(void 0), O(!1);
      return;
    }
    const nt = new Set(we?.map(ot => ot.toolCallId) ?? []);
    let ze = 0;
    const ct = new Set(),
      ht = ot => ot.some(gt => gt.grouping?.toolFormerTool !== void 0);
    let xe = Wjl(!1, ht(Me));
    const lt = ot => {
        const gt = e.composerDataService.getComposerBubbleUntracked(t.composerDataHandle(), ot);
        if (gt?.capabilityType !== lo.TOOL_FORMER || !gt.toolFormerData) return {
          isIncomplete: !1,
          isPendingDecision: !1,
          internalFileKind: void 0,
          hasToolActivity: !1
        };
        const pt = gt.toolFormerData,
          mt = pt.status === "loading" ? sXm(pt) : void 0,
          bt = pt.tool === St.RUN_TERMINAL_COMMAND_V2 && (pt.additionalData?.status === "pending" || pt.additionalData?.status === "loading" || pt.additionalData?.status === "running");
        return {
          isIncomplete: pt.status === "loading" && mt === void 0 || bt,
          isPendingDecision: pt.toolCallId !== void 0 && nt.has(pt.toolCallId),
          internalFileKind: mt,
          hasToolActivity: !0
        };
      },
      He = () => {
        if (!Fe) return {
          shouldShow: !1,
          shouldMonitorIncompleteToolCalls: !1,
          shouldMonitorPendingDecisions: !1,
          inFlightInternalFileKind: void 0,
          hasToolActivity: xe
        };
        let ot = !1,
          gt = !1,
          pt;
        const mt = Me;
        if (mt.length > 0) {
          let It = mt[mt.length - 1];
          if (mt.length > 1) {
            const Tt = e.composerDataService.getComposerBubbleUntracked(t.composerDataHandle(), It.bubbleId);
            !Tt?.text && Tt?.capabilityType === void 0 && !Tt?.thinking?.text && (It = mt[mt.length - 2]);
          }
          const Et = e.composerDataService.getComposerBubbleUntracked(t.composerDataHandle(), It.bubbleId);
          if (Et?.thinking?.text || Et?.text) return {
            shouldShow: !1,
            shouldMonitorIncompleteToolCalls: !1,
            shouldMonitorPendingDecisions: !1,
            inFlightInternalFileKind: void 0,
            hasToolActivity: xe
          };
        }
        ze > mt.length && (ze = 0, ct.clear(), xe = Wjl(!1, ht(mt)));
        const bt = It => {
          const Et = lt(It);
          Et.isIncomplete || Et.internalFileKind !== void 0 || Et.isPendingDecision ? ct.add(It) : ct.delete(It), Et.isIncomplete && (ot = !0), Et.internalFileKind !== void 0 && (pt = Et.internalFileKind), Et.isPendingDecision && (gt = !0), xe = Wjl(xe, Et.hasToolActivity);
        };
        for (const It of Array.from(ct)) bt(It);
        for (let It = ze; It < mt.length; It++) {
          const Et = mt[It];
          Et && bt(Et.bubbleId);
        }
        return ze = mt.length, {
          shouldShow: !ot && !gt,
          shouldMonitorIncompleteToolCalls: ot,
          shouldMonitorPendingDecisions: gt,
          inFlightInternalFileKind: pt,
          hasToolActivity: xe
        };
      },
      Ne = () => {
        const ot = He();
        M(ot.inFlightInternalFileKind), ot.shouldShow && ae === void 0 ? ae = window.setTimeout(() => {
          const pt = He();
          M(pt.inFlightInternalFileKind), O(pt.shouldShow), zJ0({
            shouldShow: pt.shouldShow,
            hasToolActivity: pt.hasToolActivity,
            hasCustomMessage: Je
          }) ? (o("recheckResult.shouldShow"), ae = void 0) : (ae = void 0, o(void 0));
        }, wRf) : ot.shouldShow || (ae !== void 0 && (clearTimeout(ae), ae = void 0), O(!1), o(void 0));
        const gt = ot.shouldMonitorIncompleteToolCalls || ot.shouldMonitorPendingDecisions || ot.inFlightInternalFileKind !== void 0;
        return !gt && ce !== void 0 && (clearInterval(ce), ce = void 0), gt;
      };
    Ne() && it && (ce = window.setInterval(Ne, 100)), Zn(() => {
      ce !== void 0 && clearInterval(ce), ae !== void 0 && clearTimeout(ae);
    });
  }));
  const _e = vt(() => {
      if (t.isActiveHiddenCommitReminderTurn() || !t.hasAnyPair() || f()) return;
      if (a() || h()) return "reconnecting";
      const Me = s();
      if (Me !== void 0) return Me;
      if (T()) return "cloud-wind-down";
    }),
    Ee = vt(() => _e()),
    ye = vt(() => (ee() === iRi || Y()) && Ee() !== void 0);
  jn(q_(ye, (Me, Fe) => {
    !Me || Fe || en0({
      flavor: "normal",
      composerId: t.currentComposer().composerId,
      composerDataService: e.composerDataService
    });
  })), jn(() => {
    t.isActiveHiddenCommitReminderTurn() && o(void 0);
  }), jn(q_([_e, se, () => t.currentComposer().chatGenerationUUID], ([Me, Fe]) => {
    if (oe !== void 0 && (clearInterval(oe), oe = void 0), !Fe || !Me) {
      H(void 0);
      return;
    }
    le = Date.now();
    const we = () => {
      const Le = ((Date.now() - (le ?? Date.now())) / 1e3).toFixed(1);
      H(`TTFT ${Le}s [Dev only]`);
    };
    we(), oe = window.setInterval(we, 100), Zn(() => {
      oe !== void 0 && (clearInterval(oe), oe = void 0);
    });
  }));
  const Te = AMn(Mpe, "group"),
    Ce = N2("limit_hit_ui_kill_switch"),
    De = vt(() => PCe({
      group: Te(),
      killSwitch: Ce(),
      isEnterprise: e.cursorAuthenticationService.reactiveMembershipType() === Ur.ENTERPRISE
    }));
  let Re;
  return jn(q_([_e, () => t.currentComposer().chatGenerationUUID, () => e.usageLimitPolicyStatusService.status()?.isInSlowPool === !0, () => e.usageLimitPolicyStatusService.status()?.slownessMs, De], ([Me,, Fe, we, $e]) => {
    Re !== void 0 && (clearInterval(Re), Re = void 0);
    const Le = typeof we == "number" && we > 0 ? Math.ceil(we / 1e3) : 0;
    if (Me === void 0 || !Fe || !$e || Le <= 0) {
      z(void 0);
      return;
    }
    const qe = Date.now(),
      Ue = () => {
        const Pe = Math.floor((Date.now() - qe) / 1e3),
          Oe = Le - Pe;
        if (Oe <= 0) {
          z(void 0), Re !== void 0 && (clearInterval(Re), Re = void 0);
          return;
        }
        z(Oe);
      };
    Ue(), Re = window.setInterval(Ue, 1e3), Zn(() => {
      Re !== void 0 && (clearInterval(Re), Re = void 0);
    });
  })), XJ0({
    isActive: () => (N() || T()) && !w(),
    message: ee,
    composerId: () => t.currentComposer().composerId,
    isWindDown: T,
    setIsTimedOut: j
  }), {
    simulatedThinkingForRender: Ee,
    customSimulatedThinkingMessage: ee,
    customSimulatedThinkingMessageUpdatesInPlace: te,
    customSimulatedThinkingWaitSeconds: ie,
    isRateLimitedRetryShimmer: Y,
    isInterruptingShimmer: X,
    canCancelConnecting: u,
    workspaceRemoteAuthority: d,
    cancelConnecting: () => l()?.cancelConnecting()
  };
}
var Gjl,
  sZg,
  eew = L({
    "useComposerSimulatedThinking.js"() {
      "use strict";

      E(), Rt(), _i(), Hu(), og(), Lu(), Ns(), Hm(), Ebe(), ORi(), Bh(), qJ0(), Vo(), c5(), C$(), tut(), UEt(), Fqe(), T2f(), Zal(), VJ0(), YJ0(), Hjl(), QJ0(), Gjl = "We'll send this in", sZg = 30 * 6e4;
    }
  });
function oZg(t) {
  const e = as(),
    n = () => t.enabled?.() ?? !0,
    i = a => a ? e.cloudEnvironmentLogService.peekState(a) : void 0;
  let r = (() => {
    const a = t.bcId();
    return n() && a ? e.cloudEnvironmentLogService.getState(a) : void 0;
  })();
  const [s, o] = Yt(r?.value ?? i(t.bcId()));
  return jn(() => {
    const a = t.bcId();
    if (!a) {
      r?.dispose(), r = void 0, o(void 0);
      return;
    }
    if (!n()) {
      r?.dispose(), r = void 0;
      const u = i(a);
      if (u !== void 0) {
        o(u);
        return;
      }
      s()?.bcId !== a && o(void 0);
      return;
    }
    r?.value.bcId !== a && (r?.dispose(), r = e.cloudEnvironmentLogService.getState(a), o(r.value));
    const l = r;
    if (!l) return;
    const c = l.onChange(u => {
      o(u);
    });
    Zn(() => {
      c.dispose();
    });
  }), Zn(() => {
    r?.dispose(), r = void 0;
  }), s;
}
var aZg = L({
  "useCloudEnvironmentLogState.js"() {
    "use strict";

    E(), _i(), Vo();
  }
});
function qjl(t) {
  const e = t.isKilled !== !0 && (t.status === void 0 || t.status === Io.UNSPECIFIED || t.status === Io.CREATING || t.status === Io.RUNNING),
    {
      firstAgentOutputAtMs: n,
      runCreatedAtMs: i
    } = t;
  return {
    isPrivateWorkerRun: t.usePrivateWorker === !0,
    isAwaitingFirstOutput: e && !t.hasAgentOutput,
    privateWorkerSetupSpan: i !== void 0 && i > 0 && n !== void 0 && n >= i ? {
      startMs: i,
      endMs: n
    } : void 0
  };
}
function tew(t) {
  const e = oZg({
    bcId: t.bcId
  });
  return {
    view: vt(() => zjl(e(), t.composeOptions?.())),
    logsForBucket: r => cZg(e(), r)
  };
}
function lZg(t) {
  return t?.isSimulatingWaterfall === !0 ? void 0 : t?.startupLoadingState;
}
function zjl(t, e) {
  const n = t?.waterfallState,
    i = t?.isSimulatingWaterfall === !0,
    r = lZg(t),
    s = (n?.spans.length ?? 0) > 0,
    o = !s && (e?.isPrivateWorkerRun === !0 || r?.substates.waitingForWorker.show === !0),
    a = o && e?.isAwaitingFirstOutput === !0,
    l = n ? g$f(n) : void 0,
    c = rew(r),
    u = [...(l?.buckets ?? []), ...c].sort((T, I) => (T.startedAtMs ?? 0) - (I.startedAtMs ?? 0)),
    {
      visibleBuckets: d,
      activeBucketSpanId: h
    } = Sg0(u),
    p = u.some(T => T.status === "error"),
    f = u.some(T => T.status === "running"),
    g = u.reduce((T, I) => T + I.warningCount, 0),
    _ = !a && (r?.substates.completion.startupCompleted === !0 || r?.status === "completed"),
    b = vg0({
      hasWaterfallSpans: s,
      waterfallModelComplete: l?.isComplete ?? !1,
      legacyStartupCompleted: _,
      hasRunningBucket: f,
      hasContent: u.length > 0
    }),
    y = p ? "failed" : b && u.length > 0 ? g > 0 ? "ready-with-warnings" : "ready" : "setting-up",
    S = u.find(T => T.status === "error"),
    k = o && !p ? b ? e?.privateWorkerSetupSpan : void 0 : aew(l?.totalSpan, u, b || p),
    w = k === void 0 ? void 0 : Math.max(0, k.endMs - k.startMs);
  return {
    buckets: d,
    activeBucketSpanId: h,
    overallStatus: y,
    headerLabel: iew(y),
    totalSpan: k,
    totalDurationMs: w,
    totalDurationLabel: w === void 0 ? void 0 : CCi(w),
    totalWarningCount: g,
    isComplete: b,
    expandedSpanIds: S === void 0 ? [] : [S.spanId],
    hasContent: u.length > 0,
    isSimulating: i,
    isAwaitingPrivateWorkerOutput: a
  };
}
function cZg(t, e) {
  const n = [],
    i = e.logs.map((r, s) => ({
      id: s,
      text: uZg(r.message),
      kind: r.message.startsWith("$ ") ? "command" : r.level === "error" ? "stderr" : "stdout"
    })).filter(r => r.text.length > 0);
  return i.length > 0 && n.push({
    id: `${e.spanId}:spans`,
    lines: i
  }), n.push(...sew(lZg(t), e.categoryKey)), n;
}