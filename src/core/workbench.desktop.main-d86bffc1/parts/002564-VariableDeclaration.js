const t = xr(),
    {
      composerDataService: n,
      composerService: i
    } = t,
    r = t.analyticsService,
    s = CXt("new_placeholder", "enabled"),
    [o] = jF(t.storageService, "chatSubmitOnCmdEnter"),
    [a] = jF(t.storageService, "modelNudgesEnabled"),
    c = iI("enable_watch_video_in_ide"),
    l = He(() => o() === !0),
    {
      signedIn: u
    } = xjn(),
    [h, p] = $t(!1),
    {
      composerDataHandle: g,
      currentComposer: f,
      updateCurrentComposer: v,
      unifiedMode: b,
      model: y,
      thinkingLevel: w,
      composerMode: E
    } = ben(() => e.composerDataHandle);
  sn(() => {
    if (a()) return;
    const cn = f(),
      Xi = cn.pendingModelNudge !== void 0 && !wrr(cn.pendingModelNudge.experimentName);
    !Xi && cn.pendingAutoSwitchPopup === void 0 && cn.pendingAutoSwitchBanner === void 0 || v({
      ...(Xi ? {
        pendingModelNudge: void 0
      } : {}),
      pendingAutoSwitchPopup: void 0,
      pendingAutoSwitchBanner: void 0
    });
  });
  const x = He(() => f().composerId),
    A = He(() => {
      const cn = f().context;
      return (cn?.selectedImages?.length ?? 0) > 0 || (cn?.selectedDocuments?.length ?? 0) > 0 || (cn?.selectedVideos?.length ?? 0) > 0;
    }),
    M = iI("context_usage_canvas"),
    [D, L] = $t(t.cursorAuthenticationService.granularPrivacyModeRawEnum()),
    O = t.cursorAuthenticationService.onDidPotentiallyChangePrivacyMode(() => {
      L(t.cursorAuthenticationService.granularPrivacyModeRawEnum());
    });
  Rn(() => O.dispose());
  const F = iI("cloud_agent_context_usage_report"),
    H = He(() => OUy(f())),
    B = He(() => EUy({
      privacyMode: D(),
      isCloudAgent: H() !== void 0,
      cloudAgentReportEnabled: F()
    })),
    G = He(() => {
      const cn = t.workbenchEnvironmentService.remoteAuthority;
      return !(sLe(cn) === "ssh-remote" || cn?.includes("@ssh-remote+") === !0);
    }),
    j = He(() => {
      if (!e.bubbleId) return $Uy(f().promptTokenBreakdown);
    }),
    q = He(() => j() !== void 0),
    [z, Y] = $t(!1);
  sn(() => {
    q() || Y(!1);
  }), sn(xv(x, () => {
    Y(!1);
  }, {
    defer: !0
  }));
  const Z = async () => {
      const cn = H(),
        Xi = j(),
        Yi = cn === void 0 ? f() : await FUy(f(), cn, t.cloudAgentStorageService);
      return BUy({
        model: Xi,
        composer: Yi,
        composerHandle: g(),
        source: cn === void 0 ? {
          kind: "local",
          storageService: t.storageService,
          workspaceRoots: t.workspaceContextService.getWorkspace().folders.map(vs => ({
            path: vs.uri.fsPath,
            name: vs.name
          }))
        } : {
          kind: "cloud",
          bcId: cn,
          agentClientService: t.instantiationService.invokeFunction(vs => vs.get(k$e))
        },
        canvasService: t.canvasService,
        notificationService: t.notificationService,
        privacyMode: D(),
        analytics: {
          service: t.analyticsService,
          viewMode: "classic"
        },
        focusCategoryId: O7o
      });
    },
    X = He(() => e.bubbleId === void 0 ? dOh(f()) : void 0),
    K = () => _e(Dt, {
      get when() {
        return Wr(() => X() !== void 0)() && (H() === void 0 || F());
      },
      get children() {
        return _e(LZp, {
          get percentage() {
            return X();
          },
          get tokensUsed() {
            return f().contextTokensUsed;
          },
          get tokenLimit() {
            return f().contextTokenLimit;
          },
          showLabel: !1,
          get isTrayAvailable() {
            return q();
          },
          get isTrayOpen() {
            return z();
          },
          onTrayToggle: () => Y(cn => !cn)
        });
      }
    }),
    Q = He(() => f().fullConversationHeadersOnly.length === 0),
    [te, ee] = N5y();
  sn(xv(() => f()?.fullConversationHeadersOnly.length ?? 0, (cn, Xi) => {
    if (Xi !== 0 || cn === 0) return;
    const Yi = g();
    if (Yi.data.isBestOfNParent) return;
    const vs = Yi.data.modelConfig?.modelName;
    if (!vs || !vs.includes(",")) return;
    const qc = vs.split(",").map(ca => ca.trim()).find(ca => ca.length > 0) ?? "default";
    t.modelConfigService.setModelConfigForComposer(Yi, {
      ...(Yi.data.modelConfig ?? {
        maxMode: !1,
        modelName: qc
      }),
      modelName: qc
    });
  }, {
    defer: !0
  }));
  const ne = He(() => !!e.resolvedBcId),
    oe = He(() => ne() || !!f().createdFromBackgroundAgent?.bcId || !!f().pendingBackgroundAgent),
    ce = He(() => oe() ? "background" : b()),
    le = Tjn(g),
    ue = He(() => le() === "generating" || le() === "applying"),
    de = Bk(t.composerStorageService.state),
    pe = He(() => de()?.shouldHighlightSelectedComposer ?? !1),
    fe = He(() => {
      const cn = t.composerDataService.selectedComposerId;
      return pe() && x() === cn ? {
        outline: "5px solid var(--vscode-focusBorder)",
        boxShadow: "0 0 10px var(--vscode-focusBorder)",
        transition: "outline 0.3s ease, box-shadow 0.3s ease"
      } : {};
    });
  il(() => {
    t.usageLimitPolicyStatusService.refetch();
  });
  const me = ldh.bindTo(t.contextKeyService),
    Ce = b0t.bindTo(t.contextKeyService);
  Rn(() => {
    me.reset(), Ce.reset();
  });
  const ye = He(() => e.bubbleId),
    ke = He(() => e.nonReactiveInputBoxDelegate ? e.nonReactiveInputBoxDelegate : t.composerViewsService.getInputDelegate(x())),
    Re = cn => {
      t.composerViewsService.pinComposerEditor(x(), cn);
    },
    [Ne, Ke] = $t(!1),
    [qe, je] = $t(!1),
    [it, Ge] = $t(void 0),
    [Xe, Be] = $t(null),
    dt = cn => {
      Be(cn);
    },
    [et, Qe] = $t(!1),
    [lt, xe] = $t(-1),
    [rt, Ue] = $t(!1),
    [mt, at] = $t(void 0),
    [Je, ht] = $t(!1),
    [Ot, Tt] = $t(!1),
    [Wt, Ht] = $t(!1);
  sn(() => {
    const cn = Xi => {
      Xi && (t.aiService.refreshDefaultModels(), t.aiService.performDefaultModelRequest());
    };
    t.cursorAuthenticationService.addLoginChangedListener(cn), Rn(() => {
      t.cursorAuthenticationService.removeLoginChangedListener(cn);
    });
  }), sn(() => {
    me.set(Wt());
  });
  const [Pt, Kt] = $t(null);
  sn(() => {
    const cn = Xi => {
      Kt(Xi.target);
    };
    t.window.document.addEventListener("pointerdown", cn, !0), Rn(() => {
      t.window.document.removeEventListener("pointerdown", cn, !0);
    });
  });
  const gt = He(() => e.isInputFocused !== void 0 ? e.isInputFocused() : Ne()),
    st = cn => {
      e.setIsInputFocused ? e.setIsInputFocused(cn) : Ke(cn);
    },
    tt = cn => {
      ye() ? n.updateComposerBubble(g(), ye(), cn) : v(cn);
    },
    St = He(() => e.bubbleId ? n.getComposerBubble(g(), e.bubbleId)?.richText ?? "" : f()?.richText),
    kt = He(() => e.bubbleId ? n.getComposerBubble(g(), e.bubbleId)?.text ?? "" : f()?.text ?? ""),
    {
      shouldShowAcceptAll: bt
    } = OSr(g),
    Bt = gk(uat),
    Xt = gk(dQp),
    tn = He(() => {
      const cn = f();
      if (!cn) return;
      if (cn.hasCorruptedCheckpoints) return {
        title: "Conversation Corrupted",
        message: "This conversation has corrupted data. You can view and export it, but new messages cannot be sent. Please start a new conversation to continue.",
        extraButtons: [{
          label: "Start New Chat",
          variant: "primary",
          callback: () => {
            t.commandService.executeCommand("composer.createNew");
          }
        }]
      };
      if (cn.submitErrorDetails !== void 0) return cn.submitErrorDetails;
      if (cn.text !== "") return;
      const Xi = cn.fullConversationHeadersOnly;
      if (e.bubbleId) {
        const vs = yr(() => {
          const qc = Xi.findIndex(ca => ca.bubbleId === e.bubbleId);
          if (qc !== -1) {
            const ca = cn.conversationMap;
            for (let Ma = qc + 1; Ma < Xi.length; Ma++) if (ca[Xi[Ma].bubbleId]?.type === kr.AI) return Xi[Ma].bubbleId;
          }
        });
        if (vs) return cn.conversationMap[vs]?.errorDetails;
      }
      const Yi = Xt?.();
      if (Yi) return n.getComposerBubble(g(), Yi)?.errorDetails;
    }),
    ln = IXp(g),
    an = He(() => {
      const cn = t.composerNotificationService.notification_reactive();
      if (!(cn && cn.composerId !== x())) return cn;
    }),
    pn = He(() => t.mcpInstallationService.mcpSuccessNotification_reactive()),
    [In, Nn] = $t(!1);
  sn(() => {
    const cn = an();
    cn && cn.type === "mcp" && Nn(!1);
  }), sn(() => {
    const cn = an(),
      Xi = kt();
    if (cn && cn.type === "mcp") {
      const Yi = Xi.includes(cn.url);
      Yi && !In() ? Nn(!0) : !Yi && In() && (t.mcpInstallationService.clearMCPNotification(), Nn(!1));
    }
  });
  const Ln = He(() => tn()?.requestId ?? f()?.latestChatGenerationUUID),
    {
      title: Ni,
      detail: Hi,
      allowCommandLinksPotentiallyUnsafe: Qn,
      primaryButton: Bn,
      secondaryButton: Ti,
      tertiaryButton: cr,
      icon: _r,
      hideKeybindings: Qr,
      children: Dr
    } = AOp({
      error: () => tn()?.error,
      generationUUID: Ln,
      errorMessage: () => tn()?.message,
      errorStackTrace: () => tn()?.stackTrace,
      errorTitle: () => tn()?.error ? void 0 : tn()?.title,
      startNewChatWithSummary: ln,
      composerHandle: g(),
      bubbleId: ye(),
      showUsagePricingOptions: () => tn()?.showUsagePricingOptions,
      extraButtons: () => tn()?.extraButtons,
      connectCode: () => tn()?.connectCode
    }),
    si = He(() => {
      const cn = _r();
      return cn ? `${Ft.asClassName(cn)} ${_r() === Oe.warningTwo ? "text-[var(--vscode-editorWarning-foreground)]" : ""}` : null;
    }),
    Pr = gk(uQp),
    Tr = cn => {
      const Xi = f();
      if (!(Xt?.() !== void 0) && cn) return !1;
      const vs = Pr?.();
      if (vs === void 0) return !e.bubbleId;
      if (e.bubbleId === vs) return !0;
      const qc = Xi.editingBubbleId === vs;
      return e.bubbleId ? !1 : !qc;
    },
    wr = He(() => de()?.shouldAlwaysShowError ? !0 : tn() ? f().hasCorruptedCheckpoints || f().submitErrorDetails !== void 0 ? Tr(!1) : Tr(!0) : !1),
    gs = He(() => {
      const cn = tn()?.error;
      if (cn?.details?.additionalInfo?.autoSwitchToModel) return !1;
      const Xi = jcr(cn);
      return Xi === "usage-limit-compact" || Xi === "usage-limit-full";
    }),
    Er = He(() => vQh(tn()?.error)),
    so = He(() => t.cursorAuthenticationService.reactiveMembershipType() === Ji.ENTERPRISE),
    ss = He(() => e.bubbleId === void 0),
    ra = _Et(R7e, "group", () => ss() && tn() !== void 0 && bQh(tn()?.error) && !so()),
    Vo = iI("limit_hit_ui_kill_switch"),
    li = CXt(R7e, "group"),
    gr = He(() => {
      const cn = t.usageLimitPolicyStatusService.autoSwitchNoticeComposerId();
      return cn !== void 0 && cn !== x();
    }),
    es = He(() => gr() ? void 0 : t.usageLimitPolicyStatusService.status()?.stage),
    Ra = He(() => A7e({
      group: li(),
      killSwitch: Vo(),
      isEnterprise: so()
    })),
    _c = He(() => gs() && Ra()),
    ji = He(() => ss() && _c()),
    hr = He(() => Da_({
      group: li(),
      killSwitch: Vo(),
      isEnterprise: so(),
      stage: es()
    })),
    Gi = He(() => Ma_({
      group: li(),
      killSwitch: Vo(),
      isEnterprise: so(),
      stage: es()
    })),
    bs = He(() => _c() || hr()),
    qo = He(() => bs()),
    Fa = He(() => qo() && ss()),
    ta = He(() => {
      const cn = A7e({
        group: ra(),
        killSwitch: Vo(),
        isEnterprise: so()
      });
      return pH_({
        errorDetails: tn()?.error,
        isLimitHitTreatment: cn,
        replacementNoticeComposerId: t.usageLimitPolicyStatusService.autoSwitchNoticeComposerId(),
        composerId: x()
      });
    }),
    Ss = He(() => ss() && tn() !== void 0 && Er() && A7e({
      group: ra(),
      killSwitch: Vo(),
      isEnterprise: so()
    })),
    la = He(() => ss() && tn() !== void 0 && _Qh(tn()?.error)),
    xn = He(() => bQh(tn()?.error) && Ra()),
    An = He(() => Ua_({
      limitType: tn()?.error?.details?.additionalInfo?.configureSpendLimitKind,
      polled: t.usageLimitPolicyStatusService.status()
    })),
    Jn = He(() => {
      const cn = tn()?.error,
        Xi = jcr(cn),
        Yi = t.usageLimitPolicyStatusService.status();
      return Ba_({
        dismissible: !0,
        canAdjustOnDemand: Xi === "usage-limit-full",
        limitType: cn?.details?.additionalInfo?.configureSpendLimitKind,
        resetAtMs: Yi?.resetAtMs,
        resetDaysRemaining: Yi?.resetDaysRemaining,
        polled: Yi
      });
    }),
    or = He(() => t.usageLimitPolicyStatusService.status()?.stage !== yw.AUTO_SWITCH ? !1 : t.usageLimitPolicyStatusService.autoSwitchNoticeComposerId() === x()),
    $n = He(() => ss() && or() && A7e({
      group: li(),
      killSwitch: Vo(),
      isEnterprise: so()
    })),
    [vi, no] = $t(!1),
    oo = He(() => vi() ? Tr(!1) : !1),
    jo = He(() => {
      if (e.bubbleId) return;
      const cn = t.serverConfigService.serverConfigStore.inferenceProviderWarnings;
      if (!cn?.length) return;
      const Xi = f().modelConfig?.modelName || "default",
        Yi = Xi.includes(",") ? Xi.split(",").map(vs => vs.trim()) : [Xi];
      for (const vs of cn) if (!(!vs.message || !vs.affectedModels?.length) && vs.affectedModels.some(qc => Yi.includes(qc))) return {
        message: vs.message,
        fallbackModel: vs.fallbackModel,
        trigger: vs.trigger ?? KYi.ON_SELECT
      };
    }),
    [qs, Ba] = $t(!1),
    Fc = He(() => {
      const cn = jo();
      return !cn || qs() ? !1 : cn.trigger === KYi.ON_ERROR ? wr() : !0;
    }),
    [iu, gh] = $t(void 0);
  sn(() => {
    const cn = x();
    if (!t.composerViewsService.getModelConfirmation(cn)) {
      const vs = ph(t.storageService, "pendingModelConfirmation");
      vs && vs.composerId === cn && (xsa(t.storageService).includes(vs.key) || t.composerViewsService.setModelConfirmation(cn, {
        title: vs.title,
        body: vs.body,
        key: vs.key,
        blocksSubmission: vs.blocksSubmission,
        priorModelConfig: vs.priorModelConfig,
        priorSurface: vs.priorSurface
      }));
    }
    const Xi = t.composerViewsService.getModelConfirmation(cn);
    gh(Xi);
    const Yi = t.composerViewsService.onModelConfirmationChanged(vs => {
      vs.composerId === cn && gh(t.composerViewsService.getModelConfirmation(cn));
    });
    Rn(() => Yi.dispose());
  });
  const Kp = () => {
      const cn = x();
      t.composerViewsService.setModelConfirmation(cn, void 0), ph(t.storageService, "pendingModelConfirmation")?.composerId === cn && Lv(t.storageService, "pendingModelConfirmation", null);
    },
    na = cn => {
      hZp(t.storageService, cn);
    },
    Zc = () => {
      const cn = iu();
      cn && (t.analyticsService.trackEvent("composer.model_confirmation_dialog.action_clicked", {
        composerId: x(),
        key: cn.key,
        action: "go_back"
      }), t.modelConfigService.setModelConfigForComposer(g(), cn.priorModelConfig, cn.priorSurface), Kp());
    },
    pl = () => {
      const cn = iu();
      cn && (t.analyticsService.trackEvent("composer.model_confirmation_dialog.action_clicked", {
        composerId: x(),
        key: cn.key,
        action: "continue"
      }), na(cn.key), Kp());
    },
    ia = He(() => iu() ? Tr(!1) : !1),
    [Ll, om] = $t(!1);
  sn(() => {
    const cn = iu(),
      Xi = ia();
    if (!cn || !Xi) {
      om(!1);
      return;
    }
    Ll() || (t.analyticsService.trackEvent("composer.model_confirmation_dialog.rendered", {
      composerId: x(),
      key: cn.key
    }), om(!0));
  });
  const [am, Ro] = $t(0),
    [zl, th] = $t(0),
    Mh = He(() => {
      const cn = [am(), zl(), 0],
        Xi = Math.max(...cn);
      return Xi <= 0 ? 0 : Xi;
    });
  sn(() => {
    if (e.setPopupHeight) {
      if (e.role !== "bottom") {
        e.setPopupHeight(0);
        return;
      }
      e.setPopupHeight(Mh());
    }
  });
  const sh = He(() => !!an() && !tn() && !oo() && !iu() ? Tr(!1) : !1),
    Xv = He(() => e.role !== "bottom" && !e.hideBottomOptions && (!Gi() || sh()) && !wr() && !oo() && !iu() && Tr(!1)),
    Ha = He(() => sh() && an()?.type === jw.NoInlineDiffsSuggestion),
    [ch, tp] = $t(!1);
  sn(() => {
    sh() && an()?.type === "github_auth" ? ch() || (t.analyticsService.trackEvent("github_auth.cta_shown"), tp(!0)) : tp(!1);
  });
  const J_ = async (cn, Xi) => {
      try {
        let Yi;
        if (cn.name === h1t) Yi = {
          command: "npx",
          args: ["-y", "@playwright/mcp@latest"]
        }, await t.commandService.executeCommand("mcp.deeplinkInstall", cn.name, Yi), await t.mcpInstallationService.installProposedServer(), t.mcpInstallationService.showMCPSuccessNotification(cn.name), setTimeout(() => {
          t.mcpInstallationService.clearMCPNotification();
        }, 100);else {
          if (t.mcpInstallationService.getButtonLabelForMCPServer(cn) === "Connect") {
            const qc = t.mcpInstallationService.findMCPServerAuthUrl(cn);
            if (qc) {
              t.openerService.open(qc), t.mcpInstallationService.clearMCPNotification();
              return;
            }
          }
          Yi = {
            url: cn.endpoint
          }, t.commandService.executeCommand("aiSettings.action.open", "mcp"), t.commandService.executeCommand("mcp.deeplinkInstall", cn.name, Yi), t.mcpInstallationService.clearMCPNotification();
        }
        t.analyticsService.trackEvent("mcp.discovery.clicked", {
          serverName: cn.name
        });
      } catch (Yi) {
        t.composerLogService.error("Failed to install MCP server:", Yi);
      }
    },
    sk = async () => {
      try {
        uA_(t);
      } catch (cn) {
        t.composerLogService.error("Failed to enable network access:", cn);
      }
    },
    ex = async () => {
      try {
        t.analyticsService.trackEvent("github_auth.connect_clicked", {
          entrypoint: "composer_cta"
        }), (await t.githubPRService.triggerGitHubLogin()) && (t.analyticsService.trackEvent("github_auth.connected", {
          entrypoint: "composer_cta"
        }), t.composerNotificationService.dismissNotification());
      } catch (cn) {
        t.composerLogService.error("Failed to connect GitHub:", cn);
      }
    },
    Gg = cn => {
      const vs = (t.instantiationService.invokeFunction(ca => ca.get(mL)).pluginsCache.get()?.allMarketplacePlugins ?? []).find(ca => ca.id === cn.pluginId);
      if (!vs) {
        t.notificationService.notify({
          severity: _i.Error,
          message: `Plugin "${cn.pluginName}" could not be found. It may have been removed from the marketplace.`
        });
        return;
      }
      const qc = Number(vs.id);
      if (Number.isInteger(qc) && e.onPluginSuggestionAccepted) {
        const ca = Ejn(vs);
        t.analyticsService.trackEvent("marketplace.plugin_nudge_clicked", {
          pluginName: ca.name,
          pluginId: String(ca.id)
        }), e.onPluginSuggestionAccepted(ca);
      }
      t.composerNotificationService.dismissNotification();
    },
    ir = () => {
      const cn = an();
      if (cn) if (cn.type === "network_access") t.networkAccessNotificationService.dismissSuggestion(), t.analyticsService.trackEvent("network_access.dismissed");else if (cn.type === "github_auth") t.composerNotificationService.dismissNotification(), t.analyticsService.trackEvent("github_auth.cta_dismissed");else if (cn.type === jw.ModeNudge) t.composerNotificationService.dismissNotification(), t.analyticsService.trackEvent("composer.suggested_mode_switch.opt_out", {
        fromMode: cn.suggestedMode,
        composerId: x()
      });else if (cn.type === jw.MCP) {
        const Xi = cn;
        t.mcpInstallationService.dismissMCPServer(Xi.mcpInfo.name), t.composerNotificationService.dismissNotification();
      } else (cn.type === jw.NoInlineDiffsSuggestion || cn.type === jw.PluginSuggestion) && t.composerNotificationService.dismissNotification();
    },
    Hn = () => {
      t.diffDecorationVisibilityService.setNoInlineDiffsSetting(!0), t.composerNotificationService.dismissNotification();
    },
    Br = cn => {
      const Xi = g();
      t.composerModesService.setComposerUnifiedMode(Xi, cn), t.composerNotificationService.dismissNotification();
      const Yi = cn === "plan" ? {
        planModeSuggestionUsed: !0
      } : {
        debugModeSuggestionUsed: !0
      };
      t.composerDataService.updateComposerData(Xi, Yi);
      const vs = cn === "plan" ? "composer.plan_mode.entry_point" : "composer.debug_mode.entry_point";
      t.analyticsService.trackEvent(vs, {
        entrypoint: "nudge_click",
        model: Xi.data.modelConfig?.modelName || "unknown",
        composerId: x()
      });
    },
    Ys = () => !(!sh() || e.role === "bottom" && (e.toolbarHeight?.() ?? 0) > 0),
    [Xo, as] = $t(),
    Kl = () => {
      if (!Ys()) return !1;
      const cn = Xo();
      return cn ? (cn.click(), !0) : !1;
    },
    Ns = He(() => (l(), t.keybindingService.lookupKeybinding(SWt, t.contextKeyService, !0)?.getLabel() ?? void 0)),
    go = t.composerNotificationService.onAcceptNotification(() => {
      Kl();
    });
  Rn(() => go.dispose());
  const va = He(() => !!pn() && !tn() && !oo() && !an() ? Tr(!1) : !1),
    [Ic, qh] = $t(null),
    Nl = async cn => {
      const Xi = cn?.submitRequestedAt ?? performance.now();
      if (qo()) return;
      const Yi = iu();
      if (Yi?.blocksSubmission) return;
      Yi && !Yi.blocksSubmission && (na(Yi.key), Kp());
      const vs = f().pluginFlowState;
      if (vs) {
        if (vs.step === "pending") {
          const ca = g();
          if (ca && vs.selectedPlugin && (ca.setData("pluginFlowState", {
            step: "confirm",
            action: vs.action,
            selectedPlugin: vs.selectedPlugin
          }), !e.bubbleId)) {
            const Ma = vs.selectedPlugin.slashCommandValue ?? vs.selectedPlugin.name,
              Yl = vs.action === "add" ? `/add-plugin ${Ma}` : `/remove-plugin ${Ma}`,
              Ep = Ic(),
              lm = Ep ? JSON.stringify(Ep.getEditorState()) : Yl,
              Df = {
                ...Ef(),
                text: Yl,
                richText: lm
              };
            n.appendComposerBubbles(ca, [Df]), t.composerViewsService.triggerScrollToBottom(ca), Ep && Ep.update(() => {
              Qp().clear();
            });
          }
        }
        return;
      }
      if (t.repositoryService.grepProvider?.warmup(), e.isBackgroundAgentRun) return;
      if (an()) {
        if (an()?.type === jw.NoInlineDiffsSuggestion && kt().trim() === "") {
          Hn();
          return;
        }
        t.composerNotificationService.clearNotification();
      }
      if (pn() && t.mcpInstallationService.clearMCPSuccessNotification(), cn?.modifierStatus && Jzt(cn.modifierStatus) && wr()) {
        const ca = Ti();
        if (ca) {
          ca.onClick();
          return;
        }
      }
      if (!u()) {
        t.cursorAuthenticationService.login(), t.commandService.executeCommand(cR, "general");
        return;
      }
      if (e.onSubmitCompleteOverride && e.onSubmitCompleteOverride(), e.isInputBoxForHumanFeedback) return;
      const qc = g();
      {
        const ca = t.composerDataService.getComposerCapability(qc, fs.QUEUING),
          Ma = ca && ca.getQueueItemsReactive().length > 0;
        let Yl = Ic();
        Yl && (_6u() !== null && (await Promise.resolve()), Yl = Ic(), Yl && hsa(Yl));
        const Ep = Yl ? AXp(Yl) : kt();
        if (!e.bubbleId && /^(?:\/summarize|\/compact)\s*$/i.test(Ep.trim()) && !A()) {
          Yl && Yl.update(() => {
            Qp().clear();
          }), t.composerChatService.triggerManualSummarization(qc);
          return;
        }
        const lm = gSr(f());
        if (lm) {
          const PT = f(),
            ZN = PT.conversationState?.goalState,
            U9 = PT.createdFromBackgroundAgent?.bcId === void 0 && ZN !== void 0 && (yah(ZN) || Sah(ZN)),
            I7 = IOy({
              session: lm,
              draftObjective: Ep,
              currentGoal: ZN ? {
                id: ZN.goalId,
                objective: ZN.objective
              } : void 0,
              canMutate: U9
            });
          if (I7.action === "keep-editing") return;
          if (I7.action === "cancel-stale") {
            vg(lm), t.notificationService.notify({
              severity: _i.Error,
              message: "Failed to update the goal."
            });
            return;
          }
          if (I7.action === "cancel-unchanged") {
            vg(lm);
            return;
          }
          try {
            await t.composerAgentService.updateGoalObjective(qc.composerId, I7.objective), vg(lm);
          } catch (zB) {
            t.structuredLogService.error("composer", "Goal mutation failed", zB instanceof Error ? zB : new Error(String(zB))), t.notificationService.notify({
              severity: _i.Error,
              message: "Failed to update the goal."
            });
          }
          return;
        }
        const Df = e.bubbleId;
        let lk = !0,
          qB = !0;
        const TP = Df ? i.canComposerSubmit(qc, Df) : i.canComposerSubmit(qc);
        if (!e.bubbleId) {
          const PT = t.toolCallHumanReviewService.getReviewModelForLastBubbleUnderReviewUntracked(g()),
            ZN = PT?.getKind() === Sbe.PLAN && TP;
          if (PT?.getHighlightedOption() && !ZN) {
            PT.setSelectedOption(PT.getHighlightedOption());
            return;
          }
        }
        const a3 = Ep.trim() !== "" || A(),
          Jx = ROe(f()) !== void 0;
        if (!a3 && Ma && !Jx) {
          ca.handleEmptyPromptEnter();
          return;
        }
        if (!TP && !a3) return;
        let G1;
        if (Df) {
          if (L2h(ce()) && (G1 = await t.composerCheckpointService.validateCheckpointContent(qc, Df), lk = G1.isSame, !lk && f().currentBubbleId !== Df)) {
            const PT = await t.prettyDialogService.openDialog({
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
                ke().focus();
              },
              width: "480px"
            });
            if (qB = PT === "continue-without-reverting", PT === "cancel") return;
          }
          t.composerViewsService.focus(x());
        }
        if (e.onSubmit && e.onSubmit(), e.suppressDefaultSubmit) return;
        t.aiService.addToPromptHistory({
          prompt: Ep,
          commandType: Ijn.COMPOSER
        });
        const iM = Yl ? JSON.stringify(Yl.getEditorState()) : St();
        if (Df) {
          const PT = qc.data,
            ZN = PT.isBestOfNSubcomposer === !0 && PT.subagentInfo?.parentComposerId,
            U9 = t.composerDataService.getRootHandle(qc),
            I7 = U9?.composerId ?? PT.composerId,
            zB = U9 ? t.composerDataService.getComposerData(U9) : PT,
            vke = U9 ? t.composerDataService.getLoadedSubComposerHandles(U9) : [];
          if (zB && vke.length > 0) {
            const kie = zB.fullConversationHeadersOnly.findIndex(rJ => rJ.type === kr.HUMAN);
            let Dce = !1;
            if (ZN) {
              const rJ = PT.fullConversationHeadersOnly.findIndex(Pce => Pce.type === kr.HUMAN);
              rJ >= 0 && (Dce = PT.fullConversationHeadersOnly[rJ].bubbleId === Df), !Dce && kie >= 0 && (Dce = zB.fullConversationHeadersOnly[kie].bubbleId === Df);
            } else kie >= 0 && (Dce = zB.fullConversationHeadersOnly[kie].bubbleId === Df);
            if (Dce) {
              const rJ = PT.composerId,
                Pce = ZN ? vke.filter(wie => wie.composerId !== rJ) : vke,
                _ke = vke.length + 1;
              t.notificationService.notify({
                severity: 1,
                message: `Resubmit for all ${_ke} agents?`,
                actions: {
                  primary: [{
                    id: "resubmit-all",
                    label: "Resubmit",
                    tooltip: "Resubmit for all agents",
                    class: void 0,
                    enabled: !0,
                    run: async () => {
                      const wie = Pce.map(Lce => t.composerChatService.abortChatAndWaitForFinish(Lce));
                      ZN && U9 && wie.push(t.composerChatService.abortChatAndWaitForFinish(U9)), await Promise.all(wie);
                      const w3e = Pce.map(Lce => {
                        const bke = t.composerDataService.getComposerData(Lce)?.fullConversationHeadersOnly.find(yke => yke.type === kr.HUMAN)?.bubbleId;
                        return t.composerChatService.submitChatMaybeAbortCurrent(Lce.composerId, Ep, {
                          richText: iM,
                          bubbleId: bke,
                          shouldCheckout: !qB,
                          modifierKeyStatus: cn?.modifierStatus
                        });
                      });
                      if (I7 && ZN) {
                        const Lce = kie >= 0 ? zB.fullConversationHeadersOnly[kie].bubbleId : void 0;
                        w3e.push(t.composerChatService.submitChatMaybeAbortCurrent(I7, Ep, {
                          richText: iM,
                          bubbleId: Lce,
                          shouldCheckout: !qB,
                          modifierKeyStatus: cn?.modifierStatus
                        }));
                      }
                      await Promise.all(w3e);
                    }
                  }]
                }
              });
            }
          }
        }
        const B9 = cn?.modifierStatus?.altKey === !0 && cn?.modifierStatus?.shiftKey === !0 ? "composer-1" : void 0,
          SK = t.composerDataService.getComposerData(qc)?.pendingCreateWorktree === !0;
        await t.composerChatService.submitChatMaybeAbortCurrent(qc.data.composerId, Ep, {
          richText: iM,
          bubbleId: Df,
          shouldCheckout: !qB && !lk,
          checkpointValidation: G1,
          modifierKeyStatus: cn?.modifierStatus,
          submitEventCtx: {
            submitRequestedAt: Xi
          },
          ...(B9 ? {
            modelOverride: B9
          } : {})
        }), SK && t.composerDataService.updateComposerData(qc, {
          pendingCreateWorktree: !1
        });
      }
    };
  let ml;
  const au = EXp(() => f().isNAL === !0),
    Hl = He(() => e.supports ? e.supports : au()),
    Vu = He(() => {
      const cn = f().pluginFlowState;
      return cn ? !(cn.action === "add" && (cn.step === "search" || cn.step === "pending")) : !0;
    }),
    cp = TXp(g, Hl, ye() ? ye : void 0),
    {
      images: Eu,
      deleteLastImage: Bp
    } = g5y(g, cp, {
      bubbleId: ye()
    });
  sn(() => {
    f().composerId, je(!0);
  }), sn(xv(() => e.forceText, () => {
    je(!0);
  }, {
    defer: !0
  })), il(() => {
    const cn = new We();
    cn.add(t.composerEventService.onContextRemoved(Xi => {
      const {
        composerId: Yi,
        bubbleId: vs,
        removedMentionIds: qc
      } = Xi;
      Yi !== g().data.composerId || vs !== ye() || Ge(qc);
    })), cn.add(t.composerEventService.onShouldForceText(Xi => {
      const {
        composerId: Yi,
        bubbleId: vs
      } = Xi;
      Yi !== x() || vs !== ye() || je(!0);
    })), Rn(() => {
      cn.dispose();
    });
  });
  const Sv = He(() => e.bubbleId ? n.getComposerBubble(g(), e.bubbleId)?.context ?? zS() : f().context),
    MT = He(() => Sv().selectedVideos ?? []),
    cm = He(() => MT().map(w7y)),
    Aw = He(() => Sv().selectedDocuments ?? []),
    bE = He(() => Aw().map(cn => ({
      id: cn.uuid,
      name: cn.filename
    }))),
    nS = cn => {
      cn.url && ISr({
        videoUrl: cn.url,
        title: cn.name,
        instantiationService: t.instantiationService,
        portalElement: t.portalElement
      });
    },
    iS = cn => {
      const Xi = MT().findIndex(Yi => Yi.uuid === cn);
      Xi < 0 || cp().removeVideoAttachment(Xi, !0);
    },
    Xf = cn => {
      const Xi = Aw().findIndex(Yi => Yi.uuid === cn);
      Xi < 0 || cp().removeDocumentAttachment(Xi, !0);
    },
    ok = (cn, Xi = "Document") => {
      if (cn.size > oqh) {
        t.notificationService.notify({
          severity: _i.Error,
          message: `${Xi} file is too large (${(cn.size / (1024 * 1024)).toFixed(2)}MB). Maximum size is 10MB.`
        });
        return;
      }
      (async () => {
        try {
          const Yi = await SOp(cn, g().data.composerId, t);
          if (Yi === void 0) return;
          cp().addDocumentAttachment(Yi);
        } catch (Yi) {
          t.structuredLogService.error("composer", `Failed to attach ${Xi} file`, Yi instanceof Error ? Yi : new Error(String(Yi))), t.notificationService.notify({
            severity: _i.Error,
            message: `Failed to attach ${Xi} file. Please try again.`
          });
          return;
        }
        requestAnimationFrame(() => {
          ke().focus(), Ic()?.focus();
        });
      })();
    },
    Zf = cn => {
      (async () => {
        try {
          const Xi = await xYo(cn, g().data.composerId, t);
          if (Xi === void 0) return;
          cp().addVideoAttachment(Xi);
        } catch (Xi) {
          t.structuredLogService.error("composer", "Failed to attach video file", Xi instanceof Error ? Xi : new Error(String(Xi))), t.notificationService.notify({
            severity: _i.Error,
            message: "Failed to attach video file. Please try again."
          });
          return;
        }
        requestAnimationFrame(() => {
          ke().focus(), Ic()?.focus();
        });
      })();
    },
    u_ = () => {
      const cn = MT();
      return cn.length > 0 ? (cp().removeVideoAttachment(cn.length - 1, !0), !0) : Bp();
    },
    Wv = (...cn) => {
      if (e.isBackgroundAgentRun) return;
      const Xi = ye();
      Xi ? n.updateComposerDataSetStore(g(), Yi => Yi("conversationMap", Xi, "context", ...cn)) : g().setData("context", ...cn);
    },
    y_ = $rt(() => ml, {
      width: 1e3,
      height: 0
    }),
    tx = cn => {
      if (cn.type === jw.PluginSuggestion) return;
      const Xi = cn.type === jw.ModeNudge ? `mode_nudge_${cn.variant}` : cn.type;
      t.analyticsService.trackEvent("composer.notification_shown", {
        notificationType: Xi,
        model: f().modelConfig?.modelName || "unknown",
        composerId: x()
      });
    },
    $1 = cn => {
      an() && t.composerNotificationService.clearNotification(), pn() && t.mcpInstallationService.clearMCPSuccessNotification(), t.agentLayoutService.createNewComposer({
        openInNewTab: cn ?? !1,
        source: "composer_header"
      });
    },
    tD = He(() => `f${f().composerId.replaceAll("-", "")}${zn().replaceAll("-", "")}unifieddropdown`),
    nD = He(() => `f${f().composerId.replaceAll("-", "")}${zn().replaceAll("-", "")}unifiedmodeldropdown`),
    WB = [yBu, bWt, tHi, r3t, goe, vWt, uLn, nHi, iHi, _Wt, SBu, dLn, bXt, r8e, sHi, UYs],
    [OS, yE] = $t({
      altKey: !1,
      ctrlKey: !1,
      metaKey: !1,
      shiftKey: !1
    }),
    O9 = cn => !l() || cn.shiftKey ? cn : cn.metaKey || cn.ctrlKey ? {
      altKey: cn.altKey,
      shiftKey: cn.shiftKey,
      metaKey: !1,
      ctrlKey: !1
    } : cn,
    nM = He(() => O9(OS())),
    rS = He(() => {
      const cn = t.composerDataService.getComposerCapability(g(), fs.QUEUING);
      return cn ? cn?.getQueueMessageBehavior(nM()) : {
        behavior: "stop-and-send",
        isModifierOverride: !1
      };
    });