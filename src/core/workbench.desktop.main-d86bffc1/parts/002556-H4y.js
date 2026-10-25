function H4y({
  selectedGrant: e,
  activeGrants: t
}) {
  return QSr(e.source) ? t.filter(n => QSr(n.source)).map(n => n.grantId) : [e.grantId];
}
I(), cur();
function W4y(e, t) {
  const i = t.find(r => r.name === e)?.clientDisplayName ?? e;
  return IXt(i);
}
I(), Hnt();
function G4y({
  stage: e,
  isInSlowPool: t
}) {
  return hQi(e) || t;
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), qp(), mye(), ho(), I(), MOh();
function j4y(e) {
  const {
    modelToSwitchTo: t,
    shouldAutoSwitch: n,
    hasComposerHandle: i,
    effectiveConfig: r,
    lastSwitchedModel: s,
    isRoutedThroughByok: o,
    isTargetDisabled: a
  } = e;
  if (!t) return {
    kind: "skip",
    reason: "no-switch-target",
    currentModelName: r?.modelName
  };
  if (!n) return {
    kind: "skip",
    reason: "auto-switch-disabled",
    currentModelName: r?.modelName
  };
  if (!i) return {
    kind: "skip",
    reason: "missing-composer-handle",
    currentModelName: r?.modelName
  };
  const c = r?.modelName,
    l = ROh(c) ?? c;
  return l && o(l) ? {
    kind: "skip",
    reason: "byok-exempt",
    currentModelName: c,
    byokModelSlug: l
  } : a(t) ? {
    kind: "skip",
    reason: "target-disabled",
    currentModelName: c,
    byokModelSlug: l
  } : c === t ? {
    kind: "skip",
    reason: "already-on-target",
    currentModelName: c,
    byokModelSlug: l
  } : s === t ? {
    kind: "skip",
    reason: "already-switched",
    currentModelName: c,
    byokModelSlug: l
  } : {
    kind: "switch",
    modelName: t,
    maxMode: !1,
    currentModelName: c,
    byokModelSlug: l
  };
}
function OZp(e) {
  return e.action === "requestLimitIncrease" && e.limitType !== "seat-tier-upgrade";
}
function V4y(e) {
  return e.creditRequestButtonHidden && e.serverPrimaryIsCreditRequest ? !1 : e.hasServerPrimaryButton || e.canConfigureSpendLimit ? !0 : e.creditRequestButtonHidden !== !0;
}
$N(), Hnt(), G$e();
var q4y = Et("<span class=usage-limit-policy-banner-dots aria-label=loading><span class=usage-limit-policy-banner-dot></span><span class=usage-limit-policy-banner-dot></span><span class=usage-limit-policy-banner-dot>"),
  z4y = Et("<div>"),
  K4y = Et("<div class=usage-limit-policy-banner-minimized-content><div class=usage-limit-policy-banner-minimized-text><span class=usage-limit-policy-banner-minimized-title>"),
  Y4y = Et("<div class=usage-limit-policy-banner-header><div class=usage-limit-policy-banner-title>"),
  X4y = Et("<div class=usage-limit-policy-banner-detail>"),
  Z4y = Et("<div class=usage-limit-policy-banner-actions>"),
  Q4y = Et("<div class=usage-limit-policy-banner><div class=usage-limit-policy-banner-content>"),
  J4y = 200,
  eUy = {
    REQUEST_LIMIT_INCREASE: "requestLimitIncrease"
  };
function tUy() {
  return q4y();
}
function nUy(e) {
  switch (e) {
    case Ji.FREE:
    case Ji.FREE_TRIAL:
      return "Upgrade for extended usage & faster responses";
    case Ji.PRO:
    case Ji.PRO_STUDENT:
      return "Upgrade for 3x usage & faster responses";
    case Ji.PRO_PLUS:
      return "Upgrade for 20x usage & faster responses";
    case Ji.ULTRA:
      return "Total usage limit reached";
    case Ji.ENTERPRISE:
      return "Usage limit reached";
    case Ji.EXPRESS:
      return "Usage limit reached";
    case Ji.PREMIUM:
    case Ji.PLUS:
    case Ji.SUPER:
    case Ji.UNIFIED_ULTRA:
      return "Usage limit reached";
    default:
      {
        const t = e;
        return "Usage limit reached";
      }
  }
}
function iUy(e) {
  switch (e) {
    case Ji.FREE:
    case Ji.FREE_TRIAL:
      return "You've reached your Free plan limit. Upgrade to Pro for expanded agent usage.";
    case Ji.PRO:
    case Ji.PRO_STUDENT:
      return "You've reached your limit. Responses may be slower. Upgrade to Pro+ for 3x more usage.";
    case Ji.PRO_PLUS:
      return "You've reached your limit. Responses may be slower. Upgrade to Ultra for 20x more usage.";
    case Ji.ULTRA:
      return "You've reached your monthly limit. Set a new on-demand limit to continue.";
    case Ji.ENTERPRISE:
      return "You've reached your team's usage limit.";
    case Ji.EXPRESS:
      return "You've reached your usage limit.";
    case Ji.PREMIUM:
    case Ji.PLUS:
    case Ji.SUPER:
    case Ji.UNIFIED_ULTRA:
      return "You've reached your usage limit.";
    default:
      {
        const t = e;
        return "You've reached your usage limit.";
      }
  }
}
function rUy(e) {
  switch (e) {
    case Ji.FREE:
    case Ji.FREE_TRIAL:
      return "Upgrade to Pro";
    case Ji.PRO:
    case Ji.PRO_STUDENT:
      return "Upgrade to Pro+";
    case Ji.PRO_PLUS:
      return "Upgrade to Ultra";
    case Ji.ULTRA:
    case Ji.ENTERPRISE:
      return "Set a new limit";
    case Ji.EXPRESS:
      return "Upgrade";
    case Ji.PREMIUM:
    case Ji.PLUS:
    case Ji.SUPER:
    case Ji.UNIFIED_ULTRA:
      return "Upgrade";
    default:
      {
        const t = e;
        return "Upgrade";
      }
  }
}
function sUy(e) {
  return "Get faster responses";
}
function oUy(e) {
  switch (e) {
    case Ji.FREE:
    case Ji.FREE_TRIAL:
      return "pro";
    case Ji.PRO:
    case Ji.PRO_STUDENT:
      return "pro_plus";
    case Ji.PRO_PLUS:
      return "ultra";
    case Ji.ULTRA:
    case Ji.ENTERPRISE:
      return null;
    case Ji.EXPRESS:
      return null;
    case Ji.PREMIUM:
    case Ji.PLUS:
    case Ji.SUPER:
    case Ji.UNIFIED_ULTRA:
      return null;
    default:
      {
        const t = e;
        return null;
      }
  }
}
function aUy(e) {
  const t = xr(),
    n = t.usageLimitPolicyStatusService;
  let i = !1;
  il(() => {
    n.addConsumer(), i = !0, n.refetch();
  }), Rn(() => {
    i && n.removeConsumer();
  });
  const r = n.status,
    s = He(() => {
      const te = n.autoSwitchNoticeComposerId();
      return te !== void 0 && te !== e?.composerDataHandle?.().composerId;
    }),
    o = He(() => t.cursorAuthenticationService.reactiveMembershipType() === Ji.ENTERPRISE),
    a = _Et(R7e, "group", () => {
      const te = r();
      return te === null || s() ? !1 : Pa_({
        stage: te.stage,
        isInSlowPool: te.isInSlowPool === !0,
        isEnterprise: o()
      });
    }),
    c = iI("limit_hit_ui_kill_switch"),
    l = He(() => A7e({
      group: a(),
      killSwitch: c(),
      isEnterprise: o()
    })),
    u = He(() => !s() && hQi(r()?.stage)),
    h = He(() => t.cursorAuthenticationService.reactiveMembershipType()),
    p = He(() => r()?.canConfigureSpendLimit === !0),
    g = He(() => r()?.hasPendingRequest === !0),
    f = He(() => r()?.primaryButton),
    v = He(() => r()?.creditRequestButtonHidden === !0),
    b = He(() => {
      const te = f();
      if (te?.action.case !== "dashboardAction") return !1;
      const ee = te.action.value;
      return OZp({
        action: ee.action,
        limitType: ee.args.limitType
      });
    }),
    y = He(() => V4y({
      hasServerPrimaryButton: f() !== void 0,
      serverPrimaryIsCreditRequest: b(),
      canConfigureSpendLimit: p(),
      creditRequestButtonHidden: v()
    })),
    w = He(() => {
      const te = f();
      return te !== void 0 ? te.label : p() ? "Set new limit" : "Request limit increase";
    }),
    E = He(() => {
      const te = f();
      return te === void 0 || te.action.case === "url" ? !1 : g();
    }),
    x = He(() => rUy(h())),
    A = He(() => {
      const te = r();
      return te !== null && te.isInSlowPool === !0;
    }),
    M = He(() => {
      const te = r();
      return te ? te.allowedModelIds && te.allowedModelIds.length > 0 || te.allowedModelTags && te.allowedModelTags.length > 0 : !1;
    }),
    D = He(() => {
      const te = r();
      if (!te) return null;
      const ee = te.allowedModelIds,
        ne = te.allowedModelTags;
      if (ee && ee.length > 0) return cat(ee);
      if (ne && ne.length > 0) {
        const ce = t.aiSettingsService.getAvailableModelsReactiveWithStatus({
          specificModelField: "composer"
        }).filter(ue => Nsa(ue.name, ue.clientDisplayName, ne));
        if (ce.length === 0) return null;
        const le = ce.map(ue => ue.name);
        return cat(le);
      }
      return null;
    });
  let L = null;
  sn(() => {
    const te = D(),
      ee = M();
    if (te && ee) {
      const ne = e?.composerDataHandle?.(),
        oe = t.reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideDisabled,
        ce = j4y({
          modelToSwitchTo: te,
          shouldAutoSwitch: ee,
          hasComposerHandle: ne !== void 0,
          effectiveConfig: ne ? t.modelConfigService.getEffectiveModelConfigForComposer(ne) : void 0,
          lastSwitchedModel: L,
          isRoutedThroughByok: le => SKt(le, t.reactiveStorageService.applicationUserPersistentStorage),
          isTargetDisabled: le => !!oe?.includes(le) || t.adminSettingsService.isModelBlocked(le)
        });
      if (ce.kind === "skip" && ce.reason === "byok-exempt") {
        t.structuredLogService.info("composer", "UsageLimitPolicyBanner: BYOK exemption skipped auto-switch", {
          subkey: "usage_limit_banner_byok_exempt",
          currentModelName: ce.byokModelSlug ?? ce.currentModelName ?? "",
          targetModel: te
        });
        return;
      }
      ce.kind === "switch" && ne && (t.aiSettingsService.enableModel(te), t.modelConfigService.setModelConfigForComposer(ne, {
        modelName: ce.modelName,
        maxMode: ce.maxMode
      }), t.structuredLogService.info("composer", "UsageLimitPolicyBanner: auto-switched composer to allowed model", {
        subkey: "usage_limit_banner_auto_switch",
        fromModel: ce.currentModelName ?? "",
        toModel: te,
        maxMode: String(ce.maxMode)
      }), L = te);
    }
    ee || (L = null);
  });
  const O = He(() => e?.composerDataHandle?.()?.data?.status ?? "none"),
    [F, H] = $t(!1);
  let B;
  const G = He(() => e?.position !== "below");
  sn(() => {
    O() === "generating" ? (B !== void 0 && clearTimeout(B), B = setTimeout(() => {
      O() === "generating" && H(!0), B = void 0;
    }, J4y)) : (B !== void 0 && (clearTimeout(B), B = void 0), H(!1)), Rn(() => {
      B !== void 0 && (clearTimeout(B), B = void 0);
    });
  }), Rn(() => {
    B !== void 0 && clearTimeout(B);
  });
  const j = () => {
      const te = `${t.cursorCredsService.getSettingsUrl()}?tab=spending`;
      t.openerService.open(te, {
        allowContributedOpeners: !0,
        openExternal: !0
      });
    },
    q = () => {
      const te = f();
      if (te === void 0) {
        if (p()) {
          j();
          return;
        }
        if (v()) return;
        const ne = r()?.limitType === "team" ? "team" : "user-team";
        z({
          limitType: ne
        }, "Limit increase request sent to your team admin");
        return;
      }
      switch (te.action.case) {
        case "url":
          {
            t.openerService.open(te.action.value.url, {
              allowContributedOpeners: !0,
              openExternal: !0
            });
            return;
          }
        case "dashboardAction":
          {
            const ee = te.action.value;
            if (ee.action === eUy.REQUEST_LIMIT_INCREASE) {
              if (v() && OZp({
                action: ee.action,
                limitType: ee.args.limitType
              })) return;
              const ne = {
                ...ee.args
              };
              z(ne, ee.successMessage ?? "Limit increase request sent to your team admin");
              return;
            }
            t.notificationService.warn("Unable to perform this action on this version of Cursor. Please update to the latest version.");
            return;
          }
        default:
          {
            t.notificationService.warn("Unable to perform this action on this version of Cursor. Please update to the latest version.");
            return;
          }
      }
    },
    z = async (te, ee) => {
      try {
        const oe = await (await t.cursorAuthenticationService.dashboardClient()).clientAction({
          action: "requestLimitIncrease",
          args: te
        });
        oe.success ? t.notificationService.info(oe.infoMessage || ee) : t.notificationService.warn(oe.errorMessage || "Failed to send limit increase request");
      } catch (ne) {
        t.composerLogService.error("Failed to request limit increase:", ne), t.notificationService.error(ne instanceof Error ? ne.message : "Failed to send limit increase request");
      }
    },
    Y = He(() => t.usageDataService.nextUpgrade()?.dashboardAction);
  sn(() => {
    VLe(h()) && t.usageDataService.prefetch();
  });
  const Z = () => {
      const te = Y();
      if (te !== void 0) {
        aEt({
          cursorAuthService: t.cursorAuthenticationService,
          notificationService: t.notificationService,
          openerService: t.openerService,
          cursorCredsService: t.cursorCredsService,
          uiOverlayService: t.uiOverlayService
        }, te);
        return;
      }
      const ee = oUy(h());
      if (ee === null) {
        q();
        return;
      }
      const ce = `${t.cursorCredsService.getSettingsUrl()}?tab=subscription&upgrade=${ee === "pro_plus" ? "pro-plus" : ee}`;
      t.openerService.open(ce, {
        allowContributedOpeners: !0,
        openExternal: !0
      });
    },
    X = He(() => {
      const te = r(),
        ee = G(),
        ne = h();
      return ne === Ji.ENTERPRISE ? te?.errorTitle ?? "" : te?.isInSlowPool ? ee ? sUy(ne) : nUy(ne) : te?.errorTitle ? te.errorTitle : "";
    }),
    K = He(() => {
      const te = r(),
        ee = h();
      return ee === Ji.ENTERPRISE ? te?.errorDetail ?? "" : te?.isInSlowPool ? iUy(ee) : te?.errorDetail ? te.errorDetail : "";
    }),
    Q = He(() => {
      const te = h();
      return VLe(te) ? Y() !== void 0 : te !== Ji.ULTRA && te !== Ji.ENTERPRISE && te !== Ji.EXPRESS;
    });
  return _e(Dt, {
    get when() {
      return Wr(() => !!l())() && u();
    },
    get fallback() {
      return _e(Dt, {
        get when() {
          return A();
        },
        get children() {
          var te = Q4y(),
            ee = te.firstChild;
          return Fe(ee, _e(Dt, {
            get when() {
              return G();
            },
            get children() {
              var ne = K4y(),
                oe = ne.firstChild,
                ce = oe.firstChild;
              return Fe(oe, _e(Dt, {
                get when() {
                  return F();
                },
                get children() {
                  return _e(tUy, {});
                }
              }), ce), Fe(ce, X), Fe(ne, _e(Dt, {
                get when() {
                  return Q();
                },
                get children() {
                  return _e(S0, {
                    type: "secondary",
                    get title() {
                      return x();
                    },
                    onClick: Z
                  });
                }
              }), null), Fe(ne, _e(Dt, {
                get when() {
                  return y();
                },
                get children() {
                  return _e(S0, {
                    type: "primary",
                    size: "small",
                    get title() {
                      return w();
                    },
                    onClick: q,
                    get disabled() {
                      return E();
                    }
                  });
                }
              }), null), ne;
            }
          }), null), Fe(ee, _e(Dt, {
            get when() {
              return !G();
            },
            get children() {
              return [(() => {
                var ne = Y4y(),
                  oe = ne.firstChild;
                return Fe(oe, X), ne;
              })(), _e(Dt, {
                get when() {
                  return K();
                },
                get children() {
                  var ne = X4y();
                  return Fe(ne, K), ne;
                }
              }), (() => {
                var ne = Z4y();
                return Fe(ne, _e(Dt, {
                  get when() {
                    return Q();
                  },
                  get children() {
                    return _e(S0, {
                      type: "secondary",
                      get title() {
                        return x();
                      },
                      onClick: Z
                    });
                  }
                }), null), Fe(ne, _e(Dt, {
                  get when() {
                    return y();
                  },
                  get children() {
                    return _e(S0, {
                      type: "primary",
                      get title() {
                        return w();
                      },
                      onClick: q,
                      get disabled() {
                        return E();
                      }
                    });
                  }
                }), null), ne;
              })()];
            }
          }), null), Dn(ne => {
            var oe = e?.position === "below",
              ce = !!G(),
              le = !!G();
            return oe !== ne.e && te.classList.toggle("usage-limit-policy-banner-below", ne.e = oe), ce !== ne.t && te.classList.toggle("usage-limit-policy-banner-minimized", ne.t = ce), le !== ne.a && ee.classList.toggle("usage-limit-policy-banner-content-minimized", ne.a = le), ne;
          }, {
            e: void 0,
            t: void 0,
            a: void 0
          }), te;
        }
      });
    },
    get children() {
      var te = z4y();
      return Fe(te, _e(gXp, {})), Dn(() => Ki(te, e?.position === "below" ? "usage-limit-policy-bubble-gap-below" : "usage-limit-policy-bubble-gap")), te;
    }
  });
}
var cUy = VI(BXp),
  lUy = "cursor.dismissedCreditGrantIds";
function uUy(e) {
  const t = xr(),
    n = He(() => t.aiSettingsService.getAvailableModelsReactiveWithStatus({
      specificModelField: "composer"
    })),
    i = He(() => {
      const f = e.grant.allowedModelIds,
        v = e.grant.allowedModelTags;
      if (f && f.length > 0) return cat(f);
      const b = (e.grant.allowedModelSelections ?? []).find(y => y.maxMode !== !0 && y.parameters.length === 0);
      if (b !== void 0) return cat([b.modelId]);
      if (v && v.length > 0) {
        const w = n().filter(x => Nsa(x.name, x.clientDisplayName, v));
        if (w.length === 0) return null;
        const E = w.map(x => x.name);
        return cat(E);
      }
      return null;
    }),
    r = () => {
      const f = i(),
        v = e.composerDataHandle?.();
      !f || t.adminSettingsService.isModelBlocked(f) || (t.aiSettingsService.enableModel(f), v ? t.modelConfigService.setModelConfigForComposer(v, {
        modelName: f,
        maxMode: !1
      }) : t.modelConfigService.setModelConfig("composer", {
        modelName: f,
        maxMode: !1
      }), e.onDismiss());
    },
    s = He(() => QSr(e.grant.source)),
    o = He(() => {
      const f = Osa(e.grant.totalCents);
      if (s()) return B4y(e.grant.totalCents);
      const v = i();
      return v ? `Use your ${f} free ${W4y(v, n())} credits` : `Use your ${f} free credits`;
    }),
    a = He(() => e.grant.expiresAtMs),
    [c, l] = $t("");
  sn(() => {
    const f = a(),
      v = () => {
        l($4y(f));
      };
    v();
    const b = window.setInterval(v, 6e4);
    Rn(() => {
      window.clearInterval(b);
    });
  });
  const u = He(() => {
      const f = c();
      return s() ? U4y(e.grant.totalCents, f) : f;
    }),
    h = He(() => "Switch"),
    p = He(() => O4y(e.grant.allowedClientTypes)),
    g = () => {
      t.commandService.executeCommand(hae, {
        agentsWindowOpenSource: "ide_usage_credit_banner_agents_window_button"
      });
    };
  return _e(cUy, {
    "data-banner-type": "credit_grant",
    get description() {
      return u() || void 0;
    },
    dismissLabel: "Dismiss credit grant",
    leadingIcon: "gift",
    onDismiss: () => e.onDismiss(),
    get onPrimaryAction() {
      return i() ? r : void 0;
    },
    get onSecondaryAction() {
      return p() ? g : void 0;
    },
    get position() {
      return e.position;
    },
    get primaryActionLabel() {
      return Wr(() => !!i())() ? h() : void 0;
    },
    get secondaryActionLabel() {
      return p() ? "Use in Agents Window" : void 0;
    },
    get title() {
      return o();
    },
    truncate: !0
  });
}
function FZp(e) {
  const n = xr().usageLimitPolicyStatusService;
  let i = !1;
  il(() => {
    n.addConsumer(), i = !0, n.refetch();
  }), Rn(() => {
    i && n.removeConsumer();
  });
  const r = n.status,
    s = n.activeGrants,
    [o, a] = ZSr(lUy, [], {
      scope: 0,
      target: 0
    }),
    c = He(() => {
      const g = r();
      return g === null ? !1 : G4y({
        stage: g.stage,
        isInSlowPool: g.isInSlowPool === !0
      });
    }),
    l = He(() => {
      const g = s(),
        f = o();
      if (!g || g.length === 0) return null;
      const v = g.filter(y => !f.includes(y.grantId) && y.showInClient !== !1 && (e?.position !== "below" || !QSr(y.source)));
      return v.length === 0 ? null : [...v].sort((y, w) => {
        const E = BigInt(y.grantId),
          x = BigInt(w.grantId);
        return x > E ? 1 : x < E ? -1 : 0;
      })[0] ?? null;
    });
  sn(() => {
    const g = s(),
      f = o();
    if (!g || g.length === 0 || f.length === 0) return;
    const v = new Set(g.map(y => y.grantId)),
      b = f.filter(y => v.has(y));
    b.length !== f.length && a(b);
  });
  const u = g => {
      const f = H4y({
        selectedGrant: g,
        activeGrants: s() ?? [g]
      });
      a(v => {
        const b = f.filter(y => !v.includes(y));
        return b.length === 0 ? v : [...v, ...b];
      });
    },
    h = He(() => c()),
    p = He(() => !c() && l() !== null);
  return [_e(Dt, {
    get when() {
      return h();
    },
    get children() {
      return _e(aUy, {
        get position() {
          return e?.position;
        },
        get composerDataHandle() {
          return e?.composerDataHandle;
        }
      });
    }
  }), _e(Dt, {
    get when() {
      return p();
    },
    get children() {
      return _e(Dt, {
        get when() {
          return l();
        },
        children: g => _e(uUy, {
          get grant() {
            return g();
          },
          get position() {
            return e?.position;
          },
          onDismiss: () => u(g()),
          get composerDataHandle() {
            return e?.composerDataHandle;
          }
        })
      });
    }
  })];
}
we(), tr(), Yy(), sd(), Zbe(), r7e(), NA(), W2(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti();
var dUy = Et("<span>"),
  hUy = Et("<span class=keycap>"),
  pUy = {
    Meta: "\u2318",
    Control: "Ctrl",
    Ctrl: "Ctrl",
    Alt: "\u2325",
    Option: "\u2325",
    Shift: "\u21E7",
    Enter: "\u23CE",
    Return: "\u23CE",
    Escape: "Esc",
    Esc: "Esc",
    Backspace: "\u232B",
    Delete: "\u2326",
    Tab: "Tab",
    Space: "Space",
    ArrowUp: "\u2191",
    ArrowDown: "\u2193",
    ArrowLeft: "\u2190",
    ArrowRight: "\u2192"
  };
function mUy(e) {
  return pUy[e] ?? e;
}
function gUy(e) {
  const t = He(() => e.combo.split("+").map(n => n.trim()).filter(n => n.length > 0));
  return (() => {
    var n = dUy();
    return Fe(n, _e(FBt, {
      get each() {
        return t();
      },
      children: i => (() => {
        var r = hUy();
        return Fe(r, () => mUy(i())), r;
      })()
    })), Dn(() => Ki(n, `keycaps ${e.class ?? ""}`.trim())), n;
  })();
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve();
var fUy = Et('<a target=_blank rel="noopener noreferrer">');
function vUy(e) {
  return (() => {
    var t = fUy();
    return MA(t, "click", e.onClick), Fe(t, () => e.children), Dn(n => {
      var i = `external-link ${e.class ?? ""}`.trim(),
        r = e.href,
        s = e.title,
        o = e.style;
      return i !== n.e && Ki(t, n.e = i), r !== n.t && Bs(t, "href", n.t = r), s !== n.a && Bs(t, "title", n.a = s), n.o = Oa(t, o, n.o), n;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0
    }), t;
  })();
}
vz(), one(), I(), YD(), Np(), $I(), Kw(), S2(), y8(), I(), YD(), E1();
function _Uy(e, t) {
  return t && typeof t == "object" && t.__type === "Uint8Array" && typeof t.hex == "string" ? Hq(t.hex) : t;
}
function bUy(e) {
  const t = t7e.deserialize(e);
  return JSON.parse(t, _Uy);
}
var yUy = 8;
async function SUy(e, t, n) {
  try {
    const i = await e.getBlob(t, n);
    return i === void 0 ? void 0 : Zn_(bUy(i));
  } catch {
    return;
  }
}
async function kUy(e) {
  const {
      rootPromptMessagesJson: t,
      blobStore: n,
      ctx: i
    } = e,
    r = new Map();
  let s = !1;
  const {
    tree: o
  } = await si_(t.length, async a => {
    const c = t[a],
      l = av(c);
    let u = r.get(l);
    u === void 0 && (u = SUy(n, i, c), r.set(l, u));
    const h = await u;
    return s ||= h === void 0, h;
  }, {
    concurrency: yUy,
    includeConversationNodes: !0,
    inlineText: {
      kind: "full"
    }
  });
  return {
    nodes: o.nodes,
    incomplete: s
  };
}
Xmp();
var wUy = "context-usage";
function CUy(e) {
  const {
    source: t,
    rootPromptMessagesJson: n,
    ctx: i
  } = e;
  switch (t.kind) {
    case "local":
      return kUy({
        blobStore: new AN(t.storageService, e.composerId),
        ctx: i,
        rootPromptMessagesJson: n
      });
    case "cloud":
      return t.agentClientService.getPromptContextUsage(i, {
        conversationId: t.bcId,
        rootPromptMessagesJson: n,
        selfContained: !0
      });
  }
}
function TUy(e) {
  return e.kind === "local" ? {
    kind: "local",
    workspaceRoots: e.workspaceRoots
  } : {
    kind: "remote"
  };
}
var BZp = "Context usage canvas requires data storage.";
function Fsa(e) {
  return e !== bl.NO_STORAGE;
}
function EUy(e) {
  return Fsa(e.privacyMode) && (!e.isCloudAgent || e.cloudAgentReportEnabled);
}
function IUy(e) {
  return `${wUy}-${e}`;
}
var xUy = "Untitled Chat";
function AUy(e) {
  const t = e?.trim();
  return t !== void 0 && t.length > 0 ? t : xUy;
}
function RUy(e) {
  const {
      model: t,
      files: n,
      focus: i
    } = e,
    r = e.composerId?.trim(),
    s = n.kind === "local" ? n.workspaceRoots[0]?.name?.trim() : void 0,
    o = $n_(e.items, {
      files: n
    }),
    a = Hn_(o);
  return {
    categories: t.categories.map(c => ({
      id: c.id,
      label: c.label,
      tokens: c.tokens,
      displayTokens: c.displayTokens ?? String(c.tokens),
      color: c.color
    })),
    contextWindowSize: t.contextWindowSize,
    contextWindowLabel: t.contextWindowLabel ?? String(t.contextWindowSize),
    totalTokensUsed: t.totalTokensUsed,
    totalTokensLabel: t.totalTokensLabel ?? String(t.totalTokensUsed),
    percentFullLabel: t.percentFullLabel ?? "",
    composerChatName: AUy(e.composerChatName),
    ...(r !== void 0 && r.length > 0 ? {
      composerId: r
    } : {}),
    ...(o.length > 0 ? {
      items: o
    } : {}),
    ...(a.length > 0 ? {
      conversationTurns: a
    } : {}),
    ...(s !== void 0 && s.length > 0 ? {
      repository: s
    } : {}),
    ...(i !== void 0 ? {
      focus: i
    } : {}),
    ...(e.incompleteReport === !0 ? {
      incompleteReport: !0
    } : {})
  };
}
async function MUy(e) {
  if (!Fsa(e.privacyMode)) throw new Error(BZp);
  const {
      CONTEXT_USAGE_CANVAS_SOURCE: t
    } = await Promise.resolve().then(() => (wZ_(), Zmp)),
    {
      path: n,
      resource: i
    } = await e.canvasService.ensureManagedCanvasFile(IUy(e.composerId), t),
    r = e.model.categories.find(c => c.id === "conversation"),
    s = Rn_({
      nodes: e.promptContext.nodes,
      conversationTokenTotal: r?.tokens ?? 0,
      conversationCharacterTotal: r?.characterCount
    }),
    o = e.focusCategoryId?.trim(),
    a = o !== void 0 && o.length > 0 ? {
      categoryId: o,
      nonce: Date.now()
    } : void 0;
  return await e.canvasService.writeManagedCanvasDataFile(i, {
    [N7o]: RUy({
      model: e.model,
      items: s,
      files: e.files,
      composerChatName: e.composerChatName,
      composerId: e.composerId,
      focus: a,
      incompleteReport: e.promptContext.incomplete
    })
  }), n;
}
var UZp = "Could not open context usage canvas.";
function DUy(e) {
  const t = Ful(e);
  return ["The user opened a context-usage canvas from the context tray in this conversation.", `Canvas source: ${e}`, `Canvas data: ${t}`, "It shows a token breakdown of what is currently in the conversation context.", "If they ask about context usage, what is using tokens, or what to remove, read both files and answer from that breakdown.", "You may update the canvas if further exploration would help."].join(`
`);
}
function PUy(e) {
  const t = e.data.pendingContextUsageCanvasReminder;
  if (t != null) return e.setData("pendingContextUsageCanvasReminder", null), DUy(t.canvasPath);
}
var LUy = new Set(["system_prompt", "tools", "uncategorized"]);
function NUy(e) {
  return e.categories.some(t => t.tokens > 0 && !LUy.has(t.id));
}
function OUy(e) {
  if (!WG(e)) return;
  const t = e.createdFromBackgroundAgent?.bcId.trim();
  return t === void 0 || t.length === 0 ? void 0 : t;
}
async function FUy(e, t, n) {
  const i = e.composerId?.trim();
  if (i === void 0 || i.length === 0) return e;
  let r;
  try {
    r = (await n.getCloudAgentState({
      bcId: t,
      composerId: i
    })).value.conversationState;
  } catch {
    return e;
  }
  return r === void 0 ? e : {
    composerId: e.composerId,
    name: e.name,
    promptContextUsageTree: e.promptContextUsageTree,
    conversationState: r
  };
}
async function BUy(e) {
  if (e.model === void 0) return;
  if (!Fsa(e.privacyMode)) {
    e.notificationService.error(BZp);
    return;
  }
  const t = e.composer,
    n = t?.composerId?.trim();
  if (n === void 0 || n.length === 0) {
    e.notificationService.error(UZp);
    return;
  }
  const {
    model: i,
    source: r,
    analytics: s
  } = e;
  try {
    const o = Vh(),
      a = Mah(t?.promptContextUsageTree) ?? [],
      c = t?.conversationState?.rootPromptMessagesJson ?? [],
      l = c.length === 0 ? {
        nodes: [],
        incomplete: NUy(i)
      } : await CUy({
        source: r,
        composerId: n,
        rootPromptMessagesJson: c,
        ctx: o
      }),
      u = await MUy({
        composerId: n,
        composerChatName: e.chatName?.trim() || t?.name,
        model: e.model,
        canvasService: e.canvasService,
        privacyMode: e.privacyMode,
        promptContext: {
          nodes: [...l.nodes, ...a],
          incomplete: l.incomplete
        },
        files: TUy(r),
        focusCategoryId: e.focusCategoryId
      });
    await e.canvasService.openCanvasPath(u, {
      local: !0
    }), s !== void 0 && s.service.trackEvent("context_usage.canvas_opened", {
      viewMode: s.viewMode,
      totalTokensUsed: i.totalTokensUsed,
      contextWindowSize: i.contextWindowSize,
      composerId: n
    }), r.kind === "local" && e.composerHandle?.setData("pendingContextUsageCanvasReminder", {
      canvasPath: u
    });
  } catch {
    e.notificationService.error(UZp);
  }
}
I(), YD();
var $Zp = {
  system_prompt: "gray",
  tools: "purple",
  rules: "green",
  skills: "yellow",
  mcp: "pink",
  subagents: "blue",
  conversation: "orange",
  summarized_conversation: "red",
  uncategorized: "gray"
};
function Bsa(e) {
  return e === void 0 || !Number.isFinite(e) ? 0 : Math.max(0, Math.round(e));
}
function UUy({
  totalTokensUsed: e,
  contextWindowSize: t
}) {
  if (t <= 0) return "0% Full";
  const n = e / t * 100;
  return `${Math.round(n)}% Full`;
}
function $Uy(e) {
  if (!e) return;
  const t = Bsa(e.maxTokens),
    n = e.categories.map(o => {
      const a = Bsa(o.estimatedTokens);
      return {
        id: o.id,
        label: o.label,
        tokens: a,
        displayTokens: v7e(a),
        color: $Zp[o.id],
        ...(o.characterCount !== void 0 ? {
          characterCount: o.characterCount
        } : {})
      };
    }).filter(o => o.tokens > 0),
    i = n.reduce((o, a) => o + a.tokens, 0),
    r = Math.max(Bsa(e.totalUsedTokens), i),
    s = Math.max(0, r - i);
  return s > 0 && n.push({
    id: "uncategorized",
    label: "Other",
    tokens: s,
    displayTokens: v7e(s),
    color: $Zp.uncategorized
  }), {
    categories: n,
    contextWindowLabel: v7e(t, !1),
    contextWindowSize: t,
    percentFullLabel: UUy({
      totalTokensUsed: r,
      contextWindowSize: t
    }),
    totalTokensLabel: `~${v7e(r)}`,
    totalTokensUsed: r
  };
}
Qzt(), I(), I(), ti(), Qt(), L5o(), g_o();
import { useCallback as HZp, useRef as Men, useSyncExternalStore as WZp } from "./react-runtime/react/esm-index-production.js";
function HUy(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n] && !lat(e[n], t[n])) return !1;
  return !0;
}
function WUy(e, t) {
  if (e.size !== t.size) return !1;
  for (const n of e) if (!t.has(n)) return !1;
  return !0;
}
function GUy(e, t) {
  if (e.size !== t.size) return !1;
  for (const [n, i] of e) {
    if (!t.has(n)) return !1;
    const r = t.get(n);
    if (i !== r && !lat(i, r)) return !1;
  }
  return !0;
}
function jUy(e, t) {
  const n = Object.keys(e),
    i = Object.keys(t);
  if (n.length !== i.length) return !1;
  for (const r of n) {
    if (!Object.hasOwn(t, r)) return !1;
    const s = e[r],
      o = t[r];
    if (s !== o && !lat(s, o)) return !1;
  }
  return !0;
}
function lat(e, t) {
  return e === t ? !0 : Array.isArray(e) && Array.isArray(t) ? HUy(e, t) : Ae.isUri(e) && Ae.isUri(t) ? e.toString() === t.toString() : e instanceof Set && t instanceof Set ? WUy(e, t) : e instanceof Map && t instanceof Map ? GUy(e, t) : e && t && typeof e == "object" && typeof t == "object" && !Array.isArray(e) && !Array.isArray(t) && Object.getPrototypeOf(e) === Object.prototype && Object.getPrototypeOf(t) === Object.prototype ? jUy(e, t) : e === t;
}
function GZp(e, t, n) {
  const i = Men({
      initialized: !1
    }),
    r = Men(void 0),
    s = Men(!0),
    o = Men(e),
    a = Men(t);
  o.current = e, a.current = t;
  const c = n ? t : void 0,
    l = () => yr(() => {
      const h = i.current,
        p = r.current;
      if (n && h.initialized && p !== void 0 && p.store === o.current && p.selector === a.current && h.store === o.current && h.selector === a.current && !s.current) return h.value;
      let g;
      try {
        g = a.current(o.current);
      } catch (v) {
        if (S3n(v) && h.initialized) return h.value;
        throw v;
      }
      const f = s.current;
      if (s.current = !1, h.initialized && (!n || h.store === o.current && h.selector === a.current)) {
        if (lat(h.value, g)) return i.current = {
          initialized: !0,
          value: h.value,
          store: o.current,
          selector: a.current
        }, h.value;
        f && glr("bridge.selector");
      }
      return i.current = {
        initialized: !0,
        value: g,
        store: o.current,
        selector: a.current
      }, g;
    }),
    u = HZp(h => {
      let p = !0;
      const g = kD(f => (sn(() => {
        const v = n ? e : o.current,
          b = c ?? a.current;
        let y;
        try {
          y = b(v);
        } catch (w) {
          if (!S3n(w)) throw w;
          p = !1, s.current = !0;
          return;
        }
        if (p) {
          p = !1, n && yr(() => {
            r.current = {
              store: v,
              selector: b
            };
            const w = i.current;
            (!w.initialized || w.store !== v || w.selector !== b || !lat(w.value, y)) && (i.current = {
              initialized: !0,
              value: y,
              store: v,
              selector: b
            }), s.current = !1;
          });
          return;
        }
        s.current = !0, yr(() => h());
      }), f));
      return () => {
        g();
        const f = r.current;
        n && f !== void 0 && f.store === e && f.selector === c && (r.current = void 0);
      };
    }, [e, c]);
  return WZp(u, l, l);
}
function FH(e, t) {
  return GZp(e, t, !1);
}
function nce(e, t) {
  return GZp(e, t, !0);
}
function jZp(e, t) {
  t.dispose = kD(n => {
    let i = !0;
    return sn(() => {
      let r;
      try {
        r = e.selector(e.store, t.key, t.inputs);
      } catch (o) {
        if (!S3n(o)) throw o;
        i = !1;
        return;
      }
      const s = !lat(t.value, r);
      if (s && (t.value = r, e.version++), i) {
        i = !1;
        return;
      }
      s && (glr("bridge.keyed"), yr(() => e.onStoreChange?.()));
    }), n;
  });
}