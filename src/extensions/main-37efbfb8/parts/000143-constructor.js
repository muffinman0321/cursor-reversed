constructor(e, a, n = !1, t) {
        let s;
        this.context = e, this.extensionIsolationEnabled = n, this.backendClientService = t, this.oktokitClient = {
          isInitialized: !1,
          payload: void 0
        }, this.repoInfo = {
          isInitialized: !1,
          payload: void 0
        }, this.cachedUpstreamURL = new Map(), this.cachedDefaultBranch = new Map(), this.cachedRepositoryShallowInfo = new Map(), this.cachedGitRoot = new Map(), this.cachedMergeBase = new Map(), this.cachedGitIdentity = new Map(), this.cachedCommitHash = new Map(), this.untrackedEntryCache = new Zle(), this.inFlightMergeBase = new Map(), this.inFlightDefaultBranch = new Map(), this.inFlightUpstreamURL = new Map(), this.inFlightGitRoot = new Map(), this.inFlightUntrackedFiles = new Map(), this.inFlightLastCommits = new Map(), this.inFlightRevisionResolve = new Map(), this.disposables = [], this.watchers = new Map(), this.gitRootStates = new Map(), this._onDidCommit = new aa.EventEmitter(), this.onDidCommit = this._onDidCommit.event, this._vscodeGitApiResolveFailCount = 0, this._vscodeGitApiLastFailedResolveAtMs = 0, this._spawnedGitProcessCount = 0, this._runningGitProcessCount = 0, this.gitApi = a ?? void 0, this.getRepoInfo().catch(Ln.error), this.disposables.push(this._onDidCommit);
        try {
          const e = Cle.homedir();
          s = e && e.length > 0 ? Ile.join(e, ...ea.split("/")) : Ile.join(Cle.tmpdir(), "cursor-worktrees");
        } catch {
          s = Ile.join(Cle.tmpdir(), "cursor-worktrees");
        }
        this.worktreesRoot = s, this.extensionIsolationEnabled && this.initializeGitSpawner().catch(e => {
          Ln.warn("Failed to initialize GitSpawner:", e);
        });
      }
      async maybeResolveVsCodeGitApiThisCall() {
        if (!(this.extensionIsolationEnabled || this.gitApi || this._vscodeGitApiResolveFailCount >= 5)) {
          if (this._vscodeGitApiResolveFailCount > 0) {
            const e = 80 * Math.pow(2, this._vscodeGitApiResolveFailCount - 1);
            if (Date.now() - this._vscodeGitApiLastFailedResolveAtMs < e) return;
          }
          try {
            const e = await Qpe();
            if (e) return this.gitApi = e, void (this._vscodeGitApiResolveFailCount > 0 && Ln.info(`VS Code Git API became available after ${this._vscodeGitApiResolveFailCount} failed resolve attempt(s)`));
          } catch (e) {
            Ln.warn(`VS Code Git API resolve attempt ${this._vscodeGitApiResolveFailCount + 1}/5 failed`, e);
          }
          this._vscodeGitApiResolveFailCount += 1, this._vscodeGitApiLastFailedResolveAtMs = Date.now(), this._vscodeGitApiResolveFailCount >= 5 && Ln.warn("VS Code Git API unavailable after max resolve attempts; raw git will use Git CLI (GitSpawner) until extension reload");
        }
      }
      async initializeGitSpawner() {
        const e = await Lpe(Ln);
        this.spawner = new Ype({
          gitPath: e.path,
          onLog: e => Ln.trace(`[git] ${e}`)
        });
      }
      singleFlight(e, a, n) {
        const t = e.get(a);
        if (void 0 !== t) return t;
        const s = n().finally(() => {
          e.delete(a);
        });
        return e.set(a, s), s;
      }
      async getRepoInfo() {
        if (this.repoInfo.isInitialized) {
          if (void 0 === this.repoInfo.payload) throw new Error("Repo info is undefined");
          return this.repoInfo.payload;
        }
        try {
          const e = await this.executeGitCommandStable(aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "", ["config", "--get", "remote.origin.url"]),
            a = this.parseGitUrl(e.trim());
          let {
            owner: n,
            repo: t
          } = a;
          "Cursor-AI" === n && (n = "anysphere");
          const s = {
            repo: t,
            owner: n
          };
          return this.repoInfo = {
            isInitialized: !0,
            payload: s
          }, s;
        } catch (e) {
          throw Ln.error("Error getting repo info:", e), e;
        }
      }
      parseGitUrl(e) {
        let a = (e = e.trim()).match(/^(?:ssh:\/\/)?[^@\/:]+@([^:\/]+)(?::(\d+))?[\/:](.+?)(?:\.git)?$/);
        if (a) {
          let [, e, n, t] = a;
          if (e.includes("bitbucket") || e.includes("stash")) {
            let e = t.match(/^(?:scm\/)?(.+?)\/(.+?)$/);
            if (e) {
              let [, a, n] = e;
              return {
                owner: a,
                repo: n
              };
            }
          }
          let s = t.match(/^(.+?)\/(.+?)$/);
          if (s) {
            let [, e, a] = s;
            return {
              owner: e,
              repo: a
            };
          }
        }
        let n = e.match(/^https?:\/\/([^\/]+)\/(.+?)(?:\.git)?$/);
        if (n) {
          let [, e, a] = n;
          if ((e.includes("bitbucket") || e.includes("stash")) && a.includes("scm/")) {
            let e = a.match(/^scm\/(.+?)\/(.+?)$/);
            if (e) {
              let [, a, n] = e;
              return {
                owner: a,
                repo: n
              };
            }
          }
          let t = a.match(/^(.+?)\/(.+?)$/);
          if (t) {
            let [, e, a] = t;
            return {
              owner: e,
              repo: a
            };
          }
        }
        throw new Error(`Unable to parse repository URL: ${e}`);
      }
      parseRepoString(e) {
        const a = e.split("/");
        if (2 !== a.length) throw new Error('Repository string must be in "owner/repo" format');
        const [n, t] = a;
        return {
          owner: n.trim(),
          repo: t.trim()
        };
      }
      async resolveRepoInfo(e) {
        if (!e) return await this.getRepoInfo();
        if ("string" == typeof e) return this.parseRepoString(e);
        const a = await this.getRepoInfo();
        return {
          owner: e.owner ?? a.owner,
          repo: e.repo ?? a.repo
        };
      }
      canLoginWithGithub() {
        return aa.workspace.getConfiguration("cursor-retrieval").get("canAttemptGithubLogin", !0);
      }
      async getGitSession() {
        const e = await aa.authentication.getSession("github", ["repo"], {
          createIfNone: !1
        });
        if (void 0 === e) throw new Error("Github not connected");
        return e;
      }
      async getOktokitClient() {
        if ("enabled" === aa.cursor.getPrivateInferenceEnablement() && s("github-context")) throw new Error("Off under private inference");
        const e = await this.getBareOctokitClient();
        if (await this.shouldDispatchThroughBackendRpc()) {
          const t = await this.getGitSession();
          return function (e, a, n) {
            function t(e, a, t) {
              return async s => {
                try {
                  return await a(s);
                } catch (a) {
                  if (a instanceof yle) return n?.(e), t(s);
                  throw a;
                }
              };
            }
            const s = {
              search: {
                ...a.search,
                issuesAndPullRequests: t("search.issuesAndPullRequests", e.search.issuesAndPullRequests, a.search.issuesAndPullRequests)
              },
              pulls: {
                ...a.pulls,
                get: t("pulls.get", e.pulls.get, a.pulls.get),
                listReviews: t("pulls.listReviews", e.pulls.listReviews, a.pulls.listReviews)
              },
              issues: {
                ...a.issues,
                get: t("issues.get", e.issues.get, a.issues.get),
                listComments: t("issues.listComments", e.issues.listComments, a.issues.listComments)
              },
              repos: {
                ...a.repos,
                get: t("repos.get", e.repos.get, a.repos.get),
                getCommit: t("repos.getCommit", e.repos.getCommit, a.repos.getCommit),
                compareCommits: t("repos.compareCommits", e.repos.compareCommits, a.repos.compareCommits)
              }
            };
            return Object.assign(Object.create(Object.getPrototypeOf(a)), a, s);
          }((a = {
            dispatcher: (n = this.backendClientService, {
              async dispatch(e) {
                const a = await n.getBackgroundComposerClient(),
                  t = await a.makeGithubRequest(new Q7({
                    method: e.method,
                    path: e.path,
                    bodyJson: e.bodyJson,
                    caller: e.caller,
                    pathTemplate: e.pathTemplate,
                    acceptHeader: e.acceptHeader,
                    githubUserToken: e.githubUserToken
                  }));
                return {
                  status: t.status,
                  statusText: t.statusText,
                  headers: {
                    ...t.headers
                  },
                  body: t.body
                };
              }
            }),
            getToken: async () => t.accessToken
          }, {
            search: {
              async issuesAndPullRequests(e) {
                const n = new URLSearchParams();
                return n.set("q", e.q), void 0 !== e.sort && n.set("sort", e.sort), void 0 !== e.order && n.set("order", e.order), void 0 !== e.per_page && n.set("per_page", String(e.per_page)), void 0 !== e.page && n.set("page", String(e.page)), Sle(a, {
                  method: "GET",
                  pathTemplate: "/search/issues",
                  concretePath: `/search/issues?${n.toString()}`
                });
              }
            },
            pulls: {
              async get(e) {
                const n = "diff" === e.mediaType?.format;
                return Sle(a, {
                  method: "GET",
                  pathTemplate: "/repos/{owner}/{repo}/pulls/{pull_number}",
                  concretePath: `/repos/${encodeURIComponent(e.owner)}/${encodeURIComponent(e.repo)}/pulls/${e.pull_number}`,
                  acceptHeader: n ? "application/vnd.github.v3.diff" : void 0,
                  parseAsString: n
                });
              },
              async listReviews(e) {
                const n = new URLSearchParams();
                void 0 !== e.per_page && n.set("per_page", String(e.per_page));
                const t = n.toString();
                return Sle(a, {
                  method: "GET",
                  pathTemplate: "/repos/{owner}/{repo}/pulls/{pull_number}/reviews",
                  concretePath: `/repos/${encodeURIComponent(e.owner)}/${encodeURIComponent(e.repo)}/pulls/${e.pull_number}/reviews${"" !== t ? `?${t}` : ""}`
                });
              }
            },
            issues: {
              get: async e => Sle(a, {
                method: "GET",
                pathTemplate: "/repos/{owner}/{repo}/issues/{issue_number}",
                concretePath: `/repos/${encodeURIComponent(e.owner)}/${encodeURIComponent(e.repo)}/issues/${e.issue_number}`
              }),
              async listComments(e) {
                const n = new URLSearchParams();
                void 0 !== e.per_page && n.set("per_page", String(e.per_page)), void 0 !== e.page && n.set("page", String(e.page));
                const t = n.toString();
                return Sle(a, {
                  method: "GET",
                  pathTemplate: "/repos/{owner}/{repo}/issues/{issue_number}/comments",
                  concretePath: `/repos/${encodeURIComponent(e.owner)}/${encodeURIComponent(e.repo)}/issues/${e.issue_number}/comments${"" !== t ? `?${t}` : ""}`
                });
              }
            },
            repos: {
              get: async e => Sle(a, {
                method: "GET",
                pathTemplate: "/repos/{owner}/{repo}",
                concretePath: `/repos/${encodeURIComponent(e.owner)}/${encodeURIComponent(e.repo)}`
              }),
              getCommit: async e => Sle(a, {
                method: "GET",
                pathTemplate: "/repos/{owner}/{repo}/commits/{ref}",
                concretePath: `/repos/${encodeURIComponent(e.owner)}/${encodeURIComponent(e.repo)}/commits/${encodeURIComponent(e.ref)}`
              }),
              compareCommits: async e => Sle(a, {
                method: "GET",
                pathTemplate: "/repos/{owner}/{repo}/compare/{basehead}",
                concretePath: `/repos/${encodeURIComponent(e.owner)}/${encodeURIComponent(e.repo)}/compare/${encodeURIComponent(e.base)}...${encodeURIComponent(e.head)}`
              })
            }
          }), e, e => {
            Ln.warn(`[GitProvider] MakeGithubRequest disabled at backend for ${e}; falling back to direct Octokit (gate skew during ramp)`);
          });
        }
        var a, n;
        return e;
      }
      async getBareOctokitClient() {
        if (this.oktokitClient.isInitialized && void 0 !== this.oktokitClient.payload) return this.oktokitClient.payload;
        if (!this.canLoginWithGithub()) throw new Error("Cannot login with github");
        const a = await this.getGitSession();
        if (!a) throw this.oktokitClient = {
          isInitialized: !0,
          payload: void 0
        }, new Error("No session found for running git commands");
        const n = Vde || e,
          t = new Ele({
            auth: a.accessToken,
            request: {
              fetch: n
            }
          });
        return this.oktokitClient = {
          isInitialized: !0,
          payload: t
        }, t;
      }
      async shouldDispatchThroughBackendRpc() {
        if (void 0 === this.backendClientService) return !1;
        try {
          return await aa.cursor.checkFeatureGate("ide_make_github_request_enabled");
        } catch (e) {
          return Ln.warn(`[GitProvider] checkFeatureGate(ide_make_github_request_enabled) failed; defaulting to legacy Octokit path: ${e}`), !1;
        }
      }
      async getCurrentBranch(e) {
        const a = e?.cwd ?? aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "",
          n = Ile.join(a, ".git");
        try {
          await Nle.access(n);
        } catch {
          return;
        }
        try {
          const e = await Nle.readFile(Ile.join(n, "HEAD"), "utf8"),
            a = e.trim().match(/^ref: refs\/heads\/(.*)$/)?.[1]?.trim();
          if (a && ".invalid" !== a) return a;
        } catch {}
        try {
          return (await this.executeGitCommandStable(a, ["rev-parse", "--abbrev-ref", "HEAD"], {
            caller: "GitProvider.getCurrentBranch"
          })).trim();
        } catch {
          try {
            return (await this.executeGitCommandStable(a, ["symbolic-ref", "--short", "HEAD"], {
              caller: "GitProvider.getCurrentBranch.symbolic"
            })).trim();
          } catch {
            return;
          }
        }
      }
      async getGitLogForLine(e, a, n) {
        const {
            cwd: t,
            repoRelativePath: s
          } = await this.resolveGitPathTarget(e),
          o = ["--no-pager", "log", "-L", `${a},${a}:${s}`, "--pretty=format:%H:_:%an:_:%ad:_:%s", "--no-patch", "-n", `${n}`];
        return {
          commits: (await this.executeGitCommandStable(t, o)).split("\n").filter(e => "" !== e.trim()).map(e => {
            const [a, n, t, s] = e.split(":_:");
            return {
              commit: a,
              author: n,
              date: t,
              message: s
            };
          })
        };
      }
      getCommitHash(e = 0) {
        const a = aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "";
        if (0 !== e) return this.getCommitHashUncached(a, e);
        const n = this.cachedCommitHash.get(a);
        if (void 0 !== n && n.expiresAtMs > Date.now()) return n.promise;
        const t = {
          promise: this.getCommitHashUncached(a, e),
          expiresAtMs: Date.now() + 3e4
        };
        return this.cachedCommitHash.set(a, t), t.promise.catch(() => {
          this.cachedCommitHash.get(a) === t && this.cachedCommitHash.delete(a);
        }), t.promise;
      }
      async getCommitHashUncached(e, a) {
        return (await this.executeGitCommandStable(e, ["log", `--skip=${a}`, "--max-count=1", "--pretty=format:%H"])).trim();
      }
      async getEarlyCommitHash() {
        const e = aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "";
        try {
          const a = await this.executeGitCommandStable(e, ["rev-parse", "HEAD~15000"]);
          if (a && a.trim().length > 0) return a.trim();
        } catch (e) {}
        return "ALL";
      }
      async getGitLogForFile(e, a, n) {
        const t = ["--no-pager", "log", "--pretty=format:%H:_:%an:_:%ad:_:%s", "--no-patch", "-n", `${a}`];
        n && "ALL" !== n && t.push(`${n}..HEAD`), t.push("--");
        const {
          cwd: s,
          repoRelativePath: o
        } = await this.resolveGitPathTarget(e);
        t.push(o);
        const r = new aa.CancellationTokenSource(),
          i = setTimeout(() => r.cancel(), 3500);
        try {
          const e = (await this.executeGitCommandStable(s, t, {
            cancellationToken: r.token
          })).split("\n").filter(e => "" !== e.trim());
          return {
            commits: e.map(e => {
              const [a, n, t, s] = e.split(":_:");
              return {
                commit: a,
                author: n,
                date: t,
                message: s,
                diffs: ""
              };
            })
          };
        } catch (a) {
          if ("Canceled" === a?.name || a?.message?.includes("canceled")) return Ln.warn(`Git log for file ${e} timed out after 3.5 seconds, returning empty results`), {
            commits: []
          };
          throw a;
        } finally {
          clearTimeout(i), r.dispose();
        }
      }
      resolveWorkspaceRelativeGitPathTarget(e, a) {
        const n = e.replace(/\\/g, "/"),
          t = a.find(e => n === e.name || n.startsWith(`${e.name}/`));
        if (!t) return {
          targetAbsPath: Ile.join(a[0].uri.fsPath, e),
          workspaceFolderRelativePath: e
        };
        const s = n === t.name ? "" : n.slice(t.name.length + 1);
        return {
          targetAbsPath: 0 === s.length ? t.uri.fsPath : Ile.join(t.uri.fsPath, ...s.split("/")),
          workspaceFolderRelativePath: s
        };
      }
      async resolveCanonicalGitTargetPath(e) {
        try {
          return await Nle.realpath(e);
        } catch {
          const a = await Nle.realpath(Ile.dirname(e)).catch(() => Ile.dirname(e));
          return Ile.join(a, Ile.basename(e));
        }
      }
      async resolveGitPathTarget(e) {
        const a = aa.workspace.workspaceFolders;
        if (!a || 0 === a.length) return {
          cwd: "",
          repoRelativePath: e,
          workspaceRelativePath: e
        };
        const n = Ile.isAbsolute(e) ? {
            targetAbsPath: e,
            workspaceFolderRelativePath: e
          } : this.resolveWorkspaceRelativeGitPathTarget(e, a),
          {
            targetAbsPath: t,
            workspaceFolderRelativePath: s
          } = n,
          o = Ile.dirname(t);
        try {
          const a = await this.getGitRoot(o);
          if (a) {
            const n = await this.resolveCanonicalGitTargetPath(t);
            return {
              cwd: a,
              repoRelativePath: Ile.relative(a, n).split(Ile.sep).join("/"),
              workspaceRelativePath: e
            };
          }
        } catch {}
        const r = aa.workspace.getWorkspaceFolder(aa.Uri.file(t)),
          i = r?.uri.fsPath ?? a[0].uri.fsPath;
        return {
          cwd: i,
          repoRelativePath: r ? Ile.relative(i, t).split(Ile.sep).join("/") : s,
          workspaceRelativePath: e
        };
      }
      async getGitFileLineBlame(e, a) {
        try {
          const {
              cwd: n,
              repoRelativePath: t
            } = await this.resolveGitPathTarget(e),
            s = ["blame", "--root", "--incremental"];
          !0 === aa.workspace.getConfiguration("git").get("blame.ignoreWhitespace") && s.push("-w"), a && s.push(a), s.push("--"), s.push(t);
          const o = await this.executeGitCommandStable(n, s),
            r = this.parseGitBlame(o),
            i = await this.getRepositoryShallowInfo(n),
            m = new Set(i.commitHashes);
          if (m.size > 0) for (const e of r) m.has(e.hash) && (e.isShallowBoundary = !0);
          return {
            blameInformation: r,
            isRepositoryShallow: i.isShallow
          };
        } catch (a) {
          return void Ln.warn(`getGitFileLineBlame failed for ${e}`, a);
        }
      }
      async getRepositoryShallowInfo(e) {
        const a = this.cachedRepositoryShallowInfo.get(e),
          n = Date.now();
        if (a && a.expiresAtMs > n) return a.promise;
        const t = this.readRepositoryShallowInfo(e);
        return this.cachedRepositoryShallowInfo.set(e, {
          expiresAtMs: n + 3e4,
          promise: t
        }), t;
      }
      async readRepositoryShallowInfo(e) {
        try {
          const a = await this.executeGitCommandStable(e, ["rev-parse", "--is-shallow-repository", "--git-path", "shallow"]),
            [n, t] = a.trim().split(/\r?\n/),
            s = "true" === n;
          if (!s || !t) return {
            isShallow: s,
            commitHashes: []
          };
          const o = Ile.isAbsolute(t) ? t : Ile.join(e, t);
          return {
            isShallow: s,
            commitHashes: (await Nle.readFile(o, "utf8")).split(/\r?\n/).filter(e => /^[0-9a-f]{40}$/.test(e))
          };
        } catch {
          return {
            isShallow: !1,
            commitHashes: []
          };
        }
      }
      parseGitBlame(e) {
        const a = /\r?\n/,
          n = /^([0-9a-f]{40})/gm,
          t = new Map();
        let s, o, r, i, m, d, l;
        for (const p of e.split(a)) {
          const e = p.match(n);
          if (!s && e) {
            const a = p.split(" ");
            s = e[0], d = Number(a[2]), l = Number(a[2]) + Number(a[3]) - 1;
          }
          if (s && p.startsWith("author ") && (o = p.substring(7)), s && p.startsWith("author-mail ") && (r = p.substring(13, p.length - 1)), s && p.startsWith("author-time ") && (i = 1e3 * Number(p.substring(12))), s && p.startsWith("summary ") && (m = p.substring(8)), s && void 0 !== d && void 0 !== l && p.startsWith("filename ")) {
            const e = t.get(s);
            e ? (e.ranges.push({
              startLineNumber: d,
              endLineNumber: l
            }), t.set(s, e)) : t.set(s, {
              hash: s,
              authorName: o,
              authorEmail: r,
              authorDate: i,
              subject: m,
              ranges: [{
                startLineNumber: d,
                endLineNumber: l
              }]
            }), s = o = r = i = m = d = l = void 0;
          }
        }
        return Array.from(t.values());
      }
      async getFileContentAtRef(e, a, n) {
        try {
          return await this._showGitObjectBounded(e, `${n}:${a}`, "GitProvider.getFileContentAtRef");
        } catch (e) {
          return void Ln.warn(`getFileContentAtRef failed for ${n}:${a}`, e);
        }
      }
      async getGitUpstreamURL(e) {
        const a = e ?? aa.workspace.workspaceFolders?.[0]?.uri.fsPath ?? "";
        if (this.cachedUpstreamURL.has(a)) {
          const e = this.cachedUpstreamURL.get(a);
          if (e?.isInitialized) return e.payload;
        }
        return this.singleFlight(this.inFlightUpstreamURL, a, async () => {
          try {
            let e = (await this.executeGitCommandStable(a, ["remote", "get-url", "--push", "origin"])).trim();
            return e.startsWith("ssh://") ? e = e.replace("ssh://", "https://").replace("git@", "").replace(":", "/").replace(/\.git$/, "") : e.startsWith("git@") && (e = "https://" + e.substring(4).replace(":", "/").replace(/\.git$/, "")), e.endsWith(".git") && (e = e.slice(0, -4)), this.cachedUpstreamURL.set(a, {
              isInitialized: !0,
              payload: e
            }), e;
          } catch {
            return void this.cachedUpstreamURL.set(a, {
              isInitialized: !0,
              payload: void 0
            });
          }
        });
      }
      async getDefaultBranchUncached(e) {
        const a = e?.cwd ?? aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "";
        let n;
        if (!n) try {
          if (n = await this.executeGitCommandStable(a, ["symbolic-ref", "--short", "refs/remotes/origin/HEAD"]), n) return n.trim();
        } catch (e) {
          Ln.warn("Failed to get symbolic ref:", e);
        }
        const t = ["main", "master", "develop"];
        try {
          const e = Ile.join(a, ".git", "HEAD"),
            s = (await Nle.readFile(e, "utf8")).trim().match(/^ref: refs\/heads\/(.*)$/),
            o = s?.[1]?.trim();
          if (o && t.includes(o)) {
            const e = `origin/${o}`;
            try {
              return await this.executeGitCommandStable(a, ["rev-parse", "--verify", e]), n = e, Ln.info("Picked default branch from method 1."), n.trim();
            } catch {}
          }
        } catch (e) {
          Ln.warn("Failed to read .git/HEAD:", e);
        }
        for (const e of t) try {
          const t = `origin/${e}`;
          return await this.executeGitCommandStable(a, ["rev-parse", "--verify", t]), n = t, n.trim();
        } catch {}
        try {
          const e = (await this.executeGitCommandStable(a, ["branch", "-r"])).split("\n").find(e => e.startsWith("origin/"));
          if (e) return n = e, n.trim();
        } catch (e) {
          Ln.warn("Failed to get branches from remote:", e);
        }
        try {
          const e = await this.executeGitCommandStable(a, ["config", "--get", "init.defaultBranch"]);
          if (e) return e.trim();
        } catch (e) {
          Ln.warn("Failed to get default branch from git config:", e);
        }
        throw new Error("Could not determine default branch");
      }
      async getDefaultBranch(e) {
        const a = e?.cwd ?? aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "",
          n = e?.withoutOrigin ? `${a}-without-origin` : a;
        if (this.cachedDefaultBranch.has(n)) {
          const e = this.cachedDefaultBranch.get(n);
          if (void 0 === e?.payload) throw new Error("Default branch is undefined");
          return e.payload;
        }
        return this.singleFlight(this.inFlightDefaultBranch, n, async () => {
          let a = await this.getDefaultBranchUncached(e);
          return e?.withoutOrigin && (a = a.replace(/^origin\//, "")), this.cachedDefaultBranch.set(n, {
            isInitialized: !0,
            payload: a
          }), a;
        });
      }
      async getBranchDiffRaw(e) {
        const a = e?.cwd ?? aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "";
        let n = void 0 === e?.baseRef || "" === e?.baseRef ? await this.getDefaultBranch({
          cwd: a
        }) : e.baseRef;
        const t = await this.mergeBaseCached(a, n, e?.ref ?? "HEAD"),
          s = ["-c", "diff.autoRefreshIndex=false", "diff", "--no-color", "--ignore-space-change"];
        return "number" == typeof e?.unifiedContextLines && s.push(`-U${e.unifiedContextLines}`), s.push(t), e?.ref && s.push(e.ref), e?.targets && e.targets.length > 0 && (s.push("--"), s.push(...e.targets)), this.executeGitCommandStable(a, s);
      }
      async getLastCommitRaw() {
        const e = aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "";
        return this.executeGitCommandStable(e, ["diff", "--no-color", "HEAD~1..HEAD"]);
      }
      async getGitDiff(e) {
        const a = e ?? aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "";
        return this.executeGitCommandStable(a, ["-c", "diff.autoRefreshIndex=false", "diff", "--no-color"]);
      }
      async getGitStatus(e) {
        const a = aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "";
        return this.executeGitCommandStable(a, ["--no-optional-locks", "status"], {
          caller: e
        });
      }
      async isGithubRepo() {
        const e = await this.getGitUpstreamURL();
        return e?.includes("github.com") ?? !1;
      }
      async getFilesChangedSinceCommit(e, a, n) {
        const t = n ?? aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "";
        try {
          let n = !1;
          try {
            await this.executeGitCommandStable(t, ["merge-base", "--is-ancestor", e, "HEAD"]), n = !0;
          } catch {}
          if (n) {
            const a = await this.executeGitCommandStable(t, ["diff-tree", "-r", "--name-only", e, "HEAD"]);
            return {
              files: a.split("\n").filter(e => "" !== e.trim()),
              resolvedRef: e
            };
          }
          if (void 0 !== a) {
            const e = Math.floor(a / 1e3),
              n = (await this.executeGitCommandStable(t, ["rev-list", `--before=${e}`, "--max-count=1", "HEAD"])).trim();
            if (n.length > 0) {
              const e = await this.executeGitCommandStable(t, ["diff-tree", "-r", "--name-only", n, "HEAD"]);
              return {
                files: e.split("\n").filter(e => "" !== e.trim()),
                resolvedRef: n
              };
            }
          }
          return;
        } catch (e) {
          return void Ln.error("Error in getFilesChangedSinceCommit:", e);
        }
      }
      async searchPullRequests(e, a) {
        try {
          const n = await this.getOktokitClient();
          let t;
          if ("*" === a) t = `${e} is:pr`;else {
            const n = await this.resolveRepoInfo(a);
            t = `${e} repo:${n.owner}/${n.repo} is:pr`;
          }
          return (await n.search.issuesAndPullRequests({
            q: t,
            sort: "updated",
            order: "desc",
            per_page: 100
          })).data.items.map(e => ({
            number: e.number,
            id: e.id,
            title: e.title,
            body: e.body ?? "",
            url: e.html_url
          }));
        } catch (e) {
          if (e instanceof Error) {
            if (Ln.error(`Error searching PRs: ${e.message}`), e.message.includes("Validation Failed")) return Ln.warn("Unable to search PRs. This may be due to repository permissions or visibility settings."), [];
          } else Ln.error("Unknown error occurred while searching PRs");
          return [];
        }
      }
      async getFullPullRequest(e, a, n) {
        let t, s;
        n = n ?? !1;
        try {
          n = n || (await this.isGithubRepo()), t = await this.withTimeout(this.getOktokitClient(), 1e3);
        } catch (e) {
          Ln.error(`Error getting Octokit client (timeout or auth issue): ${e}`);
        }
        try {
          s = await this.resolveRepoInfo(a);
        } catch (e) {
          Ln.error(`Error resolving repo info: ${e}`);
        }
        if (void 0 !== t && void 0 !== s) try {
          const a = t.pulls.get({
              owner: s.owner,
              repo: s.repo,
              pull_number: e,
              mediaType: {
                format: "diff"
              }
            }).then(e => e.data),
            n = t.pulls.get({
              owner: s.owner,
              repo: s.repo,
              pull_number: e
            }).then(e => ({
              id: e.data.id,
              number: e.data.number,
              title: e.data.title,
              body: e.data.body ?? "",
              state: e.data.state,
              url: e.data.html_url,
              author: e.data.user?.login,
              date: e.data.created_at
            })),
            o = this.fetchAllIssueComments(t, s, e),
            r = this.fetchLastCursorBotReview(t, s, e),
            [i, m, d, l] = await Promise.all([a, n, o, r]),
            p = [...d];
          return l && p.push(l), {
            ...m,
            diff: pce(i),
            comments: p
          };
        } catch (n) {
          Ln.info(`Failed to fetch as PR #${e}, attempting to fetch as issue:`, n);
          try {
            const n = await this.getFullIssue(e, a);
            if (n) return {
              id: n.id,
              number: n.number,
              title: n.title,
              body: n.body,
              state: n.state,
              url: n.url,
              author: n.author,
              date: n.date,
              diff: [],
              comments: n.comments,
              labels: n.labels,
              assignees: n.assignees,
              isIssue: !0
            };
          } catch (a) {
            Ln.error(`Failed to fetch as issue #${e}:`, a);
          }
        }
        const o = aa.workspace.workspaceFolders?.[0].uri.fsPath ?? "";
        try {
          const a = ["log", "--pretty=format:%H%n%s%n%an%n%ad%n%B%n---COMMIT-END---", "--grep", `Merge pull request #${e}\\b`, "--grep", `(#${e})$`, "--grep", `pull request #${e})`, "--all"],
            s = await this.executeGitCommandStable(o, a);
          if (!s.trim()) throw new Error("No commits found for PR #${id}");
          const r = s.split("---COMMIT-END---").filter(e => e.trim());
          for (const a of r) {
            const s = a.trim().split("\n");
            if (s.length < 5) continue;
            const r = s[0],
              i = s[1],
              m = s[2],
              d = s[3],
              l = s.slice(4).join("\n").trim(),
              p = new RegExp(`^Merge pull request #${e}\\b`),
              c = new RegExp(`\\(#${e}\\)$`),
              u = new RegExp(`^Merged in (.+) \\(pull request #${e}\\)$`);
            if (!p.test(i) && !c.test(i) && !u.test(i)) continue;
            const T = pce(await this.executeGitCommandStable(o, ["show", "-m", "--format=", r]));
            let _ = i;
            if (p.test(i)) {
              const e = l.split("\n").filter(e => e.trim());
              _ = e.length > 0 && !e[0].startsWith("Merge pull request") ? e[0] : i.replace(/^Merge pull request #\d+\s+from\s+\S+\s*/, "").trim() || "Merged pull request";
            } else if (c.test(i)) _ = i.replace(/\s*\(#\d+\)$/, "");else if (u.test(i)) {
              const e = i.match(u);
              e && e[1] && (_ = e[1].trim());
            }
            return {
              id: e,
              number: e,
              title: _,
              body: l,
              state: He.MERGED,
              url: "",
              author: m,
              date: d,
              diff: T,
              comments: [],
              promptConnectGithub: n && void 0 === t
            };
          }
        } catch (a) {
          Ln.error(`Error searching for PR #${e} in git history:`, a);
        }
        return {
          id: e,
          number: e,
          title: `PR #${e} not found`,
          body: `PR #${e} not found`,
          state: He.MERGED,
          url: "NOT_FOUND",
          diff: [],
          comments: [],
          labels: [],
          assignees: [],
          isIssue: !1,
          promptConnectGithub: n && void 0 === t
        };
      }
      async getBranchPullRequests(e, a) {
        try {
          const n = await this.getOktokitClient(),
            t = await this.resolveRepoInfo(a),
            s = e || (await this.getCurrentBranch());
          if (!s) return [];
          const o = `repo:${t.owner}/${t.repo} is:pr head:${s}`;
          return (await n.search.issuesAndPullRequests({
            q: o,
            sort: "updated",
            order: "desc",
            per_page: 100
          })).data.items.map(e => ({
            number: e.number,
            id: e.id,
            title: e.title,
            body: e.body ?? "",
            url: e.html_url
          }));
        } catch (e) {
          if (e instanceof Error) {
            if (Ln.error(`Error finding PRs for branch: ${e.message}`), e.message.includes("Validation Failed")) return Ln.warn("Unable to search PRs. This may be due to repository permissions or visibility settings."), [];
          } else Ln.error("Unknown error occurred while searching PRs for branch");
          return [];
        }
      }