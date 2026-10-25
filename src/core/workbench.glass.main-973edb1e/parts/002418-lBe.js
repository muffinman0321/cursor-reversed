function lBe(t, e, n = {}) {
  const r = as().storageService,
    {
      scope: s = 1,
      target: o = 0,
      serializer: a = JSON.stringify,
      deserializer: l = JSON.parse
    } = n,
    c = () => {
      const b = r.get(t, s);
      return b !== void 0 ? l(b) : e;
    },
    [u, d] = Yt(c());
  let h = !1;
  const p = b => {
      h = !0, r.store(t, a(b), s, o);
    },
    f = b => {
      const y = typeof b == "function" ? b(u()) : b;
      d(() => y), p(y);
    },
    g = new Pt(),
    _ = g.add(new ei());
  return tu(() => {
    g.add(r.onDidChangeValue(s, t, g)(() => {
      if (h) {
        h = !1;
        return;
      }
      d(() => c());
    })), _.value = r.onWillSaveState(() => {
      p(u());
    });
  }), Zn(() => {
    g.dispose();
  }), [u, f];
}
var lNn = L({
  "usePersistentState.js"() {
    "use strict";

    E(), _i(), Ve(), Vo();
  }
});
function z60(t) {
  return !t || t.length === 0 ? !1 : t.includes("glass") && !t.includes("ide");
}
function _4g(t) {
  return !t || t.length === 0 ? !1 : t.includes("ide") && !t.includes("glass");
}
var b4g = L({
  "creditGrantClientTypeUiUtils.js"() {
    "use strict";

    E();
  }
});
function cNn(t) {
  return t === k4g;
}
function uws(t) {
  const e = Number(t) / 100;
  return e === Math.floor(e) ? `$${Math.floor(e)}` : `$${e.toFixed(2)}`;
}
function y4g(t) {
  return `${uws(t)} in Cloud Agent Credits Granted`;
}
function S4g(t, e) {
  return `We gave you ${uws(t)} in Cloud Agent credits because you hit your usage limit this cycle. No action is required from you.${e ? ` ${e}.` : ""}`;
}
function $Fl(t) {
  const e = Number(t) - Date.now();
  if (e <= 0) return "Expired";
  if (e < 1e3 * 60 * 60) {
    const i = Math.max(1, Math.ceil(e / 6e4));
    return `Expires in ${i} minute${i === 1 ? "" : "s"}`;
  }
  const n = Math.max(0, Math.round(e / (1e3 * 60 * 60)));
  if (n > 24) {
    const i = Math.max(1, Math.ceil(n / 24));
    return `Expires in ${i} day${i === 1 ? "" : "s"}`;
  }
  return `Expires in ${n} hour${n === 1 ? "" : "s"}`;
}
var k4g,
  dws = L({
    "creditGrantFormattingUtils.js"() {
      "use strict";

      E(), k4g = "unblock_first_half_billing_cycle_cloud_users";
    }
  });
function w4g({
  selectedGrant: t,
  activeGrants: e
}) {
  return cNn(t.source) ? e.filter(n => cNn(n.source)).map(n => n.grantId) : [t.grantId];
}
var C4g = L({
  "creditGrantDismissalUtils.js"() {
    "use strict";

    E(), dws();
  }
});
function T4g(t, e) {
  const i = e.find(r => r.name === t)?.clientDisplayName ?? t;
  return FMn(i);
}
var E4g = L({
  "creditGrantModelDisplayNameUtils.js"() {
    "use strict";

    E(), z_s();
  }
});
function V60({
  stage: t,
  isInSlowPool: e
}) {
  return kss(t) || e;
}
var K60 = L({
    "unifiedUsageBannerShared.js"() {
      "use strict";

      E(), Ebe();
    }
  }),
  Y60 = L({
    "UsageLimitPolicyBanner.css"() {}
  });
function X60(t) {
  const {
    modelToSwitchTo: e,
    shouldAutoSwitch: n,
    hasComposerHandle: i,
    effectiveConfig: r,
    lastSwitchedModel: s,
    isRoutedThroughByok: o,
    isTargetDisabled: a
  } = t;
  if (!e) return {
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
  const l = r?.modelName,
    c = h2f(l) ?? l;
  return c && o(c) ? {
    kind: "skip",
    reason: "byok-exempt",
    currentModelName: l,
    byokModelSlug: c
  } : a(e) ? {
    kind: "skip",
    reason: "target-disabled",
    currentModelName: l,
    byokModelSlug: c
  } : l === e ? {
    kind: "skip",
    reason: "already-on-target",
    currentModelName: l,
    byokModelSlug: c
  } : s === e ? {
    kind: "skip",
    reason: "already-switched",
    currentModelName: l,
    byokModelSlug: c
  } : {
    kind: "switch",
    modelName: e,
    maxMode: !1,
    currentModelName: l,
    byokModelSlug: c
  };
}
function I4g(t) {
  return t.action === "requestLimitIncrease" && t.limitType !== "seat-tier-upgrade";
}
function Q60(t) {
  return t.creditRequestButtonHidden && t.serverPrimaryIsCreditRequest ? !1 : t.hasServerPrimaryButton || t.canConfigureSpendLimit ? !0 : t.creditRequestButtonHidden !== !0;
}
var Z60 = L({
  "usageLimitPolicyBannerShared.js"() {
    "use strict";

    E(), p2f();
  }
});
function J60() {
  return x4g();
}
function e50(t) {
  switch (t) {
    case Ur.FREE:
    case Ur.FREE_TRIAL:
      return "Upgrade for extended usage & faster responses";
    case Ur.PRO:
    case Ur.PRO_STUDENT:
      return "Upgrade for 3x usage & faster responses";
    case Ur.PRO_PLUS:
      return "Upgrade for 20x usage & faster responses";
    case Ur.ULTRA:
      return "Total usage limit reached";
    case Ur.ENTERPRISE:
      return "Usage limit reached";
    case Ur.EXPRESS:
      return "Usage limit reached";
    case Ur.PREMIUM:
    case Ur.PLUS:
    case Ur.SUPER:
    case Ur.UNIFIED_ULTRA:
      return "Usage limit reached";
    default:
      {
        const e = t;
        return "Usage limit reached";
      }
  }
}
function t50(t) {
  switch (t) {
    case Ur.FREE:
    case Ur.FREE_TRIAL:
      return "You've reached your Free plan limit. Upgrade to Pro for expanded agent usage.";
    case Ur.PRO:
    case Ur.PRO_STUDENT:
      return "You've reached your limit. Responses may be slower. Upgrade to Pro+ for 3x more usage.";
    case Ur.PRO_PLUS:
      return "You've reached your limit. Responses may be slower. Upgrade to Ultra for 20x more usage.";
    case Ur.ULTRA:
      return "You've reached your monthly limit. Set a new on-demand limit to continue.";
    case Ur.ENTERPRISE:
      return "You've reached your team's usage limit.";
    case Ur.EXPRESS:
      return "You've reached your usage limit.";
    case Ur.PREMIUM:
    case Ur.PLUS:
    case Ur.SUPER:
    case Ur.UNIFIED_ULTRA:
      return "You've reached your usage limit.";
    default:
      {
        const e = t;
        return "You've reached your usage limit.";
      }
  }
}
function n50(t) {
  switch (t) {
    case Ur.FREE:
    case Ur.FREE_TRIAL:
      return "Upgrade to Pro";
    case Ur.PRO:
    case Ur.PRO_STUDENT:
      return "Upgrade to Pro+";
    case Ur.PRO_PLUS:
      return "Upgrade to Ultra";
    case Ur.ULTRA:
    case Ur.ENTERPRISE:
      return "Set a new limit";
    case Ur.EXPRESS:
      return "Upgrade";
    case Ur.PREMIUM:
    case Ur.PLUS:
    case Ur.SUPER:
    case Ur.UNIFIED_ULTRA:
      return "Upgrade";
    default:
      {
        const e = t;
        return "Upgrade";
      }
  }
}
function i50(t) {
  return "Get faster responses";
}
function r50(t) {
  switch (t) {
    case Ur.FREE:
    case Ur.FREE_TRIAL:
      return "pro";
    case Ur.PRO:
    case Ur.PRO_STUDENT:
      return "pro_plus";
    case Ur.PRO_PLUS:
      return "ultra";
    case Ur.ULTRA:
    case Ur.ENTERPRISE:
      return null;
    case Ur.EXPRESS:
      return null;
    case Ur.PREMIUM:
    case Ur.PLUS:
    case Ur.SUPER:
    case Ur.UNIFIED_ULTRA:
      return null;
    default:
      {
        const e = t;
        return null;
      }
  }
}
function s50(t) {
  const e = as(),
    n = e.usageLimitPolicyStatusService;
  let i = !1;
  tu(() => {
    n.addConsumer(), i = !0, n.refetch();
  }), Zn(() => {
    i && n.removeConsumer();
  });
  const r = n.status,
    s = vt(() => {
      const Q = n.autoSwitchNoticeComposerId();
      return Q !== void 0 && Q !== t?.composerDataHandle?.().composerId;
    }),
    o = vt(() => e.cursorAuthenticationService.reactiveMembershipType() === Ur.ENTERPRISE),
    a = pXt(Mpe, "group", () => {
      const Q = r();
      return Q === null || s() ? !1 : saf({
        stage: Q.stage,
        isInSlowPool: Q.isInSlowPool === !0,
        isEnterprise: o()
      });
    }),
    l = N2("limit_hit_ui_kill_switch"),
    c = vt(() => PCe({
      group: a(),
      killSwitch: l(),
      isEnterprise: o()
    })),
    u = vt(() => !s() && kss(r()?.stage)),
    d = vt(() => e.cursorAuthenticationService.reactiveMembershipType()),
    h = vt(() => r()?.canConfigureSpendLimit === !0),
    p = vt(() => r()?.hasPendingRequest === !0),
    f = vt(() => r()?.primaryButton),
    g = vt(() => r()?.creditRequestButtonHidden === !0),
    _ = vt(() => {
      const Q = f();
      if (Q?.action.case !== "dashboardAction") return !1;
      const X = Q.action.value;
      return I4g({
        action: X.action,
        limitType: X.args.limitType
      });
    }),
    b = vt(() => Q60({
      hasServerPrimaryButton: f() !== void 0,
      serverPrimaryIsCreditRequest: _(),
      canConfigureSpendLimit: h(),
      creditRequestButtonHidden: g()
    })),
    y = vt(() => {
      const Q = f();
      return Q !== void 0 ? Q.label : h() ? "Set new limit" : "Request limit increase";
    }),
    S = vt(() => {
      const Q = f();
      return Q === void 0 || Q.action.case === "url" ? !1 : p();
    }),
    k = vt(() => n50(d())),
    w = vt(() => {
      const Q = r();
      return Q !== null && Q.isInSlowPool === !0;
    }),
    T = vt(() => {
      const Q = r();
      return Q ? Q.allowedModelIds && Q.allowedModelIds.length > 0 || Q.allowedModelTags && Q.allowedModelTags.length > 0 : !1;
    }),
    I = vt(() => {
      const Q = r();
      if (!Q) return null;
      const X = Q.allowedModelIds,
        ee = Q.allowedModelTags;
      if (X && X.length > 0) return aBe(X);
      if (ee && ee.length > 0) {
        const ie = e.aiSettingsService.getAvailableModelsReactiveWithStatus({
          specificModelField: "composer"
        }).filter(se => lws(se.name, se.clientDisplayName, ee));
        if (ie.length === 0) return null;
        const re = ie.map(se => se.name);
        return aBe(re);
      }
      return null;
    });
  let A = null;
  jn(() => {
    const Q = I(),
      X = T();
    if (Q && X) {
      const ee = t?.composerDataHandle?.(),
        te = e.reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelOverrideDisabled,
        ie = X60({
          modelToSwitchTo: Q,
          shouldAutoSwitch: X,
          hasComposerHandle: ee !== void 0,
          effectiveConfig: ee ? e.modelConfigService.getEffectiveModelConfigForComposer(ee) : void 0,
          lastSwitchedModel: A,
          isRoutedThroughByok: re => rYt(re, e.reactiveStorageService.applicationUserPersistentStorage),
          isTargetDisabled: re => !!te?.includes(re) || e.adminSettingsService.isModelBlocked(re)
        });
      if (ie.kind === "skip" && ie.reason === "byok-exempt") {
        e.structuredLogService.info("composer", "UsageLimitPolicyBanner: BYOK exemption skipped auto-switch", {
          subkey: "usage_limit_banner_byok_exempt",
          currentModelName: ie.byokModelSlug ?? ie.currentModelName ?? "",
          targetModel: Q
        });
        return;
      }
      ie.kind === "switch" && ee && (e.aiSettingsService.enableModel(Q), e.modelConfigService.setModelConfigForComposer(ee, {
        modelName: ie.modelName,
        maxMode: ie.maxMode
      }), e.structuredLogService.info("composer", "UsageLimitPolicyBanner: auto-switched composer to allowed model", {
        subkey: "usage_limit_banner_auto_switch",
        fromModel: ie.currentModelName ?? "",
        toModel: Q,
        maxMode: String(ie.maxMode)
      }), A = Q);
    }
    X || (A = null);
  });
  const P = vt(() => t?.composerDataHandle?.()?.data?.status ?? "none"),
    [M, N] = Yt(!1);
  let O;
  const U = vt(() => t?.position !== "below");
  jn(() => {
    P() === "generating" ? (O !== void 0 && clearTimeout(O), O = setTimeout(() => {
      P() === "generating" && N(!0), O = void 0;
    }, L4g)) : (O !== void 0 && (clearTimeout(O), O = void 0), N(!1)), Zn(() => {
      O !== void 0 && (clearTimeout(O), O = void 0);
    });
  }), Zn(() => {
    O !== void 0 && clearTimeout(O);
  });
  const j = () => {
      const Q = `${e.cursorCredsService.getSettingsUrl()}?tab=spending`;
      e.openerService.open(Q, {
        allowContributedOpeners: !0,
        openExternal: !0
      });
    },
    $ = () => {
      const Q = f();
      if (Q === void 0) {
        if (h()) {
          j();
          return;
        }
        if (g()) return;
        const ee = r()?.limitType === "team" ? "team" : "user-team";
        H({
          limitType: ee
        }, "Limit increase request sent to your team admin");
        return;
      }
      switch (Q.action.case) {
        case "url":
          {
            e.openerService.open(Q.action.value.url, {
              allowContributedOpeners: !0,
              openExternal: !0
            });
            return;
          }
        case "dashboardAction":
          {
            const X = Q.action.value;
            if (X.action === O4g.REQUEST_LIMIT_INCREASE) {
              if (g() && I4g({
                action: X.action,
                limitType: X.args.limitType
              })) return;
              const ee = {
                ...X.args
              };
              H(ee, X.successMessage ?? "Limit increase request sent to your team admin");
              return;
            }
            e.notificationService.warn("Unable to perform this action on this version of Cursor. Please update to the latest version.");
            return;
          }
        default:
          {
            e.notificationService.warn("Unable to perform this action on this version of Cursor. Please update to the latest version.");
            return;
          }
      }
    },
    H = async (Q, X) => {
      try {
        const te = await (await e.cursorAuthenticationService.dashboardClient()).clientAction({
          action: "requestLimitIncrease",
          args: Q
        });
        te.success ? e.notificationService.info(te.infoMessage || X) : e.notificationService.warn(te.errorMessage || "Failed to send limit increase request");
      } catch (ee) {
        e.composerLogService.error("Failed to request limit increase:", ee), e.notificationService.error(ee instanceof Error ? ee.message : "Failed to send limit increase request");
      }
    },
    W = vt(() => e.usageDataService.nextUpgrade()?.dashboardAction);
  jn(() => {
    GFe(d()) && e.usageDataService.prefetch();
  });
  const z = () => {
      const Q = W();
      if (Q !== void 0) {
        iXt({
          cursorAuthService: e.cursorAuthenticationService,
          notificationService: e.notificationService,
          openerService: e.openerService,
          cursorCredsService: e.cursorCredsService,
          uiOverlayService: e.uiOverlayService
        }, Q);
        return;
      }
      const X = r50(d());
      if (X === null) {
        $();
        return;
      }
      const ie = `${e.cursorCredsService.getSettingsUrl()}?tab=subscription&upgrade=${X === "pro_plus" ? "pro-plus" : X}`;
      e.openerService.open(ie, {
        allowContributedOpeners: !0,
        openExternal: !0
      });
    },
    K = vt(() => {
      const Q = r(),
        X = U(),
        ee = d();
      return ee === Ur.ENTERPRISE ? Q?.errorTitle ?? "" : Q?.isInSlowPool ? X ? i50(ee) : e50(ee) : Q?.errorTitle ? Q.errorTitle : "";
    }),
    G = vt(() => {
      const Q = r(),
        X = d();
      return X === Ur.ENTERPRISE ? Q?.errorDetail ?? "" : Q?.isInSlowPool ? t50(X) : Q?.errorDetail ? Q.errorDetail : "";
    }),
    Y = vt(() => {
      const Q = d();
      return GFe(Q) ? W() !== void 0 : Q !== Ur.ULTRA && Q !== Ur.ENTERPRISE && Q !== Ur.EXPRESS;
    });
  return Ie(Bt, {
    get when() {
      return Kr(() => !!c())() && u();
    },
    get fallback() {
      return Ie(Bt, {
        get when() {
          return w();
        },
        get children() {
          var Q = N4g(),
            X = Q.firstChild;
          return je(X, Ie(Bt, {
            get when() {
              return U();
            },
            get children() {
              var ee = R4g(),
                te = ee.firstChild,
                ie = te.firstChild;
              return je(te, Ie(Bt, {
                get when() {
                  return M();
                },
                get children() {
                  return Ie(J60, {});
                }
              }), ie), je(ie, K), je(ee, Ie(Bt, {
                get when() {
                  return Y();
                },
                get children() {
                  return Ie(Xp, {
                    type: "secondary",
                    get title() {
                      return k();
                    },
                    onClick: z
                  });
                }
              }), null), je(ee, Ie(Bt, {
                get when() {
                  return b();
                },
                get children() {
                  return Ie(Xp, {
                    type: "primary",
                    size: "small",
                    get title() {
                      return y();
                    },
                    onClick: $,
                    get disabled() {
                      return S();
                    }
                  });
                }
              }), null), ee;
            }
          }), null), je(X, Ie(Bt, {
            get when() {
              return !U();
            },
            get children() {
              return [(() => {
                var ee = P4g(),
                  te = ee.firstChild;
                return je(te, K), ee;
              })(), Ie(Bt, {
                get when() {
                  return G();
                },
                get children() {
                  var ee = M4g();
                  return je(ee, G), ee;
                }
              }), (() => {
                var ee = D4g();
                return je(ee, Ie(Bt, {
                  get when() {
                    return Y();
                  },
                  get children() {
                    return Ie(Xp, {
                      type: "secondary",
                      get title() {
                        return k();
                      },
                      onClick: z
                    });
                  }
                }), null), je(ee, Ie(Bt, {
                  get when() {
                    return b();
                  },
                  get children() {
                    return Ie(Xp, {
                      type: "primary",
                      get title() {
                        return y();
                      },
                      onClick: $,
                      get disabled() {
                        return S();
                      }
                    });
                  }
                }), null), ee;
              })()];
            }
          }), null), Wn(ee => {
            var te = t?.position === "below",
              ie = !!U(),
              re = !!U();
            return te !== ee.e && Q.classList.toggle("usage-limit-policy-banner-below", ee.e = te), ie !== ee.t && Q.classList.toggle("usage-limit-policy-banner-minimized", ee.t = ie), re !== ee.a && X.classList.toggle("usage-limit-policy-banner-content-minimized", ee.a = re), ee;
          }, {
            e: void 0,
            t: void 0,
            a: void 0
          }), Q;
        }
      });
    },
    get children() {
      var Q = A4g();
      return je(Q, Ie(ZDg, {})), Wn(() => Lr(Q, t?.position === "below" ? "usage-limit-policy-bubble-gap-below" : "usage-limit-policy-bubble-gap")), Q;
    }
  });
}
var x4g,
  A4g,
  R4g,
  P4g,
  M4g,
  D4g,
  N4g,
  L4g,
  O4g,
  o50 = L({
    "UsageLimitPolicyBanner.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), Hm(), cMe(), cws(), Vo(), u5(), Y60(), Z60(), c5(), Ebe(), Qks(), CTe(), x4g = Ct("<span class=usage-limit-policy-banner-dots aria-label=loading><span class=usage-limit-policy-banner-dot></span><span class=usage-limit-policy-banner-dot></span><span class=usage-limit-policy-banner-dot>"), A4g = Ct("<div>"), R4g = Ct("<div class=usage-limit-policy-banner-minimized-content><div class=usage-limit-policy-banner-minimized-text><span class=usage-limit-policy-banner-minimized-title>"), P4g = Ct("<div class=usage-limit-policy-banner-header><div class=usage-limit-policy-banner-title>"), M4g = Ct("<div class=usage-limit-policy-banner-detail>"), D4g = Ct("<div class=usage-limit-policy-banner-actions>"), N4g = Ct("<div class=usage-limit-policy-banner><div class=usage-limit-policy-banner-content>"), L4g = 200, O4g = {
        REQUEST_LIMIT_INCREASE: "requestLimitIncrease"
      };
    }
  });
function a50(t) {
  const e = as(),
    n = vt(() => e.aiSettingsService.getAvailableModelsReactiveWithStatus({
      specificModelField: "composer"
    })),
    i = vt(() => {
      const f = t.grant.allowedModelIds,
        g = t.grant.allowedModelTags;
      if (f && f.length > 0) return aBe(f);
      const _ = (t.grant.allowedModelSelections ?? []).find(b => b.maxMode !== !0 && b.parameters.length === 0);
      if (_ !== void 0) return aBe([_.modelId]);
      if (g && g.length > 0) {
        const y = n().filter(k => lws(k.name, k.clientDisplayName, g));
        if (y.length === 0) return null;
        const S = y.map(k => k.name);
        return aBe(S);
      }
      return null;
    }),
    r = () => {
      const f = i(),
        g = t.composerDataHandle?.();
      !f || e.adminSettingsService.isModelBlocked(f) || (e.aiSettingsService.enableModel(f), g ? e.modelConfigService.setModelConfigForComposer(g, {
        modelName: f,
        maxMode: !1
      }) : e.modelConfigService.setModelConfig("composer", {
        modelName: f,
        maxMode: !1
      }), t.onDismiss());
    },
    s = vt(() => cNn(t.grant.source)),
    o = vt(() => {
      const f = uws(t.grant.totalCents);
      if (s()) return y4g(t.grant.totalCents);
      const g = i();
      return g ? `Use your ${f} free ${T4g(g, n())} credits` : `Use your ${f} free credits`;
    }),
    a = vt(() => t.grant.expiresAtMs),
    [l, c] = Yt("");
  jn(() => {
    const f = a(),
      g = () => {
        c($Fl(f));
      };
    g();
    const _ = window.setInterval(g, 6e4);
    Zn(() => {
      window.clearInterval(_);
    });
  });
  const u = vt(() => {
      const f = l();
      return s() ? S4g(t.grant.totalCents, f) : f;
    }),
    d = vt(() => "Switch"),
    h = vt(() => z60(t.grant.allowedClientTypes)),
    p = () => {
      e.commandService.executeCommand(ime, {
        agentsWindowOpenSource: "ide_usage_credit_banner_agents_window_button"
      });
    };
  return Ie(B4g, {
    "data-banner-type": "credit_grant",
    get description() {
      return u() || void 0;
    },
    dismissLabel: "Dismiss credit grant",
    leadingIcon: "gift",
    onDismiss: () => t.onDismiss(),
    get onPrimaryAction() {
      return i() ? r : void 0;
    },
    get onSecondaryAction() {
      return h() ? p : void 0;
    },
    get position() {
      return t.position;
    },
    get primaryActionLabel() {
      return Kr(() => !!i())() ? d() : void 0;
    },
    get secondaryActionLabel() {
      return h() ? "Use in Agents Window" : void 0;
    },
    get title() {
      return o();
    },
    truncate: !0
  });
}
function F4g(t) {
  const n = as().usageLimitPolicyStatusService;
  let i = !1;
  tu(() => {
    n.addConsumer(), i = !0, n.refetch();
  }), Zn(() => {
    i && n.removeConsumer();
  });
  const r = n.status,
    s = n.activeGrants,
    [o, a] = lBe(U4g, [], {
      scope: 0,
      target: 0
    }),
    l = vt(() => {
      const p = r();
      return p === null ? !1 : V60({
        stage: p.stage,
        isInSlowPool: p.isInSlowPool === !0
      });
    }),
    c = vt(() => {
      const p = s(),
        f = o();
      if (!p || p.length === 0) return null;
      const g = p.filter(b => !f.includes(b.grantId) && b.showInClient !== !1 && (t?.position !== "below" || !cNn(b.source)));
      return g.length === 0 ? null : [...g].sort((b, y) => {
        const S = BigInt(b.grantId),
          k = BigInt(y.grantId);
        return k > S ? 1 : k < S ? -1 : 0;
      })[0] ?? null;
    });
  jn(() => {
    const p = s(),
      f = o();
    if (!p || p.length === 0 || f.length === 0) return;
    const g = new Set(p.map(b => b.grantId)),
      _ = f.filter(b => g.has(b));
    _.length !== f.length && a(_);
  });
  const u = p => {
      const f = w4g({
        selectedGrant: p,
        activeGrants: s() ?? [p]
      });
      a(g => {
        const _ = f.filter(b => !g.includes(b));
        return _.length === 0 ? g : [...g, ..._];
      });
    },
    d = vt(() => l()),
    h = vt(() => !l() && c() !== null);
  return [Ie(Bt, {
    get when() {
      return d();
    },
    get children() {
      return Ie(s50, {
        get position() {
          return t?.position;
        },
        get composerDataHandle() {
          return t?.composerDataHandle;
        }
      });
    }
  }), Ie(Bt, {
    get when() {
      return h();
    },
    get children() {
      return Ie(Bt, {
        get when() {
          return c();
        },
        children: p => Ie(a50, {
          get grant() {
            return p();
          },
          get position() {
            return t?.position;
          },
          onDismiss: () => u(p()),
          get composerDataHandle() {
            return t?.composerDataHandle;
          }
        })
      });
    }
  })];
}
var B4g,
  U4g,
  l50 = L({
    "UnifiedUsageBanner.js"() {
      "use strict";

      E(), ut(), ut(), _i(), cws(), zx(), Pw(), Vo(), lNn(), b4g(), C4g(), dws(), E4g(), W3g(), K60(), o50(), B4g = tx($3g), U4g = "cursor.dismissedCreditGrantIds";
    }
  }),
  c50 = L({
    "keycaps.css"() {}
  });
function u50(t) {
  return H4g[t] ?? t;
}
function d50(t) {
  const e = vt(() => t.combo.split("+").map(n => n.trim()).filter(n => n.length > 0));
  return (() => {
    var n = j4g();
    return je(n, Ie(dfn, {
      get each() {
        return e();
      },
      children: i => (() => {
        var r = $4g();
        return je(r, () => u50(i())), r;
      })()
    })), Wn(() => Lr(n, `keycaps ${t.class ?? ""}`.trim())), n;
  })();
}
var j4g,
  $4g,
  H4g,
  h50 = L({
    "keycaps.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), _i(), c50(), j4g = Ct("<span>"), $4g = Ct("<span class=keycap>"), H4g = {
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
    }
  }),
  p50 = L({
    "ExternalLink.css"() {}
  });
function m50(t) {
  return (() => {
    var e = W4g();
    return xM(e, "click", t.onClick), je(e, () => t.children), Wn(n => {
      var i = `external-link ${t.class ?? ""}`.trim(),
        r = t.href,
        s = t.title,
        o = t.style;
      return i !== n.e && Lr(e, n.e = i), r !== n.t && So(e, "href", n.t = r), s !== n.a && So(e, "title", n.a = s), n.o = Ka(e, o, n.o), n;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0
    }), e;
  })();
}
var W4g,
  f50 = L({
    "ExternalLink.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), p50(), W4g = Ct('<a target=_blank rel="noopener noreferrer">');
    }
  });
function g50(t, e) {
  return e && typeof e == "object" && e.__type === "Uint8Array" && typeof e.hex == "string" ? oie(e.hex) : e;
}
function v50(t) {
  const e = eat.deserialize(t);
  return JSON.parse(e, g50);
}
async function _50(t, e, n) {
  try {
    const i = await t.getBlob(e, n);
    return i === void 0 ? void 0 : UPk(v50(i));
  } catch {
    return;
  }
}
async function b50(t) {
  const {
      rootPromptMessagesJson: e,
      blobStore: n,
      ctx: i
    } = t,
    r = new Map();
  let s = !1;
  const {
    tree: o
  } = await VPk(e.length, async a => {
    const l = e[a],
      c = av(l);
    let u = r.get(c);
    u === void 0 && (u = _50(n, i, l), r.set(c, u));
    const d = await u;
    return s ||= d === void 0, d;
  }, {
    concurrency: G4g,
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
var G4g,
  y50 = L({
    "promptContextUsageTree.js"() {
      "use strict";

      E(), TP(), TE(), G4g = 8;
    }
  }),
  HFl,
  hws,
  q4g = L({
    "contextUsageCanvasConstants.js"() {
      "use strict";

      E(), HFl = "contextUsage", hws = "__context_usage_canvas_top__";
    }
  }),
  z4g = {};
fa(z4g, {
  CONTEXT_USAGE_CANVAS_SOURCE: () => V4g
});