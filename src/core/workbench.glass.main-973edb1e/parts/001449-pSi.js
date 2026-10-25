function pSi(t, e) {
  if (GGe(t)) return {
    node: t,
    area: e.get(t.id) ?? 0
  };
  const n = pSi(t.children[0], e),
    i = pSi(t.children[1], e),
    r = n.area + i.area,
    s = r > 0 ? J5a(n.area / r) : t.ratio;
  return s === t.ratio && n.node === t.children[0] && i.node === t.children[1] ? {
    node: t,
    area: r
  } : {
    node: {
      ...t,
      ratio: s,
      children: [n.node, i.node]
    },
    area: r
  };
}
function nFa(t, e) {
  if (t.id === e || GGe(t)) return null;
  const n = uSi(t, e);
  if (!n) return null;
  const i = n.children[0].id === e ? n.children[1] : n.children[0];
  return VGe(t, n.id, i);
}
function $JS(t, e) {
  const n = new Map();
  hSi(t, 1, n);
  const i = nFa(t, e);
  if (!i) return null;
  const s = 1 - (n.get(e) ?? 0);
  if (s <= 0) return i;
  const o = new Map();
  for (const [a, l] of n) a !== e && o.set(a, l / s);
  return pSi(i, o).node;
}
function C7p(t, e, n) {
  const i = qGe(t, e),
    r = qGe(t, n);
  if (!i || !r) return null;
  if (e === n) return t;
  const s = {
      type: "leaf",
      id: e,
      data: r.data
    },
    o = {
      type: "leaf",
      id: n,
      data: i.data
    };
  let a = VGe(t, e, s);
  return a ? (a = VGe(a, n, o), a) : null;
}
function HJS(t, e, n) {
  if (!Number.isFinite(n)) return null;
  const i = J5a(n),
    r = pVr(t, e);
  return !r || GGe(r) ? null : r.ratio === i ? t : VGe(t, e, {
    ...r,
    ratio: i
  });
}
function WJS(t, e, n) {
  const i = qGe(t, e);
  return i ? VGe(t, e, {
    ...i,
    data: n
  }) : null;
}
function GJS(t, e, n, i) {
  if (e === n) return t;
  if (i === "center") return C7p(t, e, n);
  const r = qGe(t, e);
  if (!r) return null;
  const s = i === "left" || i === "right" ? "horizontal" : "vertical",
    o = i === "left" || i === "top" ? "before" : "after",
    a = uSi(t, e);
  if (a && a.direction === s && (a.children[0].id === n || a.children[1].id === n)) {
    if (a.children[0].id === e === (o === "before")) return t;
    const _ = {
      ...a,
      ratio: 1 - a.ratio,
      children: [a.children[1], a.children[0]]
    };
    return VGe(t, a.id, _);
  }
  const l = new Map();
  hSi(t, 1, l);
  const c = nFa(t, e);
  if (!c) return null;
  const u = qGe(c, n);
  if (!u) return null;
  const d = {
      type: "leaf",
      id: e,
      data: r.data
    },
    h = {
      type: "branch",
      id: eFa("branch"),
      direction: s,
      ratio: .5,
      children: o === "before" ? [d, u] : [u, d]
    },
    p = VGe(c, n, h);
  return p ? pSi(p, l).node : null;
}
function T7p(t) {
  const e = [],
    n = new Set();
  function i(r) {
    if (n.has(r.id) && e.push(`Duplicate node id: ${r.id}`), n.add(r.id), sSi(r)) {
      if ((r.ratio < 0 || r.ratio > 1) && e.push(`Invalid ratio ${r.ratio} on branch ${r.id}`), r.children.length !== 2) {
        e.push(`Branch ${r.id} must have exactly 2 children`);
        return;
      }
      i(r.children[0]), i(r.children[1]);
    }
  }
  return i(t), e;
}
var E7p,
  I7p,
  mVr = L({
    "tiling-system-tree.js"() {
      "use strict";

      E(), hTn(), E7p = .05, I7p = .95;
    }
  }),
  x7p,
  A7p,
  gFe,
  iFa,
  fVr,
  R7p = L({
    "tiling-system-manager.js"() {
      "use strict";

      E(), Z6a(), hTn(), mVr(), x7p = Object.defineProperty, A7p = (t, e, n) => e in t ? x7p(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, gFe = (t, e, n) => A7p(t, typeof e != "symbol" ? e + "" : e, n), iFa = class Quy {
        constructor(e) {
          gFe(this, "managerId"), gFe(this, "_root"), gFe(this, "_focusedPanelId"), gFe(this, "_config"), gFe(this, "_listeners", new Set()), gFe(this, "_focusHistory", new z1i()), gFe(this, "_suppressPointerFocusDepth", 0), gFe(this, "subscribe", (r, s) => {
            const o = a => {
              a.type === r && s(a.payload);
            };
            return this._listeners.add(o), () => {
              this._listeners.delete(o);
            };
          }), gFe(this, "subscribeAll", r => (this._listeners.add(r), () => {
            this._listeners.delete(r);
          })), this.managerId = Quy._nextId++, this._root = e.root;
          const n = e.focusedPanelId ?? null;
          this._focusedPanelId = n !== null && qGe(this._root, n) ? n : null, this._config = {
            ...Y5a,
            ...e.config
          };
          const i = T7p(this._root);
          i.length > 0 && console.warn("[Tiling] Invalid initial tree:", i);
        }
        get root() {
          return this._root;
        }
        get focusedPanelId() {
          return this._focusedPanelId;
        }
        get suppressPointerFocus() {
          return this._suppressPointerFocusDepth > 0;
        }
        get config() {
          return this._config;
        }
        getPanelIds() {
          return dSi(this._root).map(e => e.id);
        }
        getPanelData(e) {
          return qGe(this._root, e)?.data;
        }
        getDisallowedDropZones(e, n) {
          if (e === n) return new Set();
          const i = uSi(this._root, e);
          return !i || i.children[0].id !== n && i.children[1].id !== n ? new Set() : i.direction === "horizontal" ? new Set(["left", "right"]) : new Set(["top", "bottom"]);
        }
        split(e, n, i, r, s = .5) {
          const o = w7p(this._root, e, n, i, r, s);
          if (!o) return null;
          const [a, l] = o;
          return this._root = a, this._notify("panel-added", {
            panelId: l,
            data: r
          }), this._notify("layout-changed", {}), l;
        }
        splitPreservingRelativeAreas(e, n, i, r) {
          const s = jJS(this._root, e, n, i, r);
          if (!s) return null;
          const [o, a] = s;
          return this._root = o, this._notify("panel-added", {
            panelId: a,
            data: r
          }), this._notify("layout-changed", {}), a;
        }
        close(e) {
          return this._close(e, nFa);
        }
        closePreservingRelativeAreas(e) {
          return this._close(e, $JS);
        }
        _close(e, n) {
          const i = n(this._root, e);
          if (!i) return !1;
          if (this._root = i, this._focusHistory.delete(e), this._focusedPanelId === e) {
            const r = dSi(this._root);
            this._focusedPanelId = this._focusHistory.findPreviousTab(r, [], {
              excludedTabIds: new Set(),
              isTabEligible: () => !0
            }) ?? (r.length > 0 ? r[0].id : null), this._notify("panel-focused", {
              panelId: this._focusedPanelId
            });
          }
          return this._notify("panel-removed", {
            panelId: e
          }), this._notify("layout-changed", {}), !0;
        }
        swap(e, n) {
          const i = C7p(this._root, e, n);
          return i ? (i === this._root || (this._root = i, this._notify("panel-swapped", {
            panelIdA: e,
            panelIdB: n
          }), this._notify("layout-changed", {})), !0) : !1;
        }
        resize(e, n) {
          const i = HJS(this._root, e, n);
          if (!i) return !1;
          if (i === this._root) return !0;
          this._root = i;
          const r = Math.max(.05, Math.min(.95, n));
          return this._notify("panel-resized", {
            branchId: e,
            ratio: r
          }), this._notify("layout-changed", {}), !0;
        }
        move(e, n, i) {
          const r = GJS(this._root, e, n, i);
          return r ? (r === this._root || (this._root = r, this._notify("panel-moved", {
            panelId: e,
            targetPanelId: n,
            zone: i
          }), this._notify("layout-changed", {})), !0) : !1;
        }
        setPanelData(e, n) {
          const i = WJS(this._root, e, n);
          return i ? (this._root = i, this._notify("panel-data-changed", {
            panelId: e,
            data: n
          }), !0) : !1;
        }
        setFocusedPanel(e) {
          this._focusedPanelId !== e && (e !== null && !qGe(this._root, e) || (this._focusHistory.record({
            previousTabId: this._focusedPanelId,
            nextTabId: e
          }), this._focusedPanelId = e, this._notify("panel-focused", {
            panelId: e
          })));
        }
        runWithoutPointerFocus(e) {
          this._suppressPointerFocusDepth++;
          try {
            e();
          } finally {
            const n = () => {
              this._suppressPointerFocusDepth = Math.max(0, this._suppressPointerFocusDepth - 1);
            };
            typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => {
              requestAnimationFrame(n);
            }) : setTimeout(n, 0);
          }
        }
        getLayout() {
          return structuredClone({
            root: this._root,
            focusedPanelId: this._focusedPanelId ?? void 0
          });
        }
        restoreLayout(e) {
          const n = T7p(e.root);
          if (n.length > 0) {
            console.warn("[Tiling] Invalid layout to restore:", n);
            return;
          }
          this._root = structuredClone(e.root);
          const i = e.focusedPanelId ?? null;
          this._focusedPanelId = i !== null && qGe(this._root, i) ? i : null, this._notify("panel-focused", {
            panelId: this._focusedPanelId
          }), this._notify("layout-restored", {}), this._notify("layout-changed", {});
        }
        _notify(e, n) {
          for (const i of Array.from(this._listeners)) i({
            type: e,
            payload: n
          });
        }
      }, gFe(iFa, "_nextId", 0), fVr = iFa;
    }
  });
import { jsx as qJS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as zJS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function VJS(t) {
  const e = zJS(6),
    {
      anchorName: n,
      panelId: i
    } = t;
  let r;
  e[0] !== n ? (r = yr({
    rootClass: "ui-tiling-anchor",
    stylexStyles: P7p.base,
    style: {
      anchorName: n
    }
  }), e[0] = n, e[1] = r) : r = e[1];
  const s = r;
  let o;
  return e[2] !== s.className || e[3] !== s.style || e[4] !== i ? (o = qJS("div", {
    "aria-hidden": !0,
    className: s.className,
    "data-tiling-anchor": i,
    style: s.style
  }), e[2] = s.className, e[3] = s.style, e[4] = i, e[5] = o) : o = e[5], o;
}
var P7p,
  KJS = L({
    "tiling-system-anchor.js"() {
      "use strict";

      E(), Zu(), P7p = {
        base: {
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1t1x2f9",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-5yr21d",
          k7Eaqz: "ui-euugli",
          kAzted: "ui-2lwn1j",
          $$css: !0
        }
      };
    }
  });
import { jsxs as YJS, jsx as rFa } from "./react-runtime/react/esm-jsx-runtime-production.js";
function XJS() {
  return {
    branch: M7p.base,
    child: mSi.base,
    childHidden: mSi.hidden
  };
}
function QJS({
  node: t,
  renderNode: e,
  hiddenPanelIds: n,
  refs: i,
  gapAnchorName: r
}) {
  const s = zGe(t.children[0], n),
    o = zGe(t.children[1], n),
    a = s && o,
    l = a ? `calc(${t.ratio * 100}% - var(--tiling-sash-layout-size) / 2)` : "100%",
    c = a ? `calc(${(1 - t.ratio) * 100}% - var(--tiling-sash-layout-size) / 2)` : "100%",
    u = XJS(),
    d = yn(u.branch),
    h = yr({
      rootClass: "ui-tiling-child",
      stylexStyles: [u.child, !s && mSi.hidden],
      style: s ? {
        flexBasis: l
      } : void 0
    }),
    p = yr({
      rootClass: "ui-tiling-child",
      stylexStyles: [u.child, !o && mSi.hidden],
      style: o ? {
        flexBasis: c
      } : void 0
    }),
    f = yr({
      rootClass: "ui-tiling-sash-gap",
      stylexStyles: [gVr.base, t.direction === "horizontal" ? gVr.horizontal : gVr.vertical],
      style: {
        anchorName: r
      }
    });
  return YJS("div", {
    ref: i.container,
    className: d.className,
    style: d.style,
    "data-direction": t.direction,
    children: [rFa("div", {
      ref: i.first,
      className: h.className,
      style: h.style,
      "data-hidden": s ? void 0 : !0,
      children: e(t.children[0])
    }), a && rFa("div", {
      className: f.className,
      style: f.style
    }), rFa("div", {
      ref: i.second,
      className: p.className,
      style: p.style,
      "data-hidden": o ? void 0 : !0,
      children: e(t.children[1])
    })]
  });
}
var M7p,
  mSi,
  gVr,
  ZJS = L({
    "tiling-system-branch.js"() {
      "use strict";

      E(), Za(), mVr(), Zu(), M7p = {
        base: {
          k1xSpc: "ui-78zum5",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-5yr21d",
          kVQacm: "ui-1k8v5cw",
          kXwgrk: "ui-1418s20 ui-g3tm8p",
          $$css: !0
        }
      }, mSi = {
        base: {
          kVAEAm: "ui-1n2onr6",
          kVQacm: "ui-1k8v5cw",
          k7Eaqz: "ui-euugli",
          kAzted: "ui-2lwn1j",
          kzQI83: "ui-1c4vz4f",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        hidden: {
          k1xSpc: "ui-1s85apg",
          $$css: !0
        }
      }, gVr = {
        base: {
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        horizontal: {
          kzqmXN: "ui-1v7m1kn",
          $$css: !0
        },
        vertical: {
          kZKoxP: "ui-15umgkx",
          $$css: !0
        }
      };
    }
  });
import { jsx as JJS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useState as eek, useRef as sFa, useCallback as CGt } from "./react-runtime/react/esm-index-production.js";
function tek(t) {
  return [vVr.base, t ? vVr.horizontal : vVr.vertical];
}
function nek({
  direction: t,
  onResizeCommit: e,
  onEqualize: n,
  containerRef: i,
  firstChildRef: r,
  secondChildRef: s,
  anchorName: o,
  ratio: a,
  minPanelSize: l = 50,
  sashLayoutSize: c = 1
}) {
  const [u, d] = eek(!1),
    h = sFa(a);
  h.current = a;
  const p = t === "horizontal",
    f = sFa(null),
    g = sFa(a),
    _ = CGt(P => {
      const M = r.current,
        N = s.current;
      !M || !N || (M.style.flexBasis = `calc(${P * 100}% - var(--tiling-sash-layout-size) / 2)`, N.style.flexBasis = `calc(${(1 - P) * 100}% - var(--tiling-sash-layout-size) / 2)`);
    }, [r, s]),
    b = CGt(P => {
      P.preventDefault(), P.stopPropagation();
      const M = i.current;
      if (!M) return;
      const N = M.getBoundingClientRect(),
        O = p ? N.width : N.height;
      f.current = {
        clientPos: p ? P.clientX : P.clientY,
        startRatio: h.current,
        containerSize: O
      }, g.current = h.current, d(!0), P.target.setPointerCapture(P.pointerId);
    }, [i, p]),
    y = CGt(P => {
      const M = f.current;
      if (!M) return;
      const O = (p ? P.clientX : P.clientY) - M.clientPos,
        U = OJS(O, M.containerSize, c),
        j = lSi(M.startRatio + U, M.containerSize, l, c);
      g.current = j, _(j);
    }, [p, c, l, _]),
    S = CGt(P => {
      if (!f.current) return;
      const M = g.current;
      f.current = null, d(!1), P.target.releasePointerCapture(P.pointerId), e(M);
    }, [e]),
    k = CGt(P => {
      const M = f.current;
      M && (f.current = null, d(!1), P.target.releasePointerCapture(P.pointerId), _(M.startRatio), e(M.startRatio));
    }, [_, e]),
    w = .02,
    T = CGt(P => {
      const M = i.current;
      if (!M) return;
      const N = M.getBoundingClientRect(),
        O = p ? N.width : N.height;
      let U = null;
      switch (P.key) {
        case "ArrowLeft":
        case "ArrowUp":
          U = lSi(h.current - w, O, l, c);
          break;
        case "ArrowRight":
        case "ArrowDown":
          U = lSi(h.current + w, O, l, c);
          break;
        case "Home":
          U = lSi(0, O, l, c);
          break;
        case "End":
          U = lSi(1, O, l, c);
          break;
        default:
          return;
      }
      P.preventDefault(), e(U);
    }, [i, p, l, c, e]),
    I = CGt(() => {
      n();
    }, [n]),
    A = yn(tek(p));
  return JJS("div", {
    className: A.className,
    style: {
      ...A.style,
      positionAnchor: o
    },
    "data-resizing": u || void 0,
    onPointerDown: b,
    onPointerMove: y,
    onPointerUp: S,
    onPointerCancel: k,
    onDoubleClick: I,
    onKeyDown: T,
    role: "separator",
    "aria-orientation": p ? "vertical" : "horizontal",
    "aria-valuenow": Math.round(a * 100),
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    "aria-label": "Resize panels",
    tabIndex: 0
  });
}
var vVr,
  iek = L({
    "tiling-system-sash.js"() {
      "use strict";

      E(), Za(), hVr(), vVr = {
        base: {
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-1i4fys0",
          kCIrl2: "ui-by3d5a",
          krVfgx: "ui-ji0z1n",
          kbCHJM: "ui-10mfts2",
          kY2c9j: "ui-htitgo",
          kFalU9: "ui-5ve5x3",
          kVQacm: "ui-1rea2x4",
          kgeoSG: "ui-1cpjm7i",
          kEoFBp: "ui-1hmns74",
          kPB484: "ui-1r845ub",
          kLkRvE: "ui-1850n35",
          k5QlbN: "ui-fbg1o9",
          k7KCAZ: "ui-1ss7a8w",
          kKXxxB: "ui-1oimt37",
          kqUdNP: "ui-jnukix",
          k5JduY: "ui-1s928wv",
          kwXMNM: "ui-1j6awrg",
          kQ4Vdk: "ui-k92snh",
          ktEIxW: "ui-cqobez",
          ke3lel: "ui-xkzgps",
          $$css: !0
        },
        horizontal: {
          kkrTdU: "ui-icojor",
          k3foIR: "ui-1m1drc7",
          k8Iv0R: "ui-1xrz1ek",
          kH8cDV: "ui-t0zlg9",
          kkgrvl: "ui-1w54ioa",
          k96MEf: "ui-1y3wzot",
          k5Ofw7: "ui-hq5o37",
          k75S9Q: "ui-1wlytlt",
          kOlAkY: "ui-1vgi0k",
          kcTAPf: "ui-5ob0zg",
          kgf8LN: "ui-1mjz3cu",
          kUE5Bf: "ui-96kivm",
          kJ7hrq: "ui-1f6hzzm",
          kCPXsP: "ui-17yy7oz",
          kWI050: "ui-ovohli",
          $$css: !0
        },
        vertical: {
          kkrTdU: "ui-yozgr7",
          kH8cDV: "ui-17cx49",
          kLxBhq: "ui-nbfe2x",
          k3foIR: "ui-v5xyi7",
          k4zj60: "ui-wj3398",
          k75S9Q: "ui-1wlytlt",
          kLBHJ3: "ui-b0dqd5",
          k96MEf: "ui-1y3wzot",
          kgzTxl: "ui-y80zi5",
          kcTAPf: "ui-5ob0zg",
          kYsjBZ: "ui-fj6uvb",
          kHXxhG: "ui-1pzo8qt",
          ktp4ui: "ui-ytkaau",
          kmQAmG: "ui-1sus8ca",
          kWI050: "ui-ovohli",
          $$css: !0
        }
      };
    }
  });
import { jsxs as rek, jsx as oFa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useRef as aFa, useState as sek, useCallback as vFe, useSyncExternalStore as D7p, useMemo as oek, useLayoutEffect as N7p } from "./react-runtime/react/esm-index-production.js";
function aek(t) {
  const e = t.ownerDocument.defaultView?.HTMLElement;
  if (e === void 0) return [];
  const n = [];
  for (const i of t.querySelectorAll("*")) i instanceof e && (i.scrollTop === 0 && i.scrollLeft === 0 || n.push([i, i.scrollLeft, i.scrollTop]));
  return n;
}
function lek(t) {
  for (const [e, n, i] of t) e.scrollLeft !== n && (e.scrollLeft = n), e.scrollTop !== i && (e.scrollTop = i);
}
function cek() {
  return {
    panel: lFa.base,
    panelHidden: lFa.hidden,
    panelHeader: L7p.base,
    panelContent: O7p.base
  };
}
function uek({
  node: t,
  manager: e,
  anchorName: n,
  hidden: i,
  ordinal: r,
  count: s,
  getPanelAriaLabel: o,
  acquirePanelContentHost: a,
  hostEpoch: l,
  registerSlot: c,
  renderPanelHeader: u,
  rootStyle: d
}) {
  const h = aFa(null),
    p = aFa(null),
    [f, g] = sek(null),
    _ = vFe(Y => e.subscribe("panel-focused", Y), [e]),
    b = vFe(() => e.focusedPanelId === t.id, [e, t.id]),
    y = D7p(_, b, b),
    S = vFe(Y => e.subscribe("panel-data-changed", Q => {
      Q.panelId === t.id && Y();
    }), [e, t.id]),
    k = vFe(() => e.getPanelData(t.id) ?? t.data, [e, t.data, t.id]),
    w = D7p(S, k, k),
    T = vFe(Y => e.getDisallowedDropZones(Y, t.id), [e, t.id]),
    {
      ref: I,
      isOver: A
    } = _2e({
      accept: oSi,
      acceptData: vFe(Y => Y.payload.managerId === e.managerId, [e.managerId]),
      onDragOver: vFe((Y, Q) => {
        if (!Q || Q.payload.panelId === t.id) return;
        const X = h.current;
        if (!X) return;
        const ee = X.getBoundingClientRect(),
          te = T(Q.payload.panelId),
          ie = aSi(Y.clientX, Y.clientY, ee, e.config.edgeThreshold, te);
        g(re => re === ie ? re : ie);
      }, [T, t.id, e.config.edgeThreshold]),
      onDragLeave: vFe(() => {
        g(null);
      }, []),
      onDrop: vFe((Y, Q) => {
        if (!Q) return;
        const X = Q.payload.panelId;
        if (X === t.id) {
          g(null);
          return;
        }
        const ee = h.current;
        if (!ee) return;
        const te = ee.getBoundingClientRect(),
          ie = T(X),
          re = aSi(Y.clientX, Y.clientY, te, e.config.edgeThreshold, ie);
        e.move(X, t.id, re), g(null);
      }, [T, e, t.id, e.config.edgeThreshold])
    }),
    P = oek(() => new oSi({
      panelId: t.id,
      managerId: e.managerId
    }), [t.id, e.managerId]),
    {
      ref: M,
      isDragging: N
    } = JWe({
      id: `tiling-panel-${t.id}`,
      data: P
    }),
    O = aFa(M);
  O.current = M, N7p(() => {
    const Y = p.current;
    if (!Y) return;
    const Q = a(t.id, Y);
    if (Q.parentElement !== Y) {
      const X = aek(Q);
      Y.appendChild(Q), lek(X);
    }
  }, [a, l, t.id]), N7p(() => {
    const Y = p.current;
    if (!Y) return;
    c(t.id, O.current);
    const Q = () => {
      e.suppressPointerFocus || e.setFocusedPanel(t.id);
    };
    return Y.addEventListener("mousedown", Q, !0), Y.addEventListener("focusin", Q), () => {
      Y.removeEventListener("mousedown", Q, !0), Y.removeEventListener("focusin", Q), c(t.id, null);
    };
  }, [e, t.id, c]);
  const U = vFe(() => {
      e.suppressPointerFocus || e.setFocusedPanel(t.id);
    }, [e, t.id]),
    j = cek(),
    $ = yr({
      rootClass: "ui-tiling-panel",
      stylexStyles: [j.panel, d, i && j.panelHidden],
      style: {
        positionAnchor: n
      }
    }),
    H = yn(j.panelHeader),
    W = yr({
      rootClass: "ui-tiling-panel-content",
      stylexStyles: j.panelContent
    }),
    z = vFe(Y => {
      h.current = Y, I(Y);
    }, [I]),
    K = o ? o({
      panelId: t.id,
      data: w,
      ordinal: r,
      count: s
    }) : r === 0 ? "Panel" : `Panel ${r}`,
    G = u?.(t.id, w, M);
  return rek("div", {
    ref: z,
    className: $.className,
    style: $.style,
    "data-focused": y || void 0,
    "data-dragging": N || void 0,
    "data-drop-active": A && f !== null || void 0,
    onMouseDown: U,
    onFocusCapture: U,
    role: "group",
    "aria-label": K,
    children: [G != null && oFa("div", {
      className: H.className,
      style: H.style,
      children: G
    }), oFa("div", {
      ref: p,
      className: W.className,
      style: W.style
    }), A && f !== null && oFa(cSi, {
      zone: f
    })]
  });
}
var lFa,
  L7p,
  O7p,
  dek = L({
    "tiling-system-slot.js"() {
      "use strict";

      E(), Za(), d0t(), h0t(), hTn(), k7p(), hVr(), Zu(), lFa = {
        base: {
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-1i4fys0",
          kCIrl2: "ui-by3d5a",
          krVfgx: "ui-ji0z1n",
          kbCHJM: "ui-10mfts2",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          k7Eaqz: "ui-euugli",
          kAzted: "ui-2lwn1j",
          kVQacm: "ui-1k8v5cw",
          kSiTet: "ui-rvrlp3",
          $$css: !0
        },
        hidden: {
          k1xSpc: "ui-1s85apg",
          $$css: !0
        }
      }, L7p = {
        base: {
          kmuXW: "ui-2lah0s",
          kfSwDN: "ui-87ps6o",
          $$css: !0
        }
      }, O7p = {
        base: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1r8uery",
          kAzted: "ui-2lwn1j",
          k7Eaqz: "ui-euugli",
          kVQacm: "ui-1k8v5cw",
          $$css: !0
        }
      };
    }
  });
import { jsx as jst, jsxs as F7p } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as hek } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as B7p, useContext as U7p, useCallback as TGt, useSyncExternalStore as j7p, useId as pek, useRef as pTn, useState as $7p, useLayoutEffect as cFa, memo as mek } from "./react-runtime/react/esm-index-production.js";
import { createPortal as fek } from "./react-runtime/react-dom/esm-index-production.js";
function gek() {
  return {
    root: H7p.base
  };
}
function vek(t, e, n) {
  if (e === n) return !1;
  const i = t.get(e),
    r = t.get(n);
  return i === void 0 || r === void 0 || i === r ? !1 : (t.set(e, r), t.set(n, i), !0);
}
function _Vr() {
  const t = B7p(null),
    e = B7p(null);
  function n() {
    const a = U7p(t);
    if (!a) throw new Error("useManager must be used within a TilingSystem.Root component");
    return a;
  }
  function i() {
    const a = U7p(e);
    if (!a) throw new Error("usePanelId must be used within a TilingSystem panel");
    return a;
  }
  function r({
    manager: a,
    panelStyle: l,
    renderPanel: c,
    renderPanelHeader: u,
    getPanelAriaLabel: d,
    hiddenPanelIds: h,
    className: p,
    ...f
  }) {
    const g = TGt(se => a.subscribe("layout-changed", se), [a]),
      _ = TGt(() => a.root, [a]),
      b = j7p(g, _),
      {
        sashLayoutSize: y,
        sashSize: S,
        sashHoverSize: k
      } = a.config,
      w = gek(),
      T = yr({
        rootClass: "ui-tiling",
        stylexStyles: w.root,
        className: p,
        style: {
          "--tiling-sash-layout-size": `${y}px`,
          "--tiling-sash-size": `${S}px`,
          "--tiling-sash-hover-size": `${k}px`,
          ...f.style
        }
      }),
      I = yr({
        rootClass: "ui-tiling-geometry",
        stylexStyles: W7p.base
      }),
      A = {
        className: "ui-1s85apg"
      },
      P = `--tiling-${pek().replace(/[^A-Za-z0-9_-]/g, "")}`,
      M = pTn(new Map()),
      N = pTn(0),
      O = TGt(se => {
        let oe = M.current.get(se);
        return oe === void 0 && (N.current += 1, oe = `${P}-${N.current}`, M.current.set(se, oe)), oe;
      }, [P]),
      U = pTn(new Map()),
      [, j] = $7p(0),
      $ = TGt((se, oe) => {
        if (oe) {
          U.current.set(se, oe), j(le => le + 1);
          return;
        }
        U.current.delete(se);
      }, []),
      H = pTn(new Map()),
      W = pTn(0),
      [z, K] = $7p(0),
      G = TGt((se, oe) => {
        const le = H.current.get(se);
        if (le) return le;
        const ce = oe.ownerDocument.createElement("div");
        return W.current += 1, ce.dataset.tilingHostId = String(W.current), ce.className = "ui-tiling-panel-content-host", ce.style.display = "contents", H.current.set(se, ce), ce;
      }, []);
    cFa(() => {
      const se = (ce, ae) => {
          vek(H.current, ce, ae) && K(de => de + 1);
        },
        oe = a.subscribe("panel-swapped", ({
          panelIdA: ce,
          panelIdB: ae
        }) => {
          se(ce, ae);
        }),
        le = a.subscribe("panel-moved", ({
          panelId: ce,
          targetPanelId: ae,
          zone: de
        }) => {
          de === "center" && se(ce, ae);
        });
      return () => {
        oe(), le();
      };
    }, [a]), cFa(() => () => {
      for (const se of H.current.values()) se.remove();
      H.current.clear();
    }, []);
    const Y = pTn(new Map()),
      Q = TGt(se => {
        let oe = Y.current.get(se);
        return oe === void 0 && (oe = {
          container: {
            current: null
          },
          first: {
            current: null
          },
          second: {
            current: null
          }
        }, Y.current.set(se, oe)), oe;
      }, []),
      X = TGt(se => sSi(se) ? jst(QJS, {
        node: se,
        renderNode: X,
        hiddenPanelIds: h,
        refs: Q(se.id),
        gapAnchorName: O(se.id)
      }, se.id) : jst(VJS, {
        anchorName: O(se.id),
        panelId: se.id
      }, se.id), [O, Q, h]),
      ee = dSi(b),
      te = ee.filter(se => zGe(se, h)).map(se => se.id),
      ie = se => {
        if (!sSi(se)) return [jst(e.Provider, {
          value: se.id,
          children: jst(uek, {
            node: se,
            manager: a,
            anchorName: O(se.id),
            hidden: h?.has(se.id) ?? !1,
            ordinal: te.indexOf(se.id) + 1,
            count: te.length,
            getPanelAriaLabel: d,
            acquirePanelContentHost: G,
            hostEpoch: z,
            registerSlot: $,
            renderPanelHeader: u,
            rootStyle: l
          })
        }, se.id)];
        const [oe, le] = se.children,
          ce = zGe(oe, h) && zGe(le, h),
          ae = Q(se.id);
        return [...ie(oe), ce && jst(nek, {
          direction: se.direction,
          onResizeCommit: de => a.resize(se.id, de),
          onEqualize: () => a.resize(se.id, .5),
          containerRef: ae.container,
          firstChildRef: ae.first,
          secondChildRef: ae.second,
          anchorName: O(se.id),
          ratio: se.ratio,
          minPanelSize: a.config.minPanelSize,
          sashLayoutSize: a.config.sashLayoutSize
        }, se.id), ...ie(le)];
      },
      re = tFa(b).join("\0");
    return cFa(() => {
      const se = new Set(re.split("\0"));
      for (const [oe, le] of H.current) se.has(oe) || (le.remove(), H.current.delete(oe));
      for (const oe of [M.current, Y.current]) for (const le of oe.keys()) se.has(le) || oe.delete(le);
    }, [re]), F7p(t.Provider, {
      value: a,
      children: [F7p("div", {
        ...f,
        className: T.className,
        style: T.style,
        children: [jst("div", {
          className: I.className,
          style: I.style,
          children: X(b)
        }), ie(b), jst("div", {
          "aria-hidden": !0,
          className: A.className,
          "data-tiling-slot-sentinel": "",
          style: A.style
        })]
      }), ee.map(se => {
        const oe = H.current.get(se.id);
        if (!oe) return null;
        const le = U.current.get(se.id);
        return jst(s, {
          panelId: se.id,
          fallbackData: se.data,
          manager: a,
          renderPanel: c,
          dragRef: le ?? G7p,
          container: oe
        }, oe.dataset.tilingHostId ?? se.id);
      })]
    });
  }
  const s = mek(function (l) {
    const c = hek(18),
      {
        panelId: u,
        fallbackData: d,
        manager: h,
        renderPanel: p,
        dragRef: f,
        container: g
      } = l;
    let _;
    c[0] !== h || c[1] !== u ? (_ = A => h.subscribe("panel-data-changed", P => {
      P.panelId === u && A();
    }), c[0] = h, c[1] = u, c[2] = _) : _ = c[2];
    const b = _;
    let y;
    c[3] !== d || c[4] !== h || c[5] !== u ? (y = () => h.getPanelData(u) ?? d, c[3] = d, c[4] = h, c[5] = u, c[6] = y) : y = c[6];
    const S = y,
      k = j7p(b, S, S);
    let w;
    c[7] !== k || c[8] !== f || c[9] !== u || c[10] !== p ? (w = p(u, k, f), c[7] = k, c[8] = f, c[9] = u, c[10] = p, c[11] = w) : w = c[11];
    let T;
    c[12] !== u || c[13] !== w ? (T = jst(e.Provider, {
      value: u,
      children: w
    }), c[12] = u, c[13] = w, c[14] = T) : T = c[14];
    let I;
    return c[15] !== g || c[16] !== T ? (I = fek(T, g), c[15] = g, c[16] = T, c[17] = I) : I = c[17], I;
  });
  function o(a) {
    return new fVr(a);
  }
  return {
    initialize: o,
    Root: r,
    useManager: n,
    usePanelId: i
  };
}
var H7p,
  W7p,
  G7p,
  _ek = L({
    "tiling-system.js"() {
      "use strict";

      E(), hTn(), KJS(), ZJS(), R7p(), iek(), dek(), mVr(), Zu(), H7p = {
        base: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-78zum5",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-5yr21d",
          kVQacm: "ui-1k8v5cw",
          $$css: !0
        }
      }, W7p = {
        base: {
          k1xSpc: "ui-78zum5",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1t1x2f9",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-5yr21d",
          k7Eaqz: "ui-euugli",
          kAzted: "ui-2lwn1j",
          kVQacm: "ui-1k8v5cw",
          $$css: !0
        }
      }, G7p = () => {};
    }
  });
import { jsx as bek } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as yek } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Sek(t) {
  const e = yek(6);
  let n, i;
  e[0] !== t ? ({
    children: n,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  let r;
  return e[3] !== n || e[4] !== i ? (r = bek("a", {
    ...i,
    className: "ui-l1v4ol ui-1ypdohk ui-krqix3 ui-1sur9pj",
    children: n
  }), e[3] = n, e[4] = i, e[5] = r) : r = e[5], r;
}
var kek = L({
  "TrayHeaderLink.js"() {
    "use strict";

    E();
  }
});
import { jsx as uFa, jsxs as wek } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Cek } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Tek() {
  return {
    root: z7p.base,
    body: K7p.base,
    warning: Y7p.base
  };
}
function q7p(t, e, n) {
  for (const i of e.replace(/\r\n?/g, `
`).split(`
`)) t.push({
    text: i,
    kind: n
  });
}
function Eek(t) {
  return [{
    content: t.text,
    col: 0,
    className: `ui-update-logs__line ui-update-logs__line--${t.kind}`,
    color: V7p[t.kind]
  }];
}
function Iek(t, e) {
  const n = [];
  return t.forEach((i, r) => {
    i.truncated && q7p(n, Q7p, "truncated"), i.lines.forEach(s => {
      const o = e && s.kind === "stderr" ? "stdout" : s.kind;
      q7p(n, s.text, o);
    }), r < t.length - 1 && n.push({
      text: "",
      kind: "stdout"
    });
  }), {
    code: n.map(i => i.text).join(`
`),
    tokens: n.map(Eek)
  };
}
function dFa(t) {
  const e = Cek(26),
    {
      commands: n,
      warning: i,
      copyText: r,
      stderrSameColorAsStdout: s
    } = t,
    o = s === void 0 ? !1 : s;
  let a;
  e[0] !== n ? (a = n ?? [], e[0] = n, e[1] = a) : a = e[1];
  let l;
  e[2] !== a ? (l = a.flatMap(xek), e[2] = a, e[3] = l) : l = e[3];
  const c = l;
  let u;
  e[4] !== c || e[5] !== o ? (u = Iek(c, o), e[4] = c, e[5] = o, e[6] = u) : u = e[6];
  const d = u,
    h = c.length > 0;
  if (!h && !i) return null;
  let p, f, g;
  if (e[7] === Symbol.for("react.memo_cache_sentinel")) {
    const w = Tek();
    f = yr({
      rootClass: "ui-update-logs",
      stylexStyles: w.root
    }), p = yn(w.body), g = yn(w.warning), e[7] = p, e[8] = f, e[9] = g;
  } else p = e[7], f = e[8], g = e[9];
  const _ = g;
  let b;
  e[10] !== i || e[11] !== _ ? (b = i != null && i.length > 0 && uFa("div", {
    className: _.className,
    style: _.style,
    children: i
  }), e[10] = i, e[11] = _, e[12] = b) : b = e[12];
  let y;
  e[13] !== r || e[14] !== h || e[15] !== d ? (y = h && uFa(Pkt, {
    className: "language-text",
    copyText: r,
    showIndentGuides: !1,
    scrollMaxHeight: X7p,
    tokens: d.tokens,
    children: d.code
  }), e[13] = r, e[14] = h, e[15] = d, e[16] = y) : y = e[16];
  let S;
  e[17] !== p.className || e[18] !== p.style || e[19] !== b || e[20] !== y ? (S = wek("div", {
    className: p.className,
    style: p.style,
    children: [b, y]
  }), e[17] = p.className, e[18] = p.style, e[19] = b, e[20] = y, e[21] = S) : S = e[21];
  let k;
  return e[22] !== f.className || e[23] !== f.style || e[24] !== S ? (k = uFa("div", {
    className: f.className,
    style: f.style,
    children: S
  }), e[22] = f.className, e[23] = f.style, e[24] = S, e[25] = k) : k = e[25], k;
}
function xek(t) {
  const e = t.lines.filter(Aek);
  return e.length === 0 ? [] : [{
    ...t,
    lines: e
  }];
}
function Aek(t) {
  return t.text.length > 0;
}