function EnS(e) {
  const t = Ug();
  t.set(hwr, {
    version: 0,
    service: void 0
  });
  const n = $a(t, hwr),
    i = r => {
      t.set(TnS, {
        service: r
      });
    };
  return sn(() => {
    if (!e.isGlass) {
      i(void 0);
      return;
    }
    const r = e.agentReference();
    if (!r || r.isDisposed) {
      i(void 0);
      return;
    }
    const s = r.workspaceFactory.workspace;
    let o;
    const a = l => {
      if (o?.dispose(), o = void 0, !l || r.isDisposed) {
        i(void 0);
        return;
      }
      try {
        const u = l.instantiationService.invokeFunction(g => g.get(Y7e)),
          h = new We();
        o = h;
        const p = () => {
          if (r.isDisposed) {
            h.dispose(), o === h && (o = void 0), i(void 0);
            return;
          }
          i(u);
        };
        p(), h.add(u.connectionState.onChange(p)), h.add(u.onDidChangeCanCancelConnecting(p));
      } catch {
        i(void 0);
      }
    };
    a(s.value);
    const c = s.onChange(a);
    Rn(() => {
      c.dispose(), o?.dispose();
    });
  }), () => n().service;
}
I(), ti(), Lk(), ho(), vz(), bye();
var InS = "composer.submitChat.firstVisibleResponseMs";
function xnS(e) {
  const t = xr(),
    n = gk(uat),
    {
      clientNumericMetricsService: i,
      asyncOperationRegistry: r,
      experimentService: s,
      metricsService: o,
      notificationService: a,
      environmentService: c,
      workbenchEnvironmentService: l,
      composerChatService: u,
      composerDataService: h,
      instantiationService: p
    } = t;
  let g;
  sn(xv([e.isActive, e.composerId, () => h.getComposerDataIfLoaded(e.composerId())?.chatGenerationUUID], ([f, v, b]) => {
    if (!f) return;
    const y = Date.now(),
      w = yr(() => e.isWindDown?.()) === !0,
      E = b !== void 0 && b !== g && !w;
    E && (g = b);
    const x = s.getDynamicConfigParam("simulated_thinking_error_timeout", "timeout_ms", {
        disableExposureLog: !1
      }) ?? 0,
      A = x > 0 && !w;
    let M;
    A && (M = setTimeout(() => {
      u.markAgentTurnSimulatedThinkingTimeout(v, x), e.setIsTimedOut?.(!0);
    }, x));
    const D = x && setTimeout(async () => {
      const L = h.getComposerDataIfLoaded(v),
        O = L?.chatGenerationUUID,
        F = L?.latestChatGenerationUUID,
        H = F ?? O,
        B = r.getActiveOperationsWithMetadata(v),
        G = B.map(ne => ne.location),
        j = {
          event_version: "v2",
          client_error_type: "simulated_thinking",
          stuck_location_count: String(G.length),
          force_upload: "forced"
        };
      G.forEach(ne => {
        j[`stuck_${ne}`] = "true";
      });
      const z = B.find(ne => ne.location === "tool_loop_next_datum")?.metadata ?? B.find(ne => ne.metadata)?.metadata,
        Y = B.find(ne => ne.metadata?.capabilityName)?.metadata?.capabilityName;
      Y && (j.stuck_capability_name = Y), l.remoteAuthority && (j.stuck_is_remote = "true", j.stuck_remote_authority = l.remoteAuthority.split("+")[0]);
      let Z;
      if (G.includes("request_context_provider_wait")) try {
        const ne = p.invokeFunction(oe => oe.get(mae)).getProviderWaitDiagnostics();
        j.stuck_provider_registry_state = ne.legacyState, j.stuck_provider_had_perauth = String(ne.hadPerauthFulfilled), j.stuck_provider_ms_since_mutation = ne.msSinceLastMutationBucket, j.stuck_provider_legacy_generation = String(ne.legacyGeneration), j.stuck_provider_perauth_count = String(ne.perAuthorityCount), ne.perAuthoritySummary && (j.stuck_provider_perauth_summary = ne.perAuthoritySummary), j.stuck_provider_ms_since_mutation_exact = String(ne.msSinceLastMutation), Z = ne.recentMutationsJson;
      } catch {}
      let X, K, Q;
      z && (X = z.enteredAt, K = z.lastToolCallId, Q = z.lastModelCallId, z.lastToolType && (j.last_tool_type = z.lastToolType), z.lastToolName && (j.last_tool_name = z.lastToolName), z.lastAction && (j.last_action = z.lastAction), z.currentStreamingToolId && (j.has_streaming_tool = "true"), z.pendingParallelToolCount !== void 0 && z.pendingParallelToolCount > 0 && (j.pending_parallel_tools = String(z.pendingParallelToolCount)), z.enteredAt && (j.stuck_duration_ms = String(Date.now() - z.enteredAt)), z.waitingForFirstChunk !== void 0 && (j.waiting_for_first_chunk = String(z.waitingForFirstChunk)), z.totalChunksReceived !== void 0 && (j.total_chunks_received = String(z.totalChunksReceived)), z.lastChunkReceivedAt !== void 0 && (j.time_since_last_chunk_ms = String(Date.now() - z.lastChunkReceivedAt)), z.streamStartedAt !== void 0 && (j.stream_duration_ms = String(Date.now() - z.streamStartedAt)), z.lastChunkIntervalMs !== void 0 && (j.last_chunk_interval_ms = String(z.lastChunkIntervalMs)), z.avgChunkIntervalMs !== void 0 && (j.avg_chunk_interval_ms = String(z.avgChunkIntervalMs)));
      const te = e.message() ?? "Planning next moves";
      let ee;
      try {
        ee = await (n()?.workspaceFactory.workspace.value?.instantiationService ?? p).invokeFunction(le => le.get(Q_r)).getLiveRequestTraceAttachment({
          requestId: H,
          composerId: v
        });
      } catch {
        ee = void 0;
      }
      Jm(new Error(`Simulated thinking: ${te}`), {
        attachments: ee ? [ee] : [],
        captureContext: {
          tags: j,
          extra: {
            reason: te,
            message: e.message(),
            composerId: v,
            requestId: H,
            chatGenerationUUID: O,
            latestChatGenerationUUID: F,
            stuckEnteredAt: X,
            lastToolCallId: K,
            lastModelCallId: Q,
            stuckLocations: G,
            operationsWithMetadata: JSON.stringify(B),
            providerRecentMutations: Z
          }
        }
      }), (!c.isBuilt || c.isExtensionDevelopment) && a.info(`Simulated thinking exceeded timeout (${te}). Sentry event captured.`);
    }, x);
    Rn(() => {
      if (i.report("client.simulated_thinking_duration_ms", Date.now() - y), E) {
        const L = h.getComposerDataIfLoaded(v),
          O = L?.subagentInfo?.parentComposerId;
        o.distribution({
          stat: InS,
          value: Date.now() - y,
          tags: {
            surface_kind: L ? p5h({
              composer: L,
              parentComposer: O !== void 0 ? h.getComposerDataIfLoaded(O) : void 0
            }) : "agent"
          }
        });
      }
      clearTimeout(D), M !== void 0 && clearTimeout(M), e.setIsTimedOut?.(!1);
    });
  }));
}
var Him = "We'll send this in",
  AnS = 30 * 6e4;
function RnS() {
  const [e, t] = $t(rn.document.visibilityState === "visible"),
    n = () => {
      t(rn.document.visibilityState === "visible");
    };
  return rn.document.addEventListener("visibilitychange", n), Rn(() => {
    rn.document.removeEventListener("visibilitychange", n);
  }), e;
}
function MnS(e) {
  const t = xr(),
    n = gk(uat),
    i = RnS(),
    r = () => {
      const Qe = e.backgroundComposerData?.();
      if (Qe) return Qe;
      const lt = e.currentComposer().createdFromBackgroundAgent?.bcId;
      if (lt) return t.backgroundComposerDataService.data.backgroundComposers.find(xe => xe.bcId === lt);
    },
    [s, o] = $t(void 0),
    a = He(() => {
      const Qe = e.currentComposer();
      return Qe.connectionState !== "reconnecting" ? !1 : ER_({
        originatingRequestId: Qe.reconnectTrigger?.originatingRequestId,
        currentRequestId: Qe.latestChatGenerationUUID ?? Qe.chatGenerationUUID
      });
    }),
    c = EnS({
      isGlass: t.workbenchEnvironmentService.isGlass === !0,
      agentReference: n
    }),
    l = He(() => {
      const Qe = c()?.connectionState.value;
      return Qe === "reconnecting" || Qe === "repairing";
    }),
    u = He(() => c()?.canCancelConnecting ?? !1),
    h = He(() => {
      const Qe = n()?.workspaceIdentifier ?? e.currentComposer().workspaceIdentifier;
      return Qe === void 0 ? void 0 : Jte(t.workspaceMetadataService, Qe);
    }),
    p = He(() => l() && yPo(h())),
    g = He(() => {
      const Qe = e.currentComposer();
      return !!Qe.pendingBackgroundAgent && !Qe.createdFromBackgroundAgent?.bcId;
    }),
    f = He(() => e.currentComposer().localWorktreeSetupState !== void 0),
    v = He(() => e.currentComposer().createdFromBackgroundAgent?.bcId),
    b = wnS({
      bcId: v
    }),
    y = He(() => {
      const Qe = r();
      return Qe?.hasStartedVm !== !0 || Qe.status !== yo.RUNNING && Qe.status !== yo.CREATING ? !1 : b()?.substates.completion.startupCompleted !== !0;
    }),
    w = $im(),
    E = MAt(() => n()?.header.pinnedWorkerOffline, !1),
    x = MAt(() => n()?.header.privateWorkerDisplayName, void 0),
    A = He(() => E() && w()),
    M = He(() => {
      const Qe = e.chatStatus();
      return w() && (Qe === "completed" || Qe === "applying");
    }),
    [D, L] = $t(!1),
    [O, F] = $t(void 0),
    [H, B] = $t(!1),
    [G, j] = $t(!1),
    [q, z] = $t(void 0),
    [Y, Z] = $t(void 0),
    X = iI("rate_limited_reconnect_message_kill_switch"),
    K = m8n("rate_limited_reconnect_message_config", "message"),
    Q = He(() => AR_({
      isReconnectingForCurrentRequest: a(),
      trigger: e.currentComposer().reconnectTrigger,
      killSwitchEnabled: X()
    })),
    te = He(() => {
      const Qe = e.currentComposer().pendingCloudInterruptAtMs;
      return Qe === void 0 || Date.now() - Qe > AnS ? !1 : e.chatStatus() === "generating";
    }),
    ee = He(() => te() && !a() && !p()),
    ne = He(() => {
      if (a() || p()) return Q() ? K() : f6n;
      if (ee()) return B2s;
      if (A()) return lA_(x());
      if (g()) return "Starting environment setup";
      if (D()) return !!e.currentComposer().createdFromBackgroundAgent?.bcId ? DMo : $2h;
      const Qe = q();
      if (Qe) return Qe;
      const lt = O();
      if (lt === "canvas") return H2h;
      if (lt === "visualization") return W2h;
      const xe = nsu(e.currentComposer().subagentInfo?.subagentTypeName);
      if (xe) return xe;
      if (Y() !== void 0) return Him;
      if (G()) return "Taking longer than expected\u2026";
      if (M()) return onu;
    }),
    oe = He(() => {
      const Qe = ne();
      return Qe !== void 0 && Qe === q();
    }),
    ce = He(() => {
      if (ne() === Him) return Y();
    });
  let le;
  sn(() => {
    const Qe = e.currentComposer().composerId;
    le && (le.dispose(), le = void 0);
    const xe = t.instantiationService.invokeFunction(rt => rt.get(S4)).getWaitingForMachineObservable(Qe);
    if (xe) {
      le = xe.onChange(Ue => {
        Ue.state === "fulfilled" && L((Ue.value ?? 0) > 0);
      });
      const rt = xe.getState();
      rt.state === "fulfilled" && L((rt.value ?? 0) > 0);
    }
    Rn(() => {
      le && (le.dispose(), le = void 0);
    });
  });
  const ue = iI("show_dev_only_ttft_warning");
  let de, pe, fe, me;
  const Ce = He(() => {
      const Qe = e.lastPairAiHeaders();
      if (!e.hasAnyPair()) return {
        hasBubble: !1,
        hasText: !1,
        isThinking: !1,
        isSummarization: !1
      };
      if (Qe.length === 0) return {
        hasBubble: !1,
        hasText: !1,
        isThinking: !1,
        isSummarization: !1
      };
      let lt = Qe[Qe.length - 1];
      if (Qe.length > 1) {
        const rt = yr(() => t.composerDataService.getComposerBubbleUntracked(e.composerDataHandle(), lt.bubbleId));
        !rt?.text && rt?.capabilityType === void 0 && !rt?.thinking?.text && (lt = Qe[Qe.length - 2]);
      }
      const xe = t.composerDataService.getComposerBubble(e.composerDataHandle(), lt.bubbleId);
      return {
        hasBubble: xe !== void 0,
        hasText: !!xe?.text,
        isThinking: xe?.capabilityType === fs.THINKING || !!xe?.thinking?.text,
        isSummarization: xe?.capabilityType === fs.SUMMARIZATION
      };
    }, void 0, {
      equals: (Qe, lt) => Qe.hasBubble === lt.hasBubble && Qe.hasText === lt.hasText && Qe.isThinking === lt.isThinking && Qe.isSummarization === lt.isSummarization
    }),
    ye = He(() => {
      const Qe = r();
      return Qe ? Qe.status === yo.RUNNING || Qe.status === yo.CREATING : (e.currentComposer().createdFromBackgroundAgent?.bcId, e.chatStatus() === "generating");
    }),
    ke = He(() => {
      if (!e.currentComposer().createdFromBackgroundAgent?.bcId) return !1;
      const lt = r();
      return lt ? lt.hasStartedVm !== !0 : !0;
    }),
    Re = He(() => {
      if (!e.currentComposer().createdFromBackgroundAgent?.bcId) return !0;
      const lt = r();
      return lt ? lt.hasStartedVm === !0 : !1;
    }),
    Ne = PY(() => [...(e.currentComposer().generatingBubbleIds ?? [])], (Qe, lt) => lt.includes(Qe)),
    Ke = He(() => {
      const Qe = t.composerDataService.getLastBubble(e.composerDataHandle());
      return Qe?.capabilityType !== fs.SUMMARIZATION ? !1 : Ne(Qe.bubbleId);
    }),
    qe = He(() => ne() !== void 0);
  sn(xv([() => e.lastPairAiHeaders(), ye, () => e.pendingDecisionGroup(), Ce, ke, Re, y, Ke, () => e.isActiveHiddenCommitReminderTurn(), qe, i], ([Qe, lt, xe, rt, Ue, mt, at, Je, ht, Ot, Tt]) => {
    fe !== void 0 && (clearInterval(fe), fe = void 0), me !== void 0 && (clearTimeout(me), me = void 0);
    const Wt = rt.hasText || rt.isThinking || rt.isSummarization && Je;
    if (!yr(() => e.hasAnyPair()) || !lt || ht || Wt || Ue || mt === !1 || at) {
      o(void 0), F(void 0), B(!1);
      return;
    }
    const Pt = new Set(xe?.map(Xt => Xt.toolCallId) ?? []);
    let Kt = 0;
    const gt = new Set(),
      st = Xt => Xt.some(tn => tn.grouping?.toolFormerTool !== void 0);
    let tt = mca(!1, st(Qe));
    const St = Xt => {
        const tn = t.composerDataService.getComposerBubbleUntracked(e.composerDataHandle(), Xt);
        if (tn?.capabilityType !== fs.TOOL_FORMER || !tn.toolFormerData) return {
          isIncomplete: !1,
          isPendingDecision: !1,
          internalFileKind: void 0,
          hasToolActivity: !1
        };
        const ln = tn.toolFormerData,
          an = ln.status === "loading" ? EJd(ln) : void 0,
          pn = ln.tool === ct.RUN_TERMINAL_COMMAND_V2 && (ln.additionalData?.status === "pending" || ln.additionalData?.status === "loading" || ln.additionalData?.status === "running");
        return {
          isIncomplete: ln.status === "loading" && an === void 0 || pn,
          isPendingDecision: ln.toolCallId !== void 0 && Pt.has(ln.toolCallId),
          internalFileKind: an,
          hasToolActivity: !0
        };
      },
      kt = () => {
        if (!lt) return {
          shouldShow: !1,
          shouldMonitorIncompleteToolCalls: !1,
          shouldMonitorPendingDecisions: !1,
          inFlightInternalFileKind: void 0,
          hasToolActivity: tt
        };
        let Xt = !1,
          tn = !1,
          ln;
        const an = Qe;
        if (an.length > 0) {
          let In = an[an.length - 1];
          if (an.length > 1) {
            const Ln = t.composerDataService.getComposerBubbleUntracked(e.composerDataHandle(), In.bubbleId);
            !Ln?.text && Ln?.capabilityType === void 0 && !Ln?.thinking?.text && (In = an[an.length - 2]);
          }
          const Nn = t.composerDataService.getComposerBubbleUntracked(e.composerDataHandle(), In.bubbleId);
          if (Nn?.thinking?.text || Nn?.text) return {
            shouldShow: !1,
            shouldMonitorIncompleteToolCalls: !1,
            shouldMonitorPendingDecisions: !1,
            inFlightInternalFileKind: void 0,
            hasToolActivity: tt
          };
        }
        Kt > an.length && (Kt = 0, gt.clear(), tt = mca(!1, st(an)));
        const pn = In => {
          const Nn = St(In);
          Nn.isIncomplete || Nn.internalFileKind !== void 0 || Nn.isPendingDecision ? gt.add(In) : gt.delete(In), Nn.isIncomplete && (Xt = !0), Nn.internalFileKind !== void 0 && (ln = Nn.internalFileKind), Nn.isPendingDecision && (tn = !0), tt = mca(tt, Nn.hasToolActivity);
        };
        for (const In of Array.from(gt)) pn(In);
        for (let In = Kt; In < an.length; In++) {
          const Nn = an[In];
          Nn && pn(Nn.bubbleId);
        }
        return Kt = an.length, {
          shouldShow: !Xt && !tn,
          shouldMonitorIncompleteToolCalls: Xt,
          shouldMonitorPendingDecisions: tn,
          inFlightInternalFileKind: ln,
          hasToolActivity: tt
        };
      },
      bt = () => {
        const Xt = kt();
        F(Xt.inFlightInternalFileKind), Xt.shouldShow && me === void 0 ? me = window.setTimeout(() => {
          const ln = kt();
          F(ln.inFlightInternalFileKind), B(ln.shouldShow), CnS({
            shouldShow: ln.shouldShow,
            hasToolActivity: ln.hasToolActivity,
            hasCustomMessage: Ot
          }) ? (o("recheckResult.shouldShow"), me = void 0) : (me = void 0, o(void 0));
        }, U2h) : Xt.shouldShow || (me !== void 0 && (clearTimeout(me), me = void 0), B(!1), o(void 0));
        const tn = Xt.shouldMonitorIncompleteToolCalls || Xt.shouldMonitorPendingDecisions || Xt.inFlightInternalFileKind !== void 0;
        return !tn && fe !== void 0 && (clearInterval(fe), fe = void 0), tn;
      };
    bt() && Tt && (fe = window.setInterval(bt, 100)), Rn(() => {
      fe !== void 0 && clearInterval(fe), me !== void 0 && clearTimeout(me);
    });
  }));
  const je = He(() => {
      if (e.isActiveHiddenCommitReminderTurn() || !e.hasAnyPair() || f()) return;
      if (a() || p()) return "reconnecting";
      const Qe = s();
      if (Qe !== void 0) return Qe;
      if (M()) return "cloud-wind-down";
    }),
    it = He(() => je()),
    Ge = He(() => (ne() === f6n || Q()) && it() !== void 0);
  sn(xv(Ge, (Qe, lt) => {
    !Qe || lt || RR_({
      flavor: "normal",
      composerId: e.currentComposer().composerId,
      composerDataService: t.composerDataService
    });
  })), sn(() => {
    e.isActiveHiddenCommitReminderTurn() && o(void 0);
  }), sn(xv([je, ue, () => e.currentComposer().chatGenerationUUID], ([Qe, lt]) => {
    if (de !== void 0 && (clearInterval(de), de = void 0), !lt || !Qe) {
      z(void 0);
      return;
    }
    pe = Date.now();
    const xe = () => {
      const Ue = ((Date.now() - (pe ?? Date.now())) / 1e3).toFixed(1);
      z(`TTFT ${Ue}s [Dev only]`);
    };
    xe(), de = window.setInterval(xe, 100), Rn(() => {
      de !== void 0 && (clearInterval(de), de = void 0);
    });
  }));
  const Xe = CXt(R7e, "group"),
    Be = iI("limit_hit_ui_kill_switch"),
    dt = He(() => A7e({
      group: Xe(),
      killSwitch: Be(),
      isEnterprise: t.cursorAuthenticationService.reactiveMembershipType() === Ji.ENTERPRISE
    }));
  let et;
  return sn(xv([je, () => e.currentComposer().chatGenerationUUID, () => t.usageLimitPolicyStatusService.status()?.isInSlowPool === !0, () => t.usageLimitPolicyStatusService.status()?.slownessMs, dt], ([Qe,, lt, xe, rt]) => {
    et !== void 0 && (clearInterval(et), et = void 0);
    const Ue = typeof xe == "number" && xe > 0 ? Math.ceil(xe / 1e3) : 0;
    if (Qe === void 0 || !lt || !rt || Ue <= 0) {
      Z(void 0);
      return;
    }
    const mt = Date.now(),
      at = () => {
        const Je = Math.floor((Date.now() - mt) / 1e3),
          ht = Ue - Je;
        if (ht <= 0) {
          Z(void 0), et !== void 0 && (clearInterval(et), et = void 0);
          return;
        }
        Z(ht);
      };
    at(), et = window.setInterval(at, 1e3), Rn(() => {
      et !== void 0 && (clearInterval(et), et = void 0);
    });
  })), xnS({
    isActive: () => (H() || M()) && !A(),
    message: ne,
    composerId: () => e.currentComposer().composerId,
    isWindDown: M,
    setIsTimedOut: j
  }), {
    simulatedThinkingForRender: it,
    customSimulatedThinkingMessage: ne,
    customSimulatedThinkingMessageUpdatesInPlace: oe,
    customSimulatedThinkingWaitSeconds: ce,
    isRateLimitedRetryShimmer: Q,
    isInterruptingShimmer: ee,
    canCancelConnecting: u,
    workspaceRemoteAuthority: h,
    cancelConnecting: () => c()?.cancelConnecting()
  };
}
I(), Il(), ti(), Rp(), _zh(), Tzh(), I(), ti(), ho();
function Wim(e) {
  const t = xr(),
    n = () => e.enabled?.() ?? !0,
    i = a => a ? t.cloudEnvironmentLogService.peekState(a) : void 0;
  let r = (() => {
    const a = e.bcId();
    return n() && a ? t.cloudEnvironmentLogService.getState(a) : void 0;
  })();
  const [s, o] = $t(r?.value ?? i(e.bcId()));
  return sn(() => {
    const a = e.bcId();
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
    r?.value.bcId !== a && (r?.dispose(), r = t.cloudEnvironmentLogService.getState(a), o(r.value));
    const c = r;
    if (!c) return;
    const l = c.onChange(u => {
      o(u);
    });
    Rn(() => {
      l.dispose();
    });
  }), Rn(() => {
    r?.dispose(), r = void 0;
  }), s;
}
function gca(e) {
  const t = e.isKilled !== !0 && (e.status === void 0 || e.status === yo.UNSPECIFIED || e.status === yo.CREATING || e.status === yo.RUNNING),
    {
      firstAgentOutputAtMs: n,
      runCreatedAtMs: i
    } = e;
  return {
    isPrivateWorkerRun: e.usePrivateWorker === !0,
    isAwaitingFirstOutput: t && !e.hasAgentOutput,
    privateWorkerSetupSpan: i !== void 0 && i > 0 && n !== void 0 && n >= i ? {
      startMs: i,
      endMs: n
    } : void 0
  };
}
function DnS(e) {
  const t = Wim({
    bcId: e.bcId
  });
  return {
    view: He(() => fca(t(), e.composeOptions?.())),
    logsForBucket: r => jim(t(), r)
  };
}
function Gim(e) {
  return e?.isSimulatingWaterfall === !0 ? void 0 : e?.startupLoadingState;
}
function fca(e, t) {
  const n = e?.waterfallState,
    i = e?.isSimulatingWaterfall === !0,
    r = Gim(e),
    s = (n?.spans.length ?? 0) > 0,
    o = !s && (t?.isPrivateWorkerRun === !0 || r?.substates.waitingForWorker.show === !0),
    a = o && t?.isAwaitingFirstOutput === !0,
    c = n ? bzh(n) : void 0,
    l = NnS(r),
    u = [...(c?.buckets ?? []), ...l].sort((M, D) => (M.startedAtMs ?? 0) - (D.startedAtMs ?? 0)),
    {
      visibleBuckets: h,
      activeBucketSpanId: p
    } = IU_(u),
    g = u.some(M => M.status === "error"),
    f = u.some(M => M.status === "running"),
    v = u.reduce((M, D) => M + D.warningCount, 0),
    b = !a && (r?.substates.completion.startupCompleted === !0 || r?.status === "completed"),
    y = wU_({
      hasWaterfallSpans: s,
      waterfallModelComplete: c?.isComplete ?? !1,
      legacyStartupCompleted: b,
      hasRunningBucket: f,
      hasContent: u.length > 0
    }),
    w = g ? "failed" : y && u.length > 0 ? v > 0 ? "ready-with-warnings" : "ready" : "setting-up",
    E = u.find(M => M.status === "error"),
    x = o && !g ? y ? t?.privateWorkerSetupSpan : void 0 : UnS(c?.totalSpan, u, y || g),
    A = x === void 0 ? void 0 : Math.max(0, x.endMs - x.startMs);
  return {
    buckets: h,
    activeBucketSpanId: p,
    overallStatus: w,
    headerLabel: PnS(w),
    totalSpan: x,
    totalDurationMs: A,
    totalDurationLabel: A === void 0 ? void 0 : JOn(A),
    totalWarningCount: v,
    isComplete: y,
    expandedSpanIds: E === void 0 ? [] : [E.spanId],
    hasContent: u.length > 0,
    isSimulating: i,
    isAwaitingPrivateWorkerOutput: a
  };
}
function jim(e, t) {
  const n = [],
    i = t.logs.map((r, s) => ({
      id: s,
      text: Vim(r.message),
      kind: r.message.startsWith("$ ") ? "command" : r.level === "error" ? "stderr" : "stdout"
    })).filter(r => r.text.length > 0);
  return i.length > 0 && n.push({
    id: `${t.spanId}:spans`,
    lines: i
  }), n.push(...FnS(Gim(e), t.categoryKey)), n;
}
function PnS(e) {
  switch (e) {
    case "failed":
      return A$e.failed;
    case "ready":
    case "ready-with-warnings":
      return A$e.ready;
    default:
      return A$e.settingUp;
  }
}
var LnS = [{
  phaseKey: "hydration",
  categoryKey: "restoreWorkspaceFiles"
}, {
  phaseKey: "imagePull",
  categoryKey: "pullDockerImages"
}, {
  phaseKey: "build",
  categoryKey: "dockerBuild"
}, {
  phaseKey: "extensionInstall",
  categoryKey: "installExtensions"
}, {
  phaseKey: "waitingForWorker",
  categoryKey: "waitForWorker"
}];
function NnS(e) {
  if (e === void 0) return [];
  const t = [];
  for (const {
    phaseKey: n,
    categoryKey: i
  } of LnS) {
    const r = e.substates[n];
    if (!r.show || r.startedAtMs === void 0) continue;
    const s = r.completedAtMs ?? (r.status === "completed" ? r.startedAtMs : void 0),
      o = s === void 0,
      a = s === void 0 ? void 0 : Math.max(0, s - r.startedAtMs),
      c = WFo(i);
    t.push({
      spanId: `synthetic:${n}`,
      categoryKey: i,
      label: o ? c.runningLabel : c.doneLabel,
      status: o ? "running" : "done",
      startedAtMs: r.startedAtMs,
      endedAtMs: s,
      durationMs: a,
      durationLabel: a === void 0 ? void 0 : JOn(a),
      showDuration: !o && a !== void 0 && !(n === "waitingForWorker" && a === 0),
      logs: [],
      warnings: [],
      warningCount: 0,
      error: void 0,
      children: []
    });
  }
  return t;
}
var OnS = {
  installDependencies: ["installDependencies", "install"],
  runWorkspaceSetup: ["prepare", "verify"],
  startAgentServices: ["start"]
};
function FnS(e, t) {
  if (e === void 0) return [];
  const n = OnS[t];
  if (n === void 0) return [];
  const i = [];
  for (const r of n) {
    const s = e.substates[r];
    i.push(...BnS(r, s));
  }
  return i;
}
function BnS(e, t) {
  return t.commands.map(n => {
    const i = n.logs.map(r => ({
      id: `${e}-${n.index}-${r.index}`,
      text: Vim(r.data),
      kind: r.status === "stdin" ? "command" : r.status
    })).filter(r => r.text.length > 0);
    return {
      id: `${e}-${n.index}`,
      lines: i
    };
  }).filter(n => n.lines.length > 0);
}
function Vim(e) {
  const n = e.replace(/\r?\n$/, "").split("\r").filter(i => i.trim() !== "").at(-1) ?? "";
  return n.startsWith("[GIT_TIMING]") ? "" : n.trimEnd();
}
function UnS(e, t, n) {
  if (!n) return;
  if (e !== void 0) return e;
  let i, r;
  for (const s of t) s.startedAtMs !== void 0 && (i = i === void 0 ? s.startedAtMs : Math.min(i, s.startedAtMs)), s.endedAtMs !== void 0 && (r = r === void 0 ? s.endedAtMs : Math.max(r, s.endedAtMs));
  return i !== void 0 && r !== void 0 ? {
    startMs: i,
    endMs: r
  } : void 0;
}
FBn(), c4n(), I();
var $nS = [".slack.com", ".slack-gov.com"];
function HnS(e) {
  if (e === void 0 || e === "") return;
  let t;
  try {
    t = new URL(e);
  } catch {
    return;
  }
  if (!(t.protocol !== "https:" || !$nS.some(n => t.hostname.endsWith(n)))) return t.origin;
}
function WnS(e) {
  if (e?.teamId === void 0 || e.teamId === "") return;
  const t = encodeURIComponent(e.teamId),
    n = HnS(e.messagePermalink);
  let i;
  if (n !== void 0) i = r => `${n}/team/${r}`;else if (e.channelId !== void 0 && e.channelId !== "") {
    const r = encodeURIComponent(e.channelId);
    i = s => `https://app.slack.com/client/${t}/${r}/user_profile/${s}`;
  } else return;
  return r => {
    const s = encodeURIComponent(r);
    return {
      appUrl: `slack://user?team=${t}&id=${s}`,
      webUrl: i(s)
    };
  };
}
var GnS = /<@([A-Z0-9]+)>/g;
function jnS(e, t, n) {
  if (e[t - 1] !== ")") return;
  let i = 0;
  for (let r = t - 1; r >= n; r--) {
    const s = e[r];
    if (s === `
`) return;
    if (s === ")") i++;else if (s === "(" && --i === 0) {
      const o = e.slice(r + 1, t - 1).trim();
      return o === "" ? void 0 : {
        start: r,
        name: o
      };
    }
  }
}
function vca(e, t) {
  if (t === "") return;
  const n = e[e.length - 1];
  n?.kind === "text" ? e[e.length - 1] = {
    kind: "text",
    text: n.text + t
  } : e.push({
    kind: "text",
    text: t
  });
}
function qim(e, t) {
  if (!e.includes("<@")) return [{
    kind: "text",
    text: e
  }];
  const n = WnS(t),
    i = [];
  let r = 0;
  for (const s of e.matchAll(GnS)) {
    const o = s.index,
      a = s[1],
      c = jnS(e, o, r);
    vca(i, e.slice(r, c?.start ?? o));
    const l = `@${c?.name ?? a}`;
    n === void 0 ? vca(i, l) : i.push({
      kind: "slackUserMention",
      label: l,
      link: n(a)
    }), r = o + s[0].length;
  }
  return vca(i, e.slice(r)), i;
}
function zim(e) {
  return e.map(t => t.kind === "text" ? t.text : t.label).join("");
}
function Kim(e) {
  return zim(qim(e, void 0));
}
async function VnS(e, t) {
  return (await t(e.appUrl).catch(() => !1)) ? e.appUrl : e.webUrl;
}
I(), ti();
function qnS(e, t) {
  const n = He(() => {
    const i = e();
    return i === "generating" || i === "applying" ? t() : void 0;
  });
  return PY(n);
}
function znS({
  overrideIsGeneratingAndLast: e,
  bubbleId: t,
  isActiveGeneratingHumanBubbleId: n,
  fallback: i
}) {
  return e !== void 0 ? e : n !== void 0 ? n(t) : i();
}
Rit(), I(), Rit();
function KnS(e) {
  return e.isRateLimitedRetry ? {
    canCancel: !e.isCloudAgent && e.canCancel,
    canViewOutput: !1
  } : e.message === DMo ? {
    canCancel: !e.isCloudAgent,
    canViewOutput: !1
  } : e.message === f6n ? {
    canCancel: !e.isCloudAgent && e.canCancel,
    canViewOutput: !e.isCloudAgent && e.isRemoteSshWorkspace
  } : {
    canCancel: !1,
    canViewOutput: !1
  };
}
SPo(), xae(), $N(), I();
import { useCallback as YnS, useState as XnS } from "./react-runtime/react/esm-index-production.js";
I(), a_();
import { jsx as ZnS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function QnS({
  label: e,
  rating: t,
  onRatingChange: n
}) {
  return ZnS(Nh_, {
    label: e,
    onRatingChange: n,
    rating: t
  });
}
import { jsx as JnS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function eiS(e, t) {
  t.requestId !== void 0 && e.reportAutoRoutingResultFeedback({
    requestId: t.requestId,
    rating: t.rating,
    source: t.source,
    displayedModelLabel: t.displayedModelLabel
  });
}
function tiS({
  bubbleId: e,
  label: t,
  onReport: n
}) {
  const [i, r] = XnS(void 0),
    s = YnS(o => {
      r(o), n(e, t, o);
    }, [e, t, n]);
  return JnS(QnS, {
    label: t,
    onRatingChange: s,
    rating: i
  });
}
I();
import { Fragment as niS, useEffect as iiS, useState as riS } from "./react-runtime/react/esm-index-production.js";
I();
var siS = ["creatingWorktree", "runningSetupScript"],
  oiS = {
    creatingWorktree: "Creating worktree",
    runningSetupScript: "Running setup script"
  },
  aiS = {
    creatingWorktree: "Created worktree",
    runningSetupScript: "Ran setup script"
  },
  ciS = {
    creatingWorktree: "Worktree creation failed",
    runningSetupScript: "Setup script failed"
  };
function Yim(e, t) {
  return t === "failed" ? ciS[e] : t === "running" ? oiS[e] : aiS[e];
}
function _ca(e, t) {
  const n = e.phases.find(i => i.phase === t);
  return n ? n.completedAt !== void 0 ? "completed" : "running" : "pending";
}
function Xim(e, t = Date.now()) {
  if (e.completedAt === void 0) return TQp({
    startTimeMs: e.startedAt,
    nowMs: t
  });
  const n = e.completedAt - e.startedAt;
  if (n < 1e3) return;
  const i = Math.round(n / 1e3);
  if (i < 60) return `${i}s`;
  const r = Math.floor(i / 60),
    s = i % 60;
  return s > 0 ? `${r}m ${s}s` : `${r}m`;
}
import { jsx as DAt, jsxs as PVn, Fragment as liS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Zim({
  durationLabel: e,
  label: t,
  status: n
}) {
  return PVn("div", {
    className: `flex items-center gap-1 ${n === "failed" ? "text-error-foreground" : n === "running" ? "text-foreground/80" : "text-foreground/70"}`,
    style: {
      fontSize: "var(--conversation-font-size, 13px)",
      lineHeight: "var(--conversation-line-height, var(--cursor-line-height-lg, 22px))"
    },
    children: [DAt("span", {
      className: `min-w-0 wrap-break-word ${n === "running" ? "solid-collapsible-shimmer" : ""}`,
      children: t
    }), e !== void 0 && PVn("span", {
      className: n === "failed" ? "text-error-foreground/70" : "text-foreground/55",
      children: [n === "failed" ? "after" : "for", " ", e]
    })]
  });
}
function Qim({
  message: e,
  scriptOutput: t
}) {
  return PVn(liS, {
    children: [DAt("div", {
      className: "text-error-foreground",
      style: {
        fontSize: "var(--conversation-font-size, 13px)",
        lineHeight: "var(--conversation-line-height, var(--cursor-line-height-lg, 22px))"
      },
      children: e
    }), t !== void 0 && t.length > 0 && DAt("pre", {
      className: "text-foreground/60",
      style: {
        fontSize: "12px",
        whiteSpace: "pre-wrap",
        wordBreak: "break-all",
        maxHeight: "200px",
        overflowY: "auto",
        marginTop: "4px",
        padding: "6px",
        borderRadius: "4px",
        background: "var(--vscode-textCodeBlock-background, rgba(0,0,0,0.1))"
      },
      children: t
    })]
  });
}
function uiS({
  setupHistory: e,
  setupState: t
}) {
  const n = t && (t.status === "setting-up" || t.status === "running-script") ? t.phaseState : void 0,
    i = n !== void 0 || t?.status === "failed" || e.length > 0,
    r = !e.some(l => l.type === "worktree-creation" && l.outcome === "success"),
    s = n === void 0 ? [] : siS.filter(l => _ca(n, l) !== "pending"),
    o = r && n !== void 0 && s.some(l => _ca(n, l) === "running"),
    [a, c] = riS(() => Date.now());
  return iiS(() => {
    if (!o) return;
    const l = window.setInterval(() => {
      c(Date.now());
    }, 1e3);
    return () => {
      window.clearInterval(l);
    };
  }, [o]), i ? PVn("div", {
    "data-local-worktree-setup-row": "",
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "6px",
      paddingInline: "var(--conversation-text-inset, 0px)"
    },
    children: [e.map(l => PVn(niS, {
      children: [l.phases.map(u => DAt(Zim, {
        durationLabel: Xim(u),
        label: Yim(u.phase, u.failed ? "failed" : "completed"),
        status: u.failed ? "failed" : "completed"
      }, u.phase)), l.outcome === "failed" && l.failureMessage !== void 0 && DAt(Qim, {
        message: l.failureMessage,
        scriptOutput: l.scriptOutput
      })]
    }, `${l.startedAt}-${l.completedAt}`)), r && n !== void 0 && s.map(l => {
      const u = _ca(n, l),
        h = n.phases.find(g => g.phase === l),
        p = u === "completed" ? "completed" : "running";
      return DAt(Zim, {
        durationLabel: h === void 0 ? void 0 : Xim(h, a),
        label: Yim(l, p),
        status: p
      }, l);
    }), t?.status === "failed" && !e.some(l => l.outcome === "failed") && DAt(Qim, {
      message: t.message,
      scriptOutput: t.scriptOutput
    })]
  }) : null;
}
I(), a_(), Rit();
import { jsx as diS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function hiS({
  copyToClipboard: e,
  message: t,
  stopShellCommand: n,
  waitSeconds: i
}) {
  return diS(Kh_, {
    copyToClipboard: e,
    message: t,
    stepGap: B2h,
    stopShellCommand: n,
    waitSeconds: i
  });
}
I(), qm(), uu(), hz(), Yw();
async function piS(e, t, n) {
  if (t.data.isNAL !== !0) return;
  const i = e.composerDataService.getComposerCapability(t, fs.TOOL_FORMER);
  if (!i) return;
  let r = n,
    s = i.getBubbleData(r);
  if (!s || s.tool !== ct.RUN_TERMINAL_COMMAND_V2) try {
    await e.composerDataService.loadBubblesByIds(t, [r]), s = i.getBubbleData(r);
  } catch {}
  if (!s || s.tool !== ct.RUN_TERMINAL_COMMAND_V2) {
    const b = await i.getHydratedBubbleByToolCallId(r);
    b?.bubbleData.tool === ct.RUN_TERMINAL_COMMAND_V2 && (r = b.bubbleId, s = b.bubbleData);
  }
  if (!s || s.tool !== ct.RUN_TERMINAL_COMMAND_V2) return;
  const o = s.toolCallId;
  if (!o) return;
  const a = s.additionalData?.sessionId,
    c = e.toolCallHumanReviewService.getTerminalReviewModelForBubble(t, r),
    l = s.additionalData?.status;
  if (!!a && !s.params?.isBackground && (l === "running" || l === "loading") && a) try {
    e.terminalExecutionService.cancelStream(a);
  } catch {}
  i.setBubbleData(r, {
    status: "cancelled",
    additionalData: {
      ...s.additionalData,
      status: "cancelled"
    }
  }), c?.reset();
  let h = e.instantiationService,
    p;
  const g = e.workspaceCollectionService.getMaterializedWorkspaceIdentifiers(),
    f = t.data.workspaceIdentifier ?? (g.length === 1 ? g[0] : void 0),
    v = f !== void 0 && g.some(b => b.id === f.id);
  if (f && v) try {
    p = await e.workspaceCollectionService.createWorkspaceReference(f, P1.Terminal), h = p.object.instantiationService;
  } catch {}
  try {
    await h.invokeFunction(async b => {
      await b.get(S4).cancelExecByToolCallId(t.data.composerId, o);
    });
  } finally {
    p?.dispose();
  }
}
I(), mi(), Jt(), JZ(), we(), vae();