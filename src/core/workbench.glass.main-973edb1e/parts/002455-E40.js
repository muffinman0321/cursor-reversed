async function E40({
  composerDataHandle: t,
  composerCodeBlockService: e,
  editorWorkerService: n,
  remoteAuthority: i,
  localScheme: r,
  storageService: s
}) {
  if (t.data.isNAL) return T40(t, n, i, r, s);
  const a = e.getCodeBlockFileUris(t);
  if (a.length === 0) return {
    totalAdded: 0,
    totalRemoved: 0,
    perFileChangedInfo: {}
  };
  const l = e.getAllInlineDiffs(t);
  let c = 0,
    u = 0;
  const d = {},
    h = new Set();
  for (const f of l) {
    const g = f.uri.toString();
    h.add(g);
    let _ = 0,
      b = 0;
    for (const y of f.changes ?? []) _ += y.addedRange.endLineNumberExclusive - y.addedRange.startLineNumber, b += y.removedLinesOriginalRange.endLineNumberExclusive - y.removedLinesOriginalRange.startLineNumber;
    d[g] || (d[g] = {
      added: 0,
      removed: 0
    }), d[g].added += _, d[g].removed += b, c += _, u += b;
  }
  const p = a.map(f => st.parse(f)).filter(f => !h.has(f.toString()));
  if (p.length > 0) {
    const f = p.map(_ => e.getCodeBlockDiffStats(t, _)),
      g = await Promise.all(f);
    for (let _ = 0; _ < p.length; _++) {
      const b = p[_].toString(),
        y = g[_];
      (y.added > 0 || y.removed > 0) && (d[b] = {
        added: y.added,
        removed: y.removed
      }, c += y.added, u += y.removed);
    }
  }
  return {
    totalAdded: c,
    totalRemoved: u,
    perFileChangedInfo: d
  };
}
var I40 = L({
  "getTotalChangedInfo.js"() {
    "use strict";

    E(), TE(), Ef(), Sn(), Rr(), cG();
  }
});
function x40(t) {
  const e = as(),
    n = xC(e.inlineDiffService.inlineDiffs),
    i = vt(() => {
      const o = t().data;
      if (o.isNAL) {
        const l = o.conversationState.fileStatesV2;
        return Object.keys(l).map(c => {
          const u = l[c].content ? av(l[c].content) : "";
          return `${c}:${u}`;
        }).join("|");
      }
      const a = Object.entries(o.codeBlockData ?? {});
      return a.length === 0 ? "" : a.map(([l, c]) => {
        const u = Object.keys(c ?? {}).length;
        return `${l}:${u}`;
      }).join("|");
    }),
    [r, s] = Yt({});
  return jn(() => {
    i(), n();
    const o = t();
    let a = !1;
    E40({
      composerDataHandle: o,
      composerCodeBlockService: e.composerCodeBlockService,
      editorWorkerService: e.editorWorkerService,
      remoteAuthority: e.workbenchEnvironmentService.remoteAuthority ?? void 0,
      localScheme: e.pathService.defaultUriScheme,
      storageService: e.storageService
    }).then(l => {
      a || s(l?.perFileChangedInfo ?? {});
    }).catch(() => {
      a || s({});
    }), Zn(() => {
      a = !0;
    });
  }), r;
}
var A40 = L({
  "usePerFileChangedInfo.js"() {
    "use strict";

    E(), _i(), Xk(), Vo(), I40(), TE();
  }
});
function R40(t) {
  const e = as(),
    {
      currentComposer: n
    } = Q9e(t.composerDataHandle),
    {
      composerService: i
    } = e,
    {
      location: r
    } = ibs(),
    s = vt(() => st.parse(t.cellUris[0])),
    o = vt(() => {
      const b = s().fsPath;
      return Yu(b);
    }),
    [a, l] = Yt(!1),
    [c] = UVe(e.diffChangeSourceRegistry.descriptorsObservable),
    u = vt(() => {
      let b = 0,
        y = 0;
      const S = t.composerDataHandle(),
        k = e.composerCodeBlockService.getRelevantComposerIds(S),
        w = c().filter(T => {
          const I = T.metadata?.composerId;
          return I !== void 0 && k.has(I);
        });
      for (const T of t.cellUris) {
        const I = st.parse(T),
          A = w.filter(P => P.uri.toString() === I.toString());
        for (const P of A) for (const M of P.changes ?? []) b += M.addedRange.endLineNumberExclusive - M.addedRange.startLineNumber, y += M.removedLinesOriginalRange.endLineNumberExclusive - M.removedLinesOriginalRange.startLineNumber;
      }
      return {
        added: b,
        removed: y
      };
    }),
    d = vt(() => {
      const b = u();
      return b.added > 0 || b.removed > 0;
    }),
    h = vt(() => {
      for (const b of t.cellUris) {
        const y = st.parse(b);
        if (i.shouldShowAcceptReject(n().composerId, y)) return !0;
      }
      return !1;
    }),
    p = b => {
      if (b.defaultPrevented) return;
      const y = s();
      Czt(y, e, {
        openToSide: b.altKey,
        preferNeighboringGroup: r() === "editor"
      });
    },
    f = b => {
      b.stopPropagation();
      const y = t.composerDataHandle();
      for (const S of t.cellUris) {
        const k = st.parse(S),
          w = e.composerCodeBlockService.getLastAppliedCodeBlockId(y, k);
        i.accept(n().composerId, k, w);
      }
    },
    g = b => {
      b.stopPropagation();
      const y = t.composerDataHandle();
      for (const S of t.cellUris) {
        const k = st.parse(S),
          w = e.composerCodeBlockService.getLastAppliedCodeBlockId(y, k);
        i.reject(n().composerId, k, w);
      }
    },
    _ = jMn();
  return (() => {
    var b = k7g(),
      y = b.firstChild,
      S = y.firstChild;
    return b.addEventListener("click", p), b.addEventListener("mouseleave", () => l(!1)), b.addEventListener("mouseenter", () => l(!0)), b.style.setProperty("display", "flex"), b.style.setProperty("align-items", "center"), b.style.setProperty("justify-content", "space-between"), b.style.setProperty("gap", "4px"), b.style.setProperty("cursor", "pointer"), b.style.setProperty("border-radius", "4px"), b.style.setProperty("padding", "1.5px 4px"), b.style.setProperty("padding-right", "6px"), b.style.setProperty("height", "20px"), y.style.setProperty("display", "flex"), y.style.setProperty("align-items", "center"), y.style.setProperty("gap", "4px"), y.style.setProperty("min-width", "0"), y.style.setProperty("flex", "1"), je(y, Ie(Bt, {
      get when() {
        return _();
      },
      get children() {
        var k = y7g();
        return k.style.setProperty("margin-right", "-4px"), k.style.setProperty("scale", "0.9"), k.style.setProperty("height", "14px"), k.style.setProperty("display", "flex"), k.style.setProperty("align-items", "center"), je(k, Ie(AMe, {
          get fileName() {
            return s().fsPath;
          },
          get workspaceContextService() {
            return e.workspaceContextService;
          },
          get modelService() {
            return e.modelService;
          },
          get languageService() {
            return e.languageService;
          },
          height: 14
        })), k;
      }
    }), S), S.style.setProperty("font-size", "12px"), S.style.setProperty("white-space", "nowrap"), S.style.setProperty("overflow", "hidden"), S.style.setProperty("text-overflow", "ellipsis"), S.style.setProperty("line-height", "120%"), S.style.setProperty("color", "var(--vscode-input-foreground)"), je(S, o), je(y, Ie(Bt, {
      get when() {
        return d();
      },
      get children() {
        var k = S7g();
        return je(k, Ie(D4l, {
          get added() {
            return u().added;
          },
          get removed() {
            return u().removed;
          },
          lints: 0
        })), k;
      }
    }), null), je(b, Ie(LIl, {
      noTransition: !0,
      outerContainerStyle: {
        "align-items": "center"
      },
      forceGap: 4,
      get children() {
        return [Ie(Bt, {
          get when() {
            return h();
          },
          get children() {
            return Ie(Z_, {
              get codicon() {
                return yt.close;
              },
              get style() {
                return {
                  ...QMe(),
                  visibility: a() ? "visible" : "hidden"
                };
              },
              onClick: g,
              hintText: "Reject all cells"
            });
          }
        }), Ie(Bt, {
          get when() {
            return h();
          },
          get children() {
            return Ie(Z_, {
              get codicon() {
                return yt.check;
              },
              get style() {
                return {
                  ...QMe(),
                  visibility: a() ? "visible" : "hidden"
                };
              },
              onClick: f,
              hintText: "Accept all cells"
            });
          }
        })];
      }
    }), null), b;
  })();
}
var y7g,
  S7g,
  k7g,
  P40 = L({
    "ComposerToolbarNotebookGroup.js"() {
      "use strict";

      E(), ut(), ut(), ut(), _i(), vs(), Gl(), Sn(), uye(), Vo(), CVe(), OIl(), BF(), $Mn(), gme(), CXt(), LC(), N4l(), bks(), y7g = Ct("<span>"), S7g = Ct('<span class="text-[10px] tabular-nums inline-flex gap-0.5">'), k7g = Ct("<div class=composer-file-list-item><div><span>");
    }
  });
function M40(t) {
  const e = as(),
    n = x40(t.composerDataHandle),
    [i, r] = Yt(al()?.innerHeight ?? 800);
  tu(() => {
    const u = al();
    if (!u) return;
    const d = () => r(u.innerHeight);
    u.addEventListener("resize", d), Zn(() => {
      u.removeEventListener("resize", d);
    });
  });
  const [s] = UVe(e.diffChangeSourceRegistry.descriptorsObservable),
    o = vt(() => (s(), e.composerCodeBlockService.hasPendingDiffs(t.composerDataHandle()))),
    a = vt(() => t.groupedFiles.notebookGroups),
    l = vt(() => t.groupedFiles.standaloneFiles),
    c = vt(() => APg(l()));
  return (() => {
    var u = w7g();
    return u.style.setProperty("padding", "2px 4px 4px 4px"), u.style.setProperty("contain", "paint"), je(u, Ie(sct, {
      useResizeObserver: !0,
      get maxHeight() {
        return i() * .5;
      },
      contentStyle: {
        display: "flex",
        "flex-direction": "column"
      },
      children: d => (() => {
        var h = C7g(),
          p = d;
        return typeof p == "function" ? td(p, h) : d = h, je(h, Ie(Nu, {
          get each() {
            return Object.values(a());
          },
          children: f => Ie(R40, {
            get composerDataHandle() {
              return t.composerDataHandle;
            },
            cellUris: f,
            get hasPendingEdits() {
              return o();
            }
          })
        }), null), je(h, Ie(Nu, {
          get each() {
            return l();
          },
          children: f => Ie(S40, {
            get composerDataHandle() {
              return t.composerDataHandle;
            },
            file: f,
            getFileChangedInfo: () => n()[f],
            get displayName() {
              return c()[f];
            }
          })
        }), null), h;
      })()
    })), u;
  })();
}
var w7g,
  C7g,
  D40 = L({
    "ComposerToolbarFileList.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), _i(), qn(), uye(), Vo(), PMn(), w40(), A40(), P40(), bks(), w7g = Ct("<div>"), C7g = Ct("<div class=composer-file-list>");
    }
  });
import { jsx as YLi, jsxs as L4l } from "./react-runtime/react/esm-jsx-runtime-production.js";
function T7g({
  onKeepQueuing: t,
  onOpenSettings: e
}) {
  return YLi(gi.Root, {
    className: "ui-tray--steer-nux",
    "data-queue-steer-nux": "true",
    children: L4l(gi.Banner, {
      inlineActions: !0,
      children: [L4l(gi.BannerContent, {
        children: [YLi(gi.BannerTitle, {
          children: "Steer New Messages?"
        }), YLi(gi.BannerDescription, {
          children: "Steering sends new messages to Agent while it works, without stopping it. Open Settings to turn it on."
        })]
      }), L4l(gi.BannerActions, {
        children: [YLi(Fn, {
          "aria-label": "Keep Queuing New Messages",
          className: "queue-tray__steer-nux-dismiss",
          onClick: t,
          variant: "text",
          children: "Keep Queuing"
        }), YLi(Fn, {
          "aria-label": "Open New Message Settings",
          className: "queue-tray__steer-nux-open-settings",
          onClick: e,
          rounded: !0,
          tone: "monochrome",
          variant: "primary",
          children: "Open Settings"
        })]
      })]
    })
  });
}
var E7g = L({
  "SteerQueueNuxNotice.react.js"() {
    "use strict";

    E(), Rt();
  }
});
function N40(t) {
  return Ie(sct, {
    useResizeObserver: !0,
    maxHeight: 200,
    style: {
      "padding-bottom": "3px"
    },
    contentStyle: {
      display: "flex",
      "flex-direction": "column",
      gap: "4px"
    },
    innerContainerStyle: {
      "min-height": "unset"
    },
    scrollingDirection: "vertical",
    nonReactiveElementOptions: {
      alwaysConsumeMouseWheel: !0
    },
    children: e => (() => {
      var n = O4l(),
        i = e;
      return typeof i == "function" ? td(i, n) : e = n, je(n, Ie(Nu, {
        get each() {
          return t.items;
        },
        children: r => {
          const s = () => {
            const o = r.questionCount;
            return o > 0 ? `Question responses queued (${o} ${o === 1 ? "question" : "questions"})` : "Question responses queued";
          };
          return (() => {
            var o = I7g(),
              a = o.firstChild,
              l = a.firstChild;
            return je(o, Ie(_Nn, {
              isEmpty: !0,
              isLoading: !1,
              class: "composer-toolbar-queue-item-indicator"
            }), a), a.style.setProperty("display", "flex"), a.style.setProperty("align-items", "center"), a.style.setProperty("flex", "1"), a.style.setProperty("min-width", "0"), je(l, s), Wn(c => Ka(l, {
              ...QQt(),
              color: "var(--vscode-input-placeholderForeground)"
            }, c)), o;
          })();
        }
      })), n;
    })()
  });
}
function L40(t) {
  const e = as(),
    {
      currentComposer: n
    } = v3n(() => t.composerDataHandle),
    [i] = c7(e.storageService, "chatSubmitOnCmdEnter"),
    r = () => i() === !0,
    {
      showHover: s,
      hideHover: o
    } = Nle({
      delay: 300,
      additionalClasses: ["chat-hover-tooltip"]
    }),
    [a, l] = Yt(!1);
  jn(() => {
    const X = Pve.getInstance(),
      ee = () => {
        const ie = X.keyStatus;
        l(vNn(ie));
      };
    ee();
    const te = X.event(ee);
    Zn(() => te.dispose());
  });
  const c = vt(() => a() ? vr ? "\u2318\u23CE" : "\u2303\u23CE" : vD0({
      submitOnCmdEnter: r(),
      isMacintosh: vr
    })),
    u = () => (t.canSteer?.() ?? !1) && t.onQueueItemSteer !== void 0,
    d = () => VLi({
      canSteer: u(),
      steerEnabled: t.steerEnabled?.() ?? !1,
      oppositeRequested: a()
    }),
    [h, p] = Yt(null),
    [f, g] = Yt(null),
    [_, b] = Yt(!1),
    [y, S] = Yt(!1),
    [k, w] = Yt(null),
    T = `composer-queue-${uTd()}`;
  let I;
  const A = () => {
      const X = k();
      return t.queueItems.find(ee => ee.id === X);
    },
    P = () => A() ?? (t.steerFeatureOn?.() && qIn(n()) && t.queueItems.length > 1 ? t.queueItems[0] : void 0),
    M = () => P()?.id,
    N = X => `${T}-option-${X}`,
    O = () => {
      const X = M();
      return X === void 0 ? void 0 : N(X);
    },
    U = () => {
      I?.focus({
        preventScroll: !0
      });
    },
    j = () => {
      w(null), I?.blur(), t.onReturnFocusToPrompt?.();
    },
    $ = () => {
      !t.steerFeatureOn?.() || P() !== void 0 || w(t.queueItems[0]?.id ?? null);
    },
    H = X => {
      if (!t.steerFeatureOn?.() || X.target !== X.currentTarget) return;
      if (X.key === "Escape") {
        X.preventDefault(), X.stopPropagation(), j();
        return;
      }
      const ee = P() ?? t.queueItems[0];
      if (ee === void 0) return;
      const te = t.queueItems.findIndex(re => re.id === ee.id);
      if (X.key === "ArrowDown" || X.key === "ArrowUp") {
        X.preventDefault(), X.stopPropagation();
        const re = X.key === "ArrowDown" ? 1 : -1,
          se = te + re;
        if (se < 0) return;
        if (se >= t.queueItems.length) {
          j();
          return;
        }
        w(t.queueItems[se]?.id ?? null);
        return;
      }
      if (X.key === "Enter") {
        const re = vr ? X.metaKey : X.ctrlKey,
          se = vNn(X),
          oe = r() ? re && X.altKey : !re && !X.altKey;
        if (X.shiftKey || !oe && !se) return;
        X.preventDefault(), X.stopPropagation(), VLi({
          canSteer: u(),
          steerEnabled: t.steerEnabled?.() ?? !1,
          oppositeRequested: se
        }).effectiveMode === "steer" && t.onQueueItemSteer !== void 0 ? t.onQueueItemSteer(ee) : t.onQueueItemSubmit(ee);
        return;
      }
      if (X.key === "ArrowRight" || X.key === " ") {
        X.preventDefault(), X.stopPropagation(), t.onQueueItemEdit(ee);
        return;
      }
      (vr ? X.key === "Backspace" && X.metaKey && !X.ctrlKey && !X.altKey && !X.shiftKey : X.key === "Delete" && X.ctrlKey && !X.metaKey && !X.altKey && !X.shiftKey) && (X.preventDefault(), X.stopPropagation(), t.onQueueItemRemove(ee));
    };
  jn(() => {
    const X = t.composerId,
      ee = fD0(X, {
        enterFromPromptUp: () => ws(() => {
          if (!t.steerFeatureOn?.() || t.queueItems.length === 0) return !1;
          t.ensureQueueExpanded?.();
          const te = t.queueItems[t.queueItems.length - 1];
          return te === void 0 ? !1 : (w(te.id), queueMicrotask(() => U()), !0);
        }),
        moveDownFromPrompt: () => ws(() => {
          if (!t.steerFeatureOn?.() || t.queueItems.length === 0) return !1;
          t.ensureQueueExpanded?.();
          const te = gD0(t.queueItems.length);
          if (te === "prompt") return !0;
          const ie = t.queueItems[te];
          return ie === void 0 ? !1 : (w(ie.id), queueMicrotask(() => U()), !0);
        })
      });
    Zn(ee);
  });
  const W = (X, ee) => {
      p(ee.id), S(!0), X.dataTransfer && (X.dataTransfer.effectAllowed = "move", X.dataTransfer.setData("text/plain", ee.id));
    },
    z = (X, ee, te) => {
      X.preventDefault();
      const ie = h();
      if (ie === null || ie === ee.id) {
        g(null);
        return;
      }
      const se = X.currentTarget.getBoundingClientRect(),
        oe = se.top + se.height / 2;
      if (X.clientY >= oe) g(ee.id), b(!0);else if (te === 0) g(ee.id), b(!1);else {
        const ae = t.queueItems[te - 1];
        ae && ae.id !== ie ? (g(ae.id), b(!0)) : (g(ee.id), b(!1));
      }
      X.dataTransfer && (X.dataTransfer.dropEffect = "move");
    },
    K = X => {
      X.preventDefault();
    },
    G = X => {
      const ee = X.relatedTarget,
        te = X.currentTarget;
      (!ee || !te.contains(ee)) && g(null);
    },
    Y = X => {
      X.preventDefault();
      const ee = h(),
        te = f();
      ee !== null && te !== null && t.onQueueItemReorder(ee, te, _());
    },
    Q = () => {
      p(null), g(null), b(!1), S(!1);
    };
  return Ie(sct, {
    useResizeObserver: !0,
    maxHeight: 200,
    style: {
      "padding-bottom": "3px"
    },
    contentStyle: {
      display: "flex",
      "flex-direction": "column",
      gap: "4px"
    },
    innerContainerStyle: {
      "min-height": "unset"
    },
    scrollingDirection: "vertical",
    nonReactiveElementOptions: {
      alwaysConsumeMouseWheel: !0
    },
    children: X => (() => {
      var ee = O4l();
      return ee.addEventListener("mouseleave", te => {
        t.steerFeatureOn?.() && !te.currentTarget.contains(te.currentTarget.ownerDocument.activeElement) && w(null);
      }), ee.addEventListener("keydown", H), ee.addEventListener("focusout", te => {
        te.currentTarget.contains(te.relatedTarget) || w(null);
      }), ee.addEventListener("focus", $), td(te => {
        X(te), I = te;
      }, ee), je(ee, Ie(Nu, {
        get each() {
          return t.queueItems;
        },
        children: (te, ie) => {
          const re = () => ie() === 0,
            se = () => h() === te.id,
            oe = () => f() === te.id,
            le = () => re() && oe() && !_(),
            ce = () => oe() && _(),
            ae = () => HV(n())?.targetId === te.id,
            de = () => t.steerFeatureOn?.() ? M() === te.id : !1,
            ue = () => ae() ? !0 : t.steerFeatureOn?.() ? de() : !0,
            pe = () => ae() ? !0 : t.steerFeatureOn?.() ? de() : re(),
            me = () => {
              const fe = XRn({
                type: qr.HUMAN,
                isSimulatedMsg: te.extras.simulatedMsgReason !== void 0 ? !0 : void 0,
                simulatedMsgReason: te.extras.simulatedMsgReason,
                simulatedMessageMetadata: te.extras.simulatedMessageMetadata,
                text: te.query,
                richText: te.extras.richText
              });
              if (fe !== void 0) return fe.action;
              const be = te.extras.richText,
                ge = !!be && C4l(be, e.composerLogService).trim().length > 0,
                _e = xes(te.query ?? ""),
                Ee = C4l(_e, e.composerLogService).trim().length > 0;
              return zF0({
                richText: be,
                richTextHasText: ge,
                strippedQuery: _e,
                strippedQueryHasText: Ee,
                contextOverride: te.extras.contextOverride
              });
            };
          return (() => {
            var fe = L7g(),
              be = fe.firstChild,
              ge = be.firstChild,
              _e = ge.nextSibling;
            return je(fe, Ie(Bt, {
              get when() {
                return le();
              },
              get children() {
                return x7g();
              }
            }), be), be.addEventListener("dragend", Q), be.addEventListener("drop", Y), be.addEventListener("dragleave", G), be.addEventListener("dragenter", K), be.addEventListener("dragover", Ee => z(Ee, te, ie())), be.addEventListener("dragstart", Ee => W(Ee, te)), be.addEventListener("mousemove", () => {
              t.steerFeatureOn?.() && k() !== te.id && w(te.id);
            }), be.addEventListener("dblclick", () => {
              ae() || t.onQueueItemEdit(te);
            }), be.addEventListener("click", Ee => {
              y() && (Ee.preventDefault(), Ee.stopPropagation());
            }), je(be, Ie(_Nn, {
              isEmpty: !0,
              isLoading: !1,
              class: "composer-toolbar-queue-item-indicator"
            }), ge), ge.style.setProperty("display", "flex"), ge.style.setProperty("flex-direction", "column"), ge.style.setProperty("flex", "1"), ge.style.setProperty("min-width", "0"), je(ge, Ie(WLl, {
              maxHeight: 56,
              fadePercent: 25,
              get children() {
                return Ie(h40, {
                  get text() {
                    return me();
                  }
                });
              }
            })), _e.style.setProperty("display", "flex"), _e.style.setProperty("align-items", "center"), _e.style.setProperty("gap", "8px"), _e.style.setProperty("margin-left", "auto"), _e.style.setProperty("flex-shrink", "0"), je(_e, Ie(Bt, {
              get when() {
                return ue();
              },
              get children() {
                var Ee = D7g(),
                  ye = Ee.firstChild;
                return je(Ee, Ie(Bt, {
                  get when() {
                    return Kr(() => !ae())() && t.steerFeatureOn?.();
                  },
                  get children() {
                    var Te = A7g(),
                      Ce = Te.firstChild,
                      De = Ce.nextSibling;
                    return Te.addEventListener("click", Re => {
                      Re.stopPropagation(), o(), VLi({
                        canSteer: u(),
                        steerEnabled: t.steerEnabled?.() ?? !1,
                        oppositeRequested: vNn(Re)
                      }).effectiveMode === "steer" && t.onQueueItemSteer !== void 0 ? t.onQueueItemSteer(te) : t.onQueueItemSubmit(te);
                    }), Te.addEventListener("mouseleave", () => {
                      o();
                    }), Te.addEventListener("mouseenter", Re => {
                      s(Re, d().tooltip);
                    }), Te.style.setProperty("font-size", "11px"), Te.style.setProperty("padding", "0 4px"), Te.style.setProperty("width", "auto"), Te.style.setProperty("height", "20px"), Te.style.setProperty("gap", "4px"), Te.style.setProperty("filter", "brightness(1.15)"), je(Ce, () => d().label), De.style.setProperty("font-family", '"SF Pro", var(--vscode-font-family), sans-serif'), De.style.setProperty("opacity", "0.75"), De.style.setProperty("font-size", "11px"), De.style.setProperty("font-weight", "400"), De.style.setProperty("letter-spacing", "0.02em"), je(De, c), Wn(() => So(Te, "data-queue-action", d().effectiveMode === "steer" ? "steer" : "send")), Te;
                  }
                }), ye), je(Ee, Ie(Bt, {
                  get when() {
                    return !ae();
                  },
                  get children() {
                    var Te = R7g();
                    return je(Te, Ie(Z_, {
                      get codicon() {
                        return yt.edit;
                      },
                      onClick: Ce => {
                        Ce.stopPropagation(), t.onQueueItemEdit(te);
                      },
                      hintText: "Edit queued message",
                      class: "[&>span]:!text-[14px] text-white ![color:var(--vscode-editor-foreground,white)]",
                      style: {
                        color: "white",
                        filter: "brightness(1.15)"
                      }
                    })), Te;
                  }
                }), ye), je(Ee, Ie(Bt, {
                  get when() {
                    return Kr(() => !ae())() && !t.steerFeatureOn?.();
                  },
                  get children() {
                    var Te = P7g();
                    return je(Te, Ie(Z_, {
                      get codicon() {
                        return yt.arrowUpTwo;
                      },
                      onClick: Ce => {
                        Ce.stopPropagation(), t.onQueueItemSubmit(te);
                      },
                      hintText: "Send now",
                      class: "[&>span]:!text-[14px] text-white ![color:var(--vscode-editor-foreground,white)]",
                      style: {
                        color: "white",
                        filter: "brightness(1.15)"
                      }
                    })), Te;
                  }
                }), ye), je(ye, Ie(Z_, {
                  get codicon() {
                    return yt.trashcan;
                  },
                  onClick: Te => {
                    Te.stopPropagation(), t.onQueueItemRemove(te);
                  },
                  hintText: "Remove from queue",
                  class: "[&>span]:!text-[14px] text-white ![color:var(--vscode-editor-foreground,white)]",
                  style: {
                    color: "white",
                    filter: "brightness(1.15)"
                  }
                })), je(Ee, Ie(Bt, {
                  get when() {
                    return Kr(() => !ae())() && t.steerFeatureOn?.();
                  },
                  get children() {
                    var Te = M7g();
                    return je(Te, Ie(Z_, {
                      get codicon() {
                        return yt.ellipsis;
                      },
                      onClick: Ce => {
                        Ce.stopPropagation();
                        const De = Ce.currentTarget,
                          Re = d(),
                          Me = Re.oppositeMode;
                        e.contextMenuService.showContextMenu({
                          getAnchor: () => De,
                          getActions: () => [...(t.onQueueItemMoveToNewChat !== void 0 ? [Cf({
                            id: "composer.queue.moveToNewChat",
                            label: "Move to New Chat",
                            run: () => t.onQueueItemMoveToNewChat?.(te)
                          })] : []), ...(Me !== void 0 ? [Cf({
                            id: Me === "steer" ? "composer.queue.steer" : "composer.queue.interrupt",
                            label: Re.oppositeLabel ?? "",
                            tooltip: Re.oppositeDescription,
                            run: () => Me === "steer" ? t.onQueueItemSteer?.(te) : t.onQueueItemSubmit(te)
                          })] : []), ...(t.onOpenNewMessageSettings !== void 0 ? [...(t.onQueueItemMoveToNewChat !== void 0 || Me !== void 0 ? [new Qh()] : []), Cf({
                            id: "composer.queue.newMessageSettings",
                            label: "New Message Settings",
                            run: () => t.onOpenNewMessageSettings?.()
                          })] : [])]
                        });
                      },
                      hintText: "More actions",
                      class: "[&>span]:!text-[14px] text-white ![color:var(--vscode-editor-foreground,white)]",
                      style: {
                        color: "white",
                        filter: "brightness(1.15)"
                      }
                    })), Te;
                  }
                }), null), Wn(() => Lr(Ee, `composer-toolbar-queue-item-actions ${pe() ? "composer-toolbar-queue-item-actions-always-visible" : ""}`)), Ee;
              }
            })), je(fe, Ie(Bt, {
              get when() {
                return ce();
              },
              get children() {
                return N7g();
              }
            }), null), Wn(Ee => {
              var ye = t.steerFeatureOn?.() ? de() : void 0,
                Te = `composer-toolbar-queue-item ${se() ? "dragging" : ""} ${ae() ? "editing" : ""} ${de() ? "focused" : ""}`,
                Ce = de() ? "true" : void 0,
                De = te.id,
                Re = te.query,
                Me = !ae(),
                Fe = t.steerFeatureOn?.() ? N(te.id) : void 0,
                we = t.steerFeatureOn?.() ? "option" : void 0;
              return ye !== Ee.e && So(be, "aria-selected", Ee.e = ye), Te !== Ee.t && Lr(be, Ee.t = Te), Ce !== Ee.a && So(be, "data-focused", Ee.a = Ce), De !== Ee.o && So(be, "data-queue-item-id", Ee.o = De), Re !== Ee.i && So(be, "data-queue-item-query", Ee.i = Re), Me !== Ee.n && So(be, "draggable", Ee.n = Me), Fe !== Ee.s && So(be, "id", Ee.s = Fe), we !== Ee.h && So(be, "role", Ee.h = we), Ee;
            }, {
              e: void 0,
              t: void 0,
              a: void 0,
              o: void 0,
              i: void 0,
              n: void 0,
              s: void 0,
              h: void 0
            }), fe;
          })();
        }
      })), Wn(te => {
        var ie = t.steerFeatureOn?.() ? O() : void 0,
          re = t.steerFeatureOn?.() ? "Queued messages" : void 0,
          se = t.steerFeatureOn?.() ? "true" : void 0,
          oe = t.queueItems.length,
          le = t.steerFeatureOn?.() ? "listbox" : void 0,
          ce = t.steerFeatureOn?.() ? 0 : void 0;
        return ie !== te.e && So(ee, "aria-activedescendant", te.e = ie), re !== te.t && So(ee, "aria-label", te.t = re), se !== te.a && So(ee, "data-focused-actions", te.a = se), oe !== te.o && So(ee, "data-queue-count", te.o = oe), le !== te.i && So(ee, "role", te.i = le), ce !== te.n && So(ee, "tabindex", te.n = ce), te;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0,
        i: void 0,
        n: void 0
      }), ee;
    })()
  });
}
function O40() {
  return O7g();
}
function F40(t) {
  return Ie(sct, {
    useResizeObserver: !0,
    maxHeight: 200,
    style: {
      "padding-bottom": "3px"
    },
    contentStyle: {
      display: "flex",
      "flex-direction": "column",
      gap: "4px"
    },
    innerContainerStyle: {
      "min-height": "unset"
    },
    scrollingDirection: "vertical",
    nonReactiveElementOptions: {
      alwaysConsumeMouseWheel: !0
    },
    children: e => (() => {
      var n = F7g(),
        i = e;
      return typeof i == "function" ? td(i, n) : e = n, je(n, Ie(Nu, {
        get each() {
          return t.items;
        },
        children: r => (() => {
          var s = B7g(),
            o = s.firstChild,
            a = o.nextSibling,
            l = a.firstChild,
            c = a.nextSibling;
          return s.addEventListener("click", () => {
            if (r.kind === "subagent") {
              t.onOpenSubagent(r.subagentComposerId ?? r.id);
              return;
            }
            r.kind === "shell" && t.onOpenShell(r.id);
          }), je(o, Ie(Bt, {
            get when() {
              return r.kind === "shell";
            },
            get fallback() {
              return Ie(O40, {});
            },
            get children() {
              var u = Hws();
              return Wn(() => Lr(u, `${ni.asClassName(yt.terminal)} composer-toolbar-background-job-shell-icon`)), u;
            }
          })), a.style.setProperty("display", "flex"), a.style.setProperty("flex", "1"), a.style.setProperty("min-width", "0"), je(l, () => r.title), je(c, Ie(dl, {
            variant: "text",
            class: "composer-toolbar-background-job-item-stop",
            onClick: u => {
              u.stopPropagation(), t.onKill(r);
            },
            children: "Stop"
          })), Wn(u => Ka(l, {
            ...QQt()
          }, u)), s;
        })()
      })), n;
    })()
  });
}