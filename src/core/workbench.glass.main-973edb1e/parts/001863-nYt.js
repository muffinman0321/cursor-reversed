function nYt(t) {
  p_l.has(t) || (p_l.add(t), ad(t));
}
var YEt,
  p_l,
  w2n = L({
    "startupUiMarks.js"() {
      "use strict";

      E(), uP(), YEt = {
        didApplyServerCloudAgentList: "glass/didApplyServerCloudAgentList",
        didReceiveCloudAgentUpdate: "glass/didReceiveCloudAgentUpdate",
        didLoadAccountProfile: "glass/didLoadAccountProfile",
        didLoadTeam: "glass/didLoadTeam",
        didReceiveAvailableModels: "code/cursor/didReceiveAvailableModels",
        didReceiveCurrentPeriodUsage: "code/cursor/didReceiveCurrentPeriodUsage",
        didReceiveFirstAgentToken: "code/cursor/didReceiveFirstAgentToken"
      }, p_l = new Set();
    }
  });
function $Mf(t) {
  switch (t) {
    case Fwi.MONTHLY:
      return "monthly";
    case Fwi.WEEKLY:
      return "weekly";
    default:
      return;
  }
}
var RV,
  Jds,
  xie = L({
    "usageDataService.js"() {
      "use strict";

      E(), Ve(), _i(), kt(), Un(), Mu(), Rs(), Ja(), cI(), w2n(), RV = gl("usageDataService"), Jds = class extends at {
        constructor(t, e, n) {
          super(), this.cursorAuthenticationService = t, this.reactiveStorageService = e, this._composerLogService = n, this.refreshInterval = 300 * 1e3, this.retryInterval = 1800 * 1e3, this.CACHE_DURATION = 30 * 1e3, this.PLAN_INFO_CACHE_DURATION = 30 * 1e3, this.lastFetchTime = 0, this.lastPlanInfoFetchTime = 0, this.autoRefreshActive = !1, this.activeConsumers = 0, this.fetchInProgress = null, this.planInfoFetchInProgress = null, this._register(this.reactiveStorageService.createScoped(this));
          const [i, r] = Yt(null),
            [s, o] = Yt(null),
            [a, l] = Yt(null),
            [c, u] = Yt(null),
            [d, h] = Yt(!1),
            [p, f] = Yt(null),
            [g, _] = Yt(null),
            [b, y] = Yt(null),
            [S, k] = Yt(null),
            [w, T] = Yt([]),
            [I, A] = Yt(!0);
          this.displayMessageData = g, this.setDisplayMessageData = _, this.autoModelSelectedDisplayMessageData = b, this.setAutoModelSelectedDisplayMessageData = y, this.namedModelSelectedDisplayMessageData = S, this.setNamedModelSelectedDisplayMessageData = k, this.autoBucketModelsData = w, this.setAutoBucketModelsData = T, this.planUsageData = i, this.setPlanUsageData = r, this.spendLimitUsageData = s, this.setSpendLimitUsageData = o, this.planInfoData = a, this.setPlanInfoData = l, this.nextUpgradeData = c, this.setNextUpgradeData = u, this.isLoadingData = d, this.setIsLoading = h, this.errorData = p, this.setError = f, this.usageDisplayEnabledData = I, this.setUsageDisplayEnabled = A;
          const P = M => {
            this.clearCachedData(), M ? this.activeConsumers > 0 && !this.autoRefreshActive && this.startAutoRefresh() : this.stopAutoRefresh();
          };
          this.cursorAuthenticationService.addLoginChangedListener(P), this._register({
            dispose: () => {
              this.cursorAuthenticationService.removeLoginChangedListener(P);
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
        async refetch(t = !1) {
          if (!this.cursorAuthenticationService.isAuthenticated()) return;
          const e = this.fetchPlanInfo(t).catch(r => {
            this._composerLogService.error("[UsageDataService] Plan info fetch failed:", r);
          });
          if (this.fetchInProgress) return await e, this.fetchInProgress;
          const n = Date.now();
          if (n - this.lastFetchTime < this.CACHE_DURATION && !this.errorData() && !t) {
            await e;
            return;
          }
          const i = this.performFetch(n);
          this.fetchInProgress = i;
          try {
            await Promise.all([i, e]);
          } finally {
            this.fetchInProgress === i && (this.fetchInProgress = null);
          }
        }
        async prefetch() {
          if (!this.cursorAuthenticationService.isAuthenticated()) return;
          const t = Date.now();
          this.fetchPlanInfo(!1).catch(n => {
            this._composerLogService.error("[UsageDataService] Prefetch plan info failed:", n);
          });
          const e = this.performFetchSilent(t);
          this.fetchInProgress = e;
          try {
            await e;
          } finally {
            this.fetchInProgress === e && (this.fetchInProgress = null);
          }
        }
        async ensurePlanInfo() {
          try {
            await this.fetchPlanInfo(!1);
          } catch (t) {
            this._composerLogService.error("[UsageDataService] Plan info fetch failed:", t);
          }
          return this.planInfoData();
        }
        async performFetchSilent(t) {
          this.setError(null);
          const e = this.cursorAuthenticationService.getCurrentAuthId();
          try {
            const i = await (await this.cursorAuthenticationService.dashboardClient()).getCurrentPeriodUsage(new HZr());
            if (this.isStaleAuthIdentity(e)) return;
            this.applyCurrentPeriodUsageResponse(i), this.lastFetchTime = t;
          } catch (n) {
            if (this.isStaleAuthIdentity(e)) return;
            this._composerLogService.error("[UsageDataService] Failed to prefetch current period usage:", n), this.setError(n instanceof Error ? n.message : "Failed to fetch usage data");
          }
        }
        isStaleAuthIdentity(t) {
          return this.cursorAuthenticationService.getCurrentAuthId() !== t;
        }
        applyCurrentPeriodUsageResponse(t) {
          if (nYt(YEt.didReceiveCurrentPeriodUsage), this.setUsageDisplayEnabled(t.enabled), this.setAutoBucketModelsData(t.autoBucketModels ?? []), t.enabled ? (this.setDisplayMessageData(t.displayMessage), this.setAutoModelSelectedDisplayMessageData(t.autoModelSelectedDisplayMessage ?? null), this.setNamedModelSelectedDisplayMessageData(t.namedModelSelectedDisplayMessage ?? null)) : (this.setDisplayMessageData(null), this.setAutoModelSelectedDisplayMessageData(null), this.setNamedModelSelectedDisplayMessageData(null)), t.planUsage) {
            const e = t.planUsage.totalSpend / 100,
              n = t.planUsage.includedSpend / 100,
              i = t.planUsage.bonusSpend / 100,
              r = t.planUsage.limit / 100,
              s = t.planUsage.autoSpend === void 0 ? void 0 : t.planUsage.autoSpend / 100,
              o = t.planUsage.apiSpend === void 0 ? void 0 : t.planUsage.apiSpend / 100,
              a = r > 0 ? Math.min(n / r * 100, 100) : t.planUsage.totalPercentUsed ?? 0,
              l = {
                total: e,
                used: n,
                bonus: i,
                limit: r,
                bonusRemaining: t.planUsage?.remainingBonus ?? !1,
                bonusTooltip: t.planUsage?.bonusTooltip,
                usedPercentage: a,
                displayThreshold: t.displayThreshold ?? 50,
                billingCycleEnd: Number(t.billingCycleEnd),
                autoUsed: s,
                apiUsed: o,
                autoPercentUsed: t.planUsage.autoPercentUsed,
                apiPercentUsed: t.planUsage.apiPercentUsed,
                totalPercentUsed: t.planUsage.totalPercentUsed
              };
            this.setPlanUsageData(l);
          } else this.setPlanUsageData(null);
          if (t.spendLimitUsage) {
            const e = t.spendLimitUsage.individualUsed / 100,
              n = (t.spendLimitUsage.individualLimit ?? 0) / 100,
              i = n > 0 ? Math.min(e / n * 100, 100) : 0;
            this.setSpendLimitUsageData({
              used: e,
              limit: n,
              percentage: i
            });
          } else this.setSpendLimitUsageData(null);
        }
        async fetchPlanInfo(t = !1) {
          if (!this.cursorAuthenticationService.isAuthenticated()) return;
          if (this.planInfoFetchInProgress) return this.planInfoFetchInProgress;
          const e = Date.now();
          if (!t && e - this.lastPlanInfoFetchTime < this.PLAN_INFO_CACHE_DURATION) return;
          const n = this.performPlanInfoFetch(e);
          this.planInfoFetchInProgress = n;
          try {
            await n;
          } finally {
            this.planInfoFetchInProgress === n && (this.planInfoFetchInProgress = null);
          }
        }
        async performPlanInfoFetch(t) {
          const e = this.cursorAuthenticationService.getCurrentAuthId(),
            i = await (await this.cursorAuthenticationService.dashboardClient()).getPlanInfo(new iqa());
          this.isStaleAuthIdentity(e) || (i.planInfo ? this.setPlanInfoData({
            planName: i.planInfo.planName,
            includedAmount: i.planInfo.includedAmountCents / 100,
            price: i.planInfo.price ?? void 0,
            billingCycleEnd: i.planInfo.billingCycleEnd !== void 0 ? Number(i.planInfo.billingCycleEnd) : void 0,
            includedUsagePeriod: $Mf(i.planInfo.includedUsagePeriod),
            includedUsageResetsAt: i.planInfo.includedUsageResetsAt !== void 0 ? Number(i.planInfo.includedUsageResetsAt) : void 0,
            isMerged: i.isMerged
          }) : this.setPlanInfoData(null), i.nextUpgrade && i.nextUpgrade.tier ? this.setNextUpgradeData({
            tier: i.nextUpgrade.tier,
            name: i.nextUpgrade.name,
            amount: i.nextUpgrade.includedAmountCents / 100,
            price: i.nextUpgrade.price,
            description: i.nextUpgrade.description,
            dashboardAction: i.nextUpgrade.dashboardAction,
            includedUsagePeriod: $Mf(i.nextUpgrade.includedUsagePeriod)
          }) : this.setNextUpgradeData(null), this.lastPlanInfoFetchTime = t);
        }
        async performFetch(t) {
          this.setIsLoading(!0), this.setError(null);
          const e = this.cursorAuthenticationService.getCurrentAuthId();
          try {
            const i = await (await this.cursorAuthenticationService.dashboardClient()).getCurrentPeriodUsage(new HZr());
            if (this.isStaleAuthIdentity(e)) return;
            this.applyCurrentPeriodUsageResponse(i), this.lastFetchTime = t;
          } catch (n) {
            if (this.isStaleAuthIdentity(e)) return;
            this._composerLogService.error("[UsageDataService] Failed to fetch current period usage:", n), this.setError(n instanceof Error ? n.message : "Failed to fetch usage data"), this.setPlanUsageData(null), this.setSpendLimitUsageData(null), this.setDisplayMessageData(null);
          } finally {
            this.isStaleAuthIdentity(e) || this.setIsLoading(!1);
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
          const t = () => {
            if (!this.autoRefreshActive || this.activeConsumers === 0 || !this.cursorAuthenticationService.isAuthenticated()) return;
            const e = this.errorData() ? this.retryInterval : this.refreshInterval;
            this.timeoutId = setTimeout(async () => {
              this.autoRefreshActive && this.activeConsumers > 0 && this.cursorAuthenticationService.isAuthenticated() && (await this.refetch(), t());
            }, e);
          };
          t();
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
      }, Jds = Ae([F(0, ts), F(1, ia), F(2, ES)], Jds), Cn(RV, Jds, 1, 1);
    }
  }),
  E$,
  nme = L({
    "agentLayoutService.js"() {
      "use strict";

      E(), kt(), E$ = Qn("agentLayoutService");
    }
  });
function Pr0(t) {
  return t ? m_l : WMf;
}
function iYt({
  legacyAutomationsEnabled: t,
  rolloutEnabled: e
}) {
  return t || e;
}
var blt,
  ylt,
  HMf,
  m_l,
  WMf,
  GMf,
  lMe,
  ehs,
  f_l,
  g_l,
  qMf,
  DRi,
  v_l,
  XEt,
  zMf,
  VMf,
  KMf,
  ime,
  ths,
  NRi,
  __l,
  b_l,
  y_l,
  S_l,
  k_l,
  w_l,
  C_l,
  T_l,
  E_l,
  zx = L({
    "glassModeConstants.js"() {
      "use strict";

      E(), blt = "glass_automations_ui", ylt = "custom_agents_enabled", HMf = "glass_stable_diff_group_keys", m_l = "New Chat", WMf = "New Agent", GMf = "managed_automations_team_revamp", lMe = "local_automations", ehs = "local_automations_nav", f_l = "cursor.glassAutomationsUiAvailable", g_l = "glass.enable_open_agent_in_window", qMf = "cursor.glass.enrolled", DRi = "Agents Window", v_l = "cursor.glassEnableOpenAgentInWindow", XEt = "cursor.hasOpenGlassWindow", zMf = "cursor.openGlassModeWindow", VMf = "cursor.openAdditionalGlassModeWindowDev", KMf = "cursor.switchToGlassWindow", ime = "cursor.openOrFocusGlassWindow", ths = "cursor.openOrFocusEditorWindow", NRi = "cursor.openGlassAndSwitchModelSlug", __l = "cursor.openGlassAndChangeToMultitask", b_l = "cursor.openGlassAndStartCloudAgent", y_l = "cursor.updateGlassMacWindowControlsHeight", S_l = "cursor.updateGlassWindowsWindowControls", k_l = "cursor.glassMinimizeWindow", w_l = "cursor.glassMaximizeWindow", C_l = "cursor.glassUnmaximizeWindow", T_l = "cursor.glassCloseWindow", E_l = "glass.handleDeeplink";
    }
  });
function Mr0(t) {
  return t.startsWith("claude-");
}
function Dr0(t) {
  return t.startsWith("gemini-") && !ZMf.has(t);
}
function YMf(t) {
  return !t.isLocalMode;
}
function XMf(t) {
  return t.azureState?.useAzure === !0 || t.bedrockState?.useBedrock === !0;
}
function QMf(t, e) {
  return Mr0(t) ? e.useClaudeKey ? "anthropic" : void 0 : Dr0(t) ? e.useGoogleKey ? "google" : void 0 : e.useOpenAIKey ? "openai" : void 0;
}
function I_l(t, e) {
  return QMf(t, e) !== void 0;
}
function rYt(t, e) {
  return XMf(e) || I_l(t, e);
}
function LRi(t) {
  return t ? !!(t.apiKey || t.azureState?.useAzure === !0 || t.bedrockState?.useBedrock === !0) : !1;
}
var ZMf,
  cMe = L({
    "byokModelUtils.js"() {
      "use strict";

      E(), ZMf = new Set(["gemini-1.5-preview"]);
    }
  });
function JMf(t) {
  return typeof t == "object" && t !== null;
}
function Nr0(t) {
  return JMf(t) && typeof t.id == "string" && typeof t.value == "string";
}
function eDf(t) {
  return JMf(t) && typeof t.modelId == "string" && Array.isArray(t.params) && t.params.every(Nr0);
}
function tDf(t) {
  try {
    const e = JSON.parse(t);
    return eDf(e) ? e : void 0;
  } catch {
    return;
  }
}
function nDf(t) {
  if (t?.modelId) return {
    modelName: t.modelId,
    selectedModels: [{
      modelId: t.modelId,
      parameters: t.params
    }]
  };
}
function iDf(t) {
  const e = t,
    n = typeof e?.modelIdWithParams == "string" ? tDf(e.modelIdWithParams) : void 0;
  return nDf(n);
}
function rDf(t, e) {
  const n = e,
    i = typeof n?.modelSlug == "string" && n.modelSlug.length > 0 ? n.modelSlug : void 0,
    r = typeof n?.modelIdWithParams == "string" ? tDf(n.modelIdWithParams) : void 0;
  t.warn("composer", "Skipping switchToModelSlug: no valid model config", {
    subkey: "switch_to_model_slug_invalid_config",
    hasModelSlug: String(i !== void 0),
    hasModelIdWithParamsArg: String(typeof n?.modelIdWithParams == "string"),
    hasParsedModelIdWithParams: String(r !== void 0)
  });
}