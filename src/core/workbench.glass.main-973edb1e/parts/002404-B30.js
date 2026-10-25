function B30(t) {
  const e = as(),
    [n] = c7(e.storageService, "planExecUseChatModel"),
    [i, r] = Yt({
      type: "modes"
    }),
    s = vt(() => t.availableModels.find(ce => ce.name === GV)),
    o = vt(() => t.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE === "cmd-k" ? !1 : s()?.namedModelSectionIndex === 0),
    a = vt(() => {
      const ce = new Set((t.selectedModelId ?? "").split(","));
      return ce.size === 1 && ce.has(GV);
    }),
    l = vt(() => {
      const ae = (t.selectedModelId ?? "").split(",").filter(de => !!de);
      return new Set(ae);
    }),
    c = ws(l),
    u = yt.brain,
    d = () => t.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE === "background-composer",
    [h, p] = Yt(""),
    [f, g] = Yt(void 0),
    [_, b] = Yt(!1),
    [y, S] = Yt(!1),
    [k, w] = Yt(void 0);
  let T;
  const I = () => {
      T !== void 0 && (clearTimeout(T), T = void 0);
    },
    A = () => {
      y() || k() === void 0 && (H(), w(!1), I(), T = window.setTimeout(() => {
        S(!0), w(void 0), T = void 0;
      }, PNg));
    },
    P = () => {
      e.analyticsService.trackEvent("composer.auto_toggled", {
        initialState: "on",
        modelUnchangedShowNamedModels: !0
      }), A();
    };
  Zn(() => {
    I();
  });
  const M = vt(() => o() ? a() && !y() && h() === "" : !1),
    [N, O] = Yt(!1);
  jn(() => {
    N() && O(!1);
  });
  const U = ce => ce ? ce.includes(",") ? !0 : e.modelConfigService.doesModelSupportThinking(ce) : !1,
    j = () => {
      const ce = z();
      return ce && ce.getBoundingClientRect().left < 250 ? $u.RIGHT : $u.LEFT;
    },
    {
      showMenuHover: $,
      hideMenuHover: H,
      MenuHoverPortal: W
    } = Nvs({
      delay: 10,
      position: j,
      compact: !1
    }),
    [z, K] = Yt(null),
    [G, Y] = Yt(void 0),
    Q = (ce, ae) => {
      if (!ae) return ce;
      const de = qB(ae);
      return ce.map(ue => {
        const {
          score: pe,
          labelMatch: me
        } = mV({
          label: ue.label
        }, de, !0, F8, {});
        return {
          mode: ue,
          score: pe,
          labelMatch: me
        };
      }).filter(ue => ue.score > 0).sort((ue, pe) => pe.score - ue.score).map(ue => ({
        ...ue.mode,
        labelMatch: ue.labelMatch
      }));
    },
    X = ce => `composer-mode-${t.dropdownId}-${ce}`,
    ee = ce => {
      const ae = ce.filter(de => de.id !== GV && e.modelConfigService.doesModelSupportMaxMode(de.id));
      return ae.length > 0 ? ae[0].id : void 0;
    },
    te = ce => {
      const ae = ce.filter(de => de.id !== GV && e.modelConfigService.doesModelSupportNonMaxMode(de.id));
      return ae.length > 0 ? ae[0].id : GV;
    },
    ie = (ce, ae) => {
      if (t.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE === "plan-execution" && (n() ?? !0)) {
        t.onSelectMaxMode(ae);
        return;
      }
      if (ae) {
        const pe = t.selectedModelId;
        if (!(!a() && e.modelConfigService.doesModelSupportMaxMode(pe))) {
          const fe = ee(ce);
          fe && t.onSelectModel(fe);
        }
      } else {
        const pe = t.selectedModelId;
        if (!(!a() && e.modelConfigService.doesModelSupportNonMaxMode(pe))) {
          const fe = te(ce);
          t.onSelectModel(fe);
        }
      }
      t.onSelectMaxMode(ae);
    },
    [re, se] = Yt(t.initialShowMaxConfirmation || !1),
    oe = vt(() => {
      if (re()) return [{
        id: "max-mode-confirmation",
        type: "custom",
        content: Ie(L30, {
          onClose: () => {
            se(!1);
          },
          onConfirm: () => {
            const ue = t.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE || "composer";
            e.modelConfigService.setModelConfig(ue, {
              maxMode: !0
            });
            const me = G();
            if (Y(void 0), me) {
              t.onSelectModel(me);
              return;
            }
            const fe = t.availableModels.map(be => ({
              id: be.name,
              title: be.name
            }));
            ie(fe, !0);
          }
        })
      }];
      const ce = () => {
          let ue = [];
          const pe = t.selectedModelId,
            me = De => {
              const Re = De.name,
                Me = De.status,
                Fe = De.clientDisplayName ?? Re,
                we = E6l(Fe),
                $e = e.modelConfigService.doesModelSupportAgent(Re),
                Le = U(Re),
                qe = Me !== Syt.UNSPECIFIED,
                Ue = t.isInMaxMode ? De.tooltipDataForMaxMode : De.tooltipData;
              let Pe;
              Ue?.icon && (Pe = Ue.icon.length > 1 ? ni.fromId(Ue.icon) : Ue.icon), Pe = qe ? yt.warningTwo : Pe;
              const Oe = Pe ? `${ni.isThemeIcon(Pe) ? ni.asClassName(Pe) : ""} !opacity-60` : void 0,
                Je = t.isInMaxMode,
                it = !e.modelConfigService.doesModelSupportNonMaxMode(Re),
                rt = d() && De.isRecommendedForBackgroundComposer === !0,
                Ke = De.variants?.[0]?.tagline?.trim(),
                nt = De.namedModelSectionIndex === 0 && !!Ke && !M();
              let ze;
              rt ? ze = "Recommended" : it ? ze = "MAX Only" : ze = Pe;
              const ct = t.composerDataHandle,
                ht = t.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE;
              let xe;
              if (ht === "background-composer") {
                const Ne = e.modelConfigService.getModelConfig(ht);
                xe = Ne?.modelName && Ne.modelName !== "" ? Ne.modelName : GV;
              } else xe = ct?.data.modelConfig?.modelName ?? "";
              const He = xe.split(",").map(Ne => Ne.trim()).filter(Ne => Ne.length > 0).filter(Ne => Ne === Re).length;
              return {
                id: Re,
                title: t.transformModel?.(we) ?? we,
                showType: t.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE && t.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE !== "composer" && t.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE !== "background-composer" ? Re === pe ? "check" : void 0 : He > 0 || Re === pe ? "check" : void 0,
                onClick: Ne => M30({
                  isMaxOnly: it,
                  isMaxModeActive: !!Je,
                  modelName: Re,
                  vsContext: e,
                  displayMode: i,
                  setPendingMaxOnlyModel: Y,
                  setShowConfirmation: se,
                  close: () => t.close(),
                  onSelectModel: t.onSelectModel,
                  onSelectMaxMode: t.onSelectMaxMode
                })(Ne),
                _supportsAgent: $e,
                _supportsThinking: Le,
                _supportsMaxMode: De.supportsMaxMode,
                _serializableTitle: () => we,
                onMouseEnter: Ue ? l0s($, Ue) : void 0,
                onFocus: Ue ? l0s($, Ue) : void 0,
                onMouseLeave: H,
                onBlur: H,
                subTitle: ze,
                subTitleClass: it ? "opacity-[0.60] !text-[12px]" : Oe,
                isDisabled: Me === Syt.DISABLED,
                isRecommendedForBackgroundComposer: De.isRecommendedForBackgroundComposer,
                backgroundComposerSortOrder: De.backgroundComposerSortOrder,
                namedModelSectionIndex: De.namedModelSectionIndex,
                tagline: De.tagline,
                customSubTitle: (() => {
                  var Ne = xNg(),
                    tt = Ne.firstChild;
                  return je(tt, Ie(Bt, {
                    when: Le,
                    get children() {
                      var ot = I6l();
                      return ot.style.setProperty("line-height", "1"), ot.style.setProperty("vertical-align", "middle"), Wn(() => Lr(ot, `order-0 !mr-[2px] !text-[10px] opacity-60 ${ni.asClassName(u)}`)), ot;
                    }
                  }), null), je(tt, Ie(Bt, {
                    when: nt,
                    get children() {
                      var ot = ENg();
                      return So(ot, "title", Ke), je(ot, Ke), ot;
                    }
                  }), null), je(Ne, Ie(Bt, {
                    when: He > 1,
                    get children() {
                      var ot = INg(),
                        gt = ot.firstChild;
                      return ot.style.setProperty("line-height", "1"), je(ot, He, gt), ot;
                    }
                  }), null), Ne;
                })()
              };
            },
            fe = t.availableModels.map(me),
            be = d() && !_() && h() === "";
          let ge = be ? fe.filter(De => De.isRecommendedForBackgroundComposer === !0 || c.has(De.id)) : fe;
          be && fe.length > ge.length && (ge = [...ge, {
            id: "show-all-models",
            title: "Show all models\u2026",
            class: "cursor-pointer opacity-[0.60] !text-[12px]",
            onClick: () => b(!0)
          }]), d() && (ge = ge.filter(De => De.id !== GV));
          const _e = d();
          ge.sort((De, Re) => {
            if (De.id === GV) return -1;
            if (Re.id === GV) return 1;
            if (_e) {
              const Me = De.backgroundComposerSortOrder !== void 0,
                Fe = Re.backgroundComposerSortOrder !== void 0;
              if (Me && Fe) return De.backgroundComposerSortOrder - Re.backgroundComposerSortOrder;
              if (Me !== Fe) return Me ? -1 : 1;
              const we = De.isRecommendedForBackgroundComposer === !0,
                $e = Re.isRecommendedForBackgroundComposer === !0;
              if (we !== $e) return we ? -1 : 1;
            }
            return 0;
          });
          const Ee = ge.some(De => De._supportsMaxMode),
            ye = t.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE,
            Te = ye === "plan-execution" ? n() ?? !0 : !1;
          if (ye === "plan-execution") {
            const Re = (t.composerDataHandle?.data.modelConfig ?? e.modelConfigService.getModelConfig("composer")).modelName || GV,
              Fe = t.availableModels.find(Le => Le.name === Re)?.clientDisplayName ?? Re,
              we = Fe.toLowerCase() === GV ? "Auto" : Fe;
            ge = [{
              id: "use-chat-model",
              title: we,
              subTitle: "Agent model",
              preventSubTitleShrink: !0,
              showType: Te ? "check" : void 0,
              _serializableTitle: () => `${we} agent model`,
              onClick: () => {
                t.onSelectModel("use-chat-model"), t.close();
              }
            }, ...ge];
          }
          if (ge.length === 0) ue.push({
            type: "message",
            message: "No models found"
          });else {
            const De = ge.find(Fe => Fe.id === GV),
              Re = De !== void 0 && h() === "" && a(),
              Me = CNg({
                isMaxEnabled: d() ? !0 : t.isInMaxMode,
                onMaxChange: Fe => {
                  ie(ge, Fe);
                },
                enforceMaxMode: t.enforceMaxMode,
                isDisabled: d() || !Ee,
                setShowConfirmation: se,
                reactiveStorageService: e.reactiveStorageService,
                openerService: e.openerService
              });
            if (d()) t.hideMaxMode || (ue.push({
              type: "items",
              items: [Me]
            }), ue.push({
              type: "divider"
            })), ue.push({
              type: "items",
              items: ge
            });else if (De !== void 0) {
              const Fe = t.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE || "composer",
                $e = o() && (y() || !a() || h() !== ""),
                Le = () => {
                  const qe = ge.filter(Pe => Pe.namedModelSectionIndex !== void 0),
                    Ue = [...new Set(qe.map(Pe => Pe.namedModelSectionIndex))].sort((Pe, Oe) => Pe - Oe);
                  Ue.forEach((Pe, Oe) => {
                    const Je = qe.filter(it => it.namedModelSectionIndex === Pe);
                    Je.length !== 0 && (ue.push({
                      type: "items",
                      items: Je
                    }), Oe < Ue.length - 1 && ue.push({
                      type: "divider"
                    }));
                  });
                };
              if (M()) ue.push({
                type: "items",
                items: [{
                  ...De,
                  titleRightIcon: () => Ie(dLi, {
                    isSelected: () => k() ?? a()
                  }),
                  showType: void 0,
                  description: De?.tagline,
                  onClick: P,
                  onMouseEnter: void 0,
                  onFocus: void 0,
                  onMouseLeave: void 0,
                  onBlur: void 0
                }]
              });else if ($e) {
                const qe = [Me];
                !t.hideMaxMode && qe.length > 0 && (ue.push({
                  type: "items",
                  items: qe
                }), ue.push({
                  type: "divider"
                })), Le();
              } else ue.push({
                type: "items",
                items: [yNg(a, t.onSelectModel, t.availableModels.map(qe => qe.name), !0, Fe), ...(!Re && !t.hideMaxMode ? [Me] : [])]
              }), Re || (ue.push({
                type: "divider"
              }), Le());
            } else t.hideMaxMode || (ue.push({
              type: "items",
              items: [Me]
            }), ue.push({
              type: "divider"
            })), ue.push({
              type: "items",
              items: ge
            });
          }
          const Ce = h().toLowerCase().replaceAll("-", "");
          if (Ce) {
            ue = ue.map(Me => (Me.type === "items" && (Me.items = Me.items.map(Fe => {
              const {
                score: we,
                labelMatch: $e
              } = mV({
                label: Fe._serializableTitle ? Fe._serializableTitle() : Fe.title
              }, qB(Ce), !0, F8, {});
              return {
                ...Fe,
                labelMatch: $e,
                _score: we
              };
            }).filter(Fe => Fe._score > 0).sort((Fe, we) => we._score - Fe._score)), Me)).filter(Me => !!Me && (Me.type === "items" ? Me.items.length !== 0 : !0)), ue = ue.filter((Me, Fe) => Me.type === "divider" ? Fe === 0 || ue[Fe - 1].type !== "divider" : !0);
            const De = ue[0];
            De && De.type === "divider" && (ue = ue.slice(1));
            const Re = ue[ue.length - 1];
            Re && Re.type === "divider" && (ue = ue.slice(0, -1)), ue.length === 0 && ue.push({
              type: "message",
              message: "No models found"
            });
          }
          return (!a() || y() === !0) && (ge.some(Re => Re.id !== GV) && ue.push({
            type: "divider"
          }), ue.push({
            type: "items",
            items: [{
              id: "open-model-settings",
              title: "Add Models",
              showType: "chevronRight",
              class: "!text-[10px]",
              onClick: () => {
                e.commandService.executeCommand(hP, "models"), t.close();
              }
            }]
          })), ue;
        },
        ae = () => {
          const ue = h().toLowerCase(),
            pe = [];
          let me = Q(t.modes, ue).map(fe => {
            const be = e.composerModesService.getModeDescription(fe.id),
              ge = fe.isDisabled === !0,
              _e = ge && fe.disabledReason ? fe.disabledReason : be,
              Ee = _e ? l0s($, {
                primaryText: _e,
                secondaryText: !ge && fe.label === "Agent" ? "Recommended" : void 0,
                secondaryWarningText: !1
              }, fe.id) : void 0;
            return {
              title: fe.label,
              subTitle: fe.keybinding,
              preventSubTitleShrink: !0,
              id: X(fe.id),
              subTitleClass: `keybinding-font-settings ${fe.id === t.selectedModeId ? "opacity-60" : "opacity-40"}`,
              icon: fe.icon,
              showType: fe.id === t.selectedModeId ? "check" : void 0,
              class: "[&_*]:!cursor-pointer",
              onClick: () => {
                if (ge) return;
                const ye = t.composerDataHandle ? e.composerDataService.getComposerData(t.composerDataHandle) : void 0;
                fe.id !== t.selectedModeId && e.analyticsService.trackEvent("composer.mode_switched", {
                  entrypoint: "dropdown",
                  fromModeId: t.selectedModeId,
                  toModeId: fe.id,
                  model: t.selectedModelId,
                  composerId: ye?.composerId,
                  invocationID: ye?.latestChatGenerationUUID
                }), fe.id === "plan" && e.analyticsService.trackEvent("composer.plan_mode.entry_point", {
                  entrypoint: "dropdown",
                  model: t.selectedModelId,
                  composerId: ye?.composerId,
                  invocationID: ye?.latestChatGenerationUUID
                }), t.onSelectMode(fe.id), t.close();
              },
              onFocus: Ee,
              onBlur: H,
              onMouseEnter: ge ? Ee : void 0,
              onMouseLeave: ge ? H : void 0,
              isDisabled: ge,
              labelMatch: fe.labelMatch,
              _modeId: fe.id
            };
          });
          return me.length === 0 && t.shouldAllowSearchMode ? pe.push({
            type: "message",
            message: "No modes found"
          }) : pe.push({
            type: "items",
            items: me
          }), t.shouldShowModelToggleInMain && (pe.push({
            type: "divider"
          }), pe.push({
            type: "items",
            items: [{
              id: "composer-mode-models-hint",
              title: E6l(t.selectedModelId),
              subTitle: `${vr ? "\u2318\u2325" : "\u2303\u2387"}/`,
              showType: "chevronRight",
              onClick: () => {
                r({
                  type: "models"
                }), p("");
              }
            }]
          })), pe;
        },
        de = i();
      switch (de.type) {
        case "models":
          return ce();
        case "modes":
          return ae();
        default:
          {
            const ue = de;
            throw new Error(`Unknown display type: ${ue}`);
          }
      }
    });
  jn(() => {
    const ce = () => {
        if (t.isDropdownShowing) {
          const ue = Q(t.modes, h()).filter(pe => !pe.isDisabled);
          if (ue.length > 0) {
            const me = (ue.findIndex(be => be.id === t.selectedModeId) + 1) % ue.length,
              fe = ue[me];
            fe && (t.onSelectMode(fe.id), g(X(fe.id)));
          }
        }
      },
      ae = e.composerViewsService.onTriggerModeMenu(ce);
    Zn(() => {
      ae.dispose();
    });
  });
  const le = vt(() => t.role !== "bottom" && !t.forceAbsolute);
  return [Ie(RMe, {
    get id() {
      return t.dropdownId;
    },
    get shouldMountInPortal() {
      return t.shouldMountInPortal;
    },
    get maxHeight() {
      return Kr(() => i().type === "models" && !t.shouldShowModelToggleInMain)() ? 250 + (re() ? 26 : 0) : 250;
    },
    get isRelative() {
      return le();
    },
    get position() {
      return t.position;
    },
    get "data-testid"() {
      return t["data-testid"];
    },
    onClose: ce => {
      b(!1), O(!0), I(), w(void 0), t.close(!!ce), S(!1);
    },
    setInternalMenuDomRef: ce => {
      K(ce);
    },
    get sections() {
      return oe();
    },
    get shouldShowInput() {
      return Kr(() => t.shouldShowSearch !== !1 && i().type !== "modes")() && !re();
    },
    get searchTerm() {
      return h();
    },
    onSearchTermChange: p,
    get selectedId() {
      return f();
    },
    onSelectedIdChange: g,
    get inputPlaceholder() {
      return t.searchPlaceholder ?? (i().type === "models" ? "Search models" : "Search");
    },
    get enablePrefixMatching() {
      return i().type === "modes";
    },
    get nonBlockingRoot() {
      return `#${i().type === "models" && !t.shouldShowModelToggleInMain ? t.uniqueModelDropdownId : t.dropdownId}`;
    },
    nonBlockingDirection: "vertical",
    marginToNonBlockingRoot: 3,
    get anchor() {
      return t.anchor;
    },
    get width() {
      return Kr(() => i().type === "models" && !t.shouldShowModelToggleInMain)() ? o() ? 213 : 183 : 140;
    },
    get initialFocusSectionIndex() {
      return i().type === "models" ? 1 : 0;
    },
    get style() {
      return {
        ...t.style,
        ...(i().type === "models" || i().type === "modes" ? {
          "min-width": o() ? "183px" : "170px"
        } : {})
      };
    }
  }), Ie(W, {})];
}
function U30(t) {
  const e = as(),
    n = vt(() => t.disabledModeToggleReason !== void 0),
    [i, r] = c7(e.storageService, "planExecUseChatModel"),
    [s, o, a] = tye(),
    l = JIl(),
    c = vt(() => t.leftAccessory?.()),
    u = () => {
      a(), t.setIsDropdownShowing?.(!1), w();
    };
  jn(q_(() => l?.containerDimensions()?.width, () => {
    u();
  }));
  const d = vt(() => t.modes.find(M => M.id === t.selectedModeId)),
    h = vt(() => t.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE ?? "composer"),
    p = vt(() => h() === "background-composer"),
    f = E30({
      specificModelField: h
    }),
    g = () => t.hardcodedModelDetails,
    _ = vt(() => {
      const M = g();
      return !M || t.onModelChange !== void 0 ? f.availableModels() : [{
        name: M.modelName ?? GV,
        clientDisplayName: M.modelName ?? GV,
        status: Syt.UNSPECIFIED,
        supportsMaxMode: M.maxMode ?? !1
      }];
    }),
    b = vt(() => {
      const M = g();
      return M ? M.modelName ?? GV : f.currentPersistentModel();
    }),
    y = vt(() => {
      const M = g();
      if (M) return !!M.maxMode;
      if (p()) return !0;
      const N = t.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE;
      if (N && N !== "composer" && N !== "background-composer") return f.currentMaxMode();
      if (t.composerDataHandle) {
        const O = t.composerDataHandle.data.modelConfig?.maxMode;
        if (O !== void 0) return O;
      }
      return f.currentMaxMode();
    });
  jn(() => {
    if (!p()) return;
    let M = !0;
    f.currentMaxMode() !== M && (e.modelConfigService.setMaxMode(M, h()), t.composerDataHandle && e.modelConfigService.setModelConfigForComposer(t.composerDataHandle, {
      maxMode: M
    }));
  });
  const S = vt(() => {
      const M = t.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE;
      if (M && M !== "composer" && M !== "background-composer") return b();
      const N = t.composerDataHandle?.data.modelConfig?.modelName;
      if (t.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE !== "background-composer" && N && N !== "") return N;
      const O = b();
      return t.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE === "background-composer" && e.composerLogService.debug("[DEBUG currentModel READ background-composer]", {
        result: O,
        configFromService: e.modelConfigService.getModelConfig("background-composer"),
        composerHandleModel: t.composerDataHandle?.data.modelConfig?.modelName
      }), O;
    }),
    {
      showHover: k,
      hideHover: w
    } = Nle({
      delay: 300,
      additionalClasses: ["chat-hover-tooltip"]
    });
  jn(M => {
    const N = s();
    return !N && M && u(), N;
  });
  const T = M => M.endsWith("-thinking") ? M.replace("-thinking", "") : M === "gpt-3.5-turbo" ? "gpt-3.5" : M,
    I = Z4(dEn);
  let A;
  const P = vt(() => t.role !== "bottom" && !t.forceAbsolute);
  return (() => {
    var M = ANg(),
      N = A;
    return typeof N == "function" ? td(N, M) : A = M, M.style.setProperty("max-width", "100%"), je(M, Ie(Bt, {
      when: !D4o,
      get children() {
        return Ie(Bt, {
          get when() {
            return d();
          },
          children: O => (() => {
            var U = RNg(),
              j = U.firstChild;
            return Sbe(U, p1({
              get id() {
                return t.uniqueDropdownId;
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
                  "padding-right": n() && !t.hideModelabel && O().label ? "10px" : void 0,
                  ...t.modeButtonStyle
                };
              },
              get class() {
                return `composer-unified-dropdown !border-none !rounded-full ${n() ? "disabled" : ""}`;
              },
              get "data-mode"() {
                return t.selectedModeId;
              }
            }, () => n() ? {
              onMouseEnter: $ => {
                !s() && t.disabledModeToggleReason && k($, F30(t.disabledModeToggleReason));
              },
              onMouseLeave: () => {
                w();
              }
            } : {
              onClick: $ => {
                if (s()) {
                  u();
                  return;
                }
                w();
                const H = $.currentTarget.getBoundingClientRect(),
                  W = A?.getBoundingClientRect();
                W && (P() ? t.role === "bottom" ? o({
                  x: -6,
                  y: -3
                }) : o({
                  x: -6,
                  y: W.height + 3
                }) : t.role === "bottom" ? o({
                  x: H.left - 6,
                  y: H.top - 3
                }) : o({
                  x: H.left - 6,
                  y: H.bottom + 3
                }), t.setIsDropdownShowing?.(!0));
              },
              onMouseEnter: $ => {
                if (!s()) {
                  const H = I();
                  k($, H ? `Switch Agent Mode (${H})` : "Switch Agent Mode");
                }
              },
              onMouseLeave: () => {
                w();
              }
            }), !1, !0), j.style.setProperty("display", "flex"), j.style.setProperty("align-items", "center"), j.style.setProperty("gap", "4px"), j.style.setProperty("min-width", "0"), j.style.setProperty("max-width", "100%"), j.style.setProperty("overflow", "hidden"), je(j, Ie(Bt, {
              get when() {
                return O().icon;
              },
              children: $ => (() => {
                var H = c0s();
                return H.style.setProperty("font-size", "16px"), H.style.setProperty("flex-shrink", "0"), H.style.setProperty("width", "16px"), H.style.setProperty("height", "16px"), H.style.setProperty("display", "flex"), H.style.setProperty("align-items", "center"), H.style.setProperty("justify-content", "center"), H.style.setProperty("opacity", "0.5"), (La ? "18px" : void 0) != null ? H.style.setProperty("line-height", La ? "18px" : void 0) : H.style.removeProperty("line-height"), Wn(() => Lr(H, ni.asClassName($()))), H;
              })()
            }), null), je(j, Ie(Bt, {
              get when() {
                return !t.hideModelabel && O().label && !t.shouldHideAgentLabel;
              },
              get children() {
                var $ = c0s();
                return $.style.setProperty("min-width", "0"), $.style.setProperty("max-width", "100%"), $.style.setProperty("overflow", "hidden"), $.style.setProperty("text-overflow", "ellipsis"), $.style.setProperty("white-space", "nowrap"), (vr ? void 0 : "16px") != null ? $.style.setProperty("line-height", vr ? void 0 : "16px") : $.style.removeProperty("line-height"), $.style.setProperty("display", "flex"), $.style.setProperty("align-items", "center"), $.style.setProperty("gap", "0px"), $.style.setProperty("height", "16px"), $.style.setProperty("font-weight", "400"), je($, Ie(Bt, {
                  get when() {
                    return !t.hideModelabel && O().label && !t.shouldHideAgentLabel;
                  },
                  get children() {
                    var H = I6l();
                    return H.style.setProperty("opacity", "0.8"), H.style.setProperty("max-width", "120px"), H.style.setProperty("overflow", "hidden"), (vr ? void 0 : "16px") != null ? H.style.setProperty("height", vr ? void 0 : "16px") : H.style.removeProperty("height"), (vr ? void 0 : "1.2") != null ? H.style.setProperty("line-height", vr ? void 0 : "1.2") : H.style.removeProperty("line-height"), H.style.setProperty("text-overflow", "ellipsis"), H.style.setProperty("white-space", "nowrap"), H.style.setProperty("min-width", "0"), je(H, () => O().label), H;
                  }
                })), $;
              }
            }), null), je(U, Ie(Bt, {
              get when() {
                return !n();
              },
              get children() {
                var $ = c0s();
                return $.style.setProperty("font-size", "14px"), $.style.setProperty("flex-shrink", "0"), $.style.setProperty("opacity", "0.5"), Wn(() => Lr($, ni.asClassName(t.shouldFlipChevron ? yt.chevronUp : yt.chevronDown))), $;
              }
            }), null), U;
          })()
        });
      }
    }), null), je(M, Ie(Bt, {
      get when() {
        return c();
      },
      children: O => O()
    }), null), je(M, Ie(Bt, {
      get when() {
        return s();
      },
      children: O => Ie(B30, {
        get position() {
          return O();
        },
        get shouldMountInPortal() {
          return P() ? !1 : t.shouldMountInPortal;
        },
        get composerDataHandle() {
          return t.composerDataHandle;
        },
        get bubbleId() {
          return t.bubbleId;
        },
        get anchor() {
          return t.anchorOverride ?? (t.anchorBelow !== void 0 ? t.anchorBelow ? "top-left" : "bottom-left" : t.role === "bottom" ? "bottom-left" : "top-left");
        },
        onSelectMode: U => {
          t.onSelectMode(U);
        },
        onSelectModel: U => {
          const j = t.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE;
          if (j === "background-composer" && e.composerLogService.debug("[DEBUG onSelectModel background-composer]", {
            selectedId: U,
            specificField: j,
            currentConfigBefore: e.modelConfigService.getModelConfig("background-composer"),
            composerHandleModelBefore: t.composerDataHandle?.data.modelConfig?.modelName
          }), j === "plan-execution" && U === "use-chat-model") {
            r(!0), u();
            return;
          }
          const $ = b();
          if (e.analyticsService.trackEvent("composer.model_selected", {
            fromModel: $,
            toModel: U,
            maxMode: y(),
            chatGenerationUUID: t.composerDataHandle?.data.latestChatGenerationUUID ?? ""
          }), e.analyticsService.trackEvent("model_picker.interaction", {
            action: "model_selected",
            pickerSource: "ide_legacy",
            useModelParameters: !1,
            modelId: U,
            parameters: "[]"
          }), t.hardcodedModelDetails && t.onModelChange) {
            t.onModelChange(U, y());
            return;
          }
          if (j === "plan-execution" && U !== "use-chat-model" && r(!1), j && j !== "background-composer") {
            e.commandService.executeCommand(Eni, U, j);
            return;
          }
          const H = j || "composer";
          e.modelConfigService.setModelConfig(H, {
            modelName: U
          }), t.composerDataHandle && (!j || j === "background-composer") && e.modelConfigService.setModelConfigForComposer(t.composerDataHandle, {
            modelName: U
          }, H), j === "background-composer" && e.composerLogService.debug("[DEBUG onSelectModel background-composer AFTER]", {
            selectedId: U,
            currentConfigAfter: e.modelConfigService.getModelConfig("background-composer"),
            composerHandleModelAfter: t.composerDataHandle?.data.modelConfig?.modelName
          });
        },
        close: U => {
          U || t.onCloseIgnoreClick?.(), t.onClose?.(), u();
        },
        get availableModels() {
          return _();
        },
        get selectedModelId() {
          const U = S() || GV;
          return t.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE === "plan-execution" && (i() ?? !0) ? "use-chat-model" : U;
        },
        get isInMaxMode() {
          return y();
        },
        get enforceMaxMode() {
          return t.enforceMaxMode;
        },
        onSelectMaxMode: U => {
          if (t.hardcodedModelDetails && t.onModelChange) {
            t.onModelChange(b() || GV, U);
            return;
          }
          const j = t.nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE;
          if (!p()) {
            const $ = j || "composer";
            t.composerDataHandle ? e.modelConfigService.setModelConfigForComposer(t.composerDataHandle, {
              maxMode: U
            }, $, {
              updateGlobalConfig: !0
            }) : e.modelConfigService.setMaxMode(U, $);
          }
        },
        get modes() {
          return t.modes;
        },
        get selectedModeId() {
          return t.selectedModeId;
        },
        get shouldShowModelToggleInMain() {
          return t.shouldCollapseModelToggleIn;
        },
        get dropdownId() {
          return t.uniqueDropdownId;
        },
        get uniqueModelDropdownId() {
          return t.uniqueModelDropdownId;
        },
        transformModel: T,
        shouldAllowSearchMode: !0,
        get isDropdownShowing() {
          return t.isDropdownShowing;
        },
        get nonReactiveSpecificModelField_OVERRIDES_COMPOSER_MODE() {
          return h();
        },
        get initialShowMaxConfirmation() {
          return t.initialShowMaxConfirmation;
        },
        get hideMaxMode() {
          return t.hideMaxMode;
        },
        get role() {
          return t.role;
        },
        get shouldShowSearch() {
          return t.shouldShowSearch;
        },
        get searchPlaceholder() {
          return t.searchPlaceholder;
        }
      })
    }), null), M;
  })();
}
var I6l,
  ENg,
  INg,
  xNg,
  ANg,
  c0s,
  RNg,
  GV,
  PNg,
  j30 = L({
    "ComposerUnifiedDropdown.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), x0(), vs(), vJ(), Ri(), na(), Gu(), Vo(), nye(), I30(), rye(), f9e(), neg(), cM(), ba(), Ble(), ITe(), jTl(), T6l(), Bg(), CXt(), D30(), O30(), I6l = Ct("<span>"), ENg = Ct('<span class="!text-[10px] opacity-[0.55] max-w-[90px] truncate">'), INg = Ct('<span class="opacity-[0.56] !text-[9px] p-0.5 mt-0.5 tabular-nums flex items-baseline">x'), xNg = Ct('<span class="inline-flex items-center gap-[2px] shrink-0"><span class="inline-flex items-center gap-[3px] min-w-0">'), ANg = Ct('<div class="flex gap-1 items-center relative">'), c0s = Ct("<div>"), RNg = Ct("<div><div>"), GV = "default", PNg = 220;
    }
  });
function MNg(t, e) {
  const n = Lh(t, "seenNewParameterValueKeys") ?? x6l,
    i = nTp(n, e);
  i !== void 0 && gg(t, "seenNewParameterValueKeys", i);
}
function DNg(t, e) {
  const n = Lh(t, "selectedDismissibleModelBadgeKeys") ?? x6l,
    i = uDa(n, e);
  i !== void 0 && gg(t, "selectedDismissibleModelBadgeKeys", i);
}
var x6l,
  NNg = L({
    "seenModelParameterValues.js"() {
      "use strict";

      E(), Rt(), wu(), x6l = [];
    }
  });
function A6l(t) {
  const [e] = c7(t, "seenNewParameterValueKeys"),
    [n] = c7(t, "selectedDismissibleModelBadgeKeys");
  return {
    seenNewParameterValueKeys: e,
    onMarkNewParameterValueSeen: i => MNg(t, i),
    selectedDismissibleModelBadgeKeys: n,
    onMarkDismissibleModelBadgeSelected: i => DNg(t, i)
  };
}
var R6l = L({
  "solidSeenModelParameterValues.js"() {
    "use strict";

    E(), NNg(), Ble();
  }
});
function $30({
  allocation: t,
  eligible: e,
  onUpgradeClick: n
}) {
  return e ? t === "locked_picker" ? {
    kind: "locked",
    onUpgradeClick: n
  } : t === "grayed_models" ? {
    kind: "models-disabled",
    onUpgradeClick: n
  } : {
    kind: "full"
  } : {
    kind: "full"
  };
}