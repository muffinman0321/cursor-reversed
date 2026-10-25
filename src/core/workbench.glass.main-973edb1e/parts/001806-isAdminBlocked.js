isAdminBlocked(t) {
          const e = st.revive(t);
          let n,
            i,
            r = 0;
          const s = e.scheme === Mt.vscodeRemote ? e.path : e.fsPath,
            o = this.normalizePathForComparison(s);
          for (const p of this._gitRepoUpstreamUrls.keys()) if (this._gitRepoUpstreamUrls.get(p) !== void 0) {
            const f = this.normalizePathForComparison(p);
            o.startsWith(f) && (o.length === f.length || o[f.length] === "/") && f.length > r && (n = p, i = f, r = f.length);
          }
          const a = this.getAdminBlockRepos(),
            l = this.hasAllowlistRepos(),
            c = a.filter(p => p.type !== "ALLOW"),
            u = a.filter(p => p.type === "ALLOW"),
            d = c.some(p => !this.isWildcardUrl(p.url) && !this.isPathPatternUrl(p.url)),
            h = this.getAdminBlocklistPatterns();
          if (this._gitReposInitialized && a.length > 0 && this.isOutsideGitRepoScan(o)) return this.emitAdminRepoListPathEvaluationMetric({
            outcome: "blocked",
            reason: "repo_unknown_outside_scan",
            gitState: "outside_scan",
            relativePath: this.getRelativePathFromWorkspaceRoot(o),
            hasBlockRepos: c.length > 0,
            hasAllowRepos: u.length > 0,
            hasRepoUrlBlockRepos: d
          }), !0;
          if (this._gitReposInitialized && n && i) {
            const p = this._gitRepoUpstreamUrls.get(n),
              f = o.substring(i.length + 1);
            if (p) {
              if (a.length > 0) {
                let g = !1;
                for (const _ of a) if (_.type !== "ALLOW" && this.doesRepoUrlMatch(_.url, p) && (g = !0, _.patterns.some(y => this.matchesRepoFilePattern(y.pattern, f)))) return this.emitAdminRepoListPathEvaluationMetric({
                  outcome: "blocked",
                  reason: "repo_pattern",
                  gitState: "matched_repo",
                  relativePath: f,
                  hasBlockRepos: c.length > 0,
                  hasAllowRepos: u.length > 0,
                  hasRepoUrlBlockRepos: d
                }), !0;
                if (l && !a.some(b => b.type === "ALLOW" && this.doesRepoUrlMatch(b.url, p) && b.patterns.some(y => this.matchesRepoFilePattern(y.pattern, f)))) return this.emitAdminRepoListPathEvaluationMetric({
                  outcome: "blocked",
                  reason: "allowlist_miss",
                  gitState: "matched_repo",
                  relativePath: f,
                  hasBlockRepos: c.length > 0,
                  hasAllowRepos: u.length > 0,
                  hasRepoUrlBlockRepos: d
                }), !0;
                this.emitAdminRepoListPathEvaluationMetric({
                  outcome: "allowed",
                  reason: g ? "repo_url_match_pattern_miss" : "repo_url_miss",
                  gitState: "matched_repo",
                  relativePath: f,
                  hasBlockRepos: c.length > 0,
                  hasAllowRepos: u.length > 0,
                  hasRepoUrlBlockRepos: d
                });
              }
              return !1;
            }
          } else if (this._gitReposInitialized && !n) {
            if (a.length > 0) {
              const p = this.getRelativePathFromWorkspaceRoot(o);
              if (this.matchesWildcardOrPathPatternBlockRepos(c, p)) return this.emitAdminRepoListPathEvaluationMetric({
                outcome: "blocked",
                reason: "wildcard_or_path_pattern",
                gitState: "no_repo",
                relativePath: p,
                hasBlockRepos: c.length > 0,
                hasAllowRepos: u.length > 0,
                hasRepoUrlBlockRepos: d
              }), !0;
              if (l) {
                if (this._cursorDataDirPath && (o === this._cursorDataDirPath || o.startsWith(this._cursorDataDirPath + "/"))) return this.emitAdminRepoListPathEvaluationMetric({
                  outcome: "allowed",
                  reason: "cursor_data_exempt",
                  gitState: "no_repo",
                  relativePath: p,
                  hasBlockRepos: c.length > 0,
                  hasAllowRepos: u.length > 0,
                  hasRepoUrlBlockRepos: d
                }), !1;
                if (!this.matchesWildcardOrPathPatternBlockRepos(u, p)) return this.emitAdminRepoListPathEvaluationMetric({
                  outcome: "blocked",
                  reason: "allowlist_miss",
                  gitState: "no_repo",
                  relativePath: p,
                  hasBlockRepos: c.length > 0,
                  hasAllowRepos: u.length > 0,
                  hasRepoUrlBlockRepos: d
                }), !0;
              }
              this.emitAdminRepoListPathEvaluationMetric({
                outcome: "allowed",
                reason: "no_matching_policy",
                gitState: "no_repo",
                relativePath: p,
                hasBlockRepos: c.length > 0,
                hasAllowRepos: u.length > 0,
                hasRepoUrlBlockRepos: d
              });
            }
            return !1;
          } else if (!this._gitReposInitialized) {
            if (h.length !== 0) {
              const p = t.path;
              if (p === void 0) return !1;
              for (const f of h) if (f$(f, p)) return this.emitAdminRepoListPathEvaluationMetric({
                outcome: "blocked",
                reason: "legacy_pattern",
                gitState: "not_initialized",
                relativePath: p,
                hasBlockRepos: c.length > 0,
                hasAllowRepos: u.length > 0,
                hasRepoUrlBlockRepos: d
              }), !0;
            }
            if (a.length > 0) {
              const p = this.getRelativePathFromWorkspaceRoot(o);
              if (this.matchesWildcardOrPathPatternBlockRepos(c, p)) return this.emitAdminRepoListPathEvaluationMetric({
                outcome: "blocked",
                reason: "wildcard_or_path_pattern",
                gitState: "not_initialized",
                relativePath: p,
                hasBlockRepos: c.length > 0,
                hasAllowRepos: u.length > 0,
                hasRepoUrlBlockRepos: d
              }), !0;
              if (this.matchesPotentialGlobRepoUrlBlockReposBeforeGitInit(c, p)) return this.emitAdminRepoListPathEvaluationMetric({
                outcome: "blocked",
                reason: "repo_url_pending_git_mapping",
                gitState: "not_initialized",
                relativePath: p,
                hasBlockRepos: c.length > 0,
                hasAllowRepos: u.length > 0,
                hasRepoUrlBlockRepos: d
              }), !0;
              this.emitAdminRepoListPathEvaluationMetric({
                outcome: "allowed",
                reason: "no_matching_policy",
                gitState: "not_initialized",
                relativePath: p,
                hasBlockRepos: c.length > 0,
                hasAllowRepos: u.length > 0,
                hasRepoUrlBlockRepos: d
              });
            }
          }
          return !1;
        }
        emitAdminRepoListGitMappingMetrics(t) {
          const e = {
            has_candidate_repos: String(t.candidateRepoCount > 0),
            has_metadata_failures: String(t.repoMetadataFailureCount > 0),
            has_unmapped_or_no_upstream_repos: String(t.candidateRepoCount > t.mappedRepoWithUpstreamCount)
          };
          this.metricsService.increment({
            stat: "cursor_admin_repo_list.git_mapping",
            value: 1,
            tags: e
          }), this.metricsService.distribution({
            stat: "cursor_admin_repo_list.mapped_repo_with_upstream_count",
            value: t.mappedRepoWithUpstreamCount,
            tags: e
          }), this.metricsService.distribution({
            stat: "cursor_admin_repo_list.repo_metadata_failure_count",
            value: t.repoMetadataFailureCount,
            tags: e
          });
        }
        emitAdminRepoListGitMappingDurationMetrics(t, e, n) {
          const i = xzk(n.candidateRepoCount),
            r = (a, l) => {
              this.metricsService.distribution({
                stat: "cursor_admin_repo_list.git_mapping_phase_ms",
                value: l,
                tags: {
                  phase: a,
                  outcome: t,
                  mapping_kind: e ? "remap" : "initial",
                  repo_count_bucket: i
                }
              });
            };
          e || r("before_start", n.startMs - this._serviceStartMs);
          const s = Date.now();
          let o = n.startMs;
          for (const [a, l] of [["provider_wait", n.providerReadyMs], ["repo_search", n.repoSearchDoneMs], ["git_lookups", n.gitLookupsDoneMs]]) {
            if (r(a, (l ?? s) - o), l === void 0) break;
            o = l;
          }
          t === "mapped" && !e && n.gitLookupsDoneMs !== void 0 && this.metricsService.distribution({
            stat: "cursor_admin_repo_list.git_mapping_ms_since_service_start",
            value: n.gitLookupsDoneMs - this._serviceStartMs,
            tags: {
              repo_count_bucket: i
            }
          });
        }
        emitAdminRepoListListingEvaluationMetrics(t) {
          if (this.getAdminBlocklistPatterns().length === 0 && !this.getAdminBlockRepos().some(n => n.type !== "ALLOW")) return;
          const e = t.pattern === void 0 ? "allowed" : "blocked";
          this.metricsService.increment({
            stat: "cursor_admin_repo_list.listing_evaluated",
            value: 1,
            tags: {
              outcome: e,
              reason: t.reason,
              git_state: this._gitReposInitialized ? "initialized" : "not_initialized"
            }
          }), this._gitReposInitialized || this.metricsService.distribution({
            stat: "cursor_admin_repo_list.listing_ms_since_service_start",
            value: Date.now() - this._serviceStartMs,
            tags: {
              outcome: e,
              reason: t.reason
            }
          });
        }
        emitAdminRepoListPathEvaluationMetric(t) {
          this.metricsService.increment({
            stat: "cursor_admin_repo_list.path_evaluated",
            value: 1,
            tags: {
              outcome: t.outcome,
              reason: t.reason,
              git_state: t.gitState,
              relative_path_kind: this.relativePathKind(t.relativePath),
              has_block_repos: String(t.hasBlockRepos),
              has_allow_repos: String(t.hasAllowRepos),
              has_repo_url_block_repos: String(t.hasRepoUrlBlockRepos)
            }
          });
        }
        getBlockedChildPatternForDirectory(t) {
          return this.evaluateBlockedChildPatternForDirectory(t).pattern;
        }
        evaluateBlockedChildPatternForDirectory(t) {
          const e = this.getAdminBlockRepos().filter(o => o.type !== "ALLOW"),
            n = this.getAdminBlocklistPatterns(),
            i = t.fsPath,
            r = DTt(i, {
              lowercaseOnWindows: !0,
              trimTrailingSlashes: !0
            }),
            s = this.getRelativePathFromWorkspaceRoot(r);
          if (this._gitReposInitialized) {
            const o = this.getBlockedChildPatternFromMappedRepos(r, e);
            if (o !== void 0) return {
              reason: "repo_pattern",
              pattern: o
            };
          } else for (const o of n) if (this.doesBlockPatternAffectDirectoryListing(o, s)) return {
            reason: "legacy_pattern",
            pattern: o
          };
          for (const o of e) if (this.isWildcardUrl(o.url)) for (const a of o.patterns) {
            const l = a.pattern;
            if (this.doesBlockPatternAffectDirectoryListing(l, s)) return {
              reason: "wildcard_or_path_pattern",
              pattern: l
            };
          } else if (this.isPathPatternUrl(o.url)) {
            const a = o.url,
              l = a.split("/");
            if (l.length > 0) {
              const c = l[0].replace(/\*+$/, ""),
                u = !s || s === "",
                d = a.startsWith(s + "/"),
                h = s.startsWith(c);
              if (c && !c.includes("*")) {
                if (!s || s === "") return {
                  reason: "wildcard_or_path_pattern",
                  pattern: a
                };
                if (a.startsWith(s + "/") || s.startsWith(c)) return {
                  reason: "wildcard_or_path_pattern",
                  pattern: a
                };
              }
            }
          }
          return {
            reason: "no_matching_policy"
          };
        }
        getBlockedChildPatternFromMappedRepos(t, e) {
          const n = e.filter(s => !this.isWildcardUrl(s.url) && !this.isPathPatternUrl(s.url));
          if (n.length === 0) return;
          let i;
          for (const [s, o] of this._gitRepoUpstreamUrls) {
            if (o === void 0) continue;
            const a = this.normalizePathForComparison(s);
            (t === a || t.startsWith(a + "/")) && (i === void 0 || a.length > i.path.length) && (i = {
              path: a,
              upstreamUrl: o
            });
          }
          if (i !== void 0) {
            const s = t.substring(i.path.length + 1);
            for (const o of n) if (this.doesRepoUrlMatch(o.url, i.upstreamUrl)) {
              for (const a of o.patterns) if (this.doesBlockPatternAffectDirectoryListing(a.pattern, s)) return a.pattern;
            }
          }
          const r = t.split("/").filter(s => s.length > 0);
          for (const [s, o] of this._gitRepoUpstreamUrls) {
            if (o === void 0) continue;
            const a = this.normalizePathForComparison(s);
            if (t === a || t.startsWith(a + "/")) continue;
            const c = a.split("/").filter(u => u.length > 0);
            for (const u of n) if (this.doesRepoUrlMatch(u.url, o)) for (const d of u.patterns) {
              const h = this.findRepoPatternReachedByListing(r, c, d.pattern);
              if (h !== void 0) return h;
            }
          }
        }
        findRepoPatternReachedByListing(t, e, n) {
          if (e.length === 0) return this.doesBlockPatternAffectDirectoryListing(n, t.join("/")) ? n : void 0;
          if (t.length === 0) {
            const a = `${e.join("/")}/${n}`;
            return this.doesBlockPatternAffectDirectoryListing(a, "") ? a : void 0;
          }
          const [i, ...r] = t,
            [s, ...o] = e;
          if (i === "**") return this.findRepoPatternReachedByListing(r, e, n) ?? this.findRepoPatternReachedByListing(t, o, n);
          if (i === s || this.canListedGlobSegmentMatchPatternSegment(i, s)) return this.findRepoPatternReachedByListing(r, o, n);
        }
        async getBlockedChildPatternForListingPath(t) {
          try {
            if (!(await this.fileService.stat(t)).isDirectory) return;
          } catch {}
          const e = this.evaluateBlockedChildPatternForDirectory(t);
          return this.emitAdminRepoListListingEvaluationMetrics(e), e.pattern;
        }
        getDirectoryBlockType(t) {
          if (this.isAdminBlocked(t)) return "directory";
          const e = this.getBlockedChildPatternForDirectory(t);
          if (e) return e.endsWith("/**") ? "all-contents" : e.endsWith("/*") ? "files-only" : "all-contents";
        }
        normalizeRepoUrl(t) {
          let e = t.trim().toLowerCase();
          e.startsWith("git@") && (e = "https://" + e.slice(4).replace(":", "/")), /^[a-z][a-z0-9+.-]*:\/\//i.test(e) && !/^https?:\/\//i.test(e) && (e = e.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "https://")), /^https?:\/\//i.test(e) || (e = "https://" + e);
          try {
            const n = new URL(e),
              i = n.pathname.replace(/\/+$/, "").replace(/\.git$/i, "").replace(/\/+$/, "");
            return n.hostname + i;
          } catch {
            return e = e.replace(/^https?:\/\//i, ""), e = e.replace(/[?#].*$/, ""), e = e.replace(/\/+$/, ""), e = e.replace(/\.git$/i, ""), e = e.replace(/\/+$/, ""), e;
          }
        }
        doesRepoUrlMatch(t, e) {
          const n = this.normalizeRepoUrl(t),
            i = this.normalizeRepoUrl(e),
            r = t.trim().toLowerCase().replace(/\.git$/i, "");
          return t.includes("*") ? t.trim() === "*" ? !0 : r.startsWith("*/") ? i.endsWith(r.substring(1)) : f$(n, i) : n === i;
        }
        parseIgnoreRules(t) {
          return t.split(`
`).map(e => e.replace(/\r$/, "").trimStart()).filter(e => e !== "" && !e.startsWith("#"));
        }
        async listCursorIgnoreFilesByRoot(t, e) {
          const n = {};
          for (const r of t) n[r.fsPath.replace(/\\/g, "/")] = [];
          if (e.isCancellationRequested) throw new Error("Cancellation requested");
          this._ignoreLoaded || (await zN(this._rulesLoaded.p, e));
          const i = r => !this.workspaceContextService.isInsideWorkspace(r) || this.isInIgnoreScanSkippedFolder(r);
          for (const r of t) if (i(r)) {
            const s = r.fsPath.replace(/\\/g, "/");
            this._scannedOutOfWorkspaceRoots.has(s) || (await this.scanAndLoadCursorIgnoresUnderRoot(r, e), this._scannedOutOfWorkspaceRoots.add(s)), this._scannedOutOfWorkspaceAncestorRoots.has(s) || (await this.scanAndLoadAncestorCursorIgnores(r), this._scannedOutOfWorkspaceAncestorRoots.add(s));
          }
          for (const [r, s] of Object.entries(this._ignoreMapping)) {
            if (s === "no-ignore") continue;
            let o;
            try {
              o = st.parse(r.endsWith(".cursorignore") ? r : r + ".cursorignore");
            } catch {
              continue;
            }
            for (const a of t) {
              const l = a.toString(),
                c = o.toString(),
                u = c.startsWith(l),
                d = i(a) && l.startsWith(r);
              if (u || d) {
                const h = a.fsPath.replace(/\\/g, "/"),
                  p = n[h];
                p.some(f => f.toString() === c) || p.push(o);
              }
            }
          }
          return n;
        }
        async scanAndLoadCursorIgnoresUnderRoot(t, e) {
          const n = (await this.detectPrimaryWorkspaceUnderVersionControl()) === !1;
          try {
            const i = this.reactiveStorageService.applicationUserPersistentStorage.cursorIgnore?.ignoreSymlinks ?? !1,
              o = this.reactiveStorageService.applicationUserPersistentStorage.teamAdminSettings?.cursorIgnore?.ignoreSymlinks || i,
              a = this._queryBuilder.file([t], {
                _reason: "cursorIgnoreCheck-outOfWorkspace",
                expandPatterns: !1,
                ignoreSymlinks: o,
                maxDepth: n ? 4 : void 0
              });
            a.includePattern = {
              "**/.cursorignore": !0
            };
            const l = await this.searchService.fileSearch(a, e);
            for (const c of l.results) try {
              const u = await this.fileService.readFile(c.resource),
                d = this.parseIgnoreRules(u.value.toString()),
                h = c.resource.toString().substring(0, c.resource.toString().lastIndexOf(".cursorignore"));
              d.length > 0 ? (this._ignoreMapping[h] = yze().add(d), this._ignorePatternsMapping[h] = d) : (this._ignoreMapping[h] = "no-ignore", this._ignorePatternsMapping[h] = "no-ignore");
            } catch (u) {
              console.error(`Error processing .cursorignore file at ${c.resource.toString()}:`, u);
            }
            this._onDidCursorIgnoreChange.fire({});
          } catch (i) {
            console.warn("scanAndLoadCursorIgnoresUnderRoot failed", i);
          }
        }
        async detectPrimaryWorkspaceUnderVersionControl() {
          const t = this.workspaceContextService.getWorkspace().folders;
          if (t.length === 0) return !1;
          const e = js(t[0].uri, ".git");
          try {
            const n = await this.fileService.stat(e);
            return n.isFile || n.isDirectory;
          } catch {
            return !1;
          }
        }
        async scanAndLoadAncestorCursorIgnores(t) {
          try {
            let e = Dc(t);
            const n = new Set();
            let i = 0;
            const r = 100;
            for (; Dc(e) !== e && !(i++ > r);) {
              const s = e.toString().endsWith("/") ? e.toString() : e.toString() + "/";
              if (n.has(s)) break;
              n.add(s);
              const o = st.parse(s + ".cursorignore");
              try {
                if (await this.fileService.exists(o)) {
                  const l = await this.fileService.readFile(o),
                    c = this.parseIgnoreRules(l.value.toString());
                  c.length > 0 ? (this._ignoreMapping[s] = yze().add(c), this._ignorePatternsMapping[s] = c) : (this._ignoreMapping[s] = "no-ignore", this._ignorePatternsMapping[s] = "no-ignore");
                }
              } catch {}
              const a = Dc(e);
              if (a.toString() === e.toString()) break;
              e = a;
            }
            this._onDidCursorIgnoreChange.fire({});
          } catch (e) {
            console.warn("scanAndLoadAncestorCursorIgnores failed", e);
          }
        }