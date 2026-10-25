const M = L0(),
    {
      ActionsSection: P,
      DetailHeader: j,
      ChangeOwnerModal: L,
      EnvironmentSection: z,
      PlatformTestModal: B,
      PromptsSection: F,
      RepositoryPickerComponent: q,
      BranchPickerComponent: H,
      GitPrOrgPickerComponent: Z,
      SlackConversationPickerComponent: V,
      MicrosoftTeamsChannelPickerComponent: K,
      resolveOrCreateMultiRepoEnvironment: X,
      ensureNoRepoAutomationEnvironment: J,
      eventDataBool: te,
      eventDataInt: ne,
      eventDataString: ie,
      navigateToCreatedAutomation: W,
      getRepositorySelectionKey: oe,
      PRIVATE_WORKER_REPO_ID_PREFIX: le,
      shouldHideBranchForPrivateWorker: Q,
      sharingAnalytics: ce,
      platform: de,
      trackEvent: pe,
      edgeErrorDetail: ye,
      useAllInstallations: ue,
      useAvailableMcpServers: ge,
      useAutomationDashboard: we,
      useAgentFormState: Ce,
      useLoadEditingAgent: Ae,
      useEditingAgentSlackConversations: Se,
      useGithubUsers: je,
      useHashWorkerDeeplink: He,
      useInlinePrivateWorker: Ue,
      useLinearTeams: et,
      useEnvironmentOptions: ut,
      useMcpServerNamesNeedingAuth: nt,
      usePagerDutyServices: Ve,
      useResolveHashWorkerDeeplink: Ie,
      useSentryProjects: De,
      useSlackConversationRows: Ze,
      useRepoCloudEnvironments: Ge,
      useTeamBackgroundAgentSettings: at,
      useUnsavedChangesWarning: Me,
      useAgentToolValidation: We
    } = r,
    {
      user: re,
      team: Je,
      toast: rt
    } = M,
    lt = c1e(),
    Fe = il(() => ({
      ...gOr,
      ...de
    }), [de]),
    ze = e !== null,
    {
      teams: Re
    } = et(),
    vt = Re,
    {
      installations: Rt,
      githubUsernames: ht,
      repoUrlToScmProvider: wt
    } = ue(),
    {
      conversations: dn,
      hasSlackAuth: Vt,
      isLoading: bn
    } = Ze(!0),
    St = dn,
    {
      createAutomationWebhookApiKey: qt,
      isCreatingApiKey: fn,
      isCreatingUserApiKey: Rn,
      adminSettings: Hn,
      isLoading: Gt
    } = we(),
    vn = Je.isTeamAdmin,
    On = Je.teamId !== void 0 ? {
      id: Je.teamId,
      name: Je.teamName
    } : null,
    Bn = at({
      teamId: On?.id ?? null,
      enabled: !!On?.id
    }),
    pr = On === null ? Gt ? void 0 : "private" : Bn.data?.defaultAutomationScope ?? (Bn.isLoading === !0 ? void 0 : "team_visible"),
    on = pr ?? "team_visible",
    zn = !ze && pr === void 0,
    gn = il(() => Rt === void 0 ? [] : Rt.flatMap(jt => jt.repos), [Rt]),
    Ke = Ce({
      defaultAutomationScope: on
    }),
    {
      isDirty: $r,
      markClean: Dr,
      markDirty: Hi
    } = Ke,
    Vn = ht[0],
    [mr, Ji] = wd(() => LFe(Ke.triggers, Vn)),
    Ca = va(() => {
      Ji(jt => jt || !0);
    }, []);
  kb(() => {
    LFe(Ke.triggers, Vn) && Ca();
  }, [Vn, Ca, Ke.triggers]);
  const {
      githubUsers: fa,
      isLoading: po,
      error: fs
    } = je(On?.id ?? void 0, void 0, {
      enabled: mr
    }),
    to = fa,
    Dc = il(() => to.map(jt => jt.login), [to]),
    Zo = il(() => Ke.prompts.map(jt => jt.text).join(`

`), [Ke.prompts]),
    bo = Zo.trim(),
    yo = re.numericId ?? null,
    xn = ze && e !== null && yo !== null && e.ownerUserId === yo,
    ca = ze && e?.managedBy === "deploy",
    pi = ze && A,
    Pr = ze && I,
    qa = ze && e?.managedBy !== "unspecified",
    Na = Ew("automations_chain_prompts"),
    Jo = Ew("automations_validate_on_enable"),
    xs = il(() => _ze({
      isEditMode: ze,
      scope: Ke.automationScope,
      isOwner: xn,
      isTeamAdmin: vn === !0,
      isConfigAsCodeAvailable: qa,
      isDeployManaged: ca,
      isExternallyManaged: pi,
      allowExternalToolEdits: Pr
    }), [ze, Ke.automationScope, xn, vn, qa, ca, pi, Pr]),
    {
      canEditWorkflow: Fc,
      canEditTools: kc,
      canToggleEnabled: Ud,
      canDeleteAutomation: mc,
      canUpdateManagedBy: as,
      canTestAutomation: fc,
      canReassignOwner: af,
      canSelectScope: Cr
    } = xs,
    so = ze && !Fc,
    Ts = pi ? $ ?? "This automation is managed elsewhere and is read-only here. Edit it from the surface that owns it." : ca ? "This automation is managed from your codebase. You can edit it through your config-as-code pipeline." : vn ? "You can view or toggle this automation, but only the owner can edit it" : "You have view-only access. Contact the owner or a team admin to edit this automation.",
    hs = oj(Ke.automationScope),
    r2 = gYt(Ke.automationScope),
    od = hs ? "service_account" : r2 && ze && !xn ? "creator_user" : "current_user",
    Su = od === "service_account" ? e?.serviceAccountId : void 0,
    of = od === "service_account" && Su === void 0,
    Tp = od !== "creator_user" && !of,
    Kl = od === "creator_user" ? "Only the creator can add MCP servers for this automation" : of ? "Save this automation before adding or configuring MCP servers" : void 0,
    Xl = il(() => ztn({
      isEditMode: ze,
      scope: Ke.automationScope,
      isOwner: xn,
      isTeamAdmin: vn === !0
    }), [ze, Ke.automationScope, xn, vn]),
    [Xp, $p] = wd(null),
    [sd, sp] = wd({}),
    [Fb, i2] = wd([]),
    [M3, bv] = wd([]),
    [m6, P3] = wd(!1),
    [Gd, Ug] = wd(!1),
    [Yl, j3] = wd([]),
    yv = Ty(Yl),
    bm = va(jt => {
      yv.current = jt, j3(jt);
    }, []),
    [$w, Iw] = wd(),
    [Nw, Rw] = wd(!1),
    [wv, Ob] = wd(!1),
    [Gg, f6] = wd(!1),
    [t7, _v] = wd(!1),
    a2 = Ty(null),
    [n7, o2] = wd(!1),
    [r7, Wg] = wd("none"),
    [i7, L3] = wd(0),
    [$1, Mw] = wd("save"),
    [xi, Ki] = wd(null),
    [Hs, Zc] = wd(!1),
    [Cd, Eu] = wd({
      webhook: !1,
      serviceAccount: !1,
      userTeamEditable: !1
    }),
    [Il, Pn] = wd(null),
    [Er, Ir] = wd(!0),
    [si, Qo] = wd(null),
    [es, Ro] = wd(!1),
    ha = re.name?.split(" ")[0] ?? "",
    no = ha ? `${ha}\u2019s Automation` : "New Automation",
    wh = Ew("automations_issue_label_trigger"),
    Pw = Ew("automations_gitlab_extended_triggers"),
    O8 = Ew("automations_bitbucket_extended_triggers"),
    [eI, Lf] = wd(!1),
    vv = Ke.selectedWorkflowEnvironmentId !== void 0 && /^\d+$/u.test(Ke.selectedWorkflowEnvironmentId),
    [tI, nI] = wd(vv);
  kb(() => {
    vv && nI(!0);
  }, [vv]);
  const {
      environments: D3
    } = ut({
      enabled: tI,
      includeHiddenNoRepoAutomationEnvironment: !0,
      selectedEnvironmentPublicId: Ke.selectedWorkflowEnvironmentId
    }),
    ro = X(),
    rc = J(),
    _h = il(() => hs ? D3.filter(jt => jt.scope === "team") : D3, [hs, D3]),
    zb = il(() => _h.filter(jt => !k1e(jt)), [_h]),
    z0 = il(() => zb.map(jt => ({
      id: jt.id,
      publicId: jt.publicId
    })), [zb]),
    cp = va(jt => jt.id === Ke.selectedWorkflowEnvironmentId || jt.publicId === Ke.selectedWorkflowEnvironmentId, [Ke.selectedWorkflowEnvironmentId]),
    Bb = $w !== void 0 && cp($w) ? $w : void 0,
    ym = il(() => _h.find(cp) ?? Bb, [cp, Bb, _h]),
    F3 = il(() => D3.find(cp) ?? Bb, [cp, D3, Bb]),
    a7 = il(() => LZr({
      environment: F3,
      nextScopeIsServiceAccount: hs
    }), [hs, F3]),
    o7 = ym !== void 0 && k1e(ym),
    s2 = il(() => Ke.triggers.some(Nze), [Ke.triggers]),
    O3 = il(() => Ke.triggers.some(x0e), [Ke.triggers]),
    jw = s2 && (a7.kind === "create-team-no-repo" || a7.kind === "create-team-multi-repo") ? {
      kind: "unset"
    } : a7,
    c2 = eI && !s2 && jw.kind !== "unset",
    Hg = jw.kind === "unset" || o7 && !c2 ? void 0 : ym,
    xj = Hg?.id,
    ote = jw.kind === "create-team-multi-repo" || jw.kind === "create-team-no-repo",
    z8 = Gd ? Yl.length > 1 ? ZLi : void 0 : ote ? Ke.selectedWorkflowEnvironmentId : xj,
    ste = Hg?.publicId?.trim() || (!hs && Ke.selectedWorkflowEnvironmentId !== void 0 && !/^\d+$/.test(Ke.selectedWorkflowEnvironmentId) && (c2 || Hg !== void 0) ? Ke.selectedWorkflowEnvironmentId : void 0),
    rI = c2 || !Gd && Ke.workflowGitRepo === void 0 ? ste : void 0,
    cte = il(() => {
      if (!Ke.workflowGitRepo) return;
      const jt = Ke.workflowGitRepo.htmlUrl?.trim();
      if (jt && /^https?:\/\//i.test(jt)) return jt.replace(/\/+$/, "");
    }, [Ke.workflowGitRepo]),
    Cj = Ge !== void 0 && Ke.workflowGitRepo !== void 0 && !Gd,
    {
      environments: lte = []
    } = (Ge ?? Fti)(Cj ? cte : void 0) ?? Dti,
    ute = Ke.selectedWorkflowEnvironmentId === void 0,
    dte = va(jt => {
      Ke.setAgentOptionsSkipInstall(!1), Ke.setSelectedWorkflowEnvironmentId(jt);
    }, [Ke]),
    pte = va(() => {
      Ke.setSelectedWorkflowEnvironmentId(void 0);
    }, [Ke]),
    [mte, Sj] = wd(0),
    [fte, Ej] = wd("automation"),
    Aj = Ew("private_workers_label_filtering"),
    {
      privateWorkerConfig: Tj,
      privateWorkerCallbacks: $j,
      requirePrivateWorkers: B8
    } = MYt({
      adminSettings: Hn,
      privateWorkerFormState: Ke.privateWorker,
      dispatchPrivateWorker: Ke.dispatchPrivateWorker,
      privateWorkersLabelFilteringEnabled: Aj,
      teamAllowPrivateWorkers: Bn.data?.allowPrivateWorkers
    }),
    hte = il(() => ({
      ...$j,
      onSelectPool: i(jt => {
        jt.repoLabel === "" && (Ke.setWorkflowGitRepo(void 0), Ke.setWorkflowGitBranch(""), Ke.setSelectedWorkflowEnvironmentId(void 0), Ug(!1), bm([]), Lf(!0)), $j.onSelectPool?.(jt);
      }, "onSelectPool")
    }), [$j, Ke]),
    {
      state: Ij,
      validate: iI,
      seedPrompt: pU
    } = We(),
    Nj = il(() => Ij.prompt !== bo ? {
      status: "idle",
      result: null,
      prompt: bo
    } : Ij, [Ij, bo]),
    Rj = Q({
      useCursordCluster: Ke.privateWorker.enabled || B8
    }),
    mU = il(() => Tze({
      triggers: Ke.triggers,
      workflowGitRepo: Ke.workflowGitRepo,
      workflowGitBranch: Ke.workflowGitBranch,
      workflowBranchHidden: Rj,
      selectedWorkflowEnvironmentId: z8,
      workflowRepoOptional: c2
    }), [Ke.triggers, Ke.workflowGitRepo, Ke.workflowGitBranch, z8, Rj, c2]),
    fU = bo !== "",
    Mj = !1,
    Pj = !1,
    l2 = "control",
    hU = Ty(!1),
    gU = Ty(!1),
    bU = Ty(!1),
    yU = Ty(!1),
    wU = Ty(!1);
  kb(() => {
    ze || hU.current || (hU.current = !0, pe("web.automations.creation_form.viewed", {
      variant: ie(l2)
    }));
  }, [ze, l2]), kb(() => {
    ze || gU.current || !mU || (gU.current = !0, pe("web.automations.creation_form.triggers_completed", {
      variant: ie(l2)
    }));
  }, [ze, mU, l2]), kb(() => {
    ze || bU.current || !fU || (bU.current = !0, pe("web.automations.creation_form.prompt_entered", {
      variant: ie(l2)
    }));
  }, [ze, fU, l2]), kb(() => {
    !ze || e === null || yo === null || yU.current || (yU.current = !0, ce?.trackSharedAutomationOpened?.({
      automationId: e.automationId,
      scope: e.scope,
      isOwner: xn
    }));
  }, [e, ze, xn, yo]);
  const _U = Ty(!1),
    jj = Ty(!1),
    Lj = Ty(!1);
  kb(() => {
    !ze && !_U.current && (_U.current = !0, Ke.name === "Untitled" && Ke.loadFormData({
      name: ""
    }));
  }, [ze, Ke]);
  const Dj = Ty(!1),
    Fj = Ty(null);
  kb(() => {
    const jt = e?.automationId ?? null;
    if (jt === null) {
      Fj.current = null, Dj.current || (Dj.current = !0, Lf(!1));
      return;
    }
    if (Dj.current = !1, Fj.current === jt) return;
    const vr = e?.workflow;
    if (vr === void 0) return;
    const Ci = vr.triggers.some(Tti),
      co = vr.triggers.some(kv => Lnn(kv.kind)),
      Mi = vr.gitContext !== void 0 && vr.gitContext.repos.length > 0,
      Ko = vr.agentOptions?.environmentPublicId?.trim(),
      Gu = Ko !== void 0 && Ko !== "";
    if (Gu && ym === void 0) {
      Lf(!1);
      return;
    }
    const Vg = ym !== void 0 && k1e(ym);
    Fj.current = jt, Lf(!Ci && co && !Mi && (!Gu || Vg));
  }, [e, ym]);
  const vU = Ty(!1);
  kb(() => {
    ze && !vU.current && bo !== "" && (pU(Zo), vU.current = !0);
  }, [Zo, ze, pU, bo]);
  const {
      data: h6
    } = ge(),
    kU = il(() => {
      const jt = new Map();
      for (const vr of Ke.workflowActions) {
        if (vr.action.kind !== "mcp") continue;
        const Ci = vr.action.server;
        if (Ci === void 0) continue;
        const co = Ci.name.trim();
        if (Ci.id !== void 0) {
          const Mi = Ci.id,
            Gu = h6?.find(Vg => String(Vg.id) === Mi)?.name.trim() || co;
          Gu !== "" && jt.set(`id:${Mi}`, {
            id: Mi,
            name: Gu
          });
          continue;
        }
        co !== "" && jt.set(`name:${co}`, {
          name: co
        });
      }
      return [...jt.values()];
    }, [h6, Ke.workflowActions]),
    s7 = nt(kU, od, On?.id, Su),
    xU = s7.length > 0,
    Oj = of && kU.length > 0,
    zj = il(() => {
      const jt = new Set();
      for (const vr of Ke.workflowActions) {
        if (vr.mcpSetupHint === void 0) continue;
        const Ci = vr.mcpSetupHint.name.trim();
        if (Ci !== "") {
          jt.add(Ci);
          continue;
        }
        const co = vr.action.kind === "mcp" ? vr.action.server?.name?.trim() : void 0;
        co !== void 0 && co !== "" && jt.add(co);
      }
      return [...jt];
    }, [Ke.workflowActions]),
    CU = il(() => !of && Ke.workflowActions.some(jt => jt.mcpSetupHint !== void 0), [Ke.workflowActions, of]),
    c7 = xU || CU,
    l7 = il(() => {
      if (!c7) return;
      const jt = od === "service_account" ? " for this automation's team account" : "",
        vr = i(co => co.length === 0 ? "" : co.length === 1 ? co[0] : co.length === 2 ? `${co[0]} and ${co[1]}` : `${co.slice(0, -1).join(", ")}, and ${co[co.length - 1]}`, "formatNames"),
        Ci = [];
      if (s7.length > 0) {
        const co = vr(s7),
          Mi = s7.length === 1 ? "needs" : "need";
        Ci.push(`${co} ${Mi} to be authenticated${jt}`);
      }
      return zj.length > 0 && Ci.push(`Finish setup for ${vr(zj)} to save`), Ci.length === 0 ? "One or more MCP tools used by this automation need to be authenticated or configured" : Ci.join(" ");
    }, [c7, od, s7, zj]),
    cye = Oj ? "Save this automation before configuring MCP servers" : l7,
    gte = il(() => ({
      resetForm: Ke.resetForm,
      loadFormData: Ke.loadFormData,
      setAutomationScope: Ke.setAutomationScope
    }), [Ke.resetForm, Ke.loadFormData, Ke.setAutomationScope]),
    bte = va(() => {}, []),
    Bj = Se(e, Ke.triggers, Ke.workflowActions),
    SU = il(() => new Map(St.map(jt => [jt.id, jt])), [St]),
    {
      actionWarning: q8,
      triggerWarning: U8,
      privateTriggerWarning: G8
    } = il(() => n0e({
      triggers: Ke.triggers,
      workflowActions: Ke.workflowActions,
      conversationsById: SU,
      resolvedById: Bj
    }), [Ke.triggers, Ke.workflowActions, SU, Bj]),
    u7 = il(() => SQr({
      triggers: Ke.triggers,
      environment: Hg
    }), [Ke.triggers, Hg]);
  Ae({
    editingAgent: e,
    installations: Rt ?? [],
    currentWorkflowGitRepo: Ke.workflowGitRepo,
    repoUrlToScmProvider: wt,
    formActions: gte,
    onCloseRun: bte,
    setOptimisticEnabled: Ke.setOptimisticEnabled,
    hasPendingPrefill: !ze && k != null,
    reloadNonce: i7
  });
  const qj = Ty(!1);
  if (!ze && !Gt && !qj.current && k != null) try {
    const jt = k;
    Ke.resetForm();
    const vr = {};
    jt.name !== void 0 && (vr.name = jt.name), jt.description !== void 0 && (vr.description = jt.description), jt.prompts.length > 0 && (vr.prompts = jt.prompts.map(Ci => ({
      text: Ci.text,
      effortLevel: Ci.effortLevel === "hard" ? "hard" : void 0,
      ...(Ci.model !== void 0 && Ci.model !== "" ? {
        model: Ci.model,
        ...(Ci.modelSelection !== void 0 ? {
          modelSelection: Ci.modelSelection
        } : {})
      } : {}),
      ...(Ci.isFilter === !0 ? {
        isFilter: !0
      } : {}),
      ...(Ci.runMode !== void 0 ? {
        runMode: Ci.runMode
      } : {})
    }))), jt.model !== void 0 && (vr.selectedModel = jt.model, vr.selectedModelSelection = jt.modelSelection), jt.triggers.length > 0 && (vr.triggers = jt.triggers.map(Ci => ({
      id: Fe.createClientId(),
      trigger: Ci,
      source: "prefill",
      ...(Ci.kind === "unknown" && Ci.wireCase === "git" ? {
        unknownWireCase: "git"
      } : {})
    }))), jt.actions.length > 0 && (vr.workflowActions = Fe.resolvePrefillMcpActions(jt.actions.map(Ci => ({
      id: Fe.createClientId(),
      action: Ci
    })), jt.templateMcpHints !== void 0 ? [...jt.templateMcpHints] : void 0, h6)), jt.agentOptions?.skipInstall === !0 && (vr.agentOptionsSkipInstall = !0), jt.memoryEnabled !== void 0 && (vr.memoryEnabled = jt.memoryEnabled), vr.disabledDefaultTools = [...(jt.disabledDefaultTools ?? [])], jt.scope !== void 0 && (vr.automationScope = On == null && hYt(jt.scope) ? "private" : jt.scope), vr.privateWorker = PFe(jt.agentOptions?.privateWorkerLabels !== void 0 ? {
      labels: [...jt.agentOptions.privateWorkerLabels]
    } : void 0), Ke.loadFormData(vr), Hi(), qj.current = !0;
  } catch (jt) {
    console.error("Invalid automation prefill payload", jt), qj.current = !0;
  }
  kb(() => {
    !ze && x && $p(C ?? "Could not parse automation prefill from URL. Please check the prefill payload.");
  }, [ze, x, C]);
  const Uj = Ty(!1);
  kb(() => {
    if (ze || Uj.current || k == null || Rt === void 0) return;
    const jt = k.gitContext?.repos[0];
    if (jt === void 0 || jt === "") {
      Uj.current = !0;
      return;
    }
    const vr = wei(jt, gn);
    vr !== void 0 && (Ke.setWorkflowGitRepo(vr), Ke.setWorkflowGitBranch(k.gitContext?.branch ?? ""), Lf(!1)), Uj.current = !0;
  }, [gn, Ke, Rt, ze, k]);
  const {
    setWorkflowActions: EU,
    workflowActions: aI
  } = Ke;
  kb(() => {
    if (h6 === void 0 || !aI.some(co => co.mcpSetupHint !== void 0)) return;
    const vr = Fe.resolvePrefillMcpActions(aI, void 0, h6);
    vr.some((co, Mi) => {
      const Ko = aI[Mi];
      if (Ko === void 0) return !1;
      if (JSON.stringify(Ko.action) !== JSON.stringify(co.action)) return !0;
      const Gu = Ko.mcpSetupHint,
        Vg = co.mcpSetupHint;
      return Gu === Vg ? !1 : Gu === void 0 || Vg === void 0 ? !0 : Gu.name !== Vg.name || Gu.url !== Vg.url;
    }) && EU(vr);
  }, [h6, Fe, EU, aI]);
  const z3 = va(jt => {
      const vr = Vt ? Ke.workflowActions : Ke.workflowActions.filter(Vg => Vg.action.kind !== "slack"),
        Ci = Ke.name.trim() === "" ? no : Ke.name,
        co = MY(Ke.privateWorker),
        Mi = jtn({
          skipInstall: Ke.agentOptionsSkipInstall,
          usePrivateWorker: Ke.privateWorker.enabled || B8,
          workflowGitRepo: Ke.workflowGitRepo,
          environmentPublicId: jt?.environmentPublicId ?? rI,
          selectedPrivateWorkerName: Ke.privateWorker.workerName,
          isPrivateWorkersLabelFilteringEnabled: Aj,
          selectedPoolName: Ke.privateWorker.poolName,
          selectedPoolRepoLabel: Ke.privateWorker.poolRepoLabel
        }),
        Ko = $ze({
          name: Ci,
          description: Ke.description,
          triggers: Ke.triggers,
          workflowActions: vr,
          prompts: Ke.prompts,
          selectedModel: Ke.selectedModel,
          selectedModelSelection: Ke.selectedModelSelection,
          agentOptions: Mi,
          memoryEnabled: Ke.memoryEnabled,
          disabledDefaultTools: Ke.disabledDefaultTools,
          scope: Ke.automationScope,
          workflowGitRepo: jt?.omitWorkflowGitConfig !== !0 && !co && Ke.workflowGitRepo !== void 0 ? Nti(Ke.workflowGitRepo) : void 0,
          workflowGitBranch: co ? void 0 : Ke.workflowGitBranch,
          chainPromptsEnabled: Na
        }),
        Gu = k?.templateId?.trim();
      return !ze && Gu !== void 0 && Gu !== "" ? {
        ...Ko,
        templateId: Gu
      } : Ko;
    }, [Vt, no, Ke.name, Ke.description, Ke.triggers, Ke.workflowActions, Ke.prompts, Ke.selectedModel, Ke.selectedModelSelection, Ke.agentOptionsSkipInstall, rI, Ke.privateWorker, Ke.memoryEnabled, Ke.disabledDefaultTools, Ke.automationScope, Ke.workflowGitRepo, Ke.workflowGitBranch, B8, Aj, ze, k?.templateId, Na]),
    yte = il(() => {
      if (Na) return {
        onAddPrompt: Ke.handleAddPrompt,
        onUpdatePromptConfig: Ke.updatePromptConfig
      };
    }, [Na, Ke.handleAddPrompt, Ke.updatePromptConfig]),
    AU = il(() => Mti({
      triggers: Ke.triggers,
      workflowGitRepo: Ke.workflowGitRepo,
      workflowGitBranch: Ke.workflowGitBranch
    }), [Ke.triggers, Ke.workflowGitRepo, Ke.workflowGitBranch]),
    uu = va(jt => {
      sp(vr => {
        if (vr[jt] === void 0) return vr;
        const Ci = {
          ...vr
        };
        return delete Ci[jt], Ci;
      }), jt === "agent-triggers-section" && (i2([]), P3(!1)), jt === "agent-actions-section" && bv([]);
    }, []),
    oI = va(jt => {
      if (jt.size !== 0) for (const [vr, Ci] of CQr(Ke.triggers, jt)) Ke.updateTrigger(vr, Ci);
    }, [Ke]),
    B3 = va(jt => {
      oI(yze(jt.filter(vr => vr.repoNodeId?.startsWith(le) !== !0)));
    }, [oI]),
    TU = va(jt => {
      Ke.setWorkflowGitRepo(jt), Ke.setSelectedWorkflowEnvironmentId(void 0), Ug(!1), bm([]), jt !== void 0 && (Lf(!1), B3([jt])), jt !== void 0 && jt.repoNodeId?.startsWith(le) !== !0 && Ke.dispatchPrivateWorker({
        type: "load",
        state: {
          workerName: void 0,
          workspacePath: void 0,
          poolName: void 0,
          poolRepoLabel: void 0
        }
      }), uu("agent-triggers-section");
    }, [uu, Ke]),
    wte = va(() => {
      const jt = Wq(ym);
      Lf(!1), Ug(!0), bm(jt.length > 0 ? jt : Ke.workflowGitRepo !== void 0 ? [Ke.workflowGitRepo] : []), Ke.setSelectedWorkflowEnvironmentId(void 0), Ke.setWorkflowGitBranch(""), uu("agent-triggers-section");
    }, [uu, Ke, ym]),
    _te = va(() => {
      const jt = Yl[0] ?? Ke.workflowGitRepo;
      Ug(!1), bm([]), Ke.setWorkflowGitRepo(jt), Ke.setSelectedWorkflowEnvironmentId(void 0), Ke.setWorkflowGitBranch(""), jt !== void 0 && B3([jt]), uu("agent-triggers-section");
    }, [uu, Ke, B3, Yl]),
    vte = va(jt => {
      const vr = oe(jt),
        Ci = Yl.some(co => oe(co) === vr) ? Yl : [...Yl, jt];
      bm(Ci), Ke.setWorkflowGitRepo(Ci[0]), Ke.setSelectedWorkflowEnvironmentId(void 0), Ke.setWorkflowGitBranch(""), Lf(!1), B3(Ci), uu("agent-triggers-section");
    }, [uu, Ke, B3, Yl]),
    kte = va(jt => {
      const vr = oe(jt),
        Ci = Yl.filter(co => oe(co) !== vr);
      bm(Ci), Ke.setWorkflowGitRepo(Ci[0]), Ke.setWorkflowGitBranch(""), Ci.length <= 1 && Ug(!1), Ke.setSelectedWorkflowEnvironmentId(void 0), B3(Ci), uu("agent-triggers-section");
    }, [uu, Ke, B3, Yl]),
    $U = va(jt => {
      Ke.setWorkflowGitBranch(jt), uu("agent-triggers-section");
    }, [uu, Ke, B3]),
    xte = va(jt => {
      Ke.setSelectedWorkflowEnvironmentId(jt.id), Ke.setWorkflowGitRepo(void 0), Ke.setWorkflowGitBranch(""), Ug(!1), bm([]), Lf(!1);
      const vr = _h.find(Ci => Ci.id === jt.id || Ci.publicId === jt.publicId);
      vr !== void 0 && oI(wze(vr)), Ke.dispatchPrivateWorker({
        type: "load",
        state: {
          workerName: void 0,
          workspacePath: void 0,
          poolName: void 0,
          poolRepoLabel: void 0
        }
      }), uu("agent-triggers-section");
    }, [uu, Ke, oI, _h]),
    sI = va(jt => {
      Ke.setWorkflowGitRepo(void 0), Ke.setWorkflowGitBranch(""), Ke.setSelectedWorkflowEnvironmentId(void 0), Ug(!1), bm([]), Ke.dispatchPrivateWorker({
        type: "load",
        state: {
          enabled: !1,
          workerName: void 0,
          workspacePath: void 0,
          poolName: void 0,
          poolRepoLabel: void 0
        }
      }), Lf(jt), uu("agent-triggers-section");
    }, [uu, Ke]),
    Cte = va(() => {
      sI(!0);
    }, [sI]),
    Ste = va(() => {
      sI(!1);
    }, [sI]),
    lye = va(() => {
      Lf(!1), Ke.setSelectedWorkflowEnvironmentId(void 0), uu("agent-triggers-section");
    }, [uu, Ke]),
    cI = va(() => {
      Gd || Ke.workflowGitRepo === void 0 && Ke.selectedWorkflowEnvironmentId !== void 0 && !o7 && (F3 === void 0 || (F3.repoConfig?.repos.length ?? 0) > 1) || (Ke.setSelectedWorkflowEnvironmentId(void 0), Ke.setWorkflowGitRepo(void 0), Ke.setWorkflowGitBranch(""), bm([]), Ke.dispatchPrivateWorker({
        type: "load",
        state: {
          enabled: !1,
          workerName: void 0,
          workspacePath: void 0,
          poolName: void 0,
          poolRepoLabel: void 0
        }
      }), Lf(!1));
    }, [Ke, Gd, F3, o7]),
    Ete = va((jt, vr) => {
      Ke.addTrigger(jt, vr);
      const Ci = jt?.startsWith("git-") === !0,
        Mi = !(Ke.workflowGitRepo !== void 0 || Hg !== void 0 || Gd && Yl.length > 0);
      Ci ? (Mi && Lf(!1), !s2 && !O3 && (Ke.workflowGitRepo !== void 0 || Ke.selectedWorkflowEnvironmentId !== void 0 || Gd) && cI(), (o7 || a7.kind === "create-team-no-repo" || a7.kind === "create-team-multi-repo") && Ke.setSelectedWorkflowEnvironmentId(void 0)) : Mi && Lf(!s2), uu("agent-triggers-section");
    }, [uu, cI, Ke, s2, O3, Gd, Hg, o7, a7.kind, Yl.length]),
    Ate = va(jt => {
      const vr = Ke.triggers.find(Mi => Mi.id === jt),
        Ci = Ke.triggers.filter(Mi => Mi.id !== jt);
      Ke.removeTrigger(jt);
      const co = Ke.workflowGitRepo !== void 0 || Hg !== void 0 || Gd && Yl.length > 0;
      if (vr !== void 0 && !co) {
        const Mi = Ci.some(Nze),
          Ko = Ci.some(x0e);
        Ug(!1), bm([]), Lf(Ko && !Mi);
      }
      if (Ke.workflowGitRepo !== void 0 || Ke.selectedWorkflowEnvironmentId !== void 0 || Gd) {
        const Mi = s2 && !O3,
          Ko = Ci.some(Nze),
          Gu = Ci.some(x0e);
        !Mi && Ko && !Gu && cI();
      }
      uu("agent-triggers-section");
    }, [uu, cI, Ke, s2, O3, Gd, Hg, Yl.length]),
    {
      hashWorkerId: IU,
      hashWorkerSelectionError: Gj,
      setHashWorkerSelectionError: Tte,
      clearHashWorkerSelectionError: Wj,
      consumeHashWorkerId: $te
    } = He(),
    W8 = Ue({
      workflowGitRepo: Ke.workflowGitRepo,
      workflowGitBranch: Ke.workflowGitBranch,
      onWorkflowGitRepoChange: TU,
      onWorkflowGitBranchChange: $U,
      includeTeamOwnedRepos: !1,
      privateWorkerConfig: Tj,
      privateWorkerCallbacks: hte,
      readOnlyWorker: !1,
      forceLoadPrivateWorkers: IU !== void 0
    });
  Ie({
    hashWorkerId: IU,
    workers: W8.privateWorkers,
    isWorkersLoading: W8.isPrivateWorkersLoading || W8.isPrivateWorkersFetching,
    clearHashWorkerSelectionError: Wj,
    setHashWorkerSelectionError: Tte,
    consumeHashWorkerId: $te,
    onSelectWorker: W8.handleSelectWorker
  });
  const Ite = M.integrationAuth.pagerdutyConnected,
    {
      services: NU,
      isLoading: RU
    } = Ve(Ite),
    {
      projects: MU,
      isLoading: Hj,
      isError: PU
    } = De(!0),
    jU = il(() => {
      if (Gd) {
        const jt = yze(Yl);
        return jt.size >= 2 ? jt : void 0;
      }
      if (!(Hg === void 0 || Wq(Hg).length < 2)) return wze(Hg);
    }, [Gd, Hg, Yl]),
    Nte = il(() => ({
      RepositoryDropdown: q,
      BranchDropdown: H,
      GitPrOrgPicker: Z,
      SlackConversationPicker: V,
      MicrosoftTeamsChannelPicker: K,
      onEngageGithubUserSuggestions: Ca,
      pagerDutyServices: NU,
      pagerDutyServicesLoading: RU,
      sentryProjects: MU,
      sentryProjectsLoading: Hj,
      sentryProjectsError: PU,
      gitTriggerAllowedRepoIdentityKeys: jU
    }), [H, Z, q, V, K, Ca, NU, RU, MU, Hj, PU, jU]);
  kb(() => {
    Gj && (rt.error(Gj), Wj());
  }, [Gj, Wj]);