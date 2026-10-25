var bHo,
  obp,
  abp,
  cbp,
  lbp,
  ubp,
  dbp,
  hbp,
  pbp,
  mbp,
  gbp,
  fbp,
  vbp,
  bnb = W({
    "ReviewChangesFileItem.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), jg(), Rb(), zo(), JZ(), Si(), we(), xo(), Ar(), Qt(), Cc(), KP(), Sse(), $np(), Yy(), $i(), iT(), dB(), unb(), oHo(), hnb(), gnb(), ho(), qEe(), bL(), kEt(), kB(), ibp(), hHo(), vnb(), z_p(), Tqh(), bHo = Et("<span><span class=icon-container><span>"), obp = Et("<span class=app-layout-multi-diff-file-added>(New)"), abp = Et("<span class=app-layout-multi-diff-file-deleted>(Deleted)"), cbp = Et("<span class=app-layout-multi-diff-count-added>+"), lbp = Et("<span class=app-layout-multi-diff-count-deleted>-"), ubp = Et("<div>"), dbp = Et("<div><div>"), hbp = Et("<span>"), pbp = Et("<div>Renamed"), mbp = Et("<div><div class=app-layout-multi-diff-item-header><div class=app-layout-multi-diff-item-header-content><div class=app-layout-multi-diff-file-info><div class=app-layout-multi-diff-file-dot><span class=app-layout-multi-diff-filename><span></span></span><span class=app-layout-multi-diff-counts-left aria-hidden=true></span></div></div><div class=app-layout-multi-diff-trailing-actions>"), gbp = Et("<span class=icon-container>"), fbp = Et("<span class=app-layout-multi-diff-path-filename>"), vbp = Et("<span class=app-layout-multi-diff-path-prefix><span>/");
    }
  }),
  ynb = W({
    "reviewChangesFileList.css"() {}
  });
function vpr(e) {
  const t = xr();
  let n;
  const i = [],
    r = new Map(),
    s = new Map(),
    o = new Map();
  let a;
  const c = new Map(),
    l = new Set(),
    u = new Map(),
    h = new Set(),
    p = new We();
  let g = !1;
  const f = He(() => {
      let oe;
      return e.listType === "flat" ? oe = e.resources : oe = e.groups.flatMap(ce => ce.resources), oe;
    }),
    v = He(() => e.listType === "flat" ? [] : e.groups),
    [b, y] = $t(new Set()),
    w = oe => {
      y(ce => {
        const le = new Set(ce);
        return le.has(oe) ? le.delete(oe) : le.add(oe), le;
      });
    },
    E = He(() => {
      const oe = [],
        ce = b();
      return v().forEach((le, ue) => {
        if (oe.push({
          type: "group-header",
          groupIdx: ue,
          title: le.title || "Untitled group"
        }), !ce.has(ue)) {
          le.description && oe.push({
            type: "group-description",
            groupIdx: ue,
            description: le.description
          });
          for (const de of le.resources) oe.push(de);
        }
      }), oe;
    }),
    x = e.scrollable;
  Rn(() => {
    g = !0, h.forEach(oe => clearTimeout(oe)), h.clear(), p.dispose(), a && clearTimeout(a);
    for (const oe of u.values()) oe.dispose();
    u.clear();
  });
  const A = new Set(),
    M = new Map(),
    D = oe => {
      const ce = window.setTimeout(() => {
        if (A.delete(ce), g) return;
        const le = document.querySelector(`[review-changes-resource-uri="${oe}"]`);
        if (le) {
          const ue = M.get(le);
          ue && (le.removeEventListener("animationend", ue), M.delete(le)), le.classList.remove("review-changes-scroll-highlight"), le.offsetWidth, le.classList.add("review-changes-scroll-highlight");
          const de = () => {
            le.classList.remove("review-changes-scroll-highlight"), le.removeEventListener("animationend", de), M.delete(le);
          };
          le.addEventListener("animationend", de), M.set(le, de);
        }
      }, 150);
      A.add(ce);
    };
  Rn(() => {
    A.forEach(oe => window.clearTimeout(oe)), A.clear();
    for (const [oe, ce] of M) oe.removeEventListener("animationend", ce), oe.classList.remove("review-changes-scroll-highlight");
    M.clear();
  });
  const L = oe => {
      const ce = e.containerRef();
      return ce !== void 0 ? ce.querySelector(`[review-changes-resource-uri="${oe}"]`) : null;
    },
    O = oe => {
      const ce = e.containerRef();
      if (ce === void 0) return;
      const le = oe.getBoundingClientRect(),
        ue = ce.getBoundingClientRect(),
        de = ue.height;
      return {
        relativeTop: le.top - ue.top + x.getCurrentScrollPosition().scrollTop,
        containerHeight: de
      };
    },
    F = He(() => {
      const oe = e.listType;
      return (ce, le, ue, de) => {
        const pe = s.get(le),
          fe = pe?.getTopForLineNumber(ue) ?? 0,
          me = pe?.getScrollTop() ?? 0,
          Ce = fe - me,
          ye = ce + Ce,
          ke = de * .25;
        return Math.max(oe === "flat" ? 8 : yHo + 8, ye - ke);
      };
    }),
    H = oe => {
      x.setScrollPositionNow({
        scrollTop: oe
      });
    },
    B = He(() => {
      const oe = F();
      return (ce, le, ue) => {
        const de = window.setTimeout(() => {
          if (h.delete(de), g) return;
          const pe = L(ce);
          if (!pe) return;
          const fe = O(pe);
          if (!fe) return;
          const me = oe(fe.relativeTop, ce, le, fe.containerHeight);
          H(me), ue || D(ce);
        }, 50);
        h.add(de);
      };
    }),
    G = He(() => {
      const oe = B();
      return (ce, le, ue, de) => {
        g || BF(() => {
          g || le.waitForDiff().then(() => {
            g || oe(ce, ue, de);
          });
        }, p);
      };
    }),
    j = He(() => {
      const oe = B();
      return (ce, le, ue, de) => {
        g || BF(() => {
          g || (le.revealLineInCenter(ue), oe(ce, ue, de));
        }, p);
      };
    }),
    q = He(() => {
      const oe = G(),
        ce = j();
      return (le, ue, de, pe) => {
        let fe = 0;
        const me = 3,
          Ce = () => {
            const ye = de(le);
            if (ye) {
              oe(le, ye, ue, pe);
              return;
            }
            if (fe += 1, fe < me) {
              const Re = window.setTimeout(() => {
                h.delete(Re), !g && BF(() => {
                  g || Ce();
                }, p, window);
              }, 100);
              h.add(Re);
              return;
            }
            const ke = o.get(le);
            if (ke) {
              ce(le, ke, ue, pe);
              return;
            }
            c.set(le, {
              lineNumber: ue
            });
          };
        Ce();
      };
    }),
    z = He(() => e.enableVirtualization !== void 0 ? e.enableVirtualization : f().length > 10),
    [Y, Z] = $t(new Set());
  let X;
  const K = () => (X || (X = new IntersectionObserver(oe => {
    Z(ce => {
      const le = new Set(ce);
      return oe.forEach(ue => {
        const de = ue.target.getAttribute("data-resource-key");
        if (de) if (ue.isIntersecting) le.add(de);else {
          const pe = ue.boundingClientRect,
            fe = window.innerHeight,
            me = fe * .5;
          (pe.bottom < -me || pe.top > fe + me) && le.delete(de);
        }
      }), le;
    });
  }, {
    rootMargin: "100px",
    threshold: 0
  })), X);
  sn(() => {
    z() || (X && (X.disconnect(), X = void 0), Z(new Set(f().map(oe => t.reviewChangesService.getResourceKey(oe, e.diffViewMode)))));
  }), il(() => {
    const oe = document.getElementsByClassName("monaco-workbench")[0];
    if (oe && !n) {
      const ce = document.createElement("div");
      ce.classList.add("app-layout-multi-diff-anchor", "monaco-editor"), oe.appendChild(ce), n = ce;
    }
  }), Rn(() => {
    i.length = 0, r.clear(), s.clear(), c.clear(), l.clear(), X && X.disconnect();
    try {
      n && n.parentElement && n.remove();
    } catch {}
  });
  const Q = He(() => {
    const oe = G(),
      ce = q(),
      le = e.listType;
    return {
      expandAll: () => {
        r.forEach(ue => ue.expand());
      },
      collapseAll: () => {
        r.forEach(ue => ue.collapse());
      },
      expandAllGroups: () => {
        y(new Set());
      },
      collapseAllGroups: () => {
        const ue = new Set(v().map((de, pe) => pe));
        y(ue);
      },
      expandResourceByUri: ue => {
        const de = s.get(ue);
        de && de.expand();
      },
      scrollToResource: ue => {
        const {
            modifiedUri: de,
            lineNumber: pe,
            omitHighlight: fe
          } = ue,
          me = f().length,
          Ce = l.size >= me && me > 0,
          ye = l.has(de),
          ke = Ge => i.find(Be => {
            const dt = Be.getModifiedEditor().getModel();
            return (dt ? dt.uri.toString() : void 0) === Ge;
          }),
          Re = (Ge, Xe) => {
            const Be = s.get(de);
            Be !== void 0 && Be.expand(), oe(de, Ge, Xe, fe);
          };
        if (pe !== void 0 && pe > 0 && ye) {
          const Ge = ke(de);
          if (Ge) {
            Re(Ge, pe);
            return;
          }
          ce(de, pe, ke, fe);
          return;
        }
        !Ce && !ye && pe !== void 0 && c.set(de, {
          lineNumber: pe
        });
        const Ne = L(de);
        if (Ne === null || e.containerRef() === void 0) return;
        const Ke = O(Ne);
        if (Ke === void 0) return;
        const {
          relativeTop: qe
        } = Ke;
        if (pe !== void 0 && pe > 0 && Ce) {
          const Ge = ke(de);
          if (Ge !== void 0) {
            const Xe = s.get(de);
            Xe !== void 0 && Xe.expand(), oe(de, Ge, pe, fe);
            return;
          }
          ce(de, pe, ke, fe);
        }
        const je = le === "flat" ? 8 : yHo + 8,
          it = Math.max(je, qe - je + 4);
        H(it), fe || D(de);
      },
      dismissHovers: () => {
        i.forEach(ue => {
          try {
            const de = ue.getOriginalEditor(),
              pe = ue.getModifiedEditor();
            FI.get(de)?.hideContentHover(), FI.get(pe)?.hideContentHover(), Tae.get(de)?.hideGlyphHover(), Tae.get(pe)?.hideGlyphHover(), J$e.get(de)?.hideHoverWidget(), J$e.get(pe)?.hideHoverWidget();
          } catch {}
        });
      }
    };
  });
  sn(() => {
    const oe = Q();
    e.ref && e.ref(oe);
  });
  const te = oe => z() ? Y().has(oe) : !0,
    ee = He(() => {
      const oe = Q(),
        ce = G(),
        le = z(),
        ue = e.diffViewMode,
        de = e.readonly,
        pe = e.onReadonlyClick,
        fe = e.itemStyle,
        me = e.onDiffEditorMount,
        Ce = e.onDiffEditorUnmount,
        ye = e.defaultCollapsed,
        ke = e.getShowKeep?.(),
        Re = e.getShowUndo?.();
      return Ne => {
        const Ke = t.reviewChangesService.getResourceKey(Ne, ue),
          qe = Ne.modifiedUri?.toString();
        return _e(_nb, {
          resource: Ne,
          style: fe,
          diffWidgets: i,
          addDiffWidget: je => {
            i.push(je);
          },
          registerSingleEditor: (je, it) => {
            je && o.set(je, it);
          },
          overflowAnchorEl: n,
          setOverflowAnchorEl: je => {
            n = je;
          },
          showKeep: ke,
          showUndo: Re,
          diffViewMode: ue,
          parentRef: oe,
          ref: je => {
            r.set(Ke, je), qe && s.set(qe, je);
          },
          getIsVisible: () => te(Ke),
          onIntersectionObserve: le ? je => K().observe(je) : void 0,
          readonly: de,
          onReadonlyClick: pe,
          get grouped() {
            return e.listType === "grouped";
          },
          get showGlyphMargin() {
            return e.showGlyphMargin;
          },
          defaultCollapsed: ye,
          get showOnlyCommentAreas() {
            return e.showOnlyCommentAreas;
          },
          get skipComposerContext() {
            return e.skipComposerContext;
          },
          onDiffEditorMount: (je, it, Ge) => {
            const Xe = je.modifiedUri?.toString() || je.originalUri?.toString();
            if (Xe && l.add(Xe), Xe) {
              u.get(Xe)?.dispose();
              const dt = !!je.lineCommentHandler,
                et = je.createCommentRenderer(it, Ge, dt ? t.githubPRService : void 0, dt ? () => {
                  const lt = je.comments.get()[0]?.metadata?.prUrl;
                  lt && t.githubPRService.getOrFetchPRDetails(lt, !0);
                } : void 0);
              u.set(Xe, et);
            }
            if (me?.(je, it, Ge), l.size === f().length && c.size > 0) {
              const [dt, et] = c.entries().next().value || [];
              dt && et && (c.delete(dt), setTimeout(() => {
                oe.scrollToResource({
                  modifiedUri: dt,
                  lineNumber: et.lineNumber
                });
              }, 100));
            } else if (Xe && c.has(Xe)) {
              const dt = c.get(Xe);
              if (c.delete(Xe), dt?.lineNumber !== void 0 && dt.lineNumber > 0) {
                const et = Xe ? s.get(Xe) : void 0;
                et && et.expand(), requestAnimationFrame(() => {
                  const Qe = i.find(lt => {
                    const xe = lt.getModifiedEditor().getModel();
                    return (xe ? xe.uri.toString() : void 0) === Xe;
                  });
                  Qe && ce(Xe, Qe, dt.lineNumber);
                });
              }
            }
          },
          onDiffEditorUnmount: je => {
            const it = je.modifiedUri?.toString() || je.originalUri?.toString();
            it !== void 0 && l.delete(it), it !== void 0 && o.delete(it), it !== void 0 && (u.get(it)?.dispose(), u.delete(it)), Ce?.(je);
          }
        });
      };
    });
  return [_e(Dt, {
    get when() {
      return e.isLoading;
    },
    get children() {
      var oe = _bp();
      return Fe(oe, _e(Sst, {
        size: 20
      })), oe;
    }
  }), _e(Dt, {
    get when() {
      return !e.isLoading;
    },
    get children() {
      return [_e(Dt, {
        get when() {
          return f().length === 0;
        },
        get children() {
          var oe = bbp();
          return oe.addEventListener("mousedown", ce => {
            ce.preventDefault(), ce.currentTarget.focus();
          }), oe.style.setProperty("width", "100%"), oe.style.setProperty("padding", "0 16px"), oe.style.setProperty("text-align", "center"), oe.style.setProperty("box-sizing", "border-box"), Fe(oe, () => e.emptyMessage), oe;
        }
      }), _e(Dt, {
        get when() {
          return f().length > 0;
        },
        get children() {
          return _e(XT, {
            get children() {
              return [_e(Gd, {
                get when() {
                  return e.listType === "flat";
                },
                get children() {
                  return _e(Nm, {
                    get each() {
                      return f();
                    },
                    children: oe => ee()(oe)
                  });
                }
              }), _e(Gd, {
                get when() {
                  return e.listType === "grouped";
                },
                get children() {
                  return _e(Nm, {
                    get each() {
                      return E();
                    },
                    children: (oe, ce) => _e(XT, {
                      get children() {
                        return [_e(Gd, {
                          get when() {
                            return kbp(oe) && oe;
                          },
                          children: le => {
                            const ue = () => !b().has(le().groupIdx),
                              pe = E()[ce() + 1],
                              fe = () => pe !== void 0 && !SHo(pe);
                            return (() => {
                              var me = ybp(),
                                Ce = me.firstChild,
                                ye = Ce.firstChild,
                                ke = Ce.nextSibling;
                              return me.addEventListener("click", Re => {
                                const Ne = window.getSelection();
                                Ne && Ne.toString().length > 0 || w(le().groupIdx);
                              }), me.style.setProperty("top", "0px"), me.style.setProperty("box-sizing", "border-box"), me.style.setProperty("height", "26px"), Fe(ke, () => le().title), Dn(Re => {
                                var Ne = ue() ? "true" : "false",
                                  Ke = fe() ? "4px" : void 0,
                                  qe = ue() ? Ft.asClassName(Oe.chevronDown) : Ft.asClassName(Oe.chevronRight);
                                return Ne !== Re.e && Bs(me, "aria-expanded", Re.e = Ne), Ke !== Re.t && ((Re.t = Ke) != null ? me.style.setProperty("margin-bottom", Ke) : me.style.removeProperty("margin-bottom")), qe !== Re.a && Ki(ye, Re.a = qe), Re;
                              }, {
                                e: void 0,
                                t: void 0,
                                a: void 0
                              }), me;
                            })();
                          }
                        }), _e(Gd, {
                          get when() {
                            return SHo(oe) && oe;
                          },
                          children: le => (() => {
                            var ue = Sbp();
                            return Fe(ue, () => le().description), ue;
                          })()
                        }), _e(Gd, {
                          get when() {
                            return wbp(oe) && oe;
                          },
                          children: le => ee()(le())
                        })];
                      }
                    })
                  });
                }
              })];
            }
          });
        }
      })];
    }
  })];
}
var _bp,
  bbp,
  ybp,
  Sbp,
  yHo,
  kbp,
  SHo,
  wbp,
  Cbp = W({
    "ReviewChangesFileList.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), JZ(), Si(), we(), Ar(), Vnp(), nLe(), EXt(), ho(), iIt(), z7n(), mHo(), bnb(), ynb(), _bp = Et('<div class="py-[120px] text-center opacity-70">'), bbp = Et('<div class="review-changes-empty-state opacity-70"tabindex=0>'), ybp = Et("<div class=review-changes-group__header><span class=review-changes-group__chevron><span></span></span><span class=review-changes-group__title>"), Sbp = Et("<div class=review-changes-group__description>"), yHo = 26, kbp = e => "type" in e && e.type === "group-header", SHo = e => "type" in e && e.type === "group-description", wbp = e => e instanceof dP;
    }
  }),
  Snb = W({
    "simpleFindWidget.css"() {}
  }),
  Tbp,
  Ebp,
  Ibp,
  xbp,
  Abp,
  X7n,
  Rbp,
  kst,
  Mbp,
  rIt = W({
    "simpleFindWidget.js"() {
      "use strict";

      I(), Snb(), ut(), Jt(), QO(), gn(), Hr(), RHi(), FHi(), X1e(), hh(), us(), Ls(), OWt(), gS(), rf(), UY(), oc(), Tbp = k(4961, null), Ebp = k(4962, null), Ibp = k(4963, null), xbp = k(4964, null), Abp = k(4965, null), X7n = 310, Rbp = 73, kst = class extends mR {
        constructor(e, t, n, i, r) {
          super(), this._keybindingService = r, this._isVisible = !1, this._foundMatch = !1, this._width = 0, this.state = this._register(new ELn()), this._matchesLimit = e.matchesLimit ?? Number.MAX_SAFE_INTEGER, this._findInput = this._register(new LWt(null, t, {
            label: Tbp,
            placeholder: Ebp,
            validation: a => {
              if (a.length === 0 || !this._findInput.getRegex()) return null;
              try {
                return new RegExp(a), null;
              } catch (c) {
                return this._foundMatch = !1, this.updateButtons(this._foundMatch), {
                  content: c.message
                };
              }
            },
            showCommonFindToggles: e.showCommonFindToggles,
            appendCaseSensitiveLabel: e.appendCaseSensitiveActionId ? this._getKeybinding(e.appendCaseSensitiveActionId) : void 0,
            appendRegexLabel: e.appendRegexActionId ? this._getKeybinding(e.appendRegexActionId) : void 0,
            appendWholeWordsLabel: e.appendWholeWordsActionId ? this._getKeybinding(e.appendWholeWordsActionId) : void 0,
            showHistoryHint: () => Pet(r),
            inputBoxStyles: uN,
            toggleStyles: C$
          }, n)), this._updateHistoryDelayer = this._register(new bg(500)), this._register(this._findInput.onInput(async a => {
            (!e.checkImeCompletionState || !this._findInput.isImeSessionInProgress) && (this._foundMatch = this._onInputChanged(), e.showResultCount && (await this.updateResultCount()), this.updateButtons(this._foundMatch), this.focusFindBox(), this._delayedUpdateHistory());
          })), this._findInput.setRegex(!!this.state.isRegex), this._findInput.setCaseSensitive(!!this.state.matchCase), this._findInput.setWholeWords(!!this.state.wholeWord), this._register(this._findInput.onDidOptionChange(() => {
            this.state.change({
              isRegex: this._findInput.getRegex(),
              wholeWord: this._findInput.getWholeWords(),
              matchCase: this._findInput.getCaseSensitive()
            }, !0);
          })), this._register(this.state.onFindReplaceStateChange(() => {
            this._findInput.setRegex(this.state.isRegex), this._findInput.setWholeWords(this.state.wholeWord), this._findInput.setCaseSensitive(this.state.matchCase), this.findFirst();
          })), this.prevBtn = this._register(new iZ({
            label: Ibp + (e.previousMatchActionId ? this._getKeybinding(e.previousMatchActionId) : ""),
            icon: PHi,
            onTrigger: () => {
              this.find(!0);
            }
          }, i)), this.nextBtn = this._register(new iZ({
            label: xbp + (e.nextMatchActionId ? this._getKeybinding(e.nextMatchActionId) : ""),
            icon: LHi,
            onTrigger: () => {
              this.find(!1);
            }
          }, i));
          const s = this._register(new iZ({
            label: Abp + (e.closeWidgetActionId ? this._getKeybinding(e.closeWidgetActionId) : ""),
            icon: f6e,
            onTrigger: () => {
              this.hide();
            }
          }, i));
          this._innerDomNode = document.createElement("div"), this._innerDomNode.classList.add("simple-find-part"), this._innerDomNode.appendChild(this._findInput.domNode), this._innerDomNode.appendChild(this.prevBtn.domNode), this._innerDomNode.appendChild(this.nextBtn.domNode), this._innerDomNode.appendChild(s.domNode), this._domNode = document.createElement("div"), this._domNode.classList.add("simple-find-part-wrapper"), this._domNode.appendChild(this._innerDomNode), this.onkeyup(this._innerDomNode, a => {
            if (a.equals(ve.Escape)) {
              this.hide(), a.preventDefault();
              return;
            }
          }), this._focusTracker = this._register(uw(this._innerDomNode)), this._register(this._focusTracker.onDidFocus(this._onFocusTrackerFocus.bind(this))), this._register(this._focusTracker.onDidBlur(this._onFocusTrackerBlur.bind(this))), this._findInputFocusTracker = this._register(uw(this._findInput.domNode)), this._register(this._findInputFocusTracker.onDidFocus(this._onFindInputFocusTrackerFocus.bind(this))), this._register(this._findInputFocusTracker.onDidBlur(this._onFindInputFocusTrackerBlur.bind(this))), this._register(Yt(this._innerDomNode, "click", a => {
            a.stopPropagation();
          })), e?.showResultCount && (this._domNode.classList.add("result-count"), this._matchesCount = document.createElement("div"), this._matchesCount.className = "matchesCount", this._findInput.domNode.insertAdjacentElement("afterend", this._matchesCount), this._register(this._findInput.onDidChange(async () => {
            await this.updateResultCount();
          })), this._register(this._findInput.onDidOptionChange(async () => {
            this._foundMatch = this._onInputChanged(), await this.updateResultCount(), this.focusFindBox(), this._delayedUpdateHistory();
          })));
          let o = e?.initialWidth;
          if (o && (o = o < X7n ? X7n : o, this._domNode.style.width = `${o}px`), e?.enableSash) {
            const a = o ?? X7n;
            let c = a;
            const l = this._register(new bve(this._innerDomNode, this, {
              orientation: Ap.VERTICAL,
              size: 1
            }));
            this._register(l.onDidStart(() => {
              c = parseFloat(Mgt(this._domNode).width);
            })), this._register(l.onDidChange(u => {
              const h = c + u.startX - u.currentX;
              h < a || (this._domNode.style.width = `${h}px`);
            })), this._register(l.onDidReset(u => {
              parseFloat(Mgt(this._domNode).width) === a ? this._domNode.style.width = "100%" : this._domNode.style.width = `${a}px`;
            }));
          }
        }
        getVerticalSashLeft(e) {
          return 0;
        }
        get inputValue() {
          return this._findInput.getValue();
        }
        get focusTracker() {
          return this._focusTracker;
        }
        _getKeybinding(e) {
          const t = this._keybindingService?.lookupKeybinding(e);
          return t ? ` (${t.getLabel()})` : "";
        }
        dispose() {
          super.dispose(), this._domNode?.remove();
        }
        isVisible() {
          return this._isVisible;
        }
        getDomNode() {
          return this._domNode;
        }
        getFindInputDomNode() {
          return this._findInput.domNode;
        }
        reveal(e, t = !0) {
          if (e && this._findInput.setValue(e), this._isVisible) {
            this._findInput.select();
            return;
          }
          this._isVisible = !0, this.updateResultCount(), this.layout(), setTimeout(() => {
            this._innerDomNode.classList.toggle("suppress-transition", !t), this._innerDomNode.classList.add("visible", "visible-transition"), this._innerDomNode.setAttribute("aria-hidden", "false"), this._findInput.select(), t || setTimeout(() => {
              this._innerDomNode.classList.remove("suppress-transition");
            }, 0);
          }, 0);
        }
        show(e) {
          e && !this._isVisible && this._findInput.setValue(e), this._isVisible = !0, this.layout(), setTimeout(() => {
            this._innerDomNode.classList.add("visible", "visible-transition"), this._innerDomNode.setAttribute("aria-hidden", "false");
          }, 0);
        }
        hide(e = !0) {
          this._isVisible && (this._innerDomNode.classList.toggle("suppress-transition", !e), this._innerDomNode.classList.remove("visible-transition"), this._innerDomNode.setAttribute("aria-hidden", "true"), setTimeout(() => {
            this._isVisible = !1, this.updateButtons(this._foundMatch), this._innerDomNode.classList.remove("visible", "suppress-transition");
          }, e ? 200 : 0));
        }
        layout(e = this._width) {
          if (this._width = e, !!this._isVisible && this._matchesCount) {
            let t = !1;
            X7n + Rbp + 28 >= e && (t = !0), this._innerDomNode.classList.toggle("reduced-find-widget", t);
          }
        }
        _delayedUpdateHistory() {
          this._updateHistoryDelayer.trigger(this._updateHistory.bind(this));
        }
        _updateHistory() {
          this._findInput.inputBox.addToHistory();
        }
        _getRegexValue() {
          return this._findInput.getRegex();
        }
        _getWholeWordValue() {
          return this._findInput.getWholeWords();
        }
        _getCaseSensitiveValue() {
          return this._findInput.getCaseSensitive();
        }
        updateButtons(e) {
          const t = this.inputValue.length > 0;
          this.prevBtn.setEnabled(this._isVisible && t && e), this.nextBtn.setEnabled(this._isVisible && t && e);
        }
        focusFindBox() {
          this.nextBtn.focus(), this._findInput.inputBox.focus();
        }
        async updateResultCount() {
          if (!this._matchesCount) {
            this.updateButtons(this._foundMatch);
            return;
          }
          const e = await this._getResultCount(),
            t = this.inputValue.length > 0 && e?.resultCount === 0;
          this._matchesCount.classList.toggle("no-results", t);
          let n = "";
          if (e?.resultCount) {
            let i = String(e.resultCount);
            e.resultCount >= this._matchesLimit && (i += "+");
            let r = String(e.resultIndex + 1);
            r === "0" && (r = "?"), n = GO(NHi, r, i);
          } else n = nwt;
          _x(this._announceSearchResults(n, this.inputValue)), this._matchesCount.textContent !== n && (this._matchesCount.textContent = "", this._matchesCount.appendChild(document.createTextNode(n))), this._foundMatch = !!e && e.resultCount > 0, this.updateButtons(this._foundMatch);
        }
        changeState(e) {
          this.state.change(e, !1);
        }
        _announceSearchResults(e, t) {
          return t ? e === nwt ? t === "" ? k(4967, null, e) : k(4968, null, e, t) : k(4969, null, e, t) : k(4966, null);
        }
      }, Mbp = Nt("simpleFindWidget.sashBorder", {
        dark: "#454545",
        light: "#C8C8C8",
        hcDark: "#6FC3DF",
        hcLight: "#0F4A85"
      }, k(4970, null)), yx((e, t) => {
        const n = e.getColor(Mbp);
        t.addRule(`.monaco-workbench .simple-find-part .monaco-sash { background-color: ${n}; border-color: ${n} }`);
      });
    }
  });
function Dbp(e) {
  const t = xr();
  let n, i;
  return il(() => {
    if (!(!n || i)) {
      try {
        const r = t.instantiationService.invokeFunction(u => u.get(Mv)),
          s = t.instantiationService.invokeFunction(u => u.get(Tn)),
          o = t.instantiationService.invokeFunction(u => u.get(_a)),
          a = t.instantiationService.invokeFunction(u => u.get(Yr));
        i = new Nbp(r, s, o, a, e.mountedEditors, e.multiDiffRef), n.appendChild(i.getDomNode()), e.onWidgetCreated(i);
        const l = t.instantiationService.invokeFunction(u => u.get(Wn)).onDidExecuteCommand(u => {
          if (u.commandId === "actions.find" && i) {
            const h = e.containerRef(),
              p = document.activeElement;
            if (!(!!(p instanceof Node && h?.contains(p)) || [...e.mountedEditors].some(([, {
              editor: v
            }]) => v.hasTextFocus()))) return;
            let f;
            for (const [v, {
              editor: b
            }] of e.mountedEditors) if (b.hasTextFocus()) {
              const y = b.getSelection();
              if (y && !y.isEmpty()) {
                const w = b.getModel();
                w && y.startLineNumber === y.endLineNumber && (f = w.getValueInRange(y));
              }
              break;
            }
            i.isVisible() ? f ? (i.updateSearchString(f), setTimeout(() => {
              i?.selectAllText();
            }, 0)) : setTimeout(() => {
              i?.focusInput(), i?.selectAllText();
            }, 0) : (i.show(f), setTimeout(() => {
              i?.focusInput(), f && i?.selectAllText();
            }, 0));
          } else if (u.commandId === "editor.action.nextMatchFindAction" && i) {
            const h = document.activeElement,
              p = e.containerRef();
            if (!p || !p.contains(h)) return;
            i.isVisible() || (i.show(), setTimeout(() => {
              i?.focusInput();
            }, 0)), i.find(!1);
          } else if (u.commandId === "editor.action.previousMatchFindAction" && i) {
            const h = document.activeElement,
              p = e.containerRef();
            if (!p || !p.contains(h)) return;
            i.isVisible() || (i.show(), setTimeout(() => {
              i?.focusInput();
            }, 0)), i.find(!0);
          }
        });
        Rn(() => {
          l.dispose();
        });
      } catch (r) {
        console.error("[ReviewChangesPane] Failed to initialize find widget:", r);
      }
      Rn(() => {
        i && (i.dispose(), i = void 0);
      });
    }
  }), (() => {
    var r = Pbp();
    return ou(s => {
      n = s, e.ref?.(s);
    }, r), r;
  })();
}