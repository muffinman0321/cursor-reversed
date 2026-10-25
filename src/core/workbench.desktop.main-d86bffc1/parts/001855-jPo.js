function jPo(e, t) {
  const n = e.trim();
  return n.length > 0 ? n : t;
}
function S5h(e, t, n) {
  try {
    const i = new URL(e);
    if (t.includes(i.protocol)) return e;
  } catch {}
  return n;
}
function mL_(e, t) {
  return t ? {
    kind: "open",
    label: jPo(e.openCtaLabel, TKt.openCtaLabel),
    url: S5h(e.openUrl, C5h, TKt.openUrl)
  } : {
    kind: "download",
    label: jPo(e.downloadCtaLabel, TKt.downloadCtaLabel),
    url: S5h(e.downloadUrl, T5h, TKt.downloadUrl)
  };
}
function gL_(e) {
  return jPo(e.title, TKt.title);
}
var k5h,
  w5h,
  C5h,
  T5h,
  TKt,
  VPo = W({
    "grokBotContextualBanner.js"() {
      "use strict";

      I(), k5h = "grok_bot_contextual_banner_v2", w5h = "grok_bot_contextual_banner_copy", C5h = ["grokbot:", "sand:"], T5h = ["http:", "https:"], TKt = {
        title: "Grok Bot can do this for you",
        downloadCtaLabel: "Download",
        downloadUrl: "https://cursor.com/download/bot",
        openCtaLabel: "Open Grok Bot",
        openUrl: "grokbot://"
      };
    }
  });
function E5h() {
  for (const e of [...krr]) e();
}
function fL_(e) {
  return krr.add(e), () => {
    krr.delete(e);
  };
}
function vL_(e) {
  return e === void 0 ? void 0 : Vit.get(e);
}
function _L_(e, t) {
  Vit.has(e) || (Vit.set(e, {
    ...t,
    dismissed: !1,
    shownLogged: !1
  }), E5h());
}
function bL_(e) {
  const t = Vit.get(e);
  return t === void 0 || t.shownLogged ? !1 : (Vit.set(e, {
    ...t,
    shownLogged: !0
  }), !0);
}
function I5h(e) {
  const t = Vit.get(e);
  t === void 0 || t.dismissed || (Vit.set(e, {
    ...t,
    dismissed: !0
  }), E5h());
}
var Vit,
  krr,
  qPo = W({
    "grokBotContextualBannerSession.js"() {
      "use strict";

      I(), Vit = new Map(), krr = new Set();
    }
  });
function wrr(e) {
  return e !== void 0 && XPo.has(e);
}
function x5h(e) {
  return e.gateEnabled && !wrr(e.experimentName);
}
function zPo(e) {
  return e.modelNudgesEnabled || wrr(e.experimentName);
}
function KPo(e) {
  const {
    experimentName: t,
    isAutomaticNudge: n,
    isTargetBlocked: i,
    isTargetDisabled: r,
    isTargetInCatalog: s
  } = e;
  if (i) return "model_blocked";
  if (n && r && !wrr(t)) return "model_disabled";
  if (!s && (t === void 0 || !XPo.has(t))) return "model_not_in_catalog";
}
function Q6n(e) {
  return e.data.unifiedMode === "background" ? "background-composer" : "composer";
}
function yL_(e) {
  return e.selectedModels != null ? {
    maxMode: e.maxMode,
    selectedModels: e.selectedModels
  } : {
    maxMode: e.maxMode,
    modelName: e.modelName
  };
}
function A5h(e, t) {
  const n = e.selectedModels?.[0],
    i = n?.modelId ?? e.modelName;
  return {
    maxMode: e.maxMode,
    modelId: i,
    parameters: i !== void 0 ? t.resolveModelParametersForSubmission(i, n?.parameters, e.maxMode) : []
  };
}
function SL_(e, t) {
  const n = A5h(e, t);
  if (n.modelId !== void 0) return new LM({
    modelId: n.modelId,
    maxMode: n.maxMode ?? !1,
    parameters: n.parameters.map(i => new NM({
      id: i.id,
      value: i.value
    }))
  });
}
function R5h(e) {
  const {
    composerDataHandle: t,
    modelConfigService: n
  } = e;
  return t.data.modelConfig ?? n.getModelConfig(Q6n(t));
}
function kL_(e) {
  const {
      aiSettingsService: t,
      analyticsService: n,
      composerDataHandle: i,
      modelConfigService: r
    } = e,
    s = i.data.pendingModelNudge;
  if (s?.uiVariant !== "popup") return;
  t.enableModel(s.targetModel);
  const o = s.targetSelectedModel;
  r.setModelConfigForComposer(i, o ? {
    selectedModels: [o]
  } : {
    modelName: s.targetModel,
    selectedModels: null
  }, Q6n(i), {
    updateGlobalConfig: !0
  }), i.setData("pendingModelNudge", void 0), n.trackEvent("model_nudge.applied", {
    nudgeId: s.nudgeId,
    previousModel: s.previousModel,
    targetModel: s.targetModel,
    trigger: "user_accept"
  }), n.trackEvent("model_nudge.dismissed", {
    nudgeId: s.nudgeId,
    action: "accept"
  });
}
function wL_(e) {
  const {
      analyticsService: t,
      composerDataHandle: n
    } = e,
    i = n.data.pendingModelNudge;
  i?.uiVariant === "popup" && (n.setData("pendingModelNudge", void 0), t.trackEvent("model_nudge.dismissed", {
    nudgeId: i.nudgeId,
    action: "dismiss"
  }));
}
function CL_(e) {
  const {
      modelConfig: t,
      modelConfigService: n,
      targetModelName: i,
      targetModelParams: r
    } = e,
    s = n.getModelParameterPreferences(i),
    o = new Set(r.map(c => c.id)),
    a = [...(s?.parameters ?? []).filter(c => !o.has(c.id)), ...r.map(c => ({
      id: c.id,
      value: c.value
    }))];
  return {
    ...t,
    selectedModels: [{
      modelId: i,
      parameters: n.resolveModelParametersForSubmission(i, a, t.maxMode)
    }]
  };
}
function YPo(e) {
  const t = A5h(e.modelConfig, e.modelConfigService);
  return t.modelId === e.requestedModel.modelId && (t.maxMode ?? !1) === e.requestedModel.maxMode && Hit(t.parameters, e.requestedModel.parameters);
}
function TL_(e) {
  const {
      adminSettingsService: t,
      aiSettingsService: n,
      analyticsService: i,
      composerDataHandle: r,
      emptyStateDraftHandle: s,
      modelConfigService: o,
      modelNudgesEnabled: a,
      nudge: c,
      userSettings: l
    } = e,
    u = R5h({
      composerDataHandle: r,
      modelConfigService: o
    }),
    h = u.selectedModels?.[0]?.modelId ?? u.modelName;
  i.trackEvent("model_nudge.received", {
    nudgeId: c.nudgeId,
    experimentName: c.experimentName,
    uiVariant: "silentSwitch",
    targetModel: c.targetModel.modelId,
    placement: "mid_conversation"
  });
  const p = E => (i.trackEvent("model_nudge.skipped", {
    nudgeId: c.nudgeId,
    skipReason: E,
    placement: "mid_conversation"
  }), !1);
  if (!zPo({
    modelNudgesEnabled: a,
    experimentName: c.experimentName
  })) return p("user_opt_out");
  if (h === void 0 || !YPo({
    requestedModel: c.sourceModel,
    modelConfig: u,
    modelConfigService: o
  })) return p("source_changed");
  if (SKt(h, l)) return p("source_byok");
  const g = KPo({
    experimentName: c.experimentName,
    isAutomaticNudge: !0,
    isTargetBlocked: t.isModelBlocked(c.targetModel.modelId),
    isTargetDisabled: n.isModelDisabled(c.targetModel.modelId),
    isTargetInCatalog: o.getAvailableDefaultModels().some(E => E.name === c.targetModel.modelId)
  });
  if (g !== void 0) return p(g);
  const f = Q6n(r),
    v = YPo({
      requestedModel: c.sourceModel,
      modelConfig: o.getModelConfig(f),
      modelConfigService: o
    }),
    b = s !== void 0 && YPo({
      requestedModel: c.sourceModel,
      modelConfig: R5h({
        composerDataHandle: s,
        modelConfigService: o
      }),
      modelConfigService: o
    }),
    y = CL_({
      modelConfig: u,
      modelConfigService: o,
      targetModelName: c.targetModel.modelId,
      targetModelParams: c.targetModel.parameters
    }),
    w = yL_(y);
  return n.enableModel(c.targetModel.modelId), o.setModelConfigForComposer(r, w, f, {
    updateGlobalConfig: v
  }), s !== void 0 && b && o.setModelConfigForComposer(s, w, Q6n(s)), i.trackEvent("model_nudge.applied", {
    nudgeId: c.nudgeId,
    previousModel: h,
    targetModel: c.targetModel.modelId,
    trigger: "silent",
    placement: "mid_conversation"
  }), !0;
}
var M5h,
  D5h,
  P5h,
  XPo,
  L5h,
  N5h,
  O5h,
  qit = W({
    "modelNudgeUtils.js"() {
      "use strict";

      I(), Np(), Il(), Dq(), If(), mye(), Wit(), M5h = "team_admin_model_reset_nudges", D5h = "team_admin_smart_auto_nudge", P5h = "team_admin_latest_cursor_model_impose", XPo = new Set([M5h, D5h, P5h]), L5h = "Switched to Auto, which provides significantly higher usage limits.", N5h = "Auto has significantly higher usage limits", O5h = "Switch to Auto";
    }
  });
function BuC(e) {
  return e;
}
function UuC(e) {
  return e;
}
var mTt,
  F5h,
  EKt = W({
    "pendingApprovalRegistry.js"() {
      "use strict";

      I(), we(), nt(), Mn(), Ct(), mTt = vn("pendingApprovalRegistry"), F5h = class extends Ee {
        constructor() {
          super(), this._pendingWaiters = new Map(), this._createdBubbles = new Map(), this._createdBubbleOwners = new Map(), this._onBubbleCreated = this._register(new be()), this.onBubbleCreated = this._onBubbleCreated.event;
        }
        hasCreatedBubble(e) {
          return this._createdBubbleOwners.get(e.toolCallId)?.has(e.composerId) === !0;
        }
        async waitForBubbleCreation(e, t, n = 5e3) {
          const i = e,
            r = t;
          if (!this._createdBubbleOwners.has(r)) return new Promise((s, o) => {
            const a = setTimeout(() => {
                this.removeWaiter(i, r, c), o(new Error(`Timeout waiting for bubble creation: composerId=${e}, toolCallId=${t}`));
              }, n),
              c = {
                resolve: () => {
                  clearTimeout(a), s();
                },
                reject: l => {
                  clearTimeout(a), o(l);
                },
                timeoutId: a
              };
            this.addWaiter(i, r, c);
          });
        }
        signalBubbleCreated(e, t) {
          const n = e,
            i = t;
          let r = this._createdBubbles.get(n);
          r || (r = new Set(), this._createdBubbles.set(n, r)), r.add(i);
          let s = this._createdBubbleOwners.get(i);
          s || (s = new Set(), this._createdBubbleOwners.set(i, s)), s.add(n);
          for (const [o, a] of this._pendingWaiters) {
            const c = a.get(i);
            if (c) {
              for (const l of c) l.resolve();
              a.delete(i), a.size === 0 && this._pendingWaiters.delete(o);
            }
          }
          this._onBubbleCreated.fire({
            composerId: e,
            toolCallId: t
          });
        }
        cleanupComposer(e) {
          const t = e,
            n = this._pendingWaiters.get(t);
          if (n) {
            for (const [r, s] of n) for (const o of s) clearTimeout(o.timeoutId), o.reject(new Error("Composer disposed"));
            this._pendingWaiters.delete(t);
          }
          const i = this._createdBubbles.get(t);
          if (i) {
            for (const r of i) {
              const s = this._createdBubbleOwners.get(r);
              s && (s.delete(t), s.size === 0 && this._createdBubbleOwners.delete(r));
            }
            this._createdBubbles.delete(t);
          }
        }
        addWaiter(e, t, n) {
          let i = this._pendingWaiters.get(e);
          i || (i = new Map(), this._pendingWaiters.set(e, i));
          let r = i.get(t);
          r || (r = new Set(), i.set(t, r)), r.add(n);
        }
        removeWaiter(e, t, n) {
          const i = this._pendingWaiters.get(e);
          if (i) {
            const r = i.get(t);
            r && (r.delete(n), r.size === 0 && i.delete(t)), i.size === 0 && this._pendingWaiters.delete(e);
          }
        }
        dispose() {
          for (const [e, t] of this._pendingWaiters) this.cleanupComposer(e);
          this._createdBubbles.clear(), this._createdBubbleOwners.clear(), super.dispose();
        }
      }, un(mTt, F5h, 1);
    }
  });
function EL_(e) {
  const t = Math.max(0, Math.round(e / 1e3)),
    n = Math.floor(t / 60),
    i = t % 60;
  return n > 0 ? `${n}m${i}s` : `${i}s`;
}
function B5h(e, t) {
  const n = Math.max(0, Math.floor(t));
  if (n === 0) return "";
  e.length > QPo && (e = e.slice(-QPo));
  let i = 0;
  for (let r = e.length - 1; r >= 0; r--) if (e[r] === `
` && ++i >= n) return e.slice(r + 1);
  return e;
}