"use strict";

    import_promises22 = require("node:fs/promises");
    import_node_os14 = require("node:os");
    import_node_path47 = require("node:path");
    import_node_util5 = require("node:util");
    init_dist8();
    init_dist();
    init_dist24();
    init_agent_skills_pb();
    init_cursor_rules_pb();
    init_dist3();
    init_gray_matter();
    init_common7();
    init_ripwalk_cache();
    init_common8();
    init_ignore_service();
    init_agent_skills_catalog_cache();
    init_nested_extensibility();
    init_recursive_file_discovery();
    init_skill_dedupe();
    init_skill_discovery();
    __addDisposableResource29 = function (env, value, async) {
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
    __disposeResources29 = (function (SuppressedError2) {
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
    rulesLogger = createLogger("local-exec:cursor-rules");
    MAX_RULE_OR_SKILL_DESCRIPTION_LENGTH = 1536;
    MAX_RULE_MARKDOWN_FILE_BYTES = 100 * 1024;
    AGENT_STORE_SKILLS_WALK_TIMEOUT_MS = 3e4;
    rulesDiscoveryRespectsCursorIgnore = false;
    skillsLog = (0, import_node_util5.debuglog)("cursor-rules-service");
    AGENT_STORE_SEED_WAIT_MS = 250;
    MergedCursorRulesService = class _MergedCursorRulesService {
      constructor(cursorRulesServices, getAgentStoreSkillsContext) {
        this.cursorRulesServices = cursorRulesServices;
        this.getAgentStoreSkillsContext = getAgentStoreSkillsContext;
        this.onChangeCallbacks = new Set();
      }
      async getAllCursorRules(ctx) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource29(env_1, createSpan(ctx.withName("MergedCursorRulesService.getAllCursorRules")), false);
          const allRulesPromises = this.cursorRulesServices.map(service => service.getAllCursorRules(span.ctx).catch(err => {
            (0, import_node_util5.debuglog)("Failed to load cursor rules from service:", err);
            return [];
          }));
          const allRulesArrays = await Promise.all(allRulesPromises);
          const allRules = allRulesArrays.flat();
          return dedupePreferringAgentStore(allRules, this.getAgentStoreSkillsContext());
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources29(env_1);
        }
      }
      reload(ctx) {
        for (const service of this.cursorRulesServices) {
          service.reload(ctx);
        }
      }
      scheduleDidChangeRules() {
        if (this.changeTimer !== void 0) {
          return;
        }
        this.changeTimer = setTimeout(() => {
          this.changeTimer = void 0;
          for (const callback of Array.from(this.onChangeCallbacks)) {
            callback();
          }
        }, _MergedCursorRulesService.CHANGE_COALESCE_MS);
      }
      ensureChangeListenersRegistered() {
        if (this.disposeChangeListeners !== void 0) {
          return;
        }
        this.disposeChangeListeners = this.cursorRulesServices.map(service => service.onDidChangeRules(() => this.scheduleDidChangeRules()));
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
      onDidChangeRules(callback) {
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
        for (const service of this.cursorRulesServices) {
          if (service.dispose) {
            service.dispose();
          }
        }
      }
    };
    MergedCursorRulesService.CHANGE_COALESCE_MS = 1e3;
    LocalCursorRulesService = class _LocalCursorRulesService {
      constructor(ctx, gitExecutor, rootDirectory, loadNestedRules, getThirdPartyExtensibilityEnabled, fileWatcher, ignoreService, initialNestedExtensibilityResult) {
        this.gitExecutor = gitExecutor;
        this.rootDirectory = rootDirectory;
        this.loadNestedRules = loadNestedRules;
        this.getThirdPartyExtensibilityEnabled = getThirdPartyExtensibilityEnabled;
        this.loadTraceId = void 0;
        this.onChangeCallbacks = new Set();
        this.nestedExtensibilityService = new NestedExtensibilityService(rootDirectory, gitExecutor, (0, import_node_os14.homedir)(), getThirdPartyExtensibilityEnabled);
        this.ignoreService = ignoreService ?? new LazyIgnoreService(gitExecutor, void 0, [this.rootDirectory]);
        const loadStartMs = performance.now();
        this._rules = this.load(ctx, initialNestedExtensibilityResult).then(rules => {
          try {
            rulesLogger.info(ctx, "LocalCursorRulesService load completed", {
              durationMs: Math.round(performance.now() - loadStartMs),
              ruleCount: rules.length
            });
          } catch {}
          return rules;
        }).catch(err => {
          (0, import_node_util5.debuglog)("Failed to load cursor rules:", err);
          return [];
        });
        if (fileWatcher) {
          const patterns = [".cursor/rules/**/*.mdc", "AGENTS.md", "CLAUDE.md", "CLAUDE.local.md", ".cursorrules", ".cursorignore"];
          this.unsubscribeWatcher = fileWatcher.subscribe(this.rootDirectory, patterns, path57 => {
            const env_2 = {
              stack: [],
              error: void 0,
              hasError: false
            };
            try {
              const reloadCtx = createContext();
              const span = __addDisposableResource29(env_2, createSpan(reloadCtx.withName("LocalCursorRulesService.fileWatcher.subscribe")), false);
              if ((0, import_node_path47.basename)(path57) === ".cursorignore") {
                _LocalCursorRulesService.getRipwalkCache().clear();
                this.reload(span.ctx);
                return;
              }
              this.reloadAtPath(span.ctx, path57);
            } catch (e_2) {
              env_2.error = e_2;
              env_2.hasError = true;
            } finally {
              __disposeResources29(env_2);
            }
          });
        }
      }
      reload(ctx) {
        this._rules = this.load(ctx).catch(err => {
          (0, import_node_util5.debuglog)("Failed to load cursor rules:", err);
          return [];
        });
        for (const callback of this.onChangeCallbacks) {
          callback();
        }
      }
      static getRipwalkCache() {
        _LocalCursorRulesService.ripwalkCache ??= new RipwalkTtlCache();
        return _LocalCursorRulesService.ripwalkCache;
      }
      reloadAtPath(ctx, path57) {
        const env_3 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource29(env_3, createSpan(ctx.withName("LocalCursorRulesService.reloadAtPath")), false);
          const previousRules = this._rules;
          this._rules = (async () => {
            const previousRulesAtOtherPaths = (await previousRules).filter(r => r.fullPath !== path57);
            if (rulesDiscoveryRespectsCursorIgnore && path57.endsWith(".mdc") && (await this.isCursorIgnored(path57))) {
              return previousRulesAtOtherPaths;
            }
            const rulesAtPath = (await this.readRulesAtPath(span.ctx, path57)).map(r => this.toCursorRule(r));
            return [...previousRulesAtOtherPaths, ...rulesAtPath];
          })().catch(err => {
            (0, import_node_util5.debuglog)("Failed to load cursor rules at path:", err);
            return [];
          });
          for (const callback of this.onChangeCallbacks) {
            callback();
          }
        } catch (e_3) {
          env_3.error = e_3;
          env_3.hasError = true;
        } finally {
          __disposeResources29(env_3);
        }
      }
      isRuleMarkdownFile(filename) {
        return filename === "CLAUDE.md" || filename === "CLAUDE.local.md" || filename === "AGENTS.md";
      }
      async readRulesAtPath(ctx, path57) {
        const env_4 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource29(env_4, createSpan(ctx.withName("LocalCursorRulesService.readRulesAtPath")), false);
          const filename = (0, import_node_path47.basename)(path57);
          if (filename === ".cursorrules") {
            const cwd = (0, import_node_path47.resolve)(this.rootDirectory);
            const gitRoot = await findGitRoot(span.ctx, this.gitExecutor, cwd);
            const workspaceRoot = gitRoot || cwd;
            const cursorRulesRule = await this.loadCursorRulesRule(span.ctx, workspaceRoot);
            return cursorRulesRule ? [cursorRulesRule] : [];
          } else if (filename.endsWith(".mdc")) {
            try {
              const content = await readText(path57);
              const parsed = parseCursorRulesMdcContent(content);
              if (parsed) {
                return [{
                  filename: (0, import_node_path47.basename)(path57, ".mdc"),
                  path: path57,
                  frontmatter: parsed.frontmatter,
                  rawFrontmatter: parsed.rawFrontmatter,
                  body: parsed.body
                }];
              }
            } catch {}
          } else if (this.isRuleMarkdownFile(filename)) {
            try {
              return await this.loadRulesFromMarkdownFile(span.ctx, (0, import_node_path47.dirname)(path57), filename);
            } catch {}
          }
          return [];
        } catch (e_4) {
          env_4.error = e_4;
          env_4.hasError = true;
        } finally {
          __disposeResources29(env_4);
        }
      }
      onDidChangeRules(callback) {
        this.onChangeCallbacks.add(callback);
        return () => {
          this.onChangeCallbacks.delete(callback);
        };
      }
      dispose() {
        if (this.unsubscribeWatcher) {
          this.unsubscribeWatcher();
          this.unsubscribeWatcher = void 0;
        }
      }
      async load(ctx, initialNestedExtensibilityResult) {
        const env_5 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource29(env_5, createSpan(ctx.withName("LocalCursorRulesService.load")), false);
          this.loadTraceId = span.span.spanContext().traceId;
          const cwd = (0, import_node_path47.resolve)(this.rootDirectory);
          const gitRoot = await findGitRoot(span.ctx, this.gitExecutor, cwd);
          const workspaceRoot = gitRoot || cwd;
          const cursorRulesRule = this.loadCursorRulesRule(span.ctx, workspaceRoot).then(r => r ? [r] : []);
          const hierarchical = this.loadRulesFromDirAndAncestors(span.ctx, cwd);
          let fromSubdirectories;
          let markdownFilesFromSubdirectories;
          if (this.loadNestedRules) {
            const discovered = initialNestedExtensibilityResult ?? this.nestedExtensibilityService.discover(span.ctx);
            fromSubdirectories = discovered.then(d => this.parseNestedRuleFiles(span.ctx, d.rules));
            markdownFilesFromSubdirectories = discovered.then(d => this.parseNestedMarkdownFiles(span.ctx, d.markdown));
          } else {
            fromSubdirectories = [];
            markdownFilesFromSubdirectories = [];
          }
          const allRules = (await Promise.all([cursorRulesRule, hierarchical, fromSubdirectories, markdownFilesFromSubdirectories])).flat();
          const map4 = new Map();
          for (const r of allRules) {
            map4.set(r.path, r);
          }
          return [...map4.values()].map(pr2 => this.toCursorRule(pr2));
        } catch (e_5) {
          env_5.error = e_5;
          env_5.hasError = true;
        } finally {
          __disposeResources29(env_5);
        }
      }
      async loadCursorRulesRule(ctx, workspaceRoot) {
        const env_6 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource29(env_6, createSpan(ctx.withName("LocalCursorRulesService.loadCursorrules")), false);
          try {
            const cursorRulesPath = (0, import_node_path47.join)(workspaceRoot, ".cursorrules");
            const st2 = await (0, import_promises22.stat)(cursorRulesPath);
            if (st2.isFile()) {
              const content = await readText(cursorRulesPath);
              return {
                filename: ".cursorrules",
                path: cursorRulesPath,
                frontmatter: {
                  alwaysApply: true
                },
                body: content
              };
            }
          } catch {}
          return null;
        } catch (e_6) {
          env_6.error = e_6;
          env_6.hasError = true;
        } finally {
          __disposeResources29(env_6);
        }
      }
      async getAllCursorRules(ctx) {
        const env_7 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource29(env_7, createSpan(ctx.withName("LocalCursorRulesService.getAllCursorRules")), false);
          span.span.setAttribute("cacheTraceId", this.loadTraceId ?? "undefined");
          return await this._rules;
        } catch (e_7) {
          env_7.error = e_7;
          env_7.hasError = true;
        } finally {
          __disposeResources29(env_7);
        }
      }
      toCursorRule(rule) {
        return cursorRuleFromParsedMdc({
          path: rule.path,
          body: rule.body,
          frontmatter: rule.frontmatter,
          rawFrontmatter: rule.rawFrontmatter
        });
      }
      async loadRulesFromDirAndAncestors(ctx, startPath) {
        const env_8 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource29(env_8, createSpan(ctx.withName("LocalCursorRulesService.loadRulesFromDirAndAncestors")), false);
          const rulePromises = [];
          let currentPath = startPath;
          const thirdPartyExtensibilityEnabled = this.getThirdPartyExtensibilityEnabled();
          while (true) {
            const rulesDir = (0, import_node_path47.join)(currentPath, ".cursor", "rules");
            const baseDir = currentPath;
            rulePromises.push((async () => {
              if (await this.dirIsDirectory(span.ctx, rulesDir)) {
                return this.loadRulesFromDirectory(span.ctx, baseDir);
              }
              return [];
            })());
            const files = [];
            if (thirdPartyExtensibilityEnabled) {
              files.push("CLAUDE.md", "CLAUDE.local.md");
            }
            files.push("AGENTS.md");
            for (const file of files) {
              rulePromises.push(this.loadRulesFromMarkdownFile(span.ctx, currentPath, file));
            }
            const parentPath = (0, import_node_path47.dirname)(currentPath);
            if (parentPath === currentPath) break;
            currentPath = parentPath;
          }
          const rules = (await Promise.all(rulePromises)).flat();
          span.span.setAttribute("rules", rules.length);
          return rules;
        } catch (e_8) {
          env_8.error = e_8;
          env_8.hasError = true;
        } finally {
          __disposeResources29(env_8);
        }
      }
      async loadRulesFromMarkdownFile(ctx, currentPath, filename) {
        const env_9 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource29(env_9, createSpan(ctx.withName("LocalCursorRulesService.loadRulesFromMarkdownFile")), false);
          span.span.setAttribute("filename", filename);
          try {
            const path57 = (0, import_node_path47.join)(currentPath, filename);
            if (await this.isCursorIgnored(path57)) {
              return [];
            }
            const st2 = await (0, import_promises22.stat)(path57);
            if (st2.isFile()) {
              const content = await readText(path57);
              const body = Buffer.byteLength(content, "utf8") > MAX_RULE_MARKDOWN_FILE_BYTES ? truncateRuleMarkdownFile({
                content,
                filename
              }) : content;
              return [{
                filename: (0, import_node_path47.basename)(path57, ".md"),
                path: path57,
                frontmatter: {
                  alwaysApply: true
                },
                body
              }];
            }
          } catch {}
          return [];
        } catch (e_9) {
          env_9.error = e_9;
          env_9.hasError = true;
        } finally {
          __disposeResources29(env_9);
        }
      }
      async isCursorIgnored(path57) {
        try {
          const resolved = await resolvePathForIgnoreService((0, import_node_path47.resolve)(this.rootDirectory, path57));
          if (resolved === null) {
            return true;
          }
          return await this.ignoreService.isCursorIgnored(resolved);
        } catch {
          return false;
        }
      }
      async parseNestedRuleFiles(ctx, paths) {
        const env_10 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource29(env_10, createSpan(ctx.withName("LocalCursorRulesService.parseNestedRuleFiles")), false);
          const results = await Promise.all(paths.map(async path57 => {
            try {
              const content = await readText(path57);
              const parsed = parseCursorRulesMdcContent(content);
              if (parsed) {
                return {
                  filename: (0, import_node_path47.basename)(path57, ".mdc"),
                  path: path57,
                  frontmatter: parsed.frontmatter,
                  rawFrontmatter: parsed.rawFrontmatter,
                  body: parsed.body
                };
              }
            } catch {}
            return void 0;
          }));
          const acc = results.filter(r => r !== void 0);
          span.span.setAttribute("ruleFiles", acc.length);
          return acc;
        } catch (e_10) {
          env_10.error = e_10;
          env_10.hasError = true;
        } finally {
          __disposeResources29(env_10);
        }
      }
      async parseNestedMarkdownFiles(ctx, paths) {
        const env_11 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource29(env_11, createSpan(ctx.withName("LocalCursorRulesService.parseNestedMarkdownFiles")), false);
          const results = await Promise.all(paths.map(async path57 => {
            try {
              const filename = (0, import_node_path47.basename)(path57);
              if (!this.isRuleMarkdownFile(filename)) {
                return [];
              }
              const dirPath = (0, import_node_path47.dirname)(path57);
              return await this.loadRulesFromMarkdownFile(span.ctx, dirPath, filename);
            } catch {}
            return [];
          }));
          const acc = results.flat();
          span.span.setAttribute("markdownFiles", acc.length);
          return acc;
        } catch (e_11) {
          env_11.error = e_11;
          env_11.hasError = true;
        } finally {
          __disposeResources29(env_11);
        }
      }
      async loadRulesFromDirectory(ctx, baseDir) {
        const env_12 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource29(env_12, createSpan(ctx.withName("LocalCursorRulesService.loadRulesFromDirectory")), false);
          const rules = [];
          try {
            const cursorIgnoreFile = (0, import_node_path47.join)(baseDir, ".cursorignore");
            const cursorIgnoreFiles = rulesDiscoveryRespectsCursorIgnore ? await (0, import_promises22.stat)(cursorIgnoreFile).then(st2 => st2.isFile() ? [cursorIgnoreFile] : [], () => []) : [];
            const ripwalkOptions = rulesDiscoveryRespectsCursorIgnore ? {
              root: baseDir,
              searchPaths: [(0, import_node_path47.join)(".cursor", "rules")],
              includeGlobs: ["**/*.mdc"],
              cursorIgnoreFiles,
              followSymlinks: true,
              source: "cursor_rules"
            } : {
              root: (0, import_node_path47.join)(baseDir, ".cursor", "rules"),
              includeGlobs: ["**/*.mdc"],
              followSymlinks: true,
              source: "cursor_rules"
            };
            const ripwalkResult = _LocalCursorRulesService.getRipwalkCache().walk(span.ctx, ripwalkOptions);
            for await (const relativePath2 of ripwalkResult.lines) {
              const fullPath = (0, import_node_path47.join)(ripwalkOptions.root, relativePath2);
              rules.push(...(await this.readRulesAtPath(span.ctx, fullPath)));
            }
          } catch {}
          span.span.setAttribute("rules", rules.length);
          return rules;
        } catch (e_12) {
          env_12.error = e_12;
          env_12.hasError = true;
        } finally {
          __disposeResources29(env_12);
        }
      }
      async dirIsDirectory(ctx, path57) {
        const env_13 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource29(env_13, createSpan(ctx.withName("LocalCursorRulesService.dirIsDirectory")), false);
          try {
            const st2 = await (0, import_promises22.stat)(path57);
            return st2.isDirectory();
          } catch {
            return false;
          }
        } catch (e_13) {
          env_13.error = e_13;
          env_13.hasError = true;
        } finally {
          __disposeResources29(env_13);
        }
      }
    };