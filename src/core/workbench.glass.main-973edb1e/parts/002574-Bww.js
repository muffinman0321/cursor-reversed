function Bww(t) {
  const {
      instantiationService: e,
      composerDataService: n,
      storageService: i,
      composerDataHandle: r,
      headers: s,
      generatingBubbleIds: o,
      composerStatus: a,
      latestChatGenerationUUID: l,
      isSubagent: c,
      conversationDensity: u,
      switchModeAcceptKeybinding: d,
      hideFeedbackActions: h,
      hideHumanMessages: p,
      resolvedBcId: f,
      filledHumanBubbles: g
    } = t,
    _ = as(),
    b = _.workbenchEnvironmentService.isGlass === !0,
    y = e.invokeFunction(re => re.get(oa)),
    S = Cgw(o),
    k = vt(() => zgl({
      composer: n.getComposerData(r())
    })),
    w = N2(QKl),
    T = () => !w(),
    I = vt(re => (re?.dispose(), new lbv(r(), n, i, () => k().normalizationMode, () => w(), _.serverConfigService)));
  Zn(() => I().dispose());
  const A = I,
    P = vt(() => {
      const re = new Map();
      return s().forEach((se, oe) => {
        re.set(se.bubbleId, {
          header: se,
          index: oe
        });
      }), re;
    }),
    M = vAs(new Map(), UWk);
  let N = !1;
  const O = () => {
    N || (N = !0, M.publish(ws(() => zvf(ws(r)))));
  };
  jn(() => {
    const re = r();
    N && M.publish(zvf(re));
  }), Zn(() => M.dispose());
  const U = N2("composer_react_transcript_working_indicator"),
    j = N2("composer_transcript_steer_float_up"),
    $ = W_w(),
    H = vt(() => {
      const re = n.getComposerData(r());
      return re !== void 0 && Lgl(re) ? !1 : $();
    }),
    W = N2("composer_auto_routing_result_display"),
    z = N2(bfv),
    K = N2(BIn),
    G = vt(() => {
      const re = r(),
        se = n.getComposerData(re);
      if (!se) return !1;
      if (se.hasBlockingPendingActions === !0 || n.getIsBlockingUserDecision(re)) return !0;
      if (!T()) return !1;
      const oe = ws(() => se.conversationMap);
      return Wt0({
        headers: s(),
        getBubble: le => oe[le],
        getTaskComposerHandle: le => n.getHandleIfLoadedReactive(le),
        parentConversationState: se.conversationState
      }) > 0;
    }),
    Y = vt(() => k().useProjectWorkGrouping),
    Q = vt(() => {
      const re = s();
      return ws(() => re.filter(se => se.grouping?.toolFormerTool === St.TASK_V2));
    }),
    X = vt(() => xz0(Q(), n.getComposerData(r())?.conversationState), new Map(), {
      equals: A8l
    }),
    ee = Uvw({
      headers: Q,
      countTaskCalls: T,
      composer: () => n.getComposerData(r()),
      projectWorkGrouping: Y,
      backgroundWorkItems: xC(_.backgroundWorkService.backgroundWorkItems),
      getTaskComposerHandle: re => n.getHandleIfLoadedReactive(re),
      getAgentHeader: re => y.getAgentHeader(re),
      hydrateCloudChildHeader: (re, se) => Cmv(y, re, se)
    }),
    te = vt(() => ({
      conversationDensity: u(),
      showWorkInProgressHeader: U(),
      includeEndOfTurnSummary: H(),
      showRoutedModelInWorkHeader: !W(),
      hideHumanMessages: p === !0,
      useProjectWorkGrouping: k().useProjectWorkGrouping,
      useProjectTranscriptPresentation: !1,
      floatSteers: j(),
      filledHumanBubbles: g?.() === !0
    }));
  return {
    transcriptSource: I,
    planeTranscriptSource: A,
    generatingBubbleIds: S,
    headerByBubbleId: P,
    showWorkInProgressHeader: U,
    includeEndOfTurnSummary: H,
    planePresentationInputs: te,
    hasRunningSubagentsInLastTurn: G,
    runningTaskByBubbleId: ee,
    taskCompletedAtMsByBubbleId: X,
    bindRows: ({
      rows: re,
      agentReference: se,
      autoRunConfig: oe,
      innerScrollContainerRef: le
    }) => {
      const ce = new Map();
      let ae;
      const de = (un, Ln) => {
          const Jn = r(),
            Mi = n.getComposerData(Jn)?.composerId ?? Jn.composerId;
          ae !== Mi && (ae = Mi, ce.clear());
          const $n = P(),
            Nn = Ln.map(kn => {
              const Di = $n.get(kn)?.header.grouping;
              return {
                bubbleId: kn,
                toolCallCase: Di?.toolCallCase,
                path: Di?.toolDisplayPath,
                editLinesAdded: Di?.editLinesAdded,
                editLinesRemoved: Di?.editLinesRemoved
              };
            }),
            Gn = Nn.map(kn => `${kn.bubbleId}\0${kn.toolCallCase ?? ""}\0${kn.path ?? ""}\0${kn.editLinesAdded ?? -1}\0${kn.editLinesRemoved ?? -1}`).join(""),
            Ei = ce.get(un);
          if (Ei !== void 0 && Ei.signature === Gn) return Ei.promise;
          const Pn = Gbw(Nn);
          if (Pn.length === 0) return Promise.resolve(void 0);
          const An = _.instantiationService.invokeFunction(kn => kn.get(kOn)),
            zn = Wbw({
              vsContext: _,
              composerDataHandle: Jn,
              bubbleIds: Pn,
              composerId: Mi,
              scopeTag: `ag:${un}`,
              diffScopeService: An
            });
          return ce.set(un, {
            signature: Gn,
            promise: zn
          }), zn;
        },
        ue = vt(() => $0w(e)),
        pe = e.invokeFunction(un => {
          const Ln = un.get(Ql),
            Jn = un.get(Zr),
            Pi = un.get($r);
          return {
            submitFeedback: Mi => nMg(Ln, {
              ...Mi,
              source: RFi
            }),
            reportRetract: Mi => void Ln.reportAgentFeedback(Mi.requestId, Moi.RETRACTED, Mi.canonicalModelName, void 0, RFi, Mi.variant),
            trackShown: (Mi, $n) => Jn.trackEvent("agent.feedback_popup.shown", {
              requestId: Mi,
              clientSource: RFi,
              variant: $n
            }),
            trackDismissed: Mi => Jn.trackEvent("agent.feedback_popup.dismissed", {
              requestId: Mi,
              source: "modal_close",
              clientSource: RFi
            }),
            notifySubmitted: () => Pi.notify({
              severity: ii.Success,
              message: "Thanks for your feedback!",
              id: hbv
            })
          };
        }),
        me = xMn(HMf, () => b),
        fe = vt(() => {
          if (b) return kvs(_.languageService);
        }),
        [be] = XIt(Pni, _.configurationService, S0r),
        ge = un => _.backgroundComposerDataService.data.backgroundComposers.find(Ln => Ln.bcId === un),
        _e = vt(() => {
          const un = r();
          return e.invokeFunction(Ln => A0w({
            canvasService: Ln.get(a5),
            clipboardService: Ln.get(Wf),
            composerFileService: Ln.get(xG),
            composerDataHandle: un,
            composerDataService: n,
            glassCommandService: _.workbenchEnvironmentService.isGlass === !0 ? _.commandService : void 0,
            instantiationService: e,
            notificationService: Ln.get($r),
            openerService: Ln.get(oc),
            pathService: Ln.get(yd),
            resolveCloudCanvasSourceDirectory: Jn => S4l({
              ownerAgentId: Jn,
              workspaceRootPath: ge(Jn)?.workspaceRootPath
            }),
            terminalExecutionService: Ln.get(VIt),
            toolCallHumanReviewService: Ln.get(TX),
            workspaceCollectionService: Ln.get(i0),
            workspaceContextService: Ln.get(kr)
          }));
        }),
        Ee = () => f?.() ?? r().composerId,
        ye = Bgw(() => f?.(), () => r().composerId),
        Te = Ygw(_, Ee, ye, se),
        Ce = new Set(),
        De = () => se()?.header.id ?? r().composerId,
        Re = vt(() => {
          const un = _e();
          return e.invokeFunction(Ln => P6i({
            getHostAgentId: De,
            linkServices: {
              commandService: _.commandService,
              environmentService: _.workbenchEnvironmentService,
              openerService: Ln.get(oc)
            },
            openAgentFile: un.openAgentFile,
            openFile: (Jn, Pi, Mi) => gt(Jn) ? Promise.resolve() : un.openFile(Jn, Pi, Mi),
            openArtifactVideo: Jn => {
              Ce.has(Jn) || (Ce.add(Jn), Te.openArtifactVideo(Jn).then(Pi => {
                Pi || un.openFile(Jn);
              }).finally(() => {
                Ce.delete(Jn);
              }));
            }
          }));
        }),
        Me = vt(() => {
          const un = re();
          for (let Ln = un.length - 1; Ln >= 0; Ln--) {
            const Jn = un[Ln];
            if (Jn?.kind === "turnActions" && Jn.isLastTurn) return Jn;
          }
        }),
        Fe = a0w({
          getComposerId: Ee
        }),
        we = vt(() => Fe(Te.customComponents())),
        $e = vt(() => d0w({
          artifactCacheService: _.artifactCacheService,
          getAgentId: Ee
        })),
        Le = Xgw({
          workspaceContextService: _.workspaceContextService,
          fileService: _.fileService
        }),
        qe = vt(() => f0w({
          agentSource: se()?.header.source,
          resolvedBcId: f?.()
        })),
        Ue = lbw(_),
        Pe = vt(() => B_v({
          composerDataHandle: r(),
          composerDataService: n,
          toolCallHumanReviewService: e.invokeFunction(un => un.get(TX)),
          reactiveStorageService: _.reactiveStorageService
        })),
        Oe = vt(() => Ue(oe?.(), Pe(), r().composerId), void 0, {
          equals: nbw
        }),
        Je = () => FV0(_.commandService),
        it = vt(() => OV0(kR(), Oe().autorunMode) ? Je : void 0),
        rt = (un, Ln) => aLn(un, Ln, {
          hostAgentId: De(),
          showLinkFavicons: !0,
          showProjectTaskStatus: b && K()
        }),
        Ke = e.invokeFunction(un => un.get(Iw)),
        nt = e.invokeFunction(un => un.get(Zr)),
        ze = e.invokeFunction(un => un.get(oa)),
        ct = un => {
          const Ln = ze.getAgentHeader(un)?.name.value?.trim();
          return Ln !== void 0 && Ln.length > 0 ? Ln : void 0;
        },
        ht = new Map(),
        xe = new Map(),
        lt = () => $_v(r().composerId, n.getComposerData(r())?.createdFromBackgroundAgent?.bcId),
        He = () => {
          const un = lt();
          if (un === void 0) return Promise.resolve([]);
          let Ln = ht.get(un);
          return Ln === void 0 && (Ln = e.invokeFunction(Jn => Jn.get(XS).getBackgroundComposerInfo(un)).then(Jn => Jn.canvasStoreRoots.map(Pi => ({
            canvasesRoot: Pi.canvasesRoot,
            storeId: Pi.storeId
          })), Jn => {
            throw ht.delete(un), Jn;
          }).then(Jn => (xe.set(un, Jn), Jn)), ht.set(un, Ln)), Ln;
        },
        Ne = () => {
          try {
            return _.experimentService.checkFeatureGate(CMe, {
              disableExposureLog: !0
            });
          } catch {
            return !1;
          }
        },
        tt = un => {
          const Ln = e.invokeFunction(Jn => Jn.get(a5).getUserCanvasIndexSnapshot());
          return izf(Ln, un);
        },
        ot = () => e.invokeFunction(un => un.get(a5).resolveUserStoreId()),
        gt = Zgw({
          isGateEnabled: Ne,
          fetchRoots: He,
          openCloudCanvas: un => e.invokeFunction(Ln => Ln.get(a5).openCloudCanvasWithFallback(un)),
          waitMs: wXl,
          lookupByCanvasId: tt,
          resolveUserStoreId: ot
        }),
        pt = (un, Ln) => {
          gt(un) || _e().onFileClick(un, Ln);
        },
        mt = new Map(),
        bt = un => {
          const Ln = bTe(un);
          let Jn = mt.get(Ln);
          return Jn === void 0 && (Jn = e.invokeFunction(Pi => Pi.get(a5).resolveCloudCanvasTitle(un)).catch(() => {}), mt.set(Ln, Jn)), Jn;
        },
        It = cjg({
          getSelfAgentId: () => se()?.header.id ?? r().composerId,
          resolveAgentName: ct
        }),
        Et = Ft0({
          agentRepository: ze,
          getTranscriptAgentReference: () => se(),
          getRootComposerId: un => n.getRootComposerId(un)
        }),
        {
          mcpServerIconStore: Tt,
          resolveMcpToolTitle: Gt
        } = nww(Ke, e.invokeFunction(un => un.get(qCe))),
        {
          resolveMcpToolDisplay: jt,
          isInternalMcpServer: Ft
        } = eww(e.invokeFunction(un => un.get(U4e)), _.experimentService),
        Wt = (un, Ln) => {
          Re().open(GAf({
            href: un,
            agentId: De()
          }), R6i(Ln));
        },
        nn = () => jy0(e.invokeFunction(un => un.get(Dh)), Gvw()),
        tn = Nww({
          agentReference: se,
          artifactAgentId: Ee,
          toolRuntime: _e
        }),
        gn = vt(() => {
          const un = _e(),
            Ln = r(),
            Jn = se() !== void 0,
            Pi = b,
            Mi = fe(),
            $n = {
              analyticsService: nt,
              composerDataHandle: Ln,
              ensureLatestTaskBySubagentSeed: O,
              getAgentReference: se,
              getSwitchModeAcceptKeybinding: d,
              instantiationService: e,
              isGlass: b,
              latestTaskBySubagentStore: M,
              mcpService: Ke
            };
          return {
            copyToClipboard: un.copyToClipboard,
            lineTokenizer: Mi,
            onFileClick: pt,
            onLinkIntent: Nn => {
              const Gn = lKg(Nn);
              Gn !== void 0 && un.preloadFileTab(Gn);
            },
            onUrlClick: un.onUrlClick,
            onCitationClick: Nn => {
              if (Nn.type === "file" && Nn.href) {
                pt(Nn.href, Nn.startLine !== void 0 ? {
                  startLine: Nn.startLine,
                  endLine: Nn.endLine
                } : void 0);
                return;
              }
              if (Nn.type === "terminal" && Nn.href) {
                un.onTerminalClick(Nn.href);
                return;
              }
              Nn.href && un.onUrlClick(Nn.href);
            },
            stopShellCommand: un.stopShellCommand,
            renderMarkdownLinkContent: rt,
            richLinkPresentationProvider: Fsl,
            mcpServerIconStore: Tt,
            resolveMcpToolTitle: Gt,
            resolveMcpToolDisplay: jt,
            isInternalMcpServer: Ft,
            onLinkClick: Wt,
            codeBlockWordWrap: be(),
            stableDiffGroupKeys: b && me(),
            projectAgentToolRows: b && w(),
            assistantMarkdownComponents: we(),
            onPromptButtonSubmit: Jn ? Et : void 0,
            preprocessAssistantMarkdown: Plf,
            videoAnnotations: ye(),
            resolveGenerateImageFileUrl: $e(),
            renderAssistantCodeBlock: Nn => ubv(zSw, {
              codeProps: Nn,
              wordWrap: be(),
              createStreamingTokenizer: Pi ? nn : void 0,
              onOpenFile: (Gn, Ei) => pt(Gn, Ei)
            }),
            assistantInlineCode: {
              decorateInlineCode: It,
              onInlineCodeClick: Nn => {
                un.onUrlClick(hzt(Nn));
              },
              resolveInlineCodeTarget: async (Nn, Gn) => {
                const Ei = hzt(Nn);
                if (ICi(Ei)) return;
                if (Nes(Ei)) {
                  if (!Ne()) return;
                  const Di = await He().catch(() => {});
                  if (Gn.aborted) return;
                  const on = await fKl(Ei, Di ?? [], tt, ot);
                  if (on === void 0 || Gn.aborted) return;
                  const Xt = await Promise.race([bt(on), pd(wXl).then(() => {})]);
                  return Gn.aborted ? void 0 : {
                    target: Ei,
                    decoration: {
                      ...(Xt !== void 0 ? {
                        displayText: Xt
                      } : {}),
                      icon: ubv($t, {
                        "aria-hidden": !0,
                        name: "brush",
                        style: zW
                      })
                    }
                  };
                }
                if (b && Kyf(Ei)) return Ei;
                const Pn = Di => {
                    nRn(Ei) && Dqk(_.metricsService, {
                      reason: Di,
                      matchKind: Rul(Ei),
                      surface: b ? "glass" : "classic"
                    });
                  },
                  An = fCe(Ei);
                if (!An) return Pn("parse-rejected");
                let zn;
                if (b) try {
                  var kn = Oww();
                  const Di = kn.u(Pde(Gn)),
                    on = await _.commandService.executeCommand(Jfl, {
                      path: An.path
                    }, Di.token);
                  zn = Gn.aborted ? void 0 : await _e().resolveInlineCodeLinkPath({
                    path: An.path,
                    agentWorkspacePath: on
                  });
                } catch (Di) {
                  kn.e = Di;
                } finally {
                  kn.d();
                } else {
                  const Di = (await e.invokeFunction(on => hXl({
                    composerDataHandle: Ln,
                    composerFileService: on.get(xG),
                    instantiationService: e,
                    path: An.path,
                    workspaceContextService: _.workspaceContextService
                  })))?.uri;
                  zn = Di === void 0 ? void 0 : _.workspaceContextService.asRelativePath(Di);
                }
                if (!Gn.aborted) return zn === void 0 ? Pn("workspace-miss") : q1k({
                  ...An,
                  path: zn
                });
              },
              onInlineCodeClickResolved: Nn => {
                if (Nes(Nn)) {
                  const Gn = lt();
                  fKl(Nn, Gn !== void 0 ? xe.get(Gn) ?? [] : [], tt, ot).then(Ei => {
                    Ei !== void 0 && e.invokeFunction(Pn => Pn.get(a5).openCloudCanvasWithFallback(Ei));
                  });
                  return;
                }
                rKg(Nn, un.onFileClick);
              }
            },
            conversationDensity: u(),
            messageLayout: "default",
            renderToolCallCard: ASw($n),
            renderToolCallExtras: PSw($n),
            renderNotificationLine: RSw($n),
            loadActivityGroupFileChangeSummary: de,
            onNotificationNavigate: (Nn, Gn) => {
              const Ei = Nn[0];
              if (Ei === void 0) return;
              const Pn = yJt(Gn ?? {});
              A_w(_, Ln, Ei, {
                forceSplit: Pn
              });
            },
            onOpenSubagent: (Nn, Gn) => {
              const Ei = Nn.sourceIds[0];
              if (Ei === void 0) return;
              const Pn = SOn(n, Ln, Ei);
              B_w({
                instantiationService: e,
                parentHandle: Ln,
                bubbleId: Ei,
                isGlass: b,
                childComposerId: Pn === void 0 ? Nn.vm.subagentId : dze(Ln.data.conversationState, Pn),
                title: Nn.vm.description ?? "",
                openToSide: yJt(Gn)
              }).catch(Sr);
            },
            getTurnActions: Nn => ue().getTurnActions(Nn, {
              agentReference: se(),
              composerDataHandle: Ln,
              lookupHeader: Gn => P().get(Gn)?.header
            }),
            renderEndOfTurnSummary: Nn => BSw({
              summary: Nn,
              lookupHeader: Gn => P().get(Gn)?.header,
              agentId: se()?.header.id ?? Ln.composerId,
              composerDataHandle: Ln,
              instantiationService: e
            })
          };
        }, void 0, {
          equals: c0w
        }),
        Tn = b ? "glass" : "ide",
        In = (un, Ln) => {
          if (un === void 0 || Ln === void 0 || f?.() !== void 0 || c() === !0 || a() !== "completed" || !Y_w(Ln)) return !1;
          const Jn = l(),
            Pi = n.getComposerBubble(r(), un);
          return Jn !== void 0 && Pi !== void 0 && Pi.capabilityType === void 0 && Pi.bcId === void 0 && b7f(r(), Jn) !== void 0;
        },
        en = un => {
          if (un.kind !== "assistantMarkdown") return;
          const Ln = un.entry.sourceIds[0],
            Jn = Ln === void 0 ? void 0 : n.getComposerBubble(r(), Ln);
          if (!In(Ln, Jn?.text)) return;
          const Pi = l(),
            Mi = Me()?.finalBubbleId,
            $n = un.entry.sourceIds[0];
          if (Pi === void 0 || Mi === void 0 || $n !== Mi) return;
          const Nn = r(),
            Gn = b7f(Nn, Pi);
          if (Gn === void 0) return;
          const Ei = () => _.cursorAuthenticationService.granularPrivacyModeRawEnum() === uu.USAGE_CODEBASE_TRAINING_ALLOWED,
            Pn = () => ({
              requestId: Pi,
              conversationId: Nn.composerId,
              comparisonId: Gn.comparisonId,
              parentInvocationId: Gn.parentInvocationId,
              alternateInvocationId: Gn.alternateInvocationId,
              displayOrder: Gn.displayOrder,
              clientSource: Tn,
              comparisonConfigId: Gn.comparisonConfigId,
              alternateModelId: Gn.alternateModelId
            }),
            An = () => {
              z_w(Nn, Gn.comparisonId) && _.analyticsService.trackEvent("agent.response_comparison.presented", Pn());
            },
            zn = Ei() && _.experimentService.checkFeatureGate("response_comparison_comment_prompt", {
              disableExposureLog: !0
            }),
            kn = () => {
              const Di = Gn.session.getSnapshot();
              if (Di.selected === "alternate") {
                const on = Di.alternateResponse;
                on.trim().length > 0 && n.updateComposerBubbleSetStore(Nn, $n, Xt => Xt("text", on));
              }
              Ams(Nn, Pi);
            };
          return {
            displayOrder: Gn.displayOrder,
            session: Gn.session,
            commentPromptEnabled: zn,
            onCommentSubmitted: Di => {
              const on = Di.trim(),
                Xt = Gn.session.getSnapshot().selected;
              on.length === 0 || Xt === void 0 || !Ei() || !K_w(Nn, Gn.comparisonId) || _.analyticsService.trackEvent("agent.response_comparison.comment", {
                ...Pn(),
                selectedCandidate: Xt,
                comment: on,
                commentLength: on.length
              });
            },
            onCommentFlowDone: Di => {
              setTimeout(kn, Di === void 0 ? 0 : 1200);
            },
            scrollRoot: le?.(),
            withConversationInset: !0,
            onPresented: () => {
              Ei() && An();
            },
            onSelected: Di => {
              Ei() && _.experimentService.checkFeatureGate("response_comparison_comment_prompt", {
                disableExposureLog: !1
              }), Ei() && q_w(Nn, Gn.comparisonId) && (An(), _.analyticsService.trackEvent("agent.response_comparison.selected", {
                ...Pn(),
                selectedCandidate: Di.selectedCandidate,
                parentDwellMs: Di.parentDwellMs,
                alternateDwellMs: Di.alternateDwellMs
              })), !zn && kn();
            },
            onOutcome: Di => {
              !Ei() || !V_w(Nn, Gn.comparisonId) || ((Di.selectedCandidate !== void 0 || Di.parentDwellMs > 0 || Di.alternateDwellMs > 0) && An(), _.analyticsService.trackEvent("agent.response_comparison.outcome", {
                ...Pn(),
                selectedCandidate: Di.selectedCandidate,
                parentDwellMs: Di.parentDwellMs,
                alternateDwellMs: Di.alternateDwellMs,
                parentViewed: Di.parentDwellMs > 0,
                alternateViewed: Di.alternateDwellMs > 0
              }));
            }
          };
        },
        wn = () => {
          const un = r(),
            Ln = n.getComposerData(un);
          if (Ln === void 0) return;
          const Jn = se(),
            Pi = z() ? "menu" : "thumbs";
          return {
            handle: un,
            composer: Ln,
            isGenerating: ubw(Ln),
            feedbackRequest: Ln.feedbackRequest,
            latestChatGenerationUUID: Ln.latestChatGenerationUUID,
            backgroundAgentBcId: Ln.createdFromBackgroundAgent?.bcId,
            agentSource: Jn?.header.source,
            agentId: Jn?.header.id,
            control: Pi
          };
        },
        fn = (un, Ln) => {
          if (!b) return;
          const Jn = Ln.finalBubbleId === void 0 ? void 0 : n.getComposerBubble(un.handle, Ln.finalBubbleId);
          if (!(Ln.isLastTurn && In(Ln.finalBubbleId, Jn?.text))) return FHk({
            hideFeedbackActions: h,
            isDraft: un.agentSource === "draft",
            agentId: un.agentId,
            isLastTurn: Ln.isLastTurn,
            isGenerating: un.isGenerating,
            anchorBubbleId: Ln.finalBubbleId,
            feedbackRequest: un.feedbackRequest,
            forcedFeedbackRequest: hbw(un.latestChatGenerationUUID),
            latestChatGenerationUUID: un.latestChatGenerationUUID,
            status: un.isGenerating ? "generating" : void 0,
            getInlineRequestId: () => mXl(n, un.handle, un.composer, {
              humanBubbleId: Ln.humanBubbleId,
              finalBubbleId: Ln.finalBubbleId,
              turnBubbleIds: Ln.turnBubbleIds,
              isLastTurn: Ln.isLastTurn
            }),
            persistence: dbv,
            control: un.control
          });
        },
        xn = un => {
          const Ln = wn();
          return Ln === void 0 ? void 0 : fn(Ln, un);
        },
        di = un => {
          if (!un.isLastTurn) return !1;
          const Ln = un.finalBubbleId === void 0 ? void 0 : n.getComposerBubble(r(), un.finalBubbleId);
          return !In(un.finalBubbleId, Ln?.text);
        },
        Vn = vt(() => qe() ? Le : void 0),
        Ti = vt(un => {
          const Ln = new Map(),
            Jn = new Set(),
            Pi = wn();
          for (const Mi of re()) {
            const $n = Fww(Mi);
            if ($n === void 0) continue;
            const Nn = Pi === void 0 ? void 0 : fn(Pi, $n);
            Nn !== void 0 && Ln.set(Mi.rowId, Egw(un, Mi.rowId, Nn)), di($n) && Jn.add(Mi.rowId);
          }
          return {
            deps: pe,
            resolutionByRowId: Ln,
            trackImpressionRowIds: Jn
          };
        }, void 0, {
          equals: Tgw
        }),
        hi = vt(() => {
          const un = new Map();
          if (f?.() !== void 0 || c() === !0 || a() !== "completed") return un;
          const Ln = Me()?.finalBubbleId;
          if (Ln === void 0) return un;
          for (const Jn of re()) {
            if (Jn.kind !== "assistantMarkdown" || Jn.entry.sourceIds[0] !== Ln) continue;
            const Pi = en(Jn);
            Pi !== void 0 && un.set(Jn.rowId, Pi);
          }
          return un;
        }),
        Ai = un => $vw({
          primaryBubbleId: un,
          fallbackBubbleIds: [],
          getBubble: Ln => n.getComposerBubbleUntracked(r(), Ln)
        }),
        Ci = vt(() => ({
          conversationContext: gn(),
          toolApprovalContext: Oe(),
          openExternalFileProtection: it(),
          uiContextMenuServices: tn(),
          getAssistantMessageCopyText: Ai,
          turnFeedback: Ti(),
          responseComparisonByRowId: hi(),
          localImages: Vn()
        }));
      return {
        conversationContext: gn,
        toolApprovalContext: Oe,
        uiContextMenuServices: tn,
        feedbackDeps: pe,
        resolveFeedbackForRow: xn,
        shouldTrackTurnFeedbackImpressionForRow: di,
        resolveResponseComparisonForRow: en,
        localImages: Vn,
        planeHostBindings: Ci
      };
    }
  };
}
var RFi,
  dbv,
  hbv,
  wXl,
  Uww = L({
    "useComposerTranscriptContentRuntime.js"() {
      "use strict";

      E(), Rt(), lp(), zo(), _i(), cM(), Lu(), aI(), ba(), Vp(), AJ(), xul(), Bbe(), M_(), Gs(), kc(), Xk(), wr(), Ss(), jc(), Yze(), I2(), WPe(), ul(), c5(), sh(), zd(), QIt(), zx(), Ugw(), kmv(), ujg(), Qgw(), e6i(), R2(), kAs(), JYt(), Mle(), YQt(), Jgw(), STe(), mI(), Vo(), KIt(), lOl(), sds(), yLn(), Emv(), jvw(), Hvw(), hMn(), qvw(), gFi(), Tie(), IAs(), bi(), vFi(), pEt(), pfv(), TAs(), G_w(), X_w(), cbw(), x$(), bVg(), Pie(), dbw(), pbw(), zKl(), MSw(), Dfv(), $Sw(), VSw(), l0w(), u0w(), iKl(), m0w(), g0w(), dmv(), j_v(), hLn(), Cut(), D8l(), IFi(), Z0w(), tww(), iww(), hlt(), sRi(), Dww(), Xn(), fo(), Lww(), RFi = "glass", dbv = OHk(), hbv = "glass.feedback-submitted", wXl = 5e3;
    }
  });
function jww(t) {
  const {
      composerDataHandle: e
    } = t,
    n = Bww(t),
    {
      planeTranscriptSource: i,
      planePresentationInputs: r,
      hasRunningSubagentsInLastTurn: s,
      runningTaskByBubbleId: o,
      taskCompletedAtMsByBubbleId: a
    } = n,
    l = vt(() => (e().composerId, new pmv(f => f.startsWith("human:") || f.startsWith(swn) || f === z_i))),
    c = DT(lKe),
    u = $J0(),
    [d, h] = Yt([], {
      equals: dm
    }),
    p = n.bindRows({
      rows: d,
      agentReference: c,
      autoRunConfig: u?.autoRunConfig,
      innerScrollContainerRef: u?.innerScrollContainerRef
    });
  return {
    rowGap: xZt,
    conversationMaxWidth: "var(--composer-max-width, 640px)",
    planeTranscriptSource: i,
    planePresentationInputs: r,
    planeHostBindings: p.planeHostBindings,
    setTranscriptRows: h,
    hasRunningSubagentsInLastTurn: s,
    runningTaskByBubbleId: o,
    taskCompletedAtMsByBubbleId: a,
    syncRowEntrances: f => {
      l().sync(f);
    },
    shouldRowEnter: f => l().shouldEnter(f),
    markRowEntered: f => l().markEntered(f)
  };
}
var $ww = L({
  "useComposerReactTranscriptRows.js"() {
    "use strict";

    E(), Rt(), _i(), ho(), $jl(), tut(), pLn(), Fgw(), o6i(), Uww();
  }
});
function CXl(t) {
  const e = t.get(bRs);
  e !== void 0 && (clearTimeout(e), t.set(bRs, void 0));
}
function Hww(t) {
  const [e, n] = Yt(),
    i = Hp();
  i.set(_Rs, Ut.document.visibilityState === "visible");
  const r = ja(i, _Rs);
  return jn(() => {
    const s = () => {
      i.set(_Rs, Ut.document.visibilityState === "visible");
    };
    Ut.document.addEventListener("visibilitychange", s), Zn(() => Ut.document.removeEventListener("visibilitychange", s));
  }), jn(s => {
    const o = t.bcId();
    return o !== s && n(void 0), o;
  }, ws(() => t.bcId())), jn(() => {
    const s = t.bcId(),
      o = t.shouldFetch(),
      a = t.shouldPoll(),
      l = r();
    if (s === void 0 || !o) {
      n(void 0);
      return;
    }
    if (!l) return;
    let c = !1,
      u = 0;
    const d = async () => {
      try {
        const p = await (await t.aiService.backgroundComposerClient()).getBackgroundComposerTimings({
          bcId: s
        }, {
          timeoutMs: fbv
        });
        c || (u = 0, n(p.events));
      } catch {
        u++;
      }
      if (!c && a && u < mbv) {
        const h = u === 0 ? TXl : Math.min(pbv, TXl * 2 ** Math.min(u, 4));
        CXl(i), i.set(bRs, setTimeout(() => void d(), h));
      } else c || CXl(i);
    };
    d(), Zn(() => {
      c = !0, CXl(i);
    });
  }), e;
}
var TXl,
  pbv,
  mbv,
  fbv,
  _Rs,
  bRs,
  Www = L({
    "useCloudAgentTimingEvents.js"() {
      "use strict";

      E(), Fm(), _i(), Ns(), o_(), TXl = 5e3, pbv = 6e4, mbv = 10, fbv = 5e3, _Rs = ys(!1), bRs = ys(void 0);
    }
  });
function Gww(t) {
  EXl.add(t);
}
function gbv(t) {
  EXl.delete(t);
}
function qww(t) {
  jn(() => {
    t.isGenerating() && Gww(t.composerId());
  }), jn(q_(t.composerId, (e, n) => {
    n !== void 0 && n !== e && gbv(n);
  }, {
    defer: !0
  })), Zn(() => {
    gbv(t.composerId());
  });
}
var EXl,
  zww = L({
    "endOfTurnSummaryEnterAnimation.js"() {
      "use strict";

      E(), _i(), EXl = new Set();
    }
  });
function Vww(t) {
  wbv(t);
}
function vbv(t) {
  return t.length === 0 ? {
    startIndex: -1,
    endIndex: -1
  } : {
    startIndex: Math.min(...t),
    endIndex: Math.max(...t)
  };
}
function _bv(t) {
  return Number.isFinite(t) ? Math.max(0, Math.min(100, t)) : 0;
}
function PFi(t) {
  const e = [...new Set(t)].filter(s => s >= 0).sort((s, o) => s - o),
    n = [];
  let i, r;
  for (const s of e) {
    if (i === void 0 || r === void 0) {
      i = s, r = s;
      continue;
    }
    if (s === r + 1) {
      r = s;
      continue;
    }
    n.push({
      startIndex: i,
      endIndex: r
    }), i = s, r = s;
  }
  return i !== void 0 && r !== void 0 && n.push({
    startIndex: i,
    endIndex: r
  }), n;
}
function Kww(t) {
  const e = t.filter(n => !n.isActiveSticky && n.renderedStart !== void 0 && n.renderedHeight !== void 0).sort((n, i) => n.renderedStart - i.renderedStart);
  for (let n = 0; n < e.length - 1; n++) {
    const i = e[n];
    if (e[n + 1].renderedStart < i.renderedStart + i.renderedHeight - 2) return !0;
  }
  return !1;
}
function Yww(t) {
  const e = [],
    n = t.rowCount > 0;
  n && t.isAtBottom && t.mountedEndIndex < t.rowCount - 1 && e.push({
    type: "tail-not-mounted",
    label: "Tail row is not mounted"
  }), n && t.mountedStartIndex === 0 && t.mountedEndIndex < t.visibleEndIndex && t.distanceFromBottom > t.viewportHeight && e.push({
    type: "mounted-top-away-from-bottom",
    label: "Mounted top while away from bottom"
  }), t.rows.some(r => r.isVisible && !r.isLoaded) && e.push({
    type: "visible-unloaded-row",
    label: "Visible row has unloaded bubble data"
  }), t.rows.some(r => r.isVisible && r.isMeasured && Math.abs(r.size - r.estimatedSize) >= ybv) && e.push({
    type: "large-estimate-drift",
    label: "Measured row height drift is large"
  }), t.rows.some(r => r.isVisible && r.renderedHeight !== void 0 && r.reactMeasuredHeight === void 0 && Math.abs(r.renderedHeight - r.size) >= IXl) && e.push({
    type: "dom-height-drift",
    label: "Rendered row height differs from virtualizer size"
  }), t.rows.some(r => r.isVisible && r.reactMeasuredHeight !== void 0 && Math.abs(r.reactMeasuredHeight - r.size) >= IXl) && e.push({
    type: "react-row-height-drift",
    label: "React-owned row height differs from virtualizer size"
  }), Kww(t.rows) && e.push({
    type: "dom-row-overlap",
    label: "Rendered rows overlap in the DOM"
  });
  const i = t.reactPlaneGeometry;
  return i !== void 0 && (i.innerContentBoxWidthPx !== void 0 && Math.abs(i.epochContentWidthPx - i.innerContentBoxWidthPx) > Sbv && e.push({
    type: "epoch-width-drift",
    label: `Epoch width ${i.epochContentWidthPx}px differs from the inner content box ${i.innerContentBoxWidthPx}px`
  }), i.defects.some(r => r.kind === "oscillation-terminated" || r.kind === "stale-measurement-rejected") && e.push({
    type: "stale-sample-rejected",
    label: "A row measurement was rejected as stale or oscillating"
  })), t.isConversationSwitchScrollPending && e.push({
    type: "conversation-switch-pending",
    label: "Conversation switch scroll gate is active"
  }), e;
}