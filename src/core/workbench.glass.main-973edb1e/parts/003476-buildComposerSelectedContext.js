async buildComposerSelectedContext(t, e, n) {
      var i = [];
      try {
        const a = CK(i, Oy(t.withName("buildComposerSelectedContext"))).ctx,
          l = e.data.composerId,
          c = n?.bubble ?? this._composerDataService.getLastHumanBubble(e),
          u = c?.context ?? Ly(),
          d = this._experimentService.checkFeatureGate("x-chat-context", {
            disableExposureLog: !0
          }),
          h = this._gatherCodeSelections(u),
          p = this._gatherExternalLinks(u),
          f = gRb,
          g = this._gatherGitPRDiffSelections(u),
          _ = this._gatherBrowserSelections(u),
          b = n?.disableIdeState === !0 ? Promise.resolve(void 0) : this._buildIdeState(a, l),
          y = this._gatherDocumentSelections(u),
          S = this._gatherVideoSelections(u),
          [k, w, T, I, A, P, M, N, O, U, j, $] = await Promise.all([this._gatherTerminalSelections(a, u), b, this._gatherImageSelections(a, u, l), this._gatherCursorRules(a, u, e.data.workspaceIdentifier), this._gatherCursorCommands(a, u, c?.text ?? "", l), this._gatherSubagentSelections(u, e.data.workspaceIdentifier), this._gatherGitDiff(a, u, l), this._gatherGitDiffFromBranchToMain(a, u, l), this._gatherGitCommits(a, u, l), Promise.resolve([]), this._gatherPlans(a, u), d ? this._gatherRecentAgentsContext(a, l) : Promise.resolve(void 0)]),
          H = I.selected,
          W = A.selected,
          z = P.selected;
        n?.trackSubmittedSlashSubjects === !0 && this._trackSubmittedSlashSubjects(l, [...I.submittedSlashSubjects, ...A.submittedSlashSubjects, ...P.submittedSlashSubjects]);
        const K = [...h, ...j],
          G = w ? new xTr({
            data: {
              case: "ideState",
              value: w
            }
          }) : void 0,
          Y = new Xse({
            selectedImages: T,
            selectedDocuments: y,
            selectedVideos: S,
            invocationContext: G,
            codeSelections: K,
            terminalSelections: k,
            externalLinks: p,
            cursorRules: H,
            cursorCommands: W,
            gitDiff: M,
            gitDiffFromBranchToMain: N,
            gitCommits: O,
            selectedPullRequests: U,
            documentations: f,
            recentAgentsContext: $,
            gitPrDiffSelections: g,
            selectedSubagents: z,
            selectedBrowsers: _,
            extraContext: [...(u.extraContext ?? [])],
            selectedAgenticGitAction: n?.diffTabGitAction ? new Fte({
              ...n.diffTabGitAction,
              pathToTemplateFile: this._pathToPullRequestTemplateFile,
              pathToTemplateDir: this._pathToPullRequestTemplateDir
            }) : void 0
          });
        return (U.length > 0 || g.length > 0) && this._analyticsService.trackEvent("pr_review.message_sent_with_pr_context"), Y;
      } catch (o) {
        var r = o,
          s = !0;
      } finally {
        Wee(i, r, s);
      }
    }
    _buildHeadersWithBlobEncryptionKey(t, e) {
      return ems(t?.blobEncryptionKey, e);
    }
    shouldSuppressSubagentProgressUpdateTool(t) {
      return t?.subagentInfo?.forkedFromComposerId !== void 0 && t.subagentInfo.forkedFromComposerId === t.subagentInfo.parentComposerId;
    }
    async _startMissingLocalExtensionHostsBounded(t) {
      const e = AbortSignal.timeout(lPn),
        n = AbortSignal.any([t, e]),
        i = this._extensionService.startMissingLocalExtensionHosts();
      i.catch(() => {}), await new Promise((r, s) => {
        const o = () => {
          s(t.aborted ? new Mc() : TsI());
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
        const e = this._agentHostProviderService.getRegistrationDiagnostics?.();
        return e === void 0 ? void 0 : e.state === "fulfilled" ? "ready" : e.reason === "never_registered" ? "never_registered" : "unregistered";
      }
      const t = this._agentExecProviderService.getProviderWaitDiagnostics();
      return t.legacyState === "fulfilled" ? "ready" : t.legacyGeneration === 0 ? "never_registered" : "unregistered";
    }
    _isOwnRequestContextEnabled() {
      return pRb(this._cursorAgentHostEnablementService, this._experimentService);
    }
    async _pushOwnRequestContextOverlay(t) {
      try {
        const e = await dRb({
          ctx: t.ctx,
          composerHandle: t.composerHandle,
          composerId: t.composerId,
          instantiationService: this._instantiationService,
          composerModesService: this._composerModesService,
          composerEffectiveAllowlistService: this._composerEffectiveAllowlistService
        });
        await this._agentHostProviderService.offerRequestContextOverlay?.(t.requestId, e.toBinary());
      } catch (e) {
        this._composerLogService.warn(`[own-request-context] overlay push failed for ${t.requestId}; the host will run on the base`, e);
      }
    }
    async _waitForPushRequestContextProviderRegistration(t, e) {
      var n = [];
      try {
        if (this._isOwnRequestContextEnabled() || !this._pushRequestContextService.getPushRequestContextEnabled()) return;
        const s = CK(n, Oy(t.withName("waitForPushRequestContextProviderRegistration")));
        if (this._cursorAgentHostEnablementService.isCursorAgentHostEnabled()) {
          await this._waitForAgentHostBridgeBounded(s, e);
          return;
        }
        const o = e === void 0 ? s.ctx.signal : AbortSignal.any([s.ctx.signal, e]);
        try {
          await this._agentExecProviderService.waitForProviderRegistration(o, s.ctx);
        } catch (a) {
          throw e?.aborted && !Ra(a) ? new Mc() : a;
        }
      } catch (s) {
        var i = s,
          r = !0;
      } finally {
        Wee(n, i, r);
      }
    }
    async _waitForAgentHostBridgeBounded(t, e) {
      const n = e === void 0 ? t.ctx.signal : AbortSignal.any([t.ctx.signal, e]);
      try {
        await this._waitForAgentHostBridgeBoundedInner(t, n);
      } catch (i) {
        throw n.aborted && !Ra(i) ? new Mc() : i;
      }
    }
    async _waitForAgentHostBridgeBoundedInner(t, e) {
      const n = ISl(this._experimentService);
      await xSl({
        providerService: this._agentHostProviderService,
        signal: e,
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
          t.span.setAttribute("error.type", "AGENT_HOST_BRIDGE_TIMEOUT"), t.span.setAttribute("agent_host.registration_state", r?.state ?? "unknown"), t.span.setAttribute("agent_host.registration_generation", String(r?.generation ?? -1)), t.span.setAttribute("agent_host.ms_since_last_registration_change", String(r?.msSinceLastChange ?? -1)), t.span.setAttribute("agent_host.registration_reason", r?.reason ?? "unknown"), t.span.setAttribute("agent_host.wait_attempts", String(i.attempts)), this._structuredLogService.error("composer", "Agent host bridge registration wait exhausted before the send left the client", void 0, {
            attempts: i.attempts,
            totalWaitMs: i.totalWaitMs,
            registrationState: r?.state ?? "unknown",
            registrationReason: r?.reason ?? "unknown",
            registrations: r?.registrations ?? -1,
            msSinceLastRegistrationChange: r?.msSinceLastChange ?? -1
          }), this._metricsService.increment({
            stat: "cursor.agent_host.provider_wait_timeout",
            tags: i9f("pre_network", r)
          });
        }
      });
    }
    async buildComposerRequestContext(t, e, n) {
      var i = [];
      try {
        const o = CK(i, Oy(t.withName("buildComposerRequestContext"))),
          a = o.ctx;
        if (this._environmentService.enableSmokeTestDriver) return new hZ();
        const l = this._composerIdToAccessor.get(e);
        if (!l) throw new Error(`No remote accessor found for session: ${e}`);
        const c = l.get(gPe),
          u = this._composerDataService.getComposerDataIfLoaded(e),
          d = this._workspaceContextService.getWorkspace(),
          h = EKt(d),
          p = EsI(u?.workspaceIdentifier, h, this._workspaceMetadataService);
        this._pushRequestContextService.getPushRequestContextEnabled() && o.span.setAttribute("push_req_context_version", 2);
        let f;
        if (!this._cursorAgentHostEnablementService.isCursorAgentHostEnabled()) f = await c.execute(a, new Utt({
          notesSessionId: e,
          workspaceId: p
        }), n?.requestId ? {
          execId: n.requestId
        } : void 0);else {
          const _ = n?.signal === void 0 ? a.signal : AbortSignal.any([a.signal, n.signal]),
            b = c.execute(a, new Utt({
              notesSessionId: e,
              workspaceId: p
            }), n?.requestId ? {
              execId: n.requestId
            } : void 0);
          b.catch(() => {}), f = await new Promise((y, S) => {
            const k = () => S(Ra(_.reason) ? _.reason : new Mc());
            if (_.aborted) {
              k();
              return;
            }
            _.addEventListener("abort", k, {
              once: !0
            }), b.then(w => {
              _.removeEventListener("abort", k), y(w);
            }, w => {
              _.removeEventListener("abort", k), S(w);
            });
          });
        }
        if (f.result.case !== "success") throw new Error(`Failed to get request context: ${f.result.case}`);
        const g = f.result.value.requestContext;
        if (!g) throw new Error("Request context is undefined");
        return g;
      } catch (o) {
        var r = o,
          s = !0;
      } finally {
        Wee(i, r, s);
      }
    }
    async _gatherRequestContextWithStaleFallback(t, e, n) {
      const i = e.composerId,
        r = Kr0(this._composerModesService, this._composerEffectiveAllowlistService, i),
        s = this._requestContextSnapshots.beginGather(i),
        o = Date.now(),
        a = {
          superseded: !1
        },
        l = this.buildComposerRequestContext(t.with(z_l, a), i, {
          requestId: n.requestId,
          signal: n.signal
        });
      l.then(p => this._requestContextSnapshots.record(i, s, p, o, r), () => {});
      const {
          deadlineMs: c,
          maxStaleAgeMs: u
        } = Vr0(this._experimentService),
        h = await Xr0(l, () => e.data.recentlyAddedPlugin ? void 0 : this._requestContextSnapshots.lookup(i, r, u), c);
      return h.stale && (a.superseded = !0, Wae(t)?.setAttribute("request_context.stale_age_ms", h.staleAgeMs), this._metricsService.increment({
        stat: "composer.submitChat.requestContextStaleFallback",
        tags: n.metricTags
      }), this._structuredLogService.info("composer", "Request context gather missed its deadline; using the previous turn's context", {
        composerId: i,
        deadlineMs: c,
        staleAgeMs: h.staleAgeMs
      })), h;
    }