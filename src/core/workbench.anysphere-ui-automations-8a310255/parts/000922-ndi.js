function ndi({
  templates: r,
  suggestedTemplateNames: e,
  sectionTitles: a,
  defaultMoreSectionOpen: s
}) {
  if (e.length === 0) return [];
  const l = e.map(b => b.toLowerCase()),
    u = new Set(l),
    p = [],
    m = [];
  for (const b of r) u.has(b.name.toLowerCase()) ? p.push(b) : m.push(b);
  return p.sort((b, g) => l.indexOf(b.name.toLowerCase()) - l.indexOf(g.name.toLowerCase())), m.sort((b, g) => b.name.localeCompare(g.name)), [{
    kind: "suggested",
    title: a.suggested,
    templates: p
  }, ...(m.length > 0 ? [{
    kind: "more",
    title: a.more,
    templates: m,
    collapsible: !0,
    defaultOpen: s
  }] : [])];
}
i(ndi, "buildNamedTemplateGallerySections");
function rdi({
  templates: r,
  suggestedTemplateIds: e,
  sectionTitles: a,
  defaultMoreSectionOpen: s
}) {
  if (e.length === 0) return [];
  const l = new Set(e),
    u = [],
    p = [];
  for (const m of r) l.has(m.id) ? u.push(m) : p.push(m);
  return u.sort((m, b) => e.indexOf(m.id) - e.indexOf(b.id)), p.sort((m, b) => m.name.localeCompare(b.name)), [{
    kind: "suggested",
    title: a.suggested,
    templates: u
  }, ...(p.length > 0 ? [{
    kind: "more",
    title: a.more,
    templates: p,
    collapsible: !0,
    defaultOpen: s
  }] : [])];
}
i(rdi, "buildIdTemplateGallerySections");
function gon({
  templates: r,
  sectionTitles: e,
  defaultMoreSectionOpen: a
}) {
  const s = [],
    l = [];
  for (const u of r) u.featuredIndex !== void 0 && u.featuredIndex !== 0 ? s.push(u) : l.push(u);
  return s.sort((u, p) => u.featuredIndex - p.featuredIndex), l.sort((u, p) => u.name.localeCompare(p.name)), s.length === 0 ? [{
    kind: "suggested",
    templates: l
  }] : [{
    kind: "suggested",
    title: e.suggested,
    templates: s
  }, ...(l.length > 0 ? [{
    kind: "more",
    title: e.more,
    templates: l,
    collapsible: !0,
    defaultOpen: a
  }] : [])];
}
i(gon, "buildDefaultTemplateGallerySections");
function idi(r) {
  const e = AJn(27),
    {
      section: a,
      onSelectTemplate: s,
      themeTypeMapping: l
    } = r,
    u = a.defaultOpen === !0,
    [p, m] = lTt(u),
    [b, g] = lTt(a.collapsible !== !0 || u);
  if (u !== p && (m(u), u && g(!0)), a.templates.length === 0) return null;
  let _;
  e[0] !== s || e[1] !== a.kind || e[2] !== a.templates || e[3] !== l ? (_ = fw(hon, {
    templates: a.templates,
    sectionKind: a.kind,
    onSelectTemplate: s,
    themeTypeMapping: l
  }), e[0] = s, e[1] = a.kind, e[2] = a.templates, e[3] = l, e[4] = _) : _ = e[4];
  const k = _;
  if (a.collapsible === !0) {
    const A = b && a.expandedTitle !== void 0 ? a.expandedTitle : a.title;
    let $;
    e[5] === Symbol.for("react.memo_cache_sentinel") ? ($ = Ne({
      rootClass: "ui-automations-template-gallery__section",
      stylexStyles: mon(),
      className: "automations-template-gallery__section"
    }), e[5] = $) : $ = e[5];
    const I = $.className;
    let R, M;
    e[6] === Symbol.for("react.memo_cache_sentinel") ? (R = i(() => g(adi), "t4"), M = Ne({
      rootClass: "ui-automations-template-gallery__toggle",
      stylexStyles: Xui(),
      className: "automations-template-gallery__toggle"
    }), e[6] = R, e[7] = M) : (R = e[6], M = e[7]);
    const P = M.className;
    let j;
    e[8] === Symbol.for("react.memo_cache_sentinel") ? (j = Ne({
      rootClass: "ui-automations-template-gallery__toggle-icon",
      stylexStyles: Yui(),
      className: "automations-template-gallery__toggle-icon"
    }), e[8] = j) : j = e[8];
    let L;
    e[9] !== j.className ? (L = fw(Mn, {
      name: "chevron-down",
      size: 10,
      className: j.className
    }), e[9] = j.className, e[10] = L) : L = e[10];
    let z;
    e[11] !== b || e[12] !== M.className || e[13] !== L || e[14] !== A ? (z = W$e("button", {
      type: "button",
      onClick: R,
      className: P,
      "data-open": b,
      children: [A, L]
    }), e[11] = b, e[12] = M.className, e[13] = L, e[14] = A, e[15] = z) : z = e[15];
    const B = b && k;
    let F;
    return e[16] !== B || e[17] !== $.className || e[18] !== z ? (F = W$e("div", {
      className: I,
      children: [z, B]
    }), e[16] = B, e[17] = $.className, e[18] = z, e[19] = F) : F = e[19], F;
  }
  let x;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (x = Ne({
    rootClass: "ui-automations-template-gallery__section",
    stylexStyles: mon(),
    className: "automations-template-gallery__section"
  }), e[20] = x) : x = e[20];
  let C;
  e[21] !== a.title ? (C = a.title !== void 0 && fw("h3", {
    className: Ne({
      rootClass: "ui-automations-template-gallery__title",
      stylexStyles: Kui(),
      className: "automations-template-gallery__title"
    }).className,
    children: a.title
  }), e[21] = a.title, e[22] = C) : C = e[22];
  let E;
  return e[23] !== k || e[24] !== x.className || e[25] !== C ? (E = W$e("div", {
    className: x.className,
    children: [C, k]
  }), e[23] = k, e[24] = x.className, e[25] = C, e[26] = E) : E = e[26], E;
}
i(idi, "TemplateGallerySectionView");
function adi(r) {
  return !r;
}
i(adi, "_temp");
function odi(r) {
  const e = r.gitContext?.repos[0];
  if (r.gitContext !== void 0 && e !== void 0) return {
    repo: e,
    branch: r.gitContext.branch
  };
}
i(odi, "getPersistedGitConfig");
function sdi(r, e) {
  if (r === void 0) return !0;
  const a = r.prompts;
  if (a.length === 0 || a.every(b => b.text.trim() === "")) return !0;
  const s = r.triggers.map((b, g) => ({
      id: String(g),
      trigger: b
    })),
    l = odi(r),
    u = r.agentOptions?.environmentPublicId?.trim(),
    p = e?.privateWorkerHidesBranch === !0 && r.agentOptions?.privateWorkerLabels !== void 0,
    m = l !== void 0 ? {
      installationId: "0",
      repoNodeId: "",
      owner: "",
      name: l.repo,
      htmlUrl: "",
      archived: !1
    } : void 0;
  if (!Tze({
    triggers: s,
    workflowGitRepo: m,
    workflowGitBranch: l?.branch ?? "",
    workflowBranchHidden: p,
    selectedWorkflowEnvironmentId: u !== void 0 && u !== "" ? u : void 0
  })) return !0;
  for (const b of r.actions) if (b.kind === "mcp" || b.kind === "slack" && !b.generalized && b.channels.length === 0 || b.kind === "microsoftTeams" && !b.generalized && (b.tenantId.trim() === "" || b.teamId.trim() === "" || b.channelIds.length === 0)) return !0;
  return !1;
}
i(sdi, "persistedWorkflowHasBlockingEnableIssues");
function cdi(r, e) {
  return r === null || r.scope !== void 0 ? r : e === void 0 ? null : {
    ...r,
    scope: e
  };
}
i(cdi, "applyDefaultAutomationScopeToDraft");
function ldi(r) {
  return $ze({
    name: "Untitled",
    description: "",
    triggers: [],
    workflowActions: pYt.map(e => C1e(e)),
    prompts: [],
    selectedModel: "",
    memoryEnabled: !0,
    scope: r?.scope ?? "private",
    chainPromptsEnabled: !1
  });
}
i(ldi, "getDefaultWorkflowData");
var udi = 1;
function ddi(r) {
  if (typeof r != "string") return !1;
  const e = r.toLowerCase().trim(),
    a = e.lastIndexOf("@");
  if (a < 0) return !1;
  const s = e.slice(a + 1).trim();
  return s === "anysphere.co" || s === "cursor.com";
}
i(ddi, "isInternalEmail");
function pdi(r) {
  return r === udi;
}
i(pdi, "isInternalTeam");
function mdi({
  allOnboardingAgentsEnabled: r,
  canManageTeamSettings: e,
  isTeamScope: a
}) {
  return a && !e || a && e && r ? "learn-more" : "get-started";
}
i(mdi, "getManagedAgentsOnboardingEntry");
function fdi(r) {
  return r === "learn-more" ? "Learn More" : "Get Started";
}
i(fdi, "getManagedAgentsOnboardingEntryLabel");
function bon(r, e) {
  return `${r}/${e}`;
}
i(bon, "getManagedAgentsOnboardingEntryPath");
var hdi = "agent",
  YBi = ["bugbot", "pr-routing", "security"];
function gdi(r) {
  return YBi.find(e => e === r);
}
i(gdi, "parseManagedAgentsOnboardingAgentId");
function bdi(r, e) {
  return `${bon(r, "get-started")}?${hdi}=${e}`;
}
i(bdi, "getManagedAgentsOnboardingAgentPath"), gB();
function ydi(r) {
  const e = new Map();
  for (const a of r) {
    if (a.mcpServers.length === 0) continue;
    const s = JJn([a]);
    for (const l of a.mcpServers) e.set(l.name.toLowerCase(), {
      displayName: a.displayName,
      ...(s !== void 0 ? {
        logoUrl: s
      } : {})
    });
  }
  return e;
}
i(ydi, "buildMcpPluginByServerName");
function sye(r) {
  if (r === void 0) return;
  const e = r.trim();
  return e === "" ? void 0 : e.toLowerCase();
}
i(sye, "normalizeName");
function KBe(r) {
  if (r === void 0) return;
  const e = r.trim();
  if (e !== "") try {
    return new URL(e).toString().toLowerCase();
  } catch {
    try {
      return new URL(`https://${e}`).toString().toLowerCase();
    } catch {
      return;
    }
  }
}
i(KBe, "normalizeMcpUrl");
function wdi(r) {
  const e = new Map();
  for (const a of r ?? []) {
    const s = sye(a.name);
    s === void 0 || e.has(s) || e.set(s, a);
  }
  return e;
}
i(wdi, "buildHintMap");
function _di(r, e, a, s) {
  if (s === void 0 || s.length === 0) return;
  if (r !== void 0) {
    const p = s.find(m => m.id !== void 0 && String(m.id) === r);
    if (p !== void 0) return p;
  }
  const l = sye(e);
  if (l !== void 0) {
    const p = s.find(m => sye(m.name) === l);
    if (p !== void 0) return p;
  }
  const u = KBe(a?.url);
  if (u !== void 0) {
    const p = s.find(m => KBe(m.url) === u);
    if (p !== void 0) return p;
  }
}
i(_di, "findServerMatch");
function vdi(r, e, a) {
  const s = wdi(e);
  return r.map(l => {
    if (l.action.kind !== "mcp") return l;
    const u = l.action.server,
      p = u?.name,
      m = u?.id,
      b = s.get(sye(p) ?? "") ?? l.mcpSetupHint,
      g = _di(m, p, b, a);
    if (g !== void 0) return l.mcpSetupHint === void 0 && g.name === p && (g.id === void 0 || m === String(g.id)) ? l : {
      ...l,
      mcpSetupHint: void 0,
      action: {
        ...l.action,
        server: {
          ...(g.id !== void 0 ? {
            id: String(g.id)
          } : {}),
          name: g.name
        }
      }
    };
    const k = {
      name: b?.name ?? p ?? "",
      ...(b?.url !== void 0 ? {
        url: b.url
      } : {})
    };
    return {
      ...l,
      mcpSetupHint: k
    };
  });
}
i(vdi, "resolveTemplateMcpActionsForPrefill");
function kdi({
  availableServers: r,
  serverName: e,
  mcpAuthMode: a
}) {
  return a === "creator_user" || r === void 0 ? !1 : !r.some(s => s.name.toLowerCase() === e.toLowerCase());
}
i(kdi, "isMcpServerMissing");
var JBi = 1,
  QBi = 2;
function yon(r) {
  return r !== void 0 && r.repos.length === 0;
}
i(yon, "hasNoRepoConfigIdentity");
function won(r) {
  const e = r.environmentJson;
  return e === void 0 || e.trim() === "" || e.trim() === "{}";
}
i(won, "hasBlankEnvironmentJson");
function xdi({
  environments: r,
  scope: e
}) {
  const a = e === "team" ? QBi : JBi;
  return r.find(s => s.scope === a && yon(s.repoConfig) && won(s));
}
i(xdi, "findReusableNoRepoAutomationEnvironment");
function Cdi(r) {
  return yon(r.repoConfig) && won(r);
}
i(Cdi, "isHiddenNoRepoAutomationEnvironment");
var Sdi = new Intl.Collator(void 0, {
    sensitivity: "base",
    numeric: !0
  }),
  Edi = "refs/heads/",
  eqi = ["main", "master"];
function XBe(r) {
  return r.startsWith(Edi) ? r.slice(Edi.length) : r;
}
i(XBe, "stripBranchRefPrefix");
function Adi(r, e) {
  const a = e !== void 0 ? XBe(e) : void 0;
  return {
    branches: [...new Set(r.map(XBe))].sort((l, u) => {
      if (a !== void 0 && a !== "") {
        if (l === a && u !== a) return -1;
        if (u === a && l !== a) return 1;
      }
      return Sdi.compare(l, u);
    }),
    defaultBranch: a
  };
}
i(Adi, "selectOriginBranches");
function Tdi(r, e) {
  return e !== void 0 && e !== "" && r.includes(e) ? e : eqi.find(a => r.includes(a));
}
i(Tdi, "resolvePinnedBranch");
function _on(r, e) {
  return r === e ? 0 : r.startsWith(e) ? 1 : 2;
}
i(_on, "branchMatchRank");
function $di(r, e, a) {
  return [...r].sort((s, l) => {
    if (a !== void 0) {
      if (s === a && l !== a) return -1;
      if (l === a && s !== a) return 1;
    }
    if (e !== "") {
      const u = _on(s.toLowerCase(), e) - _on(l.toLowerCase(), e);
      if (u !== 0) return u;
    }
    return Sdi.compare(s, l);
  });
}
i($di, "orderBranchNamesForQuery");
function Idi(r) {
  const e = new Map();
  for (const a of r) e.set(a.id, a.name);
  return e;
}
i(Idi, "slackConversationsToNameMap");
function von(r) {
  return [...new Set(r.map(e => e.trim()).filter(e => e.length > 0))].sort();
}
i(von, "normalizeSlackConversationIds");
function Ndi(r, e) {
  if (r === void 0 || r.length === 0) return [];
  const a = new Set(e.map(s => s.id));
  return von(r.filter(s => !a.has(s)));
}
i(Ndi, "getMissingSlackConversationIds");
function Rdi(r, e) {
  if (e.length === 0) return [...r];
  const a = new Set(r.map(l => l.id)),
    s = [...r];
  for (const l of e) a.has(l.id) || (a.add(l.id), s.push(l));
  return s;
}
i(Rdi, "mergeSlackConversationsWithAdditionalIds");
export { WNi as ACCESS_EDIT, UNi as ACCESS_PRIVATE, GNi as ACCESS_VIEW, A1 as ACTION_REGISTRY, udi as ANYSPHERE_TEAM_ID, YAi as APPROVAL_AGENT_MANAGED_TYPE, XAi as APPROVAL_AGENT_METADATA_MARKER, Fee as AUTOMATIONS_INLINE_MENU_MIN_WIDTH, Vti as AUTOMATIONS_MENU_SIZE, tDi as AUTOMATIONS_ROW_ACTIONS_MENU_WIDTH, NBi as AUTOMATION_RUN_ACTION_STATUS_VM_CASES, $Bi as AUTOMATION_RUN_DISPLAY_STATUS_VM_CASES, TBi as AUTOMATION_RUN_STATUS_VM_CASES, IBi as AUTOMATION_RUN_TRIGGER_VM_TYPES, pDi as AUTOMATION_TOOLTIP_STYLE, OOi as AUTOMATION_VISIBILITY_SCOPES, C0e as ActionFormRenderer, R0e as ActionStatusIcon, ari as ActionsSection, Oti as AgentSettingsForm, rXt as AsyncAgentsList, lrn as AutomationPromptEditorCard, uri as AutomationPromptTextarea, s1e as AutomationRowActions, wli as AutomationRunSummaryBody, kli as AutomationRunSummaryDialog, UP as AutomationSection, bFe as AutomationsCompactSearchInput, sKt as AutomationsGatesProvider, Hzr as AutomationsListPageShell, aan as AutomationsModelPickerContent, cKt as AutomationsNavProvider, lKt as AutomationsRuntimeProvider, Cui as AutomationsRuntimeStub, pci as AutomationsToolbarPortalContext, x1e as BUILTIN_ACTION_TYPES, S0e as CUSTOMER_EVAL_STATIC_METRIC_OPTIONS, Xti as CUSTOMER_EVAL_STATIC_METRIC_TOOL_CALL_COUNT, mri as ChangeOwnerModal, mv as CloudAgentEffortMode, Iee as ConnectIntegrationButton, rtn as ConnectIntegrationButtonBase, nni as CustomerEvalDefinitionForm, Hnn as CustomerEvalDetailFormStack, Wnn as CustomerEvalDetailFrame, wni as CustomerEvalDetailShell, Lni as CustomerEvalRunHistory, Ynn as CustomerEvalsList, qni as CustomerEvalsTabbedList, ej as DAYS_OF_WEEK, XBi as DEFAULT_AUTOMATIONS_SUGGESTED_TEMPLATE_NAMES, ZBe as DEFAULT_DYNAMIC_POPULAR_TEMPLATE_IDS, pYt as DEFAULT_ENABLED_ACTION_TYPES, Ree as DEFAULT_ENVIRONMENT_SELECTION_LABEL, VJr as DEFAULT_NEW_REPOSITORY_LABEL, Jui as DYNAMIC_POPULAR_TEMPLATE_REPLACEMENT_IDS, bri as EnvironmentSection, BYr as GITLAB_COM_UUID, fKt as GIT_PR_EVENT_SUBTYPE_LABELS, aDi as INITIAL_CUSTOMER_EVAL_DRAFT, A1e as INITIAL_PRIVATE_WORKER, dee as InlineAllowlistSelect, C8 as InlineAuthorSelect, nOe as InlineCronConfig, bJt as InlineGitCICompletedConfig, yJt as InlineGitLabelConfig, wJt as InlineGitPrConfig, _Jt as InlineGitPullRequestReviewCommentConfig, vJt as InlineGitPushConfig, OQt as InlineLinearConfig, zQt as InlineMicrosoftTeamsChannelCreatedConfig, BQt as InlineMicrosoftTeamsConfig, qQt as InlinePagerDutyConfig, FZr as InlineRepoConfig, rg as InlineSelect, ZQt as InlineSentryConfig, KQt as InlineSlackChannelCreatedConfig, QQt as InlineSlackConfig, een as InlineSlackReactionAddedConfig, Rs as InlineTriggerButton, oc as InlineTriggerText, ten as InlineWebhookConfig, l1e as LINEAR_EVENT_TYPE_LABELS, vui as LOADING_SUMMARY, Cme as LinearIcon, hdi as MANAGED_AGENTS_ONBOARDING_AGENT_QUERY_PARAM, uKr as MULTI_REPO_COMPATIBILITY_MESSAGE, sXt as MakeDeployManagedModal, qti as McpActionForm, ern as McpServerSubmenu, Hti as McpStatusBadge, xii as MemoriesSection, nen as Menu, i0e as MenuItem, Onn as MicrosoftTeamsActionForm, ren as MobileDropdownTrigger, atn as MultiTriggerForm, KNi as NOOP_PRIVATE_WORKER_CALLBACKS, YY as ORIGIN_REPO_CLONE_HOST, CKt as ORIGIN_REPO_NODE_ID_PREFIX, Mq as PAGERDUTY_EVENT_TYPE_LABELS, Sme as PagerDutyIcon, Jci as PlatformTestModalShell, znn as PrCommentActionForm, Qii as PrivateWorkerProviderDropdown, Drn as PrivateWorkerRepositoriesTooltipContent, Wze as PromptTextareaWithMentions, oci as PromptsSection, uon as RUN_SUMMARY_WINDOWS, lXt as ReadOnlyWorkflowBanner, CBr as ResolvedSlackConversationsProvider, Zan as RowActionsCell, Kan as RowDateCell, Xan as RowDurationCell, Yan as RowModelCell, Jan as RowStatusBadge, Qan as RowToolsCell, eon as RowTriggerCell, $Be as RunFailureBanner, Wli as RunHistoryTable, Jli as RunSummaryOverview, FBe as RunTriggerActivity, dui as RunsFilterDropdown, AOe as SCM_REPOSITORY_DROPDOWN_MENU_WIDTH_PX, hKr as SCM_REPOSITORY_DROPDOWN_MULTI_REPO_MENU_WIDTH_PX, Fq as SCM_TRIGGER_PROVIDER_LABELS, KAi as SECURITYBOT_METADATA_MARKER, JAi as SECURITY_AGENT_MANAGED_TYPES, QP as SENTRY_EVENT_TYPE_LABELS, qNi as SWITCH_TO_ME, BNi as SWITCH_TO_SA, OYr as ScmPickerFooterActions, uv as SectionCaption, Eme as SentryIcon, CJr as SharedBranchPicker, Xji as SharedRepositoryPicker, yQr as SharedSlackConversationPicker, itn as SingleTriggerCard, Bnn as SlackActionForm, nP as SlackIcon, Q0e as StatCard, gci as StickyToolbar, trn as SuggestionIcon, pKt as TEMPLATE_AVATAR_COLORS, XOr as TEMPLATE_FALLBACK_ICONS, uKt as TEMPLATE_GALLERY_FILTERS, YOr as TEMPLATE_ICON_OVERRIDES, FKt as TemplateCard, tdi as TemplateGallery, pan as ToolValidationStatus, pXt as ToolValidationWarningModal, N8 as TriggerIcon, I8 as TriggerRow, mXt as UnsavedChangesModal, Tci as WebhookConfigPanel, lYt as WebhookScopeChangeConfirmModal, aJt as addGitCICompletedRepo, nJt as addGitLabelRepo, ZYt as addGitPrOrg, HYt as addGitPrRepo, sJt as addSlackChannel, cdi as applyDefaultAutomationScopeToDraft, Tze as areAllTriggersFullyConfigured, sen as areRepositoriesMultiRepoCompatible, HBe as automationRunViewModelEquals, jtn as buildAutomationAgentOptionsPayload, uWr as buildGithubOrgTargetValue, rdi as buildIdTemplateGallerySections, ydi as buildMcpPluginByServerName, $ze as buildMultiTriggerWorkflowDraft, ndi as buildNamedTemplateGallerySections, lWr as buildOriginOrgTargetValue, tFe as buildOriginRepoCloneUrl, SKt as buildOriginRepoNodeId, EKt as buildOriginRepoPickerRow, rOe as buildRepoConfigIdentity, fKr as buildRepositoryUrl, bOe as buildWorkflowMultiRepoConfig, VBe as chainFingerprint, pKr as clampToMultiRepoSelectionLimit, cKr as clearCachedBranch, don as computeSummaryFromRuns, Otn as consumePendingEnableRequest, see as createCronTriggerDraftState, CYt as createGitCICompletedTriggerDraftState, kYt as createGitIssueCommentTriggerDraftState, vYt as createGitLabelTriggerDraftState, Oq as createGitPrTriggerDraftState, xYt as createGitPullRequestReviewCommentTriggerDraftState, cee as createGitPullRequestReviewTriggerDraftState, _Yt as createGitPushTriggerDraftState, S1e as createGitReviewThreadTriggerDraftState, lee as createGitWorkflowRunTriggerDraftState, E1e as createLinearTriggerDraftState, $Yt as createMicrosoftTeamsChannelCreatedTriggerDraftState, TYt as createMicrosoftTeamsTriggerDraftState, zq as createPagerDutyTriggerDraftState, sj as createSentryTriggerDraftState, EYt as createSlackChannelCreatedTriggerDraftState, AYt as createSlackReactionAddedTriggerDraftState, SYt as createSlackTriggerDraftState, bJr as createStorageRecentReposAdapter, IYt as createWebhookTriggerDraftState, Unn as customerEvalDetailContentStyleForProps, Gnn as customerEvalDetailFormStackStyleForProps, oye as dashboardAgentNameColumnFlexWidth, fJr as dedupeMicrosoftTeams, gOr as defaultBrowserAgentSettingsPlatformCapabilities, bOr as defaultBrowserAsyncAgentsListPlatformCapabilities, NFe as deriveAccessLevel, Bui as deriveDefaultScope, PFe as derivePrivateWorkerStateFromLabels, UGr as deriveRunAs, n0e as deriveSlackBotMembershipWarnings, Rze as describeUtcCronSchedule, v8 as extractRepoSlug, hJr as filterMicrosoftTeamsOptions, tui as filterRuns, xui as filterRunsForVisibleWorkflows, dKt as filterTemplates, Gan as findLinkableTextForVm, xdi as findReusableNoRepoAutomationEnvironment, y8 as findStoredRepoSelectionValue, LFe as formTriggersNeedGithubUserSuggestions, kOe as formatBotMembershipWarning, ctn as formatMicrosoftTeamsChannelLabel, nFe as formatOriginRepoPickerDisplayName, JQt as formatPrivateTriggerRiskWarning, Lrn as formatPrivateWorkerRepository, AKt as formatRelativeTime, Yy as formatRepoDisplayName, a6 as formatRepoFullName, BOr as formatRunTimestamp, HZr as formatSlackConversationFallbackLabel, Q1e as formatSlackConversationLabel, yui as formatTimestamp, tj as generateCronExpression, MBe as getActionContextLabelForVm, Dan as getActionErrorDescriptionForVm, aye as getActionTypeLabel, qan as getActionUrlForVm, uli as getActionsSummaryForVm, _ze as getAutomationPermissions, DBe as getAutomationRunRetryStateForVm, BGr as getAutomationScopeCopy, qGr as getAutomationScopeGroupLabel, dWr as getChannelsFromConfig, ian as getCompactTriggerDisplayName, I1e as getCronTriggerData, ldi as getDefaultWorkflowData, cj as getDisplayTriggerType, edi as getDynamicPopularTemplateIds, NBe as getFailureCtaHrefForVm, qq as getGitCICompletedTriggerData, N1e as getGitLabelTriggerData, jYt as getGitOrgTargetDisplayName, k8 as getGitTriggerData, qnn as getHumanReadableMcpError, BFe as getLinearTriggerData, VC as getLocalTimezoneAbbreviation, bdi as getManagedAgentsOnboardingAgentPath, mdi as getManagedAgentsOnboardingEntry, fdi as getManagedAgentsOnboardingEntryLabel, bon as getManagedAgentsOnboardingEntryPath, mJr as getMicrosoftTeamsOptionLabel, Ndi as getMissingSlackConversationIds, cen as getMultiRepoSelectionDisabledReason, aen as getMultiRepoSelectionLimitMessage, COe as getMultiRepoSelectionLimitReason, j1e as getPagerDutyTriggerData, jrn as getPrivateWorkerRepositories, vOe as getPublicSlackConversationsWithoutBotMembership, XC as getRe2RegexValidationError, mWr as getReposFromConfig, _ee as getRepositoryProviderKey, oen as getRepositoryProviderKeyFromStored, Qy as getRepositorySelectionKey, EOe as getRepositorySelectionSummary, $1e as getRepositoryUrl, VZr as getResolvedPublicSlackConversation, ZZr as getResolvedPublicSlackConversations, _Oe as getResolvedSlackChannelConversation, t0e as getResolvedSlackChannelConversations, wOe as getResolvedSlackConversation, oli as getRunActionStatusLabelForVm, Tan as getRunDisplayStatusForVm, rye as getRunFailureDisplayForVm, Ian as getRunStatusDisplayLabelForVm, UBe as getRunStatusLabel, $an as getRunStatusLabelForVm, ali as getRunTriggerTypeLabelForVm, qFe as getSentryTriggerData, Nan as getSkipReasonDisplayForVm, FYt as getSlackChannelCreatedTriggerData, YQt as getSlackChannelsWithoutBotMembership, pWr as getSlackConversationIdsFromFormState, zFe as getSlackReactionAddedTriggerData, MLi as getSlackRegexValidationError, P1e as getSlackTriggerData, EOr as getTemplateColor, XDe as getTemplateColorIndex, PKt as getTemplateFallbackIcon, mKt as getTemplateGalleryCategoryColor, tte as getTriggerDescriptionForVm, lli as getTriggerDetailTextForVm, MFe as getTriggerDraftFormStateSource, UFe as getTriggerLabel, GBe as getTriggerTypeLabel, Uan as getTriggerUrlForVm, Qui as getUsedTemplateIdsForCurrentUser, ztn as getWebhookAuthHeaderPermissions, J1e as getWorkflowEnvironmentRepoTooltip, Wq as getWorkflowEnvironmentRepos, H$ as getWorkflowRepoCountLabel, wee as getWorkflowRepositorySelectionValue, bui as groupRunsByChain, DYt as hasAnyTriggerNeedingAuth, yei as hasAutomationPrefillSearchParam, rFe as hasDistinctFilledGlyph, u6 as highlightMatches, dKr as isAtMultiRepoSelectionLimit, pli as isFailedRunWithoutComposerForVm, fYt as isGitAddTriggerType, Cdi as isHiddenNoRepoAutomationEnvironment, ddi as isInternalEmail, pdi as isInternalTeam, kdi as isMcpServerMissing, ien as isOriginCloudAgentRepository, d1e as isOriginRepoNodeId, jBe as isOriginRepoUrlForVm, Oan as isOriginRunForVm, mYt as isScmTriggerProvider, oj as isServiceAccountVisibilityScope, ZC as isSpecificPeopleGithubAllowlist, IBe as isSupersededAutomationRunForVm, hYt as isTeamAutomationScope, pon as isTeamScopedRuntime, fon as isTemplateGalleryCatalogReady, gYt as isUserRunTeamEditableVisibilityScope, AOr as localHourToUtc, ZGr as matchMcpServersByAuthRefs, utn as mergeRecents, Rdi as mergeSlackConversationsWithAdditionalIds, stn as microsoftTeamsChannelKey, pJr as microsoftTeamsOptionKey, nze as microsoftTeamsTeamKey, wKt as newHourlyCronExpression, Cze as normalizeAutomationPrefillWorkflowData, Brn as normalizeCloudAgentEffortMode, KBe as normalizeMcpUrl, W$ as normalizeRepoUrlForEnvironmentIdentity, T1e as normalizeRepoUrlForWeb, von as normalizeSlackConversationIds, $di as orderBranchNamesForQuery, gei as parseAutomationPrefillFromSearchParams, JDe as parseCronForDisplay, PYt as parseGitOrgTargetValue, gdi as parseManagedAgentsOnboardingAgentId, bNe as parseOriginRepoCloneUrl, _Kt as parseScheduleFromCron, Pq as parseScheduleType, sdi as persistedWorkflowHasBlockingEnableIssues, iai as processAvailableModels, g0e as recentRepoIdentityKey, oJt as removeGitCICompletedRepo, rJt as removeGitLabelRepo, KYt as removeGitPrOrg, VYt as removeGitPrRepo, cJt as removeSlackChannel, MWr as reorderWithCachedAndDefault, XYt as replaceGitPrOrg, GQt as repoFromWorkflowEnvironmentEntry, C3 as repoMatchesStored, RWr as resolveDefaultBranch, Uti as resolveMcpServerStatusTarget, Tdi as resolvePinnedBranch, e0e as resolveSlackConversationLabel, jKt as resolveTemplateFilledIcon, vdi as resolveTemplateMcpActionsForPrefill, Adi as selectOriginBranches, EQr as setPendingEnableRequest, ZJr as shouldShowClearRepositorySelection, _tn as shouldShowDefaultEnvironmentMenuSelection, Rnn as shouldWarnForServiceAccountScopePromotion, Mnn as shouldWarnForUserTeamEditableScopeSelection, Pnn as shouldWarnForWebhookScopeChange, Idi as slackConversationsToNameMap, PBe as sortActionsByTimestampForVm, Bq as splitRepoOwnerAndName, XBe as stripBranchRefPrefix, aai as toAutomationsModelListOptions, ltn as toRecentRepoEntry, WQt as toWorkflowEnvironmentRepoEntry, ng as triggerTypeFromDraft, qYt as updateCronExpression, W1e as updateGitCICompletedBranch, G1e as updateGitCICompletedCondition, XFe as updateGitCICompletedIgnoreBaseFailures, eJt as updateGitCommentContains, tJt as updateGitCommentContainsIsRegex, QYt as updateGitCommenterAllowlist, lj as updateGitLabelField, YYt as updateGitPrTargetMode, WYt as updateGitPushBranch, GYt as updateGitPushRepo, JYt as updateGitUserAllowlist, fee as updateLinearProjects, QFe as updateLinearTeams, dJt as updateSlackBlockUnauthenticated, fJt as updateSlackChannelCreatedNameContains, mJt as updateSlackCompletionCustomEmoji, pJt as updateSlackCompletionMode, lJt as updateSlackMessageContains, uJt as updateSlackMessageContainsIsRegex, iWr as useAgentFormState, MYt as useAutomationPrivateWorker, Ew as useAutomationsGate, c1e as useAutomationsNavigate, L0 as useAutomationsRuntime, p0e as useDebounceValue, CWr as useLoadEditingAgent, _Or as useOptionalAutomationsRuntime, NYt as usePrivateWorkerFormState, ij as useResolvedSlackConversations, pui as useRunHistoryColumns, kui as useRunSummary, AWr as useValidateAutomationToolsStateMachine, YDe as utcHourToLocal, u1e as validateCronExpression };