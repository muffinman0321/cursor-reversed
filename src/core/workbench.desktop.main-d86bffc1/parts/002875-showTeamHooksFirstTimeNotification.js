showTeamHooksFirstTimeNotification(e) {
      if (this.hasShownTeamHooksNotification) return;
      const t = `cursorHooks/teamHooksNotificationShown_${e}`;
      if (this.storageService.getBoolean(t, -1, !1)) {
        this.hasShownTeamHooksNotification = !0;
        return;
      }
      this.hasShownTeamHooksNotification = !0, this.storageService.store(t, !0, -1, 1), this.notificationService.prompt(_i.Info, "Your team admin has configured managed hooks, and Cursor is importing them now. These scripts run during agent workflows for security and observability.", [{
        label: "OK",
        run: () => {}
      }, {
        label: "View Hooks",
        run: () => {
          this.logger.logInfo("User chose to view hooks in settings"), this.aiSettingsService.openPopup("hooks");
        }
      }], {
        id: `cursorHooks/teamHooksFirstTimeNotification_${e}`,
        sticky: !0
      });
    }
    mapsEqual(e, t) {
      if (e.size !== t.size) return !1;
      for (const [n, i] of e) {
        const r = t.get(n);
        if (!r || i.length !== r.length) return !1;
        for (let s = 0; s < i.length; s++) {
          const o = i[s],
            a = r[s];
          if (NTe(o) !== NTe(a)) return !1;
          if (NTe(o) && NTe(a)) {
            if (o.prompt !== a.prompt || o.model !== a.model) return !1;
          } else if (!NTe(o) && !NTe(a) && o.command !== a.command) return !1;
        }
      }
      return !0;
    }
    getSessionEnvironment(e) {
      return this.sessionEnvironments.get(e);
    }
    setSessionEnvironment(e, t) {
      if (this.cleanedUpSessions.has(e)) {
        this.logger.logInfo(`Session ${e} already cleaned up, ignoring setSessionEnvironment`);
        return;
      }
      const n = this.sessionEnvironments.get(e) || {};
      this.sessionEnvironments.set(e, {
        ...n,
        ...t
      }), this.logger.logInfo(`Session environment updated for ${e}: ${Object.keys(t).join(", ")}`);
    }
    clearSessionEnvironment(e) {
      this.sessionEnvironments.delete(e);
    }
    initializeSessionTracking(e, t) {
      this.sessionMetadata.has(e) || this.sessionMetadata.set(e, {
        startTime: Date.now(),
        isBackgroundAgent: t
      });
    }
    getSessionMetadata(e) {
      return this.sessionMetadata.get(e);
    }
    cleanupSessionTracking(e) {
      this.sessionMetadata.delete(e), this.clearSessionEnvironment(e), this.cleanedUpSessions.add(e), nl(() => {
        this.firedSessionEndHooks.delete(e), this.cleanedUpSessions.delete(e);
      }, 6e4, this.cleanupTimeoutStore);
    }
    hasSessionEndFired(e) {
      return this.firedSessionEndHooks.has(e);
    }
    markSessionEndFired(e) {
      this.firedSessionEndHooks.add(e);
    }
    dispose() {
      this.cursorAuthenticationService.removeLoginChangedListener(this.loginChangedListener), this.logger.dispose(), super.dispose();
    }
    async _getBackendOS() {
      return (await this.remoteAgentService.getEnvironment())?.os ?? (Di ? Wl.Macintosh : Ho ? Wl.Windows : Wl.Linux);
    }
    isClaudeCodeHooksEnabled() {
      return this.thirdPartyExtensibilityObservable.get() ?? !0;
    }
    async getTranscriptPath(e) {
      const {
        conversationId: t,
        preferJsonl: n,
        parentConversationId: i
      } = e;
      try {
        const r = this.workspaceContextService.getWorkspace(),
          s = await mH(r, this.pathService),
          o = Ae.joinPath(s, wRo),
          a = await YE_(this.fileService, r$e({
            transcriptsDir: o,
            conversationId: t,
            parentConversationId: i,
            preferJsonl: n
          }));
        return a ? await this._getCwdString(a) : null;
      } catch (r) {
        return this.logger.logError("Failed to retrieve transcript path for hook", r), null;
      }
    }
    async _buildHookEnvironment(e, {
      userEmail: t,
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
          ...(t && {
            CURSOR_USER_EMAIL: t
          }),
          ...(n && {
            CURSOR_TRANSCRIPT_PATH: n
          }),
          CLAUDE_PROJECT_DIR: r
        };
      if (e) {
        const a = this.getSessionEnvironment(e);
        a && Object.assign(o, a);
      }
      return o;
    }
    _getHookCwd(e, t, n, i) {
      if (e === "project" || e === "claude-project" || e === "claude-project-local") return this.uriIdentityService.extUri.resolvePath(n, "../..");
      if (e === "claude-plugin" && i) {
        if (t === Au.stop || t === Au.subagentStop) {
          const s = this.workspaceContextService.getWorkspace().folders[0];
          return s ? s.uri : Ae.file(i);
        }
        return Ae.file(i);
      }
      return this.uriIdentityService.extUri.dirname(n);
    }
    async _getCwdString(e) {
      if ((await this._getBackendOS()) === Wl.Windows) {
        let n = e.path;
        return n.length >= 3 && n[0] === "/" && n[2] === ":" && (n = n.substring(1)), n.replace(/\//g, "\\");
      }
      return e.path;
    }
    _getProjectRootForHooksConfig(e) {
      const t = this.uriIdentityService.extUri.dirname(e);
      return this.uriIdentityService.extUri.dirname(t);
    }
    _getWorkspaceRootContainingHooksConfig(e) {
      return this.workspaceContextService.getWorkspace().folders.find(t => this.uriIdentityService.extUri.isEqualOrParent(e, t.uri))?.uri;
    }
    async _readHooksConfigText(e, t, n, i) {
      if (!(await this.fileService.exists(e))) return;
      const s = i ?? this._getWorkspaceRootContainingHooksConfig(e);
      if (s && (await HqS(e, s, async c => ({
        isSymbolicLink: (await this.fileService.stat(c)).isSymbolicLink
      }), c => this.uriIdentityService.extUri.dirname(c), (c, l) => this.uriIdentityService.extUri.isEqual(c, l)))) {
        this.hooksConfigErrors.push({
          source: t,
          message: `${n} at ${e.fsPath}: refusing to load project config path that contains a symlink below the workspace root`
        }), this.logger.logInfo(`Refusing to load ${n} via symlink below workspace root: ${e.fsPath}`);
        return;
      }
      return (await this.fileService.readFile(e)).value.toString();
    }
    async _makeExecutable(e) {
      try {
        const t = await this._getCwdString(e),
          {
            sessionId: n
          } = await this.shellExecService.createSession();
        let i = null;
        const r = this.shellExecService.onEvent(n, s => {
          s.type === "exit" && (i = s.code);
        });
        try {
          await this.shellExecService.execute(n, `chmod +x "${t}"`, {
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
      } catch (t) {
        this.logger.logError("Failed to make team hook executable", t);
      }
    }
    whenHooksReady() {
      return this._hooksReady.wait().then(() => {});
    }
    getReadyTimeoutMs() {
      const e = this.experimentService.getDynamicConfigParam("hooks_client_config", "hooks_ready_timeout_ms", {
        disableExposureLog: !0
      });
      return Number.isFinite(e) && e >= 0 ? e : VqS;
    }
    getHooksReadiness() {
      return this._hooksReady.isOpen() ? "ready" : !this._initialReloadDone && this.storageService.getBoolean(ECm, 1) !== !1 || this._teamHooksMayStillLoad() ? "loading" : "loadingWithoutHooks";
    }
    _teamHooksMayStillLoad() {
      if (this._initialTeamRefreshSettled) return !1;
      const e = this.cursorAuthenticationService.getTeamId();
      if (e === void 0) return !0;
      let t;
      try {
        t = this.storageService.getObject(ICm, -1);
      } catch {
        return !0;
      }
      return zqS(t) ? t.hasHooks || t.teamId !== e : !0;
    }
    _recordTeamHooksLoad(e) {
      this._storeLoadRecord(ICm, e, -1);
    }
    _storeLoadRecord(e, t, n) {
      try {
        this.storageService.store(e, t, n, 1);
      } catch (i) {
        this.logger.logError("Failed to record hook load outcome", i);
      }
    }
    _onCursorDiskHooksLoaded(e) {
      if (e) {
        const t = E1r.some(n => !!this.enterpriseHooks?.hooks[n] || !!this.userHooks?.hooks[n] || !!this.projectHooks?.hooks[n]);
        this._storeLoadRecord(ECm, t, 1);
      }
      this._initialReloadDone = !0, this._maybeOpenHooksReady();
    }
    _maybeOpenHooksReady() {
      this._initialReloadDone && this._initialTeamRefreshSettled && this._hooksReady.open();
    }
    _settleInitialTeamRefresh() {
      this._initialTeamRefreshSettled || (this._initialTeamRefreshSettled = !0, this._maybeOpenHooksReady());
    }
    hasHookForStep(e) {
      const t = !!this.enterpriseHooks?.hooks[e],
        n = !!this.teamHooks.get(e),
        i = !!this.userHooks?.hooks[e],
        r = !!this.projectHooks?.hooks[e],
        s = !!this._effectiveClaudeUserHooks?.hooks[e]?.length,
        o = !!this._effectiveClaudeProjectHooks?.hooks[e]?.length,
        a = !!this._effectiveClaudeProjectLocalHooks?.hooks[e]?.length,
        c = Array.from(this.pluginHooks.values()).some(({
          config: l
        }) => !!l.hooks[e]);
      return t || n || i || r || s || o || a || c;
    }
    hasAnyHooks() {
      return E1r.some(e => this.hasHookForStep(e));
    }
    getConfiguredSteps() {
      return E1r.filter(e => this.hasHookForStep(e));
    }
    getPluginInstallPathForHookCommand(e) {
      return this.pluginInstallPathByHookCommand.get(e);
    }
    getAllConfiguredHooks() {
      const e = [];
      if (this.enterpriseHooks) for (const [r, s] of Object.entries(this.enterpriseHooks.hooks)) s && s.length > 0 && e.push({
        step: r,
        scripts: s,
        source: "enterprise"
      });
      for (const [r, s] of this.teamHooks.entries()) s && s.length > 0 && e.push({
        step: r,
        scripts: s,
        source: "team"
      });
      if (this.projectHooks) for (const [r, s] of Object.entries(this.projectHooks.hooks)) {
        if (!s || s.length === 0) continue;
        const o = new Map(),
          a = new Map();
        for (const c of s) {
          const l = this._getConfigUriForScript(r, c, this.projectHookEntriesByStep, this.projectConfigUris, o, !1);
          if (!l) continue;
          const u = l.toString(),
            h = a.get(u);
          h ? h.scripts.push(c) : a.set(u, {
            configUri: l,
            scripts: [c]
          });
        }
        for (const {
          configUri: c,
          scripts: l
        } of a.values()) {
          const u = this.workspaceContextService.getWorkspaceFolder(c);
          e.push({
            step: r,
            scripts: l,
            source: "project",
            sourceId: c.toString(),
            sourceDisplayName: u?.name
          });
        }
      }
      if (this.userHooks) for (const [r, s] of Object.entries(this.userHooks.hooks)) s && s.length > 0 && e.push({
        step: r,
        scripts: s,
        source: "user"
      });
      const t = this._effectiveClaudeProjectLocalHooks;
      if (t) for (const [r, s] of Object.entries(t.hooks)) s && s.length > 0 && e.push({
        step: r,
        scripts: s,
        source: "claude-project-local"
      });
      const n = this._effectiveClaudeProjectHooks;
      if (n) for (const [r, s] of Object.entries(n.hooks)) s && s.length > 0 && e.push({
        step: r,
        scripts: s,
        source: "claude-project"
      });
      const i = this._effectiveClaudeUserHooks;
      if (i) for (const [r, s] of Object.entries(i.hooks)) s && s.length > 0 && e.push({
        step: r,
        scripts: s,
        source: "claude-user"
      });
      for (const [r, {
        config: s,
        displayName: o,
        installPath: a,
        pluginId: c
      }] of this.pluginHooks.entries()) for (const [l, u] of Object.entries(s.hooks)) if (u && u.length > 0) {
        const h = l;
        e.push({
          step: h,
          scripts: u,
          source: "plugin",
          sourceId: r,
          pluginId: c ?? r,
          pluginDisplayName: o,
          installPath: a
        });
      }
      return e;
    }
    getHookExecutionLog() {
      return [...this.executionLog].reverse();
    }
    getHooksConfigErrors() {
      return [...this.hooksConfigErrors];
    }
    getHooksCounts() {
      const e = n => n ? Object.values(n.hooks).reduce((i, r) => i + (r?.length ?? 0), 0) : 0;
      let t = 0;
      for (const n of this.teamHooks.values()) t += n.length;
      return {
        user: e(this.userHooks),
        project: e(this.projectHooks),
        team: t,
        enterprise: e(this.enterpriseHooks),
        claudeUser: e(this._effectiveClaudeUserHooks),
        claudeProject: e(this._effectiveClaudeProjectHooks),
        claudeProjectLocal: e(this._effectiveClaudeProjectLocalHooks)
      };
    }
    clearHookExecutionLog(e) {
      if (e !== void 0) {
        const t = new Set(e);
        this.executionLog = this.executionLog.filter(n => !t.has(n.id));
      } else this.executionLog = [];
      this._onDidHooksChange.fire();
    }
    shouldSkipHookDueToLoopLimit(e, t, n) {
      if (e !== Au.stop && e !== Au.subagentStop) return !1;
      const r = (e === Au.stop, n).loop_count,
        s = t.loop_limit;
      return s === null ? !1 : s === void 0 ? r >= C_o : r >= s;
    }
    _getHookKey(e) {
      return NTe(e) ? `prompt:${e.prompt}` : `command:${e.command}`;
    }
    async executeHookForStep(e, t) {
      this.logger.logInfo(`Hook step requested: ${e}`);
      const n = "conversation_id" in t && typeof t.conversation_id == "string" ? t.conversation_id : void 0,
        i = "session_id" in t && typeof t.session_id == "string" ? t.session_id : void 0,
        r = Ae_(e),
        s = r ? void 0 : i ?? n,
        o = {
          ...t,
          ...(s !== void 0 && {
            session_id: s
          }),
          hook_event_name: e,
          cursor_version: this.productService.version,
          workspace_roots: this.workspaceContextService.getWorkspace().folders.map(A => A.uri.path)
        },
        a = oe_(e, o);
      await this._waitForInFlightReload(e);
      const c = [],
        l = this.enterpriseHooks?.hooks[e];
      if (l && this.enterpriseConfigUri) {
        const A = fnt(l, a);
        for (const M of A) c.push({
          script: M,
          configUri: this.enterpriseConfigUri,
          source: "enterprise"
        });
      }
      const u = this.teamHooks.get(e);
      if (u && this.teamHooksDir) {
        const A = fnt(u, a);
        for (const M of A) c.push({
          script: M,
          configUri: this.teamHooksDir,
          source: "team"
        });
      }
      const h = this.projectHookEntriesByStep.get(e) ?? [];
      for (const {
        script: A,
        configUri: M
      } of h) fnt([A], a).length > 0 && c.push({
        script: A,
        configUri: M,
        source: "project"
      });
      const p = this.userHooks?.hooks[e];
      if (p && this.configUri) {
        const A = fnt(p, a);
        for (const M of A) c.push({
          script: M,
          configUri: this.configUri,
          source: "user"
        });
      }
      const g = this._buildCursorHookKeys().get(e),
        f = this.claudeProjectLocalHookEntriesByStep.get(e) ?? [];
      for (const {
        script: A,
        configUri: M
      } of f) {
        if (g?.has(this._getHookKey(A))) continue;
        fnt([A], a).length > 0 && c.push({
          script: A,
          configUri: M,
          source: "claude-project-local"
        });
      }
      const v = this.claudeProjectHookEntriesByStep.get(e) ?? [];
      for (const {
        script: A,
        configUri: M
      } of v) {
        if (g?.has(this._getHookKey(A))) continue;
        fnt([A], a).length > 0 && c.push({
          script: A,
          configUri: M,
          source: "claude-project"
        });
      }
      const b = this._effectiveClaudeUserHooks?.hooks[e];
      if (b && this.claudeUserConfigUri) {
        const A = fnt(b, a);
        for (const M of A) c.push({
          script: M,
          configUri: this.claudeUserConfigUri,
          source: "claude-user"
        });
      }
      for (const [A, {
        installPath: M,
        config: D,
        plugin: L,
        marketplace: O,
        pluginId: F,
        marketplaceId: H
      }] of this.pluginHooks.entries()) {
        const B = D.hooks[e];
        if (!B?.length) continue;
        const G = fnt(B, a);
        for (const j of G) NTe(j) || c.push({
          script: j,
          configUri: Ae.file(M),
          source: "claude-plugin",
          pluginInstallPath: M,
          pluginName: L,
          marketplace: O,
          pluginId: F,
          marketplaceId: H
        });
      }
      if (c.length === 0) {
        this.logger.logHookRequest(e, o);
        return;
      }
      let y = null;
      if (this.cursorAuthenticationService.isAuthenticated()) try {
        y = (await this.cursorAuthenticationService.getEmailAndSignUpType()).email ?? null;
      } catch (A) {
        this.logger.logError("Failed to retrieve user email for hook request", A);
      }
      const w = r || !n ? null : await this.getTranscriptPath({
        conversationId: n
      });
      let E;
      if (e === Au.subagentStop) {
        const A = t;
        E = await this.getTranscriptPath({
          conversationId: A.subagent_id,
          parentConversationId: A.parent_conversation_id,
          preferJsonl: !0
        });
      }
      const x = {
        ...o,
        user_email: y,
        ...(!r && {
          transcript_path: w
        }),
        ...(e === Au.subagentStop && {
          agent_transcript_path: E ?? null
        })
      };
      this.logger.logInfo(`Found ${c.length} hook(s) to execute for step: ${e}`);
      try {
        const A = c.map(async ({
            script: L,
            configUri: O,
            source: F,
            pluginInstallPath: H,
            pluginName: B,
            marketplace: G,
            pluginId: j,
            marketplaceId: q
          }, z) => (this.logger.logInfo(`Executing hook ${z + 1}/${c.length} from ${F} config`), this._executeSingleHookScript(e, L, O, F, x, z + 1, H, B, G, j, q))),
          M = await Promise.all(A),
          D = [];
        for (const L of M) L.validResponse && D.push(L.validResponse);
        if (D.length > 0) {
          const L = De_(e, D);
          return this.logger.logInfo(`Merged ${D.length} valid response(s) for step ${e}`), L;
        }
        return this.logger.logInfo(`All hooks for step ${e} completed but none returned a valid response`), {};
      } catch (A) {
        return this._logHookErrorUnlessSignalAbort(`Error executing hooks for step ${e}`, A, `Hook execution for step ${e} canceled by signal abort`), {};
      }
    }
    async _executeSingleHookScript(e, t, n, i, r, s, o, a, c, l, u) {
      if (this.shouldSkipHookDueToLoopLimit(e, t, r)) {
        const h = t.loop_limit ?? C_o,
          p = (e === Au.stop, r);
        return this.logger.logInfo(`Hook ${s} skipped due to loop limit (loop_count=${p.loop_count}, limit=${h})`), {};
      }
      return NTe(t) ? this._executePromptHookScript(e, t, i, r, s, a, c, l, u) : this._executeCommandHookScript(e, t, n, i, r, s, o, a, c, l, u);
    }
    async _executePromptHookScript(e, t, n, i, r, s, o, a, c) {
      const l = Date.now(),
        u = t.timeout ?? dXi;
      this.logger.logInfo(`Executing prompt hook ${r} with LLM evaluation`);
      try {
        const h = await this.aiServerClient.get(),
          p = KU.fromJson(i),
          g = new vro({
            prompt: t.prompt,
            hookInputJson: p,
            modelName: t.model
          }),
          f = u * 1e3,
          v = new AbortController(),
          b = setTimeout(() => v.abort(), f);
        try {
          const y = "generation_id" in i && typeof i.generation_id == "string" ? i.generation_id : void 0,
            w = await h.evaluatePromptHook(g, {
              signal: v.signal,
              headers: y !== void 0 ? od(y) : {}
            });
          clearTimeout(b);
          const E = Date.now() - l;
          if (w.ok) {
            this.logger.logInfo(`Prompt hook ${r} allowed action`);
            const x = Ne_(e);
            return this._addExecutionLogEntry(e, t, i, x ?? null, E, 0, "", n, u, !1, s, o, a, c), this.logger.logHookExecution(e, t, i, x ?? null, E, 0, ""), x ? {
              validResponse: x
            } : {};
          } else {
            const x = w.reason ?? "Prompt hook blocked this action";
            this.logger.logInfo(`Prompt hook ${r} blocked action: ${x}`);
            const A = vnt(e, x);
            return this._addExecutionLogEntry(e, t, i, A, E, I3n, "", n, u, !1, s, o, a, c), this.logger.logHookExecution(e, t, i, A, E, I3n, ""), A ? {
              validResponse: A
            } : {};
          }
        } finally {
          clearTimeout(b);
        }
      } catch (h) {
        const p = Date.now() - l,
          g = h?.toString?.() ?? String(h),
          f = Ia(h),
          v = !f && (g.toLowerCase().includes("abort") || g.toLowerCase().includes("timed out"));
        if (f ? this.logger.logInfo(`Prompt hook ${r} canceled by signal abort`) : v ? this.logger.logError(`Prompt hook ${r} timed out after ${u}s`) : this._logHookErrorUnlessSignalAbort(`Error executing prompt hook ${r}`, h, `Prompt hook ${r} canceled by signal abort`), this._addExecutionLogEntry(e, t, i, null, p, void 0, g, n, u, v, s, o, a, c, void 0, !f && !v ? "prompt_execution_error" : void 0), this.logger.logHookExecution(e, t, i, null, p, void 0, g), t.failClosed === !0) {
          const b = v ? `Tool blocked because this hook is configured to fail closed (block when it fails). Prompt hook timed out after ${u}s.` : `Tool blocked because this hook is configured to fail closed (block when it fails). Prompt hook failed: ${g}`,
            y = vnt(e, b);
          if (y) return {
            validResponse: y
          };
        }
        return {};
      }
    }
    async _executeCommandHookScript(e, t, n, i, r, s, o, a, c, l, u) {
      const h = this._getHookCwd(i, e, n, o),
        p = await this._getCwdString(h);
      this.logger.logInfo(`Running script in directory: ${p}`);
      const g = Date.now();
      let f = t.command;
      i === "claude-plugin" && o && (f = f.replace(/\$\{CLAUDE_PLUGIN_ROOT\}/g, o).replace(/\$\{CURSOR_PLUGIN_ROOT\}/g, o));
      const v = await this._getBackendOS(),
        b = JSON.stringify(r);
      let y, w, E;
      v === Wl.Windows ? (w = b, y = f, E = "windows_temp_file") : (w = b, y = f, E = "stdin");
      const x = "conversation_id" in r ? r.conversation_id : void 0,
        A = await this._buildHookEnvironment(x, {
          userEmail: r.user_email,
          transcriptPath: "transcript_path" in r ? r.transcript_path : null
        });
      i === "claude-plugin" && o && (A.CURSOR_PLUGIN_ROOT = o, A.CLAUDE_PLUGIN_ROOT = o);
      const M = (t.timeout ?? dXi) * 1e3;
      this.logger.logInfo(`Running hook ${s} with timeout ${M}ms`);
      const D = t.timeout ?? dXi;
      try {
        const L = await this.shellExecService.executeHookDirect(y, p, v === Wl.Windows, A, M, w),
          O = Date.now() - g,
          {
            stdout: F,
            stderr: H,
            exitCode: B
          } = L;
        if (B === 124) {
          if (this.logger.logError(`Hook ${s} timed out after ${D}s`), this._addExecutionLogEntry(e, t, r, null, O, B, H, i, D, !0, a, c, l, u, E), t.failClosed === !0) {
            const Y = `Tool blocked because this hook is configured to fail closed (block when it fails). Hook "${f}" timed out after ${D}s.`,
              Z = vnt(e, Y);
            if (Z) return {
              validResponse: Z
            };
          }
          return {};
        }
        if (B === I3n) {
          const Y = Le_(F, H, f);
          this.logger.logInfo(`Hook ${s} blocked action (exit code 2): ${Y}`);
          const Z = vnt(e, Y);
          return this._addExecutionLogEntry(e, t, r, Z, O, B, H, i, D, !1, a, c, l, u, E), this.logger.logHookExecution(e, t, r, Z, O, B, H), Z ? {
            validResponse: Z
          } : {};
        }
        if (B !== 0 && B !== null) {
          if (this.logger.logError(`Hook ${s} failed with exit code ${B}`), this._addExecutionLogEntry(e, t, r, null, O, B, H, i, D, !1, a, c, l, u, E), this.logger.logHookExecution(e, t, r, null, O, B, H), t.failClosed === !0) {
            const Y = `Tool blocked because this hook is configured to fail closed (block when it fails). Hook "${f}" failed with exit code ${B}${H ? `: ${H.trim()}` : ""}`,
              Z = vnt(e, Y);
            if (Z) return {
              validResponse: Z
            };
          }
          return {};
        }
        const j = this.parseHookStdout(F);
        if (j.kind === "empty") {
          if (this._addExecutionLogEntry(e, t, r, null, O, B, H, i, D, !1, a, c, l, u, E), this.logger.logHookExecution(e, t, r, null, O, B, H), this.logger.logInfo(`Hook ${s} produced no output`), t.failClosed === !0) {
            const Y = `Tool blocked because this hook is configured to fail closed (block when it fails). Hook "${f}" returned no output.`,
              Z = vnt(e, Y);
            if (Z) return {
              validResponse: Z
            };
          }
          return {};
        }
        if (j.kind === "invalid_json") return this._addExecutionLogEntry(e, t, r, null, O, B, H + `
JSON Parse Error: ${j.error}`, i, D, !1, a, c, l, u, E), this.logger.logHookExecution(e, t, r, null, O, B, H), this.logger.logError(`Failed to parse JSON response from hook ${s}`, j.error), this.handleInvalidHookOutput(e, t, "invalid_json");
        const q = j.rawResponse,
          z = this.validateParsedHookResponse(e, q);
        return this._addExecutionLogEntry(e, t, r, z.success ? z.data : q, O, B, H, i, D, !1, a, c, l, u, E), z.success ? (this.logger.logHookExecution(e, t, r, z.data, O, B, H), this.logger.logInfo(`Hook ${s} executed successfully and returned valid response`), {
          validResponse: z.data
        }) : (this.logger.logHookExecution(e, t, r, q, O, B, H), this.logger.logError(`Response validation failed for hook ${s}`, z.errors), this.handleInvalidHookOutput(e, t, "invalid_response"));
      } catch (L) {
        const O = Date.now() - g,
          F = L?.toString?.() ?? String(L),
          H = Ia(L),
          B = !H && F.toLowerCase().includes("timed out");
        if (this._addExecutionLogEntry(e, t, r, null, O, void 0, F, i, D, B, a, c, l, u, E, !H && !B ? "shell_exec_transport_error" : void 0), this.logger.logHookExecution(e, t, r, null, O, void 0, F), this._logHookErrorUnlessSignalAbort(`Error executing hook ${s}`, L, `Hook ${s} canceled by signal abort`), t.failClosed === !0) {
          const G = `Tool blocked because this hook is configured to fail closed (block when it fails). Hook "${f}" execution failed: ${F}`,
            j = vnt(e, G);
          if (j) return {
            validResponse: j
          };
        }
        return {};
      }
    }
    _logHookErrorUnlessSignalAbort(e, t, n) {
      if (Ia(t)) {
        this.logger.logInfo(n);
        return;
      }
      this.logger.logError(e, t);
    }
    _addExecutionLogEntry(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
      const b = t.type === "prompt" ? "prompt" : "command",
        y = f ?? (b === "prompt" ? "prompt" : void 0);
      let w = "success";
      l === !0 ? w = "timeout" : s === I3n ? w = "blocked" : (typeof s == "number" && s !== 0 || v !== void 0) && (w = "failed");
      try {
        const x = n;
        this.analyticsService.trackEvent("ide.hook.executed", {
          platform: "ide",
          hookStep: e,
          hookSource: a,
          hookType: b,
          status: w,
          requestId: typeof x.generation_id == "string" ? x.generation_id : void 0,
          conversationId: typeof x.conversation_id == "string" ? x.conversation_id : void 0,
          latencyMs: r,
          configuredTimeoutSec: c,
          timedOut: l,
          failClosed: t.failClosed === !0,
          exitCode: s,
          transportMode: y,
          plugin: u,
          marketplace: h,
          pluginId: p,
          marketplaceId: g,
          failureType: v
        });
      } catch {}
      try {
        this.metricsService.increment({
          stat: "ide.hook.executed",
          value: 1,
          tags: {
            hook_type: b,
            hook_step: e,
            hook_source: a,
            transport_mode: y ?? "unknown",
            status: w,
            timed_out: l === !0 ? "true" : "false",
            fail_closed: t.failClosed === !0 ? "true" : "false"
          }
        });
      } catch {}
      const E = {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date(),
        step: e,
        script: t,
        request: T1r(n),
        response: T1r(i),
        duration: r,
        exitCode: s,
        stderr: wCm(o),
        transportMode: y,
        source: a,
        pluginId: p,
        configuredTimeout: c,
        timedOut: l,
        failureType: v
      };
      this.executionLog.push(E), this.executionLog.length > 100 && (this.executionLog = this.executionLog.slice(-100)), this._onDidHooksChange.fire();
    }