function mmh(e, t) {
  return `You're paused until your usage resets ${t !== void 0 && t > 0 ? `in ${t} ${t === 1 ? "day" : "days"}` : `on ${new Date(Number(e)).toLocaleDateString(void 0, {
    month: "long",
    day: "numeric"
  })}`}.`;
}
function Ba_(e) {
  const t = e.resetAtMs,
    n = e.polled;
  return {
    isInSlowPool: !1,
    stage: yw.HARD_BLOCK,
    trayLabel: t !== void 0 ? mmh(t, e.resetDaysRemaining) : bmh,
    ctaLabel: "Get More Usage",
    dismissible: e.dismissible,
    limitType: e.limitType,
    resetAtMs: t,
    resetDaysRemaining: e.resetDaysRemaining,
    canAdjustOnDemand: e.canAdjustOnDemand,
    onDemandMinCents: n?.onDemandMinCents ?? xBn,
    onDemandMaxCents: n?.onDemandMaxCents ?? ABn,
    recommendedOnDemandLimitCents: n?.recommendedOnDemandLimitCents ?? mQi,
    currentOnDemandLimitCents: n?.currentOnDemandLimitCents
  };
}
function Ua_(e) {
  const t = e.polled;
  return {
    isInSlowPool: !1,
    stage: yw.HARD_BLOCK,
    trayLabel: ymh,
    ctaLabel: "Get More Usage",
    dismissible: !1,
    limitType: e.limitType,
    canAdjustOnDemand: t?.canAdjustOnDemand ?? !0,
    onDemandMinCents: t?.onDemandMinCents ?? xBn,
    onDemandMaxCents: t?.onDemandMaxCents ?? ABn,
    recommendedOnDemandLimitCents: t?.recommendedOnDemandLimitCents ?? mQi,
    currentOnDemandLimitCents: t?.currentOnDemandLimitCents,
    isModelSwitch: !0
  };
}
function $a_(e) {
  return Smh.has(e.toLowerCase());
}
function Ha_(e) {
  const t = [...(e.allowedModelIds ?? []), ...(e.allowedModelTags ?? [])];
  return t.length > 0 && t.every($a_);
}
function Wa_(e) {
  return e == null ? !1 : ((e.stage ?? yw.UNSPECIFIED) === yw.SLOW_POOL || e.isInSlowPool) && Ha_(e);
}
function gmh(e) {
  return (e?.stage ?? yw.UNSPECIFIED) === yw.AUTO_SWITCH;
}
function fmh({
  status: e,
  composerId: t
}) {
  return gmh(e) ? {
    composerId: t,
    allowedModelIds: [...(e?.allowedModelIds ?? [])],
    allowedModelTags: [...(e?.allowedModelTags ?? [])],
    trayLabel: e?.trayLabel,
    trayDescription: e?.trayDescription,
    ctaLabel: e?.ctaLabel
  } : null;
}
function vmh(e, t) {
  return e.length === t.length && e.every((n, i) => n === t[i]);
}
function Ga_(e, t) {
  return e !== null && t !== null && e.composerId === t.composerId && vmh(e.allowedModelIds, t.allowedModelIds) && vmh(e.allowedModelTags, t.allowedModelTags) && e.trayLabel === t.trayLabel && e.trayDescription === t.trayDescription && e.ctaLabel === t.ctaLabel;
}
function ja_(e) {
  if (e == null) return;
  if ((e.stage ?? yw.UNSPECIFIED) === yw.HARD_BLOCK) return "Out of usage";
}
function Va_(e) {
  switch (e) {
    case yw.AUTO_SWITCH:
      return {
        isInSlowPool: !1,
        stage: e,
        trayLabel: "Switched to Cursor Models. Other Models limit reached.",
        ctaLabel: "Get More Usage",
        dismissible: !0,
        allowedModelTags: ["auto"],
        ...RBn
      };
    case yw.HARD_BLOCK:
      {
        const n = BigInt(Date.now() + 14688e5);
        return {
          isInSlowPool: !1,
          stage: e,
          trayLabel: mmh(n, 17),
          ctaLabel: "Get More Usage",
          dismissible: !1,
          resetAtMs: n,
          resetDaysRemaining: 17,
          ...RBn
        };
      }
    case yw.WEEKLY_LIMIT:
      return {
        isInSlowPool: !1,
        stage: e,
        trayLabel: "Weekly usage limit reached. It resets in 4 days.",
        dismissible: !1,
        ...RBn
      };
    case yw.SLOW_POOL:
    default:
      return {
        isInSlowPool: !0,
        stage: yw.SLOW_POOL,
        slownessMs: 1e4,
        trayLabel: "Usage limit reached, but you can continue at reduced speeds.",
        ctaLabel: "Get More Usage",
        dismissible: !1,
        allowedModelIds: ["default"],
        allowedModelTags: ["default"],
        ...RBn
      };
  }
}
var _mh,
  U0t,
  xBn,
  ABn,
  mQi,
  bmh,
  RBn,
  ymh,
  Smh,
  gQi,
  Wnt = W({
    "usageLimitPolicyStatusService.js"() {
      "use strict";

      I(), we(), ti(), nt(), Mn(), $u(), Hnt(), wo(), Na(), Ks(), Bte(), tc(), _mh = [{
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
      }], U0t = Zu("usageLimitPolicyStatusService"), xBn = 5000n, ABn = 50000n, mQi = 30000n, bmh = "You're paused until your usage resets.", RBn = {
        canAdjustOnDemand: !0,
        onDemandMinCents: xBn,
        onDemandMaxCents: ABn,
        recommendedOnDemandLimitCents: mQi
      }, ymh = "You are out of usage. Switch to Auto or add usage to continue.", Smh = new Set(["auto", "default"]), gQi = class extends Ee {
        constructor(e, t, n, i, r) {
          super(), this.cursorAuthenticationService = e, this.reactiveStorageService = t, this.experimentService = n, this.quickInputService = r, this.CACHE_DURATION = 10 * 1e3, this.lastFetchTime = 0, this.fetchInProgress = null, this._register(this.reactiveStorageService.createScoped(this));
          const [s, o] = $t(null),
            [a, c] = $t([]),
            [l, u] = $t(null),
            [h, p] = $t(!1),
            [g, f] = $t(null),
            [v, b] = $t(null),
            [y, w] = $t(null),
            [E, x] = $t(void 0),
            [A, M] = $t(null);
          this.statusData = s, this.setStatusData = o, this.activeGrantsData = a, this.setActiveGrantsData = c, this.thirdPartyUsageNudgeData = l, this.setThirdPartyUsageNudgeData = u, this.isLoadingData = h, this.setIsLoading = p, this.errorData = g, this.setError = f, this.devOverrideData = v, this.setDevOverrideData = b, this.autoSwitchNoticeData = y, this.setAutoSwitchNoticeData = w, this.autoSwitchNoticeComposerIdData = E, this.setAutoSwitchNoticeComposerIdData = x, this.dismissedAutoSwitchStatusFingerprintData = A, this.setDismissedAutoSwitchStatusFingerprintData = M, this.statusAccessor = () => {
            const L = this.devOverrideData();
            if (L !== null) return L;
            const O = this.statusData();
            return O !== null && (O.isInSlowPool || (O.stage ?? yw.UNSPECIFIED) !== yw.UNSPECIFIED) ? O : this.autoSwitchNoticeData() ?? O;
          }, this.autoSwitchNoticeComposerIdAccessor = () => {
            if (this.devOverrideData() !== null) return;
            const L = this.statusData();
            if (!(L !== null && (L.isInSlowPool || (L.stage ?? yw.UNSPECIFIED) !== yw.UNSPECIFIED))) return this.autoSwitchNoticeData() !== null ? this.autoSwitchNoticeComposerIdData() : void 0;
          }, this.isCurrentAutoSwitchStatusDismissedAccessor = () => {
            const L = fmh({
              status: this.statusAccessor(),
              composerId: this.autoSwitchNoticeComposerIdAccessor()
            });
            return Ga_(L, this.dismissedAutoSwitchStatusFingerprintData());
          }, this._register(i.register("simulateLimitHitStage", async L => {
            const O = L ?? (await this.pickDebugLimitHitStage());
            if (O === void 0) return "limit_hit_ui: simulation cancelled";
            if (O === null) return this.setDevStageOverride(null), "limit_hit_ui: simulation cleared";
            const F = Oa_(O);
            return this.setDevStageOverride(F), `limit_hit_ui: simulating ${O} (treatment forced on)`;
          })), this._register(i.register("clearLimitHitSimulation", () => (this.setDevStageOverride(null), "limit_hit_ui: simulation cleared")));
          const D = L => {
            this.clearCachedData();
          };
          this.cursorAuthenticationService.addLoginChangedListener(D), this._register({
            dispose: () => {
              this.cursorAuthenticationService.removeLoginChangedListener(D);
            }
          });
        }
        async pickDebugLimitHitStage() {
          const e = Fa_(this.devOverrideData()?.stage),
            t = this.devOverrideData() !== null,
            n = _mh.map(r => ({
              ...r,
              description: r.stage === null && !t || r.stage === e ? "Current" : void 0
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
        async refetch(e = !1) {
          if (!this.cursorAuthenticationService.isAuthenticated()) return;
          if (this.fetchInProgress) return this.fetchInProgress;
          const t = Date.now();
          if (t - this.lastFetchTime < this.CACHE_DURATION && !this.errorData() && !e) return;
          const n = this.performFetch(t, new WVi({
            midConversationModelRecommendationContext: new GVi({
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
        async refetchForModelRecommendation(e) {
          if (!this.cursorAuthenticationService.isAuthenticated()) return;
          for (; this.fetchInProgress !== null;) await this.fetchInProgress;
          const t = Date.now(),
            n = this.performFetch(t, new WVi({
              midConversationModelRecommendationContext: e
            })),
            i = n.then(() => {});
          this.fetchInProgress = i;
          try {
            return (await n).modelRecommendationNudge;
          } finally {
            this.fetchInProgress === i && (this.fetchInProgress = null);
          }
        }
        async performFetch(e, t) {
          this.setIsLoading(!0), this.setError(null);
          const n = this.cursorAuthenticationService.getCurrentAuthId();
          try {
            const r = await (await this.cursorAuthenticationService.dashboardClient()).getUsageLimitStatusAndActiveGrants(t);
            if (this.isStaleAuthIdentity(n)) return {
              success: !1
            };
            const s = r.usageLimitPolicyStatus,
              o = s?.features && Object.keys(s.features).length > 0 ? Object.fromEntries(Object.entries(s.features).map(([g, f]) => {
                try {
                  return [g, JSON.parse(f)];
                } catch (v) {
                  return console.warn("[USAGE_LIMIT_POLICY] Failed to parse feature value", {
                    key: g,
                    value: f,
                    error: v
                  }), [g, f];
                }
              })) : void 0,
              a = s?.primaryButton,
              c = s?.secondaryButton,
              l = {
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
                secondaryButton: c,
                stage: s?.stage ?? yw.UNSPECIFIED,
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
            this.setStatusData(l), gmh(l) || this.setDismissedAutoSwitchStatusFingerprintData(null);
            const u = r.activeGrants.map(g => ({
              grantId: g.grantId,
              totalCents: g.totalCents,
              remainingCents: g.remainingCents,
              expiresAtMs: g.expiresAtMs,
              allowedModelIds: g.allowedModelIds,
              allowedModelTags: g.allowedModelTags,
              allowedModelSelections: g.allowedModelSelections,
              grantType: g.grantType,
              slownessMs: g.slownessMs,
              source: g.source,
              campaignName: g.campaignName,
              showInClient: g.showInClient,
              allowedClientTypes: g.allowedClientTypes ?? []
            }));
            this.setActiveGrantsData(u);
            const h = r.thirdPartyUsageNudge;
            h !== void 0 && this.setThirdPartyUsageNudgeData({
              experimentName: h.experimentName,
              group: h.group,
              threshold: h.threshold,
              cycleId: h.cycleId,
              targetModel: h.targetModel,
              label: h.label,
              description: h.description.length > 0 ? h.description : void 0,
              ctaLabel: h.ctaLabel,
              nudgeId: h.nudgeId
            }), this.lastFetchTime = e;
            const p = r.modelRecommendationNudge;
            return {
              success: !0,
              modelRecommendationNudge: Na_(p) ? p : void 0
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
        isStaleAuthIdentity(e) {
          return this.cursorAuthenticationService.getCurrentAuthId() !== e;
        }
        addConsumer() {
          this.cursorAuthenticationService.isAuthenticated() && this.refetch();
        }
        removeConsumer() {}
        clearCachedData() {
          this.setStatusData(null), this.setActiveGrantsData([]), this.setThirdPartyUsageNudgeData(null), this.setError(null), this.setIsLoading(!1), this.setAutoSwitchNoticeData(null), this.setAutoSwitchNoticeComposerIdData(void 0), this.setDismissedAutoSwitchStatusFingerprintData(null), this.lastFetchTime = 0, this.fetchInProgress = null;
        }
        setDevStageOverride(e) {
          if (this.setDismissedAutoSwitchStatusFingerprintData(null), e === null) {
            this.setDevOverrideData(null), this.experimentService.clearExperimentOverride(R7e), this.experimentService.clearFeatureFlagOverride("limit_hit_ui_kill_switch");
            return;
          }
          this.experimentService.setExperimentOverride(R7e, {
            group: "treatment"
          }), this.experimentService.setFeatureFlagOverride("limit_hit_ui_kill_switch", !1), this.setDevOverrideData({
            ...Va_(e),
            isDevOverride: !0
          });
        }
        setAutoSwitchNotice(e, t) {
          if (e === null) {
            this.setAutoSwitchNoticeData(null), this.setAutoSwitchNoticeComposerIdData(void 0);
            return;
          }
          this.setDismissedAutoSwitchStatusFingerprintData(null), this.setAutoSwitchNoticeComposerIdData(t);
          const n = this.statusData();
          this.setAutoSwitchNoticeData({
            isInSlowPool: !1,
            stage: yw.AUTO_SWITCH,
            trayLabel: e,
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
          const e = fmh({
            status: this.statusAccessor(),
            composerId: this.autoSwitchNoticeComposerIdAccessor()
          });
          e !== null && this.setDismissedAutoSwitchStatusFingerprintData(e);
        }
        dispose() {
          super.dispose();
        }
      }, gQi = re([C(0, Xs), C(1, Co), C(2, zr), C(3, I8), C(4, Vs)], gQi), un(U0t, gQi, 1, 1);
    }
  });
function Gnt(e, t) {
  return `${e}:${t}`;
}
function kmh(e) {
  return `${e.updatedAtUnixMs}:${e.sizeBytes}`;
}
function qa_(e) {
  const t = e ? Date.parse(e) : Number.NaN;
  return Number.isFinite(t) ? t : Date.now() + Dmh;
}
function za_(e) {
  return e.expiresAtMs - Date.now() <= vQi;
}
function Ka_(e) {
  return e.expiresAtMs <= Date.now();
}
function rko(e) {
  return !wmh(e);
}
function wmh(e) {
  const t = e.lastIndexOf(".");
  if (t < 0) return !1;
  switch (e.slice(t).toLowerCase()) {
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
function Cmh(e) {
  return Date.now() - e.savedAt > oko;
}
function Ya_(e, t) {
  if (e.byteLength !== t.byteLength) return !1;
  const n = new Uint8Array(e),
    i = new Uint8Array(t);
  for (let r = 0; r < n.length; r++) if (n[r] !== i[r]) return !1;
  return !0;
}
function Tmh(e) {
  const t = e.lastIndexOf(".");
  if (t >= 0) {
    const n = e.slice(t).toLowerCase();
    return Nmh[n] ?? "application/octet-stream";
  }
  return "application/octet-stream";
}
function sko(e, t) {
  return URL.createObjectURL(new Blob([e], {
    type: t
  }));
}
function Xa_(e, t) {
  if (e.length === 1) {
    const a = e[0],
      c = new ArrayBuffer(a.byteLength);
    return new Uint8Array(c).set(a), c;
  }
  let n = 0;
  for (const a of e) n += a.byteLength;
  const i = t > 0 ? Math.max(t, n) : Math.max(Amh, n),
    r = new ArrayBuffer(i),
    s = new Uint8Array(r);
  let o = 0;
  for (const a of e) s.set(a, o), o += a.byteLength;
  return n < i ? r.slice(0, n) : r;
}