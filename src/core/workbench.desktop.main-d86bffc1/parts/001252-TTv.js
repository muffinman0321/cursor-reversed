function TTv(e) {
  const t = hSu(30),
    {
      marketplace: n,
      teamName: i,
      client: r,
      plugins: s,
      isLoadingPlugins: o,
      availableGlobalPlugins: a,
      isLoadingGlobalPlugins: c,
      directoryGroups: l,
      organizationGroups: u,
      onClose: h,
      onAfterDelete: p,
      addPluginOpen: g,
      onAddPluginOpenChange: f,
      enableTeamMarketplaceMcps: v,
      renderMcpServerForm: b,
      enableAccessGrants: y,
      enableOriginDistribution: w,
      enablePublishUserSkills: E,
      allowUserPublishCallout: x
    } = e,
    A = y === void 0 ? !1 : y,
    M = w === void 0 ? !1 : w,
    D = E === void 0 ? !1 : E;
  let L;
  t[0] !== a || t[1] !== l || t[2] !== c || t[3] !== o || t[4] !== u || t[5] !== s ? (L = {
    plugins: s,
    isLoadingPlugins: o,
    availableGlobalPlugins: a,
    isLoadingGlobalPlugins: c,
    directoryGroups: l,
    organizationGroups: u
  }, t[0] = a, t[1] = l, t[2] = c, t[3] = o, t[4] = u, t[5] = s, t[6] = L) : L = t[6];
  let O;
  t[7] !== p ? (O = {
    onAfterDelete: p
  }, t[7] = p, t[8] = O) : O = t[8];
  const F = hTv(r, n, L, O),
    H = kTv(r, n, M);
  let B;
  t[9] !== F || t[10] !== H ? (B = async Z => {
    const X = Z.access?.originDistributionEnabled;
    if (X === void 0) {
      await F.onSave(Z);
      return;
    }
    const K = Z.access;
    if (K === void 0) {
      await F.onSave(Z);
      return;
    }
    const {
        originDistributionEnabled: Q,
        ...te
      } = K,
      ee = te.directoryGroupIds === void 0 && te.autoReindex === void 0 && te.allowUserPublish === void 0 && te.accessGrants === void 0 && te.syncAccessGrants === void 0;
    await F.onSave({
      ...Z,
      access: ee ? void 0 : te
    }), H !== void 0 && (await H.applyOriginDistribution(X));
  }, t[9] = F, t[10] = H, t[11] = B) : B = t[11];
  const G = B,
    j = H?.status,
    q = H?.serverEnabled;
  let z;
  t[12] !== r ? (z = r.formatSaveError !== void 0 ? Z => r.formatSaveError?.(Z) : void 0, t[12] = r, t[13] = z) : z = t[13];
  let Y;
  return t[14] !== g || t[15] !== x || t[16] !== F || t[17] !== A || t[18] !== D || t[19] !== v || t[20] !== n || t[21] !== f || t[22] !== h || t[23] !== G || t[24] !== b || t[25] !== j || t[26] !== q || t[27] !== z || t[28] !== i ? (Y = S6i(lTv, {
    marketplace: n,
    teamName: i,
    addPluginOpen: g,
    onAddPluginOpenChange: f,
    enableTeamMarketplaceMcps: v,
    renderMcpServerForm: b,
    enableAccessGrants: A,
    enablePublishUserSkills: D,
    allowUserPublishCallout: x,
    originDistribution: j,
    originDistributionServerEnabled: q,
    onClose: h,
    ...F,
    onSave: G,
    formatSaveError: z
  }), t[14] = g, t[15] = x, t[16] = F, t[17] = A, t[18] = D, t[19] = v, t[20] = n, t[21] = f, t[22] = h, t[23] = G, t[24] = b, t[25] = j, t[26] = q, t[27] = z, t[28] = i, t[29] = Y) : Y = t[29], Y;
}
var ETv = W({
  "ManageTeamMarketplaceModal.js"() {
    "use strict";

    I(), uTv(), _Tv(), wTv(), $6(), kX();
  }
});
import { jsx as mSu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ITv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function gSu(e) {
  const t = ITv(9);
  let n, i, r;
  t[0] !== e ? ({
    size: i,
    title: r,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r) : (n = t[1], i = t[2], r = t[3]);
  const s = i === void 0 ? 12 : i,
    o = r === void 0 ? "Verified" : r;
  let a;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (a = mSu("path", {
    d: "M4.95996 -2.95639e-05C5.11996 -2.95639e-05 5.23996 0.066637 5.31996 0.19997C5.63996 0.59997 6.02663 0.919971 6.47996 1.15997C6.95996 1.39997 7.45329 1.51997 7.95996 1.51997H9.47996C9.61329 1.51997 9.71996 1.5733 9.79996 1.67997C9.87996 1.75997 9.91996 1.86664 9.91996 1.99997L9.67996 6.67997C9.62663 7.39997 9.39996 8.06664 8.99996 8.67997C8.62663 9.2933 8.11996 9.7733 7.47996 10.12L5.19996 11.4C5.03996 11.48 4.87996 11.48 4.71996 11.4L2.43996 10.12C1.79996 9.7733 1.27996 9.2933 0.879961 8.67997C0.506628 8.06664 0.293294 7.39997 0.239961 6.67997L-3.90708e-05 1.99997C-3.90708e-05 1.86664 0.039961 1.75997 0.119961 1.67997C0.199961 1.5733 0.319961 1.51997 0.479961 1.51997H1.95996C2.46663 1.51997 2.94663 1.39997 3.39996 1.15997C3.87996 0.919971 4.27996 0.59997 4.59996 0.19997C4.67996 0.066637 4.79996 -2.95639e-05 4.95996 -2.95639e-05ZM4.95996 1.19997C4.55996 1.59997 4.09329 1.90664 3.55996 2.11997C3.05329 2.3333 2.51996 2.43997 1.95996 2.43997H0.959961L1.19996 6.59997C1.22663 7.18664 1.38663 7.71997 1.67996 8.19997C1.99996 8.67997 2.39996 9.0533 2.87996 9.31997L4.95996 10.44L7.03996 9.31997C7.51996 9.0533 7.90663 8.67997 8.19996 8.19997C8.51996 7.71997 8.69329 7.18664 8.71996 6.59997L8.95996 2.43997H7.95996C7.39996 2.43997 6.85329 2.3333 6.31996 2.11997C5.81329 1.90664 5.35996 1.59997 4.95996 1.19997ZM6.51996 4.27997C6.59996 4.1733 6.70663 4.11997 6.83996 4.11997C6.97329 4.11997 7.07996 4.1733 7.15996 4.27997C7.26663 4.35997 7.31996 4.46664 7.31996 4.59997C7.31996 4.7333 7.26663 4.83997 7.15996 4.91997L5.19996 6.91997C5.01329 7.07997 4.79996 7.15997 4.55996 7.15997C4.34663 7.15997 4.15996 7.07997 3.99996 6.91997L3.11996 6.03997C3.03996 5.95997 2.99996 5.8533 2.99996 5.71997C2.99996 5.58664 3.03996 5.47997 3.11996 5.39997C3.22663 5.2933 3.33329 5.23997 3.43996 5.23997C3.57329 5.23997 3.69329 5.2933 3.79996 5.39997L4.59996 6.19997L6.51996 4.27997Z",
    fill: "currentColor"
  }), t[4] = a) : a = t[4];
  let c;
  return t[5] !== n || t[6] !== s || t[7] !== o ? (c = mSu("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 10 12",
    width: s,
    height: s,
    role: "img",
    "aria-label": o,
    ...n,
    children: a
  }), t[5] = n, t[6] = s, t[7] = o, t[8] = c) : c = t[8], c;
}
var fSu = W({
  "VerifiedIcon.js"() {
    "use strict";

    I();
  }
});
import { jsx as Rx, jsxs as z5, Fragment as xTv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as vSu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as k6i, useState as w6i, useEffect as UJe } from "./react-runtime/react/esm-index-production.js";
function Hw(e, ...t) {
  const n = Pn(...t);
  return {
    className: ri(e, n.className),
    style: n.style
  };
}
function ATv() {
  return uX() ? "\u2318\u23CE" : "^\u23CE";
}
function RTv(e) {
  const t = vSu(21),
    {
      options: n,
      value: i,
      onChange: r,
      workspaceName: s,
      teamName: o,
      userEmail: a,
      location: c,
      scopeOptionRefsRef: l,
      localProjects: u,
      selectedProjectId: h,
      onProjectChange: p
    } = e,
    g = u != null && u.length > 0;
  let f;
  if (t[0] !== g || t[1] !== u || t[2] !== n || t[3] !== o || t[4] !== a || t[5] !== s) {
    f = [];
    for (const x of n) if (x === "project" && g) for (const A of u) f.push({
      kind: "project",
      project: A
    });else {
      const A = x === "user" ? a : x === "project" ? s : x === "team" ? o : void 0;
      f.push({
        kind: "scope",
        scope: x,
        subtitle: A
      });
    }
    t[0] = g, t[1] = u, t[2] = n, t[3] = o, t[4] = a, t[5] = s, t[6] = f;
  } else f = t[6];
  let v;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (v = Hw(void 0, g_.scopeSelector), t[7] = v) : v = t[7];
  const b = c === "modal" && g_.addPluginModalScopeOptionsModal;
  let y;
  t[8] !== b ? (y = Hw("ui-add-plugin-modal__scope-options", g_.addPluginModalScopeOptions, b), t[8] = b, t[9] = y) : y = t[9];
  let w;
  t[10] !== c || t[11] !== r || t[12] !== p || t[13] !== f || t[14] !== l || t[15] !== h || t[16] !== i ? (w = f.map((x, A) => {
    const M = x.kind === "project" ? `project:${x.project.id}` : x.scope,
      D = x.kind === "project" ? "Add to Project" : x.kind === "scope" && x.scope === "user" ? "Add for Myself" : x.kind === "scope" && x.scope === "team" ? "Add to Team" : "Add to Project",
      L = x.kind === "project" ? x.project.displayName : x.subtitle,
      O = x.kind === "project" ? i === "project" && h === x.project.id : i === x.scope;
    return Rx("button", {
      type: "button",
      "aria-pressed": O,
      ...Hw("ui-add-plugin-modal__scope-option", {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, g_.addPluginModalScopeOption),
      "data-location": c,
      "data-selected": O || void 0,
      onClick: () => {
        x.kind === "project" ? (r("project"), p?.(x.project.id)) : r(x.scope);
      },
      ref: l ? F => {
        l.current && (l.current[A] = F);
      } : void 0,
      children: z5("span", {
        ...Hw(void 0, g_.addPluginModalScopeText),
        children: [z5("span", {
          ...Hw(void 0, g_.scopeTextTitleRow),
          children: [c === "toolbar" ? Rx("span", {
            ...Hw(void 0, g_.addPluginModalScopeBadge),
            children: A + 1
          }) : Rx(sFi, {
            checked: O
          }), Rx("span", {
            ...Hw(void 0, g_.addPluginModalScopeTextTitle),
            children: D
          })]
        }), L && Rx("span", {
          ...Hw(void 0, g_.addPluginModalScopeTextSubtitle),
          children: L
        })]
      })
    }, M);
  }), t[10] = c, t[11] = r, t[12] = p, t[13] = f, t[14] = l, t[15] = h, t[16] = i, t[17] = w) : w = t[17];
  let E;
  return t[18] !== y || t[19] !== w ? (E = Rx("div", {
    ...v,
    children: Rx("div", {
      ...y,
      children: w
    })
  }), t[18] = y, t[19] = w, t[20] = E) : E = t[20], E;
}
function MTv({
  action: e,
  isLoading: t,
  primaryButtonLabel: n,
  primaryButtonLoadingLabel: i
}) {
  return t ? i || (e === "remove" ? "Removing..." : "Installing...") : n || (e === "remove" ? "Remove" : "Add Plugin");
}
function DTv(e) {
  const t = vSu(127),
    {
      plugin: n,
      variant: i,
      variablesContent: r,
      showScopeSelector: s,
      scopeOptions: o,
      selectedScope: a,
      onScopeChange: c,
      workspaceName: l,
      teamName: u,
      userEmail: h,
      scopeOptionRefsRef: p,
      location: g,
      onConfirm: f,
      onDetailsClick: v,
      onCancel: b,
      isLoading: y,
      error: w,
      action: E,
      primaryActionKeybinding: x,
      primaryButtonLabel: A,
      primaryButtonLoadingLabel: M,
      cancelButtonLabel: D,
      loadingVisualResetKey: L,
      primaryButtonRef: O,
      teamMarketplaces: F,
      selectedMarketplaceIds: H,
      onMarketplaceSelectionChange: B,
      selectedInstallMode: G,
      onInstallModeChange: j,
      localProjects: q,
      selectedProjectId: z,
      onProjectChange: Y,
      hideChrome: Z
    } = e,
    X = i === void 0 ? "default" : i,
    K = s === void 0 ? !0 : s,
    Q = y === void 0 ? !1 : y,
    te = w === void 0 ? null : w,
    ee = E === void 0 ? "add" : E,
    ne = D === void 0 ? "Cancel" : D,
    oe = Z === void 0 ? !1 : Z,
    ce = X === "compact",
    le = k6i(null),
    ue = n.publisher?.isVerified === !0,
    [de, pe] = w6i(!1),
    [fe, me] = w6i(!1),
    Ce = k6i(null),
    [ye, ke] = w6i("idle"),
    [Re, Ne] = w6i(0),
    Ke = k6i(null),
    qe = k6i(Q),
    je = g === "toolbar" ? bSu : _Su,
    it = g === "toolbar" ? SSu : ySu;
  let Ge, Xe;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (Ge = () => {
    pe(!1), me(!1);
  }, Xe = [], t[0] = Ge, t[1] = Xe) : (Ge = t[0], Xe = t[1]), UJe(Ge, Xe);
  let Be, dt;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (Be = () => () => {
    Ke.current !== null && (window.clearInterval(Ke.current), Ke.current = null);
  }, dt = [], t[2] = Be, t[3] = dt) : (Be = t[2], dt = t[3]), UJe(Be, dt);
  let et, Qe;
  t[4] !== Q || t[5] !== it || t[6] !== je ? (et = () => {
    const li = qe.current;
    if (qe.current = Q, Q) {
      Ke.current !== null && (window.clearInterval(Ke.current), Ke.current = null), ke("loading"), Ne(je), Ke.current = window.setInterval(() => {
        Ne(gr => {
          if (gr >= it) return gr;
          const es = it - gr,
            Ra = Math.max(.7, es * .12);
          return Math.min(it, gr + Ra);
        });
      }, kSu);
      return;
    }
    li && (Ke.current !== null && (window.clearInterval(Ke.current), Ke.current = null), ke("completing"), Ne(100));
  }, Qe = [Q, it, je], t[4] = Q, t[5] = it, t[6] = je, t[7] = et, t[8] = Qe) : (et = t[7], Qe = t[8]), UJe(et, Qe);
  let lt, xe;
  t[9] !== te || t[10] !== Q ? (lt = () => {
    Q || te == null || te === "" || (ke("idle"), Ne(0));
  }, xe = [te, Q], t[9] = te, t[10] = Q, t[11] = lt, t[12] = xe) : (lt = t[11], xe = t[12]), UJe(lt, xe);
  let rt, Ue;
  t[13] !== L ? (rt = () => {
    L !== void 0 && (ke("idle"), Ne(0));
  }, Ue = [L], t[13] = L, t[14] = rt, t[15] = Ue) : (rt = t[14], Ue = t[15]), UJe(rt, Ue);
  let mt, at;
  t[16] !== de || t[17] !== g || t[18] !== n.description ? (mt = () => {
    if (g !== "modal" || !n.description || de) {
      me(!1);
      return;
    }
    const li = Ce.current;
    if (!li) return;
    const gr = () => {
      me(li.scrollHeight > li.clientHeight + 1);
    };
    gr();
    const es = new ResizeObserver(gr);
    return es.observe(li), () => es.disconnect();
  }, at = [de, g, n.description], t[16] = de, t[17] = g, t[18] = n.description, t[19] = mt, t[20] = at) : (mt = t[19], at = t[20]), UJe(mt, at);
  const Je = g === "toolbar" ? "View Details" : "Show More",
    ht = Q || ye === "completing",
    Ot = a === "team" && F != null && F.length > 0 && (H == null || H.length === 0),
    Tt = `${Re}`;
  let Wt;
  t[21] !== Tt ? (Wt = {
    "--ui-add-plugin-progress": Tt
  }, t[21] = Tt, t[22] = Wt) : Wt = t[22];
  const Ht = Wt;
  let Pt;
  t[23] !== x ? (Pt = x === void 0 ? ATv() : x.label, t[23] = x, t[24] = Pt) : Pt = t[24];
  const Kt = Pt;
  let gt, st;
  t[25] !== ht || t[26] !== g || t[27] !== b || t[28] !== c || t[29] !== p || t[30] !== o ? (gt = () => {
    if (g !== "toolbar") return;
    const li = PTv,
      gr = es => {
        if (!ht && !(es.target instanceof HTMLElement && es.target.closest("[data-ui-dialog-root]") != null) && !li(es.target)) {
          if (es.key === "Escape" && b != null) {
            es.preventDefault(), es.stopPropagation(), b();
            return;
          }
          if (o.length > 1 && ["1", "2", "3"].includes(es.key)) {
            const Ra = parseInt(es.key, 10) - 1,
              _c = o[Ra];
            _c && (es.preventDefault(), es.stopPropagation(), c(_c), p?.current?.[Ra]?.focus());
          }
        }
      };
    return document.addEventListener("keydown", gr, {
      capture: !0
    }), () => document.removeEventListener("keydown", gr, {
      capture: !0
    });
  }, st = [ht, g, b, c, o, p], t[25] = ht, t[26] = g, t[27] = b, t[28] = c, t[29] = p, t[30] = o, t[31] = gt, t[32] = st) : (gt = t[31], st = t[32]), UJe(gt, st);
  let tt, St;
  t[33] !== g ? (tt = () => {
    if (g !== "toolbar") return;
    const li = requestAnimationFrame(() => {
      le.current?.focus();
    });
    return () => cancelAnimationFrame(li);
  }, St = [g], t[33] = g, t[34] = tt, t[35] = St) : (tt = t[34], St = t[35]), UJe(tt, St);
  const kt = te != null && te !== "",
    Bt = (ye === "loading" || ye === "completing") && g_.primaryButtonLoading;
  let Xt;
  t[36] !== Bt ? (Xt = Hw("ui-add-plugin-modal__primary-button", g_.primaryButton, Bt), t[36] = Bt, t[37] = Xt) : Xt = t[37];
  const tn = Xt,
    ln = ce && g_.footerActionsCompact;
  let an;
  t[38] !== ln ? (an = Hw("ui-add-plugin-modal__footer-actions", g_.addPluginModalFooterActions, ln), t[38] = ln, t[39] = an) : an = t[39];
  let pn;
  t[40] !== ne || t[41] !== ht || t[42] !== g || t[43] !== b ? (pn = b != null && Rx(Sr, {
    variant: "text",
    size: g === "toolbar" ? "sm" : "md",
    onClick: b,
    disabled: ht,
    kbs: g === "toolbar" ? "Esc" : void 0,
    children: ne
  }), t[40] = ne, t[41] = ht, t[42] = g, t[43] = b, t[44] = pn) : pn = t[44];
  const In = g === "toolbar" ? "sm" : "md",
    Nn = tn.className;
  let Ln;
  t[45] !== Ht || t[46] !== tn.style ? (Ln = {
    ...Ht,
    ...tn.style
  }, t[45] = Ht, t[46] = tn.style, t[47] = Ln) : Ln = t[47];
  const Ni = ht || Ot,
    Hi = ye !== "idle" ? ye : void 0,
    Qn = ht ? void 0 : Kt;
  let Bn;
  t[48] !== ee || t[49] !== ht || t[50] !== A || t[51] !== M ? (Bn = MTv({
    action: ee,
    isLoading: ht,
    primaryButtonLabel: A,
    primaryButtonLoadingLabel: M
  }), t[48] = ee, t[49] = ht, t[50] = A, t[51] = M, t[52] = Bn) : Bn = t[52];
  let Ti;
  t[53] !== f || t[54] !== tn.className || t[55] !== O || t[56] !== In || t[57] !== Ln || t[58] !== Ni || t[59] !== Hi || t[60] !== Qn || t[61] !== Bn ? (Ti = Rx(Sr, {
    ref: O,
    variant: "primary",
    size: In,
    className: Nn,
    style: Ln,
    onClick: f,
    disabled: Ni,
    "data-loading-visual-phase": Hi,
    kbs: Qn,
    children: Bn
  }), t[53] = f, t[54] = tn.className, t[55] = O, t[56] = In, t[57] = Ln, t[58] = Ni, t[59] = Hi, t[60] = Qn, t[61] = Bn, t[62] = Ti) : Ti = t[62];
  let cr;
  t[63] !== an || t[64] !== pn || t[65] !== Ti ? (cr = z5("div", {
    ...an,
    children: [pn, Ti]
  }), t[63] = an, t[64] = pn, t[65] = Ti, t[66] = cr) : cr = t[66];
  const _r = cr;
  let Qr, Dr, si;
  t[67] !== Je || t[68] !== de || t[69] !== oe || t[70] !== ce || t[71] !== fe || t[72] !== g || t[73] !== v || t[74] !== n.description ? (Qr = {
    className: "ui-1ham5me"
  }, Dr = !ce && n.description ? Rx("div", {
    children: z5("div", {
      ...Hw(void 0, g_.contentHeaderDescriptionWrapper),
      children: [Rx("span", {
        ref: Ce,
        ...Hw(void 0, g_.addPluginModalContentHeaderDescription, !de && g_.addPluginModalContentHeaderDescriptionClamped),
        children: n.description
      }), !de && !oe && (g === "toolbar" || g === "modal" && fe) && Rx("button", {
        type: "button",
        ...Hw(void 0, g_.descriptionMore, g_.descriptionMoreOverlay),
        onClick: () => {
          if (g === "toolbar" && v != null) {
            v();
            return;
          }
          pe(!0);
        },
        children: Je
      })]
    })
  }) : null, si = ri(`ui-add-plugin-content--${g}`, Qr.className), t[67] = Je, t[68] = de, t[69] = oe, t[70] = ce, t[71] = fe, t[72] = g, t[73] = v, t[74] = n.description, t[75] = Qr, t[76] = Dr, t[77] = si) : (Qr = t[75], Dr = t[76], si = t[77]);
  const Pr = g === "toolbar" ? le : void 0,
    Tr = g === "toolbar" ? -1 : void 0;
  let wr;
  t[78] !== _r || t[79] !== oe || t[80] !== ce || t[81] !== n || t[82] !== Dr || t[83] !== ue ? (wr = !oe && Rx("div", {
    ...Hw(void 0, g_.sections),
    children: Rx("div", {
      ...Hw(void 0, g_.pluginInfo, ce && g_.pluginInfoCompact),
      children: z5("div", {
        ...Hw(void 0, g_.addPluginModalContentHeader, ce && g_.contentHeaderCompact),
        children: [z5("div", {
          ...Hw("ui-add-plugin-modal__content-header-row", g_.addPluginModalContentHeaderRow),
          children: [z5("div", {
            ...Hw(void 0, g_.addPluginModalContentHeaderIconRow, ce && g_.contentHeaderIconRowCompact),
            children: [AG(n), z5("div", {
              ...Hw(void 0, g_.addPluginModalContentHeaderText, ce && g_.contentHeaderTextCompact),
              children: [Rx("p", {
                ...Hw(void 0, g_.addPluginModalContentHeaderTitle),
                children: n.displayName
              }), z5("p", {
                ...Hw(void 0, g_.addPluginModalContentHeaderSubtitle),
                children: [n.publisher?.displayName && z5(xTv, {
                  children: [Rx("span", {
                    ...Hw(void 0, g_.publisherName),
                    children: n.publisher.displayName
                  }), ue && Rx("span", {
                    "aria-hidden": !0,
                    children: "\xB7"
                  })]
                }), ue && z5("span", {
                  ...Hw(void 0, g_.verifiedByCursor),
                  children: [Rx(gSu, {
                    size: 12,
                    title: "Verified",
                    color: "currentColor",
                    className: "ui-1lliihq ui-2lah0s"
                  }), "Verified by Cursor"]
                })]
              })]
            })]
          }), ce && _r]
        }), Dr]
      })
    })
  }), t[78] = _r, t[79] = oe, t[80] = ce, t[81] = n, t[82] = Dr, t[83] = ue, t[84] = wr) : wr = t[84];
  const gs = oe ? Dr : null;
  let Er;
  t[85] !== q || t[86] !== g || t[87] !== Y || t[88] !== c || t[89] !== p || t[90] !== o || t[91] !== z || t[92] !== a || t[93] !== K || t[94] !== u || t[95] !== h || t[96] !== l ? (Er = K && o.length > 1 && Rx(RTv, {
    options: o,
    value: a,
    onChange: c,
    workspaceName: l,
    teamName: u,
    userEmail: h,
    location: g,
    scopeOptionRefsRef: p,
    localProjects: q,
    selectedProjectId: z,
    onProjectChange: Y
  }), t[85] = q, t[86] = g, t[87] = Y, t[88] = c, t[89] = p, t[90] = o, t[91] = z, t[92] = a, t[93] = K, t[94] = u, t[95] = h, t[96] = l, t[97] = Er) : Er = t[97];
  let so;
  t[98] !== B || t[99] !== H || t[100] !== a || t[101] !== F ? (so = a === "team" && F != null && F.length > 0 && B != null && z5("div", {
    ...Hw(void 0, g_.marketplaceSection),
    children: [Rx("p", {
      ...Hw(void 0, g_.marketplaceHeading),
      children: "Available Marketplaces"
    }), Rx(n0, {
      maxHeight: "150px",
      bottomFadeSize: 24,
      scrollbarVisibility: "hover",
      children: Rx("div", {
        ...Hw(void 0, g_.marketplaceList),
        children: F.map(li => {
          const gr = H?.includes(li.id) ?? !1,
            es = () => {
              const Ra = H ?? [],
                _c = gr ? Ra.filter(ji => ji !== li.id) : [...Ra, li.id];
              B(_c);
            };
          return z5("button", {
            type: "button",
            "aria-pressed": gr,
            ...Hw(void 0, g_.marketplaceRow),
            "data-selected": gr || void 0,
            onClick: es,
            children: [Rx(_1e, {
              checked: gr
            }), z5("span", {
              ...Hw(void 0, g_.marketplaceRowText),
              children: [Rx("span", {
                ...Hw(void 0, g_.marketplaceRowName),
                children: li.displayName ?? li.name
              }), z5("span", {
                ...Hw(void 0, g_.marketplaceRowMeta),
                children: [Rx("span", {
                  ...Hw(void 0, g_.marketplaceRowGroups),
                  children: li.groupNames != null && li.groupNames.length > 0 ? li.groupNames.join(", ") : "All members"
                }), li.totalMemberCount != null && z5("span", {
                  ...Hw(void 0, g_.marketplaceRowMembers),
                  children: [li.totalMemberCount, " ", li.totalMemberCount === 1 ? "member" : "members"]
                })]
              })]
            }), li.pluginCount != null && z5("span", {
              ...Hw(void 0, g_.marketplaceRowCount),
              children: [li.pluginCount, " ", li.pluginCount === 1 ? "Plugin" : "Plugins"]
            })]
          }, li.id);
        })
      })
    })]
  }), t[98] = B, t[99] = H, t[100] = a, t[101] = F, t[102] = so) : so = t[102];
  let ss;
  t[103] !== Ot || t[104] !== j || t[105] !== G || t[106] !== a || t[107] !== F ? (ss = a === "team" && F != null && F.length > 0 && j != null && z5("div", {
    ...Hw(void 0, g_.accessSettings),
    children: [Rx("p", {
      ...Hw(void 0, g_.marketplaceHeading),
      children: "Access Settings"
    }), z5("div", {
      ...Hw(void 0, g_.accessSettingsRow),
      children: [Rx("span", {
        ...Hw(void 0, g_.accessSettingsLabel),
        children: "Plugin Installation"
      }), z5("div", {
        ...Hw(void 0, g_.accessSettingsButtons),
        children: [Rx(Sr, {
          variant: "outline",
          size: "md",
          disabled: Ot,
          rootStyle: g_.accessModeButton,
          "aria-pressed": (G ?? "available") === "available",
          onClick: () => j("available"),
          children: "Default Off"
        }), Rx(Sr, {
          variant: "outline",
          size: "md",
          disabled: Ot,
          rootStyle: g_.accessModeButton,
          "aria-pressed": G === "default",
          onClick: () => j("default"),
          children: "Default On"
        }), Rx(Sr, {
          variant: "outline",
          size: "md",
          disabled: Ot,
          rootStyle: g_.accessModeButton,
          "aria-pressed": G === "required",
          onClick: () => j("required"),
          children: "Required"
        })]
      })]
    })]
  }), t[103] = Ot, t[104] = j, t[105] = G, t[106] = a, t[107] = F, t[108] = ss) : ss = t[108];
  let ra;
  t[109] !== te || t[110] !== _r || t[111] !== kt || t[112] !== oe || t[113] !== ce ? (ra = oe ? kt && Rx("p", {
    ...Hw(void 0, g_.error),
    children: te
  }) : (!ce || kt) && z5("div", {
    ...Hw("ui-add-plugin-modal__footer", g_.addPluginModalFooter, ce && kt && g_.footerErrorOnly),
    children: [kt && Rx("p", {
      ...Hw(void 0, g_.error),
      children: te
    }), !ce && _r]
  }), t[109] = te, t[110] = _r, t[111] = kt, t[112] = oe, t[113] = ce, t[114] = ra) : ra = t[114];
  let Vo;
  return t[115] !== Qr.style || t[116] !== si || t[117] !== Pr || t[118] !== Tr || t[119] !== wr || t[120] !== gs || t[121] !== Er || t[122] !== so || t[123] !== ss || t[124] !== ra || t[125] !== r ? (Vo = z5("div", {
    className: si,
    style: Qr.style,
    ref: Pr,
    tabIndex: Tr,
    children: [wr, gs, Er, r, so, ss, ra]
  }), t[115] = Qr.style, t[116] = si, t[117] = Pr, t[118] = Tr, t[119] = wr, t[120] = gs, t[121] = Er, t[122] = so, t[123] = ss, t[124] = ra, t[125] = r, t[126] = Vo) : Vo = t[126], Vo;
}
function PTv(e) {
  if (!(e instanceof HTMLElement)) return !1;
  if (e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.isContentEditable) return !0;
  const t = document.querySelector(".ai-input-full-input-box.full-input-box");
  return t != null && (e === t || t.contains(e));
}