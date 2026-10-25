function FRS(e) {
  const {
      instantiationService: t,
      composerDataService: n,
      storageService: i,
      composerDataHandle: r,
      headers: s,
      generatingBubbleIds: o,
      composerStatus: a,
      latestChatGenerationUUID: c,
      isSubagent: l,
      conversationDensity: u,
      switchModeAcceptKeybinding: h,
      hideFeedbackActions: p,
      hideHumanMessages: g,
      resolvedBcId: f,
      filledHumanBubbles: v
    } = e,
    b = xr(),
    y = b.workbenchEnvironmentService.isGlass === !0,
    w = t.invokeFunction(le => le.get($f)),
    E = gwS(o),
    x = He(() => OOh({
      composer: n.getComposerData(r())
    })),
    A = iI(xdm),
    M = () => !A(),
    D = He(le => (le?.dispose(), new xRS(r(), n, i, () => x().normalizationMode, () => A(), b.serverConfigService)));
  Rn(() => D().dispose());
  const L = D,
    O = He(() => {
      const le = new Map();
      return s().forEach((ue, de) => {
        le.set(ue.bubbleId, {
          header: ue,
          index: de
        });
      }), le;
    }),
    F = vCr(new Map(), iy_);
  let H = !1;
  const B = () => {
    H || (H = !0, F.publish(yr(() => jwh(yr(r)))));
  };
  sn(() => {
    const le = r();
    H && F.publish(jwh(le));
  }), Rn(() => F.dispose());
  const G = iI("composer_react_transcript_working_indicator"),
    j = iI("composer_transcript_steer_float_up"),
    q = $0S(),
    z = He(() => {
      const le = n.getComposerData(r());
      return le !== void 0 && $Mo(le) ? !1 : q();
    }),
    Y = iI("composer_auto_routing_result_display"),
    Z = iI(a1S),
    X = iI(xKd),
    K = He(() => {
      const le = r(),
        ue = n.getComposerData(le);
      if (!ue) return !1;
      if (ue.hasBlockingPendingActions === !0 || n.getIsBlockingUserDecision(le)) return !0;
      if (!M()) return !1;
      const de = yr(() => ue.conversationMap);
      return vR_({
        headers: s(),
        getBubble: pe => de[pe],
        getTaskComposerHandle: pe => n.getHandleIfLoadedReactive(pe),
        parentConversationState: ue.conversationState
      }) > 0;
    }),
    Q = He(() => x().useProjectWorkGrouping),
    te = He(() => {
      const le = s();
      return yr(() => le.filter(ue => ue.grouping?.toolFormerTool === ct.TASK_V2));
    }),
    ee = He(() => bYy(te(), n.getComposerData(r())?.conversationState), new Map(), {
      equals: Caa
    }),
    ne = LCS({
      headers: te,
      countTaskCalls: M,
      composer: () => n.getComposerData(r()),
      projectWorkGrouping: Q,
      backgroundWorkItems: Bk(b.backgroundWorkService.backgroundWorkItems),
      getTaskComposerHandle: le => n.getHandleIfLoadedReactive(le),
      getAgentHeader: le => w.getAgentHeader(le),
      hydrateCloudChildHeader: (le, ue) => Uum(w, le, ue)
    }),
    oe = He(() => ({
      conversationDensity: u(),
      showWorkInProgressHeader: G(),
      includeEndOfTurnSummary: z(),
      showRoutedModelInWorkHeader: !Y(),
      hideHumanMessages: g === !0,
      useProjectWorkGrouping: x().useProjectWorkGrouping,
      useProjectTranscriptPresentation: !1,
      floatSteers: j(),
      filledHumanBubbles: v?.() === !0
    }));
  return {
    transcriptSource: D,
    planeTranscriptSource: L,
    generatingBubbleIds: E,
    headerByBubbleId: O,
    showWorkInProgressHeader: G,
    includeEndOfTurnSummary: z,
    planePresentationInputs: oe,
    hasRunningSubagentsInLastTurn: K,
    runningTaskByBubbleId: ne,
    taskCompletedAtMsByBubbleId: ee,
    bindRows: ({
      rows: le,
      agentReference: ue,
      autoRunConfig: de,
      innerScrollContainerRef: pe
    }) => {
      const fe = new Map();
      let me;
      const Ce = (li, gr) => {
          const es = r(),
            _c = n.getComposerData(es)?.composerId ?? es.composerId;
          me !== _c && (me = _c, fe.clear());
          const ji = O(),
            hr = gr.map(Ss => {
              const la = ji.get(Ss)?.header.grouping;
              return {
                bubbleId: Ss,
                toolCallCase: la?.toolCallCase,
                path: la?.toolDisplayPath,
                editLinesAdded: la?.editLinesAdded,
                editLinesRemoved: la?.editLinesRemoved
              };
            }),
            Gi = hr.map(Ss => `${Ss.bubbleId}\0${Ss.toolCallCase ?? ""}\0${Ss.path ?? ""}\0${Ss.editLinesAdded ?? -1}\0${Ss.editLinesRemoved ?? -1}`).join(""),
            bs = fe.get(li);
          if (bs !== void 0 && bs.signature === Gi) return bs.promise;
          const qo = q1S(hr);
          if (qo.length === 0) return Promise.resolve(void 0);
          const Fa = b.instantiationService.invokeFunction(Ss => Ss.get(Ada)),
            ta = V1S({
              vsContext: b,
              composerDataHandle: es,
              bubbleIds: qo,
              composerId: _c,
              scopeTag: `ag:${li}`,
              diffScopeService: Fa
            });
          return fe.set(li, {
            signature: Gi,
            promise: ta
          }), ta;
        },
        ye = He(() => VAS(t)),
        ke = t.invokeFunction(li => {
          const gr = li.get(ju),
            es = li.get(Yo),
            Ra = li.get(pi);
          return {
            submitFeedback: _c => sYp(gr, {
              ..._c,
              source: NCr
            }),
            reportRetract: _c => void gr.reportAgentFeedback(_c.requestId, B2n.RETRACTED, _c.canonicalModelName, void 0, NCr, _c.variant),
            trackShown: (_c, ji) => es.trackEvent("agent.feedback_popup.shown", {
              requestId: _c,
              clientSource: NCr,
              variant: ji
            }),
            trackDismissed: _c => es.trackEvent("agent.feedback_popup.dismissed", {
              requestId: _c,
              source: "modal_close",
              clientSource: NCr
            }),
            notifySubmitted: () => Ra.notify({
              severity: _i.Success,
              message: "Thanks for your feedback!",
              id: NRS
            })
          };
        }),
        Re = p8n(rBh, () => y),
        Ne = He(() => {
          if (y) return I5o(b.languageService);
        }),
        [Ke] = Z$e(uSi, b.configurationService, dSi),
        qe = li => b.backgroundComposerDataService.data.backgroundComposers.find(gr => gr.bcId === li),
        je = He(() => {
          const li = r();
          return t.invokeFunction(gr => Fnb({
            canvasService: gr.get(yH),
            clipboardService: gr.get(Fu),
            composerFileService: gr.get(pz),
            composerDataHandle: li,
            composerDataService: n,
            glassCommandService: b.workbenchEnvironmentService.isGlass === !0 ? b.commandService : void 0,
            instantiationService: t,
            notificationService: gr.get(pi),
            openerService: gr.get(zs),
            pathService: gr.get(ql),
            resolveCloudCanvasSourceDirectory: es => B7o({
              ownerAgentId: es,
              workspaceRootPath: qe(es)?.workspaceRootPath
            }),
            terminalExecutionService: gr.get(Brt),
            toolCallHumanReviewService: gr.get(yz),
            workspaceCollectionService: gr.get(oz),
            workspaceContextService: gr.get(ei)
          }));
        }),
        it = () => f?.() ?? r().composerId,
        Ge = AwS(() => f?.(), () => r().composerId),
        Xe = HwS(b, it, Ge, ue),
        Be = new Set(),
        dt = () => ue()?.header.id ?? r().composerId,
        et = He(() => {
          const li = je();
          return t.invokeFunction(gr => C_p({
            getHostAgentId: dt,
            linkServices: {
              commandService: b.commandService,
              environmentService: b.workbenchEnvironmentService,
              openerService: gr.get(zs)
            },
            openAgentFile: li.openAgentFile,
            openFile: (es, Ra, _c) => tn(es) ? Promise.resolve() : li.openFile(es, Ra, _c),
            openArtifactVideo: es => {
              Be.has(es) || (Be.add(es), Xe.openArtifactVideo(es).then(Ra => {
                Ra || li.openFile(es);
              }).finally(() => {
                Be.delete(es);
              }));
            }
          }));
        }),
        Qe = He(() => {
          const li = le();
          for (let gr = li.length - 1; gr >= 0; gr--) {
            const es = li[gr];
            if (es?.kind === "turnActions" && es.isLastTurn) return es;
          }
        }),
        lt = bAS({
          getComposerId: it
        }),
        xe = He(() => lt(Xe.customComponents())),
        rt = He(() => CAS({
          artifactCacheService: b.artifactCacheService,
          getAgentId: it
        })),
        Ue = WwS({
          workspaceContextService: b.workspaceContextService,
          fileService: b.fileService
        }),
        mt = He(() => IAS({
          agentSource: ue()?.header.source,
          resolvedBcId: f?.()
        })),
        at = o1S(b),
        Je = He(() => npm({
          composerDataHandle: r(),
          composerDataService: n,
          toolCallHumanReviewService: t.invokeFunction(li => li.get(yz)),
          reactiveStorageService: b.reactiveStorageService
        })),
        ht = He(() => at(de?.(), Je(), r().composerId), void 0, {
          equals: e1S
        }),
        Ot = () => DXy(b.commandService),
        Tt = He(() => MXy(lE(), ht().autorunMode) ? Ot : void 0),
        Wt = (li, gr) => daa(li, gr, {
          hostAgentId: dt(),
          showLinkFavicons: !0,
          showProjectTaskStatus: y && X()
        }),
        Ht = t.invokeFunction(li => li.get($0)),
        Pt = t.invokeFunction(li => li.get(Yo)),
        Kt = t.invokeFunction(li => li.get($f)),
        gt = li => {
          const gr = Kt.getAgentHeader(li)?.name.value?.trim();
          return gr !== void 0 && gr.length > 0 ? gr : void 0;
        },
        st = new Map(),
        tt = new Map(),
        St = () => byp(r().composerId, n.getComposerData(r())?.createdFromBackgroundAgent?.bcId),
        kt = () => {
          const li = St();
          if (li === void 0) return Promise.resolve([]);
          let gr = st.get(li);
          return gr === void 0 && (gr = t.invokeFunction(es => es.get(vT).getBackgroundComposerInfo(li)).then(es => es.canvasStoreRoots.map(Ra => ({
            canvasesRoot: Ra.canvasesRoot,
            storeId: Ra.storeId
          })), es => {
            throw st.delete(li), es;
          }).then(es => (tt.set(li, es), es)), st.set(li, gr)), gr;
        },
        bt = () => {
          try {
            return b.experimentService.checkFeatureGate($Ee, {
              disableExposureLog: !0
            });
          } catch {
            return !1;
          }
        },
        Bt = li => {
          const gr = t.invokeFunction(es => es.get(yH).getUserCanvasIndexSnapshot());
          return sQh(gr, li);
        },
        Xt = () => t.invokeFunction(li => li.get(yH).resolveUserStoreId()),
        tn = VwS({
          isGateEnabled: bt,
          fetchRoots: kt,
          openCloudCanvas: li => t.invokeFunction(gr => gr.get(yH).openCloudCanvasWithFallback(li)),
          waitMs: gpm,
          lookupByCanvasId: Bt,
          resolveUserStoreId: Xt
        }),
        ln = (li, gr) => {
          tn(li) || je().onFileClick(li, gr);
        },
        an = new Map(),
        pn = li => {
          const gr = kpe(li);
          let es = an.get(gr);
          return es === void 0 && (es = t.invokeFunction(Ra => Ra.get(yH).resolveCloudCanvasTitle(li)).catch(() => {}), an.set(gr, es)), es;
        },
        In = pWy({
          getSelfAgentId: () => ue()?.header.id ?? r().composerId,
          resolveAgentName: gt
        }),
        Nn = dR_({
          agentRepository: Kt,
          getTranscriptAgentReference: () => ue(),
          getRootComposerId: li => n.getRootComposerId(li)
        }),
        {
          mcpServerIconStore: Ln,
          resolveMcpToolTitle: Ni
        } = rRS(Ht, t.invokeFunction(li => li.get(iEe))),
        {
          resolveMcpToolDisplay: Hi,
          isInternalMcpServer: Qn
        } = iRS(t.invokeFunction(li => li.get(KNe)), b.experimentService),
        Bn = (li, gr) => {
          et().open(Bx_({
            href: li,
            agentId: dt()
          }), Ptb(gr));
        },
        Ti = () => bW_(t.invokeFunction(li => li.get(gc)), HCS()),
        cr = DRS({
          agentReference: ue,
          artifactAgentId: it,
          toolRuntime: je
        }),
        _r = He(() => {
          const li = je(),
            gr = r(),
            es = ue() !== void 0,
            Ra = y,
            _c = Ne(),
            ji = {
              analyticsService: Pt,
              composerDataHandle: gr,
              ensureLatestTaskBySubagentSeed: B,
              getAgentReference: ue,
              getSwitchModeAcceptKeybinding: h,
              instantiationService: t,
              isGlass: y,
              latestTaskBySubagentStore: F,
              mcpService: Ht
            };
          return {
            copyToClipboard: li.copyToClipboard,
            lineTokenizer: _c,
            onFileClick: ln,
            onLinkIntent: hr => {
              const Gi = zvp(hr);
              Gi !== void 0 && li.preloadFileTab(Gi);
            },
            onUrlClick: li.onUrlClick,
            onCitationClick: hr => {
              if (hr.type === "file" && hr.href) {
                ln(hr.href, hr.startLine !== void 0 ? {
                  startLine: hr.startLine,
                  endLine: hr.endLine
                } : void 0);
                return;
              }
              if (hr.type === "terminal" && hr.href) {
                li.onTerminalClick(hr.href);
                return;
              }
              hr.href && li.onUrlClick(hr.href);
            },
            stopShellCommand: li.stopShellCommand,
            renderMarkdownLinkContent: Wt,
            richLinkPresentationProvider: dbh,
            mcpServerIconStore: Ln,
            resolveMcpToolTitle: Ni,
            resolveMcpToolDisplay: Hi,
            isInternalMcpServer: Qn,
            onLinkClick: Bn,
            codeBlockWordWrap: Ke(),
            stableDiffGroupKeys: y && Re(),
            projectAgentToolRows: y && A(),
            assistantMarkdownComponents: xe(),
            onPromptButtonSubmit: es ? Nn : void 0,
            preprocessAssistantMarkdown: el_,
            videoAnnotations: Ge(),
            resolveGenerateImageFileUrl: rt(),
            renderAssistantCodeBlock: hr => Mum(oxS, {
              codeProps: hr,
              wordWrap: Ke(),
              createStreamingTokenizer: Ra ? Ti : void 0,
              onOpenFile: (Gi, bs) => ln(Gi, bs)
            }),
            assistantInlineCode: {
              decorateInlineCode: In,
              onInlineCodeClick: hr => {
                li.onUrlClick(iFn(hr));
              },
              resolveInlineCodeTarget: async (hr, Gi) => {
                const bs = iFn(hr);
                if (kpo(bs)) return;
                if (fzi(bs)) {
                  if (!bt()) return;
                  const la = await kt().catch(() => {});
                  if (Gi.aborted) return;
                  const xn = await Sda(bs, la ?? [], Bt, Xt);
                  if (xn === void 0 || Gi.aborted) return;
                  const An = await Promise.race([pn(xn), $l(gpm).then(() => {})]);
                  return Gi.aborted ? void 0 : {
                    target: bs,
                    decoration: {
                      ...(An !== void 0 ? {
                        displayText: An
                      } : {}),
                      icon: Mum(ki, {
                        "aria-hidden": !0,
                        name: "brush",
                        style: vX
                      })
                    }
                  };
                }
                if (y && eTh(bs)) return bs;
                const qo = la => {
                    Qqt(bs) && tk_(b.metricsService, {
                      reason: la,
                      matchKind: sEo(bs),
                      surface: y ? "glass" : "classic"
                    });
                  },
                  Fa = Htt(bs);
                if (!Fa) return qo("parse-rejected");
                let ta;
                if (y) try {
                  var Ss = PRS();
                  const la = Ss.u(Wre(Gi)),
                    xn = await b.commandService.executeCommand(dMo, {
                      path: Fa.path
                    }, la.token);
                  ta = Gi.aborted ? void 0 : await je().resolveInlineCodeLinkPath({
                    path: Fa.path,
                    agentWorkspacePath: xn
                  });
                } catch (la) {
                  Ss.e = la;
                } finally {
                  Ss.d();
                } else {
                  const la = (await t.invokeFunction(xn => NHo({
                    composerDataHandle: gr,
                    composerFileService: xn.get(pz),
                    instantiationService: t,
                    path: Fa.path,
                    workspaceContextService: b.workspaceContextService
                  })))?.uri;
                  ta = la === void 0 ? void 0 : b.workspaceContextService.asRelativePath(la);
                }
                if (!Gi.aborted) return ta === void 0 ? qo("workspace-miss") : FGv({
                  ...Fa,
                  path: ta
                });
              },
              onInlineCodeClickResolved: hr => {
                if (fzi(hr)) {
                  const Gi = St();
                  Sda(hr, Gi !== void 0 ? tt.get(Gi) ?? [] : [], Bt, Xt).then(bs => {
                    bs !== void 0 && t.invokeFunction(qo => qo.get(yH).openCloudCanvasWithFallback(bs));
                  });
                  return;
                }
                jvp(hr, li.onFileClick);
              }
            },
            conversationDensity: u(),
            messageLayout: "default",
            renderToolCallCard: qIS(ji),
            renderToolCallExtras: KIS(ji),
            renderNotificationLine: zIS(ji),
            loadActivityGroupFileChangeSummary: Ce,
            onNotificationNavigate: (hr, Gi) => {
              const bs = hr[0];
              if (bs === void 0) return;
              const qo = Sqn(Gi ?? {});
              T0S(b, gr, bs, {
                forceSplit: qo
              });
            },
            onOpenSubagent: (hr, Gi) => {
              const bs = hr.sourceIds[0];
              if (bs === void 0) return;
              const qo = btn(n, gr, bs);
              N0S({
                instantiationService: t,
                parentHandle: gr,
                bubbleId: bs,
                isGlass: y,
                childComposerId: qo === void 0 ? hr.vm.subagentId : gNe(gr.data.conversationState, qo),
                title: hr.vm.description ?? "",
                openToSide: Sqn(Gi)
              }).catch(Vr);
            },
            getTurnActions: hr => ye().getTurnActions(hr, {
              agentReference: ue(),
              composerDataHandle: gr,
              lookupHeader: Gi => O().get(Gi)?.header
            }),
            renderEndOfTurnSummary: hr => JIS({
              summary: hr,
              lookupHeader: Gi => O().get(Gi)?.header,
              agentId: ue()?.header.id ?? gr.composerId,
              composerDataHandle: gr,
              instantiationService: t
            })
          };
        }, void 0, {
          equals: SAS
        }),
        Qr = y ? "glass" : "ide",
        Dr = (li, gr) => {
          if (li === void 0 || gr === void 0 || f?.() !== void 0 || l() === !0 || a() !== "completed" || !Y0S(gr)) return !1;
          const es = c(),
            Ra = n.getComposerBubble(r(), li);
          return es !== void 0 && Ra !== void 0 && Ra.capabilityType === void 0 && Ra.bcId === void 0 && VGh(r(), es) !== void 0;
        },
        si = li => {
          if (li.kind !== "assistantMarkdown") return;
          const gr = li.entry.sourceIds[0],
            es = gr === void 0 ? void 0 : n.getComposerBubble(r(), gr);
          if (!Dr(gr, es?.text)) return;
          const Ra = c(),
            _c = Qe()?.finalBubbleId,
            ji = li.entry.sourceIds[0];
          if (Ra === void 0 || _c === void 0 || ji !== _c) return;
          const hr = r(),
            Gi = VGh(hr, Ra);
          if (Gi === void 0) return;
          const bs = () => b.cursorAuthenticationService.granularPrivacyModeRawEnum() === bl.USAGE_CODEBASE_TRAINING_ALLOWED,
            qo = () => ({
              requestId: Ra,
              conversationId: hr.composerId,
              comparisonId: Gi.comparisonId,
              parentInvocationId: Gi.parentInvocationId,
              alternateInvocationId: Gi.alternateInvocationId,
              displayOrder: Gi.displayOrder,
              clientSource: Qr,
              comparisonConfigId: Gi.comparisonConfigId,
              alternateModelId: Gi.alternateModelId
            }),
            Fa = () => {
              q0S(hr, Gi.comparisonId) && b.analyticsService.trackEvent("agent.response_comparison.presented", qo());
            },
            ta = bs() && b.experimentService.checkFeatureGate("response_comparison_comment_prompt", {
              disableExposureLog: !0
            }),
            Ss = () => {
              const la = Gi.session.getSnapshot();
              if (la.selected === "alternate") {
                const xn = la.alternateResponse;
                xn.trim().length > 0 && n.updateComposerBubbleSetStore(hr, ji, An => An("text", xn));
              }
              Ror(hr, Ra);
            };
          return {
            displayOrder: Gi.displayOrder,
            session: Gi.session,
            commentPromptEnabled: ta,
            onCommentSubmitted: la => {
              const xn = la.trim(),
                An = Gi.session.getSnapshot().selected;
              xn.length === 0 || An === void 0 || !bs() || !K0S(hr, Gi.comparisonId) || b.analyticsService.trackEvent("agent.response_comparison.comment", {
                ...qo(),
                selectedCandidate: An,
                comment: xn,
                commentLength: xn.length
              });
            },
            onCommentFlowDone: la => {
              setTimeout(Ss, la === void 0 ? 0 : 1200);
            },
            scrollRoot: pe?.(),
            withConversationInset: !0,
            onPresented: () => {
              bs() && Fa();
            },
            onSelected: la => {
              bs() && b.experimentService.checkFeatureGate("response_comparison_comment_prompt", {
                disableExposureLog: !1
              }), bs() && V0S(hr, Gi.comparisonId) && (Fa(), b.analyticsService.trackEvent("agent.response_comparison.selected", {
                ...qo(),
                selectedCandidate: la.selectedCandidate,
                parentDwellMs: la.parentDwellMs,
                alternateDwellMs: la.alternateDwellMs
              })), !ta && Ss();
            },
            onOutcome: la => {
              !bs() || !z0S(hr, Gi.comparisonId) || ((la.selectedCandidate !== void 0 || la.parentDwellMs > 0 || la.alternateDwellMs > 0) && Fa(), b.analyticsService.trackEvent("agent.response_comparison.outcome", {
                ...qo(),
                selectedCandidate: la.selectedCandidate,
                parentDwellMs: la.parentDwellMs,
                alternateDwellMs: la.alternateDwellMs,
                parentViewed: la.parentDwellMs > 0,
                alternateViewed: la.alternateDwellMs > 0
              }));
            }
          };
        },
        Pr = () => {
          const li = r(),
            gr = n.getComposerData(li);
          if (gr === void 0) return;
          const es = ue(),
            Ra = Z() ? "menu" : "thumbs";
          return {
            handle: li,
            composer: gr,
            isGenerating: c1S(gr),
            feedbackRequest: gr.feedbackRequest,
            latestChatGenerationUUID: gr.latestChatGenerationUUID,
            backgroundAgentBcId: gr.createdFromBackgroundAgent?.bcId,
            agentSource: es?.header.source,
            agentId: es?.header.id,
            control: Ra
          };
        },
        Tr = (li, gr) => {
          if (!y) return;
          const es = gr.finalBubbleId === void 0 ? void 0 : n.getComposerBubble(li.handle, gr.finalBubbleId);
          if (!(gr.isLastTurn && Dr(gr.finalBubbleId, es?.text))) return X__({
            hideFeedbackActions: p,
            isDraft: li.agentSource === "draft",
            agentId: li.agentId,
            isLastTurn: gr.isLastTurn,
            isGenerating: li.isGenerating,
            anchorBubbleId: gr.finalBubbleId,
            feedbackRequest: li.feedbackRequest,
            forcedFeedbackRequest: l1S(li.latestChatGenerationUUID),
            latestChatGenerationUUID: li.latestChatGenerationUUID,
            status: li.isGenerating ? "generating" : void 0,
            getInlineRequestId: () => kha(n, li.handle, li.composer, {
              humanBubbleId: gr.humanBubbleId,
              finalBubbleId: gr.finalBubbleId,
              turnBubbleIds: gr.turnBubbleIds,
              isLastTurn: gr.isLastTurn
            }),
            persistence: LRS,
            control: li.control
          });
        },
        wr = li => {
          const gr = Pr();
          return gr === void 0 ? void 0 : Tr(gr, li);
        },
        gs = li => {
          if (!li.isLastTurn) return !1;
          const gr = li.finalBubbleId === void 0 ? void 0 : n.getComposerBubble(r(), li.finalBubbleId);
          return !Dr(li.finalBubbleId, gr?.text);
        },
        Er = He(() => mt() ? Ue : void 0),
        so = He(li => {
          const gr = new Map(),
            es = new Set(),
            Ra = Pr();
          for (const _c of le()) {
            const ji = ORS(_c);
            if (ji === void 0) continue;
            const hr = Ra === void 0 ? void 0 : Tr(Ra, ji);
            hr !== void 0 && gr.set(_c.rowId, vwS(li, _c.rowId, hr)), gs(ji) && es.add(_c.rowId);
          }
          return {
            deps: ke,
            resolutionByRowId: gr,
            trackImpressionRowIds: es
          };
        }, void 0, {
          equals: fwS
        }),
        ss = He(() => {
          const li = new Map();
          if (f?.() !== void 0 || l() === !0 || a() !== "completed") return li;
          const gr = Qe()?.finalBubbleId;
          if (gr === void 0) return li;
          for (const es of le()) {
            if (es.kind !== "assistantMarkdown" || es.entry.sourceIds[0] !== gr) continue;
            const Ra = si(es);
            Ra !== void 0 && li.set(es.rowId, Ra);
          }
          return li;
        }),
        ra = li => NCS({
          primaryBubbleId: li,
          fallbackBubbleIds: [],
          getBubble: gr => n.getComposerBubbleUntracked(r(), gr)
        }),
        Vo = He(() => ({
          conversationContext: _r(),
          toolApprovalContext: ht(),
          openExternalFileProtection: Tt(),
          uiContextMenuServices: cr(),
          getAssistantMessageCopyText: ra,
          turnFeedback: so(),
          responseComparisonByRowId: ss(),
          localImages: Er()
        }));
      return {
        conversationContext: _r,
        toolApprovalContext: ht,
        uiContextMenuServices: cr,
        feedbackDeps: ke,
        resolveFeedbackForRow: wr,
        shouldTrackTurnFeedbackImpressionForRow: gs,
        resolveResponseComparisonForRow: si,
        localImages: Er,
        planeHostBindings: Vo
      };
    }
  };
}
function BRS(e) {
  const {
      composerDataHandle: t
    } = e,
    n = FRS(e),
    {
      planeTranscriptSource: i,
      planePresentationInputs: r,
      hasRunningSubagentsInLastTurn: s,
      runningTaskByBubbleId: o,
      taskCompletedAtMsByBubbleId: a
    } = n,
    c = He(() => (t().composerId, new xwS(f => f.startsWith("human:") || f.startsWith(MAn) || f === o5i))),
    l = gk(uat),
    u = SnS(),
    [h, p] = $t([], {
      equals: nh
    }),
    g = n.bindRows({
      rows: h,
      agentReference: l,
      autoRunConfig: u?.autoRunConfig,
      innerScrollContainerRef: u?.innerScrollContainerRef
    });
  return {
    rowGap: B7n,
    conversationMaxWidth: "var(--composer-max-width, 640px)",
    planeTranscriptSource: i,
    planePresentationInputs: r,
    planeHostBindings: g.planeHostBindings,
    setTranscriptRows: p,
    hasRunningSubagentsInLastTurn: s,
    runningTaskByBubbleId: o,
    taskCompletedAtMsByBubbleId: a,
    syncRowEntrances: f => {
      c().sync(f);
    },
    shouldRowEnter: f => c().shouldEnter(f),
    markRowEntered: f => c().markEntered(f)
  };
}
Oit(), I(), Hf(), ti(), ro(), b_();
var fpm = 5e3,
  URS = 6e4,
  $RS = 10,
  HRS = 5e3,
  Eha = To(!1),
  Iha = To(void 0);
function xha(e) {
  const t = e.get(Iha);
  t !== void 0 && (clearTimeout(t), e.set(Iha, void 0));
}
function WRS(e) {
  const [t, n] = $t(),
    i = Ug();
  i.set(Eha, rn.document.visibilityState === "visible");
  const r = $a(i, Eha);
  return sn(() => {
    const s = () => {
      i.set(Eha, rn.document.visibilityState === "visible");
    };
    rn.document.addEventListener("visibilitychange", s), Rn(() => rn.document.removeEventListener("visibilitychange", s));
  }), sn(s => {
    const o = e.bcId();
    return o !== s && n(void 0), o;
  }, yr(() => e.bcId())), sn(() => {
    const s = e.bcId(),
      o = e.shouldFetch(),
      a = e.shouldPoll(),
      c = r();
    if (s === void 0 || !o) {
      n(void 0);
      return;
    }
    if (!c) return;
    let l = !1,
      u = 0;
    const h = async () => {
      try {
        const g = await (await e.aiService.backgroundComposerClient()).getBackgroundComposerTimings({
          bcId: s
        }, {
          timeoutMs: HRS
        });
        l || (u = 0, n(g.events));
      } catch {
        u++;
      }
      if (!l && a && u < $RS) {
        const p = u === 0 ? fpm : Math.min(URS, fpm * 2 ** Math.min(u, 4));
        xha(i), i.set(Iha, setTimeout(() => void h(), p));
      } else l || xha(i);
    };
    h(), Rn(() => {
      l = !0, xha(i);
    });
  }), t;
}
CC(), ybe(), I(), ti();
var vpm = new Set();
function GRS(e) {
  vpm.add(e);
}
function _pm(e) {
  vpm.delete(e);
}
function jRS(e) {
  sn(() => {
    e.isGenerating() && GRS(e.composerId());
  }), sn(xv(e.composerId, (t, n) => {
    n !== void 0 && n !== t && _pm(n);
  }, {
    defer: !0
  })), Rn(() => {
    _pm(e.composerId());
  });
}
SF(), PKi(), h9(), I(), ti();
var VRS = 48,
  bpm = 8,
  Aha = 320,
  qRS = 1,
  [zRS, KRS] = $t(!1);
function YRS(e) {
  KRS(e);
}
var Rha,
  Mha = new Set(),
  Dha = "",
  qAt = [],
  Pha = 0;
function ypm(e) {
  return e.length === 0 ? {
    startIndex: -1,
    endIndex: -1
  } : {
    startIndex: Math.min(...e),
    endIndex: Math.max(...e)
  };
}
function Spm(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(100, e)) : 0;
}
function xqn(e) {
  const t = [...new Set(e)].filter(s => s >= 0).sort((s, o) => s - o),
    n = [];
  let i, r;
  for (const s of t) {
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
function XRS(e) {
  const t = e.filter(n => !n.isActiveSticky && n.renderedStart !== void 0 && n.renderedHeight !== void 0).sort((n, i) => n.renderedStart - i.renderedStart);
  for (let n = 0; n < t.length - 1; n++) {
    const i = t[n];
    if (t[n + 1].renderedStart < i.renderedStart + i.renderedHeight - 2) return !0;
  }
  return !1;
}
function ZRS(e) {
  const t = [],
    n = e.rowCount > 0;
  n && e.isAtBottom && e.mountedEndIndex < e.rowCount - 1 && t.push({
    type: "tail-not-mounted",
    label: "Tail row is not mounted"
  }), n && e.mountedStartIndex === 0 && e.mountedEndIndex < e.visibleEndIndex && e.distanceFromBottom > e.viewportHeight && t.push({
    type: "mounted-top-away-from-bottom",
    label: "Mounted top while away from bottom"
  }), e.rows.some(r => r.isVisible && !r.isLoaded) && t.push({
    type: "visible-unloaded-row",
    label: "Visible row has unloaded bubble data"
  }), e.rows.some(r => r.isVisible && r.isMeasured && Math.abs(r.size - r.estimatedSize) >= VRS) && t.push({
    type: "large-estimate-drift",
    label: "Measured row height drift is large"
  }), e.rows.some(r => r.isVisible && r.renderedHeight !== void 0 && r.reactMeasuredHeight === void 0 && Math.abs(r.renderedHeight - r.size) >= bpm) && t.push({
    type: "dom-height-drift",
    label: "Rendered row height differs from virtualizer size"
  }), e.rows.some(r => r.isVisible && r.reactMeasuredHeight !== void 0 && Math.abs(r.reactMeasuredHeight - r.size) >= bpm) && t.push({
    type: "react-row-height-drift",
    label: "React-owned row height differs from virtualizer size"
  }), XRS(e.rows) && t.push({
    type: "dom-row-overlap",
    label: "Rendered rows overlap in the DOM"
  });
  const i = e.reactPlaneGeometry;
  return i !== void 0 && (i.innerContentBoxWidthPx !== void 0 && Math.abs(i.epochContentWidthPx - i.innerContentBoxWidthPx) > qRS && t.push({
    type: "epoch-width-drift",
    label: `Epoch width ${i.epochContentWidthPx}px differs from the inner content box ${i.innerContentBoxWidthPx}px`
  }), i.defects.some(r => r.kind === "oscillation-terminated" || r.kind === "stale-measurement-rejected") && t.push({
    type: "stale-sample-rejected",
    label: "A row measurement was rejected as stale or oscillating"
  })), e.isConversationSwitchScrollPending && t.push({
    type: "conversation-switch-pending",
    label: "Conversation switch scroll gate is active"
  }), t;
}