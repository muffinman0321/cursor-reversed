function qMC(t) {
  const e = sUi(35),
    {
      entry: n
    } = t;
  let i;
  e[0] !== n.lifecycle ? (i = HMC(n.lifecycle), e[0] = n.lifecycle, e[1] = i) : i = e[1];
  const r = i;
  let s;
  e[2] !== n.connectionState ? (s = WMC(n.connectionState), e[2] = n.connectionState, e[3] = s) : s = e[3];
  const o = s;
  let a;
  e[4] !== r.label || e[5] !== r.pillColor ? (a = c0(DD, {
    color: r.pillColor,
    size: "sm",
    variant: "filled",
    children: r.label
  }), e[4] = r.label, e[5] = r.pillColor, e[6] = a) : a = e[6];
  let l;
  e[7] !== n.displayName ? (l = c0(Jt, {
    as: "span",
    size: "sm",
    truncate: !0,
    weight: "medium",
    children: n.displayName
  }), e[7] = n.displayName, e[8] = l) : l = e[8];
  let c;
  e[9] !== n.isSelected ? (c = n.isSelected ? c0(DD, {
    color: "cyan",
    size: "sm",
    variant: "filled",
    children: "SELECTED"
  }) : null, e[9] = n.isSelected, e[10] = c) : c = e[10];
  let u;
  e[11] !== l || e[12] !== c ? (u = bee("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-ehausa glass-euugli",
    children: [l, c]
  }), e[11] = l, e[12] = c, e[13] = u) : u = e[13];
  let d;
  e[14] !== a || e[15] !== u ? (d = c0(QW.Header, {
    trailing: a,
    children: u
  }), e[14] = a, e[15] = u, e[16] = d) : d = e[16];
  let h;
  e[17] !== n.workspaceId ? (h = c0(UPt, {
    label: "Workspace",
    children: c0(Jt, {
      as: "span",
      color: "primary",
      size: "xs",
      title: n.workspaceId,
      truncate: !0,
      variant: "code",
      children: n.workspaceId
    })
  }), e[17] = n.workspaceId, e[18] = h) : h = e[18];
  let p;
  e[19] !== o.label || e[20] !== o.pillColor ? (p = c0(UPt, {
    label: "Connection",
    children: c0(DD, {
      color: o.pillColor,
      size: "sm",
      variant: "filled",
      children: o.label
    })
  }), e[19] = o.label, e[20] = o.pillColor, e[21] = p) : p = e[21];
  const f = n.agentCount > 0 ? "primary" : "tertiary";
  let g;
  e[22] !== n.agentCount || e[23] !== f ? (g = c0(UPt, {
    label: "Refs",
    children: c0(Jt, {
      as: "span",
      color: f,
      size: "xs",
      title: "Active workspace references",
      children: n.agentCount
    })
  }), e[22] = n.agentCount, e[23] = f, e[24] = g) : g = e[24];
  let _;
  e[25] !== n.lifecycle ? (_ = n.lifecycle !== void 0 && n.lifecycle.processParticipants.length > 0 ? c0(UPt, {
    label: "Participants",
    children: c0(Jt, {
      as: "span",
      color: "secondary",
      size: "xs",
      children: n.lifecycle.processParticipants.join(", ")
    })
  }) : null, e[25] = n.lifecycle, e[26] = _) : _ = e[26];
  let b;
  e[27] !== g || e[28] !== _ || e[29] !== h || e[30] !== p ? (b = c0(QW.Content, {
    children: bee("div", {
      className: "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-uve7l6 glass-1yxiud8 glass-1xlntvz glass-yab65l",
      children: [h, p, g, _]
    })
  }), e[27] = g, e[28] = _, e[29] = h, e[30] = p, e[31] = b) : b = e[31];
  let y;
  return e[32] !== b || e[33] !== d ? (y = bee(QW.Root, {
    open: "always",
    size: "base",
    variant: "default",
    children: [d, b]
  }), e[32] = b, e[33] = d, e[34] = y) : y = e[34], y;
}
function zMC(t) {
  const e = sUi(27),
    {
      diagnostics: n,
      retainedAfterClose: i,
      retentionReadAtMs: r
    } = t;
  let s;
  e[0] !== n.workspaces ? (s = n.workspaces.reduce(YMC, 0), e[0] = n.workspaces, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== n.totalCount ? (a = bee(Jt, {
    color: "secondary",
    size: "sm",
    children: ["Workspaces:", " ", c0(Jt, {
      as: "span",
      color: "primary",
      size: "sm",
      weight: "medium",
      children: n.totalCount
    })]
  }), e[2] = n.totalCount, e[3] = a) : a = e[3];
  let l;
  e[4] !== n.pendingOpenWorkspaceIds.length ? (l = bee(Jt, {
    color: "secondary",
    size: "sm",
    children: ["Pending Opens:", " ", c0(Jt, {
      as: "span",
      color: "primary",
      size: "sm",
      weight: "medium",
      children: n.pendingOpenWorkspaceIds.length
    })]
  }), e[4] = n.pendingOpenWorkspaceIds.length, e[5] = l) : l = e[5];
  let c;
  e[6] !== o ? (c = bee(Jt, {
    color: "secondary",
    size: "sm",
    children: ["Refs:", " ", c0(Jt, {
      as: "span",
      color: "primary",
      size: "sm",
      weight: "medium",
      children: o
    })]
  }), e[6] = o, e[7] = c) : c = e[7];
  let u;
  e[8] !== i ? (u = i !== void 0 ? bee(Jt, {
    color: "secondary",
    size: "sm",
    children: ["Retained:", " ", c0(Jt, {
      as: "span",
      color: i.length > 0 ? "red" : "primary",
      size: "sm",
      weight: "medium",
      children: i.length
    })]
  }) : null, e[8] = i, e[9] = u) : u = e[9];
  let d;
  e[10] !== a || e[11] !== l || e[12] !== c || e[13] !== u ? (d = bee("div", {
    className: "glass-78zum5 glass-1a02dak glass-1m87ff3",
    children: [a, l, c, u]
  }), e[10] = a, e[11] = l, e[12] = c, e[13] = u, e[14] = d) : d = e[14];
  let h;
  e[15] !== n.workspaces ? (h = n.workspaces.length > 0 ? c0("div", {
    className: "glass-78zum5 glass-dt5ytf glass-ehausa",
    children: n.workspaces.map(KMC)
  }) : c0(Jt, {
    className: "glass-1k4tb9n",
    color: "secondary",
    size: "sm",
    children: "No workspaces currently open."
  }), e[15] = n.workspaces, e[16] = h) : h = e[16];
  let p;
  e[17] !== n.pendingOpenWorkspaceIds ? (p = n.pendingOpenWorkspaceIds.length > 0 ? bee("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx",
    children: [c0(Jt, {
      color: "primary",
      size: "sm",
      weight: "medium",
      children: "Pending Opens"
    }), n.pendingOpenWorkspaceIds.map(VMC)]
  }) : null, e[17] = n.pendingOpenWorkspaceIds, e[18] = p) : p = e[18];
  let f;
  e[19] !== i || e[20] !== r ? (f = i !== void 0 ? bee("div", {
    className: "glass-78zum5 glass-dt5ytf glass-ehausa",
    children: [c0(Jt, {
      color: "primary",
      size: "sm",
      weight: "medium",
      children: "Retained After Close"
    }), c0(Jt, {
      color: "tertiary",
      size: "xs",
      children: "Closed workspaces whose service container is still not garbage collected 45s after close \u2014 likely leaks."
    }), i.length > 0 ? c0("div", {
      className: "glass-78zum5 glass-dt5ytf glass-ehausa",
      children: i.map(_ => c0(GMC, {
        generation: _,
        nowMs: r
      }, _.generationId))
    }) : c0(Jt, {
      className: "glass-1k4tb9n",
      color: "secondary",
      size: "sm",
      children: "No containers retained after close."
    })]
  }) : null, e[19] = i, e[20] = r, e[21] = f) : f = e[21];
  let g;
  return e[22] !== d || e[23] !== h || e[24] !== p || e[25] !== f ? (g = bee("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1jlwbde",
    children: [d, h, p, f]
  }), e[22] = d, e[23] = h, e[24] = p, e[25] = f, e[26] = g) : g = e[26], g;
}
function VMC(t) {
  return c0(Jt, {
    as: "div",
    color: "secondary",
    size: "xs",
    variant: "code",
    children: t
  }, t);
}
function KMC(t) {
  return c0(qMC, {
    entry: t
  }, t.workspaceId);
}
function YMC(t, e) {
  return t + e.agentCount;
}
function XMC(t) {
  const e = sUi(33),
    {
      workspaceCollectionService: n,
      onClose: i
    } = t;
  let r;
  e[0] !== n ? (r = () => n.getDiagnostics(), e[0] = n, e[1] = r) : r = e[1];
  const [s, o] = u_c(r);
  let a;
  e[2] !== n ? (a = () => ({
    readAtMs: Date.now(),
    diagnostics: c_c(n)
  }), e[2] = n, e[3] = a) : a = e[3];
  const [l, c] = u_c(a);
  let u, d;
  e[4] !== n ? (u = () => {
    const H = () => {
        o(n.getDiagnostics()), c({
          readAtMs: Date.now(),
          diagnostics: c_c(n)
        });
      },
      W = n.onDidChangeDiagnostics(H),
      z = setInterval(H, 2e3);
    return H(), () => {
      W.dispose(), clearInterval(z);
    };
  }, d = [n], e[4] = n, e[5] = u, e[6] = d) : (u = e[5], d = e[6]), Kl_(u, d);
  const h = Yl_(null);
  let p;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    right: 16,
    bottom: 40
  }, e[7] = p) : p = e[7];
  const [f, g] = u_c(p),
    _ = Yl_(null);
  let b;
  e[8] !== f.bottom || e[9] !== f.right ? (b = H => {
    !(H.target instanceof HTMLElement) || H.target.closest("button") || (H.preventDefault(), _.current = {
      startX: H.clientX,
      startY: H.clientY,
      originRight: f.right,
      originBottom: f.bottom
    }, H.target.setPointerCapture(H.pointerId));
  }, e[8] = f.bottom, e[9] = f.right, e[10] = b) : b = e[10];
  const y = b;
  let S;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (S = H => {
    if (!_.current) return;
    const W = H.clientX - _.current.startX,
      z = H.clientY - _.current.startY;
    g({
      right: _.current.originRight - W,
      bottom: _.current.originBottom - z
    });
  }, e[11] = S) : S = e[11];
  const k = S;
  let w;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (w = () => {
    _.current = null;
  }, e[12] = w) : w = e[12];
  const T = w;
  let I, A;
  e[13] !== i ? (A = () => {
    const H = W => {
      W.key === "Escape" && i();
    };
    return Ut.addEventListener("keydown", H), () => Ut.removeEventListener("keydown", H);
  }, I = [i], e[13] = i, e[14] = I, e[15] = A) : (I = e[14], A = e[15]), Kl_(A, I);
  let P;
  e[16] !== f.bottom || e[17] !== f.right ? (P = {
    right: f.right,
    bottom: f.bottom
  }, e[16] = f.bottom, e[17] = f.right, e[18] = P) : P = e[18];
  let M;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (M = bee("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-ehausa glass-euugli",
    children: [c0($t, {
      "aria-hidden": !0,
      color: "secondary",
      name: "pulse",
      size: "lg",
      variant: "outline"
    }), c0(Jt, {
      as: "h2",
      size: "sm",
      weight: "semibold",
      children: "Workspace Diagnostics"
    })]
  }), e[19] = M) : M = e[19];
  let N;
  e[20] !== i ? (N = bee("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-ehausa glass-1qughib",
    children: [M, c0(co, {
      "aria-label": "Close",
      icon: "close",
      onClick: i,
      size: "sm",
      rounded: !0,
      variant: "secondary"
    })]
  }), e[20] = i, e[21] = N) : N = e[21];
  let O;
  e[22] !== y || e[23] !== N ? (O = c0("div", {
    className: "glass-1pxfl9f glass-1q0q8m5 glass-so031l glass-1jm3nie glass-ch2mbi glass-1t8xvyj glass-10cfkro glass-usxwy5 glass-193t4r6 glass-87ps6o",
    onPointerDown: y,
    onPointerMove: k,
    onPointerUp: T,
    children: N
  }), e[22] = y, e[23] = N, e[24] = O) : O = e[24];
  const U = l.diagnostics?.retainedAfterClose;
  let j;
  e[25] !== s || e[26] !== l.readAtMs || e[27] !== U ? (j = c0(Uf, {
    className: "glass-1t1x2f9 glass-1iyjqo2 glass-s83m0k glass-2lwn1j",
    maxHeight: "100%",
    children: c0("div", {
      className: "glass-1t8xvyj glass-10cfkro glass-usxwy5 glass-193t4r6",
      children: c0(zMC, {
        diagnostics: s,
        retainedAfterClose: U,
        retentionReadAtMs: l.readAtMs
      })
    })
  }), e[25] = s, e[26] = l.readAtMs, e[27] = U, e[28] = j) : j = e[28];
  let $;
  return e[29] !== P || e[30] !== O || e[31] !== j ? ($ = bee("div", {
    className: "glass-1ua6jya glass-i1rnbt glass-13fuv20 glass-178xt8z glass-p69pjy glass-32b0ac glass-s1s249 glass-1pxfl9f glass-1q0q8m5 glass-so031l glass-198wb24 glass-19ypqd9 glass-e0pwq glass-1m7fhj7 glass-1nmu5na glass-78zum5 glass-dt5ytf glass-12f24lm glass-6ikm8r glass-10wlt62 glass-ixxii4 glass-ht4xr3 glass-a9119d",
    "data-component": "glass-diagnostics-panel",
    ref: h,
    style: P,
    children: [O, j]
  }), e[29] = P, e[30] = O, e[31] = j, e[32] = $) : $ = e[32], $;
}
var QMC = L({
    "glass-diagnostics-modal.react.js"() {
      "use strict";

      E(), Rt(), Ns(), Vl_();
    }
  }),
  Xl_ = {};
fa(Xl_, {
  BuyCreditsSession: () => tDC
});
import { c as ZMC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { use as JMC, useEffect as Ql_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as eDC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function tDC(t) {
  const e = ZMC(21),
    {
      prepaidClient: n,
      CursorTopUpModal: i,
      onClose: r,
      onReadyChange: s
    } = t,
    o = Qe(LG),
    a = ure(),
    l = JMC(n),
    c = l !== void 0;
  let u, d;
  e[0] !== c || e[1] !== s ? (u = () => {
    if (c) return s?.(!0), () => {
      s?.(!1);
    };
  }, d = [c, s], e[0] = c, e[1] = s, e[2] = u, e[3] = d) : (u = e[2], d = e[3]), Ql_(u, d);
  let h;
  e[4] !== o ? (h = k => {
    o.openBillingEdgeUrl(k);
  }, e[4] = o, e[5] = h) : h = e[5];
  const p = h;
  let f;
  e[6] !== r ? (f = k => {
    k || r();
  }, e[6] = r, e[7] = f) : f = e[7];
  const g = f;
  let _, b;
  if (e[8] !== o || e[9] !== r ? (_ = () => {
    const k = o.onDidPurchaseCredits(() => {
      r();
    });
    return () => {
      k.dispose();
    };
  }, b = [o, r], e[8] = o, e[9] = r, e[10] = _, e[11] = b) : (_ = e[10], b = e[11]), Ql_(_, b), l === void 0) return null;
  let y;
  e[12] !== o ? (y = o.billingDashboardUrl(), e[12] = o, e[13] = y) : y = e[13];
  let S;
  return e[14] !== i || e[15] !== g || e[16] !== p || e[17] !== l || e[18] !== y || e[19] !== a ? (S = eDC(i, {
    onOpenChange: g,
    onOpenUrl: p,
    open: !0,
    prepaidClient: l,
    returnUrl: y,
    themeType: a
  }), e[14] = i, e[15] = g, e[16] = p, e[17] = l, e[18] = y, e[19] = a, e[20] = S) : S = e[20], S;
}
var nDC = L({
  "buy-credits-session.react.js"() {
    "use strict";

    E(), LV(), X$(), Yn();
  }
});
import { c as UFs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { lazy as iDC, Suspense as rDC, useEffect as Zl_, useState as jFs } from "./react-runtime/react/esm-index-production.js";
import { createPortal as sDC } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as jPt } from "./react-runtime/react/esm-jsx-runtime-production.js";
async function oDC() {
  const [t, e] = await Promise.all([Promise.resolve().then(() => (nDC(), Xl_)), import("./workbench.xai-commerce-prepaid.js")]);
  return {
    default: i => {
      const r = UFs(2);
      let s;
      return r[0] !== i ? (s = jPt(t.BuyCreditsSession, {
        ...i,
        CursorTopUpModal: e.CursorTopUpModal
      }), r[0] = i, r[1] = s) : s = r[1], s;
    }
  };
}
function aDC(t) {
  const e = UFs(4),
    {
      open: n,
      agentWorkspace: i,
      onClose: r,
      onReadyChange: s
    } = t;
  if (!n) return null;
  let o;
  return e[0] !== i || e[1] !== r || e[2] !== s ? (o = jPt(lDC, {
    agentWorkspace: i,
    onClose: r,
    onReadyChange: s
  }), e[0] = i, e[1] = r, e[2] = s, e[3] = o) : o = e[3], o;
}
function lDC(t) {
  const e = UFs(21),
    {
      agentWorkspace: n,
      onClose: i,
      onReadyChange: r
    } = t,
    s = Qe(LG),
    [o] = jFs(hDC);
  let a;
  e[0] !== s ? (a = () => s.getPrepaidClient().then(dDC, uDC), e[0] = s, e[1] = a) : a = e[1];
  const [l] = jFs(a),
    [c, u] = jFs(!1);
  let d, h;
  e[2] !== l ? (d = () => {
    let A = !0;
    return l.then(P => {
      A && P === void 0 && u(!0);
    }, cDC), () => {
      A = !1;
    };
  }, h = [l], e[2] = l, e[3] = d, e[4] = h) : (d = e[3], h = e[4]), Zl_(d, h);
  const p = eL(),
    {
      portalLayerStyles: f
    } = Zj("modal", !0),
    [g, _] = jFs(!1);
  let b;
  e[5] !== r ? (b = A => {
    _(A), r?.(A);
  }, e[5] = r, e[6] = b) : b = e[6];
  const y = b,
    S = g ? "Escape" : void 0;
  let k;
  e[7] !== o || e[8] !== n || e[9] !== y || e[10] !== i || e[11] !== l || e[12] !== c ? (k = c ? jPt(Jl_, {
    agentWorkspace: n,
    onClose: i
  }) : jPt(UJ, {
    boundaryName: "BuyCreditsModal",
    fallback: () => jPt(Jl_, {
      agentWorkspace: n,
      onClose: i
    }),
    children: jPt(rDC, {
      fallback: null,
      children: jPt(o, {
        onClose: i,
        onReadyChange: y,
        prepaidClient: l
      })
    })
  }), e[7] = o, e[8] = n, e[9] = y, e[10] = i, e[11] = l, e[12] = c, e[13] = k) : k = e[13];
  let w;
  e[14] !== f || e[15] !== S || e[16] !== k ? (w = jPt("div", {
    "data-block-global-shortcuts": S,
    "data-component": "buy-credits-modal",
    style: f,
    children: k
  }), e[14] = f, e[15] = S, e[16] = k, e[17] = w) : w = e[17];
  const T = w;
  let I;
  return e[18] !== T || e[19] !== p ? (I = p === null ? T : sDC(T, p), e[18] = T, e[19] = p, e[20] = I) : I = e[20], I;
}
function cDC() {}
function uDC(t) {
  if (!(t instanceof rvs)) throw t;
}
function dDC(t) {
  return t;
}
function hDC() {
  return iDC(oDC);
}
function Jl_(t) {
  const e = UFs(5),
    {
      agentWorkspace: n,
      onClose: i
    } = t,
    r = Qe(LG),
    s = $y(n, el);
  let o, a;
  return e[0] !== r || e[1] !== s || e[2] !== i ? (o = () => {
    s?.notify({
      id: lm.unifiedSkuBuyCreditsUnavailable,
      severity: ii.Warning,
      message: tc_,
      toastDescription: nc_,
      toastDurationMs: ec_,
      closeNotificationOnToastDismiss: !0,
      actions: {
        primary: [Cf({
          id: "glass.unifiedSkuBilling.buyCreditsUnavailable.openBilling",
          label: "Open billing settings",
          run: () => r.openBillingDashboard()
        })]
      }
    }), i();
  }, a = [r, s, i], e[0] = r, e[1] = s, e[2] = i, e[3] = o, e[4] = a) : (o = e[3], a = e[4]), Zl_(o, a), null;
}
var ec_,
  tc_,
  nc_,
  pDC = L({
    "buy-credits-modal.react.js"() {
      "use strict";

      E(), Rt(), gu(), LV(), Gzf(), Yn(), xc(), dy(), Jbe(), ec_ = 1e4, tc_ = "Buy credits unavailable", nc_ = "Credits can't be purchased here right now. You can add credits from the billing settings instead.";
    }
  });
import { c as $Fs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as HFs, useSyncExternalStore as mDC } from "./react-runtime/react/esm-index-production.js";
import { jsx as WFs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ic_() {
  const t = $Fs(4),
    e = Qe(Nw);
  let n;
  t[0] !== e ? (n = o => e.subscribe(o), t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  t[2] !== e ? (r = () => e.isOpen("buy-credits") ? e.getProps("buy-credits") ?? null : null, t[2] = e, t[3] = r) : r = t[3];
  const s = r;
  return mDC(i, s, s);
}
function rc_(t) {
  t.notify({
    id: lm.unifiedSkuCreditsPurchased,
    severity: ii.Success,
    message: oc_,
    toastDescription: ac_,
    toastDurationMs: sc_,
    closeNotificationOnToastDismiss: !0,
    actions: {
      primary: [Cf({
        id: "glass.unifiedSkuBilling.creditsPurchased.gotIt",
        label: "Got it",
        run: () => {}
      })]
    }
  });
}
function fDC() {
  const t = $Fs(2),
    e = ic_();
  let n;
  return t[0] !== e ? (n = e === null ? null : WFs(UJ, {
    boundaryName: "BuyCreditsModalHost",
    fallback: gDC,
    children: WFs(_DC, {
      ...e
    })
  }), t[0] = e, t[1] = n) : n = t[1], n;
}
function gDC() {
  return WFs(vDC, {});
}
function vDC() {
  const t = $Fs(3),
    e = Qe(Nw);
  let n, i;
  return t[0] !== e ? (n = () => {
    e.closeModal("buy-credits");
  }, i = [e], t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]), HFs(n, i), null;
}
function _DC(t) {
  const e = $Fs(21),
    {
      agentWorkspace: n
    } = t,
    i = Qe(Nw),
    r = Qe(LG),
    s = jh(i0),
    o = jh(ts),
    a = $y(n, el);
  let l, c;
  e[0] !== n || e[1] !== i || e[2] !== s ? (l = () => {
    if (s === void 0) return;
    const S = n.workspaceIdentifier.id,
      k = () => s.getMaterializedWorkspaceIdentifiers().some(A => A.id === S);
    if (!k()) {
      i.closeModal("buy-credits");
      return;
    }
    let w = !1,
      T;
    s.createWorkspaceReference(n.workspaceIdentifier, Oc.Uri).then(A => {
      if (w) {
        A.dispose();
        return;
      }
      if (A.object !== n) {
        A.dispose(), i.closeModal("buy-credits");
        return;
      }
      T = A;
    }, () => {
      w || i.closeModal("buy-credits");
    });
    const I = s.onDidChangeMaterializedWorkspaceIdentifiers(() => {
      k() || i.closeModal("buy-credits");
    });
    return () => {
      w = !0, I.dispose(), T?.dispose();
    };
  }, c = [n, i, s], e[0] = n, e[1] = i, e[2] = s, e[3] = l, e[4] = c) : (l = e[3], c = e[4]), HFs(l, c);
  let u, d;
  e[5] !== o || e[6] !== i ? (u = () => {
    if (o === void 0) return;
    const S = o.getCurrentAuthId(),
      k = () => {
        o.getCurrentAuthId() !== S && i.closeModal("buy-credits");
      };
    return o.addLoginChangedListener(k), () => {
      o.removeLoginChangedListener(k);
    };
  }, d = [o, i], e[5] = o, e[6] = i, e[7] = u, e[8] = d) : (u = e[7], d = e[8]), HFs(u, d);
  let h, p;
  e[9] !== r || e[10] !== a ? (h = () => {
    const S = r.registerBuyCreditsOpener({
      open: bDC,
      creditsPurchased: a === void 0 ? void 0 : () => rc_(a)
    });
    return S.activate(), () => {
      S.dispose();
    };
  }, p = [r, a], e[9] = r, e[10] = a, e[11] = h, e[12] = p) : (h = e[11], p = e[12]), HFs(h, p);
  let f;
  e[13] !== i ? (f = () => {
    i.closeModal("buy-credits");
  }, e[13] = i, e[14] = f) : f = e[14];
  const g = f;
  let _;
  e[15] !== i ? (_ = S => {
    i.updateModalProps("buy-credits", {
      ready: S
    });
  }, e[15] = i, e[16] = _) : _ = e[16];
  const b = _;
  let y;
  return e[17] !== n || e[18] !== g || e[19] !== b ? (y = WFs(aDC, {
    agentWorkspace: n,
    onClose: g,
    onReadyChange: b,
    open: !0
  }), e[17] = n, e[18] = g, e[19] = b, e[20] = y) : y = e[20], y;
}
function bDC() {}
var sc_,
  oc_,
  ac_,
  lc_ = L({
    "buy-credits-modal-host.react.js"() {
      "use strict";

      E(), gu(), LV(), Rs(), zd(), Yn(), kce(), xc(), dy(), Jbe(), pDC(), sc_ = 8e3, oc_ = "You're all set", ac_ = "Your account has been updated and you can continue working.";
    }
  });
import { c as cc_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as h_c, useRef as p_c, useState as oUi } from "./react-runtime/react/esm-index-production.js";
import { jsx as j2, jsxs as J$ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function yDC(t) {
  return t <= 0 ? "Unknown" : new Date(t).toLocaleString();
}
function SDC(t, e) {
  const n = e.toLowerCase(),
    i = t.parsedPayload;
  return t.workspaceCacheKey.toLowerCase().includes(n) || t.rawPayload.toLowerCase().includes(n) || (i?.remoteAuthority.toLowerCase().includes(n) ?? !1) || (i?.repositories.some(r => r.path.toLowerCase().includes(n) || r.displayPath.toLowerCase().includes(n) || r.remotes.some(s => s.name.toLowerCase().includes(n) || s.fetchUrl?.toLowerCase().includes(n) === !0 || s.pushUrl?.toLowerCase().includes(n) === !0)) ?? !1);
}
function kDC(t) {
  const e = [];
  for (const n of t) {
    if (n.fetchUrl && n.fetchUrl === n.pushUrl) {
      e.push({
        key: `${n.name}:fetch-push:${n.fetchUrl}`,
        label: n.name,
        url: n.fetchUrl
      });
      continue;
    }
    n.fetchUrl && e.push({
      key: `${n.name}:fetch:${n.fetchUrl}`,
      label: `${n.name} fetch`,
      url: n.fetchUrl
    }), n.pushUrl && e.push({
      key: `${n.name}:push:${n.pushUrl}`,
      label: `${n.name} push`,
      url: n.pushUrl
    });
  }
  return e;
}
function wDC(t) {
  const e = cc_(40),
    {
      entry: n
    } = t,
    i = n.parsedPayload,
    [r, s] = oUi(!1);
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = () => {
    s(TDC);
  }, e[0] = o) : o = e[0];
  const a = o;
  if (!i) {
    let w;
    e[1] !== n.workspaceCacheKey ? (w = j2(Jt, {
      as: "span",
      color: "primary",
      size: "sm",
      title: n.workspaceCacheKey,
      truncate: !0,
      variant: "code",
      weight: "medium",
      children: n.workspaceCacheKey
    }), e[1] = n.workspaceCacheKey, e[2] = w) : w = e[2];
    let T;
    e[3] === Symbol.for("react.memo_cache_sentinel") ? (T = j2("span", {
      className: "glass-8cdh8l glass-1e1y6u3 glass-1bo2qs4 glass-2lah0s glass-1k6wstc glass-493x5y glass-17v7654 glass-b6dno7 glass-1lfpczk",
      children: "Invalid"
    }), e[3] = T) : T = e[3];
    let I;
    e[4] !== w ? (I = J$("div", {
      className: "glass-6s0dn4 glass-78zum5 glass-ehausa glass-1qughib",
      children: [w, T]
    }), e[4] = w, e[5] = I) : I = e[5];
    let A;
    e[6] === Symbol.for("react.memo_cache_sentinel") ? (A = j2(Jt, {
      as: "div",
      className: "glass-17t3aaf",
      size: "sm",
      children: "Failed to parse cached payload. The next read should self-heal by deleting this key."
    }), e[6] = A) : A = e[6];
    let P;
    e[7] !== n.rawPayload ? (P = j2(Jt, {
      as: "div",
      className: "glass-1yn0g08",
      color: "secondary",
      size: "sm",
      title: n.rawPayload,
      variant: "code",
      children: n.rawPayload
    }), e[7] = n.rawPayload, e[8] = P) : P = e[8];
    let M;
    return e[9] !== I || e[10] !== P ? (M = J$("div", {
      className: "glass-i1rnbt glass-13fuv20 glass-178xt8z glass-p69pjy glass-32b0ac glass-s1s249 glass-1pxfl9f glass-1q0q8m5 glass-so031l glass-198wb24 glass-19ypqd9 glass-e0pwq glass-1043rbw glass-78zum5 glass-dt5ytf glass-ehausa glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e",
      children: [I, A, P]
    }), e[9] = I, e[10] = P, e[11] = M) : M = e[11], M;
  }
  let l;
  e[12] !== n.workspaceCacheKey ? (l = j2(Jt, {
    as: "span",
    color: "primary",
    size: "sm",
    title: n.workspaceCacheKey,
    truncate: !0,
    variant: "code",
    weight: "medium",
    children: n.workspaceCacheKey
  }), e[12] = n.workspaceCacheKey, e[13] = l) : l = e[13];
  let c;
  e[14] !== i.repositories.length ? (c = J$("span", {
    className: "glass-8cdh8l glass-1e1y6u3 glass-1bo2qs4 glass-2lah0s glass-1k6wstc glass-493x5y glass-17v7654 glass-b6dno7 glass-1lfpczk",
    children: [i.repositories.length, " repos"]
  }), e[14] = i.repositories.length, e[15] = c) : c = e[15];
  let u;
  e[16] !== l || e[17] !== c ? (u = J$("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-ehausa glass-1qughib",
    children: [l, c]
  }), e[16] = l, e[17] = c, e[18] = u) : u = e[18];
  let d;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (d = j2("span", {
    className: "glass-1ks1olk",
    children: "Remote Authority:"
  }), e[19] = d) : d = e[19];
  const h = i.remoteAuthority || "local";
  let p;
  e[20] !== i.remoteAuthority || e[21] !== h ? (p = j2(Jt, {
    as: "span",
    color: "primary",
    size: "inherit",
    title: i.remoteAuthority,
    truncate: !0,
    variant: "code",
    children: h
  }), e[20] = i.remoteAuthority, e[21] = h, e[22] = p) : p = e[22];
  let f;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (f = j2("span", {
    className: "glass-1ks1olk",
    children: "Saved At:"
  }), e[23] = f) : f = e[23];
  let g;
  e[24] !== i.savedAtMs ? (g = yDC(i.savedAtMs), e[24] = i.savedAtMs, e[25] = g) : g = e[25];
  let _;
  e[26] !== g ? (_ = j2(Jt, {
    as: "span",
    color: "primary",
    size: "inherit",
    variant: "code",
    children: g
  }), e[26] = g, e[27] = _) : _ = e[27];
  let b;
  e[28] !== _ || e[29] !== p ? (b = J$("div", {
    className: "glass-19aaqeu glass-4r3nzd glass-rvj5dj glass-1wm8ruf glass-1pmbctz glass-spwq11 glass-nz9w4z",
    children: [d, p, f, _]
  }), e[28] = _, e[29] = p, e[30] = b) : b = e[30];
  let y;
  e[31] === Symbol.for("react.memo_cache_sentinel") ? (y = j2("div", {
    className: "glass-19aaqeu glass-1wm8ruf glass-spwq11 glass-1ks1olk",
    children: "Repositories:"
  }), e[31] = y) : y = e[31];
  let S;
  e[32] !== n.workspaceCacheKey || e[33] !== i.repositories || e[34] !== r ? (S = J$("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx",
    children: [y, i.repositories.length > 0 ? J$("div", {
      className: "glass-78zum5 glass-dt5ytf glass-11twubx",
      children: [i.repositories.slice(0, r ? i.repositories.length : 4).map(w => {
        const T = kDC(w.remotes);
        return J$("div", {
          className: "glass-78zum5 glass-dt5ytf glass-137clkk",
          children: [j2(Jt, {
            as: "div",
            color: "primary",
            size: "sm",
            title: `${w.displayPath} (${w.path})`,
            truncate: !0,
            variant: "code",
            children: w.displayPath
          }), T.length > 0 ? j2("div", {
            className: "glass-78zum5 glass-dt5ytf glass-137clkk glass-1o7kk3e",
            children: T.map(CDC)
          }) : j2("div", {
            className: "glass-19aaqeu glass-y5h43f glass-1k4tb9n glass-1o7kk3e",
            children: "No remote URL."
          })]
        }, `${n.workspaceCacheKey}-${w.path}`);
      }), i.repositories.length > 4 && j2("button", {
        className: "glass-qcrz7y glass-l1v4ol glass-549hx6 glass-1wm8ruf glass-spwq11 glass-dpxx8g",
        onClick: a,
        type: "button",
        children: r ? "Show fewer repositories" : `Show all ${i.repositories.length} repositories`
      })]
    }) : j2("div", {
      className: "glass-19aaqeu glass-1wm8ruf glass-1k4tb9n glass-spwq11",
      children: "No repositories in payload."
    })]
  }), e[32] = n.workspaceCacheKey, e[33] = i.repositories, e[34] = r, e[35] = S) : S = e[35];
  let k;
  return e[36] !== b || e[37] !== S || e[38] !== u ? (k = J$("div", {
    className: "glass-i1rnbt glass-13fuv20 glass-178xt8z glass-p69pjy glass-32b0ac glass-s1s249 glass-1pxfl9f glass-1q0q8m5 glass-so031l glass-198wb24 glass-19ypqd9 glass-e0pwq glass-1043rbw glass-78zum5 glass-dt5ytf glass-ehausa glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e",
    children: [u, b, S]
  }), e[36] = b, e[37] = S, e[38] = u, e[39] = k) : k = e[39], k;
}
function CDC(t) {
  return J$("div", {
    className: "glass-19aaqeu glass-mpsg8l glass-y5h43f glass-1yn0g08",
    title: t.url,
    children: [J$("span", {
      className: "glass-1ks1olk",
      children: [t.label, ":"]
    }), " ", t.url]
  }, t.key);
}
function TDC(t) {
  return !t;
}