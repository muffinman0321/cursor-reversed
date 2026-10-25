function N4y(e) {
  const t = xr(),
    {
      composerDataHandle: n,
      model: i,
      unifiedMode: r,
      composerMode: s
    } = ben(() => e.composerDataHandle),
    o = He(() => e.overrideUnifiedMode ?? r()),
    a = t.analyticsService,
    c = Tjn(n),
    l = He(() => c() === "generating" || c() === "applying"),
    u = iI("send_to_cloud_on_followup"),
    [h, p] = $t({
      status: "idle"
    }),
    [g, f] = $t(!1);
  let v;
  Rn(() => {
    v !== void 0 && window.clearTimeout(v);
  });
  const b = Di ? "\u2318+\u21E7+Space" : "Ctrl+Shift+Space",
    y = He(() => CKp(t.composerDataService, e.composerDataHandle.data.composerId, e.bubbleId)),
    w = He(() => h().status === "recording" && y()),
    E = He(() => _ra(n().data.composerId, e.bubbleId)),
    x = He(() => {
      const tt = h();
      return tt.status === "processing" && tt.ownerId === E();
    }),
    A = () => w() || x() || g();
  il(() => {
    const tt = t.voiceInputService.onStateChanged(St => {
      p(St);
    });
    Rn(() => tt.dispose());
  });
  const M = He(() => !!e.bubbleId || n().data.fullConversationHeadersOnly.length === 0),
    D = He(() => (e.plainText?.trim() ?? "") !== ""),
    L = He(() => {
      const tt = n().data.context;
      return D() || (tt?.selectedImages?.length ?? 0) > 0 || (tt?.selectedVideos?.length ?? 0) > 0;
    }),
    O = He(() => t.composerService.canComposerSubmit(n(), e.bubbleId)),
    F = He(() => !O() && !w() && !l() && (h().status === "idle" || h().status === "error")),
    [H, B] = $t(t.voiceInputService.isMicrophoneReserved());
  il(() => {
    const tt = t.voiceInputService.onDidChangeMicrophoneReserved(B);
    Rn(() => tt.dispose());
  });
  const G = He(() => e4y({
      isMicIconShowing: F(),
      isMicReserved: H()
    })),
    j = () => G() === "micHeldByCall",
    q = He(() => n().data.hasCorruptedCheckpoints === !0),
    [z, Y] = $t(t.configurationService.getValue(Qre));
  il(() => {
    const tt = t.configurationService.onDidChangeConfiguration(St => {
      St.affectsConfiguration(Qre) && Y(t.configurationService.getValue(Qre));
    });
    Rn(() => tt.dispose());
  });
  const Z = He(() => {
      z();
      const St = t.composerDataService.getComposerCapability(n(), fs.QUEUING)?.getQueueMessageBehavior(NZp)?.behavior;
      return St === "queue" || St === "steer";
    }),
    X = He(() => c() === "generating" && !M() && !e.isInputBoxForHumanFeedback && e.disablePrimaryAction !== !0 && !q() && !L() && !w() && !g() && (h().status === "idle" || h().status === "error") && Z()),
    [K, Q] = $t(void 0);
  sn(() => {
    const tt = n().data.composerId,
      St = t.composerViewsService.getModelConfirmation(tt);
    Q(St?.blocksSubmission ? St.key : void 0);
    const kt = t.composerViewsService.onModelConfirmationChanged(bt => {
      if (bt.composerId === tt) {
        const Bt = t.composerViewsService.getModelConfirmation(tt);
        Q(Bt?.blocksSubmission ? Bt.key : void 0);
      }
    });
    Rn(() => kt.dispose());
  });
  const te = He(() => e.disablePrimaryAction === !0 || q() || !!K() || !F() && (!t.composerService.canComposerSubmit(n(), e.bubbleId) && !l() || e.isInputBoxForHumanFeedback && !D())),
    ee = He(() => g() || te()),
    [ne, oe] = $t(!1),
    ce = He(() => e.disablePrimaryAction === !0 ? e.disabledPrimaryActionHintText : K() ? "Pending model choice confirmation" : void 0),
    {
      onSelectMode: le
    } = y9y(n),
    ue = He(() => n().data.fullConversationHeadersOnly.length > 0),
    de = He(() => {
      if (ue() && o() === "background") return "background-conversation";
      if (n().data.createdFromBackgroundAgent?.bcId !== void 0) return "background-agent-conversation";
    }),
    pe = He(() => o() === "background"),
    fe = He(() => o() === "background" || n().data.pendingBackgroundAgent ? "background-composer" : "composer"),
    me = He(() => t.composerModesService.getAllModes().filter(kt => kt.id !== "background").map(kt => {
      const bt = kt.actionId ? t.keybindingService.lookupKeybindings(kt.actionId).at(0)?.getLabel() ?? void 0 : void 0;
      return {
        icon: kt.id === _sa.id ? Oe.circles : kt.icon ? Oe[kt.icon] : void 0,
        label: kt.name,
        id: kt.id,
        description: kt.description,
        keybinding: bt
      };
    })),
    Ce = He(() => o() === "background"),
    ye = He(() => me().find(tt => tt.id === "agent")),
    ke = He(() => ye()?.icon ?? Oe.infinity),
    Re = He(() => ye()?.label ?? "Agent"),
    Ne = He(() => F() ? Oe.mic : M() || e.isInputBoxForHumanFeedback ? Oe.arrowUpTwo : l() ? A() ? Oe.arrowUpTwo : D() && e.queueMessageBehavior.behavior === "stop-and-send" ? Oe.debugStop : L() ? Oe.arrowUpTwo : Oe.debugStop : Oe.arrowUpTwo),
    Ke = He(() => A() ? !1 : l() && (e.queueMessageBehavior.behavior === "stop-and-send" && D() || !e.isInputBoxForHumanFeedback && !L())),
    qe = He(() => e.isCompactDisplayMode && !e.isFocused),
    je = He(() => qe() ? {
      display: "flex",
      "flex-direction": "row",
      "align-items": "center",
      "justify-content": "flex-end",
      gap: "10px",
      height: "28px",
      "box-sizing": "border-box",
      ...e.style
    } : w() ? {
      display: "flex",
      "flex-direction": "row",
      "align-items": "center",
      "justify-content": "flex-end",
      gap: "10px",
      height: "28px",
      "box-sizing": "border-box",
      ...e.style
    } : {
      display: "grid",
      "grid-template-columns": e.isInputBoxForHumanFeedback ? "1fr" : "4fr 1fr",
      "align-items": "center",
      height: "28px",
      "box-sizing": "border-box",
      ...e.style
    }),
    it = async () => {
      t.voiceInputService.isMicrophoneReserved() || (t.composerDataService.updateComposerData(e.composerDataHandle, {
        lastFocusedBubbleId: e.bubbleId
      }), t.analyticsService.trackEvent("composer.voice_mode.started"), await t.voiceInputService.start(TKp({
        composerId: n().data.composerId,
        bubbleId: e.bubbleId
      })));
    },
    Ge = async tt => {
      if (tt.detail > 1 || g()) return;
      if (F()) {
        await it();
        return;
      }
      const St = h(),
        kt = E(),
        bt = x(),
        Bt = w() || bt,
        Xt = l();
      Bt && (v !== void 0 && (window.clearTimeout(v), v = void 0), f(!0));
      let tn = !1,
        ln = !1;
      const an = new We();
      an.add(t.voiceInputService.onSubmitRequested(cr => {
        cr.ownerId === kt && (tn = !0);
      })), an.add(t.voiceInputService.onCancelled(cr => {
        cr.ownerId === kt && (ln = !0);
      }));
      try {
        (St.status === "recording" || bt) && (await t.voiceInputService.stop());
      } catch (cr) {
        throw Bt && f(!1), cr;
      } finally {
        an.dispose();
      }
      let pn = !1;
      const In = () => {
          !Bt || pn || (pn = !0, v = window.setTimeout(() => {
            v = void 0, f(!1);
          }, 500));
        },
        Nn = St.ownerId === kt && t.voiceInputService.getState().status === "error";
      if (tn || ln || Nn) {
        In();
        return;
      }
      const Ln = Bt && Xt ? NZp : {
          altKey: tt.altKey,
          ctrlKey: tt.ctrlKey,
          metaKey: tt.metaKey,
          shiftKey: tt.shiftKey
        },
        Ni = async () => {
          const cr = Promise.resolve(e.onSubmit({
            modifierStatus: Ln
          }));
          In(), await cr;
        },
        Qn = !n().data.fullConversationHeadersOnly.filter(cr => cr.type === kr.HUMAN).length && !tt.shiftKey && Jzt(Ln),
        Bn = r(),
        Ti = Qn && Bn !== "background";
      Ti && t.composerModesService.setComposerUnifiedMode(n(), "background"), (async () => {
        try {
          const cr = yr(() => {
              const so = t.composerDataService.selectedComposerIds;
              let ss = 0;
              for (const ra of so) {
                if (ra === n().data.composerId) continue;
                const Vo = t.composerDataService.getComposerDataIfLoaded(ra);
                Vo && Vo.status === "generating" && ss++;
              }
              return ss;
            }),
            _r = n().data.modelConfig?.modelName,
            Qr = _r && _r !== "" ? _r : i(),
            Dr = n().data.composerId,
            si = t.composerDataService.getComposerData(e.composerDataHandle),
            Tr = si?.context?.cursorCommands?.map(so => so.filename) ?? [],
            wr = _6n(si),
            gs = APo({
              workspaceMetadataService: t.workspaceMetadataService,
              workspaceContextService: t.workspaceContextService,
              analyticsService: t.analyticsService
            }),
            Er = {
              mode: s()?.name ?? "unknown",
              entry: "click",
              composerId: n().data.composerId ?? void 0,
              isAgentic: Bn === "agent",
              isEditing: Bn === "edit",
              isGenerating: l(),
              queueMessageBehavior: l() ? e.queueMessageBehavior.behavior : void 0,
              composerType: e.location,
              model: Qr ?? "unknown",
              thinkingLevel: "none",
              concurrentRunning: cr,
              isWorktree: !!n().data.gitWorktree,
              isSideChat: wr,
              commandNames: Tr.length > 0 ? Tr : void 0,
              invocationID: n().data.latestChatGenerationUUID,
              activeWorkspaceId: t.cursorAuthenticationService.privacyMode() ? "redacted-workspace" : t.workspaceContextService.getWorkspace().id,
              ...gs
            };
          if (M()) {
            if (te()) return;
            a.trackEvent("composer.submit", Er), Bn === "chat" && a.trackEvent("ask_mode.submit", {
              composerId: Dr ?? void 0,
              invocationID: n().data.latestChatGenerationUUID,
              context: "submit",
              commandNames: Tr.length > 0 ? Tr : void 0,
              promptLength: e.plainText?.length ?? 0,
              model: Qr ?? "unknown"
            }), await Ni();
            return;
          }
          if (l()) {
            if (L()) {
              await Ni();
              return;
            }
            if (Bt) return;
            t.commandService.executeCommand(r8e, n().data.composerId);
            return;
          }
          if (te()) return;
          a.trackEvent("composer.submit", Er), Bn === "chat" && a.trackEvent("ask_mode.submit", {
            composerId: Dr ?? void 0,
            invocationID: n().data.latestChatGenerationUUID,
            context: "submit",
            commandNames: Tr.length > 0 ? Tr : void 0,
            promptLength: e.plainText?.length ?? 0,
            model: Qr ?? "unknown"
          }), await Ni();
        } finally {
          Ti && t.composerModesService.setComposerUnifiedMode(n(), Bn), In();
        }
      })();
    },
    Xe = He(() => {
      if (e.bubbleId) return t.composerDataService.getComposerBubble(e.composerDataHandle, e.bubbleId);
    }),
    Be = He(() => {
      if (e.bubbleId) {
        const tt = Xe();
        if (tt?.contextWindowStatusAtCreation) {
          const {
            tokensUsed: St,
            tokenLimit: kt,
            percentageRemaining: bt,
            percentageRemainingFloat: Bt
          } = tt.contextWindowStatusAtCreation;
          if (St !== void 0 && kt !== void 0 && kt > 0) return St / kt * 100;
          if (Bt !== void 0) return 100 - Bt;
          if (bt !== void 0) return 100 - bt;
        }
        return;
      }
      return dOh(t.composerDataService.getComposerData(e.composerDataHandle));
    }),
    dt = He(() => {
      if (e.bubbleId) {
        const St = Xe();
        return St?.contextWindowStatusAtCreation?.tokensUsed !== void 0 ? St.contextWindowStatusAtCreation.tokensUsed : void 0;
      }
      return t.composerDataService.getComposerData(e.composerDataHandle)?.contextTokensUsed;
    }),
    et = He(() => {
      if (e.bubbleId) {
        const St = Xe();
        return St?.contextWindowStatusAtCreation?.tokenLimit !== void 0 ? St.contextWindowStatusAtCreation.tokenLimit : void 0;
      }
      return t.composerDataService.getComposerData(e.composerDataHandle)?.contextTokenLimit;
    }),
    Qe = He(() => e.isContextUsageTrayAvailable === !0),
    lt = iI("cursor_agent_host"),
    xe = iI("agent_host_local_loop"),
    [rt, Ue] = $t(t.agentHostProviderService.providerLoop());
  il(() => {
    const tt = t.agentHostProviderService.onDidChangeRegistration(() => Ue(t.agentHostProviderService.providerLoop()));
    Rn(() => tt.dispose());
  });
  const mt = He(() => n().data.lastTurnRuntime),
    at = He(() => v9y({
      developmentTooling: Dc.developmentTooling,
      cursorAgentHostEnabled: lt(),
      agentHostLocalLoopEnabled: xe(),
      hostLoop: rt(),
      lastTurnRuntime: mt()?.runtime
    })),
    Je = () => `This chat's latest turn ran on the backend loop (${mt()?.reason ?? "unknown reason"}), not the local agent loop.`,
    ht = () => t.privateInferenceEnablementService.enablement === "enabled",
    {
      showLargeJSXHover: Ot,
      hideHover: Tt
    } = fEt({
      delay: 300,
      additionalClasses: ["chat-hover-tooltip", "no-max-width"],
      persistence: {
        hideOnHover: !1
      }
    }),
    {
      showHover: Wt,
      hideHover: Ht
    } = eQ({
      delay: 300,
      additionalClasses: ["chat-hover-tooltip"]
    }),
    Pt = He(() => t.composerDataService.getComposerCapability(n(), fs.CURSOR_RULES)?.providedContextInformation(e.bubbleId)),
    Kt = He(() => {
      const St = Pt()?.rules ?? [],
        kt = St.filter(Bt => !Bt.alwaysApply && Bt.globs && Bt.globs.length > 0).map(Bt => Bt.filename.replace(/\.mdc$/, "")),
        bt = St.filter(Bt => Bt.alwaysApply || !Bt.globs || Bt.globs.length === 0).map(Bt => Bt.filename.replace(/\.mdc$/, ""));
      return {
        fileSpecific: kt,
        alwaysApply: bt
      };
    }),
    gt = tt => {
      const St = He(() => tt.percent === void 0 ? "" : Number.isInteger(tt.percent) ? tt.percent : tt.percent.toFixed(1)),
        kt = 5,
        bt = kt - 1,
        Bt = He(() => {
          const ln = [...Kt().fileSpecific, ...Kt().alwaysApply];
          return tt.initialShowAllRules || ln.length <= kt ? ln : ln.slice(0, bt);
        }),
        Xt = He(() => Kt().fileSpecific.length + Kt().alwaysApply.length > kt && !tt.initialShowAllRules),
        tn = He(() => Kt().fileSpecific.length + Kt().alwaysApply.length - bt);
      return (() => {
        var ln = Psa();
        return ln.style.setProperty("min-width", "0"), Fe(ln, _e(Dt, {
          get when() {
            return tt.percent !== void 0;
          },
          get children() {
            return [(() => {
              var an = b4y(),
                pn = an.firstChild;
              return Fe(an, St, pn), an;
            })(), _e(Dt, {
              get when() {
                return tt.tokensUsed !== void 0 && tt.tokenLimit !== void 0;
              },
              get fallback() {
                return k4y();
              },
              get children() {
                var an = DZp();
                return Fe(an, () => ` \xB7 ${v7e(tt.tokensUsed)} / ${v7e(tt.tokenLimit, !1)} context used`), an;
              }
            })];
          }
        }), null), Fe(ln, _e(Dt, {
          get when() {
            return Kt().fileSpecific.length + Kt().alwaysApply.length > 0;
          },
          get children() {
            var an = S4y(),
              pn = an.firstChild,
              In = pn.nextSibling;
            return an.style.setProperty("min-width", "0"), pn.style.setProperty("font-size", "11px"), pn.style.setProperty("opacity", "0.7"), In.style.setProperty("font-size", "11px"), In.style.setProperty("min-width", "0"), Fe(In, _e(Nm, {
              get each() {
                return Bt();
              },
              children: Nn => (() => {
                var Ln = Psa();
                return Ln.addEventListener("click", Ni => {
                  Ni.stopPropagation(), t.cursorRulesService.openRule(Nn + ".mdc");
                }), Ln.style.setProperty("overflow", "hidden"), Ln.style.setProperty("text-overflow", "ellipsis"), Ln.style.setProperty("white-space", "nowrap"), Ln.style.setProperty("cursor", "pointer"), Ln.style.setProperty("max-width", "100%"), Bs(Ln, "title", Nn), Fe(Ln, Nn), Ln;
              })()
            }), null), Fe(In, _e(Dt, {
              get when() {
                return Xt();
              },
              get children() {
                var Nn = y4y(),
                  Ln = Nn.firstChild,
                  Ni = Ln.nextSibling,
                  Hi = Ni.nextSibling;
                return Nn.addEventListener("click", Qn => {
                  Qn.stopPropagation(), tt.onShowAllRules?.();
                }), Nn.style.setProperty("cursor", "pointer"), Nn.style.setProperty("opacity", "0.7"), Nn.style.setProperty("margin-top", "2px"), Fe(Nn, tn, Ni), Nn;
              }
            }), null), Dn(Nn => (Nn = tt.percent !== void 0 ? "8px" : "0px") != null ? an.style.setProperty("margin-top", Nn) : an.style.removeProperty("margin-top")), an;
          }
        }), null), ln;
      })();
    },
    st = tt => {
      if (e.isContextUsageTrayOpen === !0) return;
      if (Qe()) {
        Wt(tt, "Show context usage");
        return;
      }
      const St = Be(),
        kt = dt(),
        bt = et();
      if ((() => {
        const tn = Kt().fileSpecific.length,
          ln = Kt().alwaysApply.length;
        return St !== void 0 ? tn + ln > 0 : tn > 0;
      })()) {
        const tn = tt.currentTarget,
          ln = tn.getBoundingClientRect(),
          an = t.window.innerHeight,
          pn = ln.top,
          Nn = an - ln.bottom >= pn ? Al.BELOW : Al.ABOVE;
        Ot(tt, () => _e(gt, {
          percent: St,
          tokensUsed: kt,
          tokenLimit: bt,
          onShowAllRules: () => {
            Ot(tn, () => _e(gt, {
              percent: St,
              tokensUsed: kt,
              tokenLimit: bt,
              initialShowAllRules: !0
            }), Nn, void 0, 0);
          }
        }), Nn);
        return;
      }
      if (St === void 0) return;
      const Xt = PZp(St, kt, bt);
      Wt(tt, Xt);
    };
  return (() => {
    var tt = x4y(),
      St = tt.firstChild;
    return tt.addEventListener("click", kt => {
      kt.target === kt.currentTarget && e.onContainerClick();
    }), Fe(tt, _e(Dt, {
      get when() {
        return Wr(() => !e.isInputBoxForHumanFeedback && !qe())() && !w();
      },
      get children() {
        var kt = C4y();
        return kt.style.setProperty("align-items", "center"), kt.style.setProperty("margin-right", "6px"), kt.style.setProperty("flex-shrink", "1"), kt.style.setProperty("flex-grow", "0"), kt.style.setProperty("min-width", "0px"), kt.style.setProperty("height", "20px"), Fe(kt, _e(Dt, {
          get when() {
            return Ce();
          },
          get children() {
            var bt = w4y(),
              Bt = bt.firstChild,
              Xt = Bt.nextSibling;
            return bt.style.setProperty("display", "flex"), bt.style.setProperty("align-items", "center"), bt.style.setProperty("gap", "4px"), bt.style.setProperty("font-size", "12px"), bt.style.setProperty("line-height", "24px"), bt.style.setProperty("min-width", "0px"), bt.style.setProperty("max-width", "100%"), bt.style.setProperty("padding", "2px 8px"), bt.style.setProperty("border-radius", "24px"), bt.style.setProperty("flex-shrink", "0"), bt.style.setProperty("cursor", "default"), bt.style.setProperty("user-select", "none"), Bt.style.setProperty("font-size", "16px"), Bt.style.setProperty("flex-shrink", "0"), Bt.style.setProperty("width", "16px"), Bt.style.setProperty("height", "16px"), Bt.style.setProperty("display", "flex"), Bt.style.setProperty("align-items", "center"), Bt.style.setProperty("justify-content", "center"), Bt.style.setProperty("opacity", "0.5"), Xt.style.setProperty("min-width", "0"), Xt.style.setProperty("max-width", "120px"), Xt.style.setProperty("overflow", "hidden"), Xt.style.setProperty("text-overflow", "ellipsis"), Xt.style.setProperty("white-space", "nowrap"), Xt.style.setProperty("opacity", "0.8"), Xt.style.setProperty("line-height", "16px"), Fe(Xt, Re), Dn(() => Ki(Bt, Ft.asClassName(ke()))), bt;
          }
        }), null), Fe(kt, _e(Dt, {
          when: !His,
          get children() {
            return _e(j9y, {
              get uniqueDropdownId() {
                return e.uniqueDropdownId;
              },
              get uniqueModelDropdownId() {
                return e.uniqueModelDropdownId;
              },
              get modes() {
                return me();
              },
              get selectedModeId() {
                return o();
              },
              onSelectMode: le,
              onCloseIgnoreClick: () => {
                t.composerViewsService.focus(n().data.composerId, !1);
              },
              get onClose() {
                return e.onCloseDropdown;
              },
              shouldFlipChevron: !1,
              get shouldCollapseModelToggleIn() {
                return e.shouldCollapseModelToggleIn;
              },
              get reactiveMenuCloser() {
                return e.reactiveMenuCloser;
              },
              get shouldAllowSearchMode() {
                return e.shouldAllowSearchMode;
              },
              get composerDataHandle() {
                return e.composerDataHandle;
              },
              get bubbleId() {
                return e.bubbleId;
              },
              get role() {
                return e.role ?? "bottom";
              },
              get isDropdownShowing() {
                return e.isDropdownShowing;
              },
              get setIsDropdownShowing() {
                return e.setIsDropdownShowing;
              },
              get initialShowMaxConfirmation() {
                return e.initialShowMaxConfirmation;
              },
              get nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE() {
                return o() === "background" ? "background-composer" : void 0;
              },
              get shouldHideAgentLabel() {
                return e.shouldHideAgentLabel;
              },
              get enforceMaxMode() {
                return o() === "background";
              },
              get disabledModeToggleReason() {
                return de();
              },
              shouldMountInPortal: !0,
              forceAbsolute: !0,
              get isInputBoxHovered() {
                return e.isInputBoxHovered;
              }
            });
          }
        }), null), Fe(kt, _e(P4y, {
          get composerDataHandle() {
            return e.composerDataHandle;
          },
          get shouldOpenModelToggleDirectly() {
            return e.shouldOpenModelToggleDirectly;
          },
          get onCloseDropdown() {
            return e.onCloseDropdown;
          },
          get onPostPickerModelWarningRequest() {
            return e.onPostPickerModelWarningRequest;
          },
          get surface() {
            return fe();
          },
          get enforceMaxMode() {
            return pe();
          }
        }), null), kt;
      }
    }), St), St.style.setProperty("display", "flex"), St.style.setProperty("align-items", "center"), St.style.setProperty("gap", "4px"), St.style.setProperty("justify-content", "flex-end"), Fe(St, _e(Dt, {
      get when() {
        return Wr(() => at() !== "none" && !ht() && !Ce() && !n().data.pendingBackgroundAgent)() && n().data.createdFromBackgroundAgent?.bcId === void 0;
      },
      get children() {
        return _e(XT, {
          get fallback() {
            return (() => {
              var kt = A4y();
              return kt.addEventListener("mouseleave", () => Ht()), kt.addEventListener("mouseenter", bt => Wt(bt, "Turns run on the local agent loop")), kt;
            })();
          },
          get children() {
            return [_e(Gd, {
              get when() {
                return at() === "local-reload-required";
              },
              get children() {
                var kt = T4y();
                return kt.addEventListener("mouseleave", () => Ht()), kt.addEventListener("mouseenter", bt => Wt(bt, "The local agent loop was enabled after this window started. Turns run on the backend loop until the window reloads.")), kt;
              }
            }), _e(Gd, {
              get when() {
                return at() === "backend-routed";
              },
              get children() {
                var kt = E4y();
                return kt.addEventListener("mouseleave", () => Ht()), kt.addEventListener("mouseenter", bt => Wt(bt, Je())), kt;
              }
            })];
          }
        });
      }
    }), null), Fe(St, _e(Dt, {
      get when() {
        return Wr(() => !e.shouldHideContextUsageRing && !w())() && (Be() !== void 0 || Kt().fileSpecific.length > 0);
      },
      get children() {
        return _e(LZp, {
          get percentage() {
            return Be();
          },
          get showLabel() {
            return !e.shouldHideContextUsageLabel;
          },
          get isTrayAvailable() {
            return Qe();
          },
          get isTrayOpen() {
            return e.isContextUsageTrayOpen === !0;
          },
          onTrayToggle: () => e.onContextUsageTrayToggle?.(),
          hover: {
            show: st,
            hide: () => {
              Tt(), Ht();
            }
          }
        });
      }
    }), null), Fe(St, _e(Dt, {
      get when() {
        return !w();
      },
      get children() {
        return _e(bv, {
          get codicon() {
            return Oe.paperclip;
          },
          size: 20,
          hintText: "Add files",
          style: {
            "margin-left": "1px"
          },
          onClick: kt => {
            t.analyticsService.trackEvent("composer.image_picker.clicked");
            const bt = kt.currentTarget.querySelector("input[type=file]");
            bt && bt.click();
          },
          get children() {
            var kt = I4y();
            return kt.addEventListener("change", bt => {
              const Bt = bt.target.files;
              if (!Bt || Bt.length === 0) return;
              Array.from(Bt).forEach(tn => {
                if (E$e(tn)) {
                  if (Zor(tn.name)) {
                    e.onImageUpload(new Image(), tn);
                    return;
                  }
                  const ln = new Image(),
                    an = URL.createObjectURL(tn);
                  ln.onload = () => {
                    URL.revokeObjectURL(an), e.onImageUpload(ln, tn);
                  }, ln.onerror = () => {
                    URL.revokeObjectURL(an);
                  }, ln.src = an;
                } else s4_(tn) && e.onPdfUpload ? e.onPdfUpload(tn) : GHn(tn) && e.onVideoUpload && e.onVideoUpload(tn);
              }), bt.target.value = "";
            }), kt.style.setProperty("display", "none"), Dn(() => Bs(kt, "accept", `image/*,application/pdf${e.onVideoUpload ? ",video/*" : ""}`)), kt;
          }
        });
      }
    }), null), Fe(St, _e(Dt, {
      get when() {
        return w();
      },
      get children() {
        return _e(M4y, {
          deferStandaloneInitialRenderUntilMount: !0,
          get stream() {
            return t.voiceInputService.getMediaStream();
          }
        });
      }
    }), null), Fe(St, _e(Dt, {
      get when() {
        return w();
      },
      get children() {
        return _e(Z6y, {});
      }
    }), null), Fe(St, _e(Dt, {
      get when() {
        return w();
      },
      get children() {
        return _e(bv, {
          get codicon() {
            return Oe.debugStop;
          },
          size: 20,
          variant: "background",
          get dataMode() {
            return o();
          },
          dataStopButton: !0,
          onClick: () => {
            t.voiceInputService.stop();
          },
          hintText: "Stop voice recording"
        });
      }
    }), null), Fe(St, _e(Dt, {
      get when() {
        return X() || ne();
      },
      get children() {
        return _e(bv, {
          class: "queue-voice-mic-button",
          get codicon() {
            return Oe.mic;
          },
          size: 20,
          get hintText() {
            return H() ? TZp : `Voice Input (${b})`;
          },
          get disabled() {
            return H();
          },
          onClick: () => {
            it();
          }
        });
      }
    }), null), Fe(St, () => {
      const kt = He(() => o() === "background" ? "cloud" : "local");
      let bt;
      const [Bt, Xt, tn] = yae();
      let ln, an;
      const pn = He(() => u() && e.showSendModeSelector === !0 && e.onSendToCloud !== void 0 && O() && !l() && !F() && !M()),
        In = () => {
          if (!pn() || Bt() !== null) return;
          const Bn = bt?.getBoundingClientRect();
          Bn && Xt({
            x: Bn.right,
            y: Bn.top - 4
          });
        },
        Nn = () => {
          pn() && (an !== void 0 && (clearTimeout(an), an = void 0), !(Bt() !== null || ln !== void 0) && (ln = window.setTimeout(() => {
            In(), ln = void 0;
          }, 600)));
        },
        Ln = () => {
          ln !== void 0 && (clearTimeout(ln), ln = void 0), an !== void 0 && clearTimeout(an), an = window.setTimeout(() => {
            tn(), an = void 0;
          }, 120);
        },
        Ni = async () => {
          const Bn = t.composerDataService.getComposerCapability(e.composerDataHandle, fs.BACKGROUND_COMPOSER);
          if (Bn) {
            Bn.backgroundComposerSetters.setIsBranchLoading(!0);
            try {
              await t.gitContextService.waitForGitContextProvider();
              const [Ti, cr] = await Promise.all([t.gitContextService.getDefaultBranch({
                  withoutOrigin: !0
                }), t.gitContextService.getCurrentBranch()]),
                _r = t.backgroundComposerDataService.workspacePersistentData.cachedBranchSelectionMode ?? Ahe.DEFAULT,
                Qr = OXd({
                  cachedMode: _r,
                  currentBranch: cr,
                  defaultBranch: Ti
                }),
                Dr = {
                  ...Bn.backgroundComposerState.gitState(),
                  autoBranch: !0,
                  ref: Qr,
                  continueRef: Qr,
                  baseRef: Ti ?? void 0
                };
              Bn.backgroundComposerSetters.setGitState(Dr);
            } catch (Ti) {
              t.composerLogService.error("[ComposerUnifiedBottomBar] Failed to infer git state for cloud mode:", Ti);
            } finally {
              Bn.backgroundComposerSetters.setIsBranchLoading(!1);
            }
          }
        },
        Hi = () => {
          const Bn = e.composerDataHandle.data.modelConfig,
            Ti = t.modelConfigService.getModelConfig("composer"),
            cr = Bn?.modelName ?? Ti.modelName ?? "default",
            _r = Bn?.maxMode ?? Ti.maxMode ?? !0,
            Qr = Bn?.selectedModels ?? Ti.selectedModels;
          t.modelConfigService.setModelConfig("background-composer", {
            modelName: cr,
            maxMode: _r,
            selectedModels: Qr
          });
        },
        Qn = Bn => {
          tn(), e.onSendToCloud && (Bn === "cloud" ? (Hi(), e.onSendToCloud(!0), Ni()) : e.onSendToCloud(!1));
        };
      return sn(() => {
        pn() || tn();
      }), Rn(() => {
        ln !== void 0 && (clearTimeout(ln), ln = void 0), an !== void 0 && (clearTimeout(an), an = void 0);
      }), (() => {
        var Bn = R4y();
        return Bn.addEventListener("mouseleave", Ln), Bn.addEventListener("mouseenter", Nn), Bn.addEventListener("mousedown", Ti => {
          !K() || !ee() || F() || !Ti.target?.closest(".anysphere-icon-button") || t.analyticsService.trackEvent("composer.model_confirmation_dialog.submit_clicked_while_disabled", {
            composerId: n().data.composerId,
            key: K()
          });
        }), ou(Ti => {
          bt = Ti;
        }, Bn), Fe(Bn, _e(L4y, {
          position: Bt,
          selectedMode: kt,
          onSelectMode: Qn,
          onClose: () => tn(),
          nonBlockingRoot: bt ?? null,
          onMenuMouseEnter: Nn,
          onMenuMouseLeave: Ln,
          get disabled() {
            return !pn();
          }
        }), null), Fe(Bn, _e(Dt, {
          get when() {
            return !e.bubbleId && !e.isInputBoxForHumanFeedback;
          },
          get children() {
            return _e(D4y, {
              get agent() {
                return v4y(n());
              },
              get isIdleEmpty() {
                return Wr(() => !!F())() && !te();
              },
              onIsPrimaryChange: oe,
              get portalRoot() {
                return t.portalElement;
              }
            });
          }
        }), null), Fe(Bn, _e(Dt, {
          get when() {
            return !ne();
          },
          get children() {
            return _e(bv, {
              get class() {
                return `${F() ? "mic-icon-showing" : ""}`;
              },
              get codicon() {
                return Ne();
              },
              size: 20,
              variant: "background",
              get outlined() {
                return !ee() && !j() && e.isFocused;
              },
              get disabled() {
                return ee() || j();
              },
              get hintText() {
                return Wr(() => !!j())() ? TZp : ce();
              },
              get dataMode() {
                return o();
              },
              get dataStopButton() {
                return Ke();
              },
              style: {
                "margin-left": "4px"
              },
              onClick: Ti => {
                tn(), Ge(Ti);
              },
              onMouseEnter: Ti => G() === "voiceInput" ? (Wt(Ti, `Voice Input (${b})`), !0) : !1,
              onMouseLeave: () => G() === "voiceInput" ? (Ht(), !0) : !1
            });
          }
        }), null), Bn;
      })();
    }, null), Dn(kt => {
      var bt = je(),
        Bt = o();
      return kt.e = Oa(tt, bt, kt.e), Bt !== kt.t && Bs(tt, "data-mode", kt.t = Bt), kt;
    }, {
      e: void 0,
      t: void 0
    }), tt;
  })();
}
I(), Ve(), Ve(), ti(), I();
function Lsa(e) {
  return e.toLowerCase().replace(/-/g, ".");
}
function Nsa(e, t, n) {
  const i = Lsa(e),
    r = Lsa(t);
  return n.some(s => {
    const o = Lsa(s);
    return i.includes(o) || r.includes(o);
  });
}
function cat(e) {
  if (!e || e.length === 0) return null;
  const t = e.find(i => i !== "default" && i !== "auto");
  if (t) return t;
  const n = e[0];
  return n === "auto" ? "default" : n;
}
m9(), v0(), ho(), I(), ti(), we(), ho();
function ZSr(e, t, n = {}) {
  const r = xr().storageService,
    {
      scope: s = 1,
      target: o = 0,
      serializer: a = JSON.stringify,
      deserializer: c = JSON.parse
    } = n,
    l = () => {
      const y = r.get(e, s);
      return y !== void 0 ? c(y) : t;
    },
    [u, h] = $t(l());
  let p = !1;
  const g = y => {
      p = !0, r.store(e, a(y), s, o);
    },
    f = y => {
      const w = typeof y == "function" ? y(u()) : y;
      h(() => w), g(w);
    },
    v = new We(),
    b = v.add(new on());
  return il(() => {
    v.add(r.onDidChangeValue(s, e, v)(() => {
      if (p) {
        p = !1;
        return;
      }
      h(() => l());
    })), b.value = r.onWillSaveState(() => {
      g(u());
    });
  }), Rn(() => {
    v.dispose();
  }), [u, f];
}
I();
function O4y(e) {
  return !e || e.length === 0 ? !1 : e.includes("glass") && !e.includes("ide");
}
I(), I();
var F4y = "unblock_first_half_billing_cycle_cloud_users";
function QSr(e) {
  return e === F4y;
}
function Osa(e) {
  const t = Number(e) / 100;
  return t === Math.floor(t) ? `$${Math.floor(t)}` : `$${t.toFixed(2)}`;
}
function B4y(e) {
  return `${Osa(e)} in Cloud Agent Credits Granted`;
}
function U4y(e, t) {
  return `We gave you ${Osa(e)} in Cloud Agent credits because you hit your usage limit this cycle. No action is required from you.${t ? ` ${t}.` : ""}`;
}
function $4y(e) {
  const t = Number(e) - Date.now();
  if (t <= 0) return "Expired";
  if (t < 1e3 * 60 * 60) {
    const i = Math.max(1, Math.ceil(t / 6e4));
    return `Expires in ${i} minute${i === 1 ? "" : "s"}`;
  }
  const n = Math.max(0, Math.round(t / (1e3 * 60 * 60)));
  if (n > 24) {
    const i = Math.max(1, Math.ceil(n / 24));
    return `Expires in ${i} day${i === 1 ? "" : "s"}`;
  }
  return `Expires in ${n} hour${n === 1 ? "" : "s"}`;
}