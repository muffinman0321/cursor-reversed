function hSx(t) {
  const e = cSx(34),
    {
      children: n,
      width: i,
      isResizing: r,
      panelRef: s,
      resizeHandle: o
    } = t,
    a = JS(),
    {
      sidebarVisible: l,
      sidebarOverlayMode: c,
      sidebarAutoHidden: u
    } = WM(a, pSx);
  let d;
  e[0] !== a ? (d = () => a.toggleSidebar("mouse"), e[0] = a, e[1] = d) : d = e[1];
  const h = d,
    [p, f] = uSx(l);
  l && !p && f(!0);
  const g = Pjb();
  if (c) {
    let I;
    e[2] !== l ? (I = Ma(_9.backdrop, l && _9.backdropVisible), e[2] = l, e[3] = I) : I = e[3];
    let A;
    e[4] !== h || e[5] !== I ? (A = kau("button", {
      ...I,
      "aria-label": "Close sidebar",
      "data-sidebar-backdrop": "",
      onClick: h,
      type: "button"
    }), e[4] = h, e[5] = I, e[6] = A) : A = e[6];
    let P;
    e[7] !== l ? (P = Ma(_9.hostSurface, _9.overlay, l && _9.overlayVisible), e[7] = l, e[8] = P) : P = e[8];
    const M = l ? void 0 : !0;
    let N;
    e[9] !== n || e[10] !== P || e[11] !== M ? (N = kau("div", {
      ...P,
      "data-component": "switcher",
      inert: M,
      children: n
    }), e[9] = n, e[10] = P, e[11] = M, e[12] = N) : N = e[12];
    let O;
    return e[13] !== A || e[14] !== N ? (O = AYb(dSx, {
      children: [A, N]
    }), e[13] = A, e[14] = N, e[15] = O) : O = e[15], O;
  }
  if (!l && !u && !p && !g) return null;
  const _ = !l;
  let b;
  e[16] !== _ ? (b = Ma(_9.hostSurface, _9.docked, _ && _9.dockedCollapsed), e[16] = _, e[17] = b) : b = e[17];
  const y = _ ? void 0 : "switcher",
    S = r || void 0;
  let k;
  e[18] !== _ || e[19] !== i ? (k = _ ? void 0 : {
    width: i
  }, e[18] = _, e[19] = i, e[20] = k) : k = e[20];
  let w;
  e[21] !== _ || e[22] !== r || e[23] !== o || e[24] !== i ? (w = !_ && o && kau(mYe, {
    isResizing: r,
    label: "Resize sidebar",
    onDoubleClick: o.onDoubleClick,
    onMouseDown: o.onMouseDown,
    position: "right",
    width: i
  }), e[21] = _, e[22] = r, e[23] = o, e[24] = i, e[25] = w) : w = e[25];
  let T;
  return e[26] !== n || e[27] !== s || e[28] !== b || e[29] !== y || e[30] !== S || e[31] !== k || e[32] !== w ? (T = AYb("div", {
    ...b,
    "data-component": y,
    "data-resizing": S,
    ref: s,
    style: k,
    children: [n, w]
  }), e[26] = n, e[27] = s, e[28] = b, e[29] = y, e[30] = S, e[31] = k, e[32] = w, e[33] = T) : T = e[33], T;
}
function pSx(t) {
  return {
    sidebarVisible: t.sidebarVisible,
    sidebarOverlayMode: t.sidebarOverlayMode,
    sidebarAutoHidden: t.sidebarAutoHidden
  };
}
E(), Ns(), Xn(), Ve(), k1(), Yn(), Dw(), zO();
import { useCallback as wau, useEffect as mSx, useRef as oZe, useState as DJi } from "./react-runtime/react/esm-index-production.js";
function Xto(t, e) {
  return e?.get(t.id) ?? cOi;
}
function Cau(t, e, n) {
  const i = [];
  for (const r of t) {
    const s = e.get(r.id),
      o = Xto(r, n),
      a = s !== void 0 ? Math.min(s, r.headers.length) : Math.min(r.headers.length, o);
    for (let l = 0; l < a; l++) i.push({
      kind: "agent",
      agentId: r.headers[l].id,
      sectionId: r.id
    });
    a < r.headers.length && i.push({
      kind: "showMore",
      sectionId: r.id
    });
  }
  return i;
}
function RYb(t, e) {
  return t.findIndex(n => n.kind === "agent" && n.agentId === e);
}
function PYb(t, e, n) {
  return Cau(t, e, n).filter(i => i.kind === "agent");
}
function fSx(t, e, n, i) {
  for (const r of t) {
    const s = r.headers.findIndex(c => c.id === i);
    if (s < 0) continue;
    const o = Xto(r, n);
    if (s < o) return !1;
    const a = s + 1,
      l = e.get(r.id) ?? o;
    return a <= l ? !1 : (e.set(r.id, a), !0);
  }
  return !1;
}
function gSx(t, e) {
  return t.findIndex(n => n.kind === "showMore" && n.sectionId === e);
}
function MYb(t, e) {
  for (const n of t) {
    const i = n.headers.find(r => r.id === e);
    if (i) return i;
  }
}
function vSx(t, e, n, i) {
  const r = Qe(ll),
    [s, o] = DJi(),
    [a, l] = DJi(),
    [c, u] = DJi(),
    [d, h] = DJi(),
    [p, f] = DJi(!1),
    g = oZe(t);
  g.current = t;
  const _ = oZe(s);
  _.current = s;
  const b = oZe(d);
  b.current = d;
  const y = oZe(n);
  y.current = n;
  const S = oZe(i);
  S.current = i;
  const k = oZe(!1),
    w = oZe(void 0),
    T = oZe(new Map()),
    I = oZe(() => {}),
    A = oZe(e);
  e !== A.current && w.current !== void 0 && !k.current && e === w.current && (_.current = void 0, w.current = void 0, o(void 0)), A.current = e, mSx(() => {
    const O = new Pt(),
      U = O.add(new ei()),
      j = () => {
        U.clear(), _.current = void 0, b.current = void 0, w.current = void 0, o(void 0), l(void 0), u(void 0), h(void 0);
      },
      $ = () => {
        k.current = !1, f(!1), j();
      },
      H = () => {
        const X = _.current;
        if (k.current = !1, f(!1), b.current) {
          j();
          return;
        }
        if (!X || X === A.current) {
          j();
          return;
        }
        w.current = X, l(void 0), u(void 0), h(void 0);
        const ee = MYb(g.current, X);
        if (ee) {
          y.current(ee);
          const te = X;
          U.value = $l(() => {
            w.current === te && !k.current && j();
          }, 1500);
        } else j();
      },
      W = X => {
        if (X.kind === "agent") {
          _.current = X.agentId, b.current = void 0, o(X.agentId), h(void 0);
          const ee = T.current.get(X.sectionId);
          ee !== void 0 ? (l(X.sectionId), u(ee)) : (l(void 0), u(void 0));
        } else _.current = void 0, b.current = X.sectionId, o(void 0), h(X.sectionId), l(void 0), u(void 0);
      },
      z = X => {
        const ee = g.current,
          te = S.current;
        let ie = Cau(ee, T.current, te);
        if (ie.length === 0) return;
        let re;
        if (b.current) re = gSx(ie, b.current);else {
          const le = _.current ?? A.current;
          if (re = le ? RYb(ie, le) : -1, re === -1 && le) for (const ce of ee) {
            const ae = ce.headers.findIndex(me => me.id === le),
              de = Xto(ce, te);
            if (ae < 0 || ae < de) continue;
            const ue = ae + 1,
              pe = T.current.get(ce.id) ?? de;
            ue > pe && T.current.set(ce.id, ue), ie = Cau(ee, T.current, te), re = RYb(ie, le);
            break;
          }
        }
        if (re === 0 && X === -1 || re === ie.length - 1 && X === 1) return;
        const se = re === -1 ? X === 1 ? 0 : ie.length - 1 : re + X,
          oe = ie[se];
        k.current = !0, f(!0), W(oe);
      },
      K = () => {
        const X = b.current;
        if (!X) return;
        const te = g.current.find(le => le.id === X);
        if (!te) return;
        const ie = Xto(te, S.current),
          re = T.current.get(X) ?? ie;
        if (re >= te.headers.length) return;
        const se = Math.min(re + NAt, te.headers.length);
        T.current.set(X, se);
        const oe = te.headers[re];
        _.current = oe.id, b.current = void 0, o(oe.id), h(void 0), l(X), u(se);
      };
    I.current = z;
    const G = X => {
      !k.current || !b.current || X.key === "Enter" && (X.preventDefault(), X.stopPropagation(), K());
    };
    Ut.addEventListener("keydown", G, !0), O.add(On(() => Ut.removeEventListener("keydown", G, !0)));
    const Y = X => {
      k.current && (X.key === "Control" || X.key === "Meta" || X.key === "Alt" || (X.key === "Tab" || X.key === "ArrowUp" || X.key === "ArrowDown") && !X.ctrlKey && !X.metaKey && !X.altKey) && H();
    };
    Ut.addEventListener("keyup", Y, !0), O.add(On(() => Ut.removeEventListener("keyup", Y, !0)));
    const Q = () => {
      k.current && $();
    };
    return Ut.addEventListener("blur", Q), Ut.addEventListener("mousedown", Q, !0), O.add(On(() => {
      Ut.removeEventListener("blur", Q), Ut.removeEventListener("mousedown", Q, !0);
    })), () => O.dispose();
  }, []);
  const P = wau(() => I.current(1), []),
    M = wau(() => I.current(-1), []);
  du("nextAgentRequested", P), du("previousAgentRequested", M);
  const N = wau(O => {
    const U = g.current,
      j = S.current;
    let $ = PYb(U, T.current, j);
    const H = A.current;
    let W;
    if (H === void 0) W = 0;else {
      const Y = $.findIndex(Q => Q.agentId === H);
      if (Y >= 0) W = Y + 1;else {
        fSx(U, T.current, j, H) && ($ = PYb(U, T.current, j));
        const X = $.findIndex(ee => ee.agentId === H);
        W = X >= 0 ? X + 1 : 0;
      }
    }
    const z = W + O.direction;
    if (z < 0 || z > $.length) return;
    if (z === 0) {
      r.emit({
        type: "newAgentRequested"
      });
      return;
    }
    const K = $[z - 1];
    if (!K) return;
    const G = MYb(U, K.agentId);
    G && y.current(G);
  }, [r]);
  return du("cycleAgentDirectRequested", N), {
    highlightedAgentId: s,
    expandedSectionId: a,
    expandedSectionVisibleCount: c,
    highlightedShowMoreSectionId: d,
    isSwitching: p
  };
}
E(), Rt(), k1(), pu();
import { c as _Sx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as DYb } from "./react-runtime/react/esm-index-production.js";
E(), Rt(), vQl(), Ss(), Bh(), Xx(), CL(), pu(), kd(), Yn(), HX();
import { c as QHn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createPortal as bSx } from "./react-runtime/react-dom/esm-index-production.js";
E(), vQl();
import { c as ySx } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Qto(t) {
  const e = ySx(13),
    {
      allValues: n,
      selectedValues: i,
      onChange: r
    } = t;
  let s;
  e[0] !== n || e[1] !== i ? (s = fQl({
    allValues: n,
    selectedValues: i
  }), e[0] = n, e[1] = i, e[2] = s) : s = e[2];
  const o = s;
  let a;
  e[3] !== n || e[4] !== r || e[5] !== i ? (a = h => {
    r(R1v({
      allValues: n,
      selectedValues: i,
      value: h
    }));
  }, e[3] = n, e[4] = r, e[5] = i, e[6] = a) : a = e[6];
  const l = a;
  let c;
  e[7] !== o ? (c = h => A1v(o, h), e[7] = o, e[8] = c) : c = e[8];
  const u = c;
  let d;
  return e[9] !== u || e[10] !== o || e[11] !== l ? (d = {
    ...o,
    toggleValue: l,
    isValueSelected: u
  }, e[9] = u, e[10] = o, e[11] = l, e[12] = d) : d = e[12], d;
}
CEe(), zO(), Kie(), y4n(), gGg();
import { jsx as kC, jsxs as aZe, Fragment as SSx } from "./react-runtime/react/esm-jsx-runtime-production.js";
var kSx = {
    triggerIcon: {
      "--icon-size": "glass-30bir5",
      $$css: !0
    }
  },
  NYb = [{
    value: "repository",
    label: "Repository",
    icon: "folder-library"
  }, {
    value: "workspace",
    label: "Workspace",
    icon: "folder"
  }, {
    value: "time",
    label: "Updated",
    icon: "clock"
  }, {
    value: "status",
    label: "Status",
    icon: "circle-dashed"
  }, {
    value: "environment",
    label: "Environment",
    icon: "server"
  }, {
    value: "source",
    label: "Source",
    icon: "arrow-bracket-to-right"
  }],
  LYb = [{
    value: "updated",
    label: "Updated",
    icon: "clock"
  }, {
    value: "status",
    label: "Status",
    icon: "circle-dashed"
  }],
  wSx = [{
    value: "updated",
    label: "Updated",
    icon: "clock"
  }, {
    value: "manual",
    label: "Manual",
    icon: "chevrons-up-down"
  }],
  Tau = [{
    value: "needs_attention",
    label: "Needs Attention",
    icon: "exclamation-circle"
  }, {
    value: "error",
    label: "Error",
    icon: "x-circle"
  }, {
    value: "unread_only",
    label: "Unread",
    icon: "bell"
  }, {
    value: "running",
    label: "Working",
    icon: "loading"
  }, {
    value: "draft",
    label: "Draft",
    icon: "circle-dashed"
  }, {
    value: "done",
    label: "Done",
    icon: "check-circle"
  }],
  Eau = [{
    value: "git:draft",
    label: "PR Draft",
    icon: "git-pull-request-draft"
  }, {
    value: "git:open",
    label: "PR Open",
    icon: "git-pull-request"
  }, {
    value: "git:merged",
    label: "PR Merged",
    icon: "git-merge"
  }, {
    value: "git:closed",
    label: "PR Closed",
    icon: "git-pull-request-closed"
  }, {
    value: "git:none",
    label: "No PR",
    icon: "slash-circle"
  }],
  CSx = DAt.map(t => {
    const e = lZt[t],
      n = e.brandIcon !== void 0;
    return {
      value: t,
      label: e.label,
      icon: n ? void 0 : e.icon,
      leading: n ? kC(fGg, {
        source: t
      }) : void 0
    };
  });
function TSx({
  sourceFilterAvailability: t
}) {
  return CSx.filter(e => xFs(e.value, t));
}
var uLt = {
    workspace: {
      value: "workspace",
      label: "Workspace",
      icon: "folder"
    },
    branch: {
      value: "branch",
      label: "Branch",
      icon: "git-branch"
    },
    timestamp: {
      value: "timestamp",
      label: "Updated",
      icon: "clock"
    },
    source: {
      value: "source",
      label: "Source",
      icon: "arrow-bracket-to-right"
    }
  },
  OYb = {
    value: "prState",
    label: "PR",
    icon: "git-pull-request"
  };
function ESx(t) {
  const e = QHn(8);
  let n, i, r;
  e[0] !== t ? ({
    tone: r,
    isHighlighted: i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  let s;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (s = kC(to, {
    title: "Customize Sidebar"
  }), e[4] = s) : s = e[4];
  const o = i ? "accent" : r;
  let a;
  return e[5] !== n || e[6] !== o ? (a = kC(Cs, {
    content: s,
    placement: "top",
    sameAxisOnly: !0,
    children: kC(co, {
      "aria-label": "Customize Sidebar",
      tone: o,
      icon: "list-filter",
      iconStyle: kSx.triggerIcon,
      iconSize: "base",
      size: "md",
      ...n
    })
  }), e[5] = n, e[6] = o, e[7] = a) : a = e[7], a;
}
function ISx() {
  const t = QHn(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = kC("span", {
    className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-ncpac4 glass-1d74i34 glass-2lah0s glass-1s928wv glass-1rsvsr0 glass-iuxtrd glass-2coff9 glass-j3nype glass-1bv6n7p",
    "data-sidebar-filter-deviation-dot": ""
  }), t[0] = e) : e = t[0], e;
}
function pan(t) {
  return t.leading ? t.leading : t.icon ? kC($t, {
    name: t.icon
  }) : null;
}
function NJi(t) {
  const e = QHn(9),
    {
      options: n,
      isSelected: i,
      onToggle: r
    } = t;
  let s;
  if (e[0] !== i || e[1] !== r || e[2] !== n) {
    let a;
    e[4] !== i || e[5] !== r ? (a = l => kC(mn.CheckboxItem, {
      checked: i(l.value),
      indicator: "check",
      leading: pan(l),
      onChange: () => r(l.value),
      children: l.label
    }, l.value), e[4] = i, e[5] = r, e[6] = a) : a = e[6], s = n.map(a), e[0] = i, e[1] = r, e[2] = n, e[3] = s;
  } else s = e[3];
  let o;
  return e[7] !== s ? (o = kC(mn.Section, {
    children: s
  }), e[7] = s, e[8] = o) : o = e[8], o;
}
function man(t) {
  const e = QHn(12),
    {
      label: n,
      contentLabel: i,
      trailing: r,
      deviates: s,
      children: o
    } = t,
    a = i === void 0 ? n : i,
    l = s === void 0 ? !1 : s;
  let c;
  e[0] !== l || e[1] !== r ? (c = r ?? (l ? kC(ISx, {}) : void 0), e[0] = l, e[1] = r, e[2] = c) : c = e[2];
  let u;
  e[3] !== n || e[4] !== c ? (u = kC(mn.SubMenuTrigger, {
    label: n,
    trailing: c,
    children: n
  }), e[3] = n, e[4] = c, e[5] = u) : u = e[5];
  let d;
  e[6] !== o || e[7] !== a ? (d = kC(mn.SubMenuContent, {
    "aria-label": a,
    maxWidth: kI,
    minWidth: GM,
    children: o
  }), e[6] = o, e[7] = a, e[8] = d) : d = e[8];
  let h;
  return e[9] !== u || e[10] !== d ? (h = aZe(mn.SubMenu, {
    children: [u, d]
  }), e[9] = u, e[10] = d, e[11] = h) : h = e[11], h;
}
function Zto(t) {
  const e = QHn(10),
    {
      ariaLabel: n,
      closeOnSelect: i,
      onValueChange: r,
      options: s,
      value: o
    } = t;
  let a;
  if (e[0] !== i || e[1] !== s) {
    let c;
    e[3] !== i ? (c = u => kC(mn.RadioItem, {
      closeOnSelect: i,
      leading: pan(u),
      value: u.value,
      children: u.label
    }, u.value), e[3] = i, e[4] = c) : c = e[4], a = s.map(c), e[0] = i, e[1] = s, e[2] = a;
  } else a = e[2];
  let l;
  return e[5] !== n || e[6] !== r || e[7] !== a || e[8] !== o ? (l = kC(mn.RadioGroup, {
    "aria-label": n,
    onValueChange: r,
    value: o,
    children: a
  }), e[5] = n, e[6] = r, e[7] = a, e[8] = o, e[9] = l) : l = e[9], l;
}
function xSx(t) {
  const e = QHn(231),
    {
      workspace: n,
      sections: i,
      settings: r,
      onSettingsChange: s,
      onGroupOrderModeChange: o,
      onMarkAllAgentsRead: a,
      open: l,
      onOpenChange: c,
      triggerColor: u,
      triggerPortalTarget: d
    } = t,
    h = Qe(tg),
    p = ji(n, Zr),
    f = _l("glass_sidebar_source_metadata"),
    g = _l("glass_sidebar_archive_toggle"),
    _ = _l(g7l),
    b = Jeo(zu(cre().agents));
  let y;
  e[0] !== r.groupBy ? (y = Btn(r.groupBy), e[0] = r.groupBy, e[1] = y) : y = e[1];
  const S = y;
  let k;
  e[2] !== S ? (k = NYb.find(io => io.value === S)?.label ?? "", e[2] = S, e[3] = k) : k = e[3];
  const w = k,
    T = r.sortAgentsBy,
    I = r.sortGroupsBy;
  let A;
  e[4] !== S ? (A = M$g(S), e[4] = S, e[5] = A) : A = e[5];
  const P = A;
  let M;
  e[6] !== s ? (M = io => {
    s(Yo => wPC(Yo, io));
  }, e[6] = s, e[7] = M) : M = e[7];
  const N = M;
  let O;
  e[8] !== s ? (O = io => {
    s(Yo => CPC(Yo, io));
  }, e[8] = s, e[9] = O) : O = e[9];
  const U = O;
  let j;
  e[10] !== o || e[11] !== c ? (j = io => {
    o(io), c(!1);
  }, e[10] = o, e[11] = c, e[12] = j) : j = e[12];
  const $ = j;
  let H;
  e[13] !== i || e[14] !== h ? (H = sl_(i, h), e[13] = i, e[14] = h, e[15] = H) : H = e[15];
  const W = H;
  let z;
  if (e[16] !== W) {
    z = [];
    for (const io of W) {
      if (!J8i(io)) continue;
      const Yo = rl_(io);
      Yo && z.push({
        value: io,
        host: Yo
      });
    }
    e[16] = W, e[17] = z;
  } else z = e[17];
  const K = z;
  let G, Y;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (G = {
    value: "cloud",
    label: "Cloud",
    icon: "cloud"
  }, Y = {
    value: "local",
    label: "Local",
    icon: "laptop"
  }, e[18] = G, e[19] = Y) : (G = e[18], Y = e[19]);
  let Q;
  if (e[20] !== K) {
    Q = [G, Y];
    for (const io of K) Q.push({
      value: io.value,
      label: io.host,
      icon: "server"
    });
    e[20] = K, e[21] = Q;
  } else Q = e[21];
  const X = Q;
  let ee;
  e[22] !== X ? (ee = X.map(MSx), e[22] = X, e[23] = ee) : ee = e[23];
  const te = ee;
  let ie;
  e[24] !== b ? (ie = TSx({
    sourceFilterAvailability: b
  }), e[24] = b, e[25] = ie) : ie = e[25];
  const re = ie;
  let se;
  e[26] !== re ? (se = re.filter(PSx), e[26] = re, e[27] = se) : se = e[27];
  const oe = se;
  let le;
  e[28] !== oe ? (le = oe.map(RSx), e[28] = oe, e[29] = le) : le = e[29];
  const ce = le;
  let ae;
  e[30] !== re ? (ae = re.filter(ASx), e[30] = re, e[31] = ae) : ae = e[31];
  const de = ae;
  let ue;
  e[32] !== X || e[33] !== re ? (ue = [...Tau, ...X, ...Eau, ...re], e[32] = X, e[33] = re, e[34] = ue) : ue = e[34];
  const pe = ue,
    me = S !== "workspace",
    fe = S !== "environment",
    be = f && S !== "source";
  let ge;
  e[35] !== S ? (ge = al_(S, !0, {
    isPinnedSection: !0
  }), e[35] = S, e[36] = ge) : ge = e[36];
  const _e = ge,
    Ee = r.subtitle.environment === "on",
    ye = fe && _e,
    Te = fe;
  let Ce;
  e[37] !== W || e[38] !== r.filter.show ? (Ce = new Set(ol_(r.filter.show, W)), e[37] = W, e[38] = r.filter.show, e[39] = Ce) : Ce = e[39];
  const De = Ce;
  let Re;
  e[40] !== r.filter.show || e[41] !== b ? (Re = new Set(AFs(r.filter.show, b)), e[40] = r.filter.show, e[41] = b, e[42] = Re) : Re = e[42];
  const Me = Re;
  let Fe;
  e[43] !== De ? (Fe = Array.from(De), e[43] = De, e[44] = Fe) : Fe = e[44];
  const we = Fe;
  let $e;
  e[45] !== Me ? ($e = Array.from(Me), e[45] = Me, e[46] = $e) : $e = e[46];
  const Le = $e;
  let qe;
  e[47] !== s || e[48] !== pe || e[49] !== ce ? (qe = io => {
    s(Yo => k4n(Yo, {
      orderingOptions: pe,
      transform: nc => gQl({
        allValues: ce,
        currentValues: Array.from(nc),
        nextValues: io
      })
    }));
  }, e[47] = s, e[48] = pe, e[49] = ce, e[50] = qe) : qe = e[50];
  const Ue = qe;
  let Pe;
  e[51] !== Ue || e[52] !== Le || e[53] !== ce ? (Pe = {
    allValues: ce,
    selectedValues: Le,
    onChange: Ue
  }, e[51] = Ue, e[52] = Le, e[53] = ce, e[54] = Pe) : Pe = e[54];
  const {
    isValueSelected: Oe,
    toggleValue: Je
  } = Qto(Pe);
  let it;
  e[55] !== r.filter.show ? (it = io => r.filter.show.includes(io), e[55] = r.filter.show, e[56] = it) : it = e[56];
  const rt = it;
  let Ke;
  e[57] !== g || e[58] !== r.filter.show ? (Ke = lOi(r.filter.show, g), e[57] = g, e[58] = r.filter.show, e[59] = Ke) : Ke = e[59];
  const nt = Ke;
  let ze;
  e[60] !== g || e[61] !== s ? (ze = () => {
    s(io => gl_(io, g));
  }, e[60] = g, e[61] = s, e[62] = ze) : ze = e[62];
  const ct = ze;
  let ht;
  e[63] !== s || e[64] !== pe ? (ht = () => {
    s(io => fl_(io, pe));
  }, e[63] = s, e[64] = pe, e[65] = ht) : ht = e[65];
  const xe = ht;
  let lt;
  e[66] !== s || e[67] !== pe ? (lt = (io, Yo) => {
    s(nc => k4n(nc, {
      orderingOptions: pe,
      transform: wo => gQl({
        allValues: io,
        currentValues: Array.from(wo),
        nextValues: Yo
      })
    }));
  }, e[66] = s, e[67] = pe, e[68] = lt) : lt = e[68];
  const He = lt;
  let Ne;
  e[69] !== He ? (Ne = io => He(aZt, io), e[69] = He, e[70] = Ne) : Ne = e[70];
  const tt = Ne;
  let ot;
  e[71] !== He ? (ot = io => He(cZt, io), e[71] = He, e[72] = ot) : ot = e[72];
  const gt = ot;
  let pt;
  e[73] !== tt || e[74] !== we ? (pt = {
    allValues: aZt,
    selectedValues: we,
    onChange: tt
  }, e[73] = tt, e[74] = we, e[75] = pt) : pt = e[75];
  const {
    isValueSelected: mt,
    toggleValue: bt
  } = Qto(pt);
  let It;
  e[76] !== gt || e[77] !== we ? (It = {
    allValues: cZt,
    selectedValues: we,
    onChange: gt
  }, e[76] = gt, e[77] = we, e[78] = It) : It = e[78];
  const {
    isValueSelected: Et,
    toggleValue: Tt
  } = Qto(It);
  let Gt;
  e[79] !== te || e[80] !== s || e[81] !== pe ? (Gt = io => {
    s(Yo => k4n(Yo, {
      orderingOptions: pe,
      transform: nc => {
        const wo = gQl({
            allValues: te,
            currentValues: Array.from(nc),
            nextValues: io
          }),
          bl = io.length === te.length && te.every(Fi => io.includes(Fi)),
          hl = io.some(J8i);
        return sPC(wo, wo.has("local") && !hl && !bl), wo;
      }
    }));
  }, e[79] = te, e[80] = s, e[81] = pe, e[82] = Gt) : Gt = e[82];
  const jt = Gt;
  let Ft;
  e[83] !== te || e[84] !== jt || e[85] !== we ? (Ft = {
    allValues: te,
    selectedValues: we,
    onChange: jt
  }, e[83] = te, e[84] = jt, e[85] = we, e[86] = Ft) : Ft = e[86];
  const {
    isValueSelected: Wt,
    toggleValue: nn
  } = Qto(Ft);
  let tn;
  e[87] !== mt ? (tn = Tau.some(io => !mt(io.value)), e[87] = mt, e[88] = tn) : tn = e[88];
  const gn = tn;
  let Tn;
  e[89] !== Et ? (Tn = Eau.some(io => !Et(io.value)), e[89] = Et, e[90] = Tn) : Tn = e[90];
  const In = Tn,
    en = X.some(io => !Wt(io.value));
  let wn;
  e[91] !== de || e[92] !== Oe || e[93] !== rt || e[94] !== oe ? (wn = oe.some(io => !Oe(io.value)) || de.some(io => rt(io.value)), e[91] = de, e[92] = Oe, e[93] = rt, e[94] = oe, e[95] = wn) : wn = e[95];
  const fn = wn;
  let xn;
  e[96] !== a ? (xn = () => {
    a();
  }, e[96] = a, e[97] = xn) : xn = e[97];
  const di = xn;
  let Vn;
  e[98] !== s ? (Vn = io => {
    s(Yo => _l_(Yo, {
      [io]: !Yo.subtitle[io]
    }));
  }, e[98] = s, e[99] = Vn) : Vn = e[99];
  const Ti = Vn;
  let hi;
  e[100] !== s ? (hi = io => {
    s(Yo => _l_(Yo, {
      environment: io
    }));
  }, e[100] = s, e[101] = hi) : hi = e[101];
  const Ai = hi;
  let Ci;
  e[102] !== p || e[103] !== s || e[104] !== pe ? (Ci = io => {
    s(Yo => {
      const nc = Yo.filter.show.includes(io);
      io === "source:third_party" && p.trackEvent("claude_code.source_filter_toggled", {
        enabled: !nc
      });
      const wo = k4n(Yo, {
        orderingOptions: pe,
        transform: bl => {
          const hl = new Set(bl);
          return nc ? hl.delete(io) : hl.add(io), hl;
        }
      });
      return !nc && io === "source:automations" ? vPC(wo, [VAt]) : wo;
    });
  }, e[102] = p, e[103] = s, e[104] = pe, e[105] = Ci) : Ci = e[105];
  const un = Ci,
    Ln = !nt;
  let Jn;
  e[106] !== Ln || e[107] !== u ? (Jn = kC(mn.Trigger, {
    children: kC(ESx, {
      tone: u,
      isHighlighted: Ln
    })
  }), e[106] = Ln, e[107] = u, e[108] = Jn) : Jn = e[108];
  const Pi = Jn;
  let Mi;
  e[109] !== Pi || e[110] !== d ? (Mi = d ? bSx(Pi, d) : null, e[109] = Pi, e[110] = d, e[111] = Mi) : Mi = e[111];
  let $n;
  e[112] !== S || e[113] !== N ? ($n = kC(Zto, {
    ariaLabel: "Grouping",
    onValueChange: N,
    options: NYb,
    value: S
  }), e[112] = S, e[113] = N, e[114] = $n) : $n = e[114];
  let Nn;
  e[115] !== w || e[116] !== $n ? (Nn = kC(man, {
    label: "Grouping",
    trailing: w,
    children: $n
  }), e[115] = w, e[116] = $n, e[117] = Nn) : Nn = e[117];
  let Gn;
  e[118] !== T || e[119] !== I || e[120] !== P || e[121] !== U || e[122] !== $ ? (Gn = kC(man, {
    label: "Ordering",
    children: P ? aZe(SSx, {
      children: [kC(mn.Section, {
        title: "Chats",
        children: kC(Zto, {
          ariaLabel: "Chat ordering",
          onValueChange: U,
          options: LYb,
          value: T
        })
      }), kC(mn.Section, {
        title: "Groups",
        children: kC(Zto, {
          ariaLabel: "Group ordering",
          closeOnSelect: !0,
          onValueChange: $,
          options: wSx,
          value: I
        })
      })]
    }) : kC(Zto, {
      ariaLabel: "Ordering",
      onValueChange: U,
      options: LYb,
      value: T
    })
  }), e[118] = T, e[119] = I, e[120] = P, e[121] = U, e[122] = $, e[123] = Gn) : Gn = e[123];
  const Ei = r.subtitle.timestamp;
  let Pn;
  e[124] === Symbol.for("react.memo_cache_sentinel") ? (Pn = pan(uLt.timestamp), e[124] = Pn) : Pn = e[124];
  let An;
  e[125] !== Ti ? (An = () => Ti("timestamp"), e[125] = Ti, e[126] = An) : An = e[126];
  let zn;
  e[127] !== r.subtitle.timestamp || e[128] !== An ? (zn = kC(mn.CheckboxItem, {
    checked: Ei,
    indicator: "check",
    leading: Pn,
    onChange: An,
    children: uLt.timestamp.label
  }), e[127] = r.subtitle.timestamp, e[128] = An, e[129] = zn) : zn = e[129];
  let kn;
  e[130] !== _ || e[131] !== ye || e[132] !== Ti || e[133] !== r.subtitle.environmentIcon ? (kn = ye ? kC(mn.CheckboxItem, {
    checked: r.subtitle.environmentIcon,
    indicator: "check",
    leading: kC($t, {
      name: _ ? "laptop" : "cloud"
    }),
    onChange: () => Ti("environmentIcon"),
    children: "Environment"
  }) : null, e[130] = _, e[131] = ye, e[132] = Ti, e[133] = r.subtitle.environmentIcon, e[134] = kn) : kn = e[134];
  const Di = r.subtitle.prState;
  let on;
  e[135] === Symbol.for("react.memo_cache_sentinel") ? (on = pan(OYb), e[135] = on) : on = e[135];
  let Xt;
  e[136] !== Ti ? (Xt = () => Ti("prState"), e[136] = Ti, e[137] = Xt) : Xt = e[137];
  let vn;
  e[138] !== r.subtitle.prState || e[139] !== Xt ? (vn = kC(mn.CheckboxItem, {
    checked: Di,
    indicator: "check",
    leading: on,
    onChange: Xt,
    children: OYb.label
  }), e[138] = r.subtitle.prState, e[139] = Xt, e[140] = vn) : vn = e[140];
  let Hn;
  e[141] !== zn || e[142] !== kn || e[143] !== vn ? (Hn = aZe(mn.Section, {
    children: [zn, kn, vn]
  }), e[141] = zn, e[142] = kn, e[143] = vn, e[144] = Hn) : Hn = e[144];
  let Rn;
  e[145] !== Ti || e[146] !== r.subtitle.workspace || e[147] !== me ? (Rn = me ? kC(mn.CheckboxItem, {
    checked: r.subtitle.workspace,
    indicator: "check",
    leading: pan(uLt.workspace),
    onChange: () => Ti("workspace"),
    children: uLt.workspace.label
  }) : null, e[145] = Ti, e[146] = r.subtitle.workspace, e[147] = me, e[148] = Rn) : Rn = e[148];
  const Bn = r.subtitle.branch;
  let Hi;
  e[149] === Symbol.for("react.memo_cache_sentinel") ? (Hi = pan(uLt.branch), e[149] = Hi) : Hi = e[149];
  let vi;
  e[150] !== Ti ? (vi = () => Ti("branch"), e[150] = Ti, e[151] = vi) : vi = e[151];
  let nr;
  e[152] !== r.subtitle.branch || e[153] !== vi ? (nr = kC(mn.CheckboxItem, {
    checked: Bn,
    indicator: "check",
    leading: Hi,
    onChange: vi,
    children: uLt.branch.label
  }), e[152] = r.subtitle.branch, e[153] = vi, e[154] = nr) : nr = e[154];
  let $i;
  e[155] !== Ai || e[156] !== Te || e[157] !== Ee ? ($i = Te ? kC(mn.CheckboxItem, {
    checked: Ee,
    indicator: "check",
    leading: kC($t, {
      name: "server"
    }),
    onChange: io => {
      Ai(io ? "on" : "auto");
    },
    children: "Machine"
  }) : null, e[155] = Ai, e[156] = Te, e[157] = Ee, e[158] = $i) : $i = e[158];
  let mi;
  e[159] !== Ti || e[160] !== r.subtitle.source || e[161] !== be ? (mi = be ? kC(mn.CheckboxItem, {
    checked: r.subtitle.source,
    indicator: "check",
    leading: pan(uLt.source),
    onChange: () => Ti("source"),
    children: uLt.source.label
  }) : null, e[159] = Ti, e[160] = r.subtitle.source, e[161] = be, e[162] = mi) : mi = e[162];
  let _r;
  e[163] !== Rn || e[164] !== nr || e[165] !== $i || e[166] !== mi ? (_r = aZe(mn.Section, {
    children: [Rn, nr, $i, mi]
  }), e[163] = Rn, e[164] = nr, e[165] = $i, e[166] = mi, e[167] = _r) : _r = e[167];
  let rs;
  e[168] !== Hn || e[169] !== _r ? (rs = aZe(man, {
    label: "Show",
    children: [Hn, _r]
  }), e[168] = Hn, e[169] = _r, e[170] = rs) : rs = e[170];
  let As;
  e[171] !== Nn || e[172] !== Gn || e[173] !== rs ? (As = aZe(mn.Section, {
    children: [Nn, Gn, rs]
  }), e[171] = Nn, e[172] = Gn, e[173] = rs, e[174] = As) : As = e[174];
  let Wr;
  e[175] !== ct || e[176] !== nt ? (Wr = nt ? null : kC(Fn, {
    tone: "secondary",
    frame: "content",
    size: "sm",
    variant: "text",
    onClick: ct,
    children: "Reset"
  }), e[175] = ct, e[176] = nt, e[177] = Wr) : Wr = e[177];
  let Ji;
  e[178] !== mt || e[179] !== bt ? (Ji = kC(NJi, {
    isSelected: mt,
    onToggle: bt,
    options: Tau
  }), e[178] = mt, e[179] = bt, e[180] = Ji) : Ji = e[180];
  let gs;
  e[181] !== gn || e[182] !== Ji ? (gs = kC(man, {
    contentLabel: "Show status filters",
    deviates: gn,
    label: "Status",
    children: Ji
  }), e[181] = gn, e[182] = Ji, e[183] = gs) : gs = e[183];
  let zs;
  e[184] !== Et || e[185] !== Tt ? (zs = kC(NJi, {
    isSelected: Et,
    onToggle: Tt,
    options: Eau
  }), e[184] = Et, e[185] = Tt, e[186] = zs) : zs = e[186];
  let Jr;
  e[187] !== In || e[188] !== zs ? (Jr = kC(man, {
    contentLabel: "Show PR filters",
    deviates: In,
    label: "PR",
    children: zs
  }), e[187] = In, e[188] = zs, e[189] = Jr) : Jr = e[189];
  let mo;
  e[190] !== X || e[191] !== Wt || e[192] !== nn ? (mo = kC(NJi, {
    isSelected: Wt,
    onToggle: nn,
    options: X
  }), e[190] = X, e[191] = Wt, e[192] = nn, e[193] = mo) : mo = e[193];
  let ml;
  e[194] !== en || e[195] !== mo ? (ml = kC(man, {
    contentLabel: "Show environment filters",
    deviates: en,
    label: "Environment",
    children: mo
  }), e[194] = en, e[195] = mo, e[196] = ml) : ml = e[196];
  let Pa;
  e[197] !== Oe || e[198] !== Je || e[199] !== oe ? (Pa = kC(NJi, {
    isSelected: Oe,
    onToggle: Je,
    options: oe
  }), e[197] = Oe, e[198] = Je, e[199] = oe, e[200] = Pa) : Pa = e[200];
  let Or;
  e[201] !== un || e[202] !== de || e[203] !== rt ? (Or = de.length > 0 ? kC(NJi, {
    isSelected: rt,
    onToggle: un,
    options: de
  }) : null, e[201] = un, e[202] = de, e[203] = rt, e[204] = Or) : Or = e[204];
  let go;
  e[205] !== fn || e[206] !== Pa || e[207] !== Or ? (go = aZe(man, {
    contentLabel: "Show source filters",
    deviates: fn,
    label: "Source",
    children: [Pa, Or]
  }), e[205] = fn, e[206] = Pa, e[207] = Or, e[208] = go) : go = e[208];
  let $s;
  e[209] !== g || e[210] !== xe || e[211] !== r.filter.show ? ($s = g ? null : kC(mn.CheckboxItem, {
    checked: S4n(r.filter.show) === "archived",
    indicator: "check",
    onChange: xe,
    children: "Archived"
  }), e[209] = g, e[210] = xe, e[211] = r.filter.show, e[212] = $s) : $s = e[212];
  let ha;
  e[213] !== Wr || e[214] !== gs || e[215] !== Jr || e[216] !== ml || e[217] !== go || e[218] !== $s ? (ha = aZe(mn.Section, {
    title: "Filters",
    trailing: Wr,
    children: [gs, Jr, ml, go, $s]
  }), e[213] = Wr, e[214] = gs, e[215] = Jr, e[216] = ml, e[217] = go, e[218] = $s, e[219] = ha) : ha = e[219];
  let Jo;
  e[220] !== di ? (Jo = kC(mn.Section, {
    children: kC(mn.Item, {
      onSelect: di,
      children: "Mark All as Read"
    })
  }), e[220] = di, e[221] = Jo) : Jo = e[221];
  let Ol;
  e[222] !== As || e[223] !== ha || e[224] !== Jo ? (Ol = aZe(mn.Content, {
    "aria-label": "Sidebar filters",
    maxWidth: kI,
    minWidth: GM,
    placement: "right-start",
    children: [As, ha, Jo]
  }), e[222] = As, e[223] = ha, e[224] = Jo, e[225] = Ol) : Ol = e[225];
  let Zs;
  return e[226] !== c || e[227] !== l || e[228] !== Mi || e[229] !== Ol ? (Zs = aZe(mn, {
    onOpenChange: c,
    open: l,
    children: [Mi, Ol]
  }), e[226] = c, e[227] = l, e[228] = Mi, e[229] = Ol, e[230] = Zs) : Zs = e[230], Zs;
}
function ASx(t) {
  return !uKe.includes(t.value);
}
function RSx(t) {
  return t.value;
}
function PSx(t) {
  return uKe.includes(t.value);
}
function MSx(t) {
  return t.value;
}
E(), EL(), JG(), Rt(), vv(), jm(), xS(), O_(), Ss(), Bh(), t1e(), pu(), $tn(), d2t(), kd(), $X(), Yn(), Uc_();
import { c as Iau } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as xau } from "./react-runtime/react/esm-index-production.js";
F7n(), Gme(), E(), zo(), Sd(), O_();
function DSx(t, e) {
  const n = new Set(),
    i = new Set();
  for (const r of t) {
    if (lS(r)) {
      n.add(r.workspaceIdentifier.id);
      for (const s of r.repoUrls ?? []) i.add(tf(s));
      if (Eh(r.workspaceIdentifier)) {
        const s = e.getMetadata(r.workspaceIdentifier);
        for (const o of s?.paths ?? []) {
          const a = e.findCanonicalIdByFolderUri(o.uri);
          a && n.add(a);
        }
      }
      continue;
    }
    for (const s of r.repoUrls) i.add(tf(s));
  }
  return {
    addedWorkspaceIds: n,
    addedRepoKeys: i
  };
}
UE(), VKe(), BBe(), mm(), Ytn(), b7e(), Iye(), bT(), Nbc(), Bbc(), fK();
import { jsx as ZHn } from "./react-runtime/react/esm-jsx-runtime-production.js";
var NSx = "SidebarLoadProjectPicker: Failed to open folder picker",
  LSx = "SidebarLoadProjectPicker: Failed to open workspace picker",
  OSx = "Failed to clone repository from sidebar project picker";
function Aau(t) {
  return {
    errorName: t instanceof Error ? t.name : "unknown"
  };
}