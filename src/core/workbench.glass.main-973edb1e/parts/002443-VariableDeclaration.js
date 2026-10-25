var Cws,
  $9g,
  H9g,
  W9g,
  G9g,
  Tws,
  Ews,
  Iws,
  pNn,
  vF0 = L({
    "ComposerActionNotification.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), Vo(), vs(), Yi(), na(), o_(), gF0(), Cws = Ct("<span>"), $9g = Ct('<img alt="Notification icon">'), H9g = Ct("<div>"), W9g = Ct("<span title=Dismiss><span>"), G9g = Ct("<button class=composer-action-notification><span>"), Tws = ys(null), Ews = ys(!1), Iws = ys(!1), pNn = ys(void 0);
    }
  });
function q9g(t) {
  const e = as(),
    [n, i] = Yt(!1),
    r = () => {
      i(!0), setTimeout(() => {
        e.mcpInstallationService.clearMCPSuccessNotification(), i(!1);
      }, 200);
    };
  return (() => {
    var s = z9g(),
      o = s.firstChild,
      a = o.firstChild,
      l = a.firstChild,
      c = a.nextSibling,
      u = c.firstChild,
      d = c.nextSibling,
      h = d.firstChild,
      p = h.firstChild;
    return s.style.setProperty("position", "relative"), s.style.setProperty("margin-top", "8px"), s.style.setProperty("margin-bottom", "6px"), s.style.setProperty("width", "100%"), s.style.setProperty("box-sizing", "border-box"), s.style.setProperty("font-family", "var(--vscode-font-family)"), s.style.setProperty("transition", "opacity 0.2s ease-out"), o.style.setProperty("position", "relative"), o.style.setProperty("background-color", "var(--vscode-input-background)"), o.style.setProperty("border", "1px solid var(--cursor-stroke-secondary)"), `${$ki}px` != null ? o.style.setProperty("border-radius", `${$ki}px`) : o.style.removeProperty("border-radius"), o.style.setProperty("padding", "0.5rem"), o.style.setProperty("min-height", "36px"), o.style.setProperty("display", "flex"), o.style.setProperty("align-items", "center"), o.style.setProperty("gap", "12px"), o.style.setProperty("box-sizing", "border-box"), a.style.setProperty("flex-shrink", "0"), a.style.setProperty("display", "flex"), a.style.setProperty("align-items", "center"), a.style.setProperty("justify-content", "center"), a.style.setProperty("width", "20px"), a.style.setProperty("height", "20px"), a.style.setProperty("background-color", "var(--vscode-input-background)"), a.style.setProperty("line-height", "20px"), l.style.setProperty("font-size", "14px"), l.style.setProperty("color", "var(--vscode-input-placeholderForeground)"), l.style.setProperty("line-height", "1"), c.style.setProperty("flex", "1"), c.style.setProperty("min-width", "0"), c.style.setProperty("display", "flex"), c.style.setProperty("flex-direction", "column"), c.style.setProperty("gap", "4px"), u.style.setProperty("font-size", "12px"), u.style.setProperty("color", "var(--vscode-input-placeholderForeground)"), u.style.setProperty("line-height", "1.3"), u.style.setProperty("white-space", "nowrap"), u.style.setProperty("overflow", "hidden"), u.style.setProperty("text-overflow", "ellipsis"), je(u, () => t.message), d.style.setProperty("flex-shrink", "0"), d.style.setProperty("display", "flex"), d.style.setProperty("align-items", "center"), d.style.setProperty("gap", "8px"), je(d, Ie(dl, {
      variant: "primary",
      disabled: !0,
      style: {
        "font-size": "12px",
        padding: "2px 8px",
        "white-space": "nowrap",
        color: "white",
        visibility: "hidden"
      },
      children: "Enable"
    }), h), h.addEventListener("blur", f => {
      f.currentTarget.style.backgroundColor = "transparent";
    }), h.addEventListener("focus", f => {
      f.currentTarget.style.backgroundColor = "var(--vscode-toolbar-hoverBackground)";
    }), h.addEventListener("mouseleave", f => {
      f.currentTarget.style.backgroundColor = "transparent";
    }), h.addEventListener("mouseenter", f => {
      f.currentTarget.style.backgroundColor = "var(--vscode-toolbar-hoverBackground)";
    }), h.addEventListener("click", r), h.style.setProperty("background", "transparent"), h.style.setProperty("border", "none"), h.style.setProperty("padding", "2px"), h.style.setProperty("cursor", "pointer"), h.style.setProperty("display", "flex"), h.style.setProperty("align-items", "center"), h.style.setProperty("justify-content", "center"), h.style.setProperty("border-radius", "4px"), h.style.setProperty("transition", "background-color 0.2s"), p.style.setProperty("font-size", "14px"), p.style.setProperty("color", "var(--vscode-icon-foreground)"), Wn(f => {
      var g = n() ? 0 : 1,
        _ = ni.asClassName(yt.check),
        b = ni.asClassName(yt.close);
      return g !== f.e && ((f.e = g) != null ? s.style.setProperty("opacity", g) : s.style.removeProperty("opacity")), _ !== f.t && Lr(l, f.t = _), b !== f.a && Lr(p, f.a = b), f;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), s;
  })();
}
var z9g,
  _F0 = L({
    "ComposerMCPSuccessNotification.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), na(), Vo(), W1(), Bg(), z9g = Ct("<div><div><div><span></span></div><div><div></div></div><div><button type=button aria-label=Dismiss><span>");
    }
  }),
  xws,
  lKe,
  u4l,
  d4l,
  V9g,
  K9g,
  tut = L({
    "composerPaneContexts.js"() {
      "use strict";

      E(), _i(), xws = L3({
        isStandalone: () => !1,
        hasScrollInset: () => !1,
        cloudAgentResubmitGateEnabled: () => !1,
        switchModeAcceptKeybinding: () => {},
        firstUnreadBubbleId: () => {}
      }), lKe = L3(() => {}), u4l = L3(), d4l = L3(), V9g = L3(), K9g = L3();
    }
  }),
  bF0 = L({
    "modal.css"() {}
  }),
  Y9g,
  X9g,
  rDe,
  nut = L({
    "modal.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), vs(), na(), bF0(), _i(), Vo(), Y9g = Ct("<div>"), X9g = Ct("<div class=cursor-modal-backing><div><div class=cursor-modal-interior>"), rDe = t => {
        const e = fMn();
        return tu(() => {
          const n = i => {
            i.key === "Escape" && t.closeModal();
          };
          e.window.addEventListener("keydown", n), Zn(() => {
            e.window.removeEventListener("keydown", n);
          });
        }), (() => {
          var n = X9g(),
            i = n.firstChild,
            r = i.firstChild;
          return n.addEventListener("click", s => {
            s.stopPropagation(), !t.disableClickOff && t.closeModal();
          }), i.addEventListener("click", s => {
            s.stopPropagation();
          }), Sbe(i, p1({
            get class() {
              return `cursor-overlay-div cursor-modal-container ${t.center ? "cursor-center" : ""}`;
            }
          }, () => t.extras, {
            get style() {
              return {
                ...t.extras?.style,
                ...(t.balanceSides ? {
                  "padding-right": "24px"
                } : {})
              };
            }
          }), !1, !0), je(r, Ie(Bt, {
            get when() {
              return !t.disableX;
            },
            get children() {
              var s = Y9g();
              return s.addEventListener("click", () => {
                t.closeModal();
              }), Wn(o => {
                var a = ["cursor-modal-dismiss", ni.asClassName(yt.x)].join(" "),
                  l = t.xOpacity;
                return a !== o.e && Lr(s, o.e = a), l !== o.t && ((o.t = l) != null ? s.style.setProperty("opacity", l) : s.style.removeProperty("opacity")), o;
              }, {
                e: void 0,
                t: void 0
              }), s;
            }
          }), null), je(r, () => t.children, null), Wn(s => {
            var o = `rgba(0, 0, 0, ${t.backOpacity ?? .2})`,
              a = t.interiorStyle;
            return o !== s.e && ((s.e = o) != null ? n.style.setProperty("background-color", o) : n.style.removeProperty("background-color")), s.t = Ka(r, a, s.t), s;
          }, {
            e: void 0,
            t: void 0
          }), n;
        })();
      };
    }
  }),
  yF0 = L({
    "ComposerWarningPopup.css"() {}
  });
function TAt(t) {
  const e = as(),
    [n, i] = Yt(!1),
    r = vt(() => t.variant ?? "inline");
  let s, o, a;
  const [l, c, u] = tye(),
    d = "composer-warning-dropdown-" + Math.random().toString(36).substring(2, 15),
    h = () => {
      if (!t.onHeightChange) return;
      if (!t.positionBottom || r() !== "inline") {
        t.onHeightChange(0);
        return;
      }
      const M = o;
      if (!M) {
        t.onHeightChange(0);
        return;
      }
      const N = M.getBoundingClientRect().height,
        O = t.positionBottom ? 4 : 0;
      t.onHeightChange(N > 0 ? N + O : 0);
    };
  jn(() => {
    if (!t.onHeightChange) return;
    const M = r() === "inline",
      N = !!t.positionBottom;
    let O = !1;
    queueMicrotask(() => {
      if (O || !t.onHeightChange) return;
      if (!M || !N) {
        t.onHeightChange(0);
        return;
      }
      const U = o;
      if (!U) {
        t.onHeightChange(0);
        return;
      }
      a || (a = new ResizeObserver(() => {
        h();
      })), a.observe(U), h();
    }), Zn(() => {
      O = !0, a && o && a.unobserve(o);
    });
  }), Zn(() => {
    a && a.disconnect(), t.onHeightChange?.(0);
  }), tu(() => {
    if (r() === "modal") {
      const M = N => {
        A(N);
      };
      window.addEventListener("keydown", M, !0), Zn(() => {
        window.removeEventListener("keydown", M, !0);
      }), s && s.focus();
    }
  });
  const p = vt(() => t.primaryButtonKeybinding ?? ["enter"]),
    f = vt(() => t.secondaryButtonKeybinding ?? (vr ? ["meta", "enter"] : ["ctrl", "enter"])),
    g = vt(() => t.tertiaryButtonKeybinding),
    _ = vt(() => t.closeKeybinding ?? ["escape"]),
    b = M => {
      if (!(!M || M.length === 0)) return M.map(N => {
        const O = N.toLowerCase().trim();
        return O === "meta" || O === "cmd" || O === "command" ? "\u2318" : O === "ctrl" || O === "control" ? "^" : O === "alt" || O === "opt" || O === "option" ? "\u2325" : O === "shift" ? "\u21E7" : O === "enter" || O === "return" ? "\u23CE" : O === "escape" || O === "esc" ? "Esc" : N.charAt(0).toUpperCase() + N.slice(1).toLowerCase();
      }).join("");
    },
    y = vt(() => {
      const M = t.secondaryDropdown;
      return M ? M.options.find(O => O.id === M.selectedId)?.label ?? M.selectedId : "";
    }),
    S = () => {
      const M = t.secondaryDropdown;
      return M ? [{
        type: "items",
        items: M.options.map(O => ({
          id: O.id,
          title: O.label,
          textColor: "var(--cursor-text-secondary)",
          showType: M.selectedId === O.id ? "check" : void 0,
          onClick: () => {
            M.onSelect(O.id), u();
          }
        }))
      }] : [];
    },
    k = () => Ie(Z_, {
      get codicon() {
        return yt.xTwo;
      },
      get onClick() {
        return t.onDismiss;
      },
      class: "h-[14px] w-[16px] p-0 ml-auto composer-warning-popup-close-button",
      iconClass: "!text-[15px]"
    }),
    w = vt(() => t.primaryButton || t.secondaryButton || t.tertiaryButton),
    T = vt(() => {
      const M = t.toolbarHeight;
      if (t.positionBottom && M !== void 0) return {
        "margin-bottom": `${M + 4}px`
      };
    }),
    I = (M, N, O) => {
      if (!N || N.length === 0) return !1;
      let U = !1,
        j = !1,
        $ = !1,
        H = !1,
        W = null;
      for (const K of N) {
        const G = K.toLowerCase().trim();
        G === "ctrl" || G === "control" ? U = !0 : G === "cmd" || G === "meta" || G === "command" ? j = !0 : G === "alt" || G === "option" ? $ = !0 : G === "shift" ? H = !0 : W = G;
      }
      return U && !O.ctrlKey || j && !O.metaKey || $ && !O.altKey || H && !O.shiftKey || !U && O.ctrlKey || !j && O.metaKey || !$ && O.altKey || !H && O.shiftKey ? !1 : W ? M.toLowerCase() === W : !0;
    },
    A = M => {
      if (r() === "modal") {
        if (I(M.key, p(), M) && t.primaryButton) {
          M.preventDefault(), M.stopImmediatePropagation(), t.primaryButton.onClick();
          return;
        }
        if (I(M.key, f(), M) && t.secondaryButton) {
          M.preventDefault(), M.stopImmediatePropagation(), t.secondaryButton.onClick();
          return;
        }
        if (I(M.key, g(), M) && t.tertiaryButton) {
          M.preventDefault(), M.stopImmediatePropagation(), t.tertiaryButton.onClick();
          return;
        }
        if (I(M.key, _(), M)) {
          M.preventDefault(), M.stopImmediatePropagation(), t.onDismiss?.();
          return;
        }
        M.preventDefault(), M.stopImmediatePropagation();
        return;
      }
      if (I(M.key, p(), M) && t.primaryButton) {
        M.preventDefault(), M.stopImmediatePropagation(), t.primaryButton.onClick();
        return;
      }
      if (I(M.key, f(), M) && t.secondaryButton) {
        M.preventDefault(), M.stopImmediatePropagation(), t.secondaryButton.onClick();
        return;
      }
      if (I(M.key, g(), M) && t.tertiaryButton) {
        M.preventDefault(), M.stopImmediatePropagation(), t.tertiaryButton.onClick();
        return;
      }
      I(M.key, _(), M) && (M.preventDefault(), M.stopImmediatePropagation(), t.onDismiss?.());
    },
    P = () => [Ie(Bt, {
      get when() {
        return t.icon || t.title;
      },
      get children() {
        var M = Q9g();
        return je(M, (() => {
          var N = Kr(() => !!t.icon);
          return () => N() && (() => {
            var O = Aws();
            return Wn(() => Lr(O, `${t.icon} composer-warning-popup-icon`)), O;
          })();
        })(), null), je(M, (() => {
          var N = Kr(() => !!t.title);
          return () => N() && (() => {
            var O = nBg();
            return je(O, Ie(o2, {
              get fallback() {
                return t.title;
              },
              get children() {
                return Ie(Up, {
                  get when() {
                    return typeof t.title == "string";
                  },
                  get children() {
                    var U = tBg();
                    return je(U, () => t.title), U;
                  }
                });
              }
            }), null), je(O, Ie(Bt, {
              get when() {
                return Kr(() => !!t.onDismiss)() && r() === "inline";
              },
              get children() {
                return k();
              }
            }), null), O;
          })();
        })(), null), je(M, Ie(Bt, {
          get when() {
            return Kr(() => !!(!t.title && t.onDismiss && t.icon))() && r() === "inline";
          },
          get children() {
            return k();
          }
        }), null), M;
      }
    }), Ie(Bt, {
      get when() {
        return t.message;
      },
      get children() {
        var M = Z9g();
        return je(M, (() => {
          var N = Kr(() => typeof t.message == "string");
          return () => N() ? (() => {
            var O = Aws();
            return je(O, Ie(oBg, {
              allowCommandLinks: !0,
              class: "text-[12px] select-text [color:var(--vscode-foreground)]",
              finished: !0,
              get rawText() {
                return t.message;
              },
              services: {
                openLink: (U, j) => {
                  if (/^https?:\/\//i.test(U)) {
                    if (e.analyticsService.trackEvent("composer.warning_popup.https_link_clicked", {
                      url: U
                    }), j.openInBrowser) {
                      wie(e.openerService, U, {
                        openExternal: !0
                      });
                      return;
                    }
                    e.commandService.executeCommand("workbench.action.openBrowserEditor", {
                      url: U
                    });
                    return;
                  }
                  wie(e.openerService, U, {
                    allowCommands: j.allowCommands && !!t.allowCommandLinksPotentiallyUnsafe
                  });
                }
              }
            })), Wn(() => Lr(O, t.title ? "composer-warning-message-with-title" : "composer-warning-message-without-title")), O;
          })() : (() => {
            var O = Aws();
            return je(O, () => t.message), Wn(() => Lr(O, `composer-error-message ${t.title ? "composer-warning-message-with-title" : "composer-warning-message-without-title"}`)), O;
          })();
        })()), M;
      }
    }), Ie(Bt, {
      get when() {
        return t.children;
      },
      get children() {
        var M = J9g();
        return je(M, () => t.children), M;
      }
    }), Ie(Bt, {
      get when() {
        return w();
      },
      get children() {
        var M = eBg(),
          N = M.firstChild;
        return je(M, Ie(Bt, {
          get when() {
            return t.tertiaryButton;
          },
          children: O => Ie(dl, {
            get id() {
              return O().id;
            },
            variant: "text",
            get onClick() {
              return O().onClick;
            },
            get class() {
              return `h-fit composer-warning-button composer-warning-button-tertiary ${O().class || ""}`;
            },
            get style() {
              return O().style;
            },
            get textStyle() {
              return O().textStyle;
            },
            get hintText() {
              return t.tertiaryButtonHintText;
            },
            get isLoading() {
              return O().isLoading;
            },
            get "data-testid"() {
              return O().testId;
            },
            get keybinding() {
              return b(g());
            },
            get children() {
              var U = Rws();
              return je(U, () => O().label), U;
            }
          })
        }), N), je(N, Ie(Bt, {
          get when() {
            return t.primaryButton || t.secondaryButton;
          },
          get children() {
            return [Ie(Bt, {
              get when() {
                return t.secondaryButton;
              },
              children: O => Ie(dl, {
                get id() {
                  return O().id;
                },
                get variant() {
                  return O().variant ?? "secondary";
                },
                get onClick() {
                  return O().onClick;
                },
                get class() {
                  return `h-fit composer-warning-button ${O().class || ""}`;
                },
                get style() {
                  return O().style;
                },
                get textStyle() {
                  return O().textStyle;
                },
                get hintText() {
                  return t.secondaryButtonHintText;
                },
                get isLoading() {
                  return O().isLoading;
                },
                get "data-testid"() {
                  return O().testId;
                },
                get keybinding() {
                  return b(f());
                },
                get children() {
                  var U = Rws();
                  return je(U, () => O().label), U;
                }
              })
            }), Ie(Bt, {
              get when() {
                return t.secondaryDropdown && !t.secondaryButton;
              },
              get children() {
                return [Ie(dl, {
                  id: d,
                  variant: "text",
                  class: "composer-tool-call-allowlist-button h-fit",
                  get rightCodicon() {
                    return yt.chevronDown;
                  },
                  onClick: O => {
                    if (O.preventDefault(), O.stopPropagation(), l()) {
                      u();
                      return;
                    }
                    const U = O.currentTarget.getBoundingClientRect();
                    c({
                      x: U.left - 6,
                      y: U.bottom + 3
                    });
                  },
                  get children() {
                    return y();
                  }
                }), Ie(Bt, {
                  get when() {
                    return l();
                  },
                  children: O => Ie(RMe, {
                    width: 180,
                    get position() {
                      return O();
                    },
                    onClose: () => {
                      u();
                    },
                    get sections() {
                      return S();
                    }
                  })
                })];
              }
            }), Ie(Bt, {
              get when() {
                return t.primaryButton;
              },
              children: O => Ie(dl, {
                get id() {
                  return O().id;
                },
                variant: "primary",
                get onClick() {
                  return O().onClick;
                },
                get class() {
                  return `h-fit composer-warning-button ${O().class || ""}`;
                },
                get style() {
                  return O().style;
                },
                get textStyle() {
                  return O().textStyle;
                },
                get hintText() {
                  return t.primaryButtonHintText;
                },
                get isLoading() {
                  return O().isLoading;
                },
                get "data-testid"() {
                  return O().testId;
                },
                get keybinding() {
                  return b(p());
                },
                get children() {
                  var U = Rws();
                  return je(U, () => O().label), U;
                }
              })
            })];
          }
        })), Wn(O => {
          var U = ["composer-warning-popup-control-row", "flex gap-1.5", t.tertiaryButton ? "justify-between" : "justify-end", "items-center flex-row"].filter(Boolean).join(" "),
            j = `flex gap-1.5 items-center ${t.wrapButtons ? "flex-wrap" : ""}`;
          return U !== O.e && Lr(M, O.e = U), j !== O.t && Lr(N, O.t = j), O;
        }, {
          e: void 0,
          t: void 0
        }), M;
      }
    })];
  return [Ie(Bt, {
    get when() {
      return r() === "modal";
    },
    get children() {
      return Ie(rDe, {
        get closeModal() {
          return t.onDismiss ?? (() => {});
        },
        backOpacity: .3,
        xOpacity: .5,
        disableClickOff: !1,
        center: !0,
        get disableX() {
          return !t.onDismiss;
        },
        extras: {
          style: {
            width: "520px",
            "max-width": "90vw",
            padding: "0"
          }
        },
        interiorStyle: {
          padding: "12px"
        },
        get children() {
          var M = iBg();
          M.addEventListener("keydown", A);
          var N = s;
          return typeof N == "function" ? td(N, M) : s = M, je(M, P), M;
        }
      });
    }
  }), Ie(Bt, {
    get when() {
      return r() === "inline";
    },
    get children() {
      return [Kr(() => Kr(() => !!t.showBackdrop)() && sBg()), (() => {
        var M = rBg();
        return M.addEventListener("focusout", () => i(!1)), M.addEventListener("focusin", () => i(!0)), M.addEventListener("keydown", N => {
          n() && A(N);
        }), td(N => {
          o = N ?? void 0;
        }, M), je(M, P), Wn(N => {
          var O = ["flex flex-col", "border-[var(--vscode-dropdown-border)] border border-solid absolute -left-px -right-px z-[11]", "p-3 rounded-lg shadow-md fade-in-fast", t.positionBottom && t.toolbarHeight === void 0 ? "bottom-full mb-1" : t.positionBottom ? "bottom-full" : "top-full mt-1", "composer-warning-popup"].join(" "),
            U = T();
          return O !== N.e && Lr(M, N.e = O), N.t = Ka(M, U, N.t), N;
        }, {
          e: void 0,
          t: void 0
        }), M;
      })()];
    }
  })];
}
var Q9g,
  Z9g,
  J9g,
  eBg,
  Aws,
  tBg,
  nBg,
  Rws,
  iBg,
  rBg,
  sBg,
  oBg,
  h4l = L({
    "ComposerWarningPopup.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), Ri(), Pw(), Vo(), g9e(), W1(), BF(), nye(), nut(), FEt(), f9e(), yF0(), Q9g = Ct('<div class="flex gap-1.5 items-start flex-wrap">'), Z9g = Ct('<div class="text-[12px] select-text [color:var(--vscode-foreground)] min-w-0">'), J9g = Ct("<div class=composer-warning-popup-children>"), eBg = Ct("<div><div>"), Aws = Ct("<div>"), tBg = Ct("<div class=composer-error-title>"), nBg = Ct('<div class="flex gap-1 items-center flex-1">'), Rws = Ct("<span class=composer-warning-button-text>"), iBg = Ct('<div class="flex flex-col gap-4 composer-warning-modal-content"tabindex=-1>'), rBg = Ct("<div tabindex=-1>"), sBg = Ct('<div class="absolute inset-0 z-10 pointer-events-none">'), oBg = tx(PMe);
    }
  });
function mNn(t) {
  return {
    async listMarketplacePlugins(e) {
      return await (await t.dashboardClient()).listMarketplacePlugins(new VCt(e), {
        headers: bh(xi())
      });
    },
    async listMarketplaces(e) {
      return await (await t.dashboardClient()).listMarketplaces(new Qwi(e), {
        headers: bh(xi())
      });
    },
    async listUserPluginInstalls(e) {
      return await (await t.dashboardClient()).listUserPluginInstalls(new CJr(e), {
        headers: bh(xi())
      });
    },
    async getPlugin(e) {
      return await (await t.dashboardClient()).getPlugin(new kza(e), {
        headers: bh(xi())
      });
    },
    async installUserPlugin(e) {
      return await (await t.dashboardClient()).installUserPlugin(new Uot(e), {
        headers: bh(xi())
      });
    },
    async installTeamPlugin(e) {
      return await (await t.dashboardClient()).installTeamPlugin(new vIn(e), {
        headers: bh(xi())
      });
    },
    async updateUserPluginInstall(e) {
      return await (await t.dashboardClient()).updateUserPluginInstall(new xza(e), {
        headers: bh(xi())
      });
    },
    async uninstallUserPlugin(e) {
      return await (await t.dashboardClient()).uninstallUserPlugin(new TJr(e), {
        headers: bh(xi())
      });
    },
    async uninstallTeamPlugin(e) {
      return await (await t.dashboardClient()).uninstallTeamPlugin(new EJr(e), {
        headers: bh(xi())
      });
    },
    async addMarketplace(e) {
      return await (await t.dashboardClient()).addMarketplace(new Bza(e), {
        headers: bh(xi())
      });
    },
    async removeMarketplace(e) {
      return await (await t.dashboardClient()).removeMarketplace(new xJr(e), {
        headers: bh(xi())
      });
    },
    async registerMarketplaceAndPlugins(e) {
      return await (await t.dashboardClient()).registerMarketplaceAndPlugins(new Xqt(e), {
        headers: bh(xi())
      });
    }
  };
}
var fNn = L({
  "grpcPluginsProvider.js"() {
    "use strict";

    E(), Mu(), ta(), fT();
  }
});
function aBg(t) {
  return cBg.has(t.toLowerCase());
}
function SF0(t) {
  const e = t.trim();
  if (e.length === 0 || e.startsWith("git@")) return;
  const i = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(e) ? e : `https://${e}`;
  return URL.parse(i) ?? void 0;
}
function kF0(t) {
  const e = /^git@([^:\s]+):([^/\s]+)\/([^\s]+)$/.exec(t.trim());
  if (!e) return !1;
  const n = e[1];
  return aBg(n);
}
function lBg(t) {
  const e = t.trim();
  if (e.length === 0) return !1;
  if (kF0(e)) return !0;
  const n = SF0(e);
  return !n || !aBg(n.hostname) ? !1 : n.pathname.split("/").map(r => r.trim()).filter(r => r.length > 0).length >= 2;
}
function wF0(t, e) {
  const n = t.trim();
  if (n.length === 0) return {
    kind: "first-party",
    query: ""
  };
  const i = e?.allowThirdPartyRepoParsing ?? !0;
  if (i && lBg(n)) return {
    kind: "github-url",
    repoUrl: n
  };
  const r = n.indexOf("@");
  if (i && r > 0) {
    const s = n.slice(0, r).trim(),
      o = n.slice(r + 1).trim();
    if (s.length > 0 && lBg(o)) return {
      kind: "named-github-url",
      pluginName: s,
      repoUrl: o
    };
  }
  return {
    kind: "first-party",
    query: n
  };
}
function CF0(t, e) {
  const n = e?.trim().toLowerCase();
  return n ? t.filter(i => {
    const r = i.name.trim().toLowerCase(),
      s = (i.displayName ?? "").trim().toLowerCase();
    return r === n || s === n;
  }) : t;
}
function TF0(t) {
  switch (t.kind) {
    case "first-party":
      return t.query;
    case "github-url":
      return "";
    case "named-github-url":
      return t.pluginName;
    default:
      return t;
  }
}
var cBg,
  EF0 = L({
    "addPluginQueryParser.js"() {
      "use strict";

      E(), cBg = new Set(["github.com", "gitlab.com", "bitbucket.org"]);
    }
  });
function IF0() {
  const t = window.getSelection();
  if (t && t.rangeCount > 0) {
    const e = t.getRangeAt(0),
      n = e.getBoundingClientRect();
    if (n.width === 0 && n.height === 0) {
      const i = e.startContainer.parentElement;
      if (i) {
        const r = i.getBoundingClientRect();
        return {
          x: r.left,
          yTop: r.top,
          yBottom: r.bottom
        };
      }
    }
    return {
      x: n.left,
      yTop: n.top,
      yBottom: n.bottom
    };
  }
  return {
    x: 0,
    yTop: 0,
    yBottom: 0
  };
}
function qLi(t, e) {
  const n = e?.installedPlugins;
  if (t === "add") {
    const r = e?.allMarketplacePlugins;
    if (r === void 0) return;
    if (n === void 0) return r;
    const s = new Set(n.filter(o => o.sources.includes("user")).map(o => o.plugin.id));
    return r.filter(o => !s.has(o.id));
  }
  return n === void 0 ? void 0 : n.filter(r => r.sources.includes("user")).map(r => r.plugin);
}
function xF0(t) {
  const e = as(),
    n = mNn(e.cursorAuthenticationService),
    [i] = UVe(e.pluginsProviderService.pluginsCache),
    r = N2("import_3p_plugins"),
    [s, o] = Yt(0);
  jn(() => {
    const ee = e.adminSettingsService.onDidChange(() => {
      o(te => te + 1);
    });
    Zn(() => ee.dispose());
  });
  const a = vt(() => (s(), r() ? e.cursorAuthenticationService.getTeamId() ? e.adminSettingsService.getCached().allowThirdPartyPluginImports !== !1 : !0 : !1)),
    l = async (ee, te, ie) => await e.pluginsProviderService.parseGitHubRepoForPlugins({
      gitUrl: ee,
      gitRef: ie,
      signal: te,
      source: "plugin_search_menu"
    }),
    [c, u] = Yt(ws(() => qLi(t.action, i()) ?? [])),
    [d, h] = Yt(ws(() => qLi(t.action, i()) === void 0)),
    [p, f] = Yt(ws(() => qLi(t.action, i()) !== void 0)),
    [g, _] = Yt(null),
    [b, y] = Yt([]),
    [S, k] = Yt(!1),
    [w, T] = Yt(!1),
    [I, A] = Yt(null),
    [P, M] = Yt(new Map()),
    N = IF0(),
    O = vt(() => wF0(t.searchQuery ?? "", {
      allowThirdPartyRepoParsing: a()
    })),
    U = vt(() => {
      if (t.action !== "add") return !1;
      const ee = O();
      return ee.kind === "github-url" || ee.kind === "named-github-url";
    }),
    j = vt(() => t.action === "add" ? TF0(O()) : t.searchQuery ?? ""),
    $ = async () => {
      p() || (h(!0), f(!1));
      let ee = c(),
        te = null;
      try {
        t.action === "add" ? await Promise.all([e.pluginsProviderService.refreshInstalledPlugins({
          useReplica: !0
        }), e.pluginsProviderService.refreshMarketplacePlugins(n)]) : await e.pluginsProviderService.refreshInstalledPlugins({
          useReplica: !0
        });
        const ie = qLi(t.action, e.pluginsProviderService.pluginsCache.get());
        ie === void 0 ? te = "Failed to load plugins" : ee = ie;
      } catch (ie) {
        e.composerLogService.error("Failed to fetch plugins:", ie), te = "Failed to load plugins";
      } finally {
        Am(() => {
          u(ee), _(te), h(!1), f(!0);
        });
      }
    };
  jn(() => {
    const ee = qLi(t.action, i());
    ee === void 0 || p() || Am(() => {
      u(ee), _(null), h(!1), f(!0);
    });
  }), tu(() => {
    $();
  }), jn(() => {
    if (!U()) {
      Am(() => {
        y([]), k(!1), T(!1), A(null), M(new Map());
      });
      return;
    }
    const ee = O();
    if (ee.kind !== "github-url" && ee.kind !== "named-github-url") return;
    const te = ee.kind === "named-github-url" ? ee.pluginName : void 0,
      ie = new AbortController();
    let re = !1;
    const se = window.setTimeout(() => {
      (async () => {
        Am(() => {
          k(!0), T(!1), A(null), y([]), M(new Map());
        });
        try {
          const oe = await l(ee.repoUrl, ie.signal);
          if (re || ie.signal.aborted) return;
          const le = CF0(oe.plugins, te),
            ce = new Map(),
            ae = le.map(de => {
              const ue = aVk(de, oe);
              return ce.set(ue.id, {
                entry: de,
                repoResult: oe,
                pluginKey: ue.id
              }), ue;
            });
          Am(() => {
            y(ae), M(ce), A(null), k(!1), T(!0);
          });
        } catch (oe) {
          if (re || ie.signal.aborted) return;
          e.composerLogService.error("Failed to parse plugin repository:", oe), Am(() => {
            y([]), M(new Map()), A("Failed to parse repository"), k(!1), T(!0);
          });
        }
      })();
    }, 350);
    Zn(() => {
      re = !0, window.clearTimeout(se), ie.abort();
    });
  });
  const H = vt(() => U() ? b() : c()),
    W = vt(() => U() ? S() : d()),
    z = vt(() => U() ? w() : p()),
    K = vt(() => U() ? I() : g()),
    G = vt(() => U() ? "Parsing repo..." : "Loading plugins..."),
    Y = ee => {
      const te = P().get(ee.id),
        ie = te ? `${ee.name}@${te.repoResult.repositoryUrl}` : ee.name,
        re = t.action === "remove" ? fPg(i(), ee.id) : void 0,
        se = XMe(ee, {
          slashCommandValue: ie,
          installedSources: re,
          thirdPartySource: te ? {
            repositoryUrl: te.repoResult.repositoryUrl,
            gitRef: te.repoResult.defaultBranch || te.repoResult.commitSha,
            marketplaceName: te.repoResult.marketplaceName,
            pluginKey: te.pluginKey,
            gitPath: te.entry.gitPath,
            parsedPlugin: Kfn(te.entry)
          } : void 0
        });
      t.composerDataHandle.setData("pluginFlowState", {
        step: "pending",
        action: t.action,
        selectedPlugin: se
      }), t.onPluginSelected?.(ie);
    },
    Q = () => {
      t.onClose();
    },
    X = () => {
      e.instantiationService.invokeFunction(ee => {
        O4e(ee, {
          kind: "browse"
        });
      });
    };
  return Ie(FV, {
    reactComponent: ELa,
    get reactProps() {
      return {
        action: t.action,
        anchor: t.commandAnchor ?? {
          x: N.x,
          yTop: N.yTop,
          yBottom: N.yBottom
        },
        error: K(),
        hasLoaded: z(),
        isLoading: W(),
        loadingText: G(),
        onBrowseMarketplace: X,
        onClose: Q,
        onSelectPlugin: Y,
        open: !0,
        placement: t.placement,
        plugins: H(),
        searchQuery: j()
      };
    },
    get portalRoot() {
      return e.portalElement;
    }
  });
}
var AF0 = L({
  "PluginSearchMenu.js"() {
    "use strict";

    E(), ut(), Rt(), _i(), hr(), uye(), jbe(), c5(), fNn(), zbe(), Pw(), Vo(), EF0(), jTe();
  }
});
function Pws(t) {
  const e = ["user"];
  return t.hasWorkspaceFolder && e.push("project"), e;
}
function uBg(t) {
  return Kl(t);
}
function p4l(t) {
  return {
    step: "search",
    action: t,
    selectedPlugin: null
  };
}
function RF0(t) {
  return {
    step: "pending",
    action: t.action,
    selectedPlugin: t.selectedPlugin
  };
}
function dBg(t) {
  return p3n(t);
}