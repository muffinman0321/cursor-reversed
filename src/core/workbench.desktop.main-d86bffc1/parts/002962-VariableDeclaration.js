var dak = "Controls the Cursor application itself (workspace root, repositories, opening resources, automations, and local task drafts, user rules, chat title). See each tool description for usage.",
  yXn = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M) {
      super(), this.environmentService = e, this.experimentService = t, this.mcpProviderService = n, this.storageService = i, this.agentRepoService = r, this.composerAgentService = s, this.composerService = o, this.composerDataService = a, this.backgroundComposerService = c, this.cloudAgentRepositoryService = l, this.commandBridgeService = u, this.workspacesService = h, this.notificationService = p, this.fileService = g, this.shellExecService = f, this.multiRootWorkspaceFileService = v, this.workspaceMetadataService = b, this.cursorAuthenticationService = y, this.knowledgeBaseService = w, this.workspaceCollectionService = E, this.logService = x, this.accessibilityService = A, this.analyticsService = M, this.registration = this._register(new on()), this.confettiCannonEnabledSetting = this._register(Rh(this.storageService, "agentConfettiCannonEnabled")), this.environmentService.isGlass && (this.registration.value = this.mcpProviderService.registerMcpProvider(this.createProvider()), this.lastConfettiToolEnabled = this.isConfettiToolEnabled(), this.lastOpenScheduledTaskToolEnabled = this.isOpenScheduledTaskToolEnabled(), this.lastInstallPluginToolEnabled = this.isInstallPluginToolEnabled(), this.lastWorktreeRerootPromptEnabled = this.isWorktreeRerootPromptEnabled(), this._register(KO(this.confettiCannonEnabledSetting, () => {
        this.notifyIfConfettiToolAvailabilityChanged();
      })), this._register(this.accessibilityService.onDidChangeReducedMotion(() => {
        this.notifyIfConfettiToolAvailabilityChanged();
      })), this._register(this.experimentService.onDidChangeGates(D => {
        (D.changedGates === void 0 || D.changedGates.has("glass_agent_confetti_cannon")) && this.notifyIfConfettiToolAvailabilityChanged(), (D.changedGates === void 0 || D.changedGates.has(G6n)) && this.notifyIfOpenScheduledTaskToolAvailabilityChanged(), (D.changedGates === void 0 || D.changedGates.has(nAm)) && this.notifyIfInstallPluginToolAvailabilityChanged(), (D.changedGates === void 0 || D.changedGates.has(eAm)) && this.notifyIfWorktreeRerootPromptAvailabilityChanged();
      })));
    }
    createProvider() {
      return {
        id: _Xn,
        instructions: dak,
        autoApprove: !0,
        shouldAutoApproveTool: sak,
        listOfferings: async () => ({
          tools: eak({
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
        callTool: async (e, t, n) => {
          if (uak(e, n?.composerId?.trim(), this.agentRepoService)) return Ny("Error: Projects are bound to their current workspace and cannot move roots or create repositories.", {
            isError: !0
          });
          switch (e) {
            case NEr:
              return this.handleMoveAgentToRoot(t, n, {
                skipMigrationRemoteRefresh: !1
              });
            case OEr:
              return this.handleMoveAgentToRoot(t, n, {
                skipMigrationRemoteRefresh: !0
              });
            case FEr:
              return this.handleCreateProject(t, n);
            case WCa:
              return this.handleOpenResource(t, n);
            case GCa:
              return this.isOpenAutomationToolEnabled() ? this.handleOpenAutomation(t) : {
                content: [{
                  type: "text",
                  text: "Error: open_automation is not enabled"
                }]
              };
            case jCa:
              return this.isOpenScheduledTaskToolEnabled() ? this.handleOpenScheduledTask(t, n) : {
                content: [{
                  type: "text",
                  text: "Error: open_scheduled_task is not enabled"
                }]
              };
            case zCa:
              return this.handleRenameChat(t, n);
            case KCa:
              return this.handleShowConfetti(t, n);
            case VCa:
              return this.isCursorUserStateToolEnabled() ? this.handleGetCursorUserState(t) : {
                content: [{
                  type: "text",
                  text: "Error: get_cursor_user_state is not enabled"
                }]
              };
            case qCa:
              return this.isCursorDialogToolEnabled() ? this.handleCursorDialog(t) : {
                content: [{
                  type: "text",
                  text: "Error: cursor_dialog is not enabled"
                }]
              };
            case YCa:
              return this.isInstallPluginToolEnabled() ? this.handleInstallPlugin(t, n) : Ny("Error: install_plugin is not enabled", {
                isError: !0
              });
            default:
              throw new Error(`Unknown tool: ${e}`);
          }
        }
      };
    }
    isOpenResourceToolEnabled() {
      return this.experimentService.checkFeatureGate(bok, {
        disableExposureLog: !0
      });
    }
    isOpenAutomationToolEnabled() {
      return arr({
        legacyAutomationsEnabled: this.experimentService.checkFeatureGate(bKt, {
          disableExposureLog: !0
        }),
        rolloutEnabled: this.experimentService.checkFeatureGate(yKt, {
          disableExposureLog: !0
        })
      });
    }
    isOpenScheduledTaskToolEnabled() {
      return rak({
        localAutomationsEnabled: this.experimentService.checkFeatureGate(G6n, {
          disableExposureLog: !0
        })
      });
    }
    isCursorUserStateToolEnabled() {
      return this.experimentService.checkFeatureGate(tAm, {
        disableExposureLog: !0
      });
    }
    isCursorDialogToolEnabled() {
      return iak({
        isCursorSkillEnabled: this.experimentService.checkFeatureGate(tAm, {
          disableExposureLog: !0
        }),
        isOnboardSkillEnabled: this.experimentService.checkFeatureGate(yok, {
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
      return this.experimentService.checkFeatureGate(nAm, {
        disableExposureLog: !0
      });
    }
    isWorktreeRerootPromptEnabled() {
      return this.experimentService.checkFeatureGate(eAm, {
        disableExposureLog: !0
      });
    }
    notifyIfConfettiToolAvailabilityChanged() {
      const e = this.isConfettiToolEnabled();
      e !== this.lastConfettiToolEnabled && (this.lastConfettiToolEnabled = e, this.mcpProviderService.notifyMcpProviderChanged(_Xn));
    }
    notifyIfOpenScheduledTaskToolAvailabilityChanged() {
      const e = this.isOpenScheduledTaskToolEnabled();
      e !== this.lastOpenScheduledTaskToolEnabled && (this.lastOpenScheduledTaskToolEnabled = e, this.mcpProviderService.notifyMcpProviderChanged(_Xn));
    }
    notifyIfInstallPluginToolAvailabilityChanged() {
      const e = this.isInstallPluginToolEnabled();
      e !== this.lastInstallPluginToolEnabled && (this.lastInstallPluginToolEnabled = e, this.mcpProviderService.notifyMcpProviderChanged(_Xn));
    }
    notifyIfWorktreeRerootPromptAvailabilityChanged() {
      const e = this.isWorktreeRerootPromptEnabled();
      e !== this.lastWorktreeRerootPromptEnabled && (this.lastWorktreeRerootPromptEnabled = e, this.mcpProviderService.notifyMcpProviderChanged(_Xn));
    }
    resolveConfettiFromAgentName(e) {
      const t = e?.trim();
      return t && this.agentRepoService.getAgentHeader(t)?.name.value.trim() || void 0;
    }
    handleShowConfetti(e, t) {
      return nak(e, {
        isEnabled: this.isConfettiToolEnabled(),
        defaultFrom: this.resolveConfettiFromAgentName(t?.composerId),
        showConfetti: n => {
          this.analyticsService.trackEvent("glass.agent_confetti.shown", {
            hasMessage: n.message !== void 0,
            hasFrom: n.from !== void 0,
            composerId: t?.composerId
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
    async handleGetCursorUserState(e) {
      const t = uAm.safeParse(e);
      if (!t.success) return {
        content: [{
          type: "text",
          text: `Error: ${t.error.issues.map(n => n.message).join(", ")}`
        }]
      };
      try {
        const n = await this.cursorAuthenticationService.dashboardClient(),
          i = od(zn()),
          r = await n.getCursorUserState(new Xuo({}), {
            headers: i
          });
        return {
          content: [{
            type: "text",
            text: JSON.stringify(ZCa(r.state?.toJson() ?? {}), null, 2)
          }]
        };
      } catch (n) {
        if (Ia(n)) throw n;
        return {
          content: [{
            type: "text",
            text: `Failed to fetch Cursor user state: ${n instanceof Error ? n.message : String(n)}`
          }]
        };
      }
    }
    async handleCursorDialog(e) {
      try {
        return await Jok(e, this.knowledgeBaseService, {
          isLegacyPrivacyMode: this.cursorAuthenticationService.granularPrivacyModeRawEnum() === bl.NO_STORAGE
        });
      } catch (t) {
        if (Ia(t)) throw t;
        return {
          content: [{
            type: "text",
            text: `Failed to run cursor dialog action: ${t instanceof Error ? t.message : String(t)}`
          }]
        };
      }
    }
    getBackgroundComposerIdForComposer(e) {
      const t = this.composerDataService.allComposersData.allComposers.find(i => i.composerId === e),
        n = this.composerDataService.getComposerDataIfLoaded(e);
      return t?.createdFromBackgroundAgent?.bcId ?? n?.createdFromBackgroundAgent?.bcId;
    }
    async renameCloudAgent(e, t) {
      return this.cloudAgentRepositoryService.renameCloudAgent({
        agentId: e,
        newName: t
      });
    }
    async handleRenameChat(e, t) {
      const n = gAm.safeParse(e);
      if (!n.success) return Ny(`Error: ${bXn(n.error)}`, {
        isError: !0
      });
      const i = n.data.title.trim();
      if (!i) return Ny("Error: title must be non-empty", {
        isError: !0
      });
      const r = _ok(t);
      if (!r) return Ny("Error: could not identify the calling conversation; do not retry", {
        isError: !0
      });
      try {
        const s = this.getBackgroundComposerIdForComposer(r),
          o = Im(r) ? r : s;
        if (o && Im(o)) {
          if (!(await this.renameCloudAgent(o, i))) return Ny("Failed to rename chat: cloud agent rename did not complete", {
            isError: !0
          });
          Im(r) || (await this.composerService.renameComposer(r, i, {
            throwOnFailure: !0
          }));
        } else if (s) {
          if (!(await this.backgroundComposerService.renameBackgroundComposer(s, i))) return Ny("Failed to rename chat: background composer rename did not complete", {
            isError: !0
          });
        } else await this.composerService.renameComposer(r, i, {
          throwOnFailure: !0
        });
        return Ny(`Renamed chat to "${i}".`);
      } catch (s) {
        if (Ia(s)) throw s;
        const o = s instanceof Error ? s.message : String(s);
        return Ny(`Failed to rename chat: ${o}`, {
          isError: !0
        });
      }
    }
    async handleMoveAgentToRoot(e, t, n) {
      const i = XCa.safeParse(e);
      if (!i.success) return {
        content: [{
          type: "text",
          text: `Error: ${i.error.issues.map(o => o.message).join(", ")}`
        }]
      };
      const r = t?.composerId?.trim();
      if (!r) return {
        content: [{
          type: "text",
          text: "Error: composerId is required"
        }]
      };
      const s = await this.moveAgentToRootWithGuards(r, i.data, t?.toolCallId, n.skipMigrationRemoteRefresh);
      return this.formatGuardedMoveAgentToRootResult(s);
    }
    async moveAgentToRootWithGuards(e, t, n, i) {
      if (this.agentRepoService.getAgentHeader(e)?.subagentParentId) return {
        kind: "blocked",
        reason: "subagent",
        message: "Error: Subagents cannot move their workspace root (move_agent_to_root / move_agent_to_cloned_root). Ask the parent agent to re-root, or complete work in the current workspace."
      };
      const r = lak(e, this.agentRepoService, this.workspaceMetadataService),
        s = await this.resolveMoveAgentTarget(t, r);
      if ("error" in s) return {
        kind: "blocked",
        reason: "unresolved-target",
        message: s.error
      };
      const {
        workspaceIdentifier: o,
        displayPath: a
      } = s;
      if (this.isFolderOfAgentWorkspace(e, o)) return {
        kind: "blocked",
        reason: "folder-of-workspace",
        message: `${a} is already a folder in this agent's workspace, so the agent stays where it is. Run commands with that directory as the working directory. Do not retry move_agent_to_root with this path. If the user asked to move this chat to only that folder, tell them to use Move to in the chat's menu.`
      };
      try {
        if (this.isAgentAlreadyAtWorkspace(e, o)) return {
          kind: "already-there",
          displayPath: a
        };
        const c = await this.moveAgentToRootAndAwaitCompletion(e, o, a, n, i);
        return c.kind === "declined" ? {
          kind: "declined",
          message: Sok(c.refusal, rAm(t))
        } : c.kind === "cancelled" ? {
          kind: "cancelled",
          displayPath: a
        } : {
          kind: "moved",
          displayPath: a
        };
      } catch (c) {
        return {
          kind: "failed",
          message: c instanceof Error ? c.message : String(c)
        };
      }
    }
    formatGuardedMoveAgentToRootResult(e) {
      switch (e.kind) {
        case "moved":
        case "already-there":
          return {
            content: [{
              type: "text",
              text: `Moved agent root to ${e.displayPath}.`
            }]
          };
        case "blocked":
          return e.reason === "folder-of-workspace" ? Ny(e.message) : {
            content: [{
              type: "text",
              text: e.message
            }]
          };
        case "declined":
          return Ny(e.message, {
            isError: !0
          });
        case "cancelled":
          return Ny(`The move to ${e.displayPath} was cancelled. The agent stays in its current workspace.`, {
            isError: !0
          });
        case "failed":
          return {
            content: [{
              type: "text",
              text: `Failed to move agent root: ${e.message}`
            }]
          };
        default:
          return e;
      }
    }
    async resolveMoveAgentTarget(e, t) {
      const n = rAm(e);
      if (n.some(o => o.length === 0)) return {
        error: "Error: path values must be non-empty"
      };
      if (n.length === 1) return this.resolveSingleFolderTarget(n[0], t);
      const i = kok(n),
        r = n.map(o => ({
          uri: Jxm(o, t)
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
    async resolveSingleFolderTarget(e, t) {
      const n = await this.workspacesService.getSingleFolderWorkspaceIdentifier(Jxm(e, t));
      return !n || !hp(n) ? {
        error: `Could not resolve workspace for ${e}`
      } : {
        workspaceIdentifier: n,
        displayPath: e
      };
    }
    async handleCreateProject(e, t) {
      const n = Pe.object({
        path: Pe.string().min(1)
      }).safeParse(e);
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
      if (!nN(i)) return {
        content: [{
          type: "text",
          text: `Error: path must be absolute, got "${i}"`
        }]
      };
      try {
        await this.fileService.createFolder(Ae.file(i));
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
        const o = t?.composerId?.trim(),
          a = await this.maybeMoveHomeAgentToCreatedProject(i, t),
          c = !!(o && this.agentRepoService.getAgentHeader(o)?.subagentParentId);
        return {
          content: [{
            type: "text",
            text: Iok(i, xok(a, {
              callerIsSubagent: c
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
    async maybeMoveHomeAgentToCreatedProject(e, t) {
      const n = t?.composerId?.trim(),
        i = t?.toolCallId?.trim();
      if (!n || !i || Im(n)) return;
      const r = this.agentRepoService.getAgentHeader(n)?.environment.value;
      if (!(!r || !fee(r))) return this.moveAgentToRootWithGuards(n, {
        rootPath: e
      }, i, !0);
    }
    async handleOpenResource(e, t) {
      const n = oAm.safeParse(e);
      if (!n.success) return {
        content: [{
          type: "text",
          text: `Error: ${n.error.issues.map(s => s.message).join(", ")}`
        }]
      };
      const i = t?.composerId?.trim();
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
        const s = await Nit(r.workspaceFactory, P1.Uri);
        return {
          content: [{
            type: "text",
            text: await pok({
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
    async handleOpenAutomation(e) {
      if (!this.environmentService.isGlass) return {
        content: [{
          type: "text",
          text: "Error: open_automation can only run in Glass"
        }]
      };
      const t = aAm.safeParse(e);
      if (!t.success) return {
        content: [{
          type: "text",
          text: `Error: ${t.error.issues.map(i => i.message).join(", ")}`
        }]
      };
      const n = this.buildOpenAutomationView(t.data);
      if ("error" in n) return {
        content: [{
          type: "text",
          text: `Error: ${n.error}`
        }]
      };
      try {
        if (!(await oub({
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
    async handleOpenScheduledTask(e, t) {
      if (!this.environmentService.isGlass) return Ny("Error: open_scheduled_task can only run in Cursor's Agent Window");
      const n = cAm.safeParse(e);
      if (!n.success) return Ny(`Error: ${bXn(n.error)}`);
      const i = t?.composerId;
      if (!i) return Ny("Error: open_scheduled_task requires an active local agent");
      const r = this.agentRepoService.getAgent(i);
      if (r === void 0) return Ny(`Error: unknown agent: ${i}`);
      let s;
      try {
        if (r.header.source !== "local") return Ny("Error: open_scheduled_task is only available for local agents");
        s = aak(n.data, r.workspaceIdentifier, t?.toolCallId ?? zn());
      } finally {
        r.dispose();
      }
      if ("error" in s) return Ny(`Error: ${s.error}`);
      try {
        if (!(await aub({
          commandBridgeService: this.commandBridgeService,
          draft: s.value,
          waitForNavigationHandled: !0
        }))) return Ny("Failed to open local task: navigation was cancelled");
      } catch (o) {
        const a = o instanceof Error ? o.message : String(o);
        return Ny(`Failed to open local task: ${a}`);
      }
      return Ny("Opened Local Tasks");
    }
    async handleInstallPlugin(e, t) {
      if (!this.environmentService.isGlass) return Ny("Error: install_plugin can only run in Cursor's Agent Window", {
        isError: !0
      });
      const n = lAm.safeParse(e);
      if (!n.success) return Ny(`Error: ${bXn(n.error)}`, {
        isError: !0
      });
      const i = n.data.pluginName.trim(),
        r = t?.composerId?.trim();
      if (!r) return Ny("Error: install_plugin requires an active agent", {
        isError: !0
      });
      if (Im(r)) return Ny("Error: install_plugin is not available to cloud agents", {
        isError: !0
      });
      const s = this.agentRepoService.getAgent(r);
      if (s === void 0) return Ny(`Error: unknown agent: ${r}`, {
        isError: !0
      });
      const o = new We();
      try {
        const a = {
          pluginName: i,
          workspaceIdentifier: s.workspaceIdentifier,
          workspaceCollectionService: this.workspaceCollectionService,
          logService: this.logService
        };
        let c = !1;
        const l = async () => {
          const x = await op(vok(a), Hok);
          return x === void 0 && (c = !0, this.logService.warn("[cursorAppControl] install_plugin plugin resolve timed out:", i)), x;
        };
        await this.refreshInstalledPluginsFromPrimary(s, {
          allowEmptyInstalledSnapshot: !0
        });
        const u = await l();
        if (u === void 0 || u.kind === "error") return Ny(`Error: could not look up plugin "${i}"`, {
          isError: !0
        });
        if (u.kind === "not-found") return Ny(`Error: no first-party marketplace plugin named "${i}"`, {
          isError: !0
        });
        if (u.kind === "already-installed") return Ny(`Plugin "${u.plugin.name}" is already installed`);
        const h = Ejn(u.plugin);
        a.pluginName = h.name;
        const p = s.composerDataHandle,
          g = h.id,
          f = () => {
            const x = p.data.pluginFlowState;
            return x?.step === "confirm" && x.selectedPlugin?.id === g;
          };
        if (p.data.pluginFlowState?.step === "confirm" && !f()) return Ny(`Error: another plugin prompt is already open in this chat; ask the user to answer it before installing "${i}"`, {
          isError: !0
        });
        let v = !1;
        await (async () => {
          const x = await this.getPluginsProviderService(s),
            A = () => {
              v ||= Gok(x, String(g));
            };
          o.add(x.onDidPluginsCacheChange(A)), A();
        })().catch(x => {
          this.logService.warn("[cursorAppControl] install_plugin could not observe the installed cache:", x);
        }), f() || p.setData("pluginFlowState", {
          step: "confirm",
          action: "add",
          selectedPlugin: h
        }), this.commandBridgeService.emit({
          type: "selectAgentRequested",
          payload: {
            agentId: r
          }
        });
        const y = await Wok({
          isConfirmTrayOpen: f,
          hasInstallLanded: () => v
        });
        if (y !== "closed") return (await this.awaitPluginInstalled(s, l)) === "installed" ? Ny(`Installed plugin "${i}"`) : y === "install-timeout" ? Ny(`The user accepted the "${i}" install prompt but it has not finished. Ask the user whether the plugin is ready instead of assuming either way.`, {
          isError: !0
        }) : (f() && p.setData("pluginFlowState", null), Ny(`Timed out waiting for the user to respond to the "${i}" install prompt`, {
          isError: !0
        }));
        const w = p.data.pluginFlowState?.step === "confirm";
        let E = await this.awaitPluginInstalled(s, l);
        switch (E === "declined" && (w || c) && (E = "unknown"), E) {
          case "installed":
            return Ny(`Installed plugin "${i}"`);
          case "declined":
            return Ny(`The user declined to install plugin "${i}"`, {
              isError: !0
            });
          case "unknown":
            return Ny(`Could not tell whether plugin "${i}" was installed. Ask the user instead of assuming either way.`, {
              isError: !0
            });
        }
      } catch (a) {
        const c = a instanceof Error ? a.message : String(a);
        return Ny(`Failed to install plugin: ${c}`, {
          isError: !0
        });
      } finally {
        o.dispose(), s.dispose();
      }
    }
    async refreshInstalledPluginsFromPrimary(e, t) {
      try {
        const n = await this.getPluginsProviderService(e);
        return t.allowEmptyInstalledSnapshot && n.allowNextEmptyInstalledSnapshot(), (await op(n.refreshInstalledPlugins({
          useReplica: !1
        }).then(() => !0), Uok)) ?? !1;
      } catch (n) {
        return this.logService.warn("[cursorAppControl] install_plugin could not refresh installed plugins:", n), !1;
      }
    }
    async awaitPluginInstalled(e, t) {
      const n = await this.refreshInstalledPluginsFromPrimary(e, {
        allowEmptyInstalledSnapshot: !1
      });
      return jok({
        didRefreshInstalled: n,
        isInstalled: async () => (await t())?.kind === "already-installed",
        awaitInstalledChange: i => this.awaitPluginsCacheChange(e, i)
      });
    }
    async awaitPluginsCacheChange(e, t) {
      let n;
      try {
        n = await this.getPluginsProviderService(e);
      } catch (r) {
        return this.logService.warn("[cursorAppControl] install_plugin could not observe plugin cache changes:", r), !1;
      }
      const i = new We();
      try {
        return await new Promise(r => {
          i.add(n.onDidPluginsCacheChange(() => r(!0))), i.add(nl(() => r(!1), t));
        });
      } finally {
        i.dispose();
      }
    }
    async getPluginsProviderService(e) {
      return (await Nit(e.workspaceFactory, P1.Customizations, $ok)).instantiationService.invokeFunction(n => n.get(mL));
    }
    buildOpenAutomationView(e) {
      return oak(e);
    }
    async moveAgentToRootAndAwaitCompletion(e, t, n, i, r) {
      try {
        await (i ? this.composerAgentService.waitForOtherInFlightToolCalls(e, i) : this.composerAgentService.waitForInFlightToolCalls(e)), await this.composerAgentService.flushTranscriptForConversation(e);
      } catch (a) {
        if (Ia(a)) return {
          kind: "cancelled"
        };
        throw a;
      }
      const s = $rk(this.notificationService, `Moving agent root to ${n}...`);
      let o;
      try {
        s.updateMessage("Preparing migration...");
        const a = await this.agentRepoService.beginMigration(e, {
          destination: t
        });
        try {
          o = await this.agentRepoService.createAgentFromMigration(a, {
            type: "existing",
            environment: t
          }, {
            progress: s.progress,
            skipMigrationRemoteRefresh: r,
            deferComplete: !0
          }), s.updateMessage("Resuming in new workspace..."), await o.resume();
          const c = o.header.id;
          this.commandBridgeService.emit({
            type: "migrationHandoffRequested",
            payload: {
              oldAgentId: e,
              newAgentId: c
            }
          }), s.updateMessage("Finalizing migration..."), await a.sourceFinalizer.commitArchive();
        } catch (c) {
          if (Ia(c)) return s.complete(), {
            kind: "cancelled"
          };
          throw c;
        }
        return s.complete(), {
          kind: "moved"
        };
      } catch (a) {
        if (Ia(a)) return s.complete(), {
          kind: "cancelled"
        };
        if (a instanceof Brk) return s.complete(), {
          kind: "declined",
          refusal: a.refusal
        };
        throw console.error("[CursorAppControlMcp] agent move failed:", a), s.fail(`Failed to move agent root: ${a instanceof Error ? a.message : "Unknown error"}`), a;
      } finally {
        o?.dispose();
      }
    }
    isAgentAlreadyAtWorkspace(e, t) {
      const n = this.agentRepoService.getAgentHeader(e);
      if (!n) return !1;
      const i = hp(t) ? t.uri.fsPath : void 0,
        r = n.location?.value;
      return i && r?.type === "worktree" && cak(r.worktreePath, i) ? !0 : n.targetEnvironment.type !== "existing" ? !1 : n.targetEnvironment.environment.id === t.id;
    }
    isFolderOfAgentWorkspace(e, t) {
      const n = this.agentRepoService.getAgentHeader(e)?.targetEnvironment;
      if (!hp(t) || n?.type !== "existing" || !mk(n.environment)) return !1;
      const {
          rootPaths: i
        } = Urk(n.environment, this.workspaceMetadataService.getMetadata(n.environment)),
        r = Szt(t.uri);
      return i.some(s => Gts(s, r, !ff));
    }
  };
yXn.ID = "workbench.contrib.cursorAppControlMcp", yXn = re([C(0, nr), C(1, zr), C(2, KNe), C(3, _n), C(4, $f), C(5, S4), C(6, Hh), C(7, Qs), C(8, vT), C(9, kz), C(10, dae), C(11, JD), C(12, pi), C(13, Mi), C(14, RJt), C(15, dym), C(16, G2), C(17, Xs), C(18, S$e), C(19, oz), C(20, Gn), C(21, Cm), C(22, Yo)], yXn), ls(yXn.ID, yXn, ds.AfterRestored), I(), ms(), I(), UTo(), ii(), we(), I(), Jt(), we(), Mn(), nt(), I(), Mn(), nt(), Xn(), Xn();
var wAm = vn("glassLogService"),
  QCa = class {
    constructor(e) {
      this._logService = e;
    }
    get vscodeService() {
      return this._logService;
    }
    trace(e, ...t) {
      this._logService.trace(e, ...t);
    }
    debug(e, ...t) {
      this._logService.debug(e, ...t);
    }
    info(e, ...t) {
      this._logService.info(e, ...t);
    }
    warn(e, ...t) {
      this._logService.warn(e, ...t);
    }
    error(e, ...t) {
      this._logService.error(e, ...t);
    }
  };
QCa = re([C(0, Gn)], QCa);
var hak = vn("glassLoggerService"),
  JCa = class {
    constructor(e) {
      this._loggerService = e;
    }
    get vscodeService() {
      return this._loggerService;
    }
    createLogger(e, t) {
      return typeof e == "string" ? this._loggerService.createLogger(e, t) : this._loggerService.createLogger(e, t);
    }
    getLogger(e) {
      return this._loggerService.getLogger(e);
    }
  };
JCa = re([C(0, c1)], JCa), un(wAm, QCa, 1), un(hak, JCa, 1);
var CAm = Zu("glassAlertDialogService"),
  e0a = class {
    constructor(e) {
      this._logService = e, this._delegates = new Map();
    }
    registerWindowDelegate(e, t) {
      return this._delegates.set(e, t), en(() => {
        this._delegates.get(e) === t && this._delegates.delete(e);
      });
    }
    getDelegate() {
      return this._delegates.get(ua().vscodeWindowId);
    }
    canShowDialog() {
      return this.getDelegate() !== void 0;
    }
    alert(e) {
      const t = this.getDelegate();
      if (!t) {
        this._logService.error("[GlassAlertDialogService] alert() called but no AlertDialogProvider is bound for this window");
        return;
      }
      t.alert(e);
    }
    dismissAll() {
      this.getDelegate()?.dismissAll();
    }
    async confirm(e) {
      if (!this.canShowDialog()) {
        const n = "Unable to show Glass confirmation dialog because no AlertDialogProvider is bound for this window.";
        throw this._logService.error(`[GlassAlertDialogService] ${n}`), new Error(n);
      }
      const t = {
        label: e.primaryLabel ?? "OK",
        result: !0
      };
      return await this.prompt({
        title: e.title,
        description: e.description,
        ...(e.destructive ? {
          destructiveAction: t
        } : {
          suggestedAction: t
        }),
        regretAction: {
          label: e.regretLabel ?? "Cancel",
          result: !1
        },
        onDismissResult: !1
      });
    }
    prompt(e) {
      return new Promise(t => {
        let n = !1;
        const i = o => {
            n || (n = !0, t(o));
          },
          r = this.getDelegate();
        if (!r) {
          this._logService.error("[GlassAlertDialogService] prompt() called but no AlertDialogProvider is bound for this window; resolving dismiss result"), i(e.onDismissResult);
          return;
        }
        const s = o => o && {
          label: o.label,
          action: ({
            dismiss: a
          }) => {
            i(o.result), a();
          }
        };
        r.alert({
          title: e.title,
          description: e.description,
          suggestedAction: s(e.suggestedAction),
          normalAction: s(e.normalAction),
          destructiveAction: s(e.destructiveAction),
          regretAction: s(e.regretAction),
          onDismissed: () => i(e.onDismissResult)
        });
      });
    }
  };
e0a = re([C(0, wAm)], e0a), un(CAm, e0a, 1, 1), eh(), b$e(), wo(), jr(), Ks(), Nd();