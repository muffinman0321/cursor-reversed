I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Rb(), Si(), Ar(), Tg(), Cae();
var yQp = Et("<div>"),
  SQp = Et("<span>"),
  A7y = ["outdated", "rejected", "cancelled", "aborted", "completed", "accepted"];
function R7y(e) {
  const t = {
      small: {
        width: "6px",
        height: "6px",
        fontSize: "12px",
        dotSize: "4px"
      },
      medium: {
        width: "10px",
        height: "10px",
        fontSize: "13px",
        dotSize: "6px"
      },
      large: {
        width: "14px",
        height: "14px",
        fontSize: "16px",
        dotSize: "10px"
      }
    },
    n = He(() => t[e.size || "small"]),
    {
      showHover: i,
      hideHover: r
    } = eQ({
      delay: 300,
      position: Al.RIGHT,
      additionalClasses: ["chat-hover-tooltip"]
    }),
    s = He(() => e.iconColor ? e.iconColor : e.status === "none" || e.status === "outdated" ? "var(--vscode-testing-iconUnset)" : e.status === "generating" || e.status === "applying" || e.status === "apply_pending" ? "var(--vscode-testing-iconQueued)" : e.status === "completed" ? "var(--vscode-testing-iconPassed)" : "var(--vscode-testing-iconFailed)"),
    o = He(() => A7y.includes(e.status));
  return (() => {
    var a = yQp();
    return a.addEventListener("mouseleave", () => o() && r()), a.addEventListener("mouseenter", c => o() && i(c, `${dBu[e.status]}${e.additionalHoverMessage ? ` (${e.additionalHoverMessage})` : ""}`)), Fe(a, _e(Dt, {
      get when() {
        return e.status !== "accepted" && e.status !== "rejected" && e.status !== "cancelled" && e.status !== "aborted";
      },
      get fallback() {
        return _e(Dt, {
          get when() {
            return e.status === "accepted";
          },
          get fallback() {
            return (() => {
              var c = SQp();
              return Dn(l => {
                var u = n().fontSize,
                  h = e.iconColor || "var(--vscode-testing-iconFailed)",
                  p = Ft.asClassName(Oe.x);
                return u !== l.e && ((l.e = u) != null ? c.style.setProperty("font-size", u) : c.style.removeProperty("font-size")), h !== l.t && ((l.t = h) != null ? c.style.setProperty("color", h) : c.style.removeProperty("color")), p !== l.a && Ki(c, l.a = p), l;
              }, {
                e: void 0,
                t: void 0,
                a: void 0
              }), c;
            })();
          },
          get children() {
            var c = SQp();
            return Dn(l => {
              var u = n().fontSize,
                h = e.iconColor || "var(--vscode-testing-iconPassed)",
                p = Ft.asClassName(Oe.check);
              return u !== l.e && ((l.e = u) != null ? c.style.setProperty("font-size", u) : c.style.removeProperty("font-size")), h !== l.t && ((l.t = h) != null ? c.style.setProperty("color", h) : c.style.removeProperty("color")), p !== l.a && Ki(c, l.a = p), l;
            }, {
              e: void 0,
              t: void 0,
              a: void 0
            }), c;
          }
        });
      },
      get children() {
        var c = yQp();
        return c.style.setProperty("flex-shrink", "0"), c.style.setProperty("border-radius", "50%"), Dn(l => {
          var u = n().dotSize,
            h = n().dotSize,
            p = s();
          return u !== l.e && ((l.e = u) != null ? c.style.setProperty("width", u) : c.style.removeProperty("width")), h !== l.t && ((l.t = h) != null ? c.style.setProperty("height", h) : c.style.removeProperty("height")), p !== l.a && ((l.a = p) != null ? c.style.setProperty("background", p) : c.style.removeProperty("background")), l;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        }), c;
      }
    })), Dn(c => {
      var l = e.pulse ? "composer-status-ripple" : void 0,
        u = {
          opacity: 1,
          display: "inline-flex",
          "align-items": "center",
          "justify-content": "center",
          width: n().width,
          height: n().height,
          position: "relative",
          "--ripple-color": s(),
          ...e.style
        };
      return l !== c.e && Ki(a, c.e = l), c.t = Oa(a, u, c.t), c;
    }, {
      e: void 0,
      t: void 0
    }), a;
  })();
}
h9(), I();
function kQp(e, t) {
  return e === t || e?.bubbleId === t?.bubbleId && e?.bubbleTool === t?.bubbleTool;
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Nu(), Jt(), zo(), xo(), qm(), uu(), Si(), qn(), Ui(), Ar(), Qt(), Kw(), Yy(), f2e(), L7n(), QXe(), em(), v0(), ho(), Jw(), bL(), Cae(), vEt(), Sae(), I(), S2(), dir();
function M7y(e) {
  return `Canvas: ${Mvt(e.path)}`;
}
async function D7y(e, t, n, i) {
  const r = i?.structuredLogService;
  r && cye(r, "Canvas user open requested", {
    source: "composer_mention_card"
  });
  let s;
  try {
    s = await t.openCanvasPath(e.path, i?.openOptions);
  } catch (o) {
    const a = o instanceof Error ? o.message : String(o);
    r && FA(r, "Canvas user open exception", {
      source: "composer_mention_card",
      error: a
    }), n.error(`Failed to open canvas: ${a}`);
    return;
  }
  s || (r && FA(r, "Canvas user open returned false", {
    source: "composer_mention_card"
  }), n.warn("Canvas could not be opened. The canvas server may still be starting \u2014 try again."));
}
YD(), Il(), I(), nt();
var toa = Zu("glassLayoutService");
gst(), $N(), iT(), KEt(), _Ee(), V2(), rg(), If(), Tg(), I(), ti(), xae(), ho();
function wQp(e, t) {
  const n = xr(),
    [i] = tIe(n.diffChangeSourceRegistry.descriptorsObservable);
  return He(() => {
    const s = e();
    i();
    const o = n.composerCodeBlockService.getAllPendingDiffDescriptors(s);
    if (!t?.includeSubComposers) return o;
    const a = n.composerDataService.getLoadedSubComposerHandles(s).flatMap(c => n.composerCodeBlockService.getAllPendingDiffDescriptors(c));
    return [...o, ...a];
  });
}
I(), ti();
function P7y(e) {
  const {
    shouldShowAcceptAll: t,
    shouldShowRejectAll: n,
    shouldShowCompletedFiles: i,
    shouldShowCancel: r
  } = OSr(e);
  return He(() => r() || t() || n() || i());
}
CC(), I();
function noa(e, t) {
  return `${e} ${t}${e === 1 ? "" : "s"}`;
}
function L7y(e) {
  const t = e?.selectedImages?.length ?? 0,
    n = e?.selectedVideos?.length ?? 0;
  return t > 0 && n > 0 ? noa(t + n, "Attachment") : t > 0 ? noa(t, "Image") : n > 0 ? noa(n, "Video") : "";
}
function N7y(e) {
  return e.richText && e.richTextHasText ? e.richText : e.strippedQueryHasText ? e.strippedQuery : L7y(e.contextOverride);
}
I(), qn();
function ioa(e) {
  return (Di ? e.metaKey : e.ctrlKey) && !e.altKey;
}
function roa(e) {
  const t = e.canSteer && e.steerEnabled,
    n = e.canSteer && (e.oppositeRequested ? !t : t);
  return {
    effectiveMode: n ? "steer" : "interrupt",
    oppositeMode: e.canSteer ? t ? "interrupt" : "steer" : void 0,
    label: n ? "Steer" : "Send Now",
    tooltip: n ? "Sends without interrupting the agent" : e.canSteer ? "Sends now, interrupting the agent" : "Send now",
    oppositeLabel: e.canSteer ? t ? "Interrupt" : "Steer" : void 0,
    oppositeDescription: e.canSteer ? t ? "Stop Agent and send message" : "Send without interrupting the agent" : void 0
  };
}
SF(), I(), YD();
function O7y(e, t, n) {
  return e?.composerId === t ? e.goal : n;
}
function CQp(e, t, n) {
  return n && e?.composerId === t ? void 0 : e;
}
function F7y(e) {
  return e ? {
    action: "resume",
    icon: "play-circle",
    label: "Resume goal"
  } : {
    action: "pause",
    icon: "pause-circle",
    label: "Pause goal"
  };
}
function B7y(e, t) {
  return t ?? e;
}
function U7y(e) {
  if (e === void 0) return;
  const t = Sah(e);
  if (!(!yah(e) && !t)) return {
    id: e.goalId,
    objective: e.objective,
    workedMs: e.activeDurationMs === void 0 ? void 0 : kah(e),
    accrualAnchorMs: t || e.lastAccruedAtMs === void 0 ? void 0 : Number(e.lastAccruedAtMs),
    isPaused: t
  };
}
function $7y(e, t) {
  return {
    ...e,
    workedMs: e.workedMs === void 0 ? void 0 : F_o(e.workedMs, e.accrualAnchorMs, t),
    accrualAnchorMs: void 0,
    isPaused: !0
  };
}
function H7y(e, t) {
  return {
    ...e,
    accrualAnchorMs: t,
    isPaused: !1
  };
}
wF(), I();
function W7y(e) {
  const t = e.totalCount === 1 ? "" : "s";
  return e.totalCount > 0 && e.shellCount === e.totalCount ? `${e.totalCount} background terminal${t}` : e.totalCount > 0 && e.shellCount === 0 ? `${e.totalCount} background subagent${t}` : `${e.totalCount} background task${t}`;
}
function TQp(e) {
  const t = Math.max(0, Math.floor((e.nowMs - e.startTimeMs) / 1e3)),
    n = Math.floor(t / 3600),
    i = Math.floor(t % 3600 / 60),
    r = t % 60;
  return n > 0 ? `${n}h ${i}m ${r}s` : i > 0 ? `${i}m ${r}s` : `${r}s`;
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), YD(), Hf(), ti(), Si(), eo(), tr(), lL(), iT(), ho(), bL(), b_();
var G7y = Et("<span class=composer-toolbar-goal-elapsed>"),
  j7y = Et("<div class=composer-toolbar-goal-trailing><div class=composer-toolbar-goal-actions><div data-goal-action=edit></div><div></div><div data-goal-action=clear>"),
  V7y = Et("<div class=composer-toolbar-goal-item-container><div class=composer-toolbar-goal-row data-goal-row=true><span class=composer-toolbar-goal-icon data-goal-icon=target></span><span class=composer-toolbar-goal-state></span><span class=composer-toolbar-goal-objective>"),
  soa = To(void 0);
function q7y(e) {
  const t = xr(),
    n = Ug();
  n.set(soa, void 0);
  const i = $a(n, soa),
    r = v => n.set(soa, v),
    [s, o] = $t(Date.now()),
    a = new Set(),
    c = He(() => O7y(i(), e.composerId, e.goal())),
    l = He(() => {
      const v = c(),
        b = gSr(e.composerDataHandle().data);
      return v !== void 0 && b?.targetId === v.id;
    });
  sn(() => {
    const v = i(),
      b = v?.composerId === e.composerId ? v.goal : void 0,
      y = e.goal();
    b !== void 0 && (y === void 0 || y.isPaused === b.isPaused) && r(void 0);
  }), sn(() => {
    if (c()?.accrualAnchorMs === void 0) return;
    o(Date.now());
    const v = window.setInterval(() => o(Date.now()), 1e3);
    Rn(() => window.clearInterval(v));
  });
  const u = He(() => F7y(c()?.isPaused ?? !1)),
    h = He(() => {
      const v = c();
      if (v?.workedMs !== void 0) return TQp({
        nowMs: F_o(v.workedMs, v.accrualAnchorMs, s()),
        startTimeMs: 0
      });
    }),
    p = (v, b, y) => {
      const w = e.composerId;
      a.has(w) || (a.add(w), r(E => {
        const x = E?.composerId === w ? E.goal : void 0,
          A = B7y(x, y);
        return A === void 0 ? void 0 : {
          composerId: w,
          goal: A
        };
      }), v().then(() => {
        y !== void 0 && r(E => CQp(E, w, !0));
      }).catch(E => {
        y !== void 0 && r(x => CQp(x, w, !0)), t.structuredLogService.error("composer", "Goal mutation failed", E instanceof Error ? E : new Error(String(E))), e.composerId === w && t.notificationService.notify({
          severity: _i.Error,
          message: b
        });
      }).finally(() => {
        a.delete(w);
      }));
    },
    g = () => {
      const v = c();
      if (v === void 0 || !e.canMutate()) return;
      const b = e.composerDataHandle(),
        y = mSr(b.data);
      if (y?.kind === "goal" && y.targetId === v.id) {
        t.composerViewsService.focus(e.composerId, !0);
        return;
      }
      y && Cra(y, {
        goal: x => {
          t.composerDataService.updateComposerData(b, DKp(x));
        },
        queueItem: () => {
          t.composerDataService.updateComposerData(b, {
            text: "",
            richText: "",
            editingQueueItemId: void 0,
            ...Cjn()
          }), t.composerContextService.resetContext(b);
        }
      });
      const w = b.data,
        E = wOy({
          targetId: v.id,
          editId: zn(),
          objective: v.objective,
          emptyContext: zS(),
          restoreSnapshot: {
            text: w.text ?? "",
            richText: w.richText ?? w.text ?? "",
            context: PI(w.context ?? zS())
          }
        });
      t.composerDataService.updateComposerData(b, COy(E)), t.composerEventService.fireShouldForceText({
        composerId: e.composerId
      }), t.composerViewsService.focus(e.composerId, !0);
    },
    f = () => {
      const v = c();
      v !== void 0 && (v.isPaused ? p(() => t.composerAgentService.resumeGoal(e.composerId), "Failed to resume the goal.", H7y(v, Date.now())) : p(() => t.composerAgentService.pauseGoal(e.composerId), "Failed to pause the goal.", $7y(v, Date.now())));
    };
  return _e(Dt, {
    get when() {
      return c();
    },
    children: v => (() => {
      var b = V7y(),
        y = b.firstChild,
        w = y.firstChild,
        E = w.nextSibling,
        x = E.nextSibling;
      return Fe(w, _e(U9o, {
        "aria-hidden": !0,
        color: "tertiary",
        name: "target",
        size: 12
      })), Fe(E, () => v().isPaused ? "Goal paused" : "Goal active"), Fe(x, () => v().objective), Fe(y, _e(Dt, {
        get when() {
          return !l();
        },
        get children() {
          var A = j7y(),
            M = A.firstChild,
            D = M.firstChild,
            L = D.nextSibling,
            O = L.nextSibling;
          return Fe(A, _e(Dt, {
            get when() {
              return h() !== void 0;
            },
            get children() {
              var F = G7y();
              return Fe(F, h), F;
            }
          }), M), Fe(D, _e(bv, {
            get codicon() {
              return Oe.edit;
            },
            get disabled() {
              return !e.canMutate();
            },
            onClick: g,
            hintText: "Edit goal",
            class: "composer-toolbar-goal-action-button [&>span]:!text-[14px] text-white ![color:var(--vscode-editor-foreground,white)]",
            style: {
              color: "white",
              filter: "brightness(1.15)"
            }
          })), Fe(L, _e(bv, {
            get cursorIcon() {
              return u().icon;
            },
            cursorIconSize: 14,
            get disabled() {
              return !e.canMutate();
            },
            onClick: f,
            get hintText() {
              return u().label;
            },
            class: "composer-toolbar-goal-action-button [&>span]:!text-[14px] text-white ![color:var(--vscode-editor-foreground,white)]",
            style: {
              color: "white",
              filter: "brightness(1.15)"
            }
          })), Fe(O, _e(bv, {
            get codicon() {
              return Oe.trashcan;
            },
            get disabled() {
              return !e.canMutate();
            },
            onClick: () => p(() => t.composerAgentService.clearGoal(e.composerId), "Failed to clear the goal."),
            hintText: "Clear goal",
            class: "composer-toolbar-goal-action-button [&>span]:!text-[14px] text-white ![color:var(--vscode-editor-foreground,white)]",
            style: {
              color: "white",
              filter: "brightness(1.15)"
            }
          })), Dn(() => Bs(L, "data-goal-action", u().action)), A;
        }
      }), null), Dn(A => {
        var M = `${v().isPaused ? "Goal paused" : "Goal active"}: ${v().objective}`,
          D = v().objective;
        return M !== A.e && Bs(y, "aria-label", A.e = M), D !== A.t && Bs(x, "title", A.t = D), A;
      }, {
        e: void 0,
        t: void 0
      }), b;
    })()
  });
}
I(), Ve(), ti(), ho(), xy(), SF(), Nrt();
var EQp = (e, t) => {
  try {
    const {
        editorState: n,
        ...i
      } = fQp(),
      s = O9u({
        ...i,
        namespace: "temp-text-extraction",
        onError: a => t?.error(a)
      }).parseEditorState(e);
    let o = "";
    return s.read(() => {
      o = Qp().getTextContent();
    }), o;
  } catch (n) {
    return t?.error("[composer-lexical-renderer] Failed to extract plain text from Lexical state:", n), vTe(e) ?? e;
  }
};
function z7y(e) {
  const t = xr(),
    n = {
      ...fQp(),
      namespace: "composer-lexical-display",
      onError: r => {
        t.composerLogService.error(r);
      },
      editable: !1
    },
    i = () => _e(GKo, {
      class: "aislash-editor-input-readonly",
      style: {
        resize: "none",
        "grid-area": "1 / 1 / 1 / 1",
        overflow: "hidden",
        "line-height": "var(--composer-human-message-line-height, 1.5)",
        "font-family": "inherit",
        color: "var(--vscode-input-foreground)",
        "background-color": "transparent",
        display: "block",
        outline: "none",
        "scrollbar-width": "none",
        "box-sizing": "border-box",
        border: "none",
        "word-wrap": "break-word",
        "word-break": "break-word",
        padding: "0px"
      },
      turnOffCmdZ: !0,
      spellCheck: !1,
      autoCapitalize: "off",
      readOnly: !0
    });
  return _e(WKo, {
    initialConfig: n,
    get children() {
      return [_e(c2p, {
        get contentEditable() {
          return i();
        },
        placeholder: [],
        errorBoundary: jKo
      }), _e(K7y, {
        get fileIconVariant() {
          return e.fileIconVariant;
        },
        get text() {
          return e.text;
        }
      })];
    }
  });
}
var IQp = () => {
    const e = Qp(),
      t = e.getChildren();
    let n = 0;
    for (; n < t.length;) {
      const s = t[n];
      if (s instanceof S8e && s.getTextContent() === "") s.remove(), n++;else break;
    }
    const i = e.getChildren();
    let r = i.length - 1;
    for (; r >= 0;) {
      const s = i[r];
      if (s instanceof S8e && s.getTextContent() === "") s.remove(), r--;else break;
    }
  },
  xQp = e => {
    for (const t of Qp().getAllTextNodes()) Prt(t) && t.setPresentationFileIconVariant(e);
  },
  K7y = e => {
    const t = xr(),
      [n] = Fb(),
      i = ({
        text: s,
        fileIconVariant: o
      }) => {
        n.update(() => {
          const a = Qp();
          if (!a.getChildren().every(g => g instanceof S8e ? g.getTextContent() === "" : !1)) return;
          if (s.startsWith("{")) try {
            n.setEditorState(n.parseEditorState(s)), xQp(o), IQp();
            return;
          } catch (g) {
            t.composerLogService.error(g);
          }
          const u = vTe(s) ?? s,
            h = Lx(),
            p = q_(u);
          h.append(p);
          for (const g of a.getChildren()) g.remove();
          a.append(h), a.selectEnd();
        });
      },
      r = ({
        text: s,
        fileIconVariant: o
      }) => {
        if (!(s === void 0 || s === "")) {
          if (s.startsWith("{")) try {
            n.setEditorState(n.parseEditorState(s)), n.update(() => {
              xQp(o), IQp();
            });
            return;
          } catch (a) {
            t.composerLogService.error(a);
          }
          i({
            text: vTe(s) ?? s,
            fileIconVariant: o
          });
        }
      };
    return sn(() => {
      r({
        text: e.text,
        fileIconVariant: e.fileIconVariant
      });
    }), [];
  };
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), Ar();
var ooa = Et("<div>"),
  Y7y = Et("<div><div>"),
  X7y = Et('<div class="text-[7px] font-mono">');
function AQp(e) {
  const t = (() => {
      var i = ooa();
      return Dn(r => {
        var s = `!text-[16px] ${Ft.asClassName(Oe.checkCircled)}`,
          o = {
            margin: "0 2px",
            ...e.iconStyle
          };
        return s !== r.e && Ki(i, r.e = s), r.t = Oa(i, o, r.t), r;
      }, {
        e: void 0,
        t: void 0
      }), i;
    })(),
    n = (() => {
      var i = ooa();
      return Dn(r => {
        var s = `!text-[10px] ${Ft.asClassName(Oe.xTwo)}`,
          o = e.iconStyle;
        return s !== r.e && Ki(i, r.e = s), r.t = Oa(i, o, r.t), r;
      }, {
        e: void 0,
        t: void 0
      }), i;
    })();
  return (() => {
    var i = ooa();
    return Fe(i, _e(XT, {
      get children() {
        return [_e(Gd, {
          get when() {
            return e.isEmpty;
          },
          children: null
        }), _e(Gd, {
          get when() {
            return e.isLoading;
          },
          get children() {
            var r = Y7y(),
              s = r.firstChild;
            return Dn(o => {
              var a = `flex items-center justify-center mb-[-1px] mr-[-1px] ${e.noSpin ? "" : "spin-animation"}`,
                c = e.spinSlow ? "8s" : void 0,
                l = `${Ft.asClassName(Oe.circleShine)} !text-[16px]`;
              return a !== o.e && Ki(r, o.e = a), c !== o.t && ((o.t = c) != null ? r.style.setProperty("animation-duration", c) : r.style.removeProperty("animation-duration")), l !== o.a && Ki(s, o.a = l), o;
            }, {
              e: void 0,
              t: void 0,
              a: void 0
            }), r;
          }
        }), _e(Gd, {
          get when() {
            return e.isDone;
          },
          children: t
        }), _e(Gd, {
          get when() {
            return e.isCancelled;
          },
          children: n
        }), _e(Gd, {
          get when() {
            return e.number !== void 0;
          },
          get children() {
            var r = X7y();
            return Fe(r, () => e.number), r;
          }
        }), _e(Gd, {
          get when() {
            return !e.isLoading;
          },
          children: t
        })];
      }
    })), Dn(r => {
      var s = "text-[var(--vscode-foreground)] rounded-full w-2.5 h-2.5 flex items-center justify-center shrink-0 transition-opacity duration-100 " + (e.class ?? ""),
        o = {
          border: e.isLoading || e.isDone ? "none" : "1px solid var(--vscode-foreground)",
          ...e.style,
          "margin-bottom": e.isLoading || e.isDone ? "0px" : "2px",
          opacity: e.isLoading ? 1 : e.style?.opacity ?? .4
        };
      return s !== r.e && Ki(i, r.e = s), r.t = Oa(i, o, r.t), r;
    }, {
      e: void 0,
      t: void 0
    }), i;
  })();
}
h9(), I(), Ve(), mi(), v0();
function RQp(e) {
  return _e(aj, {
    reactComponent: BTv,
    get reactProps() {
      return {
        action: e.action,
        error: e.error,
        isLoading: e.isLoading,
        location: e.location,
        onCancel: e.onCancel,
        onConfirm: e.onConfirm,
        onDetailsClick: e.onDetailsClick,
        onScopeChange: e.onScopeChange,
        plugin: NOy(e.selectedPlugin),
        scopeOptionRefsRef: e.scopeOptionRefsRef,
        scopeOptions: e.scopeOptions,
        selectedScope: e.selectedScope,
        userEmail: e.userEmail,
        workspaceName: e.workspaceName
      };
    },
    get portalRoot() {
      return e.portalRoot;
    }
  });
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), mi(), ti(), qm(), uu(), Si(), Ar(), tc(), Yy(), Eor(), v0(), ho(), Jw(), bL();
var Z7y = Et("<span class=composer-questionnaire-toolbar-answered-hint> of <!> answered"),
  Q7y = Et("<div class=composer-questionnaire-toolbar-stepper><span class=composer-questionnaire-toolbar-stepper-label> of "),
  J7y = Et("<span>Continue"),
  e$y = Et("<div class=composer-questionnaire-toolbar-actions>"),
  t$y = Et("<div class=composer-questionnaire-toolbar tabindex=-1><div class=composer-questionnaire-toolbar-header><span></span><span class=composer-questionnaire-toolbar-title>Questions</span></div><div class=composer-questionnaire-toolbar-collapsible><div class=composer-questionnaire-toolbar-collapsible-inner><div class=composer-questionnaire-toolbar-scroll-container>"),
  n$y = Et("<div class=composer-questionnaire-toolbar-questions>"),
  i$y = Et("<div class=composer-questionnaire-toolbar-question><div class=composer-questionnaire-toolbar-question-label><div class=composer-questionnaire-toolbar-question-number>.</div></div><div class=composer-questionnaire-toolbar-options>"),
  r$y = Et("<div class=composer-questionnaire-toolbar-option role=button><button class=composer-questionnaire-toolbar-option-letter type=button></button><span class=composer-questionnaire-toolbar-option-label>"),
  s$y = Et('<div class="composer-questionnaire-toolbar-option composer-questionnaire-toolbar-option-freeform"role=button><button class=composer-questionnaire-toolbar-option-letter type=button></button><textarea class=composer-questionnaire-toolbar-freeform-input placeholder=Other... rows=1>'),
  o$y = VI(nB);