function Ebv(t) {
  const e = as(),
    {
      composerDataService: n,
      cloudAgentRepositoryService: i
    } = e,
    r = DT(xws),
    {
      switchModeAcceptKeybinding: s
    } = r,
    o = Kw0(),
    a = ws(() => ({
      hideFeedbackActions: t.hideFeedbackActions,
      hideHumanMessages: t.hideHumanMessages,
      horizontalPaddingOverride: t.horizontalPaddingOverride,
      style: t.style,
      revealSettleConfig: t.revealSettleConfig,
      maxHeight: t.maxHeight,
      disableAutoScrollToBottom: t.disableAutoScrollToBottom,
      initialPaintHydrationFallbackMs: t.initialPaintHydrationFallbackMs
    })),
    l = eC0(),
    c = `composer-transcript-${uTd()}`,
    u = t.virtualizationIdentity().concreteComposerId,
    d = t.virtualizationIdentity().identityKey,
    [h, p] = Yt(void 0),
    f = Wse(h),
    {
      composerDataHandle: g,
      currentComposer: _,
      updateCurrentComposer: b
    } = Q9e(t.composerDataHandle);
  jn(q_(() => _().composerId, Kn => {
    const dr = e.transcriptVisibilityService.registerVisibleTranscript(Kn, fD(e.window));
    Zn(() => dr.dispose());
  }));
  const y = DT(lKe),
    S = vt(() => t.virtualizationIdentity().identityKey),
    k = FNi(g),
    w = () => k() === "generating",
    T = () => n.isComposerGeneratingForDisplay(g(), w()),
    I = vt(() => n.getDisplayConversationHeaders(g())),
    A = vt(() => {
      const Kn = I();
      return ZRn(Kn), [...Jc(Kn)];
    });
  qww({
    composerId: () => _().composerId,
    isGenerating: () => k() === "generating"
  });
  const P = vt(() => n.getPendingUserDecisionGroup(g())),
    M = vt(() => {
      const Kn = _().currentBubbleId;
      if (Kn === void 0) return -1;
      const dr = n.getComposerBubbleIndex(g(), Kn);
      return dr !== -1 ? dr + 1 : -1;
    });
  let N;
  const [O, U] = Yt(0),
    [j, $] = Yt(void 0),
    [H, W] = Yt(0);
  let z;
  const [K, G] = Yt([]),
    Y = new Set();
  let Q = new Set();
  const X = new Set(),
    ee = L8l();
  let te;
  const [ie, re] = Yt(void 0),
    [se, oe] = Yt(0),
    [le, ce] = Yt(void 0),
    ae = le,
    de = Wse(le);
  let ue;
  const pe = () => ie()?.getScrollElement() ?? void 0,
    me = () => ie()?.isRevealReady() === !0,
    fe = () => !me();
  Zn(() => {
    ee.invalidate(), X.clear(), Q = new Set(), te = void 0;
  });
  const be = () => {
    e.uiOverlayService.composerDropdownMenuOpenCount.value > 0 && e.uiOverlayService.triggerForceComposerDropdownRerender();
  };
  let ge;
  Zn(() => ge?.dispose());
  const _e = (Kn = me()) => {
      const dr = t.resolvedBcId,
        Gr = ie(),
        es = Gr?.getScrollElement() ?? void 0;
      dr === void 0 || Gr === void 0 || !Kn || !do0({
        ...Gr.getViewport(),
        isVisible: es !== void 0 && !bQg(es)
      }) || i.pageOlderCloudConversationTurns(dr, Gr.getScrollInputCount()).then(Si => {
        Si !== void 0 && t.resolvedBcId === dr && (ge?.dispose(), ge = $l(() => _e(), Si));
      });
    },
    Ee = Kn => {
      $(Kn), W(dr => dr + 1);
    };
  tu(() => {
    const Kn = N;
    if (!Kn) return;
    const dr = new ResizeObserver(es => {
      const Si = es[0],
        Bs = Si?.contentRect;
      yDe(Si?.target ?? Kn) && U(Bs?.height ?? 0);
    });
    dr.observe(Kn);
    const Gr = Kn.getBoundingClientRect();
    Gr.height && U(Gr.height), Zn(() => dr.disconnect());
  });
  const ye = vt(() => {
      const Kn = A();
      return ws(() => Ze0(Kn));
    }),
    Te = vt(() => ye().lastHumanBubbleId),
    Ce = Wse(Te),
    De = hew(k, Te);
  jn(() => {
    const Kn = ye();
    t.setLastHumanBubbleId(Kn.lastHumanBubbleId), t.setLastAiBubbleId(Kn.lastAiBubbleId);
  });
  const Re = vt(() => ({
    isAutoRun: e.composerModesService.getComposerAutoRun(g().composerId),
    isFullAutoRun: e.composerModesService.getComposerFullAutoRun(g().composerId)
  }));
  let Me, Fe, we;
  const $e = () => Me?.(),
    Le = () => Fe?.(),
    qe = () => we?.(),
    Ue = (Kn, dr) => {
      ie()?.writeUserNavigationOffset(dr);
    },
    Pe = (Kn, dr) => {
      const Gr = pe();
      if (!Gr) return;
      if (Kn === "document") {
        dr === 1 ? ie()?.scrollTo({
          kind: "bottom"
        }) : Ue(Gr, 0);
        return;
      }
      const es = Kn === "line" ? IRf : Gr.clientHeight * xRf,
        Si = Gr.scrollHeight - Gr.clientHeight;
      Ue(Gr, Math.max(0, Math.min(Si, Gr.scrollTop + dr * es)));
    },
    Oe = Kn => {
      if (t.isSubagent || w() || Kn === void 0) return !1;
      const dr = _().conversationMap[Kn];
      if (dr === void 0 || Xus(dr)) return !1;
      const Gr = n.getComposerBubbleIndex(g(), Kn),
        es = M();
      if (es !== -1 && Gr >= es) return !1;
      const Si = y()?.header?.source;
      return Si === "claude-code" || Si === "cloud" && (!r.cloudAgentResubmitGateEnabled() || mrl(dr) === void 0) ? !1 : (dr.unifiedMode === qtt.PLAN && e.composerModesService.setComposerUnifiedMode(g(), "plan"), b({
        selectedBubbleId: void 0,
        editingBubbleId: Kn,
        lastFocusedBubbleId: Kn
      }), e.composerViewsService.focusPrevBubble(g().data.composerId), !0);
    },
    Je = Kn => {
      const dr = Kn.target;
      if (!N || !(dr instanceof Node) || !N.contains(dr) || (dr instanceof Element ? dr : dr.parentElement)?.closest("[data-react-transcript-root], .composer-messages-container") !== N || dr instanceof HTMLInputElement || dr instanceof HTMLTextAreaElement || dr instanceof HTMLElement && dr.isContentEditable) return;
      const es = vr ? Kn.ctrlKey && !Kn.metaKey : Kn.metaKey && !Kn.ctrlKey,
        Si = I(),
        Bs = _().selectedBubbleId,
        Cr = Bs === void 0 ? -1 : Si.findIndex(Hr => Hr.bubbleId === Bs);
      if (Cr !== -1) {
        switch (Kn.key) {
          case "ArrowUp":
          case "k":
            {
              if (Kn.key === "k" && !es) break;
              Kn.preventDefault();
              for (let Hr = Cr - 1; Hr >= 0; Hr--) {
                const Us = Si[Hr];
                if (Us.type === qr.HUMAN) {
                  b({
                    selectedBubbleId: Us.bubbleId
                  }), Ee(Us.bubbleId);
                  break;
                }
              }
              break;
            }
          case "ArrowDown":
          case "j":
            {
              if (Kn.key === "j" && !es) break;
              Kn.preventDefault();
              const Hr = Si.filter(Li => Li.type === qr.HUMAN),
                Us = Hr.findIndex(Li => Li.bubbleId === Bs);
              if (Us === -1) break;
              const _o = Hr[Us + 1];
              _o !== void 0 ? (b({
                selectedBubbleId: _o.bubbleId
              }), Ee(_o.bubbleId)) : Us === Hr.length - 1 && (b({
                selectedBubbleId: void 0
              }), $(void 0), e.composerViewsService.focus(g().data.composerId, !0, !0), e.composerViewsService.triggerScrollToBottom(g()));
              break;
            }
          case "Enter":
          case "e":
          case "E":
          case "i":
          case "I":
            {
              if (t.isSubagent) break;
              Kn.preventDefault();
              const Hr = Si[Cr];
              if (Hr?.type !== qr.HUMAN) break;
              const Us = _().conversationMap[Hr.bubbleId];
              if (Xus(Us)) break;
              Us?.unifiedMode === qtt.PLAN && e.composerModesService.setComposerUnifiedMode(g(), "plan"), b({
                selectedBubbleId: void 0,
                editingBubbleId: Hr.bubbleId,
                lastFocusedBubbleId: Hr.bubbleId
              }), $(void 0), Hr.bubbleId === _().editingBubbleId && e.composerViewsService.focusPrevBubble(g().data.composerId);
              break;
            }
          case "Escape":
            {
              Kn.preventDefault(), b({
                selectedBubbleId: void 0
              }), $(void 0), e.composerViewsService.focus(g().data.composerId, !0);
              break;
            }
        }
        return;
      }
      if (!e.toolCallHumanReviewService.isToolformerCurrentlyWaitingForReview(g())) switch (Kn.key) {
        case "ArrowUp":
        case "k":
          {
            if (Kn.key === "k" && !es) break;
            Kn.preventDefault(), Pe("line", -1);
            break;
          }
        case "ArrowDown":
        case "j":
          {
            if (Kn.key === "j" && !es) break;
            Kn.preventDefault(), Pe("line", 1);
            break;
          }
      }
    };
  Zn(() => {
    t.setConversationNavigationHandle?.(void 0);
  });
  const it = `var(${Ojl}, 0px)`,
    rt = vt(() => t.setStandaloneSidecarContainer !== void 0),
    Ke = vt(() => _().editingBubbleId),
    nt = Wse(Ke),
    ze = vt(() => _().selectedBubbleId),
    ct = Wse(ze),
    [ht, xe] = Yt(void 0),
    lt = Wse(ht),
    He = vt(() => _().currentBubbleId),
    Ne = Wse(He),
    tt = {
      composerDataHandle: g,
      currentComposer: _,
      updateCurrentComposer: b,
      scrollableContainerRef: () => N,
      innerScrollContainerRef: pe,
      containerHeight: O,
      isConversationSwitchScrollPending: fe,
      afterMinCurrentEditBubbleIdx: M,
      location: () => t.location,
      isInputFocused: () => t.isInputFocused,
      hideHints: () => t.hideHints,
      hideHumanMessages: () => t.hideHumanMessages,
      virtualizedStickyHumanBubbleId: () => ae(),
      isStickyHumanBubbleId: Kn => de(Kn),
      isEditingBubbleId: nt,
      isActiveGeneratingHumanBubbleId: De,
      isSelectedBubbleId: ct,
      isFindRevealBubbleId: lt,
      isLastHumanBubbleId: Ce,
      isCurrentBubbleId: Ne,
      humanMessageStyle: () => t.humanMessageStyle,
      aiMessageStyle: () => t.aiMessageStyle,
      enableStickyHumanMessages: () => t.enableStickyHumanMessages,
      projectHumanBubbleLane: () => t.projectHumanBubbleLane,
      reactRowsEnabled: () => !0,
      isSubagent: () => t.isSubagent,
      isPairHovered: f,
      simulatedThinkingReason: $e,
      customSimulatedThinkingMessage: Le,
      customSimulatedThinkingWaitSeconds: qe,
      revealBubble: Kn => {
        b({
          selectedBubbleId: Kn
        }), Ee(Kn);
      },
      onFirstMessageRendered: () => {
        if (z === void 0) return;
        const Kn = performance.now() - z;
        z = void 0, e.clientNumericMetricsService.report("composer.switch_to_first_message_ms", Kn);
      }
    },
    [ot, gt] = HXt(e.composerStorageService.shouldShowComposerVirtualizationMap),
    pt = iCw(),
    mt = nZg();
  let bt, It;
  const Et = (Kn, dr, Gr, es) => {
      const Si = pe(),
        Bs = Gr <= Ibv ? "true" : "false";
      Si && Si.dataset.scrollAtTop !== Bs && (Si.dataset.scrollAtTop = Bs);
      const Cr = t.onScrollStateChange;
      if (!Cr) return;
      const Hr = Kn > dr,
        Us = es || Vus({
          scrollTop: Gr,
          totalHeight: Kn,
          viewportHeight: dr
        });
      bt === Us && It === Hr || (bt = Us, It = Hr, Cr(Us, Hr));
    },
    Tt = new Map(),
    Gt = new Map(),
    jt = new OI(Ypn),
    Ft = new OI(fjl),
    Wt = () => {
      Tt.clear(), Gt.clear(), jt.cancel(), Ft.cancel();
    },
    nn = new Map(),
    tn = new Map();
  jn(q_(() => S(), () => {
    Wt(), nn.clear(), tn.clear(), yRs();
  }, {
    defer: !0
  }));
  const gn = vt(() => {
      const Kn = I();
      return Kn.length, Xe0([...Jc(Kn)], dr => n.getComposerBubbleUntracked(tt.composerDataHandle(), dr), tn);
    }),
    Tn = vt(() => {
      const Kn = A(),
        dr = tt.composerDataHandle(),
        Gr = Ye0(Kn, {
          hiddenCommitReminderBubbleIds: gn(),
          getUntrackedBubble: Si => n.getComposerBubbleUntracked(dr, Si)
        });
      return NEk(Gr, Si => Si.type, Si => MRf({
        header: Si,
        getBubble: Bs => n.getComposerBubble(dr, Bs),
        classify: vns,
        cache: nn
      })).map(Si => {
        if (Si.type !== "human") return Si;
        const Bs = JPe(Si.message);
        if (Si.message.grouping?.backgroundTaskCompletionKind === "subagent") return Si;
        const Cr = n.getComposerBubbleUntracked(dr, Si.message.bubbleId);
        if (xQa(Cr) !== void 0) return Si;
        const Hr = Si.message.grouping ? Bs : Cr ?? Bs;
        return Rgl(Hr) ? {
          type: "ai-bubble",
          message: Si.message,
          flatIndex: Si.flatIndex,
          pairIndex: Si.pairIndex,
          originalIndex: Si.originalIndex,
          isLastInTurn: Si.isLastInTurn
        } : Si;
      });
    }),
    In = vt(() => {
      const Kn = Tn();
      if (Kn.length === 0) return [];
      const dr = Kn[Kn.length - 1].pairIndex,
        Gr = [];
      for (const es of Kn) es.pairIndex === dr && DEk(es) && Gr.push(es.message);
      return Gr;
    }),
    en = vt(() => Tn().length > 0),
    wn = vt(() => {
      const Kn = I();
      if (Kn.length === 0) return !1;
      const dr = gn();
      for (let Gr = Kn.length - 1; Gr >= 0; Gr--) if (Kn[Gr].type === qr.HUMAN) return dr.has(Kn[Gr].bubbleId);
      return !1;
    }),
    fn = vt(() => t.backgroundComposerData),
    xn = JJ0({
      composerDataHandle: g,
      currentComposer: _,
      chatStatus: k,
      pendingDecisionGroup: P,
      lastPairAiHeaders: In,
      hasAnyPair: en,
      isActiveHiddenCommitReminderTurn: wn,
      backgroundComposerData: fn
    });
  Me = xn.simulatedThinkingForRender, Fe = xn.customSimulatedThinkingMessage, we = xn.customSimulatedThinkingWaitSeconds;
  const di = Kn => {
      const dr = Kn.content.length === 1 ? Kn.content[0] : void 0;
      return dr === void 0 || dr.type !== "paragraph" ? !1 : (dr.content ?? []).every(Gr => {
        if (Gr.type !== "text") return !1;
        const es = Gr.marks;
        return !Array.isArray(es) || es.length === 0;
      });
    },
    Vn = Kn => {
      if (Xus(Kn) || xQa(Kn) !== void 0) return;
      if ((Kn.text ?? "").length > Bki) return {
        text: "",
        hasNonTextContent: !0
      };
      const dr = (Kn.context?.selectedImages?.length ?? 0) > 0 || (Kn.context?.selectedVideos?.length ?? 0) > 0,
        Gr = (Kn.capabilityContexts?.length ?? 0) > 0,
        es = Zjl(Kn.context?.extraContext) !== void 0,
        Si = Kn.sentByAgentId !== void 0 || Kn.sender !== void 0 || Kn.subagentSpawnTaskToolCallId !== void 0 || Kn.senderAttributionLabel !== void 0 || Kn.sentByVoiceCall === !0,
        Bs = Kn.richText || (Kn.text ?? "");
      let Cr;
      const Hr = lG(Bs);
      if (Hr !== void 0) {
        if (Cr = Sts(Bs), Azm(Bs) !== void 0 || !di(Hr)) return {
          text: Cr ?? "",
          hasNonTextContent: !0
        };
      } else {
        if (Bs.trimStart().startsWith("{")) try {
          return JSON.parse(Bs), {
            text: "",
            hasNonTextContent: !0
          };
        } catch {}
        Cr = fZg(Bs);
      }
      if (!(Cr === void 0 || Cr.trim().length === 0)) return Cr.includes(`
`) ? {
        text: Cr,
        hasNonTextContent: !0
      } : {
        text: Cr,
        hasNonTextContent: dr || Gr || es || Si
      };
    },
    Ti = new Map(),
    hi = Kn => {
      const dr = g(),
        Gr = n.getComposerBubbleUntracked(dr, Kn);
      if (Gr === void 0 || Gr.isPlaceholder === !0) return;
      const es = _();
      if (es.currentBubbleId === Kn || es.editingBubbleId === Kn || es.selectedBubbleId === Kn || Ve0(es, Kn) || (Gr.text ?? "").trim().length === 0) return;
      const Si = Gr.richText ?? "",
        Bs = Gr.text ?? "",
        Cr = `${Gr.context?.selectedImages?.length ?? 0}:${Gr.context?.selectedVideos?.length ?? 0}:${Gr.capabilityContexts?.length ?? 0}:${Zjl(Gr.context?.extraContext) ?? ""}:${Gr.sentByAgentId ?? ""}:${Gr.sender?.kind ?? ""}:${Gr.sender?.displayName ?? ""}:${Gr.subagentSpawnTaskToolCallId ?? ""}:${Gr.senderAttributionLabel ?? ""}:${Gr.sentByVoiceCall ?? ""}:${Gr.isPlanExecution ?? ""}:${Gr.isSimulatedMsg ?? ""}:${Gr.simulatedMsgReason ?? ""}`,
        Hr = Ti.get(Kn);
      if (Hr !== void 0 && Hr.richText === Si && Hr.text === Bs && Hr.chromeKey === Cr) return Hr.result;
      const Us = Vn(Gr);
      return Ti.set(Kn, {
        richText: Si,
        text: Bs,
        chromeKey: Cr,
        result: Us
      }), Us;
    },
    Ai = N2("enable_cloud_agent_timings"),
    Ci = Hww({
      aiService: e.aiService,
      bcId: () => t.resolvedBcId,
      shouldFetch: Ai,
      shouldPoll: () => Ai() && T()
    }),
    un = vt(() => {
      const Kn = Ci(),
        dr = new Map();
      if (Kn === void 0 || Kn.length === 0) return dr;
      const Gr = new Set();
      for (const es of Kn) es.turnNumber !== void 0 && Gr.add(es.turnNumber);
      for (const es of Gr) dr.set(es, t1k(Kn, es, vVa));
      return dr;
    }),
    Ln = vt(() => {
      const Kn = xn.customSimulatedThinkingMessage(),
        dr = xn.workspaceRemoteAuthority(),
        Gr = t.resolvedBcId !== void 0 || t.backgroundComposerData !== void 0,
        es = P_l(dr),
        Si = mew({
          message: Kn,
          isRateLimitedRetry: xn.isRateLimitedRetryShimmer(),
          canCancel: xn.canCancelConnecting() || es && _().connectionState === "reconnecting",
          isCloudAgent: Gr,
          isRemoteSshWorkspace: es
        });
      return Bvp({
        message: Kn,
        isInterrupting: xn.isInterruptingShimmer(),
        isReconnecting: Kn === iRi,
        messageUpdatesInPlace: xn.customSimulatedThinkingMessageUpdatesInPlace(),
        ...Si
      });
    }),
    Jn = () => {
      xn.cancelConnecting(), e.composerService.cancelCurrentStep(g().composerId);
    },
    Pi = () => {
      e.commandService.executeCommand(D_l, y()?.header.id ?? g().composerId);
    },
    Mi = N2("glass_project_filled_user_bubble"),
    $n = () => Mi() && t.enableStickyHumanMessages !== !0 && v2f(_(), t.projectHumanBubbleLane),
    Nn = jww({
      instantiationService: e.instantiationService,
      composerDataService: n,
      storageService: e.storageService,
      composerDataHandle: () => tt.composerDataHandle(),
      headers: A,
      generatingBubbleIds: () => (_Ke.displayGeneratingBubbleIdScans += 1, n.getDisplayGeneratingBubbleIds(g())),
      isGenerating: T,
      composerStatus: () => _().status,
      latestChatGenerationUUID: () => _().latestChatGenerationUUID,
      isSubagent: () => t.isSubagent,
      conversationDensity: pt,
      hideFeedbackActions: a.hideFeedbackActions,
      hideHumanMessages: a.hideHumanMessages,
      switchModeAcceptKeybinding: s,
      resolvedBcId: () => t.resolvedBcId,
      firstUnreadBubbleId: r.firstUnreadBubbleId,
      filledHumanBubbles: $n
    }),
    Gn = vt(() => Bt0(A(), Nn.planePresentationInputs().useProjectWorkGrouping)),
    Ei = vt(() => e.workbenchEnvironmentService.isGlass === !0 && Nn.planePresentationInputs().useProjectWorkGrouping ? t.resolvedBcId : void 0),
    Pn = tew({
      bcId: Ei,
      composeOptions: () => {
        if (Ei() === void 0) return {};
        const Kn = Pgl(_().fullConversationHeadersOnly);
        return qjl({
          status: t.backgroundComposerData?.status,
          isKilled: t.backgroundComposerData?.isKilled,
          usePrivateWorker: t.backgroundComposerData?.usePrivateWorker,
          runCreatedAtMs: t.backgroundComposerData?.createdAt,
          hasAgentOutput: Kn !== void 0,
          firstAgentOutputAtMs: Kn?.startedAtMs
        });
      }
    }),
    An = vt(() => {
      if (Ei() === void 0) return;
      const Kn = Pn.view();
      return {
        status: Kn.overallStatus,
        ...(Kn.totalDurationMs === void 0 ? {} : {
          durationMs: Kn.totalDurationMs
        }),
        ...(Kn.totalSpan === void 0 ? {} : {
          span: Kn.totalSpan
        })
      };
    }, void 0, {
      equals: Czg
    }),
    zn = (Kn, dr) => {
      let Gr = !1;
      for (const es of dr) {
        const Si = te;
        if (Si === void 0 || Si.isRowExpanded(es) || (Gr = !0, X.has(es))) continue;
        const Bs = Kn.get(es) ?? [];
        O8l({
          lifecycle: ee,
          rowId: es,
          open: !0,
          sourceIds: Bs,
          load: Cr => te?.loadBubbles(Cr) ?? Promise.resolve(),
          setLoading: Cr => {
            Cr ? X.add(es) : X.delete(es);
          },
          beforeCommit: () => {},
          commit: () => {
            te?.setRowExpanded(es, !0);
          },
          commitOnLoadFailure: !1
        });
      }
      return !Gr;
    },
    kn = l?.kind !== "disabled",
    Di = Nn.conversationMaxWidth,
    on = () => {
      const Kn = e.mcpService.elicitationRequestsCache(),
        dr = I(),
        Gr = n.getToolFormer(g());
      return Dgw({
        requests: Object.values(Kn),
        resolveBubbleId: es => LPf(dr, es) ?? Gr?.getBubbleIdByToolCallId(es)
      });
    };
  jn(() => {
    const Kn = on(),
      dr = Kn.map(Si => Si.bubbleId);
    G(Si => Si.length === dr.length && Si.every((Bs, Cr) => Bs === dr[Cr]) ? Si : dr);
    const Gr = new Set(Kn.map(Si => Si.requestId)),
      es = [...Q].some(Si => !Gr.has(Si));
    Q = Gr, es && (ee.invalidate(), X.clear());
    for (const Si of [...Y]) Gr.has(Si) || Y.delete(Si);
  }), jn(() => {
    S(), Ti.clear(), ee.invalidate(), X.clear(), Q = new Set();
  });
  const Xt = Vw0();
  jn(() => {
    const Kn = ie(),
      dr = o();
    Kn?.setBottomOverscrollPx(dr);
  });
  const vn = vt(() => tt.location() === "bar" ? 0 : He0({
      isPlan: !1,
      overlayHeight: Xt(),
      hideBottomPaddingBlock: !0,
      inputAreaGap: r.isStandalone() ? PQp : 0,
      viewportHeight: r.isStandalone() ? void 0 : tt.containerHeight()
    })),
    Hn = (Kn, dr) => JSON.stringify(Kn) === JSON.stringify(dr),
    Rn = vt(() => {
      const Kn = _().localWorktreeSetupState;
      return Kn === void 0 ? void 0 : JSON.parse(JSON.stringify(Kn));
    }, void 0, {
      equals: Hn
    }),
    Bn = vt(() => {
      const Kn = _().agentSetupHistory;
      return Kn === void 0 ? void 0 : JSON.parse(JSON.stringify(Kn));
    }, void 0, {
      equals: Hn
    }),
    Hi = Amw({
      composerDataHandle: g,
      services: e,
      backgroundComposerData: () => t.backgroundComposerData,
      isCloudAgentTimingsVisible: Ai,
      cloudAgentTimingSummaryByTurnNumber: un
    }),
    vi = Imw({
      enabled: () => !rRi(_()),
      resolvedBcId: () => t.resolvedBcId,
      runtime: Hi
    }),
    nr = vt(() => {
      const Kn = _(),
        dr = t.resolvedBcId !== void 0 && i.omitsCloudConversationStart(t.resolvedBcId);
      return {
        resolvedBcId: t.resolvedBcId,
        kickoffMessageId: Kn.createdFromBackgroundAgent?.kickoffMessageId,
        pinCloudStatusToStart: Gn() && !dr,
        omitStartAnchoredCloudStatus: dr,
        isCloudEnvironmentStatusVisible: vi(),
        isSideChat: rRi(Kn),
        cloudEnvironmentSetup: An(),
        isLocalWorktreeSetupStatusVisible: Kn.localWorktreeSetupState !== void 0 || (Kn.agentSetupHistory?.length ?? 0) > 0,
        hasActiveWorktreeSetup: Kn.localWorktreeSetupState !== void 0,
        localWorktreeSetupState: Rn(),
        agentSetupHistory: Bn(),
        hasRunningSubagentsInLastTurn: Nn.hasRunningSubagentsInLastTurn(),
        runningTaskByBubbleId: Nn.runningTaskByBubbleId(),
        taskCompletedAtMsByBubbleId: Nn.taskCompletedAtMsByBubbleId(),
        location: tt.location(),
        simulatedThinkingReason: tt.simulatedThinkingReason(),
        simulatedThinkingMessage: Le(),
        simulatedThinkingWaitSeconds: qe(),
        planningSnapshot: Ln(),
        onPlanningCancel: Jn,
        onPlanningViewOutput: Pi,
        chatStatus: k(),
        cloudRunActive: mt(),
        firstUnreadBubbleId: r.firstUnreadBubbleId?.(),
        restoredFromBubbleId: Kn.currentBubbleId,
        hasUndoableCheckout: Kn.latestCheckpointId !== void 0,
        terminalSpacerHeightPx: tt.location() === "bar" ? void 0 : vn()
      };
    }),
    $i = ws(Nn.planePresentationInputs),
    mi = ws(Nn.planeTranscriptSource),
    _r = new omv(mi, {
      ...$i,
      planeInputs: ws(nr),
      heightTail: LQg(e.experimentService, {
        logExposure: !0
      }) ? {
        store: XEs(e.workbenchEnvironmentService),
        storage: e.storageService,
        conversationId: mi.composerId,
        surface: tt.location()
      } : void 0
    });
  te = _r;
  let rs;
  const As = () => {
    const Kn = _r.getStructureRows();
    Kn !== rs && (rs = Kn, Nn.syncRowEntrances(Kn.map(dr => dr.rowId)), Nn.setTranscriptRows(Kn.flatMap(dr => dr.content.kind === "transcript" ? [dr.content.row] : [])));
  };
  As(), jn(() => {
    _r.setPresentationInputs(Nn.planePresentationInputs());
  }), jn(() => {
    _r.setPlaneInputs(nr());
  });
  const [Wr, Ji] = Yt(0),
    gs = _r.subscribeRows(() => {
      As(), Ji(Kn => Kn + 1);
    });
  Zn(gs);
  let zs,
    Jr = new Map();
  const mo = () => {
      const Kn = _r.getRowsSnapshot().rows;
      return Kn === zs || (zs = Kn, Jr = _J0(Kn)), Jr;
    },
    ml = kgw({
      scopeId: c,
      composerId: u,
      getPlacement: () => {
        if (l === void 0) return {
          kind: "root"
        };
        if (l.kind === "disabled") return;
        const Kn = l.rowKey();
        return Kn === void 0 ? void 0 : {
          kind: "nested",
          parentScopeId: l.parentScopeId,
          ownerRowKey: Kn,
          ordinalInOwner: l.ordinalInOwner
        };
      },
      source: _r,
      getPlaneHandle: ie,
      getScrollElement: pe,
      isScopeCurrent: () => {
        const Kn = ws(t.virtualizationIdentity);
        return Kn.identityKey === d && Kn.concreteComposerId === u;
      },
      peekBubbleBodies: Kn => n.peekBubblesByIds(t.composerDataHandle(), Kn),
      loadBubbleBodies: Kn => n.ensureBubbleBodies(t.composerDataHandle(), Kn),
      getFilteredHeaders: I,
      projectTextSegments: (Kn, dr) => {
        const Gr = ws(Nn.planePresentationInputs);
        return oCw(Kn, dr, {
          promoteSentMessages: Gr.useProjectWorkGrouping,
          hideHumanMessages: Gr.hideHumanMessages
        });
      },
      setActiveRevealBubbleId: xe
    }),
    Pa = {
      ...ml,
      getUnits: () => (Wr(), ml.getUnits())
    };
  kn && Jw0(Pa);
  const Or = vt(() => {
    const Kn = _(),
      dr = [],
      Gr = ht();
    Gr !== void 0 && dr.push(Gr);
    for (const es of K()) dr.push(es);
    return {
      currentBubbleIds: Kn.currentBubbleId === void 0 ? [] : [Kn.currentBubbleId],
      editingBubbleIds: Kn.editingBubbleId === void 0 ? [] : [Kn.editingBubbleId],
      selectedBubbleIds: Kn.selectedBubbleId === void 0 ? [] : [Kn.selectedBubbleId],
      findBubbleIds: dr
    };
  });
  jn(() => {
    _r.setRetentionPins(Or());
  }), jn(() => {
    const Kn = ie();
    if (Kn === void 0 || !Kn.isRevealReady()) return;
    const dr = on();
    if (dr.length === 0) return;
    Wr();
    const Gr = _r.getRowsSnapshot().rows,
      es = new Set(dr.map(Us => Us.bubbleId)),
      Si = new Set(dr.map(Us => Us.rowKey)),
      Bs = Gr.filter(Us => {
        if (Us.content.kind !== "transcript") return !1;
        const _o = Us.content.row;
        return Si.has(Us.rowId) || _o.kind === "activityGroup" && _o.sourceIds.some(Li => es.has(Li));
      }),
      Cr = Bs.map(Us => ({
        key: Us.rowId,
        reactRow: Us.content.kind === "transcript" ? Us.content.row : void 0
      })),
      Hr = new Map(Bs.flatMap(Us => Us.content.kind === "transcript" ? [[Us.content.row.rowId, Us.content.row.sourceIds]] : []));
    Lgw({
      targets: dr,
      rows: Cr,
      revealedRequestIds: Y,
      ensureExpanded: Us => zn(Hr, Us),
      reveal: Us => {
        Kn.preserveAnchor(Us), Kn.scrollTo({
          kind: "row",
          rowKey: Us,
          edgeOffsetPx: 0
        });
      }
    });
  });
  const go = () => Agw({
      bindings: Nn.planeHostBindings(),
      stickyEnabled: tt.enableStickyHumanMessages?.() === !0,
      followSuspended: a.disableAutoScrollToBottom === !0,
      conversationMaxWidthCss: Di,
      bottomInsetPx: Xt(),
      hasStandaloneSidecar: rt()
    }),
    $s = ngw({
      identityKey: d,
      themeService: e.themeService,
      configurationService: e.configurationService,
      targetWindow: e.window
    }),
    ha = N2("cloud_agent_message_sender_attribution"),
    Jo = Qfw({
      vsContext: e,
      messageContext: tt,
      standaloneComposerState: r,
      agentReference: y,
      resolvedBcId: () => t.resolvedBcId,
      senderAttributionEnabled: ha,
      projectFilledBubbleEnabled: Mi
    });
  let Ol;
  const Zs = {
      computedHeights: {
        getBubbleText: hi
      },
      invalidation: {
        invalidateRow: (Kn, dr) => _r.invalidateRowGeometry(Kn, dr),
        invalidateRowsForBubble: (Kn, dr) => _r.invalidateRowsForBubble(Kn, dr)
      },
      output: {
        onHoveredPairIndexChange: Kn => {
          p(Kn);
        },
        onConversationNavigationHandleChange: Kn => {
          t.setConversationNavigationHandle?.(Kn);
        },
        onHandleChange: Kn => {
          re(Kn), oe(dr => dr + 1);
        },
        onScrollStateChange: Kn => {
          const dr = Kn.activeStickyRowId === void 0 ? void 0 : _r.getRowsSnapshot().rows.find(Gr => Gr.rowId === Kn.activeStickyRowId);
          ce(dr?.content.kind === "transcript" && dr.content.row.kind === "human" ? dr.bubbleIds[0] : void 0), Et(Kn.totalSizePx, Kn.viewportHeightPx, Kn.scrollTopPx, Kn.isPinnedToBottom), _e(), oe(Gr => Gr + 1);
        },
        onInitialVisibleContentReady: () => {
          t.reportInitialVisibleContentReady?.(), _e(!0);
        },
        onVisibleContentDisturbance: Kn => {
          t.reportVisibleContentDisturbance?.(Kn);
        },
        onSidecarContainerChange: Kn => {
          if (Kn === void 0) {
            Ol?.(void 0), Ol = void 0;
            return;
          }
          Ol = t.setStandaloneSidecarContainer, Ol?.(Kn);
        },
        onComputedHeightParityChange: Kn => {
          ue = Kn;
        }
      }
    },
    io = {
      "--react-composer-transcript-row-gap": `${Nn.rowGap}px`,
      boxSizing: "border-box",
      paddingInline: a.horizontalPaddingOverride !== void 0 ? `${a.horizontalPaddingOverride}px` : "var(--composer-messages-padding-inline, 16px)",
      paddingTop: "var(--composer-messages-top-inset, 0px)",
      maxWidth: Di,
      width: `min(calc(100% + ${it}), ${Di})`,
      marginInline: `max(calc((100% - ${Di}) / 2), calc(${it} / -2))`,
      ...lCw(a.style)
    },
    Yo = {
      getComposerId: () => _().composerId,
      getHeaders: () => I(),
      getSelectedBubbleId: () => _().selectedBubbleId,
      isSubagent: () => t.isSubagent === !0,
      isWaitingForReview: () => e.toolCallHumanReviewService.isToolformerCurrentlyWaitingForReview(g()),
      isBubbleNonEditable: Kn => Xus(_().conversationMap[Kn]),
      isSearchMode: () => _().searchMode === !0,
      setSelectedBubble: Kn => {
        b({
          selectedBubbleId: Kn
        });
      },
      enterEdit: Kn => {
        _().conversationMap[Kn]?.unifiedMode === qtt.PLAN && e.composerModesService.setComposerUnifiedMode(g(), "plan"), b({
          selectedBubbleId: void 0,
          editingBubbleId: Kn,
          lastFocusedBubbleId: Kn
        }), $(void 0), Kn === _().editingBubbleId && e.composerViewsService.focusPrevBubble(g().data.composerId);
      },
      exitToInputBottom: () => {
        b({
          selectedBubbleId: void 0
        }), $(void 0), e.composerViewsService.focus(g().data.composerId, !0, !0), e.composerViewsService.triggerScrollToBottom(g());
      },
      clearSelectionAndFocusInput: () => {
        b({
          selectedBubbleId: void 0
        }), $(void 0), e.composerViewsService.focus(g().data.composerId, !0);
      },
      scrollBy: Pe,
      clearSelectionOnFocusOut: () => {
        b({
          selectedBubbleId: void 0
        });
      },
      clearEditingOnOutsideClick: Kn => {
        const {
            editingBubbleId: dr,
            currentBubbleId: Gr
          } = _(),
          es = Kn !== null && Kn.closest(".ui-prompt-input") !== null;
        dr === void 0 || dr === Gr || es || b({
          editingBubbleId: void 0
        });
      }
    },
    nc = ws(N2("glass_enable_main_bot")),
    wo = Rgw({
      snapshot: ws(go),
      source: _r,
      runtime: Zs,
      geometryEpoch: $s,
      scrollRestore: ws(() => t.scrollRestore),
      history: {
        turnsBefore: Kn => t.resolvedBcId === void 0 ? {
          count: 0,
          windowStart: void 0
        } : i.getCloudConversationTurnsBeforeWindow(t.resolvedBcId, Kn),
        subscribeTurnsBefore: Kn => t.resolvedBcId === void 0 ? () => {} : i.subscribeCloudConversationTurnsBeforeWindow(t.resolvedBcId, Kn),
        ensureTurnLoaded: Kn => t.resolvedBcId === void 0 ? Promise.resolve(!0) : i.loadCloudConversationTurnsFrom(t.resolvedBcId, Kn),
        loadsPreviewBodies: () => t.resolvedBcId === void 0,
        readTurnPreviews: Kn => t.resolvedBcId === void 0 ? Kn.map(async () => {}) : i.readCloudConversationTurnPreviews(t.resolvedBcId, Kn),
        turnPreviewKey: Kn => t.resolvedBcId === void 0 ? void 0 : i.getCloudConversationTurnKey(t.resolvedBcId, Kn)
      },
      config: {
        initialRevealIntent: sKl(g().composerId) ? {
          kind: "empty-state-handoff"
        } : {
          kind: "default"
        },
        overscanRows: AXl,
        revealSettleConfig: a.revealSettleConfig,
        revealFallbackMs: a.initialPaintHydrationFallbackMs,
        maxHeightPx: a.maxHeight,
        contentStyle: io,
        onNativeScroll: be
      },
      keyboardNav: Yo,
      commands: {
        getHumanRowKeyByBubbleId: mo,
        requestEditTopVisibleHumanMessage: Oe,
        getBottomOverscroll: () => o(),
        scrollBy: Pe
      },
      renderTranscriptRowOverride: (Kn, dr) => {
        if (Kn.kind !== "human") return;
        const Gr = IJt(Tpw, {
          row: Kn,
          descriptor: dr,
          runtime: Jo,
          invalidation: Zs.invalidation
        });
        return IJt(tjr, {
          children: nc ? IJt(Rpw, {
            row: Kn,
            composerDataHandle: g(),
            composerDataService: n,
            children: Gr
          }) : Gr,
          enter: Nn.shouldRowEnter(Kn.rowId),
          onEntered: () => Nn.markRowEntered(Kn.rowId)
        });
      },
      streamInEnter: {
        shouldEnter: Kn => Nn.shouldRowEnter(Kn),
        markEntered: Kn => Nn.markRowEntered(Kn)
      },
      renderHostRow: (Kn, dr) => {
        if (Kn.kind === "cloud-agent-environment-status") return IJt(Cmw, {
          rowId: dr.rowId,
          resolvedBcId: Kn.resolvedBcId,
          turnNumber: Kn.turnNumber,
          runtime: Hi,
          invalidation: Zs.invalidation
        });
        if (Kn.kind === "local-worktree-setup-status") return IJt(Rew, {
          setupState: Kn.setupState,
          setupHistory: Kn.setupHistory
        });
        if (Kn.kind === "cloud-optimistic-planning") return IJt(Dew, {
          message: Kn.message,
          waitSeconds: Kn.waitSeconds,
          copyToClipboard: es => {
            e.clipboardService.writeText(es);
          },
          stopShellCommand: es => {
            Lew(e, g(), es);
          }
        });
        if (Kn.kind === "auto-routing-result-display") return IJt(wew, {
          bubbleId: Kn.bubbleId,
          label: Kn.label,
          onReport: Jo.actions.reportAutoRoutingResultFeedback
        });
        const Gr = Kn;
        throw new TypeError(`Unhandled Composer host row payload: ${JSON.stringify(Gr)}`);
      }
    });
  jn(() => {
    wo.publish(go());
  });
  const bl = wo.session,
    hl = () => {
      const Kn = ie();
      if (Kn === void 0 || !Kn.isRevealReady()) return;
      const dr = Kn.getGeometryDebug(),
        Gr = new Map(dr.rows.map(Ls => [Ls.rowId, Ls])),
        es = _r.getRowsSnapshot().rows,
        Si = new Map(es.map(Ls => [Ls.rowId, Ls.estimatedHeightPx])),
        Bs = es.filter(Ls => Gr.has(Ls.rowId)).map(cCw),
        Cr = new Map(Bs.map((Ls, xa) => [Ls.key, xa])),
        Hr = Bs.map(Ls => {
          const xa = Gr.get(Ls.key);
          return xa === void 0 ? void 0 : {
            start: xa.topPx,
            size: xa.heightPx,
            end: xa.topPx + xa.heightPx
          };
        }),
        Us = N === void 0 ? [] : Array.from(N.querySelectorAll(".composer-react-virtual-plane-row")).flatMap(Ls => {
          const xa = Ls.dataset.findRowKey;
          if (xa === void 0) return [];
          const pa = Cr.get(xa);
          if (pa === void 0) return [];
          const yl = Gr.get(xa),
            fr = Ls.querySelector("[data-react-transcript-row-key]");
          return [{
            index: pa,
            start: yl?.topPx,
            height: Ls.getBoundingClientRect().height,
            reactMeasuredRowKey: fr?.dataset.reactTranscriptRowKey,
            reactMeasuredHeight: fr?.getBoundingClientRect().height
          }];
        }),
        _o = Us.flatMap(Ls => {
          const xa = Hr[Ls.index];
          return xa === void 0 ? [] : [{
            index: Ls.index,
            ...xa
          }];
        }),
        Li = I(),
        cr = new Map(Li.map((Ls, xa) => [Ls.bubbleId, xa])),
        ar = tt.currentComposer(),
        Ki = Li.flatMap((Ls, xa) => {
          const pa = ar.conversationMap[Ls.bubbleId];
          return pa !== void 0 && pa.isPlaceholder !== !0 ? [xa] : [];
        }),
        _s = le(),
        Hs = _s === void 0 ? void 0 : Bs.findIndex(Ls => Ls.reactRow?.kind === "human" && Ls.bubbleIds[0] === _s),
        Is = N?.querySelector(".composer-react-virtual-plane-inner") ?? null;
      return Xww({
        reactPlaneGeometry: {
          epochId: dr.epochId,
          epochContentWidthPx: dr.epochContentWidthPx,
          innerContentBoxWidthPx: Is === null ? void 0 : Is.clientWidth,
          heldMeasurementRowIds: dr.heldMeasurementRowIds,
          defects: dr.defects
        },
        composerId: tt.composerDataHandle().composerId,
        rows: Bs,
        measurements: Hr,
        virtualItems: _o,
        renderedRows: Us,
        totalBubbleCount: Li.length,
        loadedBubbleIndexes: Ki,
        totalSize: dr.totalSizePx,
        scrollTop: dr.scrollTopPx,
        viewportHeight: dr.viewportHeightPx,
        overscanRows: AXl,
        isAtBottom: dr.viewportModeKind === "pinned-bottom" || Vus({
          scrollTop: dr.scrollTopPx,
          totalHeight: dr.totalSizePx,
          viewportHeight: dr.viewportHeightPx
        }),
        isConversationSwitchScrollPending: tt.isConversationSwitchScrollPending(),
        activeStickyIndex: Hs === -1 ? void 0 : Hs,
        lastPairSpacerHeight: nr().terminalSpacerHeightPx ?? 0,
        itemKeyChurn: {
          created: 0,
          destroyed: 0,
          current: es.length
        },
        estimateSize: Ls => Si.get(Ls.key) ?? Gr.get(Ls.key)?.heightPx ?? 0,
        getBubbleIndexes: Ls => Ls.bubbleIds.flatMap(xa => {
          const pa = cr.get(xa);
          return pa === void 0 ? [] : [pa];
        }),
        isBubbleLoaded: (Ls, xa) => {
          const pa = n.getComposerBubble(tt.composerDataHandle(), xa);
          return pa !== void 0 && pa.isPlaceholder !== !0;
        }
      });
    },
    Fi = vt(() => {
      if (ot()) return Wr(), se(), hl();
    });
  return jn(q_(() => H(), () => {
    const Kn = j();
    if (Kn === void 0 || tt.currentComposer().searchMode) {
      $(void 0);
      return;
    }
    const dr = mo().get(Kn);
    if (dr === void 0) {
      $(void 0);
      return;
    }
    ie()?.scrollTo({
      kind: "row",
      rowKey: dr,
      edgeOffsetPx: 0
    });
    const Gr = sT(e.window, () => {
      sxn({
        composerId: _().composerId,
        bubbleId: Kn
      }), $(void 0);
    });
    Zn(() => Gr.dispose());
  }, {
    defer: !0
  })), jn(q_(() => tt.currentComposer().scrollToBottomTrigger, () => {
    ie()?.scrollTo({
      kind: "bottom"
    });
  }, {
    defer: !0
  })), tu(() => {
    yRs();
    const Kn = Jww(e.window, {
      isMapVisible: () => ot(),
      setMapVisible: gt,
      getItemKeyChurn: () => ws(() => ie()?.getRowChurn()),
      resetItemKeyChurn: () => {
        ws(() => ie())?.resetRowChurn();
      },
      getEngineKind: () => "react",
      getReactPinTrace: () => ie()?.getPinTrace(),
      getComputedHeightParity: () => ue?.(),
      computeSnapshot: () => ws(hl)
    });
    Zn(() => {
      Kn(), yRs();
    });
  }), jn(() => {
    const Kn = Fi();
    if (Kn === void 0) {
      yRs();
      return;
    }
    bbv(Kn);
  }), Zn(() => {
    xe(void 0), wo.dispose(), $s.dispose(), _r.dispose();
  }), {
    session: bl,
    vsContext: e,
    currentComposer: _,
    reactTranscriptRows: Nn,
    messageContext: tt,
    autoRunConfig: Re,
    handleKeyDown: Je,
    assignScrollableContainer: Kn => {
      N = Kn, z = performance.now();
    }
  };
}