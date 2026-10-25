showTeamHooksFirstTimeNotification(t) {
      if (this.hasShownTeamHooksNotification) return;
      const e = `cursorHooks/teamHooksNotificationShown_${t}`;
      if (this.storageService.getBoolean(e, -1, !1)) {
        this.hasShownTeamHooksNotification = !0;
        return;
      }
      this.hasShownTeamHooksNotification = !0, this.storageService.store(e, !0, -1, 1), this.notificationService.prompt(ii.Info, "Your team admin has configured managed hooks, and Cursor is importing them now. These scripts run during agent workflows for security and observability.", [{
        label: "OK",
        run: () => {}
      }, {
        label: "View Hooks",
        run: () => {
          this.logger.logInfo("User chose to view hooks in settings"), this.aiSettingsService.openPopup("hooks");
        }
      }], {
        id: `cursorHooks/teamHooksFirstTimeNotification_${t}`,
        sticky: !0
      });
    }
    mapsEqual(t, e) {
      if (t.size !== e.size) return !1;
      for (const [n, i] of t) {
        const r = e.get(n);
        if (!r || i.length !== r.length) return !1;
        for (let s = 0; s < i.length; s++) {
          const o = i[s],
            a = r[s];
          if (KFe(o) !== KFe(a)) return !1;
          if (KFe(o) && KFe(a)) {
            if (o.prompt !== a.prompt || o.model !== a.model) return !1;
          } else if (!KFe(o) && !KFe(a) && o.command !== a.command) return !1;
        }
      }
      return !0;
    }
    getSessionEnvironment(t) {
      return this.sessionEnvironments.get(t);
    }
    setSessionEnvironment(t, e) {
      if (this.cleanedUpSessions.has(t)) {
        this.logger.logInfo(`Session ${t} already cleaned up, ignoring setSessionEnvironment`);
        return;
      }
      const n = this.sessionEnvironments.get(t) || {};
      this.sessionEnvironments.set(t, {
        ...n,
        ...e
      }), this.logger.logInfo(`Session environment updated for ${t}: ${Object.keys(e).join(", ")}`);
    }
    clearSessionEnvironment(t) {
      this.sessionEnvironments.delete(t);
    }
    initializeSessionTracking(t, e) {
      this.sessionMetadata.has(t) || this.sessionMetadata.set(t, {
        startTime: Date.now(),
        isBackgroundAgent: e
      });
    }
    getSessionMetadata(t) {
      return this.sessionMetadata.get(t);
    }
    cleanupSessionTracking(t) {
      this.sessionMetadata.delete(t), this.clearSessionEnvironment(t), this.cleanedUpSessions.add(t), $l(() => {
        this.firedSessionEndHooks.delete(t), this.cleanedUpSessions.delete(t);
      }, 6e4, this.cleanupTimeoutStore);
    }
    hasSessionEndFired(t) {
      return this.firedSessionEndHooks.has(t);
    }
    markSessionEndFired(t) {
      this.firedSessionEndHooks.add(t);
    }
    dispose() {
      this.cursorAuthenticationService.removeLoginChangedListener(this.loginChangedListener), this.logger.dispose(), super.dispose();
    }
    async _getBackendOS() {
      return (await this.remoteAgentService.getEnvironment())?.os ?? (vr ? Ju.Macintosh : La ? Ju.Windows : Ju.Linux);
    }
    isClaudeCodeHooksEnabled() {
      return this.thirdPartyExtensibilityObservable.get() ?? !0;
    }
    async getTranscriptPath(t) {
      const {
        conversationId: e,
        preferJsonl: n,
        parentConversationId: i
      } = t;
      try {
        const r = this.workspaceContextService.getWorkspace(),
          s = await SX(r, this.pathService),
          o = st.joinPath(s, Jml),
          a = await CZk(this.fileService, olt({
            transcriptsDir: o,
            conversationId: e,
            parentConversationId: i,
            preferJsonl: n
          }));
        return a ? await this._getCwdString(a) : null;
      } catch (r) {
        return this.logger.logError("Failed to retrieve transcript path for hook", r), null;
      }
    }
    async _buildHookEnvironment(t, {
      userEmail: e,
      transcriptPath: n
    }) {
      const i = this.workspaceContextService.getWorkspace().folders,
        r = i[0]?.uri ? await this._getCwdString(i[0].uri) : "",
        s = this.remoteAgentService.getConnection() !== null,
        o = {
          CURSOR_PROJECT_DIR: r,
          CURSOR_VERSION: this.productService.version,
          ...(s && {
            CURSOR_CODE_REMOTE: "true"
          }),
          ...(e && {
            CURSOR_USER_EMAIL: e
          }),
          ...(n && {
            CURSOR_TRANSCRIPT_PATH: n
          }),
          CLAUDE_PROJECT_DIR: r
        };
      if (t) {
        const a = this.getSessionEnvironment(t);
        a && Object.assign(o, a);
      }
      return o;
    }
    _getHookCwd(t, e, n, i) {
      if (t === "project" || t === "claude-project" || t === "claude-project-local") return this.uriIdentityService.extUri.resolvePath(n, "../..");
      if (t === "claude-plugin" && i) {
        if (e === qd.stop || e === qd.subagentStop) {
          const s = this.workspaceContextService.getWorkspace().folders[0];
          return s ? s.uri : st.file(i);
        }
        return st.file(i);
      }
      return this.uriIdentityService.extUri.dirname(n);
    }
    async _getCwdString(t) {
      if ((await this._getBackendOS()) === Ju.Windows) {
        let n = t.path;
        return n.length >= 3 && n[0] === "/" && n[2] === ":" && (n = n.substring(1)), n.replace(/\//g, "\\");
      }
      return t.path;
    }
    _getProjectRootForHooksConfig(t) {
      const e = this.uriIdentityService.extUri.dirname(t);
      return this.uriIdentityService.extUri.dirname(e);
    }
    _getWorkspaceRootContainingHooksConfig(t) {
      return this.workspaceContextService.getWorkspace().folders.find(e => this.uriIdentityService.extUri.isEqualOrParent(t, e.uri))?.uri;
    }
    async _readHooksConfigText(t, e, n, i) {
      if (!(await this.fileService.exists(t))) return;
      const s = i ?? this._getWorkspaceRootContainingHooksConfig(t);
      if (s && (await lhI(t, s, async l => ({
        isSymbolicLink: (await this.fileService.stat(l)).isSymbolicLink
      }), l => this.uriIdentityService.extUri.dirname(l), (l, c) => this.uriIdentityService.extUri.isEqual(l, c)))) {
        this.hooksConfigErrors.push({
          source: e,
          message: `${n} at ${t.fsPath}: refusing to load project config path that contains a symlink below the workspace root`
        }), this.logger.logInfo(`Refusing to load ${n} via symlink below workspace root: ${t.fsPath}`);
        return;
      }
      return (await this.fileService.readFile(t)).value.toString();
    }
    async _makeExecutable(t) {
      try {
        const e = await this._getCwdString(t),
          {
            sessionId: n
          } = await this.shellExecService.createSession();
        let i = null;
        const r = this.shellExecService.onEvent(n, s => {
          s.type === "exit" && (i = s.code);
        });
        try {
          await this.shellExecService.execute(n, `chmod +x "${e}"`, {
            interactive: !1
          }), await new Promise(s => {
            const o = () => {
              i !== null ? s() : setTimeout(o, 10);
            };
            o();
          }), i !== 0 && this.logger.logError(`chmod command failed with exit code ${i}`);
        } finally {
          r.dispose(), await this.shellExecService.disposeSession(n);
        }
      } catch (e) {
        this.logger.logError("Failed to make team hook executable", e);
      }
    }
    whenHooksReady() {
      return this._hooksReady.wait().then(() => {});
    }
    getReadyTimeoutMs() {
      const t = this.experimentService.getDynamicConfigParam("hooks_client_config", "hooks_ready_timeout_ms", {
        disableExposureLog: !0
      });
      return Number.isFinite(t) && t >= 0 ? t : hhI;
    }
    getHooksReadiness() {
      return this._hooksReady.isOpen() ? "ready" : !this._initialReloadDone && this.storageService.getBoolean(zPb, 1) !== !1 || this._teamHooksMayStillLoad() ? "loading" : "loadingWithoutHooks";
    }
    _teamHooksMayStillLoad() {
      if (this._initialTeamRefreshSettled) return !1;
      const t = this.cursorAuthenticationService.getTeamId();
      if (t === void 0) return !0;
      let e;
      try {
        e = this.storageService.getObject(VPb, -1);
      } catch {
        return !0;
      }
      return mhI(e) ? e.hasHooks || e.teamId !== t : !0;
    }
    _recordTeamHooksLoad(t) {
      this._storeLoadRecord(VPb, t, -1);
    }
    _storeLoadRecord(t, e, n) {
      try {
        this.storageService.store(t, e, n, 1);
      } catch (i) {
        this.logger.logError("Failed to record hook load outcome", i);
      }
    }
    _onCursorDiskHooksLoaded(t) {
      if (t) {
        const e = DXs.some(n => !!this.enterpriseHooks?.hooks[n] || !!this.userHooks?.hooks[n] || !!this.projectHooks?.hooks[n]);
        this._storeLoadRecord(zPb, e, 1);
      }
      this._initialReloadDone = !0, this._maybeOpenHooksReady();
    }
    _maybeOpenHooksReady() {
      this._initialReloadDone && this._initialTeamRefreshSettled && this._hooksReady.open();
    }
    _settleInitialTeamRefresh() {
      this._initialTeamRefreshSettled || (this._initialTeamRefreshSettled = !0, this._maybeOpenHooksReady());
    }
    hasHookForStep(t) {
      const e = !!this.enterpriseHooks?.hooks[t],
        n = !!this.teamHooks.get(t),
        i = !!this.userHooks?.hooks[t],
        r = !!this.projectHooks?.hooks[t],
        s = !!this._effectiveClaudeUserHooks?.hooks[t]?.length,
        o = !!this._effectiveClaudeProjectHooks?.hooks[t]?.length,
        a = !!this._effectiveClaudeProjectLocalHooks?.hooks[t]?.length,
        l = Array.from(this.pluginHooks.values()).some(({
          config: c
        }) => !!c.hooks[t]);
      return e || n || i || r || s || o || a || l;
    }
    hasAnyHooks() {
      return DXs.some(t => this.hasHookForStep(t));
    }
    getConfiguredSteps() {
      return DXs.filter(t => this.hasHookForStep(t));
    }
    getPluginInstallPathForHookCommand(t) {
      return this.pluginInstallPathByHookCommand.get(t);
    }
    getAllConfiguredHooks() {
      const t = [];
      if (this.enterpriseHooks) for (const [r, s] of Object.entries(this.enterpriseHooks.hooks)) s && s.length > 0 && t.push({
        step: r,
        scripts: s,
        source: "enterprise"
      });
      for (const [r, s] of this.teamHooks.entries()) s && s.length > 0 && t.push({
        step: r,
        scripts: s,
        source: "team"
      });
      if (this.projectHooks) for (const [r, s] of Object.entries(this.projectHooks.hooks)) {
        if (!s || s.length === 0) continue;
        const o = new Map(),
          a = new Map();
        for (const l of s) {
          const c = this._getConfigUriForScript(r, l, this.projectHookEntriesByStep, this.projectConfigUris, o, !1);
          if (!c) continue;
          const u = c.toString(),
            d = a.get(u);
          d ? d.scripts.push(l) : a.set(u, {
            configUri: c,
            scripts: [l]
          });
        }
        for (const {
          configUri: l,
          scripts: c
        } of a.values()) {
          const u = this.workspaceContextService.getWorkspaceFolder(l);
          t.push({
            step: r,
            scripts: c,
            source: "project",
            sourceId: l.toString(),
            sourceDisplayName: u?.name
          });
        }
      }
      if (this.userHooks) for (const [r, s] of Object.entries(this.userHooks.hooks)) s && s.length > 0 && t.push({
        step: r,
        scripts: s,
        source: "user"
      });
      const e = this._effectiveClaudeProjectLocalHooks;
      if (e) for (const [r, s] of Object.entries(e.hooks)) s && s.length > 0 && t.push({
        step: r,
        scripts: s,
        source: "claude-project-local"
      });
      const n = this._effectiveClaudeProjectHooks;
      if (n) for (const [r, s] of Object.entries(n.hooks)) s && s.length > 0 && t.push({
        step: r,
        scripts: s,
        source: "claude-project"
      });
      const i = this._effectiveClaudeUserHooks;
      if (i) for (const [r, s] of Object.entries(i.hooks)) s && s.length > 0 && t.push({
        step: r,
        scripts: s,
        source: "claude-user"
      });
      for (const [r, {
        config: s,
        displayName: o,
        installPath: a,
        pluginId: l
      }] of this.pluginHooks.entries()) for (const [c, u] of Object.entries(s.hooks)) if (u && u.length > 0) {
        const d = c;
        t.push({
          step: d,
          scripts: u,
          source: "plugin",
          sourceId: r,
          pluginId: l ?? r,
          pluginDisplayName: o,
          installPath: a
        });
      }
      return t;
    }
    getHookExecutionLog() {
      return [...this.executionLog].reverse();
    }
    getHooksConfigErrors() {
      return [...this.hooksConfigErrors];
    }
    getHooksCounts() {
      const t = n => n ? Object.values(n.hooks).reduce((i, r) => i + (r?.length ?? 0), 0) : 0;
      let e = 0;
      for (const n of this.teamHooks.values()) e += n.length;
      return {
        user: t(this.userHooks),
        project: t(this.projectHooks),
        team: e,
        enterprise: t(this.enterpriseHooks),
        claudeUser: t(this._effectiveClaudeUserHooks),
        claudeProject: t(this._effectiveClaudeProjectHooks),
        claudeProjectLocal: t(this._effectiveClaudeProjectLocalHooks)
      };
    }
    clearHookExecutionLog(t) {
      if (t !== void 0) {
        const e = new Set(t);
        this.executionLog = this.executionLog.filter(n => !e.has(n.id));
      } else this.executionLog = [];
      this._onDidHooksChange.fire();
    }
    shouldSkipHookDueToLoopLimit(t, e, n) {
      if (t !== qd.stop && t !== qd.subagentStop) return !1;
      const r = (t === qd.stop, n).loop_count,
        s = e.loop_limit;
      return s === null ? !1 : s === void 0 ? r >= rel : r >= s;
    }
    _getHookKey(t) {
      return KFe(t) ? `prompt:${t.prompt}` : `command:${t.command}`;
    }
    async executeHookForStep(t, e) {
      this.logger.logInfo(`Hook step requested: ${t}`);
      const n = "conversation_id" in e && typeof e.conversation_id == "string" ? e.conversation_id : void 0,
        i = "session_id" in e && typeof e.session_id == "string" ? e.session_id : void 0,
        r = vRk(t),
        s = r ? void 0 : i ?? n,
        o = {
          ...e,
          ...(s !== void 0 && {
            session_id: s
          }),
          hook_event_name: t,
          cursor_version: this.productService.version,
          workspace_roots: this.workspaceContextService.getWorkspace().folders.map(w => w.uri.path)
        },
        a = KAk(t, o);
      await this._waitForInFlightReload(t);
      const l = [],
        c = this.enterpriseHooks?.hooks[t];
      if (c && this.enterpriseConfigUri) {
        const w = wTt(c, a);
        for (const T of w) l.push({
          script: T,
          configUri: this.enterpriseConfigUri,
          source: "enterprise"
        });
      }
      const u = this.teamHooks.get(t);
      if (u && this.teamHooksDir) {
        const w = wTt(u, a);
        for (const T of w) l.push({
          script: T,
          configUri: this.teamHooksDir,
          source: "team"
        });
      }
      const d = this.projectHookEntriesByStep.get(t) ?? [];
      for (const {
        script: w,
        configUri: T
      } of d) wTt([w], a).length > 0 && l.push({
        script: w,
        configUri: T,
        source: "project"
      });
      const h = this.userHooks?.hooks[t];
      if (h && this.configUri) {
        const w = wTt(h, a);
        for (const T of w) l.push({
          script: T,
          configUri: this.configUri,
          source: "user"
        });
      }
      const p = this._buildCursorHookKeys().get(t),
        f = this.claudeProjectLocalHookEntriesByStep.get(t) ?? [];
      for (const {
        script: w,
        configUri: T
      } of f) {
        if (p?.has(this._getHookKey(w))) continue;
        wTt([w], a).length > 0 && l.push({
          script: w,
          configUri: T,
          source: "claude-project-local"
        });
      }
      const g = this.claudeProjectHookEntriesByStep.get(t) ?? [];
      for (const {
        script: w,
        configUri: T
      } of g) {
        if (p?.has(this._getHookKey(w))) continue;
        wTt([w], a).length > 0 && l.push({
          script: w,
          configUri: T,
          source: "claude-project"
        });
      }
      const _ = this._effectiveClaudeUserHooks?.hooks[t];
      if (_ && this.claudeUserConfigUri) {
        const w = wTt(_, a);
        for (const T of w) l.push({
          script: T,
          configUri: this.claudeUserConfigUri,
          source: "claude-user"
        });
      }
      for (const [w, {
        installPath: T,
        config: I,
        plugin: A,
        marketplace: P,
        pluginId: M,
        marketplaceId: N
      }] of this.pluginHooks.entries()) {
        const O = I.hooks[t];
        if (!O?.length) continue;
        const U = wTt(O, a);
        for (const j of U) KFe(j) || l.push({
          script: j,
          configUri: st.file(T),
          source: "claude-plugin",
          pluginInstallPath: T,
          pluginName: A,
          marketplace: P,
          pluginId: M,
          marketplaceId: N
        });
      }
      if (l.length === 0) {
        this.logger.logHookRequest(t, o);
        return;
      }
      let b = null;
      if (this.cursorAuthenticationService.isAuthenticated()) try {
        b = (await this.cursorAuthenticationService.getEmailAndSignUpType()).email ?? null;
      } catch (w) {
        this.logger.logError("Failed to retrieve user email for hook request", w);
      }
      const y = r || !n ? null : await this.getTranscriptPath({
        conversationId: n
      });
      let S;
      if (t === qd.subagentStop) {
        const w = e;
        S = await this.getTranscriptPath({
          conversationId: w.subagent_id,
          parentConversationId: w.parent_conversation_id,
          preferJsonl: !0
        });
      }
      const k = {
        ...o,
        user_email: b,
        ...(!r && {
          transcript_path: y
        }),
        ...(t === qd.subagentStop && {
          agent_transcript_path: S ?? null
        })
      };
      this.logger.logInfo(`Found ${l.length} hook(s) to execute for step: ${t}`);
      try {
        const w = l.map(async ({
            script: A,
            configUri: P,
            source: M,
            pluginInstallPath: N,
            pluginName: O,
            marketplace: U,
            pluginId: j,
            marketplaceId: $
          }, H) => (this.logger.logInfo(`Executing hook ${H + 1}/${l.length} from ${M} config`), this._executeSingleHookScript(t, A, P, M, k, H + 1, N, O, U, j, $))),
          T = await Promise.all(w),
          I = [];
        for (const A of T) A.validResponse && I.push(A.validResponse);
        if (I.length > 0) {
          const A = yRk(t, I);
          return this.logger.logInfo(`Merged ${I.length} valid response(s) for step ${t}`), A;
        }
        return this.logger.logInfo(`All hooks for step ${t} completed but none returned a valid response`), {};
      } catch (w) {
        return this._logHookErrorUnlessSignalAbort(`Error executing hooks for step ${t}`, w, `Hook execution for step ${t} canceled by signal abort`), {};
      }
    }
    async _executeSingleHookScript(t, e, n, i, r, s, o, a, l, c, u) {
      if (this.shouldSkipHookDueToLoopLimit(t, e, r)) {
        const d = e.loop_limit ?? rel,
          h = (t === qd.stop, r);
        return this.logger.logInfo(`Hook ${s} skipped due to loop limit (loop_count=${h.loop_count}, limit=${d})`), {};
      }
      return KFe(e) ? this._executePromptHookScript(t, e, i, r, s, a, l, c, u) : this._executeCommandHookScript(t, e, n, i, r, s, o, a, l, c, u);
    }
    async _executePromptHookScript(t, e, n, i, r, s, o, a, l) {
      const c = Date.now(),
        u = e.timeout ?? bis;
      this.logger.logInfo(`Executing prompt hook ${r} with LLM evaluation`);
      try {
        const d = await this.aiServerClient.get(),
          h = Lj.fromJson(i),
          p = new Rqo({
            prompt: e.prompt,
            hookInputJson: h,
            modelName: e.model
          }),
          f = u * 1e3,
          g = new AbortController(),
          _ = setTimeout(() => g.abort(), f);
        try {
          const b = "generation_id" in i && typeof i.generation_id == "string" ? i.generation_id : void 0,
            y = await d.evaluatePromptHook(p, {
              signal: g.signal,
              headers: b !== void 0 ? bh(b) : {}
            });
          clearTimeout(_);
          const S = Date.now() - c;
          if (y.ok) {
            this.logger.logInfo(`Prompt hook ${r} allowed action`);
            const k = wRk(t);
            return this._addExecutionLogEntry(t, e, i, k ?? null, S, 0, "", n, u, !1, s, o, a, l), this.logger.logHookExecution(t, e, i, k ?? null, S, 0, ""), k ? {
              validResponse: k
            } : {};
          } else {
            const k = y.reason ?? "Prompt hook blocked this action";
            this.logger.logInfo(`Prompt hook ${r} blocked action: ${k}`);
            const w = CTt(t, k);
            return this._addExecutionLogEntry(t, e, i, w, S, zTi, "", n, u, !1, s, o, a, l), this.logger.logHookExecution(t, e, i, w, S, zTi, ""), w ? {
              validResponse: w
            } : {};
          }
        } finally {
          clearTimeout(_);
        }
      } catch (d) {
        const h = Date.now() - c,
          p = d?.toString?.() ?? String(d),
          f = Ra(d),
          g = !f && (p.toLowerCase().includes("abort") || p.toLowerCase().includes("timed out"));
        if (f ? this.logger.logInfo(`Prompt hook ${r} canceled by signal abort`) : g ? this.logger.logError(`Prompt hook ${r} timed out after ${u}s`) : this._logHookErrorUnlessSignalAbort(`Error executing prompt hook ${r}`, d, `Prompt hook ${r} canceled by signal abort`), this._addExecutionLogEntry(t, e, i, null, h, void 0, p, n, u, g, s, o, a, l, void 0, !f && !g ? "prompt_execution_error" : void 0), this.logger.logHookExecution(t, e, i, null, h, void 0, p), e.failClosed === !0) {
          const _ = g ? `Tool blocked because this hook is configured to fail closed (block when it fails). Prompt hook timed out after ${u}s.` : `Tool blocked because this hook is configured to fail closed (block when it fails). Prompt hook failed: ${p}`,
            b = CTt(t, _);
          if (b) return {
            validResponse: b
          };
        }
        return {};
      }
    }
    async _executeCommandHookScript(t, e, n, i, r, s, o, a, l, c, u) {
      const d = this._getHookCwd(i, t, n, o),
        h = await this._getCwdString(d);
      this.logger.logInfo(`Running script in directory: ${h}`);
      const p = Date.now();
      let f = e.command;
      i === "claude-plugin" && o && (f = f.replace(/\$\{CLAUDE_PLUGIN_ROOT\}/g, o).replace(/\$\{CURSOR_PLUGIN_ROOT\}/g, o));
      const g = await this._getBackendOS(),
        _ = JSON.stringify(r);
      let b, y, S;
      g === Ju.Windows ? (y = _, b = f, S = "windows_temp_file") : (y = _, b = f, S = "stdin");
      const k = "conversation_id" in r ? r.conversation_id : void 0,
        w = await this._buildHookEnvironment(k, {
          userEmail: r.user_email,
          transcriptPath: "transcript_path" in r ? r.transcript_path : null
        });
      i === "claude-plugin" && o && (w.CURSOR_PLUGIN_ROOT = o, w.CLAUDE_PLUGIN_ROOT = o);
      const T = (e.timeout ?? bis) * 1e3;
      this.logger.logInfo(`Running hook ${s} with timeout ${T}ms`);
      const I = e.timeout ?? bis;
      try {
        const A = await this.shellExecService.executeHookDirect(b, h, g === Ju.Windows, w, T, y),
          P = Date.now() - p,
          {
            stdout: M,
            stderr: N,
            exitCode: O
          } = A;
        if (O === 124) {
          if (this.logger.logError(`Hook ${s} timed out after ${I}s`), this._addExecutionLogEntry(t, e, r, null, P, O, N, i, I, !0, a, l, c, u, S), e.failClosed === !0) {
            const W = `Tool blocked because this hook is configured to fail closed (block when it fails). Hook "${f}" timed out after ${I}s.`,
              z = CTt(t, W);
            if (z) return {
              validResponse: z
            };
          }
          return {};
        }
        if (O === zTi) {
          const W = kRk(M, N, f);
          this.logger.logInfo(`Hook ${s} blocked action (exit code 2): ${W}`);
          const z = CTt(t, W);
          return this._addExecutionLogEntry(t, e, r, z, P, O, N, i, I, !1, a, l, c, u, S), this.logger.logHookExecution(t, e, r, z, P, O, N), z ? {
            validResponse: z
          } : {};
        }
        if (O !== 0 && O !== null) {
          if (this.logger.logError(`Hook ${s} failed with exit code ${O}`), this._addExecutionLogEntry(t, e, r, null, P, O, N, i, I, !1, a, l, c, u, S), this.logger.logHookExecution(t, e, r, null, P, O, N), e.failClosed === !0) {
            const W = `Tool blocked because this hook is configured to fail closed (block when it fails). Hook "${f}" failed with exit code ${O}${N ? `: ${N.trim()}` : ""}`,
              z = CTt(t, W);
            if (z) return {
              validResponse: z
            };
          }
          return {};
        }
        const j = this.parseHookStdout(M);
        if (j.kind === "empty") {
          if (this._addExecutionLogEntry(t, e, r, null, P, O, N, i, I, !1, a, l, c, u, S), this.logger.logHookExecution(t, e, r, null, P, O, N), this.logger.logInfo(`Hook ${s} produced no output`), e.failClosed === !0) {
            const W = `Tool blocked because this hook is configured to fail closed (block when it fails). Hook "${f}" returned no output.`,
              z = CTt(t, W);
            if (z) return {
              validResponse: z
            };
          }
          return {};
        }
        if (j.kind === "invalid_json") return this._addExecutionLogEntry(t, e, r, null, P, O, N + `
JSON Parse Error: ${j.error}`, i, I, !1, a, l, c, u, S), this.logger.logHookExecution(t, e, r, null, P, O, N), this.logger.logError(`Failed to parse JSON response from hook ${s}`, j.error), this.handleInvalidHookOutput(t, e, "invalid_json");
        const $ = j.rawResponse,
          H = this.validateParsedHookResponse(t, $);
        return this._addExecutionLogEntry(t, e, r, H.success ? H.data : $, P, O, N, i, I, !1, a, l, c, u, S), H.success ? (this.logger.logHookExecution(t, e, r, H.data, P, O, N), this.logger.logInfo(`Hook ${s} executed successfully and returned valid response`), {
          validResponse: H.data
        }) : (this.logger.logHookExecution(t, e, r, $, P, O, N), this.logger.logError(`Response validation failed for hook ${s}`, H.errors), this.handleInvalidHookOutput(t, e, "invalid_response"));
      } catch (A) {
        const P = Date.now() - p,
          M = A?.toString?.() ?? String(A),
          N = Ra(A),
          O = !N && M.toLowerCase().includes("timed out");
        if (this._addExecutionLogEntry(t, e, r, null, P, void 0, M, i, I, O, a, l, c, u, S, !N && !O ? "shell_exec_transport_error" : void 0), this.logger.logHookExecution(t, e, r, null, P, void 0, M), this._logHookErrorUnlessSignalAbort(`Error executing hook ${s}`, A, `Hook ${s} canceled by signal abort`), e.failClosed === !0) {
          const U = `Tool blocked because this hook is configured to fail closed (block when it fails). Hook "${f}" execution failed: ${M}`,
            j = CTt(t, U);
          if (j) return {
            validResponse: j
          };
        }
        return {};
      }
    }
    _logHookErrorUnlessSignalAbort(t, e, n) {
      if (Ra(e)) {
        this.logger.logInfo(n);
        return;
      }
      this.logger.logError(t, e);
    }
    _addExecutionLogEntry(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g) {
      const _ = e.type === "prompt" ? "prompt" : "command",
        b = f ?? (_ === "prompt" ? "prompt" : void 0);
      let y = "success";
      c === !0 ? y = "timeout" : s === zTi ? y = "blocked" : (typeof s == "number" && s !== 0 || g !== void 0) && (y = "failed");
      try {
        const k = n;
        this.analyticsService.trackEvent("ide.hook.executed", {
          platform: "ide",
          hookStep: t,
          hookSource: a,
          hookType: _,
          status: y,
          requestId: typeof k.generation_id == "string" ? k.generation_id : void 0,
          conversationId: typeof k.conversation_id == "string" ? k.conversation_id : void 0,
          latencyMs: r,
          configuredTimeoutSec: l,
          timedOut: c,
          failClosed: e.failClosed === !0,
          exitCode: s,
          transportMode: b,
          plugin: u,
          marketplace: d,
          pluginId: h,
          marketplaceId: p,
          failureType: g
        });
      } catch {}
      try {
        this.metricsService.increment({
          stat: "ide.hook.executed",
          value: 1,
          tags: {
            hook_type: _,
            hook_step: t,
            hook_source: a,
            transport_mode: b ?? "unknown",
            status: y,
            timed_out: c === !0 ? "true" : "false",
            fail_closed: e.failClosed === !0 ? "true" : "false"
          }
        });
      } catch {}
      const S = {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date(),
        step: t,
        script: e,
        request: MXs(n),
        response: MXs(i),
        duration: r,
        exitCode: s,
        stderr: WPb(o),
        transportMode: b,
        source: a,
        pluginId: h,
        configuredTimeout: l,
        timedOut: c,
        failureType: g
      };
      this.executionLog.push(S), this.executionLog.length > 100 && (this.executionLog = this.executionLog.slice(-100)), this._onDidHooksChange.fire();
    }