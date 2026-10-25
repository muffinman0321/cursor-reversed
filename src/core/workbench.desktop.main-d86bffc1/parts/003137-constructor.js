constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F) {
    super(e, t, n, D, o), this.cursorCredsService = i, this.openerService = r, this.urlService = s, this.logService = o, this.telemetryService = a, this.extensionGalleryService = c, this.instantiationService = l, this.aiConnectRequestService = u, this.productService = h, this.abuseService = p, this.fileService = g, this.pathService = f, this.workspaceContextService = v, this.backgroundComposerDataService = b, this.gitContextService = y, this.configurationService = w, this.uiOverlayService = E, this.outputService = x, this.metricsService = A, this.notificationService = M, this.hostService = L, this.privateInferenceEnablementService = O, this.xaiIdentityService = F, this._authDebugEnabled = !1, this.resolveAuthFuture = () => {}, this.clearLogin = () => {}, this.clearStripe = () => {}, this.isTeamsPrivacyModeOn = () => ({
      privacyModeForced: !0,
      privacyMode: bl.UNSPECIFIED
    }), this.isTeamPrivacyModeFetched = !1, this.refetchIsTeamsPrivacyModeOn = () => {}, this.hasFetchedUserPrivacyMode = !1, this._onDidPotentiallyChangePrivacyMode = this._register(new be()), this.onDidPotentiallyChangePrivacyMode = this._onDidPotentiallyChangePrivacyMode.event, this._onDidChangeSnippetLearningEligibility = this._register(new be()), this.onDidChangeSnippetLearningEligibility = this._onDidChangeSnippetLearningEligibility.event, this._onDidAuthFlowStarted = this._register(new be()), this.onDidAuthFlowStarted = this._onDidAuthFlowStarted.event, this._onDidAuthFlowCompleted = this._register(new be()), this.onDidAuthFlowCompleted = this._onDidAuthFlowCompleted.event, this.lastErrorShownTime = 0, this.ERROR_COOLDOWN_MS = 15e3, this.hasScheduledTeamPolicyCheck = !1, this._teamsFetch = this._register(new W1t({
      cacheTtlMs: w8m,
      timeoutMs: C8m,
      defaultBackoffMs: x2a
    })), this.hasRefreshedMembership = !1, this._onDidResolveTeamMembership = this._register(new be()), this.onDidResolveTeamMembership = this._onDidResolveTeamMembership.event, this.teamPolicyDeferralStartedAt = void 0, this.MAX_TEAM_POLICY_DEFERRAL_MS = 3e4, this.consecutiveMembershipFailures = 0, this.MAX_CONSECUTIVE_MEMBERSHIP_FAILURES = 3, this.githubConnectionCache = this._register(new vv(void 0)), this.workspaceEligibleForSnippetLearning = this._register(Rh(this.storageService, "workspaceEligibleForSnippetLearning")), this.lastPaymentFailed = this._register(Rh(this.storageService, "lastPaymentFailed")), this.paymentRecoveryAction = this._register(Rh(this.storageService, "paymentRecoveryAction")), this.pendingCancellationDate = this._register(Rh(this.storageService, "pendingCancellationDate")), this.storeServerPrivacyMode = q => {
      this.storageService.store(Efo, new Elo({
        privacyMode: q
      }).toJsonString(), -1, 0);
      try {
        this._reactiveStorageService.setApplicationUserPersistentStorage("serverPrivacyMode", q);
      } catch (z) {
        this.logService.error("Failed to mirror server privacy mode to reactive storage", z);
      }
    }, this.storeHoursRemainingInGracePeriod = q => {
      this.storageService.store(uYi, q.toString(), -1, 0);
    }, this.refreshPrivacyMode = async () => {
      this.refetchIsTeamsPrivacyModeOn(), await this.fetchUserPrivacyMode();
    }, this.hoursRemainingInNewPrivacyModeGracePeriod = () => {
      const q = this.storageService.get(uYi, -1);
      return q !== null ? Number(q) : 0;
    }, this.partnerDataShare = () => this.storageService.get(dYi, -1) === "true", this.fetchUserPrivacyMode = async q => {
      if (!this.isAuthenticated()) {
        this.hasFetchedUserPrivacyMode && this.clearUserPrivacyMode();
        return;
      }
      const z = this.inferPrivacyModeFromLegacyValues(),
        Z = await (await this.dashboardClient()).getUserPrivacyMode(new Clo({
          inferredPrivacyMode: z
        }), {
          headers: od(q?.requestId ?? zn())
        }),
        X = Z.privacyMode,
        K = Z.hoursRemainingInGracePeriod,
        Q = Z.partnerDataShare;
      if (this.storageService.store(dYi, Q.toString(), -1, 0), this.storeHoursRemainingInGracePeriod(K), this.storageService.get(hYi, -1, "false") === "true") {
        this.DANGEROUS_setUserPrivacyMode(X), this.hasFetchedUserPrivacyMode = !0;
        return;
      } else {
        const te = z === bl.UNSPECIFIED ? bl.NO_STORAGE : z,
          ee = X === bl.UNSPECIFIED ? bl.NO_STORAGE : X;
        Z.isEnforcedByTeam || i3n[te] >= i3n[ee] ? (this.DANGEROUS_setUserPrivacyMode(ee), this.storageService.store(hYi, "true", -1, 0), this.hasFetchedUserPrivacyMode = !0) : await this.updateUserPrivacyMode({
          privacyMode: te,
          requestId: q?.requestId
        });
      }
    }, this.clearUserPrivacyMode = () => {
      this.storeServerPrivacyMode(bl.UNSPECIFIED), this.storageService.store(uYi, null, -1, 0), this.storageService.store(dYi, null, -1, 0), this.hasFetchedUserPrivacyMode = !1;
    }, this.fetchUserPricingInfo = async q => {
      await this.userPricingInfoFetcher.fetch(q);
    }, this.clearUserPricingInfo = () => {
      this.userPricingInfoFetcher.clear();
    }, this.DANGEROUS_setUserPrivacyMode = q => {
      if (this.parsePrivacyModeFromStorage() === bl.NO_STORAGE && q !== bl.NO_STORAGE) try {
        this.backgroundComposerDataService.setPersistentData("isBackgroundComposerEnabled", !0);
      } catch (Y) {
        console.error(Y);
      }
      try {
        switch (q) {
          case bl.NO_STORAGE:
            this._reactiveStorageService.setApplicationUserPersistentStorage("noStorageMode", !0);
            break;
          case bl.NO_TRAINING:
            this._reactiveStorageService.setApplicationUserPersistentStorage("noStorageMode", !0);
            break;
          case bl.USAGE_DATA_TRAINING_ALLOWED:
            this._reactiveStorageService.setApplicationUserPersistentStorage("noStorageMode", !1);
            break;
          case bl.USAGE_CODEBASE_TRAINING_ALLOWED:
            {
              try {
                this._reactiveStorageService.setApplicationUserPersistentStorage("eligibleForSnippetLearning", !0);
              } catch (Y) {
                console.error(Y);
              }
              this._reactiveStorageService.setApplicationUserPersistentStorage("noStorageMode", !1);
              break;
            }
        }
      } catch (Y) {
        console.error(Y);
      }
      this.storeServerPrivacyMode(q);
    }, this.updateUserPrivacyMode = async ({
      privacyMode: q,
      requestId: z
    }) => {
      try {
        const Z = await (await this.dashboardClient()).setUserPrivacyMode(new Tlo({
          privacyMode: q
        }), {
          headers: od(z ?? zn())
        });
        return await this.fetchUserPrivacyMode({
          requestId: z
        }), !0;
      } catch (Y) {
        return console.error(Y), !1;
      }
    }, this.getStripeProfile = async q => {
      try {
        return await this.fetchStripeProfileCoalesced(z => this.fetchFullStripeProfile(z, !1), {
          refreshOn401: !1,
          forceRefresh: q?.forceRefresh === !0,
          signal: q?.signal
        });
      } catch (z) {
        if ($2(z)) throw z;
        this.logService.warn("Failed to fetch stripe profile", z);
        return;
      }
    }, this.hasValidPaymentMethod = async () => {
      const q = await this.getAccessToken();
      if (!q) return !1;
      try {
        return (await (await fetch(`${this.cursorCredsService.getBackendUrl()}/auth/has_valid_payment_method`, {
          headers: this.getRawAuthFetchHeaders(q)
        })).json()).hasValidPaymentMethod;
      } catch (z) {
        return console.error("Failed to fetch has valid payment method:", z), !1;
      }
    }, this.getDaysRemainingOnTrial = async () => (await this.getStripeProfile())?.daysRemainingOnTrial, this.logout = async () => {
      this.authDebugLog("logout: called"), this.resetTeamPolicyEnforcementState();
      try {
        const q = await this.getAccessToken();
        q ? (await this.authProvider.revokeSession(q), this.authDebugLog("logout: Logout endpoint called successfully")) : this.authDebugLog("logout: No authorization header, skipping endpoint call");
      } catch (q) {
        this.logService.error("Failed to call logout endpoint", q), this.authDebugLog("logout: Logout endpoint error", {
          error: String(q)
        });
      }
      this.clearLocalSession("logout");
    }, this.notifyLoginChangedListenersWithCurrentAuthStateDebounced = Nyo(() => {
      this.notifyLoginChangedListeners(this.isAuthenticated());
    }, 10), this.writeOnboardingDate = q => {
      this.storageService.store(cHi, q.toISOString(), -1, 1);
    }, this.readOnboardingDate = () => {
      const q = this.storageService.get(cHi, -1);
      if (q !== void 0) return new Date(q);
    }, this.writeChangeManagementDate = q => {
      this.storageService.store(lHi, q.toISOString(), -1, 1);
    }, this.readChangeManagementDate = () => {
      const q = this.storageService.get(lHi, -1);
      if (q !== void 0) return new Date(q);
    }, this.hasEnoughTimeElapsedSinceChangeManagement = () => {
      const z = this.readChangeManagementDate();
      return z === void 0 ? !1 : z.getTime() + 864e5 < Date.now();
    }, this.makeSnippetLearningEligibleIfEnoughTimePassedSinceChangeManagement = () => {
      this.hasEnoughTimeElapsedSinceChangeManagement() && this._reactiveStorageService.setApplicationUserPersistentStorage("eligibleForSnippetLearning", !0);
    }, this.makeWorkspaceEligibleForSnippetLearningIfEnoughTimePassedSinceOpening = () => {
      const q = this.storageService.get(ZYs, 1);
      if (q === void 0) {
        const Z = new Date();
        this.storageService.store(ZYs, Z.toISOString(), 1, 1);
        return;
      }
      const z = new Date(q),
        Y = 1e3 * 60 * 60 * 2;
      z.getTime() + Y < Date.now() && this.workspaceEligibleForSnippetLearning.set(!0, void 0);
    }, this.submitNewChangeManagement = () => {
      this._reactiveStorageService.setApplicationUserPersistentStorage("goneThroughCodeSnippetChangeManagement", !0), this.writeChangeManagementDate(new Date());
    }, this.submitNewOnboarding = () => {
      this._reactiveStorageService.setApplicationUserPersistentStorage("eligibleForSnippetLearning", !0), this._reactiveStorageService.setApplicationUserPersistentStorage("goneThroughCodeSnippetOnboarding", !0), this.writeOnboardingDate(new Date());
    }, this.refreshPrivacyModeAndSnippetLearningEligibility = () => {
      this.disableNoStorageModeIfEnoughTimePassedSinceOnboarding(), this.makeSnippetLearningEligibleIfEnoughTimePassedSinceChangeManagement(), this.makeWorkspaceEligibleForSnippetLearningIfEnoughTimePassedSinceOpening();
    }, this.timeElapsedSinceOnboarding = () => {
      let q = this.readOnboardingDate();
      if (q === void 0) if (this._reactiveStorageService.applicationUserPersistentStorage.eligibleForSnippetLearning) q = new Date(), this.writeOnboardingDate(q);else return;
      const z = new Date(q);
      return Date.now() - z.getTime();
    }, this.hasEnoughTimeElapsedSinceOnboarding = () => {
      const z = this.timeElapsedSinceOnboarding();
      return z === void 0 ? !1 : z > 864e5;
    }, this.disableNoStorageModeIfEnoughTimePassedSinceOnboarding = () => {
      this.hasEnoughTimeElapsedSinceOnboarding() && this._reactiveStorageService.applicationUserPersistentStorage.eligibleForSnippetLearning && this._reactiveStorageService.setApplicationUserPersistentStorage("enoughTimeElapsedSinceOnboarding", !0);
    }, this.eligibleForSnippetLearning = () => this._reactiveStorageService.applicationUserPersistentStorage.eligibleForSnippetLearning && this.workspaceEligibleForSnippetLearning.get() && this._reactiveStorageService.applicationUserPersistentStorage.enoughTimeElapsedSinceOnboarding === !0, this.noStorageModeEnabledOrTooCloseToOnboarding = () => {
      this.disableNoStorageModeIfEnoughTimePassedSinceOnboarding();
      const q = this._reactiveStorageService.applicationUserPersistentStorage.noStorageMode;
      return q !== void 0 ? q : !0;
    }, this.hasEnabledCodebaseLearning = () => this.reactivePrivacyMode() === !1 && this.eligibleForSnippetLearning(), this.inPreDataCollectionPeriodForSettings = () => this._reactiveStorageService.applicationUserPersistentStorage.enoughTimeElapsedSinceOnboarding !== !0 && this._reactiveStorageService.applicationUserPersistentStorage.eligibleForSnippetLearning, this.configuredPrivacyModeForSettings_DO_NOT_USE_UNLESS_YOU_KNOW_WHAT_YOU_ARE_DOING = () => {
      const q = this._reactiveStorageService.applicationUserPersistentStorage.noStorageMode ?? !1;
      return this.reactiveMembershipType() === Ji.ENTERPRISE ? this.shouldHaveGhostModeFromEnterprise().privacyModeForced ? !0 : this.isTeamPrivacyModeFetched ? !1 : q : q;
    }, this.inferPrivacyModeFromLegacyValues = () => {
      const q = this._reactiveStorageService.applicationUserPersistentStorage.noStorageMode;
      return q === !0 ? bl.NO_STORAGE : q === void 0 ? bl.UNSPECIFIED : this._reactiveStorageService.applicationUserPersistentStorage.eligibleForSnippetLearning && this._reactiveStorageService.applicationUserPersistentStorage.enoughTimeElapsedSinceOnboarding === !0 ? bl.USAGE_CODEBASE_TRAINING_ALLOWED : bl.USAGE_DATA_TRAINING_ALLOWED;
    }, this.getTeamId = () => {
      const q = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings;
      return q.teamId !== void 0 && (q.teamIds === void 0 || q.teamIds.includes(q.teamId)) ? q.teamId : q.teamIds?.[0];
    }, this.hasResolvedTeamMembership = () => this.hasRefreshedMembership, this.setTeamId = q => {
      const z = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamId;
      z !== q && (this.authDebugLog("setTeamId: updating active team", {
        previousTeamId: z,
        nextTeamId: q
      }), this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "teamId", q)), this.refreshRepoBlocklistIfActiveTeamChanged();
    }, this.createGetMeRequest = () => {
      const q = this.getTeamId();
      return q !== void 0 ? new oCt({
        teamId: q
      }) : new oCt({});
    }, this.getTeamName = async () => {
      if (!this.isAuthenticated()) return;
      const q = this.getTeamId(),
        z = await this.dashboardClient();
      try {
        const Y = await this.fetchGetMe(z, this.createGetMeRequest());
        return await this.resolveTeamDisplayName(z, q, Y.teamName);
      } catch {
        return this.resolveTeamDisplayNameFallbacks(z, q);
      }
    }, this.getNumericUserId = async () => {
      const q = this.getCurrentAuthId();
      return q !== void 0 && this._numericUserId?.authId === q ? this._numericUserId.numericId : (await this.getScopedDashboardProfile()).numericId;
    }, this.getScopedDashboardProfile = async q => {
      if (!this.isAuthenticated()) return {
        teamName: "",
        authId: "",
        email: "",
        numericId: void 0
      };
      const z = this.getTeamId(),
        Y = this.getCurrentAuthId();
      try {
        const Z = await this.dashboardClient();
        try {
          const X = this.createGetMeRequest();
          X.includeMobileAppStatus = q?.includeMobileAppStatus === !0;
          const K = await this.fetchGetMe(Z, X);
          Y !== void 0 && K.userId > 0 && this.getCurrentAuthId() === Y && (this._numericUserId = {
            authId: Y,
            numericId: K.userId
          });
          const Q = (await this.resolveTeamDisplayName(Z, z, K.teamName)) ?? "",
            te = {
              firstName: K.firstName,
              lastName: K.lastName,
              pictureUrl: K.profilePictureUrl || void 0,
              teamName: Q,
              authId: K.authId?.trim() ?? "",
              email: K.email?.trim() ?? "",
              numericId: K.userId > 0 ? K.userId : void 0,
              hasActiveMobileSession: K.hasActiveMobileSession,
              createdAt: K.createdAt
            };
          return this.cacheScopedProfile(te, z), te;
        } catch (X) {
          if (IOp(X)) throw X;
          return {
            teamName: (await this.resolveTeamDisplayNameFallbacks(Z, z)) ?? "",
            authId: "",
            email: "",
            numericId: void 0
          };
        }
      } catch (Z) {
        if (IOp(Z)) throw this.observeAccountClosed(), Z;
        return {
          teamName: "",
          authId: "",
          email: "",
          numericId: void 0
        };
      }
    }, this.getCachedAccountProfile = () => {
      const q = this.storageService.getObject(cYi, -1),
        z = typeof q?.authId == "string" ? q.authId : "",
        Y = typeof q?.displayName == "string" ? q.displayName : "";
      if (!(Y.length === 0 || z.length === 0 || z !== this.getCurrentAuthId())) return {
        authId: z,
        displayName: Y,
        pictureUrl: typeof q?.pictureUrl == "string" ? q.pictureUrl : void 0
      };
    }, this.getCachedTeam = () => {
      const q = this.storageService.getObject(lYi, -1),
        z = typeof q?.teamId == "number" ? q.teamId : void 0,
        Y = typeof q?.name == "string" ? q.name.trim() : "";
      if (!(z === void 0 || Y.length === 0)) return {
        teamId: z,
        name: Y
      };
    }, this.xaiIdentityMode = !1, this.refreshingAccessToken = !1, this.refreshingAccessTokenForced = !1, this.refreshAccessToken = async (q = !1) => {
      for (this.authDebugLog("refreshAccessToken: called", {
        forceRefresh: q
      }); this.refreshingAccessToken;) {
        const Y = this.refreshingAccessTokenPromise;
        if (!q || this.refreshingAccessTokenForced) {
          this.authDebugLog("refreshAccessToken: Already refreshing, awaiting in-flight refresh"), await Y;
          return;
        }
        this.authDebugLog("refreshAccessToken: awaiting in-flight non-forced refresh before forcing"), await Y;
      }
      this.refreshingAccessToken = !0, this.refreshingAccessTokenForced = q;
      const z = this.authProvider.refreshAccessToken(q);
      this.refreshingAccessTokenPromise = z;
      try {
        await z;
      } finally {
        this.refreshingAccessToken = !1, this.refreshingAccessTokenForced = !1, this.refreshingAccessTokenPromise = void 0;
      }
    }, this.refreshMembership = async q => {
      this.authDebugLog("refreshMembership: called"), q?.throwIfAborted();
      try {
        await this.refreshMembershipCore(q);
      } finally {
        this.healReactiveMembershipFromStripeIfPaid();
      }
    }, this.refreshMembershipCore = async q => {
      const z = this.accessToken(),
        Y = this.getCurrentAuthId();
      if (this.authDebugLog("refreshMembership: accessToken check", {
        hasAccessToken: !!z
      }), !z) {
        if (this.refreshToken()) {
          this.authDebugLog("refreshMembership: access token not hydrated yet, deferring (refresh token present)");
          return;
        }
        this.authDebugLog("refreshMembership: No access token, clearing"), this.resetTeamPolicyEnforcementState(), this.teamPrivacyModeTeamIds = void 0, this.storeMembershipType(Ji.FREE), this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds?.length !== 0 && (this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "teamIds", []), this.notifyTeamIdsChangedEmitter([])), this.refetchIsTeamsPrivacyModeOn(), this.setTeamId(void 0), this._reactiveStorageService.setApplicationUserPersistentStorage("hasBedrockIamRole", !1), this.lastPaymentFailed.set(!1, void 0), this.paymentRecoveryAction.set("", void 0), this.pendingCancellationDate.set("", void 0);
        return;
      }
      let Z;
      try {
        Z = await this.getTeams({
          forceRefresh: !0,
          signal: q
        });
      } catch (fe) {
        throw !$2(fe) && q?.aborted !== !0 && (this.consecutiveMembershipFailures += 1, this.authDebugLog("refreshMembership: team fetch failed; counting toward consecutive-failure budget", {
          consecutiveMembershipFailures: this.consecutiveMembershipFailures,
          maxConsecutiveMembershipFailures: this.MAX_CONSECUTIVE_MEMBERSHIP_FAILURES
        })), fe;
      }
      if (q?.throwIfAborted(), this.getCurrentAuthId() !== Y) {
        this.authDebugLog("refreshMembership: session changed during team fetch, discarding stale result", {
          authIdBeforeFetch: Y,
          currentAuthId: this.getCurrentAuthId()
        });
        return;
      }
      const X = Z.filter(sGk),
        K = X.length > 0,
        Q = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds || [],
        te = Z.map(fe => fe.id),
        ee = X.map(fe => fe.id),
        ne = aGk({
          newUsageEligibleTeamIds: ee,
          existingTeamIds: Q,
          consecutiveEmptyResults: this.consecutiveMembershipFailures,
          maxEmptyResults: this.MAX_CONSECUTIVE_MEMBERSHIP_FAILURES
        });
      if (ne.action === "holdLastKnownGood") {
        this.consecutiveMembershipFailures = ne.consecutiveEmptyResults, this.authDebugLog("refreshMembership: empty team list while holding last-known-good membership; keeping cached teams", {
          existingTeamIds: Q,
          consecutiveMembershipFailures: this.consecutiveMembershipFailures,
          maxConsecutiveMembershipFailures: this.MAX_CONSECUTIVE_MEMBERSHIP_FAILURES
        });
        return;
      }
      this.consecutiveMembershipFailures = 0;
      const oe = !this.hasRefreshedMembership;
      this.hasRefreshedMembership = !0, this.teamPrivacyModeTeamIds = te, this.refetchIsTeamsPrivacyModeOn();
      const ce = !this.hasSameTeamMembership(Q, ee),
        le = _Gk({
          persistedTeamId: this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamId,
          existingTeamIds: Q,
          newTeamIds: ee
        });
      this.authDebugLog("refreshMembership: Teams fetched", {
        teamCount: Z.length,
        hasBillableTeams: K,
        existingTeamIds: Q,
        membershipTeamIds: te,
        usageEligibleTeamIds: ee,
        teamId: this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamId,
        nextTeamId: le,
        teamIdsChanged: ce,
        teams: Z.map(fe => ({
          id: fe.id,
          name: fe.name,
          hasBilling: fe.hasBilling,
          seats: fe.seats,
          isEnterprise: fe.isEnterprise
        }))
      }), ce && (this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "teamIds", ee), this.notifyTeamIdsChangedEmitter(ee));
      const ue = Z.find(fe => fe.id === le);
      ue !== void 0 && ue.privateInferenceEnablement !== gVi.UNSPECIFIED && this.privateInferenceEnablementService.applyTeamEnrollment({
        enabled: ue.privateInferenceEnablement === gVi.ENABLED,
        modeSwitchAllowed: ue.privateInferenceModeSwitchAllowed === !0
      }), this.setTeamId(le), oe && this._onDidResolveTeamMembership.fire(), K ? (this._reactiveStorageService.setApplicationUserPersistentStorage("isEnterprise", X.some(me => me.isEnterprise)), this.storeMembershipType(Ji.ENTERPRISE), X.some(me => me.bedrockIamRole !== null && me.bedrockIamRole !== "") ? (this._reactiveStorageService.setApplicationUserPersistentStorage("hasBedrockIamRole", !0), this._reactiveStorageService.setApplicationUserPersistentStorage("bedrockState", {
        useBedrock: !1,
        region: "us-east-2",
        ...this._reactiveStorageService.applicationUserPersistentStorage.bedrockState,
        accessKey: "iam",
        secretKey: "iam"
      })) : this._reactiveStorageService.setApplicationUserPersistentStorage("hasBedrockIamRole", !1), this._onDidPotentiallyChangePrivacyMode.fire(this.privacyMode()), this.authDebugLog("refreshMembership: Completed for ent membeship", {
        finalTeamIds: this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds,
        finalTeamId: this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamId
      })) : (this.authDebugLog("refreshMembership: No billable teams; preserving membership-derived team state", {
        finalTeamIds: this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds,
        finalTeamId: this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamId
      }), this._reactiveStorageService.setApplicationUserPersistentStorage("hasBedrockIamRole", !1), this._reactiveStorageService.setApplicationUserPersistentStorage("isEnterprise", !1));
      let de,
        pe = !1;
      try {
        de = await this.fetchStripeProfileCoalesced(fe => this.fetchFullStripeProfile(fe, !0), {
          refreshOn401: !0,
          forceRefresh: !0,
          signal: q
        }), pe = !0;
      } catch (fe) {
        if ($2(fe)) throw fe;
        if (this.getCurrentAuthId() !== Y) {
          this.authDebugLog("refreshMembership: session changed during stripe profile fetch (error path), discarding stale result", {
            authIdBeforeFetch: Y,
            currentAuthId: this.getCurrentAuthId()
          });
          return;
        }
        if (fe instanceof Ynr && fe.status === 429) throw fe;
        this.invalidateStripeProfileCache(), await this.refreshingAccessTokenPromise;
        try {
          de = await this._stripeProfileFetch.get(me => this.fetchLegacyStripeProfile(me), {
            cache: !1,
            signal: q
          });
        } catch (me) {
          if (this.getCurrentAuthId() !== Y) {
            this.authDebugLog("refreshMembership: session changed during legacy stripe profile fetch, discarding stale result", {
              authIdBeforeFetch: Y,
              currentAuthId: this.getCurrentAuthId()
            });
            return;
          }
          throw me;
        }
      }
      if (q?.throwIfAborted(), this.getCurrentAuthId() !== Y) {
        this.authDebugLog("refreshMembership: session changed during stripe profile fetch, discarding stale result", {
          authIdBeforeFetch: Y,
          currentAuthId: this.getCurrentAuthId()
        });
        return;
      }
      if (de !== void 0) {
        if (K || (this.storeMembershipType(de.membershipType), this.storeSubscriptionStatus(de.subscriptionStatus)), pe) {
          this.lastPaymentFailed.set(de.lastPaymentFailed ?? !1, void 0);
          const fe = de.paymentRecoveryAction === "update_payment_method" || de.paymentRecoveryAction === "reauthorize_mandate" ? de.paymentRecoveryAction : "";
          this.paymentRecoveryAction.set(fe, void 0), this.pendingCancellationDate.set(de.pendingCancellationDate ?? "", void 0);
        }
      } else K || this.storeMembershipType(Ji.FREE), this.lastPaymentFailed.set(!1, void 0), this.paymentRecoveryAction.set("", void 0), this.pendingCancellationDate.set("", void 0);
      this.scheduleTeamPolicyCheck();
    }, this.memberShipTypeChangedCounter = $t(0), this.reactiveMembershipType = () => {
      const q = this.memberShipTypeChangedCounter[0]();
      return this.membershipType();
    }, this.forceRefreshRepoBlocklist = async () => this.pollRepoBlocklist(), this.getHoursLeftInPreSnippetLearningPeriod = () => {
      const z = this.readOnboardingDate();
      if (!z) return 24;
      const Y = z.getTime() + 864e5,
        Z = Date.now();
      if (Z >= Y) return 0;
      const X = Y - Z;
      return Math.ceil(X / (1e3 * 60 * 60));
    }, this.loginLink = async (q = "login") => {
      this.authDebugLog("loginLink: called", {
        mode: q
      }), this.resetAuthFuture();
      const z = new Uint8Array(32);
      crypto.getRandomValues(z);
      const Y = this.base64URLEncode(z),
        Z = this.base64URLEncode(new Uint8Array(await this.sha256(Y))),
        X = zn(),
        K = this.environmentService.isGlass === !0 ? "&surface=glass" : "",
        Q = !0,
        te = `${this.cursorCredsService.getLoginUrl()}?challenge=${Z}&uuid=${X}&mode=${q}&supportsSelectedTeamLogin=${Q}${K}`;
      this.emitAuthFlowStarted({
        loginFlowId: X,
        mode: q,
        supportsSelectedTeamLogin: Q
      }), this.authDebugLog("loginLink: Generated login URL", {
        uuid: X
      }), this.clearLogin();
      const ee = {
        uuid: X,
        verifier: Y
      };
      this.pendingBrowserLogin = ee;
      let ne = !1;
      const oe = rn.setInterval(async () => {
        if (!ne) {
          ne = !0;
          try {
            await this.fetchPendingBrowserLoginSession(ee, "poll");
          } finally {
            ne = !1;
          }
        }
      }, 500);
      return this.clearLogin = () => {
        rn.clearInterval(oe);
      }, te;
    }, this.invalidatePersistedMembershipForUnifiedSemanticsV2();
    const H = t;
    this.hasDevLoginFlag = !!H.args?.["dev-login"], this.devLoginEmail = H.args?.["dev-login-email"], this.authDebugOutputChannelId = Jbe(Slt.AUTH_DEBUG_OUTPUT_CHANNEL_ID, this.workspaceContextService.getWorkspace().id), this.xaiIdentityMode = this.readXaiIdentityPolicy(), this.xaiIdentityMode && (this.xaiIdentityAuthProvider = this.createXaiIdentityAuthProvider()), this._register(this.configurationService.onDidChangeConfiguration(q => {
      q.affectsConfiguration(k8m) && this.onDidChangeXaiIdentityPolicy();
    })), this.reactiveStorageRoot = this._register(this._reactiveStorageService.createScoped(this)), this.reactiveStorageRoot.onChangeEffect({
      deps: [() => this.getTeamId()],
      onChange: ({
        deps: [q]
      }) => {
        this._onDidChangeActiveTeamId.fire(q);
      }
    }), this.abuseService.getMachineId().then(q => this._machineId = q).catch(() => {}), this.abuseService.getMacMachineId().then(q => this._macMachineId = q).catch(() => {}), this.disposableStore = new We(), this._register(this.disposableStore), this.registerMembershipHydration(this.disposableStore), this._reactiveStorageService.setApplicationUserPersistentStorage("subscriptionStatus", this.subscriptionStatus()), this.storageService.onDidChangeValue(-1, "cursorAuth/refreshToken", this.disposableStore)(() => {
      this.notifyLoginChangedListenersWithCurrentAuthStateDebounced();
    }), this.storageService.onDidChangeValue(-1, "cursorAuth/accessToken", this.disposableStore)(() => {
      this.notifyAccessTokenChangedEmitter(this.accessToken()), this.notifyLoginChangedListenersWithCurrentAuthStateDebounced();
    }), this._register(this.onDidChangeAccessToken(q => {
      const z = q ? this.getAuthIdFromToken(q) : void 0;
      z !== this._membershipCacheAuthId && (this._membershipCacheAuthId = z, this._teamsFetch.invalidate(), this.invalidateStripeProfileCache(), this._teamPrivacyMode.invalidate(), this._membershipRefreshPoller?.resetBackoff());
    })), this.reactiveStorageRoot.onChangeEffect({
      deps: [() => this.reactivePrivacyMode()],
      onChange: ({
        deps: q
      }) => {
        this._onDidPotentiallyChangePrivacyMode.fire(q[0]);
      },
      runNowToo: !0
    }), It.fromObservableLight(this.workspaceEligibleForSnippetLearning)(() => {
      this._onDidChangeSnippetLearningEligibility.fire(this.eligibleForSnippetLearning());
    }), this.reactiveStorageRoot.onChangeEffect({
      deps: [() => this.eligibleForSnippetLearning()],
      onChange: ({
        deps: [q]
      }) => {
        this._onDidChangeSnippetLearningEligibility.fire(q);
      },
      runNowToo: !0
    }), yn.as(o9.OutputChannels).registerChannel({
      id: this.authDebugOutputChannelId,
      label: "Cursor Auth Debug",
      log: !1,
      workspaceId: this.workspaceContextService.getWorkspace().id
    }), this.extensionGalleryService.registerBearerTokenProvider(() => this.getAccessToken()), this.urlService.registerHandler({
      handleURL: async (q, z) => {
        if ((q.scheme === "control" || q.scheme === "cursor" || q.scheme === this.productService.urlProtocol) && q.authority === "cursorAuth") {
          if (this.xaiIdentityMode) return this.authDebugLog("handleURL: ignored a Cursor sign-in link while SpaceX sign-in is on"), !0;
          const Y = q.query,
            Z = new URLSearchParams(Y);
          return this.handleAuth(Z), !0;
        }
        return !1;
      }
    }), this.dashboardBackendClient = this.instantiationService.createInstance(fb, {
      service: GIt
    }), this.authBackendClient = this.instantiationService.createInstance(fb, {
      service: F6p
    }), this._teamPrivacyMode = this._register(new DGk({
      fetchTeamPrivacyMode: (q, z) => this.requestTeamPrivacyMode(q, z),
      logService: this.logService,
      metricsService: this.metricsService
    })), this.userPricingInfoFetcher = new rGk({
      isAuthenticated: () => this.isAuthenticated(),
      fetchPricingInfo: async q => (await this.dashboardClient()).isOnNewPricing(new Wlo({}), {
        headers: od(zn()),
        signal: q
      }),
      storePricingInfo: q => {
        this._reactiveStorageService.setApplicationUserPersistentStorage("hasTokenBasedPricing", q.isOnNewPricing), this._reactiveStorageService.setApplicationUserPersistentStorage("hasAutoSpillover", q.hasAutoSpillover), this._reactiveStorageService.setApplicationUserPersistentStorage("hasTieredSelfServeTeamSpillover", q.hasTieredSelfServeTeamSpillover), this._reactiveStorageService.setApplicationUserPersistentStorage("dashboardUserId", q.dashboardUserId);
      },
      clearStore: () => {
        this._reactiveStorageService.setApplicationUserPersistentStorage("hasTokenBasedPricing", void 0), this._reactiveStorageService.setApplicationUserPersistentStorage("hasAutoSpillover", void 0), this._reactiveStorageService.setApplicationUserPersistentStorage("hasTieredSelfServeTeamSpillover", void 0), this._reactiveStorageService.setApplicationUserPersistentStorage("dashboardUserId", void 0);
      },
      logError: (q, z) => {
        this.logService.error(q, z);
      }
    }), this.addLoginChangedListener(q => {
      if (this.dashboardBackendClient.createServer(), this.authBackendClient.createServer(), q) {
        const z = this.accessToken();
        if (z) {
          const Y = this.getAuthIdFromToken(z),
            Z = this.configurationService.getValue(lVt) ?? !1;
          this.authDebugLog(`loginChanged: AuthId ${Y}, http2Disabled=${Z}`), this.telemetryService.registerAuthId(Y);
          return;
        }
      }
      this.telemetryService.registerAuthId(void 0);
    }), this.addLoginChangedListener(q => {
      q ? this.fetchUserPrivacyMode().catch(z => {
        this.logService.error("Error fetching user privacy mode:", z);
      }) : this.clearUserPrivacyMode();
    }), this.addLoginChangedListener(q => {
      q ? this.fetchUserPricingInfo().catch(z => {
        this.logService.error("Error fetching user pricing info:", z);
      }) : this.clearUserPricingInfo();
    }), this.addSubscriptionChangedListener(() => {
      this.fetchUserPricingInfo().catch(q => {
        this.logService.error("Error fetching user pricing info on subscription change:", q);
      });
    }), this._register(this.uiOverlayService.settingsOpenData.event(q => {
      q !== void 0 && this.fetchUserPricingInfo({
        onlyIfStale: !0
      }).catch(z => {
        this.logService.error("Error fetching user pricing info on settings open:", z);
      });
    })), this.dropSessionFromOtherSignInMode();
    const G = this.accessToken();
    if (G) {
      const q = this.getAuthIdFromToken(G),
        z = this.configurationService.getValue(lVt) ?? !1;
      this.authDebugLog(`initialize: AuthId ${q}, http2Disabled=${z}`), this.telemetryService.registerAuthId(q);
    } else this.telemetryService.registerAuthId(void 0);
    this.reconcilePrivacyMode(), this.reactiveStorageRoot.onChangeEffect({
      deps: [() => this.reactivePrivacyMode()],
      onChange: ({
        deps: q
      }) => {
        try {
          this.storageService.store(Tfo, GKi(this.reactivePrivacyMode()), -1, 0);
        } catch (z) {
          console.error(z);
        }
      }
    }), this.refreshPrivacyModeAndSnippetLearningEligibility(), this._privacyEligibilityRefreshTimer.cancelAndSet(() => {
      this.refreshPrivacyModeAndSnippetLearningEligibility();
    }, zGk, rn);
    const j = this.reactiveStorageRoot.createImplicitResource({
      depFn: () => this.teamPrivacyModeTeamIds ?? this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds,
      produceFn: async q => {
        const z = this.getCurrentAuthId(),
          Y = await this._teamPrivacyMode.poll({
            authId: z,
            teamIds: q
          });
        return this.getCurrentAuthId() !== z ? {
          privacyModeForced: !0,
          privacyMode: bl.NO_STORAGE
        } : Y;
      },
      initialValue: {
        privacyModeForced: !0,
        privacyMode: bl.NO_STORAGE
      }
    });
    this.isTeamsPrivacyModeOn = j[0], this.refetchIsTeamsPrivacyModeOn = j[1].refetch, this.reactiveStorageRoot.onChangeEffect({
      deps: [() => this.isTeamsPrivacyModeOn()],
      onChange: () => {
        this.isTeamPrivacyModeFetched = !0, this._onDidPotentiallyChangePrivacyMode.fire(yr(() => this.reactivePrivacyMode()));
      },
      runNowToo: !1
    }), this.refetchIsTeamsPrivacyModeOn(), this.fetchUserPrivacyMode().catch(q => {
      this.logService.error("Error fetching user privacy mode:", q);
    }), this.fetchUserPricingInfo().catch(q => {
      this.logService.error("Error fetching user pricing info:", q);
    }), this._teamUserPrivacyRefreshTimer.cancelAndSet(() => {
      this.refetchIsTeamsPrivacyModeOn(), this.fetchUserPrivacyMode().catch(q => {
        this.logService.error("Error fetching user privacy mode:", q);
      });
    }, KGk, rn), this._startRepoBlocklistRefreshLoop(), this.handleAuthFuture = new Promise((q, z) => {
      this.resolveAuthFuture = q;
    }), this.refreshAuthentication(), this._startMembershipRefreshLoop(), this.storageService.get(a9e, -1, "true") === "true" && this.storageService.store(hYi, "true", -1, 0), this._register(this.cursorCredsService.onDidRequestRelogin(() => {
      if (this.authDebugLog("onDidRequestRelogin: Relogin requested, clearing tokens"), this.storageService.store(wfo, null, -1, 1), this.clearAuthTokensAndMembership(), this.resetTeamPolicyEnforcementState(), this._teamsFetch.invalidate({
        abortInFlight: !0
      }), this.invalidateStripeProfileCache({
        abortInFlight: !0
      }), this._teamPrivacyMode.invalidate(), this.abortInFlightGetMe(), this._membershipRefreshPoller?.resetBackoff(), this.notifySubscriptionChangedListeners(Ji.FREE, Ji.FREE), this.notifySubscriptionChangedEmitter(Ji.FREE), this.notifyLoginChangedListeners(!1), this.hasDevLoginFlag) {
        this.authDebugLog("onDidRequestRelogin: Skipping login because --dev-login flag is set");
        return;
      }
      this.login();
    })), this._register(this.onDidChangeSubscription(q => {
      this.memberShipTypeChangedCounter[1](z => z + 1);
    })), this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(() => {
      this.getTeamFileId().then(q => {
        this.workspaceTeamId = q;
      });
    })), this.getTeamFileId().then(q => {
      this.workspaceTeamId = q;
    });
  }