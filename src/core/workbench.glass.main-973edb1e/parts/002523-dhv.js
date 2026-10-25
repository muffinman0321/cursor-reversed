function dhv(t) {
  const e = async () => {
      if (!t.hasGitContextProvider()) return !1;
      const s = await t.getGitStatusRaw();
      return s ? s.split(`
`).filter(a => a.length > 0).some(a => a[0] !== " " && a[0] !== "?") : !1;
    },
    {
      value: n,
      isLoading: i,
      refetch: r
    } = MVl({
      cacheKey: "git:stagedChanges",
      fetchValue: e,
      defaultValue: !1,
      onInvalidate: () => t.onDidRunGitStatus(() => {
        r();
      })
    });
  return {
    hasStagedChanges: n,
    isLoading: i
  };
}
var hhv = L({
    "useCachedStagedChanges.js"() {
      "use strict";

      E(), DVl();
    }
  }),
  phv,
  mhv,
  fhv,
  ghv,
  vhv = L({
    "editorBugbotAnalyticsUtils.js"() {
      "use strict";

      E(), phv = t => {
        t.analyticsService.trackEvent("bug_bot.fix_ide_bug_sidebar", void 0);
      }, mhv = (t, e) => {
        t.analyticsService.trackEvent("bug_bot.fix_in_cursor", e);
      }, fhv = (t, e) => {
        t.analyticsService.trackEvent("bug_bot.dismiss_ide_bug_sidebar", e);
      }, ghv = t => {
        t.analyticsService.trackEvent("bug_bot.fix_all_ide_bugs_sidebar", void 0);
      };
    }
  }),
  Kmw = L({
    "circularProgressIndicator.css"() {}
  });
function _hv(t) {
  const n = 2 * Math.PI * 6,
    i = vt(() => {
      const r = n - n * t.progress / 100;
      return Math.max(0, Math.min(n, r));
    });
  return (() => {
    var r = bhv(),
      s = r.firstChild,
      o = s.nextSibling;
    return r.style.setProperty("transform", "rotate(-90deg)"), r.style.setProperty("display", "block"), o.style.setProperty("transition", "stroke-dashoffset 0.2s ease"), Wn(a => {
      var l = `circular-progress-indicator ${t.class || ""}`,
        c = n.toString(),
        u = i();
      return l !== a.e && So(r, "class", a.e = l), c !== a.t && So(o, "stroke-dasharray", a.t = c), u !== a.a && So(o, "stroke-dashoffset", a.a = u), a;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), r;
  })();
}
var bhv,
  yhv = L({
    "circularProgressIndicator.js"() {
      "use strict";

      E(), ut(), ut(), ut(), _i(), Kmw(), bhv = Ct('<svg width=14 height=14 viewBox="0 0 14 14"><circle cx=7 cy=7 r=6 fill=none stroke=currentColor stroke-width=1.5 opacity=0.25></circle><circle cx=7 cy=7 r=6 fill=none stroke=currentColor stroke-width=2 stroke-linecap=round>');
    }
  }),
  Ymw = L({
    "editorBugbotRunButton.css"() {}
  }),
  Xmw = L({
    "editorBugbotPane.css"() {}
  }),
  Qmw = L({
    "editorBugbotRunButtonDropdown.css"() {}
  });
function NVl(t) {
  return (() => {
    var e = khv(),
      n = e.firstChild,
      i = n.nextSibling;
    return e.addEventListener("mousedown", r => t.onMouseDown?.(r)), je(n, () => t.text), Wn(r => {
      var s = t.disabled,
        o = ni.asClassName(yt.chevronDown);
      return s !== r.e && (e.disabled = r.e = s), o !== r.t && Lr(i, r.t = o), r;
    }, {
      e: void 0,
      t: void 0
    }), e;
  })();
}
function Shv(t) {
  return (() => {
    var e = whv(),
      n = e.firstChild;
    return e.addEventListener("mousedown", i => {
      if (i.preventDefault(), t.isRunning) return;
      const r = i.currentTarget.querySelector(".bugbot-branch-trigger");
      r && t.onToggle(r.getBoundingClientRect());
    }), je(e, Ie(NVl, {
      get text() {
        return t.deepReview ? "Deep" : "Quick";
      },
      get disabled() {
        return t.isRunning;
      }
    }), null), Wn(i => {
      var r = t.isRunning ? -1 : 0,
        s = t.isRunning;
      return r !== i.e && So(e, "tabindex", i.e = r), s !== i.t && So(e, "data-disabled", i.t = s), i;
    }, {
      e: void 0,
      t: void 0
    }), e;
  })();
}
function Zmw(t) {
  const e = as(),
    [n, i, r] = tye(),
    [s, o, a] = tye(),
    [l, c, u] = tye(),
    d = Hp(),
    h = ja(d, LVl),
    p = ce => d.set(LVl, ce),
    f = ja(d, OVl),
    g = ce => d.set(OVl, ce),
    _ = ja(d, FVl),
    b = ce => d.set(FVl, ce),
    y = ja(d, BVl),
    S = ce => d.set(BVl, ce),
    k = ja(d, UVl),
    w = ce => d.set(UVl, ce),
    {
      showHover: T,
      hideHover: I
    } = OF(0),
    A = (ce, ae) => {
      T({
        content: ae,
        target: ce.currentTarget,
        appearance: {
          showPointer: !0,
          compact: !0
        },
        position: {
          hoverPosition: $u.RIGHT
        },
        additionalClasses: ["chat-hover-tooltip"]
      });
    },
    P = ce => ({
      onFocus: ae => A(ae, ce),
      onBlur: I,
      onMouseEnter: ae => A(ae, ce),
      onMouseLeave: I
    }),
    M = tp(e.storageService, "bugbotDeepReviewDefault");
  Zn(() => M.dispose());
  const [N] = UVe(M),
    O = ja(d, jVl),
    U = ce => d.set(jVl, ce);
  jn(() => {
    N(), U(void 0);
  });
  const j = () => O() ?? N() ?? !1,
    $ = ce => U(ce),
    H = vt(() => {
      const ce = _();
      return ce.length === 0 ? [{
        id: "no-branches",
        title: "No branches",
        isDisabled: !0
      }] : ce.map(ae => ({
        id: `branch-${ae}`,
        title: ae,
        showType: f() === ae ? "check" : void 0,
        onClick: () => {
          t.isRunning || (g(ae), a());
        },
        isDisabled: t.isRunning,
        closeMenuOnClick: !0
      }));
    }),
    W = vt(() => [{
      id: "approach-quick",
      title: "Quick",
      showType: j() ? void 0 : "check",
      onClick: () => {
        t.isRunning || ($(!1), u());
      },
      isDisabled: t.isRunning,
      closeMenuOnClick: !0,
      ...P("Balance quality and speed")
    }, {
      id: "approach-deep",
      title: "Deep",
      showType: j() ? "check" : void 0,
      onClick: () => {
        t.isRunning || ($(!0), u());
      },
      isDisabled: t.isRunning,
      closeMenuOnClick: !0,
      ...P("Thorough, higher-cost analysis")
    }]);
  let z, K;
  const G = () => {
      const ce = [];
      z && ce.push(z);
      const ae = z?.closest(".bugbot-review-popup");
      return ae && ae.querySelectorAll(".bugbot-mode-cell, .bugbot-deep-review-row").forEach(ue => ce.push(ue)), K && ce.push(K), ce;
    },
    Y = ce => {
      if (ce.key === "Escape") {
        ce.preventDefault(), ce.stopPropagation(), X();
        return;
      }
      const ae = document.activeElement,
        de = ae === z;
      if (ce.key === "ArrowDown" || ce.key === "ArrowUp") {
        if (de) return;
        const ue = G();
        if (ue.length === 0) return;
        let pe = ue.indexOf(ae);
        pe === -1 && (pe = ue.findIndex(fe => fe.contains(ae) || ae.contains(fe))), ce.preventDefault(), ce.stopPropagation();
        let me;
        ce.key === "ArrowDown" ? me = pe === -1 ? 0 : (pe + 1) % ue.length : me = pe === -1 ? ue.length - 1 : (pe - 1 + ue.length) % ue.length, ue[me]?.focus();
      }
      if (ce.key === "Enter" || ce.key === " ") {
        if (ae?.classList.contains("bugbot-mode-cell")) ce.preventDefault(), ce.stopPropagation(), ae.click();else if (ae?.classList.contains("bugbot-deep-review-row")) {
          ce.preventDefault(), ce.stopPropagation();
          const ue = ae.querySelector(".bugbot-branch-trigger");
          if (ue) {
            const pe = ue.getBoundingClientRect();
            re(pe);
          }
        }
      }
    },
    Q = (ce, ae) => {
      if (ce.key === "Escape") {
        ce.preventDefault(), ce.stopPropagation(), X();
        return;
      }
      if (ce.key === "ArrowDown" || ce.key === "ArrowUp") {
        ce.preventDefault(), ce.stopPropagation();
        const de = ae.closest(".bugbot-menu-section");
        if (!de) return;
        const ue = Array.from(de.querySelectorAll(".bugbot-mode-cell"));
        if (ue.length === 0) return;
        const pe = ue.indexOf(ae);
        let me;
        ce.key === "ArrowDown" ? me = (pe + 1) % ue.length : me = (pe - 1 + ue.length) % ue.length, ue[me]?.focus();
      }
      if (ce.key === "Enter" || ce.key === " ") {
        ce.preventDefault(), ce.stopPropagation(), ae.click();
        const de = ae.querySelector(".bugbot-branch-trigger");
        if (de && !t.isRunning) {
          ee();
          const ue = de.getBoundingClientRect();
          ie(ue);
        }
      }
      if (ce.key === "ArrowRight") {
        const de = ae.querySelector(".bugbot-branch-trigger");
        if (de && !t.isRunning) {
          ce.preventDefault(), ce.stopPropagation(), ae.click(), ee();
          const ue = de.getBoundingClientRect();
          ie(ue);
        }
      }
    },
    X = () => {
      w(!1), r(), a(), u();
    },
    ee = async () => {
      try {
        const [ce, ae] = await Promise.all([e.gitContextService.getAllBranchNames({
            sortBy: "committerdate",
            includeRemotes: !1
          }).then(ue => ue ?? []), e.gitContextService.getDefaultBranch({
            withoutOrigin: !0
          }).catch(() => {})]),
          de = [];
        ae !== void 0 && de.push(ae);
        for (const ue of ce) ue !== ae && de.push(ue);
        b(de.slice(0, 12)), !f() && ae && g(ae);
      } catch {}
    },
    te = (ce, ae, de, ue, pe) => {
      de() && ue();
      const me = ce.left + ce.width - ae,
        fe = Math.max(8, Math.min(me, window.innerWidth - ae - 8)),
        be = ce.bottom + 4;
      pe({
        x: fe,
        y: be
      });
    },
    ie = ce => {
      te(ce, 200, s, a, o);
    },
    re = ce => {
      te(ce, 140, l, u, c);
    },
    se = ce => {
      l() ? u() : re(ce);
    },
    oe = ce => {
      if (ce.preventDefault(), ce.stopPropagation(), !t.isRunning) if (p("workingTree"), ee(), s()) a();else {
        const ae = ce.currentTarget.getBoundingClientRect();
        ie(ae);
      }
    },
    le = ce => ({
      type: "radio",
      name: "bugbot-scope",
      tabindex: -1,
      get checked() {
        return h() === ce;
      },
      onClick: ae => {
        t.isRunning && (ae.preventDefault(), ae.stopPropagation());
      },
      onChange: () => {
        t.isRunning || p(ce);
      }
    });
  return [(() => {
    var ce = Chv(),
      ae = ce.firstChild;
    return ce.addEventListener("mousedown", de => {
      if (de.preventDefault(), de.stopPropagation(), n()) {
        X();
        return;
      }
      const ue = de.currentTarget.getBoundingClientRect(),
        pe = 320,
        me = ue.left + ue.width / 2 - pe / 2,
        fe = Math.max(8, Math.min(me, window.innerWidth - pe - 8)),
        be = ue.bottom + 6;
      i({
        x: fe,
        y: be
      }), ee();
    }), Wn(() => Lr(ae, ni.asClassName(yt.chevronDown))), ce;
  })(), Ie(Bt, {
    get when() {
      return n();
    },
    children: ce => Ie(RMe, {
      animationType: "none",
      get position() {
        return ce();
      },
      onWheel: cFi,
      allowedOutsideClickElements: [".mentions-menu"],
      onClose: X,
      get sections() {
        return [{
          type: "custom",
          content: (() => {
            var ae = Ahv(),
              de = ae.firstChild,
              ue = de.firstChild,
              pe = de.nextSibling,
              me = pe.nextSibling,
              fe = me.firstChild;
            td(ge => {
              requestAnimationFrame(() => {
                z?.focus();
              });
            }, ae), ae.addEventListener("keydown", Y), ue.addEventListener("input", ge => S(ge.currentTarget.value)), ue.addEventListener("wheel", cFi);
            var be = z;
            return typeof be == "function" ? td(be, ue) : z = ue, je(pe, Ie(Bt, {
              get when() {
                return (t.variant ?? "editor") === "editor";
              },
              get children() {
                return [(() => {
                  var ge = Thv();
                  return je(ge, Ie(Shv, {
                    get isRunning() {
                      return t.isRunning;
                    },
                    get deepReview() {
                      return j();
                    },
                    onToggle: se
                  })), ge;
                })(), Ehv(), (() => {
                  var ge = Ihv(),
                    _e = ge.firstChild,
                    Ee = _e.firstChild,
                    ye = Ee.firstChild,
                    Te = _e.nextSibling,
                    Ce = Te.firstChild,
                    De = Ce.firstChild;
                  return _e.addEventListener("keydown", Re => Q(Re, Re.currentTarget)), _e.addEventListener("click", () => {
                    t.isRunning || p("agent");
                  }), Sbe(ye, p1(() => le("agent")), !1, !1), Te.addEventListener("keydown", Re => Q(Re, Re.currentTarget)), Te.addEventListener("click", Re => {
                    t.isRunning || Re.target.closest(".bugbot-branch-trigger") || p("workingTree");
                  }), Sbe(De, p1(() => le("workingTree")), !1, !1), je(Te, Ie(NVl, {
                    get text() {
                      return f() ?? "main";
                    },
                    get disabled() {
                      return t.isRunning;
                    },
                    onMouseDown: oe
                  }), null), Wn(Re => {
                    var Me = t.isRunning ? -1 : 0,
                      Fe = t.isRunning,
                      we = t.isRunning ? -1 : 0,
                      $e = t.isRunning;
                    return Me !== Re.e && So(_e, "tabindex", Re.e = Me), Fe !== Re.t && So(_e, "data-disabled", Re.t = Fe), we !== Re.a && So(Te, "tabindex", Re.a = we), $e !== Re.o && So(Te, "data-disabled", Re.o = $e), Re;
                  }, {
                    e: void 0,
                    t: void 0,
                    a: void 0,
                    o: void 0
                  }), ge;
                })()];
              }
            }), null), je(pe, Ie(Bt, {
              get when() {
                return (t.variant ?? "editor") === "scm";
              },
              get children() {
                var ge = xhv(),
                  _e = ge.firstChild,
                  Ee = _e.firstChild;
                return je(ge, Ie(Shv, {
                  get isRunning() {
                    return t.isRunning;
                  },
                  get deepReview() {
                    return j();
                  },
                  onToggle: se
                }), _e), _e.addEventListener("keydown", ye => Q(ye, ye.currentTarget)), _e.addEventListener("click", ye => {
                  t.isRunning || ye.target.closest(".bugbot-branch-trigger") || p("workingTree");
                }), je(_e, Ie(NVl, {
                  get text() {
                    return f() ?? "main";
                  },
                  get disabled() {
                    return t.isRunning;
                  },
                  onMouseDown: oe
                }), null), Wn(ye => {
                  var Te = t.isRunning ? -1 : 0,
                    Ce = t.isRunning;
                  return Te !== ye.e && So(_e, "tabindex", ye.e = Te), Ce !== ye.t && So(_e, "data-disabled", ye.t = Ce), ye;
                }, {
                  e: void 0,
                  t: void 0
                }), ge;
              }
            }), null), fe.addEventListener("mouseleave", () => w(!1)), fe.addEventListener("mouseenter", () => w(!0)), je(fe, Ie(dl, {
              setRef: ge => {
                K = ge;
              },
              variant: "primary",
              onClick: () => {
                const ge = (t.variant ?? "editor") === "scm" ? "workingTree" : h(),
                  _e = t.isRunning;
                t.onRun(ge, y().trim() || void 0, ge === "workingTree" ? f() : void 0, j()), _e || X();
              },
              class: "bugbot-submit-btn",
              get leftContent() {
                return Kr(() => !!t.isRunning)() ? Ie(Bt, {
                  get when() {
                    return k();
                  },
                  get fallback() {
                    return Ie(_hv, {
                      get progress() {
                        return t.progress;
                      },
                      class: "scm-review-spinner-large scm-review-spinner-neutral"
                    });
                  },
                  get children() {
                    return Rhv();
                  }
                }) : void 0;
              },
              get children() {
                return t.isRunning ? "Reviewing" : "Find Issues";
              }
            })), Wn(() => ue.disabled = t.isRunning), Wn(() => ue.value = y()), ae;
          })()
        }];
      }
    })
  }), Ie(Bt, {
    get when() {
      return s();
    },
    children: ce => Ie(RMe, {
      animationType: "none",
      get position() {
        return ce();
      },
      width: 200,
      onWheel: cFi,
      onClose: a,
      get sections() {
        return [{
          type: "items",
          items: H()
        }];
      },
      maxHeight: 300
    })
  }), Ie(Bt, {
    get when() {
      return l();
    },
    children: ce => Ie(RMe, {
      animationType: "none",
      get position() {
        return ce();
      },
      width: 140,
      onWheel: cFi,
      onClose: u,
      get sections() {
        return [{
          type: "items",
          items: W()
        }];
      }
    })
  })];
}
var khv,
  whv,
  Chv,
  Thv,
  Ehv,
  Ihv,
  xhv,
  Ahv,
  Rhv,
  LVl,
  OVl,
  FVl,
  BVl,
  UVl,
  jVl,
  cFi,
  Jmw = L({
    "editorBugbotRunButtonDropdown.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), x0(), vs(), na(), uye(), wu(), f9e(), Vo(), W1(), yhv(), FF(), o_(), nye(), Xmw(), Qmw(), khv = Ct("<button class=bugbot-branch-trigger tabindex=-1><span class=bugbot-branch-trigger-text></span><span>"), whv = Ct("<div class=bugbot-deep-review-row><span class=bugbot-deep-review-text>Approach"), Chv = Ct('<div class=editor-bugbot-run-btn-chevron title="Select review scope"><span>'), Thv = Ct("<div class=bugbot-menu-section>"), Ehv = Ct("<div class=bugbot-section-divider>"), Ihv = Ct("<div class=bugbot-menu-section><div class=bugbot-mode-cell><div class=bugbot-mode-cell-label><input><span class=bugbot-mode-text>Agent Changes</span></div></div><div class=bugbot-mode-cell><div class=bugbot-mode-cell-label><input><span class=bugbot-mode-text>Diff Against..."), xhv = Ct('<div class=bugbot-menu-section><div class=bugbot-mode-cell><div class="bugbot-mode-cell-label bugbot-menu-item"><span class=bugbot-mode-text>Diff Against...'), Ahv = Ct('<div class="editor-bugbot-menu bugbot-review-popup"><div class=bugbot-dropdown-header><textarea class=bugbot-textarea placeholder="Optional Instructions..."></textarea></div><div class=bugbot-dropdown-body></div><div class=bugbot-dropdown-footer><div>'), Rhv = Ct("<span class=scm-review-stop-unified><span class=scm-review-stop-square>"), LVl = ys("agent"), OVl = ys(void 0), FVl = ys([]), BVl = ys(""), UVl = ys(!1), jVl = ys(void 0), cFi = t => t.stopPropagation();
    }
  });
function efw(t) {
  const e = as(),
    n = e.instantiationService.invokeFunction(h => h.get(iKe)),
    i = n.getSnapshot(),
    [r, s] = Yt(i?.isRunning === !0),
    [o, a] = Yt(i?.progress ?? 0),
    [l, c] = Yt(!1),
    u = vt(() => r() ? "Stop review" : "Start Agent Review");
  tu(() => {
    const h = n.onDidChange(f => {
        s(!!f?.isRunning), a(f?.progress ?? 0);
      }),
      p = n.getSnapshot();
    s(!!p?.isRunning), a(p?.progress ?? 0), Zn(() => h.dispose());
  });
  const d = (h = "agent", p, f, g, _) => {
    if (r()) {
      n.cancel();
      return;
    }
    try {
      const y = t.entrypoint ?? "review_changes",
        S = g ? `${y}_expanded` : y;
      e.analyticsService.trackEvent("bug_bot.run_ide_bug_finder", {
        entrypoint: S
      });
    } catch {}
    a(0);
    const b = h === "agent" ? {
      kind: "allAgentChanges"
    } : {
      kind: "workingTree",
      ...(f ? {
        baseRef: f
      } : {})
    };
    w3n(e, {
      inBackgroundSubsidized: !1,
      where: {
        location: "allWorkspaces",
        source: b
      },
      ...(t.opts || {}),
      ...(p !== void 0 ? {
        instructionText: p
      } : {}),
      ...(_ !== void 0 ? {
        deepReview: _
      } : {}),
      onProgress: y => {
        a(y), t.opts?.onProgress?.(y);
      }
    });
  };
  return (() => {
    var h = Phv(),
      p = h.firstChild,
      f = p.firstChild;
    return f.addEventListener("mouseleave", () => c(!1)), f.addEventListener("mouseenter", () => c(!0)), je(f, Ie(dl, {
      variant: "outline",
      onClick: g => {
        g.preventDefault(), d("agent");
      },
      iconClass: "!text-[12px]",
      get hintText() {
        return u();
      },
      get class() {
        return `editor-bugbot-run-btn-main ${r() ? "is-running" : ""}`;
      },
      get leftContent() {
        return Kr(() => !!r())() ? Ie(Bt, {
          get when() {
            return l();
          },
          get fallback() {
            return Ie(_hv, {
              get progress() {
                return o();
              },
              class: "editor-bugbot-spinner"
            });
          },
          get children() {
            return Mhv();
          }
        }) : void 0;
      },
      get children() {
        return r() ? "Reviewing" : "Find Issues";
      }
    })), je(p, Ie(Zmw, {
      onRun: (g, _, b, y) => d(g, _, b, !0, y),
      get isRunning() {
        return r();
      },
      get progress() {
        return o();
      }
    }), null), Wn(() => Lr(h, `editor-bugbot-run-btn-container ${t.class || ""}`)), h;
  })();
}
var Phv,
  Mhv,
  tfw = L({
    "editorBugbotRunButton.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), uAt(), Vo(), W1(), yhv(), Ymw(), Jmw(), C3n(), Phv = Ct("<div><div class=editor-bugbot-run-btn><span>"), Mhv = Ct("<span class=editor-bugbot-stop-unified><span class=editor-bugbot-stop-square>");
    }
  }),
  nfw = L({
    "spinningLoader.css"() {}
  });
function MDe(t) {
  const e = vt(() => {
    const n = t.size ?? 16,
      i = n * .875,
      r = i / 2,
      s = i * .25,
      o = i * .417,
      a = n * .075,
      l = t.startRadius ?? s,
      c = t.endRadius ?? o,
      u = [],
      d = t.spinSpeed === "none";
    for (let p = 0; p < 8; p++) {
      const f = p * 45 - 90,
        g = f * Math.PI / 180,
        _ = Math.cos(g),
        b = Math.sin(g);
      let y;
      switch (t.spinSpeed) {
        case "slow":
          y = p * .3;
          break;
        case "fast":
          y = p * .125;
          break;
        case "very-fast":
          y = p * .06;
          break;
        case "none":
          y = 0;
          break;
        case "regular":
        default:
          y = p * .2;
          break;
      }
      u.push({
        index: p,
        angle: f,
        x1: r + _ * l,
        y1: r + b * l,
        x2: r + _ * c,
        y2: r + b * c,
        animationDelay: `${y}s`,
        opacity: d ? 1 : void 0
      });
    }
    let h;
    switch (t.spinSpeed) {
      case "slow":
        h = "spin-slow";
        break;
      case "fast":
        h = "spin-fast";
        break;
      case "very-fast":
        h = "spin-very-fast";
        break;
      case "none":
        h = "spin-none";
        break;
      case "regular":
      default:
        h = "";
        break;
    }
    return {
      size: n,
      svgSize: i,
      strokeWidth: a,
      lines: u,
      speedClass: h
    };
  });
  return (() => {
    var n = Dhv(),
      i = n.firstChild;
    return je(i, Ie(Nu, {
      get each() {
        return e().lines;
      },
      children: r => (() => {
        var s = Nhv();
        return Wn(o => {
          var a = r.x1,
            l = r.y1,
            c = r.x2,
            u = r.y2,
            d = e().strokeWidth,
            h = `spinner-line ${e().speedClass}`,
            p = r.animationDelay,
            f = r.opacity;
          return a !== o.e && So(s, "x1", o.e = a), l !== o.t && So(s, "y1", o.t = l), c !== o.a && So(s, "x2", o.a = c), u !== o.o && So(s, "y2", o.o = u), d !== o.i && So(s, "stroke-width", o.i = d), h !== o.n && So(s, "class", o.n = h), p !== o.s && ((o.s = p) != null ? s.style.setProperty("animation-delay", p) : s.style.removeProperty("animation-delay")), f !== o.h && ((o.h = f) != null ? s.style.setProperty("opacity", f) : s.style.removeProperty("opacity")), o;
        }, {
          e: void 0,
          t: void 0,
          a: void 0,
          o: void 0,
          i: void 0,
          n: void 0,
          s: void 0,
          h: void 0
        }), s;
      })()
    })), Wn(r => {
      var s = `spinning-loader ${t.class ?? ""}`,
        o = {
          ...t.style,
          width: `${e().size}px`,
          height: `${e().size}px`,
          color: t.color
        },
        a = e().svgSize,
        l = e().svgSize,
        c = `0 0 ${e().svgSize} ${e().svgSize}`;
      return s !== r.e && Lr(n, r.e = s), r.t = Ka(n, o, r.t), a !== r.a && So(i, "width", r.a = a), l !== r.o && So(i, "height", r.o = l), c !== r.i && So(i, "viewBox", r.i = c), r;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0
    }), n;
  })();
}
var Dhv,
  Nhv,
  qut = L({
    "spinningLoader.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), nfw(), Dhv = Ct("<div><svg fill=none xmlns=http://www.w3.org/2000/svg>"), Nhv = Ct("<svg><line stroke=currentColor stroke-linecap=round></svg>", !1, !0, !1);
    }
  });
function $Vl(t, e) {
  const n = [{
    id: "fix_in_chat",
    label: "Fix with Agent",
    onClick: e?.onFixInChat
  }, {
    id: "dismiss",
    label: "Dismiss",
    onClick: e?.onDismiss
  }, {
    id: "thumbs_up",
    label: "Thumbs Up",
    icon: "thumbsup",
    iconOnly: !0,
    position: "right",
    togglable: !0,
    pressed: e?.thumbsState === "up",
    pressedClass: "bugbot-thumbs-up-pressed",
    onClick: e?.onThumbsUp
  }, {
    id: "thumbs_down",
    label: "Thumbs Down",
    icon: "thumbsdown",
    iconOnly: !0,
    position: "right",
    togglable: !0,
    pressed: e?.thumbsState === "down",
    pressedClass: "bugbot-thumbs-down-pressed",
    onClick: e?.onThumbsDown
  }];
  return {
    id: t.id,
    locations: t.locations.map(i => ({
      file: i.file,
      startLine: i.startLine,
      endLine: i.endLine,
      codeLines: i.codeLines
    })),
    title: t.title ?? "Agent Review",
    description: t.description,
    source: "bugbot",
    confidence: t.confidence,
    category: t.category,
    severity: t.severity,
    actions: n,
    metadata: {
      bugReport: t
    }
  };
}
var ifw = L({
  "diffComment.js"() {
    "use strict";

    E();
  }
});
function rfw(t, e, n) {
  const i = t.locations?.find(s => typeof s.file == "string" && s.file.length > 0);
  if (!i) return;
  const r = ZFe(n, i.file);
  if (r) return e.find(s => {
    const o = s.goToFileUri ?? s.modifiedUri ?? s.originalUri;
    return o ? NTt(n, o) === r : !1;
  });
}
function sfw(t, e, n, i, r, s) {
  return {
    thumbsState: i().get(t.id) ?? null,
    onFixInChat: async () => {
      phv(n);
      const o = await n.composerService.handleBugBotDeeplink(t, void 0, {
        fromEditor: !0
      });
      t.id && mhv(n, {
        composer_id: o,
        bug_id: t.id,
        bug_category: t.category,
        bug_severity: t.severity,
        bug_confidence: t.confidence
      });
    },
    onDismiss: () => {
      t.id && fhv(n, {
        bug_id: t.id,
        bug_category: t.category,
        bug_severity: t.severity,
        bug_confidence: t.confidence
      });
      try {
        const o = n.instantiationService.invokeFunction(a => a.get(iKe));
        t.id && o.dismissBug(t.id);
      } catch (o) {
        console.error("Failed to dismiss bug:", o);
      }
      e.removeComment(t.id);
    },
    onThumbsUp: async () => {
      const a = i().get(t.id) === "up" ? null : "up",
        l = new Map(i());
      l.set(t.id, a), r(l), e.removeComment(t.id);
      const c = $Vl(t, {
        ...s(),
        thumbsState: a
      });
      if (e.addComment(c), a === "up") try {
        await (await n.instantiationService.invokeFunction(h => h.get(Ql)).aiClient()).recordIdeBugReaction({
          bugId: t.id,
          reaction: "thumbsUp"
        });
      } catch (u) {
        console.error("Failed to record thumbs up:", u);
      }
    },
    onThumbsDown: async () => {
      const a = i().get(t.id) === "down" ? null : "down",
        l = new Map(i());
      l.set(t.id, a), r(l), e.removeComment(t.id);
      const c = $Vl(t, {
        ...s(),
        thumbsState: a
      });
      if (e.addComment(c), a === "down") try {
        await (await n.instantiationService.invokeFunction(h => h.get(Ql)).aiClient()).recordIdeBugReaction({
          bugId: t.id,
          reaction: "thumbsDown"
        });
      } catch (u) {
        console.error("Failed to record thumbs down:", u);
      }
    }
  };
}
function ofw(t) {
  const {
      vs: e,
      bugsList: n,
      resources: i,
      isBugbotEnabled: r
    } = t,
    [s, o] = Yt(new Map()),
    a = (l, c) => {
      const u = () => sfw(l, c, e, s, o, u);
      return u();
    };
  jn(() => {
    const l = r(),
      c = n(),
      u = i();
    if (!l || u.length === 0) {
      for (const p of u) {
        const f = p.comments.get();
        for (const g of f) g.source === "bugbot" && p.removeComment(g.id);
      }
      return;
    }
    const d = new Set();
    for (const p of u) {
      const f = p.comments.get();
      for (const g of f) g.source === "bugbot" && d.add(g.id);
    }
    const h = new Set(c.map(p => p.id));
    for (const p of u) {
      const f = p.comments.get();
      for (const g of f) g.source === "bugbot" && !h.has(g.id) && p.removeComment(g.id);
    }
    for (const p of c) {
      if (d.has(p.id)) continue;
      const f = rfw(p, u, e.workspaceContextService);
      if (!f) continue;
      const g = s().get(p.id) ?? null,
        _ = $Vl(p, {
          thumbsState: g,
          ...a(p, f)
        });
      f.addComment(_);
    }
  });
}
var afw = L({
    "useBugbotComments.js"() {
      "use strict";

      E(), _i(), jc(), uAt(), $B(), vhv(), ifw();
    }
  }),
  uAs,
  lfw = L({
    "composerMultiDiffContentProvider.js"() {
      "use strict";

      E(), Vp(), Ep(), uAs = class {
        constructor(t, e, n) {
          this.contents = t, this.languageService = e, this.modelService = n;
        }
        async provideTextContent(t) {
          const e = this.modelService.getModel(t);
          if (e && !e.isDisposed()) return e.setValue(this.contents), e;
          let n = this.languageService.guessLanguageIdByFilepathOrFirstLine(t);
          return n && !n.startsWith("worktree-") && (n = "worktree-" + n), this.modelService.createModel(this.contents, this.languageService.createById(n), t, !1, !1, !1);
        }
      }, uAs = Ae([F(1, Dh), F(2, ld)], uAs);
    }
  }),
  cfw = L({
    "bugbotViewZone.css"() {}
  });
function HVl(t) {
  return t._store?.isDisposed === !0;
}
function Lhv(t, e, n) {
  return t === e && !n && !HVl(e);
}
var WVl = L({
  "reviewChangesEditorLifetime.js"() {
    "use strict";

    E();
  }
});
function ufw(t) {
  const e = [t.id, t.title ?? "", t.description ?? "", t.source ?? ""],
    n = t.metadata;
  if (n) {
    n.avatarUrl && e.push(String(n.avatarUrl)), n.createdAt && e.push(String(n.createdAt));
    const i = n.threadComments;
    if (i) {
      e.push(`threadCount:${i.length}`);
      for (const r of i) e.push(r.id ?? ""), e.push(r.authorLogin ?? ""), e.push(r.avatarUrl ?? ""), e.push(r.body ?? ""), e.push(r.createdAt ?? "");
    }
  }
  if (t.actions) for (const i of t.actions) e.push(`action:${i.id}:${i.label}:${i.pressed ?? !1}`);
  return e.join("|");
}
function dfw(t) {
  const e = [];
  for (const n of t) for (const i of n.locations) e.includes(i.startLine) || e.push(i.startLine);
  return e;
}
function dAs(t, e) {
  if (t.length === 0 || e === 0) return [];
  const n = [];
  for (const o of t) {
    const a = Math.max(1, o - GVl),
      l = Math.min(e, o + GVl);
    n.push({
      start: a,
      end: l
    });
  }
  n.sort((o, a) => o.start - a.start);
  const i = [];
  for (const o of n) if (i.length === 0) i.push(o);else {
    const a = i[i.length - 1];
    o.start <= a.end + 1 ? a.end = Math.max(a.end, o.end) : i.push(o);
  }
  const r = [];
  let s = 1;
  for (const o of i) s < o.start && r.push({
    startLineNumber: s,
    startColumn: 1,
    endLineNumber: o.start - 1,
    endColumn: 1
  }), s = o.end + 1;
  return s <= e && r.push({
    startLineNumber: s,
    startColumn: 1,
    endLineNumber: e,
    endColumn: 1
  }), r;
}