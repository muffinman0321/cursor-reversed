function xlr(e) {
  const t = xr(),
    n = Ug(),
    [i, r, s] = yae(),
    [o, a] = $t(null),
    c = $a(n, o9o),
    l = x => {
      n.set(o9o, x);
    },
    u = $a(n, a9o),
    h = x => {
      n.set(a9o, x);
    };
  let p,
    g = [];
  const f = () => {
      p !== void 0 && (t.window.clearTimeout(p), p = void 0);
    },
    v = x => {
      if (!x.isConnected) return !1;
      const A = x.getBoundingClientRect();
      return Number.isFinite(A.left) && Number.isFinite(A.top) && Number.isFinite(A.right) && Number.isFinite(A.bottom) && (A.width > 0 || A.height > 0);
    },
    b = (x, A) => {
      let M, D, L;
      typeof x == "object" && "target" in x ? (M = x.target, D = x.content, L = x.width) : (M = x, D = A), f();
      const O = () => {
          if (!v(M)) {
            y();
            return;
          }
          const H = M.getBoundingClientRect(),
            B = e?.position ?? Al.LEFT,
            G = typeof B == "function" ? B() : B,
            j = e?.anchorAlignment ?? "center",
            q = e?.offsetY ?? 0;
          let z = 0,
            Y = 0;
          switch (G) {
            case Al.LEFT:
              z = H.left - 4, Y = H.top + H.height / 2;
              break;
            case Al.RIGHT:
              z = H.right + 4, Y = H.top + H.height / 2;
              break;
            case Al.ABOVE:
              j === "start" ? z = H.left : j === "end" ? z = H.right : z = H.left + H.width / 2, Y = H.top + q;
              break;
            case Al.BELOW:
              j === "start" ? z = H.left : j === "end" ? z = H.right : z = H.left + H.width / 2, Y = H.bottom + q;
              break;
          }
          r({
            x: z,
            y: Y
          }), a(D), l(M), h(L ?? e?.width);
        },
        F = e?.delay ?? 0;
      F > 0 ? p = t.window.setTimeout(O, F) : O();
    },
    y = () => {
      f(), s(), a(null), l(null), h(void 0), g.forEach(x => x.dispose()), g.length = 0;
    };
  Rn(() => {
    y();
  }), sn(() => {
    const x = c(),
      A = i();
    !x || !A || v(x) || y();
  });
  const w = x => {
    const A = e?.anchorAlignment ?? "center";
    switch (x) {
      case Al.LEFT:
        return "right";
      case Al.RIGHT:
        return "left";
      case Al.ABOVE:
        return A === "start" ? "bottom-left" : A === "end" ? "bottom-right" : "bottom";
      case Al.BELOW:
        return A === "start" ? "top-left" : A === "end" ? "top-right" : "top";
      default:
        return "left";
    }
  };
  return {
    showMenuHover: b,
    hideMenuHover: y,
    MenuHoverPortal: () => {
      const x = () => {
          const M = e?.position ?? Al.LEFT;
          return typeof M == "function" ? M() : M;
        },
        A = He(() => {
          if (!i()) return "left";
          const D = x();
          return w(D);
        });
      return _e(Dt, {
        get when() {
          return Wr(() => !!(i() && o()))() && c();
        },
        get children() {
          return _e(y0t, {
            get mount() {
              return t.portalElement;
            },
            get children() {
              return _e(r8n, {
                get position() {
                  return i();
                },
                close: y,
                width: "auto",
                get anchor() {
                  return A();
                },
                nonBlockingRoot: null,
                nonBlockingDirection: "vertical",
                animationType: "fade",
                zIndexModifier: 2,
                shouldMountInPortal: !1,
                get style() {
                  return {
                    "border-radius": "6px",
                    padding: "0px",
                    "background-color": "transparent",
                    border: "none",
                    "box-shadow": "0 2px 8px var(--vscode-widget-shadow)",
                    "max-width": e?.compact === !1 ? "700px" : "400px",
                    "font-size": e?.compact === !1 ? "13px" : "12px",
                    "line-height": e?.compact === !1 ? "19px" : "16px"
                  };
                },
                class: "workbench-hover-container composer-thinking-hover-tooltip",
                get children() {
                  return _e(Dt, {
                    get when() {
                      return typeof o() == "string";
                    },
                    get fallback() {
                      return _e(Dt, {
                        get when() {
                          return o() instanceof HTMLElement;
                        },
                        get fallback() {
                          return _e(Dt, {
                            get when() {
                              return typeof o() == "function";
                            },
                            get fallback() {
                              return (() => {
                                var M = Alr();
                                return Fe(M, o), Dn(D => (D = u() ?? void 0) != null ? M.style.setProperty("width", D) : M.style.removeProperty("width")), M;
                              })();
                            },
                            get children() {
                              var M = Iep();
                              return ou(D => {
                                sn(() => {
                                  const L = o();
                                  if (typeof L == "function") {
                                    D.replaceChildren(), g.forEach(H => H.dispose()), g.length = 0;
                                    const O = document.createElement("div");
                                    O.classList.add("hover-contents");
                                    const F = u();
                                    F && (O.style.width = F), g.push(IS(L, O, t.instantiationService)), D.appendChild(O);
                                  }
                                });
                              }, M), M;
                            }
                          });
                        },
                        get children() {
                          var M = Alr();
                          return ou(D => {
                            sn(() => {
                              const L = o();
                              D.replaceChildren(), L instanceof HTMLElement && D.appendChild(L);
                            });
                          }, M), Dn(D => (D = u() ?? void 0) != null ? M.style.setProperty("width", D) : M.style.removeProperty("width")), M;
                        }
                      });
                    },
                    get children() {
                      var M = Alr();
                      return Fe(M, o), Dn(D => (D = u() ?? void 0) != null ? M.style.setProperty("width", D) : M.style.removeProperty("width")), M;
                    }
                  });
                }
              });
            }
          });
        }
      });
    }
  };
}
var Alr,
  Iep,
  o9o,
  a9o,
  c9o = W({
    "useMenuHover.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), Ve(), Rb(), _0(), b_(), Sae(), s8n(), Alr = Et("<div class=hover-contents>"), Iep = Et("<div>"), o9o = To(null), a9o = To(void 0);
    }
  });
function BF(e, t, n = globalThis) {
  const i = n.requestAnimationFrame(s => {
      e(s), r.dispose();
    }),
    r = en(() => {
      n.cancelAnimationFrame(i), t?.delete(r);
    });
  return t?.add(r), r;
}
var JZ = W({
  "async.js"() {
    "use strict";

    I(), we();
  }
});
function $G_(e) {
  const t = {
    get suppressAutoScroll() {
      return e.suppressAutoScroll;
    },
    get scrollElementIntoView() {
      return e.scrollElementIntoView;
    }
  };
  return _e(xep.Provider, {
    value: t,
    get children() {
      return e.children;
    }
  });
}
var xep,
  HG_ = W({
    "scrollableContext.js"() {
      "use strict";

      I(), Ve(), ti(), xep = pR();
    }
  }),
  Aep = W({
    "scrollableDiv.css"() {}
  });
function V8(e) {
  const t = yr(() => e.scrollable),
    n = yr(() => e.stableScrollable),
    i = t === void 0,
    r = t ?? o8n(n),
    s = new We();
  sn(() => {
    e.setScrollableRef?.(r), Rn(() => {
      e.setScrollableRef?.(void 0);
    });
  }), Rn(() => {
    i && r.dispose(), s.dispose();
  });
  const o = e.smoothScrollDuration;
  o && r.setSmoothScrollDuration(o);
  let a,
    c,
    l = {
      value: void 0
    };
  const u = ua()?.ResizeObserver;
  let h = 0;
  const p = Ug(),
    g = $a(p, p9o),
    f = ne => {
      p.set(p9o, ne);
    },
    v = $a(p, l9o),
    b = ne => {
      p.set(l9o, ne);
    };
  let y, w;
  const E = () => {
      e.onlyShowScrollbarOnScroll && (b(!0), y && clearTimeout(y), y = window.setTimeout(() => {
        b(!1);
      }, 1e3)), e.onScroll?.();
    },
    x = He(() => v() ? "is-scrolling" : "");
  Rn(() => {
    y && clearTimeout(y), w && clearTimeout(w);
  });
  const A = () => {
      p.set(Rlr, !0), w && clearTimeout(w), w = window.setTimeout(() => {
        p.set(Rlr, !1), w = void 0;
      }, 300);
    },
    M = (ne, oe) => {
      if (!l.value) return;
      const ce = oe?.block ?? "nearest",
        le = l.value.getBoundingClientRect(),
        ue = ne.getBoundingClientRect(),
        de = r.getCurrentScrollPosition().scrollTop,
        pe = ue.top - le.top + de,
        fe = pe + ue.height,
        me = le.height;
      let Ce;
      if (ce === "start") Ce = pe;else if (ce === "end") Ce = fe - me;else if (ce === "center") Ce = pe - me / 2 + ue.height / 2;else {
        const ke = ue.top < le.top,
          Re = ue.bottom > le.bottom;
        if (!ke && !Re) return;
        ke ? Ce = pe : Ce = fe - me;
      }
      const ye = Math.max(0, r.getScrollHeight() - me);
      Ce = Math.max(0, Math.min(Ce, ye)), r.setScrollPositionNow({
        scrollTop: Ce
      });
    };
  sn(() => {
    e.scrollingDirection === "vertical" ? f({
      display: "block",
      width: "100%",
      "min-height": "100%"
    }) : e.scrollingDirection === "horizontal" ? f({
      height: "100%",
      "min-width": "100%"
    }) : f(void 0);
  });
  const D = e.triggerOnHeightChange,
    L = $a(p, pXt),
    O = He(() => {
      const ne = e.onScroll;
      return () => {
        if (!a) return;
        const oe = L().scrollHeight;
        let ce = !0;
        oe !== h ? (h = oe, ce = D ?? !1) : H(), ce && ne && ne();
      };
    }),
    F = () => {
      if (!l.value) return !1;
      const {
          height: ne
        } = L(),
        {
          scrollHeight: oe
        } = r.getScrollDimensions(),
        {
          scrollTop: ce
        } = r.getCurrentScrollPosition();
      return ce + ne >= oe - 4;
    },
    H = () => {
      p.set(u9o, F());
    },
    B = () => {
      o ? r.setScrollPositionSmooth({
        scrollTop: r.getScrollHeight()
      }) : r.setScrollPositionNow({
        scrollTop: r.getScrollHeight()
      });
    };
  sn(xv(() => e.scrollToBottomTrigger, ne => {
    ne !== void 0 && e.autoScrollToBottom !== !1 && setTimeout(() => {
      B();
    }, 0);
  }));
  let G = 0;
  const j = new on(),
    q = 200,
    z = () => {
      if (j.clear(), !a) return;
      const ne = a.getBoundingClientRect(),
        oe = L();
      (Math.abs(ne.height - oe.scrollHeight) > 1 || Math.abs(ne.width - oe.scrollWidth) > 1) && p.set(Mlr, {
        scrollWidth: ne.width,
        scrollHeight: ne.height
      });
    };
  Rn(() => {
    j.dispose();
  }), r.onScroll(ne => {
    if (O()(), E(), !!l.value && (ne.scrollTopChanged && (l.value.scrollTop = ne.scrollTop), ne.scrollLeftChanged && (l.value.scrollLeft = ne.scrollLeft), a && ne.scrollTopChanged)) {
      const oe = Date.now();
      !j.value && oe - G > q && (G = oe, j.value = BF(z, void 0, Ii(a)));
    }
  }, void 0, s), sn(xv(() => e.resetScrollable, () => {
    r.setScrollPositionNow({
      scrollLeft: 0,
      scrollTop: 0
    });
  })), sn(xv(() => e.resetScrollableSize, () => {
    if (!a) return;
    const ne = a.parentElement;
    if (!ne) return;
    const oe = a.getBoundingClientRect(),
      ce = ne.getBoundingClientRect();
    r.setScrollDimensions({
      width: ce.width,
      height: ce.height,
      scrollWidth: oe.width,
      scrollHeight: oe.height
    }, !0);
  })), sn(() => {
    e.onlyShowScrollbarOnScroll && b(!1);
  }), il(() => {
    const ne = new u(oe => {
      const ce = oe[0];
      if (!ce) return;
      const {
        width: le,
        height: ue
      } = ce.contentRect;
      p.set(Mlr, {
        scrollWidth: le,
        scrollHeight: ue
      });
    });
    if (a) {
      const oe = a,
        ce = y9e(oe),
        le = Pgt(oe);
      p.set(Mlr, {
        scrollWidth: ce,
        scrollHeight: le
      }), ne.observe(a);
    }
    Rn(() => {
      ne.disconnect();
    });
  });
  const Y = $a(p, d9o),
    Z = ne => {
      p.set(d9o, ne);
    };
  il(() => {
    const ne = new IntersectionObserver(oe => {
      const ce = oe.at(-1)?.isIntersecting ?? !1;
      Z(ce);
    }, {
      threshold: 0
    });
    c && ne.observe(c), Rn(() => {
      ne.disconnect();
    });
  }), il(() => {
    const ne = new u(oe => {
      for (const ce of oe) {
        const {
            width: le,
            height: ue
          } = ce.contentRect,
          de = Math.round(le),
          pe = Math.round(ue);
        l.value && (e.scrollingDirection === "horizontal" ? l.value.style.width = `${de}px` : e.scrollingDirection === "vertical" ? l.value.style.height = `${pe}px` : (l.value.style.width = `${de}px`, l.value.style.height = `${pe}px`)), p.set(m9o, {
          width: le,
          height: ue
        });
      }
    });
    if (c) {
      const oe = y9e(c),
        ce = Pgt(c);
      p.set(m9o, {
        width: oe,
        height: ce
      }), ne.observe(c);
    }
    Rn(() => {
      ne.disconnect();
    });
  });
  const X = $a(p, h9o),
    K = ne => {
      p.set(h9o, ne);
    };
  sn(() => {
    if (Y()) {
      r.setScrollDimensions(L(), !0), !X() && e.initialScrollPosition === "bottom" && (r.setScrollPositionNow({
        scrollTop: Number.MAX_SAFE_INTEGER
      }), K(!0));
      const ne = e.scrollToBottomOnContainerHeightChange ? F() : !1;
      e.scrollToBottomOnContainerHeightChange && ne && B();
    }
  }), il(() => {
    let ne = !1;
    const oe = new on(),
      ce = new u(() => {
        if (!e.autoScrollToBottom) return;
        const le = p.get(u9o),
          ue = p.get(Rlr);
        oe.value = BF(() => {
          if (ne) return;
          H(), le && !ue && B();
        });
      });
    a && ce.observe(a), Rn(() => {
      ne = !0, ce.disconnect(), oe.dispose();
    });
  });
  const Q = He(() => e.scrollingDirection === "both" ? {
      overflow: "hidden"
    } : e.scrollingDirection === "horizontal" ? {
      overflowX: "hidden",
      height: "100%"
    } : {
      overflowY: "hidden",
      width: "100%"
    }),
    te = YYe(() => _e($G_, {
      suppressAutoScroll: A,
      scrollElementIntoView: M,
      get children() {
        var ne = Rep(),
          oe = ne.firstChild;
        return ou(ce => {
          l.value = ce, e.setScrollContainerRef?.(ce), ce && ce.addEventListener("scroll", () => {
            const le = r.getCurrentScrollPosition().scrollTop;
            ce.scrollTop !== le && r.setScrollPositionNow({
              scrollTop: ce.scrollTop
            });
          });
        }, ne), Boe(ne, Fk({
          get style() {
            return {
              ...Q(),
              ...e.contentStyle
            };
          }
        }, () => e.innerContainerDivProps), !1, !0), ou(ce => {
          a = ce, e.setInnerContainerRef?.(ce);
        }, oe), Fe(oe, () => e.children), Dn(ce => {
          var le = {
              display: "inline-block",
              ...(g() ?? {}),
              ...(e.innerContainerStyle ?? {})
            },
            ue = e.innerContainerClass;
          return ce.e = Oa(oe, le, ce.e), ue !== ce.t && Ki(oe, ce.t = ue), ce;
        }, {
          e: void 0,
          t: void 0
        }), ne;
      }
    }))(),
    ee = new Sls(te, {
      mouseWheelSmoothScroll: !1,
      ...(e.nonReactiveElementOptions ?? {})
    }, r);
  if (s.add(ee), e.childStyle) for (const [ne, oe] of Object.entries(e.childStyle)) {
    const ce = ne;
    ee.getDomNode().style[ce] = oe;
  }
  return sn(() => {
    e.disableScroll ? ee.updateOptions({
      horizontal: u1.Hidden,
      vertical: u1.Hidden,
      handleMouseWheel: !1
    }) : ee.updateOptions({
      horizontal: e.scrollingDirection === "horizontal" || e.scrollingDirection === "both" ? u1.Auto : void 0,
      vertical: e.scrollingDirection === "vertical" || e.scrollingDirection === "both" ? u1.Auto : void 0,
      handleMouseWheel: !0
    });
  }), sn(() => {
    e.disableAutoSizing || (e.scrollingDirection === "horizontal" ? (ee.getDomNode().style.height = "100%", ee.getDomNode().style.width = "unset") : e.scrollingDirection === "vertical" ? (ee.getDomNode().style.width = "100%", ee.getDomNode().style.height = "unset") : (ee.getDomNode().style.width = "unset", ee.getDomNode().style.height = "unset"));
  }), sn(() => {
    e.reactiveElementOptions && ee.updateOptions(e.reactiveElementOptions);
  }), il(() => {
    if (!c) return;
    const ne = HSi(c),
      oe = Ii(c),
      ce = new We();
    let le,
      ue = en(() => {}),
      de,
      pe;
    const fe = ke => {
        if (!le && c) {
          const Re = Dgt(c).top;
          le = u$c(oe, () => {
            me(Re);
          });
        }
        ue.dispose(), ue = nl(() => {
          le && (le.dispose(), le = void 0);
        }, 1e3), de = ke.pageY;
      },
      me = ke => {
        if (de === void 0 || !l.value) return;
        const Re = de - ke,
          Ke = l.value.getBoundingClientRect().height - 35,
          qe = 35;
        if (Re < qe) {
          const je = Math.max(-14, Math.floor(.3 * (Re - qe))),
            it = r.getCurrentScrollPosition();
          r.setScrollPositionNow({
            scrollTop: it.scrollTop + je
          });
        } else if (Re > Ke) {
          const je = Math.min(14, Math.floor(.3 * (Re - Ke))),
            it = r.getCurrentScrollPosition();
          r.setScrollPositionNow({
            scrollTop: it.scrollTop + je
          });
        }
      },
      Ce = () => {
        le && (le.dispose(), le = void 0), ue.dispose(), de = void 0;
      },
      ye = ke => {
        const Re = ke.target;
        Re && Re instanceof Element && Re.closest(".full-input-box") || (pe && pe.dispose(), pe = new We(), pe.add(Yt(ne, "mousemove", Ne => {
          const Ke = ne.getSelection();
          Ke && !Ke.isCollapsed && fe(Ne);
        })), pe.add(Yt(ne, "mouseup", () => {
          pe && (pe.dispose(), pe = void 0), Ce();
        })));
      };
    ce.add(Yt(c, "selectstart", ye)), Rn(() => {
      ce.dispose(), pe && pe.dispose(), le && le.dispose(), ue.dispose();
    });
  }), (() => {
    var ne = Mep();
    return ou(oe => {
      c = oe, e.setContainerRef?.(oe);
    }, ne), Fe(ne, () => ee.getDomNode()), Dn(oe => {
      var ce = `scrollable-div-container ${e.class} ${e.onlyShowScrollbarOnHover ? "show-only-on-hover" : ""} ${e.onlyShowScrollbarOnScroll ? "show-only-on-scroll" : ""} ${e.roundedScrollbar ? "rounded-scrollbar" : ""} ${x()}`,
        le = {
          ...e.style
        };
      return ce !== oe.e && Ki(ne, oe.e = ce), oe.t = Oa(ne, le, oe.t), oe;
    }, {
      e: void 0,
      t: void 0
    }), ne;
  })();
}
function WG_(e) {
  const t = pEt();
  return {
    forceIntegerValues: !1,
    smoothScrollDuration: 0,
    scheduleAtNextAnimationFrame: n => E_(t.window, n),
    stickyScrollVertical: e ? "down" : void 0
  };
}
function o8n(e) {
  return new cve(WG_(e));
}