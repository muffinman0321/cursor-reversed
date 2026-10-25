function v0s({
  defaultVisibleModelIds: t,
  disabled: e,
  disableModelParameterEditing: n,
  displayConfiguration: i,
  enableMultiModel: r,
  experimentalModelToggle: s,
  freeUserPolicy: o,
  hideAutoToggle: a,
  hideSearchBar: l,
  initialAutoMode: c,
  initialMaxMode: u,
  initialMultiModelMode: d,
  initialSelections: h,
  interceptBeforeSetMultiModel: p,
  isModelCatalogLoading: f,
  limitHitViewModel: g,
  maxModelCount: _,
  maxModeControlPolicy: b,
  modelPickerNudge: y,
  models: S,
  onAddModels: k,
  onAutoModeChange: w,
  onClearParameterPreferences: T,
  onClose: I,
  onHandleReady: A,
  onInteraction: P,
  onMarkDismissibleModelBadgeSelected: M,
  onMarkNewParameterValueSeen: N,
  onMarkNudgeAsSeen: O,
  onMaxModeChange: U,
  onMaxModeConfirmed: j,
  onMultiModelModeChange: $,
  onOpenChange: H,
  onParameterPreferencesChange: W,
  onSelectionChange: z,
  onViewPricing: K,
  pickerResetKey: G,
  placement: Y,
  presentation: Q,
  promotedSectionLayout: X,
  savedModelParameters: ee,
  seenNewParameterValueKeys: te,
  selectedDismissibleModelBadgeKeys: ie,
  selectionFocusTarget: re,
  showChevronInTrigger: se,
  showMaxBadgeInTrigger: oe,
  showModelOptionsOnHover: le,
  showNewModelsDotInTrigger: ce,
  showTriggerAlertIcon: ae,
  splitVariantDetailInTrigger: de,
  tooltipContent: ue,
  triggerAlertLabel: pe,
  triggerAppearance: me,
  useBaseModelDisplayNameInTrigger: fe
}) {
  const be = _N0(null),
    [ge, _e] = V6l(!1),
    [Ee, ye] = V6l(G),
    [Te, Ce] = V6l(d);
  z6l(() => {
    A?.(be.current);
  }, [A]), z6l(() => {
    ge || ye(G);
  }, [ge, G]), z6l(() => {
    ge || Ce(d);
  }, [d, ge]);
  const De = ELg(Fe => {
      e && Fe || (_e(Fe), H?.(Fe));
    }, [e, H]),
    Re = ELg(({
      isMaxMode: Fe,
      models: we,
      selections: $e,
      triggerProps: Le
    }) => {
      const qe = $e.length === 1 ? $e[0] : void 0,
        Ue = hLi(Q) && qe !== void 0 && Q.compactTrigger.modelIds.includes(qe.modelId) ? Q.compactTrigger.formatLabel({
          selection: qe,
          models: we,
          maxMode: Fe
        }) : void 0;
      return g0s(H3n, {
        appearance: me,
        displayNameOverride: s?.enabled === !0 ? s.displayName : Ue,
        freeUserPolicy: o,
        isMaxMode: Fe,
        loading: f,
        modelPickerNudge: y,
        models: we,
        onMarkNudgeAsSeen: O,
        open: ge,
        selections: $e,
        showChevron: se,
        showMaxBadge: oe,
        showNewModelsDot: ce,
        showTriggerAlertIcon: ae,
        splitVariantDetail: de,
        triggerAlertLabel: pe,
        triggerProps: {
          ...Le,
          disabled: e
        },
        useBaseModelDisplayName: fe
      });
    }, [e, s, o, f, ge, y, O, Q, se, oe, ce, ae, de, pe, me, fe]),
    Me = g0s(iX, {
      defaultVisibleModelIds: t,
      disableModelParameterEditing: n,
      disableNamedModelSelection: o?.kind === "models-disabled" || o?.kind === "locked" || s?.enabled === !0,
      displayConfiguration: i,
      hideAutoToggle: a,
      hideMaxToggle: b.hideMaxToggle,
      hideMultiModelToggle: r === !1,
      hideSearchBar: l || s?.enabled === !0,
      initialAutoMode: c,
      initialMaxMode: u,
      initialMultiModelMode: Te,
      initialSelections: h,
      interceptBeforeSetMultiModel: p,
      maxModeActionMode: b.maxModeActionMode,
      maxModeToggleDisabled: b.toggle.kind === "disabled",
      maxModeToggleDisabledTooltip: b.toggle.kind === "disabled" ? b.toggle.maxModeToggleDisabledTooltip : void 0,
      maxModelCount: _ ?? fLi,
      maxSelectedModelCount: r ? U6l : void 0,
      models: S,
      namedModelSelectionDisabledTooltipMarkdown: o?.kind === "models-disabled" ? P6l : void 0,
      onAddModels: k,
      onAutoModeChange: w,
      onClearParameterPreferences: T,
      onClose: I,
      onInteraction: P,
      onMarkDismissibleModelBadgeSelected: M,
      onMarkNewParameterValueSeen: N,
      onMaxModeChange: U,
      onMultiModelModeChange: $,
      onOpenChange: De,
      onParameterPreferencesChange: W,
      onSelectionChange: z,
      open: ge,
      placement: Y ?? "bottom-start",
      promotedSectionLayout: X,
      ref: be,
      savedModelParameters: ee,
      seenNewParameterValueKeys: te,
      selectedDismissibleModelBadgeKeys: ie,
      selectionFocusTarget: re,
      showModelOptionsOnHover: le,
      trigger: Re,
      children: g0s(yLi, {
        experimentalModelToggle: s,
        freeUserPolicy: o,
        limitHitViewModel: g,
        onInteraction: P,
        onMaxModeConfirmed: j,
        onViewPricing: K,
        presentation: Q
      })
    }, Ee);
  return ue ? g0s(Cs, {
    content: ue,
    placement: "top",
    children: Me
  }) : Me;
}
var _0s = L({
  "ModelPickerWrapper.react.js"() {
    "use strict";

    E(), Rt(), sKe(), Kle(), SLi(), kLi();
  }
});
function bN0(t, e, n, i) {
  for (const r of e) {
    const s = t.find(a => a.name === r.modelId);
    if (s === void 0) continue;
    const o = T0n(s, r.parameters)?.confirmationDialogue;
    if (!(o?.presentation !== o_l.POST_PICKER_WARNING || n.has(o.key) || i.has(o.key))) return {
      title: o.title,
      body: o.body,
      key: o.key
    };
  }
}
var b0s,
  K6l = L({
    "postPickerModelWarning.js"() {
      "use strict";

      E(), Qds(), Rt(), b0s = class {
        constructor() {
          this.openPickerIds = new Set();
        }
        onPickerOpened(t = "default") {
          this.openPickerIds.size === 0 && (this.pendingWarning = void 0), this.openPickerIds.add(t);
        }
        onSelectionChanged(t, e, n, i) {
          this.openPickerIds.size !== 0 && (this.pendingWarning = bN0(t, e, n, i));
        }
        onPickerClosed(t = "default") {
          if (!this.openPickerIds.delete(t) || this.openPickerIds.size > 0) return;
          const e = this.pendingWarning;
          return this.pendingWarning = void 0, e;
        }
      };
    }
  });
function ILg(t, e) {
  return t === "composer" && e ? "composer-ensemble" : t;
}
function yN0(t) {
  return t.length === 0 ? "" : t.map(({
    modelId: e
  }) => e).join(",");
}
function SN0(t) {
  const e = as(),
    n = () => {
      e.cursorAuthenticationService.pay("pro");
    },
    [i, r] = Yt(e.cursorAuthenticationService.isAuthenticated()),
    [s, o] = Yt(!1);
  jn(() => {
    let un;
    const Ln = Jn => {
      const Pi = Jn !== i();
      Am(() => {
        r(Jn), Pi && o(!!Jn);
      }), Pi && (un && (clearTimeout(un), un = void 0), Jn && (un = setTimeout(() => {
        o(!1);
      }, ALg)));
    };
    e.cursorAuthenticationService.addLoginChangedListener(Ln), Zn(() => {
      e.cursorAuthenticationService.removeLoginChangedListener(Ln), un && clearTimeout(un);
    });
  }), jn(() => {
    !i() || !s() || e.cursorAuthenticationService.reactiveMembershipType() !== Ur.FREE && o(!1);
  });
  const a = vt(() => i() && e.cursorAuthenticationService.reactiveMembershipType() === Ur.FREE),
    l = vt(() => e.reactiveStorageService.applicationUserPersistentStorage.useOpenAIKey ?? !1),
    c = vt(() => a() && !l() && !s()),
    [u, d] = Yt("idle");
  jn(() => {
    if (!c()) {
      d("idle");
      return;
    }
    let un = !1;
    d("checking"), ws(() => {
      e.cursorAuthenticationService.refreshMembership().then(() => {
        un || d(YNg({
          membershipType: e.cursorAuthenticationService.membershipType(),
          hasResolvedTeamMembership: e.cursorAuthenticationService.hasResolvedTeamMembership(),
          teamId: e.cursorAuthenticationService.getTeamId()
        }) ? "confirmed-free" : "allow-full");
      }).catch(() => {
        un || d("allow-full");
      });
    }), Zn(() => {
      un = !0;
    });
  });
  const h = vt(() => c() && u() === "confirmed-free"),
    {
      value: p,
      isIdentityReady: f
    } = SXf("free_user_composer_grok_picker_2026_07", "group", () => h()),
    g = vt(() => XNg({
      group: p(),
      isConfirmedFreeUser: h(),
      isStatsigIdentityReady: f()
    })),
    _ = vt(() => h() && !g()),
    b = vt(() => e.cursorAuthenticationService.reactiveMembershipType() === Ur.EXPRESS),
    y = vt(() => b() || g()),
    S = vt(() => Rl.localMode || e.modelConfigService.isPrivateInferenceMode()),
    k = vt(() => e.modelConfigService.getPrivateInferenceCatalog().kind === "loading"),
    [w, T] = Yt(!1),
    {
      isEffortFirstActive: I,
      presentation: A
    } = $Ng({
      isRestrictedModelPicker: () => y()
    }),
    P = vt(() => QNg({
      isAuthSettling: s(),
      isPotentiallyFreeUserModelPickerLocked: c(),
      isFreeUserMembershipConfirmedToAllowFullPicker: u() === "allow-full",
      isRestrictedModelPicker: y()
    })),
    M = xC(e.experimentService.getFeatureGateProperty("model_picker_max_badge")),
    N = N2("opt_devs_into_experimental_model_toggle"),
    {
      seenNewParameterValueKeys: O,
      onMarkNewParameterValueSeen: U,
      selectedDismissibleModelBadgeKeys: j,
      onMarkDismissibleModelBadgeSelected: $
    } = A6l(e.storageService),
    H = new b0s(),
    W = xMn("model_picker_hover_options", w),
    z = un => {
      _vl(e.modelConfigService, t.composerDataHandle(), !un, t.surface ?? "composer");
    },
    K = vt(() => {
      const un = e.modelConfigService.getExperimentalModelCatalog(),
        {
          showToggle: Ln,
          isEnabled: Jn
        } = pPf({
          gateEnabled: N(),
          catalog: un,
          optOut: t.composerDataHandle().data.modelConfig?.useExperimentalModelOptOut,
          suppressed: y()
        });
      if (Ln) return {
        enabled: Jn,
        displayName: un.displayName,
        onEnabledChange: z
      };
    });
  let G = [],
    Y = [];
  const Q = vt(() => {
      const un = t.surface ?? "composer",
        Ln = e.modelConfigService.getAvailableDefaultModels(),
        Jn = e.reactiveStorageService.applicationUserPersistentStorage.aiSettings,
        Pi = Jn.modelOverrideEnabled ?? [],
        Mi = Jn.modelOverrideDisabled ?? [];
      let $n = $3n(Ln, Pi, Mi, S());
      return un === "background-composer" && ($n = nN0($n)), tLg($n, G) ? G : (G = $n, $n);
    }),
    X = vt(() => t.displayConfiguration ?? e.modelConfigService.getModelPickerDisplayConfiguration()),
    ee = vt(() => {
      if ((t.surface ?? "composer") === "background-composer") return iN0;
    }),
    te = vt(() => W30(Q(), ee())),
    ie = vt(() => oLg(Q(), X(), ee())),
    re = vt(() => sLg(Q(), X(), ee())),
    se = vt(() => {
      const un = e.reactiveStorageService.applicationUserPersistentStorage;
      return cLg({
        hasAutoSpillover: un.hasAutoSpillover,
        hasTieredSelfServeTeamSpillover: un.hasTieredSelfServeTeamSpillover,
        membershipType: un.membershipType ?? e.cursorAuthenticationService.reactiveMembershipType()
      });
    }),
    oe = vt(() => I() && !y() && re() && P()),
    le = xEl("model_picker_experiments", "promote_first_party_variant"),
    ce = vt(() => P() && ie() && lLg(le()) && !I()),
    ae = vt(() => ce() && mLi(le()));
  jn(() => {
    !ae() && !oe() || !se() || (e.cursorAuthenticationService.reactiveMembershipType(), e.usageDataService.addConsumer(), e.usageDataService.refetch(!1), Zn(() => {
      e.usageDataService.removeConsumer();
    }));
  });
  const de = vt(() => {
      const un = e.usageDataService.planUsage();
      return {
        firstPartyPercentUsed: un?.autoPercentUsed,
        thirdPartyPercentUsed: un?.apiPercentUsed
      };
    }),
    ue = vt(() => B6l(de())),
    pe = vt(() => w() && ae() && se() && ue()),
    [me, fe] = Yt("control");
  let be = !1;
  jn(() => {
    be || !pe() || !f() || (be = !0, ws(() => {
      fe(e.experimentService.getExperimentParam(j6l, "group", {
        disableExposureLog: !1
      }));
    }));
  });
  const ge = vt(() => pe() && aLg(me()));
  LS0("model_picker_experiments", "promote_first_party_variant", () => w() && ie() && P() && !I());
  const _e = vt(() => {
      const un = le();
      return mLi(un) ? ge() ? hLg(de()) : p0s : un === "pinned_selection" ? $6l : H6l;
    }),
    Ee = vt(() => se() ? pLg(de()) : gLi),
    ye = vt(() => BNg(Q(), oe() ? Ee() : ce() ? _e() : void 0)),
    Te = vt(() => {
      const un = X();
      return ce() ? {
        ...un,
        routedModelViewConfig: {
          ...un.routedModelViewConfig,
          hideRoutedModelView: !0
        }
      } : un;
    }),
    Ce = vt(() => e.reactiveStorageService.applicationUserPersistentStorage.hasTokenBasedPricing === !0),
    De = vt(() => {
      if (y()) return !1;
      const un = t.surface ?? "composer";
      return un === "composer" ? !1 : t.enableMultiModel ?? un === "background-composer";
    }),
    Re = vt(() => {
      const un = t.surface ?? "composer",
        Ln = e.modelConfigService;
      return un === "background-composer" ? Ln.fixupModelConfigForCurrentFlag(Ln.getModelConfig(un)) : Ln.fixupModelConfigForCurrentFlag(t.composerDataHandle().data.modelConfig);
    }),
    Me = vt(() => t.enforceMaxMode ? !0 : g() ? t.surface === "background-composer" : Re()?.maxMode ?? !1),
    Fe = (un, Ln) => nLg(un, Ln, Jn => e.modelConfigService.getModelParameterPreferences(Jn)?.parameters, void 0, Me()),
    we = vt(() => {
      const un = Nn => eLg(Nn, Y) ? Y : (Y = Nn, Nn),
        Ln = Re();
      if (!Ln?.selectedModels || Ln.selectedModels.length === 0) {
        if (Ln?.modelName && Ln.modelName !== "default") {
          let Nn = Ln.modelName;
          return Nn.includes(",") && (Nn = Nn.split(",")[0]?.trim() || Nn), Nn = e.modelConfigService.resolveModelNameToCatalog(Nn), un([{
            modelId: Nn,
            count: 1,
            parameters: Fe(Nn, Q())
          }]);
        }
        return un([]);
      }
      const Jn = jQt(Ln.selectedModels).filter(Nn => !(S() && Nn.modelId === "default")),
        Pi = Q(),
        Mi = Me(),
        $n = Jn.map(Nn => {
          const Gn = e.modelConfigService.resolveModelNameToCatalog(Nn.modelId);
          if (Nn.parameters.length === 0) return {
            ...Nn,
            modelId: Gn,
            parameters: []
          };
          const Ei = Pi.find(An => An.name === Gn),
            Pn = Ei ? _we(Ei, Nn.parameters, Mi) : Nn.parameters;
          return {
            ...Nn,
            modelId: Gn,
            parameters: Pn
          };
        });
      if (!De()) {
        const [Nn] = $n;
        return un(Nn ? [{
          ...Nn,
          count: 1
        }] : []);
      }
      return un($n);
    }),
    $e = vt(() => {
      const un = Re();
      return Q().find(Jn => Jn.name === "default") ? un?.modelName === "default" || un?.selectedModels?.[0]?.modelId === "default" : !1;
    }),
    Le = (un, Ln) => {
      const Jn = De() ? un : un.slice(0, 1).map(An => ({
          ...An,
          count: 1
        })),
        Pi = t.surface ?? "composer",
        Mi = ILg(Pi, Jn.length > 1),
        $n = t.composerDataHandle(),
        Nn = $n.data.composerId,
        Gn = m0s(e.storageService);
      H.onSelectionChanged(Q(), Jn, new Set(Gn), new Set(vLg(e.storageService, Nn)));
      const Ei = e.composerViewsService.getModelConfirmation(Nn);
      let Pn = !1;
      for (const An of Jn) {
        const zn = Q().find(Hn => Hn.name === An.modelId);
        if (!zn) continue;
        const kn = T0n(zn, An.parameters);
        if (!kn?.confirmationDialogue || kn.confirmationDialogue.presentation === o_l.POST_PICKER_WARNING || Gn.includes(kn.confirmationDialogue.key)) continue;
        const on = {
            ...Re()
          },
          Xt = (on.selectedModels?.length ?? 0) > 1 || (on.modelName?.includes(",") ?? !1),
          vn = ILg(Pi, Xt);
        e.composerViewsService.setModelConfirmation(Nn, {
          title: kn.confirmationDialogue.title,
          body: kn.confirmationDialogue.body,
          key: kn.confirmationDialogue.key,
          blocksSubmission: kn.confirmationDialogue.blocksSubmission,
          priorModelConfig: on,
          priorSurface: vn
        }), gg(e.storageService, "pendingModelConfirmation", {
          composerId: Nn,
          key: kn.confirmationDialogue.key,
          title: kn.confirmationDialogue.title,
          body: kn.confirmationDialogue.body,
          blocksSubmission: kn.confirmationDialogue.blocksSubmission,
          priorModelConfig: on,
          priorSurface: vn
        }), Pn = !0;
        break;
      }
      !Pn && Ei && (e.composerViewsService.setModelConfirmation(Nn, void 0), Lh(e.storageService, "pendingModelConfirmation")?.composerId === Nn && gg(e.storageService, "pendingModelConfirmation", null)), Am(() => {
        const zn = {
          maxMode: t.enforceMaxMode ? !0 : g() ? Mi === "background-composer" : Ln,
          selectedModels: $Qt(Jn)
        };
        e.modelConfigService.setModelConfigForComposer($n, zn, Mi, {
          updateGlobalConfig: !0
        });
      }), t.onSelectionChange?.();
    },
    qe = un => {
      un && (S() || y()) || (Am(() => {
        const Ln = t.composerDataHandle(),
          Jn = t.surface ?? "composer",
          Pi = Me(),
          Mi = t.enforceMaxMode ? !0 : Pi;
        if (Jn === "composer" && e.analyticsService.trackEvent("composer.auto_toggled", {
          initialState: un ? "off" : "on"
        }), un) {
          const $n = Re();
          if (!($n?.modelName === "default" || $n?.selectedModels?.[0]?.modelId === "default")) {
            const Gn = {
              maxMode: Mi,
              selectedModels: [{
                modelId: "default",
                parameters: []
              }]
            };
            e.modelConfigService.setModelConfigForComposer(Ln, Gn, Jn, {
              updateGlobalConfig: !0
            });
          }
          return;
        }
        if (!un) {
          const $n = Re();
          if ($n?.modelName === "default" || $n?.selectedModels?.[0]?.modelId === "default") {
            const Gn = Q(),
              Ei = Gn.find(Pn => Pn.name !== "default");
            if (Ei) {
              const Pn = Fe(Ei.name, Gn),
                An = x0n(Ei, Pi),
                kn = {
                  maxMode: t.enforceMaxMode || An?.isMaxMode ? !0 : Pi,
                  selectedModels: [{
                    modelId: Ei.name,
                    parameters: Pn
                  }]
                };
              e.modelConfigService.setModelConfigForComposer(Ln, kn, Jn, {
                updateGlobalConfig: !0
              });
            }
          }
        }
      }), t.onSelectionChange?.());
    },
    Ue = un => {
      t.enforceMaxMode || y() || (Am(() => {
        const Ln = t.composerDataHandle(),
          Jn = t.surface ?? "composer";
        e.modelConfigService.setModelConfigForComposer(Ln, {
          maxMode: un
        }, Jn, {
          updateGlobalConfig: !0
        });
      }), t.onSelectionChange?.());
    },
    Pe = un => {
      t.onHandleReady?.(un);
    },
    [Oe, Je] = Yt(!1),
    it = un => {
      Je(un);
    },
    rt = () => {
      t.onClose?.();
    },
    Ke = (un, Ln) => {
      e.modelConfigService.setModelParameterPreferences(un, Ln);
    },
    nt = un => {
      e.modelConfigService.clearModelParameterPreferences(un);
    },
    ze = vt(() => {
      const un = e.modelConfigService.getAllModelParameterPreferences(),
        Ln = {};
      for (const [Jn, Pi] of Object.entries(un)) Ln[Jn] = Pi?.parameters;
      return Ln;
    }),
    ct = () => {
      e.commandService.executeCommand(hP, "models");
    },
    ht = vt(() => t.enforceMaxMode || Ce() || y() ? !1 : !e.reactiveStorageService.applicationUserPersistentStorage.oneTimeSettings.hasAcceptedMaxModeConfirmation),
    xe = vt(() => UQt({
      hideMaxToggle: y() || Ce(),
      isLocalMode: Rl.localMode,
      isMaxModeRequired: !1,
      shouldConfirmMaxMode: ht()
    })),
    lt = vt(() => !Ce() && !y() && M() && Me()),
    He = vt(() => e.cursorAuthenticationService.reactiveMembershipType() === Ur.ENTERPRISE),
    Ne = e.usageLimitPolicyStatusService.status,
    tt = AMn(Mpe, "group"),
    ot = N2("limit_hit_ui_kill_switch"),
    gt = vt(() => iaf({
      group: tt(),
      killSwitch: ot(),
      isEnterprise: He(),
      isDevOverride: Ne()?.isDevOverride === !0
    })),
    pt = vt(() => {
      if (gt()) return maf(Ne());
    }),
    mt = vt(() => gt() && uaf(Ne())),
    [bt, It] = Yt(!1),
    Et = vt(() => pt() === void 0 && !mt() ? void 0 : Ne() ?? void 0);
  jn(() => {
    Et() !== void 0 && (e.usageDataService.addConsumer(), e.usageDataService.refetch(!1), Zn(() => {
      e.usageDataService.removeConsumer();
    }));
  });
  const Tt = vt(() => BQt(e.usageDataService.nextUpgrade())),
    Gt = vt(() => zks(Tt(), e.cursorAuthenticationService.membershipType())),
    jt = vt(() => {
      if (Et() === void 0) return;
      const un = Gt(),
        Ln = oLi(e.cursorAuthenticationService.membershipType());
      return {
        title: XOl(un),
        description: YOl(un, Ln),
        ctaLabel: "Get More Usage",
        onGetMoreUsage: () => It(!0)
      };
    }),
    Ft = () => {
      e.reactiveStorageService.setApplicationUserPersistentStorage("oneTimeSettings", "hasAcceptedMaxModeConfirmation", !0);
    },
    Wt = () => {
      e.openerService.open("https://cursor.com/docs/models", {
        openExternal: !0
      });
    },
    {
      showHover: nn,
      hideHover: tn
    } = Nle({
      delay: 300,
      additionalClasses: ["chat-hover-tooltip"]
    }),
    gn = Z4(uEn),
    Tn = Z4(Yki),
    In = vt(() => {
      const un = we();
      if (un.length === 0) return;
      const Ln = Q();
      for (const Jn of un) {
        const Pi = Ln.find($n => $n.name === Jn.modelId);
        if (!Pi) continue;
        const Mi = Pi.parameterDefinitions.find($n => $n.isCycleableByHotkey && pyi($n) > 1);
        if (Mi) return Mi.name;
      }
    }),
    en = vt(() => {
      const un = BGr(Te(), Q());
      if (un !== void 0) return un;
      const Ln = gn(),
        Jn = Tn(),
        Pi = In();
      let Mi = "Switch Model";
      return Ln && (Mi += ` (${Ln})`), Pi && Jn && (Mi += ` \xB7 Cycle ${Pi} (${Jn})`), Mi;
    }),
    wn = un => {
      if (T(un), !un) return;
      H.onPickerOpened(), (t.surface ?? "composer") === "composer" && e.analyticsService.trackEvent("composer.model_picker_opened", {
        currentModelSelected: yN0(we())
      });
      const Jn = t.composerDataHandle().data.composerId,
        Pi = e.composerViewsService.getModelConfirmation(Jn);
      Pi && e.analyticsService.trackEvent("composer.model_confirmation_dialog.model_picker_reopened", {
        composerId: Jn,
        key: Pi.key
      });
    },
    fn = () => {
      const un = H.onPickerClosed();
      un !== void 0 && (_Lg(e.storageService, {
        conversationId: t.composerDataHandle().data.composerId,
        warningKey: un.key
      }), t.onPostPickerModelWarningRequest?.(un)), t.onClose?.();
    },
    xn = vt(() => De() && we().length > 1);
  jn(() => {
    if (!Rl.localMode) return;
    const un = Re();
    (un?.modelName === "default" || un?.selectedModels?.[0]?.modelId === "default") && ws(() => {
      const Jn = Q(),
        Pi = Jn.find(Gn => Gn.name !== "default");
      if (Pi === void 0) return;
      const Mi = Fe(Pi.name, Jn),
        $n = t.composerDataHandle(),
        Nn = t.surface ?? "composer";
      e.modelConfigService.setModelConfigForComposer($n, {
        maxMode: !1,
        selectedModels: [{
          modelId: Pi.name,
          parameters: Mi
        }]
      }, Nn, {
        updateGlobalConfig: !0
      });
    });
  });
  const di = vt(() => $30({
      allocation: _() ? "locked_picker" : void 0,
      eligible: _(),
      onUpgradeClick: n
    })),
    Vn = pXt("free_user_locked_model_2026_05", "variant", () => _() && f()),
    Ti = vt(() => _() ? D6l(Vn()) : D6l("control")),
    hi = vt(() => {
      if (di().kind === "locked") return {
        displayName: Ti().displayName
      };
    }),
    Ai = vt(() => hi() !== void 0);
  jn(() => {
    Ai() && (ws(() => {
      t.onHandleReady?.({
        open: () => Je(!0)
      });
    }), Zn(() => {
      ws(() => {
        Je(!1), t.onHandleReady?.(null);
      });
    }));
  }), jn(() => {
    if (!_()) return;
    const un = Ti();
    ws(() => {
      const Ln = t.composerDataHandle(),
        Jn = Re(),
        Pi = Jn?.selectedModels?.[0]?.modelId ?? Jn?.modelName,
        Mi = Jn?.selectedModels?.[0]?.parameters ?? [],
        $n = Pi === un.modelId,
        Nn = un.parameters.every(Ei => Mi.some(Pn => Pn.id === Ei.id && Pn.value === Ei.value)),
        Gn = (Jn?.maxMode ?? !1) === un.maxMode;
      $n && Nn && Gn || e.modelConfigService.setModelConfigForComposer(Ln, {
        modelName: un.legacyModelName,
        maxMode: un.maxMode,
        selectedModels: [{
          modelId: un.modelId,
          parameters: un.parameters.map(Ei => ({
            id: Ei.id,
            value: Ei.value
          }))
        }]
      }, t.surface ?? "composer", {
        updateGlobalConfig: !0
      });
    });
  }), jn(() => {
    if (!y()) return;
    const un = VNg(Q(), we().map(Ln => Ln.modelId));
    un !== void 0 && ws(() => {
      const Ln = t.composerDataHandle(),
        Jn = Re(),
        Pi = KNg({
          selection: un,
          currentModelConfig: Jn
        }),
        Mi = g() && Jn?.maxMode === !0,
        $n = g() ? ZNg({
          selection: un,
          shouldApplySelection: Pi,
          shouldDisableStaleMaxMode: Mi,
          shouldLockMaxMode: (t.enforceMaxMode ?? !1) || t.surface === "background-composer"
        }) : Pi ? u0s(un) : void 0;
      $n !== void 0 && e.modelConfigService.setModelConfigForComposer(Ln, $n, t.surface ?? "composer", {
        updateGlobalConfig: !0
      });
    });
  }), jn(() => {
    S() || y() || !gt() || !mt() || ws(() => {
      const un = Re(),
        Ln = un?.selectedModels?.[0]?.modelId,
        Jn = Ln === void 0 || Ln === "default";
      un?.modelName === "default" && Jn || (e.modelConfigService.setModelConfigForComposer(t.composerDataHandle(), {
        modelName: "default",
        selectedModels: [{
          modelId: "default",
          parameters: []
        }]
      }, t.surface ?? "composer", {
        updateGlobalConfig: !0
      }), t.onSelectionChange?.());
    });
  });
  const Ci = un => {
    const Jn = (t.surface ?? "composer") === "background-composer" ? "background_composer" : "composer";
    U3n(e.analyticsService, Jn, un, {
      maxMode: Re()?.maxMode ?? !1,
      chatGenerationUUID: t.composerDataHandle().data.latestChatGenerationUUID ?? ""
    });
  };
  return (() => {
    var un = xLg();
    return un.addEventListener("mouseleave", () => {
      tn();
    }), un.addEventListener("mouseenter", Ln => {
      nn(Ln, en());
    }), un.style.setProperty("min-width", "0"), un.style.setProperty("overflow", "hidden"), je(un, Ie(Bt, {
      get when() {
        return Ai();
      },
      get fallback() {
        return Ie(FV, {
          reactComponent: v0s,
          get reactProps() {
            return {
              models: Q(),
              initialSelections: we(),
              initialMultiModelMode: xn(),
              pickerResetKey: xn() ? "multi" : "single",
              initialAutoMode: $e(),
              initialMaxMode: Me(),
              onSelectionChange: Le,
              onAutoModeChange: qe,
              onMaxModeChange: Ue,
              onParameterPreferencesChange: Ke,
              savedModelParameters: ze(),
              seenNewParameterValueKeys: O(),
              onMarkNewParameterValueSeen: U,
              selectedDismissibleModelBadgeKeys: j(),
              onMarkDismissibleModelBadgeSelected: $,
              enableMultiModel: De(),
              placement: t.placement,
              onHandleReady: Pe,
              onOpenChange: wn,
              onClose: fn,
              selectionFocusTarget: "host",
              onAddModels: y() ? void 0 : ct,
              defaultVisibleModelIds: te(),
              onClearParameterPreferences: nt,
              freeUserPolicy: di(),
              showMaxBadgeInTrigger: lt(),
              triggerAlertLabel: pt(),
              showTriggerAlertIcon: mt(),
              isModelCatalogLoading: k(),
              presentation: A(),
              limitHitViewModel: jt(),
              maxModeControlPolicy: xe(),
              showModelOptionsOnHover: W(),
              disableModelParameterEditing: y(),
              onMaxModeConfirmed: Ft,
              onViewPricing: Wt,
              displayConfiguration: Te(),
              promotedSectionLayout: ye(),
              onInteraction: Ci,
              experimentalModelToggle: K(),
              hideAutoToggle: S() || y(),
              hideSearchBar: y()
            };
          },
          get portalRoot() {
            return e.portalElement;
          },
          style: {
            "min-width": 0,
            overflow: "hidden"
          }
        });
      },
      get children() {
        return Ie(FV, {
          reactComponent: O6l,
          get reactProps() {
            return {
              onUpgradeClick: n,
              placement: t.placement === "bottom-end" ? "top-end" : t.placement === "bottom-start" ? "top-start" : t.placement ?? "top-start",
              displayName: hi()?.displayName,
              title: hi()?.title,
              subtitle: hi()?.subtitle,
              buttonLabel: hi()?.buttonLabel,
              showLockIcon: hi()?.showLockIcon,
              open: Oe(),
              onOpenChange: it,
              onCloseComplete: rt
            };
          },
          get portalRoot() {
            return e.portalElement;
          }
        });
      }
    }), null), je(un, Ie(Bt, {
      get when() {
        return Et();
      },
      children: Ln => Ie(FV, {
        reactComponent: Vks,
        get reactProps() {
          return {
            analyticsService: e.analyticsService,
            cursorAuthenticationService: e.cursorAuthenticationService,
            notificationService: e.notificationService,
            onOpenChange: It,
            open: bt(),
            reactiveStorageService: e.reactiveStorageService,
            unifiedSkuBilling: Xks(e),
            status: Ln(),
            surface: "classic",
            upgradeTarget: Tt(),
            usageLimitPolicyStatusService: e.usageLimitPolicyStatusService
          };
        },
        get portalRoot() {
          return e.portalElement;
        }
      })
    }), null), un;
  })();
}
var xLg,
  ALg,
  RLg = L({
    "ParameterizedModelPicker.js"() {
      "use strict";

      E(), ut(), ut(), ut(), Qds(), Rt(), _i(), ba(), ym(), Xk(), R6l(), wu(), Hm(), Ebe(), pG(), c5(), a2n(), Pw(), Vo(), ITe(), Bg(), HNg(), rye(), zct(), Qks(), zNg(), L6l(), JNg(), F6l(), j3n(), Kle(), sKe(), vLi(), _0s(), K6l(), xLg = Ct("<div>"), ALg = 1500;
    }
  }),
  kN0 = L({
    "VoiceSettingsDropdown.css"() {}
  }),
  PLg,
  MLg,
  wN0 = L({
    "VoiceSettingsDropdown.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), na(), Ble(), Vo(), Ss(), DRn(), nye(), f9e(), kN0(), PLg = Ct('<button class=voice-settings-dropdown-trigger title="Voice settings"><i>'), MLg = () => {
        const t = as(),
          [e, n, i] = tye(),
          [r, s] = Yt("bottom-left"),
          [o, a] = c7(t.storageService, "voiceInputLanguage"),
          l = h => {
            a(h), i();
          },
          c = () => {
            const h = {};
            Object.entries(Kpl).forEach(([f, g]) => {
              const _ = g.name.split("(")[0].trim();
              h[_] || (h[_] = []), h[_].push({
                code: f,
                name: g.name
              });
            });
            const p = [];
            return Object.entries(h).forEach(([f, g]) => {
              f === "English" ? p.push({
                code: "en-US",
                name: "English"
              }) : g.length === 1 ? p.push({
                code: g[0].code,
                name: f
              }) : p.push(...g);
            }), p.sort((f, g) => f.name.localeCompare(g.name));
          },
          u = vt(() => {
            const h = c(),
              p = o() ?? Tqt,
              f = h.map(({
                code: g,
                name: _
              }) => ({
                id: g,
                title: _,
                onClick: () => l(g),
                showType: p === g || g === "en-US" && p.startsWith("en-") ? "check" : void 0
              }));
            return [{
              type: "items",
              items: [{
                id: "auto-detect",
                title: "Auto-Detect",
                onClick: () => l(Tqt),
                showType: p === Tqt ? "check" : void 0
              }]
            }, {
              type: "divider"
            }, {
              type: "items",
              items: f
            }];
          }),
          d = h => {
            const f = h.currentTarget.getBoundingClientRect(),
              g = f.top < t.window.innerHeight / 2;
            s(g ? "top-left" : "bottom-left"), n({
              x: f.left,
              y: g ? f.bottom + 4 : f.top - 4
            });
          };
        return [(() => {
          var h = PLg(),
            p = h.firstChild;
          return h.addEventListener("click", d), Wn(() => Lr(p, ni.asClassName(yt.chevronDown))), h;
        })(), Kr(() => Kr(() => !!e())() && Ie(RMe, {
          get position() {
            return e();
          },
          id: "voice-settings-menu",
          onClose: i,
          get sections() {
            return u();
          },
          get anchor() {
            return r();
          },
          width: 200,
          maxHeight: 300
        }))];
      };
    }
  });
import { jsx as CN0 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function TN0({
  stream: t
}) {
  return CN0(TTn, {
    barColor: "var(--cursor-icon-accent-primary)",
    barCount: 9,
    barGap: 1.5,
    barHeight: 2,
    barWidth: 2,
    fadeEdges: !1,
    fallback: "static",
    height: 10,
    mode: "scroll",
    noiseFloor: "adaptive",
    scrollSpeed: 88,
    stream: t
  });
}
var EN0 = L({
  "RecordingWaveform.react.js"() {
    "use strict";

    E(), Rt();
  }
});
function IN0({
  isMicIconShowing: t,
  isMicReserved: e
}) {
  return t ? e ? "micHeldByCall" : "voiceInput" : "hint";
}
var Y6l,
  xN0 = L({
    "composerRealtimeVoiceMicHover.js"() {
      "use strict";

      E(), Y6l = "Voice chat is using the microphone";
    }
  });
import { useContext as DLg } from "./react-runtime/react/esm-index-production.js";
function ox() {
  return DLg(bvs);
}
function W3n() {
  const t = DLg(bvs);
  let e;
  try {
    e = t.workspace;
  } catch {
    e = void 0;
  }
  return e === void 0 ? void 0 : t;
}
var nBe = L({
  "use-workspace.react.js"() {
    "use strict";

    E(), lXt();
  }
});
import { useCallback as AN0 } from "./react-runtime/react/esm-index-production.js";
function y0s(t, e) {
  !wgd().has(e) || X6l.has(e) || (X6l.add(e), oei(new Ph(`[${t}] was passed the window-scoped service '${String(e)}'. Window-scoped services share one instance across every workspace in the window, so the workspace argument is meaningless; resolve them with useRequiredRootService / useOptionalRootService instead.`)));
}
function ji(t, e) {
  return y0s("useRequiredService", e), dg(t, e);
}
function Np(t, e) {
  if (y0s("useOptionalService", e), t !== void 0) return tA0(t, e);
}
function Qe(t) {
  "use no memo";

  const {
    workspace: e
  } = ox();
  return rag(e, t);
}
function RN0() {
  "use no memo";

  const {
    workspace: t
  } = ox();
  return AN0(e => rag(t, e), [t]);
}
function jh(t) {
  "use no memo";

  const e = W3n();
  if (e?.workspace !== void 0) return eA0(e.workspace, t);
}
function PN0(t) {
  Q6l.add(t);
}
function NLg(t, e, n, i) {
  if (i === void 0 || e !== i || Q6l.has(e)) return;
  let r = Z6l.get(e);
  r === void 0 && (r = new Set(), Z6l.set(e, r)), !r.has(n) && (r.add(n), console.warn(`[${t}] was passed the window's root workspace while resolving '${String(n)}'. Agent-scoped services must resolve from the agent's own workspace; for window-global services use useRequiredRootService / useOptionalRootService instead.`));
}
function FX(t, e) {
  "use no memo";

  y0s("useRequiredAgentWorkspaceService", e);
  const n = W3n();
  return NLg("useRequiredAgentWorkspaceService", t, e, n?.workspace), ji(t, e);
}
function $y(t, e) {
  "use no memo";

  y0s("useOptionalAgentWorkspaceService", e);
  const n = W3n();
  return t !== void 0 && NLg("useOptionalAgentWorkspaceService", t, e, n?.workspace), Np(t, e);
}
var X6l,
  Q6l,
  Z6l,
  Nc = L({
    "use-service.react.js"() {
      "use strict";

      E(), bi(), Un(), XRl(), nBe(), X6l = new Set(), Q6l = new WeakSet(), Z6l = new WeakMap();
    }
  });
import { c as J6l } from "./react-runtime/react/esm-compiler-runtime-production.js";