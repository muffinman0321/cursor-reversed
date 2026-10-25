function CYv({
  agentReference: t,
  modelConfigService: e,
  refreshKey: n,
  isPickerOpen: i = !1
}) {
  const r = JBe(),
    s = _l("model_picker_max_badge"),
    o = yb("model_picker_hover_options", i),
    a = Qe(Om),
    l = e ?? a,
    c = Qe(ia),
    u = Qe(ts),
    d = Qe(v$),
    h = Qe(eb),
    p = Qe(Vu),
    f = Irc(p),
    g = Qe(BC),
    _ = qO(p, "initialModelAppliedConfig"),
    b = qO(p, "applicationOpenModelAppliedConfig"),
    y = wYv(u.isAuthenticated()),
    [S, k] = QOs(y.current),
    w = zl(u, An => An.reactiveMembershipType()),
    [T, I] = QOs(!1),
    [A, P] = QOs({
      locked: !1
    }),
    M = qO(p, "initialModelNeedsGlassDraftSync") ?? !1,
    N = qO(p, "applicationOpenModelNeedsGlassDraftSync") ?? !1,
    O = t.composerDataHandle,
    U = t.header.source,
    j = t.header.targetEnvironment,
    $ = zu(t.header.environment),
    H = mre(An => HhC(An, l), [l]),
    W = O2(c, H),
    z = W.hasTokenBasedPricing === !0,
    K = zl(c, An => ({
      useOpenAIKey: An.applicationUserPersistentStorage.useOpenAIKey ?? !1
    })),
    G = zl(d, An => {
      const zn = An.status();
      return {
        alertLabel: maf(zn),
        status: zn,
        hasLimitHitState: zn !== null && (Sss(zn.stage) || zn.isInSlowPool === !0),
        shouldForceDefaultModel: uaf(zn)
      };
    }),
    Y = zl(c, An => {
      const zn = An.applicationUserPersistentStorage.aiSettings;
      return [GBe(zn.modelConfig.composer), GBe(zn.modelConfig["background-composer"]), (zn.modelOverrideEnabled ?? []).join(","), (zn.modelOverrideDisabled ?? []).join(",")].join(`
`);
    }),
    Q = zl(O, An => {
      const zn = An.data.modelConfig;
      return {
        reactiveKey: [GBe(zn), An.data.unifiedMode ?? "", An.data.pendingBackgroundAgent === !0 ? "1" : "0"].join(`
`),
        experimentalModelOptOut: zn?.useExperimentalModelOptOut === !0,
        unifiedMode: An.data.unifiedMode,
        pendingBackgroundAgent: An.data.pendingBackgroundAgent === !0,
        hasConversationStarted: hOi(An.data)
      };
    });
  XDe(() => {
    let An;
    const zn = kn => {
      const Di = kn !== y.current;
      y.current = kn, k(kn), Di && (P({
        locked: !1
      }), I(kn), An && (clearTimeout(An), An = void 0), kn && (An = setTimeout(() => {
        I(!1);
      }, TYv)));
    };
    return u.addLoginChangedListener(zn), () => {
      u.removeLoginChangedListener(zn), An && clearTimeout(An);
    };
  }, [u]), T && w !== Ur.FREE && I(!1);
  const X = mre(() => {
      u.pay("pro");
    }, [u]),
    ee = S && !T && w === Ur.FREE && !K.useOpenAIKey;
  !ee && A.locked && P({
    locked: !1
  });
  const te = ee ? A.locked ? A.state : "checking" : "idle";
  XDe(() => {
    if (!ee) return;
    let An = !1;
    return u.refreshMembership().then(() => {
      An || P({
        locked: !0,
        state: YNg({
          membershipType: u.membershipType(),
          hasResolvedTeamMembership: u.hasResolvedTeamMembership(),
          teamId: u.getTeamId()
        }) ? "confirmed-free" : "allow-full"
      });
    }).catch(() => {
      An || P({
        locked: !0,
        state: "allow-full"
      });
    }), () => {
      An = !0;
    };
  }, [u, ee]);
  const ie = ee && te === "confirmed-free",
    re = dJt("free_user_composer_grok_picker_2026_07", "group"),
    se = mre(() => u.getCurrentAuthId(), [u]),
    oe = Lp(u.onDidChangeAccessToken, se),
    le = ADe(oe ?? "", ee),
    ce = XNg({
      group: re,
      isConfirmedFreeUser: ie,
      isStatsigIdentityReady: le
    }),
    ae = ie && !ce,
    ue = S && w === Ur.EXPRESS || ce,
    pe = zl(l, An => An.isPrivateInferenceMode()),
    me = Rl.localMode || pe,
    {
      isEffortFirstActive: fe,
      presentation: be
    } = q5i({
      isRestrictedModelPicker: ue
    }),
    ge = QNg({
      isAuthSettling: T,
      isPotentiallyFreeUserModelPickerLocked: ee,
      isFreeUserMembershipConfirmedToAllowFullPicker: te === "allow-full",
      isRestrictedModelPicker: ue
    }),
    _e = w === Ur.ENTERPRISE,
    Ee = G.status?.isDevOverride === !0,
    ye = dJt(Mpe, "group"),
    Te = _l("limit_hit_ui_kill_switch"),
    Ce = rq(() => iaf({
      group: ye,
      killSwitch: Te,
      isEnterprise: _e,
      isDevOverride: Ee
    }), [_e, Ee, ye, Te]),
    De = rq(() => {
      if (Ce) return G.alertLabel;
    }, [Ce, G.alertLabel]),
    Re = rq(() => Ce && G.shouldForceDefaultModel, [Ce, G.shouldForceDefaultModel]),
    Me = rq(() => De === void 0 && !Re ? void 0 : G.status ?? void 0, [Re, De, G.status]),
    we = rq(() => Bdt(Q, U, $, j), [$, U, j, Q.pendingBackgroundAgent, Q.unifiedMode]),
    $e = mre(() => {
      const An = O.data.modelConfig,
        zn = An !== void 0 && lN(t.header.id) && ghc(O.data) && YUv(O, l),
        Di = Bdt(O.data, U, $, j) ? "background-composer" : "composer",
        on = l.getModelConfig(Di);
      return An && !zn ? l.fixupModelConfigForCurrentFlag(An) : on;
    }, [t.header.id, U, j, $, O, Q.reactiveKey, Y, l, W.privateInferenceCatalog]);
  XDe(() => {
    lN(t.header.id) && UB(O) !== void 0 && ghc(O.data) && oJw(O, l, Bdt(O.data, U, $, j) ? "background-composer" : "composer");
  }, [$, j, U, t.header.id, O, Q.reactiveKey, Y, l, W.privateInferenceCatalog]), XDe(() => {
    if (UB(O) === void 0 || !O.data.modelConfig || lN(t.header.id) && ghc(O.data)) return;
    let zn = !1;
    return queueMicrotask(() => {
      zn || UB(O) === void 0 || Ilc(O, l, {
        effectiveSurface: Bdt(O.data, U, $, j) ? "background-composer" : void 0
      });
    }), () => {
      zn = !0;
    };
  }, [$, j, U, t.header.id, O, Q.reactiveKey, Y, l]);
  const Le = hdv(t, g),
    qe = mre(An => {
      const zn = Bdt(O.data, U, $, j) ? "background-composer" : void 0;
      l.setModelConfigForComposer(O, An, zn, {
        updateGlobalConfig: !0
      }), Le();
    }, [$, j, U, O, l, Le]),
    Ue = mre(An => {
      qe(An), lN(t.header.id) && KUv(O);
    }, [t.header.id, O, qe]),
    Pe = mre(() => {
      const An = Bdt(O.data, U, $, j) ? "background-composer" : "composer",
        zn = l.cycleHotkeyParameter(An, O) !== void 0;
      return zn && (lN(t.header.id) && KUv(O), Le()), zn;
    }, [$, j, U, t.header.id, O, l, Le]);
  XDe(() => {
    if (UB(O) === void 0) return;
    const An = O.data.modelConfig;
    if (!M || _ == null) return;
    if (!vlt(An)) {
      gg(p, "initialModelNeedsGlassDraftSync", !1);
      return;
    }
    const zn = Bdt(O.data, U, $, j) ? "background-composer" : "composer";
    l.setModelConfigForComposer(O, _, zn, {
      updateGlobalConfig: !1
    }), gg(p, "initialModelNeedsGlassDraftSync", !1);
  }, [$, j, U, _, O, Q.reactiveKey, l, M, p]), XDe(() => {
    if (UB(O) === void 0) return;
    const An = O.data.modelConfig;
    if (!N || b == null || !lN(t.header.id)) return;
    if (!vlt(An)) {
      gg(p, "applicationOpenModelNeedsGlassDraftSync", !1);
      return;
    }
    const zn = Bdt(O.data, U, $, j) ? "background-composer" : "composer";
    l.setModelConfigForComposer(O, b, zn, {
      updateGlobalConfig: !1
    }), gg(p, "applicationOpenModelNeedsGlassDraftSync", !1);
  }, [$, j, U, t.header.id, b, O, Q.reactiveKey, l, N, p]), XDe(() => {
    const An = UB(O)?.modelConfig?.selectedModels;
    !An || An.length <= 1 || qe({
      selectedModels: An.slice(0, 1)
    });
  }, [O, $e, n, qe]);
  const {
      models: Oe,
      displayConfiguration: Je
    } = rq(() => {
      const An = l.getAvailableDefaultModels(),
        zn = l.getModelPickerDisplayConfiguration(),
        kn = Rl.localMode ? {
          ...zn,
          routedModelViewConfig: {
            ...zn.routedModelViewConfig,
            hideRoutedModelView: !0
          }
        } : zn,
        Di = c.applicationUserPersistentStorage.aiSettings,
        on = Di.modelOverrideEnabled ?? [],
        Xt = Di.modelOverrideDisabled ?? [];
      return {
        models: $3n(An, on, Xt, me),
        displayConfiguration: kn
      };
    }, [me, l, c, W]),
    it = rq(() => oLg(Oe, Je), [Je, Oe]),
    rt = sLg(Oe, Je);
  LKe("free_user_composer_grok_picker_2026_07", "group", ie && le, oe ?? void 0);
  const Ke = i && it && ge && !fe,
    nt = ADe(oe ?? "", Ke),
    ze = Bzl("model_picker_experiments", "promote_first_party_variant"),
    ct = ge && it && lLg(ze) && !fe,
    ht = zl(c, An => ({
      hasAutoSpillover: An.applicationUserPersistentStorage.hasAutoSpillover,
      hasTieredSelfServeTeamSpillover: An.applicationUserPersistentStorage.hasTieredSelfServeTeamSpillover,
      storageMembershipType: An.applicationUserPersistentStorage.membershipType
    })),
    xe = cLg({
      hasAutoSpillover: ht.hasAutoSpillover,
      hasTieredSelfServeTeamSpillover: ht.hasTieredSelfServeTeamSpillover,
      membershipType: ht.storageMembershipType ?? w
    }),
    lt = fe && !ue && rt && ge,
    He = ct && mLi(ze),
    Ne = Qe(RV);
  XDe(() => {
    if (!(!He && !lt || !xe)) return Ne.addConsumer(), Ne.refetch(!1), () => {
      Ne.removeConsumer();
    };
  }, [Ne, lt, He, xe, oe, w]);
  const tt = zl(Ne, An => {
      const zn = An.planUsage();
      return {
        firstPartyPercentUsed: zn?.autoPercentUsed,
        thirdPartyPercentUsed: zn?.apiPercentUsed
      };
    }),
    ot = B6l(tt),
    gt = i && He && xe && ot,
    pt = ADe(oe ?? "", gt),
    mt = Qe(Pr),
    bt = wYv(new Map()),
    [It, Et] = QOs("control");
  XDe(() => {
    if (!oe) {
      Et("control");
      return;
    }
    const An = bt.current.get(oe);
    if (An !== void 0) {
      Et(An);
      return;
    }
    if (!gt || !pt) {
      Et("control");
      return;
    }
    const zn = mt.getExperimentParam(j6l, "group", {
      disableExposureLog: !1
    });
    bt.current.set(oe, zn), Et(zn);
  }, [oe, mt, gt, pt]);
  const Tt = gt && aLg(It);
  Juw("model_picker_experiments", "promote_first_party_variant", Ke && nt, oe ?? void 0);
  const Gt = rq(() => mLi(ze) ? Tt ? hLg(tt) : p0s : ze === "pinned_selection" ? $6l : H6l, [ze, Tt, tt]),
    jt = rq(() => xe ? pLg(tt) : gLi, [xe, tt]),
    Ft = rq(() => BNg(Oe, lt ? jt : ct ? Gt : void 0), [jt, lt, Oe, Gt, ct]),
    Wt = rq(() => ct ? {
      ...Je,
      routedModelViewConfig: {
        ...Je.routedModelViewConfig,
        hideRoutedModelView: !0
      }
    } : Je, [Je, ct]),
    nn = rq(() => {
      const An = $e(),
        zn = An.maxMode,
        kn = (on, Xt) => {
          if (Xt.length === 0) return l.resolveModelParametersForSubmission(on, Xt, zn);
          const vn = Oe.find(Hn => Hn.name === on);
          return vn ? _we(vn, Xt, zn) : Xt;
        };
      if (An.selectedModels && An.selectedModels.length > 0) {
        const Xt = jQt(An.selectedModels)[0];
        if (!Xt) return [];
        if (me && Xt.modelId === "default") return [];
        const vn = l.resolveModelNameToCatalog(Xt.modelId);
        return [{
          ...Xt,
          modelId: vn,
          count: 1,
          parameters: kn(vn, Xt.parameters)
        }];
      }
      const Di = jhC(An.modelName);
      if (Di) {
        const on = l.resolveModelNameToCatalog(Di);
        return [{
          modelId: on,
          count: 1,
          parameters: kn(on, [])
        }];
      }
      return [];
    }, [$e, me, l, Oe, n]);
  XDe(() => {
    if (!ue) return;
    const An = VNg(Oe, nn.map(Xt => Xt.modelId));
    if (An === void 0) return;
    const zn = $e(),
      kn = KNg({
        selection: An,
        currentModelConfig: zn
      }),
      Di = ce && zn.maxMode === !0,
      on = ce ? ZNg({
        selection: An,
        shouldApplySelection: kn,
        shouldDisableStaleMaxMode: Di,
        shouldLockMaxMode: we
      }) : kn ? u0s(An) : void 0;
    on !== void 0 && qe(on);
  }, [$e, nn, ce, ue, Oe, qe]);
  const tn = rq(() => {
      const An = $e();
      return Oe.find(kn => kn.name === "default") ? An.modelName === "default" || An.selectedModels?.[0]?.modelId === "default" : !1;
    }, [$e, Oe]),
    gn = rq(() => ce ? !1 : $e().maxMode, [$e, ce, n]),
    Tn = rq(() => !ue && !z && s && gn, [z, gn, ue, s]),
    In = mre((An, zn) => {
      const kn = An[0],
        Di = {
          selectedModels: kn ? $Qt([{
            ...kn,
            count: 1
          }]) : []
        };
      ce && !we ? Di.maxMode = !1 : we || (Di.maxMode = zn), Ue(Di);
    }, [ce, we, Ue]),
    en = mre(An => {
      if (An && (me || ue)) return;
      const zn = $e(),
        kn = zn.modelName === "default" || zn.selectedModels?.[0]?.modelId === "default";
      if (An) {
        kn || Ue({
          selectedModels: [{
            modelId: "default",
            parameters: []
          }]
        });
        return;
      }
      if (kn) {
        const Di = Oe.find(on => on.name !== "default");
        Di && Ue({
          selectedModels: [{
            modelId: Di.name,
            parameters: []
          }]
        });
      }
    }, [$e, me, ue, Oe, Ue]),
    wn = LKe("free_user_locked_model_2026_05", "variant", ae && le, oe ?? void 0),
    fn = rq(() => D6l(wn), [wn]),
    xn = rq(() => {
      if (ae) return {
        displayName: fn.displayName
      };
    }, [fn.displayName, ae]),
    di = qO(p, "seenNewModelBadgeModelNames"),
    Vn = rq(() => RhC(Oe), [Oe]),
    Ti = mre(() => {
      const An = MhC(Lh(p, "seenNewModelBadgeModelNames"), Vn);
      An !== void 0 && gg(p, "seenNewModelBadgeModelNames", An);
    }, [Vn, p]);
  XDe(() => {
    if (!ae) return;
    const An = $e(),
      zn = An.selectedModels?.[0]?.modelId ?? An.modelName,
      kn = An.selectedModels?.[0]?.parameters ?? [],
      Di = zn === fn.modelId,
      on = fn.parameters.every(vn => kn.some(Hn => Hn.id === vn.id && Hn.value === vn.value)),
      Xt = (An.maxMode ?? !1) === fn.maxMode;
    Di && on && Xt || qe({
      modelName: fn.legacyModelName,
      maxMode: fn.maxMode,
      selectedModels: [{
        modelId: fn.modelId,
        parameters: fn.parameters.map(vn => ({
          id: vn.id,
          value: vn.value
        }))
      }]
    });
  }, [ae, fn, $e, qe]), XDe(() => {
    if (me || ue || !Ce || !Re) return;
    const An = $e(),
      zn = An.selectedModels?.[0]?.modelId,
      kn = zn === void 0 || zn === "default";
    An.modelName === "default" && kn || qe({
      modelName: "default",
      selectedModels: [{
        modelId: "default",
        parameters: []
      }]
    });
  }, [$e, me, ue, Ce, Re, qe]);
  const hi = mre(An => {
      ue || we || Ue({
        maxMode: An
      });
    }, [ue, we, Ue]),
    Ai = mre((An, zn) => {
      l.setModelParameterPreferences(An, zn);
    }, [l]),
    Ci = zl(c, An => {
      const zn = An.applicationUserPersistentStorage.aiSettings.modelParameterPreferences;
      return zn ? Object.entries(zn).map(([kn, Di]) => {
        const on = (Di?.parameters ?? []).map(Xt => `${Xt.id}:${Xt.value}`).sort().join(",");
        return `${kn}=${on}@${Di?.updatedAt ?? ""}`;
      }).sort().join("|") : "";
    }),
    un = rq(() => {
      const An = l.getAllModelParameterPreferences(),
        zn = {};
      for (const [kn, Di] of Object.entries(An)) zn[kn] = Di?.parameters;
      return zn;
    }, [l, Ci]),
    Ln = mre(() => {
      r({
        openTab: "models"
      });
    }, [r]),
    Jn = mre(An => {
      l.clearModelParameterPreferences(An);
    }, [l]),
    Pi = rq(() => !Rl.localMode && !ue && !we && !z && !W.hasAcceptedMaxModeConfirmation, [z, ue, W.hasAcceptedMaxModeConfirmation, we]),
    Mi = rq(() => UQt({
      hideMaxToggle: ue || z,
      isLocalMode: Rl.localMode,
      isMaxModeRequired: we,
      shouldConfirmMaxMode: Pi
    }), [z, ue, Pi, we]),
    $n = mre(() => {
      c.setApplicationUserPersistentStorage("oneTimeSettings", "hasAcceptedMaxModeConfirmation", !0);
    }, [c]),
    Nn = mre(() => {
      h.open("https://cursor.com/docs/models", {
        openExternal: !0
      });
    }, [h]),
    Gn = mre(An => {
      const zn = O.data.modelConfig?.useExperimentalModelOptOut === !0,
        kn = Bdt(O.data, U, $, j) ? "background-composer" : void 0;
      _vl(l, O, An, kn), U === "cloud" && g.updateCloudAgentExperimentalModelOptOut({
        agentId: t.header.id,
        optOut: An
      }).then(Di => {
        Di || _vl(l, O, zn, kn);
      });
    }, [$, U, j, t.header.id, g, O, l]),
    Ei = LhC({
      modelConfigService: l,
      optOut: Q.experimentalModelOptOut,
      onOptOutChange: Gn,
      suppressed: ue
    }),
    Pn = PhC(Vn, di) && De === void 0 && !Re && xn === void 0 && !(Ei.showToggle && Ei.isEnabled);
  return {
    models: Oe,
    initialSelections: nn,
    initialAutoMode: tn,
    initialMaxMode: gn,
    handleSelectionChange: In,
    handleAutoModeChange: en,
    handleMaxModeChange: hi,
    handleParameterPreferencesChange: Ai,
    savedModelParameters: un,
    maxModelCount: 1,
    maxSelectedModelCount: void 0,
    hideMultiModelToggle: !0,
    hideAutoToggle: me || ue,
    hideSearchBar: ue,
    maxModeControlPolicy: Mi,
    handleAddModels: ue ? void 0 : Ln,
    handleClearParameterPreferences: Jn,
    displayConfiguration: Wt,
    promotedSectionLayout: Ft,
    showMaxBadgeInTrigger: Tn,
    showNewModelsDotInTrigger: Pn,
    onMarkNewModelBadgesSeen: Ti,
    ...f,
    triggerAlertLabel: De,
    showTriggerAlertIcon: Re,
    isModelCatalogLoading: W.privateInferenceCatalog.kind === "loading",
    limitHitStatusForModelPicker: Me,
    showModelOptionsOnHover: o,
    modelPickerPresentation: be,
    disableModelParameterEditing: ue,
    onMaxModeConfirmed: $n,
    onViewPricing: Nn,
    isFreeUserModelPickerLocked: ae,
    lockedModelPicker: xn,
    handleUpgradeClick: X,
    handleCycleHotkeyParameter: Pe,
    experimentalModelToggle: Ei
  };
}
var TYv,
  EYv = L({
    "use-model-picker.react.js"() {
      "use strict";

      E(), Rt(), ym(), VJ(), Ja(), wu(), Hm(), L6l(), JNg(), zNg(), Kle(), sKe(), pJ(), xie(), Ebe(), pG(), vT(), i1(), oS(), Rs(), bs(), a2n(), B4e(), qf(), Bb(), fu(), RR(), XUv(), DhC(), z5i(), y7(), OhC(), pu(), e7e(), uFn(), kd(), pdv(), Arc(), Yn(), w_(), zf(), TYv = 1500;
    }
  }),
  Ece,
  IYv = L({
    "glass-pending-intent-service.contract.js"() {
      "use strict";

      E(), kt(), h6v(), Ece = fsc;
    }
  });
function WhC(t, e) {
  return t.targetDraftId === void 0 || t.targetDraftId === e;
}
var xYv,
  AYv,
  Ice = L({
    "glass-pending-intent-service.js"() {
      "use strict";

      E(), qt(), Ve(), Un(), IYv(), IYv(), xYv = {
        pendingPrompt: void 0,
        pendingSlashCommand: void 0,
        pendingOutputChannel: void 0,
        pendingExternalFileOpen: void 0,
        pendingFileDrop: void 0,
        modelVersion: 0
      }, AYv = class extends at {
        constructor() {
          super(...arguments), this._snapshot = xYv, this._recommendedActionActivationAttempts = new Map(), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event;
        }
        getSnapshot() {
          return this._snapshot;
        }
        setPendingPrompt(t) {
          if (t === void 0) {
            this._update({
              pendingPrompt: void 0
            });
            return;
          }
          if (t.onCommitted === void 0) {
            this._pendingPluginPromptActivation = void 0, this._update({
              pendingPrompt: t
            });
            return;
          }
          const {
            onCommitted: e,
            ...n
          } = t;
          this._pendingPluginPromptActivation = {
            ...e(),
            prompt: t.text
          }, this._update({
            pendingPrompt: n
          });
        }
        consumePendingPrompt() {
          this.setPendingPrompt(void 0);
        }
        setPendingSlashCommand(t) {
          t !== void 0 && this.clearPendingPluginPromptActivation(), this._update({
            pendingSlashCommand: t
          });
        }
        consumePendingSlashCommand() {
          this.setPendingSlashCommand(void 0);
        }
        setPendingOutputChannel(t) {
          this._update({
            pendingOutputChannel: t
          });
        }
        consumePendingOutputChannel() {
          this.setPendingOutputChannel(void 0);
        }
        setPendingExternalFileOpen(t) {
          this._update({
            pendingExternalFileOpen: t
          });
        }
        consumePendingExternalFileOpen() {
          this.setPendingExternalFileOpen(void 0);
        }
        setPendingFileDrop(t) {
          this._update({
            pendingFileDrop: t
          });
        }
        consumePendingFileDrop() {
          this.setPendingFileDrop(void 0);
        }
        getPendingPluginPromptActivation() {
          return this._pendingPluginPromptActivation;
        }
        setPendingPluginPromptActivation(t) {
          this._pendingPluginPromptActivation = t;
        }
        clearPendingPluginPromptActivation(t) {
          t !== void 0 && this._pendingPluginPromptActivation !== t || (this._pendingPluginPromptActivation = void 0);
        }
        registerRecommendedActionActivationAttempt(t, e) {
          let n = this._recommendedActionActivationAttempts.get(t);
          return n === void 0 && (n = new Set(), this._recommendedActionActivationAttempts.set(t, n)), n.add(e), On(() => {
            n.delete(e), n.size === 0 && this._recommendedActionActivationAttempts.get(t) === n && this._recommendedActionActivationAttempts.delete(t);
          });
        }
        cancelRecommendedActionActivationAttempts(t) {
          const e = t === void 0 ? [...this._recommendedActionActivationAttempts.entries()] : [[t, this._recommendedActionActivationAttempts.get(t)]];
          for (const [n, i] of e) if (i !== void 0) {
            this._recommendedActionActivationAttempts.delete(n);
            for (const r of i) r.abort();
          }
        }
        incrementModelVersion() {
          this._update({
            modelVersion: this._snapshot.modelVersion + 1
          });
        }
        dispose() {
          this.cancelRecommendedActionActivationAttempts(), super.dispose();
        }
        _update(t) {
          this._snapshot = {
            ...this._snapshot,
            ...t
          }, this._onDidChange.fire();
        }
      }, Cn(Ece, AYv, 1, 1);
    }
  });
import { c as GhC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as qhC } from "./react-runtime/react/esm-index-production.js";
function ZOs(t) {
  const e = GhC(5),
    n = Qe(Ece);
  let i;
  e[0] !== n ? (i = o => {
    const a = n.onDidChange(o);
    return () => a.dispose();
  }, e[0] = n, e[1] = i) : i = e[1];
  const r = i;
  let s;
  return e[2] !== n || e[3] !== t ? (s = () => t(n.getSnapshot()), e[2] = n, e[3] = t, e[4] = s) : s = e[4], qhC(r, s);
}
function zhC() {
  return ZOs(VhC);
}
function VhC(t) {
  return t;
}
var JOs = L({
  "use-glass-pending-intents.react.js"() {
    "use strict";

    E(), Ice(), Yn();
  }
});
import { c as KhC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as YhC, useContext as XhC } from "./react-runtime/react/esm-index-production.js";
import { jsx as QhC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ZhC(t) {
  const e = KhC(15),
    {
      state: n,
      children: i
    } = t,
    r = Qe(Ece),
    {
      pendingPrompt: s,
      pendingSlashCommand: o,
      modelVersion: a
    } = zhC();
  let l;
  e[0] !== r ? (l = () => r.consumePendingPrompt(), e[0] = r, e[1] = l) : l = e[1];
  let c;
  e[2] !== r ? (c = () => r.consumePendingSlashCommand(), e[2] = r, e[3] = c) : c = e[3];
  let u;
  e[4] !== a || e[5] !== s || e[6] !== o || e[7] !== n.onSetPendingMode || e[8] !== n.pendingMode || e[9] !== l || e[10] !== c ? (u = {
    prompt: s,
    consume: l,
    modelVersion: a,
    pendingMode: n.pendingMode,
    setPendingMode: n.onSetPendingMode,
    pendingSlashCommand: o,
    consumePendingSlashCommand: c
  }, e[4] = a, e[5] = s, e[6] = o, e[7] = n.onSetPendingMode, e[8] = n.pendingMode, e[9] = l, e[10] = c, e[11] = u) : u = e[11];
  const d = u;
  let h;
  return e[12] !== i || e[13] !== d ? (h = QhC(vhc.Provider, {
    value: d,
    children: i
  }), e[12] = i, e[13] = d, e[14] = h) : h = e[14], h;
}
function e6s() {
  return XhC(vhc);
}
var vhc,
  N7i = L({
    "use-pending-prompt.react.js"() {
      "use strict";

      E(), Ice(), JOs(), Yn(), vhc = YhC({
        prompt: void 0,
        consume: () => {},
        modelVersion: 0,
        pendingMode: void 0,
        setPendingMode: () => {},
        pendingSlashCommand: void 0,
        consumePendingSlashCommand: () => {}
      });
    }
  });
function mtn(t) {
  return `${t.kind}:${t.id}`;
}
var JhC = L({
  "pinned-items.types.js"() {
    "use strict";

    E();
  }
});
function epC(t, e) {
  if (!Array.isArray(t)) return [];
  const n = [],
    i = new Set();
  let r = 0;
  for (const s of t) {
    if (typeof s != "object" || s === null || typeof s.kind != "string" || typeof s.id != "string") {
      r++;
      continue;
    }
    const o = s.kind,
      a = s.id;
    if (!RYv.has(o) || a.length === 0) {
      r++;
      continue;
    }
    const l = {
        ...s,
        kind: o,
        id: a
      },
      c = mtn(l);
    if (i.has(c)) {
      r++;
      continue;
    }
    i.add(c), n.push(l);
  }
  return r > 0 && e.warn(`[pinned-items] dropped ${r} malformed / unknown-kind entries when loading storage`), n;
}
var _hc,
  RYv,
  t6s,
  PYv = L({
    "pinned-items.js"() {
      "use strict";

      E(), qt(), Ve(), Un(), kt(), F_(), Cu(), fu(), JhC(), _hc = Qn("glassPinnedItemsService"), RYv = new Set(["skill"]), t6s = class extends at {
        constructor(t, e) {
          super(), this._storageService = t, this._logService = e, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._items = [], this._keys = new Set(), this._items = this._load(), this._rebuildKeys();
          const n = this._register(new Pt());
          this._register(this._storageService.onDidChangeValue(qo.APPLICATION, Uh.PINNED_ITEMS, n)(() => {
            const i = this._load();
            this._itemsEqual(this._items, i) || (this._items = i, this._rebuildKeys(), this._onDidChange.fire());
          }));
        }
        get items() {
          return this._items;
        }
        isPinned(t) {
          return this._keys.has(mtn(t));
        }
        pin(t) {
          this.isPinned(t) || (this._items = [...this._items, t], this._persist());
        }
        unpin(t) {
          const e = mtn(t);
          this._keys.has(e) && (this._items = this._items.filter(n => mtn(n) !== e), this._persist());
        }
        toggle(t) {
          this.isPinned(t) ? this.unpin(t) : this.pin(t);
        }
        updateSettings(t) {
          const e = mtn(t);
          this._keys.has(e) && (this._items = this._items.map(n => mtn(n) === e ? t : n), this._persist());
        }
        _itemsEqual(t, e) {
          return t === e ? !0 : t.length !== e.length ? !1 : JSON.stringify(t) === JSON.stringify(e);
        }
        _load() {
          const t = this._storageService.get(Uh.PINNED_ITEMS, qo.APPLICATION);
          if (t === void 0) return [];
          try {
            return epC(JSON.parse(t), this._logService);
          } catch (e) {
            return this._logService.warn(`[pinned-items] failed to parse storage JSON: ${e instanceof Error ? e.message : String(e)}`), [];
          }
        }
        _persist() {
          this._rebuildKeys(), this._storageService.store(Uh.PINNED_ITEMS, JSON.stringify(this._items), qo.APPLICATION, qg.USER), this._onDidChange.fire();
        }
        _rebuildKeys() {
          this._keys = new Set(this._items.map(t => mtn(t)));
        }
      }, t6s = Ae([F(0, Vu), F(1, Lc)], t6s), Cn(_hc, t6s, 1);
    }
  });
import { c as tpC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as npC } from "./react-runtime/react/esm-index-production.js";
function ipC() {
  const t = tpC(17),
    e = Qe(_hc);
  let n;
  t[0] !== e ? (n = f => {
    const g = e.onDidChange(f);
    return () => g.dispose();
  }, t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  t[2] !== e.items ? (r = () => e.items, t[2] = e.items, t[3] = r) : r = t[3];
  const o = npC(i, r);
  let a, l, c, u, d;
  t[4] !== e ? (a = f => e.isPinned(f), l = f => e.pin(f), c = f => e.unpin(f), u = f => e.toggle(f), d = f => e.updateSettings(f), t[4] = e, t[5] = a, t[6] = l, t[7] = c, t[8] = u, t[9] = d) : (a = t[5], l = t[6], c = t[7], u = t[8], d = t[9]);
  let h;
  return t[10] !== o || t[11] !== a || t[12] !== l || t[13] !== c || t[14] !== u || t[15] !== d ? (h = {
    items: o,
    isPinned: a,
    pin: l,
    unpin: c,
    toggle: u,
    updateSettings: d
  }, t[10] = o, t[11] = a, t[12] = l, t[13] = c, t[14] = u, t[15] = d, t[16] = h) : h = t[16], h;
}
var rpC = L({
  "use-pinned-items.react.js"() {
    "use strict";

    E(), PYv(), Yn();
  }
});
import { c as spC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function MYv(t) {
  const e = spC(24),
    n = t === void 0 ? DYv : t,
    {
      items: i,
      toggle: r,
      unpin: s
    } = ipC();
  let o;
  e[0] !== i ? (o = i.filter(apC), e[0] = i, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] !== n || e[3] !== a ? (l = ehw(a.map(opC), n), e[2] = n, e[3] = a, e[4] = l) : l = e[4];
  const c = l;
  let u;
  e[5] !== c ? (u = new Set(c), e[5] = c, e[6] = u) : u = e[6];
  const d = u;
  let h;
  e[7] !== d ? (h = S => d.has(S), e[7] = d, e[8] = h) : h = e[8];
  const p = h;
  let f;
  e[9] !== n || e[10] !== a || e[11] !== r || e[12] !== s ? (f = S => {
    const k = a.filter(w => cVl(w.id, n) === S);
    if (k.length > 0) {
      for (const w of k) s(w);
      return;
    }
    r({
      kind: "skill",
      id: S
    });
  }, e[9] = n, e[10] = a, e[11] = r, e[12] = s, e[13] = f) : f = e[13];
  const g = f;
  let _;
  e[14] !== n || e[15] !== a || e[16] !== s ? (_ = S => {
    const k = a.filter(w => cVl(w.id, n) === S);
    if (k.length > 0) {
      for (const w of k) s(w);
      return;
    }
    s({
      kind: "skill",
      id: S
    });
  }, e[14] = n, e[15] = a, e[16] = s, e[17] = _) : _ = e[17];
  const b = _;
  let y;
  return e[18] !== p || e[19] !== d || e[20] !== c || e[21] !== g || e[22] !== b ? (y = {
    resolvedPinnedSkillIds: c,
    resolvedPinnedSkillIdSet: d,
    isSkillPinned: p,
    toggleSkillPin: g,
    unpinSkill: b
  }, e[18] = p, e[19] = d, e[20] = c, e[21] = g, e[22] = b, e[23] = y) : y = e[23], y;
}
function opC(t) {
  return t.id;
}
function apC(t) {
  return t.kind === "skill";
}
var DYv,
  NYv = L({
    "use-pinned-skills.react.js"() {
      "use strict";

      E(), eFi(), rpC(), DYv = [];
    }
  });
import { useCallback as RYe, useMemo as bhc, useRef as lpC, useState as L7i, useSyncExternalStore as cpC } from "./react-runtime/react/esm-index-production.js";
function yhc(t, e) {
  const n = t.trimStart(),
    i = LYv.exec(n);
  return !i || i[1] !== e ? null : i[2] ?? "";
}
function Shc(t, e) {
  const n = e?.installedPlugins;
  if (t === "add") {
    const i = e?.allMarketplacePlugins;
    if (i === void 0) return;
    if (n === void 0) return i;
    const r = new Set(n.filter(s => s.sources.includes("user")).map(s => s.plugin.id));
    return i.filter(s => !r.has(s.id));
  }
  if (n !== void 0) return n.filter(i => i.sources.includes("user")).map(i => i.plugin);
}
function upC({
  promptInputRef: t,
  composerDataHandle: e,
  pluginsProviderService: n,
  cursorAuthenticationService: i,
  onBrowseMarketplace: r
}) {
  const s = bhc(() => mNn(i), [i]),
    o = cpC(RYe(N => {
      const O = n.onDidPluginsCacheChange(() => {
        N();
      });
      return () => O.dispose();
    }, [n]), RYe(() => n.pluginsCache.get(), [n]), RYe(() => n.pluginsCache.get(), [n])),
    [a, l] = L7i(null),
    [c, u] = L7i(!1),
    [d, h] = L7i(!1),
    [p, f] = L7i(""),
    [g, _] = L7i(!1),
    b = lpC(0),
    y = bhc(() => {
      const N = a?.action;
      return !N || !g ? [] : Shc(N, o) ?? [];
    }, [a?.action, o, g]),
    S = RYe(() => {
      b.current += 1, l(null), h(!1), u(!1), f(""), _(!1), e?.data.pluginFlowState?.step === "search" && e?.setData("pluginFlowState", null);
    }, [e]),
    k = RYe(N => Shc(N, n.pluginsCache.get()) === void 0 ? (_(!1), !1) : (_(!0), h(!0), u(!1), !0), [n]),
    w = RYe(async (N, O) => {
      const U = O?.showLoadingState ?? !0,
        j = ++b.current;
      U && (_(!1), u(!0), h(!1));
      try {
        if (N === "add" ? await Promise.all([n.refreshInstalledPlugins({
          useReplica: !0
        }), n.refreshMarketplacePlugins(s)]) : await n.refreshInstalledPlugins({
          useReplica: !0
        }), b.current !== j) return;
        const $ = Shc(N, n.pluginsCache.get());
        _($ !== void 0 || !U), h(!0);
      } catch {
        if (b.current !== j) return;
        U && _(!1), h(!0);
      } finally {
        b.current === j && u(!1);
      }
    }, [s, n]),
    T = RYe((N, O) => {
      const U = t.current?.editor;
      if (!U) return;
      O?.insertCommandPrefix && aGt(U, {
        id: N === "add" ? "glass-action-add-plugin" : "glass-action-remove-plugin",
        name: `${N}-plugin`,
        content: "",
        type: "action"
      });
      const j = U.state.selection.from,
        $ = U.view.coordsAtPos(j),
        H = U.getText(),
        W = yhc(H, N),
        z = O?.initialQuery ?? (W !== null ? W : "");
      e?.setData("pluginFlowState", p4l(N)), l({
        action: N,
        anchor: {
          x: $.left,
          yTop: $.top,
          yBottom: $.bottom
        }
      }), f(z), t.current?.focus();
      const K = k(N);
      w(N, {
        showLoadingState: !K
      });
    }, [e, k, t, w]),
    I = RYe(N => {
      const O = t.current?.editor,
        U = a?.action ?? "add",
        j = U === "remove" ? fPg(n.pluginsCache.get(), N.id) : void 0,
        $ = XMe(N, {
          installedSources: j
        });
      if (O) {
        const H = O.getText(),
          W = O.state.doc.content.size,
          z = yhc(H, U),
          K = z !== null ? z.length : (() => {
            const Q = H.lastIndexOf(" ");
            return Q >= 0 ? H.length - Q : 0;
          })(),
          G = z !== null ? O.state.selection.from : W,
          Y = Math.max(0, G - K);
        O.chain().deleteRange({
          from: Y,
          to: G
        }).insertContent(N.name).focus("end").run();
      }
      e?.setData("pluginFlowState", RF0({
        action: U,
        selectedPlugin: $
      })), S(), t.current?.focus();
    }, [S, e, a, n, t]),
    A = RYe(() => {
      S(), r();
    }, [S, r]),
    P = RYe(N => {
      const O = a?.action;
      if (!O) return;
      const U = yhc(N, O);
      if (U === null) {
        S();
        return;
      }
      f(U);
    }, [S, a]),
    M = bhc(() => [{
      id: "glass-action-add-plugin",
      name: "add-plugin",
      description: "Add a plugin to this agent",
      tooltip: "Browse and install plugins from the Cursor marketplace. Type a search query after the command to find plugins.",
      type: "action",
      sectionTitle: "Tools",
      leadingIcon: "package",
      onAction: () => {
        T("add", {
          insertCommandPrefix: !0
        });
      }
    }, {
      id: "glass-action-remove-plugin",
      name: "remove-plugin",
      description: "Remove a plugin from this agent",
      tooltip: "Remove an installed plugin. Type a search query after the command to find plugins to uninstall.",
      type: "action",
      sectionTitle: "Tools",
      leadingIcon: "package",
      onAction: () => {
        T("remove", {
          insertCommandPrefix: !0
        });
      }
    }], [T]);
  return {
    pluginMenuState: a,
    pluginMenuPlugins: y,
    pluginMenuIsLoading: c,
    pluginMenuHasLoaded: d,
    pluginMenuQuery: p,
    pluginSlashCommands: M,
    closePluginMenu: S,
    openPluginMenu: T,
    handlePluginSelected: I,
    handleBrowseMarketplaceFromPluginMenu: A,
    syncPluginMenuQueryFromText: P
  };
}
var LYv,
  dpC = L({
    "use-plugin-command-menu.react.js"() {
      "use strict";

      E(), Rt(), fNn(), gNn(), jTe(), LYv = /^\/(add|remove)-plugin\s(.*)$/;
    }
  });
function hpC(t, e) {
  if (!Array.isArray(t)) return [];
  const n = [];
  for (const i of t) if (!(typeof i != "string" || i.trim().length === 0 || n.includes(i)) && (n.push(i), n.length >= e)) break;
  return n;
}