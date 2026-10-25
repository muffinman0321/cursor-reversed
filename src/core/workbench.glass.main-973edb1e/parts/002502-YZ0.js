function YZ0(t) {
  let e,
    n = !0;
  const i = t.cache ?? new Map(),
    r = new Set(),
    s = {
      computedRows: 0,
      paritySamples: 0,
      exactMatches: 0,
      mismatchPxSum: 0,
      mismatchPxMax: 0,
      rejectedNotHuman: 0,
      rejectedNoBubbleText: 0,
      rejectedNonTextContent: 0,
      rejectedNoTypography: 0,
      rejectedOverflowRun: 0,
      rejectedWidthSensitive: 0,
      rejectedActionFloorSensitive: 0
    },
    o = g => Qr(g),
    a = g => t.getEpochKey?.() ?? `${t.getIdentityKey()}:${g.clientWidth}:${o(g)?.devicePixelRatio ?? 1}`,
    l = (g, _) => {
      const b = `${g.key}:${_}`;
      r.has(b) || (r.add(b), s[_] += 1);
    },
    c = () => {
      const g = t.getScrollContainer();
      if (g === void 0) return;
      const _ = o(g),
        b = a(g),
        y = t.getLastConversationHumanId?.(),
        S = [];
      for (const k of Array.from(g.querySelectorAll(gQg))) {
        if (!Vc(k)) continue;
        const w = k.querySelector(vQg);
        if (!Vc(w)) continue;
        const T = qZ0(k, w, _),
          I = T?.contentEl.closest('[data-message-kind="human"]')?.getAttribute("data-message-id");
        T !== void 0 && !T.hasColumn && (y === void 0 || y === "" || I !== y) && S.push(T);
      }
      S.sort((k, w) => w.fullWidthPx - k.fullWidthPx);
      for (const k of S) {
        const w = KZ0(k, _);
        if (w === void 0) continue;
        const T = Math.round(zZ0(k) - w.bodyPx);
        if (T < 0 || T > _Qg) continue;
        const I = {
          style: w.style,
          chromePx: T,
          fullWidthPx: k.fullWidthPx,
          narrowWidthPx: k.narrowWidthPx,
          epochKey: b
        };
        return {
          ...I,
          key: mQg(I)
        };
      }
    },
    u = (g, _) => {
      if (!t.isEnabled()) return;
      if (g.kind !== "human") return l(g, "rejectedNotHuman");
      const b = g.bubbleIds[0],
        y = b === void 0 ? void 0 : t.getBubbleText(b);
      if (y === void 0) return l(g, "rejectedNoBubbleText");
      if (y.hasNonTextContent) return l(g, "rejectedNonTextContent");
      if (_ === void 0) return l(g, "rejectedNoTypography");
      const S = `${g.key}@${_.epochKey}`,
        k = i.get(S);
      if (k !== void 0 && k.text === y.text && k.typographyKey === _.key) return k.heightPx;
      const w = d(g, y.text, _);
      return i.set(S, {
        text: y.text,
        typographyKey: _.key,
        heightPx: w
      }), w !== void 0 && (s.computedRows += 1), w;
    },
    d = (g, _, b) => {
      let y, S;
      try {
        y = Rjl(_, b.fullWidthPx, b.style), S = Rjl(_, b.narrowWidthPx, b.style);
      } catch {
        return l(g, "rejectedNoTypography");
      }
      if (y.hasOverflowRun || S.hasOverflowRun) return l(g, "rejectedOverflowRun");
      if (y.lineCount !== S.lineCount) return l(g, "rejectedWidthSensitive");
      const k = pQg(y.heightPx, b.style.lineHeightPx);
      return k < Djl ? l(g, "rejectedActionFloorSensitive") : Math.round(k + b.chromePx);
    },
    h = (g, _) => g === void 0 || _ === void 0 ? _ ?? g : _.epochKey === g.epochKey && _.style.font === g.style.font && _.style.lineHeightPx === g.style.lineHeightPx ? _.fullWidthPx > g.fullWidthPx ? _ : g : _;
  return {
    computeRowHeights: g => {
      if (n) {
        const b = c();
        (b !== void 0 || e !== void 0) && (n = !1, e = h(e, b));
      }
      const _ = e;
      return g.map(b => u(b, _));
    },
    recordParitySample: (g, _) => {
      if (e === void 0) return;
      const b = i.get(`${g.key}@${e.epochKey}`);
      if (b?.heightPx === void 0 || b.typographyKey !== e.key) return;
      const y = g.bubbleIds[0],
        S = y === void 0 ? void 0 : t.getBubbleText(y);
      if (S === void 0 || S.hasNonTextContent || S.text !== b.text) return;
      const k = Math.abs(_ - b.heightPx);
      s.paritySamples += 1, k === 0 ? s.exactMatches += 1 : (s.mismatchPxSum += k, s.mismatchPxMax = Math.max(s.mismatchPxMax, k));
    },
    getParityCounters: () => ({
      ...s
    }),
    resetForIdentity: () => {
      e = void 0, n = !0, i.clear(), r.clear();
    },
    invalidateTypography: () => {
      n = !0;
    }
  };
}
var mQg,
  Pjl,
  EBe,
  fQg,
  gQg,
  vQg,
  _Qg,
  Mjl,
  Djl,
  XZ0 = L({
    "composerReactComputedRowHeights.js"() {
      "use strict";

      E(), jZ0(), qn(), Bg(), T8l(), mQg = t => `${t.style.font}|${t.style.lineHeightPx}|${t.fullWidthPx}|${t.chromePx}`, Pjl = 8, EBe = new Map(), fQg = class extends Map {
        constructor(t) {
          super(), this.identityEpochKey = t, this.admitted = !1;
        }
        set(t, e) {
          return super.set(t, e), this.admitted || (this.admitted = !0, $Z0(this.identityEpochKey, this)), this;
        }
      }, gQg = ".composer-human-message-content", vQg = ".aislash-editor-input-readonly", _Qg = 64, Mjl = 34, Djl = 24;
    }
  });
function bQg(t) {
  return t instanceof Element && t.closest(`[${Eut}]`) !== null;
}
function yDe(t) {
  return !bQg(t);
}
var Eut,
  KTe = L({
    "keepAliveLayoutMeasure.js"() {
      "use strict";

      E(), Eut = "data-keep-alive-hidden";
    }
  });
import { createContext as QZ0, useCallback as F6i, useContext as ZZ0, useEffect as yQg, useLayoutEffect as JZ0, useMemo as SQg, useRef as KEs, useSyncExternalStore as eJ0 } from "./react-runtime/react/esm-index-production.js";
function tJ0() {
  const t = ZZ0(Njl),
    e = KEs(t);
  return e.current = t, F6i(() => {
    e.current?.republishSeeds();
  }, []);
}
function nJ0(t) {
  const e = u$(s => t.recordCommittedHeights(s)),
    n = u$(() => t.getParityCounters()),
    i = u$(() => t.republishSeeds()),
    r = KEs(void 0);
  return r.current ??= {
    recordCommittedHeights: e,
    getParityCounters: n,
    republishSeeds: i
  }, r.current;
}
function iJ0(t) {
  const e = t.querySelector(".stop-button, .restore-button");
  if (!Vc(e)) return !1;
  const n = e.getBoundingClientRect();
  return n.width > 0 && n.height > 0;
}
function kQg(t) {
  for (let e = t.length - 1; e >= 0; e -= 1) {
    const n = t[e];
    if (n.content.kind === "transcript" && n.content.row.kind === "human") return {
      rowId: n.rowId,
      bubbleId: n.bubbleIds[0]
    };
  }
}
function rJ0(t, e) {
  return Array.from(t.querySelectorAll('[data-message-kind="human"]')).some(i => {
    if (!Vc(i) || e !== void 0 && i.getAttribute("data-message-id") === e) return !1;
    const r = i.querySelector(B6i);
    if (!Vc(r) || iJ0(r)) return !1;
    const s = r.querySelector(".aislash-editor-input-readonly");
    return Vc(s) ? (s.textContent ?? "").length >= CQg : !1;
  });
}
function sJ0(t) {
  const e = eJ0(t.source.subscribeRows, t.source.getRowsSnapshot, t.source.getRowsSnapshot),
    n = KEs(t.getBubbleText);
  n.current = t.getBubbleText;
  const i = KEs(t.source);
  i.current = t.source;
  const r = t.getBubbleText !== void 0,
    s = t.source.sourceId,
    o = SQg(() => {
      if (!r || t.epoch === null) return;
      const d = String(t.epoch.id);
      return YZ0({
        isEnabled: () => !0,
        getBubbleText: h => n.current?.(h),
        getScrollContainer: () => t.scrollElement ?? void 0,
        getIdentityKey: () => i.current.sourceId,
        getEpochKey: () => d,
        getLastConversationHumanId: () => kQg(i.current.getRowsSnapshot().rows)?.bubbleId,
        cache: HZ0(`${s}@${d}`)
      });
    }, [r, t.epoch?.id, t.scrollElement, s]),
    a = F6i(() => {
      if (t.epoch === null) return 0;
      const d = String(t.epoch.id),
        h = [];
      if (o !== void 0 && t.scrollElement !== null) {
        const p = kQg(e.rows),
          f = e.rows.filter(g => g.content.kind === "transcript" && g.content.row.kind === "human" && g.rowId !== p?.rowId);
        if (f.length > 0 && rJ0(t.scrollElement, p?.bubbleId)) {
          const g = o.computeRowHeights(f.map(wQg));
          for (let _ = 0; _ < f.length; _ += 1) {
            const b = g[_];
            b !== void 0 && h.push({
              rowId: f[_].rowId,
              sourceRevision: f[_].revision,
              epochId: d,
              heightPx: b
            });
          }
        }
      }
      return t.source.setComputedHeightEpochAndSeeds(d, h), h.length;
    }, [o, t.epoch, t.scrollElement, t.source, e.rows]);
  JZ0(() => {
    a();
  }, [a]), yQg(() => {
    const d = t.scrollElement;
    if (d === null || o === void 0 || t.epoch === null) return;
    const h = Qr(d),
      p = h.ResizeObserver,
      f = h.MutationObserver;
    if (p === void 0 || f === void 0) return;
    let g = 0,
      _ = !1;
    const b = new WeakSet(),
      y = new WeakMap(),
      S = () => {
        o.invalidateTypography();
      },
      k = () => {
        _ || a();
      },
      w = () => {
        g === 0 && (g = h.requestAnimationFrame(() => {
          g = 0, k();
        }));
      },
      T = new p(M => {
        let N = !1;
        for (const O of M) {
          const U = O.target;
          if (!Vc(U)) continue;
          const $ = O.contentBoxSize[0]?.inlineSize ?? O.contentRect.width;
          !yDe(U) || y.get(U) === $ || (y.set(U, $), N = !0);
        }
        N && (S(), w());
      }),
      I = () => {
        for (const M of d.querySelectorAll(B6i)) b.has(M) || (b.add(M), T.observe(M));
      },
      A = M => {
        for (const N of M) for (const O of [...N.addedNodes, ...N.removedNodes]) if (Vc(O) && (O.matches(B6i) || O.querySelector(B6i) !== null)) return !0;
        return !1;
      },
      P = new f(M => {
        A(M) && (I(), S(), w());
      });
    return P.observe(d, {
      childList: !0,
      subtree: !0
    }), I(), () => {
      _ = !0, P.disconnect(), T.disconnect(), g !== 0 && h.cancelAnimationFrame(g);
    };
  }, [o, t.epoch, t.scrollElement, a]), yQg(() => () => {
    t.source.setComputedHeightEpoch(void 0);
  }, [t.source]);
  const l = F6i(d => {
      if (o === void 0) return;
      const h = new Map(t.source.getRowsSnapshot().rows.map(p => [p.rowId, p]));
      for (const p of d) {
        const f = h.get(p.rowId);
        f?.content.kind !== "transcript" || f.content.row.kind !== "human" || o.recordParitySample(wQg(f), p.heightPx);
      }
    }, [o, t.source]),
    c = F6i(() => o?.getParityCounters() ?? {
      ...TQg
    }, [o]),
    u = F6i(() => {
      a();
    }, [a]);
  return SQg(() => ({
    recordCommittedHeights: l,
    getParityCounters: c,
    republishSeeds: u
  }), [c, l, u]);
}
function wQg(t) {
  return {
    kind: t.content.kind === "transcript" ? t.content.row.kind : t.content.kind,
    key: t.rowId,
    bubbleIds: t.bubbleIds
  };
}
var Njl,
  B6i,
  CQg,
  TQg,
  EQg = L({
    "useComposerReactComputedHeightSeeds.react.js"() {
      "use strict";

      E(), Rt(), qn(), XZ0(), KTe(), Njl = QZ0(void 0), B6i = ".composer-human-message-content", CQg = 80, TQg = {
        computedRows: 0,
        paritySamples: 0,
        exactMatches: 0,
        mismatchPxSum: 0,
        mismatchPxMax: 0,
        rejectedNotHuman: 0,
        rejectedNoBubbleText: 0,
        rejectedNonTextContent: 0,
        rejectedNoTypography: 0,
        rejectedOverflowRun: 0,
        rejectedWidthSensitive: 0,
        rejectedActionFloorSensitive: 0
      };
    }
  });
import { useCallback as IQg, useMemo as oJ0, useState as aJ0 } from "./react-runtime/react/esm-index-production.js";
import { jsx as lJ0 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function cJ0(t) {
  const {
      getAssistantMessageCopyText: e,
      getScrollableContainer: n,
      services: i
    } = t,
    r = jh(rRt),
    [s, o] = aJ0(null),
    a = IQg(d => {
      d || o(null);
    }, []),
    l = oJ0(() => i === void 0 ? void 0 : {
      ...i,
      openMenu: o
    }, [i]),
    c = IQg(d => {
      if (i === void 0 || d.nativeEvent.defaultPrevented) return;
      const h = d.target instanceof i.targetWindow.Element ? d.target : null,
        p = i.isGlass && h?.closest('[data-message-role="human"]') !== null,
        f = () => {
          const _ = h?.closest('[data-message-role="ai"]')?.getAttribute("data-message-id");
          return !_ || e === void 0 ? "" : e(_);
        },
        g = oX0({
          event: d.nativeEvent,
          targetWindow: i.targetWindow,
          scrollableContainer: n() ?? void 0,
          getCopyMessageText: f,
          hideCopy: p,
          clipboardService: i.clipboardService,
          analyticsService: i.analyticsService,
          notificationService: i.notificationService,
          openerService: i.openerService,
          keybindingService: i.keybindingService,
          chatSelectionAddToChatService: r,
          mediaMenuContext: i
        });
      g !== null && o(g);
    }, [r, e, n, i]);
  return {
    menu: lJ0(KNi, {
      onOpenChange: a,
      open: s
    }),
    onContextMenu: c,
    servicesForRows: l
  };
}
var uJ0 = L({
  "useComposerReactSurfaceContextMenu.react.js"() {
    "use strict";

    E(), pAt(), Nc(), sRt(), wut();
  }
});
function dJ0(t, e) {
  return e ? t.ctrlKey && !t.metaKey : t.metaKey && !t.ctrlKey;
}
function hJ0(t, e) {
  const n = dJ0(t, e.isMacintosh),
    {
      headers: i,
      selectedBubbleId: r
    } = e,
    s = r === void 0 ? -1 : i.findIndex(o => o.bubbleId === r);
  if (s !== -1) switch (t.key) {
    case "ArrowUp":
    case "k":
      {
        if (t.key === "k" && !n) return Iut;
        for (let o = s - 1; o >= 0; o--) {
          const a = i[o];
          if (a.type === qr.HUMAN) return {
            kind: "select-bubble",
            bubbleId: a.bubbleId,
            consume: !0
          };
        }
        return FLn;
      }
    case "ArrowDown":
    case "j":
      {
        if (t.key === "j" && !n) return Iut;
        const o = i.filter(c => c.type === qr.HUMAN),
          a = o.findIndex(c => c.bubbleId === r);
        if (a === -1) return FLn;
        const l = o[a + 1];
        return l !== void 0 ? {
          kind: "select-bubble",
          bubbleId: l.bubbleId,
          consume: !0
        } : a === o.length - 1 ? {
          kind: "exit-to-input-bottom",
          consume: !0
        } : FLn;
      }
    case "Enter":
    case "e":
    case "E":
    case "i":
    case "I":
      {
        if (e.isSubagent) return Iut;
        const o = i[s];
        return o.type !== qr.HUMAN || e.isBubbleNonEditable(o.bubbleId) ? FLn : {
          kind: "enter-edit",
          bubbleId: o.bubbleId,
          consume: !0
        };
      }
    case "Escape":
      return {
        kind: "clear-selection-focus-input",
        consume: !0
      };
    default:
      return Iut;
  }
  if (e.isWaitingForReview) return Iut;
  switch (t.key) {
    case "ArrowUp":
    case "k":
      return t.key === "k" && !n ? Iut : {
        kind: "scroll",
        granularity: "line",
        direction: -1,
        consume: !0
      };
    case "ArrowDown":
    case "j":
      return t.key === "j" && !n ? Iut : {
        kind: "scroll",
        granularity: "line",
        direction: 1,
        consume: !0
      };
    default:
      {
        const o = xQg.get(t.key);
        return o === void 0 || t.ctrlKey || t.metaKey ? Iut : {
          kind: "scroll",
          ...o,
          consume: !0
        };
      }
  }
}
var Iut,
  FLn,
  xQg,
  pJ0 = L({
    "composerTranscriptKeyboardNav.js"() {
      "use strict";

      E(), ju(), Iut = {
        kind: "none",
        consume: !1
      }, FLn = {
        kind: "none",
        consume: !0
      }, xQg = new Map([["PageUp", {
        granularity: "page",
        direction: -1
      }], ["PageDown", {
        granularity: "page",
        direction: 1
      }], ["Home", {
        granularity: "document",
        direction: -1
      }], ["End", {
        granularity: "document",
        direction: 1
      }]]);
    }
  });
import { useCallback as U6i, useEffect as mJ0, useRef as Ljl } from "./react-runtime/react/esm-index-production.js";
function fJ0(t) {
  return g7t(t) || ant(t) || OXd(t) || Vc(t) && t.isContentEditable;
}
function gJ0(t) {
  const {
      runtime: e,
      source: n,
      getPlaneHandle: i,
      getRootElement: r
    } = t,
    s = Ljl(!1),
    o = Ljl(void 0),
    a = Ljl(0);
  mJ0(() => {
    s.current = !1;
    const p = new ei();
    return o.current = p, () => {
      s.current = !0, p.dispose(), o.current === p && (o.current = void 0);
    };
  }, [r]);
  const l = U6i(() => {
      o.current?.clear();
    }, []),
    c = U6i(p => {
      if (e?.isSearchMode() === !0) return;
      const f = n.getRowsSnapshot().rows.find(b => b.content.kind === "transcript" && b.content.row.kind === "human" && b.bubbleIds.includes(p));
      if (f === void 0) return;
      i()?.scrollTo({
        kind: "row",
        rowKey: f.rowId,
        edgeOffsetPx: 0
      });
      const g = r()?.ownerDocument.defaultView;
      if (!g) return;
      l();
      const _ = o.current;
      _ && (_.value = H1(() => {
        const b = e?.getComposerId();
        !s.current && b && sxn({
          composerId: b,
          bubbleId: p
        });
      }, void 0, g));
    }, [l, i, r, e, n]),
    u = U6i(p => {
      if (e === void 0) return;
      const f = r(),
        g = p.target;
      if (f === null || !(g instanceof Node) || (g instanceof Element ? g : g.parentElement)?.closest("[data-react-transcript-root], .composer-messages-container") !== f || fJ0(g)) return;
      const b = hJ0(p.nativeEvent, {
        isMacintosh: vr,
        headers: e.getHeaders(),
        selectedBubbleId: e.getSelectedBubbleId(),
        isSubagent: e.isSubagent(),
        isWaitingForReview: e.isWaitingForReview(),
        isBubbleNonEditable: e.isBubbleNonEditable
      });
      switch (b.consume && p.preventDefault(), b.kind) {
        case "none":
          return;
        case "select-bubble":
          e.setSelectedBubble(b.bubbleId), c(b.bubbleId);
          return;
        case "exit-to-input-bottom":
          l(), e.exitToInputBottom();
          return;
        case "enter-edit":
          l(), e.enterEdit(b.bubbleId);
          return;
        case "clear-selection-focus-input":
          l(), e.clearSelectionAndFocusInput();
          return;
        case "scroll":
          e.scrollBy(b.granularity, b.direction);
          return;
        default:
          {
            const y = b;
            throw new Error(`Unhandled nav action: ${y}`);
          }
      }
    }, [l, c, r, e]),
    d = U6i(p => {
      if (e === void 0) return;
      const f = ++a.current;
      queueMicrotask(() => {
        if (s.current || f !== a.current) return;
        const g = r();
        (g === null || !g.contains(g.ownerDocument.activeElement)) && e.clearSelectionOnFocusOut();
      });
    }, [r, e]),
    h = U6i(() => {
      const p = r();
      e !== void 0 && p !== null && e.clearEditingOnOutsideClick(p.ownerDocument.activeElement);
    }, [r, e]);
  return {
    onKeyDown: u,
    onBlur: d,
    onClick: h
  };
}
var vJ0 = L({
  "useComposerTranscriptKeyboardNav.react.js"() {
    "use strict";

    E(), qn(), CR(), Ve(), Ri(), LC(), pJ0();
  }
});
function _J0(t) {
  const e = new Map();
  for (const n of t) {
    if (n.content.kind !== "transcript" || n.content.row.kind !== "human") continue;
    const i = n.bubbleIds[0];
    i !== void 0 && e.set(i, n.rowId);
  }
  return e;
}
function bJ0(t, e) {
  const n = t?.getScrollElement()?.scrollTop ?? t?.getViewport().scrollTopPx ?? 0,
    i = [];
  for (const r of e.values()) {
    const s = t?.getRowPlacement(r);
    s !== void 0 && i.push({
      rowKey: r,
      absoluteTop: s.topPx
    });
  }
  return {
    targets: i,
    scrollTop: n
  };
}
function AQg(t, e) {
  if (t === void 0) return;
  const n = t.getActiveStickyRowId?.();
  if (n !== void 0) {
    for (const [a, l] of e) if (l === n) return a;
  }
  const r = t.getViewport().scrollTopPx;
  let s,
    o = 1 / 0;
  for (const [a, l] of e) {
    const c = t.getRowPlacement(l);
    if (c === void 0) continue;
    const u = c.topPx - r;
    u >= 0 && u < o && (o = u, s = a);
  }
  return s;
}
function yJ0(t, e) {
  const n = t?.getRowPlacement(e)?.topPx;
  if (n === void 0) return;
  const i = t?.getViewport(),
    r = i?.scrollTopPx ?? 0,
    s = i?.viewportHeightPx ?? 0;
  if (!(s <= 0)) return n < r - RQg ? "above" : n >= r + s ? "below" : "within";
}
function SJ0(t) {
  const e = n => {
    const i = t.getPlaneHandle(),
      {
        targets: r,
        scrollTop: s
      } = bJ0(i, t.commands.getHumanRowKeyByBubbleId()),
      o = n(r, s);
    o !== void 0 && i?.scrollTo({
      kind: "row",
      rowKey: o,
      edgeOffsetPx: 0
    });
  };
  return {
    scrollBySmallAmount: n => t.commands.scrollBy("line", n),
    scrollToEdge: n => t.commands.scrollBy("document", n),
    jumpToNextHumanMessage: () => e((n, i) => n.find(r => r.absoluteTop > i + 2)?.rowKey),
    jumpToPrevHumanMessage: () => e((n, i) => {
      let r;
      for (const s of n) s.absoluteTop < i - 2 && (r = s.rowKey);
      return r;
    }),
    getTopVisibleHumanBubbleId: () => AQg(t.getPlaneHandle(), t.commands.getHumanRowKeyByBubbleId()),
    requestEditTopVisibleHumanMessage: () => t.commands.requestEditTopVisibleHumanMessage(AQg(t.getPlaneHandle(), t.commands.getHumanRowKeyByBubbleId())),
    isWithinBottomThreshold: n => {
      const i = t.getPlaneHandle()?.getViewport();
      return i === void 0 ? !0 : weg(i.totalSizePx, i.viewportHeightPx, i.scrollTopPx, t.commands.getBottomOverscroll(), n);
    },
    scrollToTranscriptRow: (n, i) => {
      t.getPlaneHandle()?.scrollTo({
        kind: "row",
        rowKey: n,
        edgeOffsetPx: i?.offsetPx ?? 0
      });
    },
    getTranscriptRowStartPlacement: n => yJ0(t.getPlaneHandle(), n),
    onTranscriptReady: t.onTranscriptReady,
    getScrollViewportElement: () => t.getPlaneHandle()?.getScrollElement() ?? void 0
  };
}
var RQg,
  PQg = L({
    "composerReactTranscriptCommands.js"() {
      "use strict";

      E(), XMi(), RQg = 12;
    }
  });
import { useCallback as kJ0, useLayoutEffect as MQg, useMemo as DQg } from "./react-runtime/react/esm-index-production.js";
function wJ0(t) {
  const {
      session: e,
      getPlaneHandle: n
    } = t,
    i = DQg(() => new Ze(), []),
    r = DQg(() => {
      if (e.commands !== void 0) return SJ0({
        getPlaneHandle: n,
        commands: e.commands,
        onTranscriptReady: i.event
      });
    }, [n, i, e.commands]);
  return MQg(() => (e.runtime.output.onConversationNavigationHandleChange?.(r), () => {
    e.runtime.output.onConversationNavigationHandleChange?.(void 0);
  }), [r, e.runtime.output]), MQg(() => () => i.dispose(), [i]), kJ0(s => {
    s !== void 0 && i.fire();
  }, [i]);
}
var CJ0 = L({
  "useComposerReactTranscriptCommands.react.js"() {
    "use strict";

    E(), qt(), PQg();
  }
});
function TJ0({
  scrollElement: t,
  contentShellElement: e
}, n) {
  const i = Math.max(0, t.offsetWidth - t.clientWidth);
  return i === n ? n : (e.style.setProperty(Ojl, `${i}px`), t.dataset.scrollbarMode = i > 0 ? "classic" : "overlay", i);
}
var Ojl,
  NQg = L({
    "composerReservedInlineWidth.js"() {
      "use strict";

      E(), Ojl = "--virtualized-composer-messages-reserved-inline-width";
    }
  });
function LQg(t, {
  logExposure: e
}) {
  return t.checkFeatureGate("stable_step_bubble_ids", {
    disableExposureLog: !0
  }) && t.checkFeatureGate(BQg, {
    disableExposureLog: !e
  });
}
function YEs(t) {
  const e = Ode(t, 0) >>> 0,
    n = Ode(t, 2654435769) >>> 0;
  return `${e.toString(36)}${n.toString(36)}${t.length.toString(36)}`;
}
function EJ0(t, e) {
  const n = Qr(t),
    i = n.getComputedStyle(t),
    r = UQg.map(o => i.getPropertyValue(o).trim()).join(`
`),
    s = t.ownerDocument.fonts;
  return {
    key: `${Math.round(e)}|${n.devicePixelRatio}|${YEs(r)}`,
    isWritable: () => s === void 0 || s.status !== "loading"
  };
}
function IJ0(t) {
  return ws(() => {
    const e = t.toolFormerData;
    return YEs(JSON.stringify([t.type, t.text ?? "", t.thinking?.text ?? "", t.capabilityType ?? null, e === void 0 ? null : [e.tool, e.name, e.status, e.userDecision ?? null, e.error !== void 0, e.rawArgs ?? ""]]));
  });
}
function xJ0(t, e) {
  for (let n = t.length - 1; n >= 0 && t[n].type !== qr.HUMAN; n -= 1) {
    const i = Ibe(t[n].bubbleId);
    if (i !== void 0) return i;
  }
  for (const n of e) {
    const i = Ibe(n);
    if (i !== void 0) return i;
  }
}
function AJ0(t, e) {
  for (let n = e + 1; n < t.length; n += 1) {
    const i = t[n];
    if (i.type === qr.HUMAN) return;
    const r = Ibe(i.bubbleId);
    if (r !== void 0) return r;
  }
}
function OQg(t) {
  try {
    const e = JSON.parse(t);
    return e?.v !== ZEs || typeof e.l != "string" || !Array.isArray(e.h) || !Array.isArray(e.f) ? void 0 : {
      v: ZEs,
      t: typeof e.t == "number" ? e.t : 0,
      l: e.l,
      h: e.h.filter(n => Array.isArray(n) && typeof n[0] == "string" && typeof n[1] == "string" && typeof n[2] == "number" && n[2] > 0),
      f: e.f.filter(n => Array.isArray(n) && typeof n[0] == "string")
    };
  } catch {
    return;
  }
}
function FQg(t) {
  return JSON.stringify([t.l, t.h, t.f]);
}
function j6i(t, e) {
  for (const n of t.keys()) {
    if (t.size <= e) return;
    t.delete(n);
  }
}
function XEs(t) {
  return qQg ??= new GQg(Fjl, t.isGlass === !0 ? "glass" : "ide"), qQg;
}
var BQg,
  Fjl,
  UQg,
  jQg,
  $Qg,
  QEs,
  HQg,
  ZEs,
  WQg,
  GQg,
  qQg,
  JEs = L({
    "composerTranscriptHeightTail.js"() {
      "use strict";

      E(), _i(), ju(), qn(), yy(), VTt(), BQg = "glass_transcript_height_tail", Fjl = {
        chatsInMemory: 32,
        heightsPerChat: 1e3,
        foldsPerChat: 200,
        chatsPerSave: 16,
        chatsOnDisk: 64
      }, UQg = ["font-family", "font-size", "line-height", "letter-spacing", "--cursor-font-size-base", "--cursor-font-size-lg", "--cursor-line-height-base", "--cursor-line-height-lg", "--conversation-text-font-size", "--conversation-font-size", "--conversation-line-height", "--vscode-font-family", "--vscode-editor-font-family", "--vscode-editor-font-size"], jQg = {
        kind: "unhydrated"
      }, $Qg = class {
        constructor(t) {
          this.source = t;
        }
        of(t) {
          if (t.content.kind !== "transcript") return;
          const e = t.content.row,
            n = t.bubbleIds.length === 0 && t.requiredBubbleIds.length === 0,
            i = t.bubbleIds.length > 0 ? t.bubbleIds : e.sourceIds;
          if (i.length === 0) return e.kind === "timeBoundary" ? {
            kind: "keyed",
            revision: e.kind
          } : void 0;
          const r = this.source.getHeadersSnapshot(),
            s = this.index(r),
            o = r.headers,
            a = r.isGenerating ? xJ0(o, r.generatingBubbleIds) : void 0,
            l = [];
          for (const u of i) {
            const d = s.get(u);
            if (d === void 0) return;
            if (o[d].type === qr.HUMAN) {
              const p = AJ0(o, d);
              if (p === void 0 || r.isGenerating && p === a) return;
              l.push(`u:${p}`);
              continue;
            }
            const h = Ibe(u);
            if (h === void 0 || h === a || r.generatingBubbleIds.includes(u)) return;
            l.push("c");
          }
          const c = [e.kind];
          if (e.kind === "turnActions" ? c.push(`${e.isLastTurn ? "last" : "earlier"}${e.isPending === !0 ? ":pending" : ""}`) : e.kind === "workGroup" && c.push(e.state.kind), n) return c.push(...l.map((u, d) => `${u}:${i[d]}`)), {
            kind: "keyed",
            revision: YEs(c.join(`
`))
          };
          for (let u = 0; u < i.length; u += 1) {
            const d = this.source.getBubbleLoadState(i[u]),
              h = d.status === "loaded" ? d.composerMessage : void 0;
            if (h === void 0) return jQg;
            c.push(`${l[u]}:${IJ0(h)}`);
          }
          return {
            kind: "keyed",
            revision: YEs(c.join(`
`))
          };
        }
        index(t) {
          if (this.indexed?.snapshot === t) return this.indexed.byBubbleId;
          const e = new Map();
          return t.headers.forEach((n, i) => e.set(n.bubbleId, i)), this.indexed = {
            snapshot: t,
            byBubbleId: e
          }, e;
        }
      }, QEs = class {
        constructor() {
          this.heights = new Map(), this.folds = new Map();
        }
      }, HQg = {
        glass: "composerTranscriptHeightTail:",
        ide: "composerTranscriptHeightTailIde:"
      }, ZEs = 1, WQg = 3600 * 1e3, GQg = class {
        constructor(t = Fjl, e = "glass") {
          this.limits = t, this.chats = new Map(), this.prefetched = new Map(), this.keyPrefix = HQg[e];
        }
        prefetch(t, e) {
          if (this.chats.has(e) || this.prefetched.has(e)) return;
          const n = new QEs();
          this.read(t, e, n), this.prefetched.set(e, n), j6i(this.prefetched, this.limits.chatsPerSave);
        }
        open(t, e) {
          const n = this.chats.get(e) ?? this.prefetched.get(e) ?? new QEs();
          return this.prefetched.delete(e), this.chats.delete(e), this.chats.set(e, n), j6i(this.chats, this.limits.chatsInMemory), n.read === void 0 && this.read(t, e, n), n.read === "done" ? void 0 : n.read;
        }
        read(t, e, n) {
          n.read = t.cursorDiskKVGet(`${this.keyPrefix}${e}`).then(i => {
            this.install(n, i === void 0 ? void 0 : OQg(i)), n.read = "done";
          }, () => {
            n.read = void 0;
          });
        }
        install(t, e) {
          if (e !== void 0) {
            t.persisted = {
              content: FQg(e),
              savedAt: e.t
            };
            for (const [n, i, r, s] of e.h) t.heights.has(n) || this.putHeight(t, n, {
              revision: i,
              layout: e.l,
              open: s === 1,
              heightPx: r
            });
            for (const [n, i] of e.f) t.folds.has(n) || this.putFold(t, n, i === 1);
          }
        }
        get({
          conversationId: t,
          rowId: e
        }) {
          return this.chats.get(t)?.heights.get(e);
        }
        record({
          conversationId: t,
          rowId: e,
          height: n
        }) {
          const i = this.chat(t),
            r = i.heights.get(e);
          r?.revision === n.revision && r.layout === n.layout && r.open === n.open && r.heightPx === n.heightPx || this.putHeight(i, e, n);
        }
        noteWindow({
          conversationId: t,
          rows: e,
          layout: n
        }) {
          const i = this.chat(t);
          i.window = {
            rowIds: e,
            layout: n
          }, i.openWindow ??= e;
        }
        fold({
          conversationId: t,
          rowId: e
        }) {
          return this.chats.get(t)?.folds.get(e);
        }
        hasFolds(t) {
          return (this.chats.get(t)?.folds.size ?? 0) > 0;
        }
        setFold({
          conversationId: t,
          rowId: e,
          open: n
        }) {
          this.putFold(this.chat(t), e, n);
        }
        async save(t) {
          await Promise.all([...this.chats.values()].map(s => typeof s.read == "object" ? s.read : void 0));
          const e = [],
            n = [],
            i = Date.now();
          let r = this.limits.chatsPerSave;
          for (const [s, o] of [...this.chats].reverse()) {
            const a = o.window;
            if (a === void 0 || o.read !== "done") continue;
            if (r-- <= 0) break;
            const l = [],
              c = [],
              u = new Set([...a.rowIds, ...(o.openWindow ?? [])].map(f => f.rowId));
            for (const f of u) {
              const g = o.heights.get(f);
              g?.layout === a.layout && l.push([f, g.revision, g.heightPx, g.open ? 1 : 0]);
              const _ = o.folds.get(f);
              _ !== void 0 && c.push([f, _ ? 1 : 0]);
            }
            const d = FQg({
                l: a.layout,
                h: l,
                f: c
              }),
              h = d === o.persisted?.content && i - o.persisted.savedAt < WQg;
            if (l.length === 0 || h) continue;
            const p = {
              v: ZEs,
              t: i,
              l: a.layout,
              h: l,
              f: c
            };
            e.push([`${this.keyPrefix}${s}`, JSON.stringify(p)]), n.push([o, {
              content: d,
              savedAt: i
            }]);
          }
          if (e.length !== 0 && (await t.cursorDiskKVSetBatch(e))) for (const [s, o] of n) s.persisted = o;
        }
        async prune(t) {
          try {
            const e = await t.cursorDiskKVGetPrefixKeys(this.keyPrefix);
            if (e.length <= this.limits.chatsOnDisk) return;
            const n = (await t.cursorDiskKVGetBatch(e)).map(([r, s]) => [r, OQg(s)?.t ?? 0]);
            n.sort((r, s) => s[1] - r[1]);
            const i = n.slice(this.limits.chatsOnDisk).map(([r]) => [r, void 0]);
            i.length > 0 && (await t.cursorDiskKVSetBatch(i));
          } catch {
            return;
          }
        }
        chat(t) {
          let e = this.chats.get(t);
          return e === void 0 && (e = new QEs(), this.chats.set(t, e), j6i(this.chats, this.limits.chatsInMemory)), e;
        }
        putHeight(t, e, n) {
          t.heights.delete(e), t.heights.set(e, n), j6i(t.heights, this.limits.heightsPerChat);
        }
        putFold(t, e, n) {
          t.folds.delete(e), t.folds.set(e, n), j6i(t.folds, this.limits.foldsPerChat);
        }
      };
    }
  });
import { useCallback as xme, useLayoutEffect as Bjl, useMemo as RJ0, useRef as eIs, useState as $6i, useSyncExternalStore as zQg } from "./react-runtime/react/esm-index-production.js";
import { jsx as Ujl, jsxs as PJ0 } from "./react-runtime/react/esm-jsx-runtime-production.js";