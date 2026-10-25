isAdminBlocked(e) {
          const t = Ae.revive(e);
          let n,
            i,
            r = 0;
          const s = t.scheme === ft.vscodeRemote ? t.path : t.fsPath,
            o = this.normalizePathForComparison(s);
          for (const g of this._gitRepoUpstreamUrls.keys()) if (this._gitRepoUpstreamUrls.get(g) !== void 0) {
            const f = this.normalizePathForComparison(g);
            o.startsWith(f) && (o.length === f.length || o[f.length] === "/") && f.length > r && (n = g, i = f, r = f.length);
          }
          const a = this.getAdminBlockRepos(),
            c = this.hasAllowlistRepos(),
            l = a.filter(g => g.type !== "ALLOW"),
            u = a.filter(g => g.type === "ALLOW"),
            h = l.some(g => !this.isWildcardUrl(g.url) && !this.isPathPatternUrl(g.url)),
            p = this.getAdminBlocklistPatterns();
          if (this._gitReposInitialized && a.length > 0 && this.isOutsideGitRepoScan(o)) return this.emitAdminRepoListPathEvaluationMetric({
            outcome: "blocked",
            reason: "repo_unknown_outside_scan",
            gitState: "outside_scan",
            relativePath: this.getRelativePathFromWorkspaceRoot(o),
            hasBlockRepos: l.length > 0,
            hasAllowRepos: u.length > 0,
            hasRepoUrlBlockRepos: h
          }), !0;
          if (this._gitReposInitialized && n && i) {
            const g = this._gitRepoUpstreamUrls.get(n),
              f = o.substring(i.length + 1);
            if (g) {
              if (a.length > 0) {
                let v = !1;
                for (const b of a) if (b.type !== "ALLOW" && this.doesRepoUrlMatch(b.url, g) && (v = !0, b.patterns.some(w => this.matchesRepoFilePattern(w.pattern, f)))) return this.emitAdminRepoListPathEvaluationMetric({
                  outcome: "blocked",
                  reason: "repo_pattern",
                  gitState: "matched_repo",
                  relativePath: f,
                  hasBlockRepos: l.length > 0,
                  hasAllowRepos: u.length > 0,
                  hasRepoUrlBlockRepos: h
                }), !0;
                if (c && !a.some(y => y.type === "ALLOW" && this.doesRepoUrlMatch(y.url, g) && y.patterns.some(w => this.matchesRepoFilePattern(w.pattern, f)))) return this.emitAdminRepoListPathEvaluationMetric({
                  outcome: "blocked",
                  reason: "allowlist_miss",
                  gitState: "matched_repo",
                  relativePath: f,
                  hasBlockRepos: l.length > 0,
                  hasAllowRepos: u.length > 0,
                  hasRepoUrlBlockRepos: h
                }), !0;
                this.emitAdminRepoListPathEvaluationMetric({
                  outcome: "allowed",
                  reason: v ? "repo_url_match_pattern_miss" : "repo_url_miss",
                  gitState: "matched_repo",
                  relativePath: f,
                  hasBlockRepos: l.length > 0,
                  hasAllowRepos: u.length > 0,
                  hasRepoUrlBlockRepos: h
                });
              }
              return !1;
            }
          } else if (this._gitReposInitialized && !n) {
            if (a.length > 0) {
              const g = this.getRelativePathFromWorkspaceRoot(o);
              if (this.matchesWildcardOrPathPatternBlockRepos(l, g)) return this.emitAdminRepoListPathEvaluationMetric({
                outcome: "blocked",
                reason: "wildcard_or_path_pattern",
                gitState: "no_repo",
                relativePath: g,
                hasBlockRepos: l.length > 0,
                hasAllowRepos: u.length > 0,
                hasRepoUrlBlockRepos: h
              }), !0;
              if (c) {
                if (this._cursorDataDirPath && (o === this._cursorDataDirPath || o.startsWith(this._cursorDataDirPath + "/"))) return this.emitAdminRepoListPathEvaluationMetric({
                  outcome: "allowed",
                  reason: "cursor_data_exempt",
                  gitState: "no_repo",
                  relativePath: g,
                  hasBlockRepos: l.length > 0,
                  hasAllowRepos: u.length > 0,
                  hasRepoUrlBlockRepos: h
                }), !1;
                if (!this.matchesWildcardOrPathPatternBlockRepos(u, g)) return this.emitAdminRepoListPathEvaluationMetric({
                  outcome: "blocked",
                  reason: "allowlist_miss",
                  gitState: "no_repo",
                  relativePath: g,
                  hasBlockRepos: l.length > 0,
                  hasAllowRepos: u.length > 0,
                  hasRepoUrlBlockRepos: h
                }), !0;
              }
              this.emitAdminRepoListPathEvaluationMetric({
                outcome: "allowed",
                reason: "no_matching_policy",
                gitState: "no_repo",
                relativePath: g,
                hasBlockRepos: l.length > 0,
                hasAllowRepos: u.length > 0,
                hasRepoUrlBlockRepos: h
              });
            }
            return !1;
          } else if (!this._gitReposInitialized) {
            if (p.length !== 0) {
              const g = e.path;
              if (g === void 0) return !1;
              for (const f of p) if (EF(f, g)) return this.emitAdminRepoListPathEvaluationMetric({
                outcome: "blocked",
                reason: "legacy_pattern",
                gitState: "not_initialized",
                relativePath: g,
                hasBlockRepos: l.length > 0,
                hasAllowRepos: u.length > 0,
                hasRepoUrlBlockRepos: h
              }), !0;
            }
            if (a.length > 0) {
              const g = this.getRelativePathFromWorkspaceRoot(o);
              if (this.matchesWildcardOrPathPatternBlockRepos(l, g)) return this.emitAdminRepoListPathEvaluationMetric({
                outcome: "blocked",
                reason: "wildcard_or_path_pattern",
                gitState: "not_initialized",
                relativePath: g,
                hasBlockRepos: l.length > 0,
                hasAllowRepos: u.length > 0,
                hasRepoUrlBlockRepos: h
              }), !0;
              if (this.matchesPotentialGlobRepoUrlBlockReposBeforeGitInit(l, g)) return this.emitAdminRepoListPathEvaluationMetric({
                outcome: "blocked",
                reason: "repo_url_pending_git_mapping",
                gitState: "not_initialized",
                relativePath: g,
                hasBlockRepos: l.length > 0,
                hasAllowRepos: u.length > 0,
                hasRepoUrlBlockRepos: h
              }), !0;
              this.emitAdminRepoListPathEvaluationMetric({
                outcome: "allowed",
                reason: "no_matching_policy",
                gitState: "not_initialized",
                relativePath: g,
                hasBlockRepos: l.length > 0,
                hasAllowRepos: u.length > 0,
                hasRepoUrlBlockRepos: h
              });
            }
          }
          return !1;
        }
        emitAdminRepoListGitMappingMetrics(e) {
          const t = {
            has_candidate_repos: String(e.candidateRepoCount > 0),
            has_metadata_failures: String(e.repoMetadataFailureCount > 0),
            has_unmapped_or_no_upstream_repos: String(e.candidateRepoCount > e.mappedRepoWithUpstreamCount)
          };
          this.metricsService.increment({
            stat: "cursor_admin_repo_list.git_mapping",
            value: 1,
            tags: t
          }), this.metricsService.distribution({
            stat: "cursor_admin_repo_list.mapped_repo_with_upstream_count",
            value: e.mappedRepoWithUpstreamCount,
            tags: t
          }), this.metricsService.distribution({
            stat: "cursor_admin_repo_list.repo_metadata_failure_count",
            value: e.repoMetadataFailureCount,
            tags: t
          });
        }
        emitAdminRepoListGitMappingDurationMetrics(e, t, n) {
          const i = Qk_(n.candidateRepoCount),
            r = (a, c) => {
              this.metricsService.distribution({
                stat: "cursor_admin_repo_list.git_mapping_phase_ms",
                value: c,
                tags: {
                  phase: a,
                  outcome: e,
                  mapping_kind: t ? "remap" : "initial",
                  repo_count_bucket: i
                }
              });
            };
          t || r("before_start", n.startMs - this._serviceStartMs);
          const s = Date.now();
          let o = n.startMs;
          for (const [a, c] of [["provider_wait", n.providerReadyMs], ["repo_search", n.repoSearchDoneMs], ["git_lookups", n.gitLookupsDoneMs]]) {
            if (r(a, (c ?? s) - o), c === void 0) break;
            o = c;
          }
          e === "mapped" && !t && n.gitLookupsDoneMs !== void 0 && this.metricsService.distribution({
            stat: "cursor_admin_repo_list.git_mapping_ms_since_service_start",
            value: n.gitLookupsDoneMs - this._serviceStartMs,
            tags: {
              repo_count_bucket: i
            }
          });
        }
        emitAdminRepoListListingEvaluationMetrics(e) {
          if (this.getAdminBlocklistPatterns().length === 0 && !this.getAdminBlockRepos().some(n => n.type !== "ALLOW")) return;
          const t = e.pattern === void 0 ? "allowed" : "blocked";
          this.metricsService.increment({
            stat: "cursor_admin_repo_list.listing_evaluated",
            value: 1,
            tags: {
              outcome: t,
              reason: e.reason,
              git_state: this._gitReposInitialized ? "initialized" : "not_initialized"
            }
          }), this._gitReposInitialized || this.metricsService.distribution({
            stat: "cursor_admin_repo_list.listing_ms_since_service_start",
            value: Date.now() - this._serviceStartMs,
            tags: {
              outcome: t,
              reason: e.reason
            }
          });
        }
        emitAdminRepoListPathEvaluationMetric(e) {
          this.metricsService.increment({
            stat: "cursor_admin_repo_list.path_evaluated",
            value: 1,
            tags: {
              outcome: e.outcome,
              reason: e.reason,
              git_state: e.gitState,
              relative_path_kind: this.relativePathKind(e.relativePath),
              has_block_repos: String(e.hasBlockRepos),
              has_allow_repos: String(e.hasAllowRepos),
              has_repo_url_block_repos: String(e.hasRepoUrlBlockRepos)
            }
          });
        }
        getBlockedChildPatternForDirectory(e) {
          return this.evaluateBlockedChildPatternForDirectory(e).pattern;
        }
        evaluateBlockedChildPatternForDirectory(e) {
          const t = this.getAdminBlockRepos().filter(o => o.type !== "ALLOW"),
            n = this.getAdminBlocklistPatterns(),
            i = e.fsPath,
            r = W3n(i, {
              lowercaseOnWindows: !0,
              trimTrailingSlashes: !0
            }),
            s = this.getRelativePathFromWorkspaceRoot(r);
          if (this._gitReposInitialized) {
            const o = this.getBlockedChildPatternFromMappedRepos(r, t);
            if (o !== void 0) return {
              reason: "repo_pattern",
              pattern: o
            };
          } else for (const o of n) if (this.doesBlockPatternAffectDirectoryListing(o, s)) return {
            reason: "legacy_pattern",
            pattern: o
          };
          for (const o of t) if (this.isWildcardUrl(o.url)) for (const a of o.patterns) {
            const c = a.pattern;
            if (this.doesBlockPatternAffectDirectoryListing(c, s)) return {
              reason: "wildcard_or_path_pattern",
              pattern: c
            };
          } else if (this.isPathPatternUrl(o.url)) {
            const a = o.url,
              c = a.split("/");
            if (c.length > 0) {
              const l = c[0].replace(/\*+$/, ""),
                u = !s || s === "",
                h = a.startsWith(s + "/"),
                p = s.startsWith(l);
              if (l && !l.includes("*")) {
                if (!s || s === "") return {
                  reason: "wildcard_or_path_pattern",
                  pattern: a
                };
                if (a.startsWith(s + "/") || s.startsWith(l)) return {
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
        getBlockedChildPatternFromMappedRepos(e, t) {
          const n = t.filter(s => !this.isWildcardUrl(s.url) && !this.isPathPatternUrl(s.url));
          if (n.length === 0) return;
          let i;
          for (const [s, o] of this._gitRepoUpstreamUrls) {
            if (o === void 0) continue;
            const a = this.normalizePathForComparison(s);
            (e === a || e.startsWith(a + "/")) && (i === void 0 || a.length > i.path.length) && (i = {
              path: a,
              upstreamUrl: o
            });
          }
          if (i !== void 0) {
            const s = e.substring(i.path.length + 1);
            for (const o of n) if (this.doesRepoUrlMatch(o.url, i.upstreamUrl)) {
              for (const a of o.patterns) if (this.doesBlockPatternAffectDirectoryListing(a.pattern, s)) return a.pattern;
            }
          }
          const r = e.split("/").filter(s => s.length > 0);
          for (const [s, o] of this._gitRepoUpstreamUrls) {
            if (o === void 0) continue;
            const a = this.normalizePathForComparison(s);
            if (e === a || e.startsWith(a + "/")) continue;
            const l = a.split("/").filter(u => u.length > 0);
            for (const u of n) if (this.doesRepoUrlMatch(u.url, o)) for (const h of u.patterns) {
              const p = this.findRepoPatternReachedByListing(r, l, h.pattern);
              if (p !== void 0) return p;
            }
          }
        }
        findRepoPatternReachedByListing(e, t, n) {
          if (t.length === 0) return this.doesBlockPatternAffectDirectoryListing(n, e.join("/")) ? n : void 0;
          if (e.length === 0) {
            const a = `${t.join("/")}/${n}`;
            return this.doesBlockPatternAffectDirectoryListing(a, "") ? a : void 0;
          }
          const [i, ...r] = e,
            [s, ...o] = t;
          if (i === "**") return this.findRepoPatternReachedByListing(r, t, n) ?? this.findRepoPatternReachedByListing(e, o, n);
          if (i === s || this.canListedGlobSegmentMatchPatternSegment(i, s)) return this.findRepoPatternReachedByListing(r, o, n);
        }
        async getBlockedChildPatternForListingPath(e) {
          try {
            if (!(await this.fileService.stat(e)).isDirectory) return;
          } catch {}
          const t = this.evaluateBlockedChildPatternForDirectory(e);
          return this.emitAdminRepoListListingEvaluationMetrics(t), t.pattern;
        }
        getDirectoryBlockType(e) {
          if (this.isAdminBlocked(e)) return "directory";
          const t = this.getBlockedChildPatternForDirectory(e);
          if (t) return t.endsWith("/**") ? "all-contents" : t.endsWith("/*") ? "files-only" : "all-contents";
        }
        normalizeRepoUrl(e) {
          let t = e.trim().toLowerCase();
          t.startsWith("git@") && (t = "https://" + t.slice(4).replace(":", "/")), /^[a-z][a-z0-9+.-]*:\/\//i.test(t) && !/^https?:\/\//i.test(t) && (t = t.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "https://")), /^https?:\/\//i.test(t) || (t = "https://" + t);
          try {
            const n = new URL(t),
              i = n.pathname.replace(/\/+$/, "").replace(/\.git$/i, "").replace(/\/+$/, "");
            return n.hostname + i;
          } catch {
            return t = t.replace(/^https?:\/\//i, ""), t = t.replace(/[?#].*$/, ""), t = t.replace(/\/+$/, ""), t = t.replace(/\.git$/i, ""), t = t.replace(/\/+$/, ""), t;
          }
        }
        doesRepoUrlMatch(e, t) {
          const n = this.normalizeRepoUrl(e),
            i = this.normalizeRepoUrl(t),
            r = e.trim().toLowerCase().replace(/\.git$/i, "");
          return e.includes("*") ? e.trim() === "*" ? !0 : r.startsWith("*/") ? i.endsWith(r.substring(1)) : EF(n, i) : n === i;
        }
        parseIgnoreRules(e) {
          return e.split(`
`).map(t => t.replace(/\r$/, "").trimStart()).filter(t => t !== "" && !t.startsWith("#"));
        }
        async listCursorIgnoreFilesByRoot(e, t) {
          const n = {};
          for (const r of e) n[r.fsPath.replace(/\\/g, "/")] = [];
          if (t.isCancellationRequested) throw new Error("Cancellation requested");
          this._ignoreLoaded || (await BP(this._rulesLoaded.p, t));
          const i = r => !this.workspaceContextService.isInsideWorkspace(r) || this.isInIgnoreScanSkippedFolder(r);
          for (const r of e) if (i(r)) {
            const s = r.fsPath.replace(/\\/g, "/");
            this._scannedOutOfWorkspaceRoots.has(s) || (await this.scanAndLoadCursorIgnoresUnderRoot(r, t), this._scannedOutOfWorkspaceRoots.add(s)), this._scannedOutOfWorkspaceAncestorRoots.has(s) || (await this.scanAndLoadAncestorCursorIgnores(r), this._scannedOutOfWorkspaceAncestorRoots.add(s));
          }
          for (const [r, s] of Object.entries(this._ignoreMapping)) {
            if (s === "no-ignore") continue;
            let o;
            try {
              o = Ae.parse(r.endsWith(".cursorignore") ? r : r + ".cursorignore");
            } catch {
              continue;
            }
            for (const a of e) {
              const c = a.toString(),
                l = o.toString(),
                u = l.startsWith(c),
                h = i(a) && c.startsWith(r);
              if (u || h) {
                const p = a.fsPath.replace(/\\/g, "/"),
                  g = n[p];
                g.some(f => f.toString() === l) || g.push(o);
              }
            }
          }
          return n;
        }
        async scanAndLoadCursorIgnoresUnderRoot(e, t) {
          const n = (await this.detectPrimaryWorkspaceUnderVersionControl()) === !1;
          try {
            const i = this.reactiveStorageService.applicationUserPersistentStorage.cursorIgnore?.ignoreSymlinks ?? !1,
              o = this.reactiveStorageService.applicationUserPersistentStorage.teamAdminSettings?.cursorIgnore?.ignoreSymlinks || i,
              a = this._queryBuilder.file([e], {
                _reason: "cursorIgnoreCheck-outOfWorkspace",
                expandPatterns: !1,
                ignoreSymlinks: o,
                maxDepth: n ? 4 : void 0
              });
            a.includePattern = {
              "**/.cursorignore": !0
            };
            const c = await this.searchService.fileSearch(a, t);
            for (const l of c.results) try {
              const u = await this.fileService.readFile(l.resource),
                h = this.parseIgnoreRules(u.value.toString()),
                p = l.resource.toString().substring(0, l.resource.toString().lastIndexOf(".cursorignore"));
              h.length > 0 ? (this._ignoreMapping[p] = wNe().add(h), this._ignorePatternsMapping[p] = h) : (this._ignoreMapping[p] = "no-ignore", this._ignorePatternsMapping[p] = "no-ignore");
            } catch (u) {
              console.error(`Error processing .cursorignore file at ${l.resource.toString()}:`, u);
            }
            this._onDidCursorIgnoreChange.fire({});
          } catch (i) {
            console.warn("scanAndLoadCursorIgnoresUnderRoot failed", i);
          }
        }
        async detectPrimaryWorkspaceUnderVersionControl() {
          const e = this.workspaceContextService.getWorkspace().folders;
          if (e.length === 0) return !1;
          const t = Zr(e[0].uri, ".git");
          try {
            const n = await this.fileService.stat(t);
            return n.isFile || n.isDirectory;
          } catch {
            return !1;
          }
        }
        async scanAndLoadAncestorCursorIgnores(e) {
          try {
            let t = fl(e);
            const n = new Set();
            let i = 0;
            const r = 100;
            for (; fl(t) !== t && !(i++ > r);) {
              const s = t.toString().endsWith("/") ? t.toString() : t.toString() + "/";
              if (n.has(s)) break;
              n.add(s);
              const o = Ae.parse(s + ".cursorignore");
              try {
                if (await this.fileService.exists(o)) {
                  const c = await this.fileService.readFile(o),
                    l = this.parseIgnoreRules(c.value.toString());
                  l.length > 0 ? (this._ignoreMapping[s] = wNe().add(l), this._ignorePatternsMapping[s] = l) : (this._ignoreMapping[s] = "no-ignore", this._ignorePatternsMapping[s] = "no-ignore");
                }
              } catch {}
              const a = fl(t);
              if (a.toString() === t.toString()) break;
              t = a;
            }
            this._onDidCursorIgnoreChange.fire({});
          } catch (t) {
            console.warn("scanAndLoadAncestorCursorIgnores failed", t);
          }
        }