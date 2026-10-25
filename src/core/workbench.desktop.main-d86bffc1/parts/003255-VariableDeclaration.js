var mlw = Et("<div><span>"),
  mDr = Et("<div>"),
  glw = Et("<div><div><h2>Configure local agent</h2><p></p></div><div><label>Base URL</label><label>API Key</label></div><div>"),
  flw = Et("<a>"),
  sVm = To(zsr),
  oVm = To(""),
  aVm = To(void 0),
  cVm = To(!1),
  lVm = To(!1),
  uVm = To("Import data from existing Cursor installation"),
  dVm = To(void 0),
  hVm = To(!1),
  pVm = To(void 0),
  mVm = To(void 0),
  vlw = () => {
    const e = xr(),
      t = Bk(e.uiOverlayService.localAgentConfigurationModal),
      n = Ug(),
      i = $a(n, sVm),
      r = $a(n, oVm),
      s = $a(n, aVm),
      o = $a(n, cVm),
      a = $a(n, lVm),
      c = $a(n, uVm),
      l = $a(n, dVm),
      u = $a(n, hVm),
      h = $a(n, pVm),
      p = $a(n, mVm),
      g = B => n.set(sVm, B),
      f = B => n.set(oVm, B),
      v = B => n.set(aVm, B),
      b = B => n.set(cVm, B),
      y = B => n.set(lVm, B),
      w = B => n.set(uVm, B),
      E = B => n.set(dVm, B),
      x = B => n.set(hVm, B),
      A = B => n.set(pVm, B),
      M = B => n.set(mVm, B);
    let D = !1,
      L = !1;
    const O = () => tYt(e.cursorAuthenticationService.getTeamId())?.extraText,
      F = () => {
        u() || e.uiOverlayService.closeLocalAgentConfigurationModal();
      };
    sn(() => {
      if (!t()) return;
      const B = yr(() => {
        const j = e.reactiveStorageService.applicationUserPersistentStorage,
          q = e.cursorAuthenticationService.openAIKey(),
          z = A$h({
            openAIBaseUrl: j.openAIBaseUrl,
            openAIKey: q,
            teamId: e.cursorAuthenticationService.getTeamId()
          });
        return {
          storage: j,
          openAIKey: q,
          seed: z,
          importCheckboxInputs: {
            hasCompletedImport: e.storageService.getBoolean(sph, -1, !1),
            gatewayWasConfigured: !!j.openAIBaseUrl?.trim() && !!q?.trim()
          }
        };
      });
      g(B.seed.baseUrl), f(B.seed.apiKey), D = !1, L = !1, v(void 0), y(!1), E(void 0), A(void 0), M(void 0);
      let G = !1;
      b(!1), Promise.all([e.shellEnvironmentService.getShellEnv(), e.localModeDataImportService.getAvailability()]).then(([j, q]) => {
        if (G) return;
        const z = A$h({
          openAIBaseUrl: B.storage.openAIBaseUrl,
          openAIKey: B.openAIKey,
          localAgentBaseUrl: j.CURSOR_LOCAL_AGENT_BASE_URL,
          localAgentApiKey: j.CURSOR_LOCAL_AGENT_API_KEY,
          teamId: e.cursorAuthenticationService.getTeamId()
        });
        g(R$h({
          wasEdited: D,
          currentValue: i(),
          resolvedValue: z.baseUrl
        })), f(R$h({
          wasEdited: L,
          currentValue: r(),
          resolvedValue: z.apiKey
        }));
        const Y = Z => {
          const X = o3_({
            ...B.importCheckboxInputs,
            replacedChatCount: Z
          });
          y(X.checkedByDefault), w(X.label), E(X.warning), b(!0);
        };
        switch (q.kind) {
          case "available":
            Y(q.replacedChatCount);
            return;
          case "unavailable":
            y(!1);
            return;
          case "error":
            Y(q.replacedChatCount), v(q.message);
            return;
          default:
            return q;
        }
      }), Rn(() => {
        G = !0;
      });
    });
    const H = async () => {
      x(!0), v(void 0), A(a() ? "Saving gateway settings\u2026" : void 0);
      try {
        if (!o() || !a()) {
          const G = await c3_({
            auth: e.cursorAuthenticationService,
            storage: e.reactiveStorageService,
            aiSettingsService: e.aiSettingsService,
            aiService: e.aiService
          }, {
            apiKey: r(),
            baseUrl: i()
          });
          if (G !== void 0) {
            v(G);
            return;
          }
          s3_({
            teamId: e.cursorAuthenticationService.getTeamId(),
            storageService: e.storageService,
            setAutoRun: e.composerModesService.setComposerAutoRun.bind(e.composerModesService),
            setFullAutoRun: e.composerModesService.setComposerFullAutoRun.bind(e.composerModesService),
            setSmartModeAutoRun: e.composerModesService.setComposerSmartModeAutoRun.bind(e.composerModesService)
          }), F();
          return;
        }
        let B = p();
        if (B === void 0) {
          const G = await l3_({
            auth: e.cursorAuthenticationService,
            reactiveStorage: e.reactiveStorageService,
            storage: e.storageService
          }, {
            apiKey: r(),
            baseUrl: i()
          });
          if (G !== void 0) {
            A(void 0), v(G);
            return;
          }
          A("Importing data\u2026");
          const j = await e.localModeDataImportService.stageImport({
            baseUrl: i(),
            apiKey: r(),
            defaultAgentRunMode: tYt(e.cursorAuthenticationService.getTeamId())?.defaultAgentRunMode
          });
          switch (j.kind) {
            case "staged":
              B = j.relaunchToken, M(B);
              break;
            case "source-running":
              A(void 0), v("Quit existing Cursor, then select Save again.");
              return;
            case "source-missing":
              A(void 0), b(!1), y(!1), v("No Cursor user data was found to import.");
              return;
            case "error":
              A(void 0), v(j.message);
              return;
            default:
              return j;
          }
        }
        A("Restarting Cursor\u2026"), await e.localModeDataImportService.relaunchPreparedImport(B), A(void 0), v("Restart was canceled. Select Save to try again.");
        return;
      } catch (B) {
        A(void 0), v(B instanceof Error ? B.message : String(B));
      } finally {
        x(!1);
      }
    };
    return _e(Dt, {
      get when() {
        return Wr(() => !!Dc.localMode)() && t();
      },
      get children() {
        return _e(VIe, {
          closeModal: F,
          disableClickOff: !0,
          extras: {
            style: {
              width: "480px",
              padding: "24px"
            }
          },
          get children() {
            var B = glw(),
              G = B.firstChild,
              j = G.firstChild,
              q = j.nextSibling,
              z = G.nextSibling,
              Y = z.firstChild,
              Z = Y.firstChild,
              X = Y.nextSibling,
              K = X.firstChild,
              Q = z.nextSibling;
            return B.style.setProperty("display", "flex"), B.style.setProperty("flex-direction", "column"), B.style.setProperty("gap", "16px"), G.style.setProperty("display", "flex"), G.style.setProperty("flex-direction", "column"), G.style.setProperty("gap", "6px"), j.style.setProperty("margin", "0"), j.style.setProperty("font-size", "16px"), j.style.setProperty("font-weight", "600"), q.style.setProperty("margin", "0"), q.style.setProperty("font-size", "12px"), q.style.setProperty("opacity", "0.8"), q.style.setProperty("line-height", "1.5"), Fe(q, M2o), z.style.setProperty("display", "flex"), z.style.setProperty("flex-direction", "column"), z.style.setProperty("gap", "12px"), Y.style.setProperty("display", "flex"), Y.style.setProperty("flex-direction", "column"), Y.style.setProperty("gap", "6px"), Y.style.setProperty("font-size", "12px"), Fe(Y, _e(rVm, {
              extraStyles: {
                width: "100%",
                "min-width": "100%"
              },
              size: "small",
              get extras() {
                return {
                  disabled: u() || p() !== void 0,
                  placeholder: zsr,
                  value: i(),
                  onInput: te => {
                    D = !0, g(te.currentTarget.value);
                  },
                  spellcheck: !1
                };
              }
            }), null), X.style.setProperty("display", "flex"), X.style.setProperty("flex-direction", "column"), X.style.setProperty("gap", "6px"), X.style.setProperty("font-size", "12px"), Fe(X, _e(rVm, {
              extraStyles: {
                width: "100%",
                "min-width": "100%"
              },
              size: "small",
              get extras() {
                return {
                  disabled: u() || p() !== void 0,
                  type: "password",
                  placeholder: "Enter your API key",
                  value: r(),
                  onInput: te => {
                    L = !0, f(te.currentTarget.value);
                  },
                  spellcheck: !1
                };
              }
            }), null), Fe(B, _e(Dt, {
              get when() {
                return o();
              },
              get children() {
                var te = mlw(),
                  ee = te.firstChild;
                return te.style.setProperty("display", "flex"), te.style.setProperty("align-items", "center"), te.style.setProperty("gap", "8px"), te.style.setProperty("font-size", "12px"), Fe(te, _e(z$e, {
                  get value() {
                    return a();
                  },
                  onChange: ne => {
                    p() === void 0 && y(ne);
                  },
                  size: "small",
                  tabFocusable: !0,
                  get ariaLabel() {
                    return c();
                  }
                }), ee), ee.addEventListener("click", () => {
                  p() === void 0 && y(!a());
                }), ee.style.setProperty("cursor", "pointer"), Fe(ee, c), te;
              }
            }), Q), Fe(B, _e(Dt, {
              get when() {
                return Wr(() => !!o())() && l();
              },
              children: te => (() => {
                var ee = mDr();
                return ee.style.setProperty("font-size", "12px"), ee.style.setProperty("line-height", "1.5"), ee.style.setProperty("color", "var(--vscode-editorWarning-foreground)"), Fe(ee, te), ee;
              })()
            }), Q), Fe(B, _e(Dt, {
              get when() {
                return h();
              },
              get children() {
                var te = mDr();
                return te.style.setProperty("display", "flex"), te.style.setProperty("align-items", "center"), te.style.setProperty("gap", "8px"), te.style.setProperty("font-size", "12px"), te.style.setProperty("opacity", "0.8"), Fe(te, _e(Mye, {
                  small: !0
                }), null), Fe(te, h, null), te;
              }
            }), Q), Fe(B, _e(Dt, {
              get when() {
                return s();
              },
              get children() {
                var te = mDr();
                return te.style.setProperty("font-size", "12px"), te.style.setProperty("color", "var(--vscode-errorForeground)"), Fe(te, s), te;
              }
            }), Q), Fe(B, _e(Dt, {
              get when() {
                return O();
              },
              children: te => (() => {
                var ee = mDr();
                return ee.style.setProperty("font-size", "12px"), Fe(ee, () => te().text, null), Fe(ee, _e(Dt, {
                  get when() {
                    return te().link;
                  },
                  children: ne => [" ", (() => {
                    var oe = flw();
                    return oe.addEventListener("click", ce => {
                      ce.preventDefault(), e.openerService.open(Ae.parse(ne().url), {
                        openExternal: !0
                      });
                    }), Fe(oe, () => ne().label), Dn(() => Bs(oe, "href", ne().url)), oe;
                  })()]
                }), null), ee;
              })()
            }), Q), Q.style.setProperty("display", "flex"), Q.style.setProperty("justify-content", "flex-end"), Q.style.setProperty("gap", "8px"), Fe(Q, _e(S0, {
              type: "secondary",
              get disabled() {
                return u();
              },
              onClick: F,
              children: "Cancel"
            }), null), Fe(Q, _e(S0, {
              get disabled() {
                return u();
              },
              get isLoading() {
                return u();
              },
              onClick: () => void H(),
              children: "Save"
            }), null), B;
          }
        });
      }
    });
  };
I(), Ve(), Ve(), Ve(), ti(), Yy(), ho();
var _lw = Et("<div><div><h2>Cursor Private Inference is available</h2><p>Download Cursor Private Inference to use your organization\u2019s private inference deployment.</p></div><div>"),
  blw = () => {
    const e = xr(),
      t = Bk(e.uiOverlayService.privateInferenceDownloadPrompt),
      n = () => {
        e.uiOverlayService.closePrivateInferenceDownloadPrompt("continueUpdate");
      },
      i = () => {
        e.uiOverlayService.closePrivateInferenceDownloadPrompt("download");
      };
    return _e(Dt, {
      get when() {
        return t();
      },
      get children() {
        return _e(VIe, {
          backOpacity: .3,
          center: !0,
          closeModal: n,
          extras: {
            style: {
              width: "400px",
              "max-width": "90vw",
              padding: "24px"
            }
          },
          xOpacity: .5,
          get children() {
            var r = _lw(),
              s = r.firstChild,
              o = s.firstChild,
              a = o.nextSibling,
              c = s.nextSibling;
            return r.style.setProperty("display", "flex"), r.style.setProperty("flex-direction", "column"), r.style.setProperty("gap", "20px"), s.style.setProperty("display", "flex"), s.style.setProperty("flex-direction", "column"), s.style.setProperty("gap", "8px"), s.style.setProperty("text-align", "left"), o.style.setProperty("color", "var(--vscode-foreground)"), o.style.setProperty("font-size", "20px"), o.style.setProperty("font-weight", "600"), o.style.setProperty("margin", "0"), a.style.setProperty("color", "var(--vscode-descriptionForeground)"), a.style.setProperty("font-size", "14px"), a.style.setProperty("line-height", "1.4"), a.style.setProperty("margin", "0"), c.style.setProperty("display", "flex"), c.style.setProperty("gap", "12px"), c.style.setProperty("justify-content", "flex-end"), Fe(c, _e(S0, {
              onClick: n,
              size: "medium",
              type: "tertiary",
              children: "Continue Update"
            }), null), Fe(c, _e(S0, {
              onClick: i,
              size: "medium",
              children: "Download Cursor Private Inference"
            }), null), r;
          }
        });
      }
    });
  };
I(), Ve(), Ve(), Ve(), Ve(), ti(), qp(), ho();
var ylw = Et("<div><h2>Your Free Trial Has Ended</h2><p>Thank you for trying Cursor! To continue enjoying premium features like:</p><ul><li>Unlimited Tab completions</li><li>Extended Agent usage</li><li>Cloud Agents</li><li>And more...</li></ul><div>"),
  Slw = () => {
    const e = xr(),
      [t, n] = $t(!1),
      [i, r] = $t(null),
      [s, o] = $t(Ji.FREE),
      a = () => {
        n(!1);
      };
    sn(() => {
      const u = async (h, p, g) => {
        o(p);
        const f = p === Ji.FREE_TRIAL || p === Ji.PRO && g === "trialing" || p === Ji.PRO_PLUS && g === "trialing";
        if (f) {
          const v = await e.cursorAuthenticationService.getDaysRemainingOnTrial();
          v !== void 0 && v <= 0 && n(!0);
        }
        if (h !== Ji.FREE && n(!1), f) r(Date.now()), setTimeout(() => {
          e.cursorAuthenticationService.refreshMembership();
        }, 2e3);else if (p === Ji.FREE && h === Ji.FREE_TRIAL && i() !== null) {
          const v = Date.now() - i();
          e.analyticsService.trackEvent("membership.free_trial_banner_flicker", {
            flickerDurationMs: v
          }), r(null);
        }
      };
      e.cursorAuthenticationService.addSubscriptionChangedListener(u), Rn(() => {
        e.cursorAuthenticationService.removeSubscriptionChangedListener(u);
      });
    });
    const c = He(() => s() === Ji.FREE_TRIAL || s() === Ji.FREE || s() === Ji.PRO ? "pro" : "pro_plus"),
      l = He(() => c() === "pro" ? "Pro" : "Pro+");
    return _e(Dt, {
      get when() {
        return t();
      },
      get children() {
        return _e(VIe, {
          closeModal: a,
          disableClickOff: !1,
          extras: {
            style: {
              width: "500px",
              padding: "24px"
            }
          },
          get children() {
            var u = ylw(),
              h = u.firstChild,
              p = h.nextSibling,
              g = p.nextSibling,
              f = g.nextSibling;
            return u.style.setProperty("display", "flex"), u.style.setProperty("flex-direction", "column"), u.style.setProperty("gap", "16px"), h.style.setProperty("margin", "0"), h.style.setProperty("font-size", "18px"), h.style.setProperty("font-weight", "600"), p.style.setProperty("margin", "0"), p.style.setProperty("line-height", "1.5"), p.style.setProperty("color", "var(--vscode-foreground)"), p.style.setProperty("opacity", "0.8"), g.style.setProperty("margin", "0"), g.style.setProperty("padding", "0 0 0 20px"), g.style.setProperty("line-height", "1.5"), f.style.setProperty("display", "flex"), f.style.setProperty("gap", "12px"), f.style.setProperty("margin-top", "8px"), Fe(f, _e(S0, {
              type: "primary",
              onClick: () => {
                a(), e.cursorAuthenticationService.pay(c(), !1, !1);
              },
              get children() {
                return ["Upgrade to ", Wr(() => l())];
              }
            }), null), Fe(f, _e(S0, {
              type: "secondary",
              onClick: a,
              children: "Maybe Later"
            }), null), u;
          }
        });
      }
    });
  };
I(), Ve(), Ve(), Ve(), Hf(), ti(), Si(), Yy(), qp(), ho(), b_();
var klw = Et("<p>"),
  wlw = Et("<div><div><h2></h2></div><div><p></p></div><div>"),
  gVm = To(!1),
  Clw = () => {
    const e = xr(),
      {
        membershipType: t,
        subscriptionStatus: n
      } = xjn(),
      i = Bk(e.uiOverlayService.upgradeConfirmationModal),
      r = Ug(),
      s = $a(r, gVm),
      o = f => r.set(gVm, f),
      a = f => {
        e.uiOverlayService.closeUpgradeConfirmationModal(f);
      },
      c = () => {
        s() || a(!1);
      },
      l = async () => {
        const f = i();
        if (!(!f || s())) {
          if (f.server !== void 0) {
            a(!0);
            return;
          }
          o(!0);
          try {
            const v = await e.cursorAuthenticationService.tryImmediateUpgrade(f.tier);
            v.invoiceUrl && e.openerService.open(v.invoiceUrl, {
              openExternal: !0
            }), a(!0);
          } catch (v) {
            console.error("Immediate upgrade failed:", v), a(!1);
          } finally {
            o(!1);
          }
        }
      },
      u = He(() => {
        const f = i();
        if (!f) return "";
        switch (f.tier) {
          case "pro":
            return "Pro";
          case "pro_plus":
            return "Pro+";
          case "ultra":
            return "Ultra";
          default:
            return "Pro";
        }
      }),
      h = He(() => {
        const f = i();
        return f ? f.tier === "pro" ? "20" : f.tier === "pro_plus" ? "60" : f.tier === "ultra" ? "200" : "" : "";
      }),
      p = He(() => {
        const f = i();
        if (!f || f.server !== void 0) return "";
        switch (f.tier) {
          case "pro":
            return "Entry-level plan with access to premium models, unlimited Tab completions, and more.";
          case "pro_plus":
            return "Get 3x more usage than Pro, unlock higher limits on Agent, and more.";
          case "ultra":
            return "Get maximum value with 20x usage limits and early access to advanced features.";
          default:
            return "Entry-level plan with access to premium models, unlimited Tab completions, and more.";
        }
      }),
      g = He(() => t() !== Ji.FREE && t() !== Ji.FREE_TRIAL && n() !== "trialing");
    return _e(Dt, {
      get when() {
        return i();
      },
      get children() {
        return _e(VIe, {
          closeModal: c,
          backOpacity: .3,
          xOpacity: .5,
          get disableClickOff() {
            return s();
          },
          center: !0,
          get disableX() {
            return s();
          },
          extras: {
            style: {
              width: "400px",
              "max-width": "90vw",
              padding: "24px"
            }
          },
          get children() {
            var f = wlw(),
              v = f.firstChild,
              b = v.firstChild,
              y = v.nextSibling,
              w = y.firstChild,
              E = y.nextSibling;
            return f.style.setProperty("display", "flex"), f.style.setProperty("flex-direction", "column"), f.style.setProperty("gap", "20px"), v.style.setProperty("display", "flex"), v.style.setProperty("flex-direction", "column"), v.style.setProperty("gap", "8px"), v.style.setProperty("text-align", "left"), b.style.setProperty("font-size", "20px"), b.style.setProperty("font-weight", "600"), b.style.setProperty("margin", "0"), b.style.setProperty("color", "var(--vscode-foreground)"), Fe(b, () => i()?.server?.title ?? `Confirm Upgrade to ${u()}`), Fe(v, _e(Dt, {
              get when() {
                return p() !== "";
              },
              get children() {
                var x = klw();
                return x.style.setProperty("font-size", "14px"), x.style.setProperty("margin", "0"), x.style.setProperty("color", "var(--vscode-descriptionForeground)"), x.style.setProperty("line-height", "1.4"), Fe(x, p), x;
              }
            }), null), y.style.setProperty("text-align", "left"), w.style.setProperty("margin", "0"), w.style.setProperty("font-size", "14px"), w.style.setProperty("color", "var(--vscode-editorWarning-foreground)"), Fe(w, () => i()?.server?.message ?? (g() ? `You will be charged $${h()}/month, and receive a prorated refund for the remaining days in your current plan.` : `Your saved payment method will be charged $${h()}/month.`)), E.style.setProperty("display", "flex"), E.style.setProperty("gap", "12px"), E.style.setProperty("justify-content", "flex-end"), Fe(E, _e(S0, {
              size: "medium",
              type: "tertiary",
              onClick: c,
              get disabled() {
                return s();
              },
              children: "Cancel"
            }), null), Fe(E, _e(S0, {
              size: "medium",
              get codicon() {
                return Oe.rocket;
              },
              onClick: l,
              get isLoading() {
                return s();
              },
              get children() {
                return i()?.server?.confirmLabel ?? `Upgrade to ${u()}`;
              }
            }), null), f;
          }
        });
      }
    });
  },
  Tlw = Et("<div><i></i><div>"),
  Elw = Et("<div class=cursor-text-base>"),
  fan = Et("<div>"),
  Ilw = Et("<div class=fade-in><div class=mention-link-toolbar-item><div></div>Open</div><div class=mention-link-toolbar-item><div></div>Unlink"),
  xlw = Et("<div class=cursor-modal-marketing-description>For <!>: <!>."),
  Alw = Et("<div><span>"),
  Rlw = Et("<span>"),
  Mlw = Et('<div><span>Hard limit</span><div><input type=text placeholder="Enter usage-based spend limit">'),
  Dlw = Et("<div class=cursor-modal-marketing-description>You can see your usage and change your hard limit in the <span>account settings</span>."),
  Plw = Et("<div><div><span>Configure Usage-Based Pricing</span><span></span></div><div class=cursor-modal-marketing-description>Skip the wait. Pay only for what you use."),
  Llw = Et("<div class=settings-container-backing>"),
  Nlw = Et("<div class=fade-in-fast>"),
  Olw = Et(`<div class=error-container-backing><div class=error-container><div class=error><div><i class="fas fa-times"></i></div><div class=error__content><div>You've used up your free autocomplete requests.</div><div class=error__content_subtitle>To cover the costs of running the model, unlimited access to Cursor's autocomplete (Cursor Tab) requires subscribing to a paid plan. Cursor Pro also comes with much higher Premium model limits (Claude Sonnet, Gemini Pro, etc...)</div><div><div><button>Turn off autocomplete</button></div><div><button><div></div>Upgrade to keep</button></div></div><div></div></div></div><div class=cover-bar>`),
  Flw = () => {
    const e = xr(),
      [t, n] = $t(!1),
      i = He(() => e.serverConfigService.serverConfigStore.clientVersionStatus),
      r = He(() => i()?.updateLevel ?? i0t.UNSPECIFIED),
      [s, o] = $t(!1);
    sn(() => {
      const l = r();
      (l === i0t.REQUIRED || l === i0t.RECOMMENDED) && !t() && (o(!0), n(!0));
    });
    const a = () => {
        n(!0);
      },
      c = () => {
        e.openerService.open("https://www.cursor.com/downloads", {
          openExternal: !0
        });
      };
    return _e(Dt, {
      get when() {
        return s();
      },
      get children() {
        return _e(VIe, {
          closeModal: () => {
            a(), o(!1);
          },
          center: !0,
          disableX: !1,
          disableClickOff: !1,
          backOpacity: .35,
          extras: {
            style: {
              width: "520px",
              padding: "16px"
            }
          },
          interiorStyle: {
            display: "flex",
            "flex-direction": "column",
            gap: "8px"
          },
          get children() {
            return [(() => {
              var l = Tlw(),
                u = l.firstChild,
                h = u.nextSibling;
              return l.style.setProperty("display", "flex"), l.style.setProperty("align-items", "center"), l.style.setProperty("gap", "8px"), h.style.setProperty("font-size", "14px"), h.style.setProperty("font-weight", "600"), Fe(h, () => r() === i0t.REQUIRED ? "Update required" : "Update recommended"), Dn(() => Ki(u, Ft.asClassName(Oe.warning))), l;
            })(), (() => {
              var l = Elw();
              return l.style.setProperty("margin-top", "4px"), Fe(l, () => i()?.message ?? (r() === i0t.REQUIRED ? "This version of Cursor is no longer supported. Please update to continue." : "A newer version of Cursor is available. We recommend updating for the best experience.")), l;
            })(), (() => {
              var l = fan();
              return l.style.setProperty("display", "flex"), l.style.setProperty("justify-content", "flex-end"), l.style.setProperty("gap", "8px"), l.style.setProperty("margin-top", "12px"), Fe(l, _e(Od, {
                variant: "text",
                onClick: () => {
                  a(), o(!1);
                },
                children: "Close"
              }), null), Fe(l, _e(Od, {
                onClick: c,
                children: "Update"
              }), null), l;
            })()];
          }
        });
      }
    });
  },
  Blw = () => {
    const e = xr(),
      t = () => {
        e.uiOverlayService.closeErrorMetadata();
      },
      n = Bk(e.uiOverlayService.errorMetadata),
      i = He(() => {
        const r = n();
        return r.case !== null && r.source === "other";
      });
    return _e(Dt, {
      get when() {
        return i();
      },
      get children() {
        return _e(XT, {
          get children() {
            return _e(Gd, {
              get when() {
                return n();
              },
              children: r => _e(VIe, {
                get closeModal() {
                  return r().case === "auth" ? () => {} : t;
                },
                disableClickOff: !1,
                get disableX() {
                  return r().case === "auth";
                },
                get children() {
                  return [(() => {
                    var s = fan();
                    return s.style.setProperty("position", "absolute"), s.style.setProperty("top", "16px"), s.style.setProperty("left", "28px"), s.style.setProperty("opacity", "0.4"), s.style.setProperty("font-size", "12px"), Fe(s, () => r().error?.details?.title ?? "Error"), s;
                  })(), (() => {
                    var s = fan();
                    return s.style.setProperty("height", "10px"), s;
                  })(), _e(ROp, {
                    get generationUUID() {
                      const s = r();
                      return s.case === "internet" ? s.generationUUID : zn();
                    },
                    get error() {
                      return r().error;
                    },
                    message: void 0,
                    rerun: () => {
                      t(), e.aiErrorService.tryRerun();
                    },
                    get showLoginButton() {
                      return r().case === "auth";
                    }
                  })];
                }
              })
            });
          }
        });
      }
    });
  },
  Ulw = () => {
    const e = xr(),
      t = () => {
        e.uiOverlayService.closeMentionLinkToolbar();
      },
      n = FYo(e.themeService),
      i = Bk(e.uiOverlayService.mentionLinkToolbar);
    return _e(Dt, {
      get when() {
        return i();
      },
      children: r => [(() => {
        var s = fan();
        return s.addEventListener("click", t), s.style.setProperty("top", "0"), s.style.setProperty("left", "0"), s.style.setProperty("bottom", "0"), s.style.setProperty("right", "0"), s.style.setProperty("position", "fixed"), s.style.setProperty("z-index", "100000"), s;
      })(), (() => {
        var s = Ilw(),
          o = s.firstChild,
          a = o.firstChild,
          c = o.nextSibling,
          l = c.firstChild;
        return s.style.setProperty("position", "fixed"), s.style.setProperty("z-index", "100001"), s.style.setProperty("display", "flex"), s.style.setProperty("align-items", "center"), s.style.setProperty("gap", "2px"), s.style.setProperty("padding", "2px"), s.style.setProperty("border-radius", "4px"), s.style.setProperty("background-color", "var(--vscode-editor-background)"), o.addEventListener("click", () => {
          const u = r().link;
          e.openerService.open(u), t();
        }), a.style.setProperty("font-size", "10px"), c.addEventListener("click", () => {
          r().onRemove(), t();
        }), l.style.setProperty("font-size", "10px"), Dn(u => {
          var h = r().y + "px",
            p = r().x + "px",
            g = "1px solid " + n(),
            f = Ft.asClassName(Oe.linkExternal),
            v = Ft.asClassName(Oe.close);
          return h !== u.e && ((u.e = h) != null ? s.style.setProperty("top", h) : s.style.removeProperty("top")), p !== u.t && ((u.t = p) != null ? s.style.setProperty("left", p) : s.style.removeProperty("left")), g !== u.a && ((u.a = g) != null ? s.style.setProperty("border", g) : s.style.removeProperty("border")), f !== u.o && Ki(a, u.o = f), v !== u.i && Ki(l, u.i = v), u;
        }, {
          e: void 0,
          t: void 0,
          a: void 0,
          o: void 0,
          i: void 0
        }), s;
      })()]
    });
  };
function $lw(e) {
  const t = xr(),
    [n, i] = $t();
  return sn(() => {
    t.aiService.aiClient().then(async s => {
      const o = await s.checkUsageBasedPrice({
        usageEventDetails: e.details
      });
      i(o);
    }).catch(s => console.warn(s));
  }), _e(Dt, {
    get when() {
      return n();
    },
    children: r => (() => {
      var s = xlw(),
        o = s.firstChild,
        a = o.nextSibling,
        c = a.nextSibling,
        l = c.nextSibling,
        u = l.nextSibling;
      return Fe(s, _e(XT, {
        get children() {
          return [_e(Gd, {
            get when() {
              return e.details.feature.case === "chat" && e.details.feature.value;
            },
            children: h => ["chat requests with ", Wr(() => h().modelIntent)]
          }), _e(Gd, {
            get when() {
              return e.details.feature.case === "cmdK" && e.details.feature.value;
            },
            children: h => ["cmd-k requests with ", Wr(() => h().modelIntent)]
          }), _e(Gd, {
            get when() {
              return e.details.feature.case === "contextChat" && e.details.feature.value;
            },
            children: h => ["context chat requests with ", Wr(() => h().modelIntent)]
          }), _e(Gd, {
            get when() {
              return e.details.feature.case === "terminalCmdK" && e.details.feature.value;
            },
            children: h => ["terminal cmd-k requests with ", Wr(() => h().modelIntent)]
          }), _e(Gd, {
            get when() {
              return e.details.feature.case === "interpreterChat" && e.details.feature.value;
            },
            children: h => ["interpreter chat requests with ", Wr(() => h().modelIntent)]
          }), _e(Gd, {
            get when() {
              return e.details.feature.case === "slashEdit" && e.details.feature.value;
            },
            children: h => ["slash edit requests with ", Wr(() => h().modelIntent)]
          }), _e(Gd, {
            when: !0,
            get children() {
              return JSON.stringify(e.details);
            }
          })];
        }
      }), a), Fe(s, () => r().markdownResponse, l), s;
    })()
  });
}
function fVm(e) {
  return (() => {
    var t = Alw(),
      n = t.firstChild;
    return t.addEventListener("click", () => {
      e.isLoading || e.onToggle(!e.value);
    }), t.style.setProperty("display", "flex"), t.style.setProperty("align-items", "center"), t.style.setProperty("gap", "10px"), t.style.setProperty("justify-content", "space-between"), n.style.setProperty("font-size", "12px"), n.style.setProperty("color", "var(--vscode-input-foreground)"), Fe(n, () => e.title), Fe(t, _e(l8m, {
      size: "small",
      get value() {
        return e.value;
      },
      onToggle: () => {
        e.onToggle(!e.value);
      }
    }), null), Dn(i => {
      var r = e.isLoading ? "default" : "pointer",
        s = e.isLoading ? .7 : 1;
      return r !== i.e && ((i.e = r) != null ? t.style.setProperty("cursor", r) : t.style.removeProperty("cursor")), s !== i.t && ((i.t = s) != null ? t.style.setProperty("opacity", s) : t.style.removeProperty("opacity")), i;
    }, {
      e: void 0,
      t: void 0
    }), t;
  })();
}