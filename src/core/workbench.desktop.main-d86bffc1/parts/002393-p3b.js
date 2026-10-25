function p3b(e) {
  return [(() => {
    var t = c3b();
    return t.addEventListener("change", () => e.onSelect(e.plan.value)), Dn(() => Bs(t, "id", `plan-choice-option-${e.plan.value}`)), Dn(() => t.value = e.plan.value), Dn(() => t.checked = e.selected()), t;
  })(), (() => {
    var t = l3b(),
      n = t.firstChild,
      i = n.nextSibling;
    return Fe(n, () => e.plan.label), Fe(i, (() => {
      var r = Wr(() => !!e.plan.sublabel);
      return () => r() && (() => {
        var s = u3b();
        return Fe(s, () => e.plan.sublabel), s;
      })();
    })(), null), Fe(i, (() => {
      var r = Wr(() => !!e.plan.description);
      return () => r() && (() => {
        var s = d3b();
        return Fe(s, () => e.plan.description), s;
      })();
    })(), null), Dn(r => {
      var s = `plan-choice-option-${e.plan.value}`,
        o = {
          "outline-hidden px-3 py-2.5 rounded-lg flex items-center gap-4 transition-all duration-100 opacity-80 hover:opacity-100 select-none cursor-pointer text-[var(--vscode-foreground)] plan-choice-option": !0,
          "border border-solid border-[var(--vscode-button-background)] !opacity-100 plan-choice-option-selected bg-[var(--vscode-editor-background)]": e.selected(),
          "border border-solid border-[color-mix(in_srgb,var(--vscode-foreground)_30%,transparent)] plan-choice-option-unselected": !e.selected()
        };
      return s !== r.e && Bs(t, "for", r.e = s), r.t = gdh(t, o, r.t), r;
    }, {
      e: void 0,
      t: void 0
    }), t;
  })()];
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), fm(), qp(), fz(), G$e(), ho(), b_(), S2e();
var m3b = Et('<div class="px-2 py-0.5 rounded-md flex-1 flex items-center justify-center select-none h-[24px] box-border">'),
  g3b = Et('<div class="flex flex-col gap-2"><div class=mt-2><div class="flex flex-wrap gap-1.5">'),
  f3b = Et("<div tabindex=-1><span>"),
  v3b = Et("<input type=text>"),
  HYo = {
    [Ji.PRO]: [20, 50, 100],
    [Ji.PRO_PLUS]: [40, 80, 150],
    [Ji.ULTRA]: [50, 150, 300]
  },
  WYo = async (e, t, n, i) => {
    const r = n.trim();
    if ((r.startsWith("$") ? r.substring(1).trim() : r) === "") {
      e.notificationService.error("The amount cannot be empty");
      return;
    }
    const o = kQh(n);
    if (o === void 0) {
      e.notificationService.error("The amount needs to be a valid number");
      return;
    }
    if (o < 0) {
      e.notificationService.error("The amount needs to be a valid number");
      return;
    }
    const a = o === 0;
    try {
      const c = await e.cursorAuthenticationService.dashboardClient(),
        l = e.cursorAuthenticationService.membershipType() === Ji.ENTERPRISE ? e.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds : [];
      if (await c.setHardLimit({
        teamId: l?.at(0),
        hardLimit: a ? void 0 : o,
        noUsageBasedAllowed: a,
        preserveHardLimitPerUser: !0
      }), i && t) {
        const u = e.composerDataService.getComposerBubble(t, i);
        u && e.composerChatService.submitChatMaybeAbortCurrent(t.composerId, u.text, {
          bubbleId: i
        });
      }
      e.notificationService.info("Spend limit set successfully!");
    } catch (c) {
      let l = c instanceof Error ? c.message : String(c);
      if (c instanceof Wo) {
        const u = sP(c);
        u?.details && (l = `${u.details.detail}`);
      }
      e.notificationService.error(`Something went wrong setting your spent limit: ${l}`);
    }
  },
  GYo = async (e, t, n, i) => {
    const r = kQh(n);
    if (r === void 0 || r < 0) {
      e.notificationService.error(r === void 0 ? "The amount needs to be a valid number" : "The amount needs to be a valid non-negative number");
      return;
    }
    try {
      const s = await e.cursorAuthenticationService.dashboardClient();
      if (!s) {
        e.notificationService.error("Not authenticated");
        return;
      }
      const a = (e.cursorAuthenticationService.membershipType() === Ji.ENTERPRISE ? e.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds : [])?.at(0);
      if (!a) {
        e.notificationService.error("Team not found");
        return;
      }
      const c = await s.getHardLimit({
        teamId: a
      });
      if (await s.setHardLimit({
        teamId: a,
        hardLimit: c.hardLimit ?? void 0,
        noUsageBasedAllowed: !1,
        hardLimitPerUser: r,
        preserveHardLimitPerUser: !1
      }), i && t) {
        const l = e.composerDataService.getComposerBubble(t, i);
        l && e.composerChatService.submitChatMaybeAbortCurrent(t.composerId, l.text, {
          bubbleId: i
        });
      }
      e.notificationService.info("Per-user spend limit set successfully!");
    } catch (s) {
      let o = s instanceof Error ? s.message : String(s);
      if (s instanceof Wo) {
        const a = sP(s);
        a?.details && (o = `${a.details.detail}`);
      }
      e.notificationService.error(`Something went wrong setting your per-user spend limit: ${o}`);
    }
  },
  jYo = To("loading"),
  VYo = To(!1),
  Yfr = To(null);
function xOp(e) {
  const t = xr(),
    n = Ug();
  n.set(jYo, "loading"), n.set(VYo, !1), n.set(Yfr, null);
  const i = $a(n, jYo),
    r = l => n.set(jYo, l),
    s = $a(n, VYo),
    o = l => n.set(VYo, l);
  Rn(() => {
    const l = n.get(Yfr);
    l !== null && clearTimeout(l);
  }), sn(() => {
    (async () => {
      const l = setTimeout(() => {
        i() === "loading" && (r(50), e.limitSetterDescription || e.setLimitSetterDescription("Set a spend limit to keep going."));
      }, 5e3);
      n.set(Yfr, l);
      try {
        const u = await t.cursorAuthenticationService.dashboardClient(),
          h = t.cursorAuthenticationService.membershipType() === Ji.ENTERPRISE ? t.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds : [];
        if (u) {
          const p = await u.getHardLimit({
            teamId: h?.at(0)
          });
          r(p.hardLimit ?? 50), p.hardLimit && !e.limitSetterDescription ? e.setLimitSetterDescription(`You've run out of your $${p.hardLimit} monthly spend limit. Set a higher limit to keep going.`) : e.limitSetterDescription || e.setLimitSetterDescription("Set a spend limit to keep going.");
        } else r(50), e.limitSetterDescription || e.setLimitSetterDescription("Set a spend limit to keep going.");
      } catch {
        r(50), e.limitSetterDescription || e.setLimitSetterDescription("Set a spend limit to keep going.");
      }
      clearTimeout(l), n.set(Yfr, null);
    })();
  });
  const a = l => Number(l).toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }),
    c = () => {
      if (e.spendLimitOptions) return e.spendLimitOptions.map(h => h.startsWith("$") ? h : a(h));
      const l = i();
      if (l === "loading") return [];
      const u = t.cursorAuthenticationService.membershipType();
      return u && u in HYo ? HYo[u].map(h => `$${h + l}`) : HYo[Ji.PRO].map(h => `$${h + l}`);
    };
  return sn(() => {
    const l = c(),
      u = i();
    if (l.length > 0 && (u !== "loading" || e.spendLimitOptions) && !s() && !e.selectedLimit) {
      e.setSelectedLimit(l[0]), o(!0);
      const h = document.getElementById(`usage-pricing-option-${l[0]}`);
      h && h.focus();
    }
  }), (() => {
    var l = g3b(),
      u = l.firstChild,
      h = u.firstChild;
    return Fe(h, _e(Dt, {
      get when() {
        return i() === "loading" && !e.spendLimitOptions;
      },
      get children() {
        var p = m3b();
        return Fe(p, _e(Mye, {
          small: !0
        })), p;
      }
    }), null), Fe(h, _e(Nm, {
      get each() {
        return c();
      },
      children: p => (() => {
        var g = f3b(),
          f = g.firstChild;
        return g.addEventListener("click", () => e.setSelectedLimit(p)), Bs(g, "id", `usage-pricing-option-${p}`), Fe(f, p), Dn(v => {
          var b = `outline-hidden px-2 py-2 rounded-md flex-1 flex items-center justify-center transition-all duration-100 opacity-80 hover:opacity-100 select-none cursor-pointer usage-pricing-option ${e.selectedLimit === p ? "border border-solid border-[var(--vscode-button-background)] !opacity-100 usage-pricing-option-selected" : "border border-solid border-[color-mix(in_srgb,var(--vscode-foreground)_50%,transparent)] usage-pricing-option-unselected"}`,
            y = `text-[12px] text-center select-none ${e.selectedLimit === p ? "text-[var(--vscode-button-background)] usage-pricing-option-selected-text" : "text-[color-mix(in_srgb,var(--vscode-dropdown-foreground)_50%,transparent)] usage-pricing-option-unselected-text"}`;
          return b !== v.e && Ki(g, v.e = b), y !== v.t && Ki(f, v.t = y), v;
        }, {
          e: void 0,
          t: void 0
        }), g;
      })()
    }), null), Fe(h, (() => {
      var p = Wr(() => !!(i() !== "loading" || e.spendLimitOptions));
      return () => p() && (() => {
        var g = v3b();
        return g.addEventListener("blur", () => {
          e.customValue === "" || e.customValue === "$" ? e.setCustomValue("Custom") : e.setSelectedLimit("Custom");
        }), g.addEventListener("keydown", f => {
          f.key === "Enter" && ((e.customValue === "" || e.customValue === "$") && e.setCustomValue("$0"), e.setSelectedLimit(e.customValue));
        }), g.addEventListener("click", () => {
          e.setSelectedLimit("Custom"), e.customValue === "Custom" && e.setCustomValue("$");
        }), g.addEventListener("input", f => {
          let v = f.currentTarget.value;
          v = v.replace(/[^\d$]/g, ""), v = v.replace(/\$/g, (y, w) => w === 0 ? y : ""), v === "" && (v = "$", f.currentTarget.value = v);
          const b = v.startsWith("$") ? v.substring(1) : v;
          b !== "" && parseInt(b) > 1e5 && (v = "$100000", f.currentTarget.value = v), v === "" ? e.setCustomValue("") : v.startsWith("$") ? e.setCustomValue(v) : e.setCustomValue("$" + v), e.setSelectedLimit("Custom");
        }), Dn(() => Ki(g, `px-2 py-0.5 rounded-md text-[12px] min-w-[60px] !bg-[transparent] flex-[1.5] flex text-center items-center justify-center opacity-80 hover:opacity-100 usage-pricing-option-input ${e.selectedLimit === "Custom" ? "!text-[var(--vscode-button-background)] border border-solid border-[var(--vscode-button-background)] !opacity-100 usage-pricing-option-selected usage-pricing-option-input-selected" : "!text-[color-mix(in_srgb,var(--vscode-dropdown-foreground)_50%,transparent)] border border-solid border-[color-mix(in_srgb,var(--vscode-foreground)_50%,transparent)] usage-pricing-option-unselected usage-pricing-option-input-unselected"}`)), Dn(() => g.value = e.customValue), g;
      })();
    })(), null), l;
  })();
}
function AOp({
  error: e,
  generationUUID: t,
  errorMessage: n,
  errorStackTrace: i,
  startNewChatWithSummary: r,
  composerHandle: s,
  bubbleId: o,
  errorTitle: a,
  showUsagePricingOptions: c,
  extraButtons: l,
  connectCode: u
}) {
  const h = xr(),
    p = s?.composerId,
    g = () => p ? h.composerDataService.getHandleIfLoaded(p) : void 0,
    f = He(() => e()?.error),
    v = He(() => hH_(e(), lt => h.aiSettingsService.isModelDisabled(lt))),
    [b, y] = $t(c?.() ?? !1);
  Rn(() => {
    y(!1);
  });
  const w = {
      commandService: h.commandService,
      openerService: h.openerService,
      cursorAuthService: h.cursorAuthenticationService,
      notificationService: h.notificationService,
      dismissBubbleError: (lt, xe) => {
        const rt = xe ?? h.composerDataService.getLastAiBubbleId(lt);
        rt && h.composerDataService.updateComposerBubble(lt, rt, {
          errorDetails: void 0
        });
      },
      retryLastMessage: (lt, xe) => {
        const rt = h.composerDataService.getLastHumanBubble(lt);
        !rt || rt.text.trim() === "" || h.composerChatService.submitChatMaybeAbortCurrent(lt.composerId, rt.text, {
          bubbleId: rt.bubbleId,
          richText: rt.richText,
          pendingServiceStatusUpdate: xe?.pendingServiceStatusUpdate
        });
      },
      aiSettingsService: h.aiSettingsService,
      modelConfigService: h.modelConfigService,
      adminSettingsService: h.adminSettingsService,
      uiOverlayService: h.uiOverlayService,
      cursorCredsService: h.cursorCredsService,
      usageDataService: h.usageDataService
    },
    E = () => {
      yQh(w, g());
    },
    x = async (lt, xe) => {
      await r5o(w, g(), lt, xe);
    };
  let A = 0;
  sn(() => {
    const lt = e(),
      xe = lt?.details?.additionalInfo?.autoSwitchToModel,
      rt = lt?.details?.additionalInfo?.autoSwitchMessage,
      Ue = g();
    if (!xe || !Ue) return;
    if (v() !== void 0) {
      h.usageLimitPolicyStatusService.autoSwitchNoticeComposerId() === Ue.composerId && h.usageLimitPolicyStatusService.setAutoSwitchNotice(null);
      return;
    }
    const mt = i3b({
      autoSwitchToModel: xe,
      experimentService: h.experimentService,
      isEnterprise: h.cursorAuthenticationService.reactiveMembershipType() === Ji.ENTERPRISE
    });
    mt && h.usageLimitPolicyStatusService.setAutoSwitchNotice("Switched to Cursor Models. Other Models limit reached.", Ue.composerId), !(A > 0 || h.composerDataService.getComposerData(Ue)?.modelConfig?.modelName === xe) && (A++, x(xe, {
      respectUserDisabledModel: !0,
      ...(!mt && rt ? {
        pendingServiceStatusUpdate: {
          message: rt,
          codicon: "info"
        }
      } : {})
    }));
  }), sn(() => {
    const lt = (xe, rt) => {
      if (f() === uo.RATE_LIMITED_CHANGEABLE && RH_(rt, xe)) {
        E(), h.usageLimitPolicyStatusService.setAutoSwitchNotice(null), h.usageLimitPolicyStatusService.refetch(!0);
        const Ue = AH_(xe),
          mt = MH_(rt, xe) ? `Successfully upgraded to the ${Ue} Plan!` : `Successfully upgraded to ${Ue} Plan!`;
        h.notificationService.info(mt);
      }
    };
    h.cursorAuthenticationService.addSubscriptionChangedListener(lt), Rn(() => {
      h.cursorAuthenticationService.removeSubscriptionChangedListener(lt);
    });
  });
  const M = He(() => f() === uo.RATE_LIMITED_CHANGEABLE || f() === "ERROR_RATE_LIMITED_CHANGEABLE"),
    D = He(() => f() === uo.RATE_LIMITED || f() === "ERROR_RATE_LIMITED"),
    L = m8n("composer_errors_without_button_support", "error_type_denylist"),
    O = He(() => {
      const lt = f();
      if (lt === void 0) return !1;
      const xe = Gcr(lt),
        rt = L();
      return rt === void 0 || rt.length === 0 ? !0 : !rt.some(Ue => Gcr(Ue) === xe);
    }),
    F = He(() => {
      const lt = e();
      if (v() !== void 0) return IQh;
      const xe = a?.();
      if (xe) return xe;
      if (M() || D()) return lt?.details?.title || "You've hit your rate limit on your current plan";
      switch (lt?.error) {
        case uo.ACCOUNT_CLOSED:
        case "ERROR_ACCOUNT_CLOSED":
          return r3b;
        case uo.USAGE_PRICING_REQUIRED:
        case uo.USAGE_PRICING_REQUIRED_CHANGEABLE:
        case "ERROR_USAGE_PRICING_REQUIRED":
        case "ERROR_USAGE_PRICING_REQUIRED_CHANGEABLE":
          return lt?.details?.title ?? "Set up usage billing for premium models";
        case uo.HOOKS_BLOCKED:
        case "ERROR_HOOKS_BLOCKED":
          return lt?.details?.title ?? "Submission blocked by hook";
        case uo.RATE_LIMITED:
        case uo.RATE_LIMITED_CHANGEABLE:
        case "ERROR_RATE_LIMITED":
        case "ERROR_RATE_LIMITED_CHANGEABLE":
          return b() ? "Set a Monthly Spend Limit" : lt?.details?.title ?? "You've hit your rate limit on your current plan";
        case uo.OUTDATED_CLIENT:
        case "ERROR_OUTDATED_CLIENT":
          return lt?.details?.title ?? "Outdated Client";
        case uo.PRO_USER_ONLY:
        case "ERROR_PRO_USER_ONLY":
          return lt?.details?.title ?? "Request Allowed for Pro Users Only";
      }
      if (lt?.details?.title) return lt.details.title;
      const rt = u?.();
      return rt !== void 0 && (rt === ps.Internal || rt === ps.Unknown) ? "Internal Error" : "Connection Error";
    }),
    H = He(() => {
      const lt = e()?.details?.detail;
      if (!lt || lt.length === 0) return !0;
      const xe = e()?.details?.isRetryable;
      return xe !== void 0 ? xe : !0;
    }),
    B = He(() => {
      const lt = e()?.details?.showRequestId;
      return lt !== void 0 ? lt : !0;
    }),
    G = He(() => {
      const lt = e()?.details?.allowCommandLinksPotentiallyUnsafePleaseOnlyUseForHandwrittenTrustedMarkdown;
      return lt !== void 0 ? lt : !1;
    }),
    j = He(() => {
      if (v() !== void 0) return xQh;
      let lt = "";
      switch (e()?.error) {
        case uo.ACCOUNT_CLOSED:
        case "ERROR_ACCOUNT_CLOSED":
          lt = s3b;
          break;
        case uo.OUTDATED_CLIENT:
        case "ERROR_OUTDATED_CLIENT":
          lt += `Please upgrade to the latest version of Cursor. Try ${Di ? "Cmd" : "Ctrl"} + Shift + P > "Attempt Update", or if that doesn't work, download the newest version from the cursor.com website.`;
          break;
        case uo.PRO_USER_ONLY:
        case "ERROR_PRO_USER_ONLY":
          {
            const xe = e()?.details?.detail;
            xe !== void 0 && xe.length > 0 ? lt += xe : lt += "This feature is only available for Pro users. Please upgrade your account.";
            break;
          }
        default:
          {
            if (b()) {
              lt = oe();
              break;
            }
            const xe = u?.();
            if (xe === ps.Internal || xe === ps.Unknown) lt += "An unexpected error occurred on our servers. Please try again, or contact support if the issue persists.";else {
              const rt = e()?.details?.detail,
                Ue = n?.();
              rt !== void 0 && rt.length > 0 ? lt += rt : Ue !== void 0 ? lt += Ue : lt += "Connection failed. Please try again, or contact support if the issue persists.";
            }
            break;
          }
      }
      return lt;
    }),
    q = He(() => {
      if (e()?.details?.additionalInfo?.hideIcon === "true" || D()) return null;
      switch (e()?.error) {
        case uo.USAGE_PRICING_REQUIRED:
        case uo.USAGE_PRICING_REQUIRED_CHANGEABLE:
        case "ERROR_USAGE_PRICING_REQUIRED":
        case "ERROR_USAGE_PRICING_REQUIRED_CHANGEABLE":
          return Oe.lightning;
        case uo.HOOKS_BLOCKED:
        case "ERROR_HOOKS_BLOCKED":
          return Oe.warningTwo;
        case uo.RATE_LIMITED:
        case "ERROR_RATE_LIMITED":
          return null;
        case uo.RATE_LIMITED_CHANGEABLE:
        case "ERROR_RATE_LIMITED_CHANGEABLE":
          return Oe.warningTwo;
        default:
          return Oe.warningTwo;
      }
    }),
    z = He(() => e()?.details?.additionalInfo?.hideKeybindings === "true"),
    [Y, Z] = $t("pro");
  sn(() => {
    const lt = Ke();
    lt.length > 0 && Z(lt[0].value);
  }), sn(() => {
    const lt = e()?.details?.buttons?.some(rt => rt.action?.case === "configureSpendLimit"),
      xe = e()?.details?.additionalInfo?.deferSpendLimitPicker === "true";
    O() && lt && !xe ? y(!0) : y(!1);
  });
  const [X, K] = $t(""),
    [Q, te] = $t("Custom"),
    [ee, ne] = $t(!1),
    [oe, ce] = $t("");
  sn(() => {
    const lt = e()?.details?.detail;
    typeof lt == "string" && ce(lt);
  });
  const le = He(() => e()?.details?.additionalInfo?.fallbackModel),
    ue = He(() => TH_(e()?.details?.additionalInfo?.spendLimits)),
    de = He(() => e()?.details?.additionalInfo?.configureSpendLimitKind),
    pe = (lt, xe, rt) => ({
      label: lt,
      onClick: xe,
      isLoading: rt?.isLoading,
      id: rt?.id,
      testId: rt?.testId,
      class: rt?.class,
      style: rt?.style,
      textStyle: rt?.textStyle,
      variant: rt?.variant
    }),
    fe = () => {
      const lt = g();
      return EH_(w, lt, e(), {
        fallbackModel: le(),
        selectedTier: Y(),
        planChoices: Ke(),
        isSettingLimit: () => b(),
        onOpenSpendLimitPicker: () => y(!0),
        onConfirmSpendLimit: () => {
          (async () => {
            const rt = g();
            if (!ee()) {
              ne(!0);
              const Ue = X() === "Custom" ? Q() : X();
              de() === "user-team" ? await GYo(h, rt, Ue, o) : await WYo(h, rt, Ue, o), ne(!1), E();
            }
          })();
        },
        isConfirmLoading: ee(),
        onDismiss: E
      }).map(rt => pe(rt.label, rt.onClick, {
        isLoading: rt.isLoading
      }));
    },
    me = He(() => l?.() ?? []),
    Ce = new Set(),
    ye = lt => typeof lt.callback == "function" || lt.id === "resume" && p !== void 0,
    ke = lt => {
      const xe = `${lt.id ?? "unknown"}:${lt.label}:${typeof lt.callback}`;
      Ce.has(xe) || (Ce.add(xe), console.warn("[composer] Hiding invalid error button config (missing callback and no fallback handler)", {
        buttonId: lt.id ?? "unknown",
        label: lt.label,
        callbackType: typeof lt.callback
      }));
    },
    Re = lt => pe(lt.label, () => {
      if (typeof lt.callback == "function") {
        lt.callback();
        return;
      }
      const xe = g();
      lt.id === "resume" && xe && h.composerChatService.resumeChat(xe);
    }, {
      isLoading: lt.isLoading,
      id: lt.id,
      testId: lt.testId,
      class: lt.class,
      style: lt.style,
      textStyle: lt.textStyle,
      variant: lt.variant
    }),
    Ne = He(() => {
      const lt = me();
      if (!lt || lt.length === 0) return {
        primaryButton: void 0,
        secondaryButton: void 0,
        tertiaryButton: void 0
      };
      const xe = lt.filter(ht => {
          const Ot = ye(ht);
          return Ot || ke(ht), Ot;
        }),
        rt = ht => {
          const Ot = xe.findIndex(ht);
          if (Ot === -1) return;
          const [Tt] = xe.splice(Ot, 1);
          return Re(Tt);
        };
      let Ue = rt(ht => ht.variant === "text"),
        mt = rt(ht => ht.variant === "primary"),
        at = rt(ht => ht.variant === "secondary");
      const Je = () => {
        if (xe.length === 0) return;
        const ht = xe.shift();
        return Re(ht);
      };
      return mt || (mt = Je()), at || (at = Je()), Ue || (Ue = Je()), {
        primaryButton: mt,
        secondaryButton: at,
        tertiaryButton: Ue
      };
    }),
    Ke = He(() => e()?.details?.planChoices ?? []),
    qe = He(() => {
      const lt = e();
      if (v() !== void 0) return {
        primaryButton: pe("Choose a Different Model", () => {
          p !== void 0 && h.composerViewsService.triggerModelToggle(p);
        }),
        secondaryButton: void 0,
        tertiaryButton: void 0
      };
      if (lt?.details?.additionalInfo?.deferSpendLimitPicker === "true" && b()) {
        const mt = pe("Back", () => {
            y(!1);
          }),
          at = pe("Confirm", () => {
            (async () => {
              const Je = g();
              if (!ee()) {
                ne(!0);
                const ht = X() === "Custom" ? Q() : X();
                de() === "user-team" ? await GYo(h, Je, ht, o) : await WYo(h, Je, ht, o), ne(!1), E();
              }
            })();
          }, {
            isLoading: ee()
          });
        return {
          secondaryButton: mt,
          primaryButton: at,
          tertiaryButton: void 0
        };
      }
      const rt = Ne();
      if (rt.primaryButton || rt.secondaryButton || rt.tertiaryButton) return rt;
      const Ue = fe();
      if (O() && Ue.length > 0) return Ue.length === 1 ? {
        primaryButton: Ue[0],
        secondaryButton: void 0,
        tertiaryButton: void 0
      } : (z() && Ue[0] && (Ue[0] = {
        ...Ue[0],
        variant: "text",
        style: {
          color: "var(--vscode-textLink-foreground)"
        }
      }), {
        secondaryButton: Ue[0],
        primaryButton: Ue[Ue.length - 1],
        tertiaryButton: void 0
      });
      switch (lt?.error) {
        case uo.USAGE_PRICING_REQUIRED_CHANGEABLE:
        case "ERROR_USAGE_PRICING_REQUIRED_CHANGEABLE":
          return {
            primaryButton: pe("Set Spend Limit", () => {
              const mt = g();
              if (h && !ee()) {
                ne(!0);
                const at = X() === "Custom" ? Q() : X();
                de() === "user-team" ? GYo(h, mt, at, o) : WYo(h, mt, at, o), ne(!1), E();
              }
            }, {
              isLoading: ee()
            }),
            secondaryButton: void 0,
            tertiaryButton: void 0
          };
        case uo.CONVERSATION_TOO_LONG:
        case "ERROR_CONVERSATION_TOO_LONG":
          return {
            primaryButton: pe("Start New Thread With Summary", r ?? (() => {})),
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
    je = He(() => {
      const lt = e()?.details?.buttons?.some(xe => xe.action?.case === "upgradeChoice");
      return Ke().length > 0 && lt ? {
        planChoices: Ke(),
        setSelectedTier: Z
      } : null;
    }),
    it = He(() => {
      if (b()) return _e(xOp, {
        get selectedLimit() {
          return X();
        },
        setSelectedLimit: K,
        get customValue() {
          return Q();
        },
        setCustomValue: te,
        get limitSetterDescription() {
          return oe();
        },
        setLimitSetterDescription: ce,
        get spendLimitOptions() {
          return ue();
        }
      });
      const lt = je();
      if (lt) return _e(h3b, Fk(lt, {
        get selectedTier() {
          return Y();
        }
      }));
      switch (e()?.error) {
        case uo.USAGE_PRICING_REQUIRED_CHANGEABLE:
        case "ERROR_USAGE_PRICING_REQUIRED_CHANGEABLE":
          return _e(xOp, {
            get limitSetterDescription() {
              return oe();
            },
            setLimitSetterDescription: ce,
            get selectedLimit() {
              return X();
            },
            setSelectedLimit: K,
            get customValue() {
              return Q();
            },
            setCustomValue: te,
            get spendLimitOptions() {
              return ue();
            }
          });
        default:
          return null;
      }
    }),
    Ge = He(() => qe().primaryButton),
    Xe = He(() => qe().secondaryButton),
    [Be, dt] = $t(!1),
    et = He(() => {
      const lt = qe().tertiaryButton;
      if (lt) return lt;
      const xe = t?.();
      if (!(!B() || !xe)) return pe(Be() ? "Copied!" : `Copy Request (${xe})`, () => {
        const rt = t?.(),
          Ue = e(),
          mt = `Request ID: ${rt}${Ue ? `
` + JSON.stringify(Ue) : ""}
${i?.() || n?.() || ""}`;
        h.clipboardService.writeText(mt), dt(!0), setTimeout(() => {
          dt(!1);
        }, 2e3);
      });
    }),
    Qe = He(() => O() ? fe() : []);
  return {
    title: F,
    retryable: H,
    showRequestId: B,
    detail: j,
    icon: q,
    hideKeybindings: z,
    primaryButton: Ge,
    secondaryButton: Xe,
    tertiaryButton: et,
    allowCommandLinksPotentiallyUnsafe: G,
    children: it,
    planChoiceProps: je,
    planChoiceSelectedTier: Y,
    isChangeableRateLimitedError: M,
    buttons: Qe
  };
}
var _3b = Et("<div><div>"),
  b3b = Et("<div class=hover-opacity><div></div>Start new thread with summary"),
  y3b = Et('<div class="flex items-center gap-1 cursor-pointer text-editor-foreground select-text hover:brightness-150 transition-all duration-200 text-[0.65rem]"><div></div><span>Copy Request ID: '),
  S3b = Et('<div><div><div></div></div><div><span></span></div><div class="p-1 flex gap-1 items-center justify-end pt-0">'),
  k3b = Et("<div class=hover-opacity><div></div>Resume"),
  w3b = Et("<div class=hover-opacity><div></div>Try again"),
  C3b = VI(fIe),
  jHn = To(!1);
function ROp(e) {
  const t = xr(),
    n = Ug(),
    [i, r] = $t(n.get(jHn));
  let s;
  Rn(() => {
    s && (clearTimeout(s), s = void 0);
  }), Rn(n.sub(jHn, () => r(n.get(jHn))));
  const {
      title: o,
      retryable: a,
      showRequestId: c,
      detail: l,
      buttons: u,
      children: h,
      allowCommandLinksPotentiallyUnsafe: p
    } = AOp({
      error: () => e.error,
      connectCode: () => e.connectCode
    }),
    g = He(() => e.error?.error === uo.CONVERSATION_TOO_LONG);
  return (() => {
    var f = S3b(),
      v = f.firstChild,
      b = v.firstChild,
      y = v.nextSibling,
      w = y.firstChild,
      E = y.nextSibling;
    return f.style.setProperty("padding", "4px 4px"), v.style.setProperty("display", "flex"), v.style.setProperty("flex-direction", "row"), v.style.setProperty("align-items", "center"), v.style.setProperty("flex-wrap", "wrap"), v.style.setProperty("gap", "4px"), Fe(v, _e(Dt, {
      get when() {
        return o();
      },
      get children() {
        var x = _3b(),
          A = x.firstChild;
        return x.style.setProperty("display", "flex"), x.style.setProperty("flex-direction", "row"), x.style.setProperty("align-items", "center"), x.style.setProperty("gap", "4px"), x.style.setProperty("overflow", "hidden"), x.style.setProperty("margin-right", "2px"), A.style.setProperty("flex-shrink", "1"), A.style.setProperty("white-space", "nowrap"), A.style.setProperty("overflow", "hidden"), A.style.setProperty("text-overflow", "ellipsis"), Fe(A, o), x;
      }
    }), b), b.style.setProperty("display", "flex"), b.style.setProperty("flex-direction", "row"), b.style.setProperty("gap", "4px"), Fe(b, _e(Dt, {
      get when() {
        return g() && e.startNewChatWithSummary;
      },
      get children() {
        var x = b3b(),
          A = x.firstChild;
        return x.addEventListener("click", () => e.startNewChatWithSummary?.()), x.style.setProperty("cursor", "pointer"), x.style.setProperty("font-size", "0.65rem"), x.style.setProperty("background-color", "var(--vscode-button-background)"), x.style.setProperty("color", "var(--vscode-button-foreground)"), x.style.setProperty("border-radius", "0.25rem"), x.style.setProperty("overflow", "hidden"), x.style.setProperty("padding", "0 0.25rem"), x.style.setProperty("transition", "200ms"), x.style.setProperty("display", "flex"), x.style.setProperty("flex-direction", "row"), x.style.setProperty("align-items", "center"), x.style.setProperty("flex-shrink", "0"), A.style.setProperty("font-size", "12px"), A.style.setProperty("margin-right", "2px"), Dn(() => Ki(A, Ft.asClassName(Oe.play))), x;
      }
    }), null), Fe(b, _e(Dt, {
      get when() {
        return a() && e.resume;
      },
      children: x => (() => {
        var A = k3b(),
          M = A.firstChild;
        return MA(A, "click", x()), A.style.setProperty("cursor", "pointer"), A.style.setProperty("font-size", "0.65rem"), A.style.setProperty("background-color", "var(--vscode-button-background)"), A.style.setProperty("color", "var(--vscode-button-foreground)"), A.style.setProperty("border-radius", "0.25rem"), A.style.setProperty("overflow", "hidden"), A.style.setProperty("padding", "0 0.25rem"), A.style.setProperty("transition", "200ms"), A.style.setProperty("display", "flex"), A.style.setProperty("flex-direction", "row"), A.style.setProperty("align-items", "center"), A.style.setProperty("flex-shrink", "0"), M.style.setProperty("font-size", "12px"), M.style.setProperty("margin-right", "2px"), Dn(() => Ki(M, Ft.asClassName(Oe.play))), A;
      })()
    }), null), Fe(b, _e(Dt, {
      get when() {
        return a() && e.rerun && !e.resume && e.rerun;
      },
      children: x => (() => {
        var A = w3b(),
          M = A.firstChild;
        return MA(A, "click", x()), A.style.setProperty("cursor", "pointer"), A.style.setProperty("font-size", "0.65rem"), A.style.setProperty("background-color", "var(--vscode-button-background)"), A.style.setProperty("color", "var(--vscode-button-foreground)"), A.style.setProperty("border-radius", "0.25rem"), A.style.setProperty("overflow", "hidden"), A.style.setProperty("padding", "0 0.25rem"), A.style.setProperty("transition", "200ms"), A.style.setProperty("display", "flex"), A.style.setProperty("flex-direction", "row"), A.style.setProperty("align-items", "center"), A.style.setProperty("flex-shrink", "0"), M.style.setProperty("font-size", "12px"), M.style.setProperty("margin-right", "2px"), Dn(() => Ki(M, Ft.asClassName(Oe.refresh))), A;
      })()
    }), null), y.style.setProperty("opacity", "0.5"), y.style.setProperty("font-size", "12px"), y.style.setProperty("display", "flex"), y.style.setProperty("flex-direction", "row"), y.style.setProperty("align-items", "center"), y.style.setProperty("gap", "4px"), w.style.setProperty("width", "100%"), w.style.setProperty("display", "flex"), w.style.setProperty("flex-direction", "column"), Fe(w, _e(C3b, {
      get allowCommandLinks() {
        return p();
      },
      class: "chat-error-detail",
      finished: !0,
      get rawText() {
        return l();
      },
      services: {
        openLink: (x, A) => {
          t.openerService.open(x, {
            allowCommands: A.allowCommands,
            fromUserGesture: !0
          });
        }
      }
    }), null), Fe(w, _e(Dt, {
      get when() {
        return c();
      },
      get children() {
        var x = y3b(),
          A = x.firstChild,
          M = A.nextSibling,
          D = M.firstChild;
        return x.addEventListener("click", () => {
          t.clipboardService.writeText(e.generationUUID), n.set(jHn, !0), s && clearTimeout(s), s = setTimeout(() => {
            n.set(jHn, !1), s = void 0;
          }, 2e3);
        }), Fe(M, () => e.generationUUID, null), Dn(() => Ki(A, Ft.asClassName(i() ? Oe.check : Oe.copy))), x;
      }
    }), null), Fe(f, h, E), Fe(f, _e(Dt, {
      get when() {
        return e.showLoginButton;
      },
      get children() {
        return _e(Od, {
          onClick: () => {
            (async () => (await t.cursorAuthenticationService.logout(), await new Promise(x => setTimeout(x, 1e3)), await t.cursorAuthenticationService.login()))();
          },
          class: "w-full !text-[14px] px-1.5 py-1 leading-[21px] !border-none max-w-[100px] mt-[8px]",
          children: "Log in"
        });
      }
    }), E), Fe(E, _e(Nm, {
      get each() {
        return u();
      },
      children: x => _e(Od, {
        get variant() {
          return x.variant || "text";
        },
        get onClick() {
          return x.onClick;
        },
        get style() {
          return {
            "flex-shrink": 1,
            "min-width": 0,
            ...x.style
          };
        },
        get textStyle() {
          return {
            overflow: "hidden",
            "text-overflow": "ellipsis",
            "min-width": 0,
            flex: 1,
            ...x.textStyle
          };
        },
        get class() {
          return `h-fit ${x.class}`;
        },
        get "data-testid"() {
          return x.testId;
        },
        get children() {
          return x.label;
        }
      })
    })), f;
  })();
}
wae(), fXt(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), i4(), Si(), qn(), Ui(), Ar(), Qt(), xD(), ho(), qEe(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), Si(), Ar(), Qt(), ho(), b_();
var T3b = Et("<div>"),
  MOp = Et("<span>"),
  E3b = Et("<div class=input-box-code-selection-collapse-toggle>"),
  I3b = Et("<div><div class=input-box-code-selection><div>"),
  qYo = To(!0),
  zYo = To(!1),
  KYo = To(0),
  x3b = To(null, (e, t, n) => {
    n.lineCount > n.largeTextLimit && t(zYo, !0), t(KYo, n.lineCount);
  });