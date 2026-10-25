function uHy(e) {
  const t = xr(),
    n = t.workbenchEnvironmentService.isGlass === !0,
    {
      composerDataService: i,
      composerUtilsService: r
    } = t,
    {
      currentComposer: s,
      composerDataHandle: o,
      updateCurrentComposer: a,
      unifiedMode: c
    } = ben(() => e.composerDataHandle),
    l = He(() => s().createdFromBackgroundAgent?.bcId),
    u = He(() => l() !== void 0),
    h = He(() => {
      const xn = l();
      if (xn) return t.backgroundComposerDataService.data.backgroundComposers.find(An => An.bcId === xn);
    }),
    p = He(() => {
      const xn = h();
      return xn?.diffStats?.totalFiles ?? xn?.cachedFileCount ?? 0;
    }),
    g = He(() => c() === "spec" && s().plan?.isSpec === !0),
    f = Tjn(o),
    v = He(() => {
      if (!n) return U7y(s().conversationState?.goalState);
    }),
    b = p8n("agent_goal_continuation", () => v() !== void 0),
    y = He(() => {
      if (b()) return v();
    }),
    w = He(() => !u()),
    E = iI("long_running_jobs"),
    x = Bk(t.backgroundWorkService.backgroundWorkItems),
    A = He(() => t.composerDataService.getComposerCapability(o(), fs.QUEUING)),
    M = He(() => (A()?.getQueueItemsReactive() ?? []).filter(xn => p0t(xn))),
    D = He(() => {
      const xn = s(),
        An = o(),
        Jn = xn.fullConversationHeadersOnly.length;
      return yr(() => Rmo({
        composerDataService: t.composerDataService,
        handle: An,
        conversation: xn.fullConversationHeadersOnly
      }));
    }),
    L = He(() => M().length > 0 || D().length > 0),
    O = He(() => s().isQueueExpanded ?? !0),
    F = He(() => L()),
    H = He(() => F() && O()),
    B = He(() => {
      if (!E()) return [];
      const xn = s().composerId;
      return x().filter(Jn => Jn.composerId === xn).sort((Jn, or) => Jn.kind === or.kind ? 0 : Jn.kind === "subagent" ? -1 : 1);
    }),
    G = He(() => B().filter(xn => xn.kind === "shell").length),
    j = He(() => B().length > 0),
    q = He(() => W7y({
      shellCount: G(),
      totalCount: B().length
    })),
    [z, Y] = $t(!1),
    Z = He(() => j() && z()),
    [X] = KYe(async () => {
      const xn = await t.pathService.userHome();
      return Loe(xn);
    }),
    K = He(() => {
      if (s().isNAL) {
        const An = s().conversationState.fileStatesV2;
        return Object.keys(An).map(Jn => rN(Ae.file(Jn), t.workbenchEnvironmentService.remoteAuthority, t.pathService.defaultUriScheme).toString()).filter(Jn => !yen(Jn, X(), t.workspaceContextService));
      }
      const xn = Object.keys(s().codeBlockData);
      return xn ? xn.filter(An => {
        if (yen(An, X(), t.workspaceContextService)) return !1;
        const Jn = s().codeBlockData[An];
        return Object.values(Jn).some(or => !or.isNotApplied);
      }) : [];
    }, void 0, {
      equals: Nra
    }),
    Q = wQp(o, {
      includeSubComposers: !0
    }),
    te = He(() => u() ? [] : Q().filter(xn => !yen(xn.uri.toString(), X(), t.workspaceContextService))),
    ee = He(() => {
      const xn = te();
      return xn.length > 0 ? [...new Set(xn.map(An => An.uri.toString()))] : [];
    }, void 0, {
      equals: Nra
    }),
    ne = He(() => Lra(ee())),
    oe = He(() => u() ? p() : ne().totalCount),
    ce = He(() => Lra(K())),
    le = He(() => u() ? oe() > 0 : ce().totalCount > 0),
    ue = He(() => {
      const xn = u() ? oe() > 0 : te().length > 0;
      return oe() > 0 || xn || !!e.forceVisible && le();
    }),
    de = He(() => oe() > 0);
  sn(() => {
    const xn = u() ? oe() > 0 : te().length > 0,
      An = s().isFileListExpanded,
      Jn = le();
    !xn && !Jn && An && a({
      isFileListExpanded: !1
    });
  });
  const pe = He(() => ({
      ...e.style,
      position: "relative",
      display: "flex",
      "flex-direction": "column",
      height: "auto",
      gap: "0px",
      background: "var(--composer-pane-background)",
      transition: "box-shadow 0.2s ease-in-out"
    })),
    fe = He(() => i.getPendingUserDecisionGroup(e.composerDataHandle).filter(An => xXd(An.clientSideTool))),
    me = He(() => i.getIsBlockingUserDecision(e.composerDataHandle)),
    Ce = P7y(o),
    ye = {
      canShowFileList: ue,
      shouldShowFileCount: de,
      numFiles: oe,
      isFileListExpanded: () => s().isFileListExpanded ?? !1,
      onToggleFileList: () => {
        t.analyticsService.trackEvent("composer.toggled_changed_files_drawer");
        const xn = !s().isFileListExpanded;
        a({
          isFileListExpanded: xn
        });
      },
      chatStatus: () => f(),
      hasFilesChanged: le,
      hasAnyFiles: le,
      hasPendingEdits: () => u() ? oe() > 0 : te().length > 0,
      forceVisible: () => e.forceVisible
    },
    {
      shouldShowAcceptAll: ke,
      shouldShowRejectAll: Re
    } = OSr(o),
    Ne = He(() => t.composerDataService.getComposerCapability(e.composerDataHandle, fs.TOOL_FORMER)?.isCurrentlyRunningTerminalInForeground() ?? !1),
    Ke = He(() => t.toolCallHumanReviewService.isToolformerCurrentlyWaitingForMCPReview(e.composerDataHandle)),
    qe = He(() => t.toolCallHumanReviewService.isToolformerCurrentlyWaitingForReview(e.composerDataHandle)),
    je = He(() => {
      if (!s()) return !1;
      if (u()) return oe() > 0;
      if (e.forceVisible && le() || te().length > 0) return !0;
      const Jn = o();
      return t.composerCodeBlockService.getCodeBlockFileUris(Jn).length > 0 ? !0 : t.composerDataService.getLoadedSubComposerHandles(Jn).some($n => t.composerCodeBlockService.getCodeBlockFileUris($n).length > 0);
    }),
    it = He(() => (s().fullConversationHeadersOnly.length, r.getHasPendingQuestionnaireAwaitingInput(o()))),
    Ge = He(() => {
      const An = i.getPendingUserDecisionGroup(e.composerDataHandle).find(Jn => Jn.clientSideTool === ct.ASK_QUESTION);
      if (An) return An;
      if (it()) {
        const or = s().fullConversationHeadersOnly;
        if (or.length === 0) return;
        for (let $n = or.length - 1; $n >= 0; $n--) {
          const vi = or[$n];
          if (!vi) continue;
          const no = i.getComposerBubble(o(), vi.bubbleId);
          if (!no || !no.toolFormerData || !(no.capabilityType === fs.TOOL_FORMER && no.toolFormerData.tool === ct.ASK_QUESTION)) continue;
          const jo = no.toolFormerData.additionalData,
            qs = jo && "status" in jo ? jo.status : "pending";
          if (qs === "pending" || qs === "loading") {
            const Ba = no.toolFormerData.toolCallId;
            if (!Ba) continue;
            return {
              blocking: !0,
              clientSideTool: ct.ASK_QUESTION,
              toolCallId: Ba,
              decide: () => {},
              accept: () => {},
              reject: () => {},
              startedAt: Date.now()
            };
          }
        }
      }
    }),
    Xe = He(() => it() || !!Ge()),
    Be = He(() => {
      const xn = s();
      if (xn.unifiedMode !== "debug") return null;
      const An = xn.fullConversationHeadersOnly.length,
        Jn = xn.status,
        $n = i.getLastAiBubble(o(), {
          skipSummarization: !0
        })?.text;
      return yr(() => bSr(xn));
    }),
    dt = He(() => {
      const xn = s();
      if (xn.unifiedMode !== "debug") return !1;
      const An = xn.fullConversationHeadersOnly;
      return An.length === 0 || An[An.length - 1]?.type === kr.HUMAN ? !1 : !!Be();
    }),
    et = He(() => Be()),
    Qe = He(() => j() && !dt()),
    lt = He(() => s().pluginFlowState?.step === "confirm"),
    xe = 320,
    [rt, Ue] = $t(!1),
    [mt, at] = $t(!1),
    [Je, ht] = $t(null),
    [Ot, Tt] = $t("user"),
    Wt = He(() => ({
      current: []
    })),
    Ht = He(() => {
      const xn = t.workspaceContextService.getWorkspace();
      return l7y({
        hasWorkspaceFolder: xn.folders.length > 0
      });
    }),
    Pt = He(() => t.workspaceContextService.getWorkspace().folders[0]?.name),
    [Kt] = KYe(async () => {
      try {
        return (await t.cursorAuthenticationService.getEmailAndSignUpType()).email ?? void 0;
      } catch {
        return;
      }
    }),
    gt = async () => {
      if (rt() || mt()) return;
      const xn = s().pluginFlowState;
      if (!xn?.selectedPlugin || xn.step !== "confirm") return;
      const An = xn.action === "add",
        Jn = Ot();
      let or = 1;
      at(!1), Ue(!0), ht(null), An && t.analyticsService.trackEvent("marketplace.plugin_install_leadup", {
        action: "add_plugin_slash_command_submitted",
        pluginName: xn.selectedPlugin.name,
        location: "slash-command"
      });
      try {
        if (or = (await h7y({
          flowState: xn,
          scope: Jn,
          pluginsProviderService: t.pluginsProviderService,
          cursorAuthenticationService: t.cursorAuthenticationService,
          instantiationService: t.instantiationService
        })).removeActionScopeCountBefore, An) {
          t.analyticsService.trackEvent("marketplace.plugin_install", {
            pluginName: xn.selectedPlugin.name,
            scope: Jn,
            location: "slash-command"
          }), at(!0), Ue(!1), await new Promise(jo => setTimeout(jo, xe));
          const no = `/add-plugin ${xn.selectedPlugin.slashCommandValue ?? xn.selectedPlugin.name}`;
          o().setData("pluginFlowState", null);
          const oo = await t.composerService.createComposer({
            ignoreEmptyCheck: !0
          });
          if (oo) {
            t.composerDataService.updateComposerData(oo.weakHandle, {
              recentlyAddedPlugin: xn.selectedPlugin
            });
            const jo = s(),
              Ba = [...jo.fullConversationHeadersOnly].reverse().map(Fc => jo.conversationMap[Fc.bubbleId]).find(Fc => Fc?.type === kr.HUMAN && Fc.text === no)?.richText ?? no;
            t.composerChatService.submitChatMaybeAbortCurrent(oo.composerId, no, {
              richText: Ba
            });
          }
        } else or <= 1 ? t.analyticsService.trackEvent("marketplace.plugin_uninstall", {
          pluginName: xn.selectedPlugin.name,
          scope: Jn,
          location: "slash-command"
        }) : t.analyticsService.trackEvent("marketplace.plugin_scope_removed", {
          pluginName: xn.selectedPlugin.name,
          scope: Jn,
          location: "slash-command"
        }), at(!0), Ue(!1), await new Promise(vi => setTimeout(vi, xe)), o().setData("pluginFlowState", null);
      } catch ($n) {
        t.composerLogService.error("Failed to process plugin action:", $n);
        const vi = BUo($n);
        ht(vi ? `Failed to install plugin: ${vi}` : "Failed to process plugin installation");
      } finally {
        Ue(!1), at(!1);
      }
    },
    st = () => {
      const xn = s().pluginFlowState;
      Tt("user"), o().setData("pluginFlowState", u7y(xn?.action ?? "add"));
    };
  sn(() => {
    if (n || !lt()) return;
    const xn = An => {
      if (rt() || mt()) return;
      An.key === "Enter" && !An.shiftKey && (Di && An.metaKey && !An.ctrlKey || !Di && An.ctrlKey && !An.metaKey) && (An.preventDefault(), An.stopPropagation(), gt());
    };
    document.addEventListener("keydown", xn, {
      capture: !0
    }), Rn(() => document.removeEventListener("keydown", xn, {
      capture: !0
    }));
  });
  const tt = He(() => "Review"),
    St = He(() => je()),
    kt = He(() => {
      const xn = s(),
        Jn = !!((t.composerDataService.getComposerData(o()) ?? xn)?.gitWorktree?.worktreePath || xn?.gitWorktree?.worktreePath);
      return Xe() || lt() || dt() && !Jn ? !1 : !!(e.forceVisible && le() || St() || te().length > 0 || oe() > 0 || fe().length > 0 || ke() || Re() || Ne() || Ke() || qe() || f() === "generating" && me());
    }),
    bt = He(() => {
      const xn = s();
      return xn ? xn.usageData !== void 0 && Object.keys(xn.usageData).length > 0 : !1;
    }),
    Bt = xn => {
      const An = s(),
        Jn = An.composerId,
        or = ROe(An);
      t.composerViewsService.triggerScrollToBottom(o()), or?.targetId === xn.id ? A()?.isSummarizationGenerationInFlight() ? A()?.saveEditedItemBackToQueue({
        query: An.text ?? "",
        extras: {
          ...xn.extras,
          richText: An.richText,
          contextOverride: PI(An.context)
        }
      }) : (A()?.removeFromQueue(xn.id), t.composerChatService.submitChatMaybeAbortCurrent(Jn, An.text ?? "", {
        ...xn.extras,
        richText: An.richText,
        contextOverride: PI(An.context),
        ignoreQueuing: !0,
        skipClearInput: !0
      }), t.composerDataService.updateComposerData(o(), {
        editingQueueItemId: void 0,
        ...Cjn(),
        text: "",
        richText: ""
      }), t.composerContextService.resetContext(o()), t.composerEventService.fireShouldForceText({
        composerId: Jn
      })) : A()?.submitQueueItem(xn), t.composerDataService.updateComposerDataSetStore(o(), $n => $n("selectedQueueItemId", void 0));
    },
    Xt = xn => {
      A()?.removeFromQueue(xn.id, {
        isUserDiscard: !0
      });
      const An = s(),
        Jn = An.composerId;
      t.composerDataService.updateComposerDataSetStore(o(), or => or("selectedQueueItemId", void 0)), ROe(An)?.targetId === xn.id && (t.composerDataService.updateComposerData(o(), {
        editingQueueItemId: void 0,
        ...Cjn(),
        text: "",
        richText: ""
      }), t.composerContextService.resetContext(o()), t.composerEventService.fireShouldForceText({
        composerId: Jn
      })), A()?.tryDispatchNextQueueItem();
    },
    tn = xn => {
      kXp(t, o(), xn);
    },
    ln = He(() => WG(s())),
    an = xn => {
      ln() || (async () => {
        const An = await t.composerService.createComposer({
          partialState: {
            text: xn.query,
            richText: xn.extras.richText ?? ""
          },
          openInNewTab: !0
        });
        An && (t.composerEventService.fireShouldForceText({
          composerId: An.composerId
        }), A()?.removeFromQueue(xn.id));
      })();
    },
    pn = () => {
      t.commandService.executeCommand(cR, "chat", Qir);
    },
    In = He(() => A()?.isSteeringAvailable() ?? !1),
    Nn = He(() => A()?.isSteeringFeatureEnabled() ?? !1),
    Ln = () => t.configurationService.getValue(Qre) === "steer",
    Ni = () => t.configurationService.getValue(uMe) === "steer",
    [Hi, Qn] = $t(Ln()),
    [Bn, Ti] = $t(Ni()),
    cr = t.configurationService.onDidChangeConfiguration(xn => {
      xn.affectsConfiguration(Qre) && Qn(Ln()), xn.affectsConfiguration(uMe) && Ti(Ni());
    });
  Rn(() => cr.dispose());
  const [_r, Qr] = jF(t.storageService, "steerQueuedMessagesNuxDismissed"),
    Dr = He(() => Nn() && Bn() === !0),
    si = He(() => Nn() && Hi() !== !0 && _r() !== !0 && In() && M().length > 0);
  let Pr = !1;
  sn(() => {
    si() && !Pr && (Pr = !0, t.analyticsService.trackEvent("composer.steer_queue_nux.shown", {
      surface: "editor",
      queuedItemCount: M().length
    }));
  });
  const Tr = () => {
      t.analyticsService.trackEvent("composer.steer_queue_nux.action", {
        surface: "editor",
        action: "open_settings",
        queuedItemCount: M().length
      }), Qr(!0), pn();
    },
    wr = () => {
      t.analyticsService.trackEvent("composer.steer_queue_nux.action", {
        surface: "editor",
        action: "keep_queuing",
        queuedItemCount: M().length
      }), Qr(!0);
    },
    gs = xn => {
      A()?.sendQueueItemPreferringSteer(xn.id), t.composerDataService.updateComposerDataSetStore(o(), An => An("selectedQueueItemId", void 0));
    },
    Er = (xn, An, Jn) => {
      A()?.reorderQueueById(xn, An, Jn);
    },
    so = async xn => {
      await t.backgroundWorkService.killBackgroundWork(xn);
    },
    ss = async xn => {
      await t.composerViewsService.showAndFocus(xn, {
        view: "editor"
      }), t.composerDataService.setLastFocusedComposerId(xn);
    },
    ra = async xn => {
      t.workbenchEnvironmentService.isGlass && t.instantiationService.invokeFunction(Jn => {
        const or = Number(xn);
        if (!Number.isInteger(or)) return !1;
        const $n = s().composerId,
          vi = Jn.get(Af).instances.find(no => {
            const oo = no.reconnectionProperties?.data;
            return oo?.agentOwned === !0 && oo.backgroundShellId === or && oo.conversationId === $n;
          });
        return vi ? (Jn.get(toa).setEditorPanelVisibility({
          source: "local-user-intent",
          visible: !0
        }), Jn.get(N7n).activateTerminalResource({
          terminalId: vi.instanceId
        }), !0) : !1;
      }) || (await t.backgroundWorkService.openBackgroundShell(xn));
    },
    Vo = He(() => s().activeCanvas),
    li = He(() => jue(Vo()) !== void 0),
    gr = He(() => {
      const xn = jue(Vo());
      return xn ? M7y(xn) : "";
    }),
    [es, Ra] = $t(!1),
    _c = () => t.instantiationService.invokeFunction(xn => xn.get(yH)),
    ji = () => t.instantiationService.invokeFunction(xn => xn.get(Yh)),
    hr = async () => {
      const xn = jue(Vo());
      if (!(!xn || es())) {
        Ra(!0);
        try {
          const An = ln() ? l() : void 0;
          await D7y(xn, _c(), t.notificationService, {
            structuredLogService: ji(),
            openOptions: An ? {
              ownerAgentId: An,
              sourceResource: TZ_({
                ownerAgentId: An,
                sourcePath: xn.path
              })
            } : void 0
          });
        } catch (An) {
          const Jn = An instanceof Error ? An.message : String(An);
          t.notificationService.error(`Failed to open canvas: ${Jn}`);
        } finally {
          Ra(!1);
        }
      }
    },
    Gi = He(() => !!e.forceCollapsedTopBar),
    [bs, qo] = $t(!1);
  sn(() => {
    const xn = Gi(),
      An = bs();
    xn && !An && s().isFileListExpanded && a({
      isFileListExpanded: !1
    }), qo(xn);
  });
  const Fa = He(() => !!s()?.gitWorktree?.worktreePath),
    ta = He(() => te().length > 0 || s().isFileListExpanded || St() ? !0 : fe().length > 0 || Xe() || dt() || lt() || li() || le() && (Fa() || te().length > 0) || L() || y() !== void 0 || j()),
    Ss = He(() => {
      const xn = Ce(),
        An = ue(),
        Jn = F(),
        or = y() !== void 0,
        $n = Qe(),
        vi = li(),
        no = ta(),
        oo = Xe(),
        jo = dt(),
        qs = lt(),
        Ba = kt();
      return no && (xn || An || Jn || or || vi || $n || oo || jo || qs || Ba);
    }),
    la = He(() => li() && (Qe() || F() || kt()));
  return _e(Dt, {
    get when() {
      return Wr(() => !g())() && (Ss() || bt() || e.forceVisible);
    },
    get children() {
      var xn = X$y();
      return xn.addEventListener("mousedown", An => e.onStartDrag?.(An)), Fe(xn, _e(Dt, {
        get when() {
          return Ss() || e.forceVisible;
        },
        get children() {
          return [_e(Dt, {
            get when() {
              return Wr(() => !!Xe())() && Ge();
            },
            get children() {
              return _e(a$y, {
                get composerDataHandle() {
                  return o();
                },
                get pendingDecision() {
                  return Ge();
                }
              });
            }
          }), _e(Dt, {
            get when() {
              return dt();
            },
            get children() {
              return [_e(wFy, {
                get composerDataHandle() {
                  return o();
                },
                get lastAiMessage() {
                  return et();
                }
              }), _e(Dt, {
                get when() {
                  return kt();
                },
                get children() {
                  var An = eVn();
                  return An.style.setProperty("height", "1px"), An.style.setProperty("background", "color-mix(in srgb, var(--cursor-stroke-tertiary, var(--vscode-widget-border)) 40%, transparent)"), An.style.setProperty("margin", "1px 0px"), An;
                }
              })];
            }
          }), _e(Dt, {
            get when() {
              return Wr(() => !!lt())() && s().pluginFlowState?.selectedPlugin;
            },
            children: An => _e(RQp, {
              get selectedPlugin() {
                return An();
              },
              get action() {
                return s().pluginFlowState?.action ?? "add";
              },
              get scopeOptions() {
                return Ht();
              },
              get selectedScope() {
                return Ot();
              },
              onScopeChange: Tt,
              get workspaceName() {
                return Pt();
              },
              get userEmail() {
                return Kt();
              },
              get scopeOptionRefsRef() {
                return Wt();
              },
              location: "toolbar",
              onDetailsClick: () => {
                const Jn = An();
                t.instantiationService.invokeFunction(or => {
                  qNe(or, Jn.sourceType === "third-party" ? {
                    kind: "browse"
                  } : {
                    kind: "detail",
                    pluginId: Jn.id.toString()
                  });
                });
              },
              onConfirm: () => void gt(),
              onCancel: st,
              get isLoading() {
                return rt();
              },
              get error() {
                return Je();
              },
              get portalRoot() {
                return t.portalElement;
              }
            })
          }), _e(Dt, {
            get when() {
              return li();
            },
            get children() {
              return [(() => {
                var An = Y$y(),
                  Jn = An.firstChild,
                  or = Jn.firstChild,
                  $n = or.firstChild,
                  vi = $n.firstChild,
                  no = vi.nextSibling,
                  oo = or.nextSibling;
                return An.style.setProperty("position", "relative"), Jn.style.setProperty("display", "flex"), Jn.style.setProperty("align-items", "center"), Jn.style.setProperty("justify-content", "space-between"), `${n8e}px` != null ? Jn.style.setProperty("height", `${n8e}px`) : Jn.style.removeProperty("height"), Jn.style.setProperty("gap", "8px"), or.style.setProperty("display", "flex"), or.style.setProperty("align-items", "center"), or.style.setProperty("flex", "1"), or.style.setProperty("min-width", "0"), vi.style.setProperty("color", "var(--cursor-icon-secondary)"), vi.style.setProperty("font-size", "14px"), vi.style.setProperty("flex-shrink", "0"), Fe(no, gr), oo.style.setProperty("display", "flex"), oo.style.setProperty("align-items", "center"), oo.style.setProperty("gap", "6px"), oo.style.setProperty("padding-right", "8px"), oo.style.setProperty("flex-shrink", "0"), Fe(oo, _e(Od, {
                  variant: "secondary",
                  class: "py-0",
                  onClick: () => void hr(),
                  get style() {
                    return HIe();
                  },
                  get disabled() {
                    return es();
                  },
                  get showLoadingSpinner() {
                    return es();
                  },
                  hintText: "Open or refocus the canvas tab",
                  children: "Open"
                })), Dn(jo => {
                  var qs = skr(!1, "180px"),
                    Ba = Ft.asClassName(Oe.brush),
                    Fc = {
                      ...Pen(),
                      color: "var(--cursor-icon-secondary)"
                    };
                  return jo.e = Oa($n, qs, jo.e), Ba !== jo.t && Ki(vi, jo.t = Ba), jo.a = Oa(no, Fc, jo.a), jo;
                }, {
                  e: void 0,
                  t: void 0,
                  a: void 0
                }), An;
              })(), _e(Dt, {
                get when() {
                  return la();
                },
                get children() {
                  var An = eVn();
                  return An.style.setProperty("height", "1px"), An.style.setProperty("background", "color-mix(in srgb, var(--cursor-stroke-tertiary, var(--vscode-widget-border)) 40%, transparent)"), An.style.setProperty("margin", "1px 0px"), An;
                }
              })];
            }
          }), _e(Dt, {
            get when() {
              return Qe();
            },
            get children() {
              return [(() => {
                var An = LQp(),
                  Jn = An.firstChild,
                  or = Jn.firstChild,
                  $n = or.firstChild,
                  vi = $n.firstChild,
                  no = vi.nextSibling;
                return An.style.setProperty("position", "relative"), Jn.style.setProperty("display", "flex"), Jn.style.setProperty("align-items", "center"), Jn.style.setProperty("justify-content", "space-between"), `${n8e}px` != null ? Jn.style.setProperty("height", `${n8e}px`) : Jn.style.removeProperty("height"), or.addEventListener("click", () => Y(!z())), or.style.setProperty("display", "flex"), or.style.setProperty("align-items", "center"), or.style.setProperty("cursor", "pointer"), or.style.setProperty("flex", "1"), vi.style.setProperty("color", "var(--cursor-icon-secondary)"), vi.style.setProperty("font-size", "14px"), vi.style.setProperty("flex-shrink", "0"), vi.style.setProperty("transition", "transform 0.1s"), Fe(no, q), Fe(An, _e(Dt, {
                  get when() {
                    return Z();
                  },
                  get children() {
                    return _e(lHy, {
                      get items() {
                        return B();
                      },
                      onKill: so,
                      onOpenSubagent: ss,
                      onOpenShell: ra
                    });
                  }
                }), null), Dn(oo => {
                  var jo = {
                      ...skr(!0, "180px")
                    },
                    qs = z() ? "rotate(90deg)" : "rotate(0deg)",
                    Ba = Ft.asClassName(Oe.chevronRight),
                    Fc = {
                      ...Pen(),
                      color: "var(--cursor-icon-secondary)"
                    };
                  return oo.e = Oa($n, jo, oo.e), qs !== oo.t && ((oo.t = qs) != null ? vi.style.setProperty("transform", qs) : vi.style.removeProperty("transform")), Ba !== oo.a && Ki(vi, oo.a = Ba), oo.o = Oa(no, Fc, oo.o), oo;
                }, {
                  e: void 0,
                  t: void 0,
                  a: void 0,
                  o: void 0
                }), An;
              })(), _e(Dt, {
                get when() {
                  return F() || y() !== void 0 || kt();
                },
                get children() {
                  var An = eVn();
                  return An.style.setProperty("height", "1px"), An.style.setProperty("background", "color-mix(in srgb, var(--cursor-stroke-tertiary, var(--vscode-widget-border)) 40%, transparent)"), An.style.setProperty("margin", "1px 0px"), An;
                }
              })];
            }
          }), _e(Dt, {
            get when() {
              return F();
            },
            get children() {
              return [(() => {
                var An = LQp(),
                  Jn = An.firstChild,
                  or = Jn.firstChild,
                  $n = or.firstChild,
                  vi = $n.firstChild,
                  no = vi.nextSibling;
                return An.style.setProperty("position", "relative"), Fe(An, _e(Dt, {
                  get when() {
                    return si();
                  },
                  get children() {
                    return _e(sHy, {
                      onKeepQueuing: wr,
                      onOpenSettings: Tr
                    });
                  }
                }), Jn), Jn.style.setProperty("display", "flex"), Jn.style.setProperty("align-items", "center"), Jn.style.setProperty("justify-content", "space-between"), `${n8e}px` != null ? Jn.style.setProperty("height", `${n8e}px`) : Jn.style.removeProperty("height"), or.addEventListener("click", () => a({
                  isQueueExpanded: !O()
                })), or.style.setProperty("display", "flex"), or.style.setProperty("align-items", "center"), or.style.setProperty("cursor", "pointer"), or.style.setProperty("flex", "1"), vi.style.setProperty("color", "var(--cursor-icon-secondary)"), vi.style.setProperty("font-size", "14px"), vi.style.setProperty("flex-shrink", "0"), vi.style.setProperty("transition", "transform 0.1s"), Fe(no, () => {
                  const oo = M().length + D().length;
                  return Nn() ? `${oo} Queued ${oo === 1 ? "Message" : "Messages"}` : `${oo} Queued`;
                }), Fe(An, _e(Dt, {
                  get when() {
                    return H();
                  },
                  get children() {
                    return [_e(aHy, {
                      get composerId() {
                        return s().composerId;
                      },
                      get composerDataHandle() {
                        return o();
                      },
                      get queueItems() {
                        return M();
                      },
                      onQueueItemSubmit: Bt,
                      onQueueItemSteer: gs,
                      canSteer: In,
                      steerFeatureOn: Nn,
                      steerEnabled: Dr,
                      get onQueueItemMoveToNewChat() {
                        return ln() ? void 0 : an;
                      },
                      onOpenNewMessageSettings: pn,
                      onQueueItemRemove: Xt,
                      onQueueItemEdit: tn,
                      onQueueItemReorder: Er,
                      get isInputFocused() {
                        return e.isInputFocused;
                      },
                      ensureQueueExpanded: () => {
                        O() || a({
                          isQueueExpanded: !0
                        });
                      },
                      onReturnFocusToPrompt: () => {
                        t.composerViewsService.focus(s().composerId, !0);
                      }
                    }), _e(Dt, {
                      get when() {
                        return D().length > 0;
                      },
                      get children() {
                        return _e(oHy, {
                          get items() {
                            return D();
                          }
                        });
                      }
                    })];
                  }
                }), null), Dn(oo => {
                  var jo = {
                      ...skr(!0, "120px")
                    },
                    qs = O() ? "rotate(90deg)" : "rotate(0deg)",
                    Ba = Ft.asClassName(Oe.chevronRight),
                    Fc = {
                      ...Pen(),
                      color: "var(--cursor-icon-secondary)"
                    };
                  return oo.e = Oa($n, jo, oo.e), qs !== oo.t && ((oo.t = qs) != null ? vi.style.setProperty("transform", qs) : vi.style.removeProperty("transform")), Ba !== oo.a && Ki(vi, oo.a = Ba), oo.o = Oa(no, Fc, oo.o), oo;
                }, {
                  e: void 0,
                  t: void 0,
                  a: void 0,
                  o: void 0
                }), An;
              })(), _e(Dt, {
                get when() {
                  return y() !== void 0 || kt();
                },
                get children() {
                  var An = eVn();
                  return An.style.setProperty("height", "1px"), An.style.setProperty("background", "color-mix(in srgb, var(--cursor-stroke-tertiary, var(--vscode-widget-border)) 40%, transparent)"), An.style.setProperty("margin", "1px 0px"), An;
                }
              })];
            }
          }), _e(Dt, {
            get when() {
              return y() !== void 0;
            },
            get children() {
              return [_e(q7y, {
                get composerId() {
                  return s().composerId;
                },
                composerDataHandle: o,
                goal: y,
                canMutate: w
              }), _e(Dt, {
                get when() {
                  return kt();
                },
                get children() {
                  var An = eVn();
                  return An.style.setProperty("height", "1px"), An.style.setProperty("background", "color-mix(in srgb, var(--cursor-stroke-tertiary, var(--vscode-widget-border)) 40%, transparent)"), An.style.setProperty("margin", "1px 0px"), An;
                }
              })];
            }
          }), _e(Dt, {
            get when() {
              return kt();
            },
            get children() {
              return _e(dHy, Fk({
                styles: {},
                get composerDataHandle() {
                  return o();
                },
                get pendingDecisionGroup() {
                  return fe();
                },
                get isBlockingUserDecision() {
                  return me();
                },
                get hasPendingQuestionnaire() {
                  return Xe();
                },
                get onStartDrag() {
                  return e.onStartDrag;
                },
                get isDragging() {
                  return e.isDragging;
                },
                get acceptAllLabelOverride() {
                  return e.acceptAllLabelOverride;
                },
                get rejectAllLabelOverride() {
                  return e.rejectAllLabelOverride;
                },
                get onRejectAllOverrideClick() {
                  return e.onRejectAllOverrideClick;
                },
                get shouldShowReviewChangesButton() {
                  return St();
                },
                get reviewButtonText() {
                  return tt();
                }
              }, ye));
            }
          })];
        }
      })), Dn(An => {
        var Jn = {
            ...pe()
          },
          or = `hide-if-empty ${Xe() ? "has-pending-questionnaire" : ""} ${dt() ? "has-pending-debug-reproduction" : ""} ${lt() ? "has-plugin-confirm" : ""}`;
        return An.e = Oa(xn, Jn, An.e), or !== An.t && Ki(xn, An.t = or), An;
      }, {
        e: void 0,
        t: void 0
      }), xn;
    }
  });
}