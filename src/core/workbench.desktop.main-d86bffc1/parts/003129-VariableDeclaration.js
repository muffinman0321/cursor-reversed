var fWk = Et("<div class=feedback-pane-body><div class=feedback-type-grid></div><textarea class=feedback-textarea></textarea><div class=feedback-screenshot-section><div class=feedback-screenshot-grid>"),
  vWk = Et("<span class=feedback-error-message>Please describe your feedback"),
  _Wk = Et("<span class=feedback-error-message>Couldn't send. Try again."),
  i8m = Et("<div class=feedback-pane-footer><div>"),
  bWk = Et("<div class=feedback-pane-backdrop><div class=feedback-pane-container><div class=feedback-pane-header><div class=feedback-pane-title>Send Feedback</div><div>"),
  yWk = Et('<div class="feedback-pane-body feedback-success"><div class=feedback-success-icon>\u2713</div><div class=feedback-success-title>Thanks for your feedback!</div><div class=feedback-success-message>Your feedback has been sent to the Cursor team.'),
  SWk = Et("<div><div class=feedback-type-button-title></div><div class=feedback-type-button-description>"),
  kWk = Et("<div class=feedback-screenshot-preview><img alt=Screenshot><div>"),
  wWk = Et("<div class=feedback-screenshot-dropzone>Attach screenshot"),
  CWk = Et("<input type=file accept=image/*>"),
  r8m = Fi("feedback-close", Oe.x, "Icon for closing the feedback pane."),
  s8m = To(!1),
  o8m = To(!1);
function TWk(e) {
  const t = xr(),
    n = "",
    i = Bk(t.uiOverlayService.feedbackState),
    r = He(() => i().type ?? ALe.LOW),
    s = He(() => i().description ?? ""),
    o = He(() => i().screenshots),
    a = Ug(),
    c = $a(a, s8m),
    l = L => a.set(s8m, L),
    u = $a(a, o8m),
    h = L => a.set(o8m, L),
    [p, g] = $t(!1),
    [f, v] = $t(!1);
  let b;
  const y = L => {
      const O = i();
      t.uiOverlayService.setFeedbackState({
        ...O,
        screenshots: [...O.screenshots, L]
      });
    },
    w = async () => {
      if (f()) return;
      if (s() === "") {
        l(!0);
        return;
      }
      const L = [],
        O = [];
      for (const H of o()) {
        const B = new FileReader();
        B.readAsDataURL(H);
        const G = new Promise((j, q) => {
          B.onloadend = () => {
            L.push(B.result), j();
          }, B.onerror = () => {
            q(B.error);
          };
        });
        O.push(G);
      }
      await Promise.all(O);
      const F = r();
      g(!1), v(!0);
      try {
        await e.onSubmit(F, s(), n, L), t.uiOverlayService.setFeedbackState({
          description: void 0,
          type: void 0,
          screenshots: []
        }), h(!0);
      } catch {
        g(!0);
      } finally {
        v(!1);
      }
    },
    E = L => {
      t.uiOverlayService.setFeedbackState({
        ...i(),
        type: L
      }), b?.focus();
    },
    x = L => {
      L.key === "Escape" && (L.preventDefault(), L.stopPropagation(), e.closePane());
    };
  il(() => {
    const L = setTimeout(() => b?.focus(), 20);
    window.addEventListener("keydown", x, !0), Rn(() => {
      clearTimeout(L), window.removeEventListener("keydown", x, !0);
    });
  });
  const A = L => {
      (Di ? L.metaKey : L.ctrlKey) && L.key === "Enter" && (L.preventDefault(), L.stopPropagation(), u() ? e.closePane() : f() || w().catch(console.error));
    },
    M = L => {
      const O = L.clipboardData?.items;
      if (O) {
        for (const F of O) if (F.type.startsWith("image/")) {
          const H = F.getAsFile();
          H && y(H);
          break;
        }
      }
    },
    D = [{
      type: ALe.IDEA,
      title: "Idea",
      description: "Feature request"
    }, {
      type: ALe.LOW,
      title: "Bug",
      description: "Something is off"
    }, {
      type: ALe.URGENT,
      title: "Urgent",
      description: "Can't use Cursor"
    }];
  return (() => {
    var L = bWk(),
      O = L.firstChild,
      F = O.firstChild,
      H = F.firstChild,
      B = H.nextSibling;
    return L.addEventListener("keydown", A), L.addEventListener("click", G => {
      e.closePane(), G.stopPropagation();
    }), O.addEventListener("click", G => {
      G.stopPropagation();
    }), B.addEventListener("click", () => e.closePane()), Fe(O, _e(Dt, {
      get when() {
        return !u();
      },
      get fallback() {
        return [yWk(), (() => {
          var G = i8m(),
            j = G.firstChild;
          return j.style.setProperty("flex", "1"), Fe(G, _e(Od, {
            variant: "primary",
            onClick: () => e.closePane(),
            children: "Done"
          }), null), G;
        })()];
      },
      get children() {
        return [(() => {
          var G = fWk(),
            j = G.firstChild,
            q = j.nextSibling,
            z = q.nextSibling,
            Y = z.firstChild;
          return Fe(j, _e(Nm, {
            each: D,
            children: Z => (() => {
              var X = SWk(),
                K = X.firstChild,
                Q = K.nextSibling;
              return X.addEventListener("click", () => E(Z.type)), Fe(K, () => Z.title), Fe(Q, () => Z.description), Dn(() => Ki(X, `feedback-type-button ${r() === Z.type ? "selected" : ""}`)), X;
            })()
          })), q.addEventListener("paste", M), q.addEventListener("keydown", A), q.addEventListener("input", Z => {
            l(!1), g(!1), t.uiOverlayService.setFeedbackState({
              ...i(),
              description: Z.currentTarget.value
            });
          }), ou(Z => {
            b = Z;
          }, q), Fe(Y, _e(Nm, {
            get each() {
              return o();
            },
            children: (Z, X) => {
              const K = URL.createObjectURL(Z);
              return Rn(() => URL.revokeObjectURL(K)), (() => {
                var Q = kWk(),
                  te = Q.firstChild,
                  ee = te.nextSibling;
                return Bs(te, "src", K), ee.addEventListener("click", () => {
                  t.uiOverlayService.setFeedbackState({
                    ...i(),
                    screenshots: o().filter((ne, oe) => oe !== X())
                  });
                }), Dn(() => Ki(ee, ["feedback-screenshot-remove", Ft.asClassName(r8m)].join(" "))), Q;
              })();
            }
          }), null), Fe(Y, _e(EWk, {
            onImageDrop: y
          }), null), Dn(() => Bs(q, "placeholder", r() === ALe.IDEA ? "Describe your idea..." : "Describe the issue...")), Dn(() => q.value = s()), G;
        })(), (() => {
          var G = i8m(),
            j = G.firstChild;
          return j.style.setProperty("flex", "1"), Fe(j, _e(Dt, {
            get when() {
              return c();
            },
            get children() {
              return vWk();
            }
          }), null), Fe(j, _e(Dt, {
            get when() {
              return p();
            },
            get children() {
              return _Wk();
            }
          }), null), Fe(G, _e(Od, {
            variant: "secondary",
            onClick: () => e.closePane(),
            children: "Cancel"
          }), null), Fe(G, _e(Od, {
            variant: "primary",
            get disabled() {
              return f();
            },
            onClick: () => w().catch(console.error),
            keybinding: Di ? "\u2318\u23CE" : "Ctrl+\u23CE",
            get children() {
              return f() ? "Sending..." : "Send";
            }
          }), null), G;
        })()];
      }
    }), null), Dn(() => Ki(B, ["feedback-pane-close", Ft.asClassName(r8m)].join(" "))), L;
  })();
}
var EWk = e => {
  let t, n;
  const i = c => {
      c.preventDefault(), c.stopPropagation();
    },
    r = c => {
      c.preventDefault(), c.stopPropagation(), t?.classList.add("drag-over");
    },
    s = c => {
      c.preventDefault(), c.stopPropagation(), t?.classList.remove("drag-over");
    },
    o = c => {
      c.preventDefault(), c.stopPropagation(), t?.classList.remove("drag-over");
      const l = c.dataTransfer?.files;
      if (l && l.length > 0) {
        const u = l[0];
        u.type.startsWith("image/") && e.onImageDrop(u);
      }
    },
    a = c => {
      const l = c.target.files;
      if (l && l.length > 0) {
        const u = l[0];
        u.type.startsWith("image/") && e.onImageDrop(u);
      }
    };
  return [(() => {
    var c = wWk();
    return c.addEventListener("click", l => {
      l.stopPropagation(), n?.click();
    }), c.addEventListener("drop", o), c.addEventListener("dragleave", s), c.addEventListener("dragenter", r), c.addEventListener("dragover", i), ou(l => {
      t = l;
    }, c), c;
  })(), (() => {
    var c = CWk();
    return c.addEventListener("change", a), ou(l => {
      n = l;
    }, c), c.style.setProperty("display", "none"), c;
  })()];
};
function IWk(e, t, n, i, r) {
  const s = zn(),
    o = (a, c, l, u) => {
      const h = {
        bugId: s,
        bug: c,
        priority: a,
        protoURL: "",
        contactEmail: l,
        screenshots: u
      };
      return n.executeCommand("cursor.publicLogCapture", "submitted.feedbackpane"), n.executeCommand(x_n, h).then(() => {
        r?.();
      });
    };
  return IS(() => _e(TWk, {
    closePane: () => {
      i.activeEditorPane?.focus(), r?.();
    },
    onSubmit: (...a) => (i.activeEditorPane?.focus(), o(...a))
  }), e, t);
}
ms(), wi(), $i();
var k2a = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.layoutService = e, this.instantiationService = t, this.commandService = n, this.aiFeedbackOpenService = i, this.editorService = r, this.aiFeedbackOpenService.addPopupListener(this.renderPopup.bind(this)), this.aiFeedbackOpenService.addClosePopupListener(this.dispose.bind(this));
  }
  renderPopup(e, t, n) {
    const i = IWk(e.activeContainer, t, n, this.editorService, () => i.dispose());
  }
};
k2a = re([C(0, kC), C(1, wt), C(2, Wn), C(3, Sjn), C(4, hn)], k2a), yn.as(Mu.Workbench).registerWorkbenchContribution(k2a, 3), I(), xo(), Hr(), ut(), ni();
var a8m = class A7a extends vt {
  constructor() {
    super({
      id: A_n,
      title: {
        value: A7a.LABEL,
        original: A7a.LABEL,
        mnemonicTitle: k(5306, null)
      },
      f1: !0,
      menu: {
        id: Le.MenubarHelpMenu,
        group: "3_feedback",
        order: 3
      },
      keybinding: {
        primary: Js(Pd, Me.CtrlCmd | ve.KeyG),
        mac: {
          primary: Js(Th, Me.CtrlCmd | ve.KeyG)
        },
        weight: 200
      }
    });
  }
  run(t, ...n) {
    t.get(Sjn).openPopup();
  }
};
a8m.LABEL = "Report Issue";
var xWk = a8m;
Ye(xWk);
var c8m = class R7a extends vt {
  constructor() {
    super({
      id: "cursor.giveFeedback",
      title: {
        value: R7a.LABEL,
        original: R7a.LABEL,
        mnemonicTitle: k(5307, null)
      },
      f1: !0,
      menu: {
        id: Le.MenubarHelpMenu,
        group: "3_feedback",
        order: 4
      }
    });
  }
  run(t, ...n) {
    t.get(Sjn).openPopup();
  }
};
c8m.LABEL = "Give Feedback";
var AWk = c8m;
Ye(AWk), I(), I(), we(), pr(), I(), Ve(), _0(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), Su(), I(), Ve(), Ve(), Ve(), Ve(), Ve();
var RWk = Et("<div><div>"),
  l8m = e => {
    const t = n => e.size === void 0 || e.size === "regular" ? "" : `${n}-${e.size}`;
    return (() => {
      var n = RWk(),
        i = n.firstChild;
      return n.addEventListener("mouseleave", r => e.onMouseLeave?.(r)), n.addEventListener("mouseenter", r => e.onMouseEnter?.(r)), n.addEventListener("keydown", r => {
        e.ariaLabel && (r.key === "Enter" || r.key === " ") && (r.preventDefault(), r.currentTarget.click());
      }), n.addEventListener("click", r => {
        e.onToggle(r);
      }), Dn(r => {
        var s = e.ariaLabel ? e.value : void 0,
          o = e.ariaLabel,
          a = `solid-switch ${t("solid-switch")} ${e.onColor === "blue" ? "solid-switch-on-blue" : ""}`,
          c = e.ariaLabel ? "switch" : void 0,
          l = e.style,
          u = e.ariaLabel ? 0 : void 0,
          h = e.value ? "On" : "Off",
          p = `solid-switch-toggle ${e.value ? "on" : "off"} ${t("solid-switch-toggle")}`;
        return s !== r.e && Bs(n, "aria-checked", r.e = s), o !== r.t && Bs(n, "aria-label", r.t = o), a !== r.a && Ki(n, r.a = a), c !== r.o && Bs(n, "role", r.o = c), r.i = Oa(n, l, r.i), u !== r.n && Bs(n, "tabindex", r.n = u), h !== r.s && Bs(n, "title", r.s = h), p !== r.h && Ki(i, r.h = p), r;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0,
        i: void 0,
        n: void 0,
        s: void 0,
        h: void 0
      }), n;
    })();
  };
Si(), xo(), Ar(), qp(), BDo(), I(), Ve(), Ve(), Ve(), Ve(), ti(), zo(), ho();
var MWk = Et("<span>Skip for now."),
  DWk = Et("<span>Yes, skip login."),
  PWk = Et('<div><div class=settings__buttons></div><div class="settings__item_description subheading">');
function LWk(e) {
  const t = "Please login to continue using Cursor.",
    [n, i] = $t(t);
  sn(() => {
    e.message && i(e.message);
  });
  const r = xr(),
    s = r?.cursorAuthenticationService,
    [o, a] = $t(!1),
    c = p => async g => {
      g.preventDefault();
      const f = await s.loginLink(p);
      if (f) {
        const v = p === "signup" ? "sign up" : "sign in",
          b = p === "signup" ? "Sign up link copied to clipboard" : "Sign in link copied to clipboard",
          y = new dr(p === "signup" ? "copySignUpLink" : "copySignInLink", `Copy ${v} link`, void 0, !0, async () => {
            try {
              await r.clipboardService.writeText(f), r.notificationService.info(b);
            } catch (w) {
              console.error("Failed to copy to clipboard:", w), r.notificationService.error("Failed to copy link to clipboard");
            }
          });
        r.contextMenuService.showContextMenu({
          getAnchor: () => ({
            x: g.clientX,
            y: g.clientY
          }),
          getActions: () => [y]
        });
      }
    },
    l = c("login"),
    u = c("signup"),
    h = {
      "font-size": "14px",
      padding: "8px 12px",
      "border-radius": "6px",
      width: "200px"
    };
  return (() => {
    var p = PWk(),
      g = p.firstChild,
      f = g.nextSibling;
    return p.style.setProperty("text-align", "center"), p.style.setProperty("margin-bottom", "24px"), g.style.setProperty("gap", "6px"), g.style.setProperty("align-items", "center"), Fe(g, _e(S0, {
      onClick: () => {
        s.login();
      },
      type: "primary",
      title: "Log In",
      get extras() {
        return {
          style: {
            ...h,
            border: "1px solid transparent"
          },
          onContextMenu: l
        };
      }
    }), null), Fe(g, _e(S0, {
      onClick: () => {
        s.signup();
      },
      type: "secondary",
      title: "Sign Up",
      get extras() {
        return {
          style: {
            ...h,
            border: "1px solid var(--vscode-settings-dropdownBorder)"
          },
          onContextMenu: u
        };
      }
    }), null), f.style.setProperty("margin-top", "8px"), Fe(f, _e(XT, {
      get children() {
        return [_e(Gd, {
          get when() {
            return !o();
          },
          get children() {
            return [Wr(() => n()), " ", _e(Dt, {
              get when() {
                return e.skipForNowCallback;
              },
              get children() {
                var v = MWk();
                return v.addEventListener("click", () => {
                  a(!0);
                }), v.style.setProperty("cursor", "pointer"), v.style.setProperty("text-decoration", "underline"), v;
              }
            })];
          }
        }), _e(Gd, {
          get when() {
            return o() && e.skipForNowCallback;
          },
          get children() {
            return ["Are you sure you want to skip login? You can log in later, but it takes less than a minute now, and without it, you won't be able to use any of the AI features.", " ", (() => {
              var v = DWk();
              return v.addEventListener("click", () => {
                e.skipForNowCallback?.();
              }), v.style.setProperty("cursor", "pointer"), v.style.setProperty("text-decoration", "underline"), v;
            })()];
          }
        }), _e(Gd, {
          when: !0,
          get children() {
            return n();
          }
        })];
      }
    })), p;
  })();
}
ho(), b_();
var NWk = Et("<div class=error__content><div>"),
  OWk = Et("<div class=error__content><div>You've exceeded the maximum number of requests per minute.</div><br><div>To protect our servers from abuse, we limit the number of AI requests you can make per minute. If you get this error often, please email us at <!>."),
  FWk = Et("<div>You've used up your 50 free <!> requests."),
  BWk = Et("<div class=error__content_subtitle>You can continue using <!> by subscribing to Pro. Otherwise, you can stay on our free plan by switching to auto."),
  UWk = Et("<div class=error__content_subtitle>Cursor Pro comes with other benefits too, such as unlimited Cursor Tab requests and access to all the latest models (see <a href=https://cursor.com/pricing target=_blank>cursor.com/pricing</a> for more details)."),
  $Wk = Et("<div class=cursor-settings-error-message>Invalid API Key. Please try again."),
  HWk = Et("<span class=openai-switch-text>Using key"),
  WWk = Et("<div class=openai-enabled-container>"),
  GWk = Et(`<div class=settings__item><div class=settings__item_title>Bring-your-own-key</div><div class=settings__item_description>If you'd like, you can put in your OpenAI api key to use Cursor at-cost.</div><div class=openai-settings-container><div class=openai-area><input placeholder="Enter your OpenAI API Key"><button class=cursor-settings-submit-button>Update`),
  jWk = Et("<span class=openai-switch-text>Not using key"),
  VWk = Et("<div class=error__content>You've used up your 200 free monthly cursor-small requests.<br><br>You can continue using the AI features by subscribing to a paid plan or by using your own API key. You can also wait until the next month to use your 200 free requests again.<div><div><button><div></div></button></div><div><button>Dismiss & wait until next month</button></div></div><div>You can always upgrade later in settings.</div><div><i>What's the difference between gpt-4 and cursor-small?</i> Gpt-4 is smarter than cursor-small, but slower. The devs are almost always on gpt-4, but occasionally switch to cursor-small for faster results.</div><hr>"),
  qWk = Et("<div class=error__content>");
function zWk(e) {
  const t = He(() => {
    if (e.error instanceof $it) {
      const n = e.error;
      return n.error === uo.FREE_USER_USAGE_LIMIT && (n.model.startsWith("gpt-4") || n.model.startsWith("claude-3.5-sonnet"));
    }
    return !1;
  });
  return _e(XT, {
    get children() {
      return [_e(Gd, {
        get when() {
          return t();
        },
        get children() {
          return _e(d8m, {
            get closePopup() {
              return e.closePopup;
            },
            get model() {
              return e.error.model;
            },
            get error() {
              return e.error;
            },
            get variant() {
              return e.variant;
            }
          });
        }
      }), _e(Gd, {
        get when() {
          return !t();
        },
        get children() {
          return (() => {
            const n = He(() => e.error instanceof $it ? YWk(e.error) : "Error"),
              i = He(() => _e(XT, {
                get children() {
                  return _e(Gd, {
                    get when() {
                      return e.error instanceof $it;
                    },
                    get children() {
                      return _e(XWk, {
                        get error() {
                          return e.error;
                        },
                        get closePopup() {
                          return e.closePopup;
                        }
                      });
                    }
                  });
                }
              }));
            return _e(KWk, {
              get closePopup() {
                return e.closePopup;
              },
              get title() {
                return n();
              },
              get content() {
                return i();
              },
              get variant() {
                return e.variant;
              }
            });
          })();
        }
      })];
    }
  });
}
function KWk(e) {
  const t = He(() => Ft.asClassName(Oe.error));
  return _e(lAt, {
    get variant() {
      return e.variant ?? "modal";
    },
    get icon() {
      return t();
    },
    get title() {
      return e.title;
    },
    get onDismiss() {
      return e.closePopup;
    },
    get children() {
      return e.content;
    }
  });
}
function YWk(e) {
  return e.error === uo.PRO_USER_USAGE_LIMIT ? "Many Slow Requests" : e.error === uo.FREE_USER_USAGE_LIMIT && e.model.startsWith("gpt-4") || e.error === uo.FREE_USER_USAGE_LIMIT && e.model.startsWith("gpt-3") || e.error === uo.FREE_USER_RATE_LIMIT_EXCEEDED || e.error === uo.PRO_USER_RATE_LIMIT_EXCEEDED ? "Limit Reached" : e.error === uo.NOT_LOGGED_IN ? "Login" : e.error === uo.BAD_API_KEY ? "Invalid API Key" : e.error === uo.BAD_MODEL_NAME ? "Invalid Model" : "Error";
}
function XWk(e) {
  return _e(XT, {
    get fallback() {
      return (() => {
        var t = NWk(),
          n = t.firstChild;
        return n.style.setProperty("font-size", "16px"), n.style.setProperty("margin-bottom", "10px"), n.style.setProperty("display", "flex"), n.style.setProperty("justify-content", "center"), n.style.setProperty("align-items", "center"), n.style.setProperty("padding", "0px 20px"), n.style.setProperty("color", "var(--vscode-foreground)"), Fe(n, () => e.error.toMessage()), t;
      })();
    },
    get children() {
      return [_e(Gd, {
        get when() {
          return Wr(() => e.error.error === uo.FREE_USER_USAGE_LIMIT)() && (e.error.model.startsWith("gpt-4") || e.error.model.startsWith("claude-3.5-sonnet"));
        },
        get children() {
          return _e(d8m, {
            get closePopup() {
              return e.closePopup;
            },
            get model() {
              return e.error.model;
            },
            get error() {
              return e.error;
            }
          });
        }
      }), _e(Gd, {
        get when() {
          return Wr(() => e.error.error === uo.FREE_USER_USAGE_LIMIT)() && e.error.model.startsWith("gpt-3");
        },
        get children() {
          return _e(JWk, {
            get closePopup() {
              return e.closePopup;
            },
            get model() {
              return e.error.model;
            },
            get error() {
              return e.error;
            }
          });
        }
      }), _e(Gd, {
        get when() {
          return e.error.error === uo.FREE_USER_RATE_LIMIT_EXCEEDED || e.error.error === uo.PRO_USER_RATE_LIMIT_EXCEEDED;
        },
        get children() {
          return _e(ZWk, {});
        }
      }), _e(Gd, {
        get when() {
          return e.error.error === uo.NOT_LOGGED_IN || e.error.error === uo.AGENT_REQUIRES_LOGIN;
        },
        get children() {
          return _e(eGk, {
            get closePopup() {
              return e.closePopup;
            },
            get error() {
              return e.error;
            }
          });
        }
      })];
    }
  });
}
function u8m(e) {
  il(() => {
    e.usageDataService.prefetch();
  });
  const t = He(() => {
    const i = PSr(e.usageDataService.nextUpgrade());
    return i?.kind === "dashboardAction" ? i : void 0;
  });
  return {
    target: t,
    run: () => {
      const i = t();
      return i === void 0 ? !1 : (LSr(e).runUpgradeHandOff(i.dashboardAction), !0);
    }
  };
}
function ZWk() {
  return (() => {
    var e = OWk(),
      t = e.firstChild,
      n = t.nextSibling,
      i = n.nextSibling,
      r = i.firstChild,
      s = r.nextSibling,
      o = s.nextSibling;
    return Fe(i, n3t, s), e;
  })();
}
function d8m(e) {
  const t = xr(),
    n = He(() => !1);
  sn(() => {
    const a = c => {
      c !== Ji.FREE && (e.closePopup(), e.error.rerun());
    };
    t.cursorAuthenticationService.addSubscriptionChangedListener(a), Rn(() => {
      t.cursorAuthenticationService.removeSubscriptionChangedListener(a);
    });
  });
  const i = He(() => Ft.asClassName(Oe.error)),
    r = u8m(t),
    s = He(() => {
      const a = r.target();
      return a !== void 0 ? a.title : n() ? "Free 7-day trial" : "Upgrade to Pro";
    }),
    o = () => {
      r.run() || (n() ? t.cursorAuthenticationService.pay("pro", !0) : t.cursorAuthenticationService.pay("pro"));
    };
  return _e(lAt, {
    get variant() {
      return e.variant ?? "modal";
    },
    get icon() {
      return i();
    },
    title: "Limit Reached",
    get onDismiss() {
      return e.closePopup;
    },
    secondaryButton: {
      label: "Switch to Auto",
      onClick: () => {
        t.modelConfigService.setModelConfig("composer", {
          modelName: "default",
          maxMode: !1
        }), e.closePopup(), e.error.rerun();
      }
    },
    get primaryButton() {
      return {
        label: s(),
        onClick: o
      };
    },
    get children() {
      return [(() => {
        var a = FWk(),
          c = a.firstChild,
          l = c.nextSibling,
          u = l.nextSibling;
        return a.style.setProperty("font-size", "16px"), a.style.setProperty("margin-bottom", "10px"), a.style.setProperty("color", "var(--vscode-foreground)"), Fe(a, () => e.model, l), a;
      })(), (() => {
        var a = BWk(),
          c = a.firstChild,
          l = c.nextSibling,
          u = l.nextSibling;
        return Fe(a, () => e.model, l), a;
      })(), (() => {
        var a = UWk(),
          c = a.firstChild,
          l = c.nextSibling;
        return l.style.setProperty("color", "var(--vscode-textLink-foreground)"), a;
      })()];
    }
  });
}
var w2a = To(!1),
  h8m = To(null),
  p8m = To(""),
  m8m = To("");
function QWk(e) {
  const t = xr(),
    n = t.aiSettingsService,
    i = t.cursorAuthenticationService,
    r = Ug();
  r.set(w2a, yr(() => n.getUseOpenAIKey()));
  const s = $a(r, w2a),
    o = g => {
      r.set(w2a, g);
    },
    a = $a(r, h8m),
    c = g => {
      r.set(h8m, g);
    },
    l = $a(r, p8m),
    u = g => {
      r.set(p8m, g);
    },
    h = $a(r, m8m),
    p = g => {
      r.set(m8m, g);
    };
  return sn(() => {
    n.addOpenAIKeyListener(o), i.addOpenAIKeyChangedListener(u), Rn(() => {
      n.removeOpenAIKeyListener(o), i.removeOpenAIKeyChangedListener(u);
    });
  }), sn(() => {
    n.getApiKey().then(g => {
      g && u(g);
    });
  }), sn(() => {
    p(l());
  }), sn(() => {
    h() !== null && c(null);
  }), (() => {
    var g = GWk(),
      f = g.firstChild,
      v = f.nextSibling,
      b = v.nextSibling,
      y = b.firstChild,
      w = y.firstChild,
      E = w.nextSibling;
    return w.addEventListener("input", x => {
      p(x.currentTarget.value);
    }), Bs(w, "spellcheck", !1), E.addEventListener("click", () => {
      n.setOpenAIKey(h()).then(x => {
        x !== !0 ? c(!1) : (c(!0), e.onClose(), e.error.rerun());
      });
    }), Fe(b, _e(Dt, {
      get when() {
        return a() === !1;
      },
      get children() {
        return $Wk();
      }
    }), null), Fe(b, _e(Dt, {
      get when() {
        return l();
      },
      get children() {
        var x = WWk();
        return Fe(x, _e(l8m, {
          get value() {
            return s();
          },
          onToggle: () => n.setUseOpenAIKey(!s())
        }), null), Fe(x, _e(Dt, {
          get when() {
            return s();
          },
          get fallback() {
            return jWk();
          },
          get children() {
            return HWk();
          }
        }), null), x;
      }
    }), null), Dn(() => Ki(w, `settings__item_textarea
										${a() === !1 ? "input-error" : a() === !0 ? "input-success" : ""}`)), Dn(() => w.value = h() || ""), g;
  })();
}
function JWk(e) {
  const t = xr();
  sn(() => {
    const o = a => {
      (a === Ji.PRO || a === Ji.PRO_PLUS || a === Ji.ULTRA || VLe(a)) && (e.closePopup(), e.error.rerun());
    };
    t.cursorAuthenticationService.addSubscriptionChangedListener(o), Rn(() => {
      t.cursorAuthenticationService.removeSubscriptionChangedListener(o);
    });
  });
  const n = He(() => !1),
    i = u8m(t),
    r = () => {
      i.run() || (n() ? t.cursorAuthenticationService.pay("pro", !0) : t.cursorAuthenticationService.pay("pro"));
    },
    s = He(() => {
      const o = i.target();
      return o !== void 0 ? o.title : n() ? "Free 7-day trial" : "Upgrade to Pro & Get unlimited cursor-small";
    });
  return (() => {
    var o = VWk(),
      a = o.firstChild,
      c = a.nextSibling,
      l = c.nextSibling,
      u = l.nextSibling,
      h = u.nextSibling,
      p = h.firstChild,
      g = p.firstChild,
      f = g.firstChild,
      v = p.nextSibling,
      b = v.firstChild,
      y = h.nextSibling,
      w = y.nextSibling,
      E = w.nextSibling;
    return h.style.setProperty("display", "grid"), h.style.setProperty("grid-template-columns", "1fr 1fr"), h.style.setProperty("justify-items", "center"), h.style.setProperty("margin-top", "30px"), h.style.setProperty("margin-bottom", "20px"), p.style.setProperty("display", "flex"), p.style.setProperty("justify-content", "center"), g.addEventListener("click", r), g.style.setProperty("background-color", "var(--vscode-button-background)"), g.style.setProperty("border", "solid"), g.style.setProperty("border-width", "1px"), g.style.setProperty("border-radius", "10px"), g.style.setProperty("color", "var(--vscode-button-foreground)"), g.style.setProperty("cursor", "pointer"), g.style.setProperty("padding", "10px 20px"), g.style.setProperty("gap", "7px"), g.style.setProperty("display", "flex"), g.style.setProperty("align-items", "center"), f.style.setProperty("color", "var(--vscode-button-foreground)"), Fe(g, s, null), v.style.setProperty("display", "flex"), v.style.setProperty("justify-content", "center"), b.addEventListener("click", () => {
      e.closePopup();
    }), b.style.setProperty("text-decoration", "underline"), b.style.setProperty("text-underline-offset", "2px"), b.style.setProperty("background-color", "transparent"), b.style.setProperty("border", "none"), b.style.setProperty("cursor", "pointer"), b.style.setProperty("color", "var(--vscode-foreground)"), y.style.setProperty("text-align", "center"), y.style.setProperty("font-size", "12px"), y.style.setProperty("opacity", "0.5"), y.style.setProperty("margin-bottom", "20px"), w.style.setProperty("font-size", "12px"), w.style.setProperty("opacity", "0.5"), E.style.setProperty("margin-top", "20px"), E.style.setProperty("margin-bottom", "20px"), Fe(o, _e(QWk, {
      onClose: () => e.closePopup(),
      get error() {
        return e.error;
      }
    }), null), Dn(x => {
      var A = t.themeService.getColorTheme().getColor("button.background")?.lighten(.3).toString(),
        M = Ft.asClassName(Oe.rocket);
      return A !== x.e && ((x.e = A) != null ? g.style.setProperty("border-color", A) : g.style.removeProperty("border-color")), M !== x.t && Ki(f, x.t = M), x;
    }, {
      e: void 0,
      t: void 0
    }), o;
  })();
}
function eGk(e) {
  const t = xr();
  sn(() => {
    const i = r => {
      r && (e.closePopup(), e.error.rerun());
    };
    t.cursorAuthenticationService.addLoginChangedListener(i), Rn(() => {
      t.cursorAuthenticationService.removeLoginChangedListener(i);
    });
  });
  const n = He(() => {
    switch (e.error.error) {
      case uo.NOT_LOGGED_IN:
        return "Please login to continue using Cursor.";
      case uo.AGENT_REQUIRES_LOGIN:
        return "As a safety measure for our users, please login to use AI agents.";
      default:
        return;
    }
  });
  return (() => {
    var i = qWk();
    return Fe(i, _e(LWk, {
      get message() {
        return n();
      }
    })), i;
  })();
}
function tGk(e, t, n, i) {
  return IS(() => _e(zWk, {
    error: e,
    closePopup: () => {
      i?.();
    }
  }), t, n);
}
ms(), fz(), BDo();
var C2a = class extends Ee {
  constructor(e) {
    super(), this.aiErrorService = e, this._errorsPopup = this._register(new on()), this.aiErrorService.addErrorPopupHandler(this.renderPopup.bind(this));
  }
  renderPopup(e, t, n) {
    if (e instanceof $it) {
      const i = tGk(e, t.activeContainer, n, () => i.dispose());
      this._errorsPopup.value = i;
    }
  }
  dispose() {
    this.aiErrorService.removeErrorPopupHandler(this.renderPopup.bind(this)), this._errorsPopup.clear(), super.dispose();
  }
};
C2a = re([C(0, oTt)], C2a), yn.as(Mu.Workbench).registerWorkbenchContribution(C2a, 3), I(), I(), nt(), Obe(), Mn(), lo(), eo(), qn(), Vn(), Fo(), sE(), Xn(), ap(), Na(), we(), $u(), jr(), Bg(), Cw(), ni(), Ct(), ro(), hm(), Xa(), qp(), fm(), lT(), w0t(), g7e(), ti(), xo(), fv(), Wi(), ii(), Qt(), Tu(), di(), Su(), Tg(), tr(), $I(), e9(), B0(), Sn(), Yy(), vR(), wo(), V7n(), mye(), sd(), OA(), pr(), Tp(), I(), G1t();
var nGk = 6e4,
  iGk = 6e4,
  rGk = class {
    constructor(e, t = nGk, n = Date.now, i) {
      this.deps = e, this.hasFetchedThisSession = !1, this.latestFetchAttempt = 0, this.cachedRequest = new W1t({
        cacheTtlMs: t,
        timeoutMs: iGk,
        _testing: {
          now: n,
          createTimeoutSignal: i
        }
      });
    }
    async fetch(e) {
      if (!this.deps.isAuthenticated()) {
        this.hasFetchedThisSession && this.clear();
        return;
      }
      try {
        await this.cachedRequest.get(async t => {
          const n = ++this.latestFetchAttempt,
            i = await this.deps.fetchPricingInfo(t);
          t.aborted || n !== this.latestFetchAttempt || (this.deps.storePricingInfo(i), this.hasFetchedThisSession = !0);
        }, {
          forceRefresh: e?.onlyIfStale !== !0
        });
      } catch (t) {
        this.deps.logError("Error fetching user pricing info:", t);
      }
    }
    clear() {
      this.latestFetchAttempt++, this.deps.clearStore(), this.hasFetchedThisSession = !1, this.cachedRequest.invalidate();
    }
  };
Ul(), qE(), Ov(), gn(), Bv(), G1t(), sMo(), I(), Fo();
function sGk(e) {
  return e.hasBilling && e.seats > 0;
}
function T2a(e) {
  return (e ?? "").split(",").map(Number).filter(t => t !== 0 && !isNaN(t));
}
function oGk(e) {
  if (!(e.hasAllowedTeamPolicy || e.hasWorkspaceTeamEnforcement)) return {
    action: "enforce",
    deferralStartedAt: void 0
  };
  if (e.hasRefreshedMembership) return {
    action: "enforce",
    deferralStartedAt: void 0
  };
  const n = e.hasCachedTeamMembership ?? !1,
    i = e.consecutiveMembershipFailures ?? 0,
    r = e.maxMembershipFailures ?? 0;
  if (n && i < r) return {
    action: "defer",
    deferralStartedAt: void 0
  };
  const s = e.deferralStartedAt ?? e.now;
  return e.now - s < e.maxDeferralMs ? {
    action: "defer",
    deferralStartedAt: s
  } : {
    action: "enforce",
    deferralStartedAt: s
  };
}
function aGk(e) {
  const t = e.newUsageEligibleTeamIds.length === 0,
    n = e.existingTeamIds.length > 0;
  if (!t || !n) return {
    action: "accept",
    consecutiveEmptyResults: 0
  };
  const i = e.consecutiveEmptyResults + 1;
  return i >= e.maxEmptyResults ? {
    action: "accept",
    consecutiveEmptyResults: 0
  } : {
    action: "holdLastKnownGood",
    consecutiveEmptyResults: i
  };
}
function cGk(e) {
  return !(e.previousAuthId !== void 0 && e.previousAuthId === e.newAuthId);
}
var lGk = "x-cursor-mdm-signin-policy",
  uGk = "v1.",
  g8m = "sign_in_policy_violation",
  f8m = "Sign-in on this device is restricted by your organization's device policy. Sign in with an allowed account to continue.";
function E2a(e) {
  return (e ?? "").split(",").map(t => t.trim()).filter(t => t.length > 0);
}
function dGk(e) {
  return E2a(e).filter(t => /^\d+$/.test(t)).map(t => BigInt(t).toString()).filter(t => t !== "0");
}
function hGk(e) {
  let t = e.trim().toLowerCase();
  if (t.startsWith("@") && (t = t.slice(1)), !(t.length === 0 || t.includes("@") || /\s/.test(t))) return t;
}
function pGk(e) {
  const t = e.lastIndexOf("@");
  if (!(t === -1 || t === e.length - 1)) return e.slice(t + 1).trim().toLowerCase();
}