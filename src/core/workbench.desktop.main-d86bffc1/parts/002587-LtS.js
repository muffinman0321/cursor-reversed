function LtS(e) {
  const t = SJy(e.source.subscribeRows, e.source.getRowsSnapshot, e.source.getRowsSnapshot),
    n = iwr(e.getBubbleText);
  n.current = e.getBubbleText;
  const i = iwr(e.source);
  i.current = e.source;
  const r = e.getBubbleText !== void 0,
    s = e.source.sourceId,
    o = znm(() => {
      if (!r || e.epoch === null) return;
      const h = String(e.epoch.id);
      return EtS({
        isEnabled: () => !0,
        getBubbleText: p => n.current?.(p),
        getScrollContainer: () => e.scrollElement ?? void 0,
        getIdentityKey: () => i.current.sourceId,
        getEpochKey: () => h,
        getLastConversationHumanId: () => Tim(i.current.getRowsSnapshot().rows)?.bubbleId,
        cache: ftS(`${s}@${h}`)
      });
    }, [r, e.epoch?.id, e.scrollElement, s]),
    a = IVn(() => {
      if (e.epoch === null) return 0;
      const h = String(e.epoch.id),
        p = [];
      if (o !== void 0 && e.scrollElement !== null) {
        const g = Tim(t.rows),
          f = t.rows.filter(v => v.content.kind === "transcript" && v.content.row.kind === "human" && v.rowId !== g?.rowId);
        if (f.length > 0 && DtS(e.scrollElement, g?.bubbleId)) {
          const v = o.computeRowHeights(f.map(Eim));
          for (let b = 0; b < f.length; b += 1) {
            const y = v[b];
            y !== void 0 && p.push({
              rowId: f[b].rowId,
              sourceRevision: f[b].revision,
              epochId: h,
              heightPx: y
            });
          }
        }
      }
      return e.source.setComputedHeightEpochAndSeeds(h, p), p.length;
    }, [o, e.epoch, e.scrollElement, e.source, t.rows]);
  yJy(() => {
    a();
  }, [a]), qnm(() => {
    const h = e.scrollElement;
    if (h === null || o === void 0 || e.epoch === null) return;
    const p = Ii(h),
      g = p.ResizeObserver,
      f = p.MutationObserver;
    if (g === void 0 || f === void 0) return;
    let v = 0,
      b = !1;
    const y = new WeakSet(),
      w = new WeakMap(),
      E = () => {
        o.invalidateTypography();
      },
      x = () => {
        b || a();
      },
      A = () => {
        v === 0 && (v = p.requestAnimationFrame(() => {
          v = 0, x();
        }));
      },
      M = new g(F => {
        let H = !1;
        for (const B of F) {
          const G = B.target;
          if (!cu(G)) continue;
          const q = B.contentBoxSize[0]?.inlineSize ?? B.contentRect.width;
          !cwr(G) || w.get(G) === q || (w.set(G, q), H = !0);
        }
        H && (E(), A());
      }),
      D = () => {
        for (const F of h.querySelectorAll(lwr)) y.has(F) || (y.add(F), M.observe(F));
      },
      L = F => {
        for (const H of F) for (const B of [...H.addedNodes, ...H.removedNodes]) if (cu(B) && (B.matches(lwr) || B.querySelector(lwr) !== null)) return !0;
        return !1;
      },
      O = new f(F => {
        L(F) && (D(), E(), A());
      });
    return O.observe(h, {
      childList: !0,
      subtree: !0
    }), D(), () => {
      b = !0, O.disconnect(), M.disconnect(), v !== 0 && p.cancelAnimationFrame(v);
    };
  }, [o, e.epoch, e.scrollElement, a]), qnm(() => () => {
    e.source.setComputedHeightEpoch(void 0);
  }, [e.source]);
  const c = IVn(h => {
      if (o === void 0) return;
      const p = new Map(e.source.getRowsSnapshot().rows.map(g => [g.rowId, g]));
      for (const g of h) {
        const f = p.get(g.rowId);
        f?.content.kind !== "transcript" || f.content.row.kind !== "human" || o.recordParitySample(Eim(f), g.heightPx);
      }
    }, [o, e.source]),
    l = IVn(() => o?.getParityCounters() ?? {
      ...PtS
    }, [o]),
    u = IVn(() => {
      a();
    }, [a]);
  return znm(() => ({
    recordCommittedHeights: c,
    getParityCounters: l,
    republishSeeds: u
  }), [l, c, u]);
}
function Eim(e) {
  return {
    kind: e.content.kind === "transcript" ? e.content.row.kind : e.content.kind,
    key: e.rowId,
    bubbleIds: e.bubbleIds
  };
}
I();
import { useCallback as Iim, useMemo as NtS, useState as OtS } from "./react-runtime/react/esm-index-production.js";
Ec(), upr();
import { jsx as FtS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function BtS(e) {
  const {
      getAssistantMessageCopyText: t,
      getScrollableContainer: n,
      services: i
    } = e,
    r = b0(lpr),
    [s, o] = OtS(null),
    a = Iim(h => {
      h || o(null);
    }, []),
    c = NtS(() => i === void 0 ? void 0 : {
      ...i,
      openMenu: o
    }, [i]),
    l = Iim(h => {
      if (i === void 0 || h.nativeEvent.defaultPrevented) return;
      const p = h.target instanceof i.targetWindow.Element ? h.target : null,
        g = i.isGlass && p?.closest('[data-message-role="human"]') !== null,
        f = () => {
          const b = p?.closest('[data-message-role="ai"]')?.getAttribute("data-message-id");
          return !b || t === void 0 ? "" : t(b);
        },
        v = rQy({
          event: h.nativeEvent,
          targetWindow: i.targetWindow,
          scrollableContainer: n() ?? void 0,
          getCopyMessageText: f,
          hideCopy: g,
          clipboardService: i.clipboardService,
          analyticsService: i.analyticsService,
          notificationService: i.notificationService,
          openerService: i.openerService,
          keybindingService: i.keybindingService,
          chatSelectionAddToChatService: r,
          mediaMenuContext: i
        });
      v !== null && o(v);
    }, [r, t, n, i]);
  return {
    menu: FtS(Pjn, {
      onOpenChange: a,
      open: s
    }),
    onContextMenu: l,
    servicesForRows: c
  };
}
I(), Jt(), JZ(), we(), qn(), CC();
import { useCallback as RVn, useEffect as UtS, useRef as uca } from "./react-runtime/react/esm-index-production.js";
I(), Nu();
var _at = {
    kind: "none",
    consume: !1
  },
  MVn = {
    kind: "none",
    consume: !0
  },
  $tS = new Map([["PageUp", {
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
function HtS(e, t) {
  return t ? e.ctrlKey && !e.metaKey : e.metaKey && !e.ctrlKey;
}
function WtS(e, t) {
  const n = HtS(e, t.isMacintosh),
    {
      headers: i,
      selectedBubbleId: r
    } = t,
    s = r === void 0 ? -1 : i.findIndex(o => o.bubbleId === r);
  if (s !== -1) switch (e.key) {
    case "ArrowUp":
    case "k":
      {
        if (e.key === "k" && !n) return _at;
        for (let o = s - 1; o >= 0; o--) {
          const a = i[o];
          if (a.type === kr.HUMAN) return {
            kind: "select-bubble",
            bubbleId: a.bubbleId,
            consume: !0
          };
        }
        return MVn;
      }
    case "ArrowDown":
    case "j":
      {
        if (e.key === "j" && !n) return _at;
        const o = i.filter(l => l.type === kr.HUMAN),
          a = o.findIndex(l => l.bubbleId === r);
        if (a === -1) return MVn;
        const c = o[a + 1];
        return c !== void 0 ? {
          kind: "select-bubble",
          bubbleId: c.bubbleId,
          consume: !0
        } : a === o.length - 1 ? {
          kind: "exit-to-input-bottom",
          consume: !0
        } : MVn;
      }
    case "Enter":
    case "e":
    case "E":
    case "i":
    case "I":
      {
        if (t.isSubagent) return _at;
        const o = i[s];
        return o.type !== kr.HUMAN || t.isBubbleNonEditable(o.bubbleId) ? MVn : {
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
      return _at;
  }
  if (t.isWaitingForReview) return _at;
  switch (e.key) {
    case "ArrowUp":
    case "k":
      return e.key === "k" && !n ? _at : {
        kind: "scroll",
        granularity: "line",
        direction: -1,
        consume: !0
      };
    case "ArrowDown":
    case "j":
      return e.key === "j" && !n ? _at : {
        kind: "scroll",
        granularity: "line",
        direction: 1,
        consume: !0
      };
    default:
      {
        const o = $tS.get(e.key);
        return o === void 0 || e.ctrlKey || e.metaKey ? _at : {
          kind: "scroll",
          ...o,
          consume: !0
        };
      }
  }
}
function GtS(e) {
  return z_n(e) || Lgt(e) || f7g(e) || cu(e) && e.isContentEditable;
}
function jtS(e) {
  const {
      runtime: t,
      source: n,
      getPlaneHandle: i,
      getRootElement: r
    } = e,
    s = uca(!1),
    o = uca(void 0),
    a = uca(0);
  UtS(() => {
    s.current = !1;
    const g = new on();
    return o.current = g, () => {
      s.current = !0, g.dispose(), o.current === g && (o.current = void 0);
    };
  }, [r]);
  const c = RVn(() => {
      o.current?.clear();
    }, []),
    l = RVn(g => {
      if (t?.isSearchMode() === !0) return;
      const f = n.getRowsSnapshot().rows.find(y => y.content.kind === "transcript" && y.content.row.kind === "human" && y.bubbleIds.includes(g));
      if (f === void 0) return;
      i()?.scrollTo({
        kind: "row",
        rowKey: f.rowId,
        edgeOffsetPx: 0
      });
      const v = r()?.ownerDocument.defaultView;
      if (!v) return;
      c();
      const b = o.current;
      b && (b.value = BF(() => {
        const y = t?.getComposerId();
        !s.current && y && iVt({
          composerId: y,
          bubbleId: g
        });
      }, void 0, v));
    }, [c, i, r, t, n]),
    u = RVn(g => {
      if (t === void 0) return;
      const f = r(),
        v = g.target;
      if (f === null || !(v instanceof Node) || (v instanceof Element ? v : v.parentElement)?.closest("[data-react-transcript-root], .composer-messages-container") !== f || GtS(v)) return;
      const y = WtS(g.nativeEvent, {
        isMacintosh: Di,
        headers: t.getHeaders(),
        selectedBubbleId: t.getSelectedBubbleId(),
        isSubagent: t.isSubagent(),
        isWaitingForReview: t.isWaitingForReview(),
        isBubbleNonEditable: t.isBubbleNonEditable
      });
      switch (y.consume && g.preventDefault(), y.kind) {
        case "none":
          return;
        case "select-bubble":
          t.setSelectedBubble(y.bubbleId), l(y.bubbleId);
          return;
        case "exit-to-input-bottom":
          c(), t.exitToInputBottom();
          return;
        case "enter-edit":
          c(), t.enterEdit(y.bubbleId);
          return;
        case "clear-selection-focus-input":
          c(), t.clearSelectionAndFocusInput();
          return;
        case "scroll":
          t.scrollBy(y.granularity, y.direction);
          return;
        default:
          {
            const w = y;
            throw new Error(`Unhandled nav action: ${w}`);
          }
      }
    }, [c, l, r, t]),
    h = RVn(g => {
      if (t === void 0) return;
      const f = ++a.current;
      queueMicrotask(() => {
        if (s.current || f !== a.current) return;
        const v = r();
        (v === null || !v.contains(v.ownerDocument.activeElement)) && t.clearSelectionOnFocusOut();
      });
    }, [r, t]),
    p = RVn(() => {
      const g = r();
      t !== void 0 && g !== null && t.clearEditingOnOutsideClick(g.ownerDocument.activeElement);
    }, [r, t]);
  return {
    onKeyDown: u,
    onBlur: h,
    onClick: p
  };
}
I(), Ct();
import { useCallback as VtS, useLayoutEffect as xim, useMemo as Aim } from "./react-runtime/react/esm-index-production.js";
I();
var qtS = 12;
function ztS(e) {
  const t = new Map();
  for (const n of e) {
    if (n.content.kind !== "transcript" || n.content.row.kind !== "human") continue;
    const i = n.bubbleIds[0];
    i !== void 0 && t.set(i, n.rowId);
  }
  return t;
}
function KtS(e, t) {
  const n = e?.getScrollElement()?.scrollTop ?? e?.getViewport().scrollTopPx ?? 0,
    i = [];
  for (const r of t.values()) {
    const s = e?.getRowPlacement(r);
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
function Rim(e, t) {
  if (e === void 0) return;
  const n = e.getActiveStickyRowId?.();
  if (n !== void 0) {
    for (const [a, c] of t) if (c === n) return a;
  }
  const r = e.getViewport().scrollTopPx;
  let s,
    o = 1 / 0;
  for (const [a, c] of t) {
    const l = e.getRowPlacement(c);
    if (l === void 0) continue;
    const u = l.topPx - r;
    u >= 0 && u < o && (o = u, s = a);
  }
  return s;
}
function YtS(e, t) {
  const n = e?.getRowPlacement(t)?.topPx;
  if (n === void 0) return;
  const i = e?.getViewport(),
    r = i?.scrollTopPx ?? 0,
    s = i?.viewportHeightPx ?? 0;
  if (!(s <= 0)) return n < r - qtS ? "above" : n >= r + s ? "below" : "within";
}
function XtS(e) {
  const t = n => {
    const i = e.getPlaneHandle(),
      {
        targets: r,
        scrollTop: s
      } = KtS(i, e.commands.getHumanRowKeyByBubbleId()),
      o = n(r, s);
    o !== void 0 && i?.scrollTo({
      kind: "row",
      rowKey: o,
      edgeOffsetPx: 0
    });
  };
  return {
    scrollBySmallAmount: n => e.commands.scrollBy("line", n),
    scrollToEdge: n => e.commands.scrollBy("document", n),
    jumpToNextHumanMessage: () => t((n, i) => n.find(r => r.absoluteTop > i + 2)?.rowKey),
    jumpToPrevHumanMessage: () => t((n, i) => {
      let r;
      for (const s of n) s.absoluteTop < i - 2 && (r = s.rowKey);
      return r;
    }),
    getTopVisibleHumanBubbleId: () => Rim(e.getPlaneHandle(), e.commands.getHumanRowKeyByBubbleId()),
    requestEditTopVisibleHumanMessage: () => e.commands.requestEditTopVisibleHumanMessage(Rim(e.getPlaneHandle(), e.commands.getHumanRowKeyByBubbleId())),
    isWithinBottomThreshold: n => {
      const i = e.getPlaneHandle()?.getViewport();
      return i === void 0 ? !0 : aOb(i.totalSizePx, i.viewportHeightPx, i.scrollTopPx, e.commands.getBottomOverscroll(), n);
    },
    scrollToTranscriptRow: (n, i) => {
      e.getPlaneHandle()?.scrollTo({
        kind: "row",
        rowKey: n,
        edgeOffsetPx: i?.offsetPx ?? 0
      });
    },
    getTranscriptRowStartPlacement: n => YtS(e.getPlaneHandle(), n),
    onTranscriptReady: e.onTranscriptReady,
    getScrollViewportElement: () => e.getPlaneHandle()?.getScrollElement() ?? void 0
  };
}
function ZtS(e) {
  const {
      session: t,
      getPlaneHandle: n
    } = e,
    i = Aim(() => new be(), []),
    r = Aim(() => {
      if (t.commands !== void 0) return XtS({
        getPlaneHandle: n,
        commands: t.commands,
        onTranscriptReady: i.event
      });
    }, [n, i, t.commands]);
  return xim(() => (t.runtime.output.onConversationNavigationHandleChange?.(r), () => {
    t.runtime.output.onConversationNavigationHandleChange?.(void 0);
  }), [r, t.runtime.output]), xim(() => () => i.dispose(), [i]), VtS(s => {
    s !== void 0 && i.fire();
  }, [i]);
}
I();
var Mim = "--virtualized-composer-messages-reserved-inline-width";
function QtS({
  scrollElement: e,
  contentShellElement: t
}, n) {
  const i = Math.max(0, e.offsetWidth - e.clientWidth);
  return i === n ? n : (t.style.setProperty(Mim, `${i}px`), e.dataset.scrollbarMode = i > 0 ? "classic" : "overlay", i);
}
I(), ti(), Nu(), Jt(), t_(), Vnt();
var JtS = "glass_transcript_height_tail";
function Dim(e, {
  logExposure: t
}) {
  return e.checkFeatureGate("stable_step_bubble_ids", {
    disableExposureLog: !0
  }) && e.checkFeatureGate(JtS, {
    disableExposureLog: !t
  });
}
var Pim = {
  chatsInMemory: 32,
  heightsPerChat: 1e3,
  foldsPerChat: 200,
  chatsPerSave: 16,
  chatsOnDisk: 64
};
function uwr(e) {
  const t = cee(e, 0) >>> 0,
    n = cee(e, 2654435769) >>> 0;
  return `${t.toString(36)}${n.toString(36)}${e.length.toString(36)}`;
}
var enS = ["font-family", "font-size", "line-height", "letter-spacing", "--cursor-font-size-base", "--cursor-font-size-lg", "--cursor-line-height-base", "--cursor-line-height-lg", "--conversation-text-font-size", "--conversation-font-size", "--conversation-line-height", "--vscode-font-family", "--vscode-editor-font-family", "--vscode-editor-font-size"];
function tnS(e, t) {
  const n = Ii(e),
    i = n.getComputedStyle(e),
    r = enS.map(o => i.getPropertyValue(o).trim()).join(`
`),
    s = e.ownerDocument.fonts;
  return {
    key: `${Math.round(t)}|${n.devicePixelRatio}|${uwr(r)}`,
    isWritable: () => s === void 0 || s.status !== "loading"
  };
}
var nnS = {
  kind: "unhydrated"
};
function inS(e) {
  return yr(() => {
    const t = e.toolFormerData;
    return uwr(JSON.stringify([e.type, e.text ?? "", e.thinking?.text ?? "", e.capabilityType ?? null, t === void 0 ? null : [t.tool, t.name, t.status, t.userDecision ?? null, t.error !== void 0, t.rawArgs ?? ""]]));
  });
}
function rnS(e, t) {
  for (let n = e.length - 1; n >= 0 && e[n].type !== kr.HUMAN; n -= 1) {
    const i = Woe(e[n].bubbleId);
    if (i !== void 0) return i;
  }
  for (const n of t) {
    const i = Woe(n);
    if (i !== void 0) return i;
  }
}
function snS(e, t) {
  for (let n = t + 1; n < e.length; n += 1) {
    const i = e[n];
    if (i.type === kr.HUMAN) return;
    const r = Woe(i.bubbleId);
    if (r !== void 0) return r;
  }
}
var onS = class {
    constructor(e) {
      this.source = e;
    }
    of(e) {
      if (e.content.kind !== "transcript") return;
      const t = e.content.row,
        n = e.bubbleIds.length === 0 && e.requiredBubbleIds.length === 0,
        i = e.bubbleIds.length > 0 ? e.bubbleIds : t.sourceIds;
      if (i.length === 0) return t.kind === "timeBoundary" ? {
        kind: "keyed",
        revision: t.kind
      } : void 0;
      const r = this.source.getHeadersSnapshot(),
        s = this.index(r),
        o = r.headers,
        a = r.isGenerating ? rnS(o, r.generatingBubbleIds) : void 0,
        c = [];
      for (const u of i) {
        const h = s.get(u);
        if (h === void 0) return;
        if (o[h].type === kr.HUMAN) {
          const g = snS(o, h);
          if (g === void 0 || r.isGenerating && g === a) return;
          c.push(`u:${g}`);
          continue;
        }
        const p = Woe(u);
        if (p === void 0 || p === a || r.generatingBubbleIds.includes(u)) return;
        c.push("c");
      }
      const l = [t.kind];
      if (t.kind === "turnActions" ? l.push(`${t.isLastTurn ? "last" : "earlier"}${t.isPending === !0 ? ":pending" : ""}`) : t.kind === "workGroup" && l.push(t.state.kind), n) return l.push(...c.map((u, h) => `${u}:${i[h]}`)), {
        kind: "keyed",
        revision: uwr(l.join(`
`))
      };
      for (let u = 0; u < i.length; u += 1) {
        const h = this.source.getBubbleLoadState(i[u]),
          p = h.status === "loaded" ? h.composerMessage : void 0;
        if (p === void 0) return nnS;
        l.push(`${c[u]}:${inS(p)}`);
      }
      return {
        kind: "keyed",
        revision: uwr(l.join(`
`))
      };
    }
    index(e) {
      if (this.indexed?.snapshot === e) return this.indexed.byBubbleId;
      const t = new Map();
      return e.headers.forEach((n, i) => t.set(n.bubbleId, i)), this.indexed = {
        snapshot: e,
        byBubbleId: t
      }, t;
    }
  },
  dca = class {
    constructor() {
      this.heights = new Map(), this.folds = new Map();
    }
  },
  anS = {
    glass: "composerTranscriptHeightTail:",
    ide: "composerTranscriptHeightTailIde:"
  },
  hca = 1,
  cnS = 3600 * 1e3;
function Lim(e) {
  try {
    const t = JSON.parse(e);
    return t?.v !== hca || typeof t.l != "string" || !Array.isArray(t.h) || !Array.isArray(t.f) ? void 0 : {
      v: hca,
      t: typeof t.t == "number" ? t.t : 0,
      l: t.l,
      h: t.h.filter(n => Array.isArray(n) && typeof n[0] == "string" && typeof n[1] == "string" && typeof n[2] == "number" && n[2] > 0),
      f: t.f.filter(n => Array.isArray(n) && typeof n[0] == "string")
    };
  } catch {
    return;
  }
}
function Nim(e) {
  return JSON.stringify([e.l, e.h, e.f]);
}
var lnS = class {
  constructor(e = Pim, t = "glass") {
    this.limits = e, this.chats = new Map(), this.prefetched = new Map(), this.keyPrefix = anS[t];
  }
  prefetch(e, t) {
    if (this.chats.has(t) || this.prefetched.has(t)) return;
    const n = new dca();
    this.read(e, t, n), this.prefetched.set(t, n), DVn(this.prefetched, this.limits.chatsPerSave);
  }
  open(e, t) {
    const n = this.chats.get(t) ?? this.prefetched.get(t) ?? new dca();
    return this.prefetched.delete(t), this.chats.delete(t), this.chats.set(t, n), DVn(this.chats, this.limits.chatsInMemory), n.read === void 0 && this.read(e, t, n), n.read === "done" ? void 0 : n.read;
  }
  read(e, t, n) {
    n.read = e.cursorDiskKVGet(`${this.keyPrefix}${t}`).then(i => {
      this.install(n, i === void 0 ? void 0 : Lim(i)), n.read = "done";
    }, () => {
      n.read = void 0;
    });
  }
  install(e, t) {
    if (t !== void 0) {
      e.persisted = {
        content: Nim(t),
        savedAt: t.t
      };
      for (const [n, i, r, s] of t.h) e.heights.has(n) || this.putHeight(e, n, {
        revision: i,
        layout: t.l,
        open: s === 1,
        heightPx: r
      });
      for (const [n, i] of t.f) e.folds.has(n) || this.putFold(e, n, i === 1);
    }
  }
  get({
    conversationId: e,
    rowId: t
  }) {
    return this.chats.get(e)?.heights.get(t);
  }
  record({
    conversationId: e,
    rowId: t,
    height: n
  }) {
    const i = this.chat(e),
      r = i.heights.get(t);
    r?.revision === n.revision && r.layout === n.layout && r.open === n.open && r.heightPx === n.heightPx || this.putHeight(i, t, n);
  }
  noteWindow({
    conversationId: e,
    rows: t,
    layout: n
  }) {
    const i = this.chat(e);
    i.window = {
      rowIds: t,
      layout: n
    }, i.openWindow ??= t;
  }
  fold({
    conversationId: e,
    rowId: t
  }) {
    return this.chats.get(e)?.folds.get(t);
  }
  hasFolds(e) {
    return (this.chats.get(e)?.folds.size ?? 0) > 0;
  }
  setFold({
    conversationId: e,
    rowId: t,
    open: n
  }) {
    this.putFold(this.chat(e), t, n);
  }
  async save(e) {
    await Promise.all([...this.chats.values()].map(s => typeof s.read == "object" ? s.read : void 0));
    const t = [],
      n = [],
      i = Date.now();
    let r = this.limits.chatsPerSave;
    for (const [s, o] of [...this.chats].reverse()) {
      const a = o.window;
      if (a === void 0 || o.read !== "done") continue;
      if (r-- <= 0) break;
      const c = [],
        l = [],
        u = new Set([...a.rowIds, ...(o.openWindow ?? [])].map(f => f.rowId));
      for (const f of u) {
        const v = o.heights.get(f);
        v?.layout === a.layout && c.push([f, v.revision, v.heightPx, v.open ? 1 : 0]);
        const b = o.folds.get(f);
        b !== void 0 && l.push([f, b ? 1 : 0]);
      }
      const h = Nim({
          l: a.layout,
          h: c,
          f: l
        }),
        p = h === o.persisted?.content && i - o.persisted.savedAt < cnS;
      if (c.length === 0 || p) continue;
      const g = {
        v: hca,
        t: i,
        l: a.layout,
        h: c,
        f: l
      };
      t.push([`${this.keyPrefix}${s}`, JSON.stringify(g)]), n.push([o, {
        content: h,
        savedAt: i
      }]);
    }
    if (t.length !== 0 && (await e.cursorDiskKVSetBatch(t))) for (const [s, o] of n) s.persisted = o;
  }
  async prune(e) {
    try {
      const t = await e.cursorDiskKVGetPrefixKeys(this.keyPrefix);
      if (t.length <= this.limits.chatsOnDisk) return;
      const n = (await e.cursorDiskKVGetBatch(t)).map(([r, s]) => [r, Lim(s)?.t ?? 0]);
      n.sort((r, s) => s[1] - r[1]);
      const i = n.slice(this.limits.chatsOnDisk).map(([r]) => [r, void 0]);
      i.length > 0 && (await e.cursorDiskKVSetBatch(i));
    } catch {
      return;
    }
  }
  chat(e) {
    let t = this.chats.get(e);
    return t === void 0 && (t = new dca(), this.chats.set(e, t), DVn(this.chats, this.limits.chatsInMemory)), t;
  }
  putHeight(e, t, n) {
    e.heights.delete(t), e.heights.set(t, n), DVn(e.heights, this.limits.heightsPerChat);
  }
  putFold(e, t, n) {
    e.folds.delete(t), e.folds.set(t, n), DVn(e.folds, this.limits.foldsPerChat);
  }
};
function DVn(e, t) {
  for (const n of e.keys()) {
    if (e.size <= t) return;
    e.delete(n);
  }
}
var Oim;
function dwr(e) {
  return Oim ??= new lnS(Pim, e.isGlass === !0 ? "glass" : "ide"), Oim;
}
import { jsx as pca, jsxs as unS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function dnS(e) {
  const {
      session: t,
      renderHostCard: n
    } = e,
    i = Wne(fe => t.host.subscribe(fe), [t.host]),
    r = Wne(() => t.host.getSnapshot(), [t.host]),
    s = KQp(i, r, r),
    o = Wne(fe => t.geometryEpoch.subscribe(fe), [t.geometryEpoch]),
    a = Wne(() => t.geometryEpoch.getRevision(), [t.geometryEpoch]),
    c = KQp(o, a, a),
    [l, u] = iVn(null),
    [h, p] = iVn(null),
    [g, f] = iVn(null),
    [v, b] = iVn(null),
    [y, w] = iVn(null),
    E = ckr(!1),
    x = rWy(() => {
      const fe = t.runtime.computedHeights;
      return fe === void 0 ? void 0 : me => fe.getBubbleText(me);
    }, [t.runtime.computedHeights]),
    A = LtS({
      source: t.source,
      scrollElement: h,
      epoch: y?.epoch ?? null,
      getBubbleText: x
    }),
    M = AtS(A),
    D = Wne(() => A.getParityCounters(), [A]);
  woa(() => (t.runtime.output.onComputedHeightParityChange?.(D), () => {
    t.runtime.output.onComputedHeightParityChange?.(void 0);
  }), [D, t]), woa(() => {
    if (l === null) return;
    let fe = -1,
      me = -1,
      Ce = -1,
      ye = -1,
      ke = -1,
      Re = -1,
      Ne = -1;
    const Ke = () => {
        h === null || v === null || cwr(h) && (Ce = QtS({
          scrollElement: h,
          contentShellElement: v
        }, Ce));
      },
      qe = Qe => {
        const lt = h ?? l;
        for (const xe of Qe) {
          if (!cwr(xe.target)) continue;
          const rt = xe.contentBoxSize[0],
            Ue = rt?.inlineSize ?? xe.contentRect.width,
            mt = rt?.blockSize ?? xe.contentRect.height;
          if (xe.target === g && (ye = Ue), xe.target === lt && (ke = Ue, Re = mt), xe.target === l) {
            const at = xe.borderBoxSize[0]?.inlineSize ?? xe.contentRect.width;
            Math.abs(at - Ne) >= 1 && (Ne = at);
          }
          xe.target === h && Ke();
        }
      },
      je = Qe => {
        const lt = h ?? l;
        Qe === "bootstrap" && (ye = g !== null ? g.clientWidth : -1, ke = lt.clientWidth, Re = lt.clientHeight, Ne = t.source.hasHeightTail ? l.getBoundingClientRect().width : -1, Ke()), t.source.hasHeightTail && Ne > 0 && t.source.setHeightTailLayout(tnS(l, Ne));
        const xe = ye > 0 ? ye : ke,
          rt = Re;
        if (xe <= 0 || rt <= 0 || xe === fe && rt === me) return;
        fe = xe, me = rt;
        const Ue = t.geometryEpoch.capture(lt, xe),
          mt = t.config.initialViewport ?? {
            mode: {
              kind: "pinned-bottom"
            },
            scrollTopPx: 0,
            viewportHeightPx: rt
          };
        w(at => at?.epoch.id === Ue.id && at.initialViewport.scrollTopPx === mt.scrollTopPx && at.initialViewport.viewportHeightPx === mt.viewportHeightPx && at.initialViewport.mode.kind === mt.mode.kind ? at : {
          epoch: Ue,
          initialViewport: mt
        });
      };
    E.current || (E.current = !0, je("bootstrap"));
    const it = Ii(l),
      Ge = it.ResizeObserver;
    if (Ge === void 0) return;
    const Xe = new on();
    let Be = Vnm();
    const dt = () => {
        Xe.clear();
        const Qe = ye > 0 ? ye : ke;
        if (Be.tick({
          widthPx: Qe,
          viewportHeightPx: Re,
          lastCapturedWidthPx: fe,
          lastCapturedViewportHeightPx: me
        }).kind === "capture") {
          je("observed");
          return;
        }
        Xe.value = BF(dt, void 0, it);
      },
      et = new Ge(Qe => {
        qe(Qe), Xe.value || (Be = Vnm(), Xe.value = BF(dt, void 0, it));
      });
    return et.observe(l), h !== null && et.observe(h), g !== null && et.observe(g), () => {
      et.disconnect(), Xe.dispose();
    };
  }, [v, c, g, h, t, l]);
  const L = ckr(void 0),
    O = Wne(() => L.current, []),
    F = ZtS({
      session: t,
      getPlaneHandle: O
    }),
    H = ckr(F);
  woa(() => {
    H.current = F;
  }, [F]);
  const B = Wne(fe => {
      L.current = fe ?? void 0, t.runtime.output.onHandleChange(fe ?? void 0), t.planeHandle.publish(fe ?? void 0), H.current(fe ?? void 0);
    }, [t]),
    G = Wne(fe => {
      t.runtime.output.onScrollStateChange(fe), t.currentRowId.publish(fe.currentRowId);
    }, [t]),
    j = Wne(fe => {
      t.runtime.output.onHoveredPairIndexChange?.(fe);
    }, [t]),
    q = Wne(fe => {
      A.recordCommittedHeights(fe);
    }, [A]),
    z = Wne(() => {
      t.config.onNativeScroll?.();
    }, [t.config]),
    Y = t.runtime.output.onInitialVisibleContentReady,
    Z = t.runtime.output.onVisibleContentDisturbance,
    X = Wne(fe => {
      t.runtime.output.onSidecarContainerChange(fe ?? void 0);
    }, [t]),
    K = Wne(() => h ?? l, [h, l]),
    Q = BtS({
      services: s.uiContextMenuServices,
      getAssistantMessageCopyText: s.getAssistantMessageCopyText,
      getScrollableContainer: K
    }),
    te = Q.onContextMenu,
    ee = ckr(null),
    ne = Wne(fe => {
      ee.current = fe, u(fe);
    }, []),
    oe = Wne(() => ee.current, []),
    ce = jtS({
      runtime: t.keyboardNav,
      source: t.source,
      getPlaneHandle: O,
      getRootElement: oe
    }),
    le = ce.onKeyDown,
    ue = ce.onBlur,
    de = ce.onClick,
    pe = s.hasStandaloneSidecar ? pca("div", {
      className: "composer-messages-standalone-sidecar-host",
      ref: X
    }) : void 0;
  return pca(Cim.Provider, {
    value: M,
    children: unS("div", {
      className: "composer-react-transcript-root",
      "data-perf-surface": "composer-transcript",
      "data-react-transcript-root": "",
      onBlur: ue,
      onClick: de,
      onContextMenu: te,
      onKeyDown: le,
      ref: ne,
      style: {
        height: t.config.maxHeightPx === void 0 ? "100%" : `${t.config.maxHeightPx}px`,
        minHeight: 0,
        maxHeight: t.config.maxHeightPx === void 0 ? void 0 : `${t.config.maxHeightPx}px`,
        outline: "none"
      },
      tabIndex: t.keyboardNav === void 0 ? void 0 : 0,
      children: [Q.menu, y === null ? null : pca(lJy, {
        bubbleLifecycleConfig: t.config.bubbleLifecycleConfig,
        className: t.config.className,
        contentStyle: {
          marginInline: "auto",
          maxWidth: s.conversationMaxWidthCss,
          width: "100%",
          ...t.config.contentStyle
        },
        conversationContext: s.conversationContext,
        epoch: y.epoch,
        followState: s.followSuspended ? {
          kind: "suspended"
        } : {
          kind: "active"
        },
        handleRef: B,
        initialRevealIntent: t.config.initialRevealIntent,
        initialViewport: y.initialViewport,
        localImages: s.localImages,
        onCommittedRowHeights: q,
        onContentShellElementChange: b,
        onHoveredPairIndexChange: j,
        onInitialVisibleContentReady: Y,
        onInteractionSnapshot: G,
        onNativeScroll: z,
        onPlaneContentElementChange: f,
        onScrollElementChange: p,
        onVisibleContentDisturbance: Z,
        overscanRows: t.config.overscanRows,
        renderHostCard: n,
        renderHostRow: t.renderHostRow,
        renderTranscriptRowOverride: t.renderTranscriptRowOverride,
        responseComparisonByRowId: s.responseComparisonByRowId,
        revealFallbackMs: t.config.revealFallbackMs,
        revealSettleConfig: t.config.revealSettleConfig,
        scrollRestore: t.scrollRestore,
        source: t.source,
        stickyEnabled: s.stickyEnabled,
        streamInEnter: t.streamInEnter,
        style: {
          height: t.config.maxHeightPx === void 0 ? "100%" : `${t.config.maxHeightPx}px`,
          maxHeight: t.config.maxHeightPx === void 0 ? void 0 : `${t.config.maxHeightPx}px`,
          "--composer-messages-bottom-inset": `${s.bottomInsetPx}px`
        },
        toolApprovalContext: s.toolApprovalContext,
        openExternalFileProtection: s.openExternalFileProtection,
        trailingSidecarHost: pe,
        turnFeedback: s.turnFeedback,
        uiContextMenuServices: Q.servicesForRows
      })]
    })
  });
}
import { jsx as hnS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function pnS({
  session: e,
  renderHostCard: t
}) {
  return hnS(dnS, {
    renderHostCard: t,
    session: e
  });
}
I(), mi(), Ec();
import { useMemo as Fim } from "./react-runtime/react/esm-index-production.js";
Rae();
import { jsx as Bim } from "./react-runtime/react/esm-jsx-runtime-production.js";
var mnS = 58;
function gnS(e, t) {
  const n = sLv(b0(pne), e),
    i = Fim(() => n.length === 0 ? Bkr : n.map(({
      callId: s,
      anchor: o
    }) => ({
      cardId: s,
      anchor: tLv(o),
      estimatedHeightPx: mnS
    })), [n]),
    r = Fim(() => e === void 0 ? void 0 : s => Bim(fnS, {
      agentId: e,
      callId: s,
      useOpenTranscript: t
    }), [e, t]);
  return {
    hostCards: i,
    renderHostCard: r
  };
}
function fnS({
  agentId: e,
  callId: t,
  useOpenTranscript: n
}) {
  const i = n(e),
    r = b0(pne),
    s = E1u(r, {
      agentId: e,
      callId: t
    }),
    o = I1u(r, s);
  return s === void 0 || o === void 0 ? null : Bim(vLv, {
    onOpenTranscript: i && (() => i(t)),
    status: o
  });
}
Rae();
import { jsx as vnS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function _nS({
  session: e
}) {
  const t = IK_(THe),
    {
      hostCards: n,
      renderHostCard: i
    } = gnS(t ? e.source.composerId : void 0, JZp);
  return zQp(() => {
    e.source.setHostCards(n);
  }, [n, e]), zQp(() => () => e.source.setHostCards(Bkr), [e]), vnS(pnS, {
    renderHostCard: i,
    session: e
  });
}
var bnS = VI(_nS);
I(), Ve(), I(), ti();
function ynS(e, t, n) {
  return n?.(t) ?? e().selectedBubbleId === t;
}
var Uim = pR();
function SnS() {
  return gk(Uim);
}
function knS(e) {
  return _e(Uim.Provider, {
    get value() {
      return {
        ...e.messageContext,
        autoRunConfig: e.autoRunConfig
      };
    },
    get children() {
      return e.children;
    }
  });
}
I(), ti(), zy(), Rp(), Nu(), mi(), Il(), Jt(), gn(), qn(), WFt(), ho(), Tg(), U7n();
import { createElement as RAt } from "./react-runtime/react/esm-index-production.js";
I(), ti();
function MAt(e, t) {
  const [n, i] = $t(yr(() => {
    const r = e();
    return r ? r.value : t;
  }));
  return sn(() => {
    const r = e();
    if (!r) {
      i(() => t);
      return;
    }
    i(() => r.value);
    const s = r.onChange(o => i(() => o));
    Rn(() => s.dispose());
  }), n;
}
function $im() {
  const e = gk(uat),
    t = MAt(() => e()?.header.status, "done"),
    n = He(() => e()?.header.source === "cloud");
  return He(() => n() && t() === "in_progress");
}
I(), mi(), ti(), Rp(), qm(), uu(), ro(), qp(), Hnt(), SPo(), d0(), I(), ti(), ho();
function wnS(e) {
  const t = xr();
  let n = (() => {
      const o = e.bcId();
      return o ? t.cloudEnvironmentLogService.getStartupLoadingState(o) : void 0;
    })(),
    i = e.bcId();
  const [r, s] = $t(n?.value);
  return sn(() => {
    const o = e.bcId();
    if (!o) {
      n?.dispose(), n = void 0, i = void 0, s(void 0);
      return;
    }
    (!n || i !== o) && (n?.dispose(), n = t.cloudEnvironmentLogService.getStartupLoadingState(o), i = o, s(n.value));
    const c = n;
    if (!c) return;
    const l = c.onChange(u => {
      s(u);
    });
    Rn(() => {
      l.dispose();
    });
  }), Rn(() => {
    n?.dispose(), n = void 0, i = void 0;
  }), r;
}
ho(), $N(), hz(), Rit(), GLe(), VOh(), O0o(), I();
function mca(e, t) {
  return e || t;
}
function CnS({
  shouldShow: e,
  hasToolActivity: t,
  hasCustomMessage: n
}) {
  return e && (!t || n);
}
I(), Hf(), ti(), we(), Jqt(), b_();
var hwr = To({
    version: 0,
    service: void 0
  }),
  TnS = To(null, (e, t, n) => {
    t(hwr, {
      version: e(hwr).version + 1,
      service: n.service
    });
  });