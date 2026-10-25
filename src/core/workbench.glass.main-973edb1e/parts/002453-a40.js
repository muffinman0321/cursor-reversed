function a40(t) {
  const e = as(),
    n = KKt({
      handle: t.composerDataHandle,
      composerChatService: e.composerChatService
    }),
    i = vt(() => t.pendingDecision.clientSideTool === St.ASK_QUESTION),
    r = vt(() => {
      if (!i()) return null;
      const pe = e.composerDataService.getComposerCapability(t.composerDataHandle, lo.TOOL_FORMER),
        me = pe ? kRi(pe, t.pendingDecision.toolCallId) : void 0;
      return me ? {
        bubbleId: me.bubbleId,
        data: me.bubbleData
      } : null;
    }),
    s = vt(() => r()?.data.params),
    o = vt(() => s()?.questions ?? []),
    a = vt(() => {
      if (!i()) return !1;
      const pe = r();
      return pe ? pe.data.status === "loading" : !0;
    }),
    l = vt(() => t.pendingDecision.toolCallId),
    c = vt(() => r()?.bubbleId),
    [u, d] = Yt({}),
    [h, p] = Yt({});
  let f = !1;
  const g = new Set(),
    _ = {},
    [b, y] = Yt(0),
    [S, k] = Yt(-1),
    [w, T] = Yt(!1),
    [I, A] = Yt(!1);
  let P;
  jn(() => {
    const pe = l();
    P !== void 0 && P !== pe && (T(!1), ws(() => G())?.setScrollPositionNow({
      scrollTop: 0
    })), P = pe;
  });
  const [M, N] = Yt(!1),
    O = e.instantiationService.invokeFunction(pe => pe.get(Pl)),
    U = xC(e.uiOverlayService.dialogData),
    j = vt(() => !!U()),
    $ = vt(() => {
      const pe = o();
      return pe.length > 0 && b() === pe.length - 1;
    });
  let H;
  const W = [];
  let z, K;
  const [G, Y] = Yt(void 0),
    Q = pe => {
      const me = G();
      if (!me || !H) return;
      const fe = W[pe];
      if (!fe) return;
      const be = fe.offsetTop,
        ge = me.getScrollDimensions(),
        _e = Math.max(0, ge.scrollHeight - ge.height),
        Ee = Math.max(0, Math.min(be, _e));
      me.setScrollPositionSmooth({
        scrollTop: Ee
      });
    };
  let X;
  jn(() => {
    const pe = b(),
      me = o();
    if (w() || pe < 0 || pe >= me.length || !H || X === pe) {
      pe >= 0 && pe < me.length && (X = pe);
      return;
    }
    if (X !== void 0) {
      const fe = setTimeout(() => Q(pe), 0);
      Zn(() => {
        clearTimeout(fe);
      });
    }
    X = pe;
  }), jn(() => {
    o().length === 0 && (g.clear(), W.length = 0, X = void 0);
  }), jn(() => {
    const pe = r(),
      me = o();
    if (!pe || me.length === 0) {
      d({}), p({}), f = !1;
      return;
    }
    const fe = pe.data.additionalData,
      be = fe?.currentSelections,
      ge = fe?.freeformTexts,
      _e = {},
      Ee = {};
    me.forEach(ye => {
      _e[ye.id] = be?.[ye.id] ?? [], Ee[ye.id] = ge?.[ye.id] ?? "";
    }), d(_e), p(Ee), f || (f = !0, y($Pf(me, _e)), k(-1));
  }), tu(() => {
    const pe = O.onShow(() => {
        N(!0);
      }),
      me = O.onHide(() => {
        N(!1);
      });
    Zn(() => {
      pe.dispose(), me.dispose();
    });
  });
  const ee = () => {
      if (!r() || M() || j() || !z) return !1;
      const pe = e.window.document.activeElement;
      if (!pe) return !1;
      if (pe instanceof HTMLElement) {
        if (pe.tagName === "INPUT" || pe.tagName === "TEXTAREA" || pe.isContentEditable) return !1;
        const me = e.window.document.querySelector(".ai-input-full-input-box.full-input-box");
        if (me && (pe === me || me.contains(pe))) return !1;
      }
      return !!(pe instanceof HTMLElement && (K === void 0 && (K = e.window.document.querySelector(".composer-messages-container")), K && (pe === K || K.contains(pe))) || z.contains(pe));
    },
    te = (pe, me) => {
      const fe = e.composerDataService.getComposerCapability(t.composerDataHandle, lo.TOOL_FORMER),
        be = c(),
        ge = l();
      fe && be && ge && GPf({
        capability: fe,
        bubbleId: be,
        toolCallId: ge,
        draft: {
          selections: pe,
          freeformTexts: me,
          freeformRichTexts: {}
        }
      });
    },
    ie = (pe, me) => {
      if (I()) return;
      const fe = o(),
        ge = fe.find(_e => _e.id === pe)?.allowMultiple ?? !1;
      d(_e => {
        const Ee = _e[pe] ?? [],
          ye = UPf(Ee, me, ge),
          Te = {
            ..._e,
            [pe]: ye
          };
        if (te(Te, h()), !ge && ye.length > 0 && me !== kX && !xvl(fe, Te)) {
          const Ce = Rvl(fe, pe, Te);
          Ce >= 0 && (y(Ce), k(-1));
        }
        return Te;
      });
    },
    re = (pe, me) => {
      I() || p(fe => {
        const be = {
          ...fe,
          [pe]: me
        };
        return te(u(), be), be;
      });
    },
    se = pe => {
      pe && (pe.style.height = "auto", pe.style.height = `${pe.scrollHeight}px`);
    },
    oe = vt(() => xvl(o(), u())),
    le = vt(() => bi0(o(), u())),
    ce = () => {
      T(!w()), z?.focus();
    },
    ae = async () => {
      if (I() || !oe() || !l() || !c()) return;
      const pe = e.composerDataService.getComposerCapability(t.composerDataHandle, lo.TOOL_FORMER);
      if (!pe) return;
      const me = pe.getBubbleData(c());
      if (!me || me.tool !== St.ASK_QUESTION) return;
      const fe = me.params;
      if (fe) {
        A(!0);
        try {
          const be = await CRi({
            capability: pe,
            toolCallId: l(),
            bubbleId: c(),
            decision: {
              kind: "answer",
              params: fe,
              draft: {
                selections: u(),
                freeformTexts: h(),
                freeformRichTexts: {}
              }
            },
            commit: n.commit(() => e.composerDataService.manuallyPersistComposerOrThrow(t.composerDataHandle.composerId))
          });
          be.kind !== "settled" && be.kind !== "busy" && e.notificationService.error("Could not submit the questionnaire. Please try again.");
        } catch {
          e.notificationService.error("Could not submit the questionnaire. Please try again.");
        } finally {
          A(!1);
        }
      }
    },
    de = async () => {
      if (I() || !l() || !c()) return;
      const pe = l(),
        me = c(),
        fe = e.composerDataService.getComposerCapability(t.composerDataHandle, lo.TOOL_FORMER);
      if (!fe) return;
      const be = s();
      if (be) {
        A(!0);
        try {
          const ge = await CRi({
            capability: fe,
            toolCallId: pe,
            bubbleId: me,
            decision: {
              kind: "skip",
              params: be,
              reason: "user"
            },
            commit: n.commit(() => e.composerDataService.manuallyPersistComposerOrThrow(t.composerDataHandle.composerId))
          });
          ge.kind !== "settled" && ge.kind !== "busy" && e.notificationService.error("Could not skip the questionnaire. Please try again.");
        } catch {
          e.notificationService.error("Could not skip the questionnaire. Please try again.");
        } finally {
          A(!1);
        }
      }
    },
    ue = pe => {
      const me = o();
      if (me.length === 0) return;
      const be = (b() + pe + me.length) % me.length;
      y(be), k(-1);
    };
  return tu(() => {
    const pe = me => {
      if (me.target instanceof HTMLInputElement || me.target instanceof HTMLTextAreaElement || me.metaKey || me.ctrlKey || me.altKey || !ee()) return;
      if (w()) {
        const Re = e.window.document.activeElement;
        !!z && z.contains(Re) && (me.key === "Enter" || me.key === " ") && (me.preventDefault(), me.stopPropagation(), me.stopImmediatePropagation(), ce());
        return;
      }
      const fe = o();
      if (fe.length === 0) return;
      const be = b(),
        ge = S(),
        _e = fe[be];
      if (!_e) return;
      const Ee = Ads(_e.options),
        ye = Ee.length + 1,
        Te = ge >= 0,
        Ce = Re => {
          if (!Te) k(0);else {
            const Me = (ge + Re + ye) % ye;
            k(Me);
          }
        },
        De = () => {
          const Re = Te ? ge : 0;
          Te || k(0), Re >= 0 && Re < ye && (Re < Ee.length ? ie(_e.id, Ee[Re].id) : ie(_e.id, kX));
        };
      switch (me.key) {
        case "Tab":
          {
            me.preventDefault(), me.stopPropagation(), me.stopImmediatePropagation();
            const Re = me.shiftKey ? -1 : 1,
              Me = (be + Re + fe.length) % fe.length;
            y(Me), k(-1);
            return;
          }
        case "ArrowDown":
        case "ArrowRight":
          me.preventDefault(), Ce(1);
          break;
        case "ArrowUp":
        case "ArrowLeft":
          me.preventDefault(), Ce(-1);
          break;
        case " ":
          me.preventDefault(), De(), (Te ? ge : 0) >= Ee.length && setTimeout(() => _[_e.id]?.focus(), 0);
          break;
        case "Enter":
          me.preventDefault(), !me.ctrlKey && !me.metaKey && oe() && ae();
          break;
        case "Escape":
          me.preventDefault(), de();
          break;
        default:
          if (me.key.length === 1) {
            const Re = me.key.toUpperCase().charCodeAt(0) - 65;
            Re >= 0 && Re < ye && (me.preventDefault(), Re < Ee.length ? ie(_e.id, Ee[Re].id) : (ie(_e.id, kX), setTimeout(() => _[_e.id]?.focus(), 0)), k(-1));
          }
          break;
      }
    };
    window.addEventListener("keydown", pe, {
      capture: !0
    }), Zn(() => {
      window.removeEventListener("keydown", pe, {
        capture: !0
      });
    });
  }), Ie(Bt, {
    get when() {
      return Kr(() => !!i())() && o().length > 0;
    },
    get children() {
      var pe = ZBg(),
        me = pe.firstChild,
        fe = me.firstChild,
        be = fe.nextSibling,
        ge = me.nextSibling,
        _e = ge.firstChild,
        Ee = _e.firstChild;
      return td(ye => {
        z = ye, requestAnimationFrame(() => {
          ye?.focus();
        });
      }, pe), me.addEventListener("click", () => {
        w() && ce();
      }), je(me, Ie(Bt, {
        get when() {
          return Kr(() => !!w())() && o().length > 0;
        },
        get children() {
          var ye = KBg(),
            Te = ye.firstChild,
            Ce = Te.nextSibling,
            De = Ce.nextSibling;
          return je(ye, le, Te), je(ye, () => o().length, Ce), ye;
        }
      }), null), je(me, Ie(Bt, {
        get when() {
          return Kr(() => !w())() && o().length > 0;
        },
        get children() {
          var ye = YBg(),
            Te = ye.firstChild,
            Ce = Te.firstChild;
          return je(ye, Ie(Z_, {
            get codicon() {
              return yt.chevronUp;
            },
            size: 16,
            iconClass: "composer-questionnaire-toolbar-stepper-icon",
            onClick: De => {
              De.stopPropagation(), ue(-1);
            },
            hintText: "Previous question"
          }), Te), je(Te, () => b() + 1, Ce), je(Te, () => o().length, null), je(ye, Ie(Z_, {
            get codicon() {
              return yt.chevronDown;
            },
            size: 16,
            iconClass: "composer-questionnaire-toolbar-stepper-icon",
            onClick: De => {
              De.stopPropagation(), ue(1);
            },
            hintText: "Next question"
          }), null), ye;
        }
      }), null), je(me, Ie(Z_, {
        get codicon() {
          return w() ? yt.chevronUp : yt.chevronDown;
        },
        size: 16,
        class: "composer-questionnaire-toolbar-collapse-button",
        iconClass: "!text-[11px]",
        onClick: ye => {
          ye.stopPropagation(), ce();
        },
        get hintText() {
          return w() ? "Expand questions" : "Minimize questions";
        }
      }), null), je(Ee, Ie(sct, {
        useResizeObserver: !0,
        maxHeight: 200,
        contentStyle: {
          display: "flex",
          "flex-direction": "column",
          gap: "12px"
        },
        innerContainerStyle: {
          "min-height": "unset"
        },
        scrollingDirection: "vertical",
        nonReactiveElementOptions: {
          alwaysConsumeMouseWheel: !0
        },
        setScrollableRef: Y,
        children: ye => (() => {
          var Te = JBg();
          return td(Ce => {
            ye(Ce), H = Ce;
          }, Te), je(Te, Ie(Nu, {
            get each() {
              return o();
            },
            children: (Ce, De) => {
              const Re = () => b() === De(),
                Me = () => u()[Ce.id] ?? [],
                Fe = () => Me().length > 0,
                we = (() => {
                  const $e = !g.has(Ce.id);
                  return $e && g.add(Ce.id), $e;
                })();
              return (() => {
                var $e = e7g(),
                  Le = $e.firstChild,
                  qe = Le.firstChild,
                  Ue = qe.firstChild,
                  Pe = Le.nextSibling;
                return td(Oe => {
                  W[De()] = Oe;
                }, $e), $e.classList.toggle("composer-questionnaire-toolbar-question-animate-in", !!we), je(qe, () => De() + 1, Ue), je(Le, Ie(i7g, {
                  normalized: !0,
                  size: "sm",
                  get children() {
                    return Ce.prompt;
                  }
                }), null), je(Pe, Ie(Nu, {
                  get each() {
                    return Ads(Ce.options);
                  },
                  children: (Oe, Je) => {
                    const it = ct => (u()[Ce.id] ?? []).includes(ct),
                      rt = () => it(Oe.id),
                      Ke = () => String.fromCharCode(65 + Je()),
                      nt = () => b() === De() && S() === Je(),
                      ze = () => !rt() && Fe();
                    return (() => {
                      var ct = t7g(),
                        ht = ct.firstChild,
                        xe = ht.nextSibling;
                      return ct.addEventListener("click", () => ie(Ce.id, Oe.id)), ht.addEventListener("click", lt => {
                        lt.stopPropagation(), ie(Ce.id, Oe.id);
                      }), ht.addEventListener("keydown", lt => {
                        jPf(lt.key) && lt.preventDefault();
                      }), je(ht, Ke), je(xe, () => Oe.label), Wn(lt => {
                        var He = !!nt(),
                          Ne = !!ze(),
                          tt = !!rt(),
                          ot = !!rt();
                        return He !== lt.e && ct.classList.toggle("composer-questionnaire-toolbar-option-focused", lt.e = He), Ne !== lt.t && ct.classList.toggle("composer-questionnaire-toolbar-option-unselected-with-selections", lt.t = Ne), tt !== lt.a && ht.classList.toggle("composer-questionnaire-toolbar-option-letter-selected", lt.a = tt), ot !== lt.o && xe.classList.toggle("composer-questionnaire-toolbar-option-label-selected", lt.o = ot), lt;
                      }, {
                        e: void 0,
                        t: void 0,
                        a: void 0,
                        o: void 0
                      }), ct;
                    })();
                  }
                }), null), je(Pe, () => {
                  const Je = Ads(Ce.options).length,
                    it = vt(() => (u()[Ce.id] ?? []).includes(kX)),
                    rt = vt(() => String.fromCharCode(65 + Je)),
                    Ke = vt(() => b() === De() && S() === Je),
                    nt = vt(() => !it() && Fe()),
                    ze = vt(() => h()[Ce.id] ?? "");
                  let ct;
                  return jn(() => {
                    ze(), se(ct);
                  }), (() => {
                    var ht = n7g(),
                      xe = ht.firstChild,
                      lt = xe.nextSibling;
                    return ht.addEventListener("click", () => {
                      it() || ie(Ce.id, kX), setTimeout(() => ct?.focus(), 0);
                    }), xe.addEventListener("click", He => {
                      He.stopPropagation();
                      const Ne = it();
                      ie(Ce.id, kX), Ne || setTimeout(() => ct?.focus(), 0);
                    }), xe.addEventListener("keydown", He => {
                      jPf(He.key) && He.preventDefault();
                    }), je(xe, rt), lt.addEventListener("keydown", He => {
                      if (He.stopPropagation(), He.key === "Enter" && !He.shiftKey) if (He.preventDefault(), ct?.blur(), z?.focus(), oe()) ae();else {
                        const Ne = Rvl(o(), Ce.id, u());
                        Ne >= 0 && (y(Ne), k(-1));
                      }
                    }), lt.addEventListener("input", He => {
                      re(Ce.id, He.currentTarget.value), se(He.currentTarget);
                    }), lt.addEventListener("focus", () => {
                      it() || ie(Ce.id, kX);
                    }), td(He => {
                      ct = He, _[Ce.id] = He, requestAnimationFrame(() => se(He));
                    }, lt), Wn(He => {
                      var Ne = !!Ke(),
                        tt = !!nt(),
                        ot = !!it();
                      return Ne !== He.e && ht.classList.toggle("composer-questionnaire-toolbar-option-focused", He.e = Ne), tt !== He.t && ht.classList.toggle("composer-questionnaire-toolbar-option-unselected-with-selections", He.t = tt), ot !== He.a && xe.classList.toggle("composer-questionnaire-toolbar-option-letter-selected", He.a = ot), He;
                    }, {
                      e: void 0,
                      t: void 0,
                      a: void 0
                    }), Wn(() => lt.value = ze()), ht;
                  })();
                }, null), Wn(() => $e.classList.toggle("composer-questionnaire-toolbar-question-active", !!Re())), $e;
              })();
            }
          })), Te;
        })()
      })), je(pe, Ie(Bt, {
        get when() {
          return !w();
        },
        get children() {
          var ye = QBg();
          return je(ye, Ie(dl, {
            variant: "text",
            get disabled() {
              return I();
            },
            onClick: de,
            class: "composer-skip-button",
            keybinding: "Esc",
            style: {
              "padding-right": 0
            },
            children: "Skip"
          }), null), je(ye, Ie(dl, {
            variant: "primary",
            get disabled() {
              return !oe() || I();
            },
            onClick: ae,
            class: "composer-run-button",
            keybinding: "\u23CE",
            get children() {
              return XBg();
            }
          }), null), ye;
        }
      }), null), Wn(ye => {
        var Te = !!w(),
          Ce = !!w(),
          De = `${ni.asClassName(yt.chatQuestion)} composer-questionnaire-toolbar-icon`,
          Re = !!a(),
          Me = !!w(),
          Fe = w(),
          we = w() ? !0 : void 0,
          $e = !!$();
        return Te !== ye.e && pe.classList.toggle("composer-questionnaire-toolbar-collapsed", ye.e = Te), Ce !== ye.t && me.classList.toggle("composer-questionnaire-toolbar-header-collapsed", ye.t = Ce), De !== ye.a && Lr(fe, ye.a = De), Re !== ye.o && be.classList.toggle("make-shine", ye.o = Re), Me !== ye.i && ge.classList.toggle("composer-questionnaire-toolbar-collapsible-collapsed", ye.i = Me), Fe !== ye.n && (ge.inert = ye.n = Fe), we !== ye.s && So(ge, "aria-hidden", ye.s = we), $e !== ye.h && Ee.classList.toggle("composer-questionnaire-toolbar-scroll-container-at-bottom", ye.h = $e), ye;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0,
        i: void 0,
        n: void 0,
        s: void 0,
        h: void 0
      }), pe;
    }
  });
}
var KBg,
  YBg,
  XBg,
  QBg,
  ZBg,
  JBg,
  e7g,
  t7g,
  n7g,
  i7g,
  l40 = L({
    "ComposerQuestionnaireToolbar.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), Rt(), _i(), og(), Lu(), vs(), na(), Gu(), Xk(), Y2i(), Pw(), Vo(), W1(), BF(), PMn(), o40(), KBg = Ct("<span class=composer-questionnaire-toolbar-answered-hint> of <!> answered"), YBg = Ct("<div class=composer-questionnaire-toolbar-stepper><span class=composer-questionnaire-toolbar-stepper-label> of "), XBg = Ct("<span>Continue"), QBg = Ct("<div class=composer-questionnaire-toolbar-actions>"), ZBg = Ct("<div class=composer-questionnaire-toolbar tabindex=-1><div class=composer-questionnaire-toolbar-header><span></span><span class=composer-questionnaire-toolbar-title>Questions</span></div><div class=composer-questionnaire-toolbar-collapsible><div class=composer-questionnaire-toolbar-collapsible-inner><div class=composer-questionnaire-toolbar-scroll-container>"), JBg = Ct("<div class=composer-questionnaire-toolbar-questions>"), e7g = Ct("<div class=composer-questionnaire-toolbar-question><div class=composer-questionnaire-toolbar-question-label><div class=composer-questionnaire-toolbar-question-number>.</div></div><div class=composer-questionnaire-toolbar-options>"), t7g = Ct("<div class=composer-questionnaire-toolbar-option role=button><button class=composer-questionnaire-toolbar-option-letter type=button></button><span class=composer-questionnaire-toolbar-option-label>"), n7g = Ct('<div class="composer-questionnaire-toolbar-option composer-questionnaire-toolbar-option-freeform"role=button><button class=composer-questionnaire-toolbar-option-letter type=button></button><textarea class=composer-questionnaire-toolbar-freeform-input placeholder=Other... rows=1>'), i7g = tx(hT);
    }
  });
import { useCallback as I4l } from "./react-runtime/react/esm-index-production.js";
import { jsx as c40 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function u40({
  className: t,
  content: e,
  editorClassName: n,
  mentionChipDispatchRef: i,
  commandChipClickRef: r,
  commandChipClickableRef: s,
  mentionChipResolve: o,
  onMentionChipContextMenu: a,
  onLinkClick: l
}) {
  const c = I4l((h, p) => {
      i?.current?.(h, p);
    }, [i]),
    u = I4l(h => {
      r?.current?.(h);
    }, [r]),
    d = I4l(h => s?.current?.(h) ?? !1, [s]);
  return c40(KHt, {
    className: t,
    content: e,
    editorClassName: n,
    isCommandChipClickable: s ? d : void 0,
    mentionChipResolve: o,
    onCommandChipClick: r ? u : void 0,
    onLinkClick: l,
    onMentionChipAction: i ? c : void 0,
    onMentionChipContextMenu: a
  });
}
var d40 = L({
  "ComposerTipTapReadOnlyHost.react.js"() {
    "use strict";

    E(), Rt();
  }
});
function h40(t) {
  const e = as(),
    n = vt(() => e.workbenchEnvironmentService.isGlass === !0 ? "cursor-mixed" : "seti"),
    i = vt(() => lG(t.text));
  return Ie(Bt, {
    get when() {
      return i();
    },
    get fallback() {
      return Ie(s40, {
        get fileIconVariant() {
          return n();
        },
        get text() {
          return t.text;
        }
      });
    },
    get children() {
      return Ie(r7g, {
        class: "aislash-editor-input-readonly",
        editorClassName: "composer-human-tiptap-readonly-editor",
        get content() {
          return t.text;
        },
        get mentionChipResolve() {
          return t.mentionChipResolve;
        },
        get mentionChipDispatchRef() {
          return t.mentionChipDispatchRef;
        },
        get commandChipClickRef() {
          return t.commandChipClickRef;
        },
        get commandChipClickableRef() {
          return t.commandChipClickableRef;
        },
        get onMentionChipContextMenu() {
          return t.onMentionChipContextMenu;
        },
        get onLinkClick() {
          return t.onLinkClick;
        },
        style: s7g
      });
    }
  });
}