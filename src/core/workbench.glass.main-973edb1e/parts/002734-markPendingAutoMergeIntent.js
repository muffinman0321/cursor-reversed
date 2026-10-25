markPendingAutoMergeIntent(t, e) {
          const n = t.trim();
          !n || this.latestAppliedMetadataByPrUrl.get(n)?.isAutoMergeEnabled === e || this._applyPendingMetadataOverride(n, {
            isAutoMergeEnabled: e
          });
        }
        _applyPendingMetadataOverride(t, e) {
          this.pendingMetadataOverrideByPrUrl.set(t, e);
          const n = this.latestAppliedMetadataByPrUrl.get(t);
          if (!n) return;
          const i = this._applyMetadataPatch(n, e);
          if (i === n) return;
          this.latestAppliedMetadataByPrUrl.set(t, i);
          try {
            this.pullRequestCacheService.savePullRequestMetadata(t, i);
          } catch {}
          const r = this.metadataReactivesByPrUrl.get(t);
          for (const s of r ?? []) s.set(Mp.resolved(i));
        }
        _clearPendingMetadataOverride(t) {
          this.pendingMetadataOverrideByPrUrl.delete(t), this.mergeQueuePinExpiresAtByPrUrl.delete(t);
        }
        _applyMetadataPatch(t, e) {
          for (const n of Object.keys(e)) if (n !== "mergeQueue" && t[n] !== e[n]) return {
            ...t,
            ...e
          };
          return t;
        }
        _applyPullRequestTitleMetadataOverride(t, e) {
          const n = this.latestAppliedMetadataByPrUrl.get(t);
          if (!n) return;
          const i = n.title === e ? n : {
            ...n,
            title: e
          };
          this.locallyAppliedTitleByPrUrl.set(t, e), this.latestAppliedMetadataByPrUrl.set(t, i);
          try {
            this.pullRequestCacheService.savePullRequestMetadata(t, i);
          } catch {}
          const r = this.metadataReactivesByPrUrl.get(t);
          for (const s of r ?? []) s.set(Mp.resolved(i));
        }
        _isAutoMergeAlreadyEnabledResponse(t) {
          return t?.toLowerCase().includes("auto-merge is already enabled") === !0;
        }
        _isAutoMergeNotEnabledResponse(t) {
          return t?.toLowerCase().includes("auto-merge is not enabled") === !0;
        }
        async getPullRequestChecks(t, e) {
          const n = t.trim();
          if (!n) return;
          const i = s9(await this.scmBackendClient.get(), "scm");
          return (await this._runScmCall("getPullRequestChecks", "pr_status_pill", n, s => i.getPullRequestChecks({
            prUrl: n,
            skipCache: e?.skipCache ?? !1
          }, s))).checkStatus;
        }
        async getPullRequestTimelineEvents(t, e) {
          const n = t.trim();
          if (!n) return;
          const i = s9(await this.scmBackendClient.get(), "scm"),
            r = await this._runScmCall("getSCMPullRequestTimelineEvents", e?.callsite ?? "pr_tab_init", n, s => i.getSCMPullRequestTimelineEvents({
              prUrl: n,
              ...(e?.page !== void 0 ? {
                page: e.page
              } : {}),
              skipCache: e?.skipCache ?? !1
            }, s), e?.signal);
          return {
            events: r.events.map(s => ({
              id: s.id,
              eventType: s.eventType,
              createdAt: s.createdAt,
              actor: s.actor ? {
                login: s.actor.login,
                avatarUrl: s.actor.avatarUrl,
                name: s.actor.name
              } : void 0,
              label: s.label,
              body: s.body
            })),
            hasNextPage: r.hasNextPage,
            nextPage: r.nextPage
          };
        }
        async getPullRequestDiscussions(t, e) {
          const n = t.trim();
          if (!n) return;
          const r = await s9(await this._prDiscussionsClient(), "bg-composer").getPullRequestDiscussions(new nYa({
            prUrl: n,
            skipCache: e?.skipCache ?? !1
          }), {
            signal: e?.signal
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
        async replyToReviewThread(t) {
          const e = t.prUrl.trim(),
            n = t.threadId.trim(),
            i = t.body.trim();
          if (!e || !n || !i) return;
          const s = await s9(await this._prDiscussionsClient(), "bg-composer").replyToReviewThread(new iYa({
            prUrl: e,
            threadId: n,
            body: i
          }));
          return s.thread ? this._mapPullRequestReviewThread(s.thread) : void 0;
        }
        async resolveReviewThread(t) {
          const e = t.prUrl.trim(),
            n = t.threadId.trim();
          return !e || !n ? !1 : (await s9(await this._prDiscussionsClient(), "bg-composer").resolveReviewThread(new rYa({
            prUrl: e,
            threadId: n
          }))).success;
        }
        async unresolveReviewThread(t) {
          const e = t.prUrl.trim(),
            n = t.threadId.trim();
          return !e || !n ? !1 : (await s9(await this._prDiscussionsClient(), "bg-composer").unresolveReviewThread(new sYa({
            prUrl: e,
            threadId: n
          }))).success;
        }
        async deletePullRequestComment(t) {
          const e = t.prUrl.trim(),
            n = t.commentId.trim();
          return !e || !n ? !1 : (await s9(await this._prDiscussionsClient(), "bg-composer").deletePullRequestReviewComment(new oYa({
            prUrl: e,
            commentId: n,
            commentKind: t.commentKind
          }))).success;
        }
        _mapPullRequestReviewThread(t) {
          return {
            id: t.id,
            path: t.path,
            line: t.line,
            startLine: t.startLine,
            originalLine: t.originalLine,
            originalStartLine: t.originalStartLine,
            diffSide: t.diffSide,
            isResolved: t.isResolved,
            isOutdated: t.isOutdated,
            pullRequestReviewId: t.pullRequestReviewId,
            comments: t.comments.map(e => ({
              id: e.id,
              authorLogin: e.authorLogin,
              avatarUrl: e.avatarUrl,
              body: e.body,
              createdAt: e.createdAt,
              bodyHtml: e.bodyHtml,
              diffHunk: e.diffHunk,
              authorName: e.authorName
            }))
          };
        }
        async getPullRequestCommits(t, e) {
          const n = t.trim();
          if (!n) return;
          const i = s9(await this.scmBackendClient.get(), "scm"),
            r = await this._runScmCall("getSCMPullRequestCommits", "pr_tab_init", n, s => i.getSCMPullRequestCommits({
              prUrl: n,
              ...(e?.afterCursor ? {
                afterCursor: e.afterCursor
              } : {}),
              skipCache: e?.skipCache ?? !1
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
        async fetchPullRequestCheckLogExcerptOnce(t, e, n) {
          const i = t.trim();
          if (!i) return;
          const r = e.provider?.trim(),
            s = e.providerCheckId?.trim();
          if (!r || !s) return;
          const o = n?.maxBytes;
          let a;
          try {
            const l = s9(await this.scmBackendClient.get(), "scm");
            a = await this._runScmCall("getPullRequestCheckLogExcerpt", "pr_diff_view", i, c => l.getPullRequestCheckLogExcerpt({
              prUrl: i,
              provider: r,
              providerCheckId: s,
              ...(o !== void 0 ? {
                maxBytes: o
              } : {})
            }, c));
          } catch {
            return;
          }
          return this._mapCheckLogExcerptResponse(a);
        }
        _mapCheckLogExcerptResponse(t) {
          const e = (() => {
            switch (t.status) {
              case jot.OK:
                return "ok";
              case jot.NOT_SUPPORTED:
                return "not_supported";
              case jot.NOT_FOUND:
                return "not_found";
              case jot.INSUFFICIENT_PERMISSIONS:
                return "insufficient_permissions";
              case jot.AUTH_REQUIRED:
                return "auth_required";
              case jot.ERROR:
                return "error";
              case jot.UNSPECIFIED:
                return;
              default:
                return t.status;
            }
          })();
          if (e === void 0) return;
          let n = 0;
          try {
            const i = Number(t.totalBytes);
            Number.isFinite(i) && (n = i);
          } catch {
            n = 0;
          }
          return {
            kind: e,
            excerpt: t.excerpt,
            totalBytes: n,
            truncated: t.truncated,
            message: t.message
          };
        }
        async isGhCliAvailable() {
          this.ghCliAvailabilityPromise === void 0 && (this.ghCliAvailabilityPromise = this._probeGhCli());
          const t = await this.ghCliAvailabilityPromise;
          return t || (this.ghCliAvailabilityPromise = void 0), t;
        }
        async _probeGhCli() {
          try {
            return await this.agentExecProviderService.waitForProviderRegistration(), (await this.agentExecProviderService.spawn("gh --version", {})).code === 0;
          } catch {
            return !1;
          }
        }
        getRerunFailureMessage(t, e) {
          return this.rerunFailures.getFailureMessage(t, e);
        }
        getRerunFailures(t) {
          return this.rerunFailures.getFailures(t);
        }
        clearRerunFailure(t, e) {
          this.rerunFailures.clear(t, e);
        }
        _failRerun(t, e, n) {
          throw this.rerunFailures.record(t, e, n), new Error(n);
        }
        async _fetchGhRerunFailureDiagnostics(t) {
          const {
              hostname: e,
              owner: n,
              repo: i,
              jobId: r
            } = t,
            s = zFi("gh api", ["--hostname", e, `repos/${n}/${i}/actions/jobs/${r}`]);
          if (s !== void 0) try {
            const o = await this.agentExecProviderService.spawn(s, {});
            if (o.code !== 0) return;
            const a = qDw(o.stdout);
            return a === void 0 ? void 0 : zDw(a);
          } catch {
            return;
          }
        }
        async rerunPullRequestCheck(t) {
          const e = t.prUrl.trim();
          if (!e) return;
          const n = $In(e);
          if (!n) throw new Error("Could not parse pull request URL.");
          const {
              hostname: i,
              owner: r,
              repo: s
            } = n,
            o = t.check,
            a = WDw(o);
          if (!a) throw new Error("This check was not identified as a rerunnable GitHub Actions job.");
          const l = zFi("gh run rerun", ["--job", a.jobId, "--repo", `${i}/${r}/${s}`]);
          l === void 0 && this._failRerun(e, o, "Could not execute GitHub CLI: the repository cannot be passed to the shell safely.");
          let c;
          try {
            c = await this.agentExecProviderService.spawn(l, {});
          } catch (u) {
            const d = u instanceof Error ? u.message : String(u);
            this._failRerun(e, o, `Could not execute GitHub CLI: ${d}`);
          }
          if (c.code !== 0) {
            const u = GDw(c),
              d = await this._fetchGhRerunFailureDiagnostics({
                hostname: i,
                owner: r,
                repo: s,
                jobId: a.jobId
              });
            this._failRerun(e, o, VDw(u, d, o.detailsUrl));
          }
          this.clearRerunFailure(e, o);
        }
        async _fetchBranchComparison(t) {
          const e = t.branchName.trim();
          if (!e) return;
          const n = s9(await this.scmBackendClient.get(), "scm"),
            i = await this._runScmCall("getBranchComparison", "pr_branch_poll", `${t.repoUrl}#${t.branchName}`, o => n.getBranchComparison({
              repoUrl: t.repoUrl,
              branchName: e,
              baseBranch: t.baseBranch?.trim() || void 0
            }, o)),
            r = i.baseBranch?.trim() || "";
          if (!r || r === e) return;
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
            headSha: i.headSha ?? e
          };
        }
        _maybeThrowDevSimulatedScmRateLimitError(t) {
          if (!qRt._DEV_RATE_LIMIT_SIMULATED_READ_OPERATIONS.has(t)) return;
          const e = Lh(this.storageService, "glassDevSimulatePrScmRateLimitPct");
          e <= 0 || Math.random() * 100 >= e || $Ew(t);
        }
        _fetchPullRequestFiles(t, e = !1) {
          const n = this.inFlightFilesFetchByPrUrl.get(t);
          if (!e && n !== void 0) return n;
          const i = this._fetchPullRequestFilesFromBackend(t);
          this.inFlightFilesFetchByPrUrl.set(t, i);
          const r = () => {
            this.inFlightFilesFetchByPrUrl.get(t) === i && this.inFlightFilesFetchByPrUrl.delete(t);
          };
          return i.then(r, r), i;
        }
        async _fetchPullRequestFilesFromBackend(t) {
          const e = s9(await this.scmBackendClient.get(), "scm"),
            n = await GEw(() => this._runScmCall("getPullRequestDiff", "pr_diff_view", t, i => e.getPullRequestDiff({
              prUrl: t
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
        _mapScmPullRequestState(t, e) {
          return e || t === Zqt.SCM_PULL_REQUEST_STATE_MERGED ? "merged" : t === Zqt.SCM_PULL_REQUEST_STATE_OPEN ? "open" : t === Zqt.SCM_PULL_REQUEST_STATE_CLOSED ? "closed" : "unknown";
        }
        _mapScmMergeability(t) {
          return t === DJr.SCM_MERGEABILITY_MERGEABLE ? "MERGEABLE" : t === DJr.SCM_MERGEABILITY_CONFLICTING ? "CONFLICTING" : "UNKNOWN";
        }
        _mapScmCiStatus(t, e) {
          return t === Jwi.SCM_CI_STATUS_SUCCESS ? "success" : t === Jwi.SCM_CI_STATUS_FAILURE ? e ? "action_required" : "failure" : t === Jwi.SCM_CI_STATUS_PENDING ? "pending" : "unknown";
        }
        _mapScmDiffFileStatus(t) {
          return t === bIn.SCM_PULL_REQUEST_DIFF_FILE_STATUS_ADDED ? "added" : t === bIn.SCM_PULL_REQUEST_DIFF_FILE_STATUS_DELETED ? "deleted" : t === bIn.SCM_PULL_REQUEST_DIFF_FILE_STATUS_RENAMED ? "renamed" : (t === bIn.SCM_PULL_REQUEST_DIFF_FILE_STATUS_MODIFIED, "modified");
        }
        _toScmMergeMethod(t) {
          switch (t) {
            case void 0:
              return KCt.SCM_MERGE_METHOD_UNSPECIFIED;
            case "merge":
              return KCt.SCM_MERGE_METHOD_MERGE;
            case "squash":
              return KCt.SCM_MERGE_METHOD_SQUASH;
            case "rebase":
              return KCt.SCM_MERGE_METHOD_REBASE;
            default:
              {
                const e = t;
                throw new Error(`Unsupported merge method: ${e}`);
              }
          }
        }
        async _refreshMetadataReactiveValue(t, e) {
          try {
            const n = await this._fetchPullRequestMetadata(t, e);
            if (n && this._isStaleMetadata(t, n)) {
              this._applyMetadataReactiveValue(t, this.latestAppliedMetadataByPrUrl.get(t));
              return;
            }
            if (n !== void 0) {
              const i = this._stabilizeMetadataFields(t, n, !0);
              try {
                i !== void 0 && this.pullRequestCacheService.savePullRequestMetadata(t, i);
              } catch {}
            } else {
              const i = this.latestAppliedMetadataByPrUrl.get(t);
              if (i) {
                this._applyMetadataReactiveValue(t, i);
                return;
              }
              return;
            }
            this._applyMetadataReactiveValue(t, n);
          } catch (n) {
            if (this._applyStaleMetadataAfterScmRateLimit(t, n)) return;
            throw n;
          }
        }
        _applyMetadataReactiveValue(t, e) {
          if (e === void 0 && (e = this.latestAppliedMetadataByPrUrl.get(t)), e && this._isStaleMetadata(t, e)) return;
          const n = this.latestAppliedMetadataByPrUrl.get(t);
          e = this._stabilizeMetadataFields(t, e), e && (this.latestAppliedMetadataByPrUrl.set(t, e), e !== n && this._onDidApplyPullRequestMetadata.fire({
            prUrl: t,
            metadata: e
          }));
          const i = this.metadataReactivesByPrUrl.get(t);
          if (i) for (const r of i) r.set(Mp.resolved(e));
        }
        _applyStaleMetadataAfterScmRateLimit(t, e) {
          return this._isScmMetadataRateLimitedError(e) ? this._applyRateLimitDegradedMetadata(t) !== void 0 : !1;
        }
        _applyRateLimitDegradedMetadata(t) {
          const e = this.latestAppliedMetadataByPrUrl.get(t);
          if (!e) return;
          const n = e.mergeStatusDegradedByRateLimit === !0 ? e : {
            ...e,
            mergeStatusDegradedByRateLimit: !0
          };
          return this._applyMetadataReactiveValue(t, n), n;
        }
        _isScmMetadataRateLimitedError(t) {
          return t instanceof Ts && t.code === tr.ResourceExhausted;
        }
        _isStaleMetadata(t, e) {
          const n = this.latestAppliedMetadataByPrUrl.get(t);
          return n ? this._compareMetadataUpdatedAt(e, n) === "older" : !1;
        }
        _stabilizeMetadataFields(t, e, n = !1) {
          return this._mergeStableReviewMetadataFields(t, this._preserveKnownStatusMetadataFields(t, e, n));
        }
        _preserveKnownStatusMetadataFields(t, e, n) {
          if (!e) return e;
          const i = this.pendingMetadataOverrideByPrUrl.get(t),
            r = this.mergeQueuePinExpiresAtByPrUrl.get(t);
          if (n && i?.isInMergeQueue !== void 0 && r !== void 0 && Date.now() >= r) this._clearPendingMetadataOverride(t);else if (i !== void 0) {
            const l = this._applyMetadataPatch(e, i);
            l === e ? n && this._clearPendingMetadataOverride(t) : e = l;
          }
          const s = this.latestAppliedMetadataByPrUrl.get(t);
          if (!s || this._compareMetadataUpdatedAt(e, s) === "newer") return this.locallyAppliedTitleByPrUrl.delete(t), e;
          const o = {};
          s.isDraft !== e.isDraft && (o.isDraft = s.isDraft, !s.isDraft && e.isDraft && ((e.mergeStateStatus.trim().toUpperCase() !== "DIRTY" || this._isKnownMergeStateStatus(s.mergeStateStatus)) && (o.mergeStateStatus = s.mergeStateStatus), o.viewerCanEnableAutoMerge = s.viewerCanEnableAutoMerge)), lI(t)?.provider !== "origin" && s.isAutoMergeEnabled !== void 0 && s.isAutoMergeEnabled !== e.isAutoMergeEnabled && (o.isAutoMergeEnabled = s.isAutoMergeEnabled), s.viewerCanEnableAutoMerge !== void 0 && s.viewerCanEnableAutoMerge !== e.viewerCanEnableAutoMerge && (o.viewerCanEnableAutoMerge = s.viewerCanEnableAutoMerge), this._isKnownMergeStateStatus(s.mergeStateStatus) && !this._isKnownMergeStateStatus(e.mergeStateStatus) && (o.mergeStateStatus = s.mergeStateStatus);
          const a = this.locallyAppliedTitleByPrUrl.get(t);
          return a !== void 0 && (e.title === a ? this.locallyAppliedTitleByPrUrl.delete(t) : o.title = a), Object.keys(o).length === 0 ? e : {
            ...e,
            ...o
          };
        }
        _compareMetadataUpdatedAt(t, e) {
          const n = this._parseMetadataUpdatedAt(t),
            i = this._parseMetadataUpdatedAt(e);
          return n === void 0 || i === void 0 ? "unknown" : n < i ? "older" : n > i ? "newer" : "same";
        }
        _parseMetadataUpdatedAt(t) {
          if (!t.updatedAt) return;
          const e = Date.parse(t.updatedAt);
          return Number.isFinite(e) ? e : void 0;
        }
        _isKnownMergeStateStatus(t) {
          const e = t.trim().toUpperCase();
          return e !== "" && e !== "UNKNOWN";
        }
        _mergeStableReviewMetadataFields(t, e) {
          if (!e) return e;
          const n = this.latestAppliedMetadataByPrUrl.get(t);
          return !n || !((n.reviewCount ?? 0) > 0 || (n.reviewers?.length ?? 0) > 0 || (n.requestedReviewers?.length ?? 0) > 0 || n.reviewDecision !== void 0) || (e.reviewCount ?? 0) > 0 || (e.reviewers?.length ?? 0) > 0 || (e.requestedReviewers?.length ?? 0) > 0 || e.reviewDecision !== void 0 ? e : {
            ...e,
            reviewCount: n.reviewCount,
            reviewers: n.reviewers,
            requestedReviewers: n.requestedReviewers,
            reviewDecision: n.reviewDecision
          };
        }
        _createReactiveRequestWithCache(t, e, n, i, r) {
          const s = new aa(Mp.pending());
          let o = !1,
            a = !1,
            l = !1;
          return r?.skipCachedValue || t().then(c => {
            o || l || c === void 0 || (a = !0, i?.setLatest(c), s.set(Mp.resolved(c)));
          }).catch(() => {}), e().then(c => {
            if (l = !0, c !== void 0) {
              try {
                n(c);
              } catch {}
              i?.setLatest(c);
            } else c = i?.getLatest();
            o || (a = !0, s.set(Mp.resolved(c)));
          }).catch(() => {
            l = !0, !(o || a) && (a = !0, s.set(Mp.resolved(i?.getLatest())));
          }), {
            get value() {
              return s.value;
            },
            onChange(c) {
              return s.onChange(c);
            },
            dispose() {
              o = !0;
            }
          };
        }