function gI(t) {
  const e = ws(() => t.scrollable),
    n = ws(() => t.stableScrollable),
    i = e === void 0,
    r = e ?? kVe(n),
    s = new Pt();
  jn(() => {
    t.setScrollableRef?.(r), Zn(() => {
      t.setScrollableRef?.(void 0);
    });
  }), Zn(() => {
    i && r.dispose(), s.dispose();
  });
  const o = t.smoothScrollDuration;
  o && r.setSmoothScrollDuration(o);
  let a,
    l,
    c = {
      value: void 0
    };
  const u = al()?.ResizeObserver;
  let d = 0;
  const h = Hp(),
    p = ja(h, qTl),
    f = ee => {
      h.set(qTl, ee);
    },
    g = ja(h, $Tl),
    _ = ee => {
      h.set($Tl, ee);
    };
  let b, y;
  const S = () => {
      t.onlyShowScrollbarOnScroll && (_(!0), b && clearTimeout(b), b = window.setTimeout(() => {
        _(!1);
      }, 1e3)), t.onScroll?.();
    },
    k = vt(() => g() ? "is-scrolling" : "");
  Zn(() => {
    b && clearTimeout(b), y && clearTimeout(y);
  });
  const w = () => {
      h.set(Ovs, !0), y && clearTimeout(y), y = window.setTimeout(() => {
        h.set(Ovs, !1), y = void 0;
      }, 300);
    },
    T = (ee, te) => {
      if (!c.value) return;
      const ie = te?.block ?? "nearest",
        re = c.value.getBoundingClientRect(),
        se = ee.getBoundingClientRect(),
        oe = r.getCurrentScrollPosition().scrollTop,
        le = se.top - re.top + oe,
        ce = le + se.height,
        ae = re.height;
      let de;
      if (ie === "start") de = le;else if (ie === "end") de = ce - ae;else if (ie === "center") de = le - ae / 2 + se.height / 2;else {
        const pe = se.top < re.top,
          me = se.bottom > re.bottom;
        if (!pe && !me) return;
        pe ? de = le : de = ce - ae;
      }
      const ue = Math.max(0, r.getScrollHeight() - ae);
      de = Math.max(0, Math.min(de, ue)), r.setScrollPositionNow({
        scrollTop: de
      });
    };
  jn(() => {
    t.scrollingDirection === "vertical" ? f({
      display: "block",
      width: "100%",
      "min-height": "100%"
    }) : t.scrollingDirection === "horizontal" ? f({
      height: "100%",
      "min-width": "100%"
    }) : f(void 0);
  });
  const I = t.triggerOnHeightChange,
    A = ja(h, bMn),
    P = vt(() => {
      const ee = t.onScroll;
      return () => {
        if (!a) return;
        const te = A().scrollHeight;
        let ie = !0;
        te !== d ? (d = te, ie = I ?? !1) : N(), ie && ee && ee();
      };
    }),
    M = () => {
      if (!c.value) return !1;
      const {
          height: ee
        } = A(),
        {
          scrollHeight: te
        } = r.getScrollDimensions(),
        {
          scrollTop: ie
        } = r.getCurrentScrollPosition();
      return ie + ee >= te - 4;
    },
    N = () => {
      h.set(HTl, M());
    },
    O = () => {
      o ? r.setScrollPositionSmooth({
        scrollTop: r.getScrollHeight()
      }) : r.setScrollPositionNow({
        scrollTop: r.getScrollHeight()
      });
    };
  jn(q_(() => t.scrollToBottomTrigger, ee => {
    ee !== void 0 && t.autoScrollToBottom !== !1 && setTimeout(() => {
      O();
    }, 0);
  }));
  let U = 0;
  const j = new ei(),
    $ = 200,
    H = () => {
      if (j.clear(), !a) return;
      const ee = a.getBoundingClientRect(),
        te = A();
      (Math.abs(ee.height - te.scrollHeight) > 1 || Math.abs(ee.width - te.scrollWidth) > 1) && h.set(Fvs, {
        scrollWidth: ee.width,
        scrollHeight: ee.height
      });
    };
  Zn(() => {
    j.dispose();
  }), r.onScroll(ee => {
    if (P()(), S(), !!c.value && (ee.scrollTopChanged && (c.value.scrollTop = ee.scrollTop), ee.scrollLeftChanged && (c.value.scrollLeft = ee.scrollLeft), a && ee.scrollTopChanged)) {
      const te = Date.now();
      !j.value && te - U > $ && (U = te, j.value = H1(H, void 0, Qr(a)));
    }
  }, void 0, s), jn(q_(() => t.resetScrollable, () => {
    r.setScrollPositionNow({
      scrollLeft: 0,
      scrollTop: 0
    });
  })), jn(q_(() => t.resetScrollableSize, () => {
    if (!a) return;
    const ee = a.parentElement;
    if (!ee) return;
    const te = a.getBoundingClientRect(),
      ie = ee.getBoundingClientRect();
    r.setScrollDimensions({
      width: ie.width,
      height: ie.height,
      scrollWidth: te.width,
      scrollHeight: te.height
    }, !0);
  })), jn(() => {
    t.onlyShowScrollbarOnScroll && _(!1);
  }), tu(() => {
    const ee = new u(te => {
      const ie = te[0];
      if (!ie) return;
      const {
        width: re,
        height: se
      } = ie.contentRect;
      h.set(Fvs, {
        scrollWidth: re,
        scrollHeight: se
      });
    });
    if (a) {
      const te = a,
        ie = Nyt(te),
        re = Fvn(te);
      h.set(Fvs, {
        scrollWidth: ie,
        scrollHeight: re
      }), ee.observe(a);
    }
    Zn(() => {
      ee.disconnect();
    });
  });
  const W = ja(h, WTl),
    z = ee => {
      h.set(WTl, ee);
    };
  tu(() => {
    const ee = new IntersectionObserver(te => {
      const ie = te.at(-1)?.isIntersecting ?? !1;
      z(ie);
    }, {
      threshold: 0
    });
    l && ee.observe(l), Zn(() => {
      ee.disconnect();
    });
  }), tu(() => {
    const ee = new u(te => {
      for (const ie of te) {
        const {
            width: re,
            height: se
          } = ie.contentRect,
          oe = Math.round(re),
          le = Math.round(se);
        c.value && (t.scrollingDirection === "horizontal" ? c.value.style.width = `${oe}px` : t.scrollingDirection === "vertical" ? c.value.style.height = `${le}px` : (c.value.style.width = `${oe}px`, c.value.style.height = `${le}px`)), h.set(zTl, {
          width: re,
          height: se
        });
      }
    });
    if (l) {
      const te = Nyt(l),
        ie = Fvn(l);
      h.set(zTl, {
        width: te,
        height: ie
      }), ee.observe(l);
    }
    Zn(() => {
      ee.disconnect();
    });
  });
  const K = ja(h, GTl),
    G = ee => {
      h.set(GTl, ee);
    };
  jn(() => {
    if (W()) {
      r.setScrollDimensions(A(), !0), !K() && t.initialScrollPosition === "bottom" && (r.setScrollPositionNow({
        scrollTop: Number.MAX_SAFE_INTEGER
      }), G(!0));
      const ee = t.scrollToBottomOnContainerHeightChange ? M() : !1;
      t.scrollToBottomOnContainerHeightChange && ee && O();
    }
  }), tu(() => {
    let ee = !1;
    const te = new ei(),
      ie = new u(() => {
        if (!t.autoScrollToBottom) return;
        const re = h.get(HTl),
          se = h.get(Ovs);
        te.value = H1(() => {
          if (ee) return;
          N(), re && !se && O();
        });
      });
    a && ie.observe(a), Zn(() => {
      ee = !0, ie.disconnect(), te.dispose();
    });
  });
  const Y = vt(() => t.scrollingDirection === "both" ? {
      overflow: "hidden"
    } : t.scrollingDirection === "horizontal" ? {
      overflowX: "hidden",
      height: "100%"
    } : {
      overflowY: "hidden",
      width: "100%"
    }),
    Q = Pbt(() => Ie(V10, {
      suppressAutoScroll: w,
      scrollElementIntoView: T,
      get children() {
        var ee = RKf(),
          te = ee.firstChild;
        return td(ie => {
          c.value = ie, t.setScrollContainerRef?.(ie), ie && ie.addEventListener("scroll", () => {
            const re = r.getCurrentScrollPosition().scrollTop;
            ie.scrollTop !== re && r.setScrollPositionNow({
              scrollTop: ie.scrollTop
            });
          });
        }, ee), Sbe(ee, p1({
          get style() {
            return {
              ...Y(),
              ...t.contentStyle
            };
          }
        }, () => t.innerContainerDivProps), !1, !0), td(ie => {
          a = ie, t.setInnerContainerRef?.(ie);
        }, te), je(te, () => t.children), Wn(ie => {
          var re = {
              display: "inline-block",
              ...(p() ?? {}),
              ...(t.innerContainerStyle ?? {})
            },
            se = t.innerContainerClass;
          return ie.e = Ka(te, re, ie.e), se !== ie.t && Lr(te, ie.t = se), ie;
        }, {
          e: void 0,
          t: void 0
        }), ee;
      }
    }))(),
    X = new qQo(Q, {
      mouseWheelSmoothScroll: !1,
      ...(t.nonReactiveElementOptions ?? {})
    }, r);
  if (s.add(X), t.childStyle) for (const [ee, te] of Object.entries(t.childStyle)) {
    const ie = ee;
    X.getDomNode().style[ie] = te;
  }
  return jn(() => {
    t.disableScroll ? X.updateOptions({
      horizontal: oO.Hidden,
      vertical: oO.Hidden,
      handleMouseWheel: !1
    }) : X.updateOptions({
      horizontal: t.scrollingDirection === "horizontal" || t.scrollingDirection === "both" ? oO.Auto : void 0,
      vertical: t.scrollingDirection === "vertical" || t.scrollingDirection === "both" ? oO.Auto : void 0,
      handleMouseWheel: !0
    });
  }), jn(() => {
    t.disableAutoSizing || (t.scrollingDirection === "horizontal" ? (X.getDomNode().style.height = "100%", X.getDomNode().style.width = "unset") : t.scrollingDirection === "vertical" ? (X.getDomNode().style.width = "100%", X.getDomNode().style.height = "unset") : (X.getDomNode().style.width = "unset", X.getDomNode().style.height = "unset"));
  }), jn(() => {
    t.reactiveElementOptions && X.updateOptions(t.reactiveElementOptions);
  }), tu(() => {
    if (!l) return;
    const ee = DIr(l),
      te = Qr(l),
      ie = new Pt();
    let re,
      se = On(() => {}),
      oe,
      le;
    const ce = pe => {
        if (!re && l) {
          const me = f7t(l).top;
          re = WXd(te, () => {
            ae(me);
          });
        }
        se.dispose(), se = $l(() => {
          re && (re.dispose(), re = void 0);
        }, 1e3), oe = pe.pageY;
      },
      ae = pe => {
        if (oe === void 0 || !c.value) return;
        const me = oe - pe,
          be = c.value.getBoundingClientRect().height - 35,
          ge = 35;
        if (me < ge) {
          const _e = Math.max(-14, Math.floor(.3 * (me - ge))),
            Ee = r.getCurrentScrollPosition();
          r.setScrollPositionNow({
            scrollTop: Ee.scrollTop + _e
          });
        } else if (me > be) {
          const _e = Math.min(14, Math.floor(.3 * (me - be))),
            Ee = r.getCurrentScrollPosition();
          r.setScrollPositionNow({
            scrollTop: Ee.scrollTop + _e
          });
        }
      },
      de = () => {
        re && (re.dispose(), re = void 0), se.dispose(), oe = void 0;
      },
      ue = pe => {
        const me = pe.target;
        me && me instanceof Element && me.closest(".full-input-box") || (le && le.dispose(), le = new Pt(), le.add(si(ee, "mousemove", fe => {
          const be = ee.getSelection();
          be && !be.isCollapsed && ce(fe);
        })), le.add(si(ee, "mouseup", () => {
          le && (le.dispose(), le = void 0), de();
        })));
      };
    ie.add(si(l, "selectstart", ue)), Zn(() => {
      ie.dispose(), le && le.dispose(), re && re.dispose(), se.dispose();
    });
  }), (() => {
    var ee = PKf();
    return td(te => {
      l = te, t.setContainerRef?.(te);
    }, ee), je(ee, () => X.getDomNode()), Wn(te => {
      var ie = `scrollable-div-container ${t.class} ${t.onlyShowScrollbarOnHover ? "show-only-on-hover" : ""} ${t.onlyShowScrollbarOnScroll ? "show-only-on-scroll" : ""} ${t.roundedScrollbar ? "rounded-scrollbar" : ""} ${k()}`,
        re = {
          ...t.style
        };
      return ie !== te.e && Lr(ee, te.e = ie), te.t = Ka(ee, re, te.t), te;
    }, {
      e: void 0,
      t: void 0
    }), ee;
  })();
}
function Y10(t) {
  const e = fMn();
  return {
    forceIntegerValues: !1,
    smoothScrollDuration: 0,
    scheduleAtNextAnimationFrame: n => sT(e.window, n),
    stickyScrollVertical: t ? "down" : void 0
  };
}
function kVe(t) {
  return new S6e(Y10(t));
}