constructor(e, t, n, i, r, s, o, a) {
      this.instantiationService = e, this.pullRequestCacheService = t, this.agentExecProviderService = n, this.storageService = i, this.notificationService = r, this.cursorCredsService = s, this.logService = o, this.privateInferenceEnablementService = a, this.metadataReactivesByPrUrl = new Map(), this.latestAppliedMetadataByPrUrl = new ug(nsk), this.locallyAppliedTitleByPrUrl = new Map(), this.pendingMetadataOverrideByPrUrl = new Map(), this.mergeQueuePinExpiresAtByPrUrl = new Map(), this.latestAppliedFilesByPrUrl = new ug(tsk), this.filesLoadReactivesByPrUrl = new Map(), this.filesLoadRefreshGenerationByPrUrl = new Map(), this.inFlightFilesFetchByPrUrl = new Map(), this.rerunFailures = new Yrk(), this.onDidChangeRerunFailures = this.rerunFailures.onDidChange, this._onDidApplyPullRequestMetadata = new be(), this.onDidApplyPullRequestMetadata = this._onDidApplyPullRequestMetadata.event, this.lastDevScmErrorNotificationAtMsByOp = new Map(), this._metadataBatchRateLimitedUntilMs = 0, this.singlePrMetadataFallbackLimiter = new pA(isk), this.scmBackendClient = this.instantiationService.createInstance(fb, {
        service: TJo
      }), this.backgroundComposerBackendClient = this.instantiationService.createInstance(fb, {
        service: rGn
      });
    }
    getPullRequestMetadata(e, t) {
      const n = this.latestAppliedMetadataByPrUrl.get(e),
        i = new zd(n !== void 0 ? Ob.resolved(n) : Ob.pending());
      let r = !1,
        s = !1;
      const o = this.metadataReactivesByPrUrl.get(e) ?? new Set();
      o.add(i), this.metadataReactivesByPrUrl.set(e, o);
      const a = this.pullRequestCacheService.loadPullRequestMetadata(e).catch(() => {}),
        c = l => {
          if (r || l === void 0) return;
          const u = Ob.isResolved(i.value) ? i.value.value : void 0;
          s && u !== void 0 || this._applyMetadataReactiveValue(e, l);
        };
      return t?.skipCachedValue || a.then(c), this._refreshMetadataReactiveValue(e, {
        ...t,
        callsite: t?.callsite ?? "pr_tab_init"
      }).then(() => {
        s = !0, a.then(l => {
          c(l), !r && !Ob.isResolved(i.value) && i.set(Ob.resolved(void 0));
        });
      }).catch(l => {
        if (s = !0, this._applyStaleMetadataAfterScmRateLimit(e, l)) return;
        const u = this.latestAppliedMetadataByPrUrl.get(e);
        if (u) {
          this._applyMetadataReactiveValue(e, u);
          return;
        }
        a.then(h => {
          c(h), !r && !Ob.isResolved(i.value) && i.set(Ob.resolved(void 0));
        });
      }), {
        get value() {
          return i.value;
        },
        onChange(l) {
          return i.onChange(l);
        },
        dispose: () => {
          if (r) return;
          r = !0;
          const l = this.metadataReactivesByPrUrl.get(e);
          l && (l.delete(i), l.size === 0 && this.metadataReactivesByPrUrl.delete(e));
        }
      };
    }
    async refreshPullRequestMetadata(e, t) {
      const n = e.trim();
      if (n) try {
        await this._refreshMetadataReactiveValue(n, {
          ...t,
          skipCache: !0,
          callsite: t?.callsite ?? "pr_tab_refresh"
        });
      } catch (i) {
        if (this._applyStaleMetadataAfterScmRateLimit(n, i)) return;
        const r = this.latestAppliedMetadataByPrUrl.get(n);
        r && this._applyMetadataReactiveValue(n, r);
      }
    }
    async getPullRequestMetadataBatch(e, t) {
      const n = [...new Set(e)],
        i = n.length > 0 ? await this._fetchPullRequestMetadataBatch(n, t) : new Map();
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
      return e.map(r => i.get(r));
    }
    async getPullRequestStatusBatch(e, t) {
      const n = [...new Set(e)];
      if (n.length === 0) return new Map();
      const i = await this.scmBackendClient.get(),
        r = n.length > 3 ? `${n.slice(0, 3).join(", ")}, \u2026` : n.join(", "),
        s = this._metadataCallsite(t, "pr_status_poll");
      let o;
      try {
        o = await this._runScmCall("batchGetPullRequestStatus", s, r, l => i.batchGetPullRequestStatus({
          prUrls: n,
          skipCache: t?.skipCache ?? !1
        }, l));
      } catch (l) {
        throw this._shouldReportScmError(l) && this.logService.warn("[scm] batchGetPullRequestStatus failed", {
          callsite: s,
          prCount: n.length,
          error: this._describeScmError(l)
        }), l;
      }
      const a = new Set(o.failedPrUrls ?? []);
      a.size > 0 && this.logService.warn("[scm] batchGetPullRequestStatus soft-failed PRs", {
        callsite: s,
        failed: a.size,
        total: n.length
      });
      const c = new Map();
      for (const l of n) {
        if (a.has(l)) {
          c.set(l, void 0);
          continue;
        }
        c.set(l, this._toPullRequestStatus(l, this._getBatchPullRequestStatusByUrl(o, l)));
      }
      return c;
    }
    _getBatchPullRequestStatusByUrl(e, t) {
      if (Object.prototype.hasOwnProperty.call(e.statuses, t)) return e.statuses[t];
    }
    _toPullRequestStatus(e, t) {
      if (t) return {
        prUrl: e,
        title: t.title,
        state: this._mapScmPullRequestState(t.state, t.isMerged),
        isMerged: t.isMerged,
        isDraft: t.isDraft,
        degradedByRateLimit: t.degradedByRateLimit ?? void 0,
        updatedAt: t.updatedAt ?? void 0
      };
    }
    async getPullRequestLifecycle(e, t) {
      const n = e.trim();
      if (!n) return;
      const [i] = await this.getPullRequestMetadataBatch([n], t);
      let r = i,
        s;
      if (!r && !this._isMetadataBatchRateLimited()) try {
        r = await this._fetchPullRequestMetadata(n, t);
      } catch (o) {
        r = void 0, this._isScmMetadataRateLimitedError(o) && (s = o);
      }
      if (!r) {
        if (s) throw s;
        if (this._isMetadataBatchRateLimited()) throw new Wo("Pull request metadata is rate limited", ps.ResourceExhausted);
        return;
      }
      return nFo(n, r, void 0);
    }
    async _fetchPullRequestMetadataBatch(e, t) {
      const n = new Map();
      for (let i = 0; i < e.length && !this._isMetadataBatchRateLimited(); i += qwn) {
        const r = e.slice(i, i + qwn);
        let s;
        try {
          s = await this._fetchPullRequestMetadataBatchViaRpc(r, t);
        } catch (o) {
          if (this._noteMetadataBatchRateLimit(o)) break;
          s = await this._fetchPullRequestMetadataBatchViaFanOut(r, t);
        }
        for (const [o, a] of s) n.set(o, a);
      }
      return n;
    }
    _isMetadataBatchRateLimited() {
      return Date.now() < this._metadataBatchRateLimitedUntilMs;
    }
    _noteMetadataBatchRateLimit(e) {
      if (!Uqh(e)) return !1;
      const t = $qh(e, Date.now(), this._isScmMetadataRateLimitedError(e) ? oMo : void 0);
      return t === void 0 ? !1 : (this._metadataBatchRateLimitedUntilMs = Math.max(this._metadataBatchRateLimitedUntilMs, Math.min(t, Date.now() + rsk)), !0);
    }
    async _fetchPullRequestMetadataBatchViaRpc(e, t) {
      const n = tO(await this.scmBackendClient.get(), "scm"),
        i = e.length > 3 ? `${e.slice(0, 3).join(", ")}, \u2026` : e.join(", "),
        r = await this._runScmCall("batchGetPullRequests", this._metadataCallsite(t, "pr_metadata_refresh"), i, a => n.batchGetPullRequests({
          prUrls: e,
          skipCache: t?.skipCache ?? !1
        }, a), t?.signal),
        s = new Set(r.failedPrUrls ?? []),
        o = new Map();
      for (const a of e) {
        if (s.has(a)) {
          o.set(a, void 0);
          continue;
        }
        const c = this._getBatchPullRequestByUrl(r, a);
        o.set(a, this._toPullRequestMetadata(c));
      }
      return o;
    }
    async _fetchPullRequestMetadataBatchViaFanOut(e, t) {
      const n = new Map();
      return await Promise.all(e.map(i => this.singlePrMetadataFallbackLimiter.queue(async () => {
        if (!this._isMetadataBatchRateLimited()) try {
          n.set(i, await this._fetchPullRequestMetadata(i, t));
        } catch (r) {
          this._noteMetadataBatchRateLimit(r) || n.set(i, void 0);
        }
      }))), n;
    }
    _getBatchPullRequestByUrl(e, t) {
      if (Object.prototype.hasOwnProperty.call(e.pullRequests, t)) return e.pullRequests[t];
    }
    async _fetchPullRequestMetadata(e, t) {
      const n = tO(await this.scmBackendClient.get(), "scm"),
        i = await this._runScmCall("getPullRequest", this._metadataCallsite(t, "pr_tab_init"), e, r => n.getPullRequest({
          prUrl: e,
          skipCache: t?.skipCache ?? !1
        }, r), t?.signal);
      return this._toPullRequestMetadata(i.pullRequest);
    }
    async getPullRequestStack(e, t) {
      const n = e.trim();
      if (!n) return null;
      const i = tO(await this.scmBackendClient.get(), "scm"),
        r = await this._runScmCall("getPullRequestStack", "pr_tab_init", n, s => i.getPullRequestStack({
          prUrl: n
        }, s), t?.signal);
      return this._toPullRequestStack(r.stack);
    }
    _notifyDevAboutScmError(e, t, n) {
      if (!(Dc.extensionIsDev || Dc.developmentTooling) || !this._shouldReportScmError(n)) return;
      const i = Date.now(),
        r = this.lastDevScmErrorNotificationAtMsByOp.get(e) ?? 0;
      i - r < cMt.DEV_SCM_ERROR_NOTIFICATION_THROTTLE_MS || (this.lastDevScmErrorNotificationAtMsByOp.set(e, i), this.notificationService.notify({
        severity: _i.Error,
        message: `Internal: SCM ${this._getScmOperationLabel(e)} failed (${t}). ${this._describeScmError(n)}`,
        source: "Cursor (dev)"
      }));
    }
    _shouldReportScmError(e) {
      return !(this._isRunningAgainstLocalBackend() || e instanceof Wo && e.code === ps.Canceled);
    }
    _describeScmError(e) {
      const t = e instanceof Error && e.message.trim().length > 0 ? e.message : String(e ?? "");
      return e instanceof Wo ? `[${ps[e.code] ?? e.code}] ${t}` : t;
    }
    _isRunningAgainstLocalBackend() {
      try {
        return SEo(this.cursorCredsService.getBackendUrl());
      } catch {
        return !1;
      }
    }
    _getScmOperationLabel(e) {
      const t = {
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
      if (t[e] !== void 0) return t[e];
      const n = e.replace(/([a-z0-9])([A-Z])/g, "$1 $2");
      return n === e ? e : n.charAt(0).toUpperCase() + n.slice(1);
    }
    _assertScmIntegrationOn() {
      if (!XD(this.privateInferenceEnablementService, "scm-integration")) throw new $he("scm-integration");
    }
    async _prDiscussionsClient() {
      return this._assertScmIntegrationOn(), this.backgroundComposerBackendClient.get();
    }
    async _runScmCall(e, t, n, i, r) {
      this._assertScmIntegrationOn();
      const s = {
        headers: {
          [MEi]: t
        },
        signal: r
      };
      this._maybeThrowDevSimulatedScmRateLimitError(e);
      try {
        return await i(s);
      } catch (o) {
        throw this._notifyDevAboutScmError(e, n, o), o;
      }
    }
    _metadataCallsite(e, t) {
      return e?.callsite ?? t;
    }
    _toPullRequestMetadata(e) {
      if (e) return {
        id: e.id,
        stackParentId: e.stackParentId ?? void 0,
        stackId: e.stackId ?? void 0,
        stackPosition: e.stackPosition ?? void 0,
        stackSource: this._mapScmPullRequestStackSource(e.stackSource),
        prUrl: e.prUrl,
        number: e.number,
        title: e.title,
        state: this._mapScmPullRequestState(e.state, e.isMerged),
        isMerged: e.isMerged,
        isDraft: e.isDraft,
        repository: e.repository,
        headRefName: e.headRefName ?? void 0,
        baseRefName: e.baseRefName ?? void 0,
        mergeable: this._mapScmMergeability(e.mergeable),
        mergeStateStatus: e.mergeStateStatus ?? "UNKNOWN",
        reviewDecision: e.reviewDecision ?? void 0,
        ciStatus: this._mapScmCiStatus(e.ciStatus, e.ciFailuresAwaitAction),
        authorLogin: e.authorLogin ?? void 0,
        authorAvatarUrl: e.authorAvatarUrl ?? void 0,
        createdAt: e.createdAt ?? "",
        updatedAt: e.updatedAt ?? "",
        mergedAt: e.mergedAt ?? void 0,
        closedAt: e.closedAt ?? void 0,
        isAutoMergeEnabled: e.isAutoMergeEnabled,
        viewerCanEnableAutoMerge: e.viewerCanEnableAutoMerge,
        requiresMergeQueue: e.requiresMergeQueue,
        isInMergeQueue: e.isInMergeQueue,
        mergeQueue: Dor(e.mergeQueue),
        mergeStatusDegradedByRateLimit: e.mergeStatusDegradedByRateLimit,
        body: e.body ?? void 0,
        commitCount: e.commitCount,
        reviewCount: e.reviewCount,
        reviewers: (e.reviewers ?? []).map(t => ({
          login: t.login,
          name: t.name,
          avatarUrl: t.avatarUrl,
          state: t.state
        })),
        requestedReviewers: (e.requestedReviewers ?? []).map(t => ({
          login: t.login,
          name: t.name,
          avatarUrl: t.avatarUrl,
          kind: t.kind
        })),
        mergeabilityBlockers: e.mergeabilityVerdict?.blockers.map(t => ({
          kind: t.kind,
          message: t.message
        }))
      };
    }
    _toPullRequestStack(e) {
      if (e === void 0) return null;
      const t = this._mapScmPullRequestStackSource(e.source);
      if (t === void 0) return null;
      const n = new Map();
      for (const o of e.members) {
        const a = this._toPullRequestMetadata(o.pullRequest);
        if (a === void 0) continue;
        const c = Sw(a.prUrl);
        !c || n.has(c) || n.set(c, {
          pullRequest: a,
          position: o.position ?? void 0
        });
      }
      const i = [...n.values()];
      if (i.length < 2) return null;
      const r = new Set(),
        s = [];
      for (const o of e.edges) {
        const a = Sw(o.parentPrUrl),
          c = Sw(o.childPrUrl),
          l = n.get(a),
          u = n.get(c),
          h = `${a}\0${c}`;
        l === void 0 || u === void 0 || a === c || r.has(h) || (r.add(h), s.push({
          parentPrUrl: l.pullRequest.prUrl,
          childPrUrl: u.pullRequest.prUrl
        }));
      }
      return s.length === 0 ? null : {
        source: t,
        members: i,
        edges: s,
        baseRefName: e.baseRefName ?? void 0
      };
    }
    _mapScmPullRequestStackSource(e) {
      switch (e) {
        case bCt.SCM_PULL_REQUEST_STACK_SOURCE_ORIGIN:
          return "origin";
        case bCt.SCM_PULL_REQUEST_STACK_SOURCE_GRAPHITE:
          return "graphite";
        case bCt.SCM_PULL_REQUEST_STACK_SOURCE_GITHUB_NATIVE:
          return "github_native";
        case bCt.SCM_PULL_REQUEST_STACK_SOURCE_UNSPECIFIED:
          return;
      }
    }
    getPullRequestFilesLoadState(e, t) {
      const n = e.trim(),
        i = new zd({
          status: "pending"
        });
      let r = !1;
      const s = this.filesLoadReactivesByPrUrl.get(n) ?? new Set();
      this.filesLoadReactivesByPrUrl.set(n, s), s.add(i), (c => {
        if (r) return;
        let l = !1;
        const u = this.filesLoadRefreshGenerationByPrUrl.get(n) ?? 0;
        i.set(this._createPendingPullRequestFilesLoadState(n));
        const h = this._loadCachedPullRequestFiles(n),
          p = g => {
            r || l || !mXn(g) || (this.filesLoadRefreshGenerationByPrUrl.get(n) ?? 0) !== u || (l = !0, this.latestAppliedFilesByPrUrl.set(n, g), gXn(i, {
              status: "resolved",
              value: g
            }));
          };
        c?.skipCachedValue || h.then(p), this._fetchPullRequestFilesLoadState(n, () => !r && (this.filesLoadRefreshGenerationByPrUrl.get(n) ?? 0) === u).then(g => {
          if (!(r || (this.filesLoadRefreshGenerationByPrUrl.get(n) ?? 0) !== u)) {
            if (Ixm(g)) {
              h.then(f => {
                if (!(r || (this.filesLoadRefreshGenerationByPrUrl.get(n) ?? 0) !== u)) {
                  if (l = !0, g.status === "error") {
                    mXn(f) ? (this.latestAppliedFilesByPrUrl.set(n, f), i.set({
                      ...g,
                      fallback: f
                    })) : i.set(g);
                    return;
                  }
                  if (mXn(f)) {
                    this.latestAppliedFilesByPrUrl.set(n, f), gXn(i, {
                      status: "resolved",
                      value: f
                    });
                    return;
                  }
                  i.set(g.status === "resolved" && g.value === void 0 ? this._createPullRequestFilesErrorLoadState(n, new Error("Pull request files were unavailable.")) : g);
                }
              });
              return;
            }
            l = !0, gXn(i, g);
          }
        });
      })(t);
      const a = this;
      return {
        get value() {
          return i.value;
        },
        onChange(c) {
          return i.onChange(c);
        },
        dispose() {
          r = !0, s.delete(i), s.size === 0 && a.filesLoadReactivesByPrUrl.delete(n);
        }
      };
    }
    peekPullRequestFilesLoadState(e) {
      return this._createPendingPullRequestFilesLoadState(e.trim());
    }
    refreshPullRequestFiles(e, t) {
      const n = e.trim();
      if (!n) return;
      const i = (this.filesLoadRefreshGenerationByPrUrl.get(n) ?? 0) + 1;
      this.filesLoadRefreshGenerationByPrUrl.set(n, i);
      const r = i,
        s = this.filesLoadReactivesByPrUrl.get(n),
        o = this.latestAppliedFilesByPrUrl.get(n),
        a = this._loadCachedPullRequestFiles(n),
        c = l => {
          if (!(!mXn(l) || this.filesLoadRefreshGenerationByPrUrl.get(n) !== r) && (this.latestAppliedFilesByPrUrl.set(n, l), !!s)) for (const u of s) {
            if (this.filesLoadRefreshGenerationByPrUrl.get(n) !== r) return;
            gXn(u, {
              status: "resolved",
              value: l
            });
          }
        };
      if (s && s.size > 0) {
        for (const l of s) {
          const u = l.value;
          if (o === void 0 && (u.status === "error" || u.status === "retrying") && u.fallback === void 0) {
            l.set({
              status: "retrying",
              error: u.error
            });
            continue;
          }
          l.set(this._createPendingPullRequestFilesLoadState(n));
        }
        t?.skipCachedValue || a.then(c);
      }
      this._fetchPullRequestFilesLoadState(n, () => this.filesLoadRefreshGenerationByPrUrl.get(n) === r, !0).then(l => {
        if (this.filesLoadRefreshGenerationByPrUrl.get(n) === r) {
          if (Ixm(l)) {
            a.then(u => {
              if (this.filesLoadRefreshGenerationByPrUrl.get(n) === r) {
                if (mXn(u)) {
                  c(u);
                  return;
                }
                this._applyFilesLoadReactiveValue(n, l);
              }
            });
            return;
          }
          this._applyFilesLoadReactiveValue(n, l);
        }
      }).finally(() => {
        this.filesLoadRefreshGenerationByPrUrl.get(n) === r && !this.filesLoadReactivesByPrUrl.has(n) && this.filesLoadRefreshGenerationByPrUrl.delete(n);
      });
    }
    _createPendingPullRequestFilesLoadState(e) {
      const t = this.latestAppliedFilesByPrUrl.get(e);
      return t !== void 0 ? {
        status: "pending",
        fallback: t
      } : {
        status: "pending"
      };
    }
    async _loadCachedPullRequestFiles(e) {
      try {
        return await this.pullRequestCacheService.loadPullRequestFiles(e);
      } catch {
        return this.latestAppliedFilesByPrUrl.get(e);
      }
    }
    async _fetchPullRequestFilesLoadState(e, t = () => !0, n = !1) {
      try {
        const i = await this._fetchPullRequestFiles(e, n);
        if (i !== void 0) {
          if (!t()) return {
            status: "resolved",
            value: this.latestAppliedFilesByPrUrl.get(e)
          };
          try {
            this.pullRequestCacheService.savePullRequestFiles(e, i);
          } catch {}
          return this.latestAppliedFilesByPrUrl.set(e, i), {
            status: "resolved",
            value: i
          };
        }
        return this._createPullRequestFilesErrorLoadState(e, new Error("Pull request files were unavailable."));
      } catch (i) {
        return this._createPullRequestFilesErrorLoadState(e, i);
      }
    }
    _createPullRequestFilesErrorLoadState(e, t) {
      const n = Ubm(t),
        i = this.latestAppliedFilesByPrUrl.get(e);
      return i !== void 0 ? {
        status: "error",
        error: n,
        fallback: i
      } : {
        status: "error",
        error: n
      };
    }
    _applyFilesLoadReactiveValue(e, t) {
      const n = this.filesLoadReactivesByPrUrl.get(e);
      if (n) for (const i of n) gXn(i, t);
    }
    getPullRequestFiles(e, t) {
      const n = this.getPullRequestFilesLoadState(e, t),
        i = new zd(this._toPromiseStateFromFilesLoadState(n.value)),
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
    _toPromiseStateFromFilesLoadState(e) {
      switch (e.status) {
        case "pending":
          return e.fallback !== void 0 ? Ob.resolved(e.fallback) : Ob.pending();
        case "retrying":
          return e.fallback !== void 0 ? Ob.resolved(e.fallback) : Ob.pending();
        case "resolved":
          return Ob.resolved(e.value);
        case "error":
          return e.fallback !== void 0 ? Ob.resolved(e.fallback) : Ob.pending();
        default:
          return e;
      }
    }
    async fetchPullRequestFilesOnce(e) {
      const t = e.trim();
      if (t) return this._fetchPullRequestFiles(t);
    }
    async fetchPullRequestCodeownersOnce(e, t, n) {
      const i = e.trim(),
        r = [...new Set(t.map(c => c.replace(/^\/+/, "").trim()).filter(c => c.length > 0))];
      if (!i || r.length === 0) return new Map();
      const s = tO(await this.scmBackendClient.get(), "scm"),
        o = await this._runScmCall("getPullRequestCodeowners", "pr_diff_view", i, c => s.getPullRequestCodeowners({
          prUrl: i,
          paths: r,
          skipCache: n?.skipCache ?? !1
        }, c)),
        a = new Map();
      for (const c of o.entries ?? []) {
        const l = c.path.replace(/^\/+/, "");
        a.set(l, c.owners ?? []);
      }
      for (const c of r) a.has(c) || a.set(c, []);
      return a;
    }
    async fetchPullRequestFileContentsOnce(e, t) {
      const n = e.prUrl.trim(),
        i = e.path.replace(/^\/+/, "").trim(),
        r = e.ref.trim();
      if (!n || !i || !r) return {
        status: "unavailable"
      };
      const s = tO(await this.scmBackendClient.get(), "scm"),
        o = await this._runScmCall("getPullRequestFileContents", "pr_diff_view", n, a => s.getPullRequestFileContents({
          prUrl: n,
          path: i,
          ref: r,
          ...(e.maxBytes !== void 0 ? {
            maxBytes: e.maxBytes
          } : {})
        }, a), t?.signal);
      if (o.status === Cjt.OK) return {
        status: "ok",
        contentBase64: o.contentBase64
      };
      if (o.status === Cjt.NOT_FOUND || o.status === Cjt.TOO_LARGE || o.status === Cjt.NOT_SUPPORTED) return {
        status: "unavailable"
      };
      throw new Error(`SCM file-content request failed with status ${o.status}`);
    }
    getBranchComparison(e, t) {
      return this._createReactiveRequestWithCache(async () => {}, () => this._fetchBranchComparison(e), () => {}, void 0, t);
    }
    async markPullRequestReady(e) {
      const t = tO(await this.scmBackendClient.get(), "scm"),
        n = await this._runScmCall("makePullRequestReady", "pr_tab_refresh", e, r => t.makePullRequestReady({
          prUrl: e
        }, r));
      if (!n.success) throw new Error(n.error || "Failed to mark pull request as ready");
      this._clearPendingMetadataOverride(e);
      const i = this.latestAppliedMetadataByPrUrl.get(e);
      if (i) {
        const r = {
          ...i,
          isDraft: !1,
          mergeStateStatus: "UNKNOWN",
          viewerCanEnableAutoMerge: void 0,
          mergeStatusDegradedByRateLimit: void 0
        };
        this.latestAppliedMetadataByPrUrl.set(e, r);
        try {
          this.pullRequestCacheService.savePullRequestMetadata(e, r);
        } catch {}
        const s = this.metadataReactivesByPrUrl.get(e);
        for (const o of s ?? []) o.set(Ob.resolved(r));
      }
      await this._refreshMetadataReactiveValue(e, {
        skipCache: !0
      });
    }
    async updatePullRequestTitle(e) {
      const t = e.prUrl.trim(),
        n = e.title.trim();
      if (!t) throw new Error("Pull request URL is required");
      if (!n) throw new Error("Pull request title is required");
      const i = this.latestAppliedMetadataByPrUrl.get(t);
      this._applyPullRequestTitleMetadataOverride(t, n);
      const r = tO(await this.scmBackendClient.get(), "scm");
      let s;
      try {
        s = await this._runScmCall("updatePullRequestTitle", "pr_tab_refresh", t, o => r.updatePullRequestTitle({
          prUrl: t,
          title: n
        }, o));
      } catch (o) {
        throw this.locallyAppliedTitleByPrUrl.delete(t), i && this._applyPullRequestTitleMetadataOverride(t, i.title), o;
      }
      if (!s.success) throw this.locallyAppliedTitleByPrUrl.delete(t), i && this._applyPullRequestTitleMetadataOverride(t, i.title), new Error(s.error || "Failed to update pull request title");
      try {
        await this._refreshMetadataReactiveValue(t, {
          skipCache: !0
        });
      } catch {}
    }
    async mergePullRequest(e, t, n) {
      const i = tO(await this.scmBackendClient.get(), "scm"),
        r = await this._runScmCall("mergePullRequest", "pr_tab_refresh", e, a => i.mergePullRequest({
          prUrl: e,
          mergeMethod: this._toScmMergeMethod(t),
          useMergeQueue: n?.useMergeQueue ?? !1
        }, a));
      if (!r.success) throw new Error(r.error || "Failed to merge pull request");
      const s = r.wasEnqueued ? Dor(r.mergeQueue) : void 0,
        o = r.wasEnqueued ? QOo(e, s) : void 0;
      return o !== void 0 ? this.markPendingMergeQueueState(o, !0, {
        rereadByCaller: e,
        mergeQueue: s
      }) : this._applyPendingMetadataOverride(e, {
        isMerged: !0,
        state: "merged"
      }), await this._refreshMetadataReactiveValue(e, {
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
    async closePullRequest(e) {
      const t = tO(await this.scmBackendClient.get(), "scm"),
        n = await this._runScmCall("closePullRequest", "pr_tab_refresh", e, i => t.closePullRequest({
          prUrl: e
        }, i));
      if (!n.success) throw new Error(n.error || "Failed to close pull request");
      this._clearPendingMetadataOverride(e), await this._refreshMetadataReactiveValue(e, {
        skipCache: !0
      });
    }
    async reopenPullRequest(e) {
      const t = tO(await this.scmBackendClient.get(), "scm"),
        n = await this._runScmCall("reopenPullRequest", "pr_tab_refresh", e, i => t.reopenPullRequest({
          prUrl: e
        }, i));
      if (!n.success) throw new Error(n.error || "Failed to reopen pull request");
      this._clearPendingMetadataOverride(e), await this._refreshMetadataReactiveValue(e, {
        skipCache: !0
      });
    }
    async enablePullRequestAutoMerge(e, t) {
      const n = tO(await this.scmBackendClient.get(), "scm"),
        i = await this._runScmCall("enablePullRequestAutoMerge", "pr_tab_refresh", e, s => n.enablePullRequestAutoMerge({
          prUrl: e,
          mergeMethod: this._toScmMergeMethod(t)
        }, s));
      if (!i.success) {
        if (this._isAutoMergeAlreadyEnabledResponse(i.error)) {
          this._applyPendingMetadataOverride(e, {
            isAutoMergeEnabled: !0
          });
          return;
        }
        const s = new Error(i.error || "Failed to enable pull request auto-merge");
        throw this._notifyDevAboutScmError("enablePullRequestAutoMerge", e, s), s;
      }
      this._applyPendingMetadataOverride(e, {
        isAutoMergeEnabled: !0
      }), await this._refreshMetadataReactiveValue(e, {
        skipCache: !0
      });
      const r = this.latestAppliedMetadataByPrUrl.get(e)?.isAutoMergeEnabled;
      r !== !0 && (this._notifyDevAboutScmError("enablePullRequestAutoMerge", e, new Error(`Enable auto-merge returned success, but refreshed metadata still reports auto-merge as ${String(r)}.`)), this._applyPendingMetadataOverride(e, {
        isAutoMergeEnabled: !0
      }));
    }
    async disablePullRequestAutoMerge(e) {
      const t = tO(await this.scmBackendClient.get(), "scm"),
        n = await this._runScmCall("disablePullRequestAutoMerge", "pr_tab_refresh", e, r => t.disablePullRequestAutoMerge({
          prUrl: e
        }, r));
      if (!n.success) {
        if (this._isAutoMergeNotEnabledResponse(n.error)) {
          this._applyPendingMetadataOverride(e, {
            isAutoMergeEnabled: !1
          });
          return;
        }
        const r = new Error(n.error || "Failed to disable pull request auto-merge");
        throw this._notifyDevAboutScmError("disablePullRequestAutoMerge", e, r), r;
      }
      this._applyPendingMetadataOverride(e, {
        isAutoMergeEnabled: !1
      }), await this._refreshMetadataReactiveValue(e, {
        skipCache: !0
      });
      const i = this.latestAppliedMetadataByPrUrl.get(e)?.isAutoMergeEnabled;
      i !== !1 && (this._notifyDevAboutScmError("disablePullRequestAutoMerge", e, new Error(`Disable auto-merge returned success, but refreshed metadata still reports auto-merge as ${String(i)}.`)), this._applyPendingMetadataOverride(e, {
        isAutoMergeEnabled: !1
      }));
    }
    async removePullRequestFromMergeQueue(e) {
      const t = tO(await this.scmBackendClient.get(), "scm"),
        n = await this._runScmCall("removePullRequestFromMergeQueue", "pr_tab_refresh", e, s => t.removePullRequestFromMergeQueue({
          prUrl: e
        }, s));
      if (!n.success) {
        const s = new Error(n.error || "Failed to remove pull request from merge queue");
        throw this._notifyDevAboutScmError("removePullRequestFromMergeQueue", e, s), s;
      }
      const i = Dor(n.mergeQueue),
        r = QOo(e, i);
      return this.markPendingMergeQueueState(r, !1, {
        rereadByCaller: e,
        mergeQueue: i
      }), await this._refreshMetadataReactiveValue(e, {
        skipCache: !0
      }), r;
    }
    markPendingMergeQueueState(e, t, n) {
      const i = new Set(e.map(Sw).filter(l => l !== "")),
        r = new Set();
      for (const l of [...this.metadataReactivesByPrUrl.keys(), ...this.latestAppliedMetadataByPrUrl.keys()]) i.has(Sw(l)) && r.add(l);
      const s = Date.now() + ssk,
        o = n?.mergeQueue;
      for (const l of r) this._applyPendingMetadataOverride(l, o === void 0 ? {
        isInMergeQueue: t
      } : {
        isInMergeQueue: t,
        mergeQueue: o
      }), this.mergeQueuePinExpiresAtByPrUrl.set(l, s);
      const a = n?.rereadByCaller === void 0 ? void 0 : Sw(n.rereadByCaller),
        c = [...r].filter(l => Sw(l) !== a);
      c.length > 0 && this.getPullRequestMetadataBatch(c, {
        skipCache: !0,
        callsite: "pr_tab_refresh"
      }).catch(() => {});
    }
    markPendingAutoMergeIntent(e, t) {
      const n = e.trim();
      !n || this.latestAppliedMetadataByPrUrl.get(n)?.isAutoMergeEnabled === t || this._applyPendingMetadataOverride(n, {
        isAutoMergeEnabled: t
      });
    }
    _applyPendingMetadataOverride(e, t) {
      this.pendingMetadataOverrideByPrUrl.set(e, t);
      const n = this.latestAppliedMetadataByPrUrl.get(e);
      if (!n) return;
      const i = this._applyMetadataPatch(n, t);
      if (i === n) return;
      this.latestAppliedMetadataByPrUrl.set(e, i);
      try {
        this.pullRequestCacheService.savePullRequestMetadata(e, i);
      } catch {}
      const r = this.metadataReactivesByPrUrl.get(e);
      for (const s of r ?? []) s.set(Ob.resolved(i));
    }
    _clearPendingMetadataOverride(e) {
      this.pendingMetadataOverrideByPrUrl.delete(e), this.mergeQueuePinExpiresAtByPrUrl.delete(e);
    }
    _applyMetadataPatch(e, t) {
      for (const n of Object.keys(t)) if (n !== "mergeQueue" && e[n] !== t[n]) return {
        ...e,
        ...t
      };
      return e;
    }
    _applyPullRequestTitleMetadataOverride(e, t) {
      const n = this.latestAppliedMetadataByPrUrl.get(e);
      if (!n) return;
      const i = n.title === t ? n : {
        ...n,
        title: t
      };
      this.locallyAppliedTitleByPrUrl.set(e, t), this.latestAppliedMetadataByPrUrl.set(e, i);
      try {
        this.pullRequestCacheService.savePullRequestMetadata(e, i);
      } catch {}
      const r = this.metadataReactivesByPrUrl.get(e);
      for (const s of r ?? []) s.set(Ob.resolved(i));
    }
    _isAutoMergeAlreadyEnabledResponse(e) {
      return e?.toLowerCase().includes("auto-merge is already enabled") === !0;
    }
    _isAutoMergeNotEnabledResponse(e) {
      return e?.toLowerCase().includes("auto-merge is not enabled") === !0;
    }
    async getPullRequestChecks(e, t) {
      const n = e.trim();
      if (!n) return;
      const i = tO(await this.scmBackendClient.get(), "scm");
      return (await this._runScmCall("getPullRequestChecks", "pr_status_pill", n, s => i.getPullRequestChecks({
        prUrl: n,
        skipCache: t?.skipCache ?? !1
      }, s))).checkStatus;
    }
    async getPullRequestTimelineEvents(e, t) {
      const n = e.trim();
      if (!n) return;
      const i = tO(await this.scmBackendClient.get(), "scm"),
        r = await this._runScmCall("getSCMPullRequestTimelineEvents", t?.callsite ?? "pr_tab_init", n, s => i.getSCMPullRequestTimelineEvents({
          prUrl: n,
          ...(t?.page !== void 0 ? {
            page: t.page
          } : {}),
          skipCache: t?.skipCache ?? !1
        }, s), t?.signal);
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