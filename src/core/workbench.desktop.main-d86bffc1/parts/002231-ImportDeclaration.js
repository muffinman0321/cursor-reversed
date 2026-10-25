import { useCallback as CZ_ } from "./react-runtime/react/esm-index-production.js";
function Jmp() {
  const e = qi(OF),
    t = CZ_(() => mee(e.getColorTheme().type) ? "dark" : "light", [e]);
  return zx(e.onDidColorThemeChange, t);
}
var egp = W({
  "use-workbench-appearance.react.js"() {
    "use strict";

    I(), mne(), yC(), w4(), Ec();
  }
});
function Dhr(e) {
  return {
    async listMarketplacePlugins(t) {
      return await (await e.dashboardClient()).listMarketplacePlugins(new Ltt(t), {
        headers: od(zn())
      });
    },
    async listMarketplaces(t) {
      return await (await e.dashboardClient()).listMarketplaces(new DOn(t), {
        headers: od(zn())
      });
    },
    async listUserPluginInstalls(t) {
      return await (await e.dashboardClient()).listUserPluginInstalls(new yqi(t), {
        headers: od(zn())
      });
    },
    async getPlugin(t) {
      return await (await e.dashboardClient()).getPlugin(new Suo(t), {
        headers: od(zn())
      });
    },
    async installUserPlugin(t) {
      return await (await e.dashboardClient()).installUserPlugin(new Ntt(t), {
        headers: od(zn())
      });
    },
    async installTeamPlugin(t) {
      return await (await e.dashboardClient()).installTeamPlugin(new Sjt(t), {
        headers: od(zn())
      });
    },
    async updateUserPluginInstall(t) {
      return await (await e.dashboardClient()).updateUserPluginInstall(new Iuo(t), {
        headers: od(zn())
      });
    },
    async uninstallUserPlugin(t) {
      return await (await e.dashboardClient()).uninstallUserPlugin(new Sqi(t), {
        headers: od(zn())
      });
    },
    async uninstallTeamPlugin(t) {
      return await (await e.dashboardClient()).uninstallTeamPlugin(new kqi(t), {
        headers: od(zn())
      });
    },
    async addMarketplace(t) {
      return await (await e.dashboardClient()).addMarketplace(new Fuo(t), {
        headers: od(zn())
      });
    },
    async removeMarketplace(t) {
      return await (await e.dashboardClient()).removeMarketplace(new Cqi(t), {
        headers: od(zn())
      });
    },
    async registerMarketplaceAndPlugins(t) {
      return await (await e.dashboardClient()).registerMarketplaceAndPlugins(new fCt(t), {
        headers: od(zn())
      });
    }
  };
}
var Phr = W({
  "grpcPluginsProvider.js"() {
    "use strict";

    I(), $u(), eo(), Cw();
  }
});
function TZ_({
  ownerAgentId: e,
  sourcePath: t
}) {
  return Ae.from({
    scheme: "vscode-remote",
    authority: `background-composer+${e}`,
    path: t
  });
}
function B7o({
  ownerAgentId: e,
  workspaceRootPath: t
}) {
  const i = Lzi(t || XU) || e;
  return Zr(tgp.with({
    scheme: "vscode-remote",
    authority: `background-composer+${e}`
  }), fFn, i, "canvases");
}
async function Lhr(e, t, n, i) {
  if (Vue(e.fsPath)) return {
    canvasPath: e.fsPath,
    kind: "source",
    sourceResource: e
  };
  if (!Rul(e.path)) return;
  const r = Mul(_o(e));
  if (r === void 0) return;
  const s = i?.sourceDirectory ?? (await Vzt(t.getWorkspace(), n)),
    o = Zr(s, r);
  return {
    canvasPath: o.fsPath,
    kind: "bundle",
    sourceResource: o
  };
}
var tgp,
  L7n = W({
    "canvasLinkTarget.js"() {
      "use strict";

      I(), Sc(), Il(), Ui(), Qt(), UR(), S2(), tgp = Ae.file("/home/ubuntu");
    }
  });
function EZ_(e) {
  if (!(typeof e != "object" || e === null || !("kind" in e))) {
    if (e.kind === "focused") return {
      kind: "focused"
    };
    if (e.kind === "agent" && "agentId" in e && typeof e.agentId == "string") return {
      kind: "agent",
      agentId: e.agentId
    };
  }
}
var ngp,
  N7n,
  gst = W({
    "agentWindowTabPersistence.js"() {
      "use strict";

      I(), nt(), ngp = "editor-panel-group", N7n = vn("glassTabPersistenceService");
    }
  });
function igp(e) {
  return e.kind === "undirected" ? 0 : e.direction;
}
var U7o,
  rgp,
  $7o = W({
    "geometry.ts"() {
      "use strict";

      I(), U7o = {
        kind: "undirected"
      }, rgp = 9007199254740991;
    }
  });
function H7o(e, t) {
  return Math.min(Math.max(t, 0), Math.max(0, e));
}
function IZ_(e) {
  return {
    ...{
      rowIndex: e.rowIndex,
      stableIdentity: e.row.stableIdentity,
      rowKey: e.row.rowKey,
      bubbleId: e.row.bubbleIds[0],
      collapseStableKey: e.row.collapseStableKey,
      edgeOffset: e.edgeOffset,
      viewportOffsetPx: e.viewportOffsetPx
    },
    mode: "read",
    edge: "top"
  };
}
function xZ_(e) {
  let t = 0,
    n = e.measurements.length - 1,
    i = -1;
  for (; t <= n;) {
    const o = Math.floor((t + n) / 2),
      a = e.measurements[o];
    if (a === void 0) return;
    a.end > e.scrollOffset + uE ? (i = o, n = o - 1) : t = o + 1;
  }
  if (i < 0) return;
  const r = e.measurements[i],
    s = r === void 0 ? void 0 : e.rows[r.index];
  if (!(r === void 0 || s === void 0)) return IZ_({
    row: s,
    rowIndex: r.index,
    edgeOffset: r.start,
    viewportOffsetPx: r.start - e.scrollOffset
  });
}
function Nhr(e) {
  const t = e.isRowIndexUsable ?? (() => !0),
    n = l => l.stableIdentity === e.anchor.stableIdentity || l.collapseStableKey === e.anchor.collapseStableKey || l.rowKey === e.anchor.rowKey || e.anchor.bubbleId !== void 0 && l.bubbleIds.includes(e.anchor.bubbleId),
    i = e.rows[e.anchor.rowIndex];
  if (i !== void 0 && n(i) && t(e.anchor.rowIndex)) return e.anchor.rowIndex;
  const r = l => {
      for (let u = 0; u < e.rows.length; u++) {
        const h = e.rows[u];
        if (!(h === void 0 || !l(h) || !t(u))) return u;
      }
    },
    s = r(l => l.stableIdentity === e.anchor.stableIdentity);
  if (s !== void 0) return s;
  const o = r(l => l.collapseStableKey === e.anchor.collapseStableKey);
  if (o !== void 0) return o;
  const a = r(l => l.rowKey === e.anchor.rowKey);
  if (a !== void 0) return a;
  const c = e.anchor.bubbleId;
  if (c !== void 0) return r(l => l.bubbleIds.includes(c));
}
function AZ_(e) {
  if (e.anchor === void 0) return {
    kind: "skip",
    reason: "no-anchor"
  };
  if (!e.initReady) return {
    kind: "skip",
    reason: "not-ready"
  };
  if (e.pinnedFollowing) return {
    kind: "skip",
    reason: "pinned-following"
  };
  if (e.anchor.mode === "bottom") return {
    kind: "rebase",
    anchorDisposition: "rebase-read"
  };
  if (e.anchor.mode === "read" && e.isStreaming) return {
    kind: "skip",
    reason: "streaming-hold"
  };
  const t = e.anchor.mode === "preserve-once" ? "rebase-read" : "retain";
  if (e.resolvedOffset === void 0) return {
    kind: "rebase",
    anchorDisposition: t
  };
  let n;
  switch (e.anchor.mode) {
    case "read":
      n = H7o(e.liveScrollTop + e.resolvedOffset - e.anchor.edgeOffset, e.maxScrollTop);
      break;
    case "preserve-once":
      n = H7o(e.resolvedOffset - e.anchor.viewportOffsetPx, e.maxScrollTop);
      break;
  }
  const i = n - e.liveScrollTop;
  if (Math.abs(i) < uE) return {
    kind: "noop",
    anchorDisposition: t
  };
  if (e.anchor.mode === "read" && e.isUserScrolling && e.userScrollDir > 0 && i < 0) {
    const r = Math.max(e.structuralDeltaPx?.() ?? 0, i);
    if (Math.abs(r) < uE) return {
      kind: "skip",
      reason: "user-scrolling"
    };
    const s = H7o(e.liveScrollTop + r, e.maxScrollTop);
    return {
      kind: "adjust",
      targetScrollTop: s,
      deltaPx: s - e.liveScrollTop,
      anchorDisposition: t
    };
  }
  return {
    kind: "adjust",
    targetScrollTop: n,
    deltaPx: i,
    anchorDisposition: t
  };
}
var uE,
  fst = W({
    "viewport-anchor.ts"() {
      "use strict";

      I(), uE = 1;
    }
  });
function RZ_(e) {
  return e < 0 ? -1 : e > 0 ? 1 : 0;
}
function sgp(e) {
  return e.isUserPointerDown || e.msSinceUserScrollInput <= e.userInputWindowMs;
}
function MZ_(e, t) {
  const n = igp(e.userInput);
  return sgp(e) && (n === 0 || t === 0 || n === t);
}
function DZ_(e) {
  if (!e.isScrolling) return {
    kind: "settled"
  };
  if (e.isProgrammaticScrollActive) return {
    kind: "programmatic"
  };
  const t = RZ_(e.clampedOffset - e.lastObservedScrollOffset);
  return MZ_(e, t) ? {
    kind: "reader",
    direction: t
  } : e.viewportHeight !== e.lastObservedViewportHeight ? {
    kind: "geometry-change",
    of: "viewport"
  } : Math.abs(e.totalHeight - e.lastObservedTotalHeight) > e.nearBottomThresholdPx ? {
    kind: "geometry-change",
    of: "content"
  } : {
    kind: "foreign",
    direction: t
  };
}
function ogp(e) {
  const t = e.totalHeight - e.clampedOffset - e.viewportHeight,
    n = t <= e.nearBottomThresholdPx,
    i = DZ_(e),
    r = n && e.totalHeight - e.viewportHeight < e.lastObservedTotalHeight - e.lastObservedViewportHeight,
    s = i.kind === "reader" ? i.direction === -1 && !r : i.kind === "foreign" && i.direction === -1 && !n;
  if (e.isReady && s) return {
    atBottom: n,
    attribution: i,
    event: {
      kind: "release-requested",
      reason: i.kind === "reader" ? "attributed-scroll-away" : "unattributed-scroll-away"
    }
  };
  const o = e.userInput.kind === "scroll" && e.userInput.direction === -1 && e.msSinceUserScrollInput <= e.userInputWindowMs && e.clampedOffset < uE && t >= uE;
  if (e.isReady && o) return {
    atBottom: n,
    attribution: i,
    event: {
      kind: "release-requested",
      reason: "scroll-away-at-top-edge"
    }
  };
  const a = e.totalHeight < e.lastObservedTotalHeight,
    l = e.lastObservedTotalHeight - e.lastObservedScrollOffset - e.lastObservedViewportHeight <= e.nearBottomThresholdPx,
    u = e.allowAutomaticRelatch && a && l,
    h = e.allowAutomaticRelatch && i.kind === "settled" && !sgp(e) && !(a && !l),
    p = e.allowScrollRangeClosedRelatch && e.totalHeight - e.viewportHeight <= e.nearBottomThresholdPx && e.lastObservedTotalHeight - e.lastObservedViewportHeight > e.nearBottomThresholdPx;
  let g;
  return i.kind === "reader" && i.direction === 1 ? g = "attributed-scroll-to-bottom" : i.kind === "foreign" && i.direction === 1 ? g = "unattributed-scroll-to-bottom" : u ? g = "content-shrink-at-bottom" : h ? g = "idle-at-bottom" : p && (g = "scroll-range-closed"), e.isReady && n && g !== void 0 ? {
    atBottom: n,
    attribution: i,
    event: {
      kind: "pin-requested",
      reason: g
    }
  } : {
    atBottom: n,
    attribution: i,
    event: {
      kind: "neutral",
      reason: e.isReady ? i.kind === "programmatic" ? "programmatic-scroll" : n ? "near-bottom" : "unqualified-observation" : "not-ready"
    }
  };
}
function agp(e, t) {
  switch (t.kind) {
    case "release-requested":
      return e.kind === "pinned" ? {
        state: {
          kind: "released"
        },
        reason: {
          kind: "released",
          reason: t.reason
        }
      } : {
        state: e,
        reason: {
          kind: "retained",
          reason: "already-released"
        }
      };
    case "pin-requested":
      return e.kind === "released" ? {
        state: {
          kind: "pinned"
        },
        reason: {
          kind: "pinned",
          reason: t.reason
        }
      } : {
        state: e,
        reason: {
          kind: "retained",
          reason: "already-pinned"
        }
      };
    case "neutral":
      return {
        state: e,
        reason: {
          kind: "retained",
          reason: t.reason
        }
      };
    default:
      {
        const n = t;
        throw new TypeError(`unknown bottom pin event ${JSON.stringify(n)}`);
      }
  }
}
var cgp = W({
  "bottom-pin.ts"() {
    "use strict";

    I(), $7o(), fst();
  }
});
function Ope(e) {
  if (!Number.isFinite(e) || e < 0) throw new RangeError(`committedPx requires a finite non-negative number, got ${e}`);
  return Math.round(e);
}
function W7o(e) {
  if (!Number.isFinite(e) || e < 0) throw new RangeError(`estimatePx requires a finite non-negative number, got ${e}`);
  return e;
}
function Ohr(e) {
  if (!Number.isFinite(e) || e < 0) throw new RangeError(`driftPx requires a finite non-negative number, got ${e}`);
  return e;
}
function oIe(e) {
  if (e.length === 0) throw new RangeError("rowId requires a non-empty string");
  return e;
}
function G7o(e) {
  if (e.length === 0) throw new RangeError("partId requires a non-empty string");
  return e;
}
function j7o(e) {
  return OZ_(e, "revisionId");
}
function lgp(e) {
  if (e.length === 0) throw new RangeError("typographyEpoch requires a non-empty string");
  return e;
}
function PZ_(e) {
  return Bhr(e, "CommitId");
}
function ugp(e) {
  return Bhr(e, "MeasurementOrder");
}
function LZ_(e) {
  return Bhr(e, "NavigationId");
}
function NZ_(e) {
  return Bhr(e, "RevisionId");
}
function Fhr(e, t) {
  return e + t;
}
function OZ_(e, t) {
  if (!Number.isSafeInteger(e) || e < 0) throw new RangeError(`${t} requires a non-negative safe integer, got ${e}`);
  return e;
}
function Bhr(e, t) {
  if (!Number.isSafeInteger(e) || e < 0 || e >= Number.MAX_SAFE_INTEGER) throw new RangeError(`${t} cannot advance from ${e}`);
  return e + 1;
}
var dgp,
  hgp,
  pgp,
  AZt,
  Gye = W({
    "brands.ts"() {
      "use strict";

      I(), dgp = 0, hgp = 0, pgp = 0, AZt = 0;
    }
  });
function mgp(e) {
  return JSON.stringify([e.schemaVersion, e.contentWidthPx, e.typography, e.zoomFactor, e.dprBucket]);
}
function FZ_(e) {
  let t = 3735928559,
    n = 1103547991;
  for (let i = 0; i < e.length; i++) {
    const r = e.charCodeAt(i);
    t = Math.imul(t ^ r, 2654435761), n = Math.imul(n ^ r, 1597334677);
  }
  return t = Math.imul(t ^ t >>> 16, 2246822507) ^ Math.imul(n ^ n >>> 13, 3266489909), n = Math.imul(n ^ n >>> 16, 2246822507) ^ Math.imul(t ^ t >>> 13, 3266489909), (n >>> 0).toString(36) + "-" + (t >>> 0).toString(36);
}
function BZ_(e) {
  return `${e.schemaVersion}:${e.contentWidthPx}:${e.zoomFactor}:${e.dprBucket}:${FZ_(mgp(e))}`;
}
function Uhr(e) {
  return {
    ...e,
    id: BZ_(e)
  };
}
function UZ_(e, t) {
  return Uhr({
    contentWidthPx: t,
    typography: e.typography,
    zoomFactor: e.zoomFactor,
    dprBucket: e.dprBucket,
    schemaVersion: e.schemaVersion
  });
}
var V7o = W({
  "environment.ts"() {
    "use strict";

    I();
  }
});
function $hr({
  prev: e,
  next: t
}) {
  const n = Math.min(e.length, t.length);
  let i = 0;
  for (; i < n && e[i] === t[i];) i++;
  let r = 0;
  for (; r < n - i && e[e.length - 1 - r] === t[t.length - 1 - r];) r++;
  return {
    at: i,
    removedCount: e.length - i - r,
    insertedCount: t.length - i - r
  };
}
function Hhr(e) {
  const t = new Map();
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    if (i !== void 0) {
      if (t.has(i.rowId)) throw fgp(i.rowId, n);
      t.set(i.rowId, n);
    }
  }
  return {
    derivation: {
      kind: "fresh"
    },
    depth: 0,
    indexOf: n => t.get(n)
  };
}
function $Z_(e, t) {
  return ggp(e, $hr(t), t);
}
function ggp(e, t, {
  prev: n,
  next: i
}) {
  if (HZ_(t, n, i)) return e.derivation.kind === "shared" ? e : {
    ...e,
    derivation: {
      kind: "shared"
    }
  };
  if (e.depth >= vgp || t.insertedCount * 4 > i.length) return Hhr(i);
  const {
      at: r,
      removedCount: s,
      insertedCount: o
    } = t,
    a = new Map();
  for (let l = r; l < r + o; l++) {
    const u = i[l];
    if (u === void 0) continue;
    const h = e.indexOf(u.rowId);
    if (a.has(u.rowId) || h !== void 0 && (h < r || h >= r + s)) throw fgp(u.rowId, l);
    a.set(u.rowId, l);
  }
  const c = o - s;
  return {
    derivation: {
      kind: "spliced",
      at: r,
      removedCount: s,
      insertedCount: o
    },
    depth: e.depth + 1,
    indexOf: l => {
      const u = a.get(l);
      if (u !== void 0) return u;
      const h = e.indexOf(l);
      return h === void 0 || h < r ? h : h < r + s ? void 0 : h + c;
    }
  };
}
function HZ_(e, t, n) {
  if (e.removedCount !== e.insertedCount) return !1;
  for (let i = e.at; i < e.at + e.insertedCount; i++) if (t[i]?.rowId !== n[i]?.rowId) return !1;
  return !0;
}
function fgp(e, t) {
  return new RangeError(`duplicate rowId "${e}" at index ${t}`);
}
var vgp,
  q7o = W({
    "row-positions.ts"() {
      "use strict";

      I(), vgp = 32;
    }
  });
function RZt(e, t = AZt, n) {
  const i = Whr.get(e);
  if (i !== void 0 && i.gapPx === t) return i.index;
  const r = WZ_(e, n),
    s = GZ_(e, t, r);
  return Whr.set(e, {
    gapPx: t,
    index: s,
    positions: r
  }), s;
}
function WZ_(e, t) {
  if (t === void 0) return Hhr(e);
  const n = Whr.get(t.derivedFrom);
  return n === void 0 ? Hhr(e) : $Z_(n.positions, {
    prev: t.derivedFrom,
    next: e
  });
}
function GZ_(e, t, n) {
  const i = new Array(e.length);
  let r = 0;
  for (let c = 0; c < e.length; c++) {
    const l = e[c];
    l !== void 0 && (i[c] = r, r += l.heightPx + (c < e.length - 1 ? l.gapAfterPx ?? t : 0));
  }
  const s = Ope(r),
    o = c => {
      const l = n.indexOf(c);
      return l !== void 0 && e[l]?.rowId === c ? l : void 0;
    },
    a = c => {
      if (e.length === 0 || c < 0) return e.length === 0 ? -1 : 0;
      let l = 0,
        u = e.length - 1;
      for (; l < u;) {
        const h = l + u + 1 >> 1;
        (i[h] ?? 0) <= c ? l = h : u = h - 1;
      }
      return l;
    };
  return {
    rowCount: e.length,
    totalSizePx: s,
    derivation: n.derivation,
    indexOf: o,
    offsetOf: c => {
      const l = o(c);
      return l === void 0 ? void 0 : Ope(i[l] ?? 0);
    },
    offsetAt: c => {
      const l = i[c];
      if (l === void 0) throw new RangeError(`row index ${c} out of bounds (count ${e.length})`);
      return Ope(l);
    },
    heightAt: c => {
      const l = e[c];
      if (l === void 0) throw new RangeError(`row index ${c} out of bounds (count ${e.length})`);
      return l.heightPx;
    },
    indexAtOffset: a
  };
}
var Whr,
  z7o = W({
    "layout-index.ts"() {
      "use strict";

      I(), Gye(), q7o(), Whr = new WeakMap();
    }
  });
function _gp(e) {
  const t = jZ_(e.part.policy);
  if (t !== void 0 && e.measurementOrder <= t) return {
    kind: "rejected",
    reason: "stale-order",
    part: e.part,
    latestMeasurementOrder: t
  };
  const n = Ope(e.measuredPx),
    i = e.measuredPx - e.part.committedPx,
    r = VZ_(e.part.policy, e.measurementOrder),
    s = {
      ...e.part,
      policy: r
    };
  if (Math.abs(i) <= e.tolerancePx) return {
    kind: "ignored",
    reason: "within-tolerance",
    part: {
      ...e.part,
      policy: qZ_(r, e.provisional)
    }
  };
  if (i < 0 && e.shrinkPolicy.kind === "blocked-placeholder") return {
    kind: "ignored",
    reason: "placeholder-shrink",
    part: s
  };
  switch (e.part.policy.kind) {
    case "settled-uncorrected":
      return {
        kind: "applied",
        part: {
          ...e.part,
          committedPx: n,
          policy: e.provisional ? r : {
            kind: "settled-corrected",
            measurementOrder: e.measurementOrder,
            lateGrowth: e.part.policy.lateGrowth
          }
        }
      };
    case "settled-corrected":
      {
        const o = e.part.policy.lateGrowth;
        return o === "admit" && i > 0 || o === "follow" ? {
          kind: "applied",
          part: {
            ...e.part,
            committedPx: n,
            policy: {
              kind: "settled-corrected",
              measurementOrder: e.measurementOrder,
              lateGrowth: o
            }
          }
        } : {
          kind: "rejected",
          reason: "settled-oscillation",
          part: s,
          latestMeasurementOrder: e.measurementOrder
        };
      }
    case "monotonic-streaming":
      return e.part.policy.hasAdmittedSample && i < 0 ? {
        kind: "ignored",
        reason: "streaming-shrink",
        part: s
      } : {
        kind: "applied",
        part: {
          ...e.part,
          policy: e.provisional ? {
            kind: "monotonic-streaming",
            observation: Ghr(e.measurementOrder),
            hasAdmittedSample: e.part.policy.hasAdmittedSample,
            awaitsConfirmation: !0
          } : {
            kind: "monotonic-streaming",
            observation: Ghr(e.measurementOrder),
            hasAdmittedSample: !0
          },
          committedPx: n
        }
      };
    default:
      {
        const o = e.part.policy;
        throw new TypeError(`unknown measured part policy ${JSON.stringify(o)}`);
      }
  }
}
function jZ_(e) {
  switch (e.kind) {
    case "settled-uncorrected":
    case "monotonic-streaming":
      return e.observation.kind === "observed" ? e.observation.measurementOrder : void 0;
    case "settled-corrected":
      return e.measurementOrder;
    default:
      {
        const t = e;
        throw new TypeError(`unknown measured part policy ${JSON.stringify(t)}`);
      }
  }
}
function VZ_(e, t) {
  switch (e.kind) {
    case "settled-uncorrected":
      return {
        kind: "settled-uncorrected",
        observation: Ghr(t),
        lateGrowth: e.lateGrowth
      };
    case "settled-corrected":
      return {
        kind: "settled-corrected",
        measurementOrder: t,
        lateGrowth: e.lateGrowth
      };
    case "monotonic-streaming":
      return {
        kind: "monotonic-streaming",
        observation: Ghr(t),
        hasAdmittedSample: e.hasAdmittedSample,
        ...(e.awaitsConfirmation === !0 ? {
          awaitsConfirmation: !0
        } : {})
      };
    default:
      {
        const n = e;
        throw new TypeError(`unknown measured part policy ${JSON.stringify(n)}`);
      }
  }
}
function qZ_(e, t) {
  return e.kind !== "monotonic-streaming" ? e : t === !0 ? {
    ...e,
    awaitsConfirmation: !0
  } : e.awaitsConfirmation !== !0 ? e : {
    kind: "monotonic-streaming",
    observation: e.observation,
    hasAdmittedSample: !0
  };
}
function Ghr(e) {
  return {
    kind: "observed",
    measurementOrder: e
  };
}
var bgp = W({
  "measured-policy.ts"() {
    "use strict";

    I(), Gye();
  }
});
function ygp(e) {
  return !e.isGenerating && !e.isPinnedBottom && (e.isUserPointerDown || e.msSinceUserScrollInput <= e.userInputWindowMs);
}
var K7o = W({
  "motion.ts"() {
    "use strict";

    I();
  }
});
function Y7o(e) {
  return {
    kind: "settled-uncorrected",
    observation: {
      kind: "none"
    },
    lateGrowth: e?.lateGrowth ?? "reject"
  };
}
function zZ_() {
  return {
    kind: "monotonic-streaming",
    observation: {
      kind: "none"
    },
    hasAdmittedSample: !1
  };
}
function KZ_(e) {
  switch (e.phase) {
    case "reserved":
    case "terminal":
      return e.heightPx;
    case "state-table":
      {
        const t = e.sizes.get(e.active);
        if (t === void 0) throw new RangeError(`state-table slot has no size for active state "${e.active}"`);
        return t;
      }
  }
}
function Sgp(e) {
  switch (e.kind) {
    case "text":
      return e.heightPx;
    case "slot":
      return KZ_(e.contract);
    case "measured":
      return e.committedPx;
    case "chrome":
      return e.heightPx;
    case "sibling-remainder":
      throw new RangeError(`sibling remainder "${e.partId}" requires sibling resolution`);
  }
}
function X7o(e) {
  let t = AZt;
  for (const n of e) t = Fhr(t, Sgp(n));
  return t;
}
function Z7o(e, t) {
  const n = new Set();
  for (const i of e) {
    if (n.has(i.partId)) throw new RangeError(`row "${t}" has duplicate partId "${i.partId}"`);
    n.add(i.partId);
  }
}
var QEt = W({
  "parts.ts"() {
    "use strict";

    I(), Gye();
  }
});
function kgp(e) {
  return J7o.has(e);
}
function Q7o(e) {
  J7o.add(e);
}
var J7o,
  wgp = W({
    "remainder-free.ts"() {
      "use strict";

      I(), J7o = new WeakSet();
    }
  });
function e$o(e) {
  const t = Tgp(e);
  return t.kind === "ordinary" ? t.ordinaryHeightPx : void 0;
}
function Cgp(e) {
  const t = e.map(a => Tgp(a)),
    n = new Map();
  for (const a of t) {
    if (n.has(a.row.rowId)) throw new RangeError(`duplicate rowId "${a.row.rowId}"`);
    n.set(a.row.rowId, a);
  }
  let i = !1;
  for (const a of t) a.kind !== "ordinary" && (i = !0, YZ_(a.remainder, n));
  let r = !1;
  const s = t.map(a => {
      const c = a.kind === "ordinary" ? a.ordinaryHeightPx : Fhr(a.ordinaryHeightPx, XZ_(a.remainder, n));
      return c === a.row.heightPx ? a.row : (r = !0, {
        ...a.row,
        heightPx: c
      });
    }),
    o = r ? s : e;
  return i || Q7o(o), o;
}
function Tgp(e) {
  let t = AZt,
    n;
  for (const i of e.parts) {
    if (i.kind === "sibling-remainder") {
      if (n !== void 0) throw new RangeError(`row "${e.rowId}" has more than one sibling remainder`);
      n = i;
      continue;
    }
    t = Fhr(t, Sgp(i));
  }
  return n === void 0 ? {
    kind: "ordinary",
    row: e,
    ordinaryHeightPx: t
  } : {
    kind: "sibling-remainder",
    row: e,
    ordinaryHeightPx: t,
    remainder: n
  };
}
function YZ_(e, t) {
  const n = new Set();
  for (const i of e.contributorRowIds) {
    if (n.has(i)) throw new RangeError(`sibling remainder "${e.partId}" has duplicate contributor "${i}"`);
    n.add(i);
    const r = t.get(i);
    if (r === void 0) throw new RangeError(`sibling remainder "${e.partId}" is missing contributor "${i}"`);
    if (r.kind === "sibling-remainder") throw new RangeError(`sibling remainder "${e.partId}" cannot use derived contributor "${i}"`);
  }
}
function XZ_(e, t) {
  let n = AZt;
  for (const i of e.contributorRowIds) {
    const r = t.get(i);
    if (r === void 0 || r.kind === "sibling-remainder") throw new RangeError(`sibling remainder "${e.partId}" has invalid contributor "${i}"`);
    n = Fhr(n, r.ordinaryHeightPx);
  }
  return Ope(Math.max(e.floorPx, e.targetCombinedHeightPx - n));
}
var Egp = W({
  "row-geometry.ts"() {
    "use strict";

    I(), Gye(), QEt(), wgp();
  }
});
function ZZ_(e, t, n, i) {
  const r = Igp(e, t, n, i, n.scrollTopPx);
  return i.releaseHeldShrinkAtCommittedBox === !0 ? QZ_(r, e, t, n, i) : r;
}
function QZ_(e, t, n, i, r) {
  let s = e;
  for (let o = 0; o < Bgp; o += 1) {
    const a = s.scroll?.targetScrollTopPx;
    if (a === void 0 || s.scroll?.motion !== "instant" || a >= i.scrollTopPx - uE || !s.held.some(l => l.reason === "above-fold-during-motion")) return s;
    const c = Igp(t, n, i, r, a);
    if (c.held.length === s.held.length) return s;
    s = c;
  }
  return s;
}
function Igp(e, t, n, i, r) {
  const s = [],
    o = [];
  let a = e.epoch;
  const c = RZt(e.rows, i.gapPx),
    l = new Fgp(e.rows, c, i.gapPx);
  let u, h, p;
  const g = [...t.filter(B => B.kind === "epoch-change"), ...t.filter(B => B.kind !== "epoch-change")];
  for (const B of g) switch (B.kind) {
    case "epoch-change":
      {
        a = B.next, u = jhr(u, "epoch-change");
        break;
      }
    case "rows-replaced":
      {
        if (B.epochId !== a.id) {
          s.push({
            proposal: B,
            reason: "awaiting-epoch"
          });
          break;
        }
        const G = l.current(),
          j = $hr({
            prev: G,
            next: B.rows
          }),
          q = G.slice(0, j.at);
        let z = !0;
        for (let Y = j.at; Y < j.at + j.insertedCount; Y++) {
          const Z = B.rows[Y];
          if (Z === void 0) continue;
          const X = iQ_(Z, l.lookup(Z.rowId)?.row, a.id);
          z &&= X.heightPx === e$o(X), q.push(X);
        }
        for (let Y = j.at + j.removedCount; Y < G.length; Y++) {
          const Z = G[Y];
          Z !== void 0 && q.push(Z);
        }
        l.replace(q, z), u = jhr(u, B.cause);
        break;
      }
    case "content-revision":
      {
        const G = rQ_(l, B, a.id);
        G.kind === "held" ? s.push({
          proposal: B,
          reason: G.reason
        }) : u = jhr(u, B.cause);
        break;
      }
    case "measured-verification":
      {
        const G = l.lookup(B.rowId),
          j = G?.row;
        if (j !== void 0 && j.epochId !== B.epochId) {
          s.push({
            proposal: B,
            reason: "awaiting-epoch"
          });
          break;
        }
        if (p?.mutationCount !== l.mutationCount && (p = {
          mutationCount: l.mutationCount,
          state: eQ_(e, n, i, l.currentTotalSizePx())
        }), JZ_({
          prev: e,
          row: j,
          proposal: B,
          input: n,
          config: i,
          isPinnedBottom: p.state.kind === "pinned",
          holdTopPx: r
        })) {
          s.push({
            proposal: B,
            reason: "above-fold-during-motion"
          });
          break;
        }
        const q = sQ_(l, G, B, i.driftTolerancePx);
        switch (q.kind) {
          case "unchanged":
            break;
          case "applied":
            u = jhr(u, "measured-verification");
            break;
          case "defect":
            o.push(q.defect);
            break;
          default:
            {
              const z = q;
              throw new TypeError(`unknown measurement result ${JSON.stringify(z)}`);
            }
        }
        break;
      }
    case "scroll-intent":
      {
        h = B;
        break;
      }
  }
  const f = l.finalRows(),
    v = RZt(f, i.gapPx, {
      derivedFrom: l.positionsSharedWith
    }),
    b = Math.max(0, v.totalSizePx - n.viewportHeightPx),
    y = Math.max(0, c.totalSizePx - e.viewport.viewportHeightPx),
    w = Math.max(0, n.bottomOverscrollPx ?? 0),
    E = b + w;
  let x = e.viewport.mode,
    A,
    M = !1,
    D = !1;
  if (h !== void 0) switch (h.target.kind) {
    case "bottom":
      D = !0, x = {
        kind: "pinned-bottom"
      }, A = {
        targetScrollTopPx: b,
        reason: h.cause,
        motion: "instant"
      };
      break;
    case "row":
      {
        const B = v.offsetOf(h.target.rowId);
        B === void 0 ? s.push({
          proposal: h,
          reason: "stale-revision"
        }) : (D = !0, x = {
          kind: "anchored",
          rowId: h.target.rowId,
          edgeOffsetPx: h.target.edgeOffsetPx
        }, A = {
          targetScrollTopPx: EHe({
            value: B - h.target.edgeOffsetPx,
            min: 0,
            max: b
          }),
          reason: h.cause,
          motion: "instant"
        });
        break;
      }
    case "offset":
      D = !0, x = h.target.arrivalMode, A = {
        targetScrollTopPx: EHe({
          value: h.target.scrollTopPx,
          min: 0,
          max: b
        }),
        reason: h.cause,
        motion: "instant"
      };
      break;
    default:
      {
        const B = h.target;
        throw new TypeError(`unknown geometry scroll target ${JSON.stringify(B)}`);
      }
  }
  A?.reason === "restore" && n.navigation.kind === "in-flight" && (A = void 0);
  let L;
  if (A === void 0 && !D) {
    const B = ogp({
        isReady: !0,
        isScrolling: n.trigger === "scroll-observation",
        clampedOffset: EHe({
          value: n.scrollTopPx,
          min: 0,
          max: b
        }),
        lastObservedScrollOffset: EHe({
          value: e.viewport.scrollTopPx,
          min: 0,
          max: y
        }),
        totalHeight: v.totalSizePx,
        lastObservedTotalHeight: c.totalSizePx,
        viewportHeight: n.viewportHeightPx,
        lastObservedViewportHeight: e.viewport.viewportHeightPx,
        isProgrammaticScrollActive: n.isProgrammaticScrollActive,
        nearBottomThresholdPx: i.nearBottomThresholdPx,
        msSinceUserScrollInput: n.msSinceUserScrollInput,
        userInputWindowMs: i.userInputWindowMs,
        isUserPointerDown: n.isUserPointerDown,
        userInput: n.userInput,
        allowAutomaticRelatch: Agp(e.viewport.mode, n.navigation),
        allowScrollRangeClosedRelatch: n.navigation.kind === "idle"
      }),
      G = agp(Rgp(e.viewport.mode), B.event);
    if (L = {
      kind: "resolved",
      modeBefore: e.viewport.mode.kind,
      modeAfter: G.state.kind === "pinned" ? "pinned-bottom" : "free",
      transitionReason: `${G.reason.kind}:${G.reason.reason}`,
      atBottom: B.atBottom,
      distanceFromBottomPx: v.totalSizePx - n.scrollTopPx - n.viewportHeightPx,
      isScrolling: n.trigger === "scroll-observation",
      msSinceUserScrollInput: n.msSinceUserScrollInput,
      isProgrammaticScrollActive: n.isProgrammaticScrollActive,
      attribution: B.attribution
    }, G.state.kind === "pinned") {
      let j = Math.min(tQ_(e.viewport.mode), w);
      if (B.attribution.kind === "reader") {
        const ee = n.scrollTopPx - b;
        j = ee >= uE ? Math.min(ee, w) : 0;
      }
      x = j > 0 ? {
        kind: "pinned-bottom",
        overscrollDepthPx: j
      } : {
        kind: "pinned-bottom"
      };
      const q = b + j,
        z = n.isProgrammaticScrollActive && u === void 0,
        Y = q - n.scrollTopPx,
        Z = n.scrollTopPx - q,
        X = n.msSinceUserScrollInput <= i.userInputWindowMs && n.userInput.kind !== "undirected" && n.userInput.direction === -1,
        K = n.isUserPointerDown && n.follow.kind === "interrupted" && u === void 0,
        Q = X || K,
        te = n.follow.kind !== "suspended" && n.navigation.kind === "idle" && !z && (Y >= uE || Z >= uE);
      if (M = te && Q, te && !Q) {
        const ee = q - n.scrollTopPx,
          ne = u ?? (n.follow.kind === "interrupted" ? Ogp : void 0),
          oe = n.streamingFollowEligible && ne !== void 0 && Ngp.has(ne) && ee > uE && ee <= n.viewportHeightPx ? "smooth" : "instant";
        A = {
          targetScrollTopPx: q,
          reason: ne ?? "stream-delta",
          motion: oe
        };
      }
    } else {
      const j = oQ_({
        prev: e,
        prevIndex: c,
        nextIndex: v,
        nextRows: f,
        input: n,
        maxScrollTop: b,
        dominantCause: u,
        config: i,
        epochChanged: a.id !== e.epoch.id
      });
      x = j.mode, A = j.scroll;
    }
  }
  const O = l.heightWrites(),
    F = A?.motion === "smooth" ? EHe({
      value: n.scrollTopPx,
      min: 0,
      max: E
    }) : A?.targetScrollTopPx ?? EHe({
      value: n.scrollTopPx,
      min: 0,
      max: E
    });
  return {
    next: {
      commitId: PZ_(e.commitId),
      epoch: a,
      rows: f,
      indexOf: v.indexOf,
      offsetOf: v.offsetOf,
      totalSizePx: v.totalSizePx,
      viewport: {
        mode: x,
        scrollTopPx: F,
        viewportHeightPx: n.viewportHeightPx
      }
    },
    rowHeightWrites: O,
    scroll: A,
    held: s,
    followAwaitsQuietInput: M,
    defects: o,
    pinResolution: L ?? {
      kind: "skipped",
      modeBefore: e.viewport.mode.kind,
      modeAfter: x.kind,
      transitionReason: "skipped:prior-scroll-write",
      atBottom: v.totalSizePx - n.scrollTopPx - n.viewportHeightPx <= i.nearBottomThresholdPx,
      distanceFromBottomPx: v.totalSizePx - n.scrollTopPx - n.viewportHeightPx,
      isScrolling: n.trigger === "scroll-observation",
      msSinceUserScrollInput: n.msSinceUserScrollInput,
      isProgrammaticScrollActive: n.isProgrammaticScrollActive
    }
  };
}
function JZ_(e) {
  if (!ygp({
    isGenerating: e.input.isGenerating,
    isPinnedBottom: e.isPinnedBottom,
    isUserPointerDown: e.input.isUserPointerDown,
    msSinceUserScrollInput: e.input.msSinceUserScrollInput,
    userInputWindowMs: e.config.userInputWindowMs
  }) || e.config.releaseHeldShrinkAtBottom === !0 && t$o(e.input, e.config) >= 0 && e.input.scrollTopPx + e.input.viewportHeightPx >= e.prev.totalSizePx - e.config.nearBottomThresholdPx) return !1;
  const t = e.row;
  if (t === void 0 || t.revision !== e.proposal.revision || t.epochId !== e.proposal.epochId) return !1;
  const n = t.parts.find(h => h.partId === e.proposal.partId);
  if (n?.kind !== "measured") return !1;
  const i = _gp({
    part: n,
    measuredPx: e.proposal.measuredPx,
    measurementOrder: e.proposal.measurementOrder,
    tolerancePx: e.config.driftTolerancePx,
    shrinkPolicy: t.presentation === "placeholder" ? {
      kind: "blocked-placeholder"
    } : {
      kind: "allowed"
    }
  });
  if (i.kind !== "applied") return !1;
  const r = e.prev.indexOf(e.proposal.rowId),
    s = r === void 0 ? void 0 : e.prev.rows[r],
    o = e.prev.offsetOf(e.proposal.rowId),
    a = s?.parts.find(h => h.partId === e.proposal.partId);
  if (s === void 0 || o === void 0 || a?.kind !== "measured") return !1;
  const c = o + s.heightPx,
    l = c + i.part.committedPx - a.committedPx;
  return (e.config.releaseHeldShrinkAtCommittedBox === !0 && t$o(e.input, e.config) <= 0 ? Math.max(c, l) : l) <= e.holdTopPx + uE;
}
function t$o(e, t) {
  return t.releaseHeldShrinkAtCommittedBox === !0 && e.userInput.kind === "scroll" ? e.userInput.direction : e.userScrollDir;
}
function xgp(e, t) {
  const n = t$o(e, t);
  return n > 0 && e.userScrollDir <= 0 ? e.userScrollDir : n;
}
function Agp(e, t) {
  return e.kind !== "anchored" && t.kind === "idle";
}