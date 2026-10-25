function G9y(e) {
  const t = xr(),
    [n] = jF(t.storageService, "planExecUseChatModel"),
    [i, r] = $t({
      type: "modes"
    }),
    s = He(() => e.availableModels.find(fe => fe.name === OH)),
    o = He(() => e.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE === "cmd-k" ? !1 : s()?.namedModelSectionIndex === 0),
    a = He(() => {
      const fe = new Set((e.selectedModelId ?? "").split(","));
      return fe.size === 1 && fe.has(OH);
    }),
    c = He(() => {
      const me = (e.selectedModelId ?? "").split(",").filter(Ce => !!Ce);
      return new Set(me);
    }),
    l = yr(c),
    u = Oe.brain,
    h = () => e.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE === "background-composer",
    [p, g] = $t(""),
    [f, v] = $t(void 0),
    [b, y] = $t(!1),
    [w, E] = $t(!1),
    [x, A] = $t(void 0);
  let M;
  const D = () => {
      M !== void 0 && (clearTimeout(M), M = void 0);
    },
    L = () => {
      w() || x() === void 0 && (z(), A(!1), D(), M = window.setTimeout(() => {
        E(!0), A(void 0), M = void 0;
      }, H9y));
    },
    O = () => {
      t.analyticsService.trackEvent("composer.auto_toggled", {
        initialState: "on",
        modelUnchangedShowNamedModels: !0
      }), L();
    };
  Rn(() => {
    D();
  });
  const F = He(() => o() ? a() && !w() && p() === "" : !1),
    [H, B] = $t(!1);
  sn(() => {
    H() && B(!1);
  });
  const G = fe => fe ? fe.includes(",") ? !0 : t.modelConfigService.doesModelSupportThinking(fe) : !1,
    j = () => {
      const fe = Z();
      return fe && fe.getBoundingClientRect().left < 250 ? Al.RIGHT : Al.LEFT;
    },
    {
      showMenuHover: q,
      hideMenuHover: z,
      MenuHoverPortal: Y
    } = xlr({
      delay: 10,
      position: j,
      compact: !1
    }),
    [Z, X] = $t(null),
    [K, Q] = $t(void 0),
    te = (fe, me) => {
      if (!me) return fe;
      const Ce = Xq(me);
      return fe.map(ye => {
        const {
          score: ke,
          labelMatch: Re
        } = Bbe({
          label: ye.label
        }, Ce, !0, kse, {});
        return {
          mode: ye,
          score: ke,
          labelMatch: Re
        };
      }).filter(ye => ye.score > 0).sort((ye, ke) => ke.score - ye.score).map(ye => ({
        ...ye.mode,
        labelMatch: ye.labelMatch
      }));
    },
    ee = fe => `composer-mode-${e.dropdownId}-${fe}`,
    ne = fe => {
      const me = fe.filter(Ce => Ce.id !== OH && t.modelConfigService.doesModelSupportMaxMode(Ce.id));
      return me.length > 0 ? me[0].id : void 0;
    },
    oe = fe => {
      const me = fe.filter(Ce => Ce.id !== OH && t.modelConfigService.doesModelSupportNonMaxMode(Ce.id));
      return me.length > 0 ? me[0].id : OH;
    },
    ce = (fe, me) => {
      if (e.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE === "plan-execution" && (n() ?? !0)) {
        e.onSelectMaxMode(me);
        return;
      }
      if (me) {
        const ke = e.selectedModelId;
        if (!(!a() && t.modelConfigService.doesModelSupportMaxMode(ke))) {
          const Ne = ne(fe);
          Ne && e.onSelectModel(Ne);
        }
      } else {
        const ke = e.selectedModelId;
        if (!(!a() && t.modelConfigService.doesModelSupportNonMaxMode(ke))) {
          const Ne = oe(fe);
          e.onSelectModel(Ne);
        }
      }
      e.onSelectMaxMode(me);
    },
    [le, ue] = $t(e.initialShowMaxConfirmation || !1),
    de = He(() => {
      if (le()) return [{
        id: "max-mode-confirmation",
        type: "custom",
        content: _e(N9y, {
          onClose: () => {
            ue(!1);
          },
          onConfirm: () => {
            const ye = e.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE || "composer";
            t.modelConfigService.setModelConfig(ye, {
              maxMode: !0
            });
            const Re = K();
            if (Q(void 0), Re) {
              e.onSelectModel(Re);
              return;
            }
            const Ne = e.availableModels.map(Ke => ({
              id: Ke.name,
              title: Ke.name
            }));
            ce(Ne, !0);
          }
        })
      }];
      const fe = () => {
          let ye = [];
          const ke = e.selectedModelId,
            Re = dt => {
              const et = dt.name,
                Qe = dt.status,
                lt = dt.clientDisplayName ?? et,
                xe = Ssa(lt),
                rt = t.modelConfigService.doesModelSupportAgent(et),
                Ue = G(et),
                mt = Qe !== wtt.UNSPECIFIED,
                at = e.isInMaxMode ? dt.tooltipDataForMaxMode : dt.tooltipData;
              let Je;
              at?.icon && (Je = at.icon.length > 1 ? Ft.fromId(at.icon) : at.icon), Je = mt ? Oe.warningTwo : Je;
              const ht = Je ? `${Ft.isThemeIcon(Je) ? Ft.asClassName(Je) : ""} !opacity-60` : void 0,
                Ot = e.isInMaxMode,
                Tt = !t.modelConfigService.doesModelSupportNonMaxMode(et),
                Wt = h() && dt.isRecommendedForBackgroundComposer === !0,
                Ht = dt.variants?.[0]?.tagline?.trim(),
                Pt = dt.namedModelSectionIndex === 0 && !!Ht && !F();
              let Kt;
              Wt ? Kt = "Recommended" : Tt ? Kt = "MAX Only" : Kt = Je;
              const gt = e.composerDataHandle,
                st = e.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE;
              let tt;
              if (st === "background-composer") {
                const bt = t.modelConfigService.getModelConfig(st);
                tt = bt?.modelName && bt.modelName !== "" ? bt.modelName : OH;
              } else tt = gt?.data.modelConfig?.modelName ?? "";
              const kt = tt.split(",").map(bt => bt.trim()).filter(bt => bt.length > 0).filter(bt => bt === et).length;
              return {
                id: et,
                title: e.transformModel?.(xe) ?? xe,
                showType: e.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE && e.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE !== "composer" && e.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE !== "background-composer" ? et === ke ? "check" : void 0 : kt > 0 || et === ke ? "check" : void 0,
                onClick: bt => P9y({
                  isMaxOnly: Tt,
                  isMaxModeActive: !!Ot,
                  modelName: et,
                  vsContext: t,
                  displayMode: i,
                  setPendingMaxOnlyModel: Q,
                  setShowConfirmation: ue,
                  close: () => e.close(),
                  onSelectModel: e.onSelectModel,
                  onSelectMaxMode: e.onSelectMaxMode
                })(bt),
                _supportsAgent: rt,
                _supportsThinking: Ue,
                _supportsMaxMode: dt.supportsMaxMode,
                _serializableTitle: () => xe,
                onMouseEnter: at ? bsa(q, at) : void 0,
                onFocus: at ? bsa(q, at) : void 0,
                onMouseLeave: z,
                onBlur: z,
                subTitle: Kt,
                subTitleClass: Tt ? "opacity-[0.60] !text-[12px]" : ht,
                isDisabled: Qe === wtt.DISABLED,
                isRecommendedForBackgroundComposer: dt.isRecommendedForBackgroundComposer,
                backgroundComposerSortOrder: dt.backgroundComposerSortOrder,
                namedModelSectionIndex: dt.namedModelSectionIndex,
                tagline: dt.tagline,
                customSubTitle: (() => {
                  var bt = B9y(),
                    Bt = bt.firstChild;
                  return Fe(Bt, _e(Dt, {
                    when: Ue,
                    get children() {
                      var Xt = KXp();
                      return Xt.style.setProperty("line-height", "1"), Xt.style.setProperty("vertical-align", "middle"), Dn(() => Ki(Xt, `order-0 !mr-[2px] !text-[10px] opacity-60 ${Ft.asClassName(u)}`)), Xt;
                    }
                  }), null), Fe(Bt, _e(Dt, {
                    when: Pt,
                    get children() {
                      var Xt = O9y();
                      return Bs(Xt, "title", Ht), Fe(Xt, Ht), Xt;
                    }
                  }), null), Fe(bt, _e(Dt, {
                    when: kt > 1,
                    get children() {
                      var Xt = F9y(),
                        tn = Xt.firstChild;
                      return Xt.style.setProperty("line-height", "1"), Fe(Xt, kt, tn), Xt;
                    }
                  }), null), bt;
                })()
              };
            },
            Ne = e.availableModels.map(Re),
            Ke = h() && !b() && p() === "";
          let qe = Ke ? Ne.filter(dt => dt.isRecommendedForBackgroundComposer === !0 || l.has(dt.id)) : Ne;
          Ke && Ne.length > qe.length && (qe = [...qe, {
            id: "show-all-models",
            title: "Show all models\u2026",
            class: "cursor-pointer opacity-[0.60] !text-[12px]",
            onClick: () => y(!0)
          }]), h() && (qe = qe.filter(dt => dt.id !== OH));
          const je = h();
          qe.sort((dt, et) => {
            if (dt.id === OH) return -1;
            if (et.id === OH) return 1;
            if (je) {
              const Qe = dt.backgroundComposerSortOrder !== void 0,
                lt = et.backgroundComposerSortOrder !== void 0;
              if (Qe && lt) return dt.backgroundComposerSortOrder - et.backgroundComposerSortOrder;
              if (Qe !== lt) return Qe ? -1 : 1;
              const xe = dt.isRecommendedForBackgroundComposer === !0,
                rt = et.isRecommendedForBackgroundComposer === !0;
              if (xe !== rt) return xe ? -1 : 1;
            }
            return 0;
          });
          const it = qe.some(dt => dt._supportsMaxMode),
            Ge = e.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE,
            Xe = Ge === "plan-execution" ? n() ?? !0 : !1;
          if (Ge === "plan-execution") {
            const et = (e.composerDataHandle?.data.modelConfig ?? t.modelConfigService.getModelConfig("composer")).modelName || OH,
              lt = e.availableModels.find(Ue => Ue.name === et)?.clientDisplayName ?? et,
              xe = lt.toLowerCase() === OH ? "Auto" : lt;
            qe = [{
              id: "use-chat-model",
              title: xe,
              subTitle: "Agent model",
              preventSubTitleShrink: !0,
              showType: Xe ? "check" : void 0,
              _serializableTitle: () => `${xe} agent model`,
              onClick: () => {
                e.onSelectModel("use-chat-model"), e.close();
              }
            }, ...qe];
          }
          if (qe.length === 0) ye.push({
            type: "message",
            message: "No models found"
          });else {
            const dt = qe.find(lt => lt.id === OH),
              et = dt !== void 0 && p() === "" && a(),
              Qe = D9y({
                isMaxEnabled: h() ? !0 : e.isInMaxMode,
                onMaxChange: lt => {
                  ce(qe, lt);
                },
                enforceMaxMode: e.enforceMaxMode,
                isDisabled: h() || !it,
                setShowConfirmation: ue,
                reactiveStorageService: t.reactiveStorageService,
                openerService: t.openerService
              });
            if (h()) e.hideMaxMode || (ye.push({
              type: "items",
              items: [Qe]
            }), ye.push({
              type: "divider"
            })), ye.push({
              type: "items",
              items: qe
            });else if (dt !== void 0) {
              const lt = e.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE || "composer",
                rt = o() && (w() || !a() || p() !== ""),
                Ue = () => {
                  const mt = qe.filter(Je => Je.namedModelSectionIndex !== void 0),
                    at = [...new Set(mt.map(Je => Je.namedModelSectionIndex))].sort((Je, ht) => Je - ht);
                  at.forEach((Je, ht) => {
                    const Ot = mt.filter(Tt => Tt.namedModelSectionIndex === Je);
                    Ot.length !== 0 && (ye.push({
                      type: "items",
                      items: Ot
                    }), ht < at.length - 1 && ye.push({
                      type: "divider"
                    }));
                  });
                };
              if (F()) ye.push({
                type: "items",
                items: [{
                  ...dt,
                  titleRightIcon: () => _e(Vjn, {
                    isSelected: () => x() ?? a()
                  }),
                  showType: void 0,
                  description: dt?.tagline,
                  onClick: O,
                  onMouseEnter: void 0,
                  onFocus: void 0,
                  onMouseLeave: void 0,
                  onBlur: void 0
                }]
              });else if (rt) {
                const mt = [Qe];
                !e.hideMaxMode && mt.length > 0 && (ye.push({
                  type: "items",
                  items: mt
                }), ye.push({
                  type: "divider"
                })), Ue();
              } else ye.push({
                type: "items",
                items: [x9y(a, e.onSelectModel, e.availableModels.map(mt => mt.name), !0, lt), ...(!et && !e.hideMaxMode ? [Qe] : [])]
              }), et || (ye.push({
                type: "divider"
              }), Ue());
            } else e.hideMaxMode || (ye.push({
              type: "items",
              items: [Qe]
            }), ye.push({
              type: "divider"
            })), ye.push({
              type: "items",
              items: qe
            });
          }
          const Be = p().toLowerCase().replaceAll("-", "");
          if (Be) {
            ye = ye.map(Qe => (Qe.type === "items" && (Qe.items = Qe.items.map(lt => {
              const {
                score: xe,
                labelMatch: rt
              } = Bbe({
                label: lt._serializableTitle ? lt._serializableTitle() : lt.title
              }, Xq(Be), !0, kse, {});
              return {
                ...lt,
                labelMatch: rt,
                _score: xe
              };
            }).filter(lt => lt._score > 0).sort((lt, xe) => xe._score - lt._score)), Qe)).filter(Qe => !!Qe && (Qe.type === "items" ? Qe.items.length !== 0 : !0)), ye = ye.filter((Qe, lt) => Qe.type === "divider" ? lt === 0 || ye[lt - 1].type !== "divider" : !0);
            const dt = ye[0];
            dt && dt.type === "divider" && (ye = ye.slice(1));
            const et = ye[ye.length - 1];
            et && et.type === "divider" && (ye = ye.slice(0, -1)), ye.length === 0 && ye.push({
              type: "message",
              message: "No models found"
            });
          }
          return (!a() || w() === !0) && (qe.some(et => et.id !== OH) && ye.push({
            type: "divider"
          }), ye.push({
            type: "items",
            items: [{
              id: "open-model-settings",
              title: "Add Models",
              showType: "chevronRight",
              class: "!text-[10px]",
              onClick: () => {
                t.commandService.executeCommand(cR, "models"), e.close();
              }
            }]
          })), ye;
        },
        me = () => {
          const ye = p().toLowerCase(),
            ke = [];
          let Re = te(e.modes, ye).map(Ne => {
            const Ke = t.composerModesService.getModeDescription(Ne.id),
              qe = Ne.isDisabled === !0,
              je = qe && Ne.disabledReason ? Ne.disabledReason : Ke,
              it = je ? bsa(q, {
                primaryText: je,
                secondaryText: !qe && Ne.label === "Agent" ? "Recommended" : void 0,
                secondaryWarningText: !1
              }, Ne.id) : void 0;
            return {
              title: Ne.label,
              subTitle: Ne.keybinding,
              preventSubTitleShrink: !0,
              id: ee(Ne.id),
              subTitleClass: `keybinding-font-settings ${Ne.id === e.selectedModeId ? "opacity-60" : "opacity-40"}`,
              icon: Ne.icon,
              showType: Ne.id === e.selectedModeId ? "check" : void 0,
              class: "[&_*]:!cursor-pointer",
              onClick: () => {
                if (qe) return;
                const Ge = e.composerDataHandle ? t.composerDataService.getComposerData(e.composerDataHandle) : void 0;
                Ne.id !== e.selectedModeId && t.analyticsService.trackEvent("composer.mode_switched", {
                  entrypoint: "dropdown",
                  fromModeId: e.selectedModeId,
                  toModeId: Ne.id,
                  model: e.selectedModelId,
                  composerId: Ge?.composerId,
                  invocationID: Ge?.latestChatGenerationUUID
                }), Ne.id === "plan" && t.analyticsService.trackEvent("composer.plan_mode.entry_point", {
                  entrypoint: "dropdown",
                  model: e.selectedModelId,
                  composerId: Ge?.composerId,
                  invocationID: Ge?.latestChatGenerationUUID
                }), e.onSelectMode(Ne.id), e.close();
              },
              onFocus: it,
              onBlur: z,
              onMouseEnter: qe ? it : void 0,
              onMouseLeave: qe ? z : void 0,
              isDisabled: qe,
              labelMatch: Ne.labelMatch,
              _modeId: Ne.id
            };
          });
          return Re.length === 0 && e.shouldAllowSearchMode ? ke.push({
            type: "message",
            message: "No modes found"
          }) : ke.push({
            type: "items",
            items: Re
          }), e.shouldShowModelToggleInMain && (ke.push({
            type: "divider"
          }), ke.push({
            type: "items",
            items: [{
              id: "composer-mode-models-hint",
              title: Ssa(e.selectedModelId),
              subTitle: `${Di ? "\u2318\u2325" : "\u2303\u2387"}/`,
              showType: "chevronRight",
              onClick: () => {
                r({
                  type: "models"
                }), g("");
              }
            }]
          })), ke;
        },
        Ce = i();
      switch (Ce.type) {
        case "models":
          return fe();
        case "modes":
          return me();
        default:
          {
            const ye = Ce;
            throw new Error(`Unknown display type: ${ye}`);
          }
      }
    });
  sn(() => {
    const fe = () => {
        if (e.isDropdownShowing) {
          const ye = te(e.modes, p()).filter(ke => !ke.isDisabled);
          if (ye.length > 0) {
            const Re = (ye.findIndex(Ke => Ke.id === e.selectedModeId) + 1) % ye.length,
              Ne = ye[Re];
            Ne && (e.onSelectMode(Ne.id), v(ee(Ne.id)));
          }
        }
      },
      me = t.composerViewsService.onTriggerModeMenu(fe);
    Rn(() => {
      me.dispose();
    });
  });
  const pe = He(() => e.role !== "bottom" && !e.forceAbsolute);
  return [_e(iSe, {
    get id() {
      return e.dropdownId;
    },
    get shouldMountInPortal() {
      return e.shouldMountInPortal;
    },
    get maxHeight() {
      return Wr(() => i().type === "models" && !e.shouldShowModelToggleInMain)() ? 250 + (le() ? 26 : 0) : 250;
    },
    get isRelative() {
      return pe();
    },
    get position() {
      return e.position;
    },
    get "data-testid"() {
      return e["data-testid"];
    },
    onClose: fe => {
      y(!1), B(!0), D(), A(void 0), e.close(!!fe), E(!1);
    },
    setInternalMenuDomRef: fe => {
      X(fe);
    },
    get sections() {
      return de();
    },
    get shouldShowInput() {
      return Wr(() => e.shouldShowSearch !== !1 && i().type !== "modes")() && !le();
    },
    get searchTerm() {
      return p();
    },
    onSearchTermChange: g,
    get selectedId() {
      return f();
    },
    onSelectedIdChange: v,
    get inputPlaceholder() {
      return e.searchPlaceholder ?? (i().type === "models" ? "Search models" : "Search");
    },
    get enablePrefixMatching() {
      return i().type === "modes";
    },
    get nonBlockingRoot() {
      return `#${i().type === "models" && !e.shouldShowModelToggleInMain ? e.uniqueModelDropdownId : e.dropdownId}`;
    },
    nonBlockingDirection: "vertical",
    marginToNonBlockingRoot: 3,
    get anchor() {
      return e.anchor;
    },
    get width() {
      return Wr(() => i().type === "models" && !e.shouldShowModelToggleInMain)() ? o() ? 213 : 183 : 140;
    },
    get initialFocusSectionIndex() {
      return i().type === "models" ? 1 : 0;
    },
    get style() {
      return {
        ...e.style,
        ...(i().type === "models" || i().type === "modes" ? {
          "min-width": o() ? "183px" : "170px"
        } : {})
      };
    }
  }), _e(Y, {})];
}
function j9y(e) {
  const t = xr(),
    n = He(() => e.disabledModeToggleReason !== void 0),
    [i, r] = jF(t.storageService, "planExecUseChatModel"),
    [s, o, a] = yae(),
    c = vYo(),
    l = He(() => e.leftAccessory?.()),
    u = () => {
      a(), e.setIsDropdownShowing?.(!1), A();
    };
  sn(xv(() => c?.containerDimensions()?.width, () => {
    u();
  }));
  const h = He(() => e.modes.find(F => F.id === e.selectedModeId)),
    p = He(() => e.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE ?? "composer"),
    g = He(() => p() === "background-composer"),
    f = S9y({
      specificModelField: p
    }),
    v = () => e.hardcodedModelDetails,
    b = He(() => {
      const F = v();
      return !F || e.onModelChange !== void 0 ? f.availableModels() : [{
        name: F.modelName ?? OH,
        clientDisplayName: F.modelName ?? OH,
        status: wtt.UNSPECIFIED,
        supportsMaxMode: F.maxMode ?? !1
      }];
    }),
    y = He(() => {
      const F = v();
      return F ? F.modelName ?? OH : f.currentPersistentModel();
    }),
    w = He(() => {
      const F = v();
      if (F) return !!F.maxMode;
      if (g()) return !0;
      const H = e.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE;
      if (H && H !== "composer" && H !== "background-composer") return f.currentMaxMode();
      if (e.composerDataHandle) {
        const B = e.composerDataHandle.data.modelConfig?.maxMode;
        if (B !== void 0) return B;
      }
      return f.currentMaxMode();
    });
  sn(() => {
    if (!g()) return;
    let F = !0;
    f.currentMaxMode() !== F && (t.modelConfigService.setMaxMode(F, p()), e.composerDataHandle && t.modelConfigService.setModelConfigForComposer(e.composerDataHandle, {
      maxMode: F
    }));
  });
  const E = He(() => {
      const F = e.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE;
      if (F && F !== "composer" && F !== "background-composer") return y();
      const H = e.composerDataHandle?.data.modelConfig?.modelName;
      if (e.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE !== "background-composer" && H && H !== "") return H;
      const B = y();
      return e.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE === "background-composer" && t.composerLogService.debug("[DEBUG currentModel READ background-composer]", {
        result: B,
        configFromService: t.modelConfigService.getModelConfig("background-composer"),
        composerHandleModel: e.composerDataHandle?.data.modelConfig?.modelName
      }), B;
    }),
    {
      showHover: x,
      hideHover: A
    } = eQ({
      delay: 300,
      additionalClasses: ["chat-hover-tooltip"]
    });
  sn(F => {
    const H = s();
    return !H && F && u(), H;
  });
  const M = F => F.endsWith("-thinking") ? F.replace("-thinking", "") : F === "gpt-3.5-turbo" ? "gpt-3.5" : F,
    D = UN(bWt);
  let L;
  const O = He(() => e.role !== "bottom" && !e.forceAbsolute);
  return (() => {
    var F = U9y(),
      H = L;
    return typeof H == "function" ? ou(H, F) : L = F, F.style.setProperty("max-width", "100%"), Fe(F, _e(Dt, {
      when: !His,
      get children() {
        return _e(Dt, {
          get when() {
            return h();
          },
          children: B => (() => {
            var G = $9y(),
              j = G.firstChild;
            return Boe(G, Fk({
              get id() {
                return e.uniqueDropdownId;
              },
              get style() {
                return {
                  display: "flex",
                  gap: "2px",
                  "font-size": "12px",
                  "align-items": "center",
                  "line-height": "1.4",
                  "min-width": 0,
                  "max-width": "100%",
                  padding: "2px 4px 2px 8px",
                  "border-radius": "24px",
                  "flex-shrink": 0,
                  cursor: n() ? "default" : "pointer",
                  "padding-right": n() && !e.hideModelabel && B().label ? "10px" : void 0,
                  ...e.modeButtonStyle
                };
              },
              get class() {
                return `composer-unified-dropdown !border-none !rounded-full ${n() ? "disabled" : ""}`;
              },
              get "data-mode"() {
                return e.selectedModeId;
              }
            }, () => n() ? {
              onMouseEnter: q => {
                !s() && e.disabledModeToggleReason && x(q, W9y(e.disabledModeToggleReason));
              },
              onMouseLeave: () => {
                A();
              }
            } : {
              onClick: q => {
                if (s()) {
                  u();
                  return;
                }
                A();
                const z = q.currentTarget.getBoundingClientRect(),
                  Y = L?.getBoundingClientRect();
                Y && (O() ? e.role === "bottom" ? o({
                  x: -6,
                  y: -3
                }) : o({
                  x: -6,
                  y: Y.height + 3
                }) : e.role === "bottom" ? o({
                  x: z.left - 6,
                  y: z.top - 3
                }) : o({
                  x: z.left - 6,
                  y: z.bottom + 3
                }), e.setIsDropdownShowing?.(!0));
              },
              onMouseEnter: q => {
                if (!s()) {
                  const z = D();
                  x(q, z ? `Switch Agent Mode (${z})` : "Switch Agent Mode");
                }
              },
              onMouseLeave: () => {
                A();
              }
            }), !1, !0), j.style.setProperty("display", "flex"), j.style.setProperty("align-items", "center"), j.style.setProperty("gap", "4px"), j.style.setProperty("min-width", "0"), j.style.setProperty("max-width", "100%"), j.style.setProperty("overflow", "hidden"), Fe(j, _e(Dt, {
              get when() {
                return B().icon;
              },
              children: q => (() => {
                var z = ysa();
                return z.style.setProperty("font-size", "16px"), z.style.setProperty("flex-shrink", "0"), z.style.setProperty("width", "16px"), z.style.setProperty("height", "16px"), z.style.setProperty("display", "flex"), z.style.setProperty("align-items", "center"), z.style.setProperty("justify-content", "center"), z.style.setProperty("opacity", "0.5"), (Ho ? "18px" : void 0) != null ? z.style.setProperty("line-height", Ho ? "18px" : void 0) : z.style.removeProperty("line-height"), Dn(() => Ki(z, Ft.asClassName(q()))), z;
              })()
            }), null), Fe(j, _e(Dt, {
              get when() {
                return !e.hideModelabel && B().label && !e.shouldHideAgentLabel;
              },
              get children() {
                var q = ysa();
                return q.style.setProperty("min-width", "0"), q.style.setProperty("max-width", "100%"), q.style.setProperty("overflow", "hidden"), q.style.setProperty("text-overflow", "ellipsis"), q.style.setProperty("white-space", "nowrap"), (Di ? void 0 : "16px") != null ? q.style.setProperty("line-height", Di ? void 0 : "16px") : q.style.removeProperty("line-height"), q.style.setProperty("display", "flex"), q.style.setProperty("align-items", "center"), q.style.setProperty("gap", "0px"), q.style.setProperty("height", "16px"), q.style.setProperty("font-weight", "400"), Fe(q, _e(Dt, {
                  get when() {
                    return !e.hideModelabel && B().label && !e.shouldHideAgentLabel;
                  },
                  get children() {
                    var z = KXp();
                    return z.style.setProperty("opacity", "0.8"), z.style.setProperty("max-width", "120px"), z.style.setProperty("overflow", "hidden"), (Di ? void 0 : "16px") != null ? z.style.setProperty("height", Di ? void 0 : "16px") : z.style.removeProperty("height"), (Di ? void 0 : "1.2") != null ? z.style.setProperty("line-height", Di ? void 0 : "1.2") : z.style.removeProperty("line-height"), z.style.setProperty("text-overflow", "ellipsis"), z.style.setProperty("white-space", "nowrap"), z.style.setProperty("min-width", "0"), Fe(z, () => B().label), z;
                  }
                })), q;
              }
            }), null), Fe(G, _e(Dt, {
              get when() {
                return !n();
              },
              get children() {
                var q = ysa();
                return q.style.setProperty("font-size", "14px"), q.style.setProperty("flex-shrink", "0"), q.style.setProperty("opacity", "0.5"), Dn(() => Ki(q, Ft.asClassName(e.shouldFlipChevron ? Oe.chevronUp : Oe.chevronDown))), q;
              }
            }), null), G;
          })()
        });
      }
    }), null), Fe(F, _e(Dt, {
      get when() {
        return l();
      },
      children: B => B()
    }), null), Fe(F, _e(Dt, {
      get when() {
        return s();
      },
      children: B => _e(G9y, {
        get position() {
          return B();
        },
        get shouldMountInPortal() {
          return O() ? !1 : e.shouldMountInPortal;
        },
        get composerDataHandle() {
          return e.composerDataHandle;
        },
        get bubbleId() {
          return e.bubbleId;
        },
        get anchor() {
          return e.anchorOverride ?? (e.anchorBelow !== void 0 ? e.anchorBelow ? "top-left" : "bottom-left" : e.role === "bottom" ? "bottom-left" : "top-left");
        },
        onSelectMode: G => {
          e.onSelectMode(G);
        },
        onSelectModel: G => {
          const j = e.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE;
          if (j === "background-composer" && t.composerLogService.debug("[DEBUG onSelectModel background-composer]", {
            selectedId: G,
            specificField: j,
            currentConfigBefore: t.modelConfigService.getModelConfig("background-composer"),
            composerHandleModelBefore: e.composerDataHandle?.data.modelConfig?.modelName
          }), j === "plan-execution" && G === "use-chat-model") {
            r(!0), u();
            return;
          }
          const q = y();
          if (t.analyticsService.trackEvent("composer.model_selected", {
            fromModel: q,
            toModel: G,
            maxMode: w(),
            chatGenerationUUID: e.composerDataHandle?.data.latestChatGenerationUUID ?? ""
          }), t.analyticsService.trackEvent("model_picker.interaction", {
            action: "model_selected",
            pickerSource: "ide_legacy",
            useModelParameters: !1,
            modelId: G,
            parameters: "[]"
          }), e.hardcodedModelDetails && e.onModelChange) {
            e.onModelChange(G, w());
            return;
          }
          if (j === "plan-execution" && G !== "use-chat-model" && r(!1), j && j !== "background-composer") {
            t.commandService.executeCommand(b_n, G, j);
            return;
          }
          const z = j || "composer";
          t.modelConfigService.setModelConfig(z, {
            modelName: G
          }), e.composerDataHandle && (!j || j === "background-composer") && t.modelConfigService.setModelConfigForComposer(e.composerDataHandle, {
            modelName: G
          }, z), j === "background-composer" && t.composerLogService.debug("[DEBUG onSelectModel background-composer AFTER]", {
            selectedId: G,
            currentConfigAfter: t.modelConfigService.getModelConfig("background-composer"),
            composerHandleModelAfter: e.composerDataHandle?.data.modelConfig?.modelName
          });
        },
        close: G => {
          G || e.onCloseIgnoreClick?.(), e.onClose?.(), u();
        },
        get availableModels() {
          return b();
        },
        get selectedModelId() {
          const G = E() || OH;
          return e.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE === "plan-execution" && (i() ?? !0) ? "use-chat-model" : G;
        },
        get isInMaxMode() {
          return w();
        },
        get enforceMaxMode() {
          return e.enforceMaxMode;
        },
        onSelectMaxMode: G => {
          if (e.hardcodedModelDetails && e.onModelChange) {
            e.onModelChange(y() || OH, G);
            return;
          }
          const j = e.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE;
          if (!g()) {
            const q = j || "composer";
            e.composerDataHandle ? t.modelConfigService.setModelConfigForComposer(e.composerDataHandle, {
              maxMode: G
            }, q, {
              updateGlobalConfig: !0
            }) : t.modelConfigService.setMaxMode(G, q);
          }
        },
        get modes() {
          return e.modes;
        },
        get selectedModeId() {
          return e.selectedModeId;
        },
        get shouldShowModelToggleInMain() {
          return e.shouldCollapseModelToggleIn;
        },
        get dropdownId() {
          return e.uniqueDropdownId;
        },
        get uniqueModelDropdownId() {
          return e.uniqueModelDropdownId;
        },
        transformModel: M,
        shouldAllowSearchMode: !0,
        get isDropdownShowing() {
          return e.isDropdownShowing;
        },
        get nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE() {
          return p();
        },
        get initialShowMaxConfirmation() {
          return e.initialShowMaxConfirmation;
        },
        get hideMaxMode() {
          return e.hideMaxMode;
        },
        get role() {
          return e.role;
        },
        get shouldShowSearch() {
          return e.shouldShowSearch;
        },
        get searchPlaceholder() {
          return e.searchPlaceholder;
        }
      })
    }), null), F;
  })();
}
h9(), RPo(), I(), Ve(), Ve(), Ve(), irr(), mi(), ti(), xo(), hm(), Yy(), I(), I(), mi(), sd();
var YXp = [];
function XXp(e, t) {
  const n = ph(e, "seenNewParameterValueKeys") ?? YXp,
    i = jgv(n, t);
  i !== void 0 && Lv(e, "seenNewParameterValueKeys", i);
}
function ZXp(e, t) {
  const n = ph(e, "selectedDismissibleModelBadgeKeys") ?? YXp,
    i = Lpu(n, t);
  i !== void 0 && Lv(e, "selectedDismissibleModelBadgeKeys", i);
}
function ksa(e) {
  const [t] = jF(e, "seenNewParameterValueKeys"),
    [n] = jF(e, "selectedDismissibleModelBadgeKeys");
  return {
    seenNewParameterValueKeys: t,
    onMarkNewParameterValueSeen: i => XXp(e, i),
    selectedDismissibleModelBadgeKeys: n,
    onMarkDismissibleModelBadgeSelected: i => ZXp(e, i)
  };
}
sd(), qp(), Hnt(), Wnt(), $N(), _Do(), v0(), ho(), wae(), Tg(), I(), ti(), Yy(), $N(), ho(), nIe();
function QXp({
  isRestrictedModelPicker: e = () => !1
}) {
  const t = xr(),
    n = Bk(t.effortFirstModelPickerAssignmentService.variant),
    i = X9o("model_picker_experiments", "effort_first_compact_model_ids"),
    r = He(() => $up(n())),
    s = He(() => Wup({
      active: r() && !e(),
      compactModelIds: i()
    }));
  return {
    isEffortFirstActive: r,
    presentation: s
  };
}
Cae(), I();
var JXp = {
    modelId: "default",
    parameters: [],
    legacyModelName: "default",
    displayName: "Auto",
    maxMode: !1
  },
  V9y = {
    modelId: "composer-2.5",
    parameters: [{
      id: "fast",
      value: "true"
    }],
    legacyModelName: "composer-2.5-fast",
    displayName: "Composer 2.5 Fast",
    maxMode: !1
  },
  q9y = {
    modelId: "composer-2.5",
    parameters: [{
      id: "fast",
      value: "false"
    }],
    legacyModelName: "composer-2.5",
    displayName: "Composer 2.5",
    maxMode: !1
  },
  z9y = {
    modelId: "grok-4.6",
    parameters: [{
      id: "effort",
      value: "medium"
    }, {
      id: "fast",
      value: "false"
    }],
    legacyModelName: "cursor-grok-4.6-medium",
    displayName: "Cursor Grok 4.6 Medium",
    maxMode: !1
  };