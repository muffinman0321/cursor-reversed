var TGx = Ct("<p>"),
  EGx = Ct("<div><div><h2></h2></div><div><p></p></div><div>"),
  Fsy = ys(!1),
  IGx = () => {
    const t = as(),
      {
        membershipType: e,
        subscriptionStatus: n
      } = $Ni(),
      i = xC(t.uiOverlayService.upgradeConfirmationModal),
      r = Hp(),
      s = ja(r, Fsy),
      o = f => r.set(Fsy, f),
      a = f => {
        t.uiOverlayService.closeUpgradeConfirmationModal(f);
      },
      l = () => {
        s() || a(!1);
      },
      c = async () => {
        const f = i();
        if (!(!f || s())) {
          if (f.server !== void 0) {
            a(!0);
            return;
          }
          o(!0);
          try {
            const g = await t.cursorAuthenticationService.tryImmediateUpgrade(f.tier);
            g.invoiceUrl && t.openerService.open(g.invoiceUrl, {
              openExternal: !0
            }), a(!0);
          } catch (g) {
            console.error("Immediate upgrade failed:", g), a(!1);
          } finally {
            o(!1);
          }
        }
      },
      u = vt(() => {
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
      d = vt(() => {
        const f = i();
        return f ? f.tier === "pro" ? "20" : f.tier === "pro_plus" ? "60" : f.tier === "ultra" ? "200" : "" : "";
      }),
      h = vt(() => {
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
      p = vt(() => e() !== Ur.FREE && e() !== Ur.FREE_TRIAL && n() !== "trialing");
    return Ie(Bt, {
      get when() {
        return i();
      },
      get children() {
        return Ie(rDe, {
          closeModal: l,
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
            var f = EGx(),
              g = f.firstChild,
              _ = g.firstChild,
              b = g.nextSibling,
              y = b.firstChild,
              S = b.nextSibling;
            return f.style.setProperty("display", "flex"), f.style.setProperty("flex-direction", "column"), f.style.setProperty("gap", "20px"), g.style.setProperty("display", "flex"), g.style.setProperty("flex-direction", "column"), g.style.setProperty("gap", "8px"), g.style.setProperty("text-align", "left"), _.style.setProperty("font-size", "20px"), _.style.setProperty("font-weight", "600"), _.style.setProperty("margin", "0"), _.style.setProperty("color", "var(--vscode-foreground)"), je(_, () => i()?.server?.title ?? `Confirm Upgrade to ${u()}`), je(g, Ie(Bt, {
              get when() {
                return h() !== "";
              },
              get children() {
                var k = TGx();
                return k.style.setProperty("font-size", "14px"), k.style.setProperty("margin", "0"), k.style.setProperty("color", "var(--vscode-descriptionForeground)"), k.style.setProperty("line-height", "1.4"), je(k, h), k;
              }
            }), null), b.style.setProperty("text-align", "left"), y.style.setProperty("margin", "0"), y.style.setProperty("font-size", "14px"), y.style.setProperty("color", "var(--vscode-editorWarning-foreground)"), je(y, () => i()?.server?.message ?? (p() ? `You will be charged $${d()}/month, and receive a prorated refund for the remaining days in your current plan.` : `Your saved payment method will be charged $${d()}/month.`)), S.style.setProperty("display", "flex"), S.style.setProperty("gap", "12px"), S.style.setProperty("justify-content", "flex-end"), je(S, Ie(Xp, {
              size: "medium",
              type: "tertiary",
              onClick: l,
              get disabled() {
                return s();
              },
              children: "Cancel"
            }), null), je(S, Ie(Xp, {
              size: "medium",
              get codicon() {
                return yt.rocket;
              },
              onClick: c,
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
  xGx = Ct("<div><i></i><div>"),
  AGx = Ct("<div class=cursor-text-base>"),
  XWn = Ct("<div>"),
  RGx = Ct("<div class=fade-in><div class=mention-link-toolbar-item><div></div>Open</div><div class=mention-link-toolbar-item><div></div>Unlink"),
  PGx = Ct("<div class=cursor-modal-marketing-description>For <!>: <!>."),
  MGx = Ct("<div><span>"),
  DGx = Ct("<span>"),
  NGx = Ct('<div><span>Hard limit</span><div><input type=text placeholder="Enter usage-based spend limit">'),
  LGx = Ct("<div class=cursor-modal-marketing-description>You can see your usage and change your hard limit in the <span>account settings</span>."),
  OGx = Ct("<div><div><span>Configure Usage-Based Pricing</span><span></span></div><div class=cursor-modal-marketing-description>Skip the wait. Pay only for what you use."),
  FGx = Ct("<div class=settings-container-backing>"),
  BGx = Ct("<div class=fade-in-fast>"),
  UGx = Ct(`<div class=error-container-backing><div class=error-container><div class=error><div><i class="fas fa-times"></i></div><div class=error__content><div>You've used up your free autocomplete requests.</div><div class=error__content_subtitle>To cover the costs of running the model, unlimited access to Cursor's autocomplete (Cursor Tab) requires subscribing to a paid plan. Cursor Pro also comes with much higher Premium model limits (Claude Sonnet, Gemini Pro, etc...)</div><div><div><button>Turn off autocomplete</button></div><div><button><div></div>Upgrade to keep</button></div></div><div></div></div></div><div class=cover-bar>`),
  jGx = () => {
    const t = as(),
      [e, n] = Yt(!1),
      i = vt(() => t.serverConfigService.serverConfigStore.clientVersionStatus),
      r = vt(() => i()?.updateLevel ?? i7t.UNSPECIFIED),
      [s, o] = Yt(!1);
    jn(() => {
      const c = r();
      (c === i7t.REQUIRED || c === i7t.RECOMMENDED) && !e() && (o(!0), n(!0));
    });
    const a = () => {
        n(!0);
      },
      l = () => {
        t.openerService.open("https://www.cursor.com/downloads", {
          openExternal: !0
        });
      };
    return Ie(Bt, {
      get when() {
        return s();
      },
      get children() {
        return Ie(rDe, {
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
              var c = xGx(),
                u = c.firstChild,
                d = u.nextSibling;
              return c.style.setProperty("display", "flex"), c.style.setProperty("align-items", "center"), c.style.setProperty("gap", "8px"), d.style.setProperty("font-size", "14px"), d.style.setProperty("font-weight", "600"), je(d, () => r() === i7t.REQUIRED ? "Update required" : "Update recommended"), Wn(() => Lr(u, ni.asClassName(yt.warning))), c;
            })(), (() => {
              var c = AGx();
              return c.style.setProperty("margin-top", "4px"), je(c, () => i()?.message ?? (r() === i7t.REQUIRED ? "This version of Cursor is no longer supported. Please update to continue." : "A newer version of Cursor is available. We recommend updating for the best experience.")), c;
            })(), (() => {
              var c = XWn();
              return c.style.setProperty("display", "flex"), c.style.setProperty("justify-content", "flex-end"), c.style.setProperty("gap", "8px"), c.style.setProperty("margin-top", "12px"), je(c, Ie(dl, {
                variant: "text",
                onClick: () => {
                  a(), o(!1);
                },
                children: "Close"
              }), null), je(c, Ie(dl, {
                onClick: l,
                children: "Update"
              }), null), c;
            })()];
          }
        });
      }
    });
  },
  $Gx = () => {
    const t = as(),
      e = () => {
        t.uiOverlayService.closeErrorMetadata();
      },
      n = xC(t.uiOverlayService.errorMetadata),
      i = vt(() => {
        const r = n();
        return r.case !== null && r.source === "other";
      });
    return Ie(Bt, {
      get when() {
        return i();
      },
      get children() {
        return Ie(o2, {
          get children() {
            return Ie(Up, {
              get when() {
                return n();
              },
              children: r => Ie(rDe, {
                get closeModal() {
                  return r().case === "auth" ? () => {} : e;
                },
                disableClickOff: !1,
                get disableX() {
                  return r().case === "auth";
                },
                get children() {
                  return [(() => {
                    var s = XWn();
                    return s.style.setProperty("position", "absolute"), s.style.setProperty("top", "16px"), s.style.setProperty("left", "28px"), s.style.setProperty("opacity", "0.4"), s.style.setProperty("font-size", "12px"), je(s, () => r().error?.details?.title ?? "Error"), s;
                  })(), (() => {
                    var s = XWn();
                    return s.style.setProperty("height", "10px"), s;
                  })(), Ie(Cct, {
                    get generationUUID() {
                      const s = r();
                      return s.case === "internet" ? s.generationUUID : xi();
                    },
                    get error() {
                      return r().error;
                    },
                    message: void 0,
                    rerun: () => {
                      e(), t.aiErrorService.tryRerun();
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
  HGx = () => {
    const t = as(),
      e = () => {
        t.uiOverlayService.closeMentionLinkToolbar();
      },
      n = dRl(t.themeService),
      i = xC(t.uiOverlayService.mentionLinkToolbar);
    return Ie(Bt, {
      get when() {
        return i();
      },
      children: r => [(() => {
        var s = XWn();
        return s.addEventListener("click", e), s.style.setProperty("top", "0"), s.style.setProperty("left", "0"), s.style.setProperty("bottom", "0"), s.style.setProperty("right", "0"), s.style.setProperty("position", "fixed"), s.style.setProperty("z-index", "100000"), s;
      })(), (() => {
        var s = RGx(),
          o = s.firstChild,
          a = o.firstChild,
          l = o.nextSibling,
          c = l.firstChild;
        return s.style.setProperty("position", "fixed"), s.style.setProperty("z-index", "100001"), s.style.setProperty("display", "flex"), s.style.setProperty("align-items", "center"), s.style.setProperty("gap", "2px"), s.style.setProperty("padding", "2px"), s.style.setProperty("border-radius", "4px"), s.style.setProperty("background-color", "var(--vscode-editor-background)"), o.addEventListener("click", () => {
          const u = r().link;
          t.openerService.open(u), e();
        }), a.style.setProperty("font-size", "10px"), l.addEventListener("click", () => {
          r().onRemove(), e();
        }), c.style.setProperty("font-size", "10px"), Wn(u => {
          var d = r().y + "px",
            h = r().x + "px",
            p = "1px solid " + n(),
            f = ni.asClassName(yt.linkExternal),
            g = ni.asClassName(yt.close);
          return d !== u.e && ((u.e = d) != null ? s.style.setProperty("top", d) : s.style.removeProperty("top")), h !== u.t && ((u.t = h) != null ? s.style.setProperty("left", h) : s.style.removeProperty("left")), p !== u.a && ((u.a = p) != null ? s.style.setProperty("border", p) : s.style.removeProperty("border")), f !== u.o && Lr(a, u.o = f), g !== u.i && Lr(c, u.i = g), u;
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
function WGx(t) {
  const e = as(),
    [n, i] = Yt();
  return jn(() => {
    e.aiService.aiClient().then(async s => {
      const o = await s.checkUsageBasedPrice({
        usageEventDetails: t.details
      });
      i(o);
    }).catch(s => console.warn(s));
  }), Ie(Bt, {
    get when() {
      return n();
    },
    children: r => (() => {
      var s = PGx(),
        o = s.firstChild,
        a = o.nextSibling,
        l = a.nextSibling,
        c = l.nextSibling,
        u = c.nextSibling;
      return je(s, Ie(o2, {
        get children() {
          return [Ie(Up, {
            get when() {
              return t.details.feature.case === "chat" && t.details.feature.value;
            },
            children: d => ["chat requests with ", Kr(() => d().modelIntent)]
          }), Ie(Up, {
            get when() {
              return t.details.feature.case === "cmdK" && t.details.feature.value;
            },
            children: d => ["cmd-k requests with ", Kr(() => d().modelIntent)]
          }), Ie(Up, {
            get when() {
              return t.details.feature.case === "contextChat" && t.details.feature.value;
            },
            children: d => ["context chat requests with ", Kr(() => d().modelIntent)]
          }), Ie(Up, {
            get when() {
              return t.details.feature.case === "terminalCmdK" && t.details.feature.value;
            },
            children: d => ["terminal cmd-k requests with ", Kr(() => d().modelIntent)]
          }), Ie(Up, {
            get when() {
              return t.details.feature.case === "interpreterChat" && t.details.feature.value;
            },
            children: d => ["interpreter chat requests with ", Kr(() => d().modelIntent)]
          }), Ie(Up, {
            get when() {
              return t.details.feature.case === "slashEdit" && t.details.feature.value;
            },
            children: d => ["slash edit requests with ", Kr(() => d().modelIntent)]
          }), Ie(Up, {
            when: !0,
            get children() {
              return JSON.stringify(t.details);
            }
          })];
        }
      }), a), je(s, () => r().markdownResponse, c), s;
    })()
  });
}
function Bsy(t) {
  return (() => {
    var e = MGx(),
      n = e.firstChild;
    return e.addEventListener("click", () => {
      t.isLoading || t.onToggle(!t.value);
    }), e.style.setProperty("display", "flex"), e.style.setProperty("align-items", "center"), e.style.setProperty("gap", "10px"), e.style.setProperty("justify-content", "space-between"), n.style.setProperty("font-size", "12px"), n.style.setProperty("color", "var(--vscode-input-foreground)"), je(n, () => t.title), je(e, Ie(z9i, {
      size: "small",
      get value() {
        return t.value;
      },
      onToggle: () => {
        t.onToggle(!t.value);
      }
    }), null), Wn(i => {
      var r = t.isLoading ? "default" : "pointer",
        s = t.isLoading ? .7 : 1;
      return r !== i.e && ((i.e = r) != null ? e.style.setProperty("cursor", r) : e.style.removeProperty("cursor")), s !== i.t && ((i.t = s) != null ? e.style.setProperty("opacity", s) : e.style.removeProperty("opacity")), i;
    }, {
      e: void 0,
      t: void 0
    }), e;
  })();
}
function GGx() {
  const t = as(),
    [e, n] = Yt(void 0),
    [i, r] = Yt(""),
    [s, o] = Yt(!1),
    [a, l] = Yt(!1),
    [c, u] = Yt(null),
    [d, h] = Yt(null),
    [p, f] = Yt(void 0),
    [g, _] = Yt(!0);
  let b;
  const y = M => {
      b && clearTimeout(b), b = setTimeout(() => {
        u(null);
      }, M);
    },
    S = async () => {
      try {
        const M = await t.cursorAuthenticationService.dashboardClient(),
          N = t.cursorAuthenticationService.membershipType() === Ur.ENTERPRISE ? t.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds : [],
          O = await M.getHardLimit({
            teamId: N?.at(0)
          });
        O.noUsageBasedAllowed ? (n("no-usage-based"), r("$0")) : O.hardLimit >= SNn ? (n(O.hardLimit), r("Unlimited")) : (n(O.hardLimit), r("$" + (O.hardLimit?.toString() || "")));
      } catch (M) {
        console.error("Error fetching hard limit:", M);
      }
    },
    k = async (M, N) => {
      const O = M.trim(),
        U = O.startsWith("$") ? O.substring(1) : O,
        j = U === "0" ? "no-usage-based" : parseInt(U);
      if (typeof j == "number" && isNaN(j)) {
        h("Please enter a valid number"), o(!1), l(!1);
        return;
      }
      N ? o(!0) : l(!0), h(null);
      try {
        const $ = await t.cursorAuthenticationService.dashboardClient(),
          H = t.cursorAuthenticationService.membershipType() === Ur.ENTERPRISE ? t.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds : [];
        await $.setHardLimit({
          teamId: H?.at(0),
          hardLimit: j === "no-usage-based" ? void 0 : j,
          noUsageBasedAllowed: j === "no-usage-based",
          preserveHardLimitPerUser: !0
        }), await S(), await T(), N ? o(!1) : l(!1), u(!0), y(1e3);
      } catch ($) {
        N ? u(!1) : l(!1);
        let H = $ instanceof Error ? $.message : String($);
        if ($ instanceof Ts) {
          const W = vL($);
          W?.details && (H = `${W.details.title} ${W.details.detail}`);
        }
        h(H);
      }
    },
    w = () => {
      const M = e();
      k(M === "no-usage-based" ? "$50" : "$0");
    },
    T = async () => {
      try {
        const M = await t.cursorAuthenticationService.dashboardClient(),
          N = t.cursorAuthenticationService.membershipType() === Ur.ENTERPRISE ? t.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds : [],
          O = await M.getUsageBasedPremiumRequests({
            teamId: N?.at(0)
          });
        f(O.usageBasedPremiumRequests);
      } catch {
        f(void 0);
      }
    },
    I = async () => {
      h(null);
      try {
        const M = await t.cursorAuthenticationService.dashboardClient(),
          N = t.cursorAuthenticationService.membershipType() === Ur.ENTERPRISE ? t.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds : [];
        await M.setUsageBasedPremiumRequests({
          teamId: N?.at(0),
          usageBasedPremiumRequests: !p()
        }), await T();
      } catch (M) {
        let N = M instanceof Error ? M.message : String(M);
        if (M instanceof Ts) {
          const O = vL(M);
          O?.details && (N = `${O.details.title} ${O.details.detail}`);
        }
        h(N);
      }
    };
  tu(async () => {
    try {
      await Promise.all([S(), T()]);
    } finally {
      _(!1);
    }
  });
  const A = () => e() === "no-usage-based" || s() || a() ? .5 : 1,
    P = () => e() === "no-usage-based" || s() || a();
  return (() => {
    var M = XWn();
    return M.style.setProperty("display", "flex"), M.style.setProperty("flex-direction", "column"), M.style.setProperty("gap", "1rem"), M.style.setProperty("padding", "1rem 0px"), je(M, Ie(Bt, {
      get when() {
        return !g();
      },
      get fallback() {
        return (() => {
          var N = XWn();
          return N.style.setProperty("display", "flex"), N.style.setProperty("align-items", "center"), N.style.setProperty("justify-content", "center"), N.style.setProperty("height", "100px"), je(N, Ie(xMi, {
            onInputBackground: !0
          })), N;
        })();
      },
      get children() {
        return [Ie(Bsy, {
          title: "Enable usage-based pricing",
          get value() {
            return typeof e() == "number";
          },
          onToggle: w,
          get isLoading() {
            return a();
          }
        }), Ie(Bt, {
          get when() {
            return Kr(() => typeof e() == "number")() && p() !== void 0;
          },
          get children() {
            return Ie(Bsy, {
              title: "Enable usage-based pricing for premium models",
              get value() {
                return p() ?? !1;
              },
              onToggle: I,
              get isLoading() {
                return a();
              }
            });
          }
        }), (() => {
          var N = NGx(),
            O = N.firstChild,
            U = O.nextSibling,
            j = U.firstChild;
          return N.style.setProperty("display", "flex"), N.style.setProperty("flex-direction", "column"), N.style.setProperty("gap", "4px"), O.style.setProperty("font-size", "12px"), O.style.setProperty("color", "var(--vscode-input-foreground)"), U.style.setProperty("display", "flex"), U.style.setProperty("align-items", "center"), U.style.setProperty("gap", "4px"), U.style.setProperty("width", "100%"), j.addEventListener("keydown", $ => {
            $.key === "Enter" && (i() === "" && r("$0"), k(i()));
          }), j.addEventListener("blur", () => {
            i() === "" && r("$0"), i() !== "$" + (e()?.toString() || "0") && k(i());
          }), j.addEventListener("input", $ => {
            const H = $.target.value;
            H === "" ? r("") : H.startsWith("$") ? r(H) : r("$" + H);
          }), j.style.setProperty("color", "var(--vscode-input-foreground)"), j.style.setProperty("background-color", "var(--vscode-input-background)"), j.style.setProperty("border", "1px solid var(--vscode-input-border)"), j.style.setProperty("border-radius", "2px"), j.style.setProperty("font-size", "12px"), j.style.setProperty("padding", "4px"), j.style.setProperty("box-sizing", "border-box"), j.style.setProperty("height", "22px"), j.style.setProperty("outline", "none"), j.style.setProperty("flex", "1"), je(U, Ie(Xp, {
            get title() {
              return Kr(() => !!s())() ? "Saving..." : c() ? "Saved \u2713" : "Save";
            },
            onClick: () => {
              e() === "no-usage-based" || s() || c() !== null || k(i(), !0);
            },
            style: {
              "font-size": "12px",
              padding: "2px 6px",
              height: "22px",
              "box-sizing": "border-box"
            }
          }), null), je(N, Ie(Bt, {
            get when() {
              return d();
            },
            get children() {
              var $ = DGx();
              return $.style.setProperty("color", "var(--vscode-errorForeground)"), $.style.setProperty("font-size", "12px"), je($, d), $;
            }
          }), null), Wn($ => {
            var H = A(),
              W = P();
            return H !== $.e && (($.e = H) != null ? N.style.setProperty("opacity", H) : N.style.removeProperty("opacity")), W !== $.t && (j.disabled = $.t = W), $;
          }, {
            e: void 0,
            t: void 0
          }), Wn(() => j.value = i()), N;
        })(), (() => {
          var N = LGx(),
            O = N.firstChild,
            U = O.nextSibling;
          return N.style.setProperty("font-size", "12px"), U.addEventListener("click", () => {
            try {
              let j = st.parse(t.cursorCredsService.getSettingsUrl());
              t.openerService.open(j, {
                fromUserGesture: !0
              });
            } catch (j) {
              console.error("error", j);
            }
          }), U.style.setProperty("display", "inline"), U.style.setProperty("color", "var(--vscode-textLink-foreground)"), U.style.setProperty("cursor", "pointer"), Wn(j => (j = A()) != null ? N.style.setProperty("opacity", j) : N.style.removeProperty("opacity")), N;
        })()];
      }
    })), M;
  })();
}
function qGx() {
  const t = as(),
    e = xC(t.uiOverlayService.usageBasedPricingModal),
    n = () => {
      t.uiOverlayService.closeUsageBasedPricingModal();
    };
  return Ie(Bt, {
    get when() {
      return e();
    },
    children: i => Ie(rDe, {
      closeModal: n,
      backOpacity: .2,
      xOpacity: .5,
      disableClickOff: !1,
      center: !0,
      disableX: !0,
      extras: {
        style: {
          width: "300px",
          padding: "20px"
        }
      },
      get children() {
        return [(() => {
          var r = OGx(),
            s = r.firstChild,
            o = s.firstChild,
            a = o.nextSibling;
          return r.style.setProperty("display", "flex"), r.style.setProperty("flex-direction", "column"), r.style.setProperty("gap", "8px"), s.style.setProperty("font-size", "16px"), s.style.setProperty("display", "flex"), s.style.setProperty("align-items", "center"), s.style.setProperty("justify-content", "space-between"), s.style.setProperty("cursor", "default"), o.style.setProperty("font-weight", "500"), a.addEventListener("click", n), a.style.setProperty("cursor", "pointer"), a.style.setProperty("font-size", "14px"), Wn(() => Lr(a, `${ni.asClassName(yt.x)} clickable`)), r;
        })(), Ie(Bt, {
          get when() {
            const r = i();
            return r !== "justshow" && r;
          },
          children: r => Ie(WGx, {
            get details() {
              return r();
            }
          })
        }), Ie(GGx, {})];
      }
    })
  });
}
var zGx = () => {
  const t = as();
  let e;
  const n = t.workbenchEnvironmentService.isGlass === !0,
    i = xC(t.uiOverlayService.inviteModal);
  return Ie(Bt, {
    get when() {
      return !n && i();
    },
    get children() {
      return [(() => {
        var r = FGx();
        return r.addEventListener("click", s => {
          t.uiOverlayService.closeInviteModal(), s.stopPropagation();
        }), r.style.setProperty("z-index", "1000003"), r;
      })(), (() => {
        var r = BGx(),
          s = e;
        return typeof s == "function" ? td(s, r) : e = r, r.style.setProperty("position", "absolute"), r.style.setProperty("z-index", "1000004"), r.style.setProperty("top", "50%"), r.style.setProperty("left", "50%"), r.style.setProperty("transform", "translate(-50%, -50%)"), r.style.setProperty("border-radius", "5px"), r.style.setProperty("font-size", "12px"), r.style.setProperty("background-color", "var(--vscode-sideBar-background)"), r.style.setProperty("border", "1px solid var(--vscode-commandCenter-inactiveBorder)"), r.style.setProperty("color", "var(--vscode-foreground)"), r.style.setProperty("box-shadow", "0 0 8px 2px var(--vscode-widget-shadow)"), r.style.setProperty("overflow", "hidden"), r.style.setProperty("display", "flex"), r.style.setProperty("flex-direction", "column"), je(r, Ie(QWx, {
          setShowInvite: o => {
            o ? t.uiOverlayService.showInviteModal() : t.uiOverlayService.closeInviteModal();
          }
        })), r;
      })()];
    }
  });
};
function VGx() {
  const t = as(),
    e = () => {
      t.cppService.setShowingCppUpsell(!1);
    },
    n = vt(() => !1),
    i = () => {
      n() ? t.cursorAuthenticationService.pay("pro", !0) : t.cursorAuthenticationService.pay("pro");
    },
    r = xC(t.cppService.showingCppUpsell);
  return Ie(Bt, {
    get when() {
      return r();
    },
    get children() {
      var s = UGx(),
        o = s.firstChild,
        a = o.firstChild,
        l = a.firstChild,
        c = l.nextSibling,
        u = c.firstChild,
        d = u.nextSibling,
        h = d.nextSibling,
        p = h.firstChild,
        f = p.firstChild,
        g = p.nextSibling,
        _ = g.firstChild,
        b = _.firstChild,
        y = h.nextSibling;
      return s.addEventListener("click", S => {
        S.stopPropagation();
      }), s.style.setProperty("background-color", "rgba(0, 0, 0, 0.5)"), o.addEventListener("click", S => {
        S.stopPropagation();
      }), o.style.setProperty("padding", "32px 24px 12px 24px"), l.addEventListener("click", () => {
        e();
      }), u.style.setProperty("font-size", "18px"), u.style.setProperty("margin-bottom", "24px"), u.style.setProperty("color", "var(--vscode-foreground)"), d.style.setProperty("font-size", "14px"), d.style.setProperty("line-height", "1.5"), h.style.setProperty("display", "flex"), h.style.setProperty("grid-template-columns", "1fr 1fr"), h.style.setProperty("margin-top", "48px"), h.style.setProperty("justify-content", "right"), h.style.setProperty("align-items", "center"), h.style.setProperty("gap", "12px"), p.style.setProperty("display", "flex"), p.style.setProperty("justify-content", "center"), f.addEventListener("click", () => {
        e();
      }), f.style.setProperty("background-color", "transparent"), f.style.setProperty("border", "none"), f.style.setProperty("cursor", "pointer"), f.style.setProperty("color", "var(--vscode-foreground)"), g.style.setProperty("display", "flex"), g.style.setProperty("justify-content", "center"), _.addEventListener("click", i), _.style.setProperty("background-color", "var(--vscode-button-background)"), _.style.setProperty("border", "none"), _.style.setProperty("border-radius", "5px"), _.style.setProperty("color", "var(--vscode-button-foreground)"), _.style.setProperty("cursor", "pointer"), _.style.setProperty("padding", "10px 20px"), _.style.setProperty("gap", "7px"), _.style.setProperty("display", "flex"), _.style.setProperty("align-items", "center"), b.style.setProperty("color", "var(--vscode-button-foreground)"), y.style.setProperty("font-size", "12px"), y.style.setProperty("opacity", "0.5"), Wn(S => {
        var k = ["error__dismiss", ni.asClassName(yt.x)].join(" "),
          w = ni.asClassName(yt.rocket);
        return k !== S.e && Lr(l, S.e = k), w !== S.t && Lr(b, S.t = w), S;
      }, {
        e: void 0,
        t: void 0
      }), s;
    }
  });
}
var KGx = () => [Ie(jGx, {}), Ie($Gx, {}), Ie(VGx, {}), Ie(HGx, {}), Ie(qGx, {}), Ie(rGx, {}), Ie(cGx, {}), Ie(mGx, {}), Ie(IGx, {}), Ie(zGx, {}), Ie(CGx, {}), Ie(yGx, {}), Ie(kGx, {}), Ie(YWx, {})];
function YGx({
  container: t,
  instantiationService: e,
  mainProcessService: n
}) {
  return mC(() => Ie(KGx, {
    mainProcessService: n
  }), t, e);
}
E(), kt(), Ve(), Un(), FA(), By(), wr(), fs(), er(), Xn(), Xi(), zv(), NTe(), cM(), jc();
var Usy = Qn("vscodeProfileService"),
  imu = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u) {
      super(), this.instantiationService = t, this.extensionEnablementService = e, this.extensionManagementService = n, this.workspaceContextService = i, this.aiService = r, this.environmentService = s, this.fileService = o, this.storageService = a, this.logService = l, this.telemetryService = c, this.extensionManifestPropertiesService = u, this.lastWorkspaceExtensions = new Set(), this.lastGeneralExtensions = new Set(), this.updateDelayer = this._register(new OI(5e3)), this.startTracking(), setTimeout(() => this.onExtensionsChanged(), 1e4);
    }
    startTracking() {
      this._register(this.extensionManagementService.onDidInstallExtensions(() => {
        this.onExtensionsChanged();
      })), this._register(this.extensionManagementService.onDidUninstallExtension(() => {
        this.onExtensionsChanged();
      })), this._register(this.extensionEnablementService.onEnablementChanged(() => {
        this.onExtensionsChanged();
      })), this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(() => {
        this.onWorkspaceChanged();
      }));
    }
    onExtensionsChanged() {
      this.updateDelayer.trigger(() => this.doUpdateProfile());
    }
    onWorkspaceChanged() {
      this.updateDelayer.trigger(() => this.doUpdateProfile());
    }
    async doUpdateProfile() {
      if (!this.environmentService.remoteAuthority) try {
        const e = (await this.extensionManagementService.getInstalled()).filter(d => this.extensionEnablementService.isEnabled(d) && !d.isBuiltin),
          n = e.filter(d => this.extensionManifestPropertiesService.canExecuteOnWorkspace(d.manifest) && !this.extensionManifestPropertiesService.prefersExecuteOnUI(d.manifest)).map(d => d.identifier.id),
          i = e.map(d => d.identifier.id),
          r = new Set(n),
          s = new Set(i),
          o = !this.areExtensionSetsEqual(this.lastWorkspaceExtensions, r),
          a = !this.areExtensionSetsEqual(this.lastGeneralExtensions, s);
        if (!o && !a) return;
        this.lastWorkspaceExtensions = r, this.lastGeneralExtensions = s;
        const l = this.telemetryService.machineId,
          c = new Dqo({
            machineId: l,
            workspaceExtensions: n,
            extensions: i
          });
        await (await this.aiService.aiClient()).updateVscodeProfile(c);
      } catch (t) {
        this.logService.error("Failed to update VSCode profile:", t);
      }
    }
    areExtensionSetsEqual(t, e) {
      if (t.size !== e.size) return !1;
      for (const n of t) if (!e.has(n)) return !1;
      return !0;
    }
  };
imu = Ae([F(0, _n), F(1, mU), F(2, hL), F(3, kr), F(4, Ql), F(5, wb), F(6, Vr), F(7, yi), F(8, Ni), F(9, Ov), F(10, gye)], imu), Cn(Usy, imu, 1), ur(), gMn();
var rmu = class {
  constructor(t) {
    b10(t);
  }
};
rmu = Ae([F(0, Ul)], rmu);
var smu = class {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    this.workspaceContextService = t, this.workbenchLayoutService = e, this.storageService = n, this.commandService = i, this.reactiveStorageService = r, this.layoutService = s, this._instantiationService = o, this.mainProcessService = a, this.modelMigrationService = l, this.vscodeProfileService = c, this.configurationService = u, k10(this.configurationService), w10(this.configurationService);
    let d = this.layoutService.mainContainer;
    d && YGx({
      container: d,
      instantiationService: this._instantiationService,
      mainProcessService: this.mainProcessService
    });
  }
};
smu = Ae([F(0, kr), F(1, Td), F(2, yi), F(3, sr), F(4, ia), F(5, WI), F(6, _n), F(7, XF), F(8, $9b), F(9, Usy), F(10, fi)], smu), Wo("workbench.contrib.syntaxTheme", rmu, Ho.BlockRestore), Ui.as(gf.Workbench).registerWorkbenchContribution(smu, 3, {
  disableInGlass: !0
}), E(), Rr(), za(), Un(), kt(), ss(), wr(), qu(), cM(), $o(), cd(), qc(), Js(), Gl(), Rs(), zv(), Ri(), au(), ba(), jc(), $Ce(), fs(), ao(), s2(), ybe();
var omu = Qn("FeedbackService"),
  XGx = 3,
  TLt = 25 * 1024 * 1024,
  QGx = 5 * 1024 * 1024,
  ZGx = "anysphere.cursor-agent-worker",
  JGx = "cursor-agent-worker";
function eqx(t) {
  return t.replace(/(--api-key(?:=|\s+))\S+/gi, "$1[REDACTED]").replace(/((?:access_token|refresh_token|id_token|client_secret|authorization|code|password|assertion|token|secret|api[_-]?key)[^:=\r\n]{0,32}[:=]\s*["']?)([^"',\s&}]+)/gi, "$1[REDACTED]").replace(/(\bBearer\s+)([A-Za-z0-9\-._~+/]+=*)/gi, "$1[REDACTED]").replace(/\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g, "[REDACTED_JWT]");
}
function cro(t, e) {
  return (e.mtime ?? 0) - (t.mtime ?? 0) || e.name.localeCompare(t.name);
}
function tqx(t) {
  const {
    current: e,
    history: n
  } = t;
  if (!(e === void 0 && n.length === 0)) return new dzo({
    current: e === void 0 ? void 0 : jsy(e.serving),
    hostLost: e?.hostLost === !0,
    history: n.map(jsy)
  });
}
function jsy({
  identity: t,
  cause: e,
  since: n
}) {
  return new JEr({
    generation: t.generation,
    source: t.source,
    channel: t.channel,
    commit: t.commit,
    built: t.built,
    cause: e,
    sinceUnixMs: n
  });
}