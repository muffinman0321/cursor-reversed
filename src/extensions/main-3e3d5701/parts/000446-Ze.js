class Ze {
        constructor(e, t, r, n, s, o) {
          this.gitExecutor = e, this.gitIgnoreMapping = t, this.cursorIgnoreMapping = r, this.teamSettingsService = n, this.rootDirectories = s, this.scanEnvironment = o, this.gitIgnoreCache = new ye.q({
            max: 2e3
          }), this.cursorIgnoreCache = new ye.q({
            max: 2e3
          }), this.gitRootCache = new ye.q({
            max: 1e3
          }), this.gitRemoteUrlCache = new ye.q({
            max: 200
          }), this.hasGitDirCache = new ye.q({
            max: 1e3
          }), this.gitParsedIgnoreCache = new Map(), this.cursorParsedIgnoreCache = new Map(), this.unwalkedFolders = s.flatMap(e => be(e, o));
        }
        static getRipwalkCache() {
          return Ze.ripwalkCache ??= new Fe(), Ze.ripwalkCache;
        }
        getIgnoreInstance(e, t, r) {
          let n = r.get(e);
          return n || (n = xe().add(t), r.set(e, n)), n;
        }
        hasNoWorkspaceFolders() {
          return 0 === Object.keys(this.gitIgnoreMapping).length && 0 === Object.keys(this.cursorIgnoreMapping).length;
        }
        async resolveLookupRoot(e) {
          return (await (0, M.DN)(e)) ?? (0, M.o1)(e);
        }
        static async init(e, t, r, n, s = {
          platform: process.platform,
          homeDirectory: fe.homedir()
        }) {
          const o = {
              ...s,
              homeDirectory: (await (0, M.DN)(s.homeDirectory)) ?? s.homeDirectory
            },
            i = await (0, Se.PH)(r, async e => {
              const t = await (0, M.DN)(e);
              return null === t ? (console.warn(`[IgnoreService] Cannot resolve workspace root, using as-is: ${e}`), e) : t;
            }),
            a = {},
            c = {},
            l = (await (0, Se.PH)(i, async r => {
              const n = await Le(e, t, r);
              return null !== n && be(n, o).length > 0 ? r : n;
            })).filter(e => null !== e);
          return l.length > 0 && (await Promise.all([Ze.initializeIgnoreMapping(l, ".gitignore", a, o), Ze.initializeIgnoreMapping(i, ".cursorignore", c, o)])), new Ze(t, a, c, n, i, o);
        }
        static async preloadHierarchy(e, t, r, n) {
          let o = (0, M.o1)(e);
          const i = (0, s.parse)(o).root;
          for (; o !== i;) {
            if (n?.has(o)) {
              const e = (0, s.dirname)(o);
              if (e === o) break;
              o = e;
              continue;
            }
            void 0 === r[o] && (await Ze.handleHierarchyIgnore(o, t, r)), n?.add(o);
            const e = (0, s.dirname)(o);
            if (e === o) break;
            o = e;
          }
        }
        static async handleHierarchyIgnore(e, t, r) {
          const o = (0, s.join)(e, t);
          try {
            await (0, n.access)(o, n.constants.F_OK);
            const t = await (0, ke.yR)(o),
              s = Ze.parseIgnoreRules(t);
            r[e] = s;
          } catch (n) {
            "ENOENT" === n.code || console.error(`Error reading ${t} file at ${o}:`, n), r[e] = [];
          }
        }
        static async initializeIgnoreMapping(e, t, r, n) {
          try {
            const o = Ze.deduplicateRootDirectories(e),
              i = await Ze.promiseQueue.enqueueList(o, e => Ze.findFilesWithRipgrep(e, t, n)),
              a = Array.from(i.values()).flat();
            await Promise.all(a.map(async e => {
              try {
                const t = await (0, ke.yR)(e),
                  n = Ze.parseIgnoreRules(t),
                  o = (0, s.dirname)(e);
                r[o] = n;
              } catch (r) {
                console.error(`Error processing ${t} file at ${e}:`, r);
              }
            }));
            const c = new Set();
            for (const e of o) await Ze.preloadHierarchy(e, t, r, c);
          } catch (e) {
            console.error(`Error initializing ignore mapping for ${t}:`, e);
          }
        }
        static async findFilesWithRipgrep(e, t, r) {
          const n = (0, ge.q6)(),
            o = [],
            i = {
              root: e,
              includeGlobs: He.map(e => `**/${e}`),
              excludeGlobs: [...ze, ...We(e, r)],
              source: "ignore_scan"
            },
            a = Ze.getRipwalkCache().walk(n, i);
          for await (const r of a.lines) (0, s.basename)(r) === t && o.push((0, s.join)(e, r));
          return o;
        }
        async handleManualLookupWhenNoWorkspaceDirs(e, t) {
          const r = {};
          let n = (0, s.dirname)(e);
          const o = (0, s.parse)(n).root;
          for (;;) {
            const e = (0, s.join)(n, t);
            try {
              const t = await (0, ke.yR)(e),
                s = Ze.parseIgnoreRules(t);
              s.length > 0 && (r[n] = s);
            } catch {}
            if (n === o) break;
            n = (0, s.dirname)(n);
          }
          return this.testIgnored(e, r, (e, t) => xe().add(t));
        }
        async isIgnoredByAny(e) {
          const [t, r, n] = await Promise.all([this.checkGitIgnored(e), this.checkCursorIgnored(e), this.checkRepoBlocked(e)]);
          return t || r || n;
        }
        async isGitIgnored(e) {
          return this.checkGitIgnored(e);
        }
        async isCursorIgnored(e) {
          return this.checkCursorIgnored(e);
        }
        async checkGitIgnored(e) {
          if (this.hasNoWorkspaceFolders()) return this.handleManualLookupWhenNoWorkspaceDirs(e, ".gitignore");
          const t = this.gitIgnoreCache.get(e);
          if (void 0 !== t) return t;
          await this.populateHierarchyIfNeeded(e, ".gitignore", this.gitIgnoreMapping);
          const r = this.checkIgnored(e, this.gitIgnoreMapping, this.gitParsedIgnoreCache);
          return this.gitIgnoreCache.set(e, r), r;
        }
        async checkCursorIgnored(e) {
          if (this.hasNoWorkspaceFolders()) return this.handleManualLookupWhenNoWorkspaceDirs(e, ".cursorignore");
          const t = this.cursorIgnoreCache.get(e);
          if (void 0 !== t) return t;
          await this.populateHierarchyIfNeeded(e, ".cursorignore", this.cursorIgnoreMapping);
          const r = this.checkIgnored(e, this.cursorIgnoreMapping, this.cursorParsedIgnoreCache);
          return this.cursorIgnoreCache.set(e, r), r;
        }
        isInUnwalkedFolder(e) {
          const t = "darwin" === this.scanEnvironment.platform,
            r = t ? e.toLowerCase() : e;
          return this.unwalkedFolders.some(e => (0, M.ZU)({
            basePath: t ? e.toLowerCase() : e,
            targetPath: r
          }));
        }
        async populateHierarchyIfNeeded(e, t, r) {
          let n = (0, s.dirname)((0, M.o1)(e));
          const o = [],
            i = (0, s.parse)(n).root;
          for (; n !== i;) {
            const e = this.isInUnwalkedFolder(n);
            if (!e && this.rootDirectories.some(e => (0, M.ZU)({
              basePath: e,
              targetPath: n
            }))) {
              n = (0, s.dirname)(n);
              continue;
            }
            if (void 0 === r[n]) o.push(n);else if (!e) break;
            const t = (0, s.dirname)(n);
            if (t === n) break;
            n = t;
          }
          o.length > 0 && (await Ze.promiseQueue.enqueueList(o, e => Ze.handleHierarchyIgnore(e, t, r)), ".gitignore" === t ? this.gitIgnoreCache.clear() : this.cursorIgnoreCache.clear());
        }
        testIgnored(e, t, r) {
          for (const [n, o] of Object.entries(t)) {
            if (0 === o.length) continue;
            if (!(0, M.ZU)({
              basePath: n,
              targetPath: e
            })) continue;
            const t = (0, s.relative)(n, e);
            if ("" === t) continue;
            const i = r(n, o),
              a = (0, M.oL)(t),
              c = i.test(a);
            if (c.ignored && !c.unignored) return !0;
            const l = i.test(`${a}/`);
            if (l.ignored && !l.unignored) return !0;
          }
          return !1;
        }
        checkIgnored(e, t, r) {
          return this.testIgnored(e, t, (e, t) => this.getIgnoreInstance(e, t, r));
        }
        async listCursorIgnoreFilesByRoot(e) {
          const t = await this.resolveLookupRoot(e),
            r = [];
          for (const [e, o] of Object.entries(this.cursorIgnoreMapping)) {
            if (0 === o.length) continue;
            if (!(0, M.ZU)({
              basePath: t,
              targetPath: e
            })) continue;
            const i = (0, s.join)(e, ".cursorignore");
            try {
              await (0, n.access)(i), r.push(i);
            } catch {}
          }
          return r;
        }
        async getCursorIgnoreMapping() {
          return {
            ...this.cursorIgnoreMapping
          };
        }
        async getShellSandboxIgnoreMapping() {
          const e = {
            ...this.cursorIgnoreMapping
          };
          for (const t of this.rootDirectories) {
            const r = await this.getRepoBlockExcludeGlobs(t);
            if (0 === r.length) continue;
            const n = e[t];
            e[t] = n ? [...n, ...r] : r;
          }
          return e;
        }
        async getGitIgnoreMapping() {
          return {
            ...this.gitIgnoreMapping
          };
        }
        static deduplicateRootDirectories(e) {
          const t = [...e.map(e => (0, M.o1)(e))].sort((e, t) => e.length - t.length),
            r = [];
          for (const e of t) {
            r.some(t => e.startsWith(`${t}/`) || e.startsWith(`${t}\\`)) || r.push(e);
          }
          return r;
        }
        static parseIgnoreRules(e) {
          return e.split("\n").map(e => e.replace(/\r$/, "").trimStart()).filter(e => "" !== e && !e.startsWith("#"));
        }
        clearCaches() {
          this.gitIgnoreCache.clear(), this.cursorIgnoreCache.clear(), this.gitRootCache.clear(), this.gitRemoteUrlCache.clear(), this.hasGitDirCache.clear(), this.gitParsedIgnoreCache.clear(), this.cursorParsedIgnoreCache.clear();
        }
        async handleCursorIgnoreCreated(e) {
          const t = (0, s.dirname)(e),
            r = await (0, ke.yR)(e),
            n = Ze.parseIgnoreRules(r);
          this.cursorIgnoreMapping[t] = n, this.cursorParsedIgnoreCache.delete(t), this.cursorIgnoreCache.clear();
        }
        async handleCursorIgnoreChanged(e) {
          const t = (0, s.dirname)(e),
            r = await (0, ke.yR)(e),
            n = Ze.parseIgnoreRules(r);
          this.cursorIgnoreMapping[t] = n, this.cursorParsedIgnoreCache.delete(t), this.cursorIgnoreCache.clear();
        }
        handleCursorIgnoreDeleted(e) {
          const t = (0, s.dirname)(e);
          this.cursorIgnoreMapping[t] = [], this.cursorParsedIgnoreCache.delete(t), this.cursorIgnoreCache.clear();
        }
        async findGitRootsForFile(e) {
          const t = (0, M.o1)(e),
            r = this.gitRootCache.get(t);
          if (void 0 !== r) return r;
          const o = [],
            i = [],
            a = [];
          let c = t;
          const l = (0, s.parse)(c).root;
          for (; c !== l;) {
            i.push(c), void 0 === this.hasGitDirCache.get(c) && a.push(c);
            const e = (0, s.dirname)(c);
            if (e === c) break;
            c = e;
          }
          if (a.length > 0) {
            const e = a.map(e => (0, n.access)((0, s.join)(e, ".git"), n.constants.F_OK).then(() => [e, !0]).catch(() => [e, !1])),
              t = await Promise.all(e);
            for (const [e, r] of t) this.hasGitDirCache.set(e, r);
          }
          for (const e of i) {
            !0 === this.hasGitDirCache.get(e) && o.push(e);
          }
          return this.gitRootCache.set(t, o), o;
        }
        async isRepoBlocked(e) {
          return this.checkRepoBlocked(e);
        }
        async checkRepoBlocked(e) {
          const t = await this.findGitRootsForFile(e),
            r = await this.teamSettingsService?.getTeamRepos();
          if (!r) return !1;
          const n = r.repos ?? [],
            o = r.disableLocalExecAllowlistEnforcement ? [] : r.allowedRepos ?? [];
          if (0 === n.length && 0 === o.length) return !1;
          if (0 === t.length) return this.checkNonRepoPathBlockedByAllowlist(e, o);
          let i = 0 === o.length,
            a = !1;
          for (const r of t) {
            let t;
            if (this.gitRemoteUrlCache.has(r) ? t = this.gitRemoteUrlCache.get(r) : (t = await $e((0, ge.q6)(), this.gitExecutor, r), void 0 !== t && this.gitRemoteUrlCache.set(r, t)), void 0 === t) continue;
            const c = t,
              l = (0, s.relative)(r, e) || ".";
            for (const e of n) if (this.doesRepoUrlMatch(e.url, c)) for (const t of e.patterns || []) if (this.matchGlob(t.pattern, l)) return !0;
            o.length > 0 && !a && (a = !0, i = o.some(e => this.doesRepoUrlMatch(e.url, c) && (e.patterns || []).some(e => this.matchGlob(e.pattern, l))));
          }
          return !i;
        }
        async checkNonRepoPathBlockedByAllowlist(e, t) {
          if (0 === t.length) return !1;
          const r = await this.getCursorDataDir();
          if ((0, M.ZU)({
            basePath: r,
            targetPath: e
          })) return !1;
          const n = this.getWorkspaceRelativePath(e);
          for (const e of t) if (this.isWildcardUrl(e.url)) {
            if ((e.patterns || []).some(e => this.matchGlob(e.pattern, n))) return !1;
          } else if (this.isPathPatternUrl(e.url) && this.matchGlob(e.url, n)) return !1;
          return !0;
        }
        isWildcardUrl(e) {
          return "*" === e.trim();
        }
        isPathPatternUrl(e) {
          return !(e.includes("://") || e.includes("github.com") || e.includes("gitlab.com") || e.includes("bitbucket.org") || e.includes("@"));
        }
        getWorkspaceRelativePath(e) {
          let t;
          for (const r of this.rootDirectories) (0, M.ZU)({
            basePath: r,
            targetPath: e
          }) && (void 0 === t || r.length > t.length) && (t = r);
          return void 0 !== t ? (0, M.oL)((0, s.relative)(t, e)) : (0, M.oL)(e);
        }
        getCursorDataDir() {
          return this.cursorDataDirPromise ??= (async () => {
            const e = (0, s.join)(fe.homedir(), ".cursor");
            return (await (0, M.DN)(e)) ?? e;
          })(), this.cursorDataDirPromise;
        }
        doesRepoUrlMatch(e, t) {
          e.trim().toLowerCase().replace(/\.git$/i, "");
          if (e.includes("*")) {
            if ("*" === e.trim()) return !0;
            const r = Ge(e).toLowerCase(),
              n = Ge(t).toLowerCase();
            return this.matchRepoUrlGlob(r, n);
          }
          return Ge(e).toLowerCase() === Ge(t).toLowerCase();
        }
        matchGlob(e, t) {
          const r = e.trim();
          if (!("." !== t && "" !== t || "**" !== r && "**/*" !== r)) return !0;
          try {
            return Ee(r, {
              dot: !0
            })(t);
          } catch {
            return r === t;
          }
        }
        matchRepoUrlGlob(e, t) {
          const r = e.trim();
          return !!this.matchGlob(r, t) || !!r.startsWith("*/") && this.matchGlob(`**/${r.slice(2)}`, t);
        }
        async getRepoBlockExcludeGlobs(e) {
          const t = await this.teamSettingsService?.getTeamRepos();
          if (!t?.repos?.length) return [];
          const r = await this.resolveLookupRoot(e),
            n = await this.getGitRepoMapping();
          if (0 === n.size) return [];
          const o = [];
          for (const [e, i] of n) {
            if (void 0 === i) continue;
            const n = this.normalizePathForComparison(e),
              a = this.normalizePathForComparison(r);
            let c = !1,
              l = "";
            if (a.startsWith(n) ? (c = !0, l = "") : n.startsWith(a) && (c = !0, l = (0, s.relative)(r, e)), !c) continue;
            const u = t.repos.filter(e => this.doesRepoUrlMatch(e.url, i));
            if (0 !== u.length) for (const e of u) for (const t of e.patterns || []) {
              const e = t.pattern.trim();
              if (!e) continue;
              let r;
              r = l ? (0, s.join)(l, e).replace(/\\/g, "/") : e, o.push(r), r.endsWith("/**") || o.push(`${r}/**`);
            }
          }
          return o;
        }
        normalizePathForComparison(e) {
          let t = e.replace(/\\/g, "/");
          return t.startsWith("/") && t.length > 2 && ":" === t[2] && (t = t.substring(1)), "win32" === process.platform && (t = t.toLowerCase()), t;
        }
        getGitRepoMapping() {
          return this.gitRepoMappingPromise || (this.gitRepoMappingPromise = this.initializeGitRepoMapping()), this.gitRepoMappingPromise;
        }
        async initializeGitRepoMapping() {
          const e = new Map(),
            t = [],
            r = ["**/node_modules/**", "**/.turbo/**", "**/.next/**", "**/.cache/**", "**/.pnpm/**", "**/.yarn/**", "**/dist/**", "**/build/**", "**/out/**", "**/target/**", "**/.vscode/**", "**/.idea/**", "**/venv/**", "**/__pycache__/**", "**/logs/**", "**/tmp/**", "**/temp/**"],
            o = (0, ge.q6)();
          for (const e of this.rootDirectories) {
            const i = (0, M.o1)(e);
            try {
              await (0, n.access)((0, s.join)(i, ".git"), n.constants.F_OK), t.includes(i) || t.push(i);
            } catch {}
            let a = (0, s.dirname)(i);
            const c = (0, s.parse)(a).root;
            for (; a !== c && "" !== a;) {
              try {
                await (0, n.access)((0, s.join)(a, ".git"), n.constants.F_OK), t.includes(a) || t.push(a);
              } catch {}
              const e = (0, s.dirname)(a);
              if (e === a) break;
              a = e;
            }
            try {
              const e = {
                  root: i,
                  includeGlobs: ["**/.git/config"],
                  excludeGlobs: [...r, ...We(i, this.scanEnvironment)],
                  noIgnoreVcs: !0,
                  source: "ignore_scan"
                },
                n = Ze.getRipwalkCache().walk(o, e);
              for await (const e of n.lines) {
                const r = (0, s.join)(i, e),
                  n = (0, s.dirname)(r),
                  o = (0, s.dirname)(n);
                t.includes(o) || t.push(o);
              }
            } catch {}
          }
          return await Promise.all(t.map(async t => {
            try {
              const r = await $e(o, this.gitExecutor, t);
              e.set(t, r);
            } catch {
              e.set(t, void 0);
            }
          })), e;
        }
      }
      Ze.promiseQueue = new Se.TJ({
        max: Xe
      });
      var et = r(77598),
        tt = r(82142),
        rt = r(64500),
        nt = r(87199),
        st = r(68503);
      const ot = 1048576,
        it = 52428800;
      var at = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        ct = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const lt = (0, E.h)("local-exec:shell-core"),
        ut = "win32" === process.platform,
        dt = ["CURSOR_CONVERSATION_ID", "CURSOR_REQUEST_ID", "CURSOR_AGENT_STORE_FILES_DIR", "CURSOR_AGENT_STORE_SHARED_PATHS"];
      function pt(e) {
        return `'${e.replace(/'/g, "'\\''")}'`;
      }
      const mt = ["eval-cursorbench", "cursorbench", "sand-eval", "eval-harness"];
      function ht(e) {
        return mt.some(t => e.includes(t)) ? (0, et.createHash)("sha256").update(e).digest("hex") : e;
      }
      function ft(e, t) {
        return e[t] ?? process.env[t];
      }
      const gt = /^[A-Za-z_][A-Za-z0-9_]*$/,
        yt = /CURSOR_SANDBOX/i;
      function wt(e) {
        return gt.test(e) && !yt.test(e);
      }
      function vt(e, t) {
        const r = void 0 === e ? [] : [...e];
        return r.includes(t) || r.push(t), r;
      }
      function _t(e, t) {
        const r = ft(t, "CURSOR_AGENT_STORE_FILES_DIR"),
          n = function (e) {
            if (void 0 === e) return [];
            try {
              const t = JSON.parse(e);
              if ("object" != typeof t || null === t) return [];
              const r = [];
              for (const e of Object.values(t)) "object" == typeof e && null !== e && "path" in e && "readOnly" in e && "string" == typeof e.path && "boolean" == typeof e.readOnly && r.push({
                path: e.path,
                readOnly: e.readOnly
              });
              return r;
            } catch {
              return [];
            }
          }(ft(t, "CURSOR_AGENT_STORE_SHARED_PATHS"));
        if (void 0 === r && 0 === n.length) return e;
        const s = e?.perUser,
          o = e?.perRepo ?? e?.perUser ?? e?.teamAdmin;
        if ("workspace_readwrite" !== o?.type && "workspace_readonly" !== o?.type) return e;
        const i = s?.type === o.type ? {
          ...s
        } : {
          type: o.type
        };
        var a;
        void 0 !== r && (a = r, "workspace_readwrite" !== i.type ? i.additionalReadonlyPaths = vt(i.additionalReadonlyPaths, a) : i.additionalReadwritePaths = vt(i.additionalReadwritePaths, a));
        for (const e of n) e.readOnly || "workspace_readwrite" !== i.type ? i.additionalReadonlyPaths = vt(i.additionalReadonlyPaths, e.path) : i.additionalReadwritePaths = vt(i.additionalReadwritePaths, e.path);
        return {
          ...e,
          perUser: i
        };
      }
      class bt extends Error {
        constructor(e) {
          super(`working directory does not exist: ${e}; the command did not run`), this.name = "WorkingDirectoryMissingError";
        }
      }
      class St {
        constructor(e, t, r, n, s, o, i = !1) {
          this.executor = e, this.workspacePath = t, this.projectDir = r, this.shellOutputBackpressureOptions = n, this.extraEnvProvider = s, this.powershellUtf8Console = o, this.keepBackgroundJobs = i, this.conversationExecutors = new Map();
        }
        executorFor(e) {
          if (!e) return this.executor;
          let t = this.conversationExecutors.get(e);
          return void 0 === t && (t = this.executor.clone(this.workspacePath), this.conversationExecutors.set(e, t)), t;
        }
        async *execute(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            at(r, (0, I.VI)(e.withName("ShellCoreExecutor.execute")), !1);
            const o = performance.now(),
              i = this.executorFor(t.conversationId),
              a = t.workingDirectory || (await i.getCwd()),
              c = (0, M.o1)(a, this.workspacePath);
            if (!(0, nt.$f)(c) && !(await async function (e) {
              try {
                return (await (0, n.stat)(e)).isDirectory();
              } catch (e) {
                const t = e.code;
                if ("ENOENT" === t || "ENOTDIR" === t) return !1;
                throw e;
              }
            }(c))) {
              if (c !== (0, M.o1)(await i.getCwd(), this.workspacePath)) throw new bt(c);
              return yield {
                type: "stderr",
                data: `The shell's working directory no longer exists: ${c}. The command did not run. Re-run it with working_directory set to an existing directory.\n`
              }, void (yield {
                type: "exit",
                code: 1,
                aborted: !1,
                localExecutionTimeMs: Math.round(performance.now() - o)
              });
            }
            let l,
              u,
              d = 0,
              p = 0,
              m = !1,
              h = !1,
              f = !1;
            t.fileOutputThresholdBytes && this.projectDir && (l = {
              buffer: "",
              lineCount: 0,
              size: 0,
              threshold: Number(t.fileOutputThresholdBytes)
            });
            const g = t.signal,
              y = {
                CURSOR_AGENT: "1"
              };
            t.conversationId && (y.CURSOR_CONVERSATION_ID = (0, st.sh)(t.conversationId)), t.requestId && (y.CURSOR_REQUEST_ID = t.requestId), this.projectDir && (y.AGENT_TRANSCRIPTS = s.join(this.projectDir, st.O2));
            const w = this.extraEnvProvider?.(e, t);
            void 0 !== w && Object.assign(y, w);
            const v = t.requestScopedEnv ?? {};
            for (const [e, t] of Object.entries(v)) void 0 !== t && wt(e) && (y[e] = t);
            const _ = y.CURSOR_REQUEST_ID;
            void 0 !== _ && (y.CURSOR_REQUEST_ID = ht(_)), function (e, t) {
              const r = Object.keys(t).filter(e => wt(e) && !dt.includes(e)),
                n = `builtin unset ${[...dt, ...r].join(" ")} 2>/dev/null || true`,
                s = [];
              for (const t of dt) {
                const r = ft(e, t);
                void 0 !== r && s.push(`builtin export ${t}=${pt(r)}`);
              }
              for (const e of r) {
                const r = t[e];
                void 0 !== r && s.push(`builtin export ${e}=${pt(r)}`);
              }
              const o = e.__CURSOR_SANDBOX_ENV_RESTORE?.trim(),
                i = process.env.__CURSOR_SANDBOX_ENV_RESTORE?.trim();
              e.__CURSOR_SANDBOX_ENV_RESTORE = [n, i, o, ...s].filter(e => void 0 !== e && "" !== e).join("; ");
            }(y, v), void 0 !== y.__CURSOR_SANDBOX_ENV_RESTORE && (y.__CURSOR_SANDBOX_ENV_RESTORE = function (e, t) {
              let r = e;
              for (const e of t) {
                if (null == e || 0 === e.length) continue;
                const t = ht(e);
                t !== e && (r = r.split(e).join(t));
              }
              return r;
            }(y.__CURSOR_SANDBOX_ENV_RESTORE, [t.requestId, _, v.CURSOR_REQUEST_ID, process.env.CURSOR_REQUEST_ID]));
            const b = _t(t.sandboxPolicy, y),
              S = (0, P.CG)(b ?? P.BM);
            b && (yield {
              type: "start",
              sandboxed: "workspace_readonly" === S || "workspace_readwrite" === S
            }), t.askpassConfig && !ut && (y.SUDO_ASKPASS = t.askpassConfig.helperPath, y.CURSOR_ASKPASS_SOCKET = t.askpassConfig.socketPath, y.CURSOR_ASKPASS_SECRET = t.askpassConfig.secret);
            let k = 0,
              E = "";
            for await (const r of i.execute(e, t.command, {
              signal: g,
              workingDirectory: c,
              env: y,
              sandboxPolicy: b,
              sandboxWorkspaceRoot: this.workspacePath,
              pipeStdin: t.pipeStdin ?? !1,
              keepBackgroundJobs: this.keepBackgroundJobs,
              bufferOutputEvents: this.shellOutputBackpressureOptions?.bufferOutputEvents,
              outputLimiterOptions: this.shellOutputBackpressureOptions?.outputLimiterOptions,
              powershellUtf8Console: this.powershellUtf8Console
            })) {
              if (k = 0, E = "", "stdout" === r.type || "stderr" === r.type) if (E = r.data.toString(), k = r.data.length, l && l.size + k > tt.Ol) l.truncated = !0;else if (l && !l.truncated) if (l.size += k, l.lineCount += E.split("\n").length - 1, l.file) l.file.write(E);else if (l.buffer += E, l.size > l.threshold) {
                const e = s.join(this.projectDir, tt.YW);
                l.path = s.join(e, `${(0, et.randomUUID)()}.txt`), await (0, n.mkdir)(s.dirname(l.path), {
                  recursive: !0
                }), l.file = (0, x.createWriteStream)(l.path), l.file.on("error", e => {
                  u ??= e;
                }), l.file.write(l.buffer), l.buffer = "";
              }
              switch (r.type) {
                case "stdout":
                  m || (d + k > ot ? (m = !0, yield {
                    type: "stdout_trimmed"
                  }) : (d += k, yield {
                    type: "stdout",
                    data: E
                  }));
                  break;
                case "suppressed_output":
                  f || (f = !0, yield {
                    type: "stdout",
                    data: P.Ls
                  });
                  break;
                case "stderr":
                  h || (p + k > ot ? (h = !0, yield {
                    type: "stderr_trimmed"
                  }) : (p += k, yield {
                    type: "stderr",
                    data: E
                  }));
                  break;
                case "exit":
                  {
                    const e = Math.max(0, Math.round(performance.now() - o));
                    let t;
                    if (l?.file) {
                      if (l.truncated) {
                        const e = `\n... (output truncated at ${l.size} bytes) ...\n`;
                        l.file.write(e), l.size += e.length, l.lineCount += e.split("\n").length - 1;
                      }
                      const e = await new Promise(e => l.file.end(e));
                      u ??= e ?? void 0, u ? (await (0, n.rm)(l.path, {
                        force: !0
                      }), yield {
                        type: "stderr",
                        data: `\nThe full output could not be saved to ${l.path}: ${u.message}\n`
                      }) : t = new rt.pV({
                        filePath: l.path,
                        sizeBytes: BigInt(l.size),
                        lineCount: BigInt(l.lineCount)
                      });
                    }
                    yield {
                      type: "exit",
                      code: r.code,
                      signal: r.signal,
                      aborted: r.aborted,
                      outputLocation: t,
                      localExecutionTimeMs: e
                    };
                    break;
                  }
                case "stdin_ready":
                  yield {
                    type: "stdin_ready",
                    stdin: r.stdin,
                    pid: r.pid
                  };
                  break;
                case "sandbox_denies":
                  yield {
                    type: "sandbox_denies",
                    events: r.events
                  };
              }
            }
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            ct(r);
          }
        }
        async getCwd(e) {
          return this.executorFor(e).getCwd();
        }
        getWorkspacePath() {
          if (!this.workspacePath) throw new Error("Workspace path is not configured");
          return this.workspacePath;
        }
      }
      class kt {
        constructor(e, t) {
          this.innerExecutor = e, this.shellManager = t;
        }
        async *execute(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            at(r, (0, I.VI)(e.withName("ManagedShellCoreExecutor.execute")), !1);
            lt.info(e, "Executing shell command", {
              command: t.command,
              workingDirectory: t.workingDirectory,
              toolCallId: t.toolCallId
            });
            let n = null;
            t.toolCallId && (n = this.shellManager.getOrCreateShellEmitter(t.toolCallId));
            for await (const r of this.innerExecutor.execute(e, t)) {
              if (n) switch (r.type) {
                case "stdin_ready":
                  n.emit({
                    type: "stdin_ready",
                    stdin: r.stdin,
                    pid: r.pid
                  });
                  break;
                case "start":
                  n.emit({
                    type: "start",
                    sandboxed: r.sandboxed
                  });
                  break;
                case "stdout":
                  n.emit({
                    type: "stdout",
                    data: r.data
                  });
                  break;
                case "stderr":
                  n.emit({
                    type: "stderr",
                    data: r.data
                  });
                  break;
                case "exit":
                  n.emit({
                    type: "exit",
                    code: r.code ?? -1,
                    aborted: r.aborted
                  });
              }
              yield r;
            }
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            ct(r);
          }
        }
        async getCwd(e) {
          return this.innerExecutor.getCwd(e);
        }
        getWorkspacePath() {
          return this.innerExecutor.getWorkspacePath();
        }
      }
      class xt {
        constructor(e, t) {
          this.innerExecutor = e, this.askpassConfig = t;
        }
        async *execute(e, t) {
          const r = {
            ...t,
            askpassConfig: t.askpassConfig ?? this.askpassConfig
          };
          yield* this.innerExecutor.execute(e, r);
        }
        async getCwd(e) {
          return this.innerExecutor.getCwd(e);
        }
        getWorkspacePath() {
          return this.innerExecutor.getWorkspacePath();
        }
      }
      async function Et(e, t) {
        switch (e.type) {
          case "needsApproval":
            return t.onNeedsApproval(e.approvalReason, e.approvalDetails);
          case "userRejected":
            return t.onUserRejected(e.reason);
          case "cursorIgnore":
            return t.onPermissionDenied("Blocked by cursor ignore");
          case "permissionsConfig":
            return t.onPermissionDenied("Blocked by permissions configuration", {
              isReadonly: e.isReadonly
            });
          case "cursorFiles":
            return t.onPermissionDenied("Blocked by cursor files protection");
          case "adminBlock":
            return t.onPermissionDenied("Blocked by admin repository block");
          case "adminCommandDenylist":
            return t.onPermissionDenied(me(e.pattern));
          case "unsafeResolution":
            return t.onPermissionDenied(e.message);
          default:
            {
              const t = e;
              throw new Error(`Unhandled block reason type: ${JSON.stringify(t)}`);
            }
        }
      }