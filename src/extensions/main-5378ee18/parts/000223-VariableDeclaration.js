var v7 = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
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
        w7 = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      let b7;
      function _7({
        root: e,
        searchPaths: t = [],
        includeGlobs: r = [],
        excludeGlobs: n = [],
        caseSensitive: o = !1,
        cursorIgnoreFiles: s = [],
        sandboxPolicy: i = {
          type: "insecure_none"
        },
        noIgnoreVcs: a = !1,
        followSymlinks: l = !1
      }) {
        return JSON.stringify({
          root: e,
          searchPaths: t,
          includeGlobs: r,
          excludeGlobs: n,
          caseSensitive: o,
          cursorIgnoreFiles: s,
          sandboxPolicy: i,
          noIgnoreVcs: a,
          followSymlinks: l
        });
      }
      class S7 {
        constructor(e = () => function (e = process.env) {
          if (void 0 !== b7) return b7;
          const t = e.CURSOR_RIPWALK_CACHE_TTL_MS?.trim();
          if (void 0 !== t && "" !== t) {
            const e = Number(t);
            if (Number.isFinite(e) && e > 0) return e;
          }
          return 2e4;
        }()) {
          this.cache = new u7({
            ttlMs: e
          });
        }
        clear() {
          this.cache.clear();
        }
        delete(e) {
          this.cache.delete(_7(e));
        }
        walk(e, t) {
          const r = _7(t);
          let n,
            o = !1,
            s = !1;
          const i = new Promise(e => {
              n = e;
            }),
            a = e => {
              s || (s = !0, n(e));
            },
            l = async function* () {
              const n = this.cache.get(r);
              if (void 0 !== n) {
                const t = {
                  stack: [],
                  error: void 0,
                  hasError: !1
                };
                try {
                  const s = v7(t, g7(e.signal), !1),
                    i = await Promise.race([n.linesPromise.then(e => ({
                      type: "lines",
                      lines: e
                    }), e => ({
                      type: "error",
                      error: e
                    })), s.aborted.then(() => ({
                      type: "aborted"
                    }))]);
                  if ("aborted" === i.type) return o = !0, void a(!0);
                  if ("lines" === i.type) return a(!1), void (yield* i.lines);
                  this.cache.get(r) === n && this.cache.delete(r);
                } catch (e) {
                  t.error = e, t.hasError = !0;
                } finally {
                  w7(t);
                }
              }
              let s, i;
              const l = {
                linesPromise: new Promise((e, t) => {
                  s = e, i = t;
                })
              };
              l.linesPromise.catch(() => {}), this.cache.set(r, l);
              const c = [];
              let u,
                d = !1;
              try {
                const r = y7(e, t);
                for await (const e of r.lines) c.push(e), yield e;
                if (await r.didTimeout) return o = !0, u = new Error("Ripwalk aborted before cacheable result was available"), void a(!0);
                d = !0;
              } catch (e) {
                throw u = e, e;
              } finally {
                d ? s?.(c) : (this.cache.get(r) === l && this.cache.delete(r), i?.(u ?? new Error("Ripwalk terminated before cacheable result was available"))), o || a(!1);
              }
            }.bind(this);
          return {
            lines: l(),
            didTimeout: i
          };
        }
      }
      const x7 = "cursor.com",
        k7 = "staging.cursor.com";
      const T7 = [{
        stage: "prod",
        gitHost: "origin.cursor.com",
        apiHost: "api.origin.cursor.com",
        internalHost: "origin-prod.internal.cursor.com",
        prIdentityHost: x7
      }, {
        stage: "staging",
        gitHost: "origin-staging.cursor.com",
        apiHost: "api.origin-staging.cursor.com",
        internalHost: "origin-staging.internal.cursor.com",
        prIdentityHost: k7
      }, {
        stage: "test",
        gitHost: "origin-test.cursor.com",
        apiHost: "api.origin-test.cursor.com",
        internalHost: "origin-test.internal.cursor.com",
        prIdentityHost: void 0
      }];
      new Map(T7.map(e => [e.gitHost, e.apiHost])), new Map(T7.map(e => [e.apiHost, e.gitHost])), new Map(T7.map(e => [e.apiHost, e.internalHost]));
      const E7 = new Map(T7.flatMap(e => void 0 === e.prIdentityHost ? [] : [[e.prIdentityHost, e.gitHost]]));
      function C7(e) {
        let t = e.length;
        for (; t > 0 && 47 === e.charCodeAt(t - 1);) t--;
        const r = e.slice(0, t).replace(/\.git$/i, "");
        return r && "/" !== r ? r.startsWith("/") ? r : `/${r}` : "";
      }
      new Map();
      const I7 = function (e) {
        const t = T7.find(t => t.stage === e);
        if (void 0 === t) throw new Error(`unknown Origin stage: ${e}`);
        return t;
      }("prod").gitHost;
      function A7(e) {
        return /^origin(-[a-z0-9]+)?\.cursor\.com$/i.test(e);
      }
      new Map([...E7, ["www.cursor.com", I7]]);
      function P7(e) {
        let t = e.trim();
        if ("" !== t) {
          t.startsWith("git@") ? t = `https://${t.slice(4).replace(":", "/")}` : /^[a-z][a-z0-9+.-]*:\/\//i.test(t) && !/^https?:\/\//i.test(t) ? t = t.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "https://") : /^https?:\/\//i.test(t) || (t = `https://${t}`);
          try {
            return new URL(t);
          } catch {
            return;
          }
        }
      }
      const M7 = new Map();
      function R7(e) {
        if (void 0 === e) return;
        if (M7.has(e)) return M7.get(e);
        const t = function (e) {
          const t = e ? P7(e) : void 0;
          if (void 0 === t || !A7(t.hostname)) return;
          const r = C7(t.pathname).split("/").filter(Boolean),
            n = 3 === r.length && "git" === r[0]?.toLowerCase(),
            o = 2 === r.length && "git" !== r[0]?.toLowerCase();
          if (!n && !o) return;
          const s = n ? r[1] : r[0],
            i = n ? r[2] : r[1];
          if (!s || !i) return;
          return Object.freeze({
            hostname: t.hostname,
            owner: s,
            name: i
          });
        }(e);
        return M7.size >= 2048 && M7.clear(), M7.set(e, t), t;
      }
      function O7(e) {
        const t = R7(e);
        return void 0 === t ? void 0 : {
          owner: t.owner,
          name: t.name
        };
      }
      new Set(["github.com", "www.github.com"]);
      function D7(e) {
        return void 0 !== O7(e);
      }
      new RegExp("^tmp-[0-9a-f]{16}$");
      async function N7(e, t, r) {
        try {
          return (await t.exec(e, r, ["config", "--get", "remote.origin.url"], {
            caller: "getGitRemoteUrl"
          })).stdout.trim();
        } catch {
          return;
        }
      }
      function F7(e) {
        let t = e.trim();
        t.startsWith("git@") && (t = `https://${t.slice(4).replace(":", "/")}`), /^[a-z][a-z0-9+.-]*:\/\//i.test(t) && !/^https?:\/\//i.test(t) && (t = t.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "https://")), /^https?:\/\//i.test(t) || (t = `https://${t}`);
        try {
          const e = new URL(t),
            r = e.pathname.replace(/\/+$/, "").replace(/\.git$/i, "").replace(/\/+$/, "");
          return e.hostname + r;
        } catch {
          return t = t.replace(/^https?:\/\//i, ""), t = t.replace(/[?#].*$/, ""), t = t.replace(/\/+$/, ""), t = t.replace(/\.git$/i, ""), t = t.replace(/\/+$/, ""), t;
        }
      }
      const L7 = ["**/node_modules/**", "**/.git/**", "**/.turbo/**", "**/.next/**", "**/.cache/**", "**/.pnpm/**", "**/.yarn/**", "**/dist/**", "**/build/**", "**/out/**", "**/target/**", "**/.vscode/**", "**/.idea/**", "**/venv/**", "**/__pycache__/**", "**/logs/**", "**/tmp/**", "**/temp/**"];
      function U7(e, t) {
        return L8(e, t).map(t => `/${xn.posix.relative(e, t)}`);
      }
      const B7 = [".gitignore", ".cursorignore"];
      async function $7(e) {
        if (!(0, xn.isAbsolute)(e)) return null;
        const t = await (0, P8.DN)(e);
        return null === t ? null : t;
      }
      const q7 = Math.min(8, Math.max(1, Math.floor(Sn.availableParallelism() / 2)));
      class j7 {
        constructor(e, t, r, n, o, s) {
          this.gitExecutor = e, this.gitIgnoreMapping = t, this.cursorIgnoreMapping = r, this.teamSettingsService = n, this.rootDirectories = o, this.scanEnvironment = s, this.gitIgnoreCache = new Oh.q({
            max: 2e3
          }), this.cursorIgnoreCache = new Oh.q({
            max: 2e3
          }), this.gitRootCache = new Oh.q({
            max: 1e3
          }), this.gitRemoteUrlCache = new Oh.q({
            max: 200
          }), this.hasGitDirCache = new Oh.q({
            max: 1e3
          }), this.gitParsedIgnoreCache = new Map(), this.cursorParsedIgnoreCache = new Map(), this.unwalkedFolders = o.flatMap(e => L8(e, s));
        }
        static getRipwalkCache() {
          return j7.ripwalkCache ??= new S7(), j7.ripwalkCache;
        }
        getIgnoreInstance(e, t, r) {
          let n = r.get(e);
          return n || (n = l7().add(t), r.set(e, n)), n;
        }
        hasNoWorkspaceFolders() {
          return 0 === Object.keys(this.gitIgnoreMapping).length && 0 === Object.keys(this.cursorIgnoreMapping).length;
        }
        async resolveLookupRoot(e) {
          return (await (0, P8.DN)(e)) ?? (0, P8.o1)(e);
        }
        static async init(e, t, r, n, o = {
          platform: process.platform,
          homeDirectory: Sn.homedir()
        }) {
          const s = {
              ...o,
              homeDirectory: (await (0, P8.DN)(o.homeDirectory)) ?? o.homeDirectory
            },
            i = await (0, au.PH)(r, async e => {
              const t = await (0, P8.DN)(e);
              return null === t ? (console.warn(`[IgnoreService] Cannot resolve workspace root, using as-is: ${e}`), e) : t;
            }),
            a = {},
            l = {},
            c = (await (0, au.PH)(i, async r => {
              const n = await async function (e, t, r) {
                try {
                  return (await t.exec(e, r, ["rev-parse", "--show-toplevel"], {
                    caller: "findGitRoot"
                  })).stdout.trim();
                } catch {
                  return null;
                }
              }(e, t, r);
              return null !== n && L8(n, s).length > 0 ? r : n;
            })).filter(e => null !== e);
          return c.length > 0 && (await Promise.all([j7.initializeIgnoreMapping(c, ".gitignore", a, s), j7.initializeIgnoreMapping(i, ".cursorignore", l, s)])), new j7(t, a, l, n, i, s);
        }
        static async preloadHierarchy(e, t, r, n) {
          let o = (0, P8.o1)(e);
          const s = (0, xn.parse)(o).root;
          for (; o !== s;) {
            if (n?.has(o)) {
              const e = (0, xn.dirname)(o);
              if (e === o) break;
              o = e;
              continue;
            }
            void 0 === r[o] && (await j7.handleHierarchyIgnore(o, t, r)), n?.add(o);
            const e = (0, xn.dirname)(o);
            if (e === o) break;
            o = e;
          }
        }
        static async handleHierarchyIgnore(e, t, r) {
          const n = (0, xn.join)(e, t);
          try {
            await (0, ZW.access)(n, ZW.constants.F_OK);
            const t = await Q8(n),
              o = j7.parseIgnoreRules(t);
            r[e] = o;
          } catch (o) {
            "ENOENT" === o.code || console.error(`Error reading ${t} file at ${n}:`, o), r[e] = [];
          }
        }
        static async initializeIgnoreMapping(e, t, r, n) {
          try {
            const o = j7.deduplicateRootDirectories(e),
              s = await j7.promiseQueue.enqueueList(o, e => j7.findFilesWithRipgrep(e, t, n)),
              i = Array.from(s.values()).flat();
            await Promise.all(i.map(async e => {
              try {
                const t = await Q8(e),
                  n = j7.parseIgnoreRules(t),
                  o = (0, xn.dirname)(e);
                r[o] = n;
              } catch (r) {
                console.error(`Error processing ${t} file at ${e}:`, r);
              }
            }));
            const a = new Set();
            for (const e of o) await j7.preloadHierarchy(e, t, r, a);
          } catch (e) {
            console.error(`Error initializing ignore mapping for ${t}:`, e);
          }
        }
        static async findFilesWithRipgrep(e, t, r) {
          const n = (0, yt.q6)(),
            o = [],
            s = {
              root: e,
              includeGlobs: B7.map(e => `**/${e}`),
              excludeGlobs: [...L7, ...U7(e, r)],
              source: "ignore_scan"
            },
            i = j7.getRipwalkCache().walk(n, s);
          for await (const r of i.lines) (0, xn.basename)(r) === t && o.push((0, xn.join)(e, r));
          return o;
        }
        async handleManualLookupWhenNoWorkspaceDirs(e, t) {
          const r = {};
          let n = (0, xn.dirname)(e);
          const o = (0, xn.parse)(n).root;
          for (;;) {
            const e = (0, xn.join)(n, t);
            try {
              const t = await Q8(e),
                o = j7.parseIgnoreRules(t);
              o.length > 0 && (r[n] = o);
            } catch {}
            if (n === o) break;
            n = (0, xn.dirname)(n);
          }
          return this.testIgnored(e, r, (e, t) => l7().add(t));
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
          return this.unwalkedFolders.some(e => (0, P8.ZU)({
            basePath: t ? e.toLowerCase() : e,
            targetPath: r
          }));
        }
        async populateHierarchyIfNeeded(e, t, r) {
          let n = (0, xn.dirname)((0, P8.o1)(e));
          const o = [],
            s = (0, xn.parse)(n).root;
          for (; n !== s;) {
            const e = this.isInUnwalkedFolder(n);
            if (!e && this.rootDirectories.some(e => (0, P8.ZU)({
              basePath: e,
              targetPath: n
            }))) {
              n = (0, xn.dirname)(n);
              continue;
            }
            if (void 0 === r[n]) o.push(n);else if (!e) break;
            const t = (0, xn.dirname)(n);
            if (t === n) break;
            n = t;
          }
          o.length > 0 && (await j7.promiseQueue.enqueueList(o, e => j7.handleHierarchyIgnore(e, t, r)), ".gitignore" === t ? this.gitIgnoreCache.clear() : this.cursorIgnoreCache.clear());
        }
        testIgnored(e, t, r) {
          for (const [n, o] of Object.entries(t)) {
            if (0 === o.length) continue;
            if (!(0, P8.ZU)({
              basePath: n,
              targetPath: e
            })) continue;
            const t = (0, xn.relative)(n, e);
            if ("" === t) continue;
            const s = r(n, o),
              i = (0, P8.oL)(t),
              a = s.test(i);
            if (a.ignored && !a.unignored) return !0;
            const l = s.test(`${i}/`);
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
          for (const [e, n] of Object.entries(this.cursorIgnoreMapping)) {
            if (0 === n.length) continue;
            if (!(0, P8.ZU)({
              basePath: t,
              targetPath: e
            })) continue;
            const o = (0, xn.join)(e, ".cursorignore");
            try {
              await (0, ZW.access)(o), r.push(o);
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
          const t = [...e.map(e => (0, P8.o1)(e))].sort((e, t) => e.length - t.length),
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
          const t = (0, xn.dirname)(e),
            r = await Q8(e),
            n = j7.parseIgnoreRules(r);
          this.cursorIgnoreMapping[t] = n, this.cursorParsedIgnoreCache.delete(t), this.cursorIgnoreCache.clear();
        }
        async handleCursorIgnoreChanged(e) {
          const t = (0, xn.dirname)(e),
            r = await Q8(e),
            n = j7.parseIgnoreRules(r);
          this.cursorIgnoreMapping[t] = n, this.cursorParsedIgnoreCache.delete(t), this.cursorIgnoreCache.clear();
        }
        handleCursorIgnoreDeleted(e) {
          const t = (0, xn.dirname)(e);
          this.cursorIgnoreMapping[t] = [], this.cursorParsedIgnoreCache.delete(t), this.cursorIgnoreCache.clear();
        }
        async findGitRootsForFile(e) {
          const t = (0, P8.o1)(e),
            r = this.gitRootCache.get(t);
          if (void 0 !== r) return r;
          const n = [],
            o = [],
            s = [];
          let i = t;
          const a = (0, xn.parse)(i).root;
          for (; i !== a;) {
            o.push(i), void 0 === this.hasGitDirCache.get(i) && s.push(i);
            const e = (0, xn.dirname)(i);
            if (e === i) break;
            i = e;
          }
          if (s.length > 0) {
            const e = s.map(e => (0, ZW.access)((0, xn.join)(e, ".git"), ZW.constants.F_OK).then(() => [e, !0]).catch(() => [e, !1])),
              t = await Promise.all(e);
            for (const [e, r] of t) this.hasGitDirCache.set(e, r);
          }
          for (const e of o) {
            !0 === this.hasGitDirCache.get(e) && n.push(e);
          }
          return this.gitRootCache.set(t, n), n;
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
          let s = 0 === o.length,
            i = !1;
          for (const r of t) {
            let t;
            if (this.gitRemoteUrlCache.has(r) ? t = this.gitRemoteUrlCache.get(r) : (t = await N7((0, yt.q6)(), this.gitExecutor, r), void 0 !== t && this.gitRemoteUrlCache.set(r, t)), void 0 === t) continue;
            const a = t,
              l = (0, xn.relative)(r, e) || ".";
            for (const e of n) if (this.doesRepoUrlMatch(e.url, a)) for (const t of e.patterns || []) if (this.matchGlob(t.pattern, l)) return !0;
            o.length > 0 && !i && (i = !0, s = o.some(e => this.doesRepoUrlMatch(e.url, a) && (e.patterns || []).some(e => this.matchGlob(e.pattern, l))));
          }
          return !s;
        }
        async checkNonRepoPathBlockedByAllowlist(e, t) {
          if (0 === t.length) return !1;
          const r = await this.getCursorDataDir();
          if ((0, P8.ZU)({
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
          for (const r of this.rootDirectories) (0, P8.ZU)({
            basePath: r,
            targetPath: e
          }) && (void 0 === t || r.length > t.length) && (t = r);
          return void 0 !== t ? (0, P8.oL)((0, xn.relative)(t, e)) : (0, P8.oL)(e);
        }
        getCursorDataDir() {
          return this.cursorDataDirPromise ??= (async () => {
            const e = (0, xn.join)(Sn.homedir(), ".cursor");
            return (await (0, P8.DN)(e)) ?? e;
          })(), this.cursorDataDirPromise;
        }
        doesRepoUrlMatch(e, t) {
          e.trim().toLowerCase().replace(/\.git$/i, "");
          if (e.includes("*")) {
            if ("*" === e.trim()) return !0;
            const r = F7(e).toLowerCase(),
              n = F7(t).toLowerCase();
            return this.matchRepoUrlGlob(r, n);
          }
          return F7(e).toLowerCase() === F7(t).toLowerCase();
        }
        matchGlob(e, t) {
          const r = e.trim();
          if (!("." !== t && "" !== t || "**" !== r && "**/*" !== r)) return !0;
          try {
            return c7(r, {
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
          for (const [e, s] of n) {
            if (void 0 === s) continue;
            const n = this.normalizePathForComparison(e),
              i = this.normalizePathForComparison(r);
            let a = !1,
              l = "";
            if (i.startsWith(n) ? (a = !0, l = "") : n.startsWith(i) && (a = !0, l = (0, xn.relative)(r, e)), !a) continue;
            const c = t.repos.filter(e => this.doesRepoUrlMatch(e.url, s));
            if (0 !== c.length) for (const e of c) for (const t of e.patterns || []) {
              const e = t.pattern.trim();
              if (!e) continue;
              let r;
              r = l ? (0, xn.join)(l, e).replace(/\\/g, "/") : e, o.push(r), r.endsWith("/**") || o.push(`${r}/**`);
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
            n = (0, yt.q6)();
          for (const e of this.rootDirectories) {
            const o = (0, P8.o1)(e);
            try {
              await (0, ZW.access)((0, xn.join)(o, ".git"), ZW.constants.F_OK), t.includes(o) || t.push(o);
            } catch {}
            let s = (0, xn.dirname)(o);
            const i = (0, xn.parse)(s).root;
            for (; s !== i && "" !== s;) {
              try {
                await (0, ZW.access)((0, xn.join)(s, ".git"), ZW.constants.F_OK), t.includes(s) || t.push(s);
              } catch {}
              const e = (0, xn.dirname)(s);
              if (e === s) break;
              s = e;
            }
            try {
              const e = {
                  root: o,
                  includeGlobs: ["**/.git/config"],
                  excludeGlobs: [...r, ...U7(o, this.scanEnvironment)],
                  noIgnoreVcs: !0,
                  source: "ignore_scan"
                },
                s = j7.getRipwalkCache().walk(n, e);
              for await (const e of s.lines) {
                const r = (0, xn.join)(o, e),
                  n = (0, xn.dirname)(r),
                  s = (0, xn.dirname)(n);
                t.includes(s) || t.push(s);
              }
            } catch {}
          }
          return await Promise.all(t.map(async t => {
            try {
              const r = await N7(n, this.gitExecutor, t);
              e.set(t, r);
            } catch {
              e.set(t, void 0);
            }
          })), e;
        }
      }
      j7.promiseQueue = new au.TJ({
        max: q7
      });
      r(87199);
      "function" == typeof SuppressedError && SuppressedError;
      (0, dt.h)("local-exec:shell-core"), process.platform;
      Error;
      "function" == typeof SuppressedError && SuppressedError;
      (0, dt.h)("local-exec:background-shell");
      const J7 = (e, t, r) => {
          const n = e instanceof RegExp ? z7(e, r) : e,
            o = t instanceof RegExp ? z7(t, r) : t,
            s = null !== n && null != o && H7(n, o, r);
          return s && {
            start: s[0],
            end: s[1],
            pre: r.slice(0, s[0]),
            body: r.slice(s[0] + n.length, s[1]),
            post: r.slice(s[1] + o.length)
          };
        },
        z7 = (e, t) => {
          const r = t.match(e);
          return r ? r[0] : null;
        },
        H7 = (e, t, r) => {
          let n,
            o,
            s,
            i,
            a,
            l = r.indexOf(e),
            c = r.indexOf(t, l + 1),
            u = l;
          if (l >= 0 && c > 0) {
            if (e === t) return [l, c];
            for (n = [], s = r.length; u >= 0 && !a;) {
              if (u === l) n.push(u), l = r.indexOf(e, u + 1);else if (1 === n.length) {
                const e = n.pop();
                void 0 !== e && (a = [e, c]);
              } else o = n.pop(), void 0 !== o && o < s && (s = o, i = c), c = r.indexOf(t, u + 1);
              u = l < c && l >= 0 ? l : c;
            }
            n.length && void 0 !== i && (a = [s, i]);
          }
          return a;
        },
        W7 = "\0SLASH" + Math.random() + "\0",
        G7 = "\0OPEN" + Math.random() + "\0",
        Y7 = "\0CLOSE" + Math.random() + "\0",
        V7 = "\0COMMA" + Math.random() + "\0",
        K7 = "\0PERIOD" + Math.random() + "\0",
        Z7 = new RegExp(W7, "g"),
        X7 = new RegExp(G7, "g"),
        Q7 = new RegExp(Y7, "g"),
        e9 = new RegExp(V7, "g"),
        t9 = new RegExp(K7, "g"),
        r9 = /\\\\/g,
        n9 = /\\{/g,
        o9 = /\\}/g,
        s9 = /\\,/g,
        i9 = /\\\./g,
        a9 = 1e5,
        l9 = 4e6,
        c9 = 1e3,
        u9 = 1e3;
      function d9(e) {
        return isNaN(e) ? e.charCodeAt(0) : parseInt(e, 10);
      }
      function p9(e) {
        return e.replace(Z7, "\\").replace(X7, "{").replace(Q7, "}").replace(e9, ",").replace(t9, ".");
      }
      function h9(e, t) {
        for (let r = 0; r < t.length; r++) e.push(t[r]);
      }
      function m9(e) {
        const t = [];
        let r = "";
        for (;;) {
          const n = J7("{", "}", e);
          if (!n) {
            const n = e.split(",");
            return n[0] = r + n[0], h9(t, n), t;
          }
          const {
              pre: o,
              body: s,
              post: i
            } = n,
            a = o.split(",");
          if (a[0] = r + a[0], a[a.length - 1] += "{" + s + "}", !i.length) return h9(t, a), t;
          r = a.pop(), h9(t, a), e = i;
        }
      }
      function f9(e, t = {}) {
        if (!e) return [];
        const {
          max: r = a9,
          maxLength: n = l9,
          maxDepth: o = c9,
          maxRewrites: s = u9
        } = t;
        return "{}" === e.slice(0, 2) && (e = "\\{\\}" + e.slice(2)), S9(function (e) {
          return e.replace(r9, W7).replace(n9, G7).replace(o9, Y7).replace(s9, V7).replace(i9, K7);
        }(e), r, n, o, 0, s, !0).map(p9);
      }
      function g9(e) {
        return "{" + e + "}";
      }
      function y9(e) {
        return /^-?0\d/.test(e);
      }
      function v9(e, t) {
        return e <= t;
      }
      function w9(e, t) {
        return e >= t;
      }
      function b9(e, t, r, n, o, s) {
        const i = [];
        let a = 0;
        for (let l = 0; l < e.length; l++) for (let c = 0; c < r.length; c++) {
          if (i.length >= n) return i;
          const u = e[l] + t + r[c];
          if (!s || u) {
            if (a + u.length > o) return i;
            i.push(u), a += u.length;
          }
        }
        return i;
      }
      function _9(e, t, r, n) {
        const o = e.split(/\.\./),
          s = [];
        if (void 0 === o[0] || void 0 === o[1]) return s;
        const i = d9(o[0]),
          a = d9(o[1]),
          l = Math.max(o[0].length, o[1].length);
        let c = 3 === o.length && void 0 !== o[2] ? Math.max(Math.abs(d9(o[2])), 1) : 1,
          u = v9;
        a < i && (c *= -1, u = w9);
        const d = o.some(y9);
        let p = 0;
        for (let e = i; u(e, a) && s.length < r; e += c) {
          let r;
          if (t) r = String.fromCharCode(e), "\\" === r && (r = "");else if (r = String(e), d) {
            const t = l - r.length;
            if (t > 0) {
              const n = new Array(t + 1).join("0");
              r = e < 0 ? "-" + n + r.slice(1) : n + r;
            }
          }
          if (p + r.length > n) break;
          s.push(r), p += r.length;
        }
        return s;
      }
      function S9(e, t, r, n, o, s, i) {
        if (o > n) return [e];
        let a = [""],
          l = 0,
          c = !1,
          u = !0;
        for (;;) {
          const d = J7("{", "}", e);
          if (!d) return b9(a, e, [""], t, r, c);
          const p = d.pre;
          if (/\$$/.test(p)) {
            if (a = b9(a, p + "{" + d.body + "}", [""], t, r, c && !d.post.length), u = !1, !d.post.length) break;
            e = d.post;
            continue;
          }
          const h = /^-?\d+\.\.-?\d+(?:\.\.-?\d+)?$/.test(d.body),
            m = /^[a-zA-Z]\.\.[a-zA-Z](?:\.\.-?\d+)?$/.test(d.body),
            f = h || m,
            g = d.body.indexOf(",") >= 0;
          if (!f && !g) {
            if (l < s && d.post.match(/,(?!,).*\}/)) {
              l++, e = d.pre + "{" + d.body + Y7 + d.post, i = !0;
              continue;
            }
            return b9(a, p + "{" + d.body + "}" + d.post, [""], t, r, c);
          }
          let y;
          if (u && (c = i && !f, u = !1), f) y = _9(d.body, m, t, r);else {
            let i = m9(d.body);
            if (1 === i.length && void 0 !== i[0] && (i = S9(i[0], t, r, n, o + 1, s, !1).map(g9), 1 === i.length)) {
              if (a = b9(a, p + i[0], [""], t, r, c && !d.post.length), !d.post.length) break;
              e = d.post;
              continue;
            }
            let l = c && !d.post.length && !p;
            for (let e = 0; l && e < a.length; e++) a[e] && (l = !1);
            y = [];
            let u = 0;
            e: for (let e = 0; e < i.length; e++) {
              const a = S9(i[e], t, r, n, o + 1, s, !1);
              for (let e = 0; e < a.length; e++) {
                const n = a[e];
                if (!l || n) {
                  if (y.length >= t || u + n.length > r) break e;
                  y.push(n), u += n.length;
                }
              }
            }
          }
          if (a = b9(a, p, y, t, r, c && !d.post.length), !d.post.length) break;
          e = d.post;
        }
        return a;
      }