var Yxp,
  Xxp,
  Qxp,
  CGr = L({
    "search-menu-editable-field.js"() {
      "use strict";

      E(), Yxp = "input, textarea, select, [contenteditable=''], [contenteditable='true']", Xxp = '[data-component="search-menu-input"]', Qxp = new Set(["Escape", "Tab"]);
    }
  });
import { jsx as Zxp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Jxp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as dFS, useId as hFS, useEffect as pFS } from "./react-runtime/react/esm-index-production.js";
function mFS() {
  const t = new Map(),
    e = new Set();
  let n;
  const i = () => e.forEach(r => r());
  return {
    getTargetId: () => n == null ? n : t.get(n.value) ?? null,
    highlight: (r, s) => {
      n = s === "keyboard" ? {
        value: r
      } : s === "pointer" ? void 0 : null, i();
    },
    register: (r, s) => (t.set(r, s), i(), () => {
      t.get(r) === s && (t.delete(r), i());
    }),
    subscribe: r => (e.add(r), () => e.delete(r))
  };
}
function fFS(t) {
  const e = Jxp(7),
    {
      children: n
    } = t,
    {
      isOpen: i,
      tooltipTargets: r
    } = Hne("List"),
    s = xD(),
    o = dFS(r.subscribe, r.getTargetId, r.getTargetId),
    a = !i,
    l = s === "rtl" ? "left-start" : "right-start";
  let c;
  e[0] !== n || e[1] !== o || e[2] !== l ? (c = Zxp(jka, {
    controlledTargetId: o,
    placement: l,
    children: n
  }), e[0] = n, e[1] = o, e[2] = l, e[3] = c) : c = e[3];
  let u;
  return e[4] !== a || e[5] !== c ? (u = Zxp(Lpi, {
    dismiss: a,
    children: c
  }), e[4] = a, e[5] = c, e[6] = u) : u = e[6], u;
}
function gFS(t, e) {
  const n = Jxp(6),
    {
      tooltipTargets: i
    } = Hne("Item"),
    r = hFS();
  let s, o;
  return n[0] !== e || n[1] !== r || n[2] !== i || n[3] !== t ? (s = () => e ? i.register(t, r) : void 0, o = [e, r, i, t], n[0] = e, n[1] = r, n[2] = i, n[3] = t, n[4] = s, n[5] = o) : (s = n[4], o = n[5]), pFS(s, o), r;
}
var iNa = L({
  "search-menu-item-tooltip.js"() {
    "use strict";

    E(), e0t(), ikt(), $Wt(), Vj();
  }
});
import { jsx as Owe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as fCn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { isValidElement as vFS, useRef as _FS, useId as bFS, useEffect as eAp } from "./react-runtime/react/esm-index-production.js";
function yFS(t, e) {
  const n = fCn(6),
    {
      allowActivation: i
    } = Hne(t),
    r = MeS(i);
  let s;
  n[0] !== i || n[1] !== e ? (s = l => {
    if (!i(l.currentTarget.ownerDocument)) {
      l.preventBaseUIHandler();
      return;
    }
    const c = lep(l.nativeEvent);
    e?.(c), c.defaultPrevented && l.preventBaseUIHandler();
  }, n[0] = i, n[1] = e, n[2] = s) : s = n[2];
  const o = s;
  let a;
  return n[3] !== o || n[4] !== r ? (a = {
    handleClick: o,
    handleMouseDown: r
  }, n[3] = o, n[4] = r, n[5] = a) : a = n[5], a;
}
function SFS(t) {
  const e = {
    ...t
  };
  for (const n of iAp) Reflect.deleteProperty(e, n);
  return e;
}
function tAp(t) {
  return vFS(t) && t.type === nAp;
}
function rNa(t) {
  const e = fCn(45),
    {
      children: n,
      value: i,
      onSelect: r,
      leading: s,
      trailing: o,
      description: a,
      priority: l,
      disabled: c,
      ref: u,
      detachedTriggerProps: d,
      checked: h,
      tooltip: p,
      tooltipDisabled: f,
      trailingKind: g,
      ..._
    } = t,
    b = l === void 0 ? "primary" : l,
    y = c === void 0 ? !1 : c,
    S = f === void 0 ? !1 : f,
    k = cFS(),
    {
      multiple: w,
      registerToggle: T
    } = Hne("Item"),
    {
      handleClick: I,
      handleMouseDown: A
    } = yFS("Item", r),
    P = _FS(null),
    M = bFS(),
    N = _["aria-label"] == null,
    O = N ? `${M}-label` : void 0,
    U = N && a != null ? `${M}-description` : void 0,
    j = U == null ? O : `${O} ${U}`;
  let $;
  e[0] !== y || e[1] !== s || e[2] !== w || e[3] !== o ? ($ = w && !y && (tAp(s) || tAp(o)), e[0] = y, e[1] = s, e[2] = w, e[3] = o, e[4] = $) : $ = e[4];
  const H = $;
  let W, z;
  e[5] !== T || e[6] !== H || e[7] !== i ? (W = () => {
    if (H) return T(i, () => P.current?.click());
  }, z = [T, H, i], e[5] = T, e[6] = H, e[7] = i, e[8] = W, e[9] = z) : (W = e[8], z = e[9]), eAp(W, z);
  let K;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (K = yn(Nrt), e[10] = K) : K = e[10];
  const G = K;
  let Y;
  e[11] !== u || e[12] !== G.style ? (Y = {
    ref: u,
    style: G.style
  }, e[11] = u, e[12] = G.style, e[13] = Y) : Y = e[13];
  const Q = Lxp(Y),
    X = d?.ref;
  let ee;
  e[14] !== X || e[15] !== Q.ref ? (ee = [Q.ref, X, P], e[14] = X, e[15] = Q.ref, e[16] = ee) : ee = e[16];
  const te = H6(ee),
    ie = gFS(i, p != null);
  let re;
  e[17] !== A ? (re = pe => {
    wGr(pe), A(pe);
  }, e[17] = A, e[18] = re) : re = e[18];
  const se = zj(d, _, {
    onClick: I,
    onMouseDown: re,
    onPointerDownCapture: kFS
  });
  if (k !== null && !k.has(i)) return null;
  const oe = y || void 0,
    le = a != null || void 0,
    ce = b === "tertiary" ? b : void 0;
  let ae;
  e[19] !== p || e[20] !== S || e[21] !== ie ? (ae = p == null ? void 0 : pe => {
    const {
      children: me,
      ...fe
    } = pe;
    return Owe(Xgi, {
      ...fe,
      content: p,
      disabled: S,
      targetId: ie,
      children: Owe("div", {
        children: me
      })
    });
  }, e[19] = p, e[20] = S, e[21] = ie, e[22] = ae) : ae = e[22];
  let de;
  e[23] !== n || e[24] !== a || e[25] !== U || e[26] !== O || e[27] !== s || e[28] !== o || e[29] !== g ? (de = Owe(f2e, {
    leading: s,
    trailing: o,
    trailingKind: g,
    description: a,
    labelId: O,
    descriptionId: U,
    children: n
  }), e[23] = n, e[24] = a, e[25] = U, e[26] = O, e[27] = s, e[28] = o, e[29] = g, e[30] = de) : de = e[30];
  let ue;
  return e[31] !== h || e[32] !== y || e[33] !== se || e[34] !== j || e[35] !== te || e[36] !== G.className || e[37] !== oe || e[38] !== le || e[39] !== ce || e[40] !== ae || e[41] !== de || e[42] !== i || e[43] !== Q ? (ue = Owe(mGr, {
    ...Q,
    ...se,
    ref: te,
    "aria-checked": h,
    "aria-labelledby": j,
    "data-component": "search-menu-row",
    "data-disabled": oe,
    "data-has-description": le,
    "data-priority": ce,
    disabled: y,
    value: i,
    className: G.className,
    render: ae,
    children: de
  }), e[31] = h, e[32] = y, e[33] = se, e[34] = j, e[35] = te, e[36] = G.className, e[37] = oe, e[38] = le, e[39] = ce, e[40] = ae, e[41] = de, e[42] = i, e[43] = Q, e[44] = ue) : ue = e[44], ue;
}
function kFS(t) {
  wGr(t);
}
function wFS(t) {
  const e = fCn(2);
  let n;
  return e[0] !== t ? (n = Owe(rNa, {
    ...t
  }), e[0] = t, e[1] = n) : n = e[1], n;
}
function CFS(t) {
  const e = fCn(27);
  let n, i, r, s, o;
  e[0] !== t ? ({
    checked: n,
    onCheckedChange: i,
    disabled: s,
    value: o,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5]);
  const a = s === void 0 ? !1 : s,
    {
      registerToggle: l
    } = Hne("ToggleItem");
  let c;
  e[6] !== n || e[7] !== i ? (c = () => {
    i(!n);
  }, e[6] = n, e[7] = i, e[8] = c) : c = e[8];
  const u = c;
  let d, h;
  e[9] !== a || e[10] !== l || e[11] !== u || e[12] !== o ? (d = () => {
    if (!a) return l(o, u);
  }, h = [a, l, u, o], e[9] = a, e[10] = l, e[11] = u, e[12] = o, e[13] = d, e[14] = h) : (d = e[13], h = e[14]), eAp(d, h);
  let p;
  e[15] !== u ? (p = _ => {
    _.preventDefault(), u();
  }, e[15] = u, e[16] = p) : p = e[16];
  let f;
  e[17] !== n || e[18] !== a ? (f = Owe(rvi, {
    checked: n,
    disabled: a,
    size: "sm"
  }), e[17] = n, e[18] = a, e[19] = f) : f = e[19];
  let g;
  return e[20] !== n || e[21] !== a || e[22] !== r || e[23] !== p || e[24] !== f || e[25] !== o ? (g = Owe(rNa, {
    ...r,
    checked: n,
    disabled: a,
    onSelect: p,
    trailing: f,
    trailingKind: "switch",
    value: o
  }), e[20] = n, e[21] = a, e[22] = r, e[23] = p, e[24] = f, e[25] = o, e[26] = g) : g = e[26], g;
}
function TFS(t) {
  const e = fCn(2);
  let n;
  return e[0] !== t ? (n = Owe(rNa, {
    ...t
  }), e[0] = t, e[1] = n) : n = e[1], n;
}
function nAp(t) {
  const e = fCn(6),
    {
      variant: n,
      ref: i
    } = t,
    r = n === void 0 ? "check" : n;
  switch (r) {
    case "checkbox":
      {
        let s;
        return e[0] !== i ? (s = Owe(dCn, {
          ref: i,
          keepMounted: !0,
          render: EFS
        }), e[0] = i, e[1] = s) : s = e[1], s;
      }
    case "check":
      {
        let s, o;
        e[2] === Symbol.for("react.memo_cache_sentinel") ? (s = yn(sNa.itemIndicator, zca), o = Owe($t, {
          name: "check",
          "aria-hidden": !0
        }), e[2] = s, e[3] = o) : (s = e[2], o = e[3]);
        let a;
        return e[4] !== i ? (a = Owe(dCn, {
          ref: i,
          "data-component": "search-menu-item-indicator",
          "data-variant": "check",
          ...s,
          children: o
        }), e[4] = i, e[5] = a) : a = e[5], a;
      }
    default:
      return r;
  }
}
function EFS(t, e) {
  return Owe("span", {
    ...t,
    "data-component": "search-menu-item-indicator",
    "data-variant": "checkbox",
    ...yn(sNa.itemIndicator, zca),
    children: Owe(w_e, {
      checked: e.selected
    })
  });
}
var sNa,
  iAp,
  rAp = L({
    "search-menu-items.js"() {
      "use strict";

      E(), W6(), Za(), h_e(), uyi(), Lrt(), Hka(), $Wt(), CGr(), e0t(), iNa(), xoe(), bxp(), $kn(), xd(), yxp(), C_e(), sNa = {
        itemIndicator: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      }, iAp = ["aria-expanded", "className", "disabled", "id", "role", "style", "tabIndex", "type"];
    }
  });
import { jsx as sAp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { createContext as IFS, useContext as xFS, useRef as TGr, useId as AFS, useCallback as pwt, useState as RFS, useEffect as PFS, useMemo as MFS } from "./react-runtime/react/esm-index-production.js";
function oAp() {
  return xFS(EGr);
}
function dyi(t) {
  const e = oAp();
  if (e === null) throw new Error(`SearchMenu.${t} must be used within SearchMenu.SubMenu`);
  return e;
}
function aAp(t, e, n) {
  return t === "search" && e === "trigger-hover" && n !== null && n.value !== "" && n.ownerDocument.activeElement === n;
}
function DFS({
  children: t,
  contentType: e = "menu",
  defaultOpen: n = !1,
  open: i,
  onOpenChange: r,
  onOpenChangeComplete: s
}) {
  const {
      closeAfterNestedSelection: o,
      focusInput: a,
      isRootOpen: l,
      registerSubmenuContent: c,
      requestRootDismissFromTab: u,
      setSubmenuActive: d
    } = Hne("SubMenu"),
    [h, p] = UW(i, n, void 0, "SearchMenu.SubMenu");
  nep(h);
  const f = TGr(h);
  f.current = h;
  const g = TGr(null),
    _ = AFS(),
    b = TGr(!1),
    y = pwt((U, j) => f.current === U ? !0 : (r?.(U, j), !j.isCanceled), [r]),
    S = pwt(U => {
      f.current = U, p(U);
    }, [p]),
    k = pwt(U => {
      const j = tNa(new Event("search-menu-submenu"));
      return y(U, j);
    }, [y]),
    w = pwt(U => (U === void 0 ? k(!1) : y(!1, Hxp(U))) ? (S(!1), !0) : !1, [S, y, k]),
    T = pwt(U => !l() || (b.current = U, !k(!0)) ? !1 : (S(!0), !0), [S, l, k]),
    I = TGr({
      closeState: w,
      openState: T
    });
  I.current = {
    closeState: w,
    openState: T
  };
  const [A] = RFS(() => ({
      close: U => I.current.closeState(U),
      openFromKeyboard: () => I.current.openState(!0)
    })),
    P = pwt(U => A.close(U) ? (d(A, !1), queueMicrotask(() => {
      l() && a();
    }), !0) : !1, [a, l, d, A]),
    M = pwt(() => f.current, []);
  PFS(() => () => {
    d(A, !1);
  }, [d, A]);
  const N = pwt((U, j) => {
      if (U) {
        if (!l()) {
          j.cancel();
          return;
        }
        if (b.current = !1, !d(A, !0)) {
          j.cancel();
          return;
        }
        if (!y(!0, j)) {
          d(A, !1);
          return;
        }
        S(!0);
        return;
      }
      if (aAp(e, j.reason, g.current?.querySelector('[data-component="search-menu-input"] input') ?? null)) {
        j.cancel();
        return;
      }
      if (j.reason === "item-press") {
        if (e === "search") {
          j.cancel();
          return;
        }
        o(j) || j.cancel();
        return;
      }
      if (!y(!1, j)) return;
      const $ = g.current,
        H = $?.contains($.ownerDocument.activeElement) === !0;
      S(!1), d(A, !1), H && l() && a();
    }, [o, S, e, a, l, y, d, A]),
    O = MFS(() => ({
      closeSubmenu: P,
      contentRef: g,
      contentId: _,
      contentType: e,
      isParentRootOpen: l,
      isSubmenuOpen: M,
      keyboardOpenRef: b,
      open: h,
      parent: "search-menu",
      registerParentSubmenuContent: c,
      requestParentDismissFromTab: u,
      submenuHandle: A
    }), [P, _, e, l, M, h, c, u, A]);
  return sAp(EGr.Provider, {
    value: O,
    children: sAp(mn, {
      open: h,
      onOpenChange: N,
      onOpenChangeComplete: s,
      returnFocusOnSelect: !1,
      children: t
    })
  });
}
var EGr,
  IGr = L({
    "search-menu-submenu-root.js"() {
      "use strict";

      E(), Ihe(), n$(), e0t(), $Wt(), EGr = IFS(null);
    }
  });
import { jsx as oNa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useRef as Fwe, useMemo as xGr, useState as aNa, useCallback as Wne, useEffect as NFS } from "./react-runtime/react/esm-index-production.js";
function lNa(t) {
  return typeof t == "object" && t !== null && "nodeType" in t;
}
function lAp(t) {
  return lNa(t) && t.nodeType === 1;
}
function LFS(t) {
  if (!lAp(t)) return null;
  const e = YLr(t);
  return e === t ? null : e;
}
function OFS(t, e) {
  const n = t?.getAttribute("aria-controls"),
    r = (n == null ? null : t?.ownerDocument.getElementById(n))?.querySelectorAll('[role="option"]')[e],
    s = r?.closest('[data-native-scrollbar="none"]');
  if (r === void 0 || s == null) return;
  const o = s.ownerDocument.defaultView?.getComputedStyle(s),
    a = Number.parseFloat(o?.scrollPaddingTop ?? "") || 0,
    l = Number.parseFloat(o?.scrollPaddingBottom ?? "") || 0,
    c = s.getBoundingClientRect(),
    u = r.getBoundingClientRect(),
    d = c.top + a - u.top,
    h = u.bottom - (c.bottom - l);
  d > 0 ? s.scrollTop -= d : h > 0 && (s.scrollTop += h);
}
function FFS(t) {
  return t?.type === "keydown" && "key" in t && t.key === "Enter";
}
function BFS(t, e) {
  const n = "relatedTarget" in t ? t.relatedTarget : void 0;
  return Array.from(e).some(i => t.composedPath().includes(i) || lNa(n) && i.contains(n));
}
function UFS(t) {
  const {
      children: e,
      open: n,
      defaultOpen: i = !1,
      onOpenChange: r,
      onOpenChangeComplete: s,
      disabled: o,
      inputValue: a,
      onInputValueChange: l,
      filter: c,
      itemToStringLabel: u,
      returnFocusOnSelect: d
    } = t,
    h = Gxp(),
    p = oAp(),
    f = p?.closeAfterNestedSelection ?? h?.closeAfterNestedSelection,
    [g, _] = UW(p === null ? n : void 0, p === null ? i : !1, void 0, "SearchMenu.Root"),
    b = p?.open ?? g,
    {
      allowOutsidePress: y,
      allowActivation: S
    } = iep(),
    k = Fwe(null),
    w = xGr(() => {
      if (t.groups === void 0) return {
        type: "flat"
      };
      const qe = new Set();
      for (const Ue of t.groups) {
        if (qe.has(Ue.id)) throw new Error("SearchMenu.Root group ids must be unique");
        qe.add(Ue.id);
      }
      return {
        type: "grouped",
        groups: t.groups
      };
    }, [t.groups]),
    T = Fwe(null),
    I = Fwe(null),
    A = Fwe(null),
    P = Fwe(void 0),
    M = Fwe("none"),
    N = Fwe(new Map()),
    O = Fwe(new Map()),
    [U] = aNa(mFS),
    j = Fwe(new Set()),
    $ = Fwe(b);
  $.current = b;
  const H = Fwe(null),
    [W, z] = aNa(!1),
    K = Q8(),
    G = Fwe({
      kind: "other"
    }),
    [Y, Q] = aNa(!1);
  b && Y && Q(!1);
  const X = Wne((qe, Ue) => !qe && (Ue.reason === "outside-press" || Ue.reason === "focus-out") && Ue.event instanceof Event && (BFS(Ue.event, j.current) || Ue.reason === "outside-press" && !y(Ue.event)) ? (Ue.cancel(), !1) : (r?.(qe, Ue), !Ue.isCanceled), [y, r]),
    ee = Wne((qe, Ue, Pe) => {
      if (qe && (G.current = {
        kind: "other"
      }), $.current = qe, !qe) {
        const Oe = H.current;
        H.current = null, Oe?.close(), K.cancel(), z(!1), G.current = Pe ?? (Ue.reason === "item-press" ? {
          kind: "selection",
          focusAfter: null
        } : {
          kind: "other"
        });
      }
      if (Q(!qe && Ue.reason === "escape-key"), p !== null) {
        qe || p.closeSubmenu(Ue.reason === "escape-key" ? Ue.event : void 0);
        return;
      }
      _(qe);
    }, [p, _, K]),
    te = Wne((qe, Ue) => {
      if (p !== null && !qe && (Ue.reason === "outside-press" || Ue.reason === "focus-out")) {
        Ue.cancel();
        return;
      }
      if (!qe && Ue.reason === "none" && FFS(Ue.event)) {
        Ue.cancel();
        return;
      }
      if (!qe && Ue.reason === "escape-key") {
        const Pe = p === null ? H.current : null;
        if ((p !== null || Pe !== null) && Ue.event instanceof Event && Ue.event.stopPropagation(), Pe !== null) {
          Ue.cancel();
          const Oe = Ue.event instanceof KeyboardEvent ? Ue.event : void 0;
          Pe.close(Oe) && (H.current = null, K.schedule(() => {
            z(!1);
          }, cNa));
          return;
        }
      }
      if (!qe && Ue.reason === "item-press" && t.mode !== "multiple" && f !== void 0 && !f(Ue)) {
        Ue.cancel();
        return;
      }
      X(qe, Ue) && ee(qe, Ue);
    }, [ee, p, f, t.mode, X, K]),
    ie = Wne(qe => {
      const Ue = qe.event.target,
        Pe = lNa(Ue) ? Ue.ownerDocument : null,
        Oe = Kgi(Pe);
      return X(!1, qe) ? (ee(!1, qe, {
        kind: "selection",
        focusAfter: Oe
      }), !0) : !1;
    }, [ee, X]),
    re = Wne((qe, Ue) => {
      const Pe = H.current;
      if (Ue) {
        if (Pe !== qe) {
          if (Pe !== null && !Pe.close()) return !1;
          H.current = qe;
        }
        K.cancel(), z(!0);
      } else Pe === qe && (H.current = null, K.schedule(() => {
        z(!1);
      }, cNa));
      return !0;
    }, [K]),
    se = Wne(qe => {
      if (p !== null || qe.ctrlKey || qe.metaKey || qe.altKey) return !1;
      const Ue = tNa(qe),
        Pe = X(!1, Ue);
      return qe.preventDefault(), Pe ? (ee(!1, Ue, {
        kind: "tab",
        backward: qe.shiftKey
      }), !0) : !1;
    }, [ee, p, X]);
  NFS(() => {
    if (!b || p !== null) return;
    const Ue = (T.current ?? A.current)?.ownerDocument.defaultView ?? null;
    if (Ue === null) return;
    const Pe = () => {
        const it = (T.current?.ownerDocument ?? A.current?.ownerDocument)?.activeElement,
          rt = T.current,
          Ke = rt !== null && it instanceof Ue.HTMLElement && (it === rt || rt.contains(it));
        if (it instanceof Ue.HTMLElement && !Ke) {
          if (Vxp(it)) return;
          for (const nt of j.current) if (nt.contains(it)) return;
          if (zxp(it) && it.closest('[data-component="search-menu-popup"]') !== null) return;
        }
        (rt ?? I.current)?.focus();
      },
      Oe = Je => {
        Je.key !== "Tab" || Je.ctrlKey || Je.metaKey || Je.altKey || lAp(Je.target) && Je.target.closest('[data-component="search-menu-popup"]') !== null || (se(Je), Je.defaultPrevented && (Je.stopImmediatePropagation(), Je.stopPropagation()));
      };
    return Ue.addEventListener("focus", Pe), Ue.addEventListener("keydown", Oe, !0), () => {
      Ue.removeEventListener("focus", Pe), Ue.removeEventListener("keydown", Oe, !0);
    };
  }, [p, b, se]);
  const oe = Wne(qe => {
      if (!qe) {
        const Ue = G.current;
        switch (Ue.kind) {
          case "tab":
            {
              G.current = {
                kind: "other"
              };
              const Pe = A.current;
              Pe !== null && requestAnimationFrame(() => {
                if (!Pe.isConnected) return;
                Pe.focus();
                const Oe = Ue.backward ? Pua(Pe) : YLr(Pe);
                Oe !== Pe && Oe?.focus();
              });
              break;
            }
          case "selection":
          case "other":
            break;
          default:
            {
              const Pe = Ue;
            }
        }
      }
      s?.(qe);
    }, [s]),
    le = Wne(() => {
      (T.current ?? I.current)?.focus();
    }, []),
    ce = Wne(() => $.current, []),
    ae = Wne((qe, Ue) => (N.current.set(qe, Ue), () => {
      N.current.get(qe) === Ue && N.current.delete(qe);
    }), []),
    de = Wne(qe => (j.current.add(qe), () => {
      j.current.delete(qe);
    }), []),
    ue = Wne((qe, Ue) => (O.current.set(qe, Ue), () => {
      O.current.get(qe) === Ue && O.current.delete(qe);
    }), []),
    pe = Wne(() => {
      const qe = O.current.get(P.current);
      return qe === void 0 || M.current !== "keyboard" && (T.current?.value ?? "") !== "" ? !1 : (qe(), !0);
    }, []),
    me = Wne(() => {
      const qe = N.current.get(P.current);
      return qe === void 0 || !re(qe, !0) ? !1 : qe.openFromKeyboard() ? !0 : (re(qe, !1), !1);
    }, [re]),
    fe = Wne(() => {
      const qe = T.current?.ownerDocument ?? A.current?.ownerDocument,
        Ue = qe?.activeElement;
      if (Ue == null || Ue === qe?.body) return !1;
      const Pe = A.current;
      if (Pe !== null && (Ue === Pe || Pe.contains(Ue)) || Ue.closest('[data-component="search-menu-popup"]') !== null) return !1;
      for (const Oe of j.current) if (Oe.contains(Ue)) return !1;
      return !0;
    }, []),
    be = xGr(() => () => {
      const qe = G.current;
      switch (qe.kind) {
        case "selection":
          return G.current = {
            kind: "selection",
            focusAfter: null
          }, d === !1 && qe.focusAfter?.isConnected ? qe.focusAfter : d ?? !0;
        case "tab":
          return !1;
        case "other":
          return !fe();
        default:
          return qe;
      }
    }, [fe, d]),
    ge = t.groups ?? t.items,
    _e = t.filteredItems,
    Ee = t.items !== void 0 || t.groups !== void 0 || _e !== void 0,
    ye = t.virtualization?.estimateSize,
    Te = t.virtualization?.getItemKey,
    Ce = xGr(() => Te === void 0 ? null : {
      estimateSize: ye,
      getItemKey: Te
    }, [ye, Te]),
    De = Wne((qe, Ue) => {
      P.current = qe, M.current = Ue.reason, Uxp(k, Ue), p !== null && Ce === null && Ue.reason !== "pointer" && OFS(T.current, Ue.index), U.highlight(qe, Ue.reason);
    }, [p, U, Ce]),
    Re = Fwe(void 0),
    Me = Wne((qe, Ue) => {
      const Pe = Re.current;
      if (Re.current = void 0, Pe !== void 0 && Ue.reason === "input-clear" && Ue.event === Pe) {
        Ue.cancel();
        return;
      }
      l?.(qe, Ue);
    }, [l]),
    Fe = t.mode === "multiple",
    we = xGr(() => ({
      allowActivation: S,
      catalog: w,
      closeAfterNestedSelection: ie,
      focusInput: le,
      hasFilterableCatalog: Ee,
      inputRef: T,
      isDismissClosing: Y,
      isOpen: b,
      isRootOpen: ce,
      isSubmenuHoverAccelerated: W,
      listRef: I,
      multiple: Fe,
      openHighlightedSubmenu: me,
      registerSubmenu: ae,
      registerSubmenuContent: de,
      registerToggle: ue,
      requestRootDismissFromTab: se,
      resolveFinalFocus: be,
      setSubmenuActive: re,
      toggleHighlighted: pe,
      tooltipTargets: U,
      triggerRef: A,
      virtualization: Ce,
      virtualizerRef: k
    }), [S, w, ie, le, Ee, Y, b, ce, W, Fe, me, ae, de, ue, se, be, re, pe, U, Ce]),
    $e = {
      autoHighlight: !0,
      disabled: o,
      filter: c,
      filteredItems: _e,
      inputValue: a,
      items: ge,
      itemToStringLabel: u,
      itemToStringValue: cAp,
      onOpenChange: te,
      onOpenChangeComplete: oe,
      open: b,
      onItemHighlighted: De,
      virtualized: Ce !== null
    };
  let Le;
  return t.mode === "multiple" ? Le = oNa(P3a, {
    ...$e,
    defaultValue: t.defaultValue,
    multiple: !0,
    onInputValueChange: Me,
    onValueChange: (qe, Ue) => {
      t.onValueChange?.(qe, Ue), Ue.isCanceled || (Re.current = Ue.event);
    },
    value: t.value,
    children: e
  }) : Le = oNa(P3a, {
    ...$e,
    defaultValue: t.mode === "selection" ? t.defaultValue : void 0,
    onInputValueChange: l,
    onValueChange: t.mode === "selection" ? t.onValueChange : void 0,
    value: t.mode === "selection" ? t.value : null,
    children: e
  }), oNa(uFS, {
    value: we,
    children: Le
  });
}
var cNa,
  cAp,
  uAp = L({
    "search-menu-root.js"() {
      "use strict";

      E(), Dxh(), O_i(), Ihe(), uyi(), Fkn(), Hka(), $Wt(), CGr(), iNa(), IGr(), LIp(), cNa = 300, cAp = () => "";
    }
  });
import { jsx as uNa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as jFS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as AGr, useId as $FS, useContext as HFS, useLayoutEffect as WFS } from "./react-runtime/react/esm-index-production.js";
function GFS(t) {
  const e = jFS(49);
  let n, i, r, s, o;
  e[0] !== t ? ({
    children: n,
    defaultOpen: o,
    open: i,
    onOpenChange: r,
    ...s
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5]);
  const a = o === void 0 ? !1 : o,
    {
      isOpen: l,
      closeFromItemPress: c
    } = n0t("SubMenu"),
    [u, d] = UW(i, a, void 0, "SearchMenu.MenuSubMenu"),
    h = jo(u),
    p = jo(l),
    f = AGr(null),
    g = AGr(!1),
    _ = AGr(!1),
    b = AGr(!1),
    y = $FS(),
    S = HFS(DBr);
  let k;
  e[6] !== i || e[7] !== r || e[8] !== h || e[9] !== S || e[10] !== d ? (k = (se, oe) => {
    if (h.current === se) return;
    if (!se && aAp("search", oe.reason, f.current?.querySelector('[data-component="search-menu-input"] input') ?? null)) {
      oe.cancel();
      return;
    }
    if (r?.(se, oe), oe.isCanceled) return;
    const le = f.current;
    !se && (oe.reason === "trigger-hover" || oe.reason === "sibling-open") && le?.contains(le.ownerDocument.activeElement) && S?.current?.focus({
      preventScroll: !0
    }), i === void 0 && (h.current = se), d(se);
  }, e[6] = i, e[7] = r, e[8] = h, e[9] = S, e[10] = d, e[11] = k) : k = e[11];
  const w = k;
  let T;
  e[12] !== w || e[13] !== h ? (T = (se, oe) => {
    if (h.current === se) return !0;
    const le = oe === void 0 ? tNa(new Event("search-menu-submenu")) : Hxp(oe);
    return _.current = !se && !b.current, w(se, le), le.isCanceled ? (_.current = !1, !1) : !0;
  }, e[12] = w, e[13] = h, e[14] = T) : T = e[14];
  const I = T;
  let A;
  e[15] !== w ? (A = (se, oe) => {
    _.current = !1, w(se, oe);
  }, e[15] = w, e[16] = A) : A = e[16];
  const P = A;
  let M, N;
  e[17] !== u ? (M = () => {
    u && (_.current = !1, b.current = !1);
  }, N = [u], e[17] = u, e[18] = M, e[19] = N) : (M = e[18], N = e[19]), WFS(M, N);
  let O;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (O = () => _.current, e[20] = O) : O = e[20];
  const U = O;
  let j;
  e[21] !== I ? (j = {
    close: se => I(!1, se),
    openFromKeyboard: () => I(!0)
  }, e[21] = I, e[22] = j) : j = e[22];
  const $ = j,
    H = zFS;
  let W;
  e[23] !== h ? (W = () => {
    const se = f.current;
    return h.current && se !== null && se.contains(se.ownerDocument.activeElement);
  }, e[23] = h, e[24] = W) : W = e[24];
  const z = W;
  let K;
  e[25] !== c ? (K = se => {
    const oe = c(se.event);
    return b.current = oe, oe;
  }, e[25] = c, e[26] = K) : K = e[26];
  const G = K;
  let Y;
  e[27] !== p ? (Y = () => p.current, e[27] = p, e[28] = Y) : Y = e[28];
  let Q;
  e[29] !== h ? (Q = () => h.current, e[29] = h, e[30] = Q) : Q = e[30];
  let X;
  e[31] !== G || e[32] !== y || e[33] !== u || e[34] !== $ || e[35] !== Y || e[36] !== Q ? (X = {
    closeAfterNestedSelection: G,
    closeSubmenu: $.close,
    contentId: y,
    contentRef: f,
    contentType: "search",
    focusParentInput: dNa,
    isParentRootOpen: Y,
    isSubmenuOpen: Q,
    keyboardOpenRef: g,
    open: u,
    parent: "menu",
    registerParentSubmenuContent: qFS,
    requestParentDismissFromTab: H,
    returnFocusOnClose: U,
    submenuHandle: $
  }, e[31] = G, e[32] = y, e[33] = u, e[34] = $, e[35] = Y, e[36] = Q, e[37] = X) : X = e[37];
  const ee = X;
  let te;
  e[38] !== n || e[39] !== z ? (te = uNa(nwa.Provider, {
    value: z,
    children: n
  }), e[38] = n, e[39] = z, e[40] = te) : te = e[40];
  let ie;
  e[41] !== P || e[42] !== u || e[43] !== s || e[44] !== te ? (ie = uNa(gnp, {
    ...s,
    open: u,
    onOpenChange: P,
    children: te
  }), e[41] = P, e[42] = u, e[43] = s, e[44] = te, e[45] = ie) : ie = e[45];
  let re;
  return e[46] !== ee || e[47] !== ie ? (re = uNa(EGr.Provider, {
    value: ee,
    children: ie
  }), e[46] = ee, e[47] = ie, e[48] = re) : re = e[48], re;
}
function qFS() {
  return dNa;
}
function zFS(t) {
  if (t.shiftKey || t.ctrlKey || t.metaKey || t.altKey) return !1;
  const e = LFS(t.target);
  return e === null ? !1 : (t.preventDefault(), e.focus(), !0);
}
var dNa,
  VFS = L({
    "search-menu-menu-submenu.js"() {
      "use strict";

      E(), Goe(), Ihe(), Zgi(), QWe(), iwa(), $Wt(), uAp(), IGr(), dNa = () => {};
    }
  });
import { jsx as sFe, jsxs as dAp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as gCn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as hNa, useContext as KFS, useEffect as YFS, useState as XFS } from "./react-runtime/react/esm-index-production.js";
import { createPortal as QFS } from "./react-runtime/react-dom/esm-index-production.js";
function ZFS(t, e) {
  if (!(t instanceof HTMLInputElement) && !(t instanceof HTMLTextAreaElement)) return null;
  if (e === "rtl") {
    const n = t.value.length;
    return t.selectionStart === n && t.selectionEnd === n;
  }
  return t.selectionStart === 0 && t.selectionEnd === 0;
}
function hAp() {
  const t = gCn(16),
    {
      closeSubmenu: e,
      contentId: n,
      contentRef: i,
      isSubmenuOpen: r,
      keyboardOpenRef: s,
      open: o,
      registerParentSubmenuContent: a,
      requestParentDismissFromTab: l
    } = dyi("SubMenuContent"),
    c = xD();
  let u;
  t[0] !== e || t[1] !== c || t[2] !== r || t[3] !== l ? (u = g => {
    if (g.key === "Tab") {
      !l(g.nativeEvent) && g.nativeEvent.defaultPrevented && g.preventBaseUIHandler();
      return;
    }
    const _ = c === "rtl" ? "ArrowRight" : "ArrowLeft";
    g.key !== _ && g.key !== "Escape" || !r() || g.key === _ && ZFS(g.target, c) === !1 || (g.preventDefault(), g.stopPropagation(), e(g.key === "Escape" ? g.nativeEvent : void 0));
  }, t[0] = e, t[1] = c, t[2] = r, t[3] = l, t[4] = u) : u = t[4];
  const d = u;
  let h, p;
  t[5] !== i || t[6] !== o || t[7] !== a ? (h = () => {
    const g = i.current;
    if (!(!o || g === null)) return a(g);
  }, p = [i, o, a], t[5] = i, t[6] = o, t[7] = a, t[8] = h, t[9] = p) : (h = t[8], p = t[9]), hNa(h, p);
  let f;
  return t[10] !== n || t[11] !== i || t[12] !== d || t[13] !== s || t[14] !== o ? (f = {
    contentId: n,
    contentRef: i,
    handleKeyDown: d,
    keyboardOpenRef: s,
    open: o
  }, t[10] = n, t[11] = i, t[12] = d, t[13] = s, t[14] = o, t[15] = f) : f = t[15], f;
}
function pAp(t) {
  const e = gCn(2),
    {
      ref: n
    } = t;
  let i;
  return e[0] !== n ? (i = sFe("div", {
    ref: n,
    "data-component": "search-menu-submenu-portal-slot",
    className: "ui-jp7ctv"
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function mAp() {
  const t = gCn(3),
    e = KFS(SGr),
    {
      parent: n
    } = dyi("SubMenuContent");
  let i;
  return t[0] !== n || t[1] !== e ? (i = r => n === "search-menu" && e !== null ? QFS(r, e) : r, t[0] = n, t[1] = e, t[2] = i) : i = t[2], i;
}
function JFS(t) {
  const e = gCn(32);
  let n, i, r, s, o, a, l, c, u;
  e[0] !== t ? ({
    children: n,
    value: u,
    delay: l,
    closeDelay: i,
    disabled: r,
    indicator: s,
    trailing: c,
    ref: a,
    ...o
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9]);
  const d = l === void 0 ? 0 : l,
    h = xD(),
    {
      isSubmenuHoverAccelerated: p,
      registerSubmenu: f
    } = Hne("SubMenuTrigger"),
    {
      contentId: g,
      contentType: _,
      submenuHandle: b
    } = dyi("SubMenuTrigger");
  let y, S;
  e[10] !== r || e[11] !== f || e[12] !== b || e[13] !== u ? (y = () => {
    if (!r) return f(u, b);
  }, S = [r, f, b, u], e[10] = r, e[11] = f, e[12] = b, e[13] = u, e[14] = y, e[15] = S) : (y = e[14], S = e[15]), YFS(y, S);
  const k = p ? 0 : d;
  let w;
  e[16] !== n || e[17] !== g || e[18] !== _ || e[19] !== h || e[20] !== r || e[21] !== s || e[22] !== o || e[23] !== a || e[24] !== c || e[25] !== u ? (w = I => {
    const A = SFS(I);
    return sFe(TFS, {
      ...o,
      ref: a,
      detachedTriggerProps: {
        ...A,
        "aria-controls": g,
        "aria-haspopup": _ === "search" ? "listbox" : "menu"
      },
      disabled: r,
      onSelect: e4S,
      trailingKind: c != null ? "value" : void 0,
      trailing: dAp("span", {
        className: "ui-3nfvp2 ui-6s0dn4 ui-5tgm6f ui-euugli",
        children: [typeof c == "string" || typeof c == "number" ? sFe(Jt, {
          color: "tertiary",
          size: "md",
          title: String(c),
          truncate: !0,
          children: c
        }) : c, s, sFe($t, {
          color: "tertiary",
          name: h === "rtl" ? "chevron-left" : "chevron-right"
        })]
      }),
      value: u,
      children: n
    });
  }, e[16] = n, e[17] = g, e[18] = _, e[19] = h, e[20] = r, e[21] = s, e[22] = o, e[23] = a, e[24] = c, e[25] = u, e[26] = w) : w = e[26];
  let T;
  return e[27] !== i || e[28] !== r || e[29] !== k || e[30] !== w ? (T = sFe(bep, {
    closeDelay: i,
    delay: k,
    disabled: r,
    nativeButton: !1,
    openOnHover: !0,
    render: w
  }), e[27] = i, e[28] = r, e[29] = k, e[30] = w, e[31] = T) : T = e[31], T;
}
function e4S(t) {
  t.preventDefault();
}
function t4S(t) {
  const e = gCn(22);
  let n, i, r;
  e[0] !== t ? ({
    children: n,
    ref: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const {
      contentType: s
    } = dyi("SubMenuContent"),
    {
      contentId: o,
      contentRef: a,
      handleKeyDown: l,
      keyboardOpenRef: c,
      open: u
    } = hAp();
  if (s !== "menu") throw new Error('SearchMenu.SubMenuContent requires SearchMenu.SubMenu contentType="menu"');
  const d = xD();
  let h;
  e[4] !== a || e[5] !== r ? (h = [a, r], e[4] = a, e[5] = r, e[6] = h) : h = e[6];
  const p = H6(h),
    f = mAp();
  let g, _;
  e[7] !== a || e[8] !== c || e[9] !== u ? (g = () => {
    if (!u || !c.current) return;
    c.current = !1;
    const k = requestAnimationFrame(() => {
      a.current?.querySelector('[role="menuitem"],[role="menuitemcheckbox"],[role="menuitemradio"]')?.focus();
    });
    return () => cancelAnimationFrame(k);
  }, _ = [a, c, u], e[7] = a, e[8] = c, e[9] = u, e[10] = g, e[11] = _) : (g = e[10], _ = e[11]), hNa(g, _);
  const b = u7r[d];
  let y;
  e[12] !== n || e[13] !== o || e[14] !== l || e[15] !== p || e[16] !== i || e[17] !== b ? (y = sFe(Yka, {
    ...i,
    ref: p,
    backdrop: !1,
    offset: mvi,
    onKeyDown: l,
    placement: b,
    popupId: o,
    returnFocus: !1,
    children: n
  }), e[12] = n, e[13] = o, e[14] = l, e[15] = p, e[16] = i, e[17] = b, e[18] = y) : y = e[18];
  let S;
  return e[19] !== f || e[20] !== y ? (S = f(y), e[19] = f, e[20] = y, e[21] = S) : S = e[21], S;
}