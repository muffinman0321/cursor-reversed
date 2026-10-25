function lMS(e) {
  const t = xr(),
    {
      composerDataService: n,
      cloudAgentRepositoryService: i
    } = t,
    r = gk(lQp),
    {
      switchModeAcceptKeybinding: s
    } = r,
    o = oOb(),
    a = yr(() => ({
      hideFeedbackActions: e.hideFeedbackActions,
      hideHumanMessages: e.hideHumanMessages,
      horizontalPaddingOverride: e.horizontalPaddingOverride,
      style: e.style,
      revealSettleConfig: e.revealSettleConfig,
      maxHeight: e.maxHeight,
      disableAutoScrollToBottom: e.disableAutoScrollToBottom,
      initialPaintHydrationFallbackMs: e.initialPaintHydrationFallbackMs
    })),
    c = _Ob(),
    l = `composer-transcript-${hKc()}`,
    u = e.virtualizationIdentity().concreteComposerId,
    h = e.virtualizationIdentity().identityKey,
    [p, g] = $t(void 0),
    f = PY(p),
    {
      composerDataHandle: v,
      currentComposer: b,
      updateCurrentComposer: y
    } = $Ie(e.composerDataHandle);
  sn(xv(() => b().composerId, Hn => {
    const Br = t.transcriptVisibilityService.registerVisibleTranscript(Hn, CU(t.window));
    Rn(() => Br.dispose());
  }));
  const w = gk(uat),
    E = He(() => e.virtualizationIdentity().identityKey),
    x = Tjn(v),
    A = () => x() === "generating",
    M = () => n.isComposerGeneratingForDisplay(v(), A()),
    D = He(() => n.getDisplayConversationHeaders(v())),
    L = He(() => {
      const Hn = D();
      return Zzt(Hn), [...xl(Hn)];
    });
  jRS({
    composerId: () => b().composerId,
    isGenerating: () => x() === "generating"
  });
  const O = He(() => n.getPendingUserDecisionGroup(v())),
    F = He(() => {
      const Hn = b().currentBubbleId;
      if (Hn === void 0) return -1;
      const Br = n.getComposerBubbleIndex(v(), Hn);
      return Br !== -1 ? Br + 1 : -1;
    });
  let H;
  const [B, G] = $t(0),
    [j, q] = $t(void 0),
    [z, Y] = $t(0);
  let Z;
  const [X, K] = $t([]),
    Q = new Set();
  let te = new Set();
  const ee = new Set(),
    ne = Eaa();
  let oe;
  const [ce, le] = $t(void 0),
    [ue, de] = $t(0),
    [pe, fe] = $t(void 0),
    me = pe,
    Ce = PY(pe);
  let ye;
  const ke = () => ce()?.getScrollElement() ?? void 0,
    Re = () => ce()?.isRevealReady() === !0,
    Ne = () => !Re();
  Rn(() => {
    ne.invalidate(), ee.clear(), te = new Set(), oe = void 0;
  });
  const Ke = () => {
    t.uiOverlayService.composerDropdownMenuOpenCount.value > 0 && t.uiOverlayService.triggerForceComposerDropdownRerender();
  };
  let qe;
  Rn(() => qe?.dispose());
  const je = (Hn = Re()) => {
      const Br = e.resolvedBcId,
        Ys = ce(),
        Xo = Ys?.getScrollElement() ?? void 0;
      Br === void 0 || Ys === void 0 || !Hn || !KL_({
        ...Ys.getViewport(),
        isVisible: Xo !== void 0 && !wim(Xo)
      }) || i.pageOlderCloudConversationTurns(Br, Ys.getScrollInputCount()).then(as => {
        as !== void 0 && e.resolvedBcId === Br && (qe?.dispose(), qe = nl(() => je(), as));
      });
    },
    it = Hn => {
      q(Hn), Y(Br => Br + 1);
    };
  il(() => {
    const Hn = H;
    if (!Hn) return;
    const Br = new ResizeObserver(Xo => {
      const as = Xo[0],
        Kl = as?.contentRect;
      cwr(as?.target ?? Hn) && G(Kl?.height ?? 0);
    });
    Br.observe(Hn);
    const Ys = Hn.getBoundingClientRect();
    Ys.height && G(Ys.height), Rn(() => Br.disconnect());
  });
  const Ge = He(() => {
      const Hn = L();
      return yr(() => kA_(Hn));
    }),
    Xe = He(() => Ge().lastHumanBubbleId),
    Be = PY(Xe),
    dt = qnS(x, Xe);
  sn(() => {
    const Hn = Ge();
    e.setLastHumanBubbleId(Hn.lastHumanBubbleId), e.setLastAiBubbleId(Hn.lastAiBubbleId);
  });
  const et = He(() => ({
    isAutoRun: t.composerModesService.getComposerAutoRun(v().composerId),
    isFullAutoRun: t.composerModesService.getComposerFullAutoRun(v().composerId)
  }));
  let Qe, lt, xe;
  const rt = () => Qe?.(),
    Ue = () => lt?.(),
    mt = () => xe?.(),
    at = (Hn, Br) => {
      ce()?.writeUserNavigationOffset(Br);
    },
    Je = (Hn, Br) => {
      const Ys = ke();
      if (!Ys) return;
      if (Hn === "document") {
        Br === 1 ? ce()?.scrollTo({
          kind: "bottom"
        }) : at(Ys, 0);
        return;
      }
      const Xo = Hn === "line" ? G2h : Ys.clientHeight * j2h,
        as = Ys.scrollHeight - Ys.clientHeight;
      at(Ys, Math.max(0, Math.min(as, Ys.scrollTop + Br * Xo)));
    },
    ht = Hn => {
      if (e.isSubagent || A() || Hn === void 0) return !1;
      const Br = b().conversationMap[Hn];
      if (Br === void 0 || air(Br)) return !1;
      const Ys = n.getComposerBubbleIndex(v(), Hn),
        Xo = F();
      if (Xo !== -1 && Ys >= Xo) return !1;
      const as = w()?.header?.source;
      return as === "claude-code" || as === "cloud" && (!r.cloudAgentResubmitGateEnabled() || Sko(Br) === void 0) ? !1 : (Br.unifiedMode === P8e.PLAN && t.composerModesService.setComposerUnifiedMode(v(), "plan"), y({
        selectedBubbleId: void 0,
        editingBubbleId: Hn,
        lastFocusedBubbleId: Hn
      }), t.composerViewsService.focusPrevBubble(v().data.composerId), !0);
    },
    Ot = Hn => {
      const Br = Hn.target;
      if (!H || !(Br instanceof Node) || !H.contains(Br) || (Br instanceof Element ? Br : Br.parentElement)?.closest("[data-react-transcript-root], .composer-messages-container") !== H || Br instanceof HTMLInputElement || Br instanceof HTMLTextAreaElement || Br instanceof HTMLElement && Br.isContentEditable) return;
      const Xo = Di ? Hn.ctrlKey && !Hn.metaKey : Hn.metaKey && !Hn.ctrlKey,
        as = D(),
        Kl = b().selectedBubbleId,
        Ns = Kl === void 0 ? -1 : as.findIndex(go => go.bubbleId === Kl);
      if (Ns !== -1) {
        switch (Hn.key) {
          case "ArrowUp":
          case "k":
            {
              if (Hn.key === "k" && !Xo) break;
              Hn.preventDefault();
              for (let go = Ns - 1; go >= 0; go--) {
                const va = as[go];
                if (va.type === kr.HUMAN) {
                  y({
                    selectedBubbleId: va.bubbleId
                  }), it(va.bubbleId);
                  break;
                }
              }
              break;
            }
          case "ArrowDown":
          case "j":
            {
              if (Hn.key === "j" && !Xo) break;
              Hn.preventDefault();
              const go = as.filter(qh => qh.type === kr.HUMAN),
                va = go.findIndex(qh => qh.bubbleId === Kl);
              if (va === -1) break;
              const Ic = go[va + 1];
              Ic !== void 0 ? (y({
                selectedBubbleId: Ic.bubbleId
              }), it(Ic.bubbleId)) : va === go.length - 1 && (y({
                selectedBubbleId: void 0
              }), q(void 0), t.composerViewsService.focus(v().data.composerId, !0, !0), t.composerViewsService.triggerScrollToBottom(v()));
              break;
            }
          case "Enter":
          case "e":
          case "E":
          case "i":
          case "I":
            {
              if (e.isSubagent) break;
              Hn.preventDefault();
              const go = as[Ns];
              if (go?.type !== kr.HUMAN) break;
              const va = b().conversationMap[go.bubbleId];
              if (air(va)) break;
              va?.unifiedMode === P8e.PLAN && t.composerModesService.setComposerUnifiedMode(v(), "plan"), y({
                selectedBubbleId: void 0,
                editingBubbleId: go.bubbleId,
                lastFocusedBubbleId: go.bubbleId
              }), q(void 0), go.bubbleId === b().editingBubbleId && t.composerViewsService.focusPrevBubble(v().data.composerId);
              break;
            }
          case "Escape":
            {
              Hn.preventDefault(), y({
                selectedBubbleId: void 0
              }), q(void 0), t.composerViewsService.focus(v().data.composerId, !0);
              break;
            }
        }
        return;
      }
      if (!t.toolCallHumanReviewService.isToolformerCurrentlyWaitingForReview(v())) switch (Hn.key) {
        case "ArrowUp":
        case "k":
          {
            if (Hn.key === "k" && !Xo) break;
            Hn.preventDefault(), Je("line", -1);
            break;
          }
        case "ArrowDown":
        case "j":
          {
            if (Hn.key === "j" && !Xo) break;
            Hn.preventDefault(), Je("line", 1);
            break;
          }
      }
    };
  Rn(() => {
    e.setConversationNavigationHandle?.(void 0);
  });
  const Tt = `var(${Mim}, 0px)`,
    Wt = He(() => e.setStandaloneSidecarContainer !== void 0),
    Ht = He(() => b().editingBubbleId),
    Pt = PY(Ht),
    Kt = He(() => b().selectedBubbleId),
    gt = PY(Kt),
    [st, tt] = $t(void 0),
    St = PY(st),
    kt = He(() => b().currentBubbleId),
    bt = PY(kt),
    Bt = {
      composerDataHandle: v,
      currentComposer: b,
      updateCurrentComposer: y,
      scrollableContainerRef: () => H,
      innerScrollContainerRef: ke,
      containerHeight: B,
      isConversationSwitchScrollPending: Ne,
      afterMinCurrentEditBubbleIdx: F,
      location: () => e.location,
      isInputFocused: () => e.isInputFocused,
      hideHints: () => e.hideHints,
      hideHumanMessages: () => e.hideHumanMessages,
      virtualizedStickyHumanBubbleId: () => me(),
      isStickyHumanBubbleId: Hn => Ce(Hn),
      isEditingBubbleId: Pt,
      isActiveGeneratingHumanBubbleId: dt,
      isSelectedBubbleId: gt,
      isFindRevealBubbleId: St,
      isLastHumanBubbleId: Be,
      isCurrentBubbleId: bt,
      humanMessageStyle: () => e.humanMessageStyle,
      aiMessageStyle: () => e.aiMessageStyle,
      enableStickyHumanMessages: () => e.enableStickyHumanMessages,
      projectHumanBubbleLane: () => e.projectHumanBubbleLane,
      reactRowsEnabled: () => !0,
      isSubagent: () => e.isSubagent,
      isPairHovered: f,
      simulatedThinkingReason: rt,
      customSimulatedThinkingMessage: Ue,
      customSimulatedThinkingWaitSeconds: mt,
      revealBubble: Hn => {
        y({
          selectedBubbleId: Hn
        }), it(Hn);
      },
      onFirstMessageRendered: () => {
        if (Z === void 0) return;
        const Hn = performance.now() - Z;
        Z = void 0, t.clientNumericMetricsService.report("composer.switch_to_first_message_ms", Hn);
      }
    },
    [Xt, tn] = iZt(t.composerStorageService.shouldShowComposerVirtualizationMap),
    ln = iMS(),
    an = $im();
  let pn, In;
  const Nn = (Hn, Br, Ys, Xo) => {
      const as = ke(),
        Kl = Ys <= oMS ? "true" : "false";
      as && as.dataset.scrollAtTop !== Kl && (as.dataset.scrollAtTop = Kl);
      const Ns = e.onScrollStateChange;
      if (!Ns) return;
      const go = Hn > Br,
        va = Xo || sir({
          scrollTop: Ys,
          totalHeight: Hn,
          viewportHeight: Br
        });
      pn === va && In === go || (pn = va, In = go, Ns(va, go));
    },
    Ln = new Map(),
    Ni = new Map(),
    Hi = new bg(agt),
    Qn = new bg(Unm),
    Bn = () => {
      Ln.clear(), Ni.clear(), Hi.cancel(), Qn.cancel();
    },
    Ti = new Map(),
    cr = new Map();
  sn(xv(() => E(), () => {
    Bn(), Ti.clear(), cr.clear(), OCr();
  }, {
    defer: !0
  }));
  const _r = He(() => {
      const Hn = D();
      return Hn.length, yA_([...xl(Hn)], Br => n.getComposerBubbleUntracked(Bt.composerDataHandle(), Br), cr);
    }),
    Qr = He(() => {
      const Hn = L(),
        Br = Bt.composerDataHandle(),
        Ys = bA_(Hn, {
          hiddenCommitReminderBubbleIds: _r(),
          getUntrackedBubble: as => n.getComposerBubbleUntracked(Br, as)
        });
      return LYv(Ys, as => as.type, as => K2h({
        header: as,
        getBubble: Kl => n.getComposerBubble(Br, Kl),
        classify: Lgo,
        cache: Ti
      })).map(as => {
        if (as.type !== "human") return as;
        const Kl = BNe(as.message);
        if (as.message.grouping?.backgroundTaskCompletionKind === "subagent") return as;
        const Ns = n.getComposerBubbleUntracked(Br, as.message.bubbleId);
        if (fXd(Ns) !== void 0) return as;
        const go = as.message.grouping ? Kl : Ns ?? Kl;
        return PMo(go) ? {
          type: "ai-bubble",
          message: as.message,
          flatIndex: as.flatIndex,
          pairIndex: as.pairIndex,
          originalIndex: as.originalIndex,
          isLastInTurn: as.isLastInTurn
        } : as;
      });
    }),
    Dr = He(() => {
      const Hn = Qr();
      if (Hn.length === 0) return [];
      const Br = Hn[Hn.length - 1].pairIndex,
        Ys = [];
      for (const Xo of Hn) Xo.pairIndex === Br && DYv(Xo) && Ys.push(Xo.message);
      return Ys;
    }),
    si = He(() => Qr().length > 0),
    Pr = He(() => {
      const Hn = D();
      if (Hn.length === 0) return !1;
      const Br = _r();
      for (let Ys = Hn.length - 1; Ys >= 0; Ys--) if (Hn[Ys].type === kr.HUMAN) return Br.has(Hn[Ys].bubbleId);
      return !1;
    }),
    Tr = He(() => e.backgroundComposerData),
    wr = MnS({
      composerDataHandle: v,
      currentComposer: b,
      chatStatus: x,
      pendingDecisionGroup: O,
      lastPairAiHeaders: Dr,
      hasAnyPair: si,
      isActiveHiddenCommitReminderTurn: Pr,
      backgroundComposerData: Tr
    });
  Qe = wr.simulatedThinkingForRender, lt = wr.customSimulatedThinkingMessage, xe = wr.customSimulatedThinkingWaitSeconds;
  const gs = Hn => {
      const Br = Hn.content.length === 1 ? Hn.content[0] : void 0;
      return Br === void 0 || Br.type !== "paragraph" ? !1 : (Br.content ?? []).every(Ys => {
        if (Ys.type !== "text") return !1;
        const Xo = Ys.marks;
        return !Array.isArray(Xo) || Xo.length === 0;
      });
    },
    Er = Hn => {
      if (air(Hn) || fXd(Hn) !== void 0) return;
      if ((Hn.text ?? "").length > tLn) return {
        text: "",
        hasNonTextContent: !0
      };
      const Br = (Hn.context?.selectedImages?.length ?? 0) > 0 || (Hn.context?.selectedVideos?.length ?? 0) > 0,
        Ys = (Hn.capabilityContexts?.length ?? 0) > 0,
        Xo = yca(Hn.context?.extraContext) !== void 0,
        as = Hn.sentByAgentId !== void 0 || Hn.sender !== void 0 || Hn.subagentSpawnTaskToolCallId !== void 0 || Hn.senderAttributionLabel !== void 0 || Hn.sentByVoiceCall === !0,
        Kl = Hn.richText || (Hn.text ?? "");
      let Ns;
      const go = Tte(Kl);
      if (go !== void 0) {
        if (Ns = YYd(Kl), XYd(Kl) !== void 0 || !gs(go)) return {
          text: Ns ?? "",
          hasNonTextContent: !0
        };
      } else {
        if (Kl.trimStart().startsWith("{")) try {
          return JSON.parse(Kl), {
            text: "",
            hasNonTextContent: !0
          };
        } catch {}
        Ns = Kim(Kl);
      }
      if (!(Ns === void 0 || Ns.trim().length === 0)) return Ns.includes(`
`) ? {
        text: Ns,
        hasNonTextContent: !0
      } : {
        text: Ns,
        hasNonTextContent: Br || Ys || Xo || as
      };
    },
    so = new Map(),
    ss = Hn => {
      const Br = v(),
        Ys = n.getComposerBubbleUntracked(Br, Hn);
      if (Ys === void 0 || Ys.isPlaceholder === !0) return;
      const Xo = b();
      if (Xo.currentBubbleId === Hn || Xo.editingBubbleId === Hn || Xo.selectedBubbleId === Hn || vA_(Xo, Hn) || (Ys.text ?? "").trim().length === 0) return;
      const as = Ys.richText ?? "",
        Kl = Ys.text ?? "",
        Ns = `${Ys.context?.selectedImages?.length ?? 0}:${Ys.context?.selectedVideos?.length ?? 0}:${Ys.capabilityContexts?.length ?? 0}:${yca(Ys.context?.extraContext) ?? ""}:${Ys.sentByAgentId ?? ""}:${Ys.sender?.kind ?? ""}:${Ys.sender?.displayName ?? ""}:${Ys.subagentSpawnTaskToolCallId ?? ""}:${Ys.senderAttributionLabel ?? ""}:${Ys.sentByVoiceCall ?? ""}:${Ys.isPlanExecution ?? ""}:${Ys.isSimulatedMsg ?? ""}:${Ys.simulatedMsgReason ?? ""}`,
        go = so.get(Hn);
      if (go !== void 0 && go.richText === as && go.text === Kl && go.chromeKey === Ns) return go.result;
      const va = Er(Ys);
      return so.set(Hn, {
        richText: as,
        text: Kl,
        chromeKey: Ns,
        result: va
      }), va;
    },
    ra = iI("enable_cloud_agent_timings"),
    Vo = WRS({
      aiService: t.aiService,
      bcId: () => e.resolvedBcId,
      shouldFetch: ra,
      shouldPoll: () => ra() && M()
    }),
    li = He(() => {
      const Hn = Vo(),
        Br = new Map();
      if (Hn === void 0 || Hn.length === 0) return Br;
      const Ys = new Set();
      for (const Xo of Hn) Xo.turnNumber !== void 0 && Ys.add(Xo.turnNumber);
      for (const Xo of Ys) Br.set(Xo, uGv(Hn, Xo, gdo));
      return Br;
    }),
    gr = He(() => {
      const Hn = wr.customSimulatedThinkingMessage(),
        Br = wr.workspaceRemoteAuthority(),
        Ys = e.resolvedBcId !== void 0 || e.backgroundComposerData !== void 0,
        Xo = yPo(Br),
        as = KnS({
          message: Hn,
          isRateLimitedRetry: wr.isRateLimitedRetryShimmer(),
          canCancel: wr.canCancelConnecting() || Xo && b().connectionState === "reconnecting",
          isCloudAgent: Ys,
          isRemoteSshWorkspace: Xo
        });
      return Duv({
        message: Hn,
        isInterrupting: wr.isInterruptingShimmer(),
        isReconnecting: Hn === f6n,
        messageUpdatesInPlace: wr.customSimulatedThinkingMessageUpdatesInPlace(),
        ...as
      });
    }),
    es = () => {
      wr.cancelConnecting(), t.composerService.cancelCurrentStep(v().composerId);
    },
    Ra = () => {
      t.commandService.executeCommand(DBh, w()?.header.id ?? v().composerId);
    },
    _c = iI("glass_project_filled_user_bubble"),
    ji = () => _c() && e.enableStickyHumanMessages !== !0 && NOh(b(), e.projectHumanBubbleLane),
    hr = BRS({
      instantiationService: t.instantiationService,
      composerDataService: n,
      storageService: t.storageService,
      composerDataHandle: () => Bt.composerDataHandle(),
      headers: L,
      generatingBubbleIds: () => (VWe.displayGeneratingBubbleIdScans += 1, n.getDisplayGeneratingBubbleIds(v())),
      isGenerating: M,
      composerStatus: () => b().status,
      latestChatGenerationUUID: () => b().latestChatGenerationUUID,
      isSubagent: () => e.isSubagent,
      conversationDensity: ln,
      hideFeedbackActions: a.hideFeedbackActions,
      hideHumanMessages: a.hideHumanMessages,
      switchModeAcceptKeybinding: s,
      resolvedBcId: () => e.resolvedBcId,
      firstUnreadBubbleId: r.firstUnreadBubbleId,
      filledHumanBubbles: ji
    }),
    Gi = He(() => hR_(L(), hr.planePresentationInputs().useProjectWorkGrouping)),
    bs = He(() => t.workbenchEnvironmentService.isGlass === !0 && hr.planePresentationInputs().useProjectWorkGrouping ? e.resolvedBcId : void 0),
    qo = DnS({
      bcId: bs,
      composeOptions: () => {
        if (bs() === void 0) return {};
        const Hn = NMo(b().fullConversationHeadersOnly);
        return gca({
          status: e.backgroundComposerData?.status,
          isKilled: e.backgroundComposerData?.isKilled,
          usePrivateWorker: e.backgroundComposerData?.usePrivateWorker,
          runCreatedAtMs: e.backgroundComposerData?.createdAt,
          hasAgentOutput: Hn !== void 0,
          firstAgentOutputAtMs: Hn?.startedAtMs
        });
      }
    }),
    Fa = He(() => {
      if (bs() === void 0) return;
      const Hn = qo.view();
      return {
        status: Hn.overallStatus,
        ...(Hn.totalDurationMs === void 0 ? {} : {
          durationMs: Hn.totalDurationMs
        }),
        ...(Hn.totalSpan === void 0 ? {} : {
          span: Hn.totalSpan
        })
      };
    }, void 0, {
      equals: htm
    }),
    ta = (Hn, Br) => {
      let Ys = !1;
      for (const Xo of Br) {
        const as = oe;
        if (as === void 0 || as.isRowExpanded(Xo) || (Ys = !0, ee.has(Xo))) continue;
        const Kl = Hn.get(Xo) ?? [];
        Iaa({
          lifecycle: ne,
          rowId: Xo,
          open: !0,
          sourceIds: Kl,
          load: Ns => oe?.loadBubbles(Ns) ?? Promise.resolve(),
          setLoading: Ns => {
            Ns ? ee.add(Xo) : ee.delete(Xo);
          },
          beforeCommit: () => {},
          commit: () => {
            oe?.setRowExpanded(Xo, !0);
          },
          commitOnLoadFailure: !1
        });
      }
      return !Ys;
    },
    Ss = c?.kind !== "disabled",
    la = hr.conversationMaxWidth,
    xn = () => {
      const Hn = t.mcpService.elicitationRequestsCache(),
        Br = D(),
        Ys = n.getToolFormer(v());
      return TwS({
        requests: Object.values(Hn),
        resolveBubbleId: Xo => ZFh(Br, Xo) ?? Ys?.getBubbleIdByToolCallId(Xo)
      });
    };
  sn(() => {
    const Hn = xn(),
      Br = Hn.map(as => as.bubbleId);
    K(as => as.length === Br.length && as.every((Kl, Ns) => Kl === Br[Ns]) ? as : Br);
    const Ys = new Set(Hn.map(as => as.requestId)),
      Xo = [...te].some(as => !Ys.has(as));
    te = Ys, Xo && (ne.invalidate(), ee.clear());
    for (const as of [...Q]) Ys.has(as) || Q.delete(as);
  }), sn(() => {
    E(), so.clear(), ne.invalidate(), ee.clear(), te = new Set();
  });
  const An = iOb();
  sn(() => {
    const Hn = ce(),
      Br = o();
    Hn?.setBottomOverscrollPx(Br);
  });
  const Jn = He(() => Bt.location() === "bar" ? 0 : hA_({
      isPlan: !1,
      overlayHeight: An(),
      hideBottomPaddingBlock: !0,
      inputAreaGap: r.isStandalone() ? JBu : 0,
      viewportHeight: r.isStandalone() ? void 0 : Bt.containerHeight()
    })),
    or = (Hn, Br) => JSON.stringify(Hn) === JSON.stringify(Br),
    $n = He(() => {
      const Hn = b().localWorktreeSetupState;
      return Hn === void 0 ? void 0 : JSON.parse(JSON.stringify(Hn));
    }, void 0, {
      equals: or
    }),
    vi = He(() => {
      const Hn = b().agentSetupHistory;
      return Hn === void 0 ? void 0 : JSON.parse(JSON.stringify(Hn));
    }, void 0, {
      equals: or
    }),
    no = dSS({
      composerDataHandle: v,
      services: t,
      backgroundComposerData: () => e.backgroundComposerData,
      isCloudAgentTimingsVisible: ra,
      cloudAgentTimingSummaryByTurnNumber: li
    }),
    oo = uSS({
      enabled: () => !_6n(b()),
      resolvedBcId: () => e.resolvedBcId,
      runtime: no
    }),
    jo = He(() => {
      const Hn = b(),
        Br = e.resolvedBcId !== void 0 && i.omitsCloudConversationStart(e.resolvedBcId);
      return {
        resolvedBcId: e.resolvedBcId,
        kickoffMessageId: Hn.createdFromBackgroundAgent?.kickoffMessageId,
        pinCloudStatusToStart: Gi() && !Br,
        omitStartAnchoredCloudStatus: Br,
        isCloudEnvironmentStatusVisible: oo(),
        isSideChat: _6n(Hn),
        cloudEnvironmentSetup: Fa(),
        isLocalWorktreeSetupStatusVisible: Hn.localWorktreeSetupState !== void 0 || (Hn.agentSetupHistory?.length ?? 0) > 0,
        hasActiveWorktreeSetup: Hn.localWorktreeSetupState !== void 0,
        localWorktreeSetupState: $n(),
        agentSetupHistory: vi(),
        hasRunningSubagentsInLastTurn: hr.hasRunningSubagentsInLastTurn(),
        runningTaskByBubbleId: hr.runningTaskByBubbleId(),
        taskCompletedAtMsByBubbleId: hr.taskCompletedAtMsByBubbleId(),
        location: Bt.location(),
        simulatedThinkingReason: Bt.simulatedThinkingReason(),
        simulatedThinkingMessage: Ue(),
        simulatedThinkingWaitSeconds: mt(),
        planningSnapshot: gr(),
        onPlanningCancel: es,
        onPlanningViewOutput: Ra,
        chatStatus: x(),
        cloudRunActive: an(),
        firstUnreadBubbleId: r.firstUnreadBubbleId?.(),
        restoredFromBubbleId: Hn.currentBubbleId,
        hasUndoableCheckout: Hn.latestCheckpointId !== void 0,
        terminalSpacerHeightPx: Bt.location() === "bar" ? void 0 : Jn()
      };
    }),
    qs = yr(hr.planePresentationInputs),
    Ba = yr(hr.planeTranscriptSource),
    Fc = new QkS(Ba, {
      ...qs,
      planeInputs: yr(jo),
      heightTail: Dim(t.experimentService, {
        logExposure: !0
      }) ? {
        store: dwr(t.workbenchEnvironmentService),
        storage: t.storageService,
        conversationId: Ba.composerId,
        surface: Bt.location()
      } : void 0
    });
  oe = Fc;
  let iu;
  const gh = () => {
    const Hn = Fc.getStructureRows();
    Hn !== iu && (iu = Hn, hr.syncRowEntrances(Hn.map(Br => Br.rowId)), hr.setTranscriptRows(Hn.flatMap(Br => Br.content.kind === "transcript" ? [Br.content.row] : [])));
  };
  gh(), sn(() => {
    Fc.setPresentationInputs(hr.planePresentationInputs());
  }), sn(() => {
    Fc.setPlaneInputs(jo());
  });
  const [Kp, na] = $t(0),
    Zc = Fc.subscribeRows(() => {
      gh(), na(Hn => Hn + 1);
    });
  Rn(Zc);
  let pl,
    ia = new Map();
  const Ll = () => {
      const Hn = Fc.getRowsSnapshot().rows;
      return Hn === pl || (pl = Hn, ia = ztS(Hn)), ia;
    },
    om = mwS({
      scopeId: l,
      composerId: u,
      getPlacement: () => {
        if (c === void 0) return {
          kind: "root"
        };
        if (c.kind === "disabled") return;
        const Hn = c.rowKey();
        return Hn === void 0 ? void 0 : {
          kind: "nested",
          parentScopeId: c.parentScopeId,
          ownerRowKey: Hn,
          ordinalInOwner: c.ordinalInOwner
        };
      },
      source: Fc,
      getPlaneHandle: ce,
      getScrollElement: ke,
      isScopeCurrent: () => {
        const Hn = yr(e.virtualizationIdentity);
        return Hn.identityKey === h && Hn.concreteComposerId === u;
      },
      peekBubbleBodies: Hn => n.peekBubblesByIds(e.composerDataHandle(), Hn),
      loadBubbleBodies: Hn => n.ensureBubbleBodies(e.composerDataHandle(), Hn),
      getFilteredHeaders: D,
      projectTextSegments: (Hn, Br) => {
        const Ys = yr(hr.planePresentationInputs);
        return sMS(Hn, Br, {
          promoteSentMessages: Ys.useProjectWorkGrouping,
          hideHumanMessages: Ys.hideHumanMessages
        });
      },
      setActiveRevealBubbleId: tt
    }),
    am = {
      ...om,
      getUnits: () => (Kp(), om.getUnits())
    };
  Ss && vOb(am);
  const Ro = He(() => {
    const Hn = b(),
      Br = [],
      Ys = st();
    Ys !== void 0 && Br.push(Ys);
    for (const Xo of X()) Br.push(Xo);
    return {
      currentBubbleIds: Hn.currentBubbleId === void 0 ? [] : [Hn.currentBubbleId],
      editingBubbleIds: Hn.editingBubbleId === void 0 ? [] : [Hn.editingBubbleId],
      selectedBubbleIds: Hn.selectedBubbleId === void 0 ? [] : [Hn.selectedBubbleId],
      findBubbleIds: Br
    };
  });
  sn(() => {
    Fc.setRetentionPins(Ro());
  }), sn(() => {
    const Hn = ce();
    if (Hn === void 0 || !Hn.isRevealReady()) return;
    const Br = xn();
    if (Br.length === 0) return;
    Kp();
    const Ys = Fc.getRowsSnapshot().rows,
      Xo = new Set(Br.map(va => va.bubbleId)),
      as = new Set(Br.map(va => va.rowKey)),
      Kl = Ys.filter(va => {
        if (va.content.kind !== "transcript") return !1;
        const Ic = va.content.row;
        return as.has(va.rowId) || Ic.kind === "activityGroup" && Ic.sourceIds.some(qh => Xo.has(qh));
      }),
      Ns = Kl.map(va => ({
        key: va.rowId,
        reactRow: va.content.kind === "transcript" ? va.content.row : void 0
      })),
      go = new Map(Kl.flatMap(va => va.content.kind === "transcript" ? [[va.content.row.rowId, va.content.row.sourceIds]] : []));
    IwS({
      targets: Br,
      rows: Ns,
      revealedRequestIds: Q,
      ensureExpanded: va => ta(go, va),
      reveal: va => {
        Hn.preserveAnchor(va), Hn.scrollTo({
          kind: "row",
          rowKey: va,
          edgeOffsetPx: 0
        });
      }
    });
  });
  const zl = () => ywS({
      bindings: hr.planeHostBindings(),
      stickyEnabled: Bt.enableStickyHumanMessages?.() === !0,
      followSuspended: a.disableAutoScrollToBottom === !0,
      conversationMaxWidthCss: la,
      bottomInsetPx: An(),
      hasStandaloneSidecar: Wt()
    }),
    th = HkS({
      identityKey: h,
      themeService: t.themeService,
      configurationService: t.configurationService,
      targetWindow: t.window
    }),
    Mh = iI("cloud_agent_message_sender_attribution"),
    sh = OkS({
      vsContext: t,
      messageContext: Bt,
      standaloneComposerState: r,
      agentReference: w,
      resolvedBcId: () => e.resolvedBcId,
      senderAttributionEnabled: Mh,
      projectFilledBubbleEnabled: _c
    });
  let Xv;
  const Ha = {
      computedHeights: {
        getBubbleText: ss
      },
      invalidation: {
        invalidateRow: (Hn, Br) => Fc.invalidateRowGeometry(Hn, Br),
        invalidateRowsForBubble: (Hn, Br) => Fc.invalidateRowsForBubble(Hn, Br)
      },
      output: {
        onHoveredPairIndexChange: Hn => {
          g(Hn);
        },
        onConversationNavigationHandleChange: Hn => {
          e.setConversationNavigationHandle?.(Hn);
        },
        onHandleChange: Hn => {
          le(Hn), de(Br => Br + 1);
        },
        onScrollStateChange: Hn => {
          const Br = Hn.activeStickyRowId === void 0 ? void 0 : Fc.getRowsSnapshot().rows.find(Ys => Ys.rowId === Hn.activeStickyRowId);
          fe(Br?.content.kind === "transcript" && Br.content.row.kind === "human" ? Br.bubbleIds[0] : void 0), Nn(Hn.totalSizePx, Hn.viewportHeightPx, Hn.scrollTopPx, Hn.isPinnedToBottom), je(), de(Ys => Ys + 1);
        },
        onInitialVisibleContentReady: () => {
          e.reportInitialVisibleContentReady?.(), je(!0);
        },
        onVisibleContentDisturbance: Hn => {
          e.reportVisibleContentDisturbance?.(Hn);
        },
        onSidecarContainerChange: Hn => {
          if (Hn === void 0) {
            Xv?.(void 0), Xv = void 0;
            return;
          }
          Xv = e.setStandaloneSidecarContainer, Xv?.(Hn);
        },
        onComputedHeightParityChange: Hn => {
          ye = Hn;
        }
      }
    },
    ch = {
      "--react-composer-transcript-row-gap": `${hr.rowGap}px`,
      boxSizing: "border-box",
      paddingInline: a.horizontalPaddingOverride !== void 0 ? `${a.horizontalPaddingOverride}px` : "var(--composer-messages-padding-inline, 16px)",
      paddingTop: "var(--composer-messages-top-inset, 0px)",
      maxWidth: la,
      width: `min(calc(100% + ${Tt}), ${la})`,
      marginInline: `max(calc((100% - ${la}) / 2), calc(${Tt} / -2))`,
      ...aMS(a.style)
    },
    tp = {
      getComposerId: () => b().composerId,
      getHeaders: () => D(),
      getSelectedBubbleId: () => b().selectedBubbleId,
      isSubagent: () => e.isSubagent === !0,
      isWaitingForReview: () => t.toolCallHumanReviewService.isToolformerCurrentlyWaitingForReview(v()),
      isBubbleNonEditable: Hn => air(b().conversationMap[Hn]),
      isSearchMode: () => b().searchMode === !0,
      setSelectedBubble: Hn => {
        y({
          selectedBubbleId: Hn
        });
      },
      enterEdit: Hn => {
        b().conversationMap[Hn]?.unifiedMode === P8e.PLAN && t.composerModesService.setComposerUnifiedMode(v(), "plan"), y({
          selectedBubbleId: void 0,
          editingBubbleId: Hn,
          lastFocusedBubbleId: Hn
        }), q(void 0), Hn === b().editingBubbleId && t.composerViewsService.focusPrevBubble(v().data.composerId);
      },
      exitToInputBottom: () => {
        y({
          selectedBubbleId: void 0
        }), q(void 0), t.composerViewsService.focus(v().data.composerId, !0, !0), t.composerViewsService.triggerScrollToBottom(v());
      },
      clearSelectionAndFocusInput: () => {
        y({
          selectedBubbleId: void 0
        }), q(void 0), t.composerViewsService.focus(v().data.composerId, !0);
      },
      scrollBy: Je,
      clearSelectionOnFocusOut: () => {
        y({
          selectedBubbleId: void 0
        });
      },
      clearEditingOnOutsideClick: Hn => {
        const {
            editingBubbleId: Br,
            currentBubbleId: Ys
          } = b(),
          Xo = Hn !== null && Hn.closest(".ui-prompt-input") !== null;
        Br === void 0 || Br === Ys || Xo || y({
          editingBubbleId: void 0
        });
      }
    },
    J_ = yr(iI("glass_enable_main_bot")),
    sk = SwS({
      snapshot: yr(zl),
      source: Fc,
      runtime: Ha,
      geometryEpoch: th,
      scrollRestore: yr(() => e.scrollRestore),
      history: {
        turnsBefore: Hn => e.resolvedBcId === void 0 ? {
          count: 0,
          windowStart: void 0
        } : i.getCloudConversationTurnsBeforeWindow(e.resolvedBcId, Hn),
        subscribeTurnsBefore: Hn => e.resolvedBcId === void 0 ? () => {} : i.subscribeCloudConversationTurnsBeforeWindow(e.resolvedBcId, Hn),
        ensureTurnLoaded: Hn => e.resolvedBcId === void 0 ? Promise.resolve(!0) : i.loadCloudConversationTurnsFrom(e.resolvedBcId, Hn),
        loadsPreviewBodies: () => e.resolvedBcId === void 0,
        readTurnPreviews: Hn => e.resolvedBcId === void 0 ? Hn.map(async () => {}) : i.readCloudConversationTurnPreviews(e.resolvedBcId, Hn),
        turnPreviewKey: Hn => e.resolvedBcId === void 0 ? void 0 : i.getCloudConversationTurnKey(e.resolvedBcId, Hn)
      },
      config: {
        initialRevealIntent: wwS(v().composerId) ? {
          kind: "empty-state-handoff"
        } : {
          kind: "default"
        },
        overscanRows: wpm,
        revealSettleConfig: a.revealSettleConfig,
        revealFallbackMs: a.initialPaintHydrationFallbackMs,
        maxHeightPx: a.maxHeight,
        contentStyle: ch,
        onNativeScroll: Ke
      },
      keyboardNav: tp,
      commands: {
        getHumanRowKeyByBubbleId: Ll,
        requestEditTopVisibleHumanMessage: ht,
        getBottomOverscroll: () => o(),
        scrollBy: Je
      },
      renderTranscriptRowOverride: (Hn, Br) => {
        if (Hn.kind !== "human") return;
        const Ys = RAt(dyS, {
          row: Hn,
          descriptor: Br,
          runtime: sh,
          invalidation: Ha.invalidation
        });
        return RAt(mau, {
          children: J_ ? RAt(myS, {
            row: Hn,
            composerDataHandle: v(),
            composerDataService: n,
            children: Ys
          }) : Ys,
          enter: hr.shouldRowEnter(Hn.rowId),
          onEntered: () => hr.markRowEntered(Hn.rowId)
        });
      },
      streamInEnter: {
        shouldEnter: Hn => hr.shouldRowEnter(Hn),
        markEntered: Hn => hr.markRowEntered(Hn)
      },
      renderHostRow: (Hn, Br) => {
        if (Hn.kind === "cloud-agent-environment-status") return RAt(aSS, {
          rowId: Br.rowId,
          resolvedBcId: Hn.resolvedBcId,
          turnNumber: Hn.turnNumber,
          runtime: no,
          invalidation: Ha.invalidation
        });
        if (Hn.kind === "local-worktree-setup-status") return RAt(uiS, {
          setupState: Hn.setupState,
          setupHistory: Hn.setupHistory
        });
        if (Hn.kind === "cloud-optimistic-planning") return RAt(hiS, {
          message: Hn.message,
          waitSeconds: Hn.waitSeconds,
          copyToClipboard: Xo => {
            t.clipboardService.writeText(Xo);
          },
          stopShellCommand: Xo => {
            piS(t, v(), Xo);
          }
        });
        if (Hn.kind === "auto-routing-result-display") return RAt(tiS, {
          bubbleId: Hn.bubbleId,
          label: Hn.label,
          onReport: sh.actions.reportAutoRoutingResultFeedback
        });
        const Ys = Hn;
        throw new TypeError(`Unhandled Composer host row payload: ${JSON.stringify(Ys)}`);
      }
    });
  sn(() => {
    sk.publish(zl());
  });
  const ex = sk.session,
    Gg = () => {
      const Hn = ce();
      if (Hn === void 0 || !Hn.isRevealReady()) return;
      const Br = Hn.getGeometryDebug(),
        Ys = new Map(Br.rows.map(Eu => [Eu.rowId, Eu])),
        Xo = Fc.getRowsSnapshot().rows,
        as = new Map(Xo.map(Eu => [Eu.rowId, Eu.estimatedHeightPx])),
        Kl = Xo.filter(Eu => Ys.has(Eu.rowId)).map(cMS),
        Ns = new Map(Kl.map((Eu, Bp) => [Eu.key, Bp])),
        go = Kl.map(Eu => {
          const Bp = Ys.get(Eu.key);
          return Bp === void 0 ? void 0 : {
            start: Bp.topPx,
            size: Bp.heightPx,
            end: Bp.topPx + Bp.heightPx
          };
        }),
        va = H === void 0 ? [] : Array.from(H.querySelectorAll(".composer-react-virtual-plane-row")).flatMap(Eu => {
          const Bp = Eu.dataset.findRowKey;
          if (Bp === void 0) return [];
          const Sv = Ns.get(Bp);
          if (Sv === void 0) return [];
          const MT = Ys.get(Bp),
            cm = Eu.querySelector("[data-react-transcript-row-key]");
          return [{
            index: Sv,
            start: MT?.topPx,
            height: Eu.getBoundingClientRect().height,
            reactMeasuredRowKey: cm?.dataset.reactTranscriptRowKey,
            reactMeasuredHeight: cm?.getBoundingClientRect().height
          }];
        }),
        Ic = va.flatMap(Eu => {
          const Bp = go[Eu.index];
          return Bp === void 0 ? [] : [{
            index: Eu.index,
            ...Bp
          }];
        }),
        qh = D(),
        Nl = new Map(qh.map((Eu, Bp) => [Eu.bubbleId, Bp])),
        ml = Bt.currentComposer(),
        au = qh.flatMap((Eu, Bp) => {
          const Sv = ml.conversationMap[Eu.bubbleId];
          return Sv !== void 0 && Sv.isPlaceholder !== !0 ? [Bp] : [];
        }),
        Hl = pe(),
        Vu = Hl === void 0 ? void 0 : Kl.findIndex(Eu => Eu.reactRow?.kind === "human" && Eu.bubbleIds[0] === Hl),
        cp = H?.querySelector(".composer-react-virtual-plane-inner") ?? null;
      return QRS({
        reactPlaneGeometry: {
          epochId: Br.epochId,
          epochContentWidthPx: Br.epochContentWidthPx,
          innerContentBoxWidthPx: cp === null ? void 0 : cp.clientWidth,
          heldMeasurementRowIds: Br.heldMeasurementRowIds,
          defects: Br.defects
        },
        composerId: Bt.composerDataHandle().composerId,
        rows: Kl,
        measurements: go,
        virtualItems: Ic,
        renderedRows: va,
        totalBubbleCount: qh.length,
        loadedBubbleIndexes: au,
        totalSize: Br.totalSizePx,
        scrollTop: Br.scrollTopPx,
        viewportHeight: Br.viewportHeightPx,
        overscanRows: wpm,
        isAtBottom: Br.viewportModeKind === "pinned-bottom" || sir({
          scrollTop: Br.scrollTopPx,
          totalHeight: Br.totalSizePx,
          viewportHeight: Br.viewportHeightPx
        }),
        isConversationSwitchScrollPending: Bt.isConversationSwitchScrollPending(),
        activeStickyIndex: Vu === -1 ? void 0 : Vu,
        lastPairSpacerHeight: jo().terminalSpacerHeightPx ?? 0,
        itemKeyChurn: {
          created: 0,
          destroyed: 0,
          current: Xo.length
        },
        estimateSize: Eu => as.get(Eu.key) ?? Ys.get(Eu.key)?.heightPx ?? 0,
        getBubbleIndexes: Eu => Eu.bubbleIds.flatMap(Bp => {
          const Sv = Nl.get(Bp);
          return Sv === void 0 ? [] : [Sv];
        }),
        isBubbleLoaded: (Eu, Bp) => {
          const Sv = n.getComposerBubble(Bt.composerDataHandle(), Bp);
          return Sv !== void 0 && Sv.isPlaceholder !== !0;
        }
      });
    },
    ir = He(() => {
      if (Xt()) return Kp(), ue(), Gg();
    });
  return sn(xv(() => z(), () => {
    const Hn = j();
    if (Hn === void 0 || Bt.currentComposer().searchMode) {
      q(void 0);
      return;
    }
    const Br = Ll().get(Hn);
    if (Br === void 0) {
      q(void 0);
      return;
    }
    ce()?.scrollTo({
      kind: "row",
      rowKey: Br,
      edgeOffsetPx: 0
    });
    const Ys = E_(t.window, () => {
      iVt({
        composerId: b().composerId,
        bubbleId: Hn
      }), q(void 0);
    });
    Rn(() => Ys.dispose());
  }, {
    defer: !0
  })), sn(xv(() => Bt.currentComposer().scrollToBottomTrigger, () => {
    ce()?.scrollTo({
      kind: "bottom"
    });
  }, {
    defer: !0
  })), il(() => {
    OCr();
    const Hn = tMS(t.window, {
      isMapVisible: () => Xt(),
      setMapVisible: tn,
      getItemKeyChurn: () => yr(() => ce()?.getRowChurn()),
      resetItemKeyChurn: () => {
        yr(() => ce())?.resetRowChurn();
      },
      getEngineKind: () => "react",
      getReactPinTrace: () => ce()?.getPinTrace(),
      getComputedHeightParity: () => ye?.(),
      computeSnapshot: () => yr(Gg)
    });
    Rn(() => {
      Hn(), OCr();
    });
  }), sn(() => {
    const Hn = ir();
    if (Hn === void 0) {
      OCr();
      return;
    }
    kpm(Hn);
  }), Rn(() => {
    tt(void 0), sk.dispose(), th.dispose(), Fc.dispose();
  }), {
    session: ex,
    vsContext: t,
    currentComposer: b,
    reactTranscriptRows: hr,
    messageContext: Bt,
    autoRunConfig: et,
    handleKeyDown: Ot,
    assignScrollableContainer: Hn => {
      H = Hn, Z = performance.now();
    }
  };
}