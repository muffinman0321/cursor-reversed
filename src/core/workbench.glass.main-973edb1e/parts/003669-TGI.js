function TGI(t) {
  const e = rjb(9),
    {
      host: n,
      visible: i
    } = t;
  let r;
  e[0] !== n ? (r = u => {
    const {
      element: d
    } = n;
    return d === null ? (n.adopt(bGI(u.ownerDocument)), EGI) : (d.parentNode !== u && u.append(d), d.removeAttribute(Eut), () => {
      d.parentNode === u && d.setAttribute(Eut, "");
    });
  }, e[0] = n, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    0: {
      className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j"
    },
    1: {
      className: "glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-1s85apg"
    }
  }, e[2] = o) : o = e[2];
  const a = o[!i << 0];
  let l;
  e[3] !== i ? (l = i ? {} : {
    [Eut]: ""
  }, e[3] = i, e[4] = l) : l = e[4];
  let c;
  return e[5] !== s || e[6] !== a || e[7] !== l ? (c = ajb("div", {
    ...a,
    ...l,
    "data-component": "main-bot-pane",
    ref: s
  }), e[5] = s, e[6] = a, e[7] = l, e[8] = c) : c = e[8], c;
}
function EGI() {}
function IGI(t) {
  const e = rjb(3),
    {
      visible: n
    } = t,
    i = sjb(trn)?.kept === !0,
    r = sjb(ojb);
  if (r === void 0 || !n && !i) return null;
  let s;
  return e[0] !== r || e[1] !== n ? (s = ajb(TGI, {
    host: r,
    visible: n
  }), e[0] = r, e[1] = n, e[2] = s) : s = e[2], s;
}
E(), zat();
function rru(t, {
  getAgentHeader: e,
  rememberedConversation: n
}) {
  return iRn(e(t)) || n?.harness === "project" && n.agentId === t;
}
function ljb(t, e) {
  return !rru(t, e);
}
function xGI({
  agentId: t,
  options: e,
  isMainBotConversation: n
}) {
  if (t === void 0 || !n(t)) return {
    kind: "agent",
    agentId: t,
    options: e
  };
  const i = e?.selectedSubComposerId;
  return i === void 0 || i === t ? {
    kind: "main-bot-pane"
  } : {
    kind: "agent",
    agentId: i,
    options: {
      ...e,
      selectedSubComposerId: void 0
    }
  };
}
E();
import { c as AGI } from "./react-runtime/react/esm-compiler-runtime-production.js";
E();
import { c as RGI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as PGI } from "./react-runtime/react/esm-jsx-runtime-production.js";
var MGI = 48,
  DGI = {
    WebkitAppRegion: "drag"
  };
function sru() {
  const t = RGI(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = PGI("div", {
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-ozd9t4 glass-kh2ocl",
    "aria-hidden": "true",
    "data-component": "tileset-window-drag-gutter",
    style: DGI
  }), t[0] = e) : e = t[0], e;
}
E(), Rt(), Lt(), Xx(), Bm(), HM(), Uk(), F0(), vKe(), EDt();
import { c as ieo } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as NGI } from "./react-runtime/react/esm-index-production.js";
E(), Rt(), Xx();
import { c as oru } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as wIe, Fragment as LGI, jsxs as OGI } from "./react-runtime/react/esm-jsx-runtime-production.js";
function aru(t) {
  const e = oru(14),
    {
      items: n,
      sections: i,
      internalSection: r,
      shouldReserveIconSlot: s,
      submenuHoverOpenDelay: o
    } = t;
  let a;
  if (e[0] !== r || e[1] !== n || e[2] !== i || e[3] !== s || e[4] !== o) {
    let c;
    e[6] !== n ? (c = h => ({
      section: h,
      items: n.filter(p => p.section === h)
    }), e[6] = n, e[7] = c) : c = e[7];
    const u = i.map(c).filter(FGI);
    let d;
    e[8] !== r || e[9] !== s || e[10] !== o ? (d = h => {
      const {
        section: p,
        items: f
      } = h;
      return wIe(mn.Section, {
        title: p === r ? "Internal" : void 0,
        children: f.map(g => wIe(BGI, {
          item: g,
          shouldReserveIconSlot: s,
          submenuHoverOpenDelay: o
        }, g.id))
      }, p);
    }, e[8] = r, e[9] = s, e[10] = o, e[11] = d) : d = e[11], a = u.map(d), e[0] = r, e[1] = n, e[2] = i, e[3] = s, e[4] = o, e[5] = a;
  } else a = e[5];
  let l;
  return e[12] !== a ? (l = wIe(LGI, {
    children: a
  }), e[12] = a, e[13] = l) : l = e[13], l;
}
function FGI(t) {
  return t.items.length > 0;
}
function BGI(t) {
  const e = oru(18),
    {
      item: n,
      shouldReserveIconSlot: i,
      submenuHoverOpenDelay: r
    } = t;
  if (!("items" in n)) {
    let u;
    return e[0] !== n || e[1] !== i ? (u = wIe(cjb, {
      item: n,
      shouldReserveIconSlot: i
    }), e[0] = n, e[1] = i, e[2] = u) : u = e[2], u;
  }
  let s;
  e[3] !== n.icon ? (s = wIe($t, {
    name: n.icon
  }), e[3] = n.icon, e[4] = s) : s = e[4];
  let o;
  e[5] !== n.label || e[6] !== r || e[7] !== s ? (o = wIe(mn.SubMenuTrigger, {
    delay: r,
    label: n.label,
    leading: s,
    openOnHover: !0,
    children: n.label
  }), e[5] = n.label, e[6] = r, e[7] = s, e[8] = o) : o = e[8];
  let a;
  e[9] !== n.items || e[10] !== i ? (a = wIe(UGI, {
    items: n.items,
    shouldReserveIconSlot: i
  }), e[9] = n.items, e[10] = i, e[11] = a) : a = e[11];
  let l;
  e[12] !== n.label || e[13] !== a ? (l = wIe(mn.SubMenuContent, {
    "aria-label": n.label,
    maxHeight: hLs,
    maxWidth: kI,
    minWidth: GM,
    children: a
  }), e[12] = n.label, e[13] = a, e[14] = l) : l = e[14];
  let c;
  return e[15] !== o || e[16] !== l ? (c = OGI(mn.SubMenu, {
    children: [o, l]
  }), e[15] = o, e[16] = l, e[17] = c) : c = e[17], c;
}
function UGI({
  items: t,
  shouldReserveIconSlot: e,
  disabled: n
}) {
  return t.map(i => wIe(cjb, {
    disabledOverride: n,
    item: i,
    shouldReserveIconSlot: e
  }, i.id));
}
function cjb(t) {
  const e = oru(11),
    {
      item: n,
      shouldReserveIconSlot: i,
      disabledOverride: r
    } = t,
    s = r || n.disabled;
  let o;
  e[0] !== n || e[1] !== i ? (o = n.iconAppearance ? wIe(Lne, {
    value: n.iconAppearance
  }) : n.icon ? wIe($t, {
    name: n.icon,
    variant: n.iconVariant
  }) : i?.(n) ? wIe("span", {
    "aria-hidden": "true"
  }) : void 0, e[0] = n, e[1] = i, e[2] = o) : o = e[2];
  let a;
  return e[3] !== n.closeOnSelect || e[4] !== n.description || e[5] !== n.label || e[6] !== n.onSelect || e[7] !== n.shortcut || e[8] !== s || e[9] !== o ? (a = wIe(mn.Item, {
    closeOnSelect: n.closeOnSelect,
    description: n.description,
    disabled: s,
    leading: o,
    onSelect: n.onSelect,
    trailing: n.shortcut,
    children: n.label
  }), e[3] = n.closeOnSelect, e[4] = n.description, e[5] = n.label, e[6] = n.onSelect, e[7] = n.shortcut, e[8] = s, e[9] = o, e[10] = a) : a = e[10], a;
}
E(), Rt();
import { c as jGI } from "./react-runtime/react/esm-compiler-runtime-production.js";
E();
var FNt = "md",
  BNt = "base";
Xx();
import { jsx as UNt, jsxs as $GI } from "./react-runtime/react/esm-jsx-runtime-production.js";
var HGI = {
    show: "Show Apps",
    hide: "Hide Apps"
  },
  WGI = {
    show: "layout-sidebar-right",
    hide: "layout-sidebar-right-off"
  };
function GGI(t) {
  t.stopPropagation();
}
function fHn(t) {
  const e = jGI(27),
    {
      buttonStyle: n,
      enterFullscreenShortcut: i,
      onEnterEditorPanelFullscreen: r,
      onToggle: s,
      panelShortcut: o,
      stopPropagation: a,
      tooltipPlacement: l,
      tooltipSameAxisOnly: c,
      variant: u
    } = t,
    d = l === void 0 ? "bottom" : l,
    h = c === void 0 ? !0 : c,
    p = HGI[u],
    f = WGI[u],
    g = u === "show" && r !== void 0,
    _ = a ? GGI : void 0;
  let b;
  e[0] !== p || e[1] !== o ? (b = UNt(to, {
    shortcut: o,
    title: p
  }), e[0] = p, e[1] = o, e[2] = b) : b = e[2];
  const y = u === "hide";
  let S;
  e[3] !== _ || e[4] !== s ? (S = N => {
    _?.(N), s?.();
  }, e[3] = _, e[4] = s, e[5] = S) : S = e[5];
  let k;
  e[6] !== n || e[7] !== _ || e[8] !== f || e[9] !== p || e[10] !== y || e[11] !== S ? (k = UNt(co, {
    "aria-expanded": y,
    "aria-label": p,
    "data-panel-toggle": "apps",
    icon: f,
    onClick: S,
    onContextMenu: _,
    onMouseDown: _,
    iconSize: BNt,
    rootStyle: n,
    size: FNt
  }), e[6] = n, e[7] = _, e[8] = f, e[9] = p, e[10] = y, e[11] = S, e[12] = k) : k = e[12];
  let w;
  e[13] !== b || e[14] !== k || e[15] !== d || e[16] !== h ? (w = UNt(Cs, {
    content: b,
    placement: d,
    sameAxisOnly: h,
    children: k
  }), e[13] = b, e[14] = k, e[15] = d, e[16] = h, e[17] = w) : w = e[17];
  const T = w;
  if (!g) return T;
  let I;
  e[18] !== T ? (I = UNt(vl.Trigger, {
    children: T
  }), e[18] = T, e[19] = I) : I = e[19];
  let A;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (A = UNt($t, {
    name: "arrows-expand-simple"
  }), e[20] = A) : A = e[20];
  let P;
  e[21] !== i || e[22] !== r ? (P = UNt(vl.Content, {
    "aria-label": "Show panel actions",
    maxWidth: kI,
    minWidth: GM,
    children: UNt(vl.Section, {
      children: UNt(vl.Item, {
        leading: A,
        onSelect: r,
        trailing: i,
        children: "Editor Panel Fullscreen"
      })
    })
  }), e[21] = i, e[22] = r, e[23] = P) : P = e[23];
  let M;
  return e[24] !== P || e[25] !== I ? (M = $GI(vl, {
    children: [I, P]
  }), e[24] = P, e[25] = I, e[26] = M) : M = e[26], M;
}
nrn(), E(), EDt();
var qGI = {
  pin: !1,
  archive: !1,
  rename: !1,
  markReadUnread: !1,
  copyChat: !0,
  exportChat: !1,
  forkChat: !1,
  shareChat: !1
};
function zGI(t) {
  return t.latestRequestId === void 0 ? `http://go/prompts/?conversationId=${t.agentId}` : `http://go/prompts/?requestId=${t.latestRequestId}`;
}
function VGI(t) {
  return `http://go/logs/${t.latestRequestId ?? t.agentId}`;
}
var KGI = "https://anytool.corp.anysphere.co/sand-harness";
function YGI(t, e) {
  const n = new URLSearchParams({
    flavor: "prod",
    agent: e
  });
  return `${KGI}/${encodeURIComponent(t)}?${n}`;
}
var XGI = "copy-request-id";
function QGI({
  ids: t,
  authId: e,
  showDevOptions: n,
  copyToClipboard: i,
  openExternal: r
}) {
  const {
      agentId: s,
      latestRequestId: o
    } = t,
    a = FHs({
      copyAgentId: n ? () => i(s) : void 0,
      copyRequestId: () => {
        o !== void 0 && i(o);
      }
    }).map(c => c.id === XGI && o === void 0 ? {
      ...c,
      disabled: !0
    } : c),
    l = BHs("panel", {
      capabilities: qGI,
      copyItems: a,
      openPromptQuality: n ? {
        onSelect: () => r(zGI(t))
      } : void 0,
      openDatadog: n ? {
        onSelect: () => r(VGI(t))
      } : void 0
    });
  return !n || e === "" || t.harness !== "bot" ? l : [...l, {
    id: "open-main-bot-harness",
    label: "Open in Grok Bot Harness",
    icon: "arrow-right-up",
    section: "dev",
    onSelect: () => r(YGI(e, s))
  }];
}
import { jsx as jNt, jsxs as ujb, Fragment as ZGI } from "./react-runtime/react/esm-jsx-runtime-production.js";
function JGI() {
  const t = ieo(1),
    e = JS(),
    {
      editorPanelVisible: n,
      editorPanelDisallowed: i
    } = WM(e, eqI);
  if (n || i) return null;
  let r;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = jNt(tqI, {}), t[0] = r) : r = t[0], r;
}
function eqI(t) {
  return {
    editorPanelVisible: t.editorPanelVisible,
    editorPanelDisallowed: t.editorPanelDisallowed
  };
}
function tqI() {
  const t = ieo(5),
    e = JS(),
    n = Op(YZt);
  let i;
  t[0] !== e ? (i = () => e.setEditorPanelVisibleByUserNavigation({
    source: "global-user-intent",
    visible: !0
  }), t[0] = e, t[1] = i) : i = t[1];
  const r = i;
  let s;
  return t[2] !== n || t[3] !== r ? (s = jNt(fHn, {
    onToggle: r,
    panelShortcut: n,
    variant: "show"
  }), t[2] = n, t[3] = r, t[4] = s) : s = t[4], s;
}
function nqI(t) {
  const e = ieo(10),
    {
      items: n,
      open: i,
      onOpenChange: r
    } = t;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = D("glass.mainBot.chatActions", "Chat actions"), e[0] = s) : s = e[0];
  const o = s;
  let a;
  e[1] !== i ? (a = jNt(mn.Trigger, {
    children: jNt(co, {
      "aria-expanded": i,
      "aria-label": o,
      icon: "ellipsis",
      iconSize: "base",
      size: "md"
    })
  }), e[1] = i, e[2] = a) : a = e[2];
  let l;
  e[3] !== n ? (l = jNt(mn.Content, {
    "aria-label": o,
    maxWidth: kI,
    minWidth: GM,
    placement: "bottom-end",
    children: jNt(aru, {
      internalSection: "dev",
      items: n,
      sections: jHs,
      submenuHoverOpenDelay: 300
    })
  }), e[3] = n, e[4] = l) : l = e[4];
  let c;
  return e[5] !== r || e[6] !== i || e[7] !== a || e[8] !== l ? (c = ujb(mn, {
    onOpenChange: r,
    open: i,
    children: [a, l]
  }), e[5] = r, e[6] = i, e[7] = a, e[8] = l, e[9] = c) : c = e[9], c;
}
function iqI() {
  const t = ieo(18),
    {
      agentId: e,
      harness: n,
      transcriptRef: i
    } = AQ_(),
    {
      authId: r
    } = fN(),
    s = DOi(),
    o = YAt(),
    a = k7l(),
    [l, c] = NGI();
  let u;
  t[0] !== e || t[1] !== n || t[2] !== i ? (u = b => {
    if (!b || e === void 0 || n === void 0) {
      c(void 0);
      return;
    }
    c({
      agentId: e,
      harness: n,
      latestRequestId: i.current?.latestRequestId()
    });
  }, t[0] = e, t[1] = n, t[2] = i, t[3] = u) : u = t[3];
  const d = u;
  let h;
  t[4] !== r || t[5] !== o || t[6] !== a || t[7] !== l || t[8] !== s ? (h = l === void 0 ? [] : QGI({
    ids: l,
    authId: r,
    showDevOptions: s,
    copyToClipboard: o,
    openExternal: a
  }), t[4] = r, t[5] = o, t[6] = a, t[7] = l, t[8] = s, t[9] = h) : h = t[9];
  const p = h;
  let f;
  t[10] !== e || t[11] !== d || t[12] !== p || t[13] !== l ? (f = e === void 0 ? null : jNt(nqI, {
    items: p,
    onOpenChange: d,
    open: l !== void 0
  }), t[10] = e, t[11] = d, t[12] = p, t[13] = l, t[14] = f) : f = t[14];
  let g;
  t[15] === Symbol.for("react.memo_cache_sentinel") ? (g = jNt(JGI, {}), t[15] = g) : g = t[15];
  let _;
  return t[16] !== f ? (_ = ujb(ZGI, {
    children: [f, g]
  }), t[16] = f, t[17] = _) : _ = t[17], _;
}
E();
import { c as rqI } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), Rt(), Lt(), tOs(), d1e();
import { c as djb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as hjb, useRef as sqI, useState as lru } from "./react-runtime/react/esm-index-production.js";
E();
function pjb({
  pendingLabels: t,
  tabId: e,
  newName: n,
  setLabel: i,
  getRestoredLabel: r,
  rename: s
}) {
  t.set(e, n), i(n);
  const o = () => {
    t.get(e) === n && (t.delete(e), i(r()));
  };
  s().then(a => {
    a.kind === "failed" ? o() : a.kind === "superseded" && t.get(e) === n && t.delete(e);
  }, o);
}
import { jsx as reo, jsxs as mjb } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Bon = "chat-title",
  AZi = "chat-title";
function oqI() {
  return null;
}
var seo = Yzr({
  title: {
    icon: "agent",
    defaultLabel: "",
    schema: {},
    renderer: oqI
  }
});
function aqI(t, e) {
  const n = seo.initialize();
  return n.registerGroup({
    name: Bon,
    groupId: Bon
  }), n.push({
    groupId: Bon,
    kind: "title",
    tabId: AZi,
    label: t,
    props: {},
    activate: e
  }), n;
}
var fjb = {
    root: {
      "--tab-system-height": "glass-7bndi",
      kGuDYH: "glass-1qlqyl8",
      kLWn49: "glass-15bjb6t",
      $$css: !0
    },
    tabs: {
      kzQI83: "glass-1c4vz4f",
      kCS8Yb: "glass-dl72j9",
      $$css: !0
    }
  },
  lqI = {
    scrollable: fjb.tabs
  };
function oeo(t) {
  const e = djb(3),
    n = t.onActivate === void 0 ? "shown" : "link";
  let i;
  return e[0] !== t || e[1] !== n ? (i = reo(cqI, {
    ...t
  }, n), e[0] = t, e[1] = n, e[2] = i) : i = e[2], i;
}
function cqI(t) {
  const e = djb(48),
    {
      title: n,
      leadingIcon: i,
      suffixIcon: r,
      suffix: s,
      hoverCardHeader: o,
      onActivate: a,
      onRename: l,
      renameTitle: c,
      renameRequested: u,
      onRenameRequestHandled: d,
      crumbs: h,
      leadingControls: p,
      afterTab: f,
      trailingSection: g,
      tabClusterRef: _,
      onHoverChange: b
    } = t;
  let y;
  e[0] !== a || e[1] !== n ? (y = () => aqI(n, a === void 0), e[0] = a, e[1] = n, e[2] = y) : y = e[2];
  const [S] = lru(y),
    k = men(a),
    w = men(l),
    [T, I] = lru(!1),
    [A, P] = lru(!1);
  let M;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (M = new Map(), e[3] = M) : M = e[3];
  const N = sqI(M),
    O = u === !0;
  O !== A && (P(O), O && w !== void 0 && I(!0));
  let U, j;
  e[4] !== S || e[5] !== n ? (U = () => {
    S.getGroup(Bon)?.getTab(AZi)?.label !== n && S.setLabel({
      groupId: Bon,
      tabId: AZi,
      label: n
    });
  }, j = [S, n], e[4] = S, e[5] = n, e[6] = U, e[7] = j) : (U = e[6], j = e[7]), hjb(U, j);
  let $, H;
  e[8] !== d || e[9] !== O ? ($ = () => {
    O && d?.();
  }, H = [d, O], e[8] = d, e[9] = O, e[10] = $, e[11] = H) : ($ = e[10], H = e[11]), hjb($, H);
  let W;
  e[12] !== k || e[13] !== o || e[14] !== T || e[15] !== i || e[16] !== S || e[17] !== w || e[18] !== c || e[19] !== s || e[20] !== r || e[21] !== n ? (W = () => {
    let ce;
    return w !== void 0 && (T || k === void 0) && (ce = T ? {
      mode: "editing",
      initialValue: c ?? n,
      maxLength: rjs,
      onCommit: ae => {
        if (I(!1), c !== void 0) {
          w(ae);
          return;
        }
        pjb({
          pendingLabels: N.current,
          tabId: AZi,
          newName: ae,
          setLabel: de => S.setLabel({
            groupId: Bon,
            tabId: AZi,
            label: de
          }),
          getRestoredLabel: () => n,
          rename: () => w(ae)
        });
      },
      onCancel: () => I(!1)
    } : {
      mode: "idle",
      onRequestEdit: () => I(!0)
    }), {
      readOnly: !0,
      leadingIcon: i,
      hideIcon: i === void 0,
      suffixIcon: r,
      suffix: s,
      onActivate: k,
      labelEdit: ce,
      ...oBb(o)
    };
  }, e[12] = k, e[13] = o, e[14] = T, e[15] = i, e[16] = S, e[17] = w, e[18] = c, e[19] = s, e[20] = r, e[21] = n, e[22] = W) : W = e[22];
  const z = W;
  let K;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (K = {
    className: "glass-78zum5 glass-1qjc9v5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-h8yej3 glass-euugli glass-5yr21d"
  }, e[23] = K) : K = e[23];
  const G = K,
    Y = G.className;
  let Q;
  e[24] !== b ? (Q = b === void 0 ? void 0 : () => b(!0), e[24] = b, e[25] = Q) : Q = e[25];
  let X;
  e[26] !== b ? (X = b === void 0 ? void 0 : () => b(!1), e[26] = b, e[27] = X) : X = e[27];
  const ee = G.style;
  let te;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (te = D("glass.agentPanel.chatTitleTabsAriaLabel", "Chat"), e[28] = te) : te = e[28];
  let ie;
  e[29] !== z || e[30] !== S ? (ie = reo(c5a, {
    ariaLabel: te,
    controlsPanel: !1,
    getTabPresentation: z,
    groupId: Bon,
    manager: S,
    stylexStyles: lqI,
    tabWidth: "content"
  }), e[29] = z, e[30] = S, e[31] = ie) : ie = e[31];
  let re;
  e[32] !== f || e[33] !== h || e[34] !== p || e[35] !== Q || e[36] !== X || e[37] !== ie || e[38] !== _ ? (re = mjb("div", {
    className: Y,
    onPointerEnter: Q,
    onPointerLeave: X,
    ref: _,
    style: ee,
    children: [p, ie, h, f]
  }), e[32] = f, e[33] = h, e[34] = p, e[35] = Q, e[36] = X, e[37] = ie, e[38] = _, e[39] = re) : re = e[39];
  let se;
  e[40] !== g ? (se = g === void 0 ? null : reo(seo.TrailingSection, {
    children: g
  }), e[40] = g, e[41] = se) : se = e[41];
  let oe;
  e[42] !== re || e[43] !== se ? (oe = mjb(seo.Bar, {
    rightInsetPx: 0,
    children: [re, se]
  }), e[42] = re, e[43] = se, e[44] = oe) : oe = e[44];
  let le;
  return e[45] !== S || e[46] !== oe ? (le = reo(seo.Root, {
    manager: S,
    stylexStyles: fjb.root,
    variant: "editor-panel",
    children: oe
  }), e[45] = S, e[46] = oe, e[47] = le) : le = e[47], le;
}
_Ws(), zie();
import { jsx as gjb } from "./react-runtime/react/esm-jsx-runtime-production.js";
var uqI = 14;
function dqI(t) {
  const e = rqI(3),
    {
      chrome: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = gjb(vWs, {
    size: uqI
  }), e[0] = i) : i = e[0];
  let r;
  return e[1] !== n ? (r = gjb(oeo, {
    ...n,
    leadingIcon: i,
    title: ok
  }), e[1] = n, e[2] = r) : r = e[2], r;
}
import { jsx as aeo } from "./react-runtime/react/esm-jsx-runtime-production.js";
function hqI(t) {
  const e = AGI(4),
    {
      leadingControls: n
    } = t;
  let i, r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = aeo(sru, {}), r = aeo(iqI, {}), e[0] = i, e[1] = r) : (i = e[0], r = e[1]);
  let s;
  return e[2] !== n ? (s = aeo("div", {
    className: "glass-2lah0s",
    "data-component": "main-bot-title-strip",
    children: aeo(dqI, {
      chrome: {
        leadingControls: n,
        afterTab: i,
        trailingSection: r
      }
    })
  }), e[2] = n, e[3] = s) : s = e[3], s;
}
E(), Rt();
import { c as pqI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as leo, jsxs as vjb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mqI(t, e, n) {
  if (!e) return `${t} failed to render (no additional error details).`;
  const i = `${e.name}: ${e.message}`,
    r = e.message.startsWith(`${e.name}: `) ? e.message.slice(e.name.length + 2) : e.message,
    s = e.stack?.startsWith(`${i}
`) ? e.stack.slice(i.length + 1) : e.stack,
    o = [`${t} failed to render.`, `Error (${e.name}): ${r}`, s ? `Stack:
${s}` : "Stack: unavailable"];
  return n && o.push(`Component stack:
${n.trim()}`), o.join(`

`);
}
function ceo(t) {
  const e = pqI(15),
    {
      boundaryName: n,
      error: i,
      componentStack: r,
      onCopyErrorText: s,
      reset: o
    } = t;
  let a;
  e[0] !== n || e[1] !== r || e[2] !== i || e[3] !== s ? (a = () => {
    s(mqI(n, i, r));
  }, e[0] = n, e[1] = r, e[2] = i, e[3] = s, e[4] = a) : a = e[4];
  const l = a;
  let c;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (c = leo("p", {
    className: "glass-19aaqeu glass-1wm8ruf glass-spwq11",
    children: "Something went wrong."
  }), e[5] = c) : c = e[5];
  const u = `Reload ${n}`;
  let d;
  e[6] !== o || e[7] !== u ? (d = leo(Fn, {
    "aria-label": u,
    onClick: o,
    size: "sm",
    variant: "ghost",
    children: "Reload"
  }), e[6] = o, e[7] = u, e[8] = d) : d = e[8];
  const h = `Copy ${n} error`;
  let p;
  e[9] !== l || e[10] !== h ? (p = leo(Fn, {
    "aria-label": h,
    onClick: l,
    size: "sm",
    variant: "ghost",
    children: "Copy Error"
  }), e[9] = l, e[10] = h, e[11] = p) : p = e[11];
  let f;
  return e[12] !== d || e[13] !== p ? (f = leo("div", {
    className: "glass-78zum5 glass-h8yej3 glass-5yr21d glass-euugli glass-2lwn1j glass-6s0dn4 glass-l56j7k glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-7jvje7",
    children: vjb("div", {
      className: "glass-78zum5 glass-h8yej3 glass-1iasaxs glass-dt5ytf glass-6s0dn4 glass-ehausa glass-2b8uid",
      children: [c, vjb("div", {
        className: "glass-78zum5 glass-1q0g3np glass-ehausa",
        children: [d, p]
      })]
    })
  }), e[12] = d, e[13] = p, e[14] = f) : f = e[14], f;
}
O3n(), zd(), S1(), F7n(), Cu(), Bb(), fu(), WWi(), E(), zin(), mee();
import { c as fqI } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), Rt(), ul(), vb(), Bh(), kd(), Yn(), d1e();
import { c as _jb } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), Rt();
import { c as cru } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as gqI } from "./react-runtime/react/esm-index-production.js";
E(), hZt(), MP(), YG();
import { c as vqI } from "./react-runtime/react/esm-compiler-runtime-production.js";
function bjb(t) {
  const e = vqI(5),
    n = cN();
  let i;
  e[0] !== t.lastUpdatedAt ? (i = a => {
    const l = t.lastUpdatedAt.onChange(a);
    return () => l.dispose();
  }, e[0] = t.lastUpdatedAt, e[1] = i) : i = e[1];
  const r = i;
  let s;
  return e[2] !== t.lastUpdatedAt.value || e[3] !== n ? (s = () => dZt(t.lastUpdatedAt.value, n), e[2] = t.lastUpdatedAt.value, e[3] = n, e[4] = s) : s = e[4], VO(r, s);
}
import { jsx as ueo } from "./react-runtime/react/esm-jsx-runtime-production.js";
var yjb = {
    color: "tertiary",
    numeric: !0,
    size: "sm"
  },
  Sjb = {
    timestampInlineBox: {
      k7Eaqz: "glass-7s4ur1",
      ks0D6T: "glass-5ra6l",
      k71WvV: "glass-145snxy",
      kXHlph: "glass-1plvlek",
      kORKVm: "glass-ryxfnj",
      khDVqt: "glass-uxw1ft",
      k9WMMc: "glass-1hr2gdg",
      k1xSpc: "glass-3nfvp2",
      kjj79g: "glass-13a6bvl",
      kmuXW: "glass-2lah0s",
      kcqcaj: "glass-ss6m8b",
      $$css: !0
    },
    hoverTimestamp: {
      kwRFfy: "glass-qe547j",
      kcqcaj: "glass-ss6m8b",
      $$css: !0
    }
  };
function uru(t) {
  const e = cru(5),
    {
      header: n,
      placement: i,
      useInlineWidth: r,
      hiddenFromAssistiveTech: s
    } = t,
    o = bjb(n),
    a = s || void 0;
  let l;
  return e[0] !== a || e[1] !== i || e[2] !== o || e[3] !== r ? (l = i === "inline" ? ueo("span", {
    className: "glass-7s4ur1 glass-5ra6l glass-145snxy glass-1plvlek glass-ryxfnj glass-uxw1ft glass-1hr2gdg glass-3nfvp2 glass-13a6bvl glass-2lah0s glass-ss6m8b",
    children: ueo(Jt, {
      ...yjb,
      "aria-hidden": a,
      children: o
    })
  }) : ueo(Jt, {
    ...yjb,
    "aria-hidden": a,
    "data-sidebar-agent-hover-timestamp": "",
    "data-inline": r || void 0,
    rootStyle: r ? Sjb.timestampInlineBox : Sjb.hoverTimestamp,
    children: o
  }), e[0] = a, e[1] = i, e[2] = o, e[3] = r, e[4] = l) : l = e[4], l;
}
function deo(t) {
  const e = cru(2),
    {
      label: n
    } = t;
  let i;
  return e[0] !== n ? (i = ueo(EB, {
    className: "glass-2lah0s",
    "data-sidebar-agent-shortcut": "",
    pill: !0,
    size: "sm",
    variant: "neutral",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
var heo = 1,
  dru = 2,
  gHn = 4;
function kjb(t) {
  const e = t.currentTarget.ownerDocument.defaultView?.Node;
  return e !== void 0 && t.relatedTarget instanceof e && t.currentTarget.contains(t.relatedTarget);
}
function _qI() {
  const t = cru(9),
    [e, n] = gqI(0),
    i = (e & (heo | dru)) !== 0,
    r = (e & (heo | gHn)) !== 0;
  let s, o, a, l, c, u;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = h => {
    const p = h.target instanceof Element && h.target.matches(":focus-visible");
    n(f => {
      const g = f | dru;
      return p ? g | gHn : g;
    });
  }, o = h => {
    kjb(h) || n(kqI);
  }, a = () => n(SqI), l = () => n(yqI), c = h => {
    const p = h.target.matches(":focus-visible");
    n(f => p ? f | gHn : f & ~gHn);
  }, u = h => {
    kjb(h) || n(bqI);
  }, t[0] = s, t[1] = o, t[2] = a, t[3] = l, t[4] = c, t[5] = u) : (s = t[0], o = t[1], a = t[2], l = t[3], c = t[4], u = t[5]);
  let d;
  return t[6] !== i || t[7] !== r ? (d = {
    isTimestampIntentVisible: i,
    hasActionRevealIntent: r,
    onFocus: s,
    onBlur: o,
    onPointerEnter: a,
    onPointerLeave: l,
    onActionFocus: c,
    onActionBlur: u
  }, t[6] = i, t[7] = r, t[8] = d) : d = t[8], d;
}
function bqI(t) {
  return t & ~gHn;
}
function yqI(t) {
  return t & ~heo;
}
function SqI(t) {
  return t | heo;
}
function kqI(t) {
  return t & ~dru & ~gHn;
}
E(), Ns(), Ri(), hhc(), k1(), F0();
import { c as wjb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as peo, useContext as vHn, useEffect as Cjb, useRef as Uon, useState as Tjb } from "./react-runtime/react/esm-index-production.js";
E(), Ns();
var wqI = 9;
function CqI({
  element: t,
  sidebarRoot: e
}) {
  if (!e.contains(t)) return !1;
  let n = t;
  for (; n !== null;) {
    if (n.hasAttribute("hidden") || n.hasAttribute("inert") || n.getAttribute("aria-hidden") === "true") return !1;
    n = n.parentElement;
  }
  return !0;
}
function TqI(t, e, {
  requireVisible: n = !0
} = {}) {
  if (e === null) return [];
  const i = Ut.Node,
    r = i.DOCUMENT_POSITION_FOLLOWING,
    s = i.DOCUMENT_POSITION_PRECEDING,
    o = [...t].filter(c => n ? CqI({
      element: c.element,
      sidebarRoot: e
    }) : e.contains(c.element)).sort((c, u) => {
      if (c.element === u.element) return 0;
      const d = c.element.compareDocumentPosition(u.element);
      return (d & r) !== 0 ? -1 : (d & s) !== 0 ? 1 : 0;
    }),
    a = new Set(),
    l = [];
  for (const c of o) if (!a.has(c.agentId) && (a.add(c.agentId), l.push(c), l.length === wqI)) break;
  return l;
}
import { jsx as meo } from "./react-runtime/react/esm-jsx-runtime-production.js";
var EqI = 500,
  hru = peo(null),
  pru = peo(null),
  Ejb = peo(null),
  Ijb = peo(!1);
function xjb(t) {
  return vr ? `\u2318${t + 1}` : `Ctrl+${t + 1}`;
}
function IqI(t) {
  return t.sidebarVisible;
}
function xqI(t) {
  const e = t.activeElement?.closest('[role="dialog"], [role="alertdialog"], .quick-input-widget');
  return hYv(t) || e != null;
}
function Ajb(t, e, n) {
  return TqI([...t.values()].map(({
    agentId: i,
    element: r
  }) => ({
    agentId: i,
    element: r
  })), e, n);
}
function mru(t, e) {
  const n = Ajb(t, e, {
    requireVisible: !0
  });
  return {
    visible: n,
    selectable: n.length > 0 ? n : Ajb(t, e, {
      requireVisible: !1
    })
  };
}
function Rjb(t, e) {
  return t === e || t.length === e.length && t.every((n, i) => n.agentId === e[i]?.agentId && n.element === e[i]?.element);
}
function AqI(t) {
  const e = wjb(25),
    {
      children: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = new Map(), e[0] = i) : i = e[0];
  const r = Uon(i),
    s = Uon(null),
    o = Uon(null),
    a = Uon(!1),
    l = Uon(void 0),
    [c, u] = Tjb(null),
    [d, h] = Tjb(!1),
    p = JS(),
    f = WM(p, IqI);
  let g;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (g = ee => {
    const te = o.current;
    if (ee === null || te === null) {
      if (ee === te) return;
      o.current = ee, u(ee);
      return;
    }
    const ie = Rjb(te.visible, ee.visible) ? te.visible : ee.visible,
      re = Rjb(te.selectable, ee.selectable) ? te.selectable : ee.selectable;
    if (ie === te.visible && re === te.selectable) return;
    const se = {
      visible: ie,
      selectable: re
    };
    o.current = se, u(se);
  }, e[1] = g) : g = e[1];
  const _ = g;
  let b;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (b = () => {
    o.current !== null && _(mru(r.current, s.current));
  }, e[2] = b) : b = e[2];
  const y = b;
  let S;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (S = () => {
    o.current === null || a.current || (a.current = !0, Ut.queueMicrotask(() => {
      a.current = !1, y();
    }));
  }, e[3] = S) : S = e[3];
  const k = S;
  let w;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (w = ee => (r.current.set(ee.element, ee), k(), () => {
    r.current.get(ee.element) === ee && (r.current.delete(ee.element), k());
  }), e[4] = w) : w = e[4];
  const T = w;
  let I;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (I = {
    register: T,
    sidebarRootRef: s
  }, e[5] = I) : I = e[5];
  const A = I;
  let P;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (P = ee => {
    const te = mru(r.current, s.current).selectable[ee];
    if (te === void 0) return !1;
    const ie = !xqI(Ut.document);
    return r.current.get(te.element)?.onSelect(), ie && iOI(te.agentId), !0;
  }, e[6] = P) : P = e[6];
  const M = P;
  let N;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (N = ee => {
    const {
      index: te
    } = ee;
    M(te) || s.current !== null || (l.current = te, h(!0));
  }, e[7] = N) : N = e[7], du("selectAgentAtIndexRequested", N);
  let U, j;
  e[8] !== d ? (j = () => {
    const ee = l.current;
    l.current = void 0, d && ee !== void 0 && M(ee);
  }, U = [d, M], e[8] = d, e[9] = U, e[10] = j) : (U = e[9], j = e[10]), Cjb(j, U);
  let $, H;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? ($ = () => {
    const ee = vr ? "Meta" : "Control",
      te = new Set();
    let ie, re;
    const se = ge => ge.code.length > 0 ? ge.code : ee,
      oe = MqI,
      le = PqI,
      ce = () => {
        ie !== void 0 && (Ut.clearTimeout(ie), ie = void 0);
      },
      ae = () => {
        re?.disconnect(), re = void 0;
      },
      de = ge => {
        te.size > 0 && ge instanceof Ut.MouseEvent && !oe(ge) && ue();
      },
      ue = () => {
        te.clear(), ce(), ae(), _(null);
      },
      pe = () => {
        if (te.size === 0) return;
        _(mru(r.current, s.current));
        const ge = s.current;
        if (ge !== null) {
          const _e = ["aria-hidden", "hidden", "inert"];
          re = new Ut.MutationObserver(k), re.observe(ge, {
            attributeFilter: _e,
            attributes: !0,
            childList: !0,
            subtree: !0
          });
          for (let Ee = ge.parentElement; Ee !== null; Ee = Ee.parentElement) re.observe(Ee, {
            attributeFilter: _e,
            attributes: !0
          });
        }
      },
      me = ge => {
        if (!(ge.key === ee && !ge.altKey && !ge.shiftKey && !(vr ? ge.ctrlKey : ge.metaKey))) {
          te.size > 0 && le(ge) && ue();
          return;
        }
        if (Ut.document.visibilityState !== "visible") return;
        s.current === null && h(!0);
        const Ee = te.size > 0;
        te.add(se(ge)), !Ee && (ie = Ut.setTimeout(pe, EqI));
      },
      fe = ge => {
        if (te.size !== 0) {
          if (ge.key !== ee) {
            (le(ge) || !oe(ge)) && ue();
            return;
          }
          te.delete(se(ge)), te.size === 0 && ue();
        }
      },
      be = () => {
        Ut.document.visibilityState !== "visible" && ue();
      };
    return Ut.addEventListener("keydown", me, !0), Ut.addEventListener("keyup", fe, !0), Ut.addEventListener("pointermove", de, !0), Ut.addEventListener("pointerdown", de, !0), Ut.addEventListener("blur", ue), Ut.addEventListener("focus", ue), Ut.document.addEventListener("visibilitychange", be), () => {
      ue(), Ut.removeEventListener("keydown", me, !0), Ut.removeEventListener("keyup", fe, !0), Ut.removeEventListener("pointermove", de, !0), Ut.removeEventListener("pointerdown", de, !0), Ut.removeEventListener("blur", ue), Ut.removeEventListener("focus", ue), Ut.document.removeEventListener("visibilitychange", be);
    };
  }, H = [_, k], e[11] = $, e[12] = H) : ($ = e[11], H = e[12]), Cjb($, H);
  const W = c?.selectable;
  let z;
  e[13] !== W || e[14] !== f ? (z = f || W === void 0 ? null : new Map(W.map(RqI)), e[13] = W, e[14] = f, e[15] = z) : z = e[15];
  const K = z,
    G = c?.visible ?? null;
  let Y;
  e[16] !== n || e[17] !== K ? (Y = meo(Ejb.Provider, {
    value: K,
    children: n
  }), e[16] = n, e[17] = K, e[18] = Y) : Y = e[18];
  let Q;
  e[19] !== G || e[20] !== Y ? (Q = meo(pru.Provider, {
    value: G,
    children: Y
  }), e[19] = G, e[20] = Y, e[21] = Q) : Q = e[21];
  let X;
  return e[22] !== d || e[23] !== Q ? (X = meo(hru.Provider, {
    value: A,
    children: meo(Ijb.Provider, {
      value: d,
      children: Q
    })
  }), e[22] = d, e[23] = Q, e[24] = X) : X = e[24], X;
}
function RqI(t, e) {
  const {
    agentId: n
  } = t;
  return [n, xjb(e)];
}
function PqI(t) {
  return t.key === "Shift" || t.key === "Alt" || t.key === (vr ? "Control" : "Meta");
}
function MqI(t) {
  return vr ? t.metaKey : t.ctrlKey;
}
function DqI() {
  return vHn(hru)?.sidebarRootRef;
}
function Pjb() {
  return vHn(Ijb);
}
function NqI() {
  return vHn(pru) !== null;
}
function Mjb() {
  return vHn(Ejb);
}
function LqI(t) {
  const e = wjb(16),
    {
      agentId: n,
      onSelect: i
    } = t,
    r = vHn(hru),
    s = vHn(pru),
    o = Uon(null),
    a = Uon(void 0);
  let l;
  e[0] !== n || e[1] !== i || e[2] !== r ? (l = p => {
    a.current?.(), a.current = void 0, o.current = p, p !== null && r !== null && (a.current = r.register({
      agentId: n,
      element: p,
      onSelect: i
    }));
  }, e[0] = n, e[1] = i, e[2] = r, e[3] = l) : l = e[3];
  const c = l;
  if (s === null) {
    let p;
    return e[4] !== c ? (p = {
      isShortcutRevealActive: !1,
      shortcutLabel: void 0,
      shortcutRef: c
    }, e[4] = c, e[5] = p) : p = e[5], p;
  }
  let u, d;
  if (e[6] !== n || e[7] !== s) {
    let p;
    e[10] !== n ? (p = g => g.agentId === n, e[10] = n, e[11] = p) : p = e[11];
    const f = s.findIndex(p);
    u = !0, d = f === -1 ? void 0 : xjb(f), e[6] = n, e[7] = s, e[8] = u, e[9] = d;
  } else u = e[8], d = e[9];
  let h;
  return e[12] !== c || e[13] !== u || e[14] !== d ? (h = {
    isShortcutRevealActive: u,
    shortcutLabel: d,
    shortcutRef: c
  }, e[12] = c, e[13] = u, e[14] = d, e[15] = h) : h = e[15], h;
}
Kie(), E(), Rt(), Lu(), mp(), g1(), Hl(), OM(), ul(), vb(), Yn(), zf(), RR();
import { c as OqI } from "./react-runtime/react/esm-compiler-runtime-production.js";