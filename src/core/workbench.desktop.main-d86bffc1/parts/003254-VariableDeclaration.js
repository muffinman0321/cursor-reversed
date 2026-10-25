var zcw = Et('<div><div><span>Invite team members</span></div><div><div>Invite link</div><div><input type=text readonly></div></div><div><div>Invite by email</div><div><input type=email placeholder="Email, comma separated">'),
  Qjm = To(!1),
  Jjm = To(""),
  eVm = To(!1),
  tVm = To(null),
  nVm = To(!0),
  Kcw = e => {
    const t = xr(),
      n = Ug(),
      i = $a(n, Qjm),
      r = E => n.set(Qjm, E),
      s = $a(n, Jjm),
      o = E => n.set(Jjm, E),
      a = E => /\S+@\S+\.\S+/.test(E),
      c = $a(n, eVm),
      l = E => n.set(eVm, E);
    let u;
    sn(() => {
      c() && (clearTimeout(u), u = setTimeout(() => {
        l(!1);
      }, 2e3));
    }), Rn(() => clearTimeout(u));
    const h = t.cursorAuthenticationService.getTeamId(),
      p = async E => {
        await (await t.cursorAuthenticationService.dashboardClient()).sendTeamInvite({
          teamId: h,
          email: E,
          role: cL.MEMBER
        });
      },
      g = $a(n, tVm),
      f = E => n.set(tVm, E);
    sn(() => {
      (async () => {
        const A = await (await t.cursorAuthenticationService.dashboardClient()).getTeamInviteLink({
          teamId: h
        });
        A.inviteLink ? f(A.inviteLink) : console.error("Failed to fetch invite link");
      })();
    });
    const v = async () => {
        r(!0);
        const E = s().split(",").map(A => A.trim()).filter(A => a(A)),
          x = Date.now();
        await Promise.all(E.map(A => p(A))), Date.now() - x < 200 && (await new Promise(A => setTimeout(A, 200 - (Date.now() - x)))), t.analyticsService.trackEvent("ide_settings.team_invite.invites_sent", {
          source: "invite_modal",
          email_count: E.length,
          recipient_emails: E.join(",")
        }), r(!1), e.setShowInvite(!1);
      },
      b = $a(n, nVm),
      y = E => n.set(nVm, E);
    sn(() => {
      const E = s();
      y(!a(E));
    });
    const w = {
      value: void 0
    };
    return sn(() => {
      setTimeout(() => {
        w.value && w.value.focus();
      }, 100);
    }), (() => {
      var E = zcw(),
        x = E.firstChild,
        A = x.firstChild,
        M = x.nextSibling,
        D = M.firstChild,
        L = D.nextSibling,
        O = L.firstChild,
        F = M.nextSibling,
        H = F.firstChild,
        B = H.nextSibling,
        G = B.firstChild;
      return E.style.setProperty("background-color", "var(--vscode-editor-background)"), E.style.setProperty("border-radius", "6px"), E.style.setProperty("padding", "16px"), E.style.setProperty("color", "var(--vscode-editor-foreground)"), E.style.setProperty("width", "auto"), E.style.setProperty("min-width", "500px"), E.style.setProperty("position", "relative"), E.style.setProperty("display", "flex"), E.style.setProperty("flex-direction", "column"), E.style.setProperty("gap", "16px"), x.style.setProperty("font-size", "14px"), x.style.setProperty("display", "flex"), x.style.setProperty("align-items", "center"), x.style.setProperty("justify-content", "space-between"), A.style.setProperty("font-weight", "bold"), Fe(x, _e(S0, {
        title: "",
        get codicon() {
          return Oe.close;
        },
        type: "secondary",
        onClick: () => e.setShowInvite(!1),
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
      }), null), D.style.setProperty("margin-bottom", "8px"), D.style.setProperty("font-size", "12px"), L.style.setProperty("display", "flex"), L.style.setProperty("align-items", "center"), L.style.setProperty("gap", "8px"), L.style.setProperty("user-select", "none"), O.style.setProperty("flex-grow", "1"), O.style.setProperty("padding", "8px 10px"), O.style.setProperty("border-radius", "4px"), O.style.setProperty("border", "1px solid var(--vscode-settings-dropdownBorder)"), O.style.setProperty("user-select", "none"), O.style.setProperty("background-color", "var(--vscode-input-background)"), O.style.setProperty("color", "var(--vscode-input-foreground)"), O.style.setProperty("font-size", "12px"), O.style.setProperty("outline", "none"), Fe(L, _e(S0, {
        title: "Copy link",
        type: "primary",
        get codicon() {
          return c() ? Oe.check : Oe.copy;
        },
        get disabled() {
          return !g();
        },
        onClick: () => {
          g() && (t.clipboardService.writeText(g() ?? ""), l(!0), t.analyticsService.trackEvent("ide_settings.team_invite.link_copied", {
            source: "invite_modal"
          }));
        },
        style: {
          "border-radius": "4px",
          width: "110px",
          padding: "6px 0px"
        }
      }), null), H.style.setProperty("margin-bottom", "8px"), H.style.setProperty("font-size", "12px"), B.style.setProperty("display", "flex"), B.style.setProperty("align-items", "center"), B.style.setProperty("gap", "8px"), G.addEventListener("change", j => o(j.target.value)), G.addEventListener("keyup", () => {
        w.value && w.value.value && o(w.value.value);
      }), G.addEventListener("keydown", j => {
        j.key === "Enter" && !b() && v();
      }), ou(j => {
        w.value = j;
      }, G), G.style.setProperty("flex-grow", "1"), G.style.setProperty("padding", "8px 10px"), G.style.setProperty("border-radius", "4px"), G.style.setProperty("border", "1px solid var(--vscode-settings-dropdownBorder)"), G.style.setProperty("background-color", "var(--vscode-input-background)"), G.style.setProperty("font-size", "12px"), G.style.setProperty("color", "var(--vscode-input-foreground)"), G.style.setProperty("outline", "none"), Fe(B, _e(S0, {
        title: "Send invite",
        get codicon() {
          return i() ? Oe.loading : Oe.arrowRight;
        },
        onClick: async () => {
          v();
        },
        style: {
          padding: "6px 0px",
          width: "110px",
          "border-radius": "4px"
        },
        get disabled() {
          return b();
        }
      }), null), Dn(() => O.value = g() ?? "Loading..."), E;
    })();
  };
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), Ar(), Yy(), qp(), ho(), ZYt();
var iVm = Et("<i>"),
  Ycw = Et("<div><div><h2>Upgrade Your Plan</h2><p>Choose the plan that works best for you</p></div><div></div><div><button>Cancel</button><button>"),
  Xcw = Et("<div>Recommended"),
  Zcw = Et("<div>Free <!> Day Trial"),
  Qcw = Et("<div> Day<!> Left"),
  Jcw = Et("<div><div><h3></h3></div><div><span></span><span></span></div><p></p><ul>"),
  elw = Et("<li><span>\u2713</span><span>"),
  pDr = [{
    id: "pro",
    name: "Pro",
    membershipType: Ji.PRO,
    price: "$20",
    priceFrequency: "/month",
    description: "Great for individual developers",
    features: ["Extended limits on Agent", "Unlimited Tab completions", "Cloud Agents", "Maximum context windows"]
  }, {
    id: "pro_plus",
    name: "Pro+",
    membershipType: Ji.PRO_PLUS,
    price: "$60",
    priceFrequency: "/month",
    description: "More power for demanding projects",
    features: ["3x usage limits on Agent", "Generous limits for Grok & Composer", "Access to Grok Bot"]
  }, {
    id: "ultra",
    name: "Ultra",
    membershipType: Ji.ULTRA,
    price: "$200",
    priceFrequency: "/month",
    description: "Maximum power and flexibility",
    features: ["20x usage limits on Agent", "Access to Grok Bot", "Priority access to new features"],
    recommended: !0
  }],
  tlw = () => {
    const e = xr(),
      t = Bk(e.uiOverlayService.subscriptionTiersModal),
      n = () => {
        e.uiOverlayService.closeSubscriptionTiersModal();
      },
      {
        membershipType: i,
        subscriptionStatus: r
      } = xjn(),
      [s] = KYe(() => [i(), r()], async () => await e.cursorAuthenticationService.getStripeProfile()),
      o = He(() => s()?.daysRemainingOnTrial),
      a = He(() => s()?.trialLengthDays ?? 14),
      c = He(() => !1),
      l = He(() => r() === "trialing" || i() === Ji.FREE_TRIAL),
      u = He(() => {
        const L = i(),
          O = l(),
          F = L === Ji.FREE,
          H = [];
        return (F || L === Ji.FREE_TRIAL || O && L === Ji.PRO) && H.push(pDr.find(j => j.id === "pro")), (F || L === Ji.FREE_TRIAL || L === Ji.PRO || L === Ji.PRO_PLUS && O) && H.push(pDr.find(j => j.id === "pro_plus")), H.push(pDr.find(j => j.id === "ultra")), H;
      }),
      h = () => {
        const L = u();
        return i() === Ji.FREE && L.find(B => B.id === "pro") ? "pro" : L.find(H => H.id === "ultra") ? "ultra" : L[L.length - 1]?.id || "ultra";
      },
      [p, g] = $t(h());
    sn(() => {
      const L = u(),
        O = p();
      L.find(F => F.id === O) || g(h());
    });
    const f = L => {
        const O = i();
        return l() ? L === "pro" && (O === Ji.FREE_TRIAL || O === Ji.PRO) || L === "pro_plus" && O === Ji.PRO_PLUS : !1;
      },
      v = L => {
        const O = i();
        return l() || O !== Ji.FREE ? !1 : c() ? L === "pro" : !1;
      },
      b = L => i() !== Ji.FREE ? L === "ultra" : L === "pro",
      y = (L, O) => {
        e.openerService.open(e.cursorCredsService.upgradeToPlanOrGetUrl(L, O), {
          openExternal: !0
        }), n();
      },
      [w, E] = $t(!1),
      x = async () => {
        const L = p(),
          O = v(L);
        E(!0);
        try {
          if (O) {
            y(L, !0);
            return;
          }
          await oEt(L, {
            cursorAuthenticationService: e.cursorAuthenticationService,
            uiOverlayService: e.uiOverlayService
          }, F => y(F, O)), n();
        } catch (F) {
          console.error("Error during upgrade:", F), y(L, O);
        } finally {
          E(!1);
        }
      },
      A = He(() => u().length),
      M = He(() => {
        const L = p(),
          O = pDr.find(F => F.id === L)?.name;
        return f(L) ? `Start ${O} now` : v(L) ? "Start free trial" : `Upgrade to ${O}`;
      }),
      D = He(() => Oe.rocket);
    return _e(Dt, {
      get when() {
        return t();
      },
      get children() {
        return _e(VIe, {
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
            var L = Ycw(),
              O = L.firstChild,
              F = O.firstChild,
              H = F.nextSibling,
              B = O.nextSibling,
              G = B.nextSibling,
              j = G.firstChild,
              q = j.nextSibling;
            return L.style.setProperty("display", "flex"), L.style.setProperty("flex-direction", "column"), L.style.setProperty("gap", "20px"), O.style.setProperty("display", "flex"), O.style.setProperty("flex-direction", "column"), O.style.setProperty("gap", "8px"), O.style.setProperty("text-align", "center"), F.style.setProperty("font-size", "24px"), F.style.setProperty("font-weight", "600"), F.style.setProperty("margin", "0"), F.style.setProperty("color", "var(--vscode-foreground)"), H.style.setProperty("font-size", "14px"), H.style.setProperty("margin", "0"), H.style.setProperty("margin-top", "4px"), H.style.setProperty("color", "var(--vscode-descriptionForeground)"), B.style.setProperty("display", "grid"), B.style.setProperty("gap", "16px"), B.style.setProperty("margin-top", "8px"), B.style.setProperty("width", "100%"), Fe(B, _e(Nm, {
              get each() {
                return u();
              },
              children: z => {
                const Y = () => p() === z.id,
                  Z = () => f(z.id),
                  X = () => Z() ? `${z.name} Trial` : z.name;
                return (() => {
                  var K = Jcw(),
                    Q = K.firstChild,
                    te = Q.firstChild,
                    ee = Q.nextSibling,
                    ne = ee.firstChild,
                    oe = ne.nextSibling,
                    ce = ee.nextSibling,
                    le = ce.nextSibling;
                  return K.addEventListener("mouseleave", ue => {
                    Y() || (ue.currentTarget.style.borderColor = "var(--vscode-input-border)");
                  }), K.addEventListener("mouseenter", ue => {
                    Y() || (ue.currentTarget.style.borderColor = "var(--vscode-button-secondaryBackground)");
                  }), K.addEventListener("click", () => g(z.id)), K.style.setProperty("position", "relative"), K.style.setProperty("flex", "1"), K.style.setProperty("min-width", "0"), K.style.setProperty("padding", "20px"), K.style.setProperty("border-radius", "8px"), K.style.setProperty("cursor", "pointer"), K.style.setProperty("transition", "all 0.2s ease"), K.style.setProperty("display", "flex"), K.style.setProperty("flex-direction", "column"), K.style.setProperty("gap", "12px"), Fe(K, _e(Dt, {
                    get when() {
                      return Wr(() => !Z() && !v(z.id))() && b(z.id);
                    },
                    get children() {
                      var ue = Xcw();
                      return ue.style.setProperty("position", "absolute"), ue.style.setProperty("top", "-10px"), ue.style.setProperty("right", "16px"), ue.style.setProperty("background-color", "var(--vscode-button-background)"), ue.style.setProperty("color", "var(--vscode-button-foreground)"), ue.style.setProperty("padding", "4px 12px"), ue.style.setProperty("border-radius", "12px"), ue.style.setProperty("font-size", "11px"), ue.style.setProperty("font-weight", "600"), ue.style.setProperty("text-transform", "uppercase"), ue.style.setProperty("letter-spacing", "0.5px"), ue;
                    }
                  }), Q), Fe(K, _e(Dt, {
                    get when() {
                      return v(z.id);
                    },
                    get children() {
                      var ue = Zcw(),
                        de = ue.firstChild,
                        pe = de.nextSibling,
                        fe = pe.nextSibling;
                      return ue.style.setProperty("position", "absolute"), ue.style.setProperty("top", "-10px"), ue.style.setProperty("right", "16px"), ue.style.setProperty("background-color", "var(--vscode-button-background)"), ue.style.setProperty("color", "var(--vscode-button-foreground)"), ue.style.setProperty("padding", "4px 12px"), ue.style.setProperty("border-radius", "12px"), ue.style.setProperty("font-size", "11px"), ue.style.setProperty("font-weight", "600"), ue.style.setProperty("text-transform", "uppercase"), ue.style.setProperty("letter-spacing", "0.5px"), Fe(ue, a, pe), ue;
                    }
                  }), Q), Q.style.setProperty("display", "flex"), Q.style.setProperty("align-items", "center"), Q.style.setProperty("gap", "8px"), te.style.setProperty("font-size", "18px"), te.style.setProperty("font-weight", "600"), te.style.setProperty("margin", "0"), te.style.setProperty("color", "var(--vscode-foreground)"), Fe(te, X), Fe(Q, _e(Dt, {
                    get when() {
                      return Wr(() => !!Z())() && o() !== void 0;
                    },
                    get children() {
                      var ue = Qcw(),
                        de = ue.firstChild,
                        pe = de.nextSibling,
                        fe = pe.nextSibling;
                      return ue.style.setProperty("background-color", "var(--vscode-input-border)"), ue.style.setProperty("color", "var(--vscode-descriptionForeground)"), ue.style.setProperty("padding", "2px 8px"), ue.style.setProperty("border-radius", "8px"), ue.style.setProperty("font-size", "10px"), ue.style.setProperty("font-weight", "500"), ue.style.setProperty("white-space", "nowrap"), Fe(ue, o, de), Fe(ue, () => o() !== 1 ? "s" : "", pe), ue;
                    }
                  }), null), ee.style.setProperty("display", "flex"), ee.style.setProperty("align-items", "baseline"), ee.style.setProperty("gap", "4px"), ne.style.setProperty("font-size", "28px"), ne.style.setProperty("font-weight", "700"), ne.style.setProperty("color", "var(--vscode-foreground)"), Fe(ne, () => z.price), oe.style.setProperty("font-size", "14px"), oe.style.setProperty("color", "var(--vscode-descriptionForeground)"), oe.style.setProperty("transform", "translateY(-2px)"), Fe(oe, () => z.priceFrequency), ce.style.setProperty("font-size", "13px"), ce.style.setProperty("margin", "0"), ce.style.setProperty("color", "var(--vscode-descriptionForeground)"), Fe(ce, () => z.description), le.style.setProperty("list-style", "none"), le.style.setProperty("padding", "0"), le.style.setProperty("margin", "8px 0 0 0"), le.style.setProperty("display", "flex"), le.style.setProperty("flex-direction", "column"), le.style.setProperty("gap", "4px"), Fe(le, _e(Nm, {
                    get each() {
                      return z.features;
                    },
                    children: ue => (() => {
                      var de = elw(),
                        pe = de.firstChild,
                        fe = pe.nextSibling;
                      return de.style.setProperty("display", "flex"), de.style.setProperty("align-items", "flex-start"), de.style.setProperty("gap", "8px"), de.style.setProperty("font-size", "12px"), de.style.setProperty("color", "var(--vscode-foreground)"), pe.style.setProperty("flex-shrink", "0"), Fe(fe, ue), de;
                    })()
                  })), Dn(ue => {
                    var de = Y() ? "2px solid var(--vscode-button-background)" : "2px solid var(--vscode-input-border)",
                      pe = Y() ? "var(--vscode-input-background)" : "transparent",
                      fe = Z() && o() !== void 0 ? "0px" : "2px";
                    return de !== ue.e && ((ue.e = de) != null ? K.style.setProperty("border", de) : K.style.removeProperty("border")), pe !== ue.t && ((ue.t = pe) != null ? K.style.setProperty("background-color", pe) : K.style.removeProperty("background-color")), fe !== ue.a && ((ue.a = fe) != null ? ee.style.setProperty("margin-top", fe) : ee.style.removeProperty("margin-top")), ue;
                  }, {
                    e: void 0,
                    t: void 0,
                    a: void 0
                  }), K;
                })();
              }
            })), G.style.setProperty("display", "flex"), G.style.setProperty("justify-content", "flex-end"), G.style.setProperty("gap", "12px"), G.style.setProperty("margin-top", "8px"), j.addEventListener("click", n), j.style.setProperty("padding", "10px 20px"), j.style.setProperty("border-radius", "6px"), j.style.setProperty("border", "1px solid var(--vscode-input-border)"), j.style.setProperty("background-color", "transparent"), j.style.setProperty("color", "var(--vscode-foreground)"), j.style.setProperty("cursor", "pointer"), j.style.setProperty("font-size", "14px"), j.style.setProperty("font-weight", "500"), q.addEventListener("click", x), q.style.setProperty("padding", "10px 24px"), q.style.setProperty("border-radius", "6px"), q.style.setProperty("border", "none"), q.style.setProperty("background-color", "var(--vscode-button-background)"), q.style.setProperty("color", "var(--vscode-button-foreground)"), q.style.setProperty("font-size", "14px"), q.style.setProperty("font-weight", "500"), q.style.setProperty("display", "flex"), q.style.setProperty("align-items", "center"), q.style.setProperty("gap", "6px"), Fe(q, _e(Dt, {
              get when() {
                return !w();
              },
              get children() {
                var z = iVm();
                return Dn(() => Ki(z, Ft.asClassName(D()))), z;
              }
            }), null), Fe(q, _e(Dt, {
              get when() {
                return w();
              },
              get children() {
                var z = iVm();
                return z.style.setProperty("animation", "spin 1s linear infinite"), Dn(() => Ki(z, Ft.asClassName(Oe.loading))), z;
              }
            }), null), Fe(q, (() => {
              var z = Wr(() => !!w());
              return () => z() ? "Processing..." : M();
            })(), null), Dn(z => {
              var Y = `repeat(${A()}, 1fr)`,
                Z = w(),
                X = w() ? "not-allowed" : "pointer",
                K = w() ? "0.7" : "1";
              return Y !== z.e && ((z.e = Y) != null ? B.style.setProperty("grid-template-columns", Y) : B.style.removeProperty("grid-template-columns")), Z !== z.t && (q.disabled = z.t = Z), X !== z.a && ((z.a = X) != null ? q.style.setProperty("cursor", X) : q.style.removeProperty("cursor")), K !== z.o && ((z.o = K) != null ? q.style.setProperty("opacity", K) : q.style.removeProperty("opacity")), z;
            }, {
              e: void 0,
              t: void 0,
              a: void 0,
              o: void 0
            }), L;
          }
        });
      }
    });
  };
I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), mi(), Si(), Yy(), BN(), ho();
var nlw = Et("<span>"),
  ilw = Et('<div><div><span class="cursor-icon ui-icon"aria-hidden=true></span><span aria-hidden=true>\xB7\xB7\xB7</span><span class="cursor-icon ui-icon"aria-hidden=true></span></div><div></div><div>Let your agents draft pull requests, debug CI, and work in the cloud.'),
  rlw = Aee("github"),
  slw = Aee("cursor-logo");
function olw() {
  const e = xr(),
    t = Bk(e.uiOverlayService.githubConnectModal),
    n = () => {
      e.uiOverlayService.closeGithubConnectModal();
    },
    i = () => {
      const s = e.instantiationService.invokeFunction(o => o.get(vT));
      Promise.resolve(s.openGithubConnectUrl()).finally(() => {
        n();
      });
    },
    r = s => ({
      "--cursor-icon-content": `"${s}"`,
      "font-size": "22px"
    });
  return _e(Dt, {
    get when() {
      return t();
    },
    children: s => _e(VIe, {
      closeModal: n,
      center: !0,
      backOpacity: .2,
      xOpacity: .5,
      extras: {
        style: {
          width: "340px",
          padding: "24px"
        }
      },
      get children() {
        var o = ilw(),
          a = o.firstChild,
          c = a.firstChild,
          l = c.nextSibling,
          u = l.nextSibling,
          h = a.nextSibling,
          p = h.nextSibling;
        return o.style.setProperty("display", "flex"), o.style.setProperty("flex-direction", "column"), o.style.setProperty("align-items", "center"), o.style.setProperty("text-align", "center"), o.style.setProperty("gap", "12px"), a.style.setProperty("display", "flex"), a.style.setProperty("align-items", "center"), a.style.setProperty("justify-content", "center"), a.style.setProperty("gap", "10px"), a.style.setProperty("color", "var(--vscode-foreground)"), l.style.setProperty("opacity", "0.4"), l.style.setProperty("font-size", "13px"), l.style.setProperty("letter-spacing", "2px"), h.style.setProperty("font-size", "16px"), h.style.setProperty("font-weight", "600"), h.style.setProperty("color", "var(--vscode-foreground)"), Fe(h, () => s().title), p.style.setProperty("font-size", "13px"), p.style.setProperty("line-height", "1.4"), p.style.setProperty("color", "var(--vscode-descriptionForeground)"), Fe(o, _e(S0, {
          title: "",
          type: "primary",
          get codicon() {
            return Oe.github;
          },
          onClick: i,
          style: {
            width: "100%",
            "justify-content": "center",
            "margin-top": "4px",
            padding: "8px 12px"
          },
          codiconStyle: {
            "font-size": "14px"
          },
          get children() {
            var g = nlw();
            return g.style.setProperty("font-size", "13px"), Fe(g, () => s().connectLabel), g;
          }
        }), null), Dn(g => {
          var f = r(rlw),
            v = r(slw);
          return g.e = Oa(c, f, g.e), g.t = Oa(u, v, g.t), g;
        }, {
          e: void 0,
          t: void 0
        }), o;
      }
    })
  });
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Yy(), yC(), ho();
var alw = Et("<img alt>"),
  clw = Et('<div><div><div>Connect Cursor to Your Phone</div><div><svg viewBox="0 0 29 29"width=145 height=145 shape-rendering=crispEdges role=img aria-label="QR code linking to https://apps.apple.com/app/cursor/id6767085653"><path d="M0 0h7v1H0zM8 0h3v1H8zM12 0h1v1H12zM14 0h2v1H14zM17 0h3v1H17zM22 0h7v1H22zM0 1h1v1H0zM6 1h1v1H6zM8 1h1v1H8zM10 1h1v1H10zM14 1h1v1H14zM18 1h1v1H18zM22 1h1v1H22zM28 1h1v1H28zM0 2h1v1H0zM2 2h3v1H2zM6 2h1v1H6zM10 2h1v1H10zM12 2h2v1H12zM18 2h3v1H18zM22 2h1v1H22zM24 2h3v1H24zM28 2h1v1H28zM0 3h1v1H0zM2 3h3v1H2zM6 3h1v1H6zM8 3h3v1H8zM13 3h1v1H13zM15 3h1v1H15zM17 3h1v1H17zM19 3h1v1H19zM22 3h1v1H22zM24 3h3v1H24zM28 3h1v1H28zM0 4h1v1H0zM2 4h3v1H2zM6 4h1v1H6zM9 4h1v1H9zM12 4h6v1H12zM19 4h1v1H19zM22 4h1v1H22zM24 4h3v1H24zM28 4h1v1H28zM0 5h1v1H0zM6 5h1v1H6zM19 5h2v1H19zM22 5h1v1H22zM28 5h1v1H28zM0 6h7v1H0zM8 6h1v1H8zM10 6h1v1H10zM12 6h1v1H12zM14 6h1v1H14zM16 6h1v1H16zM18 6h1v1H18zM20 6h1v1H20zM22 6h7v1H22zM8 7h2v1H8zM11 7h4v1H11zM17 7h3v1H17zM0 8h1v1H0zM2 8h2v1H2zM5 8h3v1H5zM9 8h1v1H9zM11 8h2v1H11zM15 8h4v1H15zM22 8h1v1H22zM25 8h1v1H25zM27 8h2v1H27zM1 9h1v1H1zM3 9h2v1H3zM9 9h4v1H9zM16 9h1v1H16zM19 9h4v1H19zM24 9h1v1H24zM28 9h1v1H28zM1 10h1v1H1zM4 10h1v1H4zM6 10h1v1H6zM9 10h1v1H9zM16 10h2v1H16zM21 10h2v1H21zM24 10h1v1H24zM26 10h2v1H26zM0 11h6v1H0zM10 11h2v1H10zM15 11h1v1H15zM28 11h1v1H28zM0 12h1v1H0zM2 12h2v1H2zM6 12h1v1H6zM8 12h2v1H8zM11 12h3v1H11zM17 12h1v1H17zM23 12h1v1H23zM25 12h2v1H25zM0 13h1v1H0zM2 13h1v1H2zM5 13h1v1H5zM7 13h4v1H7zM15 13h1v1H15zM17 13h3v1H17zM22 13h1v1H22zM26 13h3v1H26zM0 14h4v1H0zM6 14h3v1H6zM10 14h2v1H10zM13 14h1v1H13zM16 14h1v1H16zM19 14h1v1H19zM22 14h1v1H22zM26 14h3v1H26zM2 15h1v1H2zM5 15h1v1H5zM7 15h1v1H7zM9 15h1v1H9zM14 15h1v1H14zM18 15h3v1H18zM24 15h1v1H24zM27 15h1v1H27zM0 16h3v1H0zM6 16h1v1H6zM8 16h2v1H8zM11 16h1v1H11zM13 16h2v1H13zM16 16h1v1H16zM19 16h3v1H19zM24 16h2v1H24zM27 16h1v1H27zM2 17h4v1H2zM8 17h1v1H8zM12 17h2v1H12zM15 17h1v1H15zM17 17h1v1H17zM21 17h1v1H21zM23 17h1v1H23zM25 17h3v1H25zM0 18h1v1H0zM2 18h2v1H2zM5 18h2v1H5zM8 18h4v1H8zM13 18h1v1H13zM15 18h3v1H15zM20 18h2v1H20zM24 18h1v1H24zM26 18h1v1H26zM3 19h2v1H3zM8 19h1v1H8zM10 19h1v1H10zM15 19h4v1H15zM23 19h1v1H23zM26 19h1v1H26zM1 20h2v1H1zM6 20h1v1H6zM8 20h2v1H8zM13 20h14v1H13zM8 21h1v1H8zM11 21h1v1H11zM14 21h1v1H14zM16 21h1v1H16zM18 21h1v1H18zM20 21h1v1H20zM24 21h5v1H24zM0 22h7v1H0zM8 22h4v1H8zM13 22h2v1H13zM16 22h1v1H16zM19 22h2v1H19zM22 22h1v1H22zM24 22h2v1H24zM27 22h1v1H27zM0 23h1v1H0zM6 23h1v1H6zM8 23h1v1H8zM12 23h5v1H12zM18 23h1v1H18zM20 23h1v1H20zM24 23h2v1H24zM28 23h1v1H28zM0 24h1v1H0zM2 24h3v1H2zM6 24h1v1H6zM10 24h3v1H10zM15 24h3v1H15zM20 24h5v1H20zM26 24h1v1H26zM0 25h1v1H0zM2 25h3v1H2zM6 25h1v1H6zM8 25h2v1H8zM11 25h1v1H11zM14 25h5v1H14zM20 25h2v1H20zM24 25h2v1H24zM28 25h1v1H28zM0 26h1v1H0zM2 26h3v1H2zM6 26h1v1H6zM8 26h4v1H8zM13 26h2v1H13zM16 26h1v1H16zM18 26h1v1H18zM20 26h2v1H20zM23 26h1v1H23zM26 26h1v1H26zM28 26h1v1H28zM0 27h1v1H0zM6 27h1v1H6zM11 27h3v1H11zM20 27h2v1H20zM23 27h3v1H23zM27 27h1v1H27zM0 28h7v1H0zM8 28h2v1H8zM11 28h1v1H11zM13 28h2v1H13zM16 28h1v1H16zM18 28h3v1H18zM23 28h1v1H23zM27 28h1v1H27z"fill=#000000></path></svg></div><div>Scan to download Cursor for iOS and steer your agents from anywhere'),
  llw = "https://cursor.com/mobile-launch-in-app-ad-modal-dark.png",
  ulw = "https://cursor.com/mobile-launch-in-app-ad-modal-light.png";
function dlw() {
  const e = xr(),
    t = e.workbenchEnvironmentService.isGlass === !0,
    n = Bk(e.uiOverlayService.steerFromCloudModal),
    i = () => {
      e.uiOverlayService.closeSteerFromCloudModal();
    },
    [r, s] = $t(mee(e.themeService.getColorTheme().type));
  sn(() => {
    const c = e.themeService.onDidColorThemeChange(l => {
      s(mee(l.type));
    });
    Rn(() => {
      c.dispose();
    });
  });
  const [o, a] = $t(!1);
  return sn(() => {
    n(), r(), a(!1);
  }), _e(Dt, {
    get when() {
      return !t && n();
    },
    get children() {
      return _e(VIe, {
        closeModal: i,
        center: !0,
        backOpacity: .2,
        xOpacity: .5,
        extras: {
          style: {
            width: "340px",
            padding: "0",
            overflow: "hidden"
          }
        },
        get children() {
          var c = clw(),
            l = c.firstChild,
            u = l.firstChild,
            h = u.nextSibling,
            p = h.firstChild,
            g = p.firstChild,
            f = h.nextSibling;
          return c.style.setProperty("display", "flex"), c.style.setProperty("flex-direction", "column"), Fe(c, _e(Dt, {
            get when() {
              return !o();
            },
            get children() {
              var v = alw();
              return v.addEventListener("error", () => a(!0)), Bs(v, "draggable", !1), v.style.setProperty("width", "100%"), v.style.setProperty("height", "120px"), v.style.setProperty("object-fit", "cover"), v.style.setProperty("object-position", "center bottom"), Dn(() => Bs(v, "src", r() ? llw : ulw)), v;
            }
          }), l), l.style.setProperty("display", "flex"), l.style.setProperty("flex-direction", "column"), l.style.setProperty("align-items", "center"), l.style.setProperty("text-align", "center"), l.style.setProperty("gap", "12px"), l.style.setProperty("padding", "20px 24px 24px"), u.style.setProperty("font-size", "16px"), u.style.setProperty("font-weight", "600"), u.style.setProperty("color", "var(--vscode-foreground)"), h.style.setProperty("background-color", "#ffffff"), h.style.setProperty("border-radius", "8px"), h.style.setProperty("padding", "20px"), h.style.setProperty("line-height", "0"), h.style.setProperty("border", "1px solid var(--vscode-widget-border)"), f.style.setProperty("font-size", "13px"), f.style.setProperty("line-height", "1.4"), f.style.setProperty("color", "var(--vscode-descriptionForeground)"), c;
        }
      });
    }
  });
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), Qt(), hm(), LZi(), Yy(), Ksr(), ho(), Elr(), I(), Ve(), Ve(), Ve(), Ve();
var hlw = Et("<input>"),
  plw = e => {
    const t = () => e.size ?? "medium";
    return (() => {
      var n = hlw(),
        i = e.setRef ?? (() => {});
      return typeof i == "function" && ou(i, n), Boe(n, Fk({
        get value() {
          return e.value;
        },
        get style() {
          return {
            width: "min(200px, 100%)",
            "background-color": "var(--vscode-input-background)",
            "border-radius": "2px",
            border: "1px solid var(--vscode-settings-dropdownBorder)",
            outline: "none",
            padding: t() === "small" ? "2px 6px" : "8px 12px",
            "font-size": t() === "small" ? "12px" : "14px",
            "font-family": "inherit",
            color: "var(--vscode-input-foreground)",
            "line-height": "1.4",
            "box-sizing": "border-box",
            ...e.extraStyles
          };
        }
      }, () => e.extras), !1, !1), n;
    })();
  },
  rVm = plw;
b_(), S2e();