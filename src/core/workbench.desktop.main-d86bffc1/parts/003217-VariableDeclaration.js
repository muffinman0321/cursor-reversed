var Biw = Et("<div>"),
  Lti = e => (() => {
    var t = Biw();
    return Fe(t, () => e.children), Dn(n => {
      var i = `onboarding-v2-container ${e.class} ${e.disableTransition ? "" : " fade-in"}`,
        r = e.style;
      return i !== n.e && Ki(t, n.e = i), n.t = Oa(t, r, n.t), n;
    }, {
      e: void 0,
      t: void 0
    }), t;
  })(),
  Uiw = Et("<b>Your team admin is in control. "),
  $iw = Et("<strong>"),
  uGm = Et("<b>Data sharing is off the first day."),
  Hiw = Et(`<label for=understand-checkbox class="text-[13px] text-foreground">I'm fine with Cursor learning from my code or I'll turn it off in Settings`),
  Wiw = Et('<div class="flex flex-col gap-2 flex-1 items-start max-w-[580px] mx-auto"><div class="bg-[var(--cursor-bg-secondary)] rounded-md p-4"><div class="text-[13px] leading-[1.7] text-foreground opacity-70"></div><ul class="list-outside pl-5 flex flex-col gap-4 mt-2"><li class="text-[13px] leading-[1.7] text-foreground opacity-70"></li><li class="text-[13px] leading-[1.7] text-foreground opacity-70"></li></ul><div class="text-[13px] leading-[1.7] text-foreground opacity-60 mt-4">More on <a href=https://www.cursor.com/privacy target=_blank rel="noopener noreferrer"class="text-[var(--vscode-textLink-foreground)] underline hover:opacity-80">Privacy Policy</a> and <a href=https://www.cursor.com/security target=_blank rel="noopener noreferrer"class="text-[var(--vscode-textLink-foreground)] underline hover:opacity-80">Security</a></div></div><div class="flex items-center gap-2 mt-4 relative"><input type=checkbox id=understand-checkbox class="rounded-xs border-[var(--vscode-checkbox-border)]">'),
  Giw = Et("<div class=onboarding-v2-footer>"),
  jiw = Et("<b>You're in control. "),
  Viw = Et('<label for=understand-checkbox class="text-[13px] text-foreground">I understand that my team admin controls data collection settings'),
  dGm = e => {
    const t = xr(),
      n = t?.analyticsService;
    il(() => {
      const u = t?.cursorAuthenticationService?.isAuthenticated() ?? !1;
      n?.trackEvent("onboarding.data_sharing.viewed", {
        is_authenticated: u,
        has_vscode: e.hasVscode ?? !0,
        variant: "new"
      });
    });
    const [i, r] = $t(!1),
      s = u => {
        r(u), u && n?.trackEvent("onboarding.data_sharing.choice_made", {
          choice: "accept",
          variant: "new"
        });
      },
      o = He(() => t.cursorAuthenticationService.reactiveMembershipType() === Ji.ENTERPRISE),
      a = He(() => t.cursorAuthenticationService.reactivePrivacyMode() === !1),
      c = He(() => !t.cursorAuthenticationService.isAuthenticated() || t.cursorAuthenticationService.partnerDataShare()),
      l = () => {
        if (!i()) throw new Error("Must click checkbox to continue");
        n?.trackEvent("onboarding.data_sharing.continue_clicked", {
          variant: "new"
        }), t.cursorAuthenticationService.submitNewOnboarding(), i() && (async () => {
          await (await t.aiService.aiClient()).acknowledgeGracePeriodDisclaimer({});
        })().catch(() => {
          setTimeout(() => {
            (async () => {
              await (await t.aiService.aiClient()).acknowledgeGracePeriodDisclaimer({});
            })().catch(() => {
              setTimeout(() => {
                (async () => {
                  await (await t.aiService.aiClient()).acknowledgeGracePeriodDisclaimer({});
                })().catch(() => {});
              }, 300 * 1e3);
            });
          }, 300 * 1e3);
        }), t.telemetryService.publicLogCapture("onboarding.card.privacy_new.accepted"), e.onContinue();
      };
    return _e(Lti, {
      get children() {
        return [_e(Pti, {
          title: "Data Sharing",
          subtitle: "Help improve Cursor for everyone",
          alignment: "center"
        }), (() => {
          var u = Wiw(),
            h = u.firstChild,
            p = h.firstChild,
            g = p.nextSibling,
            f = g.firstChild,
            v = f.nextSibling,
            b = g.nextSibling,
            y = b.firstChild,
            w = y.nextSibling,
            E = w.nextSibling,
            x = E.nextSibling,
            A = h.nextSibling,
            M = A.firstChild;
          return Fe(p, _e(Dt, {
            get when() {
              return o();
            },
            get fallback() {
              return "By default, Cursor learns from code to help you get the best experience possible.";
            },
            children: "When data sharing is enabled, Cursor learns from code to help your team get the best experience possible."
          })), Fe(f, _e(Dt, {
            get when() {
              return o();
            },
            get fallback() {
              return [jiw(), "Turn off anytime in Settings \u2192 Privacy."];
            },
            get children() {
              return [Uiw(), "Data sharing is", (() => {
                var D = $iw();
                return Fe(D, () => a() ? " enabled " : " disabled "), D;
              })(), "for your team. You are on a Business plan, so your team admin can turn off or on data collection for your device."];
            }
          })), Fe(v, _e(Dt, {
            get when() {
              return o();
            },
            get fallback() {
              return [uGm(), " After one day of use, Cursor stores and learns from your prompts, codebase, edit history, and other usage data to improve the product.", _e(Dt, {
                get when() {
                  return c();
                },
                get children() {
                  return [" ", "Prompts and limited telemetry may also be shared with model providers when you explicitly select their models."];
                }
              })];
            },
            get children() {
              return [uGm(), " If your team admin has enabled data sharing, after one day of use, Cursor stores and learns from your prompts, codebase, edit history, and other usage data to improve the product.", _e(Dt, {
                get when() {
                  return c();
                },
                get children() {
                  return [" ", "Prompts and limited telemetry may also be shared with model providers when you explicitly select their models."];
                }
              })];
            }
          })), w.addEventListener("click", () => {
            n?.trackEvent("onboarding.data_sharing.privacy_policy_clicked", {
              variant: "new"
            });
          }), x.addEventListener("click", () => {
            n?.trackEvent("onboarding.data_sharing.security_clicked", {
              variant: "new"
            });
          }), M.addEventListener("change", D => s(D.target.checked)), Fe(A, _e(Dt, {
            get when() {
              return !o();
            },
            get fallback() {
              return Viw();
            },
            get children() {
              return Hiw();
            }
          }), null), Dn(() => M.checked = i()), u;
        })(), (() => {
          var u = Giw();
          return Fe(u, _e(Od, {
            class: "onboarding-v2-welcome-button",
            onClick: l,
            get disabled() {
              return !i();
            },
            children: "Continue"
          })), u;
        })()];
      }
    });
  };
I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), qp(), ho(), Jw();
var qiw = Et('<div><div class="flex flex-col gap-2 px-2"><div class="text-[14px] leading-[150%] text-[var(--vscode-breadcrumb-activeSelectionForeground)] font-[590] opacity-[0.8]"></div><div class="px-[9px] text-foreground text-[12px] leading-[150%]"><span class="opacity-[0.7] italic"></span></div><div class="px-[9px] text-foreground text-[12px] leading-[150%] text-left"><span class=opacity-[0.7]>'),
  ziw = Et('<div class="flex gap-5 flex-1 items-center">'),
  Kiw = Et("<div class=onboarding-v2-footer><div class=onboarding-v2-caption-container><div class=onboarding-v2-caption-gradient></div><div class=onboarding-v2-caption>You can modify these settings at any time"),
  hGm = e => {
    const [t, n] = $t(!1);
    return (() => {
      var i = qiw(),
        r = i.firstChild,
        s = r.firstChild,
        o = s.nextSibling,
        a = o.firstChild,
        c = o.nextSibling,
        l = c.firstChild;
      return i.addEventListener("mouseleave", () => n(!1)), i.addEventListener("mouseenter", () => n(!0)), i.addEventListener("click", () => e.onClick?.()), i.style.setProperty("display", "flex"), i.style.setProperty("width", "300px"), i.style.setProperty("padding", "8px 3px"), i.style.setProperty("padding-bottom", "19px"), i.style.setProperty("padding-top", "13.5px"), i.style.setProperty("justify-content", "space-between"), i.style.setProperty("align-items", "center"), i.style.setProperty("text-align", "center"), i.style.setProperty("transition", "outline 0.1s ease, box-shadow 0.1s ease, background 0.1s ease"), i.style.setProperty("box-sizing", "border-box"), Fe(s, () => e.title), Fe(a, () => e.subtitle), c.style.setProperty("padding-top", "7px"), Fe(l, () => e.description), Dn(u => {
        var h = `flex border border-menu-border rounded-md flex-col gap-1 w-[24vw] cursor-pointer ${e.class}`,
          p = t() ? "color-mix(in srgb, var(--vscode-button-secondaryBackground) 40%, transparent)" : "color-mix(in srgb, var(--vscode-button-secondaryBackground) 30%, transparent)",
          g = e.isSelected ? "3px solid var(--vscode-button-background)" : "none",
          f = t() ? "0px 8px 24px 0px rgba(0, 0, 0, 0.3)" + (e.isSelected ? " 0px 0px 0px 5px var(--vscode-terminal-ansiBlack) inset" : "") : "0px 8px 21.4px 0px rgba(0, 0, 0, 0.25)" + (e.isSelected ? " 0px 0px 0px 5px var(--vscode-terminal-ansiBlack) inset" : "");
        return h !== u.e && Ki(i, u.e = h), p !== u.t && ((u.t = p) != null ? i.style.setProperty("background", p) : i.style.removeProperty("background")), g !== u.a && ((u.a = g) != null ? i.style.setProperty("outline", g) : i.style.removeProperty("outline")), f !== u.o && ((u.o = f) != null ? i.style.setProperty("box-shadow", f) : i.style.removeProperty("box-shadow")), u;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0
      }), i;
    })();
  },
  Yiw = e => {
    const t = xr(),
      n = t?.analyticsService;
    il(() => {
      const u = t?.cursorAuthenticationService.isAuthenticated() ?? !1;
      n?.trackEvent("onboarding.data_sharing.viewed", {
        is_authenticated: u,
        has_vscode: e.hasVscode ?? !0,
        variant: "new2"
      });
    });
    const i = He(() => t.cursorAuthenticationService.reactiveMembershipType() === Ji.ENTERPRISE),
      [r, s] = $t(void 0),
      o = u => {
        s(u), n?.trackEvent("onboarding.data_sharing.choice_made", {
          choice: u ? "decline" : "accept",
          variant: "new2"
        });
      },
      a = He(() => !t.cursorAuthenticationService.isAuthenticated() || t.cursorAuthenticationService.partnerDataShare()),
      c = He(() => {
        const u = "After one day of use, Cursor stores and learns from your prompts, codebase, edit history, and other usage data to improve the product.";
        return a() ? u + " Prompts and limited telemetry may also be shared with model providers when you explicitly select their models." : u;
      }),
      l = () => {
        n?.trackEvent("onboarding.data_sharing.continue_clicked", {
          variant: "new2"
        }), r() !== void 0 && (r() === !0 ? (t.reactiveStorageService.setApplicationUserPersistentStorage("noStorageMode", !0), t.reactiveStorageService.setApplicationUserPersistentStorage("selectedPrivacyForOnboarding", !0)) : t.reactiveStorageService.setApplicationUserPersistentStorage("selectedPrivacyForOnboarding", !1), t.cursorAuthenticationService.submitNewOnboarding(), t.telemetryService.publicLogCapture("onboarding.card.privacy_new.accepted"), e.onContinue());
      };
    return _e(Dt, {
      get when() {
        return !i();
      },
      get fallback() {
        return _e(dGm, e);
      },
      get children() {
        return _e(Lti, {
          get children() {
            return [_e(Pti, {
              title: "Data Sharing",
              subtitle: "You\u2019re in control of how your data is used",
              alignment: "center"
            }), (() => {
              var u = ziw();
              return JMr != null ? u.style.setProperty("min-height", JMr) : u.style.removeProperty("min-height"), Fe(u, _e(hGm, {
                title: "Help Improve Cursor",
                subtitle: "I am fine with Cursor learning from my code!",
                get description() {
                  return c();
                },
                get isSelected() {
                  return r() === !1;
                },
                onClick: () => o(!1),
                class: ""
              }), null), Fe(u, _e(hGm, {
                title: "Privacy Mode",
                subtitle: "I do not want to enable data sharing.",
                description: "With Privacy Mode enabled, none of your questions or code will ever be stored or learned from by us or any third-party.",
                get isSelected() {
                  return r() === !0;
                },
                onClick: () => o(!0),
                class: ""
              }), null), u;
            })(), (() => {
              var u = Kiw(),
                h = u.firstChild;
              return Fe(u, _e(Od, {
                class: "onboarding-v2-welcome-button",
                onClick: l,
                get disabled() {
                  return r() === void 0;
                },
                get children() {
                  return e.isLastScreen ? "Finish" : "Continue";
                }
              }), h), Fe(u, _e(Od, {
                onClick: () => {
                  n?.trackEvent("onboarding.data_sharing.privacy_policy_clicked", {
                    variant: "new2"
                  }), t.openerService.open("https://cursor.com/privacy", {
                    openExternal: !0
                  });
                },
                variant: "text",
                children: "Learn More"
              }), h), u;
            })()];
          }
        });
      }
    });
  };
I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), qp(), ho(), Jw();
var Xiw = Et('<div class="text-terminal-ansi-cyan pt-2">Recommended'),
  Ziw = Et('<div><div class="flex flex-col gap-2 px-2"><div class="text-[13px] leading-[150%] text-[var(--vscode-breadcrumb-activeSelectionForeground)] font-[590] opacity-[0.8]"></div><div class="px-[14px] text-foreground text-[12px] leading-[150%]"><span class=opacity-[0.7]>'),
  Qiw = Et('<div class="flex gap-5 flex-1 items-center">'),
  Jiw = Et("<div class=onboarding-v2-footer>"),
  pGm = e => {
    const [t, n] = $t(!1);
    return (() => {
      var i = Ziw(),
        r = i.firstChild,
        s = r.firstChild,
        o = s.nextSibling,
        a = o.firstChild;
      return i.addEventListener("mouseleave", () => n(!1)), i.addEventListener("mouseenter", () => n(!0)), i.addEventListener("click", () => e.onClick?.()), i.style.setProperty("display", "flex"), i.style.setProperty("width", "200px"), i.style.setProperty("height", "180px"), i.style.setProperty("padding", "12.5px 3px"), i.style.setProperty("padding-top", "13.5px"), i.style.setProperty("justify-content", "space-between"), i.style.setProperty("align-items", "center"), i.style.setProperty("text-align", "center"), i.style.setProperty("transition", "outline 0.1s ease, box-shadow 0.1s ease, background 0.1s ease"), i.style.setProperty("box-sizing", "border-box"), Fe(s, () => e.title), Fe(a, () => e.description), Fe(o, _e(Dt, {
        get when() {
          return e.showRecommended;
        },
        get children() {
          return Xiw();
        }
      }), null), Dn(c => {
        var l = `flex border border-menu-border rounded-md flex-col gap-1 w-[24vw] cursor-pointer ${e.class}`,
          u = t() ? "color-mix(in srgb, var(--vscode-button-secondaryBackground) 40%, transparent)" : "color-mix(in srgb, var(--vscode-button-secondaryBackground) 30%, transparent)",
          h = e.isSelected ? "3px solid var(--vscode-button-background)" : "none",
          p = t() ? "0px 8px 24px 0px rgba(0, 0, 0, 0.3)" + (e.isSelected ? " 0px 0px 0px 5px var(--vscode-terminal-ansiBlack) inset" : "") : "0px 8px 21.4px 0px rgba(0, 0, 0, 0.25)" + (e.isSelected ? " 0px 0px 0px 5px var(--vscode-terminal-ansiBlack) inset" : "");
        return l !== c.e && Ki(i, c.e = l), u !== c.t && ((c.t = u) != null ? i.style.setProperty("background", u) : i.style.removeProperty("background")), h !== c.a && ((c.a = h) != null ? i.style.setProperty("outline", h) : i.style.removeProperty("outline")), p !== c.o && ((c.o = p) != null ? i.style.setProperty("box-shadow", p) : i.style.removeProperty("box-shadow")), c;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0
      }), i;
    })();
  },
  erw = e => {
    const t = xr(),
      n = t?.analyticsService;
    il(() => {
      const l = t?.cursorAuthenticationService.isAuthenticated() ?? !1;
      n?.trackEvent("onboarding.data_sharing.viewed", {
        is_authenticated: l,
        has_vscode: e.hasVscode ?? !0,
        variant: "legacy"
      });
    });
    const i = He(() => t.reactiveStorageService.applicationUserPersistentStorage.noStorageMode),
      r = He(() => t.cursorAuthenticationService.reactiveMembershipType() === Ji.ENTERPRISE),
      s = l => {
        n?.trackEvent("onboarding.data_sharing.choice_made", {
          choice: l ? "decline" : "accept",
          variant: "legacy"
        }), t.reactiveStorageService.setApplicationUserPersistentStorage("noStorageMode", l);
      },
      o = He(() => !t.cursorAuthenticationService.isAuthenticated() || t.cursorAuthenticationService.partnerDataShare()),
      a = He(() => {
        const l = "To make Cursor better, this option lets us collect usage data. This includes questions in chat, code snippets, edits, and editor actions.";
        return o() ? l + " Prompts and limited telemetry may also be shared with model providers when you explicitly select their models." : l;
      }),
      c = () => {
        n?.trackEvent("onboarding.data_sharing.continue_clicked", {
          variant: "legacy"
        });
        try {
          t.reactiveStorageService.applicationUserPersistentStorage.noStorageMode === void 0 && s(!1), i() ? (t.telemetryService.publicLogCapture("onboarding.card.privacy.enabled"), t.metricsService.increment({
            stat: "onboarding.card.privacy.enabled"
          }), t.reactiveStorageService.setApplicationUserPersistentStorage("selectedPrivacyForOnboarding", !0)) : (t.telemetryService.publicLogCapture("onboarding.card.privacy.disabled"), t.metricsService.increment({
            stat: "onboarding.card.privacy.disabled"
          }), t.reactiveStorageService.setApplicationUserPersistentStorage("selectedPrivacyForOnboarding", !1));
        } catch (l) {
          console.error(l);
        }
        e.onContinue();
      };
    return _e(Lti, {
      get children() {
        return [_e(Pti, {
          title: "Data Sharing",
          get subtitle() {
            return r() ? "Your team settings determine data sharing with Cursor" : "Choose how you\u2019d like to share data with Cursor";
          },
          alignment: "center"
        }), (() => {
          var l = Qiw();
          return JMr != null ? l.style.setProperty("min-height", JMr) : l.style.removeProperty("min-height"), Fe(l, _e(pGm, {
            title: "Help Improve Cursor",
            get description() {
              return a();
            },
            get isSelected() {
              return !i();
            },
            get onClick() {
              return r() ? void 0 : () => s(!1);
            },
            showRecommended: !0,
            get class() {
              return r() && i() ? "opacity-50 cursor-not-allowed" : "";
            }
          }), null), Fe(l, _e(pGm, {
            title: "Privacy Mode",
            description: "If you enable Privacy Mode, none of your questions or code will ever be stored by us or any third-party.",
            get isSelected() {
              return i();
            },
            get onClick() {
              return r() ? void 0 : () => s(!0);
            },
            get class() {
              return r() && !i() ? "opacity-50 cursor-not-allowed" : "";
            }
          }), null), l;
        })(), (() => {
          var l = Jiw();
          return Fe(l, _e(Od, {
            class: "onboarding-v2-welcome-button",
            onClick: c,
            get children() {
              return e.isLastScreen ? "Finish" : "Continue";
            }
          }), null), Fe(l, _e(Od, {
            variant: "text",
            onClick: () => {
              n?.trackEvent("onboarding.data_sharing.privacy_policy_clicked", {
                variant: "legacy"
              }), t.openerService.open("https://cursor.com/privacy", {
                openExternal: !0
              });
            },
            children: "Learn More"
          }), null), l;
        })()];
      }
    });
  };
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Sc(), ti(), fm(), $u(), Su(), eo(), Cw(), fz(), ho(), Jw(), I(), Ve(), Ve(), Ve(), Ve();
var trw = Et("<span>"),
  nrw = e => (() => {
    var t = trw();
    return t.addEventListener("click", () => e.onClick()), Fe(t, () => e.children), Dn(() => Ki(t, `text-nowrap whitespace-nowrap text-[var(--vscode-foreground)] text-[12px] font-[400] leading-[150%] opacity-[0.34] ${e.class}
				${e.disabled ? "" : "hover:opacity-[0.8] cursor-pointer"}
				`)), t;
  })(),
  irw = Et("<div class=onboarding-v2-marketplace-grid>"),
  rrw = Et('<span class="text-xs text-description-foreground/50 mt-4">You can always add these plugins and dozens more from the <span class="text-inherit hover:text-description-foreground/80 hover:cursor-pointer">Cursor Marketplace'),
  srw = Et("<div class=onboarding-v2-footer>"),
  orw = Et('<div class=onboarding-v2-marketplace-grid><div class="flex items-center justify-center py-8"><div class="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-editor-foreground">'),
  arw = Et("<div class=onboarding-v2-marketplace-card><div class=onboarding-v2-marketplace-card-icon></div><div class=onboarding-v2-marketplace-card-info><span class=onboarding-v2-marketplace-card-name></span><span class=onboarding-v2-marketplace-card-desc>"),
  crw = Et("<img class=onboarding-v2-marketplace-card-logo>"),
  lrw = Et("<div class=onboarding-v2-marketplace-card-logo-placeholder>"),
  urw = ["datadog", "notion-workspace", "figma"],
  drw = e => {
    const t = xr(),
      n = t.analyticsService,
      [i, r] = $t([]),
      [s, o] = $t(new Set()),
      [a, c] = $t(!0),
      [l, u] = $t(0);
    il(() => {
      n.trackEvent("onboarding.marketplace.viewed"), h();
    });
    const h = async () => {
        try {
          const b = await t.cursorAuthenticationService.dashboardClient(),
            y = {
              headers: od(zn())
            },
            [w, E] = await Promise.all([b.listMarketplacePlugins(new Ltt({}), y), b.listUserPluginInstalls(new yqi({}), y)]),
            x = t.serverConfigService.cachedServerConfig.onboardingConfig?.marketplacePluginNames,
            A = x?.length ? x : urw,
            M = new Set(A),
            D = w.plugins.filter(O => M.has(O.name)).sort((O, F) => O.displayName.localeCompare(F.displayName));
          r(D);
          const L = new Set(E.installs.map(O => O.pluginId));
          o(L), a() && (u(L.size), c(!1));
        } catch (b) {
          if ((b instanceof Wo ? sP(b) : void 0)?.error === uo.ACCOUNT_CLOSED) {
            e.onContinue();
            return;
          }
          n.trackEvent("onboarding.marketplace.fetch_failed", {
            error: String(b)
          }), c(!1);
        }
      },
      p = () => {
        document.visibilityState === "visible" && h();
      };
    document.addEventListener("visibilitychange", p), Rn(() => {
      document.removeEventListener("visibilitychange", p);
    });
    const g = b => {
        s().has(b.id) || (o(y => {
          const w = new Set(y);
          return w.add(b.id), w;
        }), n.trackEvent("onboarding.marketplace.plugin_added", {
          plugin_name: b.name
        }), (async () => {
          try {
            const y = await t.cursorAuthenticationService.dashboardClient(),
              w = {
                headers: od(zn())
              };
            await y.installUserPlugin(new Ntt({
              pluginId: b.id
            }), w);
          } catch (y) {
            o(w => {
              const E = new Set(w);
              return E.delete(b.id), E;
            }), n.trackEvent("onboarding.marketplace.install_failed", {
              error: String(y),
              plugin_name: b.name
            });
          }
        })());
      },
      f = () => {
        n.trackEvent("onboarding.marketplace.continue_clicked", {
          pre_installed_count: l(),
          installed_count: s().size
        }), e.onContinue();
      },
      v = () => {
        n.trackEvent("onboarding.marketplace.skip_clicked", {
          pre_installed_count: l(),
          installed_count: s().size
        }), e.onContinue();
      };
    return _e(Lti, {
      get children() {
        return [_e(Pti, {
          title: "Plugins give your agents important context",
          alignment: "center"
        }), _e(Dt, {
          get when() {
            return !a();
          },
          get fallback() {
            return orw();
          },
          get children() {
            var b = irw();
            return Fe(b, _e(Nm, {
              get each() {
                return i();
              },
              children: y => {
                const w = () => s().has(y.id),
                  E = xEi([y]);
                return (() => {
                  var x = arw(),
                    A = x.firstChild,
                    M = A.nextSibling,
                    D = M.firstChild,
                    L = D.nextSibling;
                  return Fe(A, E ? (() => {
                    var O = crw();
                    return Bs(O, "src", E), Dn(() => Bs(O, "alt", y.displayName || y.name)), O;
                  })() : (() => {
                    var O = lrw();
                    return Fe(O, () => y.displayName.charAt(0)), O;
                  })()), Fe(D, () => y.displayName), Fe(L, () => y.description), Fe(x, _e(Od, {
                    class: "onboarding-v2-marketplace-card-button",
                    get variant() {
                      return w() ? "secondary" : "outline";
                    },
                    onClick: () => g(y),
                    get disabled() {
                      return w();
                    },
                    get children() {
                      return w() ? "Added" : "Add";
                    }
                  }), null), x;
                })();
              }
            })), b;
          }
        }), (() => {
          var b = srw();
          return Fe(b, _e(Od, {
            class: "onboarding-v2-welcome-button",
            onClick: f,
            get children() {
              return e.isLastScreen ? "Start Building" : "Continue";
            }
          }), null), Fe(b, _e(nrw, {
            onClick: v,
            children: "Skip"
          }), null), Fe(b, _e(Dt, {
            get when() {
              return e.showLink;
            },
            get children() {
              var y = rrw(),
                w = y.firstChild,
                E = w.nextSibling;
              return E.addEventListener("click", () => {
                n.trackEvent("onboarding.marketplace.marketplace_link_clicked"), t.openerService.open("https://www.cursor.com/marketplace", {
                  openExternal: !0
                });
              }), E.style.setProperty("text-decoration", "underline"), y;
            }
          }), null), b;
        })()];
      }
    });
  };
I(), Ve(), ti(), zo(), ho(), I(), Ve(), Ve(), Ve(), ti(), Jw(), I(), Ve(), Ve(), Ve(), Ve();
var hrw = Et('<svg viewBox="0 0 466.73 532.09"xmlns=http://www.w3.org/2000/svg role=img aria-label="Cursor logo"><path d=M457.43,125.94L244.42,2.96c-6.84-3.95-15.28-3.95-22.12,0L9.3,125.94c-5.75,3.32-9.3,9.46-9.3,16.11v247.99c0,6.65,3.55,12.79,9.3,16.11l213.01,122.98c6.84,3.95,15.28,3.95,22.12,0l213.01-122.98c5.75-3.32,9.3-9.46,9.3-16.11v-247.99c0-6.65-3.55-12.79-9.3-16.11h-.01ZM444.05,151.99l-205.63,356.16c-1.39,2.4-5.06,1.42-5.06-1.36v-233.21c0-4.66-2.49-8.97-6.53-11.31L24.87,145.67c-2.4-1.39-1.42-5.06,1.36-5.06h411.26c5.84,0,9.49,6.33,6.57,11.39h-.01Z>'),
  prw = e => (() => {
    var t = hrw(),
      n = t.firstChild;
    return Dn(i => {
      var r = e.class,
        s = {
          height: `${e.size}px`,
          ...e.style
        },
        o = e.fill;
      return r !== i.e && Bs(t, "class", i.e = r), i.t = Oa(t, s, i.t), o !== i.a && Bs(n, "fill", i.a = o), i;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), t;
  })(),
  mrw = Et("<div class=onboarding-v2-footer>"),
  grw = Et("<div class=onboarding-v2-caption-container><div class=onboarding-v2-caption-gradient></div><div class=onboarding-v2-caption>Cursor\u2019s AI features require you to be logged in"),
  frw = e => {
    const [t, n] = $t(!1);
    return _e(Lti, {
      get disableTransition() {
        return e.disableTransition;
      },
      class: "no-min-height",
      get children() {
        return [_e(Pti, {
          title: "Cursor",
          subtitle: "The best way to code with AI",
          get decoration() {
            return _e(prw, {
              fill: "var(--cursor-text-primary)",
              size: 28
            });
          }
        }), (() => {
          var i = mrw();
          return Fe(i, _e(Dt, {
            get when() {
              return e.primaryButtonProps;
            },
            get children() {
              return _e(Od, {
                get disabled() {
                  return t();
                },
                onClick: () => {
                  (async () => {
                    n(!0), await e.primaryButtonProps.onClick(), n(!1);
                  })();
                },
                get onContextMenu() {
                  return e.primaryButtonProps?.onContextMenu;
                },
                class: "onboarding-v2-welcome-button",
                get children() {
                  return e.primaryButtonProps.text;
                }
              });
            }
          }), null), Fe(i, _e(Dt, {
            get when() {
              return e.secondaryButtonProps;
            },
            get children() {
              return _e(Od, {
                onClick: () => e.secondaryButtonProps.onClick(),
                get onContextMenu() {
                  return e.secondaryButtonProps?.onContextMenu;
                },
                class: "onboarding-v2-welcome-button",
                variant: "secondary",
                get children() {
                  return e.secondaryButtonProps.text;
                }
              });
            }
          }), null), Fe(i, _e(Dt, {
            get when() {
              return e.onSkip;
            },
            get children() {
              return _e(Od, {
                variant: "text",
                get onClick() {
                  return e.onSkip;
                },
                hintText: "Skip this step",
                get disabled() {
                  return t();
                },
                children: "Skip For Now"
              });
            }
          }), null), i;
        })(), _e(Dt, {
          get when() {
            return e.showLoginWarning;
          },
          get children() {
            return grw();
          }
        })];
      }
    });
  },
  vrw = e => {
    const t = xr(),
      n = t?.cursorAuthenticationService,
      i = t?.analyticsService;
    il(() => {
      const c = t?.cursorAuthenticationService.isAuthenticated() ?? !1;
      i?.trackEvent("onboarding.welcome.viewed", {
        is_authenticated: c,
        has_vscode: e.hasVscode ?? !0
      });
    });
    const r = () => {
        const c = t?.cursorAuthenticationService.isAuthenticated() ?? !1;
        i?.trackEvent("onboarding.welcome.login_clicked", {
          is_authenticated: c
        }), c ? e.onContinue() : n.login();
      },
      s = () => {
        const c = t?.cursorAuthenticationService.isAuthenticated() ?? !1;
        i?.trackEvent("onboarding.welcome.signup_clicked", {
          is_authenticated: c
        }), c ? e.onContinue() : n.signup();
      },
      o = c => async l => {
        l.preventDefault();
        const u = await n.loginLink(c);
        if (u) {
          const h = c === "signup" ? "sign up" : "sign in",
            p = c === "signup" ? "Sign up link copied to clipboard" : "Sign in link copied to clipboard",
            g = new dr(c === "signup" ? "copySignUpLink" : "copySignInLink", `Copy ${h} link`, void 0, !0, async () => {
              try {
                await t.clipboardService.writeText(u), t.notificationService.info(p);
              } catch (f) {
                console.error("Failed to copy to clipboard:", f), t.notificationService.error("Failed to copy link to clipboard");
              }
            });
          t.contextMenuService.showContextMenu({
            getAnchor: () => ({
              x: l.clientX,
              y: l.clientY
            }),
            getActions: () => [g]
          });
        }
      };
    return sn(() => {
      t?.cursorAuthenticationService.addLoginChangedListener(c => {
        c && (e.setIsLoggedIn(c), e.onContinue());
      });
    }), _e(frw, {
      disableTransition: !0,
      onContinue: () => {
        const c = t?.cursorAuthenticationService.isAuthenticated() ?? !1;
        i?.trackEvent("onboarding.welcome.continue_clicked", {
          is_authenticated: c
        }), e.onContinue();
      },
      showLoginWarning: !0,
      get primaryButtonProps() {
        return {
          onClick: r,
          text: "Log In",
          onContextMenu: o("login")
        };
      },
      get secondaryButtonProps() {
        return {
          onClick: s,
          text: "Sign Up",
          onContextMenu: o("signup")
        };
      }
    });
  };
I(), Si(), xo(), sd();
async function _rw(e) {
  Lv(e.storageService, "unifiedAppLayout", N3.Agent), await e.agentLayoutService.enableUnificationMode(), await e.agentLayoutService.setUnifiedSidebarLocation("right");
}