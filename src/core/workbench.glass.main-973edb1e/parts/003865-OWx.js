function OWx(t) {
  let e;
  const n = () => t.isDark ? "fullscreen-ad-container--darkWorkbench" : "fullscreen-ad-container--lightWorkbench";
  return jn(() => {
    e?.focus();
    const i = r => {
      if (r.key === "Escape") {
        t.onDismiss();
        return;
      }
      r.key === "Enter" && e?.click(), r.stopPropagation(), r.preventDefault();
    };
    window.addEventListener("keydown", i, !0), Zn(() => window.removeEventListener("keydown", i, !0));
  }), (() => {
    var i = AWx(),
      r = i.firstChild,
      s = r.firstChild,
      o = s.firstChild,
      a = s.nextSibling,
      l = a.firstChild,
      c = l.firstChild;
    return i.addEventListener("click", () => t.onDismiss()), r.addEventListener("click", u => u.stopPropagation()), je(r, Ie(Bt, {
      get when() {
        return t.isDevOverride;
      },
      get children() {
        return Ie(dsy, {});
      }
    }), s), s.addEventListener("click", () => t.onDismiss()), je(l, Ie(Bt, {
      get when() {
        return t.title;
      },
      get children() {
        var u = EWx();
        return je(u, () => t.title), u;
      }
    }), c), je(l, Ie(Bt, {
      get when() {
        return t.description;
      },
      get children() {
        var u = IWx();
        return je(u, () => t.description), u;
      }
    }), c), je(c, Ie(Nu, {
      get each() {
        return t.secondaryButtons ?? [];
      },
      children: u => (() => {
        var d = RWx();
        return d.addEventListener("click", () => u.onClick()), je(d, () => u.text), d;
      })()
    }), null), je(c, Ie(Bt, {
      get when() {
        return t.primaryButton;
      },
      get children() {
        var u = xWx(),
          d = u.firstChild;
        return u.addEventListener("click", () => t.primaryButton?.onClick()), td(h => {
          e = h;
        }, u), je(u, () => t.primaryButton.text, d), u;
      }
    }), null), je(a, Ie(Bt, {
      get when() {
        return t.bannerUrl;
      },
      get children() {
        return Ie(LWx, {
          get url() {
            return t.bannerUrl;
          }
        });
      }
    }), null), Wn(u => {
      var d = `fullscreen-ad-container ${n()}`,
        h = t.gradient ? {
          "--fullscreen-ad-modal-gradient": t.gradient
        } : void 0,
        p = ni.asClassName(yt.close);
      return d !== u.e && Lr(r, u.e = d), u.t = Ka(r, h, u.t), p !== u.a && Lr(o, u.a = p), u;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), i;
  })();
}
v5c(), Nab(), E(), Fm(), _i(), SE(), Vo(), o_(), Fab();
var emu = ys(Lg.DARK);
function hsy() {
  const t = as(),
    e = Hp();
  e.set(emu, t.themeService.getColorTheme().type);
  const n = ja(e, emu),
    i = o => e.set(emu, o),
    r = t.themeService.onDidColorThemeChange(() => {
      i(t.themeService.getColorTheme().type);
    });
  Zn(() => r.dispose());
  const s = vt(() => she(n()));
  return {
    colorScheme: n,
    isDark: s
  };
}
var FWx = Ct("<div class=announcement-modal-decoration><img alt=Banner class=announcement-modal-image>"),
  BWx = Ct("<div class=announcement-modal-eyebrow>"),
  UWx = Ct("<h2 class=announcement-modal-title>"),
  oro = Ct("<div>"),
  psy = Ct('<div class="announcement-modal-button-secondary cursor-pointer">'),
  jWx = Ct("<div><button aria-label=Close><div></div></button><div class=announcement-modal-content><div><div class=announcement-modal-items></div></div><div class=announcement-modal-footer><div class=announcement-modal-footer-leading></div><div class=announcement-modal-footer-trailing-actions>"),
  $Wx = Ct("<div class=announcement-modal-section-icon>"),
  HWx = Ct("<div class=announcement-modal-section-title>"),
  WWx = Ct("<div class=announcement-modal-section-item><div class=announcement-modal-section-content><div class=announcement-modal-section-description>"),
  GWx = Ct('<svg width=20 height=20 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path fill=currentColor>'),
  qWx = bab,
  msy = p5c,
  fsy = ys(!0),
  gsy = ys(!0),
  vsy = ys(!0),
  _sy = ys("8px");
function bsy(t, e) {
  h5c(e, t.openerService, t.commandService);
}
function zWx(t) {
  const e = vt(() => t.ad.displayMode === iIr.MODAL);
  return Ie(Bt, {
    get when() {
      return e();
    },
    get fallback() {
      return Ie(KWx, t);
    },
    get children() {
      return Ie(VWx, t);
    }
  });
}
function VWx(t) {
  const e = Hp(),
    n = ja(e, fsy),
    i = h => {
      e.set(fsy, h);
    },
    r = as(),
    {
      isDark: s
    } = hsy(),
    o = vt(() => Lab(t.ad.modalDisplayConfig, s())),
    a = vt(() => ZGs(t.ad.header, s(), {
      adId: t.ad.id
    })),
    l = h => {
      r.analyticsService.trackEvent("in_app_ad.action_clicked", {
        adId: t.ad.id,
        variant: t.ad.analyticsVariant,
        buttonType: h,
        actionType: "dismiss"
      }), i(!1), t.onDismiss();
    },
    c = h => {
      const p = msy(h.action);
      r.analyticsService.trackEvent("in_app_ad.action_clicked", {
        adId: t.ad.id,
        variant: t.ad.analyticsVariant,
        buttonType: h.buttonType === oF.PRIMARY ? "primary" : "secondary",
        actionType: p,
        buttonText: h.text
      });
      const f = h.buttonType === oF.PRIMARY || p === "dismiss";
      bsy(r, h), f && (i(!1), t.onDismiss());
    },
    u = () => t.ad.id === JGs ? [] : (t.ad.buttons ?? []).filter(h => h.buttonType !== oF.PRIMARY),
    d = () => (t.ad.buttons ?? []).find(h => h.buttonType === oF.PRIMARY);
  return Ie(Bt, {
    get when() {
      return n();
    },
    get children() {
      return Ie(OWx, {
        get isDark() {
          return s();
        },
        get title() {
          return t.ad.content?.title;
        },
        get description() {
          return t.ad.modalDisplayConfig?.description;
        },
        get gradient() {
          return o() || void 0;
        },
        get bannerUrl() {
          return a() || void 0;
        },
        get isDevOverride() {
          return t.isDevOverride;
        },
        get primaryButton() {
          return Kr(() => !!d())() ? {
            text: d().text,
            onClick: () => c(d())
          } : void 0;
        },
        get secondaryButtons() {
          return u().map(h => ({
            text: h.text,
            onClick: () => h.action ? c(h) : l("secondary")
          }));
        },
        onDismiss: () => l("close")
      });
    }
  });
}
function KWx(t) {
  const e = Hp(),
    n = ja(e, gsy),
    i = _ => {
      e.set(gsy, _);
    },
    r = ja(e, vsy),
    s = _ => {
      e.set(vsy, _);
    },
    o = ja(e, _sy),
    a = _ => {
      e.set(_sy, _);
    },
    l = vt(() => t.ad.forceDarkCloseButton === !0),
    c = as(),
    {
      isDark: u
    } = hsy(),
    d = vt(() => ZGs(t.ad.header, u(), {
      adId: t.ad.id
    })),
    h = async (_ = "programmatic") => {
      _ === "close_button" && c.analyticsService.trackEvent("in_app_ad.action_clicked", {
        adId: t.ad.id,
        variant: t.ad.analyticsVariant,
        buttonType: "close",
        actionType: "dismiss"
      }), i(!1), t.onDismiss();
    },
    p = (_, b = !1) => {
      const y = qWx(_.buttonType),
        S = msy(_.action);
      c.analyticsService.trackEvent("in_app_ad.action_clicked", {
        adId: t.ad.id,
        variant: t.ad.analyticsVariant,
        buttonType: y,
        actionType: S,
        buttonText: _.text
      }), bsy(c, _), (b || S === "dismiss") && h("programmatic");
    };
  tu(() => {
    const _ = c.workbenchLayoutService,
      b = c.configurationService;
    let y;
    const S = () => {
      const k = _.isVisible("workbench.parts.statusbar", window);
      a(k ? "30px" : "8px");
    };
    S(), y = b.onDidChangeConfiguration(k => {
      k.affectsConfiguration("workbench.statusBar.visible") && S();
    }), requestAnimationFrame(() => {
      s(!1);
    }), Zn(() => {
      y?.dispose();
    });
  });
  const f = vt(() => t.ad.buttons?.find(_ => _.buttonType === oF.LEADING)),
    g = vt(() => !(t.ad.content?.sections || []).some(_ => QGs(_.iconSvg)));
  return Ie(Bt, {
    get when() {
      return n();
    },
    get children() {
      var _ = jWx(),
        b = _.firstChild,
        y = b.firstChild,
        S = b.nextSibling,
        k = S.firstChild,
        w = k.firstChild,
        T = k.nextSibling,
        I = T.firstChild,
        A = I.nextSibling;
      return je(_, Ie(Bt, {
        get when() {
          return t.isDevOverride;
        },
        get children() {
          return Ie(dsy, {});
        }
      }), b), b.addEventListener("click", () => h("close_button")), je(S, Ie(Bt, {
        get when() {
          return d();
        },
        get children() {
          var P = FWx(),
            M = P.firstChild;
          return So(M, "draggable", !1), Wn(() => So(M, "src", d())), P;
        }
      }), k), je(k, Ie(Bt, {
        get when() {
          return t.ad.content?.tag || t.ad.content?.title;
        },
        get children() {
          var P = oro();
          return je(P, Ie(Bt, {
            get when() {
              return t.ad.content?.tag;
            },
            get children() {
              var M = BWx();
              return je(M, () => t.ad.content?.tag), M;
            }
          }), null), je(P, Ie(Bt, {
            get when() {
              return t.ad.content?.title;
            },
            get children() {
              var M = UWx();
              return je(M, () => t.ad.content?.title), M;
            }
          }), null), Wn(() => Lr(P, `announcement-modal-title-container ${t.ad.content?.centerTitle ? "announcement-modal-title-centered" : ""}`)), P;
        }
      }), w), je(w, Ie(Nu, {
        get each() {
          return t.ad.content?.sections || [];
        },
        children: P => {
          const M = () => QGs(P.iconSvg),
            N = () => P.iconSvg ? Dab(P.iconSvg) : void 0;
          return (() => {
            var O = WWx(),
              U = O.firstChild,
              j = U.firstChild;
            return je(O, Ie(Bt, {
              get when() {
                return M();
              },
              get children() {
                var $ = $Wx();
                return je($, Ie(Bt, {
                  get when() {
                    return N();
                  },
                  get fallback() {
                    return (() => {
                      var H = GWx(),
                        W = H.firstChild;
                      return Wn(() => So(W, "d", P.iconSvg)), H;
                    })();
                  },
                  get children() {
                    var H = oro();
                    return Wn(() => Lr(H, ni.asClassName(N()))), H;
                  }
                })), $;
              }
            }), U), je(U, Ie(Bt, {
              get when() {
                return P.title || P.isBeta;
              },
              get children() {
                var $ = HWx();
                return je($, () => P.title, null), je($, Ie(Bt, {
                  get when() {
                    return P.isBeta;
                  },
                  get children() {
                    return Ie(S7s, {
                      type: "subtle",
                      text: "BETA",
                      size: "small"
                    });
                  }
                }), null), $;
              }
            }), j), je(j, () => P.description), O;
          })();
        }
      })), je(I, Ie(Bt, {
        get when() {
          return f();
        },
        get children() {
          var P = psy();
          return P.addEventListener("click", () => p(f())), je(P, () => f().text, null), je(P, Ie(Bt, {
            get when() {
              return f().action?.case === "externalUrl";
            },
            get children() {
              var M = oro();
              return Wn(() => Lr(M, `${ni.asClassName(yt.linkExternal)} !text-[14px]`)), M;
            }
          }), null), P;
        }
      })), je(A, Ie(Nu, {
        get each() {
          return [...(t.ad.buttons || []).filter(M => M.buttonType !== oF.LEADING)].sort((M, N) => M.buttonType === oF.PRIMARY ? 1 : -1);
        },
        children: P => Ie(Bt, {
          get when() {
            return P.buttonType === oF.PRIMARY;
          },
          get fallback() {
            return (() => {
              var M = psy();
              return M.addEventListener("click", () => p(P)), je(M, () => P.text, null), je(M, Ie(Bt, {
                get when() {
                  return P.action?.case === "externalUrl";
                },
                get children() {
                  var N = oro();
                  return Wn(() => Lr(N, `${ni.asClassName(yt.linkExternal)} !text-[14px]`)), N;
                }
              }), null), M;
            })();
          },
          get children() {
            return Ie(dl, {
              class: "announcement-modal-button-primary",
              onClick: () => p(P, !0),
              get children() {
                return P.text;
              }
            });
          }
        })
      })), Wn(P => {
        var M = `announcement-modal-container cursor-bg-glass cursor-box-shadow-lg ${r() ? "modal-enter-active" : ""}`,
          N = o(),
          O = `announcement-modal-close-button ${l() ? "announcement-modal-close-button--dark" : ""}`,
          U = ni.asClassName(yt.close),
          j = `announcement-modal-body ${g() ? "announcement-modal-body--no-section-icons" : ""}`;
        return M !== P.e && Lr(_, P.e = M), N !== P.t && ((P.t = N) != null ? _.style.setProperty("bottom", N) : _.style.removeProperty("bottom")), O !== P.a && Lr(b, P.a = O), U !== P.o && Lr(y, P.o = U), j !== P.i && Lr(k, P.i = j), P;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0,
        i: void 0
      }), _;
    }
  });
}
b5c();
var tmu = ys(null),
  nmu = ys(!1);
function YWx() {
  const t = as(),
    e = Hp();
  e.set(tmu, null), e.set(nmu, !1);
  const n = ja(e, tmu),
    i = c => e.set(tmu, c),
    r = ja(e, nmu),
    s = c => e.set(nmu, c),
    o = t.workbenchEnvironmentService.isGlass === !0;
  let a;
  tu(() => {
    o || (a = t.instantiationService.createInstance(mpt), a.onAdReady(() => {
      i(a.currentAd), s(a.isCurrentAdDevOverride);
    }), a.onAdDismissed(() => {
      i(null), s(!1);
    }), a.currentAd !== null && (i(a.currentAd), s(a.isCurrentAdDevOverride)), Zn(() => a?.dispose()));
  });
  const l = () => {
    a?.dismiss();
  };
  return Ie(Bt, {
    get when() {
      return n();
    },
    get children() {
      return Ie(zWx, {
        get ad() {
          return n();
        },
        get isDevOverride() {
          return r();
        },
        onDismiss: l
      });
    }
  });
}
SJt(), nx(), W1(), mRl(), jDi(), m9e(), nut(), u5(), E(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), Mu(), vs(), Vo(), o_(), u5();
var XWx = Ct('<div><div><span>Invite team members</span></div><div><div>Invite link</div><div><input type=text readonly></div></div><div><div>Invite by email</div><div><input type=email placeholder="Email, comma separated">'),
  ysy = ys(!1),
  Ssy = ys(""),
  ksy = ys(!1),
  wsy = ys(null),
  Csy = ys(!0),
  QWx = t => {
    const e = as(),
      n = Hp(),
      i = ja(n, ysy),
      r = S => n.set(ysy, S),
      s = ja(n, Ssy),
      o = S => n.set(Ssy, S),
      a = S => /\S+@\S+\.\S+/.test(S),
      l = ja(n, ksy),
      c = S => n.set(ksy, S);
    let u;
    jn(() => {
      l() && (clearTimeout(u), u = setTimeout(() => {
        c(!1);
      }, 2e3));
    }), Zn(() => clearTimeout(u));
    const d = e.cursorAuthenticationService.getTeamId(),
      h = async S => {
        await (await e.cursorAuthenticationService.dashboardClient()).sendTeamInvite({
          teamId: d,
          email: S,
          role: k2.MEMBER
        });
      },
      p = ja(n, wsy),
      f = S => n.set(wsy, S);
    jn(() => {
      (async () => {
        const w = await (await e.cursorAuthenticationService.dashboardClient()).getTeamInviteLink({
          teamId: d
        });
        w.inviteLink ? f(w.inviteLink) : console.error("Failed to fetch invite link");
      })();
    });
    const g = async () => {
        r(!0);
        const S = s().split(",").map(w => w.trim()).filter(w => a(w)),
          k = Date.now();
        await Promise.all(S.map(w => h(w))), Date.now() - k < 200 && (await new Promise(w => setTimeout(w, 200 - (Date.now() - k)))), e.analyticsService.trackEvent("ide_settings.team_invite.invites_sent", {
          source: "invite_modal",
          email_count: S.length,
          recipient_emails: S.join(",")
        }), r(!1), t.setShowInvite(!1);
      },
      _ = ja(n, Csy),
      b = S => n.set(Csy, S);
    jn(() => {
      const S = s();
      b(!a(S));
    });
    const y = {
      value: void 0
    };
    return jn(() => {
      setTimeout(() => {
        y.value && y.value.focus();
      }, 100);
    }), (() => {
      var S = XWx(),
        k = S.firstChild,
        w = k.firstChild,
        T = k.nextSibling,
        I = T.firstChild,
        A = I.nextSibling,
        P = A.firstChild,
        M = T.nextSibling,
        N = M.firstChild,
        O = N.nextSibling,
        U = O.firstChild;
      return S.style.setProperty("background-color", "var(--vscode-editor-background)"), S.style.setProperty("border-radius", "6px"), S.style.setProperty("padding", "16px"), S.style.setProperty("color", "var(--vscode-editor-foreground)"), S.style.setProperty("width", "auto"), S.style.setProperty("min-width", "500px"), S.style.setProperty("position", "relative"), S.style.setProperty("display", "flex"), S.style.setProperty("flex-direction", "column"), S.style.setProperty("gap", "16px"), k.style.setProperty("font-size", "14px"), k.style.setProperty("display", "flex"), k.style.setProperty("align-items", "center"), k.style.setProperty("justify-content", "space-between"), w.style.setProperty("font-weight", "bold"), je(k, Ie(Xp, {
        title: "",
        get codicon() {
          return yt.close;
        },
        type: "secondary",
        onClick: () => t.setShowInvite(!1),
        style: {
          padding: 0
        },
        codiconStyle: {
          width: "14px",
          height: "14px",
          display: "flex",
          "align-items": "center",
          "justify-content": "center"
        }
      }), null), I.style.setProperty("margin-bottom", "8px"), I.style.setProperty("font-size", "12px"), A.style.setProperty("display", "flex"), A.style.setProperty("align-items", "center"), A.style.setProperty("gap", "8px"), A.style.setProperty("user-select", "none"), P.style.setProperty("flex-grow", "1"), P.style.setProperty("padding", "8px 10px"), P.style.setProperty("border-radius", "4px"), P.style.setProperty("border", "1px solid var(--vscode-settings-dropdownBorder)"), P.style.setProperty("user-select", "none"), P.style.setProperty("background-color", "var(--vscode-input-background)"), P.style.setProperty("color", "var(--vscode-input-foreground)"), P.style.setProperty("font-size", "12px"), P.style.setProperty("outline", "none"), je(A, Ie(Xp, {
        title: "Copy link",
        type: "primary",
        get codicon() {
          return l() ? yt.check : yt.copy;
        },
        get disabled() {
          return !p();
        },
        onClick: () => {
          p() && (e.clipboardService.writeText(p() ?? ""), c(!0), e.analyticsService.trackEvent("ide_settings.team_invite.link_copied", {
            source: "invite_modal"
          }));
        },
        style: {
          "border-radius": "4px",
          width: "110px",
          padding: "6px 0px"
        }
      }), null), N.style.setProperty("margin-bottom", "8px"), N.style.setProperty("font-size", "12px"), O.style.setProperty("display", "flex"), O.style.setProperty("align-items", "center"), O.style.setProperty("gap", "8px"), U.addEventListener("change", j => o(j.target.value)), U.addEventListener("keyup", () => {
        y.value && y.value.value && o(y.value.value);
      }), U.addEventListener("keydown", j => {
        j.key === "Enter" && !_() && g();
      }), td(j => {
        y.value = j;
      }, U), U.style.setProperty("flex-grow", "1"), U.style.setProperty("padding", "8px 10px"), U.style.setProperty("border-radius", "4px"), U.style.setProperty("border", "1px solid var(--vscode-settings-dropdownBorder)"), U.style.setProperty("background-color", "var(--vscode-input-background)"), U.style.setProperty("font-size", "12px"), U.style.setProperty("color", "var(--vscode-input-foreground)"), U.style.setProperty("outline", "none"), je(O, Ie(Xp, {
        title: "Send invite",
        get codicon() {
          return i() ? yt.loading : yt.arrowRight;
        },
        onClick: async () => {
          g();
        },
        style: {
          padding: "6px 0px",
          width: "110px",
          "border-radius": "4px"
        },
        get disabled() {
          return _();
        }
      }), null), Wn(() => P.value = p() ?? "Loading..."), S;
    })();
  };
E(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), na(), Xk(), Hm(), HNi(), Vo(), nut(), nMn();
var Tsy = Ct("<i>"),
  ZWx = Ct("<div><div><h2>Upgrade Your Plan</h2><p>Choose the plan that works best for you</p></div><div></div><div><button>Cancel</button><button>"),
  JWx = Ct("<div>Recommended"),
  eGx = Ct("<div>Free <!> Day Trial"),
  tGx = Ct("<div> Day<!> Left"),
  nGx = Ct("<div><div><h3></h3></div><div><span></span><span></span></div><p></p><ul>"),
  iGx = Ct("<li><span>\u2713</span><span>"),
  aro = [{
    id: "pro",
    name: "Pro",
    membershipType: Ur.PRO,
    price: "$20",
    priceFrequency: "/month",
    description: "Great for individual developers",
    features: ["Extended limits on Agent", "Unlimited Tab completions", "Cloud Agents", "Maximum context windows"]
  }, {
    id: "pro_plus",
    name: "Pro+",
    membershipType: Ur.PRO_PLUS,
    price: "$60",
    priceFrequency: "/month",
    description: "More power for demanding projects",
    features: ["3x usage limits on Agent", "Generous limits for Grok & Composer", "Access to Grok Bot"]
  }, {
    id: "ultra",
    name: "Ultra",
    membershipType: Ur.ULTRA,
    price: "$200",
    priceFrequency: "/month",
    description: "Maximum power and flexibility",
    features: ["20x usage limits on Agent", "Access to Grok Bot", "Priority access to new features"],
    recommended: !0
  }],
  rGx = () => {
    const t = as(),
      e = xC(t.uiOverlayService.subscriptionTiersModal),
      n = () => {
        t.uiOverlayService.closeSubscriptionTiersModal();
      },
      {
        membershipType: i,
        subscriptionStatus: r
      } = $Ni(),
      [s] = mtt(() => [i(), r()], async () => await t.cursorAuthenticationService.getStripeProfile()),
      o = vt(() => s()?.daysRemainingOnTrial),
      a = vt(() => s()?.trialLengthDays ?? 14),
      l = vt(() => !1),
      c = vt(() => r() === "trialing" || i() === Ur.FREE_TRIAL),
      u = vt(() => {
        const A = i(),
          P = c(),
          M = A === Ur.FREE,
          N = [];
        return (M || A === Ur.FREE_TRIAL || P && A === Ur.PRO) && N.push(aro.find(j => j.id === "pro")), (M || A === Ur.FREE_TRIAL || A === Ur.PRO || A === Ur.PRO_PLUS && P) && N.push(aro.find(j => j.id === "pro_plus")), N.push(aro.find(j => j.id === "ultra")), N;
      }),
      d = () => {
        const A = u();
        return i() === Ur.FREE && A.find(O => O.id === "pro") ? "pro" : A.find(N => N.id === "ultra") ? "ultra" : A[A.length - 1]?.id || "ultra";
      },
      [h, p] = Yt(d());
    jn(() => {
      const A = u(),
        P = h();
      A.find(M => M.id === P) || p(d());
    });
    const f = A => {
        const P = i();
        return c() ? A === "pro" && (P === Ur.FREE_TRIAL || P === Ur.PRO) || A === "pro_plus" && P === Ur.PRO_PLUS : !1;
      },
      g = A => {
        const P = i();
        return c() || P !== Ur.FREE ? !1 : l() ? A === "pro" : !1;
      },
      _ = A => i() !== Ur.FREE ? A === "ultra" : A === "pro",
      b = (A, P) => {
        t.openerService.open(t.cursorCredsService.upgradeToPlanOrGetUrl(A, P), {
          openExternal: !0
        }), n();
      },
      [y, S] = Yt(!1),
      k = async () => {
        const A = h(),
          P = g(A);
        S(!0);
        try {
          if (P) {
            b(A, !0);
            return;
          }
          await nXt(A, {
            cursorAuthenticationService: t.cursorAuthenticationService,
            uiOverlayService: t.uiOverlayService
          }, M => b(M, P)), n();
        } catch (M) {
          console.error("Error during upgrade:", M), b(A, P);
        } finally {
          S(!1);
        }
      },
      w = vt(() => u().length),
      T = vt(() => {
        const A = h(),
          P = aro.find(M => M.id === A)?.name;
        return f(A) ? `Start ${P} now` : g(A) ? "Start free trial" : `Upgrade to ${P}`;
      }),
      I = vt(() => yt.rocket);
    return Ie(Bt, {
      get when() {
        return e();
      },
      get children() {
        return Ie(rDe, {
          closeModal: n,
          backOpacity: .3,
          xOpacity: .5,
          disableClickOff: !1,
          center: !0,
          disableX: !1,
          extras: {
            style: {
              width: "900px",
              "max-width": "90vw",
              padding: "24px",
              "max-height": "90vh",
              overflow: "auto"
            }
          },
          get children() {
            var A = ZWx(),
              P = A.firstChild,
              M = P.firstChild,
              N = M.nextSibling,
              O = P.nextSibling,
              U = O.nextSibling,
              j = U.firstChild,
              $ = j.nextSibling;
            return A.style.setProperty("display", "flex"), A.style.setProperty("flex-direction", "column"), A.style.setProperty("gap", "20px"), P.style.setProperty("display", "flex"), P.style.setProperty("flex-direction", "column"), P.style.setProperty("gap", "8px"), P.style.setProperty("text-align", "center"), M.style.setProperty("font-size", "24px"), M.style.setProperty("font-weight", "600"), M.style.setProperty("margin", "0"), M.style.setProperty("color", "var(--vscode-foreground)"), N.style.setProperty("font-size", "14px"), N.style.setProperty("margin", "0"), N.style.setProperty("margin-top", "4px"), N.style.setProperty("color", "var(--vscode-descriptionForeground)"), O.style.setProperty("display", "grid"), O.style.setProperty("gap", "16px"), O.style.setProperty("margin-top", "8px"), O.style.setProperty("width", "100%"), je(O, Ie(Nu, {
              get each() {
                return u();
              },
              children: H => {
                const W = () => h() === H.id,
                  z = () => f(H.id),
                  K = () => z() ? `${H.name} Trial` : H.name;
                return (() => {
                  var G = nGx(),
                    Y = G.firstChild,
                    Q = Y.firstChild,
                    X = Y.nextSibling,
                    ee = X.firstChild,
                    te = ee.nextSibling,
                    ie = X.nextSibling,
                    re = ie.nextSibling;
                  return G.addEventListener("mouseleave", se => {
                    W() || (se.currentTarget.style.borderColor = "var(--vscode-input-border)");
                  }), G.addEventListener("mouseenter", se => {
                    W() || (se.currentTarget.style.borderColor = "var(--vscode-button-secondaryBackground)");
                  }), G.addEventListener("click", () => p(H.id)), G.style.setProperty("position", "relative"), G.style.setProperty("flex", "1"), G.style.setProperty("min-width", "0"), G.style.setProperty("padding", "20px"), G.style.setProperty("border-radius", "8px"), G.style.setProperty("cursor", "pointer"), G.style.setProperty("transition", "all 0.2s ease"), G.style.setProperty("display", "flex"), G.style.setProperty("flex-direction", "column"), G.style.setProperty("gap", "12px"), je(G, Ie(Bt, {
                    get when() {
                      return Kr(() => !z() && !g(H.id))() && _(H.id);
                    },
                    get children() {
                      var se = JWx();
                      return se.style.setProperty("position", "absolute"), se.style.setProperty("top", "-10px"), se.style.setProperty("right", "16px"), se.style.setProperty("background-color", "var(--vscode-button-background)"), se.style.setProperty("color", "var(--vscode-button-foreground)"), se.style.setProperty("padding", "4px 12px"), se.style.setProperty("border-radius", "12px"), se.style.setProperty("font-size", "11px"), se.style.setProperty("font-weight", "600"), se.style.setProperty("text-transform", "uppercase"), se.style.setProperty("letter-spacing", "0.5px"), se;
                    }
                  }), Y), je(G, Ie(Bt, {
                    get when() {
                      return g(H.id);
                    },
                    get children() {
                      var se = eGx(),
                        oe = se.firstChild,
                        le = oe.nextSibling,
                        ce = le.nextSibling;
                      return se.style.setProperty("position", "absolute"), se.style.setProperty("top", "-10px"), se.style.setProperty("right", "16px"), se.style.setProperty("background-color", "var(--vscode-button-background)"), se.style.setProperty("color", "var(--vscode-button-foreground)"), se.style.setProperty("padding", "4px 12px"), se.style.setProperty("border-radius", "12px"), se.style.setProperty("font-size", "11px"), se.style.setProperty("font-weight", "600"), se.style.setProperty("text-transform", "uppercase"), se.style.setProperty("letter-spacing", "0.5px"), je(se, a, le), se;
                    }
                  }), Y), Y.style.setProperty("display", "flex"), Y.style.setProperty("align-items", "center"), Y.style.setProperty("gap", "8px"), Q.style.setProperty("font-size", "18px"), Q.style.setProperty("font-weight", "600"), Q.style.setProperty("margin", "0"), Q.style.setProperty("color", "var(--vscode-foreground)"), je(Q, K), je(Y, Ie(Bt, {
                    get when() {
                      return Kr(() => !!z())() && o() !== void 0;
                    },
                    get children() {
                      var se = tGx(),
                        oe = se.firstChild,
                        le = oe.nextSibling,
                        ce = le.nextSibling;
                      return se.style.setProperty("background-color", "var(--vscode-input-border)"), se.style.setProperty("color", "var(--vscode-descriptionForeground)"), se.style.setProperty("padding", "2px 8px"), se.style.setProperty("border-radius", "8px"), se.style.setProperty("font-size", "10px"), se.style.setProperty("font-weight", "500"), se.style.setProperty("white-space", "nowrap"), je(se, o, oe), je(se, () => o() !== 1 ? "s" : "", le), se;
                    }
                  }), null), X.style.setProperty("display", "flex"), X.style.setProperty("align-items", "baseline"), X.style.setProperty("gap", "4px"), ee.style.setProperty("font-size", "28px"), ee.style.setProperty("font-weight", "700"), ee.style.setProperty("color", "var(--vscode-foreground)"), je(ee, () => H.price), te.style.setProperty("font-size", "14px"), te.style.setProperty("color", "var(--vscode-descriptionForeground)"), te.style.setProperty("transform", "translateY(-2px)"), je(te, () => H.priceFrequency), ie.style.setProperty("font-size", "13px"), ie.style.setProperty("margin", "0"), ie.style.setProperty("color", "var(--vscode-descriptionForeground)"), je(ie, () => H.description), re.style.setProperty("list-style", "none"), re.style.setProperty("padding", "0"), re.style.setProperty("margin", "8px 0 0 0"), re.style.setProperty("display", "flex"), re.style.setProperty("flex-direction", "column"), re.style.setProperty("gap", "4px"), je(re, Ie(Nu, {
                    get each() {
                      return H.features;
                    },
                    children: se => (() => {
                      var oe = iGx(),
                        le = oe.firstChild,
                        ce = le.nextSibling;
                      return oe.style.setProperty("display", "flex"), oe.style.setProperty("align-items", "flex-start"), oe.style.setProperty("gap", "8px"), oe.style.setProperty("font-size", "12px"), oe.style.setProperty("color", "var(--vscode-foreground)"), le.style.setProperty("flex-shrink", "0"), je(ce, se), oe;
                    })()
                  })), Wn(se => {
                    var oe = W() ? "2px solid var(--vscode-button-background)" : "2px solid var(--vscode-input-border)",
                      le = W() ? "var(--vscode-input-background)" : "transparent",
                      ce = z() && o() !== void 0 ? "0px" : "2px";
                    return oe !== se.e && ((se.e = oe) != null ? G.style.setProperty("border", oe) : G.style.removeProperty("border")), le !== se.t && ((se.t = le) != null ? G.style.setProperty("background-color", le) : G.style.removeProperty("background-color")), ce !== se.a && ((se.a = ce) != null ? X.style.setProperty("margin-top", ce) : X.style.removeProperty("margin-top")), se;
                  }, {
                    e: void 0,
                    t: void 0,
                    a: void 0
                  }), G;
                })();
              }
            })), U.style.setProperty("display", "flex"), U.style.setProperty("justify-content", "flex-end"), U.style.setProperty("gap", "12px"), U.style.setProperty("margin-top", "8px"), j.addEventListener("click", n), j.style.setProperty("padding", "10px 20px"), j.style.setProperty("border-radius", "6px"), j.style.setProperty("border", "1px solid var(--vscode-input-border)"), j.style.setProperty("background-color", "transparent"), j.style.setProperty("color", "var(--vscode-foreground)"), j.style.setProperty("cursor", "pointer"), j.style.setProperty("font-size", "14px"), j.style.setProperty("font-weight", "500"), $.addEventListener("click", k), $.style.setProperty("padding", "10px 24px"), $.style.setProperty("border-radius", "6px"), $.style.setProperty("border", "none"), $.style.setProperty("background-color", "var(--vscode-button-background)"), $.style.setProperty("color", "var(--vscode-button-foreground)"), $.style.setProperty("font-size", "14px"), $.style.setProperty("font-weight", "500"), $.style.setProperty("display", "flex"), $.style.setProperty("align-items", "center"), $.style.setProperty("gap", "6px"), je($, Ie(Bt, {
              get when() {
                return !y();
              },
              get children() {
                var H = Tsy();
                return Wn(() => Lr(H, ni.asClassName(I()))), H;
              }
            }), null), je($, Ie(Bt, {
              get when() {
                return y();
              },
              get children() {
                var H = Tsy();
                return H.style.setProperty("animation", "spin 1s linear infinite"), Wn(() => Lr(H, ni.asClassName(yt.loading))), H;
              }
            }), null), je($, (() => {
              var H = Kr(() => !!y());
              return () => H() ? "Processing..." : T();
            })(), null), Wn(H => {
              var W = `repeat(${w()}, 1fr)`,
                z = y(),
                K = y() ? "not-allowed" : "pointer",
                G = y() ? "0.7" : "1";
              return W !== H.e && ((H.e = W) != null ? O.style.setProperty("grid-template-columns", W) : O.style.removeProperty("grid-template-columns")), z !== H.t && ($.disabled = H.t = z), K !== H.a && ((H.a = K) != null ? $.style.setProperty("cursor", K) : $.style.removeProperty("cursor")), G !== H.o && ((H.o = G) != null ? $.style.setProperty("opacity", G) : $.style.removeProperty("opacity")), H;
            }, {
              e: void 0,
              t: void 0,
              a: void 0,
              o: void 0
            }), A;
          }
        });
      }
    });
  };
E(), ut(), ut(), ut(), ut(), ut(), _i(), Rt(), vs(), Xk(), mI(), Vo(), u5(), nut();
var sGx = Ct("<span>"),
  oGx = Ct('<div><div><span class="cursor-icon ui-icon"aria-hidden=true></span><span aria-hidden=true>\xB7\xB7\xB7</span><span class="cursor-icon ui-icon"aria-hidden=true></span></div><div></div><div>Let your agents draft pull requests, debug CI, and work in the cloud.'),
  aGx = ane("github"),
  lGx = ane("cursor-logo");