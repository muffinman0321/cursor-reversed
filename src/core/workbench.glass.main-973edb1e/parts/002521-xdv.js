function xdv({
  isGlass: t,
  isSubagent: e,
  isSticky: n,
  loadTitle: i,
  onRedo: r,
  onRestore: s,
  onStop: o,
  plan: a,
  showRestoreButton: l,
  showStopButton: c,
  stopKeybinding: u
}) {
  const [d, h] = Idv(),
    [p, f] = Idv(!1),
    g = k => {
      f(!0), k().finally(() => f(!1));
    };
  upw(() => {
    const k = a.planUri;
    if (!wgf({
      explicitTitle: a.explicitPlanTitle
    }) || !k) return;
    let T = !1;
    return i(k).then(I => {
      T || h({
        uri: k,
        title: I
      });
    }).catch(() => {
      T || h({
        uri: k,
        title: void 0
      });
    }), () => {
      T = !0;
    };
  }, [i, a.explicitPlanTitle, a.planUri]);
  const _ = kgf({
      explicitTitle: a.explicitPlanTitle,
      resolvedTitle: d !== void 0 && d.uri === a.planUri ? d.title : void 0
    }),
    b = a.isCheckedOutToThisBubble && !e ? OKe(Cs, {
      content: "Restore edits to the latest checkpoint",
      children: OKe("button", {
        "aria-label": "Restore edits to the latest checkpoint",
        className: "opacity-60 hover:opacity-100 cursor-pointer transition-opacity duration-100",
        disabled: p,
        onClick: () => g(r),
        style: {
          all: "unset",
          cursor: "pointer",
          marginBottom: "6px",
          padding: "0px 8px"
        },
        type: "button",
        children: OKe(DC, {
          action: "Redo checkpoint",
          loading: p
        })
      })
    }) : void 0,
    y = c || l ? p ? OKe(Ig, {
      indeterminate: !0,
      size: "sm",
      variant: "ring"
    }) : c && t ? OKe(Tdv, {
      onClick: o,
      shortcut: u
    }) : OKe(Cs, {
      content: c ? `Stop ${u ?? ""}`.trimEnd() : "Restore Checkpoint",
      children: OKe("button", {
        "aria-label": c ? `Stop ${u ?? ""}`.trimEnd() : "Restore Checkpoint",
        className: `anysphere-icon-button bg-[transparent] border-none text-[var(--cursor-text-primary)] flex w-4 items-center justify-center ${c ? "leading-[17px] px-1.5 h-[26px] box-border shrink-0 stop-button" : "box-border shrink-0 hover:bg-[var(--vscode-toolbar-hoverBackground)] rounded-[5px] !w-[20px] !h-[20px] restore-button"}`,
        "data-variant": c ? "background" : void 0,
        onClick: k => {
          k.stopPropagation(), k.nativeEvent.stopImmediatePropagation(), c ? o() : g(s);
        },
        style: {
          width: "20px",
          height: "20px"
        },
        type: "button",
        children: OKe("span", {
          "aria-hidden": !0,
          className: `codicon ${c ? "codicon-debug-stop" : "codicon-restore"} !text-[16px]`
        })
      })
    }) : void 0;
  return OKe(D$k, {
    actionControl: y === void 0 ? void 0 : c && t ? OKe("span", {
      "data-glass-plan-stop-slot": !0,
      style: {
        alignItems: "center",
        display: "flex",
        height: "24px",
        justifyContent: "center",
        width: "24px"
      },
      children: y
    }) : y,
    checkedOut: a.isCheckedOutToThisBubble,
    executionLabel: a.executionLabel,
    redoControl: b,
    sticky: n,
    title: _,
    todos: a.todos.map(Tgf),
    variant: t ? "glass" : "classic"
  });
}
var Adv = L({
  "ComposerPlanExecutionRow.react.js"() {
    "use strict";

    E(), lp(), Rt(), Edv();
  }
});
import { jsx as dpw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function hpw({
  action: t,
  onOpenHref: e
}) {
  const n = t.href;
  return dpw(THk, {
    href: n,
    icon: t.icon,
    label: t.action,
    onLinkClick: i => {
      n !== void 0 && (i.preventDefault(), i.stopPropagation(), e({
        metaKey: i.metaKey,
        ctrlKey: i.ctrlKey
      }, n));
    }
  });
}
var ppw = L({
  "ComposerSimulatedHumanAction.react.js"() {
    "use strict";

    E(), lp();
  }
});
import { useLayoutEffect as mpw } from "./react-runtime/react/esm-index-production.js";
function fpw(t, e, n, i) {
  const r = W6p(t);
  if (r !== void 0) return {
    lineCountAt: o => H1i(r, o).lineCount,
    tightWidthAt: o => G6p(r, o)
  };
  const s = rcp(e, n);
  return {
    lineCountAt: o => acp({
      prepared: s,
      maxWidth: o,
      lineHeightPx: i
    }).lineCount,
    tightWidthAt: o => ocp(s, o, i)
  };
}
function gpw(t) {
  if (iFi === void 0) {
    const e = new Set();
    iFi = e, queueMicrotask(() => {
      iFi = void 0;
      for (const i of e) i.clear();
      const n = [...e].map(i => i.measure());
      for (const i of n) i?.();
    });
  }
  iFi.add(t);
}
function Rdv({
  bubbleRef: t,
  bodyRef: e,
  enabled: n,
  remeasureKey: i
}) {
  mpw(() => {
    const r = t.current;
    if (r === null || e.current === null) return;
    if (!n) {
      r.style.removeProperty("max-width");
      return;
    }
    const s = Qr(r),
      o = r.parentElement;
    let a,
      l = !1;
    const u = {
        clear: () => r.style.removeProperty("max-width"),
        measure: () => {
          if (r.getClientRects().length === 0) return;
          l = !0;
          const f = e.current;
          if (f === null) return;
          const g = r.getBoundingClientRect().width,
            _ = f.getBoundingClientRect().width;
          if (_ <= 0) return;
          const y = (() => {
            const O = f.innerText;
            if (O.trim() !== "") return O;
            const U = f.style.getPropertyValue("visibility");
            f.style.setProperty("visibility", "visible");
            const j = f.innerText;
            return U === "" ? f.style.removeProperty("visibility") : f.style.setProperty("visibility", U), j;
          })();
          if (y.trim() === "") {
            if (a === void 0) {
              const O = new s.MutationObserver(() => {
                f.textContent?.trim() !== "" && (O.disconnect(), a === O && (a = void 0), d());
              });
              O.observe(f, {
                childList: !0,
                characterData: !0,
                subtree: !0
              }), a = O;
            }
            return;
          }
          a?.disconnect(), a = void 0;
          const S = f.querySelector(".aislash-editor-input-readonly") ?? f,
            k = s.getComputedStyle(S),
            w = icp(k),
            T = Math.max(1, Math.round(S.getBoundingClientRect().height / w));
          if (T === 1) return;
          const I = v0n(k),
            A = fpw(f, y, I, w);
          if (A.lineCountAt(_) > T) return;
          const P = A.tightWidthAt(_);
          if (P <= 0) return;
          const M = g - _,
            N = `min(100%, ${Math.ceil(P + scp(I) + M)}px)`;
          return () => {
            r.style.maxWidth = N;
          };
        }
      },
      d = () => gpw(u);
    d();
    let h;
    const p = new s.ResizeObserver(f => {
      const g = f[f.length - 1]?.contentRect.width;
      if (g === void 0 || g === h) return;
      const _ = h === void 0;
      h = g, (!_ || !l) && d();
    });
    return o !== null && p.observe(o), () => {
      iFi?.delete(u), p.disconnect(), a?.disconnect();
    };
  }, [t, e, n, i]);
}
var iFi,
  Pdv = L({
    "useHugWrappedBubble.react.js"() {
      "use strict";

      E(), Rt(), qn();
    }
  });
import { useCallback as rFi, useEffect as vpw, useLayoutEffect as IVl, useMemo as Mdv, useRef as _On, useState as gJt } from "./react-runtime/react/esm-index-production.js";
import { jsx as mk, jsxs as sFi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function _pw(t, e) {
  return {
    marginTop: t.todoSummary === void 0 ? "-1px" : void 0,
    "--conversation-todo-tray-background": t.location === "bar" || e ? "var(--vscode-sideBar-background)" : "color-mix(in srgb, var(--vscode-input-background) 60%, var(--vscode-sideBar-background))"
  };
}
function bpw(t, e, n, i) {
  const r = _On(void 0);
  IVl(() => {
    const s = t.current;
    if (!e || s === null) return;
    const o = l => {
      if (!Number.isFinite(l)) return;
      const c = r.current;
      c !== void 0 && Math.abs(l - c) <= 1 || (r.current = l, i?.invalidateRowsForBubble(n, "hydration"));
    };
    o(s.getBoundingClientRect().height);
    const a = new (Qr(s).ResizeObserver)(l => {
      const c = l[l.length - 1];
      c !== void 0 && o(c.borderBoxSize[0]?.blockSize ?? c.target.getBoundingClientRect().height);
    });
    return a.observe(s), () => a.disconnect();
  }, [n, t, e, i]);
}
function Ddv({
  children: t
}) {
  return mk("div", {
    style: {
      paddingInline: "var(--conversation-text-inset, 0px)"
    },
    children: t
  });
}
function ypw({
  children: t,
  expanded: e = !1
}) {
  const n = _On(null),
    [i, r] = gJt(!1);
  IVl(() => {
    if (e) return;
    const a = n.current;
    if (a === null) return;
    const l = Qr(a),
      c = new ei(),
      u = () => {
        r(a.scrollHeight > a.clientHeight);
      },
      d = () => {
        c.value = H1(() => {
          u();
        }, void 0, l);
      },
      h = new l.ResizeObserver(d);
    return h.observe(a), d(), () => {
      c.dispose(), h.disconnect();
    };
  }, [e]);
  const s = !e && i,
    o = s ? `linear-gradient(to bottom, black calc(100% - ${TQp}), transparent 100%)` : "none";
  return mk("div", {
    ref: n,
    style: e ? {
      overflow: "visible"
    } : {
      maxHeight: s ? `calc(${C8a} + ${rAs} + ${Qki})` : C8a,
      boxSizing: "border-box",
      overflow: "hidden",
      WebkitMaskImage: o,
      maskImage: o,
      paddingTop: s ? rAs : void 0,
      marginTop: s ? `calc(-1 * ${rAs})` : void 0,
      paddingBottom: s ? Qki : void 0,
      marginBottom: s ? `calc(-1 * ${Qki})` : void 0
    },
    children: t
  });
}
function Spw({
  parts: t,
  openSlackUserMention: e
}) {
  return mk("div", {
    className: "aislash-editor-input-readonly",
    style: {
      resize: "none",
      gridArea: "1 / 1 / 1 / 1",
      overflow: "hidden",
      lineHeight: eqt,
      fontFamily: "inherit",
      color: "var(--vscode-input-foreground)",
      backgroundColor: "transparent",
      display: "block",
      outline: "none",
      scrollbarWidth: "none",
      boxSizing: "border-box",
      border: "none",
      wordWrap: "break-word",
      userSelect: "text",
      whiteSpace: "pre-wrap",
      wordBreak: "break-word",
      padding: "0px"
    },
    children: mk("p", {
      dir: "auto",
      style: {
        margin: 0,
        lineHeight: "inherit"
      },
      children: mk("span", {
        "data-lexical-text": "true",
        children: t.map((n, i) => n.kind === "text" ? n.text : mk(Mtw, {
          label: n.label,
          link: n.link,
          openSlackUserMention: e
        }, i))
      })
    })
  });
}
function kpw({
  model: t,
  runtime: e
}) {
  const {
      actions: n
    } = e,
    i = rFi((u, d) => {
      u.preventDefault(), u.stopPropagation(), n.openHumanMessageLink(MYg(u), d);
    }, [n]),
    r = rFi(u => n.onCommandChipClick(u), [n]),
    s = rFi((u, d) => n.onMentionChipAction(u, d), [n]),
    {
      onFileReferenceContextMenu: o,
      onLinkTargetContextMenu: a
    } = VI(),
    l = rFi((u, d, h) => {
      const p = () => n.onMentionChipAction(d.action, {
          metaKey: !1,
          ctrlKey: !1
        }),
        f = OP0(d.action);
      return f !== void 0 ? o === void 0 ? !1 : (o(u, f, p), !0) : a?.(u, {
        kind: "mention",
        attrs: h,
        open: d.action.kind === "noop" ? void 0 : p
      }) === !0;
    }, [n, o, a]);
  if (t.simulatedAction !== void 0) {
    const u = n.openHumanMessageLink;
    return mk(hpw, {
      action: t.simulatedAction,
      onOpenHref: u
    });
  }
  if (t.body.kind === "placeholder") return mk("div", {
    className: "aislash-editor-placeholder",
    style: {
      pointerEvents: "none",
      userSelect: "none",
      color: "var(--cursor-text-quaternary)",
      fontSize: "var(--conversation-text-font-size)",
      lineHeight: eqt
    },
    children: t.body.text
  });
  const c = t.body.kind === "tiptap" ? mk("div", {
    className: "aislash-editor-input-readonly",
    style: {
      resize: "none",
      lineHeight: eqt,
      fontFamily: "inherit",
      color: "var(--vscode-input-foreground)",
      backgroundColor: "transparent",
      display: "block",
      outline: "none",
      border: "none",
      wordWrap: "break-word",
      wordBreak: "break-word",
      padding: "0px"
    },
    children: mk(KHt, {
      content: t.body.content,
      editorClassName: "composer-human-tiptap-readonly-editor",
      isCommandChipClickable: n.isCommandChipClickable,
      mentionChipResolve: n.mentionChipResolve,
      onCommandChipClick: r,
      onLinkClick: i,
      onMentionChipAction: s,
      onMentionChipContextMenu: l,
      wrapMentionChip: Rtw
    })
  }) : mk(Spw, {
    parts: t.body.parts,
    openSlackUserMention: n.openSlackUserMention
  });
  return mk(ypw, {
    expanded: t.bodyExpanded,
    children: c
  });
}
function wpw({
  model: t,
  onRestoreHoverChange: e,
  runtime: n
}) {
  const [i, r] = gJt(!1),
    s = n.inputs.isGlass,
    o = t.showStopButton,
    a = o && s,
    l = o ? `Stop ${t.stopKeybinding ?? ""}`.trimEnd() : "Restore Checkpoint",
    c = rFi(d => {
      if (d.stopPropagation(), d.nativeEvent.stopImmediatePropagation(), o) {
        n.actions.stopGenerating();
        return;
      }
      r(!0), n.actions.revertToCheckpoint(t.bubbleId).finally(() => r(!1));
    }, [t.bubbleId, n.actions, o]);
  return mk("div", {
    className: a ? "human-message-action-slot flex h-6 w-6 shrink-0 items-end justify-end self-end relative" : "human-message-action-slot flex flex-col justify-end self-end w-5 shrink-0 items-end relative",
    "data-reverting": i ? "" : void 0,
    children: i ? mk(Ig, {
      indeterminate: !0,
      size: "sm",
      variant: "ring"
    }) : a ? mk(Tdv, {
      onClick: () => n.actions.stopGenerating(),
      shortcut: t.stopKeybinding
    }) : mk(Cs, {
      content: l,
      children: mk("div", {
        className: `anysphere-icon-button bg-[transparent] border-none text-[var(--cursor-text-primary)] flex w-4 items-center justify-center ${o ? "leading-[17px] px-1.5 h-[26px] box-border shrink-0 stop-button" : "box-border shrink-0 hover:bg-[var(--vscode-toolbar-hoverBackground)] rounded-[5px] !w-[20px] !h-[20px] restore-button"}`,
        "data-variant": o ? "background" : void 0,
        onClick: c,
        onMouseEnter: () => e(!0),
        onMouseLeave: () => e(!1),
        style: {
          width: "20px",
          height: "20px"
        },
        children: mk("span", {
          className: `codicon ${o ? "codicon-debug-stop" : "codicon-restore"} !text-[16px]`
        })
      })
    })
  });
}
function Ndv({
  placement: t,
  runtime: e
}) {
  const [n, i] = gJt(!1);
  return mk(Cs, {
    content: "Restore edits to the latest checkpoint",
    children: mk("div", {
      className: "opacity-60 hover:opacity-100 cursor-pointer transition-opacity duration-100",
      onClick: () => {
        n || (i(!0), e.actions.checkoutToLatest().finally(() => i(!1)));
      },
      style: {
        alignSelf: t === "above" ? "flex-end" : void 0,
        marginBottom: t === "above" ? "6px" : void 0,
        marginTop: t === "below" ? "6px" : void 0,
        padding: "0px 8px"
      },
      children: mk(DC, {
        action: "Redo checkpoint",
        loading: n
      })
    })
  });
}
function Cpw({
  model: t,
  runtime: e,
  connections: n,
  invalidation: i
}) {
  const [r, s] = gJt(!1),
    [o, a] = gJt(!1),
    [l, c] = gJt(null),
    [u, d] = gJt(!1),
    h = t.state === "placeholder",
    {
      actions: p
    } = e,
    {
      onLinkTargetContextMenu: f
    } = VI(),
    g = jh(rRt),
    _ = tJ0(),
    b = t.body.kind === "plain" ? t.body.text : void 0;
  IVl(() => {
    b !== void 0 && _();
  }, [b, t.bubbleId, t.showRestoreButton, t.showStopButton, _]), vpw(() => {
    h && p.onPlaceholderDisplayed(t.bubbleId);
  }, [p, h, t.bubbleId]);
  const y = t.bodyExpanded || t.isSubagent && o,
    S = _On(null),
    k = _On(null),
    w = _On(null),
    T = t.body.kind === "tiptap" ? t.body.content : t.body.text;
  Rdv({
    bubbleRef: S,
    bodyRef: k,
    enabled: t.inProjectBubbleLane && !t.isBeingEdited && t.images.length === 0 && t.videos.length === 0 && t.slackThreads.length === 0,
    remeasureKey: `${y}|${t.showStopButton}|${t.showRestoreButton}|${t.isStandalone}|${t.body.kind}|${T}|${t.isBeingEdited}`
  });
  const I = t.todoAdjacentLayout,
    A = t.inProjectBubbleLane && !t.isBeingEdited && t.todoSummary !== void 0,
    P = _On(null),
    M = t.slackDisplay !== void 0 && !t.hiddenSimulated && !t.hideHumanMessages;
  if (bpw(P, M, t.bubbleId, i), t.state === "placeholder") return mk(Ddv, {
    children: mk("div", {
      "aria-hidden": "true",
      style: {
        height: "20px"
      }
    })
  });
  if (t.state === "failed") return mk(Ddv, {
    children: mk("div", {
      className: "opacity-50 text-xs py-1",
      children: "Unable to load this step."
    })
  });
  const N = t.hiddenSimulated || t.hideHumanMessages,
    O = lXm({
      composerId: e.inputs.composerDataHandle().composerId,
      bubbleId: t.bubbleId
    });
  if (t.slackDisplay?.kind === "subscription-event") {
    const X = t.slackDisplay.event,
      ee = p.openSubscriptionEventUrl,
      te = f === void 0 ? void 0 : (re, se) => f(re.nativeEvent, {
        kind: "url",
        href: se,
        open: () => ee(se)
      }),
      ie = re => {
        const se = X.url;
        re.key !== "Enter" || se === void 0 || (re.stopPropagation(), re.target === re.currentTarget && (re.preventDefault(), ee(se)));
      };
    return mk("div", {
      className: "relative composer-rendered-message hide-if-empty composer-message-blur",
      "data-message-id": t.bubbleId,
      "data-message-index": t.messageIndex,
      "data-message-kind": "human",
      "data-message-role": "human",
      "data-server-bubble-id": t.serverBubbleId ?? void 0,
      id: O,
      onKeyDown: ie,
      ref: P,
      style: {
        display: N ? "none" : void 0
      },
      tabIndex: 0,
      children: mk(Few, {
        events: [X],
        onOpenUrl: ee,
        onUrlContextMenu: te
      })
    });
  }
  const U = t.state === "suppressed",
    j = t.planExecution,
    $ = X => {
      if (Vc(X.target) && X.target.closest("a[href]") !== null) return;
      const ee = Qr(X.currentTarget).getSelection();
      if (!Etw(X, ee)) switch (t.clickAction) {
        case "select":
          {
            p.selectBubble(t.bubbleId), a(!1);
            return;
          }
        case "expand":
          {
            a(te => !te);
            return;
          }
        case "revert-after-checkout":
          {
            X.stopPropagation(), p.revertToCheckpoint(t.bubbleId);
            return;
          }
        case "edit":
          {
            p.startEditing(t.bubbleId, t.isPlanMode);
            return;
          }
        case "none":
          return;
        default:
          {
            const te = t.clickAction;
            throw new Error(`Unhandled click action: ${te}`);
          }
      }
    },
    H = X => {
      const ee = X.currentTarget,
        te = Qr(ee);
      if (!t.showGlassPromptContextMenu || CYg(X.target, te) !== void 0) return;
      X.preventDefault(), X.stopPropagation();
      const ie = te.getSelection();
      let re = "";
      if (ie && ie.rangeCount > 0) {
        const se = ie.getRangeAt(0);
        ee.contains(se.commonAncestorContainer) && (re = ie.toString().trim());
      }
      d(!0), c({
        point: {
          x: X.clientX,
          y: X.clientY
        },
        ariaLabel: "Prompt actions",
        sections: p.buildGlassPromptMenuSections(t.bubbleId, re, g)
      });
    },
    W = {};
  for (const [X, ee] of Object.entries(t.humanMessageStyle ?? {})) {
    const te = X.replace(/-([a-z])/g, (ie, re) => re.toUpperCase());
    W[te] = ee;
  }
  const z = {
      display: N ? "none" : "block",
      outline: "none",
      paddingTop: !t.hiddenSimulated && t.simulatedAction === void 0 && t.location === "editor" ? "var(--conversation-editor-message-top-inset, 10px)" : "0px",
      paddingBottom: "0px",
      backgroundColor: "var(--composer-pane-background)",
      opacity: 1,
      pointerEvents: t.pointerEventsNone ? "none" : void 0,
      ...W,
      ...(t.stickyEnabled ? {
        zIndex: t.stickyExempt ? void 0 : xgl
      } : {
        position: "relative"
      })
    },
    K = t.isStandalone ? sop({
      interactive: t.simulatedAction === void 0 && !r,
      connectedAbove: t.inProjectBubbleLane && n?.above === !0,
      connectedBelow: t.inProjectBubbleLane && n?.below === !0,
      filled: t.filledBubble
    }).className : "",
    G = p.redoPlanExecution,
    Y = () => j ? p.revertPlanExecution(t.bubbleId, j.planUri) : Promise.resolve(),
    Q = p.stopGenerating;
  return mk("div", {
    className: `relative composer-rendered-message hide-if-empty composer-message-blur${t.dimmed ? " human-dimmed" : ""}`,
    "data-message-id": t.bubbleId,
    "data-message-index": t.messageIndex,
    "data-message-kind": "human",
    "data-message-role": "human",
    "data-server-bubble-id": t.serverBubbleId ?? void 0,
    id: O,
    style: z,
    tabIndex: -1,
    children: !U && j ? mk(xdv, {
      isGlass: e.inputs.isGlass,
      isSticky: t.isSticky,
      isSubagent: t.isSubagent,
      loadTitle: e.actions.loadPlanExecutionTitle,
      onRedo: G,
      onRestore: Y,
      onStop: Q,
      plan: j,
      showRestoreButton: t.showRestoreButton,
      showStopButton: t.showStopButton,
      stopKeybinding: t.stopKeybinding
    }) : U ? null : mk("div", {
      style: {
        backgroundColor: "transparent"
      },
      children: sFi("div", {
        className: "human-message-with-todos-wrapper",
        children: [t.showCheckedOutChip && I && mk(Ndv, {
          placement: "above",
          runtime: e
        }), mk("div", {
          className: "composer-human-message-container human-execution-message-top",
          onClick: X => {
            X.stopPropagation(), X.nativeEvent.stopImmediatePropagation();
          },
          ref: w,
          style: {
            display: "flex",
            alignItems: "flex-start",
            gap: "8px",
            backgroundColor: "color-mix(in srgb, var(--vscode-sideBar-background) 60%, transparent)",
            outline: "none",
            borderRadius: "var(--conversation-surface-border-radius)",
            position: t.isBeingEdited ? "relative" : void 0,
            zIndex: t.isBeingEdited ? xgl : void 0
          },
          children: sFi("div", {
            style: {
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              width: "100%"
            },
            children: [t.isBeingEdited ? mk(lpw, {
              model: t,
              runtime: e
            }) : mk("div", {
              className: `composer-human-message${t.isStandalone ? " standalone-glass" : ""}${t.cloudReadonlyStandalone ? " cloud-readonly" : ""}${t.simulatedAction !== void 0 ? " unclickable" : ""}${r ? " restore-hovering" : ""}${K ? ` ${K}` : ""}`,
              "data-connected-above": n?.above ? "" : void 0,
              "data-connected-below": n?.below ? "" : void 0,
              onClick: $,
              onContextMenu: H,
              ref: S,
              style: {
                backgroundColor: t.isStandalone ? void 0 : t.location === "bar" ? "var(--vscode-sideBar-background)" : "color-mix(in srgb, var(--vscode-input-background) 90%, var(--vscode-sideBar-background))",
                border: t.isSelected && !t.isStandalone ? "1px solid var(--vscode-editorLightBulb-foreground)" : void 0,
                minWidth: A ? `min(${lxa}px, 100%)` : void 0,
                cursor: t.simulatedAction !== void 0 ? "default" : t.cloudReadonlyStandalone ? "text" : t.disableResubmits ? "default" : "pointer"
              },
              children: sFi("div", {
                className: "composer-human-message-content",
                "data-standalone": t.isStandalone ? "true" : void 0,
                style: {
                  ...(t.isStandalone && t.filledBubble ? Ldv : void 0),
                  fontSize: "var(--conversation-text-font-size, 14px)",
                  lineHeight: eqt
                },
                children: [t.senderAttribution !== void 0 && mk(sxa, {
                  sender: t.senderAttribution
                }), mk(Epw, {
                  actions: p,
                  images: t.images,
                  videos: t.videos
                }), t.slackThreads.length > 0 && mk("div", {
                  children: t.slackThreads.map(X => mk("div", {
                    children: mk("div", {
                      className: "composer-slack-thread",
                      children: X.lines.map(ee => mk("div", {
                        children: ee.text
                      }, ee.key))
                    })
                  }, X.key))
                }), sFi("div", {
                  className: "composer-human-message-body flex w-full justify-between box-border gap-2.5 items-center",
                  children: [mk("div", {
                    className: "human-message-inline-body min-w-0 h-min",
                    ref: k,
                    children: mk(kpw, {
                      model: {
                        ...t,
                        bodyExpanded: y
                      },
                      runtime: e
                    })
                  }), (t.showStopButton || t.showRestoreButton) && mk(wpw, {
                    model: t,
                    onRestoreHoverChange: s,
                    runtime: e
                  })]
                })]
              })
            }), t.showCheckedOutChip && !I && mk(Ndv, {
              placement: "below",
              runtime: e
            }), t.showGlassPromptContextMenu && u && mk(KNi, {
              onOpenChange: X => {
                X || c(null);
              },
              open: l
            })]
          })
        }), sFi("div", {
          className: "human-execution-message-bottom",
          style: _pw(t, e.inputs.isGlass),
          children: [t.todoSummary === void 0 ? mk("div", {
            "aria-hidden": "true",
            style: {
              height: "2px",
              opacity: 0
            }
          }) : mk(Mpp, {
            anchorRef: t.isBeingEdited ? w : S,
            connectedBelow: t.inProjectBubbleLane && n?.below === !0,
            filled: t.filledBubble && !t.isBeingEdited,
            hug: A,
            summary: t.todoSummary
          }), mk("div", {
            className: "composer-fade-overlay",
            style: {
              opacity: t.isSticky ? 1 : 0
            }
          })]
        })]
      })
    })
  });
}
function Tpw({
  descriptor: t,
  invalidation: e,
  row: n,
  runtime: i
}) {
  const r = n.sourceIds[0] ?? "",
    s = Mdv(() => ({
      runtime: i.inputs,
      bubbleId: r
    }), [r, i.inputs]),
    o = O2(s, Ttw);
  return mk(Cpw, {
    connections: t.humanBubbleConnections,
    invalidation: e,
    model: o,
    runtime: i
  });
}
function Epw({
  actions: t,
  images: e,
  videos: n
}) {
  const i = Mdv(() => [...e.map((r, s) => ({
    kind: "image",
    id: r.uuid || `${r.path}:${s}`,
    ...(r.path ? {
      src: SPn(r.path, r.loadedAt)
    } : {}),
    ...(r.dimension ? {
      width: r.dimension.width,
      height: r.dimension.height
    } : {})
  })), ...n.map(r => ({
    kind: "video",
    id: r.id,
    ...(r.path ? {
      src: SPn(r.path, r.loadedAt)
    } : {})
  }))], [e, n]);
  return i.length === 0 ? null : mk(rxa, {
    attachments: i,
    onOpen: r => {
      if (r < e.length) {
        t.openImageViewer(e, r);
        return;
      }
      const s = n[r - e.length];
      s !== void 0 && t.openVideo(s);
    }
  });
}
var rAs,
  Ldv,
  Ipw = L({
    "ComposerHumanRowDisplay.react.js"() {
      "use strict";

      E(), Rt(), qn(), CR(), Ve(), LJ(), I3n(), p5(), Nc(), sRt(), LC(), Bg(), Bew(), RZg(), Uew(), UEt(), pAt(), qZg(), Itw(), zZg(), Dtw(), cpw(), Adv(), wut(), Cut(), ppw(), Pdv(), Edv(), EQg(), rAs = "2px", Ldv = {
        "--composer-human-message-content-padding-block": dwe.paddingBlock,
        "--composer-human-message-content-padding-inline": dwe.paddingInline,
        "--composer-human-message-content-padding": `${dwe.paddingBlock} ${dwe.paddingInline}`
      };
    }
  });
function Odv(t) {
  const e = t?.sender;
  if (e?.kind !== eoi.MAIN_BOT) return;
  const n = e.displayName.trim();
  return n.length === 0 ? void 0 : n;
}
var xpw = L({
  "composerMainBotSender.js"() {
    "use strict";

    E(), Su();
  }
});
import { useMemo as Apw } from "./react-runtime/react/esm-index-production.js";
import { jsx as xVl } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Rpw({
  row: t,
  composerDataHandle: e,
  composerDataService: n,
  children: i
}) {
  const r = t.sourceIds[0],
    s = Apw(() => r === void 0 ? void 0 : {
      bubbleId: r,
      composerDataHandle: e,
      composerDataService: n
    }, [r, e, n]),
    o = O2(s, Ppw);
  return s === void 0 || o === void 0 ? i : xVl(Dpw, {
    host: s
  });
}
function Ppw(t) {
  return t === void 0 ? void 0 : Odv(t.composerDataService.getComposerBubble(t.composerDataHandle, t.bubbleId));
}
function Mpw(t) {
  const e = t.composerDataService.getComposerBubble(t.composerDataHandle, t.bubbleId),
    n = Odv(e);
  return n === void 0 ? void 0 : {
    name: n,
    text: e?.text ?? ""
  };
}
function Dpw({
  host: t
}) {
  const e = O2(t, Mpw);
  return xVl("div", {
    style: Fdv,
    children: xVl(Avi, {
      agentName: e?.name ?? "",
      toolCase: "agentUpdateNotification",
      loading: !1,
      message: e?.text
    })
  });
}
var Fdv,
  Npw = L({
    "composerMainBotSenderRow.react.js"() {
      "use strict";

      E(), Rt(), p5(), xpw(), Fdv = {
        paddingInline: "var(--conversation-text-inset, 0px)",
        marginInline: "var(--conversation-glass-corner-rule, 0px)",
        minWidth: 0
      };
    }
  });
function bOn(t) {
  const e = t?.trim();
  if (!(e === void 0 || e.length === 0)) return e;
}
function Lpw(t) {
  return bOn(t?.buildId) !== void 0;
}
function Bdv(t) {
  if (t === void 0 || Lpw(t)) return;
  const e = t.defaultImageFallback;
  switch (t.resolution) {
    case JEn.NO_FINISHED_BUILDS:
      return {
        prefix: "no ",
        suffix: " yet",
        usedDefaultImage: e
      };
    case JEn.NO_HEALTHY_BUILDS:
      return {
        prefix: "no healthy ",
        suffix: "",
        usedDefaultImage: e
      };
    case JEn.RESOLVED:
    case JEn.UNSPECIFIED:
      return;
    default:
      return;
  }
}
function Opw(t) {
  return bOn(t.environmentName);
}
function Udv(t) {
  const e = t.trim();
  return e.length > 0 && e !== Ydv;
}
function jdv(t) {
  return t.replace(/\/+$/, "");
}
function Fpw(t) {
  const e = encodeURIComponent(t.environmentPublicId.trim());
  return `${jdv(t.websiteUrl)}/dashboard/cloud-agents/environments/e/${e}`;
}
function Bpw(t) {
  const e = encodeURIComponent(t.buildId.trim());
  return `${jdv(t.websiteUrl)}/dashboard/cloud-agents/builds/${e}`;
}
function Upw(t) {
  return `${t.environmentHref}#builds`;
}
function jpw(t) {
  if (t.summary.sourceKind === cPe.REQUEST_OVERRIDE) return;
  const e = bOn(t.summary.environmentPublicId);
  if (e !== void 0) return Fpw({
    websiteUrl: t.websiteUrl,
    environmentPublicId: e
  });
}
function $pw(t) {
  const e = bOn(t.usedEnvironmentBuild?.bootInfo?.buildId);
  if (!(e === void 0 || !Udv(e))) return Bpw({
    websiteUrl: t.websiteUrl,
    buildId: e
  });
}
function Hpw(t) {
  if (t.environmentHref !== void 0) return Upw({
    environmentHref: t.environmentHref
  });
}
function Wpw(t) {
  const e = jpw({
      websiteUrl: t.websiteUrl,
      summary: t.summary
    }),
    n = t.usedEnvironmentBuild?.bootInfo,
    i = $pw({
      websiteUrl: t.websiteUrl,
      usedEnvironmentBuild: t.usedEnvironmentBuild
    }),
    r = Bdv(n);
  return {
    namedTitle: Opw(t.summary),
    environmentHref: e,
    buildHref: i,
    noBuildSummary: r,
    environmentBuildsHref: r === void 0 ? void 0 : Hpw({
      environmentHref: e
    })
  };
}
function Gpw(t) {
  return t.environmentHref !== void 0 || t.buildHref !== void 0 || t.noBuildSummary !== void 0;
}
function $dv(t) {
  const e = t.fields?.usedEnvironmentVersion;
  if (e === void 0 || e.environmentJsonEffectivelyEmpty) return;
  const n = Wpw({
    websiteUrl: t.websiteUrl,
    summary: e,
    usedEnvironmentBuild: t.fields?.usedEnvironmentBuild
  });
  return Gpw(n) ? n : void 0;
}
function Hdv(t) {
  return {
    usedEnvironmentVersion: t?.usedEnvironmentVersion,
    usedEnvironmentBuild: t?.usedEnvironmentBuild,
    startupWarnings: t?.startupWarnings
  };
}
function Wdv(t) {
  return (t?.startupWarnings ?? []).flatMap(e => {
    const n = bOn(e.userFacingMessage);
    return n === void 0 ? [] : [n];
  });
}
function qpw(t) {
  return Hdv(t?.bc);
}
function zpw(t) {
  const e = t.nowMs ?? Date.now,
    n = new Map();
  return {
    getCachedDetails: async i => qpw(await t.getCachedDetails(i, {
      skipDetailedDiff: !0
    })),
    getLiveDetails: i => {
      const r = n.get(i);
      if (r !== void 0 && e() - r.atMs < Xdv) return r.fields;
      const s = t.getLiveDetails(i).then(Hdv);
      return n.set(i, {
        atMs: e(),
        fields: s
      }), s.catch(() => {
        n.get(i)?.fields === s && n.delete(i);
      }), s;
    }
  };
}
function Gdv(t) {
  return t.isKilled || t.waterfallComplete || t.status === Io.FINISHED || t.status === Io.ERROR || t.status === Io.EXPIRED ? !0 : t.status === Io.RUNNING && t.hasStartedVm;
}
function Vpw(t) {
  const e = bOn(t?.bootInfo?.buildId);
  return e !== void 0 && Udv(e);
}
function Kpw(t) {
  return Bdv(t?.bootInfo) !== void 0;
}
function qdv(t) {
  const e = t.fields;
  return e?.usedEnvironmentVersion === void 0 ? !1 : Vpw(e.usedEnvironmentBuild) || Kpw(e.usedEnvironmentBuild);
}
function zdv(t) {
  return t?.usedEnvironmentBuild?.bootInfo?.defaultImageFallback === !0 && (t.startupWarnings?.length ?? 0) === 0;
}
function Ypw(t) {
  return qdv({
    fields: t.fields
  }) ? t.warningMayStillChange && zdv(t.fields) : !0;
}
async function Vdv(t) {
  const e = await t.loader.getCachedDetails(t.bcId);
  if (!Ypw({
    fields: e,
    warningMayStillChange: t.warningMayStillChange === !0
  })) return e;
  try {
    return await t.loader.getLiveDetails(t.bcId);
  } catch {
    return t.previous ?? e;
  }
}
function Kdv(t) {
  return t.isKilled || t.waterfallComplete || t.status !== void 0;
}
function AVl(t) {
  const e = t.postSettleGraceMs ?? 3e4,
    n = t.nowMs ?? Date.now();
  if (t.warningMayStillChange === !0 && zdv(t.fields) && t.liveReadTriggeredAtMs !== void 0 && n - t.liveReadTriggeredAtMs < e) return !0;
  if (qdv({
    fields: t.fields
  }) || t.isSetupStatusKnown === !1 && t.isSetupSettled !== !0) return !1;
  if (t.isSetupSettled !== !0) return !0;
  const i = t.setupSettledAtMs;
  return i === void 0 ? !1 : n - i < e;
}
var Ydv,
  Xdv,
  sAs = L({
    "cloudAgentUsedEnvironment.js"() {
      "use strict";

      E(), Hu(), eIn(), Ydv = "agent-pod-fork", Xdv = 1500;
    }
  });
import { useEffect as Qdv, useMemo as Xpw, useRef as wRt, useState as Zdv } from "./react-runtime/react/esm-index-production.js";