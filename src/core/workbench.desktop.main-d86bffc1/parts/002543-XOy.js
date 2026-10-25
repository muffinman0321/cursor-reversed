function XOy(e) {
  const t = () => e.chrome ?? "card",
    n = () => ({
      ...(e.backgroundColor ? {
        "--composer-tool-call-block-background": e.backgroundColor
      } : {}),
      ...e.style
    });
  return (() => {
    var i = YOy(),
      r = i.firstChild;
    return MA(r, "mouseleave", e.onMouseLeave), MA(r, "mouseenter", e.onMouseEnter), r.addEventListener("click", s => {
      e.onClick?.(s);
    }), ou(s => e.setRef?.(s), r), Fe(r, () => e.children), Dn(s => {
      var o = e.tabIndex,
        a = e.title,
        c = `composer-tool-call-block-card ${e.class ?? ""}`,
        l = t(),
        u = e.cardDensity,
        h = n();
      return o !== s.e && Bs(r, "tabindex", s.e = o), a !== s.t && Bs(r, "title", s.t = a), c !== s.a && Ki(r, s.a = c), l !== s.o && Bs(r, "data-chrome", s.o = l), u !== s.i && Bs(r, "data-density", s.i = u), s.n = Oa(r, h, s.n), s;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0
    }), i;
  })();
}
var ZOy = Et("<span>"),
  QOy = Et("<div class=composer-tool-call-simple-layout-header-right>"),
  JOy = Et("<div><div>"),
  eFy = Et("<div class=composer-tool-call-simple-layout-body>");
function tFy(e) {
  const t = () => e.density ?? "standard";
  return _e(XOy, {
    get class() {
      return `composer-tool-call-simple-layout ${e.class ?? ""}`;
    },
    get cardDensity() {
      return t();
    },
    get style() {
      return e.style;
    },
    get backgroundColor() {
      return e.backgroundColor;
    },
    get setRef() {
      return e.setRef;
    },
    get onClick() {
      return e.onClick;
    },
    get tabIndex() {
      return e.tabIndex;
    },
    get children() {
      return [(() => {
        var n = JOy(),
          i = n.firstChild;
        return Fe(i, _e(Dt, {
          get when() {
            return e.topHeaderIconClass;
          },
          get children() {
            var r = ZOy();
            return Dn(() => Ki(r, `${e.topHeaderIconClass} composer-tool-call-simple-layout-header-icon !text-[13px]`)), r;
          }
        }), null), Fe(i, () => e.topHeader, null), Fe(n, _e(Dt, {
          get when() {
            return e.topHeaderRightContent && !e.topHeaderLoadingShimmer;
          },
          get children() {
            var r = QOy();
            return Fe(r, () => e.topHeaderRightContent), r;
          }
        }), null), Dn(r => {
          var s = `composer-tool-call-simple-layout-header ${e.body ? "" : "composer-tool-call-simple-layout-header-no-divider"}`,
            o = t(),
            a = `composer-tool-call-simple-layout-header-content ${e.topHeaderLoadingShimmer ? "make-shine" : ""}`;
          return s !== r.e && Ki(n, r.e = s), o !== r.t && Bs(n, "data-density", r.t = o), a !== r.a && Ki(i, r.a = a), r;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        }), n;
      })(), _e(Dt, {
        get when() {
          return e.body;
        },
        get children() {
          var n = eFy();
          return Fe(n, () => e.body), Dn(() => Bs(n, "data-density", t())), n;
        }
      })];
    }
  });
}
var nFy = Et("<span class=debug-logs-count>+"),
  iFy = Et("<div class=debug-logs-header-content><span class=debug-logs-title>Debug Logs"),
  rFy = Et("<div class=debug-logs-header-actions>"),
  sFy = Et("<div class=debug-logs-body>"),
  oFy = Et("<div class=debug-logs-content>"),
  aFy = Et("<div class=debug-logs-empty>Waiting for log entries..."),
  cFy = Et("<div class=debug-log-line><span class=debug-log-time></span><span class=debug-log-message>"),
  ZKp = 100,
  lFy = 500,
  uFy = 80,
  dFy = 250,
  QKp = To(!1),
  Ora = To(void 0),
  JKp = To(0),
  Fra = To(0),
  Bra = To(0),
  Ura = To(void 0),
  Sen = To(0),
  hFy = To(null, (e, t) => {
    t(Bra, 0), t(Fra, 0), t(Sen, e(Sen) + 1);
  });
function pFy(e) {
  return e.split(`
`).filter(t => t.trim().length > 0);
}
function mFy(e, t = Date.now()) {
  const n = e.trim();
  try {
    const i = JSON.parse(e),
      r = typeof i.timestamp == "number" ? i.timestamp : t,
      s = typeof i.message == "string" ? i.message : typeof i.location == "string" ? i.location : n;
    return {
      timestampLabel: eYp(r),
      message: s
    };
  } catch {
    return {
      timestampLabel: eYp(t),
      message: n
    };
  }
}
function eYp(e) {
  return new Date(e).toLocaleTimeString(void 0, {
    hour12: !1
  });
}
function gFy(e) {
  const t = xr(),
    n = Ug(),
    i = $a(n, QKp),
    r = O => n.set(QKp, O),
    [s, o] = $t([]),
    a = $a(n, Ora),
    c = O => n.set(Ora, O),
    l = $a(n, JKp),
    u = O => n.set(JKp, O),
    h = $a(n, Fra),
    p = O => n.set(Fra, O);
  let g = !1;
  Rn(() => {
    g = !0;
  });
  const {
    showHover: f,
    hideHover: v
  } = eQ({
    delay: 300
  });
  sn(() => {
    const O = e.composerId,
      F = t.workspaceContextService.getWorkspace().folders;
    if (F.length > 0) {
      c(_M_(F[0].uri, O));
      return;
    }
    let H = !1;
    Rn(() => {
      H = !0;
    }), t.pathService.userHome().then(B => {
      H || c(bM_(B, O));
    });
  });
  const b = () => n.get(Bra),
    y = O => n.set(Bra, O);
  let w = !1;
  const E = (O, F) => g || O !== n.get(Ora) || F !== n.get(Sen),
    x = async () => {
      if (w) return;
      w = !0;
      const O = a();
      if (!O) {
        w = !1;
        return;
      }
      const F = n.get(Sen);
      try {
        if (!(await t.fileService.exists(O)) || E(O, F)) return;
        const B = await t.fileService.readFile(O);
        if (E(O, F)) return;
        const G = B.value.toString();
        if (b() > G.length && (y(0), p(0), o([])), G.length > b()) {
          const q = G.slice(b());
          y(G.length);
          const Y = pFy(q).map(Z => {
            const X = mFy(Z);
            return {
              timestampLabel: X.timestampLabel,
              message: X.message
            };
          });
          Y.length > 0 && (o(Z => {
            const X = [...Z, ...Y];
            return X.length > ZKp ? X.slice(X.length - ZKp) : X;
          }), p(Z => Z + Y.length), u(Z => Z + 1));
        }
      } catch {} finally {
        w = !1;
      }
    };
  sn(() => {
    a() && (n.set(hFy), o([]), n.set(Ura, window.setInterval(x, lFy)), x(), Rn(() => {
      const O = n.get(Ura);
      O !== void 0 && (window.clearInterval(O), n.set(Ura, void 0));
    }));
  });
  const A = async O => {
      O.stopPropagation();
      const F = a();
      if (F) try {
        await t.commandService.executeCommand("vscode.open", F);
      } catch (H) {
        t.composerLogService.error("Failed to open log file:", H);
      }
    },
    M = async O => {
      O.stopPropagation(), n.set(Sen, B => B + 1), o([]), p(0);
      const F = a();
      if (!F) {
        y(0);
        return;
      }
      const H = n.get(Sen);
      try {
        await t.fileService.writeFile(F, Ai.fromString("")), E(F, H) || y(0);
      } catch (B) {
        t.composerLogService.error("Failed to clear debug log file:", B);
      }
    },
    D = () => s().length;
  sn(() => {
    D() === 0 && r(!1);
  });
  const L = () => {
    i() || r(!0);
  };
  return _e(Dt, {
    get when() {
      return a();
    },
    get children() {
      return _e(tFy, {
        class: "debug-logs-tool-call-layout",
        get topHeaderIconClass() {
          return Ft.asClassName(Oe.output);
        },
        onClick: L,
        get topHeader() {
          return (() => {
            var O = iFy(),
              F = O.firstChild;
            return MA(O, "mouseleave", D() > 0 ? () => v() : void 0), MA(O, "mouseenter", D() > 0 ? H => {
              f(H, "Click to open log file");
            } : void 0), MA(O, "click", D() > 0 ? A : void 0), Fe(O, _e(Dt, {
              get when() {
                return h() > 0;
              },
              get children() {
                var H = nFy(),
                  B = H.firstChild;
                return Fe(H, h, null), H;
              }
            }), null), Dn(() => O.classList.toggle("debug-logs-header-clickable", D() > 0)), O;
          })();
        },
        get topHeaderRightContent() {
          return (() => {
            var O = rFy();
            return Fe(O, _e(Dt, {
              get when() {
                return D() > 0;
              },
              get children() {
                return _e(Od, {
                  variant: "text",
                  onClick: M,
                  get style() {
                    return HIe();
                  },
                  hintText: "Clear logs",
                  children: "Clear"
                });
              }
            }), null), Fe(O, _e(Dt, {
              get when() {
                return D() > 0;
              },
              get children() {
                return _e(bv, {
                  get codicon() {
                    return Oe.expander;
                  },
                  onClick: F => {
                    F.stopPropagation(), r(!i());
                  },
                  class: "[&>span]:!text-[12px]"
                });
              }
            }), null), O;
          })();
        },
        get body() {
          return (() => {
            var O = sFy();
            return Fe(O, _e(sot, {
              useResizeObserver: !0,
              get maxHeight() {
                return i() ? dFy : uFy;
              },
              scrollingDirection: "vertical",
              autoScrollToBottom: !0,
              get scrollToBottomTrigger() {
                return l();
              },
              style: {
                overflow: "visible"
              },
              containerStyle: {
                padding: "0 0 0 8px"
              },
              innerContainerStyle: {
                "font-family": "var(--vscode-editor-font-family, monospace)",
                "font-size": "11px",
                "line-height": "1.4"
              },
              children: F => (() => {
                var H = oFy(),
                  B = F;
                return typeof B == "function" ? ou(B, H) : F = H, Fe(H, _e(Dt, {
                  get when() {
                    return s().length > 0;
                  },
                  get fallback() {
                    return aFy();
                  },
                  get children() {
                    return _e(Nm, {
                      get each() {
                        return s();
                      },
                      children: G => (() => {
                        var j = cFy(),
                          q = j.firstChild,
                          z = q.nextSibling;
                        return Fe(q, () => G.timestampLabel), Fe(z, () => G.message), j;
                      })()
                    });
                  }
                })), H;
              })()
            })), O;
          })();
        }
      });
    }
  });
}
var fFy = Et("<span class=opacity-60>"),
  vFy = Et("<div class=composer-debug-reproduction-toolbar-actions><div></div><div>"),
  _Fy = Et("<div class=composer-debug-reproduction-toolbar><div class=composer-debug-reproduction-toolbar-main-content><div class=composer-debug-reproduction-toolbar-header><span></span><span class=composer-debug-reproduction-toolbar-title>Reproduction Steps</span></div><div class=composer-debug-reproduction-toolbar-scroll-container>"),
  bFy = Et("<div class=composer-debug-reproduction-toolbar-content>"),
  yFy = Et("<div class=composer-debug-reproduction-floating-logs>"),
  SFy = VI(fIe),
  [tYp, nYp] = $t(null);
function kFy(e) {
  return e.key === "Enter" && !e.shiftKey && (Di && e.metaKey && !e.ctrlKey || !Di && e.ctrlKey && !e.metaKey);
}
function iYp(e) {
  const {
      composerDataHandle: t,
      message: n,
      services: i,
      sourceBubbleId: r
    } = e,
    s = t.data,
    o = r ? qOy(s, r, n) : void 0;
  i.analyticsService.trackEvent("debug_mode.proceed"), i.composerViewsService.triggerScrollToBottom(t), i.composerChatService.submitChatMaybeAbortCurrent(s.composerId, n, o ? {
    bubbleId: o
  } : void 0);
}
function rYp(e) {
  const {
    composerDataHandle: t,
    e: n,
    plainText: i,
    services: r
  } = e;
  if (n.repeat) return !1;
  const s = t.data,
    o = bSr(s),
    a = !!o,
    c = (s.generatingBubbleIds?.length ?? 0) > 0,
    l = kFy(n),
    u = i.trim() === "";
  if (!(a && !c && l && u)) return !1;
  const p = r.experimentService.getDynamicConfigParam("debug_mode_ui_instructions_config", "proceed_instructions", {
    disableExposureLog: !1
  }) ?? "Issue reproduced, please proceed";
  return iYp({
    composerDataHandle: t,
    message: p,
    services: r,
    sourceBubbleId: o?.bubbleId
  }), !0;
}
function wFy(e) {
  const t = xr(),
    n = t.workbenchEnvironmentService.isGlass === !0,
    i = Gfr(),
    r = He(() => {
      const E = e.lastAiMessage;
      return E ? t.composerDataService.getComposerBubble(e.composerDataHandle, E.bubbleId) : null;
    }),
    s = He(() => {
      const E = r();
      return E ? xra(E.text || "") : {
        found: !1,
        isOpen: !1,
        content: ""
      };
    }),
    o = He(() => !!t.composerDataService.getLastAiBubble(e.composerDataHandle)?.errorDetails),
    a = He(() => !(!s().found || o())),
    c = PY(() => [...(t.composerDataService.getComposerDataIfLoaded(e.composerDataHandle.data.composerId)?.generatingBubbleIds ?? [])], (E, x) => x.includes(E)),
    l = He(() => {
      const E = e.lastAiMessage;
      return E ? c(E.bubbleId) : !1;
    }),
    u = Noe("\u23CE"),
    h = He(() => (e.composerDataHandle.data.text?.trim() ?? "").length > 0),
    p = () => {
      tYp()?.composerId === e.composerDataHandle.data.composerId && nYp(null);
    };
  sn(() => {
    h() && p();
  });
  const g = He(() => ({
    proceed: t.experimentService.getDynamicConfigParam("debug_mode_ui_instructions_config", "proceed_instructions", {
      disableExposureLog: !1
    }) ?? "Issue reproduced, please proceed",
    markFixed: t.experimentService.getDynamicConfigParam("debug_mode_ui_instructions_config", "mark_fixed_instructions", {
      disableExposureLog: !1
    }) ?? "The issue has been fixed. Please clean up the instrumentation."
  }));
  sn(() => {
    if (n || !(a() && !s().isOpen && !l())) return;
    const x = A => {
      if (!i.hasFocusWithin()) return;
      rYp({
        e: A,
        composerDataHandle: e.composerDataHandle,
        plainText: e.composerDataHandle.data.text || "",
        services: t
      }) && (A.preventDefault(), A.stopPropagation());
    };
    t.window.addEventListener("keydown", x), Rn(() => {
      t.window.removeEventListener("keydown", x);
    });
  });
  const f = () => {
      const x = e.composerDataHandle.data?.text?.trim(),
        A = g().proceed,
        M = x || A;
      iYp({
        composerDataHandle: e.composerDataHandle,
        message: M,
        services: t,
        sourceBubbleId: e.lastAiMessage?.bubbleId
      });
    },
    v = async () => {
      t.analyticsService.trackEvent("debug_mode.mark_fixed");
      const E = e.composerDataHandle.data,
        x = E?.text?.trim(),
        A = g().markFixed,
        M = x ? A + " " + x : A;
      t.composerViewsService.triggerScrollToBottom(e.composerDataHandle), await t.composerChatService.submitChatMaybeAbortCurrent(E.composerId, M, {
        onDidSendRequest: () => {
          t.composerModesService.setComposerUnifiedMode(e.composerDataHandle, "agent");
        }
      });
    },
    b = E => {
      E === null ? p() : nYp({
        composerId: e.composerDataHandle.data.composerId,
        button: E
      });
    };
  sn(() => {
    (s().isOpen || l()) && p();
  }), Rn(() => {
    p();
  });
  const [y, w] = $t();
  return sn(() => {
    const E = y();
    if (!E) return;
    const x = new ResizeObserver(() => {
      t.composerViewsService.triggerScrollToBottom(e.composerDataHandle);
    });
    x.observe(E), Rn(() => x.disconnect());
  }), _e(Dt, {
    get when() {
      return a();
    },
    get children() {
      var E = _Fy(),
        x = E.firstChild,
        A = x.firstChild,
        M = A.firstChild,
        D = A.nextSibling;
      return ou(w, E), Fe(D, _e(UOy, {
        maxHeight: 240,
        enableMasking: !0,
        bottomFadeSize: 15,
        topFadeSize: 0,
        maskColor: "var(--composer-pane-background, var(--vscode-sideBar-background))",
        scrollingDirection: "vertical",
        nonReactiveElementOptions: {
          alwaysConsumeMouseWheel: !0
        },
        children: L => (() => {
          var O = bFy(),
            F = L;
          return typeof F == "function" ? ou(F, O) : L = O, Fe(O, _e(SFy, {
            get rawText() {
              return s().content;
            },
            get finished() {
              return !s().isOpen;
            }
          })), O;
        })()
      })), Fe(E, _e(Dt, {
        get when() {
          return Wr(() => !s().isOpen)() && !l();
        },
        get children() {
          var L = vFy(),
            O = L.firstChild,
            F = O.nextSibling;
          return O.addEventListener("mouseleave", () => {
            b(null);
          }), O.addEventListener("mouseenter", () => {
            b("markFixed");
          }), Fe(O, _e(Od, {
            variant: "outline",
            style: {
              "min-height": "20px",
              "justify-content": "center",
              "border-radius": "0.25rem"
            },
            onClick: v,
            children: "Mark as fixed"
          })), F.addEventListener("mouseleave", () => {
            b(null);
          }), F.addEventListener("mouseenter", () => {
            b("proceed");
          }), Fe(F, _e(Od, {
            variant: "secondary",
            style: {
              "min-height": "20px",
              "justify-content": "center",
              "border-radius": "0.25rem"
            },
            onClick: f,
            get children() {
              return ["Proceed", (() => {
                var H = fFy();
                return Fe(H, " " + u), H;
              })()];
            }
          })), Dn(H => {
            var B = h() ? 0 : 1,
              G = h() ? "none" : "auto";
            return B !== H.e && ((H.e = B) != null ? L.style.setProperty("opacity", B) : L.style.removeProperty("opacity")), G !== H.t && ((H.t = G) != null ? L.style.setProperty("pointer-events", G) : L.style.removeProperty("pointer-events")), H;
          }, {
            e: void 0,
            t: void 0
          }), L;
        }
      }), null), Dn(() => Ki(M, `${Ft.asClassName(Oe.inspect)} composer-debug-reproduction-toolbar-icon`)), E;
    }
  });
}
function CFy(e) {
  const t = xr(),
    n = He(() => {
      const s = e.composerDataHandle.data;
      if (s.unifiedMode !== "debug") return !1;
      const o = s.fullConversationHeadersOnly;
      return o[o.length - 1]?.type === kr.HUMAN || t.composerDataService.getLastAiBubble(e.composerDataHandle)?.errorDetails ? !1 : (t.composerDataService.getLastAiBubble(e.composerDataHandle, {
        skipSummarization: !0
      })?.text, s.status, yr(() => bSr(s) !== null));
    }),
    [i, r] = $t();
  return sn(() => {
    const s = i();
    if (!s) return;
    const o = new ResizeObserver(() => {
      t.composerViewsService.triggerScrollToBottom(e.composerDataHandle);
    });
    o.observe(s), Rn(() => o.disconnect());
  }), _e(Dt, {
    get when() {
      return n();
    },
    get children() {
      var s = yFy();
      return ou(r, s), Fe(s, _e(gFy, {
        get composerId() {
          return e.composerDataHandle.data.composerId;
        }
      })), s;
    }
  });
}
I(), Ve(), Ve(), Ve(), ti(), ho(), v0(), I(), a_(), RA();
function TFy(e) {
  switch (e) {
    case "up":
      return B2n.UP;
    case "down":
      return B2n.DOWN;
    default:
      return e;
  }
}
function EFy(e) {
  switch (e) {
    case "prominent":
      return Xji.PROMINENT;
    case "inline":
      return Xji.INLINE;
    default:
      return e;
  }
}
function sYp(e, t) {
  e.reportAgentFeedback(t.requestId, TFy(t.sentiment), t.canonicalModelName, J__(t.details), t.source, t.variant);
}
I(), mi();
import { jsx as oYp, jsxs as IFy } from "./react-runtime/react/esm-jsx-runtime-production.js";
function xFy({
  categories: e,
  categoryGroups: t,
  ...n
}) {
  return IFy(x5i.Root, {
    ...n,
    children: [oYp(x5i.Categories, {
      categories: e
    }), oYp(x5i.CategoryGroups, {
      groups: t
    })]
  });
}
var AFy = Et("<div>"),
  $ra = "ide",
  RFy = VI(xFy),
  MFy = 150;
function DFy(e) {
  const t = xr(),
    n = He(() => e.composerDataHandle().data.feedbackRequest),
    i = He(() => n()?.categories ?? []),
    r = He(() => n()?.categoryGroups ?? []),
    [s, o] = $t(!0);
  let a, c;
  const l = () => {
      a !== void 0 && (clearTimeout(a), a = void 0);
    },
    u = f => {
      l();
      const v = n();
      if (f !== void 0 && v?.requestId !== f) {
        o(!0);
        return;
      }
      t.composerDataService.updateComposerDataSetStore(e.composerDataHandle(), b => b("feedbackRequest", void 0)), o(!0);
    },
    h = () => {
      const f = n();
      !f || !s() || (l(), o(!1), a = setTimeout(() => {
        a = void 0, u(f.requestId);
      }, MFy));
    };
  sn(() => {
    const f = n();
    f !== void 0 && (l(), o(!0), c !== f.requestId && (c = f.requestId, t.analyticsService.trackEvent("agent.feedback_popup.shown", {
      requestId: f.requestId,
      clientSource: $ra,
      variant: "prominent"
    })));
  }), Rn(l), sn(() => {
    n() !== void 0 && e.composerDataHandle().data.text.length > 0 && h();
  });
  const p = f => {
      const v = n();
      if (!v) {
        h();
        return;
      }
      sYp(t.aiService, {
        requestId: v.requestId,
        sentiment: f.sentiment,
        canonicalModelName: v.canonicalModelName,
        source: $ra,
        variant: "prominent",
        details: f
      }), h();
    },
    g = f => {
      const v = n();
      v !== void 0 && f === "close_button" && t.analyticsService.trackEvent("agent.feedback_popup.dismissed", {
        requestId: v.requestId,
        source: f,
        clientSource: $ra
      }), h();
    };
  return _e(Dt, {
    get when() {
      return n();
    },
    get children() {
      var f = AFy();
      return f.style.setProperty("padding", "0px 9px"), f.style.setProperty("padding-bottom", "4px"), Fe(f, _e(RFy, {
        get title() {
          return n()?.title ?? "How did the agent do?";
        },
        get negativeTitle() {
          return n()?.negativeTitle ?? "What went wrong?";
        },
        get commentPlaceholder() {
          return n()?.commentPlaceholder;
        },
        get visible() {
          return s();
        },
        get requestId() {
          return n()?.requestId;
        },
        get categories() {
          return i();
        },
        get categoryGroups() {
          return r();
        },
        onAutoDismiss: h,
        onSubmit: p,
        onSkip: g
      })), f;
    }
  });
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), YD(), mi(), ti(), xy(), Nu(), qm(), uu(), jg(), Si(), xo(), qn(), Ar(), eo(), X$e(), voe(), I();
var Ijn = (e => (e[e.GENERATE = 0] = "GENERATE", e[e.EDIT = 1] = "EDIT", e[e.CHAT = 2] = "CHAT", e[e.GPT_FOUR_EDIT = 3] = "GPT_FOUR_EDIT", e[e.COMPOSER = 4] = "COMPOSER", e))(Ijn || {});
lL(), I();
var PFy = "Build, research, debug at a longer horizon";
$u(), LTe(), qp(), Eor(), Hnt(), srt(), Wnt(), $N(), I(), ti(), xo(), ii(), Bv(), Ls(), $u(), qp(), wo(), ho();
function LFy() {
  const e = xr(),
    t = e.cursorAuthenticationService,
    [n, i] = $t(t.getTeamId()),
    [r, s] = $t(void 0),
    [o, a] = $t(!1);
  let c = 0,
    l;
  const u = (h, p) => {
    const g = p?.trim();
    if (g) return new gjt({
      id: h ?? 0,
      name: g
    });
  };
  return sn(() => {
    const h = () => {
        const v = t.getTeamId();
        if (l?.abort(RCe("Team refresh superseded")), l = void 0, i(v), !t.isAuthenticated() || v === void 0) {
          s(void 0), a(!1);
          return;
        }
        s(w => w?.id === v ? w : void 0);
        const b = ++c,
          y = new AbortController();
        l = y, a(!0), t.getTeams({
          signal: y.signal
        }).then(async w => {
          if (y.signal.aborted || c !== b) return;
          const E = w.find(x => x.id === v);
          if (E !== void 0) {
            s(E);
            return;
          }
          try {
            const x = await t.getTeamName();
            if (y.signal.aborted || c !== b) return;
            s(u(v, x));
          } catch {
            if (y.signal.aborted || c !== b) return;
            s(void 0);
          }
        }).catch(async w => {
          if (!(y.signal.aborted || c !== b || $2(w))) try {
            const E = await t.getTeamName();
            if (y.signal.aborted || c !== b) return;
            s(u(v, E));
          } catch {
            if (y.signal.aborted || c !== b) return;
            s(void 0);
          }
        }).finally(() => {
          !y.signal.aborted && c === b && a(!1);
        });
      },
      p = () => {
        h();
      };
    h(), t.addLoginChangedListener(p), t.addSubscriptionChangedListener(p);
    const g = t.onDidChangeTeamIds(p),
      f = e.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => e.reactiveStorageService.applicationUserPersistentStorage.aiSettings.teamId],
        onChange: p
      });
    Rn(() => {
      t.removeLoginChangedListener(p), t.removeSubscriptionChangedListener(p), g.dispose(), f.dispose(), l?.abort(RCe("Team settings disposed"));
    });
  }), {
    teamId: n,
    team: r,
    isLoading: o
  };
}
function xjn() {
  const e = xr(),
    t = e.aiSettingsService,
    n = e.cursorAuthenticationService,
    [i, r] = $t(!1),
    [s, o] = $t(Ji.FREE),
    [a, c] = $t(void 0),
    [l, u] = $t(t.getUseOpenAIKey()),
    [h, p] = $t(""),
    [g, f] = $t(Vq.UNKNOWN),
    {
      team: v
    } = LFy(),
    b = He(() => {
      const x = v()?.name?.trim();
      return x && x.length > 0 ? x : void 0;
    }),
    [y, w] = $t(e.configurationService.getValue(kgt) ?? !1);
  sn(() => {
    const x = e.configurationService.onDidChangeConfiguration(A => {
      A.affectsConfiguration(kgt) && w(e.configurationService.getValue(kgt) ?? !1);
    });
    Rn(() => x.dispose());
  });
  const E = He(() => {
    const x = h();
    return y() && x ? c4c(x) : x;
  });
  return sn(() => {
    e.cursorAuthenticationService.getEmailAndSignUpType().then(({
      email: x,
      signUpType: A
    }) => {
      x && p(x), A && f(A);
    });
  }), sn(() => {
    const x = L => {
        r(L);
      },
      A = L => {
        o(L);
      },
      M = L => {
        c(L);
      },
      D = () => {
        e.cursorAuthenticationService.refreshAuthService(), e.cursorAuthenticationService.getEmailAndSignUpType().then(({
          email: L,
          signUpType: O
        }) => {
          L && p(L), O && f(O);
        });
      };
    n.addLoginChangedListener(x), n.addSubscriptionChangedListener(A), n.addSubscriptionStatusChangedListener(M), n.addLoginChangedListener(D), t.addOpenAIKeyListener(u), r(n.isAuthenticated()), o(n.membershipType()), c(n.subscriptionStatus()), Rn(() => {
      t.removeOpenAIKeyListener(u), n.removeLoginChangedListener(x), n.removeSubscriptionChangedListener(A), n.removeSubscriptionStatusChangedListener(M), n.removeLoginChangedListener(D);
    });
  }), {
    signedIn: i,
    membershipType: s,
    useOpenAIKey: l,
    email: h,
    displayEmail: E,
    signUpType: g,
    subscriptionStatus: a,
    teamName: b
  };
}
v0(), ho(), I(), hm(), Sc(), qE(), t9(), tr(), qp(), rl(), p$e(), prr(), I(), Qt();
function ySr(e) {
  return e.scheme === "vscode-remote" ? e.path : e.fsPath;
}
function NFy(e) {
  if (!(typeof e != "object" || e === null) && !(!("commitRootFsPath" in e) || typeof e.commitRootFsPath != "string" || e.commitRootFsPath.length === 0 || !("workspaceId" in e) || typeof e.workspaceId != "string" || e.workspaceId.length === 0)) return {
    commitRootFsPath: e.commitRootFsPath,
    workspaceId: e.workspaceId
  };
}
function Hra({
  target: e,
  currentWorkspaceId: t,
  folders: n,
  extUri: i
}) {
  if (e === void 0) return {
    kind: "unresolved",
    reason: "missing_bound_args"
  };
  if (e.workspaceId !== t) return {
    kind: "unresolved",
    reason: "workspace_changed"
  };
  const r = Ae.file(e.commitRootFsPath),
    s = n.map(o => ({
      folder: o,
      uri: r.with({
        scheme: o.uri.scheme,
        authority: o.uri.authority
      })
    }));
  for (const {
    folder: o,
    uri: a
  } of s) if (i.isEqual(a, o.uri) || ken(e.commitRootFsPath) === ken(o.uri.fsPath) || ken(e.commitRootFsPath) === ken(o.uri.path)) return {
    kind: "resolved",
    rootUri: o.uri
  };
  for (const {
    folder: o,
    uri: a
  } of s) if (i.isEqualOrParent(a, o.uri) || aYp(e.commitRootFsPath, o.uri.fsPath) || aYp(e.commitRootFsPath, o.uri.path)) return {
    kind: "unresolved",
    reason: "nested_repo"
  };
  return {
    kind: "unresolved",
    reason: "path_mismatch"
  };
}
function aYp(e, t) {
  const n = ken(e),
    i = ken(t);
  return n.startsWith(`${i}/`);
}
function ken(e) {
  let t = e.replace(/\\/g, "/").replace(/\/+$/, "");
  return /^\/[a-zA-Z]:\//.test(t) && (t = t.slice(1)), /^[a-zA-Z]:\//.test(t) && (t = t.toLowerCase()), t || "/";
}
Qt(), fm(), Su(), lT(), ENe(), KGt(), RA(), I();
var iat = "bugbot";
I(), Ct(), nt(), Mn(), Xn(), di(), dB(), I();
function vj(e, t, n) {
  const i = n ? ` ${JSON.stringify(n)}` : "";
  e.debug(`[AgentReviewLifecycle] ${t}${i}`);
}
var ESe = vn("bugbotResultsService"),
  Wra = class {
    constructor(e, t, n) {
      this.workspaceContextService = t, this.logService = n, this.snapshot = void 0, this.abortController = void 0, this.cancelRequested = !1, this.runCounter = 0, this.dismissedBugIdsByRun = new Map(), this._onDidChange = new be(), this.onDidChange = this._onDidChange.event;
    }
    getSnapshot() {
      return this.snapshot;
    }
    beginRun(e) {
      const t = `run-${Date.now()}-${++this.runCounter}`;
      vj(this.logService, "beginRun", {
        runId: t,
        previousRunId: this.snapshot?.runId,
        previousBugCount: this.snapshot?.bugs.length ?? 0,
        previousState: this.snapshot?.state,
        sourceKind: e?.sourceKind,
        composerId: e?.composerId
      });
      const n = new AbortController();
      return this.abortController = n, this.cancelRequested && n.abort(), this.dismissedBugIdsByRun.set(t, new Set()), this.snapshot = {
        runId: t,
        state: this.cancelRequested ? "cancelRequested" : "starting",
        isRunning: !0,
        statusLog: [],
        bugs: [],
        everHadBugs: !1,
        instructionText: e?.instructionText ?? this.snapshot?.instructionText,
        progress: 0,
        sourceKind: e?.sourceKind ?? this.snapshot?.sourceKind,
        composerId: e?.composerId,
        baseRef: e?.baseRef
      }, this._onDidChange.fire(this.snapshot), {
        runId: t,
        controller: n,
        signal: n.signal
      };
    }
    appendStatus(e, t) {
      this.snapshot && (t && this.snapshot.runId !== t || (this.snapshot = {
        ...this.snapshot,
        statusLog: [...this.snapshot.statusLog, e]
      }, this._onDidChange.fire(this.snapshot)));
    }
    setBugs(e, t) {
      if (!this.snapshot || t && this.snapshot.runId !== t) return;
      const n = this.snapshot.runId,
        i = n ? this.dismissedBugIdsByRun.get(n) : void 0,
        r = i && i.size > 0 ? e.filter(u => !u.id || !i.has(u.id)) : e,
        s = r.map(u => {
          const h = Array.isArray(u.locations) ? u.locations.map(p => ({
            ...p,
            file: Rbe(this.workspaceContextService, typeof p.file == "string" ? p.file : void 0)
          })) : u.locations;
          return {
            ...u,
            locations: h
          };
        }),
        o = [],
        a = new Map();
      for (const u of s) {
        const h = u.locations && u.locations.length > 0 ? u.locations[0] : void 0,
          p = typeof h?.file == "string" ? h.file : "__no_file__";
        a.has(p) || (o.push(p), a.set(p, [])), a.get(p).push(u);
      }
      for (const u of a.values()) u.sort((h, p) => {
        const g = h.locations && h.locations.length > 0 ? h.locations[0] : void 0,
          f = p.locations && p.locations.length > 0 ? p.locations[0] : void 0,
          v = typeof g?.startLine == "number" ? g.startLine : Number.MAX_SAFE_INTEGER,
          b = typeof f?.startLine == "number" ? f.startLine : Number.MAX_SAFE_INTEGER;
        return v - b;
      });
      const c = [];
      for (const u of o) c.push(...a.get(u));
      const l = this.snapshot.everHadBugs === !0 || r.length > 0;
      this.snapshot = {
        ...this.snapshot,
        bugs: c,
        everHadBugs: l
      }, this._onDidChange.fire(this.snapshot);
    }
    dismissBug(e) {
      if (!this.snapshot) return;
      const t = this.snapshot.runId;
      if (t) {
        const n = this.dismissedBugIdsByRun.get(t) ?? new Set();
        n.add(e), this.dismissedBugIdsByRun.set(t, n);
      }
      this.snapshot = {
        ...this.snapshot,
        bugs: this.snapshot.bugs.filter(n => n.id !== e)
      }, this._onDidChange.fire(this.snapshot);
    }
    markStreaming(e) {
      this.snapshot && (e && this.snapshot.runId !== e || this.snapshot.state === "starting" && (this.snapshot = {
        ...this.snapshot,
        state: "streaming",
        isRunning: !0
      }, this._onDidChange.fire(this.snapshot)));
    }
    updateProgress(e, t) {
      this.snapshot && (t && this.snapshot.runId !== t || (this.snapshot = {
        ...this.snapshot,
        progress: Math.min(100, Math.max(0, e))
      }, this._onDidChange.fire(this.snapshot)));
    }
    complete(e) {
      if (!this.snapshot || e && this.snapshot.runId !== e) return;
      vj(this.logService, "complete", {
        runId: this.snapshot.runId,
        requestedRunId: e,
        bugCount: this.snapshot.bugs.length,
        previousState: this.snapshot.state
      });
      const t = this.snapshot.state,
        n = t === "cancelRequested" || this.cancelRequested,
        r = t === "error" ? "error" : n ? "cancelRequested" : "completed",
        s = this.snapshot.progress ?? 0,
        o = r === "completed" ? 100 : s;
      this.snapshot = {
        ...this.snapshot,
        isRunning: !1,
        state: r,
        progress: o
      }, this._onDidChange.fire(this.snapshot), this.abortController = void 0, this.cancelRequested = !1;
    }
    clear(e) {
      if (e && this.snapshot?.runId !== e) {
        vj(this.logService, "clear.skipped", {
          requestedRunId: e,
          snapshotRunId: this.snapshot?.runId,
          bugCount: this.snapshot?.bugs.length ?? 0
        });
        return;
      }
      vj(this.logService, "clear", {
        requestedRunId: e,
        snapshotRunId: this.snapshot?.runId,
        bugCount: this.snapshot?.bugs.length ?? 0,
        state: this.snapshot?.state
      }), this.snapshot = void 0, this._onDidChange.fire(this.snapshot), this.abortController = void 0, this.cancelRequested = !1, this.dismissedBugIdsByRun.clear();
    }
    cancel() {
      vj(this.logService, "cancel", {
        runId: this.snapshot?.runId,
        bugCount: this.snapshot?.bugs.length ?? 0,
        state: this.snapshot?.state,
        isRunning: this.snapshot?.isRunning === !0
      }), this.cancelRequested = !0, this.snapshot && this.snapshot.isRunning && this.snapshot.state !== "cancelRequested" && (this.snapshot = {
        ...this.snapshot,
        state: "cancelRequested",
        isRunning: !0
      }, this._onDidChange.fire(this.snapshot)), this.abortController?.abort();
    }
    error(e) {
      this.snapshot && (e && this.snapshot.runId !== e || (vj(this.logService, "error", {
        runId: this.snapshot.runId,
        requestedRunId: e,
        bugCount: this.snapshot.bugs.length,
        previousState: this.snapshot.state
      }), this.snapshot = {
        ...this.snapshot,
        isRunning: !1,
        state: "error"
      }, this._onDidChange.fire(this.snapshot)));
    }
  };
Wra = re([C(0, wt), C(1, ei), C(2, Gn)], Wra), un(ESe, Wra, 1), Ks(), Ct(), sd(), eh(), Cw(), dB(), uZ(), Ov(), Np(), bye(), _Z(), iH(), lo(), wi(), xo(), V2(), I(), tr(), GS(), Ct(), we(), ii(), zo(), br(), lc();