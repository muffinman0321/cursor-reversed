var PB_,
  MB_,
  DB_,
  NB_,
  LB_,
  OB_,
  FB_,
  BB_,
  d2c,
  FHi,
  UB_,
  ajs,
  h2c = L({
    "glass-computer-use-preview-service.js"() {
      "use strict";

      E(), qn(), Ns(), Kg(), Ve(), Un(), kt(), Dp(), PB_ = "glass.computerUsePreview.didAct", MB_ = "cursor.computerUse.getPreview", DB_ = "cursor.computerUse.focusPreviewWindow", NB_ = {
        maxWidth: 640,
        maxHeight: 400
      }, LB_ = 500, OB_ = 5e3, FB_ = 2e3, BB_ = 3, d2c = 3e4, FHi = gl("glassComputerUsePreviewService"), UB_ = class extends at {
        constructor(t, e) {
          super(), this._conversationId = t, this._commandService = e, this._watchers = this._register(new ua()), this._loop = this._register(new ei()), this._armed = !1, this._lastActivityMs = 0, this._shown = !1, this._misses = 0;
        }
        get windows() {
          return this._windows;
        }
        get isWatched() {
          return this._watchers.size > 0;
        }
        noteActivity(t) {
          if (this._lastActivityMs = t, this._misses = 0, this._armed) {
            this._loop.value?.reschedule();
            return;
          }
          this._armed = !0, this._update();
        }
        watch(t, e) {
          const n = {
            targetWindow: t,
            onDidChange: e
          };
          return this._watchers.set(n, si(t.document, "visibilitychange", () => this._update())), this._update(), On(() => {
            this._watchers.deleteAndDispose(n), this._update();
          });
        }
        _update() {
          if (this._store.isDisposed) return;
          const t = [...this._watchers.keys()].some(({
            targetWindow: e
          }) => e.document.visibilityState === "visible");
          if (!this._armed || !t) {
            this._loop.clear();
            return;
          }
          if (this._loop.value === void 0) {
            const e = new Jns(n => this._tick(n), {
              computeNextDelayMs: () => Date.now() - this._lastActivityMs < OB_ ? LB_ : FB_,
              context: Ut
            });
            this._loop.value = e, e.start();
          }
        }
        async _tick(t) {
          const e = await this._commandService.executeCommand(MB_, this._conversationId, {
            ...NB_,
            includeIdle: this._shown
          }).catch(() => {});
          if (t.aborted) return;
          if (e?.status !== "ok") {
            this._misses += 1, this._misses >= BB_ && (this._armed = !1, this._shown = !1, this._misses = 0, this._setWindows(void 0), this._update());
            return;
          }
          this._misses = 0, this._shown = !0;
          const {
              appName: n
            } = e,
            i = e.windows.map(({
              windowId: r,
              jpeg: s,
              width: o,
              height: a,
              windowTitle: l
            }) => ({
              windowId: r,
              src: `data:image/jpeg;base64,${s}`,
              width: o,
              height: a,
              caption: l ? `${n} \xB7 ${l}` : n
            }));
          WIT(i, this._windows) || this._setWindows(i);
        }
        _setWindows(t) {
          if (t !== this._windows) {
            this._windows = t;
            for (const {
              onDidChange: e
            } of this._watchers.keys()) e();
          }
        }
      }, ajs = class extends at {
        constructor(t) {
          super(), this._commandService = t, this._previews = this._register(new ua()), this._lastActivityMs = new Map();
        }
        noteActivity(t) {
          const e = Date.now();
          for (const [n, i] of this._lastActivityMs) e - i >= d2c && this._lastActivityMs.delete(n);
          this._lastActivityMs.set(t, e), this._previews.get(t)?.noteActivity(e);
        }
        getWindows(t) {
          return this._previews.get(t)?.windows;
        }
        watch(t, e, n) {
          let i = this._previews.get(t);
          if (i === void 0) {
            i = new UB_(t, this._commandService), this._previews.set(t, i);
            const o = this._lastActivityMs.get(t);
            o !== void 0 && Date.now() - o < d2c && i.noteActivity(o);
          }
          const r = i,
            s = r.watch(e, n);
          return On(() => {
            s.dispose(), !r.isWatched && this._previews.get(t) === r && this._previews.deleteAndDispose(t);
          });
        }
        focusWindow(t, e) {
          this._commandService.executeCommand(DB_, t, e).catch(() => {});
        }
      }, ajs = Ae([F(0, iu)], ajs), us.registerCommand(PB_, (t, e) => {
        typeof e == "string" && t.get(FHi).noteActivity(e);
      }), Cn(FHi, ajs, 2, 1);
    }
  });
import { c as GIT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as qIT } from "./react-runtime/react/esm-index-production.js";
function zIT(t) {
  const e = GIT(7),
    {
      conversationId: n,
      targetWindow: i
    } = t,
    r = Qe(FHi);
  let s;
  e[0] !== n || e[1] !== r || e[2] !== i ? (s = c => {
    const u = r.watch(n, i, c);
    return () => u.dispose();
  }, e[0] = n, e[1] = r, e[2] = i, e[3] = s) : s = e[3];
  const o = s;
  let a;
  e[4] !== n || e[5] !== r ? (a = () => r.getWindows(n), e[4] = n, e[5] = r, e[6] = a) : a = e[6];
  const l = a;
  return qIT(o, l, l);
}
var VIT = L({
  "use-computer-use-preview.react.js"() {
    "use strict";

    E(), Yn(), h2c();
  }
});
import { c as ljs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as KIT } from "./react-runtime/react/esm-index-production.js";
import { jsx as z7e, jsxs as cjs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function YIT(t) {
  const e = ljs(3),
    {
      agentReference: n,
      isActiveSurface: i,
      targetWindow: r
    } = t;
  if (!_l("glass_computer_use_pip") || !vr || !i) return null;
  let o;
  return e[0] !== n || e[1] !== r ? (o = z7e(XIT, {
    agentReference: n,
    targetWindow: r
  }), e[0] = n, e[1] = r, e[2] = o) : o = e[2], o;
}
function XIT(t) {
  const e = ljs(5),
    {
      agentReference: n,
      targetWindow: i
    } = t;
  let r;
  if (e[0] !== n ? (r = {
    agentReference: n,
    statusReactive: n.header.status
  }, e[0] = n, e[1] = r) : r = e[1], !lFn(r)) return null;
  const o = n.composerDataHandle.composerId;
  let a;
  return e[2] !== o || e[3] !== i ? (a = z7e(QIT, {
    conversationId: o,
    targetWindow: i
  }, o), e[2] = o, e[3] = i, e[4] = a) : a = e[4], a;
}
function QIT(t) {
  const e = ljs(3),
    [n, i] = KIT(!1);
  let r;
  return e[0] !== n || e[1] !== t ? (r = n ? null : z7e(ZIT, {
    ...t,
    onClose: () => i(!0)
  }), e[0] = n, e[1] = t, e[2] = r) : r = e[2], r;
}
function ZIT(t) {
  const e = ljs(14),
    {
      onClose: n,
      ...i
    } = t,
    {
      conversationId: r
    } = i,
    s = Qe(FHi),
    o = zIT(i);
  if (o === void 0) return null;
  const a = [...o].reverse(),
    l = "computer-use-preview";
  let c;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    className: "glass--default-marker glass-10l6tqk glass-1epp9v1 glass-hv507e glass-1leg9s1 glass-rvj5dj glass-afpxmx glass-16ba3zj"
  }, e[0] = c) : c = e[0];
  const u = a.map((b, y) => z7e("div", {
    ...Ma(t7n.frame, t7n.layer(y, o.length - 1 - y)),
    children: cjs("button", {
      "aria-label": D("glass.computerUsePreview.label", "Bring {0} to the front", b.caption),
      onClick: () => s.focusWindow(r, b.windowId),
      type: "button",
      className: "glass--default-marker glass-78zum5 glass-dt5ytf glass-11twubx glass-h8yej3 glass-1fn2sgp glass-mkeg23 glass-1y0btm7 glass-13747pv glass-1y001m6 glass-v3uukv glass-1m7fhj7 glass-f1vpex glass-1ypdohk glass-1yc453h",
      children: [cjs("span", {
        className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-euugli glass-mpze1h",
        children: [z7e(Jt, {
          color: "tertiary",
          rootStyle: t7n.caption,
          size: "sm",
          truncate: !0,
          children: b.caption
        }), cjs("span", {
          "aria-hidden": !0,
          className: "glass-1s85apg glass-1yeb53d glass-6s0dn4 glass-11twubx glass-2lah0s",
          children: [z7e(Jt, {
            color: "secondary",
            size: "sm",
            children: D("glass.computerUsePreview.hint", "Bring to front")
          }), z7e($t, {
            "aria-hidden": !0,
            color: "secondary",
            name: "link-external",
            size: "sm"
          })]
        })]
      }), z7e("img", {
        alt: "",
        height: b.height,
        src: b.src,
        width: b.width,
        className: "glass-1lliihq glass-h8yej3 glass-t7dq6l glass-1aoj0v glass-19kjcj4 glass-1043rbw"
      })]
    })
  }, b.windowId));
  let d;
  e[1] !== o.length ? (d = Ma(t7n.close, t7n.layer(0, o.length - 1)), e[1] = o.length, e[2] = d) : d = e[2];
  let h;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (h = D("glass.computerUsePreview.close", "Close preview"), e[3] = h) : h = e[3];
  let p;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (p = z7e($t, {
    "aria-hidden": !0,
    name: "close",
    size: 10
  }), e[4] = p) : p = e[4];
  let f;
  e[5] !== n ? (f = z7e("button", {
    "aria-label": h,
    onClick: n,
    type: "button",
    className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-1xp8n7a glass-mix8c7 glass-1717udv glass-mkeg23 glass-1y0btm7 glass-13747pv glass-16rqkct glass-f1vpex glass-1mh7f6w glass-wtkblp glass-1ypdohk",
    children: p
  }), e[5] = n, e[6] = f) : f = e[6];
  let g;
  e[7] !== d || e[8] !== f ? (g = z7e("div", {
    ...d,
    children: f
  }), e[7] = d, e[8] = f, e[9] = g) : g = e[9];
  let _;
  return e[10] !== c || e[11] !== u || e[12] !== g ? (_ = cjs("div", {
    "data-component": l,
    ...c,
    children: [u, g]
  }), e[10] = c, e[11] = u, e[12] = g, e[13] = _) : _ = e[13], _;
}
var t7n,
  JIT = L({
    "computer-use-preview.react.js"() {
      "use strict";

      E(), Rt(), nf(), Ri(), Lt(), AYe(), pu(), Yn(), h2c(), VIT(), t7n = {
        frame: {
          kJuA4N: "glass-175mniq",
          kSGwAc: "glass-1y8v6su",
          keoZOQ: "glass-qw4w25",
          k3aq6I: "glass-1j7thj6",
          k7Eaqz: "glass-euugli",
          kaIpWk: "glass-1m7fhj7",
          kGVxlE: "glass-1ep8fdt",
          $$css: !0
        },
        layer: (t, e) => [{
          "--glass-computer-use-preview-row": String(t) != null ? "glass-3d67q7" : String(t),
          "--glass-computer-use-preview-depth": String(e) != null ? "glass-1pzhtdi" : String(e),
          $$css: !0
        }, {
          "--x---glass-computer-use-preview-row": String(t) != null ? String(t) : void 0,
          "--x---glass-computer-use-preview-depth": String(e) != null ? String(e) : void 0
        }],
        caption: {
          kzQI83: "glass-1iyjqo2",
          k7Eaqz: "glass-euugli",
          $$css: !0
        },
        close: {
          kVAEAm: "glass-10l6tqk",
          k87sOh: "glass-10aaf86",
          kbCHJM: "glass-aul9wo",
          k3aq6I: "glass-1j7thj6",
          kaIpWk: "glass-16rqkct",
          kGVxlE: "glass-1ep8fdt",
          kSiTet: "glass-g01cxk glass-126abcb glass-1euntei",
          kfzvcC: "glass-47corl glass-1bmrshn glass-bt4iw",
          k1ekBW: "glass-19991ni",
          kIyJzY: "glass-7pq1vu",
          $$css: !0
        }
      };
    }
  });
import { c as exT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as txT, useEffectEvent as jB_, useLayoutEffect as $B_, useRef as nxT } from "./react-runtime/react/esm-index-production.js";
function ujs(t, e, n) {
  const i = exT(19),
    {
      ready: r,
      waitsFor: s
    } = n,
    o = Qe(cK);
  let a;
  i[0] !== e ? (a = () => e(), i[0] = e, i[1] = a) : a = i[1];
  const l = jB_(a),
    c = nxT(void 0);
  let u;
  i[2] !== r || i[3] !== s ? (u = y => {
    y.setReady(r), y.setWaitsFor(s);
  }, i[2] = r, i[3] = s, i[4] = u) : u = i[4];
  const d = jB_(u);
  let h;
  i[5] !== t || i[6] !== d || i[7] !== l || i[8] !== o ? (h = () => {
    const y = o.registerSubmitTarget(t, () => l(), !1);
    return d(y), c.current = y, () => {
      y.dispose(), c.current === y && (c.current = void 0);
    };
  }, i[5] = t, i[6] = d, i[7] = l, i[8] = o, i[9] = h) : h = i[9];
  let p;
  i[10] !== t || i[11] !== o ? (p = [t, o], i[10] = t, i[11] = o, i[12] = p) : p = i[12], $B_(h, p);
  let f, g;
  i[13] !== r ? (f = () => {
    c.current?.setReady(r);
  }, g = [r], i[13] = r, i[14] = f, i[15] = g) : (f = i[14], g = i[15]), $B_(f, g);
  let _, b;
  i[16] !== s ? (_ = () => {
    c.current?.setWaitsFor(s);
  }, b = [s], i[16] = s, i[17] = _, i[18] = b) : (_ = i[17], b = i[18]), txT(_, b);
}
var djs = L({
  "use-design-annotation-submit-target.react.js"() {
    "use strict";

    E(), Yn(), hee();
  }
});
function ixT(t) {
  return Math.max(0, t.measuredOverlayHeight) + t.clearancePx;
}
function rxT(t) {
  return Math.max(0, t.headerCoverHeight - t.tailGapPx);
}
var sxT = L({
  "composer-parent-overlay-inset.js"() {
    "use strict";

    E();
  }
});
import { c as oxT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as axT, useContext as lxT } from "./react-runtime/react/esm-index-production.js";
import { jsx as cxT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function p2c(t) {
  const e = oxT(3),
    {
      value: n,
      children: i
    } = t;
  let r;
  return e[0] !== i || e[1] !== n ? (r = cxT(f2c.Provider, {
    value: n,
    children: i
  }), e[0] = i, e[1] = n, e[2] = r) : r = e[2], r;
}
function m2c() {
  const t = lxT(f2c);
  if (t === void 0) throw new Error("useComposerRuntime must be used within a ComposerRuntimeProvider");
  return t;
}
var f2c,
  n7n = L({
    "composer-runtime-context.react.js"() {
      "use strict";

      E(), f2c = axT(void 0);
    }
  });
function g2c(t) {
  return {
    status: "loaded",
    agentId: t.header.id,
    reference: t
  };
}
var v2c = L({
  "get-loaded-selected-agent-state.js"() {
    "use strict";

    E();
  }
});
function uxT(t) {
  return {
    markAgentReadOnOpen: !0,
    resetSelectedSubagent: t.selectedSubComposerId === void 0,
    selectedSubComposerId: t.selectedSubComposerId,
    origin: {
      surface: "command"
    }
  };
}
async function gin({
  agentRepositoryService: t,
  logService: e,
  agentId: n,
  logTag: i
}) {
  const r = t.getAgentHeader(n);
  if (r !== void 0 || !wc(n)) return r;
  try {
    await t.ensureLoadableCloudSubagent(n);
  } catch (s) {
    e.warn(`[${i}] failed to hydrate ${n}: ${String(s)}`);
  }
  return t.getAgentHeader(n);
}
function HB_({
  agentRepositoryService: t,
  agentId: e,
  isReady: n,
  checkOnEveryAgent: i = !1,
  onHeader: r
}) {
  const s = new Pt(),
    o = () => {
      if (s.isDisposed) return;
      const l = t.getAgentHeader(e);
      l !== void 0 && (n?.(l) ?? !0) && (s.dispose(), r(l));
    },
    a = l => {
      (i || l === e) && o();
    };
  return s.add(t.agents.onChange(o)), s.add(t.onDidChangeCloudSubagentHeaderIdentity(a)), s.add(t.onDidChangeCloudSubagentHeaderLineage(a)), s.add(t.onDidLoadAgent(a)), o(), s;
}
async function dxT({
  agentRepositoryService: t,
  agentId: e,
  timeoutMs: n = 15e3,
  token: i
}) {
  const r = new Pt();
  try {
    const s = new Promise(o => {
      r.add(i.onCancellationRequested(() => o(!1))), r.add(HB_({
        agentRepositoryService: t,
        agentId: e,
        onHeader: () => o(!0)
      }));
    });
    return (await Xd(s, n)) === !0;
  } finally {
    r.dispose();
  }
}
function vin({
  header: t,
  agentRepositoryService: e,
  logService: n
}) {
  t.hasUnreadMessages.value && e.markAgentRead(t.id).catch(i => {
    n.error("[GlassAgentSelection] Failed to mark agent as read:", i);
  });
}
function hxT(t) {
  return y1(t) ? {
    kind: "side-chat",
    parentAgentId: t.subagentParentId,
    sideChatId: t.id
  } : {
    kind: "standalone",
    agentId: t.id
  };
}
function pxT({
  selection: t,
  getAgentHeader: e,
  onSelectAgent: n,
  executeCommand: i
}) {
  const r = e(t.parentAgentId);
  return r ? i7n({
    header: r,
    onSelectAgent: n,
    origin: {
      surface: "command"
    }
  }) : n(t.parentAgentId, {
    resetSelectedSubagent: !0,
    origin: {
      surface: "command"
    }
  }), i(ZHl, t.parentAgentId, t.sideChatId);
}
function WB_(t) {
  const e = t.headerSubagentParentId?.trim(),
    n = t.composerSubagentParentId?.trim();
  return !e && !n;
}
function i7n({
  header: t,
  onSelectAgent: e,
  promoteEmptyStateDraft: n,
  selectionInputTimeStampMs: i,
  origin: r
}) {
  e(t.id, {
    resetSelectedSubagent: WB_({
      headerSubagentParentId: t.subagentParentId
    }),
    markAgentReadOnOpen: !0,
    ...(n !== void 0 ? {
      promoteEmptyStateDraft: n
    } : {}),
    ...(i !== void 0 ? {
      selectionInputTimeStampMs: i
    } : {}),
    ...(r !== void 0 ? {
      origin: r
    } : {})
  });
}
async function GB_(t) {
  const {
    agentRepositoryService: e,
    agentId: n,
    timeoutMs: i = 15e3
  } = t;
  if (e.isAgentLoaded(n)) return !0;
  let r;
  try {
    const s = new Promise(o => {
      r = e.onDidLoadAgent(a => {
        a === n && o(!0);
      }), e.isAgentLoaded(n) && o(!0);
    });
    return (await Xd(s, i)) === !0;
  } finally {
    r?.dispose();
  }
}
var Mee = L({
  "agent-selection.js"() {
    "use strict";

    E(), Xn(), mp(), Ve(), eRn(), Bm();
  }
});
import { c as mxT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as fxT, useRef as gxT, useState as hjs } from "./react-runtime/react/esm-index-production.js";
function qB_(t, e) {
  return t !== void 0 && e !== void 0 && t.agentId === e.agentId && t.dividerBubbleId === e.dividerBubbleId;
}
function vxT(t) {
  const e = mxT(70),
    {
      agentReference: n,
      anchorKind: i,
      composerHandleReactive: r,
      isScrolledToBottom: s
    } = t,
    o = i !== void 0,
    a = Qe(oa),
    l = Qe(Lc),
    c = Qe($C),
    u = yFi(c),
    d = n.header.id;
  let h;
  e[0] !== i ? (h = Me => {
    if (i === void 0) return zB_;
    const Fe = Me.data.fullConversationHeadersOnly ?? [];
    return {
      lastReadAtMs: Me.data.lastReadAtMs,
      ...DIT(Fe, i)
    };
  }, e[0] = i, e[1] = h) : h = e[1];
  const p = h,
    f = O2(n.composerDataHandle, p),
    g = f.latestMessageAtMs;
  let _;
  e[2] !== d || e[3] !== o || e[4] !== f.lastReadAtMs ? (_ = () => o ? {
    agentId: d,
    boundary: {
      kind: "fixed",
      readAtMs: f.lastReadAtMs
    }
  } : VB_, e[2] = d, e[3] = o, e[4] = f.lastReadAtMs, e[5] = _) : _ = e[5];
  const b = _,
    [y, S] = hjs(b),
    k = o ? d : void 0,
    w = y.agentId !== void 0 && y.agentId === k ? y.boundary : void 0;
  let T, I;
  e[6] !== d || e[7] !== w || e[8] !== b || e[9] !== u || e[10] !== g || e[11] !== y.agentId || e[12] !== k || e[13] !== f.anchors ? (T = w?.kind === "fixed" ? OIT(f.anchors, w.readAtMs) : void 0, y.agentId !== k ? S(b()) : w?.kind === "following" && !u ? S({
    agentId: d,
    boundary: {
      kind: "fixed",
      readAtMs: w.seenAtMs
    }
  }) : w?.kind === "following" && g !== void 0 && w.seenAtMs !== g ? S({
    agentId: d,
    boundary: {
      kind: "following",
      seenAtMs: g
    }
  }) : w?.kind === "fixed" && u && g !== void 0 && T === void 0 && S({
    agentId: d,
    boundary: {
      kind: "following",
      seenAtMs: g
    }
  }), I = FIT(f.anchors, T), e[6] = d, e[7] = w, e[8] = b, e[9] = u, e[10] = g, e[11] = y.agentId, e[12] = k, e[13] = f.anchors, e[14] = T, e[15] = I) : (T = e[14], I = e[15]);
  const A = I;
  let P, M;
  e[16] !== d || e[17] !== a || e[18] !== o || e[19] !== u || e[20] !== g || e[21] !== f.lastReadAtMs ? (P = () => {
    !o || !u || g === void 0 || g <= (f.lastReadAtMs ?? -1 / 0) || a.advanceAgentReadCursor(d, g);
  }, M = [d, a, o, u, g, f.lastReadAtMs], e[16] = d, e[17] = a, e[18] = o, e[19] = u, e[20] = g, e[21] = f.lastReadAtMs, e[22] = P, e[23] = M) : (P = e[22], M = e[23]), fxT(P, M);
  let N;
  e[24] !== T || e[25] !== k ? (N = k === void 0 || T === void 0 ? void 0 : {
    agentId: k,
    dividerBubbleId: T
  }, e[24] = T, e[25] = k, e[26] = N) : N = e[26];
  const O = N,
    U = jo(O),
    [j, $] = hjs();
  let H;
  e[27] !== U ? (H = () => {
    const Me = U.current;
    Me !== void 0 && $(Me);
  }, e[27] = U, e[28] = H) : H = e[28];
  const W = H,
    z = T === void 0 ? void 0 : `unread-divider:${T}`,
    [K, G] = hjs(),
    Y = gxT(K);
  let Q, X;
  e[29] !== W || e[30] !== z ? (Q = (Me, Fe) => {
    if (z === void 0) return;
    const we = () => {
      const qe = Me.getTranscriptRowStartPlacement(z),
        Ue = Y.current;
      if (Ue?.rowId === z && Ue.placement === qe) return;
      const Pe = {
        rowId: z,
        placement: qe
      };
      Y.current = Pe, G(Pe), (qe === "within" || Ue?.rowId === z && UIT(Ue.placement, qe)) && W();
    };
    let $e;
    const Le = () => {
      const qe = Me.getScrollViewportElement();
      $e !== qe && ($e?.removeEventListener("scroll", we), $e = qe, $e?.addEventListener("scroll", we, {
        passive: !0
      })), we();
    };
    Le(), Fe.add(Me.onTranscriptReady(Le)), Fe.add(On(() => $e?.removeEventListener("scroll", we)));
  }, X = [W, z], e[29] = W, e[30] = z, e[31] = Q, e[32] = X) : (Q = e[31], X = e[32]), l2c(r, Q, X);
  const ee = K !== void 0 && K.rowId === z ? K.placement : void 0;
  let te;
  e[33] !== T || e[34] !== ee ? (te = BIT(T, ee), e[33] = T, e[34] = ee, e[35] = te) : te = e[35];
  const ie = te;
  let re;
  e[36] !== W || e[37] !== r || e[38] !== ie ? (re = () => {
    const Me = r.value;
    if (Me === void 0 || ie === void 0) return;
    W();
    const Fe = Me.getScrollViewportElement()?.clientHeight ?? 0;
    Me.scrollToTranscriptRow(ie, {
      align: "start",
      behavior: "smooth",
      offsetPx: Fe > 0 ? Fe / 3 : 0
    });
  }, e[36] = W, e[37] = r, e[38] = ie, e[39] = re) : re = e[39];
  const se = re,
    oe = jo(g);
  let le;
  e[40] !== d || e[41] !== n.header || e[42] !== a || e[43] !== oe || e[44] !== l ? (le = () => {
    const Me = oe.current;
    Me !== void 0 && a.advanceAgentReadCursor(d, Me), S(Fe => Fe.agentId === d ? {
      agentId: d,
      boundary: {
        kind: "fixed",
        readAtMs: Me
      }
    } : Fe), vin({
      header: n.header,
      agentRepositoryService: a,
      logService: l
    });
  }, e[40] = d, e[41] = n.header, e[42] = a, e[43] = oe, e[44] = l, e[45] = le) : le = e[45];
  const ce = le,
    [ae, de] = hjs(),
    ue = ae !== void 0 && ae.agentId === k;
  o && k !== void 0 && !s ? ue || de({
    agentId: k,
    cursorBubbleId: f.latestMessageBubbleId
  }) : ae !== void 0 && de(void 0);
  let pe;
  e[46] !== ae || e[47] !== ue || e[48] !== f.incomingMessageBubbleIds || e[49] !== f.messageBubbleIds ? (pe = ue ? LIT({
    incomingMessageBubbleIds: f.incomingMessageBubbleIds,
    messageBubbleIds: f.messageBubbleIds,
    cursorBubbleId: ae.cursorBubbleId
  }) : 0, e[46] = ae, e[47] = ue, e[48] = f.incomingMessageBubbleIds, e[49] = f.messageBubbleIds, e[50] = pe) : pe = e[50];
  const me = pe;
  me > 0 && ie !== void 0 && O !== void 0 && !qB_(j, O) && $(O);
  const fe = jo(f.latestMessageBubbleId);
  let be;
  e[51] !== r ? (be = () => {
    r.value?.scrollToBottom();
  }, e[51] = r, e[52] = be) : be = e[52];
  const ge = be;
  let _e;
  e[53] !== fe ? (_e = () => {
    de(Me => Me === void 0 ? Me : {
      ...Me,
      cursorBubbleId: fe.current
    });
  }, e[53] = fe, e[54] = _e) : _e = e[54];
  const Ee = _e;
  let ye;
  e[55] !== j || e[56] !== O || e[57] !== ie ? (ye = ie !== void 0 && !qB_(j, O), e[55] = j, e[56] = O, e[57] = ie, e[58] = ye) : ye = e[58];
  const Te = ye;
  let Ce;
  e[59] !== me || e[60] !== Ee || e[61] !== ce || e[62] !== Te || e[63] !== se || e[64] !== ge || e[65] !== A ? (Ce = me > 0 ? {
    direction: "below",
    count: me,
    jump: ge,
    dismiss: Ee
  } : Te ? {
    direction: "above",
    count: A,
    jump: se,
    dismiss: ce
  } : void 0, e[59] = me, e[60] = Ee, e[61] = ce, e[62] = Te, e[63] = se, e[64] = ge, e[65] = A, e[66] = Ce) : Ce = e[66];
  const De = Ce;
  let Re;
  return e[67] !== T || e[68] !== De ? (Re = {
    firstUnreadBubbleId: T,
    jumpPill: De
  }, e[67] = T, e[68] = De, e[69] = Re) : Re = e[69], Re;
}
var zB_,
  VB_,
  _xT = L({
    "use-conversation-unread.react.js"() {
      "use strict";

      E(), Rt(), Ve(), ul(), lRs(), NHi(), Yn(), zf(), ux(), Cu(), Mee(), TB_(), zB_ = {
        lastReadAtMs: void 0,
        latestMessageBubbleId: void 0,
        latestMessageAtMs: void 0,
        anchors: [],
        messageBubbleIds: [],
        incomingMessageCount: 0,
        incomingMessageBubbleIds: []
      }, VB_ = {
        agentId: void 0
      };
    }
  });
import { c as bxT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as yxT } from "./react-runtime/react/esm-index-production.js";
function SxT(t) {
  const e = bxT(2),
    n = aK();
  let i;
  e[0] !== t ? (i = () => ({
    agentId: t,
    enter: sKl(t)
  }), e[0] = t, e[1] = i) : i = e[1];
  const [r, s] = yxT(i);
  return r.agentId !== t && s({
    agentId: t,
    enter: sKl(t)
  }), r.enter && !n;
}
var kxT = L({
  "use-followup-enter-from-empty.react.js"() {
    "use strict";

    E(), lK(), bAs();
  }
});
import { useState as wxT } from "./react-runtime/react/esm-index-production.js";
function _2c(t, e) {
  const [n, i] = wxT(t);
  n !== t && (i(t), e());
}
var b2c = L({
  "use-reset-followup-state-on-agent-change.react.js"() {
    "use strict";

    E();
  }
});
import { c as CxT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as KB_, useContext as YB_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as XB_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function RXe() {
  const t = YB_(S2c);
  if (!t) throw new Error("Subagent tray surfaces must be rendered inside SubagentTrayProvider");
  return t;
}
function TxT() {
  return YB_(k2c) ?? void 0;
}
function y2c(t) {
  const e = CxT(43),
    {
      children: n,
      controller: i,
      hasPreviewBackTarget: r,
      previewComposerMaxWidthPx: s,
      trayWorkspace: o
    } = t,
    a = r === void 0 ? !1 : r;
  let l;
  e[0] !== i.allowRow || e[1] !== i.answerRow || e[2] !== i.backFromPreview || e[3] !== i.closePreview || e[4] !== i.collapseExpanded || e[5] !== i.dismissRow || e[6] !== i.dismissibleSection || e[7] !== i.expandPreviewToChat || e[8] !== i.expanded || e[9] !== i.expandedTrayVisible || e[10] !== i.followupPreview || e[11] !== i.followupTrayVisible || e[12] !== i.getUnparentRowAvailability || e[13] !== i.hasRunningChildWork || e[14] !== i.model || e[15] !== i.openAgent || e[16] !== i.openCompletedCloudChanges || e[17] !== i.openCompletedCloudDesktop || e[18] !== i.openOrPreviewRow || e[19] !== i.pillVisible || e[20] !== i.preview || e[21] !== i.previewEnvironmentIcon || e[22] !== i.previewOpen || e[23] !== i.questionnaireAgentId || e[24] !== i.setExpanded || e[25] !== i.stopRow || e[26] !== i.stopRows || e[27] !== i.toggleExpanded || e[28] !== i.unparentRow || e[29] !== i.viewPlan || e[30] !== i.waitingCloudChildIds || e[31] !== o ? (l = {
    model: i.model,
    dismissibleSection: i.dismissibleSection,
    expanded: i.expanded,
    preview: i.preview,
    previewEnvironmentIcon: i.previewEnvironmentIcon,
    pillVisible: i.pillVisible,
    expandedTrayVisible: i.expandedTrayVisible,
    followupTrayVisible: i.followupTrayVisible,
    hasRunningChildWork: i.hasRunningChildWork,
    questionnaireAgentId: i.questionnaireAgentId,
    waitingCloudChildIds: i.waitingCloudChildIds,
    previewOpen: i.previewOpen,
    followupPreview: i.followupPreview,
    collapseExpanded: i.collapseExpanded,
    setExpanded: i.setExpanded,
    toggleExpanded: i.toggleExpanded,
    openAgent: i.openAgent,
    openCompletedCloudChanges: i.openCompletedCloudChanges,
    openCompletedCloudDesktop: i.openCompletedCloudDesktop,
    getUnparentRowAvailability: i.getUnparentRowAvailability,
    unparentRow: i.unparentRow,
    openOrPreviewRow: i.openOrPreviewRow,
    backFromPreview: i.backFromPreview,
    closePreview: i.closePreview,
    expandPreviewToChat: i.expandPreviewToChat,
    stopRow: i.stopRow,
    stopRows: i.stopRows,
    dismissRow: i.dismissRow,
    allowRow: i.allowRow,
    answerRow: i.answerRow,
    viewPlan: i.viewPlan,
    trayWorkspace: o
  }, e[0] = i.allowRow, e[1] = i.answerRow, e[2] = i.backFromPreview, e[3] = i.closePreview, e[4] = i.collapseExpanded, e[5] = i.dismissRow, e[6] = i.dismissibleSection, e[7] = i.expandPreviewToChat, e[8] = i.expanded, e[9] = i.expandedTrayVisible, e[10] = i.followupPreview, e[11] = i.followupTrayVisible, e[12] = i.getUnparentRowAvailability, e[13] = i.hasRunningChildWork, e[14] = i.model, e[15] = i.openAgent, e[16] = i.openCompletedCloudChanges, e[17] = i.openCompletedCloudDesktop, e[18] = i.openOrPreviewRow, e[19] = i.pillVisible, e[20] = i.preview, e[21] = i.previewEnvironmentIcon, e[22] = i.previewOpen, e[23] = i.questionnaireAgentId, e[24] = i.setExpanded, e[25] = i.stopRow, e[26] = i.stopRows, e[27] = i.toggleExpanded, e[28] = i.unparentRow, e[29] = i.viewPlan, e[30] = i.waitingCloudChildIds, e[31] = o, e[32] = l) : l = e[32];
  const c = l;
  let u;
  e[33] !== a || e[34] !== s || e[35] !== o ? (u = {
    trayWorkspace: o,
    composerMaxWidthPx: s,
    hasPreviewBackTarget: a
  }, e[33] = a, e[34] = s, e[35] = o, e[36] = u) : u = e[36];
  const d = u;
  let h;
  e[37] !== n || e[38] !== d ? (h = XB_(k2c.Provider, {
    value: d,
    children: n
  }), e[37] = n, e[38] = d, e[39] = h) : h = e[39];
  let p;
  return e[40] !== c || e[41] !== h ? (p = XB_(S2c.Provider, {
    value: c,
    children: h
  }), e[40] = c, e[41] = h, e[42] = p) : p = e[42], p;
}
var S2c,
  k2c,
  r7n = L({
    "subagent-tray.context.react.js"() {
      "use strict";

      E(), S2c = KB_(null), k2c = KB_(null);
    }
  });
function QB_({
  rootAgentId: t,
  header: e,
  agentRepositoryService: n,
  composerDataService: i
}) {
  if (e.isArchived.value || y1(e)) return "unrelated";
  const r = e.subagentParentId?.trim() || i.getComposerDataIfLoaded(e.id)?.subagentInfo?.parentComposerId?.trim();
  if (!r) return "unresolved";
  const s = new Set();
  let o = r;
  for (; !s.has(o);) {
    if (o === t) return "descendant";
    s.add(o);
    const a = n.getAgentHeader(o);
    if (a === void 0) return "unresolved";
    if (a.isArchived.value) return "unrelated";
    if (y1(a)) return Rqk({
      rootAgentId: t,
      header: e,
      parentAgentId: r,
      getAgentHeader: u => n.getAgentHeader(u)
    }) ? "descendant" : "unrelated";
    const l = i.getComposerDataIfLoaded(a.id),
      c = a.subagentParentId?.trim() || l?.subagentInfo?.parentComposerId?.trim();
    if (!c) return l !== void 0 && n.agents.value.some(d => d.id === a.id) ? "unrelated" : "unresolved";
    o = c;
  }
  return "unrelated";
}
function ExT({
  panes: t,
  agentId: e,
  agentRepositoryService: n,
  composerDataService: i
}) {
  const r = t.projectAgentId;
  if (e === r) return "stale";
  if (t.profile.revealRequiresDurableOpen) return aH0({
    revealRequestedSubagentId: e,
    parentAgentId: r,
    openSubagentIds: t.profile.openState.getOpenSubagentIds(r)
  }) ? "revealable" : "stale";
  const s = n.getAgentHeader(e);
  if (s === void 0) return "hydrating";
  if (s.isArchived.value) return "stale";
  if (y1(s)) return s.subagentParentId?.trim() === r ? "revealable" : "stale";
  switch (QB_({
    rootAgentId: r,
    header: s,
    agentRepositoryService: n,
    composerDataService: i
  })) {
    case "descendant":
      return "revealable";
    case "unresolved":
      return "hydrating";
    case "unrelated":
      return "stale";
  }
}
function IxT({
  agentId: t,
  panes: e,
  agentRepositoryService: n,
  composerDataService: i,
  clearRequest: r
}) {
  if (t === e.projectAgentId) return at.None;
  const s = () => ExT({
      panes: e,
      agentId: t,
      agentRepositoryService: n,
      composerDataService: i
    }),
    o = u => u === "hydrating" ? !1 : (u === "revealable" && e.openConversation(t), r(), !0),
    a = new Pt();
  if (o(s())) return a;
  const l = u => {
    a.isDisposed || (a.dispose(), u());
  };
  a.add($l(() => l(r), ZB_));
  const c = HB_({
    agentRepositoryService: n,
    agentId: t,
    checkOnEveryAgent: !0,
    isReady: () => s() !== "hydrating",
    onHeader: () => l(() => o(s()))
  });
  return a.isDisposed || (a.add(c), wc(t) && n.ensureLoadableCloudSubagent(t).catch(() => {})), a;
}
var ZB_,
  JB_ = L({
    "conversation-panes-reveal.js"() {
      "use strict";

      E(), Xn(), mp(), Ve(), Mee(), RR(), Fb(), ZB_ = 15e3;
    }
  });
function e7_({
  handle: t,
  initialPrompt: e,
  initialPromptTaskToolCallId: n
}) {
  const i = e?.trim(),
    r = n?.trim();
  if (!i && !r) return;
  const s = PKl(t.data.fullConversationHeadersOnly);
  if (s) {
    const a = t.data.conversationMap[s.bubbleId];
    if (!r || a?.type !== qr.HUMAN || a.subagentSpawnTaskToolCallId === r) return;
    t.setData("conversationMap", {
      ...t.data.conversationMap,
      [a.bubbleId]: {
        ...a,
        subagentSpawnTaskToolCallId: r
      }
    });
    return;
  }
  if (!i) return;
  const o = {
    ...Q_(),
    type: qr.HUMAN,
    text: i,
    richText: i,
    ...(r ? {
      subagentSpawnTaskToolCallId: r
    } : {})
  };
  t.setData("conversationMap", {
    [o.bubbleId]: o,
    ...t.data.conversationMap
  }), t.setData("fullConversationHeadersOnly", [_R(o), ...t.data.fullConversationHeadersOnly]);
}
async function xxT({
  agentId: t,
  composerDataService: e,
  initialPrompt: n,
  initialPromptTaskToolCallId: i
}) {
  if (!n?.trim() && !i?.trim()) return;
  const r = e.getHandleIfLoaded(t) ?? (await e.getComposerHandleById(t));
  if (!r) return;
  const s = PKl(r.data.fullConversationHeadersOnly);
  i?.trim() && s !== void 0 && r.data.conversationMap[s.bubbleId] === void 0 && (await e.ensureBubbleBodies(r, [s.bubbleId])), e7_({
    handle: r,
    initialPrompt: n,
    initialPromptTaskToolCallId: i
  });
}
var t7_ = L({
  "subagent-initial-prompt-seed.js"() {
    "use strict";

    E(), ju(), Vg(), ifv();
  }
});
async function AxT({
  agentRepositoryService: t,
  childComposerId: e,
  composerDataService: n,
  parentComposerId: i
}) {
  const r = e.trim(),
    s = i?.trim();
  if (!r || !s || r === s || t.getAgentHeader(r)?.subagentParentId?.trim()) return;
  const o = l => {
      if (!l || l.data.subagentInfo?.parentComposerId?.trim()) return;
      const c = l.data.subagentInfo,
        u = c ? {
          ...c,
          parentComposerId: s
        } : {
          subagentType: Qse.TASK,
          additionalData: {},
          parentComposerId: s,
          conversationLengthAtSpawn: 0
        };
      l.setData("subagentInfo", u);
    },
    a = n.getHandleIfLoaded(r);
  if (a) {
    o(a);
    return;
  }
  o(await n.getComposerHandleById(r));
}
var RxT = L({
  "subagent-preview-parent-link.js"() {
    "use strict";

    E(), ju();
  }
});
function w2c(t, e = "tray") {
  return {
    navigationStack: [t],
    openSource: e
  };
}
function PxT({
  preview: t,
  hasPreviewBackTarget: e
}) {
  return e || t.openSource === "tray" || t.navigationStack.length > 1;
}
function BHi(t) {
  return t?.navigationStack.at(-1);
}
function n7_({
  current: t,
  entry: e,
  openSource: n = "standalone"
}) {
  return t ? t.navigationStack.at(-1)?.agentId === e.agentId ? t : {
    navigationStack: [...t.navigationStack, e],
    openSource: t.openSource
  } : w2c(e, n);
}
function MxT({
  current: t,
  entry: e
}) {
  if (!t) return w2c(e, "standalone");
  const n = t.navigationStack.findIndex(i => i.agentId === e.agentId);
  return n === -1 ? n7_({
    current: t,
    entry: e
  }) : {
    navigationStack: t.navigationStack.slice(0, n + 1),
    openSource: t.openSource
  };
}
function DxT(t) {
  return t.navigationStack.length <= 1 ? null : {
    navigationStack: t.navigationStack.slice(0, -1),
    openSource: t.openSource
  };
}
var i7_ = L({
  "subagent-preview-navigation.js"() {
    "use strict";

    E();
  }
});
function h1e(t) {
  const e = [],
    n = new Set();
  for (let i = 0, r = t.length; i < r; i++) {
    const s = t[i].trim();
    s.length === 0 || n.has(s) || (n.add(s), e.push(s));
  }
  return e;
}
function C2c(t, e) {
  const n = t.trim();
  return e.get(n) ?? n;
}
function T2c(t) {
  const e = C2c(t.childId, t.canonicalIdByAlias),
    n = C2c(t.parentId, t.canonicalIdByAlias);
  if (e.length === 0 || n.length === 0 || e === n || t.parentIdByChildId.has(e)) return;
  const i = new Set();
  let r = n;
  for (; r !== void 0 && !i.has(r);) {
    if (r === e) return;
    i.add(r), r = t.parentIdByChildId.get(r);
  }
  t.parentIdByChildId.set(e, n);
}