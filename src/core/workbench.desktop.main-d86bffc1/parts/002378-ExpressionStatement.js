$u(), Si(), lT(), ho(), b_(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Ar(), Cae(), S2e();
var Mfr = Et("<div>"),
  S0 = e => {
    const {
        showHover: t,
        hideHover: n
      } = eQ({
        delay: 300,
        additionalClasses: ["chat-hover-tooltip"]
      }),
      i = () => e.size ?? "medium",
      r = s => _e(Dt, {
        get when() {
          return e.codicon && (s === "left" ? !e.renderCodiconOnRight : e.renderCodiconOnRight);
        },
        get children() {
          return Wr(() => typeof e.codicon == "object")() ? (() => {
            var o = Mfr();
            return Dn(a => {
              var c = {
                  "font-size": "12px",
                  ...e.codiconStyle
                },
                l = Ft.asClassName(e.codicon);
              return a.e = Oa(o, c, a.e), l !== a.t && Ki(o, a.t = l), a;
            }, {
              e: void 0,
              t: void 0
            }), o;
          })() : (() => {
            var o = Mfr();
            return Fe(o, () => e.codicon), Dn(a => Oa(o, {
              "font-size": "12px",
              ...e.codiconStyle
            }, a)), o;
          })();
        }
      });
    return (() => {
      var s = Mfr();
      return ou(o => e.setRef?.(o), s), s.addEventListener("blur", () => e.onBlur?.()), s.addEventListener("keydown", o => {
        (o.key === "Enter" || o.key === " ") && (o.preventDefault(), !e.disabled && e.onClick != null && e.onClick(o));
      }), s.addEventListener("mouseleave", () => {
        e.onMouseLeave?.(), n();
      }), s.addEventListener("mouseenter", o => {
        e.onMouseEnter?.(o), e.tooltip && t(o, e.tooltip);
      }), s.addEventListener("click", o => {
        !e.disabled && e.onClick != null && e.onClick(o);
      }), Boe(s, Fk({
        get id() {
          return e.id;
        },
        get class() {
          return [`cursor-button cursor-button-${e.type ?? "primary"}`, e.isNotClickable ? "cursor-button-not-clickable" : `cursor-button-${e.type ?? "primary"}-clickable`, e.type === "disabled" || e.disabled ? "disabled" : "", e.tabFocusable ? "tab-focusable" : "", i() === "small" ? "cursor-button-small" : "", e.class].filter(Boolean).join(" ");
        },
        get style() {
          return {
            "user-select": "none",
            "flex-shrink": 0,
            ...e.style
          };
        },
        get tabIndex() {
          return e.tabFocusable ? 0 : void 0;
        }
      }, () => e.extras), !1, !0), Fe(s, () => r("left"), null), Fe(s, () => e.title, null), Fe(s, () => e.children, null), Fe(s, _e(Dt, {
        get when() {
          return e.keyboardShortcut;
        },
        get children() {
          var o = Mfr();
          return o.style.setProperty("font-size", "10px"), Fe(o, () => e.keyboardShortcut), Dn(a => (a = e.keyboardShortcutOpacity ?? .6) != null ? o.style.setProperty("opacity", a) : o.style.removeProperty("opacity")), o;
        }
      }), null), Fe(s, () => r("right"), null), Fe(s, _e(Dt, {
        get when() {
          return e.isLoading;
        },
        get children() {
          return _e(Mye, {
            get onPrimaryButton() {
              return (e.type ?? "primary") === "primary";
            },
            extras: {
              style: {
                "margin-left": "4px"
              }
            },
            get small() {
              return e.smallSpinner;
            }
          });
        }
      }), null), s;
    })();
  },
  rLb = Et("<span>Update Fast Requests:"),
  sLb = Et("<div class=request-adjuster><span>"),
  FKo = Et("<div>"),
  oLb = Et("<span>Loading..."),
  aLb = Et("<span class=success-message>"),
  cLb = Et("<span class=price-info>"),
  lLb = Et("<span>Error, please add requests <span>here</span>."),
  uLb = Et("<div>Error, add requests <span>here</span>."),
  NNp = To(500),
  BKo = To("idle"),
  UKo = To(500),
  Dfr = To(void 0),
  dLb = To(null, (e, t, n) => {
    t(BKo, "done"), t(UKo, n.newQuota);
  });
function ONp(e) {
  const t = xr(),
    n = Ug(),
    i = $a(n, NNp),
    r = h => n.set(NNp, h),
    s = $a(n, BKo),
    o = h => n.set(BKo, h),
    a = $a(n, UKo),
    c = h => n.set(UKo, h);
  let l;
  il(async () => {
    try {
      const h = t.instantiationService.createInstance(fb, {
        service: GIt
      });
      h.createServer(), l = await h.get();
      const p = await l.getFastRequests(new _ao({}));
      c(p.requestQuota);
    } catch (h) {
      console.error("Error in UpsellFastRequests onMount:", h), o("error");
    }
  }), sn(() => {
    r(a());
  }), Rn(() => {
    const h = n.get(Dfr);
    h !== void 0 && clearTimeout(h);
  });
  const u = async () => {
    if (o("loading"), l !== void 0) {
      const h = i();
      try {
        await l.updateFastRequests(new vao({
          requestQuota: h
        })), n.set(dLb, {
          newQuota: h
        });
        const p = n.get(Dfr);
        p !== void 0 && clearTimeout(p);
        const g = window.setTimeout(() => {
          n.set(Dfr, void 0), e.setIsUpsellFastRequestsShowing(!1);
        }, 2e3);
        n.set(Dfr, g);
      } catch (p) {
        console.error("Error in handleUpgrade:", p), o("error");
      }
    }
  };
  return (() => {
    var h = FKo();
    return h.style.setProperty("display", "flex"), h.style.setProperty("justify-content", "space-between"), h.style.setProperty("align-items", "center"), h.style.setProperty("gap", "16px"), Fe(h, _e(Dt, {
      get when() {
        return s() !== "error";
      },
      get fallback() {
        return _e(Dt, {
          get when() {
            return !e.conciseMessage;
          },
          get fallback() {
            return (() => {
              var p = uLb(),
                g = p.firstChild,
                f = g.nextSibling;
              return p.style.setProperty("color", "var(--vscode-editorError-foreground)"), MA(f, "click", t.cursorAuthenticationService.settings), f.style.setProperty("display", "inline"), f.style.setProperty("color", "var(--vscode-textLink-foreground)"), f.style.setProperty("cursor", "pointer"), p;
            })();
          },
          get children() {
            var p = lLb(),
              g = p.firstChild,
              f = g.nextSibling;
            return p.style.setProperty("color", "var(--vscode-editorError-foreground)"), MA(f, "click", t.cursorAuthenticationService.settings), f.style.setProperty("display", "inline"), f.style.setProperty("color", "var(--vscode-textLink-foreground)"), f.style.setProperty("cursor", "pointer"), p;
          }
        });
      },
      get children() {
        return [(() => {
          var p = sLb(),
            g = p.firstChild;
          return p.style.setProperty("display", "flex"), p.style.setProperty("align-items", "center"), p.style.setProperty("gap", "8px"), Fe(p, _e(Dt, {
            get when() {
              return !e.conciseMessage;
            },
            get fallback() {
              return "\xA0";
            },
            get children() {
              return rLb();
            }
          }), g), Fe(p, _e(S0, {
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
              return Oe.dash;
            },
            codiconStyle: {
              color: "var(--vscode-editor-foreground)"
            }
          }), g), Fe(g, i), Fe(p, _e(S0, {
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
              return Oe.plus;
            },
            codiconStyle: {
              color: "var(--vscode-editor-foreground)"
            }
          }), null), p;
        })(), _e(Dt, {
          get when() {
            return !e.conciseMessage;
          },
          get children() {
            var p = FKo();
            return p.style.setProperty("flex", "1"), p;
          }
        }), _e(XT, {
          get children() {
            return [_e(Gd, {
              get when() {
                return s() === "loading";
              },
              get children() {
                return oLb();
              }
            }), _e(Gd, {
              get when() {
                return s() === "done";
              },
              get children() {
                var p = aLb();
                return Fe(p, _e(Dt, {
                  get when() {
                    return !e.conciseMessage;
                  },
                  get fallback() {
                    return "Updated successfully!";
                  },
                  get children() {
                    return ["Updated successfully! You now have ", Wr(() => i()), " fast requests."];
                  }
                })), p;
              }
            }), _e(Gd, {
              get when() {
                return s() === "idle";
              },
              get children() {
                var p = cLb();
                return Fe(p, _e(S0, {
                  type: "primary",
                  onClick: u,
                  get style() {
                    return {
                      "font-size": "12px",
                      padding: "2px 4px",
                      cursor: i() === a() ? "default" : "pointer",
                      opacity: i() === a() || e.conciseMessage ? "0.5" : "1"
                    };
                  },
                  get disabled() {
                    return i() === a();
                  },
                  get children() {
                    return [Wr(() => Wr(() => i() > a())() ? "+" : i() < a() ? "-" : ""), "$", Wr(() => Math.abs(i() - a()) / 500 * 20), _e(Dt, {
                      get when() {
                        return !e.conciseMessage;
                      },
                      get fallback() {
                        return "/mo";
                      },
                      children: "/mo Confirm"
                    })];
                  }
                })), p;
              }
            })];
          }
        }), _e(Dt, {
          get when() {
            return e.conciseMessage;
          },
          get children() {
            var p = FKo();
            return p.style.setProperty("flex", "1"), p;
          }
        })];
      }
    })), h;
  })();
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), fm(), ti(), xo(), qp(), fz(), ho();
var hLb = Et("<div><div>Confirm to enable usage-based pricing with a $20 monthly limit.</div><div>"),
  pLb = Et("<div><div>Or set a <span>custom limit</span>.</div><div>"),
  mLb = Et("<br>");
function FNp(e) {
  const t = xr(),
    n = async () => {
      try {
        const r = await t.cursorAuthenticationService.dashboardClient(),
          s = t.cursorAuthenticationService.membershipType() === Ji.ENTERPRISE ? t.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds : [];
        await r.setHardLimit({
          teamId: s?.at(0),
          hardLimit: 20,
          noUsageBasedAllowed: !1,
          preserveHardLimitPerUser: !0
        }), await WPb(t), t.notificationService.info("Usage-based pricing enabled successfully. You can manage this setting at cursor.com/settings"), e.setIsUpsellingUsageBasedPricing(!1);
      } catch (r) {
        let s = "Failed to enable usage-based pricing. Please try again.";
        if (r instanceof Wo) {
          const o = sP(r);
          o?.details && (s = `${o.details.title} ${o.details.detail}`);
        }
        t.notificationService.error(s), e.setIsUpsellingUsageBasedPricing(!1);
      }
    },
    i = He(() => e.isCompact ? {
      padding: "0px 4px",
      "font-size": "10px"
    } : {});
  return (() => {
    var r = hLb(),
      s = r.firstChild,
      o = s.nextSibling;
    return Fe(o, _e(S0, {
      onClick: () => e.setIsUpsellingUsageBasedPricing(!1),
      title: "Cancel",
      type: "secondary",
      get style() {
        return {
          "font-size": "12px",
          padding: "4px 8px",
          ...i()
        };
      }
    }), null), Fe(o, _e(S0, {
      onClick: n,
      title: "Confirm",
      get style() {
        return {
          "font-size": "12px",
          padding: "4px 8px",
          ...i()
        };
      }
    }), null), Dn(a => {
      var c = {
          padding: "8px",
          display: "flex",
          "flex-direction": "column",
          gap: "8px",
          ...(e.isCompact && {
            "flex-direction": "row",
            "justify-content": "space-between",
            padding: "0px",
            "padding-left": "8px",
            "border-left": "2px solid var(--vscode-textBlockQuote-border)"
          })
        },
        l = {
          "font-size": "12px",
          color: "var(--vscode-editor-foreground)",
          ...(e.isCompact && {
            "font-size": "12px"
          })
        },
        u = {
          display: "flex",
          "justify-content": "flex-end",
          gap: "6px",
          ...(e.isCompact && {
            gap: "4px"
          })
        };
      return a.e = Oa(r, c, a.e), a.t = Oa(s, l, a.t), a.a = Oa(o, u, a.a), a;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), r;
  })();
}
function BNp(e) {
  const t = xr(),
    n = He(() => t.reactiveStorageService.applicationUserPersistentStorage.aiSettings.usageHardLimit),
    i = async s => {
      try {
        const o = await t.cursorAuthenticationService.dashboardClient(),
          a = t.cursorAuthenticationService.membershipType() === Ji.ENTERPRISE ? t.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamIds : [];
        if (s) await o.setHardLimit({
          teamId: a?.at(0),
          hardLimit: s * 2,
          noUsageBasedAllowed: !1,
          preserveHardLimitPerUser: !0
        }), t.notificationService.info(`Monthly limit increased to $${s * 2}. You can manage this setting at cursor.com/settings`);else {
          const c = await Rfr(t);
          await o.setHardLimit({
            teamId: a?.at(0),
            hardLimit: c + 20,
            noUsageBasedAllowed: !1,
            preserveHardLimitPerUser: !0
          }), t.notificationService.info("Monthly limit increased by $20. You can manage this setting at cursor.com/settings");
        }
        e.setIsUpsellingHardLimit(!1);
      } catch (o) {
        let a = "Failed to increase usage limit. Please try again.";
        if (o instanceof Wo) {
          const c = sP(o);
          c?.details && (a = `${c.details.title} ${c.details.detail}`);
        }
        t.notificationService.error(a), e.setIsUpsellingHardLimit(!1);
      } finally {
        Rfr(t);
      }
    },
    r = He(() => e.isCompact ? {
      padding: "0px 4px",
      "font-size": "10px"
    } : {});
  return (() => {
    var s = pLb(),
      o = s.firstChild,
      a = o.firstChild,
      c = a.nextSibling,
      l = o.nextSibling;
    return Fe(o, _e(Dt, {
      get when() {
        return n();
      },
      fallback: "Confirm to increase your monthly limit by another $20.",
      children: u => `Confirm to increase your monthly limit from $${u()} to $${u() * 2}.`
    }), a), Fe(o, _e(Dt, {
      get when() {
        return !e.isCompact;
      },
      get fallback() {
        return mLb();
      },
      children: " "
    }), a), c.addEventListener("click", () => {
      t.commandService.executeCommand(uis), e.setIsUpsellingHardLimit(!1);
    }), c.style.setProperty("color", "var(--vscode-textLink-foreground)"), c.style.setProperty("cursor", "pointer"), Fe(l, _e(S0, {
      onClick: () => e.setIsUpsellingHardLimit(!1),
      title: "Cancel",
      type: "secondary",
      get style() {
        return {
          "font-size": "12px",
          padding: "4px 8px",
          ...r()
        };
      }
    }), null), Fe(l, _e(S0, {
      onClick: () => i(n()),
      title: "Confirm",
      get style() {
        return {
          "font-size": "12px",
          padding: "4px 8px",
          ...r()
        };
      }
    }), null), Dn(u => {
      var h = {
          padding: "8px",
          display: "flex",
          "flex-direction": "column",
          gap: "8px",
          ...(e.isCompact && {
            padding: "0px",
            "padding-left": "8px",
            "border-left": "2px solid var(--vscode-textBlockQuote-border)",
            "flex-direction": "row",
            "justify-content": "space-between"
          })
        },
        p = {
          "font-size": "12px",
          color: "var(--vscode-editor-foreground)",
          ...(e.isCompact && {
            "font-size": "12px"
          })
        },
        g = {
          display: "flex",
          "justify-content": "flex-end",
          gap: "6px",
          ...(e.isCompact && {
            gap: "4px",
            "align-items": "center"
          })
        };
      return u.e = Oa(s, h, u.e), u.t = Oa(o, p, u.t), u.a = Oa(l, g, u.a), u;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), s;
  })();
}
X$e();
var UNp = Et("<div>"),
  gLb = Et("<div class=inline-prompt-button-area><div>"),
  fLb = Et("<button class=prompt-bar-close-btn type=button title=Close><span>"),
  $Np = To(!1),
  HNp = To(!1),
  WNp = To(!1);
function vLb(e) {
  const t = xr(),
    n = Ug(),
    i = $a(n, $Np),
    r = f => {
      n.set($Np, f);
    },
    s = $a(n, HNp),
    o = f => {
      n.set(HNp, f);
    },
    a = $a(n, WNp),
    c = f => {
      n.set(WNp, f);
    },
    l = UN(wWt, {
      useDefaultKeybindingEvenIfNotActive: !0
    }),
    u = He(() => bNp(l())),
    h = He(() => e.generating ? (() => {
      const f = t.keybindingService?.lookupKeybinding("editor.action.inlineDiffs.cancelPromptBar")?.getLabel() ?? "";
      return f ? "Cancel " + f : "Cancel";
    })() : "Send \u23CE"),
    p = He(() => {
      const f = e.statusUpdateMessages.length === 0,
        v = !e.queueGeneration?.queuePositionResponse || e.queueGeneration?.queuePositionResponse?.position === -1 || e.queueGeneration?.queuePositionResponse?.secondsLeftToWait === void 0 || e.queueGeneration?.queuePositionResponse?.newQueuePosition === void 0;
      return f && v;
    }),
    g = (() => {
      var f = gLb(),
        v = f.firstChild;
      return f.style.setProperty("display", "flex"), f.style.setProperty("justify-content", "flex-start"), f.style.setProperty("align-items", "center"), f.style.setProperty("margin", "4px 0px 6px 0px"), Fe(f, _e(XT, {
        get children() {
          return _e(Gd, {
            get when() {
              return e.generating;
            },
            get children() {
              return [_e(Dt, {
                get when() {
                  return p();
                },
                get children() {
                  return _e(GNp, {});
                }
              }), _e(XT, {
                get fallback() {
                  return [_e(ANp, {
                    get queueGeneration() {
                      return e.queueGeneration;
                    },
                    hideDotsLoading: !1,
                    isLoading: !0,
                    spaceBelow: !0,
                    statusMessages: void 0,
                    setIsUpsellFastRequestsShowing: r,
                    setIsUpsellingUsageBasedPricing: o,
                    setIsUpsellingHardLimit: c
                  }), _e(Dt, {
                    get when() {
                      return i();
                    },
                    get children() {
                      return _e(ONp, {
                        setIsUpsellFastRequestsShowing: r,
                        conciseMessage: !0
                      });
                    }
                  })];
                },
                get children() {
                  return _e(Gd, {
                    get when() {
                      return e.statusUpdateMessages.length > 0;
                    },
                    get children() {
                      var b = UNp();
                      return b.style.setProperty("font-size", "10px"), b.style.setProperty("padding-top", "1px"), b.style.setProperty("margin-left", "4px"), b.style.setProperty("color", "var(--vscode-input-foreground)"), b.style.setProperty("opacity", "0.5"), Fe(b, () => e.statusUpdateMessages[0], null), Fe(b, _e(WIt, {
                        show: !0
                      }), null), b;
                    }
                  });
                }
              })];
            }
          });
        }
      }), v), v.style.setProperty("flex-grow", "1"), Fe(f, _e(Dt, {
        get when() {
          return !e.generating;
        },
        get children() {
          return _e(RPb, {
            buttonId: "floating-prompt-barmode-dropdown-button",
            anchor: "top-right",
            get items() {
              return u().map(b => ({
                id: b.id,
                label: b.label,
                description: b.shortcut,
                hasDivider: b.id === "send_to_chat"
              }));
            },
            get value() {
              return e.selectedDropdownOption;
            },
            onSelect: b => e.setSelectedDropdownOption?.(b),
            get origLabel() {
              return u().find(b => b.id === e.selectedDropdownOption)?.label || u()[0]?.label;
            },
            useNonBlockingRoot: !0,
            shouldShowInput: !1,
            buttonStyle: {
              "font-size": "10px"
            },
            get onClose() {
              return e.onModelToggleClose;
            }
          });
        }
      }), null), Fe(f, _e(bv, {
        get codicon() {
          return e.generating ? Oe.debugStop : Oe.arrowUpTwo;
        },
        variant: "background",
        onClick: () => {
          e.generating ? e.cancelCurrentDiff() : e.onSubmit({
            fastMode: !1,
            chatMode: !1
          });
        },
        get hintText() {
          return h();
        },
        style: {
          "flex-shrink": 0,
          scale: .9
        },
        get disabled() {
          return !e.generating && e.plainText.length === 0;
        }
      }), null), f;
    })();
  return [_e(Dt, {
    get when() {
      return Wr(() => !!e.generating)() && (s() || a());
    },
    get children() {
      var f = UNp();
      return f.style.setProperty("margin-top", "8px"), f.style.setProperty("margin-bottom", "8px"), f.style.setProperty("padding", "0px 8px"), Fe(f, _e(Dt, {
        get when() {
          return s();
        },
        get children() {
          return _e(FNp, {
            setIsUpsellingUsageBasedPricing: o,
            isCompact: !0
          });
        }
      }), null), Fe(f, _e(Dt, {
        get when() {
          return a();
        },
        get children() {
          return _e(BNp, {
            setIsUpsellingHardLimit: c,
            isCompact: !0
          });
        }
      }), null), f;
    }
  }), g];
}
var _Lb = e => {
    const t = Sj_(),
      n = He(() => e.vsContext.keybindingService?.lookupKeybinding(_Xt)?.getLabel() ?? "");
    return _e(XT, {
      get fallback() {
        return _e(Od, {
          variant: "secondary",
          onClick: () => {
            e.acceptCurrentDiff();
          },
          get children() {
            return `Accept${n() ? " " + n() : ""}`;
          }
        });
      },
      get children() {
        return _e(Gd, {
          get when() {
            return t.isNotebook;
          },
          get children() {
            return [_e(Od, {
              variant: "secondary",
              onClick: () => {
                e.acceptCurrentDiff();
              },
              get children() {
                return `Accept${n() ? " " + n() : ""}`;
              }
            }), _e(Od, {
              variant: "secondary",
              onClick: () => {
                e.acceptCurrentDiff(), t.runCurrentlyActiveCell(e.vsContext.editorService);
              },
              children: "Accept & Run"
            })];
          }
        });
      }
    });
  },
  bLb = e => _e(Od, {
    variant: "text",
    onClick: () => e.rejectCurrentDiff(),
    children: "Reject"
  }),
  GNp = () => _e(Od, {
    variant: "secondary",
    class: "promptbar-toolbar-button-disabled !pl-1",
    children: "Generating"
  });
function $Ko(e) {
  return (() => {
    var t = fLb(),
      n = t.firstChild;
    return t.addEventListener("click", () => e.onClick()), Dn(() => Ki(n, Ft.asClassName(Oe.x))), t;
  })();
}
ti(), xy(), i4(), Si(), xo(), Ct(), qn(), Ar(), eo(), Yy(), v0(), I(), mi(), qn();
import { useCallback as yLb, useMemo as SLb } from "./react-runtime/react/esm-index-production.js";
I(), a_(), I();
var kLb = {
  id: "cursor-markdown-command-links",
  sanitizeSchema: {
    protocols: {
      href: ["command"]
    }
  }
};
function wLb(e, t) {
  return t ? [kLb, ...e] : e;
}
function CLb(e = {}) {
  const t = L0o(e);
  return wLb(t, e.commandLinks ?? !1);
}
import { jsx as TLb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function fIe({
  rawText: e,
  finished: t,
  class: n,
  style: i,
  allowCommandLinks: r,
  codeBlockWordWrap: s,
  copyText: o,
  onFinish: a,
  services: c,
  shouldFade: l
}) {
  const u = yLb((p, g) => {
      if (c) return c.openLink(p, {
        allowCommands: r ?? !1,
        openInBrowser: Di ? g.metaKey : g.ctrlKey
      }), !0;
    }, [r, c]),
    h = SLb(() => CLb({
      citations: !0,
      commandLinks: r
    }), [r]);
  return TLb(nB, {
    allowColorTokens: !0,
    allowMath: !0,
    allowMermaid: !0,
    className: n,
    codeBlockWordWrap: s,
    copyText: o,
    gfm: !0,
    isStreaming: !t,
    onFinish: a,
    onLinkClick: u,
    plugins: h,
    shouldFade: l,
    style: i,
    children: e
  });
}
I();
function ELb(e) {
  return new Date(e).toLocaleString(void 0, {
    month: "numeric",
    day: "numeric",
    year: "2-digit",
    hour: "numeric",
    minute: "2-digit",
    hour12: !0
  });
}
Tg(), ho(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Jt(), jg(), zo(), qC(), I(), Ve(), Ve(), I(), ti();
function ILb(e, t) {
  let n = null;
  e != null && (n = e[1]);
  function i() {
    return t ?? (n != null ? n.getTheme() : null);
  }
  return {
    getTheme: i
  };
}
var HKo = pR(null),
  Fb = () => {
    const e = gk(HKo);
    if (!e) throw Error("useLexicalComposerContext: cannot find a LexicalComposerContext");
    return e;
  };
yT(), ti(), ho();
var Pfr = {
  tag: "history-merge"
};
function WKo(e) {
  const {
    editable: t,
    theme: n,
    namespace: i,
    nodes: r,
    onError: s,
    editorState: o
  } = e.initialConfig;
  if (gk(HKo) != null) return Wr(() => e.children);
  const c = ILb(null, n),
    l = O9u({
      editable: t,
      namespace: i,
      nodes: r,
      theme: n
    });
  if (xLb(l, o), e.reducerRegistration) {
    const h = xr().lexicalReducerService.registerEditor({
      editor: l,
      id: e.reducerRegistration.id,
      type: e.reducerRegistration.type
    });
    h === !1 && console.error(`Failed to register editor, id: ${e.reducerRegistration.id}, type: ${e.reducerRegistration.type}`), Rn(() => {
      h && h();
    });
  }
  return il(() => {
    const u = e.initialConfig.editable;
    l.setEditable(u !== void 0 ? u : !0);
  }), _e(HKo.Provider, {
    value: [l, c],
    get children() {
      return e.children;
    }
  });
}
function xLb(e, t) {
  if (t !== null) {
    if (t === void 0) e.update(() => {
      const n = Qp();
      if (n.isEmpty()) {
        const i = Lx();
        n.append(i);
        const r = typeof window < "u" ? document.activeElement : null;
        (dl() !== null || r !== null && r === e.getRootElement()) && i.select();
      }
    }, Pfr);else if (t !== null) switch (typeof t) {
      case "string":
        {
          const n = e.parseEditorState(t);
          e.setEditorState(n, Pfr);
          break;
        }
      case "object":
        {
          e.setEditorState(t, Pfr);
          break;
        }
      case "function":
        {
          e.update(() => {
            Qp().isEmpty() && t(e);
          }, Pfr);
          break;
        }
    }
  }
}
I(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), ho(), xo(), qn(), yT();
var ALb = Et("<div>");
function GKo(e) {
  e = Fk({
    role: "textbox",
    spellCheck: !0
  }, e);
  const [t] = Fb(),
    [n, i] = $t(!1);
  let r;
  il(() => {
    t.setRootElement(r);
  }), il(() => {
    if (!e.turnOffCmdZ) return;
    const c = l => {
      if (!t.isEditable()) return;
      const u = Reflect.get(l, "detail");
      if (typeof u != "object" || u === null) return;
      const h = Reflect.get(u, "command");
      h !== "undo" && h !== "redo" || (l.preventDefault(), t.dispatchCommand(h === "undo" ? Ket : Yet, void 0));
    };
    r.addEventListener("cursor-editor-history-command", c), Rn(() => r.removeEventListener("cursor-editor-history-command", c));
  }), il(() => {
    i(t.isEditable()), Rn(t.registerEditableListener(c => {
      i(c);
    }));
  });
  function s(c, l) {
    return n() ? c : l;
  }
  const o = xr(),
    a = () => {
      o.commandService.executeCommand(wis).catch(() => {});
    };
  return (() => {
    var c = ALb();
    c.addEventListener("keydown", u => {
      if (e.readonlyButSelectable) {
        const h = u.metaKey || u.ctrlKey,
          p = h && (u.key === "a" || u.key === "A"),
          g = h && (u.key === "c" || u.key === "C"),
          f = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(u.key),
          v = u.key === "Backspace" || u.key === "Delete";
        !p && !g && !f && (u.preventDefault(), u.stopPropagation(), v && u.stopImmediatePropagation());
      }
      if (e.turnOffCmdZ && n()) {
        const h = u.key.toLowerCase(),
          p = u.metaKey || u.ctrlKey,
          g = p && h === "z" && !u.shiftKey,
          f = p && (h === "z" && u.shiftKey || !Di && u.ctrlKey && h === "y" && !u.shiftKey);
        (g || f) && (u.preventDefault(), u.stopPropagation(), u.stopImmediatePropagation(), t.dispatchCommand(g ? Ket : Yet, void 0));
      }
    }), c.addEventListener("input", u => {
      e.readonlyButSelectable && (u.preventDefault(), u.stopPropagation());
    }), c.addEventListener("focus", a), MA(c, "dragleave", e.onDragLeave), MA(c, "drop", e.onDrop), MA(c, "dragover", e.onDragOver);
    var l = r;
    return typeof l == "function" ? ou(l, c) : r = c, Dn(u => {
      var h = s(e.ariaActiveDescendant),
        p = s(e.ariaAutoComplete, "none"),
        g = s(e.ariaControls),
        f = e.ariaDescribedBy,
        v = s(e.role === "combobox" ? !!e.ariaExpanded : void 0),
        b = e.ariaLabel,
        y = e.ariaLabelledBy,
        w = e.ariaMultiline,
        E = s(e.ariaOwns),
        x = e.ariaRequired,
        A = e.autoCapitalize,
        M = e.class,
        D = n(),
        L = e.turnOffCmdZ && n() ? "true" : void 0,
        O = e.testid,
        F = e.id,
        H = s(e.role),
        B = e.spellCheck,
        G = e.style,
        j = e.tabIndex;
      return h !== u.e && Bs(c, "aria-activedescendant", u.e = h), p !== u.t && Bs(c, "aria-autocomplete", u.t = p), g !== u.a && Bs(c, "aria-controls", u.a = g), f !== u.o && Bs(c, "aria-describedby", u.o = f), v !== u.i && Bs(c, "aria-expanded", u.i = v), b !== u.n && Bs(c, "aria-label", u.n = b), y !== u.s && Bs(c, "aria-labelledby", u.s = y), w !== u.h && Bs(c, "aria-multiline", u.h = w), E !== u.r && Bs(c, "aria-owns", u.r = E), x !== u.d && Bs(c, "aria-required", u.d = x), A !== u.l && Bs(c, "autocapitalize", u.l = A), M !== u.u && Ki(c, u.u = M), D !== u.c && Bs(c, "contenteditable", u.c = D), L !== u.w && Bs(c, "data-editor-owns-history", u.w = L), O !== u.m && Bs(c, "data-testid", u.m = O), F !== u.f && Bs(c, "id", u.f = F), H !== u.y && Bs(c, "role", u.y = H), B !== u.g && Bs(c, "spellcheck", u.g = B), u.p = Oa(c, G, u.p), j !== u.b && Bs(c, "tabindex", u.b = j), u;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0,
      s: void 0,
      h: void 0,
      r: void 0,
      d: void 0,
      l: void 0,
      u: void 0,
      c: void 0,
      w: void 0,
      m: void 0,
      f: void 0,
      y: void 0,
      g: void 0,
      p: void 0,
      b: void 0
    }), c;
  })();
}
I(), I(), Ve(), ti(), Jt(), ro(), yT();
var jNp = e => {
  const t = ua().document.getElementById("typeahead-menu");
  if (!t) return;
  const n = t.getBoundingClientRect();
  n.top + n.height > ua().innerHeight && t.scrollIntoView({
    block: "center"
  }), n.top < 0 && t.scrollIntoView({
    block: "center"
  }), e.scrollIntoView({
    block: "nearest"
  });
};
function VNp(e, t, n) {
  let i = n;
  for (let r = i; r <= t.length; r++) e.substr(-r) === t.substr(0, r) && (i = r);
  return i;
}
function Lfr(e) {
  const t = dl();
  if (!kc(t) || !t.isCollapsed()) return null;
  const n = t.anchor;
  if (n.type !== "text") return null;
  const i = n.getNode();
  if (!i.isSimpleText()) return null;
  const r = n.offset,
    s = i.getTextContent(),
    o = s,
    a = e.replaceableString.length,
    c = VNp(o, e.matchingString, a),
    l = o.lastIndexOf(e.replaceableString, r);
  if (l < 0) {
    const p = s.slice(0, r),
      g = VNp(p, e.matchingString, a),
      f = r - g;
    if (f < 0) return null;
    const v = f + e.replaceableString.length;
    let b;
    return f === 0 ? [b] = i.splitText(v) : [, b] = i.splitText(f, v), b;
  }
  const u = l + e.replaceableString.length;
  let h;
  return l === 0 ? [h] = i.splitText(u) : [, h] = i.splitText(l, u), h;
}
function RLb(e, t) {
  let n = getComputedStyle(e);
  const i = n.position === "absolute",
    r = t ? /(auto|scroll|hidden)/ : /(auto|scroll)/;
  if (n.position === "fixed") return ua().document.body;
  for (let s = e; s = s.parentElement;) if (n = getComputedStyle(s), !(i && n.position === "static") && r.test(n.overflow + n.overflowY + n.overflowX)) return s;
  return ua().document.body;
}
function qNp(e, t) {
  const n = e.getBoundingClientRect(),
    i = t.getBoundingClientRect();
  return n.top > i.top && n.top < i.bottom;
}
function MLb(e, t, n, i) {
  const [r] = Fb(),
    s = ua().ResizeObserver;
  sn(() => {
    if (t != null && e() != null) {
      const o = r.getRootElement(),
        a = o != null ? RLb(o, !1) : ua().document.body;
      let c = !1,
        l = qNp(t, a);
      const u = function () {
          c || (ua().requestAnimationFrame(function () {
            n(), c = !1;
          }), c = !0);
          const p = qNp(t, a);
          p !== l && (l = p, i?.(p));
        },
        h = new s(n);
      ua().addEventListener("resize", n), ua().document.addEventListener("scroll", u, {
        capture: !0,
        passive: !0
      }), h.observe(t), Rn(() => {
        h.unobserve(t), ua().removeEventListener("resize", n), ua().document.removeEventListener("scroll", u);
      });
    }
  });
}
var zNp = ku("SCROLL_TYPEAHEAD_OPTION_INTO_VIEW_COMMAND");