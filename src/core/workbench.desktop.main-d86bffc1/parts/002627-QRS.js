function QRS(e) {
  const t = e.virtualItems.map(b => b.index),
    n = new Set(t),
    i = ypm(t),
    r = new Map(e.renderedRows.map(b => [b.index, b])),
    s = e.scrollTop,
    o = e.scrollTop + e.viewportHeight,
    a = [],
    c = [],
    l = [],
    u = [];
  let h = -1,
    p = -1;
  const g = e.rows.map((b, y) => {
      const w = e.measurements[y],
        E = e.estimateSize(b),
        x = r.get(y),
        A = w?.start ?? 0,
        M = w?.size ?? E,
        D = w?.end ?? A + M,
        L = n.has(y),
        O = w !== void 0 && D >= s && A <= o,
        F = e.getBubbleIndexes(b),
        H = ypm(F);
      let B = 0;
      O && (h === -1 && (h = y), p = y);
      for (let G = 0; G < b.bubbleIds.length; G++) {
        const j = b.bubbleIds[G],
          q = F[G] ?? -1;
        if (L && c.push(q), O && l.push(q), e.isBubbleLoaded(b, j)) {
          B++, a.push(q);
          continue;
        }
        O && u.push(q);
      }
      return {
        index: y,
        key: b.key,
        kind: b.kind,
        reactRowKind: b.reactRow?.kind,
        sourceCount: b.reactRow?.sourceIds.length ?? b.bubbleIds.length,
        pairIndex: b.pairIndex,
        bubbleStartIndex: H.startIndex,
        bubbleEndIndex: H.endIndex,
        bubbleCount: b.bubbleIds.length,
        loadedBubbleCount: B,
        start: A,
        size: M,
        end: D,
        estimatedSize: E,
        isMounted: L,
        isVisible: O,
        isMeasured: w !== void 0,
        isLoaded: B === b.bubbleIds.length,
        isActiveSticky: e.activeStickyIndex === y,
        renderedStart: x?.start,
        renderedHeight: x?.height,
        reactMeasuredRowKey: x?.reactMeasuredRowKey,
        reactMeasuredHeight: x?.reactMeasuredHeight,
        mapTopPercent: Spm(A / Math.max(e.totalSize, 1) * 100),
        mapHeightPercent: Math.max(.4, Spm(M / Math.max(e.totalSize, 1) * 100))
      };
    }),
    f = Math.max(0, e.totalSize - e.scrollTop - e.viewportHeight),
    v = {
      composerId: e.composerId,
      rowCount: e.rows.length,
      totalBubbleCount: e.totalBubbleCount,
      loadedBubbleCount: new Set(e.loadedBubbleIndexes).size,
      loadedRenderedBubbleCount: new Set(a).size,
      loadedBubbleIndexRanges: xqn(e.loadedBubbleIndexes),
      loadedRenderedBubbleIndexRanges: xqn(a),
      mountedBubbleIndexRanges: xqn(c),
      visibleBubbleIndexRanges: xqn(l),
      unloadedVisibleBubbleIndexRanges: xqn(u),
      totalSize: e.totalSize,
      scrollTop: e.scrollTop,
      viewportHeight: e.viewportHeight,
      distanceFromBottom: f,
      mountedStartIndex: i.startIndex,
      mountedEndIndex: i.endIndex,
      visibleStartIndex: h,
      visibleEndIndex: p,
      overscanRows: e.overscanRows,
      isAtBottom: e.isAtBottom,
      isConversationSwitchScrollPending: e.isConversationSwitchScrollPending,
      activeStickyIndex: e.activeStickyIndex,
      lastPairSpacerHeight: e.lastPairSpacerHeight,
      itemKeyChurn: e.itemKeyChurn,
      rows: g,
      reactPlaneGeometry: e.reactPlaneGeometry
    };
  return {
    ...v,
    issues: ZRS(v)
  };
}
function JRS(e) {
  qAt.push(e), qAt.length > Aha && (Pha += qAt.length - Aha, qAt.splice(0, qAt.length - Aha));
}
function eMS(e) {
  const t = e.issues.map(i => i.type).join(","),
    n = [e.composerId, e.rowCount, e.loadedBubbleCount, e.totalBubbleCount, e.mountedStartIndex, e.mountedEndIndex, Math.round(e.scrollTop), Math.round(e.distanceFromBottom), t].join("|");
  n !== Dha && (Dha = n, JRS({
    timestamp: Date.now(),
    composerId: e.composerId,
    rowCount: e.rowCount,
    loadedBubbleCount: e.loadedBubbleCount,
    totalBubbleCount: e.totalBubbleCount,
    mountedStartIndex: e.mountedStartIndex,
    mountedEndIndex: e.mountedEndIndex,
    scrollTop: e.scrollTop,
    distanceFromBottom: e.distanceFromBottom,
    issues: e.issues.map(i => i.type)
  }));
}
function kpm(e) {
  Rha = e;
  for (const t of Mha) t(e);
  eMS(e);
}
function OCr() {
  Rha = void 0;
}
function tMS(e, t) {
  const n = {
    getSnapshot: () => {
      const i = t.computeSnapshot?.();
      return i !== void 0 && kpm(i), Rha;
    },
    subscribeSnapshot: i => (Mha.add(i), () => Mha.delete(i)),
    getEvents: () => [...qAt],
    getEventOverflowCount: () => Pha,
    clearEvents: () => {
      qAt.length = 0, Dha = "", Pha = 0;
    },
    getItemKeyChurn: t.getItemKeyChurn,
    resetItemKeyChurn: t.resetItemKeyChurn,
    isSnapshotEnabled: zRS,
    setSnapshotEnabled: YRS,
    isMapVisible: t.isMapVisible,
    setMapVisible: t.setMapVisible,
    getEngineKind: t.getEngineKind,
    getReactPinTrace: () => t.getReactPinTrace?.(),
    getComputedHeightParity: t.getComputedHeightParity
  };
  return e.__cursorComposerVirtualizationDebug = n, () => {
    e.__cursorComposerVirtualizationDebug === n && delete e.__cursorComposerVirtualizationDebug;
  };
}
I(), mi(), ti(), xo(), I(), Q$e(), ho();
function nMS() {
  const e = xr(),
    [t] = Z$e(Fis, e.configurationService, Bis, "user"),
    [n] = Z$e(CSi, e.configurationService, TSi, "user");
  return He(() => PNs(e.workbenchEnvironmentService.isGlass ? t() : n()));
}
function iMS() {
  return nMS();
}
I(), Il(), Nu(), qm(), S$(), jzi(), If(), SF();
function rMS(e, t, n) {
  if (e.type === kr.HUMAN) return n.hideHumanMessages || !HiS(e) ? "" : ((e.richText ? YYd(e.richText) : Kim(dzi(e.text))) ?? "").trim();
  if (e.capabilityType === fs.SUMMARIZATION) return "";
  if (n.promoteSentMessages) {
    const i = Ktt(e.toolFormerData) ?? CFn(e.toolFormerData);
    return i === void 0 ? "" : p6e({
      value: i.message
    }).trim();
  }
  return p6e({
    value: fmo(e.text ?? e.richText ?? "")
  }).trim();
}
function sMS(e, t, n) {
  const i = rMS(e, t, n);
  return i.length === 0 ? [] : [{
    target: mYo,
    text: i
  }];
}
Eyp();
var wpm = ipr,
  oMS = 5;
function aMS(e) {
  if (e === void 0) return {};
  const t = {};
  for (const [n, i] of Object.entries(e)) {
    const r = n.startsWith("--") || !n.includes("-") ? n : n.replace(/-([a-z])/g, (s, o) => o.toUpperCase());
    t[r] = i;
  }
  return t;
}
function cMS(e) {
  return {
    key: e.rowId,
    kind: e.content.kind === "transcript" ? "react-transcript-row" : e.content.kind === "host-rendered" ? e.content.payload.kind : e.content.kind,
    pairIndex: e.pairIndex,
    bubbleIds: e.bubbleIds,
    reactRow: e.content.kind === "transcript" ? e.content.row : void 0
  };
}