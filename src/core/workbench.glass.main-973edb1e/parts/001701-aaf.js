function aaf(t, e) {
  return `You're paused until your usage resets ${e !== void 0 && e > 0 ? `in ${e} ${e === 1 ? "day" : "days"}` : `on ${new Date(Number(t)).toLocaleDateString(void 0, {
    month: "long",
    day: "numeric"
  })}`}.`;
}
function laf(t) {
  const e = t.resetAtMs,
    n = t.polled;
  return {
    isInSlowPool: !1,
    stage: Nk.HARD_BLOCK,
    trayLabel: e !== void 0 ? aaf(e, t.resetDaysRemaining) : gaf,
    ctaLabel: "Get More Usage",
    dismissible: t.dismissible,
    limitType: t.limitType,
    resetAtMs: e,
    resetDaysRemaining: t.resetDaysRemaining,
    canAdjustOnDemand: t.canAdjustOnDemand,
    onDemandMinCents: n?.onDemandMinCents ?? QEi,
    onDemandMaxCents: n?.onDemandMaxCents ?? ZEi,
    recommendedOnDemandLimitCents: n?.recommendedOnDemandLimitCents ?? Css,
    currentOnDemandLimitCents: n?.currentOnDemandLimitCents
  };
}
function caf(t) {
  const e = t.polled;
  return {
    isInSlowPool: !1,
    stage: Nk.HARD_BLOCK,
    trayLabel: vaf,
    ctaLabel: "Get More Usage",
    dismissible: !1,
    limitType: t.limitType,
    canAdjustOnDemand: e?.canAdjustOnDemand ?? !0,
    onDemandMinCents: e?.onDemandMinCents ?? QEi,
    onDemandMaxCents: e?.onDemandMaxCents ?? ZEi,
    recommendedOnDemandLimitCents: e?.recommendedOnDemandLimitCents ?? Css,
    currentOnDemandLimitCents: e?.currentOnDemandLimitCents,
    isModelSwitch: !0
  };
}
function _Lk(t) {
  return _af.has(t.toLowerCase());
}
function bLk(t) {
  const e = [...(t.allowedModelIds ?? []), ...(t.allowedModelTags ?? [])];
  return e.length > 0 && e.every(_Lk);
}
function uaf(t) {
  return t == null ? !1 : ((t.stage ?? Nk.UNSPECIFIED) === Nk.SLOW_POOL || t.isInSlowPool) && bLk(t);
}
function daf(t) {
  return (t?.stage ?? Nk.UNSPECIFIED) === Nk.AUTO_SWITCH;
}
function haf({
  status: t,
  composerId: e
}) {
  return daf(t) ? {
    composerId: e,
    allowedModelIds: [...(t?.allowedModelIds ?? [])],
    allowedModelTags: [...(t?.allowedModelTags ?? [])],
    trayLabel: t?.trayLabel,
    trayDescription: t?.trayDescription,
    ctaLabel: t?.ctaLabel
  } : null;
}
function paf(t, e) {
  return t.length === e.length && t.every((n, i) => n === e[i]);
}
function yLk(t, e) {
  return t !== null && e !== null && t.composerId === e.composerId && paf(t.allowedModelIds, e.allowedModelIds) && paf(t.allowedModelTags, e.allowedModelTags) && t.trayLabel === e.trayLabel && t.trayDescription === e.trayDescription && t.ctaLabel === e.ctaLabel;
}
function maf(t) {
  if (t == null) return;
  if ((t.stage ?? Nk.UNSPECIFIED) === Nk.HARD_BLOCK) return "Out of usage";
}
function SLk(t) {
  switch (t) {
    case Nk.AUTO_SWITCH:
      return {
        isInSlowPool: !1,
        stage: t,
        trayLabel: "Switched to Cursor Models. Other Models limit reached.",
        ctaLabel: "Get More Usage",
        dismissible: !0,
        allowedModelTags: ["auto"],
        ...JEi
      };
    case Nk.HARD_BLOCK:
      {
        const n = BigInt(Date.now() + 14688e5);
        return {
          isInSlowPool: !1,
          stage: t,
          trayLabel: aaf(n, 17),
          ctaLabel: "Get More Usage",
          dismissible: !1,
          resetAtMs: n,
          resetDaysRemaining: 17,
          ...JEi
        };
      }
    case Nk.WEEKLY_LIMIT:
      return {
        isInSlowPool: !1,
        stage: t,
        trayLabel: "Weekly usage limit reached. It resets in 4 days.",
        dismissible: !1,
        ...JEi
      };
    case Nk.SLOW_POOL:
    default:
      return {
        isInSlowPool: !0,
        stage: Nk.SLOW_POOL,
        slownessMs: 1e4,
        trayLabel: "Usage limit reached, but you can continue at reduced speeds.",
        ctaLabel: "Get More Usage",
        dismissible: !1,
        allowedModelIds: ["default"],
        allowedModelTags: ["default"],
        ...JEi
      };
  }
}
var faf,
  v$,
  QEi,
  ZEi,
  Css,
  gaf,
  JEi,
  vaf,
  _af,
  Tss,
  pG = L({
    "usageLimitPolicyStatusService.js"() {
      "use strict";

      E(), Ve(), _i(), kt(), Un(), Mu(), Ebe(), Rs(), Ja(), bs(), _J(), Gu(), faf = [{
        label: "clear",
        detail: "Clear limit-hit simulation and restore normal status.",
        stage: null
      }, {
        label: "slow_pool",
        detail: "Simulate slower responses with the new limit-hit tray.",
        stage: "slow_pool"
      }, {
        label: "auto_switch",
        detail: "Simulate the model auto-switch notice.",
        stage: "auto_switch"
      }, {
        label: "hard_block",
        detail: "Simulate the out-of-usage hard block.",
        stage: "hard_block"
      }], v$ = gl("usageLimitPolicyStatusService"), QEi = 5000n, ZEi = 50000n, Css = 30000n, gaf = "You're paused until your usage resets.", JEi = {
        canAdjustOnDemand: !0,
        onDemandMinCents: QEi,
        onDemandMaxCents: ZEi,
        recommendedOnDemandLimitCents: Css
      }, vaf = "You are out of usage. Switch to Auto or add usage to continue.", _af = new Set(["auto", "default"]), Tss = class extends at {
        constructor(t, e, n, i, r) {
          super(), this.cursorAuthenticationService = t, this.reactiveStorageService = e, this.experimentService = n, this.quickInputService = r, this.CACHE_DURATION = 10 * 1e3, this.lastFetchTime = 0, this.fetchInProgress = null, this._register(this.reactiveStorageService.createScoped(this));
          const [s, o] = Yt(null),
            [a, l] = Yt([]),
            [c, u] = Yt(null),
            [d, h] = Yt(!1),
            [p, f] = Yt(null),
            [g, _] = Yt(null),
            [b, y] = Yt(null),
            [S, k] = Yt(void 0),
            [w, T] = Yt(null);
          this.statusData = s, this.setStatusData = o, this.activeGrantsData = a, this.setActiveGrantsData = l, this.thirdPartyUsageNudgeData = c, this.setThirdPartyUsageNudgeData = u, this.isLoadingData = d, this.setIsLoading = h, this.errorData = p, this.setError = f, this.devOverrideData = g, this.setDevOverrideData = _, this.autoSwitchNoticeData = b, this.setAutoSwitchNoticeData = y, this.autoSwitchNoticeComposerIdData = S, this.setAutoSwitchNoticeComposerIdData = k, this.dismissedAutoSwitchStatusFingerprintData = w, this.setDismissedAutoSwitchStatusFingerprintData = T, this.statusAccessor = () => {
            const A = this.devOverrideData();
            if (A !== null) return A;
            const P = this.statusData();
            return P !== null && (P.isInSlowPool || (P.stage ?? Nk.UNSPECIFIED) !== Nk.UNSPECIFIED) ? P : this.autoSwitchNoticeData() ?? P;
          }, this.autoSwitchNoticeComposerIdAccessor = () => {
            if (this.devOverrideData() !== null) return;
            const A = this.statusData();
            if (!(A !== null && (A.isInSlowPool || (A.stage ?? Nk.UNSPECIFIED) !== Nk.UNSPECIFIED))) return this.autoSwitchNoticeData() !== null ? this.autoSwitchNoticeComposerIdData() : void 0;
          }, this.isCurrentAutoSwitchStatusDismissedAccessor = () => {
            const A = haf({
              status: this.statusAccessor(),
              composerId: this.autoSwitchNoticeComposerIdAccessor()
            });
            return yLk(A, this.dismissedAutoSwitchStatusFingerprintData());
          }, this._register(i.register("simulateLimitHitStage", async A => {
            const P = A ?? (await this.pickDebugLimitHitStage());
            if (P === void 0) return "limit_hit_ui: simulation cancelled";
            if (P === null) return this.setDevStageOverride(null), "limit_hit_ui: simulation cleared";
            const M = gLk(P);
            return this.setDevStageOverride(M), `limit_hit_ui: simulating ${P} (treatment forced on)`;
          })), this._register(i.register("clearLimitHitSimulation", () => (this.setDevStageOverride(null), "limit_hit_ui: simulation cleared")));
          const I = A => {
            this.clearCachedData();
          };
          this.cursorAuthenticationService.addLoginChangedListener(I), this._register({
            dispose: () => {
              this.cursorAuthenticationService.removeLoginChangedListener(I);
            }
          });
        }
        async pickDebugLimitHitStage() {
          const t = vLk(this.devOverrideData()?.stage),
            e = this.devOverrideData() !== null,
            n = faf.map(r => ({
              ...r,
              description: r.stage === null && !e || r.stage === t ? "Current" : void 0
            }));
          return (await this.quickInputService.pick(n, {
            placeHolder: "Select limit-hit stage to simulate",
            matchOnDescription: !0,
            matchOnDetail: !0,
            canPickMany: !1
          }))?.stage;
        }
        get status() {
          return this.statusAccessor;
        }
        get autoSwitchNoticeComposerId() {
          return this.autoSwitchNoticeComposerIdAccessor;
        }
        get isCurrentAutoSwitchStatusDismissed() {
          return this.isCurrentAutoSwitchStatusDismissedAccessor;
        }
        get activeGrants() {
          return this.activeGrantsData;
        }
        get thirdPartyUsageNudge() {
          return this.thirdPartyUsageNudgeData;
        }
        get isLoading() {
          return this.isLoadingData;
        }
        get error() {
          return this.errorData;
        }
        clearThirdPartyUsageNudge() {
          this.setThirdPartyUsageNudgeData(null);
        }
        async refetch(t = !1) {
          if (!this.cursorAuthenticationService.isAuthenticated()) return;
          if (this.fetchInProgress) return this.fetchInProgress;
          const e = Date.now();
          if (e - this.lastFetchTime < this.CACHE_DURATION && !this.errorData() && !t) return;
          const n = this.performFetch(e, new GZr({
            midConversationModelRecommendationContext: new qZr({
              supportsThirdPartyUsageNudge: !0
            })
          })).then(() => {});
          this.fetchInProgress = n;
          try {
            await n;
          } finally {
            this.fetchInProgress === n && (this.fetchInProgress = null);
          }
        }
        async refetchForModelRecommendation(t) {
          if (!this.cursorAuthenticationService.isAuthenticated()) return;
          for (; this.fetchInProgress !== null;) await this.fetchInProgress;
          const e = Date.now(),
            n = this.performFetch(e, new GZr({
              midConversationModelRecommendationContext: t
            })),
            i = n.then(() => {});
          this.fetchInProgress = i;
          try {
            return (await n).modelRecommendationNudge;
          } finally {
            this.fetchInProgress === i && (this.fetchInProgress = null);
          }
        }
        async performFetch(t, e) {
          this.setIsLoading(!0), this.setError(null);
          const n = this.cursorAuthenticationService.getCurrentAuthId();
          try {
            const r = await (await this.cursorAuthenticationService.dashboardClient()).getUsageLimitStatusAndActiveGrants(e);
            if (this.isStaleAuthIdentity(n)) return {
              success: !1
            };
            const s = r.usageLimitPolicyStatus,
              o = s?.features && Object.keys(s.features).length > 0 ? Object.fromEntries(Object.entries(s.features).map(([p, f]) => {
                try {
                  return [p, JSON.parse(f)];
                } catch (g) {
                  return console.warn("[USAGE_LIMIT_POLICY] Failed to parse feature value", {
                    key: p,
                    value: f,
                    error: g
                  }), [p, f];
                }
              })) : void 0,
              a = s?.primaryButton,
              l = s?.secondaryButton,
              c = {
                isInSlowPool: s?.isInSlowPool ?? !1,
                errorTitle: s?.errorTitle,
                errorDetail: s?.errorDetail,
                slownessMs: s?.slownessMs,
                features: o,
                canConfigureSpendLimit: s?.canConfigureSpendLimit,
                limitType: s?.limitType,
                hasPendingRequest: s?.hasPendingRequest,
                creditRequestButtonHidden: s?.creditRequestButtonHidden === !0,
                allowedModelIds: s?.allowedModelIds && s.allowedModelIds.length > 0 ? s.allowedModelIds : void 0,
                allowedModelTags: s?.allowedModelTags && s.allowedModelTags.length > 0 ? s.allowedModelTags : void 0,
                primaryButton: a,
                secondaryButton: l,
                stage: s?.stage ?? Nk.UNSPECIFIED,
                trayLabel: s?.trayLabel,
                trayDescription: s?.trayDescription,
                ctaLabel: s?.ctaLabel,
                dismissible: s?.dismissible,
                resetAtMs: s?.resetAtMs,
                resetDaysRemaining: s?.resetDaysRemaining,
                canAdjustOnDemand: s?.canAdjustOnDemand,
                recommendedOnDemandLimitCents: s?.recommendedOnDemandLimitCents,
                onDemandMinCents: s?.onDemandMinCents,
                onDemandMaxCents: s?.onDemandMaxCents,
                currentOnDemandLimitCents: s?.currentOnDemandLimitCents
              };
            this.setStatusData(c), daf(c) || this.setDismissedAutoSwitchStatusFingerprintData(null);
            const u = r.activeGrants.map(p => ({
              grantId: p.grantId,
              totalCents: p.totalCents,
              remainingCents: p.remainingCents,
              expiresAtMs: p.expiresAtMs,
              allowedModelIds: p.allowedModelIds,
              allowedModelTags: p.allowedModelTags,
              allowedModelSelections: p.allowedModelSelections,
              grantType: p.grantType,
              slownessMs: p.slownessMs,
              source: p.source,
              campaignName: p.campaignName,
              showInClient: p.showInClient,
              allowedClientTypes: p.allowedClientTypes ?? []
            }));
            this.setActiveGrantsData(u);
            const d = r.thirdPartyUsageNudge;
            d !== void 0 && this.setThirdPartyUsageNudgeData({
              experimentName: d.experimentName,
              group: d.group,
              threshold: d.threshold,
              cycleId: d.cycleId,
              targetModel: d.targetModel,
              label: d.label,
              description: d.description.length > 0 ? d.description : void 0,
              ctaLabel: d.ctaLabel,
              nudgeId: d.nudgeId
            }), this.lastFetchTime = t;
            const h = r.modelRecommendationNudge;
            return {
              success: !0,
              modelRecommendationNudge: fLk(h) ? h : void 0
            };
          } catch (i) {
            return this.isStaleAuthIdentity(n) ? {
              success: !1
            } : (console.error("Failed to fetch usage limit status and active grants:", i), this.setError(i instanceof Error ? i.message : "Failed to fetch usage limit status and active grants"), this.setStatusData(null), this.setActiveGrantsData([]), {
              success: !1
            });
          } finally {
            this.isStaleAuthIdentity(n) || this.setIsLoading(!1);
          }
        }
        isStaleAuthIdentity(t) {
          return this.cursorAuthenticationService.getCurrentAuthId() !== t;
        }
        addConsumer() {
          this.cursorAuthenticationService.isAuthenticated() && this.refetch();
        }
        removeConsumer() {}
        clearCachedData() {
          this.setStatusData(null), this.setActiveGrantsData([]), this.setThirdPartyUsageNudgeData(null), this.setError(null), this.setIsLoading(!1), this.setAutoSwitchNoticeData(null), this.setAutoSwitchNoticeComposerIdData(void 0), this.setDismissedAutoSwitchStatusFingerprintData(null), this.lastFetchTime = 0, this.fetchInProgress = null;
        }
        setDevStageOverride(t) {
          if (this.setDismissedAutoSwitchStatusFingerprintData(null), t === null) {
            this.setDevOverrideData(null), this.experimentService.clearExperimentOverride(Mpe), this.experimentService.clearFeatureFlagOverride("limit_hit_ui_kill_switch");
            return;
          }
          this.experimentService.setExperimentOverride(Mpe, {
            group: "treatment"
          }), this.experimentService.setFeatureFlagOverride("limit_hit_ui_kill_switch", !1), this.setDevOverrideData({
            ...SLk(t),
            isDevOverride: !0
          });
        }
        setAutoSwitchNotice(t, e) {
          if (t === null) {
            this.setAutoSwitchNoticeData(null), this.setAutoSwitchNoticeComposerIdData(void 0);
            return;
          }
          this.setDismissedAutoSwitchStatusFingerprintData(null), this.setAutoSwitchNoticeComposerIdData(e);
          const n = this.statusData();
          this.setAutoSwitchNoticeData({
            isInSlowPool: !1,
            stage: Nk.AUTO_SWITCH,
            trayLabel: t,
            ctaLabel: "Get More Usage",
            dismissible: !0,
            limitType: n?.limitType,
            canAdjustOnDemand: n?.canAdjustOnDemand,
            recommendedOnDemandLimitCents: n?.recommendedOnDemandLimitCents,
            onDemandMinCents: n?.onDemandMinCents,
            onDemandMaxCents: n?.onDemandMaxCents,
            currentOnDemandLimitCents: n?.currentOnDemandLimitCents
          });
        }
        dismissCurrentAutoSwitchStatus() {
          const t = haf({
            status: this.statusAccessor(),
            composerId: this.autoSwitchNoticeComposerIdAccessor()
          });
          t !== null && this.setDismissedAutoSwitchStatusFingerprintData(t);
        }
        dispose() {
          super.dispose();
        }
      }, Tss = Ae([F(0, ts), F(1, ia), F(2, Pr), F(3, KB), F(4, Pl)], Tss), Cn(v$, Tss, 1, 1);
    }
  });
function qTt(t, e) {
  return `${t}:${e}`;
}
function baf(t) {
  return `${t.updatedAtUnixMs}:${t.sizeBytes}`;
}
function kLk(t) {
  const e = t ? Date.parse(t) : Number.NaN;
  return Number.isFinite(e) ? e : Date.now() + Aaf;
}
function wLk(t) {
  return t.expiresAtMs - Date.now() <= Iss;
}
function CLk(t) {
  return t.expiresAtMs <= Date.now();
}
function Zil(t) {
  return !yaf(t);
}
function yaf(t) {
  const e = t.lastIndexOf(".");
  if (e < 0) return !1;
  switch (t.slice(e).toLowerCase()) {
    case ".mp4":
    case ".mov":
    case ".avi":
    case ".webm":
    case ".mkv":
    case ".flv":
    case ".wmv":
    case ".m4v":
    case ".3gp":
    case ".ogv":
      return !0;
    default:
      return !1;
  }
}
function Saf(t) {
  return Date.now() - t.savedAt > erl;
}
function TLk(t, e) {
  if (t.byteLength !== e.byteLength) return !1;
  const n = new Uint8Array(t),
    i = new Uint8Array(e);
  for (let r = 0; r < n.length; r++) if (n[r] !== i[r]) return !1;
  return !0;
}
function kaf(t) {
  const e = t.lastIndexOf(".");
  if (e >= 0) {
    const n = t.slice(e).toLowerCase();
    return Maf[n] ?? "application/octet-stream";
  }
  return "application/octet-stream";
}
function Jil(t, e) {
  return URL.createObjectURL(new Blob([t], {
    type: e
  }));
}
function ELk(t, e) {
  if (t.length === 1) {
    const a = t[0],
      l = new ArrayBuffer(a.byteLength);
    return new Uint8Array(l).set(a), l;
  }
  let n = 0;
  for (const a of t) n += a.byteLength;
  const i = e > 0 ? Math.max(e, n) : Math.max(Eaf, n),
    r = new ArrayBuffer(i),
    s = new Uint8Array(r);
  let o = 0;
  for (const a of t) s.set(a, o), o += a.byteLength;
  return n < i ? r.slice(0, n) : r;
}