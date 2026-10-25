constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M) {
    super(t, e, n, I, o), this.cursorCredsService = i, this.openerService = r, this.urlService = s, this.logService = o, this.telemetryService = a, this.extensionGalleryService = l, this.instantiationService = c, this.aiConnectRequestService = u, this.productService = d, this.abuseService = h, this.fileService = p, this.pathService = f, this.workspaceContextService = g, this.backgroundComposerDataService = _, this.gitContextService = b, this.configurationService = y, this.uiOverlayService = S, this.outputService = k, this.metricsService = w, this.notificationService = T, this.hostService = A, this.privateInferenceEnablementService = P, this.xaiIdentityService = M, this._authDebugEnabled = !1, this.resolveAuthFuture = () => {}, this.clearLogin = () => {}, this.clearStripe = () => {}, this.isTeamsPrivacyModeOn = () => ({
      privacyModeForced: !0,
      privacyMode: uu.UNSPECIFIED
    }), this.isTeamPrivacyModeFetched = !1, this.refetchIsTeamsPrivacyModeOn = () => {}, this.hasFetchedUserPrivacyMode = !1, this._onDidPotentiallyChangePrivacyMode = this._register(new Ze()), this.onDidPotentiallyChangePrivacyMode = this._onDidPotentiallyChangePrivacyMode.event, this._onDidChangeSnippetLearningEligibility = this._register(new Ze()), this.onDidChangeSnippetLearningEligibility = this._onDidChangeSnippetLearningEligibility.event, this._onDidAuthFlowStarted = this._register(new Ze()), this.onDidAuthFlowStarted = this._onDidAuthFlowStarted.event, this._onDidAuthFlowCompleted = this._register(new Ze()), this.onDidAuthFlowCompleted = this._onDidAuthFlowCompleted.event, this.lastErrorShownTime = 0, this.ERROR_COOLDOWN_MS = 15e3, this.hasScheduledTeamPolicyCheck = !1, this._teamsFetch = this._register(new MEt({
      cacheTtlMs: q4b,
      timeoutMs: z4b,
      defaultBackoffMs: Atu
    })), this.hasRefreshedMembership = !1, this._onDidResolveTeamMembership = this._register(new Ze()), this.onDidResolveTeamMembership = this._onDidResolveTeamMembership.event, this.teamPolicyDeferralStartedAt = void 0, this.MAX_TEAM_POLICY_DEFERRAL_MS = 3e4, this.consecutiveMembershipFailures = 0, this.MAX_CONSECUTIVE_MEMBERSHIP_FAILURES = 3, this.githubConnectionCache = this._register(new Pb(void 0)), this.workspaceEligibleForSnippetLearning = this._register(tp(this.storageService, "workspaceEligibleForSnippetLearning")), this.lastPaymentFailed = this._register(tp(this.storageService, "lastPaymentFailed")), this.paymentRecoveryAction = this._register(tp(this.storageService, "paymentRecoveryAction")), this.pendingCancellationDate = this._register(tp(this.storageService, "pendingCancellationDate")), this.storeServerPrivacyMode = $ => {
      this.storageService.store(xJa, new Iqa({
        privacyMode: $
      }).toJsonString(), -1, 0);
      try {
        this._reactiveStorageService.setApplicationUserPersistentStorage("serverPrivacyMode", $);
      } catch (H) {
        this.logService.error("Failed to mirror server privacy mode to reactive storage", H);
      }
    }, this.storeHoursRemainingInGracePeriod = $ => {
      this.storageService.store(Xns, $.toString(), -1, 0);
    }, this.refreshPrivacyMode = async () => {
      this.refetchIsTeamsPrivacyModeOn(), await this.fetchUserPrivacyMode();
    }, this.hoursRemainingInNewPrivacyModeGracePeriod = () => {
      const $ = this.storageService.get(Xns, -1);
      return $ !== null ? Number($) : 0;
    }, this.partnerDataShare = () => this.storageService.get(Qns, -1) === "true", this.fetchUserPrivacyMode = async $ => {
      if (!this.isAuthenticated()) {
        this.hasFetchedUserPrivacyMode && this.clearUserPrivacyMode();
        return;
      }
      const H = this.inferPrivacyModeFromLegacyValues(),
        z = await (await this.dashboardClient()).getUserPrivacyMode(new Tqa({
          inferredPrivacyMode: H
        }), {
          headers: bh($?.requestId ?? xi())
        }),
        K = z.privacyMode,
        G = z.hoursRemainingInGracePeriod,
        Y = z.partnerDataShare;
      if (this.storageService.store(Qns, Y.toString(), -1, 0), this.storeHoursRemainingInGracePeriod(G), this.storageService.get(Zns, -1, "false") === "true") {
        this.DANGEROUS_setUserPrivacyMode(K), this.hasFetchedUserPrivacyMode = !0;
        return;
      } else {
        const Q = H === uu.UNSPECIFIED ? uu.NO_STORAGE : H,
          X = K === uu.UNSPECIFIED ? uu.NO_STORAGE : K;
        z.isEnforcedByTeam || NTi[Q] >= NTi[X] ? (this.DANGEROUS_setUserPrivacyMode(X), this.storageService.store(Zns, "true", -1, 0), this.hasFetchedUserPrivacyMode = !0) : await this.updateUserPrivacyMode({
          privacyMode: Q,
          requestId: $?.requestId
        });
      }
    }, this.clearUserPrivacyMode = () => {
      this.storeServerPrivacyMode(uu.UNSPECIFIED), this.storageService.store(Xns, null, -1, 0), this.storageService.store(Qns, null, -1, 0), this.hasFetchedUserPrivacyMode = !1;
    }, this.fetchUserPricingInfo = async $ => {
      await this.userPricingInfoFetcher.fetch($);
    }, this.clearUserPricingInfo = () => {
      this.userPricingInfoFetcher.clear();
    }, this.DANGEROUS_setUserPrivacyMode = $ => {
      if (this.parsePrivacyModeFromStorage() === uu.NO_STORAGE && $ !== uu.NO_STORAGE) try {
        this.backgroundComposerDataService.setPersistentData("isBackgroundComposerEnabled", !0);
      } catch (W) {
        console.error(W);
      }
      try {
        switch ($) {
          case uu.NO_STORAGE:
            this._reactiveStorageService.setApplicationUserPersistentStorage("noStorageMode", !0);
            break;
          case uu.NO_TRAINING:
            this._reactiveStorageService.setApplicationUserPersistentStorage("noStorageMode", !0);
            break;
          case uu.USAGE_DATA_TRAINING_ALLOWED:
            this._reactiveStorageService.setApplicationUserPersistentStorage("noStorageMode", !1);
            break;
          case uu.USAGE_CODEBASE_TRAINING_ALLOWED:
            {
              try {
                this._reactiveStorageService.setApplicationUserPersistentStorage("eligibleForSnippetLearning", !0);
              } catch (W) {
                console.error(W);
              }
              this._reactiveStorageService.setApplicationUserPersistentStorage("noStorageMode", !1);
              break;
            }
        }
      } catch (W) {
        console.error(W);
      }
      this.storeServerPrivacyMode($);
    }, this.updateUserPrivacyMode = async ({
      privacyMode: $,
      requestId: H
    }) => {
      try {
        const z = await (await this.dashboardClient()).setUserPrivacyMode(new Eqa({
          privacyMode: $
        }), {
          headers: bh(H ?? xi())
        });
        return await this.fetchUserPrivacyMode({
          requestId: H
        }), !0;
      } catch (W) {
        return console.error(W), !1;
      }
    }, this.getStripeProfile = async $ => {
      try {
        return await this.fetchStripeProfileCoalesced(H => this.fetchFullStripeProfile(H, !1), {
          refreshOn401: !1,
          forceRefresh: $?.forceRefresh === !0,
          signal: $?.signal
        });
      } catch (H) {
        if (xP(H)) throw H;
        this.logService.warn("Failed to fetch stripe profile", H);
        return;
      }
    }, this.hasValidPaymentMethod = async () => {
      const $ = await this.getAccessToken();
      if (!$) return !1;
      try {
        return (await (await fetch(`${this.cursorCredsService.getBackendUrl()}/auth/has_valid_payment_method`, {
          headers: this.getRawAuthFetchHeaders($)
        })).json()).hasValidPaymentMethod;
      } catch (H) {
        return console.error("Failed to fetch has valid payment method:", H), !1;
      }
    }, this.getDaysRemainingOnTrial = async () => (await this.getStripeProfile())?.daysRemainingOnTrial, this.logout = async () => {
      this.authDebugLog("logout: called"), this.resetTeamPolicyEnforcementState();
      try {
        const $ = await this.getAccessToken();
        $ ? (await this.authProvider.revokeSession($), this.authDebugLog("logout: Logout endpoint called successfully")) : this.authDebugLog("logout: No authorization header, skipping endpoint call");
      } catch ($) {
        this.logService.error("Failed to call logout endpoint", $), this.authDebugLog("logout: Logout endpoint error", {
          error: String($)
        });
      }
      this.clearLocalSession("logout");
    }, this.notifyLoginChangedListenersWithCurrentAuthStateDebounced = Cnl(() => {
      this.notifyLoginChangedListeners(this.isAuthenticated());
    }, 10), this.writeOnboardingDate = $ => {
      this.storageService.store(lXr, $.toISOString(), -1, 1);
    }, this.readOnboardingDate = () => {
      const $ = this.storageService.get(lXr, -1);
      if ($ !== void 0) return new Date($);
    }, this.writeChangeManagementDate = $ => {
      this.storageService.store(cXr, $.toISOString(), -1, 1);
    }, this.readChangeManagementDate = () => {
      const $ = this.storageService.get(cXr, -1);
      if ($ !== void 0) return new Date($);
    }, this.hasEnoughTimeElapsedSinceChangeManagement = () => {
      const H = this.readChangeManagementDate();
      return H === void 0 ? !1 : H.getTime() + 864e5 < Date.now();
    }, this.makeSnippetLearningEligibleIfEnoughTimePassedSinceChangeManagement = () => {
      this.hasEnoughTimeElapsedSinceChangeManagement() && this._reactiveStorageService.setApplicationUserPersistentStorage("eligibleForSnippetLearning", !0);
    }, this.makeWorkspaceEligibleForSnippetLearningIfEnoughTimePassedSinceOpening = () => {
      const $ = this.storageService.get(E8a, 1);
      if ($ === void 0) {
        const z = new Date();
        this.storageService.store(E8a, z.toISOString(), 1, 1);
        return;
      }
      const H = new Date($),
        W = 1e3 * 60 * 60 * 2;
      H.getTime() + W < Date.now() && this.workspaceEligibleForSnippetLearning.set(!0, void 0);
    }, this.submitNewChangeManagement = () => {
      this._reactiveStorageService.setApplicationUserPersistentStorage("goneThroughCodeSnippetChangeManagement", !0), this.writeChangeManagementDate(new Date());
    }, this.submitNewOnboarding = () => {
      this._reactiveStorageService.setApplicationUserPersistentStorage("eligibleForSnippetLearning", !0), this._reactiveStorageService.setApplicationUserPersistentStorage("goneThroughCodeSnippetOnboarding", !0), this.writeOnboardingDate(new Date());
    }, this.refreshPrivacyModeAndSnippetLearningEligibility = () => {
      this.disableNoStorageModeIfEnoughTimePassedSinceOnboarding(), this.makeSnippetLearningEligibleIfEnoughTimePassedSinceChangeManagement(), this.makeWorkspaceEligibleForSnippetLearningIfEnoughTimePassedSinceOpening();
    }, this.timeElapsedSinceOnboarding = () => {
      let $ = this.readOnboardingDate();
      if ($ === void 0) if (this._reactiveStorageService.applicationUserPersistentStorage.eligibleForSnippetLearning) $ = new Date(), this.writeOnboardingDate($);else return;
      const H = new Date($);
      return Date.now() - H.getTime();
    }, this.hasEnoughTimeElapsedSinceOnboarding = () => {
      const H = this.timeElapsedSinceOnboarding();
      return H === void 0 ? !1 : H > 864e5;
    }, this.disableNoStorageModeIfEnoughTimePassedSinceOnboarding = () => {
      this.hasEnoughTimeElapsedSinceOnboarding() && this._reactiveStorageService.applicationUserPersistentStorage.eligibleForSnippetLearning && this._reactiveStorageService.setApplicationUserPersistentStorage("enoughTimeElapsedSinceOnboarding", !0);
    }, this.eligibleForSnippetLearning = () => this._reactiveStorageService.applicationUserPersistentStorage.eligibleForSnippetLearning && this.workspaceEligibleForSnippetLearning.get() && this._reactiveStorageService.applicationUserPersistentStorage.enoughTimeElapsedSinceOnboarding === !0, this.noStorageModeEnabledOrTooCloseToOnboarding = () => {
      this.disableNoStorageModeIfEnoughTimePassedSinceOnboarding();
      const $ = this._reactiveStorageService.applicationUserPersistentStorage.noStorageMode;
      return $ !== void 0 ? $ : !0;
    }, this.hasEnabledCodebaseLearning = () => this.reactivePrivacyMode() === !1 && this.eligibleForSnippetLearning(), this.inPreDataCollectionPeriodForSettings = () => this._reactiveStorageService.applicationUserPersistentStorage.enoughTimeElapsedSinceOnboarding !== !0 && this._reactiveStorageService.applicationUserPersistentStorage.eligibleForSnippetLearning, this.configuredPrivacyModeForSettings_DO_NOT_USE_UNLESS_YOU_KNOW_WHAT_YOU_ARE_DOING = () => {
      const $ = this._reactiveStorageService.applicationUserPersistentStorage.noStorageMode ?? !1;
      return this.reactiveMembershipType() === Ur.ENTERPRISE ? this.shouldHaveGhostModeFromEnterprise().privacyModeForced ? !0 : this.isTeamPrivacyModeFetched ? !1 : $ : $;
    }, this.inferPrivacyModeFromLegacyValues = () => {
      const $ = this._reactiveStorageService.applicationUserPersistentStorage.noStorageMode;
      return $ === !0 ? uu.NO_STORAGE : $ === void 0 ? uu.UNSPECIFIED : this._reactiveStorageService.applicationUserPersistentStorage.eligibleForSnippetLearning && this._reactiveStorageService.applicationUserPersistentStorage.enoughTimeElapsedSinceOnboarding === !0 ? uu.USAGE_CODEBASE_TRAINING_ALLOWED : uu.USAGE_DATA_TRAINING_ALLOWED;
    }, this.getTeamId = () => {
      const $ = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings;
      return $.teamId !== void 0 && ($.teamIds === void 0 || $.teamIds.includes($.teamId)) ? $.teamId : $.teamIds?.[0];
    }, this.hasResolvedTeamMembership = () => this.hasRefreshedMembership, this.setTeamId = $ => {
      const H = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamId;
      H !== $ && (this.authDebugLog("setTeamId: updating active team", {
        previousTeamId: H,
        nextTeamId: $
      }), this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "teamId", $)), this.refreshRepoBlocklistIfActiveTeamChanged();
    }, this.createGetMeRequest = () => {
      const $ = this.getTeamId();
      return $ !== void 0 ? new jqt({
        teamId: $
      }) : new jqt({});
    }, this.getTeamName = async () => {
      if (!this.isAuthenticated()) return;
      const $ = this.getTeamId(),
        H = await this.dashboardClient();
      try {
        const W = await this.fetchGetMe(H, this.createGetMeRequest());
        return await this.resolveTeamDisplayName(H, $, W.teamName);
      } catch {
        return this.resolveTeamDisplayNameFallbacks(H, $);
      }
    }, this.getNumericUserId = async () => {
      const $ = this.getCurrentAuthId();
      return $ !== void 0 && this._numericUserId?.authId === $ ? this._numericUserId.numericId : (await this.getScopedDashboardProfile()).numericId;
    }, this.getScopedDashboardProfile = async $ => {
      if (!this.isAuthenticated()) return {
        teamName: "",
        authId: "",
        email: "",
        numericId: void 0
      };
      const H = this.getTeamId(),
        W = this.getCurrentAuthId();
      try {
        const z = await this.dashboardClient();
        try {
          const K = this.createGetMeRequest();
          K.includeMobileAppStatus = $?.includeMobileAppStatus === !0;
          const G = await this.fetchGetMe(z, K);
          W !== void 0 && G.userId > 0 && this.getCurrentAuthId() === W && (this._numericUserId = {
            authId: W,
            numericId: G.userId
          });
          const Y = (await this.resolveTeamDisplayName(z, H, G.teamName)) ?? "",
            Q = {
              firstName: G.firstName,
              lastName: G.lastName,
              pictureUrl: G.profilePictureUrl || void 0,
              teamName: Y,
              authId: G.authId?.trim() ?? "",
              email: G.email?.trim() ?? "",
              numericId: G.userId > 0 ? G.userId : void 0,
              hasActiveMobileSession: G.hasActiveMobileSession,
              createdAt: G.createdAt
            };
          return this.cacheScopedProfile(Q, H), Q;
        } catch (K) {
          if ($Di(K)) throw K;
          return {
            teamName: (await this.resolveTeamDisplayNameFallbacks(z, H)) ?? "",
            authId: "",
            email: "",
            numericId: void 0
          };
        }
      } catch (z) {
        if ($Di(z)) throw this.observeAccountClosed(), z;
        return {
          teamName: "",
          authId: "",
          email: "",
          numericId: void 0
        };
      }
    }, this.getCachedAccountProfile = () => {
      const $ = this.storageService.getObject(Kns, -1),
        H = typeof $?.authId == "string" ? $.authId : "",
        W = typeof $?.displayName == "string" ? $.displayName : "";
      if (!(W.length === 0 || H.length === 0 || H !== this.getCurrentAuthId())) return {
        authId: H,
        displayName: W,
        pictureUrl: typeof $?.pictureUrl == "string" ? $.pictureUrl : void 0
      };
    }, this.getCachedTeam = () => {
      const $ = this.storageService.getObject(Yns, -1),
        H = typeof $?.teamId == "number" ? $.teamId : void 0,
        W = typeof $?.name == "string" ? $.name.trim() : "";
      if (!(H === void 0 || W.length === 0)) return {
        teamId: H,
        name: W
      };
    }, this.xaiIdentityMode = !1, this.refreshingAccessToken = !1, this.refreshingAccessTokenForced = !1, this.refreshAccessToken = async ($ = !1) => {
      for (this.authDebugLog("refreshAccessToken: called", {
        forceRefresh: $
      }); this.refreshingAccessToken;) {
        const W = this.refreshingAccessTokenPromise;
        if (!$ || this.refreshingAccessTokenForced) {
          this.authDebugLog("refreshAccessToken: Already refreshing, awaiting in-flight refresh"), await W;
          return;
        }
        this.authDebugLog("refreshAccessToken: awaiting in-flight non-forced refresh before forcing"), await W;
      }
      this.refreshingAccessToken = !0, this.refreshingAccessTokenForced = $;
      const H = this.authProvider.refreshAccessToken($);
      this.refreshingAccessTokenPromise = H;
      try {
        await H;
      } finally {
        this.refreshingAccessToken = !1, this.refreshingAccessTokenForced = !1, this.refreshingAccessTokenPromise = void 0;
      }
    }, this.refreshMembership = async $ => {
      this.authDebugLog("refreshMembership: called"), $?.throwIfAborted();
      try {
        await this.refreshMembershipCore($);
      } finally {
        this.healReactiveMembershipFromStripeIfPaid();
      }
    }, this.refreshMembershipCore = async $ => {
      const H = this.accessToken(),
        W = this.getCurrentAuthId();
      if (this.authDebugLog("refreshMembership: accessToken check", {
        hasAccessToken: !!H
      }), !H) {
        if (this.refreshToken()) {
          this.authDebugLog("refreshMembership: access token not hydrated yet, deferring (refresh token present)");
          return;
        }
        this.authDebugLog("refreshMembership: No access token, clearing"), this.resetTeamPolicyEnforcementState(), this.teamPrivacyModeTeamIds = void 0, this.storeMembershipType(Ur.FREE), this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds?.length !== 0 && (this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "teamIds", []), this.notifyTeamIdsChangedEmitter([])), this.refetchIsTeamsPrivacyModeOn(), this.setTeamId(void 0), this._reactiveStorageService.setApplicationUserPersistentStorage("hasBedrockIamRole", !1), this.lastPaymentFailed.set(!1, void 0), this.paymentRecoveryAction.set("", void 0), this.pendingCancellationDate.set("", void 0);
        return;
      }
      let z;
      try {
        z = await this.getTeams({
          forceRefresh: !0,
          signal: $
        });
      } catch (ce) {
        throw !xP(ce) && $?.aborted !== !0 && (this.consecutiveMembershipFailures += 1, this.authDebugLog("refreshMembership: team fetch failed; counting toward consecutive-failure budget", {
          consecutiveMembershipFailures: this.consecutiveMembershipFailures,
          maxConsecutiveMembershipFailures: this.MAX_CONSECUTIVE_MEMBERSHIP_FAILURES
        })), ce;
      }
      if ($?.throwIfAborted(), this.getCurrentAuthId() !== W) {
        this.authDebugLog("refreshMembership: session changed during team fetch, discarding stale result", {
          authIdBeforeFetch: W,
          currentAuthId: this.getCurrentAuthId()
        });
        return;
      }
      const K = z.filter(QMI),
        G = K.length > 0,
        Y = this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds || [],
        Q = z.map(ce => ce.id),
        X = K.map(ce => ce.id),
        ee = JMI({
          newUsageEligibleTeamIds: X,
          existingTeamIds: Y,
          consecutiveEmptyResults: this.consecutiveMembershipFailures,
          maxEmptyResults: this.MAX_CONSECUTIVE_MEMBERSHIP_FAILURES
        });
      if (ee.action === "holdLastKnownGood") {
        this.consecutiveMembershipFailures = ee.consecutiveEmptyResults, this.authDebugLog("refreshMembership: empty team list while holding last-known-good membership; keeping cached teams", {
          existingTeamIds: Y,
          consecutiveMembershipFailures: this.consecutiveMembershipFailures,
          maxConsecutiveMembershipFailures: this.MAX_CONSECUTIVE_MEMBERSHIP_FAILURES
        });
        return;
      }
      this.consecutiveMembershipFailures = 0;
      const te = !this.hasRefreshedMembership;
      this.hasRefreshedMembership = !0, this.teamPrivacyModeTeamIds = Q, this.refetchIsTeamsPrivacyModeOn();
      const ie = !this.hasSameTeamMembership(Y, X),
        re = uDI({
          persistedTeamId: this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamId,
          existingTeamIds: Y,
          newTeamIds: X
        });
      this.authDebugLog("refreshMembership: Teams fetched", {
        teamCount: z.length,
        hasBillableTeams: G,
        existingTeamIds: Y,
        membershipTeamIds: Q,
        usageEligibleTeamIds: X,
        teamId: this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamId,
        nextTeamId: re,
        teamIdsChanged: ie,
        teams: z.map(ce => ({
          id: ce.id,
          name: ce.name,
          hasBilling: ce.hasBilling,
          seats: ce.seats,
          isEnterprise: ce.isEnterprise
        }))
      }), ie && (this._reactiveStorageService.setApplicationUserPersistentStorage("aiSettings", "teamIds", X), this.notifyTeamIdsChangedEmitter(X));
      const se = z.find(ce => ce.id === re);
      se !== void 0 && se.privateInferenceEnablement !== mZr.UNSPECIFIED && this.privateInferenceEnablementService.applyTeamEnrollment({
        enabled: se.privateInferenceEnablement === mZr.ENABLED,
        modeSwitchAllowed: se.privateInferenceModeSwitchAllowed === !0
      }), this.setTeamId(re), te && this._onDidResolveTeamMembership.fire(), G ? (this._reactiveStorageService.setApplicationUserPersistentStorage("isEnterprise", K.some(ae => ae.isEnterprise)), this.storeMembershipType(Ur.ENTERPRISE), K.some(ae => ae.bedrockIamRole !== null && ae.bedrockIamRole !== "") ? (this._reactiveStorageService.setApplicationUserPersistentStorage("hasBedrockIamRole", !0), this._reactiveStorageService.setApplicationUserPersistentStorage("bedrockState", {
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
      let oe,
        le = !1;
      try {
        oe = await this.fetchStripeProfileCoalesced(ce => this.fetchFullStripeProfile(ce, !0), {
          refreshOn401: !0,
          forceRefresh: !0,
          signal: $
        }), le = !0;
      } catch (ce) {
        if (xP(ce)) throw ce;
        if (this.getCurrentAuthId() !== W) {
          this.authDebugLog("refreshMembership: session changed during stripe profile fetch (error path), discarding stale result", {
            authIdBeforeFetch: W,
            currentAuthId: this.getCurrentAuthId()
          });
          return;
        }
        if (ce instanceof Lus && ce.status === 429) throw ce;
        this.invalidateStripeProfileCache(), await this.refreshingAccessTokenPromise;
        try {
          oe = await this._stripeProfileFetch.get(ae => this.fetchLegacyStripeProfile(ae), {
            cache: !1,
            signal: $
          });
        } catch (ae) {
          if (this.getCurrentAuthId() !== W) {
            this.authDebugLog("refreshMembership: session changed during legacy stripe profile fetch, discarding stale result", {
              authIdBeforeFetch: W,
              currentAuthId: this.getCurrentAuthId()
            });
            return;
          }
          throw ae;
        }
      }
      if ($?.throwIfAborted(), this.getCurrentAuthId() !== W) {
        this.authDebugLog("refreshMembership: session changed during stripe profile fetch, discarding stale result", {
          authIdBeforeFetch: W,
          currentAuthId: this.getCurrentAuthId()
        });
        return;
      }
      if (oe !== void 0) {
        if (G || (this.storeMembershipType(oe.membershipType), this.storeSubscriptionStatus(oe.subscriptionStatus)), le) {
          this.lastPaymentFailed.set(oe.lastPaymentFailed ?? !1, void 0);
          const ce = oe.paymentRecoveryAction === "update_payment_method" || oe.paymentRecoveryAction === "reauthorize_mandate" ? oe.paymentRecoveryAction : "";
          this.paymentRecoveryAction.set(ce, void 0), this.pendingCancellationDate.set(oe.pendingCancellationDate ?? "", void 0);
        }
      } else G || this.storeMembershipType(Ur.FREE), this.lastPaymentFailed.set(!1, void 0), this.paymentRecoveryAction.set("", void 0), this.pendingCancellationDate.set("", void 0);
      this.scheduleTeamPolicyCheck();
    }, this.memberShipTypeChangedCounter = Yt(0), this.reactiveMembershipType = () => {
      const $ = this.memberShipTypeChangedCounter[0]();
      return this.membershipType();
    }, this.forceRefreshRepoBlocklist = async () => this.pollRepoBlocklist(), this.getHoursLeftInPreSnippetLearningPeriod = () => {
      const H = this.readOnboardingDate();
      if (!H) return 24;
      const W = H.getTime() + 864e5,
        z = Date.now();
      if (z >= W) return 0;
      const K = W - z;
      return Math.ceil(K / (1e3 * 60 * 60));
    }, this.loginLink = async ($ = "login") => {
      this.authDebugLog("loginLink: called", {
        mode: $
      }), this.resetAuthFuture();
      const H = new Uint8Array(32);
      crypto.getRandomValues(H);
      const W = this.base64URLEncode(H),
        z = this.base64URLEncode(new Uint8Array(await this.sha256(W))),
        K = xi(),
        G = this.environmentService.isGlass === !0 ? "&surface=glass" : "",
        Y = !0,
        Q = `${this.cursorCredsService.getLoginUrl()}?challenge=${z}&uuid=${K}&mode=${$}&supportsSelectedTeamLogin=${Y}${G}`;
      this.emitAuthFlowStarted({
        loginFlowId: K,
        mode: $,
        supportsSelectedTeamLogin: Y
      }), this.authDebugLog("loginLink: Generated login URL", {
        uuid: K
      }), this.clearLogin();
      const X = {
        uuid: K,
        verifier: W
      };
      this.pendingBrowserLogin = X;
      let ee = !1;
      const te = Ut.setInterval(async () => {
        if (!ee) {
          ee = !0;
          try {
            await this.fetchPendingBrowserLoginSession(X, "poll");
          } finally {
            ee = !1;
          }
        }
      }, 500);
      return this.clearLogin = () => {
        Ut.clearInterval(te);
      }, Q;
    }, this.invalidatePersistedMembershipForUnifiedSemanticsV2();
    const N = e;
    this.hasDevLoginFlag = !!N.args?.["dev-login"], this.devLoginEmail = N.args?.["dev-login-email"], this.authDebugOutputChannelId = HPe(bNt.AUTH_DEBUG_OUTPUT_CHANNEL_ID, this.workspaceContextService.getWorkspace().id), this.xaiIdentityMode = this.readXaiIdentityPolicy(), this.xaiIdentityMode && (this.xaiIdentityAuthProvider = this.createXaiIdentityAuthProvider()), this._register(this.configurationService.onDidChangeConfiguration($ => {
      $.affectsConfiguration(G4b) && this.onDidChangeXaiIdentityPolicy();
    })), this.reactiveStorageRoot = this._register(this._reactiveStorageService.createScoped(this)), this.reactiveStorageRoot.onChangeEffect({
      deps: [() => this.getTeamId()],
      onChange: ({
        deps: [$]
      }) => {
        this._onDidChangeActiveTeamId.fire($);
      }
    }), this.abuseService.getMachineId().then($ => this._machineId = $).catch(() => {}), this.abuseService.getMacMachineId().then($ => this._macMachineId = $).catch(() => {}), this.disposableStore = new Pt(), this._register(this.disposableStore), this.registerMembershipHydration(this.disposableStore), this._reactiveStorageService.setApplicationUserPersistentStorage("subscriptionStatus", this.subscriptionStatus()), this.storageService.onDidChangeValue(-1, "cursorAuth/refreshToken", this.disposableStore)(() => {
      this.notifyLoginChangedListenersWithCurrentAuthStateDebounced();
    }), this.storageService.onDidChangeValue(-1, "cursorAuth/accessToken", this.disposableStore)(() => {
      this.notifyAccessTokenChangedEmitter(this.accessToken()), this.notifyLoginChangedListenersWithCurrentAuthStateDebounced();
    }), this._register(this.onDidChangeAccessToken($ => {
      const H = $ ? this.getAuthIdFromToken($) : void 0;
      H !== this._membershipCacheAuthId && (this._membershipCacheAuthId = H, this._teamsFetch.invalidate(), this.invalidateStripeProfileCache(), this._teamPrivacyMode.invalidate(), this._membershipRefreshPoller?.resetBackoff());
    })), this.reactiveStorageRoot.onChangeEffect({
      deps: [() => this.reactivePrivacyMode()],
      onChange: ({
        deps: $
      }) => {
        this._onDidPotentiallyChangePrivacyMode.fire($[0]);
      },
      runNowToo: !0
    }), sn.fromObservableLight(this.workspaceEligibleForSnippetLearning)(() => {
      this._onDidChangeSnippetLearningEligibility.fire(this.eligibleForSnippetLearning());
    }), this.reactiveStorageRoot.onChangeEffect({
      deps: [() => this.eligibleForSnippetLearning()],
      onChange: ({
        deps: [$]
      }) => {
        this._onDidChangeSnippetLearningEligibility.fire($);
      },
      runNowToo: !0
    }), Ui.as(cU.OutputChannels).registerChannel({
      id: this.authDebugOutputChannelId,
      label: "Cursor Auth Debug",
      log: !1,
      workspaceId: this.workspaceContextService.getWorkspace().id
    }), this.extensionGalleryService.registerBearerTokenProvider(() => this.getAccessToken()), this.urlService.registerHandler({
      handleURL: async ($, H) => {
        if (($.scheme === "control" || $.scheme === "cursor" || $.scheme === this.productService.urlProtocol) && $.authority === "cursorAuth") {
          if (this.xaiIdentityMode) return this.authDebugLog("handleURL: ignored a Cursor sign-in link while SpaceX sign-in is on"), !0;
          const W = $.query,
            z = new URLSearchParams(W);
          return this.handleAuth(z), !0;
        }
        return !1;
      }
    }), this.dashboardBackendClient = this.instantiationService.createInstance(gb, {
      service: Urn
    }), this.authBackendClient = this.instantiationService.createInstance(gb, {
      service: rbb
    }), this._teamPrivacyMode = this._register(new CDI({
      fetchTeamPrivacyMode: ($, H) => this.requestTeamPrivacyMode($, H),
      logService: this.logService,
      metricsService: this.metricsService
    })), this.userPricingInfoFetcher = new XMI({
      isAuthenticated: () => this.isAuthenticated(),
      fetchPricingInfo: async $ => (await this.dashboardClient()).isOnNewPricing(new Wqa({}), {
        headers: bh(xi()),
        signal: $
      }),
      storePricingInfo: $ => {
        this._reactiveStorageService.setApplicationUserPersistentStorage("hasTokenBasedPricing", $.isOnNewPricing), this._reactiveStorageService.setApplicationUserPersistentStorage("hasAutoSpillover", $.hasAutoSpillover), this._reactiveStorageService.setApplicationUserPersistentStorage("hasTieredSelfServeTeamSpillover", $.hasTieredSelfServeTeamSpillover), this._reactiveStorageService.setApplicationUserPersistentStorage("dashboardUserId", $.dashboardUserId);
      },
      clearStore: () => {
        this._reactiveStorageService.setApplicationUserPersistentStorage("hasTokenBasedPricing", void 0), this._reactiveStorageService.setApplicationUserPersistentStorage("hasAutoSpillover", void 0), this._reactiveStorageService.setApplicationUserPersistentStorage("hasTieredSelfServeTeamSpillover", void 0), this._reactiveStorageService.setApplicationUserPersistentStorage("dashboardUserId", void 0);
      },
      logError: ($, H) => {
        this.logService.error($, H);
      }
    }), this.addLoginChangedListener($ => {
      if (this.dashboardBackendClient.createServer(), this.authBackendClient.createServer(), $) {
        const H = this.accessToken();
        if (H) {
          const W = this.getAuthIdFromToken(H),
            z = this.configurationService.getValue(dxn) ?? !1;
          this.authDebugLog(`loginChanged: AuthId ${W}, http2Disabled=${z}`), this.telemetryService.registerAuthId(W);
          return;
        }
      }
      this.telemetryService.registerAuthId(void 0);
    }), this.addLoginChangedListener($ => {
      $ ? this.fetchUserPrivacyMode().catch(H => {
        this.logService.error("Error fetching user privacy mode:", H);
      }) : this.clearUserPrivacyMode();
    }), this.addLoginChangedListener($ => {
      $ ? this.fetchUserPricingInfo().catch(H => {
        this.logService.error("Error fetching user pricing info:", H);
      }) : this.clearUserPricingInfo();
    }), this.addSubscriptionChangedListener(() => {
      this.fetchUserPricingInfo().catch($ => {
        this.logService.error("Error fetching user pricing info on subscription change:", $);
      });
    }), this._register(this.uiOverlayService.settingsOpenData.event($ => {
      $ !== void 0 && this.fetchUserPricingInfo({
        onlyIfStale: !0
      }).catch(H => {
        this.logService.error("Error fetching user pricing info on settings open:", H);
      });
    })), this.dropSessionFromOtherSignInMode();
    const U = this.accessToken();
    if (U) {
      const $ = this.getAuthIdFromToken(U),
        H = this.configurationService.getValue(dxn) ?? !1;
      this.authDebugLog(`initialize: AuthId ${$}, http2Disabled=${H}`), this.telemetryService.registerAuthId($);
    } else this.telemetryService.registerAuthId(void 0);
    this.reconcilePrivacyMode(), this.reactiveStorageRoot.onChangeEffect({
      deps: [() => this.reactivePrivacyMode()],
      onChange: ({
        deps: $
      }) => {
        try {
          this.storageService.store(IJa, Ins(this.reactivePrivacyMode()), -1, 0);
        } catch (H) {
          console.error(H);
        }
      }
    }), this.refreshPrivacyModeAndSnippetLearningEligibility(), this._privacyEligibilityRefreshTimer.cancelAndSet(() => {
      this.refreshPrivacyModeAndSnippetLearningEligibility();
    }, UDI, Ut);
    const j = this.reactiveStorageRoot.createImplicitResource({
      depFn: () => this.teamPrivacyModeTeamIds ?? this._reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds,
      produceFn: async $ => {
        const H = this.getCurrentAuthId(),
          W = await this._teamPrivacyMode.poll({
            authId: H,
            teamIds: $
          });
        return this.getCurrentAuthId() !== H ? {
          privacyModeForced: !0,
          privacyMode: uu.NO_STORAGE
        } : W;
      },
      initialValue: {
        privacyModeForced: !0,
        privacyMode: uu.NO_STORAGE
      }
    });
    this.isTeamsPrivacyModeOn = j[0], this.refetchIsTeamsPrivacyModeOn = j[1].refetch, this.reactiveStorageRoot.onChangeEffect({
      deps: [() => this.isTeamsPrivacyModeOn()],
      onChange: () => {
        this.isTeamPrivacyModeFetched = !0, this._onDidPotentiallyChangePrivacyMode.fire(ws(() => this.reactivePrivacyMode()));
      },
      runNowToo: !1
    }), this.refetchIsTeamsPrivacyModeOn(), this.fetchUserPrivacyMode().catch($ => {
      this.logService.error("Error fetching user privacy mode:", $);
    }), this.fetchUserPricingInfo().catch($ => {
      this.logService.error("Error fetching user pricing info:", $);
    }), this._teamUserPrivacyRefreshTimer.cancelAndSet(() => {
      this.refetchIsTeamsPrivacyModeOn(), this.fetchUserPrivacyMode().catch($ => {
        this.logService.error("Error fetching user privacy mode:", $);
      });
    }, jDI, Ut), this._startRepoBlocklistRefreshLoop(), this.handleAuthFuture = new Promise(($, H) => {
      this.resolveAuthFuture = $;
    }), this.refreshAuthentication(), this._startMembershipRefreshLoop(), this.storageService.get(k$e, -1, "true") === "true" && this.storageService.store(Zns, "true", -1, 0), this._register(this.cursorCredsService.onDidRequestRelogin(() => {
      if (this.authDebugLog("onDidRequestRelogin: Relogin requested, clearing tokens"), this.storageService.store(TJa, null, -1, 1), this.clearAuthTokensAndMembership(), this.resetTeamPolicyEnforcementState(), this._teamsFetch.invalidate({
        abortInFlight: !0
      }), this.invalidateStripeProfileCache({
        abortInFlight: !0
      }), this._teamPrivacyMode.invalidate(), this.abortInFlightGetMe(), this._membershipRefreshPoller?.resetBackoff(), this.notifySubscriptionChangedListeners(Ur.FREE, Ur.FREE), this.notifySubscriptionChangedEmitter(Ur.FREE), this.notifyLoginChangedListeners(!1), this.hasDevLoginFlag) {
        this.authDebugLog("onDidRequestRelogin: Skipping login because --dev-login flag is set");
        return;
      }
      this.login();
    })), this._register(this.onDidChangeSubscription($ => {
      this.memberShipTypeChangedCounter[1](H => H + 1);
    })), this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(() => {
      this.getTeamFileId().then($ => {
        this.workspaceTeamId = $;
      });
    })), this.getTeamFileId().then($ => {
      this.workspaceTeamId = $;
    });
  }