constructor(ignoreService, pendingDecisionStore, permissionsProvider, teamSettingsService, rootDirectory, adminNetworkControlsEnabled = false, options2) {
        this.ignoreService = ignoreService;
        this.pendingDecisionStore = pendingDecisionStore;
        this.permissionsProvider = permissionsProvider;
        this.teamSettingsService = teamSettingsService;
        this.adminNetworkControlsEnabled = adminNetworkControlsEnabled;
        this.rootDirectories = Array.isArray(rootDirectory) ? rootDirectory : [rootDirectory ?? process.cwd()];
        this.perUserSandboxConfigPath = options2?.perUserSandboxConfigPath ?? (0, import_node_path67.join)((0, import_node_os21.homedir)(), ".cursor", "sandbox.json");
        this.mcpAllowlistLog = options2?.mcpAllowlistLog;
      }
      async shouldBlockRead(filePath, facts = {}) {
        return this.shouldBlockReadInternal(filePath, facts, false);
      }
      async shouldBlockFileRead(filePath, facts = {}) {
        return this.shouldBlockReadInternal(filePath, facts, true);
      }
      async getFileReadBoundaryBlocker() {
        const {
          perms,
          setting
        } = await this.readControlSetting();
        const readDenyEntries = perms.deny.filter(entry => this.isPathEntry("Read", entry));
        const enforceBoundary = setting.boundary === "workspace" && perms.approvalMode !== "unrestricted";
        if (!enforceBoundary && readDenyEntries.length === 0) {
          return void 0;
        }
        const [resolvedWorkspaceRoots, resolvedAllowFolders] = enforceBoundary ? await Promise.all([this.resolveWorkspaceReadRoots(perms.userSandboxDataFolderName), this.resolvedReadAllowFolders(setting.allowPaths)]) : [[], []];
        const isDenied = path57 => readDenyEntries.some(entry => this.matchesPathEntry("Read", entry, path57));
        return async (requestedAbsolutePath, realAbsolutePath) => isDenied(requestedAbsolutePath) || isDenied(realAbsolutePath) || enforceBoundary && isReadOutsideBoundary({
          requestedAbsolutePath,
          realAbsolutePath,
          setting,
          resolvedWorkspaceRoots,
          resolvedAllowFolders
        });
      }
      async readControlSetting() {
        const [enabled, sandboxing, perms] = await Promise.all([this.teamSettingsService.isReadControlEnabled?.() ?? true, this.teamSettingsService.getSandboxingControls(), this.getPermissions()]);
        const setting = resolveReadControlSetting({
          enabled,
          admin: {
            boundary: sandboxing.readBoundary,
            allowPaths: sandboxing.readAllowlistPaths ?? [],
            allowUserOverride: sandboxing.allowUserOverrideReadAllowlist
          },
          local: {
            boundary: perms.readBoundary,
            allowPaths: readAllowEntryPatterns(perms.allow)
          }
        });
        return {
          perms,
          setting
        };
      }
      resolvedReadAllowFolders(allowPaths) {
        return canonicalReadRoots([...readAllowFolderEntries(allowPaths), ...getHardcodedAllowedReadPaths()]);
      }
      async resolveWorkspaceReadRoots(userSandboxDataFolderName) {
        const cursorDir = (0, import_node_path67.join)((0, import_node_os21.homedir)(), userSandboxDataFolderName !== void 0 && userSandboxDataFolderName.length > 0 ? userSandboxDataFolderName : ".cursor");
        const cursorReadRoots = [...this.rootDirectories.map(root => (0, import_node_path67.join)(cursorDir, "projects", slugifyPath(root))), ...CURSOR_SHARED_READ_SUBDIRS.map(subdir => (0, import_node_path67.join)(cursorDir, subdir))];
        const sandboxScratchRoots = this.rootDirectories.flatMap(root => getSandboxProjectDir(root) ?? []);
        return canonicalReadRoots([...this.rootDirectories, ...cursorReadRoots, ...sandboxScratchRoots]);
      }
      async shouldBlockReadInternal(filePath, {
        cursorIgnoreChecked = false
      }, isFileContentRead) {
        const absolutePath = resolvePath(filePath);
        const resolvedForIgnore = await resolvePathForIgnoreService(absolutePath);
        if (resolvedForIgnore === null) {
          return {
            type: "unsafeResolution",
            message: ignoreResolutionBlockMessage("Read", "path", absolutePath)
          };
        }
        if (await this.ignoreService.isRepoBlocked(resolvedForIgnore)) {
          return {
            type: "adminBlock",
            source: "Team repo blocklist"
          };
        }
        if (await this.isPathExplicitlyDenied("Read", absolutePath)) {
          return {
            type: "permissionsConfig"
          };
        }
        const isCursorInternalPath = isCursorProjectsPath2(resolvedForIgnore) || isCursorWorktreesPath(resolvedForIgnore);
        if (!isCursorInternalPath && !cursorIgnoreChecked && (await this.ignoreService.isCursorIgnored(resolvedForIgnore))) {
          return {
            type: "cursorIgnore"
          };
        }
        if (isFileContentRead) {
          const boundaryBlock = await this.shouldBlockReadForBoundary({
            realAbsolutePath: resolvedForIgnore,
            requestedAbsolutePath: absolutePath
          });
          if (boundaryBlock) {
            return boundaryBlock;
          }
        }
        return false;
      }
      async shouldBlockReadForBoundary({
        realAbsolutePath,
        requestedAbsolutePath
      }) {
        const {
          perms,
          setting
        } = await this.readControlSetting();
        if (setting.boundary !== "workspace" || perms.approvalMode === "unrestricted") {
          return false;
        }
        const [resolvedWorkspaceRoots, resolvedAllowFolders] = await Promise.all([this.resolveWorkspaceReadRoots(perms.userSandboxDataFolderName), this.resolvedReadAllowFolders(setting.allowPaths)]);
        if (!isReadOutsideBoundary({
          requestedAbsolutePath,
          realAbsolutePath,
          setting,
          resolvedWorkspaceRoots,
          resolvedAllowFolders
        })) {
          return false;
        }
        return {
          type: "needsApproval",
          approvalReason: setting.enforcedByAdmin ? ADMIN_READ_BOUNDARY_REASON : USER_READ_BOUNDARY_REASON,
          approvalDetails: {
            type: "fileRead",
            path: realAbsolutePath
          }
        };
      }
      async shouldBlockWrite(parentCtx, filePath, newContents) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource49(env_1, createSpan(parentCtx.withName("InteractivePermissionsService.shouldBlockWrite")), false);
          const ctx = span.ctx;
          const permPath = await resolvePermissionsPath(filePath);
          if (!isResolutionSafe(permPath.resolution)) {
            return {
              type: "unsafeResolution",
              message: resolutionBlockMessage(permPath.originalPath, permPath.resolution)
            };
          }
          const realAbsolutePath = permPath.resolvedPath;
          const resolvedForIgnore = unsafeMintResolvedIgnorePath(realAbsolutePath);
          if (await this.ignoreService.isRepoBlocked(resolvedForIgnore)) {
            return {
              type: "adminBlock",
              source: "Team repo blocklist"
            };
          }
          if (await this.isPathExplicitlyDenied("Write", realAbsolutePath)) {
            return {
              type: "permissionsConfig"
            };
          }
          const originalFileName = permPath.originalPath.split(import_node_path67.sep).pop()?.toLowerCase() ?? "";
          const resolvedFileName = realAbsolutePath.split(import_node_path67.sep).pop()?.toLowerCase() ?? "";
          if (originalFileName === ".cursorignore" || resolvedFileName === ".cursorignore") {
            return {
              type: "permissionsConfig"
            };
          }
          const isCursorProjects = isCursorProjectsPath2(resolvedForIgnore);
          const isCursorWorktrees = isCursorWorktreesPath(resolvedForIgnore);
          const isCursorIgnored = !isCursorProjects && !isCursorWorktrees && (await this.ignoreService.isCursorIgnored(resolvedForIgnore));
          if (isCursorProjects || isCursorWorktrees) {} else if (isCursorIgnored) {
            return {
              type: "cursorIgnore"
            };
          }
          if (await this.isPathExplicitlyAllowed("Write", realAbsolutePath)) {
            return false;
          }
          if (isDebugLogPath(realAbsolutePath)) {
            return false;
          }
          const perms = await this.getPermissions();
          if (perms.userConfiguredPolicy.type === "workspace_readonly") {
            return {
              type: "permissionsConfig",
              isReadonly: true
            };
          }
          const isAutoRun = perms.approvalMode === "unrestricted";
          if (isAutoRun) {
            return false;
          }
          for (const rootDir of this.rootDirectories) {
            const rootPermPath = await resolvePermissionsPath(rootDir);
            if (!isResolutionSafe(rootPermPath.resolution)) continue;
            const realRootDir = rootPermPath.resolvedPath;
            if (isPathInsideWorkspaceRoot(realAbsolutePath, realRootDir)) {
              const relativePathForCheck = (0, import_node_path67.relative)(realRootDir, realAbsolutePath);
              const pathComponentsForEarlyCheck = relativePathForCheck.split(import_node_path67.sep).map(c => process.platform === "win32" && c.includes(":") ? c.split(":")[0] : c);
              const earlyCursorFileBlockReason = await this.checkCursorFileProtection(pathComponentsForEarlyCheck);
              if (earlyCursorFileBlockReason) {
                return earlyCursorFileBlockReason;
              }
              break;
            }
          }
          const getIsNewFileAndDiffString = async () => {
            let isNewFile = false;
            let originalContents = "";
            try {
              originalContents = await readText(realAbsolutePath);
              isNewFile = false;
            } catch {
              isNewFile = true;
            }
            let diffString = "";
            if (isNewFile) {
              diffString = newContents;
            } else {
              const ensureNL = s3 => s3.endsWith("\n") ? s3 : `${s3}
`;
              const {
                hunks
              } = structuredPatch("a", "b", ensureNL(originalContents), ensureNL(newContents), "", "", {
                context: 2
              });
              diffString = hunks.map(h => h.lines.map(line => line.length > 0 ? `${line[0]} ${line.slice(1)}` : line).join("\n")).join("\n...\n");
            }
            return {
              isNewFile,
              diffString
            };
          };
          let isInWorkspace = false;
          let matchedRootDirectory;
          for (const rootDir of this.rootDirectories) {
            const rootPermPath = await resolvePermissionsPath(rootDir);
            if (!isResolutionSafe(rootPermPath.resolution)) continue;
            const realRootDirectory = rootPermPath.resolvedPath;
            if (isPathInsideWorkspaceRoot(realAbsolutePath, realRootDirectory)) {
              isInWorkspace = true;
              matchedRootDirectory = realRootDirectory;
              break;
            }
          }
          const cursorWorktreeRoot = !isInWorkspace ? getCursorWorktreeRoot(realAbsolutePath) : void 0;
          if (!isInWorkspace && cursorWorktreeRoot === void 0) {
            if (isAllowedTmpPath(realAbsolutePath)) {
              return false;
            }
            if (isCursorProjectsInternalPath(realAbsolutePath, ["assets", "agent-notes", "agent-tools", "swarm-agents"])) {
              return false;
            }
            const userCursorDir = `${(0, import_node_os21.homedir)()}${import_node_path67.sep}.cursor${import_node_path67.sep}`;
            if (realAbsolutePath.startsWith(userCursorDir)) {
              const cursorFileName = realAbsolutePath.split(import_node_path67.sep).pop()?.toLowerCase() ?? "";
              const hasAllowedExtension = cursorFileName.endsWith(".md") || cursorFileName.endsWith(".mdc") || cursorFileName === ".cursorrules";
              if (hasAllowedExtension) {
                return false;
              }
            }
            const {
              isNewFile,
              diffString
            } = await getIsNewFileAndDiffString();
            return {
              type: "needsApproval",
              approvalReason: "Out of workspace",
              approvalDetails: {
                type: "fileEdit",
                isNewFile,
                diffString,
                blockReason: "outOfWorkspace"
              }
            };
          }
          const pathRootForProtection = matchedRootDirectory ?? cursorWorktreeRoot;
          const pathForProtection = realAbsolutePath;
          const relativePath2 = (0, import_node_path67.relative)(pathRootForProtection, pathForProtection);
          let pathComponents = relativePath2.split(import_node_path67.sep);
          pathComponents = pathComponents.map(c => process.platform === "win32" && c.includes(":") ? c.split(":")[0] : c);
          if (process.platform === "win32" && pathComponents.some(segment => segment.includes("~"))) {
            const {
              isNewFile,
              diffString
            } = await getIsNewFileAndDiffString();
            return {
              type: "needsApproval",
              approvalReason: `Protected config file: ${pathComponents[pathComponents.length - 1] ?? ""}`,
              approvalDetails: {
                type: "fileEdit",
                isNewFile,
                diffString,
                blockReason: "protectedConfig"
              }
            };
          }
          if (await isHardcodedWriteProtected(realAbsolutePath, pathRootForProtection)) {
            const lastPathSegment = pathComponents[pathComponents.length - 1]?.toLowerCase() ?? "";
            const {
              isNewFile,
              diffString
            } = await getIsNewFileAndDiffString();
            return {
              type: "needsApproval",
              approvalReason: `Protected config file: ${lastPathSegment}`,
              approvalDetails: {
                type: "fileEdit",
                isNewFile,
                diffString,
                blockReason: "protectedConfig"
              }
            };
          }
          const cursorFileBlockReason = await this.checkCursorFileProtection(pathComponents);
          if (cursorFileBlockReason) {
            return cursorFileBlockReason;
          }
          if (perms.promptWorkspaceWrites === true) {
            const {
              isNewFile,
              diffString
            } = await getIsNewFileAndDiffString();
            return {
              type: "needsApproval",
              approvalReason: "Workspace write",
              approvalDetails: {
                type: "fileEdit",
                isNewFile,
                diffString,
                blockReason: "workspaceWrite"
              }
            };
          }
          return false;
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources49(env_1);
        }
      }
      async shouldEnforceShellInvariantBlocks(ctx, options2, requestedPolicy) {
        const denylistBlock = await this.getAdminCommandDenylistBlock(ctx, {
          command: options2.command,
          parsingResult: options2.parsingResult,
          toolCallId: options2.toolCallId
        });
        if (denylistBlock !== void 0) {
          return {
            kind: "block",
            reason: denylistBlock
          };
        }
        const resolvedWorkDir = await resolvePathForIgnoreService(options2.workingDirectory);
        if (resolvedWorkDir === null) {
          if (options2.skipUnsafeWorkingDirectoryBlock !== true) {
            return {
              kind: "block",
              reason: {
                type: "unsafeResolution",
                message: ignoreResolutionBlockMessage("Command", "working directory", options2.workingDirectory)
              }
            };
          }
        } else if (await this.ignoreService.isRepoBlocked(resolvedWorkDir)) {
          return {
            kind: "block",
            reason: {
              type: "adminBlock",
              source: "Team repo blocklist"
            }
          };
        }
        const perms = await this.getPermissions();
        const userConfiguredPolicy = perms.userConfiguredPolicy;
        const effectiveRequestedPolicy = requestedPolicy ?? userConfiguredPolicy;
        if (userConfiguredPolicy.type === "workspace_readonly" && effectiveRequestedPolicy.type !== "workspace_readonly") {
          return {
            kind: "block",
            reason: {
              type: "permissionsConfig",
              isReadonly: true
            }
          };
        }
        return {
          kind: "allow"
        };
      }