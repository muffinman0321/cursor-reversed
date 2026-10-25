var mM0 = L({
    "useTextSelectionAutoScroll.js"() {
      "use strict";

      E(), _i();
    }
  }),
  POl,
  MOl,
  DOl,
  NOl,
  LOl,
  OOl,
  FOl,
  NQt,
  ZNi = L({
    "scrollableInputBox.js"() {
      "use strict";

      E(), ut(), ut(), Fm(), _i(), mM0(), o_(), XD(), Pxt(), POl = ys(0), MOl = ys(0), DOl = ys(0), NOl = ys(!1), LOl = ys(0), OOl = ys(void 0), FOl = ys(void 0), NQt = t => {
        const e = Hp(),
          n = ja(e, POl),
          i = S => e.set(POl, S),
          r = ja(e, MOl),
          s = S => e.set(MOl, S),
          o = ja(e, DOl),
          a = S => e.set(DOl, S),
          l = ja(e, NOl),
          c = S => e.set(NOl, S),
          u = kVe(),
          d = ja(e, LOl),
          h = S => e.set(LOl, S);
        jn(() => {
          const S = t.inputBoxDelegate;
          S && (S.registerScrollToBottomTrigger?.(() => {
            h(k => k + 1);
          }), Zn(() => {
            S.clearScrollToBottomTrigger?.();
          }));
        });
        const p = ja(e, OOl),
          f = S => e.set(OOl, S),
          g = ja(e, FOl),
          _ = S => e.set(FOl, S),
          b = vt(() => t.minHeight ?? 18);
        pM0(p, u), jn(() => {
          y();
        }), jn(() => {
          const S = p();
          if (!S) return;
          const k = T => {
            T.stopPropagation(), T.preventDefault();
          };
          S.addEventListener("wheel", k, {
            passive: !1
          });
          const w = new ResizeObserver(() => {
            y(!0);
          });
          w.observe(S), Zn(() => {
            S.removeEventListener("wheel", k), w.disconnect();
          });
        }), Zn(() => {
          u.dispose();
        });
        const y = (S = !1) => {
          const k = n(),
            w = g()?.getRootElement(),
            T = S ? w?.getBoundingClientRect().height : void 0;
          let A = typeof T == "number" ? T : k;
          const P = b();
          if (!Number.isFinite(A) || A <= 0) {
            const U = o();
            A = Math.max(U > 0 ? U : P, P);
          }
          (w?.textContent ?? "").trim().length === 0 && (A = P), A = Math.max(A, P);
          const N = t.maxHeight ? Math.min(A, t.maxHeight) : A,
            O = o();
          c(N < O), a(N), s(N), u.setScrollDimensions({
            height: N,
            scrollHeight: A
          }, !0);
        };
        return Ie(gI, {
          class: "smooth-height",
          get style() {
            return {
              height: `${r()}px`,
              "min-height": `${b()}px`,
              width: "100%",
              ...(t.maxHeight && {
                "max-height": `${t.maxHeight}px`
              }),
              transition: t.animateHeight ? l() ? "height 260ms cubic-bezier(0.33, 1, 0.68, 1)" : "height 200ms cubic-bezier(0.2, 0.8, 0.2, 1)" : "none",
              "will-change": "height",
              ...t.scrollableStyle
            };
          },
          contentStyle: {
            display: "block"
          },
          get innerContainerStyle() {
            return t.innerContainerStyle;
          },
          scrollable: u,
          scrollingDirection: "vertical",
          autoScrollToBottom: !0,
          get scrollToBottomTrigger() {
            return d();
          },
          get reactiveElementOptions() {
            return t.reactiveScrollableOptions;
          },
          nonReactiveElementOptions: {
            useShadows: !1
          },
          setContainerRef: f,
          get children() {
            return Ie(cRl, p1(t, {
              setContentHeight: S => {
                i(S), t.setContentHeight?.(S);
              },
              setEditor: S => {
                _(S), t.setEditor?.(S);
              },
              get inputBoxDelegate() {
                return t.inputBoxDelegate;
              },
              get containerStyle() {
                return {
                  ...t.containerStyle,
                  height: "100%",
                  "min-height": `${b()}px`,
                  "max-height": "none",
                  overflow: "visible"
                };
              }
            }));
          }
        });
      };
    }
  });
function BOl(t) {
  return vt(() => "1px solid " + (t() ? "var(--cursor-stroke-primary)" : "var(--cursor-stroke-secondary)"));
}
var UOl = L({
  "useInputBoxBorder.js"() {
    "use strict";

    E(), _i();
  }
});
function jOl(t, e) {
  let n = t;
  for (; n && n !== e;) {
    if (n instanceof HTMLElement && n.classList.contains("mention")) return n;
    n = n.parentNode;
  }
  return null;
}
function gDg(t, e, n) {
  const i = t.caretPositionFromPoint(e, n);
  if (i) {
    const r = t.createRange();
    return r.setStart(i.offsetNode, i.offset), r.collapse(!0), r;
  }
  return null;
}
function vDg(t, e) {
  const n = t.ownerDocument.defaultView;
  if (!n) return !1;
  const i = n.getSelection();
  if (!i || i.rangeCount === 0) return !1;
  let r = i.getRangeAt(0).getBoundingClientRect();
  if (!r || r.height === 0) {
    const d = i.anchorNode;
    if (d) {
      const h = jOl(d, t);
      h ? r = h.getBoundingClientRect() : d.nodeType === Node.ELEMENT_NODE ? r = d.getBoundingClientRect() : d.parentElement && (r = d.parentElement.getBoundingClientRect());
    }
    if (!r || r.height === 0) return !1;
  }
  const s = parseInt(n.getComputedStyle(t).lineHeight);
  if (isNaN(s) || s <= 0) return !1;
  const o = r.left,
    a = e === "up" ? r.top - s / 2 : r.bottom + s / 2,
    l = t.ownerDocument;
  let c = gDg(l, o, a);
  if (!c || !t.contains(c.startContainer)) return !1;
  const u = jOl(c.startContainer, t);
  if (u) {
    const d = u.getBoundingClientRect(),
      p = o - d.left < d.right - o ? d.left - 1 : d.right + 1,
      f = gDg(l, p, a);
    if (!f || !t.contains(f.startContainer) || jOl(f.startContainer, t)) return !1;
    c = f;
  }
  return i.removeAllRanges(), i.addRange(c), !0;
}
function fM0(t) {
  let e = !1;
  return t.update(() => {
    const n = ku();
    if (!Pc(n) || !n.isCollapsed()) return;
    const i = n.anchor.getNode();
    if (!Au(i) || !i.isToken() || i.getType() !== "mention") return;
    const r = i.getParent();
    !Kc(r) || r.isInline() || (r.selectEnd(), e = !0);
  }), e;
}
var _Dg,
  $Ol,
  bDg,
  yDg,
  SDg,
  gM0 = L({
    "fullInputBox.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), x_s(), D0(), qn(), EEi(), Fae(), Ble(), JQr(), Bg(), d3n(), aM0(), Vo(), kMn(), Pxt(), Asg(), uM0(), hM0(), Psg(), UY(), ZNi(), UOl(), _Dg = Ct("<div><div>"), $Ol = Ct("<div>"), bDg = Ct("<div class=ai-input-full-input-box-bottom-container>"), yDg = Ct("<div><div><div>"), SDg = t => {
        const e = as(),
          n = e.undoRedoService,
          [i] = c7(e.storageService, "composerAutocompleteHeuristicsEnabled"),
          s = i() === !0;
        let o;
        const [a, l] = Yt(!1),
          [c, u] = Yt(null),
          [d, h] = Yt(null);
        let p;
        Zn(() => {
          p?.(), p = void 0;
        });
        const [f, g] = Yt(!1),
          _ = BOl(f);
        jn(() => {
          const ee = t.undoRedoUri;
          Zn(() => {
            ee && n.removeElements(ee);
          });
        });
        const b = vt(() => t.isMentionsMenuOpen?.() ?? a()),
          y = vt(() => {
            const ee = t.setIsMentionsMenuOpen ?? l;
            return te => {
              ee(te);
            };
          }),
          S = vt(() => t.inputBoxDelegate ?? new sCe()),
          k = {
            ...Rxt(),
            namespace: "chat-input" + t.id,
            onError: ee => {
              console.error(ee);
            },
            nodes: [...(Rxt().nodes || [])]
          },
          w = ee => (W(!1), t.triggerScrollToBottom && t.triggerScrollToBottom(), t.onSubmit?.(ee)),
          T = vt(() => t.images() ?? []),
          I = vt(() => t.videos?.() ?? []),
          A = vt(() => t.documents?.() ?? []),
          P = vt(() => T().length > 0 || I().length > 0 || A().length > 0),
          M = () => b() || !d()?.getRootElement() || !Yvs(d()) ? !1 : t.onFurtherArrowUp?.() ?? !1,
          N = vt(() => [{
            command: ACt,
            callback: ee => {
              if (ee.key !== "End" || ee.shiftKey || ee.altKey || ee.ctrlKey || ee.metaKey || b()) return !1;
              const te = d();
              return !te || !fM0(te) ? !1 : (ee.preventDefault(), ee.stopPropagation(), !0);
            },
            priority: vR
          }, {
            command: Iot,
            callback: ee => {
              const te = d()?.getRootElement();
              if (!te) return !1;
              if (!aRl(te)) return !ee.shiftKey && te.querySelectorAll(".mention").length > 0 && vDg(te, "up") ? (ee.preventDefault(), ee.stopPropagation(), !0) : !1;
              if (ee.shiftKey) return !1;
              if (t.overrideArrowUp) {
                const re = t.overrideArrowUp(ee);
                if (re) return re;
              }
              return Yvs(d()) ? M() : (ee.preventDefault(), ee.stopPropagation(), d()?.update(() => {
                fg().selectStart();
              }), !0);
            },
            priority: vR
          }, {
            command: xot,
            callback: ee => {
              const te = d()?.getRootElement();
              if (!te) return !1;
              if (!lRl(te)) return !ee.shiftKey && te.querySelectorAll(".mention").length > 0 && vDg(te, "down") ? (ee.preventDefault(), ee.stopPropagation(), !0) : !1;
              if (ee.shiftKey) return !1;
              if (t.overrideArrowDown) {
                const re = t.overrideArrowDown(ee);
                if (re) return re;
              }
              return t.onFurtherArrowDown ? t.onFurtherArrowDown() : !1;
            },
            priority: vR
          }, ...(t.extraCommandListeners?.find(ee => ee.command === RCt) ? [] : [{
            command: RCt,
            callback: ee => !!w(ee)
          }]), {
            command: Kja,
            callback: ee => ee.shiftKey ? !1 : (t.onReset?.(), !0)
          }, ...(t.extraCommandListeners ?? [])]);
        tu(() => {
          if (o) {
            t.setContainerWidth?.(o.offsetWidth);
            const ee = al(),
              te = new ee.ResizeObserver(ie => {
                for (const re of ie) t.setContainerWidth?.(re.contentRect.width);
              });
            te.observe(o), Zn(() => te.disconnect());
          }
        });
        const O = () => {
          if (t.readonly) return;
          let ee = 3;
          const te = (ie = 0) => {
            ie >= ee || setTimeout(() => {
              S().focus(), S().isFocused() || te(ie + 1);
            }, 10);
          };
          te();
        };
        tu(() => {
          t.autofocus && O();
        });
        let U = !1;
        const j = [];
        function $() {
          const ee = j.shift();
          ee && u(ee);
        }
        jn(() => {
          const ee = t.mentionIdsToDelete?.();
          if (ee && ee.length > 0) {
            for (const te of ee) j.push(te);
            U || (U = !0, $());
          }
        }), jn(q_(() => c(), ee => {
          ee === null && j.length > 0 ? $() : U = !1;
        }));
        const [H, W] = Yt(!1);
        let z;
        const K = vt(() => ({
            position: "relative",
            "padding-top": "0px",
            "align-items": t.isCompactMode ? "center" : "",
            cursor: t.readonly ? "default" : "text",
            gap: t.isCompactMode ? "2px" : "0px",
            display: t.isCompactMode ? "flex" : "",
            flex: t.isCompactMode ? 1 : "unset",
            "pointer-events": t.readonly ? "none" : "auto",
            "user-select": t.readonly ? "none" : "auto"
          })),
          G = t.bottomContent,
          Y = t.bottomLeftContent,
          Q = t.bottomRightContent,
          X = G || Y || Q;
        return (() => {
          var ee = yDg(),
            te = ee.firstChild,
            ie = te.firstChild;
          return ee.addEventListener("mouseup", () => {
            W(!1);
          }), ee.addEventListener("mousedown", re => {
            t.onMouseDownWithinInput?.(re), re.target === re.currentTarget && t.onStartDrag?.(re);
          }), ee.addEventListener("click", re => {
            t.readonly || re.target === re.currentTarget && !e.window.getSelection()?.toString() && S().focus();
          }), ee.addEventListener("drop", re => {
            if (clearTimeout(z), W(!1), re.defaultPrevented || re.hardCodedStopper || kye() || Y9e()) return;
            re.preventDefault();
            const se = o?.querySelector(".aislash-editor-input");
            if (se) {
              const oe = new DragEvent(re.type, re);
              oe.hardCodedStopper = !0, se.dispatchEvent(oe);
            }
          }), ee.addEventListener("mouseleave", () => {
            W(!1);
          }), ee.addEventListener("dragleave", re => {
            re.preventDefault(), z = setTimeout(() => {
              W(!1);
            }, 50);
          }), ee.addEventListener("dragover", re => {
            kye() || Y9e() || (re.preventDefault(), clearTimeout(z), W(!0));
          }), ee.addEventListener("dragenter", re => {
            kye() || Y9e() || (re.preventDefault(), clearTimeout(z), W(!0));
          }), td(re => {
            o = re, t.setContainerRef?.(re);
          }, ee), je(ee, () => t.children, te), je(ee, Ie(Bt, {
            get when() {
              return Kr(() => !t.isCompactMode)() && P();
            },
            get children() {
              var re = _Dg(),
                se = re.firstChild;
              return re.style.setProperty("border-bottom", "none"), re.style.setProperty("display", "flex"), re.style.setProperty("flex-direction", "column"), re.style.setProperty("gap", "2px"), se.style.setProperty("display", "flex"), se.style.setProperty("flex-direction", "column"), se.style.setProperty("gap", "4px"), se.style.setProperty("outline", "none"), se.style.setProperty("overflow", "hidden"), je(se, Ie(pDg, {
                get images() {
                  return T();
                },
                get videos() {
                  return I();
                },
                get documents() {
                  return A();
                },
                get onVideoClick() {
                  return t.onVideoClick;
                },
                get onVideoRemove() {
                  return t.onVideoRemove;
                },
                get onDocumentRemove() {
                  return t.onDocumentRemove;
                },
                get bubbleId() {
                  return t.bubbleId;
                },
                isModifiable: !0,
                getSelectedImages: () => t.getContext().selectedImages ?? [],
                setSelectedImages: oe => t.setContext("selectedImages", oe)
              })), re;
            }
          }), te), je(ee, Ie(Bt, {
            get when() {
              return H() || t.isPaneDragging?.();
            },
            get children() {
              var re = $Ol();
              return re.style.setProperty("position", "absolute"), re.style.setProperty("top", "0"), re.style.setProperty("left", "0"), re.style.setProperty("right", "0"), re.style.setProperty("bottom", "0"), re.style.setProperty("background-color", "var(--vscode-editor-background)"), re.style.setProperty("opacity", "0.5"), re.style.setProperty("border-radius", "var(--ai-input-full-input-box-border-radius, 0.5rem)"), re.style.setProperty("z-index", "1"), re;
            }
          }), te), te.style.setProperty("display", "flex"), ie.addEventListener("click", re => {
            t.readonly || re.target === re.currentTarget && S().focus();
          }), je(ie, Ie(NQt, p1(t, {
            get composerDataHandle() {
              return t.composerDataHandle;
            },
            get placeholder() {
              return t.placeholder;
            },
            animateHeight: !1,
            get reactiveScrollableOptions() {
              return {
                verticalScrollbarSize: t.shouldNarrowScrollbar ? 6 : 10
              };
            },
            ignoreTextForLastSelectionRemoval: !0,
            get minHeight() {
              return t.minHeight ?? ZQr();
            },
            get maxHeight() {
              return t.maxHeight ?? wQp;
            }
          }, ait, () => t.sideEffects(), () => t.supports(), {
            get atMentionsDisabled() {
              return dM0(t.atMentionsDisabled);
            },
            get inputOnBottom() {
              return t.role === "bottom";
            },
            onMentionsMenuOpen: () => y()(!0),
            onMentionsMenuClose: () => y()(!1),
            get onEscape() {
              return t.onEscape;
            },
            shouldFilterGhostText: s,
            get extraPlugins() {
              return [Ie(Rsg, {}), Ie(uRl, {
                get text() {
                  return t.text;
                },
                get richText() {
                  return t.richText;
                },
                get force() {
                  return t.forceText;
                },
                get setForce() {
                  return t.setForceText;
                },
                onDidSetContent: () => {
                  t.undoRedoUri && e.undoRedoService.removeElements(t.undoRedoUri);
                }
              }), ...(t.extraPlugins ?? [])];
            },
            source: "chat",
            editorConfig: () => k,
            useArrowsForHistory: !1,
            get extraCommandListeners() {
              return N();
            },
            onFocus: () => {
              t.onFocus?.(), g(!0);
            },
            onBlur: () => {
              t.onBlur?.(), g(!1);
            },
            get initText() {
              return t.richText;
            },
            get setText() {
              return t.setText;
            },
            get setRichText() {
              return t.setRichText;
            },
            get inputBoxDelegate() {
              return S();
            },
            style: {
              padding: "0px"
            },
            get placeholderStyle() {
              return {
                padding: "0px",
                ...(t.placeholderStyle ?? {})
              };
            },
            setEditor: re => {
              t.setEditor?.(re), h(re), p?.(), p = re.registerCommand(XEn, () => (W(!1), !1), vR);
            },
            get mentionIdToDelete() {
              return c();
            },
            setMentionIdToDelete: u,
            get onTryDeleteContext() {
              return t.onTryDeleteContext;
            },
            externalHistoryBundle: {
              runExternalUndo: () => {
                t.undoRedoUri && e.undoRedoService.undo(t.undoRedoUri);
              },
              runExternalRedo: () => {
                t.undoRedoUri && e.undoRedoService.redo(t.undoRedoUri);
              },
              addToExternalUndoStack: re => {
                const se = d();
                if (!se || cM0(se, re)) return;
                const oe = t.undoRedoUri;
                oe && e.undoRedoService.pushElement(new bat("Lexical Operation", "lexical-op", oe, () => {
                  const le = d();
                  le && E_s(le, re.historyState);
                }, () => {
                  const le = d();
                  le && T_s(le, re.historyState);
                }));
              }
            },
            onSubmit: re => {
              w?.(re);
            }
          })), null), je(ie, Ie(Bt, {
            when: X,
            get children() {
              var re = bDg();
              return re.style.setProperty("--ai-input-full-input-box-bottom-container-transition", "none"), je(re, G ?? [Y, (() => {
                var se = $Ol();
                return Wn(oe => (oe = t.isCompactMode ? 0 : 1) != null ? se.style.setProperty("flex", oe) : se.style.removeProperty("flex")), se;
              })(), Q]), Wn(se => {
                var oe = t.isCompactMode ? "fit-content" : "",
                  le = t.isCompactMode ? "auto" : "";
                return oe !== se.e && ((se.e = oe) != null ? re.style.setProperty("--ai-input-full-input-box-bottom-container-width", oe) : re.style.removeProperty("--ai-input-full-input-box-bottom-container-width")), le !== se.t && ((se.t = le) != null ? re.style.setProperty("--ai-input-full-input-box-bottom-container-margin-top", le) : re.style.removeProperty("--ai-input-full-input-box-bottom-container-margin-top")), se;
              }, {
                e: void 0,
                t: void 0
              }), re;
            }
          }), null), Wn(re => {
            var se = !!t.isCompactMode,
              oe = {
                "--ai-input-full-input-box-border": _(),
                "--ai-input-full-input-box-margin": "10px",
                ...t.style
              },
              le = `ai-input-full-input-box full-input-box ${t.class ?? ""}`,
              ce = t.isCompactMode ? "row" : "column",
              ae = t.isCompactMode ? "center" : "stretch",
              de = t.isCompactMode ? "0.5rem" : "0px",
              ue = t.isCompactMode ? 1 : "unset",
              pe = t.isCompactMode ? "100%" : "unset",
              me = K();
            return se !== re.e && ee.classList.toggle("compact", re.e = se), re.t = Ka(ee, oe, re.t), le !== re.a && Lr(ee, re.a = le), ce !== re.o && ((re.o = ce) != null ? te.style.setProperty("flex-direction", ce) : te.style.removeProperty("flex-direction")), ae !== re.i && ((re.i = ae) != null ? te.style.setProperty("align-items", ae) : te.style.removeProperty("align-items")), de !== re.n && ((re.n = de) != null ? te.style.setProperty("gap", de) : te.style.removeProperty("gap")), ue !== re.s && ((re.s = ue) != null ? te.style.setProperty("flex", ue) : te.style.removeProperty("flex")), pe !== re.h && ((re.h = pe) != null ? te.style.setProperty("width", pe) : te.style.removeProperty("width")), re.r = Ka(ie, me, re.r), re;
          }, {
            e: void 0,
            t: void 0,
            a: void 0,
            o: void 0,
            i: void 0,
            n: void 0,
            s: void 0,
            h: void 0,
            r: void 0
          }), ee;
        })();
      };
    }
  });
import vM0 from "./react-runtime/react/esm-index-production.js";
import _M0 from "./react-runtime/react-dom/esm-client-production.js";
import { jsx as kDg } from "./react-runtime/react/esm-jsx-runtime-production.js";
function R3n(t, e, n) {
  const i = document.createElement("div");
  i.style.height = "100%", i.style.width = "100%", n.appendChild(i);
  const r = _M0.createRoot(i),
    s = n.ownerDocument.defaultView && pV.get(n.ownerDocument.defaultView) ? pV.get(n.ownerDocument.defaultView) : null,
    o = vM0.createElement(t, e);
  return r.render(kDg(H1n, {
    startZIndex: wDg,
    children: kDg(mF, {
      root: s,
      children: o
    })
  })), {
    dispose: () => {
      r.unmount(), i.remove();
    },
    focus: () => {
      i.focus();
    }
  };
}
var wDg,
  P3n = L({
    "renderReactWithServices.react.js"() {
      "use strict";

      E(), Rt(), Cbe(), gMn(), fMi(), wDg = 10001;
    }
  });
import { useCallback as bM0, useMemo as yM0, useState as SM0 } from "./react-runtime/react/esm-index-production.js";
import { jsx as CDg } from "./react-runtime/react/esm-jsx-runtime-production.js";
function kM0(t) {
  return t.map((e, n) => ({
    id: `chapter-${n}-${e.startTime}`,
    timestamp: m2e(e.startTime),
    startTimeSeconds: e.startTime,
    description: e.title,
    iconType: "none"
  }));
}
function wM0({
  videoUrl: t,
  chapters: e,
  portalElement: n,
  initialTime: i,
  title: r,
  trimStartSeconds: s,
  trimEndSeconds: o,
  onClose: a,
  topBarActions: l,
  onVideoContextMenu: c
}) {
  const [u, d] = SM0(!1),
    h = bM0(f => {
      d(f);
    }, []),
    p = yM0(() => {
      if (l !== void 0) return typeof l == "function" ? l({
        onOpenChange: h
      }) : l;
    }, [h, l]);
  return CDg(H1n, {
    startZIndex: TDg,
    children: CDg(mBr, {
      chapters: e,
      forceChromeVisible: u,
      initialTime: i,
      isOpen: !0,
      loop: !1,
      onClose: a,
      onContextMenu: c === void 0 ? void 0 : f => c(f.nativeEvent),
      portalElement: n,
      suppressEscapeClose: u,
      title: r,
      topBarActions: p,
      trimEndSeconds: o,
      trimStartSeconds: s,
      videoUrl: t
    })
  });
}
function CM0({
  videoUrl: t,
  chapters: e = [],
  annotation: n,
  title: i,
  portalElement: r,
  document: s = r.ownerDocument,
  topBarActions: o,
  onVideoContextMenu: a
}) {
  const l = s.createElement("div");
  r.appendChild(l);
  const c = n && n.labeledChapters.length > 0 ? SXp(n) : kM0(e),
    u = bXp(n);
  let d;
  const h = () => {
    queueMicrotask(() => {
      d?.dispose(), l.remove();
    });
  };
  return d = R3n(wM0, {
    videoUrl: t,
    chapters: c,
    portalElement: l,
    initialTime: u,
    title: i,
    trimStartSeconds: n?.trimStartSeconds,
    trimEndSeconds: n?.trimEndSeconds,
    onClose: h,
    topBarActions: o,
    onVideoContextMenu: a
  }, l), d;
}
var TDg,
  TM0 = L({
    "openReactFullscreenVideoModal.react.js"() {
      "use strict";

      E(), Rt(), P3n(), TDg = 10001;
    }
  });
function LQt({
  annotation: t,
  videoUrl: e,
  chapters: n = [],
  title: i,
  topBarActions: r,
  onVideoContextMenu: s,
  portalElement: o,
  document: a = o.ownerDocument
}) {
  e && CM0({
    annotation: t,
    videoUrl: e,
    chapters: n,
    title: i,
    topBarActions: r,
    onVideoContextMenu: s,
    portalElement: o,
    document: a
  });
}
var OQt = L({
  "openFullscreenVideoModal.js"() {
    "use strict";

    E(), TM0();
  }
});
import { jsx as EDg } from "./react-runtime/react/esm-jsx-runtime-production.js";
function EM0({
  ctaLabel: t,
  disabled: e,
  isSubmitting: n,
  onSetLimit: i
}) {
  const r = {
    className: "glass-78zum5 glass-13a6bvl glass-1n2onr6 glass-1vjfegm"
  };
  return EDg("div", {
    className: r.className,
    style: r.style,
    children: EDg(Fn, {
      tone: "monochrome",
      disabled: e,
      onClick: i,
      size: "xl",
      variant: "primary",
      children: n ? "Saving\u2026" : t
    })
  });
}
var IM0 = L({
  "on-demand-actions.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { jsx as jks, jsxs as HOl } from "./react-runtime/react/esm-jsx-runtime-production.js";
function xM0({
  dollarsInput: t,
  dollarsInputRef: e,
  onBlur: n,
  onChange: i,
  onFocus: r,
  onPrefixPointerDown: s
}) {
  const o = {
      className: "glass-78zum5 glass-1pha0wt glass-11twubx"
    },
    a = {
      className: "glass-3nfvp2 glass-1pha0wt glass-jb2p0i glass-1s3cmhv glass-o5v014 glass-1v8v64w glass-fq947u glass-ss6m8b glass-194cz7a glass-1wd3ewq"
    },
    l = {
      className: "glass-wz0xwf glass-1pha0wt glass-15bjb6t"
    },
    c = {
      className: "glass-175mniq glass-lshs6z glass-1sdyfia glass-jb2p0i glass-1s3cmhv glass-o5v014 glass-1v8v64w glass-fq947u glass-ss6m8b glass-194cz7a"
    },
    u = {
      className: "glass-1lliihq glass-175mniq glass-h8yej3 glass-lzyvqe glass-euugli glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-1ejq31n glass-gfja2r glass-11pwa6s glass-1qhh985 glass-1sy0etr glass-yj58a3 glass-1b16gh4 glass-1k57tk5 glass-1t137rt glass-1wfwxd8 glass-1uczgqu glass-jbqb8w glass-1heor9g glass-jb2p0i glass-1s3cmhv glass-o5v014 glass-1v8v64w glass-fq947u glass-ss6m8b glass-194cz7a glass-dpxx8g"
    },
    d = {
      className: "glass-jb2p0i glass-1s3cmhv glass-o5v014 glass-1v8v64w glass-fq947u glass-ss6m8b glass-194cz7a glass-1heor9g glass-1ed109x"
    },
    h = {
      className: "glass-11wthnw glass-1ja60sm glass-vu1jfw glass-4b2ntj"
    },
    p = {
      ...u.style,
      fontWeight: "inherit"
    };
  return HOl("div", {
    className: o.className,
    style: o.style,
    children: [HOl("label", {
      className: a.className,
      style: a.style,
      children: [jks("span", {
        "aria-hidden": !0,
        className: d.className,
        onPointerDown: s,
        style: d.style,
        children: "$"
      }), HOl("span", {
        className: l.className,
        style: l.style,
        children: [jks("span", {
          "aria-hidden": !0,
          className: c.className,
          style: c.style,
          children: t === "" ? "0" : t
        }), jks("input", {
          "aria-label": "Selected on-demand monthly limit",
          className: u.className,
          inputMode: "numeric",
          onBlur: n,
          onChange: f => i(f.target.value),
          onFocus: r,
          pattern: "[0-9]*",
          ref: e,
          size: 1,
          style: p,
          type: "text",
          value: t
        })]
      })]
    }), jks("span", {
      className: h.className,
      style: h.style,
      children: "per month"
    })]
  });
}
var AM0 = L({
  "on-demand-amount-field.react.js"() {
    "use strict";

    E();
  }
});
import { jsx as RM0, jsxs as IDg } from "./react-runtime/react/esm-jsx-runtime-production.js";
function PM0({
  recommendedDollars: t
}) {
  const e = {
    className: "glass-11wthnw glass-1ja60sm glass-vu1jfw glass-78zum5 glass-6s0dn4 glass-1dbef6d glass-1om1abp glass-1qaq26d glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-1043rbw glass-f1vpex glass-7pqlpz glass-4b2ntj glass-1o7c7ov glass-dz8niu glass-1s1fvk8 glass-fjzax6 glass-14q22ui glass-1u05ky5 glass-1u6ievf"
  };
  return IDg("div", {
    className: e.className,
    style: e.style,
    children: [RM0($t, {
      "aria-hidden": !0,
      color: "tertiary",
      name: "lightbulb",
      size: "lg"
    }), IDg("span", {
      children: ["Based on your usage, raise your limit to $", t, " to avoid interruptions while you work."]
    })]
  });
}
var MM0 = L({
  "on-demand-insight.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { jsx as JNi, jsxs as WOl } from "./react-runtime/react/esm-jsx-runtime-production.js";
function DM0({
  title: t,
  description: e,
  onOpenChange: n,
  children: i
}) {
  const r = {
    className: "glass-78zum5 glass-dt5ytf glass-1jlwbde"
  };
  return WOl(xr, {
    "aria-label": t,
    onOpenChange: s => n(s),
    open: !0,
    size: "lg",
    children: [WOl(xr.Header, {
      rootStyle: GOl.modalHeader,
      children: [WOl("div", {
        children: [JNi(xr.Title, {
          rootStyle: qOl.title,
          children: t
        }), JNi(xr.Description, {
          rootStyle: qOl.description,
          children: e
        })]
      }), JNi(xr.Close, {})]
    }), JNi(xr.Content, {
      rootStyle: GOl.modalContent,
      children: JNi("div", {
        className: r.className,
        style: r.style,
        children: i
      })
    })]
  });
}
var GOl,
  qOl,
  NM0 = L({
    "on-demand-modal-chrome.react.js"() {
      "use strict";

      E(), Rt(), GOl = {
        modalHeader: {
          kLKAdn: "glass-1avjwpx",
          kwRFfy: "glass-1bk0ktj",
          kZCmMZ: "glass-92arao",
          $$css: !0
        },
        modalContent: {
          kwRFfy: "glass-1bk0ktj",
          kGO01o: "glass-1psz5dr",
          kZCmMZ: "glass-92arao",
          $$css: !0
        }
      }, qOl = {
        title: {
          kGuDYH: "glass-19d36u7",
          kLWn49: "glass-19v9tvf",
          kb6lSQ: "glass-10b1f50",
          k63SB2: "glass-kjxd12",
          k1K539: "glass-jpr12u",
          $$css: !0
        },
        description: {
          k1K539: "glass-1e56ztr",
          $$css: !0
        }
      };
    }
  });
import { jsx as gAt, jsxs as M3n, Fragment as LM0 } from "./react-runtime/react/esm-jsx-runtime-production.js";