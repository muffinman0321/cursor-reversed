function vKt(e) {
  uPo.has(e) || (uPo.add(e), Vl(e));
}
var cTt,
  uPo,
  _Kt = W({
    "startupUiMarks.js"() {
      "use strict";

      I(), Sx(), cTt = {
        didApplyServerCloudAgentList: "glass/didApplyServerCloudAgentList",
        didReceiveCloudAgentUpdate: "glass/didReceiveCloudAgentUpdate",
        didLoadAccountProfile: "glass/didLoadAccountProfile",
        didLoadTeam: "glass/didLoadTeam",
        didReceiveAvailableModels: "code/cursor/didReceiveAvailableModels",
        didReceiveCurrentPeriodUsage: "code/cursor/didReceiveCurrentPeriodUsage",
        didReceiveFirstAgentToken: "code/cursor/didReceiveFirstAgentToken"
      }, uPo = new Set();
    }
  });
function iBh(e) {
  switch (e) {
    case bOn.MONTHLY:
      return "monthly";
    case bOn.WEEKLY:
      return "weekly";
    default:
      return;
  }
}
var pye,
  orr,
  _$e = W({
    "usageDataService.js"() {
      "use strict";

      I(), we(), ti(), nt(), Mn(), $u(), wo(), Na(), c0(), _Kt(), pye = Zu("usageDataService"), orr = class extends Ee {
        constructor(e, t, n) {
          super(), this.cursorAuthenticationService = e, this.reactiveStorageService = t, this._composerLogService = n, this.refreshInterval = 300 * 1e3, this.retryInterval = 1800 * 1e3, this.CACHE_DURATION = 30 * 1e3, this.PLAN_INFO_CACHE_DURATION = 30 * 1e3, this.lastFetchTime = 0, this.lastPlanInfoFetchTime = 0, this.autoRefreshActive = !1, this.activeConsumers = 0, this.fetchInProgress = null, this.planInfoFetchInProgress = null, this._register(this.reactiveStorageService.createScoped(this));
          const [i, r] = $t(null),
            [s, o] = $t(null),
            [a, c] = $t(null),
            [l, u] = $t(null),
            [h, p] = $t(!1),
            [g, f] = $t(null),
            [v, b] = $t(null),
            [y, w] = $t(null),
            [E, x] = $t(null),
            [A, M] = $t([]),
            [D, L] = $t(!0);
          this.displayMessageData = v, this.setDisplayMessageData = b, this.autoModelSelectedDisplayMessageData = y, this.setAutoModelSelectedDisplayMessageData = w, this.namedModelSelectedDisplayMessageData = E, this.setNamedModelSelectedDisplayMessageData = x, this.autoBucketModelsData = A, this.setAutoBucketModelsData = M, this.planUsageData = i, this.setPlanUsageData = r, this.spendLimitUsageData = s, this.setSpendLimitUsageData = o, this.planInfoData = a, this.setPlanInfoData = c, this.nextUpgradeData = l, this.setNextUpgradeData = u, this.isLoadingData = h, this.setIsLoading = p, this.errorData = g, this.setError = f, this.usageDisplayEnabledData = D, this.setUsageDisplayEnabled = L;
          const O = F => {
            this.clearCachedData(), F ? this.activeConsumers > 0 && !this.autoRefreshActive && this.startAutoRefresh() : this.stopAutoRefresh();
          };
          this.cursorAuthenticationService.addLoginChangedListener(O), this._register({
            dispose: () => {
              this.cursorAuthenticationService.removeLoginChangedListener(O);
            }
          });
        }
        get displayMessage() {
          return this.displayMessageData;
        }
        get autoModelSelectedDisplayMessage() {
          return this.autoModelSelectedDisplayMessageData;
        }
        get namedModelSelectedDisplayMessage() {
          return this.namedModelSelectedDisplayMessageData;
        }
        get autoBucketModels() {
          return this.autoBucketModelsData;
        }
        get planUsage() {
          return this.planUsageData;
        }
        get spendLimitUsage() {
          return this.spendLimitUsageData;
        }
        get planInfo() {
          return this.planInfoData;
        }
        get nextUpgrade() {
          return this.nextUpgradeData;
        }
        get isLoading() {
          return this.isLoadingData;
        }
        get error() {
          return this.errorData;
        }
        get usageDisplayEnabled() {
          return this.usageDisplayEnabledData;
        }
        get hasCachedData() {
          return () => this.planUsageData() !== null || this.planInfoData() !== null;
        }
        async refetch(e = !1) {
          if (!this.cursorAuthenticationService.isAuthenticated()) return;
          const t = this.fetchPlanInfo(e).catch(r => {
            this._composerLogService.error("[UsageDataService] Plan info fetch failed:", r);
          });
          if (this.fetchInProgress) return await t, this.fetchInProgress;
          const n = Date.now();
          if (n - this.lastFetchTime < this.CACHE_DURATION && !this.errorData() && !e) {
            await t;
            return;
          }
          const i = this.performFetch(n);
          this.fetchInProgress = i;
          try {
            await Promise.all([i, t]);
          } finally {
            this.fetchInProgress === i && (this.fetchInProgress = null);
          }
        }
        async prefetch() {
          if (!this.cursorAuthenticationService.isAuthenticated()) return;
          const e = Date.now();
          this.fetchPlanInfo(!1).catch(n => {
            this._composerLogService.error("[UsageDataService] Prefetch plan info failed:", n);
          });
          const t = this.performFetchSilent(e);
          this.fetchInProgress = t;
          try {
            await t;
          } finally {
            this.fetchInProgress === t && (this.fetchInProgress = null);
          }
        }
        async ensurePlanInfo() {
          try {
            await this.fetchPlanInfo(!1);
          } catch (e) {
            this._composerLogService.error("[UsageDataService] Plan info fetch failed:", e);
          }
          return this.planInfoData();
        }
        async performFetchSilent(e) {
          this.setError(null);
          const t = this.cursorAuthenticationService.getCurrentAuthId();
          try {
            const i = await (await this.cursorAuthenticationService.dashboardClient()).getCurrentPeriodUsage(new $Vi());
            if (this.isStaleAuthIdentity(t)) return;
            this.applyCurrentPeriodUsageResponse(i), this.lastFetchTime = e;
          } catch (n) {
            if (this.isStaleAuthIdentity(t)) return;
            this._composerLogService.error("[UsageDataService] Failed to prefetch current period usage:", n), this.setError(n instanceof Error ? n.message : "Failed to fetch usage data");
          }
        }
        isStaleAuthIdentity(e) {
          return this.cursorAuthenticationService.getCurrentAuthId() !== e;
        }
        applyCurrentPeriodUsageResponse(e) {
          if (vKt(cTt.didReceiveCurrentPeriodUsage), this.setUsageDisplayEnabled(e.enabled), this.setAutoBucketModelsData(e.autoBucketModels ?? []), e.enabled ? (this.setDisplayMessageData(e.displayMessage), this.setAutoModelSelectedDisplayMessageData(e.autoModelSelectedDisplayMessage ?? null), this.setNamedModelSelectedDisplayMessageData(e.namedModelSelectedDisplayMessage ?? null)) : (this.setDisplayMessageData(null), this.setAutoModelSelectedDisplayMessageData(null), this.setNamedModelSelectedDisplayMessageData(null)), e.planUsage) {
            const t = e.planUsage.totalSpend / 100,
              n = e.planUsage.includedSpend / 100,
              i = e.planUsage.bonusSpend / 100,
              r = e.planUsage.limit / 100,
              s = e.planUsage.autoSpend === void 0 ? void 0 : e.planUsage.autoSpend / 100,
              o = e.planUsage.apiSpend === void 0 ? void 0 : e.planUsage.apiSpend / 100,
              a = r > 0 ? Math.min(n / r * 100, 100) : e.planUsage.totalPercentUsed ?? 0,
              c = {
                total: t,
                used: n,
                bonus: i,
                limit: r,
                bonusRemaining: e.planUsage?.remainingBonus ?? !1,
                bonusTooltip: e.planUsage?.bonusTooltip,
                usedPercentage: a,
                displayThreshold: e.displayThreshold ?? 50,
                billingCycleEnd: Number(e.billingCycleEnd),
                autoUsed: s,
                apiUsed: o,
                autoPercentUsed: e.planUsage.autoPercentUsed,
                apiPercentUsed: e.planUsage.apiPercentUsed,
                totalPercentUsed: e.planUsage.totalPercentUsed
              };
            this.setPlanUsageData(c);
          } else this.setPlanUsageData(null);
          if (e.spendLimitUsage) {
            const t = e.spendLimitUsage.individualUsed / 100,
              n = (e.spendLimitUsage.individualLimit ?? 0) / 100,
              i = n > 0 ? Math.min(t / n * 100, 100) : 0;
            this.setSpendLimitUsageData({
              used: t,
              limit: n,
              percentage: i
            });
          } else this.setSpendLimitUsageData(null);
        }
        async fetchPlanInfo(e = !1) {
          if (!this.cursorAuthenticationService.isAuthenticated()) return;
          if (this.planInfoFetchInProgress) return this.planInfoFetchInProgress;
          const t = Date.now();
          if (!e && t - this.lastPlanInfoFetchTime < this.PLAN_INFO_CACHE_DURATION) return;
          const n = this.performPlanInfoFetch(t);
          this.planInfoFetchInProgress = n;
          try {
            await n;
          } finally {
            this.planInfoFetchInProgress === n && (this.planInfoFetchInProgress = null);
          }
        }
        async performPlanInfoFetch(e) {
          const t = this.cursorAuthenticationService.getCurrentAuthId(),
            i = await (await this.cursorAuthenticationService.dashboardClient()).getPlanInfo(new rlo());
          this.isStaleAuthIdentity(t) || (i.planInfo ? this.setPlanInfoData({
            planName: i.planInfo.planName,
            includedAmount: i.planInfo.includedAmountCents / 100,
            price: i.planInfo.price ?? void 0,
            billingCycleEnd: i.planInfo.billingCycleEnd !== void 0 ? Number(i.planInfo.billingCycleEnd) : void 0,
            includedUsagePeriod: iBh(i.planInfo.includedUsagePeriod),
            includedUsageResetsAt: i.planInfo.includedUsageResetsAt !== void 0 ? Number(i.planInfo.includedUsageResetsAt) : void 0,
            isMerged: i.isMerged
          }) : this.setPlanInfoData(null), i.nextUpgrade && i.nextUpgrade.tier ? this.setNextUpgradeData({
            tier: i.nextUpgrade.tier,
            name: i.nextUpgrade.name,
            amount: i.nextUpgrade.includedAmountCents / 100,
            price: i.nextUpgrade.price,
            description: i.nextUpgrade.description,
            dashboardAction: i.nextUpgrade.dashboardAction,
            includedUsagePeriod: iBh(i.nextUpgrade.includedUsagePeriod)
          }) : this.setNextUpgradeData(null), this.lastPlanInfoFetchTime = e);
        }
        async performFetch(e) {
          this.setIsLoading(!0), this.setError(null);
          const t = this.cursorAuthenticationService.getCurrentAuthId();
          try {
            const i = await (await this.cursorAuthenticationService.dashboardClient()).getCurrentPeriodUsage(new $Vi());
            if (this.isStaleAuthIdentity(t)) return;
            this.applyCurrentPeriodUsageResponse(i), this.lastFetchTime = e;
          } catch (n) {
            if (this.isStaleAuthIdentity(t)) return;
            this._composerLogService.error("[UsageDataService] Failed to fetch current period usage:", n), this.setError(n instanceof Error ? n.message : "Failed to fetch usage data"), this.setPlanUsageData(null), this.setSpendLimitUsageData(null), this.setDisplayMessageData(null);
          } finally {
            this.isStaleAuthIdentity(t) || this.setIsLoading(!1);
          }
        }
        addConsumer() {
          this.activeConsumers++, this.activeConsumers === 1 && !this.autoRefreshActive && this.cursorAuthenticationService.isAuthenticated() && this.startAutoRefresh();
        }
        removeConsumer() {
          this.activeConsumers = Math.max(0, this.activeConsumers - 1), this.activeConsumers === 0 && this.autoRefreshActive && this.stopAutoRefresh();
        }
        startAutoRefresh() {
          if (this.autoRefreshActive || !this.cursorAuthenticationService.isAuthenticated()) return;
          this.stopAutoRefresh(), this.autoRefreshActive = !0;
          const e = () => {
            if (!this.autoRefreshActive || this.activeConsumers === 0 || !this.cursorAuthenticationService.isAuthenticated()) return;
            const t = this.errorData() ? this.retryInterval : this.refreshInterval;
            this.timeoutId = setTimeout(async () => {
              this.autoRefreshActive && this.activeConsumers > 0 && this.cursorAuthenticationService.isAuthenticated() && (await this.refetch(), e());
            }, t);
          };
          e();
        }
        stopAutoRefresh() {
          this.autoRefreshActive = !1, this.timeoutId && (clearTimeout(this.timeoutId), this.timeoutId = void 0);
        }
        clearCachedData() {
          this.setPlanUsageData(null), this.setSpendLimitUsageData(null), this.setDisplayMessageData(null), this.setAutoModelSelectedDisplayMessageData(null), this.setNamedModelSelectedDisplayMessageData(null), this.setAutoBucketModelsData([]), this.setPlanInfoData(null), this.setNextUpgradeData(null), this.setError(null), this.setIsLoading(!1), this.setUsageDisplayEnabled(!0), this.lastFetchTime = 0, this.lastPlanInfoFetchTime = 0, this.fetchInProgress = null, this.planInfoFetchInProgress = null;
        }
        dispose() {
          this.stopAutoRefresh(), super.dispose();
        }
      }, orr = re([C(0, Xs), C(1, Co), C(2, gb)], orr), un(pye, orr, 1, 1);
    }
  }),
  LN,
  JG = W({
    "agentLayoutService.js"() {
      "use strict";

      I(), nt(), LN = vn("agentLayoutService");
    }
  });
function lP_(e) {
  return e ? dPo : sBh;
}
function arr({
  legacyAutomationsEnabled: e,
  rolloutEnabled: t
}) {
  return e || t;
}
var bKt,
  yKt,
  rBh,
  dPo,
  sBh,
  oBh,
  G6n,
  aBh,
  hPo,
  cBh,
  j6n,
  pPo,
  lTt,
  lBh,
  uBh,
  dBh,
  hae,
  hBh,
  V6n,
  mPo,
  gPo,
  pBh,
  mBh,
  gBh,
  fBh,
  vBh,
  _Bh,
  bBh,
  m9 = W({
    "glassModeConstants.js"() {
      "use strict";

      I(), bKt = "glass_automations_ui", yKt = "custom_agents_enabled", rBh = "glass_stable_diff_group_keys", dPo = "New Chat", sBh = "New Agent", oBh = "managed_automations_team_revamp", G6n = "local_automations", aBh = "cursor.glassAutomationsUiAvailable", hPo = "glass.enable_open_agent_in_window", cBh = "cursor.glass.enrolled", j6n = "Agents Window", pPo = "cursor.glassEnableOpenAgentInWindow", lTt = "cursor.hasOpenGlassWindow", lBh = "cursor.openGlassModeWindow", uBh = "cursor.openAdditionalGlassModeWindowDev", dBh = "cursor.switchToGlassWindow", hae = "cursor.openOrFocusGlassWindow", hBh = "cursor.openOrFocusEditorWindow", V6n = "cursor.openGlassAndSwitchModelSlug", mPo = "cursor.openGlassAndChangeToMultitask", gPo = "cursor.openGlassAndStartCloudAgent", pBh = "cursor.updateGlassMacWindowControlsHeight", mBh = "cursor.updateGlassWindowsWindowControls", gBh = "cursor.glassMinimizeWindow", fBh = "cursor.glassMaximizeWindow", vBh = "cursor.glassUnmaximizeWindow", _Bh = "cursor.glassCloseWindow", bBh = "glass.handleDeeplink";
    }
  });
function uP_(e) {
  return e.startsWith("claude-");
}
function dP_(e) {
  return e.startsWith("gemini-") && !wBh.has(e);
}
function yBh(e) {
  return !e.isLocalMode;
}
function SBh(e) {
  return e.azureState?.useAzure === !0 || e.bedrockState?.useBedrock === !0;
}
function kBh(e, t) {
  return uP_(e) ? t.useClaudeKey ? "anthropic" : void 0 : dP_(e) ? t.useGoogleKey ? "google" : void 0 : t.useOpenAIKey ? "openai" : void 0;
}
function fPo(e, t) {
  return kBh(e, t) !== void 0;
}
function SKt(e, t) {
  return SBh(t) || fPo(e, t);
}
function q6n(e) {
  return e ? !!(e.apiKey || e.azureState?.useAzure === !0 || e.bedrockState?.useBedrock === !0) : !1;
}
var wBh,
  mye = W({
    "byokModelUtils.js"() {
      "use strict";

      I(), wBh = new Set(["gemini-1.5-preview"]);
    }
  });
function CBh(e) {
  return typeof e == "object" && e !== null;
}
function hP_(e) {
  return CBh(e) && typeof e.id == "string" && typeof e.value == "string";
}
function TBh(e) {
  return CBh(e) && typeof e.modelId == "string" && Array.isArray(e.params) && e.params.every(hP_);
}
function EBh(e) {
  try {
    const t = JSON.parse(e);
    return TBh(t) ? t : void 0;
  } catch {
    return;
  }
}
function IBh(e) {
  if (e?.modelId) return {
    modelName: e.modelId,
    selectedModels: [{
      modelId: e.modelId,
      parameters: e.params
    }]
  };
}
function pP_(e) {
  const t = e,
    n = typeof t?.modelIdWithParams == "string" ? EBh(t.modelIdWithParams) : void 0;
  return IBh(n);
}
function mP_(e, t) {
  const n = t,
    i = typeof n?.modelSlug == "string" && n.modelSlug.length > 0 ? n.modelSlug : void 0,
    r = typeof n?.modelIdWithParams == "string" ? EBh(n.modelIdWithParams) : void 0;
  e.warn("composer", "Skipping switchToModelSlug: no valid model config", {
    subkey: "switch_to_model_slug_invalid_config",
    hasModelSlug: String(i !== void 0),
    hasModelIdWithParamsArg: String(typeof n?.modelIdWithParams == "string"),
    hasParsedModelIdWithParams: String(r !== void 0)
  });
}