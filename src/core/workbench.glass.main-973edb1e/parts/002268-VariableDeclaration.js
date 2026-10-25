var Rys,
  Pys,
  Mys,
  Rsg,
  uRl,
  Psg = L({
    "fullInputBoxPlugins.js"() {
      "use strict";

      E(), Fm(), _i(), ix(), D0(), KI(), Vo(), o_(), Pxt(), Asg(), Rys = ys(-1), Pys = ys([]), Mys = ys(""), Rsg = t => {
        const [e] = RS(),
          n = as(),
          i = Hp();
        i.set(Rys, -1), i.set(Pys, []), i.set(Mys, "");
        const r = ja(i, Rys),
          s = h => i.set(Rys, h),
          o = ja(i, Pys),
          a = h => i.set(Pys, h),
          l = ja(i, Mys),
          c = h => i.set(Mys, h);
        jn(() => {
          l().trim() === "" ? a([l(), ...n.aiService.getPreviousPrompts()]) : a(n.aiService.getPreviousPrompts());
        });
        const u = e.registerCommand(Iot, h => {
            if (!h.altKey) return !1;
            const p = e.getRootElement();
            return p !== null && aRl(p) && (r() === o().length - 1 || (r() === -1 && c(p.innerText), s(f => f + 1))), !1;
          }, vR),
          d = e.registerCommand(xot, h => {
            if (!h.altKey) return !1;
            const p = e.getRootElement();
            return p !== null && lRl(p) && r() !== -1 && s(r() - 1), !1;
          }, vR);
        return jn(() => {
          const h = o().length - 1 - r();
          o().length > 0 && h >= 0 && h < o().length && (t.setText && t.setText(o()[h]), e.update(() => {
            const p = fg(),
              f = TM(),
              g = tS(o()[h]);
            f.append(g);
            for (const _ of p.getChildren()) _.remove();
            p.append(f), p.selectEnd();
          }));
        }), Zn(() => {
          u(), d();
        }), null;
      }, uRl = t => {
        const [e] = RS(),
          n = (i, r, s) => {
            const o = t.setForce;
            let a = !1;
            e.update(() => {
              const l = fg();
              if (!l.getChildren().every(p => p instanceof Pot ? p.getTextContent() === "" : !1) && !r) return;
              if (r && o?.(!1), s && i.startsWith("{")) {
                if (i === JSON.stringify(e.getEditorState())) {
                  a = r === !0;
                  return;
                }
                try {
                  e.setEditorState(e.parseEditorState(i)), a = !0;
                  return;
                } catch (p) {
                  console.error(p);
                }
              }
              const d = TM(),
                h = tS(sx0(i));
              d.append(h);
              for (const p of l.getChildren()) p.remove();
              l.append(d), l.selectEnd(), a = !0;
            }, {
              discrete: !0
            }), a && (e.dispatchCommand(xQr, void 0), t.onDidSetContent?.());
          };
        return jn(() => {
          const i = t.richText !== void 0 && t.richText.startsWith("{");
          t.force && n((i ? t.richText : t.text) ?? "", t.force, i);
        }), [];
      };
    }
  });
function Msg(t) {
  const {
    type: e
  } = t.getColorTheme();
  return e === Lg.DARK || e === Lg.HIGH_CONTRAST_DARK;
}
function Dsg(t, e = .3) {
  return Msg(t) ? `rgba(255,255,255,${e})` : `rgba(0,0,0,${e})`;
}
function Nsg(t, e = .14) {
  return Msg(t) ? `rgba(255,255,255,${e})` : `rgba(0,0,0,${e})`;
}
function dRl(t) {
  const e = Hp();
  e.set(Dys, Nsg(t));
  const n = ja(e, Dys),
    i = s => e.set(Dys, s),
    r = t.onDidColorThemeChange(() => {
      i(Nsg(t));
    });
  return Zn(() => {
    r.dispose();
  }), n;
}
function Lsg(t) {
  const e = Hp();
  e.set(Nys, Dsg(t));
  const n = ja(e, Nys),
    i = s => e.set(Nys, s),
    r = t.onDidColorThemeChange(() => {
      i(Dsg(t));
    });
  return Zn(() => {
    r.dispose();
  }), n;
}
function ox0(t, e, n) {
  const i = () => {
      const l = e.getColorTheme().getColor(t);
      return (n ? n(l) : l)?.toString() ?? "";
    },
    r = Hp();
  r.set(Lys, i());
  const s = ja(r, Lys),
    o = l => r.set(Lys, l),
    a = e.onDidColorThemeChange(() => {
      o(i());
    });
  return Zn(() => {
    a.dispose();
  }), s;
}
var Dys,
  Nys,
  Lys,
  jDi = L({
    "useThemeHooks.js"() {
      "use strict";

      E(), Fm(), _i(), SE(), o_(), Dys = ys(""), Nys = ys(""), Lys = ys("");
    }
  });
function Osg({
  autoSwitchToModel: t,
  experimentService: e,
  isEnterprise: n
}) {
  return !t || n || e.checkFeatureGate("limit_hit_ui_kill_switch", {
    disableExposureLog: !0
  }) || e.getExperimentParam(Mpe, "group", {
    disableExposureLog: !1
  }), !1;
}
var Fsg = L({
  "limitHitExperimentExposure.js"() {
    "use strict";

    E(), Ebe();
  }
});
function $Di(t) {
  return t instanceof Ts && t.findDetails(Mb).some(e => e.error === ko.ACCOUNT_CLOSED);
}
var HDi,
  WDi,
  GXt = L({
    "accountClosedError.js"() {
      "use strict";

      E(), Gd(), qu(), HDi = "Your Cursor account has been closed", WDi = `Your Cursor account was closed following an account review. We are unable to provide additional details about this decision.

Any active Cursor subscriptions have been canceled, and no further charges will occur. Payments already made are not eligible for a refund.`;
    }
  }),
  ax0 = L({
    "planChoiceOptions.css"() {}
  });
function lx0(t) {
  return (() => {
    var e = Bsg();
    return je(e, Ie(Nu, {
      get each() {
        return t.planChoices;
      },
      children: n => {
        const i = () => t.selectedTier === n.value;
        return (() => {
          var r = Usg();
          return je(r, Ie(cx0, {
            plan: n,
            selected: i,
            get onSelect() {
              return t.setSelectedTier;
            }
          })), r;
        })();
      }
    })), e;
  })();
}
function cx0(t) {
  return [(() => {
    var e = jsg();
    return e.addEventListener("change", () => t.onSelect(t.plan.value)), Wn(() => So(e, "id", `plan-choice-option-${t.plan.value}`)), Wn(() => e.value = t.plan.value), Wn(() => e.checked = t.selected()), e;
  })(), (() => {
    var e = $sg(),
      n = e.firstChild,
      i = n.nextSibling;
    return je(n, () => t.plan.label), je(i, (() => {
      var r = Kr(() => !!t.plan.sublabel);
      return () => r() && (() => {
        var s = Hsg();
        return je(s, () => t.plan.sublabel), s;
      })();
    })(), null), je(i, (() => {
      var r = Kr(() => !!t.plan.description);
      return () => r() && (() => {
        var s = Wsg();
        return je(s, () => t.plan.description), s;
      })();
    })(), null), Wn(r => {
      var s = `plan-choice-option-${t.plan.value}`,
        o = {
          "outline-hidden px-3 py-2.5 rounded-lg flex items-center gap-4 transition-all duration-100 opacity-80 hover:opacity-100 select-none cursor-pointer text-[var(--vscode-foreground)] plan-choice-option": !0,
          "border border-solid border-[var(--vscode-button-background)] !opacity-100 plan-choice-option-selected bg-[var(--vscode-editor-background)]": t.selected(),
          "border border-solid border-[color-mix(in_srgb,var(--vscode-foreground)_30%,transparent)] plan-choice-option-unselected": !t.selected()
        };
      return s !== r.e && So(e, "for", r.e = s), r.t = lrf(e, o, r.t), r;
    }, {
      e: void 0,
      t: void 0
    }), e;
  })()];
}
var Bsg,
  Usg,
  jsg,
  $sg,
  Hsg,
  Wsg,
  ux0 = L({
    "planChoiceOptions.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), ax0(), Bsg = Ct('<div class="flex flex-col gap-1 mt-2"role=radiogroup aria-label="Plan choice options">'), Usg = Ct("<div>"), jsg = Ct("<input type=radio name=plan-choice class=sr-only>"), $sg = Ct('<label><span class="text-[14px] flex-1 font-semibold select-none"></span><div class="flex flex-col gap-0.5 text-right">'), Hsg = Ct('<span class="text-[12px] font-medium select-none">'), Wsg = Ct('<span class="text-[12px] select-none opacity-50">');
    }
  }),
  dx0 = L({
    "usagePricingOptions.css"() {}
  });
function Gsg(t) {
  const e = as(),
    n = Hp();
  n.set(Uys, "loading"), n.set(jys, !1), n.set(GDi, null);
  const i = ja(n, Uys),
    r = c => n.set(Uys, c),
    s = ja(n, jys),
    o = c => n.set(jys, c);
  Zn(() => {
    const c = n.get(GDi);
    c !== null && clearTimeout(c);
  }), jn(() => {
    (async () => {
      const c = setTimeout(() => {
        i() === "loading" && (r(50), t.limitSetterDescription || t.setLimitSetterDescription("Set a spend limit to keep going."));
      }, 5e3);
      n.set(GDi, c);
      try {
        const u = await e.cursorAuthenticationService.dashboardClient(),
          d = e.cursorAuthenticationService.membershipType() === Ur.ENTERPRISE ? e.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds : [];
        if (u) {
          const h = await u.getHardLimit({
            teamId: d?.at(0)
          });
          r(h.hardLimit ?? 50), h.hardLimit && !t.limitSetterDescription ? t.setLimitSetterDescription(`You've run out of your $${h.hardLimit} monthly spend limit. Set a higher limit to keep going.`) : t.limitSetterDescription || t.setLimitSetterDescription("Set a spend limit to keep going.");
        } else r(50), t.limitSetterDescription || t.setLimitSetterDescription("Set a spend limit to keep going.");
      } catch {
        r(50), t.limitSetterDescription || t.setLimitSetterDescription("Set a spend limit to keep going.");
      }
      clearTimeout(c), n.set(GDi, null);
    })();
  });
  const a = c => Number(c).toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }),
    l = () => {
      if (t.spendLimitOptions) return t.spendLimitOptions.map(d => d.startsWith("$") ? d : a(d));
      const c = i();
      if (c === "loading") return [];
      const u = e.cursorAuthenticationService.membershipType();
      return u && u in Oys ? Oys[u].map(d => `$${d + c}`) : Oys[Ur.PRO].map(d => `$${d + c}`);
    };
  return jn(() => {
    const c = l(),
      u = i();
    if (c.length > 0 && (u !== "loading" || t.spendLimitOptions) && !s() && !t.selectedLimit) {
      t.setSelectedLimit(c[0]), o(!0);
      const d = document.getElementById(`usage-pricing-option-${c[0]}`);
      d && d.focus();
    }
  }), (() => {
    var c = zsg(),
      u = c.firstChild,
      d = u.firstChild;
    return je(d, Ie(Bt, {
      get when() {
        return i() === "loading" && !t.spendLimitOptions;
      },
      get children() {
        var h = qsg();
        return je(h, Ie(xTe, {
          small: !0
        })), h;
      }
    }), null), je(d, Ie(Nu, {
      get each() {
        return l();
      },
      children: h => (() => {
        var p = Vsg(),
          f = p.firstChild;
        return p.addEventListener("click", () => t.setSelectedLimit(h)), So(p, "id", `usage-pricing-option-${h}`), je(f, h), Wn(g => {
          var _ = `outline-hidden px-2 py-2 rounded-md flex-1 flex items-center justify-center transition-all duration-100 opacity-80 hover:opacity-100 select-none cursor-pointer usage-pricing-option ${t.selectedLimit === h ? "border border-solid border-[var(--vscode-button-background)] !opacity-100 usage-pricing-option-selected" : "border border-solid border-[color-mix(in_srgb,var(--vscode-foreground)_50%,transparent)] usage-pricing-option-unselected"}`,
            b = `text-[12px] text-center select-none ${t.selectedLimit === h ? "text-[var(--vscode-button-background)] usage-pricing-option-selected-text" : "text-[color-mix(in_srgb,var(--vscode-dropdown-foreground)_50%,transparent)] usage-pricing-option-unselected-text"}`;
          return _ !== g.e && Lr(p, g.e = _), b !== g.t && Lr(f, g.t = b), g;
        }, {
          e: void 0,
          t: void 0
        }), p;
      })()
    }), null), je(d, (() => {
      var h = Kr(() => !!(i() !== "loading" || t.spendLimitOptions));
      return () => h() && (() => {
        var p = Ksg();
        return p.addEventListener("blur", () => {
          t.customValue === "" || t.customValue === "$" ? t.setCustomValue("Custom") : t.setSelectedLimit("Custom");
        }), p.addEventListener("keydown", f => {
          f.key === "Enter" && ((t.customValue === "" || t.customValue === "$") && t.setCustomValue("$0"), t.setSelectedLimit(t.customValue));
        }), p.addEventListener("click", () => {
          t.setSelectedLimit("Custom"), t.customValue === "Custom" && t.setCustomValue("$");
        }), p.addEventListener("input", f => {
          let g = f.currentTarget.value;
          g = g.replace(/[^\d$]/g, ""), g = g.replace(/\$/g, (b, y) => y === 0 ? b : ""), g === "" && (g = "$", f.currentTarget.value = g);
          const _ = g.startsWith("$") ? g.substring(1) : g;
          _ !== "" && parseInt(_) > 1e5 && (g = "$100000", f.currentTarget.value = g), g === "" ? t.setCustomValue("") : g.startsWith("$") ? t.setCustomValue(g) : t.setCustomValue("$" + g), t.setSelectedLimit("Custom");
        }), Wn(() => Lr(p, `px-2 py-0.5 rounded-md text-[12px] min-w-[60px] !bg-[transparent] flex-[1.5] flex text-center items-center justify-center opacity-80 hover:opacity-100 usage-pricing-option-input ${t.selectedLimit === "Custom" ? "!text-[var(--vscode-button-background)] border border-solid border-[var(--vscode-button-background)] !opacity-100 usage-pricing-option-selected usage-pricing-option-input-selected" : "!text-[color-mix(in_srgb,var(--vscode-dropdown-foreground)_50%,transparent)] border border-solid border-[color-mix(in_srgb,var(--vscode-foreground)_50%,transparent)] usage-pricing-option-unselected usage-pricing-option-input-unselected"}`)), Wn(() => p.value = t.customValue), p;
      })();
    })(), null), c;
  })();
}
var qsg,
  zsg,
  Vsg,
  Ksg,
  Oys,
  Fys,
  Bys,
  Uys,
  jys,
  GDi,
  hx0 = L({
    "usagePricingOptions.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), Gd(), Hm(), RJ(), CTe(), Vo(), o_(), m9e(), dx0(), qsg = Ct('<div class="px-2 py-0.5 rounded-md flex-1 flex items-center justify-center select-none h-[24px] box-border">'), zsg = Ct('<div class="flex flex-col gap-2"><div class=mt-2><div class="flex flex-wrap gap-1.5">'), Vsg = Ct("<div tabindex=-1><span>"), Ksg = Ct("<input type=text>"), Oys = {
        [Ur.PRO]: [20, 50, 100],
        [Ur.PRO_PLUS]: [40, 80, 150],
        [Ur.ULTRA]: [50, 150, 300]
      }, Fys = async (t, e, n, i) => {
        const r = n.trim();
        if ((r.startsWith("$") ? r.substring(1).trim() : r) === "") {
          t.notificationService.error("The amount cannot be empty");
          return;
        }
        const o = jCl(n);
        if (o === void 0) {
          t.notificationService.error("The amount needs to be a valid number");
          return;
        }
        if (o < 0) {
          t.notificationService.error("The amount needs to be a valid number");
          return;
        }
        const a = o === 0;
        try {
          const l = await t.cursorAuthenticationService.dashboardClient(),
            c = t.cursorAuthenticationService.membershipType() === Ur.ENTERPRISE ? t.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds : [];
          if (await l.setHardLimit({
            teamId: c?.at(0),
            hardLimit: a ? void 0 : o,
            noUsageBasedAllowed: a,
            preserveHardLimitPerUser: !0
          }), i && e) {
            const u = t.composerDataService.getComposerBubble(e, i);
            u && t.composerChatService.submitChatMaybeAbortCurrent(e.composerId, u.text, {
              bubbleId: i
            });
          }
          t.notificationService.info("Spend limit set successfully!");
        } catch (l) {
          let c = l instanceof Error ? l.message : String(l);
          if (l instanceof Ts) {
            const u = vL(l);
            u?.details && (c = `${u.details.detail}`);
          }
          t.notificationService.error(`Something went wrong setting your spent limit: ${c}`);
        }
      }, Bys = async (t, e, n, i) => {
        const r = jCl(n);
        if (r === void 0 || r < 0) {
          t.notificationService.error(r === void 0 ? "The amount needs to be a valid number" : "The amount needs to be a valid non-negative number");
          return;
        }
        try {
          const s = await t.cursorAuthenticationService.dashboardClient();
          if (!s) {
            t.notificationService.error("Not authenticated");
            return;
          }
          const a = (t.cursorAuthenticationService.membershipType() === Ur.ENTERPRISE ? t.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds : [])?.at(0);
          if (!a) {
            t.notificationService.error("Team not found");
            return;
          }
          const l = await s.getHardLimit({
            teamId: a
          });
          if (await s.setHardLimit({
            teamId: a,
            hardLimit: l.hardLimit ?? void 0,
            noUsageBasedAllowed: !1,
            hardLimitPerUser: r,
            preserveHardLimitPerUser: !1
          }), i && e) {
            const c = t.composerDataService.getComposerBubble(e, i);
            c && t.composerChatService.submitChatMaybeAbortCurrent(e.composerId, c.text, {
              bubbleId: i
            });
          }
          t.notificationService.info("Per-user spend limit set successfully!");
        } catch (s) {
          let o = s instanceof Error ? s.message : String(s);
          if (s instanceof Ts) {
            const a = vL(s);
            a?.details && (o = `${a.details.detail}`);
          }
          t.notificationService.error(`Something went wrong setting your per-user spend limit: ${o}`);
        }
      }, Uys = ys("loading"), jys = ys(!1), GDi = ys(null);
    }
  });
function hRl({
  error: t,
  generationUUID: e,
  errorMessage: n,
  errorStackTrace: i,
  startNewChatWithSummary: r,
  composerHandle: s,
  bubbleId: o,
  errorTitle: a,
  showUsagePricingOptions: l,
  extraButtons: c,
  connectCode: u
}) {
  const d = as(),
    h = s?.composerId,
    p = () => h ? d.composerDataService.getHandleIfLoaded(h) : void 0,
    f = vt(() => t()?.error),
    g = vt(() => DCl(t(), Fe => d.aiSettingsService.isModelDisabled(Fe))),
    [_, b] = Yt(l?.() ?? !1);
  Zn(() => {
    b(!1);
  });
  const y = {
      commandService: d.commandService,
      openerService: d.openerService,
      cursorAuthService: d.cursorAuthenticationService,
      notificationService: d.notificationService,
      dismissBubbleError: (Fe, we) => {
        const $e = we ?? d.composerDataService.getLastAiBubbleId(Fe);
        $e && d.composerDataService.updateComposerBubble(Fe, $e, {
          errorDetails: void 0
        });
      },
      retryLastMessage: (Fe, we) => {
        const $e = d.composerDataService.getLastHumanBubble(Fe);
        !$e || $e.text.trim() === "" || d.composerChatService.submitChatMaybeAbortCurrent(Fe.composerId, $e.text, {
          bubbleId: $e.bubbleId,
          richText: $e.richText,
          pendingServiceStatusUpdate: we?.pendingServiceStatusUpdate
        });
      },
      aiSettingsService: d.aiSettingsService,
      modelConfigService: d.modelConfigService,
      adminSettingsService: d.adminSettingsService,
      uiOverlayService: d.uiOverlayService,
      cursorCredsService: d.cursorCredsService,
      usageDataService: d.usageDataService
    },
    S = () => {
      Zgs(y, p());
    },
    k = async (Fe, we) => {
      await Jgs(y, p(), Fe, we);
    };
  let w = 0;
  jn(() => {
    const Fe = t(),
      we = Fe?.details?.additionalInfo?.autoSwitchToModel,
      $e = Fe?.details?.additionalInfo?.autoSwitchMessage,
      Le = p();
    if (!we || !Le) return;
    if (g() !== void 0) {
      d.usageLimitPolicyStatusService.autoSwitchNoticeComposerId() === Le.composerId && d.usageLimitPolicyStatusService.setAutoSwitchNotice(null);
      return;
    }
    const qe = Osg({
      autoSwitchToModel: we,
      experimentService: d.experimentService,
      isEnterprise: d.cursorAuthenticationService.reactiveMembershipType() === Ur.ENTERPRISE
    });
    qe && d.usageLimitPolicyStatusService.setAutoSwitchNotice("Switched to Cursor Models. Other Models limit reached.", Le.composerId), !(w > 0 || d.composerDataService.getComposerData(Le)?.modelConfig?.modelName === we) && (w++, k(we, {
      respectUserDisabledModel: !0,
      ...(!qe && $e ? {
        pendingServiceStatusUpdate: {
          message: $e,
          codicon: "info"
        }
      } : {})
    }));
  }), jn(() => {
    const Fe = (we, $e) => {
      if (f() === ko.RATE_LIMITED_CHANGEABLE && Tzf($e, we)) {
        S(), d.usageLimitPolicyStatusService.setAutoSwitchNotice(null), d.usageLimitPolicyStatusService.refetch(!0);
        const Le = wzf(we),
          qe = Ezf($e, we) ? `Successfully upgraded to the ${Le} Plan!` : `Successfully upgraded to ${Le} Plan!`;
        d.notificationService.info(qe);
      }
    };
    d.cursorAuthenticationService.addSubscriptionChangedListener(Fe), Zn(() => {
      d.cursorAuthenticationService.removeSubscriptionChangedListener(Fe);
    });
  });
  const T = vt(() => f() === ko.RATE_LIMITED_CHANGEABLE || f() === "ERROR_RATE_LIMITED_CHANGEABLE"),
    I = vt(() => f() === ko.RATE_LIMITED || f() === "ERROR_RATE_LIMITED"),
    A = AMi("composer_errors_without_button_support", "error_type_denylist"),
    P = vt(() => {
      const Fe = f();
      if (Fe === void 0) return !1;
      const we = Qgs(Fe),
        $e = A();
      return $e === void 0 || $e.length === 0 ? !0 : !$e.some(Le => Qgs(Le) === we);
    }),
    M = vt(() => {
      const Fe = t();
      if (g() !== void 0) return WCl;
      const we = a?.();
      if (we) return we;
      if (T() || I()) return Fe?.details?.title || "You've hit your rate limit on your current plan";
      switch (Fe?.error) {
        case ko.ACCOUNT_CLOSED:
        case "ERROR_ACCOUNT_CLOSED":
          return HDi;
        case ko.USAGE_PRICING_REQUIRED:
        case ko.USAGE_PRICING_REQUIRED_CHANGEABLE:
        case "ERROR_USAGE_PRICING_REQUIRED":
        case "ERROR_USAGE_PRICING_REQUIRED_CHANGEABLE":
          return Fe?.details?.title ?? "Set up usage billing for premium models";
        case ko.HOOKS_BLOCKED:
        case "ERROR_HOOKS_BLOCKED":
          return Fe?.details?.title ?? "Submission blocked by hook";
        case ko.RATE_LIMITED:
        case ko.RATE_LIMITED_CHANGEABLE:
        case "ERROR_RATE_LIMITED":
        case "ERROR_RATE_LIMITED_CHANGEABLE":
          return _() ? "Set a Monthly Spend Limit" : Fe?.details?.title ?? "You've hit your rate limit on your current plan";
        case ko.OUTDATED_CLIENT:
        case "ERROR_OUTDATED_CLIENT":
          return Fe?.details?.title ?? "Outdated Client";
        case ko.PRO_USER_ONLY:
        case "ERROR_PRO_USER_ONLY":
          return Fe?.details?.title ?? "Request Allowed for Pro Users Only";
      }
      if (Fe?.details?.title) return Fe.details.title;
      const $e = u?.();
      return $e !== void 0 && ($e === tr.Internal || $e === tr.Unknown) ? "Internal Error" : "Connection Error";
    }),
    N = vt(() => {
      const Fe = t()?.details?.detail;
      if (!Fe || Fe.length === 0) return !0;
      const we = t()?.details?.isRetryable;
      return we !== void 0 ? we : !0;
    }),
    O = vt(() => {
      const Fe = t()?.details?.showRequestId;
      return Fe !== void 0 ? Fe : !0;
    }),
    U = vt(() => {
      const Fe = t()?.details?.allowCommandLinksPotentiallyUnsafePleaseOnlyUseForHandwrittenTrustedMarkdown;
      return Fe !== void 0 ? Fe : !1;
    }),
    j = vt(() => {
      if (g() !== void 0) return GCl;
      let Fe = "";
      switch (t()?.error) {
        case ko.ACCOUNT_CLOSED:
        case "ERROR_ACCOUNT_CLOSED":
          Fe = WDi;
          break;
        case ko.OUTDATED_CLIENT:
        case "ERROR_OUTDATED_CLIENT":
          Fe += `Please upgrade to the latest version of Cursor. Try ${vr ? "Cmd" : "Ctrl"} + Shift + P > "Attempt Update", or if that doesn't work, download the newest version from the cursor.com website.`;
          break;
        case ko.PRO_USER_ONLY:
        case "ERROR_PRO_USER_ONLY":
          {
            const we = t()?.details?.detail;
            we !== void 0 && we.length > 0 ? Fe += we : Fe += "This feature is only available for Pro users. Please upgrade your account.";
            break;
          }
        default:
          {
            if (_()) {
              Fe = te();
              break;
            }
            const we = u?.();
            if (we === tr.Internal || we === tr.Unknown) Fe += "An unexpected error occurred on our servers. Please try again, or contact support if the issue persists.";else {
              const $e = t()?.details?.detail,
                Le = n?.();
              $e !== void 0 && $e.length > 0 ? Fe += $e : Le !== void 0 ? Fe += Le : Fe += "Connection failed. Please try again, or contact support if the issue persists.";
            }
            break;
          }
      }
      return Fe;
    }),
    $ = vt(() => {
      if (t()?.details?.additionalInfo?.hideIcon === "true" || I()) return null;
      switch (t()?.error) {
        case ko.USAGE_PRICING_REQUIRED:
        case ko.USAGE_PRICING_REQUIRED_CHANGEABLE:
        case "ERROR_USAGE_PRICING_REQUIRED":
        case "ERROR_USAGE_PRICING_REQUIRED_CHANGEABLE":
          return yt.lightning;
        case ko.HOOKS_BLOCKED:
        case "ERROR_HOOKS_BLOCKED":
          return yt.warningTwo;
        case ko.RATE_LIMITED:
        case "ERROR_RATE_LIMITED":
          return null;
        case ko.RATE_LIMITED_CHANGEABLE:
        case "ERROR_RATE_LIMITED_CHANGEABLE":
          return yt.warningTwo;
        default:
          return yt.warningTwo;
      }
    }),
    H = vt(() => t()?.details?.additionalInfo?.hideKeybindings === "true"),
    [W, z] = Yt("pro");
  jn(() => {
    const Fe = be();
    Fe.length > 0 && z(Fe[0].value);
  }), jn(() => {
    const Fe = t()?.details?.buttons?.some($e => $e.action?.case === "configureSpendLimit"),
      we = t()?.details?.additionalInfo?.deferSpendLimitPicker === "true";
    P() && Fe && !we ? b(!0) : b(!1);
  });
  const [K, G] = Yt(""),
    [Y, Q] = Yt("Custom"),
    [X, ee] = Yt(!1),
    [te, ie] = Yt("");
  jn(() => {
    const Fe = t()?.details?.detail;
    typeof Fe == "string" && ie(Fe);
  });
  const re = vt(() => t()?.details?.additionalInfo?.fallbackModel),
    se = vt(() => $Cl(t()?.details?.additionalInfo?.spendLimits)),
    oe = vt(() => t()?.details?.additionalInfo?.configureSpendLimitKind),
    le = (Fe, we, $e) => ({
      label: Fe,
      onClick: we,
      isLoading: $e?.isLoading,
      id: $e?.id,
      testId: $e?.testId,
      class: $e?.class,
      style: $e?.style,
      textStyle: $e?.textStyle,
      variant: $e?.variant
    }),
    ce = () => {
      const Fe = p();
      return HCl(y, Fe, t(), {
        fallbackModel: re(),
        selectedTier: W(),
        planChoices: be(),
        isSettingLimit: () => _(),
        onOpenSpendLimitPicker: () => b(!0),
        onConfirmSpendLimit: () => {
          (async () => {
            const $e = p();
            if (!X()) {
              ee(!0);
              const Le = K() === "Custom" ? Y() : K();
              oe() === "user-team" ? await Bys(d, $e, Le, o) : await Fys(d, $e, Le, o), ee(!1), S();
            }
          })();
        },
        isConfirmLoading: X(),
        onDismiss: S
      }).map($e => le($e.label, $e.onClick, {
        isLoading: $e.isLoading
      }));
    },
    ae = vt(() => c?.() ?? []),
    de = new Set(),
    ue = Fe => typeof Fe.callback == "function" || Fe.id === "resume" && h !== void 0,
    pe = Fe => {
      const we = `${Fe.id ?? "unknown"}:${Fe.label}:${typeof Fe.callback}`;
      de.has(we) || (de.add(we), console.warn("[composer] Hiding invalid error button config (missing callback and no fallback handler)", {
        buttonId: Fe.id ?? "unknown",
        label: Fe.label,
        callbackType: typeof Fe.callback
      }));
    },
    me = Fe => le(Fe.label, () => {
      if (typeof Fe.callback == "function") {
        Fe.callback();
        return;
      }
      const we = p();
      Fe.id === "resume" && we && d.composerChatService.resumeChat(we);
    }, {
      isLoading: Fe.isLoading,
      id: Fe.id,
      testId: Fe.testId,
      class: Fe.class,
      style: Fe.style,
      textStyle: Fe.textStyle,
      variant: Fe.variant
    }),
    fe = vt(() => {
      const Fe = ae();
      if (!Fe || Fe.length === 0) return {
        primaryButton: void 0,
        secondaryButton: void 0,
        tertiaryButton: void 0
      };
      const we = Fe.filter(Oe => {
          const Je = ue(Oe);
          return Je || pe(Oe), Je;
        }),
        $e = Oe => {
          const Je = we.findIndex(Oe);
          if (Je === -1) return;
          const [it] = we.splice(Je, 1);
          return me(it);
        };
      let Le = $e(Oe => Oe.variant === "text"),
        qe = $e(Oe => Oe.variant === "primary"),
        Ue = $e(Oe => Oe.variant === "secondary");
      const Pe = () => {
        if (we.length === 0) return;
        const Oe = we.shift();
        return me(Oe);
      };
      return qe || (qe = Pe()), Ue || (Ue = Pe()), Le || (Le = Pe()), {
        primaryButton: qe,
        secondaryButton: Ue,
        tertiaryButton: Le
      };
    }),
    be = vt(() => t()?.details?.planChoices ?? []),
    ge = vt(() => {
      const Fe = t();
      if (g() !== void 0) return {
        primaryButton: le("Choose a Different Model", () => {
          h !== void 0 && d.composerViewsService.triggerModelToggle(h);
        }),
        secondaryButton: void 0,
        tertiaryButton: void 0
      };
      if (Fe?.details?.additionalInfo?.deferSpendLimitPicker === "true" && _()) {
        const qe = le("Back", () => {
            b(!1);
          }),
          Ue = le("Confirm", () => {
            (async () => {
              const Pe = p();
              if (!X()) {
                ee(!0);
                const Oe = K() === "Custom" ? Y() : K();
                oe() === "user-team" ? await Bys(d, Pe, Oe, o) : await Fys(d, Pe, Oe, o), ee(!1), S();
              }
            })();
          }, {
            isLoading: X()
          });
        return {
          secondaryButton: qe,
          primaryButton: Ue,
          tertiaryButton: void 0
        };
      }
      const $e = fe();
      if ($e.primaryButton || $e.secondaryButton || $e.tertiaryButton) return $e;
      const Le = ce();
      if (P() && Le.length > 0) return Le.length === 1 ? {
        primaryButton: Le[0],
        secondaryButton: void 0,
        tertiaryButton: void 0
      } : (H() && Le[0] && (Le[0] = {
        ...Le[0],
        variant: "text",
        style: {
          color: "var(--vscode-textLink-foreground)"
        }
      }), {
        secondaryButton: Le[0],
        primaryButton: Le[Le.length - 1],
        tertiaryButton: void 0
      });
      switch (Fe?.error) {
        case ko.USAGE_PRICING_REQUIRED_CHANGEABLE:
        case "ERROR_USAGE_PRICING_REQUIRED_CHANGEABLE":
          return {
            primaryButton: le("Set Spend Limit", () => {
              const qe = p();
              if (d && !X()) {
                ee(!0);
                const Ue = K() === "Custom" ? Y() : K();
                oe() === "user-team" ? Bys(d, qe, Ue, o) : Fys(d, qe, Ue, o), ee(!1), S();
              }
            }, {
              isLoading: X()
            }),
            secondaryButton: void 0,
            tertiaryButton: void 0
          };
        case ko.CONVERSATION_TOO_LONG:
        case "ERROR_CONVERSATION_TOO_LONG":
          return {
            primaryButton: le("Start New Thread With Summary", r ?? (() => {})),
            secondaryButton: void 0,
            tertiaryButton: void 0
          };
        default:
          return {
            primaryButton: void 0,
            secondaryButton: void 0,
            tertiaryButton: void 0
          };
      }
    }),
    _e = vt(() => {
      const Fe = t()?.details?.buttons?.some(we => we.action?.case === "upgradeChoice");
      return be().length > 0 && Fe ? {
        planChoices: be(),
        setSelectedTier: z
      } : null;
    }),
    Ee = vt(() => {
      if (_()) return Ie(Gsg, {
        get selectedLimit() {
          return K();
        },
        setSelectedLimit: G,
        get customValue() {
          return Y();
        },
        setCustomValue: Q,
        get limitSetterDescription() {
          return te();
        },
        setLimitSetterDescription: ie,
        get spendLimitOptions() {
          return se();
        }
      });
      const Fe = _e();
      if (Fe) return Ie(lx0, p1(Fe, {
        get selectedTier() {
          return W();
        }
      }));
      switch (t()?.error) {
        case ko.USAGE_PRICING_REQUIRED_CHANGEABLE:
        case "ERROR_USAGE_PRICING_REQUIRED_CHANGEABLE":
          return Ie(Gsg, {
            get limitSetterDescription() {
              return te();
            },
            setLimitSetterDescription: ie,
            get selectedLimit() {
              return K();
            },
            setSelectedLimit: G,
            get customValue() {
              return Y();
            },
            setCustomValue: Q,
            get spendLimitOptions() {
              return se();
            }
          });
        default:
          return null;
      }
    }),
    ye = vt(() => ge().primaryButton),
    Te = vt(() => ge().secondaryButton),
    [Ce, De] = Yt(!1),
    Re = vt(() => {
      const Fe = ge().tertiaryButton;
      if (Fe) return Fe;
      const we = e?.();
      if (!(!O() || !we)) return le(Ce() ? "Copied!" : `Copy Request (${we})`, () => {
        const $e = e?.(),
          Le = t(),
          qe = `Request ID: ${$e}${Le ? `
` + JSON.stringify(Le) : ""}
${i?.() || n?.() || ""}`;
        d.clipboardService.writeText(qe), De(!0), setTimeout(() => {
          De(!1);
        }, 2e3);
      });
    }),
    Me = vt(() => P() ? ce() : []);
  return {
    title: M,
    retryable: N,
    showRequestId: O,
    detail: j,
    icon: $,
    hideKeybindings: H,
    primaryButton: ye,
    secondaryButton: Te,
    tertiaryButton: Re,
    allowCommandLinksPotentiallyUnsafe: U,
    children: Ee,
    planChoiceProps: _e,
    planChoiceSelectedTier: W,
    isChangeableRateLimitedError: T,
    buttons: Me
  };
}
var pRl = L({
  "errorHooks.js"() {
    "use strict";

    E(), ut(), ut(), _i(), qu(), vs(), Ri(), Hm(), Gd(), Fsg(), GXt(), c5(), CTe(), Vo(), ux0(), hx0();
  }
});