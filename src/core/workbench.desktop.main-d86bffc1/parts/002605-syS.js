function syS(e, t, n, i) {
  const r = etn(void 0);
  bca(() => {
    const s = e.current;
    if (!t || s === null) return;
    const o = c => {
      if (!Number.isFinite(c)) return;
      const l = r.current;
      l !== void 0 && Math.abs(c - l) <= 1 || (r.current = c, i?.invalidateRowsForBubble(n, "hydration"));
    };
    o(s.getBoundingClientRect().height);
    const a = new (Ii(s).ResizeObserver)(c => {
      const l = c[c.length - 1];
      l !== void 0 && o(l.borderBoxSize[0]?.blockSize ?? l.target.getBoundingClientRect().height);
    });
    return a.observe(s), () => a.disconnect();
  }, [n, e, t, i]);
}
function Plm({
  children: e
}) {
  return Zb("div", {
    style: {
      paddingInline: "var(--conversation-text-inset, 0px)"
    },
    children: e
  });
}
function oyS({
  children: e,
  expanded: t = !1
}) {
  const n = etn(null),
    [i, r] = PAt(!1);
  bca(() => {
    if (t) return;
    const a = n.current;
    if (a === null) return;
    const c = Ii(a),
      l = new on(),
      u = () => {
        r(a.scrollHeight > a.clientHeight);
      },
      h = () => {
        l.value = BF(() => {
          u();
        }, void 0, c);
      },
      p = new c.ResizeObserver(h);
    return p.observe(a), h(), () => {
      l.dispose(), p.disconnect();
    };
  }, [t]);
  const s = !t && i,
    o = s ? `linear-gradient(to bottom, black calc(100% - ${zBu}), transparent 100%)` : "none";
  return Zb("div", {
    ref: n,
    style: t ? {
      overflow: "visible"
    } : {
      maxHeight: s ? `calc(${YYs} + ${ida} + ${hLn})` : YYs,
      boxSizing: "border-box",
      overflow: "hidden",
      WebkitMaskImage: o,
      maskImage: o,
      paddingTop: s ? ida : void 0,
      marginTop: s ? `calc(-1 * ${ida})` : void 0,
      paddingBottom: s ? hLn : void 0,
      marginBottom: s ? `calc(-1 * ${hLn})` : void 0
    },
    children: e
  });
}
function ayS({
  parts: e,
  openSlackUserMention: t
}) {
  return Zb("div", {
    className: "aislash-editor-input-readonly",
    style: {
      resize: "none",
      gridArea: "1 / 1 / 1 / 1",
      overflow: "hidden",
      lineHeight: Xkt,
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
    children: Zb("p", {
      dir: "auto",
      style: {
        margin: 0,
        lineHeight: "inherit"
      },
      children: Zb("span", {
        "data-lexical-text": "true",
        children: e.map((n, i) => n.kind === "text" ? n.text : Zb(srS, {
          label: n.label,
          link: n.link,
          openSlackUserMention: t
        }, i))
      })
    })
  });
}
function cyS({
  model: e,
  runtime: t
}) {
  const {
      actions: n
    } = t,
    i = LVn((u, h) => {
      u.preventDefault(), u.stopPropagation(), n.openHumanMessageLink(w_p(u), h);
    }, [n]),
    r = LVn(u => n.onCommandChipClick(u), [n]),
    s = LVn((u, h) => n.onMentionChipAction(u, h), [n]),
    {
      onFileReferenceContextMenu: o,
      onLinkTargetContextMenu: a
    } = HE(),
    c = LVn((u, h, p) => {
      const g = () => n.onMentionChipAction(h.action, {
          metaKey: !1,
          ctrlKey: !1
        }),
        f = t3y(h.action);
      return f !== void 0 ? o === void 0 ? !1 : (o(u, f, g), !0) : a?.(u, {
        kind: "mention",
        attrs: p,
        open: h.action.kind === "noop" ? void 0 : g
      }) === !0;
    }, [n, o, a]);
  if (e.simulatedAction !== void 0) {
    const u = n.openHumanMessageLink;
    return Zb(QbS, {
      action: e.simulatedAction,
      onOpenHref: u
    });
  }
  if (e.body.kind === "placeholder") return Zb("div", {
    className: "aislash-editor-placeholder",
    style: {
      pointerEvents: "none",
      userSelect: "none",
      color: "var(--cursor-text-quaternary)",
      fontSize: "var(--conversation-text-font-size)",
      lineHeight: Xkt
    },
    children: e.body.text
  });
  const l = e.body.kind === "tiptap" ? Zb("div", {
    className: "aislash-editor-input-readonly",
    style: {
      resize: "none",
      lineHeight: Xkt,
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
    children: Zb(w3s, {
      content: e.body.content,
      editorClassName: "composer-human-tiptap-readonly-editor",
      isCommandChipClickable: n.isCommandChipClickable,
      mentionChipResolve: n.mentionChipResolve,
      onCommandChipClick: r,
      onLinkClick: i,
      onMentionChipAction: s,
      onMentionChipContextMenu: c,
      wrapMentionChip: irS
    })
  }) : Zb(ayS, {
    parts: e.body.parts,
    openSlackUserMention: n.openSlackUserMention
  });
  return Zb(oyS, {
    expanded: e.bodyExpanded,
    children: l
  });
}
function lyS({
  model: e,
  onRestoreHoverChange: t,
  runtime: n
}) {
  const [i, r] = PAt(!1),
    s = n.inputs.isGlass,
    o = e.showStopButton,
    a = o && s,
    c = o ? `Stop ${e.stopKeybinding ?? ""}`.trimEnd() : "Restore Checkpoint",
    l = LVn(h => {
      if (h.stopPropagation(), h.nativeEvent.stopImmediatePropagation(), o) {
        n.actions.stopGenerating();
        return;
      }
      r(!0), n.actions.revertToCheckpoint(e.bubbleId).finally(() => r(!1));
    }, [e.bubbleId, n.actions, o]);
  return Zb("div", {
    className: a ? "human-message-action-slot flex h-6 w-6 shrink-0 items-end justify-end self-end relative" : "human-message-action-slot flex flex-col justify-end self-end w-5 shrink-0 items-end relative",
    "data-reverting": i ? "" : void 0,
    children: i ? Zb(xx, {
      indeterminate: !0,
      size: "sm",
      variant: "ring"
    }) : a ? Zb(Dlm, {
      onClick: () => n.actions.stopGenerating(),
      shortcut: e.stopKeybinding
    }) : Zb(Zh, {
      content: c,
      children: Zb("div", {
        className: `anysphere-icon-button bg-[transparent] border-none text-[var(--cursor-text-primary)] flex w-4 items-center justify-center ${o ? "leading-[17px] px-1.5 h-[26px] box-border shrink-0 stop-button" : "box-border shrink-0 hover:bg-[var(--vscode-toolbar-hoverBackground)] rounded-[5px] !w-[20px] !h-[20px] restore-button"}`,
        "data-variant": o ? "background" : void 0,
        onClick: l,
        onMouseEnter: () => t(!0),
        onMouseLeave: () => t(!1),
        style: {
          width: "20px",
          height: "20px"
        },
        children: Zb("span", {
          className: `codicon ${o ? "codicon-debug-stop" : "codicon-restore"} !text-[16px]`
        })
      })
    })
  });
}
function Llm({
  placement: e,
  runtime: t
}) {
  const [n, i] = PAt(!1);
  return Zb(Zh, {
    content: "Restore edits to the latest checkpoint",
    children: Zb("div", {
      className: "opacity-60 hover:opacity-100 cursor-pointer transition-opacity duration-100",
      onClick: () => {
        n || (i(!0), t.actions.checkoutToLatest().finally(() => i(!1)));
      },
      style: {
        alignSelf: e === "above" ? "flex-end" : void 0,
        marginBottom: e === "above" ? "6px" : void 0,
        marginTop: e === "below" ? "6px" : void 0,
        padding: "0px 8px"
      },
      children: Zb(r0, {
        action: "Redo checkpoint",
        loading: n
      })
    })
  });
}
function uyS({
  model: e,
  runtime: t,
  connections: n,
  invalidation: i
}) {
  const [r, s] = PAt(!1),
    [o, a] = PAt(!1),
    [c, l] = PAt(null),
    [u, h] = PAt(!1),
    p = e.state === "placeholder",
    {
      actions: g
    } = t,
    {
      onLinkTargetContextMenu: f
    } = HE(),
    v = b0(lpr),
    b = xtS(),
    y = e.body.kind === "plain" ? e.body.text : void 0;
  bca(() => {
    y !== void 0 && b();
  }, [y, e.bubbleId, e.showRestoreButton, e.showStopButton, b]), miS(() => {
    p && g.onPlaceholderDisplayed(e.bubbleId);
  }, [g, p, e.bubbleId]);
  const w = e.bodyExpanded || e.isSubagent && o,
    E = etn(null),
    x = etn(null),
    A = etn(null),
    M = e.body.kind === "tiptap" ? e.body.content : e.body.text;
  nyS({
    bubbleRef: E,
    bodyRef: x,
    enabled: e.inProjectBubbleLane && !e.isBeingEdited && e.images.length === 0 && e.videos.length === 0 && e.slackThreads.length === 0,
    remeasureKey: `${w}|${e.showStopButton}|${e.showRestoreButton}|${e.isStandalone}|${e.body.kind}|${M}|${e.isBeingEdited}`
  });
  const D = e.todoAdjacentLayout,
    L = e.inProjectBubbleLane && !e.isBeingEdited && e.todoSummary !== void 0,
    O = etn(null),
    F = e.slackDisplay !== void 0 && !e.hiddenSimulated && !e.hideHumanMessages;
  if (syS(O, F, e.bubbleId, i), e.state === "placeholder") return Zb(Plm, {
    children: Zb("div", {
      "aria-hidden": "true",
      style: {
        height: "20px"
      }
    })
  });
  if (e.state === "failed") return Zb(Plm, {
    children: Zb("div", {
      className: "opacity-50 text-xs py-1",
      children: "Unable to load this step."
    })
  });
  const H = e.hiddenSimulated || e.hideHumanMessages,
    B = AJd({
      composerId: t.inputs.composerDataHandle().composerId,
      bubbleId: e.bubbleId
    });
  if (e.slackDisplay?.kind === "subscription-event") {
    const ee = e.slackDisplay.event,
      ne = g.openSubscriptionEventUrl,
      oe = f === void 0 ? void 0 : (le, ue) => f(le.nativeEvent, {
        kind: "url",
        href: ue,
        open: () => ne(ue)
      }),
      ce = le => {
        const ue = ee.url;
        le.key !== "Enter" || ue === void 0 || (le.stopPropagation(), le.target === le.currentTarget && (le.preventDefault(), ne(ue)));
      };
    return Zb("div", {
      className: "relative composer-rendered-message hide-if-empty composer-message-blur",
      "data-message-id": e.bubbleId,
      "data-message-index": e.messageIndex,
      "data-message-kind": "human",
      "data-message-role": "human",
      "data-server-bubble-id": e.serverBubbleId ?? void 0,
      id: B,
      onKeyDown: ce,
      ref: O,
      style: {
        display: H ? "none" : void 0
      },
      tabIndex: 0,
      children: Zb(giS, {
        events: [ee],
        onOpenUrl: ne,
        onUrlContextMenu: oe
      })
    });
  }
  const G = e.state === "suppressed",
    j = e.planExecution,
    q = ee => {
      if (cu(ee.target) && ee.target.closest("a[href]") !== null) return;
      const ne = Ii(ee.currentTarget).getSelection();
      if (!erS(ee, ne)) switch (e.clickAction) {
        case "select":
          {
            g.selectBubble(e.bubbleId), a(!1);
            return;
          }
        case "expand":
          {
            a(oe => !oe);
            return;
          }
        case "revert-after-checkout":
          {
            ee.stopPropagation(), g.revertToCheckpoint(e.bubbleId);
            return;
          }
        case "edit":
          {
            g.startEditing(e.bubbleId, e.isPlanMode);
            return;
          }
        case "none":
          return;
        default:
          {
            const oe = e.clickAction;
            throw new Error(`Unhandled click action: ${oe}`);
          }
      }
    },
    z = ee => {
      const ne = ee.currentTarget,
        oe = Ii(ne);
      if (!e.showGlassPromptContextMenu || Tnm(ee.target, oe) !== void 0) return;
      ee.preventDefault(), ee.stopPropagation();
      const ce = oe.getSelection();
      let le = "";
      if (ce && ce.rangeCount > 0) {
        const ue = ce.getRangeAt(0);
        ne.contains(ue.commonAncestorContainer) && (le = ce.toString().trim());
      }
      h(!0), l({
        point: {
          x: ee.clientX,
          y: ee.clientY
        },
        ariaLabel: "Prompt actions",
        sections: g.buildGlassPromptMenuSections(e.bubbleId, le, v)
      });
    },
    Y = {};
  for (const [ee, ne] of Object.entries(e.humanMessageStyle ?? {})) {
    const oe = ee.replace(/-([a-z])/g, (ce, le) => le.toUpperCase());
    Y[oe] = ne;
  }
  const Z = {
      display: H ? "none" : "block",
      outline: "none",
      paddingTop: !e.hiddenSimulated && e.simulatedAction === void 0 && e.location === "editor" ? "var(--conversation-editor-message-top-inset, 10px)" : "0px",
      paddingBottom: "0px",
      backgroundColor: "var(--composer-pane-background)",
      opacity: 1,
      pointerEvents: e.pointerEventsNone ? "none" : void 0,
      ...Y,
      ...(e.stickyEnabled ? {
        zIndex: e.stickyExempt ? void 0 : MMo
      } : {
        position: "relative"
      })
    },
    X = e.isStandalone ? vVf({
      interactive: e.simulatedAction === void 0 && !r,
      connectedAbove: e.inProjectBubbleLane && n?.above === !0,
      connectedBelow: e.inProjectBubbleLane && n?.below === !0,
      filled: e.filledBubble
    }).className : "",
    K = g.redoPlanExecution,
    Q = () => j ? g.revertPlanExecution(e.bubbleId, j.planUri) : Promise.resolve(),
    te = g.stopGenerating;
  return Zb("div", {
    className: `relative composer-rendered-message hide-if-empty composer-message-blur${e.dimmed ? " human-dimmed" : ""}`,
    "data-message-id": e.bubbleId,
    "data-message-index": e.messageIndex,
    "data-message-kind": "human",
    "data-message-role": "human",
    "data-server-bubble-id": e.serverBubbleId ?? void 0,
    id: B,
    style: Z,
    tabIndex: -1,
    children: !G && j ? Zb(XbS, {
      isGlass: t.inputs.isGlass,
      isSticky: e.isSticky,
      isSubagent: e.isSubagent,
      loadTitle: t.actions.loadPlanExecutionTitle,
      onRedo: K,
      onRestore: Q,
      onStop: te,
      plan: j,
      showRestoreButton: e.showRestoreButton,
      showStopButton: e.showStopButton,
      stopKeybinding: e.stopKeybinding
    }) : G ? null : Zb("div", {
      style: {
        backgroundColor: "transparent"
      },
      children: fqn("div", {
        className: "human-message-with-todos-wrapper",
        children: [e.showCheckedOutChip && D && Zb(Llm, {
          placement: "above",
          runtime: t
        }), Zb("div", {
          className: "composer-human-message-container human-execution-message-top",
          onClick: ee => {
            ee.stopPropagation(), ee.nativeEvent.stopImmediatePropagation();
          },
          ref: A,
          style: {
            display: "flex",
            alignItems: "flex-start",
            gap: "8px",
            backgroundColor: "color-mix(in srgb, var(--vscode-sideBar-background) 60%, transparent)",
            outline: "none",
            borderRadius: "var(--conversation-surface-border-radius)",
            position: e.isBeingEdited ? "relative" : void 0,
            zIndex: e.isBeingEdited ? MMo : void 0
          },
          children: fqn("div", {
            style: {
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              width: "100%"
            },
            children: [e.isBeingEdited ? Zb(KbS, {
              model: e,
              runtime: t
            }) : Zb("div", {
              className: `composer-human-message${e.isStandalone ? " standalone-glass" : ""}${e.cloudReadonlyStandalone ? " cloud-readonly" : ""}${e.simulatedAction !== void 0 ? " unclickable" : ""}${r ? " restore-hovering" : ""}${X ? ` ${X}` : ""}`,
              "data-connected-above": n?.above ? "" : void 0,
              "data-connected-below": n?.below ? "" : void 0,
              onClick: q,
              onContextMenu: z,
              ref: E,
              style: {
                backgroundColor: e.isStandalone ? void 0 : e.location === "bar" ? "var(--vscode-sideBar-background)" : "color-mix(in srgb, var(--vscode-input-background) 90%, var(--vscode-sideBar-background))",
                border: e.isSelected && !e.isStandalone ? "1px solid var(--vscode-editorLightBulb-foreground)" : void 0,
                minWidth: L ? `min(${Cau}px, 100%)` : void 0,
                cursor: e.simulatedAction !== void 0 ? "default" : e.cloudReadonlyStandalone ? "text" : e.disableResubmits ? "default" : "pointer"
              },
              children: fqn("div", {
                className: "composer-human-message-content",
                "data-standalone": e.isStandalone ? "true" : void 0,
                style: {
                  ...(e.isStandalone && e.filledBubble ? iyS : void 0),
                  fontSize: "var(--conversation-text-font-size, 14px)",
                  lineHeight: Xkt
                },
                children: [e.senderAttribution !== void 0 && Zb(bau, {
                  sender: e.senderAttribution
                }), Zb(hyS, {
                  actions: g,
                  images: e.images,
                  videos: e.videos
                }), e.slackThreads.length > 0 && Zb("div", {
                  children: e.slackThreads.map(ee => Zb("div", {
                    children: Zb("div", {
                      className: "composer-slack-thread",
                      children: ee.lines.map(ne => Zb("div", {
                        children: ne.text
                      }, ne.key))
                    })
                  }, ee.key))
                }), fqn("div", {
                  className: "composer-human-message-body flex w-full justify-between box-border gap-2.5 items-center",
                  children: [Zb("div", {
                    className: "human-message-inline-body min-w-0 h-min",
                    ref: x,
                    children: Zb(cyS, {
                      model: {
                        ...e,
                        bodyExpanded: w
                      },
                      runtime: t
                    })
                  }), (e.showStopButton || e.showRestoreButton) && Zb(lyS, {
                    model: e,
                    onRestoreHoverChange: s,
                    runtime: t
                  })]
                })]
              })
            }), e.showCheckedOutChip && !D && Zb(Llm, {
              placement: "below",
              runtime: t
            }), e.showGlassPromptContextMenu && u && Zb(Pjn, {
              onOpenChange: ee => {
                ee || l(null);
              },
              open: c
            })]
          })
        }), fqn("div", {
          className: "human-execution-message-bottom",
          style: ryS(e, t.inputs.isGlass),
          children: [e.todoSummary === void 0 ? Zb("div", {
            "aria-hidden": "true",
            style: {
              height: "2px",
              opacity: 0
            }
          }) : Zb(piv, {
            anchorRef: e.isBeingEdited ? A : E,
            connectedBelow: e.inProjectBubbleLane && n?.below === !0,
            filled: e.filledBubble && !e.isBeingEdited,
            hug: L,
            summary: e.todoSummary
          }), Zb("div", {
            className: "composer-fade-overlay",
            style: {
              opacity: e.isSticky ? 1 : 0
            }
          })]
        })]
      })
    })
  });
}
function dyS({
  descriptor: e,
  invalidation: t,
  row: n,
  runtime: i
}) {
  const r = n.sourceIds[0] ?? "",
    s = Jim(() => ({
      runtime: i.inputs,
      bubbleId: r
    }), [r, i.inputs]),
    o = nce(s, JiS);
  return Zb(uyS, {
    connections: e.humanBubbleConnections,
    invalidation: t,
    model: o,
    runtime: i
  });
}
function hyS({
  actions: e,
  images: t,
  videos: n
}) {
  const i = Jim(() => [...t.map((r, s) => ({
    kind: "image",
    id: r.uuid || `${r.path}:${s}`,
    ...(r.path ? {
      src: vYt(r.path, r.loadedAt)
    } : {}),
    ...(r.dimension ? {
      width: r.dimension.width,
      height: r.dimension.height
    } : {})
  })), ...n.map(r => ({
    kind: "video",
    id: r.id,
    ...(r.path ? {
      src: vYt(r.path, r.loadedAt)
    } : {})
  }))], [t, n]);
  return i.length === 0 ? null : Zb(fau, {
    attachments: i,
    onOpen: r => {
      if (r < t.length) {
        e.openImageViewer(t, r);
        return;
      }
      const s = n[r - t.length];
      s !== void 0 && e.openVideo(s);
    }
  });
}
I(), mi();
import { useMemo as pyS } from "./react-runtime/react/esm-index-production.js";
I(), Md();
function Nlm(e) {
  const t = e?.sender;
  if (t?.kind !== Ceo.MAIN_BOT) return;
  const n = t.displayName.trim();
  return n.length === 0 ? void 0 : n;
}
import { jsx as rda } from "./react-runtime/react/esm-jsx-runtime-production.js";
function myS({
  row: e,
  composerDataHandle: t,
  composerDataService: n,
  children: i
}) {
  const r = e.sourceIds[0],
    s = pyS(() => r === void 0 ? void 0 : {
      bubbleId: r,
      composerDataHandle: t,
      composerDataService: n
    }, [r, t, n]),
    o = nce(s, gyS);
  return s === void 0 || o === void 0 ? i : rda(vyS, {
    host: s
  });
}
function gyS(e) {
  return e === void 0 ? void 0 : Nlm(e.composerDataService.getComposerBubble(e.composerDataHandle, e.bubbleId));
}
function fyS(e) {
  const t = e.composerDataService.getComposerBubble(e.composerDataHandle, e.bubbleId),
    n = Nlm(t);
  return n === void 0 ? void 0 : {
    name: n,
    text: t?.text ?? ""
  };
}
function vyS({
  host: e
}) {
  const t = nce(e, fyS);
  return rda("div", {
    style: _yS,
    children: rda(WNs, {
      agentName: t?.name ?? "",
      toolCase: "agentUpdateNotification",
      loading: !1,
      message: t?.text
    })
  });
}
var _yS = {
  paddingInline: "var(--conversation-text-inset, 0px)",
  marginInline: "var(--conversation-glass-corner-rule, 0px)",
  minWidth: 0
};
I(), a_(), mi(), ti(), Jt(), Nu(), Il(), Rp(), yst();
import { useEffect as Olm, useMemo as vqn, useRef as byS, useState as GAt } from "./react-runtime/react/esm-index-production.js";
I(), ro();
import { useEffect as Flm, useMemo as yyS, useRef as Rat, useState as Blm } from "./react-runtime/react/esm-index-production.js";
I(), Rp(), zGt();
function vtn(e) {
  const t = e?.trim();
  if (!(t === void 0 || t.length === 0)) return t;
}
var SyS = "agent-pod-fork";
function kyS(e) {
  return vtn(e?.buildId) !== void 0;
}
function Ulm(e) {
  if (e === void 0 || kyS(e)) return;
  const t = e.defaultImageFallback;
  switch (e.resolution) {
    case qGt.NO_FINISHED_BUILDS:
      return {
        prefix: "no ",
        suffix: " yet",
        usedDefaultImage: t
      };
    case qGt.NO_HEALTHY_BUILDS:
      return {
        prefix: "no healthy ",
        suffix: "",
        usedDefaultImage: t
      };
    case qGt.RESOLVED:
    case qGt.UNSPECIFIED:
      return;
    default:
      return;
  }
}
function wyS(e) {
  return vtn(e.environmentName);
}
function $lm(e) {
  const t = e.trim();
  return t.length > 0 && t !== SyS;
}
function Hlm(e) {
  return e.replace(/\/+$/, "");
}
function CyS(e) {
  const t = encodeURIComponent(e.environmentPublicId.trim());
  return `${Hlm(e.websiteUrl)}/dashboard/cloud-agents/environments/e/${t}`;
}
function TyS(e) {
  const t = encodeURIComponent(e.buildId.trim());
  return `${Hlm(e.websiteUrl)}/dashboard/cloud-agents/builds/${t}`;
}
function EyS(e) {
  return `${e.environmentHref}#builds`;
}
function IyS(e) {
  if (e.summary.sourceKind === OOn.REQUEST_OVERRIDE) return;
  const t = vtn(e.summary.environmentPublicId);
  if (t !== void 0) return CyS({
    websiteUrl: e.websiteUrl,
    environmentPublicId: t
  });
}
function xyS(e) {
  const t = vtn(e.usedEnvironmentBuild?.bootInfo?.buildId);
  if (!(t === void 0 || !$lm(t))) return TyS({
    websiteUrl: e.websiteUrl,
    buildId: t
  });
}
function AyS(e) {
  if (e.environmentHref !== void 0) return EyS({
    environmentHref: e.environmentHref
  });
}
function RyS(e) {
  const t = IyS({
      websiteUrl: e.websiteUrl,
      summary: e.summary
    }),
    n = e.usedEnvironmentBuild?.bootInfo,
    i = xyS({
      websiteUrl: e.websiteUrl,
      usedEnvironmentBuild: e.usedEnvironmentBuild
    }),
    r = Ulm(n);
  return {
    namedTitle: wyS(e.summary),
    environmentHref: t,
    buildHref: i,
    noBuildSummary: r,
    environmentBuildsHref: r === void 0 ? void 0 : AyS({
      environmentHref: t
    })
  };
}
function MyS(e) {
  return e.environmentHref !== void 0 || e.buildHref !== void 0 || e.noBuildSummary !== void 0;
}
function Wlm(e) {
  const t = e.fields?.usedEnvironmentVersion;
  if (t === void 0 || t.environmentJsonEffectivelyEmpty) return;
  const n = RyS({
    websiteUrl: e.websiteUrl,
    summary: t,
    usedEnvironmentBuild: e.fields?.usedEnvironmentBuild
  });
  return MyS(n) ? n : void 0;
}
function Glm(e) {
  return {
    usedEnvironmentVersion: e?.usedEnvironmentVersion,
    usedEnvironmentBuild: e?.usedEnvironmentBuild,
    startupWarnings: e?.startupWarnings
  };
}
function jlm(e) {
  return (e?.startupWarnings ?? []).flatMap(t => {
    const n = vtn(t.userFacingMessage);
    return n === void 0 ? [] : [n];
  });
}
function DyS(e) {
  return Glm(e?.bc);
}
var PyS = 1500;
function LyS(e) {
  const t = e.nowMs ?? Date.now,
    n = new Map();
  return {
    getCachedDetails: async i => DyS(await e.getCachedDetails(i, {
      skipDetailedDiff: !0
    })),
    getLiveDetails: i => {
      const r = n.get(i);
      if (r !== void 0 && t() - r.atMs < PyS) return r.fields;
      const s = e.getLiveDetails(i).then(Glm);
      return n.set(i, {
        atMs: t(),
        fields: s
      }), s.catch(() => {
        n.get(i)?.fields === s && n.delete(i);
      }), s;
    }
  };
}
function Vlm(e) {
  return e.isKilled || e.waterfallComplete || e.status === yo.FINISHED || e.status === yo.ERROR || e.status === yo.EXPIRED ? !0 : e.status === yo.RUNNING && e.hasStartedVm;
}
function NyS(e) {
  const t = vtn(e?.bootInfo?.buildId);
  return t !== void 0 && $lm(t);
}
function OyS(e) {
  return Ulm(e?.bootInfo) !== void 0;
}
function qlm(e) {
  const t = e.fields;
  return t?.usedEnvironmentVersion === void 0 ? !1 : NyS(t.usedEnvironmentBuild) || OyS(t.usedEnvironmentBuild);
}
function zlm(e) {
  return e?.usedEnvironmentBuild?.bootInfo?.defaultImageFallback === !0 && (e.startupWarnings?.length ?? 0) === 0;
}
function FyS(e) {
  return qlm({
    fields: e.fields
  }) ? e.warningMayStillChange && zlm(e.fields) : !0;
}
async function Klm(e) {
  const t = await e.loader.getCachedDetails(e.bcId);
  if (!FyS({
    fields: t,
    warningMayStillChange: e.warningMayStillChange === !0
  })) return t;
  try {
    return await e.loader.getLiveDetails(e.bcId);
  } catch {
    return e.previous ?? t;
  }
}
function Ylm(e) {
  return e.isKilled || e.waterfallComplete || e.status !== void 0;
}
function sda(e) {
  const t = e.postSettleGraceMs ?? 3e4,
    n = e.nowMs ?? Date.now();
  if (e.warningMayStillChange === !0 && zlm(e.fields) && e.liveReadTriggeredAtMs !== void 0 && n - e.liveReadTriggeredAtMs < t) return !0;
  if (qlm({
    fields: e.fields
  }) || e.isSetupStatusKnown === !1 && e.isSetupSettled !== !0) return !1;
  if (e.isSetupSettled !== !0) return !0;
  const i = e.setupSettledAtMs;
  return i === void 0 ? !1 : n - i < t;
}
function ByS(e) {
  const {
      bcId: t,
      isSetupSettled: n,
      isSetupStatusKnown: i,
      warningMayStillChange: r,
      source: s
    } = e,
    o = Rat(!1),
    a = Rat(void 0);
  i && !n ? (o.current = !0, a.current = void 0) : n && o.current && (a.current ??= Date.now());
  const [l, u] = Blm(void 0),
    [h, p] = Blm(0),
    g = Rat(s);
  g.current = s;
  const f = Rat(l);
  f.current = l;
  const v = Rat(n);
  v.current = n;
  const b = Rat(i);
  b.current = i;
  const y = Rat(r);
  y.current = r;
  const w = s?.websiteUrl,
    E = s !== void 0,
    x = Rat(void 0),
    A = [t, E, n, i, w].join("|");
  return x.current?.key !== A && (x.current = {
    key: A,
    atMs: Date.now()
  }), Flm(() => {
    const M = t?.trim(),
      D = g.current;
    if (!D || !M) {
      u(void 0);
      return;
    }
    let L = !1;
    return Klm({
      loader: D.loader,
      bcId: M,
      previous: f.current,
      warningMayStillChange: r
    }).then(O => {
      L || u(O);
    }), () => {
      L = !0;
    };
  }, [t, h, E, n, i, r, w]), Flm(() => {
    if (!E || !sda({
      fields: l,
      isSetupSettled: n,
      isSetupStatusKnown: i,
      setupSettledAtMs: a.current,
      liveReadTriggeredAtMs: x.current?.atMs,
      warningMayStillChange: r
    })) return;
    const M = rn.setInterval(() => {
      if (!sda({
        fields: f.current,
        isSetupSettled: v.current,
        isSetupStatusKnown: b.current,
        setupSettledAtMs: a.current,
        liveReadTriggeredAtMs: x.current?.atMs,
        warningMayStillChange: y.current,
        nowMs: Date.now()
      })) {
        rn.clearInterval(M);
        return;
      }
      p(D => D + 1);
    }, 2e3);
    return () => {
      rn.clearInterval(M);
    };
  }, [l, E, n, i, r]), yyS(() => ({
    environmentLine: w === void 0 ? void 0 : Wlm({
      websiteUrl: w,
      fields: l
    }),
    startupWarnings: jlm(l)
  }), [l, w]);
}
I(), Rp(), lpe();
function Xlm(e) {
  {
    if (!e.bcId) return "not_loaded";
    const n = e.workflowStatus,
      i = e.serverStatus,
      r = e.hasStreamedMessages,
      s = e.hasConversation;
    if (n !== "not_loaded") {
      if (!i) switch (n) {
        case _d.RUNNING:
          return r ? "idle" : "running";
        case _d.WAITING_FOR_BACKGROUND_WORK:
          return "running";
        case _d.NOT_YET_STARTED:
          return "running";
        case _d.IDLE:
          return "idle";
        case _d.ERROR:
          return "error";
        case _d.EXPIRED:
          return "expired";
        case _d.ARCHIVED:
          return "archived";
        case _d.UNSPECIFIED:
          return "not_loaded";
        default:
          return n;
      }
      switch (i) {
        case yo.FINISHED:
          return n === _d.UNSPECIFIED || Pit(n) ? "idle" : _qn(n);
        case yo.CREATING:
          return n === _d.UNSPECIFIED || r ? "running" : _qn(n);
        case yo.RUNNING:
          return n === _d.UNSPECIFIED ? "running" : _qn(n);
        case yo.ERROR:
          switch (n) {
            case _d.ERROR:
            case _d.EXPIRED:
            case _d.ARCHIVED:
              return _qn(n);
            default:
              return "error";
          }
        default:
          return n === _d.UNSPECIFIED ? s === !0 ? "idle" : "not_loaded" : _qn(n);
      }
    }
    if (i !== void 0) switch (i) {
      case yo.RUNNING:
      case yo.CREATING:
        return "running";
      case yo.ERROR:
        return "error";
      case yo.FINISHED:
        return "idle";
      default:
        return s === !0 ? "idle" : "not_loaded";
    }
    return "not_loaded";
  }
}
function UyS(e, t) {
  if (e === void 0) return t === !0 ? "idle" : "not_loaded";
  switch (e) {
    case yo.RUNNING:
    case yo.CREATING:
      return "running";
    case yo.ERROR:
      return "error";
    case yo.FINISHED:
      return "idle";
    case yo.EXPIRED:
      return "expired";
    case yo.UNSPECIFIED:
    default:
      return t === !0 ? "idle" : "not_loaded";
  }
}
function _qn(e) {
  switch (e) {
    case _d.RUNNING:
    case _d.WAITING_FOR_BACKGROUND_WORK:
      return "running";
    case _d.NOT_YET_STARTED:
      return "running";
    case _d.IDLE:
      return "idle";
    case _d.ERROR:
      return "error";
    case _d.EXPIRED:
      return "expired";
    case _d.ARCHIVED:
      return "archived";
    case _d.UNSPECIFIED:
      return "not_loaded";
    default:
      return e;
  }
}
I(), qjt(), Nu(), vji();
function $yS(e) {
  switch (e) {
    case N8e.NO_CONNECTED_WORKERS:
      return "No self-hosted workers connected";
    case N8e.LABEL_MISMATCH:
      return "No self-hosted worker matches the requested labels";
    case N8e.OWNER_FILTERED:
      return "No selected self-hosted worker belongs to this user";
    case N8e.SHARED_ASSIGNMENT_FILTERED:
      return "No matching self-hosted worker is eligible";
    case N8e.ALL_BUSY:
      return "All matching self-hosted workers are busy";
    case N8e.UNSPECIFIED:
    case void 0:
      return;
    default:
      return e;
  }
}
function HyS(e) {
  if (!Number.isFinite(e) || e < 1e3) return;
  if (e < 6e4) return `${(e / 1e3).toFixed(1)}s`;
  const t = Math.round(e / 1e3),
    n = Math.floor(t / 60),
    i = t % 60;
  return `${n}m ${i}s`;
}
function WyS(e, t, n) {
  if (e === "waitingForWorker" && t === "running") return $yS(n?.substates.waitingForWorker.waitReason) ?? Nmo(e);
  switch (e) {
    case "hydration":
    case "repoStateLock":
    case "imagePull":
    case "build":
    case "prepare":
    case "verify":
    case "start":
    case "extensionInstall":
    case "snapshot":
    case "postStart":
    case "extensionStart":
    case "waitingForWorker":
    case "completion":
      return t === "running" ? Nmo(e) : jqv(e);
    case "installDependencies":
      return t === "running" ? "Installing Cursor dependencies" : "Installed Cursor dependencies";
    case "install":
      return t === "running" ? "Running install script" : "Ran install script";
    case "repositorySetup":
      return t === "running" ? "Preparing repository" : "Prepared repository";
    default:
      return e;
  }
}
function GyS(e) {
  return e === "completed" ? "completed" : "running";
}
function Zlm(e, t, n = !1) {
  if (n) return "completed";
  const i = e.substates[t].status;
  return t === "install" && i === "completed" && e.substates.installDependencies.status !== "completed" ? "running" : GyS(i);
}
function jyS(e) {
  return e.phaseOrder.some(t => t === "postStart" || t === "completion" ? !1 : e.substates[t].status !== "completed");
}
function VyS(e, t) {
  const n = e.substates[t];
  if (!(n.startedAtMs === void 0 || n.completedAtMs === void 0 || n.completedAtMs <= n.startedAtMs)) return HyS(n.completedAtMs - n.startedAtMs);
}
function qyS(e, t) {
  return t !== "installDependencies" && t !== "install" && t !== "postStart" ? [] : ZyS(e?.substates[t]);
}
function zyS(e) {
  return e === "installDependencies" || e === "postStart";
}
function KyS(e) {
  if (e.isArchived || e.hasStreamedMessagesOnClient === !0 || e.effectiveStatus === "error" || e.effectiveStatus === "expired" || e.effectiveStatus === "archived") return !1;
  const t = (e.startupState?.show ?? !1) || (e.startupState?.phaseOrder.length ?? 0) > 0;
  if (e.hasStartedVm || e.startupState?.status === "completed") return !1;
  if (e.startupState && jyS(e.startupState) || t) return !0;
  switch (e.effectiveStatus) {
    case "running":
    case "not_loaded":
      return !0;
    case "idle":
      return !1;
    default:
      return e.effectiveStatus;
  }
}
function YyS(e) {
  return e.isArchived || e.hasVisibleStartupPhases ? !1 : e.isSettingUpEnvironment;
}
function XyS(e) {
  const {
    headers: t,
    kickoffMessageId: n
  } = e;
  let i = n === void 0,
    r = 0;
  for (const s of t) {
    if (!i) if (s.bubbleId === n || s.serverBubbleId === n) i = !0;else continue;
    if (s.type === kr.HUMAN && (r++, r > 1)) return !0;
  }
  return !1;
}
function ZyS(e) {
  return e ? e.commands.map(t => {
    const n = t.logs.filter(i => i.data.trim().length > 0).map(i => ({
      id: `phase-command-${t.index}-line-${i.index}`,
      text: i.data,
      kind: i.status === "stdin" ? "command" : i.status
    }));
    return {
      id: `phase-command-${t.index}`,
      lines: n
    };
  }).filter(t => t.lines.length > 0) : [];
}
h9(), I();
function QyS(e) {
  return e === null ? [] : [{
    key: "request-received",
    label: "Request received",
    durationMs: 0
  }, e.timeToPrewarmedPodReceivedMs !== void 0 ? {
    key: "prewarmed-pod-received",
    label: "Received prewarmed pod",
    durationMs: e.timeToPrewarmedPodReceivedMs
  } : void 0, e.timeToStaleSnapshotUsedMs !== void 0 ? {
    key: "stale-snapshot-used",
    label: "Stale snapshot from warm fork",
    durationMs: e.timeToStaleSnapshotUsedMs
  } : void 0, e.timeToPodRequestedMs !== void 0 ? {
    key: "pod-requested",
    label: "Pod requested",
    durationMs: e.timeToPodRequestedMs
  } : void 0, e.timeToPodReadyMs !== void 0 ? {
    key: "pod-ready",
    label: "Pod ready",
    durationMs: e.timeToPodReadyMs
  } : void 0, e.timeToFirstTokenMs !== void 0 ? {
    key: "first-token",
    label: "First token",
    durationMs: e.timeToFirstTokenMs
  } : void 0].filter(n => n !== void 0);
}
I();
import { useEffect as JyS, useState as eSS } from "./react-runtime/react/esm-index-production.js";
function Qlm(e, t) {
  const [n, i] = eSS(() => t ? e.peekState(t) : void 0);
  return JyS(() => {
    if (!t) {
      i(void 0);
      return;
    }
    const r = e.getState(t);
    i(r.value);
    const s = r.onChange(o => {
      i(o);
    });
    return () => {
      s.dispose(), r.dispose();
    };
  }, [t, e]), n;
}
import { jsx as AL, Fragment as Jlm, jsxs as HOe } from "./react-runtime/react/esm-jsx-runtime-production.js";
var tSS = 30;