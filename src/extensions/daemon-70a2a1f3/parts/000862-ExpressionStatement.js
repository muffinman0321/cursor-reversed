AgentSkillsCursorRulesService = class {
      constructor(ctx, workspacePaths, userHomeDirectory, gitExecutor, loadNestedSkills, fileWatcher, getThirdPartyExtensibilityEnabled = () => true, initialBuiltinSkillsSyncPromise = Promise.resolve(), surface = "ide", initialNestedExtensibilityResults, getAgentStoreSkillRoots = () => [], catalogCache) {
        this.workspacePaths = workspacePaths;
        this.userHomeDirectory = userHomeDirectory;
        this.gitExecutor = gitExecutor;
        this.initialBuiltinSkillsSyncPromise = initialBuiltinSkillsSyncPromise;
        this.agentStoreLoadInFlight = false;
        this.agentStoreLoadRequestedWhileInFlight = false;
        this.agentStoreLoadGeneration = 0;
        this.watchersByFolder = new Map();
        this.onChangeCallbacks = new Set();
        this.reloadRequestedDuringSeed = false;
        this.surface = surface;
        this.getAgentStoreSkillRoots = getAgentStoreSkillRoots;
        this.fileWatcher = fileWatcher;
        this.getThirdPartyExtensibilityEnabled = getThirdPartyExtensibilityEnabled;
        this.catalogCache = catalogCache;
        this.workspaceCatalogKey = agentSkillsCatalogCacheKey({
          kind: "workspace",
          surface,
          loadNestedSkills,
          thirdPartyExtensibility: getThirdPartyExtensibilityEnabled(),
          workspacePaths: [...workspacePaths].sort(),
          userHomeDirectory
        });
        if (initialNestedExtensibilityResults !== void 0 && initialNestedExtensibilityResults.length !== workspacePaths.length) {
          throw new Error(`initialNestedExtensibilityResults length (${initialNestedExtensibilityResults.length}) must match workspacePaths length (${workspacePaths.length})`);
        }
        this.nestedExtensibilityEntries = loadNestedSkills ? workspacePaths.map(workspacePath => new NestedExtensibilityService(workspacePath, gitExecutor, userHomeDirectory, getThirdPartyExtensibilityEnabled)) : [];
        this.foldersToWatch = this.computeFoldersToWatch();
        const loadStartMs = performance.now();
        let servedFromCache = false;
        let walkFailed = false;
        let snapshotReadSettled = false;
        const loaded = this.loadAll(ctx, initialNestedExtensibilityResults).then(result => {
          try {
            rulesLogger.info(ctx, "AgentSkillsCursorRulesService load completed", {
              durationMs: Math.round(performance.now() - loadStartMs),
              ruleCount: result.rules.length,
              skillCount: result.agentSkills.length,
              servedFromCache
            });
          } catch {}
          return result;
        }).catch(error3 => {
          walkFailed = true;
          return orEmptyCatalog("Failed to load Agent Skills")(error3);
        });
        if (this.catalogCache === void 0) {
          this._loaded = loaded;
        } else {
          const seeded = this.readCatalog(this.workspaceCatalogKey).then(cached2 => {
            snapshotReadSettled = true;
            if (this._loaded !== seeded) {
              return this._loaded;
            }
            if (walkFailed) {
              this.closeSeedWindow(ctx);
            }
            if (cached2 === void 0) {
              return loaded;
            }
            servedFromCache = true;
            return cached2;
          });
          this.seededLoaded = seeded;
          this._loaded = seeded;
          void loaded.then(result => {
            if (this._loaded !== seeded) {
              this.seededLoaded = void 0;
              return;
            }
            if (walkFailed) {
              if (snapshotReadSettled) {
                this.closeSeedWindow(ctx);
              }
              return;
            }
            this._loaded = loaded;
            if (servedFromCache) {
              this.notifyChanged();
            }
            this.persistCatalog(this.workspaceCatalogKey, result);
            this.closeSeedWindow(ctx);
          });
        }
        this.refreshAgentStoreSkills();
        this.setupWatchers(this.foldersToWatch);
      }
      closeSeedWindow(ctx) {
        this.seededLoaded = void 0;
        if (this.reloadRequestedDuringSeed) {
          this.reloadRequestedDuringSeed = false;
          this.reload(ctx);
        }
      }
      async readCatalog(key) {
        if (this.catalogCache === void 0) {
          return void 0;
        }
        try {
          const snapshot = await this.catalogCache.read(key);
          return snapshot === void 0 ? void 0 : await restoreAgentSkillsCatalogSnapshot(snapshot);
        } catch (error3) {
          skillsLog("Failed to read the skills catalog cache: %O", error3);
          return void 0;
        }
      }
      persistCatalog(key, result) {
        const cache2 = this.catalogCache;
        if (cache2 === void 0) {
          return;
        }
        void buildAgentSkillsCatalogSnapshot(result).then(snapshot => cache2.write(key, snapshot)).catch(error3 => {
          skillsLog("Failed to persist the skills catalog cache: %O", error3);
        });
      }
      computeFoldersToWatch() {
        const thirdPartyExtensibilityEnabled = this.getThirdPartyExtensibilityEnabled();
        const folders = new Set();
        for (const workspacePath of this.workspacePaths) {
          folders.add((0, import_node_path47.join)(workspacePath, ".cursor", "rules"));
          for (const root of getProjectExtensibilitySkillRoots(workspacePath, thirdPartyExtensibilityEnabled)) {
            folders.add(root.dirPath);
          }
        }
        for (const root of getUserExtensibilitySkillRoots(this.userHomeDirectory, thirdPartyExtensibilityEnabled)) {
          folders.add(root.dirPath);
        }
        for (const storeSkillsDir of this.getAgentStoreSkillRoots()) {
          folders.add(storeSkillsDir);
        }
        folders.add(getBuiltinExtensibilitySkillRoot(this.userHomeDirectory).dirPath);
        return Array.from(folders);
      }
      setupWatchers(folders) {
        if (!this.fileWatcher) return;
        const skillsPatterns = ["**"];
        for (const folder of folders) {
          if (this.watchersByFolder.has(folder)) continue;
          const unsubscribe = this.fileWatcher.subscribe(folder, skillsPatterns, path57 => {
            const env_14 = {
              stack: [],
              error: void 0,
              hasError: false
            };
            try {
              const reloadCtx = createContext();
              const span = __addDisposableResource29(env_14, createSpan(reloadCtx.withName("AgentSkillsCursorRulesService.fileWatcher.subscribe")), false);
              this.reloadAtPath(span.ctx, path57);
            } catch (e_14) {
              env_14.error = e_14;
              env_14.hasError = true;
            } finally {
              __disposeResources29(env_14);
            }
          });
          this.watchersByFolder.set(folder, unsubscribe);
        }
      }
      removeWatchers(folders) {
        for (const folder of folders) {
          const unsubscribe = this.watchersByFolder.get(folder);
          if (unsubscribe) {
            unsubscribe();
            this.watchersByFolder.delete(folder);
          }
        }
      }
      async getAllCursorRules(_ctx) {
        const [loaded] = await Promise.all([this._loaded, this.awaitAgentStoreSeed()]);
        return this.withAgentStoreSkills(loaded).rules;
      }
      async awaitAgentStoreSeed() {
        if (this.agentStoreSeedInFlight === void 0) {
          return;
        }
        await withTimeout(this.agentStoreSeedInFlight, AGENT_STORE_SEED_WAIT_MS, "Agent Store skills cache read timed out").catch(() => void 0);
      }
      reload(ctx) {
        this.syncWatchers();
        this.seededLoaded = void 0;
        this.reloadRequestedDuringSeed = false;
        const walk2 = this.loadAll(ctx);
        const reloaded = walk2.catch(orEmptyCatalog("Failed to load Agent Skills"));
        this._loaded = reloaded;
        void walk2.then(result => {
          if (this._loaded === reloaded) {
            this.persistCatalog(this.workspaceCatalogKey, result);
          }
        }, () => void 0);
        this.refreshAgentStoreSkills();
        this.notifyChanged();
      }
      reloadSkillRoots() {
        try {
          this.syncWatchers();
        } finally {
          this.refreshAgentStoreSkills();
        }
      }
      syncWatchers() {
        const newFoldersToWatch = this.computeFoldersToWatch();
        const oldFoldersSet = new Set(this.foldersToWatch);
        const newFoldersSet = new Set(newFoldersToWatch);
        this.removeWatchers(this.foldersToWatch.filter(f2 => !newFoldersSet.has(f2)));
        this.setupWatchers(newFoldersToWatch.filter(f2 => !oldFoldersSet.has(f2)));
        this.foldersToWatch = newFoldersToWatch;
      }
      isPrunedByExtensibilityScan(skillFilePath) {
        const normalizedPath = skillFilePath.replace(/\\/g, "/");
        for (const folder of this.foldersToWatch) {
          const root = folder.replace(/\\/g, "/");
          if (!normalizedPath.startsWith(`${root}/`)) {
            continue;
          }
          return normalizedPath.slice(root.length + 1).split("/").slice(0, -1).some(segment => segment.startsWith("."));
        }
        return false;
      }
      reloadAtPath(ctx, path57) {
        const env_15 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource29(env_15, createSpan(ctx.withName("AgentSkillsCursorRulesService.reloadAtPath")), false);
          const pathWithSkillMd = path57.endsWith("SKILL.md") ? path57 : (0, import_node_path47.join)(path57, "SKILL.md");
          if (this.seededLoaded !== void 0 && this._loaded === this.seededLoaded && !this.getAgentStoreSkillRoots().some(root => isUnderSkillRoot(pathWithSkillMd, root))) {
            this.reloadRequestedDuringSeed = true;
            return;
          }
          if (this.getAgentStoreSkillRoots().some(root => isUnderSkillRoot(pathWithSkillMd, root))) {
            this.refreshAgentStoreSkills();
            return;
          }
          if (this.foldersToWatch.some(folder => (0, import_node_path47.relative)(folder, path57) === "")) {
            this.reload(span.ctx);
            return;
          }
          const previousLoaded = this._loaded;
          const reloaded = (async () => {
            const previous = await previousLoaded;
            const {
              realSkillFilePathsByFullPath
            } = previous;
            const withoutPath = cloneLoadedWithoutPaths(previous, new Set([pathWithSkillMd]));
            if (shouldIgnoreExtensibilitySkillPath(pathWithSkillMd) || this.isPrunedByExtensibilityScan(pathWithSkillMd)) {
              return withoutPath;
            }
            const previousRealSkillFilePath = realSkillFilePathsByFullPath.get(pathWithSkillMd);
            if (previousRealSkillFilePath === void 0) {
              try {
                await (0, import_promises22.stat)(pathWithSkillMd);
              } catch {
                return withoutPath;
              }
              return await this.loadAll(span.ctx);
            }
            let currentRealSkillFilePath;
            try {
              currentRealSkillFilePath = await (0, import_promises22.realpath)(pathWithSkillMd);
            } catch {
              return await this.loadAll(span.ctx);
            }
            if (currentRealSkillFilePath !== previousRealSkillFilePath) {
              return await this.loadAll(span.ctx);
            }
            try {
              const parsed = await readAndParseSkillFile(pathWithSkillMd);
              applyParsedSkillToLoaded(withoutPath, {
                ...parsed,
                realSkillFilePath: currentRealSkillFilePath
              }, this.surface);
              return withoutPath;
            } catch {
              return await this.loadAll(span.ctx);
            }
          })().catch(orEmptyCatalog("Failed to load Agent Skills at path"));
          this._loaded = reloaded;
          this.notifyChanged();
        } catch (e_15) {
          env_15.error = e_15;
          env_15.hasError = true;
        } finally {
          __disposeResources29(env_15);
        }
      }
      async getAllAgentSkills(_ctx) {
        const [loaded] = await Promise.all([this._loaded, this.awaitAgentStoreSeed()]);
        return this.withAgentStoreSkills(loaded).agentSkills;
      }
      withAgentStoreSkills(loaded) {
        const storeSkills = this.settledAgentStoreSkills?.loaded;
        if (storeSkills === void 0 || storeSkills.realSkillFilePathsByFullPath.size === 0) {
          return loaded;
        }
        const loadedRealPaths = new Set(loaded.realSkillFilePathsByFullPath.values());
        const merged = {
          rules: [...loaded.rules],
          agentSkills: [...loaded.agentSkills],
          realSkillFilePathsByFullPath: new Map(loaded.realSkillFilePathsByFullPath)
        };
        const alreadyCataloged = new Set();
        for (const [fullPath, realPath] of storeSkills.realSkillFilePathsByFullPath) {
          if (merged.realSkillFilePathsByFullPath.has(fullPath) || loadedRealPaths.has(realPath)) {
            alreadyCataloged.add(fullPath);
            continue;
          }
          merged.realSkillFilePathsByFullPath.set(fullPath, realPath);
        }
        for (const rule of storeSkills.rules) {
          if (!alreadyCataloged.has(rule.fullPath)) {
            merged.rules.push(rule);
          }
        }
        for (const skill of storeSkills.agentSkills) {
          if (!alreadyCataloged.has(skill.fullPath)) {
            merged.agentSkills.push(skill);
          }
        }
        return merged;
      }
      refreshAgentStoreSkills() {
        const roots = this.getAgentStoreSkillRoots().filter(root => root.trim() !== "");
        const generation = ++this.agentStoreLoadGeneration;
        if (this.settledAgentStoreSkills !== void 0 && !haveSameRoots(this.settledAgentStoreSkills.roots, roots)) {
          this.settledAgentStoreSkills = void 0;
          this.notifyChanged();
        }
        if (roots.length === 0) {
          return;
        }
        if (this.settledAgentStoreSkills === void 0) {
          const seed = this.seedAgentStoreSkills(roots, generation).finally(() => {
            if (this.agentStoreSeedInFlight === seed) {
              this.agentStoreSeedInFlight = void 0;
            }
          });
          this.agentStoreSeedInFlight = seed;
        }
        if (this.agentStoreLoadInFlight) {
          this.agentStoreLoadRequestedWhileInFlight = true;
          return;
        }
        this.agentStoreLoadInFlight = true;
        void withTimeout(this.loadAgentStoreSkills(roots), AGENT_STORE_SKILLS_WALK_TIMEOUT_MS, "Agent Store skills walk timed out").then(loaded => {
          if (generation !== this.agentStoreLoadGeneration) {
            return;
          }
          this.settledAgentStoreSkills = {
            roots,
            loaded
          };
          this.notifyChanged();
          if (loaded.rules.length > 0 || loaded.agentSkills.length > 0) {
            this.persistCatalog(agentStoreCatalogKey(this.surface, roots), loaded);
          }
        }, error3 => {
          skillsLog("Failed to load Agent Store skills: %O", error3);
        }).finally(() => {
          this.agentStoreLoadInFlight = false;
          if (this.agentStoreLoadRequestedWhileInFlight) {
            this.agentStoreLoadRequestedWhileInFlight = false;
            this.refreshAgentStoreSkills();
          }
        });
      }
      async seedAgentStoreSkills(roots, generation) {
        const cached2 = await this.readCatalog(agentStoreCatalogKey(this.surface, roots));
        if (cached2 === void 0 || generation !== this.agentStoreLoadGeneration || this.settledAgentStoreSkills !== void 0) {
          return;
        }
        this.settledAgentStoreSkills = {
          roots,
          loaded: cached2
        };
        this.notifyChanged();
      }
      async loadAgentStoreSkills(roots) {
        const loaded = emptyAgentSkillsLoadResult();
        const discovered = (await Promise.all(roots.map(root => findSkillMdFilesRecursive(root)))).flat().filter(skillFilePath => !shouldIgnoreExtensibilitySkillPath(skillFilePath));
        const parsedFiles = await Promise.all(discovered.map(skillFilePath => readAndParseSkillFileWithRealPath(skillFilePath)));
        const seenRealPaths = new Set();
        for (const result of parsedFiles) {
          if (seenRealPaths.has(result.realSkillFilePath)) {
            continue;
          }
          seenRealPaths.add(result.realSkillFilePath);
          applyParsedSkillToLoaded(loaded, result, this.surface);
        }
        return loaded;
      }
      notifyChanged() {
        for (const callback of Array.from(this.onChangeCallbacks)) {
          callback();
        }
      }
      onDidChangeSkills(callback) {
        return this.onDidChangeRules(callback);
      }
      onDidChangeRules(callback) {
        this.onChangeCallbacks.add(callback);
        return () => {
          this.onChangeCallbacks.delete(callback);
        };
      }
      dispose() {
        for (const unsubscribe of this.watchersByFolder.values()) {
          unsubscribe();
        }
        this.watchersByFolder.clear();
      }
      async loadAll(ctx, initialNestedExtensibilityResults) {
        const env_16 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource29(env_16, createSpan(ctx.withName("AgentSkillsCursorRulesService.loadAll")), false);
          await this.initialBuiltinSkillsSyncPromise;
          const rules = [];
          const agentSkills = [];
          const realSkillFilePathsByFullPath = new Map();
          const nestedResultsPromise = Promise.all(this.nestedExtensibilityEntries.map((service, idx) => (initialNestedExtensibilityResults?.[idx] ?? service.discover(span.ctx)).catch(error3 => {
            skillsLog("Failed to discover nested agent skills: %O", error3);
            return void 0;
          })));
          const storeRoots = new Set(this.getAgentStoreSkillRoots());
          const parsedByFolder = await Promise.all(this.foldersToWatch.filter(skillsDir => !storeRoots.has(skillsDir)).map(async skillsDir => {
            const skillFiles = (await findSkillMdFilesRecursive(skillsDir)).filter(skillFilePath => !shouldIgnoreExtensibilitySkillPath(skillFilePath));
            return Promise.all(skillFiles.map(skillFilePath => readAndParseSkillFileWithRealPath(skillFilePath)));
          }));
          const seenRealPaths = new Set();
          for (const parsedFiles of parsedByFolder) {
            for (const result of parsedFiles) {
              if (seenRealPaths.has(result.realSkillFilePath)) {
                continue;
              }
              seenRealPaths.add(result.realSkillFilePath);
              if ("error" in result) {
                realSkillFilePathsByFullPath.set(result.skillFilePath, result.realSkillFilePath);
                addSkillError({
                  rules,
                  agentSkills,
                  skillFilePath: result.skillFilePath,
                  errorMessage: result.error
                });
              } else {
                if (isExcludedBySurface(result.parsed, this.surface)) {
                  continue;
                }
                realSkillFilePathsByFullPath.set(result.skillFilePath, result.realSkillFilePath);
                rules.push(buildCursorRuleFromParsed(result));
                if (!isAlwaysApplySkillParsed(result.parsed)) {
                  agentSkills.push(buildAgentSkillFromParsed(result));
                }
              }
            }
          }
          const nestedResults = await nestedResultsPromise;
          const nestedSkillPaths = nestedResults.flatMap(nested => nested?.skills ?? []).filter(skillPath => !shouldIgnoreExtensibilitySkillPath(skillPath));
          const nestedRealSkillFilePaths = await Promise.all(nestedSkillPaths.map(skillPath => resolveRealPath(skillPath)));
          const dedupedNestedSkillPaths = [];
          for (const [index, skillPath] of nestedSkillPaths.entries()) {
            const realSkillFilePath = nestedRealSkillFilePaths[index];
            if (seenRealPaths.has(realSkillFilePath)) {
              continue;
            }
            seenRealPaths.add(realSkillFilePath);
            dedupedNestedSkillPaths.push(skillPath);
          }
          const parsedNestedFiles = await Promise.all(dedupedNestedSkillPaths.map(skillFilePath => readAndParseSkillFileWithRealPath(skillFilePath)));
          for (const result of parsedNestedFiles) {
            if ("error" in result) {
              realSkillFilePathsByFullPath.set(result.skillFilePath, result.realSkillFilePath);
              addSkillError({
                rules,
                agentSkills,
                skillFilePath: result.skillFilePath,
                errorMessage: result.error
              });
            } else {
              if (isExcludedBySurface(result.parsed, this.surface)) {
                continue;
              }
              realSkillFilePathsByFullPath.set(result.skillFilePath, result.realSkillFilePath);
              rules.push(buildCursorRuleFromParsed(result));
              if (!isAlwaysApplySkillParsed(result.parsed)) {
                agentSkills.push(buildAgentSkillFromParsed(result));
              }
            }
          }
          span.span.setAttribute("agent_skills.total", rules.length);
          span.span.setAttribute("agent_skills_proto.total", agentSkills.length);
          return {
            rules,
            agentSkills,
            realSkillFilePathsByFullPath
          };
        } catch (e_16) {
          env_16.error = e_16;
          env_16.hasError = true;
        } finally {
          __disposeResources29(env_16);
        }
      }
    };
    PLUGIN_LOAD_WAIT_MS = 5e3;
    CursorPluginsAgentSkillsService = class {
      constructor(ctx, getImportSettings, _fileWatcher, pluginsService) {
        this.getImportSettings = getImportSettings;
        this.pluginsService = pluginsService;
        this._rules = Promise.resolve([]);
        this._agentSkills = Promise.resolve([]);
        this._lastLoaded = {
          rules: [],
          agentSkills: []
        };
        this._loadGeneration = 0;
        this.onChangeCallbacks = new Set();
        this.currentImportSettings = this.getImportSettings();
        const loadStartMs = performance.now();
        this.startLoad(ctx, false, result => {
          try {
            rulesLogger.info(ctx, "CursorPluginsAgentSkillsService load completed", {
              durationMs: Math.round(performance.now() - loadStartMs),
              ruleCount: result.rules.length,
              skillCount: result.agentSkills.length
            });
          } catch {}
        });
      }
      startLoad(ctx, reloadPlugins, onLoaded) {
        const generation = ++this._loadGeneration;
        const loaded = this.loadAll(ctx, reloadPlugins).catch(err => {
          const d = (0, import_node_util5.debuglog)("cursor-plugins-agent-skills");
          d("Failed to load Cursor Plugins Agent Skills: %s", err instanceof Error ? err.message : String(err));
          return {
            rules: [],
            agentSkills: []
          };
        }).then(result => {
          if (generation === this._loadGeneration) {
            this._lastLoaded = result;
            onLoaded?.(result);
          }
          return result;
        });
        const publishWhenLoaded = () => {
          void loaded.then(result => {
            if (generation !== this._loadGeneration) {
              return;
            }
            this._rules = Promise.resolve(result.rules);
            this._agentSkills = Promise.resolve(result.agentSkills);
            this.notifyChange();
          });
          return this._lastLoaded;
        };
        const bounded2 = this._overBudgetLoad !== void 0 ? Promise.resolve(publishWhenLoaded()) : withTimeout(loaded, PLUGIN_LOAD_WAIT_MS, "Cursor plugin load did not finish within the rules wait budget").catch(err => {
          rulesLogger.warn(ctx, "Serving rules without plugin primitives while plugins load", {
            error: err instanceof Error ? err.message : String(err),
            waitMs: PLUGIN_LOAD_WAIT_MS
          });
          this._overBudgetLoad = loaded;
          void loaded.then(() => {
            if (this._overBudgetLoad === loaded) {
              this._overBudgetLoad = void 0;
            }
          });
          return publishWhenLoaded();
        });
        this._rules = bounded2.then(r => r.rules);
        this._agentSkills = bounded2.then(r => r.agentSkills);
      }
      notifyChange() {
        for (const callback of Array.from(this.onChangeCallbacks)) {
          callback();
        }
      }
      async getAllCursorRules(_ctx) {
        return await this._rules;
      }
      async getAllAgentSkills(_ctx) {
        return await this._agentSkills;
      }
      reload(ctx) {
        const newSettings = this.getImportSettings();
        this.currentImportSettings = newSettings;
        this.startLoad(ctx, true);
        this.notifyChange();
      }
      onDidChangeRules(callback) {
        this.onChangeCallbacks.add(callback);
        return () => {
          this.onChangeCallbacks.delete(callback);
        };
      }
      onDidChangeSkills(callback) {
        return this.onDidChangeRules(callback);
      }
      dispose() {
        this.onChangeCallbacks.clear();
      }
      async loadAll(ctx, reloadPlugins = false) {
        const env_17 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource29(env_17, createSpan(ctx.withName("CursorPluginsAgentSkillsService.loadAll")), false);
          const rules = [];
          const agentSkills = [];
          try {
            let plugins = reloadPlugins ? await this.pluginsService.reload() : await this.pluginsService.getAllEnabledPlugins();
            if (!this.currentImportSettings.importThirdPartyPlugins) {
              plugins = plugins.filter(p2 => p2.identifier.source !== "claude-plugin");
            }
            span.span.setAttribute("cursor_plugins.loaded", plugins.length);
            const translatedSkills = translatePluginSkillsToCursorRules(plugins);
            const translatedRules = translatePluginRulesToCursorRules(plugins);
            for (const r of [...translatedSkills, ...translatedRules]) {
              rules.push(mapTranslatedRuleToCursorRule(r));
            }
            for (const plugin of plugins) {
              const pluginOrigin = `plugin:${getPluginIdentifierKey(plugin.identifier)}`;
              const pluginName = getPluginName(plugin.identifier);
              const marketplace = getPluginMarketplace(plugin.identifier);
              const pluginId = getPluginDbId(plugin.identifier);
              const marketplaceId = getPluginMarketplaceDbId(plugin.identifier);
              for (const skill of plugin.skills) {
                if (skill.alwaysApply === true) {
                  continue;
                }
                let disableModelInvocation = false;
                if (skill.content?.includes("disable-model-invocation")) {
                  try {
                    disableModelInvocation = grayMatter(skill.content).data?.["disable-model-invocation"] === true;
                  } catch {}
                }
                agentSkills.push(new AgentSkill({
                  fullPath: (0, import_node_path47.join)(plugin.installPath, skill.path),
                  content: skill.content,
                  description: truncateRuleOrSkillDescription(skill.description ?? ""),
                  environments: skill.environments ?? [],
                  disabledEnvironments: skill.disabledEnvironments ?? [],
                  gitRemoteOrigin: pluginOrigin,
                  plugin: pluginName,
                  marketplace,
                  pluginId,
                  marketplaceId,
                  disableModelInvocation
                }));
              }
            }
          } catch (err) {
            span.span.setAttribute("cursor_plugins.error", String(err));
          }
          span.span.setAttribute("cursor_plugins.total", rules.length);
          span.span.setAttribute("cursor_plugins_proto.total", agentSkills.length);
          return {
            rules,
            agentSkills
          };
        } catch (e_17) {
          env_17.error = e_17;
          env_17.hasError = true;
        } finally {
          __disposeResources29(env_17);
        }
      }
    };