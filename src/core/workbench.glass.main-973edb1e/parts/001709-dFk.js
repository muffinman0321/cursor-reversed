function dFk(t) {
  const e = Zae(98),
    {
      environment: n,
      showLabel: i,
      dialogOpen: r,
      menuItems: s,
      onAuthenticate: o,
      onCancelAuth: a,
      onLogout: l,
      onShowOutput: c,
      onRetry: u,
      onRemove: d,
      onRename: h
    } = t,
    [p, f] = nze(!1),
    [g, _] = nze("view"),
    [b, y] = nze(n.accountKey ?? "");
  let S, k;
  e[0] !== r ? (S = () => {
    r || _("view");
  }, k = [r], e[0] = r, e[1] = S, e[2] = k) : (S = e[1], k = e[2]), kAn(S, k);
  let w;
  e[3] !== p ? (w = (oe, le) => {
    p || (f(!0), Promise.resolve(oe()).then(le).catch(pFk).finally(() => f(!1)));
  }, e[3] = p, e[4] = w) : w = e[4];
  const T = w,
    I = n.canRemove === !0 && d !== void 0,
    A = h !== void 0 && (n.canRename === !0 || n.canRename !== !1 && n.kind === "cloud" && n.canRemove === !0);
  let P;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (P = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1a02dak cursor-ui-17wnvr4 cursor-ui-euugli"
  }, e[5] = P) : P = e[5];
  const M = P,
    N = n.label;
  if (g === "rename") {
    let oe;
    e[6] !== b || e[7] !== n || e[8] !== h || e[9] !== T ? (oe = () => {
      const Ce = b.trim().toLowerCase(),
        De = (n.accountKey ?? "").trim().toLowerCase();
      if (Ce === "" || Ce === De || jYr(Ce)) {
        _("view");
        return;
      }
      T(() => h?.(n, Ce), () => _("view"));
    }, e[6] = b, e[7] = n, e[8] = h, e[9] = T, e[10] = oe) : oe = e[10];
    const le = oe,
      ce = M.className,
      ae = M.style;
    let de;
    e[11] !== b ? (de = kdf(b), e[11] = b, e[12] = de) : de = e[12];
    let ue;
    e[13] !== de ? (ue = {
      width: de,
      minWidth: "8ch",
      maxWidth: "100%"
    }, e[13] = de, e[14] = ue) : ue = e[14];
    const pe = `Rename ${N} account`;
    let me;
    e[15] === Symbol.for("react.memo_cache_sentinel") ? (me = Ce => y(Ce.target.value), e[15] = me) : me = e[15];
    let fe;
    e[16] !== le ? (fe = Ce => {
      Ce.key === "Enter" && (Ce.preventDefault(), le()), Ce.key === "Escape" && (Ce.preventDefault(), Ce.stopPropagation(), _("view"));
    }, e[16] = le, e[17] = fe) : fe = e[17];
    let be;
    e[18] !== b || e[19] !== pe || e[20] !== fe ? (be = eu(ww, {
      size: "md",
      autoFocus: !0,
      "aria-label": pe,
      value: b,
      onChange: me,
      onKeyDown: fe
    }), e[18] = b, e[19] = pe, e[20] = fe, e[21] = be) : be = e[21];
    let ge;
    e[22] !== be || e[23] !== ue ? (ge = eu("div", {
      style: ue,
      children: be
    }), e[22] = be, e[23] = ue, e[24] = ge) : ge = e[24];
    let _e;
    e[25] !== p || e[26] !== le ? (_e = eu(Fn, {
      variant: "text",
      tone: "accent",
      size: "sm",
      frame: "content",
      disabled: p,
      onClick: le,
      children: "Save"
    }), e[25] = p, e[26] = le, e[27] = _e) : _e = e[27];
    let Ee;
    e[28] === Symbol.for("react.memo_cache_sentinel") ? (Ee = () => _("view"), e[28] = Ee) : Ee = e[28];
    let ye;
    e[29] !== p ? (ye = eu(Fn, {
      variant: "text",
      size: "sm",
      frame: "content",
      disabled: p,
      onClick: Ee,
      children: "Cancel"
    }), e[29] = p, e[30] = ye) : ye = e[30];
    let Te;
    return e[31] !== ge || e[32] !== _e || e[33] !== ye ? (Te = sS("div", {
      className: ce,
      style: ae,
      "data-testid": "mcp-environment-status",
      children: [ge, _e, ye]
    }), e[31] = ge, e[32] = _e, e[33] = ye, e[34] = Te) : Te = e[34], Te;
  }
  if (g === "confirmRemove") {
    let oe;
    e[35] !== N ? (oe = sS(Jt, {
      size: "xs",
      color: "tertiary",
      truncate: !0,
      children: ["Remove ", N, "?"]
    }), e[35] = N, e[36] = oe) : oe = e[36];
    const le = `Confirm removing ${N} account`;
    let ce;
    e[37] !== n || e[38] !== d || e[39] !== T ? (ce = () => T(() => d?.(n), () => _("view")), e[37] = n, e[38] = d, e[39] = T, e[40] = ce) : ce = e[40];
    let ae;
    e[41] !== p || e[42] !== le || e[43] !== ce ? (ae = eu(Fn, {
      variant: "text",
      tone: "danger",
      size: "sm",
      frame: "content",
      disabled: p,
      "aria-busy": p,
      "aria-label": le,
      onClick: ce,
      children: "Remove"
    }), e[41] = p, e[42] = le, e[43] = ce, e[44] = ae) : ae = e[44];
    let de;
    e[45] === Symbol.for("react.memo_cache_sentinel") ? (de = () => _("view"), e[45] = de) : de = e[45];
    let ue;
    e[46] !== p ? (ue = eu(Fn, {
      variant: "text",
      size: "sm",
      frame: "content",
      disabled: p,
      onClick: de,
      children: "Cancel"
    }), e[46] = p, e[47] = ue) : ue = e[47];
    let pe;
    return e[48] !== ue || e[49] !== oe || e[50] !== ae ? (pe = sS("div", {
      className: M.className,
      style: M.style,
      "data-testid": "mcp-environment-status",
      children: [oe, ae, ue]
    }), e[48] = ue, e[49] = oe, e[50] = ae, e[51] = pe) : pe = e[51], pe;
  }
  let O;
  e[52] !== A || e[53] !== n.accountKey ? (O = A ? [{
    id: "rename",
    label: "Rename",
    onSelect: () => {
      y(n.accountKey ?? ""), _("rename");
    }
  }] : [], e[52] = A, e[53] = n.accountKey, e[54] = O) : O = e[54];
  let U;
  e[55] !== I ? (U = I ? [{
    id: "remove",
    label: "Remove",
    onSelect: () => _("confirmRemove")
  }] : [], e[55] = I, e[56] = U) : U = e[56];
  let j;
  e[57] !== s || e[58] !== O || e[59] !== U ? (j = [...O, ...U, ...s], e[57] = s, e[58] = O, e[59] = U, e[60] = j) : j = e[60];
  const $ = j,
    H = n.connectProgressLabel !== void 0;
  let W;
  e: {
    if (n.canReopenAuth === !0 && o !== void 0) {
      let oe;
      e[61] !== n || e[62] !== o || e[63] !== T ? (oe = {
        label: "Reopen",
        onClick: () => T(() => o(n))
      }, e[61] = n, e[62] = o, e[63] = T, e[64] = oe) : oe = e[64], W = oe;
      break e;
    }
    if (H) {
      let oe;
      e[65] !== n || e[66] !== a ? (oe = a === void 0 ? void 0 : {
        label: "Cancel",
        onClick: () => a(n)
      }, e[65] = n, e[66] = a, e[67] = oe) : oe = e[67], W = oe;
      break e;
    }
    if (n.statusType === "error" && n.canRetry === !0 && u !== void 0) {
      let oe;
      e[68] !== n || e[69] !== u ? (oe = {
        label: "Retry",
        onClick: () => u(n)
      }, e[68] = n, e[69] = u, e[70] = oe) : oe = e[70], W = oe;
      break e;
    }
    if (n.statusType === "error" && c !== void 0) {
      let oe;
      e[71] !== c ? (oe = {
        label: "Show Output",
        onClick: c
      }, e[71] = c, e[72] = oe) : oe = e[72], W = oe;
      break e;
    }
    if (n.canAuthenticate && o !== void 0) {
      let oe;
      e[73] !== n || e[74] !== o || e[75] !== T ? (oe = {
        label: "Sign in",
        onClick: () => T(() => o(n))
      }, e[73] = n, e[74] = o, e[75] = T, e[76] = oe) : oe = e[76], W = oe;
      break e;
    }
    if (n.canLogout && n.statusType !== "needsAuth" && l !== void 0) {
      let oe;
      e[77] !== n || e[78] !== l || e[79] !== T ? (oe = {
        label: "Sign out",
        onClick: () => T(() => l(n))
      }, e[77] = n, e[78] = l, e[79] = T, e[80] = oe) : oe = e[80], W = oe;
      break e;
    }
    W = void 0;
  }
  const z = W,
    K = H ? n.connectProgressLabel : n.statusLabel,
    G = i ? `${N} \xB7 ${K}` : K,
    Y = n.statusType === "error" && n.errorDetail !== void 0 ? n.errorDetail : "",
    Q = Y !== "" ? `${G} \xB7 ${Y}` : G;
  let X;
  e[81] !== Q ? (X = eu(Jt, {
    size: "xs",
    color: "tertiary",
    truncate: !0,
    children: Q
  }), e[81] = Q, e[82] = X) : X = e[82];
  const ee = X;
  let te;
  e[83] !== Y || e[84] !== ee ? (te = Y !== "" ? eu(Cs, {
    content: Y,
    placement: "top",
    children: ee
  }) : ee, e[83] = Y, e[84] = ee, e[85] = te) : te = e[85];
  let ie;
  e[86] !== z || e[87] !== n.label || e[88] !== p ? (ie = z !== void 0 ? sS(EIi, {
    children: [eu(Jt, {
      size: "xs",
      color: "tertiary",
      "aria-hidden": !0,
      children: "\xB7"
    }), eu(Fn, {
      variant: "text",
      tone: "accent",
      size: "sm",
      frame: "content",
      disabled: p,
      "aria-busy": p,
      "aria-label": `${z.label} (${n.label})`,
      onClick: z.onClick,
      children: z.label
    })]
  }) : null, e[86] = z, e[87] = n.label, e[88] = p, e[89] = ie) : ie = e[89];
  let re;
  e[90] !== $ || e[91] !== N || e[92] !== p ? (re = $.length > 0 ? sS(mn, {
    returnFocusOnSelect: !1,
    children: [eu(mn.Trigger, {
      children: eu(Fn, {
        variant: "ghost",
        size: "sm",
        frame: "content",
        disabled: p,
        "aria-label": `More actions for ${N}`,
        children: eu(Ane, {
          name: "ellipsis",
          "aria-hidden": !0
        })
      })
    }), eu(mn.Content, {
      "aria-label": `${N} actions`,
      width: 180,
      children: $.map(hFk)
    })]
  }) : null, e[90] = $, e[91] = N, e[92] = p, e[93] = re) : re = e[93];
  let se;
  return e[94] !== te || e[95] !== ie || e[96] !== re ? (se = sS("div", {
    className: M.className,
    style: M.style,
    "data-testid": "mcp-environment-status",
    children: [te, ie, re]
  }), e[94] = te, e[95] = ie, e[96] = re, e[97] = se) : se = e[97], se;
}
function hFk(t) {
  return eu(mn.Item, {
    onSelect: t.onSelect,
    children: t.label
  }, t.id);
}
function pFk() {}
function mFk(t) {
  const e = Zae(12),
    {
      server: n,
      onMoveToAccount: i
    } = t,
    [r, s] = nze(!1);
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1dbef6d cursor-ui-euugli cursor-ui-oyc9vk cursor-ui-1jkygx cursor-ui-2lprc cursor-ui-1o7kk3e"
  }, e[0] = o) : o = e[0];
  const a = o;
  let l;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    className: "cursor-ui-78zum5 cursor-ui-1c4vz4f cursor-ui-2lah0s cursor-ui-dl72j9 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-q08q9o"
  }, e[1] = l) : l = e[1];
  const c = l;
  let u;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "cursor-ui-78zum5 cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-dt5ytf cursor-ui-euugli cursor-ui-137clkk"
  }, e[2] = u) : u = e[2];
  const d = u;
  let h;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-uk3077 cursor-ui-137clkk cursor-ui-1c4vz4f cursor-ui-2lah0s cursor-ui-dl72j9"
  }, e[3] = h) : h = e[3];
  const p = h;
  let f;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (f = eu("div", {
    className: c.className,
    style: c.style,
    children: eu($t, {
      name: "cloud",
      size: "lg",
      color: "secondary",
      "aria-hidden": !0
    })
  }), e[4] = f) : f = e[4];
  let g;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (g = sS("div", {
    className: d.className,
    style: d.style,
    children: [eu(Jt, {
      size: "sm",
      weight: "medium",
      truncate: !0,
      children: "Run it from your Cursor account"
    }), eu(Jt, {
      size: "xs",
      color: "tertiary",
      children: "It moves to Cursor's servers and leaves this computer's mcp.json."
    })]
  }), e[5] = g) : g = e[5];
  let _;
  e[6] !== i || e[7] !== n ? (_ = () => {
    s(!0), Promise.resolve(i(n)).finally(() => s(!1));
  }, e[6] = i, e[7] = n, e[8] = _) : _ = e[8];
  let b;
  return e[9] !== r || e[10] !== _ ? (b = sS("div", {
    className: a.className,
    style: a.style,
    children: [f, g, eu("div", {
      className: p.className,
      style: p.style,
      children: eu(Fn, {
        variant: "text",
        tone: "accent",
        size: "sm",
        disabled: r,
        "aria-busy": r,
        onClick: _,
        children: "Move to my Cursor account"
      })
    })]
  }), e[9] = r, e[10] = _, e[11] = b) : b = e[11], b;
}
function Cdf(t) {
  const e = Zae(34),
    {
      dialogOpen: n,
      onAdd: i,
      openedFromMenu: r,
      onClose: s
    } = t,
    [o, a] = nze(r === !0 ? "" : null);
  let l;
  e[0] !== s ? (l = U => {
    a(U), U === null && s?.();
  }, e[0] = s, e[1] = l) : l = e[1];
  const c = l;
  let u, d;
  e[2] !== n ? (u = () => {
    n || a(null);
  }, d = [n], e[2] = n, e[3] = u, e[4] = d) : (u = e[3], d = e[4]), kAn(u, d);
  const h = o ?? "";
  let p;
  e[5] !== h ? (p = h.trim(), e[5] = h, e[6] = p) : p = e[6];
  const f = p;
  let g;
  e[7] !== i || e[8] !== c || e[9] !== f ? (g = () => {
    f === "" || jYr(f) || (i(f), c(null));
  }, e[7] = i, e[8] = c, e[9] = f, e[10] = g) : g = e[10];
  const _ = g;
  let b;
  e[11] !== c || e[12] !== _ ? (b = U => {
    U.key === "Enter" && (U.preventDefault(), _()), U.key === "Escape" && (U.preventDefault(), U.stopPropagation(), c(null));
  }, e[11] = c, e[12] = _, e[13] = b) : b = e[13];
  const y = b;
  if (o === null) {
    let U;
    e[14] === Symbol.for("react.memo_cache_sentinel") ? (U = {
      className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1dbef6d cursor-ui-euugli cursor-ui-oyc9vk cursor-ui-1jkygx cursor-ui-2lprc cursor-ui-1o7kk3e"
    }, e[14] = U) : U = e[14];
    const j = U;
    let $;
    return e[15] !== c ? ($ = eu("div", {
      className: j.className,
      style: j.style,
      children: eu(Fn, {
        variant: "text",
        tone: "secondary",
        size: "sm",
        align: "left",
        fullWidth: !0,
        onClick: () => c(""),
        leadingIcon: "plus",
        children: "Add Another Account"
      })
    }), e[15] = c, e[16] = $) : $ = e[16], $;
  }
  let S;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (S = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-ehausa cursor-ui-euugli cursor-ui-oyc9vk cursor-ui-1jkygx cursor-ui-2lprc cursor-ui-1o7kk3e"
  }, e[17] = S) : S = e[17];
  const k = S;
  let w;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (w = {
    className: "cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-euugli"
  }, e[18] = w) : w = e[18];
  const T = w;
  let I;
  e[19] !== c ? (I = U => c(U.target.value), e[19] = c, e[20] = I) : I = e[20];
  let A;
  e[21] !== o || e[22] !== y || e[23] !== I ? (A = eu("div", {
    className: T.className,
    style: T.style,
    children: eu(ww, {
      size: "md",
      autoFocus: !0,
      "aria-label": "Account Label",
      placeholder: "Label this account",
      value: o,
      onChange: I,
      onKeyDown: y
    })
  }), e[21] = o, e[22] = y, e[23] = I, e[24] = A) : A = e[24];
  const P = f === "";
  let M;
  e[25] !== _ || e[26] !== P ? (M = eu(Fn, {
    variant: "primary",
    size: "sm",
    disabled: P,
    onClick: _,
    children: "Authorize"
  }), e[25] = _, e[26] = P, e[27] = M) : M = e[27];
  let N;
  e[28] !== c ? (N = eu(Fn, {
    variant: "ghost",
    size: "sm",
    onClick: () => c(null),
    children: "Cancel"
  }), e[28] = c, e[29] = N) : N = e[29];
  let O;
  return e[30] !== A || e[31] !== M || e[32] !== N ? (O = sS("div", {
    className: k.className,
    style: k.style,
    children: [A, M, N]
  }), e[30] = A, e[31] = M, e[32] = N, e[33] = O) : O = e[33], O;
}
function fFk(t) {
  if (t !== void 0) return {
    reads: t.reads ?? [],
    writes: t.writes ?? []
  };
}
function gFk(t, e, n) {
  return t === "writes" && n.length > 0 && n.every(r => r.lockReason === "admin") ? {
    selector: "off",
    adminLocked: !0
  } : {
    selector: e[t],
    adminLocked: !1
  };
}
function vFk(t, e) {
  return t.lockReason === "admin" ? !1 : e === "all" ? !0 : e === "off" ? !1 : t.enabled;
}
function Tdf(t) {
  const e = Zae(21),
    {
      serverName: n,
      tool: i,
      selector: r,
      canChange: s,
      onChange: o
    } = t;
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1dbef6d cursor-ui-euugli cursor-ui-oyc9vk cursor-ui-1jkygx cursor-ui-2lprc cursor-ui-1o7kk3e"
  }, e[0] = a) : a = e[0];
  const l = a;
  let c;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    className: "cursor-ui-78zum5 cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-dt5ytf cursor-ui-euugli cursor-ui-137clkk"
  }, e[1] = c) : c = e[1];
  const u = c;
  let d;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (d = {
    className: "cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-euugli cursor-ui-hayvgc"
  }, e[2] = d) : d = e[2];
  const h = d;
  let p;
  e[3] !== r || e[4] !== i ? (p = r === void 0 ? i.enabled : vFk(i, r), e[3] = r, e[4] = i, e[5] = p) : p = e[5];
  const f = p,
    g = r !== void 0 && i.lockReason === "admin";
  let _;
  e[6] !== i.name ? (_ = eu(Jt, {
    size: "sm",
    truncate: !0,
    className: h.className,
    style: h.style,
    children: i.name
  }), e[6] = i.name, e[7] = _) : _ = e[7];
  let b;
  e[8] !== g ? (b = g ? eu(Jt, {
    size: "xs",
    color: "tertiary",
    children: "Disabled by admin"
  }) : null, e[8] = g, e[9] = b) : b = e[9];
  let y;
  e[10] !== _ || e[11] !== b ? (y = sS("div", {
    className: u.className,
    style: u.style,
    children: [_, b]
  }), e[10] = _, e[11] = b, e[12] = y) : y = e[12];
  const S = !s,
    k = `${f ? "Disable" : "Enable"} ${i.name} for ${n}`;
  let w;
  e[13] !== f || e[14] !== o || e[15] !== S || e[16] !== k ? (w = eu(Tv, {
    checked: f,
    disabled: S,
    size: "md",
    "aria-label": k,
    onCheckedChange: o
  }), e[13] = f, e[14] = o, e[15] = S, e[16] = k, e[17] = w) : w = e[17];
  let T;
  return e[18] !== w || e[19] !== y ? (T = sS("div", {
    className: l.className,
    style: l.style,
    children: [y, w]
  }), e[18] = w, e[19] = y, e[20] = T) : T = e[20], T;
}
function Edf(t) {
  const e = Zae(38),
    {
      group: n,
      title: i,
      tools: r,
      policy: s,
      server: o,
      onToggleTool: a,
      onChangeToolGroupPolicy: l
    } = t;
  let c;
  e[0] !== n || e[1] !== s || e[2] !== r ? (c = gFk(n, s, r), e[0] = n, e[1] = s, e[2] = r, e[3] = c) : c = e[3];
  const {
    selector: u,
    adminLocked: d
  } = c;
  let h;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1qughib cursor-ui-ehausa cursor-ui-euugli cursor-ui-13ly8rp cursor-ui-1jkygx cursor-ui-cnij5n cursor-ui-1o7kk3e"
  }, e[4] = h) : h = e[4];
  const p = h;
  let f;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    className: "cursor-ui-1jkygx cursor-ui-cnij5n cursor-ui-1o7kk3e"
  }, e[5] = f) : f = e[5];
  const g = f,
    _ = u === "custom";
  let b;
  e[6] !== i ? (b = eu(Jt, {
    size: "sm",
    weight: "medium",
    children: i
  }), e[6] = i, e[7] = b) : b = e[7];
  const y = d || l === void 0;
  let S;
  e[8] !== d || e[9] !== n || e[10] !== l || e[11] !== o ? (S = P => {
    P === null || d || l?.(o, n, P);
  }, e[8] = d, e[9] = n, e[10] = l, e[11] = o, e[12] = S) : S = e[12];
  let k;
  e[13] !== u || e[14] !== y || e[15] !== S || e[16] !== i ? (k = eu(F1, {
    "aria-label": i,
    size: "md",
    value: u,
    disabled: y,
    options: qdf,
    labelStyle: Aat.toolGroupSelectorLabel,
    contentWidth: "fit-content",
    onValueChange: S
  }), e[13] = u, e[14] = y, e[15] = S, e[16] = i, e[17] = k) : k = e[17];
  let w;
  e[18] !== b || e[19] !== k ? (w = sS("div", {
    className: p.className,
    style: p.style,
    children: [b, k]
  }), e[18] = b, e[19] = k, e[20] = w) : w = e[20];
  let T;
  e[21] !== d ? (T = d ? eu("div", {
    className: g.className,
    style: g.style,
    children: eu(Jt, {
      size: "xs",
      color: "tertiary",
      children: "Disabled by admin"
    })
  }) : null, e[21] = d, e[22] = T) : T = e[22];
  let I;
  if (e[23] !== _ || e[24] !== a || e[25] !== u || e[26] !== o || e[27] !== r) {
    let P;
    e[29] !== _ || e[30] !== a || e[31] !== u || e[32] !== o ? (P = (M, N) => sS("div", {
      children: [N > 0 ? eu(TVt, {}) : null, eu(Tdf, {
        serverName: o.name,
        tool: M,
        selector: u,
        canChange: _ && a !== void 0 && !M.configLocked && M.lockReason !== "admin",
        onChange: () => a?.(o, M.name)
      })]
    }, M.name), e[29] = _, e[30] = a, e[31] = u, e[32] = o, e[33] = P) : P = e[33], I = r.map(P), e[23] = _, e[24] = a, e[25] = u, e[26] = o, e[27] = r, e[28] = I;
  } else I = e[28];
  let A;
  return e[34] !== I || e[35] !== w || e[36] !== T ? (A = sS("div", {
    children: [w, T, I]
  }), e[34] = I, e[35] = w, e[36] = T, e[37] = A) : A = e[37], A;
}
function _Fk(t) {
  const e = Zae(149),
    {
      open: n,
      onOpenChange: i,
      server: r,
      tools: s,
      toolGroups: o,
      toolGroupPolicy: a,
      canReload: l,
      uninstallPluginName: c,
      onUninstallPlugin: u,
      onToggleSourceEnabled: d,
      onOpenSourceFile: h,
      onReload: p,
      onShowOutput: f,
      onToggleTool: g,
      onChangeToolGroupPolicy: _,
      onAuthenticateEnvironment: b,
      onCancelAuthEnvironment: y,
      onLogoutEnvironment: S,
      onRetryEnvironment: k,
      onAddCloudAccount: w,
      onAddToComputer: T,
      onRemoveCloudAccount: I,
      onRenameCloudAccount: A,
      placement: P,
      onSetPlacement: M,
      onSignInOnServer: N,
      onResetPlacement: O,
      onOpenPlacementDeclaration: U,
      runLocally: j,
      onSetRunLocally: $,
      compactEnvironments: H,
      onMoveToAccount: W,
      canEdit: z,
      onEdit: K,
      canDelete: G,
      onDelete: Y,
      deleteLabel: Q
    } = t,
    [X, ee] = nze(!1);
  let te;
  e[0] !== o ? (te = fFk(o), e[0] = o, e[1] = te) : te = e[1];
  const ie = te,
    re = a ?? zdf,
    se = ie !== void 0 && (ie.reads.length > 0 || ie.writes.length > 0),
    oe = ie === void 0 && s !== void 0 && s.length > 0;
  let le;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (le = {
    className: "cursor-ui-2lwn1j"
  }, e[2] = le) : le = e[2];
  const ce = le;
  let ae;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (ae = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-euugli cursor-ui-1dbef6d"
  }, e[3] = ae) : ae = e[3];
  const de = ae;
  let ue;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (ue = {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-euugli cursor-ui-137clkk"
  }, e[4] = ue) : ue = e[4];
  const pe = ue;
  let me;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (me = {
    className: "cursor-ui-1ji7a8m"
  }, e[5] = me) : me = e[5];
  const fe = me;
  let be;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (be = {
    className: "cursor-ui-t9g0qb cursor-ui-10cfkro cursor-ui-20eq2h cursor-ui-193t4r6"
  }, e[6] = be) : be = e[6];
  const ge = be;
  let _e;
  if (e[7] === Symbol.for("react.memo_cache_sentinel")) {
    const Vn = {
      className: "cursor-ui-6ikm8r cursor-ui-gcucsy cursor-ui-10wlt62 cursor-ui-1shir73"
    };
    _e = {
      className: pi("ui-mcp-server-actions-menu__section-body", Vn.className),
      style: Vn.style
    }, e[7] = _e;
  } else _e = e[7];
  const Ee = _e;
  let ye;
  e[8] !== u || e[9] !== r.sources ? (ye = u !== void 0 && r.sources.length > 0 && r.sources.every(yFk), e[8] = u, e[9] = r.sources, e[10] = ye) : ye = e[10];
  const Te = ye;
  let Ce;
  e[11] !== j ? (Ce = j === void 0 ? void 0 : cFk(j), e[11] = j, e[12] = Ce) : Ce = e[12];
  const De = Ce;
  let Re;
  e[13] !== i || e[14] !== U || e[15] !== r ? (Re = U === void 0 ? void 0 : () => {
    U(r), i(!1);
  }, e[13] = i, e[14] = U, e[15] = r, e[16] = Re) : Re = e[16];
  const Me = Re,
    Fe = H === !0 && r.environments !== void 0 && r.environments.length > 0 ? r.environments : void 0,
    [we, $e] = nze(!1);
  let Le, qe;
  e[17] !== n ? (Le = () => {
    n || $e(!1);
  }, qe = [n], e[17] = n, e[18] = Le, e[19] = qe) : (Le = e[18], qe = e[19]), kAn(Le, qe);
  let Ue;
  e[20] !== w ? (Ue = w !== void 0 ? [{
    id: "add-account",
    label: "Add account",
    onSelect: () => $e(!0)
  }] : [], e[20] = w, e[21] = Ue) : Ue = e[21];
  let Pe;
  e[22] !== T || e[23] !== r ? (Pe = T !== void 0 ? [{
    id: "add-to-computer",
    label: "Add to this computer",
    onSelect: () => void T(r)
  }] : [], e[22] = T, e[23] = r, e[24] = Pe) : Pe = e[24];
  let Oe;
  e[25] !== Ue || e[26] !== Pe ? (Oe = [...Ue, ...Pe], e[25] = Ue, e[26] = Pe, e[27] = Oe) : Oe = e[27];
  const Je = Oe;
  let it;
  e[28] !== r.sources ? (it = r.sources.findIndex(bFk), e[28] = r.sources, e[29] = it) : it = e[29];
  const rt = Math.max(0, it);
  let Ke;
  e[30] !== we || e[31] !== Fe || e[32] !== Je || e[33] !== w || e[34] !== b || e[35] !== y || e[36] !== S || e[37] !== I || e[38] !== A || e[39] !== k || e[40] !== f || e[41] !== n || e[42] !== De || e[43] !== r ? (Ke = Fe === void 0 && De?.kind !== "caption" ? void 0 : sS(EIi, {
    children: [Fe?.map((Vn, Ti) => eu(dFk, {
      environment: Vn,
      showLabel: Fe.length > 1,
      dialogOpen: n,
      menuItems: Ti === Fe.length - 1 ? Je : [],
      onAuthenticate: b === void 0 ? void 0 : hi => b(r, hi),
      onCancelAuth: y === void 0 ? void 0 : hi => y(r, hi),
      onLogout: S === void 0 ? void 0 : hi => S(r, hi),
      onShowOutput: f === void 0 ? void 0 : () => f(r),
      onRetry: k === void 0 ? void 0 : hi => k(r, hi),
      onRemove: I === void 0 ? void 0 : hi => I(r, hi),
      onRename: A === void 0 ? void 0 : (hi, Ai) => A(r, hi, Ai)
    }, Vn.id)), Fe !== void 0 && we && w !== void 0 ? eu(Cdf, {
      dialogOpen: n,
      openedFromMenu: !0,
      onClose: () => $e(!1),
      onAdd: Vn => w(r, Vn)
    }) : null, De?.kind === "caption" ? eu(Jt, {
      size: "xs",
      color: "tertiary",
      "data-testid": "mcp-run-locally-caption",
      children: De.caption
    }) : null]
  }), e[30] = we, e[31] = Fe, e[32] = Je, e[33] = w, e[34] = b, e[35] = y, e[36] = S, e[37] = I, e[38] = A, e[39] = k, e[40] = f, e[41] = n, e[42] = De, e[43] = r, e[44] = Ke) : Ke = e[44];
  const nt = Ke,
    ze = `Configure ${r.name} MCP server`,
    ct = ce.className,
    ht = de.className,
    xe = de.style;
  let lt;
  e[45] !== r.iconDataUri || e[46] !== r.isPluginManaged || e[47] !== r.name ? (lt = eu(V5k, {
    name: r.name,
    iconDataUri: r.iconDataUri,
    isPluginManaged: r.isPluginManaged
  }), e[45] = r.iconDataUri, e[46] = r.isPluginManaged, e[47] = r.name, e[48] = lt) : lt = e[48];
  const He = pe.className,
    Ne = pe.style;
  let tt;
  e[49] !== r.name ? (tt = sS(Jt, {
    as: "h2",
    size: "lg",
    weight: "regular",
    color: "primary",
    children: ["Configure ", r.name]
  }), e[49] = r.name, e[50] = tt) : tt = e[50];
  let ot;
  e[51] !== r ? (ot = Y5k(r), e[51] = r, e[52] = ot) : ot = e[52];
  let gt;
  e[53] !== ot ? (gt = eu(Jt, {
    size: "sm",
    color: "tertiary",
    children: ot
  }), e[53] = ot, e[54] = gt) : gt = e[54];
  let pt;
  e[55] !== tt || e[56] !== gt ? (pt = sS("div", {
    className: He,
    style: Ne,
    children: [tt, gt]
  }), e[55] = tt, e[56] = gt, e[57] = pt) : pt = e[57];
  let mt;
  e[58] !== lt || e[59] !== pt ? (mt = sS("div", {
    className: ht,
    style: xe,
    children: [lt, pt]
  }), e[58] = lt, e[59] = pt, e[60] = mt) : mt = e[60];
  let bt;
  e[61] === Symbol.for("react.memo_cache_sentinel") ? (bt = eu(xr.Close, {}), e[61] = bt) : bt = e[61];
  let It;
  e[62] !== mt ? (It = sS(xr.Header, {
    rootStyle: Aat.header,
    children: [mt, bt]
  }), e[62] = mt, e[63] = It) : It = e[63];
  const Et = fe.className,
    Tt = ge.className,
    Gt = Ee.className;
  let jt;
  e[64] !== i || e[65] !== h || e[66] !== d || e[67] !== u || e[68] !== r || e[69] !== Te || e[70] !== nt || e[71] !== rt || e[72] !== c ? (jt = r.sources.map((Vn, Ti) => {
    const hi = d !== void 0 && Vn.canToggleEnabled !== !1;
    return sS("div", {
      children: [Ti > 0 ? eu(TVt, {}) : null, eu(X5k, {
        serverName: r.name,
        source: Vn,
        canChange: hi,
        onUninstallPlugin: Te && Vn.kind === "plugin" ? () => u(r) : void 0,
        uninstallPluginName: c,
        extra: Ti === rt ? nt : void 0,
        onChange: Ai => d?.(r, Vn, Ai),
        onOpenFile: Ai => {
          h !== void 0 && (h(r, Ai), i(!1));
        }
      })]
    }, Vn.id);
  }), e[64] = i, e[65] = h, e[66] = d, e[67] = u, e[68] = r, e[69] = Te, e[70] = nt, e[71] = rt, e[72] = c, e[73] = jt) : jt = e[73];
  let Ft;
  e[74] !== jt ? (Ft = eu(Cg, {
    title: "Source",
    description: "Choose which source configures this MCP server.",
    bodyClassName: Gt,
    children: jt
  }), e[74] = jt, e[75] = Ft) : Ft = e[75];
  let Wt;
  e[76] !== W || e[77] !== r ? (Wt = W !== void 0 ? eu(Cg, {
    title: "Cursor account",
    bodyClassName: Ee.className,
    children: eu(mFk, {
      server: r,
      onMoveToAccount: W
    })
  }) : null, e[76] = W, e[77] = r, e[78] = Wt) : Wt = e[78];
  let nn;
  e[79] !== O || e[80] !== M || e[81] !== $ || e[82] !== N || e[83] !== Me || e[84] !== P || e[85] !== j || e[86] !== De || e[87] !== r ? (nn = j !== void 0 ? De?.kind === "switch" ? eu(Cg, {
    bodyClassName: Ee.className,
    children: eu(uFk, {
      server: r,
      model: j,
      view: De,
      onSetRunLocally: $,
      onOpenDeclaration: Me
    })
  }) : null : P !== void 0 ? eu(Cg, {
    title: "Placement",
    description: "Where this server's tool calls run.",
    bodyClassName: Ee.className,
    children: eu(lFk, {
      server: r,
      placement: P,
      onSetPlacement: M,
      onSignInOnServer: N,
      onResetPlacement: O,
      onOpenDeclaration: Me
    })
  }) : null, e[79] = O, e[80] = M, e[81] = $, e[82] = N, e[83] = Me, e[84] = P, e[85] = j, e[86] = De, e[87] = r, e[88] = nn) : nn = e[88];
  let tn;
  e[89] !== Fe || e[90] !== w || e[91] !== T || e[92] !== b || e[93] !== y || e[94] !== S || e[95] !== I || e[96] !== A || e[97] !== k || e[98] !== f || e[99] !== n || e[100] !== r ? (tn = Fe === void 0 && r.environments !== void 0 && r.environments.length > 0 ? sS(Cg, {
    title: "Environments",
    bodyClassName: Ee.className,
    children: [r.environments.map((Vn, Ti) => sS("div", {
      children: [Ti > 0 ? eu(TVt, {}) : null, eu(Q5k, {
        environment: Vn,
        dialogOpen: n,
        onAuthenticate: b === void 0 ? void 0 : hi => b(r, hi),
        onCancelAuth: y === void 0 ? void 0 : hi => y(r, hi),
        onLogout: S === void 0 ? void 0 : hi => S(r, hi),
        onShowOutput: f === void 0 ? void 0 : () => f(r),
        onRetry: k === void 0 ? void 0 : hi => k(r, hi),
        onRequestRemove: I === void 0 ? void 0 : hi => I(r, hi),
        onRename: A === void 0 ? void 0 : (hi, Ai) => A(r, hi, Ai)
      })]
    }, Vn.id)), w !== void 0 ? sS("div", {
      children: [r.environments.length > 0 ? eu(TVt, {}) : null, eu(Cdf, {
        dialogOpen: n,
        onAdd: Vn => w(r, Vn)
      })]
    }) : null, T !== void 0 ? sS("div", {
      children: [eu(TVt, {}), eu(aFk, {
        server: r,
        onAddToComputer: T
      })]
    }) : null]
  }) : null, e[89] = Fe, e[90] = w, e[91] = T, e[92] = b, e[93] = y, e[94] = S, e[95] = I, e[96] = A, e[97] = k, e[98] = f, e[99] = n, e[100] = r, e[101] = tn) : tn = e[101];
  let gn;
  e[102] !== _ || e[103] !== g || e[104] !== re || e[105] !== ie || e[106] !== r || e[107] !== oe || e[108] !== se || e[109] !== s ? (gn = se || oe ? eu(Cg, {
    title: "Tools",
    description: "Enable or disable individual tools.",
    bodyClassName: Ee.className,
    children: se && ie !== void 0 ? sS(EIi, {
      children: [ie.reads.length > 0 ? eu(Edf, {
        group: "reads",
        title: "Reads",
        tools: ie.reads,
        policy: re,
        server: r,
        onToggleTool: g,
        onChangeToolGroupPolicy: _
      }) : null, ie.reads.length > 0 && ie.writes.length > 0 ? eu(TVt, {}) : null, ie.writes.length > 0 ? eu(Edf, {
        group: "writes",
        title: "Writes",
        tools: ie.writes,
        policy: re,
        server: r,
        onToggleTool: g,
        onChangeToolGroupPolicy: _
      }) : null]
    }) : s?.map((Vn, Ti) => sS("div", {
      children: [Ti > 0 ? eu(TVt, {}) : null, eu(Tdf, {
        serverName: r.name,
        tool: Vn,
        canChange: g !== void 0 && !Vn.configLocked,
        onChange: () => g?.(r, Vn.name)
      })]
    }, Vn.name))
  }) : null, e[102] = _, e[103] = g, e[104] = re, e[105] = ie, e[106] = r, e[107] = oe, e[108] = se, e[109] = s, e[110] = gn) : gn = e[110];
  let Tn;
  e[111] !== Ft || e[112] !== Wt || e[113] !== nn || e[114] !== tn || e[115] !== gn ? (Tn = sS(Uf, {
    className: Et,
    viewportClassName: Tt,
    contentStyle: Aat.dialogSections,
    children: [Ft, Wt, nn, tn, gn]
  }), e[111] = Ft, e[112] = Wt, e[113] = nn, e[114] = tn, e[115] = gn, e[116] = Tn) : Tn = e[116];
  let In;
  e[117] !== l || e[118] !== p || e[119] !== r ? (In = p !== void 0 ? eu(Fn, {
    variant: "ghost",
    size: "md",
    className: "cursor-ui-11t971q",
    disabled: l === !1 || r.isRefreshing === !0,
    onClick: () => p(r),
    leadingIcon: r.isRefreshing === !0 ? {
      name: "refresh",
      modifier: "spin"
    } : "refresh",
    children: "Reload"
  }) : null, e[117] = l, e[118] = p, e[119] = r, e[120] = In) : In = e[120];
  let en;
  e[121] !== G || e[122] !== Q || e[123] !== X || e[124] !== Y || e[125] !== p || e[126] !== r ? (en = Y !== void 0 && G !== !1 ? eu(Fn, {
    variant: "secondary",
    tone: "danger",
    size: "md",
    className: p === void 0 ? "cursor-ui-11t971q" : void 0,
    disabled: X,
    "aria-busy": X,
    onClick: () => {
      ee(!0), Promise.resolve(Y(r)).finally(() => ee(!1));
    },
    children: Q ?? "Delete"
  }) : null, e[121] = G, e[122] = Q, e[123] = X, e[124] = Y, e[125] = p, e[126] = r, e[127] = en) : en = e[127];
  let wn;
  e[128] !== G || e[129] !== z || e[130] !== Y || e[131] !== K || e[132] !== p || e[133] !== r ? (wn = K !== void 0 && z !== !1 ? eu(Fn, {
    variant: "ghost",
    size: "md",
    className: p === void 0 && (Y === void 0 || G === !1) ? "cursor-ui-11t971q" : void 0,
    "aria-label": "Edit MCP server",
    onClick: () => K(r),
    children: "Edit"
  }) : null, e[128] = G, e[129] = z, e[130] = Y, e[131] = K, e[132] = p, e[133] = r, e[134] = wn) : wn = e[134];
  let fn;
  e[135] !== i ? (fn = eu(Fn, {
    variant: "primary",
    size: "md",
    onClick: () => i(!1),
    children: "Done"
  }), e[135] = i, e[136] = fn) : fn = e[136];
  let xn;
  e[137] !== In || e[138] !== en || e[139] !== wn || e[140] !== fn ? (xn = sS(xr.Footer, {
    children: [In, en, wn, fn]
  }), e[137] = In, e[138] = en, e[139] = wn, e[140] = fn, e[141] = xn) : xn = e[141];
  let di;
  return e[142] !== i || e[143] !== n || e[144] !== ze || e[145] !== It || e[146] !== Tn || e[147] !== xn ? (di = sS(xr, {
    open: n,
    onOpenChange: i,
    size: "md",
    "aria-label": ze,
    className: ct,
    children: [It, Tn, xn]
  }), e[142] = i, e[143] = n, e[144] = ze, e[145] = It, e[146] = Tn, e[147] = xn, e[148] = di) : di = e[148], di;
}
function bFk(t) {
  return t.isSelected;
}
function yFk(t) {
  return t.kind === "plugin" && !t.isEnabled;
}