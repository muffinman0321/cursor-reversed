async getPullRequestDiscussions(e, t) {
      const n = e.trim();
      if (!n) return;
      const r = await tO(await this._prDiscussionsClient(), "bg-composer").getPullRequestDiscussions(new Oho({
        prUrl: n,
        skipCache: t?.skipCache ?? !1
      }), {
        signal: t?.signal
      });
      return {
        threads: r.threads.map(s => this._mapPullRequestReviewThread(s)),
        topLevelComments: r.topLevelComments.map(s => ({
          id: s.id,
          authorLogin: s.authorLogin,
          avatarUrl: s.avatarUrl,
          body: s.body,
          createdAt: s.createdAt,
          bodyHtml: s.bodyHtml,
          authorName: s.authorName
        }))
      };
    }
    async replyToReviewThread(e) {
      const t = e.prUrl.trim(),
        n = e.threadId.trim(),
        i = e.body.trim();
      if (!t || !n || !i) return;
      const s = await tO(await this._prDiscussionsClient(), "bg-composer").replyToReviewThread(new Fho({
        prUrl: t,
        threadId: n,
        body: i
      }));
      return s.thread ? this._mapPullRequestReviewThread(s.thread) : void 0;
    }
    async resolveReviewThread(e) {
      const t = e.prUrl.trim(),
        n = e.threadId.trim();
      return !t || !n ? !1 : (await tO(await this._prDiscussionsClient(), "bg-composer").resolveReviewThread(new Bho({
        prUrl: t,
        threadId: n
      }))).success;
    }
    async unresolveReviewThread(e) {
      const t = e.prUrl.trim(),
        n = e.threadId.trim();
      return !t || !n ? !1 : (await tO(await this._prDiscussionsClient(), "bg-composer").unresolveReviewThread(new Uho({
        prUrl: t,
        threadId: n
      }))).success;
    }
    async deletePullRequestComment(e) {
      const t = e.prUrl.trim(),
        n = e.commentId.trim();
      return !t || !n ? !1 : (await tO(await this._prDiscussionsClient(), "bg-composer").deletePullRequestReviewComment(new $ho({
        prUrl: t,
        commentId: n,
        commentKind: e.commentKind
      }))).success;
    }
    _mapPullRequestReviewThread(e) {
      return {
        id: e.id,
        path: e.path,
        line: e.line,
        startLine: e.startLine,
        originalLine: e.originalLine,
        originalStartLine: e.originalStartLine,
        diffSide: e.diffSide,
        isResolved: e.isResolved,
        isOutdated: e.isOutdated,
        pullRequestReviewId: e.pullRequestReviewId,
        comments: e.comments.map(t => ({
          id: t.id,
          authorLogin: t.authorLogin,
          avatarUrl: t.avatarUrl,
          body: t.body,
          createdAt: t.createdAt,
          bodyHtml: t.bodyHtml,
          diffHunk: t.diffHunk,
          authorName: t.authorName
        }))
      };
    }
    async getPullRequestCommits(e, t) {
      const n = e.trim();
      if (!n) return;
      const i = tO(await this.scmBackendClient.get(), "scm"),
        r = await this._runScmCall("getSCMPullRequestCommits", "pr_tab_init", n, s => i.getSCMPullRequestCommits({
          prUrl: n,
          ...(t?.afterCursor ? {
            afterCursor: t.afterCursor
          } : {}),
          skipCache: t?.skipCache ?? !1
        }, s));
      return {
        commits: r.commits.map(s => ({
          sha: s.sha,
          message: s.message,
          committedDate: s.committedDate,
          additions: s.additions,
          deletions: s.deletions,
          changedFiles: s.changedFiles,
          author: s.author ? {
            name: s.author.name,
            email: s.author.email,
            avatarUrl: s.author.avatarUrl
          } : void 0,
          committer: s.committer ? {
            name: s.committer.name,
            email: s.committer.email,
            avatarUrl: s.committer.avatarUrl
          } : void 0,
          authors: s.authors.map(o => ({
            name: o.name,
            email: o.email,
            avatarUrl: o.avatarUrl
          }))
        })),
        hasNextPage: r.hasNextPage,
        endCursor: r.endCursor
      };
    }
    async fetchPullRequestCheckLogExcerptOnce(e, t, n) {
      const i = e.trim();
      if (!i) return;
      const r = t.provider?.trim(),
        s = t.providerCheckId?.trim();
      if (!r || !s) return;
      const o = n?.maxBytes;
      let a;
      try {
        const c = tO(await this.scmBackendClient.get(), "scm");
        a = await this._runScmCall("getPullRequestCheckLogExcerpt", "pr_diff_view", i, l => c.getPullRequestCheckLogExcerpt({
          prUrl: i,
          provider: r,
          providerCheckId: s,
          ...(o !== void 0 ? {
            maxBytes: o
          } : {})
        }, l));
      } catch {
        return;
      }
      return this._mapCheckLogExcerptResponse(a);
    }
    _mapCheckLogExcerptResponse(e) {
      const t = (() => {
        switch (e.status) {
          case V8e.OK:
            return "ok";
          case V8e.NOT_SUPPORTED:
            return "not_supported";
          case V8e.NOT_FOUND:
            return "not_found";
          case V8e.INSUFFICIENT_PERMISSIONS:
            return "insufficient_permissions";
          case V8e.AUTH_REQUIRED:
            return "auth_required";
          case V8e.ERROR:
            return "error";
          case V8e.UNSPECIFIED:
            return;
          default:
            return e.status;
        }
      })();
      if (t === void 0) return;
      let n = 0;
      try {
        const i = Number(e.totalBytes);
        Number.isFinite(i) && (n = i);
      } catch {
        n = 0;
      }
      return {
        kind: t,
        excerpt: e.excerpt,
        totalBytes: n,
        truncated: e.truncated,
        message: e.message
      };
    }
    async isGhCliAvailable() {
      this.ghCliAvailabilityPromise === void 0 && (this.ghCliAvailabilityPromise = this._probeGhCli());
      const e = await this.ghCliAvailabilityPromise;
      return e || (this.ghCliAvailabilityPromise = void 0), e;
    }
    async _probeGhCli() {
      try {
        return await this.agentExecProviderService.waitForProviderRegistration(), (await this.agentExecProviderService.spawn("gh --version", {})).code === 0;
      } catch {
        return !1;
      }
    }
    getRerunFailureMessage(e, t) {
      return this.rerunFailures.getFailureMessage(e, t);
    }
    getRerunFailures(e) {
      return this.rerunFailures.getFailures(e);
    }
    clearRerunFailure(e, t) {
      this.rerunFailures.clear(e, t);
    }
    _failRerun(e, t, n) {
      throw this.rerunFailures.record(e, t, n), new Error(n);
    }
    async _fetchGhRerunFailureDiagnostics(e) {
      const {
          hostname: t,
          owner: n,
          repo: i,
          jobId: r
        } = e,
        s = xzn("gh api", ["--hostname", t, `repos/${n}/${i}/actions/jobs/${r}`]);
      if (s !== void 0) try {
        const o = await this.agentExecProviderService.spawn(s, {});
        if (o.code !== 0) return;
        const a = Qrk(o.stdout);
        return a === void 0 ? void 0 : Jrk(a);
      } catch {
        return;
      }
    }
    async rerunPullRequestCheck(e) {
      const t = e.prUrl.trim();
      if (!t) return;
      const n = Ozi(t);
      if (!n) throw new Error("Could not parse pull request URL.");
      const {
          hostname: i,
          owner: r,
          repo: s
        } = n,
        o = e.check,
        a = Xrk(o);
      if (!a) throw new Error("This check was not identified as a rerunnable GitHub Actions job.");
      const c = xzn("gh run rerun", ["--job", a.jobId, "--repo", `${i}/${r}/${s}`]);
      c === void 0 && this._failRerun(t, o, "Could not execute GitHub CLI: the repository cannot be passed to the shell safely.");
      let l;
      try {
        l = await this.agentExecProviderService.spawn(c, {});
      } catch (u) {
        const h = u instanceof Error ? u.message : String(u);
        this._failRerun(t, o, `Could not execute GitHub CLI: ${h}`);
      }
      if (l.code !== 0) {
        const u = Zrk(l),
          h = await this._fetchGhRerunFailureDiagnostics({
            hostname: i,
            owner: r,
            repo: s,
            jobId: a.jobId
          });
        this._failRerun(t, o, esk(u, h, o.detailsUrl));
      }
      this.clearRerunFailure(t, o);
    }
    async _fetchBranchComparison(e) {
      const t = e.branchName.trim();
      if (!t) return;
      const n = tO(await this.scmBackendClient.get(), "scm"),
        i = await this._runScmCall("getBranchComparison", "pr_branch_poll", `${e.repoUrl}#${e.branchName}`, o => n.getBranchComparison({
          repoUrl: e.repoUrl,
          branchName: t,
          baseBranch: e.baseBranch?.trim() || void 0
        }, o)),
        r = i.baseBranch?.trim() || "";
      if (!r || r === t) return;
      const s = (i.files ?? []).map(o => ({
        filename: o.filename,
        previousFilename: o.previousFilename ?? void 0,
        status: this._mapScmDiffFileStatus(o.status),
        originalContents: o.originalContents ?? void 0,
        modifiedContents: o.modifiedContents ?? void 0,
        patch: o.patch ?? void 0,
        isGenerated: o.isGenerated ?? void 0
      }));
      return {
        baseBranch: r,
        files: s,
        baseSha: i.baseSha ?? r,
        headSha: i.headSha ?? t
      };
    }
    _maybeThrowDevSimulatedScmRateLimitError(e) {
      if (!cMt._DEV_RATE_LIMIT_SIMULATED_READ_OPERATIONS.has(e)) return;
      const t = ph(this.storageService, "glassDevSimulatePrScmRateLimitPct");
      t <= 0 || Math.random() * 100 >= t || t4S(e);
    }
    _fetchPullRequestFiles(e, t = !1) {
      const n = this.inFlightFilesFetchByPrUrl.get(e);
      if (!t && n !== void 0) return n;
      const i = this._fetchPullRequestFilesFromBackend(e);
      this.inFlightFilesFetchByPrUrl.set(e, i);
      const r = () => {
        this.inFlightFilesFetchByPrUrl.get(e) === i && this.inFlightFilesFetchByPrUrl.delete(e);
      };
      return i.then(r, r), i;
    }
    async _fetchPullRequestFilesFromBackend(e) {
      const t = tO(await this.scmBackendClient.get(), "scm"),
        n = await s4S(() => this._runScmCall("getPullRequestDiff", "pr_diff_view", e, i => t.getPullRequestDiff({
          prUrl: e
        }, i)));
      if (n) return {
        files: (n.files ?? []).map(i => ({
          filename: i.filename,
          previousFilename: i.previousFilename ?? void 0,
          status: this._mapScmDiffFileStatus(i.status),
          originalContents: i.originalContents ?? void 0,
          modifiedContents: i.modifiedContents ?? void 0,
          patch: i.patch ?? void 0,
          isGenerated: i.isGenerated ?? void 0
        })),
        baseSha: n.baseSha ?? "",
        headSha: n.headSha ?? ""
      };
    }
    _mapScmPullRequestState(e, t) {
      return t || e === _Ct.SCM_PULL_REQUEST_STATE_MERGED ? "merged" : e === _Ct.SCM_PULL_REQUEST_STATE_OPEN ? "open" : e === _Ct.SCM_PULL_REQUEST_STATE_CLOSED ? "closed" : "unknown";
    }
    _mapScmMergeability(e) {
      return e === Aqi.SCM_MERGEABILITY_MERGEABLE ? "MERGEABLE" : e === Aqi.SCM_MERGEABILITY_CONFLICTING ? "CONFLICTING" : "UNKNOWN";
    }
    _mapScmCiStatus(e, t) {
      return e === LOn.SCM_CI_STATUS_SUCCESS ? "success" : e === LOn.SCM_CI_STATUS_FAILURE ? t ? "action_required" : "failure" : e === LOn.SCM_CI_STATUS_PENDING ? "pending" : "unknown";
    }
    _mapScmDiffFileStatus(e) {
      return e === wjt.SCM_PULL_REQUEST_DIFF_FILE_STATUS_ADDED ? "added" : e === wjt.SCM_PULL_REQUEST_DIFF_FILE_STATUS_DELETED ? "deleted" : e === wjt.SCM_PULL_REQUEST_DIFF_FILE_STATUS_RENAMED ? "renamed" : (e === wjt.SCM_PULL_REQUEST_DIFF_FILE_STATUS_MODIFIED, "modified");
    }
    _toScmMergeMethod(e) {
      switch (e) {
        case void 0:
          return Ott.SCM_MERGE_METHOD_UNSPECIFIED;
        case "merge":
          return Ott.SCM_MERGE_METHOD_MERGE;
        case "squash":
          return Ott.SCM_MERGE_METHOD_SQUASH;
        case "rebase":
          return Ott.SCM_MERGE_METHOD_REBASE;
        default:
          {
            const t = e;
            throw new Error(`Unsupported merge method: ${t}`);
          }
      }
    }
    async _refreshMetadataReactiveValue(e, t) {
      try {
        const n = await this._fetchPullRequestMetadata(e, t);
        if (n && this._isStaleMetadata(e, n)) {
          this._applyMetadataReactiveValue(e, this.latestAppliedMetadataByPrUrl.get(e));
          return;
        }
        if (n !== void 0) {
          const i = this._stabilizeMetadataFields(e, n, !0);
          try {
            i !== void 0 && this.pullRequestCacheService.savePullRequestMetadata(e, i);
          } catch {}
        } else {
          const i = this.latestAppliedMetadataByPrUrl.get(e);
          if (i) {
            this._applyMetadataReactiveValue(e, i);
            return;
          }
          return;
        }
        this._applyMetadataReactiveValue(e, n);
      } catch (n) {
        if (this._applyStaleMetadataAfterScmRateLimit(e, n)) return;
        throw n;
      }
    }
    _applyMetadataReactiveValue(e, t) {
      if (t === void 0 && (t = this.latestAppliedMetadataByPrUrl.get(e)), t && this._isStaleMetadata(e, t)) return;
      const n = this.latestAppliedMetadataByPrUrl.get(e);
      t = this._stabilizeMetadataFields(e, t), t && (this.latestAppliedMetadataByPrUrl.set(e, t), t !== n && this._onDidApplyPullRequestMetadata.fire({
        prUrl: e,
        metadata: t
      }));
      const i = this.metadataReactivesByPrUrl.get(e);
      if (i) for (const r of i) r.set(Ob.resolved(t));
    }
    _applyStaleMetadataAfterScmRateLimit(e, t) {
      return this._isScmMetadataRateLimitedError(t) ? this._applyRateLimitDegradedMetadata(e) !== void 0 : !1;
    }
    _applyRateLimitDegradedMetadata(e) {
      const t = this.latestAppliedMetadataByPrUrl.get(e);
      if (!t) return;
      const n = t.mergeStatusDegradedByRateLimit === !0 ? t : {
        ...t,
        mergeStatusDegradedByRateLimit: !0
      };
      return this._applyMetadataReactiveValue(e, n), n;
    }
    _isScmMetadataRateLimitedError(e) {
      return e instanceof Wo && e.code === ps.ResourceExhausted;
    }
    _isStaleMetadata(e, t) {
      const n = this.latestAppliedMetadataByPrUrl.get(e);
      return n ? this._compareMetadataUpdatedAt(t, n) === "older" : !1;
    }
    _stabilizeMetadataFields(e, t, n = !1) {
      return this._mergeStableReviewMetadataFields(e, this._preserveKnownStatusMetadataFields(e, t, n));
    }
    _preserveKnownStatusMetadataFields(e, t, n) {
      if (!t) return t;
      const i = this.pendingMetadataOverrideByPrUrl.get(e),
        r = this.mergeQueuePinExpiresAtByPrUrl.get(e);
      if (n && i?.isInMergeQueue !== void 0 && r !== void 0 && Date.now() >= r) this._clearPendingMetadataOverride(e);else if (i !== void 0) {
        const c = this._applyMetadataPatch(t, i);
        c === t ? n && this._clearPendingMetadataOverride(e) : t = c;
      }
      const s = this.latestAppliedMetadataByPrUrl.get(e);
      if (!s || this._compareMetadataUpdatedAt(t, s) === "newer") return this.locallyAppliedTitleByPrUrl.delete(e), t;
      const o = {};
      s.isDraft !== t.isDraft && (o.isDraft = s.isDraft, !s.isDraft && t.isDraft && ((t.mergeStateStatus.trim().toUpperCase() !== "DIRTY" || this._isKnownMergeStateStatus(s.mergeStateStatus)) && (o.mergeStateStatus = s.mergeStateStatus), o.viewerCanEnableAutoMerge = s.viewerCanEnableAutoMerge)), Fq(e)?.provider !== "origin" && s.isAutoMergeEnabled !== void 0 && s.isAutoMergeEnabled !== t.isAutoMergeEnabled && (o.isAutoMergeEnabled = s.isAutoMergeEnabled), s.viewerCanEnableAutoMerge !== void 0 && s.viewerCanEnableAutoMerge !== t.viewerCanEnableAutoMerge && (o.viewerCanEnableAutoMerge = s.viewerCanEnableAutoMerge), this._isKnownMergeStateStatus(s.mergeStateStatus) && !this._isKnownMergeStateStatus(t.mergeStateStatus) && (o.mergeStateStatus = s.mergeStateStatus);
      const a = this.locallyAppliedTitleByPrUrl.get(e);
      return a !== void 0 && (t.title === a ? this.locallyAppliedTitleByPrUrl.delete(e) : o.title = a), Object.keys(o).length === 0 ? t : {
        ...t,
        ...o
      };
    }
    _compareMetadataUpdatedAt(e, t) {
      const n = this._parseMetadataUpdatedAt(e),
        i = this._parseMetadataUpdatedAt(t);
      return n === void 0 || i === void 0 ? "unknown" : n < i ? "older" : n > i ? "newer" : "same";
    }
    _parseMetadataUpdatedAt(e) {
      if (!e.updatedAt) return;
      const t = Date.parse(e.updatedAt);
      return Number.isFinite(t) ? t : void 0;
    }
    _isKnownMergeStateStatus(e) {
      const t = e.trim().toUpperCase();
      return t !== "" && t !== "UNKNOWN";
    }
    _mergeStableReviewMetadataFields(e, t) {
      if (!t) return t;
      const n = this.latestAppliedMetadataByPrUrl.get(e);
      return !n || !((n.reviewCount ?? 0) > 0 || (n.reviewers?.length ?? 0) > 0 || (n.requestedReviewers?.length ?? 0) > 0 || n.reviewDecision !== void 0) || (t.reviewCount ?? 0) > 0 || (t.reviewers?.length ?? 0) > 0 || (t.requestedReviewers?.length ?? 0) > 0 || t.reviewDecision !== void 0 ? t : {
        ...t,
        reviewCount: n.reviewCount,
        reviewers: n.reviewers,
        requestedReviewers: n.requestedReviewers,
        reviewDecision: n.reviewDecision
      };
    }
    _createReactiveRequestWithCache(e, t, n, i, r) {
      const s = new zd(Ob.pending());
      let o = !1,
        a = !1,
        c = !1;
      return r?.skipCachedValue || e().then(l => {
        o || c || l === void 0 || (a = !0, i?.setLatest(l), s.set(Ob.resolved(l)));
      }).catch(() => {}), t().then(l => {
        if (c = !0, l !== void 0) {
          try {
            n(l);
          } catch {}
          i?.setLatest(l);
        } else l = i?.getLatest();
        o || (a = !0, s.set(Ob.resolved(l)));
      }).catch(() => {
        c = !0, !(o || a) && (a = !0, s.set(Ob.resolved(i?.getLatest())));
      }), {
        get value() {
          return s.value;
        },
        onChange(l) {
          return s.onChange(l);
        },
        dispose() {
          o = !0;
        }
      };
    }