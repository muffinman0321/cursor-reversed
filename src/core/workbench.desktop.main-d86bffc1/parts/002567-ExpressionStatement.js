sn(() => {
    const cn = e.bubbleId,
      Xi = e.customBottomBar,
      Yi = t.composerViewsService.onTriggerModeMenu(vs => {
        if (Xi) return;
        const qc = t.composerViewsService.isFocused(vs.composerId),
          ca = t.composerViewsService.isPrevBubbleFocused(vs.composerId);
        if (!(!qc && !ca) && f().editingBubbleId === void 0 && f().lastFocusedBubbleId === cn && vs.composerId === x()) {
          const Ma = t.window.document.getElementById(tD());
          Wt() || Ma && (Ue(!1), ht(!0), Ma.click());
        }
      });
    Rn(() => {
      Yi.dispose();
    });
  }), sn(() => {
    const cn = e.bubbleId,
      Xi = t.composerViewsService.onTriggerModelToggle(Yi => {
        if (f().editingBubbleId !== void 0) return;
        const vs = f().lastFocusedBubbleId,
          qc = x(),
          ca = vs === cn,
          Ma = Yi.composerId === qc;
        ca && Ma && (Ue(!0), Tt(Yi.showMaxConfirmation ?? !1));
      });
    Rn(() => {
      Xi.dispose();
    });
  });
  const fO = /^\/(add|remove)-plugin\s(.*)$/,
    CP = "color: var(--cursor-text-yellow-primary)",
    [vO, ad] = $t(""),
    [Wf, Dp] = $t(null),
    [S_, uf] = $t(!1),
    [Ik, UL] = $t(!1),
    er = cn => {
      const Xi = Qp();
      for (const Yi of Xi.getChildren()) if (Yc(Yi)) {
        for (const vs of Yi.getChildren()) if (_l(vs) && vs.getStyle() === CP && vs.getTextContent().length > 0) {
          const qc = cn.getElementByKey(vs.getKey());
          if (!qc) continue;
          const ca = qc.getBoundingClientRect();
          return {
            x: ca.right,
            yTop: ca.top,
            yBottom: ca.bottom
          };
        }
      }
      return null;
    },
    po = () => {
      const cn = g();
      if (cn?.data.pluginFlowState?.step !== "search") return;
      UL(!0), uf(!1), Dp(null), cn && cn.setData("pluginFlowState", null);
      const Yi = Ic();
      Yi && Yi.update(() => {
        const vs = Qp();
        for (const qc of vs.getChildren()) if (Yc(qc)) for (const ca of qc.getChildren()) _l(ca) && ca.getStyle() === CP && (ca.setStyle(""), ca.setMode("normal"));
      });
    };
  sn(() => {
    const cn = Ic();
    if (!cn) return;
    const Xi = cn.registerUpdateListener(({
      editorState: Yi
    }) => {
      Yi.read(() => {
        const vs = Ma => {
            if (_l(Ma)) return Ma.getType() === "composer-ghost-text" ? "" : Ma.getTextContent();
            if (oB(Ma)) return `
`;
            if (Yc(Ma)) {
              let Yl = "";
              for (const Ep of Ma.getChildren()) Yl += vs(Ep);
              return Yl;
            }
            return "";
          },
          qc = vs(Qp()).trimStart(),
          ca = fO.exec(qc);
        if (ca) {
          if (Ik()) {
            Dp(null);
            return;
          }
          Dp(er(cn));
          const Ma = ca[1],
            Yl = ca[2] ?? "",
            Ep = g();
          if (!Ep) return;
          const lm = Ep.data.pluginFlowState;
          if (lm?.step === "pending") {
            const Jx = lm?.selectedPlugin?.slashCommandValue ?? lm?.selectedPlugin?.name ?? "";
            if (Yl.trim() !== Jx) {
              UL(!0), uf(!1), Dp(null), Ep.setData("pluginFlowState", null), cn.update(() => {
                const G1 = Qp();
                for (const iM of G1.getChildren()) if (Yc(iM)) for (const _O of iM.getChildren()) _l(_O) && _O.getStyle() === CP && (_O.setStyle(""), _O.setMode("normal"));
              });
              return;
            }
          } else {
            ad(Yl), uf(!0);
            const Jx = "search";
            (lm?.step !== Jx || lm?.action !== Ma) && Ep.setData("pluginFlowState", {
              step: Jx,
              action: Ma,
              selectedPlugin: null
            });
          }
          const lk = `/${Ma}-plugin `,
            qB = /^\/(add|remove)-plugin\s/,
            TP = [],
            a3 = Qp();
          for (const Jx of a3.getChildren()) if (Yc(Jx)) {
            for (const G1 of Jx.getChildren()) if (_l(G1) && G1.getType() === "text" && G1.getStyle() !== CP) {
              const iM = G1.getTextContent();
              qB.test(iM) && TP.push({
                key: G1.getKey(),
                prefix: lk
              });
            }
          }
          TP.length > 0 && cn.update(() => {
            for (const {
              key: Jx,
              prefix: G1
            } of TP) {
              const iM = BI(Jx);
              if (!iM || !_l(iM) || iM.getStyle() === CP) continue;
              const _O = iM.getTextContent(),
                B9 = q_(G1);
              B9.setStyle(CP), B9.setMode("token"), iM.replace(B9);
              const SK = _O.slice(G1.length);
              if (SK) {
                const PT = q_(SK);
                B9.insertAfter(PT), PT.select();
              } else B9.select();
            }
          });
        } else {
          UL(!1), uf(!1), Dp(null);
          const Ma = g();
          if (!Ma) return;
          const Yl = Ma.data.pluginFlowState;
          (Yl?.step === "search" || Yl?.step === "pending") && Ma.setData("pluginFlowState", null);
        }
      });
    });
    Rn(() => Xi());
  });
  let fi = null;
  return sn(() => {
    const cn = f().pluginFlowState,
      Xi = fi === "confirm";
    if (fi = cn?.step ?? null, Xi && !cn) {
      const Yi = Ic();
      Yi && Yi.update(() => {
        Qp().clear();
      });
    }
  }), (() => {
    var cn = S7y(),
      Xi = cn.firstChild;
    return Fe(cn, _e(Dt, {
      get when() {
        return !Q() && e.role === "bottom";
      },
      get children() {
        return _e(OXp, {
          position: "above",
          onVisibilityChange: ee
        });
      }
    }), Xi), Fe(cn, _e(Dt, {
      get when() {
        return Wr(() => !Q() && e.role === "bottom" && !te())() && !la();
      },
      get children() {
        return _e(FZp, {
          position: "above",
          composerDataHandle: g
        });
      }
    }), Xi), Fe(cn, _e(Dt, {
      get when() {
        return !Q() && e.role === "bottom";
      },
      get children() {
        return _e(SXp, {
          get composerDataHandle() {
            return g();
          },
          isDisplayAllowed: () => !te() && !la() && !ue() && !(Q() && f()?.pendingModelNudge),
          position: "above"
        });
      }
    }), Xi), Fe(cn, _e(Dt, {
      get when() {
        return !Q() && e.role === "bottom";
      },
      get children() {
        return _e(bXp, {
          composerId: () => g().composerId,
          isDisplayAllowed: () => !te() && !la(),
          position: "above"
        });
      }
    }), Xi), Fe(cn, _e(Dt, {
      get when() {
        return ji();
      },
      get children() {
        var Yi = eoa();
        return Fe(Yi, _e(fXp, {
          onLimitApplied: hO,
          get onUpgradeOverride() {
            return xH_({
              cursorAuthService: t.cursorAuthenticationService,
              uiOverlayService: t.uiOverlayService,
              openerService: t.openerService,
              cursorCredsService: t.cursorCredsService,
              notificationService: t.notificationService
            }, tn()?.error, hO);
          },
          get status() {
            return Jn();
          }
        })), Yi;
      }
    }), Xi), Fe(cn, _e(Dt, {
      get when() {
        return Ss();
      },
      get children() {
        var Yi = eoa();
        return Fe(Yi, _e(fXp, {
          onLimitApplied: hO,
          get status() {
            return An();
          }
        })), Yi;
      }
    }), Xi), Fe(cn, _e(Dt, {
      get when() {
        return Wr(() => !!($n() && !ji()))() && !Ss();
      },
      get children() {
        var Yi = eoa();
        return Fe(Yi, _e(gXp, {})), Yi;
      }
    }), Xi), Fe(cn, _e(Dt, {
      get when() {
        return Wr(() => !!(q() && z()))() && j();
      },
      children: Yi => (() => {
        var vs = k7y();
        return Fe(vs, _e(C7y, Fk(Yi, {
          onDismiss: () => Y(!1),
          get onSeeMore() {
            return M() && B() && G() ? Z : void 0;
          },
          get visible() {
            return z();
          }
        }))), vs;
      })()
    }), Xi), Fe(cn, _e(Dt, {
      get when() {
        return !e.bubbleId;
      },
      get children() {
        return _e(E7y, {
          get agentId() {
            return x();
          },
          get portalRoot() {
            return t.portalElement;
          }
        });
      }
    }), Xi), Fe(cn, () => e.aboveContent, Xi), Fe(cn, _e(Dt, {
      get when() {
        return Wr(() => !!(!wr() && sh() && e.role === "bottom"))() && (e.toolbarHeight?.() ?? 0) === 0;
      },
      get children() {
        var Yi = rkr();
        return Yi.style.setProperty("position", "relative"), Yi.style.setProperty("z-index", "11"), Yi.style.setProperty("width", "100%"), Yi.style.setProperty("padding-bottom", "4px"), Fe(Yi, _e(_Qp, {
          pendingNotification: an,
          mcpSuccessNotification: pn,
          shouldShowNotificationHere: sh,
          shouldShowErrorHere: wr,
          shouldShowMCPSuccessNotificationHere: va,
          handleMCPInstall: J_,
          handleNetworkAccessEnable: sk,
          handleGitHubAuthConnect: ex,
          handlePluginSuggestionClick: Gg,
          handleNotificationDismiss: ir,
          onSwitchMode: Br,
          withLayoutPadding: !0,
          hasMessages: !0,
          onNotificationVisible: tx,
          get keybinding() {
            return Ns();
          },
          notificationRef: as
        })), Yi;
      }
    }), Xi), Fe(cn, _e(Dt, {
      get when() {
        return wa() && e.role === "bottom";
      },
      get children() {
        var Yi = _7y(),
          vs = Yi.firstChild,
          qc = vs.nextSibling;
        return Fe(vs, (() => {
          var ca = Wr(() => !!nx());
          return () => ca() ? wra(nx()).bannerLabel : "";
        })()), qc.addEventListener("click", uO), Fe(qc, (() => {
          var ca = Wr(() => !!nx());
          return () => ca() ? wra(nx()).cancelLabel : "Cancel";
        })()), Yi;
      }
    }), Xi), Xi.addEventListener("mouseleave", () => p(!1)), Xi.addEventListener("mouseenter", () => p(!0)), Xi.style.setProperty("position", "relative"), Fe(Xi, W1, null), Fe(Xi, _e(Dt, {
      get when() {
        return Wr(() => !!S_())() && f().pluginFlowState?.step === "search";
      },
      get children() {
        return _e(c7y, {
          get composerDataHandle() {
            return g();
          },
          get action() {
            return f().pluginFlowState?.action ?? "add";
          },
          get searchQuery() {
            return vO();
          },
          get commandAnchor() {
            return Wf() ?? void 0;
          },
          onClose: () => {
            po(), ke()?.focus();
          },
          onPluginSelected: Yi => {
            const qc = (f().pluginFlowState?.action ?? "add") === "add" ? `/add-plugin ${Yi}` : `/remove-plugin ${Yi}`,
              ca = Ic();
            ca && ca.update(() => {
              const Ma = Qp();
              Ma.clear();
              const Yl = Lx();
              Yl.append(q_(qc)), Ma.append(Yl), Ma.selectEnd();
            }), uf(!1), Dp(null), ke()?.focus();
          }
        });
      }
    }), null), Fe(cn, _e(Dt, {
      get when() {
        return mt();
      },
      children: Yi => _e(T7y, {
        get body() {
          return Yi().body || void 0;
        },
        onConfirm: () => at(void 0),
        onDismissForever: () => {
          hZp(t.storageService, Yi().key), at(void 0);
        },
        get title() {
          return Yi().title;
        },
        visible: !0
      })
    }), null), Fe(cn, _e(Dt, {
      get when() {
        return Xv();
      },
      get children() {
        var Yi = gQp(),
          vs = Yi.firstChild;
        return Yi.style.setProperty("display", "flex"), Yi.style.setProperty("align-items", "center"), Yi.style.setProperty("justify-content", "flex-end"), Yi.style.setProperty("width", "100%"), Yi.style.setProperty("min-height", "32px"), vs.style.setProperty("display", "flex"), vs.style.setProperty("align-items", "center"), vs.style.setProperty("justify-content", "flex-end"), vs.style.setProperty("padding-right", "8px"), vs.style.setProperty("flex", "1"), vs.style.setProperty("min-width", "0"), Fe(vs, _e(Dt, {
          get when() {
            return sh();
          },
          get children() {
            return _e(_Qp, {
              pendingNotification: an,
              mcpSuccessNotification: pn,
              shouldShowNotificationHere: sh,
              shouldShowErrorHere: wr,
              shouldShowMCPSuccessNotificationHere: va,
              handleMCPInstall: J_,
              handleNetworkAccessEnable: sk,
              handleGitHubAuthConnect: ex,
              handlePluginSuggestionClick: Gg,
              handleNotificationDismiss: ir,
              onSwitchMode: Br,
              onNotificationVisible: tx,
              get keybinding() {
                return Ns();
              },
              notificationRef: as
            });
          }
        })), Yi;
      }
    }), null), Fe(cn, _e(Dt, {
      get when() {
        return e.belowContent;
      },
      get children() {
        return e.belowContent;
      }
    }), null), Fe(cn, _e(Dt, {
      get when() {
        return Q();
      },
      get children() {
        return _e(OXp, {
          position: "below",
          onVisibilityChange: ee
        });
      }
    }), null), Fe(cn, _e(Dt, {
      get when() {
        return Wr(() => !!(Q() && !te()))() && !la();
      },
      get children() {
        return _e(FZp, {
          position: "below",
          composerDataHandle: g
        });
      }
    }), null), Fe(cn, _e(Dt, {
      get when() {
        return Q();
      },
      get children() {
        return _e(SXp, {
          get composerDataHandle() {
            return g();
          },
          isDisplayAllowed: () => !te() && !la() && !ue() && !(Q() && f()?.pendingModelNudge),
          position: "below"
        });
      }
    }), null), Fe(cn, _e(Dt, {
      get when() {
        return Q();
      },
      get children() {
        return _e(bXp, {
          composerId: () => g().composerId,
          isDisplayAllowed: () => !te() && !la() && !f()?.pendingModelNudge,
          position: "below"
        });
      }
    }), null), Fe(cn, _e(Dt, {
      get when() {
        return Wr(() => !!Q())() ? f()?.pendingAutoSwitchPopup : void 0;
      },
      children: Yi => _e(H5y, {
        get composerDataHandle() {
          return g();
        },
        get previousModel() {
          return Yi().previousModel;
        }
      })
    }), null), Fe(cn, _e(Dt, {
      get when() {
        return Wr(() => !!Q())() ? f()?.pendingAutoSwitchBanner : void 0;
      },
      get children() {
        return _e(W5y, {
          get composerDataHandle() {
            return g();
          }
        });
      }
    }), null), Fe(cn, _e(Dt, {
      get when() {
        return Wr(() => !!Q())() && Wr(() => f()?.pendingModelNudge?.uiVariant === "popup")() ? f()?.pendingModelNudge : void 0;
      },
      children: Yi => _e(U5y, {
        get composerDataHandle() {
          return g();
        },
        get nudge() {
          return Yi();
        }
      })
    }), null), Fe(cn, _e(Dt, {
      get when() {
        return Wr(() => !!Q())() && Wr(() => f()?.pendingModelNudge?.uiVariant === "auto_switch_banner")() ? f()?.pendingModelNudge : void 0;
      },
      children: Yi => _e($5y, {
        get composerDataHandle() {
          return g();
        },
        get nudge() {
          return Yi();
        }
      })
    }), null), Fe(cn, _e(Dt, {
      get when() {
        return e.location !== "bar" && !e.bubbleId;
      },
      get children() {
        return _e(XT, {
          get children() {
            return [_e(Gd, {
              get when() {
                return Wr(() => !!ck())() && !ak();
              },
              get children() {
                var Yi = rkr();
                return Oa(Yi, mO), Fe(Yi, _e(S0, {
                  type: "true-secondary",
                  style: gO,
                  onClick: () => {
                    const vs = t.composerDataService.getToolFormer(g());
                    vs && vs.cancel();
                  },
                  get children() {
                    return [(() => {
                      var vs = b7y();
                      return Fe(vs, () => Noe("??")), vs;
                    })(), (() => {
                      var vs = y7y();
                      return vs.style.setProperty("flex-shrink", "0"), vs;
                    })()];
                  }
                })), Yi;
              }
            }), "*/}"];
          }
        });
      }
    }), null), Dn(Yi => {
      var vs = {
          display: "flex",
          "flex-direction": "column",
          "align-items": "stretch",
          "justify-content": "center",
          position: "relative",
          ...e.containerStyle
        },
        qc = e.containerClass,
        ca = wa() ? "0 0 var(--conversation-surface-border-radius) var(--conversation-surface-border-radius)" : "var(--conversation-surface-border-radius)";
      return Yi.e = Oa(cn, vs, Yi.e), qc !== Yi.t && Ki(cn, Yi.t = qc), ca !== Yi.a && ((Yi.a = ca) != null ? Xi.style.setProperty("border-radius", ca) : Xi.style.removeProperty("border-radius")), Yi;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), cn;
  })();