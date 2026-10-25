const e = as(),
    {
      composerDataService: n,
      composerService: i
    } = e,
    r = e.analyticsService,
    s = AMn("new_placeholder", "enabled"),
    [o] = c7(e.storageService, "chatSubmitOnCmdEnter"),
    [a] = c7(e.storageService, "modelNudgesEnabled"),
    l = N2("enable_watch_video_in_ide"),
    c = vt(() => o() === !0),
    {
      signedIn: u
    } = $Ni(),
    [d, h] = Yt(!1),
    {
      composerDataHandle: p,
      currentComposer: f,
      updateCurrentComposer: g,
      unifiedMode: _,
      model: b,
      thinkingLevel: y,
      composerMode: S
    } = v3n(() => t.composerDataHandle);
  jn(() => {
    if (a()) return;
    const Dn = f(),
      Oi = Dn.pendingModelNudge !== void 0 && !GRi(Dn.pendingModelNudge.experimentName);
    !Oi && Dn.pendingAutoSwitchPopup === void 0 && Dn.pendingAutoSwitchBanner === void 0 || g({
      ...(Oi ? {
        pendingModelNudge: void 0
      } : {}),
      pendingAutoSwitchPopup: void 0,
      pendingAutoSwitchBanner: void 0
    });
  });
  const k = vt(() => f().composerId),
    w = vt(() => {
      const Dn = f().context;
      return (Dn?.selectedImages?.length ?? 0) > 0 || (Dn?.selectedDocuments?.length ?? 0) > 0 || (Dn?.selectedVideos?.length ?? 0) > 0;
    }),
    T = N2("context_usage_canvas"),
    [I, A] = Yt(e.cursorAuthenticationService.granularPrivacyModeRawEnum()),
    P = e.cursorAuthenticationService.onDidPotentiallyChangePrivacyMode(() => {
      A(e.cursorAuthenticationService.granularPrivacyModeRawEnum());
    });
  Zn(() => P.dispose());
  const M = N2("cloud_agent_context_usage_report"),
    N = vt(() => P50(f())),
    O = vt(() => K4g({
      privacyMode: I(),
      isCloudAgent: N() !== void 0,
      cloudAgentReportEnabled: M()
    })),
    U = vt(() => {
      const Dn = e.workbenchEnvironmentService.remoteAuthority;
      return !(xFe(Dn) === "ssh-remote" || Dn?.includes("@ssh-remote+") === !0);
    }),
    j = vt(() => {
      if (!t.bubbleId) return pws(f().promptTokenBreakdown);
    }),
    $ = vt(() => j() !== void 0),
    [H, W] = Yt(!1);
  jn(() => {
    $() || W(!1);
  }), jn(q_(k, () => {
    W(!1);
  }, {
    defer: !0
  }));
  const z = async () => {
      const Dn = N(),
        Oi = j(),
        or = Dn === void 0 ? f() : await M50(f(), Dn, e.cloudAgentStorageService);
      return Y4g({
        model: Oi,
        composer: or,
        composerHandle: p(),
        source: Dn === void 0 ? {
          kind: "local",
          storageService: e.storageService,
          workspaceRoots: e.workspaceContextService.getWorkspace().folders.map(ns => ({
            path: ns.uri.fsPath,
            name: ns.name
          }))
        } : {
          kind: "cloud",
          bcId: Dn,
          agentClientService: e.instantiationService.invokeFunction(ns => ns.get(K4e))
        },
        canvasService: e.canvasService,
        notificationService: e.notificationService,
        privacyMode: I(),
        analytics: {
          service: e.analyticsService,
          viewMode: "classic"
        },
        focusCategoryId: hws
      });
    },
    K = vt(() => t.bubbleId === void 0 ? YRf(f()) : void 0),
    G = () => Ie(Bt, {
      get when() {
        return Kr(() => K() !== void 0)() && (N() === void 0 || M());
      },
      get children() {
        return Ie(n4g, {
          get percentage() {
            return K();
          },
          get tokensUsed() {
            return f().contextTokensUsed;
          },
          get tokenLimit() {
            return f().contextTokenLimit;
          },
          showLabel: !1,
          get isTrayAvailable() {
            return $();
          },
          get isTrayOpen() {
            return H();
          },
          onTrayToggle: () => W(Dn => !Dn)
        });
      }
    }),
    Y = vt(() => f().fullConversationHeadersOnly.length === 0),
    [Q, X] = HD0();
  jn(q_(() => f()?.fullConversationHeadersOnly.length ?? 0, (Dn, Oi) => {
    if (Oi !== 0 || Dn === 0) return;
    const or = p();
    if (or.data.isBestOfNParent) return;
    const ns = or.data.modelConfig?.modelName;
    if (!ns || !ns.includes(",")) return;
    const Ea = ns.split(",").map(xo => xo.trim()).find(xo => xo.length > 0) ?? "default";
    e.modelConfigService.setModelConfigForComposer(or, {
      ...(or.data.modelConfig ?? {
        maxMode: !1,
        modelName: Ea
      }),
      modelName: Ea
    });
  }, {
    defer: !0
  }));
  const ee = vt(() => !!t.resolvedBcId),
    te = vt(() => ee() || !!f().createdFromBackgroundAgent?.bcId || !!f().pendingBackgroundAgent),
    ie = vt(() => te() ? "background" : _()),
    re = FNi(p),
    se = vt(() => re() === "generating" || re() === "applying"),
    oe = xC(e.composerStorageService.state),
    le = vt(() => oe()?.shouldHighlightSelectedComposer ?? !1),
    ce = vt(() => {
      const Dn = e.composerDataService.selectedComposerId;
      return le() && k() === Dn ? {
        outline: "5px solid var(--vscode-focusBorder)",
        boxShadow: "0 0 10px var(--vscode-focusBorder)",
        transition: "outline 0.3s ease, box-shadow 0.3s ease"
      } : {};
    });
  tu(() => {
    e.usageLimitPolicyStatusService.refetch();
  });
  const ae = trf.bindTo(e.contextKeyService),
    de = RTt.bindTo(e.contextKeyService);
  Zn(() => {
    ae.reset(), de.reset();
  });
  const ue = vt(() => t.bubbleId),
    pe = vt(() => t.nonReactiveInputBoxDelegate ? t.nonReactiveInputBoxDelegate : e.composerViewsService.getInputDelegate(k())),
    me = Dn => {
      e.composerViewsService.pinComposerEditor(k(), Dn);
    },
    [fe, be] = Yt(!1),
    [ge, _e] = Yt(!1),
    [Ee, ye] = Yt(void 0),
    [Te, Ce] = Yt(null),
    De = Dn => {
      Ce(Dn);
    },
    [Re, Me] = Yt(!1),
    [Fe, we] = Yt(-1),
    [$e, Le] = Yt(!1),
    [qe, Ue] = Yt(void 0),
    [Pe, Oe] = Yt(!1),
    [Je, it] = Yt(!1),
    [rt, Ke] = Yt(!1);
  jn(() => {
    const Dn = Oi => {
      Oi && (e.aiService.refreshDefaultModels(), e.aiService.performDefaultModelRequest());
    };
    e.cursorAuthenticationService.addLoginChangedListener(Dn), Zn(() => {
      e.cursorAuthenticationService.removeLoginChangedListener(Dn);
    });
  }), jn(() => {
    ae.set(rt());
  });
  const [nt, ze] = Yt(null);
  jn(() => {
    const Dn = Oi => {
      ze(Oi.target);
    };
    e.window.document.addEventListener("pointerdown", Dn, !0), Zn(() => {
      e.window.document.removeEventListener("pointerdown", Dn, !0);
    });
  });
  const ct = vt(() => t.isInputFocused !== void 0 ? t.isInputFocused() : fe()),
    ht = Dn => {
      t.setIsInputFocused ? t.setIsInputFocused(Dn) : be(Dn);
    },
    xe = Dn => {
      ue() ? n.updateComposerBubble(p(), ue(), Dn) : g(Dn);
    },
    lt = vt(() => t.bubbleId ? n.getComposerBubble(p(), t.bubbleId)?.richText ?? "" : f()?.richText),
    He = vt(() => t.bubbleId ? n.getComposerBubble(p(), t.bubbleId)?.text ?? "" : f()?.text ?? ""),
    {
      shouldShowAcceptAll: Ne
    } = Zks(p),
    tt = DT(lKe),
    ot = DT(d4l),
    gt = vt(() => {
      const Dn = f();
      if (!Dn) return;
      if (Dn.hasCorruptedCheckpoints) return {
        title: "Conversation Corrupted",
        message: "This conversation has corrupted data. You can view and export it, but new messages cannot be sent. Please start a new conversation to continue.",
        extraButtons: [{
          label: "Start New Chat",
          variant: "primary",
          callback: () => {
            e.commandService.executeCommand("composer.createNew");
          }
        }]
      };
      if (Dn.submitErrorDetails !== void 0) return Dn.submitErrorDetails;
      if (Dn.text !== "") return;
      const Oi = Dn.fullConversationHeadersOnly;
      if (t.bubbleId) {
        const ns = ws(() => {
          const Ea = Oi.findIndex(xo => xo.bubbleId === t.bubbleId);
          if (Ea !== -1) {
            const xo = Dn.conversationMap;
            for (let va = Ea + 1; va < Oi.length; va++) if (xo[Oi[va].bubbleId]?.type === qr.AI) return Oi[va].bubbleId;
          }
        });
        if (ns) return Dn.conversationMap[ns]?.errorDetails;
      }
      const or = ot?.();
      if (or) return n.getComposerBubble(p(), or)?.errorDetails;
    }),
    pt = P3g(p),
    mt = vt(() => {
      const Dn = e.composerNotificationService.notification_reactive();
      if (!(Dn && Dn.composerId !== k())) return Dn;
    }),
    bt = vt(() => e.mcpInstallationService.mcpSuccessNotification_reactive()),
    [It, Et] = Yt(!1);
  jn(() => {
    const Dn = mt();
    Dn && Dn.type === "mcp" && Et(!1);
  }), jn(() => {
    const Dn = mt(),
      Oi = He();
    if (Dn && Dn.type === "mcp") {
      const or = Oi.includes(Dn.url);
      or && !It() ? Et(!0) : !or && It() && (e.mcpInstallationService.clearMCPNotification(), Et(!1));
    }
  });
  const Tt = vt(() => gt()?.requestId ?? f()?.latestChatGenerationUUID),
    {
      title: Gt,
      detail: jt,
      allowCommandLinksPotentiallyUnsafe: Ft,
      primaryButton: Wt,
      secondaryButton: nn,
      tertiaryButton: tn,
      icon: gn,
      hideKeybindings: Tn,
      children: In
    } = hRl({
      error: () => gt()?.error,
      generationUUID: Tt,
      errorMessage: () => gt()?.message,
      errorStackTrace: () => gt()?.stackTrace,
      errorTitle: () => gt()?.error ? void 0 : gt()?.title,
      startNewChatWithSummary: pt,
      composerHandle: p(),
      bubbleId: ue(),
      showUsagePricingOptions: () => gt()?.showUsagePricingOptions,
      extraButtons: () => gt()?.extraButtons,
      connectCode: () => gt()?.connectCode
    }),
    en = vt(() => {
      const Dn = gn();
      return Dn ? `${ni.asClassName(Dn)} ${gn() === yt.warningTwo ? "text-[var(--vscode-editorWarning-foreground)]" : ""}` : null;
    }),
    wn = DT(u4l),
    fn = Dn => {
      const Oi = f();
      if (!(ot?.() !== void 0) && Dn) return !1;
      const ns = wn?.();
      if (ns === void 0) return !t.bubbleId;
      if (t.bubbleId === ns) return !0;
      const Ea = Oi.editingBubbleId === ns;
      return t.bubbleId ? !1 : !Ea;
    },
    xn = vt(() => oe()?.shouldAlwaysShowError ? !0 : gt() ? f().hasCorruptedCheckpoints || f().submitErrorDetails !== void 0 ? fn(!1) : fn(!0) : !1),
    di = vt(() => {
      const Dn = gt()?.error;
      if (Dn?.details?.additionalInfo?.autoSwitchToModel) return !1;
      const Oi = iMn(Dn);
      return Oi === "usage-limit-compact" || Oi === "usage-limit-full";
    }),
    Vn = vt(() => NCl(gt()?.error)),
    Ti = vt(() => e.cursorAuthenticationService.reactiveMembershipType() === Ur.ENTERPRISE),
    hi = vt(() => t.bubbleId === void 0),
    Ai = pXt(Mpe, "group", () => hi() && gt() !== void 0 && _zf(gt()?.error) && !Ti()),
    Ci = N2("limit_hit_ui_kill_switch"),
    un = AMn(Mpe, "group"),
    Ln = vt(() => {
      const Dn = e.usageLimitPolicyStatusService.autoSwitchNoticeComposerId();
      return Dn !== void 0 && Dn !== k();
    }),
    Jn = vt(() => Ln() ? void 0 : e.usageLimitPolicyStatusService.status()?.stage),
    Pi = vt(() => PCe({
      group: un(),
      killSwitch: Ci(),
      isEnterprise: Ti()
    })),
    Mi = vt(() => di() && Pi()),
    $n = vt(() => hi() && Mi()),
    Nn = vt(() => raf({
      group: un(),
      killSwitch: Ci(),
      isEnterprise: Ti(),
      stage: Jn()
    })),
    Gn = vt(() => mLk({
      group: un(),
      killSwitch: Ci(),
      isEnterprise: Ti(),
      stage: Jn()
    })),
    Ei = vt(() => Mi() || Nn()),
    Pn = vt(() => Ei()),
    An = vt(() => Pn() && hi()),
    zn = vt(() => {
      const Dn = PCe({
        group: Ai(),
        killSwitch: Ci(),
        isEnterprise: Ti()
      });
      return vzf({
        errorDetails: gt()?.error,
        isLimitHitTreatment: Dn,
        replacementNoticeComposerId: e.usageLimitPolicyStatusService.autoSwitchNoticeComposerId(),
        composerId: k()
      });
    }),
    kn = vt(() => hi() && gt() !== void 0 && Vn() && PCe({
      group: Ai(),
      killSwitch: Ci(),
      isEnterprise: Ti()
    })),
    Di = vt(() => hi() && gt() !== void 0 && LCl(gt()?.error)),
    on = vt(() => _zf(gt()?.error) && Pi()),
    Xt = vt(() => caf({
      limitType: gt()?.error?.details?.additionalInfo?.configureSpendLimitKind,
      polled: e.usageLimitPolicyStatusService.status()
    })),
    vn = vt(() => {
      const Dn = gt()?.error,
        Oi = iMn(Dn),
        or = e.usageLimitPolicyStatusService.status();
      return laf({
        dismissible: !0,
        canAdjustOnDemand: Oi === "usage-limit-full",
        limitType: Dn?.details?.additionalInfo?.configureSpendLimitKind,
        resetAtMs: or?.resetAtMs,
        resetDaysRemaining: or?.resetDaysRemaining,
        polled: or
      });
    }),
    Hn = vt(() => e.usageLimitPolicyStatusService.status()?.stage !== Nk.AUTO_SWITCH ? !1 : e.usageLimitPolicyStatusService.autoSwitchNoticeComposerId() === k()),
    Rn = vt(() => hi() && Hn() && PCe({
      group: un(),
      killSwitch: Ci(),
      isEnterprise: Ti()
    })),
    [Bn, Hi] = Yt(!1),
    vi = vt(() => Bn() ? fn(!1) : !1),
    nr = vt(() => {
      if (t.bubbleId) return;
      const Dn = e.serverConfigService.serverConfigStore.inferenceProviderWarnings;
      if (!Dn?.length) return;
      const Oi = f().modelConfig?.modelName || "default",
        or = Oi.includes(",") ? Oi.split(",").map(ns => ns.trim()) : [Oi];
      for (const ns of Dn) if (!(!ns.message || !ns.affectedModels?.length) && ns.affectedModels.some(Ea => or.includes(Ea))) return {
        message: ns.message,
        fallbackModel: ns.fallbackModel,
        trigger: ns.trigger ?? sIr.ON_SELECT
      };
    }),
    [$i, mi] = Yt(!1),
    _r = vt(() => {
      const Dn = nr();
      return !Dn || $i() ? !1 : Dn.trigger === sIr.ON_ERROR ? xn() : !0;
    }),
    [rs, As] = Yt(void 0);
  jn(() => {
    const Dn = k();
    if (!e.composerViewsService.getModelConfirmation(Dn)) {
      const ns = Lh(e.storageService, "pendingModelConfirmation");
      ns && ns.composerId === Dn && (m0s(e.storageService).includes(ns.key) || e.composerViewsService.setModelConfirmation(Dn, {
        title: ns.title,
        body: ns.body,
        key: ns.key,
        blocksSubmission: ns.blocksSubmission,
        priorModelConfig: ns.priorModelConfig,
        priorSurface: ns.priorSurface
      }));
    }
    const Oi = e.composerViewsService.getModelConfirmation(Dn);
    As(Oi);
    const or = e.composerViewsService.onModelConfirmationChanged(ns => {
      ns.composerId === Dn && As(e.composerViewsService.getModelConfirmation(Dn));
    });
    Zn(() => or.dispose());
  });
  const Wr = () => {
      const Dn = k();
      e.composerViewsService.setModelConfirmation(Dn, void 0), Lh(e.storageService, "pendingModelConfirmation")?.composerId === Dn && gg(e.storageService, "pendingModelConfirmation", null);
    },
    Ji = Dn => {
      f0s(e.storageService, Dn);
    },
    gs = () => {
      const Dn = rs();
      Dn && (e.analyticsService.trackEvent("composer.model_confirmation_dialog.action_clicked", {
        composerId: k(),
        key: Dn.key,
        action: "go_back"
      }), e.modelConfigService.setModelConfigForComposer(p(), Dn.priorModelConfig, Dn.priorSurface), Wr());
    },
    zs = () => {
      const Dn = rs();
      Dn && (e.analyticsService.trackEvent("composer.model_confirmation_dialog.action_clicked", {
        composerId: k(),
        key: Dn.key,
        action: "continue"
      }), Ji(Dn.key), Wr());
    },
    Jr = vt(() => rs() ? fn(!1) : !1),
    [mo, ml] = Yt(!1);
  jn(() => {
    const Dn = rs(),
      Oi = Jr();
    if (!Dn || !Oi) {
      ml(!1);
      return;
    }
    mo() || (e.analyticsService.trackEvent("composer.model_confirmation_dialog.rendered", {
      composerId: k(),
      key: Dn.key
    }), ml(!0));
  });
  const [Pa, Or] = Yt(0),
    [go, $s] = Yt(0),
    ha = vt(() => {
      const Dn = [Pa(), go(), 0],
        Oi = Math.max(...Dn);
      return Oi <= 0 ? 0 : Oi;
    });
  jn(() => {
    if (t.setPopupHeight) {
      if (t.role !== "bottom") {
        t.setPopupHeight(0);
        return;
      }
      t.setPopupHeight(ha());
    }
  });
  const Jo = vt(() => !!mt() && !gt() && !vi() && !rs() ? fn(!1) : !1),
    Ol = vt(() => t.role !== "bottom" && !t.hideBottomOptions && (!Gn() || Jo()) && !xn() && !vi() && !rs() && fn(!1)),
    Zs = vt(() => Jo() && mt()?.type === GT.NoInlineDiffsSuggestion),
    [io, Yo] = Yt(!1);
  jn(() => {
    Jo() && mt()?.type === "github_auth" ? io() || (e.analyticsService.trackEvent("github_auth.cta_shown"), Yo(!0)) : Yo(!1);
  });
  const nc = async (Dn, Oi) => {
      try {
        let or;
        if (Dn.name === KVt) or = {
          command: "npx",
          args: ["-y", "@playwright/mcp@latest"]
        }, await e.commandService.executeCommand("mcp.deeplinkInstall", Dn.name, or), await e.mcpInstallationService.installProposedServer(), e.mcpInstallationService.showMCPSuccessNotification(Dn.name), setTimeout(() => {
          e.mcpInstallationService.clearMCPNotification();
        }, 100);else {
          if (e.mcpInstallationService.getButtonLabelForMCPServer(Dn) === "Connect") {
            const Ea = e.mcpInstallationService.findMCPServerAuthUrl(Dn);
            if (Ea) {
              e.openerService.open(Ea), e.mcpInstallationService.clearMCPNotification();
              return;
            }
          }
          or = {
            url: Dn.endpoint
          }, e.commandService.executeCommand("aiSettings.action.open", "mcp"), e.commandService.executeCommand("mcp.deeplinkInstall", Dn.name, or), e.mcpInstallationService.clearMCPNotification();
        }
        e.analyticsService.trackEvent("mcp.discovery.clicked", {
          serverName: Dn.name
        });
      } catch (or) {
        e.composerLogService.error("Failed to install MCP server:", or);
      }
    },
    wo = async () => {
      try {
        je0(e);
      } catch (Dn) {
        e.composerLogService.error("Failed to enable network access:", Dn);
      }
    },
    bl = async () => {
      try {
        e.analyticsService.trackEvent("github_auth.connect_clicked", {
          entrypoint: "composer_cta"
        }), (await e.githubPRService.triggerGitHubLogin()) && (e.analyticsService.trackEvent("github_auth.connected", {
          entrypoint: "composer_cta"
        }), e.composerNotificationService.dismissNotification());
      } catch (Dn) {
        e.composerLogService.error("Failed to connect GitHub:", Dn);
      }
    },
    hl = Dn => {
      const ns = (e.instantiationService.invokeFunction(xo => xo.get(Gx)).pluginsCache.get()?.allMarketplacePlugins ?? []).find(xo => xo.id === Dn.pluginId);
      if (!ns) {
        e.notificationService.notify({
          severity: ii.Error,
          message: `Plugin "${Dn.pluginName}" could not be found. It may have been removed from the marketplace.`
        });
        return;
      }
      const Ea = Number(ns.id);
      if (Number.isInteger(Ea) && t.onPluginSuggestionAccepted) {
        const xo = XMe(ns);
        e.analyticsService.trackEvent("marketplace.plugin_nudge_clicked", {
          pluginName: xo.name,
          pluginId: String(xo.id)
        }), t.onPluginSuggestionAccepted(xo);
      }
      e.composerNotificationService.dismissNotification();
    },
    Fi = () => {
      const Dn = mt();
      if (Dn) if (Dn.type === "network_access") e.networkAccessNotificationService.dismissSuggestion(), e.analyticsService.trackEvent("network_access.dismissed");else if (Dn.type === "github_auth") e.composerNotificationService.dismissNotification(), e.analyticsService.trackEvent("github_auth.cta_dismissed");else if (Dn.type === GT.ModeNudge) e.composerNotificationService.dismissNotification(), e.analyticsService.trackEvent("composer.suggested_mode_switch.opt_out", {
        fromMode: Dn.suggestedMode,
        composerId: k()
      });else if (Dn.type === GT.MCP) {
        const Oi = Dn;
        e.mcpInstallationService.dismissMCPServer(Oi.mcpInfo.name), e.composerNotificationService.dismissNotification();
      } else (Dn.type === GT.NoInlineDiffsSuggestion || Dn.type === GT.PluginSuggestion) && e.composerNotificationService.dismissNotification();
    },
    Kn = () => {
      e.diffDecorationVisibilityService.setNoInlineDiffsSetting(!0), e.composerNotificationService.dismissNotification();
    },
    dr = Dn => {
      const Oi = p();
      e.composerModesService.setComposerUnifiedMode(Oi, Dn), e.composerNotificationService.dismissNotification();
      const or = Dn === "plan" ? {
        planModeSuggestionUsed: !0
      } : {
        debugModeSuggestionUsed: !0
      };
      e.composerDataService.updateComposerData(Oi, or);
      const ns = Dn === "plan" ? "composer.plan_mode.entry_point" : "composer.debug_mode.entry_point";
      e.analyticsService.trackEvent(ns, {
        entrypoint: "nudge_click",
        model: Oi.data.modelConfig?.modelName || "unknown",
        composerId: k()
      });
    },
    Gr = () => !(!Jo() || t.role === "bottom" && (t.toolbarHeight?.() ?? 0) > 0),
    [es, Si] = Yt(),
    Bs = () => {
      if (!Gr()) return !1;
      const Dn = es();
      return Dn ? (Dn.click(), !0) : !1;
    },
    Cr = vt(() => (c(), e.keybindingService.lookupKeybinding(pEn, e.contextKeyService, !0)?.getLabel() ?? void 0)),
    Hr = e.composerNotificationService.onAcceptNotification(() => {
      Bs();
    });
  Zn(() => Hr.dispose());
  const Us = vt(() => !!bt() && !gt() && !vi() && !mt() ? fn(!1) : !1),
    [_o, Li] = Yt(null),
    cr = async Dn => {
      const Oi = Dn?.submitRequestedAt ?? performance.now();
      if (Pn()) return;
      const or = rs();
      if (or?.blocksSubmission) return;
      or && !or.blocksSubmission && (Ji(or.key), Wr());
      const ns = f().pluginFlowState;
      if (ns) {
        if (ns.step === "pending") {
          const xo = p();
          if (xo && ns.selectedPlugin && (xo.setData("pluginFlowState", {
            step: "confirm",
            action: ns.action,
            selectedPlugin: ns.selectedPlugin
          }), !t.bubbleId)) {
            const va = ns.selectedPlugin.slashCommandValue ?? ns.selectedPlugin.name,
              Ml = ns.action === "add" ? `/add-plugin ${va}` : `/remove-plugin ${va}`,
              sd = _o(),
              hh = sd ? JSON.stringify(sd.getEditorState()) : Ml,
              Qp = {
                ...Q_(),
                text: Ml,
                richText: hh
              };
            n.appendComposerBubbles(xo, [Qp]), e.composerViewsService.triggerScrollToBottom(xo), sd && sd.update(() => {
              fg().clear();
            });
          }
        }
        return;
      }
      if (e.repositoryService.grepProvider?.warmup(), t.isBackgroundAgentRun) return;
      if (mt()) {
        if (mt()?.type === GT.NoInlineDiffsSuggestion && He().trim() === "") {
          Kn();
          return;
        }
        e.composerNotificationService.clearNotification();
      }
      if (bt() && e.mcpInstallationService.clearMCPSuccessNotification(), Dn?.modifierStatus && JRn(Dn.modifierStatus) && xn()) {
        const xo = nn();
        if (xo) {
          xo.onClick();
          return;
        }
      }
      if (!u()) {
        e.cursorAuthenticationService.login(), e.commandService.executeCommand(hP, "general");
        return;
      }
      if (t.onSubmitCompleteOverride && t.onSubmitCompleteOverride(), t.isInputBoxForHumanFeedback) return;
      const Ea = p();
      {
        const xo = e.composerDataService.getComposerCapability(Ea, lo.QUEUING),
          va = xo && xo.getQueueItemsReactive().length > 0;
        let Ml = _o();
        Ml && (Mem() !== null && (await Promise.resolve()), Ml = _o(), Ml && Jks(Ml));
        const sd = Ml ? l6l(Ml) : He();
        if (!t.bubbleId && /^(?:\/summarize|\/compact)\s*$/i.test(sd.trim()) && !w()) {
          Ml && Ml.update(() => {
            fg().clear();
          }), e.composerChatService.triggerManualSummarization(Ea);
          return;
        }
        const hh = lAt(f());
        if (hh) {
          const Eb = f(),
            Gw = Eb.conversationState?.goalState,
            GC = Eb.createdFromBackgroundAgent?.bcId === void 0 && Gw !== void 0 && (VTi(Gw) || Tis(Gw)),
            TT = cPg({
              session: hh,
              draftObjective: sd,
              currentGoal: Gw ? {
                id: Gw.goalId,
                objective: Gw.objective
              } : void 0,
              canMutate: GC
            });
          if (TT.action === "keep-editing") return;
          if (TT.action === "cancel-stale") {
            Hh(hh), e.notificationService.notify({
              severity: ii.Error,
              message: "Failed to update the goal."
            });
            return;
          }
          if (TT.action === "cancel-unchanged") {
            Hh(hh);
            return;
          }
          try {
            await e.composerAgentService.updateGoalObjective(Ea.composerId, TT.objective), Hh(hh);
          } catch (p0) {
            e.structuredLogService.error("composer", "Goal mutation failed", p0 instanceof Error ? p0 : new Error(String(p0))), e.notificationService.notify({
              severity: ii.Error,
              message: "Failed to update the goal."
            });
          }
          return;
        }
        const Qp = t.bubbleId;
        let $f = !0,
          $b = !0;
        const Sl = Qp ? i.canComposerSubmit(Ea, Qp) : i.canComposerSubmit(Ea);
        if (!t.bubbleId) {
          const Eb = e.toolCallHumanReviewService.getReviewModelForLastBubbleUnderReviewUntracked(p()),
            Gw = Eb?.getKind() === hPe.PLAN && Sl;
          if (Eb?.getHighlightedOption() && !Gw) {
            Eb.setSelectedOption(Eb.getHighlightedOption());
            return;
          }
        }
        const sl = sd.trim() !== "" || w(),
          yf = HV(f()) !== void 0;
        if (!sl && va && !yf) {
          xo.handleEmptyPromptEnter();
          return;
        }
        if (!Sl && !sl) return;
        let sf;
        if (Qp) {
          if (_Rf(ie()) && (sf = await e.composerCheckpointService.validateCheckpointContent(Ea, Qp), $f = sf.isSame, !$f && f().currentBubbleId !== Qp)) {
            const Eb = await e.prettyDialogService.openDialog({
              title: "Revert files to this message?",
              message: "Later messages in this chat will be removed. File changes after this message can be reverted so they match, or kept as they are.",
              cancelButton: {
                id: "cancel",
                label: "Cancel"
              },
              primaryButton: {
                id: "continue",
                label: "Revert Files"
              },
              extraButtons: [{
                id: "continue-without-reverting",
                label: "Keep Files",
                type: "secondary",
                keybinding: "\u21E7\u23CE"
              }],
              onCancel: () => {
                pe().focus();
              },
              width: "480px"
            });
            if ($b = Eb === "continue-without-reverting", Eb === "cancel") return;
          }
          e.composerViewsService.focus(k());
        }
        if (t.onSubmit && t.onSubmit(), t.suppressDefaultSubmit) return;
        e.aiService.addToPromptHistory({
          prompt: sd,
          commandType: cAt.COMPOSER
        });
        const Rf = Ml ? JSON.stringify(Ml.getEditorState()) : lt();
        if (Qp) {
          const Eb = Ea.data,
            Gw = Eb.isBestOfNSubcomposer === !0 && Eb.subagentInfo?.parentComposerId,
            GC = e.composerDataService.getRootHandle(Ea),
            TT = GC?.composerId ?? Eb.composerId,
            p0 = GC ? e.composerDataService.getComposerData(GC) : Eb,
            CI = GC ? e.composerDataService.getLoadedSubComposerHandles(GC) : [];
          if (p0 && CI.length > 0) {
            const fx = p0.fullConversationHeadersOnly.findIndex(TI => TI.type === qr.HUMAN);
            let m0 = !1;
            if (Gw) {
              const TI = Eb.fullConversationHeadersOnly.findIndex(sE => sE.type === qr.HUMAN);
              TI >= 0 && (m0 = Eb.fullConversationHeadersOnly[TI].bubbleId === Qp), !m0 && fx >= 0 && (m0 = p0.fullConversationHeadersOnly[fx].bubbleId === Qp);
            } else fx >= 0 && (m0 = p0.fullConversationHeadersOnly[fx].bubbleId === Qp);
            if (m0) {
              const TI = Eb.composerId,
                sE = Gw ? CI.filter(qR => qR.composerId !== TI) : CI,
                EI = CI.length + 1;
              e.notificationService.notify({
                severity: 1,
                message: `Resubmit for all ${EI} agents?`,
                actions: {
                  primary: [{
                    id: "resubmit-all",
                    label: "Resubmit",
                    tooltip: "Resubmit for all agents",
                    class: void 0,
                    enabled: !0,
                    run: async () => {
                      const qR = sE.map(nm => e.composerChatService.abortChatAndWaitForFinish(nm));
                      Gw && GC && qR.push(e.composerChatService.abortChatAndWaitForFinish(GC)), await Promise.all(qR);
                      const iA = sE.map(nm => {
                        const zR = e.composerDataService.getComposerData(nm)?.fullConversationHeadersOnly.find(NL => NL.type === qr.HUMAN)?.bubbleId;
                        return e.composerChatService.submitChatMaybeAbortCurrent(nm.composerId, sd, {
                          richText: Rf,
                          bubbleId: zR,
                          shouldCheckout: !$b,
                          modifierKeyStatus: Dn?.modifierStatus
                        });
                      });
                      if (TT && Gw) {
                        const nm = fx >= 0 ? p0.fullConversationHeadersOnly[fx].bubbleId : void 0;
                        iA.push(e.composerChatService.submitChatMaybeAbortCurrent(TT, sd, {
                          richText: Rf,
                          bubbleId: nm,
                          shouldCheckout: !$b,
                          modifierKeyStatus: Dn?.modifierStatus
                        }));
                      }
                      await Promise.all(iA);
                    }
                  }]
                }
              });
            }
          }
        }
        const Gk = Dn?.modifierStatus?.altKey === !0 && Dn?.modifierStatus?.shiftKey === !0 ? "composer-1" : void 0,
          wI = e.composerDataService.getComposerData(Ea)?.pendingCreateWorktree === !0;
        await e.composerChatService.submitChatMaybeAbortCurrent(Ea.data.composerId, sd, {
          richText: Rf,
          bubbleId: Qp,
          shouldCheckout: !$b && !$f,
          checkpointValidation: sf,
          modifierKeyStatus: Dn?.modifierStatus,
          submitEventCtx: {
            submitRequestedAt: Oi
          },
          ...(Gk ? {
            modelOverride: Gk
          } : {})
        }), wI && e.composerDataService.updateComposerData(Ea, {
          pendingCreateWorktree: !1
        });
      }
    };
  let ar;
  const Ki = o6l(() => f().isNAL === !0),
    _s = vt(() => t.supports ? t.supports : Ki()),
    Hs = vt(() => {
      const Dn = f().pluginFlowState;
      return Dn ? !(Dn.action === "add" && (Dn.step === "search" || Dn.step === "pending")) : !0;
    }),
    Is = s6l(p, _s, ue() ? ue : void 0),
    {
      images: Ls,
      deleteLastImage: xa
    } = yD0(p, Is, {
      bubbleId: ue()
    });
  jn(() => {
    f().composerId, _e(!0);
  }), jn(q_(() => t.forceText, () => {
    _e(!0);
  }, {
    defer: !0
  })), tu(() => {
    const Dn = new Pt();
    Dn.add(e.composerEventService.onContextRemoved(Oi => {
      const {
        composerId: or,
        bubbleId: ns,
        removedMentionIds: Ea
      } = Oi;
      or !== p().data.composerId || ns !== ue() || ye(Ea);
    })), Dn.add(e.composerEventService.onShouldForceText(Oi => {
      const {
        composerId: or,
        bubbleId: ns
      } = Oi;
      or !== k() || ns !== ue() || _e(!0);
    })), Zn(() => {
      Dn.dispose();
    });
  });
  const pa = vt(() => t.bubbleId ? n.getComposerBubble(p(), t.bubbleId)?.context ?? Ly() : f().context),
    yl = vt(() => pa().selectedVideos ?? []),
    fr = vt(() => yl().map(LF0)),
    Qa = vt(() => pa().selectedDocuments ?? []),
    mc = vt(() => Qa().map(Dn => ({
      id: Dn.uuid,
      name: Dn.filename
    }))),
    Fc = Dn => {
      Dn.url && LQt({
        videoUrl: Dn.url,
        title: Dn.name,
        instantiationService: e.instantiationService,
        portalElement: e.portalElement
      });
    },
    ac = Dn => {
      const Oi = yl().findIndex(or => or.uuid === Dn);
      Oi < 0 || Is().removeVideoAttachment(Oi, !0);
    },
    Bu = Dn => {
      const Oi = Qa().findIndex(or => or.uuid === Dn);
      Oi < 0 || Is().removeDocumentAttachment(Oi, !0);
    },
    Qd = (Dn, Oi = "Document") => {
      if (Dn.size > ZUf) {
        e.notificationService.notify({
          severity: ii.Error,
          message: `${Oi} file is too large (${(Dn.size / (1024 * 1024)).toFixed(2)}MB). Maximum size is 10MB.`
        });
        return;
      }
      (async () => {
        try {
          const or = await psg(Dn, p().data.composerId, e);
          if (or === void 0) return;
          Is().addDocumentAttachment(or);
        } catch (or) {
          e.structuredLogService.error("composer", `Failed to attach ${Oi} file`, or instanceof Error ? or : new Error(String(or))), e.notificationService.notify({
            severity: ii.Error,
            message: `Failed to attach ${Oi} file. Please try again.`
          });
          return;
        }
        requestAnimationFrame(() => {
          pe().focus(), _o()?.focus();
        });
      })();
    },
    dd = Dn => {
      (async () => {
        try {
          const Oi = await rRl(Dn, p().data.composerId, e);
          if (Oi === void 0) return;
          Is().addVideoAttachment(Oi);
        } catch (Oi) {
          e.structuredLogService.error("composer", "Failed to attach video file", Oi instanceof Error ? Oi : new Error(String(Oi))), e.notificationService.notify({
            severity: ii.Error,
            message: "Failed to attach video file. Please try again."
          });
          return;
        }
        requestAnimationFrame(() => {
          pe().focus(), _o()?.focus();
        });
      })();
    },
    wd = () => {
      const Dn = yl();
      return Dn.length > 0 ? (Is().removeVideoAttachment(Dn.length - 1, !0), !0) : xa();
    },
    Zd = (...Dn) => {
      if (t.isBackgroundAgentRun) return;
      const Oi = ue();
      Oi ? n.updateComposerDataSetStore(p(), or => or("conversationMap", Oi, "context", ...Dn)) : p().setData("context", ...Dn);
    },
    $h = JIt(() => ar, {
      width: 1e3,
      height: 0
    }),
    eo = Dn => {
      if (Dn.type === GT.PluginSuggestion) return;
      const Oi = Dn.type === GT.ModeNudge ? `mode_nudge_${Dn.variant}` : Dn.type;
      e.analyticsService.trackEvent("composer.notification_shown", {
        notificationType: Oi,
        model: f().modelConfig?.modelName || "unknown",
        composerId: k()
      });
    },
    Vl = Dn => {
      mt() && e.composerNotificationService.clearNotification(), bt() && e.mcpInstallationService.clearMCPSuccessNotification(), e.agentLayoutService.createNewComposer({
        openInNewTab: Dn ?? !1,
        source: "composer_header"
      });
    },
    Ms = vt(() => `f${f().composerId.replaceAll("-", "")}${xi().replaceAll("-", "")}unifieddropdown`),
    da = vt(() => `f${f().composerId.replaceAll("-", "")}${xi().replaceAll("-", "")}unifiedmodeldropdown`),
    fl = [ZXp, dEn, eXr, bfn, Z_e, cEn, Kki, tXr, nXr, uEn, JXp, Xki, CMn, pot, iXr, g8a],
    [ya, yc] = Yt({
      altKey: !1,
      ctrlKey: !1,
      metaKey: !1,
      shiftKey: !1
    }),
    jd = Dn => !c() || Dn.shiftKey ? Dn : Dn.metaKey || Dn.ctrlKey ? {
      altKey: Dn.altKey,
      shiftKey: Dn.shiftKey,
      metaKey: !1,
      ctrlKey: !1
    } : Dn,
    Tm = vt(() => jd(ya())),
    Jd = vt(() => {
      const Dn = e.composerDataService.getComposerCapability(p(), lo.QUEUING);
      return Dn ? Dn?.getQueueMessageBehavior(Tm()) : {
        behavior: "stop-and-send",
        isModifierOverride: !1
      };
    });