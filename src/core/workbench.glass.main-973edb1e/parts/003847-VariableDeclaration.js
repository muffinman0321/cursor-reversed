var ljx = Ct("<div>"),
  itr = t => (() => {
    var e = ljx();
    return je(e, () => t.children), Wn(n => {
      var i = `onboarding-v2-container ${t.class} ${t.disableTransition ? "" : " fade-in"}`,
        r = t.style;
      return i !== n.e && Lr(e, n.e = i), n.t = Ka(e, r, n.t), n;
    }, {
      e: void 0,
      t: void 0
    }), e;
  })(),
  cjx = Ct("<b>Your team admin is in control. "),
  ujx = Ct("<strong>"),
  Ery = Ct("<b>Data sharing is off the first day."),
  djx = Ct(`<label for=understand-checkbox class="text-[13px] text-foreground">I'm fine with Cursor learning from my code or I'll turn it off in Settings`),
  hjx = Ct('<div class="flex flex-col gap-2 flex-1 items-start max-w-[580px] mx-auto"><div class="bg-[var(--cursor-bg-secondary)] rounded-md p-4"><div class="text-[13px] leading-[1.7] text-foreground opacity-70"></div><ul class="list-outside pl-5 flex flex-col gap-4 mt-2"><li class="text-[13px] leading-[1.7] text-foreground opacity-70"></li><li class="text-[13px] leading-[1.7] text-foreground opacity-70"></li></ul><div class="text-[13px] leading-[1.7] text-foreground opacity-60 mt-4">More on <a href=https://www.cursor.com/privacy target=_blank rel="noopener noreferrer"class="text-[var(--vscode-textLink-foreground)] underline hover:opacity-80">Privacy Policy</a> and <a href=https://www.cursor.com/security target=_blank rel="noopener noreferrer"class="text-[var(--vscode-textLink-foreground)] underline hover:opacity-80">Security</a></div></div><div class="flex items-center gap-2 mt-4 relative"><input type=checkbox id=understand-checkbox class="rounded-xs border-[var(--vscode-checkbox-border)]">'),
  pjx = Ct("<div class=onboarding-v2-footer>"),
  mjx = Ct("<b>You're in control. "),
  fjx = Ct('<label for=understand-checkbox class="text-[13px] text-foreground">I understand that my team admin controls data collection settings'),
  Iry = t => {
    const e = as(),
      n = e?.analyticsService;
    tu(() => {
      const u = e?.cursorAuthenticationService?.isAuthenticated() ?? !1;
      n?.trackEvent("onboarding.data_sharing.viewed", {
        is_authenticated: u,
        has_vscode: t.hasVscode ?? !0,
        variant: "new"
      });
    });
    const [i, r] = Yt(!1),
      s = u => {
        r(u), u && n?.trackEvent("onboarding.data_sharing.choice_made", {
          choice: "accept",
          variant: "new"
        });
      },
      o = vt(() => e.cursorAuthenticationService.reactiveMembershipType() === Ur.ENTERPRISE),
      a = vt(() => e.cursorAuthenticationService.reactivePrivacyMode() === !1),
      l = vt(() => !e.cursorAuthenticationService.isAuthenticated() || e.cursorAuthenticationService.partnerDataShare()),
      c = () => {
        if (!i()) throw new Error("Must click checkbox to continue");
        n?.trackEvent("onboarding.data_sharing.continue_clicked", {
          variant: "new"
        }), e.cursorAuthenticationService.submitNewOnboarding(), i() && (async () => {
          await (await e.aiService.aiClient()).acknowledgeGracePeriodDisclaimer({});
        })().catch(() => {
          setTimeout(() => {
            (async () => {
              await (await e.aiService.aiClient()).acknowledgeGracePeriodDisclaimer({});
            })().catch(() => {
              setTimeout(() => {
                (async () => {
                  await (await e.aiService.aiClient()).acknowledgeGracePeriodDisclaimer({});
                })().catch(() => {});
              }, 300 * 1e3);
            });
          }, 300 * 1e3);
        }), e.telemetryService.publicLogCapture("onboarding.card.privacy_new.accepted"), t.onContinue();
      };
    return Ie(itr, {
      get children() {
        return [Ie(ntr, {
          title: "Data Sharing",
          subtitle: "Help improve Cursor for everyone",
          alignment: "center"
        }), (() => {
          var u = hjx(),
            d = u.firstChild,
            h = d.firstChild,
            p = h.nextSibling,
            f = p.firstChild,
            g = f.nextSibling,
            _ = p.nextSibling,
            b = _.firstChild,
            y = b.nextSibling,
            S = y.nextSibling,
            k = S.nextSibling,
            w = d.nextSibling,
            T = w.firstChild;
          return je(h, Ie(Bt, {
            get when() {
              return o();
            },
            get fallback() {
              return "By default, Cursor learns from code to help you get the best experience possible.";
            },
            children: "When data sharing is enabled, Cursor learns from code to help your team get the best experience possible."
          })), je(f, Ie(Bt, {
            get when() {
              return o();
            },
            get fallback() {
              return [mjx(), "Turn off anytime in Settings \u2192 Privacy."];
            },
            get children() {
              return [cjx(), "Data sharing is", (() => {
                var I = ujx();
                return je(I, () => a() ? " enabled " : " disabled "), I;
              })(), "for your team. You are on a Business plan, so your team admin can turn off or on data collection for your device."];
            }
          })), je(g, Ie(Bt, {
            get when() {
              return o();
            },
            get fallback() {
              return [Ery(), " After one day of use, Cursor stores and learns from your prompts, codebase, edit history, and other usage data to improve the product.", Ie(Bt, {
                get when() {
                  return l();
                },
                get children() {
                  return [" ", "Prompts and limited telemetry may also be shared with model providers when you explicitly select their models."];
                }
              })];
            },
            get children() {
              return [Ery(), " If your team admin has enabled data sharing, after one day of use, Cursor stores and learns from your prompts, codebase, edit history, and other usage data to improve the product.", Ie(Bt, {
                get when() {
                  return l();
                },
                get children() {
                  return [" ", "Prompts and limited telemetry may also be shared with model providers when you explicitly select their models."];
                }
              })];
            }
          })), y.addEventListener("click", () => {
            n?.trackEvent("onboarding.data_sharing.privacy_policy_clicked", {
              variant: "new"
            });
          }), k.addEventListener("click", () => {
            n?.trackEvent("onboarding.data_sharing.security_clicked", {
              variant: "new"
            });
          }), T.addEventListener("change", I => s(I.target.checked)), je(w, Ie(Bt, {
            get when() {
              return !o();
            },
            get fallback() {
              return fjx();
            },
            get children() {
              return djx();
            }
          }), null), Wn(() => T.checked = i()), u;
        })(), (() => {
          var u = pjx();
          return je(u, Ie(dl, {
            class: "onboarding-v2-welcome-button",
            onClick: c,
            get disabled() {
              return !i();
            },
            children: "Continue"
          })), u;
        })()];
      }
    });
  };
E(), ut(), ut(), ut(), ut(), ut(), _i(), Hm(), Vo(), W1();
var gjx = Ct('<div><div class="flex flex-col gap-2 px-2"><div class="text-[14px] leading-[150%] text-[var(--vscode-breadcrumb-activeSelectionForeground)] font-[590] opacity-[0.8]"></div><div class="px-[9px] text-foreground text-[12px] leading-[150%]"><span class="opacity-[0.7] italic"></span></div><div class="px-[9px] text-foreground text-[12px] leading-[150%] text-left"><span class=opacity-[0.7]>'),
  vjx = Ct('<div class="flex gap-5 flex-1 items-center">'),
  _jx = Ct("<div class=onboarding-v2-footer><div class=onboarding-v2-caption-container><div class=onboarding-v2-caption-gradient></div><div class=onboarding-v2-caption>You can modify these settings at any time"),
  xry = t => {
    const [e, n] = Yt(!1);
    return (() => {
      var i = gjx(),
        r = i.firstChild,
        s = r.firstChild,
        o = s.nextSibling,
        a = o.firstChild,
        l = o.nextSibling,
        c = l.firstChild;
      return i.addEventListener("mouseleave", () => n(!1)), i.addEventListener("mouseenter", () => n(!0)), i.addEventListener("click", () => t.onClick?.()), i.style.setProperty("display", "flex"), i.style.setProperty("width", "300px"), i.style.setProperty("padding", "8px 3px"), i.style.setProperty("padding-bottom", "19px"), i.style.setProperty("padding-top", "13.5px"), i.style.setProperty("justify-content", "space-between"), i.style.setProperty("align-items", "center"), i.style.setProperty("text-align", "center"), i.style.setProperty("transition", "outline 0.1s ease, box-shadow 0.1s ease, background 0.1s ease"), i.style.setProperty("box-sizing", "border-box"), je(s, () => t.title), je(a, () => t.subtitle), l.style.setProperty("padding-top", "7px"), je(c, () => t.description), Wn(u => {
        var d = `flex border border-menu-border rounded-md flex-col gap-1 w-[24vw] cursor-pointer ${t.class}`,
          h = e() ? "color-mix(in srgb, var(--vscode-button-secondaryBackground) 40%, transparent)" : "color-mix(in srgb, var(--vscode-button-secondaryBackground) 30%, transparent)",
          p = t.isSelected ? "3px solid var(--vscode-button-background)" : "none",
          f = e() ? "0px 8px 24px 0px rgba(0, 0, 0, 0.3)" + (t.isSelected ? " 0px 0px 0px 5px var(--vscode-terminal-ansiBlack) inset" : "") : "0px 8px 21.4px 0px rgba(0, 0, 0, 0.25)" + (t.isSelected ? " 0px 0px 0px 5px var(--vscode-terminal-ansiBlack) inset" : "");
        return d !== u.e && Lr(i, u.e = d), h !== u.t && ((u.t = h) != null ? i.style.setProperty("background", h) : i.style.removeProperty("background")), p !== u.a && ((u.a = p) != null ? i.style.setProperty("outline", p) : i.style.removeProperty("outline")), f !== u.o && ((u.o = f) != null ? i.style.setProperty("box-shadow", f) : i.style.removeProperty("box-shadow")), u;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0
      }), i;
    })();
  },
  bjx = t => {
    const e = as(),
      n = e?.analyticsService;
    tu(() => {
      const u = e?.cursorAuthenticationService.isAuthenticated() ?? !1;
      n?.trackEvent("onboarding.data_sharing.viewed", {
        is_authenticated: u,
        has_vscode: t.hasVscode ?? !0,
        variant: "new2"
      });
    });
    const i = vt(() => e.cursorAuthenticationService.reactiveMembershipType() === Ur.ENTERPRISE),
      [r, s] = Yt(void 0),
      o = u => {
        s(u), n?.trackEvent("onboarding.data_sharing.choice_made", {
          choice: u ? "decline" : "accept",
          variant: "new2"
        });
      },
      a = vt(() => !e.cursorAuthenticationService.isAuthenticated() || e.cursorAuthenticationService.partnerDataShare()),
      l = vt(() => {
        const u = "After one day of use, Cursor stores and learns from your prompts, codebase, edit history, and other usage data to improve the product.";
        return a() ? u + " Prompts and limited telemetry may also be shared with model providers when you explicitly select their models." : u;
      }),
      c = () => {
        n?.trackEvent("onboarding.data_sharing.continue_clicked", {
          variant: "new2"
        }), r() !== void 0 && (r() === !0 ? (e.reactiveStorageService.setApplicationUserPersistentStorage("noStorageMode", !0), e.reactiveStorageService.setApplicationUserPersistentStorage("selectedPrivacyForOnboarding", !0)) : e.reactiveStorageService.setApplicationUserPersistentStorage("selectedPrivacyForOnboarding", !1), e.cursorAuthenticationService.submitNewOnboarding(), e.telemetryService.publicLogCapture("onboarding.card.privacy_new.accepted"), t.onContinue());
      };
    return Ie(Bt, {
      get when() {
        return !i();
      },
      get fallback() {
        return Ie(Iry, t);
      },
      get children() {
        return Ie(itr, {
          get children() {
            return [Ie(ntr, {
              title: "Data Sharing",
              subtitle: "You\u2019re in control of how your data is used",
              alignment: "center"
            }), (() => {
              var u = vjx();
              return Xio != null ? u.style.setProperty("min-height", Xio) : u.style.removeProperty("min-height"), je(u, Ie(xry, {
                title: "Help Improve Cursor",
                subtitle: "I am fine with Cursor learning from my code!",
                get description() {
                  return l();
                },
                get isSelected() {
                  return r() === !1;
                },
                onClick: () => o(!1),
                class: ""
              }), null), je(u, Ie(xry, {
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
              var u = _jx(),
                d = u.firstChild;
              return je(u, Ie(dl, {
                class: "onboarding-v2-welcome-button",
                onClick: c,
                get disabled() {
                  return r() === void 0;
                },
                get children() {
                  return t.isLastScreen ? "Finish" : "Continue";
                }
              }), d), je(u, Ie(dl, {
                onClick: () => {
                  n?.trackEvent("onboarding.data_sharing.privacy_policy_clicked", {
                    variant: "new2"
                  }), e.openerService.open("https://cursor.com/privacy", {
                    openExternal: !0
                  });
                },
                variant: "text",
                children: "Learn More"
              }), d), u;
            })()];
          }
        });
      }
    });
  };
E(), ut(), ut(), ut(), ut(), ut(), _i(), Hm(), Vo(), W1();
var yjx = Ct('<div class="text-terminal-ansi-cyan pt-2">Recommended'),
  Sjx = Ct('<div><div class="flex flex-col gap-2 px-2"><div class="text-[13px] leading-[150%] text-[var(--vscode-breadcrumb-activeSelectionForeground)] font-[590] opacity-[0.8]"></div><div class="px-[14px] text-foreground text-[12px] leading-[150%]"><span class=opacity-[0.7]>'),
  kjx = Ct('<div class="flex gap-5 flex-1 items-center">'),
  wjx = Ct("<div class=onboarding-v2-footer>"),
  Ary = t => {
    const [e, n] = Yt(!1);
    return (() => {
      var i = Sjx(),
        r = i.firstChild,
        s = r.firstChild,
        o = s.nextSibling,
        a = o.firstChild;
      return i.addEventListener("mouseleave", () => n(!1)), i.addEventListener("mouseenter", () => n(!0)), i.addEventListener("click", () => t.onClick?.()), i.style.setProperty("display", "flex"), i.style.setProperty("width", "200px"), i.style.setProperty("height", "180px"), i.style.setProperty("padding", "12.5px 3px"), i.style.setProperty("padding-top", "13.5px"), i.style.setProperty("justify-content", "space-between"), i.style.setProperty("align-items", "center"), i.style.setProperty("text-align", "center"), i.style.setProperty("transition", "outline 0.1s ease, box-shadow 0.1s ease, background 0.1s ease"), i.style.setProperty("box-sizing", "border-box"), je(s, () => t.title), je(a, () => t.description), je(o, Ie(Bt, {
        get when() {
          return t.showRecommended;
        },
        get children() {
          return yjx();
        }
      }), null), Wn(l => {
        var c = `flex border border-menu-border rounded-md flex-col gap-1 w-[24vw] cursor-pointer ${t.class}`,
          u = e() ? "color-mix(in srgb, var(--vscode-button-secondaryBackground) 40%, transparent)" : "color-mix(in srgb, var(--vscode-button-secondaryBackground) 30%, transparent)",
          d = t.isSelected ? "3px solid var(--vscode-button-background)" : "none",
          h = e() ? "0px 8px 24px 0px rgba(0, 0, 0, 0.3)" + (t.isSelected ? " 0px 0px 0px 5px var(--vscode-terminal-ansiBlack) inset" : "") : "0px 8px 21.4px 0px rgba(0, 0, 0, 0.25)" + (t.isSelected ? " 0px 0px 0px 5px var(--vscode-terminal-ansiBlack) inset" : "");
        return c !== l.e && Lr(i, l.e = c), u !== l.t && ((l.t = u) != null ? i.style.setProperty("background", u) : i.style.removeProperty("background")), d !== l.a && ((l.a = d) != null ? i.style.setProperty("outline", d) : i.style.removeProperty("outline")), h !== l.o && ((l.o = h) != null ? i.style.setProperty("box-shadow", h) : i.style.removeProperty("box-shadow")), l;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0
      }), i;
    })();
  },
  Cjx = t => {
    const e = as(),
      n = e?.analyticsService;
    tu(() => {
      const c = e?.cursorAuthenticationService.isAuthenticated() ?? !1;
      n?.trackEvent("onboarding.data_sharing.viewed", {
        is_authenticated: c,
        has_vscode: t.hasVscode ?? !0,
        variant: "legacy"
      });
    });
    const i = vt(() => e.reactiveStorageService.applicationUserPersistentStorage.noStorageMode),
      r = vt(() => e.cursorAuthenticationService.reactiveMembershipType() === Ur.ENTERPRISE),
      s = c => {
        n?.trackEvent("onboarding.data_sharing.choice_made", {
          choice: c ? "decline" : "accept",
          variant: "legacy"
        }), e.reactiveStorageService.setApplicationUserPersistentStorage("noStorageMode", c);
      },
      o = vt(() => !e.cursorAuthenticationService.isAuthenticated() || e.cursorAuthenticationService.partnerDataShare()),
      a = vt(() => {
        const c = "To make Cursor better, this option lets us collect usage data. This includes questions in chat, code snippets, edits, and editor actions.";
        return o() ? c + " Prompts and limited telemetry may also be shared with model providers when you explicitly select their models." : c;
      }),
      l = () => {
        n?.trackEvent("onboarding.data_sharing.continue_clicked", {
          variant: "legacy"
        });
        try {
          e.reactiveStorageService.applicationUserPersistentStorage.noStorageMode === void 0 && s(!1), i() ? (e.telemetryService.publicLogCapture("onboarding.card.privacy.enabled"), e.metricsService.increment({
            stat: "onboarding.card.privacy.enabled"
          }), e.reactiveStorageService.setApplicationUserPersistentStorage("selectedPrivacyForOnboarding", !0)) : (e.telemetryService.publicLogCapture("onboarding.card.privacy.disabled"), e.metricsService.increment({
            stat: "onboarding.card.privacy.disabled"
          }), e.reactiveStorageService.setApplicationUserPersistentStorage("selectedPrivacyForOnboarding", !1));
        } catch (c) {
          console.error(c);
        }
        t.onContinue();
      };
    return Ie(itr, {
      get children() {
        return [Ie(ntr, {
          title: "Data Sharing",
          get subtitle() {
            return r() ? "Your team settings determine data sharing with Cursor" : "Choose how you\u2019d like to share data with Cursor";
          },
          alignment: "center"
        }), (() => {
          var c = kjx();
          return Xio != null ? c.style.setProperty("min-height", Xio) : c.style.removeProperty("min-height"), je(c, Ie(Ary, {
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
          }), null), je(c, Ie(Ary, {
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
          }), null), c;
        })(), (() => {
          var c = wjx();
          return je(c, Ie(dl, {
            class: "onboarding-v2-welcome-button",
            onClick: l,
            get children() {
              return t.isLastScreen ? "Finish" : "Continue";
            }
          }), null), je(c, Ie(dl, {
            variant: "text",
            onClick: () => {
              n?.trackEvent("onboarding.data_sharing.privacy_policy_clicked", {
                variant: "legacy"
              }), e.openerService.open("https://cursor.com/privacy", {
                openExternal: !0
              });
            },
            children: "Learn More"
          }), null), c;
        })()];
      }
    });
  };
E(), ut(), ut(), ut(), ut(), ut(), _a(), _i(), Gd(), Mu(), qu(), ta(), fT(), RJ(), Vo(), W1(), E(), ut(), ut(), ut(), ut();
var Tjx = Ct("<span>"),
  Ejx = t => (() => {
    var e = Tjx();
    return e.addEventListener("click", () => t.onClick()), je(e, () => t.children), Wn(() => Lr(e, `text-nowrap whitespace-nowrap text-[var(--vscode-foreground)] text-[12px] font-[400] leading-[150%] opacity-[0.34] ${t.class}
				${t.disabled ? "" : "hover:opacity-[0.8] cursor-pointer"}
				`)), e;
  })(),
  Ijx = Ct("<div class=onboarding-v2-marketplace-grid>"),
  xjx = Ct('<span class="text-xs text-description-foreground/50 mt-4">You can always add these plugins and dozens more from the <span class="text-inherit hover:text-description-foreground/80 hover:cursor-pointer">Cursor Marketplace'),
  Ajx = Ct("<div class=onboarding-v2-footer>"),
  Rjx = Ct('<div class=onboarding-v2-marketplace-grid><div class="flex items-center justify-center py-8"><div class="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-editor-foreground">'),
  Pjx = Ct("<div class=onboarding-v2-marketplace-card><div class=onboarding-v2-marketplace-card-icon></div><div class=onboarding-v2-marketplace-card-info><span class=onboarding-v2-marketplace-card-name></span><span class=onboarding-v2-marketplace-card-desc>"),
  Mjx = Ct("<img class=onboarding-v2-marketplace-card-logo>"),
  Djx = Ct("<div class=onboarding-v2-marketplace-card-logo-placeholder>"),
  Njx = ["datadog", "notion-workspace", "figma"],
  Ljx = t => {
    const e = as(),
      n = e.analyticsService,
      [i, r] = Yt([]),
      [s, o] = Yt(new Set()),
      [a, l] = Yt(!0),
      [c, u] = Yt(0);
    tu(() => {
      n.trackEvent("onboarding.marketplace.viewed"), d();
    });
    const d = async () => {
        try {
          const _ = await e.cursorAuthenticationService.dashboardClient(),
            b = {
              headers: bh(xi())
            },
            [y, S] = await Promise.all([_.listMarketplacePlugins(new VCt({}), b), _.listUserPluginInstalls(new CJr({}), b)]),
            k = e.serverConfigService.cachedServerConfig.onboardingConfig?.marketplacePluginNames,
            w = k?.length ? k : Njx,
            T = new Set(w),
            I = y.plugins.filter(P => T.has(P.name)).sort((P, M) => P.displayName.localeCompare(M.displayName));
          r(I);
          const A = new Set(S.installs.map(P => P.pluginId));
          o(A), a() && (u(A.size), l(!1));
        } catch (_) {
          if ((_ instanceof Ts ? vL(_) : void 0)?.error === ko.ACCOUNT_CLOSED) {
            t.onContinue();
            return;
          }
          n.trackEvent("onboarding.marketplace.fetch_failed", {
            error: String(_)
          }), l(!1);
        }
      },
      h = () => {
        document.visibilityState === "visible" && d();
      };
    document.addEventListener("visibilitychange", h), Zn(() => {
      document.removeEventListener("visibilitychange", h);
    });
    const p = _ => {
        s().has(_.id) || (o(b => {
          const y = new Set(b);
          return y.add(_.id), y;
        }), n.trackEvent("onboarding.marketplace.plugin_added", {
          plugin_name: _.name
        }), (async () => {
          try {
            const b = await e.cursorAuthenticationService.dashboardClient(),
              y = {
                headers: bh(xi())
              };
            await b.installUserPlugin(new Uot({
              pluginId: _.id
            }), y);
          } catch (b) {
            o(y => {
              const S = new Set(y);
              return S.delete(_.id), S;
            }), n.trackEvent("onboarding.marketplace.install_failed", {
              error: String(b),
              plugin_name: _.name
            });
          }
        })());
      },
      f = () => {
        n.trackEvent("onboarding.marketplace.continue_clicked", {
          pre_installed_count: c(),
          installed_count: s().size
        }), t.onContinue();
      },
      g = () => {
        n.trackEvent("onboarding.marketplace.skip_clicked", {
          pre_installed_count: c(),
          installed_count: s().size
        }), t.onContinue();
      };
    return Ie(itr, {
      get children() {
        return [Ie(ntr, {
          title: "Plugins give your agents important context",
          alignment: "center"
        }), Ie(Bt, {
          get when() {
            return !a();
          },
          get fallback() {
            return Rjx();
          },
          get children() {
            var _ = Ijx();
            return je(_, Ie(Nu, {
              get each() {
                return i();
              },
              children: b => {
                const y = () => s().has(b.id),
                  S = Dmn([b]);
                return (() => {
                  var k = Pjx(),
                    w = k.firstChild,
                    T = w.nextSibling,
                    I = T.firstChild,
                    A = I.nextSibling;
                  return je(w, S ? (() => {
                    var P = Mjx();
                    return So(P, "src", S), Wn(() => So(P, "alt", b.displayName || b.name)), P;
                  })() : (() => {
                    var P = Djx();
                    return je(P, () => b.displayName.charAt(0)), P;
                  })()), je(I, () => b.displayName), je(A, () => b.description), je(k, Ie(dl, {
                    class: "onboarding-v2-marketplace-card-button",
                    get variant() {
                      return y() ? "secondary" : "outline";
                    },
                    onClick: () => p(b),
                    get disabled() {
                      return y();
                    },
                    get children() {
                      return y() ? "Added" : "Add";
                    }
                  }), null), k;
                })();
              }
            })), _;
          }
        }), (() => {
          var _ = Ajx();
          return je(_, Ie(dl, {
            class: "onboarding-v2-welcome-button",
            onClick: f,
            get children() {
              return t.isLastScreen ? "Start Building" : "Continue";
            }
          }), null), je(_, Ie(Ejx, {
            onClick: g,
            children: "Skip"
          }), null), je(_, Ie(Bt, {
            get when() {
              return t.showLink;
            },
            get children() {
              var b = xjx(),
                y = b.firstChild,
                S = y.nextSibling;
              return S.addEventListener("click", () => {
                n.trackEvent("onboarding.marketplace.marketplace_link_clicked"), e.openerService.open("https://www.cursor.com/marketplace", {
                  openExternal: !0
                });
              }), S.style.setProperty("text-decoration", "underline"), b;
            }
          }), null), _;
        })()];
      }
    });
  };
E(), ut(), _i(), gu(), Vo(), E(), ut(), ut(), ut(), _i(), W1(), E(), ut(), ut(), ut(), ut();
var Ojx = Ct('<svg viewBox="0 0 466.73 532.09"xmlns=http://www.w3.org/2000/svg role=img aria-label="Cursor logo"><path d=M457.43,125.94L244.42,2.96c-6.84-3.95-15.28-3.95-22.12,0L9.3,125.94c-5.75,3.32-9.3,9.46-9.3,16.11v247.99c0,6.65,3.55,12.79,9.3,16.11l213.01,122.98c6.84,3.95,15.28,3.95,22.12,0l213.01-122.98c5.75-3.32,9.3-9.46,9.3-16.11v-247.99c0-6.65-3.55-12.79-9.3-16.11h-.01ZM444.05,151.99l-205.63,356.16c-1.39,2.4-5.06,1.42-5.06-1.36v-233.21c0-4.66-2.49-8.97-6.53-11.31L24.87,145.67c-2.4-1.39-1.42-5.06,1.36-5.06h411.26c5.84,0,9.49,6.33,6.57,11.39h-.01Z>'),
  Fjx = t => (() => {
    var e = Ojx(),
      n = e.firstChild;
    return Wn(i => {
      var r = t.class,
        s = {
          height: `${t.size}px`,
          ...t.style
        },
        o = t.fill;
      return r !== i.e && So(e, "class", i.e = r), i.t = Ka(e, s, i.t), o !== i.a && So(n, "fill", i.a = o), i;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), e;
  })(),
  Bjx = Ct("<div class=onboarding-v2-footer>"),
  Ujx = Ct("<div class=onboarding-v2-caption-container><div class=onboarding-v2-caption-gradient></div><div class=onboarding-v2-caption>Cursor\u2019s AI features require you to be logged in"),
  jjx = t => {
    const [e, n] = Yt(!1);
    return Ie(itr, {
      get disableTransition() {
        return t.disableTransition;
      },
      class: "no-min-height",
      get children() {
        return [Ie(ntr, {
          title: "Cursor",
          subtitle: "The best way to code with AI",
          get decoration() {
            return Ie(Fjx, {
              fill: "var(--cursor-text-primary)",
              size: 28
            });
          }
        }), (() => {
          var i = Bjx();
          return je(i, Ie(Bt, {
            get when() {
              return t.primaryButtonProps;
            },
            get children() {
              return Ie(dl, {
                get disabled() {
                  return e();
                },
                onClick: () => {
                  (async () => {
                    n(!0), await t.primaryButtonProps.onClick(), n(!1);
                  })();
                },
                get onContextMenu() {
                  return t.primaryButtonProps?.onContextMenu;
                },
                class: "onboarding-v2-welcome-button",
                get children() {
                  return t.primaryButtonProps.text;
                }
              });
            }
          }), null), je(i, Ie(Bt, {
            get when() {
              return t.secondaryButtonProps;
            },
            get children() {
              return Ie(dl, {
                onClick: () => t.secondaryButtonProps.onClick(),
                get onContextMenu() {
                  return t.secondaryButtonProps?.onContextMenu;
                },
                class: "onboarding-v2-welcome-button",
                variant: "secondary",
                get children() {
                  return t.secondaryButtonProps.text;
                }
              });
            }
          }), null), je(i, Ie(Bt, {
            get when() {
              return t.onSkip;
            },
            get children() {
              return Ie(dl, {
                variant: "text",
                get onClick() {
                  return t.onSkip;
                },
                hintText: "Skip this step",
                get disabled() {
                  return e();
                },
                children: "Skip For Now"
              });
            }
          }), null), i;
        })(), Ie(Bt, {
          get when() {
            return t.showLoginWarning;
          },
          get children() {
            return Ujx();
          }
        })];
      }
    });
  },
  $jx = t => {
    const e = as(),
      n = e?.cursorAuthenticationService,
      i = e?.analyticsService;
    tu(() => {
      const l = e?.cursorAuthenticationService.isAuthenticated() ?? !1;
      i?.trackEvent("onboarding.welcome.viewed", {
        is_authenticated: l,
        has_vscode: t.hasVscode ?? !0
      });
    });
    const r = () => {
        const l = e?.cursorAuthenticationService.isAuthenticated() ?? !1;
        i?.trackEvent("onboarding.welcome.login_clicked", {
          is_authenticated: l
        }), l ? t.onContinue() : n.login();
      },
      s = () => {
        const l = e?.cursorAuthenticationService.isAuthenticated() ?? !1;
        i?.trackEvent("onboarding.welcome.signup_clicked", {
          is_authenticated: l
        }), l ? t.onContinue() : n.signup();
      },
      o = l => async c => {
        c.preventDefault();
        const u = await n.loginLink(l);
        if (u) {
          const d = l === "signup" ? "sign up" : "sign in",
            h = l === "signup" ? "Sign up link copied to clipboard" : "Sign in link copied to clipboard",
            p = new rl(l === "signup" ? "copySignUpLink" : "copySignInLink", `Copy ${d} link`, void 0, !0, async () => {
              try {
                await e.clipboardService.writeText(u), e.notificationService.info(h);
              } catch (f) {
                console.error("Failed to copy to clipboard:", f), e.notificationService.error("Failed to copy link to clipboard");
              }
            });
          e.contextMenuService.showContextMenu({
            getAnchor: () => ({
              x: c.clientX,
              y: c.clientY
            }),
            getActions: () => [p]
          });
        }
      };
    return jn(() => {
      e?.cursorAuthenticationService.addLoginChangedListener(l => {
        l && (t.setIsLoggedIn(l), t.onContinue());
      });
    }), Ie(jjx, {
      disableTransition: !0,
      onContinue: () => {
        const l = e?.cursorAuthenticationService.isAuthenticated() ?? !1;
        i?.trackEvent("onboarding.welcome.continue_clicked", {
          is_authenticated: l
        }), t.onContinue();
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
E(), vs(), ba(), wu();
async function Hjx(t) {
  gg(t.storageService, "unifiedAppLayout", Mj.Agent), await t.agentLayoutService.enableUnificationMode(), await t.agentLayoutService.setUnifiedSidebarLocation("right");
}