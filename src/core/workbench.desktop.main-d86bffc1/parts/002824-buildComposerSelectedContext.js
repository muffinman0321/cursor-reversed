async buildComposerSelectedContext(e, t, n) {
      var i = [];
      try {
        const a = g7(i, qv(e.withName("buildComposerSelectedContext"))).ctx,
          c = t.data.composerId,
          l = n?.bubble ?? this._composerDataService.getLastHumanBubble(t),
          u = l?.context ?? zS(),
          h = this._experimentService.checkFeatureGate("x-chat-context", {
            disableExposureLog: !0
          }),
          p = this._gatherCodeSelections(u),
          g = this._gatherExternalLinks(u),
          f = FSm,
          v = this._gatherGitPRDiffSelections(u),
          b = this._gatherBrowserSelections(u),
          y = n?.disableIdeState === !0 ? Promise.resolve(void 0) : this._buildIdeState(a, c),
          w = this._gatherDocumentSelections(u),
          E = this._gatherVideoSelections(u),
          [x, A, M, D, L, O, F, H, B, G, j, q] = await Promise.all([this._gatherTerminalSelections(a, u), y, this._gatherImageSelections(a, u, c), this._gatherCursorRules(a, u, t.data.workspaceIdentifier), this._gatherCursorCommands(a, u, l?.text ?? "", c), this._gatherSubagentSelections(u, t.data.workspaceIdentifier), this._gatherGitDiff(a, u, c), this._gatherGitDiffFromBranchToMain(a, u, c), this._gatherGitCommits(a, u, c), Promise.resolve([]), this._gatherPlans(a, u), h ? this._gatherRecentAgentsContext(a, c) : Promise.resolve(void 0)]),
          z = D.selected,
          Y = L.selected,
          Z = O.selected;
        n?.trackSubmittedSlashSubjects === !0 && this._trackSubmittedSlashSubjects(c, [...D.submittedSlashSubjects, ...L.submittedSlashSubjects, ...O.submittedSlashSubjects]);
        const X = [...p, ...j],
          K = A ? new EGi({
            data: {
              case: "ideState",
              value: A
            }
          }) : void 0,
          Q = new Ste({
            selectedImages: M,
            selectedDocuments: w,
            selectedVideos: E,
            invocationContext: K,
            codeSelections: X,
            terminalSelections: x,
            externalLinks: g,
            cursorRules: z,
            cursorCommands: Y,
            gitDiff: F,
            gitDiffFromBranchToMain: H,
            gitCommits: B,
            selectedPullRequests: G,
            documentations: f,
            recentAgentsContext: q,
            gitPrDiffSelections: v,
            selectedSubagents: Z,
            selectedBrowsers: b,
            extraContext: [...(u.extraContext ?? [])],
            selectedAgenticGitAction: n?.diffTabGitAction ? new t2n({
              ...n.diffTabGitAction,
              pathToTemplateFile: this._pathToPullRequestTemplateFile,
              pathToTemplateDir: this._pathToPullRequestTemplateDir
            }) : void 0
          });
        return (G.length > 0 || v.length > 0) && this._analyticsService.trackEvent("pr_review.message_sent_with_pr_context"), Q;
      } catch (o) {
        var r = o,
          s = !0;
      } finally {
        Cj(i, r, s);
      }
    }
    _buildHeadersWithBlobEncryptionKey(e, t) {
      return Ysr(e?.blobEncryptionKey, t);
    }
    shouldSuppressSubagentProgressUpdateTool(e) {
      return e?.subagentInfo?.forkedFromComposerId !== void 0 && e.subagentInfo.forkedFromComposerId === e.subagentInfo.parentComposerId;
    }
    async _startMissingLocalExtensionHostsBounded(e) {
      const t = AbortSignal.timeout(rYt),
        n = AbortSignal.any([e, t]),
        i = this._extensionService.startMissingLocalExtensionHosts();
      i.catch(() => {}), await new Promise((r, s) => {
        const o = () => {
          s(e.aborted ? new Ml() : Y7S());
        };
        if (n.aborted) {
          o();
          return;
        }
        n.addEventListener("abort", o, {
          once: !0
        }), i.then(() => {
          n.removeEventListener("abort", o), r();
        }, a => {
          n.removeEventListener("abort", o), s(a);
        });
      });
    }
    getExecRuntimeState() {
      if (this._cursorAgentHostEnablementService.isCursorAgentHostEnabled()) {
        const t = this._agentHostProviderService.getRegistrationDiagnostics?.();
        return t === void 0 ? void 0 : t.state === "fulfilled" ? "ready" : t.reason === "never_registered" ? "never_registered" : "unregistered";
      }
      const e = this._agentExecProviderService.getProviderWaitDiagnostics();
      return e.legacyState === "fulfilled" ? "ready" : e.legacyGeneration === 0 ? "never_registered" : "unregistered";
    }
    _isOwnRequestContextEnabled() {
      return LSm(this._cursorAgentHostEnablementService, this._experimentService);
    }
    async _pushOwnRequestContextOverlay(e) {
      try {
        const t = await DSm({
          ctx: e.ctx,
          composerHandle: e.composerHandle,
          composerId: e.composerId,
          instantiationService: this._instantiationService,
          composerModesService: this._composerModesService,
          composerEffectiveAllowlistService: this._composerEffectiveAllowlistService
        });
        await this._agentHostProviderService.offerRequestContextOverlay?.(e.requestId, t.toBinary());
      } catch (t) {
        this._composerLogService.warn(`[own-request-context] overlay push failed for ${e.requestId}; the host will run on the base`, t);
      }
    }
    async _waitForPushRequestContextProviderRegistration(e, t) {
      var n = [];
      try {
        if (this._isOwnRequestContextEnabled() || !this._pushRequestContextService.getPushRequestContextEnabled()) return;
        const s = g7(n, qv(e.withName("waitForPushRequestContextProviderRegistration")));
        if (this._cursorAgentHostEnablementService.isCursorAgentHostEnabled()) {
          await this._waitForAgentHostBridgeBounded(s, t);
          return;
        }
        const o = t === void 0 ? s.ctx.signal : AbortSignal.any([s.ctx.signal, t]);
        try {
          await this._agentExecProviderService.waitForProviderRegistration(o, s.ctx);
        } catch (a) {
          throw t?.aborted && !Ia(a) ? new Ml() : a;
        }
      } catch (s) {
        var i = s,
          r = !0;
      } finally {
        Cj(n, i, r);
      }
    }
    async _waitForAgentHostBridgeBounded(e, t) {
      const n = t === void 0 ? e.ctx.signal : AbortSignal.any([e.ctx.signal, t]);
      try {
        await this._waitForAgentHostBridgeBoundedInner(e, n);
      } catch (i) {
        throw n.aborted && !Ia(i) ? new Ml() : i;
      }
    }
    async _waitForAgentHostBridgeBoundedInner(e, t) {
      const n = _Oo(this._experimentService);
      await bOo({
        providerService: this._agentHostProviderService,
        signal: t,
        ...(this._agentHostBridgeWaitBudgetsForTest ?? {
          initialTimeoutMs: n.initialTimeoutMs,
          retryTimeoutMs: n.retryTimeoutMs,
          maxAttempts: n.maxAttempts
        }),
        onRetryPhaseEntered: () => {
          this._structuredLogService.warn("composer", "Agent host bridge not registered within the initial wait; retrying before failing the send");
        },
        onExhausted: i => {
          const r = this._agentHostProviderService.getRegistrationDiagnostics?.();
          e.span.setAttribute("error.type", "AGENT_HOST_BRIDGE_TIMEOUT"), e.span.setAttribute("agent_host.registration_state", r?.state ?? "unknown"), e.span.setAttribute("agent_host.registration_generation", String(r?.generation ?? -1)), e.span.setAttribute("agent_host.ms_since_last_registration_change", String(r?.msSinceLastChange ?? -1)), e.span.setAttribute("agent_host.registration_reason", r?.reason ?? "unknown"), e.span.setAttribute("agent_host.wait_attempts", String(i.attempts)), this._structuredLogService.error("composer", "Agent host bridge registration wait exhausted before the send left the client", void 0, {
            attempts: i.attempts,
            totalWaitMs: i.totalWaitMs,
            registrationState: r?.state ?? "unknown",
            registrationReason: r?.reason ?? "unknown",
            registrations: r?.registrations ?? -1,
            msSinceLastRegistrationChange: r?.msSinceLastChange ?? -1
          }), this._metricsService.increment({
            stat: "cursor.agent_host.provider_wait_timeout",
            tags: IHh("pre_network", r)
          });
        }
      });
    }
    async buildComposerRequestContext(e, t, n) {
      var i = [];
      try {
        const o = g7(i, qv(e.withName("buildComposerRequestContext"))),
          a = o.ctx;
        if (this._environmentService.enableSmokeTestDriver) return new DG();
        const c = this._composerIdToAccessor.get(t);
        if (!c) throw new Error(`No remote accessor found for session: ${t}`);
        const l = c.get(Ibe),
          u = this._composerDataService.getComposerDataIfLoaded(t),
          h = this._workspaceContextService.getWorkspace(),
          p = Pnr(h),
          g = X7S(u?.workspaceIdentifier, p, this._workspaceMetadataService);
        this._pushRequestContextService.getPushRequestContextEnabled() && o.span.setAttribute("push_req_context_version", 2);
        let f;
        if (!this._cursorAgentHostEnablementService.isCursorAgentHostEnabled()) f = await l.execute(a, new I8e({
          notesSessionId: t,
          workspaceId: g
        }), n?.requestId ? {
          execId: n.requestId
        } : void 0);else {
          const b = n?.signal === void 0 ? a.signal : AbortSignal.any([a.signal, n.signal]),
            y = l.execute(a, new I8e({
              notesSessionId: t,
              workspaceId: g
            }), n?.requestId ? {
              execId: n.requestId
            } : void 0);
          y.catch(() => {}), f = await new Promise((w, E) => {
            const x = () => E(Ia(b.reason) ? b.reason : new Ml());
            if (b.aborted) {
              x();
              return;
            }
            b.addEventListener("abort", x, {
              once: !0
            }), y.then(A => {
              b.removeEventListener("abort", x), w(A);
            }, A => {
              b.removeEventListener("abort", x), E(A);
            });
          });
        }
        if (f.result.case !== "success") throw new Error(`Failed to get request context: ${f.result.case}`);
        const v = f.result.value.requestContext;
        if (!v) throw new Error("Request context is undefined");
        return v;
      } catch (o) {
        var r = o,
          s = !0;
      } finally {
        Cj(i, r, s);
      }
    }
    async _gatherRequestContextWithStaleFallback(e, t, n) {
      const i = t.composerId,
        r = xP_(this._composerModesService, this._composerEffectiveAllowlistService, i),
        s = this._requestContextSnapshots.beginGather(i),
        o = Date.now(),
        a = {
          superseded: !1
        },
        c = this.buildComposerRequestContext(e.with(LPo, a), i, {
          requestId: n.requestId,
          signal: n.signal
        });
      c.then(g => this._requestContextSnapshots.record(i, s, g, o, r), () => {});
      const {
          deadlineMs: l,
          maxStaleAgeMs: u
        } = IP_(this._experimentService),
        p = await RP_(c, () => t.data.recentlyAddedPlugin ? void 0 : this._requestContextSnapshots.lookup(i, r, u), l);
      return p.stale && (a.superseded = !0, mZ(e)?.setAttribute("request_context.stale_age_ms", p.staleAgeMs), this._metricsService.increment({
        stat: "composer.submitChat.requestContextStaleFallback",
        tags: n.metricTags
      }), this._structuredLogService.info("composer", "Request context gather missed its deadline; using the previous turn's context", {
        composerId: i,
        deadlineMs: l,
        staleAgeMs: p.staleAgeMs
      })), p;
    }