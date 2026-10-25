var init_catalog_root_mcp_lease = __esm({
  "src/catalog-root-mcp-lease.ts"() {
    "use strict";

    CatalogRootMcpLease = class {
      constructor(createLease, initial, initialRoots, options2) {
        this.createLease = createLease;
        this.pendingRoots = [];
        this.disposed = false;
        this.started = false;
        this.listeners = new Set();
        this.inner = initial;
        this.roots = uniqueNonEmpty(initialRoots);
        this.allowCreate = options2?.deferCreate !== true;
        this.started = options2?.deferCreate !== true;
      }
      async start(next = [], options2) {
        this.allowCreate = true;
        const queued = this.pendingRoots;
        this.pendingRoots = [];
        await this.replaceRoots(uniqueNonEmpty([...this.roots, ...queued, ...next]), options2);
      }
      async ensureRoots(next) {
        await this.enqueue(async () => {
          if (this.disposed) {
            return;
          }
          const merged = uniqueNonEmpty([...this.roots, ...this.pendingRoots, ...next]);
          if (!this.allowCreate) {
            this.pendingRoots = merged;
            return;
          }
          await this.replaceInner(merged);
        });
      }
      async setRoots(next) {
        await this.replaceRoots(uniqueNonEmpty(next));
      }
      async rebuild() {
        let failure2;
        await this.enqueue(async () => {
          if (this.disposed || !this.allowCreate || !this.started) {
            return;
          }
          const previous = this.inner;
          let created;
          try {
            created = await this.createLease(this.roots);
          } catch (error3) {
            failure2 = {
              error: error3
            };
            this.inner = createNoopHeadlessMcpLease();
            this.attachInnerChange();
            await previous.dispose();
            this.fireDidChange();
            return;
          }
          if (this.disposed) {
            await created.dispose();
            return;
          }
          this.inner = created;
          this.attachInnerChange();
          await previous.dispose();
          this.fireDidChange();
        });
        if (failure2 !== void 0) {
          throw failure2.error;
        }
      }
      async getTools(ctx) {
        await this.awaitRefresh();
        return this.inner.getTools(ctx);
      }
      async getToolSet(ctx) {
        await this.awaitRefresh();
        return this.inner.getToolSet(ctx);
      }
      async getClients(ctx) {
        await this.awaitRefresh();
        return this.inner.getClients(ctx);
      }
      async getClient(ctx, name17) {
        await this.awaitRefresh();
        return this.inner.getClient(ctx, name17);
      }
      async getInstructions(ctx) {
        await this.awaitRefresh();
        return this.inner.getInstructions(ctx);
      }
      async getToolsForServers(ctx, serverIdentifiers) {
        await this.awaitRefresh();
        return this.inner.getToolsForServers(ctx, serverIdentifiers);
      }
      onDidChange(listener) {
        this.listeners.add(listener);
        if (this.innerChangeDisposable === void 0) {
          this.attachInnerChange();
        }
        return {
          dispose: () => {
            this.listeners.delete(listener);
          }
        };
      }
      async dispose() {
        if (this.disposed) {
          return;
        }
        this.disposed = true;
        this.innerChangeDisposable?.dispose();
        this.innerChangeDisposable = void 0;
        this.listeners.clear();
        if (this.refresh !== void 0) {
          const settled = await Promise.allSettled([this.refresh]);
          const outcome = settled[0];
          if (outcome?.status === "rejected") {
            void outcome.reason;
          }
        }
        await this.inner.dispose();
      }
      async replaceRoots(next, options2) {
        await this.enqueue(async () => {
          if (this.disposed) {
            return;
          }
          if (!this.allowCreate) {
            this.pendingRoots = next;
            return;
          }
          await this.replaceInner(next, options2);
        });
      }
      async replaceInner(next, options2) {
        if (this.started && sameRoots(next, this.roots) && options2?.force !== true) {
          return;
        }
        try {
          const created = await this.createLease(next);
          if (this.disposed) {
            await created.dispose();
            return;
          }
          const previous = this.inner;
          this.inner = created;
          this.roots = next;
          this.pendingRoots = [];
          this.started = true;
          this.attachInnerChange();
          await previous.dispose();
          this.fireDidChange();
        } catch (error3) {
          this.pendingRoots = uniqueNonEmpty([...this.pendingRoots, ...next]);
          void (error3 instanceof Error ? error3.message : error3);
        }
      }
      attachInnerChange() {
        this.innerChangeDisposable?.dispose();
        this.innerChangeDisposable = this.inner.onDidChange(() => {
          this.fireDidChange();
        });
      }
      fireDidChange() {
        for (const listener of this.listeners) {
          listener();
        }
      }
      async enqueue(run) {
        this.refresh = (this.refresh ?? Promise.resolve()).then(run, run);
        await this.refresh;
      }
      async awaitRefresh() {
        if (this.refresh !== void 0) {
          await this.refresh;
        }
      }
    };
  }
});
function slugifyWorkspacePath(path57) {
  return path57.replace(/[^a-zA-Z0-9]/g, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
}
function projectDirSlugForResolvedPath(resolvedPath) {
  const slug = slugifyWorkspacePath(resolvedPath);
  if (slug.length === 0) {
    return pathHash(resolvedPath, EMPTY_SLUG_HASH_LENGTH);
  }
  if (slug.length <= MAX_SLUG_LENGTH) {
    return slug;
  }
  const tail = slug.slice(-(MAX_SLUG_LENGTH - LONG_SLUG_HASH_LENGTH - 1)).replace(/^-+/, "");
  return `${tail}-${pathHash(resolvedPath, LONG_SLUG_HASH_LENGTH)}`;
}
function pathHash(resolvedPath, length) {
  return (0, import_node_crypto56.createHash)("sha256").update(resolvedPath).digest("hex").substring(0, length);
}
function projectDirSlug(workspacePath) {
  return projectDirSlugForResolvedPath((0, import_node_path100.resolve)(workspacePath));
}
function defaultDaemonProjectDir(options2) {
  return (0, import_node_path100.join)(options2.agentsDir, PROJECTS_SUBDIR, projectDirSlug(options2.workspacePath));
}
function unrootedDaemonProjectDir(options2) {
  return (0, import_node_path100.join)(options2.agentsDir, PROJECTS_SUBDIR, `unrooted-${options2.sessionId}`);
}
function rejectProjectDirInWorkspace(workspacePaths, projectDir) {
  const resolvedProject = (0, import_node_path100.resolve)(projectDir);
  for (const workspacePath of workspacePaths) {
    if ((0, import_node_path100.resolve)(workspacePath) === resolvedProject) {
      throw new AgentHostInvalidWorkspaceError("projectDir must not be a workspace root; pass a scratch directory");
    }
  }
}
var import_node_crypto56, import_node_path100, PROJECTS_SUBDIR, EMPTY_SLUG_HASH_LENGTH, MAX_SLUG_LENGTH, LONG_SLUG_HASH_LENGTH;
var init_project_dir = __esm({
  "src/project-dir.ts"() {
    "use strict";

    import_node_crypto56 = require("node:crypto");
    import_node_path100 = require("node:path");
    init_runtime();
    PROJECTS_SUBDIR = "projects";
    EMPTY_SLUG_HASH_LENGTH = 7;
    MAX_SLUG_LENGTH = 255;
    LONG_SLUG_HASH_LENGTH = 16;
  }
});
function execRootFromParent(parent) {
  const root = parent?.rootSessionId?.trim() || parent?.parentSessionId?.trim() || "";
  return root.length > 0 ? root : void 0;
}
function resolveSessionExecConfig(options2) {
  const workspace = resolveSessionWorkspace(options2.sessionOptions);
  const isGlassRoot = workspace.workspacePaths.length === 0;
  const rooted = isGlassRoot ? {
    ...workspace,
    projectDir: (0, import_node_path101.resolve)(unrootedDaemonProjectDir({
      agentsDir: options2.agentsDir,
      sessionId: options2.sessionId
    }))
  } : rootWorkspace(workspace, {
    agentsDir: options2.agentsDir,
    projectDirOverride: options2.projectDirOverride
  });
  const maxRunning = options2.sessionOptions?.localSubagentLimits?.maxRunning;
  const hostedMcpLocalGrantIdentifiers = normalizeHostedMcpLocalGrantIdentifiers(options2.sessionOptions?.hostedMcpLocalGrantIdentifiers);
  return {
    ...rooted,
    ...(isGlassRoot ? {
      isGlassRoot: true
    } : {}),
    ...(options2.sessionOptions?.interactionPolicy === void 0 ? {} : {
      interactionPolicy: options2.sessionOptions.interactionPolicy
    }),
    ...(maxRunning === void 0 ? {} : {
      localSubagentLimitsMaxRunning: maxRunning
    }),
    ...(options2.sessionOptions?.hostedMcpRoutingEnabled === true ? {
      hostedMcpRoutingEnabled: true
    } : {}),
    ...(hostedMcpLocalGrantIdentifiers.length === 0 ? {} : {
      hostedMcpLocalGrantIdentifiers
    })
  };
}
function rootWorkspace(workspace, options2) {
  const projectDir = (0, import_node_path101.resolve)(options2.projectDirOverride ?? defaultDaemonProjectDir({
    agentsDir: options2.agentsDir,
    workspacePath: workspace.workspacePaths[0]
  }));
  rejectProjectDirInWorkspace(workspace.workspacePaths, projectDir);
  return {
    workspacePaths: [...workspace.workspacePaths],
    ...(workspace.worktreeMainPath === void 0 ? {} : {
      worktreeMainPath: workspace.worktreeMainPath
    }),
    projectDir
  };
}
function normalizeHostedMcpLocalGrantIdentifiers(identifiers) {
  return uniqueNonEmpty((identifiers ?? []).map(value => value.trim()));
}
function hostedMcpSessionOptionsFromExecConfig(config2) {
  return {
    ...(config2.hostedMcpRoutingEnabled === true ? {
      hostedMcpRoutingEnabled: true
    } : {}),
    ...(config2.hostedMcpLocalGrantIdentifiers === void 0 || config2.hostedMcpLocalGrantIdentifiers.length === 0 ? {} : {
      hostedMcpLocalGrantIdentifiers: [...config2.hostedMcpLocalGrantIdentifiers]
    })
  };
}
function resolveSessionWorkspace(sessionOptions) {
  return normalizeWorkspace(sessionOptions ?? {}, {
    field: "session_options",
    allowEmpty: sessionOptions?.isGlassRoot === true
  });
}
function replayPersistedCreateRequest(request3, config2) {
  const owner = config2.owningClientInstanceId?.trim() || request3.owningClientInstanceId?.trim() || void 0;
  let glassRoot;
  if (config2.isGlassRoot === true) {
    glassRoot = true;
  } else if (config2.workspacePaths.length > 0) {
    glassRoot = false;
  }
  return {
    ...request3,
    ...(owner === void 0 ? {} : {
      owningClientInstanceId: owner
    }),
    sessionOptions: {
      ...request3.sessionOptions,
      workspacePaths: [...config2.workspacePaths],
      ...(config2.worktreeMainPath === void 0 ? {} : {
        worktreeMainPath: config2.worktreeMainPath
      }),
      ...(glassRoot === void 0 ? {} : {
        isGlassRoot: glassRoot
      }),
      ...(config2.interactionPolicy === void 0 ? {} : {
        interactionPolicy: config2.interactionPolicy
      }),
      ...(config2.localSubagentLimitsMaxRunning === void 0 ? {} : {
        localSubagentLimits: {
          maxRunning: config2.localSubagentLimitsMaxRunning
        }
      }),
      ...hostedMcpSessionOptionsFromExecConfig(config2)
    }
  };
}
function cloneInheritedExecConfig(args) {
  const isGlassRoot = args.source.isGlassRoot === true;
  return {
    workspacePaths: [...args.source.workspacePaths],
    ...(args.source.worktreeMainPath === void 0 ? {} : {
      worktreeMainPath: args.source.worktreeMainPath
    }),
    projectDir: isGlassRoot ? unrootedDaemonProjectDir({
      agentsDir: args.agentsDir,
      sessionId: args.destinationSessionId
    }) : args.source.projectDir,
    ...(args.source.owningClientInstanceId === void 0 ? {} : {
      owningClientInstanceId: args.source.owningClientInstanceId
    }),
    ...(isGlassRoot ? {
      isGlassRoot: true
    } : {}),
    ...(args.source.interactionPolicy === void 0 ? {} : {
      interactionPolicy: args.source.interactionPolicy
    }),
    ...(args.source.localSubagentLimitsMaxRunning === void 0 ? {} : {
      localSubagentLimitsMaxRunning: args.source.localSubagentLimitsMaxRunning
    }),
    ...hostedMcpSessionOptionsFromExecConfig(args.source)
  };
}
var import_node_path101, SessionExecRegistry;
var init_session_exec_config = __esm({
  "src/session-exec-config.ts"() {
    "use strict";

    import_node_path101 = require("node:path");
    init_runtime();
    init_catalog_root_mcp_lease();
    init_project_dir();
    SessionExecRegistry = class {
      constructor(options2) {
        this.bySessionId = new Map();
        this.stageGenerationBySessionId = new Map();
        this.execRootBySessionId = new Map();
        this.nextStageGeneration = 1;
        this.agentsDir = options2.agentsDir;
        this.projectDirOverride = options2.projectDirOverride === void 0 ? void 0 : (0, import_node_path101.resolve)(options2.projectDirOverride);
        this.records = options2.records;
      }
      registerForCreateSession(request3, options2) {
        const persisted = this.records?.readSessionExecConfigLenient(request3.sessionId);
        if (persisted !== void 0) {
          const parent2 = options2?.parent ?? persisted.parent;
          this.remember(request3.sessionId, {
            ...persisted,
            ...(parent2 === void 0 ? {} : {
              parent: parent2
            })
          }, options2?.persist !== false);
          return;
        }
        const config2 = resolveSessionExecConfig({
          sessionId: request3.sessionId,
          sessionOptions: request3.sessionOptions,
          agentsDir: this.agentsDir,
          projectDirOverride: this.projectDirOverride
        });
        const requestOwner = request3.owningClientInstanceId?.trim() || request3.clientInstanceId?.trim() || void 0;
        const parent = options2?.parent;
        this.remember(request3.sessionId, {
          ...config2,
          ...(requestOwner !== void 0 ? {
            owningClientInstanceId: requestOwner
          } : {}),
          ...(parent === void 0 ? {} : {
            parent
          })
        }, options2?.persist !== false);
      }
      rememberExecRoot(args) {
        const sessionId = args.sessionId.trim();
        const root = args.execRootSessionId.trim();
        if (sessionId.length === 0 || root.length === 0) {
          return;
        }
        this.execRootBySessionId.set(sessionId, root);
      }
      resolveExecRoot(sessionId) {
        const mapped = this.execRootBySessionId.get(sessionId);
        if (mapped !== void 0) {
          return mapped;
        }
        const config2 = this.bySessionId.get(sessionId) ?? this.records?.readSessionExecConfig(sessionId);
        const root = execRootFromParent(config2?.parent);
        if (root === void 0) {
          return sessionId;
        }
        this.rememberExecRoot({
          sessionId,
          execRootSessionId: root
        });
        return root;
      }
      forget(sessionId) {
        this.bySessionId.delete(sessionId);
        this.stageGenerationBySessionId.delete(sessionId);
        this.execRootBySessionId.delete(sessionId);
      }
      readPersistedExecConfig(sessionId) {
        return this.records?.readSessionExecConfig(sessionId);
      }
      readPersistedExecConfigLenient(sessionId) {
        return this.records?.readSessionExecConfigLenient(sessionId);
      }
      stageForCreateSession(request3) {
        this.registerForCreateSession(request3, {
          persist: false
        });
        return this.markStage(request3.sessionId);
      }
      stageFromPersistence(sessionId) {
        this.ensureRegisteredFromPersistence(sessionId);
        return this.markStage(sessionId);
      }
      ownsStagedCreate(sessionId, generation) {
        return this.stageGenerationBySessionId.get(sessionId) === generation;
      }
      persistIfOwned(sessionId, generation) {
        if (!this.ownsStagedCreate(sessionId, generation)) {
          return false;
        }
        this.persist(sessionId);
        return true;
      }
      rollbackPersistedCreate(sessionId, persistedBefore, generation) {
        if (!this.ownsStagedCreate(sessionId, generation)) {
          return;
        }
        const staged = this.bySessionId.get(sessionId);
        try {
          if (staged !== void 0) {
            this.records?.restoreSessionExecConfigIfCurrent({
              sessionId,
              expected: staged,
              ...(persistedBefore === void 0 ? {} : {
                replacement: persistedBefore
              })
            });
          }
        } finally {
          this.dropStagedCreate(sessionId);
        }
      }
      claimStagedCreate(sessionId) {
        return this.markStage(sessionId);
      }
      abandonStagedCreate(sessionId, persistedBefore, generation) {
        if (generation !== void 0 && !this.ownsStagedCreate(sessionId, generation)) {
          return;
        }
        this.dropStagedCreate(sessionId);
        if (persistedBefore === void 0) {
          return;
        }
        const records2 = this.records;
        if (records2 === void 0) {
          return;
        }
        if (records2.readSessionExecConfig(sessionId) === void 0) {
          return;
        }
        records2.writeSessionExecConfig(sessionId, persistedBefore);
      }
      markStage(sessionId) {
        const generation = this.nextStageGeneration;
        this.nextStageGeneration += 1;
        this.stageGenerationBySessionId.set(sessionId, generation);
        return generation;
      }
      dropStagedCreate(sessionId) {
        this.bySessionId.delete(sessionId);
        this.stageGenerationBySessionId.delete(sessionId);
        this.execRootBySessionId.delete(sessionId);
      }
      hasExecConfig(sessionId) {
        return this.bySessionId.has(sessionId) || this.hasPersistedExecConfig(sessionId);
      }
      hasPersistedExecConfig(sessionId) {
        return this.readPersistedExecConfigLenient(sessionId) !== void 0;
      }
      peekExecConfig(sessionId) {
        return this.bySessionId.get(sessionId);
      }
      peekOrPersistedExecConfig(sessionId) {
        return this.peekExecConfig(sessionId) ?? this.readPersistedExecConfigLenient(sessionId);
      }
      collectWorkspacePaths() {
        const roots = [];
        const seenSessionIds = new Set();
        for (const [sessionId, config2] of this.bySessionId) {
          seenSessionIds.add(sessionId);
          for (const path57 of config2.workspacePaths) {
            roots.push(path57);
          }
        }
        const records2 = this.records;
        if (records2 === void 0) {
          return uniqueNonEmpty(roots);
        }
        let sessionIds = [];
        try {
          sessionIds = records2.listSessionExecConfigSessionIds();
        } catch (error3) {
          void (error3 instanceof Error ? error3.name : "non-error");
          return uniqueNonEmpty(roots);
        }
        for (const sessionId of sessionIds) {
          if (seenSessionIds.has(sessionId) || !records2.hasSession(sessionId)) {
            continue;
          }
          for (const path57 of this.readPersistedExecConfigLenient(sessionId)?.workspacePaths ?? []) {
            roots.push(path57);
          }
        }
        return uniqueNonEmpty(roots);
      }
      listKnownExecConfigs() {
        const known = [];
        const seen = new Set();
        for (const [sessionId, config2] of this.bySessionId) {
          seen.add(sessionId);
          known.push({
            sessionId,
            config: config2
          });
        }
        const records2 = this.records;
        if (records2 === void 0) {
          return known;
        }
        let sessionIds = [];
        try {
          sessionIds = records2.listSessionExecConfigSessionIds();
        } catch (error3) {
          void (error3 instanceof Error ? error3.name : "non-error");
          return known;
        }
        for (const sessionId of sessionIds) {
          if (seen.has(sessionId) || !records2.hasSession(sessionId)) {
            continue;
          }
          const config2 = this.readPersistedExecConfigLenient(sessionId);
          if (config2 !== void 0) {
            known.push({
              sessionId,
              config: config2
            });
          }
        }
        return known;
      }
      listDescendantSessionIds(rootSessionId, options2) {
        const childrenByParent = new Map();
        const consider = (sessionId, exec2) => {
          const parentId = exec2?.parent?.parentSessionId;
          if (parentId === void 0 || parentId.length === 0) {
            return;
          }
          const siblings = childrenByParent.get(parentId) ?? [];
          siblings.push(sessionId);
          childrenByParent.set(parentId, siblings);
        };
        const seen = new Set();
        for (const [sessionId, config2] of this.bySessionId) {
          seen.add(sessionId);
          consider(sessionId, config2);
        }
        const records2 = options2?.inMemoryOnly === true ? void 0 : this.records;
        if (records2 !== void 0) {
          let persistedIds = [];
          try {
            persistedIds = records2.listSessionExecConfigSessionIds();
          } catch (error3) {
            void (error3 instanceof Error ? error3.name : "non-error");
          }
          for (const sessionId of persistedIds) {
            if (seen.has(sessionId)) {
              continue;
            }
            consider(sessionId, this.readPersistedExecConfigLenient(sessionId));
          }
        }
        const descendants = [];
        const visited = new Set([rootSessionId]);
        const walk2 = sessionId => {
          for (const childId of [...(childrenByParent.get(sessionId) ?? []), ...(records2?.listSubagentChildSessionIds(sessionId) ?? [])]) {
            if (visited.has(childId)) {
              continue;
            }
            visited.add(childId);
            descendants.push(childId);
            walk2(childId);
          }
        };
        walk2(rootSessionId);
        return descendants;
      }
      persist(sessionId) {
        const config2 = this.bySessionId.get(sessionId);
        if (config2 === void 0) {
          return;
        }
        this.records?.writeSessionExecConfigUnlessDeleting(sessionId, config2);
      }
      stampParent(sessionId, parent) {
        const existing = this.bySessionId.get(sessionId) ?? this.records?.readSessionExecConfig(sessionId);
        if (existing === void 0) {
          return;
        }
        if (existing.parent?.parentSessionId === parent.parentSessionId && existing.parent.parentToolCallId === parent.parentToolCallId && existing.parent.rootSessionId === parent.rootSessionId) {
          return;
        }
        this.remember(sessionId, {
          ...existing,
          parent
        }, true);
      }
      inheritOwnerFromSession(args) {
        this.rememberExecRoot({
          sessionId: args.destinationSessionId,
          execRootSessionId: this.resolveExecRoot(args.sourceSessionId)
        });
        const destination = this.bySessionId.get(args.destinationSessionId);
        if (destination === void 0) {
          return;
        }
        const source = this.bySessionId.get(args.sourceSessionId) ?? this.records?.readSessionExecConfig(args.sourceSessionId);
        const owner = source?.owningClientInstanceId;
        if (owner === void 0 || destination.owningClientInstanceId !== void 0) {
          return;
        }
        this.remember(args.destinationSessionId, {
          ...destination,
          owningClientInstanceId: owner
        }, false);
      }
      resolveForExec(args) {
        const direct = this.bySessionId.get(args.sessionId);
        if (direct !== void 0) {
          return direct;
        }
        const parentSessionId = args.parentSessionId?.trim();
        if (parentSessionId !== void 0 && parentSessionId.length > 0 && this.hasExecConfig(parentSessionId)) {
          this.inheritFromSession({
            destinationSessionId: args.sessionId,
            sourceSessionId: parentSessionId
          });
          const inherited = this.bySessionId.get(args.sessionId);
          if (inherited !== void 0) {
            return inherited;
          }
        }
        return this.ensureRegisteredFromPersistence(args.sessionId);
      }
      isRegistered(sessionId) {
        return this.bySessionId.has(sessionId);
      }
      inheritFromSession(args) {
        const destination = this.bySessionId.get(args.destinationSessionId);
        if (destination !== void 0) {
          if (args.parent !== void 0) {
            this.remember(args.destinationSessionId, {
              ...destination,
              parent: args.parent
            }, args.persist !== false);
          } else if (args.persist !== false) {
            this.persist(args.destinationSessionId);
          }
        } else {
          const inherited = this.readPersistedExecConfigLenient(args.destinationSessionId) ?? cloneInheritedExecConfig({
            source: this.requireInheritSource(args.sourceSessionId),
            destinationSessionId: args.destinationSessionId,
            agentsDir: this.agentsDir
          });
          this.remember(args.destinationSessionId, args.parent === void 0 ? inherited : {
            ...inherited,
            parent: args.parent
          }, args.persist !== false);
        }
        if (args.parent !== void 0 && args.persist !== false) {
          this.records?.writeSubagentChildSessionId({
            parentSessionId: args.parent.parentSessionId,
            parentToolCallId: args.parent.parentToolCallId,
            childSessionId: args.destinationSessionId
          });
        }
      }
      registerFork(args) {
        const inherited = cloneInheritedExecConfig({
          source: this.requireInheritSource(args.sourceSessionId),
          destinationSessionId: args.destinationSessionId,
          agentsDir: this.agentsDir
        });
        if (args.workspace === void 0) {
          this.remember(args.destinationSessionId, inherited);
          return;
        }
        const {
          worktreeMainPath: _worktreeMainPath,
          isGlassRoot: _isGlassRoot,
          ...rest
        } = inherited;
        this.remember(args.destinationSessionId, {
          ...rest,
          ...rootWorkspace(args.workspace, {
            agentsDir: this.agentsDir,
            projectDirOverride: this.projectDirOverride
          })
        });
      }
      requireInheritSource(sourceSessionId) {
        const source = this.bySessionId.get(sourceSessionId) ?? this.records?.readSessionExecConfig(sourceSessionId);
        if (source === void 0) {
          throw new Error(`session ${sourceSessionId} has no exec config to inherit on fork`);
        }
        return source;
      }
      ensureRegisteredFromPersistence(sessionId) {
        const existing = this.bySessionId.get(sessionId);
        if (existing !== void 0) {
          return existing;
        }
        const persisted = this.records?.readSessionExecConfig(sessionId);
        if (persisted === void 0) {
          throw new Error(`session ${sessionId} has no workspace paths; supply session_options.workspace_paths on CreateSession`);
        }
        if (persisted.workspacePaths.length === 0 && persisted.isGlassRoot !== true) {
          throw new Error(`session ${sessionId} has empty workspace paths; recreate with is_glass_root or non-empty workspace_paths`);
        }
        this.bySessionId.set(sessionId, persisted);
        this.bindExecRootFromConfig(sessionId, persisted);
        return persisted;
      }
      remember(sessionId, config2, persist = true) {
        this.bySessionId.set(sessionId, config2);
        this.bindExecRootFromConfig(sessionId, config2);
        if (persist) {
          this.records?.writeSessionExecConfigUnlessDeleting(sessionId, config2);
        }
      }
      bindExecRootFromConfig(sessionId, config2) {
        const root = execRootFromParent(config2.parent);
        if (root !== void 0) {
          this.rememberExecRoot({
            sessionId,
            execRootSessionId: root
          });
          return;
        }
        if (this.execRootBySessionId.has(sessionId)) {
          return;
        }
        this.rememberExecRoot({
          sessionId,
          execRootSessionId: sessionId
        });
      }
    };
  }
});
function toCreateSessionRequest(req) {
  const sessionOptions = req.sessionOptions;
  const {
    workspacePaths
  } = resolveSessionWorkspace(sessionOptions);
  const clientInstanceId = req.clientInstanceId?.trim() ?? "";
  if (workspacePaths.length === 0 && clientInstanceId.length === 0) {
    throw new ConnectError("Glass CreateSession requires client_instance_id", Code.InvalidArgument);
  }
  return {
    sessionId: req.sessionId,
    initialHistory: req.initialHistory,
    sessionOptions,
    clientInstanceId: req.clientInstanceId,
    ...(clientInstanceId.length > 0 ? {
      owningClientInstanceId: clientInstanceId
    } : {})
  };
}
function toForkSessionRequest(req) {
  return {
    sessionId: req.sessionId,
    throughTurnId: req.throughTurnId,
    ...(req.workspace === void 0 ? {} : {
      workspace: req.workspace
    })
  };
}
function toListSessionsRequest(req) {
  const workspacePathsFilter = requireWorkspacePathsFilter(req.workspacePathsFilter);
  const ownerClientInstanceId = req.ownerClientInstanceId?.trim() || void 0;
  return {
    includeChildren: req.includeChildren,
    parentSessionId: req.parentSessionId,
    limit: req.limit,
    workspacePathsFilter,
    matchAnyWorkspaceRoot: req.matchAnyWorkspaceRoot,
    ...(ownerClientInstanceId === void 0 ? {} : {
      ownerClientInstanceId
    }),
    includeOwnerUnrootedSessions: req.includeOwnerUnrootedSessions
  };
}
function toListWorkspacesRequest(_req) {
  return {};
}
function toWatchSessionsRequest(req) {
  const workspacePathsFilter = requireWorkspacePathsFilter(req.workspacePathsFilter);
  const ownerClientInstanceId = req.ownerClientInstanceId?.trim() || void 0;
  return {
    workspacePathsFilter,
    matchAnyWorkspaceRoot: req.matchAnyWorkspaceRoot,
    ...(ownerClientInstanceId === void 0 ? {} : {
      ownerClientInstanceId
    }),
    includeOwnerUnrootedSessions: req.includeOwnerUnrootedSessions
  };
}
function toHasSessionRequest(req) {
  return {
    sessionId: req.sessionId
  };
}
function requireWorkspacePathsFilter(filter3) {
  const normalized = [];
  for (const path57 of filter3 ?? []) {
    if (path57.length === 0) {
      continue;
    }
    if (!normalized.includes(path57)) {
      normalized.push(path57);
    }
  }
  if (normalized.length === 0) {
    throw new ConnectError("workspace_paths_filter must be non-empty", Code.InvalidArgument);
  }
  return normalized;
}
function toSendMessageRequest(req) {
  return {
    sessionId: req.sessionId,
    text: req.text,
    messageId: req.messageId,
    modelId: req.modelId,
    modelDetails: req.modelDetails,
    requestedModel: req.requestedModel,
    turnOptions: req.turnOptions,
    clientInstanceId: req.clientInstanceId
  };
}
function toSendActionRequest(req) {
  if (req.action === void 0) {
    throw new ConnectError("action is required", Code.InvalidArgument);
  }
  return {
    sessionId: req.sessionId,
    action: req.action,
    modelId: req.modelId,
    modelDetails: req.modelDetails,
    requestedModel: req.requestedModel,
    turnOptions: req.turnOptions,
    baseHistory: req.baseHistory,
    delivery: req.delivery,
    replaceQueuedTurnId: req.replaceQueuedTurnId,
    requestContextDecoration: req.requestContextDecoration,
    clientInstanceId: req.clientInstanceId
  };
}
function toDeleteSessionRequest(req) {
  return {
    sessionId: req.sessionId
  };
}
function toInterruptTurnRequest(req) {
  return {
    sessionId: req.sessionId,
    turnId: req.turnId,
    reason: req.reason,
    sessionTree: req.sessionTree,
    initiatedBy: req.initiatedBy
  };
}
function toCancelQueuedTurnRequest(req) {
  return {
    sessionId: req.sessionId,
    turnId: req.turnId,
    reason: req.reason,
    initiatedBy: req.initiatedBy
  };
}
function toRespondToInteractionRequest(req) {
  const {
    sessionId,
    interactionId,
    answer
  } = req;
  if (answer.case === void 0) {
    throw new ConnectError("answer is required", Code.InvalidArgument);
  }
  return {
    sessionId,
    interactionId,
    answer
  };
}
function toWatchInteractionsRequest(req) {
  return {
    sessionId: req.sessionId
  };
}
function toWatchBackgroundWorkRequest(req) {
  return {
    sessionId: req.sessionId,
    kind: req.kind,
    state: req.state,
    ownerId: req.ownerId
  };
}
function toWatchTurnLifecycleRequest(req) {
  return {
    sessionId: req.sessionId
  };
}
function toWatchTurnsRequest(req) {
  const clientInstanceId = req.clientInstanceId.trim();
  if (clientInstanceId.length === 0) {
    throw new ConnectError("client_instance_id is required", Code.InvalidArgument);
  }
  return {
    clientInstanceId
  };
}
function toAbortBackgroundWorkRequest(req) {
  return {
    sessionId: req.sessionId,
    workId: req.workId
  };
}
function toAbortAllBackgroundWorkRequest(req) {
  return {
    sessionId: req.sessionId,
    kind: req.kind,
    state: req.state,
    ownerId: req.ownerId
  };
}
function toAttachSessionRequest(req) {
  return {
    sessionId: req.sessionId,
    lastEventId: req.lastEventId,
    backgroundTaskCompletionsOnly: req.backgroundTaskCompletionsOnly,
    clientInstanceId: req.clientInstanceId,
    turnId: req.turnId
  };
}
function toGetSessionBlobsRequest(req) {
  return {
    sessionId: req.sessionId,
    blobIds: req.blobIds,
    maxResponseBytes: req.maxResponseBytes
  };
}
function toReadFileRequest(req) {
  return {
    path: req.path,
    readOffset: req.readOffset,
    readLimit: req.readLimit,
    ...(req.cachedMtimeMs === void 0 ? {} : {
      cachedMtimeMs: req.cachedMtimeMs
    })
  };
}
function toWatchShellOutputRequest(req) {
  return {
    sessionId: req.sessionId,
    shellId: req.shellId,
    ...(req.includeSnapshot === void 0 ? {} : {
      includeSnapshot: req.includeSnapshot
    }),
    ...(req.fromOutputOffset === void 0 ? {} : {
      fromOutputOffset: req.fromOutputOffset
    })
  };
}
function toWriteShellInputRequest(req) {
  return {
    sessionId: req.sessionId,
    shellId: req.shellId,
    data: req.data
  };
}
var init_map_request = __esm({
  "src/map-request.ts"() {
    "use strict";

    init_esm3();
    init_session_exec_config();
  }
});
function toCreateSessionResponse() {
  return new CreateAgentHostSessionResponse();
}
function toForkSessionResponse(res) {
  return new ForkAgentHostSessionResponse({
    sessionId: res.sessionId
  });
}
function toListSessionsResponse(res) {
  return new ListAgentHostSessionsResponse({
    sessions: res.sessions.map(toProtoSession)
  });
}
function toListWorkspacesResponse(res) {
  return new ListAgentHostWorkspacesResponse({
    workspaces: res.workspaces.map(toProtoWorkspace)
  });
}
function toProtoWorkspace(workspace) {
  return new AgentHostWorkspace({
    workspacePaths: [...workspace.workspacePaths],
    ...(workspace.worktreeMainPath === void 0 ? {} : {
      worktreeMainPath: workspace.worktreeMainPath
    }),
    ...(workspace.displayPath === void 0 ? {} : {
      displayPath: workspace.displayPath
    })
  });
}
function toSendMessageResponse(res) {
  return new SendAgentHostMessageResponse({
    turnId: res.turnId,
    deliveredAs: res.deliveredAs
  });
}
function toSendActionResponse(res) {
  return new SendAgentHostActionResponse({
    turnId: res.turnId,
    deliveredAs: res.deliveredAs
  });
}
function toDeleteSessionResponse() {
  return new DeleteAgentHostSessionResponse();
}
function toInterruptTurnResponse(res) {
  return new InterruptAgentHostTurnResponse({
    interrupted: res.interrupted
  });
}
function toCancelQueuedTurnResponse(res) {
  return new CancelQueuedAgentHostTurnResponse({
    cancelled: res.cancelled
  });
}
function toRespondToInteractionResponse(res) {
  return new RespondToAgentHostInteractionResponse({
    status: res.status
  });
}
function toAbortBackgroundWorkResponse(res) {
  return new AbortAgentHostBackgroundWorkResponse({
    aborted: res.aborted
  });
}
function toAbortAllBackgroundWorkResponse(res) {
  return new AbortAllAgentHostBackgroundWorkResponse({
    abortedCount: res.abortedCount
  });
}