Mu(), vs(), cC(), Vo(), o_(), u5();
var TyE = Ct("<span>Update Fast Requests:"),
  EyE = Ct("<div class=request-adjuster><span>"),
  R9c = Ct("<div>"),
  IyE = Ct("<span>Loading..."),
  xyE = Ct("<span class=success-message>"),
  AyE = Ct("<span class=price-info>"),
  RyE = Ct("<span>Error, please add requests <span>here</span>."),
  PyE = Ct("<div>Error, add requests <span>here</span>."),
  Kpb = ys(500),
  P9c = ys("idle"),
  M9c = ys(500),
  dzs = ys(void 0),
  MyE = ys(null, (t, e, n) => {
    e(P9c, "done"), e(M9c, n.newQuota);
  });
function DyE(t) {
  const e = as(),
    n = Hp(),
    i = ja(n, Kpb),
    r = d => n.set(Kpb, d),
    s = ja(n, P9c),
    o = d => n.set(P9c, d),
    a = ja(n, M9c),
    l = d => n.set(M9c, d);
  let c;
  tu(async () => {
    try {
      const d = e.instantiationService.createInstance(gb, {
        service: Urn
      });
      d.createServer(), c = await d.get();
      const h = await c.getFastRequests(new pWa({}));
      l(h.requestQuota);
    } catch (d) {
      console.error("Error in UpsellFastRequests onMount:", d), o("error");
    }
  }), jn(() => {
    r(a());
  }), Zn(() => {
    const d = n.get(dzs);
    d !== void 0 && clearTimeout(d);
  });
  const u = async () => {
    if (o("loading"), c !== void 0) {
      const d = i();
      try {
        await c.updateFastRequests(new hWa({
          requestQuota: d
        })), n.set(MyE, {
          newQuota: d
        });
        const h = n.get(dzs);
        h !== void 0 && clearTimeout(h);
        const p = window.setTimeout(() => {
          n.set(dzs, void 0), t.setIsUpsellFastRequestsShowing(!1);
        }, 2e3);
        n.set(dzs, p);
      } catch (h) {
        console.error("Error in handleUpgrade:", h), o("error");
      }
    }
  };
  return (() => {
    var d = R9c();
    return d.style.setProperty("display", "flex"), d.style.setProperty("justify-content", "space-between"), d.style.setProperty("align-items", "center"), d.style.setProperty("gap", "16px"), je(d, Ie(Bt, {
      get when() {
        return s() !== "error";
      },
      get fallback() {
        return Ie(Bt, {
          get when() {
            return !t.conciseMessage;
          },
          get fallback() {
            return (() => {
              var h = PyE(),
                p = h.firstChild,
                f = p.nextSibling;
              return h.style.setProperty("color", "var(--vscode-editorError-foreground)"), xM(f, "click", e.cursorAuthenticationService.settings), f.style.setProperty("display", "inline"), f.style.setProperty("color", "var(--vscode-textLink-foreground)"), f.style.setProperty("cursor", "pointer"), h;
            })();
          },
          get children() {
            var h = RyE(),
              p = h.firstChild,
              f = p.nextSibling;
            return h.style.setProperty("color", "var(--vscode-editorError-foreground)"), xM(f, "click", e.cursorAuthenticationService.settings), f.style.setProperty("display", "inline"), f.style.setProperty("color", "var(--vscode-textLink-foreground)"), f.style.setProperty("cursor", "pointer"), h;
          }
        });
      },
      get children() {
        return [(() => {
          var h = EyE(),
            p = h.firstChild;
          return h.style.setProperty("display", "flex"), h.style.setProperty("align-items", "center"), h.style.setProperty("gap", "8px"), je(h, Ie(Bt, {
            get when() {
              return !t.conciseMessage;
            },
            get fallback() {
              return "\xA0";
            },
            get children() {
              return TyE();
            }
          }), p), je(h, Ie(Xp, {
            onClick: () => r(f => Math.max(500, f - 500)),
            get disabled() {
              return i() <= 500;
            },
            get style() {
              return {
                "background-color": "var(--vscode-editor-background)",
                color: "var(--vscode-editor-foreground)",
                border: "none",
                cursor: i() <= 500 ? "default" : "pointer",
                opacity: i() <= 500 ? "0.5" : "1",
                width: "16px",
                height: "16px",
                display: "flex",
                "align-items": "center",
                "justify-content": "center",
                "font-size": "12px",
                "box-sizing": "border-box"
              };
            },
            get codicon() {
              return yt.dash;
            },
            codiconStyle: {
              color: "var(--vscode-editor-foreground)"
            }
          }), p), je(p, i), je(h, Ie(Xp, {
            onClick: () => r(f => Math.min(5e3, f + 500)),
            get disabled() {
              return i() >= 5e3;
            },
            get style() {
              return {
                "background-color": "var(--vscode-editor-background)",
                color: "var(--vscode-editor-foreground)",
                border: "none",
                cursor: i() >= 5e3 ? "default" : "pointer",
                opacity: i() >= 5e3 ? "0.5" : "1",
                width: "16px",
                height: "16px",
                display: "flex",
                "align-items": "center",
                "justify-content": "center",
                "font-size": "12px",
                "box-sizing": "border-box"
              };
            },
            get codicon() {
              return yt.plus;
            },
            codiconStyle: {
              color: "var(--vscode-editor-foreground)"
            }
          }), null), h;
        })(), Ie(Bt, {
          get when() {
            return !t.conciseMessage;
          },
          get children() {
            var h = R9c();
            return h.style.setProperty("flex", "1"), h;
          }
        }), Ie(o2, {
          get children() {
            return [Ie(Up, {
              get when() {
                return s() === "loading";
              },
              get children() {
                return IyE();
              }
            }), Ie(Up, {
              get when() {
                return s() === "done";
              },
              get children() {
                var h = xyE();
                return je(h, Ie(Bt, {
                  get when() {
                    return !t.conciseMessage;
                  },
                  get fallback() {
                    return "Updated successfully!";
                  },
                  get children() {
                    return ["Updated successfully! You now have ", Kr(() => i()), " fast requests."];
                  }
                })), h;
              }
            }), Ie(Up, {
              get when() {
                return s() === "idle";
              },
              get children() {
                var h = AyE();
                return je(h, Ie(Xp, {
                  type: "primary",
                  onClick: u,
                  get style() {
                    return {
                      "font-size": "12px",
                      padding: "2px 4px",
                      cursor: i() === a() ? "default" : "pointer",
                      opacity: i() === a() || t.conciseMessage ? "0.5" : "1"
                    };
                  },
                  get disabled() {
                    return i() === a();
                  },
                  get children() {
                    return [Kr(() => Kr(() => i() > a())() ? "+" : i() < a() ? "-" : ""), "$", Kr(() => Math.abs(i() - a()) / 500 * 20), Ie(Bt, {
                      get when() {
                        return !t.conciseMessage;
                      },
                      get fallback() {
                        return "/mo";
                      },
                      children: "/mo Confirm"
                    })];
                  }
                })), h;
              }
            })];
          }
        }), Ie(Bt, {
          get when() {
            return t.conciseMessage;
          },
          get children() {
            var h = R9c();
            return h.style.setProperty("flex", "1"), h;
          }
        })];
      }
    })), d;
  })();
}
E(), ut(), ut(), ut(), ut(), ut(), Gd(), _i(), ba(), Hm(), RJ(), Vo(), u5();
var NyE = Ct("<div><div>Confirm to enable usage-based pricing with a $20 monthly limit.</div><div>"),
  LyE = Ct("<div><div>Or set a <span>custom limit</span>.</div><div>"),
  OyE = Ct("<br>");
function FyE(t) {
  const e = as(),
    n = async () => {
      try {
        const r = await e.cursorAuthenticationService.dashboardClient(),
          s = e.cursorAuthenticationService.membershipType() === Ur.ENTERPRISE ? e.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds : [];
        await r.setHardLimit({
          teamId: s?.at(0),
          hardLimit: 20,
          noUsageBasedAllowed: !1,
          preserveHardLimitPerUser: !0
        }), await cyE(e), e.notificationService.info("Usage-based pricing enabled successfully. You can manage this setting at cursor.com/settings"), t.setIsUpsellingUsageBasedPricing(!1);
      } catch (r) {
        let s = "Failed to enable usage-based pricing. Please try again.";
        if (r instanceof Ts) {
          const o = vL(r);
          o?.details && (s = `${o.details.title} ${o.details.detail}`);
        }
        e.notificationService.error(s), t.setIsUpsellingUsageBasedPricing(!1);
      }
    },
    i = vt(() => t.isCompact ? {
      padding: "0px 4px",
      "font-size": "10px"
    } : {});
  return (() => {
    var r = NyE(),
      s = r.firstChild,
      o = s.nextSibling;
    return je(o, Ie(Xp, {
      onClick: () => t.setIsUpsellingUsageBasedPricing(!1),
      title: "Cancel",
      type: "secondary",
      get style() {
        return {
          "font-size": "12px",
          padding: "4px 8px",
          ...i()
        };
      }
    }), null), je(o, Ie(Xp, {
      onClick: n,
      title: "Confirm",
      get style() {
        return {
          "font-size": "12px",
          padding: "4px 8px",
          ...i()
        };
      }
    }), null), Wn(a => {
      var l = {
          padding: "8px",
          display: "flex",
          "flex-direction": "column",
          gap: "8px",
          ...(t.isCompact && {
            "flex-direction": "row",
            "justify-content": "space-between",
            padding: "0px",
            "padding-left": "8px",
            "border-left": "2px solid var(--vscode-textBlockQuote-border)"
          })
        },
        c = {
          "font-size": "12px",
          color: "var(--vscode-editor-foreground)",
          ...(t.isCompact && {
            "font-size": "12px"
          })
        },
        u = {
          display: "flex",
          "justify-content": "flex-end",
          gap: "6px",
          ...(t.isCompact && {
            gap: "4px"
          })
        };
      return a.e = Ka(r, l, a.e), a.t = Ka(s, c, a.t), a.a = Ka(o, u, a.a), a;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), r;
  })();
}
function ByE(t) {
  const e = as(),
    n = vt(() => e.reactiveStorageService.applicationUserPersistentStorage.aiSettings.usageHardLimit),
    i = async s => {
      try {
        const o = await e.cursorAuthenticationService.dashboardClient(),
          a = e.cursorAuthenticationService.membershipType() === Ur.ENTERPRISE ? e.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds : [];
        if (s) await o.setHardLimit({
          teamId: a?.at(0),
          hardLimit: s * 2,
          noUsageBasedAllowed: !1,
          preserveHardLimitPerUser: !0
        }), e.notificationService.info(`Monthly limit increased to $${s * 2}. You can manage this setting at cursor.com/settings`);else {
          const l = await uzs(e);
          await o.setHardLimit({
            teamId: a?.at(0),
            hardLimit: l + 20,
            noUsageBasedAllowed: !1,
            preserveHardLimitPerUser: !0
          }), e.notificationService.info("Monthly limit increased by $20. You can manage this setting at cursor.com/settings");
        }
        t.setIsUpsellingHardLimit(!1);
      } catch (o) {
        let a = "Failed to increase usage limit. Please try again.";
        if (o instanceof Ts) {
          const l = vL(o);
          l?.details && (a = `${l.details.title} ${l.details.detail}`);
        }
        e.notificationService.error(a), t.setIsUpsellingHardLimit(!1);
      } finally {
        uzs(e);
      }
    },
    r = vt(() => t.isCompact ? {
      padding: "0px 4px",
      "font-size": "10px"
    } : {});
  return (() => {
    var s = LyE(),
      o = s.firstChild,
      a = o.firstChild,
      l = a.nextSibling,
      c = o.nextSibling;
    return je(o, Ie(Bt, {
      get when() {
        return n();
      },
      fallback: "Confirm to increase your monthly limit by another $20.",
      children: u => `Confirm to increase your monthly limit from $${u()} to $${u() * 2}.`
    }), a), je(o, Ie(Bt, {
      get when() {
        return !t.isCompact;
      },
      get fallback() {
        return OyE();
      },
      children: " "
    }), a), l.addEventListener("click", () => {
      e.commandService.executeCommand(c4o), t.setIsUpsellingHardLimit(!1);
    }), l.style.setProperty("color", "var(--vscode-textLink-foreground)"), l.style.setProperty("cursor", "pointer"), je(c, Ie(Xp, {
      onClick: () => t.setIsUpsellingHardLimit(!1),
      title: "Cancel",
      type: "secondary",
      get style() {
        return {
          "font-size": "12px",
          padding: "4px 8px",
          ...r()
        };
      }
    }), null), je(c, Ie(Xp, {
      onClick: () => i(n()),
      title: "Confirm",
      get style() {
        return {
          "font-size": "12px",
          padding: "4px 8px",
          ...r()
        };
      }
    }), null), Wn(u => {
      var d = {
          padding: "8px",
          display: "flex",
          "flex-direction": "column",
          gap: "8px",
          ...(t.isCompact && {
            padding: "0px",
            "padding-left": "8px",
            "border-left": "2px solid var(--vscode-textBlockQuote-border)",
            "flex-direction": "row",
            "justify-content": "space-between"
          })
        },
        h = {
          "font-size": "12px",
          color: "var(--vscode-editor-foreground)",
          ...(t.isCompact && {
            "font-size": "12px"
          })
        },
        p = {
          display: "flex",
          "justify-content": "flex-end",
          gap: "6px",
          ...(t.isCompact && {
            gap: "4px",
            "align-items": "center"
          })
        };
      return u.e = Ka(s, d, u.e), u.t = Ka(o, h, u.t), u.a = Ka(c, p, u.a), u;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), s;
  })();
}
YIt();
var Ypb = Ct("<div>"),
  UyE = Ct("<div class=inline-prompt-button-area><div>"),
  jyE = Ct("<button class=prompt-bar-close-btn type=button title=Close><span>"),
  Xpb = ys(!1),
  Qpb = ys(!1),
  Zpb = ys(!1);
function $yE(t) {
  const e = as(),
    n = Hp(),
    i = ja(n, Xpb),
    r = f => {
      n.set(Xpb, f);
    },
    s = ja(n, Qpb),
    o = f => {
      n.set(Qpb, f);
    },
    a = ja(n, Zpb),
    l = f => {
      n.set(Zpb, f);
    },
    c = Z4(fEn, {
      useDefaultKeybindingEvenIfNotActive: !0
    }),
    u = vt(() => Bpb(c())),
    d = vt(() => t.generating ? (() => {
      const f = e.keybindingService?.lookupKeybinding("editor.action.inlineDiffs.cancelPromptBar")?.getLabel() ?? "";
      return f ? "Cancel " + f : "Cancel";
    })() : "Send \u23CE"),
    h = vt(() => {
      const f = t.statusUpdateMessages.length === 0,
        g = !t.queueGeneration?.queuePositionResponse || t.queueGeneration?.queuePositionResponse?.position === -1 || t.queueGeneration?.queuePositionResponse?.secondsLeftToWait === void 0 || t.queueGeneration?.queuePositionResponse?.newQueuePosition === void 0;
      return f && g;
    }),
    p = (() => {
      var f = UyE(),
        g = f.firstChild;
      return f.style.setProperty("display", "flex"), f.style.setProperty("justify-content", "flex-start"), f.style.setProperty("align-items", "center"), f.style.setProperty("margin", "4px 0px 6px 0px"), je(f, Ie(o2, {
        get children() {
          return Ie(Up, {
            get when() {
              return t.generating;
            },
            get children() {
              return [Ie(Bt, {
                get when() {
                  return h();
                },
                get children() {
                  return Ie(GyE, {});
                }
              }), Ie(o2, {
                get fallback() {
                  return [Ie(syE, {
                    get queueGeneration() {
                      return t.queueGeneration;
                    },
                    hideDotsLoading: !1,
                    isLoading: !0,
                    spaceBelow: !0,
                    statusMessages: void 0,
                    setIsUpsellFastRequestsShowing: r,
                    setIsUpsellingUsageBasedPricing: o,
                    setIsUpsellingHardLimit: l
                  }), Ie(Bt, {
                    get when() {
                      return i();
                    },
                    get children() {
                      return Ie(DyE, {
                        setIsUpsellFastRequestsShowing: r,
                        conciseMessage: !0
                      });
                    }
                  })];
                },
                get children() {
                  return Ie(Up, {
                    get when() {
                      return t.statusUpdateMessages.length > 0;
                    },
                    get children() {
                      var _ = Ypb();
                      return _.style.setProperty("font-size", "10px"), _.style.setProperty("padding-top", "1px"), _.style.setProperty("margin-left", "4px"), _.style.setProperty("color", "var(--vscode-input-foreground)"), _.style.setProperty("opacity", "0.5"), je(_, () => t.statusUpdateMessages[0], null), je(_, Ie(oct, {
                        show: !0
                      }), null), _;
                    }
                  });
                }
              })];
            }
          });
        }
      }), g), g.style.setProperty("flex-grow", "1"), je(f, Ie(Bt, {
        get when() {
          return !t.generating;
        },
        get children() {
          return Ie(KQf, {
            buttonId: "floating-prompt-barmode-dropdown-button",
            anchor: "top-right",
            get items() {
              return u().map(_ => ({
                id: _.id,
                label: _.label,
                description: _.shortcut,
                hasDivider: _.id === "send_to_chat"
              }));
            },
            get value() {
              return t.selectedDropdownOption;
            },
            onSelect: _ => t.setSelectedDropdownOption?.(_),
            get origLabel() {
              return u().find(_ => _.id === t.selectedDropdownOption)?.label || u()[0]?.label;
            },
            useNonBlockingRoot: !0,
            shouldShowInput: !1,
            buttonStyle: {
              "font-size": "10px"
            },
            get onClose() {
              return t.onModelToggleClose;
            }
          });
        }
      }), null), je(f, Ie(Z_, {
        get codicon() {
          return t.generating ? yt.debugStop : yt.arrowUpTwo;
        },
        variant: "background",
        onClick: () => {
          t.generating ? t.cancelCurrentDiff() : t.onSubmit({
            fastMode: !1,
            chatMode: !1
          });
        },
        get hintText() {
          return d();
        },
        style: {
          "flex-shrink": 0,
          scale: .9
        },
        get disabled() {
          return !t.generating && t.plainText.length === 0;
        }
      }), null), f;
    })();
  return [Ie(Bt, {
    get when() {
      return Kr(() => !!t.generating)() && (s() || a());
    },
    get children() {
      var f = Ypb();
      return f.style.setProperty("margin-top", "8px"), f.style.setProperty("margin-bottom", "8px"), f.style.setProperty("padding", "0px 8px"), je(f, Ie(Bt, {
        get when() {
          return s();
        },
        get children() {
          return Ie(FyE, {
            setIsUpsellingUsageBasedPricing: o,
            isCompact: !0
          });
        }
      }), null), je(f, Ie(Bt, {
        get when() {
          return a();
        },
        get children() {
          return Ie(ByE, {
            setIsUpsellingHardLimit: l,
            isCompact: !0
          });
        }
      }), null), f;
    }
  }), p];
}
var HyE = t => {
    const e = SS0(),
      n = vt(() => t.vsContext.keybindingService?.lookupKeybinding(TMi)?.getLabel() ?? "");
    return Ie(o2, {
      get fallback() {
        return Ie(dl, {
          variant: "secondary",
          onClick: () => {
            t.acceptCurrentDiff();
          },
          get children() {
            return `Accept${n() ? " " + n() : ""}`;
          }
        });
      },
      get children() {
        return Ie(Up, {
          get when() {
            return e.isNotebook;
          },
          get children() {
            return [Ie(dl, {
              variant: "secondary",
              onClick: () => {
                t.acceptCurrentDiff();
              },
              get children() {
                return `Accept${n() ? " " + n() : ""}`;
              }
            }), Ie(dl, {
              variant: "secondary",
              onClick: () => {
                t.acceptCurrentDiff(), e.runCurrentlyActiveCell(t.vsContext.editorService);
              },
              children: "Accept & Run"
            })];
          }
        });
      }
    });
  },
  WyE = t => Ie(dl, {
    variant: "text",
    onClick: () => t.rejectCurrentDiff(),
    children: "Reject"
  }),
  GyE = () => Ie(dl, {
    variant: "secondary",
    class: "promptbar-toolbar-button-disabled !pl-1",
    children: "Generating"
  });
function Jpb(t) {
  return (() => {
    var e = jyE(),
      n = e.firstChild;
    return e.addEventListener("click", () => t.onClick()), Wn(() => Lr(n, ni.asClassName(yt.x))), e;
  })();
}
_i(), D0(), _W(), vs(), ba(), qt(), Ri(), na(), ta(), Xk(), Pw(), g9e(), E();
function qyE(t) {
  return new Date(t).toLocaleString(void 0, {
    month: "numeric",
    day: "numeric",
    year: "2-digit",
    hour: "numeric",
    minute: "2-digit",
    hour12: !0
  });
}
Bg(), Vo(), Pxt(), Psg(), UY(), EIl(), CMi(), NJf(), jJf(), E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), na(), E();
var i3t = (t, e) => t.key.toLowerCase() === e.toLowerCase() && !t.altKey && !t.shiftKey && !t.ctrlKey && !t.metaKey;
Vo(), jDi(), E(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), na(), Vo(), jDi();
var D9c = Ct("<div>"),
  zyE = Ct("<div class=fade-in>"),
  VyE = Ct('<div><div class="input-box-selection-header compact"><div></div><div></div><div><div><div>');
function KyE(t) {
  const e = as(),
    n = dRl(e.themeService),
    i = Lsg(e.themeService);
  return (() => {
    var r = VyE(),
      s = r.firstChild,
      o = s.firstChild,
      a = o.nextSibling,
      l = a.nextSibling,
      c = l.firstChild,
      u = c.firstChild;
    return r.style.setProperty("border-radius", "4px"), r.style.setProperty("background-color", "var(--vscode-editor-background)"), r.style.setProperty("overflow", "hidden"), r.style.setProperty("transition", "border 0.1s"), s.addEventListener("click", d => {
      d.stopPropagation(), t.setIsOpen(!t.isOpen);
    }), s.style.setProperty("display", "flex"), s.style.setProperty("flex-direction", "row"), s.style.setProperty("align-items", "center"), s.style.setProperty("cursor", "pointer"), je(s, Ie(Bt, {
      get when() {
        return typeof t.icon == "string";
      },
      get fallback() {
        return t.icon;
      },
      get children() {
        var d = D9c();
        return d.style.setProperty("margin", "0 4px"), d.style.setProperty("font-size", "13px"), Wn(() => Lr(d, t.icon)), d;
      }
    }), o), o.addEventListener("click", d => {
      !t.isOpen || !t.onTitleClick || (d.stopPropagation(), t.onTitleClick?.());
    }), o.style.setProperty("cursor", "pointer"), o.style.setProperty("white-space", "nowrap"), o.style.setProperty("overflow", "hidden"), o.style.setProperty("text-overflow", "ellipsis"), o.style.setProperty("text-wrap", "nowrap"), o.style.setProperty("font-size", "0.7em"), o.style.setProperty("padding", "2px 4px"), je(o, () => t.title), je(s, Ie(Bt, {
      get when() {
        return t.subTitle;
      },
      get children() {
        var d = D9c();
        return d.addEventListener("click", h => {
          !t.isOpen || !t.onTitleClick || (h.stopPropagation(), t.onTitleClick());
        }), d.style.setProperty("opacity", "0.5"), d.style.setProperty("margin-left", "5px"), d.style.setProperty("min-width", "0"), d.style.setProperty("cursor", "pointer"), d.style.setProperty("font-size", "0.8em"), d.style.setProperty("text-overflow", "ellipsis"), d.style.setProperty("overflow", "hidden"), d.style.setProperty("text-wrap", "nowrap"), je(d, () => t.subTitle), Wn(() => So(d, "title", typeof t.subTitle == "string" ? t.subTitle : void 0)), d;
      }
    }), a), a.style.setProperty("flex-grow", "1"), je(l, Ie(Bt, {
      get when() {
        return t.customToolbar;
      },
      get children() {
        return t.customToolbar;
      }
    }), c), c.style.setProperty("display", "flex"), c.style.setProperty("align-items", "center"), c.style.setProperty("gap", "4px"), c.style.setProperty("padding", "0 3px"), c.style.setProperty("z-index", "1"), je(c, Ie(Bt, {
      get when() {
        return t.showCloseButton !== !1;
      },
      get children() {
        var d = D9c();
        return d.addEventListener("click", h => {
          h.stopPropagation(), t.onRemove?.();
        }), d.style.setProperty("cursor", "pointer"), d.style.setProperty("font-size", "1em"), Wn(() => Lr(d, ni.asClassName(yt.x) + " clickable")), d;
      }
    }), u), u.addEventListener("click", d => {
      d.stopPropagation(), t.setIsOpen(!t.isOpen);
    }), u.style.setProperty("cursor", "pointer"), u.style.setProperty("font-size", "1em"), je(r, Ie(Bt, {
      get when() {
        return t.isOpen;
      },
      get children() {
        var d = zyE();
        return d.style.setProperty("position", "relative"), d.style.setProperty("border-top", "1px solid transparent"), je(d, () => t.children), Wn(h => (h = t.isOpen ? n() : "transparent") != null ? d.style.setProperty("border-top-color", h) : d.style.removeProperty("border-top-color")), d;
      }
    }), null), Wn(d => {
      var h = "1px solid " + n(),
        p = !t.isOpen && !t.showBorders ? "transparent" : t.isFocused ? i() : n(),
        f = t.icon ? "0px" : "6px",
        g = typeof t.title == "string" ? t.title : void 0,
        _ = "input-box-selection-header-tools" + (t.alwaysShowToolbar !== !1 ? "" : " autohide"),
        b = t.customToolbar ? "1px solid " + n() : "none",
        y = t.customToolbar ? "3px" : "0px",
        S = `rotate(${t.isOpen ? "90deg" : "0deg"})`,
        k = ni.asClassName(yt.chevronRight) + " clickable";
      return h !== d.e && ((d.e = h) != null ? r.style.setProperty("border", h) : r.style.removeProperty("border")), p !== d.t && ((d.t = p) != null ? r.style.setProperty("border-color", p) : r.style.removeProperty("border-color")), f !== d.a && ((d.a = f) != null ? s.style.setProperty("padding-left", f) : s.style.removeProperty("padding-left")), g !== d.o && So(o, "title", d.o = g), _ !== d.i && Lr(l, d.i = _), b !== d.n && ((d.n = b) != null ? c.style.setProperty("border-left", b) : c.style.removeProperty("border-left")), y !== d.s && ((d.s = y) != null ? c.style.setProperty("margin-left", y) : c.style.removeProperty("margin-left")), S !== d.h && ((d.h = S) != null ? u.style.setProperty("transform", S) : u.style.removeProperty("transform")), k !== d.r && Lr(u, d.r = k), d;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0,
      s: void 0,
      h: void 0,
      r: void 0
    }), r;
  })();
}
var YyE = Ct("<div><div><div>"),
  XyE = Ct("<div><div>");
function Y8n(t) {
  const e = as(),
    n = Lsg(e.themeService),
    [i, r] = Yt(0),
    [s, o] = Yt(t.each.map((d, h) => t.collapseByDefault || "collapseByDefault" in d && d.collapseByDefault === !0 ? !1 : h === t.each.length - 1));
  jn(() => {
    o(t.each.map((d, h) => t.collapseByDefault || "collapseByDefault" in d && d.collapseByDefault === !0 ? !1 : h === t.each.length - 1));
  });
  const a = vt(() => t.isFocused ? t.showContainerUnconditionally ? t.isRunning : t.isRunning || t.each.length === 1 : !1);
  jn(() => {
    if (!t.containerRef || !t.each.length || !t.show || !t.isFocused) return;
    const d = h => {
      const p = a();
      if (t.each.length > 1 && h.key === "Enter" && (h.metaKey || h.ctrlKey)) {
        h.preventDefault(), h.stopImmediatePropagation(), l();
        return;
      }
      if (i3t(h, "Enter")) {
        if (h.stopImmediatePropagation(), h.preventDefault(), t.each.length === 1 || p) {
          const f = [...s()];
          f[i()] = !f[i()], o(f);
        } else t.startRunning?.();
        return;
      }
      if (p) {
        if (i3t(h, "Escape")) {
          h.stopImmediatePropagation(), h.preventDefault(), t.stopRunning?.(), t.each.length === 1 && t.stopFocused?.();
          return;
        }
        if (i3t(h, "ArrowDown")) {
          h.stopImmediatePropagation(), h.preventDefault(), i() === t.each.length - 1 ? (t.stopRunning?.(), r(0)) : r(i() + 1);
          return;
        }
        if (i3t(h, "ArrowUp")) {
          h.stopImmediatePropagation(), h.preventDefault(), i() === 0 ? (t.stopRunning?.(), r(0)) : r(i() - 1);
          return;
        }
        if (i3t(h, "Backspace")) {
          h.stopImmediatePropagation(), h.preventDefault(), t.each.length === 1 ? (t.stopRunning?.(), t.stopFocused?.(), r(0)) : r(i() - 1), t.boxPropsFunc(t.each[i()], i, !0).onRemove?.();
          return;
        }
        t.onKeyboardDown?.(h, t.each[i()]);
      }
    };
    t.containerRef.addEventListener("keydown", d), Zn(() => {
      t.containerRef && t.containerRef.removeEventListener("keydown", d);
    });
  }), jn(() => {
    if (t.each.length > s().length) {
      const d = !t.collapseByDefault && t.each.length - s().length === 1;
      o([...(t.collapseOthersOnAdd ? s().map(() => !1) : s()), ...Array.from({
        length: t.each.length - s().length
      }, () => d)]);
    }
  });
  const l = () => {
      s().filter(d => !!d).length > 0 ? o(t.each.map(() => !1)) : o(t.each.map(() => !0));
    },
    c = vt(() => t.each.map((d, h) => t.boxPropsFunc(d, () => h))),
    u = vt(() => typeof t.title == "string" ? t.title : void 0);
  return Ie(Bt, {
    get when() {
      return t.show === void 0 ? !0 : t.show;
    },
    get children() {
      var d = XyE(),
        h = d.firstChild;
      return je(d, Ie(Bt, {
        get when() {
          return (t.each.length > 1 || t.showContainerUnconditionally || t.showContainerOnSingleItem && t.each.length === 1) && t.title;
        },
        get children() {
          var p = YyE(),
            f = p.firstChild,
            g = f.firstChild;
          return p.style.setProperty("margin-bottom", "2px"), p.style.setProperty("font-size", "0.7rem"), p.style.setProperty("font-weight", "500"), p.style.setProperty("color", "rgb(147, 146, 147)"), p.style.setProperty("flex", "1"), p.style.setProperty("display", "flex"), p.style.setProperty("align-items", "center"), p.style.setProperty("justify-content", "space-between"), je(p, () => t.title, f), f.style.setProperty("display", "flex"), f.style.setProperty("gap", "4px"), f.style.setProperty("align-items", "center"), f.style.setProperty("justify-content", "center"), f.style.setProperty("margin-right", "2px"), g.addEventListener("click", _ => {
            _.stopPropagation(), l();
          }), g.style.setProperty("cursor", "pointer"), g.style.setProperty("font-size", "1em"), Wn(() => Lr(g, (s().filter(_ => !!_).length > 0 ? ni.asClassName(yt.collapseAll) : ni.asClassName(yt.expandAll)) + " clickable")), p;
        }
      }), h), h.style.setProperty("position", "relative"), h.style.setProperty("display", "flex"), h.style.setProperty("flex-direction", "column"), h.style.setProperty("gap", "4px"), je(h, Ie(Nu, {
        get each() {
          return t.each;
        },
        children: (p, f) => Ie(KyE, p1(() => c()[f()], {
          item: p,
          get isOpen() {
            return s()[f()];
          },
          setIsOpen: g => {
            const _ = [...s()];
            _[f()] = g, o(_);
          },
          onRemove: () => {
            c()[f()].onRemove?.();
            const g = [...s()];
            g.splice(f(), 1), o(g);
          },
          onTitleClick: () => {
            const g = c()[f()];
            if (g.onTitleClick) {
              g.onTitleClick();
              return;
            }
            const _ = [...s()];
            _[f()] = !_[f()], o(_);
          },
          get showBorders() {
            return t.renderItemBorders;
          },
          get isFocused() {
            return Kr(() => !!a())() && i() === f();
          },
          get type() {
            return t.type;
          },
          get showCloseButton() {
            return t.showCloseButton;
          },
          get children() {
            return t.children(p, f);
          }
        }))
      })), Wn(p => {
        var f = u(),
          g = u(),
          _ = t.each.length > 1 || t.showContainerUnconditionally || t.showContainerOnSingleItem && t.each.length === 1 ? t.class : "",
          b = {
            margin: "0px 0.5rem",
            "border-radius": "4px",
            border: "1px solid transparent",
            "border-color": t.isFocused && !a() ? n() : "transparent",
            ...(t.each.length > 1 || t.showContainerOnSingleItem && t.each.length === 1 ? {
              "background-color": "var(--vscode-editor-background)",
              padding: "4px",
              "padding-left": t.morePaddingLeft ? "6px" : "4px"
            } : {}),
            ...t.style
          };
        return f !== p.e && So(d, "id", p.e = f), g !== p.t && So(d, "title", p.t = g), _ !== p.a && Lr(d, p.a = _), p.o = Ka(d, b, p.o), p;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0
      }), d;
    }
  });
}
mRl(), ITe(), jDi(), kMn(), E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), _W(), vs(), Ri(), Rr(), na(), Sn(), dB(), Vo(), CVe(), E(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), vs(), na(), Sn(), Vo(), sxt(), o_();
var QyE = Ct("<div>"),
  emb = Ct("<span>"),
  ZyE = Ct("<div class=input-box-code-selection-collapse-toggle>"),
  JyE = Ct("<div><div class=input-box-code-selection><div>"),
  N9c = ys(!0),
  L9c = ys(!1),
  O9c = ys(0),
  e1E = ys(null, (t, e, n) => {
    n.lineCount > n.largeTextLimit && e(L9c, !0), e(O9c, n.lineCount);
  });