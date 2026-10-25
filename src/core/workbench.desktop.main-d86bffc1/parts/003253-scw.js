function scw(e) {
  return (() => {
    var t = Kaw();
    return Fe(t, _e(Dt, {
      get when() {
        return tcw(e.url);
      },
      get fallback() {
        return (() => {
          var n = Yaw();
          return Bs(n, "draggable", !1), Dn(() => Bs(n, "src", e.url)), n;
        })();
      },
      get children() {
        return _e(rcw, {
          get url() {
            return e.url;
          }
        });
      }
    })), t;
  })();
}
function ocw(e) {
  let t;
  const n = () => e.isDark ? "fullscreen-ad-container--darkWorkbench" : "fullscreen-ad-container--lightWorkbench";
  return sn(() => {
    t?.focus();
    const i = r => {
      if (r.key === "Escape") {
        e.onDismiss();
        return;
      }
      r.key === "Enter" && t?.click(), r.stopPropagation(), r.preventDefault();
    };
    window.addEventListener("keydown", i, !0), Rn(() => window.removeEventListener("keydown", i, !0));
  }), (() => {
    var i = Jaw(),
      r = i.firstChild,
      s = r.firstChild,
      o = s.firstChild,
      a = s.nextSibling,
      c = a.firstChild,
      l = c.firstChild;
    return i.addEventListener("click", () => e.onDismiss()), r.addEventListener("click", u => u.stopPropagation()), Fe(r, _e(Dt, {
      get when() {
        return e.isDevOverride;
      },
      get children() {
        return _e(Mjm, {});
      }
    }), s), s.addEventListener("click", () => e.onDismiss()), Fe(c, _e(Dt, {
      get when() {
        return e.title;
      },
      get children() {
        var u = Xaw();
        return Fe(u, () => e.title), u;
      }
    }), l), Fe(c, _e(Dt, {
      get when() {
        return e.description;
      },
      get children() {
        var u = Zaw();
        return Fe(u, () => e.description), u;
      }
    }), l), Fe(l, _e(Nm, {
      get each() {
        return e.secondaryButtons ?? [];
      },
      children: u => (() => {
        var h = ecw();
        return h.addEventListener("click", () => u.onClick()), Fe(h, () => u.text), h;
      })()
    }), null), Fe(l, _e(Dt, {
      get when() {
        return e.primaryButton;
      },
      get children() {
        var u = Qaw(),
          h = u.firstChild;
        return u.addEventListener("click", () => e.primaryButton?.onClick()), ou(p => {
          t = p;
        }, u), Fe(u, () => e.primaryButton.text, h), u;
      }
    }), null), Fe(a, _e(Dt, {
      get when() {
        return e.bannerUrl;
      },
      get children() {
        return _e(scw, {
          get url() {
            return e.bannerUrl;
          }
        });
      }
    }), null), Dn(u => {
      var h = `fullscreen-ad-container ${n()}`,
        p = e.gradient ? {
          "--fullscreen-ad-modal-gradient": e.gradient
        } : void 0,
        g = Ft.asClassName(Oe.close);
      return h !== u.e && Ki(r, u.e = h), u.t = Oa(r, p, u.t), g !== u.a && Ki(o, u.a = g), u;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), i;
  })();
}
I(), LTe(), wi(), lo(), BN(), wo(), m9();
var Djm = "cursorai.action.switchToModelSlug",
  Pjm = "cursor.connectSourceControlFromInAppAd",
  acw = "cursor.reviewBugbotFromAd",
  ccw = new Set([Djm, Pjm]),
  lcw = new Set([hae, mPo, V6n, gPo]),
  Ljm = new WeakMap();
function ucw(e, t) {
  Ljm.set(e, t);
}
function dcw(e) {
  return e === !1 ? {
    shouldDismiss: !1
  } : typeof e == "object" && e !== null && "shouldDismiss" in e && typeof e.shouldDismiss == "boolean" ? {
    shouldDismiss: e.shouldDismiss,
    message: "message" in e && typeof e.message == "string" ? e.message : void 0
  } : {
    shouldDismiss: !0
  };
}
function Njm(e) {
  return ccw.has(e);
}
function hcw(e, t) {
  const n = e?.remoteUrl;
  if (n === void 0 || n.trim().length === 0) return t.preferred;
  const i = uan(n);
  return t.all.find(r => uan(r.url) === i);
}
xi.registerCommand(Pjm, async (e, t) => {
  const n = e.get(vT),
    i = e.get(zs),
    r = e.get(Xs),
    s = n.getAvailableRemotes(),
    o = hcw(t, s);
  if (o === void 0) return {
    shouldDismiss: !1
  };
  const a = E5a(t?.remoteUrl ?? o.url),
    c = await n.hasGithubAccess({
      poll: !1,
      selectedRemote: o,
      skipCache: !0
    });
  return c.hasAccess ? {
    shouldDismiss: !0
  } : c.githubRedirectUrl ? (await i.open(c.githubRedirectUrl, {
    fromUserGesture: !0
  }), {
    shouldDismiss: !0
  }) : a === Ebe.GITLAB ? (await r.integrations(), {
    shouldDismiss: !0
  }) : (await n.openGithubConnectUrl(o), {
    shouldDismiss: !0
  });
});
function Ojm(e, t) {
  const n = typeof e == "object" && e !== null ? e : {};
  return t === V6n || t === Djm ? {
    ...n,
    source: "ide_in_app_ad"
  } : {
    ...n,
    agentsWindowOpenSource: "ide_in_app_ad"
  };
}
async function pcw(e, t, n) {
  if (e.action?.case === "externalUrl") return await t.open(e.action.value, {
    openExternal: !0
  }), {
    shouldDismiss: !0
  };
  if (e.action?.case === "commandId") {
    const i = Ljm.get(e);
    return i !== void 0 ? await n.executeCommand(e.action.value, i) : lcw.has(e.action.value) ? await n.executeCommand(e.action.value, Ojm(void 0, e.action.value)) : await n.executeCommand(e.action.value), {
      shouldDismiss: !0
    };
  } else if (e.action?.case === "clientAction" && Njm(e.action.value.commandId)) {
    const i = e.action.value.args && Object.keys(e.action.value.args).length > 0 ? e.action.value.args : void 0;
    let r;
    return i ? r = await n.executeCommand(e.action.value.commandId, Ojm(i, e.action.value.commandId)) : r = await n.executeCommand(e.action.value.commandId), dcw(r);
  }
  return {
    shouldDismiss: !0
  };
}
function mcw(e) {
  if (!e || !e.case) return "dismiss";
  switch (e.case) {
    case "externalUrl":
      return "externalUrl";
    case "commandId":
      return "commandId";
    case "clientAction":
      return Njm(e.value.commandId) ? "clientAction" : "dismiss";
    default:
      return e;
  }
}
function gcw(e) {
  switch (e) {
    case Mte.PRIMARY:
      return "primary";
    case Mte.SECONDARY:
      return "secondary";
    case Mte.LEADING:
      return "leading";
    case Mte.UNSPECIFIED:
      return "unspecified";
    default:
      return e;
  }
}
I(), Si();
function Fjm(e) {
  return !!e?.trim();
}
function fcw(e) {
  if (e in Oe) return Oe[e];
}
I(), Hf(), ti(), yC(), ho(), b_(), I();
var Bjm = "agentic_workspace_glass_modal",
  vcw = "https://cursor.com/glass-modal-preview-light.svg";
function _cw(e, t) {
  if (!e) return;
  const n = e.backgroundGradient?.trim(),
    i = e.backgroundGradientLight?.trim(),
    r = e.backgroundGradientDark?.trim();
  return t ? r || n || i || void 0 : i || n || r || void 0;
}
function Ujm(e, t, n) {
  if (!e) return;
  const i = e.bannerUrl?.trim(),
    r = e.bannerUrlLight?.trim(),
    s = e.bannerUrlDark?.trim();
  let o;
  return t ? o = s || i || r || void 0 : o = r || i || s || void 0, !t && n?.adId === Bjm && !r && i && (i.includes("glass-onboarding-preview") || i.includes("glass-modal-preview-dark")) && o === i ? vcw : o;
}
var l9a = To(ef.DARK);
function $jm() {
  const e = xr(),
    t = Ug();
  t.set(l9a, e.themeService.getColorTheme().type);
  const n = $a(t, l9a),
    i = o => t.set(l9a, o),
    r = e.themeService.onDidColorThemeChange(() => {
      i(e.themeService.getColorTheme().type);
    });
  Rn(() => r.dispose());
  const s = He(() => mee(n()));
  return {
    colorScheme: n,
    isDark: s
  };
}
var bcw = Et("<div class=announcement-modal-decoration><img alt=Banner class=announcement-modal-image>"),
  ycw = Et("<div class=announcement-modal-eyebrow>"),
  Scw = Et("<h2 class=announcement-modal-title>"),
  dDr = Et("<div>"),
  Hjm = Et('<div class="announcement-modal-button-secondary cursor-pointer">'),
  kcw = Et("<div><button aria-label=Close><div></div></button><div class=announcement-modal-content><div><div class=announcement-modal-items></div></div><div class=announcement-modal-footer><div class=announcement-modal-footer-leading></div><div class=announcement-modal-footer-trailing-actions>"),
  wcw = Et("<div class=announcement-modal-section-icon>"),
  Ccw = Et("<div class=announcement-modal-section-title>"),
  Tcw = Et("<div class=announcement-modal-section-item><div class=announcement-modal-section-content><div class=announcement-modal-section-description>"),
  Ecw = Et('<svg width=20 height=20 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path fill=currentColor>'),
  Icw = gcw,
  Wjm = mcw,
  Gjm = To(!0),
  jjm = To(!0),
  Vjm = To(!0),
  qjm = To("8px");
function zjm(e, t) {
  pcw(t, e.openerService, e.commandService);
}
function xcw(e) {
  const t = He(() => e.ad.displayMode === Gvo.MODAL);
  return _e(Dt, {
    get when() {
      return t();
    },
    get fallback() {
      return _e(Rcw, e);
    },
    get children() {
      return _e(Acw, e);
    }
  });
}
function Acw(e) {
  const t = Ug(),
    n = $a(t, Gjm),
    i = p => {
      t.set(Gjm, p);
    },
    r = xr(),
    {
      isDark: s
    } = $jm(),
    o = He(() => _cw(e.ad.modalDisplayConfig, s())),
    a = He(() => Ujm(e.ad.header, s(), {
      adId: e.ad.id
    })),
    c = p => {
      r.analyticsService.trackEvent("in_app_ad.action_clicked", {
        adId: e.ad.id,
        variant: e.ad.analyticsVariant,
        buttonType: p,
        actionType: "dismiss"
      }), i(!1), e.onDismiss();
    },
    l = p => {
      const g = Wjm(p.action);
      r.analyticsService.trackEvent("in_app_ad.action_clicked", {
        adId: e.ad.id,
        variant: e.ad.analyticsVariant,
        buttonType: p.buttonType === Mte.PRIMARY ? "primary" : "secondary",
        actionType: g,
        buttonText: p.text
      });
      const f = p.buttonType === Mte.PRIMARY || g === "dismiss";
      zjm(r, p), f && (i(!1), e.onDismiss());
    },
    u = () => e.ad.id === Bjm ? [] : (e.ad.buttons ?? []).filter(p => p.buttonType !== Mte.PRIMARY),
    h = () => (e.ad.buttons ?? []).find(p => p.buttonType === Mte.PRIMARY);
  return _e(Dt, {
    get when() {
      return n();
    },
    get children() {
      return _e(ocw, {
        get isDark() {
          return s();
        },
        get title() {
          return e.ad.content?.title;
        },
        get description() {
          return e.ad.modalDisplayConfig?.description;
        },
        get gradient() {
          return o() || void 0;
        },
        get bannerUrl() {
          return a() || void 0;
        },
        get isDevOverride() {
          return e.isDevOverride;
        },
        get primaryButton() {
          return Wr(() => !!h())() ? {
            text: h().text,
            onClick: () => l(h())
          } : void 0;
        },
        get secondaryButtons() {
          return u().map(p => ({
            text: p.text,
            onClick: () => p.action ? l(p) : c("secondary")
          }));
        },
        onDismiss: () => c("close")
      });
    }
  });
}
function Rcw(e) {
  const t = Ug(),
    n = $a(t, jjm),
    i = b => {
      t.set(jjm, b);
    },
    r = $a(t, Vjm),
    s = b => {
      t.set(Vjm, b);
    },
    o = $a(t, qjm),
    a = b => {
      t.set(qjm, b);
    },
    c = He(() => e.ad.forceDarkCloseButton === !0),
    l = xr(),
    {
      isDark: u
    } = $jm(),
    h = He(() => Ujm(e.ad.header, u(), {
      adId: e.ad.id
    })),
    p = async (b = "programmatic") => {
      b === "close_button" && l.analyticsService.trackEvent("in_app_ad.action_clicked", {
        adId: e.ad.id,
        variant: e.ad.analyticsVariant,
        buttonType: "close",
        actionType: "dismiss"
      }), i(!1), e.onDismiss();
    },
    g = (b, y = !1) => {
      const w = Icw(b.buttonType),
        E = Wjm(b.action);
      l.analyticsService.trackEvent("in_app_ad.action_clicked", {
        adId: e.ad.id,
        variant: e.ad.analyticsVariant,
        buttonType: w,
        actionType: E,
        buttonText: b.text
      }), zjm(l, b), (y || E === "dismiss") && p("programmatic");
    };
  il(() => {
    const b = l.workbenchLayoutService,
      y = l.configurationService;
    let w;
    const E = () => {
      const x = b.isVisible("workbench.parts.statusbar", window);
      a(x ? "30px" : "8px");
    };
    E(), w = y.onDidChangeConfiguration(x => {
      x.affectsConfiguration("workbench.statusBar.visible") && E();
    }), requestAnimationFrame(() => {
      s(!1);
    }), Rn(() => {
      w?.dispose();
    });
  });
  const f = He(() => e.ad.buttons?.find(b => b.buttonType === Mte.LEADING)),
    v = He(() => !(e.ad.content?.sections || []).some(b => Fjm(b.iconSvg)));
  return _e(Dt, {
    get when() {
      return n();
    },
    get children() {
      var b = kcw(),
        y = b.firstChild,
        w = y.firstChild,
        E = y.nextSibling,
        x = E.firstChild,
        A = x.firstChild,
        M = x.nextSibling,
        D = M.firstChild,
        L = D.nextSibling;
      return Fe(b, _e(Dt, {
        get when() {
          return e.isDevOverride;
        },
        get children() {
          return _e(Mjm, {});
        }
      }), y), y.addEventListener("click", () => p("close_button")), Fe(E, _e(Dt, {
        get when() {
          return h();
        },
        get children() {
          var O = bcw(),
            F = O.firstChild;
          return Bs(F, "draggable", !1), Dn(() => Bs(F, "src", h())), O;
        }
      }), x), Fe(x, _e(Dt, {
        get when() {
          return e.ad.content?.tag || e.ad.content?.title;
        },
        get children() {
          var O = dDr();
          return Fe(O, _e(Dt, {
            get when() {
              return e.ad.content?.tag;
            },
            get children() {
              var F = ycw();
              return Fe(F, () => e.ad.content?.tag), F;
            }
          }), null), Fe(O, _e(Dt, {
            get when() {
              return e.ad.content?.title;
            },
            get children() {
              var F = Scw();
              return Fe(F, () => e.ad.content?.title), F;
            }
          }), null), Dn(() => Ki(O, `announcement-modal-title-container ${e.ad.content?.centerTitle ? "announcement-modal-title-centered" : ""}`)), O;
        }
      }), A), Fe(A, _e(Nm, {
        get each() {
          return e.ad.content?.sections || [];
        },
        children: O => {
          const F = () => Fjm(O.iconSvg),
            H = () => O.iconSvg ? fcw(O.iconSvg) : void 0;
          return (() => {
            var B = Tcw(),
              G = B.firstChild,
              j = G.firstChild;
            return Fe(B, _e(Dt, {
              get when() {
                return F();
              },
              get children() {
                var q = wcw();
                return Fe(q, _e(Dt, {
                  get when() {
                    return H();
                  },
                  get fallback() {
                    return (() => {
                      var z = Ecw(),
                        Y = z.firstChild;
                      return Dn(() => Bs(Y, "d", O.iconSvg)), z;
                    })();
                  },
                  get children() {
                    var z = dDr();
                    return Dn(() => Ki(z, Ft.asClassName(H()))), z;
                  }
                })), q;
              }
            }), G), Fe(G, _e(Dt, {
              get when() {
                return O.title || O.isBeta;
              },
              get children() {
                var q = Ccw();
                return Fe(q, () => O.title, null), Fe(q, _e(Dt, {
                  get when() {
                    return O.isBeta;
                  },
                  get children() {
                    return _e(Rjm, {
                      type: "subtle",
                      text: "BETA",
                      size: "small"
                    });
                  }
                }), null), q;
              }
            }), j), Fe(j, () => O.description), B;
          })();
        }
      })), Fe(D, _e(Dt, {
        get when() {
          return f();
        },
        get children() {
          var O = Hjm();
          return O.addEventListener("click", () => g(f())), Fe(O, () => f().text, null), Fe(O, _e(Dt, {
            get when() {
              return f().action?.case === "externalUrl";
            },
            get children() {
              var F = dDr();
              return Dn(() => Ki(F, `${Ft.asClassName(Oe.linkExternal)} !text-[14px]`)), F;
            }
          }), null), O;
        }
      })), Fe(L, _e(Nm, {
        get each() {
          return [...(e.ad.buttons || []).filter(F => F.buttonType !== Mte.LEADING)].sort((F, H) => F.buttonType === Mte.PRIMARY ? 1 : -1);
        },
        children: O => _e(Dt, {
          get when() {
            return O.buttonType === Mte.PRIMARY;
          },
          get fallback() {
            return (() => {
              var F = Hjm();
              return F.addEventListener("click", () => g(O)), Fe(F, () => O.text, null), Fe(F, _e(Dt, {
                get when() {
                  return O.action?.case === "externalUrl";
                },
                get children() {
                  var H = dDr();
                  return Dn(() => Ki(H, `${Ft.asClassName(Oe.linkExternal)} !text-[14px]`)), H;
                }
              }), null), F;
            })();
          },
          get children() {
            return _e(Od, {
              class: "announcement-modal-button-primary",
              onClick: () => g(O, !0),
              get children() {
                return O.text;
              }
            });
          }
        })
      })), Dn(O => {
        var F = `announcement-modal-container cursor-bg-glass cursor-box-shadow-lg ${r() ? "modal-enter-active" : ""}`,
          H = o(),
          B = `announcement-modal-close-button ${c() ? "announcement-modal-close-button--dark" : ""}`,
          G = Ft.asClassName(Oe.close),
          j = `announcement-modal-body ${v() ? "announcement-modal-body--no-section-icons" : ""}`;
        return F !== O.e && Ki(b, O.e = F), H !== O.t && ((O.t = H) != null ? b.style.setProperty("bottom", H) : b.style.removeProperty("bottom")), B !== O.a && Ki(y, O.a = B), G !== O.o && Ki(w, O.o = G), j !== O.i && Ki(x, O.i = j), O;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0,
        i: void 0
      }), b;
    }
  });
}
I(), ro(), xo(), we(), Ct(), hm(), LTe(), dn(), nt(), Na(), Vn(), ul(), di(), ap(), O0(), ea(), Xn(), B0(), Ks(), jr(), BN(), I(), sf(), sd();
var Mcw = "enable_autoreview_on_commit_cta";
function Dcw(e, t, n) {
  return e.getContextKeyValue(sy.key) ?? !1 ? t.getDynamicConfigParam("in_app_ads_dev_override_config", "ad_id_to_show", {
    disableExposureLog: !0
  }) === n : !1;
}
function Pcw(e, t) {
  return e.id === Mcw ? !(ph(t, "autoRunBugbotOnCommit") ?? !1) : !0;
}
function Kjm(e, t) {
  return e.targetSurfaces.length === 0 ? !0 : e.targetSurfaces.includes(t);
}
I(), Xn(), lT();
async function Lcw(e, t) {
  const n = e.createInstance(fb, {
    service: iea
  });
  try {
    return (await (await n.get()).hasSeenAd(new n7p({
      adId: t
    }))).hasSeen;
  } catch (i) {
    return e.invokeFunction(r => r.get(Gn)).error("[inAppAd] checkHasSeenAd failed", i), !0;
  } finally {
    n.dispose();
  }
}
async function Ncw(e, t, n) {
  const i = e.createInstance(fb, {
    service: iea
  });
  try {
    await (await i.get()).markAdAsSeen(new i7p({
      adId: t,
      analyticsVariant: n
    }));
  } catch (r) {
    e.invokeFunction(s => s.get(Gn)).error("[inAppAd] markAdAsSeen failed", r);
  } finally {
    i.dispose();
  }
}
I(), prr(), I(), LTe(), prr();
var Ocw = "mobile_ios_launch_ad",
  Fcw = "account_menu",
  Yjm = null,
  u9a = null,
  Bcw = 6e5,
  Ucw = 864e5,
  $cw = "glass_local_review_first_bugbot_cta",
  hDr = "first_commit_review_cta",
  Xjm = "bugbot_github_pr_cta",
  Hcw = "glass_post_review_bugbot_cta",
  Wcw = "connect_source_control_cta",
  Gcw = "connect_github_source_control_cta",
  jcw = "connect_gitlab_source_control_cta";
function ige(e) {
  return e === hDr;
}
function gan(e) {
  return e === Xjm || e === Hcw;
}
function Vcw(e) {
  return e === Wcw || e === Gcw || e === jcw;
}
function Zjm(e, t) {
  const n = e.clone(),
    i = n.buttons.find(r => r.action?.case === "commandId" && r.action.value === acw);
  if (i !== void 0) return ucw(i, {
    commitRootFsPath: t.commitRootFsPath,
    workspaceId: t.workspaceId
  }), n;
}
var FDt = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
    if (super(), this.serverConfigService = e, this.instantiationService = t, this.contextKeyService = n, this.gitContextService = i, this.workspaceContextService = r, this.uriIdentityService = s, this.experimentService = o, this.reactiveStorageService = a, this.storageService = c, this.workbenchEnvironmentService = l, this.analyticsService = u, this.logService = h, this.backgroundComposerService = p, this._onAdReady = this._register(new be()), this.onAdReady = this._onAdReady.event, this._onAdDismissed = this._register(new be()), this.onAdDismissed = this._onAdDismissed.event, this._currentAd = null, this._isCurrentAdDevOverride = !1, this._commitReviewCtaRefreshState = {
      kind: "idle"
    }, Dc.localMode) return;
    this._register(e.onDidRefreshServerConfig(() => {
      this._maybeShowAd();
    })), this._register(wKt.onTriggerAd(() => {
      e.forceRefreshServerConfig({
        inAppAdTrigger: r0t.FIND_ISSUES
      }).then(() => void this._maybeShowAd(Xjm));
    })), this._register(wKt.onPreviewAd(f => {
      this._showPreviewAd(f);
    })), this._register(wKt.onRequestUserInitiatedAd(f => {
      this._handleUserInitiatedAdRequest(f);
    })), this._register(i.onDidGitPush(() => {
      e.cachedServerConfig.bugbotConfig?.bugbotPlanEnabled === !1 && e.forceRefreshServerConfig({
        inAppAdTrigger: r0t.GIT_PUSH
      }).then(() => void this._maybeShowAd("bugbot_git_push_cta"));
    })), this.workbenchEnvironmentService.isGlass !== !0 && this._register(i.onDidGitCommit(f => {
      this._handleLocalCommit({
        commitRootFsPath: f,
        workspaceId: this.workspaceContextService.getWorkspace().id
      });
    }));
    const g = () => {
      const f = this._getPendingPostCommitReviewTarget(),
        v = this.serverConfigService.cachedServerConfig.currentInAppAd?.id;
      if (f !== void 0 && v !== void 0 && ige(v)) {
        this._maybeShowAd(hDr, f);
        return;
      }
      this._maybeShowAd();
    };
    rn.addEventListener("focus", g), this._register({
      dispose: () => rn.removeEventListener("focus", g)
    }), queueMicrotask(() => {
      this._store.isDisposed || this._maybeShowAd();
    });
  }
  get currentAd() {
    return this._currentAd;
  }
  get isCurrentAdDevOverride() {
    return this._isCurrentAdDevOverride;
  }
  dismiss() {
    this._currentAd = null, this._isCurrentAdDevOverride = !1, this._onAdDismissed.fire(), hrr.setVisible(!1);
  }
  _getPendingPostCommitReviewTarget() {
    return this._pendingPostCommitReviewTarget !== void 0 && this._pendingPostCommitReviewTargetSetAt !== void 0 && Date.now() - this._pendingPostCommitReviewTargetSetAt > FDt._PENDING_POST_COMMIT_REVIEW_TARGET_TTL_MS && (this.logService.debug(`[InAppAd] pending post-commit review target expired: root=${this._pendingPostCommitReviewTarget.commitRootFsPath} workspaceId=${this._pendingPostCommitReviewTarget.workspaceId}`), this._pendingPostCommitReviewTarget = void 0, this._pendingPostCommitReviewTargetSetAt = void 0), this._pendingPostCommitReviewTarget;
  }
  async _handleUserInitiatedAdRequest(e) {
    const t = FDt._USER_INITIATED_AD_BY_TRIGGER.get(e);
    if (t === void 0) {
      this.logService.warn(`[InAppAd] no user-initiated ad registered for trigger=${e}`);
      return;
    }
    try {
      const n = await this.serverConfigService.forceRefreshServerConfig({
        inAppAdTrigger: e,
        rethrow: !0,
        skipCacheUpdate: !0
      });
      if (n === void 0 || n.id !== t.adId || n.analyticsVariant !== t.analyticsVariant) {
        this.logService.warn(`[InAppAd] user-initiated trigger=${e} did not return the expected ad: got=${n?.id} variant=${n?.analyticsVariant}`);
        return;
      }
      this._showUserInitiatedAd(n);
    } catch (n) {
      this.logService.error(`[InAppAd] failed to fetch user-initiated ad for trigger=${e}`, n);
    }
  }
  _showUserInitiatedAd(e) {
    const t = this.workbenchEnvironmentService.isGlass === !0 ? h7e.GLASS : h7e.EDITOR;
    Kjm(e, t) && this._showAd(e, !1, {
      persistShow: !1
    });
  }
  _showPreviewAd(e) {
    if (!ige(e.id)) {
      this._showAd(e, !0);
      return;
    }
    const t = this._getPendingPostCommitReviewTarget() ?? this._getSingleWorkspaceReviewTarget();
    if (t === void 0) {
      this.logService.warn("[InAppAd] first commit review CTA preview requires a single open workspace folder");
      return;
    }
    const n = this.workspaceContextService.getWorkspace(),
      i = Hra({
        target: t,
        currentWorkspaceId: n.id,
        folders: n.folders,
        extUri: this.uriIdentityService.extUri
      });
    if (i.kind === "unresolved") {
      this.logService.warn(`[InAppAd] first commit review CTA preview target is invalid: ${i.reason}`);
      return;
    }
    const r = Zjm(e, {
      commitRootFsPath: i.rootUri.fsPath,
      workspaceId: n.id
    });
    if (r === void 0) {
      this.logService.warn("[InAppAd] first commit review CTA preview is missing its review command button");
      return;
    }
    this._showAd(r, !0);
  }
  _getSingleWorkspaceReviewTarget() {
    const e = this.workspaceContextService.getWorkspace();
    if (e.folders.length === 1) return {
      commitRootFsPath: e.folders[0].uri.fsPath,
      workspaceId: e.id
    };
  }
  async _handleLocalCommit(e) {
    this.logService.debug(`[InAppAd] local commit detected: root=${e.commitRootFsPath} workspaceId=${e.workspaceId}`), this._pendingPostCommitReviewTarget = e, this._pendingPostCommitReviewTargetSetAt = Date.now();
    const t = this.experimentService.checkFeatureGate($cw, {
        disableExposureLog: !0
      }),
      n = this._commitReviewCtaRefreshState;
    if (n.kind === "in_flight") return;
    if (n.kind === "completed" && n.gateEnabled === t) {
      if (t) {
        const r = this._getPendingPostCommitReviewTarget() ?? e;
        await this._maybeShowAd(hDr, r);
      }
      return;
    }
    const i = {
      kind: "in_flight",
      gateEnabled: t
    };
    this._commitReviewCtaRefreshState = i;
    try {
      const r = await this.serverConfigService.forceRefreshServerConfig({
        inAppAdTrigger: r0t.COMMIT,
        rethrow: !0
      });
      this._commitReviewCtaRefreshState === i && (this._commitReviewCtaRefreshState = !t || r !== void 0 && ige(r.id) ? {
        kind: "completed",
        gateEnabled: t
      } : {
        kind: "idle"
      });
      const s = this._getPendingPostCommitReviewTarget() ?? e;
      await this._maybeShowAd(hDr, s);
    } catch {
      this._commitReviewCtaRefreshState === i && (this._commitReviewCtaRefreshState = {
        kind: "idle"
      });
    }
  }
  dispose() {
    this._currentAd !== null && (this._currentAd = null, this._isCurrentAdDevOverride = !1, hrr.setVisible(!1)), super.dispose();
  }
  _isWithinQuietPeriod() {
    if (u9a === null) return !1;
    const e = this.experimentService.getDynamicConfigParam("in_app_ads_quiet_period_config", "quiet_period_ms", {
      disableExposureLog: !0
    }) ?? Bcw;
    return e <= 0 ? !1 : Date.now() - u9a < e;
  }
  _isWithinFirstLaunchQuietPeriod() {
    const e = this.experimentService.getDynamicConfigParam("in_app_ads_quiet_period_config", "first_launch_quiet_period_ms", {
      disableExposureLog: !0
    }) ?? Ucw;
    if (e <= 0) return !1;
    const t = this.storageService.get(XSn, -1);
    if (!t) return !1;
    const n = new Date(t).getTime();
    return Number.isNaN(n) ? !1 : Date.now() - n < e;
  }
  _showAd(e, t, n) {
    this._currentAd = e, this._isCurrentAdDevOverride = t, this._onAdReady.fire(e), hrr.setVisible(!0), (n?.persistShow ?? !t) && (u9a = Date.now(), Ncw(this.instantiationService, e.id, e.analyticsVariant));
  }
  _getConnectSourceControlAdArgs(e) {
    for (const t of e.buttons) if (t.action?.case === "clientAction" && t.action.value.commandId === "cursor.connectSourceControlFromInAppAd") {
      const {
        remoteUrl: n,
        provider: i
      } = t.action.value.args ?? {};
      return {
        remoteUrl: n,
        provider: i
      };
    }
  }
  async _shouldShowConnectSourceControlAd(e) {
    const t = this.backgroundComposerService.getAvailableRemotes().preferred;
    if (t === void 0) return !1;
    const n = this._getConnectSourceControlAdArgs(e);
    if (n?.remoteUrl !== void 0) {
      const i = uan(t.url),
        r = uan(n.remoteUrl);
      if (i !== r) return !1;
    }
    if (n?.provider !== void 0) {
      const i = E5a(t.url),
        r = n.provider === "gitlab" ? Ebe.GITLAB : Ebe.GITHUB;
      if (i !== r) return !1;
    }
    if (this.experimentService.checkFeatureGate(TGm, {
      disableExposureLog: !0
    })) return (await this.serverConfigService.getScmConnectAdConnectionState(t.url)) === "not_connected";
    try {
      return !(await this.backgroundComposerService.hasGithubAccess({
        poll: !1,
        selectedRemote: t,
        skipCache: !0
      })).hasAccess;
    } catch {
      return !1;
    }
  }
  _trackReviewCtaSuppressed(e, t, n) {
    if (!ige(e) && !gan(e)) return;
    const i = this.workbenchEnvironmentService.isGlass === !0 ? "glass" : "editor";
    this.logService.debug(`[InAppAd] review CTA suppressed: ad=${e} reason=${t} surface=${i} triggerInitiated=${n}`), this.analyticsService.trackEvent("in_app_ad.review_cta_suppressed", {
      adId: e,
      reason: t,
      surface: i,
      triggerInitiated: n
    });
  }
  _trackReviewCtaShown(e, t) {
    !ige(e.id) && !gan(e.id) || this.analyticsService.trackEvent("in_app_ad.review_cta_shown", {
      adId: e.id,
      variant: e.analyticsVariant,
      surface: this.workbenchEnvironmentService.isGlass === !0 ? "glass" : "editor",
      triggerInitiated: t
    });
  }
  async _maybeShowAd(e, t) {
    const n = e !== void 0,
      r = this.serverConfigService.cachedServerConfig.currentInAppAd;
    if (!r) return;
    const s = Dcw(this.contextKeyService, this.experimentService, r.id),
      o = t ?? this._getPendingPostCommitReviewTarget() ?? (s && ige(r.id) ? this._getSingleWorkspaceReviewTarget() : void 0),
      a = n || ige(r.id) && o !== void 0;
    if (!rn.document.hasFocus()) {
      a && this._trackReviewCtaSuppressed(r.id, "no_focus", a);
      return;
    }
    if (!(e === void 0 || r.id === e || ige(e) && ige(r.id) || gan(e) && gan(r.id))) {
      this.logService.debug(`[InAppAd] trigger filter mismatch: wanted=${e} got=${r.id}`), e !== void 0 && (ige(e) || gan(e)) && this.analyticsService.trackEvent("in_app_ad.review_cta_trigger_mismatch", {
        wantedAdId: e,
        gotAdId: r.id,
        surface: this.workbenchEnvironmentService.isGlass === !0 ? "glass" : "editor"
      });
      return;
    }
    const l = this.workbenchEnvironmentService.isGlass === !0 ? h7e.GLASS : h7e.EDITOR;
    if (!Kjm(r, l)) {
      this._trackReviewCtaSuppressed(r.id, "wrong_surface", a);
      return;
    }
    let u = r;
    if (ige(r.id)) {
      const h = this.workspaceContextService.getWorkspace(),
        p = Hra({
          target: o,
          currentWorkspaceId: h.id,
          folders: h.folders,
          extUri: this.uriIdentityService.extUri
        });
      if (p.kind === "unresolved") {
        this._trackReviewCtaSuppressed(r.id, p.reason, a);
        return;
      }
      const g = Zjm(r, {
        commitRootFsPath: p.rootUri.fsPath,
        workspaceId: h.id
      });
      if (g === void 0) {
        this.logService.warn("[InAppAd] first commit review CTA is missing its review command button"), this._trackReviewCtaSuppressed(r.id, "missing_bound_args", a);
        return;
      }
      u = g;
    }
    if (!s) {
      if (this.storageService.get(a9e, -1, "true") === "true") {
        this._trackReviewCtaSuppressed(r.id, "onboarding", a);
        return;
      }
      if (Yjm === r.id) {
        this._trackReviewCtaSuppressed(r.id, "already_shown_in_session", a);
        return;
      }
      if (!n && this._isWithinFirstLaunchQuietPeriod()) {
        this._trackReviewCtaSuppressed(r.id, "first_launch_quiet_period", a);
        return;
      }
      if (!n && this._isWithinQuietPeriod()) {
        this._trackReviewCtaSuppressed(r.id, "quiet_period", a);
        return;
      }
      if (!Pcw(r, this.storageService)) {
        this._trackReviewCtaSuppressed(r.id, "client_side_gate", a);
        return;
      }
      if (Vcw(r.id) && !(await this._shouldShowConnectSourceControlAd(r))) {
        this.logService.debug("[InAppAd] connect source control CTA suppressed: already connected or no current remote");
        return;
      }
      if (Yjm = r.id, await Lcw(this.instantiationService, r.id)) {
        this._trackReviewCtaSuppressed(r.id, "already_seen", a);
        return;
      }
    }
    ige(r.id) && (this._pendingPostCommitReviewTarget = void 0, this._pendingPostCommitReviewTargetSetAt = void 0), (ige(u.id) || gan(u.id)) && (this.logService.debug(`[InAppAd] showing review CTA: ad=${u.id} variant=${u.analyticsVariant} triggerInitiated=${a} postCommitTarget=${o !== void 0}`), s || this._trackReviewCtaShown(u, a)), this._showAd(u, s);
  }
};
FDt._PENDING_POST_COMMIT_REVIEW_TARGET_TTL_MS = 300 * 1e3, FDt._USER_INITIATED_AD_BY_TRIGGER = new Map([[r0t.IOS_DOWNLOAD_MENU, {
  adId: Ocw,
  analyticsVariant: Fcw
}]]), FDt = re([C(0, KS), C(1, wt), C(2, Tn), C(3, Gk), C(4, ei), C(5, xa), C(6, zr), C(7, Co), C(8, _n), C(9, nr), C(10, Yo), C(11, Gn), C(12, vT)], FDt);
var d9a = To(null),
  h9a = To(!1);
function qcw() {
  const e = xr(),
    t = Ug();
  t.set(d9a, null), t.set(h9a, !1);
  const n = $a(t, d9a),
    i = l => t.set(d9a, l),
    r = $a(t, h9a),
    s = l => t.set(h9a, l),
    o = e.workbenchEnvironmentService.isGlass === !0;
  let a;
  il(() => {
    o || (a = e.instantiationService.createInstance(FDt), a.onAdReady(() => {
      i(a.currentAd), s(a.isCurrentAdDevOverride);
    }), a.onAdDismissed(() => {
      i(null), s(!1);
    }), a.currentAd !== null && (i(a.currentAd), s(a.isCurrentAdDevOverride)), Rn(() => a?.dispose()));
  });
  const c = () => {
    a?.dismiss();
  };
  return _e(Dt, {
    get when() {
      return n();
    },
    get children() {
      return _e(xcw, {
        get ad() {
          return n();
        },
        get isDevOverride() {
          return r();
        },
        onDismiss: c
      });
    }
  });
}
_0(), Jw(), S2e(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), $u(), Si(), ho(), b_();