function Q3c({
  agentReference: t,
  composerMaxWidthPx: e,
  editorPanelFocusedRef: n,
  isActiveSurface: i,
  isUnreadSurfaceVisible: r,
  allowInputWhenInactive: s = !1,
  onHandleChange: o,
  agentWorkspace: a,
  editorPanelWorkspace: l,
  conversationSidecar: c,
  focusOnTypeScopeRef: u,
  targetWindow: d,
  followupSource: h = "prompt_bar",
  onDidSendFollowupUserMessage: p,
  onInitialVisibleContentReady: f,
  showUsageStatusBar: g = !1,
  focusPromptOnActivate: _ = !1,
  focusPromptOnActiveMount: b = !1,
  onPromptFocusSettled: y,
  focusPromptOnMount: S = !1,
  onSelectAgent: k,
  onNewAgentWithContent: w,
  selectedAgent: T,
  selectedAgentId: I,
  scrollRestoreStore: A,
  projectRootAgentId: P,
  projectThreadEnvironmentPicker: M = !1,
  streamUiTelemetryHost: N = "agent_panel",
  paneRoot: O
}) {
  const U = VY_(ttn),
    j = i && !U,
    $ = O !== void 0,
    {
      workspace: H
    } = ox(),
    W = a ?? H,
    z = _7("glassShowChatStatusBar") ?? !1,
    K = Qe(el),
    G = Qe(Lc),
    Y = Qe(oa),
    Q = Qe(Zr),
    X = Qe(vee),
    ee = r2c(),
    te = ZDe(),
    ie = Qe(Kce),
    re = uDt(),
    {
      billingStatus: se
    } = re,
    oe = H9_(),
    le = W9_(),
    ce = JS(),
    ae = WM(ce, Oi => Oi.editorPanelFullscreen),
    de = pre(),
    ue = WM(ce, Oi => de && Oi.editorPanelVisible),
    pe = Np(W, dh),
    me = oIT(l),
    fe = !le && re.layout === "tab" && ae === !0,
    be = pH(() => {}, []),
    [ge] = w1e(xJt),
    _e = A ?? ge,
    Ee = T ?? g2c(t),
    ye = I ?? t.header.id,
    {
      displayedConversationAgentReference: Te,
      followupAgentId: Ce,
      followupTargetAgentReference: De,
      isFollowupCapabilityDisabled: Re,
      isFollowupInputDisabled: Me,
      isFollowupTargetUnavailable: Fe,
      isProjectAgent: we,
      isSubagentFollowupUnavailable: $e,
      isViewingSubagent: Le
    } = i8i({
      activeEmptyStateDraft: t,
      agentReference: t,
      agentRepositoryService: Y,
      exposeSubagentFollowupGate: !0,
      paneRoot: O
    }),
    qe = ZJv(t.header.id, De.header.id),
    Ue = !Fe,
    Pe = P ?? (we ? t.header.id : void 0),
    Oe = dFn(De.header),
    Je = te && (Pe !== void 0 || Oe),
    it = LKT({
      showUsageStatusBar: g,
      chatStatusBarEnabled: z
    }),
    rt = iPt(t.header),
    Ke = te && rt && !Le,
    nt = _l("cloud_team_projects"),
    ze = Ke ? "temporary" : void 0,
    ct = s6(De, Oc.Composer),
    ht = $y(ct ?? W, XS),
    xe = xUv({
      backgroundComposerService: ht,
      projectBcId: t.header.id,
      teamProjectsEnabled: nt,
      isProjectRoot: rt,
      isOwnedByDifferentTeamMember: t.header.isOwnedByDifferentTeamMember,
      isViewingSubagent: Le
    }),
    lt = xe === "join",
    He = fZw({
      readOnlyForViewer: Gm(De.header.readOnlyForViewer) === !0,
      joinCardState: xe
    }),
    Ne = xe !== "composer" || He,
    tt = zl(t.composerDataHandle, Oi => rKT({
      agentSource: t.header.source,
      conversationStarted: Oi !== void 0 && hOi(Oi.data),
      hasCloudProjectWorkerDraft: Oi?.data.cloudProjectWorkerDraft !== void 0
    })),
    ot = iPt(De.header),
    gt = te && ot,
    pt = !ot || te,
    mt = nWs(() => ({
      parentIsSideChat: y1(t.header),
      parentSource: t.header.source,
      hasTabPersistenceService: pe !== void 0
    }), [t.header, pe]),
    bt = fe && EB_(mt),
    It = !Le && (le || bt) ? De.header.id : void 0,
    Et = It !== void 0 ? ct : void 0,
    Tt = pH((Oi, or) => {
      if (oe) {
        const Ea = or?.forceSplit === !0 ? "permanent" : ze,
          xo = !X.getOpenSubagentIds(t.header.id).includes(Oi);
        if (Ea !== "temporary" && n6s({
          glassProjectsEnabled: te,
          isProjectAgent: we,
          openStateService: X,
          parentAgentId: t.header.id,
          subagentId: Oi
        }), oe.expandSubagentPreviewToChat({
          agentId: Oi,
          parentAgentReference: t,
          forceSplit: or?.forceSplit,
          permanence: Ea
        }), te && we) {
          const va = Y.getAgentHeader(Oi);
          Q.trackEvent("glass.projects.thread_opened", {
            projectId: t.header.id,
            threadId: Oi,
            source: "tray",
            threadKind: va !== void 0 && y1(va) ? "fork" : "plain",
            childEnvironment: _dt({
              agentId: Oi,
              header: va
            }),
            surface: $ ? "panel_panes" : "fullscreen_strip",
            forcedSplit: or?.forceSplit === !0,
            firstOpen: xo
          });
        }
        return;
      }
      if (!bt || pe === void 0) return;
      n6s({
        glassProjectsEnabled: te,
        isProjectAgent: we,
        openStateService: X,
        parentAgentId: t.header.id,
        subagentId: Oi
      });
      const ns = Y.getAgentHeader(Oi);
      pe.openSubagentTab({
        agentId: Oi,
        ownerAgentId: t.header.id,
        label: ns?.name.value
      });
    }, [t, Y, Q, bt, te, $, we, oe, ze, X, pe]),
    Gt = F2c({
      trayWorkspace: W,
      agentReference: t,
      parentAgentId: It,
      allowExpandWithoutRows: Ke && It === t.header.id,
      dismissalStorageWorkspace: Et,
      doneSectionEnabled: pt,
      projectRecentsEnabled: gt,
      followupAgentId: Ce,
      isViewingSubagent: Le,
      onSelectAgent: oe?.selectAgent ?? be,
      onExpandPreviewToChat: oe || bt ? Tt : void 0,
      openSubagentsInChatDirectly: oe?.openSubagentsInChatDirectly === !0 || bt,
      directOpenPanesRootAgentId: Ke && oe !== void 0 ? t.header.id : O?.isProject === !1 ? O.agentId : void 0,
      commandBridgeEnabled: j && (le || bt),
      questionnaireTrayMounted: Ue
    }),
    jt = Gt.previewOpen,
    [Ft] = w1e(() => new aa(void 0)),
    Wt = zu(Ft),
    nn = Xin(null),
    tn = d ?? Ut,
    gn = pH(() => {
      const Oi = u?.current ?? nn.current;
      return Dlc({
        kind: "surface",
        windowHasFocus: tn.document.hasFocus(),
        focusWithinTarget: Oi?.contains(tn.document.activeElement) === !0
      });
    }, [tn, u]),
    Tn = Xin(0),
    In = Xin(bXv),
    en = Xin(null),
    wn = Xin(null),
    [fn, xn] = w1e(null),
    di = pH(Oi => {
      wn.current = Oi, xn(Oi);
    }, []),
    Vn = SxT(t.header.id),
    [Ti, hi] = w1e(0),
    [Ai, Ci] = w1e(0),
    [un, Ln] = w1e(0),
    [Jn, Pi] = w1e(WXv),
    [Mi, $n] = w1e(0),
    [Nn, Gn] = w1e(!0),
    [Ei, Pn] = w1e(!1),
    An = Te?.header.id,
    [zn, kn] = w1e(An);
  zn !== An && (kn(An), Gn(!0), Pn(!1));
  const Di = we && An === t.header.id,
    on = yb(c7l, Te !== void 0 && !Di),
    Xt = !Di && !on,
    vn = PIT({
      displayedConversationId: An,
      isProjectParentTranscript: Di,
      glassProjectsEnabled: te
    }),
    Rn = vxT({
      agentReference: Te ?? t,
      anchorKind: !U && (r ?? j) ? vn : void 0,
      composerHandleReactive: Ft,
      isScrolledToBottom: Nn
    }),
    Bn = nNs(Te === void 0, KY_),
    [Hi, vi] = w1e(null),
    [nr, $i] = w1e(null),
    mi = Xin(() => {}),
    _r = pH(({
      sourceAgentId: Oi,
      target: or,
      message: ns,
      submitOptions: Ea,
      ignoreWorktreeDetachFailure: xo,
      skipSourceUncommittedChangesPrompt: va,
      entrypoint: Ml,
      promoteMirrorBcId: sd
    }) => {
      mi.current();
      const hh = Xuc({
        sourceAgentId: Oi,
        target: or,
        message: ns,
        submitOptions: Ea,
        ignoreWorktreeDetachFailure: xo,
        skipSourceUncommittedChangesPrompt: va,
        entrypoint: Ml,
        promoteMirrorBcId: sd,
        glassAgentMigrationService: ie
      });
      return $i(hh), hh;
    }, [ie]),
    rs = pH(async ({
      sourceAgentId: Oi,
      target: or,
      message: ns,
      submitOptions: Ea,
      entrypoint: xo,
      pillKind: va,
      promoteMirrorBcId: Ml
    }) => {
      const sd = Ml ?? (va === "remote-control" ? oMr(Oi) : void 0),
        hh = _r({
          sourceAgentId: Oi,
          target: or,
          message: ns,
          submitOptions: Ea,
          entrypoint: xo,
          promoteMirrorBcId: sd
        });
      await hzv(hh);
    }, [_r]);
  _2c(De.header.id, () => {
    $i(null), vi(null);
  });
  const As = pH(Oi => {
      vi(null), h6l(se);
      const or = Oi ?? (De.header.subagentParentId === t.header.id ? De.header.id : void 0);
      or !== void 0 && n6s({
        glassProjectsEnabled: te,
        isProjectAgent: we,
        openStateService: X,
        parentAgentId: t.header.id,
        subagentId: or
      });
      const ns = Oi === void 0 ? De.header : Y.getAgentHeader(Oi),
        Ea = ns?.subagentParentId,
        xo = Ea === void 0 ? void 0 : Y.getAgentHeader(Ea);
      if (ns !== void 0 && xo !== void 0 && jf(xo)) {
        const va = ns.conversationState.value?.turns.length;
        Q.trackEvent("glass.projects.thread_message_sent", {
          projectId: xo.id,
          threadId: ns.id,
          ...(va !== void 0 ? {
            observedTurnCount: va
          } : {}),
          threadKind: y1(ns) ? "fork" : "plain",
          childEnvironment: _dt({
            agentId: ns.id,
            header: ns
          }),
          surface: $ ? "panel_panes" : "fullscreen_strip",
          ...me(xo.id)
        });
      } else if (ns !== void 0 && jf(ns)) {
        const va = ns.conversationState.value?.turns.length;
        Q.trackEvent("glass.projects.thread_message_sent", {
          projectId: ns.id,
          threadId: ns.id,
          ...(va !== void 0 ? {
            observedTurnCount: va
          } : {}),
          threadKind: "parent",
          childEnvironment: _dt({
            agentId: ns.id,
            header: ns
          }),
          surface: $ ? "panel_panes" : "fullscreen_strip",
          ...me(ns.id)
        });
      }
      p?.();
    }, [t.header.id, Y, Q, se, De.header, te, we, $, p, X, me]),
    Wr = S === !1,
    {
      promptInputRef: Ji,
      handleEditorReady: gs,
      createSideChat: zs,
      slashCommands: Jr,
      mentionItems: mo,
      resolvePastChatFirstPrompt: ml,
      isMentionItemsLoading: Pa,
      handleMentionQueryChange: Or,
      voiceState: go,
      skillsItems: $s,
      mcpServers: ha,
      primarySubmitAction: Jo,
      computeTargetPill: Ol,
      isPendingComputeTargetCloud: Zs,
      applySelectionSideEffects: io,
      applySkillSelectionSideEffects: Yo,
      toggleMCPServer: nc,
      connectMCPServer: wo,
      runMCPServerAttentionAction: bl,
      images: hl,
      videos: Fi,
      includeDocumentAttachments: Kn,
      includeVideoAttachments: dr,
      handleImageDrop: Gr,
      handleImageSelect: es,
      handleImageRemove: Si,
      handleSaveImageDrawing: Bs,
      handleVideoRemove: Cr,
      plusMenuFilePickerMode: Hr,
      isCloudAgent: Us,
      registerCloudDocumentFile: _o,
      clearCloudDocumentFiles: Li,
      handleSubmit: cr,
      handleStop: ar,
      handleSkillSelected: Ki,
      handleQueueItemEdit: _s,
      handleQueueItemSubmit: Hs,
      inputEditSession: Is,
      editingQueueItemId: Ls,
      handleGoalEdit: xa,
      handleCancelInputEdit: pa,
      submitFollowupWithoutClearingPrompt: yl,
      triggerSubmit: fr,
      designAnnotationsSendable: Qa,
      clearComputeTargetPill: mc,
      clearImages: Fc,
      stopVoice: ac,
      flushDraft: Bu,
      discardPendingDraft: Qd
    } = GOs({
      agentReference: De,
      projectRootAgentId: Pe,
      workspace: H,
      agentWorkspace: ct ?? W,
      gitActionWorkspace: ct,
      followupSource: h,
      focusOnEditorReady: Wr,
      onDidSendFollowupUserMessage: As,
      onPendingComputeTargetMigrationSubmit: rs,
      submissionDisabled: Me || qe || Ne,
      subagentPreview: Gt.followupPreview
    });
  ujs(De.header.id, fr, {
    ready: Qa
  }), tWs(() => {
    mi.current = mc;
  }, [mc]);
  const {
      promptSelection: dd,
      handleQueueEditCancel: wd
    } = tPc({
      promptInputRef: Ji,
      handleSkillSelected: Ki,
      isEditingInput: Is !== void 0,
      cancelInputEdit: pa
    }),
    Zd = pH(() => {
      if (!w) return;
      const Oi = Ji.current?.getSubmitData(),
        or = Oi?.text ?? "",
        ns = Oi?.richText,
        Ea = hl.map(sd => sd.file),
        xo = Fi?.map(sd => sd.attachment) ?? [];
      Fc(), Ji.current?.clear();
      const va = De.composerDataHandle,
        Ml = va.data.context;
      (Ml?.selectedImages?.length || Ml?.selectedVideos?.length) && va.setData("context", {
        ...Ml,
        selectedImages: [],
        selectedVideos: []
      }), w({
        text: or,
        richText: ns,
        images: Ea,
        videos: xo
      });
    }, [Fc, De, hl, w, Ji, Fi]),
    $h = pH(async () => {
      if (!k || !e7n(De.header)) return;
      const Oi = De.header.id,
        or = Ji.current?.getSubmitData(),
        ns = or?.text ?? "",
        Ea = or?.richText,
        xo = hl.map(Qp => Qp.file),
        va = [...Li(or?.mentions ?? []).values()];
      Fc(), Ji.current?.clear();
      let Ml;
      try {
        Ml = await Y.duplicateAgent(Oi);
      } catch (Qp) {
        const $f = Bkl(Qp);
        if ($f !== void 0) {
          k($f);
          return;
        }
        if (Ra(Qp)) return;
        G.error("AgentSurface: failed to fork agent from /fork slash command", Qp), K.error("Failed to fork agent. Please try again.");
        return;
      }
      const sd = ns.trim().length > 0 || Ea?.trim() || xo.length > 0 || va.length > 0,
        hh = {
          richText: Ea,
          images: xo.length > 0 ? xo : void 0,
          documents: va.length > 0 ? va : void 0
        };
      try {
        k(Ml.header.id), sd && (await Ml.submitMessage(ns, hh));
      } catch (Qp) {
        G.error("AgentSurface: failed to submit after /fork slash command", Qp);
      }
      Ml.dispose();
    }, [Y, Li, Fc, De, hl, G, K, k, Ji]),
    eo = nWs(() => !k || !e7n(De.header) ? [] : [{
      id: "glass-action-fork",
      name: "fork",
      description: "Fork this chat",
      tooltip: "Fork this chat and submit the current prompt",
      type: "action",
      sectionTitle: "Actions",
      leadingIcon: "split",
      onAction: () => {
        $h();
      }
    }], [De, $h, k]),
    Vl = nWs(() => w ? [{
      id: "glass-action-new",
      name: "new",
      description: "Reset this pane to a new agent",
      tooltip: "Reset this pane to a new agent. In a tileset, replaces the current tile with a blank draft instead of leaving the tileset.",
      type: "action",
      sectionTitle: "Actions",
      leadingIcon: "plus",
      onAction: Zd
    }] : [], [Zd, w]),
    Ms = [...Jr, ...eo, ...Vl],
    da = pH(Oi => {
      XBn(K, Oi);
    }, [K]),
    {
      handleFileDrop: fl,
      handleCloudFileSelect: ya
    } = ejs(Ji, {
      includeConversionImageAttachments: Hr === "attachments",
      includeDocumentAttachments: Kn,
      includeVideoAttachments: dr,
      cloudAgentMode: Us,
      onNonImageAttachmentRejected: da,
      onCloudFolderTruncated: Oi => JUs(K, Oi),
      fileTreeWorkspace: W,
      agentId: De.header.id,
      registerCloudDocumentFile: _o,
      onCloudImageFilesSelected: Gr
    }),
    yc = Ce,
    jd = o2c({
      agentReference: De,
      onQueueItemEditRequested: _s,
      createSideChat: zs
    }),
    Jd = Pme(dW) === "steer",
    Hd = pH(() => {
      const Oi = wn.current;
      if (!yDe(Oi)) return;
      const or = Oi?.offsetHeight ?? 0;
      Ci(xo => xo === or ? xo : or);
      const ns = Oi ? $Xv(Oi) : null;
      if (Oi && ns) {
        const xo = Oi.querySelector(".ui-prompt-input"),
          va = xo && Number.parseFloat(getComputedStyle(xo).getPropertyValue("--prompt-input-section-gap")) || 0,
          Ml = Oi.getBoundingClientRect().top,
          sd = ffC([...Oi.querySelectorAll("[data-followup-anchored-tray-slot]")].map($f => {
            const $b = $f.getBoundingClientRect();
            return {
              hidden: $f.hidden !== !1,
              displaced: $f.dataset.followupDisplaced !== void 0,
              height: $b.height,
              bottom: $b.bottom
            };
          })),
          hh = mfC({
            followupTop: Ml,
            promptGap: va,
            tileTop: ns.getBoundingClientRect().top,
            anchorBottom: sd
          }),
          Qp = MKT(Oi);
        Pi($f => $f === hh ? $f : hh), $n($f => $f === Qp ? $f : Qp);
      }
      const Ea = pfC({
        inputHeight: In.current.inputHeight,
        postPromptSiblingsHeight: en.current?.offsetHeight ?? 0
      });
      Ea !== Tn.current && (Tn.current = Ea, hi(Ea));
    }, []),
    fm = pH(Oi => {
      In.current = Oi, Ln(Oi.headerCoverHeight), Hd();
    }, [Hd]),
    [xf, C_] = w1e(!1),
    bo = Xin(null);
  tWs(() => () => {
    bo.current?.disconnect(), bo.current = null;
  }, []);
  const cp = pH((Oi, or) => {
      bo.current ??= new ResizeObserver(() => Hd());
      const ns = bo.current,
        Ea = Oi.current;
      Ea && Ea !== or && ns.unobserve(Ea), Oi.current = or, or && or !== Ea && ns.observe(or), Hd();
    }, [Hd]),
    Ag = pH(Oi => {
      cp(en, Oi);
    }, [cp]);
  c2c(Ft, () => Hd(), [Hd]), c2c(Ft, (Oi, or) => {
    j && (o(Oi), or.add(On(() => o(null))));
  }, [j, o]);
  const jv = pH((Oi, or) => {
    Gn(Oi), Pn(or);
  }, []);
  tWs(() => {
    if (An !== void 0) return kB_(An, Nn), () => {
      kB_(An, void 0);
    };
  }, [An, Nn]);
  const _g = !Le && Ei && !Nn,
    Zg = nWs(() => ({
      visible: _g,
      scroll: () => {
        Ft.value?.scrollToBottom(), Ji.current?.focus();
      }
    }), [Ft, _g, Ji]),
    ga = ixT({
      measuredOverlayHeight: Ti,
      clearancePx: QY_
    }),
    th = rxT({
      headerCoverHeight: un,
      tailGapPx: ga - Ai
    }),
    Hh = wKT({
      isActiveSurface: j,
      focusPromptOnActivate: _,
      activateOnMount: b,
      isCovered: U,
      canFocusPrompt: !$e,
      promptInputRef: Ji,
      onPromptFocusSettled: y
    }),
    lb = pH(Oi => {
      gs(Oi), Hh();
    }, [gs, Hh]),
    s1 = IKT({
      focusPromptOnMount: S,
      promptInputRef: Ji,
      onEditorReady: lb
    }),
    yv = pH((Oi, or) => {
      if (Ne) return;
      const ns = i5i(yc),
        Ea = ns?.handleImageDrop ?? Gr,
        xo = Hr === "attachments" ? ns?.handleAttachmentDrop ?? Ea : Ea,
        va = ns ? () => ns.handleFileDrop(or.nativeEvent) : () => void fl(or),
        Ml = Hr === "attachments" ? Oi.filter(sd => uOn(sd, void 0, {
          includeDocumentAttachments: Kn,
          includeVideoAttachments: dr
        })) : Oi.filter(sd => Hut(sd));
      Ml.length > 0 && xo(Ml), va();
    }, [yc, fl, Gr, Kn, dr, Hr, Ne]),
    $v = pH(() => (Bu(), UB(De.composerDataHandle)?.text ?? ""), [Bu, De]),
    qy = pH(() => {
      Qd();
      const Oi = De.composerDataHandle;
      UB(Oi) !== void 0 && Am(() => {
        Oi.setData("text", ""), Oi.setData("richText", "");
      });
    }, [Qd, De]),
    V1 = pH(() => {
      i5i(yc) || Ji.current?.focus();
    }, [yc, Ji]),
    {
      isDragging: fy,
      containerProps: pS
    } = sB_(yv, V1),
    o1 = pS.ref,
    Af = _l("cloud_agent_side_chats");
  Gm(De.header.isProject);
  const Cb = zl(De.composerDataHandle, Oi => DNn({
      header: De.header,
      conversationData: Oi.data,
      cloudSideChatsEnabled: Af,
      getAgentHeader: or => Y.getAgentHeader(or),
      projectRootAgentId: Pe
    })),
    {
      surfaceRef: C1,
      selectionActions: m_
    } = gKT({
      agentReference: De,
      agentWorkspace: W,
      sideChatAvailable: Cb,
      onCreateSideChat: zs
    }),
    Qm = pH(Oi => {
      nn.current = Oi, o1(Oi), C1(Oi);
    }, [C1, o1]),
    Qf = fy && i5i(yc) === void 0,
    bf = usc;
  tWs(() => {
    i5i(yc)?.setIsDragging(fy);
  }, [yc, fy]);
  const pg = jt ? "Send follow-up with subagent" : De.header.source === "claude-code" ? "Continue chatting in Cursor" : Jd && jd.canSteer ? "Steer without interrupting" : lPc,
    rf = pH(() => i5i(yc) ? null : AB_(Ji), [yc, Ji]);
  RKT(() => {
    const Oi = fn;
    if (!Oi) return;
    bo.current ??= new ResizeObserver(() => Hd());
    const or = bo.current,
      ns = $Xv(Oi);
    return or.observe(Oi), ns && or.observe(ns), Hd(), () => {
      or.unobserve(Oi), ns && or.unobserve(ns);
    };
  }, [fn, Hd]);
  const Ed = Te === void 0 ? "loading" : "agent",
    zm = zl((Te ?? t).composerDataHandle, Oi => Oi.data.conversationLoadError !== void 0 && Oi.data.fullConversationHeadersOnly.length === 0),
    {
      compactHidden: Rg,
      sidecarLayout: Tb
    } = VY_(n$s),
    B_ = Rg ? void 0 : c,
    $c = {
      "--agent-panel-followup-sidecar-track-width": `${B_ === void 0 || ue ? 0 : Tb.hostWidthPx}px`
    },
    tm = {
      ...$c,
      maxWidth: "calc(var(--agent-panel-followup-main-width) + var(--agent-panel-followup-sidecar-track-width))",
      width: "100%",
      margin: "0 auto",
      boxSizing: "border-box",
      "--agent-panel-followup-main-width": `${e}px`,
      [HXv]: `${Jn}px`,
      [zhc]: `${gfC({
        availableHeight: Jn,
        frameHeight: Mi,
        listCap: Khc
      })}px`
    },
    Ld = zl(De.composerDataHandle, Oi => Oi?.data.localWorktreeSetupState ?? null),
    Df = Ed === "agent" && Ld?.status === "failed",
    gm = Re || Df,
    Nf = eGT({
      isActiveSurface: j,
      allowInputWhenInactive: s,
      followupLocked: gm
    }),
    a1 = Df ? "Worktree setup failed" : XY_,
    Er = ({
      branchMismatchMoveToCloudController: Oi,
      contextTrayExpanded: or,
      onContextTrayToggle: ns,
      onUsageCardOpen: Ea,
      usageCardExpanded: xo
    }) => X3c(NKT, {
      locked: gm,
      nodeRef: Ag,
      children: [it.showComposerUsageStatusBar ? mq(zzT, {
        collapsed: !Nn,
        onUsageCardOpen: Ea,
        workspace: H
      }) : null, it.showChatStatusBar ? mq(uY_, {
        agentHeader: De.header,
        agentReference: De,
        backgroundComposerData: De.backgroundComposerData,
        branchMismatchMoveToCloudController: Oi,
        capabilities: M && tt ? YY_ : sPt,
        compact: xf,
        composerDataHandle: De.composerDataHandle,
        contextTrayExpanded: or,
        followupMigrationStatus: nr,
        onContextTrayToggle: ns,
        onEnvironmentMigrationRequest: rs,
        onUsageCardOpen: Ea,
        projectRootAgentId: Pe,
        usageCardExpanded: xo
      }) : null]
    }),
    Go = Is && g3n(Is),
    Wi = {
      target: {
        contextUsageCanvasWorkspace: ct ?? W,
        agentWorkspace: ct,
        agentReference: De,
        selectedAgent: Ee,
        selectedAgentId: ye,
        followupAgentId: Ce,
        followupTargetAgentReference: De,
        isViewingSubagent: Le
      },
      followup: {
        promptInputRef: Ji,
        mentionItems: mo,
        isMentionItemsLoading: Pa,
        handleMentionQueryChange: Or,
        skillsItems: $s,
        isPendingComputeTargetCloud: Zs,
        applySkillSelectionSideEffects: Yo,
        images: hl,
        handleSubmit: cr,
        handleQueueItemSubmit: Hs,
        editingQueueItemId: Ls,
        triggerSubmit: fr,
        submitWithoutClearingPrompt: yl,
        clearImages: Fc,
        stopVoice: ac,
        videos: Fi
      },
      queueState: jd,
      promptSelection: dd,
      followupPostInstallPlugin: Hi,
      setFollowupPostInstallPlugin: vi,
      scrollToBottom: Zg,
      handleQueueEditCancel: wd,
      startExternalMigration: _r
    },
    Dn = {
      baseProps: {
        agentReference: De,
        applySelectionSideEffects: io,
        autoFocus: Wr,
        editorPanelFocusedRef: n,
        isDragging: Qf,
        isEditing: Is !== void 0,
        editPillLabel: Go?.pillLabel,
        editPillTitle: Go?.pillTitle,
        isMentionItemsLoading: Pa,
        mcpServers: ha,
        mentionItems: mo,
        onAttachmentSelect: Hr === "attachments" ? es : void 0,
        onCloudFileSelect: Hr === "cloud-files" ? ya : void 0,
        onConnectMCPServer: wo,
        onRunMCPServerAttentionAction: bl,
        onDrop: fl,
        onEditCancel: wd,
        onEscape: Is ? wd : void 0,
        onLayoutChange: fm,
        onCompactModeChipLabelsHiddenChange: C_,
        onImageDrop: Gr,
        onImageRemove: Si,
        onSaveImageDrawing: Bs,
        onImageSelect: Hr === "image" ? es : void 0,
        onCreateSideChat: Cb ? (Oi, or) => {
          zs(Oi, {
            creationMethod: or
          });
        } : void 0,
        onMentionQueryChange: Or,
        onSkillSelected: dd.handleSkillSelectedWithRecencyRefresh,
        onToggleMCPServer: nc,
        plusMenuFilePickerMode: Hr,
        includeDocumentAttachments: Kn,
        includeVideoAttachments: dr,
        primarySubmitAction: Jo,
        promptInputRef: Ji,
        resolvePastChatFirstPrompt: ml,
        skillsItems: $s,
        slashMenuPlacement: "top-start",
        targetPill: Ol,
        focusOnTypeScopeRef: u,
        targetWindow: d,
        variant: "compact",
        voiceState: go,
        allowEmptyAttachmentSubmit: Zs ? !1 : void 0,
        submitOverride: qe ? ZY_ : void 0
      },
      container: {
        ref: di,
        scrolledToBottom: Nn,
        style: tm
      },
      mode: Ed,
      access: {
        ...Nf,
        isReadOnly: Nf.isReadOnly || ee
      },
      enableFocusOnType: j || u !== void 0,
      followupLocked: gm,
      isPolledLimitHitHardBlock: ee,
      lockedPlaceholder: a1,
      placeholder: pg,
      pendingQuestionnairePlaceholderEnabled: !ee && !jt,
      preferProvidedPlaceholder: jt,
      onEditorReady: s1,
      onStop: ar,
      onVideoRemove: Cr,
      renderStatusArea: Er,
      slashCommands: Ms,
      statusReactive: De.header.status,
      videos: Fi
    };
  return mq(y2c, {
    controller: Gt,
    previewComposerMaxWidthPx: e,
    trayWorkspace: W,
    children: X3c("div", {
      className: pi("agent-panel-conversation-shell", Xt ? Fjs : rPc, "glass-3jl835 glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-2lwn1j glass-h8yej3 glass-493x5y glass-1n2onr6 glass-87ps6o glass-1winvzj"),
      "data-agent-panel-conversation-shell": "",
      "data-subagent-preview-open": jt ? "true" : void 0,
      ...pS,
      [SLn]: De.header.id,
      ref: Qm,
      children: [Wt ? mq(FNs, {
        findController: Wt.findController
      }) : null, mq(ZWT, {
        composerHandleReactive: Ft,
        enabled: j && !jt,
        priority: gn
      }), m_, mq(zHi.PanelPreviewBackdrop, {}), Te === void 0 ? Bn ? mq(iJ, {
        ariaLabel: "Loading chat",
        label: "Taking a little while..."
      }) : mq(iJ, {
        ariaLabel: "Loading chat"
      }) : mq("div", {
        ...{
          0: {
            className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-2lwn1j"
          },
          1: {
            className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-2lwn1j glass-yd83as glass-19991ni glass-9i6iqp glass-9lcvmn"
          }
        }[!!jt << 0],
        style: $c,
        children: zm ? mq(yp, {
          body: "Couldn't load this conversation. Send a follow-up or reload the window to try again."
        }) : mq(Y2c, {
          agentReference: Te ?? t,
          chatSwitchTraceAgentId: t.header.id,
          composerMaxWidthPx: e,
          contentPaddingPx: bf,
          enableStickyHumanMessages: Xt,
          projectHumanBubbleLane: on,
          firstUnreadBubbleId: Rn.firstUnreadBubbleId,
          floatingContent: X3c(PKT, {
            children: [mq(YIT, {
              agentReference: Te,
              isActiveSurface: j,
              targetWindow: d ?? Ut
            }), Rn.jumpPill !== void 0 ? mq(dKT, {
              count: Rn.jumpPill.count,
              direction: Rn.jumpPill.direction,
              onDismiss: Rn.jumpPill.dismiss,
              onJump: Rn.jumpPill.jump
            }) : null, M && tt ? mq(aKT, {
              bottomInsetPx: Ai,
              draftAgent: t,
              promptInputRef: Ji,
              tiledPanelFocused: j
            }) : null]
          }),
          getPaneDropForwardTarget: rf,
          headContent: te && we && !Le && Te.header.id === t.header.id ? mq(CVT, {
            agentReference: t
          }) : void 0,
          bottomOverscroll: th,
          composerHandleReactive: Ft,
          onInitialVisibleContentReady: f,
          releaseWorkspaceMaterializationOnReady: j,
          onScrolledToBottomChange: jv,
          overlayHeight: ga,
          remountKeyWorkspace: H,
          scrollRestoreStore: _e,
          sidecar: B_,
          streamUiTelemetryHost: N
        })
      }), Ue && lt ? mq(NVT, {
        agentReference: t,
        agentWorkspace: ct ?? W,
        containerRef: di,
        containerStyle: tm,
        onLayoutChange: fm,
        takeFollowupDraft: $v,
        clearFollowupDraft: qy
      }, t.header.id) : Ue && He ? mq(MVT, {
        sessionBcId: t.header.id,
        agentWorkspace: ct ?? W,
        containerRef: di,
        containerStyle: tm,
        onLayoutChange: fm
      }, t.header.id) : Ue ? mq(p2c, {
        value: Wi,
        children: mq(d3c, {
          editorPanelWorkspace: l,
          isActiveSurface: j,
          onGoalEditRequested: xa,
          projectPillsEnabled: Ke,
          projectRootAgentId: Pe,
          isProjectChat: Je,
          surface: yV_,
          children: Oi => mq(UPT, {
            chrome: Oi,
            enterFromEmpty: Vn,
            isActiveSurface: j,
            keyboardBridgeEnabled: j && le,
            promptInput: Dn
          })
        })
      }) : null]
    })
  });
}
var KY_,
  YY_,
  XY_,
  QY_,
  ZY_,
  Z3c = L({
    "agent-surface.react.js"() {
      "use strict";

      E(), Rt(), _i(), Ns(), mp(), bi(), ba(), Ve(), mI(), AJt(), Bie(), pJ(), nRt(), KTe(), O3n(), OYt(), ul(), Ug(), Ss(), zd(), Env(), qOs(), o6(), kDe(), vBi(), pu(), Tce(), yRt(), uee(), tjs(), s2c(), n5s(), F0(), oB_(), IL(), aIT(), a2c(), kd(), NHi(), Yn(), zf(), r6(), LNs(), C1e(), xce(), Cu(), xc(), a3(), bdt(), d1e(), wB_(), TB_(), Y2t(), ojs(), QBn(), RB_(), RR(), Fb(), JIT(), djs(), v2t(), sxT(), n7n(), AXe(), qXv(), v2c(), _xT(), kxT(), b2c(), r7n(), B2c(), ePc(), pFn(), r8i(), nPc(), X2c(), $7i(), jPT(), BNs(), zPc(), K2t(), h3c(), JWT(), K7e(), tGT(), L3c(), VzT(), AVT(), ANs(), OVT(), lKT(), H7i(), hKT(), _KT(), CKT(), xKT(), E5n(), KY_ = 3e3, YY_ = {
        ...sPt,
        environment: !1
      }, XY_ = "Follow-ups aren't available for this subagent", QY_ = 100, ZY_ = {
        type: "loading",
        tooltip: "Moving agent\u2026"
      };
    }
  });
import { c as OKT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as FKT, useState as BKT } from "./react-runtime/react/esm-index-production.js";
import { jsx as JY_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function eX_(t) {
  const e = OKT(20),
    {
      agentReference: n,
      agentWorkspace: i,
      layout: r,
      isActiveSurface: s,
      allowInputWhenInactive: o,
      focusOnTypeScopeRef: a,
      focusPromptOnMount: l,
      showUsageStatusBar: c,
      followupSource: u,
      streamUiTelemetryHost: d,
      targetWindow: h
    } = t,
    p = s === void 0 ? !1 : s,
    f = d4n(!0),
    g = FKT(!1),
    [_] = BKT(xJt);
  let b;
  e[0] !== n || e[1] !== i || e[2] !== r ? (b = {
    agentReference: n,
    chatWorkspace: i,
    layout: r
  }, e[0] = n, e[1] = i, e[2] = r, e[3] = b) : b = e[3];
  const y = t2c(b);
  let S;
  e[4] !== n || e[5] !== i || e[6] !== o || e[7] !== f || e[8] !== a || e[9] !== l || e[10] !== u || e[11] !== p || e[12] !== _ || e[13] !== c || e[14] !== d || e[15] !== h ? (S = JY_(Q3c, {
    agentReference: n,
    agentWorkspace: i,
    allowInputWhenInactive: o,
    composerMaxWidthPx: f,
    editorPanelFocusedRef: g,
    focusOnTypeScopeRef: a,
    focusPromptOnMount: l,
    followupSource: u,
    isActiveSurface: p,
    onHandleChange: tX_,
    scrollRestoreStore: _,
    showUsageStatusBar: c,
    streamUiTelemetryHost: d,
    targetWindow: h
  }), e[4] = n, e[5] = i, e[6] = o, e[7] = f, e[8] = a, e[9] = l, e[10] = u, e[11] = p, e[12] = _, e[13] = c, e[14] = d, e[15] = h, e[16] = S) : S = e[16];
  let k;
  return e[17] !== y || e[18] !== S ? (k = JY_(DHi, {
    value: y,
    children: S
  }), e[17] = y, e[18] = S, e[19] = k) : k = e[19], k;
}
var tX_,
  nX_ = L({
    "standalone-agent-chat-surface.react.js"() {
      "use strict";

      E(), AJt(), Ltn(), AXe(), n2c(), Z3c(), tX_ = t => {};
    }
  });
import { c as UKT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as jKT } from "./react-runtime/react/esm-index-production.js";
import { jsx as K7n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function $KT(t, e) {
  return pnn(t, e) ? t.closest("input, textarea, select, [contenteditable]") !== null : !1;
}
function iX_(t) {
  const e = UKT(19),
    {
      agentId: n,
      loadingLabel: i,
      errorMessage: r,
      focusPromptOnMount: s
    } = t,
    {
      workspace: o
    } = ox(),
    {
      groupId: a,
      isActive: l
    } = o$(),
    c = jKT(null),
    u = tq(n),
    d = u.kind === "ready" ? u.agentReference : void 0,
    h = s6(d, Oc.Composer);
  let p;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = T => {
    const I = c.current;
    T.button !== 0 || !I || $KT(T.target, T.currentTarget.ownerDocument) || I.contains(I.ownerDocument.activeElement) || I.focus({
      preventScroll: !0
    });
  }, e[0] = p) : p = e[0];
  const f = p;
  if (u.kind === "error") {
    let T;
    return e[1] !== r ? (T = K7n(yp, {
      body: r
    }), e[1] = r, e[2] = T) : T = e[2], T;
  }
  if (!d) {
    let T;
    return e[3] !== i ? (T = K7n("div", {
      className: "glass-78zum5 glass-dt5ytf glass-5yr21d glass-2lwn1j glass-euugli",
      children: K7n(e6, {
        ariaLabel: i,
        label: i
      })
    }), e[3] = i, e[4] = T) : T = e[4], T;
  }
  let g;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (g = {
    className: "glass-1n2onr6 glass-78zum5 glass-5yr21d glass-2lwn1j glass-euugli glass-dt5ytf glass-6ikm8r glass-10wlt62 glass-493x5y glass-hlp2gg"
  }, e[5] = g) : g = e[5];
  const _ = g;
  let b;
  e[6] !== n ? (b = {
    [SLn]: n
  }, e[6] = n, e[7] = b) : b = e[7];
  const y = h ?? o;
  let S;
  e[8] !== d || e[9] !== s || e[10] !== l || e[11] !== y ? (S = K7n(eX_, {
    agentReference: d,
    agentWorkspace: y,
    allowInputWhenInactive: !0,
    focusOnTypeScopeRef: c,
    focusPromptOnMount: s,
    isActiveSurface: l,
    layout: "tab",
    streamUiTelemetryHost: "editor_tab"
  }), e[8] = d, e[9] = s, e[10] = l, e[11] = y, e[12] = S) : S = e[12];
  let k;
  e[13] !== a || e[14] !== S ? (k = K7n(cYv, {
    paneId: a,
    children: S
  }), e[13] = a, e[14] = S, e[15] = k) : k = e[15];
  let w;
  return e[16] !== b || e[17] !== k ? (w = K7n("div", {
    ..._,
    className: `agent-panel ${_.className}`,
    "data-component": "agent-panel",
    "data-perf-surface": "conversation-tab",
    ...b,
    onMouseDownCapture: f,
    ref: c,
    tabIndex: -1,
    children: k
  }), e[16] = b, e[17] = k, e[18] = w) : w = e[18], w;
}
var rX_ = L({
    "conversation-tab-surface.react.js"() {
      "use strict";

      E(), Rt(), nRt(), o6(), r6(), V9s(), Fdt(), nX_(), mee(), gce(), zd();
    }
  }),
  sX_ = {};
fa(sX_, {
  SideChatTabContent: () => GKT
});
import { c as HKT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as WKT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function GKT(t) {
  const e = HKT(6),
    {
      tabId: n
    } = o$(),
    {
      workspace: i
    } = _f(),
    r = ji(i, dh);
  let s;
  e[0] !== n || e[1] !== r ? (s = () => r.shouldTabTakeFocusOnMount(n), e[0] = n, e[1] = r, e[2] = s) : s = e[2];
  const o = s;
  let a;
  return e[3] !== t.agentId || e[4] !== o ? (a = WKT(iX_, {
    agentId: t.agentId,
    errorMessage: "Unable to load side chat",
    focusPromptOnMount: o,
    loadingLabel: "Loading side chat"
  }), e[3] = t.agentId, e[4] = o, e[5] = a) : a = e[5], a;
}
var qKT = L({
  "side-chat-tab-content.react.js"() {
    "use strict";

    E(), Rt(), Yn(), dx(), rX_(), Xg();
  }
});
import { c as zKT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as VKT, use as KKT } from "./react-runtime/react/esm-index-production.js";
import { jsx as YKT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function XKT(t) {
  const e = zKT(6),
    {
      agentId: n,
      children: i,
      panel: r
    } = t;
  let s;
  e[0] !== n || e[1] !== r ? (s = n === void 0 ? void 0 : {
    agentId: n,
    panel: r
  }, e[0] = n, e[1] = r, e[2] = s) : s = e[2];
  const o = s;
  let a;
  return e[3] !== i || e[4] !== o ? (a = YKT(J3c.Provider, {
    value: o,
    children: i
  }), e[3] = i, e[4] = o, e[5] = a) : a = e[5], a;
}