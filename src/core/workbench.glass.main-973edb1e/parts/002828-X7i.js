function X7i({
  variant: t,
  focusTreatment: e,
  containerBorderTone: n,
  placeholder: i,
  compactPlaceholder: r,
  ariaLabelKind: s,
  showPlaceholderWhenOnlyMentions: o = !1,
  mentionChipPresentation: a,
  promptInputStylexStyles: l,
  modelPickerWrapperPresentation: c,
  dynamicIslandLabel: u,
  dynamicIslandLabelVisibility: d,
  dynamicIslandLabelWidth: h,
  dynamicIslandKeepActive: p,
  dynamicIslandDeactivateOnSubmit: f = !0,
  dynamicIslandContentActivation: g,
  onDynamicIslandActiveChange: _,
  statusReactive: b,
  onStop: y,
  onSubmit: S,
  primarySubmitAction: k,
  promptInputRef: w,
  slashCommands: T,
  mentionItems: I,
  isMentionItemsLoading: A,
  onMentionQueryChange: P,
  resolvePastChatFirstPrompt: M,
  voiceState: N,
  agentReference: O,
  images: U,
  videos: j,
  onImageDrop: $,
  isDragging: H,
  onImageSelect: W,
  onAttachmentSelect: z,
  onCloudFileSelect: K,
  onNativeFileMentionInserted: G,
  plusMenuFilePickerMode: Y = "image",
  includeDocumentAttachments: Q = !0,
  includeVideoAttachments: X = !0,
  onImageRemove: ee,
  onSaveImageDrawing: te,
  onVideoRemove: ie,
  minHeight: re,
  maxHeight: se,
  leadingRowContent: oe,
  trailingRowContent: le,
  hideToolbar: ce = !1,
  toolbarLeftLeadingContent: ae,
  isEditing: de = !1,
  editPillLabel: ue = "Editing",
  editPillTitle: pe = "Editing queued message",
  onEditCancel: me,
  modelVersion: fe,
  skillsItems: be,
  mcpServers: ge,
  onEditorReady: _e,
  children: Ee,
  hasNestedComposerInput: ye = !1,
  onSkillSelected: Te,
  onCreateSideChat: Ce,
  applySelectionSideEffects: De,
  onToggleMCPServer: Re,
  onConnectMCPServer: Me,
  onRunMCPServerAttentionAction: Fe,
  editorPanelFocusedRef: we,
  slashMenuPlacement: $e = "bottom-start",
  hidePlusButton: Le = !1,
  blockingFollowupTrayActive: qe = !1,
  compactOverride: Ue,
  forceMicWhileRunning: Pe,
  onEscape: Oe,
  onFurtherArrowUp: Je,
  onFurtherArrowDown: it,
  onDrop: rt,
  targetWindow: Ke,
  enableFocusOnType: nt = !0,
  focusOnTypeScopeRef: ze,
  onLayoutChange: ct,
  onCompactModeChipLabelsHiddenChange: ht,
  autoFocus: xe = !0,
  onFocusChange: lt,
  onTextChange: He,
  targetPill: Ne,
  requiresCloudCustomModesGate: tt = !1,
  usesCloudPastChatMentions: ot = !1,
  capabilities: gt = sPt,
  preferProvidedPlaceholder: pt = !1,
  allowEmptyAttachmentSubmit: mt,
  sendDraftByVoice: bt,
  agentDisplayName: It,
  isReadOnly: Et = !1,
  clearOnReadOnly: Tt = !0,
  submitOverride: Gt,
  modeOverride: jt,
  hasExplicitModeOverride: Ft = !1,
  onModeOverrideChange: Wt,
  armWindowInitialMenuAccessContext: nn = !1
}) {
  const tn = eL(),
    gn = Ke ?? tn?.ownerDocument.defaultView ?? Ut,
    [Tn, In] = aPt(null);
  YfC(O.header.id, Tn);
  const en = JDe(Et),
    wn = JDe(0),
    fn = !gt.modes,
    xn = !gt.modelSelection || iAs(O),
    di = gt.mcp ? ge : void 0,
    Vn = VgC(gt, I),
    Ti = lFn({
      agentReference: O,
      statusReactive: b
    }),
    hi = O.composerDataHandle,
    Ai = Qe(Vu),
    Ci = K5i(),
    un = JBe(),
    Ln = JDe(null),
    {
      mcpConnectProgressByServerId: Jn,
      setMcpConnectProgressByServerId: Pi,
      clearMCPServerProgress: Mi,
      handleMCPServerToggle: $n,
      handleMCPServerConnect: Nn
    } = xhC({
      onToggleMCPServer: Re,
      onConnectMCPServer: Me
    }),
    {
      insertPromptMention: Gn,
      tryHandleSelectionPasteMention: Ei,
      resolveMentionChip: Pn,
      handleMentionSelect: An,
      updateMcpMentionChipStatuses: zn
    } = GmC({
      promptInputRef: w,
      mcpServers: di,
      allowedSelectionPasteUriSchemes: gpc,
      handleMCPServerToggle: $n,
      handleMCPServerConnect: Nn
    }),
    kn = BpC(w, O),
    Di = (U?.length ?? 0) > 0 || (j?.length ?? 0) > 0,
    on = mt ?? (O.header.source === "cloud" ? (U?.length ?? 0) > 0 : !_b(O.workspaceIdentifier)),
    {
      handleSubmitWithHistory: Xt
    } = DgC({
      agentReference: O,
      promptInputRef: w,
      promptHistory: kn,
      hasAttachmentMedia: Di,
      onSubmit: S,
      submitOverride: Gt
    }),
    vn = JDe(!1),
    Hn = jo(U),
    Rn = jo(ee),
    Bn = JDe([]),
    {
      markImageAddedByUser: Hi,
      markIfContainsImageFile: vi,
      handleImageDropWithUndo: nr,
      logDevPasteNoop: $i
    } = ZfC({
      imagePasteIsMostRecentActionRef: vn,
      undoneImageFilesRef: Bn,
      onImageDrop: $
    }),
    mi = k7(Aa => {
      vn.current = !0, $?.([Aa]);
    }, [$]),
    _r = jo(mi),
    rs = k7(Aa => {
      Aa.length > 0 && Hi(), W?.(Aa);
    }, [Hi, W]);
  o7e(() => {
    if (!Tn) return;
    const Aa = ({
      transaction: vm
    }) => {
      vn.current = !1;
      const ng = vm.meta;
      Object.keys(ng ?? {}).some(YA => YA.startsWith("history$")) || (Bn.current = []);
    };
    return Tn.on("update", Aa), () => {
      Tn.off("update", Aa);
    };
  }, [Tn]), IQv(() => {
    t !== "dynamic-island" || !de || w.current?.focus({
      dynamicIslandActivation: "instant"
    });
  }, [de, w, t]);
  const As = Qe(Zr),
    Wr = JDe(null),
    [Ji, gs] = aPt(!1),
    [zs, Jr] = aPt(!1),
    [mo, ml] = aPt(!1),
    [Pa] = aPt(() => new b0s()),
    Or = $fC(O.header.id),
    go = JDe(void 0),
    {
      finalizePostPickerModelWarning: $s,
      openModelPicker: ha,
      openModelSelectionPicker: Jo,
      handleModelPickerOpenChange: Ol,
      handleModelPickerClose: Zs,
      handleModelPickerInteraction: io
    } = xXv({
      agentReference: O,
      composerDataHandle: hi,
      promptInputRef: w,
      modelPickerHandleRef: Wr,
      hideModelControls: xn,
      modelSelectionOpenBlockedTooltipRef: go,
      postPickerModelWarningController: Pa,
      setModelPickerOpen: gs,
      setPostPickerModelWarning: Or
    }),
    Yo = ngC({
      promptInputRef: w,
      focusOnTypeScopeRef: ze,
      rootRef: Ln,
      readyEditor: Tn
    }),
    nc = Qe(Om),
    wo = Qe(Sb),
    bl = Qe(hk),
    hl = Qe(S7),
    Fi = Qe(a_),
    Kn = Qe(_n),
    dr = Qe(el),
    Gr = jh(TEt),
    es = Qe(v$),
    Si = Qe(LG),
    Bs = Qe(RV),
    Cr = Qe(Lc),
    Hr = Qe(eb),
    Us = Qe(BC),
    _o = Qe(oa),
    Li = Qe(Y_),
    cr = Qe(J_),
    ar = s6(O, Oc.Composer),
    Ki = BhC(ar, nc),
    _s = jxs(ar, O.header.id),
    Hs = Np(ar, J_),
    Is = $y(ar, L0),
    Ls = O.header.source === "cloud" ? void 0 : O.composerDataHandle.composerId,
    xa = Hs ?? cr,
    pa = Qe(iu),
    yl = Qe(jC),
    fr = Qe(ts),
    Qa = Qe(Pr),
    mc = O.header.source !== "cloud" && !_b(O.workspaceIdentifier),
    Fc = xL(() => ({
      clipboardService: wo,
      fileDialogService: hl,
      fileService: Fi,
      notificationService: dr,
      storageService: Ai
    }), [wo, hl, Fi, dr, Ai]),
    {
      getFullscreenActions: ac,
      handlePastedSlashCommandSelect: Bu,
      renderPastChatTooltip: Qd,
      renderPastChatIcon: dd,
      resolvePastChatChipIcon: wd,
      resolvePastChatSelection: Zd,
      trackMultitaskSlashEntry: $h
    } = RgC({
      agentReference: O,
      imageActionServices: Fc,
      resolvePastChatFirstPrompt: M,
      applySelectionSideEffects: De,
      onSkillSelected: Te
    }),
    eo = Qe(SR),
    Vl = Qe(TV),
    Ms = Np(ar, SR),
    da = Np(ar, TV),
    fl = Ms ?? eo,
    ya = da ?? Vl,
    yc = Qe(r9),
    jd = Np(ar, r9),
    Tm = jh(xG),
    Hd = Np(ar, xG) ?? Tm,
    fm = jd ?? yc,
    xf = Qe(qxs),
    C_ = Qe(Gx),
    bo = ckl({
      experimentService: Qa,
      requiresCloudCustomModesGate: tt || O.header.source === "cloud",
      disableExposureLog: !1
    }),
    {
      resolvedPinnedSkillIdSet: cp,
      toggleSkillPin: Ag
    } = MYv(be),
    jv = Qe(Iw),
    _g = Qe(Mh),
    Zg = Qe(B7i),
    ga = Qe(ia),
    {
      handleSlashMenuTelemetry: th,
      handleMentionMenuTelemetry: Hh
    } = vgC({
      agentReference: O,
      analyticsService: As,
      armWindowInitialMenuAccessContext: nn,
      authenticationService: fr,
      menuAccessContextService: Zg,
      metricsService: _g
    }),
    lb = vYv(),
    s1 = xL(() => lb ? vr ? "\u2318\u23CE" : "Ctrl+Enter" : "Enter", [lb]),
    {
      pluginMenuState: yv,
      pluginMenuPlugins: $v,
      pluginMenuIsLoading: qy,
      pluginMenuHasLoaded: V1,
      pluginMenuQuery: fy,
      pluginSlashCommands: pS,
      closePluginMenu: o1,
      openPluginMenu: Af,
      handlePluginSelected: Cb,
      handleBrowseMarketplaceFromPluginMenu: C1,
      syncPluginMenuQueryFromText: m_
    } = upC({
      promptInputRef: w,
      composerDataHandle: O.composerDataHandle,
      pluginsProviderService: C_,
      cursorAuthenticationService: fr,
      onBrowseMarketplace: () => {
        un({
          openTab: "plugins"
        });
      }
    }),
    Qm = oe0({
      source: O.header.source,
      targetEnvironmentType: O.header.targetEnvironment.type
    }),
    Qf = yb("cloud_agent_plugins", Qm),
    {
      cloudPluginSkillCommands: bf,
      refreshCloudPluginSkillCommands: pg
    } = whC({
      enabled: Qm && Qf,
      useReplica: O.header.source === "cloud",
      agentSource: O.header.source,
      targetKind: ae0(O.header.targetEnvironment)
    }),
    rf = xL(() => he0({
      cloudPluginSkillCommands: bf,
      slashCommands: T
    }), [bf, T]),
    Ed = xL(() => pe0(be, bf), [bf, be]),
    zm = xL(() => {
      const Aa = new Map(),
        vm = new Map();
      if (!bo) return {
        customModeDisplayById: Aa,
        customModeIdBySkillKey: vm
      };
      for (const ng of Ed) {
        const ty = jgC(ng);
        ty !== void 0 && (Aa.set(ty.id, ty), vm.set(ng.id, ty.id), vm.set(ng.label, ty.id), ng.commandName !== void 0 && vm.set(ng.commandName, ty.id));
      }
      return {
        customModeDisplayById: Aa,
        customModeIdBySkillKey: vm
      };
    }, [Ed, bo]),
    {
      customModeDisplayById: Rg,
      customModeIdBySkillKey: Tb
    } = zm,
    B_ = xL(() => di?.map(Aa => Aa.pluginId !== void 0 ? {
      ...Aa,
      trayRowActions: [$zl(Aa.pluginId, Ci)]
    } : Aa), [di, Ci]),
    {
      anchoredTrays: f_,
      decorateMentionItems: $c,
      decorateSlashCommands: tm,
      slashRankingContext: Ld
    } = Iuv({
      config: MQv,
      rankingEnabled: !Et || ye,
      rowActions: {
        workspaceContextService: xa,
        cursorRulesService: fl,
        cursorCommandsService: ya,
        userHomeUri: fm.resolvedUserHome,
        fileExists: Hd ? Aa => Hd.exists({
          uri: Aa,
          composerData: void 0
        }) : void 0,
        onOpenPluginMarketplace: Ci
      }
    }),
    {
      hashMenu: Df
    } = uiv({
      agentReference: O,
      isEligible: !0
    }),
    gm = k7((Aa, vm) => {
      Aa.slashSubject !== void 0 && xf.record({
        action: "selected",
        entryMethod: "menu",
        subject: Aa.slashSubject,
        occurredAtMs: Date.now(),
        surface: "glass_slash_tray"
      }), De?.(Aa, Te);
    }, [De, Te, xf]),
    Nf = k7(Aa => bdv(Hr, Aa), [Hr]),
    a1 = nvC(O, {
      commandService: pa,
      environmentService: yl,
      openerService: Hr,
      workspaceContextService: xa,
      canvasMentionProvider: Gr,
      notificationService: dr
    }),
    Er = evC({
      agentReference: O,
      commandService: pa,
      cursorRulesService: eo,
      cursorCommandsService: Vl,
      openerService: Hr,
      environmentService: yl,
      workspaceContextService: cr,
      rootPathService: yc,
      composerFileService: Tm
    }),
    Go = tvC(ya),
    Wi = k7((Aa, vm) => {
      N.handleEditorChange(Aa, vm), m_(Aa), kn.handleContentChange(), He?.(Aa), Ls !== void 0 && Aa.length > 0 && Is?.requestSendPrewarm(Ls, "typing");
    }, [Is, He, kn, Ls, m_, N]),
    Dn = k7(Aa => {
      Aa.setEditable(!Et), In(Aa), _e?.(Aa), xe && !Et && Aa.view.focus();
    }, [xe, Et, _e]);
  o7e(() => {
    if (!Tn) return;
    const Aa = en.current;
    en.current = Et, Et && Tt && !Aa && (Tn.setEditable(!0), Tn.commands.clearContent(!0)), Tn.setEditable(!Et), Et && Tn.view.dom.blur();
  }, [Tn, Et, Tt]);
  const Oi = FQv,
    {
      resolveMentionTooltip: or
    } = YmC({
      anchoredMentionPreviewPlugins: Oi
    }),
    ns = k7(async Aa => {
      const vm = w.current?.editor;
      return vm ? Ei(vm, Aa) : !1;
    }, [w, Ei]);
  OpC(w, we, gn, ns, nt && !Et, ze);
  const {
      menu: Ea,
      openMenu: xo
    } = Dks(),
    va = k7(Aa => {
      const vm = Tn ?? w.current?.editor;
      return vdv(Aa, vm, {
        clipboardService: wo,
        openMenu: xo,
        onPasteImage: ng => nr([ng], "paste"),
        tryHandleSelectionPaste: Ei,
        logDevPasteNoop: $i
      });
    }, [wo, nr, $i, xo, w, Tn, Ei]),
    Ml = JDe(new Set()),
    sd = k7(Aa => {
      if (Aa.kind === "connect") {
        Nn(Aa.serverId, Aa.authorizationUrl);
        return;
      }
      if (Ml.current.has(Aa.serverId)) return;
      const vm = {
          kind: Aa.kind,
          serverId: Aa.serverId
        },
        ng = Fe?.(vm);
      if (ng === void 0) {
        dr.error("This MCP action is unavailable.");
        return;
      }
      Ml.current.add(Aa.serverId), Aa.kind === "retry" && Pi(ty => ({
        ...ty,
        [Aa.serverId]: "checking"
      })), ng.catch(ty => {
        dr.error(ty instanceof Error ? ty.message : "Failed to run the MCP action.");
      }).finally(() => {
        Ml.current.delete(Aa.serverId), Aa.kind === "retry" && Mi(Aa.serverId);
      });
    }, [Mi, Nn, dr, Fe]);
  o7e(() => {
    const Aa = jv.onDidChangeServerStatus(({
      identifier: vm,
      status: ng
    }) => {
      zn(new Map([[TKt(vm), ng.type]]));
    });
    return () => Aa.dispose();
  }, [jv, zn]), o7e(() => {
    if (!di || di.length === 0) return;
    const Aa = new Map();
    for (const vm of di) Aa.set(TKt(vm.id), WEf(vm));
    zn(Aa);
  }, [di, zn]);
  const hh = k7(() => {
      pa.executeCommand(hP, {
        openTab: "mcp"
      });
    }, [pa]),
    [Qp, $f] = aPt(0),
    $b = zl(O.composerDataHandle, Aa => Aa?.data.editingBubbleId),
    Sl = JDe(void 0);
  o7e(() => {
    Sl.current !== void 0 && $b === void 0 && $f(vm => vm + 1), Sl.current = $b;
  }, [$b]);
  const sl = CYv({
      agentReference: O,
      modelConfigService: Ki,
      refreshKey: (fe ?? 0) * 1e3 + Qp,
      isPickerOpen: Ji || zs
    }),
    yf = xL(() => sl.experimentalModelToggle.showToggle ? {
      enabled: sl.experimentalModelToggle.isEnabled,
      displayName: sl.experimentalModelToggle.catalog.displayName ?? sl.experimentalModelToggle.catalog.modelId,
      onEnabledChange: sl.experimentalModelToggle.setEnabled
    } : void 0, [sl.experimentalModelToggle]),
    sf = AXv({
      composerDataHandle: hi,
      postPickerModelWarningController: Pa,
      modelPickerProps: sl
    }),
    Rf = xL(() => BGr(sl.displayConfiguration, sl.models), [sl.displayConfiguration, sl.models]);
  go.current = Rf, o7e(() => {
    Rf !== void 0 && (zs && ($s("inline"), Jr(!1)), Ji && ($s("toolbar"), gs(!1)));
  }, [Rf, zs, Ji, $s]);
  const {
    handleCycleHotkeyParameter: l1,
    onMaxModeConfirmed: Gk,
    onViewPricing: wI
  } = sl;
  o7e(() => {
    if (sl.limitHitStatusForModelPicker !== void 0) return Bs.addConsumer(), Bs.refetch(!1), () => {
      Bs.removeConsumer();
    };
  }, [sl.limitHitStatusForModelPicker, Bs]);
  const Eb = zl(Bs, Aa => BQt(Aa.nextUpgrade())),
    Gw = zks(Eb, fr.membershipType()),
    GC = oLi(fr.membershipType()),
    TT = xL(() => {
      if (sl.limitHitStatusForModelPicker !== void 0) return {
        title: XOl(Gw),
        description: YOl(Gw, GC),
        ctaLabel: "Get More Usage",
        onGetMoreUsage: () => ml(!0)
      };
    }, [GC, Gw, sl.limitHitStatusForModelPicker]),
    p0 = k7(() => {
      if (xn) return !1;
      const Aa = l1();
      return Aa && w.current?.focus(), Aa;
    }, [l1, xn, w]);
  JgC({
    composerId: hi.composerId,
    isOpen: Ji || zs,
    onCycleHotkeyParameter: p0,
    onOpen: Jo,
    promptInputRef: w
  });
  const CI = Op(THl),
    fx = Op(Dev),
    m0 = Op(ltv),
    TI = xL(() => {
      if (!(t !== "dynamic-island" || u !== void 0 || !fx)) return fx;
    }, [u, fx, t]),
    sE = xL(() => {
      const Aa = sl.initialSelections[0];
      return Aa ? sl.models.find(ng => ng.name === Aa.modelId)?.parameterDefinitions.find(ng => ng.isCycleableByHotkey === !0 && pyi(ng) > 1)?.name : void 0;
    }, [sl.initialSelections, sl.models]),
    EI = xL(() => {
      if (Rf === void 0 && !(!m0 || !sE)) return [...(CI ? [{
        id: "select-model",
        label: "Select Model",
        shortcut: CI
      }] : []), {
        id: "cycle-model-parameter",
        label: `Cycle ${sE}`,
        shortcut: m0
      }];
    }, [m0, sE, Rf, CI]),
    qR = Rf ?? (m0 && sE ? void 0 : "Select Model"),
    iA = Rf !== void 0 ? void 0 : CI,
    nm = k7(() => {
      Yo.setFocused(!0), lt?.(!0), !Et && O.header.source === "cloud" && (Us.wakeCloudAgentPod(O.header.id, {
        agentStatus: O.header.status.value
      }), O.agentEnvironment.warmMentionSources?.()), !Et && Ls !== void 0 && Is?.requestSendPrewarm(Ls, "input_focus");
    }, [Is, O.agentEnvironment, O.header.id, O.header.source, O.header.status, Us, Et, lt, Yo, Ls]),
    f0 = k7(() => {
      Yo.setFocused(!1), lt?.(!1);
    }, [lt, Yo]),
    {
      pendingMode: zR,
      setPendingMode: NL,
      pendingSlashCommand: II,
      consumePendingSlashCommand: yo
    } = e6s(),
    fc = O.header.source === "draft",
    nh = zl(O, Aa => Aa?.composerDataHandle.data.unifiedMode),
    Em = Pme(dW),
    Vf = xL(() => GpC({
      forceMicWhileRunning: Pe,
      composerUnifiedMode: nh,
      queueDefaultBehavior: Em
    }), [Pe, nh, Em]),
    Qv = zYv(O.header),
    c1 = xL(() => fOn(Qv), [Qv]),
    U_ = gVl({
      composerUnifiedMode: nh,
      pendingMode: zR,
      modeOverride: jt,
      hasExplicitModeOverride: Ft,
      isDraftAgent: fc,
      multitaskEnabled: c1.multitaskEnabled
    }),
    rA = JDe(void 0),
    oE = zl(O.composerDataHandle, Aa => Aa?.data.activeCustomMode?.mode ?? null),
    g0 = bo ? oE : null,
    f6 = g0?.id ?? null,
    {
      applyMode: LL,
      resolveCustomModeForDisplay: g3,
      applyModeSelection: V2
    } = UmC({
      agentReference: O,
      customModesAvailable: bo,
      customModeDisplayById: Rg,
      effectiveActiveCustomModeForDisplay: g0,
      onModeOverrideChange: Wt,
      isDraftAgent: fc,
      setPendingMode: NL,
      selectedMode: U_,
      modeOptions: c1
    }),
    XM = zl(O.composerDataHandle, Aa => {
      const vm = Aa?.data;
      return vm ? hOi(vm) : !1;
    }),
    F5 = xL(() => {
      if (fn) return [];
      const Aa = [];
      return U_ && Aa.push(U_), f6 && Aa.push(f6), Aa;
    }, [f6, fn, U_]),
    OL = xL(() => {
      const Aa = [];
      for (const vm of F5) {
        const ng = g3(vm);
        if (ng) {
          Aa.push(QYk(ng));
          continue;
        }
        const ty = tFi(vm, c1);
        ty && Aa.push({
          id: vm,
          label: ty.label,
          icon: ty.icon,
          color: ty.color,
          description: ty.description
        });
      }
      return Aa;
    }, [c1, g3, F5]),
    gx = fn ? null : f6 ?? U_ ?? null,
    FL = xL(() => {
      const Aa = g3(gx);
      return Aa ? {
        label: Aa.label,
        placeholder: void 0,
        description: Aa.description
      } : gx ? tFi(gx, c1) ?? null : null;
    }, [gx, c1, g3]),
    QF = xL(() => fn ? [] : fVl(c1), [c1, fn]),
    v3 = k7(Aa => {
      V2(Aa, "plus_menu"), w.current?.focus();
    }, [V2, w]),
    ET = k7(Aa => {
      if (!bo) return;
      const vm = tt || O.header.source === "cloud",
        ng = Tb.get(Aa.id) ?? Tb.get(Aa.name),
        ty = ng !== void 0 ? g3(ng) : void 0,
        YA = HgC({
          command: Aa,
          mappedCustomMode: ty,
          requiresCloudResolvableCustomMode: vm
        });
      if (YA === void 0) return;
      const Y2 = Aa.badgeAppearance !== void 0 ? {
          ...YA,
          badgeAppearance: Aa.badgeAppearance
        } : YA,
        XA = O.composerDataHandle.data.activeCustomMode;
      if (Y2 !== void 0 && XA !== null && XA !== void 0 && gCf(XA.mode, Y2)) {
        const T_ = XA.mode.badgeAppearance;
        Aa.badgeAppearance !== void 0 && (T_ == null || T_.icon !== Aa.badgeAppearance.icon || T_.colorId !== Aa.badgeAppearance.colorId) && O.composerDataHandle.setData("activeCustomMode", {
          ...XA,
          mode: {
            ...XA.mode,
            badgeAppearance: Aa.badgeAppearance
          }
        });
        return;
      }
      V2(YA.id, "slash_menu", Y2);
    }, [O, V2, Tb, bo, tt, g3]),
    _3 = xL(() => fn ? [] : ddv({
      selectedMode: U_,
      onModeSelect: vm => {
        if (!vm) {
          U_ && V2(U_, "slash_menu");
          return;
        }
        $h(vm), V2(vm, "slash_menu");
      },
      onModeApply: vm => {
        $h(vm), LL(vm);
      },
      modeOptions: c1
    }), [LL, V2, c1, fn, U_, $h]),
    BL = xL(() => {
      const Aa = sl.initialSelections[0];
      if (Aa) return RHt(Aa, sl.models);
    }, [sl.initialSelections, sl.models]) ?? "Select a new model",
    k9 = xL(() => ({
      id: "glass-action-model",
      name: "model",
      description: BL,
      omitDescriptionFromSearch: !0,
      type: "action",
      sectionTitle: "Open",
      trayCategory: "shortcut",
      leadingIcon: "cube-transparent",
      onAction: () => {
        ha();
      }
    }), [BL, ha]),
    B5 = xL(() => sl.lockedModelPicker !== void 0 ? [] : sl.models.filter(Aa => Aa.name.length > 0 && Aa.name !== "default" && Aa.defaultOn).map(Aa => {
      const vm = Aa.clientDisplayName ?? Aa.name,
        ng = () => {
          const ty = O.composerDataHandle,
            YA = ty.data.unifiedMode === "background" ? "background-composer" : void 0,
            Y2 = ty.data.modelConfig.maxMode,
            XA = Ki.resolveModelParametersForSubmission(Aa.name, void 0, Y2);
          Ki.setModelConfigForComposer(ty, {
            selectedModels: [{
              modelId: Aa.name,
              parameters: XA
            }]
          }, YA, {
            updateGlobalConfig: !0
          }), $f(T_ => T_ + 1);
        };
      return {
        id: `glass-model-${Aa.name}`,
        name: vm,
        description: void 0,
        tooltip: () => qgC({
          displayName: vm,
          maxMode: sl.initialMaxMode === !0,
          model: Aa
        }),
        type: "action",
        leadingIcon: GgC(Aa.name),
        sectionTitle: "Models",
        onAction: ng,
        onPasteApply: ng
      };
    }), [O, sl.initialMaxMode, sl.lockedModelPicker, sl.models, Ki]),
    Oq = xL(() => TmC({
      eligible: mc,
      onAction: () => {
        T3g({
          composerHandle: O.composerDataHandle,
          composerModesService: bl,
          notificationService: dr
        });
      }
    }), [O, bl, dr, mc]),
    w9 = xL(() => EmC({
      hasExistingConversation: XM
    }), [XM]),
    PK = yb("cloud_agent_side_chats", O.header.source === "cloud"),
    g6 = WgC(O.header, ot),
    K2 = yb("cloud_agent_bc_id_attachment", g6),
    W7 = !g6 || K2,
    U5 = O.header.subagentParentId?.trim() || void 0,
    Fq = U5 !== void 0 ? _o.getAgentHeader(U5) : void 0;
  Gm(O.header.isProject), Gm(Fq?.isProject);
  const UL = xOi({
      header: O.header,
      parentHeader: Fq
    }),
    b3 = xL(() => ImC({
      cloudSideChatsEnabled: PK,
      agentHeader: O.header,
      hasExistingConversation: XM,
      isProjectChatSurface: UL,
      onCreateSideChat: Ce
    }), [O.header, PK, XM, UL, Ce]),
    v6 = !xn && sl.lockedModelPicker === void 0,
    j5 = xL(() => xmC({
      decorateSlashCommands: tm,
      modeSlashCommands: _3,
      includeModelSlashCommands: v6,
      modelSlashCommand: k9,
      perModelSlashCommands: B5,
      runEverythingSlashCommand: Oq,
      summarizeSlashCommand: w9,
      sideChatSlashCommand: b3,
      pluginSlashCommands: pS,
      visibleCloudPluginSkillSlashCommands: rf,
      skillSlashCommands: T
    }), [tm, _3, v6, k9, B5, Oq, w9, b3, pS, rf, T]),
    G7 = xL(() => $c(Vn), [Vn, $c]),
    {
      pendingStatusText: JF,
      refresh: y3
    } = Auv(O.agentEnvironment),
    qa = xL(() => ({
      items: G7,
      loading: A,
      pendingStatusText: JF,
      onQueryChange: P,
      refresh: y3,
      onSelect: An,
      renderPastChatTooltip: Qd,
      renderPastChatIcon: dd,
      resolve: Pn,
      resolveMentionTooltip: or,
      resolvePastChatChipIcon: wd,
      resolvePastChatSelection: Zd,
      showPastChatMentions: W7
    }), [An, A, G7, JF, y3, P, dd, Qd, Pn, or, wd, Zd, W7]),
    Lf = jo(j5);
  o7e(() => {
    if (!Tn) return;
    const Aa = () => {
        if (!vn.current) return !1;
        vn.current = !1;
        const T_ = Hn.current ?? [],
          qP = T_[T_.length - 1];
        if (qP && Rn.current) {
          const $5 = qP.file;
          return $5 && Bn.current.push($5), Rn.current(qP.id), !0;
        }
        return !0;
      },
      vm = () => {
        if (Bn.current.length === 0 || Tn.can().redo()) return !1;
        const T_ = Bn.current.pop();
        return T_ ? (_r.current(T_), !0) : !1;
      },
      ng = T_ => {
        const qP = Sxr(T_);
        if (qP === "undo" && Aa()) {
          T_.preventDefault(), T_.stopPropagation();
          return;
        }
        if (qP === "redo" && vm()) {
          T_.preventDefault(), T_.stopPropagation();
          return;
        }
        if (!mYv(T_)) {
          wn.current++;
          return;
        }
        T_.preventDefault(), T_.stopPropagation();
        const $5 = ++wn.current;
        wo.readText().then(t4 => {
          if (wn.current !== $5) {
            $i("shiftPaste.staleRequest");
            return;
          }
          const tj = vDn(t4);
          if (tj.length === 0) {
            $i("shiftPaste.emptyAfterNormalize");
            return;
          }
          Tn.commands.focus(), Tn.view.pasteText(tj);
        }).catch(() => {
          $i("shiftPaste.clipboardReadFailed");
        });
      },
      ty = T_ => {
        const qP = ++wn.current,
          $5 = T_.clipboardData?.files;
        if ($5 && $5.length > 0) {
          const T9 = [],
            nj = [];
          for (const bu of Array.from($5)) {
            const Im = koe(bu),
              Sv = Im ? st.file(Im) : void 0;
            (Y === "attachments" ? Nzl(bu, Sv, {
              includeConversionImageAttachments: !0,
              includeVideoAttachments: X
            }) : Hut(bu, Sv)) ? nj.push(bu) : Sv !== void 0 && (Y !== "attachments" || !Bxs(bu, Sv)) && T9.push(Sv);
          }
          if (nj.length > 0 && T9.length === 0) {
            T_.preventDefault(), T_.stopPropagation(), $?.(nj, "paste"), vi(nj);
            return;
          }
          T9.length > 0 && (T_.preventDefault(), T_.stopPropagation(), nj.length > 0 && $?.(nj, "paste")), T9.length > 0 && G5i(Tn, T9, Fi, bu => cr.getWorkspaceFolder(bu) ? cr.asRelativePath(bu) : void 0, {
            importResource: _s,
            ...Lzl(Array.from($5), G)
          }).then(bu => {
            wn.current === qP && (bu > 0 ? Tn.commands.focus() : $i("filePaste.noMentionsInserted"));
          }).catch(() => {
            $i("filePaste.asyncHandlerFailed");
          });
          return;
        }
        const t4 = T_.clipboardData?.getData("text/plain") ?? T_.clipboardData?.getData("text") ?? "";
        if (u6a(Tn, t4)) {
          T_.preventDefault(), T_.stopPropagation();
          return;
        }
        const tj = /^\/(add|remove)-plugin(?:\s+|$)([\s\S]*)$/.exec(t4);
        if (!tj) {
          const T9 = $pC(t4, Lf.current);
          if (T9) {
            T_.preventDefault(), T_.stopPropagation(), HpC(Tn, T9, Bu);
            return;
          }
          const nj = Sv => {
            const EN = g3p(Sv);
            return EN ? (Gn(Tn, {
              uuid: xi(),
              label: EN.label,
              plainText: EN.plainText,
              mentionType: "clipboard"
            }), !0) : !1;
          };
          if (!eRl({
            lastCopyData: Li.lastCopyData,
            pastedText: t4,
            allowedUriSchemes: gpc
          })) {
            nj(t4) && (T_.preventDefault(), T_.stopPropagation());
            return;
          }
          T_.preventDefault(), T_.stopPropagation();
          const Im = vDn(t4);
          Ei(Tn, t4).then(Sv => {
            wn.current !== qP || Sv || nj(Im) || (Im.length > 0 ? (Tn.commands.focus(), Tn.view.pasteText(Im)) : $i("selectionPaste.fallbackEmptyAfterNormalize"));
          }).catch(() => {
            $i("selectionPaste.asyncHandlerFailed");
          });
          return;
        }
        const RQ = `${tj[1]}-plugin`,
          LK = pS.find(T9 => T9.name === RQ);
        if (!LK) return;
        T_.preventDefault(), T_.stopPropagation(), aGt(Tn, LK);
        const Mue = tj[2]?.replace(/^\s+/, "") ?? "";
        Mue.length > 0 && Tn.chain().focus().insertContent(Mue).run(), Af(tj[1], {
          initialQuery: Mue
        });
      },
      YA = Tn.view.dom,
      Y2 = T_ => {
        if (T_.target !== YA) return;
        const qP = Reflect.get(T_, "detail");
        if (typeof qP != "object" || qP === null) return;
        const $5 = Reflect.get(qP, "command");
        ($5 === "undo" ? Aa() : $5 === "redo" ? vm() : !1) && (T_.preventDefault(), T_.stopImmediatePropagation(), T_.stopPropagation());
      },
      XA = YA.ownerDocument;
    return XA.addEventListener(kxr, Y2, !0), YA.addEventListener("keydown", ng, !0), YA.addEventListener("paste", ty, !0), () => {
      XA.removeEventListener(kxr, Y2, !0), YA.removeEventListener("keydown", ng, !0), YA.removeEventListener("paste", ty, !0);
    };
  }, [wo, Fi, Bu, _s, X, Gn, $i, vi, $, G, Y, Af, pS, Tn, Ei, Li, cr]), o7e(() => {
    if (!II || II.targetComposerId !== void 0 && II.targetComposerId !== O.composerDataHandle.composerId) return;
    const Aa = () => {
      const vm = w.current?.editor;
      if (!vm) return !1;
      const ng = II.command,
        ty = II.autoSubmit === !0,
        YA = Y2 => As.trackEvent("glass.pending_slash_command_applied", {
          command: ng.name,
          autoSubmit: ty,
          submitOutcome: Y2
        });
      return II.replaceExistingContent && w.current?.clear(), Dqr(vm, ng, II.trailingText), yo(), setTimeout(() => {
        const Y2 = w.current?.editor;
        if (!Y2) {
          ty && YA("skipped_no_editor");
          return;
        }
        if (aOa(Y2), ty) {
          const XA = w.current?.getSubmitData();
          XA && (XA.hasCommands || XA.hasText) ? (Xt(XA), YA("submitted")) : YA("skipped_empty_submit_data");
        } else YA("not_requested");
      }, 0), !0;
    };
    if (!Aa()) {
      const vm = H1(() => Aa());
      return () => vm.dispose();
    }
  }, [II, O.composerDataHandle.composerId, yo, w, Xt, As]);
  const xI = Ne?.onClose,
    qw = t !== "expanded",
    QM = xL(() => gx ? () => V2(gx, "mode_pill") : qw ? xI : void 0, [gx, V2, xI, qw]),
    MK = k7((Aa, vm) => {
      const ng = ac(vm);
      ng.length !== 0 && (Aa.preventDefault(), Aa.stopPropagation(), xo({
        point: {
          x: Aa.clientX,
          y: Aa.clientY
        },
        ariaLabel: "Image actions",
        sections: Nks(ng)
      }));
    }, [ac, xo]);
  o7e(() => {
    const Aa = O.composerDataHandle.composerId;
    return b6i(Aa, "main", {
      focus: vm => {
        w.current?.focus(vm?.focusMode === "instant" ? {
          dynamicIslandActivation: "instant"
        } : void 0);
      },
      isFocused: () => w.current?.editor?.view?.hasFocus?.() ?? !1,
      ...OmC({
        modes: !fn,
        selectedMode: U_ ?? void 0,
        modeOptions: c1,
        applyMode: LL,
        questionnaireCard: () => CK0(Aa, "questionnaire", gn),
        visitedCardRef: rA,
        focusPrompt: () => w.current?.focus()
      }),
      insertMentions: vm => {
        const ng = w.current?.editor;
        if (ng) for (const ty of vm) Gn(ng, ty);
      },
      insertText: vm => w.current?.insertText(vm, {
        asWord: !0
      }),
      insertSlashCommand: (vm, ng) => {
        const ty = w.current?.editor;
        if (!ty) return;
        const YA = ng?.replaceCommandIds;
        if (YA?.length) {
          const Y2 = new Set(YA),
            XA = [];
          if (ty.state.doc.descendants((T_, qP) => {
            T_.type.name === Ghe && Y2.has(String(T_.attrs.id ?? "")) && XA.push({
              from: qP,
              to: qP + T_.nodeSize
            });
          }), XA.length > 0) {
            const T_ = ty.chain();
            for (const qP of XA.reverse()) T_.deleteRange(qP);
            T_.run();
          }
        }
        Dqr(ty, vm), aOa(ty);
      },
      agentId: O.header.id,
      voiceOwnerId: N.voiceOwnerId
    }, gn);
  }, [O, LL, c1, fn, Gn, w, U_, gn, N.voiceOwnerId]);
  const Tue = k7(Aa => {
      vn.current = !1, Bn.current = [], ee?.(Aa), w.current?.focus();
    }, [ee, w]),
    DK = k7(Aa => {
      ie?.(Aa), w.current?.focus();
    }, [ie, w]),
    Bq = k7(Aa => {
      if (!Aa.url) return;
      const vm = Ln.current?.ownerDocument ?? w.current?.editor?.view.dom.ownerDocument ?? gn?.document;
      if (!vm) return;
      const ng = vm.body;
      LQt({
        videoUrl: Aa.url,
        title: Aa.name,
        instantiationService: Kn,
        portalElement: ng,
        document: ng.ownerDocument
      });
    }, [Kn, w, gn]),
    TQ = k7(Aa => {
      const vm = Array.from(Aa.dataTransfer.files).filter(ty => !ty.type.startsWith("image/")),
        ng = Y === "attachments" ? vm.filter(ty => uOn(ty, void 0, {
          includeDocumentAttachments: Q,
          includeVideoAttachments: X
        })) : vm.filter(ty => Hut(ty));
      ng.length > 0 && nr(ng), rt?.(Aa);
    }, [rt, nr, Q, X, Y]),
    S3 = k7(() => Tn ?? w.current?.editor ?? void 0, [w, Tn]),
    rSe = uuv(w, z, {
      getEditor: S3,
      importResource: _s,
      includeDocumentAttachments: Q,
      includeVideoAttachments: X,
      onNativeFileMentionInserted: G
    }),
    $fe = k7(Aa => {
      vi(Aa), rSe?.(Aa);
    }, [vi, rSe]),
    [JU, EQ] = aPt(!1),
    [zee, Hfe] = aPt(!1),
    {
      updateCompactModeChipLabels: sSe,
      updateCompactShortPlaceholder: Eue
    } = sgC({
      isCompactLike: qw,
      setCompactModeChipLabelsHidden: EQ,
      setCompactShortPlaceholder: Hfe
    }),
    jre = jo(ct),
    Iue = jo(ht);
  IQv(() => {
    Iue.current?.(JU);
  }, [JU, Iue]);
  const e4 = N.isRecording,
    $re = e4 || N.isProcessing ? "toolbar" : Ue,
    xue = zgC(e4 ? RQv : void 0, l);
  o7e(() => {
    e4 && Ji && Ol(!1);
  }, [Ol, e4, Ji]);
  const Hre = N.isRecording ? "" : adv({
      placeholder: i,
      compactPlaceholder: r,
      modeLabel: FL?.label,
      modePlaceholder: FL?.placeholder,
      preferProvided: fn || pt,
      tight: zee
    }),
    Wre = FgC(),
    NK = JDe(null),
    IQ = JDe(null),
    ej = Scv({
      listboxId: Wre,
      triggerRef: NK,
      fileInputRef: IQ,
      promptInputRef: w,
      modeItems: QF,
      onModeSelect: v3,
      onOpenModelPicker: !xn && sl.lockedModelPicker === void 0 ? ha : void 0,
      modelRowDescription: BL,
      filePickerMode: Y,
      mcpServers: B_,
      mcpConnectProgressByServerId: Jn,
      onMCPServerToggle: $n,
      onMCPServerAction: sd,
      onOpenMCPSettings: hh,
      onOpenPluginDetails: f_.onOpenPluginDetails
    }),
    Gre = k7(() => {
      O.agentEnvironment.warmSlashMenuCache?.(), pg();
    }, [O, pg]),
    Aue = {
      hashMenu: Df,
      mentionSuggestions: qa,
      onMentionMenuTelemetry: Hh,
      onSlashMenuTelemetry: th,
      onSlashSessionStart: Gre,
      onToggleSlashMenuSkillPin: bo ? Ag : void 0,
      pinnedSkillIds: bo ? cp : void 0,
      slashCommands: j5,
      slashRankingContext: Ld
    },
    Rue = xzl({
      editor: Tn,
      suggestionChrome: Et ? {
        kind: "none"
      } : {
        kind: "anchored",
        config: f_
      },
      slashMenuVariant: "glass",
      onSlashCommandSelect: gm,
      onStickySkillAdmit: bo ? ET : void 0,
      shouldConsumeTabForIndent: !0,
      blockingFollowupTrayActive: qe,
      renderPlusTray: ej,
      ...Aue
    }),
    {
      togglePlus: xQ,
      plusOpen: Wfe
    } = Rue,
    C9 = k7(() => {
      Wfe || pg(), xQ();
    }, [Wfe, pg, xQ]),
    Pue = ZgC({
      anchoredTrays: f_,
      ...Aue,
      skillPinningEnabled: bo
    }),
    AQ = CQv.toArray(Ee).some(Aa => TQv(Aa) && Aa.type === uk.Header),
    IH = CQv.map(Ee, Aa => !TQv(Aa) || Aa.type !== uk.Header ? Aa : LgC(Aa, {}, yN(TXv, {
      value: Pue,
      children: Aa.props.children
    }))),
    Sh = {
      0: {},
      1: {
        className: "glass-h8yej3 glass-47corl"
      }
    }[(t === "dynamic-island") << 0],
    v0 = bFn("div", {
      ...Sh,
      className: pi("agent-prompt-input-root", e4 && "agent-prompt-input-voice-recording", Sh.className),
      "data-compact-mode-chip-labels-hidden": JU ? !0 : void 0,
      "data-perf-surface": "composer-input",
      ref: Ln,
      children: [Ea, bFn(uk, {
        compactOverride: $re,
        containerBorderTone: n,
        dynamicIslandContentActivation: g,
        dynamicIslandDeactivateOnSubmit: f,
        dynamicIslandKeepActive: p,
        dynamicIslandKeybindingLabel: TI,
        dynamicIslandLabel: u,
        dynamicIslandLabelVisibility: d,
        dynamicIslandLabelWidth: h,
        focusTreatment: e,
        hasAttachmentMedia: Di,
        isDragging: H,
        isRunning: Ti,
        mentionChipResolve: qa?.resolve,
        onDrop: TQ,
        onDynamicIslandActiveChange: _,
        onImageDrop: nr,
        onStop: y,
        onSubmit: Xt,
        ref: w,
        slashMenuPlacement: $e,
        stylexStyles: xue,
        submitOnCmdEnter: lb,
        suggestionSlots: Rue.suggestionSlots,
        variant: t,
        children: [IH, oe, Di && yN(uk.ImageGrid, {
          getFullscreenActions: ac,
          images: U ?? [],
          onFullscreenContextMenu: MK,
          onRemove: Tue,
          onSaveDrawing: te,
          onVideoClick: Bq,
          onVideoRemove: ie ? DK : void 0,
          videos: j
        }), yN(yXv, {
          autoFocus: !1,
          collapsedVoiceRecordingRootStyle: a7e.voiceRecordingCollapsedEditor,
          isCommandChipClickable: Go,
          mentionChipPresentation: a,
          maxHeight: se,
          minHeight: re,
          onBackspaceAtStart: QM,
          onBlur: f0,
          onChange: Wi,
          onCommandChipClick: Er,
          onContextMenu: va,
          onCtrlAltArrowDown: kn.onCtrlAltArrowDown,
          onCtrlAltArrowUp: kn.onCtrlAltArrowUp,
          onEditorReady: Dn,
          onEscape: Oe,
          onFocus: nm,
          onFurtherArrowDown: it,
          onFurtherArrowUp: Je,
          onMentionChipAction: a1,
          onModBackspaceAtStart: QM,
          onOpenLink: Nf,
          placeholder: Hre,
          plainText: !0,
          releaseUnusedEscape: !0,
          ariaLabelKind: s,
          isVoiceRecording: e4,
          shouldConsumeTabForIndent: !0,
          showPlaceholderWhenOnlyMentions: o
        }), le, !ce && bFn(uk.Toolbar, {
          children: [bFn(uk.Toolbar.Left, {
            children: [ae, !Le && !Et && yN(viv, {
              plusOpen: Rue.plusOpen,
              onTogglePlus: C9,
              plusListboxId: Wre,
              plusTriggerRef: NK,
              fileInputRef: IQ,
              filePickerMode: Y,
              includeVideoAttachments: X,
              onAttachmentSelect: Y === "attachments" ? $fe : Y === "cloud-files" ? K : void 0,
              onImageSelect: Y === "image" ? rs : void 0
            }), !e4 && bFn(BgC, {
              children: [OL.map(Aa => yN(mpc, {
                color: Aa.source === "custom" ? UgC(Aa.badgeAppearance.colorId) : Aa.color,
                icon: Aa.source !== "custom" ? Aa.icon : void 0,
                labelsHidden: JU,
                leadingContent: Aa.source === "custom" ? yN(Lne, {
                  value: Aa.badgeAppearance,
                  size: "sm"
                }) : void 0,
                onClose: () => {
                  V2(Aa.id, "mode_pill"), w.current?.focus();
                },
                title: JU ? Aa.label : void 0,
                children: Aa.label
              }, `mode-pill-${Aa.id}`)), Ne && yN(mpc, {
                closeLabel: Ne.closeLabel,
                color: Ne.color,
                icon: Ne.icon,
                labelsHidden: JU,
                onClose: xI,
                title: Ne.title,
                children: Ne.label
              }), de && yN(mpc, {
                color: "blue",
                icon: "pencil",
                labelsHidden: JU,
                onClose: me,
                title: pe,
                children: ue
              }), sl.limitHitStatusForModelPicker && yN(Vks, {
                analyticsService: As,
                cursorAuthenticationService: fr,
                logService: Cr,
                notificationService: dr,
                onOpenChange: ml,
                open: mo,
                reactiveStorageService: ga,
                unifiedSkuBilling: Si,
                status: sl.limitHitStatusForModelPicker,
                surface: "glass",
                upgradeTarget: Eb,
                usageLimitPolicyStatusService: es
              })]
            })]
          }), bFn(YgC, {
            isRecording: e4,
            children: [!e4 && !xn && yN(KgC, {
              presentation: c,
              children: sl.lockedModelPicker !== void 0 ? yN(XgC, {
                displayName: sl.lockedModelPicker.displayName,
                title: sl.lockedModelPicker.title,
                subtitle: sl.lockedModelPicker.subtitle,
                buttonLabel: sl.lockedModelPicker.buttonLabel,
                showLockIcon: sl.lockedModelPicker.showLockIcon,
                onCloseComplete: Zs,
                onOpenChange: Ol,
                onUpgradeClick: sl.handleUpgradeClick,
                open: Ji
              }) : yN(QgC, {
                ref: Wr,
                displayConfiguration: sl.displayConfiguration,
                promotedSectionLayout: sl.promotedSectionLayout,
                hideAutoToggle: sl.hideAutoToggle,
                hideSearchBar: sl.hideSearchBar,
                hideMultiModelToggle: sl.hideMultiModelToggle,
                initialAutoMode: sl.initialAutoMode,
                initialMaxMode: sl.initialMaxMode,
                initialSelections: sl.initialSelections,
                experimentalModelToggle: yf,
                limitHitViewModel: TT,
                maxModelCount: sl.maxModelCount,
                maxModeControlPolicy: sl.maxModeControlPolicy,
                maxSelectedModelCount: sl.maxSelectedModelCount,
                models: sl.models,
                onAddModels: sl.handleAddModels,
                onAutoModeChange: sl.handleAutoModeChange,
                onClearParameterPreferences: sl.handleClearParameterPreferences,
                onClose: Zs,
                onInteraction: io,
                onMaxModeChange: sl.handleMaxModeChange,
                onMaxModeConfirmed: Gk,
                onOpenChange: Ol,
                onParameterPreferencesChange: sl.handleParameterPreferencesChange,
                onSelectionChange: sf,
                onViewPricing: wI,
                open: Ji,
                savedModelParameters: sl.savedModelParameters,
                seenNewParameterValueKeys: sl.seenNewParameterValueKeys,
                onMarkNewParameterValueSeen: sl.onMarkNewParameterValueSeen,
                selectedDismissibleModelBadgeKeys: sl.selectedDismissibleModelBadgeKeys,
                onMarkDismissibleModelBadgeSelected: sl.onMarkDismissibleModelBadgeSelected,
                presentation: sl.modelPickerPresentation,
                showModelOptionsOnHover: sl.showModelOptionsOnHover,
                disableModelParameterEditing: sl.disableModelParameterEditing,
                showMaxBadgeInTrigger: sl.showMaxBadgeInTrigger,
                showNewModelsDotInTrigger: sl.showNewModelsDotInTrigger,
                onMarkNewModelBadgesSeen: sl.onMarkNewModelBadgesSeen,
                showChevronInTrigger: !JU,
                splitVariantDetailInTrigger: qw,
                triggerAlertLabel: sl.triggerAlertLabel,
                showTriggerAlertIcon: sl.showTriggerAlertIcon,
                isModelCatalogLoading: sl.isModelCatalogLoading,
                tooltipPlacement: "top",
                tooltipShortcut: iA,
                tooltipShortcutRows: EI,
                tooltipTitle: qR
              })
            }), yN(amC, {
              agentReference: O,
              agentDisplayName: It,
              isReadOnly: Et,
              activeMode: fn ? void 0 : U_,
              allowEmptyAttachmentSubmit: on,
              forceDisabled: Et,
              isNarrow: JU,
              forceMicWhileRunning: Pe,
              hasAttachmentMedia: Di,
              hasContent: N.hasContent,
              sendDraftByVoice: bt,
              isActivating: N.isActivating,
              isEditing: de,
              isProcessing: N.isProcessing,
              isRecording: N.isRecording,
              micDisabled: N.micDisabled,
              onCancelClick: N.handleCancelClick,
              onMicClick: N.handleMicClick,
              onMicHoldEnd: N.handleMicHoldEnd,
              onMicHoldStart: N.handleMicHoldStart,
              onStopClick: N.handleStopClick,
              recordingDuration: N.recordingDuration,
              showMicWhileRunning: Vf,
              stream: N.stream,
              submitOverride: Gt,
              primarySubmitAction: k,
              submitTooltipShortcut: s1
            })]
          })]
        })]
      }), yv && yN(ELa, {
        action: yv.action,
        anchor: yv.anchor,
        error: null,
        hasLoaded: V1,
        isLoading: qy,
        loadingText: "Loading plugins...",
        onBrowseMarketplace: C1,
        onClose: o1,
        onSelectPlugin: Cb,
        open: !0,
        plugins: $v,
        searchQuery: fy
      })]
    });
  return yN(d6s, {
    getHeaderElement: () => w.current?.getHeaderElement() ?? null,
    hasHeaderContent: AQ,
    onMeasurement: Aa => {
      jre.current?.({
        inputHeight: Aa.inputHeight,
        headerCoverHeight: Aa.headerCoverHeight
      }), sSe(Aa.inputWidth), Eue(Aa.editorWidth);
    },
    rootRef: Ln,
    children: v0
  });
}