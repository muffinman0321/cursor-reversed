var IPb = () => fPb(),
  ENp = e => (() => {
    var t = vPb(),
      n = t.firstChild;
    return Fe(n, () => e.message), t;
  })(),
  xPb = e => {
    const t = He(() => typeof e.checkboxChecked == "boolean" ? e.checkboxChecked : e.showType === "check"),
      n = He(() => ({
        color: "var(--cursor-text-primary)"
      })),
      i = He(() => e.icon || e.secondaryIcon ? "pl-[18px]" : "pb-[2px]"),
      r = He(() => `shrink-0 text-menu-foreground !flex items-center justify-start !text-[14px] lh-[16px] ${e.titleInnerClass}`),
      s = He(() => `shrink-0 text-menu-foreground !flex items-center justify-start !text-[14px] lh-[16px] ${e.titleInnerClass} !mr-0`),
      o = He(() => e.showTypeVerticallyCentered === !0);
    return (() => {
      var a = yPb(),
        c = a.firstChild,
        l = c.firstChild,
        u = l.firstChild,
        h = u.firstChild,
        p = l.nextSibling;
      return Fe(u, _e(Dt, {
        get when() {
          return e.showCheckboxBefore;
        },
        get children() {
          return _e(gPb, {
            get checked() {
              return t();
            },
            onClick: g => {
              g.stopPropagation(), e.isDisabled || e.onClick?.(g);
            },
            get disabled() {
              return e.isDisabled;
            }
          });
        }
      }), h), Fe(u, _e(Dt, {
        get when() {
          return e.secondaryIcon;
        },
        children: g => _e(Dt, {
          get when() {
            return PKo(g());
          },
          get fallback() {
            return (() => {
              var f = nSe();
              return Fe(f, g), Dn(v => {
                var b = `${r()} ${e.secondaryIconClass}`,
                  y = n();
                return b !== v.e && Ki(f, v.e = b), v.t = Oa(f, y, v.t), v;
              }, {
                e: void 0,
                t: void 0
              }), f;
            })();
          },
          get children() {
            var f = nSe();
            return Dn(v => {
              var b = `${s()} ${Ft.asClassName(g())} ${e.secondaryIconClass}`,
                y = n();
              return b !== v.e && Ki(f, v.e = b), v.t = Oa(f, y, v.t), v;
            }, {
              e: void 0,
              t: void 0
            }), f;
          }
        })
      }), h), Fe(u, _e(Dt, {
        get when() {
          return e.icon;
        },
        children: g => _e(Dt, {
          get when() {
            return PKo(g());
          },
          get fallback() {
            return (() => {
              var f = nSe();
              return Fe(f, g), Dn(v => {
                var b = `${r()} ${e.iconClass}`,
                  y = n();
                return b !== v.e && Ki(f, v.e = b), v.t = Oa(f, y, v.t), v;
              }, {
                e: void 0,
                t: void 0
              }), f;
            })();
          },
          get children() {
            var f = nSe();
            return Dn(v => {
              var b = `${s()} ${Ft.asClassName(g())} ${e.iconClass}`,
                y = n();
              return b !== v.e && Ki(f, v.e = b), v.t = Oa(f, y, v.t), v;
            }, {
              e: void 0,
              t: void 0
            }), f;
          }
        })
      }), h), Fe(h, _e(Dt, {
        get when() {
          return e.customTitle;
        },
        get fallback() {
          return _e(Dt, {
            get when() {
              return e.title;
            },
            get fallback() {
              return (() => {
                var g = SPb();
                return Fe(g, () => e.placeholderText), Dn(f => Oa(g, {
                  color: "var(--cursor-text-tertiary)",
                  "font-size": "12px",
                  "line-height": "16px",
                  "white-space": "nowrap",
                  "text-overflow": "ellipsis",
                  overflow: "hidden",
                  display: "block",
                  width: "100%",
                  ...(e.preventSubTitleShrink ? {
                    "text-overflow": "ellipsis",
                    overflow: "hidden"
                  } : {})
                }, f)), g;
              })();
            },
            get children() {
              var g = BHn();
              return Fe(g, _e(wNp, {
                get text() {
                  return e.title;
                },
                get highlights() {
                  return e.labelMatch;
                },
                get class() {
                  return e.titleInnerClass;
                },
                get style() {
                  return {
                    color: e.textColor || "var(--cursor-text-primary)",
                    "font-size": "12px",
                    "line-height": "17px",
                    "white-space": "nowrap",
                    "text-overflow": "ellipsis",
                    overflow: "hidden",
                    display: "block",
                    width: "100%"
                  };
                }
              })), Dn(f => {
                var v = `max-w-full ${e.preventSubTitleShrink ? "flex-shrink min-w-0" : ""} ${e.customSubTitle ? "flex-shrink min-w-0" : ""} ${e.titleClass}`,
                  b = {
                    color: e.textColor || "var(--cursor-text-primary)",
                    ...(e.customSubTitle ? {
                      "flex-shrink": 1,
                      "min-width": 0
                    } : {})
                  };
                return v !== f.e && Ki(g, f.e = v), f.t = Oa(g, b, f.t), f;
              }, {
                e: void 0,
                t: void 0
              }), g;
            }
          });
        },
        get children() {
          return e.customTitle;
        }
      }), null), Fe(h, _e(Dt, {
        get when() {
          return e.customSubTitle;
        },
        get children() {
          var g = BHn();
          return g.style.setProperty("flex-shrink", "0"), Fe(g, () => e.customSubTitle), g;
        }
      }), null), Fe(h, _e(Dt, {
        get when() {
          return !e.customSubTitle && e.subTitle;
        },
        get children() {
          var g = nSe();
          return Fe(g, _e(wNp, {
            get text() {
              return e.subTitle ?? "";
            },
            get highlights() {
              return e.subTitleMatch;
            },
            style: {
              "font-size": "11px",
              "line-height": "16px",
              direction: "ltr",
              "unicode-bidi": "embed"
            },
            get class() {
              return `${e.subTitleInnerClass}`;
            }
          })), Dn(f => {
            var v = {
                direction: "rtl",
                "text-overflow": "ellipsis",
                overflow: "hidden",
                "white-space": "nowrap",
                color: "var(--cursor-text-secondary)",
                "flex-shrink": e.preventSubTitleShrink ? 0 : 1,
                opacity: e.isSelected ? .6 : .4,
                ...(e.showType === "check" ? {
                  "padding-right": "4px"
                } : {})
              },
              b = `truncate ${e.subTitleClass}`;
            return f.e = Oa(g, v, f.e), b !== f.t && Ki(g, f.t = b), f;
          }, {
            e: void 0,
            t: void 0
          }), g;
        }
      }), null), Fe(l, _e(Dt, {
        get when() {
          return e.description;
        },
        get children() {
          var g = BHn();
          return g.style.setProperty("color", "var(--cursor-text-primary)"), Fe(g, () => e.description), Dn(() => Ki(g, `text-menu-foreground leading-[14px] whitespace-normal ${typeof e.description == "string" ? "opacity-60" : ""} ${i()}`)), g;
        }
      }), null), Fe(p, _e(Dt, {
        get when() {
          return e.titleRightIcon;
        },
        children: g => _e(Dt, {
          get when() {
            return PKo(g());
          },
          get fallback() {
            return (() => {
              var f = nSe();
              return f.addEventListener("click", v => {
                v.stopPropagation(), e.isDisabled || (e.onTitleRightIconClick ? e.onTitleRightIconClick(v) : e.onClick?.(v));
              }), Fe(f, g), Dn(v => {
                var b = `shrink-0 ml-1 cursor-pointer ${e.titleRightIconClass}`,
                  y = n();
                return b !== v.e && Ki(f, v.e = b), v.t = Oa(f, y, v.t), v;
              }, {
                e: void 0,
                t: void 0
              }), f;
            })();
          },
          get children() {
            var f = nSe();
            return f.addEventListener("click", v => {
              v.stopPropagation(), e.isDisabled || (e.onTitleRightIconClick ? e.onTitleRightIconClick(v) : e.onClick?.(v));
            }), Dn(v => {
              var b = `self-center shrink-0 w-[12px] text-menu-foreground !flex items-center justify-center !text-[12px] ml-1 cursor-pointer ${Ft.asClassName(g())} ${e.titleRightIconClass}`,
                y = {
                  ...n(),
                  opacity: .6
                };
              return b !== v.e && Ki(f, v.e = b), v.t = Oa(f, y, v.t), v;
            }, {
              e: void 0,
              t: void 0
            }), f;
          }
        })
      }), null), Fe(p, _e(Dt, {
        get when() {
          return e.showType === "chevronRight";
        },
        get children() {
          var g = nSe();
          return Dn(f => {
            var v = `text-dropdown-foreground !mr-0 !text-[8px] shrink-0 ${Ft.asClassName(Oe.chevronRight)} ${e.showTypeIconClass} ${o() ? "self-center" : ""}`,
              b = {
                ...n(),
                opacity: .3
              };
            return v !== f.e && Ki(g, f.e = v), f.t = Oa(g, b, f.t), f;
          }, {
            e: void 0,
            t: void 0
          }), g;
        }
      }), null), Fe(p, _e(Dt, {
        get when() {
          return e.rightMostJSX;
        },
        get children() {
          var g = _Pb();
          return g.addEventListener("click", f => {
            e.onRightMostJSXClick && (f.stopPropagation(), e.onRightMostJSXClick(f));
          }), Fe(g, () => e.rightMostJSX), Dn(() => g.classList.toggle("cursor-pointer", !!e.onRightMostJSXClick)), g;
        }
      }), null), Fe(p, _e(Dt, {
        get when() {
          return (e.onEdit || e.onDelete) && e.isSelected;
        },
        get children() {
          var g = bPb();
          return Fe(g, _e(Dt, {
            get when() {
              return e.onEdit;
            },
            get children() {
              var f = nSe();
              return f.addEventListener("mousedown", v => {
                v.stopImmediatePropagation(), e.customTitle || e.onEdit?.();
              }), Dn(v => {
                var b = `text-dropdown-foreground !mr-0 !text-[12px] shrink-0 clickable flex items-center justify-center ${Ft.asClassName(e.customTitle ? Oe.check : Oe.edit)}`,
                  y = {
                    ...n(),
                    padding: "2px"
                  };
                return b !== v.e && Ki(f, v.e = b), v.t = Oa(f, y, v.t), v;
              }, {
                e: void 0,
                t: void 0
              }), f;
            }
          }), null), Fe(g, _e(Dt, {
            get when() {
              return e.onDelete;
            },
            get children() {
              var f = nSe();
              return f.addEventListener("mousedown", v => {
                v.stopImmediatePropagation(), e.onDelete?.();
              }), Dn(v => {
                var b = `!mr-0 !text-[12px] shrink-0 clickable flex items-center justify-center ${Ft.asClassName(e.itemCount && e.itemCount > 1 ? Oe.trash : Oe.sync)}`,
                  y = {
                    ...n(),
                    padding: "2px"
                  };
                return b !== v.e && Ki(f, v.e = b), v.t = Oa(f, y, v.t), v;
              }, {
                e: void 0,
                t: void 0
              }), f;
            }
          }), null), g;
        }
      }), null), Fe(p, _e(Dt, {
        get when() {
          return Wr(() => e.showType === "check" && !e.showCheckboxBefore)() && t();
        },
        get children() {
          var g = nSe();
          return Dn(f => {
            var v = `text-dropdown-foreground !mr-0 !text-[10px] shrink-0 ${Ft.asClassName(Oe.check)} ${e.showTypeIconClass} ${o() ? "self-center" : ""}`,
              b = {
                ...n()
              };
            return v !== f.e && Ki(g, f.e = v), f.t = Oa(g, b, f.t), f;
          }, {
            e: void 0,
            t: void 0
          }), g;
        }
      }), null), Dn(g => {
        var f = `composer-unified-context-menu-item rounded flex flex-col px-1.5 py-[2px] min-w-0 group ${e.isDisabled ? "opacity-30" : ""} ${e.isDisabled ? "" : "cursor-pointer"} ${e.class}`,
          v = {
            "background-color": e.isSelected && !e.isDisabled && !e.doNotShowSelected ? "var(--vscode-list-hoverBackground)" : void 0,
            "--composer-unified-context-menu-stateful-color": n().color,
            "--composer-unified-context-menu-stateful-opacity": e.isSelected && !e.isDisabled && !e.doNotShowSelected ? 1 : 0,
            ...n()
          },
          b = e.isSelected ? "true" : void 0,
          y = e.tooltip,
          w = `flex items-center gap-1.5 min-w-0 h-[16px] w-full ${e.titleIconContainerClass}`,
          E = `flex w-full items-center min-w-0 gap-1.5 h-[17px] ${e.customTitle ? "flex-1" : ""}`,
          x = {
            ...(e.customSubTitle ? {
              overflow: "hidden"
            } : {})
          },
          A = `flex gap-1.5 hide-if-empty ${e.titleRightIconContainerClass} ${o() ? "items-center self-center" : "items-center h-[16px]"}`;
        return f !== g.e && Ki(a, g.e = f), g.t = Oa(a, v, g.t), b !== g.a && Bs(a, "data-is-selected", g.a = b), y !== g.o && Bs(a, "title", g.o = y), w !== g.i && Ki(u, g.i = w), E !== g.n && Ki(h, g.n = E), g.s = Oa(h, x, g.s), A !== g.h && Ki(p, g.h = A), g;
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
  },
  APb = e => (() => {
    var t = wPb(),
      n = t.firstChild;
    return Fe(t, _e(Dt, {
      get when() {
        return e.title;
      },
      get children() {
        var i = kPb();
        return Fe(i, () => e.title), i;
      }
    }), n), Fe(t, _e(Dt, {
      get when() {
        return e.message;
      },
      get children() {
        return _e(ENp, {
          get message() {
            return e.message;
          }
        });
      }
    }), n), Fe(n, () => e.children), t;
  })();
function INp(e) {
  const t = xr(),
    [n, i] = $t(""),
    [r, s] = $t(""),
    [o, a] = $t(0),
    [c, l] = $t(!1);
  let u = !1;
  const [h, p] = $t("");
  let g;
  const f = 1e3;
  let v;
  const [b, y] = $t(!1),
    w = 400,
    E = () => {
      v !== void 0 && (t.window.clearTimeout(v), v = void 0);
    },
    x = (Z, X) => {
      if (E(), Z.isDisabled) {
        B() !== "" && G("", !1, !0);
        const Q = () => {
          X && (Z.onFocus?.({
            currentTarget: X
          }), y(!0));
        };
        b() ? Q() : v = t.window.setTimeout(Q, w);
        return;
      }
      c() && B() !== Z.id && G(Z.id, !1, !0);
      const K = () => {
        X && (Z.onFocus?.({
          currentTarget: X
        }), y(!0));
      };
      b() ? K() : v = t.window.setTimeout(K, w);
    };
  let A, M, D;
  const L = o8n(),
    O = He(() => e.searchTerm !== void 0 ? e.searchTerm : n()),
    F = () => {
      g !== void 0 && (t.window.clearTimeout(g), g = void 0);
    };
  Rn(() => {
    E(), F(), L.dispose();
  });
  const H = () => {
      const Z = e.sections,
        X = [];
      for (let K = 0; K < Z.length; K++) {
        const Q = Z[K];
        if (Q.type === "items") for (let te = 0; te < Q.items.length; te++) {
          const ee = Q.items[te];
          X.push({
            item: ee,
            sectionIndex: K,
            itemIndex: te,
            id: ee.id
          });
        }
      }
      return X;
    },
    B = He(() => {
      if (e.selectedId || e.onSelectedIdChange) return e.selectedId || "";
      const Z = H();
      return e.selectedIndex !== void 0 && Z.length > 0 ? Z[e.selectedIndex]?.id || "" : r();
    }),
    G = (Z, X = !1, K = !1) => {
      u = K;
      let Q = !1;
      if (e.onSelectedIdChange) Q = !0, e.onSelectedIdChange(Z);else if (e.selectedIndex !== void 0 && e.onSelectionChange) {
        const ee = H().findIndex(ne => ne.id === Z);
        ee !== -1 && (Q = !0, e.onSelectionChange(ee));
      } else Q = !0, s(Z);
      Q && !X && !K && setTimeout(() => {
        a(Date.now());
      });
    },
    j = () => H().find(K => K.item.showType === "check" && !K.item.isDisabled)?.id ?? "",
    q = () => {
      if (e.initialFocusSectionIndex === 1) {
        const Z = e.sections.filter(X => X.type === "items");
        if (Z.length > 0) {
          const X = Z[0];
          for (let K = 0; K < X.items.length; K++) {
            const Q = X.items[K];
            if (!Q.isDisabled) return Q.id;
          }
        }
      }
      if (e.initialFocusSectionIndex !== 1) {
        const Z = j();
        if (Z) return Z;
      }
      return z();
    },
    z = Z => {
      const X = !!Z?.ignoreInitialFocusSection;
      if (!X && e.initialFocusSectionIndex === "none") return "";
      const Q = H().find(oe => !oe.item.isDisabled)?.id ?? "";
      if (X) return Q;
      const te = e.sections.filter(oe => oe.type === "items"),
        ee = e.initialFocusSectionIndex,
        ne = typeof ee == "number" ? ee : 0;
      if (ne >= 0 && ne < te.length) {
        const oe = te[ne].items;
        for (let ce = 0; ce < oe.length; ce++) {
          const le = oe[ce];
          if (!le.isDisabled) return le.id;
        }
      }
      return Q;
    };
  sn(xv(() => O(), () => {
    O().trim() !== "" && G(z({
      ignoreInitialFocusSection: !0
    }));
  })), sn(xv(() => [e.sections, e.initialFocusSectionIndex], () => {
    if (e.initialFocusSectionIndex === "none" || O().trim() !== "") return;
    const Z = H(),
      X = B();
    if (!(X ? Z.some(Q => Q.id === X && !Q.item.isDisabled) : !1)) {
      const Q = q();
      Q && G(Q, !1);
    }
  })), TNp(L, () => D, () => {
    const Z = B();
    return Z ? LKo(Z) : "";
  }, () => [O(), o()], e.scrollPaddingOptions), sn(xv(() => e.selectedIndex, () => {
    e.autoScrollOnExternalSelectionChange && !u && a(Date.now()), u = !1;
  }, {
    defer: !0
  }));
  const Y = () => {
    c() || l(!0);
  };
  return sn(() => {
    const Z = X => {
      if (!M) return;
      const K = t.window.getComputedStyle(M);
      if (K.visibility === "hidden" || K.display === "none" || !e.allowExternalFocus && !M.contains(t.window.document.activeElement) || e.onKeyDown && (e.onKeyDown(X), X.defaultPrevented)) return;
      const Q = H(),
        te = Q.findIndex(ce => ce.id === B()),
        ee = Q[te]?.item;
      if (te >= 0 && te < Q.length && !ee.isDisabled && ee.onKeyDown && (ee.onKeyDown(X), X.defaultPrevented)) return;
      const ne = X.ctrlKey && (X.key === "n" || X.key === "j"),
        oe = X.ctrlKey && (X.key === "p" || X.key === "k");
      if (X.key === "ArrowDown" || X.key === "ArrowUp" || ne || oe) {
        if (X.preventDefault(), te === -1) {
          const pe = Q.findIndex(fe => !fe.item.isDisabled);
          if (pe !== -1) {
            const fe = Q[pe].id;
            G(fe);
          }
          return;
        }
        const ce = (pe, fe) => {
            let me = pe;
            for (;;) {
              if (me = (me + fe + Q.length) % Q.length, me === pe) return te;
              if (!Q[me].item.isDisabled) return me;
            }
          },
          le = X.key === "ArrowDown" || ne,
          ue = ce(te, le ? 1 : -1),
          de = Q[ue].id;
        G(de);
      } else if (X.key === "Enter") {
        const ce = Q[te]?.item;
        te >= 0 && te < Q.length && !ce.isDisabled && (ce.onClick?.(), ce.closeMenuOnClick && e.onClose(!1), O() !== "" && (e.searchTerm === void 0 ? i("") : e.onSearchTermChange && e.onSearchTermChange(""), setTimeout(() => {
          G(ce.id);
        })));
      } else if (X.key === "Escape") !!M?.closest('.toolcall-human-review-menu[data-blocking-run-command="true"]') || (X.preventDefault(), X.stopPropagation(), e.onClose(!1));else if (e.enablePrefixMatching && O() === "" && X.key.length === 1 && !X.ctrlKey && !X.metaKey && !X.altKey) {
        X.preventDefault();
        const ce = (h() + X.key).toLowerCase();
        p(ce), F(), g = t.window.setTimeout(() => {
          p("");
        }, f);
        const le = Q.findIndex(ue => ue.item.isDisabled ? !1 : ue.item.title.toLowerCase().startsWith(ce));
        if (le !== -1) {
          const ue = Q[le].id;
          G(ue);
        }
      }
    };
    t.window.addEventListener("keydown", Z), Rn(() => {
      t.window.removeEventListener("keydown", Z);
    });
  }), (() => {
    var Z = TPb();
    return Z.addEventListener("mousemove", Y), ou(X => {
      if (M = X, e.setInternalMenuDomRef?.(X), !e.shouldShowInput && !e.allowExternalFocus) {
        const K = async (Q = 0) => {
          await new Promise(te => setTimeout(te, 0)), X?.focus(), X !== t.window.document.activeElement && Q < 10 && K(Q + 1);
        };
        K();
      }
    }, Z), Fe(Z, _e(Dt, {
      get when() {
        return e.shouldShowInput;
      },
      get children() {
        var X = CPb(),
          K = X.firstChild;
        return X.style.setProperty("display", "flex"), X.style.setProperty("gap", "4px"), X.style.setProperty("align-items", "center"), X.style.setProperty("padding", "0px 6px"), X.style.setProperty("border", "none"), X.style.setProperty("box-sizing", "border-box"), X.style.setProperty("outline", "none"), X.style.setProperty("margin", "2px"), Fe(X, _e(Dt, {
          get when() {
            return e.isSubMenu;
          },
          get children() {
            var Q = nSe();
            return Q.addEventListener("click", () => {
              e.backToParentMenu?.(), A?.focus();
            }), Q.style.setProperty("opacity", "0.3"), Dn(() => Ki(Q, `text-dropdown-foreground !mr-0 !text-[12px] shrink-0 ${Ft.asClassName(Oe.arrowLeftTwo)} ${e.backToParentMenu ? "cursor-pointer" : ""}`)), Q;
          }
        }), K), K.addEventListener("input", Q => {
          const te = Q.target.value;
          e.searchTerm === void 0 ? i(te) : e.onSearchTermChange && e.onSearchTermChange(te);
        }), ou(Q => {
          A = Q, e.setInputDomRef?.(Q);
          const te = async (ee = 0) => {
            await new Promise(ne => setTimeout(ne, 0)), A?.focus(), A !== window.document.activeElement && ee < 10 && te(ee + 1);
          };
          te();
        }, K), Dn(Q => {
          var te = `text-[12px] leading-[15px] rounded bg-[transparent] text-input-foreground py-[3px] px-0 flex-1 min-w-0 !border-none !outline-hidden box-border placeholder:opacity-50 ${e.inputClass}`,
            ee = e.inputPlaceholder ?? "Add files, folders, docs...";
          return te !== Q.e && Ki(K, Q.e = te), ee !== Q.t && Bs(K, "placeholder", Q.t = ee), Q;
        }, {
          e: void 0,
          t: void 0
        }), Dn(() => K.value = O()), X;
      }
    }), null), Fe(Z, _e(sot, {
      get maxHeight() {
        return e.maxHeight;
      },
      scrollingDirection: "vertical",
      nonReactiveElementOptions: {
        verticalScrollbarSize: 10,
        alwaysConsumeMouseWheel: !0
      },
      scrollable: L,
      useResizeObserver: !0,
      get onScroll() {
        return e.onScroll;
      },
      get disableScroll() {
        return e.disableScroll;
      },
      setScrollContainerRef: X => {
        D = X;
      },
      children: X => (() => {
        var K = EPb();
        return K.addEventListener("mouseleave", Q => {
          const te = Q.relatedTarget;
          if (te && te.closest(".workbench-hover-container")) return;
          E(), y(!1);
          const ee = B();
          if (ee) {
            const oe = (() => {
              const ce = [];
              for (const le of e.sections) if (le.type === "items") for (const ue of le.items) ce.push({
                item: ue,
                id: ue.id
              });
              return ce;
            })().find(ce => ce.id === ee);
            if (oe) {
              const ce = M?.querySelector(`#${LKo(ee)}`);
              oe.item.onBlur?.({
                currentTarget: ce ?? null
              });
            }
          }
        }), ou(Q => {
          X(Q);
        }, K), Fe(K, _e(FBt, {
          get each() {
            return e.sections;
          },
          children: Q => _e(XT, {
            get children() {
              return [_e(Gd, {
                get when() {
                  return Q().type === "divider";
                },
                get children() {
                  return _e(IPb, {});
                }
              }), _e(Gd, {
                get when() {
                  return Q().type === "message";
                },
                get children() {
                  return _e(ENp, {
                    get message() {
                      return Q().message;
                    }
                  });
                }
              }), _e(Gd, {
                get when() {
                  return Q().type === "custom";
                },
                get children() {
                  var te = BHn();
                  return Fe(te, () => Q().content), Dn(ee => (ee = Q()?.title === "tree" ? `${e.maxHeight}px` : "auto") != null ? te.style.setProperty("height", ee) : te.style.removeProperty("height")), te;
                }
              }), _e(Gd, {
                get when() {
                  return Q().type === "items";
                },
                get children() {
                  return _e(APb, {
                    get title() {
                      return Q().title;
                    },
                    get message() {
                      return Q().message;
                    },
                    get children() {
                      return _e(Nm, {
                        get each() {
                          return Q().items;
                        },
                        children: te => {
                          const [ee, ne] = $t(null);
                          return (() => {
                            var oe = BHn();
                            return oe.addEventListener("click", ce => {
                              te.isDisabled || (te.skipSelectionUpdate || G(te.id), te.onClick?.(ce), te.closeMenuOnClick && e.onClose(!1));
                            }), oe.addEventListener("mouseup", ce => {
                              te.onMouseUp && te.onMouseUp(ce);
                            }), oe.addEventListener("mousedown", ce => {
                              e.onMouseDown && e.onMouseDown(ce);
                            }), oe.addEventListener("mouseleave", ce => {
                              const le = ce.relatedTarget;
                              if (!(le && le.closest(".workbench-hover-container")) && (E(), "onMouseLeave" in te && te.onMouseLeave && te.onMouseLeave(), B() === te.id)) {
                                const ue = ee();
                                ue && te.onBlur?.({
                                  currentTarget: ue
                                });
                              }
                            }), oe.addEventListener("mouseenter", ce => {
                              if (!c()) return;
                              const le = ee();
                              "onMouseEnter" in te && te.onMouseEnter && te.onMouseEnter(ce), x(te, le);
                            }), ou(ne, oe), Fe(oe, _e(xPb, Fk({
                              get isSelected() {
                                return B() === te.id;
                              }
                            }, te))), Dn(() => Bs(oe, "id", LKo(te.id))), oe;
                          })();
                        }
                      });
                    }
                  });
                }
              })];
            }
          })
        })), K;
      })()
    }), null), Dn(X => {
      var K = {
          "box-sizing": "border-box",
          "border-radius": "6px",
          "background-color": "var(--vscode-dropdown-background)",
          border: "1px solid var(--vscode-commandCenter-inactiveBorder, var(--vscode-widget-border))",
          "align-items": "stretch",
          "font-size": "12px",
          display: "flex",
          "flex-direction": "column",
          gap: "2px",
          padding: "0px",
          contain: "paint",
          outline: "none",
          "pointer-events": "auto",
          ...e.internalContainerStyle
        },
        Q = e["data-testid"];
      return X.e = Oa(Z, K, X.e), Q !== X.t && Bs(Z, "data-testid", X.t = Q), X;
    }, {
      e: void 0,
      t: void 0
    }), Z;
  })();
}
function iSe(e) {
  const {
    "data-testid": t,
    class: n,
    ...i
  } = e;
  return _e(hPb, Fk(i, {
    get position() {
      return e.position;
    },
    get close() {
      return e.onClose;
    },
    get width() {
      return e.width ?? 240;
    },
    get style() {
      return {
        "border-radius": "6px",
        ...(typeof e.style == "object" ? e.style : {})
      };
    },
    class: `typeahead-popover mentions-menu${n ? ` ${n}` : ""}`,
    get nonBlockingRoot() {
      return e.nonBlockingRoot;
    },
    get strictNonBlockingRoot() {
      return e.strictNonBlockingRoot;
    },
    get allowedOutsideClickElements() {
      return e.allowedOutsideClickElements;
    },
    get shouldMountInPortal() {
      return e.shouldMountInPortal ?? !0;
    },
    get children() {
      return _e(INp, e);
    }
  }));
}
Jw(), b_(), Sae();
var NKo = To("");
function RPb(e) {
  const [t, n, i] = yae(),
    r = Ug();
  r.set(NKo, "");
  const s = $a(r, NKo),
    o = f => r.set(NKo, f),
    a = () => {
      i(), e.onClose?.();
    },
    c = He(() => {
      const f = s().toLowerCase();
      return f ? e.items.filter(v => v.label.toLowerCase().includes(f) || v.description && v.description.toLowerCase().includes(f)) : e.items;
    }),
    l = He(() => c().map(f => ({
      id: f.id,
      title: f.label,
      subTitle: f.description,
      onClick: () => {
        e.onSelect(f.id), a();
      },
      showType: f.id === e.value ? "check" : void 0
    }))),
    u = He(() => {
      const f = l(),
        v = [];
      let b = [];
      return f.forEach((y, w) => {
        const E = c()[w];
        E && E?.hasDivider && b.length > 0 && (v.push({
          type: "items",
          items: b
        }), v.push({
          type: "divider"
        }), b = []), b.push(y);
      }), b.length > 0 && v.push({
        type: "items",
        items: b
      }), v;
    }),
    h = He(() => {
      if (e.value) {
        const f = e.items.find(v => v.id === e.value);
        return f ? f.label : e.origLabel;
      }
      return e.origLabel;
    });
  let p, g;
  return il(() => {
    e.setTriggerFn?.(() => {
      g && g.click();
    });
  }), [_e(Od, {
    variant: "text",
    get class() {
      return `${e.buttonClass || ""}`;
    },
    get textStyle() {
      return e.buttonStyle;
    },
    style: {
      gap: "2px"
    },
    onClick: f => {
      if (t() && e.useNonBlockingRoot) {
        a();
        return;
      }
      const v = f.currentTarget.getBoundingClientRect(),
        b = e.anchor || "top";
      b === "top-right" ? n({
        x: v.right,
        y: v.bottom + 3
      }) : b === "top" ? n({
        x: v.left + v.width / 2,
        y: v.bottom + 3
      }) : b === "top-left" && n({
        x: v.left,
        y: v.bottom + 3
      }), setTimeout(() => {
        p?.focus();
      }, 50);
    },
    get id() {
      return e.buttonId;
    },
    get rightCodicon() {
      return Oe.chevronDown;
    },
    setRef: f => {
      g = f;
    },
    get children() {
      return h();
    }
  }), _e(Dt, {
    get when() {
      return t();
    },
    children: f => _e(iSe, {
      get maxHeight() {
        return e.maxHeight;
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
        return e.shouldShowInput !== !1;
      },
      get inputPlaceholder() {
        return e.placeholder || "Search...";
      },
      get searchTerm() {
        return s();
      },
      onSearchTermChange: o,
      setInputDomRef: v => {
        p = v || void 0;
      },
      get anchor() {
        return e.anchor;
      },
      shouldMountInPortal: !0,
      get nonBlockingRoot() {
        return e.useNonBlockingRoot ? g : void 0;
      },
      get strictNonBlockingRoot() {
        return e.useNonBlockingRoot;
      },
      get allowedOutsideClickElements() {
        return e.buttonId ? [`#${e.buttonId}`] : void 0;
      },
      get "data-testid"() {
        return e["data-testid"];
      }
    })
  })];
}
wae(), b_(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), ho(), I(), ti();
function MPb(e) {
  const [t, n] = $t(!0),
    [i, r] = $t(null);
  return sn(() => {
    const s = i();
    if (!s) return;
    const o = new IntersectionObserver(a => {
      n(a.some(c => c.isIntersecting));
    }, {
      root: null,
      rootMargin: e?.rootMargin ?? "200px",
      threshold: 0,
      ...e
    });
    o.observe(s), Rn(() => o.disconnect());
  }), [t, r];
}
var UHn = Et("<span>");
function DPb() {
  const [e, t] = $t(!1),
    n = pEt();
  return sn(() => {
    const i = n.window.document;
    t(i.hidden);
    const r = () => t(i.hidden);
    i.addEventListener("visibilitychange", r), Rn(() => i.removeEventListener("visibilitychange", r));
  }), e;
}
var WIt = e => {
    const [t, n] = $t(1),
      i = pEt();
    return sn(() => {
      if (e.show === !1) return;
      n(1);
      const r = i.window.setInterval(() => {
        n(s => s === 3 ? 0 : s + 1);
      }, e.speed === "slow" ? 350 : 175);
      Rn(() => {
        i.window.clearInterval(r);
      });
    }), (() => {
      var r = UHn();
      return Fe(r, _e(Dt, {
        get when() {
          return e.show !== !1;
        },
        get fallback() {
          return "\xA0";
        },
        get children() {
          return [Wr(() => ".".repeat(t())), _e(Dt, {
            get when() {
              return t() === 0;
            },
            children: "\xA0"
          })];
        }
      })), Dn(s => Oa(r, {
        "user-select": "text",
        ...e.style
      }, s)), r;
    })();
  },
  PPb = e => {
    const t = () => e.speed === "slow" ? "slow" : "",
      [n, i] = MPb({
        rootMargin: "0px"
      }),
      r = DPb();
    return (() => {
      var s = UHn();
      return ou(i, s), Fe(s, _e(Dt, {
        get when() {
          return e.show !== !1;
        },
        get fallback() {
          return "\xA0";
        },
        get children() {
          return [(() => {
            var o = UHn();
            return Dn(() => Ki(o, `loading-dot ${t()}`)), o;
          })(), (() => {
            var o = UHn();
            return Dn(() => Ki(o, `loading-dot ${t()}`)), o;
          })(), (() => {
            var o = UHn();
            return Dn(() => Ki(o, `loading-dot ${t()}`)), o;
          })()];
        }
      })), Dn(o => {
        var a = `loading-indicator-v3 ${n() ? "" : "loading-offscreen"} ${r() ? "loading-doc-hidden" : ""}`,
          c = e.style;
        return a !== o.e && Ki(s, o.e = a), o.t = Oa(s, c, o.t), o;
      }, {
        e: void 0,
        t: void 0
      }), s;
    })();
  };
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), b_(), qp(), ho();