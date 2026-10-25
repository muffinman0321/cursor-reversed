var QVl,
  tpv,
  npv,
  ipv,
  rpv,
  spv,
  opv,
  apv,
  lpv,
  cpv,
  upv,
  dpv,
  hpv,
  Ofw = L({
    "ReviewChangesFileItem.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), iT(), x0(), gu(), CR(), vs(), Ve(), ba(), na(), Sn(), Fd(), boe(), _Re(), jXf(), Xk(), $o(), BT(), $B(), Ifw(), Zie(), Afw(), Mfw(), Vo(), CVe(), BF(), $Mn(), FF(), Zhv(), WVl(), Nfw(), Ohv(), wjf(), QVl = Ct("<span><span class=icon-container><span>"), tpv = Ct("<span class=app-layout-multi-diff-file-added>(New)"), npv = Ct("<span class=app-layout-multi-diff-file-deleted>(Deleted)"), ipv = Ct("<span class=app-layout-multi-diff-count-added>+"), rpv = Ct("<span class=app-layout-multi-diff-count-deleted>-"), spv = Ct("<div>"), opv = Ct("<div><div>"), apv = Ct("<span>"), lpv = Ct("<div>Renamed"), cpv = Ct("<div><div class=app-layout-multi-diff-item-header><div class=app-layout-multi-diff-item-header-content><div class=app-layout-multi-diff-file-info><div class=app-layout-multi-diff-file-dot><span class=app-layout-multi-diff-filename><span></span></span><span class=app-layout-multi-diff-counts-left aria-hidden=true></span></div></div><div class=app-layout-multi-diff-trailing-actions>"), upv = Ct("<span class=icon-container>"), dpv = Ct("<span class=app-layout-multi-diff-path-filename>"), hpv = Ct("<span class=app-layout-multi-diff-path-prefix><span>/");
    }
  }),
  Ffw = L({
    "reviewChangesFileList.css"() {}
  });
function pAs(t) {
  const e = as();
  let n;
  const i = [],
    r = new Map(),
    s = new Map(),
    o = new Map();
  let a;
  const l = new Map(),
    c = new Set(),
    u = new Map(),
    d = new Set(),
    h = new Pt();
  let p = !1;
  const f = vt(() => {
      let te;
      return t.listType === "flat" ? te = t.resources : te = t.groups.flatMap(ie => ie.resources), te;
    }),
    g = vt(() => t.listType === "flat" ? [] : t.groups),
    [_, b] = Yt(new Set()),
    y = te => {
      b(ie => {
        const re = new Set(ie);
        return re.has(te) ? re.delete(te) : re.add(te), re;
      });
    },
    S = vt(() => {
      const te = [],
        ie = _();
      return g().forEach((re, se) => {
        if (te.push({
          type: "group-header",
          groupIdx: se,
          title: re.title || "Untitled group"
        }), !ie.has(se)) {
          re.description && te.push({
            type: "group-description",
            groupIdx: se,
            description: re.description
          });
          for (const oe of re.resources) te.push(oe);
        }
      }), te;
    }),
    k = t.scrollable;
  Zn(() => {
    p = !0, d.forEach(te => clearTimeout(te)), d.clear(), h.dispose(), a && clearTimeout(a);
    for (const te of u.values()) te.dispose();
    u.clear();
  });
  const w = new Set(),
    T = new Map(),
    I = te => {
      const ie = window.setTimeout(() => {
        if (w.delete(ie), p) return;
        const re = document.querySelector(`[review-changes-resource-uri="${te}"]`);
        if (re) {
          const se = T.get(re);
          se && (re.removeEventListener("animationend", se), T.delete(re)), re.classList.remove("review-changes-scroll-highlight"), re.offsetWidth, re.classList.add("review-changes-scroll-highlight");
          const oe = () => {
            re.classList.remove("review-changes-scroll-highlight"), re.removeEventListener("animationend", oe), T.delete(re);
          };
          re.addEventListener("animationend", oe), T.set(re, oe);
        }
      }, 150);
      w.add(ie);
    };
  Zn(() => {
    w.forEach(te => window.clearTimeout(te)), w.clear();
    for (const [te, ie] of T) te.removeEventListener("animationend", ie), te.classList.remove("review-changes-scroll-highlight");
    T.clear();
  });
  const A = te => {
      const ie = t.containerRef();
      return ie !== void 0 ? ie.querySelector(`[review-changes-resource-uri="${te}"]`) : null;
    },
    P = te => {
      const ie = t.containerRef();
      if (ie === void 0) return;
      const re = te.getBoundingClientRect(),
        se = ie.getBoundingClientRect(),
        oe = se.height;
      return {
        relativeTop: re.top - se.top + k.getCurrentScrollPosition().scrollTop,
        containerHeight: oe
      };
    },
    M = vt(() => {
      const te = t.listType;
      return (ie, re, se, oe) => {
        const le = s.get(re),
          ce = le?.getTopForLineNumber(se) ?? 0,
          ae = le?.getScrollTop() ?? 0,
          de = ce - ae,
          ue = ie + de,
          pe = oe * .25;
        return Math.max(te === "flat" ? 8 : ZVl + 8, ue - pe);
      };
    }),
    N = te => {
      k.setScrollPositionNow({
        scrollTop: te
      });
    },
    O = vt(() => {
      const te = M();
      return (ie, re, se) => {
        const oe = window.setTimeout(() => {
          if (d.delete(oe), p) return;
          const le = A(ie);
          if (!le) return;
          const ce = P(le);
          if (!ce) return;
          const ae = te(ce.relativeTop, ie, re, ce.containerHeight);
          N(ae), se || I(ie);
        }, 50);
        d.add(oe);
      };
    }),
    U = vt(() => {
      const te = O();
      return (ie, re, se, oe) => {
        p || H1(() => {
          p || re.waitForDiff().then(() => {
            p || te(ie, se, oe);
          });
        }, h);
      };
    }),
    j = vt(() => {
      const te = O();
      return (ie, re, se, oe) => {
        p || H1(() => {
          p || (re.revealLineInCenter(se), te(ie, se, oe));
        }, h);
      };
    }),
    $ = vt(() => {
      const te = U(),
        ie = j();
      return (re, se, oe, le) => {
        let ce = 0;
        const ae = 3,
          de = () => {
            const ue = oe(re);
            if (ue) {
              te(re, ue, se, le);
              return;
            }
            if (ce += 1, ce < ae) {
              const me = window.setTimeout(() => {
                d.delete(me), !p && H1(() => {
                  p || de();
                }, h, window);
              }, 100);
              d.add(me);
              return;
            }
            const pe = o.get(re);
            if (pe) {
              ie(re, pe, se, le);
              return;
            }
            l.set(re, {
              lineNumber: se
            });
          };
        de();
      };
    }),
    H = vt(() => t.enableVirtualization !== void 0 ? t.enableVirtualization : f().length > 10),
    [W, z] = Yt(new Set());
  let K;
  const G = () => (K || (K = new IntersectionObserver(te => {
    z(ie => {
      const re = new Set(ie);
      return te.forEach(se => {
        const oe = se.target.getAttribute("data-resource-key");
        if (oe) if (se.isIntersecting) re.add(oe);else {
          const le = se.boundingClientRect,
            ce = window.innerHeight,
            ae = ce * .5;
          (le.bottom < -ae || le.top > ce + ae) && re.delete(oe);
        }
      }), re;
    });
  }, {
    rootMargin: "100px",
    threshold: 0
  })), K);
  jn(() => {
    H() || (K && (K.disconnect(), K = void 0), z(new Set(f().map(te => e.reviewChangesService.getResourceKey(te, t.diffViewMode)))));
  }), tu(() => {
    const te = document.getElementsByClassName("monaco-workbench")[0];
    if (te && !n) {
      const ie = document.createElement("div");
      ie.classList.add("app-layout-multi-diff-anchor", "monaco-editor"), te.appendChild(ie), n = ie;
    }
  }), Zn(() => {
    i.length = 0, r.clear(), s.clear(), l.clear(), c.clear(), K && K.disconnect();
    try {
      n && n.parentElement && n.remove();
    } catch {}
  });
  const Y = vt(() => {
    const te = U(),
      ie = $(),
      re = t.listType;
    return {
      expandAll: () => {
        r.forEach(se => se.expand());
      },
      collapseAll: () => {
        r.forEach(se => se.collapse());
      },
      expandAllGroups: () => {
        b(new Set());
      },
      collapseAllGroups: () => {
        const se = new Set(g().map((oe, le) => le));
        b(se);
      },
      expandResourceByUri: se => {
        const oe = s.get(se);
        oe && oe.expand();
      },
      scrollToResource: se => {
        const {
            modifiedUri: oe,
            lineNumber: le,
            omitHighlight: ce
          } = se,
          ae = f().length,
          de = c.size >= ae && ae > 0,
          ue = c.has(oe),
          pe = ye => i.find(Ce => {
            const De = Ce.getModifiedEditor().getModel();
            return (De ? De.uri.toString() : void 0) === ye;
          }),
          me = (ye, Te) => {
            const Ce = s.get(oe);
            Ce !== void 0 && Ce.expand(), te(oe, ye, Te, ce);
          };
        if (le !== void 0 && le > 0 && ue) {
          const ye = pe(oe);
          if (ye) {
            me(ye, le);
            return;
          }
          ie(oe, le, pe, ce);
          return;
        }
        !de && !ue && le !== void 0 && l.set(oe, {
          lineNumber: le
        });
        const fe = A(oe);
        if (fe === null || t.containerRef() === void 0) return;
        const be = P(fe);
        if (be === void 0) return;
        const {
          relativeTop: ge
        } = be;
        if (le !== void 0 && le > 0 && de) {
          const ye = pe(oe);
          if (ye !== void 0) {
            const Te = s.get(oe);
            Te !== void 0 && Te.expand(), te(oe, ye, le, ce);
            return;
          }
          ie(oe, le, pe, ce);
        }
        const _e = re === "flat" ? 8 : ZVl + 8,
          Ee = Math.max(_e, ge - _e + 4);
        N(Ee), ce || I(oe);
      },
      dismissHovers: () => {
        i.forEach(se => {
          try {
            const oe = se.getOriginalEditor(),
              le = se.getModifiedEditor();
            Q6.get(oe)?.hideContentHover(), Q6.get(le)?.hideContentHover(), wVe.get(oe)?.hideGlyphHover(), wVe.get(le)?.hideGlyphHover(), nct.get(oe)?.hideHoverWidget(), nct.get(le)?.hideHoverWidget();
          } catch {}
        });
      }
    };
  });
  jn(() => {
    const te = Y();
    t.ref && t.ref(te);
  });
  const Q = te => H() ? W().has(te) : !0,
    X = vt(() => {
      const te = Y(),
        ie = U(),
        re = H(),
        se = t.diffViewMode,
        oe = t.readonly,
        le = t.onReadonlyClick,
        ce = t.itemStyle,
        ae = t.onDiffEditorMount,
        de = t.onDiffEditorUnmount,
        ue = t.defaultCollapsed,
        pe = t.getShowKeep?.(),
        me = t.getShowUndo?.();
      return fe => {
        const be = e.reviewChangesService.getResourceKey(fe, se),
          ge = fe.modifiedUri?.toString();
        return Ie(Lfw, {
          resource: fe,
          style: ce,
          diffWidgets: i,
          addDiffWidget: _e => {
            i.push(_e);
          },
          registerSingleEditor: (_e, Ee) => {
            _e && o.set(_e, Ee);
          },
          overflowAnchorEl: n,
          setOverflowAnchorEl: _e => {
            n = _e;
          },
          showKeep: pe,
          showUndo: me,
          diffViewMode: se,
          parentRef: te,
          ref: _e => {
            r.set(be, _e), ge && s.set(ge, _e);
          },
          getIsVisible: () => Q(be),
          onIntersectionObserve: re ? _e => G().observe(_e) : void 0,
          readonly: oe,
          onReadonlyClick: le,
          get grouped() {
            return t.listType === "grouped";
          },
          get showGlyphMargin() {
            return t.showGlyphMargin;
          },
          defaultCollapsed: ue,
          get showOnlyCommentAreas() {
            return t.showOnlyCommentAreas;
          },
          get skipComposerContext() {
            return t.skipComposerContext;
          },
          onDiffEditorMount: (_e, Ee, ye) => {
            const Te = _e.modifiedUri?.toString() || _e.originalUri?.toString();
            if (Te && c.add(Te), Te) {
              u.get(Te)?.dispose();
              const De = !!_e.lineCommentHandler,
                Re = _e.createCommentRenderer(Ee, ye, De ? e.githubPRService : void 0, De ? () => {
                  const Fe = _e.comments.get()[0]?.metadata?.prUrl;
                  Fe && e.githubPRService.getOrFetchPRDetails(Fe, !0);
                } : void 0);
              u.set(Te, Re);
            }
            if (ae?.(_e, Ee, ye), c.size === f().length && l.size > 0) {
              const [De, Re] = l.entries().next().value || [];
              De && Re && (l.delete(De), setTimeout(() => {
                te.scrollToResource({
                  modifiedUri: De,
                  lineNumber: Re.lineNumber
                });
              }, 100));
            } else if (Te && l.has(Te)) {
              const De = l.get(Te);
              if (l.delete(Te), De?.lineNumber !== void 0 && De.lineNumber > 0) {
                const Re = Te ? s.get(Te) : void 0;
                Re && Re.expand(), requestAnimationFrame(() => {
                  const Me = i.find(Fe => {
                    const we = Fe.getModifiedEditor().getModel();
                    return (we ? we.uri.toString() : void 0) === Te;
                  });
                  Me && ie(Te, Me, De.lineNumber);
                });
              }
            }
          },
          onDiffEditorUnmount: _e => {
            const Ee = _e.modifiedUri?.toString() || _e.originalUri?.toString();
            Ee !== void 0 && c.delete(Ee), Ee !== void 0 && o.delete(Ee), Ee !== void 0 && (u.get(Ee)?.dispose(), u.delete(Ee)), de?.(_e);
          }
        });
      };
    });
  return [Ie(Bt, {
    get when() {
      return t.isLoading;
    },
    get children() {
      var te = ppv();
      return je(te, Ie(MDe, {
        size: 20
      })), te;
    }
  }), Ie(Bt, {
    get when() {
      return !t.isLoading;
    },
    get children() {
      return [Ie(Bt, {
        get when() {
          return f().length === 0;
        },
        get children() {
          var te = mpv();
          return te.addEventListener("mousedown", ie => {
            ie.preventDefault(), ie.currentTarget.focus();
          }), te.style.setProperty("width", "100%"), te.style.setProperty("padding", "0 16px"), te.style.setProperty("text-align", "center"), te.style.setProperty("box-sizing", "border-box"), je(te, () => t.emptyMessage), te;
        }
      }), Ie(Bt, {
        get when() {
          return f().length > 0;
        },
        get children() {
          return Ie(o2, {
            get children() {
              return [Ie(Up, {
                get when() {
                  return t.listType === "flat";
                },
                get children() {
                  return Ie(Nu, {
                    get each() {
                      return f();
                    },
                    children: te => X()(te)
                  });
                }
              }), Ie(Up, {
                get when() {
                  return t.listType === "grouped";
                },
                get children() {
                  return Ie(Nu, {
                    get each() {
                      return S();
                    },
                    children: (te, ie) => Ie(o2, {
                      get children() {
                        return [Ie(Up, {
                          get when() {
                            return vpv(te) && te;
                          },
                          children: re => {
                            const se = () => !_().has(re().groupIdx),
                              le = S()[ie() + 1],
                              ce = () => le !== void 0 && !JVl(le);
                            return (() => {
                              var ae = fpv(),
                                de = ae.firstChild,
                                ue = de.firstChild,
                                pe = de.nextSibling;
                              return ae.addEventListener("click", me => {
                                const fe = window.getSelection();
                                fe && fe.toString().length > 0 || y(re().groupIdx);
                              }), ae.style.setProperty("top", "0px"), ae.style.setProperty("box-sizing", "border-box"), ae.style.setProperty("height", "26px"), je(pe, () => re().title), Wn(me => {
                                var fe = se() ? "true" : "false",
                                  be = ce() ? "4px" : void 0,
                                  ge = se() ? ni.asClassName(yt.chevronDown) : ni.asClassName(yt.chevronRight);
                                return fe !== me.e && So(ae, "aria-expanded", me.e = fe), be !== me.t && ((me.t = be) != null ? ae.style.setProperty("margin-bottom", be) : ae.style.removeProperty("margin-bottom")), ge !== me.a && Lr(ue, me.a = ge), me;
                              }, {
                                e: void 0,
                                t: void 0,
                                a: void 0
                              }), ae;
                            })();
                          }
                        }), Ie(Up, {
                          get when() {
                            return JVl(te) && te;
                          },
                          children: re => (() => {
                            var se = gpv();
                            return je(se, () => re().description), se;
                          })()
                        }), Ie(Up, {
                          get when() {
                            return _pv(te) && te;
                          },
                          children: re => X()(re())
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
var ppv,
  mpv,
  fpv,
  gpv,
  ZVl,
  vpv,
  JVl,
  _pv,
  bpv = L({
    "ReviewChangesFileList.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), CR(), vs(), Ve(), na(), aQf(), SEn(), LEl(), Vo(), qut(), uFi(), zVl(), Ofw(), Ffw(), ppv = Ct('<div class="py-[120px] text-center opacity-70">'), mpv = Ct('<div class="review-changes-empty-state opacity-70"tabindex=0>'), fpv = Ct("<div class=review-changes-group__header><span class=review-changes-group__chevron><span></span></span><span class=review-changes-group__title>"), gpv = Ct("<div class=review-changes-group__description>"), ZVl = 26, vpv = t => "type" in t && t.type === "group-header", JVl = t => "type" in t && t.type === "group-description", _pv = t => t instanceof XO;
    }
  }),
  Bfw = L({
    "simpleFindWidget.css"() {}
  }),
  ypv,
  Spv,
  kpv,
  wpv,
  Cpv,
  pFi,
  Tpv,
  CRt,
  Epv,
  _Jt = L({
    "simpleFindWidget.js"() {
      "use strict";

      E(), Bfw(), Lt(), qn(), MY(), Xn(), Oa(), Y8a(), AZp(), h0i(), v_(), jl(), Da(), LXr(), gD(), pM(), w0e(), Ip(), ypv = D(4961, null), Spv = D(4962, null), kpv = D(4963, null), wpv = D(4964, null), Cpv = D(4965, null), pFi = 310, Tpv = 73, CRt = class extends S4 {
        constructor(t, e, n, i, r) {
          super(), this._keybindingService = r, this._isVisible = !1, this._foundMatch = !1, this._width = 0, this.state = this._register(new K8a()), this._matchesLimit = t.matchesLimit ?? Number.MAX_SAFE_INTEGER, this._findInput = this._register(new d0i(null, e, {
            label: ypv,
            placeholder: Spv,
            validation: a => {
              if (a.length === 0 || !this._findInput.getRegex()) return null;
              try {
                return new RegExp(a), null;
              } catch (l) {
                return this._foundMatch = !1, this.updateButtons(this._foundMatch), {
                  content: l.message
                };
              }
            },
            showCommonFindToggles: t.showCommonFindToggles,
            appendCaseSensitiveLabel: t.appendCaseSensitiveActionId ? this._getKeybinding(t.appendCaseSensitiveActionId) : void 0,
            appendRegexLabel: t.appendRegexActionId ? this._getKeybinding(t.appendRegexActionId) : void 0,
            appendWholeWordsLabel: t.appendWholeWordsActionId ? this._getKeybinding(t.appendWholeWordsActionId) : void 0,
            showHistoryHint: () => p0i(r),
            inputBoxStyles: gRe,
            toggleStyles: CHe
          }, n)), this._updateHistoryDelayer = this._register(new OI(500)), this._register(this._findInput.onInput(async a => {
            (!t.checkImeCompletionState || !this._findInput.isImeSessionInProgress) && (this._foundMatch = this._onInputChanged(), t.showResultCount && (await this.updateResultCount()), this.updateButtons(this._foundMatch), this.focusFindBox(), this._delayedUpdateHistory());
          })), this._findInput.setRegex(!!this.state.isRegex), this._findInput.setCaseSensitive(!!this.state.matchCase), this._findInput.setWholeWords(!!this.state.wholeWord), this._register(this._findInput.onDidOptionChange(() => {
            this.state.change({
              isRegex: this._findInput.getRegex(),
              wholeWord: this._findInput.getWholeWords(),
              matchCase: this._findInput.getCaseSensitive()
            }, !0);
          })), this._register(this.state.onFindReplaceStateChange(() => {
            this._findInput.setRegex(this.state.isRegex), this._findInput.setWholeWords(this.state.wholeWord), this._findInput.setCaseSensitive(this.state.matchCase), this.findFirst();
          })), this.prevBtn = this._register(new oqe({
            label: kpv + (t.previousMatchActionId ? this._getKeybinding(t.previousMatchActionId) : ""),
            icon: nUa,
            onTrigger: () => {
              this.find(!0);
            }
          }, i)), this.nextBtn = this._register(new oqe({
            label: wpv + (t.nextMatchActionId ? this._getKeybinding(t.nextMatchActionId) : ""),
            icon: iUa,
            onTrigger: () => {
              this.find(!1);
            }
          }, i));
          const s = this._register(new oqe({
            label: Cpv + (t.closeWidgetActionId ? this._getKeybinding(t.closeWidgetActionId) : ""),
            icon: g2r,
            onTrigger: () => {
              this.hide();
            }
          }, i));
          this._innerDomNode = document.createElement("div"), this._innerDomNode.classList.add("simple-find-part"), this._innerDomNode.appendChild(this._findInput.domNode), this._innerDomNode.appendChild(this.prevBtn.domNode), this._innerDomNode.appendChild(this.nextBtn.domNode), this._innerDomNode.appendChild(s.domNode), this._domNode = document.createElement("div"), this._domNode.classList.add("simple-find-part-wrapper"), this._domNode.appendChild(this._innerDomNode), this.onkeyup(this._innerDomNode, a => {
            if (a.equals(Xe.Escape)) {
              this.hide(), a.preventDefault();
              return;
            }
          }), this._focusTracker = this._register(U3(this._innerDomNode)), this._register(this._focusTracker.onDidFocus(this._onFocusTrackerFocus.bind(this))), this._register(this._focusTracker.onDidBlur(this._onFocusTrackerBlur.bind(this))), this._findInputFocusTracker = this._register(U3(this._findInput.domNode)), this._register(this._findInputFocusTracker.onDidFocus(this._onFindInputFocusTrackerFocus.bind(this))), this._register(this._findInputFocusTracker.onDidBlur(this._onFindInputFocusTrackerBlur.bind(this))), this._register(si(this._innerDomNode, "click", a => {
            a.stopPropagation();
          })), t?.showResultCount && (this._domNode.classList.add("result-count"), this._matchesCount = document.createElement("div"), this._matchesCount.className = "matchesCount", this._findInput.domNode.insertAdjacentElement("afterend", this._matchesCount), this._register(this._findInput.onDidChange(async () => {
            await this.updateResultCount();
          })), this._register(this._findInput.onDidOptionChange(async () => {
            this._foundMatch = this._onInputChanged(), await this.updateResultCount(), this.focusFindBox(), this._delayedUpdateHistory();
          })));
          let o = t?.initialWidth;
          if (o && (o = o < pFi ? pFi : o, this._domNode.style.width = `${o}px`), t?.enableSash) {
            const a = o ?? pFi;
            let l = a;
            const c = this._register(new A6e(this._innerDomNode, this, {
              orientation: D_.VERTICAL,
              size: 1
            }));
            this._register(c.onDidStart(() => {
              l = parseFloat(Dyt(this._domNode).width);
            })), this._register(c.onDidChange(u => {
              const d = l + u.startX - u.currentX;
              d < a || (this._domNode.style.width = `${d}px`);
            })), this._register(c.onDidReset(u => {
              parseFloat(Dyt(this._domNode).width) === a ? this._domNode.style.width = "100%" : this._domNode.style.width = `${a}px`;
            }));
          }
        }
        getVerticalSashLeft(t) {
          return 0;
        }
        get inputValue() {
          return this._findInput.getValue();
        }
        get focusTracker() {
          return this._focusTracker;
        }
        _getKeybinding(t) {
          const e = this._keybindingService?.lookupKeybinding(t);
          return e ? ` (${e.getLabel()})` : "";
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
        reveal(t, e = !0) {
          if (t && this._findInput.setValue(t), this._isVisible) {
            this._findInput.select();
            return;
          }
          this._isVisible = !0, this.updateResultCount(), this.layout(), setTimeout(() => {
            this._innerDomNode.classList.toggle("suppress-transition", !e), this._innerDomNode.classList.add("visible", "visible-transition"), this._innerDomNode.setAttribute("aria-hidden", "false"), this._findInput.select(), e || setTimeout(() => {
              this._innerDomNode.classList.remove("suppress-transition");
            }, 0);
          }, 0);
        }
        show(t) {
          t && !this._isVisible && this._findInput.setValue(t), this._isVisible = !0, this.layout(), setTimeout(() => {
            this._innerDomNode.classList.add("visible", "visible-transition"), this._innerDomNode.setAttribute("aria-hidden", "false");
          }, 0);
        }
        hide(t = !0) {
          this._isVisible && (this._innerDomNode.classList.toggle("suppress-transition", !t), this._innerDomNode.classList.remove("visible-transition"), this._innerDomNode.setAttribute("aria-hidden", "true"), setTimeout(() => {
            this._isVisible = !1, this.updateButtons(this._foundMatch), this._innerDomNode.classList.remove("visible", "suppress-transition");
          }, t ? 200 : 0));
        }
        layout(t = this._width) {
          if (this._width = t, !!this._isVisible && this._matchesCount) {
            let e = !1;
            pFi + Tpv + 28 >= t && (e = !0), this._innerDomNode.classList.toggle("reduced-find-widget", e);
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
        updateButtons(t) {
          const e = this.inputValue.length > 0;
          this.prevBtn.setEnabled(this._isVisible && e && t), this.nextBtn.setEnabled(this._isVisible && e && t);
        }
        focusFindBox() {
          this.nextBtn.focus(), this._findInput.inputBox.focus();
        }
        async updateResultCount() {
          if (!this._matchesCount) {
            this.updateButtons(this._foundMatch);
            return;
          }
          const t = await this._getResultCount(),
            e = this.inputValue.length > 0 && t?.resultCount === 0;
          this._matchesCount.classList.toggle("no-results", e);
          let n = "";
          if (t?.resultCount) {
            let i = String(t.resultCount);
            t.resultCount >= this._matchesLimit && (i += "+");
            let r = String(t.resultIndex + 1);
            r === "0" && (r = "?"), n = gY(rUa, r, i);
          } else n = m0i;
          nhe(this._announceSearchResults(n, this.inputValue)), this._matchesCount.textContent !== n && (this._matchesCount.textContent = "", this._matchesCount.appendChild(document.createTextNode(n))), this._foundMatch = !!t && t.resultCount > 0, this.updateButtons(this._foundMatch);
        }
        changeState(t) {
          this.state.change(t, !1);
        }
        _announceSearchResults(t, e) {
          return e ? t === m0i ? e === "" ? D(4967, null, t) : D(4968, null, t, e) : D(4969, null, t, e) : D(4966, null);
        }
      }, Epv = bn("simpleFindWidget.sashBorder", {
        dark: "#454545",
        light: "#C8C8C8",
        hcDark: "#6FC3DF",
        hcLight: "#0F4A85"
      }, D(4970, null)), Yte((t, e) => {
        const n = t.getColor(Epv);
        e.addRule(`.monaco-workbench .simple-find-part .monaco-sash { background-color: ${n}; border-color: ${n} }`);
      });
    }
  });
function Ipv(t) {
  const e = as();
  let n, i;
  return tu(() => {
    if (!(!n || i)) {
      try {
        const r = e.instantiationService.invokeFunction(u => u.get(XN)),
          s = e.instantiationService.invokeFunction(u => u.get(Dr)),
          o = e.instantiationService.invokeFunction(u => u.get(iv)),
          a = e.instantiationService.invokeFunction(u => u.get(Nl));
        i = new Rpv(r, s, o, a, t.mountedEditors, t.multiDiffRef), n.appendChild(i.getDomNode()), t.onWidgetCreated(i);
        const c = e.instantiationService.invokeFunction(u => u.get(sr)).onDidExecuteCommand(u => {
          if (u.commandId === "actions.find" && i) {
            const d = t.containerRef(),
              h = document.activeElement;
            if (!(!!(h instanceof Node && d?.contains(h)) || [...t.mountedEditors].some(([, {
              editor: g
            }]) => g.hasTextFocus()))) return;
            let f;
            for (const [g, {
              editor: _
            }] of t.mountedEditors) if (_.hasTextFocus()) {
              const b = _.getSelection();
              if (b && !b.isEmpty()) {
                const y = _.getModel();
                y && b.startLineNumber === b.endLineNumber && (f = y.getValueInRange(b));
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
            const d = document.activeElement,
              h = t.containerRef();
            if (!h || !h.contains(d)) return;
            i.isVisible() || (i.show(), setTimeout(() => {
              i?.focusInput();
            }, 0)), i.find(!1);
          } else if (u.commandId === "editor.action.previousMatchFindAction" && i) {
            const d = document.activeElement,
              h = t.containerRef();
            if (!h || !h.contains(d)) return;
            i.isVisible() || (i.show(), setTimeout(() => {
              i?.focusInput();
            }, 0)), i.find(!0);
          }
        });
        Zn(() => {
          c.dispose();
        });
      } catch (r) {
        console.error("[ReviewChangesPane] Failed to initialize find widget:", r);
      }
      Zn(() => {
        i && (i.dispose(), i = void 0);
      });
    }
  }), (() => {
    var r = xpv();
    return td(s => {
      n = s, t.ref?.(s);
    }, r), r;
  })();
}