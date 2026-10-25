dgs = class extends at {
        constructor(t, e, n, i, r, s, o, a) {
          super(), this.gitContextService = t, this.authenticationService = e, this.logService = n, this.fileService = i, this.workspaceContextService = r, this.pathService = s, this.structuredLogService = o, this.githubRpcClient = a, this._prDetailCache = Sc("githubPR.prDetailCache", {}), this.prDetailCache = this._prDetailCache, this.commitAvatarCache = new Map();
        }
        updatePRCacheEntry(t, e) {
          const n = this._prDetailCache.get(),
            i = n[t],
            s = {
              ...{
                prUrl: t,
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
              ...e,
              prUrl: t,
              lastUpdatedAt: Date.now()
            };
          this._prDetailCache.set({
            ...n,
            [t]: s
          }, void 0);
        }
        getPRCacheEntry(t) {
          return this._prDetailCache.get()[t];
        }
        async getOrFetchPRDetails(t, e = !1) {
          const n = this.getPRCacheEntry(t);
          if (n?.hasFetched && !e) return n;
          const i = this.parsePrUrl(t);
          if (!i) throw new Error(`Invalid PR URL: ${t}`);
          const {
              owner: r,
              repo: s,
              prNumber: o
            } = i,
            a = await this.getGitHubAccessToken();
          if (!a) throw new Error("No GitHub access token available");
          this.updatePRCacheEntry(t, {
            isCheckStatusLoading: !0,
            isCommentsLoading: !0,
            isMergeInfoLoading: !0
          });
          try {
            const c = (await this.graphqlRequest(QGf, {
              owner: r,
              repo: s,
              prNumber: o
            }, a)).repository?.pullRequest;
            if (!c) throw new Error(`PR not found: ${t}`);
            const u = this.convertToUserPullRequest(c, `${r}/${s}`),
              d = c.commits?.nodes?.[0]?.commit,
              h = d?.statusCheckRollup,
              p = d?.deployments?.nodes || [];
            let f = h?.contexts?.nodes || [];
            const g = h?.contexts?.pageInfo;
            if (g?.hasNextPage) {
              const k = await this.getAllPRCheckContexts(t, g.endCursor);
              f = [...f, ...k];
            }
            const _ = this.processCheckStatusFromContextsAndDeployments(f, p),
              b = this.processMergeInfo(c);
            let y = this.processReviewThreads(c.reviewThreads?.nodes || []);
            if (c.reviewThreads?.pageInfo?.hasNextPage) {
              const k = await this.getAllPRComments(t, c.reviewThreads.pageInfo.endCursor);
              y = [...y, ...k.threads];
            }
            const S = this.processTopLevelComments(c.comments?.nodes || []);
            return this.updatePRCacheEntry(t, {
              pullRequest: u,
              checkStatus: _,
              isCheckStatusLoading: !1,
              comments: y,
              topLevelComments: S,
              isCommentsLoading: !1,
              mergeInfo: b,
              isMergeInfoLoading: !1,
              hasFetched: !0
            }), this.getPRCacheEntry(t);
          } catch (l) {
            throw this.updatePRCacheEntry(t, {
              isCheckStatusLoading: !1,
              isCommentsLoading: !1,
              isMergeInfoLoading: !1
            }), l;
          }
        }
        processCheckStatusFromContextsAndDeployments(t, e) {
          let n = 0,
            i = 0,
            r = 0,
            s = 0,
            o = 0;
          const a = [];
          for (const d of t) if (d.__typename === "CheckRun") {
            let h;
            d.status === "COMPLETED" ? d.conclusion === "SUCCESS" ? (n++, h = "success") : d.conclusion === "NEUTRAL" ? (s++, h = "neutral") : d.conclusion === "SKIPPED" ? (o++, h = "skipped") : d.conclusion === "FAILURE" || d.conclusion === "TIMED_OUT" || d.conclusion === "CANCELLED" || d.conclusion === "ACTION_REQUIRED" ? (i++, h = "failure") : (r++, h = "pending") : (r++, h = "pending");
            const p = [];
            if (d.annotations?.nodes) for (const f of d.annotations.nodes) p.push({
              path: f.path,
              startLine: f.location?.start?.line ?? 0,
              endLine: f.location?.end?.line ?? 0,
              level: f.annotationLevel,
              message: f.message,
              title: f.title || void 0
            });
            a.push({
              name: d.name,
              status: h,
              detailsUrl: d.detailsUrl || void 0,
              summary: d.summary || void 0,
              text: d.text || void 0,
              annotations: p.length > 0 ? p : void 0,
              databaseId: d.databaseId
            });
          } else if (d.__typename === "StatusContext") {
            let h;
            switch (d.state) {
              case "SUCCESS":
                n++, h = "success";
                break;
              case "FAILURE":
              case "ERROR":
                i++, h = "failure";
                break;
              case "PENDING":
              default:
                r++, h = "pending";
                break;
            }
            a.push({
              name: d.context,
              status: h,
              detailsUrl: d.targetUrl || void 0,
              description: d.description || void 0
            });
          }
          const l = n + i + r + s + o;
          let c;
          l === 0 ? c = "unknown" : i > 0 ? c = "failure" : r > 0 ? c = "pending" : c = "success";
          const u = E_0(t, e);
          return {
            overallStatus: c,
            successCount: n,
            failureCount: i,
            pendingCount: r,
            neutralCount: s,
            skippedCount: o,
            totalCount: l,
            previewLinks: u,
            checks: a
          };
        }
        processMergeInfo(t) {
          const e = t.mergeable === "MERGEABLE" && t.mergeStateStatus !== "BLOCKED" && t.state.toUpperCase() === "OPEN",
            n = t;
          return {
            id: t.id,
            mergeable: t.mergeable,
            mergeStateStatus: t.mergeStateStatus,
            canMerge: e,
            viewerCanEnableAutoMerge: n.viewerCanEnableAutoMerge ?? !1,
            autoMergeEnabled: n.autoMergeRequest != null
          };
        }
        processReviewThreads(t) {
          return t.filter(e => e.path).map(e => ({
            id: e.id,
            path: e.path,
            line: e.line,
            startLine: e.startLine,
            originalLine: e.originalLine,
            originalStartLine: e.originalStartLine,
            diffSide: e.diffSide,
            isResolved: e.isResolved,
            isOutdated: e.isOutdated,
            comments: e.comments.nodes.map(n => ({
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
        processTopLevelComments(t) {
          return t.map(e => ({
            id: e.id,
            body: e.body,
            authorLogin: e.author?.login || "unknown",
            avatarUrl: e.author?.avatarUrl,
            createdAt: e.createdAt,
            updatedAt: e.updatedAt
          }));
        }
        async getGitHubAccessToken() {
          try {
            const t = await this.authenticationService.getSessions($lt, OPi, void 0, !0);
            if (t.length > 0) return this.structuredLogService.debug("github_auth", "Access token retrieved successfully", {
              sessionCount: t.length
            }), t[0].accessToken;
            this.structuredLogService.debug("github_auth", "No existing session found - user needs to connect");
            return;
          } catch (t) {
            this.structuredLogService.error("github_auth", "Failed to get access token", t, {
              providerId: $lt
            }), this.logService.error("[GithubPRService] Failed to get GitHub access token:", t);
            return;
          }
        }
        async triggerGitHubLogin() {
          this.structuredLogService.debug("github_auth", "Login flow triggered", {
            providerId: $lt,
            scopes: OPi
          });
          try {
            this.logService.info("[GithubPRService] Triggering GitHub login flow");
            const t = await this.authenticationService.createSession($lt, OPi, {
              activateImmediate: !0
            });
            return t?.accessToken ? (this.structuredLogService.debug("github_auth", "Login successful", {
              providerId: $lt,
              hasToken: !0
            }), this.refreshCache(), !0) : (this.structuredLogService.warn("github_auth", "Login returned no token", {
              providerId: $lt,
              hasSession: !!t
            }), !1);
          } catch (t) {
            return Ra(t) ? (this.structuredLogService.debug("github_auth", "Login cancelled by user"), this.logService.info("[GithubPRService] GitHub login was cancelled")) : (this.structuredLogService.error("github_auth", "Login failed", t, {
              providerId: $lt
            }), this.logService.error("[GithubPRService] Failed to authenticate with GitHub:", t)), !1;
          }
        }
        async getMergeBase(t, e, n, i, r) {
          const s = await this.restRequestThroughRpc("GET", `/repos/${t}/${e}/compare/${n}...${i}`, r, {
            pathTemplate: "/repos/{owner}/{repo}/compare/{basehead}"
          });
          if (s.status < 200 || s.status >= 300) throw new Error(ugs("GitHub Compare API", s));
          return JSON.parse(s.body).merge_base_commit.sha;
        }
        async graphqlRequest(t, e, n, i) {
          const r = i ?? this.extractQueryName(t),
            s = {
              query: t,
              variables: e,
              operationName: i
            };
          let o;
          if (this.githubRpcClient.isEnabled()) try {
            o = await this.githubRpcClient.request({
              method: "POST",
              path: "/graphql",
              body: s,
              caller: Vwl,
              pathTemplate: "/graphql",
              tokenOverride: n
            });
          } catch (l) {
            if (!(l instanceof lgs) && !(l instanceof ags)) throw l;
            o = await this.graphqlDirectFetch(s, n);
          } else o = await this.graphqlDirectFetch(s, n);
          if (this.logRateLimitInfoFromHeaders(o.headers, r), o.status < 200 || o.status >= 300) throw new Error(ugs("GitHub API", o));
          const a = JSON.parse(o.body);
          if (a.errors && a.errors.length > 0) throw new Error(`GitHub GraphQL error: ${a.errors.map(l => l.message).join(", ")}`);
          return a.data;
        }
        async restRequestThroughRpc(t, e, n, i) {
          if (i.useRpc ?? this.githubRpcClient.isEnabled()) try {
            return await this.githubRpcClient.request({
              method: t,
              path: e,
              caller: Vwl,
              pathTemplate: i.pathTemplate,
              acceptHeader: i.accept,
              tokenOverride: n
            });
          } catch (s) {
            if (!(s instanceof lgs) && !(s instanceof ags)) throw s;
          }
          return this.restDirectFetch(t, e, n, i.accept);
        }
        async restDirectFetch(t, e, n, i) {
          const r = await fetch(`https://api.github.com${e}`, {
              method: t,
              headers: {
                Authorization: `Bearer ${n}`,
                Accept: i ?? "application/vnd.github.v3+json",
                "User-Agent": "Cursor-IDE"
              }
            }),
            s = await r.text(),
            o = {};
          return r.headers.forEach((a, l) => {
            o[l.toLowerCase()] = a;
          }), {
            status: r.status,
            statusText: r.statusText,
            headers: o,
            body: s
          };
        }
        async graphqlDirectFetch(t, e) {
          const n = await fetch("https://api.github.com/graphql", {
              method: "POST",
              headers: {
                Authorization: `Bearer ${e}`,
                "Content-Type": "application/json",
                "User-Agent": "Cursor-IDE"
              },
              body: JSON.stringify(t)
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
        logRateLimitInfoFromHeaders(t, e) {
          const n = t["x-ratelimit-used"],
            i = t["x-ratelimit-limit"],
            r = t["x-ratelimit-reset"],
            s = n ? parseInt(n, 10) : 0,
            o = i ? parseInt(i, 10) : 5e3,
            a = r ? parseInt(r, 10) : 0,
            l = Math.floor(Date.now() / 1e3),
            c = Math.max(0, a - l),
            u = Math.floor(c / 60),
            d = 3600,
            h = d - c;
          let p = "";
          if (h > 60 && s > 0) {
            const f = s / h,
              g = Math.round(f * d);
            g > o && (p = ` \u26A0\uFE0F PROJECTED: ${g} (${Math.round(g / o * 100)}% of limit)`);
          }
          this.logService.debug(`[GitHub API] ${e} - Used: ${s}/${o} | Resets in ${u}m${p}`);
        }
        extractQueryName(t) {
          return t.match(/(?:query|mutation)\s+(\w+)/)?.[1] ?? "UnknownQuery";
        }
        convertToUserPullRequest(t, e) {
          return new mIn({
            number: t.number,
            title: t.title,
            url: t.url,
            repository: t.repository?.nameWithOwner || e,
            isDraft: t.isDraft,
            description: t.bodyHTML || t.body || "",
            descriptionRaw: t.body || "",
            author: t.author?.login || "",
            headRef: t.headRefName,
            headSha: t.headRefOid || "",
            baseRef: t.baseRefName,
            state: t.state.toLowerCase(),
            mergedAt: t.mergedAt || void 0,
            closedAt: t.closedAt || void 0,
            createdAt: t.createdAt,
            updatedAt: t.updatedAt
          });
        }
        async hasGitHubConnection() {
          try {
            const t = await this.authenticationService.getSessions($lt, OPi, void 0, !0),
              e = t.length > 0;
            return this.structuredLogService.debug("github_auth", "Connection check completed", {
              hasConnection: e,
              sessionCount: t.length
            }), e;
          } catch (t) {
            return this.structuredLogService.error("github_auth", "Connection check failed", t), !1;
          }
        }
        parsePrUrl(t) {
          try {
            const n = new URL(t).pathname.split("/").filter(Boolean);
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
          } catch (e) {
            this.logService.error("[GithubPRService] Failed to parse PR URL:", t, e);
          }
        }
        async getAllPRComments(t, e) {
          const n = {
              threads: [],
              hasMore: !1
            },
            i = ngs(t);
          if (!i) return this.logService.warn("[GithubPRService] Invalid PR URL for comments:", t), n;
          const {
              owner: r,
              repo: s,
              prNumber: o
            } = i,
            a = await this.getGitHubAccessToken();
          if (!a) return this.logService.warn("[GithubPRService] No GitHub access token available for fetching comments"), n;
          try {
            const l = [];
            let c = !0,
              u = e ?? null;
            for (; c;) {
              const h = (await this.graphqlRequest(zGf, {
                owner: r,
                repo: s,
                prNumber: o,
                first: 100,
                after: u
              }, a)).repository?.pullRequest;
              if (!h) return this.logService.warn("[GithubPRService] PR not found for comments:", t), n;
              const p = h.reviewThreads;
              l.push(...this.processReviewThreads(p.nodes)), c = p.pageInfo.hasNextPage, u = p.pageInfo.endCursor;
            }
            return {
              threads: l,
              hasMore: !1
            };
          } catch (l) {
            return console.error("[GithubPRService] Error fetching PR comments:", l), n;
          }
        }
        async getAllPRCheckContexts(t, e) {
          const n = ngs(t);
          if (!n) return this.logService.warn("[GithubPRService] Invalid PR URL for check contexts:", t), [];
          const {
              owner: i,
              repo: r,
              prNumber: s
            } = n,
            o = await this.getGitHubAccessToken();
          if (!o) return this.logService.warn("[GithubPRService] No GitHub access token available for fetching check contexts"), [];
          try {
            const a = [];
            let l = !0,
              c = e ?? null;
            for (; l;) {
              const d = (await this.graphqlRequest(VGf, {
                owner: i,
                repo: r,
                prNumber: s,
                first: 100,
                after: c
              }, o)).repository?.pullRequest;
              if (!d) return this.logService.warn("[GithubPRService] PR not found for check contexts:", t), [];
              const p = d.commits?.nodes?.[0]?.commit?.statusCheckRollup?.contexts;
              if (!p) return a;
              a.push(...(p.nodes || [])), l = p.pageInfo.hasNextPage, c = p.pageInfo.endCursor;
            }
            return a;
          } catch (a) {
            return console.error("[GithubPRService] Error fetching PR check contexts:", a), [];
          }
        }
        async resolveReviewThread(t) {
          const e = await this.getGitHubAccessToken();
          if (!e) return this.logService.warn("[GithubPRService] No GitHub access token available for resolving thread"), !1;
          try {
            return (await this.graphqlRequest(KGf, {
              threadId: t
            }, e)).resolveReviewThread?.thread?.isResolved === !0;
          } catch (n) {
            return console.error("[GithubPRService] Error resolving review thread:", n), !1;
          }
        }
        async addPullRequestReviewComment(t) {
          const {
              prUrl: e,
              path: n,
              body: i,
              line: r,
              startLine: s,
              side: o = "RIGHT"
            } = t,
            a = ngs(e);
          if (!a) {
            this.logService.warn("[GithubPRService] Invalid PR URL for adding comment:", e);
            return;
          }
          const {
              owner: l,
              repo: c,
              prNumber: u
            } = a,
            d = await this.getGitHubAccessToken();
          if (!d) {
            this.logService.warn("[GithubPRService] No GitHub access token available for adding review comment");
            return;
          }
          try {
            const p = await this.graphqlRequest(`
				query GetPRId($owner: String!, $repo: String!, $prNumber: Int!) {
					repository(owner: $owner, name: $repo) {
						pullRequest(number: $prNumber) {
							id
							headRefOid
						}
					}
				}
			`, {
                owner: l,
                repo: c,
                prNumber: u
              }, d, "GetPRId"),
              f = p.repository?.pullRequest?.id,
              g = p.repository?.pullRequest?.headRefOid;
            if (!f || !g) {
              this.logService.warn("[GithubPRService] Could not get PR ID or head SHA for adding comment");
              return;
            }
            const _ = {
              pullRequestId: f,
              commitOID: g,
              body: i,
              path: n,
              line: r,
              side: o
            };
            s !== void 0 && s !== r && (_.startLine = s, _.startSide = o);
            const y = (await this.graphqlRequest(YGf, _, d, "AddPullRequestReviewComment")).addPullRequestReview?.pullRequestReview?.pullRequest?.reviewThreads?.nodes,
              S = y?.[y.length - 1];
            if (!S) {
              this.logService.warn("[GithubPRService] No thread returned from add comment mutation");
              return;
            }
            const k = {
                id: S.id,
                path: S.path,
                line: S.line,
                startLine: S.startLine,
                originalLine: S.line,
                originalStartLine: S.startLine,
                diffSide: S.diffSide,
                isResolved: S.isResolved,
                isOutdated: S.isOutdated,
                comments: S.comments.nodes.map(T => ({
                  id: T.id,
                  body: T.body,
                  authorLogin: T.author?.login ?? "unknown",
                  avatarUrl: T.author?.avatarUrl,
                  createdAt: T.createdAt,
                  updatedAt: T.updatedAt
                }))
              },
              w = this.getPRCacheEntry(e);
            if (w) {
              const T = [...(w.comments || []), k];
              this.updatePRCacheEntry(e, {
                comments: T
              });
            }
            return k;
          } catch (h) {
            throw console.error("[GithubPRService] Error adding review comment:", h), h;
          }
        }
        async replyToReviewThread(t) {
          const {
              prUrl: e,
              threadId: n,
              body: i
            } = t,
            r = await this.getGitHubAccessToken();
          if (!r) {
            this.logService.warn("[GithubPRService] No GitHub access token available for replying to thread");
            return;
          }
          try {
            const o = (await this.graphqlRequest(XGf, {
              threadId: n,
              body: i
            }, r, "ReplyToReviewThread")).addPullRequestReviewThreadReply?.comment;
            if (!o) {
              this.logService.warn("[GithubPRService] No comment returned from reply mutation");
              return;
            }
            const a = o.pullRequestReview?.pullRequest?.reviewThreads?.nodes ?? [],
              l = a.find(h => h.id === n);
            if (!l) {
              this.logService.warn("[GithubPRService] Could not find updated thread in response");
              return;
            }
            const c = this.getPRCacheEntry(e),
              u = c?.comments?.find(h => h.id === l.id),
              d = {
                id: l.id,
                path: l.path,
                line: l.line,
                startLine: l.startLine,
                originalLine: u?.originalLine ?? l.line,
                originalStartLine: u?.originalStartLine ?? l.startLine,
                diffSide: l.diffSide,
                isResolved: l.isResolved,
                isOutdated: l.isOutdated,
                comments: l.comments.nodes.map(h => ({
                  id: h.id,
                  body: h.body,
                  authorLogin: h.author?.login ?? "unknown",
                  avatarUrl: h.author?.avatarUrl,
                  createdAt: h.createdAt,
                  updatedAt: h.updatedAt
                }))
              };
            if (c) {
              const h = new Map((c.comments ?? []).map(f => [f.id, f])),
                p = a.map(f => {
                  const g = h.get(f.id);
                  return {
                    id: f.id,
                    path: f.path,
                    line: f.line,
                    startLine: f.startLine,
                    originalLine: g?.originalLine ?? f.line,
                    originalStartLine: g?.originalStartLine ?? f.startLine,
                    diffSide: f.diffSide,
                    isResolved: f.isResolved,
                    isOutdated: f.isOutdated,
                    comments: f.comments.nodes.map(_ => ({
                      id: _.id,
                      body: _.body,
                      authorLogin: _.author?.login ?? "unknown",
                      avatarUrl: _.author?.avatarUrl,
                      createdAt: _.createdAt,
                      updatedAt: _.updatedAt
                    }))
                  };
                });
              this.updatePRCacheEntry(e, {
                comments: p
              });
            }
            return d;
          } catch (s) {
            console.error("[GithubPRService] Error replying to review thread:", s);
            return;
          }
        }
        async getPullRequestFiles(t) {
          const e = this.getPRCacheEntry(t);
          return e?.filesData ? e.filesData : this._fetchPullRequestFiles(t);
        }
        async _fetchPullRequestFiles(t) {
          const e = this.getPRCacheEntry(t),
            n = performance.now(),
            i = {
              files: [],
              baseSha: "",
              headSha: ""
            },
            r = ngs(t);
          if (!r) return this.logService.warn("[GithubPRService] Invalid PR URL for files:", t), i;
          const {
              owner: s,
              repo: o,
              prNumber: a
            } = r,
            l = await this.getGitHubAccessToken();
          if (!l) return this.logService.warn("[GithubPRService] No GitHub access token available for fetching PR files"), i;
          try {
            const c = performance.now(),
              h = (await this.graphqlRequest(`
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
              }, l, "GetPRShas")).repository?.pullRequest;
            if (!h) throw new Error(`PR #${a} not found`);
            const p = h.headRefOid,
              f = await this.getMergeBase(s, o, h.baseRefOid, p, l);
            f !== h.baseRefOid && console.debug(`[PR Diff API] Using merge base ${f.slice(0, 7)} instead of baseRefOid ${h.baseRefOid.slice(0, 7)}`);
            const g = await this.getPullRequestFilesREST(s, o, a, l);
            if (console.debug(`[PR Diff API] Fetch PR info + file list (${g.length} files): ${(performance.now() - c).toFixed(0)}ms (1 GraphQL + REST API)`), g.length === 0) {
              const A = (performance.now() - n).toFixed(0);
              return console.debug(`[PR Diff API] Total: ${A}ms for 0 files (1 GraphQL query, no content fetch needed)`), {
                files: [],
                baseSha: f,
                headSha: p
              };
            }
            const _ = performance.now(),
              b = [],
              y = new Map();
            for (let A = 0; A < g.length; A++) {
              const P = g[A],
                M = this.mapRESTStatus(P.status),
                N = `f_${A}`,
                O = P.previous_filename;
              if (y.set(P.filename, {
                path: P.filename,
                previousPath: O,
                status: M,
                alias: N,
                additions: P.additions,
                deletions: P.deletions
              }), M !== "added") {
                const U = O ?? P.filename;
                b.push(`
						${N}_base: object(expression: "${f}:${U}") {
							... on Blob { text isBinary }
						}
					`);
              }
              M !== "deleted" && b.push(`
						${N}_head: object(expression: "${p}:${P.filename}") {
							... on Blob { text isBinary }
						}
					`);
            }
            const S = `
				query GetFileContents($owner: String!, $repo: String!) {
					repository(owner: $owner, name: $repo) {
						${b.join(`
`)}
					}
				}
			`,
              k = await this.graphqlRequest(S, {
                owner: s,
                repo: o
              }, l, "GetFileContents");
            console.debug(`[PR Diff API] Fetch file contents (${b.length} blobs in 1 query): ${(performance.now() - _).toFixed(0)}ms`);
            const w = [];
            for (const [A, {
              previousPath: P,
              status: M,
              alias: N,
              additions: O,
              deletions: U
            }] of y) {
              const j = k.repository[`${N}_base`],
                $ = k.repository[`${N}_head`];
              if (j?.isBinary || $?.isBinary) continue;
              const H = j?.text ?? void 0,
                W = $?.text ?? void 0;
              w.push({
                filename: A,
                previousFilename: P,
                status: M,
                originalContents: H,
                modifiedContents: W,
                additions: O,
                deletions: U
              });
            }
            const T = (performance.now() - n).toFixed(0);
            console.debug(`[PR Diff API] Total: ${T}ms for ${w.length} files (2 GraphQL + 1 REST API queries)`);
            const I = {
              files: w,
              baseSha: f,
              headSha: p
            };
            return this.updatePRCacheEntry(t, {
              filesData: I
            }), I;
          } catch (c) {
            return console.error("[GithubPRService] Error fetching PR files:", c), e?.filesData ?? i;
          }
        }
        mapRESTStatus(t) {
          switch (t.toLowerCase()) {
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
        async getPullRequestFilesREST(t, e, n, i) {
          const r = [];
          let s = 1;
          const o = 100,
            a = this.githubRpcClient.isEnabled();
          for (;;) {
            const l = await this.restRequestThroughRpc("GET", `/repos/${t}/${e}/pulls/${n}/files?per_page=${o}&page=${s}`, i, {
              pathTemplate: "/repos/{owner}/{repo}/pulls/{pull_number}/files",
              useRpc: a
            });
            if (l.status < 200 || l.status >= 300) throw new Error(ugs("GitHub REST API", l));
            const c = JSON.parse(l.body);
            if (r.push(...c), c.length < o) break;
            s++;
          }
          return r;
        }
        async getCurrentUserLogin() {
          if (this.cachedCurrentUserLogin) return this.cachedCurrentUserLogin;
          const t = await this.getGitHubAccessToken();
          if (!t) {
            this.logService.warn("[GithubPRService] No GitHub access token available for fetching current user");
            return;
          }
          try {
            const e = await this.graphqlRequest(ZGf, {}, t);
            return this.cachedCurrentUserLogin = e.viewer.login, this.cachedCurrentUserLogin;
          } catch (e) {
            console.error("[GithubPRService] Error fetching current user:", e);
            return;
          }
        }
        async getCommitAuthorAvatar(t) {
          const e = this.commitAvatarCache.get(t);
          if (e !== void 0) return e ?? void 0;
          const n = await this.getGitHubAccessToken();
          if (n) try {
            const i = await this.gitContextService.getGitUpstreamURL();
            if (!i || !i.includes("github.com")) return;
            const r = i.match(/github\.com[:/]([^/]+)\/([^/.]+)/);
            if (!r) return;
            const [, s, o] = r,
              c = (await this.graphqlRequest(`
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
                sha: t
              }, n)).repository.object?.author?.user;
            if (c?.avatarUrl) return this.commitAvatarCache.set(t, c.avatarUrl), c.avatarUrl;
            this.commitAvatarCache.set(t, null);
            return;
          } catch (i) {
            console.warn("[GithubPRService] Error fetching commit author avatar:", i), this.commitAvatarCache.set(t, null);
            return;
          }
        }
        async getJobStepInfo(t, e, n, i) {
          const r = await this.getGitHubAccessToken();
          if (r) try {
            const s = await this.restRequestThroughRpc("GET", `/repos/${t}/${e}/actions/jobs/${n}`, r, {
              pathTemplate: "/repos/{owner}/{repo}/actions/jobs/{job_id}"
            });
            if (s.status < 200 || s.status >= 300) return;
            const o = JSON.parse(s.body),
              a = [];
            if (a.push(`Job: ${o.name}`), a.push(`Status: ${o.conclusion || "unknown"}`), a.push(""), a.push("Steps:"), o.steps && o.steps.length > 0) for (const _ of o.steps) {
              const b = _.conclusion === "success" ? "\u2713" : _.conclusion === "failure" ? "\u2717" : _.conclusion === "skipped" ? "\u25CB" : "?";
              a.push(`  ${b} ${_.name} (${_.conclusion || _.status})`);
            } else a.push("  No step information available");
            a.push(""), a.push("Note: Full logs not available (runner may have lost connection)");
            const l = a.join(`
`),
              c = this.workspaceContextService.getWorkspace();
            if (!c.folders || c.folders.length === 0) return {
              preview: l,
              logsPath: ""
            };
            const u = await SX(c, this.pathService),
              d = Kml(u),
              h = st.joinPath(d, `pr-${i}`),
              p = st.joinPath(h, "checks");
            await this.fileService.createFolder(p);
            const f = `job-${n}-steps.log`,
              g = st.joinPath(p, f);
            return await this.fileService.writeFile(g, Ar.fromString(l)), {
              preview: l,
              logsPath: g.fsPath
            };
          } catch (s) {
            console.error("[GithubPRService] Error fetching job step info:", s);
            return;
          }
        }
        async mergePullRequest(t) {
          const {
              prNodeId: e,
              prUrl: n,
              mergeMethod: i = "SQUASH"
            } = t,
            r = await this.getGitHubAccessToken();
          if (!r) throw this.logService.warn("[GithubPRService] No GitHub access token available for merging PR"), new Error("No GitHub access token available");
          const o = (await this.graphqlRequest(JGf, {
            pullRequestId: e,
            mergeMethod: i
          }, r)).mergePullRequest?.pullRequest?.merged === !0;
          if (o) {
            const a = this.getPRCacheEntry(n);
            if (a?.pullRequest) {
              const l = a.pullRequest,
                c = new mIn({
                  number: l.number,
                  title: l.title,
                  url: l.url,
                  repository: l.repository,
                  isDraft: l.isDraft,
                  description: l.description,
                  descriptionRaw: l.descriptionRaw,
                  author: l.author,
                  headRef: l.headRef,
                  headSha: l.headSha,
                  baseRef: l.baseRef,
                  state: "merged",
                  mergedAt: new Date().toISOString(),
                  closedAt: l.closedAt,
                  createdAt: l.createdAt,
                  updatedAt: new Date().toISOString()
                });
              this.updatePRCacheEntry(n, {
                pullRequest: c
              });
            }
          }
          return o;
        }
        async closePullRequest(t) {
          const {
              prNodeId: e,
              prUrl: n
            } = t,
            i = await this.getGitHubAccessToken();
          if (!i) throw this.logService.warn("[GithubPRService] No GitHub access token available for closing PR"), new Error("No GitHub access token available");
          const s = (await this.graphqlRequest(eqf, {
            pullRequestId: e
          }, i)).closePullRequest?.pullRequest?.closed === !0;
          if (s) {
            const o = this.getPRCacheEntry(n);
            if (o?.pullRequest) {
              const a = o.pullRequest,
                l = new mIn({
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
                pullRequest: l
              });
            }
          }
          return s;
        }
        async enableAutoMerge(t) {
          const {
              prNodeId: e,
              prUrl: n,
              mergeMethod: i = "SQUASH"
            } = t,
            r = await this.getGitHubAccessToken();
          if (!r) throw this.logService.warn("[GithubPRService] No GitHub access token available for enabling auto-merge"), new Error("No GitHub access token available");
          const o = (await this.graphqlRequest(tqf, {
            pullRequestId: e,
            mergeMethod: i
          }, r)).enablePullRequestAutoMerge?.pullRequest?.autoMergeRequest != null;
          if (o) {
            const l = this.getPRCacheEntry(n)?.mergeInfo,
              c = {
                id: l?.id ?? e,
                mergeable: l?.mergeable ?? "UNKNOWN",
                mergeStateStatus: l?.mergeStateStatus ?? "UNKNOWN",
                canMerge: l?.canMerge ?? !1,
                autoMergeEnabled: !0,
                viewerCanEnableAutoMerge: !1
              };
            this.updatePRCacheEntry(n, {
              mergeInfo: c
            });
          }
          return o;
        }
        async disableAutoMerge(t) {
          const {
              prNodeId: e,
              prUrl: n
            } = t,
            i = await this.getGitHubAccessToken();
          if (!i) throw this.logService.warn("[GithubPRService] No GitHub access token available for disabling auto-merge"), new Error("No GitHub access token available");
          const s = (await this.graphqlRequest(nqf, {
              pullRequestId: e
            }, i)).disablePullRequestAutoMerge?.pullRequest,
            o = s != null && s.autoMergeRequest === null;
          if (o) {
            const l = this.getPRCacheEntry(n)?.mergeInfo,
              c = {
                id: l?.id ?? e,
                mergeable: l?.mergeable ?? "UNKNOWN",
                mergeStateStatus: l?.mergeStateStatus ?? "UNKNOWN",
                canMerge: l?.canMerge ?? !1,
                autoMergeEnabled: !1,
                viewerCanEnableAutoMerge: l?.viewerCanEnableAutoMerge ?? !1
              };
            this.updatePRCacheEntry(n, {
              mergeInfo: c
            });
          }
          return o;
        }
        async getJobLogs(t, e, n, i) {
          const r = w_0(t);
          if (!r) {
            this.logService.warn("[GithubPRService] Could not parse job URL:", t);
            return;
          }
          const {
              owner: s,
              repo: o
            } = r,
            a = n ?? r.jobId,
            l = await this.getGitHubAccessToken();
          if (!l) {
            this.logService.warn("[GithubPRService] No GitHub access token available for fetching job logs");
            return;
          }
          try {
            const c = await this.restRequestThroughRpc("GET", `/repos/${s}/${o}/actions/jobs/${a}/logs`, l, {
              pathTemplate: "/repos/{owner}/{repo}/actions/jobs/{job_id}/logs"
            });
            if (c.status < 200 || c.status >= 300) {
              if (c.status === 404) return this.getJobStepInfo(s, o, a, e);
              throw new Error(ugs("GitHub REST API", c));
            }
            const u = c.body,
              d = C_0(u),
              h = this.workspaceContextService.getWorkspace();
            if (!h.folders || h.folders.length === 0) {
              this.logService.warn("[GithubPRService] No workspace folder available for writing logs");
              return;
            }
            const p = await SX(h, this.pathService),
              f = Kml(p),
              g = st.joinPath(f, `pr-${e}`),
              _ = st.joinPath(g, "checks");
            await this.fileService.createFolder(_);
            const b = i?.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, ""),
              y = b && b.length > 0 ? `${b}.log` : `job-${a}.log`,
              S = st.joinPath(_, y);
            await this.fileService.writeFile(S, Ar.fromString(d));
            const k = 5e4;
            let w;
            if (d.length > k) {
              const T = d.length - k;
              let I = d.slice(T);
              const A = I.indexOf(`
`);
              if (A > 0 && (I = I.slice(A + 1)), !I.split(`
`)[0].startsWith("\u25B6 ")) {
                const M = d.slice(0, T),
                  N = M.lastIndexOf(`
\u25B6 `);
                if (N !== -1) {
                  const O = N + 1,
                    U = M.indexOf(`
`, O);
                  I = `${U !== -1 ? M.slice(O, U) : M.slice(O)}
  ... (truncated) ...
${I}`;
                }
              }
              w = `... (showing last ~${k} chars, full logs at ${S.fsPath}) ...

${I}`;
            } else w = d;
            return {
              preview: w,
              logsPath: S.fsPath
            };
          } catch (c) {
            console.error("[GithubPRService] Error fetching job logs:", c);
            return;
          }
        }
        refreshCache() {
          this.cachedCurrentUserLogin = void 0;
        }
      }