function EDC(t) {
  const e = cc_(76),
    {
      explorerOrchestratorCacheService: n,
      onClose: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = [], e[0] = r) : r = e[0];
  const [s, o] = oUi(r),
    [a, l] = oUi("");
  let c;
  e[1] !== n ? (c = () => n.getCacheDebugState(), e[1] = n, e[2] = c) : c = e[2];
  const [u, d] = oUi(c),
    h = p_c(null),
    p = Qe(Lc);
  let f;
  e[3] !== n || e[4] !== p ? (f = () => {
    n.getCachedWorkspaceRemoteExplorerItemsForDebug().then(Me => {
      o(Me), d(n.getCacheDebugState());
    }).catch(Me => {
      p.error("[GlassExplorerOrchestratorCacheModal] failed to refresh cache snapshot", Me);
    });
  }, e[3] = n, e[4] = p, e[5] = f) : f = e[5];
  const g = f;
  let _, b;
  e[6] !== g ? (_ = () => {
    g();
    const Me = setInterval(() => {
      g();
    }, 1500);
    return () => clearInterval(Me);
  }, b = [g], e[6] = g, e[7] = _, e[8] = b) : (_ = e[7], b = e[8]), h_c(_, b);
  let y;
  e[9] !== s || e[10] !== a ? (y = a ? s.filter(Me => SDC(Me, a)) : s, e[9] = s, e[10] = a, e[11] = y) : y = e[11];
  const S = y,
    k = p_c(null);
  let w;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (w = {
    x: 16,
    y: 50
  }, e[12] = w) : w = e[12];
  const [T, I] = oUi(w),
    A = p_c(null);
  let P;
  e[13] !== T.x || e[14] !== T.y ? (P = Me => {
    !(Me.target instanceof HTMLElement) || Me.target.closest("button") || Me.target.closest("input") || (Me.preventDefault(), A.current = {
      startX: Me.clientX,
      startY: Me.clientY,
      originX: T.x,
      originY: T.y
    }, Me.target.setPointerCapture(Me.pointerId));
  }, e[13] = T.x, e[14] = T.y, e[15] = P) : P = e[15];
  const M = P;
  let N;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (N = Me => {
    if (!A.current) return;
    const Fe = Me.clientX - A.current.startX,
      we = Me.clientY - A.current.startY;
    I({
      x: A.current.originX + Fe,
      y: A.current.originY + we
    });
  }, e[16] = N) : N = e[16];
  const O = N;
  let U;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (U = () => {
    A.current = null;
  }, e[17] = U) : U = e[17];
  const j = U;
  let $;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? ($ = Me => {
    l(Me.target.value);
  }, e[18] = $) : $ = e[18];
  const H = $;
  let W;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (W = () => {
    l("");
  }, e[19] = W) : W = e[19];
  const z = W;
  let K;
  e[20] !== n || e[21] !== p || e[22] !== g ? (K = () => {
    n.clearAllWorkspaceRemoteExplorerItemsForDebug().then(() => g()).catch(Me => {
      p.error("[GlassExplorerOrchestratorCacheModal] failed to clear cache", Me);
    });
  }, e[20] = n, e[21] = p, e[22] = g, e[23] = K) : K = e[23];
  const G = K;
  let Y, Q;
  e[24] !== i ? (Y = () => {
    const Me = Fe => {
      Fe.key === "Escape" && i();
    };
    return Ut.addEventListener("keydown", Me), () => Ut.removeEventListener("keydown", Me);
  }, Q = [i], e[24] = i, e[25] = Y, e[26] = Q) : (Y = e[25], Q = e[26]), h_c(Y, Q);
  let X, ee;
  e[27] === Symbol.for("react.memo_cache_sentinel") ? (X = () => {
    h.current?.focus();
  }, ee = [], e[27] = X, e[28] = ee) : (X = e[27], ee = e[28]), h_c(X, ee);
  let te;
  e[29] !== T.x || e[30] !== T.y ? (te = {
    left: T.x,
    top: T.y
  }, e[29] = T.x, e[30] = T.y, e[31] = te) : te = e[31];
  let ie;
  e[32] === Symbol.for("react.memo_cache_sentinel") ? (ie = J$("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-ehausa glass-euugli",
    children: [j2($t, {
      "aria-hidden": !0,
      color: "secondary",
      name: "database",
      size: "lg",
      variant: "outline"
    }), j2(Jt, {
      as: "h2",
      size: "sm",
      weight: "semibold",
      children: "Explorer Orchestrator Cache"
    })]
  }), e[32] = ie) : ie = e[32];
  let re;
  e[33] !== g ? (re = j2(co, {
    "aria-label": "Refresh",
    icon: "refresh",
    onClick: g,
    size: "sm",
    title: "Refresh",
    rounded: !0,
    variant: "secondary"
  }), e[33] = g, e[34] = re) : re = e[34];
  let se;
  e[35] !== G ? (se = j2(co, {
    "aria-label": "Clear cached entries",
    tone: "danger",
    icon: "trash",
    onClick: G,
    size: "sm",
    title: "Clear cached entries",
    rounded: !0,
    variant: "secondary"
  }), e[35] = G, e[36] = se) : se = e[36];
  let oe;
  e[37] !== i ? (oe = j2(co, {
    "aria-label": "Close",
    icon: "close",
    onClick: i,
    size: "sm",
    rounded: !0,
    variant: "secondary"
  }), e[37] = i, e[38] = oe) : oe = e[38];
  let le;
  e[39] !== re || e[40] !== se || e[41] !== oe ? (le = J$("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-ehausa glass-1qughib",
    children: [ie, J$("div", {
      className: "glass-6s0dn4 glass-78zum5 glass-2lah0s glass-11twubx",
      children: [re, se, oe]
    })]
  }), e[39] = re, e[40] = se, e[41] = oe, e[42] = le) : le = e[42];
  let ce;
  e[43] !== M || e[44] !== le ? (ce = j2("div", {
    className: "glass-1pxfl9f glass-1q0q8m5 glass-so031l glass-1jm3nie glass-ch2mbi glass-1t8xvyj glass-10cfkro glass-usxwy5 glass-193t4r6 glass-87ps6o",
    onPointerDown: M,
    onPointerMove: O,
    onPointerUp: j,
    children: le
  }), e[43] = M, e[44] = le, e[45] = ce) : ce = e[45];
  let ae;
  e[46] === Symbol.for("react.memo_cache_sentinel") ? (ae = j2(Jt, {
    as: "span",
    color: "secondary",
    size: "inherit",
    children: "Cache Keys:"
  }), e[46] = ae) : ae = e[46];
  const de = S.length !== s.length && ` / ${s.length}`;
  let ue;
  e[47] !== S.length || e[48] !== de ? (ue = J$("div", {
    children: [ae, " ", J$(Jt, {
      as: "span",
      color: "primary",
      size: "inherit",
      weight: "medium",
      children: [S.length, de]
    })]
  }), e[47] = S.length, e[48] = de, e[49] = ue) : ue = e[49];
  let pe;
  e[50] === Symbol.for("react.memo_cache_sentinel") ? (pe = j2(Jt, {
    as: "span",
    color: "secondary",
    size: "inherit",
    children: "Pending Writes:"
  }), e[50] = pe) : pe = e[50];
  let me;
  e[51] !== u.pendingWriteCount ? (me = J$("div", {
    children: [pe, " ", j2(Jt, {
      as: "span",
      color: "primary",
      size: "inherit",
      weight: "medium",
      children: u.pendingWriteCount
    })]
  }), e[51] = u.pendingWriteCount, e[52] = me) : me = e[52];
  let fe;
  e[53] !== ue || e[54] !== me ? (fe = J$("div", {
    className: "glass-78zum5 glass-fc7y3v glass-1m87ff3 glass-1yxxptd",
    children: [ue, me]
  }), e[53] = ue, e[54] = me, e[55] = fe) : fe = e[55];
  let be;
  e[56] === Symbol.for("react.memo_cache_sentinel") ? (be = j2("div", {
    className: "glass-19aaqeu glass-1wm8ruf glass-spwq11",
    children: "Hydration is lazy: cache reads happen when an explorer provider is registered for a workspace, and writes happen after provider fetch succeeds."
  }), e[56] = be) : be = e[56];
  let ge;
  e[57] === Symbol.for("react.memo_cache_sentinel") ? (ge = j2(Fu.Icon, {
    "aria-hidden": !0,
    color: "secondary",
    name: "search",
    variant: "outline"
  }), e[57] = ge) : ge = e[57];
  let _e, Ee;
  e[58] !== a ? (_e = j2(Fu.Input, {
    "aria-label": "Filter explorer orchestrator cache",
    autoComplete: "off",
    onChange: H,
    placeholder: "Filter by cache key, remote authority, or path...",
    ref: h,
    spellCheck: !1,
    type: "text",
    value: a
  }), Ee = a ? j2(Fu.IconButton, {
    "aria-label": "Clear search",
    icon: "close",
    onClick: z,
    title: "Clear search",
    variant: "ghost"
  }) : null, e[58] = a, e[59] = _e, e[60] = Ee) : (_e = e[59], Ee = e[60]);
  let ye;
  e[61] !== _e || e[62] !== Ee ? (ye = J$(Fu.Root, {
    size: "lg",
    variant: "default",
    children: [ge, _e, Ee]
  }), e[61] = _e, e[62] = Ee, e[63] = ye) : ye = e[63];
  let Te;
  e[64] !== fe || e[65] !== ye ? (Te = J$("div", {
    className: "glass-1pxfl9f glass-1q0q8m5 glass-so031l glass-78zum5 glass-dt5ytf glass-ehausa glass-1t8xvyj glass-10cfkro glass-usxwy5 glass-193t4r6",
    children: [fe, be, ye]
  }), e[64] = fe, e[65] = ye, e[66] = Te) : Te = e[66];
  let Ce;
  e[67] === Symbol.for("react.memo_cache_sentinel") ? (Ce = j2(Jt, {
    as: "div",
    className: "glass-fc7y3v glass-1yxxptd",
    color: "primary",
    size: "inherit",
    weight: "semibold",
    children: "Cached Payloads"
  }), e[67] = Ce) : Ce = e[67];
  let De;
  e[68] !== s.length || e[69] !== S ? (De = j2(Uf, {
    className: "glass-1t1x2f9 glass-1iyjqo2 glass-s83m0k glass-2lwn1j",
    maxHeight: "100%",
    children: j2("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1qqbgdy glass-1t8xvyj glass-10cfkro glass-usxwy5 glass-193t4r6",
      children: J$("div", {
        className: "glass-78zum5 glass-dt5ytf glass-ehausa",
        children: [Ce, S.length > 0 ? j2("div", {
          className: "glass-78zum5 glass-dt5ytf glass-ehausa",
          children: S.map(IDC)
        }) : j2("div", {
          className: "glass-19aaqeu glass-fc7y3v glass-1k4tb9n glass-1yxxptd",
          children: s.length === 0 ? "No cached explorer payloads stored." : "No cached entries match the search."
        })]
      })
    })
  }), e[68] = s.length, e[69] = S, e[70] = De) : De = e[70];
  let Re;
  return e[71] !== te || e[72] !== ce || e[73] !== Te || e[74] !== De ? (Re = J$("div", {
    className: "glass-1ua6jya glass-i1rnbt glass-13fuv20 glass-178xt8z glass-p69pjy glass-32b0ac glass-s1s249 glass-1pxfl9f glass-1q0q8m5 glass-so031l glass-198wb24 glass-19ypqd9 glass-e0pwq glass-1m7fhj7 glass-1nmu5na glass-78zum5 glass-dt5ytf glass-odpcl9 glass-6ikm8r glass-10wlt62 glass-ixxii4 glass-1xwk8fm glass-a9119d",
    "data-component": "glass-explorer-orchestrator-cache-panel",
    ref: k,
    style: te,
    children: [ce, Te, De]
  }), e[71] = te, e[72] = ce, e[73] = Te, e[74] = De, e[75] = Re) : Re = e[75], Re;
}
function IDC(t) {
  return j2(wDC, {
    entry: t
  }, t.workspaceCacheKey);
}
var xDC = L({
  "glass-explorer-orchestrator-cache-modal.react.js"() {
    "use strict";

    E(), Rt(), Ns(), Yn(), Cu();
  }
});
import { c as m_c } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as ADC, useRef as f_c, useState as uc_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as qM, jsxs as s1e } from "./react-runtime/react/esm-jsx-runtime-production.js";
function RDC(t, e) {
  const n = e.toLowerCase(),
    i = t.paths?.some(s => s.uri.fsPath.toLowerCase().includes(n) || s.uri.toString().toLowerCase().includes(n) || (s.displayPath?.toLowerCase().includes(n) ?? !1)) ?? !1,
    r = t.trackedGitRepos.some(s => s.repoPath.toLowerCase().includes(n) || (s.repoUrl?.toLowerCase().includes(n) ?? !1));
  return t.workspaceId.toLowerCase().includes(n) || i || r || (t.folderUri?.toLowerCase().includes(n) ?? !1) || (t.configPath?.toLowerCase().includes(n) ?? !1);
}
function PDC(t) {
  return t.folderUri ? "Single Folder" : t.configPath ? "Multi-Root" : "Empty";
}
function MDC(t) {
  const e = m_c(25),
    {
      metadata: n
    } = t;
  let i;
  e[0] !== n ? (i = PDC(n), e[0] = n, e[1] = i) : i = e[1];
  const r = i,
    s = n.folderUri ?? n.configPath;
  let o;
  e[2] !== n.paths ? (o = n.paths ?? [], e[2] = n.paths, e[3] = o) : o = e[3];
  const a = o,
    l = n.trackedGitRepos;
  let c;
  e[4] !== r ? (c = qM(DD, {
    color: "secondary",
    size: "sm",
    variant: "filled",
    children: r
  }), e[4] = r, e[5] = c) : c = e[5];
  let u;
  e[6] !== n.workspaceId ? (u = qM(Jt, {
    as: "span",
    size: "xs",
    truncate: !0,
    variant: "code",
    weight: "medium",
    children: n.workspaceId
  }), e[6] = n.workspaceId, e[7] = u) : u = e[7];
  let d;
  e[8] !== c || e[9] !== u ? (d = qM(QW.Header, {
    trailing: c,
    children: u
  }), e[8] = c, e[9] = u, e[10] = d) : d = e[10];
  let h;
  e[11] !== a ? (h = a.length > 0 ? a.map(NDC) : qM(Jt, {
    color: "secondary",
    size: "xs",
    children: "No path metadata."
  }), e[11] = a, e[12] = h) : h = e[12];
  let p;
  e[13] !== l ? (p = l.length > 0 ? s1e("div", {
    className: "glass-78zum5 glass-dt5ytf glass-ehausa",
    children: [qM(Jt, {
      color: "secondary",
      size: "xs",
      weight: "medium",
      children: "Tracked git repos"
    }), l.map(DDC)]
  }) : null, e[13] = l, e[14] = p) : p = e[14];
  let f;
  e[15] !== s || e[16] !== n.folderUri ? (f = s ? s1e("div", {
    className: "glass-4r3nzd glass-rvj5dj glass-1pmbctz glass-nz9w4z",
    children: [qM(Jt, {
      color: "tertiary",
      size: "xs",
      children: n.folderUri ? "Folder URI:" : "Config Path:"
    }), qM(Jt, {
      as: "span",
      size: "xs",
      title: s,
      truncate: !0,
      variant: "code",
      children: s
    })]
  }) : null, e[15] = s, e[16] = n.folderUri, e[17] = f) : f = e[17];
  let g;
  e[18] !== h || e[19] !== p || e[20] !== f ? (g = qM(QW.Content, {
    children: s1e("div", {
      className: "glass-78zum5 glass-dt5ytf glass-ehausa",
      children: [h, p, f]
    })
  }), e[18] = h, e[19] = p, e[20] = f, e[21] = g) : g = e[21];
  let _;
  return e[22] !== d || e[23] !== g ? (_ = s1e(QW.Root, {
    open: "always",
    size: "base",
    variant: "default",
    children: [d, g]
  }), e[22] = d, e[23] = g, e[24] = _) : _ = e[24], _;
}
function DDC(t) {
  return s1e("div", {
    className: "glass-4r3nzd glass-rvj5dj glass-1pmbctz glass-nz9w4z",
    children: [qM(Jt, {
      color: "tertiary",
      size: "xs",
      children: "Repo path:"
    }), qM(Jt, {
      as: "span",
      size: "xs",
      title: t.repoPath,
      truncate: !0,
      variant: "code",
      children: t.repoPath
    }), qM(Jt, {
      color: "tertiary",
      size: "xs",
      children: "Repo URL:"
    }), qM(Jt, {
      as: "span",
      size: "xs",
      title: t.repoUrl,
      truncate: !0,
      variant: "code",
      children: t.repoUrl ?? "\u2014"
    })]
  }, `${t.repoPath}\0${t.repoUrl ?? ""}`);
}
function NDC(t) {
  return s1e("div", {
    className: "glass-4r3nzd glass-rvj5dj glass-1pmbctz glass-nz9w4z",
    children: [qM(Jt, {
      color: "tertiary",
      size: "xs",
      children: "Path:"
    }), qM(Jt, {
      as: "span",
      size: "xs",
      title: t.uri.fsPath,
      truncate: !0,
      variant: "code",
      children: t.uri.fsPath
    }), qM(Jt, {
      color: "tertiary",
      size: "xs",
      children: "Display Path:"
    }), qM(Jt, {
      as: "span",
      size: "xs",
      title: t.displayPath,
      truncate: !0,
      variant: "code",
      children: t.displayPath ?? "\u2014"
    })]
  }, t.uri.toString());
}
function LDC(t) {
  const e = m_c(9),
    {
      entries: n,
      totalCount: i
    } = t,
    r = n.length !== i && ` / ${i}`;
  let s;
  e[0] !== n.length || e[1] !== r ? (s = qM("div", {
    className: "glass-78zum5 glass-1m87ff3",
    children: s1e(Jt, {
      color: "secondary",
      size: "sm",
      children: ["Showing:", " ", s1e(Jt, {
        as: "span",
        color: "primary",
        size: "sm",
        weight: "medium",
        children: [n.length, r]
      })]
    })
  }), e[0] = n.length, e[1] = r, e[2] = s) : s = e[2];
  let o;
  e[3] !== n || e[4] !== i ? (o = n.length > 0 ? qM("div", {
    className: "glass-78zum5 glass-dt5ytf glass-ehausa",
    children: n.map(ODC)
  }) : qM(Jt, {
    className: "glass-1k4tb9n",
    color: "secondary",
    size: "sm",
    children: i === 0 ? "No workspace metadata stored." : "No entries match the search."
  }), e[3] = n, e[4] = i, e[5] = o) : o = e[5];
  let a;
  return e[6] !== s || e[7] !== o ? (a = s1e("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1jlwbde",
    children: [s, o]
  }), e[6] = s, e[7] = o, e[8] = a) : a = e[8], a;
}
function ODC(t) {
  return qM(MDC, {
    metadata: t
  }, t.workspaceId);
}
function FDC(t) {
  const e = m_c(48),
    {
      metadataService: n,
      onClose: i
    } = t;
  let r;
  e[0] !== n ? (r = () => n.getAllMetadata(), e[0] = n, e[1] = r) : r = e[1];
  const s = r,
    o = Lp(n.onDidChangeMetadata, s),
    [a, l] = uc_(""),
    c = f_c(null);
  let u;
  e[2] !== o || e[3] !== a ? (u = a ? o.filter(se => RDC(se, a)) : o, e[2] = o, e[3] = a, e[4] = u) : u = e[4];
  const d = u,
    h = f_c(null);
  let p;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    x: 16,
    y: 50
  }, e[5] = p) : p = e[5];
  const [f, g] = uc_(p),
    _ = f_c(null);
  let b;
  e[6] !== f.x || e[7] !== f.y ? (b = se => {
    !(se.target instanceof HTMLElement) || se.target.closest("button") || se.target.closest("input") || (se.preventDefault(), _.current = {
      startX: se.clientX,
      startY: se.clientY,
      originX: f.x,
      originY: f.y
    }, se.target.setPointerCapture(se.pointerId));
  }, e[6] = f.x, e[7] = f.y, e[8] = b) : b = e[8];
  const y = b;
  let S;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (S = se => {
    if (!_.current) return;
    const oe = se.clientX - _.current.startX,
      le = se.clientY - _.current.startY;
    g({
      x: _.current.originX + oe,
      y: _.current.originY + le
    });
  }, e[9] = S) : S = e[9];
  const k = S;
  let w;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (w = () => {
    _.current = null;
  }, e[10] = w) : w = e[10];
  const T = w;
  let I;
  e[11] !== n ? (I = () => {
    n.clearAllMetadata();
  }, e[11] = n, e[12] = I) : I = e[12];
  const A = I;
  let P;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (P = se => {
    l(se.target.value);
  }, e[13] = P) : P = e[13];
  const M = P;
  let N;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (N = () => {
    l("");
  }, e[14] = N) : N = e[14];
  const O = N;
  let U, j;
  e[15] !== i ? (U = () => {
    const se = oe => {
      oe.key === "Escape" && i();
    };
    return Ut.addEventListener("keydown", se), () => Ut.removeEventListener("keydown", se);
  }, j = [i], e[15] = i, e[16] = U, e[17] = j) : (U = e[16], j = e[17]), ADC(U, j);
  let $;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? ($ = {
    tier: "post"
  }, e[18] = $) : $ = e[18], ZNs(c, $);
  let H;
  e[19] !== f.x || e[20] !== f.y ? (H = {
    left: f.x,
    top: f.y
  }, e[19] = f.x, e[20] = f.y, e[21] = H) : H = e[21];
  let W;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (W = s1e("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-ehausa glass-euugli",
    children: [qM($t, {
      "aria-hidden": !0,
      color: "secondary",
      name: "database",
      size: "lg",
      variant: "outline"
    }), qM(Jt, {
      as: "h2",
      color: "primary",
      size: "sm",
      weight: "semibold",
      children: "Workspace Metadata"
    })]
  }), e[22] = W) : W = e[22];
  let z;
  e[23] !== A ? (z = qM(co, {
    "aria-label": "Clear all metadata",
    tone: "danger",
    icon: "trash",
    onClick: A,
    size: "sm",
    title: "Clear all metadata",
    rounded: !0,
    variant: "secondary"
  }), e[23] = A, e[24] = z) : z = e[24];
  let K;
  e[25] !== i ? (K = qM(co, {
    "aria-label": "Close",
    icon: "close",
    onClick: i,
    size: "sm",
    rounded: !0,
    variant: "secondary"
  }), e[25] = i, e[26] = K) : K = e[26];
  let G;
  e[27] !== z || e[28] !== K ? (G = s1e("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-ehausa glass-1qughib",
    children: [W, s1e("div", {
      className: "glass-6s0dn4 glass-78zum5 glass-2lah0s glass-11twubx",
      children: [z, K]
    })]
  }), e[27] = z, e[28] = K, e[29] = G) : G = e[29];
  let Y;
  e[30] !== y || e[31] !== G ? (Y = qM("div", {
    className: "glass-1pxfl9f glass-1q0q8m5 glass-so031l glass-1jm3nie glass-ch2mbi glass-1t8xvyj glass-10cfkro glass-usxwy5 glass-193t4r6 glass-87ps6o",
    onPointerDown: y,
    onPointerMove: k,
    onPointerUp: T,
    children: G
  }), e[30] = y, e[31] = G, e[32] = Y) : Y = e[32];
  let Q;
  e[33] === Symbol.for("react.memo_cache_sentinel") ? (Q = qM(Fu.Icon, {
    "aria-hidden": !0,
    color: "secondary",
    name: "search",
    variant: "outline"
  }), e[33] = Q) : Q = e[33];
  let X, ee;
  e[34] !== a ? (X = qM(Fu.Input, {
    "aria-label": "Filter workspace metadata",
    autoComplete: "off",
    onChange: M,
    placeholder: "Filter by ID, path, or git remote...",
    ref: c,
    spellCheck: !1,
    type: "text",
    value: a
  }), ee = a ? qM(Fu.IconButton, {
    "aria-label": "Clear search",
    icon: "close",
    onClick: O,
    title: "Clear search",
    variant: "ghost"
  }) : null, e[34] = a, e[35] = X, e[36] = ee) : (X = e[35], ee = e[36]);
  let te;
  e[37] !== X || e[38] !== ee ? (te = qM("div", {
    className: "glass-1pxfl9f glass-1q0q8m5 glass-so031l glass-1t8xvyj glass-10cfkro glass-usxwy5 glass-193t4r6",
    children: s1e(Fu.Root, {
      size: "lg",
      variant: "default",
      children: [Q, X, ee]
    })
  }), e[37] = X, e[38] = ee, e[39] = te) : te = e[39];
  let ie;
  e[40] !== o.length || e[41] !== d ? (ie = qM(Uf, {
    className: "glass-1t1x2f9 glass-1iyjqo2 glass-s83m0k glass-2lwn1j",
    maxHeight: "100%",
    children: qM("div", {
      className: "glass-1t8xvyj glass-10cfkro glass-usxwy5 glass-193t4r6",
      children: qM(LDC, {
        entries: d,
        totalCount: o.length
      })
    })
  }), e[40] = o.length, e[41] = d, e[42] = ie) : ie = e[42];
  let re;
  return e[43] !== H || e[44] !== Y || e[45] !== te || e[46] !== ie ? (re = s1e("div", {
    className: "glass-1ua6jya glass-i1rnbt glass-13fuv20 glass-178xt8z glass-p69pjy glass-32b0ac glass-s1s249 glass-1pxfl9f glass-1q0q8m5 glass-so031l glass-198wb24 glass-19ypqd9 glass-e0pwq glass-1m7fhj7 glass-1nmu5na glass-78zum5 glass-dt5ytf glass-12f24lm glass-6ikm8r glass-10wlt62 glass-ixxii4 glass-r6pica glass-a9119d",
    "data-component": "glass-workspace-metadata-panel",
    ref: h,
    style: H,
    children: [Y, te, ie]
  }), e[43] = H, e[44] = Y, e[45] = te, e[46] = ie, e[47] = re) : re = e[47], re;
}
var BDC = L({
  "glass-workspace-metadata-modal.react.js"() {
    "use strict";

    E(), Rt(), Ns(), JNs(), w_();
  }
});
import { c as dc_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
function g_c() {
  const t = dc_(5),
    e = Qe(ts),
    n = Qe(Y_),
    i = Qe(eb),
    r = Qe(Fv);
  let s;
  return t[0] !== e || t[1] !== r || t[2] !== i || t[3] !== n ? (s = {
    cursorAuthService: e,
    uiOverlayService: n,
    openerService: i,
    cursorCredsService: r
  }, t[0] = e, t[1] = r, t[2] = i, t[3] = n, t[4] = s) : s = t[4], s;
}
function UDC() {
  const t = dc_(10),
    e = Qe(Zr),
    n = Qe(LG),
    i = Qe(RV),
    {
      cursorAuthService: r,
      uiOverlayService: s,
      openerService: o,
      cursorCredsService: a
    } = g_c();
  let l;
  t[0] !== e || t[1] !== r || t[2] !== a || t[3] !== o || t[4] !== s || t[5] !== n || t[6] !== i ? (l = (d, h) => {
    GFs || (GFs = !0, e.trackEvent("glass.upgrade_pro_clicked", {
      source: d
    }), qws(h, {
      usageDataService: i,
      unifiedSkuBillingService: n,
      startStripePro: () => yzf({
        cursorAuthService: r,
        uiOverlayService: s,
        openerService: o,
        cursorCredsService: a
      }, "pro", !1)
    }).finally(jDC));
  }, t[0] = e, t[1] = r, t[2] = a, t[3] = o, t[4] = s, t[5] = n, t[6] = i, t[7] = l) : l = t[7];
  const c = l;
  let u;
  return t[8] !== c ? (u = {
    startUpgrade: c
  }, t[8] = c, t[9] = u) : u = t[9], u;
}
function jDC() {
  GFs = !1;
}
var GFs,
  v_c = L({
    "use-glass-upgrade-pro.react.js"() {
      "use strict";

      E(), WTe(), LV(), xie(), CTe(), Ss(), s_(), Rs(), Yy(), Bb(), Yn(), GFs = !1;
    }
  });
function $Pt() {
  return Qe(Z5n);
}
var HPt = L({
  "use-glass-window-identity.react.js"() {
    "use strict";

    E(), h7i(), Yn();
  }
});
import { c as hc_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as $DC } from "./react-runtime/react/esm-index-production.js";
function __c(t) {
  const e = t?.githubOwner?.trim() ?? "",
    n = t?.githubRepo?.trim() ?? "",
    i = t?.githubRepoUrl?.trim() ?? "";
  if (!(e === "" || n === "" || i === "")) return {
    owner: e,
    repo: n,
    repoUrl: i
  };
}
function HDC(t) {
  const e = t.githubNodeId?.trim() ?? "",
    n = t.mirrorStatus !== $V.UNSPECIFIED && e !== "",
    i = n ? __c(t.githubMirrorInfo) : void 0;
  return {
    owner: t.org,
    name: t.name,
    ...(n ? {
      mirrorGithubNodeId: e,
      mirrorSourceForge: pc_(t.mirrorStatus)
    } : {}),
    ...(i === void 0 ? {} : {
      githubMirror: i
    })
  };
}
function pc_(t) {
  switch (t) {
    case $V.INBOUND:
    case $V.INITIAL_SYNC_PENDING:
    case $V.TRANSITIONING_TO_INBOUND:
    case $V.TRANSITIONING_OUTBOUND_TO_INBOUND:
      return "github";
    case $V.OUTBOUND:
    case $V.TRANSITIONING_INBOUND_TO_OUTBOUND:
      return "origin";
    default:
      return;
  }
}
function WDC(t) {
  return t.nextPageToken === "" ? void 0 : t.nextPageToken;
}
function GDC({
  canAccessOriginRepositories: t,
  repositories: e
}) {
  return t ? e : C_c;
}
function qDC({
  enabled: t,
  hasNextPage: e,
  isFetching: n,
  isPlaceholderData: i,
  error: r
}) {
  return t && e && !n && !i && r === null;
}
function mc_(t) {
  const e = t.trim().replace(/^\[origin\]\s*/i, "").replace(/\/+$/, ""),
    n = e.lastIndexOf("/");
  return n < 0 ? e : e.slice(n + 1).trim();
}
function b_c({
  search: t,
  canFetchNextPage: e,
  loadedPageCount: n
}) {
  return mc_(t) === "" && e && n < _c_;
}
function y_c(t) {
  return ["glass-origin-repositories", "authorized-namespaces", t];
}
function zDC(t, e) {
  return [...y_c(t), e ?? null];
}
function VDC(t) {
  const e = t.state.data?.scopes;
  return e === void 0 || e.length === 0 ? 0 : qFs;
}
function fc_(t) {
  return ["glass-origin-repositories", "list", t];
}
function KDC(t, e) {
  return t.length === e.length && t.slice(0, -1).every((n, i) => n === e[i]);
}
function YDC(t, e) {
  return t.invalidateQueries({
    queryKey: y_c(e),
    refetchType: "none"
  });
}
function XDC(t) {
  return YDC(C4n, t);
}
function QDC(t, e) {
  return t.invalidateQueries({
    queryKey: y_c(e),
    refetchType: "active"
  });
}
function gc_(t) {
  return QDC(C4n, t);
}
function ZDC(t, e) {
  return t.invalidateQueries({
    queryKey: fc_(e),
    refetchType: "active"
  });
}
function JDC(t) {
  return ZDC(C4n, t);
}
function e3C(t) {
  return t.namespaces.flatMap(e => {
    const n = t3C(e);
    return n === void 0 ? [] : [n];
  });
}
function t3C(t) {
  const e = t.namespace;
  if (!(e === void 0 || e.namespace.trim() === "")) {
    if (e.ownerType === lQt.USER && t.accessReason === RSs.USER_OWNERSHIP) return {
      namespace: e.namespace
    };
    if (e.ownerType === lQt.TEAM && t.accessReason === RSs.TEAM_OWNERSHIP) {
      const n = Number(e.ownerEntityId);
      return Number.isSafeInteger(n) ? {
        namespace: e.namespace,
        teamId: n
      } : void 0;
    }
  }
}
function S_c(t) {
  return t?.find(e => e.namespace.trim().length > 0);
}
function k_c(t) {
  const e = hc_(22);
  let n;
  e[0] !== t ? (n = t === void 0 ? {} : t, e[0] = t, e[1] = n) : n = e[1];
  const {
      enabled: i
    } = n,
    r = i === void 0 ? !0 : i,
    s = Qe(Ql),
    o = Qe(ts),
    {
      authId: a
    } = fN(),
    {
      teamId: l
    } = wDe(),
    c = _l("cloud_agent_origin_repos");
  let u;
  e[2] !== o || e[3] !== a || e[4] !== c ? (u = c && a !== "" && o.isAuthenticated(), e[2] = o, e[3] = a, e[4] = c, e[5] = u) : u = e[5];
  const h = r && u;
  let p;
  e[6] !== a || e[7] !== l ? (p = T_c.authorizedNamespaces(a, l), e[6] = a, e[7] = l, e[8] = p) : p = e[8];
  let f;
  e[9] !== s ? (f = T => {
    const {
      signal: I
    } = T;
    return aV(async A => {
      const M = await (await s.originClient()).getAuthorizedNamespaces(new I3l(), {
        signal: A
      });
      return {
        scopes: e3C(M),
        originDisabledForTeam: M.originDisabledForTeam
      };
    }, {
      timeoutMs: bc_,
      signal: I
    });
  }, e[9] = s, e[10] = f) : f = e[10];
  let g;
  e[11] !== h || e[12] !== p || e[13] !== f ? (g = {
    queryKey: p,
    queryFn: f,
    enabled: h,
    ...yc_
  }, e[11] = h, e[12] = p, e[13] = f, e[14] = g) : g = e[14];
  const _ = em(g, C4n),
    b = _.data?.scopes,
    y = _.data?.originDisabledForTeam === !0,
    S = h && _.isLoading,
    k = h && _.isFetching;
  let w;
  return e[15] !== _.error || e[16] !== _.isSuccess || e[17] !== k || e[18] !== b || e[19] !== y || e[20] !== S ? (w = {
    data: b,
    originDisabledForTeam: y,
    isLoading: S,
    isFetching: k,
    isSuccess: _.isSuccess,
    error: _.error
  }, e[15] = _.error, e[16] = _.isSuccess, e[17] = k, e[18] = b, e[19] = y, e[20] = S, e[21] = w) : w = e[21], w;
}
function vc_(t) {
  const e = hc_(28),
    {
      enabled: n,
      search: i,
      browsePageSize: r
    } = t,
    s = n === void 0 ? !0 : n,
    o = i === void 0 ? "" : i,
    a = r === void 0 ? w_c : r,
    l = Qe(Ql),
    c = Qe(ts),
    u = Qe(Lc),
    {
      authId: d
    } = fN(),
    {
      teamId: h
    } = wDe(),
    p = _l("cloud_agent_origin_repos"),
    f = mc_(o),
    g = p && d !== "" && c.isAuthenticated(),
    _ = s && g,
    b = k_c({
      enabled: _
    }),
    y = S_c(b.data)?.namespace ?? "",
    S = _ && b.isSuccess && y !== "",
    k = f === "" ? a : w_c,
    w = T_c.list(d, h, y, k, f),
    T = wCs({
      queryKey: w,
      queryFn: async ee => {
        const {
            pageParam: te,
            signal: ie
          } = ee,
          se = await (await l.originClient()).listHostedRepos(new k3l({
            namespace: y,
            pageSize: k,
            pageToken: te,
            orderBy: y3l.NAME_ASC,
            search: f,
            applyRepositoryPickerPolicy: !0,
            includeGithubMirrorInfo: !0
          }), {
            signal: ie
          });
        return {
          repositories: se.repositories.map(HDC),
          nextPageToken: se.nextPageToken
        };
      },
      enabled: S,
      initialPageParam: "",
      getNextPageParam: WDC,
      placeholderData: (ee, te) => te !== void 0 && KDC(te.queryKey, w) ? ee : void 0
    }, C4n);
  let I;
  e[0] !== T.data?.pages ? (I = T.data?.pages.flatMap(n3C) ?? C_c, e[0] = T.data?.pages, e[1] = I) : I = e[1];
  const A = I,
    P = b.error ?? T.error,
    M = qDC({
      enabled: S,
      hasNextPage: T.hasNextPage,
      isFetching: T.isFetching,
      isPlaceholderData: T.isPlaceholderData,
      error: P
    });
  let N, O;
  e[2] !== u || e[3] !== P ? (N = () => {
    P !== null && u.error("[origin-repositories] Failed to load repositories", P);
  }, O = [u, P], e[2] = u, e[3] = P, e[4] = N, e[5] = O) : (N = e[4], O = e[5]), $DC(N, O);
  let U;
  e[6] !== d || e[7] !== _ || e[8] !== S || e[9] !== T ? (U = async () => {
    if (_) return S ? T.refetch() : gc_(d);
  }, e[6] = d, e[7] = _, e[8] = S, e[9] = T, e[10] = U) : U = e[10];
  const j = U;
  let $;
  e[11] !== M || e[12] !== T ? ($ = async () => {
    if (M) return T.fetchNextPage();
  }, e[11] = M, e[12] = T, e[13] = $) : $ = e[13];
  const H = $;
  let W;
  e[14] !== g || e[15] !== A ? (W = GDC({
    canAccessOriginRepositories: g,
    repositories: A
  }), e[14] = g, e[15] = A, e[16] = W) : W = e[16];
  const z = _ && (b.isLoading || T.isLoading),
    K = _ && (b.isFetching || T.isFetching),
    G = S && T.hasNextPage,
    Y = S && T.isFetchingNextPage,
    Q = T.data?.pages.length ?? 0;
  let X;
  return e[17] !== M || e[18] !== H || e[19] !== P || e[20] !== j || e[21] !== W || e[22] !== z || e[23] !== K || e[24] !== G || e[25] !== Y || e[26] !== Q ? (X = {
    data: W,
    isLoading: z,
    isFetching: K,
    hasNextPage: G,
    canFetchNextPage: M,
    isFetchingNextPage: Y,
    loadedPageCount: Q,
    error: P,
    fetchNextPage: H,
    refetch: j
  }, e[17] = M, e[18] = H, e[19] = P, e[20] = j, e[21] = W, e[22] = z, e[23] = K, e[24] = G, e[25] = Y, e[26] = Q, e[27] = X) : X = e[27], X;
}
function n3C(t) {
  return t.repositories;
}
var w_c,
  C_c,
  _c_,
  bc_,
  qFs,
  C4n,
  yc_,
  T_c,
  zYe = L({
    "use-origin-repositories.react.js"() {
      "use strict";

      E(), xh(), qle(), Kg(), jc(), pf(), Rs(), Cu(), pu(), HM(), Yn(), CKe(), w_c = 100, C_c = [], _c_ = 50, bc_ = 3e4, qFs = 3e4, C4n = new ece({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: !1,
            retry: rS(2),
            staleTime: qFs
          }
        }
      }), yc_ = {
        staleTime: VDC,
        refetchOnWindowFocus: !0
      }, T_c = {
        authorizedNamespaces: zDC,
        list: (t, e, n, i, r) => [...fc_(t), e ?? null, n, i, r]
      };
    }
  });
import { c as i3C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as r3C } from "./react-runtime/react/esm-index-production.js";
function Sc_(t) {
  return mIk(t);
}
function s3C(t) {
  return t.isSignedIn && (t.membershipType === Ur.ENTERPRISE || Sc_(t.membershipType)) && !t.originDisabledForTeam;
}
function o3C(t) {
  return t.newProjectVisible ? t.originMintEnabled ? t.cloudAgentsDisabledByPrivacy ? {
    kind: "originUnavailable",
    reason: "storageDisabled"
  } : a3C(t.namespacesQuery, {
    jitNoNamespaceEnabled: t.jitNoNamespaceEnabled,
    hasTeam: t.hasTeam,
    membershipType: t.membershipType
  }) : {
    kind: "originUnavailable",
    reason: "planWithoutOrigin"
  } : {
    kind: "hidden"
  };
}
function a3C(t, e) {
  const n = e.jitNoNamespaceEnabled && !e.hasTeam && Sc_(e.membershipType);
  if (t.isLoading || !t.isSuccess && !t.error) return {
    kind: "loading",
    canProvisionJitNamespace: n
  };
  if (t.originDisabledForTeam) return {
    kind: "originUnavailable",
    reason: "ineligible"
  };
  const i = S_c(t.data);
  return i !== void 0 ? {
    kind: "cloudReady",
    namespace: i.namespace,
    teamId: i.teamId
  } : t.isSuccess ? {
    kind: "noNamespace",
    canProvisionJitNamespace: n
  } : {
    kind: "originUnavailable",
    reason: "fetchFailed"
  };
}
function l3C(t) {
  return t.isEligible ? t.statsigIdentityReady ? {
    enabled: t.rawEnabled,
    nextAuthoritativeEnabled: t.rawEnabled
  } : {
    enabled: t.rawEnabled || t.lastAuthoritativeEnabled === !0,
    nextAuthoritativeEnabled: t.lastAuthoritativeEnabled
  } : {
    enabled: !1,
    nextAuthoritativeEnabled: void 0
  };
}
function WPt(t) {
  const e = i3C(5),
    n = t === void 0 ? !0 : t,
    i = Qe(ts),
    {
      authId: r
    } = fN();
  let s;
  e[0] !== i || e[1] !== r ? (s = r !== "" && i.isAuthenticated(), e[0] = i, e[1] = r, e[2] = s) : s = e[2];
  const o = s,
    a = o && n,
    l = yb("cloud_agent_new_project_entrypoint", a),
    c = ADe(r, a),
    {
      enabled: u,
      nextAuthoritativeEnabled: d
    } = l3C({
      rawEnabled: l,
      statsigIdentityReady: c,
      isEligible: a,
      lastAuthoritativeEnabled: E_c.get(r)
    });
  r3C(() => {
    d !== void 0 && E_c.set(r, d);
  }, [r, d]);
  const {
      membershipType: h
    } = c2t(),
    p = _l("cloud_agent_new_project_jit_no_namespace"),
    f = s3C({
      isSignedIn: o,
      membershipType: h,
      originDisabledForTeam: !1
    }),
    g = t7e(),
    _ = k_c({
      enabled: u && a && f && !g
    });
  let b;
  return e[3] !== i ? (b = i.getTeamId(), e[3] = i, e[4] = b) : b = e[4], o3C({
    newProjectVisible: n && u,
    originMintEnabled: f,
    cloudAgentsDisabledByPrivacy: g,
    namespacesQuery: _,
    jitNoNamespaceEnabled: p,
    hasTeam: b !== void 0,
    membershipType: h
  });
}
var E_c,
  GPt = L({
    "use-new-project-availability.react.js"() {
      "use strict";

      E(), Hm(), Rs(), yen(), n7e(), y7(), pu(), HM(), zYe(), Yn(), E_c = new Map();
    }
  });
function c3C(t) {
  return CPf(t) || wds(t);
}
function u3C(t) {
  if (t === null || typeof t != "object") return !1;
  const e = t;
  return typeof e.icon == "string" && e.icon.length > 0 && typeof e.colorId == "string" && e.colorId.length > 0;
}
function d3C(t) {
  if (t === void 0 || t.length === 0) return;
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return;
  }
  if (e === null || typeof e != "object") return;
  const n = e;
  if (typeof n.name == "string" && u3C(n.appearance) && typeof n.hasCustomAppearance == "boolean" && !(n.modelPickerDraftId !== void 0 && (typeof n.modelPickerDraftId != "string" || !c3C(n.modelPickerDraftId)))) return {
    name: n.name,
    appearance: n.appearance,
    hasCustomAppearance: n.hasCustomAppearance,
    modelPickerDraftId: n.modelPickerDraftId
  };
}
function h3C(t) {
  return t === void 0 ? !1 : t.name.trim().length > 0 || t.hasCustomAppearance;
}