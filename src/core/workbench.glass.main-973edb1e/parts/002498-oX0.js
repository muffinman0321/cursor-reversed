function oX0(t) {
  const {
      event: e,
      targetWindow: n,
      mediaMenuContext: i
    } = t,
    r = i === void 0 ? void 0 : CYg(e.target, n);
  if (!r && YY0(e.target, n)) return null;
  e.preventDefault(), e.stopPropagation();
  const s = {
    x: e.clientX,
    y: e.clientY
  };
  if (r !== void 0 && i !== void 0) return {
    point: s,
    ariaLabel: "Media actions",
    sections: LEs(r, i)
  };
  const o = SYg({
      targetWindow: n,
      container: t.scrollableContainer
    }),
    a = t.hideCopy ?? !1,
    l = !o && !a && t.getCopyMessageText?.().trim() || void 0;
  return {
    point: s,
    ariaLabel: "Transcript actions",
    sections: aX0({
      selectedText: o,
      copyMessageText: l,
      hideCopy: a,
      includeSearchWithGoogle: t.includeSearchWithGoogle !== !1,
      addToChat: TYg({
        selectedText: o,
        chatSelectionAddToChatService: t.chatSelectionAddToChatService,
        keybindingService: t.keybindingService,
        targetWindow: n
      }),
      clipboardService: t.clipboardService,
      analyticsService: t.analyticsService,
      notificationService: t.notificationService,
      openerService: t.openerService,
      keybindingService: t.keybindingService,
      targetWindow: n,
      scrollableContainer: t.scrollableContainer
    })
  };
}
function TYg(t) {
  const e = t.selectedText ? t.chatSelectionAddToChatService?.collectSelection(t.targetWindow) : void 0;
  if (e !== void 0) return {
    id: "addToChat",
    label: E3n(),
    trailing: ijl(t.keybindingService, mle),
    onSelect: () => e.insert()
  };
}
function aX0(t) {
  const {
      hideCopy: e,
      selectedText: n,
      copyMessageText: i
    } = t,
    r = [];
  return !e && (n || i) && r.push({
    id: "copy",
    label: i ? "Copy Message" : "Copy",
    trailing: ijl(t.keybindingService, rjl.copy),
    onSelect: () => {
      if (i) {
        t.clipboardService.writeText(i), t.analyticsService.trackEvent("composer.copy_message"), t.notificationService.notify({
          message: "Message copied to clipboard",
          severity: ii.Info
        });
        return;
      }
      t.clipboardService.writeText(n);
    }
  }), r.push({
    id: "selectAll",
    label: "Select All",
    trailing: ijl(t.keybindingService, rjl.selectAll),
    onSelect: () => {
      const s = t.targetWindow.getSelection();
      if (s && t.scrollableContainer) {
        const o = t.targetWindow.document.createRange();
        o.selectNodeContents(t.scrollableContainer), s.removeAllRanges(), s.addRange(o);
      }
    }
  }), DZt({
    addToChat: t.addToChat,
    copy: r,
    search: n && t.includeSearchWithGoogle ? [{
      id: "searchWithGoogle",
      label: "Search with Google",
      onSelect: () => {
        t.openerService.open(st.parse(`https://www.google.com/search?q=${encodeURIComponent(n)}`), {
          openExternal: !0
        });
      }
    }] : []
  });
}
var rjl,
  EYg,
  IYg,
  xYg,
  AYg,
  sjl,
  wut = L({
    "composerReactTranscriptContextMenuItems.js"() {
      "use strict";

      E(), lp(), Rt(), zo(), Yi(), Sn(), M_(), ds(), _d(), fs(), Gs(), kc(), er(), Ime(), wat(), Eie(), $ze(), Ss(), jc(), Jy(), ao(), bs(), Xn(), bi(), vut(), xS(), AJ(), I3n(), eKg(), bLn(), bUl(), Wct(), yLn(), Bg(), RLn(), sh(), XY0(), zd(), rjl = {
        copy: "editor.action.clipboardCopyAction",
        selectAll: "editor.action.selectAll"
      }, EYg = 200, IYg = ["pointerdown", "contextmenu", "keydown"], xYg = {
        message: "Copied pull request URL to clipboard",
        id: "glass.copy-pr-url"
      }, AYg = {
        message: "Copied to clipboard",
        id: "glass.copy-generic"
      }, sjl = "[data-agent-transcript-human-attachment]";
    }
  });
import { useCallback as lX0, useLayoutEffect as ojl, useMemo as cX0, useRef as ajl } from "./react-runtime/react/esm-index-production.js";
import { jsx as Rye, Fragment as uX0, jsxs as dX0 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function hX0(t) {
  switch (t.kind) {
    case "human":
    case "subscriptionEvents":
      return "human";
    case "assistantMarkdown":
      return "assistant";
    case "activity":
      return t.entry.step.type === "thinking" ? "thinking" : "tool";
    case "toolPlaceholder":
      return "tool";
    case "activityGroup":
      {
        let e;
        for (const n of t.items) {
          const i = n.kind === "activity" ? n.step.type === "thinking" ? "thinking" : "tool" : n.kind === "toolPlaceholder" ? "tool" : void 0;
          if (i === void 0 || e !== void 0 && e !== i) return;
          e = i;
        }
        return e;
      }
    default:
      return;
  }
}
function pX0(t, e) {
  if (t !== void 0) return t.status === "generating" ? "loading" : e ? "error" : "completed";
}
function mX0(t, e) {
  const n = t.entry.step;
  if (n.type !== "tool-call" || n.approvalReason === void 0) return {
    cardRow: t,
    reason: void 0,
    hideReasonWhenAllowlistMode: !0,
    reasonTrailing: void 0
  };
  const i = LV0(t.entry) === "externalFileProtection" ? e : void 0;
  return {
    cardRow: {
      ...t,
      entry: {
        ...t.entry,
        step: {
          ...n,
          approvalReason: void 0
        }
      }
    },
    reason: n.approvalReason,
    hideReasonWhenAllowlistMode: lEa(n.toolCallVm.case),
    reasonTrailing: i === void 0 ? void 0 : dX0(uX0, {
      children: [" You can change this behavior in ", Rye("button", {
        type: "button",
        className: "composer-approval-guard-setting-link",
        "data-composer-approval-guard-setting-link": !0,
        onClick: i,
        children: "Settings"
      }), "."]
    })
  };
}
function fX0({
  row: t,
  conversationContext: e,
  toolApprovalContext: n,
  workGroupControl: i,
  notificationControl: r,
  activityGroupControl: s,
  activityStepGap: o,
  onBeforeDisclosureChange: a,
  measurementOwner: l,
  enter: c = !1,
  onEntered: u,
  pendingApprovalQueuedBehind: d,
  openExternalFileProtection: h,
  turnFeedbackDeps: p,
  turnFeedbackResolution: f,
  trackTurnFeedbackImpression: g = !1,
  responseComparison: _,
  resolveLocalImage: b,
  watchLocalImage: y,
  uiContextMenuServices: S,
  linkContextMenus: k
}) {
  const w = ajl(null),
    T = t.kind === "assistantMarkdown" ? t.entry.markdown : void 0,
    I = ajl(T);
  ojl(() => {
    I.current = T;
  });
  const A = lX0((ie, re) => {
      S && (ie.preventDefault(), ie.stopPropagation(), S.openMenu({
        point: {
          x: ie.clientX,
          y: ie.clientY
        },
        ariaLabel: "Table actions",
        sections: sX0({
          table: re,
          targetWindow: S.targetWindow,
          copyMessageText: I.current,
          clipboardService: S.clipboardService,
          analyticsService: S.analyticsService,
          notificationService: S.notificationService
        })
      }));
    }, [S]),
    P = cX0(() => S ? {
      ...e,
      ...k,
      onTableContextMenu: A
    } : e, [e, A, k, S]),
    M = ajl(l),
    N = l.kind;
  ojl(() => {
    M.current = l;
  }), ojl(() => {
    const ie = w.current;
    if (ie !== null) switch (N) {
      case "outer-observer":
        return;
      case "measurement-ref":
        {
          const re = M.current;
          return re.kind !== "measurement-ref" ? void 0 : (re.measurementRef(ie), () => re.measurementRef(null));
        }
      default:
        {
          const re = N;
          throw new Error(`Unhandled measurement owner: ${re}`);
        }
    }
  }, [N, t.rowId]);
  let O = _ !== void 0 && t.kind === "assistantMarkdown" ? Rye(DV0, {
    ..._,
    row: t
  }) : Rye(ost, {
    activityGroupControl: s,
    activityStepGap: o,
    notificationControl: r,
    row: t,
    workGroupControl: i
  });
  if (d !== void 0 && t.kind === "activity") {
    const {
      cardRow: ie,
      reason: re,
      hideReasonWhenAllowlistMode: se,
      reasonTrailing: oe
    } = mX0(t, h);
    O = Rye(kpp, {
      contentKey: t.entry.id,
      queuedBehind: d,
      reason: re,
      hideReasonWhenAllowlistMode: se,
      reasonTrailing: oe,
      children: Rye(ost, {
        activityGroupControl: s,
        activityStepGap: o,
        notificationControl: r,
        row: ie,
        workGroupControl: i
      })
    });
  }
  const U = n ? Rye(sEa, {
      value: n,
      children: O
    }) : O,
    $ = (t.kind === "turnActions" || t.kind === "assistantMarkdown" && t.messageActions !== void 0) && p !== void 0 ? Rye(RV0, {
      deps: p,
      resolution: f,
      trackImpression: g,
      children: U
    }) : U,
    H = Rye(q8l, {
      children: $
    }),
    W = b !== void 0 && t.kind === "assistantMarkdown" ? Rye(uLn.Provider, {
      value: b,
      children: Rye(y8l.Provider, {
        value: y ?? null,
        children: H
      })
    }) : H,
    z = hX0(t),
    K = z === void 0 ? void 0 : z === "human" ? "human" : "ai",
    G = K !== void 0 ? t.sourceIds[0] : void 0,
    Y = t.kind === "activity" && t.entry.step.type === "tool-call" ? t.entry.step : void 0,
    Q = t.kind === "toolPlaceholder" ? t.entry : void 0,
    X = Y?.error === !0 || Q?.hasError === !0,
    ee = pX0(Y, X) ?? (Q !== void 0 ? Q.isStreaming === !0 ? "loading" : X ? "error" : "completed" : void 0),
    te = Y?.callId ?? Q?.toolCallId;
  return Rye("div", {
    "data-message-id": G,
    "data-message-kind": z,
    "data-message-role": K,
    "data-react-transcript-row-key": t.rowId,
    "data-react-transcript-row-kind": t.kind,
    "data-tool-call-id": te,
    "data-tool-has-error": X ? "true" : void 0,
    "data-tool-status": ee,
    ref: w,
    style: g9l,
    children: Rye(tjr, {
      enter: c,
      onEntered: u,
      children: Rye(lHt, {
        ...P,
        assistantMarkdownPlugins: RYg,
        onBeforeTranscriptDisclosureChange: a,
        children: Rye(eEs.Provider, {
          value: e.videoAnnotations,
          children: W
        })
      })
    })
  });
}
var RYg,
  gX0 = L({
    "ComposerReactTranscriptRow.react.js"() {
      "use strict";

      E(), lp(), dCs(), Rt(), m6i(), GTs(), PV0(), NV0(), bVg(), wut(), RYg = Xal({
        citations: !0,
        contentReferences: !0,
        remoteAgentFileLinks: !0
      });
    }
  });
import { createContext as vX0, useContext as _X0 } from "./react-runtime/react/esm-index-production.js";
import { jsx as bX0 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function yX0({
  children: t,
  value: e
}) {
  return bX0(ljl.Provider, {
    value: e,
    children: t
  });
}
function SX0() {
  return _X0(ljl);
}
var ljl,
  PYg = L({
    "visualizationGeometryInvalidation.react.js"() {
      "use strict";

      E(), ljl = vX0(void 0);
    }
  });
function R6i(t) {
  return {
    button: t.button,
    altKey: t.altKey,
    ctrlKey: t.ctrlKey,
    metaKey: t.metaKey
  };
}
function MYg(t) {
  const e = t.button === 1;
  return {
    metaKey: t.metaKey || vr && e,
    ctrlKey: t.ctrlKey || !vr && e
  };
}
function kX0(t, e) {
  if (e === void 0) return !1;
  const n = uX(t);
  return n?.kind === "cloud" && n.view === void 0 && n.id === e;
}
function P6i({
  getHostAgentId: t,
  linkServices: e,
  openAgentFile: n,
  openFile: i,
  openArtifactVideo: r,
  sourceDocumentUri: s
}) {
  return {
    open(o, a) {
      const l = o.trim();
      if (r !== void 0 && l6i(l) && a6i(l)) {
        r(l);
        return;
      }
      const c = a.button === 1 || (vr ? a.metaKey : a.ctrlKey);
      if (!a.altKey && vCe(o) !== void 0) {
        vgl(e, o, MYg(a));
        return;
      }
      let u = !1;
      try {
        const h = st.parse(o);
        u = (h.scheme === Mt.http || h.scheme === Mt.https) && (c || kX0(o, t?.()));
      } catch {
        return;
      }
      const d = a.altKey || c && !u;
      _K0({
        activation: {
          openExternal: u,
          openToSide: d
        },
        href: o,
        openAgentFile: n,
        openFile: i,
        openerService: e.openerService,
        sourceDocumentUri: s
      });
    }
  };
}
var M6i,
  Cut = L({
    "composerTranscriptLinkNavigation.js"() {
      "use strict";

      E(), Yi(), Ri(), Sn(), zo(), R2(), vut(), BEt(), yLn(), M6i = {
        button: 0,
        altKey: !1,
        ctrlKey: !1,
        metaKey: !1
      };
    }
  });
function cjl(t, e, n) {
  return DYg({
    kind: "url",
    href: t,
    open: n?.open
  }, e, n?.linkText);
}
function wX0(t, e, n) {
  const i = DYg(e, {
    ...n,
    hostAgentId: n.agentReference?.header.id
  });
  return i.length === 0 ? !1 : (t.preventDefault(), t.stopPropagation(), n.openMenu({
    point: {
      x: t.clientX,
      y: t.clientY
    },
    ariaLabel: "Link actions",
    sections: i
  }), !0);
}
function DYg(t, e, n) {
  const i = ({
      id: a,
      label: l,
      run: c
    }) => ({
      id: a,
      label: l,
      onSelect: () => {
        e.targetWindow.getSelection()?.removeAllRanges(), e.onHide?.(), c();
      }
    }),
    r = (a, l) => {
      const c = YRn(a);
      if (c !== void 0) return s(c, l);
      const u = [i({
          id: "copyLink",
          label: "Copy Link",
          run: () => nX0(a, e)
        })],
        d = i({
          id: "openInSystemBrowser",
          label: "Open in External Browser",
          run: () => eX0(a, e)
        }),
        h = () => l !== void 0 ? l() : void wie(e.openerService, a),
        p = CX0(a);
      return p !== void 0 ? {
        open: [i({
          id: "openProjectLink",
          label: p,
          run: h
        })],
        copy: u
      } : vCe(a) !== void 0 ? {
        open: [i({
          id: "openPullRequest",
          label: "Open Pull Request",
          run: h
        }), d],
        copy: u
      } : Mes(a) !== void 0 ? {
        open: [i({
          id: "openCanvas",
          label: "Open Canvas",
          run: h
        }), d],
        copy: u
      } : Jet(a, Mt.http, Mt.https) ? {
        open: [i({
          id: _6i,
          label: uEs,
          run: () => tX0(a, e)
        }), d],
        copy: u
      } : {
        open: [d],
        copy: u
      };
    },
    s = (a, l) => ({
      open: [i({
        id: "openAgent",
        label: "Open Agent",
        run: () => {
          if (l !== void 0) {
            l();
            return;
          }
          e.openerService.open(AKt(a), {
            fromUserGesture: !0
          });
        }
      })],
      copy: [i({
        id: "copyLink",
        label: "Copy Link",
        run: () => NEs(qAf(a, e.websiteUrl), e)
      })]
    }),
    o = (a, l) => DZt({
      addToChat: a === void 0 || !e.isGlass ? void 0 : i({
        id: "addToChat",
        label: E3n(),
        run: () => {
          oRt(a, e.instantiationService).catch(Sr);
        }
      }),
      ...l
    });
  switch (t.kind) {
    case "url":
      return o(GY0(t.href, {
        hostAgentId: e.hostAgentId,
        linkText: n
      }), r(t.href, t.open));
    case "agent":
      return o({
        kind: "agent",
        agentId: t.agentId,
        linkText: t.name
      }, s(NYg(t.agentId), t.open));
    case "terminal":
      {
        const a = e.instantiationService.invokeFunction(l => l.get(VIt)).getTerminalInstance(t.sessionId);
        return a === void 0 ? [] : o({
          kind: "terminal",
          resource: a.resource,
          title: a.title
        }, {
          open: t.open === void 0 ? [] : [i({
            id: "openTerminal",
            label: "Open Terminal",
            run: t.open
          })]
        });
      }
    case "mention":
      {
        const {
            attrs: a,
            open: l
          } = t,
          c = TX0(a);
        if (c !== void 0) return o({
          kind: "agent",
          agentId: c,
          linkText: a.label
        }, s(NYg(c), l));
        const u = IX0(a),
          d = EX0(a);
        let h = {};
        if (d !== void 0) h = r(d, l);else if (a.payload?.case === "canvasSelection" && l !== void 0) h = {
          open: [i({
            id: "openCanvas",
            label: "Open Canvas",
            run: l
          })]
        };else if (a.payload?.case === "cursorRule" && l !== void 0) h = {
          open: [i({
            id: "openRule",
            label: "Open Rule",
            run: l
          })]
        };else if (a.payload?.case === "folderSelection") {
          const {
            relativePath: p
          } = a.payload;
          h = {
            copy: [i({
              id: "copyPath",
              label: "Copy Path",
              run: () => NEs(p, e)
            })]
          };
        }
        return o(u === void 0 ? void 0 : {
          kind: "mention",
          mention: u
        }, h);
      }
    default:
      {
        const a = t;
        throw new Error(`Unhandled link target: ${JSON.stringify(a)}`);
      }
  }
}
function CX0(t) {
  if (!t.trim().startsWith(`${Mt.cursorAgent}:`)) return;
  const e = RKt(st.parse(t.trim()));
  if (!(e.kind !== "agent-link" || e.target.kind !== "project")) {
    if (e.target.taskId !== void 0) return "Open Task";
    switch (e.target.section) {
      case "notes":
        return "Open Notes";
      case "context":
        return "Open Context";
      default:
        {
          const n = e.target.section;
          throw new Error(`Unhandled Project link section: ${n}`);
        }
    }
  }
}
function NYg(t) {
  return wc(t) ? {
    kind: "cloud",
    id: t
  } : {
    kind: "local",
    id: t
  };
}
function TX0(t) {
  return t.mentionTypeRaw === "subagent" ? t.uuid : void 0;
}
function EX0(t) {
  switch (t.payload?.case) {
    case "browserSelection":
      return t.payload.url;
    case "docSelection":
      return t.payload.url;
    default:
      return t.mentionTypeRaw === "reference" && t.rawText !== void 0 && Jet(t.rawText, Mt.http, Mt.https) ? t.rawText : void 0;
  }
}
function IX0(t) {
  if (t.label === void 0) return;
  const e = xi();
  return {
    id: e,
    uuid: e,
    label: t.label,
    rawText: t.rawText,
    plainText: t.plainText,
    secondaryText: t.secondaryText,
    mentionType: t.mentionType ?? null,
    mentionTypeRaw: t.mentionTypeRaw,
    chipIcon: t.chipIcon,
    payload: t.payload
  };
}
var LYg = L({
  "transcriptLinkTargetContextMenu.js"() {
    "use strict";

    E(), zo(), mp(), bi(), Yi(), Sn(), ta(), R2(), I3n(), bLn(), KIt(), FEt(), wut(), RLn();
  }
});
import { useCallback as ujl, useMemo as xX0 } from "./react-runtime/react/esm-index-production.js";
function AX0(t, e, n) {
  const i = ujl((o, a, l) => {
      if (!t) return;
      o.preventDefault(), o.stopPropagation();
      const c = t;
      wYg({
        pathOrUri: a,
        isGlass: c.isGlass,
        agentReference: c.agentReference,
        commandService: c.commandService,
        instantiationService: c.instantiationService,
        openFile: l ?? (e ? () => rKg(a, e) : void 0),
        resolveClickedFile: c.resolveClickedFile,
        point: {
          x: o.clientX,
          y: o.clientY
        },
        targetWindow: c.targetWindow,
        openMenu: c.openMenu
      });
    }, [e, t]),
    r = ujl((o, a) => {
      if (t) {
        if (!a.trim().startsWith("#") && aKg(a)) {
          i(o, a);
          return;
        }
        o.preventDefault(), o.stopPropagation(), t.openMenu({
          point: {
            x: o.clientX,
            y: o.clientY
          },
          ariaLabel: "Link actions",
          sections: cjl(a, {
            ...t,
            hostAgentId: t.agentReference?.header.id
          }, {
            open: n === void 0 ? void 0 : () => n(a, M6i),
            linkText: _Yg(o.target, t.targetWindow)
          })
        });
      }
    }, [i, n, t]),
    s = ujl((o, a) => t !== void 0 && wX0(o, a, t), [t]);
  return xX0(() => t === void 0 ? void 0 : {
    onFileReferenceContextMenu: i,
    onUrlContextMenu: r,
    onLinkTargetContextMenu: s
  }, [i, s, r, t]);
}
var RX0 = L({
  "useComposerTranscriptLinkContextMenus.react.js"() {
    "use strict";

    E(), yLn(), wut(), Cut(), RLn(), LYg();
  }
});
function PX0(t, e) {
  const n = PLn.get(t);
  if (n !== void 0 && n !== e) throw new RangeError("a Composer scroll element cannot register more than one navigation writer");
  return PLn.set(t, e), () => {
    PLn.get(t) === e && PLn.delete(t);
  };
}
function MX0(t, e) {
  const n = PLn.get(t);
  if (n === void 0) return !1;
  for (const i of OYg.get(t) ?? []) i(e);
  return n(e), !0;
}
var PLn,
  OYg,
  FYg = L({
    "composerUserNavigationScroll.js"() {
      "use strict";

      E(), PLn = new WeakMap(), OYg = new WeakMap();
    }
  }),
  djl,
  DX0 = L({
    "composerInitialReveal.js"() {
      "use strict";

      E(), djl = 2500;
    }
  });
function NX0(t, e, n = jYg) {
  const r = e.viewportKey === t.lastViewportKey ? t.stableFrames + 1 : 0,
    s = t.framesElapsed + 1,
    o = r >= n.stableFrames && e.viewportRowsResolved,
    a = !o && s < n.maxFrames;
  return {
    framesElapsed: s,
    stableFrames: r,
    settled: o,
    shouldContinue: a
  };
}
var BYg,
  UYg,
  jYg,
  LX0 = L({
    "composerRevealSettle.js"() {
      "use strict";

      E(), BYg = 3, UYg = 30, jYg = {
        stableFrames: BYg,
        maxFrames: UYg
      };
    }
  });
function OX0(t) {
  if (t.headerStatus !== "ready" || t.restoreState?.kind === "anchor") return {
    kind: "settle"
  };
  if (t.rows.length === 0) return {
    kind: "immediate",
    reason: "empty-ready"
  };
  if (t.intent.kind !== "empty-state-handoff") return {
    kind: "settle"
  };
  const e = t.rows.flatMap(i => i.content.kind === "transcript" && !Zjr(i.content.row) ? [{
    rowId: i.rowId,
    row: i.content.row
  }] : []);
  return (e.length === 1 ? e[0] : void 0)?.row.kind === "human" ? {
    kind: "immediate",
    reason: "empty-state-first-human"
  } : {
    kind: "settle"
  };
}
var FX0 = L({
  "composerInitialRevealPolicy.js"() {
    "use strict";

    E(), Rt();
  }
});
import { useLayoutEffect as UZt, useRef as aRt, useState as $Yg } from "./react-runtime/react/esm-index-production.js";
function BX0(t) {
  const e = t.scrollRestore.get() ?? HX0(t.rows, t.initialViewport);
  if (e === void 0) return {
    restoreState: e,
    initialViewport: t.initialViewport,
    restoreIntentIssued: !0,
    fellBackToTail: !1
  };
  const n = u9l({
    saved: e,
    rows: t.rows.map(i => ({
      rowId: Jle(i.rowId),
      identity: i.identity,
      heightPx: i.estimatedHeightPx,
      gapAfterPx: i.gapAfterPx ?? t.gapPx
    })),
    viewportHeightPx: t.initialViewport.viewportHeightPx
  });
  return e.kind === "anchor" && n.targetRowId === void 0 ? {
    restoreState: e,
    initialViewport: {
      ...n.viewport,
      mode: {
        kind: "pinned-bottom"
      }
    },
    restoreIntentIssued: !0,
    fellBackToTail: !0
  } : {
    restoreState: e,
    initialViewport: n.viewport,
    restoreIntentIssued: !0,
    fellBackToTail: !1
  };
}
function UX0(t) {
  const [e] = $Yg(() => OX0({
      headerStatus: t.headerStatus,
      rows: t.rows,
      restoreState: t.session.restoreState,
      intent: t.initialRevealIntent
    })),
    [n, i] = $Yg(e.kind === "immediate"),
    r = aRt(e.kind === "immediate" && e.reason === "empty-ready"),
    s = aRt(t.session.restoreIntentIssued),
    o = aRt(t.session.fellBackToTail),
    a = aRt(void 0),
    l = aRt(!1),
    c = aRt(void 0),
    u = aRt(void 0),
    d = aRt(!1),
    h = () => {
      if (d.current) return;
      d.current = !0;
      const f = t.source.composerId;
      dVe({
        id: "remeasure",
        stage: "begin",
        composerId: f
      }), dVe({
        id: "reveal_settle",
        stage: "begin",
        composerId: f
      });
    },
    p = () => {
      const f = t.source.composerId;
      d.current && dVe({
        id: "remeasure",
        stage: "end",
        composerId: f
      }), dVe({
        id: "reveal_settle",
        stage: d.current ? "end" : "instant",
        composerId: f
      });
    };
  return UZt(() => {
    const f = t.session.restoreState?.kind === "anchor" ? Kws({
      anchor: t.session.restoreState.anchor,
      rows: GYg(t.rows)
    }) : void 0;
    a.current = {
      source: t.source,
      headerStatus: t.headerStatus,
      rows: t.rows,
      plane: t.plane,
      scrollElement: t.scrollElement,
      restoreState: t.session.restoreState,
      restoreTargetIndex: f,
      settleConfig: t.settleConfig
    };
  }), UZt(() => {
    const f = t.scrollElement,
      g = f === null ? Ut : Qr(f);
    if (n || g === null || g === void 0) return;
    if (f === null) {
      const A = g.setTimeout(() => i(!0), Math.max(0, t.fallbackMs ?? djl));
      return () => g.clearTimeout(A);
    }
    let _ = !1,
      b = !1;
    const y = new ei();
    let S,
      k = jX0(a.current);
    const w = A => {
        _ || b || (b = !0, y.clear(), S !== void 0 && (g.clearTimeout(S), S = void 0), r.current = A && !o.current, p(), i(!0));
      },
      T = () => {
        y.value = H1(I, void 0, g);
      },
      I = () => {
        if (y.clear(), _ || b) return;
        const A = a.current;
        if (A === void 0 || A.source !== t.source || A.scrollElement !== f || !f.isConnected) return;
        if (A.headerStatus === "ready" && A.rows.length === 0 && A.restoreState?.kind !== "anchor") {
          w(!0);
          return;
        }
        h();
        const P = s.current || hjl(A);
        P && (s.current = !0);
        const M = P && HYg(A, o.current),
          N = D6i(A),
          O = NX0(k, {
            viewportKey: N,
            viewportRowsResolved: M
          }, A.settleConfig);
        if (O.shouldContinue) {
          k = {
            framesElapsed: O.framesElapsed,
            stableFrames: O.stableFrames,
            lastViewportKey: N
          }, T();
          return;
        }
        M && (t.onInitialVisibleContentReady?.(), l.current = !0, c.current = A.source.omitsStartAnchoredCloudStatus(), u.current = D6i(A)), w(M);
      };
    return S = g.setTimeout(() => w(!1), Math.max(0, t.fallbackMs ?? djl)), T(), () => {
      _ = !0, y.dispose(), S !== void 0 && g.clearTimeout(S);
    };
  }, [n, t.fallbackMs, t.onInitialVisibleContentReady, t.scrollElement, t.source]), UZt(() => {
    const f = t.scrollElement;
    if (!n || f === null || r.current) return;
    const g = () => {
      o.current = !1, r.current = !0;
    };
    return f.addEventListener("scroll", g, {
      passive: !0
    }), () => {
      f.removeEventListener("scroll", g);
    };
  }, [n, t.scrollElement]), UZt(() => {
    if (!n) return;
    const f = a.current;
    if (f === void 0 || f.source !== t.source || f.scrollElement !== t.scrollElement) return;
    if (f.rows.length === 0) {
      f.headerStatus === "ready" && f.restoreState?.kind !== "anchor" && (r.current = !0, l.current || (l.current = !0, p(), t.onInitialVisibleContentReady?.()));
      return;
    }
    if (r.current) return;
    const g = c.current ?? f.source.omitsStartAnchoredCloudStatus();
    o.current && !g && hjl(f) && (o.current = !1), (s.current || hjl(f)) && (s.current = !0, HYg(f, o.current) && (l.current || (t.onInitialVisibleContentReady?.(), l.current = !0, c.current = f.source.omitsStartAnchoredCloudStatus(), u.current = D6i(f)), r.current = !o.current, p()));
  }, [n, t.headerStatus, t.onInitialVisibleContentReady, t.plane.geometry.commitId, t.rows, t.scrollElement, t.source]), UZt(() => {
    if (t.onVisibleContentDisturbance === void 0 || !l.current) return;
    const f = a.current;
    if (f === void 0 || f.source !== t.source || f.scrollElement !== t.scrollElement) return;
    const g = D6i(f),
      _ = u.current;
    u.current = g, _ !== void 0 && _ !== g && t.onVisibleContentDisturbance("hydration");
  }, [t.headerStatus, t.onVisibleContentDisturbance, t.plane.geometry.commitId, t.rows, t.scrollElement, t.source]), UZt(() => {
    const f = t.scrollElement,
      g = t.onVisibleContentDisturbance;
    if (f === null || g === void 0) return;
    const _ = () => {
      l.current && g("scroll");
    };
    return f.addEventListener("wheel", _, {
      passive: !0
    }), f.addEventListener("touchmove", _, {
      passive: !0
    }), () => {
      f.removeEventListener("wheel", _), f.removeEventListener("touchmove", _);
    };
  }, [t.onVisibleContentDisturbance, t.scrollElement]), UZt(() => () => {
    if (!r.current) return;
    const f = a.current;
    if (f === void 0 || f.source !== t.source) return;
    const g = $X0(f);
    g !== void 0 && t.scrollRestore.set(g);
  }, [t.scrollRestore, t.source]), n;
}
function jX0(t) {
  return {
    framesElapsed: 0,
    stableFrames: 0,
    lastViewportKey: t === void 0 ? "" : D6i(t)
  };
}
function hjl(t) {
  if (t.restoreState?.kind !== "anchor") return !0;
  const e = t.restoreTargetIndex,
    n = e === void 0 ? void 0 : t.rows[e];
  return n !== void 0 && t.plane.scrollTo({
    kind: "row",
    rowId: Jle(n.rowId),
    edgeOffsetPx: t.restoreState.anchor.viewportOffsetPx
  });
}
function HYg(t, e) {
  const n = t.scrollElement;
  if (n === null) return !1;
  const i = t.plane.geometry,
    r = i.viewport.scrollTopPx,
    s = r + i.viewport.viewportHeightPx,
    o = new Map();
  for (const d of n.querySelectorAll("[data-find-row-key]")) {
    const h = d.dataset.findRowKey;
    h !== void 0 && o.set(h, d);
  }
  let a = 0;
  for (const d of t.plane.rows) {
    const h = t.rows[d.index];
    if (h?.rowId !== d.model.rowId) return !1;
    const p = d.topPx;
    if (!(p + d.heightPx <= r || p >= s) && (a += 1, !pjl(t.source, h) || !WYg(o.get(h.rowId), d.heightPx))) return !1;
  }
  if (a === 0) return !1;
  if (e || t.restoreState?.kind !== "anchor") return !0;
  const l = t.restoreTargetIndex,
    c = l === void 0 ? void 0 : t.rows[l],
    u = l === void 0 ? void 0 : i.rows[l];
  return c !== void 0 && u !== void 0 && pjl(t.source, c) && WYg(o.get(c.rowId), u.heightPx);
}
function pjl(t, e) {
  return e.requiredBubbleIds.every(n => t.isBubbleReady(n));
}
function D6i(t) {
  const e = t.plane.geometry,
    n = e.viewport.scrollTopPx,
    i = n + e.viewport.viewportHeightPx;
  let r = "";
  for (const s of t.plane.rows) {
    const o = s.topPx;
    if (o + s.heightPx <= n || o >= i) continue;
    const l = t.rows[s.index],
      c = l !== void 0 && l.rowId === s.model.rowId && pjl(t.source, l);
    r += `${s.model.rowId}:${Math.round(s.heightPx)}:${c ? 1 : 0};`;
  }
  return r;
}
function WYg(t, e) {
  return t !== void 0 && Math.abs(C8l(t).getBoundingClientRect().height - e) <= qYg;
}
function $X0(t) {
  const e = t.plane.geometry,
    n = e.rows.map((r, s) => {
      const o = e.offsetOf(r.rowId);
      if (o === void 0) throw new RangeError(`missing committed offset for "${r.rowId}"`);
      return {
        index: s,
        start: o,
        end: o + r.heightPx
      };
    }),
    i = Math.max(0, e.totalSizePx - e.viewport.viewportHeightPx - e.viewport.scrollTopPx);
  return nUg({
    isPinnedToBottom: e.viewport.mode.kind === "pinned-bottom",
    isAutoScrollDisabled: !1,
    isAtBottom: i <= d9l,
    measurements: n,
    rows: GYg(t.rows),
    scrollOffset: e.viewport.scrollTopPx
  });
}
function HX0(t, e) {
  const n = e.mode;
  if (n.kind === "pinned-bottom") return {
    kind: "bottom"
  };
  if (n.kind === "free") return;
  const i = t.findIndex(o => o.rowId === n.rowId),
    r = i < 0 ? void 0 : t[i],
    s = String(n.rowId);
  return {
    kind: "anchor",
    anchor: {
      mode: "read",
      edge: "top",
      rowIndex: Math.max(0, i),
      stableIdentity: r?.identity.stableIdentity ?? s,
      rowKey: r?.identity.rowKey ?? s,
      bubbleId: r?.identity.bubbleIds[0],
      collapseStableKey: r?.identity.collapseStableKey ?? s,
      edgeOffset: e.scrollTopPx + n.edgeOffsetPx,
      viewportOffsetPx: n.edgeOffsetPx
    }
  };
}
function GYg(t) {
  return t.map(e => e.identity);
}
var qYg,
  WX0 = L({
    "composerReactScrollRestore.react.js"() {
      "use strict";

      E(), eOi(), qn(), Ns(), CR(), Ve(), DX0(), LX0(), FX0(), T8l(), E0l(), qYg = 2;
    }
  });
function OEs(t) {
  return t.kind === "unloaded" || t.kind === "placeholder";
}
function zYg(t) {
  return t < 0 ? -1 : t > 0 ? 1 : 0;
}
function GX0(t) {
  const e = Math.max(0, t.viewportHeight),
    n = t.viewportTop + e,
    i = zYg(t.scrollDirection);
  if (i === 0) return {
    top: t.viewportTop - N6i,
    bottom: n + N6i
  };
  const r = N6i + e * YYg,
    s = N6i + e * XYg;
  return i < 0 ? {
    top: t.viewportTop - r,
    bottom: n + s
  } : {
    top: t.viewportTop - s,
    bottom: n + r
  };
}
function VYg(t, e, n) {
  return t.end >= e && t.start <= n;
}
function qX0(t) {
  return t.bubbles.some(OEs);
}
function KYg(t, e, n) {
  return t.end < e ? e - t.end : t.start > n ? t.start - n : 0;
}
function zX0(t, e) {
  return (n, i) => {
    const r = KYg(n, t, e) - KYg(i, t, e);
    return r === 0 ? n.index - i.index : r;
  };
}
function FEs(t, e, n) {
  for (const i of n) for (const r of i.bubbles) !OEs(r) || e.has(r.bubbleId) || (e.add(r.bubbleId), t.push(r.bubbleId));
}
function VX0(t) {
  const e = zYg(t.scrollDirection),
    n = Math.max(0, t.viewportHeight),
    i = t.viewportTop + n,
    r = GX0(t),
    s = [],
    o = [],
    a = [],
    l = [];
  for (const h of t.rows) if (qX0(h)) {
    if (VYg(h, t.viewportTop, i)) {
      s.push(h);
      continue;
    }
    if (VYg(h, r.top, r.bottom)) {
      if (e < 0) {
        (h.end < t.viewportTop ? o : a).push(h);
        continue;
      }
      if (e > 0) {
        (h.start > i ? o : a).push(h);
        continue;
      }
      l.push(h);
    }
  }
  const c = zX0(t.viewportTop, i);
  s.sort((h, p) => h.index - p.index), o.sort(c), a.sort(c), l.sort(c);
  const u = [],
    d = new Set();
  return FEs(u, d, s), FEs(u, d, o), FEs(u, d, a), FEs(u, d, l), u;
}
var N6i,
  YYg,
  XYg,
  QYg,
  KX0 = L({
    "composerBubblePrefetchPlanner.js"() {
      "use strict";

      E(), N6i = 240, YYg = 2, XYg = .5, QYg = 32;
    }
  });
function YX0(t) {
  const e = new Set(t.alwaysRetainedBubbleIds);
  t.viewportRange !== void 0 && ZYg({
    ...t,
    retainedBubbleIds: e,
    firstIndex: t.viewportRange.firstIndex - mjl,
    lastIndex: t.viewportRange.lastIndex + mjl
  });
  for (const n of t.mountedRowIndexes) JYg({
    ...t,
    retainedBubbleIds: e,
    rowIndex: n
  });
  return t.retainTail && ZYg({
    ...t,
    retainedBubbleIds: e,
    firstIndex: t.rows.length - eXg,
    lastIndex: t.rows.length - 1
  }), e;
}
function XX0(t) {
  return t.loadedNonHumanBubbleIds.filter(e => !t.retainedBubbleIds.has(e));
}
function ZYg(t) {
  const e = Math.max(0, t.firstIndex),
    n = Math.min(t.rows.length - 1, t.lastIndex);
  for (let i = e; i <= n; i++) JYg({
    ...t,
    rowIndex: i
  });
}
function JYg(t) {
  const e = t.rows[t.rowIndex];
  if (e !== void 0) for (const n of t.getRequiredBubbleIds(e)) t.retainedBubbleIds.add(n);
}
var mjl,
  eXg,
  fjl,
  tXg = L({
    "composerBubbleRetention.js"() {
      "use strict";

      E(), mjl = 6, eXg = 8, fjl = 750;
    }
  });
import { useCallback as QX0, useEffect as BEs, useRef as jZt, useState as gjl } from "./react-runtime/react/esm-index-production.js";
function ZX0(t) {
  return !t.followSuspended && t.isPinnedToBottom || Vus({
    scrollTop: t.scrollTop,
    totalHeight: t.totalHeight,
    viewportHeight: t.viewportHeight
  });
}
function JX0(t) {
  return XX0({
    loadedNonHumanBubbleIds: t.source.getLoadedNonHumanBubbleIds(),
    retainedBubbleIds: t.retainedBubbleIds
  });
}
function eQ0(t) {
  const e = t.scrollEpsilonPx ?? iXg,
    i = t.memory !== void 0 && Math.abs(t.scrollTopPx - t.memory.scrollTopPx) <= e ? t.memory : void 0,
    r = i === void 0 ? t.candidateBubbleIds : t.candidateBubbleIds.filter(s => !i.evictedBubbleIds.has(s));
  return r.length === 0 ? {
    evictableBubbleIds: r,
    memory: i
  } : {
    evictableBubbleIds: r,
    memory: {
      scrollTopPx: i?.scrollTopPx ?? t.scrollTopPx,
      evictedBubbleIds: new Set([...(i?.evictedBubbleIds ?? []), ...r])
    }
  };
}
function nXg(t, e) {
  return e === void 0 ? [] : t.find(n => n.rowId === e)?.requiredBubbleIds ?? [];
}