constructor(t, e, n, i, r, s, o, a) {
          this.instantiationService = t, this.pullRequestCacheService = e, this.agentExecProviderService = n, this.storageService = i, this.notificationService = r, this.cursorCredsService = s, this.logService = o, this.privateInferenceEnablementService = a, this.metadataReactivesByPrUrl = new Map(), this.latestAppliedMetadataByPrUrl = new Mv(Jxv), this.locallyAppliedTitleByPrUrl = new Map(), this.pendingMetadataOverrideByPrUrl = new Map(), this.mergeQueuePinExpiresAtByPrUrl = new Map(), this.latestAppliedFilesByPrUrl = new Mv(Zxv), this.filesLoadReactivesByPrUrl = new Map(), this.filesLoadRefreshGenerationByPrUrl = new Map(), this.inFlightFilesFetchByPrUrl = new Map(), this.rerunFailures = new Xxv(), this.onDidChangeRerunFailures = this.rerunFailures.onDidChange, this._onDidApplyPullRequestMetadata = new Ze(), this.onDidApplyPullRequestMetadata = this._onDidApplyPullRequestMetadata.event, this.lastDevScmErrorNotificationAtMsByOp = new Map(), this._metadataBatchRateLimitedUntilMs = 0, this.singlePrMetadataFallbackLimiter = new Rx(eAv), this.scmBackendClient = this.instantiationService.createInstance(gb, {
            service: j3i
          }), this.backgroundComposerBackendClient = this.instantiationService.createInstance(gb, {
            service: sQt
          });
        }
        getPullRequestMetadata(t, e) {
          const n = this.latestAppliedMetadataByPrUrl.get(t),
            i = new aa(n !== void 0 ? Mp.resolved(n) : Mp.pending());
          let r = !1,
            s = !1;
          const o = this.metadataReactivesByPrUrl.get(t) ?? new Set();
          o.add(i), this.metadataReactivesByPrUrl.set(t, o);
          const a = this.pullRequestCacheService.loadPullRequestMetadata(t).catch(() => {}),
            l = c => {
              if (r || c === void 0) return;
              const u = Mp.isResolved(i.value) ? i.value.value : void 0;
              s && u !== void 0 || this._applyMetadataReactiveValue(t, c);
            };
          return e?.skipCachedValue || a.then(l), this._refreshMetadataReactiveValue(t, {
            ...e,
            callsite: e?.callsite ?? "pr_tab_init"
          }).then(() => {
            s = !0, a.then(c => {
              l(c), !r && !Mp.isResolved(i.value) && i.set(Mp.resolved(void 0));
            });
          }).catch(c => {
            if (s = !0, this._applyStaleMetadataAfterScmRateLimit(t, c)) return;
            const u = this.latestAppliedMetadataByPrUrl.get(t);
            if (u) {
              this._applyMetadataReactiveValue(t, u);
              return;
            }
            a.then(d => {
              l(d), !r && !Mp.isResolved(i.value) && i.set(Mp.resolved(void 0));
            });
          }), {
            get value() {
              return i.value;
            },
            onChange(c) {
              return i.onChange(c);
            },
            dispose: () => {
              if (r) return;
              r = !0;
              const c = this.metadataReactivesByPrUrl.get(t);
              c && (c.delete(i), c.size === 0 && this.metadataReactivesByPrUrl.delete(t));
            }
          };
        }
        async refreshPullRequestMetadata(t, e) {
          const n = t.trim();
          if (n) try {
            await this._refreshMetadataReactiveValue(n, {
              ...e,
              skipCache: !0,
              callsite: e?.callsite ?? "pr_tab_refresh"
            });
          } catch (i) {
            if (this._applyStaleMetadataAfterScmRateLimit(n, i)) return;
            const r = this.latestAppliedMetadataByPrUrl.get(n);
            r && this._applyMetadataReactiveValue(n, r);
          }
        }
        async getPullRequestMetadataBatch(t, e) {
          const n = [...new Set(t)],
            i = n.length > 0 ? await this._fetchPullRequestMetadataBatch(n, e) : new Map();
          for (const [r, s] of i) {
            if (s && this._isStaleMetadata(r, s)) {
              const o = this.latestAppliedMetadataByPrUrl.get(r);
              i.set(r, o), this._applyMetadataReactiveValue(r, o);
              continue;
            }
            if (s !== void 0) {
              const o = this._stabilizeMetadataFields(r, s, !0);
              i.set(r, o);
              try {
                o !== void 0 && this.pullRequestCacheService.savePullRequestMetadata(r, o);
              } catch {}
            } else {
              const o = this.latestAppliedMetadataByPrUrl.get(r);
              if (o) {
                i.set(r, o), this._applyMetadataReactiveValue(r, o);
                continue;
              }
            }
            this._applyMetadataReactiveValue(r, s);
          }
          for (const r of n) i.has(r) || i.set(r, this._applyRateLimitDegradedMetadata(r));
          return t.map(r => i.get(r));
        }
        async getPullRequestStatusBatch(t, e) {
          const n = [...new Set(t)];
          if (n.length === 0) return new Map();
          const i = await this.scmBackendClient.get(),
            r = n.length > 3 ? `${n.slice(0, 3).join(", ")}, \u2026` : n.join(", "),
            s = this._metadataCallsite(e, "pr_status_poll");
          let o;
          try {
            o = await this._runScmCall("batchGetPullRequestStatus", s, r, c => i.batchGetPullRequestStatus({
              prUrls: n,
              skipCache: e?.skipCache ?? !1
            }, c));
          } catch (c) {
            throw this._shouldReportScmError(c) && this.logService.warn("[scm] batchGetPullRequestStatus failed", {
              callsite: s,
              prCount: n.length,
              error: this._describeScmError(c)
            }), c;
          }
          const a = new Set(o.failedPrUrls ?? []);
          a.size > 0 && this.logService.warn("[scm] batchGetPullRequestStatus soft-failed PRs", {
            callsite: s,
            failed: a.size,
            total: n.length
          });
          const l = new Map();
          for (const c of n) {
            if (a.has(c)) {
              l.set(c, void 0);
              continue;
            }
            l.set(c, this._toPullRequestStatus(c, this._getBatchPullRequestStatusByUrl(o, c)));
          }
          return l;
        }
        _getBatchPullRequestStatusByUrl(t, e) {
          if (Object.prototype.hasOwnProperty.call(t.statuses, e)) return t.statuses[e];
        }
        _toPullRequestStatus(t, e) {
          if (e) return {
            prUrl: t,
            title: e.title,
            state: this._mapScmPullRequestState(e.state, e.isMerged),
            isMerged: e.isMerged,
            isDraft: e.isDraft,
            degradedByRateLimit: e.degradedByRateLimit ?? void 0,
            updatedAt: e.updatedAt ?? void 0
          };
        }
        async getPullRequestLifecycle(t, e) {
          const n = t.trim();
          if (!n) return;
          const [i] = await this.getPullRequestMetadataBatch([n], e);
          let r = i,
            s;
          if (!r && !this._isMetadataBatchRateLimited()) try {
            r = await this._fetchPullRequestMetadata(n, e);
          } catch (o) {
            r = void 0, this._isScmMetadataRateLimitedError(o) && (s = o);
          }
          if (!r) {
            if (s) throw s;
            if (this._isMetadataBatchRateLimited()) throw new Ts("Pull request metadata is rate limited", tr.ResourceExhausted);
            return;
          }
          return Ums(n, r, void 0);
        }
        async _fetchPullRequestMetadataBatch(t, e) {
          const n = new Map();
          for (let i = 0; i < t.length && !this._isMetadataBatchRateLimited(); i += wti) {
            const r = t.slice(i, i + wti);
            let s;
            try {
              s = await this._fetchPullRequestMetadataBatchViaRpc(r, e);
            } catch (o) {
              if (this._noteMetadataBatchRateLimit(o)) break;
              s = await this._fetchPullRequestMetadataBatchViaFanOut(r, e);
            }
            for (const [o, a] of s) n.set(o, a);
          }
          return n;
        }
        _isMetadataBatchRateLimited() {
          return Date.now() < this._metadataBatchRateLimitedUntilMs;
        }
        _noteMetadataBatchRateLimit(t) {
          if (!Ojf(t)) return !1;
          const e = Fjf(t, Date.now(), this._isScmMetadataRateLimitedError(t) ? Gfl : void 0);
          return e === void 0 ? !1 : (this._metadataBatchRateLimitedUntilMs = Math.max(this._metadataBatchRateLimitedUntilMs, Math.min(e, Date.now() + tAv)), !0);
        }
        async _fetchPullRequestMetadataBatchViaRpc(t, e) {
          const n = s9(await this.scmBackendClient.get(), "scm"),
            i = t.length > 3 ? `${t.slice(0, 3).join(", ")}, \u2026` : t.join(", "),
            r = await this._runScmCall("batchGetPullRequests", this._metadataCallsite(e, "pr_metadata_refresh"), i, a => n.batchGetPullRequests({
              prUrls: t,
              skipCache: e?.skipCache ?? !1
            }, a), e?.signal),
            s = new Set(r.failedPrUrls ?? []),
            o = new Map();
          for (const a of t) {
            if (s.has(a)) {
              o.set(a, void 0);
              continue;
            }
            const l = this._getBatchPullRequestByUrl(r, a);
            o.set(a, this._toPullRequestMetadata(l));
          }
          return o;
        }
        async _fetchPullRequestMetadataBatchViaFanOut(t, e) {
          const n = new Map();
          return await Promise.all(t.map(i => this.singlePrMetadataFallbackLimiter.queue(async () => {
            if (!this._isMetadataBatchRateLimited()) try {
              n.set(i, await this._fetchPullRequestMetadata(i, e));
            } catch (r) {
              this._noteMetadataBatchRateLimit(r) || n.set(i, void 0);
            }
          }))), n;
        }
        _getBatchPullRequestByUrl(t, e) {
          if (Object.prototype.hasOwnProperty.call(t.pullRequests, e)) return t.pullRequests[e];
        }
        async _fetchPullRequestMetadata(t, e) {
          const n = s9(await this.scmBackendClient.get(), "scm"),
            i = await this._runScmCall("getPullRequest", this._metadataCallsite(e, "pr_tab_init"), t, r => n.getPullRequest({
              prUrl: t,
              skipCache: e?.skipCache ?? !1
            }, r), e?.signal);
          return this._toPullRequestMetadata(i.pullRequest);
        }
        async getPullRequestStack(t, e) {
          const n = t.trim();
          if (!n) return null;
          const i = s9(await this.scmBackendClient.get(), "scm"),
            r = await this._runScmCall("getPullRequestStack", "pr_tab_init", n, s => i.getPullRequestStack({
              prUrl: n
            }, s), e?.signal);
          return this._toPullRequestStack(r.stack);
        }
        _notifyDevAboutScmError(t, e, n) {
          if (!(Rl.extensionIsDev || Rl.developmentTooling) || !this._shouldReportScmError(n)) return;
          const i = Date.now(),
            r = this.lastDevScmErrorNotificationAtMsByOp.get(t) ?? 0;
          i - r < qRt.DEV_SCM_ERROR_NOTIFICATION_THROTTLE_MS || (this.lastDevScmErrorNotificationAtMsByOp.set(t, i), this.notificationService.notify({
            severity: ii.Error,
            message: `Internal: SCM ${this._getScmOperationLabel(t)} failed (${e}). ${this._describeScmError(n)}`,
            source: "Cursor (dev)"
          }));
        }
        _shouldReportScmError(t) {
          return !(this._isRunningAgainstLocalBackend() || t instanceof Ts && t.code === tr.Canceled);
        }
        _describeScmError(t) {
          const e = t instanceof Error && t.message.trim().length > 0 ? t.message : String(t ?? "");
          return t instanceof Ts ? `[${tr[t.code] ?? t.code}] ${e}` : e;
        }
        _isRunningAgainstLocalBackend() {
          try {
            return qul(this.cursorCredsService.getBackendUrl());
          } catch {
            return !1;
          }
        }
        _getScmOperationLabel(t) {
          const e = {
            batchGetPullRequests: "batch get PRs",
            batchGetPullRequestStatus: "batch get PR statuses",
            getPullRequest: "get PR",
            getPullRequestCodeowners: "get codeowners",
            getPullRequestFileContents: "get PR file contents",
            makePullRequestReady: "mark ready",
            updatePullRequestTitle: "update title",
            mergePullRequest: "merge",
            closePullRequest: "close",
            reopenPullRequest: "reopen",
            enablePullRequestAutoMerge: "enable auto-merge",
            disablePullRequestAutoMerge: "disable auto-merge",
            removePullRequestFromMergeQueue: "remove from merge queue",
            getPullRequestChecks: "get checks",
            getSCMPullRequestTimelineEvents: "get timeline events",
            getSCMPullRequestCommits: "get commits",
            getPullRequestCheckLogExcerpt: "get check log",
            getPullRequestDiff: "get PR diff",
            getBranchComparison: "get branch comparison"
          };
          if (e[t] !== void 0) return e[t];
          const n = t.replace(/([a-z0-9])([A-Z])/g, "$1 $2");
          return n === t ? t : n.charAt(0).toUpperCase() + n.slice(1);
        }
        _assertScmIntegrationOn() {
          if (!dL(this.privateInferenceEnablementService, "scm-integration")) throw new ECe("scm-integration");
        }
        async _prDiscussionsClient() {
          return this._assertScmIntegrationOn(), this.backgroundComposerBackendClient.get();
        }
        async _runScmCall(t, e, n, i, r) {
          this._assertScmIntegrationOn();
          const s = {
            headers: {
              [iSr]: e
            },
            signal: r
          };
          this._maybeThrowDevSimulatedScmRateLimitError(t);
          try {
            return await i(s);
          } catch (o) {
            throw this._notifyDevAboutScmError(t, n, o), o;
          }
        }
        _metadataCallsite(t, e) {
          return t?.callsite ?? e;
        }
        _toPullRequestMetadata(t) {
          if (t) return {
            id: t.id,
            stackParentId: t.stackParentId ?? void 0,
            stackId: t.stackId ?? void 0,
            stackPosition: t.stackPosition ?? void 0,
            stackSource: this._mapScmPullRequestStackSource(t.stackSource),
            prUrl: t.prUrl,
            number: t.number,
            title: t.title,
            state: this._mapScmPullRequestState(t.state, t.isMerged),
            isMerged: t.isMerged,
            isDraft: t.isDraft,
            repository: t.repository,
            headRefName: t.headRefName ?? void 0,
            baseRefName: t.baseRefName ?? void 0,
            mergeable: this._mapScmMergeability(t.mergeable),
            mergeStateStatus: t.mergeStateStatus ?? "UNKNOWN",
            reviewDecision: t.reviewDecision ?? void 0,
            ciStatus: this._mapScmCiStatus(t.ciStatus, t.ciFailuresAwaitAction),
            authorLogin: t.authorLogin ?? void 0,
            authorAvatarUrl: t.authorAvatarUrl ?? void 0,
            createdAt: t.createdAt ?? "",
            updatedAt: t.updatedAt ?? "",
            mergedAt: t.mergedAt ?? void 0,
            closedAt: t.closedAt ?? void 0,
            isAutoMergeEnabled: t.isAutoMergeEnabled,
            viewerCanEnableAutoMerge: t.viewerCanEnableAutoMerge,
            requiresMergeQueue: t.requiresMergeQueue,
            isInMergeQueue: t.isInMergeQueue,
            mergeQueue: Nms(t.mergeQueue),
            mergeStatusDegradedByRateLimit: t.mergeStatusDegradedByRateLimit,
            body: t.body ?? void 0,
            commitCount: t.commitCount,
            reviewCount: t.reviewCount,
            reviewers: (t.reviewers ?? []).map(e => ({
              login: e.login,
              name: e.name,
              avatarUrl: e.avatarUrl,
              state: e.state
            })),
            requestedReviewers: (t.requestedReviewers ?? []).map(e => ({
              login: e.login,
              name: e.name,
              avatarUrl: e.avatarUrl,
              kind: e.kind
            })),
            mergeabilityBlockers: t.mergeabilityVerdict?.blockers.map(e => ({
              kind: e.kind,
              message: e.message
            }))
          };
        }
        _toPullRequestStack(t) {
          if (t === void 0) return null;
          const e = this._mapScmPullRequestStackSource(t.source);
          if (e === void 0) return null;
          const n = new Map();
          for (const o of t.members) {
            const a = this._toPullRequestMetadata(o.pullRequest);
            if (a === void 0) continue;
            const l = ap(a.prUrl);
            !l || n.has(l) || n.set(l, {
              pullRequest: a,
              position: o.position ?? void 0
            });
          }
          const i = [...n.values()];
          if (i.length < 2) return null;
          const r = new Set(),
            s = [];
          for (const o of t.edges) {
            const a = ap(o.parentPrUrl),
              l = ap(o.childPrUrl),
              c = n.get(a),
              u = n.get(l),
              d = `${a}\0${l}`;
            c === void 0 || u === void 0 || a === l || r.has(d) || (r.add(d), s.push({
              parentPrUrl: c.pullRequest.prUrl,
              childPrUrl: u.pullRequest.prUrl
            }));
          }
          return s.length === 0 ? null : {
            source: e,
            members: i,
            edges: s,
            baseRefName: t.baseRefName ?? void 0
          };
        }
        _mapScmPullRequestStackSource(t) {
          switch (t) {
            case Jqt.SCM_PULL_REQUEST_STACK_SOURCE_ORIGIN:
              return "origin";
            case Jqt.SCM_PULL_REQUEST_STACK_SOURCE_GRAPHITE:
              return "graphite";
            case Jqt.SCM_PULL_REQUEST_STACK_SOURCE_GITHUB_NATIVE:
              return "github_native";
            case Jqt.SCM_PULL_REQUEST_STACK_SOURCE_UNSPECIFIED:
              return;
          }
        }
        getPullRequestFilesLoadState(t, e) {
          const n = t.trim(),
            i = new aa({
              status: "pending"
            });
          let r = !1;
          const s = this.filesLoadReactivesByPrUrl.get(n) ?? new Set();
          this.filesLoadReactivesByPrUrl.set(n, s), s.add(i), (l => {
            if (r) return;
            let c = !1;
            const u = this.filesLoadRefreshGenerationByPrUrl.get(n) ?? 0;
            i.set(this._createPendingPullRequestFilesLoadState(n));
            const d = this._loadCachedPullRequestFiles(n),
              h = p => {
                r || c || !N4i(p) || (this.filesLoadRefreshGenerationByPrUrl.get(n) ?? 0) !== u || (c = !0, this.latestAppliedFilesByPrUrl.set(n, p), L4i(i, {
                  status: "resolved",
                  value: p
                }));
              };
            l?.skipCachedValue || d.then(h), this._fetchPullRequestFilesLoadState(n, () => !r && (this.filesLoadRefreshGenerationByPrUrl.get(n) ?? 0) === u).then(p => {
              if (!(r || (this.filesLoadRefreshGenerationByPrUrl.get(n) ?? 0) !== u)) {
                if (Qxv(p)) {
                  d.then(f => {
                    if (!(r || (this.filesLoadRefreshGenerationByPrUrl.get(n) ?? 0) !== u)) {
                      if (c = !0, p.status === "error") {
                        N4i(f) ? (this.latestAppliedFilesByPrUrl.set(n, f), i.set({
                          ...p,
                          fallback: f
                        })) : i.set(p);
                        return;
                      }
                      if (N4i(f)) {
                        this.latestAppliedFilesByPrUrl.set(n, f), L4i(i, {
                          status: "resolved",
                          value: f
                        });
                        return;
                      }
                      i.set(p.status === "resolved" && p.value === void 0 ? this._createPullRequestFilesErrorLoadState(n, new Error("Pull request files were unavailable.")) : p);
                    }
                  });
                  return;
                }
                c = !0, L4i(i, p);
              }
            });
          })(e);
          const a = this;
          return {
            get value() {
              return i.value;
            },
            onChange(l) {
              return i.onChange(l);
            },
            dispose() {
              r = !0, s.delete(i), s.size === 0 && a.filesLoadReactivesByPrUrl.delete(n);
            }
          };
        }
        peekPullRequestFilesLoadState(t) {
          return this._createPendingPullRequestFilesLoadState(t.trim());
        }
        refreshPullRequestFiles(t, e) {
          const n = t.trim();
          if (!n) return;
          const i = (this.filesLoadRefreshGenerationByPrUrl.get(n) ?? 0) + 1;
          this.filesLoadRefreshGenerationByPrUrl.set(n, i);
          const r = i,
            s = this.filesLoadReactivesByPrUrl.get(n),
            o = this.latestAppliedFilesByPrUrl.get(n),
            a = this._loadCachedPullRequestFiles(n),
            l = c => {
              if (!(!N4i(c) || this.filesLoadRefreshGenerationByPrUrl.get(n) !== r) && (this.latestAppliedFilesByPrUrl.set(n, c), !!s)) for (const u of s) {
                if (this.filesLoadRefreshGenerationByPrUrl.get(n) !== r) return;
                L4i(u, {
                  status: "resolved",
                  value: c
                });
              }
            };
          if (s && s.size > 0) {
            for (const c of s) {
              const u = c.value;
              if (o === void 0 && (u.status === "error" || u.status === "retrying") && u.fallback === void 0) {
                c.set({
                  status: "retrying",
                  error: u.error
                });
                continue;
              }
              c.set(this._createPendingPullRequestFilesLoadState(n));
            }
            e?.skipCachedValue || a.then(l);
          }
          this._fetchPullRequestFilesLoadState(n, () => this.filesLoadRefreshGenerationByPrUrl.get(n) === r, !0).then(c => {
            if (this.filesLoadRefreshGenerationByPrUrl.get(n) === r) {
              if (Qxv(c)) {
                a.then(u => {
                  if (this.filesLoadRefreshGenerationByPrUrl.get(n) === r) {
                    if (N4i(u)) {
                      l(u);
                      return;
                    }
                    this._applyFilesLoadReactiveValue(n, c);
                  }
                });
                return;
              }
              this._applyFilesLoadReactiveValue(n, c);
            }
          }).finally(() => {
            this.filesLoadRefreshGenerationByPrUrl.get(n) === r && !this.filesLoadReactivesByPrUrl.has(n) && this.filesLoadRefreshGenerationByPrUrl.delete(n);
          });
        }
        _createPendingPullRequestFilesLoadState(t) {
          const e = this.latestAppliedFilesByPrUrl.get(t);
          return e !== void 0 ? {
            status: "pending",
            fallback: e
          } : {
            status: "pending"
          };
        }
        async _loadCachedPullRequestFiles(t) {
          try {
            return await this.pullRequestCacheService.loadPullRequestFiles(t);
          } catch {
            return this.latestAppliedFilesByPrUrl.get(t);
          }
        }
        async _fetchPullRequestFilesLoadState(t, e = () => !0, n = !1) {
          try {
            const i = await this._fetchPullRequestFiles(t, n);
            if (i !== void 0) {
              if (!e()) return {
                status: "resolved",
                value: this.latestAppliedFilesByPrUrl.get(t)
              };
              try {
                this.pullRequestCacheService.savePullRequestFiles(t, i);
              } catch {}
              return this.latestAppliedFilesByPrUrl.set(t, i), {
                status: "resolved",
                value: i
              };
            }
            return this._createPullRequestFilesErrorLoadState(t, new Error("Pull request files were unavailable."));
          } catch (i) {
            return this._createPullRequestFilesErrorLoadState(t, i);
          }
        }
        _createPullRequestFilesErrorLoadState(t, e) {
          const n = Ckv(e),
            i = this.latestAppliedFilesByPrUrl.get(t);
          return i !== void 0 ? {
            status: "error",
            error: n,
            fallback: i
          } : {
            status: "error",
            error: n
          };
        }
        _applyFilesLoadReactiveValue(t, e) {
          const n = this.filesLoadReactivesByPrUrl.get(t);
          if (n) for (const i of n) L4i(i, e);
        }
        getPullRequestFiles(t, e) {
          const n = this.getPullRequestFilesLoadState(t, e),
            i = new aa(this._toPromiseStateFromFilesLoadState(n.value)),
            r = n.onChange(s => {
              i.set(this._toPromiseStateFromFilesLoadState(s));
            });
          return {
            get value() {
              return i.value;
            },
            onChange(s) {
              return i.onChange(s);
            },
            dispose() {
              r.dispose(), n.dispose();
            }
          };
        }
        _toPromiseStateFromFilesLoadState(t) {
          switch (t.status) {
            case "pending":
              return t.fallback !== void 0 ? Mp.resolved(t.fallback) : Mp.pending();
            case "retrying":
              return t.fallback !== void 0 ? Mp.resolved(t.fallback) : Mp.pending();
            case "resolved":
              return Mp.resolved(t.value);
            case "error":
              return t.fallback !== void 0 ? Mp.resolved(t.fallback) : Mp.pending();
            default:
              return t;
          }
        }
        async fetchPullRequestFilesOnce(t) {
          const e = t.trim();
          if (e) return this._fetchPullRequestFiles(e);
        }
        async fetchPullRequestCodeownersOnce(t, e, n) {
          const i = t.trim(),
            r = [...new Set(e.map(l => l.replace(/^\/+/, "").trim()).filter(l => l.length > 0))];
          if (!i || r.length === 0) return new Map();
          const s = s9(await this.scmBackendClient.get(), "scm"),
            o = await this._runScmCall("getPullRequestCodeowners", "pr_diff_view", i, l => s.getPullRequestCodeowners({
              prUrl: i,
              paths: r,
              skipCache: n?.skipCache ?? !1
            }, l)),
            a = new Map();
          for (const l of o.entries ?? []) {
            const c = l.path.replace(/^\/+/, "");
            a.set(c, l.owners ?? []);
          }
          for (const l of r) a.has(l) || a.set(l, []);
          return a;
        }
        async fetchPullRequestFileContentsOnce(t, e) {
          const n = t.prUrl.trim(),
            i = t.path.replace(/^\/+/, "").trim(),
            r = t.ref.trim();
          if (!n || !i || !r) return {
            status: "unavailable"
          };
          const s = s9(await this.scmBackendClient.get(), "scm"),
            o = await this._runScmCall("getPullRequestFileContents", "pr_diff_view", n, a => s.getPullRequestFileContents({
              prUrl: n,
              path: i,
              ref: r,
              ...(t.maxBytes !== void 0 ? {
                maxBytes: t.maxBytes
              } : {})
            }, a), e?.signal);
          if (o.status === yIn.OK) return {
            status: "ok",
            contentBase64: o.contentBase64
          };
          if (o.status === yIn.NOT_FOUND || o.status === yIn.TOO_LARGE || o.status === yIn.NOT_SUPPORTED) return {
            status: "unavailable"
          };
          throw new Error(`SCM file-content request failed with status ${o.status}`);
        }
        getBranchComparison(t, e) {
          return this._createReactiveRequestWithCache(async () => {}, () => this._fetchBranchComparison(t), () => {}, void 0, e);
        }
        async markPullRequestReady(t) {
          const e = s9(await this.scmBackendClient.get(), "scm"),
            n = await this._runScmCall("makePullRequestReady", "pr_tab_refresh", t, r => e.makePullRequestReady({
              prUrl: t
            }, r));
          if (!n.success) throw new Error(n.error || "Failed to mark pull request as ready");
          this._clearPendingMetadataOverride(t);
          const i = this.latestAppliedMetadataByPrUrl.get(t);
          if (i) {
            const r = {
              ...i,
              isDraft: !1,
              mergeStateStatus: "UNKNOWN",
              viewerCanEnableAutoMerge: void 0,
              mergeStatusDegradedByRateLimit: void 0
            };
            this.latestAppliedMetadataByPrUrl.set(t, r);
            try {
              this.pullRequestCacheService.savePullRequestMetadata(t, r);
            } catch {}
            const s = this.metadataReactivesByPrUrl.get(t);
            for (const o of s ?? []) o.set(Mp.resolved(r));
          }
          await this._refreshMetadataReactiveValue(t, {
            skipCache: !0
          });
        }
        async updatePullRequestTitle(t) {
          const e = t.prUrl.trim(),
            n = t.title.trim();
          if (!e) throw new Error("Pull request URL is required");
          if (!n) throw new Error("Pull request title is required");
          const i = this.latestAppliedMetadataByPrUrl.get(e);
          this._applyPullRequestTitleMetadataOverride(e, n);
          const r = s9(await this.scmBackendClient.get(), "scm");
          let s;
          try {
            s = await this._runScmCall("updatePullRequestTitle", "pr_tab_refresh", e, o => r.updatePullRequestTitle({
              prUrl: e,
              title: n
            }, o));
          } catch (o) {
            throw this.locallyAppliedTitleByPrUrl.delete(e), i && this._applyPullRequestTitleMetadataOverride(e, i.title), o;
          }
          if (!s.success) throw this.locallyAppliedTitleByPrUrl.delete(e), i && this._applyPullRequestTitleMetadataOverride(e, i.title), new Error(s.error || "Failed to update pull request title");
          try {
            await this._refreshMetadataReactiveValue(e, {
              skipCache: !0
            });
          } catch {}
        }
        async mergePullRequest(t, e, n) {
          const i = s9(await this.scmBackendClient.get(), "scm"),
            r = await this._runScmCall("mergePullRequest", "pr_tab_refresh", t, a => i.mergePullRequest({
              prUrl: t,
              mergeMethod: this._toScmMergeMethod(e),
              useMergeQueue: n?.useMergeQueue ?? !1
            }, a));
          if (!r.success) throw new Error(r.error || "Failed to merge pull request");
          const s = r.wasEnqueued ? Nms(r.mergeQueue) : void 0,
            o = r.wasEnqueued ? mkl(t, s) : void 0;
          return o !== void 0 ? this.markPendingMergeQueueState(o, !0, {
            rereadByCaller: t,
            mergeQueue: s
          }) : this._applyPendingMetadataOverride(t, {
            isMerged: !0,
            state: "merged"
          }), await this._refreshMetadataReactiveValue(t, {
            skipCache: !0
          }), o === void 0 ? {
            wasEnqueued: !1
          } : s === void 0 ? {
            wasEnqueued: !0,
            queuedPrUrls: o
          } : {
            wasEnqueued: !0,
            queuedPrUrls: o,
            mergeQueue: s
          };
        }
        async closePullRequest(t) {
          const e = s9(await this.scmBackendClient.get(), "scm"),
            n = await this._runScmCall("closePullRequest", "pr_tab_refresh", t, i => e.closePullRequest({
              prUrl: t
            }, i));
          if (!n.success) throw new Error(n.error || "Failed to close pull request");
          this._clearPendingMetadataOverride(t), await this._refreshMetadataReactiveValue(t, {
            skipCache: !0
          });
        }
        async reopenPullRequest(t) {
          const e = s9(await this.scmBackendClient.get(), "scm"),
            n = await this._runScmCall("reopenPullRequest", "pr_tab_refresh", t, i => e.reopenPullRequest({
              prUrl: t
            }, i));
          if (!n.success) throw new Error(n.error || "Failed to reopen pull request");
          this._clearPendingMetadataOverride(t), await this._refreshMetadataReactiveValue(t, {
            skipCache: !0
          });
        }
        async enablePullRequestAutoMerge(t, e) {
          const n = s9(await this.scmBackendClient.get(), "scm"),
            i = await this._runScmCall("enablePullRequestAutoMerge", "pr_tab_refresh", t, s => n.enablePullRequestAutoMerge({
              prUrl: t,
              mergeMethod: this._toScmMergeMethod(e)
            }, s));
          if (!i.success) {
            if (this._isAutoMergeAlreadyEnabledResponse(i.error)) {
              this._applyPendingMetadataOverride(t, {
                isAutoMergeEnabled: !0
              });
              return;
            }
            const s = new Error(i.error || "Failed to enable pull request auto-merge");
            throw this._notifyDevAboutScmError("enablePullRequestAutoMerge", t, s), s;
          }
          this._applyPendingMetadataOverride(t, {
            isAutoMergeEnabled: !0
          }), await this._refreshMetadataReactiveValue(t, {
            skipCache: !0
          });
          const r = this.latestAppliedMetadataByPrUrl.get(t)?.isAutoMergeEnabled;
          r !== !0 && (this._notifyDevAboutScmError("enablePullRequestAutoMerge", t, new Error(`Enable auto-merge returned success, but refreshed metadata still reports auto-merge as ${String(r)}.`)), this._applyPendingMetadataOverride(t, {
            isAutoMergeEnabled: !0
          }));
        }
        async disablePullRequestAutoMerge(t) {
          const e = s9(await this.scmBackendClient.get(), "scm"),
            n = await this._runScmCall("disablePullRequestAutoMerge", "pr_tab_refresh", t, r => e.disablePullRequestAutoMerge({
              prUrl: t
            }, r));
          if (!n.success) {
            if (this._isAutoMergeNotEnabledResponse(n.error)) {
              this._applyPendingMetadataOverride(t, {
                isAutoMergeEnabled: !1
              });
              return;
            }
            const r = new Error(n.error || "Failed to disable pull request auto-merge");
            throw this._notifyDevAboutScmError("disablePullRequestAutoMerge", t, r), r;
          }
          this._applyPendingMetadataOverride(t, {
            isAutoMergeEnabled: !1
          }), await this._refreshMetadataReactiveValue(t, {
            skipCache: !0
          });
          const i = this.latestAppliedMetadataByPrUrl.get(t)?.isAutoMergeEnabled;
          i !== !1 && (this._notifyDevAboutScmError("disablePullRequestAutoMerge", t, new Error(`Disable auto-merge returned success, but refreshed metadata still reports auto-merge as ${String(i)}.`)), this._applyPendingMetadataOverride(t, {
            isAutoMergeEnabled: !1
          }));
        }
        async removePullRequestFromMergeQueue(t) {
          const e = s9(await this.scmBackendClient.get(), "scm"),
            n = await this._runScmCall("removePullRequestFromMergeQueue", "pr_tab_refresh", t, s => e.removePullRequestFromMergeQueue({
              prUrl: t
            }, s));
          if (!n.success) {
            const s = new Error(n.error || "Failed to remove pull request from merge queue");
            throw this._notifyDevAboutScmError("removePullRequestFromMergeQueue", t, s), s;
          }
          const i = Nms(n.mergeQueue),
            r = mkl(t, i);
          return this.markPendingMergeQueueState(r, !1, {
            rereadByCaller: t,
            mergeQueue: i
          }), await this._refreshMetadataReactiveValue(t, {
            skipCache: !0
          }), r;
        }
        markPendingMergeQueueState(t, e, n) {
          const i = new Set(t.map(ap).filter(c => c !== "")),
            r = new Set();
          for (const c of [...this.metadataReactivesByPrUrl.keys(), ...this.latestAppliedMetadataByPrUrl.keys()]) i.has(ap(c)) && r.add(c);
          const s = Date.now() + nAv,
            o = n?.mergeQueue;
          for (const c of r) this._applyPendingMetadataOverride(c, o === void 0 ? {
            isInMergeQueue: e
          } : {
            isInMergeQueue: e,
            mergeQueue: o
          }), this.mergeQueuePinExpiresAtByPrUrl.set(c, s);
          const a = n?.rereadByCaller === void 0 ? void 0 : ap(n.rereadByCaller),
            l = [...r].filter(c => ap(c) !== a);
          l.length > 0 && this.getPullRequestMetadataBatch(l, {
            skipCache: !0,
            callsite: "pr_tab_refresh"
          }).catch(() => {});
        }