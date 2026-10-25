return KM(CBr, {
    value: Bj,
    children: [KM("div", {
      className: Ne({
        rootClass: "ui-automations-surface",
        stylexStyles: xti(),
        className: "automations-surface"
      }).className,
      "data-vr": "agent-settings-form",
      children: [np(j, {
        breadcrumbLabel: vne,
        title: !ze && Ke.name === "Untitled" ? "" : Ke.name,
        onTitleChange: Fc ? jt => {
          Ke.setName(jt), uu("agent-name-input");
        } : void 0,
        titlePlaceholder: ze ? "Untitled Automation" : no,
        autoFocusTitle: !ze,
        onTitleBlur: Gte,
        titleError: sd["agent-name-input"],
        enabled: ze ? V8 : Er,
        authorName: e?.ownerName,
        onEnabledChange: ze ? e !== null && m !== void 0 && Ud ? Jte : void 0 : Ir,
        onDelete: ze && mc ? Yte : void 0,
        managedByActionLabel: ze && as ? dne : void 0,
        onManagedByAction: ze && as ? Kte : void 0,
        onChangeOwner: ze && af && L !== void 0 && e !== null ? () => f6(!0) : void 0,
        onCopyJson: cne,
        onDuplicateAutomation: pne ? mne : void 0,
        onCopyShareLink: lne ? une : void 0,
        onTest: ze && fc ? Rte : void 0,
        testDisabled: wne,
        tabs: b,
        activeTab: g,
        onTabChange: _ne,
        onDone: Fc || kc ? jte : void 0,
        doneDisabled: GU || UU || zn || ze && !$r || !Jo && m7 && c7,
        doneDisabledReason: l7,
        doneLabel: GU ? ze ? "Saving..." : "Creating..." : ze ? "Save" : "Create",
        scopeConfig: On != null ? {
          scope: Ke.automationScope,
          onScopeChange: Wte,
          canShareWithTeam: vn,
          canSelectScope: Cr,
          blockedReason: "Only the creator or a team admin can change access",
          isOwner: xn || !ze,
          isDeployManaged: ca,
          showTeamEditableOption: !0,
          showUserTeamEditableOption: !0
        } : void 0,
        showEnabledToggle: !ze || m !== void 0,
        enabledReadOnly: ze && !Ud,
        statusExtra: kne,
        titleExtra: so ? np(lXt, {
          message: Ts
        }) : void 0
      }), KM("div", {
        className: Ne({
          rootClass: "ui-automations-content-container",
          stylexStyles: [aXt(), vti()],
          className: "automations-content-container automations-detail-content"
        }).className,
        children: [Xp !== null && Object.keys(sd).length === 0 && KM("div", {
          className: Ne({
            rootClass: "ui-automations-validation-error",
            stylexStyles: Cti(),
            className: "automations-validation-error"
          }).className,
          children: [np("span", {
            className: Ne({
              rootClass: "ui-automations-validation-error__message",
              stylexStyles: Eti(),
              className: "automations-validation-error__message"
            }).className,
            children: Xp
          }), np("button", {
            type: "button",
            onClick: () => $p(null),
            className: Ne({
              rootClass: "ui-automations-button-reset",
              stylexStyles: [PLi.base, Sti()],
              className: "automations-button-reset automations-validation-error__dismiss"
            }).className,
            children: np(Mn, {
              name: "close",
              size: 14,
              className: Ne({
                rootClass: "ui-automations-icon-xs",
                stylexStyles: ULi.base,
                className: "automations-icon-xs"
              }).className
            })
          })]
        }), np("div", {
          className: Ne({
            rootClass: "ui-dashboard-sections",
            stylexStyles: Ati(),
            className: "dashboard-sections"
          }).className,
          children: KM("div", {
            "aria-disabled": so,
            className: Ne({
              rootClass: "ui-automations-detail-form-stack",
              stylexStyles: kti(),
              className: "automations-detail-form-stack"
            }).className,
            children: [np("div", {
              id: "agent-triggers-section",
              className: Ne({
                rootClass: "ui-automations-section-state",
                stylexStyles: Ize(),
                className: "automations-section-state"
              }).className,
              "data-readonly": so,
              children: KM("div", {
                className: Ne({
                  rootClass: "ui-automations-section",
                  stylexStyles: wWt(),
                  className: "automations-section"
                }).className,
                children: [np("div", {
                  className: Ne({
                    rootClass: "ui-automations-section-header",
                    stylexStyles: _Wt(),
                    className: "automations-section-header"
                  }).className,
                  children: np("h3", {
                    className: Ne({
                      rootClass: "ui-automations-section-title",
                      stylexStyles: vWt(),
                      className: "automations-section-title"
                    }).className,
                    children: "Triggers"
                  })
                }), np($Wr.Provider, {
                  value: fs != null,
                  children: np(atn, {
                    triggers: Ke.triggers,
                    linearTeams: vt,
                    allRepos: gn,
                    currentUserGithubUsername: Vn,
                    githubUserSuggestions: Dc,
                    isLoadingGithubUsers: po,
                    slackConversations: St,
                    webhookAgentId: e?.automationId ?? si ?? void 0,
                    getWebhookEndpoint: Fe.getWebhookEndpoint,
                    writeClipboardText: Fe.writeClipboardText,
                    createWebhookApiKey: fne,
                    isCreatingApiKey: hne,
                    isTeamAdmin: vn,
                    canGenerateWebhookAuthHeader: gne,
                    webhookAuthRestrictionTitle: bne,
                    webhookAuthRestrictionMessage: yne,
                    includeTeamOwnedRepos: !1,
                    teamScopeOnly: hs,
                    onEnsureWebhookAgent: Zte,
                    onAddTrigger: Ete,
                    onRemoveTrigger: Ate,
                    onUpdateTrigger: (jt, vr) => {
                      Ke.updateTrigger(jt, vr), uu("agent-triggers-section");
                    },
                    triggerErrorIds: Fb,
                    sectionError: sd["agent-triggers-section"],
                    environmentTriggerRepoMismatchWarning: u7,
                    issuesEnabled: wh,
                    gitlabExtendedTriggersEnabled: Pw,
                    bitbucketExtendedTriggersEnabled: O8,
                    readOnly: so,
                    deps: Nte
                  })
                })]
              })
            }), KM("div", {
              id: "agent-prompts-section",
              "aria-disabled": Mj || void 0,
              inert: Mj,
              className: Ne({
                rootClass: "ui-automations-section-state",
                stylexStyles: Ize(),
                className: "automations-section-state"
              }).className,
              "data-locked": Mj,
              children: [np("div", {
                className: Ne({
                  rootClass: "ui-automations-section-highlight",
                  stylexStyles: jnn(),
                  className: "automations-section-highlight"
                }).className,
                children: np(F, {
                  prompts: Ke.prompts,
                  selectedModel: Ke.selectedModel,
                  selectedModelSelection: Ke.selectedModelSelection,
                  onRemovePrompt: Ke.handleRemovePrompt,
                  onPromptChange: (jt, vr) => {
                    Ke.handlePromptChange(jt, vr), uu("agent-prompts-section");
                  },
                  onModelChange: Ke.setSelectedModel,
                  onModelChangeSilent: Ke.setSelectedModelSilent,
                  existingActionTypes: Ke.workflowActions.map(jt => oee(jt.action)).filter(jt => jt !== null),
                  onAddAction: Ke.addWorkflowAction,
                  triggers: Ke.triggers,
                  workflowActions: Ke.workflowActions,
                  readOnly: so,
                  toolValidationState: Nj,
                  onValidatePrompt: Ote,
                  availableMcpServers: h6,
                  onAddMcpAction: Ke.addMcpAction,
                  evidenceHighlights: Pte,
                  activeSuggestionCount: U3.length,
                  activeSuggestionLabels: U3.map(jt => jt.label),
                  emptyPromptError: Ke.prompts.length > 0 ? sd["agent-prompts-section"] : void 0,
                  prefillToolWarning: E !== null,
                  repoUrl: AU.repoUrl,
                  gitRef: AU.gitRef,
                  chainPrompts: yte
                })
              }), Ke.prompts.length === 0 && np("div", {
                className: Ne({
                  rootClass: "ui-automations-caption-slot",
                  stylexStyles: h1e(),
                  className: "automations-caption-slot"
                }).className,
                children: sd["agent-prompts-section"] !== void 0 && np(uv, {
                  variant: "warning",
                  message: sd["agent-prompts-section"]
                })
              })]
            }), KM("div", {
              id: "agent-actions-section",
              "aria-disabled": Pj || void 0,
              inert: Pj,
              className: Ne({
                rootClass: "ui-automations-section-state",
                stylexStyles: Ize(),
                className: "automations-section-state"
              }).className,
              "data-readonly": so && !kc,
              "data-locked": Pj,
              children: [np("div", {
                className: Ne({
                  rootClass: "ui-automations-section-highlight",
                  stylexStyles: jnn(),
                  className: "automations-section-highlight"
                }).className,
                children: np(P, {
                  actionErrorIds: M3,
                  automationId: e?.automationId ?? si,
                  workflowActions: Ke.workflowActions,
                  triggers: Ke.triggers,
                  workflowGitRepo: Ke.workflowGitRepo,
                  workflowMultiRepos: Gd ? Yl : [],
                  selectedEnvironment: Hg,
                  hasUnresolvedEnvironmentSelection: Ke.selectedWorkflowEnvironmentId !== void 0 && Hg === void 0 && !o7 && jw.kind !== "unset",
                  isTeamAdmin: vn,
                  includeTeamOwnedRepos: !1,
                  teamScopeOnly: hs,
                  onAddWorkflowAction: (jt, vr) => {
                    Ke.addWorkflowAction(jt, vr), uu("agent-actions-section");
                  },
                  onAddMcpAction: jt => {
                    Ke.addMcpAction(jt), uu("agent-actions-section");
                  },
                  onRemoveWorkflowAction: jt => {
                    Ke.removeWorkflowAction(jt), uu("agent-actions-section");
                  },
                  onUpdateWorkflowAction: (jt, vr) => {
                    Ke.updateWorkflowAction(jt, vr), uu("agent-actions-section");
                  },
                  workflowOwnerId: ze ? e?.ownerUserId ?? null : null,
                  isTeamScoped: hs,
                  teamId: On?.id,
                  serviceAccountId: e?.serviceAccountId,
                  mcpAuthMode: od,
                  onBeforeMcpAuthenticate: f7,
                  canConfigureMcpConfig: Tp,
                  mcpRestrictionMessage: Kl,
                  memoryEnabled: Ke.memoryEnabled,
                  onMemoryEnabledChange: Ke.setMemoryEnabled,
                  openGitPrEnabled: !Ke.disabledDefaultTools.includes("openGitPr"),
                  onOpenGitPrEnabledChange: jt => Ke.setDefaultToolEnabled("openGitPr", jt),
                  anyMcpNeedsAuth: xU,
                  anyMcpNeedsSetup: CU,
                  mcpServerNamesNeedingAuth: s7,
                  mcpBlockedMessage: l7,
                  suggestions: U3,
                  onDismissSuggestion: Ute,
                  onToggleMemoryFromSuggestion: qte,
                  readOnly: so && !kc
                })
              }), np("div", {
                className: Ne({
                  rootClass: "ui-automations-caption-slot",
                  stylexStyles: h1e(),
                  className: "automations-caption-slot"
                }).className,
                children: sd["agent-actions-section"] !== void 0 && np(uv, {
                  variant: "warning",
                  message: sd["agent-actions-section"]
                })
              })]
            })]
          })
        })]
      })]
    }), Ke.showTestModal && B !== void 0 && np(B, {
      triggers: Ke.triggers,
      allRepos: gn,
      workflowId: e?.automationId ?? null,
      workflowGitRepo: Ke.workflowGitRepo,
      workflowGitBranch: Ke.workflowGitBranch,
      selectedWorkflowEnvironmentId: xj,
      workflowEnvironmentRefs: z0,
      workflowEnvironmentOptions: zb,
      initialTriggerIndex: mte,
      mode: fte,
      onClose: () => {
        Ke.setShowTestModal(!1), Sj(0), Ej("automation");
      },
      privateWorkerConfig: Tj,
      isNoRepositorySelected: c2
    }), Nw && e !== null && np(sXt, {
      isOpen: Nw,
      managedBy: e.managedBy,
      deployKey: e.deployKey,
      isSubmitting: wv,
      onCancel: () => Rw(!1),
      onCopySpec: sne,
      onSave: Xte
    }), Gg && L !== void 0 && e !== null && np(L, {
      isOpen: Gg,
      automationId: e.automationId,
      teamId: e.teamId ?? void 0,
      currentOwnerUserId: e.ownerUserId ?? void 0,
      onClose: () => f6(!1)
    }), Hs && Il !== null && np(lYt, {
      onDismiss: Hte,
      onConfirm: Vte,
      currentScope: Ke.automationScope,
      targetScope: Il
    }), np(mXt, {
      isOpen: t7,
      onSave: Lte,
      onDiscard: Dte,
      onKeepEditing: Fte,
      confirmButtonAppearance: R
    }), np(pXt, {
      isOpen: n7,
      onClose: () => o2(!1),
      onConfirmSave: ane,
      title: zte,
      confirmLabel: Bte,
      warnings: mI,
      descriptionLines: [],
      items: DU,
      blockingIssues: $1 === "enable" ? qU : void 0,
      onSaveOnly: $1 === "enable" && $r ? one : void 0,
      footnote: $1 === "enable" ? "You can activate this automation, but runs may hit errors until the issues below are resolved." : void 0,
      confirmButtonAppearance: R
    }), np(ABr, {
      isOpen: r7 === "enable",
      onDismiss: Qte,
      onSave: ene,
      onSaveAndEnable: tne,
      warnings: mI,
      items: DU,
      confirmButtonAppearance: R
    }), np(EBr, {
      isOpen: r7 === "disable",
      onKeepEditing: nne,
      onDiscardChanges: rne,
      onSaveAndDisable: ine,
      blockingIssues: qU,
      confirmButtonAppearance: R
    })]
  });