var fKn = {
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
  fGS = new Set([bl.USAGE_DATA_TRAINING_ALLOWED, bl.USAGE_CODEBASE_TRAINING_ALLOWED, bl.NO_TRAINING]),
  m_a = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
      super(), this.editorWorkerService = e, this.gitContextService = t, this.aiService = n, this.cursorAuthenticationService = i, this.workspaceContextService = r, this.experimentService = s, this.textFileService = o, this.gitOperationsService = a, this.fileService = c, this.conversationClassificationService = l, this.humanEditTrackerService = u, this.analyticsService = h, this.commitPollInFlight = !1, this.lastPolledMsByRepo = new Map(), this.gitInfoCache = new Map(), this._onDidScoreCommit = this._register(new be()), this.onDidScoreCommit = this._onDidScoreCommit.event, this.assumeAllCommitsAi = this.experimentService.checkFeatureGate(pGS, {
        disableExposureLog: !0
      }), this.gitUtils = new Hkm(this.workspaceContextService, this.gitOperationsService), !this.assumeAllCommitsAi && this.experimentService.checkFeatureGate("ai_code_tracking_format_detection", {
        disableExposureLog: !1
      }) && this.initFormatDetection(), this.loadOrInitTrackingStartTime().catch(g => console.error("[AiCodeTracking] Error loading tracking start time:", g)), this.startCommitPolling().catch(g => console.error("[AiCodeTracking] Error starting commit polling:", g));
    }
    initFormatDetection() {
      const e = new oGS(new a1i()),
        t = {
          getAiGeneratedBatch: n => this.gitOperationsService.getAiCodeHashes(n),
          storeHashes: async n => {
            const i = n.map(({
              hash: r,
              metadata: s
            }) => ({
              hash: r,
              metadata: {
                ...s,
                source: s.source === "tab" ? a4.TAB : a4.COMPOSER
              }
            }));
            return this.gitOperationsService.storePreGeneratedHashes(i);
          }
        };
      this.formatIntegration = this._register(new sGS(this.textFileService, this.fileService, this.workspaceContextService, this.gitUtils, e, t));
    }
    async loadOrInitTrackingStartTime() {
      typeof (await this.gitOperationsService.getTrackingStartTime()) != "number" && (await this.gitOperationsService.setTrackingStartTime(Date.now()));
    }
    async getOrInitAllAiTrackingStartTime() {
      return this.allAiTrackingStartTime === void 0 && (this.allAiTrackingStartTime = await this.gitOperationsService.getOrCreateAllAiTrackingStartTime(Date.now())), this.allAiTrackingStartTime;
    }
    async startCommitPolling() {
      if (await this.gitContextService.waitForGitContextProvider(), this._store.isDisposed) return;
      const e = this.experimentService.getDynamicConfigParam("ai_code_tracking_poll", "interval_ms", {
          disableExposureLog: !1
        }),
        t = Number.isFinite(e) && e > 0 ? Math.max(p_a, e) : p_a;
      this.commitPollingIntervalId = rn.setInterval(() => {
        this.commitPollInFlight || (this.commitPollInFlight = !0, this.pollForNewCommits().catch(n => console.error("[AiCodeTracking] Polling error:", n)).finally(() => {
          this.commitPollInFlight = !1;
        }));
      }, t), this._register(en(() => {
        this.commitPollingIntervalId !== void 0 && (rn.clearInterval(this.commitPollingIntervalId), this.commitPollingIntervalId = void 0);
      }));
    }
    getWorkspacePaths() {
      return this.workspaceContextService.getWorkspace().folders.map(e => e.uri.fsPath);
    }
    async pollForNewCommits() {
      const e = Date.now(),
        t = await this.gitOperationsService.discoverRepos(this.getWorkspacePaths()),
        n = this.experimentService.checkFeatureGate(hGS, {
          disableExposureLog: !0
        }),
        i = await (this.assumeAllCommitsAi ? this.getOrInitAllAiTrackingStartTime() : this.gitOperationsService.getTrackingStartTime()).catch(() => {}),
        r = typeof i == "number" ? i : void 0,
        s = new Set();
      for (const o of t) {
        const a = await this.gitOperationsService.getGitUser(o).catch(() => {});
        if (!a) continue;
        const c = gGS(r, this.lastPolledMsByRepo.get(o), p_a),
          [l, u] = await Promise.all([this.gitOperationsService.getCommitsByAuthor(o, {
            author: a,
            limit: lGS,
            allRefs: !1,
            sinceMs: c,
            useGitOperationsBindingFix: n
          }).catch(() => []), this.gitOperationsService.getCommitsByAuthor(o, {
            author: a,
            limit: uGS,
            allRefs: !0,
            sinceMs: c,
            useGitOperationsBindingFix: n
          }).catch(() => [])]);
        let h = !1;
        for (const p of mGS(l, u)) {
          if (s.has(p)) {
            h = !0;
            continue;
          }
          await this.score(p, {
            force: !1,
            report: !0,
            repoRoot: o
          }).catch(g => {
            s.add(p), h = !0, console.error(`[AiCodeTracking] Error scoring ${p}:`, g);
          });
        }
        h || this.lastPolledMsByRepo.set(o, e);
      }
    }
    async storeGeneratedContent(e, t, n, i, {
      report: r = !0
    } = {}) {
      const s = this.workspaceContextService.getWorkspace().folders.find(y => {
          try {
            const w = Ae.joinPath(y.uri, e);
            return this.workspaceContextService.getWorkspaceFolder(w) === y;
          } catch {
            return !1;
          }
        }) || this.workspaceContextService.getWorkspace().folders[0],
        o = s ? Ae.joinPath(s.uri, e).toString() : Ae.file(e).toString(),
        a = s ? Ae.joinPath(s.uri, e) : Ae.file(e);
      if (this.humanEditTrackerService.notifyAiEditCompleted(o), t.length > gKn || n.length > gKn) return;
      const c = await this.gitUtils.gitFileName(e),
        l = t.split(`
`),
        u = n.split(`
`),
        {
          changes: h
        } = await this.editorWorkerService.computeLinesDiffAsStrings(t, n, `
`, {
          ignoreTrimWhitespace: !1,
          computeMoves: !1,
          maxComputationTimeMs: 500
        }),
        p = h.map(({
          original: y,
          modified: w
        }) => ({
          original: {
            startLineNumber: y.startLineNumber,
            endLineNumberExclusive: y.endLineNumberExclusive
          },
          modified: {
            startLineNumber: w.startLineNumber,
            endLineNumberExclusive: w.endLineNumberExclusive
          }
        })),
        g = {
          source: i.source,
          fileExtension: i.fileExtension,
          fileName: i.fileName,
          requestId: i.requestId ?? i.invocationID,
          conversationId: i.composerId,
          timestamp: i.timestamp,
          model: i.model
        },
        f = await this.gitOperationsService.storeAiCodeHashes(c, l, u, p, g),
        v = this.textFileService.files.get(a)?.textEditorModel?.getValue();
      if (f.length === 0) return;
      const b = v ?? n;
      if (this.formatIntegration?.trackContentWithAiHashes(o, b), r) {
        const y = f.map(({
          operationType: w,
          ...E
        }) => ({
          ...E,
          operationType: w === "addition" ? "addition" : "deletion"
        }));
        await this.reportAiCodeChange(c, y, i);
      }
    }
    async reportAiCodeChange(e, t, n) {
      const i = t.map(a => a.hash),
        r = t.filter(a => a.operationType === "addition").length,
        s = t.filter(a => a.operationType === "deletion").length;
      if (r === 0 && s === 0) return;
      const o = new lso({
        changeId: pZh(e, t).toString(),
        source: n.source === "tab" ? "TAB" : "COMPOSER",
        metadata: [new pso({
          fileExtension: n.fileExtension || "",
          linesAdded: r,
          linesDeleted: s,
          changeHashes: i,
          fileName: this.allowMetadataCollection() ? e : void 0
        })],
        totalLinesAdded: r,
        totalLinesDeleted: s,
        model: void 0
      });
      await this.aiService.reportAiCodeChangeMetrics([o]);
    }
    async isCommitScored(e, t) {
      return (await this.gitOperationsService.areCommitsScored([{
        commitHash: e,
        branchName: t
      }])).includes(`${e}:${t}`);
    }
    async isCommitOwnedByUser(e, t) {
      try {
        const n = await this.gitOperationsService.getGitUser(t ?? this.getWorkspacePaths()[0]).catch(() => {});
        return n ? e?.toLowerCase().trim() === n.toLowerCase().trim() : !1;
      } catch {
        return !1;
      }
    }
    async checkAndScoreCommitIfNeeded(e, t, n) {
      if (!t || t === null || t === void 0) return {
        scored: !1,
        reason: "No author email found for commit"
      };
      try {
        if (!(await this.isCommitOwnedByUser(t, n))) return {
          scored: !1,
          reason: "Commit not owned by current user"
        };
        const r = await this.collectGitInfo(n);
        if (!r.branchName) return {
          scored: !1,
          reason: "Cannot determine branch name"
        };
        if (await this.isCommitScored(e, r.branchName)) return {
          scored: !1,
          reason: "Commit already scored"
        };
        if (this.assumeAllCommitsAi) {
          const a = await this.shouldScoreCommit(e, r.isPrimaryBranch, n);
          if (!a.shouldScore) return {
            scored: !1,
            reason: a.reason
          };
        }
        return (await this.gitContextService.getFullCommit(e, n))?.diffOmitted ? {
          scored: !1,
          reason: "Diff omitted (oversized commit)"
        } : (await this.scoreCommit(e, {
          force: !0,
          report: !0,
          repoRoot: n
        }), await this.markCommitAsScored(e, r.branchName), {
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
    async markCommitAsScored(e, t, n) {
      await this.gitOperationsService.markCommitsScored([{
        commitHash: e,
        branchName: t,
        scoreData: n
      }]);
    }
    async shouldScoreCommit(e, t, n) {
      const i = await this.gitContextService.getFullCommit(e, n);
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
          l = new Date(i.committerDate ?? i.date).getTime() + 1e3 >= a;
        return {
          shouldScore: l,
          reason: l ? "After all-AI activation" : "Before all-AI activation"
        };
      }
      if (t) return {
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
    getTrackingStartComparisonTimestamp(e) {
      const n = this.experimentService.checkFeatureGate(dGS, {
        disableExposureLog: !0
      }) ? e.committerDate ?? e.date : e.date;
      return new Date(n).getTime();
    }
    allowMetadataCollection() {
      return this.privacyModeAllowsMetadataCollection();
    }
    privacyModeAllowsMetadataCollection() {
      return fGS.has(this.cursorAuthenticationService.granularPrivacyModeRawEnum());
    }
    convertAiLineRangesToProto(e) {
      const t = [],
        n = d$_(e);
      for (const [i, r] of n.entries()) {
        const s = new Map();
        let o = 0,
          a = 0;
        const l = [...Array.from(r.values()).flatMap(g => g.additions)].sort((g, f) => g.lineNumber - f.lineNumber);
        let u = null;
        for (const g of l) {
          o += 1;
          const f = g.conversationId ?? void 0,
            v = g.requestId ?? void 0,
            b = g.model ?? void 0;
          if (u && u.absoluteEnd + 1 === g.lineNumber && u.conversationId === f && u.requestId === v && u.model === b) u.end = o, u.absoluteEnd = g.lineNumber;else {
            if (u) {
              const y = `${u.conversationId ?? ""}|${u.requestId ?? ""}|${u.model ?? ""}|addition`;
              s.has(y) || s.set(y, {
                conversationId: u.conversationId,
                requestId: u.requestId,
                model: u.model,
                operationType: "addition",
                ranges: []
              }), s.get(y).ranges.push({
                start: u.start,
                end: u.end,
                absoluteStart: u.absoluteStart,
                absoluteEnd: u.absoluteEnd
              });
            }
            u = {
              start: o,
              end: o,
              absoluteStart: g.lineNumber,
              absoluteEnd: g.lineNumber,
              conversationId: f,
              requestId: v,
              model: b
            };
          }
        }
        if (u) {
          const g = `${u.conversationId ?? ""}|${u.requestId ?? ""}|${u.model ?? ""}|addition`;
          s.has(g) || s.set(g, {
            conversationId: u.conversationId,
            requestId: u.requestId,
            model: u.model,
            operationType: "addition",
            ranges: []
          }), s.get(g).ranges.push({
            start: u.start,
            end: u.end,
            absoluteStart: u.absoluteStart,
            absoluteEnd: u.absoluteEnd
          });
        }
        const p = [...Array.from(r.values()).flatMap(g => g.deletions)].sort((g, f) => g.lineNumber - f.lineNumber);
        u = null;
        for (const g of p) {
          a += 1;
          const f = g.conversationId ?? void 0,
            v = g.requestId ?? void 0,
            b = g.model ?? void 0;
          if (u && u.absoluteEnd + 1 === g.lineNumber && u.conversationId === f && u.requestId === v && u.model === b) u.end = a, u.absoluteEnd = g.lineNumber;else {
            if (u) {
              const y = `${u.conversationId ?? ""}|${u.requestId ?? ""}|${u.model ?? ""}|deletion`;
              s.has(y) || s.set(y, {
                conversationId: u.conversationId,
                requestId: u.requestId,
                model: u.model,
                operationType: "deletion",
                ranges: []
              }), s.get(y).ranges.push({
                start: u.start,
                end: u.end,
                absoluteStart: u.absoluteStart,
                absoluteEnd: u.absoluteEnd
              });
            }
            u = {
              start: a,
              end: a,
              absoluteStart: g.lineNumber,
              absoluteEnd: g.lineNumber,
              conversationId: f,
              requestId: v,
              model: b
            };
          }
        }
        if (u) {
          const g = `${u.conversationId ?? ""}|${u.requestId ?? ""}|${u.model ?? ""}|deletion`;
          s.has(g) || s.set(g, {
            conversationId: u.conversationId,
            requestId: u.requestId,
            model: u.model,
            operationType: "deletion",
            ranges: []
          }), s.get(g).ranges.push({
            start: u.start,
            end: u.end,
            absoluteStart: u.absoluteStart,
            absoluteEnd: u.absoluteEnd
          });
        }
        if (s.size > 0) {
          const g = [];
          for (const f of s.values()) {
            const v = {
              operationType: f.operationType,
              ranges: f.ranges.map(b => new aso({
                start: b.start,
                end: b.end,
                absoluteStart: b.absoluteStart,
                absoluteEnd: b.absoluteEnd
              }))
            };
            f.conversationId !== void 0 && f.conversationId !== null && (v.conversationId = f.conversationId), f.requestId !== void 0 && f.requestId !== null && (v.requestId = f.requestId), f.model !== void 0 && f.model !== null && (v.model = f.model), g.push(new cso(v));
          }
          t.push(new rVi({
            filePath: i,
            groups: g
          }));
        }
      }
      return t;
    }
    async reportCommitAiAnalytics(e, t, n, i, r) {
      const s = await this.collectGitInfo(r),
        {
          tabLinesAdded: o,
          tabLinesDeleted: a,
          composerLinesAdded: c,
          composerLinesDeleted: l,
          humanLinesAdded: u,
          humanLinesDeleted: h,
          blankLinesAdded: p,
          blankLinesDeleted: g,
          linesAdded: f,
          linesDeleted: v,
          changeIds: b,
          aiLineRanges: y
        } = t,
        w = Math.max(f - (p ?? 0), o + c),
        E = Math.max(v - (g ?? 0), a + l);
      await (await this.aiService.aiClient()).reportCommitAiAnalytics({
        commitHash: e,
        commitSource: "ide",
        totalLinesAdded: w,
        totalLinesDeleted: E,
        tabLinesAdded: o,
        tabLinesDeleted: a,
        composerLinesAdded: c,
        composerLinesDeleted: l,
        nonAiLinesAdded: u,
        nonAiLinesDeleted: h,
        changeIds: b,
        commitTs: aGS(i),
        ...(this.allowMetadataCollection() && {
          rangeAnnotations: !this.assumeAllCommitsAi && y ? this.convertAiLineRangesToProto(y) : void 0,
          branchName: s.branchName,
          isPrimaryBranch: s.isPrimaryBranch,
          repoName: s.repoName,
          message: n
        })
      });
    }
    async collectGitInfo(e) {
      const t = e ?? this.workspaceContextService.getWorkspace().folders[0]?.uri.fsPath;
      if (!t) return {
        branchName: void 0,
        repoName: void 0,
        primaryBranch: void 0,
        isPrimaryBranch: void 0
      };
      const n = this.gitInfoCache.get(t);
      if (n && n.expiry > Date.now()) {
        const r = await n.info,
          s = await this.gitContextService.getCurrentBranch({
            cwd: t
          }).catch(() => r.branchName),
          o = Pl(s) && Pl(r.primaryBranch) ? s === r.primaryBranch : void 0;
        return {
          ...r,
          branchName: s,
          isPrimaryBranch: o
        };
      }
      const i = this.computeGitInfo(t);
      return this.gitInfoCache.set(t, {
        info: i,
        expiry: Date.now() + cGS
      }), i.then(r => {
        !Pl(r.primaryBranch) && this.gitInfoCache.get(t)?.info === i && this.gitInfoCache.delete(t);
      }, () => {
        this.gitInfoCache.get(t)?.info === i && this.gitInfoCache.delete(t);
      }), i;
    }
    async computeGitInfo(e) {
      const t = {
          branchName: void 0,
          repoName: void 0,
          primaryBranch: void 0,
          isPrimaryBranch: void 0
        },
        n = await this.gitOperationsService.getRepoInfo(e).catch(() => t),
        i = n.branchName ?? (await this.gitContextService.getCurrentBranch({
          cwd: e
        }).catch(() => {})),
        r = n.repoName ? void 0 : await this.gitContextService.getGitUpstreamURL(e).catch(() => {}),
        s = n.repoName ?? fcr(r),
        o = n.primaryBranch ?? (await this.gitContextService.getDefaultBranch({
          cwd: e,
          withoutOrigin: !0
        }).catch(() => {})),
        a = n.isPrimaryBranch ?? (Pl(i) && Pl(o) ? i === o : void 0);
      return (!Pl(i) || !Pl(s) || !Pl(o) || !Pl(a)) && this.analyticsService.trackEvent("ai_code_tracking_git_info_missing", {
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
    async scoreCommit(e, t) {
      return this.score(e, t);
    }
    async score(e, {
      force: t = !1,
      report: n = !0,
      repoRoot: i
    } = {}) {
      const {
        branchName: r,
        isPrimaryBranch: s,
        repoName: o
      } = await this.collectGitInfo(i);
      if (!t && (this.assumeAllCommitsAi || !s) && (await this.isCommitScored(e, r ?? ""))) return fKn;
      const a = await this.shouldScoreCommit(e, s, i);
      if ((!t || this.assumeAllCommitsAi) && !a.shouldScore) return fKn;
      const c = await this.gitContextService.getFullCommit(e, i);
      if (!c) throw new Error("Commit not found");
      if (c.diffOmitted) return fKn;
      const l = c.date ? new Date(c.date).getTime() + 1e3 : void 0,
        u = c.diff,
        h = this.assumeAllCommitsAi ? [] : [...new Set(u.flatMap(K => [K.from, K.to].filter(Q => !!Q && Q !== "/dev/null").map(Q => Q.replace(/\\/g, "/"))))],
        p = h.length > 0 ? new Set(await this.gitOperationsService.getAiDeletedFiles(h, l)) : new Set();
      if (!t && c.message?.startsWith("Revert ")) return fKn;
      if (!this.assumeAllCommitsAi && r?.startsWith("cursor/")) try {
        const K = t$_(u);
        K.length > 0 && (await this.gitOperationsService.storePreGeneratedHashes(K));
      } catch (K) {
        console.error("[AiCodeTracking] Error generating hashes for cursor/ branch commit:", K);
      }
      const g = {
          normalizeLines: !0,
          gitOperations: this.gitOperationsService,
          repoRoot: i,
          commitHash: e,
          commitTimestamp: l,
          isAiDeletedFile: K => p.has(K),
          attributeUnattributedToSingleAISource: !0
        },
        f = this.assumeAllCommitsAi ? yZh(u) : await kZh(u, g);
      if (!f) return fKn;
      const {
          tabLinesAdded: v,
          tabLinesDeleted: b,
          composerLinesAdded: y,
          composerLinesDeleted: w,
          humanLinesAdded: E,
          humanLinesDeleted: x,
          blankLinesAdded: A,
          blankLinesDeleted: M,
          unattributedFullDeletionLines: D = 0,
          unattributedFullDeletionBlankLines: L = 0
        } = f,
        O = f.linesAdded,
        F = Math.max(0, f.linesDeleted - D),
        H = O + F,
        B = v + b + y + w,
        G = this.assumeAllCommitsAi ? f.aiPercentage : H > 0 ? (B / H * 100).toFixed(2) : "0.00",
        j = E + x,
        q = M - L,
        z = A + q,
        Y = H - z,
        Z = Y > 0 ? ((Y - j) / Y * 100).toFixed(2) : "0.00";
      if (this._onDidScoreCommit.fire({
        commitHash: e,
        commitMessage: c.message,
        commitDate: c.date,
        repoName: o,
        branchName: r,
        ...f,
        linesAdded: O,
        linesDeleted: F,
        aiPercentage: Z
      }), n) {
        const K = {
          ...f,
          linesAdded: O,
          linesDeleted: F
        };
        await this.reportCommitAiAnalytics(e, K, c.message, c.date, i);
      }
      t || (await this.markCommitAsScored(e, r ?? "", {
        linesAdded: f.linesAdded,
        linesDeleted: f.linesDeleted,
        tabLinesAdded: v,
        tabLinesDeleted: b,
        composerLinesAdded: y,
        composerLinesDeleted: w,
        humanLinesAdded: E,
        humanLinesDeleted: x,
        blankLinesAdded: A,
        blankLinesDeleted: M,
        commitMessage: c.message,
        commitDate: c.date,
        v1AiPercentage: G,
        v2AiPercentage: Z
      }));
      const X = this.extractConversationIdsFromAiLineRanges(f.aiLineRanges);
      return X.length > 0 && (await this.conversationClassificationService.classifyConversationsByIds(X)), {
        ...f,
        linesAdded: O,
        linesDeleted: F,
        aiPercentage: Z
      };
    }
    extractConversationIdsFromAiLineRanges(e) {
      if (!e) return [];
      const t = new Set();
      for (const n of e.values()) for (const [i, r] of n.entries()) if (i === "composer") {
        for (const s of r.additions) s.conversationId && t.add(s.conversationId);
        for (const s of r.deletions) s.conversationId && t.add(s.conversationId);
      }
      return [...t];
    }
    async scoreCommitWithDetails(e, t) {
      const {
        branchName: n,
        isPrimaryBranch: i
      } = await this.collectGitInfo(t?.repoRoot);
      if (!t?.force && (this.assumeAllCommitsAi || !i) && (await this.isCommitScored(e, n ?? ""))) return {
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
      const r = await this.shouldScoreCommit(e, i, t?.repoRoot);
      if ((!t?.force || this.assumeAllCommitsAi) && !r.shouldScore) return {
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
      const s = await this.gitContextService.getFullCommit(e, t?.repoRoot);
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
        c = this.assumeAllCommitsAi ? [] : [...new Set(a.flatMap(f => [f.from, f.to].filter(v => !!v && v !== "/dev/null").map(v => v.replace(/\\/g, "/"))))],
        l = c.length > 0 ? new Set(await this.gitOperationsService.getAiDeletedFiles(c, o)) : new Set(),
        u = {
          normalizeLines: !0,
          gitOperations: this.gitOperationsService,
          repoRoot: t?.repoRoot,
          commitHash: e,
          commitTimestamp: o,
          isAiDeletedFile: f => l.has(f),
          attributeUnattributedToSingleAISource: !0
        },
        h = this.assumeAllCommitsAi ? yZh(a) : await kZh(a, u);
      if (!h) return {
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
      const p = h.files.map(f => ({
          filePath: f.filePath,
          tabLinesAdded: f.tabLinesAdded,
          tabLinesDeleted: f.tabLinesDeleted,
          composerLinesAdded: f.composerLinesAdded,
          composerLinesDeleted: f.composerLinesDeleted,
          humanLinesAdded: f.humanLinesAdded,
          humanLinesDeleted: f.humanLinesDeleted,
          linesAdded: f.linesAdded,
          linesDeleted: f.linesDeleted,
          hashes: f.hashes.map(v => ({
            hash: v.hash,
            metadata: {
              source: v.metadata.source === "tab" ? a4.TAB : a4.COMPOSER,
              fileExtension: v.metadata.fileExtension,
              fileName: v.metadata.fileName,
              requestId: v.metadata.requestId,
              conversationId: v.metadata.conversationId,
              timestamp: v.metadata.timestamp,
              model: v.metadata.model
            },
            operationType: v.operationType === "addition" ? "addition" : "deletion"
          })),
          aiLineRanges: Object.fromEntries(Array.from(f.aiLineRanges.entries()).map(([v, b]) => [v === "tab" ? "tab" : "composer", {
            additions: b.additions,
            deletions: b.deletions
          }]))
        })),
        g = {};
      for (const [f, v] of h.aiLineRanges.entries()) g[f] = Object.fromEntries(Array.from(v.entries()).map(([b, y]) => [b === "tab" ? "tab" : "composer", {
        additions: y.additions,
        deletions: y.deletions
      }]));
      return {
        tabLinesAdded: h.tabLinesAdded,
        tabLinesDeleted: h.tabLinesDeleted,
        composerLinesAdded: h.composerLinesAdded,
        composerLinesDeleted: h.composerLinesDeleted,
        humanLinesAdded: h.humanLinesAdded,
        humanLinesDeleted: h.humanLinesDeleted,
        linesAdded: h.linesAdded,
        linesDeleted: h.linesDeleted,
        changeIds: h.changeIds,
        files: p,
        aiLineRanges: g
      };
    }
    registerCodeAnalyticsListener(e) {
      return this.codeAnalyticsListener = e, {
        dispose: () => {
          this.codeAnalyticsListener = void 0;
        }
      };
    }
    acceptedSuggestion(e) {
      this.codeAnalyticsListener?.acceptedSuggestion?.(e);
    }
    generatedSuggestion(e) {
      this.codeAnalyticsListener?.generatedSuggestion?.(e);
    }
    async recordAiDeletedFile(e, t) {
      const n = await this.gitUtils.gitFileName(e);
      await this.gitOperationsService.recordAiDeletedFile(n, {
        composerId: t?.composerId,
        model: t?.model
      });
    }
  };
m_a = re([C(0, ZC), C(1, Gk), C(2, ju), C(3, Xs), C(4, ei), C(5, zr), C(6, tm), C(7, XNe), C(8, Mi), C(9, u4n), C(10, HWi), C(11, Yo)], m_a), un($Wi, m_a, 1), I(), Ct(), we(), hm(), Mn(), nt(), ea(), Ks();
function Wkm() {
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
function vGS() {
  return {
    _serviceBrand: void 0,
    onDidScoreCommit: It.None,
    async storeGeneratedContent() {},
    registerCodeAnalyticsListener() {
      return {
        dispose: () => {}
      };
    },
    acceptedSuggestion() {},
    generatedSuggestion() {},
    async scoreCommit() {
      return Wkm();
    },
    async scoreCommitWithDetails() {
      return {
        ...Wkm(),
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
var g_a = class extends Ee {
  constructor(e, t) {
    if (super(), this.experimentService = e, this._onDidScoreCommit = this._register(new be()), this.onDidScoreCommit = this._onDidScoreCommit.event, Dc.localMode) {
      this._assumeAllCommitsAi = !1, this._delegate = vGS();
      return;
    }
    this._assumeAllCommitsAi = this.experimentService.checkFeatureGate("ai_code_tracking_assume_all_commits_ai", {
      disableExposureLog: !1
    }), this._delegate = t.invokeFunction(n => n.get($Wi)), this._register(this._delegate.onDidScoreCommit(n => this._onDidScoreCommit.fire(n)));
  }
  storeGeneratedContent(...e) {
    return this._assumeAllCommitsAi ? Promise.resolve() : this._delegate.storeGeneratedContent(...e);
  }
  registerCodeAnalyticsListener(e) {
    return this._codeAnalyticsListener = e, {
      dispose: () => {
        this._codeAnalyticsListener = void 0;
      }
    };
  }
  acceptedSuggestion(e) {
    Dc.localMode || this._codeAnalyticsListener?.acceptedSuggestion?.(e);
  }
  generatedSuggestion(e) {
    Dc.localMode || this._codeAnalyticsListener?.generatedSuggestion?.(e);
  }
  scoreCommit(...e) {
    return this._delegate.scoreCommit(...e);
  }
  scoreCommitWithDetails(...e) {
    return this._delegate.scoreCommitWithDetails(...e);
  }
  checkAndScoreCommitIfNeeded(...e) {
    return this._delegate.checkAndScoreCommitIfNeeded(...e);
  }
  recordAiDeletedFile(...e) {
    return this._assumeAllCommitsAi ? Promise.resolve() : this._delegate.recordAiDeletedFile(...e);
  }
};
g_a = re([C(0, zr), C(1, wt)], g_a), un(Soe, g_a, 0), ycr(), I(), brt(), we(), ga(), TD(), bTt(), hm(), Mn(), jr(), di(), ea(), Ks(), Dg();
var _GS = class {
    constructor(e, t, n, i, r, s) {
      this.textFileService = e, this.editorWorkerService = t, this.gitOperationsService = n, this.workspaceContextService = i, this.gitUtils = r, this.environmentService = s, this.ordinal = -1;
    }
    async participate(e, t, n, i) {
      if (!e.textEditorModel || e.resource.scheme !== "file" || !this.workspaceContextService.getWorkspaceFolder(e.resource)) return;
      const r = e.textEditorModel.getValue();
      let s;
      try {
        s = (await this.textFileService.read(e.resource)).value;
      } catch {
        s = "";
      }
      if (s !== r && !(r.length > gKn || s.length > gKn)) try {
        const o = e.resource.fsPath,
          a = await this.gitUtils.gitFileName(o),
          c = fD(o).slice(1) || "txt",
          l = s.split(`
`),
          u = r.split(`
`),
          {
            changes: h
          } = await this.editorWorkerService.computeLinesDiff(l, u, {
            ignoreTrimWhitespace: !1,
            computeMoves: !1,
            maxComputationTimeMs: 500
          });
        if (h.length === 0) return;
        const p = h.map(({
            original: x,
            modified: A
          }) => ({
            original: {
              startLineNumber: x.startLineNumber,
              endLineNumberExclusive: x.endLineNumberExclusive
            },
            modified: {
              startLineNumber: A.startLineNumber,
              endLineNumberExclusive: A.endLineNumberExclusive
            }
          })),
          g = {
            source: "human",
            fileExtension: c,
            fileName: a,
            timestamp: Date.now()
          },
          v = vZh(a, l, u, p, g, {
            normalizeLines: !0
          }).map(x => x.hash),
          b = v.length > 0 ? await this.gitOperationsService.getAiCodeHashes(v) : {},
          y = new Set(v.filter(x => {
            const A = b[x];
            return A && A.source !== "human";
          })),
          w = p.filter(x => !vZh(a, l, u, [x], g, {
            normalizeLines: !0
          }).map(L => L.hash).some(L => y.has(L)));
        if (w.length === 0) {
          console.log("[HumanEditTracker] No human edit changes found");
          return;
        }
        const E = {
          source: "human",
          fileExtension: c,
          fileName: a,
          timestamp: Date.now()
        };
        if (await this.gitOperationsService.storeAiCodeHashes(a, l, u, w, E), !this.environmentService.isBuilt) {
          const x = [];
          for (const A of w) {
            for (let M = A.original.startLineNumber; M < A.original.endLineNumberExclusive; M++) x.push(`- ${l[M - 1] ?? ""}`);
            for (let M = A.modified.startLineNumber; M < A.modified.endLineNumberExclusive; M++) x.push(`+ ${u[M - 1] ?? ""}`);
          }
          console.log("[HumanEditTracker] Stored human edit hashes", {
            gitFile: a,
            diff: x.join(`
`)
          });
        }
      } catch (o) {
        console.error("[HumanEditTracker] Error storing human edit hashes:", o);
      }
    }
  },
  f_a = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.editorWorkerService = e, this.gitOperationsService = t, this.workspaceContextService = n, this.experimentService = i, this.textFileService = r, this.environmentService = s, this.beforeSnapshots = new Map(), this.humanDirtyFiles = new Set();
      const o = this.experimentService.checkFeatureGate("ai_code_tracking_assume_all_commits_ai", {
        disableExposureLog: !0
      });
      this.enabled = !Dc.localMode && !o, this.gitUtils = new Hkm(this.workspaceContextService, this.gitOperationsService), this.enabled && this._register(this.textFileService.files.addSaveParticipant(new _GS(this.textFileService, this.editorWorkerService, this.gitOperationsService, this.workspaceContextService, this.gitUtils, this.environmentService)));
    }
    notifyAiEditCompleted(e) {
      this.humanDirtyFiles.delete(e), this.beforeSnapshots.delete(e);
    }
    dispose() {
      super.dispose(), this.beforeSnapshots.clear(), this.humanDirtyFiles.clear();
    }
  };
f_a = re([C(0, ZC), C(1, XNe), C(2, ei), C(3, zr), C(4, tm), C(5, nr)], f_a), un(HWi, f_a, 0), I(), I(), we(), lL(), zP(), aBn(), Nu(), iT(), jl(), di(), Qt(), jar(), Wi(), Ir(), B0(), rg(), Su(), K6n(), rae(), qTh(), W_(), RA(), hi(), nt(), Ct(), rl(), H2(), $i(), Qhe(), Gl(), O0(), LTe(), Sn(), Fo(), Ui(), vae(), tf(), Kg(), Mn(), Ul(), Il();