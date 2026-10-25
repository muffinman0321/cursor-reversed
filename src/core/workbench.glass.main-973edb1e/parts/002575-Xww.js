function Xww(t) {
  const e = t.virtualItems.map(_ => _.index),
    n = new Set(e),
    i = vbv(e),
    r = new Map(t.renderedRows.map(_ => [_.index, _])),
    s = t.scrollTop,
    o = t.scrollTop + t.viewportHeight,
    a = [],
    l = [],
    c = [],
    u = [];
  let d = -1,
    h = -1;
  const p = t.rows.map((_, b) => {
      const y = t.measurements[b],
        S = t.estimateSize(_),
        k = r.get(b),
        w = y?.start ?? 0,
        T = y?.size ?? S,
        I = y?.end ?? w + T,
        A = n.has(b),
        P = y !== void 0 && I >= s && w <= o,
        M = t.getBubbleIndexes(_),
        N = vbv(M);
      let O = 0;
      P && (d === -1 && (d = b), h = b);
      for (let U = 0; U < _.bubbleIds.length; U++) {
        const j = _.bubbleIds[U],
          $ = M[U] ?? -1;
        if (A && l.push($), P && c.push($), t.isBubbleLoaded(_, j)) {
          O++, a.push($);
          continue;
        }
        P && u.push($);
      }
      return {
        index: b,
        key: _.key,
        kind: _.kind,
        reactRowKind: _.reactRow?.kind,
        sourceCount: _.reactRow?.sourceIds.length ?? _.bubbleIds.length,
        pairIndex: _.pairIndex,
        bubbleStartIndex: N.startIndex,
        bubbleEndIndex: N.endIndex,
        bubbleCount: _.bubbleIds.length,
        loadedBubbleCount: O,
        start: w,
        size: T,
        end: I,
        estimatedSize: S,
        isMounted: A,
        isVisible: P,
        isMeasured: y !== void 0,
        isLoaded: O === _.bubbleIds.length,
        isActiveSticky: t.activeStickyIndex === b,
        renderedStart: k?.start,
        renderedHeight: k?.height,
        reactMeasuredRowKey: k?.reactMeasuredRowKey,
        reactMeasuredHeight: k?.reactMeasuredHeight,
        mapTopPercent: _bv(w / Math.max(t.totalSize, 1) * 100),
        mapHeightPercent: Math.max(.4, _bv(T / Math.max(t.totalSize, 1) * 100))
      };
    }),
    f = Math.max(0, t.totalSize - t.scrollTop - t.viewportHeight),
    g = {
      composerId: t.composerId,
      rowCount: t.rows.length,
      totalBubbleCount: t.totalBubbleCount,
      loadedBubbleCount: new Set(t.loadedBubbleIndexes).size,
      loadedRenderedBubbleCount: new Set(a).size,
      loadedBubbleIndexRanges: PFi(t.loadedBubbleIndexes),
      loadedRenderedBubbleIndexRanges: PFi(a),
      mountedBubbleIndexRanges: PFi(l),
      visibleBubbleIndexRanges: PFi(c),
      unloadedVisibleBubbleIndexRanges: PFi(u),
      totalSize: t.totalSize,
      scrollTop: t.scrollTop,
      viewportHeight: t.viewportHeight,
      distanceFromBottom: f,
      mountedStartIndex: i.startIndex,
      mountedEndIndex: i.endIndex,
      visibleStartIndex: d,
      visibleEndIndex: h,
      overscanRows: t.overscanRows,
      isAtBottom: t.isAtBottom,
      isConversationSwitchScrollPending: t.isConversationSwitchScrollPending,
      activeStickyIndex: t.activeStickyIndex,
      lastPairSpacerHeight: t.lastPairSpacerHeight,
      itemKeyChurn: t.itemKeyChurn,
      rows: p,
      reactPlaneGeometry: t.reactPlaneGeometry
    };
  return {
    ...g,
    issues: Yww(g)
  };
}
function Qww(t) {
  xRt.push(t), xRt.length > SRs && (CRs += xRt.length - SRs, xRt.splice(0, xRt.length - SRs));
}
function Zww(t) {
  const e = t.issues.map(i => i.type).join(","),
    n = [t.composerId, t.rowCount, t.loadedBubbleCount, t.totalBubbleCount, t.mountedStartIndex, t.mountedEndIndex, Math.round(t.scrollTop), Math.round(t.distanceFromBottom), e].join("|");
  n !== wRs && (wRs = n, Qww({
    timestamp: Date.now(),
    composerId: t.composerId,
    rowCount: t.rowCount,
    loadedBubbleCount: t.loadedBubbleCount,
    totalBubbleCount: t.totalBubbleCount,
    mountedStartIndex: t.mountedStartIndex,
    mountedEndIndex: t.mountedEndIndex,
    scrollTop: t.scrollTop,
    distanceFromBottom: t.distanceFromBottom,
    issues: t.issues.map(i => i.type)
  }));
}
function bbv(t) {
  xXl = t;
  for (const e of kRs) e(t);
  Zww(t);
}
function yRs() {
  xXl = void 0;
}
function Jww(t, e) {
  const n = {
    getSnapshot: () => {
      const i = e.computeSnapshot?.();
      return i !== void 0 && bbv(i), xXl;
    },
    subscribeSnapshot: i => (kRs.add(i), () => kRs.delete(i)),
    getEvents: () => [...xRt],
    getEventOverflowCount: () => CRs,
    clearEvents: () => {
      xRt.length = 0, wRs = "", CRs = 0;
    },
    getItemKeyChurn: e.getItemKeyChurn,
    resetItemKeyChurn: e.resetItemKeyChurn,
    isSnapshotEnabled: kbv,
    setSnapshotEnabled: Vww,
    isMapVisible: e.isMapVisible,
    setMapVisible: e.setMapVisible,
    getEngineKind: e.getEngineKind,
    getReactPinTrace: () => e.getReactPinTrace?.(),
    getComputedHeightParity: e.getComputedHeightParity
  };
  return t.__cursorComposerVirtualizationDebug = n, () => {
    t.__cursorComposerVirtualizationDebug === n && delete t.__cursorComposerVirtualizationDebug;
  };
}
var ybv,
  IXl,
  SRs,
  Sbv,
  kbv,
  wbv,
  xXl,
  kRs,
  wRs,
  xRt,
  CRs,
  eCw = L({
    "composerVirtualizationDebug.js"() {
      "use strict";

      E(), _i(), ybv = 48, IXl = 8, SRs = 320, Sbv = 1, [kbv, wbv] = Yt(!1), kRs = new Set(), wRs = "", xRt = [], CRs = 0;
    }
  }),
  tCw = L({
    "compactTerminalToolCalls.js"() {
      "use strict";

      E();
    }
  });
function nCw() {
  const t = as(),
    [e] = XIt(L0r, t.configurationService, B0r, "user"),
    [n] = XIt(O0r, t.configurationService, U0r, "user");
  return vt(() => Ivi(t.workbenchEnvironmentService.isGlass ? e() : n()));
}
function iCw() {
  return nCw();
}
var rCw = L({
  "conversationDensity.js"() {
    "use strict";

    E(), Rt(), _i(), ba(), tCw(), QIt(), Vo();
  }
});
function sCw(t, e, n) {
  if (t.type === qr.HUMAN) return n.hideHumanMessages || !htw(t) ? "" : ((t.richText ? Sts(t.richText) : fZg(xes(t.text))) ?? "").trim();
  if (t.capabilityType === lo.SUMMARIZATION) return "";
  if (n.promoteSentMessages) {
    const i = cTt(t.toolFormerData) ?? JCi(t.toolFormerData);
    return i === void 0 ? "" : dci({
      value: i.message
    }).trim();
  }
  return dci({
    value: wts(t.text ?? t.richText ?? "")
  }).trim();
}
function oCw(t, e, n) {
  const i = sCw(t, e, n);
  return i.length === 0 ? [] : [{
    target: J_s,
    text: i
  }];
}
var Cbv = L({
    "composerFindTextProjection.js"() {
      "use strict";

      E(), zo(), ju(), og(), g8t(), Tts(), Vg(), wXt(), $Zg(), tIs(), KI();
    }
  }),
  Tbv = L({
    "ComposerTranscript.css"() {}
  }),
  aCw = L({
    "VirtualizedComposerMessages.css"() {}
  });
import { createElement as IJt } from "./react-runtime/react/esm-index-production.js";
function lCw(t) {
  if (t === void 0) return {};
  const e = {};
  for (const [n, i] of Object.entries(t)) {
    const r = n.startsWith("--") || !n.includes("-") ? n : n.replace(/-([a-z])/g, (s, o) => o.toUpperCase());
    e[r] = i;
  }
  return e;
}
function cCw(t) {
  return {
    key: t.rowId,
    kind: t.content.kind === "transcript" ? "react-transcript-row" : t.content.kind === "host-rendered" ? t.content.payload.kind : t.content.kind,
    pairIndex: t.pairIndex,
    bubbleIds: t.bubbleIds,
    reactRow: t.content.kind === "transcript" ? t.content.row : void 0
  };
}