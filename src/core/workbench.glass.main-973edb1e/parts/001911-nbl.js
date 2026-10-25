function nbl(t, e) {
  const n = t.trim();
  return n.length > 0 ? n : e;
}
function KDf(t, e, n) {
  try {
    const i = new URL(t);
    if (e.includes(i.protocol)) return t;
  } catch {}
  return n;
}
function Ns0(t, e) {
  return e ? {
    kind: "open",
    label: nbl(t.openCtaLabel, E2n.openCtaLabel),
    url: KDf(t.openUrl, XDf, E2n.openUrl)
  } : {
    kind: "download",
    label: nbl(t.downloadCtaLabel, E2n.downloadCtaLabel),
    url: KDf(t.downloadUrl, QDf, E2n.downloadUrl)
  };
}
function Ls0(t) {
  return nbl(t.title, E2n.title);
}
var YDf,
  lYt,
  XDf,
  QDf,
  E2n,
  vhs = L({
    "grokBotContextualBanner.js"() {
      "use strict";

      E(), YDf = "grok_bot_contextual_banner_v2", lYt = "grok_bot_contextual_banner_copy", XDf = ["grokbot:", "sand:"], QDf = ["http:", "https:"], E2n = {
        title: "Grok Bot can do this for you",
        downloadCtaLabel: "Download",
        downloadUrl: "https://cursor.com/download/bot",
        openCtaLabel: "Open Grok Bot",
        openUrl: "grokbot://"
      };
    }
  });
function ZDf() {
  for (const t of [..._hs]) t();
}
function JDf(t) {
  return _hs.add(t), () => {
    _hs.delete(t);
  };
}
function e3f(t) {
  return t === void 0 ? void 0 : tIt.get(t);
}
function Os0(t, e) {
  tIt.has(t) || (tIt.set(t, {
    ...e,
    dismissed: !1,
    shownLogged: !1
  }), ZDf());
}
function Fs0(t) {
  const e = tIt.get(t);
  return e === void 0 || e.shownLogged ? !1 : (tIt.set(t, {
    ...e,
    shownLogged: !0
  }), !0);
}
function t3f(t) {
  const e = tIt.get(t);
  e === void 0 || e.dismissed || (tIt.set(t, {
    ...e,
    dismissed: !0
  }), ZDf());
}
var tIt,
  _hs,
  bhs = L({
    "grokBotContextualBannerSession.js"() {
      "use strict";

      E(), tIt = new Map(), _hs = new Set();
    }
  });
function GRi(t) {
  return t !== void 0 && sbl.has(t);
}
function n3f(t) {
  return t.gateEnabled && !GRi(t.experimentName);
}
function yhs(t) {
  return t.modelNudgesEnabled || GRi(t.experimentName);
}
function Shs(t) {
  const {
    experimentName: e,
    isAutomaticNudge: n,
    isTargetBlocked: i,
    isTargetDisabled: r,
    isTargetInCatalog: s
  } = t;
  if (i) return "model_blocked";
  if (n && r && !GRi(e)) return "model_disabled";
  if (!s && (e === void 0 || !sbl.has(e))) return "model_not_in_catalog";
}
function nIt(t) {
  return t.data.unifiedMode === "background" ? "background-composer" : "composer";
}
function i3f(t) {
  return t.selectedModels != null ? {
    maxMode: t.maxMode,
    selectedModels: t.selectedModels
  } : {
    maxMode: t.maxMode,
    modelName: t.modelName
  };
}
function khs(t, e) {
  const n = t.selectedModels?.[0],
    i = n?.modelId ?? t.modelName;
  return {
    maxMode: t.maxMode,
    modelId: i,
    parameters: i !== void 0 ? e.resolveModelParametersForSubmission(i, n?.parameters, t.maxMode) : []
  };
}
function Bs0(t, e) {
  const n = khs(t, e);
  if (n.modelId !== void 0) return new mD({
    modelId: n.modelId,
    maxMode: n.maxMode ?? !1,
    parameters: n.parameters.map(i => new F3({
      id: i.id,
      value: i.value
    }))
  });
}
function ibl(t, e, n) {
  const i = khs(t, n),
    r = khs(e, n);
  return i.modelId === r.modelId && i.maxMode === r.maxMode && _lt(i.parameters, r.parameters);
}
function r3f(t) {
  const {
    currentModelConfig: e,
    initialModelConfig: n,
    modelConfigService: i,
    nudgeModelConfig: r
  } = t;
  return ibl(e, n, i) && !ibl(e, r, i);
}
function qRi(t) {
  const {
    composerDataHandle: e,
    modelConfigService: n
  } = t;
  return e.data.modelConfig ?? n.getModelConfig(nIt(e));
}
function Us0(t) {
  const {
      aiSettingsService: e,
      analyticsService: n,
      composerDataHandle: i,
      initialModelConfig: r,
      modelConfigService: s,
      nudgeSubmitResult: o
    } = t,
    a = qRi({
      composerDataHandle: i,
      modelConfigService: s
    }),
    l = o.askModelNudge;
  if (l) return r3f({
    currentModelConfig: a,
    initialModelConfig: r,
    nudgeModelConfig: l.targetModelConfig,
    modelConfigService: s
  }) && i.setData("pendingModelNudge", {
    nudgeId: l.nudgeId,
    targetModel: l.targetModel,
    experimentName: l.experimentName ?? "",
    uiVariant: "popup",
    popupMessage: l.popupMessage ?? Chs,
    acceptLabel: l.acceptLabel ?? Ths,
    previousModel: l.previousModel,
    targetSelectedModel: l.targetModelConfig.selectedModels?.[0]
  }), a;
  if (!r3f({
    currentModelConfig: a,
    initialModelConfig: r,
    nudgeModelConfig: o.modelConfig,
    modelConfigService: s
  })) return a;
  const c = nIt(i),
    u = i3f(o.modelConfig);
  o.appliedModelNudge && (e.enableModel(o.appliedModelNudge.targetModel), n.trackEvent("model_nudge.applied", {
    nudgeId: o.appliedModelNudge.nudgeId,
    previousModel: o.appliedModelNudge.previousModel,
    targetModel: o.appliedModelNudge.targetModel,
    trigger: o.appliedModelNudge.trigger
  })), s.setModelConfigForComposer(i, u, c, {
    updateGlobalConfig: !0
  });
  const d = o.appliedModelNudge;
  return d?.trigger === "auto" && i.setData("pendingModelNudge", {
    nudgeId: d.nudgeId,
    targetModel: d.targetModel,
    experimentName: d.experimentName ?? "",
    uiVariant: "auto_switch_banner",
    bannerMessage: d.bannerMessage ?? whs,
    ...(d.bannerDescription !== void 0 && d.bannerDescription.length > 0 ? {
      bannerDescription: d.bannerDescription
    } : {}),
    previousModel: d.previousModel
  }), o.modelConfig;
}
function js0(t) {
  const {
      agentClientService: e,
      adminSettingsService: n,
      aiSettingsService: i,
      analyticsService: r,
      getComposerDataHandle: s,
      getModelNudgesEnabled: o = () => !0,
      modelConfigService: a,
      onUnexpectedError: l,
      submitTimeoutMs: c = d3f,
      userSettings: u
    } = t,
    d = s(),
    h = $ae(d ? qRi({
      composerDataHandle: d,
      modelConfigService: a
    }) : a.getModelConfig("composer"));
  let p = !1,
    f = !1;
  const g = (async () => {
    try {
      const _ = await $s0({
        modelConfig: h,
        agentClientService: e,
        adminSettingsService: n,
        aiSettingsService: i,
        analyticsService: r,
        getModelNudgesEnabled: o,
        modelConfigService: a,
        userSettings: u
      });
      if (p || f) return;
      const b = s();
      if (!b) return;
      Us0({
        composerDataHandle: b,
        initialModelConfig: h,
        nudgeSubmitResult: _,
        aiSettingsService: i,
        analyticsService: r,
        modelConfigService: a
      });
    } catch (_) {
      l(_);
    }
  })();
  return {
    async getModelConfigForSubmit() {
      try {
        await _0k(g, c, "Timed out waiting for silent new chat model nudge");
      } catch (b) {
        if (b instanceof KXa) f = !0;else throw b;
      }
      const _ = s();
      return _ ? qRi({
        composerDataHandle: _,
        modelConfigService: a
      }) : a.getModelConfig("composer");
    },
    dispose() {
      p = !0;
    }
  };
}
async function $s0(t) {
  const {
      agentClientService: e,
      adminSettingsService: n,
      aiSettingsService: i,
      analyticsService: r,
      getModelNudgesEnabled: s,
      modelConfig: o,
      modelNudgesEnabled: a = !0,
      modelConfigService: l,
      userSettings: c
    } = t,
    u = o.selectedModels?.[0]?.modelId ?? o.modelName;
  if (u === void 0) return {
    modelConfig: o
  };
  if (rYt(u, c)) return {
    modelConfig: o
  };
  try {
    let d,
      h,
      p = [],
      f,
      g,
      _,
      b,
      y,
      S;
    {
      const I = o.selectedModels?.[0],
        A = l.resolveModelParametersForSubmission(u, I?.parameters, o.maxMode),
        M = (await e.getNewChatNudgeParameterizedModelPicker(Yp(), new mD({
          modelId: u,
          maxMode: o.maxMode,
          parameters: A.map(O => new F3({
            id: O.id,
            value: O.value
          }))
        }), {
          modelNudgesEnabled: s?.() ?? a
        })).nudge;
      if (!M || !M.nudgeId || !M.targetModel?.modelId || !M.variant.case) return {
        modelConfig: o
      };
      d = M.nudgeId, h = M.targetModel.modelId, p = M.targetModel.parameters, f = M.experimentName, g = M.variant.case;
      const N = M.variant.value;
      _ = N?.bannerMessage, b = N?.bannerDescription, y = N?.popupMessage, S = N?.acceptLabel;
    }
    if (!d || !h || !g) return {
      modelConfig: o
    };
    if (!yhs({
      modelNudgesEnabled: s?.() ?? a,
      experimentName: f
    })) return r.trackEvent("model_nudge.skipped", {
      nudgeId: d,
      skipReason: "user_opt_out"
    }), {
      modelConfig: o
    };
    const k = g === "bump",
      w = Shs({
        experimentName: f,
        isAutomaticNudge: g !== "ask",
        isTargetBlocked: n.isModelBlocked(h),
        isTargetDisabled: i.isModelDisabled(h),
        isTargetInCatalog: l.getAvailableDefaultModels().some(I => I.name === h)
      });
    if (w) return r.trackEvent("model_nudge.skipped", {
      nudgeId: d,
      skipReason: w
    }), {
      modelConfig: o
    };
    const T = a3f({
      modelConfig: o,
      modelConfigService: l,
      targetModelName: h,
      targetModelParams: p
    });
    return ibl(o, T, l) ? (r.trackEvent("model_nudge.skipped", {
      nudgeId: d,
      skipReason: "already_on_target"
    }), {
      modelConfig: o
    }) : (r.trackEvent("model_nudge.received", {
      nudgeId: d,
      experimentName: f ?? "",
      uiVariant: g,
      targetModel: h
    }), g === "ask" ? {
      modelConfig: o,
      askModelNudge: {
        nudgeId: d,
        previousModel: u,
        targetModel: h,
        experimentName: f,
        popupMessage: y,
        acceptLabel: S,
        targetModelConfig: T
      }
    } : {
      modelConfig: T,
      appliedModelNudge: k ? {
        nudgeId: d,
        previousModel: u,
        targetModel: h,
        trigger: "auto",
        experimentName: f,
        bannerMessage: _,
        ...(b !== void 0 && b.length > 0 ? {
          bannerDescription: b
        } : {})
      } : {
        nudgeId: d,
        previousModel: u,
        targetModel: h,
        trigger: "silent"
      }
    });
  } catch (d) {
    return r.trackEvent("model_nudge.rpc_failed", {
      error: d instanceof Error ? d.message : String(d)
    }), {
      modelConfig: o
    };
  }
}
function s3f(t) {
  const {
      aiSettingsService: e,
      analyticsService: n,
      composerDataHandle: i,
      modelConfigService: r
    } = t,
    s = i.data.pendingModelNudge;
  if (s?.uiVariant !== "popup") return;
  e.enableModel(s.targetModel);
  const o = s.targetSelectedModel;
  r.setModelConfigForComposer(i, o ? {
    selectedModels: [o]
  } : {
    modelName: s.targetModel,
    selectedModels: null
  }, nIt(i), {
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
function o3f(t) {
  const {
      analyticsService: e,
      composerDataHandle: n
    } = t,
    i = n.data.pendingModelNudge;
  i?.uiVariant === "popup" && (n.setData("pendingModelNudge", void 0), e.trackEvent("model_nudge.dismissed", {
    nudgeId: i.nudgeId,
    action: "dismiss"
  }));
}
function a3f(t) {
  const {
      modelConfig: e,
      modelConfigService: n,
      targetModelName: i,
      targetModelParams: r
    } = t,
    s = n.getModelParameterPreferences(i),
    o = new Set(r.map(l => l.id)),
    a = [...(s?.parameters ?? []).filter(l => !o.has(l.id)), ...r.map(l => ({
      id: l.id,
      value: l.value
    }))];
  return {
    ...e,
    selectedModels: [{
      modelId: i,
      parameters: n.resolveModelParametersForSubmission(i, a, e.maxMode)
    }]
  };
}
function rbl(t) {
  const e = khs(t.modelConfig, t.modelConfigService);
  return e.modelId === t.requestedModel.modelId && (e.maxMode ?? !1) === t.requestedModel.maxMode && _lt(e.parameters, t.requestedModel.parameters);
}
function Hs0(t) {
  const {
      adminSettingsService: e,
      aiSettingsService: n,
      analyticsService: i,
      composerDataHandle: r,
      emptyStateDraftHandle: s,
      modelConfigService: o,
      modelNudgesEnabled: a,
      nudge: l,
      userSettings: c
    } = t,
    u = qRi({
      composerDataHandle: r,
      modelConfigService: o
    }),
    d = u.selectedModels?.[0]?.modelId ?? u.modelName;
  i.trackEvent("model_nudge.received", {
    nudgeId: l.nudgeId,
    experimentName: l.experimentName,
    uiVariant: "silentSwitch",
    targetModel: l.targetModel.modelId,
    placement: "mid_conversation"
  });
  const h = S => (i.trackEvent("model_nudge.skipped", {
    nudgeId: l.nudgeId,
    skipReason: S,
    placement: "mid_conversation"
  }), !1);
  if (!yhs({
    modelNudgesEnabled: a,
    experimentName: l.experimentName
  })) return h("user_opt_out");
  if (d === void 0 || !rbl({
    requestedModel: l.sourceModel,
    modelConfig: u,
    modelConfigService: o
  })) return h("source_changed");
  if (rYt(d, c)) return h("source_byok");
  const p = Shs({
    experimentName: l.experimentName,
    isAutomaticNudge: !0,
    isTargetBlocked: e.isModelBlocked(l.targetModel.modelId),
    isTargetDisabled: n.isModelDisabled(l.targetModel.modelId),
    isTargetInCatalog: o.getAvailableDefaultModels().some(S => S.name === l.targetModel.modelId)
  });
  if (p !== void 0) return h(p);
  const f = nIt(r),
    g = rbl({
      requestedModel: l.sourceModel,
      modelConfig: o.getModelConfig(f),
      modelConfigService: o
    }),
    _ = s !== void 0 && rbl({
      requestedModel: l.sourceModel,
      modelConfig: qRi({
        composerDataHandle: s,
        modelConfigService: o
      }),
      modelConfigService: o
    }),
    b = a3f({
      modelConfig: u,
      modelConfigService: o,
      targetModelName: l.targetModel.modelId,
      targetModelParams: l.targetModel.parameters
    }),
    y = i3f(b);
  return n.enableModel(l.targetModel.modelId), o.setModelConfigForComposer(r, y, f, {
    updateGlobalConfig: g
  }), s !== void 0 && _ && o.setModelConfigForComposer(s, y, nIt(s)), i.trackEvent("model_nudge.applied", {
    nudgeId: l.nudgeId,
    previousModel: d,
    targetModel: l.targetModel.modelId,
    trigger: "silent",
    placement: "mid_conversation"
  }), !0;
}
var l3f,
  c3f,
  u3f,
  sbl,
  d3f,
  whs,
  Chs,
  Ths,
  $4e = L({
    "modelNudgeUtils.js"() {
      "use strict";

      E(), Ef(), zo(), pZ(), Vg(), cMe(), B4e(), l3f = "team_admin_model_reset_nudges", c3f = "team_admin_smart_auto_nudge", u3f = "team_admin_latest_cursor_model_impose", sbl = new Set([l3f, c3f, u3f]), d3f = 1500, whs = "Switched to Auto, which provides significantly higher usage limits.", Chs = "Auto has significantly higher usage limits", Ths = "Switch to Auto";
    }
  });
function OQA(t) {
  return t;
}
function FQA(t) {
  return t;
}
var cYt,
  h3f,
  I2n = L({
    "pendingApprovalRegistry.js"() {
      "use strict";

      E(), Ve(), kt(), Un(), qt(), cYt = Qn("pendingApprovalRegistry"), h3f = class extends at {
        constructor() {
          super(), this._pendingWaiters = new Map(), this._createdBubbles = new Map(), this._createdBubbleOwners = new Map(), this._onBubbleCreated = this._register(new Ze()), this.onBubbleCreated = this._onBubbleCreated.event;
        }
        hasCreatedBubble(t) {
          return this._createdBubbleOwners.get(t.toolCallId)?.has(t.composerId) === !0;
        }
        async waitForBubbleCreation(t, e, n = 5e3) {
          const i = t,
            r = e;
          if (!this._createdBubbleOwners.has(r)) return new Promise((s, o) => {
            const a = setTimeout(() => {
                this.removeWaiter(i, r, l), o(new Error(`Timeout waiting for bubble creation: composerId=${t}, toolCallId=${e}`));
              }, n),
              l = {
                resolve: () => {
                  clearTimeout(a), s();
                },
                reject: c => {
                  clearTimeout(a), o(c);
                },
                timeoutId: a
              };
            this.addWaiter(i, r, l);
          });
        }
        signalBubbleCreated(t, e) {
          const n = t,
            i = e;
          let r = this._createdBubbles.get(n);
          r || (r = new Set(), this._createdBubbles.set(n, r)), r.add(i);
          let s = this._createdBubbleOwners.get(i);
          s || (s = new Set(), this._createdBubbleOwners.set(i, s)), s.add(n);
          for (const [o, a] of this._pendingWaiters) {
            const l = a.get(i);
            if (l) {
              for (const c of l) c.resolve();
              a.delete(i), a.size === 0 && this._pendingWaiters.delete(o);
            }
          }
          this._onBubbleCreated.fire({
            composerId: t,
            toolCallId: e
          });
        }
        cleanupComposer(t) {
          const e = t,
            n = this._pendingWaiters.get(e);
          if (n) {
            for (const [r, s] of n) for (const o of s) clearTimeout(o.timeoutId), o.reject(new Error("Composer disposed"));
            this._pendingWaiters.delete(e);
          }
          const i = this._createdBubbles.get(e);
          if (i) {
            for (const r of i) {
              const s = this._createdBubbleOwners.get(r);
              s && (s.delete(e), s.size === 0 && this._createdBubbleOwners.delete(r));
            }
            this._createdBubbles.delete(e);
          }
        }
        addWaiter(t, e, n) {
          let i = this._pendingWaiters.get(t);
          i || (i = new Map(), this._pendingWaiters.set(t, i));
          let r = i.get(e);
          r || (r = new Set(), i.set(e, r)), r.add(n);
        }
        removeWaiter(t, e, n) {
          const i = this._pendingWaiters.get(t);
          if (i) {
            const r = i.get(e);
            r && (r.delete(n), r.size === 0 && i.delete(e)), i.size === 0 && this._pendingWaiters.delete(t);
          }
        }
        dispose() {
          for (const [t, e] of this._pendingWaiters) this.cleanupComposer(t);
          this._createdBubbles.clear(), this._createdBubbleOwners.clear(), super.dispose();
        }
      }, Cn(cYt, h3f, 1);
    }
  });
function Ws0(t) {
  const e = Math.max(0, Math.round(t / 1e3)),
    n = Math.floor(e / 60),
    i = e % 60;
  return n > 0 ? `${n}m${i}s` : `${i}s`;
}
function p3f(t, e) {
  const n = Math.max(0, Math.floor(e));
  if (n === 0) return "";
  t.length > abl && (t = t.slice(-abl));
  let i = 0;
  for (let r = t.length - 1; r >= 0; r--) if (t[r] === `
` && ++i >= n) return t.slice(r + 1);
  return t;
}