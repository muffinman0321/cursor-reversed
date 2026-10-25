function B40(t) {
  const e = as(),
    n = e.workbenchEnvironmentService.isGlass === !0,
    {
      composerDataService: i,
      composerUtilsService: r
    } = e,
    {
      currentComposer: s,
      composerDataHandle: o,
      updateCurrentComposer: a,
      unifiedMode: l
    } = v3n(() => t.composerDataHandle),
    c = vt(() => s().createdFromBackgroundAgent?.bcId),
    u = vt(() => c() !== void 0),
    d = vt(() => {
      const on = c();
      if (on) return e.backgroundComposerDataService.data.backgroundComposers.find(Xt => Xt.bcId === on);
    }),
    h = vt(() => {
      const on = d();
      return on?.diffStats?.totalFiles ?? on?.cachedFileCount ?? 0;
    }),
    p = vt(() => l() === "spec" && s().plan?.isSpec === !0),
    f = FNi(o),
    g = vt(() => {
      if (!n) return QF0(s().conversationState?.goalState);
    }),
    _ = xMn("agent_goal_continuation", () => g() !== void 0),
    b = vt(() => {
      if (_()) return g();
    }),
    y = vt(() => !u()),
    S = N2("long_running_jobs"),
    k = xC(e.backgroundWorkService.backgroundWorkItems),
    w = vt(() => e.composerDataService.getComposerCapability(o(), lo.QUEUING)),
    T = vt(() => (w()?.getQueueItemsReactive() ?? []).filter(on => YFe(on))),
    I = vt(() => {
      const on = s(),
        Xt = o(),
        vn = on.fullConversationHeadersOnly.length;
      return ws(() => BQa({
        composerDataService: e.composerDataService,
        handle: Xt,
        conversation: on.fullConversationHeadersOnly
      }));
    }),
    A = vt(() => T().length > 0 || I().length > 0),
    P = vt(() => s().isQueueExpanded ?? !0),
    M = vt(() => A()),
    N = vt(() => M() && P()),
    O = vt(() => {
      if (!S()) return [];
      const on = s().composerId;
      return k().filter(vn => vn.composerId === on).sort((vn, Hn) => vn.kind === Hn.kind ? 0 : vn.kind === "subagent" ? -1 : 1);
    }),
    U = vt(() => O().filter(on => on.kind === "shell").length),
    j = vt(() => O().length > 0),
    $ = vt(() => n40({
      shellCount: U(),
      totalCount: O().length
    })),
    [H, W] = Yt(!1),
    z = vt(() => j() && H()),
    [K] = mtt(async () => {
      const on = await e.pathService.userHome();
      return fbe(on);
    }),
    G = vt(() => {
      if (s().isNAL) {
        const Xt = s().conversationState.fileStatesV2;
        return Object.keys(Xt).map(vn => A6(st.file(vn), e.workbenchEnvironmentService.remoteAuthority, e.pathService.defaultUriScheme).toString()).filter(vn => !b3n(vn, K(), e.workspaceContextService));
      }
      const on = Object.keys(s().codeBlockData);
      return on ? on.filter(Xt => {
        if (b3n(Xt, K(), e.workspaceContextService)) return !1;
        const vn = s().codeBlockData[Xt];
        return Object.values(vn).some(Hn => !Hn.isNotApplied);
      }) : [];
    }, void 0, {
      equals: tOl
    }),
    Y = LBg(o, {
      includeSubComposers: !0
    }),
    Q = vt(() => u() ? [] : Y().filter(on => !b3n(on.uri.toString(), K(), e.workspaceContextService))),
    X = vt(() => {
      const on = Q();
      return on.length > 0 ? [...new Set(on.map(Xt => Xt.uri.toString()))] : [];
    }, void 0, {
      equals: tOl
    }),
    ee = vt(() => eOl(X())),
    te = vt(() => u() ? h() : ee().totalCount),
    ie = vt(() => eOl(G())),
    re = vt(() => u() ? te() > 0 : ie().totalCount > 0),
    se = vt(() => {
      const on = u() ? te() > 0 : Q().length > 0;
      return te() > 0 || on || !!t.forceVisible && re();
    }),
    oe = vt(() => te() > 0);
  jn(() => {
    const on = u() ? te() > 0 : Q().length > 0,
      Xt = s().isFileListExpanded,
      vn = re();
    !on && !vn && Xt && a({
      isFileListExpanded: !1
    });
  });
  const le = vt(() => ({
      ...t.style,
      position: "relative",
      display: "flex",
      "flex-direction": "column",
      height: "auto",
      gap: "0px",
      background: "var(--composer-pane-background)",
      transition: "box-shadow 0.2s ease-in-out"
    })),
    ce = vt(() => i.getPendingUserDecisionGroup(t.composerDataHandle).filter(Xt => oVm(Xt.clientSideTool))),
    ae = vt(() => i.getIsBlockingUserDecision(t.composerDataHandle)),
    de = WF0(o),
    ue = {
      canShowFileList: se,
      shouldShowFileCount: oe,
      numFiles: te,
      isFileListExpanded: () => s().isFileListExpanded ?? !1,
      onToggleFileList: () => {
        e.analyticsService.trackEvent("composer.toggled_changed_files_drawer");
        const on = !s().isFileListExpanded;
        a({
          isFileListExpanded: on
        });
      },
      chatStatus: () => f(),
      hasFilesChanged: re,
      hasAnyFiles: re,
      hasPendingEdits: () => u() ? te() > 0 : Q().length > 0,
      forceVisible: () => t.forceVisible
    },
    {
      shouldShowAcceptAll: pe,
      shouldShowRejectAll: me
    } = Zks(o),
    fe = vt(() => e.composerDataService.getComposerCapability(t.composerDataHandle, lo.TOOL_FORMER)?.isCurrentlyRunningTerminalInForeground() ?? !1),
    be = vt(() => e.toolCallHumanReviewService.isToolformerCurrentlyWaitingForMCPReview(t.composerDataHandle)),
    ge = vt(() => e.toolCallHumanReviewService.isToolformerCurrentlyWaitingForReview(t.composerDataHandle)),
    _e = vt(() => {
      if (!s()) return !1;
      if (u()) return te() > 0;
      if (t.forceVisible && re() || Q().length > 0) return !0;
      const vn = o();
      return e.composerCodeBlockService.getCodeBlockFileUris(vn).length > 0 ? !0 : e.composerDataService.getLoadedSubComposerHandles(vn).some(Rn => e.composerCodeBlockService.getCodeBlockFileUris(Rn).length > 0);
    }),
    Ee = vt(() => (s().fullConversationHeadersOnly.length, r.getHasPendingQuestionnaireAwaitingInput(o()))),
    ye = vt(() => {
      const Xt = i.getPendingUserDecisionGroup(t.composerDataHandle).find(vn => vn.clientSideTool === St.ASK_QUESTION);
      if (Xt) return Xt;
      if (Ee()) {
        const Hn = s().fullConversationHeadersOnly;
        if (Hn.length === 0) return;
        for (let Rn = Hn.length - 1; Rn >= 0; Rn--) {
          const Bn = Hn[Rn];
          if (!Bn) continue;
          const Hi = i.getComposerBubble(o(), Bn.bubbleId);
          if (!Hi || !Hi.toolFormerData || !(Hi.capabilityType === lo.TOOL_FORMER && Hi.toolFormerData.tool === St.ASK_QUESTION)) continue;
          const nr = Hi.toolFormerData.additionalData,
            $i = nr && "status" in nr ? nr.status : "pending";
          if ($i === "pending" || $i === "loading") {
            const mi = Hi.toolFormerData.toolCallId;
            if (!mi) continue;
            return {
              blocking: !0,
              clientSideTool: St.ASK_QUESTION,
              toolCallId: mi,
              decide: () => {},
              accept: () => {},
              reject: () => {},
              startedAt: Date.now()
            };
          }
        }
      }
    }),
    Te = vt(() => Ee() || !!ye()),
    Ce = vt(() => {
      const on = s();
      if (on.unifiedMode !== "debug") return null;
      const Xt = on.fullConversationHeadersOnly.length,
        vn = on.status,
        Rn = i.getLastAiBubble(o(), {
          skipSummarization: !0
        })?.text;
      return ws(() => jNi(on));
    }),
    De = vt(() => {
      const on = s();
      if (on.unifiedMode !== "debug") return !1;
      const Xt = on.fullConversationHeadersOnly;
      return Xt.length === 0 || Xt[Xt.length - 1]?.type === qr.HUMAN ? !1 : !!Ce();
    }),
    Re = vt(() => Ce()),
    Me = vt(() => j() && !De()),
    Fe = vt(() => s().pluginFlowState?.step === "confirm"),
    we = 320,
    [$e, Le] = Yt(!1),
    [qe, Ue] = Yt(!1),
    [Pe, Oe] = Yt(null),
    [Je, it] = Yt("user"),
    rt = vt(() => ({
      current: []
    })),
    Ke = vt(() => {
      const on = e.workspaceContextService.getWorkspace();
      return Pws({
        hasWorkspaceFolder: on.folders.length > 0
      });
    }),
    nt = vt(() => e.workspaceContextService.getWorkspace().folders[0]?.name),
    [ze] = mtt(async () => {
      try {
        return (await e.cursorAuthenticationService.getEmailAndSignUpType()).email ?? void 0;
      } catch {
        return;
      }
    }),
    ct = async () => {
      if ($e() || qe()) return;
      const on = s().pluginFlowState;
      if (!on?.selectedPlugin || on.step !== "confirm") return;
      const Xt = on.action === "add",
        vn = Je();
      let Hn = 1;
      Ue(!1), Le(!0), Oe(null), Xt && e.analyticsService.trackEvent("marketplace.plugin_install_leadup", {
        action: "add_plugin_slash_command_submitted",
        pluginName: on.selectedPlugin.name,
        location: "slash-command"
      });
      try {
        if (Hn = (await hBg({
          flowState: on,
          scope: vn,
          pluginsProviderService: e.pluginsProviderService,
          cursorAuthenticationService: e.cursorAuthenticationService,
          instantiationService: e.instantiationService
        })).removeActionScopeCountBefore, Xt) {
          e.analyticsService.trackEvent("marketplace.plugin_install", {
            pluginName: on.selectedPlugin.name,
            scope: vn,
            location: "slash-command"
          }), Ue(!0), Le(!1), await new Promise(nr => setTimeout(nr, we));
          const Hi = `/add-plugin ${on.selectedPlugin.slashCommandValue ?? on.selectedPlugin.name}`;
          o().setData("pluginFlowState", null);
          const vi = await e.composerService.createComposer({
            ignoreEmptyCheck: !0
          });
          if (vi) {
            e.composerDataService.updateComposerData(vi.weakHandle, {
              recentlyAddedPlugin: on.selectedPlugin
            });
            const nr = s(),
              mi = [...nr.fullConversationHeadersOnly].reverse().map(_r => nr.conversationMap[_r.bubbleId]).find(_r => _r?.type === qr.HUMAN && _r.text === Hi)?.richText ?? Hi;
            e.composerChatService.submitChatMaybeAbortCurrent(vi.composerId, Hi, {
              richText: mi
            });
          }
        } else Hn <= 1 ? e.analyticsService.trackEvent("marketplace.plugin_uninstall", {
          pluginName: on.selectedPlugin.name,
          scope: vn,
          location: "slash-command"
        }) : e.analyticsService.trackEvent("marketplace.plugin_scope_removed", {
          pluginName: on.selectedPlugin.name,
          scope: vn,
          location: "slash-command"
        }), Ue(!0), Le(!1), await new Promise(Bn => setTimeout(Bn, we)), o().setData("pluginFlowState", null);
      } catch (Rn) {
        e.composerLogService.error("Failed to process plugin action:", Rn);
        const Bn = NLl(Rn);
        Oe(Bn ? `Failed to install plugin: ${Bn}` : "Failed to process plugin installation");
      } finally {
        Le(!1), Ue(!1);
      }
    },
    ht = () => {
      const on = s().pluginFlowState;
      it("user"), o().setData("pluginFlowState", p4l(on?.action ?? "add"));
    };
  jn(() => {
    if (n || !Fe()) return;
    const on = Xt => {
      if ($e() || qe()) return;
      Xt.key === "Enter" && !Xt.shiftKey && (vr && Xt.metaKey && !Xt.ctrlKey || !vr && Xt.ctrlKey && !Xt.metaKey) && (Xt.preventDefault(), Xt.stopPropagation(), ct());
    };
    document.addEventListener("keydown", on, {
      capture: !0
    }), Zn(() => document.removeEventListener("keydown", on, {
      capture: !0
    }));
  });
  const xe = vt(() => "Review"),
    lt = vt(() => _e()),
    He = vt(() => {
      const on = s(),
        vn = !!((e.composerDataService.getComposerData(o()) ?? on)?.gitWorktree?.worktreePath || on?.gitWorktree?.worktreePath);
      return Te() || Fe() || De() && !vn ? !1 : !!(t.forceVisible && re() || lt() || Q().length > 0 || te() > 0 || ce().length > 0 || pe() || me() || fe() || be() || ge() || f() === "generating" && ae());
    }),
    Ne = vt(() => {
      const on = s();
      return on ? on.usageData !== void 0 && Object.keys(on.usageData).length > 0 : !1;
    }),
    tt = on => {
      const Xt = s(),
        vn = Xt.composerId,
        Hn = HV(Xt);
      e.composerViewsService.triggerScrollToBottom(o()), Hn?.targetId === on.id ? w()?.isSummarizationGenerationInFlight() ? w()?.saveEditedItemBackToQueue({
        query: Xt.text ?? "",
        extras: {
          ...on.extras,
          richText: Xt.richText,
          contextOverride: SS(Xt.context)
        }
      }) : (w()?.removeFromQueue(on.id), e.composerChatService.submitChatMaybeAbortCurrent(vn, Xt.text ?? "", {
        ...on.extras,
        richText: Xt.richText,
        contextOverride: SS(Xt.context),
        ignoreQueuing: !0,
        skipClearInput: !0
      }), e.composerDataService.updateComposerData(o(), {
        editingQueueItemId: void 0,
        ...f3n(),
        text: "",
        richText: ""
      }), e.composerContextService.resetContext(o()), e.composerEventService.fireShouldForceText({
        composerId: vn
      })) : w()?.submitQueueItem(on), e.composerDataService.updateComposerDataSetStore(o(), Rn => Rn("selectedQueueItemId", void 0));
    },
    ot = on => {
      w()?.removeFromQueue(on.id, {
        isUserDiscard: !0
      });
      const Xt = s(),
        vn = Xt.composerId;
      e.composerDataService.updateComposerDataSetStore(o(), Hn => Hn("selectedQueueItemId", void 0)), HV(Xt)?.targetId === on.id && (e.composerDataService.updateComposerData(o(), {
        editingQueueItemId: void 0,
        ...f3n(),
        text: "",
        richText: ""
      }), e.composerContextService.resetContext(o()), e.composerEventService.fireShouldForceText({
        composerId: vn
      })), w()?.tryDispatchNextQueueItem();
    },
    gt = on => {
      S3g(e, o(), on);
    },
    pt = vt(() => mG(s())),
    mt = on => {
      pt() || (async () => {
        const Xt = await e.composerService.createComposer({
          partialState: {
            text: on.query,
            richText: on.extras.richText ?? ""
          },
          openInNewTab: !0
        });
        Xt && (e.composerEventService.fireShouldForceText({
          composerId: Xt.composerId
        }), w()?.removeFromQueue(on.id));
      })();
    },
    bt = () => {
      e.commandService.executeCommand(hP, "chat", tYt);
    },
    It = vt(() => w()?.isSteeringAvailable() ?? !1),
    Et = vt(() => w()?.isSteeringFeatureEnabled() ?? !1),
    Tt = () => e.configurationService.getValue(dW) === "steer",
    Gt = () => e.configurationService.getValue(xAe) === "steer",
    [jt, Ft] = Yt(Tt()),
    [Wt, nn] = Yt(Gt()),
    tn = e.configurationService.onDidChangeConfiguration(on => {
      on.affectsConfiguration(dW) && Ft(Tt()), on.affectsConfiguration(xAe) && nn(Gt());
    });
  Zn(() => tn.dispose());
  const [gn, Tn] = c7(e.storageService, "steerQueuedMessagesNuxDismissed"),
    In = vt(() => Et() && Wt() === !0),
    en = vt(() => Et() && jt() !== !0 && gn() !== !0 && It() && T().length > 0);
  let wn = !1;
  jn(() => {
    en() && !wn && (wn = !0, e.analyticsService.trackEvent("composer.steer_queue_nux.shown", {
      surface: "editor",
      queuedItemCount: T().length
    }));
  });
  const fn = () => {
      e.analyticsService.trackEvent("composer.steer_queue_nux.action", {
        surface: "editor",
        action: "open_settings",
        queuedItemCount: T().length
      }), Tn(!0), bt();
    },
    xn = () => {
      e.analyticsService.trackEvent("composer.steer_queue_nux.action", {
        surface: "editor",
        action: "keep_queuing",
        queuedItemCount: T().length
      }), Tn(!0);
    },
    di = on => {
      w()?.sendQueueItemPreferringSteer(on.id), e.composerDataService.updateComposerDataSetStore(o(), Xt => Xt("selectedQueueItemId", void 0));
    },
    Vn = (on, Xt, vn) => {
      w()?.reorderQueueById(on, Xt, vn);
    },
    Ti = async on => {
      await e.backgroundWorkService.killBackgroundWork(on);
    },
    hi = async on => {
      await e.composerViewsService.showAndFocus(on, {
        view: "editor"
      }), e.composerDataService.setLastFocusedComposerId(on);
    },
    Ai = async on => {
      e.workbenchEnvironmentService.isGlass && e.instantiationService.invokeFunction(vn => {
        const Hn = Number(on);
        if (!Number.isInteger(Hn)) return !1;
        const Rn = s().composerId,
          Bn = vn.get(uy).instances.find(Hi => {
            const vi = Hi.reconnectionProperties?.data;
            return vi?.agentOwned === !0 && vi.backgroundShellId === Hn && vi.conversationId === Rn;
          });
        return Bn ? (vn.get(s1s).setEditorPanelVisibility({
          source: "local-user-intent",
          visible: !0
        }), vn.get($Ve).activateTerminalResource({
          terminalId: Bn.instanceId
        }), !0) : !1;
      }) || (await e.backgroundWorkService.openBackgroundShell(on));
    },
    Ci = vt(() => s().activeCanvas),
    un = vt(() => vhe(Ci()) !== void 0),
    Ln = vt(() => {
      const on = vhe(Ci());
      return on ? $F0(on) : "";
    }),
    [Jn, Pi] = Yt(!1),
    Mi = () => e.instantiationService.invokeFunction(on => on.get(a5)),
    $n = () => e.instantiationService.invokeFunction(on => on.get(qh)),
    Nn = async () => {
      const on = vhe(Ci());
      if (!(!on || Jn())) {
        Pi(!0);
        try {
          const Xt = pt() ? c() : void 0;
          await DBg(on, Mi(), e.notificationService, {
            structuredLogService: $n(),
            openOptions: Xt ? {
              ownerAgentId: Xt,
              sourceResource: y4l({
                ownerAgentId: Xt,
                sourcePath: on.path
              })
            } : void 0
          });
        } catch (Xt) {
          const vn = Xt instanceof Error ? Xt.message : String(Xt);
          e.notificationService.error(`Failed to open canvas: ${vn}`);
        } finally {
          Pi(!1);
        }
      }
    },
    Gn = vt(() => !!t.forceCollapsedTopBar),
    [Ei, Pn] = Yt(!1);
  jn(() => {
    const on = Gn(),
      Xt = Ei();
    on && !Xt && s().isFileListExpanded && a({
      isFileListExpanded: !1
    }), Pn(on);
  });
  const An = vt(() => !!s()?.gitWorktree?.worktreePath),
    zn = vt(() => Q().length > 0 || s().isFileListExpanded || lt() ? !0 : ce().length > 0 || Te() || De() || Fe() || un() || re() && (An() || Q().length > 0) || A() || b() !== void 0 || j()),
    kn = vt(() => {
      const on = de(),
        Xt = se(),
        vn = M(),
        Hn = b() !== void 0,
        Rn = Me(),
        Bn = un(),
        Hi = zn(),
        vi = Te(),
        nr = De(),
        $i = Fe(),
        mi = He();
      return Hi && (on || Xt || vn || Hn || Bn || Rn || vi || nr || $i || mi);
    }),
    Di = vt(() => un() && (Me() || M() || He()));
  return Ie(Bt, {
    get when() {
      return Kr(() => !p())() && (kn() || Ne() || t.forceVisible);
    },
    get children() {
      var on = j7g();
      return on.addEventListener("mousedown", Xt => t.onStartDrag?.(Xt)), je(on, Ie(Bt, {
        get when() {
          return kn() || t.forceVisible;
        },
        get children() {
          return [Ie(Bt, {
            get when() {
              return Kr(() => !!Te())() && ye();
            },
            get children() {
              return Ie(a40, {
                get composerDataHandle() {
                  return o();
                },
                get pendingDecision() {
                  return ye();
                }
              });
            }
          }), Ie(Bt, {
            get when() {
              return De();
            },
            get children() {
              return [Ie(iP0, {
                get composerDataHandle() {
                  return o();
                },
                get lastAiMessage() {
                  return Re();
                }
              }), Ie(Bt, {
                get when() {
                  return He();
                },
                get children() {
                  var Xt = yNn();
                  return Xt.style.setProperty("height", "1px"), Xt.style.setProperty("background", "color-mix(in srgb, var(--cursor-stroke-tertiary, var(--vscode-widget-border)) 40%, transparent)"), Xt.style.setProperty("margin", "1px 0px"), Xt;
                }
              })];
            }
          }), Ie(Bt, {
            get when() {
              return Kr(() => !!Fe())() && s().pluginFlowState?.selectedPlugin;
            },
            children: Xt => Ie(zBg, {
              get selectedPlugin() {
                return Xt();
              },
              get action() {
                return s().pluginFlowState?.action ?? "add";
              },
              get scopeOptions() {
                return Ke();
              },
              get selectedScope() {
                return Je();
              },
              onScopeChange: it,
              get workspaceName() {
                return nt();
              },
              get userEmail() {
                return ze();
              },
              get scopeOptionRefsRef() {
                return rt();
              },
              location: "toolbar",
              onDetailsClick: () => {
                const vn = Xt();
                e.instantiationService.invokeFunction(Hn => {
                  O4e(Hn, vn.sourceType === "third-party" ? {
                    kind: "browse"
                  } : {
                    kind: "detail",
                    pluginId: vn.id.toString()
                  });
                });
              },
              onConfirm: () => void ct(),
              onCancel: ht,
              get isLoading() {
                return $e();
              },
              get error() {
                return Pe();
              },
              get portalRoot() {
                return e.portalElement;
              }
            })
          }), Ie(Bt, {
            get when() {
              return un();
            },
            get children() {
              return [(() => {
                var Xt = U7g(),
                  vn = Xt.firstChild,
                  Hn = vn.firstChild,
                  Rn = Hn.firstChild,
                  Bn = Rn.firstChild,
                  Hi = Bn.nextSibling,
                  vi = Hn.nextSibling;
                return Xt.style.setProperty("position", "relative"), vn.style.setProperty("display", "flex"), vn.style.setProperty("align-items", "center"), vn.style.setProperty("justify-content", "space-between"), `${uot}px` != null ? vn.style.setProperty("height", `${uot}px`) : vn.style.removeProperty("height"), vn.style.setProperty("gap", "8px"), Hn.style.setProperty("display", "flex"), Hn.style.setProperty("align-items", "center"), Hn.style.setProperty("flex", "1"), Hn.style.setProperty("min-width", "0"), Bn.style.setProperty("color", "var(--cursor-icon-secondary)"), Bn.style.setProperty("font-size", "14px"), Bn.style.setProperty("flex-shrink", "0"), je(Hi, Ln), vi.style.setProperty("display", "flex"), vi.style.setProperty("align-items", "center"), vi.style.setProperty("gap", "6px"), vi.style.setProperty("padding-right", "8px"), vi.style.setProperty("flex-shrink", "0"), je(vi, Ie(dl, {
                  variant: "secondary",
                  class: "py-0",
                  onClick: () => void Nn(),
                  get style() {
                    return QMe();
                  },
                  get disabled() {
                    return Jn();
                  },
                  get showLoadingSpinner() {
                    return Jn();
                  },
                  hintText: "Open or refocus the canvas tab",
                  children: "Open"
                })), Wn(nr => {
                  var $i = XLi(!1, "180px"),
                    mi = ni.asClassName(yt.brush),
                    _r = {
                      ...QQt(),
                      color: "var(--cursor-icon-secondary)"
                    };
                  return nr.e = Ka(Rn, $i, nr.e), mi !== nr.t && Lr(Bn, nr.t = mi), nr.a = Ka(Hi, _r, nr.a), nr;
                }, {
                  e: void 0,
                  t: void 0,
                  a: void 0
                }), Xt;
              })(), Ie(Bt, {
                get when() {
                  return Di();
                },
                get children() {
                  var Xt = yNn();
                  return Xt.style.setProperty("height", "1px"), Xt.style.setProperty("background", "color-mix(in srgb, var(--cursor-stroke-tertiary, var(--vscode-widget-border)) 40%, transparent)"), Xt.style.setProperty("margin", "1px 0px"), Xt;
                }
              })];
            }
          }), Ie(Bt, {
            get when() {
              return Me();
            },
            get children() {
              return [(() => {
                var Xt = F4l(),
                  vn = Xt.firstChild,
                  Hn = vn.firstChild,
                  Rn = Hn.firstChild,
                  Bn = Rn.firstChild,
                  Hi = Bn.nextSibling;
                return Xt.style.setProperty("position", "relative"), vn.style.setProperty("display", "flex"), vn.style.setProperty("align-items", "center"), vn.style.setProperty("justify-content", "space-between"), `${uot}px` != null ? vn.style.setProperty("height", `${uot}px`) : vn.style.removeProperty("height"), Hn.addEventListener("click", () => W(!H())), Hn.style.setProperty("display", "flex"), Hn.style.setProperty("align-items", "center"), Hn.style.setProperty("cursor", "pointer"), Hn.style.setProperty("flex", "1"), Bn.style.setProperty("color", "var(--cursor-icon-secondary)"), Bn.style.setProperty("font-size", "14px"), Bn.style.setProperty("flex-shrink", "0"), Bn.style.setProperty("transition", "transform 0.1s"), je(Hi, $), je(Xt, Ie(Bt, {
                  get when() {
                    return z();
                  },
                  get children() {
                    return Ie(F40, {
                      get items() {
                        return O();
                      },
                      onKill: Ti,
                      onOpenSubagent: hi,
                      onOpenShell: Ai
                    });
                  }
                }), null), Wn(vi => {
                  var nr = {
                      ...XLi(!0, "180px")
                    },
                    $i = H() ? "rotate(90deg)" : "rotate(0deg)",
                    mi = ni.asClassName(yt.chevronRight),
                    _r = {
                      ...QQt(),
                      color: "var(--cursor-icon-secondary)"
                    };
                  return vi.e = Ka(Rn, nr, vi.e), $i !== vi.t && ((vi.t = $i) != null ? Bn.style.setProperty("transform", $i) : Bn.style.removeProperty("transform")), mi !== vi.a && Lr(Bn, vi.a = mi), vi.o = Ka(Hi, _r, vi.o), vi;
                }, {
                  e: void 0,
                  t: void 0,
                  a: void 0,
                  o: void 0
                }), Xt;
              })(), Ie(Bt, {
                get when() {
                  return M() || b() !== void 0 || He();
                },
                get children() {
                  var Xt = yNn();
                  return Xt.style.setProperty("height", "1px"), Xt.style.setProperty("background", "color-mix(in srgb, var(--cursor-stroke-tertiary, var(--vscode-widget-border)) 40%, transparent)"), Xt.style.setProperty("margin", "1px 0px"), Xt;
                }
              })];
            }
          }), Ie(Bt, {
            get when() {
              return M();
            },
            get children() {
              return [(() => {
                var Xt = F4l(),
                  vn = Xt.firstChild,
                  Hn = vn.firstChild,
                  Rn = Hn.firstChild,
                  Bn = Rn.firstChild,
                  Hi = Bn.nextSibling;
                return Xt.style.setProperty("position", "relative"), je(Xt, Ie(Bt, {
                  get when() {
                    return en();
                  },
                  get children() {
                    return Ie(Y7g, {
                      onKeepQueuing: xn,
                      onOpenSettings: fn
                    });
                  }
                }), vn), vn.style.setProperty("display", "flex"), vn.style.setProperty("align-items", "center"), vn.style.setProperty("justify-content", "space-between"), `${uot}px` != null ? vn.style.setProperty("height", `${uot}px`) : vn.style.removeProperty("height"), Hn.addEventListener("click", () => a({
                  isQueueExpanded: !P()
                })), Hn.style.setProperty("display", "flex"), Hn.style.setProperty("align-items", "center"), Hn.style.setProperty("cursor", "pointer"), Hn.style.setProperty("flex", "1"), Bn.style.setProperty("color", "var(--cursor-icon-secondary)"), Bn.style.setProperty("font-size", "14px"), Bn.style.setProperty("flex-shrink", "0"), Bn.style.setProperty("transition", "transform 0.1s"), je(Hi, () => {
                  const vi = T().length + I().length;
                  return Et() ? `${vi} Queued ${vi === 1 ? "Message" : "Messages"}` : `${vi} Queued`;
                }), je(Xt, Ie(Bt, {
                  get when() {
                    return N();
                  },
                  get children() {
                    return [Ie(L40, {
                      get composerId() {
                        return s().composerId;
                      },
                      get composerDataHandle() {
                        return o();
                      },
                      get queueItems() {
                        return T();
                      },
                      onQueueItemSubmit: tt,
                      onQueueItemSteer: di,
                      canSteer: It,
                      steerFeatureOn: Et,
                      steerEnabled: In,
                      get onQueueItemMoveToNewChat() {
                        return pt() ? void 0 : mt;
                      },
                      onOpenNewMessageSettings: bt,
                      onQueueItemRemove: ot,
                      onQueueItemEdit: gt,
                      onQueueItemReorder: Vn,
                      get isInputFocused() {
                        return t.isInputFocused;
                      },
                      ensureQueueExpanded: () => {
                        P() || a({
                          isQueueExpanded: !0
                        });
                      },
                      onReturnFocusToPrompt: () => {
                        e.composerViewsService.focus(s().composerId, !0);
                      }
                    }), Ie(Bt, {
                      get when() {
                        return I().length > 0;
                      },
                      get children() {
                        return Ie(N40, {
                          get items() {
                            return I();
                          }
                        });
                      }
                    })];
                  }
                }), null), Wn(vi => {
                  var nr = {
                      ...XLi(!0, "120px")
                    },
                    $i = P() ? "rotate(90deg)" : "rotate(0deg)",
                    mi = ni.asClassName(yt.chevronRight),
                    _r = {
                      ...QQt(),
                      color: "var(--cursor-icon-secondary)"
                    };
                  return vi.e = Ka(Rn, nr, vi.e), $i !== vi.t && ((vi.t = $i) != null ? Bn.style.setProperty("transform", $i) : Bn.style.removeProperty("transform")), mi !== vi.a && Lr(Bn, vi.a = mi), vi.o = Ka(Hi, _r, vi.o), vi;
                }, {
                  e: void 0,
                  t: void 0,
                  a: void 0,
                  o: void 0
                }), Xt;
              })(), Ie(Bt, {
                get when() {
                  return b() !== void 0 || He();
                },
                get children() {
                  var Xt = yNn();
                  return Xt.style.setProperty("height", "1px"), Xt.style.setProperty("background", "color-mix(in srgb, var(--cursor-stroke-tertiary, var(--vscode-widget-border)) 40%, transparent)"), Xt.style.setProperty("margin", "1px 0px"), Xt;
                }
              })];
            }
          }), Ie(Bt, {
            get when() {
              return b() !== void 0;
            },
            get children() {
              return [Ie(i40, {
                get composerId() {
                  return s().composerId;
                },
                composerDataHandle: o,
                goal: b,
                canMutate: y
              }), Ie(Bt, {
                get when() {
                  return He();
                },
                get children() {
                  var Xt = yNn();
                  return Xt.style.setProperty("height", "1px"), Xt.style.setProperty("background", "color-mix(in srgb, var(--cursor-stroke-tertiary, var(--vscode-widget-border)) 40%, transparent)"), Xt.style.setProperty("margin", "1px 0px"), Xt;
                }
              })];
            }
          }), Ie(Bt, {
            get when() {
              return He();
            },
            get children() {
              return Ie(U40, p1({
                styles: {},
                get composerDataHandle() {
                  return o();
                },
                get pendingDecisionGroup() {
                  return ce();
                },
                get isBlockingUserDecision() {
                  return ae();
                },
                get hasPendingQuestionnaire() {
                  return Te();
                },
                get onStartDrag() {
                  return t.onStartDrag;
                },
                get isDragging() {
                  return t.isDragging;
                },
                get acceptAllLabelOverride() {
                  return t.acceptAllLabelOverride;
                },
                get rejectAllLabelOverride() {
                  return t.rejectAllLabelOverride;
                },
                get onRejectAllOverrideClick() {
                  return t.onRejectAllOverrideClick;
                },
                get shouldShowReviewChangesButton() {
                  return lt();
                },
                get reviewButtonText() {
                  return xe();
                }
              }, ue));
            }
          })];
        }
      })), Wn(Xt => {
        var vn = {
            ...le()
          },
          Hn = `hide-if-empty ${Te() ? "has-pending-questionnaire" : ""} ${De() ? "has-pending-debug-reproduction" : ""} ${Fe() ? "has-plugin-confirm" : ""}`;
        return Xt.e = Ka(on, vn, Xt.e), Hn !== Xt.t && Lr(on, Xt.t = Hn), Xt;
      }, {
        e: void 0,
        t: void 0
      }), on;
    }
  });
}