function Y6y(e) {
  const t = xr(),
    n = () => {
      t.cursorAuthenticationService.pay("pro");
    },
    [i, r] = $t(t.cursorAuthenticationService.isAuthenticated()),
    [s, o] = $t(!1);
  sn(() => {
    let li;
    const gr = es => {
      const Ra = es !== i();
      bh(() => {
        r(es), Ra && o(!!es);
      }), Ra && (li && (clearTimeout(li), li = void 0), es && (li = setTimeout(() => {
        o(!1);
      }, K6y)));
    };
    t.cursorAuthenticationService.addLoginChangedListener(gr), Rn(() => {
      t.cursorAuthenticationService.removeLoginChangedListener(gr), li && clearTimeout(li);
    });
  }), sn(() => {
    !i() || !s() || t.cursorAuthenticationService.reactiveMembershipType() !== Ji.FREE && o(!1);
  });
  const a = He(() => i() && t.cursorAuthenticationService.reactiveMembershipType() === Ji.FREE),
    c = He(() => t.reactiveStorageService.applicationUserPersistentStorage.useOpenAIKey ?? !1),
    l = He(() => a() && !c() && !s()),
    [u, h] = $t("idle");
  sn(() => {
    if (!l()) {
      h("idle");
      return;
    }
    let li = !1;
    h("checking"), yr(() => {
      t.cursorAuthenticationService.refreshMembership().then(() => {
        li || h(Z9y({
          membershipType: t.cursorAuthenticationService.membershipType(),
          hasResolvedTeamMembership: t.cursorAuthenticationService.hasResolvedTeamMembership(),
          teamId: t.cursorAuthenticationService.getTeamId()
        }) ? "confirmed-free" : "allow-full");
      }).catch(() => {
        li || h("allow-full");
      });
    }), Rn(() => {
      li = !0;
    });
  });
  const p = He(() => l() && u() === "confirmed-free"),
    {
      value: g,
      isIdentityReady: f
    } = Snp("free_user_composer_grok_picker_2026_07", "group", () => p()),
    v = He(() => Q9y({
      group: g(),
      isConfirmedFreeUser: p(),
      isStatsigIdentityReady: f()
    })),
    b = He(() => p() && !v()),
    y = He(() => t.cursorAuthenticationService.reactiveMembershipType() === Ji.EXPRESS),
    w = He(() => y() || v()),
    E = He(() => Dc.localMode || t.modelConfigService.isPrivateInferenceMode()),
    x = He(() => t.modelConfigService.getPrivateInferenceCatalog().kind === "loading"),
    [A, M] = $t(!1),
    {
      isEffortFirstActive: D,
      presentation: L
    } = QXp({
      isRestrictedModelPicker: () => w()
    }),
    O = He(() => J9y({
      isAuthSettling: s(),
      isPotentiallyFreeUserModelPickerLocked: l(),
      isFreeUserMembershipConfirmedToAllowFullPicker: u() === "allow-full",
      isRestrictedModelPicker: w()
    })),
    F = Bk(t.experimentService.getFeatureGateProperty("model_picker_max_badge")),
    H = iI("opt_devs_into_experimental_model_toggle"),
    {
      seenNewParameterValueKeys: B,
      onMarkNewParameterValueSeen: G,
      selectedDismissibleModelBadgeKeys: j,
      onMarkDismissibleModelBadgeSelected: q
    } = ksa(t.storageService),
    z = new V6y(),
    Y = p8n("model_picker_hover_options", A),
    Z = li => {
      CM_(t.modelConfigService, e.composerDataHandle(), !li, e.surface ?? "composer");
    },
    X = He(() => {
      const li = t.modelConfigService.getExperimentalModelCatalog(),
        {
          showToggle: gr,
          isEnabled: es
        } = wM_({
          gateEnabled: H(),
          catalog: li,
          optOut: e.composerDataHandle().data.modelConfig?.useExperimentalModelOptOut,
          suppressed: w()
        });
      if (gr) return {
        enabled: es,
        displayName: li.displayName,
        onEnabledChange: Z
      };
    });
  let K = [],
    Q = [];
  const te = He(() => {
      const li = e.surface ?? "composer",
        gr = t.modelConfigService.getAvailableDefaultModels(),
        es = t.reactiveStorageService.applicationUserPersistentStorage.aiSettings,
        Ra = es.modelOverrideEnabled ?? [],
        _c = es.modelOverrideDisabled ?? [];
      let ji = Tsa(gr, Ra, _c, E());
      return li === "background-composer" && (ji = E6y(ji)), nZp(ji, K) ? K : (K = ji, ji);
    }),
    ee = He(() => e.displayConfiguration ?? t.modelConfigService.getModelPickerDisplayConfiguration()),
    ne = He(() => {
      if ((e.surface ?? "composer") === "background-composer") return I6y;
    }),
    oe = He(() => _K_(te(), ne())),
    ce = He(() => m6y(te(), ee(), ne())),
    le = He(() => p6y(te(), ee(), ne())),
    ue = He(() => {
      const li = t.reactiveStorageService.applicationUserPersistentStorage;
      return k6y({
        hasAutoSpillover: li.hasAutoSpillover,
        hasTieredSelfServeTeamSpillover: li.hasTieredSelfServeTeamSpillover,
        membershipType: li.membershipType ?? t.cursorAuthenticationService.reactiveMembershipType()
      });
    }),
    de = He(() => D() && !w() && le() && O()),
    pe = X9o("model_picker_experiments", "promote_first_party_variant"),
    fe = He(() => O() && ce() && v6y(pe()) && !D()),
    me = He(() => fe() && Esa(pe()));
  sn(() => {
    !me() && !de() || !ue() || (t.cursorAuthenticationService.reactiveMembershipType(), t.usageDataService.addConsumer(), t.usageDataService.refetch(!1), Rn(() => {
      t.usageDataService.removeConsumer();
    }));
  });
  const Ce = He(() => {
      const li = t.usageDataService.planUsage();
      return {
        firstPartyPercentUsed: li?.autoPercentUsed,
        thirdPartyPercentUsed: li?.apiPercentUsed
      };
    }),
    ye = He(() => lZp(Ce())),
    ke = He(() => A() && me() && ue() && ye()),
    [Re, Ne] = $t("control");
  let Ke = !1;
  sn(() => {
    Ke || !ke() || !f() || (Ke = !0, yr(() => {
      Ne(t.experimentService.getExperimentParam(g6y, "group", {
        disableExposureLog: !1
      }));
    }));
  });
  const qe = He(() => ke() && f6y(Re()));
  Nj_("model_picker_experiments", "promote_first_party_variant", () => A() && ce() && O() && !D());
  const je = He(() => {
      const li = pe();
      return Esa(li) ? qe() ? C6y(Ce()) : cZp : li === "pinned_selection" ? _6y : b6y;
    }),
    it = He(() => ue() ? T6y(Ce()) : Isa),
    Ge = He(() => vK_(te(), de() ? it() : fe() ? je() : void 0)),
    Xe = He(() => {
      const li = ee();
      return fe() ? {
        ...li,
        routedModelViewConfig: {
          ...li.routedModelViewConfig,
          hideRoutedModelView: !0
        }
      } : li;
    }),
    Be = He(() => t.reactiveStorageService.applicationUserPersistentStorage.hasTokenBasedPricing === !0),
    dt = He(() => {
      if (w()) return !1;
      const li = e.surface ?? "composer";
      return li === "composer" ? !1 : e.enableMultiModel ?? li === "background-composer";
    }),
    et = He(() => {
      const li = e.surface ?? "composer",
        gr = t.modelConfigService;
      return li === "background-composer" ? gr.fixupModelConfigForCurrentFlag(gr.getModelConfig(li)) : gr.fixupModelConfigForCurrentFlag(e.composerDataHandle().data.modelConfig);
    }),
    Qe = He(() => e.enforceMaxMode ? !0 : v() ? e.surface === "background-composer" : et()?.maxMode ?? !1),
    lt = (li, gr) => iZp(li, gr, es => t.modelConfigService.getModelParameterPreferences(es)?.parameters, void 0, Qe()),
    xe = He(() => {
      const li = hr => tZp(hr, Q) ? Q : (Q = hr, hr),
        gr = et();
      if (!gr?.selectedModels || gr.selectedModels.length === 0) {
        if (gr?.modelName && gr.modelName !== "default") {
          let hr = gr.modelName;
          return hr.includes(",") && (hr = hr.split(",")[0]?.trim() || hr), hr = t.modelConfigService.resolveModelNameToCatalog(hr), li([{
            modelId: hr,
            count: 1,
            parameters: lt(hr, te())
          }]);
        }
        return li([]);
      }
      const es = jSr(gr.selectedModels).filter(hr => !(E() && hr.modelId === "default")),
        Ra = te(),
        _c = Qe(),
        ji = es.map(hr => {
          const Gi = t.modelConfigService.resolveModelNameToCatalog(hr.modelId);
          if (hr.parameters.length === 0) return {
            ...hr,
            modelId: Gi,
            parameters: []
          };
          const bs = Ra.find(Fa => Fa.name === Gi),
            qo = bs ? k1e(bs, hr.parameters, _c) : hr.parameters;
          return {
            ...hr,
            modelId: Gi,
            parameters: qo
          };
        });
      if (!dt()) {
        const [hr] = ji;
        return li(hr ? [{
          ...hr,
          count: 1
        }] : []);
      }
      return li(ji);
    }),
    rt = He(() => {
      const li = et();
      return te().find(es => es.name === "default") ? li?.modelName === "default" || li?.selectedModels?.[0]?.modelId === "default" : !1;
    }),
    Ue = (li, gr) => {
      const es = dt() ? li : li.slice(0, 1).map(Fa => ({
          ...Fa,
          count: 1
        })),
        Ra = e.surface ?? "composer",
        _c = CZp(Ra, es.length > 1),
        ji = e.composerDataHandle(),
        hr = ji.data.composerId,
        Gi = xsa(t.storageService);
      z.onSelectionChanged(te(), es, new Set(Gi), new Set(A6y(t.storageService, hr)));
      const bs = t.composerViewsService.getModelConfirmation(hr);
      let qo = !1;
      for (const Fa of es) {
        const ta = te().find(or => or.name === Fa.modelId);
        if (!ta) continue;
        const Ss = Kxn(ta, Fa.parameters);
        if (!Ss?.confirmationDialogue || Ss.confirmationDialogue.presentation === nPo.POST_PICKER_WARNING || Gi.includes(Ss.confirmationDialogue.key)) continue;
        const xn = {
            ...et()
          },
          An = (xn.selectedModels?.length ?? 0) > 1 || (xn.modelName?.includes(",") ?? !1),
          Jn = CZp(Ra, An);
        t.composerViewsService.setModelConfirmation(hr, {
          title: Ss.confirmationDialogue.title,
          body: Ss.confirmationDialogue.body,
          key: Ss.confirmationDialogue.key,
          blocksSubmission: Ss.confirmationDialogue.blocksSubmission,
          priorModelConfig: xn,
          priorSurface: Jn
        }), Lv(t.storageService, "pendingModelConfirmation", {
          composerId: hr,
          key: Ss.confirmationDialogue.key,
          title: Ss.confirmationDialogue.title,
          body: Ss.confirmationDialogue.body,
          blocksSubmission: Ss.confirmationDialogue.blocksSubmission,
          priorModelConfig: xn,
          priorSurface: Jn
        }), qo = !0;
        break;
      }
      !qo && bs && (t.composerViewsService.setModelConfirmation(hr, void 0), ph(t.storageService, "pendingModelConfirmation")?.composerId === hr && Lv(t.storageService, "pendingModelConfirmation", null)), bh(() => {
        const ta = {
          maxMode: e.enforceMaxMode ? !0 : v() ? _c === "background-composer" : gr,
          selectedModels: VSr(es)
        };
        t.modelConfigService.setModelConfigForComposer(ji, ta, _c, {
          updateGlobalConfig: !0
        });
      }), e.onSelectionChange?.();
    },
    mt = li => {
      li && (E() || w()) || (bh(() => {
        const gr = e.composerDataHandle(),
          es = e.surface ?? "composer",
          Ra = Qe(),
          _c = e.enforceMaxMode ? !0 : Ra;
        if (es === "composer" && t.analyticsService.trackEvent("composer.auto_toggled", {
          initialState: li ? "off" : "on"
        }), li) {
          const ji = et();
          if (!(ji?.modelName === "default" || ji?.selectedModels?.[0]?.modelId === "default")) {
            const Gi = {
              maxMode: _c,
              selectedModels: [{
                modelId: "default",
                parameters: []
              }]
            };
            t.modelConfigService.setModelConfigForComposer(gr, Gi, es, {
              updateGlobalConfig: !0
            });
          }
          return;
        }
        if (!li) {
          const ji = et();
          if (ji?.modelName === "default" || ji?.selectedModels?.[0]?.modelId === "default") {
            const Gi = te(),
              bs = Gi.find(qo => qo.name !== "default");
            if (bs) {
              const qo = lt(bs.name, Gi),
                Fa = Xxn(bs, Ra),
                Ss = {
                  maxMode: e.enforceMaxMode || Fa?.isMaxMode ? !0 : Ra,
                  selectedModels: [{
                    modelId: bs.name,
                    parameters: qo
                  }]
                };
              t.modelConfigService.setModelConfigForComposer(gr, Ss, es, {
                updateGlobalConfig: !0
              });
            }
          }
        }
      }), e.onSelectionChange?.());
    },
    at = li => {
      e.enforceMaxMode || w() || (bh(() => {
        const gr = e.composerDataHandle(),
          es = e.surface ?? "composer";
        t.modelConfigService.setModelConfigForComposer(gr, {
          maxMode: li
        }, es, {
          updateGlobalConfig: !0
        });
      }), e.onSelectionChange?.());
    },
    Je = li => {
      e.onHandleReady?.(li);
    },
    [ht, Ot] = $t(!1),
    Tt = li => {
      Ot(li);
    },
    Wt = () => {
      e.onClose?.();
    },
    Ht = (li, gr) => {
      t.modelConfigService.setModelParameterPreferences(li, gr);
    },
    Pt = li => {
      t.modelConfigService.clearModelParameterPreferences(li);
    },
    Kt = He(() => {
      const li = t.modelConfigService.getAllModelParameterPreferences(),
        gr = {};
      for (const [es, Ra] of Object.entries(li)) gr[es] = Ra?.parameters;
      return gr;
    }),
    gt = () => {
      t.commandService.executeCommand(cR, "models");
    },
    st = He(() => e.enforceMaxMode || Be() || w() ? !1 : !t.reactiveStorageService.applicationUserPersistentStorage.oneTimeSettings.hasAcceptedMaxModeConfirmation),
    tt = He(() => g7n({
      hideMaxToggle: w() || Be(),
      isLocalMode: Dc.localMode,
      isMaxModeRequired: !1,
      shouldConfirmMaxMode: st()
    })),
    St = He(() => !Be() && !w() && F() && Qe()),
    kt = He(() => t.cursorAuthenticationService.reactiveMembershipType() === Ji.ENTERPRISE),
    bt = t.usageLimitPolicyStatusService.status,
    Bt = CXt(R7e, "group"),
    Xt = iI("limit_hit_ui_kill_switch"),
    tn = He(() => xa_({
      group: Bt(),
      killSwitch: Xt(),
      isEnterprise: kt(),
      isDevOverride: bt()?.isDevOverride === !0
    })),
    ln = He(() => {
      if (tn()) return ja_(bt());
    }),
    an = He(() => tn() && Wa_(bt())),
    [pn, In] = $t(!1),
    Nn = He(() => ln() === void 0 && !an() ? void 0 : bt() ?? void 0);
  sn(() => {
    Nn() !== void 0 && (t.usageDataService.addConsumer(), t.usageDataService.refetch(!1), Rn(() => {
      t.usageDataService.removeConsumer();
    }));
  });
  const Ln = He(() => PSr(t.usageDataService.nextUpgrade())),
    Ni = He(() => dXp(Ln(), t.cursorAuthenticationService.membershipType())),
    Hi = He(() => {
      if (Nn() === void 0) return;
      const li = Ni(),
        gr = lsa(t.cursorAuthenticationService.membershipType());
      return {
        title: NBy(li),
        description: LBy(li, gr),
        ctaLabel: "Get More Usage",
        onGetMoreUsage: () => In(!0)
      };
    }),
    Qn = () => {
      t.reactiveStorageService.setApplicationUserPersistentStorage("oneTimeSettings", "hasAcceptedMaxModeConfirmation", !0);
    },
    Bn = () => {
      t.openerService.open("https://cursor.com/docs/models", {
        openExternal: !0
      });
    },
    {
      showHover: Ti,
      hideHover: cr
    } = eQ({
      delay: 300,
      additionalClasses: ["chat-hover-tooltip"]
    }),
    _r = UN(_Wt),
    Qr = UN(rHi),
    Dr = He(() => {
      const li = xe();
      if (li.length === 0) return;
      const gr = te();
      for (const es of li) {
        const Ra = gr.find(ji => ji.name === es.modelId);
        if (!Ra) continue;
        const _c = Ra.parameterDefinitions.find(ji => ji.isCycleableByHotkey && k6s(ji) > 1);
        if (_c) return _c.name;
      }
    }),
    si = He(() => {
      const li = U_u(Xe(), te());
      if (li !== void 0) return li;
      const gr = _r(),
        es = Qr(),
        Ra = Dr();
      let _c = "Switch Model";
      return gr && (_c += ` (${gr})`), Ra && es && (_c += ` \xB7 Cycle ${Ra} (${es})`), _c;
    }),
    Pr = li => {
      if (M(li), !li) return;
      z.onPickerOpened(), (e.surface ?? "composer") === "composer" && t.analyticsService.trackEvent("composer.model_picker_opened", {
        currentModelSelected: z6y(xe())
      });
      const es = e.composerDataHandle().data.composerId,
        Ra = t.composerViewsService.getModelConfirmation(es);
      Ra && t.analyticsService.trackEvent("composer.model_confirmation_dialog.model_picker_reopened", {
        composerId: es,
        key: Ra.key
      });
    },
    Tr = () => {
      const li = z.onPickerClosed();
      li !== void 0 && (R6y(t.storageService, {
        conversationId: e.composerDataHandle().data.composerId,
        warningKey: li.key
      }), e.onPostPickerModelWarningRequest?.(li)), e.onClose?.();
    },
    wr = He(() => dt() && xe().length > 1);
  sn(() => {
    if (!Dc.localMode) return;
    const li = et();
    (li?.modelName === "default" || li?.selectedModels?.[0]?.modelId === "default") && yr(() => {
      const es = te(),
        Ra = es.find(Gi => Gi.name !== "default");
      if (Ra === void 0) return;
      const _c = lt(Ra.name, es),
        ji = e.composerDataHandle(),
        hr = e.surface ?? "composer";
      t.modelConfigService.setModelConfigForComposer(ji, {
        maxMode: !1,
        selectedModels: [{
          modelId: Ra.name,
          parameters: _c
        }]
      }, hr, {
        updateGlobalConfig: !0
      });
    });
  });
  const gs = He(() => gK_({
      allocation: b() ? "locked_picker" : void 0,
      eligible: b(),
      onUpgradeClick: n
    })),
    Er = _Et("free_user_locked_model_2026_05", "variant", () => b() && f()),
    so = He(() => b() ? eZp(Er()) : eZp("control")),
    ss = He(() => {
      if (gs().kind === "locked") return {
        displayName: so().displayName
      };
    }),
    ra = He(() => ss() !== void 0);
  sn(() => {
    ra() && (yr(() => {
      e.onHandleReady?.({
        open: () => Ot(!0)
      });
    }), Rn(() => {
      yr(() => {
        Ot(!1), e.onHandleReady?.(null);
      });
    }));
  }), sn(() => {
    if (!b()) return;
    const li = so();
    yr(() => {
      const gr = e.composerDataHandle(),
        es = et(),
        Ra = es?.selectedModels?.[0]?.modelId ?? es?.modelName,
        _c = es?.selectedModels?.[0]?.parameters ?? [],
        ji = Ra === li.modelId,
        hr = li.parameters.every(bs => _c.some(qo => qo.id === bs.id && qo.value === bs.value)),
        Gi = (es?.maxMode ?? !1) === li.maxMode;
      ji && hr && Gi || t.modelConfigService.setModelConfigForComposer(gr, {
        modelName: li.legacyModelName,
        maxMode: li.maxMode,
        selectedModels: [{
          modelId: li.modelId,
          parameters: li.parameters.map(bs => ({
            id: bs.id,
            value: bs.value
          }))
        }]
      }, e.surface ?? "composer", {
        updateGlobalConfig: !0
      });
    });
  }), sn(() => {
    if (!w()) return;
    const li = K9y(te(), xe().map(gr => gr.modelId));
    li !== void 0 && yr(() => {
      const gr = e.composerDataHandle(),
        es = et(),
        Ra = X9y({
          selection: li,
          currentModelConfig: es
        }),
        _c = v() && es?.maxMode === !0,
        ji = v() ? t6y({
          selection: li,
          shouldApplySelection: Ra,
          shouldDisableStaleMaxMode: _c,
          shouldLockMaxMode: (e.enforceMaxMode ?? !1) || e.surface === "background-composer"
        }) : Ra ? wsa(li) : void 0;
      ji !== void 0 && t.modelConfigService.setModelConfigForComposer(gr, ji, e.surface ?? "composer", {
        updateGlobalConfig: !0
      });
    });
  }), sn(() => {
    E() || w() || !tn() || !an() || yr(() => {
      const li = et(),
        gr = li?.selectedModels?.[0]?.modelId,
        es = gr === void 0 || gr === "default";
      li?.modelName === "default" && es || (t.modelConfigService.setModelConfigForComposer(e.composerDataHandle(), {
        modelName: "default",
        selectedModels: [{
          modelId: "default",
          parameters: []
        }]
      }, e.surface ?? "composer", {
        updateGlobalConfig: !0
      }), e.onSelectionChange?.());
    });
  });
  const Vo = li => {
    const es = (e.surface ?? "composer") === "background-composer" ? "background_composer" : "composer";
    Csa(t.analyticsService, es, li, {
      maxMode: et()?.maxMode ?? !1,
      chatGenerationUUID: e.composerDataHandle().data.latestChatGenerationUUID ?? ""
    });
  };
  return (() => {
    var li = q6y();
    return li.addEventListener("mouseleave", () => {
      cr();
    }), li.addEventListener("mouseenter", gr => {
      Ti(gr, si());
    }), li.style.setProperty("min-width", "0"), li.style.setProperty("overflow", "hidden"), Fe(li, _e(Dt, {
      get when() {
        return ra();
      },
      get fallback() {
        return _e(aj, {
          reactComponent: KSr,
          get reactProps() {
            return {
              models: te(),
              initialSelections: xe(),
              initialMultiModelMode: wr(),
              pickerResetKey: wr() ? "multi" : "single",
              initialAutoMode: rt(),
              initialMaxMode: Qe(),
              onSelectionChange: Ue,
              onAutoModeChange: mt,
              onMaxModeChange: at,
              onParameterPreferencesChange: Ht,
              savedModelParameters: Kt(),
              seenNewParameterValueKeys: B(),
              onMarkNewParameterValueSeen: G,
              selectedDismissibleModelBadgeKeys: j(),
              onMarkDismissibleModelBadgeSelected: q,
              enableMultiModel: dt(),
              placement: e.placement,
              onHandleReady: Je,
              onOpenChange: Pr,
              onClose: Tr,
              selectionFocusTarget: "host",
              onAddModels: w() ? void 0 : gt,
              defaultVisibleModelIds: oe(),
              onClearParameterPreferences: Pt,
              freeUserPolicy: gs(),
              showMaxBadgeInTrigger: St(),
              triggerAlertLabel: ln(),
              showTriggerAlertIcon: an(),
              isModelCatalogLoading: x(),
              presentation: L(),
              limitHitViewModel: Hi(),
              maxModeControlPolicy: tt(),
              showModelOptionsOnHover: Y(),
              disableModelParameterEditing: w(),
              onMaxModeConfirmed: Qn,
              onViewPricing: Bn,
              displayConfiguration: Xe(),
              promotedSectionLayout: Ge(),
              onInteraction: Vo,
              experimentalModelToggle: X(),
              hideAutoToggle: E() || w(),
              hideSearchBar: w()
            };
          },
          get portalRoot() {
            return t.portalElement;
          },
          style: {
            "min-width": 0,
            overflow: "hidden"
          }
        });
      },
      get children() {
        return _e(aj, {
          reactComponent: a6y,
          get reactProps() {
            return {
              onUpgradeClick: n,
              placement: e.placement === "bottom-end" ? "top-end" : e.placement === "bottom-start" ? "top-start" : e.placement ?? "top-start",
              displayName: ss()?.displayName,
              title: ss()?.title,
              subtitle: ss()?.subtitle,
              buttonLabel: ss()?.buttonLabel,
              showLockIcon: ss()?.showLockIcon,
              open: ht(),
              onOpenChange: Tt,
              onCloseComplete: Wt
            };
          },
          get portalRoot() {
            return t.portalElement;
          }
        });
      }
    }), null), Fe(li, _e(Dt, {
      get when() {
        return Nn();
      },
      children: gr => _e(aj, {
        reactComponent: pXp,
        get reactProps() {
          return {
            analyticsService: t.analyticsService,
            cursorAuthenticationService: t.cursorAuthenticationService,
            notificationService: t.notificationService,
            onOpenChange: In,
            open: pn(),
            reactiveStorageService: t.reactiveStorageService,
            unifiedSkuBilling: LSr(t),
            status: gr(),
            surface: "classic",
            upgradeTarget: Ln(),
            usageLimitPolicyStatusService: t.usageLimitPolicyStatusService
          };
        },
        get portalRoot() {
          return t.portalElement;
        }
      })
    }), null), li;
  })();
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), Ar(), ho(), ea(), D1t(), Sae();
var X6y = Et('<button class=voice-settings-dropdown-trigger title="Voice settings"><i>'),
  Z6y = () => {
    const e = xr(),
      [t, n, i] = yae(),
      [r, s] = $t("bottom-left"),
      [o, a] = jF(e.storageService, "voiceInputLanguage"),
      c = p => {
        a(p), i();
      },
      l = () => {
        const p = {};
        Object.entries(snr).forEach(([f, v]) => {
          const b = v.name.split("(")[0].trim();
          p[b] || (p[b] = []), p[b].push({
            code: f,
            name: v.name
          });
        });
        const g = [];
        return Object.entries(p).forEach(([f, v]) => {
          f === "English" ? g.push({
            code: "en-US",
            name: "English"
          }) : v.length === 1 ? g.push({
            code: v[0].code,
            name: f
          }) : g.push(...v);
        }), g.sort((f, v) => f.name.localeCompare(v.name));
      },
      u = He(() => {
        const p = l(),
          g = o() ?? ywt,
          f = p.map(({
            code: v,
            name: b
          }) => ({
            id: v,
            title: b,
            onClick: () => c(v),
            showType: g === v || v === "en-US" && g.startsWith("en-") ? "check" : void 0
          }));
        return [{
          type: "items",
          items: [{
            id: "auto-detect",
            title: "Auto-Detect",
            onClick: () => c(ywt),
            showType: g === ywt ? "check" : void 0
          }]
        }, {
          type: "divider"
        }, {
          type: "items",
          items: f
        }];
      }),
      h = p => {
        const f = p.currentTarget.getBoundingClientRect(),
          v = f.top < e.window.innerHeight / 2;
        s(v ? "top-left" : "bottom-left"), n({
          x: f.left,
          y: v ? f.bottom + 4 : f.top - 4
        });
      };
    return [(() => {
      var p = X6y(),
        g = p.firstChild;
      return p.addEventListener("click", h), Dn(() => Ki(g, Ft.asClassName(Oe.chevronDown))), p;
    })(), Wr(() => Wr(() => !!t())() && _e(iSe, {
      get position() {
        return t();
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
I(), mi();
import { jsx as Q6y } from "./react-runtime/react/esm-jsx-runtime-production.js";
function J6y({
  stream: e
}) {
  return Q6y(MMn, {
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
    stream: e
  });
}
I();
var TZp = "Voice chat is using the microphone";
function e4y({
  isMicIconShowing: e,
  isMicReserved: t
}) {
  return e ? t ? "micHeldByCall" : "voiceInput" : "hint";
}
I(), uP(), Ec(), Rae();
import { useLayoutEffect as EZp } from "./react-runtime/react/esm-index-production.js";
I(), Ehr(), A7o();
function t4y(e) {
  return e !== void 0 && e !== "idle" && e !== "error";
}
function n4y({
  agent: e,
  isReadOnly: t,
  dictationHoldsMic: n,
  createsDraft: i = !1
}) {
  return e.canHold && !t && !n && (!e.isDraft || i) && !e.isClaudeCode && !e.isSubagent && !e.isOwnedByDifferentTeamMember && !e.isArchived;
}
function i4y(e, t, n) {
  e.start({
    agentId: t.id,
    agentName: t.name()
  }, $hp(t.conversation(), x7o), n);
}
I(), mi(), I();
var Kjn = {},
  IZp;
function r4y() {
  if (IZp) return Kjn;
  IZp = 1, Object.defineProperty(Kjn, "__esModule", {
    value: !0
  }), Kjn.styleq = void 0;
  var e = new WeakMap(),
    t = "$$css";
  function n(r) {
    var s, o, a;
    return r != null && (s = r.disableCache === !0, o = r.disableMix === !0, a = r.transform), function () {
      for (var l = [], u = "", h = null, p = "", g = s ? null : e, f = new Array(arguments.length), v = 0; v < arguments.length; v++) f[v] = arguments[v];
      for (; f.length > 0;) {
        var b = f.pop();
        if (!(b == null || b === !1)) {
          if (Array.isArray(b)) {
            for (var y = 0; y < b.length; y++) f.push(b[y]);
            continue;
          }
          var w = a != null ? a(b) : b;
          if (w.$$css != null) {
            var E = "";
            if (g != null && g.has(w)) {
              var x = g.get(w);
              x != null && (E = x[0], p = x[2], l.push.apply(l, x[1]), g = x[3]);
            } else {
              var A = [];
              for (var M in w) {
                var D = w[M];
                if (M === t) {
                  var L = w[M];
                  L !== !0 && (p = p ? L + "; " + p : L);
                  continue;
                }
                typeof D == "string" || D === null ? l.includes(M) || (l.push(M), g != null && A.push(M), typeof D == "string" && (E += E ? " " + D : D)) : console.error("styleq: ".concat(M, " typeof ").concat(String(D), ' is not "string" or "null".'));
              }
              if (g != null) {
                var O = new WeakMap();
                g.set(w, [E, A, p, O]), g = O;
              }
            }
            E && (u = u ? E + " " + u : E);
          } else if (o) h == null && (h = {}), h = Object.assign({}, w, h);else {
            var F = null;
            for (var H in w) {
              var B = w[H];
              B !== void 0 && (l.includes(H) || (B != null && (h == null && (h = {}), F == null && (F = {}), F[H] = B), l.push(H), g = null));
            }
            F != null && (h = Object.assign(F, h));
          }
        }
      }
      var G = [u, h, p];
      return G;
    };
  }
  var i = Kjn.styleq = n();
  return i.factory = n, Kjn;
}
var s4y = r4y();
function tce(...e) {
  const [t, n, i] = s4y.styleq(e),
    r = {};
  return t != null && t !== "" && (r.className = t), n != null && Object.keys(n).length > 0 && (r.style = n), i != null && i !== "" && (r["data-style-src"] = i), r;
}
var xbC = Object.freeze({});
import { jsx as YSr } from "./react-runtime/react/esm-jsx-runtime-production.js";
function xZp({
  onClick: e,
  variant: t,
  isExpanded: n,
  size: i = "md"
}) {
  const r = tce(W$t({
    variant: t ?? "expanded",
    isExpanded: n ?? !1,
    size: i,
    state: "active",
    color: void 0
  }));
  return YSr(Zh, {
    content: YSr(cy, {
      title: "Start voice chat"
    }),
    placement: "top",
    children: YSr("button", {
      "aria-label": "Start voice chat",
      className: ri("ui-prompt-input-submit-button", r.className),
      "data-component": "realtime-voice-start",
      "data-size": i,
      "data-state": "active",
      onClick: e,
      style: {
        ...r.style
      },
      type: "button",
      children: YSr(ki, {
        "aria-hidden": !0,
        name: "waveform",
        size: "base"
      })
    })
  });
}
I(), mne(), ea(), Ec(), Rae();
import { useCallback as aat } from "./react-runtime/react/esm-index-production.js";
var Yjn = {
  phase: "idle"
};
function o4y() {
  const e = b0(pne),
    t = aat(() => e?.getState() ?? Yjn, [e]),
    n = zx(e?.onDidChangeState, t);
  return {
    service: e,
    state: n
  };
}
function a4y(e) {
  const t = b0(pne),
    n = aat(() => {
      const i = t?.getState() ?? Yjn;
      return i.phase !== "idle" && i.agent.agentId === e;
    }, [e, t]);
  return zx(t?.onDidChangeState, n);
}
function c4y(e) {
  const t = aat(() => e.getTrayState(), [e]);
  return zx(e.onDidChangeTrayState, t);
}
function XSr(e) {
  return e.phase === "connecting" || e.phase === "live";
}
function l4y(e, t) {
  return e === void 0 || t === void 0 ? e === t : e.agentId === t.agentId && e.agentName === t.agentName && e.connectedAtMs === t.connectedAtMs;
}
function u4y() {
  const e = b0(pne),
    t = aat(() => {
      const n = e?.getState() ?? Yjn;
      if (XSr(n)) return {
        agentId: n.agent.agentId,
        agentName: n.agent.agentName,
        connectedAtMs: n.phase === "live" ? n.connectedAtMs : void 0
      };
    }, [e]);
  return zx(e?.onDidChangeState, t, {
    isEqual: l4y
  });
}
function d4y(e) {
  const t = aat(() => {
    const n = e.getState();
    return XSr(n) && n.muted;
  }, [e]);
  return zx(e.onDidChangeState, t);
}
function h4y(e) {
  const t = b0(pne),
    n = aat(() => {
      const i = t?.getState() ?? Yjn;
      return XSr(i) && i.agent.agentId === e;
    }, [e, t]);
  return zx(t?.onDidChangeState, n);
}
function AZp() {
  const e = b0(pne),
    t = aat(() => XSr(e?.getState() ?? Yjn), [e]);
  return zx(e?.onDidChangeState, t);
}
function p4y() {
  const e = b0(vLe),
    t = aat(() => t4y(e?.getState().status), [e]);
  return zx(e?.onStateChanged, t);
}
import { jsx as RZp } from "./react-runtime/react/esm-jsx-runtime-production.js";
function m4y({
  agent: e,
  isIdleEmpty: t,
  onIsPrimaryChange: n
}) {
  const i = p4y(),
    r = n4y({
      agent: e,
      isReadOnly: !1,
      dictationHoldsMic: i
    });
  return !pZt(THe, r) || !r ? null : RZp(g4y, {
    agent: e,
    isIdleEmpty: t,
    onIsPrimaryChange: n
  });
}
function g4y({
  agent: e,
  isIdleEmpty: t,
  onIsPrimaryChange: n
}) {
  const i = qi(pne),
    r = AZp(),
    s = t && !r;
  return EZp(() => {
    n(s);
  }, [s, n]), EZp(() => () => n(!1), [n]), s ? RZp(xZp, {
    onClick: () => i4y(i, e),
    size: "sm"
  }) : null;
}
I(), I(), ti(), Ct(), we(), Mn(), Kw(), kZ(), gFo(), L1(), Ks(), sae(), rl(), y7o();
var Dsa = class {
  constructor(e, t, n, i) {
    this.composerDataService = e, this.surface = "ide", this.onDidEndCloudTurn = It.None, this.services = {
      composerDataService: e,
      composerChatService: t,
      backgroundWorkService: n,
      experimentService: i
    };
  }
  async acquire(e) {
    const t = await this.composerDataService.getComposerHandleById(e);
    if (!(t === void 0 || !MZp(t))) return new f4y(t, this.services);
  }
  hasPendingCloudApproval() {
    return !1;
  }
};
Dsa = re([C(0, Qs), C(1, $R), C(2, Zq), C(3, zr)], Dsa);
function MZp(e) {
  return !WG(e.data);
}
var f4y = class extends Ee {
  constructor(e, t) {
    super(), this.composerDataHandle = e, this.services = t;
    const n = e.composerId,
      i = {
        backgroundWorkService: t.backgroundWorkService,
        composerId: n,
        experimentService: t.experimentService
      },
      r = new zd(qor(e.data, i)),
      s = new zd(e.data.isArchived === !0);
    this.header = {
      id: n,
      source: "local",
      status: r,
      isArchived: s
    }, this._register(en(kD(o => {
      const a = mFo(t.backgroundWorkService);
      return sn(() => {
        a();
        const c = t.composerDataService.getComposerDataIfLoadedReactive(n);
        c !== void 0 && (r.set(qor(c, i)), s.set(c.isArchived === !0));
      }), o;
    })));
  }
  get isDisposed() {
    return this._store.isDisposed || this.services.composerDataService.getHandleIfLoaded(this.composerDataHandle.composerId) !== this.composerDataHandle;
  }
  ensureConversationBodies(e) {
    return this.services.composerDataService.ensureBubbleBodies(this.composerDataHandle, e);
  }
  submitMessage(e, t) {
    return this.services.composerChatService.submitChatMaybeAbortCurrent(this.composerDataHandle.composerId, e, {
      forceBubbleId: t.forceBubbleId,
      ignoreQueuing: t.forceSubmit,
      modifierKeyStatus: t.modifierKeyStatus,
      preferSteer: t.preferSteer,
      sentByVoiceCall: t.sentByVoiceCall,
      onDidSendRequest: t.onDidSendRequest,
      contextOverride: t.context,
      ...vOh(t)
    });
  }
};
un(_7o, Dsa, 1, 1);
function v4y(e) {
  const t = e.data;
  return {
    id: t.composerId,
    isDraft: t.fullConversationHeadersOnly.length === 0,
    isSubagent: o7(t),
    isClaudeCode: !1,
    isOwnedByDifferentTeamMember: !1,
    isArchived: t.isArchived === !0,
    canHold: MZp(e),
    name: () => e.data.name ?? "Untitled",
    conversation: () => e.data.fullConversationHeadersOnly
  };
}