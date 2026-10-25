function G60(t) {
  const e = as(),
    {
      composerDataHandle: n,
      model: i,
      unifiedMode: r,
      composerMode: s
    } = v3n(() => t.composerDataHandle),
    o = vt(() => t.overrideUnifiedMode ?? r()),
    a = e.analyticsService,
    l = FNi(n),
    c = vt(() => l() === "generating" || l() === "applying"),
    u = N2("send_to_cloud_on_followup"),
    [d, h] = Yt({
      status: "idle"
    }),
    [p, f] = Yt(!1);
  let g;
  Zn(() => {
    g !== void 0 && window.clearTimeout(g);
  });
  const _ = vr ? "\u2318+\u21E7+Space" : "Ctrl+Shift+Space",
    b = vt(() => pNg(e.composerDataService, t.composerDataHandle.data.composerId, t.bubbleId)),
    y = vt(() => d().status === "recording" && b()),
    S = vt(() => w6l(n().data.composerId, t.bubbleId)),
    k = vt(() => {
      const xe = d();
      return xe.status === "processing" && xe.ownerId === S();
    }),
    w = () => y() || k() || p();
  tu(() => {
    const xe = e.voiceInputService.onStateChanged(lt => {
      h(lt);
    });
    Zn(() => xe.dispose());
  });
  const T = vt(() => !!t.bubbleId || n().data.fullConversationHeadersOnly.length === 0),
    I = vt(() => (t.plainText?.trim() ?? "") !== ""),
    A = vt(() => {
      const xe = n().data.context;
      return I() || (xe?.selectedImages?.length ?? 0) > 0 || (xe?.selectedVideos?.length ?? 0) > 0;
    }),
    P = vt(() => e.composerService.canComposerSubmit(n(), t.bubbleId)),
    M = vt(() => !P() && !y() && !c() && (d().status === "idle" || d().status === "error")),
    [N, O] = Yt(e.voiceInputService.isMicrophoneReserved());
  tu(() => {
    const xe = e.voiceInputService.onDidChangeMicrophoneReserved(O);
    Zn(() => xe.dispose());
  });
  const U = vt(() => IN0({
      isMicIconShowing: M(),
      isMicReserved: N()
    })),
    j = () => U() === "micHeldByCall",
    $ = vt(() => n().data.hasCorruptedCheckpoints === !0),
    [H, W] = Yt(e.configurationService.getValue(dW));
  tu(() => {
    const xe = e.configurationService.onDidChangeConfiguration(lt => {
      lt.affectsConfiguration(dW) && W(e.configurationService.getValue(dW));
    });
    Zn(() => xe.dispose());
  });
  const z = vt(() => {
      H();
      const lt = e.composerDataService.getComposerCapability(n(), lo.QUEUING)?.getQueueMessageBehavior(UFl)?.behavior;
      return lt === "queue" || lt === "steer";
    }),
    K = vt(() => l() === "generating" && !T() && !t.isInputBoxForHumanFeedback && t.disablePrimaryAction !== !0 && !$() && !A() && !y() && !p() && (d().status === "idle" || d().status === "error") && z()),
    [G, Y] = Yt(void 0);
  jn(() => {
    const xe = n().data.composerId,
      lt = e.composerViewsService.getModelConfirmation(xe);
    Y(lt?.blocksSubmission ? lt.key : void 0);
    const He = e.composerViewsService.onModelConfirmationChanged(Ne => {
      if (Ne.composerId === xe) {
        const tt = e.composerViewsService.getModelConfirmation(xe);
        Y(tt?.blocksSubmission ? tt.key : void 0);
      }
    });
    Zn(() => He.dispose());
  });
  const Q = vt(() => t.disablePrimaryAction === !0 || $() || !!G() || !M() && (!e.composerService.canComposerSubmit(n(), t.bubbleId) && !c() || t.isInputBoxForHumanFeedback && !I())),
    X = vt(() => p() || Q()),
    [ee, te] = Yt(!1),
    ie = vt(() => t.disablePrimaryAction === !0 ? t.disabledPrimaryActionHintText : G() ? "Pending model choice confirmation" : void 0),
    {
      onSelectMode: re
    } = w30(n),
    se = vt(() => n().data.fullConversationHeadersOnly.length > 0),
    oe = vt(() => {
      if (se() && o() === "background") return "background-conversation";
      if (n().data.createdFromBackgroundAgent?.bcId !== void 0) return "background-agent-conversation";
    }),
    le = vt(() => o() === "background"),
    ce = vt(() => o() === "background" || n().data.pendingBackgroundAgent ? "background-composer" : "composer"),
    ae = vt(() => e.composerModesService.getAllModes().filter(He => He.id !== "background").map(He => {
      const Ne = He.actionId ? e.keybindingService.lookupKeybindings(He.actionId).at(0)?.getLabel() ?? void 0 : void 0;
      return {
        icon: He.id === o0s.id ? yt.circles : He.icon ? yt[He.icon] : void 0,
        label: He.name,
        id: He.id,
        description: He.description,
        keybinding: Ne
      };
    })),
    de = vt(() => o() === "background"),
    ue = vt(() => ae().find(xe => xe.id === "agent")),
    pe = vt(() => ue()?.icon ?? yt.infinity),
    me = vt(() => ue()?.label ?? "Agent"),
    fe = vt(() => M() ? yt.mic : T() || t.isInputBoxForHumanFeedback ? yt.arrowUpTwo : c() ? w() ? yt.arrowUpTwo : I() && t.queueMessageBehavior.behavior === "stop-and-send" ? yt.debugStop : A() ? yt.arrowUpTwo : yt.debugStop : yt.arrowUpTwo),
    be = vt(() => w() ? !1 : c() && (t.queueMessageBehavior.behavior === "stop-and-send" && I() || !t.isInputBoxForHumanFeedback && !A())),
    ge = vt(() => t.isCompactDisplayMode && !t.isFocused),
    _e = vt(() => ge() ? {
      display: "flex",
      "flex-direction": "row",
      "align-items": "center",
      "justify-content": "flex-end",
      gap: "10px",
      height: "28px",
      "box-sizing": "border-box",
      ...t.style
    } : y() ? {
      display: "flex",
      "flex-direction": "row",
      "align-items": "center",
      "justify-content": "flex-end",
      gap: "10px",
      height: "28px",
      "box-sizing": "border-box",
      ...t.style
    } : {
      display: "grid",
      "grid-template-columns": t.isInputBoxForHumanFeedback ? "1fr" : "4fr 1fr",
      "align-items": "center",
      height: "28px",
      "box-sizing": "border-box",
      ...t.style
    }),
    Ee = async () => {
      e.voiceInputService.isMicrophoneReserved() || (e.composerDataService.updateComposerData(t.composerDataHandle, {
        lastFocusedBubbleId: t.bubbleId
      }), e.analyticsService.trackEvent("composer.voice_mode.started"), await e.voiceInputService.start(mNg({
        composerId: n().data.composerId,
        bubbleId: t.bubbleId
      })));
    },
    ye = async xe => {
      if (xe.detail > 1 || p()) return;
      if (M()) {
        await Ee();
        return;
      }
      const lt = d(),
        He = S(),
        Ne = k(),
        tt = y() || Ne,
        ot = c();
      tt && (g !== void 0 && (window.clearTimeout(g), g = void 0), f(!0));
      let gt = !1,
        pt = !1;
      const mt = new Pt();
      mt.add(e.voiceInputService.onSubmitRequested(tn => {
        tn.ownerId === He && (gt = !0);
      })), mt.add(e.voiceInputService.onCancelled(tn => {
        tn.ownerId === He && (pt = !0);
      }));
      try {
        (lt.status === "recording" || Ne) && (await e.voiceInputService.stop());
      } catch (tn) {
        throw tt && f(!1), tn;
      } finally {
        mt.dispose();
      }
      let bt = !1;
      const It = () => {
          !tt || bt || (bt = !0, g = window.setTimeout(() => {
            g = void 0, f(!1);
          }, 500));
        },
        Et = lt.ownerId === He && e.voiceInputService.getState().status === "error";
      if (gt || pt || Et) {
        It();
        return;
      }
      const Tt = tt && ot ? UFl : {
          altKey: xe.altKey,
          ctrlKey: xe.ctrlKey,
          metaKey: xe.metaKey,
          shiftKey: xe.shiftKey
        },
        Gt = async () => {
          const tn = Promise.resolve(t.onSubmit({
            modifierStatus: Tt
          }));
          It(), await tn;
        },
        Ft = !n().data.fullConversationHeadersOnly.filter(tn => tn.type === qr.HUMAN).length && !xe.shiftKey && JRn(Tt),
        Wt = r(),
        nn = Ft && Wt !== "background";
      nn && e.composerModesService.setComposerUnifiedMode(n(), "background"), (async () => {
        try {
          const tn = ws(() => {
              const Ti = e.composerDataService.selectedComposerIds;
              let hi = 0;
              for (const Ai of Ti) {
                if (Ai === n().data.composerId) continue;
                const Ci = e.composerDataService.getComposerDataIfLoaded(Ai);
                Ci && Ci.status === "generating" && hi++;
              }
              return hi;
            }),
            gn = n().data.modelConfig?.modelName,
            Tn = gn && gn !== "" ? gn : i(),
            In = n().data.composerId,
            en = e.composerDataService.getComposerData(t.composerDataHandle),
            fn = en?.context?.cursorCommands?.map(Ti => Ti.filename) ?? [],
            xn = rRi(en),
            di = $_l({
              workspaceMetadataService: e.workspaceMetadataService,
              workspaceContextService: e.workspaceContextService,
              analyticsService: e.analyticsService
            }),
            Vn = {
              mode: s()?.name ?? "unknown",
              entry: "click",
              composerId: n().data.composerId ?? void 0,
              isAgentic: Wt === "agent",
              isEditing: Wt === "edit",
              isGenerating: c(),
              queueMessageBehavior: c() ? t.queueMessageBehavior.behavior : void 0,
              composerType: t.location,
              model: Tn ?? "unknown",
              thinkingLevel: "none",
              concurrentRunning: tn,
              isWorktree: !!n().data.gitWorktree,
              isSideChat: xn,
              commandNames: fn.length > 0 ? fn : void 0,
              invocationID: n().data.latestChatGenerationUUID,
              activeWorkspaceId: e.cursorAuthenticationService.privacyMode() ? "redacted-workspace" : e.workspaceContextService.getWorkspace().id,
              ...di
            };
          if (T()) {
            if (Q()) return;
            a.trackEvent("composer.submit", Vn), Wt === "chat" && a.trackEvent("ask_mode.submit", {
              composerId: In ?? void 0,
              invocationID: n().data.latestChatGenerationUUID,
              context: "submit",
              commandNames: fn.length > 0 ? fn : void 0,
              promptLength: t.plainText?.length ?? 0,
              model: Tn ?? "unknown"
            }), await Gt();
            return;
          }
          if (c()) {
            if (A()) {
              await Gt();
              return;
            }
            if (tt) return;
            e.commandService.executeCommand(pot, n().data.composerId);
            return;
          }
          if (Q()) return;
          a.trackEvent("composer.submit", Vn), Wt === "chat" && a.trackEvent("ask_mode.submit", {
            composerId: In ?? void 0,
            invocationID: n().data.latestChatGenerationUUID,
            context: "submit",
            commandNames: fn.length > 0 ? fn : void 0,
            promptLength: t.plainText?.length ?? 0,
            model: Tn ?? "unknown"
          }), await Gt();
        } finally {
          nn && e.composerModesService.setComposerUnifiedMode(n(), Wt), It();
        }
      })();
    },
    Te = vt(() => {
      if (t.bubbleId) return e.composerDataService.getComposerBubble(t.composerDataHandle, t.bubbleId);
    }),
    Ce = vt(() => {
      if (t.bubbleId) {
        const xe = Te();
        if (xe?.contextWindowStatusAtCreation) {
          const {
            tokensUsed: lt,
            tokenLimit: He,
            percentageRemaining: Ne,
            percentageRemainingFloat: tt
          } = xe.contextWindowStatusAtCreation;
          if (lt !== void 0 && He !== void 0 && He > 0) return lt / He * 100;
          if (tt !== void 0) return 100 - tt;
          if (Ne !== void 0) return 100 - Ne;
        }
        return;
      }
      return YRf(e.composerDataService.getComposerData(t.composerDataHandle));
    }),
    De = vt(() => {
      if (t.bubbleId) {
        const lt = Te();
        return lt?.contextWindowStatusAtCreation?.tokensUsed !== void 0 ? lt.contextWindowStatusAtCreation.tokensUsed : void 0;
      }
      return e.composerDataService.getComposerData(t.composerDataHandle)?.contextTokensUsed;
    }),
    Re = vt(() => {
      if (t.bubbleId) {
        const lt = Te();
        return lt?.contextWindowStatusAtCreation?.tokenLimit !== void 0 ? lt.contextWindowStatusAtCreation.tokenLimit : void 0;
      }
      return e.composerDataService.getComposerData(t.composerDataHandle)?.contextTokenLimit;
    }),
    Me = vt(() => t.isContextUsageTrayAvailable === !0),
    Fe = N2("cursor_agent_host"),
    we = N2("agent_host_local_loop"),
    [$e, Le] = Yt(e.agentHostProviderService.providerLoop());
  tu(() => {
    const xe = e.agentHostProviderService.onDidChangeRegistration(() => Le(e.agentHostProviderService.providerLoop()));
    Zn(() => xe.dispose());
  });
  const qe = vt(() => n().data.lastTurnRuntime),
    Ue = vt(() => hNg({
      developmentTooling: Rl.developmentTooling,
      cursorAgentHostEnabled: Fe(),
      agentHostLocalLoopEnabled: we(),
      hostLoop: $e(),
      lastTurnRuntime: qe()?.runtime
    })),
    Pe = () => `This chat's latest turn ran on the backend loop (${qe()?.reason ?? "unknown reason"}), not the local agent loop.`,
    Oe = () => e.privateInferenceEnablementService.enablement === "enabled",
    {
      showLargeJSXHover: Je,
      hideHover: it
    } = tct({
      delay: 300,
      additionalClasses: ["chat-hover-tooltip", "no-max-width"],
      persistence: {
        hideOnHover: !1
      }
    }),
    {
      showHover: rt,
      hideHover: Ke
    } = Nle({
      delay: 300,
      additionalClasses: ["chat-hover-tooltip"]
    }),
    nt = vt(() => e.composerDataService.getComposerCapability(n(), lo.CURSOR_RULES)?.providedContextInformation(t.bubbleId)),
    ze = vt(() => {
      const lt = nt()?.rules ?? [],
        He = lt.filter(tt => !tt.alwaysApply && tt.globs && tt.globs.length > 0).map(tt => tt.filename.replace(/\.mdc$/, "")),
        Ne = lt.filter(tt => tt.alwaysApply || !tt.globs || tt.globs.length === 0).map(tt => tt.filename.replace(/\.mdc$/, ""));
      return {
        fileSpecific: He,
        alwaysApply: Ne
      };
    }),
    ct = xe => {
      const lt = vt(() => xe.percent === void 0 ? "" : Number.isInteger(xe.percent) ? xe.percent : xe.percent.toFixed(1)),
        He = 5,
        Ne = He - 1,
        tt = vt(() => {
          const pt = [...ze().fileSpecific, ...ze().alwaysApply];
          return xe.initialShowAllRules || pt.length <= He ? pt : pt.slice(0, Ne);
        }),
        ot = vt(() => ze().fileSpecific.length + ze().alwaysApply.length > He && !xe.initialShowAllRules),
        gt = vt(() => ze().fileSpecific.length + ze().alwaysApply.length - Ne);
      return (() => {
        var pt = aws();
        return pt.style.setProperty("min-width", "0"), je(pt, Ie(Bt, {
          get when() {
            return xe.percent !== void 0;
          },
          get children() {
            return [(() => {
              var mt = r4g(),
                bt = mt.firstChild;
              return je(mt, lt, bt), mt;
            })(), Ie(Bt, {
              get when() {
                return xe.tokensUsed !== void 0 && xe.tokenLimit !== void 0;
              },
              get fallback() {
                return a4g();
              },
              get children() {
                var mt = BFl();
                return je(mt, () => ` \xB7 ${mat(xe.tokensUsed)} / ${mat(xe.tokenLimit, !1)} context used`), mt;
              }
            })];
          }
        }), null), je(pt, Ie(Bt, {
          get when() {
            return ze().fileSpecific.length + ze().alwaysApply.length > 0;
          },
          get children() {
            var mt = o4g(),
              bt = mt.firstChild,
              It = bt.nextSibling;
            return mt.style.setProperty("min-width", "0"), bt.style.setProperty("font-size", "11px"), bt.style.setProperty("opacity", "0.7"), It.style.setProperty("font-size", "11px"), It.style.setProperty("min-width", "0"), je(It, Ie(Nu, {
              get each() {
                return tt();
              },
              children: Et => (() => {
                var Tt = aws();
                return Tt.addEventListener("click", Gt => {
                  Gt.stopPropagation(), e.cursorRulesService.openRule(Et + ".mdc");
                }), Tt.style.setProperty("overflow", "hidden"), Tt.style.setProperty("text-overflow", "ellipsis"), Tt.style.setProperty("white-space", "nowrap"), Tt.style.setProperty("cursor", "pointer"), Tt.style.setProperty("max-width", "100%"), So(Tt, "title", Et), je(Tt, Et), Tt;
              })()
            }), null), je(It, Ie(Bt, {
              get when() {
                return ot();
              },
              get children() {
                var Et = s4g(),
                  Tt = Et.firstChild,
                  Gt = Tt.nextSibling,
                  jt = Gt.nextSibling;
                return Et.addEventListener("click", Ft => {
                  Ft.stopPropagation(), xe.onShowAllRules?.();
                }), Et.style.setProperty("cursor", "pointer"), Et.style.setProperty("opacity", "0.7"), Et.style.setProperty("margin-top", "2px"), je(Et, gt, Gt), Et;
              }
            }), null), Wn(Et => (Et = xe.percent !== void 0 ? "8px" : "0px") != null ? mt.style.setProperty("margin-top", Et) : mt.style.removeProperty("margin-top")), mt;
          }
        }), null), pt;
      })();
    },
    ht = xe => {
      if (t.isContextUsageTrayOpen === !0) return;
      if (Me()) {
        rt(xe, "Show context usage");
        return;
      }
      const lt = Ce(),
        He = De(),
        Ne = Re();
      if ((() => {
        const gt = ze().fileSpecific.length,
          pt = ze().alwaysApply.length;
        return lt !== void 0 ? gt + pt > 0 : gt > 0;
      })()) {
        const gt = xe.currentTarget,
          pt = gt.getBoundingClientRect(),
          mt = e.window.innerHeight,
          bt = pt.top,
          Et = mt - pt.bottom >= bt ? $u.BELOW : $u.ABOVE;
        Je(xe, () => Ie(ct, {
          percent: lt,
          tokensUsed: He,
          tokenLimit: Ne,
          onShowAllRules: () => {
            Je(gt, () => Ie(ct, {
              percent: lt,
              tokensUsed: He,
              tokenLimit: Ne,
              initialShowAllRules: !0
            }), Et, void 0, 0);
          }
        }), Et);
        return;
      }
      if (lt === void 0) return;
      const ot = t4g(lt, He, Ne);
      rt(xe, ot);
    };
  return (() => {
    var xe = p4g(),
      lt = xe.firstChild;
    return xe.addEventListener("click", He => {
      He.target === He.currentTarget && t.onContainerClick();
    }), je(xe, Ie(Bt, {
      get when() {
        return Kr(() => !t.isInputBoxForHumanFeedback && !ge())() && !y();
      },
      get children() {
        var He = c4g();
        return He.style.setProperty("align-items", "center"), He.style.setProperty("margin-right", "6px"), He.style.setProperty("flex-shrink", "1"), He.style.setProperty("flex-grow", "0"), He.style.setProperty("min-width", "0px"), He.style.setProperty("height", "20px"), je(He, Ie(Bt, {
          get when() {
            return de();
          },
          get children() {
            var Ne = l4g(),
              tt = Ne.firstChild,
              ot = tt.nextSibling;
            return Ne.style.setProperty("display", "flex"), Ne.style.setProperty("align-items", "center"), Ne.style.setProperty("gap", "4px"), Ne.style.setProperty("font-size", "12px"), Ne.style.setProperty("line-height", "24px"), Ne.style.setProperty("min-width", "0px"), Ne.style.setProperty("max-width", "100%"), Ne.style.setProperty("padding", "2px 8px"), Ne.style.setProperty("border-radius", "24px"), Ne.style.setProperty("flex-shrink", "0"), Ne.style.setProperty("cursor", "default"), Ne.style.setProperty("user-select", "none"), tt.style.setProperty("font-size", "16px"), tt.style.setProperty("flex-shrink", "0"), tt.style.setProperty("width", "16px"), tt.style.setProperty("height", "16px"), tt.style.setProperty("display", "flex"), tt.style.setProperty("align-items", "center"), tt.style.setProperty("justify-content", "center"), tt.style.setProperty("opacity", "0.5"), ot.style.setProperty("min-width", "0"), ot.style.setProperty("max-width", "120px"), ot.style.setProperty("overflow", "hidden"), ot.style.setProperty("text-overflow", "ellipsis"), ot.style.setProperty("white-space", "nowrap"), ot.style.setProperty("opacity", "0.8"), ot.style.setProperty("line-height", "16px"), je(ot, me), Wn(() => Lr(tt, ni.asClassName(pe()))), Ne;
          }
        }), null), je(He, Ie(Bt, {
          when: !D4o,
          get children() {
            return Ie(U30, {
              get uniqueDropdownId() {
                return t.uniqueDropdownId;
              },
              get uniqueModelDropdownId() {
                return t.uniqueModelDropdownId;
              },
              get modes() {
                return ae();
              },
              get selectedModeId() {
                return o();
              },
              onSelectMode: re,
              onCloseIgnoreClick: () => {
                e.composerViewsService.focus(n().data.composerId, !1);
              },
              get onClose() {
                return t.onCloseDropdown;
              },
              shouldFlipChevron: !1,
              get shouldCollapseModelToggleIn() {
                return t.shouldCollapseModelToggleIn;
              },
              get reactiveMenuCloser() {
                return t.reactiveMenuCloser;
              },
              get shouldAllowSearchMode() {
                return t.shouldAllowSearchMode;
              },
              get composerDataHandle() {
                return t.composerDataHandle;
              },
              get bubbleId() {
                return t.bubbleId;
              },
              get role() {
                return t.role ?? "bottom";
              },
              get isDropdownShowing() {
                return t.isDropdownShowing;
              },
              get setIsDropdownShowing() {
                return t.setIsDropdownShowing;
              },
              get initialShowMaxConfirmation() {
                return t.initialShowMaxConfirmation;
              },
              get nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE() {
                return o() === "background" ? "background-composer" : void 0;
              },
              get shouldHideAgentLabel() {
                return t.shouldHideAgentLabel;
              },
              get enforceMaxMode() {
                return o() === "background";
              },
              get disabledModeToggleReason() {
                return oe();
              },
              shouldMountInPortal: !0,
              forceAbsolute: !0,
              get isInputBoxHovered() {
                return t.isInputBoxHovered;
              }
            });
          }
        }), null), je(He, Ie(H60, {
          get composerDataHandle() {
            return t.composerDataHandle;
          },
          get shouldOpenModelToggleDirectly() {
            return t.shouldOpenModelToggleDirectly;
          },
          get onCloseDropdown() {
            return t.onCloseDropdown;
          },
          get onPostPickerModelWarningRequest() {
            return t.onPostPickerModelWarningRequest;
          },
          get surface() {
            return ce();
          },
          get enforceMaxMode() {
            return le();
          }
        }), null), He;
      }
    }), lt), lt.style.setProperty("display", "flex"), lt.style.setProperty("align-items", "center"), lt.style.setProperty("gap", "4px"), lt.style.setProperty("justify-content", "flex-end"), je(lt, Ie(Bt, {
      get when() {
        return Kr(() => Ue() !== "none" && !Oe() && !de() && !n().data.pendingBackgroundAgent)() && n().data.createdFromBackgroundAgent?.bcId === void 0;
      },
      get children() {
        return Ie(o2, {
          get fallback() {
            return (() => {
              var He = m4g();
              return He.addEventListener("mouseleave", () => Ke()), He.addEventListener("mouseenter", Ne => rt(Ne, "Turns run on the local agent loop")), He;
            })();
          },
          get children() {
            return [Ie(Up, {
              get when() {
                return Ue() === "local-reload-required";
              },
              get children() {
                var He = u4g();
                return He.addEventListener("mouseleave", () => Ke()), He.addEventListener("mouseenter", Ne => rt(Ne, "The local agent loop was enabled after this window started. Turns run on the backend loop until the window reloads.")), He;
              }
            }), Ie(Up, {
              get when() {
                return Ue() === "backend-routed";
              },
              get children() {
                var He = d4g();
                return He.addEventListener("mouseleave", () => Ke()), He.addEventListener("mouseenter", Ne => rt(Ne, Pe())), He;
              }
            })];
          }
        });
      }
    }), null), je(lt, Ie(Bt, {
      get when() {
        return Kr(() => !t.shouldHideContextUsageRing && !y())() && (Ce() !== void 0 || ze().fileSpecific.length > 0);
      },
      get children() {
        return Ie(n4g, {
          get percentage() {
            return Ce();
          },
          get showLabel() {
            return !t.shouldHideContextUsageLabel;
          },
          get isTrayAvailable() {
            return Me();
          },
          get isTrayOpen() {
            return t.isContextUsageTrayOpen === !0;
          },
          onTrayToggle: () => t.onContextUsageTrayToggle?.(),
          hover: {
            show: ht,
            hide: () => {
              it(), Ke();
            }
          }
        });
      }
    }), null), je(lt, Ie(Bt, {
      get when() {
        return !y();
      },
      get children() {
        return Ie(Z_, {
          get codicon() {
            return yt.paperclip;
          },
          size: 20,
          hintText: "Add files",
          style: {
            "margin-left": "1px"
          },
          onClick: He => {
            e.analyticsService.trackEvent("composer.image_picker.clicked");
            const Ne = He.currentTarget.querySelector("input[type=file]");
            Ne && Ne.click();
          },
          get children() {
            var He = h4g();
            return He.addEventListener("change", Ne => {
              const tt = Ne.target.files;
              if (!tt || tt.length === 0) return;
              Array.from(tt).forEach(gt => {
                if (Rlt(gt)) {
                  if (afs(gt.name)) {
                    t.onImageUpload(new Image(), gt);
                    return;
                  }
                  const pt = new Image(),
                    mt = URL.createObjectURL(gt);
                  pt.onload = () => {
                    URL.revokeObjectURL(mt), t.onImageUpload(pt, gt);
                  }, pt.onerror = () => {
                    URL.revokeObjectURL(mt);
                  }, pt.src = mt;
                } else af0(gt) && t.onPdfUpload ? t.onPdfUpload(gt) : _Dn(gt) && t.onVideoUpload && t.onVideoUpload(gt);
              }), Ne.target.value = "";
            }), He.style.setProperty("display", "none"), Wn(() => So(He, "accept", `image/*,application/pdf${t.onVideoUpload ? ",video/*" : ""}`)), He;
          }
        });
      }
    }), null), je(lt, Ie(Bt, {
      get when() {
        return y();
      },
      get children() {
        return Ie(g4g, {
          deferStandaloneInitialRenderUntilMount: !0,
          get stream() {
            return e.voiceInputService.getMediaStream();
          }
        });
      }
    }), null), je(lt, Ie(Bt, {
      get when() {
        return y();
      },
      get children() {
        return Ie(MLg, {});
      }
    }), null), je(lt, Ie(Bt, {
      get when() {
        return y();
      },
      get children() {
        return Ie(Z_, {
          get codicon() {
            return yt.debugStop;
          },
          size: 20,
          variant: "background",
          get dataMode() {
            return o();
          },
          dataStopButton: !0,
          onClick: () => {
            e.voiceInputService.stop();
          },
          hintText: "Stop voice recording"
        });
      }
    }), null), je(lt, Ie(Bt, {
      get when() {
        return K() || ee();
      },
      get children() {
        return Ie(Z_, {
          class: "queue-voice-mic-button",
          get codicon() {
            return yt.mic;
          },
          size: 20,
          get hintText() {
            return N() ? Y6l : `Voice Input (${_})`;
          },
          get disabled() {
            return N();
          },
          onClick: () => {
            Ee();
          }
        });
      }
    }), null), je(lt, () => {
      const He = vt(() => o() === "background" ? "cloud" : "local");
      let Ne;
      const [tt, ot, gt] = tye();
      let pt, mt;
      const bt = vt(() => u() && t.showSendModeSelector === !0 && t.onSendToCloud !== void 0 && P() && !c() && !M() && !T()),
        It = () => {
          if (!bt() || tt() !== null) return;
          const Wt = Ne?.getBoundingClientRect();
          Wt && ot({
            x: Wt.right,
            y: Wt.top - 4
          });
        },
        Et = () => {
          bt() && (mt !== void 0 && (clearTimeout(mt), mt = void 0), !(tt() !== null || pt !== void 0) && (pt = window.setTimeout(() => {
            It(), pt = void 0;
          }, 600)));
        },
        Tt = () => {
          pt !== void 0 && (clearTimeout(pt), pt = void 0), mt !== void 0 && clearTimeout(mt), mt = window.setTimeout(() => {
            gt(), mt = void 0;
          }, 120);
        },
        Gt = async () => {
          const Wt = e.composerDataService.getComposerCapability(t.composerDataHandle, lo.BACKGROUND_COMPOSER);
          if (Wt) {
            Wt.backgroundComposerSetters.setIsBranchLoading(!0);
            try {
              await e.gitContextService.waitForGitContextProvider();
              const [nn, tn] = await Promise.all([e.gitContextService.getDefaultBranch({
                  withoutOrigin: !0
                }), e.gitContextService.getCurrentBranch()]),
                gn = e.backgroundComposerDataService.workspacePersistentData.cachedBranchSelectionMode ?? bCe.DEFAULT,
                Tn = mVm({
                  cachedMode: gn,
                  currentBranch: tn,
                  defaultBranch: nn
                }),
                In = {
                  ...Wt.backgroundComposerState.gitState(),
                  autoBranch: !0,
                  ref: Tn,
                  continueRef: Tn,
                  baseRef: nn ?? void 0
                };
              Wt.backgroundComposerSetters.setGitState(In);
            } catch (nn) {
              e.composerLogService.error("[ComposerUnifiedBottomBar] Failed to infer git state for cloud mode:", nn);
            } finally {
              Wt.backgroundComposerSetters.setIsBranchLoading(!1);
            }
          }
        },
        jt = () => {
          const Wt = t.composerDataHandle.data.modelConfig,
            nn = e.modelConfigService.getModelConfig("composer"),
            tn = Wt?.modelName ?? nn.modelName ?? "default",
            gn = Wt?.maxMode ?? nn.maxMode ?? !0,
            Tn = Wt?.selectedModels ?? nn.selectedModels;
          e.modelConfigService.setModelConfig("background-composer", {
            modelName: tn,
            maxMode: gn,
            selectedModels: Tn
          });
        },
        Ft = Wt => {
          gt(), t.onSendToCloud && (Wt === "cloud" ? (jt(), t.onSendToCloud(!0), Gt()) : t.onSendToCloud(!1));
        };
      return jn(() => {
        bt() || gt();
      }), Zn(() => {
        pt !== void 0 && (clearTimeout(pt), pt = void 0), mt !== void 0 && (clearTimeout(mt), mt = void 0);
      }), (() => {
        var Wt = f4g();
        return Wt.addEventListener("mouseleave", Tt), Wt.addEventListener("mouseenter", Et), Wt.addEventListener("mousedown", nn => {
          !G() || !X() || M() || !nn.target?.closest(".anysphere-icon-button") || e.analyticsService.trackEvent("composer.model_confirmation_dialog.submit_clicked_while_disabled", {
            composerId: n().data.composerId,
            key: G()
          });
        }), td(nn => {
          Ne = nn;
        }, Wt), je(Wt, Ie(W60, {
          position: tt,
          selectedMode: He,
          onSelectMode: Ft,
          onClose: () => gt(),
          nonBlockingRoot: Ne ?? null,
          onMenuMouseEnter: Et,
          onMenuMouseLeave: Tt,
          get disabled() {
            return !bt();
          }
        }), null), je(Wt, Ie(Bt, {
          get when() {
            return !t.bubbleId && !t.isInputBoxForHumanFeedback;
          },
          get children() {
            return Ie(v4g, {
              get agent() {
                return j60(n());
              },
              get isIdleEmpty() {
                return Kr(() => !!M())() && !Q();
              },
              onIsPrimaryChange: te,
              get portalRoot() {
                return e.portalElement;
              }
            });
          }
        }), null), je(Wt, Ie(Bt, {
          get when() {
            return !ee();
          },
          get children() {
            return Ie(Z_, {
              get class() {
                return `${M() ? "mic-icon-showing" : ""}`;
              },
              get codicon() {
                return fe();
              },
              size: 20,
              variant: "background",
              get outlined() {
                return !X() && !j() && t.isFocused;
              },
              get disabled() {
                return X() || j();
              },
              get hintText() {
                return Kr(() => !!j())() ? Y6l : ie();
              },
              get dataMode() {
                return o();
              },
              get dataStopButton() {
                return be();
              },
              style: {
                "margin-left": "4px"
              },
              onClick: nn => {
                gt(), ye(nn);
              },
              onMouseEnter: nn => U() === "voiceInput" ? (rt(nn, `Voice Input (${_})`), !0) : !1,
              onMouseLeave: () => U() === "voiceInput" ? (Ke(), !0) : !1
            });
          }
        }), null), Wt;
      })();
    }, null), Wn(He => {
      var Ne = _e(),
        tt = o();
      return He.e = Ka(xe, Ne, He.e), tt !== He.t && So(xe, "data-mode", He.t = tt), He;
    }, {
      e: void 0,
      t: void 0
    }), xe;
  })();
}
var aws,
  BFl,
  i4g,
  r4g,
  s4g,
  o4g,
  a4g,
  l4g,
  c4g,
  u4g,
  d4g,
  h4g,
  p4g,
  m4g,
  f4g,
  g4g,
  v4g,
  UFl,
  q60 = L({
    "ComposerUnifiedBottomBar.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), TP(), _i(), a0s(), Pw(), Vo(), gme(), ju(), og(), x0(), vs(), Ve(), ba(), Ri(), na(), ym(), c5(), k6l(), LKt(), C6l(), KIn(), LJ(), Axt(), BF(), k30(), ZIt(), nye(), PJ(), Bg(), BNi(), rye(), C30(), T30(), f9e(), j30(), e7(), H_l(), RLg(), wN0(), EN0(), xN0(), U60(), $60(), aws = Ct("<div>"), BFl = Ct("<span>"), i4g = Ct('<div class="flex items-center composer-context-usage-indicator"><div>'), r4g = Ct("<span>%"), s4g = Ct("<div>and <!> more"), o4g = Ct("<div><div>Active Rules</div><div>"), a4g = Ct("<span> context used"), l4g = Ct('<div class="composer-unified-dropdown composer-unified-fake-dropdown disabled"data-mode=agent aria-disabled=true><div></div><span>'), c4g = Ct('<div class="flex gap-1">'), u4g = Ct('<div class="composer-turn-runtime-indicator composer-turn-runtime-indicator-reload-required"data-turn-runtime=local-reload-required><span class=composer-turn-runtime-indicator-dot></span>Reload for Local'), d4g = Ct('<div class="composer-turn-runtime-indicator composer-turn-runtime-indicator-backend-routed"data-turn-runtime=backend-routed><span class=composer-turn-runtime-indicator-dot></span>Backend'), h4g = Ct("<input type=file multiple>"), p4g = Ct('<div class=composer-bar-input-buttons><div class="button-container composer-button-area">'), m4g = Ct("<div class=composer-turn-runtime-indicator data-turn-runtime=local><span class=composer-turn-runtime-indicator-dot></span>Local"), f4g = Ct("<div class=send-with-mode>"), g4g = tx(TN0), v4g = tx(F60), UFl = {
        altKey: !1,
        ctrlKey: !1,
        metaKey: !1,
        shiftKey: !1
      };
    }
  });
function jFl(t) {
  return t.toLowerCase().replace(/-/g, ".");
}
function lws(t, e, n) {
  const i = jFl(t),
    r = jFl(e);
  return n.some(s => {
    const o = jFl(s);
    return i.includes(o) || r.includes(o);
  });
}
function aBe(t) {
  if (!t || t.length === 0) return null;
  const e = t.find(i => i !== "default" && i !== "auto");
  if (e) return e;
  const n = t[0];
  return n === "auto" ? "default" : n;
}
var cws = L({
  "modelMatchingUtils.js"() {
    "use strict";

    E();
  }
});