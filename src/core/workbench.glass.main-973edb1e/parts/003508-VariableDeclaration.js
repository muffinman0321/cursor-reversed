var jKi = {
    tabLinesAdded: 0,
    tabLinesDeleted: 0,
    composerLinesAdded: 0,
    composerLinesDeleted: 0,
    humanLinesAdded: 0,
    humanLinesDeleted: 0,
    blankLinesAdded: 0,
    blankLinesDeleted: 0,
    linesAdded: 0,
    linesDeleted: 0,
    changeIds: [],
    aiPercentage: "0"
  },
  qlI = new Set([uu.USAGE_DATA_TRAINING_ALLOWED, uu.USAGE_CODEBASE_TRAINING_ALLOWED, uu.NO_TRAINING]),
  Dqc = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
      super(), this.editorWorkerService = t, this.gitContextService = e, this.aiService = n, this.cursorAuthenticationService = i, this.workspaceContextService = r, this.experimentService = s, this.textFileService = o, this.gitOperationsService = a, this.fileService = l, this.conversationClassificationService = c, this.humanEditTrackerService = u, this.analyticsService = d, this.commitPollInFlight = !1, this.lastPolledMsByRepo = new Map(), this.gitInfoCache = new Map(), this._onDidScoreCommit = this._register(new Ze()), this.onDidScoreCommit = this._onDidScoreCommit.event, this.assumeAllCommitsAi = this.experimentService.checkFeatureGate(HlI, {
        disableExposureLog: !0
      }), this.gitUtils = new w2b(this.workspaceContextService, this.gitOperationsService), !this.assumeAllCommitsAi && this.experimentService.checkFeatureGate("ai_code_tracking_format_detection", {
        disableExposureLog: !1
      }) && this.initFormatDetection(), this.loadOrInitTrackingStartTime().catch(p => console.error("[AiCodeTracking] Error loading tracking start time:", p)), this.startCommitPolling().catch(p => console.error("[AiCodeTracking] Error starting commit polling:", p));
    }
    initFormatDetection() {
      const t = new LlI(new T2r()),
        e = {
          getAiGeneratedBatch: n => this.gitOperationsService.getAiCodeHashes(n),
          storeHashes: async n => {
            const i = n.map(({
              hash: r,
              metadata: s
            }) => ({
              hash: r,
              metadata: {
                ...s,
                source: s.source === "tab" ? dG.TAB : dG.COMPOSER
              }
            }));
            return this.gitOperationsService.storePreGeneratedHashes(i);
          }
        };
      this.formatIntegration = this._register(new NlI(this.textFileService, this.fileService, this.workspaceContextService, this.gitUtils, t, e));
    }
    async loadOrInitTrackingStartTime() {
      typeof (await this.gitOperationsService.getTrackingStartTime()) != "number" && (await this.gitOperationsService.setTrackingStartTime(Date.now()));
    }
    async getOrInitAllAiTrackingStartTime() {
      return this.allAiTrackingStartTime === void 0 && (this.allAiTrackingStartTime = await this.gitOperationsService.getOrCreateAllAiTrackingStartTime(Date.now())), this.allAiTrackingStartTime;
    }
    async startCommitPolling() {
      if (await this.gitContextService.waitForGitContextProvider(), this._store.isDisposed) return;
      const t = this.experimentService.getDynamicConfigParam("ai_code_tracking_poll", "interval_ms", {
          disableExposureLog: !1
        }),
        e = Number.isFinite(t) && t > 0 ? Math.max(Mqc, t) : Mqc;
      this.commitPollingIntervalId = Ut.setInterval(() => {
        this.commitPollInFlight || (this.commitPollInFlight = !0, this.pollForNewCommits().catch(n => console.error("[AiCodeTracking] Polling error:", n)).finally(() => {
          this.commitPollInFlight = !1;
        }));
      }, e), this._register(On(() => {
        this.commitPollingIntervalId !== void 0 && (Ut.clearInterval(this.commitPollingIntervalId), this.commitPollingIntervalId = void 0);
      }));
    }
    getWorkspacePaths() {
      return this.workspaceContextService.getWorkspace().folders.map(t => t.uri.fsPath);
    }
    async pollForNewCommits() {
      const t = Date.now(),
        e = await this.gitOperationsService.discoverRepos(this.getWorkspacePaths()),
        n = this.experimentService.checkFeatureGate($lI, {
          disableExposureLog: !0
        }),
        i = await (this.assumeAllCommitsAi ? this.getOrInitAllAiTrackingStartTime() : this.gitOperationsService.getTrackingStartTime()).catch(() => {}),
        r = typeof i == "number" ? i : void 0,
        s = new Set();
      for (const o of e) {
        const a = await this.gitOperationsService.getGitUser(o).catch(() => {});
        if (!a) continue;
        const l = GlI(r, this.lastPolledMsByRepo.get(o), Mqc),
          [c, u] = await Promise.all([this.gitOperationsService.getCommitsByAuthor(o, {
            author: a,
            limit: BlI,
            allRefs: !1,
            sinceMs: l,
            useGitOperationsBindingFix: n
          }).catch(() => []), this.gitOperationsService.getCommitsByAuthor(o, {
            author: a,
            limit: UlI,
            allRefs: !0,
            sinceMs: l,
            useGitOperationsBindingFix: n
          }).catch(() => [])]);
        let d = !1;
        for (const h of WlI(c, u)) {
          if (s.has(h)) {
            d = !0;
            continue;
          }
          await this.score(h, {
            force: !1,
            report: !0,
            repoRoot: o
          }).catch(p => {
            s.add(h), d = !0, console.error(`[AiCodeTracking] Error scoring ${h}:`, p);
          });
        }
        d || this.lastPolledMsByRepo.set(o, t);
      }
    }
    async storeGeneratedContent(t, e, n, i, {
      report: r = !0
    } = {}) {
      const s = this.workspaceContextService.getWorkspace().folders.find(b => {
          try {
            const y = st.joinPath(b.uri, t);
            return this.workspaceContextService.getWorkspaceFolder(y) === b;
          } catch {
            return !1;
          }
        }) || this.workspaceContextService.getWorkspace().folders[0],
        o = s ? st.joinPath(s.uri, t).toString() : st.file(t).toString(),
        a = s ? st.joinPath(s.uri, t) : st.file(t);
      if (this.humanEditTrackerService.notifyAiEditCompleted(o), e.length > UKi || n.length > UKi) return;
      const l = await this.gitUtils.gitFileName(t),
        c = e.split(`
`),
        u = n.split(`
`),
        {
          changes: d
        } = await this.editorWorkerService.computeLinesDiffAsStrings(e, n, `
`, {
          ignoreTrimWhitespace: !1,
          computeMoves: !1,
          maxComputationTimeMs: 500
        }),
        h = d.map(({
          original: b,
          modified: y
        }) => ({
          original: {
            startLineNumber: b.startLineNumber,
            endLineNumberExclusive: b.endLineNumberExclusive
          },
          modified: {
            startLineNumber: y.startLineNumber,
            endLineNumberExclusive: y.endLineNumberExclusive
          }
        })),
        p = {
          source: i.source,
          fileExtension: i.fileExtension,
          fileName: i.fileName,
          requestId: i.requestId ?? i.invocationID,
          conversationId: i.composerId,
          timestamp: i.timestamp,
          model: i.model
        },
        f = await this.gitOperationsService.storeAiCodeHashes(l, c, u, h, p),
        g = this.textFileService.files.get(a)?.textEditorModel?.getValue();
      if (f.length === 0) return;
      const _ = g ?? n;
      if (this.formatIntegration?.trackContentWithAiHashes(o, _), r) {
        const b = f.map(({
          operationType: y,
          ...S
        }) => ({
          ...S,
          operationType: y === "addition" ? "addition" : "deletion"
        }));
        await this.reportAiCodeChange(l, b, i);
      }
    }
    async reportAiCodeChange(t, e, n) {
      const i = e.map(a => a.hash),
        r = e.filter(a => a.operationType === "addition").length,
        s = e.filter(a => a.operationType === "deletion").length;
      if (r === 0 && s === 0) return;
      const o = new kzo({
        changeId: pqf(t, e).toString(),
        source: n.source === "tab" ? "TAB" : "COMPOSER",
        metadata: [new Ezo({
          fileExtension: n.fileExtension || "",
          linesAdded: r,
          linesDeleted: s,
          changeHashes: i,
          fileName: this.allowMetadataCollection() ? t : void 0
        })],
        totalLinesAdded: r,
        totalLinesDeleted: s,
        model: void 0
      });
      await this.aiService.reportAiCodeChangeMetrics([o]);
    }
    async isCommitScored(t, e) {
      return (await this.gitOperationsService.areCommitsScored([{
        commitHash: t,
        branchName: e
      }])).includes(`${t}:${e}`);
    }
    async isCommitOwnedByUser(t, e) {
      try {
        const n = await this.gitOperationsService.getGitUser(e ?? this.getWorkspacePaths()[0]).catch(() => {});
        return n ? t?.toLowerCase().trim() === n.toLowerCase().trim() : !1;
      } catch {
        return !1;
      }
    }
    async checkAndScoreCommitIfNeeded(t, e, n) {
      if (!e || e === null || e === void 0) return {
        scored: !1,
        reason: "No author email found for commit"
      };
      try {
        if (!(await this.isCommitOwnedByUser(e, n))) return {
          scored: !1,
          reason: "Commit not owned by current user"
        };
        const r = await this.collectGitInfo(n);
        if (!r.branchName) return {
          scored: !1,
          reason: "Cannot determine branch name"
        };
        if (await this.isCommitScored(t, r.branchName)) return {
          scored: !1,
          reason: "Commit already scored"
        };
        if (this.assumeAllCommitsAi) {
          const a = await this.shouldScoreCommit(t, r.isPrimaryBranch, n);
          if (!a.shouldScore) return {
            scored: !1,
            reason: a.reason
          };
        }
        return (await this.gitContextService.getFullCommit(t, n))?.diffOmitted ? {
          scored: !1,
          reason: "Diff omitted (oversized commit)"
        } : (await this.scoreCommit(t, {
          force: !0,
          report: !0,
          repoRoot: n
        }), await this.markCommitAsScored(t, r.branchName), {
          scored: !0,
          reason: "Successfully scored commit"
        });
      } catch (i) {
        const r = i instanceof Error ? i.message : String(i);
        return console.error("[AiCodeTracking] Error in checkAndScoreCommitIfNeeded:", i), {
          scored: !1,
          reason: `Error: ${r}`
        };
      }
    }
    async markCommitAsScored(t, e, n) {
      await this.gitOperationsService.markCommitsScored([{
        commitHash: t,
        branchName: e,
        scoreData: n
      }]);
    }
    async shouldScoreCommit(t, e, n) {
      const i = await this.gitContextService.getFullCommit(t, n);
      if (!i?.date) return {
        shouldScore: !1,
        reason: "Commit not found"
      };
      if (i.parents && i.parents.length > 1) return {
        shouldScore: !1,
        reason: "Merge commit"
      };
      if (this.assumeAllCommitsAi) {
        const a = await this.getOrInitAllAiTrackingStartTime(),
          c = new Date(i.committerDate ?? i.date).getTime() + 1e3 >= a;
        return {
          shouldScore: c,
          reason: c ? "After all-AI activation" : "Before all-AI activation"
        };
      }
      if (e) return {
        shouldScore: !0,
        reason: "Primary branch"
      };
      const r = await this.gitOperationsService.getTrackingStartTime();
      if (!r) return {
        shouldScore: !1,
        reason: "Tracking start time not set"
      };
      const o = this.getTrackingStartComparisonTimestamp(i) >= r;
      return {
        shouldScore: o,
        reason: o ? "After tracking start" : "Before tracking start"
      };
    }
    getTrackingStartComparisonTimestamp(t) {
      const n = this.experimentService.checkFeatureGate(jlI, {
        disableExposureLog: !0
      }) ? t.committerDate ?? t.date : t.date;
      return new Date(n).getTime();
    }
    allowMetadataCollection() {
      return this.privacyModeAllowsMetadataCollection();
    }
    privacyModeAllowsMetadataCollection() {
      return qlI.has(this.cursorAuthenticationService.granularPrivacyModeRawEnum());
    }
    convertAiLineRangesToProto(t) {
      const e = [],
        n = q_0(t);
      for (const [i, r] of n.entries()) {
        const s = new Map();
        let o = 0,
          a = 0;
        const c = [...Array.from(r.values()).flatMap(p => p.additions)].sort((p, f) => p.lineNumber - f.lineNumber);
        let u = null;
        for (const p of c) {
          o += 1;
          const f = p.conversationId ?? void 0,
            g = p.requestId ?? void 0,
            _ = p.model ?? void 0;
          if (u && u.absoluteEnd + 1 === p.lineNumber && u.conversationId === f && u.requestId === g && u.model === _) u.end = o, u.absoluteEnd = p.lineNumber;else {
            if (u) {
              const b = `${u.conversationId ?? ""}|${u.requestId ?? ""}|${u.model ?? ""}|addition`;
              s.has(b) || s.set(b, {
                conversationId: u.conversationId,
                requestId: u.requestId,
                model: u.model,
                operationType: "addition",
                ranges: []
              }), s.get(b).ranges.push({
                start: u.start,
                end: u.end,
                absoluteStart: u.absoluteStart,
                absoluteEnd: u.absoluteEnd
              });
            }
            u = {
              start: o,
              end: o,
              absoluteStart: p.lineNumber,
              absoluteEnd: p.lineNumber,
              conversationId: f,
              requestId: g,
              model: _
            };
          }
        }
        if (u) {
          const p = `${u.conversationId ?? ""}|${u.requestId ?? ""}|${u.model ?? ""}|addition`;
          s.has(p) || s.set(p, {
            conversationId: u.conversationId,
            requestId: u.requestId,
            model: u.model,
            operationType: "addition",
            ranges: []
          }), s.get(p).ranges.push({
            start: u.start,
            end: u.end,
            absoluteStart: u.absoluteStart,
            absoluteEnd: u.absoluteEnd
          });
        }
        const h = [...Array.from(r.values()).flatMap(p => p.deletions)].sort((p, f) => p.lineNumber - f.lineNumber);
        u = null;
        for (const p of h) {
          a += 1;
          const f = p.conversationId ?? void 0,
            g = p.requestId ?? void 0,
            _ = p.model ?? void 0;
          if (u && u.absoluteEnd + 1 === p.lineNumber && u.conversationId === f && u.requestId === g && u.model === _) u.end = a, u.absoluteEnd = p.lineNumber;else {
            if (u) {
              const b = `${u.conversationId ?? ""}|${u.requestId ?? ""}|${u.model ?? ""}|deletion`;
              s.has(b) || s.set(b, {
                conversationId: u.conversationId,
                requestId: u.requestId,
                model: u.model,
                operationType: "deletion",
                ranges: []
              }), s.get(b).ranges.push({
                start: u.start,
                end: u.end,
                absoluteStart: u.absoluteStart,
                absoluteEnd: u.absoluteEnd
              });
            }
            u = {
              start: a,
              end: a,
              absoluteStart: p.lineNumber,
              absoluteEnd: p.lineNumber,
              conversationId: f,
              requestId: g,
              model: _
            };
          }
        }
        if (u) {
          const p = `${u.conversationId ?? ""}|${u.requestId ?? ""}|${u.model ?? ""}|deletion`;
          s.has(p) || s.set(p, {
            conversationId: u.conversationId,
            requestId: u.requestId,
            model: u.model,
            operationType: "deletion",
            ranges: []
          }), s.get(p).ranges.push({
            start: u.start,
            end: u.end,
            absoluteStart: u.absoluteStart,
            absoluteEnd: u.absoluteEnd
          });
        }
        if (s.size > 0) {
          const p = [];
          for (const f of s.values()) {
            const g = {
              operationType: f.operationType,
              ranges: f.ranges.map(_ => new yzo({
                start: _.start,
                end: _.end,
                absoluteStart: _.absoluteStart,
                absoluteEnd: _.absoluteEnd
              }))
            };
            f.conversationId !== void 0 && f.conversationId !== null && (g.conversationId = f.conversationId), f.requestId !== void 0 && f.requestId !== null && (g.requestId = f.requestId), f.model !== void 0 && f.model !== null && (g.model = f.model), p.push(new Szo(g));
          }
          e.push(new eIr({
            filePath: i,
            groups: p
          }));
        }
      }
      return e;
    }
    async reportCommitAiAnalytics(t, e, n, i, r) {
      const s = await this.collectGitInfo(r),
        {
          tabLinesAdded: o,
          tabLinesDeleted: a,
          composerLinesAdded: l,
          composerLinesDeleted: c,
          humanLinesAdded: u,
          humanLinesDeleted: d,
          blankLinesAdded: h,
          blankLinesDeleted: p,
          linesAdded: f,
          linesDeleted: g,
          changeIds: _,
          aiLineRanges: b
        } = e,
        y = Math.max(f - (h ?? 0), o + l),
        S = Math.max(g - (p ?? 0), a + c);
      await (await this.aiService.aiClient()).reportCommitAiAnalytics({
        commitHash: t,
        commitSource: "ide",
        totalLinesAdded: y,
        totalLinesDeleted: S,
        tabLinesAdded: o,
        tabLinesDeleted: a,
        composerLinesAdded: l,
        composerLinesDeleted: c,
        nonAiLinesAdded: u,
        nonAiLinesDeleted: d,
        changeIds: _,
        commitTs: OlI(i),
        ...(this.allowMetadataCollection() && {
          rangeAnnotations: !this.assumeAllCommitsAi && b ? this.convertAiLineRangesToProto(b) : void 0,
          branchName: s.branchName,
          isPrimaryBranch: s.isPrimaryBranch,
          repoName: s.repoName,
          message: n
        })
      });
    }
    async collectGitInfo(t) {
      const e = t ?? this.workspaceContextService.getWorkspace().folders[0]?.uri.fsPath;
      if (!e) return {
        branchName: void 0,
        repoName: void 0,
        primaryBranch: void 0,
        isPrimaryBranch: void 0
      };
      const n = this.gitInfoCache.get(e);
      if (n && n.expiry > Date.now()) {
        const r = await n.info,
          s = await this.gitContextService.getCurrentBranch({
            cwd: e
          }).catch(() => r.branchName),
          o = Ym(s) && Ym(r.primaryBranch) ? s === r.primaryBranch : void 0;
        return {
          ...r,
          branchName: s,
          isPrimaryBranch: o
        };
      }
      const i = this.computeGitInfo(e);
      return this.gitInfoCache.set(e, {
        info: i,
        expiry: Date.now() + FlI
      }), i.then(r => {
        !Ym(r.primaryBranch) && this.gitInfoCache.get(e)?.info === i && this.gitInfoCache.delete(e);
      }, () => {
        this.gitInfoCache.get(e)?.info === i && this.gitInfoCache.delete(e);
      }), i;
    }
    async computeGitInfo(t) {
      const e = {
          branchName: void 0,
          repoName: void 0,
          primaryBranch: void 0,
          isPrimaryBranch: void 0
        },
        n = await this.gitOperationsService.getRepoInfo(t).catch(() => e),
        i = n.branchName ?? (await this.gitContextService.getCurrentBranch({
          cwd: t
        }).catch(() => {})),
        r = n.repoName ? void 0 : await this.gitContextService.getGitUpstreamURL(t).catch(() => {}),
        s = n.repoName ?? HPi(r),
        o = n.primaryBranch ?? (await this.gitContextService.getDefaultBranch({
          cwd: t,
          withoutOrigin: !0
        }).catch(() => {})),
        a = n.isPrimaryBranch ?? (Ym(i) && Ym(o) ? i === o : void 0);
      return (!Ym(i) || !Ym(s) || !Ym(o) || !Ym(a)) && this.analyticsService.trackEvent("ai_code_tracking_git_info_missing", {
        branchName: i,
        repoName: s,
        primaryBranch: o,
        isPrimaryBranch: a
      }), {
        branchName: i,
        repoName: s,
        primaryBranch: o,
        isPrimaryBranch: a
      };
    }
    async scoreCommit(t, e) {
      return this.score(t, e);
    }
    async score(t, {
      force: e = !1,
      report: n = !0,
      repoRoot: i
    } = {}) {
      const {
        branchName: r,
        isPrimaryBranch: s,
        repoName: o
      } = await this.collectGitInfo(i);
      if (!e && (this.assumeAllCommitsAi || !s) && (await this.isCommitScored(t, r ?? ""))) return jKi;
      const a = await this.shouldScoreCommit(t, s, i);
      if ((!e || this.assumeAllCommitsAi) && !a.shouldScore) return jKi;
      const l = await this.gitContextService.getFullCommit(t, i);
      if (!l) throw new Error("Commit not found");
      if (l.diffOmitted) return jKi;
      const c = l.date ? new Date(l.date).getTime() + 1e3 : void 0,
        u = l.diff,
        d = this.assumeAllCommitsAi ? [] : [...new Set(u.flatMap(G => [G.from, G.to].filter(Y => !!Y && Y !== "/dev/null").map(Y => Y.replace(/\\/g, "/"))))],
        h = d.length > 0 ? new Set(await this.gitOperationsService.getAiDeletedFiles(d, c)) : new Set();
      if (!e && l.message?.startsWith("Revert ")) return jKi;
      if (!this.assumeAllCommitsAi && r?.startsWith("cursor/")) try {
        const G = L_0(u);
        G.length > 0 && (await this.gitOperationsService.storePreGeneratedHashes(G));
      } catch (G) {
        console.error("[AiCodeTracking] Error generating hashes for cursor/ branch commit:", G);
      }
      const p = {
          normalizeLines: !0,
          gitOperations: this.gitOperationsService,
          repoRoot: i,
          commitHash: t,
          commitTimestamp: c,
          isAiDeletedFile: G => h.has(G),
          attributeUnattributedToSingleAISource: !0
        },
        f = this.assumeAllCommitsAi ? yqf(u) : await kqf(u, p);
      if (!f) return jKi;
      const {
          tabLinesAdded: g,
          tabLinesDeleted: _,
          composerLinesAdded: b,
          composerLinesDeleted: y,
          humanLinesAdded: S,
          humanLinesDeleted: k,
          blankLinesAdded: w,
          blankLinesDeleted: T,
          unattributedFullDeletionLines: I = 0,
          unattributedFullDeletionBlankLines: A = 0
        } = f,
        P = f.linesAdded,
        M = Math.max(0, f.linesDeleted - I),
        N = P + M,
        O = g + _ + b + y,
        U = this.assumeAllCommitsAi ? f.aiPercentage : N > 0 ? (O / N * 100).toFixed(2) : "0.00",
        j = S + k,
        $ = T - A,
        H = w + $,
        W = N - H,
        z = W > 0 ? ((W - j) / W * 100).toFixed(2) : "0.00";
      if (this._onDidScoreCommit.fire({
        commitHash: t,
        commitMessage: l.message,
        commitDate: l.date,
        repoName: o,
        branchName: r,
        ...f,
        linesAdded: P,
        linesDeleted: M,
        aiPercentage: z
      }), n) {
        const G = {
          ...f,
          linesAdded: P,
          linesDeleted: M
        };
        await this.reportCommitAiAnalytics(t, G, l.message, l.date, i);
      }
      e || (await this.markCommitAsScored(t, r ?? "", {
        linesAdded: f.linesAdded,
        linesDeleted: f.linesDeleted,
        tabLinesAdded: g,
        tabLinesDeleted: _,
        composerLinesAdded: b,
        composerLinesDeleted: y,
        humanLinesAdded: S,
        humanLinesDeleted: k,
        blankLinesAdded: w,
        blankLinesDeleted: T,
        commitMessage: l.message,
        commitDate: l.date,
        v1AiPercentage: U,
        v2AiPercentage: z
      }));
      const K = this.extractConversationIdsFromAiLineRanges(f.aiLineRanges);
      return K.length > 0 && (await this.conversationClassificationService.classifyConversationsByIds(K)), {
        ...f,
        linesAdded: P,
        linesDeleted: M,
        aiPercentage: z
      };
    }
    extractConversationIdsFromAiLineRanges(t) {
      if (!t) return [];
      const e = new Set();
      for (const n of t.values()) for (const [i, r] of n.entries()) if (i === "composer") {
        for (const s of r.additions) s.conversationId && e.add(s.conversationId);
        for (const s of r.deletions) s.conversationId && e.add(s.conversationId);
      }
      return [...e];
    }
    async scoreCommitWithDetails(t, e) {
      const {
        branchName: n,
        isPrimaryBranch: i
      } = await this.collectGitInfo(e?.repoRoot);
      if (!e?.force && (this.assumeAllCommitsAi || !i) && (await this.isCommitScored(t, n ?? ""))) return {
        tabLinesAdded: 0,
        tabLinesDeleted: 0,
        composerLinesAdded: 0,
        composerLinesDeleted: 0,
        humanLinesAdded: 0,
        humanLinesDeleted: 0,
        linesAdded: 0,
        linesDeleted: 0,
        changeIds: [],
        files: [],
        aiLineRanges: {}
      };
      const r = await this.shouldScoreCommit(t, i, e?.repoRoot);
      if ((!e?.force || this.assumeAllCommitsAi) && !r.shouldScore) return {
        tabLinesAdded: 0,
        tabLinesDeleted: 0,
        composerLinesAdded: 0,
        composerLinesDeleted: 0,
        humanLinesAdded: 0,
        humanLinesDeleted: 0,
        linesAdded: 0,
        linesDeleted: 0,
        changeIds: [],
        files: [],
        aiLineRanges: {}
      };
      const s = await this.gitContextService.getFullCommit(t, e?.repoRoot);
      if (!s) throw new Error("Commit not found");
      if (s.diffOmitted) return {
        tabLinesAdded: 0,
        tabLinesDeleted: 0,
        composerLinesAdded: 0,
        composerLinesDeleted: 0,
        humanLinesAdded: 0,
        humanLinesDeleted: 0,
        linesAdded: 0,
        linesDeleted: 0,
        changeIds: [],
        files: [],
        aiLineRanges: {}
      };
      const o = s.date ? new Date(s.date).getTime() + 1e3 : void 0,
        a = s.diff,
        l = this.assumeAllCommitsAi ? [] : [...new Set(a.flatMap(f => [f.from, f.to].filter(g => !!g && g !== "/dev/null").map(g => g.replace(/\\/g, "/"))))],
        c = l.length > 0 ? new Set(await this.gitOperationsService.getAiDeletedFiles(l, o)) : new Set(),
        u = {
          normalizeLines: !0,
          gitOperations: this.gitOperationsService,
          repoRoot: e?.repoRoot,
          commitHash: t,
          commitTimestamp: o,
          isAiDeletedFile: f => c.has(f),
          attributeUnattributedToSingleAISource: !0
        },
        d = this.assumeAllCommitsAi ? yqf(a) : await kqf(a, u);
      if (!d) return {
        tabLinesAdded: 0,
        tabLinesDeleted: 0,
        composerLinesAdded: 0,
        composerLinesDeleted: 0,
        humanLinesAdded: 0,
        humanLinesDeleted: 0,
        linesAdded: 0,
        linesDeleted: 0,
        changeIds: [],
        files: [],
        aiLineRanges: {}
      };
      const h = d.files.map(f => ({
          filePath: f.filePath,
          tabLinesAdded: f.tabLinesAdded,
          tabLinesDeleted: f.tabLinesDeleted,
          composerLinesAdded: f.composerLinesAdded,
          composerLinesDeleted: f.composerLinesDeleted,
          humanLinesAdded: f.humanLinesAdded,
          humanLinesDeleted: f.humanLinesDeleted,
          linesAdded: f.linesAdded,
          linesDeleted: f.linesDeleted,
          hashes: f.hashes.map(g => ({
            hash: g.hash,
            metadata: {
              source: g.metadata.source === "tab" ? dG.TAB : dG.COMPOSER,
              fileExtension: g.metadata.fileExtension,
              fileName: g.metadata.fileName,
              requestId: g.metadata.requestId,
              conversationId: g.metadata.conversationId,
              timestamp: g.metadata.timestamp,
              model: g.metadata.model
            },
            operationType: g.operationType === "addition" ? "addition" : "deletion"
          })),
          aiLineRanges: Object.fromEntries(Array.from(f.aiLineRanges.entries()).map(([g, _]) => [g === "tab" ? "tab" : "composer", {
            additions: _.additions,
            deletions: _.deletions
          }]))
        })),
        p = {};
      for (const [f, g] of d.aiLineRanges.entries()) p[f] = Object.fromEntries(Array.from(g.entries()).map(([_, b]) => [_ === "tab" ? "tab" : "composer", {
        additions: b.additions,
        deletions: b.deletions
      }]));
      return {
        tabLinesAdded: d.tabLinesAdded,
        tabLinesDeleted: d.tabLinesDeleted,
        composerLinesAdded: d.composerLinesAdded,
        composerLinesDeleted: d.composerLinesDeleted,
        humanLinesAdded: d.humanLinesAdded,
        humanLinesDeleted: d.humanLinesDeleted,
        linesAdded: d.linesAdded,
        linesDeleted: d.linesDeleted,
        changeIds: d.changeIds,
        files: h,
        aiLineRanges: p
      };
    }
    registerCodeAnalyticsListener(t) {
      return this.codeAnalyticsListener = t, {
        dispose: () => {
          this.codeAnalyticsListener = void 0;
        }
      };
    }
    acceptedSuggestion(t) {
      this.codeAnalyticsListener?.acceptedSuggestion?.(t);
    }
    generatedSuggestion(t) {
      this.codeAnalyticsListener?.generatedSuggestion?.(t);
    }
    async recordAiDeletedFile(t, e) {
      const n = await this.gitUtils.gitFileName(t);
      await this.gitOperationsService.recordAiDeletedFile(n, {
        composerId: e?.composerId,
        model: e?.model
      });
    }
  };
Dqc = Ae([F(0, CD), F(1, ob), F(2, Ql), F(3, ts), F(4, kr), F(5, Pr), F(6, lv), F(7, Jze), F(8, Vr), F(9, a2i), F(10, XQr), F(11, Zr)], Dqc), Cn(YQr, Dqc, 1), E(), qt(), Ve(), ym(), Un(), kt(), Ss(), bs();
function C2b() {
  return {
    tabLinesAdded: 0,
    tabLinesDeleted: 0,
    composerLinesAdded: 0,
    composerLinesDeleted: 0,
    humanLinesAdded: 0,
    humanLinesDeleted: 0,
    linesAdded: 0,
    linesDeleted: 0,
    changeIds: [],
    aiPercentage: "0"
  };
}
function zlI() {
  return {
    _serviceBrand: void 0,
    onDidScoreCommit: sn.None,
    async storeGeneratedContent() {},
    registerCodeAnalyticsListener() {
      return {
        dispose: () => {}
      };
    },
    acceptedSuggestion() {},
    generatedSuggestion() {},
    async scoreCommit() {
      return C2b();
    },
    async scoreCommitWithDetails() {
      return {
        ...C2b(),
        files: [],
        aiLineRanges: {}
      };
    },
    async checkAndScoreCommitIfNeeded() {
      return {
        scored: !1,
        reason: "Local mode"
      };
    },
    async recordAiDeletedFile() {}
  };
}
var Nqc = class extends at {
  constructor(t, e) {
    if (super(), this.experimentService = t, this._onDidScoreCommit = this._register(new Ze()), this.onDidScoreCommit = this._onDidScoreCommit.event, Rl.localMode) {
      this._assumeAllCommitsAi = !1, this._delegate = zlI();
      return;
    }
    this._assumeAllCommitsAi = this.experimentService.checkFeatureGate("ai_code_tracking_assume_all_commits_ai", {
      disableExposureLog: !1
    }), this._delegate = e.invokeFunction(n => n.get(YQr)), this._register(this._delegate.onDidScoreCommit(n => this._onDidScoreCommit.fire(n)));
  }
  storeGeneratedContent(...t) {
    return this._assumeAllCommitsAi ? Promise.resolve() : this._delegate.storeGeneratedContent(...t);
  }
  registerCodeAnalyticsListener(t) {
    return this._codeAnalyticsListener = t, {
      dispose: () => {
        this._codeAnalyticsListener = void 0;
      }
    };
  }
  acceptedSuggestion(t) {
    Rl.localMode || this._codeAnalyticsListener?.acceptedSuggestion?.(t);
  }
  generatedSuggestion(t) {
    Rl.localMode || this._codeAnalyticsListener?.generatedSuggestion?.(t);
  }
  scoreCommit(...t) {
    return this._delegate.scoreCommit(...t);
  }
  scoreCommitWithDetails(...t) {
    return this._delegate.scoreCommitWithDetails(...t);
  }
  checkAndScoreCommitIfNeeded(...t) {
    return this._delegate.checkAndScoreCommitIfNeeded(...t);
  }
  recordAiDeletedFile(...t) {
    return this._assumeAllCommitsAi ? Promise.resolve() : this._delegate.recordAiDeletedFile(...t);
  }
};
Nqc = Ae([F(0, Pr), F(1, _n)], Nqc), Cn(sbe, Nqc, 0), Egs(), E(), Glt(), Ve(), Gl(), PW(), mYt(), ym(), Un(), ao(), wr(), Ss(), bs(), y_();
var VlI = class {
    constructor(t, e, n, i, r, s) {
      this.textFileService = t, this.editorWorkerService = e, this.gitOperationsService = n, this.workspaceContextService = i, this.gitUtils = r, this.environmentService = s, this.ordinal = -1;
    }
    async participate(t, e, n, i) {
      if (!t.textEditorModel || t.resource.scheme !== "file" || !this.workspaceContextService.getWorkspaceFolder(t.resource)) return;
      const r = t.textEditorModel.getValue();
      let s;
      try {
        s = (await this.textFileService.read(t.resource)).value;
      } catch {
        s = "";
      }
      if (s !== r && !(r.length > UKi || s.length > UKi)) try {
        const o = t.resource.fsPath,
          a = await this.gitUtils.gitFileName(o),
          l = ZL(o).slice(1) || "txt",
          c = s.split(`
`),
          u = r.split(`
`),
          {
            changes: d
          } = await this.editorWorkerService.computeLinesDiff(c, u, {
            ignoreTrimWhitespace: !1,
            computeMoves: !1,
            maxComputationTimeMs: 500
          });
        if (d.length === 0) return;
        const h = d.map(({
            original: k,
            modified: w
          }) => ({
            original: {
              startLineNumber: k.startLineNumber,
              endLineNumberExclusive: k.endLineNumberExclusive
            },
            modified: {
              startLineNumber: w.startLineNumber,
              endLineNumberExclusive: w.endLineNumberExclusive
            }
          })),
          p = {
            source: "human",
            fileExtension: l,
            fileName: a,
            timestamp: Date.now()
          },
          g = vqf(a, c, u, h, p, {
            normalizeLines: !0
          }).map(k => k.hash),
          _ = g.length > 0 ? await this.gitOperationsService.getAiCodeHashes(g) : {},
          b = new Set(g.filter(k => {
            const w = _[k];
            return w && w.source !== "human";
          })),
          y = h.filter(k => !vqf(a, c, u, [k], p, {
            normalizeLines: !0
          }).map(A => A.hash).some(A => b.has(A)));
        if (y.length === 0) {
          console.log("[HumanEditTracker] No human edit changes found");
          return;
        }
        const S = {
          source: "human",
          fileExtension: l,
          fileName: a,
          timestamp: Date.now()
        };
        if (await this.gitOperationsService.storeAiCodeHashes(a, c, u, y, S), !this.environmentService.isBuilt) {
          const k = [];
          for (const w of y) {
            for (let T = w.original.startLineNumber; T < w.original.endLineNumberExclusive; T++) k.push(`- ${c[T - 1] ?? ""}`);
            for (let T = w.modified.startLineNumber; T < w.modified.endLineNumberExclusive; T++) k.push(`+ ${u[T - 1] ?? ""}`);
          }
          console.log("[HumanEditTracker] Stored human edit hashes", {
            gitFile: a,
            diff: k.join(`
`)
          });
        }
      } catch (o) {
        console.error("[HumanEditTracker] Error storing human edit hashes:", o);
      }
    }
  },
  Lqc = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this.editorWorkerService = t, this.gitOperationsService = e, this.workspaceContextService = n, this.experimentService = i, this.textFileService = r, this.environmentService = s, this.beforeSnapshots = new Map(), this.humanDirtyFiles = new Set();
      const o = this.experimentService.checkFeatureGate("ai_code_tracking_assume_all_commits_ai", {
        disableExposureLog: !0
      });
      this.enabled = !Rl.localMode && !o, this.gitUtils = new w2b(this.workspaceContextService, this.gitOperationsService), this.enabled && this._register(this.textFileService.files.addSaveParticipant(new VlI(this.textFileService, this.editorWorkerService, this.gitOperationsService, this.workspaceContextService, this.gitUtils, this.environmentService)));
    }
    notifyAiEditCompleted(t) {
      this.humanDirtyFiles.delete(t), this.beforeSnapshots.delete(t);
    }
    dispose() {
      super.dispose(), this.beforeSnapshots.clear(), this.humanDirtyFiles.clear();
    }
  };
Lqc = Ae([F(0, CD), F(1, Jze), F(2, kr), F(3, Pr), F(4, lv), F(5, cs)], Lqc), Cn(XQr, Lqc, 0), E(), E(), Ve(), IM(), rB(), EEi(), ju(), BT(), Pm(), wr(), Sn(), NPi(), fs(), Eo(), j1(), xv(), qu(), BRi(), hle(), U1f(), oT(), cM(), Yi(), kt(), qt(), Hl(), x2(), $o(), $Ce(), Ep(), Lk(), Qke(), ur(), za(), Rr(), LJ(), hb(), Llt(), Un(), bd(), zo();