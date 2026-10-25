function h_i(t) {
  const e = fhp(32),
    {
      status: n
    } = t,
    {
      statusText: i,
      updatesInPlace: r
    } = ghp(n),
    s = n.onActivate !== void 0;
  let o;
  e[0] !== s ? (o = yr({
    rootClass: "agent-transcript-tail-status",
    stylexStyles: s ? [p_i.tailStatus, p_i.activatable] : p_i.tailStatus
  }), e[0] = s, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = yr({
    rootClass: "agent-transcript-tail-status-cancel",
    stylexStyles: p_i.cancel
  }), e[2] = l) : l = e[2];
  const c = l;
  let u;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "ui-1c4vz4f ui-dl72j9 ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1ejq31n ui-11pwa6s ui-1sy0etr ui-1b16gh4 ui-1b4hy2t ui-1ws9gjp ui-1tnzt7h ui-1pjslub ui-jbqb8w ui-1ypdohk ui-ln7xf2 ui-15bjb6t ui-s83m0k ui-euugli ui-1bl94mz ui-1heor9g ui-7gh5u8 ui-4xl6zf ui-9v5kkp ui-1725o6r ui-13iak60"
  }, e[3] = u) : u = e[3];
  const d = u;
  let h;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    className: "ui-euugli ui-ln7xf2 ui-15bjb6t"
  }, e[4] = h) : h = e[4];
  let p;
  e[5] !== n.loading || e[6] !== i || e[7] !== r ? (p = d_i(W5e, {
    className: h.className,
    clipping: "fade",
    disabled: r,
    minHoldMs: sUr,
    shimmer: n.loading,
    size: "inherit",
    text: i,
    textKey: i
  }), e[5] = n.loading, e[6] = i, e[7] = r, e[8] = p) : p = e[8];
  const f = p;
  let g;
  e[9] !== n ? (g = () => {
    n.onActivate?.();
  }, e[9] = n, e[10] = g) : g = e[10];
  const _ = g,
    b = s ? 0 : void 0,
    y = s ? `${i}. Open activity` : void 0;
  let S;
  e[11] !== _ || e[12] !== s ? (S = s ? A => {
    A.preventDefault(), _();
  } : void 0, e[11] = _, e[12] = s, e[13] = S) : S = e[13];
  let k;
  e[14] !== _ || e[15] !== s ? (k = s ? A => {
    A.target === A.currentTarget && (A.key !== "Enter" && A.key !== " " || (A.preventDefault(), _()));
  } : void 0, e[14] = _, e[15] = s, e[16] = k) : k = e[16];
  let w;
  e[17] !== n || e[18] !== f ? (w = n.onViewOutput ? d_i(Cs, {
    content: d_i(to, {
      title: "View Details"
    }),
    placement: "top",
    children: d_i("button", {
      "aria-label": "View Details",
      className: d.className,
      onClick: A => {
        A.preventDefault(), A.stopPropagation(), n.onViewOutput?.();
      },
      style: d.style,
      type: "button",
      children: f
    })
  }) : f, e[17] = n, e[18] = f, e[19] = w) : w = e[19];
  let T;
  e[20] !== n ? (T = n.onCancel ? d_i("button", {
    className: c.className,
    style: c.style,
    onClick: A => {
      A.preventDefault(), A.stopPropagation(), n.onCancel?.();
    },
    type: "button",
    children: "Cancel"
  }) : null, e[20] = n, e[21] = T) : T = e[21];
  let I;
  return e[22] !== a.className || e[23] !== a.style || e[24] !== n.priority || e[25] !== k || e[26] !== w || e[27] !== T || e[28] !== b || e[29] !== y || e[30] !== S ? (I = DgS("div", {
    className: a.className,
    style: a.style,
    "data-priority": n.priority,
    role: "status",
    tabIndex: b,
    "aria-label": y,
    onClick: S,
    onKeyDown: k,
    children: [w, T]
  }), e[22] = a.className, e[23] = a.style, e[24] = n.priority, e[25] = k, e[26] = w, e[27] = T, e[28] = b, e[29] = y, e[30] = S, e[31] = I) : I = e[31], I;
}
var p_i,
  OUr = L({
    "AgentTranscriptTailStatus.js"() {
      "use strict";

      E(), E_e(), bIa(), Zu(), Jvi(), tL(), p_i = {
        tailStatus: {
          k1xSpc: "ui-78zum5",
          k7Eaqz: "ui-euugli",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-ehausa",
          kGuDYH: "ui-hwpfco",
          kLWn49: "ui-1bcdmom",
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        activatable: {
          kkrTdU: "ui-1ypdohk",
          kMwMTN: "ui-19aaqeu ui-7gh5u8",
          $$css: !0
        },
        cancel: {
          kzQI83: "ui-1c4vz4f",
          kmuXW: "ui-2lah0s",
          kCS8Yb: "ui-dl72j9",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kPef9Z: "ui-1ejq31n",
          kSWEuD: "ui-11pwa6s",
          kfdmCh: "ui-1sy0etr",
          k4WBpm: "ui-1b16gh4",
          kLZC3w: "ui-1b4hy2t",
          k26BEO: "ui-1ws9gjp",
          kL6WhQ: "ui-1tnzt7h",
          kaZRDh: "ui-1pjslub",
          kWkggS: "ui-jbqb8w",
          kMwMTN: "ui-4b2ntj ui-7gh5u8",
          kkrTdU: "ui-1ypdohk",
          kVVagm: "ui-ln7xf2",
          kLWn49: "ui-15bjb6t",
          $$css: !0
        }
      };
    }
  });
import { jsx as _ae, jsxs as FUr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as EIa } from "./react-runtime/react/esm-compiler-runtime-production.js";
function NgS(t) {
  if (t.length <= IIa) return t;
  const e = t.slice(-IIa),
    n = e.indexOf(`
`);
  return `[... earlier setup log output omitted ...]
${n === -1 || n === e.length - 1 ? e : e.slice(n + 1)}`;
}
function m_i(t) {
  const e = EIa(7),
    {
      code: n,
      title: i
    } = t;
  let r;
  e[0] !== i ? (r = _ae(Jt, {
    as: "div",
    color: "secondary",
    size: "sm",
    weight: "medium",
    children: i
  }), e[0] = i, e[1] = r) : r = e[1];
  let s;
  e[2] !== n ? (s = _ae(Pkt, {
    scrollMaxHeight: "6rem",
    showIndentGuides: !1,
    wordWrap: !0,
    children: n
  }), e[2] = n, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = FUr("section", {
    className: "ui-78zum5 ui-dt5ytf ui-11twubx",
    children: [r, s]
  }), e[4] = r, e[5] = s, e[6] = o) : o = e[6], o;
}
function LgS(t) {
  const e = EIa(16),
    {
      hasError: n,
      loading: i,
      vm: r
    } = t,
    s = n ? "Failed to set up environment" : "Set up environment";
  if (!r.installCommand && !r.dockerfileContents) {
    let d;
    return e[0] !== s || e[1] !== i ? (d = _ae(DC, {
      action: s,
      loading: i
    }), e[0] = s, e[1] = i, e[2] = d) : d = e[2], d;
  }
  let o;
  e[3] !== s || e[4] !== i ? (o = _ae(DC, {
    action: s,
    loading: i,
    tone: "dimmed"
  }), e[3] = s, e[4] = i, e[5] = o) : o = e[5];
  let a;
  e[6] !== r.dockerfileContents ? (a = r.dockerfileContents ? _ae(m_i, {
    code: r.dockerfileContents,
    title: "Suggested Dockerfile"
  }) : null, e[6] = r.dockerfileContents, e[7] = a) : a = e[7];
  let l;
  e[8] !== r.installCommand ? (l = r.installCommand ? _ae(m_i, {
    code: r.installCommand,
    title: "Suggested install script"
  }) : null, e[8] = r.installCommand, e[9] = l) : l = e[9];
  let c;
  e[10] !== a || e[11] !== l ? (c = FUr("div", {
    className: "ui-78zum5 ui-dt5ytf ui-ehausa ui-13ly8rp ui-1yxiud8 ui-1xlntvz ui-yab65l",
    children: [a, l]
  }), e[10] = a, e[11] = l, e[12] = c) : c = e[12];
  let u;
  return e[13] !== o || e[14] !== c ? (u = _ae(o0n, {
    defaultExpanded: !0,
    expandable: !1,
    header: o,
    children: c
  }), e[13] = o, e[14] = c, e[15] = u) : u = e[15], u;
}
function OgS(t) {
  switch (t) {
    case "custom":
      return "Custom install override";
    case "cleanSlate":
      return "Clean base image with no install script or existing environment config";
    case "default":
      return "Re-provision from the repo or saved environment config";
  }
}
function FgS(t) {
  const e = EIa(27),
    {
      hasError: n,
      loading: i,
      vm: r
    } = t,
    s = i ? "Replacing environment" : n ? "Failed to replace environment" : "Replaced environment",
    o = r.result;
  if (!(r.mode !== "custom" || !!r.installScript || !!r.dockerfileContents || o.resultCase !== "none" && (!!o.setupLogs || o.resultCase === "failure" && !!o.errorMessage))) {
    let _;
    return e[0] !== s || e[1] !== i ? (_ = _ae(DC, {
      action: s,
      loading: i
    }), e[0] = s, e[1] = i, e[2] = _) : _ = e[2], _;
  }
  let l;
  e[3] !== s || e[4] !== i ? (l = _ae(DC, {
    action: s,
    loading: i,
    tone: "dimmed"
  }), e[3] = s, e[4] = i, e[5] = l) : l = e[5];
  let c;
  e[6] !== r.mode ? (c = r.mode !== "custom" ? FUr("section", {
    className: "ui-78zum5 ui-dt5ytf ui-11twubx",
    children: [_ae(Jt, {
      as: "div",
      color: "secondary",
      size: "sm",
      weight: "medium",
      children: "Environment mode"
    }), _ae(Jt, {
      as: "div",
      color: "secondary",
      size: "sm",
      children: OgS(r.mode)
    })]
  }) : null, e[6] = r.mode, e[7] = c) : c = e[7];
  let u;
  e[8] !== r.dockerfileContents ? (u = r.dockerfileContents ? _ae(m_i, {
    code: r.dockerfileContents,
    title: "Dockerfile"
  }) : null, e[8] = r.dockerfileContents, e[9] = u) : u = e[9];
  let d;
  e[10] !== r.installScript ? (d = r.installScript ? _ae(m_i, {
    code: r.installScript,
    title: "Install script"
  }) : null, e[10] = r.installScript, e[11] = d) : d = e[11];
  let h;
  e[12] !== o.errorMessage || e[13] !== o.resultCase ? (h = o.resultCase === "failure" && o.errorMessage ? _ae(Jt, {
    as: "div",
    color: "red",
    size: "sm",
    children: o.errorMessage
  }) : null, e[12] = o.errorMessage, e[13] = o.resultCase, e[14] = h) : h = e[14];
  let p;
  e[15] !== o.resultCase || e[16] !== o.setupLogs ? (p = o.resultCase !== "none" && o.setupLogs ? _ae(m_i, {
    code: NgS(o.setupLogs),
    title: "Setup logs"
  }) : null, e[15] = o.resultCase, e[16] = o.setupLogs, e[17] = p) : p = e[17];
  let f;
  e[18] !== c || e[19] !== u || e[20] !== d || e[21] !== h || e[22] !== p ? (f = FUr("div", {
    className: "ui-78zum5 ui-dt5ytf ui-ehausa ui-13ly8rp ui-1yxiud8 ui-1xlntvz ui-yab65l",
    children: [c, u, d, h, p]
  }), e[18] = c, e[19] = u, e[20] = d, e[21] = h, e[22] = p, e[23] = f) : f = e[23];
  let g;
  return e[24] !== l || e[25] !== f ? (g = _ae(o0n, {
    defaultExpanded: !0,
    expandable: !1,
    header: l,
    children: f
  }), e[24] = l, e[25] = f, e[26] = g) : g = e[26], g;
}
var IIa,
  BgS = L({
    "EnvironmentToolCallView.js"() {
      "use strict";

      E(), _fi(), Ob(), $vi(), gae(), IIa = 2e4;
    }
  });
import { jsx as Mne, jsxs as f_i, Fragment as UgS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as BUr } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as jgS } from "./react-runtime/react/esm-index-production.js";
function $gS() {
  return yhp.base;
}
function HgS({
  dimmed: t,
  status: e
}) {
  return {
    item: [xIa.base, e === "pending" ? xIa.pending : null],
    label: Shp.base,
    indicator: khp.base,
    content: [g_i.base, e === "in_progress" ? g_i.inProgress : null, t && e === "in_progress" ? g_i.dimmedInProgress : null, e === "completed" || e === "cancelled" ? g_i.finished : null]
  };
}
function WgS() {
  return {
    container: whp.base,
    header: Chp.base,
    headerLeft: Thp.base,
    headerTitle: Ehp.base,
    headerCount: Ihp.base,
    body: xhp.base
  };
}
function vhp(t) {
  switch (t) {
    case "in_progress":
    case "completed":
    case "cancelled":
    case "pending":
      return t;
    default:
      return "pending";
  }
}
function GgS(t) {
  const e = BUr(5),
    {
      status: n
    } = t;
  switch (n) {
    case "in_progress":
      {
        let i;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = Mne($t, {
          name: "arrow-circle-right",
          size: 14,
          color: "secondary"
        }), e[0] = i) : i = e[0], i;
      }
    case "completed":
      {
        let i;
        return e[1] === Symbol.for("react.memo_cache_sentinel") ? (i = Mne($t, {
          name: "check-circle",
          size: 14,
          color: "tertiary"
        }), e[1] = i) : i = e[1], i;
      }
    case "cancelled":
      {
        let i;
        return e[2] === Symbol.for("react.memo_cache_sentinel") ? (i = Mne($t, {
          name: "x-circle",
          size: 14,
          color: "tertiary"
        }), e[2] = i) : i = e[2], i;
      }
    case "pending":
      {
        let i;
        return e[3] === Symbol.for("react.memo_cache_sentinel") ? (i = Mne($t, {
          name: "circle-dashed",
          size: 14,
          color: "quaternary"
        }), e[3] = i) : i = e[3], i;
      }
    default:
      {
        let i;
        return e[4] === Symbol.for("react.memo_cache_sentinel") ? (i = Mne($t, {
          name: "circle-dashed",
          size: 14,
          color: "quaternary"
        }), e[4] = i) : i = e[4], i;
      }
  }
}
function qgS(t) {
  const e = BUr(27),
    {
      todo: n,
      isDimmed: i
    } = t;
  let r, s, o, a, l;
  if (e[0] !== i || e[1] !== n.status) {
    a = vhp(n.status);
    const _ = HgS({
      dimmed: i === !0,
      status: a
    });
    s = yr({
      rootClass: "ui-todo-item",
      stylexStyles: _.item,
      className: pi(a === "pending" && "ui-todo-item--pending", a === "completed" && "ui-todo-item--completed", a === "cancelled" && "ui-todo-item--cancelled", i && "ui-todo-item--dimmed")
    }), o = yn(_.label), r = yn(_.indicator), l = yr({
      rootClass: "ui-todo-item__content",
      stylexStyles: _.content,
      className: a === "in_progress" ? "ui-todo-item__content--in-progress" : void 0
    }), e[0] = i, e[1] = n.status, e[2] = r, e[3] = s, e[4] = o, e[5] = a, e[6] = l;
  } else r = e[2], s = e[3], o = e[4], a = e[5], l = e[6];
  const c = l,
    u = `todo-${n.id}`;
  let d;
  e[7] !== a ? (d = Mne(GgS, {
    status: a
  }), e[7] = a, e[8] = d) : d = e[8];
  let h;
  e[9] !== r.className || e[10] !== r.style || e[11] !== d ? (h = Mne("div", {
    className: r.className,
    style: r.style,
    children: d
  }), e[9] = r.className, e[10] = r.style, e[11] = d, e[12] = h) : h = e[12];
  let p;
  e[13] !== c.className || e[14] !== c.style || e[15] !== n.content ? (p = Mne("span", {
    className: c.className,
    style: c.style,
    children: n.content
  }), e[13] = c.className, e[14] = c.style, e[15] = n.content, e[16] = p) : p = e[16];
  let f;
  e[17] !== o.className || e[18] !== o.style || e[19] !== h || e[20] !== p ? (f = f_i("div", {
    className: o.className,
    style: o.style,
    children: [h, p]
  }), e[17] = o.className, e[18] = o.style, e[19] = h, e[20] = p, e[21] = f) : f = e[21];
  let g;
  return e[22] !== s.className || e[23] !== s.style || e[24] !== u || e[25] !== f ? (g = Mne("li", {
    id: u,
    className: s.className,
    style: s.style,
    children: f
  }), e[22] = s.className, e[23] = s.style, e[24] = u, e[25] = f, e[26] = g) : g = e[26], g;
}
function _hp(t) {
  const e = BUr(10),
    {
      todos: n,
      dimmedTodoIds: i
    } = t;
  if (n.length === 0) return null;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = yr({
    rootClass: "ui-todo-list",
    stylexStyles: $gS()
  }), e[0] = r) : r = e[0];
  const s = r,
    o = s.className,
    a = s.style;
  let l;
  if (e[1] !== i || e[2] !== n) {
    let u;
    e[4] !== i ? (u = d => Mne(qgS, {
      todo: d,
      isDimmed: i?.has(d.id)
    }, d.id), e[4] = i, e[5] = u) : u = e[5], l = n.map(u), e[1] = i, e[2] = n, e[3] = l;
  } else l = e[3];
  let c;
  return e[6] !== s.className || e[7] !== s.style || e[8] !== l ? (c = Mne("ul", {
    className: o,
    style: a,
    children: l
  }), e[6] = s.className, e[7] = s.style, e[8] = l, e[9] = c) : c = e[9], c;
}
function bhp(t) {
  const e = BUr(24),
    {
      todos: n,
      dimmedTodoIds: i,
      defaultExpanded: r
    } = t,
    s = r === void 0 ? !0 : r,
    [o, a] = jgS(s);
  let l, c, u, d, h, p;
  if (e[0] === Symbol.for("react.memo_cache_sentinel")) {
    const P = WgS();
    l = yr({
      rootClass: "ui-todo-list-container",
      stylexStyles: P.container
    }), c = yn(P.header), d = yn(P.headerLeft), h = yr({
      rootClass: "ui-todo-list-header__title",
      stylexStyles: P.headerTitle
    }), u = yn(P.headerCount), p = yn(P.body), e[0] = l, e[1] = c, e[2] = u, e[3] = d, e[4] = h, e[5] = p;
  } else l = e[0], c = e[1], u = e[2], d = e[3], h = e[4], p = e[5];
  const f = p;
  let g;
  e[6] !== n ? (g = n.filter(VgS), e[6] = n, e[7] = g) : g = e[7];
  const _ = g.length;
  let b;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (b = () => {
    a(zgS);
  }, e[8] = b) : b = e[8];
  const y = b;
  if (n.length === 0) return null;
  const S = o ? "chevron-down" : "chevron-right";
  let k;
  e[9] !== S ? (k = Mne($t, {
    name: S,
    size: 12,
    color: "secondary"
  }), e[9] = S, e[10] = k) : k = e[10];
  let w;
  e[11] !== _ || e[12] !== n.length ? (w = _ > 0 ? f_i("span", {
    children: [_, " of ", n.length, " Done"]
  }) : f_i(UgS, {
    children: ["To-dos", " ", Mne("span", {
      className: u.className,
      style: u.style,
      children: n.length
    })]
  }), e[11] = _, e[12] = n.length, e[13] = w) : w = e[13];
  let T;
  e[14] !== k || e[15] !== w ? (T = Mne("button", {
    type: "button",
    className: c.className,
    style: c.style,
    onClick: y,
    children: Mne("div", {
      className: d.className,
      style: d.style,
      children: f_i("div", {
        className: h.className,
        style: h.style,
        children: [k, w]
      })
    })
  }), e[14] = k, e[15] = w, e[16] = T) : T = e[16];
  let I;
  e[17] !== i || e[18] !== o || e[19] !== n ? (I = o && Mne("div", {
    className: f.className,
    style: f.style,
    children: Mne(_hp, {
      todos: n,
      dimmedTodoIds: i
    })
  }), e[17] = i, e[18] = o, e[19] = n, e[20] = I) : I = e[20];
  let A;
  return e[21] !== T || e[22] !== I ? (A = f_i("div", {
    className: l.className,
    style: l.style,
    children: [T, I]
  }), e[21] = T, e[22] = I, e[23] = A) : A = e[23], A;
}
function zgS(t) {
  return !t;
}
function VgS(t) {
  const e = vhp(t.status);
  return e === "completed" || e === "cancelled";
}
var yhp,
  xIa,
  Shp,
  khp,
  g_i,
  whp,
  Chp,
  Thp,
  Ehp,
  Ihp,
  xhp,
  Ahp = L({
    "todo-list.js"() {
      "use strict";

      E(), Za(), rv(), xd(), Zu(), yhp = {
        base: {
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kH6xsr: "ui-3ct3a4",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-1dbef6d",
          $$css: !0
        }
      }, xIa = {
        base: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-1cy8zhl",
          kOIVth: "ui-11twubx",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kKVMdj: "ui-hqbpk2",
          k44tkh: "ui-gyzkii",
          kyAemX: "ui-1yruv16",
          kWV6AL: "ui-1u6ievf",
          $$css: !0
        },
        pending: {
          kMwMTN: "ui-1e4uaio",
          $$css: !0
        }
      }, Shp = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-1cy8zhl",
          kOIVth: "ui-ehausa",
          kkrTdU: "ui-t0e3qv",
          kMwMTN: "ui-19aaqeu",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1t1x2f9",
          $$css: !0
        }
      }, khp = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kzqmXN: "ui-ek66a6",
          kZKoxP: "ui-fflwv",
          $$css: !0
        }
      }, g_i = {
        base: {
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1t1x2f9",
          kfSwDN: "ui-1hx0egp",
          kkrTdU: "ui-1ed109x",
          kGuDYH: "ui-fc7y3v",
          kLWn49: "ui-1yxxptd",
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        inProgress: {
          kMwMTN: "ui-1wd3ewq",
          $$css: !0
        },
        dimmedInProgress: {
          kMwMTN: "ui-1heor9g",
          $$css: !0
        },
        finished: {
          kMnn75: "ui-5lhwog",
          kMwMTN: "ui-1e4uaio",
          $$css: !0
        }
      }, whp = {
        base: {
          kWkggS: "ui-flfp0o",
          kEafiO: "ui-178xt8z",
          kWqL5O: "ui-s1s249",
          kt9PQ7: "ui-so031l",
          kZ1KPB: "ui-e0pwq",
          kPef9Z: "ui-13fuv20",
          kSWEuD: "ui-32b0ac",
          kfdmCh: "ui-1q0q8m5",
          k4WBpm: "ui-19ypqd9",
          kLZC3w: "ui-1w002xl",
          k26BEO: "ui-1ppb01f",
          kL6WhQ: "ui-1g95lbd",
          kaZRDh: "ui-fektcw",
          kB7OPa: "ui-9f619",
          kaIpWk: "ui-1m7fhj7",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          $$css: !0
        }
      }, Chp = {
        base: {
          kysU6D: "ui-jyslct",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kPef9Z: "ui-1ejq31n",
          kSWEuD: "ui-11pwa6s",
          kfdmCh: "ui-1sy0etr",
          k4WBpm: "ui-1b16gh4",
          kWkggS: "ui-jbqb8w",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-1qughib",
          kOIVth: "ui-ehausa",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kB7OPa: "ui-9f619",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-170hpbr",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1jkygx",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1o7kk3e",
          kkrTdU: "ui-1ypdohk",
          k1ekBW: "ui-19991ni",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-1bt1wk1",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          kKX8nH: "ui-1t35e8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          kMwMTN: "ui-1heor9g",
          kSiTet: "ui-1hc1fzr ui-1o7uuvo",
          $$css: !0
        }
      }, Thp = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-pkkfsy",
          kmuXW: "ui-s83m0k",
          ks0D6T: "ui-1cxeki3",
          $$css: !0
        }
      }, Ehp = {
        base: {
          kMwMTN: "ui-19aaqeu",
          kGuDYH: "ui-fc7y3v",
          kLWn49: "ui-1yxxptd",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-pkkfsy",
          $$css: !0
        }
      }, Ihp = {
        base: {
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        }
      }, xhp = {
        base: {
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-10cfkro",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-193t4r6",
          $$css: !0
        }
      };
    }
  });
import { jsx as Rhp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as KgS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function YgS(t) {
  return t === "inProgress" ? "in_progress" : t;
}
function XgS(t) {
  const e = KgS(7),
    {
      hasError: n,
      loading: i,
      vm: r
    } = t;
  if (i || n || !r.todos || r.todos.length === 0) {
    const a = i ? "Reading to-dos" : n ? "Failed to read to-dos" : "Read to-dos";
    let l;
    return e[0] !== i || e[1] !== a ? (l = Rhp(DC, {
      action: a,
      loading: i
    }), e[0] = i, e[1] = a, e[2] = l) : l = e[2], l;
  }
  let s;
  e[3] !== r.todos ? (s = r.todos.map(QgS), e[3] = r.todos, e[4] = s) : s = e[4];
  let o;
  return e[5] !== s ? (o = Rhp(bhp, {
    todos: s
  }), e[5] = s, e[6] = o) : o = e[6], o;
}
function QgS(t) {
  return {
    ...t,
    status: YgS(t.status)
  };
}
var ZgS = L({
  "ReadTodosToolCallView.js"() {
    "use strict";

    E(), gae(), Ahp();
  }
});
import { jsx as BHt, jsxs as Php } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Mhp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as JgS } from "./react-runtime/react/esm-index-production.js";
function Dhp(t) {
  const e = Mhp(10),
    {
      answer: n,
      prompt: i,
      skipped: r
    } = t,
    s = r === void 0 ? !1 : r;
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = [j8.root, RIa.question], e[0] = o) : o = e[0];
  let a;
  e[1] !== i ? (a = BHt(hT, {
    normalized: !0,
    stylexStyles: o,
    children: i
  }), e[1] = i, e[2] = a) : a = e[2];
  let l;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    0: {
      className: "ui-104kibb ui-1gzmk7r ui-1ua5tub ui-b3r6kr ui-1wd3ewq ui-1hx0egp ui-126k92a ui-13faqbe"
    },
    1: {
      className: "ui-104kibb ui-1gzmk7r ui-1ua5tub ui-b3r6kr ui-1hx0egp ui-126k92a ui-13faqbe ui-19aaqeu ui-1k4tb9n"
    }
  }, e[3] = l) : l = e[3];
  const c = l[!!s << 0];
  let u;
  e[4] !== n || e[5] !== c ? (u = BHt("div", {
    ...c,
    children: n
  }), e[4] = n, e[5] = c, e[6] = u) : u = e[6];
  let d;
  return e[7] !== a || e[8] !== u ? (d = Php("div", {
    className: "ui-78zum5 ui-dt5ytf ui-11twubx ui-euugli",
    children: [a, u]
  }), e[7] = a, e[8] = u, e[9] = d) : d = e[9], d;
}
function AIa(t) {
  const e = Mhp(24),
    {
      variant: n,
      items: i,
      skippedQuestionPrompts: r,
      skipTooltip: s
    } = t;
  let o, a, l, c, u, d, h, p, f;
  if (e[0] !== i || e[1] !== s || e[2] !== r || e[3] !== n) {
    f = Symbol.for("react.early_return_sentinel");
    e: {
      const y = n === "skipped" ? (r === void 0 ? [] : r).map(nvS) : i.map(tvS);
      if (y.length === 0) {
        f = null;
        break e;
      }
      a = Bd.Root, d = "agent-transcript-ask-question-card", h = "bubble", p = n === "skipped" ? s : void 0, o = Bd.Content, l = "none", c = RIa.content, u = y.map(evS);
    }
    e[0] = i, e[1] = s, e[2] = r, e[3] = n, e[4] = o, e[5] = a, e[6] = l, e[7] = c, e[8] = u, e[9] = d, e[10] = h, e[11] = p, e[12] = f;
  } else o = e[4], a = e[5], l = e[6], c = e[7], u = e[8], d = e[9], h = e[10], p = e[11], f = e[12];
  if (f !== Symbol.for("react.early_return_sentinel")) return f;
  let g;
  e[13] !== o || e[14] !== l || e[15] !== c || e[16] !== u ? (g = BHt(o, {
    inset: l,
    rootStyle: c,
    children: u
  }), e[13] = o, e[14] = l, e[15] = c, e[16] = u, e[17] = g) : g = e[17];
  let _;
  return e[18] !== a || e[19] !== d || e[20] !== h || e[21] !== p || e[22] !== g ? (_ = BHt(a, {
    dataTestId: d,
    surface: h,
    title: p,
    children: g
  }), e[18] = a, e[19] = d, e[20] = h, e[21] = p, e[22] = g, e[23] = _) : _ = e[23], _;
}
function evS(t, e) {
  return Php(JgS, {
    children: [e > 0 ? BHt(j5e, {
      spacing: "none"
    }) : null, t]
  }, t.key);
}
function tvS(t) {
  return BHt(Dhp, {
    prompt: t.questionPrompt,
    answer: t.selectedAnswers.join(", ")
  }, t.questionPrompt);
}
function nvS(t) {
  return BHt(Dhp, {
    prompt: t,
    skipped: !0,
    answer: "Skipped"
  }, t);
}
var RIa,
  Nhp = L({
    "AgentTranscriptAskQuestionCard.js"() {
      "use strict";

      E(), zz(), $8(), fwe(), Awa(), RIa = {
        content: {
          kLKAdn: "ui-1t8xvyj",
          kpe85a: "ui-1jkygx",
          kGO01o: "ui-2lprc",
          kE3dHu: "ui-1o7kk3e",
          kOIVth: "ui-1oot3zn",
          kGuDYH: "ui-n99oxs",
          $$css: !0
        },
        question: {
          k63SB2: "ui-1yl5bsf",
          kMwMTN: "ui-19aaqeu",
          k7Eaqz: "ui-euugli",
          kHjlTd: "ui-j0a0fe",
          kTgw9: "ui-13faqbe",
          $$css: !0
        }
      };
    }
  });
import { jsx as UUr } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ivS(t) {
  switch (t) {
    case "neutral":
      return KZ.fillColorNeutral;
    case "foreground":
      return KZ.fillColorForeground;
    case "secondary":
      return KZ.fillColorSecondary;
    case "primary":
      return KZ.fillColorPrimary;
    case "yellow":
      return KZ.fillColorYellow;
    case "red":
      return KZ.fillColorRed;
  }
}
function rvS(t) {
  switch (t) {
    case "primary":
      return KZ.segmentColorPrimary;
    case "blue":
      return KZ.segmentColorBlue;
    case "yellow":
      return KZ.segmentColorYellow;
    case "green":
      return KZ.segmentColorGreen;
    case "magenta":
      return KZ.segmentColorMagenta;
    case "red":
      return KZ.segmentColorRed;
    case "cyan":
      return KZ.segmentColorCyan;
    case "orange":
      return KZ.segmentColorOrange;
  }
}
function svS({
  value: t = 0,
  color: e = "primary",
  indeterminate: n = !1,
  segments: i,
  fillStyle: r,
  className: s,
  style: o,
  ref: a,
  variant: l,
  size: c,
  ...u
}) {
  if (i && i.length > 0) {
    const f = i.reduce((S, k) => S + k.value, 0),
      g = Math.min(1, Math.max(0, f)),
      _ = {
        className: "ui-h8yej3 ui-wbbb81 ui-6ikm8r ui-10wlt62 ui-1n2onr6 ui-1bl94mz ui-1cpjm7i ui-1hmns74 ui-2hztxu ui-1y3wzot ui-1682cnc ui-1rmj1tg ui-szcg87 ui-ytzyjz ui-xyica1 ui-78zum5 ui-1qjc9v5 ui-137clkk ui-59yu97 ui-15ozc13"
      };
    let b = 0;
    const y = i.map(S => {
      const k = Math.min(1, Math.max(0, S.value));
      if (k <= 0) return null;
      const w = `${S.color}-${b}-${k}`;
      b += k;
      const T = yn(KZ.segment, rvS(S.color));
      return UUr("div", {
        className: pi("ui-progress-bar-segment", T.className),
        "data-color": S.color,
        style: {
          ...T.style,
          flexGrow: k
        },
        title: S.label
      }, w);
    });
    return UUr(qkn, {
      ref: a,
      ...u,
      value: Math.round(g * 100),
      className: pi("ui-progress", _.className, "ui-progress-bar", "ui-progress-bar--segmented", s),
      style: {
        ..._.style,
        ...o
      },
      children: y
    });
  }
  const d = Math.min(1, Math.max(0, t)),
    h = {
      className: "ui-h8yej3 ui-wbbb81 ui-6ikm8r ui-10wlt62 ui-1n2onr6 ui-1bl94mz ui-1cpjm7i ui-1hmns74 ui-2hztxu ui-1y3wzot ui-1682cnc ui-1rmj1tg ui-szcg87 ui-ytzyjz ui-xyica1"
    },
    p = yn(KZ.fill, n && KZ.fillIndeterminate, ivS(e), r);
  return UUr(qkn, {
    ref: a,
    ...u,
    value: n ? null : Math.round(d * 100),
    "data-color": e,
    "aria-busy": n || void 0,
    className: pi("ui-progress", h.className, "ui-progress-bar", n && "ui-progress-bar--indeterminate", s),
    style: {
      ...h.style,
      ...o
    },
    children: UUr(q0a, {
      className: pi("ui-progress-bar-fill", p.className),
      style: n ? p.style : {
        ...p.style,
        width: "100%",
        transform: `translateX(${(d - 1) * 100}%)`
      }
    })
  });
}
var KZ,
  ovS = L({
    "ProgressBar.js"() {
      "use strict";

      E(), Za(), rv(), G0a(), $nS(), KZ = {
        fill: {
          kVAEAm: "ui-10l6tqk",
          kY2c9j: "ui-1vjfegm",
          k87sOh: "ui-13vifvy",
          kLqNvP: "ui-1o0tod",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-5yr21d",
          kaIpWk: "ui-1bl94mz",
          k1ekBW: "ui-11xpdln ui-4wkmsb",
          kIyJzY: "ui-1bqoo3p",
          kAMwcw: "ui-6tor67",
          k6sLGO: "ui-1so62im",
          $$css: !0
        },
        fillIndeterminate: {
          kzqmXN: "ui-1bm8l82 ui-ie2s74",
          k1ekBW: "ui-13b0p5u",
          kIyJzY: "ui-1mq3mr6",
          kAMwcw: "ui-wji4o3",
          k6sLGO: "ui-1n5prqt",
          kKVMdj: "ui-nyt1tc ui-1aquc0h",
          k44tkh: "ui-1bg3qbz",
          kyAemX: "ui-12y52ut",
          ko0y90: "ui-a4qsjk",
          kSiTet: "ui-fp8ul4",
          $$css: !0
        },
        fillColorNeutral: {
          kWkggS: "ui-196v5v7",
          $$css: !0
        },
        fillColorForeground: {
          kWkggS: "ui-mak4db",
          $$css: !0
        },
        fillColorSecondary: {
          kWkggS: "ui-12h2ipy",
          $$css: !0
        },
        fillColorPrimary: {
          kWkggS: "ui-1gxx7xa",
          $$css: !0
        },
        fillColorYellow: {
          kWkggS: "ui-4bbodi",
          $$css: !0
        },
        fillColorRed: {
          kWkggS: "ui-16kho9k",
          $$css: !0
        },
        segment: {
          kVAEAm: "ui-1n2onr6",
          kZKoxP: "ui-5yr21d",
          kaIpWk: "ui-13isjzs",
          kmuXW: "ui-2lah0s",
          kCS8Yb: "ui-1r8uery",
          k1ekBW: "ui-16wom5 ui-4wkmsb",
          kIyJzY: "ui-1bqoo3p",
          kAMwcw: "ui-6tor67",
          k6sLGO: "ui-td9dk2",
          $$css: !0
        },
        segmentColorPrimary: {
          kWkggS: "ui-1gxx7xa",
          $$css: !0
        },
        segmentColorBlue: {
          kWkggS: "ui-1umq2ss",
          $$css: !0
        },
        segmentColorYellow: {
          kWkggS: "ui-kl83d3",
          $$css: !0
        },
        segmentColorGreen: {
          kWkggS: "ui-5hnh3p",
          $$css: !0
        },
        segmentColorMagenta: {
          kWkggS: "ui-15l5r52",
          $$css: !0
        },
        segmentColorRed: {
          kWkggS: "ui-16kho9k",
          $$css: !0
        },
        segmentColorCyan: {
          kWkggS: "ui-nqskf",
          $$css: !0
        },
        segmentColorOrange: {
          kWkggS: "ui-1402xq3",
          $$css: !0
        }
      };
    }
  });
import { jsx as D0t, jsxs as avS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as jUr } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Lhp(t) {
  const e = jUr(31),
    {
      color: n,
      radius: i,
      value: r
    } = t,
    s = n ?? Aoe["--cursor-text-secondary"],
    o = i + 1,
    a = i - Bhp,
    l = o * 2 + PIa + 2,
    c = l / 2,
    u = (r * 360 - 90) * (Math.PI / 180),
    d = c + a * Math.cos(u),
    h = c + a * Math.sin(u),
    p = r > .5 ? 1 : 0,
    f = `M ${c} ${c} L ${c} ${c - a} A ${a} ${a} 0 ${p} 1 ${d} ${h} Z`;
  let g, _, b, y, S, k, w, T;
  e[0] !== l || e[1] !== r ? (g = {
    className: "ui-1lliihq ui-2lah0s"
  }, _ = l, b = l, y = `0 0 ${l} ${l}`, S = "true", k = "", w = r, T = pi("ui-progress-pie-svg", g.className), e[0] = l, e[1] = r, e[2] = g, e[3] = _, e[4] = b, e[5] = y, e[6] = S, e[7] = k, e[8] = w, e[9] = T) : (g = e[2], _ = e[3], b = e[4], y = e[5], S = e[6], k = e[7], w = e[8], T = e[9]);
  const I = `color-mix(in srgb, ${s} 60%, transparent)`;
  let A;
  e[10] !== c || e[11] !== o || e[12] !== I ? (A = D0t("circle", {
    cx: c,
    cy: c,
    r: o,
    fill: "none",
    stroke: I,
    strokeWidth: PIa
  }), e[10] = c, e[11] = o, e[12] = I, e[13] = A) : A = e[13];
  let P;
  e[14] !== c || e[15] !== s || e[16] !== r || e[17] !== f || e[18] !== a ? (P = r >= 1 ? D0t("circle", {
    cx: c,
    cy: c,
    r: a,
    fill: s
  }) : r > 0 ? D0t("path", {
    d: f,
    fill: s
  }) : null, e[14] = c, e[15] = s, e[16] = r, e[17] = f, e[18] = a, e[19] = P) : P = e[19];
  let M;
  return e[20] !== g.style || e[21] !== _ || e[22] !== P || e[23] !== b || e[24] !== y || e[25] !== S || e[26] !== k || e[27] !== w || e[28] !== T || e[29] !== A ? (M = avS("svg", {
    width: _,
    height: b,
    viewBox: y,
    "aria-hidden": S,
    "data-progress-pie-visual": k,
    "data-progress-value": w,
    className: T,
    style: g.style,
    children: [A, P]
  }), e[20] = g.style, e[21] = _, e[22] = P, e[23] = b, e[24] = y, e[25] = S, e[26] = k, e[27] = w, e[28] = T, e[29] = A, e[30] = M) : M = e[30], M;
}
function Ohp(t) {
  const e = jUr(35);
  let n, i, r, s, o, a, l;
  e[0] !== t ? ({
    value: a,
    radius: l,
    color: i,
    className: n,
    style: o,
    ref: r,
    ...s
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7]);
  const c = a === void 0 ? 0 : a,
    u = l === void 0 ? 5 : l,
    d = Math.min(1, Math.max(0, c));
  let h, p, f, g, _, b;
  e[8] !== d || e[9] !== n || e[10] !== r || e[11] !== s ? (p = {
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s"
  }, h = qkn, f = r, g = s, e[18] !== d ? (_ = Math.round(d * 100), e[18] = d, e[19] = _) : _ = e[19], b = pi("ui-progress", p.className, "ui-progress-pie", n), e[8] = d, e[9] = n, e[10] = r, e[11] = s, e[12] = h, e[13] = p, e[14] = f, e[15] = g, e[16] = _, e[17] = b) : (h = e[12], p = e[13], f = e[14], g = e[15], _ = e[16], b = e[17]);
  let y;
  e[20] !== p.style || e[21] !== o ? (y = {
    ...p.style,
    ...o
  }, e[20] = p.style, e[21] = o, e[22] = y) : y = e[22];
  let S;
  e[23] !== d || e[24] !== i || e[25] !== u ? (S = D0t(Lhp, {
    color: i,
    radius: u,
    value: d
  }), e[23] = d, e[24] = i, e[25] = u, e[26] = S) : S = e[26];
  let k;
  return e[27] !== h || e[28] !== f || e[29] !== g || e[30] !== _ || e[31] !== b || e[32] !== y || e[33] !== S ? (k = D0t(h, {
    ref: f,
    ...g,
    value: _,
    className: b,
    style: y,
    children: S
  }), e[27] = h, e[28] = f, e[29] = g, e[30] = _, e[31] = b, e[32] = y, e[33] = S, e[34] = k) : k = e[34], k;
}