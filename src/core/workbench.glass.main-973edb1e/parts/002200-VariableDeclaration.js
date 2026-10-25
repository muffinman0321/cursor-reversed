const hl = () => (() => {
    var Fi = kYf(),
      Kn = Fi.firstChild,
      dr = Kn.firstChild,
      Gr = dr.firstChild,
      es = Gr.firstChild,
      Si = Gr.nextSibling,
      Bs = Si.firstChild,
      Cr = Si.nextSibling,
      Hr = Cr.firstChild,
      Us = dr.nextSibling,
      _o = Kn.nextSibling,
      Li = _o.firstChild;
    return Fi.style.setProperty("display", "flex"), Fi.style.setProperty("flex-direction", "column"), Fi.style.setProperty("height", "calc(100% - 2px)"), Gr.addEventListener("click", Hn), Si.addEventListener("click", Rn), Cr.addEventListener("click", () => {
      Et();
      try {
        e.analyticsService.trackEvent("browser.toolbar.action", {
          action: "refresh"
        });
      } catch {}
      s()?.reloadIgnoringCache(), bt?.blur();
    }), td(cr => It = cr, Hr), je(dr, Ie(Bt, {
      get when() {
        return N() && !t.transient;
      },
      get children() {
        var cr = uYf(),
          ar = cr.firstChild;
        return cr.addEventListener("click", Bn), Wn(Ki => {
          var _s = pt() ? "Remove bookmark" : "Bookmark this page",
            Hs = ni.asClassName(pt() ? yt.starFull : yt.starEmpty);
          return _s !== Ki.e && So(cr, "title", Ki.e = _s), Hs !== Ki.t && Lr(ar, Ki.t = Hs), Ki;
        }, {
          e: void 0,
          t: void 0
        }), cr;
      }
    }), null), je(Us, Ie(Bt, {
      get when() {
        return Ee();
      },
      get fallback() {
        return (() => {
          var cr = IYf();
          return cr.addEventListener("click", () => {
            Ce(!1), ye(!0), setTimeout(() => {
              bt?.focus(), bt?.select();
            }, 0);
          }), cr.addEventListener("mouseleave", () => {
            Ce(!1);
          }), cr.addEventListener("mouseenter", () => {
            Ce(!0);
          }), je(cr, Ie(Bt, {
            get when() {
              return Kr(() => !!w())() && !b();
            },
            get children() {
              return wYf();
            }
          }), null), je(cr, Ie(Bt, {
            get when() {
              return Kr(() => !!N())() && b();
            },
            get children() {
              return [(() => {
                var ar = CYf();
                return ar.style.setProperty("position", "absolute"), ar.style.setProperty("left", "8px"), ar.style.setProperty("right", "8px"), ar.style.setProperty("transition", "opacity 0.1s ease"), je(ar, b), Wn(Ki => {
                  var _s = Te() ? 1 : 0,
                    Hs = Te() ? "auto" : "none";
                  return _s !== Ki.e && ((Ki.e = _s) != null ? ar.style.setProperty("opacity", _s) : ar.style.removeProperty("opacity")), Hs !== Ki.t && ((Ki.t = Hs) != null ? ar.style.setProperty("pointer-events", Hs) : ar.style.removeProperty("pointer-events")), Ki;
                }, {
                  e: void 0,
                  t: void 0
                }), ar;
              })(), (() => {
                var ar = TYf();
                return ar.style.setProperty("display", "flex"), ar.style.setProperty("align-items", "center"), ar.style.setProperty("transition", "opacity 0.1s ease"), ar.style.setProperty("overflow", "hidden"), ar.style.setProperty("min-width", "0"), je(ar, () => {
                  const Ki = lYf(b());
                  return [(() => {
                    var _s = xYf();
                    return je(_s, () => Ki.protocol), _s;
                  })(), (() => {
                    var _s = AYf();
                    return je(_s, () => Ki.domain), _s;
                  })(), Ie(Bt, {
                    get when() {
                      return Ki.port;
                    },
                    get children() {
                      var _s = RYf();
                      return je(_s, () => Ki.port), _s;
                    }
                  }), (() => {
                    var _s = PYf();
                    return je(_s, () => Ki.path), _s;
                  })()];
                }), Wn(Ki => {
                  var _s = Te() ? 0 : 1,
                    Hs = Te() ? "none" : "auto";
                  return _s !== Ki.e && ((Ki.e = _s) != null ? ar.style.setProperty("opacity", _s) : ar.style.removeProperty("opacity")), Hs !== Ki.t && ((Ki.t = Hs) != null ? ar.style.setProperty("pointer-events", Hs) : ar.style.removeProperty("pointer-events")), Ki;
                }, {
                  e: void 0,
                  t: void 0
                }), ar;
              })()];
            }
          }), null), je(cr, Ie(Bt, {
            get when() {
              return Kr(() => !N())() && !w();
            },
            get children() {
              return EYf();
            }
          }), null), cr;
        })();
      },
      get children() {
        return [(() => {
          var cr = hYf(),
            ar = cr.firstChild;
          ar.addEventListener("keydown", _s => {
            const Hs = De(),
              Is = Me();
            if ((_s.metaKey || _s.ctrlKey) && _s.key.toLowerCase() === "l") {
              _s.preventDefault(), _s.stopPropagation(), bt?.select();
              return;
            }
            if (_s.key === "Escape") _s.preventDefault(), Hs.length > 0 ? (k(Le()), Re([]), Fe(-1), $e(-1)) : (ye(!1), k(b()), bt?.blur(), s()?.focus());else if (_s.key === "ArrowDown") {
              if (Hs.length > 0) {
                _s.preventDefault();
                const Ls = Is < Hs.length - 1 ? Is + 1 : -1;
                Fe(Ls), k(Ls === -1 ? Le() : Hs[Ls].url);
              }
            } else if (_s.key === "ArrowUp") {
              if (Hs.length > 0) {
                _s.preventDefault();
                const Ls = Is <= -1 ? Hs.length - 1 : Is - 1;
                Fe(Ls), k(Ls === -1 ? Le() : Hs[Ls].url);
              }
            } else if (_s.key === "Tab" && Oe()) {
              _s.preventDefault();
              const Ls = Is >= 0 ? Hs[Is] : Hs[0];
              Ls && (k(Ls.url), qe(Ls.url));
            } else if (_s.key === "ArrowRight" && Oe()) {
              const Ls = _s.currentTarget;
              if (Ls.selectionStart === Ls.value.length) {
                _s.preventDefault();
                const xa = Oe(),
                  pa = S() + xa;
                k(pa), qe(pa);
              }
            }
          }), ar.addEventListener("keypress", _s => {
            if (_s.key === "Enter") {
              const Hs = Me(),
                Is = De();
              if (Hs >= 0 && Hs < Is.length) {
                const Ls = Is[Hs];
                Xt(Ls.url);
              } else vn();
              Re([]), Fe(-1), $e(-1), bt?.blur(), s()?.focus();
            }
          }), ar.addEventListener("blur", () => {
            ye(!1), Re([]), Fe(-1), $e(-1), qe("");
          }), ar.addEventListener("focus", _s => {
            ye(!0), qe(_s.currentTarget.value), _s.currentTarget.select();
          }), ar.addEventListener("input", _s => {
            ye(!0);
            const Hs = _s.currentTarget.value;
            k(Hs), qe(Hs);
          });
          var Ki = bt;
          return typeof Ki == "function" ? td(Ki, ar) : bt = ar, je(cr, Ie(Bt, {
            get when() {
              return Oe();
            },
            get children() {
              var _s = dYf(),
                Hs = _s.firstChild,
                Is = Hs.nextSibling;
              return je(Hs, S), je(Is, Oe), _s;
            }
          }), null), Wn(() => ar.value = N() ? S() : ""), cr;
        })(), Ie(lS0, {
          isVisible: () => Ee() && De().length > 0,
          suggestions: De,
          selectedIndex: Me,
          hoveredIndex: we,
          query: Le,
          onSelect: cr => {
            Xt(cr.url), Re([]), Fe(-1), $e(-1), bt?.blur();
          },
          onDeleteHistoryEntry: cr => {
            r.removeHistoryEntry(cr), Pe(r.getHistory());
          },
          onHover: cr => {
            $e(cr);
          }
        })];
      }
    }), null), je(Us, Ie(Bt, {
      get when() {
        return w();
      },
      get children() {
        return pYf();
      }
    }), null), je(Kn, Ie(Bt, {
      when: FYf,
      get children() {
        var cr = mYf(),
          ar = cr.firstChild,
          Ki = ar.firstChild,
          _s = ar.nextSibling,
          Hs = _s.firstChild;
        return ar.addEventListener("click", Zs), _s.addEventListener("click", () => {
          try {
            e.analyticsService.trackEvent("browser.toggleDevToolsClick");
          } catch {}
          s()?.toggleDevTools();
        }), je(cr, Ie(NYf, {
          get url() {
            return b();
          },
          get isDev() {
            return !e.environmentService.isBuilt;
          },
          triggerClassName: "tool-button",
          get portalRoot() {
            return e.portalElement;
          },
          get zoomPercent() {
            return Mi();
          },
          onZoomIn: kn,
          onZoomOut: Di,
          onZoomReset: on,
          onTakeScreenshot: Yo,
          onCaptureAreaScreenshot: () => {
            try {
              e.analyticsService.trackEvent("browser.toolbar.action", {
                action: "area_screenshot"
              });
            } catch {}
            io();
          },
          onHardReload: () => {
            Et();
            try {
              e.analyticsService.trackEvent("browser.toolbar.action", {
                action: "hard_reload"
              });
            } catch {}
            s()?.reloadIgnoringCache();
          },
          onCopyUrl: () => {
            try {
              e.analyticsService.trackEvent("browser.toolbar.action", {
                action: "copy_url"
              });
            } catch {}
            const Is = b();
            Is && e.clipboardService.writeText(Is);
          },
          onClearHistory: () => {
            try {
              e.analyticsService.trackEvent("browser.toolbar.action", {
                action: "clear_history"
              });
            } catch {}
            r.clearHistory(), e.notificationService.info("Browsing history cleared");
          },
          onClearCookies: nc,
          onClearCache: wo,
          onClearCertificates: bl
        }), null), Wn(Is => {
          var Ls = `tool-button blue ${$() && W() ? "active" : ""}`,
            xa = ni.asClassName(yt.inspect),
            pa = `tool-button ${oe() ? "blue active" : ""}`,
            yl = oe() ? "Hide Console" : "Show Console",
            fr = ni.asClassName(yt.terminal);
          return Ls !== Is.e && Lr(ar, Is.e = Ls), xa !== Is.t && Lr(Ki, Is.t = xa), pa !== Is.a && Lr(_s, Is.a = pa), yl !== Is.o && So(_s, "title", Is.o = yl), fr !== Is.i && Lr(Hs, Is.i = fr), Is;
        }, {
          e: void 0,
          t: void 0,
          a: void 0,
          o: void 0,
          i: void 0
        }), cr;
      }
    }), null), je(Fi, Ie(Bt, {
      get when() {
        return Kr(() => !t.transient)() && ot().length > 0;
      },
      get children() {
        var cr = vYf();
        return je(cr, Ie(gI, {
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
          setScrollableRef: ar => en = ar,
          get children() {
            var ar = gYf();
            return td(Ki => In = Ki, ar), je(ar, Ie(dfn, {
              get each() {
                return ot();
              },
              children: (Ki, _s) => {
                const Hs = () => jt() === _s,
                  Is = () => Wt() === _s;
                return (() => {
                  var Ls = MYf(),
                    xa = Ls.firstChild,
                    pa = xa.nextSibling,
                    yl = pa.nextSibling;
                  return Ls.addEventListener("dragend", mo), Ls.addEventListener("drop", Jr), Ls.addEventListener("dragleave", zs), Ls.addEventListener("dragenter", gs), Ls.addEventListener("dragover", fr => Ji(fr, _s)), Ls.addEventListener("dragstart", fr => Wr(fr, _s)), Ls.addEventListener("mouseleave", As), Ls.addEventListener("mouseenter", fr => rs(fr, Ki())), Ls.addEventListener("contextmenu", fr => nr(fr, Ki())), Ls.addEventListener("mouseup", fr => vi(fr, Ki())), Ls.addEventListener("mousedown", fr => {
                    fr.button === 1 && fr.preventDefault();
                  }), Ls.addEventListener("click", fr => {
                    tn() ? (fr.preventDefault(), fr.stopPropagation()) : Hi(fr, Ki());
                  }), So(Ls, "draggable", !0), xa.addEventListener("error", fr => {
                    const Qa = fr.target;
                    Qa.style.display = "none";
                    const mc = Qa.nextElementSibling;
                    mc && (mc.style.display = "flex");
                  }), pa.style.setProperty("display", "none"), je(yl, () => Ki().customName || _Mi(Ki().url, Ki().title, l())), Wn(fr => {
                    var Qa = `bookmark-item ${Hs() ? "dragging" : ""} ${Is() ? "drag-over-before" : ""}`,
                      mc = Ki().url,
                      Fc = Ki().favicon,
                      ac = `bookmark-favicon-fallback ${ni.asClassName(yt.globe)}`;
                    return Qa !== fr.e && Lr(Ls, fr.e = Qa), mc !== fr.t && So(Ls, "title", fr.t = mc), Fc !== fr.a && So(xa, "src", fr.a = Fc), ac !== fr.o && Lr(pa, fr.o = ac), fr;
                  }, {
                    e: void 0,
                    t: void 0,
                    a: void 0,
                    o: void 0
                  }), Ls;
                })();
              }
            }), null), je(ar, Ie(Bt, {
              get when() {
                return Wt() === ot().length;
              },
              get children() {
                var Ki = fYf();
                return Ki.style.setProperty("position", "relative"), Ki.style.setProperty("width", "2px"), Ki.style.setProperty("height", "20px"), Ki.style.setProperty("background", "var(--vscode-focusBorder)"), Ki.style.setProperty("border-radius", "1px"), Ki.style.setProperty("flex-shrink", "0"), Ki.style.setProperty("margin-left", "-3px"), Ki.style.setProperty("animation", "dragIndicatorPulse 0.3s ease-in-out"), Ki;
              }
            }), null), ar;
          }
        })), cr;
      }
    }), _o), _o.style.setProperty("display", "flex"), _o.style.setProperty("flex", "1"), _o.style.setProperty("overflow", "hidden"), td(Gt, Li), Li.style.setProperty("flex", "1"), Li.style.setProperty("transition", "flex 0.2s ease-out"), je(Li, Ie(o2, {
      get children() {
        return [Ie(Up, {
          get when() {
            return ct();
          },
          get children() {
            var cr = _Yf(),
              ar = cr.firstChild,
              Ki = ar.firstChild,
              _s = Ki.firstChild,
              Hs = Ki.nextSibling,
              Is = Hs.nextSibling,
              Ls = Is.nextSibling,
              xa = Ls.firstChild,
              pa = xa.firstChild,
              yl = pa.nextSibling,
              fr = xa.nextSibling,
              Qa = fr.firstChild,
              mc = Qa.nextSibling,
              Fc = fr.nextSibling,
              ac = Fc.firstChild,
              Bu = ac.nextSibling,
              Qd = Fc.nextSibling,
              dd = Qd.firstChild,
              wd = dd.nextSibling,
              Zd = wd.firstChild,
              $h = Qd.nextSibling,
              eo = $h.firstChild,
              Vl = eo.nextSibling,
              Ms = Ls.nextSibling,
              da = Ms.firstChild,
              fl = Ms.nextSibling,
              ya = fl.firstChild,
              yc = ya.firstChild,
              jd = ya.nextSibling,
              Tm = jd.firstChild,
              Jd = Tm.nextSibling;
            return je(yl, () => ct()?.error), je(mc, () => ct()?.issuerName), je(Bu, () => ct()?.subjectName), je(wd, () => new Date(ct()?.validStart || 0).toLocaleDateString(), Zd), je(wd, () => new Date(ct()?.validExpiry || 0).toLocaleDateString(), null), je(Vl, () => ct()?.fingerprint), ya.addEventListener("click", () => {
              He() || lt(!xe());
            }), je(ya, Ie(eye, {
              get value() {
                return xe();
              },
              onChange: lt,
              size: "small"
            }), yc), Tm.addEventListener("click", async () => {
              const Hd = ct();
              if (Hd) {
                Ne(!0);
                try {
                  await s()?.rejectCertificate(Hd.fingerprint), ht(null), lt(!1);
                } catch (fm) {
                  e.composerLogService.error("[BrowserEditor] Failed to reject certificate:", fm);
                } finally {
                  Ne(!1);
                }
              }
            }), Jd.addEventListener("click", async () => {
              const Hd = ct();
              if (Hd) {
                Ne(!0);
                try {
                  await s()?.acceptCertificate(Hd.fingerprint, xe()), await new Promise(xf => setTimeout(xf, 100)), ht(null), lt(!1);
                  const fm = b();
                  fm && s()?.navigate(fm);
                } catch (fm) {
                  e.composerLogService.error("[BrowserEditor] Failed to accept certificate:", fm);
                } finally {
                  Ne(!1);
                }
              }
            }), je(Jd, () => He() ? "Processing..." : "Trust Certificate"), Wn(Hd => {
              var fm = ni.asClassName(yt.shield),
                xf = ni.asClassName(yt.warningTwo),
                C_ = He(),
                bo = He();
              return fm !== Hd.e && Lr(_s, Hd.e = fm), xf !== Hd.t && Lr(da, Hd.t = xf), C_ !== Hd.a && (Tm.disabled = Hd.a = C_), bo !== Hd.o && (Jd.disabled = Hd.o = bo), Hd;
            }, {
              e: void 0,
              t: void 0,
              a: void 0,
              o: void 0
            }), cr;
          }
        }), Ie(Up, {
          get when() {
            return w();
          },
          children: null
        })];
      }
    }), null), je(Li, Ie(Bt, {
      get when() {
        return ce();
      },
      get children() {
        var cr = bYf(),
          ar = cr.firstChild;
        return cr.addEventListener("wheel", Ai), cr.addEventListener("mousedown", Ai), cr.addEventListener("click", Ai), ar.addEventListener("click", Ki => {
          Ki.stopPropagation();
        }), ar.addEventListener("mousedown", Ki => {
          Ki.stopPropagation();
        }), je(ar, Ie(LYf, {
          className: "browser-lock-take-control-button",
          icon: "pointer-arrow",
          variant: "ghost",
          onClick: Ci,
          children: "Take control"
        })), Wn(() => cr.classList.toggle("feedback-active", !!de())), cr;
      }
    }), null), je(Li, Ie(Bt, {
      get when() {
        return me();
      },
      get children() {
        var cr = yYf(),
          ar = cr.firstChild,
          Ki = ar.nextSibling,
          _s = Ki.firstChild;
        return je(Ki, me, null), cr;
      }
    }), null), je(Li, Ie(Bt, {
      get when() {
        return $n();
      },
      get children() {
        var cr = SYf(),
          ar = cr.firstChild,
          Ki = ar.nextSibling,
          _s = Ki.nextSibling;
        return je(Ki, Gn), _s.addEventListener("click", Ei), Wn(Hs => {
          var Is = !!me(),
            Ls = ni.asClassName(yt.deviceMobile);
          return Is !== Hs.e && cr.classList.toggle("below-recording", Hs.e = Is), Ls !== Hs.t && Lr(ar, Hs.t = Ls), Hs;
        }, {
          e: void 0,
          t: void 0
        }), cr;
      }
    }), null), Wn(cr => {
      var ar = !I(),
        Ki = ni.asClassName(yt.arrowLeft),
        _s = !P(),
        Hs = ni.asClassName(yt.arrowRight),
        Is = `nav-refresh-icon ${ni.asClassName(yt.refresh)}`,
        Ls = U() ? "" : void 0;
      return ar !== cr.e && (Gr.disabled = cr.e = ar), Ki !== cr.t && Lr(es, cr.t = Ki), _s !== cr.a && (Si.disabled = cr.a = _s), Hs !== cr.o && Lr(Bs, cr.o = Hs), Is !== cr.i && Lr(Hr, cr.i = Is), Ls !== cr.n && So(Li, "data-loaded", cr.n = Ls), cr;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0
    }), Fi;
  })();
  return (() => {
    var Fi = DYf();
    return Fi.addEventListener("focusout", () => _e(!1)), Fi.addEventListener("focusin", () => _e(!0)), je(Fi, hl, null), je(Fi, Ie(Or, {}), null), Fi;
  })();