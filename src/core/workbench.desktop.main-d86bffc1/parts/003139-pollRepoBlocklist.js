async pollRepoBlocklist() {
    let e, t;
    try {
      e = await this.adminBlocklistPath(), t = await this.adminUnifiedJsonBlocklistPath();
    } catch (i) {
      this.logService.error("Failed to resolve repo blocklist paths:", i);
      return;
    }
    const n = this.getTeamId();
    if (this._repoBlocklistTeamId = n, n === void 0) {
      this._reactiveStorageService.setApplicationUserPersistentStorage("teamBlockRepos", []), this._reactiveStorageService.setApplicationUserPersistentStorage("teamBlocklist", []);
      try {
        await this.fileService.del(e);
      } catch {}
      try {
        await this.fileService.del(t);
      } catch {}
      this.emitAdminRepoListPollMetrics({
        outcome: "no_team_ids",
        blockRepoCount: 0,
        allowRepoCount: 0,
        teamFetchFailureCount: 0
      });
      return;
    }
    try {
      const i = await this.dashboardClient(),
        r = [];
      let s = 0;
      try {
        const l = await i.getTeamRepos({
          teamId: n
        }, {
          headers: od(zn())
        });
        r.push(...l.repos.map(u => ({
          ...u,
          type: "BLOCK"
        }))), r.push(...l.allowedRepos.map(u => ({
          ...u,
          type: "ALLOW"
        })));
      } catch {
        s++;
      }
      if (this.getTeamId() !== n) return;
      const o = [],
        a = r.filter(l => l.type === "BLOCK"),
        c = r.filter(l => l.type === "ALLOW");
      if (a.length > 0) for (const l of a) {
        const u = yGk(l.url);
        if (u !== void 0) for (const h of l.patterns) {
          const p = SGk(u, h.pattern);
          o.push(p);
        }
      }
      await this.fileService.writeFile(e, Ai.fromString(o.join(`
`))), await this.fileService.writeFile(t, Ai.fromString(JSON.stringify([...r]))), this._reactiveStorageService.setApplicationUserPersistentStorage("teamBlocklist", o), this._reactiveStorageService.setApplicationUserPersistentStorage("teamBlockRepos", r), this.emitAdminRepoListPollMetrics({
        outcome: "success",
        blockRepoCount: a.length,
        allowRepoCount: c.length,
        teamFetchFailureCount: s
      });
    } catch (i) {
      if (YGk(i)) return;
      this.emitAdminRepoListPollMetrics({
        outcome: "error",
        blockRepoCount: 0,
        allowRepoCount: 0,
        teamFetchFailureCount: 0
      }), this.logService.error("Failed to poll repo blocklist:", i);
    }
  }
  emitAdminRepoListPollMetrics(e) {
    const t = {
      outcome: e.outcome,
      has_block_repos: String(e.blockRepoCount > 0),
      has_allow_repos: String(e.allowRepoCount > 0),
      has_team_fetch_failures: String(e.teamFetchFailureCount > 0)
    };
    this.metricsService.increment({
      stat: "cursor_admin_repo_list.poll",
      value: 1,
      tags: t
    }), this.metricsService.distribution({
      stat: "cursor_admin_repo_list.block_repo_count",
      value: e.blockRepoCount,
      tags: t
    }), this.metricsService.distribution({
      stat: "cursor_admin_repo_list.allow_repo_count",
      value: e.allowRepoCount,
      tags: t
    }), this.metricsService.distribution({
      stat: "cursor_admin_repo_list.team_fetch_failure_count",
      value: e.teamFetchFailureCount,
      tags: t
    });
  }
  async getTeamFileId() {
    this.authDebugLog("getTeamFileId: called");
    try {
      const e = this.workspaceContextService.getWorkspace().folders;
      this.authDebugLog("getTeamFileId: Checking workspace folders", {
        folderCount: e.length
      });
      for (const t of e) {
        const n = Ae.joinPath(t.uri, ".cursorteam");
        try {
          const r = (await this.fileService.readFile(n)).value.toString().trim(),
            s = parseInt(r, 10);
          if (isNaN(s)) this.authDebugLog("getTeamFileId: Invalid team ID in file", {
            teamIdStr: r,
            folderPath: t.uri.toString()
          });else return this.authDebugLog("getTeamFileId: Found team ID", {
            teamId: s,
            folderPath: t.uri.toString()
          }), s;
        } catch (i) {
          this.authDebugLog("getTeamFileId: Error reading team file", {
            folderPath: t.uri.toString(),
            error: String(i)
          });
          continue;
        }
      }
      this.authDebugLog("getTeamFileId: No team ID found");
      return;
    } catch (e) {
      this.logService.error("Error checking team file:", e), this.authDebugLog("getTeamFileId: Error", {
        error: String(e),
        errorType: e instanceof Error ? e.constructor.name : typeof e
      });
      return;
    }
  }
  async fetchPendingBrowserLoginSession(e, t) {
    this.authDebugLog("loginLink: Polling iteration", {
      uuid: e.uuid,
      completionPath: t
    });
    const n = this.reactivePrivacyMode(),
      i = await fetch(`${this.cursorCredsService.getPollingEndpoint()}?uuid=${e.uuid}&verifier=${e.verifier}`, {
        headers: {
          [jKi]: GKi(n),
          [VKi]: (this.eligibleForSnippetLearning() && n === !1).toString(),
          [a_n]: Gyi(),
          [jCt]: this.getDesktopBackendClientType(),
          ...this.mdmSignInPolicyHeaders()
        }
      });
    if (i.status === 404) {
      this.authDebugLog("loginLink: Polling returned 404");
      return;
    }
    if (i.status === 403) {
      (await i.json().catch(() => {}))?.error === g8m && this.pendingBrowserLogin === e && (this.authDebugLog("loginLink: Login denied by MDM sign-in policy"), this.pendingBrowserLogin = void 0, this.clearLogin(), this.showSignInPolicyViolationError(), this.resolveAuthFuture());
      return;
    }
    const r = await i.json();
    if (r !== void 0) {
      if (r.authId && this.identify(r.authId), r.accessToken && r.refreshToken) {
        if (this.pendingBrowserLogin !== e) {
          this.authDebugLog("loginLink: Discarding session for a replaced flow", {
            uuid: e.uuid
          });
          return;
        }
        this.pendingBrowserLogin = void 0, this.clearLogin(), this.authDebugLog("loginLink: Tokens received, storing", {
          hasAccessToken: !!r.accessToken,
          hasRefreshToken: !!r.refreshToken,
          hasAuthId: !!r.authId,
          selectedTeamId: r.selectedTeamId,
          completionPath: t
        }), r.selectedTeamId !== void 0 && this.setTeamId(r.selectedTeamId), this.storeAccessRefreshToken(r.accessToken, r.refreshToken), await this.refreshMembership(), this.emitAuthFlowCompleted({
          completionPath: t,
          selectedTeamIdPresent: r.selectedTeamId !== void 0
        }), this.resolveAuthFuture();
      } else this.authDebugLog("loginLink: Response missing tokens", {
        hasAccessToken: !!r.accessToken,
        hasRefreshToken: !!r.refreshToken
      });
      this.fetchUserPrivacyMode().catch(s => {
        this.logService.error("Error fetching user privacy mode:", s);
      });
    }
  }
  async waitForTeamPrivacyModeFetched() {
    if (this.isTeamPrivacyModeFetched) return;
    const e = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds;
    if (!(!e || e.length === 0)) return new Promise(t => {
      const n = this.onDidPotentiallyChangePrivacyMode(() => {
        this.isTeamPrivacyModeFetched && (n.dispose(), t());
      });
    });
  }
  async awaitInitialPrivacyModeFetch(e) {
    const t = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds,
      n = t && t.length > 0,
      i = this.hasFetchedUserPrivacyMode,
      r = !n || this.isTeamPrivacyModeFetched;
    if (i && r) return !0;
    const s = e ?? 1e4,
      o = Date.now(),
      a = 100;
    return new Promise(c => {
      const l = () => {
        const u = this.hasFetchedUserPrivacyMode,
          h = !n || this.isTeamPrivacyModeFetched;
        if (u && h) {
          c(!0);
          return;
        }
        if (Date.now() - o >= s) {
          c(!1);
          return;
        }
        setTimeout(l, a);
      };
      l();
    });
  }
  isBackgroundComposerEnabled() {
    try {
      this._reactiveStorageService.applicationUserPersistentStorage.noStorageMode;
    } catch {}
    switch (this.granularPrivacyModeRawEnum()) {
      case bl.USAGE_DATA_TRAINING_ALLOWED:
      case bl.USAGE_CODEBASE_TRAINING_ALLOWED:
      case bl.NO_TRAINING:
        return !0;
      case bl.NO_STORAGE:
      case bl.UNSPECIFIED:
      default:
        return !1;
    }
  }
  toggleAuthDebug() {
    this._authDebugEnabled = !this._authDebugEnabled;
    const e = this.accessToken(),
      t = e ? this.getAuthIdFromToken(e) : "none",
      n = this.configurationService.getValue(lVt) ?? !1;
    this._authDebugEnabled && this.authDebugLog(`Auth debugging enabled: AuthId ${t}, http2Disabled=${n}`);
  }