var init_provider2 = __esm({
  "../local-exec/dist/provider.js"() {
    "use strict";

    import_node_os23 = require("node:os");
    import_node_path71 = require("node:path");
    init_dist8();
    init_dist();
    init_api();
    init_dist3();
    init_agent_store_conflict2();
    init_background_shell3();
    init_background_shell_write_stdin();
    init_caching_wrapper();
    init_canvas_diagnostics2();
    init_delete3();
    init_diagnostics4();
    init_fetch3();
    init_git_diff3();
    init_grep3();
    init_ls3();
    init_mcp7();
    init_mcp_allowlist_precheck2();
    init_mini_swe_agent_bash2();
    init_pi();
    init_read4();
    init_record_screen3();
    init_request_context3();
    init_sandbox_source_loader();
    init_shell4();
    init_shell_allowlist_precheck2();
    init_shell_control2();
    init_shell_core();
    init_shell_stream3();
    init_tool_call_reads();
    init_web_fetch_allowlist_precheck2();
    init_write4();
    logger57 = createLogger("local-exec:provider");
    LocalResourceProvider = class extends RegistryResourceAccessor {
      getMcpExecutionPolicyDeps() {
        return {
          permissionsService: this.permissionsService,
          pendingDecisionProvider: this.pendingDecisionStore
        };
      }
      constructor(options2) {
        super();
        this.pendingDecisionStore = options2.pendingDecisionStore;
        this.fileChangeTracker = options2.fileChangeTracker;
        this.gitExecutor = options2.gitExecutor;
        this.ignoreService = options2.ignoreService;
        this.grepProvider = options2.grepProvider;
        this.permissionsService = options2.permissionsService;
        this.workspacePaths = options2.workspacePaths;
        this.worktreeMainPath = options2.worktreeMainPath;
        this.diagnosticsProvider = options2.diagnosticsProvider;
        this.mcpLease = options2.mcpLease;
        this.mcpStateAccessor = options2.mcpStateAccessor;
        this.cursorRulesService = options2.cursorRulesService;
        this.cloudRulesService = options2.cloudRulesService;
        this.subagentsService = options2.subagentsService;
        this.repositoryProvider = options2.repositoryProvider;
        this.projectDir = options2.projectDir;
        this.shellManager = options2.shellManager;
        this._sandboxPolicyResolver = options2._sandboxPolicyResolver;
        this._defaultSandboxPolicy = options2._defaultSandboxPolicy ?? {
          type: "insecure_none"
        };
        const firstWorkspacePath = options2.workspacePaths[0];
        const perRepoPolicy = firstWorkspacePath ? loadPerRepoSandboxPolicySync(firstWorkspacePath) : void 0;
        const inputSources = options2._defaultSandboxPolicySources;
        if (perRepoPolicy || inputSources) {
          this._defaultSandboxPolicySources = {
            perUser: inputSources?.perUser,
            perRepo: perRepoPolicy ?? inputSources?.perRepo,
            teamAdmin: inputSources?.teamAdmin
          };
        } else {
          this._defaultSandboxPolicySources = void 0;
        }
        this.mcpFileOutputThresholdBytes = options2.mcpFileOutputThresholdBytes;
        this.backgroundShellFactory = options2.backgroundShellFactory;
        this.backgroundWorkRegistry = options2.backgroundWorkRegistry;
        this.wakeupOwnerConversationId = options2.wakeupOwnerConversationId;
        this.mcpElicitationFactory = options2.mcpElicitationFactory;
        this.createFileWatcher = options2.createFileWatcher;
        this.sharedRequestContextExecutor = options2.sharedRequestContextExecutor;
        this.terminalExecutor = options2.terminalExecutor;
        this.mcpMetaToolEnabled = options2.mcpMetaToolEnabled ?? false;
        this.mcpMetaToolSlimDescriptors = options2.mcpMetaToolSlimDescriptors ?? false;
        this.mcpInputSchemaJson = options2.mcpInputSchemaJson ?? false;
        this.alwaysExposeVirtualMcpAuthTool = options2.alwaysExposeVirtualMcpAuthTool ?? false;
        this.enableRecordScreen = options2.enableRecordScreen ?? false;
        this.recordScreenArtifactsDir = options2.recordScreenArtifactsDir;
        this.recordScreenDisplay = options2.recordScreenDisplay;
        this.disableRecordScreenRendering = options2.disableRecordScreenRendering ?? false;
        this.userTerminalHint = options2.userTerminalHint;
        this.attributionConfigProvider = options2.attributionConfigProvider;
        this.isAttributionDisabledByAdmin = options2.isAttributionDisabledByAdmin;
        this.getAgentSkills = options2.getAgentSkills;
        this.getSmartModeClassifierAutoModeEnabled = options2.getSmartModeClassifierAutoModeEnabled;
        this.getAdminCommandDenylist = options2.getAdminCommandDenylist;
        this.devForceNextSmartModeClassifierBlockToken = options2.devForceNextSmartModeClassifierBlockToken;
        this.getMockPromptTime = options2.getMockPromptTime;
        this.additionalRules = options2.additionalRules ?? [];
        this.askpassConfig = options2.askpassConfig;
        this.rebuildRequestContextOnRulesChange = options2.rebuildRequestContextOnRulesChange === true;
        const ex = this.terminalExecutor ?? createDefaultTerminalExecutor({
          env: {
            CURSOR_AGENT: "1"
          },
          userTerminalHint: this.userTerminalHint
        });
        let singleWorkspacePath;
        if (this.workspacePaths.length > 1) {
          const parents = this.workspacePaths.map(p2 => (0, import_node_path71.dirname)(p2));
          const allSameParent = parents.every(p2 => p2 === parents[0]);
          singleWorkspacePath = allSameParent ? parents[0] : void 0;
        } else {
          singleWorkspacePath = firstWorkspacePath;
        }
        const baseShellCoreExecutor = new BaseShellCoreExecutor(ex, firstWorkspacePath ?? (0, import_node_os23.homedir)(), this.projectDir, options2.shellOutputBackpressureOptions, options2.shellExtraEnvProvider, options2.powershellUtf8Console, options2.keepShellBackgroundJobs);
        let shellCoreExecutor = baseShellCoreExecutor;
        if (options2.shellCoreWrapper) {
          shellCoreExecutor = options2.shellCoreWrapper(shellCoreExecutor);
        }
        if (this.askpassConfig) {
          shellCoreExecutor = new AskpassShellCoreExecutor(shellCoreExecutor, this.askpassConfig);
        }
        if (this.shellManager) {
          shellCoreExecutor = new ManagedShellCoreExecutor(shellCoreExecutor, this.shellManager);
        }
        const shellExecutor = options2.overrideShellExecutor ?? (options2.suppressDefaultShellExecutor === true ? void 0 : new LocalShellExecutor(this.permissionsService, shellCoreExecutor, this.ignoreService, this.pendingDecisionStore));
        if (shellExecutor !== void 0) {
          this.register(shellExecutorResource, createCachedExecutor(shellExecutor));
        }
        this.register(miniSweAgentBashExecutorResource, createCachedExecutor(new LocalMiniSweAgentBashExecutor(this.permissionsService, this.ignoreService, singleWorkspacePath ?? firstWorkspacePath ?? this.projectDir)));
        const toolCallReads = new ToolCallReadStore();
        const writeExecutor = options2.overrideWriteExecutor ?? new LocalWriteExecutor(this.fileChangeTracker, this.permissionsService, this.pendingDecisionStore, {
          workspacePaths: this.workspacePaths,
          workspacePath: singleWorkspacePath,
          worktreeMainPath: this.worktreeMainPath,
          onWriteForAiTracking: options2.onWriteForAiTracking,
          writeFileMutationGuard: options2.writeFileMutationGuard,
          toolCallReads
        });
        this.register(writeExecutorResource, uncachedStaleWriteRefusals(writeExecutor, inner => createCachedExecutor(inner)));
        this.register(deleteExecutorResource, createCachedExecutor(new LocalDeleteExecutor(this.pendingDecisionStore, this.fileChangeTracker, this.permissionsService, singleWorkspacePath, options2.onDeleteForAiTracking)));
        this.register(fetchExecutorResource, createCachedExecutor(new LocalFetchExecutor()));
        this.register(gitDiffExecutorResource, new LocalGitDiffExecutor());
        const mcpStateAccessor = this.mcpStateAccessor ?? new SimpleMcpStateAccessor(this.mcpLease);
        const grepExecutor = options2.overrideGrepExecutor ?? new LocalGrepExecutor(this.ignoreService, this.grepProvider, this.workspacePaths, {
          mcpStateAccessor,
          permissionsService: this.permissionsService
        });
        this.register(grepExecutorResource, createCachedExecutor(grepExecutor));
        const readExecutor = options2.overrideReadExecutor ?? new ToolCallReadExecutor(new LocalReadExecutor(this.permissionsService, singleWorkspacePath, {
          mcpStateAccessor,
          useStreamingRead: options2.useStreamingRead,
          pendingDecisionProvider: this.pendingDecisionStore
        }), toolCallReads, this.permissionsService, singleWorkspacePath);
        const sharedReadExecutor = new DigestOnlyReadExecutor(readExecutor);
        this.register(readExecutorResource, sharedReadExecutor);
        if (options2.registerRedactedReadExecutor) {
          this.register(redactedReadExecutorResource, sharedReadExecutor);
        }
        const lsExecutor = options2.overrideLsExecutor ?? new LocalLsExecutor(this.permissionsService, this.ignoreService, singleWorkspacePath);
        this.register(lsExecutorResource, createCachedExecutor(lsExecutor));
        this.register(piReadExecutorResource, createCachedExecutor(new LocalPiReadExecutor(this.permissionsService, singleWorkspacePath)));
        if (shellExecutor !== void 0) {
          this.register(piBashExecutorResource, createCachedExecutor(new LocalPiBashExecutor(shellExecutor)));
        }
        this.register(piEditExecutorResource, createCachedExecutor(new LocalPiEditExecutor(this.permissionsService, writeExecutor, singleWorkspacePath)));
        this.register(piWriteExecutorResource, createCachedExecutor(new LocalPiWriteExecutor(writeExecutor, singleWorkspacePath)));
        this.register(piGrepExecutorResource, createCachedExecutor(new LocalPiGrepExecutor(this.permissionsService, singleWorkspacePath)));
        this.register(piFindExecutorResource, createCachedExecutor(new LocalPiFindExecutor(this.permissionsService, singleWorkspacePath)));
        this.register(piLsExecutorResource, createCachedExecutor(new LocalPiLsExecutor(this.permissionsService, singleWorkspacePath)));
        this.register(diagnosticsExecutorResource, createCachedExecutor(new LocalDiagnosticsExecutor(singleWorkspacePath, this.diagnosticsProvider)));
        if (options2.getCanvasDiagnostics) {
          this.register(canvasDiagnosticsExecutorResource, createCachedExecutor(new LocalCanvasDiagnosticsExecutor(options2.getCanvasDiagnostics, options2.beginCanvasSave)));
        }
        this.register(mcpExecutorResource, createCachedExecutor(new SymbolicPathExpandingMcpExecutor(new LocalMcpToolExecutor(this.mcpLease, this.permissionsService, this.pendingDecisionStore, this.projectDir, this.mcpFileOutputThresholdBytes, this.mcpElicitationFactory, options2.ensureMcpServersLoaded), () => this.get(readExecutorResource))));
        this.register(listMcpResourcesExecutorResource, createCachedExecutor(new LocalListMcpResourcesExecutor(this.mcpLease, options2.ensureMcpServersLoaded)));
        this.register(readMcpResourceExecutorResource, createCachedExecutor(new LocalReadMcpResourceExecutor(this.mcpLease, singleWorkspacePath || this.projectDir, this.permissionsService, this.workspacePaths, this.pendingDecisionStore, options2.ensureMcpServersLoaded)));
        this.register(mcpStateExecutorResource, createCachedExecutor(new LocalMcpStateExecutor(mcpStateAccessor, options2.ensureMcpServersLoaded, {
          filterToRequestedServers: this.mcpMetaToolEnabled && this.mcpMetaToolSlimDescriptors
        })));
        const requestContextExecutor = this.sharedRequestContextExecutor ?? this.createOwnedRequestContextExecutor(mcpStateAccessor, firstWorkspacePath, options2);
        const cachedRequestContextExecutor = createCachedExecutor(requestContextExecutor);
        this.register(requestContextExecutorResource, {
          execute: async (ctx, args, execOptions) => {
            const result = await cachedRequestContextExecutor.execute(ctx, args, execOptions);
            if (result.result.case !== "success" || result.result.value.requestContext === void 0) {
              return result;
            }
            const nextResult = result.clone();
            if (nextResult.result.case !== "success") {
              return result;
            }
            const requestContext = nextResult.result.value.requestContext;
            if (requestContext === void 0) {
              return nextResult;
            }
            const mcpState = await mcpStateAccessor.getState(ctx);
            const legacyMcp = buildLegacyMcpRequestContextFields(mcpState, {
              internalBrowserProvidersOnly: this.mcpMetaToolEnabled && this.mcpMetaToolSlimDescriptors,
              inputSchemaJson: this.mcpInputSchemaJson
            });
            requestContext.tools = legacyMcp.tools;
            requestContext.mcpInstructions = legacyMcp.mcpInstructions;
            requestContext.mcpMetaToolOptions = this.mcpMetaToolEnabled ? buildMcpMetaToolOptions(mcpState, {
              alwaysExposeVirtualMcpAuthTool: this.alwaysExposeVirtualMcpAuthTool,
              slimDescriptors: this.mcpMetaToolSlimDescriptors,
              inputSchemaJson: this.mcpInputSchemaJson
            }) : void 0;
            requestContext.mcpFileSystemOptions = await options2.getMcpFileSystemOptions?.(ctx);
            if (requestContext.env !== void 0) {
              requestContext.env.artifactsFolder = options2.getArtifactsFolder?.(ctx);
              if (options2.getSandboxEnabled !== void 0) {
                requestContext.env.sandboxEnabled = options2.getSandboxEnabled();
              }
            }
            if (options2.getMountedAgentStores !== void 0 && requestContext.env !== void 0) {
              try {
                const stores = await options2.getMountedAgentStores(ctx);
                requestContext.env.mountedAgentStores = stores.map(store => store.clone());
              } catch {
                requestContext.env.mountedAgentStores = [];
                logger57.warn(ctx, "Failed to get mounted agent stores; continuing without prompt inventory");
              }
            }
            return nextResult;
          }
        });
        this.backgroundShellExecutor = new LocalBackgroundShellExecutor(this.permissionsService, shellCoreExecutor, this.ignoreService, this.projectDir, this.backgroundShellFactory, this.backgroundWorkRegistry, this.wakeupOwnerConversationId);
        this.register(backgroundShellExecutorResource, createCachedExecutor(this.backgroundShellExecutor));
        const shellStreamExecutor = new LocalShellStreamExecutor(this.permissionsService, shellCoreExecutor, this.ignoreService, this.backgroundShellExecutor.getManager());
        this.register(shellStreamExecutorResource, createCachedStreamExecutor(shellStreamExecutor));
        if (options2.agentStoreConflictDrainer !== void 0) {
          this.register(agentStoreConflictExecutorResource, new LocalAgentStoreConflictExecutor(options2.agentStoreConflictDrainer));
        }
        this.register(shellAllowlistPrecheckExecutorResource, new LocalShellAllowlistPrecheckExecutor(this.permissionsService));
        this.register(mcpAllowlistPrecheckExecutorResource, new LocalMcpAllowlistPrecheckExecutor(this.permissionsService));
        this.register(webFetchAllowlistPrecheckExecutorResource, new LocalWebFetchAllowlistPrecheckExecutor(this.permissionsService));
        const forceBackgroundShellExecutor = new LocalForceBackgroundShellExecutor(shellStreamExecutor);
        this.register(forceBackgroundShellExecutorResource, createCachedExecutor(forceBackgroundShellExecutor));
        const shellWriteStdinExecutor = options2.enableWriteBackgroundShellStdin === false ? new LocalShellWriteStdinExecutor(async () => {
          throw new Error(options2.writeBackgroundShellStdinDisabledReason ?? "write_shell_stdin is disabled for this session");
        }) : new LocalShellWriteStdinExecutor((shellId, data) => this.backgroundShellExecutor.writeStdin(shellId, data));
        this.register(writeBackgroundShellInputExecutorResource, createCachedExecutor(shellWriteStdinExecutor));
        if (options2.computerUseExecutor) {
          this.computerUseExecutor = options2.computerUseExecutor;
          this.register(computerUseExecutorResource, createCachedExecutor(this.computerUseExecutor));
        }
        if (this.enableRecordScreen) {
          if (!this.recordScreenArtifactsDir || !this.recordScreenDisplay) {
            throw new Error("recordScreenArtifactsDir and recordScreenDisplay are required when enableRecordScreen is true");
          }
          this.recordScreenExecutor = new LocalRecordScreenExecutor({
            artifactsDir: this.recordScreenArtifactsDir,
            display: this.recordScreenDisplay,
            disablePolishedRendering: this.disableRecordScreenRendering,
            polishedRenderer: options2.polishedRecordingRenderer
          });
          this.register(recordScreenExecutorResource, createCachedExecutor(this.recordScreenExecutor));
        }
      }
      createOwnedRequestContextExecutor(mcpStateAccessor, firstWorkspacePath, options2) {
        const localExecutor = new LocalRequestContextExecutor(this.cursorRulesService, this.cloudRulesService, this.subagentsService, this.repositoryProvider, this.grepProvider, mcpStateAccessor, this.gitExecutor, this.workspacePaths, {
          projectDir: this.projectDir,
          isWorkingDirHomeDir: isSameDirectoryPathAsHome(firstWorkspacePath, (0, import_node_os23.homedir)()),
          createFileWatcher: this.createFileWatcher,
          getSandboxEnabled: options2.getSandboxEnabled,
          getSandboxSupported: options2.getSandboxSupported,
          getNetworkAllowlistInfo: options2.getNetworkAllowlistInfo,
          getSmartModeClassifierAutoModeEnabled: this.getSmartModeClassifierAutoModeEnabled,
          getAdminCommandDenylist: this.getAdminCommandDenylist,
          devForceNextSmartModeClassifierBlockToken: this.devForceNextSmartModeClassifierBlockToken,
          getMockPromptTime: this.getMockPromptTime,
          userTerminalHint: this.userTerminalHint,
          getMcpFileSystemOptions: options2.getMcpFileSystemOptions,
          mcpMetaToolEnabled: this.mcpMetaToolEnabled,
          mcpMetaToolSlimDescriptors: this.mcpMetaToolSlimDescriptors,
          mcpInputSchemaJson: this.mcpInputSchemaJson,
          alwaysExposeVirtualMcpAuthTool: this.alwaysExposeVirtualMcpAuthTool,
          getArtifactsFolder: options2.getArtifactsFolder,
          secretRedactionEnabled: options2.secretRedactionEnabled,
          attributionConfigProvider: this.attributionConfigProvider,
          isAttributionDisabledByAdmin: this.isAttributionDisabledByAdmin,
          getAgentSkills: this.getAgentSkills,
          additionalRules: this.additionalRules,
          getComputerUseSupported: () => this.computerUseExecutor !== void 0
        });
        if (this.rebuildRequestContextOnRulesChange) {
          this.ownedRequestContextExecutor = localExecutor;
          this.disposeRulesChangeListener = this.cursorRulesService.onDidChangeRules?.(() => {
            localExecutor.rebuildAllCaches();
          });
        }
        return localExecutor;
      }
      getRecordScreenExecutor() {
        return this.recordScreenExecutor;
      }
      async dispose() {
        if (this.rebuildRequestContextOnRulesChange) {
          this.disposeRulesChangeListener?.();
          this.disposeRulesChangeListener = void 0;
          this.ownedRequestContextExecutor?.dispose();
          this.ownedRequestContextExecutor = void 0;
        }
        this.backgroundShellExecutor.dispose();
        if (this.recordScreenExecutor) {
          await this.recordScreenExecutor.dispose();
        }
      }
    };
  }
});
var CLOUD_SPECIFIC_INSTRUCTIONS_HEADER2, CLOUD_SPECIFIC_INSTRUCTIONS_SEPARATOR2;
var init_cloud_rules_service = __esm({
  "../local-exec/dist/services/cloud-rules-service.js"() {
    "use strict";

    CLOUD_SPECIFIC_INSTRUCTIONS_HEADER2 = "## Cursor Cloud specific instructions";
    CLOUD_SPECIFIC_INSTRUCTIONS_SEPARATOR2 = `

${CLOUD_SPECIFIC_INSTRUCTIONS_HEADER2}
`;
  }
});
function normalizeFsPath(p2) {
  return p2.replace(/\\/g, "/");
}
function isUnderAnyDir(pathNorm, dirs) {
  for (const d of dirs) {
    const dir = normalizeFsPath(d);
    if (pathNorm === dir || pathNorm.startsWith(`${dir}/`)) {
      return true;
    }
  }
  return false;
}
function isPluginSkill(skill) {
  return Boolean(skill.plugin?.trim() || skill.pluginId?.trim() || skill.marketplaceId?.trim());
}
function buildPromptSortPrefixes(ctx) {
  const builtinDirs = [getBuiltinExtensibilitySkillRoot(ctx.userHomeDirectory).dirPath];
  const userDirs = getUserExtensibilitySkillRoots(ctx.userHomeDirectory, true).map(r => r.dirPath);
  const workspaceDirs = [];
  for (const ws2 of ctx.workspacePaths) {
    workspaceDirs.push((0, import_node_path72.join)(ws2, ".cursor", "rules"));
    for (const root of getProjectExtensibilitySkillRoots(ws2, true)) {
      workspaceDirs.push(root.dirPath);
    }
  }
  return {
    builtinDirs,
    userDirs,
    workspaceDirs
  };
}
function tierForSkill(skill, ctx, prefixes) {
  if (isPluginSkill(skill)) {
    return SkillPromptTier.Plugin;
  }
  const pathNorm = normalizeFsPath(skill.fullPath);
  if (isUnderAnyDir(pathNorm, prefixes.builtinDirs)) {
    return SkillPromptTier.Builtin;
  }
  if (classifySkillPath(skill.fullPath, ctx).inAgentStore) {
    return SkillPromptTier.UserStore;
  }
  if (isUnderAnyDir(pathNorm, prefixes.userDirs)) {
    return SkillPromptTier.UserHome;
  }
  if (isUnderAnyDir(pathNorm, prefixes.workspaceDirs)) {
    return SkillPromptTier.Workspace;
  }
  return SkillPromptTier.Workspace;
}
function sortAgentSkillsForPromptOrder(skills, ctx) {
  if (skills.length <= 1) {
    return skills;
  }
  const prefixes = buildPromptSortPrefixes(ctx);
  const decorated = skills.map((skill, index) => ({
    skill,
    index,
    tier: tierForSkill(skill, ctx, prefixes)
  }));
  decorated.sort((a, b2) => a.tier - b2.tier || a.index - b2.index);
  return decorated.map(d => d.skill);
}
var import_node_path72, SkillPromptTier;
var init_agent_skills_prompt_order = __esm({
  "../local-exec/dist/services/extensibility/agent-skills-prompt-order.js"() {
    "use strict";

    import_node_path72 = require("node:path");
    init_skill_dedupe();
    init_skill_discovery();
    (function (SkillPromptTier2) {
      SkillPromptTier2[SkillPromptTier2["Builtin"] = 0] = "Builtin";
      SkillPromptTier2[SkillPromptTier2["UserStore"] = 1] = "UserStore";
      SkillPromptTier2[SkillPromptTier2["UserHome"] = 2] = "UserHome";
      SkillPromptTier2[SkillPromptTier2["Workspace"] = 3] = "Workspace";
      SkillPromptTier2[SkillPromptTier2["Plugin"] = 4] = "Plugin";
    })(SkillPromptTier || (SkillPromptTier = {}));
  }
});
function isPathSuffixMatch(fullPath, suffixes) {
  if (!fullPath) {
    return false;
  }
  const normalizedPath = fullPath.replace(/\\/g, "/");
  return suffixes.some(suffix => normalizedPath.endsWith(suffix));
}
function isManagedSkillPath(fullPath) {
  if (!fullPath) {
    return false;
  }
  return fullPath.replace(/\\/g, "/").includes(MANAGED_SKILL_PATH_SEGMENT);
}
var import_node_util10, __addDisposableResource56, __disposeResources56, log4, logger58, MergedAgentSkillsService, MANAGED_SKILL_PATH_SEGMENT;
var init_agent_skills_service = __esm({
  "../local-exec/dist/services/extensibility/agent-skills-service.js"() {
    "use strict";

    import_node_util10 = require("node:util");
    init_dist();
    init_agent_skills_prompt_order();
    init_skill_dedupe();
    init_skill_discovery();
    __addDisposableResource56 = function (env, value, async) {
      if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
        var dispose2, inner;
        if (async) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dispose2 = value[Symbol.asyncDispose];
        }
        if (dispose2 === void 0) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dispose2 = value[Symbol.dispose];
          if (async) inner = dispose2;
        }
        if (typeof dispose2 !== "function") throw new TypeError("Object not disposable.");
        if (inner) dispose2 = function () {
          try {
            inner.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        };
        env.stack.push({
          value,
          dispose: dispose2,
          async
        });
      } else if (async) {
        env.stack.push({
          async: true
        });
      }
      return value;
    };
    __disposeResources56 = (function (SuppressedError2) {
      return function (env) {
        function fail2(e) {
          env.error = env.hasError ? new SuppressedError2(e, env.error, "An error was suppressed during disposal.") : e;
          env.hasError = true;
        }
        var r,
          s3 = 0;
        function next() {
          while (r = env.stack.pop()) {
            try {
              if (!r.async && s3 === 1) return s3 = 0, env.stack.push(r), Promise.resolve().then(next);
              if (r.dispose) {
                var result = r.dispose.call(r.value);
                if (r.async) return s3 |= 2, Promise.resolve(result).then(next, function (e) {
                  fail2(e);
                  return next();
                });
              } else s3 |= 1;
            } catch (e) {
              fail2(e);
            }
          }
          if (s3 === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
          if (env.hasError) throw env.error;
        }
        return next();
      };
    })(typeof SuppressedError === "function" ? SuppressedError : function (error3, suppressed, message) {
      var e = new Error(message);
      return e.name = "SuppressedError", e.error = error3, e.suppressed = suppressed, e;
    });
    log4 = (0, import_node_util10.debuglog)("merged-agent-skills");
    logger58 = createLogger("merged-agent-skills");
    MergedAgentSkillsService = class _MergedAgentSkillsService {
      constructor(services, getDisabledManagedSkillPaths = () => [], getPromptSortContext) {
        this.services = services;
        this.getDisabledManagedSkillPaths = getDisabledManagedSkillPaths;
        this.getPromptSortContext = getPromptSortContext;
        this.onChangeCallbacks = new Set();
      }
      async getAllAgentSkills(ctx) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource56(env_1, createSpan(ctx.withName("MergedAgentSkillsService.getAllAgentSkills")), false);
          const allPromises = this.services.map(service => service.getAllAgentSkills(span.ctx).catch(err => {
            log4("Failed to load agent skills from service: %s", err instanceof Error ? err.message : String(err));
            return [];
          }));
          const readDisabledManagedSkillPaths = async () => {
            try {
              return {
                ok: true,
                paths: await this.getDisabledManagedSkillPaths()
              };
            } catch (err) {
              logger58.warn(span.ctx, "getDisabledManagedSkillPaths failed; failing closed by dropping all managed skills for this call", {
                error: err instanceof Error ? err.message : String(err)
              });
              return {
                ok: false
              };
            }
          };
          const [allArrays, disabledPathsRead] = await Promise.all([Promise.all(allPromises), readDisabledManagedSkillPaths()]);
          const allSkills = allArrays.flat();
          const sortContext = this.getPromptSortContext?.();
          const deduped = dedupePreferringAgentStore(allSkills, sortContext ?? NO_AGENT_STORE_SKILLS);
          let result = deduped;
          if (!disabledPathsRead.ok) {
            result = deduped.filter(skill => !isManagedSkillPath(skill.fullPath));
          } else if (disabledPathsRead.paths.length > 0) {
            result = deduped.filter(skill => !isPathSuffixMatch(skill.fullPath, disabledPathsRead.paths));
          }
          if (sortContext !== void 0) {
            return sortAgentSkillsForPromptOrder(result, sortContext);
          }
          return result;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources56(env_1);
        }
      }
      reload(ctx) {
        for (const service of this.services) {
          service.reload(ctx);
        }
      }
      scheduleDidChangeSkills() {
        if (this.changeTimer !== void 0) {
          return;
        }
        this.changeTimer = setTimeout(() => {
          this.changeTimer = void 0;
          for (const callback of Array.from(this.onChangeCallbacks)) {
            callback();
          }
        }, _MergedAgentSkillsService.CHANGE_COALESCE_MS);
      }
      ensureChangeListenersRegistered() {
        if (this.disposeChangeListeners !== void 0) {
          return;
        }
        this.disposeChangeListeners = this.services.map(service => service.onDidChangeSkills(() => this.scheduleDidChangeSkills()));
      }
      disposeChangeListenersIfUnused() {
        if (this.onChangeCallbacks.size > 0 || this.disposeChangeListeners === void 0) {
          return;
        }
        for (const dispose2 of this.disposeChangeListeners) {
          dispose2();
        }
        this.disposeChangeListeners = void 0;
        if (this.changeTimer !== void 0) {
          clearTimeout(this.changeTimer);
          this.changeTimer = void 0;
        }
      }
      onDidChangeSkills(callback) {
        this.onChangeCallbacks.add(callback);
        this.ensureChangeListenersRegistered();
        return () => {
          this.onChangeCallbacks.delete(callback);
          this.disposeChangeListenersIfUnused();
        };
      }
      dispose() {
        if (this.changeTimer !== void 0) {
          clearTimeout(this.changeTimer);
          this.changeTimer = void 0;
        }
        this.onChangeCallbacks.clear();
        if (this.disposeChangeListeners !== void 0) {
          for (const dispose2 of this.disposeChangeListeners) {
            dispose2();
          }
          this.disposeChangeListeners = void 0;
        }
        for (const service of this.services) {
          service.dispose();
        }
      }
    };
    MergedAgentSkillsService.CHANGE_COALESCE_MS = 1500;
    MANAGED_SKILL_PATH_SEGMENT = `/${BUILTIN_SKILL_CONFIG_DIR.configDir}/${BUILTIN_SKILL_CONFIG_DIR.subdir}/`;
  }
});
var logger59;
var init_skill_sync_manifest = __esm({
  "../local-exec/dist/services/extensibility/skill-sync-manifest.js"() {
    "use strict";

    init_dist();
    logger59 = createLogger("skill-sync-manifest");
  }
});
var logger60, INVENTORY_EMIT_INTERVAL_MS, SKILL_SYNC_GRACE_MS;
var init_builtin_skills_sync_service = __esm({
  "../local-exec/dist/services/extensibility/builtin-skills-sync-service.js"() {
    "use strict";

    init_dist();
    init_dist24();
    init_skill_discovery();
    init_skill_sync_manifest();
    logger60 = createLogger("builtin-skills-sync");
    INVENTORY_EMIT_INTERVAL_MS = 24 * 60 * 60 * 1e3;
    SKILL_SYNC_GRACE_MS = 3 * 24 * 60 * 60 * 1e3;
  }
});
var logger61;
var init_managed_skills_sync_service = __esm({
  "../local-exec/dist/services/extensibility/managed-skills-sync-service.js"() {
    "use strict";

    init_dist();
    init_builtin_skills_sync_service();
    logger61 = createLogger("managed-skills-sync");
  }
});
var init_plugin_commands_service = __esm({
  "../local-exec/dist/services/extensibility/plugin-commands-service.js"() {
    "use strict";

    init_dist24();
  }
});
var init_plugin_hooks_service = __esm({
  "../local-exec/dist/services/extensibility/plugin-hooks-service.js"() {
    "use strict";

    init_dist24();
  }
});
var init_plugin_mcp_service = __esm({
  "../local-exec/dist/services/extensibility/plugin-mcp-service.js"() {
    "use strict";

    init_dist24();
  }
});
var init_plugins_service = __esm({
  "../local-exec/dist/services/extensibility/plugins-service.js"() {
    "use strict";

    init_dist24();
  }
});
var init_server_config_service = __esm({
  "../local-exec/dist/services/server-config-service.js"() {
    "use strict";
  }
});
function tryParseUrl3(value) {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return void 0;
  }
  const urlToParse = trimmed.includes("://") ? trimmed : `https://${trimmed}`;
  try {
    return new URL(urlToParse);
  } catch {
    return void 0;
  }
}
function stripMarkdownLink(value) {
  const trimmed = value.trim();
  const startBracket = trimmed.indexOf("[");
  const endBracket = trimmed.indexOf("]");
  if (startBracket !== -1 && endBracket > startBracket) {
    const label = trimmed.slice(startBracket + 1, endBracket);
    if (trimmed.slice(endBracket + 1).startsWith("(")) {
      return `${trimmed.slice(0, startBracket)}${label}`;
    }
  }
  return trimmed;
}
function stripPort(value) {
  if (value.startsWith("[")) {
    const endBracket = value.indexOf("]");
    if (endBracket !== -1) {
      return value.slice(1, endBracket);
    }
    return value;
  }
  const parts = value.split(":");
  if (parts.length === 2 && [...parts[1]].every(char => /\d/.test(char))) {
    return parts[0];
  }
  return value;
}
function normalizeHost(value) {
  let normalized = value.trim().replace(/\.+$/, "").toLowerCase();
  if (normalized.startsWith("[")) {
    const endBracket = normalized.indexOf("]");
    if (endBracket !== -1) {
      normalized = normalized.slice(1, endBracket);
    }
  } else if (normalized.split(":").length - 1 === 1) {
    const lastColonIndex = normalized.lastIndexOf(":");
    const port = normalized.slice(lastColonIndex + 1);
    if ([...port].every(char => /\d/.test(char))) {
      normalized = normalized.slice(0, lastColonIndex);
    }
  }
  return normalized;
}
function tryParseIpv43(input) {
  const parts = input.split(".");
  if (parts.length !== 4) {
    return void 0;
  }
  let value = BIGINT_ZERO3;
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) {
      return void 0;
    }
    const octet = Number(part);
    if (!Number.isInteger(octet) || octet < 0 || octet > 255) {
      return void 0;
    }
    value = value << BIGINT_EIGHT3 | BigInt(octet);
  }
  return {
    version: 4,
    value
  };
}
function parseIpv6Groups3(part) {
  if (part.length === 0) {
    return [];
  }
  const groups = [];
  const segments = part.split(":");
  for (let index = 0; index < segments.length; index++) {
    const segment = segments[index];
    if (segment.length === 0) {
      return void 0;
    }
    if (segment.includes(".")) {
      if (index !== segments.length - 1) {
        return void 0;
      }
      const ipv42 = tryParseIpv43(segment);
      if (!ipv42) {
        return void 0;
      }
      groups.push(Number(ipv42.value >> BIGINT_SIXTEEN3 & IPV4_LOW_HEXTET_MASK3));
      groups.push(Number(ipv42.value & IPV4_LOW_HEXTET_MASK3));
      continue;
    }
    if (!/^[0-9a-f]{1,4}$/i.test(segment)) {
      return void 0;
    }
    groups.push(Number.parseInt(segment, 16));
  }
  return groups;
}
function tryParseIpv63(input) {
  const normalized = normalizeHost(input);
  if (normalized.length === 0 || normalized.includes(":::")) {
    return void 0;
  }
  const doubleColonIndex = normalized.indexOf("::");
  if (doubleColonIndex === -1) {
    const groups2 = parseIpv6Groups3(normalized);
    if (!groups2 || groups2.length !== 8) {
      return void 0;
    }
    return {
      version: 6,
      value: groups2.reduce((acc, group) => acc << BIGINT_SIXTEEN3 | BigInt(group), BIGINT_ZERO3)
    };
  }
  if (normalized.indexOf("::", doubleColonIndex + 1) !== -1) {
    return void 0;
  }
  const leftGroups = parseIpv6Groups3(normalized.slice(0, doubleColonIndex));
  const rightGroups = parseIpv6Groups3(normalized.slice(doubleColonIndex + 2));
  if (!leftGroups || !rightGroups) {
    return void 0;
  }
  const totalGroups = leftGroups.length + rightGroups.length;
  if (totalGroups > 7) {
    return void 0;
  }
  const groups = [...leftGroups, ...new Array(8 - totalGroups).fill(0), ...rightGroups];
  return {
    version: 6,
    value: groups.reduce((acc, group) => acc << BIGINT_SIXTEEN3 | BigInt(group), BIGINT_ZERO3)
  };
}