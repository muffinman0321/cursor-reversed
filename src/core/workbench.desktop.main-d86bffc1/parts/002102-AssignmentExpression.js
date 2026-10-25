ncr = class extends Ee {
        constructor(e, t, n, i, r, s, o, a) {
          super(), this.gitContextService = e, this.authenticationService = t, this.logService = n, this.fileService = i, this.workspaceContextService = r, this.pathService = s, this.structuredLogService = o, this.githubRpcClient = a, this._prDetailCache = Qo("githubPR.prDetailCache", {}), this.prDetailCache = this._prDetailCache, this.commitAvatarCache = new Map();
        }
        updatePRCacheEntry(e, t) {
          const n = this._prDetailCache.get(),
            i = n[e],
            s = {
              ...{
                prUrl: e,
                pullRequest: void 0,
                checkStatus: void 0,
                isCheckStatusLoading: !1,
                comments: [],
                topLevelComments: [],
                isCommentsLoading: !1,
                mergeInfo: void 0,
                isMergeInfoLoading: !1,
                filesData: void 0,
                hasFetched: !1,
                lastUpdatedAt: Date.now()
              },
              ...i,
              ...t,
              prUrl: e,
              lastUpdatedAt: Date.now()
            };
          this._prDetailCache.set({
            ...n,
            [e]: s
          }, void 0);
        }
        getPRCacheEntry(e) {
          return this._prDetailCache.get()[e];
        }
        async getOrFetchPRDetails(e, t = !1) {
          const n = this.getPRCacheEntry(e);
          if (n?.hasFetched && !t) return n;
          const i = this.parsePrUrl(e);
          if (!i) throw new Error(`Invalid PR URL: ${e}`);
          const {
              owner: r,
              repo: s,
              prNumber: o
            } = i,
            a = await this.getGitHubAccessToken();
          if (!a) throw new Error("No GitHub access token available");
          this.updatePRCacheEntry(e, {
            isCheckStatusLoading: !0,
            isCommentsLoading: !0,
            isMergeInfoLoading: !0
          });
          try {
            const l = (await this.graphqlRequest(ZXh, {
              owner: r,
              repo: s,
              prNumber: o
            }, a)).repository?.pullRequest;
            if (!l) throw new Error(`PR not found: ${e}`);
            const u = this.convertToUserPullRequest(l, `${r}/${s}`),
              h = l.commits?.nodes?.[0]?.commit,
              p = h?.statusCheckRollup,
              g = h?.deployments?.nodes || [];
            let f = p?.contexts?.nodes || [];
            const v = p?.contexts?.pageInfo;
            if (v?.hasNextPage) {
              const x = await this.getAllPRCheckContexts(e, v.endCursor);
              f = [...f, ...x];
            }
            const b = this.processCheckStatusFromContextsAndDeployments(f, g),
              y = this.processMergeInfo(l);
            let w = this.processReviewThreads(l.reviewThreads?.nodes || []);
            if (l.reviewThreads?.pageInfo?.hasNextPage) {
              const x = await this.getAllPRComments(e, l.reviewThreads.pageInfo.endCursor);
              w = [...w, ...x.threads];
            }
            const E = this.processTopLevelComments(l.comments?.nodes || []);
            return this.updatePRCacheEntry(e, {
              pullRequest: u,
              checkStatus: b,
              isCheckStatusLoading: !1,
              comments: w,
              topLevelComments: E,
              isCommentsLoading: !1,
              mergeInfo: y,
              isMergeInfoLoading: !1,
              hasFetched: !0
            }), this.getPRCacheEntry(e);
          } catch (c) {
            throw this.updatePRCacheEntry(e, {
              isCheckStatusLoading: !1,
              isCommentsLoading: !1,
              isMergeInfoLoading: !1
            }), c;
          }
        }
        processCheckStatusFromContextsAndDeployments(e, t) {
          let n = 0,
            i = 0,
            r = 0,
            s = 0,
            o = 0;
          const a = [];
          for (const h of e) if (h.__typename === "CheckRun") {
            let p;
            h.status === "COMPLETED" ? h.conclusion === "SUCCESS" ? (n++, p = "success") : h.conclusion === "NEUTRAL" ? (s++, p = "neutral") : h.conclusion === "SKIPPED" ? (o++, p = "skipped") : h.conclusion === "FAILURE" || h.conclusion === "TIMED_OUT" || h.conclusion === "CANCELLED" || h.conclusion === "ACTION_REQUIRED" ? (i++, p = "failure") : (r++, p = "pending") : (r++, p = "pending");
            const g = [];
            if (h.annotations?.nodes) for (const f of h.annotations.nodes) g.push({
              path: f.path,
              startLine: f.location?.start?.line ?? 0,
              endLine: f.location?.end?.line ?? 0,
              level: f.annotationLevel,
              message: f.message,
              title: f.title || void 0
            });
            a.push({
              name: h.name,
              status: p,
              detailsUrl: h.detailsUrl || void 0,
              summary: h.summary || void 0,
              text: h.text || void 0,
              annotations: g.length > 0 ? g : void 0,
              databaseId: h.databaseId
            });
          } else if (h.__typename === "StatusContext") {
            let p;
            switch (h.state) {
              case "SUCCESS":
                n++, p = "success";
                break;
              case "FAILURE":
              case "ERROR":
                i++, p = "failure";
                break;
              case "PENDING":
              default:
                r++, p = "pending";
                break;
            }
            a.push({
              name: h.context,
              status: p,
              detailsUrl: h.targetUrl || void 0,
              description: h.description || void 0
            });
          }
          const c = n + i + r + s + o;
          let l;
          c === 0 ? l = "unknown" : i > 0 ? l = "failure" : r > 0 ? l = "pending" : l = "success";
          const u = X7_(e, t);
          return {
            overallStatus: l,
            successCount: n,
            failureCount: i,
            pendingCount: r,
            neutralCount: s,
            skippedCount: o,
            totalCount: c,
            previewLinks: u,
            checks: a
          };
        }
        processMergeInfo(e) {
          const t = e.mergeable === "MERGEABLE" && e.mergeStateStatus !== "BLOCKED" && e.state.toUpperCase() === "OPEN",
            n = e;
          return {
            id: e.id,
            mergeable: e.mergeable,
            mergeStateStatus: e.mergeStateStatus,
            canMerge: t,
            viewerCanEnableAutoMerge: n.viewerCanEnableAutoMerge ?? !1,
            autoMergeEnabled: n.autoMergeRequest != null
          };
        }
        processReviewThreads(e) {
          return e.filter(t => t.path).map(t => ({
            id: t.id,
            path: t.path,
            line: t.line,
            startLine: t.startLine,
            originalLine: t.originalLine,
            originalStartLine: t.originalStartLine,
            diffSide: t.diffSide,
            isResolved: t.isResolved,
            isOutdated: t.isOutdated,
            comments: t.comments.nodes.map(n => ({
              id: n.id,
              body: n.body,
              diffHunk: n.diffHunk ?? void 0,
              authorLogin: n.author?.login || "unknown",
              avatarUrl: n.author?.avatarUrl,
              createdAt: n.createdAt,
              updatedAt: n.updatedAt
            }))
          }));
        }
        processTopLevelComments(e) {
          return e.map(t => ({
            id: t.id,
            body: t.body,
            authorLogin: t.author?.login || "unknown",
            avatarUrl: t.author?.avatarUrl,
            createdAt: t.createdAt,
            updatedAt: t.updatedAt
          }));
        }
        async getGitHubAccessToken() {
          try {
            const e = await this.authenticationService.getSessions(B$e, CUn, void 0, !0);
            if (e.length > 0) return this.structuredLogService.debug("github_auth", "Access token retrieved successfully", {
              sessionCount: e.length
            }), e[0].accessToken;
            this.structuredLogService.debug("github_auth", "No existing session found - user needs to connect");
            return;
          } catch (e) {
            this.structuredLogService.error("github_auth", "Failed to get access token", e, {
              providerId: B$e
            }), this.logService.error("[GithubPRService] Failed to get GitHub access token:", e);
            return;
          }
        }
        async triggerGitHubLogin() {
          this.structuredLogService.debug("github_auth", "Login flow triggered", {
            providerId: B$e,
            scopes: CUn
          });
          try {
            this.logService.info("[GithubPRService] Triggering GitHub login flow");
            const e = await this.authenticationService.createSession(B$e, CUn, {
              activateImmediate: !0
            });
            return e?.accessToken ? (this.structuredLogService.debug("github_auth", "Login successful", {
              providerId: B$e,
              hasToken: !0
            }), this.refreshCache(), !0) : (this.structuredLogService.warn("github_auth", "Login returned no token", {
              providerId: B$e,
              hasSession: !!e
            }), !1);
          } catch (e) {
            return Ia(e) ? (this.structuredLogService.debug("github_auth", "Login cancelled by user"), this.logService.info("[GithubPRService] GitHub login was cancelled")) : (this.structuredLogService.error("github_auth", "Login failed", e, {
              providerId: B$e
            }), this.logService.error("[GithubPRService] Failed to authenticate with GitHub:", e)), !1;
          }
        }
        async getMergeBase(e, t, n, i, r) {
          const s = await this.restRequestThroughRpc("GET", `/repos/${e}/${t}/compare/${n}...${i}`, r, {
            pathTemplate: "/repos/{owner}/{repo}/compare/{basehead}"
          });
          if (s.status < 200 || s.status >= 300) throw new Error(tcr("GitHub Compare API", s));
          return JSON.parse(s.body).merge_base_commit.sha;
        }
        async graphqlRequest(e, t, n, i) {
          const r = i ?? this.extractQueryName(e),
            s = {
              query: e,
              variables: t,
              operationName: i
            };
          let o;
          if (this.githubRpcClient.isEnabled()) try {
            o = await this.githubRpcClient.request({
              method: "POST",
              path: "/graphql",
              body: s,
              caller: gBo,
              pathTemplate: "/graphql",
              tokenOverride: n
            });
          } catch (c) {
            if (!(c instanceof Jar) && !(c instanceof Qar)) throw c;
            o = await this.graphqlDirectFetch(s, n);
          } else o = await this.graphqlDirectFetch(s, n);
          if (this.logRateLimitInfoFromHeaders(o.headers, r), o.status < 200 || o.status >= 300) throw new Error(tcr("GitHub API", o));
          const a = JSON.parse(o.body);
          if (a.errors && a.errors.length > 0) throw new Error(`GitHub GraphQL error: ${a.errors.map(c => c.message).join(", ")}`);
          return a.data;
        }
        async restRequestThroughRpc(e, t, n, i) {
          if (i.useRpc ?? this.githubRpcClient.isEnabled()) try {
            return await this.githubRpcClient.request({
              method: e,
              path: t,
              caller: gBo,
              pathTemplate: i.pathTemplate,
              acceptHeader: i.accept,
              tokenOverride: n
            });
          } catch (s) {
            if (!(s instanceof Jar) && !(s instanceof Qar)) throw s;
          }
          return this.restDirectFetch(e, t, n, i.accept);
        }
        async restDirectFetch(e, t, n, i) {
          const r = await fetch(`https://api.github.com${t}`, {
              method: e,
              headers: {
                Authorization: `Bearer ${n}`,
                Accept: i ?? "application/vnd.github.v3+json",
                "User-Agent": "Cursor-IDE"
              }
            }),
            s = await r.text(),
            o = {};
          return r.headers.forEach((a, c) => {
            o[c.toLowerCase()] = a;
          }), {
            status: r.status,
            statusText: r.statusText,
            headers: o,
            body: s
          };
        }
        async graphqlDirectFetch(e, t) {
          const n = await fetch("https://api.github.com/graphql", {
              method: "POST",
              headers: {
                Authorization: `Bearer ${t}`,
                "Content-Type": "application/json",
                "User-Agent": "Cursor-IDE"
              },
              body: JSON.stringify(e)
            }),
            i = await n.text(),
            r = {};
          return n.headers.forEach((s, o) => {
            r[o.toLowerCase()] = s;
          }), {
            status: n.status,
            statusText: n.statusText,
            headers: r,
            body: i
          };
        }
        logRateLimitInfoFromHeaders(e, t) {
          const n = e["x-ratelimit-used"],
            i = e["x-ratelimit-limit"],
            r = e["x-ratelimit-reset"],
            s = n ? parseInt(n, 10) : 0,
            o = i ? parseInt(i, 10) : 5e3,
            a = r ? parseInt(r, 10) : 0,
            c = Math.floor(Date.now() / 1e3),
            l = Math.max(0, a - c),
            u = Math.floor(l / 60),
            h = 3600,
            p = h - l;
          let g = "";
          if (p > 60 && s > 0) {
            const f = s / p,
              v = Math.round(f * h);
            v > o && (g = ` \u26A0\uFE0F PROJECTED: ${v} (${Math.round(v / o * 100)}% of limit)`);
          }
          this.logService.debug(`[GitHub API] ${t} - Used: ${s}/${o} | Resets in ${u}m${g}`);
        }
        extractQueryName(e) {
          return e.match(/(?:query|mutation)\s+(\w+)/)?.[1] ?? "UnknownQuery";
        }
        convertToUserPullRequest(e, t) {
          return new _jt({
            number: e.number,
            title: e.title,
            url: e.url,
            repository: e.repository?.nameWithOwner || t,
            isDraft: e.isDraft,
            description: e.bodyHTML || e.body || "",
            descriptionRaw: e.body || "",
            author: e.author?.login || "",
            headRef: e.headRefName,
            headSha: e.headRefOid || "",
            baseRef: e.baseRefName,
            state: e.state.toLowerCase(),
            mergedAt: e.mergedAt || void 0,
            closedAt: e.closedAt || void 0,
            createdAt: e.createdAt,
            updatedAt: e.updatedAt
          });
        }
        async hasGitHubConnection() {
          try {
            const e = await this.authenticationService.getSessions(B$e, CUn, void 0, !0),
              t = e.length > 0;
            return this.structuredLogService.debug("github_auth", "Connection check completed", {
              hasConnection: t,
              sessionCount: e.length
            }), t;
          } catch (e) {
            return this.structuredLogService.error("github_auth", "Connection check failed", e), !1;
          }
        }
        parsePrUrl(e) {
          try {
            const n = new URL(e).pathname.split("/").filter(Boolean);
            if (n.length >= 4 && n[2] === "pull") {
              const i = n[0],
                r = n[1],
                s = parseInt(n[3], 10);
              if (i && r && !isNaN(s)) return {
                owner: i,
                repo: r,
                prNumber: s
              };
            }
          } catch (t) {
            this.logService.error("[GithubPRService] Failed to parse PR URL:", e, t);
          }
        }
        async getAllPRComments(e, t) {
          const n = {
              threads: [],
              hasMore: !1
            },
            i = zar(e);
          if (!i) return this.logService.warn("[GithubPRService] Invalid PR URL for comments:", e), n;
          const {
              owner: r,
              repo: s,
              prNumber: o
            } = i,
            a = await this.getGitHubAccessToken();
          if (!a) return this.logService.warn("[GithubPRService] No GitHub access token available for fetching comments"), n;
          try {
            const c = [];
            let l = !0,
              u = t ?? null;
            for (; l;) {
              const p = (await this.graphqlRequest(qXh, {
                owner: r,
                repo: s,
                prNumber: o,
                first: 100,
                after: u
              }, a)).repository?.pullRequest;
              if (!p) return this.logService.warn("[GithubPRService] PR not found for comments:", e), n;
              const g = p.reviewThreads;
              c.push(...this.processReviewThreads(g.nodes)), l = g.pageInfo.hasNextPage, u = g.pageInfo.endCursor;
            }
            return {
              threads: c,
              hasMore: !1
            };
          } catch (c) {
            return console.error("[GithubPRService] Error fetching PR comments:", c), n;
          }
        }
        async getAllPRCheckContexts(e, t) {
          const n = zar(e);
          if (!n) return this.logService.warn("[GithubPRService] Invalid PR URL for check contexts:", e), [];
          const {
              owner: i,
              repo: r,
              prNumber: s
            } = n,
            o = await this.getGitHubAccessToken();
          if (!o) return this.logService.warn("[GithubPRService] No GitHub access token available for fetching check contexts"), [];
          try {
            const a = [];
            let c = !0,
              l = t ?? null;
            for (; c;) {
              const h = (await this.graphqlRequest(zXh, {
                owner: i,
                repo: r,
                prNumber: s,
                first: 100,
                after: l
              }, o)).repository?.pullRequest;
              if (!h) return this.logService.warn("[GithubPRService] PR not found for check contexts:", e), [];
              const g = h.commits?.nodes?.[0]?.commit?.statusCheckRollup?.contexts;
              if (!g) return a;
              a.push(...(g.nodes || [])), c = g.pageInfo.hasNextPage, l = g.pageInfo.endCursor;
            }
            return a;
          } catch (a) {
            return console.error("[GithubPRService] Error fetching PR check contexts:", a), [];
          }
        }
        async resolveReviewThread(e) {
          const t = await this.getGitHubAccessToken();
          if (!t) return this.logService.warn("[GithubPRService] No GitHub access token available for resolving thread"), !1;
          try {
            return (await this.graphqlRequest(KXh, {
              threadId: e
            }, t)).resolveReviewThread?.thread?.isResolved === !0;
          } catch (n) {
            return console.error("[GithubPRService] Error resolving review thread:", n), !1;
          }
        }
        async addPullRequestReviewComment(e) {
          const {
              prUrl: t,
              path: n,
              body: i,
              line: r,
              startLine: s,
              side: o = "RIGHT"
            } = e,
            a = zar(t);
          if (!a) {
            this.logService.warn("[GithubPRService] Invalid PR URL for adding comment:", t);
            return;
          }
          const {
              owner: c,
              repo: l,
              prNumber: u
            } = a,
            h = await this.getGitHubAccessToken();
          if (!h) {
            this.logService.warn("[GithubPRService] No GitHub access token available for adding review comment");
            return;
          }
          try {
            const g = await this.graphqlRequest(`
				query GetPRId($owner: String!, $repo: String!, $prNumber: Int!) {
					repository(owner: $owner, name: $repo) {
						pullRequest(number: $prNumber) {
							id
							headRefOid
						}
					}
				}
			`, {
                owner: c,
                repo: l,
                prNumber: u
              }, h, "GetPRId"),
              f = g.repository?.pullRequest?.id,
              v = g.repository?.pullRequest?.headRefOid;
            if (!f || !v) {
              this.logService.warn("[GithubPRService] Could not get PR ID or head SHA for adding comment");
              return;
            }
            const b = {
              pullRequestId: f,
              commitOID: v,
              body: i,
              path: n,
              line: r,
              side: o
            };
            s !== void 0 && s !== r && (b.startLine = s, b.startSide = o);
            const w = (await this.graphqlRequest(YXh, b, h, "AddPullRequestReviewComment")).addPullRequestReview?.pullRequestReview?.pullRequest?.reviewThreads?.nodes,
              E = w?.[w.length - 1];
            if (!E) {
              this.logService.warn("[GithubPRService] No thread returned from add comment mutation");
              return;
            }
            const x = {
                id: E.id,
                path: E.path,
                line: E.line,
                startLine: E.startLine,
                originalLine: E.line,
                originalStartLine: E.startLine,
                diffSide: E.diffSide,
                isResolved: E.isResolved,
                isOutdated: E.isOutdated,
                comments: E.comments.nodes.map(M => ({
                  id: M.id,
                  body: M.body,
                  authorLogin: M.author?.login ?? "unknown",
                  avatarUrl: M.author?.avatarUrl,
                  createdAt: M.createdAt,
                  updatedAt: M.updatedAt
                }))
              },
              A = this.getPRCacheEntry(t);
            if (A) {
              const M = [...(A.comments || []), x];
              this.updatePRCacheEntry(t, {
                comments: M
              });
            }
            return x;
          } catch (p) {
            throw console.error("[GithubPRService] Error adding review comment:", p), p;
          }
        }
        async replyToReviewThread(e) {
          const {
              prUrl: t,
              threadId: n,
              body: i
            } = e,
            r = await this.getGitHubAccessToken();
          if (!r) {
            this.logService.warn("[GithubPRService] No GitHub access token available for replying to thread");
            return;
          }
          try {
            const o = (await this.graphqlRequest(XXh, {
              threadId: n,
              body: i
            }, r, "ReplyToReviewThread")).addPullRequestReviewThreadReply?.comment;
            if (!o) {
              this.logService.warn("[GithubPRService] No comment returned from reply mutation");
              return;
            }
            const a = o.pullRequestReview?.pullRequest?.reviewThreads?.nodes ?? [],
              c = a.find(p => p.id === n);
            if (!c) {
              this.logService.warn("[GithubPRService] Could not find updated thread in response");
              return;
            }
            const l = this.getPRCacheEntry(t),
              u = l?.comments?.find(p => p.id === c.id),
              h = {
                id: c.id,
                path: c.path,
                line: c.line,
                startLine: c.startLine,
                originalLine: u?.originalLine ?? c.line,
                originalStartLine: u?.originalStartLine ?? c.startLine,
                diffSide: c.diffSide,
                isResolved: c.isResolved,
                isOutdated: c.isOutdated,
                comments: c.comments.nodes.map(p => ({
                  id: p.id,
                  body: p.body,
                  authorLogin: p.author?.login ?? "unknown",
                  avatarUrl: p.author?.avatarUrl,
                  createdAt: p.createdAt,
                  updatedAt: p.updatedAt
                }))
              };
            if (l) {
              const p = new Map((l.comments ?? []).map(f => [f.id, f])),
                g = a.map(f => {
                  const v = p.get(f.id);
                  return {
                    id: f.id,
                    path: f.path,
                    line: f.line,
                    startLine: f.startLine,
                    originalLine: v?.originalLine ?? f.line,
                    originalStartLine: v?.originalStartLine ?? f.startLine,
                    diffSide: f.diffSide,
                    isResolved: f.isResolved,
                    isOutdated: f.isOutdated,
                    comments: f.comments.nodes.map(b => ({
                      id: b.id,
                      body: b.body,
                      authorLogin: b.author?.login ?? "unknown",
                      avatarUrl: b.author?.avatarUrl,
                      createdAt: b.createdAt,
                      updatedAt: b.updatedAt
                    }))
                  };
                });
              this.updatePRCacheEntry(t, {
                comments: g
              });
            }
            return h;
          } catch (s) {
            console.error("[GithubPRService] Error replying to review thread:", s);
            return;
          }
        }
        async getPullRequestFiles(e) {
          const t = this.getPRCacheEntry(e);
          return t?.filesData ? t.filesData : this._fetchPullRequestFiles(e);
        }
        async _fetchPullRequestFiles(e) {
          const t = this.getPRCacheEntry(e),
            n = performance.now(),
            i = {
              files: [],
              baseSha: "",
              headSha: ""
            },
            r = zar(e);
          if (!r) return this.logService.warn("[GithubPRService] Invalid PR URL for files:", e), i;
          const {
              owner: s,
              repo: o,
              prNumber: a
            } = r,
            c = await this.getGitHubAccessToken();
          if (!c) return this.logService.warn("[GithubPRService] No GitHub access token available for fetching PR files"), i;
          try {
            const l = performance.now(),
              p = (await this.graphqlRequest(`
				query GetPRShas($owner: String!, $repo: String!, $prNumber: Int!) {
					repository(owner: $owner, name: $repo) {
						pullRequest(number: $prNumber) {
							baseRefOid
							headRefOid
						}
					}
				}
			`, {
                owner: s,
                repo: o,
                prNumber: a
              }, c, "GetPRShas")).repository?.pullRequest;
            if (!p) throw new Error(`PR #${a} not found`);
            const g = p.headRefOid,
              f = await this.getMergeBase(s, o, p.baseRefOid, g, c);
            f !== p.baseRefOid && console.debug(`[PR Diff API] Using merge base ${f.slice(0, 7)} instead of baseRefOid ${p.baseRefOid.slice(0, 7)}`);
            const v = await this.getPullRequestFilesREST(s, o, a, c);
            if (console.debug(`[PR Diff API] Fetch PR info + file list (${v.length} files): ${(performance.now() - l).toFixed(0)}ms (1 GraphQL + REST API)`), v.length === 0) {
              const L = (performance.now() - n).toFixed(0);
              return console.debug(`[PR Diff API] Total: ${L}ms for 0 files (1 GraphQL query, no content fetch needed)`), {
                files: [],
                baseSha: f,
                headSha: g
              };
            }
            const b = performance.now(),
              y = [],
              w = new Map();
            for (let L = 0; L < v.length; L++) {
              const O = v[L],
                F = this.mapRESTStatus(O.status),
                H = `f_${L}`,
                B = O.previous_filename;
              if (w.set(O.filename, {
                path: O.filename,
                previousPath: B,
                status: F,
                alias: H,
                additions: O.additions,
                deletions: O.deletions
              }), F !== "added") {
                const G = B ?? O.filename;
                y.push(`
						${H}_base: object(expression: "${f}:${G}") {
							... on Blob { text isBinary }
						}
					`);
              }
              F !== "deleted" && y.push(`
						${H}_head: object(expression: "${g}:${O.filename}") {
							... on Blob { text isBinary }
						}
					`);
            }
            const E = `
				query GetFileContents($owner: String!, $repo: String!) {
					repository(owner: $owner, name: $repo) {
						${y.join(`
`)}
					}
				}
			`,
              x = await this.graphqlRequest(E, {
                owner: s,
                repo: o
              }, c, "GetFileContents");
            console.debug(`[PR Diff API] Fetch file contents (${y.length} blobs in 1 query): ${(performance.now() - b).toFixed(0)}ms`);
            const A = [];
            for (const [L, {
              previousPath: O,
              status: F,
              alias: H,
              additions: B,
              deletions: G
            }] of w) {
              const j = x.repository[`${H}_base`],
                q = x.repository[`${H}_head`];
              if (j?.isBinary || q?.isBinary) continue;
              const z = j?.text ?? void 0,
                Y = q?.text ?? void 0;
              A.push({
                filename: L,
                previousFilename: O,
                status: F,
                originalContents: z,
                modifiedContents: Y,
                additions: B,
                deletions: G
              });
            }
            const M = (performance.now() - n).toFixed(0);
            console.debug(`[PR Diff API] Total: ${M}ms for ${A.length} files (2 GraphQL + 1 REST API queries)`);
            const D = {
              files: A,
              baseSha: f,
              headSha: g
            };
            return this.updatePRCacheEntry(e, {
              filesData: D
            }), D;
          } catch (l) {
            return console.error("[GithubPRService] Error fetching PR files:", l), t?.filesData ?? i;
          }
        }
        mapRESTStatus(e) {
          switch (e.toLowerCase()) {
            case "added":
              return "added";
            case "removed":
              return "deleted";
            case "renamed":
              return "renamed";
            case "modified":
            case "changed":
            default:
              return "modified";
          }
        }
        async getPullRequestFilesREST(e, t, n, i) {
          const r = [];
          let s = 1;
          const o = 100,
            a = this.githubRpcClient.isEnabled();
          for (;;) {
            const c = await this.restRequestThroughRpc("GET", `/repos/${e}/${t}/pulls/${n}/files?per_page=${o}&page=${s}`, i, {
              pathTemplate: "/repos/{owner}/{repo}/pulls/{pull_number}/files",
              useRpc: a
            });
            if (c.status < 200 || c.status >= 300) throw new Error(tcr("GitHub REST API", c));
            const l = JSON.parse(c.body);
            if (r.push(...l), l.length < o) break;
            s++;
          }
          return r;
        }
        async getCurrentUserLogin() {
          if (this.cachedCurrentUserLogin) return this.cachedCurrentUserLogin;
          const e = await this.getGitHubAccessToken();
          if (!e) {
            this.logService.warn("[GithubPRService] No GitHub access token available for fetching current user");
            return;
          }
          try {
            const t = await this.graphqlRequest(QXh, {}, e);
            return this.cachedCurrentUserLogin = t.viewer.login, this.cachedCurrentUserLogin;
          } catch (t) {
            console.error("[GithubPRService] Error fetching current user:", t);
            return;
          }
        }
        async getCommitAuthorAvatar(e) {
          const t = this.commitAvatarCache.get(e);
          if (t !== void 0) return t ?? void 0;
          const n = await this.getGitHubAccessToken();
          if (n) try {
            const i = await this.gitContextService.getGitUpstreamURL();
            if (!i || !i.includes("github.com")) return;
            const r = i.match(/github\.com[:/]([^/]+)\/([^/.]+)/);
            if (!r) return;
            const [, s, o] = r,
              l = (await this.graphqlRequest(`
				query GetCommitAuthor($owner: String!, $repo: String!, $sha: GitObjectID!) {
					repository(owner: $owner, name: $repo) {
						object(oid: $sha) {
							... on Commit {
								author {
									user {
										login
										avatarUrl(size: 64)
									}
								}
							}
						}
					}
				}
			`, {
                owner: s,
                repo: o,
                sha: e
              }, n)).repository.object?.author?.user;
            if (l?.avatarUrl) return this.commitAvatarCache.set(e, l.avatarUrl), l.avatarUrl;
            this.commitAvatarCache.set(e, null);
            return;
          } catch (i) {
            console.warn("[GithubPRService] Error fetching commit author avatar:", i), this.commitAvatarCache.set(e, null);
            return;
          }
        }
        async getJobStepInfo(e, t, n, i) {
          const r = await this.getGitHubAccessToken();
          if (r) try {
            const s = await this.restRequestThroughRpc("GET", `/repos/${e}/${t}/actions/jobs/${n}`, r, {
              pathTemplate: "/repos/{owner}/{repo}/actions/jobs/{job_id}"
            });
            if (s.status < 200 || s.status >= 300) return;
            const o = JSON.parse(s.body),
              a = [];
            if (a.push(`Job: ${o.name}`), a.push(`Status: ${o.conclusion || "unknown"}`), a.push(""), a.push("Steps:"), o.steps && o.steps.length > 0) for (const b of o.steps) {
              const y = b.conclusion === "success" ? "\u2713" : b.conclusion === "failure" ? "\u2717" : b.conclusion === "skipped" ? "\u25CB" : "?";
              a.push(`  ${y} ${b.name} (${b.conclusion || b.status})`);
            } else a.push("  No step information available");
            a.push(""), a.push("Note: Full logs not available (runner may have lost connection)");
            const c = a.join(`
`),
              l = this.workspaceContextService.getWorkspace();
            if (!l.folders || l.folders.length === 0) return {
              preview: c,
              logsPath: ""
            };
            const u = await mH(l, this.pathService),
              h = _Ro(u),
              p = Ae.joinPath(h, `pr-${i}`),
              g = Ae.joinPath(p, "checks");
            await this.fileService.createFolder(g);
            const f = `job-${n}-steps.log`,
              v = Ae.joinPath(g, f);
            return await this.fileService.writeFile(v, Ai.fromString(c)), {
              preview: c,
              logsPath: v.fsPath
            };
          } catch (s) {
            console.error("[GithubPRService] Error fetching job step info:", s);
            return;
          }
        }
        async mergePullRequest(e) {
          const {
              prNodeId: t,
              prUrl: n,
              mergeMethod: i = "SQUASH"
            } = e,
            r = await this.getGitHubAccessToken();
          if (!r) throw this.logService.warn("[GithubPRService] No GitHub access token available for merging PR"), new Error("No GitHub access token available");
          const o = (await this.graphqlRequest(JXh, {
            pullRequestId: t,
            mergeMethod: i
          }, r)).mergePullRequest?.pullRequest?.merged === !0;
          if (o) {
            const a = this.getPRCacheEntry(n);
            if (a?.pullRequest) {
              const c = a.pullRequest,
                l = new _jt({
                  number: c.number,
                  title: c.title,
                  url: c.url,
                  repository: c.repository,
                  isDraft: c.isDraft,
                  description: c.description,
                  descriptionRaw: c.descriptionRaw,
                  author: c.author,
                  headRef: c.headRef,
                  headSha: c.headSha,
                  baseRef: c.baseRef,
                  state: "merged",
                  mergedAt: new Date().toISOString(),
                  closedAt: c.closedAt,
                  createdAt: c.createdAt,
                  updatedAt: new Date().toISOString()
                });
              this.updatePRCacheEntry(n, {
                pullRequest: l
              });
            }
          }
          return o;
        }
        async closePullRequest(e) {
          const {
              prNodeId: t,
              prUrl: n
            } = e,
            i = await this.getGitHubAccessToken();
          if (!i) throw this.logService.warn("[GithubPRService] No GitHub access token available for closing PR"), new Error("No GitHub access token available");
          const s = (await this.graphqlRequest(eZh, {
            pullRequestId: t
          }, i)).closePullRequest?.pullRequest?.closed === !0;
          if (s) {
            const o = this.getPRCacheEntry(n);
            if (o?.pullRequest) {
              const a = o.pullRequest,
                c = new _jt({
                  number: a.number,
                  title: a.title,
                  url: a.url,
                  repository: a.repository,
                  isDraft: a.isDraft,
                  description: a.description,
                  descriptionRaw: a.descriptionRaw,
                  author: a.author,
                  headRef: a.headRef,
                  headSha: a.headSha,
                  baseRef: a.baseRef,
                  state: "closed",
                  mergedAt: a.mergedAt,
                  closedAt: new Date().toISOString(),
                  createdAt: a.createdAt,
                  updatedAt: new Date().toISOString()
                });
              this.updatePRCacheEntry(n, {
                pullRequest: c
              });
            }
          }
          return s;
        }
        async enableAutoMerge(e) {
          const {
              prNodeId: t,
              prUrl: n,
              mergeMethod: i = "SQUASH"
            } = e,
            r = await this.getGitHubAccessToken();
          if (!r) throw this.logService.warn("[GithubPRService] No GitHub access token available for enabling auto-merge"), new Error("No GitHub access token available");
          const o = (await this.graphqlRequest(tZh, {
            pullRequestId: t,
            mergeMethod: i
          }, r)).enablePullRequestAutoMerge?.pullRequest?.autoMergeRequest != null;
          if (o) {
            const c = this.getPRCacheEntry(n)?.mergeInfo,
              l = {
                id: c?.id ?? t,
                mergeable: c?.mergeable ?? "UNKNOWN",
                mergeStateStatus: c?.mergeStateStatus ?? "UNKNOWN",
                canMerge: c?.canMerge ?? !1,
                autoMergeEnabled: !0,
                viewerCanEnableAutoMerge: !1
              };
            this.updatePRCacheEntry(n, {
              mergeInfo: l
            });
          }
          return o;
        }
        async disableAutoMerge(e) {
          const {
              prNodeId: t,
              prUrl: n
            } = e,
            i = await this.getGitHubAccessToken();
          if (!i) throw this.logService.warn("[GithubPRService] No GitHub access token available for disabling auto-merge"), new Error("No GitHub access token available");
          const s = (await this.graphqlRequest(nZh, {
              pullRequestId: t
            }, i)).disablePullRequestAutoMerge?.pullRequest,
            o = s != null && s.autoMergeRequest === null;
          if (o) {
            const c = this.getPRCacheEntry(n)?.mergeInfo,
              l = {
                id: c?.id ?? t,
                mergeable: c?.mergeable ?? "UNKNOWN",
                mergeStateStatus: c?.mergeStateStatus ?? "UNKNOWN",
                canMerge: c?.canMerge ?? !1,
                autoMergeEnabled: !1,
                viewerCanEnableAutoMerge: c?.viewerCanEnableAutoMerge ?? !1
              };
            this.updatePRCacheEntry(n, {
              mergeInfo: l
            });
          }
          return o;
        }
        async getJobLogs(e, t, n, i) {
          const r = z7_(e);
          if (!r) {
            this.logService.warn("[GithubPRService] Could not parse job URL:", e);
            return;
          }
          const {
              owner: s,
              repo: o
            } = r,
            a = n ?? r.jobId,
            c = await this.getGitHubAccessToken();
          if (!c) {
            this.logService.warn("[GithubPRService] No GitHub access token available for fetching job logs");
            return;
          }
          try {
            const l = await this.restRequestThroughRpc("GET", `/repos/${s}/${o}/actions/jobs/${a}/logs`, c, {
              pathTemplate: "/repos/{owner}/{repo}/actions/jobs/{job_id}/logs"
            });
            if (l.status < 200 || l.status >= 300) {
              if (l.status === 404) return this.getJobStepInfo(s, o, a, t);
              throw new Error(tcr("GitHub REST API", l));
            }
            const u = l.body,
              h = K7_(u),
              p = this.workspaceContextService.getWorkspace();
            if (!p.folders || p.folders.length === 0) {
              this.logService.warn("[GithubPRService] No workspace folder available for writing logs");
              return;
            }
            const g = await mH(p, this.pathService),
              f = _Ro(g),
              v = Ae.joinPath(f, `pr-${t}`),
              b = Ae.joinPath(v, "checks");
            await this.fileService.createFolder(b);
            const y = i?.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, ""),
              w = y && y.length > 0 ? `${y}.log` : `job-${a}.log`,
              E = Ae.joinPath(b, w);
            await this.fileService.writeFile(E, Ai.fromString(h));
            const x = 5e4;
            let A;
            if (h.length > x) {
              const M = h.length - x;
              let D = h.slice(M);
              const L = D.indexOf(`
`);
              if (L > 0 && (D = D.slice(L + 1)), !D.split(`
`)[0].startsWith("\u25B6 ")) {
                const F = h.slice(0, M),
                  H = F.lastIndexOf(`
\u25B6 `);
                if (H !== -1) {
                  const B = H + 1,
                    G = F.indexOf(`
`, B);
                  D = `${G !== -1 ? F.slice(B, G) : F.slice(B)}
  ... (truncated) ...
${D}`;
                }
              }
              A = `... (showing last ~${x} chars, full logs at ${E.fsPath}) ...

${D}`;
            } else A = h;
            return {
              preview: A,
              logsPath: E.fsPath
            };
          } catch (l) {
            console.error("[GithubPRService] Error fetching job logs:", l);
            return;
          }
        }
        refreshCache() {
          this.cachedCurrentUserLogin = void 0;
        }
      }