var CfI = "Controls the Cursor application itself (workspace root, repositories, opening resources, automations, and local task drafts, user rules, chat title). See each tool description for usage.",
  MYi = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T) {
      super(), this.environmentService = t, this.experimentService = e, this.mcpProviderService = n, this.storageService = i, this.agentRepoService = r, this.composerAgentService = s, this.composerService = o, this.composerDataService = a, this.backgroundComposerService = l, this.cloudAgentRepositoryService = c, this.commandBridgeService = u, this.workspacesService = d, this.notificationService = h, this.fileService = p, this.shellExecService = f, this.multiRootWorkspaceFileService = g, this.workspaceMetadataService = _, this.cursorAuthenticationService = b, this.knowledgeBaseService = y, this.workspaceCollectionService = S, this.logService = k, this.accessibilityService = w, this.analyticsService = T, this.registration = this._register(new ei()), this.confettiCannonEnabledSetting = this._register(tp(this.storageService, "agentConfettiCannonEnabled")), this.environmentService.isGlass && (this.registration.value = this.mcpProviderService.registerMcpProvider(this.createProvider()), this.lastConfettiToolEnabled = this.isConfettiToolEnabled(), this.lastOpenScheduledTaskToolEnabled = this.isOpenScheduledTaskToolEnabled(), this.lastInstallPluginToolEnabled = this.isInstallPluginToolEnabled(), this.lastWorktreeRerootPromptEnabled = this.isWorktreeRerootPromptEnabled(), this._register(lF(this.confettiCannonEnabledSetting, () => {
        this.notifyIfConfettiToolAvailabilityChanged();
      })), this._register(this.accessibilityService.onDidChangeReducedMotion(() => {
        this.notifyIfConfettiToolAvailabilityChanged();
      })), this._register(this.experimentService.onDidChangeGates(I => {
        (I.changedGates === void 0 || I.changedGates.has("glass_agent_confetti_cannon")) && this.notifyIfConfettiToolAvailabilityChanged(), (I.changedGates === void 0 || I.changedGates.has(lMe)) && this.notifyIfOpenScheduledTaskToolAvailabilityChanged(), (I.changedGates === void 0 || I.changedGates.has(VMb)) && this.notifyIfInstallPluginToolAvailabilityChanged(), (I.changedGates === void 0 || I.changedGates.has(qMb)) && this.notifyIfWorktreeRerootPromptAvailabilityChanged();
      })));
    }
    createProvider() {
      return {
        id: RYi,
        instructions: CfI,
        autoApprove: !0,
        shouldAutoApproveTool: _fI,
        listOfferings: async () => ({
          tools: pfI({
            isOpenResourceToolEnabled: this.isOpenResourceToolEnabled(),
            isOpenAutomationToolEnabled: this.isOpenAutomationToolEnabled(),
            isOpenScheduledTaskToolEnabled: this.isOpenScheduledTaskToolEnabled(),
            isCursorUserStateToolEnabled: this.isCursorUserStateToolEnabled(),
            isCursorDialogToolEnabled: this.isCursorDialogToolEnabled(),
            isConfettiToolEnabled: this.isConfettiToolEnabled(),
            isInstallPluginToolEnabled: this.isInstallPluginToolEnabled(),
            isWorktreeRerootPromptEnabled: this.isWorktreeRerootPromptEnabled()
          }),
          prompts: []
        }),
        callTool: async (t, e, n) => {
          if (wfI(t, n?.composerId?.trim(), this.agentRepoService)) return u0("Error: Projects are bound to their current workspace and cannot move roots or create repositories.", {
            isError: !0
          });
          switch (t) {
            case ZXs:
              return this.handleMoveAgentToRoot(e, n, {
                skipMigrationRemoteRefresh: !1
              });
            case JXs:
              return this.handleMoveAgentToRoot(e, n, {
                skipMigrationRemoteRefresh: !0
              });
            case eQs:
              return this.handleCreateProject(e, n);
            case kKc:
              return this.handleOpenResource(e, n);
            case wKc:
              return this.isOpenAutomationToolEnabled() ? this.handleOpenAutomation(e) : {
                content: [{
                  type: "text",
                  text: "Error: open_automation is not enabled"
                }]
              };
            case CKc:
              return this.isOpenScheduledTaskToolEnabled() ? this.handleOpenScheduledTask(e, n) : {
                content: [{
                  type: "text",
                  text: "Error: open_scheduled_task is not enabled"
                }]
              };
            case IKc:
              return this.handleRenameChat(e, n);
            case xKc:
              return this.handleShowConfetti(e, n);
            case TKc:
              return this.isCursorUserStateToolEnabled() ? this.handleGetCursorUserState(e) : {
                content: [{
                  type: "text",
                  text: "Error: get_cursor_user_state is not enabled"
                }]
              };
            case EKc:
              return this.isCursorDialogToolEnabled() ? this.handleCursorDialog(e) : {
                content: [{
                  type: "text",
                  text: "Error: cursor_dialog is not enabled"
                }]
              };
            case AKc:
              return this.isInstallPluginToolEnabled() ? this.handleInstallPlugin(e, n) : u0("Error: install_plugin is not enabled", {
                isError: !0
              });
            default:
              throw new Error(`Unknown tool: ${t}`);
          }
        }
      };
    }
    isOpenResourceToolEnabled() {
      return this.experimentService.checkFeatureGate(MmI, {
        disableExposureLog: !0
      });
    }
    isOpenAutomationToolEnabled() {
      return iYt({
        legacyAutomationsEnabled: this.experimentService.checkFeatureGate(blt, {
          disableExposureLog: !0
        }),
        rolloutEnabled: this.experimentService.checkFeatureGate(ylt, {
          disableExposureLog: !0
        })
      });
    }
    isOpenScheduledTaskToolEnabled() {
      return vfI({
        localAutomationsEnabled: this.experimentService.checkFeatureGate(lMe, {
          disableExposureLog: !0
        })
      });
    }
    isCursorUserStateToolEnabled() {
      return this.experimentService.checkFeatureGate(zMb, {
        disableExposureLog: !0
      });
    }
    isCursorDialogToolEnabled() {
      return gfI({
        isCursorSkillEnabled: this.experimentService.checkFeatureGate(zMb, {
          disableExposureLog: !0
        }),
        isOnboardSkillEnabled: this.experimentService.checkFeatureGate(DmI, {
          disableExposureLog: !0
        })
      });
    }
    isConfettiToolEnabled() {
      return this.experimentService.checkFeatureGate("glass_agent_confetti_cannon", {
        disableExposureLog: !0
      }) && (this.confettiCannonEnabledSetting.get() ?? !1) && !this.accessibilityService.isMotionReduced();
    }
    isInstallPluginToolEnabled() {
      return this.experimentService.checkFeatureGate(VMb, {
        disableExposureLog: !0
      });
    }
    isWorktreeRerootPromptEnabled() {
      return this.experimentService.checkFeatureGate(qMb, {
        disableExposureLog: !0
      });
    }
    notifyIfConfettiToolAvailabilityChanged() {
      const t = this.isConfettiToolEnabled();
      t !== this.lastConfettiToolEnabled && (this.lastConfettiToolEnabled = t, this.mcpProviderService.notifyMcpProviderChanged(RYi));
    }
    notifyIfOpenScheduledTaskToolAvailabilityChanged() {
      const t = this.isOpenScheduledTaskToolEnabled();
      t !== this.lastOpenScheduledTaskToolEnabled && (this.lastOpenScheduledTaskToolEnabled = t, this.mcpProviderService.notifyMcpProviderChanged(RYi));
    }
    notifyIfInstallPluginToolAvailabilityChanged() {
      const t = this.isInstallPluginToolEnabled();
      t !== this.lastInstallPluginToolEnabled && (this.lastInstallPluginToolEnabled = t, this.mcpProviderService.notifyMcpProviderChanged(RYi));
    }
    notifyIfWorktreeRerootPromptAvailabilityChanged() {
      const t = this.isWorktreeRerootPromptEnabled();
      t !== this.lastWorktreeRerootPromptEnabled && (this.lastWorktreeRerootPromptEnabled = t, this.mcpProviderService.notifyMcpProviderChanged(RYi));
    }
    resolveConfettiFromAgentName(t) {
      const e = t?.trim();
      return e && this.agentRepoService.getAgentHeader(e)?.name.value.trim() || void 0;
    }
    handleShowConfetti(t, e) {
      return ffI(t, {
        isEnabled: this.isConfettiToolEnabled(),
        defaultFrom: this.resolveConfettiFromAgentName(e?.composerId),
        showConfetti: n => {
          this.analyticsService.trackEvent("glass.agent_confetti.shown", {
            hasMessage: n.message !== void 0,
            hasFrom: n.from !== void 0,
            composerId: e?.composerId
          }), this.commandBridgeService.emit({
            type: "showConfettiRequested",
            payload: {
              ...(n.message !== void 0 ? {
                message: n.message
              } : {}),
              ...(n.from !== void 0 ? {
                from: n.from
              } : {})
            }
          });
        }
      });
    }
    async handleGetCursorUserState(t) {
      const e = tDb.safeParse(t);
      if (!e.success) return {
        content: [{
          type: "text",
          text: `Error: ${e.error.issues.map(n => n.message).join(", ")}`
        }]
      };
      try {
        const n = await this.cursorAuthenticationService.dashboardClient(),
          i = bh(xi()),
          r = await n.getCursorUserState(new Qza({}), {
            headers: i
          });
        return {
          content: [{
            type: "text",
            text: JSON.stringify(PKc(r.state?.toJson() ?? {}), null, 2)
          }]
        };
      } catch (n) {
        if (Ra(n)) throw n;
        return {
          content: [{
            type: "text",
            text: `Failed to fetch Cursor user state: ${n instanceof Error ? n.message : String(n)}`
          }]
        };
      }
    }
    async handleCursorDialog(t) {
      try {
        return await hfI(t, this.knowledgeBaseService, {
          isLegacyPrivacyMode: this.cursorAuthenticationService.granularPrivacyModeRawEnum() === uu.NO_STORAGE
        });
      } catch (e) {
        if (Ra(e)) throw e;
        return {
          content: [{
            type: "text",
            text: `Failed to run cursor dialog action: ${e instanceof Error ? e.message : String(e)}`
          }]
        };
      }
    }
    getBackgroundComposerIdForComposer(t) {
      const e = this.composerDataService.allComposersData.allComposers.find(i => i.composerId === t),
        n = this.composerDataService.getComposerDataIfLoaded(t);
      return e?.createdFromBackgroundAgent?.bcId ?? n?.createdFromBackgroundAgent?.bcId;
    }
    async renameCloudAgent(t, e) {
      return this.cloudAgentRepositoryService.renameCloudAgent({
        agentId: t,
        newName: e
      });
    }
    async handleRenameChat(t, e) {
      const n = oDb.safeParse(t);
      if (!n.success) return u0(`Error: ${PYi(n.error)}`, {
        isError: !0
      });
      const i = n.data.title.trim();
      if (!i) return u0("Error: title must be non-empty", {
        isError: !0
      });
      const r = PmI(e);
      if (!r) return u0("Error: could not identify the calling conversation; do not retry", {
        isError: !0
      });
      try {
        const s = this.getBackgroundComposerIdForComposer(r),
          o = wc(r) ? r : s;
        if (o && wc(o)) {
          if (!(await this.renameCloudAgent(o, i))) return u0("Failed to rename chat: cloud agent rename did not complete", {
            isError: !0
          });
          wc(r) || (await this.composerService.renameComposer(r, i, {
            throwOnFailure: !0
          }));
        } else if (s) {
          if (!(await this.backgroundComposerService.renameBackgroundComposer(s, i))) return u0("Failed to rename chat: background composer rename did not complete", {
            isError: !0
          });
        } else await this.composerService.renameComposer(r, i, {
          throwOnFailure: !0
        });
        return u0(`Renamed chat to "${i}".`);
      } catch (s) {
        if (Ra(s)) throw s;
        const o = s instanceof Error ? s.message : String(s);
        return u0(`Failed to rename chat: ${o}`, {
          isError: !0
        });
      }
    }
    async handleMoveAgentToRoot(t, e, n) {
      const i = RKc.safeParse(t);
      if (!i.success) return {
        content: [{
          type: "text",
          text: `Error: ${i.error.issues.map(o => o.message).join(", ")}`
        }]
      };
      const r = e?.composerId?.trim();
      if (!r) return {
        content: [{
          type: "text",
          text: "Error: composerId is required"
        }]
      };
      const s = await this.moveAgentToRootWithGuards(r, i.data, e?.toolCallId, n.skipMigrationRemoteRefresh);
      return this.formatGuardedMoveAgentToRootResult(s);
    }
    async moveAgentToRootWithGuards(t, e, n, i) {
      if (this.agentRepoService.getAgentHeader(t)?.subagentParentId) return {
        kind: "blocked",
        reason: "subagent",
        message: "Error: Subagents cannot move their workspace root (move_agent_to_root / move_agent_to_cloned_root). Ask the parent agent to re-root, or complete work in the current workspace."
      };
      const r = kfI(t, this.agentRepoService, this.workspaceMetadataService),
        s = await this.resolveMoveAgentTarget(e, r);
      if ("error" in s) return {
        kind: "blocked",
        reason: "unresolved-target",
        message: s.error
      };
      const {
        workspaceIdentifier: o,
        displayPath: a
      } = s;
      if (this.isFolderOfAgentWorkspace(t, o)) return {
        kind: "blocked",
        reason: "folder-of-workspace",
        message: `${a} is already a folder in this agent's workspace, so the agent stays where it is. Run commands with that directory as the working directory. Do not retry move_agent_to_root with this path. If the user asked to move this chat to only that folder, tell them to use Move to in the chat's menu.`
      };
      try {
        if (this.isAgentAlreadyAtWorkspace(t, o)) return {
          kind: "already-there",
          displayPath: a
        };
        const l = await this.moveAgentToRootAndAwaitCompletion(t, o, a, n, i);
        return l.kind === "declined" ? {
          kind: "declined",
          message: NmI(l.refusal, YMb(e))
        } : l.kind === "cancelled" ? {
          kind: "cancelled",
          displayPath: a
        } : {
          kind: "moved",
          displayPath: a
        };
      } catch (l) {
        return {
          kind: "failed",
          message: l instanceof Error ? l.message : String(l)
        };
      }
    }
    formatGuardedMoveAgentToRootResult(t) {
      switch (t.kind) {
        case "moved":
        case "already-there":
          return {
            content: [{
              type: "text",
              text: `Moved agent root to ${t.displayPath}.`
            }]
          };
        case "blocked":
          return t.reason === "folder-of-workspace" ? u0(t.message) : {
            content: [{
              type: "text",
              text: t.message
            }]
          };
        case "declined":
          return u0(t.message, {
            isError: !0
          });
        case "cancelled":
          return u0(`The move to ${t.displayPath} was cancelled. The agent stays in its current workspace.`, {
            isError: !0
          });
        case "failed":
          return {
            content: [{
              type: "text",
              text: `Failed to move agent root: ${t.message}`
            }]
          };
        default:
          return t;
      }
    }
    async resolveMoveAgentTarget(t, e) {
      const n = YMb(t);
      if (n.some(o => o.length === 0)) return {
        error: "Error: path values must be non-empty"
      };
      if (n.length === 1) return this.resolveSingleFolderTarget(n[0], e);
      const i = LmI(n),
        r = n.map(o => ({
          uri: GMb(o, e)
        })),
        s = await this.multiRootWorkspaceFileService.resolveOrCreateWorkspaceFile(r, i);
      return this.workspaceMetadataService.getMetadata(s)?.paths.length || this.workspaceMetadataService.updateMetadata(s, {
        paths: r.map(({
          uri: o
        }) => ({
          uri: o
        }))
      }), {
        workspaceIdentifier: s,
        displayPath: s.configPath.fsPath
      };
    }
    async resolveSingleFolderTarget(t, e) {
      const n = await this.workspacesService.getSingleFolderWorkspaceIdentifier(GMb(t, e));
      return !n || !Kl(n) ? {
        error: `Could not resolve workspace for ${t}`
      } : {
        workspaceIdentifier: n,
        displayPath: t
      };
    }
    async handleCreateProject(t, e) {
      const n = Ge.object({
        path: Ge.string().min(1)
      }).safeParse(t);
      if (!n.success) return {
        content: [{
          type: "text",
          text: `Error: ${n.error.issues.map(r => r.message).join(", ")}`
        }]
      };
      const i = n.data.path.trim();
      if (!i) return {
        content: [{
          type: "text",
          text: "Error: path is required"
        }]
      };
      if (!Aj(i)) return {
        content: [{
          type: "text",
          text: `Error: path must be absolute, got "${i}"`
        }]
      };
      try {
        await this.fileService.createFolder(st.file(i));
        const {
          exitCode: r,
          stderr: s
        } = await this.shellExecService.executeHookDirect("git init", i, !1);
        if (r !== 0) return {
          content: [{
            type: "text",
            text: `Failed to initialize git repository: ${s}`
          }]
        };
        const o = e?.composerId?.trim(),
          a = await this.maybeMoveHomeAgentToCreatedProject(i, e),
          l = !!(o && this.agentRepoService.getAgentHeader(o)?.subagentParentId);
        return {
          content: [{
            type: "text",
            text: jmI(i, $mI(a, {
              callerIsSubagent: l
            }))
          }]
        };
      } catch (r) {
        return {
          content: [{
            type: "text",
            text: `Failed to create repository: ${r instanceof Error ? r.message : String(r)}`
          }]
        };
      }
    }
    async maybeMoveHomeAgentToCreatedProject(t, e) {
      const n = e?.composerId?.trim(),
        i = e?.toolCallId?.trim();
      if (!n || !i || wc(n)) return;
      const r = this.agentRepoService.getAgentHeader(n)?.environment.value;
      if (!(!r || !bA(r))) return this.moveAgentToRootWithGuards(n, {
        rootPath: t
      }, i, !0);
    }
    async handleOpenResource(t, e) {
      const n = QMb.safeParse(t);
      if (!n.success) return {
        content: [{
          type: "text",
          text: `Error: ${n.error.issues.map(s => s.message).join(", ")}`
        }]
      };
      const i = e?.composerId?.trim();
      if (!i) return {
        content: [{
          type: "text",
          text: "Error: composerId is required"
        }]
      };
      const r = this.agentRepoService.getAgent(i);
      if (!r) return {
        content: [{
          type: "text",
          text: `Error: unknown agent: ${i}`
        }]
      };
      try {
        const s = await AG(r.workspaceFactory, Oc.Uri);
        return {
          content: [{
            type: "text",
            text: await H3w({
              uriString: n.data.uri,
              ownerAgentId: i
            }, s)
          }]
        };
      } catch (s) {
        return {
          content: [{
            type: "text",
            text: `Failed to open resource: ${s instanceof Error ? s.message : String(s)}`
          }]
        };
      } finally {
        r.dispose();
      }
    }
    async handleOpenAutomation(t) {
      if (!this.environmentService.isGlass) return {
        content: [{
          type: "text",
          text: "Error: open_automation can only run in Glass"
        }]
      };
      const e = ZMb.safeParse(t);
      if (!e.success) return {
        content: [{
          type: "text",
          text: `Error: ${e.error.issues.map(i => i.message).join(", ")}`
        }]
      };
      const n = this.buildOpenAutomationView(e.data);
      if ("error" in n) return {
        content: [{
          type: "text",
          text: `Error: ${n.error}`
        }]
      };
      try {
        if (!(await $Ps({
          commandBridgeService: this.commandBridgeService,
          view: n.value.view,
          recordNavigation: n.value.recordNavigation,
          waitForNavigationHandled: !0
        }))) return {
          content: [{
            type: "text",
            text: "Failed to open automation: navigation was cancelled"
          }]
        };
      } catch (i) {
        return {
          content: [{
            type: "text",
            text: `Failed to open automation: ${i instanceof Error ? i.message : String(i)}`
          }]
        };
      }
      return {
        content: [{
          type: "text",
          text: "Opened Glass Automations"
        }]
      };
    }
    async handleOpenScheduledTask(t, e) {
      if (!this.environmentService.isGlass) return u0("Error: open_scheduled_task can only run in Cursor's Agent Window");
      const n = JMb.safeParse(t);
      if (!n.success) return u0(`Error: ${PYi(n.error)}`);
      const i = e?.composerId;
      if (!i) return u0("Error: open_scheduled_task requires an active local agent");
      const r = this.agentRepoService.getAgent(i);
      if (r === void 0) return u0(`Error: unknown agent: ${i}`);
      let s;
      try {
        if (r.header.source !== "local") return u0("Error: open_scheduled_task is only available for local agents");
        s = yfI(n.data, r.workspaceIdentifier, e?.toolCallId ?? xi());
      } finally {
        r.dispose();
      }
      if ("error" in s) return u0(`Error: ${s.error}`);
      try {
        if (!(await HDw({
          commandBridgeService: this.commandBridgeService,
          draft: s.value,
          waitForNavigationHandled: !0
        }))) return u0("Failed to open local task: navigation was cancelled");
      } catch (o) {
        const a = o instanceof Error ? o.message : String(o);
        return u0(`Failed to open local task: ${a}`);
      }
      return u0("Opened Local Tasks");
    }
    async handleInstallPlugin(t, e) {
      if (!this.environmentService.isGlass) return u0("Error: install_plugin can only run in Cursor's Agent Window", {
        isError: !0
      });
      const n = eDb.safeParse(t);
      if (!n.success) return u0(`Error: ${PYi(n.error)}`, {
        isError: !0
      });
      const i = n.data.pluginName.trim(),
        r = e?.composerId?.trim();
      if (!r) return u0("Error: install_plugin requires an active agent", {
        isError: !0
      });
      if (wc(r)) return u0("Error: install_plugin is not available to cloud agents", {
        isError: !0
      });
      const s = this.agentRepoService.getAgent(r);
      if (s === void 0) return u0(`Error: unknown agent: ${r}`, {
        isError: !0
      });
      const o = new Pt();
      try {
        const a = {
          pluginName: i,
          workspaceIdentifier: s.workspaceIdentifier,
          workspaceCollectionService: this.workspaceCollectionService,
          logService: this.logService
        };
        let l = !1;
        const c = async () => {
          const k = await Xd(WMb(a), efI);
          return k === void 0 && (l = !0, this.logService.warn("[cursorAppControl] install_plugin plugin resolve timed out:", i)), k;
        };
        await this.refreshInstalledPluginsFromPrimary(s, {
          allowEmptyInstalledSnapshot: !0
        });
        const u = await c();
        if (u === void 0 || u.kind === "error") return u0(`Error: could not look up plugin "${i}"`, {
          isError: !0
        });
        if (u.kind === "not-found") return u0(`Error: no first-party marketplace plugin named "${i}"`, {
          isError: !0
        });
        if (u.kind === "already-installed") return u0(`Plugin "${u.plugin.name}" is already installed`);
        const d = XMe(u.plugin);
        a.pluginName = d.name;
        const h = s.composerDataHandle,
          p = d.id,
          f = () => {
            const k = h.data.pluginFlowState;
            return k?.step === "confirm" && k.selectedPlugin?.id === p;
          };
        if (h.data.pluginFlowState?.step === "confirm" && !f()) return u0(`Error: another plugin prompt is already open in this chat; ask the user to answer it before installing "${i}"`, {
          isError: !0
        });
        let g = !1;
        await (async () => {
          const k = await this.getPluginsProviderService(s),
            w = () => {
              g ||= nfI(k, String(p));
            };
          o.add(k.onDidPluginsCacheChange(w)), w();
        })().catch(k => {
          this.logService.warn("[cursorAppControl] install_plugin could not observe the installed cache:", k);
        }), f() || h.setData("pluginFlowState", {
          step: "confirm",
          action: "add",
          selectedPlugin: d
        }), this.commandBridgeService.emit({
          type: "selectAgentRequested",
          payload: {
            agentId: r
          }
        });
        const b = await tfI({
          isConfirmTrayOpen: f,
          hasInstallLanded: () => g
        });
        if (b !== "closed") return (await this.awaitPluginInstalled(s, c)) === "installed" ? u0(`Installed plugin "${i}"`) : b === "install-timeout" ? u0(`The user accepted the "${i}" install prompt but it has not finished. Ask the user whether the plugin is ready instead of assuming either way.`, {
          isError: !0
        }) : (f() && h.setData("pluginFlowState", null), u0(`Timed out waiting for the user to respond to the "${i}" install prompt`, {
          isError: !0
        }));
        const y = h.data.pluginFlowState?.step === "confirm";
        let S = await this.awaitPluginInstalled(s, c);
        switch (S === "declined" && (y || l) && (S = "unknown"), S) {
          case "installed":
            return u0(`Installed plugin "${i}"`);
          case "declined":
            return u0(`The user declined to install plugin "${i}"`, {
              isError: !0
            });
          case "unknown":
            return u0(`Could not tell whether plugin "${i}" was installed. Ask the user instead of assuming either way.`, {
              isError: !0
            });
        }
      } catch (a) {
        const l = a instanceof Error ? a.message : String(a);
        return u0(`Failed to install plugin: ${l}`, {
          isError: !0
        });
      } finally {
        o.dispose(), s.dispose();
      }
    }
    async refreshInstalledPluginsFromPrimary(t, e) {
      try {
        const n = await this.getPluginsProviderService(t);
        return e.allowEmptyInstalledSnapshot && n.allowNextEmptyInstalledSnapshot(), (await Xd(n.refreshInstalledPlugins({
          useReplica: !1
        }).then(() => !0), ZmI)) ?? !1;
      } catch (n) {
        return this.logService.warn("[cursorAppControl] install_plugin could not refresh installed plugins:", n), !1;
      }
    }
    async awaitPluginInstalled(t, e) {
      const n = await this.refreshInstalledPluginsFromPrimary(t, {
        allowEmptyInstalledSnapshot: !1
      });
      return ifI({
        didRefreshInstalled: n,
        isInstalled: async () => (await e())?.kind === "already-installed",
        awaitInstalledChange: i => this.awaitPluginsCacheChange(t, i)
      });
    }
    async awaitPluginsCacheChange(t, e) {
      let n;
      try {
        n = await this.getPluginsProviderService(t);
      } catch (r) {
        return this.logService.warn("[cursorAppControl] install_plugin could not observe plugin cache changes:", r), !1;
      }
      const i = new Pt();
      try {
        return await new Promise(r => {
          i.add(n.onDidPluginsCacheChange(() => r(!0))), i.add($l(() => r(!1), e));
        });
      } finally {
        i.dispose();
      }
    }
    async getPluginsProviderService(t) {
      return (await AG(t.workspaceFactory, Oc.Customizations, JmI)).instantiationService.invokeFunction(n => n.get(Gx));
    }
    buildOpenAutomationView(t) {
      return bfI(t);
    }
    async moveAgentToRootAndAwaitCompletion(t, e, n, i, r) {
      try {
        await (i ? this.composerAgentService.waitForOtherInFlightToolCalls(t, i) : this.composerAgentService.waitForInFlightToolCalls(t)), await this.composerAgentService.flushTranscriptForConversation(t);
      } catch (a) {
        if (Ra(a)) return {
          kind: "cancelled"
        };
        throw a;
      }
      const s = ImI(this.notificationService, `Moving agent root to ${n}...`);
      let o;
      try {
        s.updateMessage("Preparing migration...");
        const a = await this.agentRepoService.beginMigration(t, {
          destination: e
        });
        try {
          o = await this.agentRepoService.createAgentFromMigration(a, {
            type: "existing",
            environment: e
          }, {
            progress: s.progress,
            skipMigrationRemoteRefresh: r,
            deferComplete: !0
          }), s.updateMessage("Resuming in new workspace..."), await o.resume();
          const l = o.header.id;
          this.commandBridgeService.emit({
            type: "migrationHandoffRequested",
            payload: {
              oldAgentId: t,
              newAgentId: l
            }
          }), s.updateMessage("Finalizing migration..."), await a.sourceFinalizer.commitArchive();
        } catch (l) {
          if (Ra(l)) return s.complete(), {
            kind: "cancelled"
          };
          throw l;
        }
        return s.complete(), {
          kind: "moved"
        };
      } catch (a) {
        if (Ra(a)) return s.complete(), {
          kind: "cancelled"
        };
        if (a instanceof FMb) return s.complete(), {
          kind: "declined",
          refusal: a.refusal
        };
        throw console.error("[CursorAppControlMcp] agent move failed:", a), s.fail(`Failed to move agent root: ${a instanceof Error ? a.message : "Unknown error"}`), a;
      } finally {
        o?.dispose();
      }
    }
    isAgentAlreadyAtWorkspace(t, e) {
      const n = this.agentRepoService.getAgentHeader(t);
      if (!n) return !1;
      const i = Kl(e) ? e.uri.fsPath : void 0,
        r = n.location?.value;
      return i && r?.type === "worktree" && SfI(r.worktreePath, i) ? !0 : n.targetEnvironment.type !== "existing" ? !1 : n.targetEnvironment.environment.id === e.id;
    }
    isFolderOfAgentWorkspace(t, e) {
      const n = this.agentRepoService.getAgentHeader(t)?.targetEnvironment;
      if (!Kl(e) || n?.type !== "existing" || !Eh(n.environment)) return !1;
      const {
          rootPaths: i
        } = SKc(n.environment, this.workspaceMetadataService.getMetadata(n.environment)),
        r = dKt(e.uri);
      return i.some(s => dyr(s, r, !n_));
    }
  };
MYi.ID = "workbench.contrib.cursorAppControlMcp", MYi = Ae([F(0, cs), F(1, Pr), F(2, U4e), F(3, yi), F(4, oa), F(5, s5), F(6, ep), F(7, no), F(8, XS), F(9, BC), F(10, nTe), F(11, sN), F(12, $r), F(13, Vr), F(14, k3t), F(15, WOn), F(16, tg), F(17, ts), F(18, nVe), F(19, i0), F(20, Ni), F(21, Q1), F(22, Zr)], MYi), Wo(MYi.ID, MYi, Ho.AfterRestored), E(), sa(), E(), lul(), bi(), Ve(), ree(), jc(), Yze(), Rs(), ao(), bs(), jp();
var mDb = ils,
  fDb = "cursor_backend_control_automation_mcp",
  DYi = class extends at {
    constructor(t, e, n, i, r, s, o) {
      super(), this.environmentService = t, this.mcpProviderService = e, this.aiService = n, this.glassAlertDialogService = i, this.cursorAuthenticationService = r, this.experimentService = s, this.registration = this._register(new ei()), this.environmentService.isGlass && (this._register(o.onDidShutdown(() => {
        this.unregisterProvider();
      })), this._register(this.experimentService.onDidChangeGates(a => {
        (a.changedGates === void 0 || a.changedGates.has(fDb)) && this.syncProviderRegistration();
      })), this._register(this.cursorAuthenticationService.onDidPotentiallyChangePrivacyMode(() => {
        this.syncProviderRegistration();
      })), this.syncProviderRegistration(), this._register(On(() => {
        this.unregisterProvider();
      })));
    }
    async confirmAutomationRequest(t) {
      return this.glassAlertDialogService.confirm({
        title: t.title,
        description: t.detail,
        primaryLabel: t.primaryButton,
        regretLabel: t.cancelButton
      });
    }
    syncProviderRegistration() {
      const t = JWk({
        isGlass: this.environmentService.isGlass,
        isAutomationToolsEnabled: this.isAutomationToolsEnabled()
      });
      if (t && this.registration.value === void 0) {
        this.registration.value = this.mcpProviderService.registerMcpProvider(this.createProvider());
        return;
      }
      !t && this.registration.value !== void 0 && this.unregisterProvider();
    }
    unregisterProvider() {
      this.registration.clear();
    }
    createProvider() {
      return {
        id: mDb,
        name: mDb,
        instructions: qbf,
        shouldAutoApproveTool: ZWk,
        listOfferings: async () => ({
          tools: QWk({
            isAutomationToolsEnabled: this.isAutomationToolsEnabled()
          }),
          prompts: []
        }),
        callTool: async (t, e) => {
          try {
            if (!this.isAutomationToolsEnabled()) return {
              content: [{
                type: "text",
                text: "Error: cursor-backend-control automation tools are not enabled"
              }]
            };
            const n = {
              aiService: this.aiService,
              approvalService: this,
              privacyMode: this.cursorAuthenticationService.granularPrivacyModeRawEnum()
            };
            switch (t) {
              case eul:
                return await RGk(e, n);
              case tul:
                return await PGk(e, n);
              case nul:
                return await MGk(e, n);
              case iul:
                return await DGk(e, n);
              case rul:
                return await OGk(e, n);
              default:
                throw new Error(`Unknown tool: ${t}`);
            }
          } catch (n) {
            if (Ra(n)) throw n;
            return {
              content: [{
                type: "text",
                text: `Failed to run backend control tool: ${n instanceof Error ? n.message : String(n)}`
              }]
            };
          }
        }
      };
    }
    isAutomationToolsEnabled() {
      const t = this.cursorAuthenticationService.granularPrivacyModeRawEnum();
      return XWk({
        isFeatureGateEnabled: this.experimentService.checkFeatureGate(fDb, {
          disableExposureLog: !0
        }),
        privacyMode: t
      });
    }
  };
DYi.ID = "workbench.contrib.cursorBackendControlMcp", DYi = Ae([F(0, cs), F(1, U4e), F(2, Ql), F(3, zX), F(4, ts), F(5, Pr), F(6, Cp)], DYi), Wo(DYi.ID, DYi, Ho.AfterRestored), E(), sa(), E(), Ef(), Ve(), Xi(), jCe(), Yze(), NEt(), pf(), Rs(), bs(), E(), FJa(), _a(), Ve(), hu(), Un(), kt(), Xi(), _1l(), XFe(), $3i(), oZr(), cC(), fT(), pf(), Rs(), bs(), p6n();
var MKc = gl("localSubscriptionClient");
async function TfI(t) {
  if (t.isStoreSyncEnabled) try {
    await t.cache.ensure(t.conversationId, t.mint);
  } catch (e) {
    if (xP(e)) {
      if (t.signal !== void 0 && !t.signal.aborted) return;
      throw e;
    }
    t.warn("[localSubscriptions] Failed to ensure the local agent store before a subscription tool call", e);
  }
}
var iQs = {
    refreshSlackMs: 6e4,
    failureBaseMs: 5e3,
    failureMaxMs: 12e4,
    failureJitter: .2,
    cacheMaxConversations: 256
  },
  EfI = {
    refreshSlackMs: {
      min: 0,
      max: 10 * 6e4
    },
    failureBaseMs: {
      min: 100,
      max: 6e4
    },
    failureMaxMs: {
      min: 1e3,
      max: 10 * 6e4
    },
    failureJitter: {
      min: 0,
      max: .5
    },
    cacheMaxConversations: {
      min: 16,
      max: 4096
    }
  };
function NYi(t, e) {
  const n = iQs[e],
    {
      min: i,
      max: r
    } = EfI[e];
  return typeof t == "number" && Number.isFinite(t) ? Math.min(r, Math.max(i, t)) : n;
}