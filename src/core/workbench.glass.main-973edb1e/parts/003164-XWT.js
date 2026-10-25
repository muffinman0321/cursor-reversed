function XWT(t) {
  "use no memo";

  const {
      editorPanelWorkspace: e,
      isActiveSurface: n,
      isProjectChat: i,
      onGoalEditRequested: r,
      projectPillsEnabled: s,
      projectRootAgentId: o,
      surface: a,
      children: l
    } = t,
    {
      coversEditorPanel: c,
      headerOnScreen: u,
      hostTrays: d = [],
      agentName: h,
      transcriptDrawsRunFailure: p = !1
    } = a,
    f = m2c(),
    {
      agentWorkspace: g,
      agentReference: _,
      selectedAgent: b,
      selectedAgentId: y,
      followupAgentId: S,
      followupTargetAgentReference: k,
      isViewingSubagent: w
    } = f.target,
    {
      promptInputRef: T,
      mentionItems: I,
      isMentionItemsLoading: A,
      handleMentionQueryChange: P,
      skillsItems: M,
      applySkillSelectionSideEffects: N,
      images: O,
      handleSubmit: U,
      handleQueueItemSubmit: j,
      editingQueueItemId: $,
      triggerSubmit: H,
      submitWithoutClearingPrompt: W,
      clearImages: z,
      stopVoice: K,
      videos: G
    } = f.followup,
    {
      queueState: Y,
      followupPostInstallPlugin: Q,
      setFollowupPostInstallPlugin: X,
      scrollToBottom: ee,
      handleQueueEditCancel: te
    } = f,
    {
      panelWorkspace: ie,
      layout: re,
      recentProjects: se,
      allAgentHeaders: oe,
      openGlassSettings: le,
      hasOpenNonDraftPr: ce,
      startExternalMigration: ae,
      editorSurfaces: de
    } = uDt(),
    {
      pluginScopeOptions: ue,
      pluginWorkspaceName: pe,
      pluginConfirmProcessing: me,
      pluginConfirmCompleting: fe,
      pluginConfirmError: be,
      resetPluginConfirmError: ge,
      pluginConfirmSelectedPlugin: _e,
      pluginSelectedScope: Ee,
      setPluginSelectedScope: ye,
      pluginUserEmail: Te,
      pluginFlowState: Ce,
      handlePluginActionCancel: De,
      handlePluginActionConfirm: Re,
      handlePluginActionConfirmClick: Me,
      handlePluginActionDetailsClick: Fe,
      installPluginWithoutConfirm: we
    } = y$_({
      agentReference: k,
      allAgentHeaders: oe,
      promptInputRef: T,
      agentWorkspace: g,
      recentProjects: se,
      setPostInstallPlugin: X
    }),
    {
      remember: $e,
      focusAndRestore: Le,
      refreshRecentlyUsedSkillIds: qe,
      handleSkillSelectedWithRecencyRefresh: Ue
    } = f.promptSelection,
    {
      isEmpty: Pe,
      textStore: Oe,
      handleTextChange: Je
    } = _HT(k.stableId || k.header.id),
    {
      workspace: it
    } = ox(),
    rt = K5i(),
    {
      handleEnvironmentSetupPromoDismiss: Ke,
      offerEnvironmentSetupPromoCancel: nt,
      setupPromo: ze,
      setupPromoPlacement: ct,
      showEnvironmentSetupPromoTray: ht,
      wasSaveStartedForSelectedRun: xe
    } = u4T({
      agentReference: _,
      isActiveSurface: n,
      selectedAgentId: y
    }),
    lt = H9_(),
    He = lt?.projectSelectorOpen ?? !1,
    {
      isBrowserSurfaceOpen: Ne,
      isCanvasSurfaceOpen: tt,
      isReviewSurfaceOpen: ot,
      isPlanSurfaceOpen: gt,
      isEnvironmentSetupSurfaceOpen: pt
    } = de,
    mt = lt?.runningSessionCloudSetupCta,
    bt = LjT({
      isActiveSurface: n,
      showCta: mt?.visibleSurface === "composer_pill",
      sourceAgentId: mt?.sourceAgentId,
      surfaceAgentId: _?.header.id
    }),
    {
      pillVisible: It,
      followupTrayVisible: Et,
      expandedTrayVisible: Tt,
      hasRunningChildWork: Gt,
      model: jt,
      preview: Ft,
      previewEnvironmentIcon: Wt,
      previewOpen: nn,
      questionnaireAgentId: tn,
      waitingCloudChildIds: gn,
      closePreview: Tn,
      collapseExpanded: In,
      setExpanded: en
    } = RXe(),
    wn = f.startExternalMigration ?? ae,
    fn = JS(),
    xn = Qe(Lc),
    di = Qe(oa),
    Vn = Qe(Gx),
    Ti = Qe(Iw),
    hi = Qe(Vu),
    Ai = Qe(K4e),
    Ci = Qe(jC),
    un = Qe(el),
    Ln = Qe(mce),
    Jn = Qe(Zr),
    Pi = Qe(iu),
    Mi = Qe(eb),
    $n = Qe(no),
    Nn = Qe(L0),
    Gn = Qe(TV),
    Ei = Qe(SR),
    Pn = Qe(Om),
    An = Qe(Fv),
    zn = zl(Pn, Sh => {
      try {
        return Sh.getModelConfig("composer").modelName;
      } catch {
        return "";
      }
    }),
    kn = Qe(ia),
    Di = o !== void 0 && o !== _?.header.id ? e : e ?? g,
    on = Np(Di, dh),
    Xt = Np(g, dh),
    vn = Np(g, iq),
    Hn = y ?? "no-agent",
    {
      activeEnvironmentSetupPopoutTarget: Rn,
      environmentSetupPopoutVisible: Bn,
      handleCloseEnvironmentSetupPopout: Hi,
      handleOpenEnvironmentSetup: vi,
      handleOpenEnvironmentSetupExternalAction: nr,
      handleOpenEnvironmentSetupTarget: $i,
      handleSaveEnvironmentSetup: mi
    } = m4T({
      agentReference: _,
      layoutService: fn,
      selectedAgentId: y,
      tabPersistenceService: Xt
    }),
    _r = yb("glass_agent_pr_followup_pill", n && u && !s),
    rs = SOT("scm-integration"),
    As = s && o !== void 0 && g !== void 0,
    Wr = _?.stableId ?? "empty",
    Ji = zWT(TYe),
    gs = JPc({
      agentReference: _,
      agentWorkspace: g
    }),
    zs = oUT({
      agentReference: _,
      agentWorkspace: g,
      canvasState: gs,
      canvasSurfaceOpen: tt,
      headerTrayRenderKey: Hn,
      scopeKey: Wr
    }),
    Jr = RL(() => {
      nn && Tn(), In();
    }, [Tn, In, nn]),
    mo = s ? {
      openSource: "unified_project_pill"
    } : void 0,
    ml = E$T({
      agentId: _?.header.id ?? o,
      agentWorkspace: g,
      enabled: rs && c8C({
        hasAgent: _ !== void 0,
        projectPillsEnabled: s,
        projectStripPillsEnabled: As,
        regularAgentPillEnabled: _r
      }),
      openTabPersistenceService: on,
      project: mo,
      scopeKey: Wr,
      tabPersistenceService: Xt
    }),
    Pa = zl(k?.composerDataHandle, Sh => Sh?.data.unifiedMode === "multitask"),
    Or = t9n(_),
    go = b?.status === "loaded" ? b.reference : void 0,
    $s = zl(_?.composerDataHandle, Sh => Sh?.data.status),
    ha = L$T({
      agentReference: _,
      runActive: Or,
      scopeKey: Wr
    }),
    Jo = ipc({
      agentId: k.header.id,
      scopeKey: Wr
    }),
    Ol = Gm(_?.pullRequestState)?.value,
    Zs = XW_({
      composerDataHandle: _?.composerDataHandle,
      scopeKey: Wr,
      surface: "followup"
    }),
    {
      repoUrls: io
    } = G$(_?.header),
    {
      resolvedCloudProjects: Yo,
      selectedTarget: nc,
      runInCloudTarget: wo,
      cloudAvailability: bl,
      exposedCloudEntrypointTarget: hl,
      hasCloudEntrypointGithubRemote: Fi
    } = kHT({
      agentReference: _,
      recentProjects: se,
      includeGitRepoProjects: He
    }),
    {
      ensureCloudGithubAccess: Kn
    } = nnn({
      cloudAvailability: bl,
      selectedTarget: nc,
      source: "cloud-agent"
    }),
    {
      available: dr,
      content: Gr,
      eventEdgeId: es,
      onDismiss: Si
    } = cOT({
      agentReference: _,
      agentWorkspace: g,
      isAgentGenerating: Or,
      cloudAvailability: bl,
      hasCloudGithubRemote: Fi,
      exposedCloudEntrypointTarget: hl,
      selectedTarget: nc,
      recentProjects: se,
      startExternalMigration: wn
    }),
    Bs = n && re !== "tab";
  l3T({
    agentReference: _,
    canAutoOpen: Bs,
    tabPersistenceService: Xt
  });
  const Cr = _l("agent_context_injection"),
    {
      resolvedPinnedSkillIds: Hr,
      unpinSkill: Us
    } = MYv(M),
    _o = _V_(() => {
      const Sh = new Map(M.map(v0 => [v0.id, v0]));
      return Hr.flatMap(v0 => {
        const Aa = Sh.get(v0);
        return Aa === void 0 ? [] : [Aa];
      });
    }, [Hr, M]),
    Li = RL(Sh => {
      const v0 = FOT({
        skillsItems: M,
        skillId: Sh
      });
      if (!v0) return;
      const Aa = LOT(v0);
      N(Sh), qe(), W(Aa);
    }, [N, qe, M, W]),
    cr = RL(Sh => {
      Ei.openRule(JAi(Sh));
    }, [Ei]),
    {
      state: ar,
      sourceAgentName: Ki,
      sourceAgentId: _s
    } = LHT({
      agentReference: _,
      composerChatService: Nn,
      composerDataService: $n,
      pickedChildId: tn,
      previewOpen: nn,
      waitingCloudChildIds: gn
    }),
    Hs = MPT({
      composerDataHandle: _?.composerDataHandle
    }),
    Is = QUT({
      followupTargetAgentReference: k,
      isActiveSurface: n,
      projectRootAgentId: o,
      coversEditorPanel: c
    }),
    Ls = Qe(JB),
    xa = PUC(_, g, Ls),
    {
      state: pa,
      moveToLocalTarget: yl,
      suppressQuickActions: fr
    } = xa,
    Qa = I9T(ie, go?.header.id ?? k.header.id, !fr),
    {
      pills: mc,
      branchMismatchTrayState: Fc,
      branchMismatchMoveToCloudController: ac,
      tryAnnotateShowing: Bu
    } = DUC({
      agentReference: _,
      agentWorkspace: g,
      missingWorktree: xa,
      annotateTarget: Qa,
      followupTargetAgentReference: k,
      rootAgentReference: go,
      editorPanelWorkspace: ie,
      isActiveSurface: n,
      isReviewSurfaceOpen: ot,
      projectCloudSubagent: Is,
      cloudHandoff: {
        cloudAvailability: bl,
        exposedCloudEntrypointTarget: hl,
        hasCloudEntrypointGithubRemote: Fi,
        recentProjects: se,
        selectedTarget: nc,
        startExternalMigration: ae,
        startMoveToCloudMigration: wn
      }
    }),
    Qd = VtT({
      annotateTarget: Qa,
      browserSurfaceOpen: Ne,
      commandService: Pi,
      scopeKey: Wr,
      tryAnnotateShowing: Bu
    }),
    dd = YWT({
      agentId: _?.header.id,
      analyticsService: Jn,
      startExternalMigration: wn,
      targetEnvironment: yl?.environment
    }),
    wd = s9T({
      agentReference: _,
      diffService: vn,
      ensureCloudEntrypointGithubAccess: Kn,
      exposedCloudEntrypointTarget: hl,
      hasCloudEntrypointGithubRemote: Fi,
      hasOpenNonDraftPr: ce,
      logService: xn,
      modelConfigService: Pn,
      pullRequestState: Ol,
      resolvedCloudProjects: Yo,
      runInCloudTarget: wo,
      selectedTarget: nc,
      shouldSuppressMissingWorktreeQuickActions: fr,
      skillsItems: M,
      startExternalMigration: wn,
      storageService: hi
    }),
    Zd = !!_e,
    [$h, eo] = l3c(null);
  $h !== null && $h.agentId !== _?.header.id && eo(null);
  const [Vl, Ms] = l3c(null);
  Vl !== null && Vl.agentId !== _?.header.id && Ms(null);
  const da = Q !== null && $h !== null && String(Q.id) === $h.pluginId,
    fl = Q !== null && !da,
    ya = $$_(),
    yc = GLT({
      composerKey: _?.header.id,
      enabled: !Zd && !fl
    }),
    jd = bV_(yc),
    {
      acceptPluginSuggestion: Tm,
      island: Jd,
      pluginSuggestion: Hd,
      showPluginNudge: fm
    } = k9T({
      agentReference: _,
      analyticsService: Jn,
      followupTargetAgentReference: k,
      mcpService: Ti,
      pluginsProviderService: Vn,
      promptInputRef: T,
      resetPluginConfirmError: ge,
      showFollowupPluginInstalledTray: fl,
      showPluginConfirmTray: Zd,
      textStore: Oe
    }),
    {
      trackPinnedSkillClick: xf,
      trackSubmission: C_,
      trackUnpin: bo
    } = W$_({
      agentReference: _,
      analyticsService: Jn,
      availableSkillCount: M.length,
      pinnedCount: Hr.length,
      pinnedSkillsForPills: _o
    }),
    cp = RL(Sh => {
      xf(Sh), Li(Sh);
    }, [Li, xf]),
    Ag = RL(Sh => {
      Us(Sh), bo({
        skillId: Sh,
        source: "pinned_skill_context_menu",
        pinnedCountBefore: Hr.length
      });
    }, [Hr.length, bo, Us]),
    jv = RL(() => {
      rt(Q?.id.toString());
    }, [Q?.id, rt]),
    _g = RL(() => {
      X(null);
    }, [X]),
    Zg = RL(() => {
      const Sh = Q;
      if (!_ || !Sh) return;
      const v0 = _.composerDataHandle,
        Aa = `Show me how the ${mks(Sh)} plugin works`,
        vm = v0.data.modelConfig ?? Pn.getModelConfig(v0.data.unifiedMode === "background" ? "background-composer" : "composer");
      v0.setData("recentlyAddedPlugin", Sh), X(null), K(), z(), T.current?.clear(), _.submitMessage(Aa, {
        modelConfig: vm,
        richText: Aa
      }).catch(ng => {
        xn.error("[AgentPanel] Failed to start plugin chat:", ng);
      });
    }, [_, z, Q, xn, K, Pn, T, X]),
    ga = Dj_({
      composerDataHandle: _?.composerDataHandle,
      cloudRunActive: _?.header.source === "cloud" && Or,
      workspace: it,
      triggerSubmit: H,
      agentName: h,
      transcriptDrawsRunFailure: p
    }),
    {
      setPendingMode: th
    } = e6s(),
    Hh = RL(() => {
      th(void 0);
    }, [th]),
    lb = t4T({
      agentReference: _,
      agentWorkspace: g,
      onEnvironmentSetupExternalActionOpen: nr,
      onEnvironmentSetupOpen: vi,
      onEnvironmentSetupSave: mi,
      onEnvironmentSetupTargetOpen: $i
    }),
    s1 = GUT({
      agentReference: _,
      autoOpenPlanTab: Bs,
      editorPanelWorkspace: Di,
      isPlanSurfaceOpen: gt,
      onBuildStarted: Hh,
      scopeKey: Wr
    }),
    {
      debugReproTrayState: yv,
      environmentSetupBlockedTrayState: $v
    } = lb,
    qy = $v.onCompleteExternalAction,
    V1 = $v.isSubmittingFollowup,
    {
      latestPlan: fy
    } = bTc(_),
    pS = fy !== null,
    o1 = U$_(),
    Af = ga.visible && ga.isLimitHitBubble,
    Cb = x$_({
      workspace: g,
      composerId: _?.composerDataHandle.composerId,
      inRequestLimitBubbleActive: Af
    }),
    C1 = lG_(g),
    m_ = aG_(Cb, C1?.content),
    Qm = m_ || Af || ga.visible && ga.isHardBlockLimitHitBubble,
    Qf = dV_({
      workspace: it,
      composerDataHandle: _?.composerDataHandle,
      isGenerating: Or || $s === "generating",
      isSurfaceActive: n,
      isDisplayAllowed: !Qm
    }),
    bf = bV_(Qf),
    pg = RL(() => {
      le({
        openTab: "plan-usage"
      });
    }, [le]),
    rf = RL(() => {
      const Sh = `${An.getSettingsUrl()}/usage`;
      Mi.open(Sh, {
        openExternal: !0
      });
    }, [An, Mi]),
    Ed = b3T(di, k.header.id),
    zm = Ed.approvals[0],
    Rg = zm !== void 0,
    Tb = MjT({
      notificationService: un,
      openerService: Mi,
      resolve: Ed.resolve
    });
  AOT(di, n ? k.header.id : void 0);
  const B_ = Np(g, ob),
    f_ = $y(g, Zqe),
    $c = pKv(vn),
    tm = l7T({
      onScreen: n && u,
      isProjectChat: i,
      panelWorkspace: ie,
      projectAgentId: o
    }),
    Ld = _?.composerDataHandle?.composerId ?? null,
    Df = o9T({
      agentReference: _,
      isAgentGenerating: Or,
      notificationService: un,
      prRepositoryService: Ln,
      pullRequestState: Ol,
      shouldSuppressMissingWorktreeQuickActions: fr
    }),
    gm = LLT({
      agentReference: k,
      agentWorkspace: g,
      onStartGoalEdit: r
    }),
    Nf = Y.items.length,
    a1 = $7T({
      agentId: S,
      count: Nf
    }),
    Er = _s ?? y,
    Go = _V_(() => W_v({
      linkServices: {
        commandService: Pi,
        environmentService: Ci,
        openerService: Mi
      },
      pathOwnerAgentId: Er
    }), [Pi, Ci, Mi, Er]),
    Wi = RL((Sh, v0) => Sh.startsWith("#") ? !1 : (Go.open(Sh, {
      button: v0.button,
      altKey: v0.altKey,
      ctrlKey: v0.ctrlKey,
      metaKey: v0.metaKey
    }), !0), [Go]),
    Dn = ar.pendingQuestionnaire,
    Oi = Dn?.params.questions?.length ?? 0,
    or = Oi > 0,
    ns = RL(Sh => {
      C_(Sh), U(Sh);
    }, [U, C_]),
    Ea = {
      "plugin-nudge": fm,
      "switch-mode": Hs
    },
    [xo, va] = l3c(!1),
    {
      activeQueueItemId: Ml,
      enterQueueFromPrompt: sd,
      enterQueueFromPromptDown: hh,
      exitQueue: Qp,
      focusQueueItem: $f,
      focusRelativeQueueItem: $b,
      handleQueueFocusChange: Sl,
      queueContainerRef: sl,
      queueHasFocus: yf
    } = kLT({
      activeAgentSessionId: Ld,
      focusPromptInput: Le,
      queueItems: Y.items,
      queueShown: xo
    }),
    sf = RL(Sh => {
      $e(), $f(Sh);
    }, [$f, $e]),
    Rf = KWT(void 0),
    l1 = DOT(g, _),
    Gk = Gt || l1.pending,
    wI = RL((Sh, v0) => {
      !xo || !Sh || v0(Sh);
    }, [xo]),
    Eb = RL(Sh => {
      Y.isLocked || ($e(), Rf.current?.(!1), Sl(!1), sl.current?.blur(), Y.onEditItem(Sh));
    }, [Sl, sl, Y, $e]),
    Gw = RL(Sh => {
      Eb(Sh);
    }, [Eb]),
    GC = RL(() => {
      wI(Ml, Sh => {
        Eb(Sh);
      });
    }, [Ml, Eb, wI]),
    TT = RL(() => {
      wI(Ml, Sh => {
        const v0 = Pve.getInstance().keyStatus;
        if (VLi({
          canSteer: Y.canSteer,
          steerEnabled: Y.steerEnabled,
          oppositeRequested: vNn(v0)
        }).effectiveMode === "steer") {
          Y.onSteerItem(Sh);
          return;
        }
        j(Sh);
      });
    }, [Ml, j, Y, wI]),
    p0 = RL(() => {
      $b(-1);
    }, [$b]),
    CI = RL(() => {
      $b(1);
    }, [$b]),
    fx = RL(() => {
      Qp();
    }, [Qp]),
    m0 = RL(Sh => {
      Y.isLocked || (Sh === $ && te(), Y.onRemove(Sh));
    }, [$, te, Y]),
    TI = RL(() => {
      wI(Ml, Sh => {
        m0(Sh);
      });
    }, [Ml, m0, wI]),
    sE = fm && Hd ? BP(I$s, {
      className: "glass-1ypdohk",
      keyboardHint: ya,
      onClick: () => Tm(),
      suggestion: Hd
    }) : null,
    EI = _?.header.source !== "draft",
    qR = Pe && O.length === 0 && (G?.length ?? 0) === 0,
    iA = FWT({
      agentId: k?.header.id,
      eligibleNow: Cr && n && Y.hasItems && Y.steerNuxVisible,
      permanentlySuppressed: Y.steerNuxDismissed,
      queuedItemCount: Y.items.length
    }),
    nm = iA.visible,
    f0 = Qwt({
      count: Nf,
      label: "Queued"
    }),
    zR = () => u3c(c3c, {
      children: [nm ? BP(OWT, {
        notifyShown: iA.notifyShown
      }) : null, BP(Z7T, {
        activeItemId: Ml,
        editingItemId: $,
        focusContainerRef: sl,
        canSteer: Y.canSteer,
        handleEditItem: Gw,
        handleRemove: m0,
        handleReorder: Y.onReorder,
        handleMoveItemToNewChat: Y.canMoveItemToNewChat ? Y.onMoveItemToNewChat : void 0,
        handleSteerItem: Y.onSteerItem,
        onDismissSteerNux: Y.onDismissSteerNux,
        onOpenSteerSettings: Y.onOpenSteerSettings,
        steerEnabled: Y.steerEnabled,
        steerNuxOpen: nm,
        handleSubmitItem: j,
        isDragEnabled: EI,
        isLocked: Y.isLocked,
        isProjectAgent: jf(k.header),
        isStartingMultitasking: Y.isStartingMultitasking,
        items: Y.items,
        keyboardFocused: yf,
        onActiveItemChange: sf,
        onQueueContainerFocusChange: Sl,
        onStartMultitasking: !Pa && !Gk ? Y.onStartMultitasking : void 0,
        showSendKeyHint: qR
      }, `queue-${Hn}`)]
    }),
    NL = DBT({
      goalTrayState: gm,
      scopeKey: Wr
    }),
    II = aXv({
      agentId: k.header.id,
      isActiveSurface: n
    }),
    yo = KpC({
      agentId: k.header.id,
      isActiveSurface: n
    }),
    fc = II ? BP(dXv, {}) : yo !== void 0 ? BP(g9g, {
      onReturn: Sh => void yo.executeCommand("glass.openAgentById", Sh),
      useAgentName: YpC
    }) : null,
    Em = K4T(fc !== null),
    Vf = ar.saveDraft,
    Qv = ar.skip,
    c1 = ar.submit,
    U_ = yv.visible,
    rA = D5T({
      available: U_,
      model: lb,
      remountKey: Hn,
      scopeKey: Wr
    }),
    oE = BP(AG_, {
      action: Ce?.action ?? "add",
      error: be,
      isLoading: me || fe,
      onCancel: De,
      onConfirm: Me,
      onDetailsClick: Fe,
      onScopeChange: ye,
      scopeOptions: ue,
      selectedPlugin: _e,
      selectedScope: Ee,
      userEmail: Te,
      workspaceName: pe
    }),
    g0 = fl && Q ? BP(NG_, {
      onDetailsClick: jv,
      onDismiss: _g,
      onTryInChat: Zg,
      plugin: {
        displayName: Q.displayName || Q.name,
        logoUrl: Q.logoUrl,
        publisher: Q.publisher
      },
      pluginDisplayName: Q.displayName || Q.name
    }) : null,
    f6 = Qf === null ? null : BP(eG_, {
      result: Qf
    }),
    LL = yc === null ? null : BP(z9T, {
      model: yc
    }),
    g3 = ht && _ !== void 0 ? BP(fFT, {
      agentReference: _,
      amountLabel: ETc(ze.state.amountCents),
      hasGrantedCredit: ze.state.hasGrantedCredit,
      isTeamScoped: ze.state.requiresTeamScopedSave,
      onDismiss: nt ? Ke : void 0,
      onReview: pt ? void 0 : vi,
      repoName: ct.trayRun?.repoName ?? "your repository"
    }) : null,
    V2 = m_ ? C1 : null,
    XM = RL(Sh => {
      if (Sh) {
        en(!0);
        return;
      }
      Jr();
    }, [Jr, en]),
    F5 = RL(Sh => {
      fn.setEditorPanelVisibility({
        source: "local-user-intent",
        visible: !0
      }), Xt?.activateTerminalResource({
        terminalId: Sh
      });
    }, [fn, Xt]),
    OL = uHT({
      agentReference: _,
      agentWorkspace: g,
      onOpenTerminal: F5,
      scopeKey: Wr
    }),
    gx = ajT({
      agentReference: _
    }),
    FL = tE({
      prefix: "subscriptions",
      scopeKey: Wr,
      stableIds: gx.scope === void 0 ? [] : [`${gx.scope.kind}:${k$s(gx.scope)}`]
    }),
    QF = tE({
      edgeIds: [nn ? "preview" : "list"],
      prefix: "subagents",
      scopeKey: Wr,
      stableIds: []
    }),
    v3 = GWT({
      available: It || Et,
      eventKey: QF,
      listVisible: Tt,
      model: jt,
      omitCloudEnvironmentIcon: s,
      open: Et,
      preview: Ft === null ? null : {
        preview: Ft,
        previewEnvironmentIcon: Wt
      },
      setOpen: XM
    }),
    ET = OAs(Dn?.params),
    _3 = ET !== void 0,
    ZF = tE({
      prefix: "questionnaire",
      scopeKey: Wr,
      stableIds: Dn === null ? [] : [Dn.toolCallId]
    }),
    BL = tE({
      edgeIds: zm === void 0 ? [] : [zm.approvalId],
      prefix: "cloud-approval",
      scopeKey: Wr,
      stableIds: []
    }),
    k9 = tE({
      edgeIds: Fc.visible ? [Fc.agentBranch, Fc.currentBranch] : [],
      prefix: "branch-mismatch",
      scopeKey: Wr,
      stableIds: []
    }),
    B5 = tE({
      edgeIds: Nf > 0 ? ["queued"] : [],
      prefix: "queue",
      scopeKey: Wr,
      stableIds: []
    }),
    Oq = tE({
      prefix: "environment-setup-popout",
      scopeKey: Wr,
      stableIds: []
    }),
    w9 = IBT({
      scopeKey: Wr
    }),
    PK = iPt(_?.header),
    g6 = r8C({
      agentId: _?.header.id,
      isProjectRoot: PK,
      projectRootAgentId: o,
      isViewingSubagent: w
    }),
    K2 = E6T({
      agentReference: g6 ? void 0 : _,
      onScreen: u && !fr,
      agentTurnActive: Or,
      annotateTarget: Qa,
      browserSurfaceOpen: Ne,
      artifactCacheService: f_,
      commandService: Pi,
      scopeKey: Wr,
      services: {
        openerService: Mi,
        modelConfigService: Pn,
        logService: xn,
        analyticsService: Jn,
        notificationService: un
      }
    }),
    W7 = h6T({
      agentReference: g6 ? void 0 : _,
      scopeKey: Wr,
      services: {
        modelConfigService: Pn
      }
    }),
    U5 = v5T({
      agentReference: _,
      agentWorkspace: g,
      draftInputs: {
        gitContextService: B_,
        headerOnScreen: u,
        isProjectSubagentConversation: g6,
        repoUrls: io,
        selectedRepoPath: $c
      },
      scopeKey: Wr
    }),
    Fq = tE({
      prefix: "plugin-confirm",
      scopeKey: Wr,
      stableIds: _e === null ? [] : [String(_e.id), Ce?.action ?? "add"]
    }),
    UL = tE({
      edgeIds: Q === null ? [] : [String(Q.id)],
      prefix: "plugin-installed",
      scopeKey: Wr,
      stableIds: []
    }),
    b3 = tE({
      edgeIds: Qf === null ? [] : [Qf.nudge.nudgeId],
      prefix: "third-party-usage-nudge",
      scopeKey: Wr,
      stableIds: []
    }),
    v6 = tE({
      edgeIds: yc === null || _ === void 0 ? [] : [_.header.id],
      prefix: "grok-bot-contextual-banner",
      scopeKey: Wr,
      stableIds: []
    }),
    j5 = tE({
      edgeIds: ht && _ !== void 0 ? [_.header.id, xe ? "save-started" : "promo"] : [],
      prefix: "environment-setup-promo",
      scopeKey: Wr,
      stableIds: []
    }),
    G7 = iFT({
      agentId: _?.header.id,
      isEnvironmentSetupSurfaceOpen: pt,
      model: lb,
      scopeKey: Wr,
      suppressEnvironmentSetupSaveReadyTray: ht,
      suppressEnvironmentSetupTrays: Bn
    }),
    JF = HOT(Wr),
    y3 = cG_(m_),
    qa = tE({
      edgeIds: y3,
      prefix: "usage-limit-policy",
      scopeKey: Wr,
      stableIds: []
    }),
    Lf = tE({
      edgeIds: pa.isMissing ? [pa.missingWorktreePath ?? "missing"] : [],
      prefix: "worktree-missing",
      scopeKey: Wr,
      stableIds: []
    }),
    xI = tE({
      edgeIds: es === null ? [] : [es],
      prefix: "local-agent-interruption",
      scopeKey: Wr,
      stableIds: []
    }),
    qw = eLT({
      agentReference: _,
      isAgentGenerating: Or,
      repoUrls: io,
      selectedRepoPath: $c,
      gitContextService: B_,
      analyticsService: Jn,
      mcpService: Ti,
      pluginsProviderService: Vn,
      postInstallPlugin: Q,
      suppressedByPluginSurface: Hd !== null || Zd || fl,
      isProjectSubagentConversation: g6,
      headerOnScreen: u,
      replacedByAppsPublish: K2.holdsPublishSlot
    }),
    QM = qw.kind === "blocking-tray" ? qw : void 0,
    MK = tE({
      prefix: "new-repo-flow",
      scopeKey: Wr,
      stableIds: QM?.answersPublish === !0 ? [QM.stepId] : []
    }),
    Tue = tE({
      edgeIds: QM?.answersPublish === !1 ? [QM.stepId] : [],
      prefix: "new-repo-flow-notice",
      scopeKey: Wr,
      stableIds: []
    }),
    DK = UBT({
      eventKey: MK,
      noticeEventKey: Tue,
      tray: QM
    }),
    Bq = tE({
      prefix: "usage-details",
      scopeKey: Wr,
      stableIds: []
    }),
    TQ = [KH_({
      announcement: ga.title,
      available: ga.visible,
      content: ({
        active: Sh
      }) => BP(YH_, {
        agentWorkspace: g,
        error: ga,
        isTopActionableTray: Sh
      }, `error-${Hn}`),
      eventKey: `error:${Wr}`
    }), {
      announcement: ET?.title ?? GG_(Oi, Ki),
      available: or,
      content: ({
        active: Sh
      }) => BP(x7T, {
        agentId: _?.header.id,
        composerId: _?.composerDataHandle.composerId,
        isActiveSurface: n,
        isTopActionableTray: Sh,
        onMarkdownLinkClick: Wi,
        onSaveDraft: Vf,
        onSkip: Qv,
        onSubmit: c1,
        pendingQuestionnaire: Dn,
        sourceAgentName: Ki
      }, `questionnaire-${Hn}`),
      eventKey: ZF,
      id: "questionnaire",
      shortcuts: !0,
      presentation: {
        closeBehavior: _3 ? {
          type: "locked"
        } : {
          pill: ({
            open: Sh
          }) => BP(qA_, {
            onClick: Sh,
            questionCount: Oi
          }),
          type: "collapse"
        },
        keepMountedWhileDisplaced: !0,
        type: "blocking"
      }
    }, W7, xG_({
      announcement: _e?.displayName,
      available: Zd,
      content: oE,
      eventKey: Fq
    }), CjT({
      announcement: zm === void 0 ? void 0 : efs(zm),
      available: Rg,
      content: zm === void 0 ? null : BP(IjT, {
        approval: zm,
        details: Ed.detailsById[zm.approvalId],
        onOpenUrl: Tb.onOpenUrl,
        onResolve: Tb.onResolve,
        websiteUrl: An.getWebsiteUrl(),
        queuedCount: Math.max(0, Ed.approvals.length - 1),
        resolving: Ed.resolvingApprovalId === zm.approvalId
      }),
      eventKey: BL
    }), uf_({
      announcement: cf_(Fc, ac.offer),
      available: Fc.visible,
      content: ({
        active: Sh
      }) => BP(df_, {
        agentWorkspace: g,
        isTopActionableTray: Sh,
        liveMoveToCloudOffer: ac.offer,
        state: Fc,
        switchIsPrimary: !0
      }),
      eventKey: k9
    }), U5T({
      announcement: Rn === null ? void 0 : F5T(Rn),
      available: Bn,
      content: ({
        active: Sh
      }) => _ !== void 0 && Rn !== null ? BP(j5T, {
        active: Sh,
        agentReference: _,
        isCompletingExternalAction: V1,
        onClose: Hi,
        onCompleteExternalAction: qy,
        target: Rn
      }) : null,
      eventKey: Oq
    }), LG_({
      available: g0 !== null,
      content: g0,
      eventKey: UL,
      onDismiss: _g,
      pluginDisplayName: Q?.displayName || Q?.name
    }), tG_({
      announcement: Qf?.nudge.label,
      available: f6 !== null,
      content: f6,
      eventKey: b3,
      onDismiss: bf
    }), V9T({
      announcement: yc?.title,
      available: LL !== null,
      content: LL,
      eventKey: v6,
      onDismiss: jd
    }), Zs, vFT({
      announcement: xe ? void 0 : ITc,
      available: g3 !== null,
      content: g3,
      eventKey: j5,
      onDismiss: nt ? Ke : void 0
    }), rA, ...G7, JF, uG_({
      eventKey: qa,
      notice: V2
    }), ha, Jo, mjT({
      available: pa.isMissing,
      content: pa.isMissing ? BP(hjT, {
        onSwitchToBranch: yl ? dd : void 0
      }) : null,
      eventKey: Lf
    }), JLT({
      available: dr,
      content: Gr,
      eventKey: xI,
      onDismiss: Si
    }), OL.descriptor, K2.replacesBrowserPreview ? {
      ...Qd,
      available: !1
    } : Qd, K2.descriptor, zs, s1, NL, v3, w9, U5.descriptor, DK.gate, DK.notice, iBT({
      available: y !== void 0,
      composerModelName: zn,
      eventKey: Bq,
      model: o1,
      onViewPlanAndLimits: rf,
      onViewSpilloverDetails: pg
    }), ml, {
      available: gx.visible && gx.scope !== void 0,
      content: gx.scope === void 0 ? null : BP(G8T, {
        scope: gx.scope
      }),
      eventKey: FL,
      id: "subscriptions",
      presentation: {
        anchor: ({
          expanded: Sh,
          toggle: v0
        }) => BP(l8T, {
          count: gx.count,
          expanded: Sh,
          onClick: v0
        }),
        autoOpen: !1,
        type: "anchored"
      }
    }, H7T({
      anchor: ({
        expanded: Sh,
        toggle: v0
      }) => BP(qF, {
        "aria-expanded": Sh,
        "aria-label": f0.ariaLabel,
        className: "glass-1ypdohk",
        "data-component": "glass-queue-pill",
        onClick: v0,
        selected: Sh,
        supplemental: Gnn(f0.count),
        children: f0.label
      }),
      available: Nf > 0,
      content: zR,
      eventKey: B5,
      onOpenChange: a1.onOpenChange,
      open: a1.open
    }), ...d],
    S3 = tpc({
      descriptors: TQ,
      remember: !Ji,
      scopeKey: Wr
    }),
    rSe = m5T({
      agentId: y,
      draft: U5.draft,
      isAgentGenerating: Or,
      parkedOnBackgroundWork: U5.parkedOnBackgroundWork,
      trayOpen: S3.isShown(U5.descriptor.id) || U5.waitingForSuggestions
    }),
    $fe = s8C({
      agentHeader: _?.header
    }),
    JU = Vl !== null && Vl.agentId === _?.header.id,
    EQ = qw.kind === "blocking-tray" || qw.kind === "publish";
  Vl !== null && Vl.installedAt !== null && EQ && Ms(null), VWT(() => {
    if (Vl === null || Vl.installedAt === null || EQ) return;
    const Sh = Vl.installedAt + SV_ - Date.now(),
      v0 = setTimeout(() => Ms(null), Math.max(0, Sh));
    return () => clearTimeout(v0);
  }, [EQ, Vl]);
  const zee = n && u && !$fe,
    Hfe = MWT({
      agentHeader: _?.header,
      isRunActive: Or || $s === "generating",
      surfaceVisible: zee
    }),
    sSe = BP(qF, {
      onClick: Hfe.onClick,
      children: Hfe.label
    }),
    Eue = RL(() => {
      if (qw.kind !== "add-plugin" || Vl !== null || _ === void 0) return;
      const {
          suggestion: Sh
        } = qw,
        v0 = (Vn.pluginsCache.get()?.allMarketplacePlugins ?? []).find(vm => vm.id === Sh.pluginId);
      if (!v0) return;
      const Aa = XMe(v0);
      Jn.trackEvent("marketplace.plugin_nudge_clicked", {
        pluginName: Aa.name,
        pluginId: String(Aa.id),
        source: "cloud_agent_forced"
      }), qw.noteAccepted(), eo({
        agentId: _.header.id,
        pluginId: Sh.pluginId
      }), Ms({
        agentId: _.header.id,
        suggestion: Sh,
        installedAt: null
      }), we(Aa).then(vm => {
        if (vm) {
          Ms(ng => ng !== null && ng.agentId === _.header.id ? {
            ...ng,
            installedAt: Date.now()
          } : ng);
          return;
        }
        Ms(ng => ng !== null && ng.agentId === _.header.id ? null : ng), qw.noteInstallFailed(), eo(ng => ng !== null && ng.agentId === _.header.id && ng.pluginId === Sh.pluginId ? null : ng);
      });
    }, [_, Jn, qw, we, Vn, Vl]),
    jre = qw.kind === "add-plugin" ? BP(I$s, {
      className: "glass-1ypdohk",
      keyboardHint: void 0,
      loading: JU,
      onClick: Eue,
      suggestion: qw.suggestion
    }) : qw.kind === "publish" ? BP(D6T, {
      model: qw
    }) : JU && qw.kind === "hidden" ? BP(I$s, {
      className: "glass-1ypdohk",
      keyboardHint: void 0,
      loading: !0,
      onClick: Eue,
      suggestion: Vl.suggestion
    }) : null,
    Iue = (qw.kind === "add-plugin" || qw.kind === "publish" || JU && qw.kind === "hidden") && !fr,
    e4 = e9T(mc, {
      newProject: {
        createRepo: {
          id: "create-repo",
          content: null,
          trayAnchorId: U5.descriptor.id,
          visible: rSe
        },
        connectVercel: {
          id: "connect-vercel",
          content: jre,
          visible: Iue
        },
        appsPublish: {
          ...K2.pill,
          visible: K2.pill.visible && !fr
        },
        appsPublishHoldsSlot: K2.holdsPublishSlot && !fr,
        hidesGitPills: U5.hidesGitPills
      },
      pills: [...a.leadingPills, tm, Df, wd, {
        id: "cloud-setup-cta",
        content: mt ? u3c(c3c, {
          children: [BP(Zz_, {
            notifyShown: mt.notifyShown,
            surface: "composer_pill"
          }), BP(w$s, {
            "aria-label": "Cloud agent environment setup",
            content: BP(dWi, {
              actionDisabled: mt.tooltipActionDisabled,
              actionLabel: mt.tooltipActionLabel,
              body: mt.tooltipBody,
              onAction: () => mt.onClickSetup("composer_pill"),
              title: mt.tooltipTitle
            }),
            placement: "top-start",
            children: BP(qF, {
              disabled: mt.tooltipActionDisabled,
              icon: "agent",
              loading: mt.isStarting,
              onClick: () => mt.onClickSetup("composer_pill"),
              replaceIconWhenLoading: !0,
              children: mt.label
            })
          })]
        }) : null,
        visible: bt
      }, {
        id: "steer-from-phone",
        content: sSe,
        visible: Hfe.visible
      }, ..._o.map(Sh => ({
        id: `pinned-skill-${Sh.id}`,
        content: BP(TG_, {
          onDispatch: cp,
          onOpenFile: cr,
          onUnpin: Ag,
          skill: Sh
        }),
        visible: !fr
      })), {
        id: "plugin-nudge",
        content: sE,
        visible: fm && !fr
      }]
    }),
    $re = m8C({
      hostPills: a.leadingPills,
      pills: e4,
      projectPillsEnabled: s
    }),
    Vee = S3.activeTray,
    xue = Qd.available ? $re.map(Sh => Sh.id === "design-mode" ? {
      ...Sh,
      visible: !1
    } : Sh) : $re,
    Hre = RL(() => {
      const Sh = w9.id,
        v0 = !S3.isShown(Sh);
      S3.toggle(Sh) && v0 && Jn.trackEvent("context_usage.tray_opened", {
        viewMode: "glass"
      });
    }, [Jn, w9.id, S3]),
    Wre = RL(() => {
      S3.toggle(G$s);
    }, [S3]),
    NK = S3.isShown("questionnaire"),
    IQ = S3.isShown("queue");
  xo !== IQ && va(IQ);
  const ej = IQ && yf && Ml !== void 0,
    Gre = d8C(Vee?.id ?? null),
    Aue = h8C(Vee?.id ?? null),
    Rue = u$(() => Aue ? ($e(), aDc(Y0(), "last")) : Gre.up ? ($e(), sd()) : !1),
    xQ = u$(() => Aue ? ($e(), aDc(Y0(), "first")) : Gre.down ? ($e(), hh()) : !1),
    Wfe = S3.handleEscape,
    C9 = mV_({
      activeTray: Vee,
      externalRows: Ea
    }),
    Pue = Sh => o3c(C9, Sh, {
      confirm: {
        isLoading: me || fe,
        onCancel: De,
        onConfirm: () => void Re()
      },
      installed: {
        onDismiss: () => X(null),
        onPrimary: Zg
      },
      onPluginNudge: Tm
    }),
    AQ = {
      agentWorkspace: g,
      topActionableTrayId: C9,
      hasLatestPlan: pS,
      agentReference: _,
      handlePluginTrayPrimaryActionRequested: () => Pue("primary"),
      pluginTrayPrimaryActionEnabled: yHs(C9, "primary", {
        installedHasPrimary: !0
      }),
      handlePluginTrayCancelRequested: () => Pue("cancel"),
      pluginTrayCancelActionEnabled: yHs(C9, "cancel", {
        installedHasPrimary: !0
      }),
      hasKeyboardFocusedQueueRow: ej,
      shellToolState: l1,
      editActiveQueueRow: GC,
      sendActiveQueueRow: TT,
      removeActiveQueueRow: TI,
      setQueueRowFocusedContextRef: Rf,
      focusPreviousQueueRow: p0,
      focusNextQueueRow: CI,
      exitQueueRowFocus: fx
    },
    IH = BP(CH_, {
      value: C9,
      children: BP(X4T, {
        focusPromptInput: Le,
        followupPills: xue,
        followupTrayDescriptors: TQ,
        scrollToBottomButton: ee && {
          onClick: ee.scroll,
          visible: ee.visible
        },
        suppressPills: $fe,
        onVoiceCallBarExitComplete: Em.onExitComplete,
        trayController: S3,
        voiceCallBar: fc
      })
    });
  return u3c(c3c, {
    children: [Jd, K2.dialog, l({
      activeTrayId: Vee?.id ?? null,
      blockingTrayActive: S3.slot.blocker !== null,
      branchMismatchMoveToCloudController: ac,
      contextTrayExpanded: S3.isShown(w9.id),
      followupHeaderContent: IH,
      hasNestedComposerInput: NK && !_3,
      handleContextTrayToggle: Hre,
      handleFollowupEditorTextChange: Je,
      handleFollowupPromptSubmit: ns,
      handleManagedTrayEscape: Wfe,
      handlePromptArrowDown: xQ,
      handlePromptArrowUp: Rue,
      handleUsageCardOpen: Wre,
      hasActiveHardBlockLimitHitBubble: ga.visible && ga.isHardBlockLimitHitBubble,
      panelKeyboardBridgeState: AQ,
      pendingQuestionnaireState: ar,
      usageCardExpanded: S3.isShown(G$s),
      voiceCallBarActive: Em.inFlow
    })]
  });
}