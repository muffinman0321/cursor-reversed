async pollRepoBlocklist() {
    let t, e;
    try {
      t = await this.adminBlocklistPath(), e = await this.adminUnifiedJsonBlocklistPath();
    } catch (i) {
      this.logService.error("Failed to resolve repo blocklist paths:", i);
      return;
    }
    const n = this.getTeamId();
    if (this._repoBlocklistTeamId = n, n === void 0) {
      this._reactiveStorageService.setApplicationUserPersistentStorage("teamBlockRepos", []), this._reactiveStorageService.setApplicationUserPersistentStorage("teamBlocklist", []);
      try {
        await this.fileService.del(t);
      } catch {}
      try {
        await this.fileService.del(e);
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
        const c = await i.getTeamRepos({
          teamId: n
        }, {
          headers: bh(xi())
        });
        r.push(...c.repos.map(u => ({
          ...u,
          type: "BLOCK"
        }))), r.push(...c.allowedRepos.map(u => ({
          ...u,
          type: "ALLOW"
        })));
      } catch {
        s++;
      }
      if (this.getTeamId() !== n) return;
      const o = [],
        a = r.filter(c => c.type === "BLOCK"),
        l = r.filter(c => c.type === "ALLOW");
      if (a.length > 0) for (const c of a) {
        const u = hDI(c.url);
        if (u !== void 0) for (const d of c.patterns) {
          const h = pDI(u, d.pattern);
          o.push(h);
        }
      }
      await this.fileService.writeFile(t, Ar.fromString(o.join(`
`))), await this.fileService.writeFile(e, Ar.fromString(JSON.stringify([...r]))), this._reactiveStorageService.setApplicationUserPersistentStorage("teamBlocklist", o), this._reactiveStorageService.setApplicationUserPersistentStorage("teamBlockRepos", r), this.emitAdminRepoListPollMetrics({
        outcome: "success",
        blockRepoCount: a.length,
        allowRepoCount: l.length,
        teamFetchFailureCount: s
      });
    } catch (i) {
      if ($DI(i)) return;
      this.emitAdminRepoListPollMetrics({
        outcome: "error",
        blockRepoCount: 0,
        allowRepoCount: 0,
        teamFetchFailureCount: 0
      }), this.logService.error("Failed to poll repo blocklist:", i);
    }
  }
  emitAdminRepoListPollMetrics(t) {
    const e = {
      outcome: t.outcome,
      has_block_repos: String(t.blockRepoCount > 0),
      has_allow_repos: String(t.allowRepoCount > 0),
      has_team_fetch_failures: String(t.teamFetchFailureCount > 0)
    };
    this.metricsService.increment({
      stat: "cursor_admin_repo_list.poll",
      value: 1,
      tags: e
    }), this.metricsService.distribution({
      stat: "cursor_admin_repo_list.block_repo_count",
      value: t.blockRepoCount,
      tags: e
    }), this.metricsService.distribution({
      stat: "cursor_admin_repo_list.allow_repo_count",
      value: t.allowRepoCount,
      tags: e
    }), this.metricsService.distribution({
      stat: "cursor_admin_repo_list.team_fetch_failure_count",
      value: t.teamFetchFailureCount,
      tags: e
    });
  }
  async getTeamFileId() {
    this.authDebugLog("getTeamFileId: called");
    try {
      const t = this.workspaceContextService.getWorkspace().folders;
      this.authDebugLog("getTeamFileId: Checking workspace folders", {
        folderCount: t.length
      });
      for (const e of t) {
        const n = st.joinPath(e.uri, ".cursorteam");
        try {
          const r = (await this.fileService.readFile(n)).value.toString().trim(),
            s = parseInt(r, 10);
          if (isNaN(s)) this.authDebugLog("getTeamFileId: Invalid team ID in file", {
            teamIdStr: r,
            folderPath: e.uri.toString()
          });else return this.authDebugLog("getTeamFileId: Found team ID", {
            teamId: s,
            folderPath: e.uri.toString()
          }), s;
        } catch (i) {
          this.authDebugLog("getTeamFileId: Error reading team file", {
            folderPath: e.uri.toString(),
            error: String(i)
          });
          continue;
        }
      }
      this.authDebugLog("getTeamFileId: No team ID found");
      return;
    } catch (t) {
      this.logService.error("Error checking team file:", t), this.authDebugLog("getTeamFileId: Error", {
        error: String(t),
        errorType: t instanceof Error ? t.constructor.name : typeof t
      });
      return;
    }
  }
  async fetchPendingBrowserLoginSession(t, e) {
    this.authDebugLog("loginLink: Polling iteration", {
      uuid: t.uuid,
      completionPath: e
    });
    const n = this.reactivePrivacyMode(),
      i = await fetch(`${this.cursorCredsService.getPollingEndpoint()}?uuid=${t.uuid}&verifier=${t.verifier}`, {
        headers: {
          [Ans]: Ins(n),
          [Rns]: (this.eligibleForSnippetLearning() && n === !1).toString(),
          [Lei]: Ayr(),
          [xzt]: this.getDesktopBackendClientType(),
          ...this.mdmSignInPolicyHeaders()
        }
      });
    if (i.status === 404) {
      this.authDebugLog("loginLink: Polling returned 404");
      return;
    }
    if (i.status === 403) {
      (await i.json().catch(() => {}))?.error === F4b && this.pendingBrowserLogin === t && (this.authDebugLog("loginLink: Login denied by MDM sign-in policy"), this.pendingBrowserLogin = void 0, this.clearLogin(), this.showSignInPolicyViolationError(), this.resolveAuthFuture());
      return;
    }
    const r = await i.json();
    if (r !== void 0) {
      if (r.authId && this.identify(r.authId), r.accessToken && r.refreshToken) {
        if (this.pendingBrowserLogin !== t) {
          this.authDebugLog("loginLink: Discarding session for a replaced flow", {
            uuid: t.uuid
          });
          return;
        }
        this.pendingBrowserLogin = void 0, this.clearLogin(), this.authDebugLog("loginLink: Tokens received, storing", {
          hasAccessToken: !!r.accessToken,
          hasRefreshToken: !!r.refreshToken,
          hasAuthId: !!r.authId,
          selectedTeamId: r.selectedTeamId,
          completionPath: e
        }), r.selectedTeamId !== void 0 && this.setTeamId(r.selectedTeamId), this.storeAccessRefreshToken(r.accessToken, r.refreshToken), await this.refreshMembership(), this.emitAuthFlowCompleted({
          completionPath: e,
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
    const t = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds;
    if (!(!t || t.length === 0)) return new Promise(e => {
      const n = this.onDidPotentiallyChangePrivacyMode(() => {
        this.isTeamPrivacyModeFetched && (n.dispose(), e());
      });
    });
  }
  async awaitInitialPrivacyModeFetch(t) {
    const e = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds,
      n = e && e.length > 0,
      i = this.hasFetchedUserPrivacyMode,
      r = !n || this.isTeamPrivacyModeFetched;
    if (i && r) return !0;
    const s = t ?? 1e4,
      o = Date.now(),
      a = 100;
    return new Promise(l => {
      const c = () => {
        const u = this.hasFetchedUserPrivacyMode,
          d = !n || this.isTeamPrivacyModeFetched;
        if (u && d) {
          l(!0);
          return;
        }
        if (Date.now() - o >= s) {
          l(!1);
          return;
        }
        setTimeout(c, a);
      };
      c();
    });
  }
  isBackgroundComposerEnabled() {
    try {
      this._reactiveStorageService.applicationUserPersistentStorage.noStorageMode;
    } catch {}
    switch (this.granularPrivacyModeRawEnum()) {
      case uu.USAGE_DATA_TRAINING_ALLOWED:
      case uu.USAGE_CODEBASE_TRAINING_ALLOWED:
      case uu.NO_TRAINING:
        return !0;
      case uu.NO_STORAGE:
      case uu.UNSPECIFIED:
      default:
        return !1;
    }
  }
  toggleAuthDebug() {
    this._authDebugEnabled = !this._authDebugEnabled;
    const t = this.accessToken(),
      e = t ? this.getAuthIdFromToken(t) : "none",
      n = this.configurationService.getValue(dxn) ?? !1;
    this._authDebugEnabled && this.authDebugLog(`Auth debugging enabled: AuthId ${e}, http2Disabled=${n}`);
  }