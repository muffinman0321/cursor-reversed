function d6l({
  storageService: t,
  analyticsService: e,
  cursorCredsService: n,
  cursorAuthenticationService: i,
  openerService: r,
  composerLogService: s
}) {
  const o = qO(t, "lastPaymentFailed"),
    a = qO(t, "pendingCancellationDate"),
    l = qO(t, "paymentRecoveryAction"),
    c = ny0(l),
    u = ND0(OD0, FD0);
  cLi(() => (Uie.mountedHosts += 1, () => {
    Uie.mountedHosts -= 1, Uie.mountedHosts === 0 && (Uie.refreshOnFocus?.dispose(), Uie.refreshOnFocus = void 0);
  }), []);
  const [d, h] = KJ({
      storageService: t,
      key: Fzf,
      scope: 0,
      defaultValue: !1,
      decode: u6l
    }),
    [p, f] = KJ({
      storageService: t,
      key: Bzf,
      scope: 0,
      defaultValue: !1,
      decode: u6l
    }),
    [g, _] = KJ({
      storageService: t,
      key: Uzf,
      scope: 0,
      defaultValue: null,
      decode: LD0
    }),
    b = o === !0,
    y = iy0(a);
  cLi(() => {
    cy0({
      lastPaymentFailed: b,
      paymentFailedDismissed: d
    }) && h(!1);
  }, [b, d, h]), cLi(() => {
    uy0({
      paymentRecoveryAction: c,
      mandateReauthorizationDismissed: p
    }) && f(!1);
  }, [p, c, f]), cLi(() => {
    dy0({
      pendingCancellationDate: y,
      pendingCancellationDismissalState: g
    }) && _(null);
  }, [y, g, _]);
  const S = ly0({
      lastPaymentFailed: b,
      paymentRecoveryAction: c,
      paymentFailedDismissed: d,
      mandateReauthorizationDismissed: p,
      pendingCancellationDate: y,
      pendingCancellationDismissalState: g
    }),
    k = S === "pending_cancellation" && y ? sy0(y) : "",
    w = MD0(A => {
      BD0(e, A, s);
    });
  cLi(() => {
    if (S === null) return;
    const A = e0s[S];
    return e0s[S] = A + 1, A === 0 && w(S), () => {
      e0s[S] -= 1;
    };
  }, [S]);
  const T = N3g(() => {
      if (S === "failed_payment") {
        h(!0);
        return;
      }
      if (S === "mandate_reauthorization") {
        f(!0);
        return;
      }
      S === "pending_cancellation" && _({
        dismissedAtMs: Date.now()
      });
    }, [S, f, h, _]),
    I = N3g(() => {
      if (!S || Uie.pending) return;
      if (UD0(e, S), S === "mandate_reauthorization") {
        L3g(!0);
        const P = () => {
          if (Uie.mountedHosts === 0) return !1;
          Uie.refreshOnFocus?.dispose();
          const M = () => {
              Uie.refreshOnFocus?.dispose(), Uie.refreshOnFocus = void 0, i.refreshMembership();
            },
            N = new Pt();
          for (const {
            window: O
          } of qte()) N.add(si(O, "focus", M, {
            once: !0
          }));
          return Uie.refreshOnFocus = N, !0;
        };
        i.createExpressMandateReauthorizationSession().then(M => P() ? r.open(M, {
          openExternal: !0,
          skipValidation: !0
        }) : !1).catch(() => {
          if (!P()) return !1;
          const M = `${n.getSettingsUrl()}${tMi}`;
          return r.open(M, {
            openExternal: !0
          });
        }).finally(() => {
          L3g(!1);
        });
        return;
      }
      const A = `${n.getSettingsUrl()}${tMi}`;
      r.open(A, {
        openExternal: !0
      }), T();
    }, [S, e, i, n, r, T]);
  return DD0(() => ({
    activeBannerType: S,
    formattedCancellationDate: k,
    dismissActiveBanner: T,
    isPrimaryActionPending: u,
    performPrimaryAction: I
  }), [S, k, T, u, I]);
}
function h6l(t) {
  t.activeBannerType !== "mandate_reauthorization" && t.dismissActiveBanner();
}
var e0s,
  Uie,
  O3n = L({
    "useBillingStatusBannerModel.react.js"() {
      "use strict";

      E(), qn(), Ve(), VJ(), $Te(), nMi(), e0s = {
        failed_payment: 0,
        mandate_reauthorization: 0,
        pending_cancellation: 0
      }, Uie = {
        pending: !1,
        mountedHosts: 0,
        refreshOnFocus: void 0,
        listeners: new Set()
      };
    }
  });
import { useEffect as O3g } from "./react-runtime/react/esm-index-production.js";
import { jsx as vAt, jsxs as t0s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function jD0({
  position: t,
  onVisibilityChange: e,
  storageService: n,
  analyticsService: i,
  cursorCredsService: r,
  cursorAuthenticationService: s,
  openerService: o,
  composerLogService: a
}) {
  const {
      activeBannerType: l,
      formattedCancellationDate: c,
      dismissActiveBanner: u,
      isPrimaryActionPending: d,
      performPrimaryAction: h
    } = d6l({
      storageService: n,
      analyticsService: i,
      cursorCredsService: r,
      cursorAuthenticationService: s,
      openerService: o,
      composerLogService: a
    }),
    p = l !== null;
  if (O3g(() => {
    e?.(p);
  }, [p, e]), O3g(() => () => {
    e?.(!1);
  }, [e]), !l) return null;
  const {
    actionLabel: f,
    dismissLabel: g,
    title: _,
    subtitle: b,
    leadingIcon: y,
    leadingIconColor: S
  } = VCl(l, c);
  return vAt(gi.Root, {
    "data-banner-type": l,
    style: F3g(t),
    children: t0s(gi.Header, {
      children: [vAt(gi.HeaderLeading, {
        children: vAt(gi.HeaderIcon, {
          children: vAt($t, {
            "aria-hidden": !0,
            color: S,
            name: y,
            size: "base"
          })
        })
      }), t0s(gi.HeaderContent, {
        children: [vAt(gi.HeaderTitle, {
          truncate: !0,
          children: _
        }), vAt(gi.HeaderDescription, {
          truncate: !0,
          children: b
        })]
      }), t0s(gi.HeaderTrailing, {
        children: [t0s(Fn, {
          disabled: d,
          onClick: k => {
            k.stopPropagation(), h();
          },
          variant: "primary",
          children: [d ? vAt(Ig, {
            "aria-hidden": !0,
            indeterminate: !0,
            size: "xs",
            variant: "ring"
          }) : null, f]
        }), vAt(gi.HeaderCloseButton, {
          "aria-label": g,
          onClick: u
        })]
      })]
    })
  });
}
var p6l,
  F3g,
  $D0 = L({
    "BillingStatusBanner.react.js"() {
      "use strict";

      E(), Rt(), nMi(), O3n(), p6l = 8, F3g = t => t === "below" ? {
        marginTop: p6l
      } : {
        marginBottom: p6l
      };
    }
  });
function B3g(t) {
  const e = as(),
    [n] = Yt({
      current: t.onVisibilityChange
    });
  jn(() => {
    n().current = t.onVisibilityChange;
  });
  const i = vt(() => {
    const r = n();
    return s => {
      r.current?.(s);
    };
  });
  return Ie(U3g, {
    get analyticsService() {
      return e.analyticsService;
    },
    get cursorAuthenticationService() {
      return e.cursorAuthenticationService;
    },
    get cursorCredsService() {
      return e.cursorCredsService;
    },
    get onVisibilityChange() {
      return i();
    },
    get openerService() {
      return e.openerService;
    },
    get position() {
      return t.position;
    },
    get storageService() {
      return e.storageService;
    },
    get composerLogService() {
      return e.composerLogService;
    }
  });
}
function HD0() {
  const [t, e] = Yt(!1);
  return [t, e];
}
var U3g,
  WD0 = L({
    "BillingStatusBanner.js"() {
      "use strict";

      E(), ut(), _i(), Vo(), Pw(), $D0(), U3g = tx(jD0);
    }
  });
import { jsx as Kct, jsxs as m6l } from "./react-runtime/react/esm-jsx-runtime-production.js";
function GD0({
  message: t,
  description: e,
  leadingIcon: n,
  primaryActionLabel: i,
  onPrimaryAction: r,
  onDismiss: s,
  onOpenLink: o
}) {
  const a = e?.trim(),
    l = a !== void 0 && a.length > 0;
  return Kct(gi.Root, {
    style: {
      marginTop: j3g
    },
    children: m6l(gi.Header, {
      children: [n ? Kct(gi.HeaderLeading, {
        children: Kct(gi.HeaderIcon, {
          children: Kct($t, {
            "aria-hidden": !0,
            name: n,
            size: "base"
          })
        })
      }) : null, m6l(gi.HeaderContent, {
        children: [Kct(gi.HeaderTitle, {
          children: Kct(PMe, {
            finished: !0,
            rawText: t,
            services: {
              openLink: o
            }
          })
        }), l ? Kct(gi.HeaderDescription, {
          children: a
        }) : null]
      }), m6l(gi.HeaderTrailing, {
        children: [i && r ? Kct(Fn, {
          onClick: c => {
            c.stopPropagation(), r();
          },
          variant: "primary",
          children: i
        }) : null, Kct(gi.HeaderCloseButton, {
          "aria-label": "Dismiss",
          onClick: s
        })]
      })]
    })
  });
}
var j3g,
  qD0 = L({
    "ClassicModelNudgeNotice.react.js"() {
      "use strict";

      E(), Rt(), g9e(), j3g = 8;
    }
  });
import { jsx as Yct, jsxs as n0s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function $3g({
  title: t,
  description: e,
  leadingIcon: n,
  truncate: i = !1,
  primaryActionLabel: r,
  primaryActionPending: s = !1,
  secondaryActionLabel: o,
  onPrimaryAction: a,
  onSecondaryAction: l,
  onDismiss: c,
  dismissLabel: u,
  position: d,
  "data-banner-type": h
}) {
  return Yct(gi.Root, {
    "data-banner-type": h,
    style: H3g(d),
    children: n0s(gi.Header, {
      children: [n ? Yct(gi.HeaderLeading, {
        children: Yct(gi.HeaderIcon, {
          children: Yct($t, {
            "aria-hidden": !0,
            name: n,
            size: "base"
          })
        })
      }) : null, n0s(gi.HeaderContent, {
        children: [Yct(gi.HeaderTitle, {
          truncate: i,
          children: t
        }), e ? Yct(gi.HeaderDescription, {
          truncate: i,
          children: e
        }) : null]
      }), n0s(gi.HeaderTrailing, {
        children: [o && l ? Yct(Fn, {
          onClick: p => {
            p.stopPropagation(), l();
          },
          variant: "text",
          children: o
        }) : null, r && a ? n0s(Fn, {
          disabled: s,
          onClick: p => {
            p.stopPropagation(), a();
          },
          variant: "primary",
          children: [s ? Yct(Ig, {
            "aria-hidden": !0,
            indeterminate: !0,
            size: "xs",
            variant: "ring"
          }) : null, r]
        }) : null, Yct(gi.HeaderCloseButton, {
          "aria-label": u,
          onClick: c
        })]
      })]
    })
  });
}
var f6l,
  H3g,
  W3g = L({
    "ClassicUsageNoticeTray.react.js"() {
      "use strict";

      E(), Rt(), f6l = 8, H3g = t => t === "below" ? {
        marginTop: f6l
      } : {
        marginBottom: f6l
      };
    }
  });
function zD0(t) {
  const e = as();
  return Ie(v6l, {
    leadingIcon: "cube-transparent",
    get message() {
      return t.nudge.popupMessage ?? Chs;
    },
    onDismiss: () => {
      o3f({
        analyticsService: e.analyticsService,
        composerDataHandle: t.composerDataHandle
      });
    },
    onOpenLink: (n, i) => {
      e.openerService.open(n, {
        allowCommands: i.allowCommands,
        fromUserGesture: !0
      });
    },
    onPrimaryAction: () => {
      s3f({
        aiSettingsService: e.aiSettingsService,
        analyticsService: e.analyticsService,
        composerDataHandle: t.composerDataHandle,
        modelConfigService: e.modelConfigService
      });
    },
    get primaryActionLabel() {
      return t.nudge.acceptLabel ?? Ths;
    }
  });
}
function VD0(t) {
  const e = as();
  return Ie(v6l, {
    get description() {
      return t.nudge.bannerDescription;
    },
    get leadingIcon() {
      return t.nudge.bannerDescription ? "gauge" : "info";
    },
    get message() {
      return t.nudge.bannerMessage ?? whs;
    },
    onDismiss: () => {
      const n = t.nudge;
      e.composerDataService.updateComposerDataSetStore(t.composerDataHandle, i => i("pendingModelNudge", void 0)), e.analyticsService.trackEvent("model_nudge.dismissed", {
        nudgeId: n.nudgeId,
        action: "banner_dismiss"
      });
    },
    onOpenLink: (n, i) => {
      e.openerService.open(n, {
        allowCommands: i.allowCommands,
        fromUserGesture: !0
      });
    }
  });
}
function KD0(t) {
  const e = as();
  return Ie(g6l, {
    dismissLabel: "Dismiss",
    onDismiss: () => {
      const n = t.previousModel;
      e.composerDataService.updateComposerDataSetStore(t.composerDataHandle, i => i("pendingAutoSwitchPopup", void 0)), e.analyticsService.trackEvent("new_chat_auto_switch.popup_dismissed", {
        action: "dismiss",
        restoredModel: n
      });
    },
    onPrimaryAction: () => {
      e.modelConfigService.setModelConfig("composer", {
        modelName: "default"
      }), e.modelConfigService.setModelConfigForComposer(t.composerDataHandle, {
        modelName: "default"
      }, "composer"), e.composerDataService.updateComposerDataSetStore(t.composerDataHandle, n => n("pendingAutoSwitchPopup", void 0)), e.analyticsService.trackEvent("new_chat_auto_switch.popup_dismissed", {
        action: "accept"
      });
    },
    position: "below",
    primaryActionLabel: "Switch to Auto",
    title: "Auto has significantly higher usage limits"
  });
}
function YD0(t) {
  const e = as();
  return Ie(g6l, {
    dismissLabel: "Dismiss",
    leadingIcon: "info",
    onDismiss: () => {
      e.composerDataService.updateComposerDataSetStore(t.composerDataHandle, n => n("pendingAutoSwitchBanner", void 0)), e.analyticsService.trackEvent("new_chat_auto_switch.popup_dismissed", {
        action: "banner_dismiss"
      });
    },
    position: "below",
    title: "Switched to Auto, which provides significantly higher usage limits."
  });
}