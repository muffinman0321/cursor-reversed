var NQf,
  LQf,
  MMn,
  ATe,
  OQf,
  FQf,
  BQf,
  UQf,
  jQf,
  $Qf,
  HQf,
  WQf,
  GQf,
  qQf,
  YEl,
  zQf,
  VQf,
  f9e = L({
    "ComposerUnifiedContextMenu.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), na(), Vo(), EQf(), XD(), PMn(), AQf(), Ck0(), Tk0(), Ek0(), NQf = Ct('<div class="composer-unified-context-menu-divider h-px w-full bg-[var(--vscode-commandCenter-inactiveBorder)] opacity-80">'), LQf = Ct('<div class="flex items-center justify-center px-1.5"><span class="text-dropdown-foreground opacity-40 text-[12px]">'), MMn = Ct("<div>"), ATe = Ct("<span>"), OQf = Ct('<span class="max-w-[80px] min-w-0 overflow-hidden text-ellipsis whitespace-nowrap h-[18px] flex items-center">'), FQf = Ct('<div class="flex gap-1 shrink-0">'), BQf = Ct('<div><div class="flex justify-between min-w-0 w-full gap-1.5 items-start"><div class="flex flex-col min-w-0 w-full"><div><div></div></div></div><div>'), UQf = Ct('<span class="flex-1 max-w-full">'), jQf = Ct('<div class="text-dropdown-foreground text-[11px] opacity-40 px-1.5 py-0.5 leading-[15px]">'), $Qf = Ct('<div class="flex flex-col gap-0.5"><div class="flex flex-col gap-0.5">'), HQf = Ct("<div><input>"), WQf = Ct("<div tabindex=0>"), GQf = Ct('<div class="flex flex-col gap-1 p-0.5">'), qQf = () => NQf(), YEl = t => (() => {
        var e = LQf(),
          n = e.firstChild;
        return je(n, () => t.message), e;
      })(), zQf = t => {
        const e = vt(() => typeof t.checkboxChecked == "boolean" ? t.checkboxChecked : t.showType === "check"),
          n = vt(() => ({
            color: "var(--cursor-text-primary)"
          })),
          i = vt(() => t.icon || t.secondaryIcon ? "pl-[18px]" : "pb-[2px]"),
          r = vt(() => `shrink-0 text-menu-foreground !flex items-center justify-start !text-[14px] lh-[16px] ${t.titleInnerClass}`),
          s = vt(() => `shrink-0 text-menu-foreground !flex items-center justify-start !text-[14px] lh-[16px] ${t.titleInnerClass} !mr-0`),
          o = vt(() => t.showTypeVerticallyCentered === !0);
        return (() => {
          var a = BQf(),
            l = a.firstChild,
            c = l.firstChild,
            u = c.firstChild,
            d = u.firstChild,
            h = c.nextSibling;
          return je(u, Ie(Bt, {
            get when() {
              return t.showCheckboxBefore;
            },
            get children() {
              return Ie(MQf, {
                get checked() {
                  return e();
                },
                onClick: p => {
                  p.stopPropagation(), t.isDisabled || t.onClick?.(p);
                },
                get disabled() {
                  return t.isDisabled;
                }
              });
            }
          }), d), je(u, Ie(Bt, {
            get when() {
              return t.secondaryIcon;
            },
            children: p => Ie(Bt, {
              get when() {
                return VEl(p());
              },
              get fallback() {
                return (() => {
                  var f = ATe();
                  return je(f, p), Wn(g => {
                    var _ = `${r()} ${t.secondaryIconClass}`,
                      b = n();
                    return _ !== g.e && Lr(f, g.e = _), g.t = Ka(f, b, g.t), g;
                  }, {
                    e: void 0,
                    t: void 0
                  }), f;
                })();
              },
              get children() {
                var f = ATe();
                return Wn(g => {
                  var _ = `${s()} ${ni.asClassName(p())} ${t.secondaryIconClass}`,
                    b = n();
                  return _ !== g.e && Lr(f, g.e = _), g.t = Ka(f, b, g.t), g;
                }, {
                  e: void 0,
                  t: void 0
                }), f;
              }
            })
          }), d), je(u, Ie(Bt, {
            get when() {
              return t.icon;
            },
            children: p => Ie(Bt, {
              get when() {
                return VEl(p());
              },
              get fallback() {
                return (() => {
                  var f = ATe();
                  return je(f, p), Wn(g => {
                    var _ = `${r()} ${t.iconClass}`,
                      b = n();
                    return _ !== g.e && Lr(f, g.e = _), g.t = Ka(f, b, g.t), g;
                  }, {
                    e: void 0,
                    t: void 0
                  }), f;
                })();
              },
              get children() {
                var f = ATe();
                return Wn(g => {
                  var _ = `${s()} ${ni.asClassName(p())} ${t.iconClass}`,
                    b = n();
                  return _ !== g.e && Lr(f, g.e = _), g.t = Ka(f, b, g.t), g;
                }, {
                  e: void 0,
                  t: void 0
                }), f;
              }
            })
          }), d), je(d, Ie(Bt, {
            get when() {
              return t.customTitle;
            },
            get fallback() {
              return Ie(Bt, {
                get when() {
                  return t.title;
                },
                get fallback() {
                  return (() => {
                    var p = UQf();
                    return je(p, () => t.placeholderText), Wn(f => Ka(p, {
                      color: "var(--cursor-text-tertiary)",
                      "font-size": "12px",
                      "line-height": "16px",
                      "white-space": "nowrap",
                      "text-overflow": "ellipsis",
                      overflow: "hidden",
                      display: "block",
                      width: "100%",
                      ...(t.preventSubTitleShrink ? {
                        "text-overflow": "ellipsis",
                        overflow: "hidden"
                      } : {})
                    }, f)), p;
                  })();
                },
                get children() {
                  var p = MMn();
                  return je(p, Ie(A_s, {
                    get text() {
                      return t.title;
                    },
                    get highlights() {
                      return t.labelMatch;
                    },
                    get class() {
                      return t.titleInnerClass;
                    },
                    get style() {
                      return {
                        color: t.textColor || "var(--cursor-text-primary)",
                        "font-size": "12px",
                        "line-height": "17px",
                        "white-space": "nowrap",
                        "text-overflow": "ellipsis",
                        overflow: "hidden",
                        display: "block",
                        width: "100%"
                      };
                    }
                  })), Wn(f => {
                    var g = `max-w-full ${t.preventSubTitleShrink ? "flex-shrink min-w-0" : ""} ${t.customSubTitle ? "flex-shrink min-w-0" : ""} ${t.titleClass}`,
                      _ = {
                        color: t.textColor || "var(--cursor-text-primary)",
                        ...(t.customSubTitle ? {
                          "flex-shrink": 1,
                          "min-width": 0
                        } : {})
                      };
                    return g !== f.e && Lr(p, f.e = g), f.t = Ka(p, _, f.t), f;
                  }, {
                    e: void 0,
                    t: void 0
                  }), p;
                }
              });
            },
            get children() {
              return t.customTitle;
            }
          }), null), je(d, Ie(Bt, {
            get when() {
              return t.customSubTitle;
            },
            get children() {
              var p = MMn();
              return p.style.setProperty("flex-shrink", "0"), je(p, () => t.customSubTitle), p;
            }
          }), null), je(d, Ie(Bt, {
            get when() {
              return !t.customSubTitle && t.subTitle;
            },
            get children() {
              var p = ATe();
              return je(p, Ie(A_s, {
                get text() {
                  return t.subTitle ?? "";
                },
                get highlights() {
                  return t.subTitleMatch;
                },
                style: {
                  "font-size": "11px",
                  "line-height": "16px",
                  direction: "ltr",
                  "unicode-bidi": "embed"
                },
                get class() {
                  return `${t.subTitleInnerClass}`;
                }
              })), Wn(f => {
                var g = {
                    direction: "rtl",
                    "text-overflow": "ellipsis",
                    overflow: "hidden",
                    "white-space": "nowrap",
                    color: "var(--cursor-text-secondary)",
                    "flex-shrink": t.preventSubTitleShrink ? 0 : 1,
                    opacity: t.isSelected ? .6 : .4,
                    ...(t.showType === "check" ? {
                      "padding-right": "4px"
                    } : {})
                  },
                  _ = `truncate ${t.subTitleClass}`;
                return f.e = Ka(p, g, f.e), _ !== f.t && Lr(p, f.t = _), f;
              }, {
                e: void 0,
                t: void 0
              }), p;
            }
          }), null), je(c, Ie(Bt, {
            get when() {
              return t.description;
            },
            get children() {
              var p = MMn();
              return p.style.setProperty("color", "var(--cursor-text-primary)"), je(p, () => t.description), Wn(() => Lr(p, `text-menu-foreground leading-[14px] whitespace-normal ${typeof t.description == "string" ? "opacity-60" : ""} ${i()}`)), p;
            }
          }), null), je(h, Ie(Bt, {
            get when() {
              return t.titleRightIcon;
            },
            children: p => Ie(Bt, {
              get when() {
                return VEl(p());
              },
              get fallback() {
                return (() => {
                  var f = ATe();
                  return f.addEventListener("click", g => {
                    g.stopPropagation(), t.isDisabled || (t.onTitleRightIconClick ? t.onTitleRightIconClick(g) : t.onClick?.(g));
                  }), je(f, p), Wn(g => {
                    var _ = `shrink-0 ml-1 cursor-pointer ${t.titleRightIconClass}`,
                      b = n();
                    return _ !== g.e && Lr(f, g.e = _), g.t = Ka(f, b, g.t), g;
                  }, {
                    e: void 0,
                    t: void 0
                  }), f;
                })();
              },
              get children() {
                var f = ATe();
                return f.addEventListener("click", g => {
                  g.stopPropagation(), t.isDisabled || (t.onTitleRightIconClick ? t.onTitleRightIconClick(g) : t.onClick?.(g));
                }), Wn(g => {
                  var _ = `self-center shrink-0 w-[12px] text-menu-foreground !flex items-center justify-center !text-[12px] ml-1 cursor-pointer ${ni.asClassName(p())} ${t.titleRightIconClass}`,
                    b = {
                      ...n(),
                      opacity: .6
                    };
                  return _ !== g.e && Lr(f, g.e = _), g.t = Ka(f, b, g.t), g;
                }, {
                  e: void 0,
                  t: void 0
                }), f;
              }
            })
          }), null), je(h, Ie(Bt, {
            get when() {
              return t.showType === "chevronRight";
            },
            get children() {
              var p = ATe();
              return Wn(f => {
                var g = `text-dropdown-foreground !mr-0 !text-[8px] shrink-0 ${ni.asClassName(yt.chevronRight)} ${t.showTypeIconClass} ${o() ? "self-center" : ""}`,
                  _ = {
                    ...n(),
                    opacity: .3
                  };
                return g !== f.e && Lr(p, f.e = g), f.t = Ka(p, _, f.t), f;
              }, {
                e: void 0,
                t: void 0
              }), p;
            }
          }), null), je(h, Ie(Bt, {
            get when() {
              return t.rightMostJSX;
            },
            get children() {
              var p = OQf();
              return p.addEventListener("click", f => {
                t.onRightMostJSXClick && (f.stopPropagation(), t.onRightMostJSXClick(f));
              }), je(p, () => t.rightMostJSX), Wn(() => p.classList.toggle("cursor-pointer", !!t.onRightMostJSXClick)), p;
            }
          }), null), je(h, Ie(Bt, {
            get when() {
              return (t.onEdit || t.onDelete) && t.isSelected;
            },
            get children() {
              var p = FQf();
              return je(p, Ie(Bt, {
                get when() {
                  return t.onEdit;
                },
                get children() {
                  var f = ATe();
                  return f.addEventListener("mousedown", g => {
                    g.stopImmediatePropagation(), t.customTitle || t.onEdit?.();
                  }), Wn(g => {
                    var _ = `text-dropdown-foreground !mr-0 !text-[12px] shrink-0 clickable flex items-center justify-center ${ni.asClassName(t.customTitle ? yt.check : yt.edit)}`,
                      b = {
                        ...n(),
                        padding: "2px"
                      };
                    return _ !== g.e && Lr(f, g.e = _), g.t = Ka(f, b, g.t), g;
                  }, {
                    e: void 0,
                    t: void 0
                  }), f;
                }
              }), null), je(p, Ie(Bt, {
                get when() {
                  return t.onDelete;
                },
                get children() {
                  var f = ATe();
                  return f.addEventListener("mousedown", g => {
                    g.stopImmediatePropagation(), t.onDelete?.();
                  }), Wn(g => {
                    var _ = `!mr-0 !text-[12px] shrink-0 clickable flex items-center justify-center ${ni.asClassName(t.itemCount && t.itemCount > 1 ? yt.trash : yt.sync)}`,
                      b = {
                        ...n(),
                        padding: "2px"
                      };
                    return _ !== g.e && Lr(f, g.e = _), g.t = Ka(f, b, g.t), g;
                  }, {
                    e: void 0,
                    t: void 0
                  }), f;
                }
              }), null), p;
            }
          }), null), je(h, Ie(Bt, {
            get when() {
              return Kr(() => t.showType === "check" && !t.showCheckboxBefore)() && e();
            },
            get children() {
              var p = ATe();
              return Wn(f => {
                var g = `text-dropdown-foreground !mr-0 !text-[10px] shrink-0 ${ni.asClassName(yt.check)} ${t.showTypeIconClass} ${o() ? "self-center" : ""}`,
                  _ = {
                    ...n()
                  };
                return g !== f.e && Lr(p, f.e = g), f.t = Ka(p, _, f.t), f;
              }, {
                e: void 0,
                t: void 0
              }), p;
            }
          }), null), Wn(p => {
            var f = `composer-unified-context-menu-item rounded flex flex-col px-1.5 py-[2px] min-w-0 group ${t.isDisabled ? "opacity-30" : ""} ${t.isDisabled ? "" : "cursor-pointer"} ${t.class}`,
              g = {
                "background-color": t.isSelected && !t.isDisabled && !t.doNotShowSelected ? "var(--vscode-list-hoverBackground)" : void 0,
                "--composer-unified-context-menu-stateful-color": n().color,
                "--composer-unified-context-menu-stateful-opacity": t.isSelected && !t.isDisabled && !t.doNotShowSelected ? 1 : 0,
                ...n()
              },
              _ = t.isSelected ? "true" : void 0,
              b = t.tooltip,
              y = `flex items-center gap-1.5 min-w-0 h-[16px] w-full ${t.titleIconContainerClass}`,
              S = `flex w-full items-center min-w-0 gap-1.5 h-[17px] ${t.customTitle ? "flex-1" : ""}`,
              k = {
                ...(t.customSubTitle ? {
                  overflow: "hidden"
                } : {})
              },
              w = `flex gap-1.5 hide-if-empty ${t.titleRightIconContainerClass} ${o() ? "items-center self-center" : "items-center h-[16px]"}`;
            return f !== p.e && Lr(a, p.e = f), p.t = Ka(a, g, p.t), _ !== p.a && So(a, "data-is-selected", p.a = _), b !== p.o && So(a, "title", p.o = b), y !== p.i && Lr(u, p.i = y), S !== p.n && Lr(d, p.n = S), p.s = Ka(d, k, p.s), w !== p.h && Lr(h, p.h = w), p;
          }, {
            e: void 0,
            t: void 0,
            a: void 0,
            o: void 0,
            i: void 0,
            n: void 0,
            s: void 0,
            h: void 0
          }), a;
        })();
      }, VQf = t => (() => {
        var e = $Qf(),
          n = e.firstChild;
        return je(e, Ie(Bt, {
          get when() {
            return t.title;
          },
          get children() {
            var i = jQf();
            return je(i, () => t.title), i;
          }
        }), n), je(e, Ie(Bt, {
          get when() {
            return t.message;
          },
          get children() {
            return Ie(YEl, {
              get message() {
                return t.message;
              }
            });
          }
        }), n), je(n, () => t.children), e;
      })();
    }
  });
function KQf(t) {
  const [e, n, i] = tye(),
    r = Hp();
  r.set(R_s, "");
  const s = ja(r, R_s),
    o = f => r.set(R_s, f),
    a = () => {
      i(), t.onClose?.();
    },
    l = vt(() => {
      const f = s().toLowerCase();
      return f ? t.items.filter(g => g.label.toLowerCase().includes(f) || g.description && g.description.toLowerCase().includes(f)) : t.items;
    }),
    c = vt(() => l().map(f => ({
      id: f.id,
      title: f.label,
      subTitle: f.description,
      onClick: () => {
        t.onSelect(f.id), a();
      },
      showType: f.id === t.value ? "check" : void 0
    }))),
    u = vt(() => {
      const f = c(),
        g = [];
      let _ = [];
      return f.forEach((b, y) => {
        const S = l()[y];
        S && S?.hasDivider && _.length > 0 && (g.push({
          type: "items",
          items: _
        }), g.push({
          type: "divider"
        }), _ = []), _.push(b);
      }), _.length > 0 && g.push({
        type: "items",
        items: _
      }), g;
    }),
    d = vt(() => {
      if (t.value) {
        const f = t.items.find(g => g.id === t.value);
        return f ? f.label : t.origLabel;
      }
      return t.origLabel;
    });
  let h, p;
  return tu(() => {
    t.setTriggerFn?.(() => {
      p && p.click();
    });
  }), [Ie(dl, {
    variant: "text",
    get class() {
      return `${t.buttonClass || ""}`;
    },
    get textStyle() {
      return t.buttonStyle;
    },
    style: {
      gap: "2px"
    },
    onClick: f => {
      if (e() && t.useNonBlockingRoot) {
        a();
        return;
      }
      const g = f.currentTarget.getBoundingClientRect(),
        _ = t.anchor || "top";
      _ === "top-right" ? n({
        x: g.right,
        y: g.bottom + 3
      }) : _ === "top" ? n({
        x: g.left + g.width / 2,
        y: g.bottom + 3
      }) : _ === "top-left" && n({
        x: g.left,
        y: g.bottom + 3
      }), setTimeout(() => {
        h?.focus();
      }, 50);
    },
    get id() {
      return t.buttonId;
    },
    get rightCodicon() {
      return yt.chevronDown;
    },
    setRef: f => {
      p = f;
    },
    get children() {
      return d();
    }
  }), Ie(Bt, {
    get when() {
      return e();
    },
    children: f => Ie(RMe, {
      get maxHeight() {
        return t.maxHeight;
      },
      width: "fit-content",
      get sections() {
        return u();
      },
      get position() {
        return f();
      },
      onClose: a,
      get shouldShowInput() {
        return t.shouldShowInput !== !1;
      },
      get inputPlaceholder() {
        return t.placeholder || "Search...";
      },
      get searchTerm() {
        return s();
      },
      onSearchTermChange: o,
      setInputDomRef: g => {
        h = g || void 0;
      },
      get anchor() {
        return t.anchor;
      },
      shouldMountInPortal: !0,
      get nonBlockingRoot() {
        return t.useNonBlockingRoot ? p : void 0;
      },
      get strictNonBlockingRoot() {
        return t.useNonBlockingRoot;
      },
      get allowedOutsideClickElements() {
        return t.buttonId ? [`#${t.buttonId}`] : void 0;
      },
      get "data-testid"() {
        return t["data-testid"];
      }
    })
  })];
}
var R_s,
  YQf = L({
    "dropdownInput.js"() {
      "use strict";

      E(), ut(), Fm(), _i(), vs(), f9e(), W1(), o_(), nye(), R_s = ys("");
    }
  });
function Ik0(t) {
  const [e, n] = Yt(!0),
    [i, r] = Yt(null);
  return jn(() => {
    const s = i();
    if (!s) return;
    const o = new IntersectionObserver(a => {
      n(a.some(l => l.isIntersecting));
    }, {
      root: null,
      rootMargin: t?.rootMargin ?? "200px",
      threshold: 0,
      ...t
    });
    o.observe(s), Zn(() => o.disconnect());
  }), [e, r];
}
var xk0 = L({
    "useIsVisible.js"() {
      "use strict";

      E(), _i();
    }
  }),
  Ak0 = L({
    "loadingIndicators.css"() {}
  });
function Rk0() {
  const [t, e] = Yt(!1),
    n = fMn();
  return jn(() => {
    const i = n.window.document;
    e(i.hidden);
    const r = () => e(i.hidden);
    i.addEventListener("visibilitychange", r), Zn(() => i.removeEventListener("visibilitychange", r));
  }), t;
}
var DMn,
  oct,
  XEl,
  P_s = L({
    "loadingIndicators.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), Vo(), xk0(), Ak0(), DMn = Ct("<span>"), oct = t => {
        const [e, n] = Yt(1),
          i = fMn();
        return jn(() => {
          if (t.show === !1) return;
          n(1);
          const r = i.window.setInterval(() => {
            n(s => s === 3 ? 0 : s + 1);
          }, t.speed === "slow" ? 350 : 175);
          Zn(() => {
            i.window.clearInterval(r);
          });
        }), (() => {
          var r = DMn();
          return je(r, Ie(Bt, {
            get when() {
              return t.show !== !1;
            },
            get fallback() {
              return "\xA0";
            },
            get children() {
              return [Kr(() => ".".repeat(e())), Ie(Bt, {
                get when() {
                  return e() === 0;
                },
                children: "\xA0"
              })];
            }
          })), Wn(s => Ka(r, {
            "user-select": "text",
            ...t.style
          }, s)), r;
        })();
      }, XEl = t => {
        const e = () => t.speed === "slow" ? "slow" : "",
          [n, i] = Ik0({
            rootMargin: "0px"
          }),
          r = Rk0();
        return (() => {
          var s = DMn();
          return td(i, s), je(s, Ie(Bt, {
            get when() {
              return t.show !== !1;
            },
            get fallback() {
              return "\xA0";
            },
            get children() {
              return [(() => {
                var o = DMn();
                return Wn(() => Lr(o, `loading-dot ${e()}`)), o;
              })(), (() => {
                var o = DMn();
                return Wn(() => Lr(o, `loading-dot ${e()}`)), o;
              })(), (() => {
                var o = DMn();
                return Wn(() => Lr(o, `loading-dot ${e()}`)), o;
              })()];
            }
          })), Wn(o => {
            var a = `loading-indicator-v3 ${n() ? "" : "loading-offscreen"} ${r() ? "loading-doc-hidden" : ""}`,
              l = t.style;
            return a !== o.e && Lr(s, o.e = a), o.t = Ka(s, l, o.t), o;
          }, {
            e: void 0,
            t: void 0
          }), s;
        })();
      };
    }
  }),
  QEl = L({
    "simpleButton.css"() {}
  }),
  HMi,
  Xp,
  u5 = L({
    "simpleButton.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), QEl(), na(), rye(), m9e(), HMi = Ct("<div>"), Xp = t => {
        const {
            showHover: e,
            hideHover: n
          } = Nle({
            delay: 300,
            additionalClasses: ["chat-hover-tooltip"]
          }),
          i = () => t.size ?? "medium",
          r = s => Ie(Bt, {
            get when() {
              return t.codicon && (s === "left" ? !t.renderCodiconOnRight : t.renderCodiconOnRight);
            },
            get children() {
              return Kr(() => typeof t.codicon == "object")() ? (() => {
                var o = HMi();
                return Wn(a => {
                  var l = {
                      "font-size": "12px",
                      ...t.codiconStyle
                    },
                    c = ni.asClassName(t.codicon);
                  return a.e = Ka(o, l, a.e), c !== a.t && Lr(o, a.t = c), a;
                }, {
                  e: void 0,
                  t: void 0
                }), o;
              })() : (() => {
                var o = HMi();
                return je(o, () => t.codicon), Wn(a => Ka(o, {
                  "font-size": "12px",
                  ...t.codiconStyle
                }, a)), o;
              })();
            }
          });
        return (() => {
          var s = HMi();
          return td(o => t.setRef?.(o), s), s.addEventListener("blur", () => t.onBlur?.()), s.addEventListener("keydown", o => {
            (o.key === "Enter" || o.key === " ") && (o.preventDefault(), !t.disabled && t.onClick != null && t.onClick(o));
          }), s.addEventListener("mouseleave", () => {
            t.onMouseLeave?.(), n();
          }), s.addEventListener("mouseenter", o => {
            t.onMouseEnter?.(o), t.tooltip && e(o, t.tooltip);
          }), s.addEventListener("click", o => {
            !t.disabled && t.onClick != null && t.onClick(o);
          }), Sbe(s, p1({
            get id() {
              return t.id;
            },
            get class() {
              return [`cursor-button cursor-button-${t.type ?? "primary"}`, t.isNotClickable ? "cursor-button-not-clickable" : `cursor-button-${t.type ?? "primary"}-clickable`, t.type === "disabled" || t.disabled ? "disabled" : "", t.tabFocusable ? "tab-focusable" : "", i() === "small" ? "cursor-button-small" : "", t.class].filter(Boolean).join(" ");
            },
            get style() {
              return {
                "user-select": "none",
                "flex-shrink": 0,
                ...t.style
              };
            },
            get tabIndex() {
              return t.tabFocusable ? 0 : void 0;
            }
          }, () => t.extras), !1, !0), je(s, () => r("left"), null), je(s, () => t.title, null), je(s, () => t.children, null), je(s, Ie(Bt, {
            get when() {
              return t.keyboardShortcut;
            },
            get children() {
              var o = HMi();
              return o.style.setProperty("font-size", "10px"), je(o, () => t.keyboardShortcut), Wn(a => (a = t.keyboardShortcutOpacity ?? .6) != null ? o.style.setProperty("opacity", a) : o.style.removeProperty("opacity")), o;
            }
          }), null), je(s, () => r("right"), null), je(s, Ie(Bt, {
            get when() {
              return t.isLoading;
            },
            get children() {
              return Ie(xTe, {
                get onPrimaryButton() {
                  return (t.type ?? "primary") === "primary";
                },
                extras: {
                  style: {
                    "margin-left": "4px"
                  }
                },
                get small() {
                  return t.smallSpinner;
                }
              });
            }
          }), null), s;
        })();
      };
    }
  });
function Pk0(t, e) {
  return e ? [XQf, ...t] : t;
}
var XQf,
  Mk0 = L({
    "commandLinkMarkdownPlugin.js"() {
      "use strict";

      E(), XQf = {
        id: "cursor-markdown-command-links",
        sanitizeSchema: {
          protocols: {
            href: ["command"]
          }
        }
      };
    }
  });
function QQf(t = {}) {
  const e = Xal(t);
  return Pk0(e, t.commandLinks ?? !1);
}
var ZQf = L({
  "cursorMarkdownPlugins.js"() {
    "use strict";

    E(), lp(), Mk0();
  }
});
import { useCallback as Dk0, useMemo as Nk0 } from "./react-runtime/react/esm-index-production.js";
import { jsx as Lk0 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function PMe({
  rawText: t,
  finished: e,
  class: n,
  style: i,
  allowCommandLinks: r,
  codeBlockWordWrap: s,
  copyText: o,
  onFinish: a,
  services: l,
  shouldFade: c
}) {
  const u = Dk0((h, p) => {
      if (l) return l.openLink(h, {
        allowCommands: r ?? !1,
        openInBrowser: vr ? p.metaKey : p.ctrlKey
      }), !0;
    }, [r, l]),
    d = Nk0(() => QQf({
      citations: !0,
      commandLinks: r
    }), [r]);
  return Lk0(hT, {
    allowColorTokens: !0,
    allowMath: !0,
    allowMermaid: !0,
    className: n,
    codeBlockWordWrap: s,
    copyText: o,
    gfm: !0,
    isStreaming: !e,
    onFinish: a,
    onLinkClick: u,
    plugins: d,
    shouldFade: c,
    style: i,
    children: t
  });
}
var g9e = L({
  "SimpleMarkdown.react.js"() {
    "use strict";

    E(), Rt(), Ri(), ZQf();
  }
});
function Ok0(t, e) {
  let n = null;
  t != null && (n = t[1]);
  function i() {
    return e ?? (n != null ? n.getTheme() : null);
  }
  return {
    getTheme: i
  };
}
var M_s,
  RS,
  ix = L({
    "LexicalComposerContext.js"() {
      "use strict";

      E(), _i(), M_s = L3(null), RS = () => {
        const t = DT(M_s);
        if (!t) throw Error("useLexicalComposerContext: cannot find a LexicalComposerContext");
        return t;
      };
    }
  });
function ZEl(t) {
  const {
    editable: e,
    theme: n,
    namespace: i,
    nodes: r,
    onError: s,
    editorState: o
  } = t.initialConfig;
  if (DT(M_s) != null) return Kr(() => t.children);
  const l = Ok0(null, n),
    c = XJp({
      editable: e,
      namespace: i,
      nodes: r,
      theme: n
    });
  if (Fk0(c, o), t.reducerRegistration) {
    const d = as().lexicalReducerService.registerEditor({
      editor: c,
      id: t.reducerRegistration.id,
      type: t.reducerRegistration.type
    });
    d === !1 && console.error(`Failed to register editor, id: ${t.reducerRegistration.id}, type: ${t.reducerRegistration.type}`), Zn(() => {
      d && d();
    });
  }
  return tu(() => {
    const u = t.initialConfig.editable;
    c.setEditable(u !== void 0 ? u : !0);
  }), Ie(M_s.Provider, {
    value: [c, l],
    get children() {
      return t.children;
    }
  });
}
function Fk0(t, e) {
  if (e !== null) {
    if (e === void 0) t.update(() => {
      const n = fg();
      if (n.isEmpty()) {
        const i = TM();
        n.append(i);
        const r = typeof window < "u" ? document.activeElement : null;
        (ku() !== null || r !== null && r === t.getRootElement()) && i.select();
      }
    }, WMi);else if (e !== null) switch (typeof e) {
      case "string":
        {
          const n = t.parseEditorState(e);
          t.setEditorState(n, WMi);
          break;
        }
      case "object":
        {
          t.setEditorState(e, WMi);
          break;
        }
      case "function":
        {
          t.update(() => {
            fg().isEmpty() && e(t);
          }, WMi);
          break;
        }
    }
  }
}
var WMi,
  D_s = L({
    "LexicalComposer.js"() {
      "use strict";

      E(), ut(), ut(), ix(), UA(), _i(), Vo(), WMi = {
        tag: "history-merge"
      };
    }
  });
function JEl(t) {
  t = p1({
    role: "textbox",
    spellCheck: !0
  }, t);
  const [e] = RS(),
    [n, i] = Yt(!1);
  let r;
  tu(() => {
    e.setRootElement(r);
  }), tu(() => {
    if (!t.turnOffCmdZ) return;
    const l = c => {
      if (!e.isEditable()) return;
      const u = Reflect.get(c, "detail");
      if (typeof u != "object" || u === null) return;
      const d = Reflect.get(u, "command");
      d !== "undo" && d !== "redo" || (c.preventDefault(), e.dispatchCommand(d === "undo" ? ICt : xCt, void 0));
    };
    r.addEventListener("cursor-editor-history-command", l), Zn(() => r.removeEventListener("cursor-editor-history-command", l));
  }), tu(() => {
    i(e.isEditable()), Zn(e.registerEditableListener(l => {
      i(l);
    }));
  });
  function s(l, c) {
    return n() ? l : c;
  }
  const o = as(),
    a = () => {
      o.commandService.executeCommand(S4o).catch(() => {});
    };
  return (() => {
    var l = JQf();
    l.addEventListener("keydown", u => {
      if (t.readonlyButSelectable) {
        const d = u.metaKey || u.ctrlKey,
          h = d && (u.key === "a" || u.key === "A"),
          p = d && (u.key === "c" || u.key === "C"),
          f = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(u.key),
          g = u.key === "Backspace" || u.key === "Delete";
        !h && !p && !f && (u.preventDefault(), u.stopPropagation(), g && u.stopImmediatePropagation());
      }
      if (t.turnOffCmdZ && n()) {
        const d = u.key.toLowerCase(),
          h = u.metaKey || u.ctrlKey,
          p = h && d === "z" && !u.shiftKey,
          f = h && (d === "z" && u.shiftKey || !vr && u.ctrlKey && d === "y" && !u.shiftKey);
        (p || f) && (u.preventDefault(), u.stopPropagation(), u.stopImmediatePropagation(), e.dispatchCommand(p ? ICt : xCt, void 0));
      }
    }), l.addEventListener("input", u => {
      t.readonlyButSelectable && (u.preventDefault(), u.stopPropagation());
    }), l.addEventListener("focus", a), xM(l, "dragleave", t.onDragLeave), xM(l, "drop", t.onDrop), xM(l, "dragover", t.onDragOver);
    var c = r;
    return typeof c == "function" ? td(c, l) : r = l, Wn(u => {
      var d = s(t.ariaActiveDescendant),
        h = s(t.ariaAutoComplete, "none"),
        p = s(t.ariaControls),
        f = t.ariaDescribedBy,
        g = s(t.role === "combobox" ? !!t.ariaExpanded : void 0),
        _ = t.ariaLabel,
        b = t.ariaLabelledBy,
        y = t.ariaMultiline,
        S = s(t.ariaOwns),
        k = t.ariaRequired,
        w = t.autoCapitalize,
        T = t.class,
        I = n(),
        A = t.turnOffCmdZ && n() ? "true" : void 0,
        P = t.testid,
        M = t.id,
        N = s(t.role),
        O = t.spellCheck,
        U = t.style,
        j = t.tabIndex;
      return d !== u.e && So(l, "aria-activedescendant", u.e = d), h !== u.t && So(l, "aria-autocomplete", u.t = h), p !== u.a && So(l, "aria-controls", u.a = p), f !== u.o && So(l, "aria-describedby", u.o = f), g !== u.i && So(l, "aria-expanded", u.i = g), _ !== u.n && So(l, "aria-label", u.n = _), b !== u.s && So(l, "aria-labelledby", u.s = b), y !== u.h && So(l, "aria-multiline", u.h = y), S !== u.r && So(l, "aria-owns", u.r = S), k !== u.d && So(l, "aria-required", u.d = k), w !== u.l && So(l, "autocapitalize", u.l = w), T !== u.u && Lr(l, u.u = T), I !== u.c && So(l, "contenteditable", u.c = I), A !== u.w && So(l, "data-editor-owns-history", u.w = A), P !== u.m && So(l, "data-testid", u.m = P), M !== u.f && So(l, "id", u.f = M), N !== u.y && So(l, "role", u.y = N), O !== u.g && So(l, "spellcheck", u.g = O), u.p = Ka(l, U, u.p), j !== u.b && So(l, "tabindex", u.b = j), u;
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
    }), l;
  })();
}
var JQf,
  eIl = L({
    "LexicalContentEditable.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), ix(), Vo(), ba(), Ri(), UA(), JQf = Ct("<div>");
    }
  });
function eZf(t, e, n) {
  let i = n;
  for (let r = i; r <= e.length; r++) t.substr(-r) === e.substr(0, r) && (i = r);
  return i;
}