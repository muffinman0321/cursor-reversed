function wkh(e) {
  const t = rit(18),
    {
      plugin: n,
      interactionActive: i,
      step: r,
      defaultStep: s,
      onStepChange: o,
      onClose: a,
      sharepointConnectEnabled: c,
      children: l
    } = e,
    u = i === void 0 ? !0 : i,
    h = c === void 0 ? !1 : c,
    [p, g] = iq(r, s ?? "scope", o, "AddPlugin.Flow"),
    [f, v] = Yoe(void 0),
    [b, y] = Yoe(!1);
  let w;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (w = new Map(), t[0] = w) : w = t[0];
  const E = qbe(w);
  let x;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (x = B => {
    const G = E.current;
    return G.set(B, (G.get(B) ?? 0) + 1), () => {
      const j = G.get(B) ?? 0;
      j <= 1 ? G.delete(B) : G.set(B, j - 1);
    };
  }, t[1] = x) : x = t[1];
  const A = x;
  let M;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (M = B => E.current.has(B), t[2] = M) : M = t[2];
  const D = M;
  let L;
  t[3] !== n ? (L = v6i(n), t[3] = n, t[4] = L) : L = t[4];
  let O;
  t[5] !== f || t[6] !== b || t[7] !== u || t[8] !== a || t[9] !== n || t[10] !== g || t[11] !== h || t[12] !== p || t[13] !== L ? (O = {
    plugin: n,
    variablesSchema: L,
    interactionActive: u,
    step: p,
    setStep: g,
    registerStep: A,
    hasStep: D,
    confirmedSaveContext: f,
    setConfirmedSaveContext: v,
    close: a,
    descriptionExpanded: b,
    setDescriptionExpanded: y,
    sharepointConnectEnabled: h
  }, t[5] = f, t[6] = b, t[7] = u, t[8] = a, t[9] = n, t[10] = g, t[11] = h, t[12] = p, t[13] = L, t[14] = O) : O = t[14];
  const F = O;
  let H;
  return t[15] !== l || t[16] !== F ? (H = Ay(v0o.Provider, {
    value: F,
    children: l
  }), t[15] = l, t[16] = F, t[17] = H) : H = t[17], H;
}
function e__(e) {
  const t = rit(10),
    {
      plugin: n,
      step: i,
      defaultStep: r,
      onStepChange: s,
      onClose: o,
      children: a,
      ref: c
    } = e;
  let l;
  t[0] !== a || t[1] !== c ? (l = Ay("div", {
    ref: c,
    "data-component": "add-plugin-flow",
    children: a
  }), t[0] = a, t[1] = c, t[2] = l) : l = t[2];
  let u;
  return t[3] !== r || t[4] !== o || t[5] !== s || t[6] !== n || t[7] !== i || t[8] !== l ? (u = Ay(wkh, {
    plugin: n,
    step: i,
    defaultStep: r,
    onStepChange: s,
    onClose: o,
    children: l
  }), t[3] = r, t[4] = o, t[5] = s, t[6] = n, t[7] = i, t[8] = l, t[9] = u) : u = t[9], u;
}
function t__(e) {
  const t = rit(26),
    {
      plugin: n,
      open: i,
      defaultOpen: r,
      onOpenChange: s,
      step: o,
      defaultStep: a,
      onStepChange: c,
      portalContainer: l,
      sharepointConnectEnabled: u,
      children: h
    } = e,
    p = u === void 0 ? !1 : u,
    g = qbe(null),
    [f, v] = Yoe(r ?? !1),
    b = i ?? f,
    [y, w] = Yoe(0);
  let E;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (E = () => {
    g.current?.close();
  }, t[0] = E) : E = t[0];
  const x = E;
  let A;
  t[1] !== s || t[2] !== i ? (A = (q, z) => {
    s?.(q, z), i === void 0 && !z.isCanceled && v(q);
  }, t[1] = s, t[2] = i, t[3] = A) : A = t[3];
  const M = A;
  let D;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (D = q => {
    q || w(n__);
  }, t[4] = D) : D = t[4];
  const L = D;
  let O;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (O = Ay(dkt.Backdrop, {}), t[5] = O) : O = t[5];
  let F;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (F = Ay("div", {
    className: "cursor-ui-10l6tqk cursor-ui-omnu4r cursor-ui-n5hqff",
    children: Ay(dkt.Close, {
      render: Ay(rp, {
        icon: "close",
        variant: "ghost",
        size: "sm",
        "aria-label": "Close"
      })
    })
  }), t[6] = F) : F = t[6];
  let H;
  t[7] !== h ? (H = Ay(dkt.Viewport, {
    children: DF(dkt.Popup, {
      "aria-label": "Add Plugins",
      initialFocus: !1,
      stylexStyles: HJi.popup,
      children: [F, Ay("div", {
        "data-component": "add-plugin-body",
        className: "cursor-ui-yamay9 cursor-ui-yfqnmn cursor-ui-1l90r2v cursor-ui-nm25rq",
        children: h
      })]
    })
  }), t[7] = h, t[8] = H) : H = t[8];
  let B;
  t[9] !== l || t[10] !== H ? (B = DF(dkt.Portal, {
    container: l,
    children: [O, H]
  }), t[9] = l, t[10] = H, t[11] = B) : B = t[11];
  let G;
  t[12] !== a || t[13] !== y || t[14] !== c || t[15] !== n || t[16] !== b || t[17] !== p || t[18] !== o || t[19] !== B ? (G = Ay(wkh, {
    plugin: n,
    interactionActive: b,
    step: o,
    defaultStep: a,
    onStepChange: c,
    onClose: x,
    sharepointConnectEnabled: p,
    children: B
  }, y), t[12] = a, t[13] = y, t[14] = c, t[15] = n, t[16] = b, t[17] = p, t[18] = o, t[19] = B, t[20] = G) : G = t[20];
  let j;
  return t[21] !== r || t[22] !== M || t[23] !== i || t[24] !== G ? (j = Ay(dkt.Root, {
    open: i,
    defaultOpen: r,
    onOpenChange: M,
    onOpenChangeComplete: L,
    actionsRef: g,
    children: G
  }), t[21] = r, t[22] = M, t[23] = i, t[24] = G, t[25] = j) : j = t[25], j;
}
function n__(e) {
  return e + 1;
}
function Ckh() {
  const e = rit(9),
    [t, n] = Yoe("idle"),
    [i, r] = Yoe(0),
    s = qbe(null);
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = () => {
    s.current !== null && (window.clearInterval(s.current), s.current = null);
  }, e[0] = o) : o = e[0];
  const a = o;
  let c, l;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (c = () => a, l = [a], e[1] = c, e[2] = l) : (c = e[1], l = e[2]), hNe(c, l);
  let u;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (u = () => {
    a(), n("loading"), r(Akh), s.current = window.setInterval(() => {
      r(i__);
    }, Rkh);
  }, e[3] = u) : u = e[3];
  const h = u;
  let p;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (p = () => {
    a(), n("completing"), r(100);
  }, e[4] = p) : p = e[4];
  const g = p;
  let f;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (f = () => {
    a(), n("idle"), r(0);
  }, e[5] = f) : f = e[5];
  const v = f;
  let b;
  return e[6] !== t || e[7] !== i ? (b = {
    phase: t,
    progressPercent: i,
    begin: h,
    complete: g,
    reset: v
  }, e[6] = t, e[7] = i, e[8] = b) : b = e[8], b;
}
function i__(e) {
  if (e >= $Ji) return e;
  const t = $Ji - e,
    n = Math.max(.7, t * .12);
  return Math.min($Ji, e + n);
}
function Tkh(e, t) {
  const n = rit(7),
    i = qbe(null);
  let r, s;
  n[0] !== t ? (r = () => {
    !t && i.current !== null && (window.clearTimeout(i.current), i.current = null);
  }, s = [t], n[0] = t, n[1] = r, n[2] = s) : (r = n[1], s = n[2]), hNe(r, s);
  let o, a;
  n[3] === Symbol.for("react.memo_cache_sentinel") ? (o = () => () => {
    i.current !== null && (window.clearTimeout(i.current), i.current = null);
  }, a = [], n[3] = o, n[4] = a) : (o = n[3], a = n[4]), hNe(o, a);
  let c;
  return n[5] !== e ? (c = () => {
    i.current = window.setTimeout(() => {
      e();
    }, xkh);
  }, n[5] = e, n[6] = c) : c = n[6], c;
}
function r__() {
  return uX() ? "\u2318\u23CE" : "^\u23CE";
}
function Ekh(e) {
  const t = rit(30),
    {
      partName: n
    } = e,
    {
      plugin: i,
      descriptionExpanded: r,
      setDescriptionExpanded: s
    } = f0o(n),
    o = i.publisher?.isVerified === !0,
    [a, c] = Yoe(!1),
    l = qbe(null);
  let u, h;
  t[0] !== r || t[1] !== i.description ? (u = () => {
    if (!i.description || r) {
      c(!1);
      return;
    }
    const A = l.current;
    if (!A) return;
    const M = () => {
      c(A.scrollHeight > A.clientHeight + 1);
    };
    M();
    const D = new ResizeObserver(M);
    return D.observe(A), () => D.disconnect();
  }, h = [r, i.description], t[0] = r, t[1] = i.description, t[2] = u, t[3] = h) : (u = t[2], h = t[3]), hNe(u, h);
  let p;
  t[4] !== i ? (p = AG(i), t[4] = i, t[5] = p) : p = t[5];
  let g;
  t[6] !== i.displayName ? (g = Ay("p", {
    "data-component": "add-plugin-title",
    className: "cursor-ui-fc7y3v cursor-ui-1yl5bsf cursor-ui-1wd3ewq cursor-ui-1ja60sm cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b",
    children: i.displayName
  }), t[6] = i.displayName, t[7] = g) : g = t[7];
  let f;
  t[8] !== i.publisher || t[9] !== o ? (f = i.publisher?.displayName && DF(Xv_, {
    children: [Ay("span", {
      className: "cursor-ui-euugli cursor-ui-b3r6kr cursor-ui-lyipyv",
      children: i.publisher.displayName
    }), o && Ay("span", {
      "aria-hidden": !0,
      children: "\xB7"
    })]
  }), t[8] = i.publisher, t[9] = o, t[10] = f) : f = t[10];
  let v;
  t[11] !== o ? (v = o && DF("span", {
    className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-195vfkc cursor-ui-2lah0s cursor-ui-1l2wm4q cursor-ui-3hx2px",
    children: [Ay(gSu, {
      size: 12,
      title: "Verified",
      color: "currentColor"
    }), "Verified by Cursor"]
  }), t[11] = o, t[12] = v) : v = t[12];
  let b;
  t[13] !== f || t[14] !== v ? (b = DF("p", {
    "data-component": "add-plugin-subtitle",
    className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-1jnr06f cursor-ui-euugli cursor-ui-1wm8ruf cursor-ui-20ajya cursor-ui-19aaqeu cursor-ui-19ji09o cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b cursor-ui-uxw1ft cursor-ui-b3r6kr cursor-ui-lyipyv",
    children: [f, v]
  }), t[13] = f, t[14] = v, t[15] = b) : b = t[15];
  let y;
  t[16] !== g || t[17] !== b ? (y = DF("div", {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-12mrbbr cursor-ui-euugli cursor-ui-b3r6kr",
    children: [g, b]
  }), t[16] = g, t[17] = b, t[18] = y) : y = t[18];
  let w;
  t[19] !== p || t[20] !== y ? (w = Ay("div", {
    className: "cursor-ui-78zum5 cursor-ui-1cy8zhl cursor-ui-1v2ro7d cursor-ui-1qughib",
    children: DF("div", {
      className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-167g77z",
      children: [p, y]
    })
  }), t[19] = p, t[20] = y, t[21] = w) : w = t[21];
  let E;
  t[22] !== r || t[23] !== a || t[24] !== i.description || t[25] !== s ? (E = i.description && Ay("div", {
    children: DF("div", {
      className: "cursor-ui-1n2onr6 cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-jpr12u cursor-ui-j3b58b",
      children: [Ay("span", {
        ref: l,
        "data-component": "add-plugin-description",
        ...{
          0: {
            className: "cursor-ui-1lliihq cursor-ui-1wm8ruf cursor-ui-20ajya cursor-ui-1wd3ewq cursor-ui-1ja60sm cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b"
          },
          1: {
            className: "cursor-ui-1wm8ruf cursor-ui-20ajya cursor-ui-1wd3ewq cursor-ui-1ja60sm cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b cursor-ui-104kibb cursor-ui-1h7i4cw cursor-ui-1l13ptj cursor-ui-1ua5tub cursor-ui-b3r6kr"
          }
        }[!r << 0],
        children: i.description
      }), !r && a && Ay("button", {
        type: "button",
        "data-component": "add-plugin-description-more",
        className: "cursor-ui-1rg5ohu cursor-ui-esxkg8 cursor-ui-1wm8ruf cursor-ui-1pd3egz cursor-ui-1uagk0 cursor-ui-e7p720 cursor-ui-tpb3dr cursor-ui-tce524 cursor-ui-1b6ezvb cursor-ui-18o3ruo cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-1ejq31n cursor-ui-11pwa6s cursor-ui-1sy0etr cursor-ui-1b16gh4 cursor-ui-exx8yu cursor-ui-1xpa7k cursor-ui-18d9i69 cursor-ui-1uhho1l cursor-ui-1ypdohk cursor-ui-11njtxf cursor-ui-uxw1ft cursor-ui-1k57tk5 cursor-ui-1t137rt cursor-ui-1uczgqu cursor-ui-1wfwxd8 cursor-ui-1cpjm7i cursor-ui-1hmns74 cursor-ui-3cmejs cursor-ui-1y3wzot cursor-ui-hq5o37 cursor-ui-t8qhtf cursor-ui-kk1bqk cursor-ui-5kpnyo cursor-ui-4s59pg cursor-ui-q6k3b2 cursor-ui-10l6tqk cursor-ui-3m8u43 cursor-ui-1ey2m1c cursor-ui-1ja60sm cursor-ui-ie3lvd",
        onClick: () => s(!0),
        children: "Show More"
      })]
    })
  }), t[22] = r, t[23] = a, t[24] = i.description, t[25] = s, t[26] = E) : E = t[26];
  let x;
  return t[27] !== E || t[28] !== w ? (x = DF("div", {
    "data-component": "add-plugin-header",
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-167g77z cursor-ui-zueoph",
    children: [w, E]
  }), t[27] = E, t[28] = w, t[29] = x) : x = t[29], x;
}
function Ikh(e) {
  const t = rit(28),
    {
      confirmLabel: n,
      confirmLoadingLabel: i,
      onConfirm: r,
      confirmDisabled: s,
      loadingVisual: o,
      cancelLabel: a,
      onCancel: c,
      error: l,
      confirmRef: u
    } = e,
    h = o.phase !== "idle",
    p = l != null && l !== "";
  let g;
  t[0] !== l || t[1] !== p ? (g = p && Ay("p", {
    "data-component": "add-plugin-error",
    className: "cursor-ui-1gslohp cursor-ui-ack27t cursor-ui-12nagc cursor-ui-j3b58b cursor-ui-1wm8ruf cursor-ui-17t3aaf",
    children: l
  }), t[0] = l, t[1] = p, t[2] = g) : g = t[2];
  let f;
  t[3] !== a || t[4] !== h || t[5] !== c ? (f = Ay(Sr, {
    variant: "text",
    size: "md",
    onClick: c,
    disabled: h,
    children: a
  }), t[3] = a, t[4] = h, t[5] = c, t[6] = f) : f = t[6];
  const v = h && HJi.confirmButtonLoading;
  let b;
  t[7] !== v ? (b = [HJi.confirmButton, v], t[7] = v, t[8] = b) : b = t[8];
  const y = `${o.progressPercent}`;
  let w;
  t[9] !== y ? (w = {
    "--ui-add-plugin-progress": y
  }, t[9] = y, t[10] = w) : w = t[10];
  const E = h || s,
    x = o.phase !== "idle" ? o.phase : void 0;
  let A;
  t[11] !== h ? (A = h ? void 0 : r__(), t[11] = h, t[12] = A) : A = t[12];
  const M = h ? i : n;
  let D;
  t[13] !== u || t[14] !== r || t[15] !== M || t[16] !== b || t[17] !== w || t[18] !== E || t[19] !== x || t[20] !== A ? (D = Ay(Sr, {
    ref: u,
    variant: "primary",
    size: "md",
    rootStyle: b,
    style: w,
    onClick: r,
    disabled: E,
    "data-loading-visual-phase": x,
    kbs: A,
    children: M
  }), t[13] = u, t[14] = r, t[15] = M, t[16] = b, t[17] = w, t[18] = E, t[19] = x, t[20] = A, t[21] = D) : D = t[21];
  let L;
  t[22] !== D || t[23] !== f ? (L = DF("div", {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-13a6bvl cursor-ui-167g77z",
    children: [f, D]
  }), t[22] = D, t[23] = f, t[24] = L) : L = t[24];
  let O;
  return t[25] !== g || t[26] !== L ? (O = DF("div", {
    "data-component": "add-plugin-footer",
    className: "cursor-ui-78zum5 cursor-ui-2lah0s cursor-ui-6s0dn4 cursor-ui-13a6bvl cursor-ui-167g77z cursor-ui-z9dl7a cursor-ui-1xpa7k cursor-ui-18d9i69 cursor-ui-1lfpczk",
    children: [g, L]
  }), t[25] = g, t[26] = L, t[27] = O) : O = t[27], O;
}
function s__(e) {
  const t = rit(65),
    {
      scopeOptions: n,
      workspaceName: i,
      teamName: r,
      userEmail: s,
      teamMarketplaces: o,
      localProjects: a,
      forcedTeamInstall: c,
      confirmAction: l,
      onCancel: u,
      cancelLabel: h
    } = e,
    p = h === void 0 ? "Cancel" : h,
    g = f0o("AddPlugin.ScopeStep"),
    [f, v] = Yoe(n[0] ?? "user");
  let b;
  t[0] !== c ? (b = c !== void 0 ? [c.marketplaceId] : [], t[0] = c, t[1] = b) : b = t[1];
  const [y, w] = Yoe(b),
    [E, x] = Yoe(c?.installMode ?? "available"),
    [A, M] = Yoe(a?.[0]?.id),
    [D, L] = Yoe(null),
    O = Ckh(),
    F = Tkh(g.close, g.interactionActive),
    H = qbe(!1),
    B = qbe(!1);
  let G;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (G = [], t[2] = G) : G = t[2];
  const j = qbe(G),
    q = qbe(g.interactionActive);
  let z, Y;
  t[3] !== g.interactionActive ? (z = () => {
    q.current = g.interactionActive;
  }, Y = [g.interactionActive], t[3] = g.interactionActive, t[4] = z, t[5] = Y) : (z = t[4], Y = t[5]), hNe(z, Y);
  let Z;
  t[6] !== g ? (Z = () => g.registerStep("scope"), t[6] = g, t[7] = Z) : Z = t[7];
  let X;
  t[8] !== g.registerStep ? (X = [g.registerStep], t[8] = g.registerStep, t[9] = X) : X = t[9], hNe(Z, X);
  const K = c === void 0 ? o : void 0,
    Q = f === "team" && K != null && K.length > 0 && y.length === 0;
  let te;
  t[10] !== g.close || t[11] !== u ? (te = () => {
    L(null), (u ?? g.close)();
  }, t[10] = g.close, t[11] = u, t[12] = te) : te = t[12];
  const ee = te;
  let ne;
  t[13] !== F || t[14] !== l || t[15] !== g || t[16] !== O || t[17] !== E || t[18] !== y || t[19] !== A || t[20] !== f ? (ne = async () => {
    if (H.current || B.current) return;
    const qe = {
        scope: f,
        projectId: f === "project" ? A : void 0,
        marketplaceIds: f === "team" ? y : [],
        installMode: E
      },
      je = qe.scope === "team" && qe.marketplaceIds.length > 0;
    return B.current = !0, L(null), O.begin(), await (async () => {
      const it = await l(qe);
      if (!q.current) {
        B.current = !1, O.reset();
        return;
      }
      const Ge = it?.marketplaceIds ?? qe.marketplaceIds;
      if (!(g.sharepointConnectEnabled && g.plugin.name === "sharepoint") && g.hasStep("configure") && g.variablesSchema !== void 0 && (qe.scope === "user" || je)) {
        g.setConfirmedSaveContext({
          scope: qe.scope,
          marketplaceIds: je ? Ge : [],
          installMode: qe.installMode
        }), B.current = !1, O.reset(), g.setStep("configure");
        return;
      }
      H.current = !0, B.current = !1, O.complete(), F();
    })().catch(it => {
      L(`Error adding plugin: ${KMu(it, je ? "Failed to add plugin to marketplace" : "Failed to install plugin")}`), B.current = !1, O.reset();
    });
  }, t[13] = F, t[14] = l, t[15] = g, t[16] = O, t[17] = E, t[18] = y, t[19] = A, t[20] = f, t[21] = ne) : ne = t[21];
  const oe = ne,
    ce = g.step === "scope",
    le = g.interactionActive && ce;
  let ue, de;
  if (t[22] !== oe || t[23] !== Q || t[24] !== le || t[25] !== a || t[26] !== n ? (ue = () => {
    if (!le) return;
    const qe = je => {
      if (B.current || H.current) return;
      const it = je.metaKey || je.ctrlKey,
        Ge = je.key === "Enter" || je.key === "Return";
      if (it && Ge) {
        if (Q) return;
        je.preventDefault(), je.stopPropagation(), oe();
        return;
      }
      const Xe = a != null && a.length > 0;
      if (n.length > 1 && !Xe) {
        const Be = je.target;
        if (!(Be.tagName === "INPUT" || Be.tagName === "TEXTAREA" || Be.isContentEditable) && (je.key === "1" || je.key === "2")) {
          const et = je.key === "1" ? 0 : 1,
            Qe = n[et];
          Qe && (je.preventDefault(), je.stopPropagation(), v(Qe), j.current[et]?.focus());
        }
      }
    };
    return document.addEventListener("keydown", qe, {
      capture: !0
    }), () => document.removeEventListener("keydown", qe, {
      capture: !0
    });
  }, de = [oe, le, Q, a, n], t[22] = oe, t[23] = Q, t[24] = le, t[25] = a, t[26] = n, t[27] = ue, t[28] = de) : (ue = t[27], de = t[28]), hNe(ue, de), !ce) return null;
  const pe = a != null && a.length > 0;
  let fe;
  if (t[29] !== pe || t[30] !== a || t[31] !== n || t[32] !== r || t[33] !== s || t[34] !== i) {
    fe = [];
    for (const qe of n) if (qe === "project" && pe) for (const je of a) fe.push({
      kind: "project",
      project: je
    });else {
      const je = qe === "user" ? s : qe === "project" ? i : qe === "team" ? r : void 0;
      fe.push({
        kind: "scope",
        scope: qe,
        subtitle: je
      });
    }
    t[29] = pe, t[30] = a, t[31] = n, t[32] = r, t[33] = s, t[34] = i, t[35] = fe;
  } else fe = t[35];
  let me;
  t[36] === Symbol.for("react.memo_cache_sentinel") ? (me = Ay("div", {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-167g77z",
    children: Ay("div", {
      className: "cursor-ui-b3r6kr",
      children: Ay(Ekh, {
        partName: "AddPlugin.ScopeStep"
      })
    })
  }), t[36] = me) : me = t[36];
  let Ce;
  t[37] !== fe || t[38] !== n.length || t[39] !== A || t[40] !== f ? (Ce = n.length > 1 && Ay("div", {
    "data-component": "add-plugin-scope-selector",
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-1jnr06f cursor-ui-14vqqas",
    children: Ay("div", {
      className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-195vfkc cursor-ui-2z3yb8 cursor-ui-1odjw0f cursor-ui-mzs88n cursor-ui-6m4x6a cursor-ui-1597r2g cursor-ui-12o6m6d cursor-ui-122zoth cursor-ui-1nz211u cursor-ui-h4bufa cursor-ui-xefvfb cursor-ui-3kcff6 cursor-ui-q4csgg cursor-ui-1jjkgcc cursor-ui-9lj5z4 cursor-ui-1h7ukko cursor-ui-1w2qy2t cursor-ui-47c6vt cursor-ui-ko1upl cursor-ui-c2x3b cursor-ui-9z2bt5 cursor-ui-jburdt cursor-ui-9xsh1y cursor-ui-1ftd4sf",
      children: fe.map((qe, je) => {
        const it = qe.kind === "project" ? `project:${qe.project.id}` : qe.scope,
          Ge = qe.kind === "project" ? "Add to Project" : qe.scope === "user" ? "Add for Myself" : qe.scope === "team" ? "Add to Team" : "Add to Project",
          Xe = qe.kind === "project" ? qe.project.displayName : qe.subtitle,
          Be = qe.kind === "project" ? f === "project" && A === qe.project.id : f === qe.scope;
        return Ay("button", {
          type: "button",
          "aria-pressed": Be,
          "data-component": "add-plugin-scope-option",
          "data-selected": Be || void 0,
          className: "cursor-ui--default-marker cursor-ui-78zum5 cursor-ui-1cy8zhl cursor-ui-1yrsyyn cursor-ui-y13l1i cursor-ui-10b6aqq cursor-ui-163pfp cursor-ui-esxkg8 cursor-ui-11wthnw cursor-ui-12oqio5 cursor-ui-178xt8z cursor-ui-s1s249 cursor-ui-so031l cursor-ui-e0pwq cursor-ui-13fuv20 cursor-ui-32b0ac cursor-ui-1q0q8m5 cursor-ui-19ypqd9 cursor-ui-1v8p93f cursor-ui-he5wa1 cursor-ui-16stqrj cursor-ui-1g4hjc cursor-ui-jbqb8w cursor-ui-mj0db2 cursor-ui-1w9gnzd cursor-ui-19aaqeu cursor-ui-n2mk8z cursor-ui-1ypdohk cursor-ui-fagghw cursor-ui-x6bhzk cursor-ui-wji4o3 cursor-ui-dpxx8g cursor-ui-1l9t207 cursor-ui-1x65lqo cursor-ui-hlp2gg cursor-ui-i5y0ii cursor-ui-1xwnvu1 cursor-ui-z2lg3n cursor-ui-1n5q8uh cursor-ui-wlpgjh",
          onClick: () => {
            qe.kind === "project" ? (v("project"), M(qe.project.id)) : v(qe.scope);
          },
          ref: dt => {
            j.current[je] = dt;
          },
          children: DF("span", {
            className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-1cy8zhl",
            children: [DF("span", {
              className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-167g77z",
              children: [Ay(sFi, {
                checked: Be
              }), Ay("span", {
                className: "cursor-ui-1wd3ewq cursor-ui-1wm8ruf cursor-ui-spwq11 cursor-ui-1ktcbtz cursor-ui-1pxj48f",
                children: Ge
              })]
            }), Xe && Ay("span", {
              className: "cursor-ui-19aaqeu cursor-ui-y5h43f cursor-ui-19ji09o cursor-ui-18cvvyg cursor-ui-1payohk cursor-ui-1ktcbtz cursor-ui-1pxj48f",
              children: Xe
            })]
          })
        }, it);
      })
    })
  }), t[37] = fe, t[38] = n.length, t[39] = A, t[40] = f, t[41] = Ce) : Ce = t[41];
  let ye;
  t[42] !== y || t[43] !== f || t[44] !== K ? (ye = f === "team" && K != null && K.length > 0 && DF("div", {
    "data-component": "add-plugin-marketplace-section",
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-17d4w8g cursor-ui-14vqqas",
    children: [Ay("p", {
      className: "cursor-ui-esxkg8 cursor-ui-1wm8ruf cursor-ui-spwq11 cursor-ui-1yl5bsf cursor-ui-19aaqeu cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b cursor-ui-exx8yu cursor-ui-pf9j6y cursor-ui-18d9i69 cursor-ui-j9uezu",
      children: "Available Marketplaces"
    }), Ay(n0, {
      maxHeight: "150px",
      bottomFadeSize: 24,
      scrollbarVisibility: "hover",
      children: Ay("div", {
        className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-i07v4r cursor-ui-ur7f20 cursor-ui-b3r6kr",
        children: K.map(qe => {
          const je = y.includes(qe.id);
          return DF("button", {
            type: "button",
            "aria-pressed": je,
            "data-component": "add-plugin-marketplace-row",
            "data-selected": je || void 0,
            className: "cursor-ui-78zum5 cursor-ui-1cy8zhl cursor-ui-883omv cursor-ui-z9dl7a cursor-ui-nuq7ks cursor-ui-sag5q8 cursor-ui-f18ygs cursor-ui-esxkg8 cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-1ejq31n cursor-ui-11pwa6s cursor-ui-1sy0etr cursor-ui-1b16gh4 cursor-ui-jbqb8w cursor-ui-1kj6vsg cursor-ui-148mvo3 cursor-ui-1wd3ewq cursor-ui-1ypdohk cursor-ui-hds75k cursor-ui-x6bhzk cursor-ui-wji4o3 cursor-ui-dpxx8g cursor-ui-euugli cursor-ui-2u8bby cursor-ui-1l9t207 cursor-ui-1x65lqo cursor-ui-hlp2gg cursor-ui-i5y0ii cursor-ui-1xwnvu1 cursor-ui-z2lg3n cursor-ui-1n5q8uh cursor-ui-wlpgjh cursor-ui-q0ftij cursor-ui-1k0ajt5 cursor-ui-1k5g069 cursor-ui-c0eeaq",
            onClick: () => {
              w(Ge => je ? Ge.filter(Xe => Xe !== qe.id) : [...Ge, qe.id]);
            },
            children: [Ay(_1e, {
              checked: je
            }), DF("span", {
              className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-12mrbbr cursor-ui-euugli cursor-ui-98rzlu",
              children: [Ay("span", {
                className: "cursor-ui-1wm8ruf cursor-ui-spwq11 cursor-ui-1wd3ewq cursor-ui-uxw1ft cursor-ui-b3r6kr cursor-ui-lyipyv",
                children: qe.displayName ?? qe.name
              }), DF("span", {
                className: "cursor-ui-78zum5 cursor-ui-1pha0wt cursor-ui-1jnr06f cursor-ui-y5h43f cursor-ui-19ji09o cursor-ui-19aaqeu cursor-ui-euugli cursor-ui-b3r6kr",
                children: [Ay("span", {
                  className: "cursor-ui-98rzlu cursor-ui-euugli cursor-ui-uxw1ft cursor-ui-b3r6kr cursor-ui-lyipyv",
                  children: qe.groupNames != null && qe.groupNames.length > 0 ? qe.groupNames.join(", ") : "All members"
                }), qe.totalMemberCount != null && DF("span", {
                  className: "cursor-ui-2lah0s cursor-ui-uxw1ft",
                  children: [qe.totalMemberCount, " ", qe.totalMemberCount === 1 ? "member" : "members"]
                })]
              })]
            }), qe.pluginCount != null && DF("span", {
              className: "cursor-ui-2lah0s cursor-ui-y5h43f cursor-ui-spwq11 cursor-ui-19aaqeu cursor-ui-vijh9v",
              children: [qe.pluginCount, " ", qe.pluginCount === 1 ? "Plugin" : "Plugins"]
            })]
          }, qe.id);
        })
      })
    })]
  }), t[42] = y, t[43] = f, t[44] = K, t[45] = ye) : ye = t[45];
  let ke;
  t[46] !== Q || t[47] !== E || t[48] !== f || t[49] !== K ? (ke = f === "team" && K != null && K.length > 0 && DF("div", {
    "data-component": "add-plugin-access-settings",
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-17d4w8g cursor-ui-14vqqas",
    children: [Ay("p", {
      className: "cursor-ui-esxkg8 cursor-ui-1wm8ruf cursor-ui-spwq11 cursor-ui-1yl5bsf cursor-ui-19aaqeu cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b cursor-ui-exx8yu cursor-ui-pf9j6y cursor-ui-18d9i69 cursor-ui-j9uezu",
      children: "Access Settings"
    }), DF("div", {
      className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1qughib cursor-ui-1v2ro7d cursor-ui-1y1aw1k cursor-ui-cicffo cursor-ui-wib8y2 cursor-ui-1lqa7cf cursor-ui-i07v4r cursor-ui-ur7f20",
      children: [Ay("span", {
        className: "cursor-ui-esxkg8 cursor-ui-1wm8ruf cursor-ui-spwq11 cursor-ui-1wd3ewq",
        children: "Plugin Installation"
      }), DF("div", {
        className: "cursor-ui-78zum5 cursor-ui-17d4w8g cursor-ui-15e2b5d cursor-ui-1h452ua cursor-ui-ow2wjs cursor-ui-1m04nkf cursor-ui-1j96v56 cursor-ui-1q1sde cursor-ui-40j8lx cursor-ui-1jxl75k cursor-ui-16majkz cursor-ui-te972t",
        children: [Ay(Sr, {
          variant: "outline",
          size: "md",
          disabled: Q,
          "aria-pressed": E === "available",
          onClick: () => x("available"),
          children: "Default Off"
        }), Ay(Sr, {
          variant: "outline",
          size: "md",
          disabled: Q,
          "aria-pressed": E === "default",
          onClick: () => x("default"),
          children: "Default On"
        }), Ay(Sr, {
          variant: "outline",
          size: "md",
          disabled: Q,
          "aria-pressed": E === "required",
          onClick: () => x("required"),
          children: "Required"
        })]
      })]
    })]
  }), t[46] = Q, t[47] = E, t[48] = f, t[49] = K, t[50] = ke) : ke = t[50];
  let Re;
  t[51] !== oe ? (Re = () => void oe(), t[51] = oe, t[52] = Re) : Re = t[52];
  let Ne;
  t[53] !== p || t[54] !== D || t[55] !== ee || t[56] !== Q || t[57] !== O || t[58] !== Re ? (Ne = Ay(Ikh, {
    confirmLabel: "Add Plugin",
    confirmLoadingLabel: "Installing...",
    onConfirm: Re,
    confirmDisabled: Q,
    loadingVisual: O,
    cancelLabel: p,
    onCancel: ee,
    error: D
  }), t[53] = p, t[54] = D, t[55] = ee, t[56] = Q, t[57] = O, t[58] = Re, t[59] = Ne) : Ne = t[59];
  let Ke;
  return t[60] !== Ce || t[61] !== ye || t[62] !== ke || t[63] !== Ne ? (Ke = DF("div", {
    "data-component": "add-plugin-scope-step",
    className: "cursor-ui-1ham5me cursor-ui-hf712e",
    children: [me, Ce, ye, ke, Ne]
  }), t[60] = Ce, t[61] = ye, t[62] = ke, t[63] = Ne, t[64] = Ke) : Ke = t[64], Ke;
}
function o__(e) {
  if (e !== null) try {
    e.closed || e.close();
  } catch {}
}
function a__({
  saveAction: e,
  connectAction: t,
  prepareConnect: n,
  initialValues: i,
  saveContext: r,
  onCancel: s,
  cancelLabel: o = "Close"
}) {
  const a = f0o("AddPlugin.ConfigureStep"),
    [c, l] = Yoe(() => zyu(a.variablesSchema, i)),
    [u, h] = Yoe(null),
    p = Ckh(),
    g = Tkh(a.close, a.interactionActive),
    f = qbe(!1),
    v = qbe(!1),
    b = qbe(a.interactionActive);
  hNe(() => {
    b.current = a.interactionActive;
  }, [a.interactionActive]), hNe(() => a.registerStep("configure"), [a.registerStep]);
  const y = () => {
      h(null), (s ?? a.close)();
    },
    w = Zv_(async () => {
      if (f.current || v.current) return;
      const A = n?.() ?? null;
      let M = !1;
      v.current = !0, h(null), p.begin();
      try {
        const D = a.confirmedSaveContext ?? r ?? Mkh;
        if (Object.keys(c).length === 0) await e({}, D);else {
          const L = Kyu({
            schema: a.variablesSchema,
            values: c
          });
          if (!L.success) {
            h(L.error), v.current = !1, p.reset();
            return;
          }
          if (L.data === void 0) {
            h("Plugin configuration schema is unavailable"), v.current = !1, p.reset();
            return;
          }
          await e(L.data, D);
        }
        if (!b.current) {
          v.current = !1, p.reset();
          return;
        }
        if (t) {
          if (M = !0, await t(a.plugin, A), !b.current) {
            v.current = !1, p.reset();
            return;
          }
          f.current = !0, v.current = !1, p.reset(), a.close();
        } else f.current = !0, v.current = !1, p.complete(), g();
      } catch (D) {
        h(`Error saving plugin configuration: ${KMu(D, "Failed to save plugin configuration")}`), v.current = !1, p.reset();
      } finally {
        M || o__(A);
      }
    }, [g, t, a, p, n, e, r, c]),
    E = a.step === "configure",
    x = a.interactionActive && E;
  return hNe(() => {
    if (!x) return;
    const A = M => {
      if (v.current || f.current) return;
      const D = M.metaKey || M.ctrlKey,
        L = M.key === "Enter" || M.key === "Return";
      D && L && (M.preventDefault(), M.stopPropagation(), w());
    };
    return document.addEventListener("keydown", A, {
      capture: !0
    }), () => document.removeEventListener("keydown", A, {
      capture: !0
    });
  }, [w, x]), E ? DF("div", {
    "data-component": "add-plugin-configure-step",
    className: "cursor-ui-1ham5me cursor-ui-hf712e",
    children: [Ay("div", {
      className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-167g77z",
      children: Ay("div", {
        className: "cursor-ui-b3r6kr",
        children: Ay(Ekh, {
          partName: "AddPlugin.ConfigureStep"
        })
      })
    }), a.variablesSchema !== void 0 && Ay(Yyu, {
      schema: a.variablesSchema,
      values: c,
      onChange: l
    }), Ay(Ikh, {
      confirmLabel: t ? "Connect" : "Save",
      confirmLoadingLabel: t ? "Connecting..." : "Saving...",
      onConfirm: () => void w(),
      confirmDisabled: !1,
      loadingVisual: p,
      cancelLabel: o,
      onCancel: y,
      error: u
    })]
  }) : null;
}
var xkh,
  Akh,
  $Ji,
  Rkh,
  HJi,
  v0o,
  Mkh,
  $7e,
  _0o = W({
    "AddPlugin.js"() {
      "use strict";

      I(), mi(), xkh = 320, Akh = 8, $Ji = 80, Rkh = 120, HJi = {
        popup: {
          kzqmXN: "cursor-ui-ht4xr3",
          ks0D6T: "cursor-ui-w7nakj",
          $$css: !0
        },
        confirmButton: {
          kVAEAm: "cursor-ui-1n2onr6",
          kVQacm: "cursor-ui-b3r6kr",
          kHBbk8: "cursor-ui-c8icb0",
          kMwMTN: "cursor-ui-1nbh50h",
          kj5Ehs: "cursor-ui-1xv6bh5",
          kxqIGr: "cursor-ui-1speawj",
          kdSygX: "cursor-ui-s55268",
          kgeoSG: "cursor-ui-1cpjm7i",
          kEoFBp: "cursor-ui-1hmns74",
          kFcpXp: "cursor-ui-xx281p",
          kPB484: "cursor-ui-xyica1",
          kEdqc7: "cursor-ui-gu12d",
          kcTAPf: "cursor-ui-5porm6",
          kLkRvE: "cursor-ui-6hr8qo",
          k5QlbN: "cursor-ui-124lp2h",
          km8f2m: "cursor-ui-kk1bqk",
          kSdLuy: "cursor-ui-42zfpc",
          k7KCAZ: "cursor-ui-1j7sxfd",
          kKXxxB: "cursor-ui-1790gqu",
          kqUdNP: "cursor-ui-1jsbol1",
          kxmVGU: "cursor-ui-2hztxu",
          $$css: !0
        },
        confirmButtonLoading: {
          kLZC3w: "cursor-ui-1v8p93f",
          kBCPoo: "cursor-ui-1o3jo1z",
          kL6WhQ: "cursor-ui-16stqrj",
          kGJrpR: "cursor-ui-v5lvn5",
          k5QlbN: "cursor-ui-1obv6hi",
          $$css: !0
        }
      }, v0o = Jv_(null), Mkh = {
        scope: "user",
        marketplaceIds: [],
        installMode: "available"
      }, $7e = {
        Root: t__,
        Flow: e__,
        ScopeStep: s__,
        ConfigureStep: a__
      };
    }
  });
import { jsx as Dkh } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as c__ } from "./react-runtime/react/esm-compiler-runtime-production.js";
function l__(e) {
  const t = c__(12),
    {
      plugin: n,
      open: i,
      defaultOpen: r,
      onOpenChange: s,
      portalContainer: o,
      saveAction: a,
      initialValues: c,
      saveContext: l,
      cancelLabel: u
    } = e;
  let h;
  t[0] !== u || t[1] !== c || t[2] !== a || t[3] !== l ? (h = Dkh($7e.ConfigureStep, {
    saveAction: a,
    initialValues: c,
    saveContext: l,
    cancelLabel: u
  }), t[0] = u, t[1] = c, t[2] = a, t[3] = l, t[4] = h) : h = t[4];
  let p;
  return t[5] !== r || t[6] !== s || t[7] !== i || t[8] !== n || t[9] !== o || t[10] !== h ? (p = Dkh($7e.Root, {
    plugin: n,
    open: i,
    defaultOpen: r,
    onOpenChange: s,
    portalContainer: o,
    defaultStep: "configure",
    children: h
  }), t[5] = r, t[6] = s, t[7] = i, t[8] = n, t[9] = o, t[10] = h, t[11] = p) : p = t[11], p;
}
var u__ = W({
  "ConfigurePluginDialog.js"() {
    "use strict";

    I(), _0o();
  }
});
function b0o() {
  return Pkh.scope;
}
function d__() {
  return cf.pluginDetailViewComponentRow;
}