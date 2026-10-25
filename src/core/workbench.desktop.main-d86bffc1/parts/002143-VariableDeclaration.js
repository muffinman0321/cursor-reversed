const Gg = () => (() => {
    var ir = Stp(),
      Hn = ir.firstChild,
      Br = Hn.firstChild,
      Ys = Br.firstChild,
      Xo = Ys.firstChild,
      as = Ys.nextSibling,
      Kl = as.firstChild,
      Ns = as.nextSibling,
      go = Ns.firstChild,
      va = Br.nextSibling,
      Ic = Hn.nextSibling,
      qh = Ic.firstChild;
    return ir.style.setProperty("display", "flex"), ir.style.setProperty("flex-direction", "column"), ir.style.setProperty("height", "calc(100% - 2px)"), Ys.addEventListener("click", or), as.addEventListener("click", $n), Ns.addEventListener("click", () => {
      Nn();
      try {
        t.analyticsService.trackEvent("browser.toolbar.action", {
          action: "refresh"
        });
      } catch {}
      s()?.reloadIgnoringCache(), pn?.blur();
    }), ou(Nl => In = Nl, go), Fe(Br, _e(Dt, {
      get when() {
        return H() && !e.transient;
      },
      get children() {
        var Nl = ltp(),
          ml = Nl.firstChild;
        return Nl.addEventListener("click", vi), Dn(au => {
          var Hl = ln() ? "Remove bookmark" : "Bookmark this page",
            Vu = Ft.asClassName(ln() ? Oe.starFull : Oe.starEmpty);
          return Hl !== au.e && Bs(Nl, "title", au.e = Hl), Vu !== au.t && Ki(ml, au.t = Vu), au;
        }, {
          e: void 0,
          t: void 0
        }), Nl;
      }
    }), null), Fe(va, _e(Dt, {
      get when() {
        return it();
      },
      get fallback() {
        return (() => {
          var Nl = Etp();
          return Nl.addEventListener("click", () => {
            Be(!1), Ge(!0), setTimeout(() => {
              pn?.focus(), pn?.select();
            }, 0);
          }), Nl.addEventListener("mouseleave", () => {
            Be(!1);
          }), Nl.addEventListener("mouseenter", () => {
            Be(!0);
          }), Fe(Nl, _e(Dt, {
            get when() {
              return Wr(() => !!A())() && !y();
            },
            get children() {
              return ktp();
            }
          }), null), Fe(Nl, _e(Dt, {
            get when() {
              return Wr(() => !!H())() && y();
            },
            get children() {
              return [(() => {
                var ml = wtp();
                return ml.style.setProperty("position", "absolute"), ml.style.setProperty("left", "8px"), ml.style.setProperty("right", "8px"), ml.style.setProperty("transition", "opacity 0.1s ease"), Fe(ml, y), Dn(au => {
                  var Hl = Xe() ? 1 : 0,
                    Vu = Xe() ? "auto" : "none";
                  return Hl !== au.e && ((au.e = Hl) != null ? ml.style.setProperty("opacity", Hl) : ml.style.removeProperty("opacity")), Vu !== au.t && ((au.t = Vu) != null ? ml.style.setProperty("pointer-events", Vu) : ml.style.removeProperty("pointer-events")), au;
                }, {
                  e: void 0,
                  t: void 0
                }), ml;
              })(), (() => {
                var ml = Ctp();
                return ml.style.setProperty("display", "flex"), ml.style.setProperty("align-items", "center"), ml.style.setProperty("transition", "opacity 0.1s ease"), ml.style.setProperty("overflow", "hidden"), ml.style.setProperty("min-width", "0"), Fe(ml, () => {
                  const au = atp(y());
                  return [(() => {
                    var Hl = Itp();
                    return Fe(Hl, () => au.protocol), Hl;
                  })(), (() => {
                    var Hl = xtp();
                    return Fe(Hl, () => au.domain), Hl;
                  })(), _e(Dt, {
                    get when() {
                      return au.port;
                    },
                    get children() {
                      var Hl = Atp();
                      return Fe(Hl, () => au.port), Hl;
                    }
                  }), (() => {
                    var Hl = Rtp();
                    return Fe(Hl, () => au.path), Hl;
                  })()];
                }), Dn(au => {
                  var Hl = Xe() ? 0 : 1,
                    Vu = Xe() ? "none" : "auto";
                  return Hl !== au.e && ((au.e = Hl) != null ? ml.style.setProperty("opacity", Hl) : ml.style.removeProperty("opacity")), Vu !== au.t && ((au.t = Vu) != null ? ml.style.setProperty("pointer-events", Vu) : ml.style.removeProperty("pointer-events")), au;
                }, {
                  e: void 0,
                  t: void 0
                }), ml;
              })()];
            }
          }), null), Fe(Nl, _e(Dt, {
            get when() {
              return Wr(() => !H())() && !A();
            },
            get children() {
              return Ttp();
            }
          }), null), Nl;
        })();
      },
      get children() {
        return [(() => {
          var Nl = dtp(),
            ml = Nl.firstChild;
          ml.addEventListener("keydown", Hl => {
            const Vu = dt(),
              cp = Qe();
            if ((Hl.metaKey || Hl.ctrlKey) && Hl.key.toLowerCase() === "l") {
              Hl.preventDefault(), Hl.stopPropagation(), pn?.select();
              return;
            }
            if (Hl.key === "Escape") Hl.preventDefault(), Vu.length > 0 ? (x(Ue()), et([]), lt(-1), rt(-1)) : (Ge(!1), x(y()), pn?.blur(), s()?.focus());else if (Hl.key === "ArrowDown") {
              if (Vu.length > 0) {
                Hl.preventDefault();
                const Eu = cp < Vu.length - 1 ? cp + 1 : -1;
                lt(Eu), x(Eu === -1 ? Ue() : Vu[Eu].url);
              }
            } else if (Hl.key === "ArrowUp") {
              if (Vu.length > 0) {
                Hl.preventDefault();
                const Eu = cp <= -1 ? Vu.length - 1 : cp - 1;
                lt(Eu), x(Eu === -1 ? Ue() : Vu[Eu].url);
              }
            } else if (Hl.key === "Tab" && ht()) {
              Hl.preventDefault();
              const Eu = cp >= 0 ? Vu[cp] : Vu[0];
              Eu && (x(Eu.url), mt(Eu.url));
            } else if (Hl.key === "ArrowRight" && ht()) {
              const Eu = Hl.currentTarget;
              if (Eu.selectionStart === Eu.value.length) {
                Hl.preventDefault();
                const Bp = ht(),
                  Sv = E() + Bp;
                x(Sv), mt(Sv);
              }
            }
          }), ml.addEventListener("keypress", Hl => {
            if (Hl.key === "Enter") {
              const Vu = Qe(),
                cp = dt();
              if (Vu >= 0 && Vu < cp.length) {
                const Eu = cp[Vu];
                An(Eu.url);
              } else Jn();
              et([]), lt(-1), rt(-1), pn?.blur(), s()?.focus();
            }
          }), ml.addEventListener("blur", () => {
            Ge(!1), et([]), lt(-1), rt(-1), mt("");
          }), ml.addEventListener("focus", Hl => {
            Ge(!0), mt(Hl.currentTarget.value), Hl.currentTarget.select();
          }), ml.addEventListener("input", Hl => {
            Ge(!0);
            const Vu = Hl.currentTarget.value;
            x(Vu), mt(Vu);
          });
          var au = pn;
          return typeof au == "function" ? ou(au, ml) : pn = ml, Fe(Nl, _e(Dt, {
            get when() {
              return ht();
            },
            get children() {
              var Hl = utp(),
                Vu = Hl.firstChild,
                cp = Vu.nextSibling;
              return Fe(Vu, E), Fe(cp, ht), Hl;
            }
          }), null), Dn(() => ml.value = H() ? E() : ""), Nl;
        })(), _e(oj_, {
          isVisible: () => it() && dt().length > 0,
          suggestions: dt,
          selectedIndex: Qe,
          hoveredIndex: xe,
          query: Ue,
          onSelect: Nl => {
            An(Nl.url), et([]), lt(-1), rt(-1), pn?.blur();
          },
          onDeleteHistoryEntry: Nl => {
            r.removeHistoryEntry(Nl), Je(r.getHistory());
          },
          onHover: Nl => {
            rt(Nl);
          }
        })];
      }
    }), null), Fe(va, _e(Dt, {
      get when() {
        return A();
      },
      get children() {
        return htp();
      }
    }), null), Fe(Hn, _e(Dt, {
      when: Otp,
      get children() {
        var Nl = ptp(),
          ml = Nl.firstChild,
          au = ml.firstChild,
          Hl = ml.nextSibling,
          Vu = Hl.firstChild;
        return ml.addEventListener("click", Ha), Hl.addEventListener("click", () => {
          try {
            t.analyticsService.trackEvent("browser.toggleDevToolsClick");
          } catch {}
          s()?.toggleDevTools();
        }), Fe(Nl, _e(Ptp, {
          get url() {
            return y();
          },
          get isDev() {
            return !t.environmentService.isBuilt;
          },
          triggerClassName: "tool-button",
          get portalRoot() {
            return t.portalElement;
          },
          get zoomPercent() {
            return _c();
          },
          onZoomIn: Ss,
          onZoomOut: la,
          onZoomReset: xn,
          onTakeScreenshot: tp,
          onCaptureAreaScreenshot: () => {
            try {
              t.analyticsService.trackEvent("browser.toolbar.action", {
                action: "area_screenshot"
              });
            } catch {}
            ch();
          },
          onHardReload: () => {
            Nn();
            try {
              t.analyticsService.trackEvent("browser.toolbar.action", {
                action: "hard_reload"
              });
            } catch {}
            s()?.reloadIgnoringCache();
          },
          onCopyUrl: () => {
            try {
              t.analyticsService.trackEvent("browser.toolbar.action", {
                action: "copy_url"
              });
            } catch {}
            const cp = y();
            cp && t.clipboardService.writeText(cp);
          },
          onClearHistory: () => {
            try {
              t.analyticsService.trackEvent("browser.toolbar.action", {
                action: "clear_history"
              });
            } catch {}
            r.clearHistory(), t.notificationService.info("Browsing history cleared");
          },
          onClearCookies: J_,
          onClearCache: sk,
          onClearCertificates: ex
        }), null), Dn(cp => {
          var Eu = `tool-button blue ${q() && Y() ? "active" : ""}`,
            Bp = Ft.asClassName(Oe.inspect),
            Sv = `tool-button ${de() ? "blue active" : ""}`,
            MT = de() ? "Hide Console" : "Show Console",
            cm = Ft.asClassName(Oe.terminal);
          return Eu !== cp.e && Ki(ml, cp.e = Eu), Bp !== cp.t && Ki(au, cp.t = Bp), Sv !== cp.a && Ki(Hl, cp.a = Sv), MT !== cp.o && Bs(Hl, "title", cp.o = MT), cm !== cp.i && Ki(Vu, cp.i = cm), cp;
        }, {
          e: void 0,
          t: void 0,
          a: void 0,
          o: void 0,
          i: void 0
        }), Nl;
      }
    }), null), Fe(ir, _e(Dt, {
      get when() {
        return Wr(() => !e.transient)() && Xt().length > 0;
      },
      get children() {
        var Nl = ftp();
        return Fe(Nl, _e(V8, {
          scrollingDirection: "horizontal",
          style: {
            width: "100%",
            height: "100%"
          },
          innerContainerStyle: {
            height: "100%"
          },
          nonReactiveElementOptions: {
            verticalScrollbarSize: 0,
            horizontalScrollbarSize: 6
          },
          setScrollableRef: ml => si = ml,
          get children() {
            var ml = gtp();
            return ou(au => Dr = au, ml), Fe(ml, _e(FBt, {
              get each() {
                return Xt();
              },
              children: (au, Hl) => {
                const Vu = () => Hi() === Hl,
                  cp = () => Bn() === Hl;
                return (() => {
                  var Eu = Mtp(),
                    Bp = Eu.firstChild,
                    Sv = Bp.nextSibling,
                    MT = Sv.nextSibling;
                  return Eu.addEventListener("dragend", Ll), Eu.addEventListener("drop", ia), Eu.addEventListener("dragleave", pl), Eu.addEventListener("dragenter", Zc), Eu.addEventListener("dragover", cm => na(cm, Hl)), Eu.addEventListener("dragstart", cm => Kp(cm, Hl)), Eu.addEventListener("mouseleave", gh), Eu.addEventListener("mouseenter", cm => iu(cm, au())), Eu.addEventListener("contextmenu", cm => jo(cm, au())), Eu.addEventListener("mouseup", cm => oo(cm, au())), Eu.addEventListener("mousedown", cm => {
                    cm.button === 1 && cm.preventDefault();
                  }), Eu.addEventListener("click", cm => {
                    cr() ? (cm.preventDefault(), cm.stopPropagation()) : no(cm, au());
                  }), Bs(Eu, "draggable", !0), Bp.addEventListener("error", cm => {
                    const Aw = cm.target;
                    Aw.style.display = "none";
                    const bE = Aw.nextElementSibling;
                    bE && (bE.style.display = "flex");
                  }), Sv.style.setProperty("display", "none"), Fe(MT, () => au().customName || Llr(au().url, au().title, c())), Dn(cm => {
                    var Aw = `bookmark-item ${Vu() ? "dragging" : ""} ${cp() ? "drag-over-before" : ""}`,
                      bE = au().url,
                      nS = au().favicon,
                      iS = `bookmark-favicon-fallback ${Ft.asClassName(Oe.globe)}`;
                    return Aw !== cm.e && Ki(Eu, cm.e = Aw), bE !== cm.t && Bs(Eu, "title", cm.t = bE), nS !== cm.a && Bs(Bp, "src", cm.a = nS), iS !== cm.o && Ki(Sv, cm.o = iS), cm;
                  }, {
                    e: void 0,
                    t: void 0,
                    a: void 0,
                    o: void 0
                  }), Eu;
                })();
              }
            }), null), Fe(ml, _e(Dt, {
              get when() {
                return Bn() === Xt().length;
              },
              get children() {
                var au = mtp();
                return au.style.setProperty("position", "relative"), au.style.setProperty("width", "2px"), au.style.setProperty("height", "20px"), au.style.setProperty("background", "var(--vscode-focusBorder)"), au.style.setProperty("border-radius", "1px"), au.style.setProperty("flex-shrink", "0"), au.style.setProperty("margin-left", "-3px"), au.style.setProperty("animation", "dragIndicatorPulse 0.3s ease-in-out"), au;
              }
            }), null), ml;
          }
        })), Nl;
      }
    }), Ic), Ic.style.setProperty("display", "flex"), Ic.style.setProperty("flex", "1"), Ic.style.setProperty("overflow", "hidden"), ou(Ni, qh), qh.style.setProperty("flex", "1"), qh.style.setProperty("transition", "flex 0.2s ease-out"), Fe(qh, _e(XT, {
      get children() {
        return [_e(Gd, {
          get when() {
            return gt();
          },
          get children() {
            var Nl = vtp(),
              ml = Nl.firstChild,
              au = ml.firstChild,
              Hl = au.firstChild,
              Vu = au.nextSibling,
              cp = Vu.nextSibling,
              Eu = cp.nextSibling,
              Bp = Eu.firstChild,
              Sv = Bp.firstChild,
              MT = Sv.nextSibling,
              cm = Bp.nextSibling,
              Aw = cm.firstChild,
              bE = Aw.nextSibling,
              nS = cm.nextSibling,
              iS = nS.firstChild,
              Xf = iS.nextSibling,
              ok = nS.nextSibling,
              Zf = ok.firstChild,
              u_ = Zf.nextSibling,
              Wv = u_.firstChild,
              y_ = ok.nextSibling,
              tx = y_.firstChild,
              $1 = tx.nextSibling,
              tD = Eu.nextSibling,
              nD = tD.firstChild,
              WB = tD.nextSibling,
              OS = WB.firstChild,
              yE = OS.firstChild,
              O9 = OS.nextSibling,
              nM = O9.firstChild,
              rS = nM.nextSibling;
            return Fe(MT, () => gt()?.error), Fe(bE, () => gt()?.issuerName), Fe(Xf, () => gt()?.subjectName), Fe(u_, () => new Date(gt()?.validStart || 0).toLocaleDateString(), Wv), Fe(u_, () => new Date(gt()?.validExpiry || 0).toLocaleDateString(), null), Fe($1, () => gt()?.fingerprint), OS.addEventListener("click", () => {
              kt() || St(!tt());
            }), Fe(OS, _e(z$e, {
              get value() {
                return tt();
              },
              onChange: St,
              size: "small"
            }), yE), nM.addEventListener("click", async () => {
              const H1 = gt();
              if (H1) {
                bt(!0);
                try {
                  await s()?.rejectCertificate(H1.fingerprint), st(null), St(!1);
                } catch (SE) {
                  t.composerLogService.error("[BrowserEditor] Failed to reject certificate:", SE);
                } finally {
                  bt(!1);
                }
              }
            }), rS.addEventListener("click", async () => {
              const H1 = gt();
              if (H1) {
                bt(!0);
                try {
                  await s()?.acceptCertificate(H1.fingerprint, tt()), await new Promise(wP => setTimeout(wP, 100)), st(null), St(!1);
                  const SE = y();
                  SE && s()?.navigate(SE);
                } catch (SE) {
                  t.composerLogService.error("[BrowserEditor] Failed to accept certificate:", SE);
                } finally {
                  bt(!1);
                }
              }
            }), Fe(rS, () => kt() ? "Processing..." : "Trust Certificate"), Dn(H1 => {
              var SE = Ft.asClassName(Oe.shield),
                wP = Ft.asClassName(Oe.warningTwo),
                GB = kt(),
                Kd = kt();
              return SE !== H1.e && Ki(Hl, H1.e = SE), wP !== H1.t && Ki(nD, H1.t = wP), GB !== H1.a && (nM.disabled = H1.a = GB), Kd !== H1.o && (rS.disabled = H1.o = Kd), H1;
            }, {
              e: void 0,
              t: void 0,
              a: void 0,
              o: void 0
            }), Nl;
          }
        }), _e(Gd, {
          get when() {
            return A();
          },
          children: null
        })];
      }
    }), null), Fe(qh, _e(Dt, {
      get when() {
        return fe();
      },
      get children() {
        var Nl = _tp(),
          ml = Nl.firstChild;
        return Nl.addEventListener("wheel", ra), Nl.addEventListener("mousedown", ra), Nl.addEventListener("click", ra), ml.addEventListener("click", au => {
          au.stopPropagation();
        }), ml.addEventListener("mousedown", au => {
          au.stopPropagation();
        }), Fe(ml, _e(Ltp, {
          className: "browser-lock-take-control-button",
          icon: "pointer-arrow",
          variant: "ghost",
          onClick: Vo,
          children: "Take control"
        })), Dn(() => Nl.classList.toggle("feedback-active", !!Ce())), Nl;
      }
    }), null), Fe(qh, _e(Dt, {
      get when() {
        return Re();
      },
      get children() {
        var Nl = btp(),
          ml = Nl.firstChild,
          au = ml.nextSibling,
          Hl = au.firstChild;
        return Fe(au, Re, null), Nl;
      }
    }), null), Fe(qh, _e(Dt, {
      get when() {
        return ji();
      },
      get children() {
        var Nl = ytp(),
          ml = Nl.firstChild,
          au = ml.nextSibling,
          Hl = au.nextSibling;
        return Fe(au, Gi), Hl.addEventListener("click", bs), Dn(Vu => {
          var cp = !!Re(),
            Eu = Ft.asClassName(Oe.deviceMobile);
          return cp !== Vu.e && Nl.classList.toggle("below-recording", Vu.e = cp), Eu !== Vu.t && Ki(ml, Vu.t = Eu), Vu;
        }, {
          e: void 0,
          t: void 0
        }), Nl;
      }
    }), null), Dn(Nl => {
      var ml = !D(),
        au = Ft.asClassName(Oe.arrowLeft),
        Hl = !O(),
        Vu = Ft.asClassName(Oe.arrowRight),
        cp = `nav-refresh-icon ${Ft.asClassName(Oe.refresh)}`,
        Eu = G() ? "" : void 0;
      return ml !== Nl.e && (Ys.disabled = Nl.e = ml), au !== Nl.t && Ki(Xo, Nl.t = au), Hl !== Nl.a && (as.disabled = Nl.a = Hl), Vu !== Nl.o && Ki(Kl, Nl.o = Vu), cp !== Nl.i && Ki(go, Nl.i = cp), Eu !== Nl.n && Bs(qh, "data-loaded", Nl.n = Eu), Nl;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0
    }), ir;
  })();
  return (() => {
    var ir = Dtp();
    return ir.addEventListener("focusout", () => je(!1)), ir.addEventListener("focusin", () => je(!0)), Fe(ir, Gg, null), Fe(ir, _e(Ro, {}), null), ir;
  })();