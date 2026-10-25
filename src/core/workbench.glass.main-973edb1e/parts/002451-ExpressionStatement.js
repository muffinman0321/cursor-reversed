jn(() => {
    const Dn = t.bubbleId,
      Oi = t.customBottomBar,
      or = e.composerViewsService.onTriggerModeMenu(ns => {
        if (Oi) return;
        const Ea = e.composerViewsService.isFocused(ns.composerId),
          xo = e.composerViewsService.isPrevBubbleFocused(ns.composerId);
        if (!(!Ea && !xo) && f().editingBubbleId === void 0 && f().lastFocusedBubbleId === Dn && ns.composerId === k()) {
          const va = e.window.document.getElementById(Ms());
          rt() || va && (Le(!1), Oe(!0), va.click());
        }
      });
    Zn(() => {
      or.dispose();
    });
  }), jn(() => {
    const Dn = t.bubbleId,
      Oi = e.composerViewsService.onTriggerModelToggle(or => {
        if (f().editingBubbleId !== void 0) return;
        const ns = f().lastFocusedBubbleId,
          Ea = k(),
          xo = ns === Dn,
          va = or.composerId === Ea;
        xo && va && (Le(!0), it(or.showMaxConfirmation ?? !1));
      });
    Zn(() => {
      Oi.dispose();
    });
  });
  const Tb = /^\/(add|remove)-plugin\s(.*)$/,
    B_ = "color: var(--cursor-text-yellow-primary)",
    [f_, $c] = Yt(""),
    [tm, Ld] = Yt(null),
    [Df, gm] = Yt(!1),
    [Nf, a1] = Yt(!1),
    Er = Dn => {
      const Oi = fg();
      for (const or of Oi.getChildren()) if (Kc(or)) {
        for (const ns of or.getChildren()) if (Au(ns) && ns.getStyle() === B_ && ns.getTextContent().length > 0) {
          const Ea = Dn.getElementByKey(ns.getKey());
          if (!Ea) continue;
          const xo = Ea.getBoundingClientRect();
          return {
            x: xo.right,
            yTop: xo.top,
            yBottom: xo.bottom
          };
        }
      }
      return null;
    },
    Go = () => {
      const Dn = p();
      if (Dn?.data.pluginFlowState?.step !== "search") return;
      a1(!0), gm(!1), Ld(null), Dn && Dn.setData("pluginFlowState", null);
      const or = _o();
      or && or.update(() => {
        const ns = fg();
        for (const Ea of ns.getChildren()) if (Kc(Ea)) for (const xo of Ea.getChildren()) Au(xo) && xo.getStyle() === B_ && (xo.setStyle(""), xo.setMode("normal"));
      });
    };
  jn(() => {
    const Dn = _o();
    if (!Dn) return;
    const Oi = Dn.registerUpdateListener(({
      editorState: or
    }) => {
      or.read(() => {
        const ns = va => {
            if (Au(va)) return va.getType() === "composer-ghost-text" ? "" : va.getTextContent();
            if (iU(va)) return `
`;
            if (Kc(va)) {
              let Ml = "";
              for (const sd of va.getChildren()) Ml += ns(sd);
              return Ml;
            }
            return "";
          },
          Ea = ns(fg()).trimStart(),
          xo = Tb.exec(Ea);
        if (xo) {
          if (Nf()) {
            Ld(null);
            return;
          }
          Ld(Er(Dn));
          const va = xo[1],
            Ml = xo[2] ?? "",
            sd = p();
          if (!sd) return;
          const hh = sd.data.pluginFlowState;
          if (hh?.step === "pending") {
            const yf = hh?.selectedPlugin?.slashCommandValue ?? hh?.selectedPlugin?.name ?? "";
            if (Ml.trim() !== yf) {
              a1(!0), gm(!1), Ld(null), sd.setData("pluginFlowState", null), Dn.update(() => {
                const sf = fg();
                for (const Rf of sf.getChildren()) if (Kc(Rf)) for (const l1 of Rf.getChildren()) Au(l1) && l1.getStyle() === B_ && (l1.setStyle(""), l1.setMode("normal"));
              });
              return;
            }
          } else {
            $c(Ml), gm(!0);
            const yf = "search";
            (hh?.step !== yf || hh?.action !== va) && sd.setData("pluginFlowState", {
              step: yf,
              action: va,
              selectedPlugin: null
            });
          }
          const $f = `/${va}-plugin `,
            $b = /^\/(add|remove)-plugin\s/,
            Sl = [],
            sl = fg();
          for (const yf of sl.getChildren()) if (Kc(yf)) {
            for (const sf of yf.getChildren()) if (Au(sf) && sf.getType() === "text" && sf.getStyle() !== B_) {
              const Rf = sf.getTextContent();
              $b.test(Rf) && Sl.push({
                key: sf.getKey(),
                prefix: $f
              });
            }
          }
          Sl.length > 0 && Dn.update(() => {
            for (const {
              key: yf,
              prefix: sf
            } of Sl) {
              const Rf = wP(yf);
              if (!Rf || !Au(Rf) || Rf.getStyle() === B_) continue;
              const l1 = Rf.getTextContent(),
                Gk = tS(sf);
              Gk.setStyle(B_), Gk.setMode("token"), Rf.replace(Gk);
              const wI = l1.slice(sf.length);
              if (wI) {
                const Eb = tS(wI);
                Gk.insertAfter(Eb), Eb.select();
              } else Gk.select();
            }
          });
        } else {
          a1(!1), gm(!1), Ld(null);
          const va = p();
          if (!va) return;
          const Ml = va.data.pluginFlowState;
          (Ml?.step === "search" || Ml?.step === "pending") && va.setData("pluginFlowState", null);
        }
      });
    });
    Zn(() => Oi());
  });
  let Wi = null;
  return jn(() => {
    const Dn = f().pluginFlowState,
      Oi = Wi === "confirm";
    if (Wi = Dn?.step ?? null, Oi && !Dn) {
      const or = _o();
      or && or.update(() => {
        fg().clear();
      });
    }
  }), (() => {
    var Dn = wBg(),
      Oi = Dn.firstChild;
    return je(Dn, Ie(Bt, {
      get when() {
        return !Y() && t.role === "bottom";
      },
      get children() {
        return Ie(B3g, {
          position: "above",
          onVisibilityChange: X
        });
      }
    }), Oi), je(Dn, Ie(Bt, {
      get when() {
        return Kr(() => !Y() && t.role === "bottom" && !Q())() && !Di();
      },
      get children() {
        return Ie(F4g, {
          position: "above",
          composerDataHandle: p
        });
      }
    }), Oi), je(Dn, Ie(Bt, {
      get when() {
        return !Y() && t.role === "bottom";
      },
      get children() {
        return Ie(_3g, {
          get composerDataHandle() {
            return p();
          },
          isDisplayAllowed: () => !Q() && !Di() && !se() && !(Y() && f()?.pendingModelNudge),
          position: "above"
        });
      }
    }), Oi), je(Dn, Ie(Bt, {
      get when() {
        return !Y() && t.role === "bottom";
      },
      get children() {
        return Ie(c3g, {
          composerId: () => p().composerId,
          isDisplayAllowed: () => !Q() && !Di(),
          position: "above"
        });
      }
    }), Oi), je(Dn, Ie(Bt, {
      get when() {
        return $n();
      },
      get children() {
        var or = Mws();
        return je(or, Ie(JDg, {
          onLimitApplied: yv,
          get onUpgradeOverride() {
            return ty0({
              cursorAuthService: e.cursorAuthenticationService,
              uiOverlayService: e.uiOverlayService,
              openerService: e.openerService,
              cursorCredsService: e.cursorCredsService,
              notificationService: e.notificationService
            }, gt()?.error, yv);
          },
          get status() {
            return vn();
          }
        })), or;
      }
    }), Oi), je(Dn, Ie(Bt, {
      get when() {
        return kn();
      },
      get children() {
        var or = Mws();
        return je(or, Ie(JDg, {
          onLimitApplied: yv,
          get status() {
            return Xt();
          }
        })), or;
      }
    }), Oi), je(Dn, Ie(Bt, {
      get when() {
        return Kr(() => !!(Rn() && !$n()))() && !kn();
      },
      get children() {
        var or = Mws();
        return je(or, Ie(ZDg, {})), or;
      }
    }), Oi), je(Dn, Ie(Bt, {
      get when() {
        return Kr(() => !!($() && H()))() && j();
      },
      children: or => (() => {
        var ns = CBg();
        return je(ns, Ie(TBg, p1(or, {
          onDismiss: () => W(!1),
          get onSeeMore() {
            return T() && O() && U() ? z : void 0;
          },
          get visible() {
            return H();
          }
        }))), ns;
      })()
    }), Oi), je(Dn, Ie(Bt, {
      get when() {
        return !t.bubbleId;
      },
      get children() {
        return Ie(IBg, {
          get agentId() {
            return k();
          },
          get portalRoot() {
            return e.portalElement;
          }
        });
      }
    }), Oi), je(Dn, () => t.aboveContent, Oi), je(Dn, Ie(Bt, {
      get when() {
        return Kr(() => !!(!xn() && Jo() && t.role === "bottom"))() && (t.toolbarHeight?.() ?? 0) === 0;
      },
      get children() {
        var or = zLi();
        return or.style.setProperty("position", "relative"), or.style.setProperty("z-index", "11"), or.style.setProperty("width", "100%"), or.style.setProperty("padding-bottom", "4px"), je(or, Ie(gBg, {
          pendingNotification: mt,
          mcpSuccessNotification: bt,
          shouldShowNotificationHere: Jo,
          shouldShowErrorHere: xn,
          shouldShowMCPSuccessNotificationHere: Us,
          handleMCPInstall: nc,
          handleNetworkAccessEnable: wo,
          handleGitHubAuthConnect: bl,
          handlePluginSuggestionClick: hl,
          handleNotificationDismiss: Fi,
          onSwitchMode: dr,
          withLayoutPadding: !0,
          hasMessages: !0,
          onNotificationVisible: eo,
          get keybinding() {
            return Cr();
          },
          notificationRef: Si
        })), or;
      }
    }), Oi), je(Dn, Ie(Bt, {
      get when() {
        return ga() && t.role === "bottom";
      },
      get children() {
        var or = yBg(),
          ns = or.firstChild,
          Ea = ns.nextSibling;
        return je(ns, (() => {
          var xo = Kr(() => !!_g());
          return () => xo() ? g3n(_g()).bannerLabel : "";
        })()), Ea.addEventListener("click", lb), je(Ea, (() => {
          var xo = Kr(() => !!_g());
          return () => xo() ? g3n(_g()).cancelLabel : "Cancel";
        })()), or;
      }
    }), Oi), Oi.addEventListener("mouseleave", () => h(!1)), Oi.addEventListener("mouseenter", () => h(!0)), Oi.style.setProperty("position", "relative"), je(Oi, pg, null), je(Oi, Ie(Bt, {
      get when() {
        return Kr(() => !!Df())() && f().pluginFlowState?.step === "search";
      },
      get children() {
        return Ie(xF0, {
          get composerDataHandle() {
            return p();
          },
          get action() {
            return f().pluginFlowState?.action ?? "add";
          },
          get searchQuery() {
            return f_();
          },
          get commandAnchor() {
            return tm() ?? void 0;
          },
          onClose: () => {
            Go(), pe()?.focus();
          },
          onPluginSelected: or => {
            const Ea = (f().pluginFlowState?.action ?? "add") === "add" ? `/add-plugin ${or}` : `/remove-plugin ${or}`,
              xo = _o();
            xo && xo.update(() => {
              const va = fg();
              va.clear();
              const Ml = TM();
              Ml.append(tS(Ea)), va.append(Ml), va.selectEnd();
            }), gm(!1), Ld(null), pe()?.focus();
          }
        });
      }
    }), null), je(Dn, Ie(Bt, {
      get when() {
        return qe();
      },
      children: or => Ie(EBg, {
        get body() {
          return or().body || void 0;
        },
        onConfirm: () => Ue(void 0),
        onDismissForever: () => {
          f0s(e.storageService, or().key), Ue(void 0);
        },
        get title() {
          return or().title;
        },
        visible: !0
      })
    }), null), je(Dn, Ie(Bt, {
      get when() {
        return Ol();
      },
      get children() {
        var or = f4l(),
          ns = or.firstChild;
        return or.style.setProperty("display", "flex"), or.style.setProperty("align-items", "center"), or.style.setProperty("justify-content", "flex-end"), or.style.setProperty("width", "100%"), or.style.setProperty("min-height", "32px"), ns.style.setProperty("display", "flex"), ns.style.setProperty("align-items", "center"), ns.style.setProperty("justify-content", "flex-end"), ns.style.setProperty("padding-right", "8px"), ns.style.setProperty("flex", "1"), ns.style.setProperty("min-width", "0"), je(ns, Ie(Bt, {
          get when() {
            return Jo();
          },
          get children() {
            return Ie(gBg, {
              pendingNotification: mt,
              mcpSuccessNotification: bt,
              shouldShowNotificationHere: Jo,
              shouldShowErrorHere: xn,
              shouldShowMCPSuccessNotificationHere: Us,
              handleMCPInstall: nc,
              handleNetworkAccessEnable: wo,
              handleGitHubAuthConnect: bl,
              handlePluginSuggestionClick: hl,
              handleNotificationDismiss: Fi,
              onSwitchMode: dr,
              onNotificationVisible: eo,
              get keybinding() {
                return Cr();
              },
              notificationRef: Si
            });
          }
        })), or;
      }
    }), null), je(Dn, Ie(Bt, {
      get when() {
        return t.belowContent;
      },
      get children() {
        return t.belowContent;
      }
    }), null), je(Dn, Ie(Bt, {
      get when() {
        return Y();
      },
      get children() {
        return Ie(B3g, {
          position: "below",
          onVisibilityChange: X
        });
      }
    }), null), je(Dn, Ie(Bt, {
      get when() {
        return Kr(() => !!(Y() && !Q()))() && !Di();
      },
      get children() {
        return Ie(F4g, {
          position: "below",
          composerDataHandle: p
        });
      }
    }), null), je(Dn, Ie(Bt, {
      get when() {
        return Y();
      },
      get children() {
        return Ie(_3g, {
          get composerDataHandle() {
            return p();
          },
          isDisplayAllowed: () => !Q() && !Di() && !se() && !(Y() && f()?.pendingModelNudge),
          position: "below"
        });
      }
    }), null), je(Dn, Ie(Bt, {
      get when() {
        return Y();
      },
      get children() {
        return Ie(c3g, {
          composerId: () => p().composerId,
          isDisplayAllowed: () => !Q() && !Di() && !f()?.pendingModelNudge,
          position: "below"
        });
      }
    }), null), je(Dn, Ie(Bt, {
      get when() {
        return Kr(() => !!Y())() ? f()?.pendingAutoSwitchPopup : void 0;
      },
      children: or => Ie(KD0, {
        get composerDataHandle() {
          return p();
        },
        get previousModel() {
          return or().previousModel;
        }
      })
    }), null), je(Dn, Ie(Bt, {
      get when() {
        return Kr(() => !!Y())() ? f()?.pendingAutoSwitchBanner : void 0;
      },
      get children() {
        return Ie(YD0, {
          get composerDataHandle() {
            return p();
          }
        });
      }
    }), null), je(Dn, Ie(Bt, {
      get when() {
        return Kr(() => !!Y())() && Kr(() => f()?.pendingModelNudge?.uiVariant === "popup")() ? f()?.pendingModelNudge : void 0;
      },
      children: or => Ie(zD0, {
        get composerDataHandle() {
          return p();
        },
        get nudge() {
          return or();
        }
      })
    }), null), je(Dn, Ie(Bt, {
      get when() {
        return Kr(() => !!Y())() && Kr(() => f()?.pendingModelNudge?.uiVariant === "auto_switch_banner")() ? f()?.pendingModelNudge : void 0;
      },
      children: or => Ie(VD0, {
        get composerDataHandle() {
          return p();
        },
        get nudge() {
          return or();
        }
      })
    }), null), je(Dn, Ie(Bt, {
      get when() {
        return t.location !== "bar" && !t.bubbleId;
      },
      get children() {
        return Ie(o2, {
          get children() {
            return [Ie(Up, {
              get when() {
                return Kr(() => !!Ed())() && !rf();
              },
              get children() {
                var or = zLi();
                return Ka(or, zm), je(or, Ie(Xp, {
                  type: "true-secondary",
                  style: Rg,
                  onClick: () => {
                    const ns = e.composerDataService.getToolFormer(p());
                    ns && ns.cancel();
                  },
                  get children() {
                    return [(() => {
                      var ns = SBg();
                      return je(ns, () => gbe("??")), ns;
                    })(), (() => {
                      var ns = kBg();
                      return ns.style.setProperty("flex-shrink", "0"), ns;
                    })()];
                  }
                })), or;
              }
            }), "*/}"];
          }
        });
      }
    }), null), Wn(or => {
      var ns = {
          display: "flex",
          "flex-direction": "column",
          "align-items": "stretch",
          "justify-content": "center",
          position: "relative",
          ...t.containerStyle
        },
        Ea = t.containerClass,
        xo = ga() ? "0 0 var(--conversation-surface-border-radius) var(--conversation-surface-border-radius)" : "var(--conversation-surface-border-radius)";
      return or.e = Ka(Dn, ns, or.e), Ea !== or.t && Lr(Dn, or.t = Ea), xo !== or.a && ((or.a = xo) != null ? Oi.style.setProperty("border-radius", xo) : Oi.style.removeProperty("border-radius")), or;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), Dn;
  })();