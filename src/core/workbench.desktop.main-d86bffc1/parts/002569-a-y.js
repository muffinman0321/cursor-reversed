function a$y(e) {
  const t = xr(),
    n = Nir({
      handle: e.composerDataHandle,
      composerChatService: t.composerChatService
    }),
    i = He(() => e.pendingDecision.clientSideTool === ct.ASK_QUESTION),
    r = He(() => {
      if (!i()) return null;
      const ke = t.composerDataService.getComposerCapability(e.composerDataHandle, fs.TOOL_FORMER),
        Re = ke ? P6n(ke, e.pendingDecision.toolCallId) : void 0;
      return Re ? {
        bubbleId: Re.bubbleId,
        data: Re.bubbleData
      } : null;
    }),
    s = He(() => r()?.data.params),
    o = He(() => s()?.questions ?? []),
    a = He(() => {
      if (!i()) return !1;
      const ke = r();
      return ke ? ke.data.status === "loading" : !0;
    }),
    c = He(() => e.pendingDecision.toolCallId),
    l = He(() => r()?.bubbleId),
    [u, h] = $t({}),
    [p, g] = $t({});
  let f = !1;
  const v = new Set(),
    b = {},
    [y, w] = $t(0),
    [E, x] = $t(-1),
    [A, M] = $t(!1),
    [D, L] = $t(!1);
  let O;
  sn(() => {
    const ke = c();
    O !== void 0 && O !== ke && (M(!1), yr(() => K())?.setScrollPositionNow({
      scrollTop: 0
    })), O = ke;
  });
  const [F, H] = $t(!1),
    B = t.instantiationService.invokeFunction(ke => ke.get(Vs)),
    G = Bk(t.uiOverlayService.dialogData),
    j = He(() => !!G()),
    q = He(() => {
      const ke = o();
      return ke.length > 0 && y() === ke.length - 1;
    });
  let z;
  const Y = [];
  let Z, X;
  const [K, Q] = $t(void 0),
    te = ke => {
      const Re = K();
      if (!Re || !z) return;
      const Ne = Y[ke];
      if (!Ne) return;
      const Ke = Ne.offsetTop,
        qe = Re.getScrollDimensions(),
        je = Math.max(0, qe.scrollHeight - qe.height),
        it = Math.max(0, Math.min(Ke, je));
      Re.setScrollPositionSmooth({
        scrollTop: it
      });
    };
  let ee;
  sn(() => {
    const ke = y(),
      Re = o();
    if (A() || ke < 0 || ke >= Re.length || !z || ee === ke) {
      ke >= 0 && ke < Re.length && (ee = ke);
      return;
    }
    if (ee !== void 0) {
      const Ne = setTimeout(() => te(ke), 0);
      Rn(() => {
        clearTimeout(Ne);
      });
    }
    ee = ke;
  }), sn(() => {
    o().length === 0 && (v.clear(), Y.length = 0, ee = void 0);
  }), sn(() => {
    const ke = r(),
      Re = o();
    if (!ke || Re.length === 0) {
      h({}), g({}), f = !1;
      return;
    }
    const Ne = ke.data.additionalData,
      Ke = Ne?.currentSelections,
      qe = Ne?.freeformTexts,
      je = {},
      it = {};
    Re.forEach(Ge => {
      je[Ge.id] = Ke?.[Ge.id] ?? [], it[Ge.id] = qe?.[Ge.id] ?? "";
    }), h(je), g(it), f || (f = !0, w(QM_(Re, je)), x(-1));
  }), il(() => {
    const ke = B.onShow(() => {
        H(!0);
      }),
      Re = B.onHide(() => {
        H(!1);
      });
    Rn(() => {
      ke.dispose(), Re.dispose();
    });
  });
  const ne = () => {
      if (!r() || F() || j() || !Z) return !1;
      const ke = t.window.document.activeElement;
      if (!ke) return !1;
      if (ke instanceof HTMLElement) {
        if (ke.tagName === "INPUT" || ke.tagName === "TEXTAREA" || ke.isContentEditable) return !1;
        const Re = t.window.document.querySelector(".ai-input-full-input-box.full-input-box");
        if (Re && (ke === Re || Re.contains(ke))) return !1;
      }
      return !!(ke instanceof HTMLElement && (X === void 0 && (X = t.window.document.querySelector(".composer-messages-container")), X && (ke === X || X.contains(ke))) || Z.contains(ke));
    },
    oe = (ke, Re) => {
      const Ne = t.composerDataService.getComposerCapability(e.composerDataHandle, fs.TOOL_FORMER),
        Ke = l(),
        qe = c();
      Ne && Ke && qe && s3h({
        capability: Ne,
        bubbleId: Ke,
        toolCallId: qe,
        draft: {
          selections: ke,
          freeformTexts: Re,
          freeformRichTexts: {}
        }
      });
    },
    ce = (ke, Re) => {
      if (D()) return;
      const Ne = o(),
        qe = Ne.find(je => je.id === ke)?.allowMultiple ?? !1;
      h(je => {
        const it = je[ke] ?? [],
          Ge = XM_(it, Re, qe),
          Xe = {
            ...je,
            [ke]: Ge
          };
        if (oe(Xe, p()), !qe && Ge.length > 0 && Re !== WNe && !t3h(Ne, Xe)) {
          const Be = n3h(Ne, ke, Xe);
          Be >= 0 && (w(Be), x(-1));
        }
        return Xe;
      });
    },
    le = (ke, Re) => {
      D() || g(Ne => {
        const Ke = {
          ...Ne,
          [ke]: Re
        };
        return oe(u(), Ke), Ke;
      });
    },
    ue = ke => {
      ke && (ke.style.height = "auto", ke.style.height = `${ke.scrollHeight}px`);
    },
    de = He(() => t3h(o(), u())),
    pe = He(() => ZM_(o(), u())),
    fe = () => {
      M(!A()), Z?.focus();
    },
    me = async () => {
      if (D() || !de() || !c() || !l()) return;
      const ke = t.composerDataService.getComposerCapability(e.composerDataHandle, fs.TOOL_FORMER);
      if (!ke) return;
      const Re = ke.getBubbleData(l());
      if (!Re || Re.tool !== ct.ASK_QUESTION) return;
      const Ne = Re.params;
      if (Ne) {
        L(!0);
        try {
          const Ke = await DDo({
            capability: ke,
            toolCallId: c(),
            bubbleId: l(),
            decision: {
              kind: "answer",
              params: Ne,
              draft: {
                selections: u(),
                freeformTexts: p(),
                freeformRichTexts: {}
              }
            },
            commit: n.commit(() => t.composerDataService.manuallyPersistComposerOrThrow(e.composerDataHandle.composerId))
          });
          Ke.kind !== "settled" && Ke.kind !== "busy" && t.notificationService.error("Could not submit the questionnaire. Please try again.");
        } catch {
          t.notificationService.error("Could not submit the questionnaire. Please try again.");
        } finally {
          L(!1);
        }
      }
    },
    Ce = async () => {
      if (D() || !c() || !l()) return;
      const ke = c(),
        Re = l(),
        Ne = t.composerDataService.getComposerCapability(e.composerDataHandle, fs.TOOL_FORMER);
      if (!Ne) return;
      const Ke = s();
      if (Ke) {
        L(!0);
        try {
          const qe = await DDo({
            capability: Ne,
            toolCallId: ke,
            bubbleId: Re,
            decision: {
              kind: "skip",
              params: Ke,
              reason: "user"
            },
            commit: n.commit(() => t.composerDataService.manuallyPersistComposerOrThrow(e.composerDataHandle.composerId))
          });
          qe.kind !== "settled" && qe.kind !== "busy" && t.notificationService.error("Could not skip the questionnaire. Please try again.");
        } catch {
          t.notificationService.error("Could not skip the questionnaire. Please try again.");
        } finally {
          L(!1);
        }
      }
    },
    ye = ke => {
      const Re = o();
      if (Re.length === 0) return;
      const Ke = (y() + ke + Re.length) % Re.length;
      w(Ke), x(-1);
    };
  return il(() => {
    const ke = Re => {
      if (Re.target instanceof HTMLInputElement || Re.target instanceof HTMLTextAreaElement || Re.metaKey || Re.ctrlKey || Re.altKey || !ne()) return;
      if (A()) {
        const et = t.window.document.activeElement;
        !!Z && Z.contains(et) && (Re.key === "Enter" || Re.key === " ") && (Re.preventDefault(), Re.stopPropagation(), Re.stopImmediatePropagation(), fe());
        return;
      }
      const Ne = o();
      if (Ne.length === 0) return;
      const Ke = y(),
        qe = E(),
        je = Ne[Ke];
      if (!je) return;
      const it = IDo(je.options),
        Ge = it.length + 1,
        Xe = qe >= 0,
        Be = et => {
          if (!Xe) x(0);else {
            const Qe = (qe + et + Ge) % Ge;
            x(Qe);
          }
        },
        dt = () => {
          const et = Xe ? qe : 0;
          Xe || x(0), et >= 0 && et < Ge && (et < it.length ? ce(je.id, it[et].id) : ce(je.id, WNe));
        };
      switch (Re.key) {
        case "Tab":
          {
            Re.preventDefault(), Re.stopPropagation(), Re.stopImmediatePropagation();
            const et = Re.shiftKey ? -1 : 1,
              Qe = (Ke + et + Ne.length) % Ne.length;
            w(Qe), x(-1);
            return;
          }
        case "ArrowDown":
        case "ArrowRight":
          Re.preventDefault(), Be(1);
          break;
        case "ArrowUp":
        case "ArrowLeft":
          Re.preventDefault(), Be(-1);
          break;
        case " ":
          Re.preventDefault(), dt(), (Xe ? qe : 0) >= it.length && setTimeout(() => b[je.id]?.focus(), 0);
          break;
        case "Enter":
          Re.preventDefault(), !Re.ctrlKey && !Re.metaKey && de() && me();
          break;
        case "Escape":
          Re.preventDefault(), Ce();
          break;
        default:
          if (Re.key.length === 1) {
            const et = Re.key.toUpperCase().charCodeAt(0) - 65;
            et >= 0 && et < Ge && (Re.preventDefault(), et < it.length ? ce(je.id, it[et].id) : (ce(je.id, WNe), setTimeout(() => b[je.id]?.focus(), 0)), x(-1));
          }
          break;
      }
    };
    window.addEventListener("keydown", ke, {
      capture: !0
    }), Rn(() => {
      window.removeEventListener("keydown", ke, {
        capture: !0
      });
    });
  }), _e(Dt, {
    get when() {
      return Wr(() => !!i())() && o().length > 0;
    },
    get children() {
      var ke = t$y(),
        Re = ke.firstChild,
        Ne = Re.firstChild,
        Ke = Ne.nextSibling,
        qe = Re.nextSibling,
        je = qe.firstChild,
        it = je.firstChild;
      return ou(Ge => {
        Z = Ge, requestAnimationFrame(() => {
          Ge?.focus();
        });
      }, ke), Re.addEventListener("click", () => {
        A() && fe();
      }), Fe(Re, _e(Dt, {
        get when() {
          return Wr(() => !!A())() && o().length > 0;
        },
        get children() {
          var Ge = Z7y(),
            Xe = Ge.firstChild,
            Be = Xe.nextSibling,
            dt = Be.nextSibling;
          return Fe(Ge, pe, Xe), Fe(Ge, () => o().length, Be), Ge;
        }
      }), null), Fe(Re, _e(Dt, {
        get when() {
          return Wr(() => !A())() && o().length > 0;
        },
        get children() {
          var Ge = Q7y(),
            Xe = Ge.firstChild,
            Be = Xe.firstChild;
          return Fe(Ge, _e(bv, {
            get codicon() {
              return Oe.chevronUp;
            },
            size: 16,
            iconClass: "composer-questionnaire-toolbar-stepper-icon",
            onClick: dt => {
              dt.stopPropagation(), ye(-1);
            },
            hintText: "Previous question"
          }), Xe), Fe(Xe, () => y() + 1, Be), Fe(Xe, () => o().length, null), Fe(Ge, _e(bv, {
            get codicon() {
              return Oe.chevronDown;
            },
            size: 16,
            iconClass: "composer-questionnaire-toolbar-stepper-icon",
            onClick: dt => {
              dt.stopPropagation(), ye(1);
            },
            hintText: "Next question"
          }), null), Ge;
        }
      }), null), Fe(Re, _e(bv, {
        get codicon() {
          return A() ? Oe.chevronUp : Oe.chevronDown;
        },
        size: 16,
        class: "composer-questionnaire-toolbar-collapse-button",
        iconClass: "!text-[11px]",
        onClick: Ge => {
          Ge.stopPropagation(), fe();
        },
        get hintText() {
          return A() ? "Expand questions" : "Minimize questions";
        }
      }), null), Fe(it, _e(sot, {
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
        setScrollableRef: Q,
        children: Ge => (() => {
          var Xe = n$y();
          return ou(Be => {
            Ge(Be), z = Be;
          }, Xe), Fe(Xe, _e(Nm, {
            get each() {
              return o();
            },
            children: (Be, dt) => {
              const et = () => y() === dt(),
                Qe = () => u()[Be.id] ?? [],
                lt = () => Qe().length > 0,
                xe = (() => {
                  const rt = !v.has(Be.id);
                  return rt && v.add(Be.id), rt;
                })();
              return (() => {
                var rt = i$y(),
                  Ue = rt.firstChild,
                  mt = Ue.firstChild,
                  at = mt.firstChild,
                  Je = Ue.nextSibling;
                return ou(ht => {
                  Y[dt()] = ht;
                }, rt), rt.classList.toggle("composer-questionnaire-toolbar-question-animate-in", !!xe), Fe(mt, () => dt() + 1, at), Fe(Ue, _e(o$y, {
                  normalized: !0,
                  size: "sm",
                  get children() {
                    return Be.prompt;
                  }
                }), null), Fe(Je, _e(Nm, {
                  get each() {
                    return IDo(Be.options);
                  },
                  children: (ht, Ot) => {
                    const Tt = gt => (u()[Be.id] ?? []).includes(gt),
                      Wt = () => Tt(ht.id),
                      Ht = () => String.fromCharCode(65 + Ot()),
                      Pt = () => y() === dt() && E() === Ot(),
                      Kt = () => !Wt() && lt();
                    return (() => {
                      var gt = r$y(),
                        st = gt.firstChild,
                        tt = st.nextSibling;
                      return gt.addEventListener("click", () => ce(Be.id, ht.id)), st.addEventListener("click", St => {
                        St.stopPropagation(), ce(Be.id, ht.id);
                      }), st.addEventListener("keydown", St => {
                        e3h(St.key) && St.preventDefault();
                      }), Fe(st, Ht), Fe(tt, () => ht.label), Dn(St => {
                        var kt = !!Pt(),
                          bt = !!Kt(),
                          Bt = !!Wt(),
                          Xt = !!Wt();
                        return kt !== St.e && gt.classList.toggle("composer-questionnaire-toolbar-option-focused", St.e = kt), bt !== St.t && gt.classList.toggle("composer-questionnaire-toolbar-option-unselected-with-selections", St.t = bt), Bt !== St.a && st.classList.toggle("composer-questionnaire-toolbar-option-letter-selected", St.a = Bt), Xt !== St.o && tt.classList.toggle("composer-questionnaire-toolbar-option-label-selected", St.o = Xt), St;
                      }, {
                        e: void 0,
                        t: void 0,
                        a: void 0,
                        o: void 0
                      }), gt;
                    })();
                  }
                }), null), Fe(Je, () => {
                  const Ot = IDo(Be.options).length,
                    Tt = He(() => (u()[Be.id] ?? []).includes(WNe)),
                    Wt = He(() => String.fromCharCode(65 + Ot)),
                    Ht = He(() => y() === dt() && E() === Ot),
                    Pt = He(() => !Tt() && lt()),
                    Kt = He(() => p()[Be.id] ?? "");
                  let gt;
                  return sn(() => {
                    Kt(), ue(gt);
                  }), (() => {
                    var st = s$y(),
                      tt = st.firstChild,
                      St = tt.nextSibling;
                    return st.addEventListener("click", () => {
                      Tt() || ce(Be.id, WNe), setTimeout(() => gt?.focus(), 0);
                    }), tt.addEventListener("click", kt => {
                      kt.stopPropagation();
                      const bt = Tt();
                      ce(Be.id, WNe), bt || setTimeout(() => gt?.focus(), 0);
                    }), tt.addEventListener("keydown", kt => {
                      e3h(kt.key) && kt.preventDefault();
                    }), Fe(tt, Wt), St.addEventListener("keydown", kt => {
                      if (kt.stopPropagation(), kt.key === "Enter" && !kt.shiftKey) if (kt.preventDefault(), gt?.blur(), Z?.focus(), de()) me();else {
                        const bt = n3h(o(), Be.id, u());
                        bt >= 0 && (w(bt), x(-1));
                      }
                    }), St.addEventListener("input", kt => {
                      le(Be.id, kt.currentTarget.value), ue(kt.currentTarget);
                    }), St.addEventListener("focus", () => {
                      Tt() || ce(Be.id, WNe);
                    }), ou(kt => {
                      gt = kt, b[Be.id] = kt, requestAnimationFrame(() => ue(kt));
                    }, St), Dn(kt => {
                      var bt = !!Ht(),
                        Bt = !!Pt(),
                        Xt = !!Tt();
                      return bt !== kt.e && st.classList.toggle("composer-questionnaire-toolbar-option-focused", kt.e = bt), Bt !== kt.t && st.classList.toggle("composer-questionnaire-toolbar-option-unselected-with-selections", kt.t = Bt), Xt !== kt.a && tt.classList.toggle("composer-questionnaire-toolbar-option-letter-selected", kt.a = Xt), kt;
                    }, {
                      e: void 0,
                      t: void 0,
                      a: void 0
                    }), Dn(() => St.value = Kt()), st;
                  })();
                }, null), Dn(() => rt.classList.toggle("composer-questionnaire-toolbar-question-active", !!et())), rt;
              })();
            }
          })), Xe;
        })()
      })), Fe(ke, _e(Dt, {
        get when() {
          return !A();
        },
        get children() {
          var Ge = e$y();
          return Fe(Ge, _e(Od, {
            variant: "text",
            get disabled() {
              return D();
            },
            onClick: Ce,
            class: "composer-skip-button",
            keybinding: "Esc",
            style: {
              "padding-right": 0
            },
            children: "Skip"
          }), null), Fe(Ge, _e(Od, {
            variant: "primary",
            get disabled() {
              return !de() || D();
            },
            onClick: me,
            class: "composer-run-button",
            keybinding: "\u23CE",
            get children() {
              return J7y();
            }
          }), null), Ge;
        }
      }), null), Dn(Ge => {
        var Xe = !!A(),
          Be = !!A(),
          dt = `${Ft.asClassName(Oe.chatQuestion)} composer-questionnaire-toolbar-icon`,
          et = !!a(),
          Qe = !!A(),
          lt = A(),
          xe = A() ? !0 : void 0,
          rt = !!q();
        return Xe !== Ge.e && ke.classList.toggle("composer-questionnaire-toolbar-collapsed", Ge.e = Xe), Be !== Ge.t && Re.classList.toggle("composer-questionnaire-toolbar-header-collapsed", Ge.t = Be), dt !== Ge.a && Ki(Ne, Ge.a = dt), et !== Ge.o && Ke.classList.toggle("make-shine", Ge.o = et), Qe !== Ge.i && qe.classList.toggle("composer-questionnaire-toolbar-collapsible-collapsed", Ge.i = Qe), lt !== Ge.n && (qe.inert = Ge.n = lt), xe !== Ge.s && Bs(qe, "aria-hidden", Ge.s = xe), rt !== Ge.h && it.classList.toggle("composer-questionnaire-toolbar-scroll-container-at-bottom", Ge.h = rt), Ge;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0,
        i: void 0,
        n: void 0,
        s: void 0,
        h: void 0
      }), ke;
    }
  });
}
I(), Ve(), ti(), v0(), ho(), SF(), I(), mi();
import { useCallback as aoa } from "./react-runtime/react/esm-index-production.js";
import { jsx as c$y } from "./react-runtime/react/esm-jsx-runtime-production.js";
function l$y({
  className: e,
  content: t,
  editorClassName: n,
  mentionChipDispatchRef: i,
  commandChipClickRef: r,
  commandChipClickableRef: s,
  mentionChipResolve: o,
  onMentionChipContextMenu: a,
  onLinkClick: c
}) {
  const l = aoa((p, g) => {
      i?.current?.(p, g);
    }, [i]),
    u = aoa(p => {
      r?.current?.(p);
    }, [r]),
    h = aoa(p => s?.current?.(p) ?? !1, [s]);
  return c$y(w3s, {
    className: e,
    content: t,
    editorClassName: n,
    isCommandChipClickable: s ? h : void 0,
    mentionChipResolve: o,
    onCommandChipClick: r ? u : void 0,
    onLinkClick: c,
    onMentionChipAction: i ? l : void 0,
    onMentionChipContextMenu: a
  });
}
var u$y = VI(l$y),
  d$y = {
    resize: "none",
    "line-height": "var(--composer-human-message-line-height, 1.5)",
    "font-family": "inherit",
    color: "var(--vscode-input-foreground)",
    "background-color": "transparent",
    display: "block",
    outline: "none",
    border: "none",
    "word-wrap": "break-word",
    "word-break": "break-word",
    padding: "0px"
  };
function h$y(e) {
  const t = xr(),
    n = He(() => t.workbenchEnvironmentService.isGlass === !0 ? "cursor-mixed" : "seti"),
    i = He(() => Tte(e.text));
  return _e(Dt, {
    get when() {
      return i();
    },
    get fallback() {
      return _e(z7y, {
        get fileIconVariant() {
          return n();
        },
        get text() {
          return e.text;
        }
      });
    },
    get children() {
      return _e(u$y, {
        class: "aislash-editor-input-readonly",
        editorClassName: "composer-human-tiptap-readonly-editor",
        get content() {
          return e.text;
        },
        get mentionChipResolve() {
          return e.mentionChipResolve;
        },
        get mentionChipDispatchRef() {
          return e.mentionChipDispatchRef;
        },
        get commandChipClickRef() {
          return e.commandChipClickRef;
        },
        get commandChipClickableRef() {
          return e.commandChipClickableRef;
        },
        get onMentionChipContextMenu() {
          return e.onMentionChipContextMenu;
        },
        get onLinkClick() {
          return e.onLinkClick;
        },
        style: d$y
      });
    }
  });
}
I(), Ve(), Ve(), Ve(), Ve(), ti(), Jt(), xae(), ho(), I(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), Si(), Qt(), xae(), ho(), bL(), b_(), CC(), $N(), iT(), kB(), I(), Hf(), ti(), ho(), b_();
var coa = To(0);
function p$y() {
  const e = xr(),
    t = Ug();
  t.set(coa, 0);
  const n = $a(t, coa),
    i = () => {
      t.set(coa, r => r + 1);
    };
  return sn(() => {
    const r = [],
      s = new Map();
    r.push(e.scmService.onDidAddRepository(o => {
      i(), s.set(o, o.provider.onDidChangeResources(i));
    })), r.push(e.scmService.onDidRemoveRepository(o => {
      i(), s.get(o)?.dispose(), s.delete(o);
    }));
    for (const o of e.scmService.repositories) s.set(o, o.provider.onDidChangeResources(i));
    Rn(() => {
      for (const o of r) o.dispose();
      for (const o of s.values()) o.dispose();
      s.clear();
    });
  }), n;
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), ga(), ho(), qEe(), kEt(), I(), Ve(), Ve(), Ve(), ti();
var m$y = Et("<span aria-id=chat-code-block-header>+"),
  g$y = Et("<span aria-id=chat-code-block-header>-"),
  f$y = Et("<span>\u2022"),
  v$y = Et("<div>");
function loa(e) {
  const t = e.variant ?? "default",
    n = He(() => e.added > 0),
    i = He(() => e.removed > 0),
    r = t === "accepted" ? "var(--cursor-text-tertiary)" : "var(--vscode-gitDecoration-addedResourceForeground, var(--cursor-text-green-primary))",
    s = t === "accepted" ? "var(--cursor-text-tertiary)" : "var(--vscode-gitDecoration-deletedResourceForeground, var(--cursor-text-red-primary))",
    o = t === "accepted" ? "var(--cursor-text-tertiary)" : "var(--cursor-text-yellow-primary)";
  return (() => {
    var a = v$y();
    return a.style.setProperty("display", "flex"), a.style.setProperty("align-items", "center"), a.style.setProperty("gap", "3px"), Fe(a, _e(Dt, {
      get when() {
        return n();
      },
      get children() {
        var c = m$y(),
          l = c.firstChild;
        return r != null ? c.style.setProperty("color", r) : c.style.removeProperty("color"), Fe(c, () => e.added, null), c;
      }
    }), null), Fe(a, _e(Dt, {
      get when() {
        return i();
      },
      get children() {
        var c = g$y(),
          l = c.firstChild;
        return s != null ? c.style.setProperty("color", s) : c.style.removeProperty("color"), Fe(c, () => e.removed, null), c;
      }
    }), null), Fe(a, _e(Dt, {
      get when() {
        return e.lints > 0;
      },
      get children() {
        var c = f$y(),
          l = c.firstChild;
        return o != null ? c.style.setProperty("color", o) : c.style.removeProperty("color"), Fe(c, () => e.lints, null), c;
      }
    }), null), a;
  })();
}
var _$y = Et("<span>"),
  b$y = Et('<span class="text-[10px] tabular-nums inline-flex gap-0.5">'),
  y$y = Et("<div><div><span><span>");
function S$y(e) {
  const t = SEt(),
    n = xr();
  return (() => {
    var i = y$y(),
      r = i.firstChild,
      s = r.firstChild,
      o = s.firstChild;
    return MA(i, "mouseleave", e.onMouseLeave), MA(i, "mouseenter", e.onMouseEnter), MA(i, "click", e.onClick), i.style.setProperty("display", "flex"), i.style.setProperty("align-items", "center"), i.style.setProperty("justify-content", "space-between"), i.style.setProperty("gap", "4px"), i.style.setProperty("cursor", "pointer"), i.style.setProperty("border-radius", "4px"), i.style.setProperty("padding", "1px 4px"), i.style.setProperty("height", "20px"), i.style.setProperty("min-width", "0"), r.style.setProperty("display", "flex"), r.style.setProperty("align-items", "center"), r.style.setProperty("gap", "2px"), r.style.setProperty("min-width", "0"), r.style.setProperty("flex", "1"), r.style.setProperty("overflow-x", "hidden"), Fe(r, _e(Dt, {
      get when() {
        return t();
      },
      get children() {
        var a = _$y();
        return a.style.setProperty("height", "12px"), a.style.setProperty("display", "flex"), a.style.setProperty("align-items", "center"), Fe(a, _e(Epe, {
          get fileName() {
            return e.filePath;
          },
          get workspaceContextService() {
            return n.workspaceContextService;
          },
          get modelService() {
            return n.modelService;
          },
          get languageService() {
            return n.languageService;
          },
          height: 16
        })), a;
      }
    }), s), s.style.setProperty("gap", "4px"), s.style.setProperty("display", "flex"), s.style.setProperty("align-items", "center"), s.style.setProperty("overflow-x", "hidden"), s.style.setProperty("text-overflow", "ellipsis"), o.style.setProperty("font-size", "12px"), o.style.setProperty("white-space", "nowrap"), o.style.setProperty("overflow", "hidden"), o.style.setProperty("text-overflow", "ellipsis"), o.style.setProperty("line-height", "16px"), o.style.setProperty("color", "var(--vscode-input-foreground)"), Fe(o, () => e.displayName ?? du(e.filePath)), Fe(s, _e(Dt, {
      get when() {
        return e.added > 0 || e.removed > 0;
      },
      get children() {
        var a = b$y();
        return a.style.setProperty("line-height", "10px"), Fe(a, _e(loa, {
          get added() {
            return e.added;
          },
          get removed() {
            return e.removed;
          },
          lints: 0
        })), a;
      }
    }), null), Fe(i, _e(Dt, {
      get when() {
        return e.rightContent;
      },
      get children() {
        return e.rightContent;
      }
    }), null), Dn(() => Ki(i, e.class || "composer-file-list-item")), i;
  })();
}
var k$y = Et("<div>"),
  uoa = To(!1),
  doa = To(0),
  hoa = To(void 0),
  poa = To(void 0);