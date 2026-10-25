var _Bg,
  zLi,
  f4l,
  bBg,
  Mws,
  yBg,
  SBg,
  kBg,
  wBg,
  CBg,
  g4l,
  TBg,
  EBg,
  IBg,
  xBg,
  ABg,
  v4l = L({
    "ComposerFullInputBox.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), TP(), Rt(), _i(), D0(), ju(), og(), Lu(), iT(), vs(), ba(), Ri(), na(), ta(), YIt(), Ble(), ape(), Tks(), IM(), pP0(), Mu(), Qke(), Hm(), Y2i(), Ebe(), sVe(), pG(), c5(), HNi(), Pw(), Vo(), C3n(), gM0(), LJ(), GIt(), Axt(), pRl(), hXt(), OQt(), Qks(), oD0(), hD0(), Lgs(), u5(), Hgl(), ZPe(), F4(), Vg(), k3g(), C3g(), KI(), Bie(), E3g(), $4e(), Bg(), r6l(), A3g(), gme(), SD0(), R3g(), wD0(), M3g(), LC(), CTe(), Iys(), c6l(), WD0(), XD0(), aOl(), _3n(), QD0(), rNg(), m30(), g30(), e7(), H_l(), q60(), vLi(), l50(), Ve(), Gs(), Xk(), wu(), jCe(), tat(), I2(), yR(), h50(), f50(), PJ(), BNi(), Pie(), VFl(), J4g(), LKt(), jTe(), aF0(), x9g(), fF0(), vF0(), _F0(), tut(), h4l(), PF0(), NF0(), _Bg = Ct("<span>Try <!> "), zLi = Ct("<div>"), f4l = Ct("<div><div>"), bBg = Ct("<div>Allow agent to see and interact with <!>?"), Mws = Ct("<div class=composer-limit-hit-bubble-gap>"), yBg = Ct("<div class=composer-input-edit-banner><span class=composer-input-edit-banner-text></span><button class=composer-input-edit-banner-cancel>"), SBg = Ct("<span>"), kBg = Ct("<span>Skip and Continue"), wBg = Ct("<div><div class=composer-input-blur-wrapper>"), CBg = Ct("<div class=composer-context-usage-tray-slot>"), g4l = () => ({
        onError(e) {
          throw e;
        },
        nodes: [WIt, WXt]
      }), TBg = tx(I9g), EBg = tx(c4a), IBg = tx(rF0), xBg = !1, ABg = new Set([GT.MCP, GT.NetworkAccess, GT.GitHubAuth]);
    }
  }),
  OF0 = L({
    "ComposerGeneralStatusIndicator.css"() {}
  });
function FF0(t) {
  const e = {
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
    n = vt(() => e[t.size || "small"]),
    {
      showHover: i,
      hideHover: r
    } = Nle({
      delay: 300,
      position: $u.RIGHT,
      additionalClasses: ["chat-hover-tooltip"]
    }),
    s = vt(() => t.iconColor ? t.iconColor : t.status === "none" || t.status === "outdated" ? "var(--vscode-testing-iconUnset)" : t.status === "generating" || t.status === "applying" || t.status === "apply_pending" ? "var(--vscode-testing-iconQueued)" : t.status === "completed" ? "var(--vscode-testing-iconPassed)" : "var(--vscode-testing-iconFailed)"),
    o = vt(() => RBg.includes(t.status));
  return (() => {
    var a = _4l();
    return a.addEventListener("mouseleave", () => o() && r()), a.addEventListener("mouseenter", l => o() && i(l, `${WXp[t.status]}${t.additionalHoverMessage ? ` (${t.additionalHoverMessage})` : ""}`)), je(a, Ie(Bt, {
      get when() {
        return t.status !== "accepted" && t.status !== "rejected" && t.status !== "cancelled" && t.status !== "aborted";
      },
      get fallback() {
        return Ie(Bt, {
          get when() {
            return t.status === "accepted";
          },
          get fallback() {
            return (() => {
              var l = b4l();
              return Wn(c => {
                var u = n().fontSize,
                  d = t.iconColor || "var(--vscode-testing-iconFailed)",
                  h = ni.asClassName(yt.x);
                return u !== c.e && ((c.e = u) != null ? l.style.setProperty("font-size", u) : l.style.removeProperty("font-size")), d !== c.t && ((c.t = d) != null ? l.style.setProperty("color", d) : l.style.removeProperty("color")), h !== c.a && Lr(l, c.a = h), c;
              }, {
                e: void 0,
                t: void 0,
                a: void 0
              }), l;
            })();
          },
          get children() {
            var l = b4l();
            return Wn(c => {
              var u = n().fontSize,
                d = t.iconColor || "var(--vscode-testing-iconPassed)",
                h = ni.asClassName(yt.check);
              return u !== c.e && ((c.e = u) != null ? l.style.setProperty("font-size", u) : l.style.removeProperty("font-size")), d !== c.t && ((c.t = d) != null ? l.style.setProperty("color", d) : l.style.removeProperty("color")), h !== c.a && Lr(l, c.a = h), c;
            }, {
              e: void 0,
              t: void 0,
              a: void 0
            }), l;
          }
        });
      },
      get children() {
        var l = _4l();
        return l.style.setProperty("flex-shrink", "0"), l.style.setProperty("border-radius", "50%"), Wn(c => {
          var u = n().dotSize,
            d = n().dotSize,
            h = s();
          return u !== c.e && ((c.e = u) != null ? l.style.setProperty("width", u) : l.style.removeProperty("width")), d !== c.t && ((c.t = d) != null ? l.style.setProperty("height", d) : l.style.removeProperty("height")), h !== c.a && ((c.a = h) != null ? l.style.setProperty("background", h) : l.style.removeProperty("background")), c;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        }), l;
      }
    })), Wn(l => {
      var c = t.pulse ? "composer-status-ripple" : void 0,
        u = {
          opacity: 1,
          display: "inline-flex",
          "align-items": "center",
          "justify-content": "center",
          width: n().width,
          height: n().height,
          position: "relative",
          "--ripple-color": s(),
          ...t.style
        };
      return c !== l.e && Lr(a, l.e = c), l.t = Ka(a, u, l.t), l;
    }, {
      e: void 0,
      t: void 0
    }), a;
  })();
}
var _4l,
  b4l,
  RBg,
  BF0 = L({
    "ComposerGeneralStatusIndicator.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), x0(), vs(), na(), Bg(), rye(), OF0(), _4l = Ct("<div>"), b4l = Ct("<span>"), RBg = ["outdated", "rejected", "cancelled", "aborted", "completed", "accepted"];
    }
  });
function PBg(t, e) {
  return t === e || t?.bubbleId === e?.bubbleId && t?.bubbleTool === e?.bubbleTool;
}
var UF0 = L({
    "reviewRequestBubble.js"() {
      "use strict";

      E();
    }
  }),
  jF0 = L({
    "ComposerPane.css"() {}
  });
function y4l({
  ownerAgentId: t,
  sourcePath: e
}) {
  return st.from({
    scheme: "vscode-remote",
    authority: `background-composer+${t}`,
    path: e
  });
}
function S4l({
  ownerAgentId: t,
  workspaceRootPath: e
}) {
  const i = HCi(e || k8) || t;
  return js(MBg.with({
    scheme: "vscode-remote",
    authority: `background-composer+${t}`
  }), WCi, i, "canvases");
}
async function Dws(t, e, n, i) {
  if (M0e(t.fsPath)) return {
    canvasPath: t.fsPath,
    kind: "source",
    sourceResource: t
  };
  if (!Kmh(t.path)) return;
  const r = Ymh(Ta(t));
  if (r === void 0) return;
  const s = i?.sourceDirectory ?? (await REt(e.getWorkspace(), n)),
    o = js(s, r);
  return {
    canvasPath: o.fsPath,
    kind: "bundle",
    sourceResource: o
  };
}
var MBg,
  YQt = L({
    "canvasLinkTarget.js"() {
      "use strict";

      E(), _a(), zo(), Rr(), Sn(), A2(), ID(), MBg = st.file("/home/ubuntu");
    }
  });
function $F0(t) {
  return `Canvas: ${oit(t.path)}`;
}
async function DBg(t, e, n, i) {
  const r = i?.structuredLogService;
  r && tMe(r, "Canvas user open requested", {
    source: "composer_mention_card"
  });
  let s;
  try {
    s = await e.openCanvasPath(t.path, i?.openOptions);
  } catch (o) {
    const a = o instanceof Error ? o.message : String(o);
    r && VD(r, "Canvas user open exception", {
      source: "composer_mention_card",
      error: a
    }), n.error(`Failed to open canvas: ${a}`);
    return;
  }
  s || (r && VD(r, "Canvas user open returned false", {
    source: "composer_mention_card"
  }), n.warn("Canvas could not be opened. The canvas server may still be starting \u2014 try again."));
}
var NBg = L({
  "canvasActions.js"() {
    "use strict";

    E(), ID(), eds();
  }
});
function LBg(t, e) {
  const n = as(),
    [i] = UVe(n.diffChangeSourceRegistry.descriptorsObservable);
  return vt(() => {
    const s = t();
    i();
    const o = n.composerCodeBlockService.getAllPendingDiffDescriptors(s);
    if (!e?.includeSubComposers) return o;
    const a = n.composerDataService.getLoadedSubComposerHandles(s).flatMap(l => n.composerCodeBlockService.getAllPendingDiffDescriptors(l));
    return [...o, ...a];
  });
}
var HF0 = L({
  "useAllInlineDiffs.js"() {
    "use strict";

    E(), _i(), uye(), Vo();
  }
});
function WF0(t) {
  const {
    shouldShowAcceptAll: e,
    shouldShowRejectAll: n,
    shouldShowCompletedFiles: i,
    shouldShowCancel: r
  } = Zks(t);
  return vt(() => r() || e() || n() || i());
}
var GF0 = L({
  "useShouldShowChatToolbar.js"() {
    "use strict";

    E(), _i(), r6l();
  }
});
function k4l(t, e) {
  return `${t} ${e}${t === 1 ? "" : "s"}`;
}
function qF0(t) {
  const e = t?.selectedImages?.length ?? 0,
    n = t?.selectedVideos?.length ?? 0;
  return e > 0 && n > 0 ? k4l(e + n, "Attachment") : e > 0 ? k4l(e, "Image") : n > 0 ? k4l(n, "Video") : "";
}
function zF0(t) {
  return t.richText && t.richTextHasText ? t.richText : t.strippedQueryHasText ? t.strippedQuery : qF0(t.contextOverride);
}
var VF0 = L({
  "queueItemDisplayText.js"() {
    "use strict";

    E();
  }
});
function vNn(t) {
  return (vr ? t.metaKey : t.ctrlKey) && !t.altKey;
}
function VLi(t) {
  const e = t.canSteer && t.steerEnabled,
    n = t.canSteer && (t.oppositeRequested ? !e : e);
  return {
    effectiveMode: n ? "steer" : "interrupt",
    oppositeMode: t.canSteer ? e ? "interrupt" : "steer" : void 0,
    label: n ? "Steer" : "Send Now",
    tooltip: n ? "Sends without interrupting the agent" : t.canSteer ? "Sends now, interrupting the agent" : "Send now",
    oppositeLabel: t.canSteer ? e ? "Interrupt" : "Steer" : void 0,
    oppositeDescription: t.canSteer ? e ? "Stop Agent and send message" : "Send without interrupting the agent" : void 0
  };
}
var w4l = L({
  "queueRowSendAction.js"() {
    "use strict";

    E(), Ri();
  }
});
function KF0(t, e, n) {
  return t?.composerId === e ? t.goal : n;
}
function OBg(t, e, n) {
  return n && t?.composerId === e ? void 0 : t;
}
function YF0(t) {
  return t ? {
    action: "resume",
    icon: "play-circle",
    label: "Resume goal"
  } : {
    action: "pause",
    icon: "pause-circle",
    label: "Pause goal"
  };
}
function XF0(t, e) {
  return e ?? t;
}
function QF0(t) {
  if (t === void 0) return;
  const e = Tis(t);
  if (!(!VTi(t) && !e)) return {
    id: t.goalId,
    objective: t.objective,
    workedMs: t.activeDurationMs === void 0 ? void 0 : vel(t),
    accrualAnchorMs: e || t.lastAccruedAtMs === void 0 ? void 0 : Number(t.lastAccruedAtMs),
    isPaused: e
  };
}
function ZF0(t, e) {
  return {
    ...t,
    workedMs: t.workedMs === void 0 ? void 0 : KTi(t.workedMs, t.accrualAnchorMs, e),
    accrualAnchorMs: void 0,
    isPaused: !0
  };
}
function JF0(t, e) {
  return {
    ...t,
    accrualAnchorMs: e,
    isPaused: !1
  };
}
var FBg = L({
  "goalDisplayState.js"() {
    "use strict";

    E(), TP();
  }
});
function e40(t) {
  const e = Math.ceil(t);
  if (t < 1) return "1s";
  if (e < 60) return e === 1 ? "1s" : `${e}s`;
  if (e >= 3600) {
    const r = Math.floor(e / 3600),
      s = Math.floor(e % 3600 / 60);
    return s > 0 ? `${r}h ${s}m` : `${r}h`;
  }
  const n = Math.floor(e / 60),
    i = e % 60;
  return i > 0 ? `${n}m ${i}s` : `${n}m`;
}
function t40(t) {
  return e40(t / 1e3);
}
function n40(t) {
  const e = t.totalCount === 1 ? "" : "s";
  return t.totalCount > 0 && t.shellCount === t.totalCount ? `${t.totalCount} background terminal${e}` : t.totalCount > 0 && t.shellCount === 0 ? `${t.totalCount} background subagent${e}` : `${t.totalCount} background task${e}`;
}
function KLi(t) {
  const e = Math.max(0, Math.floor((t.nowMs - t.startTimeMs) / 1e3)),
    n = Math.floor(e / 3600),
    i = Math.floor(e % 3600 / 60),
    r = e % 60;
  return n > 0 ? `${n}h ${i}m ${r}s` : i > 0 ? `${i}m ${r}s` : `${r}s`;
}
var XQt = L({
  "timeFormatting.js"() {
    "use strict";

    E();
  }
});
function i40(t) {
  const e = as(),
    n = Hp();
  n.set(Nws, void 0);
  const i = ja(n, Nws),
    r = g => n.set(Nws, g),
    [s, o] = Yt(Date.now()),
    a = new Set(),
    l = vt(() => KF0(i(), t.composerId, t.goal())),
    c = vt(() => {
      const g = l(),
        _ = lAt(t.composerDataHandle().data);
      return g !== void 0 && _?.targetId === g.id;
    });
  jn(() => {
    const g = i(),
      _ = g?.composerId === t.composerId ? g.goal : void 0,
      b = t.goal();
    _ !== void 0 && (b === void 0 || b.isPaused === _.isPaused) && r(void 0);
  }), jn(() => {
    if (l()?.accrualAnchorMs === void 0) return;
    o(Date.now());
    const g = window.setInterval(() => o(Date.now()), 1e3);
    Zn(() => window.clearInterval(g));
  });
  const u = vt(() => YF0(l()?.isPaused ?? !1)),
    d = vt(() => {
      const g = l();
      if (g?.workedMs !== void 0) return KLi({
        nowMs: KTi(g.workedMs, g.accrualAnchorMs, s()),
        startTimeMs: 0
      });
    }),
    h = (g, _, b) => {
      const y = t.composerId;
      a.has(y) || (a.add(y), r(S => {
        const k = S?.composerId === y ? S.goal : void 0,
          w = XF0(k, b);
        return w === void 0 ? void 0 : {
          composerId: y,
          goal: w
        };
      }), g().then(() => {
        b !== void 0 && r(S => OBg(S, y, !0));
      }).catch(S => {
        b !== void 0 && r(k => OBg(k, y, !0)), e.structuredLogService.error("composer", "Goal mutation failed", S instanceof Error ? S : new Error(String(S))), t.composerId === y && e.notificationService.notify({
          severity: ii.Error,
          message: _
        });
      }).finally(() => {
        a.delete(y);
      }));
    },
    p = () => {
      const g = l();
      if (g === void 0 || !t.canMutate()) return;
      const _ = t.composerDataHandle(),
        b = UTe(_.data);
      if (b?.kind === "goal" && b.targetId === g.id) {
        e.composerViewsService.focus(t.composerId, !0);
        return;
      }
      b && ONi(b, {
        goal: k => {
          e.composerDataService.updateComposerData(_, OLl(k));
        },
        queueItem: () => {
          e.composerDataService.updateComposerData(_, {
            text: "",
            richText: "",
            editingQueueItemId: void 0,
            ...f3n()
          }), e.composerContextService.resetContext(_);
        }
      });
      const y = _.data,
        S = aPg({
          targetId: g.id,
          editId: xi(),
          objective: g.objective,
          emptyContext: Ly(),
          restoreSnapshot: {
            text: y.text ?? "",
            richText: y.richText ?? y.text ?? "",
            context: SS(y.context ?? Ly())
          }
        });
      e.composerDataService.updateComposerData(_, lPg(S)), e.composerEventService.fireShouldForceText({
        composerId: t.composerId
      }), e.composerViewsService.focus(t.composerId, !0);
    },
    f = () => {
      const g = l();
      g !== void 0 && (g.isPaused ? h(() => e.composerAgentService.resumeGoal(t.composerId), "Failed to resume the goal.", JF0(g, Date.now())) : h(() => e.composerAgentService.pauseGoal(t.composerId), "Failed to pause the goal.", ZF0(g, Date.now())));
    };
  return Ie(Bt, {
    get when() {
      return l();
    },
    children: g => (() => {
      var _ = jBg(),
        b = _.firstChild,
        y = b.firstChild,
        S = y.nextSibling,
        k = S.nextSibling;
      return je(y, Ie(vEl, {
        "aria-hidden": !0,
        color: "tertiary",
        name: "target",
        size: 12
      })), je(S, () => g().isPaused ? "Goal paused" : "Goal active"), je(k, () => g().objective), je(b, Ie(Bt, {
        get when() {
          return !c();
        },
        get children() {
          var w = UBg(),
            T = w.firstChild,
            I = T.firstChild,
            A = I.nextSibling,
            P = A.nextSibling;
          return je(w, Ie(Bt, {
            get when() {
              return d() !== void 0;
            },
            get children() {
              var M = BBg();
              return je(M, d), M;
            }
          }), T), je(I, Ie(Z_, {
            get codicon() {
              return yt.edit;
            },
            get disabled() {
              return !t.canMutate();
            },
            onClick: p,
            hintText: "Edit goal",
            class: "composer-toolbar-goal-action-button [&>span]:!text-[14px] text-white ![color:var(--vscode-editor-foreground,white)]",
            style: {
              color: "white",
              filter: "brightness(1.15)"
            }
          })), je(A, Ie(Z_, {
            get cursorIcon() {
              return u().icon;
            },
            cursorIconSize: 14,
            get disabled() {
              return !t.canMutate();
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
          })), je(P, Ie(Z_, {
            get codicon() {
              return yt.trashcan;
            },
            get disabled() {
              return !t.canMutate();
            },
            onClick: () => h(() => e.composerAgentService.clearGoal(t.composerId), "Failed to clear the goal."),
            hintText: "Clear goal",
            class: "composer-toolbar-goal-action-button [&>span]:!text-[14px] text-white ![color:var(--vscode-editor-foreground,white)]",
            style: {
              color: "white",
              filter: "brightness(1.15)"
            }
          })), Wn(() => So(A, "data-goal-action", u().action)), w;
        }
      }), null), Wn(w => {
        var T = `${g().isPaused ? "Goal paused" : "Goal active"}: ${g().objective}`,
          I = g().objective;
        return T !== w.e && So(b, "aria-label", w.e = T), I !== w.t && So(k, "title", w.t = I), w;
      }, {
        e: void 0,
        t: void 0
      }), _;
    })()
  });
}
var BBg,
  UBg,
  jBg,
  Nws,
  r40 = L({
    "ComposerGoalSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), TP(), Fm(), _i(), vs(), ta(), Gs(), IM(), BT(), Vo(), BF(), o_(), Bie(), FBg(), XQt(), BBg = Ct("<span class=composer-toolbar-goal-elapsed>"), UBg = Ct("<div class=composer-toolbar-goal-trailing><div class=composer-toolbar-goal-actions><div data-goal-action=edit></div><div></div><div data-goal-action=clear>"), jBg = Ct("<div class=composer-toolbar-goal-item-container><div class=composer-toolbar-goal-row data-goal-row=true><span class=composer-toolbar-goal-icon data-goal-icon=target></span><span class=composer-toolbar-goal-state></span><span class=composer-toolbar-goal-objective>"), Nws = ys(void 0);
    }
  });
function s40(t) {
  const e = as(),
    n = {
      ...g4l(),
      namespace: "composer-lexical-display",
      onError: r => {
        e.composerLogService.error(r);
      },
      editable: !1
    },
    i = () => Ie(JEl, {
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
  return Ie(ZEl, {
    initialConfig: n,
    get children() {
      return [Ie(CZf, {
        get contentEditable() {
          return i();
        },
        placeholder: [],
        errorBoundary: iIl
      }), Ie($Bg, {
        get fileIconVariant() {
          return t.fileIconVariant;
        },
        get text() {
          return t.text;
        }
      })];
    }
  });
}
var C4l,
  T4l,
  E4l,
  $Bg,
  HBg = L({
    "ComposerLexicalRenderer.js"() {
      "use strict";

      E(), ut(), D_s(), ix(), eIl(), rIl(), TZf(), _i(), Vo(), D0(), KI(), v4l(), GIt(), C4l = (t, e) => {
        try {
          const {
              editorState: n,
              ...i
            } = g4l(),
            s = XJp({
              ...i,
              namespace: "temp-text-extraction",
              onError: a => e?.error(a)
            }).parseEditorState(t);
          let o = "";
          return s.read(() => {
            o = fg().getTextContent();
          }), o;
        } catch (n) {
          return e?.error("[composer-lexical-renderer] Failed to extract plain text from Lexical state:", n), dX(t) ?? t;
        }
      }, T4l = () => {
        const t = fg(),
          e = t.getChildren();
        let n = 0;
        for (; n < e.length;) {
          const s = e[n];
          if (s instanceof Pot && s.getTextContent() === "") s.remove(), n++;else break;
        }
        const i = t.getChildren();
        let r = i.length - 1;
        for (; r >= 0;) {
          const s = i[r];
          if (s instanceof Pot && s.getTextContent() === "") s.remove(), r--;else break;
        }
      }, E4l = t => {
        for (const e of fg().getAllTextNodes()) HIt(e) && e.setPresentationFileIconVariant(t);
      }, $Bg = t => {
        const e = as(),
          [n] = RS(),
          i = ({
            text: s,
            fileIconVariant: o
          }) => {
            n.update(() => {
              const a = fg();
              if (!a.getChildren().every(p => p instanceof Pot ? p.getTextContent() === "" : !1)) return;
              if (s.startsWith("{")) try {
                n.setEditorState(n.parseEditorState(s)), E4l(o), T4l();
                return;
              } catch (p) {
                e.composerLogService.error(p);
              }
              const u = dX(s) ?? s,
                d = TM(),
                h = tS(u);
              d.append(h);
              for (const p of a.getChildren()) p.remove();
              a.append(d), a.selectEnd();
            });
          },
          r = ({
            text: s,
            fileIconVariant: o
          }) => {
            if (!(s === void 0 || s === "")) {
              if (s.startsWith("{")) try {
                n.setEditorState(n.parseEditorState(s)), n.update(() => {
                  E4l(o), T4l();
                });
                return;
              } catch (a) {
                e.composerLogService.error(a);
              }
              i({
                text: dX(s) ?? s,
                fileIconVariant: o
              });
            }
          };
        return jn(() => {
          r({
            text: t.text,
            fileIconVariant: t.fileIconVariant
          });
        }), [];
      };
    }
  });
function _Nn(t) {
  const e = (() => {
      var i = Lws();
      return Wn(r => {
        var s = `!text-[16px] ${ni.asClassName(yt.checkCircled)}`,
          o = {
            margin: "0 2px",
            ...t.iconStyle
          };
        return s !== r.e && Lr(i, r.e = s), r.t = Ka(i, o, r.t), r;
      }, {
        e: void 0,
        t: void 0
      }), i;
    })(),
    n = (() => {
      var i = Lws();
      return Wn(r => {
        var s = `!text-[10px] ${ni.asClassName(yt.xTwo)}`,
          o = t.iconStyle;
        return s !== r.e && Lr(i, r.e = s), r.t = Ka(i, o, r.t), r;
      }, {
        e: void 0,
        t: void 0
      }), i;
    })();
  return (() => {
    var i = Lws();
    return je(i, Ie(o2, {
      get children() {
        return [Ie(Up, {
          get when() {
            return t.isEmpty;
          },
          children: null
        }), Ie(Up, {
          get when() {
            return t.isLoading;
          },
          get children() {
            var r = WBg(),
              s = r.firstChild;
            return Wn(o => {
              var a = `flex items-center justify-center mb-[-1px] mr-[-1px] ${t.noSpin ? "" : "spin-animation"}`,
                l = t.spinSlow ? "8s" : void 0,
                c = `${ni.asClassName(yt.circleShine)} !text-[16px]`;
              return a !== o.e && Lr(r, o.e = a), l !== o.t && ((o.t = l) != null ? r.style.setProperty("animation-duration", l) : r.style.removeProperty("animation-duration")), c !== o.a && Lr(s, o.a = c), o;
            }, {
              e: void 0,
              t: void 0,
              a: void 0
            }), r;
          }
        }), Ie(Up, {
          get when() {
            return t.isDone;
          },
          children: e
        }), Ie(Up, {
          get when() {
            return t.isCancelled;
          },
          children: n
        }), Ie(Up, {
          get when() {
            return t.number !== void 0;
          },
          get children() {
            var r = GBg();
            return je(r, () => t.number), r;
          }
        }), Ie(Up, {
          get when() {
            return !t.isLoading;
          },
          children: e
        })];
      }
    })), Wn(r => {
      var s = "text-[var(--vscode-foreground)] rounded-full w-2.5 h-2.5 flex items-center justify-center shrink-0 transition-opacity duration-100 " + (t.class ?? ""),
        o = {
          border: t.isLoading || t.isDone ? "none" : "1px solid var(--vscode-foreground)",
          ...t.style,
          "margin-bottom": t.isLoading || t.isDone ? "0px" : "2px",
          opacity: t.isLoading ? 1 : t.style?.opacity ?? .4
        };
      return s !== r.e && Lr(i, r.e = s), r.t = Ka(i, o, r.t), r;
    }, {
      e: void 0,
      t: void 0
    }), i;
  })();
}
var Lws,
  WBg,
  GBg,
  qBg = L({
    "ComposerLoadingDoneOrNumber.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), na(), Lws = Ct("<div>"), WBg = Ct("<div><div>"), GBg = Ct('<div class="text-[7px] font-mono">');
    }
  });
function zBg(t) {
  return Ie(FV, {
    reactComponent: xMp,
    get reactProps() {
      return {
        action: t.action,
        error: t.error,
        isLoading: t.isLoading,
        location: t.location,
        onCancel: t.onCancel,
        onConfirm: t.onConfirm,
        onDetailsClick: t.onDetailsClick,
        onScopeChange: t.onScopeChange,
        plugin: gPg(t.selectedPlugin),
        scopeOptionRefsRef: t.scopeOptionRefsRef,
        scopeOptions: t.scopeOptions,
        selectedScope: t.selectedScope,
        userEmail: t.userEmail,
        workspaceName: t.workspaceName
      };
    },
    get portalRoot() {
      return t.portalRoot;
    }
  });
}
var VBg = L({
    "ComposerPluginActionCard.js"() {
      "use strict";

      E(), ut(), Rt(), Pw(), jTe();
    }
  }),
  o40 = L({
    "ComposerQuestionnaireToolbar.css"() {}
  });