var SFp = L({
    "tab-system-empty-state.js"() {
      "use strict";

      E();
    }
  }),
  kFp,
  wFp,
  bGt,
  Kzr,
  CFp = L({
    "tab-system-manager.js"() {
      "use strict";

      E(), D5p(), V1i(), kFp = Object.defineProperty, wFp = (t, e, n) => e in t ? kFp(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, bGt = (t, e, n) => wFp(t, typeof e != "symbol" ? e + "" : e, n), Kzr = class {
        constructor(t) {
          this.defs = t, bGt(this, "_groups", new Map()), bGt(this, "_groupOrder", []), bGt(this, "_listeners", new Set()), bGt(this, "_bridge"), bGt(this, "subscribe", (e, n) => {
            const i = r => {
              r.type === e && n(r.payload);
            };
            return this._listeners.add(i), () => {
              this._listeners.delete(i);
            };
          }), bGt(this, "subscribeAll", e => (this._listeners.add(e), () => {
            this._listeners.delete(e);
          })), this._bridge = {
            emit: (e, n) => this._notify(e, n),
            isValidKind: e => e in this.defs
          };
        }
        get definitions() {
          return this.defs;
        }
        get groups() {
          return this._groups;
        }
        registerGroup(t) {
          const e = t.groupId ?? A5p("group");
          if (this._groups.has(e)) return e;
          const n = new t5a({
            id: e,
            name: t.name,
            bridge: this._bridge
          });
          return this._groups.set(e, n), this._groupOrder.push(e), this._notify("groupRegistered", {
            groupId: e,
            name: t.name
          }), e;
        }
        unregisterGroup(t) {
          this._groups.delete(t), this._groupOrder = this._groupOrder.filter(e => e !== t), this._notify("groupUnregistered", {
            groupId: t
          });
        }
        getGroup(t) {
          return this._groups.get(t);
        }
        getGroupsByName(t) {
          return Array.from(this._groups.values()).filter(e => e.name === t);
        }
        resolveGroupByName(t, e = "mostRecentActive") {
          const n = this.getGroupsByName(t);
          if (n.length !== 0) {
            if (n.length === 1) return n[0];
            switch (e) {
              case "mostRecentActive":
                return n.reduce((i, r) => r.lastActiveTime > i.lastActiveTime ? r : i);
              case "first":
                for (const i of this._groupOrder) {
                  const r = n.find(s => s.id === i);
                  if (r) return r;
                }
                return n[0];
              case "last":
                for (let i = this._groupOrder.length - 1; i >= 0; i--) {
                  const r = n.find(s => s.id === this._groupOrder[i]);
                  if (r) return r;
                }
                return n[n.length - 1];
              default:
                return e;
            }
          }
        }
        push({
          groupId: t,
          ...e
        }) {
          const n = this.getGroup(t);
          return n ? n.push(e) : (console.warn(`[TabSystem] Group not found: ${t}`), null);
        }
        pushByGroupName({
          groupName: t,
          kind: e,
          props: n,
          strategy: i = "mostRecentActive",
          ...r
        }) {
          const s = this.resolveGroupByName(t, i);
          return s ? s.push({
            kind: e,
            props: n,
            ...r
          }) : (console.warn(`[TabSystem] No group found with name: ${t}`), null);
        }
        restore(t) {
          const e = this.getGroup(t.groupId);
          if (!e) {
            console.warn(`[TabSystem] Group not found: ${t.groupId}`);
            return;
          }
          e.restore(t);
        }
        close({
          groupId: t,
          tabId: e,
          force: n,
          nextActiveTabId: i
        }) {
          this.getGroup(t)?.close(e, {
            force: n,
            nextActiveTabId: i
          });
        }
        closeTabs({
          groupId: t,
          tabIds: e,
          force: n,
          nextActiveTabId: i
        }) {
          this.getGroup(t)?.closeTabs(e, {
            force: n,
            nextActiveTabId: i
          });
        }
        closeOthers({
          groupId: t,
          tabId: e
        }) {
          this.getGroup(t)?.closeOthers(e);
        }
        closeToRight({
          groupId: t,
          tabId: e
        }) {
          this.getGroup(t)?.closeToRight(e);
        }
        closeAll(t) {
          this.getGroup(t)?.closeAll();
        }
        setActive({
          groupId: t,
          tabId: e,
          force: n
        }) {
          return this.getGroup(t)?.setActive({
            tabId: e,
            force: n
          }) ?? !1;
        }
        setDirty({
          groupId: t,
          ...e
        }) {
          this.getGroup(t)?.setDirty(e);
        }
        setPinned({
          groupId: t,
          ...e
        }) {
          this.getGroup(t)?.setPinned(e);
        }
        setLabel({
          groupId: t,
          ...e
        }) {
          this.getGroup(t)?.setLabel(e);
        }
        setIconUrl({
          groupId: t,
          ...e
        }) {
          this.getGroup(t)?.setIconUrl(e);
        }
        replace({
          groupId: t,
          ...e
        }) {
          this.getGroup(t)?.replace(e);
        }
        getTab({
          groupId: t,
          tabId: e
        }) {
          return this.getGroup(t)?.getTab(e);
        }
        hasTab({
          groupId: t,
          tabId: e
        }) {
          return this.getGroup(t)?.hasTab(e) ?? !1;
        }
        findTabsByKind(t, e, n) {
          return this.getGroup(t)?.findTabsByKind(e, n) ?? [];
        }
        registerStableTab({
          groupId: t,
          ...e
        }) {
          const n = this.getGroup(t);
          if (!n) {
            console.warn(`[TabSystem] Group not found: ${t}`);
            return;
          }
          n.registerStableTab(e);
        }
        unregisterStableTab({
          groupId: t,
          tabId: e
        }) {
          this.getGroup(t)?.unregisterStableTab(e);
        }
        restoreStableTab(t) {
          const e = this.getGroup(t.groupId);
          if (!e) {
            console.warn(`[TabSystem] Group not found: ${t.groupId}`);
            return;
          }
          e.restoreStableTab(t);
        }
        moveTab({
          groupId: t,
          ...e
        }) {
          const n = this.getGroup(t);
          if (!n) {
            console.warn(`[TabSystem] moveTab: Group not found: ${t}`);
            return;
          }
          n.moveTab(e);
        }
        transferTab({
          sourceGroupId: t,
          targetGroupId: e,
          tabId: n,
          targetIndex: i,
          activate: r = !0
        }) {
          if (t === e) {
            const c = this.getGroup(t);
            if (!c || c.tabs.findIndex(h => h.id === n) === -1) return;
            const d = i ?? c.tabs.length - 1;
            this.moveTab({
              groupId: t,
              tabId: n,
              newIndex: d
            });
            return;
          }
          const s = this.getGroup(t);
          if (!s) return;
          const o = s.getTab(n);
          if (!o) return;
          const a = this.getGroup(e);
          if (!a) return;
          s._drop({
            tabIds: [n],
            force: !0,
            isTransfer: !0
          }), a._upsert({
            type: "tab",
            tabId: o.id,
            kind: o.kind,
            props: o.props,
            label: o.label,
            labelSecondary: o.labelSecondary,
            closable: o.closable,
            dirty: o.dirty,
            lastActiveTime: o.lastActiveTime,
            activate: r,
            targetIndex: i
          }), o.iconUrl && a.setIconUrl({
            tabId: o.id,
            iconUrl: o.iconUrl
          });
          const l = a.tabs.findIndex(c => c.id === n);
          this._notify("tabTransferred", {
            sourceGroupId: t,
            targetGroupId: e,
            tabId: n,
            targetIndex: l !== -1 ? l : a.tabs.length - 1
          });
        }
        registerFocusHandler({
          groupId: t,
          tabId: e
        }, n) {
          const i = this.getGroup(t);
          return i ? i.registerFocusHandler(e, n) : () => {};
        }
        focusTab({
          groupId: t,
          tabId: e
        }) {
          return this.getGroup(t)?.focusTab(e) ?? !1;
        }
        focusTabWhenReady({
          groupId: t,
          tabId: e
        }) {
          return this.getGroup(t)?.focusTabWhenReady(e) ?? !1;
        }
        _notify(t, e) {
          for (const n of Array.from(this._listeners)) n({
            type: t,
            payload: e
          });
        }
      };
    }
  });
import { jsx as QXS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ZXS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as TFp, useRef as EFp, useLayoutEffect as IFp } from "./react-runtime/react/esm-index-production.js";
function xFp(t) {
  const e = ZXS(65);
  let n, i, r, s, o, a, l, c, u, d, h, p;
  e[0] !== t ? ({
    manager: l,
    groupId: r,
    tabId: p,
    kind: o,
    initialProps: s,
    onActivate: c,
    enabled: h,
    showLabel: d,
    focusOnActivation: n,
    labelContent: a,
    ref: i,
    ...u
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12]);
  const f = h === void 0 ? !0 : h,
    g = l.definitions;
  let _;
  e[13] !== r || e[14] !== l ? (_ = l.getGroup(r), e[13] = r, e[14] = l, e[15] = _) : _ = e[15];
  const b = _;
  let y;
  e[16] !== r || e[17] !== l || e[18] !== p ? (y = ae => l.subscribeAll(de => {
    RFp.has(de.type) && "groupId" in de.payload && de.payload.groupId === r && "tabId" in de.payload && de.payload.tabId === p && ae();
  }), e[16] = r, e[17] = l, e[18] = p, e[19] = y) : y = e[19];
  const S = y;
  let k;
  e[20] !== r || e[21] !== l || e[22] !== p ? (k = () => l.getGroup(r)?.stableTabs.get(p), e[20] = r, e[21] = l, e[22] = p, e[23] = k) : k = e[23];
  const T = TFp(S, k);
  let I;
  e[24] !== l ? (I = ae => l.subscribe("activeTabIdChanged", ae), e[24] = l, e[25] = I) : I = e[25];
  const A = I;
  let P;
  e[26] !== b?.activeTabId ? (P = () => b?.activeTabId ?? null, e[26] = b?.activeTabId, e[27] = P) : P = e[27];
  const N = TFp(A, P),
    O = EFp(o),
    U = EFp(s);
  let j, $;
  e[28] !== f || e[29] !== b || e[30] !== p ? (j = () => {
    !b || !f || b.registerStableTab({
      tabId: p,
      kind: O.current,
      initialProps: U.current
    });
  }, $ = [b, p, f], e[28] = f, e[29] = b, e[30] = p, e[31] = j, e[32] = $) : (j = e[31], $ = e[32]), IFp(j, $);
  let H, W;
  e[33] !== f || e[34] !== b || e[35] !== p ? (W = () => {
    f || b?.unregisterStableTab(p);
  }, H = [b, p, f], e[33] = f, e[34] = b, e[35] = p, e[36] = H, e[37] = W) : (H = e[36], W = e[37]), IFp(W, H);
  let z;
  e[38] !== b || e[39] !== c ? (z = ae => {
    if (c) {
      c(ae);
      return;
    }
    b?.setActive({
      tabId: ae
    });
  }, e[38] = b, e[39] = c, e[40] = z) : z = e[40];
  let K;
  e[41] !== b?.activeTabId ? (K = ae => b?.activeTabId ?? ae, e[41] = b?.activeTabId, e[42] = K) : K = e[42];
  let G;
  e[43] !== b ? (G = ae => {
    b?.focusTabWhenReady(ae);
  }, e[43] = b, e[44] = G) : G = e[44];
  let Y;
  e[45] !== z || e[46] !== K || e[47] !== G ? (Y = {
    activate: z,
    getFocusTarget: K,
    focusWhenReady: G,
    close: aTn,
    closeOthers: aTn,
    closeToRight: aTn,
    closeAll: aTn,
    announceDragStart: aTn
  }, e[45] = z, e[46] = K, e[47] = G, e[48] = Y) : Y = e[48];
  const Q = Y;
  if (!f || !T) return null;
  const X = g[T.kind],
    ee = T.id === N;
  let te;
  e[49] !== g || e[50] !== a || e[51] !== T ? (te = a ?? J6a(T, g), e[49] = g, e[50] = a, e[51] = T, e[52] = te) : te = e[52];
  const ie = te,
    re = d ?? !1,
    se = X?.icon,
    oe = X?.iconRenderer,
    le = n ? AFp : void 0;
  let ce;
  return e[53] !== Q || e[54] !== i || e[55] !== r || e[56] !== ee || e[57] !== ie || e[58] !== u || e[59] !== re || e[60] !== se || e[61] !== oe || e[62] !== le || e[63] !== T ? (ce = QXS(l5a, {
    tab: T,
    groupId: r,
    label: ie,
    icon: se,
    IconRenderer: oe,
    isActive: ee,
    canClose: !1,
    hasTabsToRight: !1,
    actions: Q,
    presentation: le,
    stable: !0,
    showLabel: re,
    ref: i,
    ...u
  }), e[53] = Q, e[54] = i, e[55] = r, e[56] = ee, e[57] = ie, e[58] = u, e[59] = re, e[60] = se, e[61] = oe, e[62] = le, e[63] = T, e[64] = ce) : ce = e[64], ce;
}
var aTn,
  AFp,
  RFp,
  PFp = L({
    "tab-system-stable-tab.js"() {
      "use strict";

      E(), d5a(), V1i(), aTn = () => {}, AFp = {
        focusOnActivation: !0
      }, RFp = new Set(["stableTabRegistered", "stableTabUnregistered", "tabPropsChanged", "tabDirtyChanged", "tabLabelChanged", "tabIconUrlChanged"]);
    }
  });
import { jsx as WGe, jsxs as JXS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as lTn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as MFp, useContext as DFp, useState as m5a, memo as Owt, useLayoutEffect as eQS } from "./react-runtime/react/esm-index-production.js";
function Yzr(t) {
  const e = MFp(null),
    n = MFp(null);
  function i(y) {
    const S = DFp(e);
    if (!S) throw new Error(`${y} must be used within TabSystem.Root`);
    return S;
  }
  function r() {
    return i("TabSystem.useManager");
  }
  function s(y) {
    const S = DFp(n);
    if (!S) throw new Error(`${y} must be used within TabSystem.Group`);
    return S;
  }
  function o() {
    return s("TabSystem.useGroupId");
  }
  function a(y) {
    const S = lTn(24);
    let k, w, T, I, A;
    if (S[0] !== y) {
      const {
        manager: Y,
        variant: Q,
        className: X,
        stylexStyles: ee,
        children: te,
        ...ie
      } = y;
      w = Y, k = te, T = ie, A = Q === void 0 ? "default" : Q, I = yr({
        rootClass: "ui-tab-system",
        stylexStyles: [B5p(A), ee],
        className: X,
        style: {
          "--tab-drop-indicator-width": `${Bqr}px`,
          ...T.style
        }
      }), S[0] = y, S[1] = k, S[2] = w, S[3] = T, S[4] = I, S[5] = A;
    } else k = S[1], w = S[2], T = S[3], I = S[4], A = S[5];
    const P = I,
      [M, N] = m5a(l),
      [O, U] = m5a(!1);
    let j;
    S[6] === Symbol.for("react.memo_cache_sentinel") ? (j = {
      register(Y, Q) {
        Q && U(!0), N(X => {
          const ee = Q ?? void 0;
          if (ee === void 0) {
            if (!X.has(Y)) return X;
            const ie = new Map(X);
            return ie.delete(Y), ie;
          }
          if (X.get(Y) === ee) return X;
          const te = new Map(X);
          return te.set(Y, ee), te;
        });
      }
    }, S[6] = j) : j = S[6];
    const $ = j,
      H = A === "default" ? void 0 : A;
    let W;
    S[7] !== M || S[8] !== O || S[9] !== w ? (W = O ? WGe(VXS, {
      manager: w,
      hosts: M
    }) : null, S[7] = M, S[8] = O, S[9] = w, S[10] = W) : W = S[10];
    let z;
    S[11] !== k || S[12] !== T || S[13] !== P.className || S[14] !== P.style || S[15] !== H || S[16] !== W ? (z = WGe(p5a.Provider, {
      value: $,
      children: JXS("div", {
        ...T,
        className: P.className,
        "data-variant": H,
        style: P.style,
        children: [k, W]
      })
    }), S[11] = k, S[12] = T, S[13] = P.className, S[14] = P.style, S[15] = H, S[16] = W, S[17] = z) : z = S[17];
    let K;
    S[18] !== w || S[19] !== z ? (K = WGe(e.Provider, {
      value: w,
      children: z
    }), S[18] = w, S[19] = z, S[20] = K) : K = S[20];
    let G;
    return S[21] !== K || S[22] !== A ? (G = WGe(lXS, {
      variant: A,
      children: K
    }), S[21] = K, S[22] = A, S[23] = G) : G = S[23], G;
  }
  function l() {
    return new Map();
  }
  const c = Owt(function (S) {
      const k = lTn(18),
        {
          id: w,
          name: T,
          className: I,
          stylexStyles: A,
          children: P,
          onRegistered: M,
          stable: N
        } = S,
        O = i("TabSystem.Group"),
        U = iTn(),
        [j, $] = m5a(null);
      let H, W;
      k[0] !== O || k[1] !== T || k[2] !== M || k[3] !== N || k[4] !== w ? (H = () => {
        const Q = O.registerGroup({
          name: T,
          groupId: w
        });
        return $(Q), M?.(Q), () => {
          N || O.unregisterGroup(Q);
        };
      }, W = [O, T, w, M, N], k[0] = O, k[1] = T, k[2] = M, k[3] = N, k[4] = w, k[5] = H, k[6] = W) : (H = k[5], W = k[6]), eQS(H, W);
      let z;
      k[7] !== I || k[8] !== A || k[9] !== U ? (z = yr({
        rootClass: "ui-tab-system-group",
        stylexStyles: [xYS(U), A],
        className: I
      }), k[7] = I, k[8] = A, k[9] = U, k[10] = z) : z = k[10];
      const K = z;
      if (!j) return null;
      let G;
      k[11] !== P || k[12] !== K.className || k[13] !== K.style ? (G = WGe("div", {
        className: K.className,
        style: K.style,
        children: P
      }), k[11] = P, k[12] = K.className, k[13] = K.style, k[14] = G) : G = k[14];
      let Y;
      return k[15] !== j || k[16] !== G ? (Y = WGe(n.Provider, {
        value: j,
        children: G
      }), k[15] = j, k[16] = G, k[17] = Y) : Y = k[17], Y;
    }),
    u = Owt(iFp),
    d = Owt(rFp),
    h = Owt(sFp),
    p = Owt(function (S) {
      const k = lTn(18),
        {
          selectionEmphasis: w,
          tabWidth: T,
          stylexStyles: I,
          ariaLabel: A,
          actions: P,
          children: M,
          onEmptySpaceContextMenu: N,
          externalDrop: O,
          appendDropIndicator: U,
          tabFilter: j,
          scopeActionsToVisibleTabs: $,
          activeSelectionFallbackTabId: H,
          activeSelectionExcludedTabIds: W,
          getTabPresentation: z,
          controlsPanel: K
        } = S,
        G = i("TabSystem.Tabs"),
        Y = s("TabSystem.Tabs");
      let Q;
      return k[0] !== P || k[1] !== W || k[2] !== H || k[3] !== U || k[4] !== A || k[5] !== M || k[6] !== K || k[7] !== O || k[8] !== z || k[9] !== Y || k[10] !== G || k[11] !== N || k[12] !== $ || k[13] !== w || k[14] !== I || k[15] !== j || k[16] !== T ? (Q = WGe(c5a, {
        manager: G,
        groupId: Y,
        selectionEmphasis: w,
        tabWidth: T,
        stylexStyles: I,
        ariaLabel: A,
        actions: P,
        onEmptySpaceContextMenu: N,
        externalDrop: O,
        appendDropIndicator: U,
        tabFilter: j,
        scopeActionsToVisibleTabs: $,
        activeSelectionFallbackTabId: H,
        activeSelectionExcludedTabIds: W,
        getTabPresentation: z,
        controlsPanel: K,
        children: M
      }), k[0] = P, k[1] = W, k[2] = H, k[3] = U, k[4] = A, k[5] = M, k[6] = K, k[7] = O, k[8] = z, k[9] = Y, k[10] = G, k[11] = N, k[12] = $, k[13] = w, k[14] = I, k[15] = j, k[16] = T, k[17] = Q) : Q = k[17], Q;
    }),
    f = Owt(function (S) {
      const k = lTn(10);
      let w, T, I;
      k[0] !== S ? ({
        className: w,
        stylexStyles: I,
        ...T
      } = S, k[0] = S, k[1] = w, k[2] = T, k[3] = I) : (w = k[1], T = k[2], I = k[3]);
      const A = i("TabSystem.Content"),
        P = s("TabSystem.Content");
      let M;
      return k[4] !== w || k[5] !== P || k[6] !== A || k[7] !== T || k[8] !== I ? (M = WGe(gFp, {
        manager: A,
        groupId: P,
        className: w,
        stylexStyles: I,
        ...T
      }), k[4] = w, k[5] = P, k[6] = A, k[7] = T, k[8] = I, k[9] = M) : M = k[9], M;
    }),
    g = Owt(function (S) {
      const k = lTn(4),
        {
          children: w
        } = S,
        T = i("TabSystem.EmptyState"),
        I = s("TabSystem.EmptyState");
      let A;
      return k[0] !== w || k[1] !== I || k[2] !== T ? (A = WGe(yFp, {
        manager: T,
        groupId: I,
        children: w
      }), k[0] = w, k[1] = I, k[2] = T, k[3] = A) : A = k[3], A;
    }),
    _ = Owt(function (S) {
      const k = lTn(4),
        w = i("TabSystem.StableTab"),
        T = s("TabSystem.StableTab");
      let I;
      return k[0] !== T || k[1] !== w || k[2] !== S ? (I = WGe(xFp, {
        manager: w,
        groupId: T,
        ...S
      }), k[0] = T, k[1] = w, k[2] = S, k[3] = I) : I = k[3], I;
    });
  function b() {
    return new Kzr(t);
  }
  return {
    initialize: b,
    Root: a,
    Group: c,
    Bar: u,
    LeadingSection: d,
    Tabs: p,
    TrailingSection: h,
    Content: f,
    EmptyState: g,
    StableTab: _,
    useManager: r,
    useGroupId: o
  };
}
var tQS = L({
  "tab-system.js"() {
    "use strict";

    E(), Fzr(), OCn(), d5a(), bFp(), SFp(), CFp(), PFp(), i5a(), Zu();
  }
});
function Ad(t, e, n) {
  function i(a, l) {
    if (a._zod || Object.defineProperty(a, "_zod", {
      value: {
        def: l,
        constr: o,
        traits: new Set()
      },
      enumerable: !1
    }), a._zod.traits.has(t)) return;
    a._zod.traits.add(t), e(a, l);
    const c = o.prototype,
      u = Object.keys(c);
    for (let d = 0; d < u.length; d++) {
      const h = u[d];
      h in a || (a[h] = c[h].bind(a));
    }
  }
  const r = n?.Parent ?? Object;
  class s extends r {}
  Object.defineProperty(s, "name", {
    value: t
  });
  function o(a) {
    var l;
    const c = n?.Parent ? new s() : this;
    i(c, a), (l = c._zod).deferred ?? (l.deferred = []);
    for (const u of c._zod.deferred) u();
    return c;
  }
  return Object.defineProperty(o, "init", {
    value: i
  }), Object.defineProperty(o, Symbol.hasInstance, {
    value: a => n?.Parent && a instanceof n.Parent ? !0 : a?._zod?.traits?.has(t)
  }), Object.defineProperty(o, "name", {
    value: t
  }), o;
}
function yGt(t) {
  return t && Object.assign(Xzr, t), Xzr;
}
var nQS,
  iQS,
  SGt,
  f5a,
  Xzr,
  Fwt = L({
    "core.js"() {
      E(), nQS = Object.freeze({
        status: "aborted"
      }), iQS = Symbol("zod_brand"), SGt = class extends Error {
        constructor() {
          super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
        }
      }, f5a = class extends Error {
        constructor(t) {
          super(`Encountered unidirectional transform during encode: ${t}`), this.name = "ZodEncodeError";
        }
      }, Xzr = {};
    }
  });
function NFp(t) {
  const e = Object.values(t).filter(i => typeof i == "number");
  return Object.entries(t).filter(([i, r]) => e.indexOf(+i) === -1).map(([i, r]) => r);
}
function g5a(t, e) {
  return typeof e == "bigint" ? e.toString() : e;
}
function v5a(t) {
  return {
    get value() {
      {
        const n = t();
        return Object.defineProperty(this, "value", {
          value: n
        }), n;
      }
      throw new Error("cached value already set");
    }
  };
}
function _5a(t) {
  return t == null;
}
function b5a(t) {
  const e = t.startsWith("^") ? 1 : 0,
    n = t.endsWith("$") ? t.length - 1 : t.length;
  return t.slice(e, n);
}
function rQS(t, e) {
  const n = (t.toString().split(".")[1] || "").length,
    i = e.toString();
  let r = (i.split(".")[1] || "").length;
  if (r === 0 && /\d?e-\d?/.test(i)) {
    const l = i.match(/\d?e-(\d?)/);
    l?.[1] && (r = Number.parseInt(l[1]));
  }
  const s = n > r ? n : r,
    o = Number.parseInt(t.toFixed(s).replace(".", "")),
    a = Number.parseInt(e.toFixed(s).replace(".", ""));
  return o % a / 10 ** s;
}
function sL(t, e, n) {
  let i;
  Object.defineProperty(t, e, {
    get() {
      if (i !== S5a) return i === void 0 && (i = S5a, i = n()), i;
    },
    set(r) {
      Object.defineProperty(t, e, {
        value: r
      });
    },
    configurable: !0
  });
}
function kGt(t, e, n) {
  Object.defineProperty(t, e, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function Bwt(...t) {
  const e = {};
  for (const n of t) {
    const i = Object.getOwnPropertyDescriptors(n);
    Object.assign(e, i);
  }
  return Object.defineProperties({}, e);
}
function LFp(t) {
  return JSON.stringify(t);
}
function sQS(t) {
  return t.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
function Qzr(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function X1i(t) {
  if (Qzr(t) === !1) return !1;
  const e = t.constructor;
  if (e === void 0 || typeof e != "function") return !0;
  const n = e.prototype;
  return !(Qzr(n) === !1 || Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") === !1);
}
function OFp(t) {
  return X1i(t) ? {
    ...t
  } : Array.isArray(t) ? [...t] : t;
}
function Zzr(t) {
  return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Uwt(t, e, n) {
  const i = new t._zod.constr(e ?? t._zod.def);
  return (!e || n?.parent) && (i._zod.parent = t), i;
}
function U1(t) {
  const e = t;
  if (!e) return {};
  if (typeof e == "string") return {
    error: () => e
  };
  if (e?.message !== void 0) {
    if (e?.error !== void 0) throw new Error("Cannot specify both `message` and `error` params");
    e.error = e.message;
  }
  return delete e.message, typeof e.error == "string" ? {
    ...e,
    error: () => e.error
  } : e;
}
function oQS(t) {
  return Object.keys(t).filter(e => t[e]._zod.optin === "optional" && t[e]._zod.optout === "optional");
}
function aQS(t, e) {
  const n = t._zod.def,
    i = n.checks;
  if (i && i.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
  const s = Bwt(t._zod.def, {
    get shape() {
      const o = {};
      for (const a in e) {
        if (!(a in n.shape)) throw new Error(`Unrecognized key: "${a}"`);
        e[a] && (o[a] = n.shape[a]);
      }
      return kGt(this, "shape", o), o;
    },
    checks: []
  });
  return Uwt(t, s);
}
function lQS(t, e) {
  const n = t._zod.def,
    i = n.checks;
  if (i && i.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
  const s = Bwt(t._zod.def, {
    get shape() {
      const o = {
        ...t._zod.def.shape
      };
      for (const a in e) {
        if (!(a in n.shape)) throw new Error(`Unrecognized key: "${a}"`);
        e[a] && delete o[a];
      }
      return kGt(this, "shape", o), o;
    },
    checks: []
  });
  return Uwt(t, s);
}
function cQS(t, e) {
  if (!X1i(e)) throw new Error("Invalid input to extend: expected a plain object");
  const n = t._zod.def.checks;
  if (n && n.length > 0) {
    const s = t._zod.def.shape;
    for (const o in e) if (Object.getOwnPropertyDescriptor(s, o) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  const r = Bwt(t._zod.def, {
    get shape() {
      const s = {
        ...t._zod.def.shape,
        ...e
      };
      return kGt(this, "shape", s), s;
    }
  });
  return Uwt(t, r);
}
function uQS(t, e) {
  if (!X1i(e)) throw new Error("Invalid input to safeExtend: expected a plain object");
  const n = Bwt(t._zod.def, {
    get shape() {
      const i = {
        ...t._zod.def.shape,
        ...e
      };
      return kGt(this, "shape", i), i;
    }
  });
  return Uwt(t, n);
}
function dQS(t, e) {
  const n = Bwt(t._zod.def, {
    get shape() {
      const i = {
        ...t._zod.def.shape,
        ...e._zod.def.shape
      };
      return kGt(this, "shape", i), i;
    },
    get catchall() {
      return e._zod.def.catchall;
    },
    checks: []
  });
  return Uwt(t, n);
}
function hQS(t, e, n) {
  const r = e._zod.def.checks;
  if (r && r.length > 0) throw new Error(".partial() cannot be used on object schemas containing refinements");
  const o = Bwt(e._zod.def, {
    get shape() {
      const a = e._zod.def.shape,
        l = {
          ...a
        };
      if (n) for (const c in n) {
        if (!(c in a)) throw new Error(`Unrecognized key: "${c}"`);
        n[c] && (l[c] = t ? new t({
          type: "optional",
          innerType: a[c]
        }) : a[c]);
      } else for (const c in a) l[c] = t ? new t({
        type: "optional",
        innerType: a[c]
      }) : a[c];
      return kGt(this, "shape", l), l;
    },
    checks: []
  });
  return Uwt(e, o);
}
function pQS(t, e, n) {
  const i = Bwt(e._zod.def, {
    get shape() {
      const r = e._zod.def.shape,
        s = {
          ...r
        };
      if (n) for (const o in n) {
        if (!(o in s)) throw new Error(`Unrecognized key: "${o}"`);
        n[o] && (s[o] = new t({
          type: "nonoptional",
          innerType: r[o]
        }));
      } else for (const o in r) s[o] = new t({
        type: "nonoptional",
        innerType: r[o]
      });
      return kGt(this, "shape", s), s;
    }
  });
  return Uwt(e, i);
}
function cTn(t, e = 0) {
  if (t.aborted === !0) return !0;
  for (let n = e; n < t.issues.length; n++) if (t.issues[n]?.continue !== !0) return !0;
  return !1;
}
function FFp(t, e) {
  return e.map(n => {
    var i;
    return (i = n).path ?? (i.path = []), n.path.unshift(t), n;
  });
}
function Jzr(t) {
  return typeof t == "string" ? t : t?.message;
}
function wGt(t, e, n) {
  const i = {
    ...t,
    path: t.path ?? []
  };
  if (!t.message) {
    const r = Jzr(t.inst?._zod.def?.error?.(t)) ?? Jzr(e?.error?.(t)) ?? Jzr(n.customError?.(t)) ?? Jzr(n.localeError?.(t)) ?? "Invalid input";
    i.message = r;
  }
  return delete i.inst, delete i.continue, e?.reportInput || delete i.input, i;
}
function y5a(t) {
  return Array.isArray(t) ? "array" : typeof t == "string" ? "string" : "unknown";
}
function Q1i(...t) {
  const [e, n, i] = t;
  return typeof e == "string" ? {
    message: e,
    code: "custom",
    input: n,
    inst: i
  } : {
    ...e
  };
}
var S5a,
  k5a,
  BFp,
  UFp,
  jFp,
  ly = L({
    "util.js"() {
      E(), S5a = Symbol("evaluating"), k5a = "captureStackTrace" in Error ? Error.captureStackTrace : (...t) => {}, BFp = v5a(() => {
        if (typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
        try {
          const t = Function;
          return new t(""), !0;
        } catch {
          return !1;
        }
      }), UFp = new Set(["string", "number", "symbol"]), jFp = {
        safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
        int32: [-2147483648, 2147483647],
        uint32: [0, 4294967295],
        float32: [-34028234663852886e22, 34028234663852886e22],
        float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
      };
    }
  });
function mQS(t, e = n => n.message) {
  const n = {},
    i = [];
  for (const r of t.issues) r.path.length > 0 ? (n[r.path[0]] = n[r.path[0]] || [], n[r.path[0]].push(e(r))) : i.push(e(r));
  return {
    formErrors: i,
    fieldErrors: n
  };
}
function fQS(t, e = n => n.message) {
  const n = {
      _errors: []
    },
    i = r => {
      for (const s of r.issues) if (s.code === "invalid_union" && s.errors.length) s.errors.map(o => i({
        issues: o
      }));else if (s.code === "invalid_key") i({
        issues: s.issues
      });else if (s.code === "invalid_element") i({
        issues: s.issues
      });else if (s.path.length === 0) n._errors.push(e(s));else {
        let o = n,
          a = 0;
        for (; a < s.path.length;) {
          const l = s.path[a];
          a === s.path.length - 1 ? (o[l] = o[l] || {
            _errors: []
          }, o[l]._errors.push(e(s))) : o[l] = o[l] || {
            _errors: []
          }, o = o[l], a++;
        }
      }
    };
  return i(t), n;
}
var w5a,
  C5a,
  T5a,
  E5a = L({
    "errors.js"() {
      E(), Fwt(), ly(), w5a = (t, e) => {
        t.name = "$ZodError", Object.defineProperty(t, "_zod", {
          value: t._zod,
          enumerable: !1
        }), Object.defineProperty(t, "issues", {
          value: e,
          enumerable: !1
        }), t.message = JSON.stringify(e, g5a, 2), Object.defineProperty(t, "toString", {
          value: () => t.message,
          enumerable: !1
        });
      }, C5a = Ad("$ZodError", w5a), T5a = Ad("$ZodError", w5a, {
        Parent: Error
      });
    }
  }),
  eVr,
  tVr,
  Z1i,
  $Fp,
  J1i,
  HFp,
  WFp,
  GFp,
  qFp,
  zFp,
  VFp,
  KFp,
  YFp,
  XFp,
  I5a = L({
    "parse.js"() {
      E(), Fwt(), E5a(), ly(), eVr = t => (e, n, i, r) => {
        const s = i ? Object.assign(i, {
            async: !1
          }) : {
            async: !1
          },
          o = e._zod.run({
            value: n,
            issues: []
          }, s);
        if (o instanceof Promise) throw new SGt();
        if (o.issues.length) {
          const a = new (r?.Err ?? t)(o.issues.map(l => wGt(l, s, yGt())));
          throw k5a(a, r?.callee), a;
        }
        return o.value;
      }, tVr = t => async (e, n, i, r) => {
        const s = i ? Object.assign(i, {
          async: !0
        }) : {
          async: !0
        };
        let o = e._zod.run({
          value: n,
          issues: []
        }, s);
        if (o instanceof Promise && (o = await o), o.issues.length) {
          const a = new (r?.Err ?? t)(o.issues.map(l => wGt(l, s, yGt())));
          throw k5a(a, r?.callee), a;
        }
        return o.value;
      }, Z1i = t => (e, n, i) => {
        const r = i ? {
            ...i,
            async: !1
          } : {
            async: !1
          },
          s = e._zod.run({
            value: n,
            issues: []
          }, r);
        if (s instanceof Promise) throw new SGt();
        return s.issues.length ? {
          success: !1,
          error: new (t ?? C5a)(s.issues.map(o => wGt(o, r, yGt())))
        } : {
          success: !0,
          data: s.value
        };
      }, $Fp = Z1i(T5a), J1i = t => async (e, n, i) => {
        const r = i ? Object.assign(i, {
          async: !0
        }) : {
          async: !0
        };
        let s = e._zod.run({
          value: n,
          issues: []
        }, r);
        return s instanceof Promise && (s = await s), s.issues.length ? {
          success: !1,
          error: new t(s.issues.map(o => wGt(o, r, yGt())))
        } : {
          success: !0,
          data: s.value
        };
      }, HFp = J1i(T5a), WFp = t => (e, n, i) => {
        const r = i ? Object.assign(i, {
          direction: "backward"
        }) : {
          direction: "backward"
        };
        return eVr(t)(e, n, r);
      }, GFp = t => (e, n, i) => eVr(t)(e, n, i), qFp = t => async (e, n, i) => {
        const r = i ? Object.assign(i, {
          direction: "backward"
        }) : {
          direction: "backward"
        };
        return tVr(t)(e, n, r);
      }, zFp = t => async (e, n, i) => tVr(t)(e, n, i), VFp = t => (e, n, i) => {
        const r = i ? Object.assign(i, {
          direction: "backward"
        }) : {
          direction: "backward"
        };
        return Z1i(t)(e, n, r);
      }, KFp = t => (e, n, i) => Z1i(t)(e, n, i), YFp = t => async (e, n, i) => {
        const r = i ? Object.assign(i, {
          direction: "backward"
        }) : {
          direction: "backward"
        };
        return J1i(t)(e, n, r);
      }, XFp = t => async (e, n, i) => J1i(t)(e, n, i);
    }
  });
function gQS() {
  return new RegExp(a4p, "u");
}
function QFp(t) {
  const e = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof t.precision == "number" ? t.precision === -1 ? `${e}` : t.precision === 0 ? `${e}:[0-5]\\d` : `${e}:[0-5]\\d\\.\\d{${t.precision}}` : `${e}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function vQS(t) {
  return new RegExp(`^${QFp(t)}$`);
}
function _QS(t) {
  const e = QFp({
      precision: t.precision
    }),
    n = ["Z"];
  t.local && n.push(""), t.offset && n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const i = `${e}(?:${n.join("|")})`;
  return new RegExp(`^${R5a}T(?:${i})$`);
}