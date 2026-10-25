function Uru({
  editorPanelFocusedRef: t,
  onSelectAgent: e,
  onOpenFolder: n,
  onOpenWorkspace: i,
  onCloneRepo: r,
  onConnectSsh: s,
  onConnectWsl: o,
  isModalOpen: a,
  externalTarget: l,
  onExternalTargetConsumed: c,
  projectSelectorOpen: u,
  onProjectSelectorOpenChange: d,
  draftAgent: h,
  resetDraftInputVersion: p,
  suppressLifecycleAutoFocusAtResetVersion: f,
  focusPromptRequestVersion: g,
  autoFocusPrompt: _ = !0,
  modeOverride: b,
  hasExplicitModeOverride: y = !1,
  isTiledEmptyStateFocused: S,
  tiledPanelFocused: k,
  onFocusPromptRequested: w,
  promptInputRef: T,
  onModeOverrideChange: I
}) {
  const A = Qe(fC),
    P = Qe(tg),
    M = cre(),
    {
      authId: N
    } = fN(),
    O = Qe($1),
    {
      workspace: U,
      workspaceCollectionService: j
    } = ox(),
    $ = Qe(Zr),
    H = Qe(hk),
    W = Qe(no),
    z = O2(W, CT(qa => (qa.allComposersData.allComposers, pKI(qa.allComposersData.allComposers)), [])),
    K = r2c(),
    G = _l("enable_watch_video_in_ide"),
    Y = Qe(Gx),
    Q = Qe(Iw),
    {
      cloudProjects: X,
      isLoadingCoreEnvironments: ee,
      resolvedCloudProjects: te
    } = e1e({
      allowCachedGitRepoProjects: u,
      cloudEnvService: O,
      includeGitRepoProjects: u
    }),
    ie = zu(O.data),
    {
      prompt: re,
      consume: se,
      pendingMode: oe,
      setPendingMode: le,
      modelVersion: ce
    } = e6s(),
    ae = zl(h, qa => qa?.composerDataHandle.data.unifiedMode),
    de = zl(h, qa => Eru(qa, {
      includeSelectedMedia: !0
    })),
    ue = s6(h, Oc.Composer),
    pe = h.header.id,
    me = QzI(T),
    [fe, be] = Bzv(),
    ge = $mt(K),
    [_e, Ee] = MZi(""),
    [ye, Te] = MZi(),
    Ce = $mt(g);
  uNe(() => {
    if (g === void 0 || g === Ce.current) return;
    Ce.current = g;
    const qa = H1(() => {
      me.current?.focus();
    });
    return () => qa.dispose();
  }, [g, me]);
  const De = XPt(),
    {
      isRemoteControlAvailable: Re,
      remoteControlEnabled: Me
    } = WOs(),
    Fe = t7e(),
    {
      workers: we
    } = dtn(De.shouldLoadPrivateWorkers),
    [$e, Le] = MZi(!1),
    qe = CT(() => {
      Le(!1), h.composerDataHandle?.setData("submitErrorDetails", void 0);
    }, [h]),
    {
      setColumnElement: Ue,
      composerMaxHeightPx: Pe
    } = fXI(),
    {
      selectedTarget: Oe,
      pendingNewProject: Je,
      selectPendingNewProject: it,
      setSelectedTarget: rt,
      agentEnvironment: Ke,
      combinedRecentProjects: nt,
      handleSelectTarget: ze,
      menuOpen: ct,
      handleMenuOpenChange: ht,
      additionalActions: xe,
      runInCloudTarget: lt,
      repoGroupSlashCommands: He,
      addSessionRecentTarget: Ne,
      addSessionRecentWorkspaceProject: tt,
      restorePickerTargetFromDraftHeader: ot
    } = z3c({
      creationKind: void 0,
      projectSelectorOpen: u,
      onProjectSelectorOpenChange: d,
      draftAgent: h,
      externalTarget: l,
      isModalOpen: a,
      onConnectSsh: s,
      onExternalTargetConsumed: c,
      onConnectWsl: o,
      onOpenFolder: n,
      onCloneRepo: r,
      cloudProjects: X,
      resolvedCloudProjects: te,
      promptInputRef: me,
      privateWorkers: we,
      targetScope: "all"
    }),
    pt = zYv(h.header) || Je !== void 0,
    mt = kH(() => fOn(pt), [pt]),
    bt = gVl({
      composerUnifiedMode: ae,
      pendingMode: oe,
      modeOverride: b,
      hasExplicitModeOverride: y,
      isDraftAgent: !0,
      multitaskEnabled: mt.multitaskEnabled
    }),
    It = jo(bt ?? void 0),
    Et = CT(() => {
      h.composerDataHandle.data.activeCustomMode != null && h.composerDataHandle.setData("activeCustomMode", null);
    }, [h]),
    Tt = CT(qa => {
      if (!gOn(qa, mt)) {
        if (It.current = qa, Et(), I) {
          I(qa);
          return;
        }
        if (H.setComposerUnifiedMode(h.composerDataHandle, qa ?? "agent"), le(qa), qa === "plan") {
          const Lf = h.composerDataHandle.data;
          $.trackEvent("composer.plan_mode.entry_point", {
            entrypoint: "dropdown",
            model: Lf.modelConfig?.modelName ?? "unknown",
            composerId: Lf.composerId,
            invocationID: Lf.latestChatGenerationUUID
          });
        }
      }
    }, [$, H, Et, h, mt, I, It, le]),
    Gt = WPt();
  zzI(Gt, Je, h.header.id);
  const jt = pHg(Je, Gt),
    Ft = Gt.kind === "noNamespace" ? "no_namespace" : "origin_unavailable",
    Wt = HWi(),
    nn = Qe(Kin),
    tn = AzI(CT(qa => {
      const Lf = nn.onDidChangeRecentPrivateWorkers(qa);
      return () => Lf.dispose();
    }, [nn]), CT(() => nn.getRecentPrivateWorkers(), [nn]), CT(() => nn.getRecentPrivateWorkers(), [nn])),
    gn = CT(qa => {
      nn.removeRecentPrivateWorker(qa);
    }, [nn]),
    Tn = CT(qa => {
      qe(), !ru(qa) && qa.privateWorker !== void 0 && nn.addRecentPrivateWorker(qa.privateWorker), ze(qa);
    }, [qe, ze, nn]),
    In = CT((qa = {
      clearPoolRouting: !0,
      clearMachineRouting: !0
    }) => {
      rt(Lf => Lf === void 0 || ru(Lf) || m5(Lf) || z$(Lf) || Lf.usePrivateWorker !== !0 && Lf.privateWorker === void 0 && Lf.poolName === void 0 || (Lf.privateWorker !== void 0 || Lf.privateWorkerSource === "cursor-agent-worker-extension" ? !qa.clearMachineRouting : !qa.clearPoolRouting) ? Lf : {
        ...Lf,
        usePrivateWorker: !1,
        poolName: void 0,
        privateWorker: void 0
      });
    }, [rt]);
  uNe(() => {
    const qa = De.selfHostedAvailable === !1,
      Lf = De.remoteControlAvailable === !1;
    (qa || Lf) && In({
      clearPoolRouting: qa,
      clearMachineRouting: Lf
    });
  }, [In, De.remoteControlAvailable, De.selfHostedAvailable]);
  const en = QYI({
      selectedTarget: Oe,
      workspaceMetadataService: P
    }),
    wn = Qe(Lc),
    fn = Qe(el),
    {
      cloudAvailability: xn
    } = lyc(Oe),
    di = kH(() => LPn(pDe(Oe), P), [Oe, P]),
    Vn = di[0] ?? "";
  uNe(() => {
    !cg(Vn).startsWith("github.com/") || ie.gitRepoFetchedAuthEpoch !== null && ie.gitRepoFetchedAuthEpoch === ie.gitRepoAuthEpoch || O.refreshGitRepoEnvironmentTemplates().catch(xI => wn.warn("[Glass] Failed to refresh GitHub repo templates for selected target", xI));
  }, [O, ie.gitRepoAuthEpoch, ie.gitRepoFetchedAuthEpoch, wn, Vn]);
  const Ti = Ten(xn),
    hi = xn.status === "needs_github_connect" || xn.status === "repo_not_accessible" ? xn.repoUrl : lBi(Ti) || Vn,
    Ai = uyc({
      selectedTargetRepoUrl: hi
    }),
    {
      connect: Ci,
      directEnabled: un
    } = PUi({
      githubRepo: hi,
      onStarted: Ai,
      source: "cloud-agent"
    }),
    Ln = Oe !== void 0 && !ru(Oe),
    Jn = jYI({
      cloudAvailability: xn,
      isCloudTargetSelected: Ln,
      onConnectGitHub: Ci
    }),
    Pi = kH(() => Oe ? OHg(Oe) : void 0, [Oe]),
    Mi = zu(h.header.environment),
    $n = kH(() => lj0(Oe, Mi), [Mi, Oe]),
    Nn = MY_($n),
    Ei = Oe !== void 0 && !ru(Oe) && Oe.usePrivateWorker === !0 ? Nn : Nn ?? Ke,
    Pn = CT(() => {
      requestAnimationFrame(() => {
        me.current?.focus();
      });
    }, [me]),
    An = zl(h, qa => {
      const Lf = qa?.composerDataHandle.data.draftBranchOverrides;
      return Lf ? {
        targetKey: Lf.targetKey,
        overrides: {
          ...Lf.overrides
        }
      } : void 0;
    }),
    zn = kH(() => new Map(Object.entries(Bj0(An, Pi))), [An, Pi]),
    kn = CT((qa, Lf) => {
      Pi !== void 0 && h.composerDataHandle.setData("draftBranchOverrides", Uj0(h.composerDataHandle.data.draftBranchOverrides, Pi, qa, Lf));
    }, [Pi, h]),
    Di = CT(() => $.privacyModeAllowsGitTelemetryInAnalytics(), [$]),
    {
      afterRepoSelectorContent: on,
      selectedTargetBranchName: Xt,
      selectedTargetDefaultBranchName: vn,
      defaultBranchesByRepo: Hn,
      resolvedDefaultBranchesByRepo: Rn,
      reposNeedingMismatchGate: Bn,
      recordSelectedTargetBranch: Hi,
      recordAllSelectedTargetBranches: vi,
      canOpenInteractiveBranchSelector: nr,
      openInteractiveBranchSelector: $i
    } = xVI({
      analyticsService: $,
      creationKind: void 0,
      agentEnvironment: Ei,
      isBranchSelectorEnabled: Je === void 0,
      targetKey: Pi,
      onRequestPromptFocus: Pn,
      branchSelectorTooltipTitle: Oe?.glassWorktreeMode === "fresh" ? "Pick a branch to start from" : void 0,
      branchOverrides: zn,
      onSelectBranchOverride: kn,
      resolveIncludeCodeIdentity: Di,
      selectedTarget: Oe
    }),
    mi = CT(() => {
      $.trackEvent("glass.new_agent.picker_opened", {
        picker: "repository"
      }), d(!0);
    }, [$, d]);
  du("openProjectSelectorRequested", mi, {
    enabled: k !== !1
  }), du("openBranchSelectorRequested", $i, {
    enabled: nr
  });
  const _r = $mt(!1);
  uNe(() => {
    S === void 0 && (_r.current || (_r.current = !0, $.trackEvent("glass.new_agent.shown", {
      surface: "glass"
    })));
  }, [$, S]);
  const rs = _b(Mi),
    As = !Ln && !rs,
    Wr = Qyc(ue, void 0),
    Ji = As ? Wr : "none",
    gs = pf_({
      privateInference: cFn() && As,
      showLocalLoop: Ji === "local"
    }),
    zs = Oe !== void 0 && ru(Oe),
    Jr = Eh_({
      pendingNewProject: Je,
      selectedTarget: Oe
    }),
    mo = Jr || !zs,
    ml = !Jr && zs,
    Pa = ml && G,
    {
      voiceState: Or,
      voiceOwnerId: go,
      stopVoice: $s,
      discardPendingDraft: ha,
      submitFromVoiceRef: Jo,
      images: Ol,
      videos: Zs,
      waitForPendingImagePersists: io,
      handleImageDrop: Yo,
      handleAttachmentDrop: nc,
      handleImageSelect: wo,
      handleAttachmentSelect: bl,
      handleImageRemove: hl,
      handleSaveImageDrawing: Fi,
      handleVideoRemove: Kn,
      clearAttachmentsWithContext: dr,
      restoreAttachmentsFromComposerContext: Gr,
      appendVideoAttachments: es,
      registerCloudDocumentFile: Si,
      getCloudDocumentFiles: Bs,
      getLocalDocumentFileSelections: Cr,
      clearCloudDocumentFiles: Hr,
      restoreCloudDocumentFiles: Us,
      mentionItems: _o,
      resolvePastChatFirstPrompt: Li,
      isMentionItemsLoading: cr,
      handleMentionQueryChange: ar,
      plusMenuFilePickerMode: Ki,
      slashMenuItems: _s,
      mcpServers: Hs,
      applySelectionSideEffects: Is,
      toggleMCPServer: Ls,
      connectMCPServer: xa,
      runMCPServerAttentionAction: pa
    } = Kzv({
      workspace: U,
      agentReference: h,
      promptInputRef: me,
      agentWorkspace: ue,
      agentEnvironment: Ke,
      supportsLocalFilePicker: ml,
      cloudAgentMode: mo
    }),
    yl = Mye(100),
    fr = $mt(""),
    Qa = $mt(!0),
    mc = CT(() => {
      Qa.current = fr.current.trim().length === 0, Ee(fr.current);
    }, []),
    Fc = CT((qa, Lf) => {
      if (Or.handleEditorChange(qa, Lf), fr.current = qa, qa.trim().length === 0 !== Qa.current) {
        yl.cancel(), mc();
        return;
      }
      yl.trigger(mc).catch(() => {});
    }, [Or, yl, mc]),
    ac = kH(() => ({
      ...Or,
      handleEditorChange: Fc
    }), [Or, Fc]),
    [Bu, Qd] = MZi(null),
    dd = CT(() => {
      Qd(null);
    }, []),
    wd = zl(h.composerDataHandle, qa => qa?.data.pendingModelNudge),
    Zd = wd?.uiVariant === "auto_switch_banner" ? wd : void 0,
    $h = wd?.uiVariant === "popup" ? wd : void 0,
    eo = zl(M.agents, qa => qa.value),
    {
      pluginFlowState: Vl,
      setOptimisticPluginFlowState: Ms,
      pluginConfirmSelectedPlugin: da,
      pluginConfirmProcessing: fl,
      pluginConfirmCompleting: ya,
      pluginConfirmError: yc,
      resetPluginConfirmError: jd,
      pluginSelectedScope: Tm,
      setPluginSelectedScope: Jd,
      pluginScopeOptions: Hd,
      pluginWorkspaceName: fm,
      pluginUserEmail: xf,
      handlePluginActionCancel: C_,
      handlePluginActionConfirmClick: bo,
      handlePluginActionDetailsClick: cp
    } = y$_({
      agentReference: h,
      allAgentHeaders: eo,
      promptInputRef: me,
      agentWorkspace: ue,
      recentProjects: nt,
      setPostInstallPlugin: Qd
    }),
    {
      rememberRuntimeBeforeSendToCloud: Ag,
      restoreRuntimeAfterAbandon: jv,
      clearPendingRuntimeRevert: _g
    } = eXI({
      currentRuntimeKey: Pi,
      setSelectedTarget: rt
    }),
    Zg = $mt(void 0),
    ga = CT(qa => {
      if (!lt) return !1;
      const Lf = OHg(lt);
      return Zg.current = {
        data: qa,
        targetKey: Lf,
        armedFromTargetKey: Pi
      }, Ag(Oe, Lf), rt(lt), ru(lt) ? tt(lt.id) : Ne(lt), !0;
    }, [Ne, tt, Pi, Ag, lt, Oe, rt]),
    th = CT(qa => ga(qa) ? !0 : (fn.error("Couldn't move this agent to the cloud because the cloud runtime is no longer available."), !1), [fn, ga]),
    Hh = e5s(),
    lb = Hh && lt !== void 0 && (Oe === void 0 || ru(Oe)),
    s1 = kH(() => lb ? {
      kind: "eligible",
      offered: !0
    } : {
      kind: "ineligible"
    }, [lb]),
    yv = $$b({
      selectedTarget: Oe,
      pendingNewProject: Je,
      selfHostedAvailable: De.selfHostedAvailable,
      remoteControlAvailable: De.remoteControlAvailable,
      selectedTargetBranchName: Xt,
      defaultBranchesByRepo: Hn,
      resolvedDefaultBranchesByRepo: Rn,
      reposNeedingMismatchGate: Bn,
      branchMismatchMoveToCloud: s1,
      onBranchMismatchMoveToCloud: th,
      emptyStateSupportsPromptAttachments: Pa,
      draftAgent: h,
      selectedDraftId: pe,
      resetDraftInputVersion: p,
      selectedMode: bt,
      onSelectAgent: e,
      images: Ol,
      waitForPendingImagePersists: io,
      getCloudDocumentFiles: Bs,
      getLocalDocumentFileSelections: Cr,
      clearCloudDocumentFiles: Hr,
      restoreCloudDocumentFiles: Us,
      promptInputRef: me,
      clearPromptAttachments: dr,
      discardPendingDraft: ha,
      stopVoice: $s,
      recordSelectedTargetBranch: Hi,
      recordAllSelectedTargetBranches: vi,
      setEmptyStatePostInstallPlugin: Qd,
      setOptimisticPluginFlowState: Ms
    }),
    {
      branchMismatchRequest: $v,
      handleSubmit: qy,
      isCreatingAgent: V1,
      releaseAgentCreationHold: fy
    } = yv,
    pS = pJv($v),
    o1 = aXv({
      agentId: h.header.id,
      isActiveSurface: k !== !1
    }),
    Af = CT(qa => {
      XBn(fn, qa);
    }, [fn]),
    Cb = CT((qa, Lf, xI) => {
      Si(qa, xI, Lf);
    }, [Si]),
    {
      handleFileDrop: C1,
      handleCloudFileSelect: m_
    } = ejs(me, {
      includeConversionImageAttachments: Ki === "attachments",
      includeDocumentAttachments: !1,
      includeVideoAttachments: Pa,
      includeNativeLinkDrops: !1,
      cloudAgentMode: mo,
      onNonImageAttachmentRejected: Af,
      onCloudFolderTruncated: qa => JUs(fn, qa),
      fileTreeWorkspace: ue,
      agentId: pe,
      registerCloudDocumentFile: Si,
      onNativeFileMentionInserted: Cb,
      onCloudImageFilesSelected: Yo
    }),
    Qm = CT(() => {
      Qd(null);
    }, []),
    Qf = da !== null || Bu !== null,
    bf = YzI(s),
    [pg, rf] = MZi(0);
  uNe(() => {
    const qa = P.onDidChangeMetadata(() => {
      rf(Lf => Lf + 1);
    });
    return () => qa.dispose();
  }, [P]);
  const Ed = kH(() => {
      const qa = jX({
        type: "existing",
        environment: U.workspaceIdentifier
      }, _Zt, P);
      return ru(qa) ? qa : void 0;
    }, [pg, U.workspaceIdentifier, P]),
    zm = kH(() => {
      if (!(De.remoteControlAvailable !== !0 || !Oe || !ru(Oe) && Oe.usePrivateWorker === !0 && Oe.privateWorkerSource === "cursor-agent-worker-extension")) return $Kv({
        selectedTarget: Oe,
        recentProjects: nt,
        cloudProjects: te,
        workspaceMetadataService: P,
        connectedPrivateWorkers: we,
        workerIdOverride: en
      });
    }, [te, nt, pg, De.remoteControlAvailable, we, Oe, en, P]),
    Rg = CT(() => {
      Le(!0), pOs(j);
    }, [j]),
    Tb = Oe !== void 0 && !ru(Oe) && Oe.usePrivateWorker === !0 && Oe.privateWorkerSource === "cursor-agent-worker-extension" ? Oe.privateWorker?.workerId?.trim() : void 0,
    B_ = Tb !== void 0 && Tb.length > 0 && we.some(qa => qa.workerId === Tb),
    f_ = kH(() => {
      if (Oe === void 0 || !ru(Oe)) return;
      const qa = c_(Oe.remoteAuthority);
      return qa.type === "local" ? void 0 : qa;
    }, [Oe]),
    $c = kH(() => LPn(pDe(Oe), P).some(qa => qa.trim().length > 0), [Oe, P, pg]),
    Ld = Fe || !$c && !(zm !== void 0 || B_);
  uNe(() => {
    $e && Ld && qe();
  }, [qe, Ld, $e]), uNe(() => {
    $e && !Ld && zm !== void 0 && (qe(), Tn(zm));
  }, [qe, Tn, zm, Ld, $e]), uNe(() => {
    $e && B_ && qe();
  }, [qe, $e, B_]);
  const Df = CT(() => {
      if (zm !== void 0) {
        qe(), Tn(zm);
        return;
      }
      if (B_) {
        qe();
        return;
      }
      if (!$e) {
        if (f_ !== void 0) {
          const qa = "host" in f_ ? f_.host : "name" in f_ ? f_.name : void 0;
          fn.notify({
            severity: ii.Info,
            message: qa ? `Connecting to ${qa}. Remote Control will be ready once its agent worker registers.` : "Connecting to your remote machine. Remote Control will be ready once its agent worker registers.",
            id: lm.remoteControlWaitingForWorker,
            toastDurationMs: 6e3,
            closeNotificationOnToastDismiss: !0
          });
        }
        Rg();
      }
    }, [qe, Rg, Tn, fn, zm, $e, B_, f_]),
    gm = kH(() => !Re || !Me || Ld ? null : {
      id: "glass-action-remote-control",
      name: "remote-control",
      description: "Control this agent from another machine",
      tooltip: "Keep this agent running here and control it from another machine",
      type: "action",
      sectionTitle: "Open",
      leadingIcon: "device-desktop",
      onAction: Df
    }, [Df, Re, Me, Ld]),
    Nf = kH(() => ({
      id: "glass-action-repo",
      name: "repo",
      description: "Open a different workspace",
      tooltip: "Open a different workspace",
      type: "action",
      sectionTitle: "Open",
      trayCategory: "shortcut",
      leadingIcon: "book-open",
      onAction: mi
    }), [mi]),
    a1 = ch_(),
    Er = Nc_(),
    Go = kH(() => {
      if (Oe && ru(Oe) && Oe.glassWorktreeMode === "fresh") return null;
      let qa;
      if (Oe && ru(Oe) && Kl(Oe.id) && Oe.glassWorktreeMode === void 0 && c_(Oe.remoteAuthority).type === "local" ? qa = Oe : qa = a1, !qa || !Er.has(qa.id.id)) return null;
      const Lf = qa;
      return {
        id: "glass-action-worktree",
        name: "worktree",
        description: "Run this agent in a new git worktree",
        tooltip: "Run this agent in a new git worktree",
        type: "action",
        sectionTitle: "Open",
        leadingIcon: "fork",
        onAction: () => {
          ze(eTs(Lf));
        }
      };
    }, [Er, a1, ze, Oe]),
    Wi = kH(() => _XI({
      selectedTarget: Oe,
      currentWorkspaceTarget: Ed,
      gitRepoIds: Er,
      onSelectTarget: ze
    }), [Ed, Er, ze, Oe]),
    Dn = kH(() => {
      const qa = [...xe, Nf, ...He];
      return gm && qa.push(gm), Go && qa.push(Go), Wi && qa.push(Wi), bf && qa.push(bf), qa;
    }, [xe, gm, Go, Wi, Nf, He, bf]),
    Oi = hVl(_s, {
      additionalActions: Dn
    }),
    or = YYI(_s),
    ns = $mt(void 0);
  Tru(() => {
    ns.current = void 0;
  }, [pe]);
  const xo = !(f !== void 0 && p === f),
    va = CT(qa => {
      if (re && WhC(re, h.header.id)) {
        lOa(qa, dbe(re.richText, re.text)), xo && qa.commands.focus("end");
        const qw = [...(re.images ?? [])],
          QM = re.videos ?? [];
        se(), re.onApplied?.(h.header.id), ns.current = h.header.id, qw.length > 0 || QM.length > 0 ? (dr(), qw.length > 0 && Yo(qw), QM.length > 0 && (h.composerDataHandle.setData("context", {
          ...h.composerDataHandle.data.context,
          selectedVideos: [...QM]
        }), es(QM))) : Gr();
        return;
      }
      if (ns.current === h.header.id) return;
      ns.current = h.header.id;
      const Lf = h.composerDataHandle.data.text ?? "",
        xI = h.composerDataHandle.data.richText;
      Yhe(qa, dbe(xI, Lf)), de && ot(h.header), xo && me.current?.focus(), Gr();
    }, [xo, h, re, se, de, me, ot, Gr, dr, Yo, es]),
    Ml = CT(qa => {
      Te(qa), va(qa);
    }, [va]);
  Tru(() => {
    me.current?.editor && va(me.current.editor);
  }, [va, me]);
  const sd = CT(() => {
    const qa = me.current?.editor;
    if (!qa) return;
    const Lf = h.composerDataHandle.data.text ?? "",
      xI = h.composerDataHandle.data.richText;
    Yhe(qa, dbe(xI, Lf)), me.current?.focus(), Gr();
  }, [h, me, Gr]);
  $zv({
    composerId: h.composerDataHandle.composerId,
    onShouldForceText: sd
  });
  const hh = $mt(p);
  uNe(() => {
    hh.current !== p && (hh.current = p, !re && h.header.id === uh && (Qd(null), me.current?.clear(), dr(), Hr([]), Tt(void 0), In(), h.composerDataHandle.setData("pendingModelNudge", void 0), xo && me.current?.focus()));
  }, [Tt, dr, Hr, In, h, re, me, p, xo]);
  const Qp = CT(() => {
    if (ge.current) return;
    const qa = me.current?.getSubmitData?.();
    return qa ? fe(qa) : void 0;
  }, [ge, me, fe]);
  hdc(Jo, Qp);
  const $f = Dj_({
      composerDataHandle: h.composerDataHandle,
      cloudRunActive: !1,
      workspace: U,
      triggerSubmit: Qp
    }),
    {
      isLimitHitHardBlock: $b,
      inRequestLimitBubbleActive: Sl
    } = FKI({
      isPolledLimitHitHardBlock: K,
      composerError: $f
    }),
    sl = x$_({
      workspace: ue,
      composerId: h.composerDataHandle.composerId,
      inRequestLimitBubbleActive: Sl
    }),
    yf = lG_(ue),
    sf = aG_(sl, yf?.content),
    Rf = sf || Sl || $b,
    l1 = (S ?? (() => !0))(),
    Gk = dV_({
      workspace: U,
      composerDataHandle: h.composerDataHandle,
      isGenerating: !1,
      isSurfaceActive: l1,
      isDisplayAllowed: !Rf && !$h && !Zd
    });
  Tru(() => {
    ge.current = $b;
  }, [$b]);
  const wI = `empty-state:${h.header.id}`;
  rpc({
    agentId: h.header.id,
    isDraft: !0
  });
  const Eb = ipc({
      agentId: h.header.id,
      scopeKey: wI
    }),
    Gw = {
      action: Vl?.action ?? "add",
      error: yc,
      onCancel: C_,
      onConfirm: bo,
      onDetailsClick: cp,
      isLoading: fl || ya,
      onScopeChange: Jd,
      scopeOptions: Hd,
      selectedPlugin: da,
      selectedScope: Tm,
      userEmail: xf,
      workspaceName: fm
    },
    GC = XW_({
      composerDataHandle: h.composerDataHandle,
      scopeKey: wI,
      surface: "empty-state"
    }),
    TT = rXI({
      agentError: $f,
      agentWorkspace: ue,
      branchMismatch: pS,
      creditGrant: GC,
      draftId: h.header.id,
      modelWarning: Eb,
      originUnavailable: jt ? {
        setupReason: Ft
      } : null,
      pluginConfirm: Gw,
      pluginInstalled: {
        onDismiss: Qm,
        plugin: Bu
      },
      scopeKey: wI,
      thirdPartyUsageNudge: Gk,
      surfaceActive: k !== !1,
      usageLimit: sf ? yf : null
    }),
    p0 = TT.controller.activeTray !== null,
    CI = fKI({
      isCloudTargetSelected: Ln,
      hasSetupCloudPillAction: Jn !== null,
      runInCloudTarget: lt,
      cloudAvailability: xn
    }),
    fx = gKI({
      isCloudTargetSelected: Ln
    }),
    {
      placement: m0
    } = NYI({
      analyticsService: $,
      anyComposerHasMessages: z,
      canRenderFirstTimePlacement: CI,
      canRenderReturningPlacement: fx,
      hideForTrays: p0
    }),
    {
      showQuickstartPills: TI,
      pills: sE,
      handleQuickstartPillClick: EI
    } = cYI({
      analyticsService: $,
      anyComposerHasMessages: z,
      hideForTrays: p0,
      isQuickstartPillsEligible: CI,
      isReplacedByRecommendedActions: m0 !== "hidden"
    }),
    qR = TI || m0 === "first_time",
    {
      items: iA,
      dismissAction: nm,
      activateAction: f0,
      pendingActionId: zR
    } = bYI(h, {
      enabled: m0 !== "hidden",
      quickstartPills: sE,
      onActivationStarted: dd
    }),
    {
      hideLegacyFooterPills: NL
    } = _KI({
      showQuickstartPills: qR
    }),
    {
      pillAction: II,
      tooltipContent: yo
    } = eYI({
      cloudAgentsEligible: Hh,
      cloudAvailability: xn,
      cloudProjects: X,
      cloudProjectsLoading: ee,
      defaultBranchesByRepo: Hn,
      onSelectAgent: e,
      onSelectTarget: Tn,
      recordAllSelectedTargetBranches: vi,
      recordSelectedTargetBranch: Hi,
      selectedTargetBranchName: Xt,
      selectedTargetDefaultBranchName: vn,
      selectedTarget: Oe,
      selectedTargetRepoUrl: Vn,
      selectedTargetRepoUrls: di
    }),
    fc = rs || Oe !== void 0 && eFn(Oe);
  uNe(() => {
    if (!(!w || k === !1)) return TK0({
      focus: w,
      isFocused: S ?? (() => !0),
      cycleMode: () => {
        const qa = Jxs(It.current, mt);
        It.current = qa, Tt(qa);
      },
      applyMode: qa => Tt(tEe(qa)),
      voiceOwnerId: go
    });
  }, [Tt, mt, S, w, It, k, go]);
  const nh = kH(() => ({
      capabilities: O_c,
      creationKind: void 0,
      afterRepoSelector: Je !== void 0 ? void 0 : on,
      cloudProjects: X,
      recentProjects: nt,
      recentPrivateWorkers: tn,
      selectedTarget: Oe,
      pendingNewProject: Je,
      onSelectPendingNewProject: it,
      onRemoveRecentPrivateWorker: gn,
      menuOpen: ct,
      onMenuOpenChange: ht,
      onSelectTarget: Tn,
      onSelectRemoteControl: Ld ? void 0 : Df,
      onOpenFolder: n,
      onOpenWorkspace: i,
      onCloneRepo: r,
      onConnectSsh: s,
      onConnectWsl: o,
      environmentAvailability: "all",
      targetScope: "all",
      tiledPanelFocused: k
    }), [on, X, nt, tn, Oe, Je, it, ct, ht, Tn, Df, Ld, n, i, r, s, o, gn, k]),
    Em = CT(() => {
      Tt("plan"), me.current?.focus();
    }, [Tt, me]),
    Vf = CT(() => {
      _Fi({
        agentReference: h,
        analyticsService: $,
        entrypoint: "empty_state_pill"
      }), Tt("multitask"), me.current?.focus();
    }, [$, Tt, h, me]),
    Qv = CT(() => {
      if (!lt) return;
      const {
        repoCount: qa,
        isMultiRepo: Lf
      } = H4n(lt);
      $.trackEvent("glass.new_agent.repository_selected", {
        ...Qtn(lt, {
          includeCodeIdentity: $.privacyModeAllowsGitTelemetryInAnalytics()
        }),
        source: "run_in_cloud",
        repoCount: qa,
        isMultiRepo: Lf
      }), rt(lt), ru(lt) ? tt(lt.id) : Ne(lt), me.current?.focus();
    }, [Ne, tt, $, me, lt, rt]),
    c1 = $$_(),
    U_ = OW_({
      text: _e,
      promptInputRef: me,
      pluginsProviderService: Y,
      mcpService: Q,
      analyticsService: $,
      disabled: Qf
    }),
    rA = CT(() => {
      U_.acceptSuggestion(h.composerDataHandle) && jd();
    }, [U_, h, jd]),
    oE = U_.suggestion !== null && !Qf,
    {
      trackSubmission: g0
    } = W$_({
      agentReference: h,
      analyticsService: $,
      availableSkillCount: or.length,
      pinnedCount: 0,
      pinnedSkillsForPills: []
    }),
    f6 = CT(qa => {
      g0(qa);
      const Lf = qy(qa);
      return weo(qa) && qa.byVoice.settle(Lf), Lf;
    }, [qy, g0]),
    LL = CT(qa => {
      if (ge.current) {
        fy(), _g(), qa.byVoice?.settle(void 0);
        return;
      }
      if (!LKI(qa)) return f6(qa);
    }, [_g, ge, fy, f6]),
    g3 = CT(qa => {
      Zg.current = void 0, fy(), jv(), Ceo(qa);
    }, [fy, jv]),
    V2 = CT(qa => {
      fy(), Ceo(qa);
    }, [fy]),
    {
      gateSubmit: XM,
      wouldHold: F5
    } = iYI({
      cloudAvailability: xn,
      connectGithub: Ci,
      directGithubConnectEnabled: un,
      entrypoint: "empty_state",
      getSubmitData: qa => qa !== void 0 && weo(qa) ? qa : me.current?.getSubmitData(),
      onSubmit: LL,
      onGithubConnectAbandoned: g3,
      onPendingSubmitDropped: V2,
      onPendingSubmitReplaced: Ceo,
      selectedTarget: Je !== void 0 ? void 0 : Oe,
      selectedTargetKey: Je !== void 0 ? void 0 : Pi
    }),
    OL = BKI($b, XM);
  ujs(pe, Qp, {
    ready: !V1 && !$b,
    waitsFor: F5 ? "github-connect" : void 0
  });
  const gx = CT((qa, Lf) => new Promise((xI, qw) => {
      fe(NKI(qa, {
        forceBubbleId: Lf.forceBubbleId,
        callEnded: Lf.callEnded,
        settle: QM => void Promise.resolve(QM).then(xI, qw)
      }));
    }), [fe]),
    FL = kH(() => {
      if (V1) return {
        type: "loading",
        tooltip: Oe?.glassWorktreeMode ? "Creating worktree\u2026" : "Creating agent\u2026"
      };
    }, [Oe?.glassWorktreeMode, V1]);
  hdc(be, OL), uNe(() => {
    const qa = Zg.current;
    if (qa !== void 0) {
      if (qa.targetKey !== Pi) {
        Pi !== qa.armedFromTargetKey && (Zg.current = void 0, fy(), _g());
        return;
      }
      if (Zg.current = void 0, $b) {
        fy(), _g();
        return;
      }
      OL(qa.data);
    }
  }, [_g, Pi, OL, $b, fy]), sXI({
    controller: TT.controller,
    keyboardEnabled: S === void 0 || _,
    keyboardTarget: A,
    onPluginNudge: rA,
    pluginConfirm: Gw,
    pluginInstalledDismiss: Qm,
    showPluginNudge: oE && !p0
  });
  const QF = CT(() => {
      if (xn.status !== "needs_github_connect" && xn.status !== "repo_not_accessible") return;
      const qa = {
          type: "gitRepo",
          name: xn.repoUrl,
          url: xn.repoUrl
        },
        {
          repoCount: Lf,
          isMultiRepo: xI
        } = H4n(qa);
      $.trackEvent("glass.new_agent.repository_selected", {
        ...Qtn(qa, {
          includeCodeIdentity: $.privacyModeAllowsGitTelemetryInAnalytics()
        }),
        source: "run_in_cloud",
        repoCount: Lf,
        isMultiRepo: xI
      }), rt(qa), me.current?.focus();
    }, [$, xn, me, rt]),
    v3 = IJv({
      workspace: ue,
      agentId: void 0
    }),
    ET = kH(() => {
      if (NL) return [];
      if (Jn) return [{
        cta: "set_up_cloud",
        icon: Jn.icon,
        label: Jn.label,
        onClick: Jn.onClick,
        placement: "before_drafts",
        treatment: Jn.treatment,
        tooltipContent: Jn.tooltipContent,
        tooltipIsPreviewCard: Jn.tooltipIsPreviewCard
      }];
      const qa = [];
      return II && qa.push({
        cta: "set_up_agent_demos",
        disabled: II.disabled,
        icon: II.icon,
        label: II.label,
        loading: II.loading,
        onClick: II.onClick,
        placement: "before_drafts",
        treatment: II.treatment,
        tooltipContent: yo,
        tooltipIsPreviewCard: !0
      }), bt !== "plan" && qa.push({
        cta: "plan_new_idea",
        label: "Plan New Idea",
        hint: "\u21E7Tab",
        onClick: Em,
        placement: "before_drafts"
      }), vKI({
        isMultitaskModeSelected: bt === "multitask",
        isCloudAgent: fc,
        isMultitaskOffered: mt.multitaskEnabled !== !1
      }) && qa.push({
        cta: "multitask",
        label: "Multitask",
        onClick: Vf,
        placement: "before_drafts"
      }), Ln || (lt ? qa.push({
        cta: "run_in_cloud",
        label: "Run in Cloud",
        onClick: Qv,
        placement: "after_drafts"
      }) : xn.status === "needs_github_connect" && qa.push({
        cta: "run_in_cloud",
        label: "Run in Cloud",
        onClick: QF,
        placement: "after_drafts"
      })), v3.kind === "open_design_mode" && qa.push({
        cta: "open_design_mode",
        label: v3.label,
        onClick: v3.onClick,
        placement: "after_drafts"
      }), qa;
    }, [xn.status, II, yo, v3, mt, fc, Vf, Em, Qv, QF, lt, bt, Jn, NL, Ln]),
    _3 = ET.some(qa => qa.cta === "set_up_agent_demos"),
    ZF = $mt(!1);
  uNe(() => {
    if (S === void 0 && !(!_3 || ZF.current)) {
      ZF.current = !0;
      try {
        $.trackEvent("agent_demos_setup_pill.shown", {
          source: "environment_setup_glass"
        });
      } catch (qa) {
        M3(qa instanceof Error ? qa : new Error(String(qa)));
      }
    }
  }, [_3, $, S]);
  const BL = CT(qa => {
      $.trackEvent("glass.empty_state.action_pill_clicked", {
        cta: qa.cta,
        label: qa.label
      }), qa.onClick();
    }, [$]),
    k9 = CT(() => {
      me.current?.focus();
    }, [me]),
    B5 = CT(qa => gue(Zh_, {
      disabled: qa.disabled,
      icon: qa.icon,
      keyboardHint: qa.hint,
      label: qa.label,
      loading: qa.loading,
      onClick: () => BL(qa),
      previewCardContentStyle: qa.cta === "set_up_agent_demos" ? yXI.heroPreviewCardContent : void 0,
      tooltipContent: qa.tooltipContent,
      tooltipIsPreviewCard: qa.tooltipIsPreviewCard,
      treatment: qa.treatment
    }, qa.cta), [BL]),
    Oq = kH(() => {
      const qa = [],
        Lf = [];
      for (const xI of ET) xI.placement === "before_drafts" ? qa.push(B5(xI)) : Lf.push(B5(xI));
      return {
        beforeDrafts: qa,
        afterDrafts: Lf
      };
    }, [ET, B5]),
    w9 = Oq.beforeDrafts,
    PK = Oq.afterDrafts,
    g6 = kH(() => oE && U_.suggestion ? gue(I$s, {
      keyboardHint: c1,
      onClick: () => rA(),
      suggestion: U_.suggestion
    }) : null, [oE, U_.suggestion, rA, c1]),
    K2 = kH(() => BZi("div", {
      className: "glass-78zum5 glass-1n2onr6 glass-set0pr glass-1a02dak glass-ehausa glass-1d4wwdd glass-1yps558 glass-1mbnfou",
      "data-empty-state-footer-actions": !0,
      children: [w9, PK, g6, As ? gue(Zyc, {
        chrome: Ji
      }) : null]
    }), [PK, w9, As, g6, Ji]),
    W7 = CT((qa, Lf) => {
      const xI = Ki === "attachments",
        qw = xI ? qa.filter(QM => uOn(QM, void 0, {
          includeDocumentAttachments: !1,
          includeVideoAttachments: Pa
        })) : qa.filter(QM => Hut(QM));
      qw.length > 0 && (xI ? nc(qw) : Yo(qw)), C1(Lf);
    }, [Ki, Pa, nc, C1, Yo]),
    {
      isDragging: U5,
      containerProps: Fq
    } = sB_(W7, k9),
    UL = $b ? Ojs : __CURSOR_REVERSED_AGENT_PLACEHOLDER__,
    b3 = [],
    v6 = TT.shownTray !== null;
  v6 && b3.push(TT.shownTray), m0 === "first_time" ? (!p0 && K2 && b3.push(K2), b3.push(gue(y$b, {
    activationDisabled: V1,
    items: iA,
    onDismissAction: nm,
    onServerActionClick: f0,
    onStaticActionClick: EI,
    pendingActionId: zR,
    placement: "first_time"
  }))) : TI && b3.push(gue(kKI, {
    onPillClick: EI,
    pills: sE
  })), m0 !== "first_time" && !p0 && K2 && b3.push(K2), m0 === "returning" && b3.push(gue(y$b, {
    activationDisabled: V1,
    items: iA,
    onDismissAction: nm,
    onServerActionClick: f0,
    onStaticActionClick: EI,
    pendingActionId: zR,
    placement: "returning"
  }));
  const j5 = !p0 || TI || m0 !== "hidden",
    G7 = b3.length > 0 ? gue("div", {
      ...{
        0: {
          className: "glass-78zum5 glass-dt5ytf glass-ehausa glass-h8yej3 glass-euugli"
        },
        2: {
          className: "glass-78zum5 glass-dt5ytf glass-ehausa glass-h8yej3 glass-euugli glass-13ly8rp"
        },
        1: {
          className: "glass-78zum5 glass-dt5ytf glass-ehausa glass-h8yej3 glass-euugli glass-exx8yu glass-id0cuv"
        },
        3: {
          className: "glass-78zum5 glass-dt5ytf glass-ehausa glass-h8yej3 glass-euugli glass-exx8yu glass-id0cuv"
        }
      }[!j5 << 1 | !!v6 << 0],
      children: b3
    }) : void 0,
    JF = BZi(bXI, {
      children: [gue(X7i, {
        agentReference: h,
        sendDraftByVoice: gx,
        allowEmptyAttachmentSubmit: !Ln && !rs,
        containerBorderTone: gs,
        applySelectionSideEffects: Ke ? Is : void 0,
        autoFocus: _,
        focusTreatment: "highlight",
        editorPanelFocusedRef: t,
        enableFocusOnType: S === void 0 || k === !0,
        hasExplicitModeOverride: y,
        images: Ol,
        isDragging: U5,
        clearOnReadOnly: !1,
        isReadOnly: $b,
        isMentionItemsLoading: cr,
        maxHeight: Pe ?? kXI,
        mcpServers: Hs,
        mentionItems: _o,
        minHeight: "calc(2 * var(--cursor-line-height-lg) + 2 * var(--cursor-spacing-2))",
        modeOverride: b,
        modelVersion: ce,
        onAttachmentSelect: Ki === "attachments" ? bl : void 0,
        onCloudFileSelect: Ki === "cloud-files" ? m_ : void 0,
        onNativeFileMentionInserted: Cb,
        onConnectMCPServer: Ke ? xa : void 0,
        onRunMCPServerAttentionAction: Ke ? pa : void 0,
        onDrop: C1,
        onEditorReady: Ml,
        onEscape: TT.controller.handleEscape,
        onImageDrop: Ki === "attachments" ? nc : Yo,
        onImageRemove: hl,
        onSaveImageDrawing: Fi,
        onImageSelect: Ki === "image" ? wo : void 0,
        onMentionQueryChange: ar,
        onModeOverrideChange: I,
        onSubmit: OL,
        onToggleMCPServer: Ke ? Ls : void 0,
        onVideoRemove: Kn,
        placeholder: UL,
        plusMenuFilePickerMode: Ki,
        includeDocumentAttachments: !1,
        includeVideoAttachments: Pa,
        primarySubmitAction: "send",
        promptInputRef: me,
        promptInputStylexStyles: F8_,
        requiresCloudCustomModesGate: Ln,
        usesCloudPastChatMentions: Jr,
        resolvePastChatFirstPrompt: Li,
        skillsItems: or,
        slashCommands: Oi,
        statusReactive: SXI,
        submitOverride: FL,
        variant: "expanded",
        videos: Pa ? Zs : void 0,
        voiceState: ac,
        children: o1 ? gue(uk.Header, {
          children: gue(dXv, {})
        }) : null
      }), BZi("div", {
        className: "glass-78zum5 glass-h8yej3 glass-dt5ytf glass-1qjc9v5",
        children: [$h && !Rf && gue(AKI, {
          composerDataHandle: h.composerDataHandle,
          nudge: $h
        }), Zd && !Rf && gue(RKI, {
          composerDataHandle: h.composerDataHandle,
          nudge: Zd
        })]
      })]
    }),
    y3 = OVI({
      isTiledEmptyStateFocused: S
    });
  return BZi("div", {
    className: "glass-1n2onr6 glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-h8yej3 glass-euugli glass-2lwn1j glass-5yr21d glass-dt5ytf glass-6s0dn4 glass-1a2a7pz glass-6ikm8r glass-1odjw0f glass-1nhvcw1 glass-xkpc0c glass-8e5d8q glass-1six2s2 glass-d3ty66",
    "data-component": "agent-panel-empty-state",
    "data-glide": "center",
    ...Fq,
    children: [BZi("div", {
      ref: Ue,
      className: "glass-78zum5 glass-h8yej3 glass-dt5ytf glass-1cy8zhl glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-167g77z glass-2n0i01 glass-1y1aw1k glass-10tli2e glass-10bxx3s glass-2si1gr glass-8bdsdv glass-zs6z2o",
      style: wXI,
      children: [gue("div", {
        className: "glass-78zum5 glass-h8yej3 glass-dt5ytf glass-1cy8zhl glass-2lah0s glass-14kbac9",
        ...lXI,
        children: gue(LVI, {
          environmentSelectorProps: nh,
          promptContent: JF
        })
      }), gue("div", {
        className: "glass-78zum5 glass-h8yej3 glass-euugli glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-2lwn1j glass-dt5ytf glass-1qjc9v5 glass-f6zju3",
        ...cXI,
        children: G7
      })]
    }), y3 ? gue(dKI, {
      concealed: v6,
      visitKey: pe
    }) : null]
  });
}